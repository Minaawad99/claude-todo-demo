"""Gray's anatomy plates and photos -> vector drawing data. python plate_trace.py IMGDIR out.js  (sources: refs/SOURCES.md; pictures stay outside the repo)
Every thing = a list of parts {k: palette, out, tone, red, lines, light}; sketch/plates.js draws them."""
import sys, os, json, cv2, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(HERE, "photo_trace.py")).read(); D = sys.argv[1]
exec(src[src.index("import cv2"):src.index("R = {}")].replace("D = sys.argv[1]", ""))
R = {}
def poly(shape, *P):
    m = np.zeros(shape[:2], np.uint8)
    for p in P: cv2.fillPoly(m, [np.array(p, np.int32)], 1)
    return m
def clean(im, segs, boxes, w=9, r=7):
    m = np.zeros(im.shape[:2], np.uint8)
    for a, b in segs: cv2.line(m, a, b, 255, w)
    for x0, y0, x1, y1 in boxes: m[y0:y1, x0:x1] = 255
    return cv2.inpaint(im, m, r, cv2.INPAINT_TELEA)
def smooth(m, r): return (cv2.GaussianBlur(m.astype(np.float32), (0, 0), r) > .5).astype(np.uint8)
def lights(L, m, lo, hi, minlen):   # white strokes (fibres, the tree of the cerebellum)
    return ridges(255 - L, m, lo, hi, minlen)
def sulci(L, m, lo, hi, minlen, bl=4.2, szs=(27, 41, 57)):   # the deep folds only: hatching is blurred away first
    Lf = cv2.GaussianBlur(fill(L.astype(np.float32), m), (0, 0), bl); g = nd.distance_transform_edt(m) > 9
    bh = np.max([cv2.morphologyEx(Lf, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (s, s))) for s in szs], axis=0) * g; sk = morphology.skeletonize(filters.apply_hysteresis_threshold(bh, lo, hi)); nb = cv2.filter2D(sk.astype(np.uint8), -1, np.ones((3, 3), np.uint8), borderType=cv2.BORDER_CONSTANT) * sk; lb = measure.label(sk & (nb <= 3), connectivity=2); out = []
    for r in measure.regionprops(lb):
        if r.area < minlen: continue
        S_ = set(map(tuple, r.coords)); ends = [p for p in S_ if sum((p[0] + i, p[1] + j) in S_ for i in (-1, 0, 1) for j in (-1, 0, 1)) == 2]
        if not ends: continue
        path = [ends[0]]; seen = {ends[0]}
        while True:
            y, x = path[-1]; nx = [(y + i, x + j) for i, j in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)) if (y + i, x + j) in S_ and (y + i, x + j) not in seen]
            if not nx: break
            path.append(nx[0]); seen.add(nx[0])
        q = np.array(path, float)[:, ::-1]; n = len(q); k = np.exp(-.5 * (np.arange(-9, 10) / 3.5) ** 2); k /= k.sum(); q2 = np.stack([np.convolve(np.r_[[q[0, i]] * 9, q[:, i], [q[-1, i]] * 9], k, "valid") for i in (0, 1)], 1); ix = np.unique(np.r_[np.arange(0, n, 11), n - 1])
        out.append([[round(float(bh[path[a][0], path[a][1]]), 0) for a in ix], np.round(q2[ix], 1).tolist()])
    return out
def dump(): 
    for k, v in R.items(): print(k, v["w"], v["h"], [(p["k"], len(p["out"]), sum(len(t) for t in p["tone"]), len(p["lines"])) for p in v["mats"]])
