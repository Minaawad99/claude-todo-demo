"""Turns a real movement (extract.py's landmarks) into a clip for the person kit: python3 retarget.py in.json name view t0 t1 out.js [options]
view "front": both arms with elbow and wrist, foreshortened as in life, hand angle, head tilt / turn / nod, sway of the trunk.
view "side":  the angles PERSON.side() takes (sh, el, lean, and hip, knee, ankle of both legs), for a person who faces right (left is mirrored).
view "side3d": the side angles for a person filmed from the FRONT, read from the 3D depth (toward the camera = forward); saved as a side clip.
Options: "legs" (front view: both legs too, when the feet are in the picture), "lean" (front view: keep the trunk's real tilt, not only its sway),
"pedal" (side view, on a bicycle: the crank's angle from the two thighs, 0 = the near thigh at its highest), "sg=0.25" (seconds of smoothing for a
slow movement whose landmarks flicker; the default is 0.075), "bend=img" or "bend=world" (front view, a body that bends toward us or drops the head:
"img" when the whole body is in the picture, "world" when the person comes nearer or the feet leave it; it brings the legs too).
Data: 15 poses a second, smoothed; mocap.js plays it back at any time with smooth in-betweens."""
import sys, json, math
import numpy as np
src, name, view, t0, t1, out = sys.argv[1:7]; t0, t1 = float(t0), float(t1); OP = {o.lstrip('-') for o in sys.argv[7:]}; BEND = next((o[5:] for o in OP if o.startswith('bend=')), ''); SG = next((float(o[3:]) for o in OP if o.startswith("sg=")), .075)
D = [q for q in json.load(open(src))["f"] if t0 - .4 <= q["t"] <= t1 + .4]
T = np.array([q["t"] for q in D]); W = np.array([q["w"] for q in D]); I = np.array([q["p"] for q in D])[:, :, :2]
def smooth(A, ts, sg=SG):
    K = np.exp(-.5 * ((ts[:, None] - T[None]) / sg) ** 2); K /= K.sum(1, keepdims=True)
    return np.tensordot(K, A, 1)
ts = np.arange(t0, t1 + 1e-6, 1 / 15); w = smooth(W, ts); im = smooth(I, ts); r = lambda v: round(float(v), 2)
UP, FO = 74, 58; F = []; EW = float(np.median(np.hypot(*(im[:, 7] - im[:, 8]).T)))      # EW: the head's width in the picture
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
        hw = max(ew, .8 * EW)      # "h": each wrist from the middle of the head, in kit units (MOCAP.onHead)
        F.append({"a": arms, "h": [[r((q[h][0] - mid[0]) / hw * 36), r((q[h][1] - mid[1]) / hw * 36)] for h in (16, 15)], "tilt": r(deg(ear)), "turn": r(np.clip((q[0][0] - mid[0]) / ew * 1.6, -1, 1)), "nod": r((q[0][1] - mid[1]) / ew), "lean": r(math.degrees(math.atan2(sh[0] - hp[0], hp[1] - sh[1])))})
        if "lean" in OP: F[-1]["tilt"] = r(F[-1]["tilt"] - F[-1]["lean"])      # the kit adds the head's tilt to the trunk's
        if BEND:
            leg = lambda q: [np.hypot(*(q[b] - q[a])) for a, b in ((24, 28), (23, 27))]
            if k == 0: U = 196 / max(max(leg(q)) for q in im)          # the longest leg seen in the clip is a straight one: 196 units
            F[-1]["l"] = [[r(v) for v in np.r_[(q[n] - q[h]) * U, (q[a] - q[h]) * U]] for h, n, a in ((24, 26, 28), (23, 25, 27))]   # knee and ankle from the hip, viewer's left leg first
            tl = lambda q: np.hypot(*((q[11] + q[12]) / 2 - (q[23] + q[24]) / 2)); eh = lambda q: ((q[11] + q[12]) / 2 - (q[7] + q[8]) / 2)[1]
            if k == 0: TM = np.percentile([tl(q) for q in I], 95); EM = np.percentile([eh(q) for q in I], 95)
            ws, wh = (p[11] + p[12]) / 2, (p[23] + p[24]) / 2; near = 1.0 if BEND == "img" else tl(q) / TM / min(1, (wh - ws)[1] / np.linalg.norm(wh - ws) / .96)
            tr = min(1, tl(q) / TM / near); V = lambda v: [r(v[0] * U / near), r(v[1] * U / near * (119 / (TM * U) if v[1] < 0 else 1))]
            F[-1].update(tr=r(tr), hd=r(np.clip(eh(q) / EM / near, 0, 1)), h=[V(q[e] - hp) + V(q[h] - hp) for e, h in ((14, 16), (13, 15))])
        elif "legs" in OP:      # knee and ankle of each leg from its hip joint, viewer's left leg first, foreshortened as in life
            F[-1]["l"] = []
            for h, n, x in ((24, 26, 28), (23, 25, 27)):
                a, b = p[n] - p[h], p[x] - p[n]; kn = a[:2] / np.linalg.norm(a) * 98; an = kn + b[:2] / np.linalg.norm(b) * 98; F[-1]["l"].append([r(v) for v in (*kn, *an)])
    elif view == "side3d":
        A3 = lambda v: math.degrees(math.atan2(-v[2], v[1])); arms = []
        for s, e, h in ((12, 14, 16), (11, 13, 15)):
            u, f = A3(p[e] - p[s]), A3(p[h] - p[e]); arms.append([r(u), r((f - u + 540) % 360 - 180)])
        F.append({"a": arms, "lean": 0.0})
    else:
        A = lambda v: math.degrees(math.atan2(v[0] * mir, v[1]))    # from straight down, forward positive
        sh, hp = (q[11] + q[12]) / 2, (q[23] + q[24]) / 2; lean = math.degrees(math.atan2((sh[0] - hp[0]) * mir, hp[1] - sh[1])); arms = []
        for s, e, h in (((12, 14, 16), (11, 13, 15)) if mir > 0 else ((11, 13, 15), (12, 14, 16))):   # near arm first
            u, f = A(q[e] - q[s]), A(q[h] - q[e]); arms.append([r(u - lean), r((f - u + 540) % 360 - 180)])
        legs = []
        for hh, kn, an, he, to in (((24, 26, 28, 30, 32), (23, 25, 27, 29, 31)) if mir > 0 else ((23, 25, 27, 29, 31), (24, 26, 28, 30, 32))):   # near leg first: hip, knee, ankle as in PERSON.side()
            u, f = A(q[kn] - q[hh]), A(q[an] - q[kn]); d = q[to] - q[he]; toe = math.degrees(math.atan2(-d[1], d[0] * mir))
            legs.append([r(u), r(max(0, (u - f + 540) % 360 - 180)), r(max(-28, min(28, ((f - toe + 540) % 360 - 180))))])
        F.append({"a": arms, "l": legs, "lean": r(lean)})
