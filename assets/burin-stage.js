/**
 * Source Coco — Real-Time 60fps Copperplate Burin Engraving Stage
 * Procedural variable-width burin stroke engine inspired by fine-art botanical etchings:
 * directional upper-left light shading, ruled sky/ocean hatching, continuous 60fps trade-wind
 * palm kinematics, and critically damped camera cinematography across Checkout Plates I–IV.
 */

const W = 900;
const H = 1125;
const TAU = Math.PI * 2;
const LIGHT = norm2(-0.74, -0.67); // upper-left illumination

const PLATES = [
  ['PLATE I · PALM GROVE', 'MIAMI HARVEST · COASTAL TABLE'],
  ['PLATE II · 304 STEEL BORE', 'CALYX PRY & CONICAL CORK'],
  ['PLATE III · BALL® GLASS', 'COLD GRAVITY POUR · 36°F'],
  ['PLATE IV · SEALED 36°F', '64 OZ GLASS · READY TO DISPATCH'],
];

const CAMERA_PRESETS = [
  { cx: 450, cy: 562.5, z: 1.00, bgDim: 1.00 }, // Plate I: full palm grove + table
  { cx: 325, cy: 808.0, z: 1.92, bgDim: 0.42 }, // Plate II: coconut + furador macro
  { cx: 552, cy: 820.0, z: 1.88, bgDim: 0.44 }, // Plate III: pitcher -> Ball jar pour
  { cx: 462, cy: 804.0, z: 1.30, bgDim: 0.72 }, // Plate IV: sealed Ball jar + full craft ensemble
];

const $ = (id) => document.getElementById(id);
const canvas = $('ln-stage-canvas');
const stageEl = $('ln-stage-frame') || canvas?.parentElement;
const plateNumEl = $('ln-plate-num');
const plateCapEl = $('ln-plate-caption');
const fallbackImg = $('ln-stage-fallback');
const stepPips = Array.from(document.querySelectorAll('[data-plate-step]'));
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

// ---------------------------------------------------------------------------
// Math & Easing Helpers
// ---------------------------------------------------------------------------
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
function easeOutCubic(t) {
  const u = 1 - clamp(t, 0, 1);
  return 1 - u * u * u;
}
function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function norm2(x, y) {
  const m = Math.hypot(x, y) || 1;
  return [x / m, y / m];
}
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function quadPt(p0, p1, p2, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}
function cubicPt(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const u2 = u * u, t2 = t * t;
  return [
    u2 * u * p0[0] + 3 * u2 * t * p1[0] + 3 * u * t2 * p2[0] + t2 * t * p3[0],
    u2 * u * p0[1] + 3 * u2 * t * p1[1] + 3 * u * t2 * p2[1] + t2 * t * p3[1],
  ];
}
function sampleCubic(p0, p1, p2, p3, n) {
  const out = [];
  for (let i = 0; i <= n; i++) out.push(cubicPt(p0, p1, p2, p3, i / n));
  return out;
}
function sampleQuad(p0, p1, p2, n) {
  const out = [];
  for (let i = 0; i <= n; i++) out.push(quadPt(p0, p1, p2, i / n));
  return out;
}
function rotPt(x, y, cx, cy, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const dx = x - cx, dy = y - cy;
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
}
function xformPts(pts, cx, cy, ang, tx = 0, ty = 0) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return pts.map(([x, y]) => {
    const dx = x - cx, dy = y - cy;
    return [cx + dx * c - dy * s + tx, cy + dx * s + dy * c + ty];
  });
}

// ---------------------------------------------------------------------------
// Palette & Burin Stroke Primitives
// ---------------------------------------------------------------------------
const PAPER_HEX = '#080808';
const INK_RGB = '244,241,234'; // warm archival ivory ink on obsidian copperplate

function ink(a) {
  return `rgba(${INK_RGB},${clamp(a, 0, 1).toFixed(3)})`;
}

function slicePolyline(pts, frac) {
  if (frac >= 0.999) return pts;
  if (frac <= 0.001 || pts.length < 2) return null;
  let total = 0;
  const segs = [];
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segs.push(d);
    total += d;
  }
  if (total < 1e-4) return null;
  const target = total * frac;
  const out = [pts[0]];
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    const d = segs[i];
    if (acc + d >= target) {
      const r = d > 1e-5 ? (target - acc) / d : 0;
      out.push([
        lerp(pts[i][0], pts[i + 1][0], r),
        lerp(pts[i][1], pts[i + 1][1], r),
      ]);
      break;
    }
    acc += d;
    out.push(pts[i + 1]);
  }
  return out.length >= 2 ? out : null;
}

/**
 * Core Copperplate Burin Stroke:
 * Variable-width swelling & tapering chisel polygon modulated by directional light.
 */
function drawBurin(ctx, rawPts, opts = {}) {
  const reveal = opts.reveal ?? 1;
  const pts = reveal < 0.999 ? slicePolyline(rawPts, reveal) : rawPts;
  if (!pts || pts.length < 2) return;

  const alpha = opts.alpha ?? 0.92;
  if (alpha <= 0.004) return;
  const wMin = opts.wMin ?? 0.35;
  const wMax = opts.wMax ?? 1.9;
  const ta = opts.ta ?? 0.14;
  const tb = opts.tb ?? 0.14;
  const sw = opts.sw ?? 0.35;
  const lit = opts.lit ?? 0.65;

  // Fast hairline path for fine crosshatching & ruled lines
  if (wMax <= 0.92) {
    ctx.strokeStyle = ink(alpha);
    ctx.lineWidth = (wMin + wMax) * 0.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    return;
  }

  const n = pts.length;
  const left = new Array(n);
  const right = new Array(n);

  for (let i = 0; i < n; i++) {
    const pPrev = pts[i > 0 ? i - 1 : i];
    const pNext = pts[i < n - 1 ? i + 1 : i];
    const tx = pNext[0] - pPrev[0];
    const ty = pNext[1] - pPrev[1];
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;

    const s = i / (n - 1);
    const taperA = ta > 0 ? Math.pow(clamp(s / ta, 0, 1), 0.52) : 1;
    const taperB = tb > 0 ? Math.pow(clamp((1 - s) / tb, 0, 1), 0.52) : 1;
    const swell = 1 + sw * Math.sin(Math.PI * s);

    // Directional engraving light: shadow-side contour swells fuller
    const ndl = nx * LIGHT[0] + ny * LIGHT[1];
    const shadeFactor = 1 - lit * 0.45 * clamp(ndl, -1, 1);

    const w = lerp(wMin, wMax, taperA * taperB) * swell * shadeFactor;
    const hw = Math.max(0.18, w * 0.5);
    left[i] = [pts[i][0] + nx * hw, pts[i][1] + ny * hw];
    right[i] = [pts[i][0] - nx * hw, pts[i][1] - ny * hw];
  }

  ctx.fillStyle = ink(alpha);
  ctx.beginPath();
  ctx.moveTo(left[0][0], left[0][1]);
  for (let i = 1; i < n; i++) ctx.lineTo(left[i][0], left[i][1]);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  ctx.fill();
}

