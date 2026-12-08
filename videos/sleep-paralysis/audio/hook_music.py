"""Scary bed for the opening scene only (the user asked for frightening music in this scene of this video).
Synthesized, no samples: a low detuned drone that swells, a dissonant high cluster with tremolo once he can't move,
a heartbeat that speeds up, footsteps as the figure walks, a rising swell into a low hit when it sits on his chest,
then a fast fade before «إيه الحكاية؟». python3 hook_music.py out.wav [dur]"""
import numpy as np, sys, wave
SR = 48000; D = float(sys.argv[2]) if len(sys.argv) > 2 else 9.0; n = int(SR * D); t = np.arange(n) / SR
def env(a, b, c=None, d=None):   # 0 before a, ramp a→b, hold, ramp c→d to 0
    e = np.clip((t - a) / max(b - a, 1e-3), 0, 1)
    if c is not None: e *= np.clip((d - t) / max(d - c, 1e-3), 0, 1)
    return e
rng = np.random.default_rng(7); L = np.zeros(n); R = np.zeros(n)
# drone: E1 + a quarter-tone above + the octave, slow beating
dr = sum(np.sin(2 * np.pi * f * t + p) * a for f, p, a in [(41.2, 0, 1), (42.4, 1, .8), (82.4, 2, .35), (61.7, .5, .25)])
dr *= (.55 + .45 * np.sin(2 * np.pi * .23 * t)) * env(0, 1.5, 8.4, 8.95) * (1 + .6 * env(6.6, 7.2))
L += .22 * dr; R += .22 * dr
# high dissonant cluster (minor seconds) with tremolo, from the strain
cl = sum(np.sin(2 * np.pi * f * t * (1 + .002 * np.sin(2 * np.pi * 5.5 * t))) for f in (1244.5, 1318.5, 1396.9))
cl *= (.6 + .4 * np.sin(2 * np.pi * 7 * t)) * env(2.6, 4.5, 8.3, 8.8)
L += .018 * cl; R += .014 * np.roll(cl, 400)
# breathy noise pad, band-limited by smoothing
nz = rng.standard_normal(n); k = np.ones(60) / 60; nz = np.convolve(nz, k, 'same') - np.convolve(nz, np.ones(600) / 600, 'same')
L += .25 * nz * env(.5, 3, 8.3, 8.9); R += .25 * np.roll(nz, 900) * env(.5, 3, 8.3, 8.9)
# heartbeat: lub-dub, 66 → 118 bpm
def thump(at, f0, a, dec=14):
    m = t >= at; x = np.zeros(n); u = t[m] - at; x[m] = a * np.sin(2 * np.pi * (f0 - 18 * u) * u) * np.exp(-u * dec); return x
tt, beat = 0.9, 0
while tt < 8.5:
    bpm = 66 + 52 * min(1, max(0, (tt - 1) / 6.5)); hb = thump(tt, 58, .55) + thump(tt + .16, 52, .38)
    L += hb; R += hb; tt += 60 / bpm
# footsteps while it walks (5.5–6.9): soft heavy thuds with a creak
for i, at in enumerate(np.arange(5.55, 6.9, .46)):
    s = thump(at, 90, .35, 30) + .05 * rng.standard_normal(n) * env(at, at + .005, at + .02, at + .09)
    cr = np.sin(2 * np.pi * (600 + 300 * np.sin(2 * np.pi * 9 * t)) * t) * env(at + .03, at + .06, at + .2, at + .35) * .03
    L += (s + cr) * (.8 if i % 2 else 1); R += (s + cr) * (1 if i % 2 else .8)
# riser 5.6 → 6.95, then the hit as it sits
sw = np.sin(2 * np.pi * np.cumsum(200 + 1800 * env(5.6, 6.95) ** 2) / SR) * env(5.6, 6.95, 6.95, 7.0) * .05
rs = nz * env(5.8, 6.95, 6.95, 7.0) * .5
L += sw + rs; R += sw + rs
hit = thump(6.98, 46, 1.0, 3.5) + .4 * rng.standard_normal(n) * env(6.98, 6.985, 7.0, 7.4) * np.exp(-np.clip(t - 6.98, 0, None) * 6)
L += hit; R += hit
# master: fade out before the bumper, soft clip, -1 dBFS peak
fo = np.clip((8.95 - t) / .45, 0, 1); L *= fo; R *= fo
st = np.stack([L, R], 1); st = np.tanh(st * 1.1); st *= .89 / np.abs(st).max()
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print(sys.argv[1], D)
