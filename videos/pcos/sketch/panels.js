// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var O = C.ORANGE, OL = C.OLIVE, BL = C.BLUE, RD = C.RED;
function woman(x, hipY, s, o) { return PERSON.front(Object.assign({ x: x, y: hipY, s: s, outfit: "womanCasual", breath: .4 }, o || {})).svg; }
function lens(cx, cy, r, inner, col) { var id = "ln" + (N * 100 + Math.round(cx)); return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#2a2016" opacity=".12"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f3ebda"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (col || O) + '" stroke-width="5"/>'; }
function cross(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c0392b" stroke-width="12" stroke-linecap="round"/>'; }

// 1 HOOK: the woman, her pelvis seen through a window, and the organs magnified: uterus, tubes, fimbriae, ligaments, vessels, two polycystic ovaries glowing
var hipY1 = 420;
panel("لو عندك تكيس على المبايض…",
  woman(150, hipY1, 1.62, { face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [196, hipY1 - 12], hand: "flat" }] }) +
  lens(150, hipY1 - 10, 34, Z.uterusFront(150, hipY1 - 30, .105, { pcos: true, glow: 1 }), O) +
  '<path d="M180 ' + (hipY1 - 30) + ' L300 300 M182 ' + (hipY1 + 10) + ' L330 520" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>' +
  lens(430, 400, 205, Z.uterusFront(430, 300, .7, { pcos: true, glow: .9 }), O) +
  lab(290, 376, 300, 140, "المبيض", O) + lab(438, 380, 470, 645, "الرحم", OL) + lab(330, 320, 560, 160, "قناة فالوب", "#6d6a64"));

// 2 the problem isn't in the ovary: the polycystic ovary cut open, crossed out
panel("فالمشكلة غالبًا مش في المبايض خالص",
  Z.ovaryCut(320, 360, 1.0, { pcos: true }) + cross(320, 360, 120) + chip(320, 600, "مش هنا البداية", O) + lab(150, 300, 120, 120, "مبيض متكيس", OL));

// 3 it starts in your muscles: bone, tendon, the muscle, its bundles and one fibre
panel("المشكلة بتبدأ في عضلاتك",
  Z.muscleBundle(300, 380, .78) + lab(118, 392, 110, 560, "الوتر", "#6d6a64") + lab(300, 330, 280, 160, "العضلة", O) +
  lab(458, 380, 560, 560, "حُزم", OL) + lab(478, 538, 470, 680, "خلية عضلة", BL));

// 4 after you eat, sugar enters the blood
panel("بعد ما بتاكلي، السكر بيدخل الدم",
  Z.vessel(320, 450, .98, { sugar: .8 }) + iconBox(30, 40, 230, 200, Z.loaf(115, 100, .72)) + lab(380, 400, 470, 120, "سكر", O) + lab(150, 330, 380, 640, "كرات دم حمرا", RD));

// 5 insulin is a key that opens the cell's door
panel("الإنسولين ده مفتاح، بيفتح باب الخلية",
  Z.membrane(320, 400, .98, { state: "open" }) + lab(240, 225, 90, 90, "الإنسولين", O) + lab(196, 300, 80, 560, "القفل", OL) + lab(440, 400, 560, 240, "باب السكر", BL));

// 6 the biggest place that takes the sugar is your muscles (a woman, the big muscles lit, sugar streaming in)
var hipY6 = 420, w6 = woman(320, hipY6, 1.62, { face: { mouth: "smile" } }), glowT = "";
[[290, hipY6 + 90], [352, hipY6 + 90], [262, hipY6 - 170], [380, hipY6 - 170]].forEach(function (p, i) { glowT += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (i < 2 ? 40 : 26) + '" ry="' + (i < 2 ? 110 : 70) + '" fill="url(#pcglow)" opacity=".85"/>'; });
var sug6 = ""; for (var i6 = 0; i6 < 10; i6++) sug6 += Z.glucose(80 + (i6 % 2) * 470 + Z.rnd(i6) * 30, 120 + i6 * 52, 13, i6);
panel("وأكبر مكان بيشيل السكر ده هو عضلاتك", w6 + glowT + sug6 + lab(352, hipY6 + 90, 520, 600, "عضلات الرجل", O) + lab(262, hipY6 - 170, 120, 200, "عضلات الدراع", O));