function drawHairline(ctx, x0, y0, x1, y1, w, alpha) {
  if (alpha <= 0.004) return;
  ctx.strokeStyle = ink(alpha);
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function fillPlateMask(ctx, pts) {
  if (!pts || pts.length < 3) return;
  ctx.fillStyle = PAPER_HEX;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------------------
// Ruled Engraving Sky, Sun, Clouds & Gulls
// ---------------------------------------------------------------------------
function subtractIntervals(segs, cutA, cutB) {
  if (cutB <= cutA) return segs;
  const out = [];
  for (let i = 0; i < segs.length; i++) {
    const [a, b] = segs[i];
    if (cutB <= a || cutA >= b) {
      out.push([a, b]);
    } else {
      if (cutA > a + 1.5) out.push([a, cutA]);
      if (cutB < b - 1.5) out.push([cutB, b]);
    }
  }
  return out;
}

function buildClouds(t) {
  const drift1 = ((t * 4.0 + 110) % 1080) - 90;
  const drift2 = (((t * 2.7) + 490) % 1120) - 110;
  const drift3 = (((t * 1.9) + 810) % 1100) - 100;
  return [
    { x: drift1, y: 122, sx: 0.94, sy: 0.84, puffs: [[-66, 8, 36], [-26, -12, 46], [24, -18, 52], [72, 2, 38]] },
    { x: drift2, y: 318, sx: 0.90, sy: 0.82, puffs: [[-54, 6, 28], [-12, -10, 38], [34, -8, 34], [68, 8, 25]] },
    { x: drift3, y: 236, sx: 0.72, sy: 0.70, puffs: [[-42, 6, 24], [0, -10, 32], [44, 4, 26]] },
  ];
}

function drawSkyAndSun(ctx, t, intro, dim) {
  const skyReveal = easeOutCubic(clamp(intro / 0.55, 0, 1));
  const sunX = 668;
  const sunY = 172;
  const sunR = 47;
  const haloR = 88;
  const clouds = buildClouds(t);

  // 1. Ruled copperplate horizontal sky lines parting cleanly around sun halo & clouds
  const yStart = 28;
  const yEnd = 562;
  const stepY = 7.4;
  ctx.lineCap = 'butt';

  for (let y = yStart, idx = 0; y <= yEnd; y += stepY, idx++) {
    const lineProg = clamp((skyReveal * 1.35) - (idx / 95), 0, 1);
    if (lineProg <= 0.01) continue;

    let segs = [[24, lerp(24, W - 24, easeOutCubic(lineProg))]];

    // Part around sun corona
    const dySun = y - sunY;
    if (Math.abs(dySun) < haloR) {
      const dx = Math.sqrt(haloR * haloR - dySun * dySun);
      segs = subtractIntervals(segs, sunX - dx, sunX + dx);
    }

    // Part around cumulus cloud puffs
    for (let c = 0; c < clouds.length; c++) {
      const cl = clouds[c];
      for (let p = 0; p < cl.puffs.length; p++) {
        const [px, py, pr] = cl.puffs[p];
        const cy = cl.y + py * cl.sy;
        const rY = pr * cl.sy * 0.92;
        const rX = pr * cl.sx * 1.12;
        const dy = y - cy;
        if (Math.abs(dy) < rY) {
          const dx = rX * Math.sqrt(1 - (dy * dy) / (rY * rY));
          segs = subtractIntervals(segs, cl.x + px * cl.sx - dx, cl.x + px * cl.sx + dx);
        }
      }
      // Flat cloud base cutout
      if (y > cl.y + 4 && y < cl.y + 24 * cl.sy) {
        segs = subtractIntervals(segs, cl.x - 94 * cl.sx, cl.x + 98 * cl.sx);
      }
    }

    const horizonFade = 1 - smoothstep(420, yEnd, y) * 0.42;
    const alpha = (0.20 + 0.06 * Math.sin(idx * 0.23)) * horizonFade * dim;
    ctx.strokeStyle = ink(alpha);
    ctx.lineWidth = 0.62;
    ctx.beginPath();
    for (let s = 0; s < segs.length; s++) {
      ctx.moveTo(segs[s][0], y);
      ctx.lineTo(segs[s][1], y);
    }
    ctx.stroke();
  }

  // 2. Radiant copperplate sun disk + engraved rays
  const sunProg = easeOutCubic(clamp((intro - 0.08) / 0.45, 0, 1));
  if (sunProg > 0.01) {
    const rayCount = 32;
    const rotSlow = t * 0.045;
    for (let i = 0; i < rayCount; i++) {
      const ang = (i / rayCount) * TAU + rotSlow;
      const isMajor = i % 2 === 0;
      const r0 = sunR + 6;
      const r1 = r0 + (isMajor ? 28 + 3 * Math.sin(t * 1.4 + i) : 16) * sunProg;
      drawHairline(
        ctx,
        sunX + Math.cos(ang) * r0,
        sunY + Math.sin(ang) * r0,
        sunX + Math.cos(ang) * r1,
        sunY + Math.sin(ang) * r1,
        isMajor ? 0.95 : 0.62,
        (isMajor ? 0.68 : 0.42) * dim
      );
    }
    // Sun rim double circle
    const ringPts = [];
    const ringPts2 = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * TAU;
      ringPts.push([sunX + Math.cos(a) * sunR, sunY + Math.sin(a) * sunR]);
      ringPts2.push([sunX + Math.cos(a) * (sunR - 5.5), sunY + Math.sin(a) * (sunR - 5.5)]);
    }
    drawBurin(ctx, ringPts, { wMin: 0.9, wMax: 2.0, ta: 0.02, tb: 0.02, sw: 0.1, alpha: 0.92 * dim, reveal: sunProg });
    drawBurin(ctx, ringPts2, { wMin: 0.5, wMax: 0.85, alpha: 0.45 * dim, reveal: sunProg });
  }

  // 3. Sculpted engraved cumulus clouds with underside hatching
  const cloudProg = easeOutCubic(clamp((intro - 0.14) / 0.48, 0, 1));
  if (cloudProg > 0.01) {
    for (let c = 0; c < clouds.length; c++) {
      const cl = clouds[c];
      const baseY = cl.y + 18 * cl.sy;
      const outline = [];
      const xL = cl.x - 98 * cl.sx;
      const xR = cl.x + 102 * cl.sx;
      outline.push([xL, baseY]);
      const knots = [
        [cl.x - 86 * cl.sx, cl.y - 6 * cl.sy],
        [cl.x - 54 * cl.sx, cl.y - 28 * cl.sy],
        [cl.x - 20 * cl.sx, cl.y - 46 * cl.sy],
        [cl.x + 22 * cl.sx, cl.y - 58 * cl.sy],
        [cl.x + 62 * cl.sx, cl.y - 34 * cl.sy],
        [cl.x + 92 * cl.sx, cl.y - 10 * cl.sy],
        [xR, baseY],
      ];
      for (let k = 0; k < knots.length - 1; k++) {
        const a = knots[k], b = knots[k + 1];
        const midX = (a[0] + b[0]) * 0.5;
        const midY = Math.min(a[1], b[1]) - 11 * cl.sy;
        for (let s = 1; s <= 5; s++) {
          outline.push(quadPt(a, [midX, midY], b, s / 5));
        }
      }
      outline.push([xL, baseY]);
      drawBurin(ctx, outline, { wMin: 0.65, wMax: 1.55, ta: 0.06, tb: 0.06, alpha: 0.68 * dim, reveal: cloudProg });
      // Underside engraved shade hatch lines
      for (let h = 1; h <= 3; h++) {
        const hy = baseY - h * 4.6;
        const pad = h * 14 * cl.sx;
        drawHairline(ctx, xL + pad, hy, xR - pad * 0.8, hy, 0.58, (0.36 - h * 0.07) * dim * cloudProg);
      }
    }
  }

  // 4. Gliding coastal gulls (5 birds wheeling smoothly across the sky)
  const gullProg = smoothstep(0.35, 0.72, intro);
  if (gullProg > 0.01) {
    const gulls = [
      { bx: 480, by: 158, spd: 18, sc: 1.05, ph: 0.0 },
      { bx: 552, by: 192, spd: 15, sc: 0.85, ph: 1.4 },
      { bx: 618, by: 146, spd: 21, sc: 0.72, ph: 2.8 },
      { bx: 392, by: 232, spd: 13, sc: 0.64, ph: 4.1 },
      { bx: 704, by: 214, spd: 16, sc: 0.78, ph: 5.2 },
    ];
    for (let i = 0; i < gulls.length; i++) {
      const g = gulls[i];
      const gx = ((g.bx + t * g.spd) % 980) - 40;
      const gy = g.by + Math.sin(t * 1.15 + g.ph) * 9;
      const flap = Math.sin(t * 4.4 + g.ph * 2.1);
      const wingY = -6 * g.sc + flap * 7.5 * g.sc;
      const span = 16 * g.sc;
      const pts = [
        [gx - span, gy + wingY * 0.6],
        [gx - span * 0.45, gy - 5 * g.sc + wingY * 0.4],
        [gx, gy + 1.5 * g.sc],
        [gx + span * 0.45, gy - 5 * g.sc + wingY * 0.4],
        [gx + span, gy + wingY * 0.6],
      ];
      drawBurin(ctx, pts, { wMin: 0.5, wMax: 1.55, ta: 0.15, tb: 0.15, sw: 0.2, alpha: 0.84 * dim * gullProg });
    }
  }
}

// ---------------------------------------------------------------------------
// Biscayne Bay Ocean, Horizon & Far Coastal Shore
// ---------------------------------------------------------------------------
function drawOceanAndShore(ctx, t, intro, dim) {
  const prog = easeOutCubic(clamp((intro - 0.18) / 0.48, 0, 1));
  if (prog <= 0.01) return;

  const horizonY = 568;
  const shoreY = 690;

  // Horizon hairline
  drawHairline(ctx, 24, horizonY, lerp(24, W - 24, prog), horizonY, 0.95, 0.62 * dim);

  // Distant Miami headland / Key Biscayne silhouette on far right
  const headland = [
    [604, horizonY],
    [654, horizonY - 5],
    [712, horizonY - 9],
    [786, horizonY - 12],
    [846, horizonY - 7],
    [876, horizonY],
  ];
  drawBurin(ctx, headland, { wMin: 0.6, wMax: 1.25, alpha: 0.52 * dim, reveal: prog });

  // Tiny distant shoreline palms on the headland
  const distPalms = [
    { x: 752, y: horizonY - 10, h: 36, lean: -6 },
    { x: 774, y: horizonY - 11, h: 28, lean: 5 },
    { x: 812, y: horizonY - 9, h: 22, lean: -3 },
  ];
  for (let i = 0; i < distPalms.length; i++) {
    const dp = distPalms[i];
    const sw = Math.sin(t * 1.1 + i * 1.7) * 2.2;
    const tipX = dp.x + dp.lean + sw;
    const tipY = dp.y - dp.h;
    drawBurin(ctx, [[dp.x, dp.y], [dp.x + dp.lean * 0.4, dp.y - dp.h * 0.55], [tipX, tipY]], {
      wMin: 0.5, wMax: 1.2, alpha: 0.55 * dim, reveal: prog,
    });
    for (let f = 0; f < 5; f++) {
      const a = -Math.PI * 0.9 + (f / 4) * Math.PI * 0.95;
      drawHairline(
        ctx, tipX, tipY,
        tipX + Math.cos(a) * (12 + (f % 2) * 3),
        tipY + Math.sin(a) * 8 + 4,
        0.65, 0.46 * dim * prog
      );
    }
  }

  // Perspective-spaced animated Biscayne Bay wave engravings + shimmering sun path
  const sunX = 668;
  const rows = 20;
  for (let r = 0; r < rows; r++) {
    const u = r / (rows - 1);
    const y = lerp(horizonY + 5, shoreY - 4, u * u * 0.65 + u * 0.35);
    const waveCount = 7 + Math.floor((1 - u) * 5);
    const amp = lerp(0.9, 2.8, u);
    for (let w = 0; w < waveCount; w++) {
      const seed = r * 31 + w * 13;
      const baseSpan = lerp(34, 118, u) * (0.7 + 0.55 * hash(seed));
      const speed = lerp(6, 22, u) * (w % 2 === 0 ? 1 : -0.65);
      const cx = ((hash(seed + 7) * 920 + t * speed + 960) % 920) - 20;
      const x0 = Math.max(24, cx - baseSpan * 0.5);
      const x1 = Math.min(W - 24, cx + baseSpan * 0.5);
      if (x1 - x0 < 8) continue;

      const distSun = Math.abs(cx - sunX);
      const glintBoost = Math.exp(-(distSun * distSun) / (2 * Math.pow(lerp(56, 130, u), 2)));
      const shimmer = 0.5 + 0.5 * Math.sin(t * 3.1 + seed);
      const alpha = (0.18 + 0.24 * u + glintBoost * (0.34 + 0.22 * shimmer)) * dim * prog;

      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const kf = k / 6;
        const px = lerp(x0, x1, kf);
        const py = y + Math.sin(kf * Math.PI * 2 + t * 2.1 + seed) * amp * Math.sin(kf * Math.PI);
        pts.push([px, py]);
      }
      drawBurin(ctx, pts, {
        wMin: 0.45,
        wMax: 0.72 + glintBoost * 0.75 + u * 0.45,
        alpha,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// Hero Sweeping Miami Coconut Palms + Hanging Young Coconuts
// ---------------------------------------------------------------------------
function drawCoconutShape(ctx, cx, cy, rx, ry, rot, dim, opts = {}) {
  const fillBg = opts.fillBg ?? true;
  const showCalyx = opts.showCalyx ?? true;
  const boreProg = opts.boreProg ?? 0;
  const detail = opts.detail ?? 1;
  const reveal = opts.reveal ?? 1;

  // Authentic young green coconut silhouette (slight pear-ovoid shoulder + tri-lobe bottom)
  const hull = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU;
    const ca = Math.cos(a), sa = Math.sin(a);
    // Slightly fuller bottom-middle, gently tapered crown
    const taper = 1 + 0.065 * sa - 0.045 * Math.cos(2 * a) + 0.025 * Math.sin(3 * a);
    const px = ca * rx * taper;
    const py = sa * ry * (1 + 0.03 * Math.cos(a * 2));
    hull.push(rotPt(cx + px, cy + py, cx, cy, rot));
  }

  if (fillBg) fillPlateMask(ctx, hull);

  // Primary sculpted burin contour
  drawBurin(ctx, hull, {
    wMin: 1.0,
    wMax: 2.9 * detail,
    ta: 0.02,
    tb: 0.02,
    sw: 0.14,
    lit: 0.82,
    alpha: 0.96 * dim,
    reveal,
  });

  if (reveal < 0.35) return;

  // 3 botanical husk vertical meridian ribs (subtle ovoid facet lines)
  const ribs = [-0.46, 0.04, 0.52];
  for (let r = 0; r < ribs.length; r++) {
    const frac = ribs[r];
    const ribPts = [];
    for (let k = 0; k <= 12; k++) {
      const s = k / 12;
      const phi = lerp(-Math.PI * 0.42, Math.PI * 0.44, s);
      const px = Math.cos(phi) * rx * frac;
      const py = Math.sin(phi) * ry * 0.94;
      ribPts.push(rotPt(cx + px, cy + py, cx, cy, rot));
    }
    drawBurin(ctx, ribPts, {
      wMin: 0.4,
      wMax: 0.95 * detail,
      ta: 0.22,
      tb: 0.22,
      alpha: (0.34 + (frac > 0 ? 0.16 : 0)) * dim,
      reveal,
    });
  }

  // Directional copperplate meridian hatching feathered organically across right/bottom shadow crescent
  const hatchLines = Math.round(15 * detail);
  for (let i = 0; i < hatchLines; i++) {
    const u = i / Math.max(1, hatchLines - 1);
    const yOff = lerp(-0.70, 0.80, u);
    const halfW = Math.sqrt(Math.max(0.05, 1 - yOff * yOff)) * rx * 0.94;
    // Organic staggered feathering so hatching melts smoothly into sunlit left hemisphere
    const stagger = (i % 2 === 0 ? -0.14 : 0.08) + 0.06 * Math.sin(i * 1.9);
    const startX = clamp(lerp(0.26, -0.34, Math.pow(u, 1.35)) + stagger, -0.58, 0.65) * halfW;
    const endX = halfW * 0.95;
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const kf = k / 8;
      const px = lerp(startX, endX, kf);
      const curveY = yOff * ry + Math.sin(kf * Math.PI) * ry * 0.085 * (yOff > 0 ? 1 : -0.35);
      pts.push(rotPt(cx + px, cy + curveY, cx, cy, rot));
    }
    drawBurin(ctx, pts, {
      wMin: 0.28,
      wMax: (0.68 + 0.48 * u) * detail,
      ta: 0.34,
      tb: 0.14,
      alpha: (0.24 + 0.30 * u) * dim,
      reveal,
    });
  }

  // Secondary cross-hatch in deepest lower-right shadow core
  if (detail >= 0.85) {
    for (let i = 0; i < 6; i++) {
      const u = i / 5;
      const x0 = lerp(0.24, 0.72, u) * rx;
      const y0 = lerp(0.08, 0.34, u) * ry;
      const x1 = x0 - rx * 0.16;
      const y1 = Math.min(ry * 0.82, y0 + ry * 0.42);
      const pA = rotPt(cx + x0, cy + y0, cx, cy, rot);
      const pB = rotPt(cx + x1, cy + y1, cx, cy, rot);
      drawHairline(ctx, pA[0], pA[1], pB[0], pB[1], 0.6, 0.34 * dim * reveal);
    }
  }

  // Crisp upper-left sunlit specular glint arcs
  const spec = sampleQuad(
    rotPt(cx - rx * 0.56, cy - ry * 0.26, cx, cy, rot),
    rotPt(cx - rx * 0.52, cy - ry * 0.56, cx, cy, rot),
    rotPt(cx - rx * 0.22, cy - ry * 0.68, cx, cy, rot),
    8
  );
  drawBurin(ctx, spec, { wMin: 0.5, wMax: 1.45 * detail, ta: 0.25, tb: 0.25, alpha: 0.74 * dim, reveal });

  // Clean dark circular bore hole when bored (boreProg > 0)
  if (boreProg > 0.05) {
    const bRx = rx * 0.25 * boreProg;
    const bRy = ry * 0.095 * boreProg;
    const bY = cy - ry * 0.88;
    const outerRim = [];
    const innerHole = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * TAU;
      outerRim.push(rotPt(cx + Math.cos(a) * (bRx + 3.5), bY + Math.sin(a) * (bRy + 2.0), cx, cy, rot));
      innerHole.push(rotPt(cx + Math.cos(a) * bRx, bY + Math.sin(a) * bRy, cx, cy, rot));
    }
    fillPlateMask(ctx, outerRim);
    // Bright bevel inner coir rim
    drawBurin(ctx, outerRim, { wMin: 0.8, wMax: 1.9, alpha: 0.92 * dim });
    // Deep hatched interior bore well
    drawBurin(ctx, innerHole, { wMin: 0.7, wMax: 1.6, alpha: 0.82 * dim });
    for (let h = -2; h <= 2; h++) {
      const hx = h * bRx * 0.32;
      const p0 = rotPt(cx + hx, bY - bRy * 0.65, cx, cy, rot);
      const p1 = rotPt(cx + hx, bY + bRy * 0.75, cx, cy, rot);
      drawHairline(ctx, p0[0], p0[1], p1[0], p1[1], 0.55, 0.38 * dim);
    }
  }

  // Attached botanical 5-petal calyx flower cap (only when not popped off!)
  if (showCalyx) {
    drawCalyxFlower(ctx, cx, cy - ry * 0.93, rx * 0.42, rot, dim, reveal);
  }
}

function drawCalyxFlower(ctx, x, y, r, rot, dim, reveal = 1) {
  // Overlapping woody botanical coconut calyx sepals (authentic layered crown)
  const petals = [
    [-0.95, 0.28, -0.45, -0.34, 0.05, 0.14],
    [-0.38, 0.22, 0.02, -0.42, 0.42, 0.20],
    [0.08, 0.18, 0.55, -0.32, 0.96, 0.28],
    [-0.65, 0.36, -0.18, 0.02, 0.28, 0.34],
    [-0.12, 0.34, 0.36, 0.04, 0.76, 0.38],
  ];
  for (let i = 0; i < petals.length; i++) {
    const [x0, y0, x1, y1, x2, y2] = petals[i];
    const pts = sampleQuad(
      rotPt(x + x0 * r, y + y0 * r, x, y, rot),
      rotPt(x + x1 * r, y + y1 * r, x, y, rot),
      rotPt(x + x2 * r, y + y2 * r, x, y, rot),
      8
    );
    const closed = [...pts, rotPt(x + (x0 + x2) * 0.5 * r, y + (y0 + y2) * 0.5 * r + r * 0.12, x, y, rot)];
    fillPlateMask(ctx, closed);
    drawBurin(ctx, pts, { wMin: 0.75, wMax: 1.9, ta: 0.1, tb: 0.1, alpha: 0.92 * dim, reveal });
  }
  // Tiny woody stem nub
  const stem = [
    rotPt(x - r * 0.14, y - r * 0.26, x, y, rot),
    rotPt(x - r * 0.08, y - r * 0.56, x, y, rot),
    rotPt(x + r * 0.12, y - r * 0.54, x, y, rot),
    rotPt(x + r * 0.15, y - r * 0.24, x, y, rot),
  ];
  fillPlateMask(ctx, stem);
  drawBurin(ctx, stem, { wMin: 0.7, wMax: 1.6, alpha: 0.9 * dim, reveal });
}

function drawPalmFrond(ctx, ox, oy, angle, length, droop, wind, leaflets, dim, reveal, sideBias = 1) {
  if (reveal <= 0.01) return;
  const bend = droop + wind * 0.22;
  const p0 = [ox, oy];
  const p1 = [
    ox + Math.cos(angle) * length * 0.52,
    oy + Math.sin(angle) * length * 0.52 - length * 0.06,
  ];
  const p2 = [
    ox + Math.cos(angle + bend * 0.65) * length,
    oy + Math.sin(angle + bend * 0.65) * length + length * 0.24 * Math.abs(Math.cos(angle)),
  ];

  const rachis = sampleQuad(p0, p1, p2, 16);
  drawBurin(ctx, rachis, { wMin: 0.55, wMax: 2.35, ta: 0.04, tb: 0.25, sw: 0.1, alpha: 0.92 * dim, reveal });

  const count = Math.floor(leaflets * reveal);
  for (let i = 2; i <= count; i++) {
    const s = i / leaflets;
    const base = quadPt(p0, p1, p2, s);
    const nxt = quadPt(p0, p1, p2, Math.min(1, s + 0.04));
    const tang = Math.atan2(nxt[1] - base[1], nxt[0] - base[0]);
    const env = Math.sin(Math.pow(s, 0.72) * Math.PI);
    const lLen = length * 0.27 * env * (0.85 + 0.22 * hash(i * 19 + length));

    // Upper & lower hanging pinnae (leaflets) with live breeze flutter
    for (let side = -1; side <= 1; side += 2) {
      if (sideBias !== 0 && side === -sideBias && s < 0.25) continue;
      const flutter = Math.sin(wind * 3.4 + i * 0.45 + side) * 0.08;
      const a0 = tang + side * (0.58 + 0.26 * s) + flutter;
      const droopX = Math.cos(a0) * lLen;
      const droopY = Math.sin(a0) * lLen + lLen * 0.48;
      const mid = [base[0] + droopX * 0.52, base[1] + droopY * 0.34];
      const tip = [base[0] + droopX, base[1] + droopY];
      const pts = sampleQuad(base, mid, tip, 5);
      drawBurin(ctx, pts, {
        wMin: 0.32,
        wMax: 1.05 * (0.55 + 0.45 * env),
        ta: 0.08,
        tb: 0.32,
        alpha: (0.62 + 0.28 * env) * dim,
      });
    }
  }
}

function drawHeroPalms(ctx, t, intro, dim) {
  const trunkProg = easeOutCubic(clamp((intro - 0.16) / 0.52, 0, 1));
  const frondProg = easeOutCubic(clamp((intro - 0.32) / 0.56, 0, 1));
  if (trunkProg <= 0.01) return;

  // Subtle multi-harmonic Miami trade-wind sway
  const gust = 0.72 + 0.34 * Math.sin(t * 0.37 + 0.8);
  const crownSway = (0.014 * Math.sin(t * 0.92 + 0.4) + 0.006 * Math.sin(t * 2.15)) * gust;

  // --- 1. Primary Sweeping Left Royal Coconut Palm ---
  const baseX = 76, baseY = 736;
  const crownX = 336 + crownSway * 290;
  const crownY = 278 + Math.abs(crownSway) * 52;
  const cp1 = [118, 520];
  const cp2 = [194, 344];
  const spineN = 28;
  const leftEdge = [];
  const rightEdge = [];

  for (let i = 0; i <= spineN; i++) {
    const s = i / spineN;
    const p = cubicPt([baseX, baseY], cp1, cp2, [crownX, crownY], s);
    const p2 = cubicPt([baseX, baseY], cp1, cp2, [crownX, crownY], Math.min(1, s + 0.02));
    const ang = Math.atan2(p2[1] - p[1], p2[0] - p[0]);
    const nx = -Math.sin(ang), ny = Math.cos(ang);
    const halfW = lerp(32, 12.5, Math.pow(s, 0.75)) + Math.exp(-s * 9) * 14;
    leftEdge.push([p[0] + nx * halfW, p[1] + ny * halfW]);
    rightEdge.push([p[0] - nx * halfW, p[1] - ny * halfW]);
  }

  // Mask ruled sky behind trunk cleanly
  const trunkPoly = [...leftEdge, ...rightEdge.slice().reverse()];
  fillPlateMask(ctx, trunkPoly);

  drawBurin(ctx, leftEdge, { wMin: 1.0, wMax: 2.3, ta: 0.04, tb: 0.05, alpha: 0.94 * dim, reveal: trunkProg });
  drawBurin(ctx, rightEdge, { wMin: 1.3, wMax: 3.1, ta: 0.04, tb: 0.05, alpha: 0.96 * dim, reveal: trunkProg });

  // Sculpted annular bark rings & shadow-side burin hatching along the trunk
  const ringCount = Math.floor(26 * trunkProg);
  for (let i = 1; i < ringCount; i++) {
    const s = i / 26;
    const idx = Math.min(spineN, Math.round(s * spineN));
    const L = leftEdge[idx];
    const R = rightEdge[idx];
    const mid = [(L[0] + R[0]) * 0.5, (L[1] + R[1]) * 0.5 + 4.5];
    drawBurin(ctx, sampleQuad(L, mid, R, 6), { wMin: 0.42, wMax: 1.05, ta: 0.14, tb: 0.1, alpha: 0.58 * dim });

    // Dense diagonal shadow hatch on right half of trunk
    const hStart = [lerp(L[0], R[0], 0.44), lerp(L[1], R[1], 0.44)];
    drawHairline(ctx, hStart[0], hStart[1], R[0] - 2, R[1] + 5, 0.7, 0.42 * dim);
  }

  // --- 2. Lush 11-Frond Swaying Palm Crown ---
  if (frondProg > 0.01) {
    const fronds = [
      { ang: -2.72, len: 245, droop: -0.45, lf: 24, ph: 0.1 },
      { ang: -2.26, len: 268, droop: -0.28, lf: 26, ph: 0.8 },
      { ang: -1.78, len: 238, droop: -0.10, lf: 22, ph: 1.6 },
      { ang: -1.24, len: 256, droop: 0.16, lf: 24, ph: 2.2 },
      { ang: -0.78, len: 298, droop: 0.34, lf: 28, ph: 2.9 },
      { ang: -0.34, len: 318, droop: 0.48, lf: 30, ph: 3.5 },
      { ang: 0.12, len: 282, droop: 0.56, lf: 26, ph: 4.1 },
      { ang: 0.58, len: 215, droop: 0.42, lf: 20, ph: 4.8 },
      { ang: 2.68, len: 236, droop: -0.58, lf: 22, ph: 5.4 },
      { ang: 2.26, len: 192, droop: -0.46, lf: 18, ph: 6.0 },
    ];
    for (let i = 0; i < fronds.length; i++) {
      const f = fronds[i];
      const wind = (Math.sin(t * 1.28 + f.ph) + 0.42 * Math.sin(t * 2.85 + f.ph * 1.4)) * gust * 0.24;
      drawPalmFrond(ctx, crownX, crownY, f.ang + crownSway, f.len, f.droop, wind, f.lf, dim, frondProg);
    }

    // --- 3. Hanging Cluster of Young Miami Coconuts Nestled Under the Crown ---
    const clusterBob = Math.sin(t * 1.45 + 0.3) * 0.055 * gust;
    const hanging = [
      { dx: -24, dy: 24, rx: 16, ry: 18.5, rot: 0.14 },
      { dx: 18, dy: 22, rx: 17, ry: 19.5, rot: -0.12 },
      { dx: -4, dy: 38, rx: 18.5, ry: 21.5, rot: 0.04 },
      { dx: 34, dy: 34, rx: 15.5, ry: 18.0, rot: -0.22 },
      { dx: -36, dy: 36, rx: 14.5, ry: 17.0, rot: 0.22 },
      { dx: 14, dy: 48, rx: 16.5, ry: 19.0, rot: -0.06 },
    ];
    for (let i = 0; i < hanging.length; i++) {
      const hc = hanging[i];
      const p = rotPt(crownX + hc.dx, crownY + hc.dy, crownX, crownY, clusterBob);
      drawHairline(ctx, crownX, crownY + 4, p[0], p[1] - hc.ry * 0.7, 1.1, 0.72 * dim * frondProg);
      drawCoconutShape(ctx, p[0], p[1], hc.rx, hc.ry, hc.rot + clusterBob, dim, {
        fillBg: true, showCalyx: true, detail: 0.48, reveal: frondProg,
      });
    }
  }

  // --- 4. Right Framing Canopy Fronds (Atmospheric Magazine Cover Balance) ---
  if (frondProg > 0.05) {
    const rPivotX = 918, rPivotY = 238;
    const rFronds = [
      { ang: 2.86, len: 258, droop: -0.34, lf: 24, ph: 1.2 },
      { ang: 2.52, len: 274, droop: -0.44, lf: 26, ph: 2.6 },
      { ang: 2.16, len: 218, droop: -0.36, lf: 20, ph: 4.0 },
    ];
    for (let i = 0; i < rFronds.length; i++) {
      const f = rFronds[i];
      const wind = (Math.sin(t * 1.18 + f.ph) + 0.38 * Math.sin(t * 2.5 + f.ph)) * gust * 0.22;
      drawPalmFrond(ctx, rPivotX, rPivotY, f.ang - crownSway * 0.8, f.len, f.droop, wind, f.lf, dim * 0.86, frondProg);
    }
  }
}

// ---------------------------------------------------------------------------
// Foreground Miami Teak Craft Table
// ---------------------------------------------------------------------------
function drawTeakTable(ctx, intro) {
  const prog = easeOutCubic(clamp((intro - 0.12) / 0.45, 0, 1));
  if (prog <= 0.01) return;

  const topY = 690;
  // Solid obsidian mask below horizon so table sits cleanly in front of ocean & palm base
  ctx.fillStyle = PAPER_HEX;
  ctx.fillRect(0, topY, W, H - topY);

  // Crisp bevelled table back edge
  drawBurin(ctx, [[20, topY], [W - 20, topY]], { wMin: 1.2, wMax: 2.4, ta: 0.03, tb: 0.03, alpha: 0.92, reveal: prog });
  drawHairline(ctx, 20, topY + 6, lerp(20, W - 20, prog), topY + 6, 0.72, 0.38);

  // Perspective plank join lines receding toward central vanishing point
  const vpX = 450, vpY = 472;
  const plankBottomX = [-120, 145, 450, 755, 1020];
  for (let i = 0; i < plankBottomX.length; i++) {
    const bx = plankBottomX[i];
    const tTop = (topY - vpY) / (H - vpY);
    const tx = lerp(vpX, bx, tTop);
    drawBurin(ctx, [[tx, topY], [bx, H]], { wMin: 0.55, wMax: 1.25, alpha: 0.34, reveal: prog });
  }

  // Horizontal engraved teak wood-grain undulations
  const grainRows = 22;
  for (let r = 0; r < grainRows; r++) {
    const u = r / (grainRows - 1);
    const y = lerp(topY + 14, H - 14, u * u * 0.42 + u * 0.58);
    const pts = [];
    for (let k = 0; k <= 18; k++) {
      const kf = k / 18;
      const x = lerp(24, W - 24, kf);
      const wave = Math.sin(kf * 7.5 + r * 1.9) * (1.5 + 1.8 * u) + Math.cos(kf * 15 - r) * 0.65;
      pts.push([x, y + wave]);
    }
    drawBurin(ctx, pts, { wMin: 0.35, wMax: 0.65, alpha: (0.14 + 0.11 * u), reveal: prog });
  }
}

function drawGroundShadow(ctx, cx, cy, rx, ry, alpha = 0.42) {
  // Copperplate hatched directional cast shadow toward lower-right
  const lines = 7;
  for (let i = 0; i < lines; i++) {
    const u = (i / (lines - 1)) * 2 - 1;
    const y = cy + u * ry;
    const w = Math.sqrt(Math.max(0, 1 - u * u)) * rx;
    const shift = (u + 1) * 8;
    drawHairline(ctx, cx - w * 0.72 + shift, y, cx + w * 1.18 + shift, y, 0.75, alpha * (1 - Math.abs(u) * 0.55));
  }
}

// ---------------------------------------------------------------------------
// Studio Props: 304 INOX Furador, Conical Cork, Pitcher & Ball® Mason Jar
// ---------------------------------------------------------------------------
function drawConicalCork(ctx, cx, cy, rot, scale = 1, alpha = 1) {
  if (alpha <= 0.02) return;
  const wTop = 14 * scale;
  const wBot = 8.5 * scale;
  const h = 23 * scale;
  const poly = xformPts([
    [cx - wTop, cy - h * 0.45],
    [cx + wTop, cy - h * 0.45],
    [cx + wBot, cy + h * 0.55],
    [cx - wBot, cy + h * 0.55],
  ], cx, cy, rot);
  fillPlateMask(ctx, poly);
  drawBurin(ctx, [...poly, poly[0]], { wMin: 0.75, wMax: 1.75, alpha: 0.94 * alpha });

  // Top elliptical green rind cap
  const topEll = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * TAU;
    topEll.push(rotPt(cx + Math.cos(a) * wTop, cy - h * 0.45 + Math.sin(a) * (4.2 * scale), cx, cy, rot));
  }
  fillPlateMask(ctx, topEll);
  drawBurin(ctx, topEll, { wMin: 0.7, wMax: 1.55, alpha: 0.92 * alpha });

  // Vertical fibrous coconut coir hatch lines on tapered cone
  for (let k = -2; k <= 2; k++) {
    const p0 = rotPt(cx + k * 4.2 * scale, cy - h * 0.25, cx, cy, rot);
    const p1 = rotPt(cx + k * 2.8 * scale, cy + h * 0.46, cx, cy, rot);
    drawHairline(ctx, p0[0], p0[1], p1[0], p1[1], 0.55, 0.45 * alpha);
  }
}

/**
 * 304 Stainless Steel T-Handle Furador (Origin = bevel tip at (0,0), handle extends along -Y)
 */
function drawFurador(ctx, tipX, tipY, ang, twist = 0, scale = 1, reveal = 1) {
  if (reveal <= 0.01) return;
  const S = scale;
  const shaftLen = 146 * S;
  const handleHalf = 58 * S;
  const handleR = 9.5 * S;
  const tubeR = 8.2 * S;

  const pt = (lx, ly) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    return [tipX + lx * c - ly * s, tipY + lx * s + ly * c];
  };

  // Hollow tapered beveled steel coring shaft
  const shaftPoly = [
    pt(-tubeR * 0.85, -18 * S),
    pt(0, 0), // beveled piercing tip
    pt(tubeR * 0.95, -24 * S),
    pt(tubeR * 0.88, -shaftLen),
    pt(-tubeR * 0.88, -shaftLen),
  ];
  fillPlateMask(ctx, shaftPoly);
  drawBurin(ctx, [...shaftPoly, shaftPoly[0]], { wMin: 0.95, wMax: 2.3, alpha: 0.96, reveal });

  // Longitudinal stainless sheen & hollow groove reflection lines (shifting subtly with twist)
  const glintShift = Math.sin(twist) * tubeR * 0.45;
  drawBurin(ctx, [pt(-tubeR * 0.32 + glintShift, -22 * S), pt(-tubeR * 0.32 + glintShift, -shaftLen + 6 * S)], {
    wMin: 0.55, wMax: 1.2, alpha: 0.65, reveal,
  });
  drawHairline(ctx, ...pt(tubeR * 0.36, -24 * S), ...pt(tubeR * 0.36, -shaftLen + 6 * S), 0.72, 0.44 * reveal);
  // Bevel cut ellipse highlight near tip
  const bevel = [
    pt(-tubeR * 0.72, -18 * S),
    pt(0, -5 * S),
    pt(tubeR * 0.82, -23 * S),
  ];
  drawBurin(ctx, bevel, { wMin: 0.65, wMax: 1.35, alpha: 0.78, reveal });

  // Machined T-Handle cylinder perpendicular at top (-shaftLen)
  const hy = -shaftLen;
  const hScaleX = Math.cos(twist * 0.35); // subtle 3D foreshortening when twisting!
  const hSpan = handleHalf * (0.76 + 0.24 * Math.abs(hScaleX));
  const handlePoly = [
    pt(-hSpan, hy - handleR),
    pt(hSpan, hy - handleR),
    pt(hSpan + 5 * S, hy),
    pt(hSpan, hy + handleR),
    pt(-hSpan, hy + handleR),
    pt(-hSpan - 5 * S, hy),
  ];
  fillPlateMask(ctx, handlePoly);
  drawBurin(ctx, [...handlePoly, handlePoly[0]], { wMin: 1.0, wMax: 2.45, alpha: 0.98, reveal });

  // Cylindrical machined specular bands on T-handle
  drawHairline(ctx, ...pt(-hSpan + 6 * S, hy - handleR * 0.42), ...pt(hSpan - 6 * S, hy - handleR * 0.42), 1.05, 0.72 * reveal);
  drawHairline(ctx, ...pt(-hSpan + 6 * S, hy + handleR * 0.48), ...pt(hSpan - 6 * S, hy + handleR * 0.48), 0.7, 0.42 * reveal);
  // Collar weld ring
  drawBurin(ctx, [pt(-tubeR * 1.18, hy + handleR + 3 * S), pt(tubeR * 1.18, hy + handleR + 3 * S)], {
    wMin: 0.8, wMax: 1.8, alpha: 0.85, reveal,
  });
}

