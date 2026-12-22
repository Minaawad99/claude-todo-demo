"""Final assembly of «بوابات السوبر ماركت»: the 2D «اسكتش» render (sketch/index.html → base.mp4, with the mix) plus
  - the hook: the Gemini split-screen clip (hook/hook-split.mp4) full screen for lines 0–2, the hook captions over it
    (hook/hook_caps.js), crossfading into the bumper;
  - the six Blender shots laid into the panel (990×1215 at 45,45), each retimed so its labels land on the words that
    name them: CLIPS below map a source frame to an episode second, frames are blended between neighbours when slowed.
The panel frames come from blender/compose_*.js with PANEL=1 (graph paper matched to the 2D panels).

python3 assemble.py <base.mp4> <panel_root> <hook_caps_dir> <out.mp4>
  panel_root holds p1 … p6 (the composed panel frames, 0001.png … at 30 fps)."""
import sys, os, json, subprocess, functools
import numpy as np
from PIL import Image

BASE, PR, HC, OUT = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 60
PX, PY, PW, PH = 45, 45, 990, 1215
XF = 0.45   # crossfade (s), the template's own

# segments of Blender in the panel: a list of clips, each (shot, [(source frame, episode second), …]).
# Inside a segment the clips crossfade; at the ends the overlay fades in / out over the 2D shot change.
SEG = [
    [(1, [(1, 9.5), (50, 13.0), (92, 14.6), (110, 16.42)])],
    [(1, [(110, 20.52), (130, 21.6), (160, 25.5), (168, 26.3), (190, 27.86)]),
     (2, [(1, 27.86), (15, 31.0), (80, 33.8), (118, 35.4), (152, 38.7), (178, 40.62)]),
     (3, [(1, 40.62), (50, 42.3), (148, 46.6)]),
     (2, [(185, 46.6), (208, 47.4), (235, 49.74)]),
     (3, [(148, 49.74), (215, 52.2), (240, 53.67)])],
    [(4, [(1, 58.51), (47, 59.7), (76, 61.7), (150, 68.91)])],
    [(4, [(84, 71.48), (150, 75.62), (160, 76.2), (256, 78.7), (300, 79.73)]),
     (5, [(1, 79.73), (56, 81.9), (82, 83.0), (140, 84.57), (160, 85.1), (205, 86.4), (270, 88.96)]),
     (6, [(1, 88.96), (30, 91.2), (70, 91.9), (178, 92.72), (270, 93.88)])],
]
NF = {k: len([f for f in os.listdir(os.path.join(PR, 'p%d' % k)) if f.endswith('.png')]) for k in range(1, 7)}

@functools.lru_cache(maxsize=48)
def src(k, n):
    n = max(1, min(NF[k], n))
    return np.asarray(Image.open(os.path.join(PR, 'p%d' % k, '%04d.png' % n)).convert('RGB'), dtype=np.float32)

def frame_at(k, keys, t):   # the clip's picture at episode time t: piecewise-linear source frame, blended between neighbours
    if t <= keys[0][1]: fr = keys[0][0]
    elif t >= keys[-1][1]: fr = keys[-1][0]
    else:
        for (f0, t0), (f1, t1) in zip(keys, keys[1:]):
            if t0 <= t <= t1: fr = f0 + (f1 - f0) * (t - t0) / (t1 - t0); break
    a = int(np.floor(fr)); w = fr - a
    return src(k, a) if w < 0.02 else src(k, a) * (1 - w) + src(k, a + 1) * w

def ease(x): x = min(1, max(0, x)); return 4 * x * x * x if x < .5 else 1 - (-2 * x + 2) ** 3 / 2

