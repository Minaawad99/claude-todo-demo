// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var IA = Z.ia, C2 = { RED: "#c3203a", GREEN: "#4f8a3a", BLUE: "#4a6f8a", BROWN: "#7a5233", GAS: "#6d6a64", OX: "#3d7fb3", GOLD: "#9a7a1a" };
var T = function () { return window.__t || 0; };
var WOM = { base: "woman", colors: { shirt: "#d8b43a", shirtD: "#b08e22", pants: "#3e4656", pantsD: "#2b3240", hair: "#6b3a22", hairL: "#a8653a" } };
function face(cx, cy, s, fc) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: WOM, face: fc, breath: .5 + .5 * Math.sin(T() * 1.6) }).svg; }
function meter(x, y, k, label) { var w = 220; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + ((w - 6) * k) + '" height="16" rx="8" fill="' + (k < .5 ? "#c3203a" : "#4f8a3a") + '"/>' +
  '<text x="' + (x + w / 2) + '" y="' + (y - 10) + '" text-anchor="middle" style="font:800 19px \'Noto Sans Arabic\';fill:#2a2016">' + label + '</text>'; }
function ring(cx, cy, r, inner, id) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function smear(cx, cy, r, def, seed) { var out = '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#f6ead8"/>', n = def ? 13 : 24;
  for (var i = 0; i < n; i++) { var a = Z.rnd(i + seed) * 6.28, d = Math.sqrt(Z.rnd(i * 7 + seed)) * r * .85; out += IA.rbc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (def ? 20 : 30) * (.9 + Z.rnd(i) * .2), { tilt: .05 + Z.rnd(i + 3) * .2, pale: def, rot: Z.rnd(i) * 90 + T() * 6 }); } return out; }
