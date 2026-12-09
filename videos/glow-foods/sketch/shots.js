// ── «الأكل اللي بينوّر البشرة» — shots. Drawings in draw.js (GF.*, traced from real photos, see ../refs/SOURCES.md);
// the woman is the user's own Gemini pictures (../gemini/), kept alive here: she breathes, the glow pulses, sparkles turn.
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
var Z = GF, C = Z.C, RED = C.RED;
// the Gemini pictures fade into the panel paper at their edges (their own paper is a shade different)
var PMASK = '<defs><radialGradient id="gfpmg" cx=".5" cy=".46" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<mask id="gfpm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#gfpmg)"/></mask></defs>';
function pp() { return paper() + Z.DEFS + PMASK; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }

// ── the Gemini pictures (1449×2576). pic(): full panel width, alive (a slow breath and a little drift)
var GEM = "../gemini/", PW = 640, PH = PW * 2576 / 1449;
function pic(name, t, o) { o = o || {}; var w = o.w || PW, h = w * 2576 / 1449, x = o.x == null ? 320 : o.x, y = o.y == null ? 393 : o.y, br = 1 + .006 * Math.sin(t * 1.6 + (o.seed || 0));
  return G('translate(' + f(x) + ' ' + f(y + 2 * Math.sin(t * .8)) + ') scale(' + f(br) + ')', '<image href="' + GEM + name + '.jpg" x="' + f(-w / 2) + '" y="' + f(-h / 2 + (o.dy || 0)) + '" width="' + f(w) + '" height="' + f(h) + '" mask="url(#gfpm)"/>'); }
// the warm glow from within, over her face (screen blend so it lightens like light, not paint)
function glow(x, y, r, k, t) { if (k <= 0) return ""; var p = .75 + .25 * Math.sin(t * 2.2);
  return '<g data-flat="1" style="mix-blend-mode:screen" opacity="' + f(k * p) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#ffc66b" opacity=".45" filter="url(#gfsoft8)"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .55) + '" fill="#ffe2a8" opacity=".35" filter="url(#gfsoft8)"/></g>'; }
function sparkle(x, y, s, t, ph) { var k = .5 + .5 * Math.sin(t * 3 + (ph || 0)); if (k < .05) return ""; s *= .6 + .5 * k;
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(t * 30 + (ph || 0) * 40) + ') scale(' + f(s) + ')', '<path d="M0 -20 Q2 -2 20 0 Q2 2 0 20 Q-2 2 -20 0 Q-2 -2 0 -20Z" fill="#fff6d8" stroke="#b8862e" stroke-width="1.4"/>', k); }
// a photo print holding one Gemini picture, face centred in the frame
function print(name, x, y, w, h, cap, rot, t, seed) { var iw = w * 1.45, ih = iw * 2576 / 1449;
  var inner = G('scale(' + f(1 + .008 * Math.sin(t * 1.5 + (seed || 0))) + ')', '<image href="' + GEM + name + '.jpg" x="' + f(-iw / 2) + '" y="' + f(-ih * .39) + '" width="' + f(iw) + '" height="' + f(ih) + '"/>');
  return Z.photo(x, y, w, h, inner, cap, rot); }
// before → after: the golden line sweeps right to left, the after picture is revealed behind it
function wipe(k, t) { var wx = 640 - 640 * k, id = "gfwp";
  return pic("woman-before", t, { dy: 0 }) + '<clipPath id="' + id + '"><rect x="' + f(wx) + '" y="-200" width="' + f(700) + '" height="1200"/></clipPath><g clip-path="url(#' + id + ')">' + pic("woman-after", t) + glow(336, 250, 170, .6, t) + '</g>' +
    (k > 0 && k < 1 ? '<rect x="' + f(wx - 3) + '" y="-20" width="6" height="830" fill="#f2b632" stroke="' + INK + '" stroke-width="1.5"/>' : ''); }

