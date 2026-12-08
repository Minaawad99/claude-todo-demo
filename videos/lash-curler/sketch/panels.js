// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
// 1 hook: the eye from the front, the curler closing on the lashes
panel("لو بتستخدمي مكبس الرموش كل يوم…", Z.eyeFront(320, 300, 1.25, { curl: .15, look: [0, .1] }) + Z.curlerFront(320, 238, 1.25, { k: .9 }));
// 2 lashes up and pretty
panel("رموشك بتطلع مرفوعة وحلوة…", Z.eyeFront(320, 380, 1.45, { curl: 1 }));
// 3 lashes falling and broken
panel("بتقع وبتتقصف", Z.eyeFront(320, 380, 1.45, { curl: .7, gap: .35, broken: .3 }) + [[180,600,.3],[260,640,-.4],[420,610,.9],[350,680,2.1],[470,690,-1.2]].map(function(q,i){return Z.lashSvg(q[0], q[1], q[2], 80 - i*6, 7, .5, C.LASH, i%2==0);}).join(""));
// 4 the lash cut open
panel("الكيراتين، ملفوف زي حبل مجدول", Z.lashCut(290, 290, 1.1) + '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="rp4"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp4)">' + Z.rope(330, 590, 1.0, 320) + '</g>' + Z.line([[400, 330], [420, 456]], "#2a2016", 1.6) + lab(150, 230, 160, 110, "القشرة", C.OLIVE) + lab(395, 240, 420, 120, "الكيراتين", C.ORANGE) + lab(545, 290, 560, 420, "النخاع", "#6d6a64"));
// 5 keratin chains with bonds
panel("ماسكة في بعض بروابط صغيرة", Z.keratin(320, 380, 1.15) + lab(250, 343, 200, 560, "روابط صغيرة", C.BLUE) + lab(150, 343, 140, 200, "رابطة ثابتة", C.OLIVE));
// 6 side: curler clamps the lash
panel("لما تضغطي، الشعرة بتتني", Z.eyeSide(420, 330, 2.0, { clamp: 1 }) + Z.curlerSide(420, 330, 2.0, { k: 1 }));
// 7 bonds broken and reformed in a bend
panel("الروابط بتتفك… وتثبت على الشكل الجديد", chip(320, 52, "قبل: مفرودة", "#6d6a64") + Z.keratin(320, 175, .9) +
  Z.line([[320, 268], [320, 330]], "#bd552f", 5) + '<path d="M306 326 L320 350 L334 326 Z" fill="#bd552f"/>' + chip(470, 306, "المكبس يضغط", C.ORANGE) +
  chip(320, 392, "بعد: متنية", "#6d6a64") + Z.keratin(320, 560, .9, { bend: .78, broken: .55, reform: 1 }) +
  lab(232, 560, 120, 700, "رابطة اتفكت", "#6d6a64") + lab(300, 580, 500, 720, "رابطة جديدة", C.ORANGE));
// 8 iron analogy
panel("زي ما بتكوي القميص", Z.iron(320, 400, .86));
// 9 humidity: water breaks bonds, lash drops
panel("المية بتفك الروابط", Z.eyeSide(420, 330, 2.0, { curl: .3, wet: 1, tear: 1 }) + '<circle cx="170" cy="640" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="k9"><circle cx="170" cy="640" r="116"/></clipPath><g clip-path="url(#k9)">' + Z.keratin(170, 640, .62, { broken: .8, water: 1 }) + '</g>' + Z.line([[262, 572], [300, 470]], '#2a2016', 1.6) + chip(150, 500, 'رطوبة', C.BLUE));
// 10 cuticle damaged
panel("القشور دي بتتشرخ", Z.cuticle(300, 250, .95, { damage: 0 }) + Z.cuticle(300, 560, .95, { damage: .6 }) + chip(560, 140, "سليمة", C.OLIVE) + chip(560, 450, "متشرخة", C.ORANGE));
// 11 mascara stuck
panel("الماسكرا بتلزق وتشد الرمش", Z.eyeSide(420, 330, 2.0, { curl: .6, coat: 1 }) + Z.mascara(160, 640, .9, -20));
// 12 eyelid section, new lash grows
panel("بتطلع شعرة جديدة مكانه", Z.eyelidCut(330, 330, 1.0, { newHair: 1, grow: .45 }) + lab(245, 392, 110, 270, "البصيلة", C.ORANGE) + lab(400, 230, 520, 150, "الجفن", C.OLIVE) + lab(262, 482, 120, 610, "شعرة جديدة", "#4f8a7a"));
// 13 wire analogy
panel("زي سلك فضلتي تتنيه", Z.wire(300, 420, 1.0, { flex: 1 }));
// 14 CTA phone
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#d79b8e" });
panel("دوسي على اللينك اللي في البايو", '<g filter="url(#lcblur)" opacity=".75">' + Z.eyeSide(420, 330, 2.0, { curl: .3, wet: 1 }) + '</g><rect width="640" height="786" fill="#2a2016" opacity=".12"/>' +
  HH.back + Z.phone(320, 390, 1.15, { tap: .45 }) + HH.front + PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#d79b8e" }));
