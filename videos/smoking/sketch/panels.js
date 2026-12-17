// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var H = Z.helpers;
function man(o) { return PERSON.side(Object.assign({ dir: 1, outfit: { base: "home", colors: { shirt: "#7d8794", shirtD: "#5f6874" } } }, o)); }
function manF(o) { return PERSON.front(Object.assign({ outfit: { base: "home", colors: { shirt: "#7d8794", shirtD: "#5f6874" } } }, o)); }
// a cigarette held at the wrist of a side figure (pose: the forearm up, the hand at the mouth)
function smoker(x, y, s, o) {
  o = o || {}; var p = man(Object.assign({ x: x, y: y, s: s, arms: [o.arm || { sh: 12, el: 100, hand: "relaxed" }, { sh: -4, el: 14 }], face: o.face || { eyes: .55, mouth: "neutral" }, colors: o.colors }, o.extra || {}));
  var w = p.joints.wrist, h = p.joints.head, cig = Z.cigarette(w[0] + 34 * s, w[1] + 4 * s, s * .13, { rot: -16, ash: .5, puff: o.puff || .3, smokeH: 260 / (s * .12) * .4 });
  return { svg: p.svg + cig, head: h, wrist: w };
}
function measure(x0, x1, y, txt2, col) { return H.line([[x0, y], [x1, y]], col || "#2a2016", 2) + H.line([[x0, y - 8], [x0, y + 8]], col || "#2a2016", 2) + H.line([[x1, y - 8], [x1, y + 8]], col || "#2a2016", 2) + chip((x0 + x1) / 2, y + 34, txt2, col); }

// 1 HOOK: the cigarette in macro, cut open, ember glowing, smoke rising
function cpt(cx, cy, sc, rot, lx, ly) { var r = rot * Math.PI / 180; return [cx + sc * (lx * Math.cos(r) - ly * Math.sin(r)), cy + sc * (lx * Math.sin(r) + ly * Math.cos(r))]; }
var c1 = function (lx, ly) { return cpt(300, 540, 1.08, -28, lx, ly); };
var e1 = c1(232, 0), a1p = c1(282, -6), t1 = c1(-10, 8), f1 = c1(-235, 6), r1 = c1(-140, 14);
// the magnifier: the ember and the ash, three times bigger, in a round lens joined to the stick
var LX = 190, LY = 245, LR = 128, zoom = 3.1, inner = Z.cigarette(LX - zoom * 250, LY, zoom, { ash: .8, puff: .95, smoke: false });
var lens = H.ell(LX, LY + LR + 14, LR * .8, 10, "#2a2016", 0, ' opacity=".12" filter="url(#smsoft)"') + '<clipPath id="lens1"><circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '"/></clipPath><circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '" fill="#f4ecdc"/><g clip-path="url(#lens1)">' + inner + '</g>' +
  '<circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '" fill="none" stroke="#2a2016" stroke-width="7"/><circle cx="' + LX + '" cy="' + LY + '" r="' + (LR - 5) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>' +
  '<path d="M' + (LX - 70) + ' ' + (LY - 80) + ' q40 -30 90 -22" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>';
var tie = '<path d="M' + (LX + LR * .72) + ' ' + (LY + LR * .7) + ' L' + (e1[0] - 22) + ' ' + (e1[1] - 8) + ' M' + (LX + LR * .95) + ' ' + (LY + LR * .25) + ' L' + (e1[0] - 6) + ' ' + (e1[1] - 26) + '" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="6 5" opacity=".6"/>' + H.circ(e1[0] - 4, e1[1] - 6, 30, "none", 0, ' stroke="#2a2016" stroke-width="2" stroke-dasharray="5 4" opacity=".7"');
panel("كلنا عارفين إن السجاير بتموّت…", Z.cigarette(300, 540, 1.08, { rot: -28, ash: .8, puff: .9, cut: 1, smokeH: 380 }) + tie + lens +
  lab(LX - 70, LY - 20, 420, 120, "الجمرة ٩٠٠°", C.ORANGE) + lab(LX + 95, LY - 10, 470, 230, "رماد", C.GREY) + lab(LX - 46, LY + 70, 90, 450, "حرق الورق", "#6b4428") +
  lab(t1[0], t1[1], 420, 700, "تبغ", "#7a4a1e") + lab(f1[0], f1[1], 110, 740, "الفلتر", C.OLIVE) + lab(r1[0], r1[1], 250, 760, "ورق السيجارة", C.GREY) + lab(440, 235, 570, 330, "دخان", C.GREY) +
  chip(470, 50, "+٧٠٠٠ مادة كيماوية", C.ORANGE));
