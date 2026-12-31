# «أول خطوة» — why holding a child's hands up high does not teach them to walk. «اسكتش» episode (see .claude/skills/sketch/SKILL.md)
CFG = {
    "title": "ليه رفع إيدين ابنك مابيعلّمهوش يمشي؟",
    "category": "الأطفال · أول خطوة",
    "libs": ["../../keratin-hair/sketch/draw.js", "../../keratin-hair/sketch/draw2.js", "../../_templates/people/toddler.js", "../../_templates/people/inside.js",
             "../../_templates/people/grownup.js", "draw.js", "draw2.js", "art.js"],
    "chunk": 3.5,
    "snap": True,
    "intro_lines": 3,
    "outro": '<div class="q">ليه رفع إيدين ابنك مابيعلّمهوش يمشي؟<span class="en">Why doesn\'t holding your child\'s hands up teach walking?</span></div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>إيديه فوق: وزنه في إيدك</span><span><b>2</b>إيديه تحت: وزنه على رجليه</span><span><b>3</b>ضهره متقوّس وجسمه مايل</span><span><b>4</b>الكنبة: أحسن تمرين</span></div>'
             '<div class="stat"><div class="n" dir="ltr">2,000+</div><div class="t">خطوة في الساعة وهو بيتعلم،<br>وبيقع 17 مرة<span class="en">steps an hour while learning, and 17 falls</span></div></div>'
             '<div class="pts">1. امسكه الأول من جنابه، وبعدها من إيديه تحت مستوى كتفه.<span class="en">Hold the ribs first, then the hands, below shoulder level.</span>'
             '2. خفّف مسكتك واحدة واحدة، وسيبه يمشي جنب الكنبة.<span class="en">Lighten your grip bit by bit, and let them cruise along the sofa.</span>'
             '3. كمّل سنة ونص ومامشيش لوحده؟ اكشف عليه.<span class="en">Not walking alone by 18 months? See a doctor.</span>'
             '<div class="more">المشاية أم عجل ممنوع بيعها في كندا من 2004.<span class="en">Baby walkers have been banned from sale in Canada since 2004.</span></div></div>',
}
CAPTEXT = {
    20: "وناس كتير فاكرة إن المشاية أم عجل بتعلّمه أسرع… لأ. دي ممكن تأخّره، وكندا منعت بيعها من 2004.",
    25: "والأغرب إنه وهو بيتعلم، بياخد أكتر من 2,000 خطوة في الساعة، وبيقع 17 مرة.",
}
K = {
    0: {"إيديه": "o", "لفوق": "o"}, 1: {"رجليه": "b", "بتتحرك…": "b"}, 2: {"مابيتعلمش": "o", "إنت": "o", "شايله!": "o"},
    4: {"قاعدة": "g", "رجل": "o", "واحدة.": "o"}, 5: {"يقع.": "o"}, 6: {"فوق،": "o", "إيه؟": "u"},
    7: {"جوه": "b", "كتفه": "o", "وضلوعه": "b", "وضهره": "o"}, 8: {"وزنه": "o", "إيدك،": "o", "لقدام،": "b", "طراطيف": "o", "صوابعه.": "o"},
    9: {"الماريونيت…": "g", "بتمشي،": "b", "تقع.": "o"}, 10: {"اتزحلق": "b", "فجأة،": "o", "كوعه": "o", "يتخلع.": "o"}, 11: {"منين؟": "u"},
    12: {"جنابه،": "g", "ضلوعه،": "g", "وزنه": "o", "رجليه.": "o"}, 13: {"إيديه،": "g", "ماتعلاش": "o", "كتفه.": "o"},
    14: {"قدامه،": "g", "وخفّف": "b", "بإيد": "o", "واحدة.": "o"}, 15: {"لوحده": "g", "إيديه؟": "o"},
    16: {"بيوازن": "b", "حبل": "o", "السيرك.": "o", "هينزّلهم": "g"}, 17: {"غيرك؟": "u"},
    18: {"الكنبة": "g", "بالجنب،": "g", "وزنه": "o", "رجل": "o", "لرجل.": "o"}, 19: {"كتافه": "o", "وبطنه.": "o", "عادي.": "g"},
    20: {"المشاية": "o", "لأ.": "o", "تأخّره،": "o", "منعت": "b", "2004.": "o"}, 21: {"اللينك": "o"}, 22: {"تقلق؟": "u"},
    23: {"سنة": "o", "ونص": "o", "طراطيف": "o", "وبطّل…": "o", "دكتور": "g", "أطفال.": "g"},
    24: {"كتفه،": "o", "رجليه،": "o", "والكنبة": "g"}, 25: {"2,000": "o", "17": "o"},
}
SPLIT = {
    4: "قبل ما نشرح، قاعدة صغيرة: | في كل خطوة، | جسمك كله بيقف على رجل واحدة.",
    5: "وابنك لسه بيتعلم يعمل كده | من غير ما يقع.",
    6: "طب لما إيديه تبقى فوق، | بيحصل إيه؟",
    7: "جوه جسمه: | لوح كتفه بيلف، | وضلوعه بتترفع، | وضهره بيتقوّس.",
    8: "وزنه بيتعلّق في إيدك، | وجسمه يميل لقدام، | ويمشي على طراطيف صوابعه.",
    9: "زي عروسة الماريونيت… | رجليها بتمشي، | ولو سبت الخيط تقع.",
    10: "ولو اتزحلق | وإنت شديته من إيده فجأة، | كوعه ممكن يتخلع.",
    11: "طب أمسكه منين؟",
    12: "في الأول من جنابه، | عند ضلوعه، | وسيب وزنه على رجليه.",
    13: "ولما يثبت، امسك إيديه، | بس ماتعلاش عن كتفه.",
    14: "وخليك قدامه، | وخفّف مسكتك واحدة واحدة، | لحد ما تبقى بإيد واحدة.",
    15: "طب ما هو لما بيمشي لوحده | بيرفع إيديه؟",
    16: "عادي، بيوازن نفسه | زي اللي ماشي على حبل السيرك. | وبعد كام أسبوع | هينزّلهم لوحده.",
    17: "طب ولو عايز يتمرن | من غيرك؟",
    18: "سيبه يسند على الكنبة | ويمشي بالجنب، | كده بينقل وزنه | من رجل لرجل.",
    19: "والزحف بيقوّي كتافه وبطنه. | ولو مشي من غير ما يزحف، | غالبًا عادي.",
    20: "وناس كتير فاكرة | إن المشاية أم عجل بتعلّمه أسرع… | لأ. | دي ممكن تأخّره، | وكندا منعت بيعها من 2004.",
    21: "ولو عايز تعمل فيديوهات زي دي… | دوس على اللينك اللي في البايو.",
    22: "نرجع لابنك. | طب إمتى تقلق؟",
    23: "لو كمّل سنة ونص | ومامشيش لوحده، | أو دايمًا على طراطيف صوابعه، | أو كان بيمشي وبطّل… | اكشف عند دكتور أطفال.",
    24: "يعني من الآخر: | إيديه ماتعلاش عن كتفه، | ووزنه على رجليه، | والكنبة بدل المشاية.",
    25: "والأغرب إنه وهو بيتعلم، | بياخد أكتر من 2,000 خطوة | في الساعة، | وبيقع 17 مرة.",
}