// 3 · «أول أكلة: الجزر.»
shot(3, still(300, 400, 1), function (u, d, t) { return pp() + G('rotate(' + f(1.5 * Math.sin(t * .9)) + ' 330 470)', Z.carrot(210, 330, 1.25, { rot: 42 })) + label(330, 470, 470, 650, "الجزر", ORANGE, at(u, .2, .5), 26); }, { tr: "out" });
// 4 · the colour comes from a pigment: carotene. The slice, then the molecule draws in above it
shot(4, camPath([320, 440, 1.1], [[.3, 1.8, [320, 393, 1]]]), function (u, d, t) {
  return pp() + Z.carrotSlice(320, 560, 2.2, { pig: at(u, .2, 1) }) + Z.betaCarotene(320, 200, 1.6, { k: at(u, 1.2, 1.6), glow: at(u, 2.4, .8) }) + chip("بيتا كاروتين", 320, 330, ORANGE, at(u, 2.6, .4));
}, { tr: "in" });
// 5 · the gut takes it in, the blood carries it… to the skin, where it settles
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.4);
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, inside: k, flow: 0 }) + label(180, 300, 120, 120, "الأمعاء", OLIVE, at(u, .4, .5), 24); }, { tr: "out" });
shot([5, 1], fly(W, [360, 560, 1.35], 1.8), function (u, d, t) {
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, inside: 1, flow: at(u, 0, 1) }) + label(180, 300, 120, 120, "الأمعاء", OLIVE, 1, 24) + label(520, 576, 480, 700, "الدم", RED, at(u, .9, .5), 24); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinCut(40, 180, 1.0, { carot: at(u, .2, 1.6), flow: 1, hi: "epi" }) + label(300, 260, 160, 100, "البشرة", ORANGE, at(u, .3, .5), 24) + label(480, 560, 470, 740, "الكاروتين", ORANGE, at(u, 1.1, .5), 24); }, { tr: "in" });
// 6 · the result: a light golden tone, like a glow from within (the Gemini picture)
shot(6, camPath([320, 393, 1], [[.4, 2.4, [330, 300, 1.25]]]), function (u, d, t) {
  var g = at(u, .3, 1.4);
  return pp() + pic("woman-glow", t) + glow(336, 250, 190, g, t) + sparkle(470, 190, 1.1 * g, t, 0) + sparkle(505, 240, .7 * g, t, 1.7) + sparkle(160, 300, .8 * g, t, 3.1);
}, { tr: "out" });
// 7 · three portions a day… six weeks… the difference showed in the photos
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.plate(320, 300, 1.3, G("", Z.carrot(-150, -10, .55, { leaves: false, rot: -4 }), at(u, .2, .4)) + G("", Z.kiwi(60, -10, .45), at(u, .6, .4)) + G("", Z.tomato(140, -14, .9), at(u, 1.0, .4)));
}, { tr: "out" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.plate(320, 300, 1.3, Z.carrot(-150, -10, .55, { leaves: false, rot: -4 }) + Z.kiwi(60, -10, .45) + Z.tomato(140, -14, .9)) + chip("×٣ في اليوم", 320, 470, ORANGE, at(u, .1, .4), 26);
});
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(6, 1 + Math.floor(at(u, 0, 1.4) * 5.99));
  return pp() + Z.calendar(320, 380, 1.6, ["١", "٢", "٣", "٤", "٥", "٦"][n - 1]) + chip("أسابيع", 320, 640, ORANGE, at(u, .2, .4), 26); }, { tr: "in" });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1.6);
  return pp() + wipe(k, t) + chip("قبل", 520, 720, "#6d6a64", 1 - at(u, 1.2, .3)) + chip("بعد ٦ أسابيع", 140, 720, ORANGE, at(u, 1.4, .4)); }, { tr: "out" });
