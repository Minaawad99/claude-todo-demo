#!/usr/bin/env python3
"""Version A (TikTok) of the episode, cut from version B's voice: without line 13 (the link in the bio) and without «نرجع للفيلر.» at the
start of line 14, so there is nothing in it that TikTok may read as an unlabelled ad.

  python3 make_a.py          voice.wav + timing.js → voice-a.wav, timing-a.js, cuts-a.json
  python3 make_a.py --dry    the same timing files without a voice (while the scenes are being built)

Then: python3 sketch/build.py A   (index-a.html, scenes-a.js)   and   node cues.js A   (cues-a.json).
The cut runs from the pause after line 12 to the pause before «تالت ضرر»; the two halves meet inside silence."""
import json, os, re, sys, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); P = lambda *n: os.path.join(H, *n); DRY = "--dry" in sys.argv
T = json.loads(re.search(r"= (\{.*\});", open(P("timing.js"), encoding="utf-8").read(), re.S).group(1)); L = T["lines"]
AT = {}; exec(open(P("sketch", "episode.py"), encoding="utf-8").read()); at = AT.get(14)
if isinstance(at, dict): at = at.get(1)
elif at: at = at[0]
f = json.loads(re.search(r"window\.CHUNKS = (.*?);\n", open(P("sketch", "scenes.js"), encoding="utf-8").read()).group(1))[14][1]
guess = at or L[14]["start"] + (L[14]["end"] - L[14]["start"]) * f
if DRY: a, b = L[12]["end"] + .12, guess - .12
else:
    w = wave.open(P("voice.wav")); sr, ch = w.getframerate(), w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, ch); w.close()
    h = sr // 200; e = np.array([20 * np.log10(np.sqrt((x[k:k + h].astype(float) ** 2).mean()) / 32768 + 1e-6) for k in range(0, len(x) - h, h)])   # every 5 ms
    def pause(t0, t1, near):   # the quiet stretch between t0 and t1 closest to «near»
        R, k = [], int(t0 * 200)
        while k < int(t1 * 200):
            if e[k] < -40:
                q = k
                while q < len(e) and e[q] < -40: q += 1
                if q - k >= 10: R.append((k / 200, q / 200))
                k = q
            k += 1
        assert R, ("no pause between", t0, t1); return min(R, key=lambda r: max(0, r[0] - near, near - r[1]))
    p, q = pause(L[12]["end"] - .25, L[13]["start"] + .15, (L[12]["end"] + L[13]["start"]) / 2), pause(L[14]["start"] + .35, guess + .45, guess - .06)
    a, b = min(p[0] + .15, p[1]), max(q[1] - .13, q[0]); print("pause after line 12: %.2f–%.2f · before «تالت ضرر»: %.2f–%.2f" % (p + q))
    i, j, n = int(a * sr), int(b * sr), int(.006 * sr); r = np.linspace(0, 1, n)[:, None]
    y = np.concatenate([x[:i - n], (x[i - n:i] * (1 - r) + x[j - n:j] * r).astype(np.int16), x[j:]])
    o = wave.open(P("voice-a.wav"), "wb"); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
    guess = q[1]
d = b - a
for l in L:
    if l["i"] == 13: l["start"] = l["end"] = round(a, 2); l["text"] = ""
    elif l["i"] == 14: l["start"], l["end"], l["text"] = round(guess - .03 - d, 2), round(l["end"] - d, 2), l["text"].replace("نرجع للفيلر. ", "")
    elif l["i"] > 14: l["start"], l["end"] = round(l["start"] - d, 2), round(l["end"] - d, 2)
T["duration"] = round(T["duration"] - d, 2)
open(P("timing-a.js"), "w", encoding="utf-8").write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n"); json.dump([[round(a, 3), round(b, 3)]], open(P("cuts-a.json"), "w"))
print("cut %.2f–%.2f (%.2f s) · version A lasts %.2f s · line 14 starts at %.2f" % (a, b, d, T["duration"], L[14]["start"]))
