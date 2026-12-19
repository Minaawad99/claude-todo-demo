// ── «البطانية على الوش» — shots. Drawings in draw.js (CF.*, the person kit for every person, ../refs/SOURCES.md for the
// facts). Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
// The life is in the drawing: the sleeper breathes, the duvet rises, CO2 drifts, the bag swells, the sensor glows.
var Z = CF, CO = Z.C;
var W = [320, 393, 1];
function pp() { return paper() + Z.DEFS; }
function nightP(inner, red) { return Z.DEFS + Z.room() + inner + '<rect width="640" height="786" fill="url(#cfvig)"/>' + (red ? '<rect width="640" height="786" fill="url(#cfred)"/>' : ""); }
function dark(inner) { return Z.DEFS + '<rect x="-400" y="-400" width="1440" height="1586" fill="#2a3450"/>' + inner + '<rect width="640" height="786" fill="url(#cfvig)"/>'; }
function cream(inner) { return pp() + '<rect x="-400" y="-400" width="1440" height="1586" fill="#e6dcc6"/>' + inner; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz, col) { return G("", T("؟", x, y, sz || 140, col || ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '" rx="10"/></clipPath><rect width="' + w + '" height="' + h + '" rx="10" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + INK + '" stroke-width="3"/>'); }
function clock(x, y, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-80" y="-35" width="160" height="70" rx="10" fill="#2a2a2e" stroke="' + INK + '" stroke-width="2"/>' + N(txt, 0, 15, 40, "#ff7a5c")); }
var BED = function (o) { return Z.bed(120, 640, 1.18, o).svg; };
var CUT = function (o) { return Z.bed(70, 560, 2.5, Object.assign({ cover: "all", cut: 1 }, o)).svg; };

// 4 · «طب إيه اللي بيحصل تحت البطانية؟» — the covered sleeper, then the camera flies onto the duvet over his head
shot(4, fly(W, [250, 520, 1.6], 1.8), function (u, d, t) { return nightP(BED({ cover: "all" })) + q(215, 440, at(u, .3, .3)); }, { tr: "fade" });
// 5 · breath out vs room air: a hundred times the CO2
shot(5, still(320, 393, 1), function (u, d, t) { return pp() + Z.jars(320, 380, 1.15) + chip("الكربون", 300, 60, INK, at(u, .2, .3)) + Z.co2(420, 60, 1.2, 0); }, { tr: "in" });
shot([5, 2], fly(W, [400, 360, 1.3], 1.8), function (u, d, t) { return pp() + Z.jars(320, 380, 1.15) + chip("الكربون", 300, 60, INK, 1) + Z.co2(420, 60, 1.2, 0); });
// 6 · the duvet traps it round his face and he breathes it back
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return nightP(CUT({ co2: .35 + .25 * at(u, 0, d) })) + chip("ثاني أكسيد الكربون", 440, 120, ORANGE, at(u, .3, .3)); }, { tr: "in" });
shot([6, 1], fly(W, [280, 420, 1.35], 1.8), function (u, d, t) {
  var k = at(u, .2, 1.2); return nightP(CUT({ co2: .6 })) + G("", Z.arrow([[300, 470], [400, 420], [420, 360], [340, 340], [280, 430]], ORANGE, 6, 22), k) + chip("بيرجع تاني", 200, 220, CO.RED, at(u, 1.0, .3)); });
// 7 · oxygen down, CO2 up, heat up
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.gauges(330, 420, 1.15, { k: .15 + .8 * at(u, .2, d - .4) }); }, { tr: "fade" });
// 8 · like breathing into a paper bag
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bagMan(250, 900, 1.7, { k: .5 + .5 * Math.sin(t * 2.4) }).svg; }, { tr: "fade" });
// 9 · «طب ليه معظمنا بيصحى سليم؟»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return nightP(BED({ cover: "all" })) + q(470, 300, at(u, .2, .3), 140, OLIVE); }, { tr: "fade" });
// 10 · the brain's CO2 sensor, then he turns and pushes the duvet off
shot(10, fly([320, 393, 1], [300, 460, 1.4], 1.8), function (u, d, t) {
  return pp() + Z.brain(330, 420, 1.35, { alarm: .3 + .7 * at(u, .4, 1) }) + label(326, 478, 520, 640, "الحساس", ORANGE, at(u, 1.0, .5), 24) + label(230, 290, 110, 110, "المخ", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .3, .8); return nightP(BED({ cover: "push", face: { eyes: 0 } })) + G("", Z.arrow([[420, 330], [340, 420], [270, 520]], "#9fd0ec", 6, 22) + Z.o2(440, 300, 1.3) + Z.o2(380, 360, 1.2) + Z.o2(470, 380, 1.1), k); }, { tr: "fade" });