// 8 · people found this colour more attractive and healthier than a sun tan (Gemini: the same woman twice)
shot(8, camPath([320, 393, 1], [[.6, 2.2, [420, 350, 1.12]]]), function (u, d, t) {
  return pp() + pic("tan-vs-carotene", t, { y: 380 }) + glow(495, 230, 140, at(u, 1.6, 1), t) + chip("سُمرة الشمس", 160, 700, "#8a5a40", at(u, .2, .4)) + chip("لون الكاروتين", 490, 700, ORANGE, at(u, .8, .4)) + check(600, 150, .7, at(u, 2.6, .6), OLIVE);
}, { tr: "out" });
// 9 · the problem: carotene doesn't dissolve in water… it dissolves in fat
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.carrotSlice(320, 420, 2.4, { pig: 1 }) + q(320, 250, at(u, .1, .4), 150); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glassWater(200, 360, 1.1) + Z.oilDrop(490, 430, 1.5, { k: 0 }) + chip("مية", 200, 680, BLUE, at(u, .1, .4)) + cross(200, 330, 1.2, at(u, .7, .6)); }, { tr: "in" });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glassWater(200, 360, 1.1) + Z.oilDrop(490, 430, 1.5, { k: at(u, 0, 1.2) }) + chip("مية", 200, 680, BLUE, 1) + cross(200, 330, 1.2, 1) + chip("دهون", 490, 680, ORANGE, at(u, .2, .4)) + check(490, 610, .8, at(u, .9, .6), OLIVE); });
// 10 · eat lots of carrots… and only a little gets in
function villiLow(t) { return Z.villi(40, 230, 1.0, { pig: 1, inside: .15 }); }
shot(10, camPath([320, 393, 1], [[1.6, 1.8, [330, 330, 1.3]]]), function (u, d, t) { return pp() + villiLow(t) + chip("بحتة صغيرة", 320, 700, ORANGE, at(u, 2.6, .4)); }, { tr: "out" });
// 11 · the link-in-bio hook (shared LINKHOOK): blur, a phone in a hand, a finger taps the link
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(villiLow(t), u, { phase: "in" }); });
// 12 · back to the problem: the phone drops away… and the fix: avocado
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(villiLow(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + G("", Z.avocado(470, 420, 1.15, { rot: 10 + 3 * Math.sin(t) }), at(u, .1, .5)) + G("", Z.avocado(210, 380, 1.55, { half: 1, oil: 1 }), at(u, .4, .5)) + label(250, 470, 330, 660, "دهون صحية", OLIVE, at(u, 1.0, .5), 24);
}, { tr: "in" });
// 13 · its healthy fat catches the carotene and carries it into the blood
shot(13, camPath(W, [[2.2, 1.8, [380, 560, 1.4]]]), function (u, d, t) {
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, fat: 1, inside: at(u, .4, 1.6), flow: at(u, 1.6, 1) }) + label(70, 270, 120, 110, "دهون + كاروتين", OLIVE, at(u, .3, .5), 22) + label(520, 576, 480, 700, "الدم", RED, at(u, 2.6, .5), 24);
}, { tr: "in" });
// 14 · Ohio State: carrots with avocado → about six times more carotene
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.carrot(200, 400, .9, { leaves: false, rot: -8 }) + T("+", 340, 420, 90, INK, 800) + Z.avocado(470, 400, 1.0, { half: 1 }); }, { tr: "out" });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.8);
  return pp() + Z.bars(320, 300, 1.4, { k: k }) + Z.carrot(120, 590, .45, { leaves: false }) + Z.carrot(350, 590, .45, { leaves: false }) + Z.avocado(520, 590, .5, { half: 1 }) +
    G("", N("×6", 430, 200, 92, ORANGE), at(u, 1.6, .4)); }, { tr: "in" });
