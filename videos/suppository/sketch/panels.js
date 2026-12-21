// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", BLUE: "#2f6fd0", OR: "#bd552f", GOLD: "#9a7a1a", SLATE: "#4a6f8a" };
var EG = "egypt", T = window.__t || 0;
var KID = { on: false, head: 1.32, leg: .7, trunk: .78, arm: .76 };
function bubble(cx, cy, rx, ry, inner) { return '<ellipse cx="' + (cx - rx * .9) + '" cy="' + (cy + ry * 1.25) + '" rx="9" ry="7" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><ellipse cx="' + (cx - rx * 1.15) + '" cy="' + (cy + ry * 1.6) + '" rx="5" ry="4" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
  '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/>' + inner; }
function qmark(x, y, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + sz + 'px \'Noto Serif\';fill:' + (col || "#bd552f") + '">؟</text>'; }
function mark(x, y, ok) { return ok ? '<path d="M' + (x - 18) + ' ' + y + ' l12 14 l24 -30" stroke="#4f8a3a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M' + (x - 16) + ' ' + (y - 16) + ' l32 32 M' + (x + 16) + ' ' + (y - 16) + ' l-32 32" stroke="#c3203a" stroke-width="8" stroke-linecap="round"/>'; }
function arrowP(pts, col, w) { return Z.line(pts, col, w || 5, ' marker-end="url(#spArr' + (col === "#4f8a3a" ? "G" : col === "#c3203a" ? "R" : "") + ')"'); }

