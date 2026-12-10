"""
Fast vectorized NumPy/Pillow pass synthesizer generating 3 stylized 3D NPR looks from
Cycles photoreal + 16-bit Mist depth + Shadow + Normal geometry passes:
  1. comic_halftone  — 45-deg Ben-Day CMYK shadow dots, chromatic edge shift, vibrant comic cel + India ink
  2. ink_botanical   — Warm ivory paper + shadow-density diagonal pen cross-hatching + watercolor wash + espresso line art
  3. miami_neon      — Moody twilight indigo contrast + glowing Miami Sunset Gold / Tropical Cyan neon contour bloom
"""

import argparse
import glob
import os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageFilter


def _sobel_mag_2d(arr):
    """Normalized 3x3 Sobel gradient magnitude on 2D float32 array."""
    p = np.pad(arr, 1, mode="edge")
    gx = (
        (p[:-2, 2:] + 2.0 * p[1:-1, 2:] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[1:-1, :-2] + p[2:, :-2])
    ) * 0.25
    gy = (
        (p[2:, :-2] + 2.0 * p[2:, 1:-1] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[:-2, 1:-1] + p[:-2, 2:])
    ) * 0.25
    return np.sqrt(gx * gx + gy * gy)


def _smooth2d(arr, passes=2):
    """Fast separable [1, 4, 6, 4, 1]/16 Gaussian blur on a 2D float32 array."""
    out = arr
    for _ in range(passes):
        px = np.pad(out, ((0, 0), (2, 2)), mode="edge")
        hx = (px[:, :-4] + 4.0 * px[:, 1:-3] + 6.0 * px[:, 2:-2] + 4.0 * px[:, 3:-1] + px[:, 4:]) * 0.0625
        py = np.pad(hx, ((2, 2), (0, 0)), mode="edge")
        out = (py[:-4, :] + 4.0 * py[1:-3, :] + 6.0 * py[2:-2, :] + 4.0 * py[3:-1, :] + py[4:, :]) * 0.0625
    return out


def _compute_combined_edges(normal_rgb, mist_f, focus_mist=0.12):
    """Fuse pre-smoothed 3x3 Sobel depth + normal creases with camera-DOF focal-plane gating."""
    h, w = mist_f.shape
    passes = 3 if w >= 900 else 2
    mist_smooth = _smooth2d(mist_f.astype(np.float32), passes=passes)
    dmag = _sobel_mag_2d(mist_smooth)
    depth_edge = np.clip((dmag - 0.025) / 0.055, 0.0, 1.0)

    n = normal_rgb.astype(np.float32) / 255.0
    gn2 = np.zeros((h, w), dtype=np.float32)
    for ch in range(3):
        c_mag = _sobel_mag_2d(_smooth2d(n[:, :, ch], passes=passes))
        gn2 += c_mag * c_mag
    gmag = np.sqrt(gn2)
    sharp_gate = np.clip((gmag - 0.075) / 0.065, 0.0, 1.0)
    normal_edge = np.clip((gmag - 0.13) / 0.25, 0.0, 1.0) * 0.92

    mist_wide = _smooth2d(mist_f.astype(np.float32), passes=(8 if w >= 900 else 6))
    gate_lo = min(0.75, focus_mist + 0.14)
    gate_hi = min(0.92, focus_mist + 0.30)
    fg_fade = np.clip((gate_hi - mist_wide) / max(0.05, gate_hi - gate_lo), 0.0, 1.0)
    raw_ink = np.clip(np.maximum(depth_edge * sharp_gate, normal_edge) * fg_fade, 0.0, 1.0)
    if w >= 900:
        dil = (
            np.asarray(
                Image.fromarray((raw_ink * 255.0).astype(np.uint8), mode="L").filter(ImageFilter.MaxFilter(3)),
                dtype=np.float32,
            )
            / 255.0
        )
        return np.clip(0.45 * dil + 0.55 * raw_ink, 0.0, 1.0)
    return raw_ink


def _boost_saturation_and_posterize(rgb_f, sat_mult=1.28, levels=4):
    """Smooth step quantization preserving hue & saturation cleanly."""
    lum = 0.2126 * rgb_f[:, :, 0] + 0.7152 * rgb_f[:, :, 1] + 0.0722 * rgb_f[:, :, 2]
    chroma = rgb_f - lum[:, :, None]
    boosted = np.clip(lum[:, :, None] + chroma * sat_mult, 0.0, 1.0)
    lum2 = np.clip(0.2126 * boosted[:, :, 0] + 0.7152 * boosted[:, :, 1] + 0.0722 * boosted[:, :, 2], 1e-4, 1.0)
    stepped = np.round(lum2 * levels) / levels
    soft_lum = lum2 * 0.25 + stepped * 0.75
    ratio = np.clip(soft_lum / lum2, 0.0, 2.2)
    return np.clip(boosted * ratio[:, :, None], 0.0, 1.0)


