# Joint angles of a real hand while the thumb touches a finger: python touch_measure.py OUT.json clip.mp4 ...   (needs hand.task beside the venv; clips are only measured)
# per clip and frame: flexion of the 3 joints of each finger, thumb-to-finger-tip gaps (in palm lengths), and where the thumb tip sits in the palm's own frame
import sys, os, json, cv2, mediapipe as mp, numpy as np
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
def run(src):
    cap = cv2.VideoCapture(src); fps = cap.get(5) or 30
    L = V.HandLandmarker.create_from_options(V.HandLandmarkerOptions(base_options=P.BaseOptions(model_asset_path=os.path.join(sys.prefix, "hand.task")), running_mode=V.RunningMode.VIDEO, num_hands=1, min_hand_detection_confidence=.4))
    R = []; i = 0
    while True:
        ok, f = cap.read()
        if not ok: break
        r = L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(f, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps))
        if r.hand_world_landmarks:
            w = np.array([[q.x, q.y, q.z] for q in r.hand_world_landmarks[0]]); R.append(dict(t=i / fps, side=r.handedness[0][0].category_name, w=w.round(5).tolist()))
        i += 1
    return fps, R
def an(a, b): return float(np.degrees(np.arccos(np.clip(a @ b / np.linalg.norm(a) / np.linalg.norm(b), -1, 1))))
def feats(w):
    w = np.array(w); L = np.linalg.norm(w[9] - w[0]); o = {}
    for k, n in enumerate(("index", "middle", "ring", "little")):
        b = 5 + 4 * k; c = [w[0], w[b], w[b + 1], w[b + 2], w[b + 3]]; s = [c[j + 1] - c[j] for j in range(4)]; o[n] = [an(s[0], s[1]), an(s[1], s[2]), an(s[2], s[3])]
    s = [w[1] - w[0], w[2] - w[1], w[3] - w[2], w[4] - w[3]]; o["thumb"] = [an(s[0], s[1]), an(s[1], s[2]), an(s[2], s[3])]
    o["gap"] = [float(np.linalg.norm(w[4] - w[t]) / L) for t in (8, 12, 16, 20)]
    Y = (w[9] - w[0]) / L; X = w[17] - w[5]; X = X - (X @ Y) * Y; X /= np.linalg.norm(X); Z = np.cross(X, Y)   # palm frame: y to the middle knuckle, x to the little finger
    for n, t in (("tT", 4), ("tI", 8), ("tM", 12), ("tR", 16), ("tL", 20), ("tIP", 3), ("tMP", 2)): d = (w[t] - w[0]) / L; o[n] = [float(d @ X), float(d @ Y), float(d @ Z)]
    return o
if __name__ == "__main__":
    O = {}
    for c in sys.argv[2:]:
        fps, R = run(c); O[os.path.basename(c)[:-4]] = dict(fps=fps, f=[dict(t=r["t"], side=r["side"], **feats(r["w"])) for r in R])
    json.dump(O, open(sys.argv[1], "w"))
