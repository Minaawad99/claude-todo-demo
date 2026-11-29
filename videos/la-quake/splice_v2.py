"""v2 (the user asked for more of the real radio): splice four new narrator lines (voiced separately with the same
Puck style; new-raw.wav from the scratchpad) into the approved take voice-narr-v1.wav, without re-voicing the rest.
Writes voice-narr.wav, narr-timing.js and voice-script.txt; then clips.py opens the gaps for the six real clips."""
import json, sys, numpy as np, soundfile as sf
NEW_RAW = sys.argv[1]
T = json.loads(open("narr-timing-v1.js").read().split("=", 1)[1].rstrip().rstrip(";")); L = T["lines"]
old = [l.strip() for l in open("voice-script-v1.txt") if l.strip()]
x, sr = sf.read("voice-narr-v1.wav", dtype="float32"); y, sr2 = sf.read(NEW_RAW, dtype="float32"); assert sr == sr2
NEW = {  # inserted after old narrator line k: (text, start, end in new-raw.wav)
    17: ("Six minutes later, the tower even lost its ground radar.", 40.46, 43.20),
    18: ("About ten minutes later, the runways were checked and back open.", 43.56, 46.19),
    23: ("And it wasn't just one. At eleven forty-one, a four point five aftershock hit.", 46.61, 51.00),
    26: ("Or, as the tower put it:", 51.46, 52.47),
}
def cut(k):   # old line k, from the middle of the pause before it to the middle of the pause after it
    a = 0 if k == 0 else (L[k - 1]["end"] + L[k]["start"]) / 2; b = len(x) / sr if k == len(L) - 1 else (L[k]["end"] + L[k + 1]["start"]) / 2
    return a, b
out, lines, pos = [], [], 0.0
for k in range(len(L)):
    a, b = cut(k); seg = x[int(a * sr):int(b * sr)]
    lines.append({"i": len(lines), "start": round(pos + L[k]["start"] - a, 2), "end": round(pos + L[k]["end"] - a, 2), "text": old[k]})
    out.append(seg); pos += len(seg) / sr
    if k in NEW:
        txt, s, e = NEW[k]; pad = np.zeros(int(0.1 * sr), np.float32); seg = y[int(s * sr):int(e * sr)]
        lines.append({"i": len(lines), "start": round(pos + 0.1, 2), "end": round(pos + 0.1 + len(seg) / sr, 2), "text": txt})
        out += [pad, seg, pad]; pos += 0.2 + len(seg) / sr
z = np.concatenate(out); sf.write("voice-narr.wav", z, sr, subtype="PCM_16")
open("narr-timing.js", "w").write("window.TIMING = " + json.dumps({"duration": round(len(z) / sr, 2), "lines": lines}, ensure_ascii=False, indent=1) + ";\n")
open("voice-script.txt", "w").write("\n".join(l["text"] for l in lines) + "\n")
print("narration", round(len(z) / sr, 2), "s,", len(lines), "lines")