# real chunk starts where the narrator does not pause at the comma (each stretch cut out and transcribed)
AT = {4: {2: 10.80}, 5: {1: 13.95}, 6: {1: 15.80}, 7: {1: 17.23, 2: 18.18, 3: 19.15}, 15: {1: 44.13}, 16: {1: 46.24}, 18: {3: 53.84}, 20: {1: 59.52, 2: 61.36, 3: 61.80}, 25: {1: 81.40, 2: 83.05, 3: 83.88}}

# art.js: the drawings the user approved (panels.js and inside-panels.js, the same files as review.html) in a scope of their own,
# so their small helpers (arrow, chip, …) don't meet the template's. ART.p(n, t, kv) draws panel n at its own clock t.
def _art():
    rd = lambda f: open(os.path.join(HERE, f), encoding="utf-8").read()
    rv = rd("review.html"); cut = lambda a: rv[rv.index("function " + a):].split("\nfunction ", 1)[0]
    helpers = "\n".join(cut(x).split("\n</script>")[0] for x in ("lab(", "iconBox(", "chip("))
    src = "\n".join(re.sub(r"/anim=1/\.test\(location\.search\)", "true", rd(f)) for f in ("panels.js", "inside-panels.js"))
    names = "hookFig hookFeet kid ell big arrow dash mark circ floorLine dadHolds dadFront solo lift see show ez raised cam pin blade turn pullUp goDown sideIn footIn liftArms crouch lab chip iconBox lerp2 K IN GR TD PUL GOLD2".split()
    out = "// built by build.py from panels.js and inside-panels.js: do not edit\nwindow.ART = (function () {\nvar Z = KH, N = 0, PN = [];\n" + helpers + "\nfunction panel(cap, fn) { PN.push(fn); }\n" + src + \
          "\nreturn { p: function (n, t, kv) { T0 = t; KV = kv || null; return PN[n - 1](); }, at: function (t, kv) { T0 = t; KV = kv || null; }, " + ", ".join("%s: %s" % (x, x) for x in names) + " };\n})();\n"
    open(os.path.join(HERE, "art.js"), "w", encoding="utf-8").write(out)
_art()
