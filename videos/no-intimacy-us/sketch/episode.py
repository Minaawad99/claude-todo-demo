# «What happens to her body without intimacy?» — English «اسكتش» episode for the US page «Here's the Deal».
# Addressed to men about their partner. Local template.html is the shared sketch template in English, left to right.
CFG = {
    "title": "What happens to her body without intimacy?",
    "category": "Women's health",
    "libs": ["draw.js"],
    "chunk": 3.5,
    "intro_lines": 3, "promise": 3, "summary": 23, "cta": 24,
    "outro": '<div class="q">What happens to her body after months without intimacy?</div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>Desire</span><span><b>2</b>Stress hormones</span><span><b>3</b>Vaginal wall</span><span><b>4</b>Blood flow</span></div>'
             '<div class="stat"><div class="n">3–5×</div><div class="t">a night, blood rushes there<br>on its own during dream sleep</div></div>'
             '<div class="pts">1. Nothing breaks: going without won\'t hurt her health.<br>'
             '2. Desire can fade, and she loses a natural stress reliever.<br>'
             '3. After menopause, regular arousal keeps the tissue healthy.'
             '<div class="more">Bonus: "it gets tighter" is a myth. That comes from arousal and relaxed muscles.</div></div>',
}
CAPTEXT = {}
K = {
    0: {"partner": "o", "intimacy?": "u"}, 1: {"shocked": "o", "body": "u"}, 2: {"guys": "u"},
    4: {"dangerous?": "o", "Nope.": "o", "gynecologist,": "g", "won't": "u"},
    5: {"desire": "o", "fade.": "o", "brain": "g"}, 6: {"mute.": "b"},
    7: {"stress?": "o", "oxytocin": "b", "endorphins.": "g"}, 8: {"chill": "b", "pill,": "b", "sleep": "u"},
    9: {"biggest": "o", "age.": "u"}, 10: {"bio.": "o"},
    12: {"menopause,": "g", "not": "u", "much.": "u"},
    13: {"Estrogen": "b", "thick,": "g", "stretchy": "g", "moist,": "g"},
    14: {"estrogen": "b", "drops,": "o", "thinner": "o", "drier.": "o"},
    15: {"arousal,": "o", "blood": "o", "flowing": "o"}, 16: {"watering": "b", "dries": "o"},
    17: {'"tighter."': "u", "Nope.": "o"}, 18: {"arousal": "o", "relaxed": "g", "muscles,": "g"},
    19: {"nothing": "g", "breaks,": "g", "desire": "o", "outlet,": "b", "blood": "o", "flow": "o"},
    20: {"wildest": "o", "wait": "u"}, 21: {"dream": "b", "sleep,": "b", "blood": "o", "own.": "o"}, 22: {"spicy.": "o"},
}
SPLIT = {
    4: "First, is it dangerous? | Nope. | Ask any gynecologist, | she'll tell you | it won't hurt her health.",
    5: "But her desire | can fade. | The less she has it, | the less her brain | asks for it.",
    6: "Like a song | she hasn't played in a while. | Still there, | just on mute.",
    7: "And stress? | An orgasm floods her brain | with oxytocin | and endorphins.",
    8: "Without it, | she loses a built-in chill pill, | and some women | sleep worse.",
    13: "Estrogen keeps | the vaginal walls | thick, stretchy and moist, | sex or no sex.",
    14: "After menopause, | estrogen drops, | and those walls get | thinner and drier.",
    15: "That's where it matters: | regular arousal, | with a partner or solo, | keeps blood flowing there.",
    19: "So, bottom line: | nothing breaks, | desire fades, | stress loses an outlet, | and after menopause, | blood flow matters.",
    21: "Several times a night, | in dream sleep, | blood rushes down there | all on its own.",
}
