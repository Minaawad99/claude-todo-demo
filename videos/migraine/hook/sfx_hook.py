"""Sound effects for the hook, synthesized (no music): heartbeat thumps at the temple, ice clinks, towel swish,
a whoosh to the neck, a soft press and frost crackle, a cold shimmer rising up the artery. Then mixed under voice.wav.
python3 sfx_hook.py voice.wav out.wav"""
import numpy as np, subprocess, sys, wave
SR = 48000; DUR = 7.0
out = np.zeros(int(SR * DUR))
rng = np.random.default_rng(3)
def put(sig, t, g=1.0):
    i = int(t * SR); n = min(len(sig), len(out) - i); out[i:i + n] += sig[:n] * g
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for k in range(len(x)): s = (1 - a) * x[k] + a * s; y[k] = s
    return y
def thump(f=52, d=0.12):
    n = int(0.45 * SR); t = np.arange(n) / SR
    f_t = f * (1 + 1.2 * np.exp(-t / 0.02)); ph = 2 * np.pi * np.cumsum(f_t) / SR
    return np.sin(ph) * env(n, 0.004, d)
def heartbeat(): return thump(55, 0.11) + np.concatenate([np.zeros(int(0.16 * SR)), 0.7 * thump(48, 0.1)])[:int(0.45 * SR)]
beats = [0.05, 0.62, 1.2, 1.75, 2.3, 2.85, 3.4, 3.95]
for k, t in enumerate(beats): put(heartbeat(), t, 0.9 if t < 3.2 else 0.5)
def clink(f):
    n = int(0.5 * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * m * t + rng.random() * 6) * (0.6 / m) * np.exp(-t / (0.09 / m ** 0.5)) for m in (1, 2.76, 5.4, 8.9))
    return s * env(n, 0.001, 0.2)
for t in [1.58, 1.66, 1.71, 1.8, 1.9, 2.02]: put(clink(rng.uniform(2300, 3600)), t, 0.22)
def noise_swell(dur, fc0, fc1, a, d, g=1.0):
    n = int(dur * SR); x = rng.standard_normal(n)
    # sweep by mixing two low-passed versions
    lo = lowpass(x, fc0); hi = lowpass(x, fc1); w = np.linspace(0, 1, n)
    y = lo * (1 - w) + hi * w
    t = np.arange(n) / SR; e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** a * np.exp(-t / d) if d else np.sin(np.pi * t / dur) ** a
    return y * e * g / (np.abs(y).max() + 1e-9)
put(noise_swell(0.75, 900, 2500, 1.2, 0), 2.12, 0.35)          # towel wraps
put(noise_swell(0.9, 400, 1800, 1.6, 0), 3.2, 0.45)            # pack flies to the neck
put(thump(70, 0.07), 4.28, 0.6)                                  # soft press
n = int(1.2 * SR); cr = (rng.random(n) < 0.004) * rng.standard_normal(n); cr = cr - lowpass(cr, 3000)
put(cr * np.exp(-np.arange(n) / SR / 0.5), 4.3, 0.9)            # frost crackle
put(noise_swell(1.0, 3000, 7000, 1.0, 0.6), 4.3, 0.12)          # frost hiss
# cold shimmer rising up the artery: a glassy rising tone + airy noise
n = int(1.3 * SR); t = np.arange(n) / SR
f = 700 * 2 ** (1.6 * t / 1.3); ph = 2 * np.pi * np.cumsum(f) / SR
sh = (np.sin(ph) + 0.5 * np.sin(2.01 * ph) + 0.3 * np.sin(3.02 * ph)) * np.sin(np.pi * t / 1.3) ** 1.5
put(sh * 0.09, 5.35); put(noise_swell(1.3, 2500, 8000, 1.5, 0), 5.35, 0.12)
put(clink(4200), 6.3, 0.15)
out = np.tanh(out * 1.2) * 0.8
sf = "/tmp/claude-0/sfx_hook.wav"
with wave.open(sf, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[1], "-i", sf, "-filter_complex",
    "[0]aresample=48000,apad=whole_dur=7[v];[1]volume=0.55[s];[v][s]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5",
    "-ar", "48000", "-ac", "2", sys.argv[2]], check=True)
print("ok", sys.argv[2])