/**
 * Chilled Brushed Stainless Pouring Pitcher
 */
function drawPitcher(ctx, cx, cy, rot, reveal = 1) {
  if (reveal <= 0.01) return;
  const T = (lx, ly) => rotPt(cx + lx, cy + ly, cx, cy, rot);

  // Curved ribbon handle on left
  const handleOuter = sampleCubic(T(-46, -64), T(-96, -58), T(-92, 34), T(-48, 42), 14);
  const handleInner = sampleCubic(T(-46, -51), T(-80, -47), T(-77, 22), T(-48, 30), 14);
  const handleLoop = [...handleOuter, ...handleInner.slice().reverse()];
  fillPlateMask(ctx, handleLoop);
  drawBurin(ctx, handleOuter, { wMin: 1.0, wMax: 2.4, alpha: 0.94, reveal });
  drawBurin(ctx, handleInner, { wMin: 0.75, wMax: 1.65, alpha: 0.76, reveal });

  // Sculpted stainless pitcher body with crisp right pouring spout
  const body = [
    T(-48, -76),
    T(-20, -79),
    T(36, -79),
    T(66, -86), // sharp pouring lip
    T(50, -56),
    T(52, 62),
    T(44, 78),
    T(-44, 78),
    T(-52, 62),
    T(-48, -76),
  ];
  fillPlateMask(ctx, body);
  drawBurin(ctx, body, { wMin: 1.0, wMax: 2.55, ta: 0.03, tb: 0.03, lit: 0.75, alpha: 0.96, reveal });

  // Top elliptical opening rim
  const rim = sampleQuad(T(-47, -76), T(2, -66), T(54, -77), 12);
  drawBurin(ctx, rim, { wMin: 0.7, wMax: 1.5, alpha: 0.74, reveal });

  // Vertical brushed-steel engraving reflections (dense dark-side flutes + bright specular bar)
  const flutes = [
    { x: -34, a: 0.76, w: 1.4 },
    { x: -25, a: 0.46, w: 0.75 },
    { x: -16, a: 0.25, w: 0.6 },
    { x: 14, a: 0.26, w: 0.6 },
    { x: 24, a: 0.44, w: 0.85 },
    { x: 33, a: 0.62, w: 1.15 },
    { x: 40, a: 0.48, w: 0.85 },
  ];
  for (let i = 0; i < flutes.length; i++) {
    const fl = flutes[i];
    drawBurin(ctx, [T(fl.x, -64), T(fl.x * 1.03, 66)], { wMin: 0.45, wMax: fl.w, ta: 0.12, tb: 0.12, alpha: fl.a, reveal });
  }
  // Bottom heel contour arc
  drawBurin(ctx, sampleQuad(T(-44, 70), T(0, 79), T(44, 70), 10), { wMin: 0.55, wMax: 1.1, alpha: 0.52, reveal });
}

