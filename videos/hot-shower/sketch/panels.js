// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var H = HS, INKC = "#2a2016", RED = "#c3203a", ORG = "#bd552f", OLV = "#5e653a", SLT = "#4a6f8a", BRN = "#7a5233", PNK = "#b25a5f";
var HER = { base: "womanRobe" }, HIM = { base: "robe", colors: { shirt: "#5f86a8", shirtD: "#3f627f" } };
var WETC = ["#1d120c", "#2b1a11", "#3b2518", "#4a3020", "#24160e", "#543824"];
function wet(p, w0, w1, n, seed, o) { return Z.lock(p, w0, w1, n, Object.assign({ seed: seed, base: "#2b1a11", cols: WETC, shine: [.2, .5], sheen: .55, ragged: .06, wave: .22, waves: 4 }, o || {})); }
function T() { return window.__t || 0; }
function fr(o) { return PERSON.front(o).svg; }
function circ(x, y, r, inner, bg) { var id = "cc" + (N * 100 + Math.round(x + y)); return '<circle cx="' + (x + 6) + '" cy="' + (y + 8) + '" r="' + r + '" fill="#2a2016" opacity=".25" filter="url(#khSm)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (bg || "#f4ecd9") + '"/><clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>'; }
function big(x, y, txt, col, sz) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + (sz || 60) + 'px \'Noto Serif\';fill:' + (col || ORG) + ';paint-order:stroke;stroke:#f4ecd9;stroke-width:7px">' + txt + '</text>'; }

// the woman under the shower: the kit's head, large; wet hair strand by strand, foam on the crown and over the shoulders
function showerWoman(cx, cy, s, o) { o = o || {}; var u = function (a) { return a.map(function (q) { return [cx + q[0] * s, cy + q[1] * s]; }); }, out = "";
  out += wet(u([[-14, -20], [-29, 4], [-27, 34], [-31, 70]]), 15 * s, 17 * s, 90, 31) + wet(u([[14, -20], [29, 4], [27, 34], [31, 70]]), 15 * s, 17 * s, 90, 32);
  var pose = o.pose, W = Object.assign({ x: cx, y: cy + 166 * s, s: s, breath: .4, split: !!pose, outfit: { base: "woman", hair: "short", top: pose ? "tshirt" : undefined, colors: { shirt: "#e9b795", shirtD: "#cf9270", skin: "#e9b795", skinD: "#b9775a", skinL: "#fbe0cd", hair: "#2b1a11", hairL: "#4a3020", lip: "#c4505a" } }, face: o.face || { eyes: 0, brows: "raised", mouth: "smile" }, head: { tilt: 0 } }, pose ? { arms: pose.arms } : {}), body;
  if (pose) W.arms = MOCAP.onHead(W, pose, 1, o.nudge);
  body = PERSON.front(W); out += body.svg;
  // the crown: locks combed back from the forehead, then falling past the ears
  [[[-3, -23], [-13, -21], [-20, -8], [-23, 14], [-25, 44]], [[3, -23], [13, -21], [20, -8], [23, 14], [25, 44]]].forEach(function (p, i) { out += wet(u(p), 9 * s, 11 * s, 80, 40 + i); });
  [[[-2, -33], [-12, -30], [-21, -18], [-25, 2], [-29, 30], [-27, 58]], [[2, -33], [12, -30], [21, -18], [25, 2], [29, 30], [27, 58]]].forEach(function (p, i) { out += wet(u(p), 11 * s, 12 * s, 90, 44 + i); });
  [[[-22, 20], [-19, 38], [-24, 54], [-19, 70]], [[22, 18], [19, 40], [25, 56], [20, 72]], [[-12, -21], [-17, -12], [-18.5, 2], [-17, 16]]].forEach(function (p, i) { out += wet(u(p), 3 * s, 2 * s, 18, 50 + i, { ragged: .3 }); });
  // both hands in the hair, working the foam
  if (pose) out += body.arms.join(""); else if (!o.bare) [-1, 1].forEach(function (m) { out += '<g transform="translate(' + (cx + m * 43 * s) + ' ' + (cy + 5 * s) + ') rotate(' + (-m * 33) + ')">' + H.thermalHand(0, 0, s * .8, m < 0 ? -1 : 1, null, { skin: "#e9b795", skinD: "#b9775a" }, 60) + '</g>'; });
  // the drops on her skin
  for (var i = 0; i < 26; i++) { var a = Z.rnd(i * 3 + 2), b = Z.rnd(i * 7 + 1), x = cx + (a - .5) * 30 * s, y = cy + (b * 46 - 14) * s; if (Math.abs(y - cy - 0) < 5 * s && Math.abs(x - cx) < 14 * s) continue; out += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (.55 * s) + '" ry="' + (.8 * s) + '" fill="#fff" fill-opacity=".45" stroke="#9a6247" stroke-width="1"/><circle cx="' + (x - .15 * s) + '" cy="' + (y - .3 * s) + '" r="' + (.2 * s) + '" fill="#fff"/>'; }
  out += H.foam(u([[-19, -26], [-14, -36], [-4, -43], [8, -42], [17, -35], [20, -26], [12, -24], [0, -27], [-10, -24]]), 230, 2.9 * s, 7);
  if (!o.bare) out += H.foam(u([[-62, 48], [-44, 40], [-30, 44], [-14, 40], [0, 43], [14, 39], [30, 44], [44, 40], [62, 48], [70, 120], [-70, 120]]), 520, 4.2 * s, 17);
  return out; }

