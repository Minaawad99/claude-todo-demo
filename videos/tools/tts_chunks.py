"""Generate a narration in small chunks (better pronunciation than one long take) and check each chunk by ear-proxy:
Whisper transcribes it and a character similarity to the script must pass, else the chunk is retried.
python3 tts_chunks.py <voice-script.txt> <style.txt> <out.wav> --asr <whisper dir> [--chunk 6] [--tries 2] [--min 0.55] [--ref liked-voice.wav --spk speaker-model.onnx --minspk 0.68]"""
import argparse, subprocess, os, re, difflib, numpy as np, soundfile as sf, tempfile, sys
ap = argparse.ArgumentParser(); ap.add_argument("script"); ap.add_argument("style"); ap.add_argument("out")
ap.add_argument("--asr", required=True); ap.add_argument("--chunk", type=int, default=6); ap.add_argument("--tries", type=int, default=2); ap.add_argument("--min", type=float, default=.55)
ap.add_argument("--model", default="gemini-3.8-flash-tts"); ap.add_argument("--ref"); ap.add_argument("--spk"); ap.add_argument("--minspk", type=float, default=.68)
a = ap.parse_args(); H = os.path.dirname(os.path.abspath(__file__))
lines = [l.strip() for l in open(a.script, encoding="utf-8") if l.strip()]
import sherpa_onnx as so
M = a.asr; r = so.OfflineRecognizer.from_whisper(encoder=M + "/small-encoder.int8.onnx", decoder=M + "/small-decoder.int8.onnx", tokens=M + "/small-tokens.txt", language="ar", task="transcribe")
EX = None
if a.ref and a.spk:   # voice/accent check: speaker-embedding similarity of each chunk to a reference take the channel liked
    EX = so.SpeakerEmbeddingExtractor(so.SpeakerEmbeddingExtractorConfig(model=a.spk))
def load16(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, dtype="float32")
def emb(x):
    st = EX.create_stream(); st.accept_waveform(16000, x); st.input_finished(); e = np.array(EX.compute(st)); return e / np.linalg.norm(e)
def spkvec(x): v = np.mean([emb(x[i:i + 160000]) for i in range(0, max(1, len(x) - 160000), 120000)], axis=0); return v / np.linalg.norm(v)
REF = spkvec(load16(a.ref)) if EX else None
def norm(s): s = re.sub(r"[^ء-ي0-9 ]", "", s); return re.sub(r"[ًٌٍَُِّْ]", "", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ة", "ه").replace("ى", "ي")
def heard(path):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, dtype="float32"); out = []
    for i in range(0, len(x), 16000 * 8): s = r.create_stream(); s.accept_waveform(16000, x[i:i + 16000 * 8]); r.decode_stream(s); out.append(s.result.text)
    return " ".join(out), len(x) / 16000
parts, sr = [], 24000; tmp = tempfile.mkdtemp()
for c0 in range(0, len(lines), a.chunk):
    c1 = min(len(lines), c0 + a.chunk) - 1; best = None
    for k in range(a.tries):
        p = os.path.join(tmp, "c%d_%d.wav" % (c0, k))
        res = subprocess.run([sys.executable, os.path.join(H, "tts.py"), a.script, a.style, p, "--model", a.model, "--lines", "%d-%d" % (c0, c1)], capture_output=True, text=True)
        if not os.path.exists(p): print("chunk", c0, "failed:", res.stdout[-200:], res.stderr[-200:]); continue
        h, dur = heard(p); want = " ".join(lines[c0:c1 + 1]); ratio = difflib.SequenceMatcher(None, norm(h), norm(want)).ratio(); cps = len(want.replace(" ", "")) / dur
        sp = float(spkvec(load16(p)) @ REF) if EX else 1.0
        print("chunk %d-%d try %d: %.1fs, %.1f chars/s, text %.2f, voice %.2f" % (c0, c1, k, dur, cps, ratio, sp), flush=True)
        score = ratio + sp
        if best is None or score > best[0]: best = (score, p)
        if ratio >= a.min and cps < 13.5 and sp >= a.minspk: break
    x, sr = sf.read(best[1], dtype="float32"); e = np.abs(x) > .01; s0 = np.argmax(e); s1 = len(x) - np.argmax(e[::-1])
    parts.append(x[max(0, s0 - 1200):min(len(x), s1 + 2400)]); parts.append(np.zeros(int(.8 * sr), "float32"))
sf.write(a.out, np.concatenate(parts), sr); print("wrote", a.out)
