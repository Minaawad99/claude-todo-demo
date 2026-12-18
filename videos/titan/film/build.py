"""Builds «الغواصة تايتن» in the «القصة 2D» look: scenes.js = shots.js (drawings come from draw.js), index.html = template +
captions with the English line from ../en.txt. Real-clip lines (TIMING lines with "clip") already carry their «…»."""
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../_templates")); import en_subs
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
K = {0: ['الألعاب'], 1: ['حقيقي…', 'تايتن،'], 2: ['تمنتاشر', 'يونيو'], 3: ['تيتانيك', 'أربعة', 'كيلو'], 4: ['بميتين', 'وخمسين', 'ألف'], 5: ['ما', 'بتغرقش.'], 6: ['ساعة', 'ونص…', 'أربع', 'أيام؟'], 7: ['معروفة'], 8: ['ساعة', 'بساعة.'], 9: ['ستوكتون', 'راش.'], 10: ['الناس', 'العادية'], 11: ['الكربون،', 'التيتانيوم.'], 12: ['مفيش', 'كراسي.'], 13: ['برا…', 'جوه.'], 14: ['الدراع', 'البلايستيشن.'], 15: ['مش', 'آمنة…', 'واترفد.'], 16: ['جمجمة…'], 17: ['«ما', 'بتغرقش».'], 18: ['افتكروا'], 19: ['الابتكار', 'الأمان.'], 20: ['تلفزيوني:'], 21: ['إهدار.', 'سريرك.»'], 22: ['طقّة'], 23: ['اتغيرت…', 'عادي.'], 24: ['تمانية', 'ونص'], 25: ['نارجوليه،'], 26: ['الفضاء'], 27: ['سليمان،', 'تسعتاشر'], 28: ['خايف…', 'الأب،'], 29: ['روبيك…', 'جينيس.'], 30: ['لابنها.'], 31: ['تسعة', 'وتمنتاشر'], 32: ['تمام', 'هنا.'], 33: ['«رمينا', 'تقلين».'], 34: ['اختفت.'], 35: ['تخيّل', 'ساكتة.'], 36: ['التنازلي'], 37: ['البايو.'], 39: ['ستة', 'وتسعين'], 40: ['الساعات.'], 41: ['خبط', 'بأمل.'], 43: ['بحث', 'وإنقاذ…'], 44: ['الخميس،', 'وروبوت'], 45: ['حطام…'], 47: ['حطام', 'لانتشال.»'], 48: ['اتهرست', 'الثانية.'], 49: ['لحظة…'], 50: ['البحرية', 'أول', 'يوم.'], 51: ['أربع', 'أيام.'], 52: ['بتغرقش»؟', 'اتدفنت'], 53: ['تتمنع…', 'للنيابة.'], 54: ['إهدار»…', 'التمن.'], 55: ['المكعب.'], 56: ['حكاية', 'إيه']}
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
