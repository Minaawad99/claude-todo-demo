# «البطانية على الوش» — «اسكتش» episode: why sleeping with your face and head under the blanket is dangerous, above all
# for babies (see .claude/skills/sketch/SKILL.md). Facts and sources in ../refs/SOURCES.md.
CFG = {
    "title": "البطانية على وشك وإنت نايم",
    "category": "صحة",
    "libs": ["draw.js"],
    "chunk": 3.5,
    "intro_lines": 3,
    "outro": '<div class="q">ليه البطانية على الوش خطر؟<span class="en">Why is a blanket over your face dangerous?</span></div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>النفس الراجع</span><span><b>2</b>الكربون</span><span><b>3</b>الحساس</span><span><b>4</b>الرضيع</span></div>'
             '<div class="stat"><div class="n" dir="ltr">×100</div><div class="t">كربون في النفس الطالع<br>أكتر من هوا الأوضة<span class="en">more CO₂ in the air you breathe out than in room air</span></div></div>'
             '<div class="pts">1. البطانية بتحبس نفسك، فترجع تتنفس الكربون والهوا يسخن.<span class="en">The blanket traps your breath: you breathe the CO₂ back and it gets hot.</span>'
             '2. المخ بيصحيك تزق الغطا، بس مش عند الكل، وأولهم الرضيع.<span class="en">The brain wakes you to push it off, but not in everyone, babies first.</span>'
             '3. وشك برة، والطفل على ضهره، رجليه في الآخر، والغطا لحد صدره.<span class="en">Face out; baby on its back, feet to the foot, cover up to the chest.</span>'
             '<div class="more">حوالي واحد من كل أربعة أطفال ماتوا فجأة وهم نايمين اتلاقى راسه متغطية.<span class="en">About 1 in 4 babies who died suddenly in sleep had their head covered.</span></div></div>',
}
CAPTEXT = {5: "النفس اللي بيطلع منك فيه ثاني أكسيد كربون أكتر من هوا الأوضة بحوالي 100 مرة.",
           23: "والأغرب إن في دراسات على أطفال ماتوا فجأة وهم نايمين، حوالي 1 من كل 4 اتلاقى راسه متغطية."}
K = {
    0: {"مغطي": "o", "تموت.": "o"}, 1: {"نَفَسك": "b"}, 2: {"طفل": "o", "صغير.": "o"},
    4: {"البطانية؟": "b"}, 5: {"ثاني": "o", "أكسيد": "o", "كربون": "o", "100": "o"}, 6: {"بتحبسه": "o", "تتنفسه": "o"},
    7: {"الأكسجين": "b", "بيقل،": "b", "والكربون": "o", "بيزيد،": "o", "بيسخن.": "o"}, 8: {"كيس…": "o"},
    9: {"سليم؟": "g"}, 10: {"حساس": "g", "تتقلب": "b", "تزق": "b"}, 11: {"اللينك": "o"},
    13: {"مش": "o", "شغال": "o"}, 14: {"الرضيع": "o", "مكملش.": "o"}, 15: {"يسخن،": "o", "نفسه": "o", "يقف": "o"},
    16: {"منوم": "o", "شارب،": "o", "القلب": "o", "الصدر،": "o", "بيشخر": "o"}, 17: {"مصدع": "o", "ومرهق،": "o"},
    19: {"مناخيرك": "g", "وبقك": "g", "برة": "g", "شراب": "b", "وطاقية": "b"},
    20: {"ضهره،": "g", "آخر": "g", "صدره،": "g", "مخدات": "g"}, 21: {"لأ،": "o", "السخونية": "o"},
    22: {"وشك": "g", "برة،": "g", "ضهره": "g", "مكشوفة.": "g"}, 23: {"1": "o", "4": "o", "متغطية.": "o"},
}
SPLIT = {}