/**
 * Iconic 64 oz / 32 oz Embossed Ball® Glass Mason Jar
 * Supports live contained liquid fill (0..1), animated meniscus ripples, effervescence,
 * chilled exterior condensation droplets, and threaded metal band lid!
 */
function drawBallJar(ctx, cx, cy, t, opts = {}) {
  const reveal = opts.reveal ?? 1;
  if (reveal <= 0.01) return;
  const fill = clamp(opts.fill ?? 0.28, 0, 0.94);
  const pourImpact = clamp(opts.pourImpact ?? 0, 0, 1);
  const lidProg = clamp(opts.lidProg ?? 0, 0, 1); // 0 = open, 1 = sealed flush
  const chill = clamp(opts.chill ?? 0.45, 0, 1);
  const halo = clamp(opts.halo ?? 0, 0, 1);

  const halfW = 72;
  const neckW = 54;
  const topY = cy - 118;
  const shY = cy - 78;
  const botY = cy + 104;

  // Optional collector's edition copperplate radiant chill-aura sunburst behind jar (Plate IV)
  if (halo > 0.02) {
    const rays = 36;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * TAU + t * 0.03;
      const major = i % 2 === 0;
      const r0 = 104;
      const r1 = r0 + (major ? 62 + 8 * Math.sin(t * 1.5 + i) : 34) * halo;
      drawHairline(
        ctx,
        cx + Math.cos(a) * r0,
        cy - 6 + Math.sin(a) * r0 * 1.18,
        cx + Math.cos(a) * r1,
        cy - 6 + Math.sin(a) * r1 * 1.18,
        major ? 0.9 : 0.55,
        (major ? 0.36 : 0.20) * halo
      );
    }
  }

  // Outer jar glass silhouette (authentic Ball Mason shoulders + straight body + curved heel)
  const leftWall = [
    [cx - neckW, topY],
    [cx - neckW, topY + 26],
    ...sampleCubic([cx - neckW, topY + 26], [cx - neckW - 2, shY - 12], [cx - halfW, shY - 6], [cx - halfW, shY + 22], 8).slice(1),
    [cx - halfW, botY - 22],
    ...sampleQuad([cx - halfW, botY - 22], [cx - halfW, botY], [cx - halfW + 22, botY], 6).slice(1),
  ];
  const rightWall = [
    [cx + halfW - 22, botY],
    ...sampleQuad([cx + halfW - 22, botY], [cx + halfW, botY], [cx + halfW, botY - 22], 6).slice(1),
    [cx + halfW, shY + 22],
    ...sampleCubic([cx + halfW, shY + 22], [cx + halfW, shY - 6], [cx + neckW + 2, shY - 12], [cx + neckW, topY + 26], 8).slice(1),
    [cx + neckW, topY],
  ];
  const jarOutline = [...leftWall, ...rightWall, leftWall[0]];

  // Mask table & background cleanly inside jar silhouette
  fillPlateMask(ctx, jarOutline);

  // Back interior glass rim (visible when open)
  if (lidProg < 0.85) {
    drawBurin(ctx, sampleQuad([cx - neckW, topY], [cx, topY - 10], [cx + neckW, topY], 12), {
      wMin: 0.65, wMax: 1.35, alpha: 0.52 * (1 - lidProg * 0.8), reveal,
    });
  }

  // --- Contained Raw Coconut Water (strictly bounded within inner glass walls!) ---
  if (fill > 0.02 && reveal > 0.3) {
    const innerHalfW = halfW - 7;
    const liqBot = botY - 7;
    const liqTop = lerp(liqBot - 10, shY + 14, fill);

    // Subtle luminous milky-translucent engraving fill lines inside liquid volume
    const lineStep = 6.2;
    for (let y = liqTop + 8; y < liqBot - 2; y += lineStep) {
      const distBot = liqBot - y;
      const cornerShrink = distBot < 16 ? (16 - distBot) * 0.72 : 0;
      const xL = cx - innerHalfW + cornerShrink;
      const xR = cx + innerHalfW - cornerShrink;
      const depth = (y - liqTop) / Math.max(1, liqBot - liqTop);
      drawHairline(ctx, xL, y, xR, y, 0.55, 0.14 + 0.10 * depth);
    }

    // Animated harmonic meniscus surface (gentle wave ripples amplified during pour!)
    const ripAmp = 1.6 + pourImpact * 3.4;
    const menFront = [];
    const menBack = [];
    for (let i = 0; i <= 20; i++) {
      const u = i / 20;
      const x = lerp(cx - innerHalfW, cx + innerHalfW, u);
      const ell = Math.sin(u * Math.PI);
      const rip = Math.sin(u * Math.PI * 3.2 - t * 5.8) * ripAmp * ell
                + Math.cos(u * Math.PI * 5.0 + t * 4.1) * (ripAmp * 0.45) * ell;
      menFront.push([x, liqTop + ell * 9.5 + rip]);
      menBack.push([x, liqTop - ell * 6.5 + rip * 0.55]);
    }
    drawBurin(ctx, menBack, { wMin: 0.48, wMax: 0.95, alpha: 0.48 });
    drawBurin(ctx, menFront, { wMin: 0.85, wMax: 2.05, alpha: 0.90 });

    // Ascending effervescent micro-bubbles inside liquid
    const bubbles = 8;
    for (let b = 0; b < bubbles; b++) {
      const seed = b * 43 + 7;
      const rise = (t * (0.28 + 0.22 * hash(seed)) + hash(seed + 3)) % 1;
      const by = lerp(liqBot - 10, liqTop + 12, rise);
      if (by <= liqTop + 6) continue;
      const bx = cx + (hash(seed + 9) - 0.5) * (innerHalfW * 1.45) + Math.sin(t * 2.4 + b) * 3.5;
      const br = 1.5 + hash(seed + 13) * 2.2;
      ctx.strokeStyle = ink((0.35 + 0.35 * pourImpact) * Math.sin(rise * Math.PI));
      ctx.lineWidth = 0.72;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, TAU);
      ctx.stroke();
    }
  }

  // Thick double glass wall interior edge highlights (authentic heavy Mason glass)
  drawBurin(ctx, [
    [cx - halfW + 7, shY + 24],
    [cx - halfW + 7, botY - 22],
  ], { wMin: 0.6, wMax: 1.35, ta: 0.12, tb: 0.12, alpha: 0.62, reveal });
  drawBurin(ctx, [
    [cx - halfW + 15, shY + 18],
    [cx - halfW + 15, botY - 28],
  ], { wMin: 0.45, wMax: 0.85, ta: 0.18, tb: 0.18, alpha: 0.38, reveal });
  drawBurin(ctx, [
    [cx + halfW - 8, shY + 24],
    [cx + halfW - 8, botY - 22],
  ], { wMin: 0.55, wMax: 1.15, ta: 0.14, tb: 0.14, alpha: 0.44, reveal });

  // Heavy glass base ellipse
  drawBurin(ctx, sampleQuad([cx - halfW + 16, botY - 9], [cx, botY + 2], [cx + halfW - 16, botY - 9], 12), {
    wMin: 0.7, wMax: 1.5, alpha: 0.62, reveal,
  });

  // Outer sculpted glass silhouette contour
  drawBurin(ctx, leftWall, { wMin: 1.05, wMax: 2.5, ta: 0.03, tb: 0.03, alpha: 0.96, reveal });
  drawBurin(ctx, rightWall, { wMin: 1.05, wMax: 2.65, ta: 0.03, tb: 0.03, alpha: 0.96, reveal });

  // Helical threaded glass neck rings (4 sculpted threads)
  if (lidProg < 0.92) {
    const threadAlpha = 0.78 * (1 - lidProg * 0.7);
    for (let r = 0; r < 4; r++) {
      const ty = topY + 6 + r * 6.2;
      drawBurin(ctx, sampleQuad([cx - neckW - 2, ty], [cx, ty + 7.5], [cx + neckW + 2, ty - 2], 12), {
        wMin: 0.65, wMax: 1.45, alpha: threadAlpha, reveal,
      });
    }
    // Front mouth lip
    drawBurin(ctx, sampleQuad([cx - neckW, topY], [cx, topY + 10], [cx + neckW, topY], 12), {
      wMin: 0.95, wMax: 2.1, alpha: 0.92 * (1 - lidProg * 0.8), reveal,
    });
  }

  // Embossed calligraphic "Ball" script + "MASON" engraving across jar face
  if (reveal > 0.45) {
    ctx.save();
    ctx.translate(cx, cy + 4);
    ctx.fillStyle = ink(0.68);
    ctx.font = 'italic 600 32px "Bodoni Moda", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Ball', 0, -6);
    // Decorative underline flourish under Ball script
    drawBurin(ctx, sampleQuad([-30, 12], [2, 18], [34, 8], 10), { wMin: 0.45, wMax: 1.2, alpha: 0.56 });
    ctx.fillStyle = ink(0.46);
    ctx.font = '500 8.5px "IBM Plex Mono", monospace';
    ctx.fillText('64 OZ · 36°F', 0, 29);
    ctx.restore();
  }

  // Chilled glass exterior condensation beads (36°F frost detail)
  if (chill > 0.08 && reveal > 0.5) {
    const drops = [
      [-52, -26, 2.8], [-44, 18, 2.2], [-56, 48, 3.1], [-24, -44, 2.0],
      [46, -34, 2.6], [54, 12, 3.0], [40, 56, 2.4], [18, -52, 2.1],
      [-32, 66, 2.5], [52, -6, 1.9], [-48, -4, 2.0], [28, 68, 2.3],
    ];
    for (let i = 0; i < drops.length; i++) {
      const [dx, dy, dr] = drops[i];
      const slide = (t * 2.2 + i * 7.3) % 18;
      const py = cy + dy + slide * 0.28 * chill;
      const px = cx + dx;
      ctx.strokeStyle = ink(0.58 * chill);
      ctx.lineWidth = 0.82;
      ctx.beginPath();
      ctx.ellipse(px, py, dr * 0.72, dr * 1.12, 0, 0, TAU);
      ctx.stroke();
      // Upper-left bright pinpoint highlight inside bead
      ctx.fillStyle = ink(0.82 * chill);
      ctx.beginPath();
      ctx.arc(px - dr * 0.24, py - dr * 0.34, 0.75, 0, TAU);
      ctx.fill();
    }
  }

  // Threaded brushed metal sealing band + domed lid (descends & locks smoothly in Plate IV!)
  if (lidProg > 0.01) {
    const liftY = (1 - easeOutCubic(lidProg)) * 96;
    const ly = topY - 4 - liftY;
    const lw = neckW + 6;
    const lh = 31;
    const lidAlpha = smoothstep(0.0, 0.35, lidProg);
    const bandPoly = [
      [cx - lw, ly],
      [cx + lw, ly],
      [cx + lw, ly + lh],
      ...sampleQuad([cx + lw, ly + lh], [cx, ly + lh + 9], [cx - lw, ly + lh], 10).slice(1),
    ];
    fillPlateMask(ctx, bandPoly);
    // Domed top plate
    const dome = sampleQuad([cx - lw + 4, ly], [cx, ly - 11], [cx + lw - 4, ly], 12);
    fillPlateMask(ctx, [...dome, [cx + lw, ly + 4], [cx - lw, ly + 4]]);
    drawBurin(ctx, dome, { wMin: 0.9, wMax: 2.1, alpha: 0.96 * lidAlpha });
    drawBurin(ctx, [...bandPoly, bandPoly[0]], { wMin: 1.0, wMax: 2.4, alpha: 0.98 * lidAlpha });
    // Vertical knurled metal band grip lines
    for (let k = -8; k <= 8; k++) {
      const kx = cx + (k / 8) * (lw - 6);
      drawHairline(ctx, kx, ly + 4, kx, ly + lh + 1, 0.62, (0.28 + 0.32 * (k > 1 ? 1 : 0.35)) * lidAlpha);
    }
    // Horizontal band bead rim
    drawBurin(ctx, sampleQuad([cx - lw, ly + 6], [cx, ly + 13], [cx + lw, ly + 6], 12), {
      wMin: 0.65, wMax: 1.35, alpha: 0.78 * lidAlpha,
    });
  }
}