if (!window.NOPANELS) {
// 1 hook: the hand turns the mixer all the way to hot, over-the-top detail
panel("لو ظبطتي الدش على السخونة اللي بتحبيها…", H.wall({ damask: 200, tw: 170, th: 128, beads: 110 }) +
  '<path d="M-4 560 Q320 540 644 566 V790 H-4 Z" fill="url(#hsTub)" stroke="#2a2016" stroke-width="2.6"/><path d="M-4 574 Q320 554 644 580" stroke="#fff" stroke-width="9" fill="none"/><path d="M60 700 Q320 660 600 706 V790 H60 Z" fill="#8fa3b0" opacity=".45"/>' +
  H.pump(588, 560, .98, "#3f9a98") + H.plant(520, 556, .95) +
  H.hose([[412, 520], [420, 600], [360, 690], [220, 720], [80, 650], [20, 480], [14, 250], [30, -20]], 25) + H.mixer(424, 372, 3.05, { hand: 1, spout: 1 }) +
  Z.smoke([[400, 700], [450, 690], [480, 720]], 560, { n: 9, drift: 20, op: .6 }) + Z.smoke([[250, 740], [330, 740]], 420, { n: 5, drift: 10, op: .4 }) + chip(520, 90, "سخن على الآخر", RED));

// 2 hook: the shower pours on her, she's in heaven
panel("…وإنتي مبسوطة تحته", H.wall({ damask: 0, col: ["#8fb4b8", "#86acb1", "#97babd", "#7fa5ab"], tw: 150, th: 120, beads: 150 }) + H.shower(140, -40, .98, { jetsOnly: 1, L: 760, fan: 240 }) +
  showerWoman(300, 400, 5.1) + H.shower(140, -62, .98, { L: 150, fan: 40 }) + Z.smoke([[60, 760], [160, 740], [470, 740], [590, 760]], 640, { n: 12, drift: 24, op: .55 }) +
  H.bubbles([[90, 420, 22], [560, 360, 26], [530, 470, 13], [80, 540, 12], [590, 250, 15], [120, 300, 12]]));

// 3 hook: the husband jumps out, screaming
panel("وجوزك دخل بعدك… هيصرخ ويطلع يجري", H.wall({ damask: 0, col: ["#8fb4b8", "#86acb1", "#97babd", "#7fa5ab"], tw: 150, th: 120, beads: 110 }) + H.shower(-30, -40, .8, { hot: 1, L: 900, fan: 60 }) +
  fr({ x: 356, y: 690, s: 2.2, lean: 9, outfit: HIM, breath: .6, face: { eyes: 1.25, brows: "raised", mouth: "scream", look: [-.7, -.1] }, head: { tilt: 5, turn: -.2 }, arms: [{ rel: [-52, 2], hand: "open", bend: -1 }, { rel: [50, -30], hand: "open", bend: 1 }] }) +
  Z.smoke([[60, 780], [160, 760], [260, 780]], 700, { n: 8, drift: 10, op: .6 }) + [[440, 190, 1], [470, 240, 1], [474, 300, 1]].map(function (q, i) { return '<path d="M' + q[0] + ' ' + q[1] + ' l' + (46 - i * 2) + ' ' + (-34 + i * 26) + '" stroke="#c3203a" stroke-width="9" stroke-linecap="round"/>'; }).join("") + chip(530, 90, "آاااه!", RED));

// 4 the same water
panel("مع إنها نفس المية!", '<rect width="322" height="790" fill="#f3d9c0" opacity=".8"/><rect x="320" width="322" height="790" fill="#cfe0ea" opacity=".9"/><path d="M320 0 V790" stroke="#2a2016" stroke-width="3"/>' +
  [[0, HER, { eyes: 0, brows: "raised", mouth: "smile" }, 0], [320, HIM, { eyes: 1.2, brows: "raised", mouth: "scream", look: [0, -.3] }, 1]].map(function (q) { return H.shower(q[0] + 34, -8, .52, { L: 640, fan: 10 }) + fr({ x: q[0] + 158, y: 640, s: 1.6, outfit: q[1], face: q[2], breath: .5, arms: q[3] ? [{ rel: [-34, -34], hand: "open", bend: -1 }, { rel: [34, -34], hand: "open", bend: 1 }] : [{ rel: [18, 74], hand: "relaxed", palm: true }, { rel: [-18, 66], hand: "relaxed", palm: true }] }) + H.shower(q[0] + 34, -8, .52, { L: 190, fan: 10 }); }).join("") +
  H.thermo(320, 700, .8, .72, "#d2452b") + chip(320, 760, "نفس السخونة", INKC));

// 5 she enters the shower colder than him: cold blue hands and feet
panel("إنتي بس داخلة الدش وإنتي أبرد منه", (function () { var o = "", f1 = PERSON.front({ x: 170, y: 398, s: 1.62, outfit: { base: "womanCasual" }, breath: .5, face: { eyes: .9, brows: "worried", mouth: "neutral" } }), f2 = PERSON.front({ x: 470, y: 398, s: 1.62, outfit: { base: "casual" }, breath: .5, face: { eyes: 1, mouth: "smile" } });
  o += H.glow(470, 300, 190, 330, 1, .55) + f1.svg + f2.svg; [[f1, 0], [f2, 1]].forEach(function (q) { q[0].joints.wr.forEach(function (w) { o += H.glow(w[0], w[1] + 26, 62, 66, q[1], .95); }); q[0].joints.ankle.forEach(function (w) { o += H.glow(w[0], w[1] + 12, 56, 46, q[1], .95); }); });
  return o + H.flake(60, 380, 22) + H.flake(316, 330, 17) + H.flake(80, 620, 18) + H.flake(262, 640, 14) + chip(170, 742, "أطراف أبرد", SLT) + chip(470, 742, "أطراف أدفى", ORG); })());

// 6 the measurement: two hands under the infrared thermometer
panel("إيد الست أبرد بحوالي درجة ونص", H.thermalHand(165, 330, 5.4, 1, [[0, "#ff9a5a"], [.35, "#ffd36a"], [.6, "#7fd0b0"], [.82, "#4a94dc"], [1, "#2a55b8"]]) + H.thermalHand(478, 340, 6, -1, [[0, "#ff5a3a"], [.5, "#ff8a3c"], [.8, "#ffc04a"], [1, "#ffe07a"]], { skin: "#d99f7e", skinD: "#b5734f" }) +
  chip(165, 56, "ست", PNK) + chip(478, 56, "راجل", SLT) + big(120, 610, "30.7°", "#2f6fb5", 58) + big(500, 590, "32.2°", "#d2452b", 58) + '<g transform="translate(440 700) rotate(40)">' + H.irGun(0, 0, .72, "30.7", 520) + '</g>' + chip(150, 742, "فرق ١٫٥ درجة", ORG));

// 7 muscles are the body's heater
panel("العضلات هي دفاية الجسم", H.glow(180, 330, 210, 330, 1, .7) + H.muscleArm(180, 120, 1.05, 1) + H.muscleArm(470, 180, .8, .45) + chip(180, 60, "راجل", SLT) + chip(470, 110, "ست", PNK) + lab(196, 330, 104, 560, "عضلة البايسبس", RED) + lab(476, 480, 548, 640, "وتر", BRN) +
  circ(340, 640, 122, G2(262, 716, .62, 8), "#f7e3c4"));
function G2(x, y, s, n) { return H.radiator(x, y, s, n); }

// 8 the vessels to the hand squeeze shut
panel("بيضيّق العروق اللي رايحة لإيدك ورجلك", H.handVessels(165, 300, 5, 1) + H.handVessels(478, 300, 5, .05) + H.flake(590, 90, 18) + H.flake(368, 130, 14) + chip(165, 46, "دفيان", ORG) + chip(478, 46, "بردان", SLT) +
  H.artery(30, 520, .74, 1) + H.artery(200, 690, .74, .05, { squeeze: 0 }) + lab(150, 700 - 170, 110, 630, "شريان مفتوح", RED) + lab(310, 665, 480, 610, "شريان مقفول شوية", SLT));

// 9 the house: far rooms off, living room warm
panel("زي ما بتقفلي دفاية الأوض البعيدة عشان الصالة", H.house() + chip(236, 214, "مطفية", SLT) + chip(404, 214, "مطفية", SLT) + chip(150, 440, "الصالة دافية", ORG));

// 10 link in bio
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(H.house(), 2.6, { phase: "in" }));

