# real photo -> vector drawing data: outline, light/shade contours, redness, creases, one set per material.
# python photo_trace.py IMGDIR out.js      (photos: refs/SOURCES.md; they stay outside the repo)
import cv2, numpy as np, json, sys
from scipy import ndimage as nd
from skimage import measure, morphology, filters
D = sys.argv[1]
def biggest(m, k=1):
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5))); n, cc, st, _ = cv2.connectedComponentsWithStats(m); o = np.argsort(-st[1:, 4])[:k] + 1
    r = np.isin(cc, o).astype(np.uint8); return nd.binary_fill_holes(r).astype(np.uint8) if k == 1 else r
def rs(c, step, passes=4):
    c = c.astype(float); k = np.exp(-.5 * (np.arange(-9, 10) / 3.) ** 2); k /= k.sum(); n = len(c)
    if n < 24: return None
    c = np.stack([np.convolve(np.r_[c[-9:, i], c[:, i], c[:9, i]], k, "valid") for i in (0, 1)], 1); cl = np.vstack([c, c[:1]])
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(cl, axis=0).T))]; n = max(6, int(d[-1] / step)); t = np.linspace(0, d[-1], n, endpoint=False)
    return np.round(np.c_[np.interp(t, d, cl[:, 0]), np.interp(t, d, cl[:, 1])], 1).tolist()
def conts(mask, step, minA):
    o = []
    for c in measure.find_contours(np.pad(mask.astype(float), 1), .5):
        c = c[:, ::-1] - 1; A = .5 * abs(np.dot(c[:-1, 0], c[1:, 1]) - np.dot(c[1:, 0], c[:-1, 1]))
        if A > minA:
            r = rs(c[:-1], step)
            if r: o.append(r)
    return o
def fill(ch, mask):
    e = cv2.erode(mask, np.ones((7, 7))); ix = nd.distance_transform_edt(e == 0, return_distances=False, return_indices=True); return ch[ix[0], ix[1]]
def ridges(L, m, lo, hi, minlen=16):
    g = nd.distance_transform_edt(m) > 6; bh = np.max([cv2.morphologyEx(cv2.GaussianBlur(L, (0, 0), 1.4), cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (s, s))) for s in (9, 15, 21)], axis=0) * g
    sk = morphology.skeletonize(filters.apply_hysteresis_threshold(bh, lo, hi)); nb = cv2.filter2D(sk.astype(np.uint8), -1, np.ones((3, 3), np.uint8), borderType=cv2.BORDER_CONSTANT) * sk; lb = measure.label(sk & (nb <= 3), connectivity=2); out = []
    for r in measure.regionprops(lb):
        if r.area < minlen: continue
        S_ = set(map(tuple, r.coords)); ends = [p for p in S_ if sum((p[0] + i, p[1] + j) in S_ for i in (-1, 0, 1) for j in (-1, 0, 1)) == 2]
        if not ends: continue
        path = [ends[0]]; seen = {ends[0]}
        while True:
            y, x = path[-1]; nx = [(y + i, x + j) for i, j in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)) if (y + i, x + j) in S_ and (y + i, x + j) not in seen]
            if not nx: break
            path.append(nx[0]); seen.add(nx[0])
        if len(path) < minlen: continue
        q = np.array(path, float)[:, ::-1]; k5 = np.ones(7) / 7; q2 = np.stack([np.convolve(np.r_[[q[0, i]] * 3, q[:, i], [q[-1, i]] * 3], k5, "valid") for i in (0, 1)], 1)
        out.append([round(float(np.mean([bh[a, b] for a, b in path])), 1), np.round(q2[np.unique(np.r_[np.arange(0, len(q2), 6), len(q2) - 1])], 1).tolist()])
    return out
def tone(im, m, blur=5, qs=(97, 88, 76, 64, 52, 41, 30, 20, 11, 4), red=(70, 84, 93), step=8, minA=70, lines=(6, 12)):
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32); L = cv2.GaussianBlur(fill(lab[..., 0], m), (0, 0), blur); A = cv2.GaussianBlur(fill(lab[..., 1], m), (0, 0), blur * 1.7); g = cv2.dilate(m, np.ones((9, 9))) > 0; v = L[m > 0]; a = A[m > 0]
    return {"out": conts(m, 7, 400), "tone": [conts((L < np.percentile(v, q)) & g, step, minA) for q in qs], "red": [conts((A > np.percentile(a, q)) & g, step + 1, minA * 2) for q in red], "lines": ridges(lab[..., 0], m, *lines) if lines else []}