// 11 · link in bio: the scene blurs, the phone comes up, a finger taps the link
function scene11() { return nightP(BED({ cover: "push", face: { eyes: 0 } })); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene11(), u, { phase: "in", sleeve: "#7f97a6" }); }, { tr: "fade" });
// 12 · «نرجع للبطانية»: the phone drops, the blur clears. «So where's the problem?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene11(), u, { phase: "out", sleeve: "#7f97a6" }); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return nightP(BED({ cover: "all" })) + q(470, 300, at(u, .1, .3)); }, { tr: "fade" });
// 13 · the sensor doesn't work well in everyone
shot(13, still(300, 460, 1.4), function (u, d, t) { return pp() + Z.brain(330, 420, 1.35, { alarm: .05 }) + label(326, 478, 520, 640, "الحساس", ORANGE, 1, 24) + cross(330, 470, .9, at(u, .5, .5)); }, { tr: "fade" });
// 14 · the newborn can't push the blanket away, and its sensor is still immature
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return dark(Z.cot(250, 420, 1.2, { blanket: "head" }).svg) + box(420, 40, 200, 230, Z.brain(110, 120, .45, { alarm: .05 }), at(u, .8, .4)) + chip("لسه مكملش", 520, 300, ORANGE, at(u, 1.3, .3)); }, { tr: "fade" });
// 15 · CO2 builds, it overheats, its breathing can stop
shot(15, fly(W, [300, 400, 1.3], 1.8), function (u, d, t) {
  var g = .5 + .5 * Math.sin(t * 3), s = ""; for (var i = 0; i < 4; i++) { var p = (t * .3 + i / 4) % 1; s += G("", Z.co2(220 + i * 50, 400 - p * 160, .9, t * 40 + i * 90), p < .15 ? p / .15 : p > .8 ? (1 - p) / .2 : 1); }
  return dark(Z.cot(320, 420, 1.2, { blanket: "head" }).svg + '<ellipse cx="320" cy="380" rx="180" ry="220" fill="url(#cfhot)" opacity="' + f(.35 + .25 * g * at(u, .6, 1)) + '"/>' + s) +
    chip("بيسخن", 150, 640, ORANGE, at(u, 1.2, .3)) + chip("نفسه ممكن يقف", 450, 120, CO.RED, at(u, 2.4, .3)); }, { tr: "fade" });
// 16 · the same risk: sleeping pills, a drink, heart and chest problems, snoring with pauses
var RK = [function () { return Z.pills(130, 170, 1.4); }, function () { return Z.drink(120, 170, 1.4); }, function () { return Z.heartLungs(140, 170, 1.25); }, function () { return Z.snorer(130, 200, 1.0); }];
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var s = "", P = [[30, 40], [330, 40], [30, 400], [330, 400]], T0 = [.1, .2, .4, .65];
  for (var i = 0; i < 4; i++) { var a = LN[16].start + (LN[16].end - LN[16].start) * T0[i], k = window.__t - a; s += box(P[i][0], P[i][1], 280, 330, RK[i](), clamp(k / .4) * (k > 0 ? 1 : 0)); }
  return pp() + s; }, { tr: "fade" });
// 17 · even healthy: you wake up with a headache, tired, after broken sleep
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.headache(320, 560, 1.0) + clock(520, 75, "7:00", at(u, .3, .4)) + chip("نوم متقطع", 160, 90, ORANGE, at(u, 2.6, .3)); }, { tr: "fade" });
// 18 · «طب الحل إيه؟»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return nightP(BED({ cover: "all" })) + q(470, 300, at(u, .1, .3), 140, OLIVE); }, { tr: "fade" });
// 19 · face out; if you're cold, socks and a light beanie
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return nightP(BED({ cover: "chest", face: { eyes: 0 } })) + chip("وشك برة", 170, 330, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return nightP(BED({ cover: "chest", hat: true, face: { eyes: 0 } })) + box(420, 360, 190, 170, Z.socks(95, 90, .75), at(u, .1, .4)) + chip("شراب", 515, 560, OLIVE, at(u, .4, .3)) + chip("طاقية خفيفة", 150, 330, OLIVE, at(u, .7, .3)); });
// 20 · the baby: on its back, feet at the foot, cover up to the chest, no pillows
var K20 = null; function cot20() { return K20 || (K20 = Z.cot(300, 410, 1.2, { blanket: "chest" })); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { var C = cot20(), j = C.joints, L = LN[20], ch = function (c) { return L.start + (L.end - L.start) * c; }, k = function (c) { return at(window.__t, ch(c), .5); };
  return cream(Z.cot(300, 410, 1.2, { blanket: "chest" }).svg) + label(300, 240, 520, 90, "على ضهره", CO.GREEN, k(.12), 22) + label(j.feet[1][0], j.feet[1][1], 540, 720, "رجليه في الآخر", CO.GREEN, k(.3), 22) +
    label(150, j.chest[1] + 10, 120, 600, "لحد صدره", CO.GREEN, k(.55), 22) + label(300, 160, 110, 60, "من غير مخدات", CO.GREEN, k(.8), 22); }, { tr: "fade" });
