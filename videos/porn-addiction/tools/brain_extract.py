# Extract the real shapes of a midsagittal brain from the reference photo (img/brain-sag-real.jpg):
# outer outline, the cream cut parts (corpus callosum, fornix, brainstem), the dark sulci as polylines,
# and the cerebellum's white arbor vitae. Output in image pixels -> sketch/trace/brain.json
import cv2, numpy as np, json, sys
im = cv2.imread(sys.argv[1]); H, W = im.shape[:2]
rgb = cv2.cvtColor(im, cv2.COLOR_BGR2RGB).astype(np.int32)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
mx, mn = rgb.max(2), rgb.min(2)
black = (mx < 70) & (mx - mn < 25)                       # labels and leader lines (pure black ink)
white = (mn > 240)
fg = (~white).astype(np.uint8)
fg[black] = 0
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
big = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); brain = (lab == big).astype(np.uint8)
brain = cv2.morphologyEx(brain, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
def outline(mask, n=0, eps=2.0):
    cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    out = []
    for c in sorted(cs, key=cv2.contourArea, reverse=True)[: (n or len(cs))]:
        if cv2.contourArea(c) < 300: continue
        a = cv2.approxPolyDP(c, eps, True)[:, 0, :]
        out.append(a.tolist())
    return out
res = {"size": [W, H], "outer": outline(brain, 1, 3.0)[0]}
inner = cv2.erode(brain, np.ones((9, 9), np.uint8)).astype(bool)
# cream cut surfaces: light, warm, low saturation
cream = inner & (mn > 195) & (r - b > 8) & (r - b < 45)
cream = cv2.morphologyEx(cream.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
cream = cv2.morphologyEx(cream, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
res["cream"] = outline(cream, 8, 2.5)
# dark sulci in the cortex: darker than the local mean
gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
loc = cv2.GaussianBlur(gray, (0, 0), 14)
dark = inner & (gray < loc - 18) & ~black & (cream == 0)
dark = cv2.morphologyEx(dark.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
cs, _ = cv2.findContours(dark, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
sul = []
for c in cs:
    if cv2.contourArea(c) < 60: continue
    a = cv2.approxPolyDP(c, 1.6, True)[:, 0, :]
    sul.append(a.tolist())
res["sulci"] = sul
# arbor vitae: bright thin lines in the cerebellum box
x0, y0, x1, y1 = 880, 780, 1290, 1220
cb = np.zeros_like(brain); cb[y0:y1, x0:x1] = 1
av = inner & (cb > 0) & (gray > loc + 14)
av = cv2.morphologyEx(av.astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
cs, _ = cv2.findContours(av, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
res["arbor"] = [cv2.approxPolyDP(c, 1.4, True)[:, 0, :].tolist() for c in cs if cv2.contourArea(c) > 25]
json.dump(res, open(sys.argv[2], "w"))
print("outer", len(res["outer"]), "cream", [len(c) for c in res["cream"]], "sulci", len(sul), sum(len(s) for s in sul), "arbor", len(res["arbor"]))
dbg = np.full_like(im, 255)
cv2.drawContours(dbg, [np.array(res["outer"])], -1, (0, 0, 0), 2)
for c in res["cream"]: cv2.drawContours(dbg, [np.array(c)], -1, (0, 140, 255), 2)
for c in sul: cv2.drawContours(dbg, [np.array(c)], -1, (90, 60, 60), -1)
for c in res["arbor"]: cv2.drawContours(dbg, [np.array(c)], -1, (200, 120, 0), -1)
cv2.imwrite(sys.argv[3], cv2.resize(dbg, (W // 2, H // 2)))
