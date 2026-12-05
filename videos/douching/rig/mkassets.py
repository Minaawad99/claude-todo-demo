# traces the Magnific hand drawings into kit hand assets (fill + ink), wrist at the origin, fingers along +x
import numpy as np, potrace, json, math, re
from PIL import Image
from scipy import ndimage as nd
def path(mask, turd=6, dec=0):
    pl = potrace.Bitmap(~mask).trace(turdsize=turd, alphamax=1.0, opticurve=True, opttolerance=0.3)
    f = lambda p: "%d %d" % (round(p.x), round(p.y))
    out = []
    for c in pl:
        s = "M" + f(c.start_point)
        for seg in c.segments:
            s += ("L%s %s" % (f(seg.c), f(seg.end_point))) if seg.is_corner else ("C%s %s %s" % (f(seg.c1), f(seg.c2), f(seg.end_point)))
        out.append(s + "Z")
    return "".join(out)
def asset(src, W, toElbow, cut, k, dil, fix=None, ww=0):
    a = np.asarray(Image.open(src).convert('RGB')).astype(int); r, g, b = a[...,0], a[...,1], a[...,2]
    lum = (r*3 + g*6 + b) / 10; ink = lum < 150
    light = (lum > 225) & (np.abs(r - b) < 30)
    lab, _ = nd.label(~ink & (light | ((r - b) < 40)))
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    sil = nd.binary_opening(nd.binary_fill_holes(~np.isin(lab, list(border))), iterations=1)
    skin = sil & ~ink & ((r - b) > 40); white = sil & ~ink & ~skin
    # keep only the hand side of a line `cut` px behind the wrist (the rest hides under the cuff)
    d = np.array(toElbow, float); d /= np.linalg.norm(d); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
    keep = ((xx - W[0]) * d[0] + (yy - W[1]) * d[1]) < cut
    ink = nd.binary_dilation(ink, iterations=dil) & keep
    o = dict(ww=ww, W=W, a0=round(math.degrees(math.atan2(-d[1], -d[0])), 1), k=k,
             fill=path(sil & keep), white=path(nd.binary_closing(white, iterations=1) & keep, turd=20) if white.sum() > 500 else "", ink=path(ink, turd=4))
    if fix: o["over"] = fix
    return o
R = "/tmp/claude-0/s/274588425213/scratchpad/trace/"
A = {
  "hold": asset(R + "hold.jpg", [470, 495], [263, 285], 40, .155, 2, ww=110, fix=
     # negative test: the window shows the control line only
     '<rect x="363" y="124" width="10.5" height="33" fill="#fbf8f0"/><path d="M364.5 133 H371.5" stroke="#c4473a" stroke-width="3" stroke-linecap="round"/>'),
  "hang": asset(R + "hang.jpg", [158, 535], [21, -180], 30, .225, 1, ww=48),
}
js = "var PHANDS = " + json.dumps(A, separators=(",", ":")) + ";"
open(R + "phands.js", "w").write(js); print(len(js))
