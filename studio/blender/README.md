# Source of Coco v4 — Blender 4.0.2 Production Pipeline

This directory contains the complete procedural Python source code for the **Source of Coco v4** commercial 3D production (*From Palm to Ball® Jar*), built in **Blender 4.0.2** with 100% genuine 3D coastal Miami palapa architecture, botanical *Cocos nucifera* modeling, Newtonian rigid-body & hydrodynamic physics, and an 8-camera multi-angle commercial ad rig.

## Pipeline Architecture

| Script | Role | Key Exports / Entrypoints |
| :--- | :--- | :--- |
| [`v4_botanical.py`](./v4_botanical.py) | Museum-grade *Cocos nucifera* hero palm (ringed curved bark trunk, layered petiole boots & woven fibrous stipule matting, gnarled woody spadix & branching rachillae, 12 multi-tier V-folded pinnate fronds) + lightweight 3D coastal background palms + prunable hero coconut, tapered white-pith cork, pruned calyx flower cap, INOX Furador, brushed 304 pitcher, tasting cup, and embossed 32 oz `Ball®` Wide Mouth jar with condensation dew & micro-bubbles. | `build_hero_coconut_palm()`, `build_background_palm_tree()`, `build_v4_hero_props()` |
| [`v4_physics.py`](./v4_physics.py) | 450-frame (`15.0 s @ 30 fps`) Newtonian physical truth (`g = 9.81 m/s²`): pedicel snap & spadix recoil, 600 Hz 6-DOF rigid-body plank impact & bounce/roll settle, calyx pry torque & ballistic cap pop, 48 mm plunge + 360° twist + ballistic conical cork flick, continuity-tapered NURBS pour streams + splash droplets + 2D Lamb slosh + rising jar micro-bubbles, 180° continuous barista sweep, and `540°` helical canning lid unscrew & torque lock (`15/15` automated verification checks). | `apply_v4_physics()`, `verify_v4_physics()` |
| [`v4_scene.py`](./v4_scene.py) | 100% real-3D coastal Miami beachfront palapa farmstand assembler (zero flat backdrop photo cards): beveled 2K weathered hardwood planks, timber palapa & layered palm thatch, sculpted 3D sandy cove & dunes, 3D sunlit turquoise Atlantic Ocean with Gerstner wave ripples & surf foam, 8 curving 3D background palms, instanced tropical ferns/anthurium/calathea/pachira/palmettos, driftwood, wicker baskets, carved wooden bowl, 2200K candlelit storm lantern, `8` commercial ad cameras (`Cam_01`–`Cam_08`), Cycles CPU look-dev renderer, Workbench playblast renderer, and instancing-preserving web `.glb` + `scene_manifest.json` exporter. | `build_v4_scene()`, `export_web_scene_glb()`, `write_scene_manifest()`, `render_all_8_camera_stills()` |
| [`coco_and_furador.py`](./coco_and_furador.py) | Standalone hero coconut crown-bore & Brazilian INOX `Furador de Coco` geometry builder used for standalone prop look-dev & `.glb` export. | Hero prop geometry primitives |
| [`export_assets_glb.py`](./export_assets_glb.py) | Exports all 8 standalone hero `.glb` assets (`miami_coconut_fresh.glb`, `coconut_conical_cork.glb`, `coco_flower_cap.glb`, `furador_de_coco.glb`, `ball_jar.glb`, `miami_coconut_harvest.glb`, `pitcher.glb`, `tasting_cup.glb`) for interactive web inspection. | Standalone GLB batch exporter |
| [`render_lookdev.py`](./render_lookdev.py) | Utility look-dev frame renderer for quick single-frame Cycles inspections. | Quick Cycles still utility |

## Exact Reproduction Commands (Blender 4.0.2 Headless)

Run from the studio working directory containing `v4_assets/`, `ai_assets/`, `props/`, and `textures/`:

### 1. Botanical Palm & Hero Props Macro Verification
```bash
# Render 720x900 32-spp Cycles close-up of hero palm crownshaft, stipule matting, spadix & cluster
blender -b --python v4_botanical.py -- --test-render previews/v4_palm_macro.png --samples 32

# Render hero props tabletop contact & material check
blender -b --python v4_botanical.py -- --test-props previews/v4_props_macro.png
```

### 2. Physics Engine 15-Check Verification Suite
```bash
# Standalone dummy-rig 15/15 physics verification
blender -b --python v4_physics.py -- --self-test

# Production hero-mesh 15/15 physics verification (0 interpenetrations, exact g = 9.81 m/s^2)
blender -b --python v4_physics.py -- --test-real-meshes
```

### 3. Full Scene Assembly, Web GLB & Manifest Export, and 8-Camera Cycles Stills
```bash
# Build & pack source_of_coco_v4.blend + run 15/15 physics verification
blender -b --python v4_scene.py -- --build

# Export web-ready instanced full-scene GLB (<= 14 MB) + glTF Y-up scene_manifest.json
blender -b --python v4_scene.py -- --export-glb

# Render all 8 multi-angle Cycles look-dev stills (v4_cam01.png .. v4_cam08.png)
blender -b --python v4_scene.py -- --render-stills --samples 24

# Render a specific subset of cameras
blender -b --python v4_scene.py -- --render-stills --samples 24 --cams cam_01,cam_04,cam_08
```

### 4. 15-Second Workbench FXAA Physics Playblast (`30 fps`, `450` frames)
```bash
# Parallel two-part local render + lossless concat via ffmpeg
blender -b source_of_coco_v4.blend --python v4_scene.py -- --playblast-part 1 225 outputs/v4_part1.mp4 &
blender -b source_of_coco_v4.blend --python v4_scene.py -- --playblast-part 226 450 outputs/v4_part2.mp4 &
wait
ffmpeg -y -f concat -safe 0 -i <(printf "file '%s'\n" outputs/v4_part1.mp4 outputs/v4_part2.mp4) \
  -c copy outputs/v4_physics_preview_15s.mp4
```

### 5. Standalone Hero `.GLB` Asset Export
```bash
blender -b --python export_assets_glb.py
```

## Viewing the Interactive 3D Scene
Open [`../viewer/index.html`](../viewer/index.html) over any local static HTTP server (e.g., `python3 -m http.server 8765` from `studio/` and visit `http://localhost:8765/viewer/`). The viewer is 100% zero-dependency WebGL2 PBR with zero external CDN requests, featuring full scene outliner visibility toggles, all 8 Blender camera fly-to presets with live `9:16` / `16:9` composition passepartout overlays, Clay & Wireframe modes, Solo inspection for all 8 hero `.glb` props, Cycles still overlay comparison, and the full commercial shot plan (`../AD_SHOT_PLAN.md`).
