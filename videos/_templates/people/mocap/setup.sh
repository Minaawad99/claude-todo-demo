#!/bin/bash
# Once per machine: bash setup.sh ENVDIR  → a Python environment with MediaPipe and the pose model, for extract.py and retarget.py
set -e
D="${1:?usage: setup.sh ENVDIR}"
python3 -m venv "$D"
"$D/bin/pip" -q install mediapipe opencv-contrib-python numpy
curl -sSf -o "$D/pose.task" https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_heavy/float16/latest/pose_landmarker_heavy.task
ldconfig -p | grep -q libGLESv2 && ldconfig -p | grep -q libEGL || { apt-get update -qq; apt-get install -y -qq libegl1 libgles2 >/dev/null; }
echo "ready: $D/bin/python -I extract.py clip.mp4 OUTDIR"
