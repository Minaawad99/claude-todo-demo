"""Open a silent gap in the narration before one line, so a full-screen clip can play there (Huda's product clip).
python3 insert_gap.py <line> <seconds>   reads voice.wav / timing.js, writes them back with lines >= <line> moved later.
Run once after map_timing.py; the clip is laid over [line start - gap, line end] by render.sh."""
import sys, json, re, subprocess
line, gap = int(sys.argv[1]), float(sys.argv[2])
src = open("timing.js", encoding="utf-8").read(); T = json.loads(src[src.index("{"):src.rindex("}") + 1])
cut = T["lines"][line]["start"] - 0.05
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "voice.wav", "-filter_complex",
  f"[0]atrim=0:{cut},asetpts=N/SR/TB[a];[0]atrim={cut},asetpts=N/SR/TB[b];aevalsrc=0:d={gap}:s=24000[z];[a][z][b]concat=n=3:v=0:a=1", "voice-gap.wav"], check=True)
subprocess.run(["mv", "voice-gap.wav", "voice.wav"], check=True)
for l in T["lines"]:
    if l["i"] >= line: l["start"] = round(l["start"] + gap, 3); l["end"] = round(l["end"] + gap, 3)
T["duration"] = round(T["duration"] + gap, 3); T["clip"] = {"line": line, "start": round(cut, 3), "gap": gap}
open("timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n")
print("gap", gap, "s before line", line, "at", round(cut, 2), "→ duration", T["duration"])
