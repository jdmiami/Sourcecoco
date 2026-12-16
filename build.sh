#!/bin/sh
set -eu
export NODE_PATH=${NODE_PATH:-$PWD/source/node_modules}
"$NODE_PATH/.bin/esbuild" source/cinema.js --bundle --minify --outfile=cinema.js
"$NODE_PATH/.bin/esbuild" source/app.js --bundle --minify --outfile=bundle.js
