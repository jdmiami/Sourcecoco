# Source Coco voice studio

Standalone bilingual recording tool at https://source-coco-voice-room.vercel.app/ . The order experience runs in a separate project. The recorder uses a same-origin AudioWorklet and IndexedDB. Each take is a 16-bit mono PCM WAV at 44.1 or 48 kHz. A 30-second take fits into one serverless request. Local export makes a WAV for one take or a ZIP for multiple takes. The library is specific to a browser and origin.

The transfer button saves the checked WAVs in the project's regional Vercel Runtime Cache, with random 96-bit capabilities for each file and the batch. Keep the function pinned to iad1. The storage is temporary, can evict files before the 48-hour TTL, and does not replace downloads. Anyone with a code can access its files. Recordings and codes never belong in Git. Only enter example text during checkout prompts.

## Receive and process a transfer

With the code provided in chat, run these commands from this branch. Use an empty destination folder for each batch.

    python tools/receive.py SC-<24 hex digits> recordings
    python tools/velvet.py recordings/en-free-1.wav

Use the actual filenames printed by the first command. Only the second script requires FFmpeg, numpy, scipy, soundfile and onnxruntime. The first model run downloads two checksummed graphs to .openvoice. For a second softer reading by the speaker, pass --reference recordings/en-free-2.wav. The converter uses OpenVoice V2 by MyShell, the performer's own speech as the timbre reference, and a gentle dynamics and tonal pass. Review the resulting 48 kHz WAV against the unmodified take before replacing any prompts. Mark converted audio as AI processed.

Model source https://huggingface.co/Hinotsuba/OpenVoice-ONNX-v2 · MIT, see tools/OpenVoice-LICENSE.txt. The ZIP export uses fflate 0.8.2 under the license included with the browser files.

## Verification

Test a phone-size browser on HTTPS with mic access and with access denied. Record, stop, listen, reload, change language, import an M4A or WAV, and select two takes. Check the WAVs in the ZIP against the downloads returned by the code. Confirm that the server rejects raw non-audio and missing codes. Test a long take that spans multiple cache blocks.
