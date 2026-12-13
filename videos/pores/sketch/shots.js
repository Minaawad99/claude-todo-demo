// ── «المسام» — shots. Drawings in draw.js (PO.*, traced from real anatomy pictures and macro photos, see ../refs/SOURCES.md),
// the woman from the shared person kit, the link-in-bio hook from the shared link-hook kit. Camera: the «طب إزاي؟» move —
// dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the
// drawing: oil drops rise up the canal, steam drifts, the hair sways, ice melts, molecules sink in.
var Z = PO, POC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var PC = [285, 300, .9];                                    // the pore section: opening at (285,300), gland ~(345,426), bulb ~(285,600)
function pore(o) { return Z.poreCut(PC[0], PC[1], PC[2], o || {}); }
var OPEN = [285, 330, 2.0], GLAND = [330, 420, 1.7], CANAL = [285, 420, 1.45];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function measure(x0, x1, y, k) { k = clamp(k); if (k <= 0) return ""; return G("", '<path d="M' + x0 + ' ' + (y + 14) + ' V' + (y - 14) + ' M' + x1 + ' ' + (y + 14) + ' V' + (y - 14) + ' M' + x0 + ' ' + y + ' H' + x1 + '" stroke="' + ORANGE + '" stroke-width="3"/>', k); }
// the woman with the ice cube on her cheek (stand-in for the user's real clip on the hook card)
function womanIce(cx, headY, s, face, t) {
  var o = { x: cx, y: 0, s: s, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: face };
  var j = PERSON.front(o).joints; o.y = headY - j.head[1];
  var rub = Math.sin(t * 2.2) * 10; o.arms = [{}, { to: [cx + 155 * s / 4.2, headY + 270 * s / 4.2 + rub], hand: "relaxed", bend: 1 }];
  var P = PERSON.front(o), wr = P.joints.wr[1];
  return P.svg + Z.iceCube(wr[0] - 30 * s / 4.2, wr[1] - 165 * s / 4.2, .9 * s / 4.2, { rot: -14 });
}

