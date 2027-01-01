"""Turns a real movement (extract.py's landmarks) into a clip for the person kit: python3 retarget.py in.json name view t0 t1 out.js
view "front": both arms with elbow and wrist, foreshortened as in life, hand angle, head tilt / turn / nod, sway of the trunk.
view "side":  the angles PERSON.side() takes (sh, el, lean, head tilt), for a person who faces right (left is mirrored).
A person lying on the back: add 90 at the end (head at the left of the picture) or -90 (head at the right): the picture is stood up first,
so the angles are the kit's own; draw it with PERSON.side({rot: -90, ...}).
Data: 15 poses a second, smoothed; mocap.js plays it back at any time with smooth in-betweens."""
import sys, json, math
import numpy as np
src, name, view, t0, t1, out = sys.argv[1:7]; t0, t1 = float(t0), float(t1)
D = [q for q in json.load(open(src))["f"] if t0 - .4 <= q["t"] <= t1 + .4]
T = np.array([q["t"] for q in D]); W = np.array([q["w"] for q in D]); I = np.array([q["p"] for q in D])[:, :, :2]
if len(sys.argv) > 7: q_ = int(sys.argv[7]) // 90; I = np.stack([-I[..., 1] * q_, I[..., 0] * q_], -1)
def smooth(A, ts, sg=.075):
    K = np.exp(-.5 * ((ts[:, None] - T[None]) / sg) ** 2); K /= K.sum(1, keepdims=True)
    return np.tensordot(K, A, 1)
ts = np.arange(t0, t1 + 1e-6, 1 / 15); w = smooth(W, ts); im = smooth(I, ts); r = lambda v: round(float(v), 2)
UP, FO = 74, 58; F = []
def deg(v): return math.degrees(math.atan2(v[1], v[0]))
if view == "side": mir = -1 if np.median(im[:, 0, 0] - im[:, [7, 8], 0].mean(1)) < 0 else 1
for k in range(len(ts)):
    p, q = w[k], im[k]
    if view == "front":
        arms = []
        for s, e, h, x in ((12, 14, 16, 20), (11, 13, 15, 19)):      # viewer's left arm first
            a, b, c = p[e] - p[s], p[h] - p[e], p[x] - p[h]
            el = a[:2] / np.linalg.norm(a) * UP; wr = el + b[:2] / np.linalg.norm(b) * FO
            arms.append([r(el[0]), r(el[1]), r(wr[0]), r(wr[1]), r(deg(c[:2]))])
        ear = q[7] - q[8]; ew = np.hypot(*ear); mid = (q[7] + q[8]) / 2; sh, hp = (q[11] + q[12]) / 2, (q[23] + q[24]) / 2
        F.append({"a": arms, "tilt": r(deg(ear)), "turn": r(np.clip((q[0][0] - mid[0]) / ew * 1.6, -1, 1)), "nod": r((q[0][1] - mid[1]) / ew), "lean": r(math.degrees(math.atan2(sh[0] - hp[0], hp[1] - sh[1])))})
    else:
        A = lambda v: math.degrees(math.atan2(v[0] * mir, v[1]))    # from straight down, forward positive
        sh, hp = (q[11] + q[12]) / 2, (q[23] + q[24]) / 2; lean = math.degrees(math.atan2((sh[0] - hp[0]) * mir, hp[1] - sh[1])); arms = []
        for s, e, h in (((12, 14, 16), (11, 13, 15)) if mir > 0 else ((11, 13, 15), (12, 14, 16))):   # near arm first
            u, f = A(q[e] - q[s]), A(q[h] - q[e]); arms.append([r(u - lean), r((f - u + 540) % 360 - 180)])
        er = (q[7] + q[8]) / 2; F.append({"a": arms, "lean": r(lean), "tilt": r(math.degrees(math.atan2((er[0] - sh[0]) * mir, sh[1] - er[1])) - lean)})
if view == "front":      # angles that wrap, and the head's rest position
    for i in (0, 1):
        g = np.unwrap(np.radians([q["a"][i][4] for q in F]));
        for q, v in zip(F, g): q["a"][i][4] = r(math.degrees(v))
    n0 = float(np.median([q["nod"] for q in F])); l0 = float(np.median([q["lean"] for q in F]))
    for q in F: q["nod"] = r(np.clip((q["nod"] - n0) * 1.2, -.3, .6)); q["lean"] = r(q["lean"] - l0)
else:                    # elbow angles that wrap past 180
    for i in (0, 1):
        for q, v in zip(F, np.unwrap(np.radians([q["a"][i][1] for q in F]))): q["a"][i][1] = r(math.degrees(v))
open(out, "a").write("MOCAP.add(%s);\n" % json.dumps({"name": name, "view": view, "fps": 15, "dur": r(ts[-1] - ts[0]), "f": F}, separators=(",", ":")))
print(name, view, len(F), "poses", r(ts[-1] - ts[0]), "s")
