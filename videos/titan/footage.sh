#!/bin/bash
# Real footage over the real clips: each clip's video fills the top of the frame (above the captions) while its sound plays,
# with a blurred, darkened copy of itself behind it. Run after the render + mux: bash footage.sh <in.mp4> <out.mp4> <uploads dir>
# The source files are the user's uploads (kept out of the repo): CBS short, Rush «safety» short, USCG briefing, Pelagic briefing.
set -e; IN=$1; OUT=$2; U=$3; W=$(mktemp -d)
H=1158   # 386 of 640 page units: everything above the rec bar and the captions
panel() { # name src start dur [src2 start2 dur2]
  local f="[0:v]trim=start=$3:duration=$4,setpts=PTS-STARTPTS,fps=60"
  if [ -n "$5" ]; then f="$f[p1];[1:v]trim=start=$6:duration=$7,setpts=PTS-STARTPTS,fps=60[p2];[p1][p2]concat=n=2:v=1:a=0"; fi
  local D=$(python3 -c "print($4+${7:-0})")
  ffmpeg -v error -y -i "$2" ${5:+-i "$5"} -filter_complex "$f,split[a][b];[a]scale=1080:$H:force_original_aspect_ratio=increase,crop=1080:$H,boxblur=28:2,eq=brightness=-0.28:saturation=0.7[bg];[b]scale=1080:$H:force_original_aspect_ratio=decrease,unsharp=5:5:0.6[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuva444p,${FI:-fade=t=in:d=0.25:alpha=1,}fade=t=out:st=$(python3 -c "print($D-0.3)"):d=0.3:alpha=1" -an -c:v png "$W/$1.mov"
}
FI=" " panel cbs "$U"/0d863fd1-*.mp4 35.0 5.68   # the cold open: footage from frame one, no fade
panel safety "$U"/6ba92cf7-*.mp4 0.25 4.77
panel uscg "$U"/f90d2fd9-*.mp4 315.95 2.55
panel pelagic "$U"/f06a1970-*.mp4 437.5 4.3 "$(ls "$U"/f06a1970-*.mp4)" 448.5 2.87
eval "$(node -e "global.window={};eval(require('fs').readFileSync('timing.js','utf8'));const c=window.TIMING.clips;console.log(c.map((q,i)=>'T'+i+'='+q.t).join(';'))")"
ffmpeg -v error -y -i "$IN" -i $W/cbs.mov -itsoffset $T1 -i $W/safety.mov -itsoffset $T2 -i $W/uscg.mov -itsoffset $T3 -i $W/pelagic.mov \
  -filter_complex "[0:v][1:v]overlay=0:0:eof_action=pass[v1];[v1][2:v]overlay=0:0:eof_action=pass[v2];[v2][3:v]overlay=0:0:eof_action=pass[v3];[v3][4:v]overlay=0:0:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 18 -c:a copy -movflags +faststart "$OUT"
rm -rf "$W"
