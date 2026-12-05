# trace a flat-colour drawing of a person into stacked colour layers, split into moving parts (head, arms)
import sys, json, numpy as np, potrace
from PIL import Image, ImageDraw
from scipy import ndimage as nd
src, out, cfg = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
im = Image.open(src).convert('RGB'); W, H = im.size; a = np.asarray(im).astype(int)
def poly(pts):
    img = Image.new('L', (W, H), 0); ImageDraw.Draw(img).polygon([tuple(p) for p in pts], fill=1); return np.asarray(img).astype(bool)
bgc = np.median(np.concatenate([a[:20, :20].reshape(-1, 3), a[:20, -20:].reshape(-1, 3)]), 0)
dist = np.abs(a - bgc).sum(2)
near = dist < cfg.get("bgtol", 18)   # the background: the near-paper pixels joined to the image border
bl, _ = nd.label(near); edge = set(np.unique(np.concatenate([bl[0], bl[-1], bl[:, 0], bl[:, -1]]))) - {0}
bs = nd.sum(near, bl, range(1, bl.max() + 1)); big = set((1 + np.where(bs > cfg.get("gapBg", 5000))[0]).tolist())   # big enclosed gaps (between the legs) are background too
sil = ~np.isin(bl, list(edge | big)); sil = nd.binary_opening(sil, iterations=2)
lab, n = nd.label(sil); sizes = nd.sum(sil, lab, range(1, n + 1)); sil = np.isin(lab, 1 + np.where(sizes > 2000)[0])
if cfg.get("floorY"): sil[cfg["floorY"]:] &= dist[cfg["floorY"]:] > cfg.get("floortol", 90)
# colours: k-means on the figure's pixels
from scipy.cluster.vq import kmeans2
np.random.seed(1); px = a[sil].astype(float); K = cfg.get("k", 10)
pal, lab1 = kmeans2(px[::7], K, minit="++", seed=1)
keep = []
for c in pal:
    if all(np.abs(c - k).sum() > cfg.get("merge", 30) for k in keep): keep.append(c)
pal = np.array(keep)
d2 = ((a[..., None, :] - pal[None, None]) ** 2).sum(-1); L = d2.argmin(-1); pal = pal.clip(0, 255).astype(int)
# majority filter to clean speckles
def mode3(L, k):
    best = None; cnt = None
    for c in range(k):
        m = nd.uniform_filter((L == c).astype(float), 5)
        if best is None: best = np.zeros_like(L); cnt = m
        else: upd = m > cnt; best[upd] = c; cnt = np.maximum(cnt, m)
    return best
L = mode3(L, len(pal)); L[~sil] = -1
lum = pal.sum(1); light = int(np.argmax(lum)); edge = sil & ~nd.binary_erosion(sil, iterations=4)
bad = edge & (L == light); src_ok = sil & ~bad & (L != light)
_, (jy, jx) = nd.distance_transform_edt(~src_ok, return_indices=True); L[bad] = L[jy[bad], jx[bad]]
for e in cfg.get("erase", []):   # take a prop out of the drawing (it is redrawn by hand): its light pixels take the nearest other colour
    em = poly(e) & sil & (pal[L].sum(-1) > 600) if L.min() >= -1 else None
    okp = sil & ~em
    _, (ey, ex) = nd.distance_transform_edt(~okp, return_indices=True); L[em] = L[ey[em], ex[em]]
lightc = np.where(pal.sum(1) > 500)[0]   # stray light specks (gaps in the source drawing) take the nearest colour
lm = np.isin(L, lightc) & sil; ll, ln = nd.label(lm); ls = nd.sum(lm, ll, range(1, ln + 1))
speck = np.isin(ll, 1 + np.where(ls < cfg.get("speck", 400))[0]); okp = sil & ~lm
_, (sy, sx) = nd.distance_transform_edt(~okp, return_indices=True); L[speck] = L[sy[speck], sx[speck]]
bad = np.zeros_like(sil)   # small islands of any colour (edge noise of the low-res source) take the colour around them
for c in range(len(pal)):
    cm = L == c; cl, cn = nd.label(cm)
    if cn: cs = nd.sum(cm, cl, range(1, cn + 1)); bad |= np.isin(cl, 1 + np.where(cs < cfg.get("island", 80))[0])