// the sinuses drawn over a face: frontal above the brows, maxillary in the cheeks; blocked = filled with mucus, the nose shut
function sinuses(cx, cy, s, blocked) { var out = "", fill = blocked ? "#c9c35a" : "#dceef7", st = blocked ? "#7d7a2a" : "#4a6f8a";
  [[-1], [1]].forEach(function (v) { var sd = v[0];
    out += '<path d="M' + (cx + sd * 2 * s) + ' ' + (cy - 22 * s) + ' q' + (sd * 7 * s) + ' ' + (-7 * s) + ' ' + (sd * 10 * s) + ' ' + (1 * s) + ' q' + (-sd * 4 * s) + ' ' + (3 * s) + ' ' + (-sd * 10 * s) + ' ' + (2 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    out += '<path d="M' + (cx + sd * 4 * s) + ' ' + (cy - 1 * s) + ' q' + (sd * 8 * s) + ' ' + (-2 * s) + ' ' + (sd * 9 * s) + ' ' + (4 * s) + ' q0 ' + (5 * s) + ' ' + (-sd * 6 * s) + ' ' + (6 * s) + ' q' + (-sd * 3 * s) + ' ' + (-2 * s) + ' ' + (-sd * 3 * s) + ' ' + (-9 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    if (blocked) for (var i = 0; i < 5; i++) out += '<circle cx="' + (cx + sd * (6 + Z.rnd(i) * 5) * s) + '" cy="' + (cy + (1 + Z.rnd(i + 4) * 5) * s) + '" r="' + (3 + Z.rnd(i) * 3) + '" fill="#fff" opacity=".5"/>'; });
  return out; }
function arrows(pts, col, n, stopAt) { var out = "", t = T(); for (var i = 0; i < n; i++) { var k = (t * .6 + i / n) % 1; if (stopAt != null) k = Math.min(k, stopAt); var a = Z.f ? null : null;
    var p0 = pts[0], p1 = pts[1], x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k, ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 57.3;
    out += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')"><path d="M-16 -7 L4 0 L-16 7" stroke="' + col + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; } return out; }

// 1 hook: the room, the woman drawing a long breath, the clock ticking
panel("لو لاقيت نفسك كل شوية بتاخد نفس طويل…", (function () { var R = IA.room(); return R.svg +
  '<path d="M250 64 A46 46 0 0 1 273 70" stroke="#c3203a" stroke-width="8" fill="none" opacity=".75"/>' + chip(250, 196, "كل ٥ دقايق!", C2.RED); })());

// 2 hook: close on her chest: the air goes in fine
panel("والهوا داخل صدرك عادي…", face(320, 190, 3.6, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }) +
  IA.lungs(320, 560, .48, { air: 1 }) + lab(320, 420, 520, 380, "الهوا داخل", C2.GREEN));

// 3 hook: but it never feels enough
panel("بس حاسس إنه مش مكفّي.", face(320, 300, 5.2, { eyes: .55, brows: "worried", mouth: "open", look: [.2, -.2] }) + '<rect x="150" y="640" width="340" height="90" rx="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' + meter(210, 690, .22, "الأكسجين اللي واصل لجسمك") + chip(500, 110, "؟!", C2.RED));

// 4 where does the oxygen go: the air sacs, wrapped in blood vessels
panel("طب الأكسجين بيروح فين بعد ما يدخل الرئة؟", IA.alveoli(320, 430, 1.25, {}) + lab(320, 280, 150, 80, "الشعب الهوائية", C2.GREEN) + lab(400, 470, 520, 700, "الأكياس الهوائية", "#b25a5f") + lab(270, 520, 130, 700, "أوعية دم", C2.RED));

// 5 the red cells in the blood stream
panel("بيستناه في الدم ملايين كرات حمرا…", IA.vessel(0, 220, 640, 200, { o2: 1, n: 7 }) + ring(320, 560, 180, IA.rbc(320, 560, 120, { tilt: .2 }) + (function () { var r = ""; for (var i = 0; i < 26; i++) r += '<circle cx="' + (250 + Z.rnd(i) * 140) + '" cy="' + (520 + Z.rnd(i + 9) * 80) + '" r="7" fill="#7d4b9a" stroke="#2a2016" stroke-width="1"/>'; return r; })(), "r5") +
  lab(340, 160, 520, 70, "كرة دم حمرا", C2.RED) + lab(330, 560, 500, 760, "هيموجلوبين", "#7d4b9a"));

// 6 iron at the heart of haemoglobin
panel("وفي قلب الهيموجلوبين حديد…", IA.hemoglobin(320, 400, 1.55, {}) + lab(208, 338, 110, 110, "حديد", "#b5651d") + lab(228, 280, 470, 100, "أكسجين", C2.RED) + chip(320, 700, "الحديد هو اللي بيمسك الأكسجين", "#2a2016"));

// 7 like delivery: iron is the bike, oxygen the order
panel("زي الدليفري… الحديد هو الموتوسيكل", IA.scooter(340, 560, .82, { rider: 1, order: 1 }) + chip(180, 110, "الموتوسيكل = الحديد", C2.BROWN) + chip(430, 190, "الأوردر = الأكسجين", C2.RED));

// 8 too little iron: fewer, smaller, paler cells (after the iron-deficiency smear)
panel("الجسم يعمل كرات حمرا أقل وأصغر…", ring(170, 330, 140, smear(170, 330, 140, 0, 1), "r8a") + ring(470, 330, 140, smear(470, 330, 140, 1, 7), "r8b") + chip(170, 510, "حديد كفاية", C2.GREEN) + chip(470, 510, "حديد قليل", C2.RED) +
  IA.scooter(110, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(230, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(170, 730, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(470, 690, .24, { rider: 1, lines: false, speed: .3 }));

// 9 the food is ready, nobody to deliver it
panel("فالأكل جاهز في المطعم… بس مفيش حد يوصّله", IA.restaurant(320, 450, .95, { bell: 1 }) + chip(320, 650, "مفيش دليفري!", C2.RED) +
  '<path d="M120 720 L520 720" stroke="#2a2016" stroke-width="3" stroke-dasharray="20 14"/>');

// 10 link in bio
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(IA.restaurant(320, 450, .95, {}), 2.6, { phase: "in" }));

// 11 the body makes up: the heart races, you sigh
panel("القلب يدق أسرع، وإنت تتنهد أكتر", IA.heart(330, 420, 1.15, { rate: 2.2 }) + chip(330, 110, "القلب يدق أسرع", C2.RED) +
  '<path d="M60 690 L170 690 L190 650 L210 730 L230 600 L250 690 L330 690 L350 650 L370 730 L390 600 L410 690 L580 690" stroke="#c3203a" stroke-width="4" fill="none" stroke-linejoin="round"/>');

// 12 more air doesn't help: the lungs are full, the bikes are few
panel("بس النفس الزيادة مش بيحل حاجة…", IA.lungs(320, 330, .5, { air: 1 }) + IA.vessel(0, 640, 640, 150, { o2: 1, n: 3, pale: 1, small: 1 }) +
  lab(320, 150, 500, 90, "هوا كتير", C2.GREEN) + lab(300, 640, 140, 760, "كرات قليلة", C2.RED));

// 13 the sinuses: the road itself is shut
panel("الجيوب بتقفل الطريق على الهوا", face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "open", look: [0, 0] }) + sinuses(320, 330, 5.4, 1) +
  arrows([[620, 420], [345, 362]], "#4a6f8a", 3, .55) + '<path d="M336 340 l36 36 m0 -36 l-36 36" stroke="#c3203a" stroke-width="9" stroke-linecap="round"/>' + lab(285, 215, 120, 90, "الجيوب الأنفية", "#7d7a2a"));

// 14 anaemia: the air goes in fine, the delivery falls short
panel("الأنيميا: الهوا داخل… والتوصيل واقع", face(320, 240, 4, { eyes: .5, brows: "worried", mouth: "o" }) + sinuses(320, 264, 4.3, 0) + arrows([[620, 300], [345, 282]], "#4a6f8a", 4) +
  IA.vessel(0, 640, 640, 150, { o2: 1, n: 3, pale: 1, small: 1 }) + chip(160, 520, "الهوا داخل ✓", C2.GREEN) + chip(470, 520, "التوصيل واقع ✗", C2.RED));

// 15 what lowers iron
panel("دورة تقيلة، لحمة قليلة، شاي ورا الأكل", IA.calendar(180, 200, .9, {}) + IA.plate(430, 230, .75) + IA.teaGlass(320, 640, 1.6) +
  chip(180, 380, "دورة تقيلة", C2.RED) + chip(430, 380, "لحمة قليلة", C2.BROWN) + chip(320, 740, "شاي ورا الأكل على طول", C2.BROWN));

// 16 the myth: stopping the pills when breathing gets better
panel("يوقفوا الحباية أول ما يتحسنوا… لأ", IA.blister(230, 420, .95, { gone: 4 }) + '<g transform="rotate(-12 480 300)"><rect x="390" y="220" width="180" height="150" rx="16" fill="none" stroke="#c3203a" stroke-width="8"/><text x="480" y="335" text-anchor="middle" style="font:900 110px \'Noto Sans Arabic\';fill:#c3203a">لأ</text></g>' + chip(470, 470, "كمّل العلبة", "#4f8a3a"));

// 17 the blood mends first, the store fills over about three months
panel("والمخزون محتاج حوالي تلات شهور", IA.storeJar(220, 450, 1, { k: .15 + .7 * ((T() * .12) % 1) }) + IA.calendar(480, 300, .7, { red: [], title: "٣ شهور" }) +
  chip(220, 160, "مخزون الحديد", C2.BROWN) + IA.vessel(330, 640, 300, 110, { o2: 1, n: 4 }) + chip(480, 600, "الدم اتصلّح", C2.GREEN));

// 18 the odd fact: the oximeter reads 98
panel("جهاز الأكسجين يقولك ٩٨٪… وإنت أنيميا", IA.oximeter(380, 380, 1.25, {}) + chip(320, 620, "طبيعي؟!", C2.RED));

// 19 it measures how full the bikes are, not how many
panel("بيقيس الموتوسيكلات اللي شايلة أوردر… مش عددها", IA.scooter(200, 320, .5, { rider: 1, order: 1 }) + IA.scooter(450, 320, .5, { rider: 1, order: 1 }) +
  chip(320, 470, "الاتنين شايلين = ٩٨٪", C2.GREEN) + chip(320, 560, "بس هما اتنين بس!", C2.RED));
