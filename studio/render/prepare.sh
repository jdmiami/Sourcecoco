#!/bin/bash
set -eu
archive=blender-4.3.2-linux-x64.tar.xz
for url in https://download.blender.org/release https://mirrors.dotsrc.org/blender/release https://ftp.halifax.rwth-aachen.de/blender/release https://mirrors.ocf.berkeley.edu/blender/release; do
  if curl -fsSL --retry 2 "$url/Blender4.3/$archive" -o blender.tar.xz && xz -t blender.tar.xz; then
    tar xJf blender.tar.xz
    exit 0
  fi
done
exit 1
