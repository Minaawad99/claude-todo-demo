// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
// 1 hook: grandma kisses the sleeping newborn's forehead; a cold sore on her lip; magnified: virions crossing onto his skin
(function () {
  var inset = '<circle cx="150" cy="610" r="128" fill="#f3c9ad" stroke="#2a2016" stroke-width="3"/><clipPath id="hk1"><circle cx="150" cy="610" r="125"/></clipPath><g clip-path="url(#hk1)">' +
    '<rect x="0" y="470" width="300" height="120" fill="url(#bklip)"/><path d="M20 590 C80 580 200 600 290 586" stroke="#2a2016" stroke-width="2" fill="none"/>' +
    '<rect x="0" y="592" width="300" height="160" fill="#f3c9ad"/>' + [0,1,2,3,4,5,6,7].map(function (i) { return '<path d="M' + (20 + i * 38) + ' 600 q10 20 0 50" stroke="#d9a184" stroke-width="2" fill="none"/>'; }).join("") +
    Z.vesicle(110, 560, 22) + Z.virion(170, 548, 20) + Z.virion(212, 600, 18) + Z.virion(132, 622, 16) + Z.virion(232, 660, 15) + Z.virion(80, 680, 14) + '</g>';
  panel("لو حد باس طفلك… ممكن يبقى في خطر على حياته", Z.grandma(-60, 30, .8, { sore: 1, part: "back" }) + Z.babyHead(512, 432, 1.05, {}) + Z.grandma(-60, 30, .8, { sore: 1, part: "front" }) +
    Z.line([[360, 330], [250, 520]], "#2a2016", 1.6) + '<circle cx="360" cy="322" r="16" fill="none" stroke="#c0392b" stroke-width="3"/>' + inset +
    lab(118, 548, 150, 430, "حباية البرد", "#c0392b") + lab(60, 640, 90, 740, "جلد البيبي", "#5e653a") + lab(212, 600, 520, 640, "فيروس الهربس", "#bd552f") + chip(520, 740, "خطر", "#c0392b"));
})();
// 2 the virion
panel("فيروس اسمه الهربس", Z.virion(320, 390, 210, { cut: 1, rot: 8 }) + lab(320, 182, 470, 90, "الغلاف", "#5e653a") + lab(232, 168, 120, 130, "بروتينات بارزة", "#bd552f") + lab(200, 330, 90, 300, "طبقة بروتين", "#6d6a64") +
  lab(330, 330, 520, 640, "الكبسولة", "#bd552f") + lab(300, 400, 140, 680, "المادة الوراثية", "#4a6f8a"));
// 3 lips with the sore
panel("الحباية اللي بتطلع على الشفايف", Z.lips(320, 400, .78, { sore: 1 }) + lab(160, 400, 150, 650, "فقاقيع مية", "#c0392b") + lab(330, 300, 480, 120, "الشفايف", "#5e653a"));
// 4 grandma, aunt and mum lean over the crib to kiss
(function () {
  var P = function (x, hair, shirt, turn, mouth, lean) { return PERSON.front({ x: x, y: 560, s: 1.35, lean: lean, outfit: { base: "woman", colors: { hair: hair, hairL: hair === "#b9b4ad" ? "#e6e2db" : "#7a5238", shirt: shirt, shirtD: shirt } }, head: { turn: turn, tilt: 14 }, face: { eyes: .55, mouth: mouth, brows: "raised" }, arms: [{ to: [x - 40, 600], hand: "open", straight: true }, { to: [x + 40, 600], hand: "open", straight: true }] }).svg; };
  var crib = '<rect x="40" y="640" width="560" height="150" fill="#e9dcc4" stroke="#2a2016" stroke-width="2.4"/>' + [0,1,2,3,4,5,6,7,8,9,10].map(function (i) { return '<rect x="' + (52 + i * 52) + '" y="640" width="12" height="150" fill="#d4b98f" stroke="#2a2016" stroke-width="1.6"/>'; }).join("") + '<rect x="30" y="628" width="580" height="22" rx="8" fill="#c9a77c" stroke="#2a2016" stroke-width="2.4"/>';
  var heart = function (x, y, k) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 8 C-14 -6 -10 -18 0 -10 C10 -18 14 -6 0 8 Z" fill="#c0392b" stroke="#2a2016" stroke-width="1.4"/>'; };
  panel("بوسة بحب… من جدته، أو خالته، أو منك إنتي", P(130, "#b9b4ad", "#7d5a78", .5, "o", 12) + P(320, "#3b2519", "#4a6f8a", 0, "o", 0) + P(510, "#5a3a24", "#d79b8e", -.5, "o", -12) +
    crib + Z.babyHead(330, 640, .42, {}) + heart(200, 140, 1.6) + heart(330, 110, 1.6) + heart(460, 140, 1.6) + chip(130, 60, "جدته", "#5e653a") + chip(320, 40, "خالته", "#5e653a") + chip(510, 60, "إنتي", "#5e653a"));
})();
// 5 the first six weeks
panel("وخصوصًا في أول ست أسابيع من عمره", Z.calendar(320, 420, 1.12, { fill: 1 }) + chip(320, 735, "٦ أسابيع = ٤٢ يوم", "#c0392b"));
// 6 two adults in three carry it
(function () {
  var A = function (x, o, col) { return PERSON.front(Object.assign({ x: x, y: 640, s: 1.3, face: { eyes: 1, mouth: "smile" } }, o)).svg; };
  var mark = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#f3e3d6" stroke="#c0392b" stroke-width="3"/>' + Z.virion(x, y, 20, {}); };
  panel("واتنين من كل تلاتة كبار شايلينه… ومعظمهم ميعرفوش", A(115, { outfit: "office" }) + A(320, { outfit: "woman" }) + A(525, { outfit: "casual", face: { eyes: 1, mouth: "neutral" } }) +
    mark(115, 140) + mark(320, 140) + chip(525, 140, "سليم", "#5e653a") + chip(320, 50, "٢ من كل ٣", "#c0392b"));
})();
// 7 asleep in the nerve
panel("جوه عصب في الوش جنب الودن… نايم", Z.headNerve(320, 400, 1.22, { sleep: 1, glow: 1 }) + lab(369, 393, 140, 120, "العقدة العصبية", "#bd552f") + lab(548, 330, 520, 100, "العصب الخامس", "#5e653a") +
  '<text x="410" y="340" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="24">z</tspan><tspan dy="-10" font-size="18">z</tspan></text>');