def render_comic_halftone(photo_rgb, shadow, ink_mask):
    h, w, _ = photo_rgb.shape
    rgb_f = photo_rgb.astype(np.float32) / 255.0
    cel = _boost_saturation_and_posterize(rgb_f, sat_mult=1.32, levels=4)

    # 45-degree rotated Ben-Day halftone screen in 3D shadow areas
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    spacing = max(4.5, 8.0 * (w / 1080.0))
    c45, s45 = 0.70710678, 0.70710678
    u = (xx * c45 - yy * s45) / spacing
    v = (xx * s45 + yy * c45) / spacing
    du = np.abs(u - np.round(u))
    dv = np.abs(v - np.round(v))
    dist = np.sqrt(du * du + dv * dv)

    shadow_amt = np.clip((0.40 - shadow) / 0.32, 0.0, 1.0)
    dot_radius = shadow_amt * 0.44
    dot_mask = np.clip((dot_radius - dist) * 14.0, 0.0, 1.0) * shadow_amt * 0.78

    dot_col = np.array([0.14, 0.12, 0.22], dtype=np.float32)
    comiced = cel * (1.0 - dot_mask[:, :, None]) + dot_col * dot_mask[:, :, None]

    # Subtle 2px comic print chromatic edge accent inside highlight ink lines
    shift = max(1, round(2 * (w / 1080.0)))
    r_shifted = np.roll(comiced[:, :, 0], shift, axis=1)
    b_shifted = np.roll(comiced[:, :, 2], -shift, axis=1)
    edge_ring = np.clip(ink_mask * 0.55, 0.0, 0.45)
    comiced[:, :, 0] = comiced[:, :, 0] * (1.0 - edge_ring) + r_shifted * edge_ring
    comiced[:, :, 2] = comiced[:, :, 2] * (1.0 - edge_ring) + b_shifted * edge_ring

    ink_col = np.array([0.04, 0.035, 0.04], dtype=np.float32)
    out = comiced * (1.0 - (ink_mask[:, :, None] * 0.94)) + ink_col * (ink_mask[:, :, None] * 0.94)
    return (np.clip(out, 0.0, 1.0) * 255.0).astype(np.uint8)


def render_ink_botanical(photo_rgb, shadow, ink_mask):
    h, w, _ = photo_rgb.shape
    rgb_f = photo_rgb.astype(np.float32) / 255.0

    # Warm Riviera cotton paper with fine natural grain
    rng = np.random.default_rng(42)
    paper_base = np.array([0.96, 0.935, 0.885], dtype=np.float32)
    grain = rng.normal(0.0, 0.016, size=(h, w, 1)).astype(np.float32)
    paper = np.clip(paper_base + grain, 0.0, 1.0)

    # Lightened botanical watercolor wash
    lum = (0.2126 * rgb_f[:, :, 0] + 0.7152 * rgb_f[:, :, 1] + 0.0722 * rgb_f[:, :, 2])[:, :, None]
    muted = np.clip(lum + (rgb_f - lum) * 0.85, 0.0, 1.0)
    wash = np.clip(muted * 0.55 + 0.45, 0.0, 1.0)
    base = paper * 0.52 + (paper * wash) * 0.48

    # Diagonal pen cross-hatching driven by 3D shadow depth
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    freq = 2.0 * np.pi / max(4.0, 6.2 * (w / 1080.0))
    hatch1 = np.clip((np.sin((xx + yy) * freq) - 0.68) * 3.8, 0.0, 1.0) * np.clip((0.46 - shadow) / 0.30, 0.0, 1.0)
    hatch2 = np.clip((np.sin((xx - yy) * freq) - 0.72) * 4.0, 0.0, 1.0) * np.clip((0.24 - shadow) / 0.18, 0.0, 1.0)
    hatch = np.clip(np.maximum(hatch1 * 0.52, hatch2 * 0.65), 0.0, 0.75)

    # Deep espresso botanical fountain-pen ink
    pen_col = np.array([0.13, 0.10, 0.075], dtype=np.float32)
    hatched = base * (1.0 - hatch[:, :, None]) + pen_col * hatch[:, :, None]
    out = hatched * (1.0 - ink_mask[:, :, None] * 0.90) + pen_col * (ink_mask[:, :, None] * 0.90)
    return (np.clip(out, 0.0, 1.0) * 255.0).astype(np.uint8)


