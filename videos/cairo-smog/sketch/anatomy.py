"""Makes anatomy.js: the airway tree grown inside the real outline of the lungs, capillary nets wrapped on a sphere, and soot clusters.
Outlines and lobes read off P. J. Lynch's lung diagram (Wikimedia Commons, CC BY 2.5); the tree itself is grown here, not copied.
Run:  python3 anatomy.py   (needs numpy and opencv)"""
import json, os
import numpy as np, cv2
rng = np.random.default_rng(7)
RL = [(570,643),(480,665),(400,722),(330,790),(260,880),(215,950),(170,1040),(125,1150),(90,1270),(62,1400),(38,1520),(18,1650),(5,1790),(12,1930),(35,2040),(70,2100),(115,2122),(165,2098),(220,2040),(300,1985),(370,1950),(440,1918),(540,1905),(630,1868),(720,1822),(780,1775),(812,1705),(830,1610),(838,1520),(835,1430),(812,1340),(805,1290),(815,1200),(812,1100),(790,1020),(740,940),(712,892),(695,800),(680,730),(650,670),(610,646)]
LL = [(1165,655),(1110,672),(1070,720),(1045,790),(1015,885),(960,960),(925,1040),(905,1110),(903,1200),(925,1290),(965,1350),(1015,1400),(1060,1445),(1110,1480),(1138,1520),(1132,1570),(1147,1612),(1145,1660),(1125,1700),(1092,1730),(1083,1775),(1100,1830),(1150,1880),(1200,1898),(1260,1930),(1340,1960),(1420,1995),(1490,2030),(1540,2075),(1580,2125),(1620,2142),(1660,2120),(1680,2060),(1692,1950),(1700,1800),(1702,1650),(1690,1560),(1675,1470),(1665,1380),(1640,1290),(1610,1180),(1570,1090),(1530,1000),(1490,930),(1450,860),(1390,780),(1330,720),(1260,675)]
K = .24
def tr(p): return [round((p[0] - 853) * K, 1), round((p[1] - 643) * K - 142, 1)]

def grow(poly, trunks, step=13, n=1500, kill=20, reach=230):
    m = np.zeros((2300, 1800), np.uint8); cv2.fillPoly(m, [np.int32(poly)], 255); m = cv2.erode(m, np.ones((45, 45), np.uint8))
    ys, xs = np.nonzero(m); pick = rng.choice(len(xs), n, replace=False); att = np.c_[xs[pick], ys[pick]].astype(float)
    P, par = [], []
    def add(p, q): P.append(np.array(p, float)); par.append(q); return len(P) - 1
    names = {}
    for (start, pts) in trunks:
        i = names[start] if start else add(pts[0], -1); seq = pts if start else pts[1:]
        for p in seq:
            a = P[i]; d = np.linalg.norm(np.array(p) - a); c = max(1, int(d / step))
            for j in range(1, c + 1): i = add(a + (np.array(p) - a) * j / c, i)
            names[tuple(p)] = i
    first = len(P)
    for it in range(260):
        A = np.array(P); D = np.linalg.norm(att[:, None] - A[None], axis=2); near = D.argmin(1); dist = D.min(1); att = att[dist > kill]; near = near[dist > kill]; dist = dist[dist > kill]
        ok = dist < reach; new = 0
        for j in np.unique(near[ok]):
            v = att[ok & (near == j)] - P[j]; v /= np.linalg.norm(v, axis=1)[:, None]; d = v.mean(0) + rng.normal(0, .12, 2)
            if par[j] >= 0: d = d + .35 * (P[j] - P[par[j]]) / step
            L = np.linalg.norm(d)
            if L < 1e-6: continue
            q = P[j] + d / L * step
            if np.linalg.norm(A - q, axis=1).min() < step * .55: continue
            add(q, j); new += 1
        if not new or len(att) < 12: break
    P = np.array(P); kids = [[] for _ in P]; 
    for i, q in enumerate(par):
        if q >= 0: kids[q].append(i)
    for _ in range(2):                                   # smooth the bends, keep the ends
        Q = P.copy()
        for i in range(len(P)):
            if par[i] >= 0 and kids[i]: Q[i] = P[i] * .5 + (P[par[i]] + P[kids[i][0]]) * .25
        P = Q
    w = np.zeros(len(P))
    for i in range(len(P) - 1, -1, -1): w[i] = max(1., sum(w[c] ** 2.5 for c in kids[i]) ** (1 / 2.5)) if kids[i] else 1.
    # chains: from every fork along the widest child
    ch, todo = [], [0]
    while todo:
        s = todo.pop(); line = [par[s]] if par[s] >= 0 else []; i = s
        while True:
            line.append(i); c = sorted(kids[i], key=lambda k: -w[k])
            if not c: break
            todo += c[1:]; i = c[0]
        ch.append(line)
    out = []
    for c in ch:                                         # cut every chain into pieces of about the same width
        k = 0
        while k < len(c) - 1:
            b = lambda i: int(min(7, max(0, round(np.log(w[i]) / np.log(1.5)))))
            g = b(c[k + 1]); e = k + 1
            while e < len(c) - 1 and b(c[e + 1]) == g: e += 1
            pts = [tr(P[i]) for i in c[k:e + 1:1 if e - k < 3 else 2]]; last = tr(P[c[e]])
            if pts[-1] != last: pts.append(last)
            out.append((g, pts)); k = e
    lv = {}
    for g, pts in out: lv.setdefault(g, []).append("M" + " ".join(f"{x:g} {y:g}" for x, y in pts))
    print("tree", len(P), "widths", {g: len(v) for g, v in sorted(lv.items())}); return {str(g): "".join(v) for g, v in sorted(lv.items())}

