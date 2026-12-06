#!/bin/bash
# sound effects only (no music): page turns on shot changes, ding on the hormone tags, pencil on the labels
S=../../_templates/sketch/sfx
ffmpeg -v error -y -i voice20.wav \
 -i $S/px-swipe.mp3 -i $S/px-swipe.mp3 -i $S/px-swipe.mp3 \
 -i $S/px-ding.mp3 -i $S/px-ding.mp3 \
 -i $S/px-pencil-scribble.mp3 -i $S/px-pencil-scribble.mp3 -i $S/px-pencil-scribble.mp3 \
 -filter_complex "\
[1]atrim=0:0.8,volume=0.35,adelay=3550|3550[a1];[2]atrim=0:0.8,volume=0.35,adelay=11650|11650[a2];[3]atrim=0:0.8,volume=0.35,adelay=17100|17100[a3];\
[4]volume=0.25,adelay=5600|5600[a4];[5]volume=0.25,adelay=12600|12600[a5];\
[6]atrim=0:0.9,afade=t=out:st=0.6:d=0.3,volume=0.22,adelay=1000|1000[a6];[7]atrim=0:0.9,afade=t=out:st=0.6:d=0.3,volume=0.22,adelay=8300|8300[a7];[8]atrim=0:1.2,afade=t=out:st=0.9:d=0.3,volume=0.22,adelay=18900|18900[a8];\
[0][a1][a2][a3][a4][a5][a6][a7][a8]amix=inputs=9:normalize=0:duration=first[m]" -map "[m]" -ar 48000 mix.wav
