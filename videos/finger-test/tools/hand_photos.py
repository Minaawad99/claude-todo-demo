"""Hands traced from real photos -> python hand_photos.py IMGDIR out.js (photos: refs/SOURCES.md, they stay outside the repo). Drawn by TRACE.draw."""
import os, sys, json, cv2, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(HERE, "photo_trace.py")).read(); D = sys.argv[1] + "/ph/hi"
exec(src[src.index("import cv2"):src.index("R = {}")].replace("D = sys.argv[1]", "")); R = {}
def cut(im, P, grow=14, core=26, it=5, skin=None):
    a = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(a, [np.array(P, np.int32)], 1); g = np.full(im.shape[:2], cv2.GC_BGD, np.uint8); g[cv2.dilate(a, np.ones((grow, grow))) > 0] = cv2.GC_PR_FGD; g[cv2.erode(a, np.ones((core, core))) > 0] = cv2.GC_FGD
    if skin is not None: g[(skin(cv2.cvtColor(cv2.GaussianBlur(im, (0, 0), 2), cv2.COLOR_BGR2LAB).astype(int)) == 0) & (g != cv2.GC_BGD)] = cv2.GC_BGD
    cv2.grabCut(im, g, None, np.zeros((1, 65)), np.zeros((1, 65)), it, cv2.GC_INIT_WITH_MASK); m = ((g == 1) | (g == 3)).astype(np.uint8); m = biggest(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7)))); return (cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3) > .5).astype(np.uint8)
def soft(m, r): return (cv2.GaussianBlur(m.astype(np.float32), (0, 0), r) > .5).astype(np.uint8)
def dewater(im): return cv2.bilateralFilter(im, 9, 28, 7)
def put(name, im, items, box, **o):
    x0, y0, x1, y1 = box; R[name] = dict(w=x1 - x0, h=y1 - y0, mats=[]); chk = im.copy()
    for k, m in items: cv2.drawContours(chk, cv2.findContours(m, 0, 1)[0], -1, (0, 255, 0), 3); q = tone(im[y0:y1, x0:x1], m[y0:y1, x0:x1], **o); R[name]["mats"].append(dict(q, k="skin", id=k))
    cv2.imwrite(f"{D}/_chk_{name}.jpg", chk[y0:y1, x0:x1])
sk = lambda l: (l[..., 1] > 131) & (l[..., 2] > 131)
im = dewater(cv2.imread(f"{D}/drum4.jpg")); im = cv2.resize(im, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC); s = 1.5
HF = [(0, 205), (200, 210), (290, 165), (380, 135), (465, 130), (470, 160), (400, 215), (350, 230), (355, 275), (430, 305), (560, 395), (565, 420), (540, 445), (575, 480), (570, 520), (540, 530), (530, 570), (440, 575), (400, 565), (290, 505), (200, 460), (130, 400), (0, 400)]
HB = [(400, 90), (470, 50), (520, 0), (910, 0), (960, 60), (965, 150), (930, 200), (800, 230), (750, 200), (700, 220), (660, 245), (630, 235), (640, 200), (590, 210), (550, 205), (500, 180), (470, 145), (410, 135)]
sc = lambda P: [(x * s, y * s) for x, y in P]; a = cut(im, sc(HF), 22, 34, skin=sk); b = cut(im, sc(HB), 22, 40, skin=lambda l: (l[..., 1] > 129) & (l[..., 2] > 129)); b[a > 0] = 0
put("drumB", im, [("b", b)], (0, 0, 1800, 900), blur=6, step=9); put("drumF", im, [("f", a)], (0, 0, 1800, 900), blur=6, step=9)
im = cv2.bilateralFilter(cv2.imread(f"{D}/px7504771.jpg"), 7, 18, 5)
WR = [(590, 540), (640, 510), (760, 450), (880, 385), (1010, 310), (1165, 312), (1235, 430), (1262, 600), (1240, 770), (1000, 850), (920, 895), (830, 860), (760, 865), (650, 820), (590, 760), (600, 660)]; w = cut(im, WR, 16, 40, skin=lambda l: (l[..., 1] > 132) & (l[..., 0] > 62)); PEN = np.zeros(w.shape, np.uint8); cv2.fillPoly(PEN, [np.array([(660, 700), (690, 650), (880, 392), (1000, 250), (1040, 270), (890, 482), (800, 572), (720, 645)], np.int32)], 1); w = biggest(cv2.morphologyEx(w | (PEN & cv2.dilate(w, np.ones((60, 60)))), cv2.MORPH_CLOSE, np.ones((25, 25))))
w = soft(w, 9)
put("write", im, [("w", w)], (540, 260, 1300, 920), blur=5, step=8)
im = cv2.bilateralFilter(cv2.imread(f"{D}/px7544833.jpg"), 7, 18, 5)
OL = [(60, 420), (180, 350), (260, 430), (400, 590), (500, 700), (600, 730), (660, 790), (800, 930), (900, 1040), (990, 1160), (1040, 1240), (1040, 1290), (1000, 1310), (970, 1360), (880, 1370), (800, 1380), (700, 1385), (640, 1360), (520, 1260), (420, 1140), (330, 940), (200, 810), (100, 680), (60, 600)]; q = cut(im, OL, 30, 40, skin=lambda l: l[..., 1] > 126); 
for F in ([(730, 760), (900, 800), (975, 870), (990, 905), (987, 945), (955, 970), (925, 960), (880, 927), (815, 872)], [(640, 830), (760, 800), (850, 890), (918, 960), (918, 1012), (890, 1026), (850, 1012), (780, 958), (700, 890)], [(530, 870), (640, 840), (760, 940), (838, 1000), (840, 1020), (810, 1034), (770, 1034), (720, 1008), (655, 972), (590, 915)], [(440, 850), (520, 860), (640, 960), (705, 1008), (682, 1030), (645, 1048), (600, 1032), (540, 984), (470, 910)]): cv2.fillPoly(q, [np.array(F, np.int32) + (60, 340)], 1)
q = soft(q, 5); put("old", im, [("o", q)], (60, 340, 1060, 1400), blur=5, step=8, lines=(4.5, 9))
for k, v in R.items(): print(k, v["w"], v["h"], [(len(p["out"]), sum(len(t) for t in p["tone"]), len(p["lines"])) for p in v["mats"]])
open(sys.argv[2], "w").write("/* Hands traced by tools/hand_photos.py from the photos in refs/SOURCES.md */\nObject.assign(TRACE_DATA, " + json.dumps(R, separators=(",", ":")) + ");\n"); print(os.path.getsize(sys.argv[2]) // 1024, "KB")
