"""The mid-video bio line (the user's rule, from story-2d section «The mid-video bio line»): splice «ولو عايز تعرف تعمل
فيديوهات زي كده إزاي… دوس على اللينك اللي في البايو.» and «نرجع للصخر…» into the approved take, right after the cliffhanger
«…والضغط بيتجمع.» (narrator line 15). The two lines were voiced in context (bio-raw.wav: the cliffhanger, the bio line, the
way back in, the payoff) and cut at their pauses. Writes voice-narr.wav, narr-timing.js, voice-script.txt; then run clips.py."""
import json, sys, numpy as np, soundfile as sf
RAW = sys.argv[1]; AFTER = 15
NEW = [("ولو عايز تعرف تعمل فيديوهات زي كده إزاي… دوس على اللينك اللي في البايو.", 5.26, 8.51), ("نرجع للصخر…", 9.08, 9.72)]
T = json.loads(open("narr-timing-v1.js").read().split("=", 1)[1].rstrip().rstrip(";")); L = T["lines"]
old = [l.strip() for l in open("voice-script-v1.txt") if l.strip()]
x, sr = sf.read("voice-narr-v1.wav", dtype="float32"); y, _ = sf.read(RAW, dtype="float32")
def cut(k):
    a = 0 if k == 0 else (L[k - 1]["end"] + L[k]["start"]) / 2; b = len(x) / sr if k == len(L) - 1 else (L[k]["end"] + L[k + 1]["start"]) / 2
    return a, b
out, lines, pos = [], [], 0.0
for k in range(len(L)):
    a, b = cut(k); seg = x[int(a * sr):int(b * sr)]
    lines.append({"i": len(lines), "start": round(pos + L[k]["start"] - a, 2), "end": round(pos + L[k]["end"] - a, 2), "text": old[k]}); out.append(seg); pos += len(seg) / sr
    if k == AFTER:
        for txt, s, e in NEW:
            seg = y[int(s * sr):int(e * sr)]; pad = np.zeros(int(0.1 * sr), np.float32)
            lines.append({"i": len(lines), "start": round(pos + 0.1, 2), "end": round(pos + 0.1 + len(seg) / sr, 2), "text": txt}); out += [pad, seg, pad]; pos += 0.2 + len(seg) / sr
z = np.concatenate(out); sf.write("voice-narr.wav", z, sr, subtype="PCM_16")
open("narr-timing.js", "w").write("window.TIMING = " + json.dumps({"duration": round(len(z) / sr, 2), "lines": lines}, ensure_ascii=False, indent=1) + ";\n")
open("voice-script.txt", "w").write("\n".join(l["text"] for l in lines) + "\n")
print("narration", round(len(z) / sr, 2), "s,", len(lines), "lines")
