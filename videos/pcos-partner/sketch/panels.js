// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var t = window.__t, P = PERSON, W = { outfit: "woman" }, M = { outfit: "casual" };
function sitAt(x, y, s, out, face, arms, head) { return P.front({ x: x, y: y, s: s, legs: "sit", outfit: out, breath: .5, head: head || {}, face: face, arms: arms }); }
// 1 hook: the same plate, she gains weight
(function () { var fl = 760, s = 1.05, top = fl - 172 * s, hy = fl - 118 * s;
  var m = sitAt(190, hy, s, "casual", { mouth: "smile", look: [.3, .2] }, [{ to: [150, top + 6], hand: "relaxed", bend: -1 }, { to: [235, top + 4], hand: "fist", bend: 1 }], { turn: .2 });
  var w = sitAt(450, hy, s, { base: "woman" }, { brows: "worried", mouth: "frown", look: [-.2, .5] }, [{ to: [405, top + 4], hand: "fist", bend: -1 }, { to: [495, top + 6], hand: "relaxed", bend: 1 }], { turn: -.2, tilt: -4 });
  panel("بتاكل نفس أكلك… وهي اللي وزنها بيزيد", Z.chair(190, fl, s) + Z.chair(450, fl, s) + m.svg + w.svg + Z.tableFront(70, fl, 500, s) + Z.plate(190, top + 14, 1.15, 1) + Z.plate(450, top + 14, 1.15, 1) +
    chip(320, 90, "نفس الطبق", C.OLIVE) + chip(540, 200, "+ ٣ كيلو", C.ORANGE) + Z.line([[540, 260], [540, 222]], C.ORANGE, 5) + '<path d="M528 232 L540 214 L552 232 Z" fill="' + C.ORANGE + '"/>'); })();
// 2 eight hours, wakes up drained
(function () { var fl = 700, s = 1.0, x0 = 40, wB = 470, top = fl - 120 * s;
  var p = P.side({ x: x0 + 210, y: top - 29 * s, s: s, dir: -1, rot: 90, outfit: { base: "woman" }, breath: .5, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: .45, brows: "worried", mouth: "frown", tired: true } });
  var hd = p.joints.head;
  panel("بتنام ٨ ساعات… وتصحى تعبانة", Z.bedSide(x0, fl, wB, s) + '<ellipse cx="' + (hd[0] + 6) + '" cy="' + (top - 8) + '" rx="50" ry="16" fill="#efe6d2" stroke="#2a2016" stroke-width="2"/>' + p.svg + Z.blanket(x0 + 10, x0 + 330, top, s) +
    '<rect x="530" y="' + (fl - 175) + '" width="100" height="175" fill="#8a6040" stroke="#2a2016" stroke-width="2"/>' + Z.clock(580, fl - 220, 1.4, 8, 0) + Z.battery(470, 200, .85, .12)); })();
// 3 where it is: the uterus, the tubes, the two ovaries
panel("اسمها تكيّس المبايض", Z.uterusFront(320, 300, .98, { hi: "ovary" }) + lab(552, 382, 520, 560, "المبيض", C.ORANGE) + lab(88, 382, 130, 560, "المبيض", C.ORANGE) + lab(320, 420, 320, 690, "الرحم", C.OLIVE) + lab(470, 250, 520, 130, "قناة فالوب", C.BLUE));
// 4 a healthy month: one follicle grows
panel("كل شهر بيكبّر بويضة واحدة", Z.ovaryCut(330, 400, 1.55, { dom: .95 }) + lab(220, 410, 150, 640, "بويضة بتكبر", C.ORANGE) + lab(330, 270, 420, 130, "المبيض من جوه", C.OLIVE));
// 5 ovulation
panel("لحد ما تنضج وتخرج", Z.ovaryCut(370, 430, 1.3, { dom: 1, ovulate: 1 }) + Z.line([[240, 395], [205, 330], [150, 290]], C.ORANGE, 3, ' stroke-dasharray="3 9"') + lab(205, 318, 170, 150, "البويضة خرجت", C.ORANGE));
// 6 PCOS: many start and stop halfway, a string of pearls
panel("تبدأ وتقف في نص الطريق… زي عقد لولي", Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + lab(180, 330, 120, 140, "بويضات وقفت", C.ORANGE) +
  iconBox(430, 600, 190, 160, Z.usFan(95, 60, 1, t)) + '<text x="525" y="590" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">شكلها في السونار</text>');
