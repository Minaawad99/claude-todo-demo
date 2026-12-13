# «إزاي جهاز الإن بودي بيعرف جواك؟» — «اسكتش» episode (see .claude/skills/sketch/SKILL.md)
CFG = {
    "title": "إزاي جهاز الإن بودي بيعرف جواك؟",
    "category": "جسم الإنسان",
    "libs": ["draw.js"],
    "chunk": 3.5,
    "outro": '<div class="q">إزاي جهاز الإن بودي بيعرف جواك؟</div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>ألواح معدن</span><span><b>2</b>الكهربا</span><span><b>3</b>العضل</span><span><b>4</b>الدهن</span></div>'
             '<div class="stat"><div class="n" dir="ltr">75%</div><div class="t">من العضلة مية،<br>والدهن فيه مية قليلة<span class="en">of muscle is water; fat holds little</span></div></div>'
             '<div class="pts">1. كهربا ضعيفة بتجري في المية المالحة وبتتزنق في الدهن.<span class="en">A weak current runs through salty water and gets stuck in fat.</span><br>'
             '2. الجهاز بيقيس المية بس، ومنها يحسب الوزن من غير دهون.<span class="en">It measures only water, and gets your fat-free weight from it.</span><br>'
             '3. وزنك على الميزان ناقص الحسبة دي = الدهون.<span class="en">Your scale weight minus that = fat.</span>'
             '<div class="more">معلومة زيادة: الوسط نص وزنك، بس بيعمل حوالي عُشر التعطيل بس.<span class="en">Your trunk is half your weight but only a tenth of the resistance.</span></div></div>',
}
CAPTEXT = {
    8: "العضلة حوالي 75% منها مية، فالكهربا بتعدّي فيها بسرعة.",
    25: "والأغرب إن وسطك 50% من وزنك، بس لأنه عريض، بيعمل حوالي 10% بس من التعطيل.",
}
K = {
    0: {"بودي": "o"}, 1: {"عضل،": "o", "دهون.": "g"}, 2: {"شاف": "u", "جرام": "o"},
    5: {"معدن،": "g", "كهربا": "b"}, 6: {"حافي…": "o", "جلدك": "u"}, 7: {"المالحة،": "b", "مالحة.": "b"},
    8: {"75%": "o", "بسرعة.": "b"}, 9: {"ناشف": "o", "بتتزنق": "o"}, 10: {"أسفلت،": "g", "رملة.": "o"},
    11: {"اتعطّلت": "o"}, 12: {"اللينك": "o"}, 13: {"لوحده؟": "u"}, 14: {"السكة": "b"}, 15: {"اليمين": "o"},
    16: {"جوه": "b", "براها؟": "b"}, 17: {"بالونة": "g", "البطيئة.": "o"}, 18: {"بطيئة": "o", "وسريعة": "b", "جوه.": "b"},
    19: {"المية.": "b"}, 20: {"دهون.": "o"}, 21: {"إزازة": "b", "لأ،": "o", "دهون.": "o"}, 22: {"لأ.": "o"},
    23: {"الصبح": "g", "الريق.": "g"}, 24: {"كهربا،": "b", "المية،": "b", "الدهن،": "o"}, 25: {"50%": "o", "10%": "o"},
}
SPLIT = {}