// 2 HOOK: a man on the balcony at night, exhaling, ashtray full of butts
var s2 = smoker(250, 560, 1.9, { puff: .8, face: { eyes: .5, mouth: "o" } });
panel("بس انت شفت بعينك كام واحد مات منها؟", '<rect width="640" height="786" fill="#2e3440" opacity=".08"/>' + s2.svg +
  Z.puff(s2.head[0] + 50 * 1.9 * .5 + 10, s2.head[1] + 12 * 1.9, 70, { k: 1.3 }) + Z.ashtray(470, 650, .75, { n: 8 }) + '<rect x="330" y="676" width="310" height="16" fill="#8a5f36" stroke="#2a2016" stroke-width="2"/>' +
  Z.pack(520, 520, .7, { open: true }));
// 3 HOOK: thirty years in three faces (25, 40, 55) and the cigarettes it adds up to
var p3 = ""; [[25, "#2b211b", 0], [40, "#6b625a", .5], [55, "#b9b4ac", 1]].forEach(function (a, i) {
  var bx = 22 + i * 205, m = man({ x: 62, y: 150 + 166 * 2.9, s: 2.9, face: { eyes: .6 - a[2] * .1, mouth: "neutral", brows: a[2] ? "worried" : "neutral" }, colors: { hair: a[1] } }), h = m.joints.head, wr = "";
  var q = 2.9; if (a[2]) wr = H.line([[h[0] + 6 * q, h[1] - 17 * q], [h[0] + 18 * q, h[1] - 18 * q]], "#9a5a40", 2 * a[2]) + H.line([[h[0] + 7 * q, h[1] - 14 * q], [h[0] + 17 * q, h[1] - 15 * q]], "#9a5a40", 1.6 * a[2]) + H.line([[h[0] + 17 * q, h[1] - 3 * q], [h[0] + 21 * q, h[1] - 6 * q]], "#9a5a40", 1.6 * a[2]) + H.line([[h[0] + 17 * q, h[1] - 1 * q], [h[0] + 22 * q, h[1] - 2 * q]], "#9a5a40", 1.4 * a[2]) + H.line([[h[0] + 18 * q, h[1] + 7 * q], [h[0] + 21 * q, h[1] + 13 * q]], "#9a5a40", 1.8 * a[2]);
  p3 += iconBox(bx, 90, 190, 300, m.svg + wr) + chip(bx + 95, 420, a[0] + " سنة", i ? C.ORANGE : C.OLIVE); });
panel("عشان ده بياخد تلاتين سنة…", p3 + Z.pack(60, 520, .62) + Z.pack(130, 540, .62) + Z.pack(95, 470, .62) +
  '<text x="430" y="600" text-anchor="middle" style="font:800 64px \'Noto Serif\';fill:#bd552f">219,000</text>' + H.txt(430, 650, "سيجارة في ٣٠ سنة", 26) + H.txt(430, 690, "(علبة في اليوم)", 20, C.GREY, 700));
// 4 RULE: the artery cut across, open vs squeezed by nicotine
panel("النيكوتين بيضيّق شرايينك", chip(170, 60, "قبل السيجارة", C.OLIVE) + Z.arteryCut(130, 230, .95, { narrow: 0 }) + chip(170, 420, "بعدها بدقايق", C.ORANGE) + Z.arteryCut(130, 600, .95, { narrow: 1 }) +
  lab(124, 300, 420, 330, "عضلة الشريان", "#a24a3e") + lab(130, 600, 430, 700, "الدم بيعدّي أقل", C.ORANGE) + lab(84, 160, 430, 160, "الغلاف الخارجي", C.OLIVE));
// 5 RULE: carbon monoxide takes oxygen's seat on haemoglobin
panel("وأول أكسيد الكربون بياخد مكان الأكسجين", Z.rbc(140, 140, 70, -12, .9) + Z.rbc(250, 110, 52, 30, .35) + H.line([[180, 190], [250, 290]], "#2a2016", 1.6) +
  '<circle cx="330" cy="470" r="205" fill="#f6e4dc" stroke="#2a2016" stroke-width="3"/>' + Z.hemoglobin(330, 470, 1.25, { load: ["o2", "co", "o2", "co"] }) +
  lab(420, 360, 520, 200, "أكسجين", "#d7453a") + lab(220, 360, 120, 330, "CO قعد مكانه", "#3d3d40") + lab(330, 480, 330, 720, "الهيموجلوبين", C.OLIVE) + lab(130, 160, 470, 70, "كرة دم حمرا", "#a3261f"));
