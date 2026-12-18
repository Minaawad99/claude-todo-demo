"""Builds «الغواصة تايتن» in the «القصة 2D» look: scenes.js = shots.js (drawings come from draw.js), index.html = template +
captions with the English line from ../en.txt. Real-clip lines (TIMING lines with "clip") already carry their «…»."""
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../_templates")); import en_subs
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
K = {0: ['الألعاب'], 1: ['حقيقي…', 'تايتن،'], 2: ['تمنتاشر', 'يونيو'], 3: ['تيتانيك', 'أربعة', 'كيلو'], 4: ['بميتين', 'وخمسين', 'ألف'], 5: ['ما', 'بتغرقش.'], 6: ['ساعة', 'ونص…', 'أربع', 'أيام؟'], 7: ['معروفة'], 8: ['ساعة', 'بساعة.'], 9: ['ستوكتون', 'راش.'], 10: ['الناس', 'العادية'], 11: ['الكربون،', 'التيتانيوم.'], 12: ['مفيش', 'كراسي.'], 13: ['برا…', 'جوه.'], 14: ['الدراع', 'البلايستيشن.'], 15: ['مش', 'آمنة…', 'واترفد.'], 16: ['جمجمة…'], 17: ['«ما', 'بتغرقش».'], 18: ['افتكروا'], 19: ['الابتكار', 'الأمان.'], 20: ['الأمان', 'إهدار».'], 21: ['طقّة'], 22: ['اتغيرت…', 'عادي.'], 23: ['تمانية', 'ونص'], 24: ['نارجوليه،'], 25: ['الفضاء'], 26: ['سليمان،', 'تسعتاشر'], 27: ['خايف…', 'الأب،'], 28: ['روبيك…', 'جينيس.'], 29: ['لابنها.'], 30: ['تسعة', 'وتمنتاشر'], 31: ['تمام', 'هنا.'], 32: ['«رمينا', 'تقلين».'], 33: ['اختفت.'], 34: ['تخيّل', 'ساكتة.'], 35: ['التنازلي'], 36: ['البايو.'], 38: ['ستة', 'وتسعين'], 39: ['الساعات.'], 40: ['خبط', 'بأمل.'], 42: ['بحث', 'وإنقاذ…'], 43: ['الخميس،', 'وروبوت'], 44: ['حطام…'], 46: ["حطام", "لانتشال.»"], 47: ['اتهرست', 'الثانية.'], 48: ['لحظة…'], 49: ['البحرية', 'أول', 'يوم.'], 50: ['أربع', 'أيام.'], 51: ['بتغرقش»؟', 'اتدفنت'], 52: ['تتمنع…', 'للنيابة.'], 53: ['إهدار»…', 'التمن.'], 54: ['المكعب.'], 55: ['حكاية', 'إيه']}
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
