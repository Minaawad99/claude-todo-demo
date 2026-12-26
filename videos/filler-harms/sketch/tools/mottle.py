"""Makes ../mottle.js: the blue-violet net that comes up in skin when its artery is shut (livedo), as a small see-through picture.
The dark lines sit where the areas fed by neighbouring small arteries meet, so it is drawn as the borders of cells round scattered points,
bent by smooth noise and broken up. Run: python3 tools/mottle.py"""
import base64, io, os
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(11); W, H = 440, 330
def noise(cell, seed):
    r = np.random.default_rng(seed); g = r.random((H // cell + 3, W // cell + 3)); y, x = np.mgrid[0:H, 0:W] / cell; i, j = y.astype(int), x.astype(int); u, v = y - i, x - j; u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
    return (g[i, j] * (1 - v) + g[i, j + 1] * v) * (1 - u) + (g[i + 1, j] * (1 - v) + g[i + 1, j + 1] * v) * u
y, x = np.mgrid[0:H, 0:W].astype(float); x2 = x + 34 * (noise(46, 1) - .5) + 13 * (noise(15, 2) - .5); y2 = y + 34 * (noise(46, 3) - .5) + 13 * (noise(15, 4) - .5)
P = []; k = 0
while len(P) < 150 and k < 9000:
    k += 1; q = rng.random(2) * [W + 60, H + 60] - 30
    if all(np.hypot(*(q - p)) > 27 for p in P): P.append(q)
D = np.sort(np.stack([np.hypot(x2 - p[0], y2 - p[1]) for p in P]), axis=0); edge = D[1] - D[0]
w = 3.2 + 7.5 * noise(38, 5); line = np.clip(1 - edge / w, 0, 1) ** .8 * np.clip(1.75 * noise(52, 6) - .18, 0, 1); haze = np.clip(1.5 * noise(60, 7) - .35, 0, 1) * .34
a = np.clip(line * .92 + haze, 0, 1); im = Image.fromarray((a * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6)); a = np.asarray(im) / 255.
m = noise(64, 8)[..., None]; col = np.array([112, 58, 138]) * (1 - m) + np.array([140, 52, 92]) * m
out = Image.fromarray(np.dstack([col, a * 255]).astype('uint8'), 'RGBA'); b = io.BytesIO(); out.quantize(96, method=Image.Quantize.FASTOCTREE).save(b, 'PNG', optimize=True)
js = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mottle.js'); open(js, 'w').write('// made by tools/mottle.py: the net of dark blood under skin that is losing its supply, %d x %d\nvar MOTTLE = "data:image/png;base64,%s";\n' % (W, H, base64.b64encode(b.getvalue()).decode())); print(len(b.getvalue()), 'bytes'); bg = Image.new('RGB', (W, H), '#e9bb9b'); bg.paste(out, (0, 0), out); bg.save(os.environ.get('SEE', '/dev/null'), 'PNG') if os.environ.get('SEE') else None