// 21 · wrapped up too warm: no, overheating is worse than cold
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return cream(Z.cot(320, 420, 1.2, { wrap: true, baby: { hat: true, flush: at(u, .5, 1.5), sweat: u > 2 } }).svg) + chip("متلفف زيادة", 320, 60, CO.RED, at(u, .4, .3)); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cream(Z.cot(320, 420, 1.2, { wrap: true, baby: { hat: true, flush: 1, sweat: true } }).svg) + chip("متلفف زيادة", 320, 60, CO.RED, 1) + cross(320, 60, 1.3, at(u, 0, .4)) + chip("السخونية أخطر", 320, 740, ORANGE, at(u, .4, .3)); });
// 22 · bottom line: face out, an aired room, the baby on its back with its head uncovered
var TIPS = [["وشك برة", OLIVE], ["الأوضة فيها هوا", BLUE], ["الطفل على ضهره", CO.GREEN], ["راسه مكشوفة", CO.GREEN]];
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var s = "", L = LN[22], T0 = [.05, .3, .55, .78];
  for (var i = 0; i < 4; i++) { var k = at(window.__t, L.start + (L.end - L.start) * T0[i], .4); s += chip(TIPS[i][0], 360, 470 + i * 70, TIPS[i][1], k, 24) + check(170, 470 + i * 70, .5, k, INK); }
  return cream(Z.cot(320, 230, .7, { blanket: "chest" }).svg) + s; }, { tr: "fade" });
// 23 · the odd fact: about 1 in 4 of the babies who died in their sleep had the head covered
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 4; i++) s += G("", Z.cot(84 + i * 157, 300, .44, { blanket: i === 2 ? "head" : "chest" }).svg, at(u, .1 + i * .15, .4));
  var fr = at(u, 2.2, .4); return cream(s) + G("", '<rect x="' + (84 + 2 * 157 - 78) + '" y="190" width="156" height="220" rx="10" fill="none" stroke="' + CO.RED + '" stroke-width="6"/>', fr) +
    G("", '<text x="320" y="590" text-anchor="middle" font-family="Noto Sans Arabic" font-weight="900" font-size="120" fill="' + CO.RED + '">١ من ٤</text>', fr) + chip("دراسات على أطفال ماتوا وهم نايمين", 320, 680, INK, at(u, .6, .3)); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {   // a slow push-in on every hook drawing so the opening never freezes (qa.py --steady)
  var z = 1 + .04 * t, dx = 16 * Math.sin(t * .9), dy = 8 * Math.sin(t * .6); return '<g transform="translate(' + f(320 + dx) + ' ' + f(393 + dy) + ') scale(' + f(z) + ') translate(-320 -393)">' + introArt(t, li) + '</g>';
};
function introArt(t, li) {
  // line 0: the man asleep with the duvet over his head. line 1: the cut-away, his own breath round his face. line 2: a baby under a blanket
  if (li === 0) return Z.DEFS + '<g transform="translate(-20 -60) scale(1.06)">' + Z.room() + Z.bed(120, 640, 1.18, { cover: "all" }).svg + '<rect width="640" height="786" fill="url(#cfred)"/></g>';
  if (li === 1) return Z.DEFS + '<g transform="translate(-20 -60) scale(1.06)">' + Z.room() + Z.bed(70, 560, 2.5, { cover: "all", cut: 1, co2: .7, heat: .5 }).svg + '</g>';
  return Z.DEFS + '<rect x="-200" y="-200" width="1000" height="1000" fill="#2a3450"/>' + Z.cot(304, 380, 1.15, { blanket: "head" }).svg;
};
SCENE.bumper = function (u, t) { return Z.DEFS + '<g transform="translate(-6 30) scale(.3)">' + Z.bed(120, 640, 1.18, { cover: "all" }).svg + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/><g transform="translate(-10 -60) scale(.5)">' + Z.bed(70, 560, 2.5, { cover: "all", cut: 1, co2: .6 }).svg + '</g>' + Z.cot(480, 150, .42, { blanket: "chest" }).svg +
    callout("1", 90, 50, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 300, 200, ease(u / .3 - 1)) + callout("4", 540, 40, ease(u / .3 - 1.5));
};
