"""Builds a «الرسم الهندسي» episode page. Copy this file to videos/<episode>/diagram/ next to episode.py and shots.js, then
run `python3 build.py`. It writes scenes.js (shared helpers + this episode's shots) and index.html (the shared template
with this episode's title, category, summary card and caption data). The page loads ../timing.js and the shared engine.

episode.py sets:
  CFG = {"title": …, "category": …, "outro": <summary-card HTML>, …}
        the channel watermark «إيه الحكاية؟ | @eh.elhekaya99» is always added (../../_templates/watermark.py); "watermark": False only when the user asks
        optional: "libs": extra scripts loaded before scenes.js (default ["../../lib/geo.min.js"], which globe() needs).
        The shared person kit ../../_templates/people/person.js is always loaded first (the user's rule: every person is drawn with it)
        optional: "intro_lines" (how many hook lines before the promise), "promise", "summary", "cta" (line indexes)
        optional: "chunk": about how many words per caption chunk (default 5.5; 3.5 gives the «طب إزاي؟» short-cut pace)
  K   = {line: {word: "o" | "b" | "g" | "u" | "gr" | "o u"}}   key words in the caption / hook:
        o orange (action, danger, heat, numbers) · b blue (water, air, cold, the technical term) · g olive (the named part)
        u underline · gr grey (a line that carries on in the next shot). Words must match the caption text exactly.
  CAPTEXT = {line: "text"}    what the caption shows when it differs from the spoken line (digits: «100,000 فولت»)
  SPLIT   = {line: "part one | part two"}   where to break a line into caption chunks (default: at ، … . ؟ and every ~6 words)
  AT      = {line: [seconds, …]}               the exact start of chunk 2, 3… in voice.wav (default: shared out by text length, which drifts on numbers written in digits)

../en.txt (required, the user's fixed rule): the English subtitle of each script line, one per line, *key words* starred,
  `|` between chunks to match SPLIT. It shows under every caption chunk, the hook and the promise (../../_templates/en_subs.py).
  The summary card (CFG["outro"]) is hand-written HTML: put <span class="en">…</span> under each Arabic point there too.
"""
import os, re, json, html, sys
HERE = os.path.dirname(os.path.abspath(__file__))
TPL = os.path.join(HERE, "../../_templates/sketch")
sys.path.insert(0, os.path.join(TPL, "..")); import en_subs, watermark   # English under the Arabic (../en.txt) and the channel watermark, in every video
CFG, K, CAPTEXT, SPLIT, AT = {}, {}, {}, {}, {}
exec(open(os.path.join(HERE, "episode.py"), encoding="utf-8").read())
lines = [l.strip() for l in open(os.path.join(HERE, "../script.txt"), encoding="utf-8") if l.strip()]
TIMES = json.loads(re.search(r"\{.*\}", open(os.path.join(HERE, "../timing.js"), encoding="utf-8").read(), re.S).group(0))["lines"] if AT else []
n = len(lines)
EN = en_subs.load(os.path.join(HERE, "../en.txt"), n)

def find(pred, default):
    for i, l in enumerate(lines):
        if pred(l): return i
    return default
promise = CFG.get("promise", find(lambda l: "إيه الحكاية" in l and "هشرح" in l, -1))
intro_lines = CFG.get("intro_lines", promise if promise > 0 else 1)
summary = CFG.get("summary", find(lambda l: l.startswith("ودي كانت") or l.startswith("وده كان"), n - 2))
cta = CFG.get("cta", find(lambda l: "قولولنا" in l, n - 1))

def words_html(ws, keys):
    out = []
    for w in ws:
        c = " ".join("k-" + x for x in keys.get(w, "").split())
        out.append('<span class="%s">%s</span>' % (c, html.escape(w)) if c else html.escape(w))
    return " ".join(out)