# ── the brain cut down the middle: Gray 720 ──
i = cv2.resize(cv2.imread(f"{D}/gray/Gray720.png"), None, fx=2.4, fy=2.4, interpolation=cv2.INTER_CUBIC); S = i.shape
CC = [(318, 580), (330, 540), (380, 510), (470, 482), (560, 447), (605, 437), (680, 455), (740, 478), (820, 505), (890, 540), (935, 580), (955, 625), (945, 655), (905, 665), (870, 650), (845, 625), (800, 580), (740, 536), (680, 518), (610, 512), (540, 530), (480, 550), (430, 575), (418, 592), (450, 608), (500, 612), (548, 640), (566, 690), (552, 750), (515, 800), (505, 796), (540, 740), (552, 690), (535, 648), (500, 626), (430, 634), (365, 635), (330, 615)]
TV = [(430, 575), (540, 530), (610, 512), (680, 518), (740, 536), (800, 580), (845, 625), (868, 660), (850, 700), (812, 690), (795, 650), (745, 656), (700, 662), (660, 690), (612, 745), (560, 790), (560, 745), (570, 690), (552, 640), (505, 611), (450, 607), (420, 592)]
BS = [(700, 664), (745, 657), (785, 675), (800, 720), (800, 800), (802, 880), (800, 1000), (818, 1086), (700, 1094), (655, 985), (620, 960), (592, 910), (582, 850), (595, 792), (640, 762), (700, 768), (682, 720), (670, 692)]
CB = [(812, 800), (828, 738), (870, 702), (930, 682), (975, 681), (1020, 702), (1060, 742), (1100, 792), (1132, 848), (1142, 880), (1180, 903), (1206, 940), (1200, 985), (1160, 1030), (1080, 1075), (990, 1108), (960, 1104), (900, 1084), (840, 1058), (815, 1010), (808, 950), (830, 902), (868, 882), (822, 842)]
HM = [(815, 1040), (850, 1128), (910, 1148), (968, 1118), (990, 1126), (1100, 1096), (1180, 1040), (1218, 975), (1206, 940), (1100, 950), (900, 960)]
line_ = [((612, 150), (606, 600)), ((695, 118), (686, 560)), ((748, 85), (737, 560)), ((806, 80), (798, 640)), ((1012, 130), (808, 690)), ((1064, 178), (850, 680)), ((1122, 220), (895, 620)), ((1200, 272), (965, 640)), ((170, 838), (335, 620)), ((248, 872), (440, 615)), ((314, 908), (560, 640)), ((345, 944), (600, 700)), ((362, 978), (540, 780)), ((385, 1010), (600, 740)), ((435, 1048), (620, 730)), ((468, 1094), (640, 760)), ((532, 1135), (660, 760)), ((566, 1165), (800, 740)), ((698, 1222), (815, 930))]
box_ = [(435, 480, 560, 545), (612, 462, 800, 548), (440, 505, 660, 600), (640, 580, 762, 655), (672, 680, 792, 738), (625, 845, 720, 880), (665, 1000, 815, 1062), (872, 945, 1100, 978)]
j = clean(i, line_, box_); L = cv2.cvtColor(j, cv2.COLOR_BGR2GRAY); ink = (cv2.GaussianBlur(L, (0, 0), 5) < 205).astype(np.uint8); ink[:150] = 0; ink[1150:] = 0
lft = poly(S, [(0, 0), (1440, 0), (1440, 1000), (1215, 975), (1000, 700), (840, 700), (600, 700), (600, 965), (440, 905), (380, 850), (0, 800)]); sil = biggest(cv2.morphologyEx(ink & lft, cv2.MORPH_CLOSE, np.ones((15, 15)))); sil = smooth(cv2.morphologyEx(sil, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41))), 5)
cc, tv, bs, cb, hm = (smooth(poly(S, p), 4) for p in (CC, TV, BS, CB, HM)); cer = biggest(smooth(sil & (1 - cv2.dilate(cb | hm | bs, np.ones((3, 3)))), 2)); tr = lambda m, k, **o: dict(tone(j, m, **o), k=k)
R["sag"] = dict(w=S[1], h=S[0], mats=[tr(cer, "brain", blur=7, qs=(95, 85, 74, 62, 50, 39, 28, 18, 10, 4), step=9, lines=None), tr(hm, "cbl2", blur=5, step=9, lines=None), tr(tv, "deep", blur=8, step=9, lines=None), tr(cc, "white", blur=6, step=9, lines=None), tr(bs, "stem", blur=9, step=9, lines=None), tr(cb, "cbl", blur=9, step=9, lines=None)])
R["sag"]["sulci"] = sulci(L, cer, 17, 40, 34)
# ── the brain cut from ear to ear: Gray 744 (right half, mirrored when drawn) ──
i = cv2.resize(cv2.imread(f"{D}/gray/Gray744.png"), None, fx=2.4, fy=2.4, interpolation=cv2.INTER_CUBIC); i = cv2.copyMakeBorder(i, 0, 60, 0, 0, cv2.BORDER_CONSTANT, value=(255, 255, 255)); S = i.shape
j = clean(i, [((606, 543), (1092, 547)), ((566, 599), (1092, 604)), ((655, 668), (1092, 673)), ((600, 734), (1092, 738)), ((726, 766), (1092, 768)), ((776, 803), (1092, 810))], [], 8, 5); L = cv2.cvtColor(j, cv2.COLOR_BGR2GRAY); Lb = cv2.GaussianBlur(L, (0, 0), 3.2); half = np.zeros(S[:2], np.uint8); half[:, 395:1092] = 1
OUT = [(395, 60), (420, 45), (470, 40), (540, 50), (580, 80), (610, 88), (650, 92), (700, 105), (760, 145), (800, 190), (850, 188), (900, 210), (950, 270), (1000, 340), (1040, 410), (1062, 470), (1068, 530), (1085, 570), (1082, 680), (1060, 730), (1055, 780), (1030, 820), (1020, 900), (995, 980), (960, 1010), (930, 1060), (870, 1075), (860, 1105), (800, 1130), (690, 1134), (668, 1110), (655, 1140), (600, 1142), (540, 1105), (505, 1040), (480, 960), (485, 890), (450, 885), (395, 880)]
nonw = biggest(cv2.morphologyEx(((Lb < 215) & (half > 0)).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9)))); hull = poly(S, OUT); sil = smooth(biggest(cv2.morphologyEx(((nonw | cv2.erode(hull, np.ones((45, 45)))) & half), cv2.MORPH_CLOSE, np.ones((25, 25)))), 3)
BG = poly(S, [(395, 530), (440, 530), (560, 455), (590, 440), (630, 480), (680, 560), (712, 620), (712, 740), (690, 800), (620, 840), (560, 862), (440, 850), (395, 780)]); gm = ((Lb < 200) & (Lb > 0)).astype(np.uint8) & sil & (1 - BG); gm = cv2.morphologyEx(gm, cv2.MORPH_OPEN, np.ones((7, 7))); n, ccq, st, _ = cv2.connectedComponentsWithStats(gm); gm = np.isin(ccq, [q for q in range(1, n) if st[q, 4] > 2200]).astype(np.uint8); gm = smooth(gm, 2)
dark = smooth(((Lb < 78).astype(np.uint8) & sil & (1 - BG)), 1.6)
CAU = [(560, 455), (590, 441), (622, 462), (628, 505), (596, 540), (545, 590), (500, 650), (470, 715), (430, 735), (440, 660), (470, 575), (510, 510)]; PUT = [(655, 588), (690, 610), (712, 670), (710, 740), (690, 795), (645, 828), (610, 822), (622, 770), (628, 700), (615, 640)]; PAL_ = [(612, 645), (626, 700), (620, 770), (600, 812), (545, 790), (490, 762), (468, 730), (500, 690), (560, 665)]; VEN = [(400, 540), (440, 528), (560, 457), (508, 512), (468, 578), (438, 662), (428, 736), (412, 736), (402, 640)]; TH_ = [(398, 790), (470, 800), (560, 838), (600, 842), (560, 858), (470, 856), (398, 842)]
tr = lambda m, k, **o: dict(tone(j, m, **o), k=k); sm = lambda P: smooth(poly(S, P), 4)
R["cor"] = dict(w=S[1], h=S[0], mid=395, mats=[tr(sil, "white", blur=10, step=10, lines=None), tr(gm, "cortex", blur=6, step=10, lines=None), dict(out=conts(dark, 8, 120), tone=[], red=[], lines=[], k="gap"), tr(sm(VEN), "vent", blur=8, step=9, lines=None), tr(sm(TH_), "deep", blur=8, step=9, lines=None), tr(sm(CAU), "cau", blur=8, step=9, lines=None), tr(sm(PUT), "put", blur=8, step=9, lines=None), tr(sm(PAL_), "pal", blur=8, step=9, lines=None)])
dump(); json.dump(R, open(sys.argv[2] + ".json", "w")); open(sys.argv[2], "w").write("/* Traced by tools/plate_trace.py from Gray's Anatomy plates 720 and 744 (public domain) */\nvar PLATES = " + json.dumps(R, separators=(",", ":")) + ";\n"); print(os.path.getsize(sys.argv[2]) // 1024, "KB")
