"""Builds the cartoon-panel version of «الفار والبرطمان»: scenes.js = shared helpers + this episode's shots,
index.html = template + captions (words in yellow per line)."""
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../_templates")); import en_subs   # English under the Arabic (../en.txt), every video
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
K = {0: ["فار", "برطمان", "الغطا."], 1: ["ياكل،", "وينام،", "والفتحة"], 2: ["بينزل…", "معاه."], 3: ["حاسس", "بالظبط."], 4: ["الفتحة", "بعيدة"], 5: ["طايلها."],
     6: ["محدش", "حبسه.", "ارتاح"], 7: ["اللينك", "البايو."], 8: ["«من", "بكرة»؟"], 9: ["هتمرن،", "هذاكر،", "الموبايل"], 10: ["يوم…", "أسبوع…", "شهر."],
     11: ["قادر،", "الراحة."], 12: ["البرطمان", "جواه."], 13: ["حياتك", "كلها"], 14: ["بخطوة", "صغيرة"], 15: ["خطوة", "للفتحة"], 16: ["الخطوة", "الصغيرة"]}
for i, ws in K.items():
    for w in ws:
        if w not in lines[i].split(" "): print("keyword not found", i, w)
EN = en_subs.load(os.path.join(HERE, "../en.txt"), len(lines))
data = [{"w": l.split(" "), "k": [w in K.get(i, []) for w in l.split(" ")]} for i, l in enumerate(lines)]
for i, d in enumerate(data): d["en"] = en_subs.html_line(EN[i], "#f2c230") if EN else ""
open(os.path.join(HERE, "scenes.js"), "w", encoding="utf-8").write(open(os.path.join(HERE, "_helpers.js"), encoding="utf-8").read() + open(os.path.join(HERE, "shots.js"), encoding="utf-8").read())
html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read().replace("/*CAPS*/", "window.CAPS = " + json.dumps(data, ensure_ascii=False) + ";")
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("built,", len(lines), "lines")
