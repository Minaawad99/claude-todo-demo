"""Builds the cartoon-panel version of «لغة الأنوار على الطريق»: scenes.js = shared helpers + this episode's shots,
index.html = template + captions (words in yellow per line)."""
import os, json
HERE = os.path.dirname(os.path.abspath(__file__))
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
K = {0: ["الصحراوي،", "كلمة."], 1: ["تفلّشلك،", "يمين،", "الفلاشر"], 2: ["معناه", "إيه؟"], 4: ["مكتوبة"], 5: ["قدام:", "العالي", "مرتين."], 6: ["حادثة،", "كمين،", "جمل"],
     7: ["هدّي", "السرعة"], 8: ["عندك", "إنت."], 9: ["العالي", "بتعمي"], 10: ["خمس", "ثواني"], 11: ["مية", "كيلو،", "وأربعين", "متر"], 12: ["التابلوه،", "مطفي."],
     13: ["ورا:", "وبتفلّش."], 14: ["مستعجل،", "وسّعلي"], 15: ["الفلاشر", "زحمة", "حادثة،"], 16: ["حوار", "التريلا."], 17: ["اللينك", "البايو."], 18: ["شايف", "كله."],
     19: ["يمين،", "عدّي."], 20: ["شمال،", "استنى،"], 21: ["نصيحة", "ضمان،"], 22: ["بتفلّش", "حارتك"], 23: ["شكراً،", "العفو."], 24: ["كل", "كلمة."]}
for i, ws in K.items():
    for w in ws:
        if w not in lines[i].split(" "): print("keyword not found", i, w)
data = [{"w": l.split(" "), "k": [w in K.get(i, []) for w in l.split(" ")]} for i, l in enumerate(lines)]
open(os.path.join(HERE, "scenes.js"), "w", encoding="utf-8").write(open(os.path.join(HERE, "_helpers.js"), encoding="utf-8").read() + open(os.path.join(HERE, "shots.js"), encoding="utf-8").read())
html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read().replace("/*CAPS*/", "window.CAPS = " + json.dumps(data, ensure_ascii=False) + ";")
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("built,", len(lines), "lines")
