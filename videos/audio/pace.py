#!/usr/bin/env python3
"""Is the narrator's speed steady from the first line to the last? map_timing.py runs it by itself on every new voice.

    python3 videos/audio/pace.py videos/<slug>          # voice.wav + timing.js of an episode
    python3 videos/audio/pace.py voice.wav timing.js    # or any two files

Why: in «غشاء البكارة» the reader sped up by 30 % two lines before the link-in-bio line and stayed fast for 34 seconds.
Every word was right and every caption was on time, so no other check saw it; the user heard it at once.

The speed is syllables per second of talking (pauses left out). Syllables are estimated from the script's letters and words
(fitted on a script counted by hand: about 5 % off on a line, 18 % on an odd one), so one line alone proves nothing. The
verdict takes every stretch of about 9 and about 20 seconds of talking and compares it with the rest of the narration.
In 56 episodes the user was happy with, the worst stretch is typically 14 % (9 s) and 10 % (20 s) away from the rest.
"""
import sys, os, re, json, wave, numpy as np
LIMITS = ((9, 22), (20, 17))              # (seconds of talking in the stretch, % it may differ from the rest)

def syllables(text):
    text = re.sub(r'[\u064B-\u0652\u0640]', '', text); w = re.findall(r'[\u0621-\u064A]+', text)
    return .504 * sum(map(len, w)) + .069 * len(w) + 2.4 * len(re.findall(r'\d', text)) + .4 * len(re.findall(r'[A-Za-z]', text))

def talking(wav, lines):                  # seconds of real talking inside each line
    w = wave.open(wav); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    h, n = int(.01 * sr), int(.025 * sr); c = np.concatenate([[0], np.cumsum(x ** 2)]); i = np.arange(0, len(x) - n, h)
    db = 10 * np.log10((c[i + n] - c[i]) / n + 1e-12); ref = np.percentile(db, 90); out = []
    for l in lines:
        t = db[int(l['start'] * 100):int(l['end'] * 100)] > ref - 26; k = 0
        for q in range(len(t)):          # a gap under 70 ms is part of a word, not a pause
            if t[q]:
                if 0 < k <= 7: t[q - k:q] = True
                k = 0
            else: k += 1
        out.append(max(.05, t.sum() * .01))
    return out

def report(wav, timing, lines=True):      # prints the speed of every line and the verdict; True = steady
    s = open(timing, encoding='utf-8').read(); L = json.loads(s[s.index('{'):s.rindex('}') + 1])['lines']; n = len(L)
    syl, sec = [syllables(l['text']) for l in L], talking(wav, L); ok = True
    clip = [y / t > 18 for y, t in zip(syl, sec)]          # nobody can talk that fast: a real recording plays here and the narrator is silent
    syl, sec = [0 if c else y for c, y in zip(clip, syl)], [0 if c else t for c, t in zip(clip, sec)]; S, T = sum(syl), sum(sec)
    if lines:
        for l, y, t in zip(L, syl, sec): print('%2d  %6.2f-%6.2f  %s' % (l['i'], l['start'], l['end'], '%4.1f  %s' % (y / t, '#' * int(round(y / t * 4))) if t else '   -  (no narrator)'))
    print('narrator speed: %.1f syllables a second' % (S / T))
    for span, limit in LIMITS:
        worst = None
        for a in range(n):
            b = a + 1
            while b < n and sum(sec[a:b]) < span: b += 1
            s1, t1 = sum(syl[a:b]), sum(sec[a:b])
            if t1 < span * .8 or T - t1 < span: continue
            d = 100 * ((s1 / t1) / ((S - s1) / (T - t1)) - 1)
            if worst is None or abs(d) > abs(worst[0]): worst = (d, a, b)
        if worst is None: continue
        d, a, b = worst; bad = abs(d) > limit; ok = ok and not bad
        print('  about %2d s: the stretch furthest from the rest is %.1f-%.1f s (lines %d-%d), %.0f %% %s%s' % (span, L[a]['start'], L[b - 1]['end'], L[a]['i'], L[b - 1]['i'], abs(d), 'faster' if d > 0 else 'slower', '  <-- TOO MUCH (limit %d %%)' % limit if bad else ''))
    print('PACE: ' + ('PASS' if ok else 'FAIL. Take these lines from another take before anything is drawn on this voice.')); return ok

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) == 1: a = [os.path.join(a[0], 'voice.wav'), os.path.join(a[0], 'timing.js')]
    if len(a) != 2: sys.exit(__doc__)
    sys.exit(0 if report(*a) else 1)
