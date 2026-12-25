"""One real walking cycle for PERSON.side(), averaged over every stride in a clip of someone walking in profile (a treadmill or
green-screen "walk on the spot" clip is best): python3 walkcycle.py in.json name out.js   (in.json from extract.py)
Per phase (0 = the near heel lands): hip, knee and ankle of both legs, shoulder and elbow of both arms, the lean of the trunk.
Played by MOCAP.walk(name, phase, {amp, hands}); MOCAP.stride() gives how far the hips travel, so a planted foot never slides."""
import sys, json, math
import numpy as np
src, name, out = sys.argv[1:4]
D = json.load(open(src))["f"]; T = np.array([q["t"] for q in D]); P = np.array([q["p"] for q in D])[:, :, :2]
mir = -1 if np.median(P[:, 0, 0] - P[:, [7, 8], 0].mean(1)) < 0 else 1
near = (12, 14, 16, 24, 26, 28, 30, 32); far = (11, 13, 15, 23, 25, 27, 29, 31)
if mir < 0: near, far = far, near                                       # facing left, the left side is the near one
A = lambda v: np.degrees(np.unwrap(np.arctan2(v[:, 0] * mir, v[:, 1])))  # from straight down, forward positive
def sm(x, sg=1.1):
    k = np.exp(-.5 * (np.arange(-4, 5) / sg) ** 2); k /= k.sum(); return np.convolve(np.pad(x, 4, mode="edge"), k, "valid")
sh, hp = (P[:, 11] + P[:, 12]) / 2, (P[:, 23] + P[:, 24]) / 2
lean = np.degrees(np.arctan2((sh[:, 0] - hp[:, 0]) * mir, hp[:, 1] - sh[:, 1])); C = {"lean": lean}
for n, (s, e, h, H, K, F, Q, O) in (("n", near), ("f", far)):
    hip, calf = A(P[:, K] - P[:, H]), A(P[:, F] - P[:, K]); foot = np.degrees(np.arctan2(P[:, Q, 1] - P[:, O, 1], (P[:, O, 0] - P[:, Q, 0]) * mir))
    C[n + "hip"], C[n + "knee"], C[n + "foot"], C[n + "calf"] = hip, hip - calf, foot, calf
    up, fo = A(P[:, e] - P[:, s]), A(P[:, h] - P[:, e]); C[n + "sh"], C[n + "el"] = up - lean, (fo - up + 540) % 360 - 180
C = {k: sm(v) for k, v in C.items()}
h = C["nhip"] - C["fhip"]; h = h - h.mean(); ac = np.correlate(h, h, "full")[len(h) - 1:]; fps = 1 / np.median(np.diff(T))
lo = int(.7 * fps); per = lo + int(np.argmax(ac[lo:int(2.6 * fps)]))    # one stride = two steps
pk = [i for i in range(2, len(h) - 2) if h[i] == h[max(0, i - per // 3):i + per // 3 + 1].max() and h[i] > .5 * h.max()]
N = 24; acc = {k: [] for k in C}
for a, b in zip(pk, pk[1:]):
    if abs((b - a) - per) > .2 * per: continue
    x = a + (b - a) * np.arange(N) / N
    for k in C: acc[k].append(np.interp(x, np.arange(len(h)), C[k]))
M = {k: np.mean(v, 0) for k, v in acc.items()}; sd = {k: float(np.std(v, 0).mean()) for k, v in acc.items()}
# the far leg's own noise goes out by pairing it with the near leg half a stride later: both legs of a healthy walk are the same
for k in ("hip", "knee", "foot"):
    m = (M["n" + k] + np.roll(M["f" + k], -N // 2)) / 2; M["n" + k], M["f" + k] = m, np.roll(m, N // 2)
flat = np.median(np.sort(M["nfoot"][:N // 2])[N // 8:3 * N // 8])         # the pitch the markers show while the sole is flat
r = lambda v: round(float(v), 1); F = []
for i in range(N):
    L = [[r(M[s + "hip"][i]), r(max(2, M[s + "knee"][i])), r((M[s + "hip"][i] - max(2, M[s + "knee"][i])) - (M[s + "foot"][i] - flat))] for s in "nf"]
    F.append({"g": L, "a": [[r(M[s + "sh"][i]), r(M[s + "el"][i])] for s in "nf"], "lean": r(M["lean"][i])})
open(out, "a").write("MOCAP.add(%s);\n" % json.dumps({"name": name, "view": "walk", "dur": round(per / fps, 2), "f": F}, separators=(",", ":")))
print(name, len(acc["lean"]), "strides of", round(per / fps, 2), "s; spread (deg)", {k: round(v, 1) for k, v in sd.items()})
print("hip", M["nhip"].round().tolist(), "\nknee", M["nknee"].round().tolist(), "\nfoot", (M["nfoot"] - flat).round().tolist(), "\nshoulder", M["nsh"].round().tolist(), "\nlean", M["lean"].round(1).tolist())
