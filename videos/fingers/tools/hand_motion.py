# measured finger angles -> sketch/hand_motion.js. python hand_motion.py spread.json out.js   (spread.json from hand_video.py; clip in refs/SOURCES.md)
import json, sys, numpy as np
d = json.load(open(sys.argv[1])); T = np.array([r["t"] for r in d["f"]]); A = []
for r in d["f"]:
    p = np.array(r["p"]); A.append([np.degrees(np.arctan2(p[b][0] - p[a][0], -(p[b][1] - p[a][1]))) for a, b in ((5, 8), (9, 12), (13, 16), (17, 20))])
A = np.unwrap(np.array(A), axis=0, period=360); R = np.c_[A[:, 0] - A[:, 1], A[:, 2] - A[:, 1], A[:, 3] - A[:, 2]]; fps, dur = 30, 3.6; t = np.arange(0, dur + 1e-6, 1 / fps); k = np.exp(-.5 * (np.arange(-4, 5) / 1.6) ** 2); k /= k.sum(); O = {}
for i, n in enumerate(("index", "ring", "little")):
    v = np.interp(t, T, R[:, i]); v = np.convolve(np.r_[[v[0]] * 4, v, [v[-1]] * 4], k, "valid"); O[n] = np.round(-(v - v[0]), 2).tolist()   # the filmed hand is the mirror of ours
open(sys.argv[2], "w").write("/* A real hand opening its fingers, measured frame by frame (degrees from the start; + = toward the thumb). HANDMO.at(t) -> {index, ring, little} */\nvar HANDMO = (function () { var C = " + json.dumps(O, separators=(",", ":")) + ", fps = 30; return { dur: %.2f, at: function (t) { var o = {}; for (var n in C) { var x = Math.max(0, Math.min(C[n].length - 1, t * fps)), i = Math.floor(x), k = x - i; o[n] = C[n][i] * (1 - k) + C[n][Math.min(C[n].length - 1, i + 1)] * k; } return o; } }; })();\n" % dur)
print({n: [min(v), max(v)] for n, v in O.items()})
