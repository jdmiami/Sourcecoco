# Waterfront Sunrise

The comparison link uses ?listen=1 and accepts &lang=es. Audio starts on an explicit listen action or the first neighborhood choice. Guidance is served as static files. No order data goes to a speech service. Editing a prompt requires rebuilding both hosts for that key. Remove only the corresponding generated .m4a files before running hosts.py, since it skips existing takes.

## Rebuild

Run from the source root with Python, NumPy, SciPy, soundfile, supertonic, ONNX Runtime and FFmpeg. Place the Supertonic 3 checkpoint in ../st. Save the four recordings listed in audio/credits.txt in order as ../1.wav to ../4.wav. Keep credits alongside the preview.

    mkdir -p ../studio audio
    python sunrise.py ../studio
    python foley.py ../studio ..
    python master_audio.py ../studio
    python hosts.py ../st ../vox
    cp ../studio/{journey,natural}.mp4 .
    esbuild source/app.js --bundle --minify --outfile=bundle.js
    node source/run-tests.cjs

The film masters use stream copy for the visuals. The interactive cut plays muted video with independent music, ambience, timed effects, cold-only ice and short guidance. Test both languages and hosts with a real tap, including after backgrounding, and confirm the spoken prompt never repeats in the city loop.