if view == "front":      # angles that wrap, and the head's rest position
    for i in (0, 1):
        g = np.unwrap(np.radians([q["a"][i][4] for q in F]));
        for q, v in zip(F, g): q["a"][i][4] = r(math.degrees(v))
    n0 = float(np.median([q["nod"] for q in F])); l0 = float(np.median([q["lean"] for q in F]))
    for q in F: q["nod"] = r(np.clip((q["nod"] - n0) * 1.2, -.3, .6)); q["lean"] = r(q["lean"] - (0 if "lean" in OP else l0))
if view == "side" and "pedal" in OP:      # each thigh is highest once a turn, the two legs half a turn apart: that gives the crank at every moment
    A = lambda v: np.degrees(np.arctan2(v[:, 0] * mir, v[:, 1])); tt = np.arange(T[0], T[-1], .01); J = smooth(I, tt, .05); K = []
    for (h, n), off in zip(((24, 26), (23, 25)) if mir > 0 else ((23, 25), (24, 26)), (0, .5)):      # near leg first
        x = A(J[:, n] - J[:, h]); pk = [i for i in range(20, len(x) - 20) if x[i] == x[max(0, i - 35):i + 36].max() and x[i] > np.median(x)]; K += [(tt[i], off, k) for k, i in enumerate(pk)]
    K.sort(); c0 = 0 if K[0][1] == 0 else .5; ph = [c0 + .5 * i for i in range(len(K))]
    assert all(abs((a - b[1]) % 1) < 1e-6 for a, b in zip(ph, K)), "the two thighs do not alternate: take another part of the video"
    fine = np.interp(tt, [k[0] for k in K], ph); s0 = (ph[1] - ph[0]) / (K[1][0] - K[0][0]); s1 = (ph[-1] - ph[-2]) / (K[-1][0] - K[-2][0])      # steady pedalling before the first peak and after the last
    fine = np.where(tt < K[0][0], ph[0] + (tt - K[0][0]) * s0, np.where(tt > K[-1][0], ph[-1] + (tt - K[-1][0]) * s1, fine)); G = np.exp(-.5 * ((ts[:, None] - tt[None]) / .12) ** 2); G /= G.sum(1, keepdims=True); cr = G @ fine * 360
    for q, v in zip(F, cr): q["crank"] = r(v)
    print("pedalling", r((cr[-1] - cr[0]) / 360 / (ts[-1] - ts[0])), "turns a second")
open(out, "a").write("MOCAP.add(%s);\n" % json.dumps({"name": name, "view": "side" if view == "side3d" else view, "fps": 15, "dur": r(ts[-1] - ts[0]), "f": F}, separators=(",", ":")))
print(name, view, len(F), "poses", r(ts[-1] - ts[0]), "s")
