# «The LA earthquake» — an English «اسكتش» episode (the US series, «Here's the Deal»); see .claude/skills/sketch/SKILL.md
# Lines 0 and 27 are the real LAX tower clips (clips.py opens gaps for them in the narration).
CFG = {
    "title": "Why did LA just shake?",
    "category": "EARTH · NOV 28, 2026",
    "lang": "en",
    "libs": ["../../lib/geo.min.js", "draw.js"],
    "chunk": 4,
    "promise": 3, "intro_lines": 3, "summary": 37, "cta": 38,
    "outro": '<div class="q">Why did LA just shake?</div><div class="art"><svg id="outroArt" viewBox="0 0 600 280"></svg></div>'
             '<div class="leg"><span><b>1</b>Pacific Plate</span><span><b>2</b>North American Plate</span><span><b>3</b>the squeeze</span><span><b>4</b>the snap, 7 mi down</span></div>'
             '<div class="stat"><div class="n">M5.0</div><div class="t">Manhattan Beach, 9:30 a.m.<br>LA\'s biggest quake since 2014</div></div>'
             '<div class="pts">1. The plates grind past each other, about 2 inches a year.<br>'
             '2. The San Andreas bends near LA, so the city gets squeezed.<br>'
             '3. Stuck rock off the coast snapped and shoved up: a thrust quake.'
             '<div class="more">Bonus: each step on the scale is about 32× the energy. A 7.5 would be about 5,600× this one.</div></div>',
}
CAPTEXT = {
    4: "At 9:30 a.m., a magnitude 5.0 hit just off Manhattan Beach.",
    5: "About 7 miles under the seafloor.",
    6: "LA's biggest quake in 12 years.",
    9: "The Pacific Plate grinds northwest, about 2 inches a year, as fast as your nails grow.",
    25: "Every step up the scale is about 32 times more energy.",
    26: "The Northridge quake in '94 was a 6.7. Around 350 times stronger.",
    32: "And the craziest part? On the radio, a controller guessed it was a 7.5.",
    34: "That would've been over 5,000 times stronger.",
    29: "And it wasn't just one. At 11:41, a 4.5 aftershock hit.",
}
SPLIT = {
    4: "At 9:30 a.m., | a magnitude 5.0 | hit just off | Manhattan Beach.",
    8: "California sits | right on the line | between two giant | plates of rock.",
    9: "The Pacific Plate | grinds northwest, | about 2 inches a year, | as fast as your nails grow.",
    10: "But near LA, | the big fault, | the San Andreas, | takes a bend.",
    11: "So the plates jam, | and LA gets squeezed, | like a rug | shoved against a wall.",
    12: "The rug wrinkles | into smaller faults. | Top suspect: | the Palos Verdes fault, | right off the beach.",
    14: "For years, | the rock on both sides | was stuck, | and the pressure kept building.",
    15: "Then it snapped. | One side shoved up | and over the other, | in a couple of seconds.",
    16: "Like a ruler | you bend and bend, | until it slips.",
    17: "That jolt raced out | as waves, | and the whole coast | felt it.",
    18: "At LAX, | ceiling tiles fell | and glass shattered.",
    21: "And no plane lands | until crews check | the runway for cracks. | So, go around.",
    25: "Every step | up the scale | is about 32 times | more energy.",
    26: "The Northridge quake | in '94 | was a 6.7. | Around 350 times stronger.",
    27: "A lot of people think | magnitude is how hard | your house shakes. | Nope.",
    28: "It's the energy | at the source. | What you feel depends | on distance and depth.",
    31: "So basically: | plates grind, | LA gets squeezed, | the rock snaps, | and the ground rings.",
    32: "And the craziest part? | On the radio, | a controller guessed | it was a 7.5.",
    33: "\"Yeah, runway heading, 2,000. | We probably just had | about like a 7.5 earthquake.\"",
    34: "That would've been | over 5,000 times | stronger.",
    19: "Six minutes later, | the tower even lost | its ground radar.",
    20: "\"Now we're losing | all of our ground radars | up here.\"",
    22: "\"Alaska 412, | we just had a big earthquake, | so we're going to do | some runway checks.\"",
    23: "About ten minutes later, | the runways were checked | and back open.",
    29: "And it wasn't just one. | At 11:41, | a 4.5 aftershock hit.",
    30: "\"There's been probably | at least 10 this morning, | and this last one | was pretty big.\"",
    35: "Or, as the tower | put it:",
    36: "\"Maybe one of the few days | where the tower | has more turbulence | than the aircraft.\"",
}
K = {
    0: {"around.": "o", "earthquake.\"": "o u"}, 1: {"real.": "o"}, 2: {"jumped.": "o"},
    4: {"5.0": "o", "Beach.": "g"}, 5: {"7": "o", "seafloor.": "b"}, 6: {"12": "o"},
    8: {"plates": "g"}, 9: {"Pacific": "b", "Plate": "b", "2": "o", "inches": "o"}, 10: {"San": "g", "Andreas,": "g", "bend.": "o"},
    11: {"squeezed,": "o", "rug": "u"}, 12: {"Palos": "g", "Verdes": "g"}, 14: {"stuck,": "u", "pressure": "o"},
    15: {"snapped.": "o", "up": "o"}, 16: {"ruler": "u"}, 17: {"waves,": "b"}, 18: {"ceiling": "o", "tiles": "o", "glass": "o"},
    21: {"cracks.": "o", "go": "o", "around.": "o"}, 24: {"five,": "o"}, 25: {"32": "o", "energy.": "u"}, 26: {"6.7.": "o", "350": "o"},
    27: {"Nope.": "o"}, 28: {"source.": "u", "distance": "b", "depth.": "b"}, 31: {"grind,": "b", "squeezed,": "o", "snaps,": "o"},
    32: {"7.5.": "o"}, 33: {"7.5": "o"}, 34: {"5,000": "o"},
    19: {"radar.": "o"}, 20: {"radars": "o"}, 22: {"runway": "u", "checks.\"": "u"}, 23: {"back": "g", "open.": "g"},
    29: {"4.5": "o", "aftershock": "u"}, 30: {"10": "o", "big.\"": "o"}, 36: {"turbulence": "o"},
}
