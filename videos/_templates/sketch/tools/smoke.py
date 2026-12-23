"""Billowing smoke for any scene, after photos of real plumes: python3 smoke.py OUTDIR [KINDS] [--n 5]   (numpy, Pillow; a few seconds)
A puff is a soft cloud of density: billow noise (rounded swells with creases between them) bent by a second noise so that it curls, lit from the
top left, dark in the creases, breaking into thin wisps at the rim. Writes OUTDIR/<kind><v>.webp: v 0..n-1 lie flat (a bank, a lid), n..2n-1 are
round (a plume, an exhaust). Each picture is 320 units wide around the middle of the puff: <image x=-160 y=-160 width=320 height=320> under
scale(r / 100) gives a puff of about r. For a new colour add a ramp (dark, mid, light)."""
import sys, os
import numpy as np
from PIL import Image
RAMP = {"D": ("#070606", "#2b2725", "#8b8178"), "N": ("#1b1418", "#57473f", "#c0a277"), "B": ("#4a3420", "#9a7a50", "#e6cd9b"),
        "L": ("#8f7143", "#d0b47e", "#fdf4d8"), "W": ("#83919c", "#d3dbe0", "#ffffff"), "Y": ("#4a3b16", "#a38b42", "#efdc97")}
a = sys.argv[1:]; n = int(a[a.index("--n") + 1]) if "--n" in a else 5; out = a[0]; kinds = a[1] if len(a) > 1 and a[1][0] != "-" else "".join(RAMP); os.makedirs(out, exist_ok=True)
S = 512; FY, FX = np.fft.fftfreq(S)[:, None], np.fft.rfftfreq(S)[None]; F2 = FX ** 2 + FY ** 2; Y, X = np.mgrid[0:S, 0:S].astype(float)
def G(z, sg): return np.fft.irfft2(np.fft.rfft2(z) * np.exp(-2 * (np.pi * sg) ** 2 * F2), z.shape)
def g(rng, sg): q = G(rng.standard_normal((S, S)), sg); return q / q.std()
def at(z, y, x):   # sample z at (y, x), smooth, wrapping
    y0, x0 = np.floor(y).astype(int), np.floor(x).astype(int); fy, fx = y - y0, x - x0; p = lambda i, j: z[(y0 + i) % S, (x0 + j) % S]
    return (p(0, 0) * (1 - fx) + p(0, 1) * fx) * (1 - fy) + (p(1, 0) * (1 - fx) + p(1, 1) * fx) * fy
st = lambda a0, b0, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a0) / (b0 - a0), 0, 1))
def puff(seed, flat):
    rng = np.random.default_rng(seed); rx, ry = (205, 92) if flat else (150, 146)
    wx, wy = 9 * g(rng, 40) + 3.4 * g(rng, 13) + 1. * g(rng, 5), 9 * g(rng, 40) + 3.4 * g(rng, 13) + 1. * g(rng, 5); u, v = X + wx, Y + wy
    b = sum(w * np.minimum(np.abs(at(g(rng, sg), v, u)), 2) for sg, w in ((34, 1.), (19, .7), (10.5, .42), (6, .22), (3.4, .1)))   # swells and creases
    d = np.hypot((X - S / 2 + wx * 1.5) / rx, (Y - S / 2 + wy * 1.5) / ry); h = 1.9 * (1 - d) + .3 * (b - b.mean()) / b.std()
    al = st(.05, 1.05, h) ** .85 * st(1.42, 1.05, np.hypot((X - S / 2) / (S * .5), (Y - S / 2) / (S * .5)) + .42)
    z = 11 * G(b, 2.6) + 62 * np.sqrt(np.clip(1.15 - d, 0, 1.2)); gy, gx = np.gradient(z); nz = 1 / np.sqrt(1 + gx * gx + gy * gy); lam = (gx * .52 + gy * .62 + .58) * nz
    bn = G(b, 1.6); cr = bn - G(bn, 11); wide = bn - G(bn, 30)
    s = .1 + .66 * np.clip(lam, 0, 1.1) + .3 * np.clip(cr, -.9, .4) + .16 * np.clip(wide, -1, 1) - .14 * (Y - S / 2) / ry
    s = np.clip(s, 0, 1); q = s * 6; s = .7 * s + .3 * (np.floor(q) + st(.25, .75, q - np.floor(q))) / 6
    return s, al
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
for v in range(2 * n):
    s, al = puff(40 + v, v < n)
    for k in kinds:
        d, m, l = map(hx, RAMP[k]); t = s[..., None]; c = np.where(t < .5, d + (m - d) * t * 2, m + (l - m) * (t - .5) * 2)
        Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype(np.uint8), "RGBA").save(f"{out}/{k}{v}.webp", quality=80, method=4)
print(len(kinds) * 2 * n, "puffs in", out)