// 11 the receptors in the skin tell the brain
panel("حساسات في جلدك بتقول للمخ: إحنا بردانين", H.skinCut(24, 318, .98, { sig: 1 }) + '<path d="M573 612 Q628 540 616 400 Q596 262 440 268 Q330 268 289 250" stroke="#7d5a10" stroke-width="10" fill="none"/><path d="M573 612 Q628 540 616 400 Q596 262 440 268 Q330 268 289 250" stroke="#f3cf4e" stroke-width="6" fill="none"/>' + H.brain(90, 26, .44) + lab(95, 488, 110, 270, "حساس البرد", SLT) + lab(520, 518, 520, 762, "حساس السخونة", RED) + lab(280, 620, 200, 762, "العصب", "#8a6414"));

// 12 the brain pays back with relief; the colder you were, the bigger
panel("المخ يكافئك بإحساس راحة", H.brain(66, 50, .74, { glow: 1 }) + [[110, 90, .3, "دفيان"], [320, 160, .55, "بردان"], [530, 236, .9, "متلج"]].map(function (q, i) { var y = 720, c = ["#e8b45a", "#e0853c", "#c3452b"][i]; var R = function (ex) { return '<rect x="' + (q[0] - 48) + '" y="' + (y - q[1]) + '" width="96" height="' + q[1] + '" rx="9" ' + ex + '/>'; }; return H.shadow(q[0] + 8, y, 58, 8) + R('fill="' + c + '"') + R('fill="url(#khs)"') + R('fill="none" stroke="#2a2016" stroke-width="2.6"') + '<rect x="' + (q[0] - 38) + '" y="' + (y - q[1] + 12) + '" width="9" height="' + (q[1] - 26) + '" rx="4.5" fill="#fff" opacity=".6"/>' + '<text x="' + q[0] + '" y="752" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#2a2016">' + q[3] + '</text>'; }).join("") + chip(130, 560, "الراحة", ORG));

