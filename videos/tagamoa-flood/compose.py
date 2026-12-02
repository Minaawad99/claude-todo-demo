"""Lays this morning's real clips (clips.json) over the rendered sketch video, and mixes their sound under the narration.
  python3 compose.py times                       → prints each clip's start/end in the video
  python3 compose.py audio <mix.wav> <out.wav>   → adds the clips' sound to the sfx mix (before render.js)
  python3 compose.py video <render.mp4> <out.mp4> → overlays the clips into the holes the page leaves (after render.js)
A clip's from / to is a time in seconds, a line number, or [line, chunk] (chunk start as the page computes it: line start
+ line length × CHUNKS fraction, the same as startOf() in the sketch helpers). Holes: rects in output pixels, measured on
the 1080×1920 render (the dark #1b1d22 box the page draws). The page crossfades shots in 0.45 s; clips fade 0.3 s in alpha."""
import json, sys, subprocess, numpy as np, soundfile as sf, os
HERE = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(HERE, "clips.json"), encoding="utf-8"))
T = json.loads(open(os.path.join(HERE, "timing.js"), encoding="utf-8").read().split("=", 1)[1].strip().rstrip(";"))
CH = json.load(open(os.path.join(HERE, "sketch/chunks.json")))
L = T["lines"]
def tm(v):
    if isinstance(v, (int, float)) and not isinstance(v, bool) and not (isinstance(v, int) and v < len(L) and False): return float(v)
    n, c = v; l = L[n]; return l["start"] + (l["end"] - l["start"]) * CH[n][c]
def span(c):
    a, b = tm(c["from"]), tm(c["to"])
    if c["rect"] == "panel": a += 0.25   # let the page's crossfade land first
    return a, b
mode = sys.argv[1]
if mode == "times":
    for c in C["clips"]: a, b = span(c); print(f'{c["name"]:9s} {a:7.2f} → {b:7.2f}  ({b - a:.2f} s from {c["ss"]} s of {os.path.basename(c["src"])})')
elif mode == "audio":
    x, sr = sf.read(sys.argv[2], dtype="float32"); x = x if x.ndim == 2 else np.stack([x, x], 1)
    for c in C["clips"]:
        if c.get("vol", 0) <= 0: continue
        a, b = span(c); d = b - a
        raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(c["ss"]), "-t", str(d), "-i", os.path.join(HERE, c["src"]), "-vn", "-ac", "2", "-ar", str(sr), "-af", "loudnorm=I=-20:TP=-3", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        y = np.frombuffer(raw, dtype="float32").reshape(-1, 2).copy(); n = len(y); r = int(0.25 * sr)
        env = np.ones(n, dtype="float32"); env[:r] = np.linspace(0, 1, r)[:n]; env[-r:] = np.minimum(env[-r:], np.linspace(1, 0, r))
        y *= (env * c["vol"])[:, None]; i = int(a * sr); j = min(len(x), i + n); x[i:j] += y[: j - i]
    sf.write(sys.argv[3], x, sr); print("mixed clips →", sys.argv[3])
elif mode == "video":
    src, out = sys.argv[2], sys.argv[3]; args = ["ffmpeg", "-v", "error", "-y", "-i", src]; fl = []; last = "0:v"
    for k, c in enumerate(C["clips"]):
        a, b = span(c); d = b - a; x, y, w, h = C["rects"][c["rect"]]
        args += ["-ss", str(c["ss"]), "-t", f"{d:.3f}", "-i", os.path.join(HERE, c["src"])]
        fd = c.get("fade", 0.12 if c["rect"] == "intro" else 0.3)
        fade = f",fade=t=in:st=0:d={fd}:alpha=1,fade=t=out:st={d - fd:.3f}:d={fd}:alpha=1" if fd else f",fade=t=out:st={d - 0.25:.3f}:d=0.25:alpha=1"
        fl.append(f"[{k + 1}:v]fps=60,scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},format=yuva420p{fade},setpts=PTS-STARTPTS+{a:.3f}/TB[c{k}]")
        fl.append(f"[{last}][c{k}]overlay={x}:{y}:eof_action=pass:enable='between(t,{a:.3f},{b:.3f})'[v{k}]"); last = f"v{k}"
    args += ["-filter_complex", ";".join(fl), "-map", f"[{last}]", "-map", "0:a", "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-r", "60", "-c:a", "copy", "-movflags", "+faststart", out]
    subprocess.run(args, check=True); print("composed →", out)
