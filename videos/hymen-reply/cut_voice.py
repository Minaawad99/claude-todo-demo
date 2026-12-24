"""voice-raw.wav (made by the channel in Google AI Studio) → voice.wav + timing.js: every pause capped, one cap per pause, because in
this short reply a few pauses carry the feeling (before «قولها», inside «عادي… متخافيش», before the last question). The voice itself is never sped up.
    python3 cut_voice.py"""
import json, subprocess, wave, numpy as np, os, sys
H = os.path.dirname(os.path.abspath(__file__)); w = wave.open(H + '/voice-raw.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
# (start and end of each pause in the raw take, seconds; how much of it stays)
GAPS = [(1.227, 1.789, .20), (2.403, 2.700, .20), (4.415, 4.817, .24), (5.345, 6.164, .26), (6.812, 7.143, .16), (7.544, 8.135, .22), (10.840, 11.204, .20), (13.219, 13.509, .20),
        (17.053, 17.628, .22), (18.996, 19.586, .26), (21.195, 21.980, .32), (22.604, 23.146, .28), (23.641, 24.253, .28), (25.819, 26.766, .38), (27.839, 28.494, .32)]
# the lines and their caption chunks: when each one starts in the raw take, then the line's end (pauses from silencedetect, inner words checked by ear with the local speech model)
RAW = json.load(open(H + '/raw-chunks.json'))
keep, cur = [], 0.0
for a, b, k in GAPS:
    if b - a > k: keep.append((cur, a + k * .5)); cur = b - k * .5
keep.append((cur, len(x) / sr))
def m(t):
    o = 0.0
    for a, b in keep:
        if t <= a: return o
        if t <= b: return o + t - a
        o += b - a
    return o
fade = int(.008 * sr); out = []
for i, (a, b) in enumerate(keep):
    p = x[int(round(a * sr)):int(round(b * sr))].copy()
    if i: p[:fade] *= np.linspace(0, 1, fade)
    if i < len(keep) - 1: p[-fade:] *= np.linspace(1, 0, fade)
    out.append(p)
TAIL = 1.25   # the last question stays on screen a little after the voice
y = np.concatenate(out + [np.zeros(int(.05 * sr), np.float32)]); v = wave.open(H + '/voice.wav', 'wb'); v.setnchannels(1); v.setsampwidth(2); v.setframerate(sr); v.writeframes(y.astype(np.int16).tobytes()); v.close()
lines = [l.strip() for l in open(H + '/script.txt', encoding='utf-8') if l.strip()]
T = {"duration": round(len(y) / sr + TAIL, 2), "lines": [{"i": i, "start": round(m(r["c"][0]), 2), "end": round(m(r["end"]), 2), "text": lines[i]} for i, r in enumerate(RAW)]}
open(H + '/timing.js', 'w', encoding='utf-8').write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n")
print("AT = {" + ", ".join("%d: {%s}" % (i, ", ".join("%d: %.2f" % (k + 1, m(c)) for k, c in enumerate(r["c"][1:]))) for i, r in enumerate(RAW) if len(r["c"]) > 1) + "}")
print("%.2f s raw, %.2f s cut, %.2f s with the tail" % (len(x) / sr, len(y) / sr, T["duration"]))
sys.path.insert(0, H + '/../audio'); import pace; pace.report(H + '/voice.wav', H + '/timing.js')
