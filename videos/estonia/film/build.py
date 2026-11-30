"""Builds «إستونيا» in the «القصة 2D» look: scenes.js = helpers + shots, index.html = template + captions.
Lines that are the real recording (TIMING lines with "clip") are shown in «…»."""
import os, json, re
HERE = os.path.dirname(os.path.abspath(__file__))
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
T = json.loads(open(os.path.join(HERE, "../timing.js"), encoding="utf-8").read().split("=", 1)[1].rstrip().rstrip(";"))
CAPTEXT = {}
K = {0: ["ماي", "داي!"], 1: ["حقيقي…"], 2: ["تمانية", "وعشرين", "سبتمبر"], 3: ["تسعمية", "تسعة", "وتمانين"], 4: ["ساعة…"], 5: ["نفس", "الباب."], 11: ["افتكروا"], 14: ["عاصفة."], 20: ["اتكسرت."], 22: ["بالأطنان."], 27: ["عشرين،", "تلاتين"], 29: ["النور", "قطع."], 31: ["البايو."], 33: ["اتقلبت،"], 38: ["بيموتوا…", "بيناموا."], 40: ["مية", "سبعة", "وتلاتين"], 41: ["تمنمية", "وخمسين"], 45: ["مقبرة،"], 46: ["الباب."], 48: ["السلام"], 49: ["حكاية", "إيه"]}
data = []
for i, l in enumerate(lines):
    ws = CAPTEXT.get(i, l).split(" ")
    for w in K.get(i, []):
        if w not in ws: print("keyword not found", i, w)
    k = [w in K.get(i, []) for w in ws]
    if T["lines"][i].get("clip"): ws = ["«" + ws[0]] + ws[1:]; ws[-1] += "»"
    data.append({"w": ws, "k": k})
open(os.path.join(HERE, "scenes.js"), "w", encoding="utf-8").write(open(os.path.join(HERE, "_helpers.js"), encoding="utf-8").read() + "".join(open(os.path.join(HERE, n), encoding="utf-8").read() for n in ["_base.js", "_es_helpers.js", "_es.js", "_tail.js"]))
html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read().replace("/*CAPS*/", "window.CAPS = " + json.dumps(data, ensure_ascii=False) + ";")
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("built,", len(lines), "lines")
