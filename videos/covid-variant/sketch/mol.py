"""Bakes every virus, spike, lock and antibody of the episode from real structures: python -I mol.py PDBDIR OUT.js
6VYB spike with one tip up · 6M17 the whole ACE2 lock with its anchor · 7DF4 spike gripping the lock · 1IGT antibody · 5I08 HKU1,
5SZS NL63, 6U7H 229E, 6OHW OC43 (the four old coronaviruses) · 4RHV rhinovirus (the common cold) · 1RUZ flu's spike."""
import sys, os, json, math, re
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, "../../_templates/sketch/tools/pdb"))
import numpy as np, cif, surf
from surf import view, rot, frame, basis, sphere
PDB, OUT = sys.argv[1:3]; res = {}; I3 = np.eye(3)
def get(p, want=lambda a: a[4] != "HOH"): A = [a for a in cif.atoms(f"{PDB}/{p}.cif") if want(a)]; return A, np.array([a[5:8] for a in A])
def put(n, v): v.pop("z", None); res[n] = v; print(f"{n:10s} {v['w']}x{v['h']} {len(json.dumps(v)) // 1000} kB")
def trimer(A, X, groups):
    d = [{} for _ in groups]
    for a, x in zip(A, X):
        if a[3] == "CA":
            for q, g in zip(d, groups):
                if a[1] in g: q[a[2]] = x
    R = sorted(set(d[0]) & set(d[1]) & set(d[2])); C = np.array([(d[0][r] + d[1][r] + d[2][r]) / 3 for r in R]); k = max(6, len(R) // 14); return frame(C, C[-k:].mean(0))
DOM = lambda r: 0 if 319 <= r <= 541 else 1 if r <= 318 else 2      # 0 the tip that grips, 1 the side lobe, 2 the body; 3 the sugars
# ── the spike close up: tips up (the changes) and tips down (coming at a cell)
A, X = get("6vyb"); c, B = trimer(A, X, "ABC"); X = (X - c) @ B.T; D = [3 if a[0] == "HETATM" else DOM(a[2]) for a in A]
PICK = [642, 644, 675, 839, 958, 339, 371, 408, 417, 440, 452, 456, 478, 484, 493, 498, 501, 505, 19, 142, 157, 211, 245, 572, 554, 614, 705, 764, 796, 954, 969, 157, 183, 213, 264, 346, 445, 460, 477, 486]
M = rot("x", 14) @ rot("y", 35); v, prj = view(X, 2.6, D, M, 4.0, eps=.8, amin=14); m = []
for r in PICK:
    q = [(v["z"](x), prj(x)[:2]) for a, x in zip(A, X) if a[2] == r and a[3] == "CA"]
    if q and max(q)[0] > -9: m.append([r] + max(q)[1])
seen = []; [seen.append(p) for p in m if all(math.hypot(p[1] - q[1], p[2] - q[2]) > 26 for q in seen)]; v["m"] = seen[:24]; print("changes that face us:", len(seen)); put("spike", v)
v, prj = view(X, 2.6, D, rot("z", 180) @ M, 4.0, eps=.8, amin=14); v["b"] = prj(np.array([0, X[:, 1].min(), 0]))[:2]; put("spikeDn", v)
# ── the lock: both ACE2 chains with their anchors in the membrane, and where the tip sits on it
A, X = get("6m17", lambda a: a[4] != "HOH" and a[1] in "BDEF"); ch = np.array([a[1] for a in A]); num = np.array([a[2] for a in A])
ax = X[np.isin(ch, ["B", "D"]) & (num > 740)].mean(0); up = X[np.isin(ch, ["B", "D"]) & (num < 600)].mean(0) - ax; up /= np.linalg.norm(up); s = X[ch == "D"].mean(0) - X[ch == "B"].mean(0); s -= (s @ up) * up; s /= np.linalg.norm(s)
X = (X - ax) @ np.vstack([s, up, np.cross(s, up)]).T; M = rot("x", 8) @ rot("y", -18); a = np.isin(ch, ["B", "D"]); D = np.where(num[a] < 616, 0, np.where(num[a] < 738, 1, 2)).tolist()
v, prj = view(X[a], 2.8, D, M, 3.0, eps=.8, amin=12); v["b"] = prj(np.zeros(3))[:2]; put("ace", v)
for n, cc in (("tipL", "E"), ("tipR", "F")):
    k = ch == cc; w, pj = view(X[k], 2.8, [0] * int(k.sum()), M, 3.0, eps=.8, amin=12); p0 = X[k].mean(0); w["d"] = [round(q - r, 1) for q, r in zip(prj(p0)[:2], pj(p0)[:2])]; put(n, w)
# ── the spike really gripping the lock (7DF4), lock below
A, X = get("7df4"); ch = np.array([a[1] for a in A]); num = np.array([a[2] for a in A]); S = [(a, x) for a, x in zip(A, X) if a[1] in "BCD"]; c, B = trimer([q[0] for q in S], np.array([q[1] for q in S]), "BCD"); X = (X - c) @ B.T
L = X[ch == "A"].mean(0); X = X @ rot("y", math.degrees(math.atan2(L[2], L[0]))).T; M = rot("x", -6) @ rot("z", 180); D = [3 if a[0] == "HETATM" else DOM(a[2]) for a in A]
for n, k in (("gripS", np.isin(ch, ["B", "C", "D"])), ("gripL", ch == "A")):
    w, pj = view(X[k], 2.8, [d for d, q in zip(D, k) if q] if n == "gripS" else [0] * int(k.sum()), M, 3.0, eps=.8, amin=12); p0 = X[k].mean(0); w["d"] = [round(float(q), 1) for q in np.array(((p0 @ M.T) * [1, -1, 1])[:2]) * 3 - pj(p0)[:2]]; w["b"] = pj(np.array([0, X[np.isin(ch, ["B", "C", "D"]), 1].min(), 0]))[:2]; put(n, w)
# ── the antibody, standing on its stem
A, X = get("1igt", lambda a: a[0] == "ATOM"); ch = np.array([a[1] for a in A]); num = np.array([a[2] for a in A]); fc = np.isin(ch, ["B", "D"]) & (num > 240); f1, f2 = X[np.isin(ch, ["A", "B"]) & ~fc].mean(0), X[np.isin(ch, ["C", "D"]) & ~fc].mean(0)
u = (f1 + f2) / 2 - X[fc].mean(0); u /= np.linalg.norm(u); s = f2 - f1; s -= (s @ u) * u; s /= np.linalg.norm(s); X = (X - X[fc].mean(0)) @ np.vstack([s, u, np.cross(s, u)]).T
D = [0 if a[1] in "AC" else 1 for a in A]; v, prj = view(X, 2.8, D, I3, 2.0, eps=.8, amin=12, bands=(.34, .55, .80, .92)); v["b"] = prj(np.array([0, X[fc][:, 1].min(), 0]))[:2]; put("ab", v)
v, prj = view(X[::4], 4.2, D[::4], I3, .7, eps=.6, amin=4, ink=9, bands=(.36, .8)); v["b"] = prj(np.zeros(3))[:2]; put("abS", v)
# ── whole viruses
def bake(name, XX, DD, RM, n, tip0, px, r=5.2, seed=7, whole=False, lean=.17, jit=.06, bump=17, nb=7000, extra=None, **kw):
    rng = np.random.default_rng(seed); T = rot("z", 17) @ rot("x", 23); sp = []; P, Q = [], []
    for v in sphere(n, rng, jit) @ T.T:
        if v[2] < -.42: continue
        l = v + rng.normal(0, lean, 3); l /= np.linalg.norm(l); W = (XX + [0, tip0, 0]) @ rot("y", rng.uniform(0, 360)).T @ basis(l).T
        if whole: P.append(W + v * RM); Q.append(DD); continue
        o, prj = view(W, r, DD, I3, px, eps=.8, amin=9, ink=10, sm=2.4, bands=(.32, .52, .82)); o.pop("z"); o.update(b=prj(np.zeros(3))[:2], p=[round(float(q), 1) for q in v * (RM - 6) * px], n=[round(float(q), 3) for q in v]); sp.append(o)
    S = sphere(nb); S = S[S[:, 2] > -.06] * RM + rng.normal(0, 3, (int((S[:, 2] > -.06).sum()), 3)); b = rng.random(len(S)) < (.14 if whole else .24); ball = S * ((RM - (26 if whole else bump)) / RM)
    if whole:
        if extra is not None:
            for v in sphere(70, rng, .05) @ T.T:
                if v[2] > -.42: P.append(extra @ rot("y", rng.uniform(0, 360)).T @ basis(v).T + v * RM); Q.append(np.full(len(extra), 6))
        P = np.vstack(P + [ball, S[b] * ((RM - 10) / RM)]); Q = np.r_[np.concatenate(Q), np.full(len(ball), 4), np.full(int(b.sum()), 5)].tolist(); RR = np.where(np.isin(Q, [4]), 26., np.where(np.isin(Q, [5]), 17., max(r, 7.5))); o, prj = view(P, RR, Q, I3, px, **dict(dict(eps=.6, amin=9, ink=70, sm=6, bands=(.30, .52, .84)), **kw)); o["c"] = prj(np.zeros(3))[:2]; put(name, o); return
    o, prj = view(np.vstack([ball, S[b]]), bump, [0] * len(ball) + [1] * int(b.sum()), I3, px, eps=1.0, amin=24, ink=12, sm=3.0, bands=(.28, .50, .80, .93)); o.pop("z"); o["c"] = prj(np.zeros(3))[:2]; sp.sort(key=lambda q: q["n"][2]); res[name] = {"sp": sp, "mem": o}
    print(f"{name:10s} {len(sp)} spikes {len(json.dumps(res[name])) // 1000} kB")
th = np.linspace(0, 6 * math.pi, 40); STALK = np.c_[7 * np.cos(th), np.linspace(-78, 6, 40), 7 * np.sin(th)]
def ca(p, g, dom, stalk=True, step=1):
    A, X = get(p, lambda a: a[3] == "CA" or (a[0] == "HETATM" and a[4] != "HOH")); c, B = trimer(A, X, g); X = (X - c) @ B.T; X[:, 1] -= X[:, 1].min(); X = X[::step]; D = np.array([dom(a) for a in A])[::step]
    return (np.vstack([STALK, X]), np.r_[np.full(40, 2), D]) if stalk else (X, D)
cov = lambda lo, hi: lambda a: 3 if a[0] == "HETATM" else 0 if lo <= a[2] <= hi else 1 if a[2] < lo else 2
XX, DD = ca("6vyb", "ABC", cov(319, 541)); bake("cov2", XX, DD, 455, 40, 78, 1.0); bake("cov2S", XX, DD, 455, 40, 78, .30, whole=True)
A, HE = get("5n11", lambda a: a[3] == "CA" and a[1] in "AB"); HE -= HE.mean(0); u = np.linalg.svd(HE)[2]; HE = HE @ np.vstack([u[0], u[1], u[2]]).T; HE[:, 1] -= HE[:, 1].min() - 6; HE = HE[::2]; print("short spike", np.ptp(HE, 0).round())
for n, p, lo, hi, sd, k in (("nl63", "5szs", 480, 620, 3, 38), ("e229", "6u7h", 293, 435, 5, 36), ("oc43", "6ohw", 330, 620, 9, 40), ("hku1", "5i08", 310, 610, 12, 38)): XX, DD = ca(p, "ABC", cov(lo, hi)); bake(n, XX, DD, 430, k, 78, .34, seed=sd, whole=True, extra=HE if n in ("oc43", "hku1") else None)
XX, DD = ca("1ruz", [["H", "I"], ["J", "K"], ["L", "M"]], lambda a: 3 if a[0] == "HETATM" else 1 if a[2] > 500 else 0, stalk=False, step=2); bake("flu", XX, DD, 420, 250, 4, .40, r=6.5, whole=True, lean=.05, jit=.03)
# rhinovirus: the 60 copies that make the shell
A, X = get("4rhv", lambda a: a[3] == "CA"); D = [int(a[1]) - 1 for a in A]; t = open(f"{PDB}/4rhv.cif").read(); W = []
t = t[t.rindex("_pdbx_struct_oper_list.id "):]; K = re.findall(r"^_pdbx_struct_oper_list\.(\S+)", t[:3000], re.M); C = [K.index(f"matrix[{r}][{c}]") if c < 4 else K.index(f"vector[{r}]") for r in (1, 2, 3) for c in (1, 2, 3, 4)]
import shlex
tok = shlex.split(t[t.index("\n", t.rindex("_pdbx_struct_oper_list.")):].split("\n#")[0])
for q in range(0, len(tok), len(K)):
    o = tok[q:q + len(K)]
    if o[0].isdigit(): W.append(np.array([o[c] for c in C], float).reshape(3, 4))
ident = [np.c_[np.eye(3), np.zeros(3)]]; W = (ident if len(W) == 59 else []) + W; print("rhinovirus copies", len(W)); P = np.vstack([X @ w[:, :3].T + w[:, 3] for w in W]); P -= P.mean(0); T = rot("x", 14) @ rot("y", 20); P = P @ T.T; k = P[:, 2] > -10
v, prj = view(P[k], 5.0, (D * len(W) if False else np.tile(D, len(W))[k].tolist()), I3, 1.0, eps=.8, amin=10, ink=9, sm=2.4, bands=(.30, .50, .80, .92)); v["c"] = prj(np.zeros(3))[:2]; put("rhino", v)
s = "/* Real shapes from the Protein Data Bank, baked by mol.py (see refs/SOURCES.md) */\nvar MOL = " + json.dumps(res, separators=(",", ":")) + ";\n"; open(OUT, "w").write(s); print(len(s) // 1000, "kB in all")
