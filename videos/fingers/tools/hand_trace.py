# python hand_trace.py f4.jpg out.js   (needs f4.jpg.lm.json: the 21 joints from the MediaPipe hand landmarker; photo in refs/SOURCES.md)
# palm of the right hand from the free stock photo: labels per finger, tone contours, redness, creases, skin weights' pivots -> hand.json
import cv2, numpy as np, json, sys
from skimage import measure, morphology, filters
X0, Y0 = 360, 480
im = cv2.imread(sys.argv[1])[Y0:2000, X0:1260]; H, W = im.shape[:2]
lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32); ch = np.hypot(lab[..., 1] - 128, lab[..., 2] - 128)
m = ((cv2.GaussianBlur(ch, (0, 0), 1.2) > 7) | (cv2.GaussianBlur(lab[..., 0], (0, 0), 1) < 190)).astype(np.uint8)
m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5))); n, cc, st, _ = cv2.connectedComponentsWithStats(m); m = (cc == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
def sm(P, n=80):   # dense polyline through points
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, d[-1], n); return np.c_[np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1])]
IM = [(390, 60), (383, 92), (372, 112), (366, 150), (360, 200), (354, 250), (345, 300), (335, 350), (326, 395), (318, 420)]
RP = [(76, 180), (86, 210), (94, 240), (99, 290), (104, 340), (112, 400), (120, 440), (122, 464)]
polys = {   # finger boxes: cut lines read off the photo
 "index": IM + [(364, 436), (412, 436), (470, 300), (470, 60)],
 "middle": IM[::-1] + [(300, 20), (240, 200), (200, 390), (214, 418), (232, 408), (275, 420)],
 "ring": RP + [(160, 440), (204, 414), (214, 400), (190, 250), (150, 80), (90, 80)],
 "little": RP[1:][::-1] + [(79, 207), (40, 190), (10, 300), (20, 505), (52, 500), (92, 490)] }
labels = {}
rest = m.copy()
for k, P in polys.items():
    a = np.zeros_like(m); cv2.fillPoly(a, [np.array(P, np.int32)], 1); a &= m
    n, cc, st, _ = cv2.connectedComponentsWithStats(a); a = (cc == 1 + np.argmax(st[1:, 4])).astype(np.uint8); a = a if k in ("middle", "ring") else cv2.morphologyEx(a, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (37, 37))) | (a & (np.arange(H)[:, None] > 300)).astype(np.uint8); labels[k] = a; rest[a > 0] = 0   # round the tips that touched the next finger
n, cc, st, _ = cv2.connectedComponentsWithStats(rest); labels["palm"] = (cc == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
def rs(c, step):   # contour -> evenly spaced, lightly smoothed points
    c = c.astype(float); 
    
    k = np.exp(-.5 * (np.arange(-12, 13) / 4.) ** 2); k /= k.sum()
    if len(c) < 30: return None
    c = np.stack([np.convolve(np.r_[c[-12:, i], c[:, i], c[:12, i]], k, "valid") for i in (0, 1)], 1)
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(np.vstack([c, c[:1]]), axis=0).T))]; n = max(6, int(d[-1] / step)); t = np.linspace(0, d[-1], n, endpoint=False); cl = np.vstack([c, c[:1]])
    return np.round(np.c_[np.interp(t, d, cl[:, 0]), np.interp(t, d, cl[:, 1])], 1).tolist()
def conts(mask, step, minA):
    o = []
    for c in measure.find_contours(np.pad(mask.astype(float), 1), .5):
        c = c[:, ::-1] - 1
        A = .5 * abs(np.dot(c[:-1, 0], c[1:, 1]) - np.dot(c[1:, 0], c[:-1, 1]))
        if A > minA:
            r = rs(c[:-1], step)
            if r: o.append(r)
    return o
# inpaint the background with the nearest skin so smoothing does not bleed white over the edge
def fill(ch, mask):
    from scipy import ndimage as nd
    e = cv2.erode(mask, np.ones((5, 5))); ix = nd.distance_transform_edt(e == 0, return_distances=False, return_indices=True); return ch[ix[0], ix[1]]
out = {"w": W, "h": H, "parts": {}}
Lq = [218, 211, 204, 197, 190, 182, 173, 162, 148, 130]
for k, a in labels.items():
    base = m if k == "palm" else ((labels[k] | labels["palm"]) > 0).astype(np.uint8)
    L = cv2.GaussianBlur(fill(lab[..., 0], base), (0, 0), 5); A = cv2.GaussianBlur(fill(lab[..., 1], base), (0, 0), 8)
    if k == "palm": a = cv2.dilate(a, np.ones((19, 19))) & m & (1 - cv2.dilate(255 * (m == 0).astype(np.uint8), np.ones((3, 3))) // 255)
    else: b = cv2.dilate(a, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))) & labels["palm"]; b[:, :] = cv2.morphologyEx(b, cv2.MORPH_OPEN, np.ones((3, 3))); a0 = a.copy(); a = a | b
    g = cv2.dilate(a, np.ones((41, 41)))
    from scipy import ndimage as nd
    o = np.array(max(conts(a, 6, 200), key=len)); other = labels["palm"] if k != "palm" else sum(labels[q] for q in polys)
    near = nd.distance_transform_edt(other == 0); fl = [int(near[min(H - 1, max(0, int(p[1]))), min(W - 1, max(0, int(p[0])))] > .5) for p in o]
    part = {"out": o.tolist(), "ink": fl, "tone": [], "red": []}
    for q in Lq: part["tone"].append(conts((L < q) & (g > 0), 8, 60))
    for q in (144, 147, 150, 153): part["red"].append(conts((A > q) & (g > 0), 9, 80))
    out["parts"][k] = part; print(k, int(a.sum()), len(part["out"]), [sum(len(c) for c in t) for t in part["tone"]], [sum(len(c) for c in t) for t in part["red"]], np.percentile(lab[..., 0][a > 0], [2, 25, 50, 75, 98]))

