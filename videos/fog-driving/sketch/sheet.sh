#!/bin/bash
# the review sheet, one panel at a time (all 25 in one shot lose tiles): sketch/sheet.sh OUT.jpg PYTHON [columns] [panels]
cd "$(dirname "$0")"; T=$(mktemp -d); export NODE_PATH=$(npm root -g); seq 1 ${4:-25} | xargs -P 4 -I{} env DPR=1.2 node shot.js $T/{}.png "&only={}" 1
$2 - "$1" $T ${3:-5} ${4:-25} <<'P'
import cv2, sys, numpy as np
out, T, c, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); I = [cv2.imread(f"{T}/{i+1}.png") for i in range(n)]; h, w = I[0].shape[:2]; r = -(-n // c)
S = np.full((r * h, c * w, 3), I[0][2, 2], np.uint8)
for i, q in enumerate(I): S[i // c * h:i // c * h + h, i % c * w:i % c * w + w] = q[:h, :w]
cv2.imwrite(out, S, [cv2.IMWRITE_JPEG_QUALITY, 88]); print(S.shape)
P
rm -r $T
