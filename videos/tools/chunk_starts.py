#!/usr/bin/env python3
"""Where does each caption chunk really start in the voice? (sketch episodes; made for «أضرار الفيلر», where the narrator joined many chunks
without a pause). Fills AT in sketch/episode.py: build the page once, run this, paste the last line, build again.

  python3 videos/tools/chunk_starts.py videos/<slug> <sherpa-onnx-whisper-small dir> [lines, e.g. 4,11,15]
  python3 videos/tools/chunk_starts.py videos/<slug> <model dir> --try 11.1 34.95,35.05,35.12      hear both sides of a few cut points

A border next to one clear pause starts at the end of that pause. For the others the quiet dips near the guess are tried: the piece before and
the piece after each are heard by themselves, and the cut whose two pieces read closest to the two texts wins. About 90 s for 50 borders on 4 cores.
Read the printed pairs: where a word is cut in the middle or sits on the wrong side, settle that border with --try."""
import difflib, json, os, re, subprocess, sys
from multiprocessing import Pool
import numpy as np

d, m = sys.argv[1].rstrip("/"), sys.argv[2]; TRY = sys.argv[4:6] if len(sys.argv) > 4 and sys.argv[3] == "--try" else None
only = [int(v) for v in sys.argv[3].split(",")] if len(sys.argv) == 4 else None
if not os.path.exists(m + "/small-encoder.int8.onnx"): sys.exit(f"no whisper model in {m}: it needs small-encoder.int8.onnx, small-decoder.int8.onnx and small-tokens.txt")
SR, H = 16000, 80
read = lambda p: open(d + p, encoding="utf-8").read()
T = json.loads(re.search(r"\{.*\}", read("/timing.js"), re.S).group(0))["lines"]
CH = json.loads(re.search(r"window\.CHUNKS = (.*?);\n", read("/sketch/scenes.js")).group(1))
CAPS = json.loads(re.search(r"window\.DATA = (\{.*?\});</script>", read("/sketch/index.html"), re.S).group(1))["caps"]
SCRIPT = [l.strip() for l in read("/script.txt").splitlines() if l.strip()]
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", d + "/voice.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
E = np.array([20 * np.log10(np.sqrt((x[max(0, k - H):k + H] ** 2).mean()) + 1e-6) for k in range(0, len(x), H)])   # level every 5 ms
RUNS, _s = [], None   # the pauses: quieter than -38 dB for 45 ms or more
for _k, _q in enumerate(list(E < -38) + [False]):
    if _q and _s is None: _s = _k
    if not _q and _s is not None:
        if (_k - _s) * H / SR >= .045: RUNS.append((_s * H / SR, _k * H / SR))
        _s = None
SAME = {"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ث": "س", "ذ": "د", "ظ": "ض", "ط": "ت", "ص": "س"}
rec = None


def norm(s): return "".join(SAME.get(c, c) for c in re.sub(r"[ًٌٍَُِّْـ«»\"،,.…؟?!:؛()\-]", "", s) if not c.isspace())


def texts(i):
    """the spoken words of each chunk (a caption may show digits where the script has words)"""
    cs = [re.sub(r"<[^>]+>", "", re.sub(r'<span class="en">.*', "", c["h"], flags=re.S)).strip() for c in CAPS[i]]; w, out, p = SCRIPT[i].split(), [], 0
    for c in cs[1:]:
        f = c.split()[:2]; q = next((k for k in range(p + 1, len(w)) if w[k:k + len(f)] == f), None) or next((k for k in range(p + 1, len(w)) if w[k] == f[0]), None)
        if q is None: return cs
        out.append(" ".join(w[p:q])); p = q
    return out + [" ".join(w[p:])]


def starts(i): t = T[i]; return [t["start"] + (t["end"] - t["start"]) * f for f in CH[i]] + [t["end"]]


def init():
    global rec; import sherpa_onnx
    rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{m}/small-encoder.int8.onnx", decoder=f"{m}/small-decoder.int8.onnx", tokens=f"{m}/small-tokens.txt", language="ar", task="transcribe", num_threads=1)


def hear(q):
    a, b = q; st = rec.create_stream(); st.set_option("max_tokens_per_second", "16")
    st.accept_waveform(SR, np.pad(x[int(max(0, a) * SR):int(b * SR)], (int(.2 * SR), int(.35 * SR)))); rec.decode_stream(st); return st.result.text.strip()


def like(a, b, side):
    """heard a against text b; a piece cut short is compared with the end (side 0) or the start (side 1) of the text only"""
    a, b = norm(a), norm(b)
    if not a or not b: return 0
    n = len(a); L = [len(b)] if n > .82 * len(b) else [min(len(b), n + k) for k in (-1, 0, 1, 2)]
    return max(difflib.SequenceMatcher(None, a, b[-q:] if side == 0 else b[:q], autojunk=False).ratio() for q in L if q > 0)


def job(q):
    i, c = q; tx, at = texts(i), starts(i); g = at[c]; lo, hi = max(at[c - 1] + .18, g - .5), min(at[c + 1] - .18, g + .5)
    R = [(p, r) for p, r in RUNS if p < min(hi, g + .4) and r > max(lo, g - .4)]
    if len(R) == 1 and R[0][1] - R[0][0] >= .085: return i, c, g, round(max(R[0][0], R[0][1] - .03), 3), None, tx
    P = [k for k in range(max(1, int(lo * SR / H)), min(int(hi * SR / H), len(E) - 1)) if E[k] <= E[k - 1] and E[k] < E[k + 1]]; C = {round(g, 3)}
    for k in sorted(P, key=lambda k: E[k] + 14 * abs(k * H / SR - g))[:3]:
        e = k
        while E[k] < -38 and e < len(E) - 1 and E[e] < -38: e += 1
        C.add(round(max(k, e - 6) * H / SR, 3))
    best = []
    for s in sorted(C):
        l, r = hear((max(at[c - 1] - .02, s - 2.6), s)), hear((s, min(T[i]["end"] + .06, s + 2.6))); best.append((round(like(l, tx[c - 1], 0) + like(r, " ".join(tx[c:]), 1), 3), s, l, r))
    top = max(best, key=lambda b: (b[0], -abs(b[1] - g))); return i, c, g, top[1], top, tx


if __name__ == "__main__":
    if TRY:
        i, c = map(int, TRY[0].split(".")); at, B = starts(i), [float(v) for v in TRY[1].split(",")]
        with Pool(4, init) as p: R = p.map(hear, [q for b in B for q in ((at[c - 1], b), (b, at[c + 1]))], chunksize=1)
        for k, b in enumerate(B): print(f"{b:6.2f} {E[int(b * SR / H)]:4.0f}dB  {R[2 * k]}  |  {R[2 * k + 1]}")
        sys.exit()
    OUT = {}
    with Pool(4, init) as p:
        for i, c, g, s, top, tx in p.imap(job, [(i, c) for i in (only or range(len(T))) for c in range(1, len(CH[i]))]):
            OUT.setdefault(i, {})[c] = round(s, 2); print(f"{i:2d}.{c}  guess {g:6.2f}  start {s:6.2f}  {'pause' if top is None else 'match %.2f of 2' % top[0]}   {tx[c - 1]} | {tx[c]}" + ("" if top is None else f"\n        heard: {top[2]} | {top[3]}"), flush=True)
    print("AT = {" + ", ".join(f"{i}: {{" + ", ".join(f"{c}: {v}" for c, v in sorted(OUT[i].items())) + "}" for i in sorted(OUT)) + "}")