// 7 male hormones out of the ovary
panel("هرمونات ذكورة زيادة عن اللزوم", Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: 1 }) + Z.testo(300, 170, 1.5, 0) + chip(320, 300, "تستوستيرون", C.ORANGE));
// 8 insulin knocks, the door opens (normal)
panel("الإنسولين بيخبّط… والباب يفتح", Z.cellWall(320, 380, 1, { knock: 1, open: 1 }) + lab(210, 270, 120, 120, "الإنسولين", C.ORANGE) + lab(420, 410, 520, 120, "باب السكر", C.OLIVE) + lab(560, 300, 560, 640, "جوه الخلية", C.BLUE) + chip(120, 620, "الخلية", "#6d6a64"));
// 9 resistance: nobody answers
panel("الإنسولين يخبّط… ومحدش يفتح", Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + lab(440, 220, 520, 110, "سكر متراكم بره", C.OLIVE) + chip(420, 470, "✗ الباب مقفول", C.ORANGE));
// 10 extra insulin stores fat
panel("الإنسولين الزيادة بيخزّن دهون", Z.fatCells(320, 360, 1, { fill: .95 }) + lab(320, 360, 450, 690, "خلية دهون مليانة", C.ORANGE));
// 11 the link-in-bio hook
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.ovaryCut(320, 400, 1.3, { pcos: 1 }), 2.6, { phase: "in" }));
// 12 sugar up and down, energy crashes like a phone
panel("سكرها يعلى وينزل… فطاقتها تقع فجأة", Z.sugarChart(40, 90, 560, 300, 1) + '<text x="60" y="78" style="font:800 20px \'Noto Sans Arabic\';fill:#bd552f">السكر في الدم</text>' + Z.battery(200, 590, 1.05, .9) + Z.battery(440, 590, 1.05, .12) + Z.line([[262, 590], [372, 590]], C.INK, 4) + '<path d="M368 578 L388 590 L368 602 Z" fill="#2a2016"/>');
// 13 acne, chin hair, hair loss
(function () { var s = 4.4, o = { x: 320, y: 300 + 166 * s, s: s, outfit: { base: "woman" }, legs: "stand", breath: .5, face: { brows: "worried", mouth: "frown", look: [0, .3] } }, p = P.front(o), h = p.joints.head, u = s, g = p.svg;
  [[-.42, .1], [-.35, .28], [-.5, .3], [.4, .14], [.33, .3], [.48, .25], [-.2, .52], [.18, .5], [.02, .62]].forEach(function (q, i) { var x = h[0] + q[0] * 37 * u, y = h[1] + q[1] * 52 * u; g += '<circle cx="' + x + '" cy="' + y + '" r="' + (6 + 4 * Z.rnd(i)) + '" fill="#d0675c" opacity=".85"/><circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="2.4" fill="#f7d8c4"/>'; });
  for (var i = 0; i < 22; i++) { var x = h[0] + (-.25 + .5 * Z.rnd(i + 30)) * 37 * u, y = h[1] + (.44 + .08 * Z.rnd(i + 40)) * 52 * u; g += Z.line([[x, y], [x + 4 - 8 * Z.rnd(i), y + 10], [x + 6 - 12 * Z.rnd(i + 2), y + 20]], "#2f2219", 2.8); }
  var sc = ""; for (var j = 0; j < 40; j++) { var hx = 20 + 150 * Z.rnd(j + 60), thin = hx > 60 && hx < 130; if (thin && j % 3) continue; sc += Z.line([[hx, 160], [hx + 6 - 12 * Z.rnd(j), 90], [hx + 10 - 20 * Z.rnd(j + 1), 20]], "#3b2519", thin ? 1.2 : 3); }
  panel("حبوب، وشعر في الدقن، وشعر الراس بيقع", g + lab(h[0] + .48 * 37 * u, h[1] + .25 * 52 * u, 560, 420, "حبوب", C.ORANGE) + lab(h[0] - .1 * 37 * u, h[1] + .5 * 52 * u, 130, 560, "شعر في الدقن", C.OLIVE) +
    iconBox(18, 60, 190, 170, '<rect width="190" height="170" fill="#f0cdb5"/>' + sc) + '<text x="113" y="52" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">شعر الراس بيخف</text>'); })();
