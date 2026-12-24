"""The hook needs a silent beat after line 0 (the bullet goes in, blood collects, he groans) before «والدكتور نضّف الجرح».
Opens it in voice.wav and moves every later line in timing.js by the same amount. Run once, after map_timing.py:
  python3 gap.py [seconds of silence wanted between line 0 and line 1 = 4.8]"""
import json, re, sys, wave
want = float(sys.argv[1]) if len(sys.argv) > 1 else 4.8
T = json.loads(re.search(r"= (\{.*\});", open("timing.js").read(), re.S).group(1)); L = T["lines"]
add = round(want - (L[1]["start"] - L[0]["end"]), 2)
if add <= 0.02: sys.exit("the gap is already there")
w = wave.open("voice.wav"); p = w.getparams(); d = w.readframes(p.nframes); w.close()
# cut in the quietest 30 ms between the two lines, so no word is touched
import array
b = p.sampwidth * p.nchannels; lo, hi = L[0]["end"] - .12, L[1]["start"] + .05; h = int(.03 * p.framerate); best = None
s = array.array("h", d); i = int(lo * p.framerate)
while i + h < hi * p.framerate:
    e = sum(abs(x) for x in s[i * p.nchannels:(i + h) * p.nchannels]); best = min(best or (e, i), (e, i)); i += h // 3
cut = (best[1] + h // 2) * b
d = d[:cut] + b"\0" * (int(add * p.framerate) * b) + d[cut:]
w = wave.open("voice.wav", "w"); w.setparams(p); w.writeframes(d); w.close()
L[0]["end"] = min(L[0]["end"], round(cut / b / p.framerate, 2))
for l in L[1:]: l["start"] = round(l["start"] + add, 2); l["end"] = round(l["end"] + add, 2)
T["duration"] = round(T["duration"] + add, 2)
open("timing.js", "w").write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n")
print(f"added {add} s at {cut / b / p.framerate:.2f} s; duration {T['duration']}")
