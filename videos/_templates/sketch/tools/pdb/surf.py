"""Draws a real protein or virus from its atoms, as the ink-and-tone layers of our style.
A space-filling surface is rendered from the Protein Data Bank coordinates, lit from the top left, cut into tone bands and traced
to smooth paths. Structures: https://www.ebi.ac.uk/pdbe/entry-files/download/<id>.cif. Used by videos/covid-variant/sketch/mol.py;
the drawing side is CV.mol() / CV.virion() in videos/covid-variant/sketch/virus.js."""
import math
import numpy as np, cv2, cif
def rot(ax, a):
    a = math.radians(a); c, s = math.cos(a), math.sin(a)
    return np.array({"x": [[1,0,0],[0,c,-s],[0,s,c]], "y": [[c,0,s],[0,1,0],[-s,0,c]], "z": [[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def path(mask, eps, amin, k=1.0):
    cs, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); d = ""
    for c in cs:
        if cv2.contourArea(c) < amin: continue
        q = c[:, 0, :].astype(np.float32); n = len(q); w = 5
        if n > 12: q = sum(np.roll(q, j, 0) for j in range(-2, 3)) / w
        p = cv2.approxPolyDP(q.reshape(-1, 1, 2), eps, True)[:, 0, :] * k
        if len(p) < 3: continue
        m = (p + np.roll(p, -1, 0)) / 2                       # quadratic through the midpoints: smooth, no corners
        d += "M%g %g" % (round(float(m[-1][0]), 1), round(float(m[-1][1]), 1)) + "".join("Q%g %g %g %g" % tuple(round(float(v), 1) for v in (*a, *b)) for a, b in zip(p, m)) + "Z"
    return d
def view(X, R, D, M, px, eps=.7, bands=(.30, .44, .60, .80, .91), amin=10, ink=5.0, sm=1.6):
    """X atoms (n,3), R radius (one, or one per atom), D domain id, M rotation; px pixels per angstrom. y axis is up in, down out."""
    RR = np.broadcast_to(np.asarray(R, float), (len(X),)); R = float(RR.max()); P = X @ M.T; P[:, 1] *= -1; lo = P[:, :2].min(0) - R - 3; hi = P[:, :2].max(0) + R + 3
    W, H = (np.ceil((hi - lo) * px)).astype(int); Z = np.full((H, W), -1e9, np.float32); I = np.full((H, W), -1, np.int16)
    st = {}
    for q in sorted(set(RR.tolist())):
        r = int(math.ceil(q * px)); yy, xx = np.mgrid[-r:r + 1, -r:r + 1]; hh = q * q - (xx * xx + yy * yy) / px / px; st[q] = (r, hh > 0, np.sqrt(np.maximum(hh, 0)))
    for (x, y, z), d, q in zip(P, D, RR.tolist()):
        r, ok, hh = st[q]
        cx, cy = int(round((x - lo[0]) * px)), int(round((y - lo[1]) * px)); x0, x1, y0, y1 = cx - r, cx + r + 1, cy - r, cy + r + 1
        a0, b0 = max(0, -x0), max(0, -y0); a1, b1 = 2 * r + 1 - max(0, x1 - W), 2 * r + 1 - max(0, y1 - H)
        zz = np.where(ok, hh + z, -1e9)[b0:b1, a0:a1]; s = (slice(max(0, y0), min(H, y1)), slice(max(0, x0), min(W, x1))); m = zz > Z[s]
        Z[s] = np.where(m, zz, Z[s]); I[s] = np.where(m, d, I[s])
    F = I >= 0; zf = np.where(F, Z, Z[F].min() - 6).astype(np.float32); zs = cv2.GaussianBlur(zf, (0, 0), sm * px / 2)
    gx, gy = cv2.Sobel(zs, cv2.CV_32F, 1, 0, scale=px / 8), cv2.Sobel(zs, cv2.CV_32F, 0, 1, scale=px / 8)
    N = np.dstack([-gx, -gy, np.ones_like(gx)]); N /= np.linalg.norm(N, axis=2, keepdims=True)
    L = np.array([-.52, -.58, .63]); lam = np.clip(N @ L, 0, 1); ao = np.clip((zs - cv2.GaussianBlur(zf, (0, 0), 9 * px)) / 22 + .5, 0, 1)
    dep = (zs - zs[F].min()) / (np.ptp(zs[F]) + 1e-6); S = cv2.GaussianBlur((.62 * lam + .26 * ao + .12 * dep).astype(np.float32), (0, 0), .55 * px); q = np.quantile(S[F], [.02, .98]); S = np.clip((S - q[0]) / (q[1] - q[0]), 0, 1)
    out = {"w": int(W), "h": int(H), "o": path(F, eps, amin * 4), "dom": {}, "t": []}
    for d in sorted(set(I[F].tolist())): out["dom"][str(d)] = path(cv2.medianBlur((I == d).astype(np.uint8), 5), eps, amin)
    for b in bands: out["t"].append([b, path(F & ((S < b) if b < .7 else (S > b)), eps, amin)])
    e = np.zeros_like(F); k = np.ones((3, 3), np.uint8); jump = cv2.morphologyEx(np.where(F, Z, Z[F].min() - 30).astype(np.float32), cv2.MORPH_GRADIENT, k); e = (jump > ink) & cv2.erode(F.astype(np.uint8), k, iterations=2).astype(bool)
    out["ink"] = path(cv2.dilate(e.astype(np.uint8), np.ones((2, 2), np.uint8)), eps * .7, amin * .8)
    prj = lambda v: [round(float(c), 1) for c in (((v @ M.T) * [1, -1, 1])[:2] - lo) * px]
    out["z"] = lambda v: float((v @ M.T)[2] - Z[min(H - 1, max(0, int(prj(v)[1]))), min(W - 1, max(0, int(prj(v)[0])))])   # how deep a point lies under the surface
    return out, prj
def frame(C, low):
    """C: one point per residue averaged over the three chains, low: the same for the membrane end. Returns centre and axes, tip up."""
    c = C.mean(0); u = np.linalg.svd(C - c)[2][0]
    if (low - c) @ u > 0: u = -u
    t = np.array([0, 0, 1.]) if abs(u[2]) < .8 else np.array([1., 0, 0]); e = np.cross(u, t); e /= np.linalg.norm(e); return c, np.vstack([e, u, np.cross(e, u)])
def basis(u):
    t = np.array([0, 0, 1.]) if abs(u[2]) < .8 else np.array([1., 0, 0]); e = np.cross(u, t); e /= np.linalg.norm(e); return np.vstack([e, u, np.cross(e, u)]).T
def sphere(n, rng=None, jit=0):
    g = math.pi * (3 - math.sqrt(5)); i = np.arange(n); y = 1 - 2 * (i + .5) / n; r = np.sqrt(1 - y * y); v = np.c_[r * np.cos(g * i), y, r * np.sin(g * i)]
    if rng is not None: v = v + rng.normal(0, jit, v.shape)
    return v / np.linalg.norm(v, axis=1, keepdims=True)
