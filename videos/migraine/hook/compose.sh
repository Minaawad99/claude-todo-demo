#!/bin/bash
# Blender frames (30 fps) + caption frames (60 fps) + voice/sfx mix → 1080×1920 60 fps MP4.
# bash compose.sh <blender-frames-dir> <caption-frames-dir> <mix.wav> <out.mp4>
set -e
ffmpeg -v error -y -framerate 30 -i "$1/f%04d.png" -framerate 60 -i "$2/c%04d.png" -i "$3" \
  -filter_complex "[0]scale=1080:1920:flags=lanczos,fps=60,format=yuv420p[bg];[bg][1]overlay=format=auto,format=yuv420p[v]" \
  -map "[v]" -map 2:a -c:v libx264 -preset slow -crf 17 -profile:v high -c:a aac -b:a 192k -shortest -movflags +faststart "$4"
