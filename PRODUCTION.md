# Source Coco · continuity plan

The film follows one Brickell delivery to a home. The site selects the neighborhood, harvest size, route and last location during playback. Every movie is a clean plate. Buttons, order details and voice guidance stay in the web layer.

| Existing section | Source | Continuity check |
| --- | --- | --- |
| Miami to Homestead | Five aerial clips, then the working grove | Keep north up over the survey. Descend on a logarithmic distance curve and aim at the same bunch used for cutting. Omit the separate crown insert. |
| Cut, carry and pack | Live grove, new pressed steel barrow, padded lining and original Rapier packing tracks | Follow the last fruit into the cushion. The rear feet clear the ground during the walk. Wheel travel follows the axle distance. Carry the group right up to the truck. |
| Departure and curbside | Existing Acty, road and folding table | Keep the address and handoff steps. Set up outdoors. Alternate loads and destinations still use live geometry. |
| Opening and sample | Flow.blend from the original Miami source package | Use the original tool, skin, wood, light rig and cameras. Leave the opened coconut on the worktop. The 3 oz cup clears the frame for tasting and returns before straining. No hand. |
| Three pours and seal | Flow.blend with a steel mesh strainer and cumulative fill | Preserve the original embossed geometry and glass shader. Use three different water ranges and one threaded closure. Hold the full jar when checkout is pending. |
| Home, gym or yoga | Trip.blend from the same original package | Sample only the selected set. Keep its final frame below the receipt. Never append the other destinations. |

## Sources

The packed scenes are in original/. Blender 4.3.2 and Cycles reproduce the commercial plates at 720 by 1280 and 8 samples with OpenImageDenoise, followed by a Lanczos scale to the 1080 by 1920 delivery raster. The production jar uses the original profile and the original Ball bump texture. The scene unit multiplier comes from integration of the liquid profile to the final fill, scaled to 64 US fl oz. This is a visual calibration. It does not certify either the capacity of a real retail vessel or the yield of three coconuts.

The service has one shared macro action for opening and tasting. The second and third views use modest crop variations, with their own clocks. The three straining shots are separate renders. The live WebGL fallback uses the exported lathe profile and relief map, with simpler materials. The environment behind the table changes from a street exterior to the warm coastal backdrop for the original macro photography.

## Rebuild

1. Install with `npm install --prefix source`. Refresh the glass data with `blender -b -Y original/Flow.blend --python-exit-code 1 -P original/extract.py`.
2. Run `node source/run-tests.cjs`. The suite checks quantities 1–12, 36 individual releases, tool paths, barrow contact and transfer, the confirmation gate and route timing.
3. Use `sh build.sh` for the canvas capture and site bundles. The browser renderer in capture.html has no form or menu elements. Run only the relevant work listed in the carriage, return and worktop workflow matrices. Keep existing neighborhood, street, arrival and setup plates.
4. Extract verified MP4 takes into a fresh folder. Run `python original/conform.py TAKES`. The script expects every assigned interval and checks frame counts at assembly. The old root conform.py is for the earlier all-browser capture only.
5. Run `python sound.py TAKES/edit`, convert effects.wav to assets/harvest.m4a as 144 kbps AAC, copy mix.json to source/cues.json and rebuild. Use `python release.py TAKES/edit` for the manifest and the stereo review movie.
6. Check the master contains 4,069 frames at 30 fps. Verify all 25 scene files are silent H.264 video and the 15 routes have one destination apiece. Check both pause points and the return from confirmation in a mobile browser.

Publish only assets/, clips/, bundle.js, stage.css, index.html, vercel.json and journey.mp4 to the source-coco-interactive Vercel project. The demo does not collect payment, contact a courier or send text messages.
