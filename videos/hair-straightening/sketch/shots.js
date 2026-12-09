// ── «فرد الشعر» — shots. Drawings in draw.js (HS.*, traced from real photos, see ../refs/SOURCES.md) and LC.* from
// videos/lash-curler/sketch/draw.js (the hair cut and the keratin rope); the woman from the shared person kit.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: hair sways, she breathes and blinks, steam rises, bonds glow.
var Z = LC, H = HS, LCO = Z.C;
function pp() { return paper() + Z.DEFS + H.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var GOLD = "#b08a12", TEAL = "#4f8a7a";

// ── the woman's clips (Higgsfield / Gemini video from the user's character pictures, ../clips/, frames by clips/extract.sh) ──
// vid(name, seconds into the clip, {x, y, w, W, H}): the frame at that moment as an <image>, 9:16, centred by default
var CLIPS = { iron: 141, teary: 141, flip: 188, jar: 240, side: 188 };
function vid(name, ct, o) { o = o || {}; var n = CLIPS[name], i = Math.max(1, Math.min(n, Math.floor(ct * 24) + 1)), W0 = o.W || 640, H0 = o.H || 786,
  w = o.w || W0, h = w * 16 / 9, x = o.x == null ? (W0 - w) / 2 : o.x, y = o.y == null ? (H0 - h) / 2 : o.y;
  return '<image href="../clips/frames/' + name + '/' + ("000" + i).slice(-4) + '.jpg" x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" preserveAspectRatio="none"/>'; }
// render tools call this after each renderAt: wait until every new clip frame on the page has loaded
window.FRAME_READY = function () {
  var ims = [].slice.call(document.querySelectorAll("svg image")).filter(function (im) { return !im.__seen; });
  return Promise.all(ims.map(function (im) { im.__seen = 1; return new Promise(function (r) { var to = setTimeout(r, 4000); im.addEventListener("load", function () { clearTimeout(to); r(); }); im.addEventListener("error", function () { clearTimeout(to); r(); }); }); }))
    .then(function () { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); });
};
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
function tearT(t) { return Math.min(5.8, .6 + (t - chunkT(14, 1)) * .9); }   // the watering-eyes clip runs on from line 15 into the link hook

// the woman (person kit, dark salon cape), the iron at her lock
function happy(o) { return H.woman(320, 300, 4.3, Object.assign({ mood: "happy", iron: 1, ix: -7, iy: 9.5 }, o || {})); }
function teary(o) { return H.woman(320, 300, 4.3, Object.assign({ mood: "teary", vapor: 1, vx: 3 }, o || {})); }
// a lock being ironed: k = how far down the iron has gone (straight above, curly below)
function ironing(k, x) { x = x || 250; return H.lock(x, 20, 1, { split: k, top: 0, bottom: 1, len: 740, n: 50, shine: .8 }) + H.ironFace(x + 10, 20 + k * 720, .55, { hot: 1, steam: 1 }); }
function inChains(x, y, r, s, o, k) { return inset(x, y, r, H.chains(0, 0, s, o), k); }

