#!/bin/bash
# render the Isicare video: page render, then the Gemini hook clip laid over the intro picture (fades with the card), loudness, QA.
# usage: bash render.sh <mix.wav> <hook clip.mp4> <out.mp4> <work dir> [product clip.mp4]
# the product clip plays full screen from TIMING.clip.start (insert_gap.py opened the silence for it), cropped to hide a
# mislabelled can at the top left, fading in and out over 0.3 s.
set -e
cd "$(dirname "$0")/.."
MIX=$1; CLIP=$2; OUT=$3; W=$4; PROD=$5
END=$(node -e "global.window={};eval(require('fs').readFileSync('isicare/timing.js','utf8'));console.log(window.TIMING.lines[2].start)")
TAIL=3 node render.js $PWD/isicare/sketch/index.html "$MIX" "$W/isicare-base.mp4"
PS=$(node -e "global.window={};eval(require('fs').readFileSync('isicare/timing.js','utf8'));console.log((window.TIMING.clip||{}).start||'')")
if [ -n "$PROD" ] && [ -n "$PS" ]; then
  PD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$PROD")
  EXTRA=(-i "$PROD"); PF=";[2:v]crop=835:1484:245:220,scale=1080:1920,fps=60,format=yuva420p,fade=t=in:st=0:d=0.3:alpha=1,fade=t=out:st=$(python3 -c "print($PD-0.3)"):d=0.3:alpha=1,setpts=PTS-STARTPTS+$PS/TB[p];[o1][p]overlay=0:0:eof_action=pass[o]"; LAST="[o1]"
else EXTRA=(); PF=""; LAST="[o]"; fi
ffmpeg -v error -y -i "$W/isicare-base.mp4" -i "$CLIP" "${EXTRA[@]}" -filter_complex "[1:v]crop=1080:1207:0:420,scale=864:966,setpts=PTS-STARTPTS,format=yuva420p,fade=t=out:st=$END:d=0.4:alpha=1[v];[0:v][v]overlay=108:720:eof_action=pass$LAST$PF" -map "[o]" -map 0:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -af "volume=1.6dB,alimiter=limit=0.6:level=false:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 "$OUT"
python3 qa.py "$OUT" --steady | tail -3