/**
 * Luminous Multi-Strand Engraved Coconut Water Pour Stream (Pitcher Spout -> Ball® Jar Center)
 */
function drawPourStream(ctx, startPt, endPt, t, intensity) {
  if (intensity <= 0.02) return;
  const ctrl = [lerp(startPt[0], endPt[0], 0.56) + 14, startPt[1] + 22];
  const strands = [
    { off: -3.2, w: 1.5, a: 0.88, ph: 0.0 },
    { off: 0.0, w: 2.2, a: 0.96, ph: 1.4 },
    { off: 3.1, w: 1.3, a: 0.78, ph: 2.8 },
  ];
  for (let s = 0; s < strands.length; s++) {
    const st = strands[s];
    const pts = [];
    for (let k = 0; k <= 16; k++) {
      const u = k / 16;
      const p = quadPt(startPt, ctrl, endPt, u);
      const shimmer = Math.sin(u * 14 - t * 14.5 + st.ph) * (1.2 + u * 1.4);
      const pinch = lerp(1.0, 0.55, u);
      pts.push([p[0] + st.off * pinch + shimmer, p[1]]);
    }
    drawBurin(ctx, pts, {
      wMin: 0.55,
      wMax: st.w * intensity,
      ta: 0.06,
      tb: 0.08,
      alpha: st.a * intensity,
    });
  }

  // Falling glistening droplets racing down the parabolic stream
  for (let d = 0; d < 6; d++) {
    const u = (t * 1.75 + d / 6) % 1;
    const p = quadPt(startPt, ctrl, endPt, u);
    const dx = (d % 2 === 0 ? -5.5 : 5.5) * (1 - u * 0.4);
    ctx.fillStyle = ink(0.84 * intensity * Math.sin(u * Math.PI));
    ctx.beginPath();
    ctx.ellipse(p[0] + dx, p[1], 1.2, 3.0, 0.18, 0, TAU);
    ctx.fill();
  }

  // Impact crown splash ticks right at the jar meniscus
  for (let sp = -2; sp <= 2; sp++) {
    const hop = Math.abs(Math.sin(t * 9.2 + sp * 1.3));
    const sx = endPt[0] + sp * 6.5;
    drawHairline(ctx, sx, endPt[1], sx + sp * 4.5, endPt[1] - 5 - hop * 9, 0.8, 0.65 * intensity);
  }
}