def render_miami_neon(photo_rgb, shadow, ink_mask):
    h, w, _ = photo_rgb.shape
    rgb_f = photo_rgb.astype(np.float32) / 255.0

    # Moody twilight indigo shadow crush + crisp bright highlights
    navy_tint = np.array([0.04, 0.06, 0.14], dtype=np.float32)
    lum = np.clip(0.2126 * rgb_f[:, :, 0] + 0.7152 * rgb_f[:, :, 1] + 0.0722 * rgb_f[:, :, 2], 0.0, 1.0)
    base_dark = np.clip((rgb_f ** 1.38) * 0.85, 0.0, 1.0)
    cool_fac = np.clip(1.0 - lum * 1.4, 0.0, 0.75)[:, :, None]
    noir = base_dark * (1.0 - cool_fac * 0.55) + navy_tint * (cool_fac * 0.55)

    # Split neon contour colors by vertical composition (upper tropical cyan, lower sunset gold-coral)
    y_norm = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None, None]
    upper_w = np.clip((0.52 - y_norm) / 0.24, 0.0, 1.0)
    neon_cyan = np.array([0.22, 0.96, 0.92], dtype=np.float32)
    neon_gold = np.array([1.00, 0.62, 0.26], dtype=np.float32)
    neon_col = neon_cyan * upper_w + neon_gold * (1.0 - upper_w)

    # Soft Gaussian neon bloom around the ink mask
    glow_img = Image.fromarray((ink_mask * 255.0).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=max(2.5, 5.0 * (w / 1080.0)))
    )
    glow = (np.asarray(glow_img, dtype=np.float32) / 255.0)[:, :, None]

    neon_core = (ink_mask ** 1.15)[:, :, None]
    out = np.clip(noir + neon_col * (glow * 0.82) + (neon_col * 0.70 + 0.30) * (neon_core * 0.92), 0.0, 1.0)
    return (out * 255.0).astype(np.uint8)


def _load_mist_float(m_path):
    arr = np.asarray(Image.open(m_path), dtype=np.float32)
    if arr.ndim == 3:
        arr = arr[:, :, 0]
    denom = 65535.0 if arr.max() > 255.0 else 255.0
    return np.clip(arr / denom, 0.0, 1.0)


def _process_one_frame(args):
    fname, dirs, focus_mist = args
    p_path = os.path.join(dirs["photoreal"], fname)
    m_path = os.path.join(dirs["aux_mist"], fname)
    s_path = os.path.join(dirs["aux_shadow"], fname)
    n_path = os.path.join(dirs["aux_normal"], fname)
    if not (os.path.exists(p_path) and os.path.exists(m_path) and os.path.exists(s_path) and os.path.exists(n_path)):
        return False

    photo_rgb = np.asarray(Image.open(p_path).convert("RGB"))
    mist_f = _load_mist_float(m_path)
    shadow = np.asarray(Image.open(s_path).convert("L"), dtype=np.float32) / 255.0
    norm_rgb = np.asarray(Image.open(n_path).convert("RGB"))

    ink = _compute_combined_edges(norm_rgb, mist_f, focus_mist=focus_mist)

    comic = render_comic_halftone(photo_rgb, shadow, ink)
    botan = render_ink_botanical(photo_rgb, shadow, ink)
    neon = render_miami_neon(photo_rgb, shadow, ink)

    Image.fromarray(comic, mode="RGB").save(os.path.join(dirs["comic_halftone"], fname), compress_level=3)
    Image.fromarray(botan, mode="RGB").save(os.path.join(dirs["ink_botanical"], fname), compress_level=3)
    Image.fromarray(neon, mode="RGB").save(os.path.join(dirs["miami_neon"], fname), compress_level=3)
    return True


def synthesize_segment(out_root, seg_tag, workers=None, focus_mist=0.12):
    dirs = {
        k: os.path.join(out_root, k, seg_tag)
        for k in ("photoreal", "aux_mist", "aux_shadow", "aux_normal", "comic_halftone", "ink_botanical", "miami_neon")
    }
    for k in ("comic_halftone", "ink_botanical", "miami_neon"):
        os.makedirs(dirs[k], exist_ok=True)

    frames = sorted(os.path.basename(p) for p in glob.glob(os.path.join(dirs["photoreal"], "frame_*.png")))
    tasks = [(fn, dirs, float(focus_mist)) for fn in frames]
    max_w = workers or max(2, min(16, (os.cpu_count() or 4)))
    if len(tasks) <= 2 or max_w == 1:
        count = sum(1 for t in tasks if _process_one_frame(t))
    else:
        with ProcessPoolExecutor(max_workers=max_w) as ex:
            count = sum(1 for ok in ex.map(_process_one_frame, tasks) if ok)
    print(f"[apply_extra_npr_looks] {seg_tag}: generated {count} frames across comic_halftone / ink_botanical / miami_neon")
    return count


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-root", required=True)
    ap.add_argument("--seg", required=True)
    ap.add_argument("--workers", type=int, default=0)
    ap.add_argument("--focus-mist", type=float, default=0.12)
    args = ap.parse_args()
    synthesize_segment(args.out_root, args.seg, workers=args.workers or None, focus_mist=args.focus_mist)
