"""landing-src.html → landing.html with the pictures inlined (Gumroad blocks outside images): python3 make_landing.py"""
import base64, os, subprocess, tempfile
H = os.path.dirname(os.path.abspath(__file__))
def b64(path, width):
    with tempfile.NamedTemporaryFile(suffix=".jpg") as t:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vf", f"scale={width}:-1", "-q:v", "5", t.name], check=True)
        return "data:image/jpeg;base64," + base64.b64encode(open(t.name, "rb").read()).decode()
s = open(os.path.join(H, "landing-src.html"), encoding="utf-8").read()
s = s.replace("IMG_COVER", b64(os.path.join(H, "cover.jpg"), 420))
for f in ["f00", "f01", "f04", "f22"]:
    s = s.replace("IMG_" + f.upper(), b64(os.path.join(H, "guide/img", f + ".jpg"), 360))
open(os.path.join(H, "landing.html"), "w", encoding="utf-8").write(s)
print("landing.html", round(len(s) / 1024), "KB")
