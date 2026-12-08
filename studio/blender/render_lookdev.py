"""Render fast local CPU look-dev stills of key beats to inspect lighting, framing, glass & animation."""
import os
import sys
import time
import bpy

OUT_DIR = "/home/antigravity/sourcecoco_studio/previews"
os.makedirs(OUT_DIR, exist_ok=True)

DEFAULT_FRAMES = [
    (1, "beat0_hero"),
    (86, "beat1_bore"),
    (185, "beat2_coco_pour"),
    (282, "beat3_cup_pour"),
    (385, "beat4_jar_pour"),
    (446, "beat5_jar_sealed"),
]

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
scale_pct = 34
samples = 24
custom_frames = None
out_prefix = None

i = 0
while i < len(args):
    if args[i] == "--scale" and i + 1 < len(args):
        scale_pct = int(args[i + 1]); i += 2
    elif args[i] == "--samples" and i + 1 < len(args):
        samples = int(args[i + 1]); i += 2
    elif args[i] == "--frames" and i + 1 < len(args):
        custom_frames = [int(x) for x in args[i + 1].split(",")]; i += 2
    elif args[i] == "--prefix" and i + 1 < len(args):
        out_prefix = args[i + 1]; i += 2
    else:
        i += 1

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = samples
scene.cycles.use_denoising = False
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.04
scene.render.resolution_percentage = scale_pct
scene.render.image_settings.file_format = "PNG"

if custom_frames and out_prefix:
    targets = [(f, f"{out_prefix}{f:04d}.png") for f in custom_frames]
elif custom_frames:
    label_map = dict(DEFAULT_FRAMES)
    targets = [(f, f"{label_map.get(f, f'frame')}_f{f:03d}.png") for f in custom_frames]
else:
    targets = [(f, f"{label}_f{f:03d}.png") for f, label in DEFAULT_FRAMES]

for frame, fname in targets:
    t0 = time.time()
    scene.frame_set(frame)
    out_path = os.path.join(OUT_DIR, fname)
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED frame {frame} in {time.time() - t0:.1f}s -> {out_path}", flush=True)
