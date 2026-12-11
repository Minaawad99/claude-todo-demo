// ── «القشرة» — shots. Drawings in draw.js (DD.*, traced from real pictures, see ../refs/SOURCES.md), the man from the
// shared person kit, the link-in-bio hook from the shared hook.js. Camera: the «طب إزاي؟» move — dead still on a drawing,
// then an eased ~1.8 s fly onto the part being talked about and back out. Life inside the drawings: hairs sway, oil
// rises, yeast cells bob, acid drips, foam breathes.
var Z = DD, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var SC = [320, 440, .95];
function scalp(o) { return Z.scalpCut(SC[0], SC[1], SC[2], o); }
var FUN = [235, 330, 1.9], GLAND = [355, 440, 1.8], EPI = [320, 385, 1.8], SURF = [320, 330, 1.45];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function split(a, b, ca, cb, ka, kb) { return Z.clipRect(0, 0, 318, 786, Z.scalpCut(160, 430, .62, a)) + Z.clipRect(322, 0, 640, 786, Z.scalpCut(480, 430, .62, b)) + '<path d="M320 -50 V840" stroke="' + INK + '" stroke-width="3"/>' + chip(ca, 160, 130, OLIVE, ka) + chip(cb, 480, 130, ORANGE, kb); }
function week(n, k) { var s = ""; var days = ["س", "ح", "ن", "ث", "ر", "خ", "ج"]; for (var i = 0; i < 7; i++) { var on = i === 1 || i === 4; s += G("", '<rect x="' + (536 - i * 72) + '" y="610" width="62" height="70" rx="10" fill="' + (on && n > (i === 1 ? 0 : 1) ? "#f4dcc9" : "#fbf8f1") + '" stroke="' + INK + '" stroke-width="2"/>' + T(days[i], 567 - i * 72, 640, 22, INK, 800), clamp(k * 7 - i)); if (on && n > (i === 1 ? 0 : 1)) s += check(567 - i * 72, 662, .5, 1, ORANGE); } return s; }
var MAN = function (o) { return Z.manFlakes(320, 215, 2.6, o || {}).svg; };
var BOT = [320, 360, 1.15];

