"""«تنوّر عمارة بالشمس إزاي؟» in the «لو» look: index.html = template + one-word captions timed from ../timing.js."""
import os, json, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../_templates")); import en_subs, watermark   # English under the Arabic (../en.txt) and the channel watermark, every video
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
T = json.loads(re.search(r"=\s*(\{.*\})", open(os.path.join(HERE, "../timing.js"), encoding="utf-8").read(), re.S).group(1))
K = set("لوح شمسي بطارية منظّم الشحن خمسمية وات تلاتين درجة للجنوب الإنفرتر ربع خمسة وستين ستاشر ليثيوم حديد فوسفات آلاف سلك أرضي ومبروك".split())
words = []
for i, l in enumerate(lines):
    a, b = T["lines"][i]["start"], T["lines"][i]["end"]
    ws = l.split(" "); wt = [len(w.strip("،.؟!")) + 2 for w in ws]; tot = sum(wt); t = a
    for w, n in zip(ws, wt):
        d = (b - a) * n / tot; clean = w.strip("،.؟!")
        words.append({"w": clean, "a": round(t, 3), "b": round(t + d + (0.25 if w is ws[-1] else 0), 3), "k": clean.lstrip("و") in K or clean in K}); t += d
EN = en_subs.load(os.path.join(HERE, "../en.txt"), len(lines))
en_lines = [{"a": T["lines"][i]["start"], "b": round(T["lines"][i]["end"] + .25, 3), "h": en_subs.html_line(EN[i], "#ffd23a").replace('class="en"', '')} for i in range(len(lines)) if EN and EN[i]]
html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read().replace("/*CAPS*/", "window.WORDS = " + json.dumps(words, ensure_ascii=False) + ";\nwindow.EN_LINES = " + json.dumps(en_lines, ensure_ascii=False) + ";")
html = watermark.apply(html, top=516, theme="scene")   # «إيه الحكاية؟ | @eh.elhekaya99», every video
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("built,", len(lines), "lines,", len(words), "words")
