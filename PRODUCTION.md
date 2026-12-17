# Source Coco · Miami to glass

The example film follows one Brickell delivery to a home. The website plays H.264 footage with a separate HTML ordering layer. All five neighborhoods share the north-up flight, the three-fruit harvest and the same street route. The standard website flight runs at 1.72×. The clean master and the reduced-motion version run at 1×. The website alone owns text, price, quantity, prompts and payment state. The shots contain no interface elements.

## Story and timing

A fixed three-fruit harvest stands for the whole order. One fruit supplies the sample and the uninterrupted symbolic 64 fl oz fill. The other two stay on the table. This does not specify the actual yield of one fruit. Quantity 1–12 affects the price and the receipt, with the $50 addition applied only once. Confirmation unlocks the seal. The selected room stays in view through the receipt.

The table lists first frames counting from zero. Use the frame numbers for editing. Times are rounded to hundredths. The separate review PDF includes matched frames against the previous release and a contact sheet at one-second intervals.

| First frame | Seconds | Section | Material and motion checks |
| --- | --- | --- | --- |
| 0 | 0.00 | Miami | Miami-Dade aerials and moving cloud cover. Keep north up. |
| 140 | 4.67 | Homestead | Descend into the working grove without a second establishing shot. |
| 222 | 7.40 | Harvest | Check the shade beneath the calyx, long fibers and pale shoulders. Three cuts at every quantity. |
| 383 | 12.77 | Wheelbarrow | Verify the rim, warm interior reflections, cushion contact, axle travel and raised feet. |
| 580 | 19.33 | Packing | Check the three fruit and closing lid on both routes. Only Cold Reserve receives pebbled ice. Watch the steel brushing direction. |
| 830 | 27.67 | Truck | Compare curved clear coat, weather strips and tread profile. Follow moving reflection on the steel against the skyline. |
| 1190 | 39.67 | Arrival | Check the facade return, glass, cast shadows and paving scale. |
| 1376 | 45.87 | Table | Inspect the grain along real plank lengths, edges, folding seams and hardware. Follow the three to their resting positions. |
| 1715 | 57.17 | Opening | The Cycles macro uses object-space bundles, scuffs and a variable cuticle. Check texture adhesion while the coconut rotates. |
| 2025 | 67.50 | Tasting | Use one offscreen taste. Cup down before pitcher rises. No visible hand. |
| 2247 | 74.90 | Fill | Start empty. Seat the strainer once. Advance the water continuously to the final shoulder height, remove the strainer and hold for checkout. |
| 2428 | 80.93 | Seal | Start only after confirmation. Preserve the original threaded lid and the raised glass lettering. |
| 2518 | 83.93 | Placement | Use the room reserved at handoff, including Office. End at 2644 exclusive, 88.13 seconds. |

## Aerial to farm continuity

Miami-Dade County supplies the aerial survey. Beginning at frame 118 the flight uses local metres and a georeferenced, feathered field mask. The survey shader writes the cloud and outside-parcel plate with premultiplied alpha. Decode its sRGB transfer before compositing it over the ray-traced field. The lane passes through the gateway and continues out of frame to the east. Two worn tracks separated by grass lead to the loading area. One 460 × 236 m terrain mesh carries the farm from the map down to ground level. Its planting, canopy and tire masks mix three 2K grass and track scans with matching surface normals. The elevation varies across planted areas and levels out beneath vehicle contact points.

Every visible planting row uses the same 25-frond geometry generator, including the high view. The trees share a leaf mesh between instances. Individual rotations, height and scale vary. The harvest palm has its own seed and carries the stems and fruit. There is no switch to a star-shaped overhead model. The orchard is an illustration on a real survey. It is not a reconstruction of every tree on the property.

Compare the road edges in frames 117–118 and 139–140. Then follow the palm into the first cut. The camera tips beneath the crown after the overhead part of the move.

## Decision points