// ---------------------------------------------------------------------------
// State Machine, Choreography & 60fps Loop
// ---------------------------------------------------------------------------
const st = {
  step: 0,
  stepTime: 0,
  totalTime: 0,
  intro: reducedMotion ? 1 : 0,
  cam: { ...CAMERA_PRESETS[0] },
  cw: 0, ch: 0, dpr: 1,
  tx: 0, ty: 0, px: 0, py: 0,
  visible: true,
  ts: 0,
  fpsEst: 60,
  framesRendered: 0,
  plate: PLATES[0][0],
  caption: PLATES[0][1],
  ctx: canvas ? canvas.getContext('2d', { alpha: false }) : null,
};

function syncCaption(stepIdx) {
  const s = clamp(stepIdx, 0, 3);
  st.plate = PLATES[s][0];
  st.caption = PLATES[s][1];
  if (plateNumEl) plateNumEl.textContent = st.plate;
  if (plateCapEl) plateCapEl.textContent = st.caption;
}

function syncPips(stepIdx) {
  stepPips.forEach((el) => {
    const idx = Number(el.dataset.plateStep);
    el.classList.toggle('active', idx === stepIdx);
    el.classList.toggle('done', idx < stepIdx);
  });
}

function goToStep(stepIdx) {
  const s = clamp(Number(stepIdx) || 0, 0, 3);
  const changed = s !== st.step;
  st.step = s;
  if (changed) st.stepTime = 0;
  syncPips(s);
  syncCaption(s);
  if (reducedMotion) {
    st.cam = { ...CAMERA_PRESETS[s] };
    render(performance.now());
  }
}

