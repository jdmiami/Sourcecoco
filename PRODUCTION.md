# Source Coco • the journey

The render root is capture.html. It only contains a 3D canvas, with a fixed 30 fps timebase. Source frames come from the model and lens in source/cinema.js. No interaction layer, personal information or sales text enters this path. The public site starts at index.html, loads bundle.js and layers live HTML over the 3D or decoded scene. The separate sound stem is assets/harvest.m4a. Spoken guidance is generated on-device only after the customer enables sound.

## Rebuild and validation

Install with `npm install --prefix source`, then run `sh build.sh` followed by `node source/run-tests.cjs` in the repository root. Serve the root over HTTP. Direct entry points include ?scene=flight, ?scene=harvest&qty=2, ?scene=drive, ?scene=handoff, ?scene=taste, ?scene=seal, ?scene=home, ?scene=gym and ?scene=yoga.

The Actions matrix in shots.py renders 39 batches. It reuses the five existing aerial routes and the separately rendered crown and glass close-ups. The GPU-independent frames are captured from Three.js under Chromium SwiftShader. The two macro shots use Blender Cycles. Retain the H.264 results under their original names in a single takes directory. Use a new directory for each render. To conform the output, run `python conform.py /path/to/takes`. The local mastering environment also needs FFmpeg, NumPy and SciPy. Render the separate effects stem using `python sound.py /path/to/takes/edit`, then encode effects.wav to assets/harvest.m4a with AAC at 144 kbps. Run `python release.py /path/to/takes/edit` once. This checks frame rates, routing, decoder formats and score timing. The clean reference MP4 follows one Brickell home delivery. The site combines individual segments and real-time rendering for the remaining routes.

The asset paths in clips/routes.json use clips/ as the base directory. Three.js handles camera movement during open-ended decisions, alternate quantities and changing street scenes. Portrait mode uses the pre-rendered chapters. Larger displays use responsive live framing plus the macro inserts. On devices without WebGL the decoder-only path uses the representative three-fruit batch and the selected ending.

## Deploy

Publish only assets/, clips/, bundle.js, stage.css, index.html, vercel.json and journey.mp4 to the interactive preview. Confirm source-coco-interactive on the jdmiamis-projects team. Do not replace the separate studio project. The local demonstration does not store customer data or initiate payments, dispatch or text messages. Live checkout needs a merchant account, signed server-side transaction verification and fulfillment routing.