// 4 · «طب الشعرة معمولة من إيه أصلاً؟» — one straight shiny lock
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.lock(260, 30, 1, { curl: 0, len: 720, n: 46, shine: .9 }) + label(262, 360, 470, 300, "شعرة", ORANGE, at(u, .2, .5), 26) + q(500, 600, at(u, .5, .3)); });
// 5 · keratin: chains twisted together like a braided rope
shot(5, camPath([300, 330, 1.15], []), function (u, d, t) {
  return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 160, 110, "القشرة", OLIVE, at(u, .3, .5), 24) + label(395, 240, 470, 140, "الكيراتين", ORANGE, at(u, .7, .5), 24);
}, { tr: "in" });
shot([5, 1], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = '<clipPath id="rp5"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + G("", '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k);
});
shot([5, 2], still(330, 560, 1.5), function (u, d, t) {
  var rp = '<clipPath id="rp5b"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5b)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + label(380, 640, 450, 700, "حبل مجدول", ORANGE, at(u, .2, .5), 22);
});
// 6 · the chains hold each other with weak bonds and strong bridges
shot(6, still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05); }, { tr: "out" });
shot([6, 1], still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05) + label(236, 437, 170, 610, "رابطة ضعيفة", BLUE, at(u, .1, .5), 24); });
shot([6, 2], still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05) + label(236, 437, 170, 610, "رابطة ضعيفة", BLUE, 1, 24) + label(230, 363, 190, 190, "رابطة قوية", GOLD, at(u, .1, .5), 24); });
// 7 · the strong bonds decide curly or straight
shot(7, fly([320, 400, 1.05], [240, 370, 1.6], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4); return pp() + H.chains(320, 400, 1.05) + '<circle cx="230" cy="363" r="' + f(26 + 6 * g) + '" fill="' + GOLD + '" opacity="' + f(.15 + .15 * g) + '"/>' + label(230, 363, 190, 190, "رابطة قوية", GOLD, 1, 24); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + H.lock(170, 70, 1, { curl: 1, len: 600, n: 46 }) + H.lock(470, 70, 1, { curl: 0, len: 600, n: 46, shine: .8 }) + chip("كيرلي", 170, 730, ORANGE, at(u, .1, .3)) + chip("ناعم", 470, 730, BLUE, at(u, .5, .3));
}, { tr: "out" });
// 8 · «طب المكواة بتعمل إيه؟» — the flat iron, open
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 250, .62, { open: 16 + 6 * Math.sin(t * 2), hot: 1 }) + label(330, 300, 470, 560, "المكواة", ORANGE, at(u, .2, .5), 26) + q(150, 640, at(u, .4, .3)); });
// 9 · it opens the weak bonds only; the lock straightens… until water or humidity
shot(9, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = .08 + .55 * at(u, .1, d + .4);
  return pp() + ironing(k) + inChains(500, 640, 120, .55, { hOpen: at(u, .6, 1.2) }, at(u, .3, .4)) + chip("اتفكت", 500, 492, BLUE, at(u, 1.2, .3));
}, { tr: "in" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .63 + .25 * at(u, 0, d); return pp() + ironing(k) + inChains(500, 640, 120, .55, { hOpen: 1 }, 1) + chip("اتفكت", 500, 492, BLUE, 1); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = .75 * at(u, .2, 1.6), s = ""; for (var i = 0; i < 12; i++) { var p = (u * .7 + i / 12) % 1; s += G("", Z.drop(110 + (i * 53) % 260, 60 + p * 600, 6 + (i % 3) * 2), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + H.lock(220, 40, 1, { curl: c, len: 640, n: 46, wet: 1 }) + s + inChains(470, 560, 140, .62, { hOpen: .7, water: 1, wave: .5 * at(u, .2, 1.4) }, at(u, .1, .4)) + chip("رطوبة", 470, 390, BLUE, at(u, .4, .3));
});
// 10 · «طب الكيراتين بقى بيقعد شهور ليه؟» — her silky hair, months later
function calendar(x, y, txt, col, k) { k = pop(k); if (k <= 0) return "";
  var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="#e8dfcb"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T(txt, 0, 92, 26, col, 800)); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vid("flip", 4.7 + u) + calendar(520, 130, "شهور", ORANGE, at(u, .2, .3)) + q(110, 160, at(u, .5, .3), 110); }, { tr: "out" });