C = (865, 1235)
TR = grow(RL, [(None, [C, (760, 1268), (655, 1322), (600, 1420), (545, 1530), (500, 1660)]), ((655, 1322), [(585, 1270), (552, 1170), (548, 1050)]), ((600, 1420), [(500, 1440), (390, 1450)])])
TL = grow(LL, [(None, [C, (985, 1290), (1140, 1318), (1250, 1385), (1320, 1500), (1370, 1640)]), ((1140, 1318), [(1225, 1240), (1268, 1130), (1262, 1010)])])

# capillary nets: planar Voronoi cells laid on the front of a sphere (r -> sin r), radius 100
nets = []
for v in range(5):
    pts = []
    while len(pts) < 78:
        p = rng.uniform(-1.75, 1.75, 2)
        if all(np.hypot(*(p - q)) > .27 for q in pts): pts.append(p)
        elif rng.random() < .002: break
    sd = cv2.Subdiv2D((0, 0, 4000, 4000))
    for p in pts: sd.insert((float(p[0] * 1000 + 2000), float(p[1] * 1000 + 2000)))
    fac, _ = sd.getVoronoiFacetList([]); seen, d = set(), ""
    for f in fac:
        for a, b in zip(f, np.roll(f, -1, axis=0)):
            key = tuple(sorted([tuple(np.round(a, 1)), tuple(np.round(b, 1))]))
            if key in seen: continue
            seen.add(key); a2, b2 = (np.array(a) - 2000) / 1000, (np.array(b) - 2000) / 1000; out = []
            bow = rng.normal(0, .05, 2)
            for t in (0, .5, 1):
                q = a2 + (b2 - a2) * t + bow * (t == .5); r = np.hypot(*q)
                if r > 1.5: out = None; break
                out.append(q / max(r, 1e-6) * np.sin(r) * 100)
            if out is None: continue
            c = 2 * out[1] - (out[0] + out[2]) / 2; d += "M%.0f %.0fQ%.0f %.0f %.0f %.0f" % (*out[0], *c, *out[2])
    nets.append(d)

# soot: small balls stuck together in branched chains, as under the electron microscope (Michigan Tech photo); x, y, depth
soot = []
for v in range(5):
    B = [np.zeros(3)]
    for i in range(62):
        while True:
            j = int(len(B) * rng.random() ** .55) if rng.random() < .72 else rng.integers(len(B)); u = rng.normal(size=3); u[2] *= .7; u /= np.linalg.norm(u); q = B[min(j, len(B) - 1)] + u * 1.72
            if min(np.linalg.norm(q - b) for b in B) > 1.62: B.append(q); break
    B = np.array(B); B -= B.mean(0); B = B[np.argsort(B[:, 2])]; soot.append([[round(float(a), 2) for a in b] for b in B])
here = os.path.dirname(os.path.abspath(__file__))
open(os.path.join(here, "anatomy.js"), "w").write("// made by anatomy.py: do not edit by hand\nwindow.ANAT = " + json.dumps({"RL": [tr(p) for p in RL], "LL": [tr(p) for p in LL], "TR": TR, "TL": TL, "NET": nets, "SOOT": soot}, separators=(",", ":")) + ";\n")
print(os.path.getsize(os.path.join(here, "anatomy.js")) // 1024, "KB")
