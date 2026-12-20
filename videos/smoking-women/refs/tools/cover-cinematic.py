import cv2, numpy as np
D = '/tmp/claude-0/s/912437501232/scratchpad/cov/'
a = cv2.imread(D + 'src.jpg').astype(np.float32) / 255
lab = cv2.cvtColor((a * 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)
L, A, B = lab[..., 0], lab[..., 1], lab[..., 2]
bgL = cv2.GaussianBlur(cv2.morphologyEx(L, cv2.MORPH_CLOSE, np.ones((9, 9))), (0, 0), 25)
d = np.sqrt((A - 127) ** 2 + (B - 138) ** 2)
al = np.maximum(np.clip((d - 2.5) / 7, 0, 1), np.clip((bgL - L - 22) / 20, 0, 1))
m = (al > .5).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, lb, st, _ = cv2.connectedComponentsWithStats(m)
keep = np.zeros_like(m)
for i in range(1, n):
    x, y, w, h, ar = st[i]
    if ar > 3000 or (ar > 40 and 380 < x < 1150 and y > 1000 and w < 120 and h < 160): keep[lb == i] = 1
ff = keep.copy(); H0, W0 = ff.shape; mk = np.zeros((H0 + 2, W0 + 2), np.uint8); cv2.floodFill(ff, mk, (0, 0), 1)
solid = np.maximum(keep, (ff == 0).astype(np.uint8))
# the drawn smoke beside her (thin strokes, their loops filled): keep only the thick parts inside these boxes
op = cv2.morphologyEx(solid, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
for (x0, y0, x1, y1) in [(850, 650, 1449, 1240), (0, 600, 545, 1200)]:
    solid[y0:y1, x0:x1] = op[y0:y1, x0:x1]
for (x0, y0, x1, y1) in [(860, 1150, 1070, 1345), (460, 1030, 548, 1160)]:
    sub_ = solid[y0:y1, x0:x1]; sub_[L[y0:y1, x0:x1] > 200] = 0
solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
n, lb, st, _ = cv2.connectedComponentsWithStats(solid)
for i in range(1, n):
    if st[i, 4] < 3000 and (st[i, 1] < 1150): solid[lb == i] = 0
solid = solid.astype(np.float32)
solid = cv2.erode(solid, np.ones((2, 2), np.uint8)); alpha = cv2.GaussianBlur(solid, (0, 0), 1.0)
# to 1080x1920, subject scaled 1.12 about the woman, moved down a little
W, H = 1080, 1920; S = W / W0 * 1.12
M = np.float32([[S, 0, 540 - 720 * S], [0, S, 520 - 900 * S + 60]])
sub = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LANCZOS4, borderValue=(0, 0, 0))
al2 = cv2.warpAffine(alpha, M, (W, H), flags=cv2.INTER_LINEAR)[..., None]
ember_y = int((1080 - 900) * S + 520 + 60); ember_x = 540 + int((640 - 720) * S)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
rng = np.random.default_rng(7)
def noise(sc, seed):
    r = np.random.default_rng(seed).random((H // sc + 2, W // sc + 2)).astype(np.float32)
    return cv2.resize(r, (W + 2 * sc, H + 2 * sc), interpolation=cv2.INTER_CUBIC)[sc:sc + H, sc:sc + W]
# base: deep navy to charcoal, warm at the bottom
t = yy / H
bg = np.dstack([.11 - .05 * t, .07 - .02 * t, .045 + .02 * t])          # BGR: navy
bg = bg * (1 - t[..., None] * .4) + np.dstack([.02, .03, .07]) * t[..., None] * .6
# orange glow from the ember, a cold blue rim light from the top left
r = np.sqrt((xx - ember_x) ** 2 + ((yy - ember_y) * .8) ** 2)
glow = np.exp(-(r / 380) ** 2)[..., None] * np.array([.05, .28, .75]) + np.exp(-(r / 120) ** 2)[..., None] * np.array([.08, .35, .9])
r2 = np.sqrt((xx - 80) ** 2 + (yy - 250) ** 2)
blue = np.exp(-(r2 / 700) ** 2)[..., None] * np.array([.32, .18, .06])
# volumetric smoke: fractal noise warped into plumes rising from the ember, lit orange near it and blue up high
smk = sum(noise(s, k) * w for s, k, w in [(220, 1, .5), (110, 2, .3), (50, 3, .2)])
warp = (noise(160, 9) - .5) * 260
plume = np.exp(-(((xx + warp - ember_x - (ember_y - yy) * .15) / (90 + np.clip(ember_y - yy, 0, None) * .45)) ** 2)) * (yy < ember_y + 60)
plume2 = np.exp(-(((xx + warp * .8 - 820) / 260) ** 2)) * np.clip((1400 - yy) / 1400, 0, 1) * .55
haze = np.clip((smk - .42) * 2.2, 0, 1) * np.clip(plume + plume2 + .18, 0, 1)
haze = cv2.GaussianBlur(haze.astype(np.float32), (0, 0), 6)
hot = np.exp(-(r / 520) ** 2)
smoke_col = np.dstack([.55 - .35 * hot, .55 - .1 * hot, .58 + .3 * hot])
img = bg + glow + blue
img = img * (1 - haze[..., None] * .55) + smoke_col * haze[..., None] * .55
# god rays from the top right through the smoke
ang = np.arctan2(yy + 300, xx - 1250)
rays = (np.sin(ang * 46) * .5 + .5) ** 6 * np.clip(1 - np.sqrt((xx - 1250) ** 2 + (yy + 300) ** 2) / 2100, 0, 1)
img += (rays * (.25 + haze * .9))[..., None] * np.array([.25, .3, .38])
# embers and bokeh
emb = np.zeros((H, W), np.float32); bok = np.zeros((H, W), np.float32)
for i in range(140):
    ex = ember_x + rng.normal(0, 200); ey = ember_y - abs(rng.normal(0, 520)) + 80
    cv2.circle(emb, (int(ex), int(ey)), int(rng.integers(1, 4)), float(rng.uniform(.5, 1)), -1)
for i in range(22):
    cv2.circle(bok, (int(rng.uniform(0, W)), int(rng.uniform(300, H))), int(rng.integers(10, 34)), float(rng.uniform(.2, .5)), -1)
emb = cv2.GaussianBlur(emb, (0, 0), 1.2) + cv2.GaussianBlur(emb, (0, 0), 6) * 2.5
bok = cv2.GaussianBlur(bok, (0, 0), 7)
img += emb[..., None] * np.array([.15, .55, 1.0]) + bok[..., None] * np.array([.1, .35, .8]) * .6
# the subject: warm key light from the ember below, an orange rim on its edge, a blue rim on the left edge
sub_lit = sub * (np.array([.85, .9, 1.02]) * (.82 + .5 * np.exp(-(r / 450) ** 2)[..., None]))
lower = np.clip((yy - ember_y) / 900, 0, 1)[..., None]           # the cigarette darkens into the shadow below
sub_lit = sub_lit * (1 - lower * .55) + np.array([.05, .03, .02]) * lower * .55
edge = np.clip(al2[..., 0] - cv2.erode(al2[..., 0], np.ones((9, 9), np.uint8)), 0, 1)
dx = cv2.Sobel(cv2.GaussianBlur(al2[..., 0], (0, 0), 3), cv2.CV_32F, 1, 0, ksize=5)
rimO = edge * np.clip(-dx * .4, 0, 1) * np.exp(-(r / 700) ** 2); rimB = edge * np.clip(dx * .4, 0, 1)
sub_lit += (rimO[..., None] * np.array([.1, .45, 1.0]) + rimB[..., None] * np.array([.9, .55, .25]) * .35) * .7
# soft contact glow / shadow round the subject
sh = cv2.GaussianBlur(al2[..., 0], (0, 0), 30)[..., None]
img = img * (1 - sh * .35)
out = img * (1 - al2) + sub_lit * al2
# light smoke wisps in front of the subject, and a vignette
front = np.clip((noise(70, 21) - .62) * 3, 0, 1) * np.exp(-((xx - ember_x) / 260) ** 2) * np.clip((ember_y + 40 - yy) / 500, 0, 1) * (yy > ember_y - 600)
front = cv2.GaussianBlur(front.astype(np.float32), (0, 0), 5)
out = out * (1 - front[..., None] * .25) + np.array([.75, .78, .85]) * front[..., None] * .25
vig = np.clip(1 - (((xx - 540) / 760) ** 2 + ((yy - 900) / 1250) ** 2), 0, 1) ** .6
out = out * (.35 + .65 * vig[..., None])
out = np.clip(out, 0, 1) ** (1 / 1.05)
cv2.imwrite('/home/user/claude-todo-demo/brand/eh-elhekaya/smoking-women-gemini-art.jpg', (out * 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
print(ember_x, ember_y)
