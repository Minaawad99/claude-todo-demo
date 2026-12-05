# check.py pose.png pose.cfg.json out.png — draws the cfg's part polygons (red), pivots (green), eyes (blue) and the skin
# sample (magenta) on the drawing: every head box must hold the whole head and its hair, every arm box the whole forearm and hand.
import sys, json
from PIL import Image, ImageDraw
im = Image.open(sys.argv[1]).convert('RGB'); c = json.load(open(sys.argv[2])); d = ImageDraw.Draw(im)
for k, p in c["parts"].items():
    d.polygon([tuple(q) for q in p["poly"]], outline=(255, 0, 0)); x, y = p["pivot"]; d.ellipse([x - 8, y - 8, x + 8, y + 8], fill=(0, 200, 0))
    d.text((p["poly"][0][0] + 4, p["poly"][0][1] + 4), k, fill=(255, 0, 0))
for x, y in c.get("eyes") or []: d.ellipse([x - 6, y - 6, x + 6, y + 6], outline=(0, 0, 255), width=3)
x, y = c["skinAt"]; d.rectangle([x - 6, y - 6, x + 6, y + 6], outline=(255, 0, 255), width=3)
im.save(sys.argv[3])
