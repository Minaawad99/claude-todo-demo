#!/bin/sh
# Frame sequences from the Gemini clips the user made (refs/gemini), played full panel by shots.js. Regenerate: sh clips.sh
cd "$(dirname "$0")"
cut() { mkdir -p clips/$1; rm -f clips/$1/*.jpg; ffmpeg -v error -y -ss $3 -t $4 -i refs/gemini/$2.mp4 -vf "fps=30,scale=540:-2" -q:v 4 clips/$1/%03d.jpg; echo "$1 $(ls clips/$1 | wc -l)"; }
cut tree v2 0 7.9
cut jaw v1 0 7.9
