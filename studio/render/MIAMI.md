# Source Coco · Palm to Glass · Miami

This cut runs 750 frames at 30 fps. Blender 4.3.2 and Cycles render the 15-second ritual and 10-second journey in two scenes. The matched jar close-up replaces the wide ending. The final pour uses a 4.25 mm nominal stream radius and a smaller detached drop. The rim and closure sit 4.95 mm lower. The jar stays upright on the optical axis through both transfers.

## Building the two scenes

From the repository root, use the packed Ritual.blend created by assemble.py with the sculpted crown. The Actions workflows use the earlier source artifact, so they also apply crown.py before pour.py. Apply the crown only once.

```sh
blender -b Ritual.blend --python-exit-code 1 -P studio/render/pour.py --python-expr "import bpy; bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath('//Flow.blend'),compress=True)"
blender -b Flow.blend --python-exit-code 1 -P studio/render/delivery.py --python-expr "import bpy; bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath('//Trip.blend'),compress=True)"
blender -b Trip.blend --python-exit-code 1 -P studio/render/miami_web.py
```

Render a frame range by opening the appropriate file and running film.py with inclusive bounds. The review recipe uses 720 × 1280 frames at 8 samples with OpenImageDenoise. For example, this writes the 15 frames around the first location change to frames/.

```sh
blender -b Trip.blend --python-exit-code 1 -P studio/render/film.py -- 481 495
```

## Journey timing

| Frame | Action |
| --- | --- |
| 451–464 | Jar lifts 73 mm from the farmstand |
| 457–470 | Table and dressing exit together |
| 464–477 | Cooler slides beneath the jar |
| 475–487 | Jar settles into ice |
| 490 | Ride along the boulevard |
| 528–540 | Jar rises 77 mm out of the cooler |
| 536–549 | Cooler clears the center |
| 543–556 | Residence slides in as the jar stays lifted |
| 561–574 | Residence moves left to make way for the gym entrance |
| 578–591 | Yoga studio entrance moves in from the right |
| 594–610 | Refrigerator slides in |
| 628–634 | Jar rests on the shelf |
| 634–646 | Jar lifts 55 mm |
| 641–659 | Shelf and rails leave as the bench and rubber floor move in |
| 676–682 | Jar rests beside the bench |
| 682–694 | Jar lifts 55 mm |
| 688–706 | Gym rolls away to reveal the oak floor and yoga mat |
| 741–750 | Jar comes to rest beside the mat |

After the cooler, the jar stays at least 56 mm above the surfaces through frame 604. The three entrances pass behind it without a set-down. The six spaces sit side by side on a single animated track. The camera follows the jar throughout the five room changes. The wall panels, floors and props move together, with motion blur from a 0.32-frame shutter.

The last three approaches advance 33, 34 and 42 mm away from camera. The lens moves down and angles up toward the jar. On contact it sits 23 mm above the fridge shelf, 12.6 mm above the rubber floor, and 11.8 mm above the oak floor. The camera follows the same point on the upright jar. Each surface and the objects immediately around the base are modeled in the 3D scene. Generated location backgrounds extend the rooms beyond them.

The web export simplifies materials and omits the Cycles diffusion card. It uses an animated camera and a single 10-second clip starting at time zero.