from scipy import ndimage as nd
L = lab[..., 0]; di = nd.distance_transform_edt(m); g = di > 12
bh = np.max([cv2.morphologyEx(cv2.GaussianBlur(L, (0, 0), 1.2), cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (s, s))) for s in (7, 11, 15)], axis=0) * g
gap = np.zeros_like(m); cv2.polylines(gap, [np.array(IM, np.int32), np.array(RP, np.int32)], False, 1, 17); bh = bh * (gap == 0)
hy = filters.apply_hysteresis_threshold(bh, 2.6, 5.0); sk = morphology.skeletonize(hy)
nb = cv2.filter2D(sk.astype(np.uint8), -1, np.ones((3, 3), np.uint8), borderType=cv2.BORDER_CONSTANT) * sk; br = sk & (nb <= 3); lb = measure.label(br, connectivity=2)
lines = []; names = list(labels)
for r in measure.regionprops(lb):
    if r.area < 13: continue
    pts = [tuple(p) for p in r.coords]; S_ = set(pts)
    ends = [p for p in pts if sum((p[0] + i, p[1] + j) in S_ for i in (-1, 0, 1) for j in (-1, 0, 1)) == 2]
    if not ends: continue
    path = [ends[0]]; seen = {ends[0]}
    while True:
        y, x = path[-1]; nx = [(y + i, x + j) for i, j in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)) if (y + i, x + j) in S_ and (y + i, x + j) not in seen]
        if not nx: break
        path.append(nx[0]); seen.add(nx[0])
    if len(path) < 13: continue
    q = np.array(path, float)[:, ::-1]; k5 = np.ones(5) / 5; 
    q2 = np.stack([np.convolve(np.r_[[q[0, i]] * 2, q[:, i], [q[-1, i]] * 2], k5, "valid") for i in (0, 1)], 1); st_ = float(np.mean([bh[a, b] for a, b in path]))
    ln = q2[np.unique(np.r_[np.arange(0, len(q2), 6), len(q2) - 1])]
    mid = path[len(path) // 2]; own = next((n for n in names if labels[n][mid[0], mid[1]]), "palm")
    lines.append([own, round(st_, 1), np.round(ln, 1).tolist()])
out["lines"] = lines; print("lines", len(lines), sum(len(l[2]) for l in lines))

MAIN = {"palm": [[(47,600),(95,592),(140,580),(185,563),(222,543),(238,518),(243,480)], [(222,604),(262,575),(300,552),(330,537),(341,512),(344,488)], [(400,556),(352,556),(306,588),(276,640),(256,712),(249,786),(262,846),(292,882)],
  [(216,556),(211,640),(203,720),(182,800)], [(196,690),(158,742),(112,792)], [(182,664),(132,712),(92,742)], [(240,600),(232,690),(214,790)], [(116,858),(150,868),(196,872),(250,881),(300,881),(348,866)], [(126,884),(180,892),(240,900),(310,898),(352,888)],
  [(385,552),(404,584),(428,612)], [(338,552),(380,592),(426,616)], [(438,662),(434,712),(437,782)], [(550,574),(570,602),(590,624)], [(562,566),(584,592),(602,612)], [(486,628),(492,660),(488,700)], [(300,660),(350,650),(420,644)], [(280,720),(340,704),(420,700)], [(270,770),(330,762),(400,766)]],
 "index": [[(364,190),(400,196),(438,208)], [(350,290),(390,298),(430,318)], [(352,302),(392,312),(428,326)], [(328,406),(366,420),(404,432)]],
 "middle": [[(298,155),(330,164),(366,164)], [(272,246),(308,262),(348,270)], [(266,278),(300,284),(342,292)], [(238,390),(276,402),(318,414)]],
 "ring": [[(90,214),(120,220),(152,212)], [(102,318),(136,318),(170,304)], [(104,330),(138,328),(172,316)], [(126,442),(160,434),(198,420)]],
 "little": [[(34,322),(66,326),(100,316)], [(40,382),(74,388),(110,374)], [(42,394),(76,398),(112,386)], [(50,494),(82,496),(118,478)]]}
def sp(P, n):
    from scipy.interpolate import splprep, splev
    P = np.array(P, float); tck, _ = splprep(P.T, s=0, k=min(3, len(P) - 1)); return np.array(splev(np.linspace(0, 1, n), tck)).T
out["main"] = [[k, np.round(sp(c, 9), 1).tolist()] for k, v in MAIN.items() for c in v]
lm = json.load(open(sys.argv[1] + ".lm.json"))[0]; out["lm"] = [[round(p[0] - X0, 1), round(p[1] - Y0, 1)] for p in lm]
open(sys.argv[2], "w").write("var HAND_DATA = " + json.dumps(out, separators=(",", ":")) + ";\n")
