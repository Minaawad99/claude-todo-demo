#!/usr/bin/env python3
"""Trace a part's outline from a real photo or diagram, so the drawing keeps its real shape and proportions.

The user's rule (after «الولادة»): every object is drawn as close to the real picture as possible. Find a real image of
it, trace the outline here, draw it with CRd() / solid() in the episode's own hand, then add the inner parts and shade.

  python3 trace.py IMG --box X0 Y0 X1 Y1 [--color "#e39a83" --tol 45 | --bg]  [--n 60] [--out part.json] [--grid grid.png]
                       [--fit X Y W H]

  --box     the area of the image the part sits in (image pixels)
  --color   pick the part by its colour (distance in RGB up to --tol); or
  --bg      pick everything that is not the background colour (taken from the box corners)
  --n       how many points to keep along the outline (spaced evenly; 40–80 is enough for one part)
  --fit     scale the points into this box in drawing units (keeps the aspect); without it the points stay in image pixels
  --grid    also write a 2x close-up of the box with a 20 px grid and coordinates, to read the inner parts by eye
            (a knee, a fold, an eye) and place them by hand

Output: {"out": [[x, y], ...], "box": [...], "size": [w, h]}
"""
import argparse, json, sys
import numpy as np, cv2


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("img"); ap.add_argument("--box", nargs=4, type=int)
    ap.add_argument("--color"); ap.add_argument("--tol", type=float, default=45); ap.add_argument("--bg", action="store_true")
    ap.add_argument("--n", type=int, default=60); ap.add_argument("--out"); ap.add_argument("--grid"); ap.add_argument("--fit", nargs=4, type=float)
    a = ap.parse_args()
    im = cv2.imread(a.img, cv2.IMREAD_UNCHANGED)
    if im is None: sys.exit("cannot read " + a.img)
    alpha = im[:, :, 3] if im.ndim == 3 and im.shape[2] == 4 else None
    rgb = cv2.cvtColor(im[:, :, :3], cv2.COLOR_BGR2RGB).astype(np.float32)
    x0, y0, x1, y1 = a.box or (0, 0, im.shape[1], im.shape[0])
    sub = rgb[y0:y1, x0:x1]
    if a.color:
        c = np.array([int(a.color[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
        m = np.linalg.norm(sub - c, axis=2) < a.tol
    else:
        corners = np.array([sub[0, 0], sub[0, -1], sub[-1, 0], sub[-1, -1]]); bg = np.median(corners, axis=0)
        m = np.linalg.norm(sub - bg, axis=2) > a.tol
        if alpha is not None: m &= alpha[y0:y1, x0:x1] > 20
    m = m.astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not cs: sys.exit("nothing found: try another --color / --tol or --bg")
    c = max(cs, key=cv2.contourArea)[:, 0, :].astype(np.float64) + [x0, y0]
    seg = np.r_[0, np.cumsum(np.hypot(*np.diff(np.vstack([c, c[:1]]), axis=0).T))]
    want = np.linspace(0, seg[-1], a.n, endpoint=False)
    cl = np.vstack([c, c[:1]])
    pts = np.c_[np.interp(want, seg, cl[:, 0]), np.interp(want, seg, cl[:, 1])]
    if a.fit:
        X, Y, W, H = a.fit; bx, by = pts.min(0); bw, bh = np.ptp(pts, 0); k = min(W / bw, H / bh)
        pts = (pts - [bx, by]) * k + [X + (W - bw * k) / 2, Y + (H - bh * k) / 2]
    res = {"out": [[round(float(p[0]), 1), round(float(p[1]), 1)] for p in pts], "box": [x0, y0, x1, y1], "size": [im.shape[1], im.shape[0]]}
    s = json.dumps(res)
    if a.out: open(a.out, "w").write(s)
    else: print(s)
    if a.grid:
        g = cv2.resize(im[y0:y1, x0:x1, :3], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
        for gx in range((x0 // 20 + 1) * 20, x1, 20):
            cv2.line(g, ((gx - x0) * 2, 0), ((gx - x0) * 2, g.shape[0]), (200, 200, 200) if gx % 100 else (60, 60, 220), 1)
            if gx % 100 == 0: cv2.putText(g, str(gx), ((gx - x0) * 2 + 2, 14), cv2.FONT_HERSHEY_SIMPLEX, .4, (60, 60, 220), 1)
        for gy in range((y0 // 20 + 1) * 20, y1, 20):
            cv2.line(g, (0, (gy - y0) * 2), (g.shape[1], (gy - y0) * 2), (200, 200, 200) if gy % 100 else (60, 60, 220), 1)
            if gy % 100 == 0: cv2.putText(g, str(gy), (2, (gy - y0) * 2 - 2), cv2.FONT_HERSHEY_SIMPLEX, .4, (60, 60, 220), 1)
        if not a.fit: cv2.polylines(g, [((pts - [x0, y0]) * 2).astype(np.int32)], True, (0, 160, 0), 1)
        cv2.imwrite(a.grid, g)


if __name__ == "__main__":
    main()
