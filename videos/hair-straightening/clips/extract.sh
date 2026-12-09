#!/bin/sh
# clip frames for the page (24 fps, 720 wide); frames/ is gitignored, rebuild with: sh extract.sh
cd "$(dirname "$0")"
for c in iron teary flip jar side; do rm -rf frames/$c; mkdir -p frames/$c
  ffmpeg -v error -i $c.mp4 -vf "fps=24,scale=720:-2" -q:v 3 frames/$c/%04d.jpg; echo "$c $(ls frames/$c | wc -l)"; done