// 15 · third food: kiwi
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.kiwi(250, 470, 1.8, { c: 0 }) + Z.kiwi(520, 640, .7, { whole: 1, rot: 8 * Math.sin(t) }) + label(250, 470, 470, 200, "الكيوي", OLIVE, at(u, .2, .5), 26); }, { tr: "out" });
// 16 · packed with vitamin C… the body needs it to build collagen
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.kiwi(250, 470, 1.8, { c: at(u, .1, 1.2) }) + Z.kiwi(520, 640, .7, { whole: 1 }) + G("", Z.vitC(470, 170, 1.15), at(u, .5, .6)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinCut(40, 180, 1.0, { hi: "derm" }) + label(260, 420, 150, 690, "الكولاجين", ORANGE, at(u, .2, .5), 24); }, { tr: "in" });
// collagen as a net: three triple helices crossing, gently swaying
function net(t, y) { y = y || 393; var s = ""; [[-24, -60], [18, 40], [62, 0]].forEach(function (r, i) { s += G('rotate(' + f(r[0] + 2 * Math.sin(t * .7 + i)) + ' 320 ' + y + ') translate(0 ' + r[1] + ')', Z.collagen(320, y, 1.25, { k: 1, ties: 1 })); });
  return '<clipPath id="gfnet"><circle cx="320" cy="' + y + '" r="250"/></clipPath><g clip-path="url(#gfnet)">' + s + '</g><circle cx="320" cy="' + y + '" r="250" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'; }
// 17 · collagen is the net holding the skin up from inside
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + net(t) + chip("شبكة", 320, 620, ORANGE, at(u, .3, .4)); }, { tr: "in" });
shot([17, 1], fly(W, [280, 430, 1.5], 1.8), function (u, d, t) { return pp() + Z.skinCut(40, 180, 1.0, { hi: "derm" }) + label(260, 420, 150, 690, "الكولاجين", ORANGE, 1, 24); }, { tr: "out" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + net(t) + chip("مشدود", 320, 620, OLIVE, at(u, .1, .4)) + check(450, 620, .6, at(u, .5, .6), OLIVE); });
// 18 · without vitamin C, the threads can't be tied
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 1.6, 1.8);
  return pp() + chip("من غير فيتامين سي", 320, 70, "#6d6a64", at(u, .1, .4)) + Z.collagen(320, 200, 1.2, { k: .15 }) + chip("مع فيتامين سي", 320, 400, ORANGE, at(u, 1.4, .4)) + G("", Z.collagen(320, 540, 1.2, { k: k, ties: k }), at(u, 1.4, .4)); }, { tr: "out" });
// 19 · but the threads themselves… what are they made of?
shot(19, fly(W, [320, 300, 1.8], 1.8), function (u, d, t) { return pp() + Z.collagen(320, 300, 1.2, { k: 1, ties: 1 }) + q(500, 260, at(u, 1.4, .4), 110); });
// 20 · protein… and here come the lentils
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 380, 1.4, { k: 0 }) + chip("بروتين", 320, 600, ORANGE, at(u, .1, .4)); }, { tr: "in" });
shot([20, 1], camPath([320, 420, 1.2], [[.3, 1.8, W]]), function (u, d, t) { return pp() + Z.lentils(320, 420, 1.45) + label(320, 330, 470, 150, "عدس", ORANGE, at(u, .6, .5), 26); }, { tr: "out" });
// 21 · lentils give amino acids, the bricks collagen is built from
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 220, 1.4, { k: 0 }) + Z.amino(320, 430, 1.4, { k: at(u, .6, 1.6) }) + chip("أحماض أمينية", 320, 620, OLIVE, at(u, .2, .4)); }, { tr: "in" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 200, 1.4, { k: 1 }) + G("", Z.collagen(320, 470, 1.1, { k: at(u, .4, 1.4), ties: at(u, 1.2, 1) }), at(u, .2, .4)) + chip("الطوب", 520, 320, ORANGE, at(u, .1, .4)); });
// 22 · and keratin, what your hair and nails are made of
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hairLock(170, 400, 1.3) + Z.nailTip(440, 430, 1.5) + label(180, 300, 150, 110, "الشعر", OLIVE, at(u, 1.2, .5), 24) + label(440, 360, 520, 120, "الضافر", OLIVE, at(u, 1.8, .5), 24) + chip("كيراتين", 320, 720, ORANGE, at(u, .2, .4)); }, { tr: "out" });
// 23 · bottom line: four foods, four jobs, one after the other
var FOUR = [
  function (t) { return Z.carrot(170, 170, .55, { leaves: false, rot: -10 }); },
  function (t) { return Z.avocado(470, 175, .75, { half: 1 }); },
  function (t) { return Z.kiwi(170, 480, .8, { c: 1 }); },
  function (t) { return Z.lentils(470, 490, .62); }],
  JOBS = [["اللون", ORANGE, 170, 290], ["بيدخّله", OLIVE, 470, 290], ["بيربط", BLUE, 170, 610], ["بيبني", RED, 470, 610]];