// 13 tea: a hug in winter, torture in August
panel("في عز البرد حضن… وفي أغسطس عذاب", '<rect width="322" height="790" fill="#b9cfe0"/><rect x="320" width="322" height="790" fill="#f7c868"/>' + (function () { var o = '<rect x="50" y="56" width="220" height="230" fill="#5f7f9c" stroke="#7a5233" stroke-width="13"/><path d="M160 56 V286 M50 171 H270" stroke="#7a5233" stroke-width="8"/>'; for (var i = 0; i < 26; i++) { var y = (Z.rnd(i * 3) * 220 + T() * 30) % 215; o += '<path d="M' + (64 + Z.rnd(i) * 192) + ' ' + (62 + y) + ' l-5 14" stroke="#e8f3fb" stroke-width="2.6" stroke-linecap="round"/>'; }
  o += H.glow(480, 160, 200, 200, 1, .8); for (i = 0; i < 16; i++) o += '<path d="M480 78 L472 40 L488 40 Z" transform="rotate(' + (i * 22.5 + T() * 6) + ' 480 160)" fill="#e8892c" stroke="#8a4a14" stroke-width="1.6"/>'; o += '<circle cx="480" cy="160" r="70" fill="#f9b52e" stroke="#2a2016" stroke-width="2.6"/><circle cx="480" cy="160" r="70" fill="url(#khBall)"/>'; return o; })() +
  '<path d="M0 700 H640 V790 H0 Z" fill="#8a5a38" stroke="#2a2016" stroke-width="2.6"/>' + [0, 1, 2, 3].map(function (i) { return Z.line([[0, 716 + i * 20], [200, 712 + i * 20], [420, 720 + i * 20], [640, 714 + i * 20]], "#5b3820", 2, ' opacity=".6"'); }).join("") + H.tea(160, 690, 1.18, { steam: 1, mint: 1 }) + H.tea(476, 690, 1.18, { steam: 1, mint: 1 }) + [[392, 480], [560, 440], [590, 540], [384, 590]].map(function (q) { return H.drop(q[0], q[1], 13); }).join("") + chip(160, 340, "يناير", SLT) + chip(480, 300, "أغسطس", RED) + '<path d="M320 0 V790" stroke="#2a2016" stroke-width="3"/>');

