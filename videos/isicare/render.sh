#!/bin/bash
# render the Isicare video: page render, then the Gemini hook clip laid over the intro picture (fades with the card), loudness, QA.
# usage: bash render.sh <mix.wav> <hook clip.mp4> <out.mp4> <work dir>
set -e
cd "$(dirname "$0")/.."
MIX=$1; CLIP=$2; OUT=$3; W=$4
END=$(node -e "global.window={};eval(require('fs').readFileSync('isicare/timing.js','utf8'));console.log(window.TIMING.lines[2].start)")
TAIL=3 node render.js $PWD/isicare/sketch/index.html "$MIX" "$W/isicare-base.mp4"
ffmpeg -v error -y -i "$W/isicare-base.mp4" -i "$CLIP" -filter_complex "[1:v]crop=1080:1207:0:420,scale=864:966,setpts=PTS-STARTPTS,format=yuva420p,fade=t=out:st=$END:d=0.4:alpha=1[v];[0:v][v]overlay=108:720:eof_action=pass[o]" -map "[o]" -map 0:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -af "volume=1.6dB,alimiter=limit=0.6:level=false:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 "$OUT"
python3 qa.py "$OUT" --steady | tail -3
