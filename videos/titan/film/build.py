"""Builds «الغواصة تايتن» in the «القصة 2D» look: scenes.js = shots.js (drawings come from draw.js), index.html = template +
captions with the English line from ../en.txt. Real-clip lines (TIMING lines with "clip") already carry their «…»."""
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../_templates")); import en_subs
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
K = {0: ["الأمان", "إهدار.»"], 1: ["حقيقي…", "تايتن،"], 2: ["تمنتاشر", "يونيو"], 3: ["تيتانيك", "أربعة", "كيلو"], 4: ["بميتين", "وخمسين", "ألف"], 5: ["ما", "بتغرقش."],
     6: ["ساعة", "ونص…", "أربع", "أيام؟"], 7: ["معروفة"], 8: ["ساعة", "بساعة."], 9: ["ستوكتون", "راش."], 10: ["الناس", "العادية"], 11: ["الكربون،", "التيتانيوم."],
     12: ["مفيش", "كراسي."], 13: ["برا…", "جوه."], 14: ["ألعاب", "البلايستيشن."], 15: ["مش", "آمنة…", "واترفد."], 16: ["جمجمة…"], 17: ["«ما", "بتغرقش»."],
     18: ["افتكروا"], 19: ["الابتكار", "الأمان."], 20: ["طقّة"], 21: ["اتغيرت…", "عادي."], 22: ["تمانية", "ونص"], 23: ["نارجوليه،"], 24: ["الفضاء"],
     25: ["سليمان،", "تسعتاشر"], 26: ["خايف…", "الأب،"], 27: ["روبيك…", "جينيس."], 28: ["لابنها."], 29: ["تسعة", "وتمنتاشر"], 30: ["تمام", "هنا."],
     31: ["«رمينا", "تقلين»."], 32: ["اختفت."], 33: ["تخيّل", "ساكتة."], 34: ["التنازلي"], 35: ["البايو."], 37: ["ستة", "وتسعين"], 38: ["الساعات."],
     39: ["خبط", "بأمل."], 41: ["بحث", "وإنقاذ…"], 42: ["الخميس،", "وروبوت"], 43: ["حطام…"], 45: ["غرفة", "الضغط…"], 46: ["اتهرست", "الثانية."],
     47: ["لحظة…"], 48: ["البحرية", "أول", "يوم."], 49: ["أربع", "أيام."], 50: ["بتغرقش»؟", "اتدفنت"], 51: ["تتمنع…", "للنيابة."], 52: ["التمن."], 53: ["المكعب."],
     54: ["حكاية", "إيه"]}
for i, ws in K.items():
    for w in ws:
        if w not in lines[i].split(" "): print("keyword not found", i, w)
EN = en_subs.load(os.path.join(HERE, "../en.txt"), len(lines))
data = [{"w": l.split(" "), "k": [w in K.get(i, []) for w in l.split(" ")]} for i, l in enumerate(lines)]
for i, d in enumerate(data): d["en"] = en_subs.html_line(EN[i], "#f2c230") if EN else ""
open(os.path.join(HERE, "scenes.js"), "w", encoding="utf-8").write(open(os.path.join(HERE, "shots.js"), encoding="utf-8").read())
html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read().replace("/*CAPS*/", "window.CAPS = " + json.dumps(data, ensure_ascii=False) + ";")
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("built,", len(lines), "lines")