okp = sil & ~bad; _, (by, bx) = nd.distance_transform_edt(~okp, return_indices=True); L[bad & sil] = L[by[bad & sil], bx[bad & sil]]
area = [(L == c).sum() for c in range(len(pal))]; order = [c for c in np.argsort(area)[::-1] if area[c] > 30]
def ptrace(mask, turd=8):
    pl = potrace.Bitmap(~mask).trace(turdsize=turd, alphamax=1.0, opticurve=True, opttolerance=0.4)
    f = lambda p: "%d %d" % (round(p.x), round(p.y)); s = ""
    for c in pl:
        s += "M" + f(c.start_point)
        for g in c.segments: s += ("L%s %s" % (f(g.c), f(g.end_point))) if g.is_corner else ("C%s %s %s" % (f(g.c1), f(g.c2), f(g.end_point)))
        s += "Z"
    return s
def layers(Lp, core=None):
    res = []
    for i, c in enumerate(order):
        m = np.isin(Lp, order[i:])
        if core is not None: m = (m & core) | (~core & (Lp == c))   # outside the core (the overlap band): one colour per pixel, no stacking          # stacked: each colour also paints under the colours drawn after it
        if m.sum() < 30: continue
        res.append(["#%02x%02x%02x" % tuple(pal[c]), ptrace(m)])
    return res
parts = {}; base = L.copy(); allpart = np.zeros_like(sil)
for name, p in cfg["parts"].items():
    core = poly(p["poly"]) & sil
    if p.get("lightOnly"):   # in this zone the part takes only the light prop (and its edge), not what lies around it
        z = poly(p["lightOnly"]); PL = pal[np.maximum(L, 0)]; lt = nd.binary_dilation(z & sil & (PL.sum(-1) > 600), iterations=2) & ((PL[..., 0] - PL[..., 2]) < 60)
        core = (core & ~z) | (z & lt & sil)
    allpart |= core; m = nd.binary_dilation(core, iterations=3) & sil
    if p.get("lightOnly"): m &= core | ~poly(p["lightOnly"])
    Lp = np.where(m, L, -1); parts[name] = dict(pivot=p["pivot"], layers=layers(Lp, nd.binary_erosion(core, iterations=1)), z=p.get("z", 1))
# under each part: fill a margin with the nearest colour of the rest of the figure, so small turns leave no hole
rest = sil & ~allpart
_, (iy, ix) = nd.distance_transform_edt(~rest, return_indices=True)
margin = allpart & nd.binary_dilation(rest, iterations=cfg.get("margin", 16))
base[allpart] = -1; base[margin] = L[iy[margin], ix[margin]]
for name, p in cfg["parts"].items():
    if p.get("fill") == "all":
        reg = poly(p["poly"]) & sil; ok = rest.copy()
        sk = poly(p["skipIn"]) if p.get("skipIn") else np.ones_like(sil)
        for c in p.get("skip", []): ok &= ~(sk & (np.abs(pal[L] - np.array(c)).sum(-1) <= 60))
        _, (ky, kx) = nd.distance_transform_edt(~ok, return_indices=True); base[reg] = L[ky[reg], kx[reg]]; reg2 = reg & ~(poly(p["skipIn"]) if p.get("skipIn") else np.zeros_like(sil)); base[reg2] = L[iy[reg2], ix[reg2]]
        if p.get("fillAt"): fa = p["fillAt"]; base[reg & ~reg2] = L[fa[1], fa[0]]; margin &= ~reg

for name, p in cfg["parts"].items():   # under a thin prop: fill each row from its nearest neighbours left and right (keeps a neckline's curve)
    if p.get("lightOnly"):
        z = poly(p["lightOnly"]) & allpart; z[p.get("rowFillBelow", 358):] = False
        for y in np.unique(np.nonzero(z)[0]):
            row = np.nonzero(z[y])[0]; okx = np.nonzero(rest[y])[0]
            if len(okx) == 0: continue
            for x in row:
                k = np.searchsorted(okx, x); cands = [okx[i] for i in (k - 1, k) if 0 <= i < len(okx)]
                base[y, x] = L[y, min(cands, key=lambda c: abs(c - x))]
parts["base"] = dict(pivot=[0, 0], layers=layers(base), z=0)
json.dump(dict(w=W, h=H, feet=int(np.nonzero(sil.any(1))[0].max()), motion=cfg.get("motion", {}), over=cfg.get("over", {}), parts=parts, eyes=cfg.get("eyes"), skin="#%02x%02x%02x" % tuple(pal[L[cfg["skinAt"][1], cfg["skinAt"][0]]])), open(out, "w"))
print("colours", ["#%02x%02x%02x" % tuple(pal[c]) for c in order], {k: len(v["layers"]) for k, v in parts.items()}, sum(len(d) for v in parts.values() for _, d in v["layers"]))
