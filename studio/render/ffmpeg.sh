#!/bin/bash
set -eu
if ! command -v ffprobe || ! command -v ffmpeg; then
  opts=(-o Dir::Etc::sourcelist=/etc/apt/sources.list.d/ubuntu.sources -o Dir::Etc::sourceparts=- -o Acquire::Retries=4)
  sudo apt-get "${opts[@]}" update -qq
  sudo apt-get "${opts[@]}" install -y ffmpeg
fi
ffmpeg -version
ffprobe -version
