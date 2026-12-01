#!/bin/bash
# 3D hook (hook/hook.mp4) + the sketch episode → one video. A 0.3 s crossfade on the cut to the bumper.
# bash join.sh <sketch-fixed.mp4> <out.mp4>
set -e
H=$(dirname "$0")/hook/hook.mp4
ffmpeg -v error -y -i "$H" -i "$1" -filter_complex \
 "[0:v]fps=60,format=yuv420p,settb=AVTB[a];[1:v]fps=60,format=yuv420p,settb=AVTB[b];[a][b]xfade=transition=fade:duration=0.3:offset=6.7,format=yuv420p[v];\
  [0:a]aresample=48000,aformat=channel_layouts=stereo[x];[1:a]aresample=48000,aformat=channel_layouts=stereo[y];[x][y]acrossfade=d=0.3[au]" \
 -map "[v]" -map "[au]" -c:v libx264 -preset slow -crf 18 -profile:v high -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$2"
