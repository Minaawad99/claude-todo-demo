"""The cold open: the first C0 seconds are a real clip from this morning, full screen, with its own sound (compose.py lays
it over the render, cues.js mixes its audio). This script puts C0 s of silence before the narration, shifts the timing and
writes voice.wav, script.txt and timing.js. Run: python3 coldopen.py"""
import json, numpy as np, soundfile as sf
C0 = 4.5
T = json.loads(open("narr-timing.js", encoding="utf-8").read().split("=", 1)[1].strip().rstrip(";"))
x, sr = sf.read("voice-narr.wav", dtype="float32")
y = np.concatenate([np.zeros(int(C0 * sr), dtype="float32"), x]); sf.write("voice.wav", y, sr, subtype="PCM_16")
for l in T["lines"]:
    l["start"] = round(l["start"] + C0, 2); l["end"] = round(l["end"] + C0, 2)
    for w in l.get("words", []):
        for k in ("start", "end", "s", "e"):
            if k in w: w[k] = round(w[k] + C0, 2)
T["duration"] = round(len(y) / sr, 2); T["coldopen"] = C0
open("timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n")
open("script.txt", "w", encoding="utf-8").write("\n".join(l["text"] for l in T["lines"]) + "\n")
print("duration", T["duration"])
