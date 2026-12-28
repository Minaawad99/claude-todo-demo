"""Paints the measured palm (palm_skin.py's maps.npz) as a drawing: python palm_paint.py WORK out.js -> PALM_TEX {skin, bump}"""
import sys, os, json, base64, cv2, numpy as np
W_, OUT = sys.argv[1:3]; K = 760; X0, Y0 = -1., 2.
Z = np.load(os.path.join(W_, "maps.npz")); T, C, cm = Z["T"], Z["C"], Z["cm"]; H, W = cm.shape; D = json.load(open(os.path.join(W_, "rest.json")))
px = lambda p: np.stack([(np.asarray(p)[..., 0] - X0) * K, (Y0 - np.asarray(p)[..., 1]) * K], -1); J = {f: [px(q) for q in v] for f, v in D["J"].items()}; wr = px(D["wrist"])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); G = lambda c, s: np.exp(-(((xx - c[0]) ** 2 + (yy - c[1]) ** 2) / (2 * s * s)))
hexc = lambda s: np.array([int(s[i:i + 2], 16) for i in (5, 3, 1)], np.float32)   # BGR
base = np.ones((H, W, 3), np.float32) * hexc("#dba57e")
arm = np.clip((yy - wr[1] + 130) / 330, 0, 1)[..., None]; base = base * (1 - arm) + hexc("#d8a07a") * arm      # the forearm is a little browner
# palm mounts and finger pads are pinker, the middle of the palm paler
red = np.zeros((H, W), np.float32)
for f in J:
    v = J[f]
    for a, b, s, q in ((2, 3, 46, .95), (1, 2, 42, .5), (0, 1, 44, .4)): red = np.maximum(red, q * G(v[a] * .45 + v[b] * .55, s))
th, li, mi, ix = J["thumb"][0], J["little"][0], J["middle"][0], J["index"][0]
red = np.maximum(red, .75 * G(th * .55 + ix * .1 + wr * .35, 120)); red = np.maximum(red, .7 * G(li * .45 + wr * .55 + np.array([25, 0]), 105)); red = np.maximum(red, .6 * G(li * .85 + wr * .15, 80)); red = np.maximum(red, .55 * G((ix + mi) / 2 + np.array([0, 30]), 85))
base = base * (1 - .5 * red[..., None]) + hexc("#d97f62") * .5 * red[..., None]; pale = G(mi * .45 + wr * .55, 95) * .4; base = base * (1 - pale[..., None]) + hexc("#ecc6a2") * pale[..., None]
# light and shade of the real palm as flat steps, the way the channel shades
t = T * np.clip((wr[1] - 5 - yy) / 90, 0, 1); t = np.where(cm > 0, t, 0); sh = np.zeros_like(t)
for th_, a in ((-2.5, .10), (-5, .11), (-8, .12), (-12, .12), (-17, .10)): sh += a * cv2.GaussianBlur((t < th_).astype(np.float32), (0, 0), 2.2)
li_ = np.zeros_like(t)
for th_, a in ((4, .09), (7.5, .10), (11, .10)): li_ += a * cv2.GaussianBlur((t > th_).astype(np.float32), (0, 0), 2.5)
col = base * (1 - sh[..., None]) + hexc("#7a3f27") * sh[..., None]; col = col * (1 - li_[..., None]) + hexc("#ffe3c4") * li_[..., None]
# veins at the wrist, seen through the skin (photo px1257770 and Gray 574)
def curve(P, n=200):
    P = np.array(P, float); u = np.linspace(0, len(P) - 1, n); i = np.clip(u.astype(int), 0, len(P) - 2); k = (u - i)[:, None]; A = P[np.clip(i - 1, 0, None)]; B = P[i]; Cc = P[i + 1]; E = P[np.clip(i + 2, None, len(P) - 1)]
    return .5 * (2 * B + (Cc - A) * k + (2 * A - 5 * B + 4 * Cc - E) * k ** 2 + (3 * B - A - 3 * Cc + E) * k ** 3)
vm = np.zeros((H, W), np.float32); w0 = wr
for off, wd in (((-52, -20, -46, 150, -70, 330, -92, 560, -120, 860), 9), ((20, 10, 10, 170, 34, 360, 24, 620, 40, 880), 8), ((70, 30, 60, 210, 92, 430, 100, 700), 6), ((-46, 150, 10, 250, 34, 360), 5)):
    c = curve([w0 + np.array(off[i:i + 2]) for i in range(0, len(off), 2)]); cv2.polylines(vm, [np.round(c * 8).astype(np.int32)], False, 1., wd, cv2.LINE_AA, 3)
vm = cv2.GaussianBlur(vm, (0, 0), 4.5); vm *= np.clip((yy - wr[1] - 25) / 160, 0, 1); col = col * (1 - .34 * vm[..., None]) + hexc("#5d7f8c") * .34 * vm[..., None]
# creases: ink lines whose weight is the depth measured in the photo
near = cv2.GaussianBlur((yy < wr[1] + 45).astype(np.float32), (0, 0), 12)
def keep(v, th, amin, elong):   # only real folds: long marks stay, pores and specks go
    b = (v > th).astype(np.uint8); n, cc, st, _ = cv2.connectedComponentsWithStats(b, connectivity=8); ok = np.zeros(n, np.float32)
    for q in range(1, n):
        if st[q, 4] < amin: continue
        p = np.argwhere(cc[st[q, 1]:st[q, 1] + st[q, 3], st[q, 0]:st[q, 0] + st[q, 2]] == q).astype(np.float32); w = np.linalg.eigvalsh(np.cov(p.T) + np.eye(2) * .1); ok[q] = float(np.sqrt(w[1] / w[0]) > elong or st[q, 4] > 2600)
    return cv2.GaussianBlur(ok[cc], (0, 0), 1.2)
