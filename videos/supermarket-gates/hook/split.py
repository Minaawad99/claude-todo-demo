"""Hook: the Gemini wide shot full screen until the gates fire, then a split screen.
Top: slow push-in on the right gate pedestal flashing. Bottom: slow push-in on the man.
python3 split.py gemini-hook.mp4 hook-split.mp4"""
import subprocess, sys, numpy as np
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
W, H, FPS, T0 = 1080, 1920, 24, 4.75          # T0 = first frame the gates light up
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                     capture_output=True).stdout
frames = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
ease = lambda u: 1 - (1 - min(max(u, 0), 1)) ** 3
def crop(img, cx, cy, w):                      # w wide, 9:8 box (one half of the screen)
    h = w * 8 / 9
    cx, cy = min(max(cx, w / 2), W - w / 2), min(max(cy, h / 2), H - h / 2)   # stay inside the picture: no black strip at the edge
    return img.crop((cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)).resize((W, H // 2), Image.LANCZOS)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                      '-r', str(FPS), '-i', '-', '-i', src, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264',
                      '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', out],
                     stdin=subprocess.PIPE)
for i, f in enumerate(frames):
    t, img = i / FPS, Image.fromarray(f)
    if t < T0:
        k = 1 + 0.04 * ease(t / T0)            # gentle drift in while he walks
        frame = img.resize((round(W * k), round(H * k)), Image.LANCZOS)
        frame = frame.crop(((frame.width - W) // 2, (frame.height - H) // 2,
                            (frame.width - W) // 2 + W, (frame.height - H) // 2 + H))
    else:
        u = ease((t - T0) / 2.6)
        top = crop(img, 905, 905 + 40 * u, 640 - 220 * u)      # right pedestal, lights on
        bot = crop(img, 560 + 50 * u, 1080 - 150 * u, 1080 - 380 * u)  # the man, gate beside him
        frame = Image.new('RGB', (W, H))
        frame.paste(top, (0, 0)); frame.paste(bot, (0, H // 2))
        d = ImageDraw.Draw(frame); d.rectangle((0, H // 2 - 4, W, H // 2 + 4), fill=(20, 20, 22))
        if t - T0 < 0.12:                      # one white flash on the split
            a = 1 - (t - T0) / 0.12
            frame = Image.blend(frame, Image.new('RGB', (W, H), 'white'), 0.6 * a)
    p.stdin.write(np.asarray(frame).tobytes())
p.stdin.close(); p.wait()