R = {}
def load(f, x0, x1, y0, y1, rot=None):
    i = cv2.imread(f"{D}/{f}")[y0:y1, x0:x1]; return cv2.rotate(i, rot) if rot is not None else i
def lab8(i): return cv2.cvtColor(cv2.GaussianBlur(i, (0, 0), 1.5), cv2.COLOR_BGR2LAB).astype(int)
def nails(l, m):   # nails are paler than the skin: anything clearly warmer than the blue wall that touches the hand
    w = ((l[..., 2] > 126) & (l[..., 1] > 129)).astype(np.uint8); w = cv2.morphologyEx(w, cv2.MORPH_OPEN, np.ones((5, 5))); near = cv2.dilate(m, np.ones((45, 45))); return biggest(cv2.morphologyEx((m | (w & near)).astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))))
# back of the hand, fingers up
i = load("D6.jpg", 480, 1900, 270, 960, cv2.ROTATE_90_CLOCKWISE); l = lab8(i); m = nails(l, biggest(l[..., 2] > 137)); R["back"] = dict(w=i.shape[1], h=i.shape[0], mats=[dict(tone(i, m, 6), k="skin")]); cv2.imwrite(f"{D}/_back.png", i)
# pointing finger
i = load("W3.jpg", 760, 1260, 180, 1333); l = lab8(i); m = nails(l, biggest(l[..., 2] > 137)); R["point"] = dict(w=i.shape[1], h=i.shape[0], mats=[dict(tone(i, m, 5), k="skin")]); cv2.imwrite(f"{D}/_point.png", i)
# hand on the keys (left hand, from above)
i = load("P5.jpg", 300, 860, 880, 1333); i = cv2.resize(i, None, fx=1.7, fy=1.7, interpolation=cv2.INTER_CUBIC); l = lab8(i); m = biggest((l[..., 1] > 137) & (l[..., 2] > 130)); R["keys"] = dict(w=i.shape[1], h=i.shape[0], mats=[dict(tone(i, m, 6), k="skin")]); cv2.imwrite(f"{D}/_keys.png", i)
# hand round a mug
i = load("M4.jpg", 280, 2000, 220, 1428); i = cv2.resize(i, None, fx=.7, fy=.7, interpolation=cv2.INTER_AREA); H, W = i.shape[:2]; l = lab8(i); k = .7 / .45
P = np.array([((x - 280 * .45) * k, (y - 220 * .45) * k) for x, y in ((640, 487), (803, 380), (905, 500), (905, 660), (655, 660), (610, 545), (616, 515))], np.int32); sh = np.zeros((H, W), np.uint8); cv2.fillPoly(sh, [P], 1)
mug = biggest((l[..., 2] > 178) & (sh == 0)); mug = biggest(((l[..., 2] > 172) & (sh == 0))); mug = cv2.morphologyEx((l[..., 2] > 172).astype(np.uint8) & (1 - sh), cv2.MORPH_OPEN, np.ones((5, 5))); n, cc, st, _ = cv2.connectedComponentsWithStats(mug); mug = np.isin(cc, [q for q in range(1, n) if st[q, 4] > 900]).astype(np.uint8); mug = cv2.morphologyEx(mug, cv2.MORPH_CLOSE, np.ones((9, 9)))
hol = nd.binary_fill_holes(mug) & (mug == 0); n, cc, st, _ = cv2.connectedComponentsWithStats(hol.astype(np.uint8)); mug |= np.isin(cc, [q for q in range(1, n) if st[q, 4] < 3500]).astype(np.uint8); mug = cv2.morphologyEx(mug, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))) if False else mug
sk = biggest(((l[..., 1] > 133) & (l[..., 2] > 131) & (mug == 0) & (sh == 0) & (np.arange(W)[None, :] > 420)), 1)
R["mug"] = dict(w=W, h=H, mats=[dict(tone(i, sh, 1.6, lines=None, red=(), step=6, minA=90), k="shirt", redc=[conts((cv2.GaussianBlur(l[..., 1].astype(np.float32), (0, 0), 2) > q) & (sh > 0), 7, 60) for q in (142, 158)]), dict(tone(i, sk, 5, step=7), k="skin"), dict(tone(i, mug, 5, lines=None, red=()), k="mug")]); cv2.imwrite(f"{D}/_mug.png", i)
for k, v in R.items(): print(k, v["w"], v["h"], [(q["k"], len(q["out"]), sum(len(c) for t in q["tone"] for c in t), len(q["lines"])) for q in v["mats"]])
open(sys.argv[2], "w").write("var TRACE_DATA = " + json.dumps(R, separators=(",", ":")) + ";\n")
