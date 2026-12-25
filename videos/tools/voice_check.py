"""Does the narrator keep one voice from start to end? The text-to-speech model can drop in pitch and energy part-way through a take
(«الصوابع»: 170 Hz until second 24, then 106-125 Hz; the user heard it at once). Run it on every take, before building anything on it:
  python3 tools/voice_check.py <episode>/voice-raw.wav [more takes…]        numpy only, a few seconds; exit code 1 if a take drifts
Prints the median pitch and loudness of every 9 s. DRIFT = everything after the first 18 s sits over 10% away from it, or some 27 s
stretch sits over 15% away. Then record again (two takes at once) and keep the steadiest one. Good takes measured: +2% and +8%.
It cannot hear an accent: transcribe the take too, and send the user the voice alone when in doubt."""
import sys, wave, numpy as np


def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    return x.reshape(-1, w.getnchannels()).mean(1), w.getframerate()


def pitch(s, sr):
    n, out = int(.04 * sr), []
    for i in range(0, len(s) - n, int(.01 * sr)):
        a = s[i:i + n]
        if np.sqrt((a * a).mean()) < .02: continue
        a = a - a.mean(); r = np.fft.irfft(abs(np.fft.rfft(a * np.hanning(n), 4 * n)) ** 2); r /= r[0]
        lo, hi = int(sr / 330), int(sr / 70); k = lo + np.argmax(r[lo:hi])
        if r[k] > .45: out.append(sr / k)
    return np.median(out) if out else np.nan


bad = False
for p in sys.argv[1:]:
    x, sr = load(p); T = len(x) / sr; W = [x[int(a * sr):int((a + 9) * sr)] for a in np.arange(0, max(T - 6, 1), 9)]
    F = np.array([pitch(w, sr) for w in W]); V = [20 * np.log10(np.sqrt((w[abs(w) > .02] ** 2).mean())) for w in W]
    ref = np.nanmean(F[:2]); rest = 100 * (np.nanmean(F[2:]) / ref - 1) if len(F) > 2 else 0
    run = [100 * (np.nanmean(F[i:i + 3]) / ref - 1) for i in range(2, len(F) - 2)]; worst = max(run, key=abs) if run else 0
    drift = abs(rest) > 10 or abs(worst) > 15; bad |= drift
    print("%s  %.0f s\n  pitch Hz " % (p, T) + " ".join("%4.0f" % f for f in F) + "\n  level dB " + " ".join("%4.0f" % v for v in V))
    print("  rest vs first 18 s %+.0f%%, worst 27 s %+.0f%%  → %s" % (rest, worst, "DRIFT: record it again" if drift else "steady"))
sys.exit(1 if bad else 0)
