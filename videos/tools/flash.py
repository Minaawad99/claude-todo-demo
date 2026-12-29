"""One-frame glitches: a tile of the picture that is wrong for a single frame (the browser sometimes drops part of a heavy
drawing while it paints) and right again in the next. For each frame, a cell counts when it is far from BOTH neighbours while
the neighbours agree with each other. Fast real movement (a hand, a camera fly) can be listed too: look at the frames before judging.
Usage: python tools/flash.py video.mp4 [threshold=9]   (exit code 1 and the list of frames when any is found)"""
import sys, subprocess, numpy as np
p = sys.argv[1]; th = float(sys.argv[2]) if len(sys.argv) > 2 else 9.0; W, H, C = 180, 320, 20
fps = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", p], capture_output=True, text=True).stdout.strip(); a, b = fps.split("/"); fps = float(a) / float(b)
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-i", p, "-vf", f"scale={W}:{H}:flags=area,format=rgb24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
cell = lambda d: d.reshape(H // C, C, W // C, C, 3).mean((1, 3, 4)); buf = []; bad = []; i = 0
while True:
    r = ff.stdout.read(W * H * 3)
    if len(r) < W * H * 3: break
    buf.append(np.frombuffer(r, np.uint8).reshape(H, W, 3).astype(np.float32)); buf = buf[-3:]
    if len(buf) == 3:
        x, y, z = buf; s = np.minimum(cell(np.abs(y - x)), cell(np.abs(z - y))) - cell(np.abs(z - x)); m = float(s.max())
        if m > th: bad.append((i - 1, (i - 1) / fps, m, int((s > th).sum())))
    i += 1
for n, t, m, k in bad: print(f"frame {n}  {t:7.3f}s  strength {m:5.1f}  cells {k}")
print("no one-frame glitches" if not bad else f"{len(bad)} glitched frames"); sys.exit(1 if bad else 0)