// 4 · «طب مين الفطر ده؟» — the scalp in section, the yeast on the surface pulse
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1 }) + q(560, 170, at(u, .2, .3)); });
// 5 · Malassezia under the microscope, then the scalp again: on almost every human
shot(5, still(320, 393, 1), function (u, d, t) { return pp() + Z.yeastLens(320, 380, 250, {}) + label(300, 395, 470, 700, "مالاسيزيا", OLIVE, at(u, .3, .5), 28); }, { tr: "in" });
shot([5, 1], fly([320, 393, 1], [330, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.yeastLens(320, 380, 250, {}) + label(300, 395, 470, 700, "مالاسيزيا", OLIVE, 1, 28); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MAN({ scratch: 0, mouth: "neutral" }) + chip("على راس كل البشر تقريباً", 320, 720, OLIVE, at(u, .2, .3), 22); }, { tr: "out" });
// 6 · it can't make fat for itself
shot(6, still(320, 393, 1), function (u, d, t) { return pp() + Z.yeastLens(320, 380, 250, {}) + chip("دهون", 320, 720, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.yeastLens(320, 380, 250, {}) + chip("دهون", 320, 720, ORANGE, 1, 26) + cross(420, 715, .8, at(u, .1, .5)); });
// 7 · so it eats the oil coming out of the pores: the gland, then the mouth of the hair
shot(7, fly(W, GLAND, 1.8), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: .6 }) + label(367, 452, 520, 600, "غدة دهنية", "#a8862c", at(u, 1.2, .5), 24); }, { tr: "fade" });
shot([7, 1], fly(GLAND, SURF, 1.6), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: .6 }) + label(325, 332, 470, 200, "مسام", BLUE, at(u, .8, .5), 26); });
// 8 · as it eats it leaves oleic acid behind
shot(8, fly(SURF, FUN, 1.6), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1, acid: .3 * at(u, .8, 1) }); });
shot([8, 1], still(FUN[0], FUN[1], FUN[2]), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: 1, acid: at(u, 0, .8) }); });
shot([8, 2], still(FUN[0], FUN[1], FUN[2]), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: 1, acid: 1 }) + label(207, 345, 290, 420, "حمض الأوليك", ORANGE, at(u, .1, .5), 16); });
// 9 · why do some people get dandruff and others don't?
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + split({ oil: .6, fungus: .8 }, { oil: .6, fungus: .8 }, "عنده قشرة؟", "عنده قشرة؟", at(u, .1, .3), at(u, .3, .3)) + q(320, 760, at(u, .5, .3), 90); }, { tr: "out" });
// 10 · half of people are sensitive to it; stress and cold make it worse
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + split({ oil: .6, fungus: .8, acid: .8 }, { oil: .6, fungus: .8, acid: .8, irritate: at(u, .3, 1.2) }, "مش حساس", "حساس", 1, 1) + chip("½ الناس", 480, 200, ORANGE, at(u, .4, .3), 24); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + split({ oil: .6, fungus: .8, acid: .8 }, { oil: .6, fungus: .8, acid: .8, irritate: 1 }, "مش حساس", "حساس", 1, 1) + chip("½ الناس", 480, 200, ORANGE, 1, 24); });
shot([10, 2], still(480, 393, 1.2), function (u, d, t) { return pp() + split({ oil: .6, fungus: .8, acid: .8 }, { oil: .6, fungus: .8, acid: .8, irritate: 1 }, "مش حساس", "حساس", 1, 1) + chip("توتر", 420, 600, BLUE, at(u, .1, .3), 22) + chip("برد", 540, 600, BLUE, at(u, .4, .3), 22); });
shot([10, 3], still(480, 393, 1.2), function (u, d, t) { return pp() + split({ oil: .6, fungus: .8, acid: .8 }, { oil: .6, fungus: 1, acid: 1, irritate: 1 }, "مش حساس", "حساس", 1, 1) + chip("توتر", 420, 600, BLUE, 1, 22) + chip("برد", 540, 600, BLUE, 1, 22) + chip("أكتر", 480, 200, ORANGE, at(u, .1, .3), 24); });
// 11 · the skin gets irritated… and starts doing something very strange
shot(11, fly(W, EPI, 1.8), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: 1, acid: 1, irritate: at(u, .1, 1) }); }, { tr: "fade" });
shot([11, 1], still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: 1, acid: 1, irritate: 1, turn: .3 * at(u, .2, 1) }) + q(430, 300, at(u, .3, .3), 90); });
// 12–13 · the link-in-bio hook: the drawing blurs, the phone comes up, the finger taps; then back
var HOOKSC = function () { return Z.scalpCut(SC[0], SC[1], SC[2], { oil: .8, fungus: 1, irritate: 1 }); };
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSC(), u, { phase: "in", w: 640, h: 786 }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSC(), u, { phase: "out", w: 640, h: 786 }); });
shot([13, 1], fly(W, EPI, 1.6), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: 1, irritate: 1 }) + q(500, 300, at(u, .1, .3), 90); });
// 14 · normally the outer layer renews about once a month
shot(14, still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { return pp() + scalp({ oil: .6, fungus: .5 }); }, { tr: "fade" });
shot([14, 1], still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { return pp() + scalp({ oil: .6, fungus: .5 }) + label(260, 348, 200, 270, "الطبقة اللي بره", OLIVE, at(u, .1, .5), 16); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 360, 1.25, { title: "جلد عادي", days: at(u, .3, .3) > .5 ? [1, 28] : [1], span: [1, Math.round(28 * at(u, .2, 1.2))], col: OLIVE, head: OLIVE }); }, { tr: "out" });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 360, 1.25, { title: "جلد عادي", days: [1, 28], span: [1, 28], col: OLIVE, head: OLIVE }) + chip("شهر تقريباً", 320, 690, OLIVE, at(u, .1, .3), 26); });
// 15 · irritated: in a week or two
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 215, .88, { title: "جلد عادي", days: [1, 28], span: [1, 28], col: OLIVE, head: OLIVE }) + G("", Z.calendar(320, 575, .88, { title: "جلد متهيج", days: [1], span: [1, 1], head: ORANGE }), at(u, .1, .4)); });
shot([15, 1], still(320, 560, 1.3), function (u, d, t) { return pp() + Z.calendar(320, 215, .88, { title: "جلد عادي", days: [1, 28], span: [1, 28], col: OLIVE, head: OLIVE }) + Z.calendar(320, 575, .88, { title: "جلد متهيج", days: at(u, .5, .3) > .5 ? [1, 7, 14] : [1], span: [1, Math.round(1 + 13 * at(u, .1, 1))], head: ORANGE }); }, { tr: "in" });
// 16 · dead cells come up faster than they can fall… and stick together with the oil
shot(16, still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: .8, irritate: .8, turn: at(u, .1, .8) }); }, { tr: "fade" });
shot([16, 1], fly(EPI, SURF, 1.8), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: .8, irritate: .8, turn: 1, flakes: .4 * at(u, .5, 1.2) }) + chip("أسرع", 400, 240, ORANGE, at(u, .2, .3), 26); });
shot([16, 2], still(SURF[0], SURF[1], SURF[2]), function (u, d, t) { return pp() + scalp({ oil: .8, fungus: .8, irritate: .8, turn: 1, flakes: .4 + .6 * at(u, 0, 1) }) + label(196, 280, 150, 170, "قشرة", MUTE, at(u, .6, .5), 22); });
// 17 · like flour landing on an oily hand
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flourHand(320, 470, 1.15, { lumps: 0 }); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flourHand(320, 470, 1.15, { lumps: Math.round(12 * at(u, .1, 1.2)) }) + chip("إيد مدهونة", 320, 720, "#a8862c", at(u, .2, .3), 22); });
shot([17, 2], fly(W, [320, 470, 1.7], 1.6), function (u, d, t) { return pp() + Z.flourHand(320, 470, 1.15, { lumps: 12 }) + chip("حتت بيضا", 320, 690, MUTE, at(u, .3, .3), 22); });
// 18 · so why does it come back though you wash every day?
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MAN({ scratch: 1 }) + q(540, 160, at(u, .3, .3), 110); }, { tr: "out" });
// 19 · regular shampoo takes the flakes… the fungus stays
shot(19, still(SURF[0], SURF[1], SURF[2]), function (u, d, t) { return pp() + scalp({ oil: .5, fungus: 1, flakes: 1 - at(u, .2, 1), foam: at(u, 0, .8) }); }, { tr: "fade" });
shot([19, 1], still(SURF[0], SURF[1], SURF[2]), function (u, d, t) { return pp() + scalp({ oil: .3, fungus: 1, foam: .8 }) + chip("القشور راحت", 320, 180, OLIVE, at(u, .1, .3), 20); });
shot([19, 2], fly(SURF, FUN, 1.6), function (u, d, t) { return pp() + scalp({ oil: .3, fungus: 1, foam: .8 * (1 - at(u, .2, 1)), ring: at(u, .4, .5) }) + chip("الفطر لسه هنا", 235, 230, ORANGE, at(u, 1.0, .3), 14); });
// 20 · dermatologists: an anti-dandruff shampoo with ketoconazole or zinc pyrithione
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.bottle(BOT[0], BOT[1], BOT[2]), at(u, .1, .4)) + chip("دكاترة الجلدية", 320, 90, INK, at(u, 0, .3), 22); }, { tr: "out" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(BOT[0], BOT[1], BOT[2]); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(BOT[0], BOT[1], BOT[2]) + chip("كيتوكونازول", 320, 680, BLUE, at(u, .1, .3), 24); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(BOT[0], BOT[1], BOT[2]) + chip("كيتوكونازول", 320, 680, BLUE, 1, 24) + chip("زنك بيريثيون", 320, 740, BLUE, at(u, .1, .3), 24); });
// 21 · leave it on 5 minutes before rinsing, so it reaches the fungus
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ fungus: 1, foam: at(u, 0, .8), anti: 0 }) + Z.stopwatch(480, 140, .82, at(u, .3, 3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ fungus: 1, foam: 1, anti: .3 * at(u, 0, 1.5) }) + Z.stopwatch(480, 140, .82, .3 + .7 * at(u, 0, 1.6)) + chip("5 دقايق", 270, 150, ORANGE, at(u, .1, .3), 26); });
shot([21, 2], fly(W, FUN, 1.6), function (u, d, t) { return pp() + scalp({ fungus: 1, foam: 1, anti: .3 + .5 * at(u, .3, 1.3) }); });
// 22 · twice a week… stop and it can come back: the fungus calms down, it doesn't disappear
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 300, .9) + week(1 + (at(u, .6, .2) > .5 ? 1 : 0), at(u, 0, .8)) + chip("مرتين في الأسبوع", 320, 560, OLIVE, at(u, .2, .3), 24); }, { tr: "out" });
shot([22, 1], still(SURF[0], SURF[1], SURF[2]), function (u, d, t) { return pp() + scalp({ fungus: 1, anti: .8 }); }, { tr: "fade" });
shot([22, 2], still(SURF[0], SURF[1], SURF[2]), function (u, d, t) { return pp() + scalp({ oil: .6 * at(u, 0, 1), fungus: 1, anti: .8 * (1 - at(u, .2, 1.2)), flakes: .6 * at(u, .6, 1) }); });
shot([22, 3], fly(SURF, FUN, 1.6), function (u, d, t) { return pp() + scalp({ oil: .6, fungus: 1, flakes: .6, ring: at(u, .3, .5) }) + chip("بيهدى… مبيختفيش", 235, 230, BLUE, at(u, .6, .3), 13); });
// 23 · the myth: dandruff = dry scalp, so oil on it… No: extra food for the fungus
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MAN({ scratch: 0, mouth: "neutral" }); }, { tr: "out" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MAN({ scratch: 0, mouth: "neutral" }) + chip("راسي ناشفة؟", 320, 700, MUTE, at(u, .1, .3), 26); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: .3 + .7 * at(u, .3, 1), fungus: 1 }) + Z.oilBottle(250, 140, .9, 140, { pour: 1 }); }, { tr: "fade" });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1, grow: at(u, 0, 1.2) }) + Z.oilBottle(250, 140, .9, 140, { pour: 1 }) + cross(490, 130, 1.3, at(u, .1, .6)) + chip("أكل للفطر", 470, 250, ORANGE, at(u, .6, .3), 22); });
// 24 · bottom line: fungus eats oil, skin irritated, flakes clump… and a special shampoo calms it all
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: .4, fungus: .4 }); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1 }) + callout("1", 90, 260, at(u, .1, .3), 22); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1, acid: .6, irritate: at(u, 0, .8) }) + callout("1", 90, 260, 1, 22) + callout("2", 90, 420, at(u, .1, .3), 22); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ oil: 1, fungus: 1, acid: .6, irritate: 1, turn: 1, flakes: at(u, 0, .8) }) + callout("1", 90, 260, 1, 22) + callout("2", 90, 420, 1, 22) + callout("3", 560, 200, at(u, .1, .3), 22); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp({ fungus: 1, foam: at(u, 0, .8), anti: .8 * at(u, .4, 1.2), irritate: 1 - at(u, .4, 1.4) }) + G("", Z.bottle(530, 150, .45), at(u, 0, .4)) + callout("4", 400, 120, at(u, .1, .3), 22); });
// 25 · and strangest of all: the same fungus family at the bottom of the ocean… and in Antarctic soil
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.yeastLens(320, 380, 250, {}); }, { tr: "fade" });
shot([25, 1], camPath([320, 393, 1], [[.1, 2.4, [320, 300, 1.25]]]), function (u, d, t) { return pp() + Z.smoker(320, 393, 1) + chip("قاع المحيط", 320, 700, BLUE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([25, 2], camPath([320, 393, 1], [[.1, 2.4, [320, 480, 1.3]]]), function (u, d, t) { return pp() + Z.antarctic(320, 393, 1) + chip("القطب الجنوبي", 320, 120, BLUE, at(u, .3, .3), 26); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += Z.manFlakes(304, 175, 2.5, { scratch: 1 }).svg;
  else if (li === 1) s += Z.clipRect(0, 0, 608, 660, Z.parting(304, 330, .85));
  else s += Z.clipRect(0, 0, 608, 660, Z.scalpCut(304, 380, .92, { oil: 1, fungus: 1 }));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.yeast(90, 150, 2.4, -10 + 4 * Math.sin(t * 2), { bud: .8 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.clipRect(0, 0, 360, 280, Z.scalpCut(180, 230, .42, { oil: 1, fungus: 1, acid: .6, irritate: .5, flakes: .7 })) + Z.yeastLens(480, 140, 105, {}) +
    callout("1", 470, 30, ease(u / .3)) + callout("2", 40, 150, ease(u / .3 - .5)) + callout("3", 170, 190, ease(u / .3 - 1)) + callout("4", 300, 40, ease(u / .3 - 1.5));
};