// 8 it wakes and runs down to the lip
panel("مع تعب أو سخونية… بيصحى وينزل للشفايف", Z.headNerve(320, 400, 1.22, { travel: .9, sore: 1 }) + lab(565, 556, 560, 680, "حباية", "#c0392b") +
  iconBox(20, 600, 120, 150, Z.thermo(60, 75, .45, 20)) + iconBox(150, 640, 110, 110, '<circle cx="55" cy="55" r="22" fill="#f6b632" stroke="#2a2016" stroke-width="2"/>' + [0,1,2,3,4,5,6,7].map(function (i) { var a = i * Math.PI / 4; return '<path d="M' + (55 + Math.cos(a) * 30) + ' ' + (55 + Math.sin(a) * 30) + ' L' + (55 + Math.cos(a) * 44) + ' ' + (55 + Math.sin(a) * 44) + '" stroke="#e08a2a" stroke-width="4" stroke-linecap="round"/>'; }).join("")));
// 9 shedding with no sore, like a closed tap that drips
panel("من غير ولا حباية تبان… زي حنفية مقفولة وبتنقط", Z.lips(320, 250, .62, { shed: 1 }) + Z.faucet(420, 470, .9, {}) + lab(240, 360, 130, 520, "فيروس من غير حباية", "#bd552f"));
// 10 the adult's defences put it out
panel("جسمك إنتي عنده جيش… أول ما يطلع يطفيه", Z.wcell(220, 300, 90) + Z.wcell(450, 420, 80) + Z.wcell(260, 560, 70) + Z.virion(360, 290, 22, { dim: 1 }) + Z.virion(340, 520, 20, { dim: 1 }) +
  [[380,250,-30],[400,300,40],[330,250,10],[320,330,-60],[370,480,30],[300,500,-20],[380,560,70]].map(function (q) { return Z.antibody(q[0], q[1], 1, q[2]); }).join("") +
  lab(220, 300, 150, 120, "كرات بيضا", "#4a6f8a") + lab(400, 300, 520, 160, "أجسام مضادة", "#4a6f8a") + iconBox(400, 600, 220, 150, Z.wetFloor(0, 0, .35, { out: .6 })));
// 11 the newborn's defences are new
panel("لكن البيبي مناعته لسه جديدة… ورق ناشف وتولع", Z.wcell(160, 220, 45, {}) + [[300,200],[360,260],[420,210],[330,330],[460,320],[390,400],[270,420],[480,450],[350,480],[420,520]].map(function (q, i) { return Z.virion(q[0], q[1], 22, { rot: i * 20 }); }).join("") +
  lab(160, 220, 140, 90, "كرات بيضا قليلة", "#4a6f8a") + iconBox(20, 560, 300, 200, Z.paperFire(-10, -40, .55, { fire: 1 })));
// 12 it reaches the liver and the brain
panel("والفيروس ممكن يوصل للكبد والمخ", Z.babyBody(330, 430, .62, { spread: 1 }) + lab(330, 600, 520, 700, "الكبد", "#c0392b") + lab(345, 330, 520, 120, "المخ", "#c0392b"));
// 13 eight in ten untreated
(function () { var g = ""; for (var i = 0; i < 10; i++) g += Z.babyIcon(95 + (i % 5) * 112, 260 + Math.floor(i / 5) * 230, .26, i < 8);
  panel("من غير علاج: أكتر من ٨ من كل ١٠", g + chip(320, 80, "لو اتنشر ومتعالجش", "#c0392b") + chip(320, 700, "٨ من ١٠", "#c0392b")); })();
