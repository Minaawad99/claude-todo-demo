// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
// 1 hook: back from work, straight into the kitchen
panel("رجعتي من الشغل… المطبخ على طول", Z.kitchen({ done: .2, mood: "go" }));
// 2 hook: «I'll sit for five minutes»
panel("«هقعد خمس دقايق بس»", Z.livingRoom({ slump: .75, min: 342 }));
// 3 hook: the clock moved on, asleep, the dishes waiting
panel("مبتعرفيش تقومي تاني!", Z.livingRoom({ slump: 1, nap: true, min: 432, hand: "lap" }));
// 4 the rule: a moving wheel keeps going, a stopped one is hard to start
panel("اللي ماشي سهل يكمّل… واللي وقف صعب يتحرك", Z.wheel(200, 210, .78, { spin: .6, blur: .8 }) + Z.txt(470, 220, "بتلف لوحدها", 34, Z.C.ORANGE) + Z.wheel(440, 570, .78, { spin: 0 }) + Z.txt(170, 720, "واقفة: محتاجة زقّة", 34, Z.C.BLUE) + Z.place(0, 0, 1, PERSON.handTap([592, 600], Math.PI * 1.08, .95, {})));
// 5 emergency mode: kidney + adrenal gland, adrenaline and cortisol into the blood
panel("أدرينالين وكورتيزول", Z.adrenal(270, 470, 1.55, { flow: 1 }) + lab(250, 205, 150, 90, "الغدة الكظرية", Z.C.ORANGE) + lab(300, 210, 470, 150, "اللب ← أدرينالين", "#9c4a3a") + lab(200, 290, 110, 380, "القشرة ← كورتيزول", "#a5791f") + lab(180, 560, 110, 690, "الكلية", Z.C.OLIVE) + lab(436, 296, 520, 400, "الدم", Z.C.BLUE));
// 6 the heart faster: the smartwatch
panel("القلب أسرع", Z.watch(320, 380, 1.3, { bpm: 104 }) + lab(370, 300, 480, 150, "النبض", "#c8373c"));
// 7 the brain awake, then the dial turning to rest
panel("المخ صاحي… ويقلب على وضع الراحة", Z.brain(320, 260, 1.4, { glow: true }) + Z.modeDial(320, 640, .95, { k: .78 }));
// 8 adenosine building up in the brain all day
panel("أدينوزين بيتجمع في مخك", Z.brain(320, 250, 1.4, { aden: .8 }) + Z.adenosine(150, 600, 2.1) + lab(240, 590, 460, 650, "أدينوزين", Z.C.BLUE));
// 9 at the synapse: adenosine sits in the receptors, the signal dims
panel("بيقعد مكان الإشارة… فتحسي بالتعب", Z.synapse(320, 400, 1.35, { aden: .66 }) + lab(220, 130, 130, 60, "خلية عصبية", "#8a4a32") + lab(130, 470, 160, 620, "مستقبِل", Z.C.OLIVE) + lab(-40 + 320 - 200 + 190, 432, 520, 560, "أدينوزين", Z.C.BLUE));
// 10 sleep inertia: woken from a nap, foggy brain
panel("خمول ما بعد النوم", Z.livingRoom({ slump: .9, eyes: .2, min: 380 }) + Z.brain(470, 150, .5, { fog: .9, aden: .4 }));
// 11 the fix: a chair, not a bed, and an alarm in ten minutes
panel("كرسي مش سرير… ومنبه بعد عشر دقايق", Z.chair(190, 470, 1.05) + Z.alarmClock(450, 380, .9, { min: 345, alarm: 355, ring: .8 }));
// 12 the odd fact: first three minutes after waking vs 26 hours awake
panel("أول ٣ دقايق بعد الصحيان… أبطأ من سهران يوم كامل", Z.brain(170, 280, .75, { fog: .9 }) + Z.brain(470, 280, .75, { aden: 1 }) + Z.alarmClock(170, 560, .55, { min: 3 }) + Z.txt(470, 600, "٢٦ ساعة سهر", 36, Z.C.ORANGE) + Z.txt(170, 140, "٣ دقايق", 36, Z.C.BLUE) + Z.txt(320, 300, "&lt;", 80, Z.C.INK));
