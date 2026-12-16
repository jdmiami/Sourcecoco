# Source Coco · Miami to glass

The example film follows one Brickell delivery to a home. The website selects among five neighborhoods and three destinations, with live motion for the time spent making decisions. The website alone owns text, price, quantity, prompts and payment state. The shots contain no interface elements.

## Story and timing

A fixed three-fruit harvest stands for the whole order. One fruit supplies the sample and the uninterrupted symbolic 64 fl oz fill. The other two stay on the table. This does not specify the actual yield of one fruit. Quantity 1–12 affects the price and the receipt, with the $50 addition applied only once. Confirmation unlocks the seal. The selected room stays in view through the receipt.

The table lists first frames counting from zero. Use the frame numbers for editing. Times are rounded to hundredths. The separate review PDF includes matched frames against the previous release and a contact sheet at one-second intervals.

| First frame | Seconds | Section | Material and motion checks |
| --- | --- | --- | --- |
| 0 | 0.00 | Miami | Miami-Dade aerials and moving cloud cover. Keep north up. |
| 140 | 4.67 | Homestead | Descend into the working grove without a second establishing shot. |
| 222 | 7.40 | Harvest | Check the shade beneath the calyx, long fibers and pale shoulders. Three cuts at every quantity. |
| 383 | 12.77 | Wheelbarrow | Verify the rim, warm interior reflections, cushion contact, axle travel and raised feet. |
| 580 | 19.33 | Packing | Track the three fruit through pebble ice and a complete lid closure. Watch the steel brushing direction. |
| 830 | 27.67 | Truck | Compare curved clear coat, weather strips and tread profile. Follow moving reflection on the steel against the skyline. |
| 1190 | 39.67 | Arrival | Check the facade return, glass, cast shadows and paving scale. |
| 1376 | 45.87 | Table | Inspect the grain along real plank lengths, edges, folding seams and hardware. Follow the three to their resting positions. |
| 1715 | 57.17 | Opening | The Cycles macro uses object-space bundles, scuffs and a variable cuticle. Check texture adhesion while the coconut rotates. |
| 2025 | 67.50 | Tasting | Use one offscreen taste. Cup down before pitcher rises. No visible hand. |
| 2247 | 74.90 | Fill | Start empty. Seat the strainer once. Advance the water continuously to the final shoulder height, remove the strainer and hold for checkout. |
| 2428 | 80.93 | Seal | Start only after confirmation. Preserve the original threaded lid and the raised glass lettering. |
| 2518 | 83.93 | Placement | Home, gym or yoga only. End at 2644 exclusive, 88.13 seconds. |

## Curbside inventory

The folding table lifts out first. Three whole coconuts come from the cooler. The six items below travel from the lower metal tray in the same continuous shot. Contact times are measured from the start of unfold, rounded to 0.01 s.

| Piece | Tray bay | Contact | Next action |
|---|---|---|---|
| Ball jar | Far | 8.54 s | Receives the strainer |
| Pitcher | Center | 9.09 s | Collects coconut water |
| Mesh strainer | Center | 9.64 s | Rises from behind the jar and returns there |
| Lid | Center | 10.19 s | Rises from the near edge after confirmation |
| Cup | Near | 10.74 s | One offscreen taste |
| Opener | Near | 11.29 s | Lifts the calyx and extracts the plug |

The cap and plug originate on the opened fruit. No additional service props come from the harvest set. Keep the water, camera, and dynamic lighting independent of checkout progress.

## Finishes and limits

Prioritize the fruit, then the Acty and steel, then the waterfront and curb, then wood and glass. Use the close-up as a reference for the hue and gloss of the fruit. Check the bronze uprights and paving through the glass in all four macro clips. The browser keeps the chosen exterior during the handoff. The shared Cycles inserts isolate the worktop against a neutral glazed frontage. The destination branch starts after sealing. Ambient occlusion in the browser uses nearby depth samples, so the contact pass depends on what is visible from the camera. The outdoor lighting panorama is used for reflections, not a claim about a street location. See assets/grove-credits.txt and assets/wood-license.txt for the surface scans and survey sources.

Three.js supplies the grove through the curb. GitHub captures the 1080 × 1920 portrait clips via WebGL. Blender 4.3.2 Cycles uses the original packed Flow and Trip scenes. The opening, tasting, filling and sealing clips use 810 × 1440 with 13 samples and denoising. The retained room clips use 720 × 1280 and 8 samples. They are scaled to the delivery size with Lanczos filtering. The 64 fl oz jar is calibrated from the original liquid profile and uses the original glass and Ball relief. This is a cinematic scale calibration.

## Reproduction

1. Install the source dependencies and set NODE_PATH to the absolute path of source/node_modules. Run `node source/run-tests.cjs`.
2. Generate the stereo stem with `python sound.py WORK`, copy WORK/mix.json to source/cues.json and encode WORK/effects.wav to assets/harvest.m4a with AAC at 192 kb/s. Run `sh build.sh`.
3. Use the unpack and curb workflow matrices for the five revised takes. Keep the existing clips from map through arrival and the three room plates. The capture page contains only the renderer. Retrieve verified MP4 intervals into a fresh TAKES folder.
4. Run `python original/conform.py TAKES`, then `python release.py TAKES/edit`. Verify all 19 clips, all 15 routes and the 2,644-frame master. The root conform.py is for the legacy browser-only pipeline.
5. Use `python original/review.py PREVIOUS_CLIPS EMPTY_SCRATCH review.pdf` for producer review against the previous static release at 583e51d. Use a fresh scratch directory per release. The PDF is separate from playback.
6. Exercise a multi-jar order on mobile and verify the checkout hold, correct totals, single seal, one destination and reset with and without WebGL.
