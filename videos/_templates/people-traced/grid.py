# grid.py pose.png out.png — the drawing with a labelled grid in its OWN pixel coordinates (lines every 20, labels every 100),
# to read the polygons, pivots and eye points for the rig's .cfg.json. Then check them with check.py before tracing.
import sys
from PIL import Image, ImageDraw
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im); W, H = im.size
for x in range(0, W, 20): d.line([(x, 0), (x, H)], fill=(0, 140, 255) if x % 100 == 0 else (205, 225, 255), width=1)
for y in range(0, H, 20): d.line([(0, y), (W, y)], fill=(0, 140, 255) if y % 100 == 0 else (205, 225, 255), width=1)
for x in range(0, W, 100):
    for y in range(0, H, 100): d.text((x + 2, y + 2), "%d,%d" % (x, y), fill=(255, 0, 0))
im.save(sys.argv[2])
