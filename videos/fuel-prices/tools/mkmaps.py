#!/usr/bin/env python3
"""Real maps for «ليه البنزين بيغلى؟»: Natural Earth 1:10m (img/geo/, public domain) -> sketch/maps.js.
Each regional map is an equirectangular box (x scaled by cos(mid-lat)) fitted to W px wide; the globe is orthographic.
Countries are clipped to the box (Sutherland-Hodgman) and simplified (Douglas-Peucker, 0.5 px) so every real cape,
island and bay stays. Usage: python3 tools/mkmaps.py  (run from videos/fuel-prices)."""
import json, math, os

G = "img/geo/"
countries = json.load(open(G + "ne_10m_admin_0_countries.geojson"))["features"]
rivers = json.load(open(G + "ne_10m_rivers_lake_centerlines.geojson"))["features"]
lakes = json.load(open(G + "ne_10m_lakes.geojson"))["features"]


def polys(geom):
    if geom["type"] == "Polygon":
        return [geom["coordinates"]]
    if geom["type"] == "MultiPolygon":
        return geom["coordinates"]
    return []


def lines(geom):
    if geom["type"] == "LineString":
        return [geom["coordinates"]]
    if geom["type"] == "MultiLineString":
        return geom["coordinates"]
    return []


def clip(ring, x0, y0, x1, y1):
    def cut(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            ia, ib = inside(a), inside(b)
            if ib:
                if not ia:
                    out.append(inter(a, b))
                out.append(b)
            elif ia:
                out.append(inter(a, b))
        return out

    def ix(a, b, x):
        t = (x - a[0]) / (b[0] - a[0]); return (x, a[1] + t * (b[1] - a[1]))

    def iy(a, b, y):
        t = (y - a[1]) / (b[1] - a[1]); return (a[0] + t * (b[0] - a[0]), y)

    p = ring
    for ins, inter in ((lambda q: q[0] >= x0, lambda a, b: ix(a, b, x0)), (lambda q: q[0] <= x1, lambda a, b: ix(a, b, x1)),
                       (lambda q: q[1] >= y0, lambda a, b: iy(a, b, y0)), (lambda q: q[1] <= y1, lambda a, b: iy(a, b, y1))):
        if not p:
            break
        p = cut(p, ins, inter)
    return p


def dp(pts, eps):
    if len(pts) > 3 and abs(pts[0][0] - pts[-1][0]) < 1e-9 and abs(pts[0][1] - pts[-1][1]) < 1e-9:
        pts = pts[:-1]  # a closed ring: drop the repeated end point, then split it in two halves
        h = len(pts) // 2
        return dp(pts[:h + 1], eps)[:-1] + dp(pts[h:] + [pts[0]], eps)[:-1]
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); ax, ay = pts[a]; bx, by = pts[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for i in range(a + 1, b):
            d = abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / L
            if d > best:
                best, bi = d, i
        if best > eps:
            keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def dstr(pts, closed=True):
    return "M" + "L".join("%.1f %.1f" % (x, y) for x, y in pts) + ("Z" if closed else "")


def region(name, lon0, lon1, lat0, lat1, W, extra_rivers=()):
    k = math.cos(math.radians((lat0 + lat1) / 2)); sx = W / ((lon1 - lon0) * k); H = (lat1 - lat0) * sx
    P = lambda lo, la: ((lo - lon0) * k * sx, (lat1 - la) * sx)
    out = {"w": round(W), "h": round(H), "lon0": lon0, "lat1": lat1, "kx": k * sx, "ky": sx, "c": {}, "riv": [], "lak": []}
    for f in countries:
        a3 = f["properties"]["ADM0_A3"]; ds = []
        for poly in polys(f["geometry"]):
            for ri, ring in enumerate(poly[:1]):
                xs = [q[0] for q in ring]; ys = [q[1] for q in ring]
                if max(xs) < lon0 - 1 or min(xs) > lon1 + 1 or max(ys) < lat0 - 1 or min(ys) > lat1 + 1:
                    continue
                pr = [P(*q[:2]) for q in ring]
                c = clip(pr, -4, -4, W + 4, H + 4)
                c = dp(c, .5) if len(c) > 3 else c
                if len(c) > 2:
                    ds.append(dstr(c))
        if ds:
            out["c"][a3] = "".join(ds)
    for f in rivers:
        sr = f["properties"].get("scalerank", 9); nm = f["properties"].get("name") or ""
        if sr > 6 and nm not in extra_rivers:
            continue
        for ln in lines(f["geometry"]):
            pr = [P(*q[:2]) for q in ln if lon0 <= q[0] <= lon1 and lat0 <= q[1] <= lat1]
            if len(pr) > 1:
                out["riv"].append(dstr(dp(pr, .5), False))
    for f in lakes:
        for poly in polys(f["geometry"]):
            ring = poly[0]; xs = [q[0] for q in ring]; ys = [q[1] for q in ring]
            if max(xs) < lon0 or min(xs) > lon1 or max(ys) < lat0 or min(ys) > lat1:
                continue
            c = clip([P(*q[:2]) for q in ring], -4, -4, W + 4, H + 4)
            if len(c) > 2:
                out["lak"].append(dstr(dp(c, .5)))
    print(name, out["w"], out["h"], len(out["c"]), "countries", len(out["riv"]), "rivers")
    return out


def globe(name, lon_c, lat_c, R):
    l0, p0 = math.radians(lon_c), math.radians(lat_c)
    out = {"r": R, "lon": lon_c, "lat": lat_c, "c": {}}
    for f in countries:
        a3 = f["properties"]["ADM0_A3"]; ds = []
        for poly in polys(f["geometry"]):
            ring = poly[0]; pts = []; vis = 0
            for lo, la in (q[:2] for q in ring):
                l, p = math.radians(lo), math.radians(la)
                cc = math.sin(p0) * math.sin(p) + math.cos(p0) * math.cos(p) * math.cos(l - l0)
                x = math.cos(p) * math.sin(l - l0); y = math.cos(p0) * math.sin(p) - math.sin(p0) * math.cos(p) * math.cos(l - l0)
                if cc < 0:  # behind: push to the rim
                    n = math.hypot(x, y) or 1; x, y = x / n, y / n
                else:
                    vis += 1
                pts.append((x * R, -y * R))
            if vis < 3:
                continue
            pts = dp(pts, .6)
            if len(pts) > 2:
                ds.append(dstr(pts))
        if ds:
            out["c"][a3] = "".join(ds)
    print(name, len(out["c"]), "countries")
    return out


M = {
    "hormuz": region("hormuz", 53.6, 60.4, 23.2, 28.2, 640),
    "gulf": region("gulf", 46.5, 59.0, 22.0, 31.0, 640),
    "russia": region("russia", 26.0, 58.0, 43.0, 62.5, 640),
    "egypt": region("egypt", 24.0, 37.5, 21.0, 32.6, 640, extra_rivers=("Nile",)),
    "globe": globe("globe", 45, 25, 250),
}
os.makedirs("sketch", exist_ok=True)
with open("sketch/maps.js", "w") as fh:
    fh.write("/* generated by tools/mkmaps.py from Natural Earth 1:10m (public domain); do not edit */\nvar FPMAPS = " + json.dumps(M, separators=(",", ":")) + ";\n")
print(os.path.getsize("sketch/maps.js") // 1024, "KB")