// 14 heat relaxes the womb's muscle
panel("السخونة بترخّي عضلة الرحم", H.uterus(320, 200, 1.32, { squeeze: 1 }) + chip(320, 370 + 26, "تقلّص = وجع", RED) + H.glow(320, 580, 280, 200, 1, .85) + H.uterus(320, 580, 1.32) + chip(320, 762, "مع الدفا: مرتخية", OLV) + lab(250, 196, 84, 330, "عضلة الرحم", PNK));

// 15 the heat patch did as well as ibuprofen
panel("لزقة دافية… زي مسكّن الإيبوبروفين", H.patch(320, 240, 1.75) + big(320, 505, "=", ORG, 120) + H.blister(320, 620, 1.5) + chip(320, 400, "لزقة حرارية", ORG) + chip(320, 750, "إيبوبروفين", PNK) + chip(320, 60, "تجربة على حوالي ٨٠ ست", INKC));

// 16 the skin's oils hold the water in
panel("جلدك عليه طبقة دهون بتحبس المية جواه", H.barrier(40, 230, 1) + lab(330, 216, 480, 120, "طبقة الدهون", "#9a7212") + lab(150, 330, 130, 120, "خلايا الجلد", PNK) + lab(280, 470, 320, 700, "المية محبوسة جوه", SLT));

// 17 hot water strips them, like grease off a plate
panel("والمية المولعة بتشيلها، زي الدهن من على الطبق", H.shower(150, -60, .74, { hot: 1, L: 560, fan: 60 }) + H.plate(320, 560, 1.32) + [[430, 430], [250, 440], [520, 500], [120, 480]].map(function (q, i) { return H.drop(q[0], q[1], 12) + (i % 2 ? "" : H.drop(q[0] + 34, q[1] - 26, 8)); }).join("") + Z.smoke([[160, 600], [320, 560], [500, 600]], 480, { n: 8, drift: 16, op: .5 }) + lab(200, 590, 130, 745, "دهن", "#9a7212") + lab(430, 580, 510, 745, "اتشال", SLT));