// 6 SPERM: healthy field vs a smoker's (fewer, misshapen, slow)
panel("عددها بيقل، وحركتها بتبطّأ", Z.spermField(320, 210, 175, { n: 16, bad: .1 }) + chip(320, 400, "غير المدخن", C.OLIVE) +
  Z.spermField(320, 590, 160, { n: 7, bad: .6, slow: 1 }) + chip(560, 760, "المدخن", C.ORANGE) + chip(470, 50, "تحت الميكروسكوب", C.GREY));
// 7 DNA: one sperm with its DNA broken
panel("والـDNA اللي جواها بيتكسر", Z.sperm(470, 220, 2.6, 0, { dna: true, speed: 4, tail: 120, amp: 10 }) + lab(478, 190, 380, 70, "الراس فيها الـDNA", C.OLIVE) + lab(380, 222, 440, 360, "الجزء الأوسط: طاقة الحركة", C.ORANGE) + lab(200, 230, 110, 120, "الذيل", C.GREY) +
  Z.dna(330, 560, 1.15, { broken: 1 }) + lab(330, 520, 520, 420, "كسر", "#d7261e"));
// 8 ANALOGY: a sack of seeds by an exhaust pipe
panel("زي شوال بذور اتساب جنب الشكمان", Z.tailpipe(250, 300, 1.0) + Z.sack(330, 560, 1.15, { soot: .6 }) + lab(395, 590, 540, 420, "سخام", "#3b3a3a") + lab(320, 470, 120, 480, "بذور", "#8f5f22"));
// 9 the heart's artery (3–4 mm) and the penile artery (about 1.5 mm), at the same scale
panel("شريان القلب ٣-٤ ملي… والعضو ملي ونص", Z.heart(300, 290, 1.05, { hl: 1 }) + lab(355, 330, 540, 470, "شريان القلب", "#d7261e") +
  Z.arteryRing(200, 620, 56) + Z.arteryRing(470, 620, 24) + measure(144, 256, 700, "٣.٥ ملي", "#b8322a") + measure(446, 494, 700, "١.٥ ملي", C.ORANGE));
// 10 ANALOGY: thick and thin hose, same mud
panel("الطينة بتسد الرفيع الأول", Z.hose(290, 230, .95, { r: 62, mud: .9 }) + Z.hose(290, 540, .95, { r: 30, mud: 2.2 }) + chip(130, 90, "خرطوم تخين", C.OLIVE) + chip(130, 430, "خرطوم رفيع", C.ORANGE) + lab(300, 290, 420, 380, "طينة", "#7a5a37"));
// 11 SKIN: young vs smoker's
panel("الدخان بيكسّر الكولاجين", Z.skinBlock(70, 110, .85, { age: 0 }) + chip(140, 60, "جلد سليم", C.OLIVE) + Z.skinBlock(70, 470, .85, { age: 1 }) + chip(140, 420, "جلد المدخن", C.ORANGE) +
  lab(200, 220, 520, 70, "كولاجين", "#8f4c74") + lab(222, 560, 540, 760, "كولاجين مكسّر", "#8f4c74") + lab(260, 160, 540, 300, "شعيرات دموية", "#b8322a") + lab(180, 520, 450, 420, "تجعيدة", "#8a4a34"));
// 12 MIRROR: the reflection older than he is
var r12 = manF({ x: 0, y: 470, s: 2.5, face: { eyes: .6, tired: true, brows: "worried" }, colors: { hair: "#a9a49c" } }), hh = r12.joints.head;
var q2 = 2.5, wr12 = [[-11, -19, 11, -19], [-9, -16, 9, -16], [-7, -13.5, 7, -13.5]].map(function (w) { return H.line([[hh[0] + w[0] * q2, hh[1] + w[1] * q2], [hh[0], hh[1] + (w[1] - .8) * q2], [hh[0] + w[2] * q2, hh[1] + w[3] * q2]], "#9a5a40", 1.6); }).join("") +
  [-1, 1].map(function (d) { return H.line([[hh[0] + d * 14 * q2, hh[1] - 4 * q2], [hh[0] + d * 17 * q2, hh[1] - 6 * q2]], "#9a5a40", 1.6) + H.line([[hh[0] + d * 14 * q2, hh[1] - 2 * q2], [hh[0] + d * 17.5 * q2, hh[1] - 2 * q2]], "#9a5a40", 1.4) + H.line([[hh[0] + d * 5 * q2, hh[1] + 5 * q2], [hh[0] + d * 8 * q2, hh[1] + 11 * q2]], "#9a5a40", 1.8) + H.line([[hh[0] + d * 6 * q2, hh[1] + 1 * q2], [hh[0] + d * 10 * q2, hh[1] + 1.5 * q2]], "#8a6a5a", 1.4); }).join("");
