// ── US English version of «ليه الصدر بيوجع قبل الدورة؟» («Why do your breasts hurt before your period?») — shots.
var WOMUS = { base: "womanCasual", colors: { shirt: "#a9c4d4", shirtD: "#86a3b6", hair: "#8a5a2b", hairL: "#c99a5e", pants: "#3f4f66", pantsD: "#2f3c50", lip: "#c0626a" } };
// Same drawings with English labels; the woman has a different look (light-brown hair, blue top).
// Drawings in draw.js (BZ.*), from the anatomy pictures in ../refs;
// people from the shared person kit. Camera: the «طب إزاي؟» move — the frame holds still on one drawing, then flies
// (~1.8 s) onto the part being talked about and later back out. Life is calm and only on what is being said.
var BX = 110, BY = 110, BSC = 1.2;                                   // the breast section in the panel
var WIDE = [320, 393, 1], GL = [300, 400, 1.15], CH_E = [270, 390, 1.15], CH_P = [400, 390, 1.15], LIG = [360, 300, 1.25], LUMP = [320, 380, 1.25], LOB = [222, 372, 2.1], DUCT = [360, 470, 1.7], NRV = [330, 470, 1.5];
function br(o) { return BZ.breast(BX, BY, BSC, o || {}); }
function sec(o) { return br(o).svg; }
function lp(t) { return .5 + .5 * Math.sin(t * 2.2); }               // a slow breath for glows
function blink(t) { return Math.sin(t * 2.3) > .97 ? .05 : 1; }
function woman(o) { return PERSON.front(Object.assign({ outfit: WOMUS, breath: lp(window.__t) }, o)).svg; }
function lab(px, py, lx, ly, txt, col, k) { return label(px, py, lx, ly, txt, col, k, 22); }
function chipK(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 0, sz * .35, sz, "#fbf8f1", 800)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
function cyc(o, k) { return BZ.cycle(40, 200, 560, 380, o) ; }
function hand(x, y, s, rot) {   // a hand pressing (for «أي لمسة»): the kit's hand on its own
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')">' + BZ.shape([[-7, 0], [-8, -8], [-3, -12], [3, -12], [8, -8], [9, 40], [26, 46], [30, 70], [22, 120], [-26, 120], [-30, 60], [-16, 40], [-9, 40]], "#e9b8a0", 2.4) + '</g>';
}