// 7 with PCOS the lock jams: the key won't turn, rust on the lock, the gates stay inside, sugar piles up outside
panel("بس في التكيس، الكالون بيعصلج",
  Z.membrane(320, 400, .98, { state: "stuck" }) + lab(196, 300, 80, 560, "القفل معصلج", O) + lab(440, 520, 560, 640, "الأبواب جوه", BL) + chip(470, 120, "السكر برا", "#6d6a64"));

// 8 like an old door
panel("زي باب قديم، تلفّي المفتاح… ومايفتحش", Z.oldDoor(320, 400, .98));

// 9 the pancreas makes more and more keys: the gland in its duodenal curve, the islet magnified, keys pouring out
panel("فالبنكرياس يطلّع مفاتيح أكتر وأكتر",
  Z.pancreas(355, 500, .7, { keys: 1, islet: [-150, -390] }) + lab(420, 470, 520, 680, "البنكرياس", O) + lab(110, 560, 110, 710, "الإتني عشر", "#6d6a64") + lab(250, 230, 120, 60, "خلايا بيتا", BL));

// 10 the extra insulin reaches the ovary: one follicle up close, keys on the theca cells, testosterone leaving
panel("ويقولها: طلّعي هرمونات ذكورة أكتر",
  Z.follicleZoom(300, 380, 1.0, { theca: true, keys: 1, testo: 1 }) + lab(300, 600, 160, 700, "خلايا الثيكا", O) + lab(370, 440, 520, 690, "البويضة", OL) + lab(470, 300, 560, 120, "هرمون ذكورة", O));

// 11 acne, extra hair, the missed period: her face up close (the person kit) with spots on the cheek and jaw and coarse chin hairs
var fs = 4.2, fHip = 900, face = PERSON.front({ x: 320, y: fHip, s: fs, outfit: "womanCasual", face: { mouth: "frown", brows: "worried", look: [.3, .1] } }).svg, spots = "";
var FC = [320, fHip - 0.415 * 400 * fs];
[[-58, 28, 9], [-40, 52, 7], [62, 40, 8], [48, 70, 6], [-70, 60, 6], [30, -64, 6]].forEach(function (a) { var x = FC[0] + a[0] * 1.27, y = FC[1] + a[1] * 1.27, r = a[2] * 1.25;
  spots += '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="#d77a6c" opacity=".45"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#cf6253" stroke="#9a3b30" stroke-width="1.4"/><circle cx="' + x + '" cy="' + (y - 1) + '" r="' + (r * .38) + '" fill="#fbf1d8"/><circle cx="' + (x - r * .4) + '" cy="' + (y - r * .45) + '" r="' + (r * .2) + '" fill="#fff" opacity=".8"/>'; });
