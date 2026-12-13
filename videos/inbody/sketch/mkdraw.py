# joins draw_a.js, _base.js and draw_b.js into draw.js (the one drawing module the review page and the shots load)
import re, pathlib
d = pathlib.Path(__file__).parent
def inc(m): return (d / m.group(1)).read_text()
s = (d / "draw_a.js").read_text()
for _ in range(2): s = re.sub(r"^//=include (\S+)$", inc, s, flags=re.M)
(d / "draw.js").write_text(s)
print("draw.js", len(s))