function computeRitualPose(step, stepT, totalT) {
  // Default resting studio pose (Plate I)
  const pose = {
    calyxAttached: true,
    calyxPos: null,
    calyxRot: 0,
    boreProg: 0,
    corkVisible: false,
    corkPos: [376, 948],
    corkRot: 0.42,
    furadorPos: [256, 976], // tip position
    furadorAng: -1.16,      // resting diagonally on teak
    furadorTwist: 0,
    pitcherPos: [452, 822],
    pitcherRot: 0,
    pourIntensity: 0,
    jarFill: 0.24,
    jarLid: 0,
    jarChill: 0.35,
    jarHalo: 0,
    vapor: 0,
  };

  if (step === 0) {
    // Gentle resting sheen on Plate I
    pose.jarFill = 0.22 + 0.03 * Math.sin(totalT * 0.7);
    return pose;
  }

  if (step === 1) {
    // PLATE II: Smooth 7.6s looping 304 steel bore & calyx release choreography
    const cycle = reducedMotion ? 0.82 : (stepT % 7.6) / 7.6;
    const cocoX = 286, cocoY = 854, crownY = cocoY - 90;

    if (cycle < 0.16) {
      // Glide furador smoothly up to coconut calyx edge
      const u = easeInOutCubic(cycle / 0.16);
      pose.furadorPos = [lerp(256, cocoX - 18, u), lerp(976, crownY + 8, u)];
      pose.furadorAng = lerp(-1.16, -0.58, u);
    } else if (cycle < 0.30) {
      // Crisp sideways lever pry popping the flower calyx cleanly off!
      const u = easeInOutCubic((cycle - 0.16) / 0.14);
      pose.furadorPos = [lerp(cocoX - 18, cocoX + 22, u), lerp(crownY + 8, crownY - 12, u)];
      pose.furadorAng = lerp(-0.58, 0.22, u);
      pose.calyxAttached = false;
      // Parabolic tumble onto left teak surface
      pose.calyxPos = [
        lerp(cocoX, cocoX - 108, u),
        lerp(crownY, 944, u * u) - Math.sin(u * Math.PI) * 58,
      ];
      pose.calyxRot = -u * 2.45;
    } else if (cycle < 0.56) {
      // Align vertically & twist downward into bare crown to bore!
      const u = (cycle - 0.30) / 0.26;
      const align = smoothstep(0, 0.28, u);
      const press = easeInOutCubic(clamp((u - 0.22) / 0.78, 0, 1));
      pose.calyxAttached = false;
      pose.calyxPos = [cocoX - 108, 944];
      pose.calyxRot = -2.45;
      pose.furadorPos = [lerp(cocoX + 22, cocoX, align), lerp(crownY - 12, crownY + 40, press)];
      pose.furadorAng = lerp(0.22, 0.0, align);
      pose.furadorTwist = press * TAU * 1.5;
      pose.boreProg = smoothstep(0.18, 0.95, press);
    } else if (cycle < 0.78) {
      // Withdraw upward smoothly carrying the conical coconut cork plug!
      const u = easeInOutCubic((cycle - 0.56) / 0.22);
      pose.calyxAttached = false;
      pose.calyxPos = [cocoX - 108, 944];
      pose.calyxRot = -2.45;
      pose.boreProg = 1.0;
      const tipY = lerp(crownY + 40, crownY - 56, u);
      pose.furadorPos = [cocoX + u * 28, tipY];
      pose.furadorAng = u * 0.24;
      pose.furadorTwist = (1 - u) * Math.PI * 0.6;
      pose.corkVisible = true;
      pose.corkPos = [pose.furadorPos[0] + Math.sin(pose.furadorAng) * 12, tipY + 4];
      pose.corkRot = pose.furadorAng;
      pose.vapor = Math.sin(u * Math.PI) * 0.85;
    } else {
      // Hold hero showcase on freshly bored coconut + resting furador & cork
      const u = easeInOutCubic((cycle - 0.78) / 0.14);
      pose.calyxAttached = false;
      pose.calyxPos = [cocoX - 108, 944];
      pose.calyxRot = -2.45;
      pose.boreProg = 1.0;
      pose.furadorPos = [lerp(cocoX + 28, cocoX + 94, u), lerp(crownY - 56, 868, u)];
      pose.furadorAng = lerp(0.24, 0.46, u);
      pose.corkVisible = true;
      pose.corkPos = [lerp(cocoX + 32, cocoX + 94, u), lerp(crownY - 52, 952, u)];
      pose.corkRot = lerp(0.24, 0.62, u);
      pose.vapor = 0.55;
    }
    return pose;
  }

  if (step === 2) {
    // PLATE III: Smooth 6.8s looping cold gravity pour into embossed Ball® glass jar
    const cycle = reducedMotion ? 0.62 : (stepT % 6.8) / 6.8;
    pose.calyxAttached = false;
    pose.calyxPos = [178, 944];
    pose.calyxRot = -2.45;
    pose.boreProg = 1.0;
    pose.corkVisible = true;
    pose.corkPos = [376, 950];
    pose.corkRot = 0.62;
    pose.furadorPos = [232, 976];
    pose.furadorAng = -1.22;

    const lift = smoothstep(0.0, 0.18, cycle) * (1 - smoothstep(0.82, 0.96, cycle));
    pose.pitcherPos = [lerp(452, 534, lift), lerp(822, 658, lift)];
    pose.pitcherRot = lift * 0.68; // tilts spout cleanly over jar center!

    const pouring = smoothstep(0.14, 0.24, cycle) * (1 - smoothstep(0.76, 0.84, cycle));
    pose.pourIntensity = pouring;

    // Smooth rising meniscus inside jar walls (0.16 -> 0.88)
    const fillRamp = smoothstep(0.16, 0.80, cycle);
    const resetDip = smoothstep(0.92, 1.0, cycle);
    pose.jarFill = lerp(0.16, 0.88, fillRamp) * (1 - resetDip * 0.82) + 0.16 * resetDip;
    pose.jarChill = lerp(0.42, 0.95, fillRamp);
    return pose;
  }

  // PLATE IV (step 3): Sealed 64 oz Ball® glass hero still-life + radiant copperplate aura
  const settle = reducedMotion ? 1 : easeOutCubic(clamp(stepT / 1.45, 0, 1));
  pose.calyxAttached = false;
  pose.calyxPos = [178, 944];
  pose.calyxRot = -2.45;
  pose.boreProg = 1.0;
  pose.corkVisible = true;
  pose.corkPos = [378, 948];
  pose.corkRot = 0.58;
  pose.furadorPos = [238, 978];
  pose.furadorAng = -1.20;
  pose.pitcherPos = [452, 822];
  pose.pitcherRot = 0;
  pose.jarFill = 0.90;
  pose.jarLid = settle;
  pose.jarChill = 1.0;
  pose.jarHalo = settle;
  return pose;
}

