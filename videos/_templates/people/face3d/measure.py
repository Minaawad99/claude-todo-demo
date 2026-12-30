"""The close-up face, measured from real people (see «A real face for close-ups» in videos/_templates/people/README.md).
  ENV/bin/python measure.py ENV/face.task data.js --photos a.jpg b.jpg … --clips name=clip.mp4:t0:t1 …
Photos (neutral, looking at the camera): 468 landmarks in 3D each, turned to face front, scaled to the same width, averaged and made symmetric, so
the drawn face has real proportions and real depth and is nobody's portrait. Clips: every frame's landmarks, turned to front and
scaled the same way, minus that person's own calmest frame, give the real movement of a face; all clips share one set of components."""
import sys, json, argparse, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
ap = argparse.ArgumentParser(); ap.add_argument('task'); ap.add_argument('out'); ap.add_argument('--photos', nargs='+'); ap.add_argument('--clips', nargs='+'); ap.add_argument('--k', type=int, default=18); ap.add_argument('--fps', type=float, default=15)
a = ap.parse_args()
def det(mode): return vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=a.task), running_mode=mode, num_faces=1, output_facial_transformation_matrixes=True))
def front(r, w, h):
    if not r.face_landmarks: return None
    L = np.array([[p.x * w, p.y * h, p.z * w] for p in r.face_landmarks[0]]); M = r.facial_transformation_matrixes[0][:3, :3]
    R = M / np.linalg.norm(M, axis=0)                      # canonical (y up, z to the camera) -> camera
    P = np.stack([L[:, 0], -L[:, 1], -L[:, 2]], 1); P = P @ R   # back to facing front
    P -= (P[33] + P[263]) / 2                               # the middle between the outer eye corners
    s = 9.0 / np.linalg.norm(P[33] - P[263]); P *= s        # 9.0 cm between the outer corners: the usual adult distance is 8.9 to 9.2
    P[:, 1] *= -1                                          # y down again; z toward the viewer, cm
    yaw = np.degrees(np.arctan2(R[0, 2], R[2, 2])); pitch = np.degrees(np.arcsin(-R[1, 2])); roll = np.degrees(np.arctan2(R[1, 0], R[0, 0]))
    return P, (yaw, pitch, roll)
D = det(vision.RunningMode.IMAGE); F = []
for f in a.photos:
    im = cv2.imread(f); r = D.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(im, cv2.COLOR_BGR2RGB))); q = front(r, im.shape[1], im.shape[0])
    if q is None: print(f, 'no face'); continue
    print(f, 'yaw %.0f pitch %.0f roll %.0f' % q[1], 'width %.1f height %.1f nose %.1f depth %.1f' % (np.linalg.norm(q[0][234] - q[0][454]), q[0][152][1] - q[0][10][1], np.linalg.norm(q[0][129] - q[0][358]), q[0][4][2] - (q[0][234][2] + q[0][454][2]) / 2)); F.append(q[0])
B = np.mean(F, 0)
# symmetric: each landmark's mirror twin is the one nearest to its reflection
mir = B * [-1, 1, 1]; tw = np.array([np.argmin(((B - m) ** 2).sum(1)) for m in mir]); B = (B + B[tw] * [-1, 1, 1]) / 2
T = vision.FaceLandmarksConnections.FACE_LANDMARKS_TESSELATION; E = [(c.start, c.end) for c in T]; tri = [[E[i][0], E[i][1], E[i + 1][1]] for i in range(0, len(E) - 2, 3)]
C = {}
for c in a.clips:
    n, rest = c.split('=', 1); f, t0, t1 = rest.rsplit(':', 2); V = det(vision.RunningMode.VIDEO); cap = cv2.VideoCapture(f); fps = cap.get(5) or 25; i = 0; P, H, tt = [], [], []; nxt = float(t0)
    while True:
        ok, im = cap.read()
        if not ok: break
        t = i / fps; i += 1
        if t < nxt or t > float(t1): continue
        nxt += 1 / a.fps; im = cv2.resize(im, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC) if im.shape[1] < 900 else im
        q = front(V.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(im, cv2.COLOR_BGR2RGB)), int(t * 1000)), im.shape[1], im.shape[0])
        if q is None:
            if P: P.append(P[-1]); H.append(H[-1])
            continue
        P.append(q[0]); H.append(q[1])
    if len(P) < 8: print(n, 'too few frames'); continue
    P = np.array(P); H = np.array(H); k = np.array([.25, .5, .25])
    for arr in (P, H):
        pd = np.concatenate([arr[:1], arr, arr[-1:]]); arr[:] = pd[:-2] * .25 + pd[1:-1] * .5 + pd[2:] * .25
    C[n] = (P, H)
    print(n, len(P), 'frames', 'mouth %.2f..%.2f' % ((P[:, 14, 1] - P[:, 13, 1]).min(), (P[:, 14, 1] - P[:, 13, 1]).max()), 'eye %.2f..%.2f' % ((P[:, 145, 1] - P[:, 159, 1]).min(), (P[:, 145, 1] - P[:, 159, 1]).max()), 'smile %.2f..%.2f' % (np.linalg.norm(P[:, 61] - P[:, 291], axis=1).min(), np.linalg.norm(P[:, 61] - P[:, 291], axis=1).max()), 'yaw %.0f..%.0f' % (H[:, 0].min(), H[:, 0].max()))
# the calm frame: closed mouth, narrow mouth, open eyes
allD, idx = [], {}
for n, (P, H) in C.items():
    s = (P[:, 14, 1] - P[:, 13, 1]) * 2 + np.linalg.norm(P[:, 61] - P[:, 291], axis=1) - (P[:, 145, 1] - P[:, 159, 1]) * 2; o = np.argsort(s)[:max(3, len(s) // 12)]; N = P[o].mean(0)
    d = (P - N).reshape(len(P), -1); idx[n] = (sum(len(x) for x in allD), len(d)); allD.append(d)
X = np.concatenate(allD); w = np.ones(478 * 3)
U, S, Vt = np.linalg.svd(X, full_matrices=False); K = a.k; print('kept', round(float((S[:K] ** 2).sum() / (S ** 2).sum()), 4))
W = U[:, :K] * S[:K]; m = np.abs(Vt[:K]).max(1); out = {'base': [[round(float(v), 3) for v in p] for p in B], 'tri': tri, 'fps': a.fps, 'basis': [np.round(Vt[i] / m[i] * 999).astype(int).tolist() for i in range(K)], 'clips': {}}
for n, (o, l) in idx.items(): out['clips'][n] = {'w': np.round(W[o:o + l] * m, 3).tolist(), 'h': np.round(C[n][1], 1).tolist()}
open(a.out, 'w').write('// measured by measure.py: do not edit by hand\nwindow.FACE3D = ' + json.dumps(out, separators=(',', ':')) + ';\n'); print('ok', len(B), len(tri))