[[-14, 70, 1.9], [2, 73, 1.6], [16, 69, 1.3], [-26, 64, 2.2], [26, 64, 1.1], [-8, 38, 2.6], [8, 38, .5]].forEach(function (h) { var x = FC[0] + h[0] * 1.27, y = FC[1] + h[1] * 1.27, a = h[2];
  spots += '<path d="M' + x + ' ' + y + ' q' + (Math.cos(a) * 9) + ' ' + (Math.sin(a) * 9) + ' ' + (Math.cos(a + .4) * 18) + ' ' + (Math.sin(a + .4) * 18) + '" stroke="#241812" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; });
panel("الحبوب، والشعر الزيادة، والدورة اللي بتغيب",
  '<g clip-path="url(#topc11)">' + face + spots + '</g><clipPath id="topc11"><rect width="640" height="400"/></clipPath><path d="M0 400 H640" stroke="#2a2016" stroke-width="2"/>' +
  Z.calendar(320, 600, .72, { days: [3, 4, 5, 6], missing: true, title: "الدورة" }) + lab(FC[0] - 74, FC[1] + 36, 90, 60, "حبوب", RD) + lab(FC[0] - 18, FC[1] + 92, 540, 60, "شعر خشن", "#6d6a64"));

// 12 on the scan: a string of pearls (the drawing beside the real ultrasound)
var us = '<image href="../img/PCOS-gray.jpg" x="384" y="34" width="230" height="324" preserveAspectRatio="xMidYMid slice"/>';
panel("وتبان على السونار زي عقد لولي",
  '<rect x="378" y="28" width="242" height="336" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/>' + us + chip(498, 392, "الصورة الحقيقية", "#2a2016") +
  Z.ovaryCut(260, 590, .72, { pcos: true }) + lab(110, 520, 90, 380, "عقد اللولي", O));

// 13 not cysts: eggs stopped halfway (a normal ovary with its ripe follicle vs the polycystic one)
panel("لأ، دي بويضات واقفة مستنية",
  Z.ovaryCut(320, 200, .62) + chip(320, 40, "مبيض طبيعي", OL) + lab(245, 188, 90, 340, "بويضة بتكمل", OL) +
  Z.ovaryCut(320, 560, .62, { pcos: true }) + chip(320, 400, "مبيض متكيس", O) + lab(208, 520, 90, 700, "بويضات واقفة", O));

// 14 even a slim woman's muscles can shut the door on insulin
var hipY14 = 420;
panel("حتى البنت الرفيعة",
  PERSON.front({ x: 200, y: hipY14, s: 1.62, outfit: "woman", breath: .4, face: { mouth: "neutral", brows: "worried" } }).svg +
  lens(470, 220, 150, Z.membrane(470, 230, .48, { state: "stuck" }), O) + '<path d="M228 ' + (hipY14 + 90) + ' L400 340" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>' +
  Z.scale(470, 600, .62, { kg: "52.0" }));

// 15 the moving muscle pulls the sugar in without a key: the woman walking, the cell wall with the gates rising by themselves
var wp = PERSON.walkPose(.9), o15 = Object.assign({ x: 170, s: 1.5, outfit: { base: "womanCasual", colors: { shirt: "#9fb6c6", shirtD: "#7f97a6" } }, face: { mouth: "smile" } }, wp); o15.y = PERSON.sideHipY(o15, 760);
panel("العضلة وهي بتتحرك، بتسحب السكر لوحدها",
  PERSON.side(o15).svg + '<ellipse cx="180" cy="' + (o15.y + 80) + '" rx="40" ry="90" fill="url(#pcglow)" opacity=".7"/>' +
  lens(450, 240, 170, Z.membrane(450, 260, .54, { state: "move" }), O) + chip(450, 450, "من غير مفتاح", O));

// 16 the weight barely moved, but insulin dropped
var keysA = "", keysB = ""; for (var k = 0; k < 9; k++) keysA += Z.key(90 + (k % 3) * 80, 440 + Math.floor(k / 3) * 62, .55, -25); for (k = 0; k < 3; k++) keysB += Z.key(400 + k * 80, 500, .55, -25);
panel("الوزن ماتغيرش تقريبًا… ومع ذلك الإنسولين قلّ",
  Z.scale(170, 220, .62, { kg: "68.0" }) + Z.scale(470, 220, .62, { kg: "67.6" }) + chip(170, 60, "قبل", "#6d6a64") + chip(470, 60, "بعد", OL) +
  keysA + keysB + chip(170, 650, "إنسولين كتير", O) + chip(470, 650, "إنسولين أقل", OL) + '<path d="M300 520 h60" stroke="#2a2016" stroke-width="4"/><path d="M362 520 l-14 -9 v18 z" fill="#2a2016"/>');

// 17 one in ten women
var row = ""; for (var r = 0; r < 10; r++) { var hx = 50 + (r % 5) * 135, hy = 250 + Math.floor(r / 5) * 330, on = r === 6;
  row += (on ? '<ellipse cx="' + hx + '" cy="' + (hy - 60) + '" rx="60" ry="170" fill="url(#pcglow)" opacity=".8"/>' : '') + PERSON.front({ x: hx, y: hy, s: .78, outfit: on ? "woman" : { base: "womanCasual", colors: { shirt: ["#d8c7b3", "#b9c6cf", "#cdb9c6", "#c9cfb4", "#e0c9a8"][r % 5] } }, vol: .7, face: { mouth: on ? "neutral" : "smile" } }).svg; }
panel("واحدة من كل عشر ستات عندها تكيس", row + chip(320, 50, "١ من ١٠", O));

// 18 anatomy reference: the uterus opened (muscle wall, lining, cavity, cervix) with normal ovaries
panel("(تشريح) الرحم والمبايض من جوه",
  Z.uterusFront(320, 230, .98, { cut: true }) + lab(320, 300, 320, 700, "بطانة الرحم", RD) + lab(250, 280, 90, 620, "عضلة الرحم", OL) + lab(124, 336, 100, 140, "المبيض", O) + lab(578, 330, 560, 600, "الأوعية", BL));
