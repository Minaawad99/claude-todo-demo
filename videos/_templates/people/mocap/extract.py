"""Reads a person's 33 joints in 3D from every frame of a video: python -I extract.py clip.mp4 OUTDIR [t0 t1]   (t0 t1: only these seconds, much faster)
writes OUTDIR/<clip>.json and OUTDIR/<clip>_check.png (ten frames with the skeleton drawn on: look at it before using the data).
Run setup.sh once first; it makes the environment and gets the model."""
import sys, os, json
import cv2, numpy as np, mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
src, outd = sys.argv[1:3]; T0, T1 = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (0, 1e9); n = os.path.splitext(os.path.basename(src))[0]; os.makedirs(outd, exist_ok=True)
model = os.environ.get("POSE_MODEL") or os.path.join(sys.prefix, "pose.task")
cap = cv2.VideoCapture(src); fps, N = cap.get(5), int(cap.get(7))
if not cap.isOpened() or not fps: sys.exit("cannot read " + src)
I0, I1 = int(max(0, T0 - .5) * fps), min(N, int((T1 + .5) * fps))
L = V.PoseLandmarker.create_from_options(V.PoseLandmarkerOptions(base_options=P.BaseOptions(model_asset_path=model), running_mode=V.RunningMode.VIDEO, num_poses=1))
E = [(11, 12), (11, 13), (13, 15), (12, 14), (14, 16), (11, 23), (12, 24), (23, 24), (23, 25), (25, 27), (24, 26), (26, 28), (27, 31), (28, 32), (15, 19), (16, 20)]
out, shots, i, pick = [], [], 0, {I0 + int((I1 - I0) * k / 10) for k in range(10)}
while True:
    ok, f = cap.read()
    if not ok or i > I1: break
    if i < I0: i += 1; continue
    r = L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(f, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps)); h, w = f.shape[:2]
    if r.pose_landmarks:
        p = [[q.x * w, q.y * h, q.z * w, q.visibility] for q in r.pose_landmarks[0]]
        out.append({"t": i / fps, "p": p, "w": [[q.x, q.y, q.z] for q in r.pose_world_landmarks[0]]})
    if i in pick:
        if r.pose_landmarks:
            for a, b in E: cv2.line(f, (int(p[a][0]), int(p[a][1])), (int(p[b][0]), int(p[b][1])), (0, 0, 255) if a % 2 else (0, 255, 0), 2)
        cv2.putText(f, f"{i / fps:.1f}s", (5, 25), 0, .8, (0, 255, 255), 2); shots.append(cv2.resize(f, (400, int(400 * h / w))))
    i += 1
L.close()
json.dump({"fps": fps, "f": out}, open(os.path.join(outd, n + ".json"), "w"))
while shots and len(shots) % 5: shots.append(np.zeros_like(shots[0]))
if shots: cv2.imwrite(os.path.join(outd, n + "_check.png"), np.vstack([np.hstack(shots[k:k + 5]) for k in range(0, len(shots), 5)]))
print(f"{n}: {len(out)} of {i - I0} frames with a person, {fps:.0f} fps, {w}x{h}")