// 4 · «طب المسام دي إيه أصلاً؟» — the skin macro, one pore picked out
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false }) + q(560, 160, at(u, .3, .3)); });
// 5 · an opening, a canal under it, an oil gland at its end: cut into the skin
shot(5, camPath([320, 393, 1], []), function (u, d, t) { return pp() + pore({ oil: .3 }) + label(285, 300, 140, 150, "فتحة", OLIVE, at(u, .2, .5), 26); }, { tr: "in" });
shot([5, 1], fly(W, CANAL, 1.8), function (u, d, t) { return pp() + pore({ oil: .3 }) + label(285, 300, 140, 150, "فتحة", OLIVE, 1, 26) + label(285, 470, 150, 520, "قناة", BLUE, at(u, .6, .5), 24); });
shot([5, 2], fly(CANAL, GLAND, 1.4), function (u, d, t) { return pp() + pore({ oil: .5, gland: at(u, .2, .6) }) + label(285, 470, 150, 520, "قناة", BLUE, 1, 24) + label(365, 425, 420, 330, "غدة الزيت", OLIVE, at(u, .4, .5), 22); });
// 6 · the oil rises to moisturise and protect
shot(6, fly(GLAND, [285, 360, 1.5], 1.8), function (u, d, t) { return pp() + pore({ oil: 1, gland: .6 }) + label(300, 330, 400, 230, "زيت", ORANGE, at(u, .3, .5), 24) + arrowUp(t); });
function arrowUp(t) { var k = .6 + .4 * Math.sin(t * 4); return G("", Z.arrow([235, 520], [235, 330], ORANGE, 4), k); }
shot([6, 1], still(285, 360, 1.5), function (u, d, t) { return pp() + pore({ oil: 1 }) + chip("يرطّب", 170, 200, BLUE, at(u, .1, .3)) + chip("يحمي", 400, 200, OLIVE, at(u, .5, .3)); });
// 7 · like a thin pipe carrying oil from below to the outside
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pipe(320, 420, 1.3) + chip("ماسورة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pipe(320, 420, 1.3) + chip("ماسورة", 320, 110, INK, 1) + Z.arrow([460, 600], [460, 260], ORANGE, 5) + chip("لبرة", 520, 220, ORANGE, at(u, .3, .3)); });
// 8 · «طب ليه المية السخنة بتحسسك إنها اتفتحت؟» — steam over the skin
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: .7, soft: 1 }) + chip("مية سخنة", 150, 110, ORANGE, at(u, .1, .3)) + q(540, 160, at(u, .5, .3)); }, { tr: "in" });
// 9 · steam softens the oil inside so it flows easier… but the opening stays the same
shot(9, fly(W, OPEN, 1.8), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + chip("بخار", 285, 190, BLUE, at(u, .2, .3)); });
shot([9, 1], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + label(290, 330, 360, 250, "زيت أطرى", ORANGE, at(u, .1, .5), 20); });
shot([9, 2], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + measure(258, 312, 286, at(u, .1, .4)) + chip("زي ما هي", 285, 252, OLIVE, at(u, .4, .3), 16); });
// 10 · cold tightens the skin around it for a few minutes, then it's back
shot(10, fly(OPEN, W, 1.8), function (u, d, t) { var k = at(u, .2, .6); return pp() + pore({ oil: .3, cold: k > .5 }) + G("", Z.iceCube(470, 150, .8, { rot: -10 }), k); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { var back = at(u, .3, 1); return pp() + pore({ oil: .3 + .4 * back, cold: back < .5 }) + G("", Z.iceCube(470, 150, .8, { rot: -10 }), 1 - back) + chip("دقايق وترجع", 470, 120, OLIVE, at(u, .6, .3)); });
// 11 · the link-in-bio hook: the drawing blurs, the phone comes up, a finger taps the link
function hookScene(t) { return pore({ oil: .6 }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
// 12 · back to pores: «why do they look big?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.3 }) + q(560, 160, at(u, .1, .3)); });
// 13 · more oil, dead skin cells with it: they clog the opening and stretch it
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: 1, gland: .8 }) + chip("زيت كتير", 150, 110, ORANGE, at(u, .1, .3)); }, { tr: "in" });
shot([13, 1], fly(W, [285, 340, 1.6], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + pore({ clog: k, oil: 1 }) + label(310, 360, 370, 230, "خلايا ميتة", MUTE, at(u, 1.2, .5), 20); });
shot([13, 2], still(285, 340, 1.6), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + pore({ clog: 1, stretch: k }) + label(310, 360, 370, 230, "خلايا ميتة", MUTE, 1, 20) + chip("بتتمط", 285, 220, ORANGE, at(u, .4, .3), 18); });
// 14 · like a balloon: the more you fill it, the wider it gets
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = .25 + .75 * at(u, .1, 1.3); return pp() + Z.balloon(320, 360, 1.2, k) + Z.G("", T("+", 140, 300, 90, ORANGE, 800), at(u, .1, .3)); }, { tr: "out" });
// 15 · sun and age weaken the collagen round the pore; the skin sags and the opening looks wider
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: .4 }) + Z.sun(560, 120, .8) + chip("السن", 100, 120, MUTE, at(u, .5, .3)); });
shot([15, 1], fly(W, [200, 480, 1.7], 1.8), function (u, d, t) { var a = at(u, 1.6, 1.6); return pp() + pore({ oil: .4, age: a }) + label(130, 450, 120, 610, "كولاجين", "#a86476", at(u, .8, .5), 22); });
shot([15, 2], fly([200, 480, 1.7], OPEN, 1.8), function (u, d, t) { return pp() + pore({ oil: .4, age: 1, stretch: at(u, .5, 1.2) * .8 }) + chip("بيرتخي", 140, 200, ORANGE, at(u, .3, .3)); });
shot([15, 3], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: .4, age: 1, stretch: .8 }) + measure(252, 318, 286, at(u, .1, .4)) + chip("أوسع", 285, 250, ORANGE, at(u, .3, .3), 16); });
// 16 · «طب الحل إيه؟»
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8 }) + chip("الحل", 320, 110, OLIVE, at(u, .05, .3), 30); }, { tr: "out" });
// 17 · twice a week, salicylic acid: it dissolves in oil, gets inside the pore and cleans it
function week(n, k) { var s = "", days = ["س", "ح", "ن", "ث", "ر", "خ", "ج"]; for (var i = 0; i < 7; i++) { var on = i === 1 || i === 4; s += G('translate(' + (110 + i * 70) + ' 690)', '<circle r="24" fill="' + (on && i <= n ? ORANGE : "#fbf8f1") + '" stroke="' + INK + '" stroke-width="2"/>' + T(days[i], 0, 8, 20, on && i <= n ? "#fff" : INK, 800)); } return G("", s, k); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dropper(320, 380, 1.3, { name: "BHA", pct: "2%" }) + week(Math.floor(u * 4), at(u, .1, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dropper(320, 380, 1.3, { name: "BHA", pct: "2%" }) + chip("ساليسيليك أسيد", 320, 110, ORANGE, at(u, .1, .3)); });
shot([17, 2], fly([285, 360, 1.1], [285, 340, 1.6], 1.8), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, acid: at(u, .1, .5) }) + label(270, 290, 200, 200, "بيدوب في الزيت", ORANGE, at(u, .6, .5), 20); }, { tr: "in" });
shot([17, 3], still(285, 340, 1.6), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + pore({ clog: 1 - k, stretch: .8 - .4 * k, acid: 1 - k * .7, oil: .4 * k }) + check(380, 260, .8, at(u, 1.2, .5), OLIVE); });
// 18 · niacinamide, over time, cuts the oil and makes pores look smaller
shot(18, fly([285, 340, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.dropper(320, 400, 1.3, { frost: 1, name: "Niacinamide", pct: "10%" }) + chip("نياسيناميد", 320, 110, BLUE, at(u, .3, .3)); }, { tr: "out" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: lerp(1.3, .75, at(u, .1, 1.5)) }); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: .75 }) + chip("أصغر", 320, 690, OLIVE, at(u, .1, .3)) + check(440, 690, .6, at(u, .4, .5), OLIVE); });
// 19 · sunscreen every day, to protect the collagen holding them
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tube(320, 410, 1.3) + Z.sun(540, 120, .7) + chip("كل يوم", 320, 700, ORANGE, at(u, .3, .3)); }, { tr: "out" });
shot([19, 1], fly(W, [200, 480, 1.7], 1.8), function (u, d, t) { return pp() + pore({ oil: .4 }) + label(130, 450, 120, 610, "كولاجين", "#a86476", at(u, .8, .5), 22) + check(330, 560, .7, at(u, 1.4, .5), OLIVE); }, { tr: "in" });
// 20 · the myth: many women think a blackhead is dirt. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.2 }) + chip("وساخة؟", 320, 100, MUTE, at(u, .4, .3)); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.2 }) + chip("وساخة؟", 320, 100, MUTE, 1) + cross(320, 100, 1.2, at(u, 0, .4)); });
// 21 · it's oil that met the air, oxidised and turned dark — like a cut apple turning brown
shot(21, still(285, 340, 1.6), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, black: at(u, .3, 1.2) }) + chip("هوا", 285, 200, BLUE, at(u, .1, .3), 18); }, { tr: "in" });
shot([21, 1], still(285, 340, 1.6), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, black: 1 }) + label(285, 300, 370, 240, "اتأكسد", INK, at(u, .1, .5), 18); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .2, 1.4); return pp() + Z.appleHalf(320, 400, 1.6, { brown: b }) + chip("بتسمرّ", 320, 690, ORANGE, at(u, .9, .3)); }, { tr: "out" });
// 22 · bottom line: no muscles, oil clogs, skin sags, the fix is clean and protect
var RECAP = [["مافيش عضلات", ORANGE], ["زيت بيسدّ", ORANGE], ["جلد بيرتخي", MUTE], ["تنضيف وحماية", OLIVE]];
function recap(i, u0) { var s = ""; for (var k = 0; k < RECAP.length; k++) if (k <= i) s += chip(RECAP[k][0], 340, 520 + k * 62, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 21) + (k === 3 ? check(160, 520 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, OLIVE) : cross(160, 520 + k * 62, .45, k === i ? at(u0, .2, .5) : 1)); return s; }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7 }) + chip("من الآخر", 320, 560, INK, at(u, .1, .3), 26); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7 }) + recap(0, u); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7, age: .6 }) + recap(2, u) + (u < .3 ? "" : ""); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { acid: 1, oil: .4 }) + recap(3, u); });
// 23 · the oddest: almost every pore you see on your face has a tiny hidden hair inside
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false }); }, { tr: "out" });
shot([23, 1], fly(W, [330, 360, 2.0], 1.8), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: at(u, .4, .3) > .5 }); });
shot([23, 2], still(330, 360, 2.0), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05) + label(362, 300, 440, 260, "شعرة", ORANGE, at(u, .1, .5), 16); });
// 24 · pores won't disappear, they're part of your skin… but you can make them look smaller
shot(24, fly([330, 360, 2.0], W, 1.8), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: 1.1 }); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: 1.1 }) + chip("طبيعية", 320, 100, OLIVE, at(u, .1, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: lerp(1.1, .7, at(u, .1, 1.5)) }) + chip("أصغر", 320, 100, OLIVE, at(u, .2, .3)) + check(440, 100, .6, at(u, .5, .5), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the ice on her cheek, a ✗. line 1: steam, a ✗. line 2: the pore in section, no muscle
  var s = Z.DEFS;
  if (li === 0) s += '<g transform="scale(.95)">' + womanIce(300, 300, 4.0, { mouth: "neutral", look: [.5, 0], brows: "raised" }, t) + '</g>' + cross(520, 110, 1.6, clamp((t - LN[0].start - 1.4) / .5));
  else if (li === 1) s += Z.poreCut(290, 300, .9, { oil: 1, soft: 1 }) + cross(520, 110, 1.6, clamp((t - LN[1].start - .6) / .5));
  else s += Z.poreCut(290, 260, .9, { oil: .6 }) + label(285, 260, 200, 120, "مافيش عضلة", ORANGE, clamp((t - LN[2].start - .4) / .4), 26);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.iceCube(90, 112, .55, { rot: -12, melt: false }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.poreCut(190, 50, .4, { clog: 1, stretch: .8, black: 1 }) + Z.skinMacro(480, 140, .42) +
    callout("1", 70, 40, ease(u / .3)) + callout("2", 240, 40, ease(u / .3 - .5)) + callout("3", 60, 180, ease(u / .3 - 1)) + callout("4", 570, 60, ease(u / .3 - 1.5));
};
