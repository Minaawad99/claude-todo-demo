#!/usr/bin/env python3
"""Closed-caption files for Facebook / Instagram / YouTube, for any episode in any skill (the user's rule after the
Facebook «Quality checklist» asked for closed captions): burned-in text does not count there, an uploaded .srt does.

  python3 videos/tools/srt.py videos/<slug>            → videos/<slug>/captions-ar.srt and captions-en.srt

Reads script.txt + timing.js (start/end of every spoken line, on the final tightened voice) and en.txt. Each line is cut
into short cards (at ، … . ؟ : and every ~7 words for Arabic; at | then ~9 words for English), timed in proportion to
their length inside the line. Upload: Facebook reel → Edit → Captions → Upload SRT (Arabic, and English as a second
language if offered); YouTube Shorts → Subtitles; TikTok and Instagram make their own auto captions (turn them on).
"""
import json, os, re, sys

d = sys.argv[1]
lines = [l.strip() for l in open(os.path.join(d, "script.txt"), encoding="utf-8") if l.strip()]
tj = open(os.path.join(d, "timing.js"), encoding="utf-8").read()
T = json.loads(tj[tj.index("{"):tj.rindex("}") + 1])["lines"]
en_path = os.path.join(d, "en.txt")
EN = [l.strip() for l in open(en_path, encoding="utf-8")] if os.path.exists(en_path) else []

def cards(text, maxw, seps):
    parts, out = [p.strip() for p in re.split(r"\s*\|\s*", text) if p.strip()], []
    for p in parts:
        ws, cur = p.split(), []
        for j, w in enumerate(ws):
            cur.append(w)
            if (len(cur) >= maxw or (w.endswith(seps) and len(cur) >= 3)) and len(ws) - j - 1 >= 2: out.append(" ".join(cur)); cur = []
        if cur: out.append(" ".join(cur))
    return out

def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return "%02d:%02d:%02d,%03d" % (h, m, s, ms)

def write(name, texts, maxw, seps):
    out, n = [], 0
    for i, ln in enumerate(T):
        if i >= len(texts) or not texts[i]: continue
        cs = cards(texts[i].replace("*", ""), maxw, seps); tot = sum(len(c) for c in cs); a = ln["start"]; dur = ln["end"] - ln["start"]
        for c in cs:
            b = a + dur * len(c) / tot; n += 1
            out.append("%d\n%s --> %s\n%s\n" % (n, ts(a), ts(b), c)); a = b
    open(os.path.join(d, name), "w", encoding="utf-8").write("\n".join(out))
    print(name, n, "cards")

write("captions-ar.srt", lines, 7, ("،", "…", ".", "؟", ":", "!"))
if EN: write("captions-en.srt", EN, 9, (",", "…", ".", "?", ":", "!"))