1. On the wheelbarrow, choose Cold Reserve or Natural at no extra charge. The dry version uses natural-pack and natural-unfold. Cold Reserve gets ice in the steel chest, followed by condensation on the jar as the water rises. The animation makes no safety or temperature guarantee.
2. Choose a window once the lid shuts. Morning, midday and evening are separate screen grades and light overlays. They share geometry and shadow directions.
3. Enter the address and mobile during the drive. The 12-second approach feeds a 100-frame, 24 m circuit at 7.2 m/s. Watercraft, lamp posts, camera roll and the road return to a matching pose while the address and contact prompts stay live. The forms share the same decoder. A valid submission continues to the next exit and rejoins the arrival at frame 1190. Skip and reduced motion remain available. The table sets itself up on arrival. At the delivery question, choose Home, Gym, Yoga studio or Office. A three-second take connects each pair of exteriors. A new choice during a turn queues the most recent answer.
4. Handoff reserves the landing shot before opening begins. The close shots use one neutral curbside backdrop. The order controls can advance while preparation continues. Checkout is a demonstration. It takes no payment and transmits no contact data.
5. The final lens and glass are inherited from the last seal frame. The office reveal uses a traveling matte to keep the far skyline behind the set until the move begins.

## Curbside inventory

The steel case stays anchored to the truck 46 mm from the cooler. The folded table rises from its top tray. Three whole coconuts come from the cooler. The six items below travel from the lower metal tray in the same continuous shot. Contact times are measured from the start of unfold, rounded to 0.01 s.

| Piece | Tray bay | Contact | Next action |
|---|---|---|---|
| Ball jar | Far | 8.54 s | Receives the strainer |
| Pitcher | Center | 9.09 s | Collects coconut water |
| Mesh strainer | Center | 9.64 s | Rises from behind the jar and returns there |
| Lid | Center | 10.19 s | Rises from the near edge after confirmation |
| Cup | Near | 10.74 s | One offscreen taste |
| Opener | Near | 11.29 s | Lifts the calyx and extracts the plug |

The cap and plug originate on the opened fruit. No additional service props come from the harvest set. Keep the water, camera, and dynamic lighting independent of checkout progress.

## Surface and motion review

The three skins use differently seeded longitudinal fiber, green-on-green abrasion, pore and pigment maps. The geometry spans a broad fruit, a medium ovoid and a more tapered shape. Green bracts have dry, notched edges. A jointed stalk crosses the cap. The macro shoulder falls away from the hole. At the pry, the cap rises above that profile and the steel follows its underside. The camera is steeper here to show the contact. The cup returns to the wood before straining.

The browser draws only the order interface and plays the encoded takes. For production, Chromium evaluates the Three.js hierarchy, physics and camera. The binary spool transfers mesh attributes, dynamic geometry, instance colours, transforms, focal length and focus distance to Blender 4.3.2. Cycles uses the licensed HDR environment, sunlight, a broad fill, scanned materials, real shadow rays and reflective and refractive surfaces. The new outdoor shots use 900 × 1600 at 14 samples with denoising and Lanczos scaling to the portrait 1080 × 1920 master. The original macro and placement shots remain at their prior 810 × 1440 render resolution. The display master uses SDR BT.709.

The eight short decision shots animate the lens, clouds or wind. They turn around only where velocity reaches zero. The truck circuit always runs forward. At the full jar, checkout still controls the seal. The completed order rests on the chosen placement.

## Reproduction

1. Install the source dependencies and set NODE_PATH to the absolute path of source/node_modules. Run sh build.sh and node source/run-tests.cjs.
2. Use the plantation, headland, biscayne, porte, decisions and survey workflow matrices on the render branch. The headland take supersedes the initial approach. The departure take replaces frames 0 to 14 of drive so that the camera starts at the last packing pose. Seven approved canopy-only sections from the first plantation run (49934983182) are reused. Their pick frame ranges are listed in original/finish.py. Preserve the opening 118 frames of miami-4, the approved opening and tasting macros, the natural and cold fill and seal, and the four placement pairs. The checkout layer is excluded from all takes.
3. Put the verified numbered MP4 chunks in TAKES. Run python original/finish.py TAKES from the repository root. A fresh edit directory is required when changing source footage.
4. Run python release.py TAKES/edit and python original/audit_film.py. The 44 silent clips include 12 directed turns, eight decision plates and one circuit. The normal linear example follows Home without the additional waiting loops.
5. Use python original/review.py PREVIOUS_CLIPS EMPTY_SCRATCH review.pdf. Compare against the previous published version. Exercise both packing temperatures, several circuit wraps, rapid entrance taps, checkout and reset.
