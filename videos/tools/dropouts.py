"""Frames where part of the picture vanished for a moment (Chromium sometimes hands over a screenshot with a tile not painted:
the ask box of «جلدة الغسالة» was gone for one frame at 91.7 s, and qa.py doesn't see it).
  python dropouts.py out.mp4      (needs numpy and opencv)
Looks for 16-px blocks (at 270x480) that are full of detail in the frames before and after and dead flat in between (1-3 frames).
Prints the times and exits 1. Cure: delete the segment that holds the time and run render-seg.js again."""
import sys, cv2, numpy as np
c = cv2.VideoCapture(sys.argv[1]); fps = c.get(5); D = []
while True:
    ok, f = c.read()
    if not ok: break
    g = cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), (272, 480), interpolation=cv2.INTER_AREA).astype(np.float32)
    D.append(g.reshape(30, 16, 17, 16).std(axis=(1, 3)))
D = np.array(D); bad = []
for i in range(1, len(D) - 1):
    for w in (1, 2, 3):
        if i + w >= len(D): break
        hit = (D[i - 1] > 5) & (D[i + w] > 5) & (D[i:i + w].max(0) < 1.2)
        if hit.sum() >= 20:   # a caption changing gives up to 12 blocks, a lost tile about 70
            bad.append((round(i / fps, 3), w, int(hit.sum()))); break
print(len(D), "frames;", "dropouts (time, frames, blocks): %s" % bad if bad else "no dropouts"); sys.exit(bool(bad))
