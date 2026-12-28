"""The palm side of the 3D hand, drawn from a real palm: python palm_skin.py WORK PHOTO out.js
WORK holds rest.json (node ../../_templates/hand3d/rest.js WORK/rest.json); PHOTO in refs/SOURCES.md (right palm, fingers up).
The photo is measured, not pasted: creases become ink lines, light and shade become flat tone steps, then everything is redrawn in the
channel's skin colours in the hand's own flat layout (760 px per unit, x -1..1, y 2..-1.6, as seen from the BACK, so the thumb is on the left)."""
import sys, os, json, base64, cv2, numpy as np, mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
from scipy.interpolate import RBFInterpolator
W_, PH, OUT = sys.argv[1:4]; K = 760; X0, Y0 = -1., 2.; W, H = int(2 * K), int(3.6 * K)
D = json.load(open(os.path.join(W_, "rest.json"))); Q = np.array(D["P"]).reshape(-1, 3); I = np.array(D["idx"]).reshape(-1, 3); px = lambda p: np.stack([(np.asarray(p)[..., 0] - X0) * K, (Y0 - np.asarray(p)[..., 1]) * K], -1)
cm = np.zeros((H, W), np.uint8)
for t in I: cv2.fillConvexPoly(cm, px(Q)[t].astype(np.int32), 255)
im = cv2.flip(cv2.imread(PH), 1); k = 1500 / im.shape[1]; im = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA) if k < 1 else im; h, w = im.shape[:2]
L = V.HandLandmarker.create_from_options(V.HandLandmarkerOptions(base_options=P.BaseOptions(model_asset_path=os.path.join(sys.prefix, "hand.task")), num_hands=1)); r = L.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(im, cv2.COLOR_BGR2RGB))).hand_landmarks[0]; lm = np.array([[q.x * w, q.y * h] for q in r])
lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32); bg = np.median(lab[:60, :].reshape(-1, 3), 0); d = np.linalg.norm((cv2.GaussianBlur(lab, (0, 0), 2) - bg) * [.8, 1.6, 1.2], axis=2); m = (d > 17).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7))); n, cc, st, _ = cv2.connectedComponentsWithStats(m); m = (cc == 1 + st[1:, 4].argmax()).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((21, 21))) * 255
# matching points: joints, then the two edges of every finger at the same share of each bone, then the hand's edge
CJ = {f: [px(q) for q in v] for f, v in D["J"].items()}; PJ = {f: [lm[a + j] for j in range(4)] for f, a in dict(thumb=1, index=5, middle=9, ring=13, little=17).items()}
def cast(mask, c, v, mx=260):
    for i in range(1, mx):
        q = c + v * i; x, y = int(q[0]), int(q[1])
        if not (0 <= x < mask.shape[1] and 0 <= y < mask.shape[0]) or mask[y, x] == 0: return c + v * (i - 1)
    return None
def stations(J, mask, ss, mx):
    o = []
    for s, u in ss:
        a, b = np.array(J[s]), np.array(J[s + 1]); c = a + (b - a) * u; v = (b - a) / np.linalg.norm(b - a); nn = np.array([-v[1], v[0]]); l, rr = cast(mask, c, nn, mx), cast(mask, c, -nn, mx); o += [l, None if l is None or rr is None else (l + rr) / 2, rr]
    v = np.array(J[3]) - np.array(J[2]); v /= np.linalg.norm(v); o.append(cast(mask, np.array(J[2]) + (np.array(J[3]) - np.array(J[2])) * .5, v, 400)); return o
A, B = [], []
SS = [(0, .75), (1, 0.), (1, .5), (2, 0.), (2, .4), (2, .75)]
for f in CJ:
    ss = SS if f != "thumb" else [(1, .3), (1, .7), (2, 0.), (2, .5)]
    for a, b in zip(stations(CJ[f], cm, ss, 110), stations(PJ[f], m, ss, 150)):
        if a is not None and b is not None: A.append(a); B.append(b)
    A.append(CJ[f][0]); B.append(PJ[f][0])