// 1 hook: the Egyptian physician thinking, hand to his chin; in the bubble a suppository; in front the blister strip, one cell
//   torn open and the suppository sliding out, glowing
panel("هو اللي اخترع اللبوسة… كان بيفكر في إيه؟", (function () {
  var p = PERSON.front({ x: 200, y: 520, s: 1.45, outfit: EG, face: { brows: "raised", look: [.6, -.6], mouth: "neutral" }, head: { tilt: -6 }, breath: .4,
    arms: [{}, {}] });
  return Z.relief(0, 0, 640, 786, { seed: 3 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".25"/>' + p.svg + bubble(460, 130, 130, 84, Z.supp(392, 130, 1.3, 0, { glow: .8, noShadow: 1 })) +
    qmark(590, 250, 80) + Z.blister(250, 560, 1.15, -16, { open: 3, out: .45, glow: .6 });
})());

// 2 hook: why there of all places? the rectum in section, a suppository at the door, a big question mark
panel("وليه اختار المكان ده بالذات؟", Z.rectumCut(320, 140, 1.12, { supp: { y: 460, rot: -90, s: .92 } }) + qmark(320, 120, 120, "#bd552f") +
  lab(-60 + 320 + 20, 330, 150, 110, "المستقيم", C2.OR) + lab(320 + 90, 640, 520, 720, "العضلة العاصرة", C2.RED));

// 3 hook: how does it even reach the blood? a vein cut open, red cells streaming; the suppository below, a dotted «?» path up
panel("وإزاي يوصل للدم أصلاً؟", Z.vessel(60, 230, 1, {}) + Z.supp(140, 600, 2.6, -8, { glow: .7 }) +
  Z.line([[330, 560], [400, 470], [360, 400], [420, 330]], "#bd552f", 5, ' stroke-dasharray="10 8" marker-end="url(#spArr)"') + qmark(470, 520, 110) +
  lab(200, 200, 140, 80, "الدم", C2.RED) + lab(250, 590, 380, 720, "اللبوسة", C2.SLATE));

// 4 the Ebers papyrus
panel("في بردية اسمها «إيبرس»…", Z.papyrus(150, 120, 1.15, { hl: 6 }) + chip(320, 80, "بردية إيبرس", C2.GOLD) + chip(320, 700, "~ 1550 ق.م", "#2a2016") + lab(440, 268, 560, 180, "وصفة بالأحمر", C2.RED));

// 5 the belief: all illness is rot forming in the belly — the physician points at a patient's belly; the rot inset
panel("المرض كله عفن بيتكوّن في البطن", (function () {
  var pt = PERSON.front({ x: 430, y: 560, s: 1.25, outfit: { base: EG, colors: { shirt: "#e6dcc6", shirtD: "#bfb196" } }, face: { brows: "worried", mouth: "frown", eyes: .7 }, breath: .5,
    arms: [{ to: [400, 500], bend: 1, hand: "relaxed" }, {}] });
  var dr = PERSON.front({ x: 150, y: 600, s: 1.25, outfit: EG, face: { brows: "neutral", look: [.8, .2] }, arms: [{}, { to: [360, 470], straight: true, hand: "point" }] });
  var rot = ""; for (var i = 0; i < 14; i++) { var a = i * 2.4 + T, r = 10 + i * 4; rot += '<path d="M' + (440 + Math.cos(a) * r) + ' ' + (170 + Math.sin(a) * r * .8) + ' q10 -8 18 2" stroke="' + (i % 2 ? "#4f6a2a" : "#2f3f1a") + '" stroke-width="' + (3 + i * .3) + '" fill="none" opacity=".85"/>'; }
  var gut = ""; for (var g = 0; g < 9; g++) { var gx = 370 + (g % 3) * 48, gy = 130 + Math.floor(g / 3) * 40; gut += '<path d="M' + (gx - 24) + ' ' + gy + ' c8 -24 40 -24 48 0 c-8 24 -40 24 -48 0" fill="#f0c3b6" stroke="#9c5a4c" stroke-width="2"/>'; }
  var cloud = ""; for (var c = 0; c < 10; c++) cloud += '<circle cx="' + (400 + Math.cos(c * 1.7 + T) * 40) + '" cy="' + (180 + Math.sin(c * 2.3) * 30) + '" r="' + (14 + c % 3 * 6) + '" fill="#3f4f22" opacity=".35"/>';
  return dr.svg + pt.svg + '<circle cx="440" cy="170" r="110" fill="#e8c9b4" stroke="#2a2016" stroke-width="3"/><clipPath id="g5"><circle cx="440" cy="170" r="107"/></clipPath><g clip-path="url(#g5)">' + gut + cloud + rot + '</g><circle cx="440" cy="170" r="110" fill="url(#khs)"/>' +
    Z.line([[420, 280], [436, 500]], "#2a2016", 1.6) + chip(200, 110, "«عفن» في البطن", "#4f6a2a");
})());

// 6 the royal doctor and his title
panel("لقبه الرسمي: «راعي الشرج الملكي»", (function () {
  var p = PERSON.front({ x: 300, y: 560, s: 1.5, outfit: EG, face: { mouth: "smile", brows: "raised" }, breath: .4, arms: [{ rel: [-30, 90], hand: "relaxed" }, { rel: [20, 100], hand: "relaxed" }] });
  var col = function (cx) { return '<rect x="' + (cx - 34) + '" y="60" width="68" height="700" fill="#e4cfa0" stroke="#2a2016" stroke-width="2"/><rect x="' + (cx - 34) + '" y="60" width="68" height="700" fill="url(#khs)"/>' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<path d="M' + (cx - 34) + ' ' + (130 + k * 110) + ' h68" stroke="#b89a5e" stroke-width="2"/><path d="M' + (cx - 14) + ' ' + (100 + k * 110) + ' h28 m-14 -10 v30" stroke="#3f63a8" stroke-width="3"/>'; }).join(''); };
  return Z.relief(0, 0, 640, 786, { seed: 9 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".2"/>' + p.svg + '<rect x="160" y="70" width="320" height="86" rx="43" fill="#f4e2a8" stroke="#2a2016" stroke-width="3"/>' +
    '<path d="M200 112 h40 M260 96 v34 m-10 -18 h20 M300 112 q10 -20 20 0 t20 0 M380 100 a10 10 0 1 0 0.1 0 M420 96 l14 30 l14 -30" stroke="#2a2016" stroke-width="4" fill="none"/>' + chip(320, 200, "راعي الشرج الملكي", C2.GOLD);
})());

// 7 today: a child with a fever who throws up every medicine
panel("لو ابنك سخن وكل ما تديله دوا يرجّعه…", (function () {
  var kid = PERSON.front({ x: 250, y: 520, s: 1.05, toon: KID, outfit: { base: "casual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, legs: "sit", face: { brows: "worried", mouth: "frown", eyes: .55, tired: true }, head: { turn: .35, tilt: 8 }, breath: .7, arms: [{ rel: [10, 60], hand: "relaxed" }, { to: [300, 420], hand: "flat" }] });
  var mom = PERSON.front({ x: 500, y: 560, s: 1.2, outfit: "woman", face: { brows: "worried", mouth: "neutral", look: [-.8, .2] }, arms: [{ to: [360, 440], hand: "relaxed", bend: -1 }, {}] });
  return Z.bed(260, 640, .95) + kid.svg + Z.blanket(260, 640, .95) + mom.svg + Z.spoon(330, 438, .7, 190, { drip: .5 }) + Z.basin(110, 690, .8) +
    '<ellipse cx="250" cy="300" rx="70" ry="60" fill="url(#spHot)"/>' + Z.thermo(330, 150, 1.25, 0, { temp: "39.4" }) + chip(420, 90, "سخن ٣٩ ونص", C2.RED);
})());

// 8 made of a fat like cocoa butter: the pod, the chunks, the suppository cut open with the drug through it
panel("دهن زي زبدة الكاكاو… ويسيح على حرارة الجسم", Z.cocoaPod(320, 170, 1.4) + Z.butterChunk(150, 370, 1.4, 10, 3) + Z.butterChunk(300, 400, 1, -20, 7) + Z.butterChunk(440, 380, .8, 30, 11) +
  Z.supp(120, 600, 3.8, -8, { cut: 1 }) + lab(300, 390, 480, 290, "زبدة الكاكاو", C2.GOLD) + lab(300, 576, 420, 720, "الدوا جواها", C2.OR) + chip(470, 520, "بتسيح على حرارة الجسم", C2.RED));

// 9 like chocolate melting in your pocket in summer
panel("زي الشوكولاتة اللي بتسيح في جيبك في الصيف", Z.jeansPocket(330, 470, 1.25, { melt: .7 }) +
  '<circle cx="540" cy="110" r="56" fill="#f4c24a" stroke="#2a2016" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { var a = k * Math.PI / 4; return '<path d="M' + (540 + Math.cos(a) * 66) + ' ' + (110 + Math.sin(a) * 66) + ' L' + (540 + Math.cos(a) * 86) + ' ' + (110 + Math.sin(a) * 86) + '" stroke="#e0a020" stroke-width="5" stroke-linecap="round"/>'; }).join(''));

// 10 the link in bio
panel("ولو عايز تعمل فيديوهات زي دي…", LINKHOOK.frame(Z.rectumCut(320, 140, 1.12, { supp: { y: 300, rot: -90 } }), 2.6, { phase: "in" }));

// 11 once inside, it melts in minutes
panel("أول ما تدخل… بتسيح في دقايق", Z.rectumCut(320, 140, 1.12, { supp: { y: 330, rot: -90, melt: .7, glow: .7 }, drug: .7 }) + chip(520, 100, "حرارة الجسم", C2.RED) + lab(320, 545, 150, 720, "الدهن بيسيح", C2.GOLD));

// 12 the wall is full of small blood vessels — the lining up close
panel("وده مليان أوعية دم رفيعة", Z.absorb(320, 380, 270, { k: 1 }) + lab(200, 160, 130, 70, "نقط الدهن والدوا", C2.OR) + lab(340, 250, 500, 70, "خلايا الجدار", C2.SLATE) + lab(300, 540, 470, 720, "وريد", C2.BLUE));

// 13 syrup: stomach, then the liver first, which breaks down part of it
panel("الشراب… للكبد الأول، والكبد بيكسر حتة منه", Z.routes(320, 222, .9, { path: "oral" }) + lab(220, 360, 110, 250, "الكبد", "#8a3b2e") + lab(440, 370, 560, 300, "المعدة", C2.OR) + lab(350, 262, 540, 170, "القلب", C2.RED) + lab(290, 410, 110, 470, "الوريد البابي", C2.BLUE) + lab(255, 380, 140, 590, "حتة بتتكسر", C2.RED) + lab(330, 70, 120, 90, "المريء", C2.SLATE));

// 14 the lower rectal veins go round the liver, straight to the heart
panel("الأوردة اللي تحت بتلف حوالين الكبد… للقلب", Z.routes(320, 222, .9, { path: "rectal" }) + lab(330, 680, 520, 720, "المستقيم", C2.OR) + lab(300, 490, 520, 560, "الوريد الأجوف", C2.BLUE) + lab(350, 262, 540, 170, "القلب", C2.RED) + lab(220, 360, 175, 205, "الكبد (بيلفّ حواليه)", "#8a3b2e") + lab(268, 640, 110, 700, "الوريد الحرقفي", C2.BLUE));

// 15 like a ring road
panel("زي الطريق الدائري… من غير زحمة", Z.ringRoad(320, 400, .98) + chip(320, 400, "زحمة البلد", C2.RED) + chip(520, 90, "الطريق الدائري", C2.BLUE));

// 16 the myth: the upper part goes to the liver too
panel("الجزء اللي فوق بيروح للكبد برضه", Z.rectumCut(320, 140, 1.12, { hl: "both", supp: { y: 120, rot: -90 } }) + chip(320, 80, "للكبد", C2.OR) + chip(110, 400, "للقلب", C2.BLUE) + chip(530, 400, "للقلب", C2.BLUE) +
  mark(470, 230, false) + mark(470, 560, true) + '<path d="M600 520 V650" stroke="#2a2016" stroke-width="2"/><path d="M590 520 h20 M590 650 h20" stroke="#2a2016" stroke-width="2"/>' + chip(560, 700, "٢–٣ سم", "#2a2016"));

// 17 the odd fact: base first stays in better than tip first (the sphincter squeezes the taper inward)
panel("بتثبت أحسن لو دخلت بالناحية التخينة", Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + mark(165, 140, false) + mark(475, 140, true) +
  chip(165, 580, "المدببة الأول", C2.RED) + chip(475, 580, "التخينة الأول", C2.GREEN) + chip(320, 690, "العضلة بتزقّها لجوه", "#2a2016"));