// 4 · «طب إيه اللي جوه الصدر أصلاً؟» — the cut opens: the section appears, a big question mark
shot(4, fly(WIDE, GL, 1.8), function (u, d, t) { return paper() + appear(at(u, 0, .8), sec({})) + G("", T("?", 540, 200, 140, ORANGE, 800), at(u, .3, .3)); });
// 5 · small glands that make milk, like bunches of grapes; thin ducts to the nipple; fat and many nerves around them
shot(5, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + sec({ hi: "gland" }) + lab(266, 196, 400, 150, "Milk glands", ORANGE, at(u, .3, .5)); });
shot([5, 2], fly(WIDE, LOB, 1.8), function (u, d, t) { return paper() + sec({ hi: "gland" }); });
shot([5, 3], still(LOB[0], LOB[1], LOB[2]), function (u, d, t) {
  var b = br({ hi: "gland" }); return paper() + b.svg + BZ.inset("ia" + (++CLIPN), 300, 300, 62, b.lob, BZ.lobule(300, 300, 56, { swell: .08 * lp(t) })) + chipK("Grape bunch", 300, 390, ORANGE, at(u, .3, .3), 13);
});
shot([5, 4], fly(LOB, DUCT, 1.8), function (u, d, t) { return paper() + sec({ hi: "duct" }); });
shot([5, 5], still(DUCT[0], DUCT[1], DUCT[2]), function (u, d, t) { return paper() + sec({ hi: "duct" }) + lab(400, 534, 420, 620, "Ducts", "#b8463a", at(u, .1, .5)); });
shot([5, 6], fly(DUCT, WIDE, 1.8), function (u, d, t) { return paper() + sec({ labels: false }) + lab(330, 660, 470, 700, "Fat", OLIVE, at(u, .2, .5)) + lab(338, 410, 470, 330, "Nerves", "#b08a1e", at(u, 1, .5)); });
// 6 · and the glands listen to the hormones
shot(6, fly(WIDE, [380, 330, 1.2], 1.8), function (u, d, t) {
  var s = paper() + sec({ hi: "gland" }); for (var i = 0; i < 3; i++) { var p = ((t * .35 + i / 3) % 1); s += G("", '<circle cx="' + f(560 - p * 220) + '" cy="' + f(150 + i * 60 + p * 140) + '" r="9" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/>', at(u, .2, .4) * (1 - p)); }
  return s + chipK("Hormones", 520, 130, BLUE, at(u, .1, .3));
});
// 7 · what happens every month? — the 28-day strip
shot(7, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 * at(u, 0, d + .6), only: "none" }) + T("28 days", 320, 660, 28, INK, 800); });
// 8 · first half: estrogen grows the ducts
shot(8, fly(WIDE, CH_E, 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 3 + 11 * at(u, 0, d), only: "e" }) + chipK("Estrogen", 170, 160, BLUE, at(u, .2, .3)); });
shot([8, 2], still(DUCT[0], DUCT[1], DUCT[2]), function (u, d, t) { return paper() + sec({ hi: "duct" }) + chipK("Estrogen", 330, 330, BLUE, 1, 16); }, { tr: "in" });
// 9 · after ovulation, another hormone: progesterone
shot(9, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 14 + 3 * at(u, 0, 1) }) + chipK("Estrogen", 240, 160, BLUE, 1) + G("", T("Ovulation", 340, 660, 26, "#b08a1e", 800), at(u, .1, .3)); }, { tr: "out" });
shot([9, 1], fly(WIDE, CH_P, 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 17 + 9 * at(u, 0, d) }) + chipK("Estrogen", 240, 160, BLUE, 1) + chipK("Progesterone", 470, 160, ORANGE, at(u, .1, .3)) + T("Ovulation", 340, 660, 26, "#b08a1e", 800); });
// 10 · progesterone tells the breast: get ready, there may be a baby
shot(10, fly(WIDE, GL, 1.8), function (u, d, t) {
  return paper() + sec({ hi: "gland" }) + chipK("Progesterone", 500, 130, ORANGE, 1) + G("", '<path d="M440 160 Q380 200 330 250" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>', at(u, .2, .5));
});
shot([10, 1], still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + sec({ hi: "gland", swell: .15 * at(u, 0, d) }) + chipK("Get ready!", 480, 130, ORANGE, at(u, 0, .3)); });
shot([10, 2], fly(GL, WIDE, 1.8), function (u, d, t) {
  var baby = '<circle r="40" fill="#f3d1c0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="-12" cy="-4" r="3" fill="' + INK + '"/><circle cx="12" cy="-4" r="3" fill="' + INK + '"/><path d="M-10 12 Q0 20 10 12" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="M-6 -38 Q0 -50 8 -40" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  return paper() + sec({ hi: "gland", swell: .15 }) + iconBox(520, 150, 140, baby, at(u, 0, .3)) + G("", T("?", 590, 110, 50, ORANGE, 800), at(u, .3, .3));
});
// 11 · the glands grow, the blood rises, the tissue pulls water in — the swelling grows, then the lobule up close
shot(11, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + sec({ hi: "gland", swell: .15 + .5 * at(u, 0, d) }) + chipK("Growing", 520, 130, ORANGE, at(u, .1, .3)); });
shot([11, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) {
  var s = paper() + sec({ hi: "gland", swell: .65 + .15 * at(u, 0, d) }); for (var i = 0; i < 4; i++) { var p = (t * .5 + i / 4) % 1; s += draw("M" + f(60) + " " + f(220 + i * 90) + " h" + f(40 + 60 * p), 1, "#b8463a", 5); }
  return s + chipK("More blood", 500, 130, "#b8463a", at(u, .1, .3));
});
shot([11, 2], fly(WIDE, LOB, 1.8), function (u, d, t) {
  var k = .8 + .2 * at(u, 0, d), b = br({ hi: "gland", swell: k }); return paper() + b.svg + BZ.inset("ib" + (++CLIPN), 300, 300, 62, b.lob, BZ.lobule(300, 300, 56, { swell: k })) + chipK("Water", 300, 390, BLUE, at(u, 1.6, .3), 14);
});
// 12 · like a sponge you put in water: it puffs up and gets heavy
shot(12, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) {
  var k = at(u, .3, d + 1.2), water = '<rect x="40" y="470" width="560" height="160" fill="#a9cbe0" opacity=".55"/>';
  return paper() + water + BZ.sponge(200, 520 - 40 * (1 - k), 240, k) + draw("M40 470 H600", 1, BLUE, 3);
}, { tr: "out" });
shot([12, 2], fly(WIDE, [400, 470, 1.25], 1.8), function (u, d, t) {
  return paper() + BZ.sponge(60, 470, 200, 0) + BZ.sponge(350, 470, 230, 1) + arrow(275, 420, 335, 420, INK, 4, at(u, 0, .4)) + chipK("Dry", 160, 560, "#6d6a64", 1, 20) + chipK("Puffy + heavy", 465, 560, BLUE, at(u, .1, .3), 20);
});
// 13 · why does it hurt? — the swollen section, a big question mark
shot(13, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + sec({ swell: 1 }) + G("", T("?", 540, 200, 140, ORANGE, 800), at(u, .1, .3)); });
// 14 · the link line, on a hook: the phone, the finger taps «اللينك»
shot(14, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + BZ.phone(320, 390, 1.15, 0); });
shot([14, 2], fly(WIDE, [320, 340, 1.35], 1.8), function (u, d, t) { var p = at(u, 0, .7); return paper() + BZ.phone(320, 390, 1.15, p > 0 ? .25 + .75 * p + (u > .9 && u < 1.3 ? .1 : 0) : 0); });
// 15 · because skin and ligaments hold the breast, and they don't stretch easily
shot(15, fly(WIDE, LIG, 1.8), function (u, d, t) { return paper() + sec({ swell: 1, hi: "lig" }) + lab(262, 172, 360, 110, "Ligaments", OLIVE, at(u, .2, .5)) + lab(452, 300, 540, 240, "Skin", "#a5473b", at(u, .8, .5)); });
shot([15, 2], still(LIG[0], LIG[1], LIG[2]), function (u, d, t) { return paper() + sec({ swell: 1, hi: "lig", press: true }) + lab(262, 172, 360, 110, "Ligaments", OLIVE, 1) + lab(452, 300, 540, 240, "Skin", "#a5473b", 1) + cross(560, 420, .7, at(u, .2, .5)); });
// 16 · when what's inside grows, the nerves are pulled, and you feel any touch
shot(16, fly(WIDE, NRV, 1.8), function (u, d, t) { return paper() + sec({ swell: 1, hi: "nerve" }); });
shot([16, 1], still(NRV[0], NRV[1], NRV[2]), function (u, d, t) { return paper() + sec({ swell: 1, hi: "nerve" }) + chipK("Nerves stretched", 330, 320, ORANGE, at(u, .1, .3), 16); });
shot([16, 2], still(NRV[0], NRV[1], NRV[2]), function (u, d, t) { var k = at(u, .1, .6); return paper() + sec({ swell: 1, hi: "nerve" }) + hand(500 - 40 * k, 470, .7, -70) + G("", T("Ouch!", 470, 380, 40, ORANGE, 800), at(u, .7, .3)); });
// 17 · so the bra gets tight, lying on your belly hurts, even a hug is heavy — three cards in turn
function cards(n, t) {
  var hugSvg = (function () { var Gd = 470, m = { x: 548, s: .6, dir: -1, outfit: "casual", lean: 2, face: { mouth: "smile", eyes: .6 }, head: { tilt: 8 }, arms: [{ to: [70, 52], hand: "relaxed", wrist: -80 }, { to: [66, 60], hand: "relaxed", wrist: -80 }] }, w = { x: 518, s: .51, dir: 1, outfit: WOMUS, lean: 2, face: { mouth: "frown", brows: "worried", eyes: blink(t) * .6 }, head: { tilt: 6 }, arms: [{ to: [92, 104], hand: "relaxed", wrist: 100 }, { to: [88, 110], hand: "relaxed", wrist: 100 }] }; m.y = PERSON.sideHipY(m, Gd); w.y = PERSON.sideHipY(w, Gd); return PERSON.side(m).svg + PERSON.side(w).svg; })();
  function clipCard(id, x, y, w, inner) { return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
  var s = "", k = function (i) { return n[i] || 0; };
  if (k(0)) s += G("", BZ.card(30, 160, 180, '<g transform="translate(120 290)">' + BZ.bra(0, 0, .65 + .02 * Math.sin(t * 3), true) + '</g>', "Tight bra", ORANGE), k(0));
  if (k(1)) s += G("", BZ.card(230, 160, 180, clipCard("cb" + (++CLIPN), 230, 160, 180, '<rect x="230" y="296" width="180" height="44" fill="#d9ccb0" stroke="' + INK + '" stroke-width="2"/>' + PERSON.side({ x: 322, y: 287, s: .34, dir: 1, rot: 90, outfit: WOMUS, breath: lp(t), face: { mouth: "frown", brows: "worried", eyes: 0 } }).svg), "On your belly", ORANGE), k(1));
  if (k(2)) s += G("", BZ.card(430, 160, 180, clipCard("ch" + (++CLIPN), 430, 160, 180, hugSvg), "Hugs", ORANGE), k(2));
  return s;
}
shot(17, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + cards([at(u, 0, .3)], t) + woman({ x: 320, y: 572, s: .78, face: { mouth: "frown", brows: "worried", eyes: blink(t) * .8 }, arms: [{ elbow: [-10, 62], to: [320 - 22 * .78, 572 - 80 * .78], hand: "flat", rot: -62 }, { elbow: [10, 62], to: [320 + 22 * .78, 572 - 80 * .78], hand: "flat", rot: 242 }] }); });
shot([17, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + cards([1, at(u, 0, .3)], t) + woman({ x: 320, y: 572, s: .78, face: { mouth: "frown", brows: "worried", eyes: blink(t) * .8 }, arms: [{ elbow: [-10, 62], to: [320 - 22 * .78, 572 - 80 * .78], hand: "flat", rot: -62 }, { elbow: [10, 62], to: [320 + 22 * .78, 572 - 80 * .78], hand: "flat", rot: 242 }] }); });
shot([17, 2], fly(WIDE, [420, 330, 1.25], 1.8), function (u, d, t) { return paper() + cards([1, 1, at(u, 0, .3)], t) + woman({ x: 320, y: 572, s: .78, face: { mouth: "frown", brows: "worried", eyes: blink(t) * .8 }, arms: [{ elbow: [-10, 62], to: [320 - 22 * .78, 572 - 80 * .78], hand: "flat", rot: -62 }, { elbow: [10, 62], to: [320 + 22 * .78, 572 - 80 * .78], hand: "flat", rot: 242 }] }); });
// 18 · about seven in ten women — ten women light up one by one, seven of them
shot(18, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 10; i++) { var on = i < 7 && u > .2 + i * .18, x = 72 + (i % 5) * 124, y = 300 + Math.floor(i / 5) * 250;
    s += '<g opacity="' + (on ? 1 : .35) + '">' + woman({ x: x, y: y, s: .4, outfit: on ? WOMUS : { base: "womanCasual", colors: { shirt: "#b9b0a0", shirtD: "#9d9484", pants: "#8f8c86", pantsD: "#77746e" } }, face: { mouth: on ? "frown" : "neutral", brows: on ? "worried" : "neutral", eyes: blink(t + i) } }) + '</g>'; }
  return s + chipK("7 in 10", 320, 120, ORANGE, at(u, 1.5, .3), 32);
});
// 19 · when does it go? — the cycle strip again, a question
shot(19, fly(WIDE, CH_P, 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 24 }) + chipK("Progesterone", 470, 160, ORANGE, 1) + G("", T("?", 560, 640, 90, ORANGE, 800), at(u, .1, .3)); });
// 20 · no pregnancy: progesterone falls, the period comes
shot(20, still(CH_P[0], CH_P[1], CH_P[2]), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 24 + 4 * at(u, 0, d + 1.5) }) + chipK("Not pregnant", 270, 160, "#6d6a64", at(u, 0, .3)) + chipK("Progesterone", 470, 160, ORANGE, 1); });
shot([20, 1], fly(CH_P, [470, 400, 1.3], 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 }) + chipK("Not pregnant", 270, 160, "#6d6a64", 1) + chipK("Progesterone", 470, 160, ORANGE, 1) + arrow(530, 300, 560, 440, ORANGE, 5, at(u, .1, .5)); });
shot([20, 2], fly([470, 400, 1.3], WIDE, 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 }) + chipK("Period", 320, 660, "#c9605a", at(u, 0, .3)); });
// 21 · the water drains out, the glands go back to size, the pain goes until next month
shot(21, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + sec({ swell: 1 - at(u, 0, d + 2.5), hi: "gland" }) + arrow(470, 420, 590, 420, BLUE, 5, at(u, .2, .5)) + chipK("Water drains", 500, 130, BLUE, at(u, .1, .3), 18); }, { tr: "fade" });
shot([21, 1], fly(WIDE, GL, 1.8), function (u, d, t) { return paper() + sec({ swell: .3 * (1 - at(u, 0, d)) }) + chipK("Back to size", 500, 130, OLIVE, at(u, .1, .3), 18); });
shot([21, 2], fly(WIDE, [330, 330, 1.2], 1.8), function (u, d, t) { return paper() + woman({ x: 300, y: 430, s: 1.2, face: { mouth: "smile", eyes: blink(t) } }) + check(510, 190, 2.2, at(u, .2, .5)); });
// 22 · many women think this pain is a sign of something bad. No.
shot(22, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + woman({ x: 300, y: 430, s: 1.2, face: { mouth: "frown", brows: "worried", eyes: blink(t) } }) + G("", T("?!", 520, 220, 90, ORANGE, 800), at(u, .2, .3)); });
shot([22, 3], fly(WIDE, [380, 300, 1.2], 1.8), function (u, d, t) { return paper() + woman({ x: 300, y: 430, s: 1.2, face: { mouth: "smile", eyes: blink(t) } }) + chipK("Nope", 520, 200, ORANGE, at(u, 0, .3), 44); });
// 23 · the pain that comes and goes with the period is normal — the cycle with the swelling marked, a tick
shot(23, fly(WIDE, [430, 400, 1.3], 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 }) + '<rect x="' + f(40 + 17 * 20) + '" y="200" width="' + f(10 * 20) + '" height="380" fill="' + ORANGE + '" opacity=".12"/>' + chipK("Comes and goes", 470, 160, OLIVE, at(u, .1, .3), 18) + check(320, 650, .9, at(u, .8, .5)); });
// 24 · but a lump that stays after the period: get it checked
shot(24, fly(WIDE, LUMP, 1.8), function (u, d, t) {
  var b = br({}), p = b.T([200, 230]); return paper() + b.svg + G("", C(p[0], p[1], 14 + 1.5 * lp(t), "#a86a5a", 2.6), at(u, .2, .4)) + lab(p[0], p[1], 440, 180, "Lump", ORANGE, at(u, .5, .5));
});
shot([24, 1], fly(LUMP, WIDE, 1.8), function (u, d, t) { var b = br({}), p = b.T([200, 230]); return paper() + b.svg + C(p[0], p[1], 14 + 1.5 * lp(t), "#a86a5a", 2.6) + lab(p[0], p[1], 440, 180, "Lump", ORANGE, 1) + chipK("After period", 440, 620, "#c9605a", at(u, 0, .3), 18); });
shot([24, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) {
  var b = BZ.breast(40, 160, .9, {}), p = b.T([200, 230]);
  return paper() + b.svg + C(p[0], p[1], 12, "#a86a5a", 2.4) + woman({ x: 500, y: 470, s: .85, outfit: { base: "doctor", hair: "long", fem: true }, face: { mouth: "smile", eyes: blink(t), look: [-.6, 0] }, arms: [{ rel: [-80, -4], hand: "point", straight: true }, {}] });
});
// 25 · bottom line: ovulation, progesterone, glands puffed with water, nerves pulled — numbered on the section
shot(25, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 }) + callout("1", 310, 560, at(u, .3, .3), 20); });
shot([25, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { upto: 28 }) + callout("1", 310, 560, 1, 20) + callout("2", 460, 240, at(u, .4, .3), 20); });
shot([25, 2], fly(WIDE, GL, 1.8), function (u, d, t) { var b = br({ swell: 1, hi: "gland" }); return paper() + b.svg + callout("3", b.lob[0] + 40, b.lob[1] - 40, at(u, .1, .3), 20); });
shot([25, 3], fly(GL, NRV, 1.8), function (u, d, t) { var b = br({ swell: 1, hi: "nerve" }); return paper() + b.svg + callout("3", b.lob[0] + 40, b.lob[1] - 40, 1, 20) + callout("4", 470, 560, at(u, .1, .3), 20); });
// 26 · the oddest: it can be the first sign of pregnancy — progesterone doesn't fall, the breast stays full
shot(26, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + sec({ swell: 1 }) + G("", T("?", 540, 200, 140, ORANGE, 800), at(u, .1, .3)); });
shot([26, 2], fly(WIDE, [430, 300, 1.25], 1.8), function (u, d, t) {
  var test = '<g transform="rotate(-12)"><rect x="-26" y="-70" width="52" height="150" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-14" y="-40" width="28" height="44" rx="4" fill="#efe6d2" stroke="' + INK + '" stroke-width="1.6"/><path d="M-6 -34 V-2" stroke="#c9605a" stroke-width="4"/>' + G("", '<path d="M6 -34 V-2" stroke="#c9605a" stroke-width="4"/>', at(u, .6, .6)) + '</g>';
  return paper() + sec({ swell: 1 }) + iconBox(520, 170, 170, test, at(u, 0, .3)) + chipK("Pregnant", 520, 300, ORANGE, at(u, .8, .3), 20);
});
shot([26, 3], fly(WIDE, CH_P, 1.8), function (u, d, t) { return paper() + BZ.cycle(40, 200, 560, 380, { preg: true, only: "p", upto: 14 + 14 * at(u, 0, d + 1) }) + chipK("Progesterone", 470, 160, ORANGE, 1) + chipK("Stays high", 470, 640, ORANGE, at(u, .6, .3), 20); });
shot([26, 4], fly(WIDE, GL, 1.8), function (u, d, t) { return paper() + sec({ swell: 1, hi: "gland" }) + chipK("Breasts stay full", 440, 130, BLUE, at(u, .1, .3), 18); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she presses her chest, wincing. line 1: the bra, tight. line 2: the bra is crossed out — it's not the bra
  var s = PERSON.front({ x: 190, y: 330, s: 1.05, outfit: WOMUS, breath: lp(t), face: { mouth: "frown", brows: "worried", eyes: blink(t) * .8 },
    arms: [{ elbow: [-10, 62], to: [190 - 22 * 1.05, 330 - 80 * 1.05], hand: "flat", rot: -62 }, { elbow: [10, 62], to: [190 + 22 * 1.05, 330 - 80 * 1.05], hand: "flat", rot: 242 }] }).svg;
  for (var q = 0; q < 2; q++) { var ph = ((t * .75 + q * .5) % 1); s += G('', '<circle cx="190" cy="' + f(330 - 88 * 1.05) + '" r="' + f(30 + 70 * ph) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 - 3 * ph) + '"/>', (1 - ph) * .8); }
  if (li >= 1) s += G("", '<g transform="translate(450 210)">' + BZ.bra(0, 0, .85, true) + '</g>' + BZ.chip(450, 320, "Too tight", ORANGE, 24), ease((t - LN[1].start) / .3));
  if (li >= 2) s += cross(450, 190, 1.4, ease((t - LN[2].start - .2) / .5));
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(-6 10) scale(.36)">' + BZ.breast(40, 40, 1, { swell: .5 + .5 * lp(t), hi: "gland" }).svg + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 -16) scale(.5)">' + BZ.breast(60, 60, 1, { swell: 1, hi: "gland" }).svg + '</g>' +
    callout("1", 120, 60, ease(u / .3)) + callout("2", 200, 120, ease(u / .3 - .5)) + callout("3", 260, 160, ease(u / .3 - 1)) + callout("4", 330, 210, ease(u / .3 - 1.5));
};
