// ── «اللبوسة… إيه الحكاية؟» — shots. Drawings in draw.js (SP.*, traced from real photos and Gray's plates, ../refs/SOURCES.md),
// approved on review-drawings.jpg. Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about
// and back. Life: the person kit breathes and blinks, the body inside beats and breathes, specks run along the routes.
var Z = SP, RED = "#c3203a", GREEN = "#4f8a3a", GOLD = "#9a7a1a", SLATE = "#4a6f8a", DBLUE = "#2f6fd0", DARK = "#2a2016", LIVC = "#8a3b2e", ROT = "#4f6a2a";
var EG = "egypt", KID = { on: false, head: 1.32, leg: .7, trunk: .78, arm: .76 };
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function S() { return still(W[0], W[1], W[2]); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bubble(cx, cy, rx, ry, inner) { return '<ellipse cx="' + (cx - rx * .9) + '" cy="' + (cy + ry * 1.25) + '" rx="9" ry="7" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><ellipse cx="' + (cx - rx * 1.15) + '" cy="' + (cy + ry * 1.6) + '" rx="5" ry="4" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
  '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/>' + inner; }

// ── scenes (the approved review panels) ──
function hookDoc(t) { var p = PERSON.front({ x: 200, y: 520, s: 1.45, outfit: EG, face: { brows: "raised", look: [.6, -.6], mouth: "neutral" }, head: { tilt: -6 }, breath: .4, arms: [{}, {}] });
  return Z.relief(0, 0, 640, 786, { seed: 3 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".25"/>' + p.svg + bubble(460, 130, 130, 84, Z.supp(392, 130 + 4 * Math.sin(t * 2), 1.3, 0, { glow: .8, noShadow: 1 })) +
    Z.blister(250, 560, 1.15, -16, { open: 3, out: .45 + .05 * Math.sin(t * 1.5), glow: .6 }); }
function rectQ() { return Z.rectumCut(320, 140, 1.12, { supp: { y: 460, rot: -90, s: .92 } }); }
function vesselQ(t) { return Z.vessel(60, 230, 1, {}) + Z.supp(140, 600, 2.6, -8, { glow: .7 }) +
  Z.line([[330, 560], [400, 470], [360, 400], [420, 330]], ORANGE, 5, ' stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '" marker-end="url(#spArr)"'); }
function egypt(t, k) { var p = PERSON.front({ x: 320, y: 560, s: 1.55, outfit: EG, face: { brows: "neutral", mouth: "smile", look: [0, 0] }, breath: .4, arms: [{}, {}] });
  return Z.relief(0, 0, 640, 786, { seed: 5 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".25"/>' + p.svg; }
function rot(t) {
  var pt = PERSON.front({ x: 430, y: 560, s: 1.25, outfit: { base: EG, colors: { shirt: "#e6dcc6", shirtD: "#bfb196" } }, face: { brows: "worried", mouth: "frown", eyes: .7 }, breath: .5, arms: [{ to: [400, 500], bend: 1, hand: "relaxed" }, {}] });
  var dr = PERSON.front({ x: 150, y: 600, s: 1.25, outfit: EG, face: { brows: "neutral", look: [.8, .2] }, arms: [{}, { to: [360, 470], straight: true, hand: "point" }] });
  var r = "", i; for (i = 0; i < 14; i++) { var a = i * 2.4 + t * .8, rr = 10 + i * 4; r += '<path d="M' + f(440 + Math.cos(a) * rr) + ' ' + f(170 + Math.sin(a) * rr * .8) + ' q10 -8 18 2" stroke="' + (i % 2 ? ROT : "#2f3f1a") + '" stroke-width="' + f(3 + i * .3) + '" fill="none" opacity=".85"/>'; }
  var gut = ""; for (var g = 0; g < 9; g++) { var gx = 370 + (g % 3) * 48, gy = 130 + Math.floor(g / 3) * 40 + 2 * Math.sin(t * 2 + g); gut += '<path d="M' + (gx - 24) + ' ' + f(gy) + ' c8 -24 40 -24 48 0 c-8 24 -40 24 -48 0" fill="#f0c3b6" stroke="#9c5a4c" stroke-width="2"/>'; }
  var cl = ""; for (var c = 0; c < 10; c++) cl += '<circle cx="' + f(400 + Math.cos(c * 1.7 + t) * 40) + '" cy="' + f(180 + Math.sin(c * 2.3 + t * .5) * 30) + '" r="' + (14 + c % 3 * 6) + '" fill="#3f4f22" opacity=".35"/>';
  return dr.svg + pt.svg + '<circle cx="440" cy="170" r="110" fill="#e8c9b4" stroke="#2a2016" stroke-width="3"/><clipPath id="g5"><circle cx="440" cy="170" r="107"/></clipPath><g clip-path="url(#g5)">' + gut + cl + r + '</g><circle cx="440" cy="170" r="110" fill="url(#khs)"/>' +
    Z.line([[420, 280], [436, 500]], "#2a2016", 1.6); }
function royal(t) {
  var p = PERSON.front({ x: 300, y: 560, s: 1.5, outfit: EG, face: { mouth: "smile", brows: "raised" }, breath: .4, arms: [{ rel: [-30, 90], hand: "relaxed" }, { rel: [20, 100], hand: "relaxed" }] });
  return Z.relief(0, 0, 640, 786, { seed: 9 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".2"/>' + p.svg; }
function cartouche(k) { return G('translate(320 113) scale(' + f(pop(k)) + ') translate(-320 -113)', '<rect x="160" y="70" width="320" height="86" rx="43" fill="#f4e2a8" stroke="#2a2016" stroke-width="3"/>' +
  '<path d="M200 112 h40 M260 96 v34 m-10 -18 h20 M300 112 q10 -20 20 0 t20 0 M380 100 a10 10 0 1 0 0.1 0 M420 96 l14 30 l14 -30" stroke="#2a2016" stroke-width="4" fill="none"/>'); }
function sick(o) { o = o || {};
  var kid = PERSON.front({ x: 250, y: 520, s: 1.05, toon: KID, outfit: { base: "casual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, legs: "sit", face: { brows: "worried", mouth: o.mouth || "frown", eyes: .55, tired: true }, head: { turn: .35, tilt: 8 }, breath: .7, arms: [{ rel: [10, 60], hand: "relaxed" }, { to: [300, 420], hand: "flat" }] });
  var mom = PERSON.front({ x: 500, y: 560, s: 1.2, outfit: "woman", face: { brows: "worried", mouth: "neutral", look: [-.8, .2] }, arms: [{ to: [360, 440], hand: "relaxed", bend: -1 }, {}] });
  return Z.bed(260, 640, .95) + kid.svg + Z.blanket(260, 640, .95) + mom.svg + (o.spoon === false ? "" : Z.spoon(330, 438, .7, 190, { drip: .5 })) + Z.basin(110, 690, .8) +
    '<ellipse cx="250" cy="300" rx="70" ry="60" fill="url(#spHot)"/>'; }
function cocoa(n) { var s = Z.cocoaPod(320, 170, 1.4);
  if (n > 0) s += Z.butterChunk(150, 370, 1.4, 10, 3) + Z.butterChunk(300, 400, 1, -20, 7) + Z.butterChunk(440, 380, .8, 30, 11);
  if (n > 1) s += Z.supp(120, 600, 3.8, -8, { cut: 1, melt: n > 2 ? .35 : 0 });
  return s; }
function sun(t) { return '<circle cx="540" cy="110" r="56" fill="#f4c24a" stroke="#2a2016" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { var a = k * Math.PI / 4 + t * .2; return '<path d="M' + f(540 + Math.cos(a) * 66) + ' ' + f(110 + Math.sin(a) * 66) + ' L' + f(540 + Math.cos(a) * 86) + ' ' + f(110 + Math.sin(a) * 86) + '" stroke="#e0a020" stroke-width="5" stroke-linecap="round"/>'; }).join(''); }
function rc(o) { return Z.rectumCut(320, 140, 1.12, o); }
function body(path, focus) { return Z.routes(320, 222, .9, { path: path, focus: focus }); }
// screen points on the routes drawing (local × .9 + (320, 222))
var LIVER = [237, 375], STOM = [409, 375], HEART = [334, 273], RECT = [333, 677], IVC = [300, 490];

// 4 · the first were the ancient Egyptians, over 3500 years ago
shot(4, S(), function (u, d, t) { return pp() + egypt(t); }, { tr: "fade" });
shot([4, 1], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { return pp() + egypt(t) + chip("المصريين القدام", 320, 110, GOLD, at(u, 1.0, .3)); });
shot([4, 2], fly([320, 330, 1.5], W, 1.8), function (u, d, t) { return pp() + egypt(t) + chip("من +3500 سنة", 320, 690, DARK, at(u, .2, .3), 30); });
// 5 · the Ebers papyrus: recipes given from below
shot(5, S(), function (u, d, t) { return pp() + Z.papyrus(150, 120, 1.15, { hl: 6 * at(u, .3, 1) }) + chip("بردية إيبرس", 320, 80, GOLD, at(u, .1, .3)); }, { tr: "fade" });
shot([5, 1], fly(W, [440, 300, 1.7], 1.8), function (u, d, t) { return pp() + Z.papyrus(150, 120, 1.15, { hl: 6 }) + label(440, 268, 560, 180, "وصفة بالأحمر", RED, at(u, .8, .5), 22); });
// 6 · they thought all illness was rot forming in the belly
shot(6, S(), function (u, d, t) { return pp() + rot(t); }, { tr: "fade" });
shot([6, 1], fly(W, [400, 260, 1.4], 1.6), function (u, d, t) { return pp() + rot(t) + chip("«عفن» في البطن", 220, 110, ROT, at(u, .5, .3)); });
// 7 · so: send the cure straight there
shot(7, fly([400, 260, 1.4], W, 1.8), function (u, d, t) { return pp() + rot(t) + chip("«عفن» في البطن", 220, 110, ROT, 1); });
shot([7, 1], S(), function (u, d, t) { var k = at(u, .1, 1.2), p = [lerp(560, 450, k), lerp(720, 520, k)];
  return pp() + rot(t) + Z.supp(p[0], p[1], 1.4, -110, { glow: .8 }) + chip("العلاج على طول", 320, 110, ORANGE, at(u, .3, .3)); });
// 8 · the palace doctor titled "Shepherd of the Royal Anus"
shot(8, S(), function (u, d, t) { return pp() + royal(t) + cartouche(at(u, .3, .5)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 260, 1.4], 1.8), function (u, d, t) { return pp() + royal(t) + cartouche(1) + chip("راعي الشرج الملكي", 320, 210, GOLD, at(u, .2, .4), 28); });
// 9 · «طب ونستعملها ليه النهارده؟»
shot(9, S(), function (u, d, t) { return pp() + Z.blister(190, 330, 1.3, -10, { open: 2, out: .5, glow: .5 }) + q(320, 700, at(u, .1, .3)); }, { tr: "fade" });
// 10 · your kid has a fever and throws up every medicine → the doctor says: suppository
shot(10, S(), function (u, d, t) { return pp() + sick({ spoon: false }) + Z.thermo(330, 150, 1.25, 0, { temp: "39.4" }) + chip("سخن", 470, 90, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [280, 450, 1.5], 1.6), function (u, d, t) { return pp() + sick() + Z.thermo(330, 150, 1.25, 0, { temp: "39.4" }) + chip("بيرجّع الدوا", 150, 560, RED, at(u, .9, .3)); });
shot([10, 2], fly([280, 450, 1.5], W, 1.8), function (u, d, t) { return pp() + sick() + Z.blister(470, 230, .9, -10, { open: 2, out: .5 * at(u, .4, 1), glow: .6 }) + chip("هاتله لبوسة", 470, 100, GREEN, at(u, .8, .3)); });
// 11 · made of a fat like cocoa butter: hard in the hand, melts at body heat
shot(11, S(), function (u, d, t) { return pp() + cocoa(0); }, { tr: "fade" });
shot([11, 1], S(), function (u, d, t) { return pp() + G("", cocoa(1), 1) + label(300, 390, 480, 290, "زبدة الكاكاو", GOLD, at(u, .2, .5), 24); });
shot([11, 2], S(), function (u, d, t) { return pp() + cocoa(2) + label(300, 390, 480, 290, "زبدة الكاكاو", GOLD, 1, 24) + label(300, 576, 420, 720, "الدوا جواها", ORANGE, at(u, .2, .5), 24); });
shot([11, 3], fly(W, [260, 560, 1.4], 1.8), function (u, d, t) { return pp() + cocoa(3) + chip("بتسيح على 37 درجة", 360, 470, RED, at(u, .8, .3)); });
// 12 · like chocolate melting in your pocket in summer
shot(12, S(), function (u, d, t) { return pp() + Z.jeansPocket(330, 470, 1.25, { melt: .1 }) + sun(t); }, { tr: "fade" });
shot([12, 1], fly(W, [330, 520, 1.4], 1.8), function (u, d, t) { return pp() + Z.jeansPocket(330, 470, 1.25, { melt: .1 + .6 * at(u, 0, 2) }) + sun(t); });
// 13 · link in bio
function cliff() { return rc({ supp: { y: 300, rot: -90 } }); }
shot(13, S(), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
// 14 · back to the suppository: once in, it melts in minutes
shot(14, S(), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([14, 1], S(), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + rc({ supp: { y: lerp(300, 330, k), rot: -90, melt: .2 * k, glow: .4 } }) + chip("حرارة الجسم", 520, 100, RED, at(u, .2, .3)); });
shot([14, 2], fly(W, [320, 400, 1.5], 1.4), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + rc({ supp: { y: 330, rot: -90, melt: .2 + .5 * k, glow: .7 }, drug: .7 * k }) + label(320, 545, 150, 720, "الدهن بيسيح", GOLD, at(u, .7, .5), 24); });
// 15 · the drug spreads on the rectal wall, full of tiny blood vessels
shot(15, fly([320, 400, 1.5], [430, 420, 2.2], 1.8), function (u, d, t) { return pp() + rc({ supp: { y: 330, rot: -90, melt: .7, glow: .7 }, drug: .9 }) + label(440, 420, 470, 600, "جدار المستقيم", OLIVE, at(u, 1.2, .5), 22); });
shot([15, 1], S(), function (u, d, t) { return pp() + Z.absorb(320, 380, 270, { k: 1 }) + label(200, 160, 130, 70, "الدوا", ORANGE, at(u, .2, .5), 24) + label(300, 540, 470, 720, "وريد", BLUE, at(u, .5, .5), 24); }, { tr: "in" });
// 16 · «طب وإيه الفرق بينه وبين الشراب؟»
shot(16, S(), function (u, d, t) { return pp() + Z.syrup(190, 420, 1.3) + Z.supp(390, 420, 2.4, -20, { glow: .5 }) + T("ولا", 320, 600, 44, DARK, 800) + q(320, 250, at(u, .1, .3), 130); }, { tr: "fade" });
// 17 · syrup → stomach → liver first, which breaks down part of it
shot(17, S(), function (u, d, t) { return pp() + body("oral", "oral") + Z.syrup(560, 110, .55); }, { tr: "fade" });
shot([17, 1], fly(W, [330, 350, 1.5], 1.8), function (u, d, t) { return pp() + body("oral", "oral") + label(STOM[0], STOM[1], 480, 290, "المعدة", ORANGE, at(u, .3, .5), 24) + label(LIVER[0], LIVER[1], 110, 250, "الكبد", LIVC, at(u, 1.0, .5), 24); });
shot([17, 2], fly([330, 350, 1.5], [260, 390, 1.9], 1.6), function (u, d, t) { return pp() + body("oral", "oral") + label(LIVER[0], LIVER[1], 110, 290, "الكبد", LIVC, 1, 24) + chip("حتة بتتكسر", 200, 520, RED, at(u, .9, .3)); });
// 18 · the lower rectal veins go round the liver, straight to the heart
shot(18, fly([260, 390, 1.9], [330, 600, 1.6], 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + label(RECT[0], RECT[1], 450, 730, "آخر المستقيم", ORANGE, at(u, 1.2, .5), 24); }, { tr: "fade" });
shot([18, 1], fly([330, 600, 1.6], W, 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + label(IVC[0], IVC[1], 430, 560, "الوريد الأجوف", DBLUE, at(u, .4, .5), 24) + label(LIVER[0], LIVER[1], 175, 205, "بيلفّ حوالين الكبد", LIVC, at(u, 1.2, .5), 22); });
shot([18, 2], fly(W, [330, 300, 1.6], 1.6), function (u, d, t) { return pp() + body("rectal", "rectal") + label(HEART[0], HEART[1], 450, 170, "القلب على طول", RED, at(u, .8, .5), 24); });
// 19 · like the ring road that skips the city traffic
shot(19, S(), function (u, d, t) { return pp() + Z.ringRoad(320, 400, .98) + chip("الطريق الدائري", 470, 90, DBLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], S(), function (u, d, t) { return pp() + Z.ringRoad(320, 400, .98) + chip("الطريق الدائري", 470, 90, DBLUE, 1) + chip("زحمة البلد", 320, 400, RED, at(u, .2, .3)); });
// 20 · so it works for a child who vomits or can't swallow
shot(20, S(), function (u, d, t) { return pp() + sick() + check(520, 160, 1.1, at(u, .4, .5), GREEN); }, { tr: "fade" });
shot([20, 1], fly(W, [260, 300, 1.5], 1.8), function (u, d, t) { return pp() + sick({ spoon: false }) + chip("مش قادر يبلع", 260, 170, ORANGE, at(u, 1.0, .3)); });
// 21 · many think it skips the liver completely. No.
shot(21, fly([260, 300, 1.5], W, 1.8), function (u, d, t) { return pp() + body("rectal", "rectal"); }, { tr: "fade" });
shot([21, 1], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + chip("بتهرب من الكبد خالص؟", 320, 110, DARK, at(u, .1, .3)); });
shot([21, 2], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + chip("بتهرب من الكبد خالص؟", 320, 110, DARK, 1) + cross(LIVER[0], LIVER[1], 2.2, at(u, .05, .4)); });
// 22 · the upper rectum drains to the liver too: pushed too deep, part of it is broken down
shot(22, S(), function (u, d, t) { return pp() + rc({ hl: "both", supp: { y: 300, rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], fly(W, [320, 240, 1.4], 1.6), function (u, d, t) { return pp() + rc({ hl: "both", supp: { y: 300, rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, 1) + chip("للقلب", 110, 400, DBLUE, at(u, .6, .3)) + chip("للقلب", 530, 400, DBLUE, at(u, .8, .3)); });
shot([22, 2], fly([320, 240, 1.4], W, 1.6), function (u, d, t) { var k = at(u, .2, 1.2); return pp() + rc({ hl: "both", supp: { y: lerp(300, 120, k), rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, 1) + chip("لجوه أوي", 520, 300, RED, at(u, .9, .3)); });
shot([22, 3], S(), function (u, d, t) { return pp() + body("upper", "upper") + chip("حتة بتتكسر في الكبد", 320, 110, RED, at(u, .2, .3)); }, { tr: "fade" });
// 23 · bottom line: the fat melts, the drug is absorbed, the blood takes it to the heart without the stomach
shot(23, S(), function (u, d, t) { return pp() + rc({ supp: { y: 330, rot: -90, melt: .7, glow: .7 }, drug: .7 }) + chip("من الآخر", 320, 80, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 1], S(), function (u, d, t) { return pp() + Z.absorb(320, 380, 270, { k: 1 }) + chip("يسيح ← يتشرب", 320, 720, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 2], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + label(HEART[0], HEART[1], 460, 170, "القلب", RED, at(u, .3, .5), 24); }, { tr: "fade" });
shot([23, 3], fly(W, [380, 340, 1.5], 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + cross(STOM[0], STOM[1], 1.4, at(u, .6, .4)) + chip("من غير المعدة", 470, 230, DARK, at(u, 1.1, .3)); });
// 24 · the oddest: a study found it stays in better blunt end first, not pointed end first
shot(24, S(), function (u, d, t) { return pp() + Z.supp(140, 380, 3.6, 0, { glow: .4 }) + q(320, 690, at(u, .1, .3), 120); }, { tr: "fade" });
shot([24, 1], S(), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + chip("دراسة 1991", 320, 690, DARK, at(u, .2, .3)); }, { tr: "fade" });
shot([24, 2], fly(W, [470, 380, 1.4], 1.6), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + check(475, 140, 1, at(u, .5, .5), GREEN) + chip("التخينة الأول", 475, 600, GREEN, at(u, .9, .3)); });
shot([24, 3], fly([470, 380, 1.4], W, 1.6), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + check(475, 140, 1, 1, GREEN) + cross(165, 140, 1, at(u, .4, .5)) + chip("المدببة الأول", 165, 600, RED, at(u, .8, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -40) scale(.95)', hookDoc(t));
  else if (li === 1) s += G('translate(-16 -60) scale(.95)', rectQ() + q(320, 120, 1, 120));
  else s += G('translate(-16 -60) scale(.95)', vesselQ(t) + q(470, 520, 1, 110));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.supp(20, 130, .9, -20, { glow: .5, noShadow: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.supp(30, 150, 1.1, -10, { cut: 1 }) + Z.routes(330, 30, .3, { path: "rectal" }) + Z.butterChunk(70, 70, .7, 10, 3) +
    callout("1", 90, 60, ease(u / .3)) + callout("2", 330, 200, ease(u / .3 - .5)) + callout("3", 305, 120, ease(u / .3 - 1)) + callout("4", 360, 50, ease(u / .3 - 1.5));
};