BREAK = ("،", ",", "…", ".", "؟", "!", ":", "؛")
def chunks_of(i):
    text = CAPTEXT.get(i, lines[i])
    if i in SPLIT: parts = [p.strip().split() for p in SPLIT[i].split("|") if p.strip()]
    else:
        ws, parts, cur = text.split(), [], []
        for j, w in enumerate(ws):
            cur.append(w)
            if w.endswith(BREAK) and len(cur) >= 2 and len(ws) - j - 1 >= 2: parts.append(cur); cur = []
        if cur: parts.append(cur)
        out = []
        for p in parts:   # long chunks: split into pieces of about 5 words
            k = max(1, round(len(p) / CFG.get("chunk", 5.5)))   # CFG["chunk"]: words per caption chunk (3.5 for the short-cut pace)
            size = -(-len(p) // k)
            out += [p[s:s + size] for s in range(0, len(p), size)]
        parts = out
    total = sum(len(" ".join(p)) for p in parts) + len(parts) - 1
    res, pos = [], 0
    for p in parts:
        res.append({"f": round(pos / max(1, total), 4), "h": words_html(p, K.get(i, {}))})
        pos += len(" ".join(p)) + 1
    if i in AT:   # the real start of chunks 2, 3… heard in the voice
        a, b = TIMES[i]["start"], TIMES[i]["end"]; assert len(AT[i]) == len(res) - 1, ("AT and SPLIT differ in line", i)
        for r, x in zip(res[1:], AT[i]): r["f"] = round((x - a) / (b - a), 4)
    if EN:   # the English for each chunk, under it; its *key words* take the colour of the chunk's first Arabic key word
        kc = [next((K.get(i, {})[w] for w in p if w in K.get(i, {})), None) for p in parts]
        for r, h in zip(res, en_subs.chunks(EN[i], [r["f"] for r in res], kc)): r["h"] += h
    return res

for i, ks in K.items():
    shown = CAPTEXT.get(i, lines[i]).split()
    for w in ks:
        if w not in shown: print("keyword not found in line", i, repr(w))

caps = [chunks_of(i) for i in range(n)]
hook = []
for i in range(intro_lines):
    ws, pos, row = CAPTEXT.get(i, lines[i]).split(), 0, []   # digits on the hook card too
    total = len(CAPTEXT.get(i, lines[i]))
    for w in ws:
        c = " ".join("k-" + x for x in K.get(i, {}).get(w, "").split())
        row.append({"w": html.escape(w), "c": c, "f": round(pos / max(1, total), 4)}); pos += len(w) + 1
    hook.append(row)
hookEn = [en_subs.html_line(EN[i], next(iter(K.get(i, {}).values()), None)) if EN else "" for i in range(intro_lines)]
data = {"caps": caps, "hook": hook, "hookEn": hookEn, "introLines": intro_lines, "promise": promise, "summary": summary, "cta": cta, "watermark": ""}   # the page's old #wm slot stays off
chunks = [[c["f"] for c in cs] for cs in caps]

open(os.path.join(HERE, "scenes.js"), "w", encoding="utf-8").write(
    "window.CHUNKS = " + json.dumps(chunks) + ";\n" + open(os.path.join(TPL, "_helpers.js"), encoding="utf-8").read() + "\n" +
    open(os.path.join(HERE, "shots.js"), encoding="utf-8").read())
page = open(os.path.join(TPL, "template.html"), encoding="utf-8").read()
for k, v in [("/*TITLE*/", CFG.get("title", "")), ("/*CATEGORY*/", CFG.get("category", "")), ("/*OUTRO*/", CFG.get("outro", "")),
             ("/*WATERMARK*/", ""), ("<!--PROMISE_EN-->", en_subs.html_line(EN[promise], "o") if EN and promise >= 0 else ""),
             ("/*LIBS*/", "".join('<script src="%s"></script>' % src for src in ["../../_templates/people/person.js", "../../_templates/people/mocap/mocap.js", "../../_templates/people/mocap/clips.js", "../../_templates/link-hook/hook.js"] + [l for l in CFG.get("libs", ["../../lib/geo.min.js"]) if "people/person.js" not in l and "link-hook" not in l])), ("/*DATA*/", "window.DATA = " + json.dumps(data, ensure_ascii=False) + ";")]:
    page = page.replace(k, v)
page = page.replace("#intro .hook { position: absolute; left: 26px; right: 26px;", "#intro .hook { position: absolute; left: 23px; right: 23px;").replace("font: 800 17px/1.6 \"Noto Sans Arabic\"; }\n  #intro .hook span", "font: 800 15.8px/1.65 \"Noto Sans Arabic\"; }\n  #intro .hook span")
page = page.replace("#intro .hook .en { font-size: 11px; margin-top: 8px; }", "#intro .hook .en { font-size: 10.5px; line-height: 1.3; margin-top: 2px; }").replace('id="hookRule" style="top:214px"', 'id="hookRule" style="top:222px"')   # room for two English lines
if CFG.get("watermark") is not False: page = watermark.apply(page, top=445, theme="light", cards={"intro": 596, "outro": 612})   # between the rule and the caption
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(page)
print("built: %d lines, %d caption chunks · hook lines 0-%d · promise %d · summary %d · ask %d"
      % (n, sum(len(c) for c in caps), intro_lines - 1, promise, summary, cta))
