"""The mean strike of the measured drummer -> python drum_cycle.py drum_strikes.json : how high the hand is (0 on the skin, 1 at the top) over one hit-to-hit cycle."""
import sys, json, numpy as np
F = json.load(open(sys.argv[1]))["f"]; t, a = [], []
for f in F:
    for h in f["h"]:
        w, m = h["p"][0], h["p"][3]
        if w[0] >= .4: t.append(f["t"]); a.append(np.degrees(np.arctan2(m[1] - w[1], m[0] - w[0])) % 360); break
t, a = np.array(t), np.array(a); a = np.convolve(np.pad(a, 3, "edge"), np.ones(7) / 7, "valid")
lo = [i for i in range(8, len(a) - 8) if a[i] == a[i - 8:i + 9].min() and a[i] < 160]; C = []; amp = []
for i, j in zip(lo, lo[1:]):
    if t[j] - t[i] < .6 or np.ptp(a[i:j + 1]) < 22: continue
    s = np.interp(np.linspace(t[i], t[j], 21), t[i:j + 1], a[i:j + 1]); amp.append(np.ptp(s)); C.append((s - s.min()) / np.ptp(s))
m = np.median(C, 0); m = (m - m.min()) / np.ptp(m); m[0] = m[-1] = 0
print(len(C), "strikes, swing", round(float(np.median(amp)), 1), "deg, period in the (slowed) clip", round(float(np.median(np.diff(t[lo]))), 2)); print(json.dumps([round(float(x), 2) for x in m]))
