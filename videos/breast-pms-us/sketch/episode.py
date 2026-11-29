# US English version of «ليه الصدر بيوجع قبل الدورة؟» — «Why do your breasts hurt before your period?» (sketch style, English template)
CFG = {
    "title": "Why do your breasts hurt before your period?",
    "category": "Women's health",
    "template": "template-en.html",
    "libs": ["draw.js"],
    "chunk": 3.5,
    "intro_lines": 3, "promise": 3, "summary": 27, "cta": 28,
    "outro": '<div class="q">Why do your breasts hurt before your period?</div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>Ovulation</span><span><b>2</b>Progesterone</span><span><b>3</b>Glands soak up water</span><span><b>4</b>Nerves get stretched</span></div>'
             '<div class="stat"><div class="n">7 in 10</div><div class="t">women feel it<br>before their period</div></div>'
             '<div class="pts">1. After ovulation, progesterone makes the milk glands grow and pull in water.<br>'
             '2. Skin and ligaments hold the breast in, so the nerves get stretched and it hurts.<br>'
             '3. When your period starts, the water drains and the pain goes. A lump that stays after your period? Get it checked.'
             '<div class="more">Bonus: sore breasts can be one of the first signs of pregnancy.</div></div>',
}
CAPTEXT = {18: "It happens to about 7 out of 10 women."}
K = {
    0: {"hurt": "o"}, 1: {"tight?": "o"}, 2: {"bra.": "u"},
    5: {"milk": "o", "grapes,": "o", "ducts": "u", "fat": "g", "nerves.": "g"}, 6: {"hormones.": "b"},
    8: {"estrogen": "b", "ducts.": "u"}, 9: {"ovulate,": "u", "progesterone.": "o"}, 10: {"baby.": "o"},
    11: {"grow,": "o", "water.": "b"}, 12: {"sponge": "o", "heavy.": "b"},
    14: {"link": "o", "bio.": "o"}, 15: {"ligaments": "g"}, 16: {"nerves": "o", "touch.": "u"},
    17: {"bra": "o", "stomach": "b", "hug": "o"}, 18: {"7": "o", "10": "o"},
    20: {"Progesterone": "o", "drops,": "u"}, 21: {"water": "b", "shrink": "g"},
    22: {"wrong.": "u", "Nope.": "o"}, 23: {"normal.": "g"}, 24: {"lump": "o", "checked.": "o"},
    25: {"ovulation,": "u", "progesterone,": "o", "water,": "b", "nerves.": "o"}, 26: {"pregnancy,": "o", "full.": "b"},
}
SPLIT = {
    5: "Tiny milk glands, | shaped like bunches of grapes, | thin ducts | running to the nipple, | and around them, | fat | and lots of nerves.",
    8: "In the first half | of your cycle, | estrogen grows the ducts.",
    9: "After you ovulate, | a second hormone kicks in: progesterone.",
    10: "It tells your breasts: | get ready, | there might be a baby.",
    11: "So the glands grow, | blood flow goes up, | and the tissue pulls in water.",
    12: "Like a sponge in water. | It puffs up | and gets heavy.",
    14: "Want to learn how | to make videos like this? | Tap the link in my bio.",
    15: "Your breasts are held in | by skin and ligaments | that barely stretch.",
    16: "So when everything swells, | the nerves get pulled, | and you feel every touch.",
    17: "That's why your bra feels tight, | sleeping on your stomach hurts, | and even a hug is too much.",
    20: "No pregnancy? | Progesterone drops, | and your period starts.",
    21: "The water drains, | the glands shrink back, | and the pain's gone till next month.",
    22: "A lot of women think | this pain | means something's wrong. | Nope.",
    24: "But a lump | that's still there after your period? | Get it checked.",
    25: "So basically: | ovulation, progesterone, | glands full of water, | stretched nerves.",
    26: "And the wildest part? | Sore breasts can be | one of the first signs of pregnancy, | because progesterone stays high, | so they stay full.",
}