// 14 no kisses on the face; wash hands
(function () {
  var no = '<circle cx="455" cy="300" r="92" fill="none" stroke="#c0392b" stroke-width="12"/><path d="M390 235 L520 365" stroke="#c0392b" stroke-width="12"/>' + Z.lips(455, 300, .17, { bare: 1 });
  panel("ممنوع البوس على الوش… واغسل إيدك الأول", Z.babyHead(280, 400, .9, {}) + no + iconBox(300, 520, 320, 240, Z.faucet(230, 70, .42, {}) + PERSON.hand([70, 230], -1.35, "open", 1, 2.6) + PERSON.hand([150, 236], -1.8, "open", -1, 2.6) + [0,1,2,3,4].map(function (i) { return '<circle cx="' + (90 + i * 18) + '" cy="' + (170 + (i % 2) * 14) + '" r="' + (8 + i % 3 * 3) + '" fill="#fff" stroke="#8fb3c9" stroke-width="1.5" opacity=".9"/>'; }).join("")));
})();
// 15 myth: the baby's hand goes to the mouth
panel("البيبي بيحط إيده في بقه وعينه", Z.babyHead(380, 390, 1.0, { mouth: .3 }) + Z.babyFist(186, 470, 1.1, { virus: 1 }) + lab(230, 500, 120, 660, "فيروس على إيده", "#bd552f"));
// 16 mum with a sore: a mask, the sore covered, breastfeeding on the sofa with a nursing pillow (after a photo, refs bf4)
(function () {
  var S = 2.5, Y = 740, fl = Y + 104 * S, bx = 448, by = 574;
  var softHand = function (x, y) {
    var g = '<g transform="translate(' + x + ' ' + y + ') rotate(-8)">';
    [[-6, 30], [4, 26], [14, 21], [22, 14]].forEach(function (q, i) { g += '<rect x="' + (q[0] - 5) + '" y="-10" width="11" height="' + (q[1] + 10) + '" rx="5.5" fill="#e8b49a" stroke="#7a4a36" stroke-width="1.6" transform="rotate(' + (-8 + i * 6) + ' ' + q[0] + ' -6)"/>'; });
    g += '<path d="M-22 -14 C-10 -22 20 -20 30 -8 C32 4 18 10 0 8 C-14 8 -24 2 -22 -14 Z" fill="#eebda4" stroke="#7a4a36" stroke-width="1.6"/>';
    g += '<path d="M-14 -2 C-8 2 4 2 14 -2" stroke="#c98c72" stroke-width="1.4" fill="none"/><path d="M26 -10 C34 -4 36 6 30 12" stroke="#7a4a36" stroke-width="1.6" fill="#e8b49a"/>';
    return g + '</g>';
  };
  var sleeve = function (pts, w) { return Z.line(pts, "#2a2016", w + 4) + Z.line(pts, "#d79b8e", w) + Z.line(pts.map(function (p) { return [p[0], p[1] - w * .22]; }), "#e8b7aa", w * .3, ' opacity=".7"'); };
  var m = PERSON.front({ x: 320, y: Y, s: S, legs: "sit", outfit: { base: "woman", colors: { shirt: "#d79b8e", shirtD: "#b57a6e" } }, head: { tilt: 20, turn: .35 }, face: { eyes: .25, mouth: "smile", look: [.6, 1] },
    arms: [{ to: [330, 600], hand: "relaxed", bend: -1 }, { to: [440, 612], hand: "relaxed", bend: 1 }] }), h = m.joints.head;
  panel("غطيها، والبسي ماسك، واغسلي إيدك… وكملي رضاعة", PERSON.sofaFront(320, fl, 640, S) + m.svg + Z.nursingPillow(330, 660, .9) + sleeve([[520, 650], [500, 600], [470, 572], [430, 566]], 40) +
    '<g transform="rotate(-10 ' + bx + ' ' + by + ')">' + Z.babyLying(bx, by, .3, { turn: -30, mouth: .3 }) + '</g>' + sleeve([[180, 640], [240, 610], [320, 588], [360, 584]], 40) + softHand(368, 588) +
    Z.mask(h[0] + 8, h[1] + 44, 104) + chip(320, 60, "كملي رضاعة عادي", "#5e653a") + lab(h[0] + 30, h[1] + 44, 540, 130, "ماسك", "#4a6f8a"));
})();
// 17 warning signs → emergency
panel("سخن، بطل يرضع، أو حبوب مية… على الطوارئ", Z.babyHead(330, 400, 1.0, { flush: 1, blisters: 1 }) + Z.thermo(560, 300, .8, 25, "38.5°") + lab(330, 380, 520, 600, "حبوب مية", "#c0392b") + chip(160, 120, "طوارئ فورًا", "#c0392b"));