function four(n, u, t) { var s = ""; for (var i = 0; i < 4; i++) { var a = i < n ? 1 : i === n ? at(u, 0, .4) : 0; if (a <= 0) continue; s += G("", FOUR[i](t), a) + chip(JOBS[i][0], JOBS[i][2], JOBS[i][3], JOBS[i][1], i === n ? at(u, .3, .4) : 1, 22); } return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four(-1, u, t) + q(320, 440, at(u, .1, .3), 120); }, { tr: "out" });
for (var j = 0; j < 4; j++) (function (j) { shot([23, j + 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four(j, u, t); }); })(j);
// 24 · the weirdest: too many carrots can turn your palm orange… harmless, and it fades
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 0 }) + q(520, 220, at(u, .1, .3), 110); }, { tr: "out" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: at(u, .1, 1.6) }) + label(300, 470, 500, 680, "كف الإيد", ORANGE, at(u, .8, .5), 22); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 1 }) + chip("مش خطر", 320, 110, OLIVE, at(u, .1, .4), 26) + check(450, 110, .6, at(u, .4, .6), OLIVE); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 1 - at(u, .1, 1.8) }) + chip("مش خطر", 320, 110, OLIVE, 1, 26) + check(450, 110, .6, 1, OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the user's Gemini video is laid into this box after the render (../README.md), so the card leaves it blank.
  // line 1: the study — before / after prints of the same woman
  if (li === 0) return Z.DEFS;
  var u = t - LN[1].start;
  return Z.DEFS + G("", print("woman-before", 180, 300, 230, 300, "قبل", -5, t, 0), at(u, 0, .5)) + G("", print("woman-after", 440, 320, 230, 300, "بعد ٦ أسابيع", 5, t, 1) + glow(440, 290, 120, .7, t), at(u, .8, .5));
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('rotate(' + f(6 * Math.sin(t * 2)) + ' 90 150)', Z.carrot(100, 140, .28, { leaves: true, rot: 40 })); };
SCENE.outro = function (svg, u, t) {
  fixAsk();
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.carrot(80, 130, .3, { leaves: false, rot: -10 }) + Z.avocado(230, 150, .5, { half: 1 }) + Z.kiwi(375, 150, .5, { c: 1 }) + Z.lentils(520, 165, .36) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 230, 50, ease(u / .3 - .5)) + callout("3", 375, 50, ease(u / .3 - 1)) + callout("4", 520, 50, ease(u / .3 - 1.5));
};
// the ask box speaks to a woman, like the script («قوليلنا، عايزة تعرفي…»)
function fixAsk() { var a = document.querySelector("#ask .l1"), b = document.querySelector("#ask .l2"); if (a) a.textContent = "قوليلنا…"; if (b) b.textContent = "عايزة تعرفي"; }
document.addEventListener("DOMContentLoaded", fixAsk);
