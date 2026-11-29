"""Put Huda's full-screen product clip over the closing line(s) and pad the narration so the product card still shows after it.
python3 place_clip.py <line> <clip seconds> <card hold seconds>   (edits voice.wav and timing.js; render.sh reads TIMING.clip)"""
import sys, json, subprocess
line, clip, hold = int(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
src = open("timing.js", encoding="utf-8").read(); T = json.loads(src[src.index("{"):src.rindex("}") + 1])
start = T["lines"][line]["start"] - 0.05
need = start + clip + hold - T["duration"]
if need > 0:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "voice.wav", "-af", f"apad=pad_dur={need}", "voice-pad.wav"], check=True)
    subprocess.run(["mv", "voice-pad.wav", "voice.wav"], check=True); T["duration"] = round(T["duration"] + need, 3)
T["clip"] = {"line": line, "start": round(start, 3), "gap": 0}
open("timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n")
print("clip at", round(start, 2), "s, ends", round(start + clip, 2), "· duration", T["duration"])