// ---------------------------------------------------------------------------
// Main 60fps Frame Renderer
// ---------------------------------------------------------------------------
function render(now) {
  const ctx = st.ctx;
  if (!ctx || st.cw < 2 || st.ch < 2) return;

  const { cw: w, ch: h } = st;
  ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
  ctx.fillStyle = PAPER_HEX;
  ctx.fillRect(0, 0, w, h);

  // Subtle darkroom archival vignette glow
  const vig = ctx.createRadialGradient(w * 0.45, h * 0.42, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(244,241,234,0.032)');
  vig.addColorStop(1, 'rgba(8,8,8,0)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // Uniform 4:5 world fit + smooth critically-damped camera zoom & pan + subtle parallax
  const baseScale = Math.min(w / W, h / H);
  const ox = (w - W * baseScale) * 0.5;
  const oy = (h - H * baseScale) * 0.5;

  const breathX = reducedMotion ? 0 : Math.sin(st.totalTime * 0.48) * 3.5;
  const breathY = reducedMotion ? 0 : Math.cos(st.totalTime * 0.34) * 2.4;
  const parX = st.px * 18 + breathX;
  const parY = st.py * 12 + breathY;

  const cam = st.cam;
  const pose = computeRitualPose(st.step, st.stepTime, st.totalTime);

  // Helper to apply depth-layered camera transform
  function withLayer(parallaxWeight, fn) {
    ctx.save();
    ctx.translate(ox + W * baseScale * 0.5, oy + H * baseScale * 0.5);
    ctx.scale(baseScale * cam.z, baseScale * cam.z);
    ctx.translate(-cam.cx + parX * parallaxWeight / cam.z, -cam.cy + parY * parallaxWeight / cam.z);
    fn();
    ctx.restore();
  }

  // Layer 1 (Sky & Sun — slowest parallax)
  withLayer(0.32, () => {
    drawSkyAndSun(ctx, st.totalTime, st.intro, cam.bgDim);
  });

  // Layer 2 (Ocean, Distant Shore & Sweeping Coconut Palms — mid parallax)
  withLayer(0.65, () => {
    drawOceanAndShore(ctx, st.totalTime, st.intro, cam.bgDim);
    drawHeroPalms(ctx, st.totalTime, st.intro, cam.bgDim);
  });

  // Layer 3 (Miami Teak Table & Studio Ritual Ensemble — foreground parallax)
  withLayer(1.0, () => {
    drawTeakTable(ctx, st.intro);

    const propReveal = easeOutCubic(clamp((st.intro - 0.28) / 0.58, 0, 1));
    if (propReveal <= 0.01) return;

    // Ground cast shadows under studio vessels
    drawGroundShadow(ctx, 290, 948, 86, 16, 0.44 * propReveal); // coconut
    if (pose.pitcherPos[1] > 760) {
      drawGroundShadow(ctx, pose.pitcherPos[0] + 6, 908, 56, 12, 0.36 * propReveal); // pitcher
    }
    drawGroundShadow(ctx, 646, 956, 82, 16, 0.44 * propReveal); // Ball jar

    // 1. Stainless Pouring Pitcher (mid-back)
    drawPitcher(ctx, pose.pitcherPos[0], pose.pitcherPos[1], pose.pitcherRot, propReveal);

    // 2. Hero Young Miami Coconut (center-left)
    const cocoX = 286, cocoY = 854;
    drawCoconutShape(ctx, cocoX, cocoY, 82, 92, -0.05, 1.0, {
      fillBg: true,
      showCalyx: pose.calyxAttached,
      boreProg: pose.boreProg,
      detail: 1.0,
      reveal: propReveal,
    });

    // Delicate rising chill mist from freshly bored coconut (Plate II)
    if (pose.vapor > 0.04) {
      for (let v = 0; v < 3; v++) {
        const vx = cocoX + (v - 1) * 14;
        const pts = [];
        for (let k = 0; k <= 8; k++) {
          const u = k / 8;
          pts.push([
            vx + Math.sin(u * 5.2 - st.totalTime * 3.1 + v * 2.0) * 6.5,
            cocoY - 94 - u * 44,
          ]);
        }
        drawBurin(ctx, pts, { wMin: 0.35, wMax: 0.85, ta: 0.25, tb: 0.35, alpha: 0.42 * pose.vapor });
      }
    }

    // Popped botanical calyx flower resting/tumbling on the left
    if (!pose.calyxAttached && pose.calyxPos) {
      drawCalyxFlower(ctx, pose.calyxPos[0], pose.calyxPos[1], 32, pose.calyxRot, 0.92, propReveal);
    }

    // 3. Conical Coconut Cork Plug
    if (pose.corkVisible) {
      drawConicalCork(ctx, pose.corkPos[0], pose.corkPos[1], pose.corkRot, 1.0, propReveal);
    }

    // 4. 304 INOX T-Handle Furador
    drawFurador(ctx, pose.furadorPos[0], pose.furadorPos[1], pose.furadorAng, pose.furadorTwist, 1.0, propReveal);

    // 5. Iconic Embossed Ball® Glass Mason Jar
    const jarX = 638, jarY = 845;
    drawBallJar(ctx, jarX, jarY, st.totalTime, {
      reveal: propReveal,
      fill: pose.jarFill,
      pourImpact: pose.pourIntensity,
      lidProg: pose.jarLid,
      chill: pose.jarChill,
      halo: pose.jarHalo,
    });

    // 6. Luminous Engraved Pour Stream (drawn over pitcher spout & entering inside Ball® jar mouth!)
    if (pose.pourIntensity > 0.02) {
      const spoutPt = rotPt(pose.pitcherPos[0] + 65, pose.pitcherPos[1] - 84, pose.pitcherPos[0], pose.pitcherPos[1], pose.pitcherRot);
      const liqBot = jarY + 97;
      const liqTop = lerp(liqBot - 10, jarY - 64, pose.jarFill);
      drawPourStream(ctx, spoutPt, [jarX - 2, liqTop + 4], st.totalTime, pose.pourIntensity);

      // Re-stroke front mouth glass lip & top thread over stream so liquid enters inside the rim
      const topY = jarY - 118;
      const neckW = 54;
      drawBurin(ctx, sampleQuad([jarX - neckW, topY], [jarX, topY + 10], [jarX + neckW, topY], 12), {
        wMin: 1.0, wMax: 2.15, alpha: 0.94,
      });
      drawBurin(ctx, sampleQuad([jarX - neckW - 2, topY + 6], [jarX, topY + 13.5], [jarX + neckW + 2, topY + 4], 12), {
        wMin: 0.65, wMax: 1.4, alpha: 0.72,
      });
    }
  });

  // Subtle fine double copperplate border impression inside canvas margins
  ctx.strokeStyle = ink(0.14);
  ctx.lineWidth = 0.75;
  ctx.strokeRect(10.5, 10.5, w - 21, h - 21);

  st.framesRendered++;
}

function tick(now) {
  if (!st.ts) st.ts = now;
  const rawDt = Math.max(0, now - st.ts);
  const dt = Math.min(0.05, rawDt * 0.001);
  st.ts = now;

  if (rawDt > 0 && rawDt < 120) {
    st.fpsEst = lerp(st.fpsEst, 1000 / rawDt, 0.08);
  }

  if (!document.hidden && st.visible) {
    if (!reducedMotion) {
      st.totalTime += dt;
      st.stepTime += dt;
      if (st.intro < 1) st.intro = Math.min(1, st.intro + dt / 2.75);
    }

    // Critically damped pointer parallax
    const pDamp = 1 - Math.exp(-6.5 * dt);
    st.px += (st.tx - st.px) * pDamp;
    st.py += (st.ty - st.py) * pDamp;

    // Silky critically damped camera glide between checkout steps
    const preset = CAMERA_PRESETS[st.step] || CAMERA_PRESETS[0];
    const cDamp = 1 - Math.exp(-3.6 * dt);
    st.cam.cx += (preset.cx - st.cam.cx) * cDamp;
    st.cam.cy += (preset.cy - st.cam.cy) * cDamp;
    st.cam.z += (preset.z - st.cam.z) * cDamp;
    st.cam.bgDim += (preset.bgDim - st.cam.bgDim) * cDamp;

    render(now);
  }

  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// Sizing, Interaction & Public API
// ---------------------------------------------------------------------------
function resize() {
  if (!canvas) return;
  const rect = (stageEl || canvas).getBoundingClientRect();
  st.cw = Math.max(1, Math.round(rect.width));
  st.ch = Math.max(1, Math.round(rect.height));
  st.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(st.cw * st.dpr);
  canvas.height = Math.round(st.ch * st.dpr);
  render(performance.now());
}

function bindEvents() {
  if (typeof ResizeObserver !== 'undefined' && (stageEl || canvas)) {
    new ResizeObserver(resize).observe(stageEl || canvas);
  }
  window.addEventListener('resize', resize, { passive: true });

  if (typeof IntersectionObserver !== 'undefined' && (stageEl || canvas)) {
    new IntersectionObserver((entries) => {
      st.visible = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.02 }).observe(stageEl || canvas);
  }

  if (stageEl) {
    stageEl.addEventListener('pointermove', (e) => {
      const r = stageEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      st.tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
      st.ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
    }, { passive: true });
    stageEl.addEventListener('pointerleave', () => { st.tx = 0; st.ty = 0; }, { passive: true });
  }

  // Make I / II / III / IV plate pips directly clickable for smooth plate exploration
  stepPips.forEach((pip) => {
    pip.style.cursor = 'pointer';
    pip.setAttribute('role', 'button');
    pip.setAttribute('tabindex', '0');
    const trigger = () => goToStep(Number(pip.dataset.plateStep));
    pip.addEventListener('click', trigger);
    pip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); }
    });
  });

  if (fallbackImg) fallbackImg.classList.remove('visible');
}

const getState = () => ({
  engine: 'burin-copperplate-60fps',
  ready: true,
  frame0Loaded: true,
  sequenceLoaded: true,
  currentStep: st.step,
  cameraZoom: +st.cam.z.toFixed(3),
  introProgress: +st.intro.toFixed(3),
  fps: Math.round(st.fpsEst),
  framesRendered: st.framesRendered,
  plate: st.plate,
  caption: st.caption,
  canvasWidth: canvas ? canvas.width : 0,
  canvasHeight: canvas ? canvas.height : 0,
  fallbackUsed: false,
});

window.SourceCocoStage = { goToStep, getState };
window.__lnStageReady = true;
window.__lnStageState = getState;

if (canvas && st.ctx) {
  bindEvents();
  resize();
  syncPips(0);
  syncCaption(0);
  if (typeof window.__sourceCocoStep === 'number') goToStep(window.__sourceCocoStep);
  requestAnimationFrame(tick);
}