// 11 · what straightens it isn't the keratin… usually formaldehyde
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(320, 470, 1.05, { vapor: 1, mol: 1 }) + label(320, 520, 520, 660, "كيراتين", OLIVE, at(u, .2, .5), 24); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(320, 470, 1.05, { vapor: 1, mol: 1 }) + label(320, 520, 520, 660, "كيراتين", OLIVE, 1, 24) + cross(520, 650, 1.3, at(u, .1, .5)); });
shot([11, 2], fly([320, 420, .9], [320, 420, 1.0], 1.8), function (u, d, t) { return pp() + G('rotate(' + f(4 * Math.sin(t * .8)) + ' 320 420)', H.formaldehyde(320, 420, 1.55)) + chip("فورمالديهايد", 320, 120, ORANGE, at(u, .3, .3), 26); }, { tr: "in" });
// 12 · with the iron's heat it makes new bonds that hold the hair straight
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { hOpen: .6 }); }, { tr: "out" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { xlink: at(u, .1, .8), hOpen: .6 }) + label(250, 470, 170, 660, "رابطة جديدة", ORANGE, at(u, .6, .5), 24); });
shot([12, 2], fly(W, [270, 470, 1.5], 1.8), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { xlink: 1, hOpen: .6 }) + label(250, 470, 170, 660, "رابطة جديدة", ORANGE, 1, 24); });
// 13 · like starch keeps a collar standing
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.collar(290, 450, .92); }, { tr: "out" });
shot([13, 1], fly(W, [300, 300, 1.4], 1.8), function (u, d, t) { return pp() + H.collar(290, 450, .92) + chip("واقفة", 470, 150, ORANGE, at(u, .6, .3)); });
// 14 · the heat turns it into vapour… that burns your eyes and throat
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironing(.45, 300) + H.steam(300, 300, 1.2, 8, 1); }, { tr: "out" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vid("teary", tearT(t)) + chip("بخار", 120, 140, BLUE, at(u, .2, .3)); });
shot([14, 2], fly(W, [310, 270, 1.4], 1.8), function (u, d, t) { return pp() + vid("teary", tearT(t)) + label(282, 206, 200, 110, "العين", ORANGE, at(u, .5, .5), 24) + label(320, 336, 430, 430, "الزور", ORANGE, at(u, 1.1, .5), 24); });
// 15 · and that vapour isn't the worst part
shot(15, fly([310, 270, 1.4], W, 1.8), function (u, d, t) { return pp() + vid("teary", tearT(t)) + chip("مش أخطر حاجة", 320, 640, ORANGE, at(u, .3, .3), 24); });
// 16–17 · the link-in-bio hook: the drawing blurs, a phone comes up in her hand and a finger taps the link; then back
function hookScene(t) { return pp() + vid("teary", tearT(t)); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
// «طب والفرد الكيميائي اللي بيقعد على طول؟» — a relaxer jar
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.jar(300, 450, 1.15) + q(520, 200, at(u, .4, .3)); });
// 18 · it breaks the strong bonds themselves; that part never curls again
shot(18, still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05, { ssBroken: at(u, .2, 1.2) }) + label(230, 363, 180, 190, "اتكسرت", ORANGE, at(u, 1.0, .5), 24); }, { tr: "in" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.lock(320, 30, 1, { curl: 0, len: 720, n: 46, shine: .6 }); }, { tr: "out" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 10; i++) { var p = (u * .7 + i / 10) % 1; s += G("", Z.drop(140 + (i * 61) % 360, 60 + p * 600, 7), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + H.lock(320, 30, 1, { curl: 0, len: 720, n: 46, wet: 1 }) + s + chip("مية", 140, 150, BLUE, at(u, 0, .3)) + chip("ولا كيرلي", 470, 700, ORANGE, at(u, .6, .3)) + cross(470, 600, .9, at(u, .9, .5)); });
// 19 · weaker, snaps easily; new hair grows in curly from the root
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 }) + label(460, 210, 470, 140, "أضعف", ORANGE, at(u, .2, .5), 24); });
shot([19, 1], fly(W, [400, 300, 1.4], 1.8), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 }) + label(460, 210, 470, 140, "أضعف", ORANGE, 1, 24) + chip("بتتقصف", 470, 360, ORANGE, at(u, .8, .3)); });
shot([19, 2], fly([400, 300, 1.4], [320, 440, 1.2], 1.8), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 + .5 * at(u, 0, d) }) + label(290, 450, 120, 300, "جديد: كيرلي", TEAL, at(u, .8, .5), 24); });
// 20 · the study: more than 4 times a year, more than double the uterine cancer risk
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.jar(300, 450, 1.15) + chip("دراسة أمريكية", 320, 120, INK, at(u, .2, .3), 24); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(4, Math.floor(u / .35) + 1), s = "";
  for (var i = 0; i < 4; i++) s += calendar(110 + i * 140, 160, i < n ? "فردة" : "", i < n ? ORANGE : MUTE, i < n ? 1 : 0);
  return pp() + H.jar(300, 500, 1.0) + s + chip("+4 في السنة", 320, 330, ORANGE, at(u, 1.2, .3), 24); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.uterus(320, 330, .78, { risk: at(u, .3, 1.2) }) + label(320, 300, 520, 120, "الرحم", ORANGE, at(u, .4, .5), 24); }, { tr: "in" });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.uterus(320, 250, .62, { risk: 1 }) + H.riskChart(320, 720, .9, { k: at(u, .1, 1.2) }); });
