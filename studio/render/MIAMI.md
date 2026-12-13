# Source Coco · Palm to Glass · Miami

This cut runs 750 frames at 30 fps. Blender 4.3.2 and Cycles render the 15-second ritual and 10-second journey in two scenes. The matched jar close-up replaces the wide ending. The final pour uses a 4.25 mm nominal stream radius and a smaller detached drop. The rim and closure sit 4.95 mm lower. Its lid stays at the same height in the frame when the background cuts to ice.

## Building the two scenes

From the repository root, use the packed Ritual.blend created by assemble.py with the sculpted crown. The Actions workflows use the earlier source artifact, so they also apply crown.py before pour.py. Apply the crown only once.

```sh
blender -b Ritual.blend --python-exit-code 1 -P studio/render/pour.py --python-expr "import bpy; bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath('//Flow.blend'),compress=True)"
blender -b Flow.blend --python-exit-code 1 -P studio/render/trip.py -P studio/render/register.py --python-expr "import bpy; bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath('//Trip.blend'),compress=True)"
blender -b Trip.blend --python-exit-code 1 -P studio/render/miami_web.py
```

Render a frame range by opening the appropriate file and running film.py with inclusive bounds. The review recipe uses 720 × 1280 frames at 8 samples with OpenImageDenoise. For example, this writes the 15 frames around the first location change to frames/.

```sh
blender -b Trip.blend --python-exit-code 1 -P studio/render/film.py -- 481 495
```

## Journey timing

| Frame | Action |
| --- | --- |
| 451 | Ice rises around the tracked jar |
| 490 | Cooler travels down the boulevard |
| 550 | Residence entrance |
| 571 | Gym doorway |
| 584 | Yoga studio |
| 597 | Fridge shelf |
| 646 | Next to a weight bench |
| 695 | Beside a yoga mat |

The location artwork in set/ is generated. The scene uses it as moving backgrounds with a 3D glass jar, fill, ice and cooler. The web export omits the Cycles diffusion card and contact shadow.

The final three set-downs advance by 33, 34 and 42 mm into the scene. The glass and lid move together. Run register.py once on the second scene to center the tracked point before rendering. For the regional render workflow the equivalent small vertical offsets are applied during the edit.
