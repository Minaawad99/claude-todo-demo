"""(copied from videos/salam98/clips.py) The real LAX tower clips play in gaps in the narration: one before the narrator starts (the cold open) and two inside the
story. This script opens those gaps: it cuts voice-narr.wav between lines, puts silence in, writes voice.wav, rebuilds
script.txt (the narrator's lines from voice-script.txt plus one line per clip, the words heard in it) and timing.js.
cues.js mixes the clips themselves in at the times in TIMING.clips. Run: python3 clips.py"""
import json, numpy as np, soundfile as sf
# after = the narrator line (index in voice-script.txt) the clip follows, -1 = before the first line.
# slot = seconds of gap; say = how long the clip line's words stay as the timed line; text = the words heard.
CLIPS = [
    {"after": -1, "file": "atc-goaround", "slot": 6.9, "say": 6.0, "text": "\"Delta 1972, go around. We're having a big earthquake.\""},
    {"after": 18, "file": "atc-radar", "slot": 2.7, "say": 2.2, "text": "\"Now we're losing all of our ground radars up here.\""},
    {"after": 19, "file": "atc-checks", "slot": 4.3, "say": 3.8, "text": "\"Alaska 412, we just had a big earthquake, so we're going to do some runway checks.\""},
    {"after": 26, "file": "atc-ten", "slot": 7.6, "say": 7.0, "text": "\"There's been probably at least 10 this morning, and this last one was pretty big.\""},
    {"after": 28, "file": "atc-75", "slot": 4.9, "say": 4.3, "text": "\"Yeah, runway heading, 2,000. We probably just had about like a 7.5 earthquake.\""},
    {"after": 30, "file": "atc-turb", "slot": 4.0, "say": 3.5, "text": "\"Maybe one of the few days where the tower has more turbulence than the aircraft.\""},
]
T = json.loads(open("narr-timing.js", encoding="utf-8").read().split("=", 1)[1].rstrip().rstrip(";"))
NL = T["lines"]; x, sr = sf.read("voice-narr.wav", dtype="float32")
out, lines, clips, pos, shift = [], [], [], 0, 0.0
def add_clip(c):
    global shift
    t0 = pos / sr + shift
    lines.append({"i": len(lines), "start": round(t0 + 0.3, 2), "end": round(t0 + 0.3 + c["say"], 2), "text": c["text"], "clip": c["file"]})
    clips.append({"file": c["file"], "t": round(t0 + 0.25, 2), "line": len(lines) - 1})
    out.append(np.zeros(int(c["slot"] * sr), dtype="float32")); shift += c["slot"]
for c in CLIPS:
    if c["after"] == -1: add_clip(c)
for k, l in enumerate(NL):
    lines.append({"i": len(lines), "start": round(l["start"] + shift, 2), "end": round(l["end"] + shift, 2), "text": l["text"]})
    cut = len(x) if k == len(NL) - 1 else int((l["end"] + NL[k + 1]["start"]) / 2 * sr)
    out.append(x[pos:cut]); pos = cut
    for c in CLIPS:
        if c["after"] == k: add_clip(c)
y = np.concatenate(out); sf.write("voice.wav", y, sr, subtype="PCM_16")
open("script.txt", "w", encoding="utf-8").write("\n".join(l["text"] for l in lines) + "\n")
open("timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(len(y) / sr, 2), "clips": clips, "lines": lines}, ensure_ascii=False, indent=1) + ";\n")
print("duration", round(len(y) / sr, 2), "· clips", [(c["file"], c["t"], c["line"]) for c in clips])
