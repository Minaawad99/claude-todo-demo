// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var M1 = Z.manFlakes(320, 210, 2.5, { scratch: 1 });
panel("القشرة اللي في شعرك دي… إزاي تخلص منها؟", M1.svg);
panel("حتى لو بتغسل راسك كل يوم؟", Z.parting(320, 393, 1));
panel("فطر عايش على راسك… وبيتغذى على الزيت", Z.scalpCut(320, 440, .95, { oil: 1, fungus: 1 }) + lab(150, 315, 120, 120, "فطر", C.OLIVE) + lab(70, 330, 470, 90, "زيت", "#a8862c"));
panel("اسمه مالاسيزيا", Z.yeastLens(320, 380, 250, { eat: 0 }) + lab(290, 395, 470, 700, "مالاسيزيا", C.OLIVE));
panel("بياكل الزيت اللي بيطلع من مسام راسك", Z.scalpCut(320, 300, 1.5, { oil: 1, fungus: .6 }) + lab(395, 322, 520, 560, "غدة دهنية", "#a8862c") + lab(262, 700, 140, 620, "بصيلة الشعر", C.ORANGE));
panel("بيسيب وراه حمض الأوليك", Z.scalpCut(320, 360, 1.25, { oil: .6, fungus: 1, acid: 1 }) + lab(250, 230, 470, 680, "حمض الأوليك", C.ORANGE));
panel("نص الناس جلدهم بيتحسس", Z.clipRect(0, 0, 318, 786, Z.scalpCut(160, 420, .62, { oil: .6, fungus: .8 })) + Z.clipRect(322, 0, 640, 786, Z.scalpCut(480, 420, .62, { oil: .6, fungus: .8, acid: .8, irritate: 1 })) +
  '<path d="M320 0 V786" stroke="#2a2016" stroke-width="3"/>' + chip(160, 120, "جلد عادي", C.OLIVE) + chip(480, 120, "جلد حساس", C.ORANGE));
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 };
panel("ولو عايز تعمل فيديوهات زي دي…", LINKHOOK.frame(Z.scalpCut(320, 440, .95, { oil: 1, fungus: 1, irritate: 1 }), 3.2, { phase: "in", w: 640, h: 786 }));
panel("كل شهر… وهو متهيج: في أسبوع", Z.calendar(320, 215, .88, { title: "جلد عادي", days: [1, 28], span: [1, 28], col: C.OLIVE, head: C.OLIVE }) + Z.calendar(320, 575, .88, { title: "جلد متهيج", days: [1, 7], span: [1, 7], head: C.ORANGE }));
panel("الخلايا الميتة تطلع أسرع… وتلزق في بعض", Z.scalpCut(320, 440, .95, { oil: .8, fungus: .8, irritate: .8, turn: 1, flakes: 1 }) + lab(120, 260, 140, 110, "قشرة", "#6d6a64"));
panel("زي الدقيق لما يقع على إيد مدهونة", Z.flourHand(320, 470, 1.15));
panel("الشامبو العادي بيشيل القشور… لكن الفطر بيفضل", Z.scalpCut(320, 440, .95, { oil: .4, fungus: 1, foam: .8, ring: 1 }));
panel("شامبو ضد القشرة", Z.bottle(320, 380, 1.25) + chip(320, 680, "كيتوكونازول", C.BLUE) + chip(320, 735, "زنك بيريثيون", C.BLUE));
panel("سيبه خمس دقايق… عشان يوصل للفطر", Z.scalpCut(320, 500, .95, { fungus: 1, foam: 1, anti: .8 }) + Z.stopwatch(480, 140, .82, 1) + chip(300, 150, "٥ دقايق", C.ORANGE));
panel("فيحطوا زيت… لأ، ده أكل زيادة للفطر", Z.scalpCut(320, 520, .95, { oil: 1, fungus: 1, grow: 1 }) + Z.oilBottle(250, 140, .9, 140, { pour: 1 }) + '<path d="M420 60 L560 200 M560 60 L420 200" stroke="#bd552f" stroke-width="12" stroke-linecap="round"/>');
panel("في قاع المحيط… وفي أرض القطب الجنوبي", Z.clipRect(0, 0, 640, 392, Z.smoker(320, 215, .66)) + Z.clipRect(0, 394, 640, 786, Z.antarctic(320, 600, .72)) + '<path d="M0 393 H640" stroke="#2a2016" stroke-width="3"/>' + chip(150, 50, "قاع المحيط", C.BLUE) + chip(150, 440, "القطب الجنوبي", C.BLUE));