// 14 mood: patience beats advice
(function () { var fl = 740, s = 1.0, y = fl - 114 * s;
  var wo = { x: 410, y: y, s: s, legs: "sit", slump: .5, outfit: { base: "woman" }, breath: .5, head: { tilt: 8, turn: -.2, nod: .15 }, face: { eyes: .5, brows: "worried", mouth: "frown" } };
  var gh = P.front(wo).joints.head; wo.arms = [{ to: [370, y + 4], hand: "relaxed", bend: -1 }, { to: [gh[0] + 23, gh[1] - 13], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  var wP = P.front(wo);
  var man = P.front({ x: 230, y: y, s: s, legs: "sit", outfit: "casual", breath: .5, head: { tilt: 6, turn: .35 }, face: { brows: "worried", mouth: "smile", look: [.6, .2] }, arms: [{ to: [190, y + 4], hand: "relaxed", bend: -1 }, { to: [362, y - 112], hand: "flat", bend: 1, front: true, rot: 10 }] });
  panel("القلق والاكتئاب عندهم أكتر… فالصبر أنفع", P.sofaFront(320, fl, 470, s) + wP.svg + man.svg + chip(320, 90, "الصبر أنفع من النصيحة", C.BLUE)); })();
// 15 many still conceive
panel("كتير منهم بيخلّفوا، خصوصًا مع العلاج الصح", Z.ovaryCut(330, 280, 1.15, { pcos: .35, dom: 1, ovulate: .85 }) + Z.pregTest(320, 620, 1.35, 2, -8) + lab(300, 618, 140, 720, "خطين", C.ORANGE));
// 16 cook together
(function () { var fl = 760, s = 1.0, top = fl - 190 * s, hy = fl - 208 * s;
  var m = P.front({ x: 200, y: hy, s: s, legs: "stand", outfit: { base: "casual" }, breath: .5, head: { turn: .3 }, face: { mouth: "smile", look: [.5, .3] }, arms: [{ to: [170, top - 6], hand: "relaxed", bend: -1 }, { to: [250, top - 8], hand: "fist", bend: 1 }] });
  var w = P.front({ x: 440, y: hy, s: s, legs: "stand", outfit: { base: "woman" }, breath: .5, head: { turn: -.3 }, face: { mouth: "smile", look: [-.5, .3] }, arms: [{ to: [400, top - 10], hand: "relaxed", bend: -1 }, { to: [480, top - 8], hand: "relaxed", bend: 1 }] });
  panel("كُلوا أكل متوازن سوا", m.svg + w.svg + Z.counter(60, fl, 520, s)); })();
// 17 walk together
(function () { var fl = 720, ph = t * 3, o = function (x, out, k) { var q = Object.assign({ x: x, s: 1, dir: 1, lean: 3, outfit: out, breath: .5, face: { mouth: "smile" } }, P.walkPose(ph + k, 1)); q.y = P.sideHipY(q, fl); return P.side(q).svg; };
  panel("اتمشّوا سوا", Z.line([[0, fl + 2], [640, fl + 2]], C.INK, 2) + '<rect x="0" y="' + (fl + 2) + '" width="640" height="90" fill="#d8cdb3"/>' + o(250, { base: "woman" }, 0) + o(400, "casual", 1.3)); })();
// 18 go with her to the (woman) doctor
(function () { var fl = 760, s = .95, y = fl - 114 * s;
  var doc = P.front({ x: 490, y: fl - 208 * s, s: s, legs: "stand", outfit: { base: "doctor", tie: false, hair: "long", fem: true }, breath: .5, head: { turn: -.35 }, face: { mouth: "smile", look: [-.6, 0] }, arms: [{ to: [330, fl - 470], hand: "point", straight: true, front: true }, { to: [520, fl - 210], hand: "relaxed", bend: 1 }] });
  var w = P.front({ x: 150, y: y, s: s, legs: "sit", outfit: { base: "woman" }, breath: .5, head: { turn: .3 }, face: { look: [.6, -.2] } }), m = P.front({ x: 300, y: y, s: s, legs: "sit", outfit: "casual", breath: .5, head: { turn: .3 }, face: { look: [.5, -.3] } });
  panel("وروح معاها للدكتورة", Z.screen(320, 170, .95, Z.usFan(320, 160, .9, t)) + Z.chair(150, fl, s) + Z.chair(300, fl, s) + w.svg + m.svg + Z.chairFront(150, fl, s) + Z.chairFront(300, fl, s) + doc.svg); })();
// 19 the odd fact: not cysts at all
panel("الأكياس دي مش أكياس… دي بويضات وقفت", Z.cystVsFollicle(320, 380, 1.15) + chip(170, 180, "كيس حقيقي", "#6d6a64") + chip(470, 180, "بويضة وقفت", C.ORANGE) + lab(170, 420, 170, 640, "مية بس", C.BLUE) + lab(438, 420, 470, 640, "جواه بويضة", C.ORANGE));