wr = px(D["wrist"]); A.append(wr); B.append(lm[0])
for u in (.15, .4, .65, .9):   # little-finger edge and thumb edge of the palm
    for f, sg in (("little", 1),):
        a0, a1, b0, b1 = np.array(wr), np.array(CJ[f][0]), lm[0], np.array(PJ[f][0]); ca, cb = a0 + (a1 - a0) * u, b0 + (b1 - b0) * u
        for (c, v, mask, S) in ((ca, a1 - a0, cm, A), (cb, b1 - b0, m, B)):
            v = v / np.linalg.norm(v); nn = np.array([-v[1], v[0]]) * sg; S.append(cast(mask, c, nn, 420))
for u in (.25, .8):   # forearm
    for mask, S, w0, d0 in ((cm, A, np.array(wr), np.array(CJ["middle"][0])), (m, B, lm[0], np.array(PJ["middle"][0]))):
        v = (w0 - d0); S_ = np.linalg.norm(v); v = v / S_; c = w0 + v * S_ * u; nn = np.array([-v[1], v[0]])
        for q in (cast(mask, c, nn, 500), cast(mask, c, -nn, 500)): S.append(q)
ok = [i for i in range(len(A)) if A[i] is not None and B[i] is not None]; A = np.array([A[i] for i in ok]); B = np.array([B[i] for i in ok]); print("pairs", len(A), "photo", w, h)
g = np.stack(np.meshgrid(np.arange(0, W + 8, 8), np.arange(0, H + 8, 8)), -1).reshape(-1, 2).astype(float); v = RBFInterpolator(A, B, kernel="thin_plate_spline", smoothing=30.)(g).reshape((H + 8 + 7) // 8, (W + 8 + 7) // 8, 2).astype(np.float32); mp_ = cv2.resize(v, None, fx=8, fy=8, interpolation=cv2.INTER_LINEAR)[4:H + 4, 4:W + 4]
def fillout(ch, mask):   # carry the hand's own values past its edge so nothing of the background is ever sampled
    e = cv2.erode(mask, np.ones((13, 13))); from scipy import ndimage as nd; ix = nd.distance_transform_edt(e == 0, return_distances=False, return_indices=True); return ch[ix[0], ix[1]]
Lf = fillout(lab[..., 0], m)
flat = Lf - cv2.GaussianBlur(Lf, (0, 0), 60); tone = cv2.GaussianBlur(flat, (0, 0), 7)
bh = np.max([cv2.morphologyEx(cv2.GaussianBlur(Lf, (0, 0), 1.2), cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (s, s))) for s in (7, 13, 21)], 0)
wp = lambda c: cv2.remap(c.astype(np.float32), mp_[..., 0], mp_[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
T, C = wp(tone), wp(bh); np.savez(os.path.join(W_, "maps.npz"), T=T, C=C, cm=cm)
cv2.imwrite(os.path.join(W_, "chk.png"), np.hstack([cv2.resize(cm, None, fx=.3, fy=.3), cv2.resize(np.clip(C * 6, 0, 255).astype(np.uint8), None, fx=.3, fy=.3), cv2.resize(np.clip(T * 5 + 128, 0, 255).astype(np.uint8), None, fx=.3, fy=.3), cv2.resize(cv2.remap(cv2.cvtColor(im, 6), mp_[..., 0], mp_[..., 1], 1), None, fx=.3, fy=.3)]))
o = im.copy(); cv2.drawContours(o, cv2.findContours(m, 0, 1)[0], -1, (0, 0, 255), 3); [cv2.circle(o, tuple(int(z) for z in q), 7, (255, 0, 0), -1) for q in B]; cv2.imwrite(os.path.join(W_, "chk2.png"), cv2.resize(o, None, fx=.35, fy=.35))