Cs = cv2.GaussianBlur(C, (0, 0), 1.0); c = np.clip((Cs - 4.2) / 17., 0, 1) * near * keep(Cs, 4.2, 170, 3.2); fine = np.clip((Cs - 2.4) / 6, 0, 1) * near * keep(Cs, 2.4, 110, 3.6) * .3; wz = 1 - .8 * np.clip((yy - wr[1] + 75) / 55, 0, 1); low = 1 - .5 * np.clip((yy - wr[1] + 420) / 140, 0, 1); c *= wz * low; fine *= wz * low * .7; c = cv2.GaussianBlur(c, (0, 0), 2.1) * 1.18; ink = np.clip(c ** 1.05 * .9 + fine * .8, 0, 1)[..., None]   # the wrist folds of this photo are busy: kept faint
col = col * (1 - ink * .92) + hexc("#6d3219") * ink * .92; wf = np.zeros((H, W), np.float32)
for dy, b_, wd in ((-8, 14, 4), (24, 10, 3)): cv2.polylines(wf, [np.round((np.array([(wr[0] - 175 + q * 7, wr[1] + dy + b_ * np.sin(q / 50 * np.pi) + 1.2 * np.sin(q * .4)) for q in range(51)])) * 8).astype(np.int32)], False, 1., wd, cv2.LINE_AA, 3)
wf = cv2.GaussianBlur(wf, (0, 0), 1.3)[..., None]; col = col * (1 - .5 * wf) + hexc('#8a4a2c') * .5 * wf
halo = cv2.GaussianBlur(np.roll(c, 5, 0), (0, 0), 3.5)[..., None]; col = col * (1 - halo * .3) + hexc("#ffe9cf") * halo * .3   # the lit lip under every fold
# fingerprints: ridges round a core with a delta on each side (loop / whorl), 1 set per tip
rid = np.zeros((H, W), np.float32); area = np.zeros((H, W), np.float32)
for n, (f, kind) in enumerate((("thumb", 0), ("index", 1), ("middle", 0), ("ring", 1), ("little", 1))):
    a, b = J[f][2], J[f][3]; L = np.linalg.norm(b - a); u = (b - a) / L; v = np.array([-u[1], u[0]]); core = a + (b - a) * .62; X = (xx - core[0]) * v[0] + (yy - core[1]) * v[1]; Y = (xx - core[0]) * u[0] + (yy - core[1]) * u[1]
    Y2 = np.where(Y > 0, Y, Y * .62); X2 = X + (.35 * np.clip(-Y, 0, 200) if kind else 0); r = np.sqrt((X2 * 1.12) ** 2 + Y2 ** 2 + 6); flatb = np.clip((-Y - 26) / 46, 0, 1); ph = r * (1 - flatb) + (np.abs(Y) * .82 + 10 - .0022 * X ** 2) * flatb; ph += (1.6 * np.arctan2(Y, X2) if not kind else 0) + 1.2 * np.sin(X * .07 + n)
    s = .5 + .5 * np.cos(ph * 2 * np.pi / 9.2); e = np.clip((1.02 - np.sqrt((X / 62) ** 2 + (np.where(Y > 0, Y / 78, Y / 74)) ** 2)) * 5, 0, 1); rid = np.maximum(rid, s * e); area = np.maximum(area, e)
line = np.clip((.42 - rid) / .42, 0, 1) * area; line = cv2.GaussianBlur(line, (0, 0), .9)[..., None]; col = col * (1 - .46 * line) + hexc("#8a4429") * .46 * line
# fine skin grain on the rest: tiny crossed lines
rng = np.random.default_rng(4); gr = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.6); gr /= gr.std(); col += (gr * 2.0 * (1 - area))[..., None]
e = cv2.erode(cm, np.ones((5, 5))); _, lb = cv2.distanceTransformWithLabels(255 - e, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.where(e > 0); lut = np.zeros((lb.max() + 1, 3), np.float32); lut[lb[ys, xs]] = cv2.GaussianBlur(col, (0, 0), 3)[ys, xs]; a = (e > 0)[..., None]; col = np.where(a, col, lut[lb])
bump = np.clip(150 - 95 * cv2.GaussianBlur(c, (0, 0), 1.6) + 26 * (rid - .5) * area + gr * 3 * (1 - area) + 26 * vm, 0, 255)
col = np.clip(col, 0, 255).astype(np.uint8); cv2.imwrite(os.path.join(W_, "palm.png"), col); b64 = lambda i, q: "data:image/jpeg;base64," + base64.b64encode(cv2.imencode(".jpg", i, [1, q])[1]).decode()
open(OUT, "w").write("/* The palm of the 3D hand: painted by tools/palm_paint.py from the creases and shading measured in a real palm (refs/SOURCES.md) */\nwindow.PALM_TEX = " + json.dumps(dict(skin=b64(col, 88), bump=b64(bump.astype(np.uint8), 86))) + ";\n"); print(os.path.getsize(OUT) // 1024, "KB")