panel("ووشك يكبر قبلك", Z.mirror(320, 300, 1.1, {}, r12.svg + wr12) + Z.sink(320, 600, 1.0) + lab(320, 150, 540, 60, "شيب بدري", C.GREY) + lab(355, 230, 570, 400, "تجاعيد", "#9a5a40"));
// 13 STAIRS: out of breath, his kid running ahead
var o13 = { x: 80 + 2.5 * 62, s: .95, lean: 30, legs: [{ hip: 46, knee: 62 }, { hip: -4, knee: 14 }], arms: [{ sh: 30, el: 40, hand: "open" }, { sh: 60, el: 10, hand: "open" }], face: { eyes: .5, mouth: "open", brows: "worried" }, colors: { hair: "#4a3a30" } }; o13.y = PERSON.sideHipY(Object.assign({ dir: 1 }, o13), 700 - 3 * 40); var m13 = man(o13);
var ko = Object.assign({ x: 80 + 7.5 * 62, s: .62, dir: 1, head: { tilt: -8 } }, PERSON.walkPose(1.2, 1.1)); var k13 = PERSON.side(Object.assign({ y: PERSON.sideHipY(ko, 700 - 8 * 40) }, ko, { outfit: { base: "casual", colors: { shirt: "#e3b23c", shirtD: "#b88f22" } }, face: { mouth: "smile" } }));
panel("تنهج على السلم وانت بتجري ورا ابنك", Z.stairs(80, 700, 1.0) + m13.svg + k13.svg + Z.puff(m13.joints.head[0] + 40, m13.joints.head[1] + 20, 24, { k: .9 }) +
  H.circ(m13.joints.head[0] - 10, m13.joints.head[1] - 20, 4, "#7fb8d6", 1) + H.circ(m13.joints.head[0] + 6, m13.joints.head[1] - 30, 3, "#7fb8d6", 1) + chip(150, 60, "نَفَسك", C.BLUE));
// 14 QUIT: 20 minutes, then about three months
panel("بعد ٢٠ دقيقة… وفي ٣ شهور", Z.wallClock(170, 200, 120, { min: 20, arc: 1 }) + '<path d="M330 200 h40 l12 -40 l14 70 l12 -30 h50 l10 -20 l12 40 l10 -20 h60" stroke="#b8322a" stroke-width="4" fill="none"/>' + chip(470, 300, "النبض بيهدى", C.ORANGE) +
  Z.calendar(170, 560, 1.15, { flip: 2 }) + Z.sperm(540, 500, 1.4, -20, { tail: 140 }) + chip(470, 690, "حيوانات منوية جديدة", C.OLIVE));
// 15 THE ODD FACT: quit before forty, win back ~90% of the lost years
var bar = '<g data-flat="1">' + H.rect(60, 330, 520, 54, "#e9e2d2", 2) + H.rect(60, 330, 430, 54, "#9fb98a", 0) + H.rect(490, 330, 90, 54, "url(#smh)", 0) + H.rect(490, 330, 90, 54, "#bd552f", 0, 0, ' opacity=".55"') + H.rect(60, 330, 520, 54, "none", 2) +
  H.txt(275, 365, "عمرك", 24) + H.txt(535, 365, "~١٠ سنين", 18, "#fff") + H.line([[300, 300], [300, 420]], "#2a2016", 2) + H.txt(300, 290, "٤٠", 22) + '</g>';
panel("اللي بيبطّل قبل الأربعين بيرجّع ٩٠٪", bar +
  '<text x="320" y="200" text-anchor="middle" style="font:800 110px \'Noto Serif\';fill:#5e653a">90%</text>' + H.txt(320, 250, "من السنين اللي كانت هتضيع", 26) +
  Z.cigarette(320, 620, .55, { burn: .2, ash: .1, puff: 0, smoke: false, rot: 0 }) + '<path d="M210 560 L430 680 M430 560 L210 680" stroke="#bd552f" stroke-width="10" stroke-linecap="round" opacity=".85"/>');
// 16 THE BIO LINE: the drawing blurs, a hand taps the link
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.heart(320, 380, 1.2, {}), 2.6, { phase: "in", w: 640, h: 786 }));
// 17 ONE BODY at 100%
var b17 = manF({ x: 260, y: 470, s: 1.2, face: { mouth: "smile", eyes: 1 } });
panel("عندك جسم واحد… مية في المية", b17.svg + H.rect(470, 170, 70, 420, "#e9e2d2", 2.4, 12) + H.rect(478, 178, 54, 404, "#9fb98a", 0, 8) + H.rect(478, 178, 54, 404, "url(#sms)", 0, 8) +
  '<text x="505" y="150" text-anchor="middle" style="font:800 40px \'Noto Serif\';fill:#5e653a">100%</text>');