// 21 · "formaldehyde-free" means safe? No.
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }); }, { tr: "out" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + check(500, 200, 1.2, at(u, .1, .5), OLIVE) + chip("أمان؟", 500, 300, OLIVE, at(u, .3, .3)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + cross(500, 200, 1.3, at(u, 0, .4)) + chip("لأ", 500, 300, ORANGE, at(u, .1, .3), 30); });
// 22 · some release it once heated; other substitutes were linked to kidney injury
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + H.ironSide(380, 720, .3, { open: 6, hot: 1 }); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد", vapor: at(u, 0, .8), mol: 1 }) + H.ironSide(380, 720, .3, { open: 6, hot: 1 }) + chip("بتطلّعه", 480, 110, ORANGE, at(u, .4, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.kidney(360, 400, 1.15, { hurt: 0 }) + label(400, 300, 520, 140, "الكلى", OLIVE, at(u, .2, .5), 26); }, { tr: "in" });
shot([22, 3], fly(W, [360, 400, 1.25], 1.8), function (u, d, t) { return pp() + H.kidney(360, 400, 1.15, { hurt: at(u, .1, .8) }) + label(400, 300, 520, 140, "الكلى", ORANGE, 1, 26) + chip("حالات أذى", 220, 690, ORANGE, at(u, .6, .3)); });
// 23 · bottom line: straighten less, read the ingredients, stop if it burns
var TIPS = [["قللي الفرد", OLIVE], ["اقري المكونات", BLUE], ["لو حرقان: وقّفي", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 330, 600 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(140, 600 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function calm(t) { return vid("jar", 1.2 + (t - LN[23].start), { y: -250 }); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t); }, { tr: "out" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(1, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(2, u); });
// 24 · the oddest: shoulder-length ends are about two years old, and every treatment stays with them
var SIDE = { x: 100, y: -200 };
function ruler(k) { k = clamp(k); if (k <= 0) return ""; var x = 165, y0 = 60, y1 = 745, s = draw("M" + x + " " + y0 + " L" + x + " " + y1, k, INK, 3);
  for (var i = 0; i <= 24; i++) { var q = i / 24; if (q > k) break; var y = lerp(y0, y1, q), big = i % 6 === 0;
    s += '<path d="M' + x + ' ' + f(y) + ' h' + (big ? 18 : 9) + '" stroke="' + INK + '" stroke-width="' + (big ? 2.6 : 1.4) + '"/>';
    if (big) s += T(["الجذر", "٦ شهور", "سنة", "سنة ونص", "سنتين"][i / 6], x - 10, y + 8, 22, INK, 800, "end").replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="6" stroke-linejoin="round" '); }
  return s; }
function sideAt(t) { return vid("side", (t - LN[24].start) * 1.1, SIDE); }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sideAt(t) + ruler(at(u, .3, 2.0)); }, { tr: "out" });
shot([24, 2], fly(W, [345, 520, 1.15], 1.8), function (u, d, t) { return pp() + sideAt(t) + ruler(1) + '<circle cx="215" cy="720" r="' + f(26 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>' + chip("سنتين", 330, 700, ORANGE, at(u, .9, .3), 26); });
shot([24, 3], still(345, 520, 1.15), function (u, d, t) { var n = Math.min(4, Math.floor(u / .3) + 1), s = "";
  for (var i = 0; i < n; i++) s += chip("فردة", 470, 450 + i * 46, i % 2 ? GOLD : ORANGE, 1, 18);
  return pp() + sideAt(t) + ruler(1) + '<circle cx="215" cy="720" r="' + f(26 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>' + chip("سنتين", 330, 700, ORANGE, 1, 26) + s; });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: after the keratin, silky hair and the iron. line 1: eyes watering, the steam. line 2: the bottle and its vapour
  var s = Z.DEFS + H.DEFS;
  if (li === 0) s += vid("iron", (t - LN[0].start) * 1.6, { W: 608, H: 660 });
  else if (li === 1) s += vid("teary", 1.0 + (t - LN[1].start) * 1.3, { W: 608, H: 660 });
  else s += H.bottle(304, 380, 1.0, { vapor: 1, mol: 1 }) + T("؟", 500, 200, 120, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { var k = (t * .35) % 1; return Z.DEFS + H.DEFS + H.lock(90, 18, .26, { split: k, top: 0, bottom: 1, len: 620, n: 30 }) + H.ironFace(92, 18 + k * 160, .16, { hot: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + H.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + H.chains(150, 140, .42, { xlink: 1, hOpen: .6 }) + H.lock(420, 10, .38, { curl: 0, len: 680, n: 34, shine: .8 }) + H.ironFace(425, 130, .2, { hot: 1 }) +
    H.formaldehyde(540, 210, .4) + callout("1", 60, 60, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 560, 140, ease(u / .3 - 1)) + callout("4", 470, 50, ease(u / .3 - 1.5));
};