// 18 dry, cracked, itchy
panel("جلدك ناشف وبياكلك", H.scratch(-196, -14, 1.62) + '<rect x="0" y="520" width="640" height="270" fill="#eee5d0"/><path d="M0 520 H640" stroke="#2a2016" stroke-width="3"/>' + H.barrier(66, 590, .9, { strip: 1 }) + chip(130, 60, "بياكلك!", RED) + lab(360, 610, 520, 556, "شقوق", RED) + lab(175, 574, 130, 548, "المية بتهرب", SLT));

// 19 the dermatologists' advice
panel("مية دافية، ٥ لـ ١٠ دقايق، ومرطّب", H.timer(320, 200, 1.12, 5, 10) + H.thermo(120, 560, 1.05, .45, "#e0a03a") + H.jar(430, 570, 1.45) + chip(120, 660, "دافية", ORG) + chip(320, 366, "٥–١٠ دقايق", OLV) + chip(430, 716, "وجلدك لسه مندّي", PNK));

// 20 not pampering: a cold body warming itself
panel("دلع؟ لأ… جسم بردان بيدفي نفسه", H.glow(320, 400, 330, 400, 1, .7) + fr({ x: 320, y: 640, s: 2.7, outfit: HER, breath: .8, face: { eyes: 0, brows: "raised", mouth: "smile" }, head: { tilt: -4 }, arms: [{ rel: [62, 40], hand: "flat", bend: 1 }, { rel: [-62, 34], hand: "flat", bend: -1 }] }) + H.waves(60, 500, 3, 150, 34) + H.waves(520, 500, 3, 150, 34) + '<g transform="translate(520 110)"><text text-anchor="middle" y="12" style="font:800 40px \'Noto Sans Arabic\';fill:#8a8272">دلع</text><path d="M-58 14 L58 -18" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/></g>');

// 21 the recap
panel("أطراف أبرد، ومخ بيحب الدفا، وجلد محتاج مية أهدى", circ(180, 180, 142, H.thermalHand(180, 250, 4.6, 1, [[0, "#ffd36a"], [.5, "#7fd0b0"], [1, "#2a55b8"]]) + H.flake(80, 150, 16) + H.flake(280, 140, 16)) + circ(460, 380, 142, H.brain(346, 292, .33, { glow: 1 })) + circ(180, 590, 142, H.barrier(60, 520, .46) + H.drop(120, 494, 14) + H.drop(180, 480, 14) + H.drop(240, 494, 14)) + chip(180, 344, "أطراف أبرد", SLT) + chip(460, 546, "مخ بيحب الدفا", ORG) + chip(180, 754, "مية أهدى", OLV));

// 22 the odd fact: inside, she is slightly warmer
panel("والأغرب: الست من جوه أدفى بحاجة بسيطة", (function () { var a = PERSON.front({ x: 170, y: 440, s: 1.75, outfit: { base: "womanCasual" }, breath: .5, face: { eyes: 1, brows: "raised", mouth: "smile" } }), b = PERSON.front({ x: 470, y: 440, s: 1.75, outfit: { base: "casual" }, breath: .5, face: { eyes: 1.1, brows: "raised", mouth: "neutral", look: [-.8, 0] } }), o = a.svg + b.svg; o += H.glow(170, 335, 100, 130, 1, 1.0) + H.glow(170, 335, 70, 90, 1, .9) + H.glow(470, 335, 84, 110, 1, .8); a.joints.wr.forEach(function (w) { o += H.glow(w[0], w[1] + 24, 46, 52, 0, 1); });
  return o + big(170, 74, "36.6°", "#c3203a", 50) + big(470, 74, "36.3°", ORG, 50) + chip(320, 762, "حرارة الجسم من جوه", INKC); })());

}