def panel_at(t):   # (rgb, alpha) of the Blender overlay at time t, or None
    for seg in SEG:
        a, b = seg[0][1][0][1], seg[-1][1][-1][1]
        if not (a <= t < b + XF): continue
        op = min(ease((t - a) / XF), 1 - ease((t - b) / XF)) if t >= b else ease((t - a) / XF)
        # which clip; crossfade into the next clip over XF after its start
        for i, (k, keys) in enumerate(seg):
            c0, c1 = keys[0][1], keys[-1][1]
            if c0 <= t < c1 or (i == len(seg) - 1):
                img = frame_at(k, keys, t)
                if i > 0 and t < c0 + XF:
                    pk, pkeys = seg[i - 1]; x = ease((t - c0) / XF)
                    img = frame_at(pk, pkeys, t) * (1 - x) + img * x
                return img, op
    return None

# ── the hook ──
hook = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'hook/hook-split.mp4'), '-vf', 'fps=60,scale=1080:1920',
                         '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
HOOK_END = 7.5   # the promise line: the bumper takes over
WORDS = json.load(open(os.path.join(HC, 'words.json')))
_tj = open(os.path.join(HERE, 'timing.js'), encoding='utf-8').read(); TL = json.loads(_tj[_tj.index('{'):_tj.rindex('}') + 1])['lines']
lines_t = [[TL[i]['start'], TL[i + 1]['start'] if i < 2 else HOOK_END] for i in range(3)]   # lines 0–2, each until the next starts
@functools.lru_cache(maxsize=64)
def cap(i, k):
    im = np.asarray(Image.open(os.path.join(HC, 'L%d_%d.png' % (i, k))).convert('RGBA'), dtype=np.float32)
    return im[..., :3], im[..., 3:] / 255
CY = 1330   # captions low on the frame (text ends near y 1760, above the apps' own buttons), clear of the man's face and the gates' lights
def hook_caps(t, img):
    for i, (s, e) in enumerate(lines_t):
        if not (s - 0.05 <= t < e): continue
        ws = WORDS[str(i)]; k = sum(1 for w in ws if w <= t)
        rgb, al = cap(i, k)
        x = ease((t - ws[k - 1]) / 0.22) if k > 0 else 1   # the newest word fades in over 0.22 s
        if k > 0 and x < 1:
            r0, a0 = cap(i, k - 1); rgb = r0 * (1 - x) + rgb * x; al = a0 * (1 - x) + al * x
        fo = 1 - ease((t - (e - 0.15)) / 0.15)   # out just before the next line
        al = al * fo
        reg = img[CY:CY + 460]
        img[CY:CY + 460] = reg * (1 - al) + rgb * al
        return img
    return img

dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', BASE, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H), '-r', str(FPS), '-i', '-',
                        '-i', BASE, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'medium',
                        '-crf', '16', '-pix_fmt', 'yuv420p', '-g', str(FPS * 2), '-c:a', 'copy', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
n, FS = 0, W * H * 3
hook_last = None
while True:
    buf = dec.stdout.read(FS)
    if len(buf) < FS: break
    t = n / FPS
    img = np.frombuffer(buf, np.uint8).reshape(H, W, 3).astype(np.float32)
    if t < HOOK_END + XF:
        hb = hook.stdout.read(FS)
        if len(hb) == FS: hook_last = np.frombuffer(hb, np.uint8).reshape(H, W, 3).astype(np.float32)
        if hook_last is not None:
            hv = hook_caps(t, hook_last.copy())
            x = 1 - ease((t - HOOK_END) / XF) if t >= HOOK_END else 1
            img = img * (1 - x) + hv * x
    p = panel_at(t)
    if p is not None:
        rgb, op = p
        reg = img[PY:PY + PH, PX:PX + PW]
        img[PY:PY + PH, PX:PX + PW] = reg * (1 - op) + rgb * op
    enc.stdin.write(np.clip(img + 0.5, 0, 255).astype(np.uint8).tobytes())
    n += 1
    if n % 600 == 0: print('frame', n, flush=True)
enc.stdin.close(); enc.wait(); hook.kill()
print('done', n, 'frames')
