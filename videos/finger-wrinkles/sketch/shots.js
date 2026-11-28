// ── «ليه صوابعنا بتكرمش في المية؟» — shots. Drawings in draw.js (WR.*), people and hands from the shared person kit.
// Camera: the «طب إزاي؟» move (the user's rule): the frame holds dead still on one drawing for several lines, then flies
// (eased, ~1.8 s) in onto the part being talked about and later back out. The life between moves is in the drawing:
// blood runs, the nerve fires, water climbs the ducts, wrinkles grow, the balloon string sways, the tyre turns.
var HX = 320, HY = 640, HS = 7;                                       // the big hand
var W = [320, 470, 1.0];                                              // the whole hand in view
var CX = 30, CY = 330, CS = 1.9, CUT = [315, 360, 1.0];               // the fingertip cut
var PORE = [345, 440, 2.0], NERV = [250, 380, 1.7], PAD = [330, 420, 1.8];
var YEL = "#f2c94c";
function sway(t) { return 4.5 * Math.sin(t * 1.7); }                 // the hand breathes a little
function H(o, t, x, y, s) { if (o.drops == null && o.arm !== 0) o = Object.assign({ drops: 1 }, o); return WR.hand((x || HX) + sway(t), (y || HY), s || HS, o); }
function cut(o) { return WR.tip(CX, CY, CS, o); }
function cp(x, y) { return WR.tipPt(CX, CY, CS, x, y); }               // a point of the cut, in panel units
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function drop(x, y, r, col) { return '<path d="M' + f(x) + ' ' + f(y - r * 1.6) + ' Q' + f(x + r) + ' ' + f(y - r * .2) + ' ' + f(x + r) + ' ' + f(y + r * .3) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x - r) + ' ' + f(y + r * .3) + ' Q' + f(x - r) + ' ' + f(y - r * .2) + ' ' + f(x) + ' ' + f(y - r * 1.6) + ' Z" fill="' + (col || "#7fa4bd") + '" stroke="' + INK + '" stroke-width="2"/>'; }
function clock(k, t) { var a = t * 1.2; return '<circle r="44" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><path d="M0 0 L0 -32" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + f(a * 57.3) + ')"/><path d="M0 0 L20 0" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>'; }
function raisin(t) { var s = '<ellipse rx="40" ry="30" fill="#5b3a3f" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 6; i++) s += '<path d="M' + (-30 + i * 11) + ' -22 q' + (6 - i) + ' 20 ' + (i - 3) + ' 44" stroke="#2f1d21" stroke-width="2" fill="none"/>'; return s + T("زبيب", 0, 58, 18, INK, 800); }
function doctor(x, y, s, face, armR) {
  return PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: "doctor", breath: .5 + .5 * Math.sin(window.__t * 1.6),
    arms: [{ rel: [-14, 70], hand: "relaxed" }, armR || { rel: [18, 70], hand: "relaxed" }],
    face: Object.assign({ eyes: Math.sin(window.__t * 2.3) > .96 ? .05 : 1 }, face || {}), head: { tilt: 3 * Math.sin(window.__t * .9), turn: .3 } }).svg;
}
function water(x, y, w, h, t) {   // a basin of water from the side, its surface lapping
  var d = "M" + f(x) + " " + f(y); for (var s = 0; s <= w; s += 10) d += " L" + f(x + s) + " " + f(y + Math.sin(s / 30 + t * 2.4) * 5); d += " L" + f(x + w) + " " + f(y + h) + " L" + f(x) + " " + f(y + h) + " Z";
  return '<path d="' + d + '" fill="#b9cfdc" opacity=".85" stroke="' + BLUE + '" stroke-width="2"/>';
}

// ── 4 · «طب مش الجلد شرب مية وكرمش؟» — the smooth hand, a sponge drinking water in the corner ──
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: .15 * at(u, 0, d) }, t) + G("", T("؟", 520, 260, 130, ORANGE, 800), at(u, .2, .3)); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, d + .8), dy = ((t * 1.4) % 1);
  return paper() + H({ wr: .2 }, t) + T("؟", 520, 260, 130, ORANGE, 800) +
    iconBox(140, 170, 190, WR.sponge(0, 10, 120, 70, k) + drop(0, -60 + dy * 40, 9) + T("إسفنجة", 0, 80, 18, INK, 800), at(u, 0, .3));
});
// ── 5 · that is what people thought — until the 1930s ──
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: .2 }, t) + iconBox(140, 170, 190, WR.sponge(0, 10, 120, 70, 1) + T("إسفنجة", 0, 80, 18, INK, 800), 1) + cross(140, 170, 1.2, at(u, d - .9, .5)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + dim(.6, H({ wr: .2 }, t)) + tag("1935", 320, 330, at(u, 0, .3), 60, ORANGE) + T("التلاتينات", 320, 420, 34, INK, 800);
});
// ── 6 · doctors noticed: the finger whose nerve is cut doesn't wrinkle at all ──
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(150, 620, 1.2, { brows: "raised", look: [.8, -.2] }, { to: [300, 360], hand: "point", straight: true }) + appear(at(u, .2, .5), H({ wr: 1, cut: 2 }, t, 440, 660, 5.2));
});
shot([6, 1], fly([320, 393, 1], [455, 470, 1.6], 1.8), function (u, d, t) {
  return paper() + doctor(150, 620, 1.2, { brows: "raised", look: [.8, -.2] }, { to: [300, 360], hand: "point", straight: true }) + H({ wr: 1, cut: 2, nerves: at(u, .6, .8) }, t, 440, 660, 5.2);
});
shot([6, 2], still(455, 470, 1.6), function (u, d, t) {
  var p = WR.tipAt(440 + sway(t), 660, 5.2, 2, .55);
  return paper() + H({ wr: 1, cut: 2, nerves: 1 }, t, 440, 660, 5.2) + label(p[0], p[1] + 60, 560, 560, "العصب مقطوع", OLIVE, at(u, .1, .5), 22);
});
shot([6, 3], still(455, 470, 1.6), function (u, d, t) {
  var p = WR.tipAt(440 + sway(t), 660, 5.2, 2, .85);
  return paper() + H({ wr: 1, cut: 2, nerves: 1 }, t, 440, 660, 5.2) + label(p[0], p[1], 560, 300, "ناعم", BLUE, at(u, .1, .5), 26) +
    '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(26 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>';
});
// ── 7 · same water, same skin, not one wrinkle: the hand in a basin ──
shot(7, fly([455, 470, 1.6], [320, 393, 1], 1.8), function (u, d, t) {
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, at(u, .4, .3));
});
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, 1) + chip("نفس الجلد", 470, 150, "#b77a5c", at(u, 0, .3));
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  var p = WR.tipAt(320 + sway(t), 700, 5.6, 2, .85);
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, 1) + chip("نفس الجلد", 470, 150, "#b77a5c", 1) +
    '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(28 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>' + G("", T("ولا كرمشة", p[0] + 120, p[1] - 70, 26, ORANGE, 800), at(u, .2, .3));
});
// ── 8 · so what wrinkles your fingers isn't the water… it's your nerves ──
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + G("", drop(140, 220, 30), at(u, .2, .3)); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + drop(140, 220, 30) + cross(140, 210, 1.3, at(u, .1, .5)); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + H({ wr: 1, nerves: at(u, 0, .8) }, t) + drop(140, 220, 30) + cross(140, 210, 1.3, 1) + chip("الأعصاب", 500, 230, OLIVE, at(u, .3, .3)) + check(500, 160, 1, at(u, .6, .4), OLIVE);
});
// ── 9 · how? after a few minutes in warm water, water gets into the sweat pores of the fingertips (the cut) ──
shot(9, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + appear(at(u, 0, .7), cut({})) + G("", T("؟", 560, 140, 110, ORANGE, 800), at(u, .2, .3)); });
shot([9, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({}) + iconBox(520, 130, 140, clock(1, t), at(u, 0, .3)); });
shot([9, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  return paper() + cut({ wet: at(u, 0, .6) }) + iconBox(520, 130, 140, clock(1, t), 1) + G("", wave(60, 620, 580, 620, t, ORANGE, 5, 30, 1, 2.5) + T("مية سخنة", 320, 680, 26, BLUE, 800), at(u, .2, .4));
});
shot([9, 3], fly(CUT, PORE, 1.8), function (u, d, t) { return paper() + cut({ wet: 1, water: .3 * at(u, .4, d) }); });
shot([9, 4], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) {
  var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: .3 + .4 * at(u, 0, d) }) + label(p[0], p[1] - 2, p[0] - 40, p[1] + 60, "مسام العرق", BLUE, at(u, .1, .5), 16);
});
shot([9, 5], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) {
  var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: .7 + .3 * at(u, 0, d) }) + label(p[0], p[1] - 2, p[0] - 40, p[1] + 60, "مسام العرق", BLUE, 1, 16);
});
// ── 10 · the nerves feel it and send one order to the vessels: shut ──
shot(10, fly(PORE, NERV, 1.8), function (u, d, t) { var p = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: at(u, .5, .6) }) + label(p[0], p[1], p[0] - 20, p[1] - 110, "العصب", OLIVE, at(u, 1.2, .5), 20); });
shot([10, 1], still(NERV[0], NERV[1], NERV[2]), function (u, d, t) { var p = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + label(p[0], p[1], p[0] - 20, p[1] - 110, "العصب", OLIVE, 1, 20); });
shot([10, 2], fly(NERV, CUT, 1.8), function (u, d, t) { var p = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + label(p[0], p[1], 230, 130, "الأوعية الدموية", ORANGE, at(u, .8, .5), 30); });
shot([10, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .1 * at(u, .3, d) }) + label(p[0], p[1], 230, 130, "الأوعية الدموية", ORANGE, 1, 30) + tag("اقفلي!", 500, 130, at(u, 0, .3), 34, ORANGE);
});
// ── 11 · the small vessels narrow and the fingertip shrinks a little inside ──
shot(11, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sig: .6, sq: .1 + .35 * at(u, 0, d) }) + tag("اقفلي!", 500, 130, 1, 34, ORANGE); });
shot([11, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(160, 8); return paper() + cut({ wet: 1, water: 1, sig: .6, sq: .45 + .15 * at(u, 0, d) }) + label(p[0], p[1], 470, 130, "بتضيق", ORANGE, at(u, .1, .5), 34);
});
shot([11, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sig: .4, sq: .6 + .25 * at(u, 0, d) }) + label(cp(160, 8)[0], cp(160, 8)[1], 470, 130, "بتضيق", ORANGE, 1, 34); });
shot([11, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var s = paper() + cut({ wet: 1, water: 1, sig: .4, sq: .85 + .15 * at(u, 0, d) }), k = at(u, .1, .5);
  [110, 165, 215].forEach(function (x) { var p = cp(x, 60); s += arrow(p[0], p[1] + 40, p[0], p[1] - 5, ORANGE, 4, k); });
  return s + G("", T("بيخس", 320, 640, 34, ORANGE, 800), k);
});
// ── 12 · the skin on top is tied to what's under it, so it folds: the wrinkles ──
shot(12, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sq: 1, septa: at(u, 0, .9) }); });
shot([12, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(WR.ANCH[1], 30); return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(p[0], p[1], 470, 130, "مربوط", OLIVE, at(u, .1, .5), 34);
});
shot([12, 2], fly(CUT, PAD, 1.8), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(cp(WR.ANCH[1], 30)[0], cp(WR.ANCH[1], 30)[1], 470, 130, "مربوط", OLIVE, 1, 34); });
shot([12, 3], still(PAD[0], PAD[1], PAD[2]), function (u, d, t) {
  var p = cp(WR.ANCH[1], WR.padY(WR.ANCH[1], 1)); return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(p[0], p[1] + 2, p[0] - 60, p[1] + 70, "الكرمشة", ORANGE, at(u, .1, .5), 20);
});
// ── 13 · like a balloon letting out a little air: its skin creases ──
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + WR.balloon(320, 330, 150, 0, t) + G("", wave(320, 560, 440, 640, t, GREY, 6, 20, 1, 3), at(u, .3, .3)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d); return paper() + WR.balloon(320, 330, 150, k, t) + wave(320, 560, 440, 640, t, GREY, 6, 20, 1 - k * .5, 3); });
shot([13, 2], still(320, 393, 1), function (u, d, t) { return paper() + WR.balloon(320, 330, 150, 1, t) + label(380, 300, 520, 180, "بيكرمش", ORANGE, at(u, .1, .5), 38); });
// ── 14 · why would your body do that on purpose? the answer is in a car tyre ──
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + G("", T("؟", 520, 260, 130, ORANGE, 800), at(u, .2, .3)); });
shot([14, 2], still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), WR.tyre(320, 420, 170, t, { spin: .9 })); });
// ── 15 · the bio line (the tyre keeps turning; the yellow pill on top) ──
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: .9 }); });
hud(15, 16, function (u, t) { var k = ease(clamp((u - .2) / .4)); return G('translate(320 ' + f(110 - (1 - k) * 10) + ')', '<rect x="-150" y="-30" width="300" height="60" rx="30" fill="' + YEL + '" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 0, 10, 28, "#1a1a1a", 900), k); });
// ── 16 · back to the tyre: on a wet road ──
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: 1.2, spray: 1 }); });
// ── 17 · the tyre has channels that push the water out, so it grips the wet road ──
shot(17, fly([320, 393, 1], [320, 560, 1.6], 1.8), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: 1.2, spray: 1 }); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, at(u, .2, .6)) + chip("قنوات", 320, 700, BLUE, at(u, 0, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, 1) + chip("قنوات", 320, 700, BLUE, 1) + check(560, 110, 1, at(u, .2, .4)); });
shot([17, 3], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, 1) + chip("بيمسك في الأرض", 320, 700, ORANGE, at(u, 0, .3)) + check(560, 110, 1, 1); });
// ── 18 · the wrinkles do the same: channels drain the water, the finger grips better ──
shot(18, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, sq: 1 }) + iconBox(320, 640, 170, '<g transform="scale(.3) translate(-140 -260)">' + WR.tread(0, 0, 280, 520, t, 1) + '</g>', at(u, 0, .3)) + G('', T('زي الكاوتش', 320, 760, 24, INK, 800), at(u, .2, .3)); });
shot([18, 2], fly(CUT, PAD, 1.8), function (u, d, t) {
  var s = paper() + cut({ wet: 1, sq: 1 }); WR.ANCH.forEach(function (x, i) { var p = cp(x, WR.padY(x, 1) + 6), du = ((t * .8 + i * .3) % 1); s += '<circle cx="' + f(p[0] + (du - .5) * 18) + '" cy="' + f(p[1] + du * 8) + '" r="4" fill="' + BLUE + '" opacity="' + f(at(u, .6, .5)) + '"/>'; }); return s;
});
shot([18, 3], still(PAD[0], PAD[1], PAD[2]), function (u, d, t) {
  var s = paper() + cut({ wet: 1, sq: 1 }); WR.ANCH.forEach(function (x, i) { var p = cp(x, WR.padY(x, 1) + 6), du = ((t * .8 + i * .3) % 1); s += '<circle cx="' + f(p[0] + (du - .5) * 18) + '" cy="' + f(p[1] + du * 8) + '" r="4" fill="' + BLUE + '"/>'; });
  return s + chip("بيمسك أحسن", 330, 330, ORANGE, at(u, .2, .3), 16);
});
// ── 19 · a 2013 test: wrinkled fingers moved wet marbles faster; with dry marbles, no difference ──
function marbles(u, t, wet, k) {
  var s = WR.bowl(170, 470, 200, wet) + WR.bowl(470, 470, 200, false), n = 5, done = Math.floor(k * n);
  for (var i = 0; i < n; i++) { var p = i < done ? 1 : i === done ? (k * n - done) : 0, x = lerp(150 + (i % 3) * 20, 450 + (i % 3) * 20, p), y = 500 + (i > 2 ? -16 : 0) - Math.sin(p * Math.PI) * 160; s += WR.marble(x, y, 13, i); }
  return s;
}
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 0) + tag("2013", 320, 170, at(u, 0, .3), 44, ORANGE); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 0) + tag("2013", 320, 170, 1, 44, ORANGE) + G("", '<g transform="translate(470 330) scale(.45) translate(-320 -640)">' + H({ wr: 1, arm: 0 }, t) + '</g>' + chip("مكرمشة", 560, 260, ORANGE, 1, 16), at(u, .1, .3)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .3); return paper() + marbles(u, t, true, k) + numBox(count(10, k, 0) + "s", 320, 690, 1, 30) + chip("أسرع", 320, 170, ORANGE, at(u, d - .7, .3)); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .3); return paper() + marbles(u, t, false, k) + chip("ناشف", 170, 330, "#8f8576", at(u, 0, .3), 26); });
shot([19, 4], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, false, 1) + chip("ناشف", 170, 330, "#8f8576", 1, 26) + T("=", 320, 300, 120, INK, 800) + G("", T("مفيش فرق", 320, 690, 32, INK, 800), at(u, .2, .3)); });
// ── 20 · but a later test didn't find that difference; scientists still disagree ──
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 1) + tag("2014", 320, 170, at(u, 0, .3), 44, INK); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 1) + tag("2014", 320, 170, 1, 44, INK) + chip("أسرع", 320, 300, ORANGE, 1) + cross(320, 300, 1.1, at(u, .2, .5)); });
shot([20, 2], still(320, 393, 1), function (u, d, t) {
  var a = 8 * Math.sin(t * 1.4), s = paper() + '<g transform="translate(320 470)"><path d="M-14 160 L14 160 L4 0 L-4 0 Z" fill="' + INK + '"/><g transform="rotate(' + f(a) + ')">' + R(-200, -6, 400, 12, INK, 0) +
    '<path d="M-190 0 L-230 90 L-150 90 Z M190 0 L150 90 L230 90 Z" fill="none" stroke="' + INK + '" stroke-width="2"/><g transform="translate(-190 ' + f(100 - a * 0) + ') rotate(' + f(-a) + ')">' + chip("بيساعد", 0, 0, OLIVE, 1, 18) + '</g><g transform="translate(190 100) rotate(' + f(-a) + ')">' + chip("مش بيساعد", 0, 0, "#8f8576", 1, 18) + '</g></g></g>';
  return s + G("", T("العلماء لسه مختلفين", 320, 230, 32, INK, 800), at(u, .1, .3));
});
// ── 21 · what backs the idea: wrinkles come only on the fingers and toes — the parts you grip with ──
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + H({ wr: 1 }, t, 200, 650, 5) + G("", WR.foot(480, 520, 1.25, 1), at(u, .5, .4)); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + H({ wr: 1 }, t, 200, 650, 5) + WR.foot(480, 520, 1.25, 1) + chip("إيديك", 200, 150, OLIVE, at(u, 0, .3)) + chip("رجليك", 480, 150, OLIVE, at(u, .4, .3)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + H({ wr: 1 }, t, 200, 650, 5) + WR.foot(480, 520, 1.25, 1) + chip("إيديك", 200, 150, OLIVE, 1) + chip("رجليك", 480, 150, OLIVE, 1) + G("", T("الأماكن اللي بتمسك بيها", 320, 750, 28, ORANGE, 800), at(u, .2, .3));
});
// ── 22 · doctors still dip the patient's hand in water to see if the nerves work ──
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(520, 640, 1.1, { brows: "neutral", mouth: "neutral", look: [-.8, .3] }) + H({ wr: .3 + .6 * at(u, .5, d), arm: 60, sleeve: "#a9c3dc" }, t, 185, 640, 4.2) + water(40, 520, 290, 260, t) + R(30, 500, 310, 290, "none", 3);
});
shot([22, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(520, 640, 1.1, { brows: "raised", mouth: "smile", look: [-.8, .3] }) + H({ wr: .9, nerves: at(u, 0, .6), arm: 60, sleeve: "#a9c3dc" }, t, 185, 640, 4.2) + water(40, 520, 290, 260, t) + R(30, 500, 310, 290, "none", 3) + chip("الأعصاب شغالة", 330, 130, OLIVE, at(u, .3, .3)) + check(560, 210, 1, at(u, .8, .4), OLIVE);
});
// ── 23 · many think the wrinkles are skin damage. No. ──
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + chip("ضرر في الجلد", 320, 160, "#8f8576", at(u, .4, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + chip("ضرر في الجلد", 320, 160, "#8f8576", 1) + cross(320, 160, 1.4, at(u, 0, .4)); });
// ── 24 · the body does it on purpose, and it goes away once you dry off ──
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 - .9 * at(u, 1.2, d) }, t) + chip("بقصد", 520, 200, OLIVE, at(u, .1, .3)) + iconBox(130, 180, 150, clock(1, t), at(u, 1, .3)); });
// ── 25 · bottom line: water in the pores, nerves feel it, vessels narrow, skin wrinkles ──
shot(25, fly(W, CUT, 1.8), function (u, d, t) { return paper() + cut({ wet: 1 }); });
shot([25, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: at(u, 0, 1) }) + callout("1", p[0] + 20, p[1] + 50, at(u, 0, .3), 18); });
shot([25, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, at(u, 0, .3), 18); });
shot([25, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36), r = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .5 * at(u, 0, d) }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, 1, 18) + callout("3", r[0], 150, at(u, 0, .3), 18); });
shot([25, 4], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36), r = cp(120, 10), w = cp(WR.ANCH[2], 80); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .5 + .5 * at(u, 0, 1) }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, 1, 18) + callout("3", r[0], 150, 1, 18) + callout("4", w[0] + 30, w[1] + 40, at(u, .4, .3), 18); });
// ── 26 · the oddest: they wrinkle in exactly the same pattern every time, like a fingerprint ──
function padIcon(x, y, k, lbl, t) { return inset(x, y, 115, WR.hand(3 * Math.sin(t * 1.6 + x), 300 + 3 * Math.cos(t * 1.3), 7.5, { wr: 1, same: 3, arm: 0 }), k) + G('', T(lbl, x, y + 150, 24, INK, 800), k); }
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, at(u, .1, .3), "مرة 1", t) + padIcon(460, 330, at(u, .9, .3), "مرة 2", t); });
shot([26, 1], still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, 1, "مرة 1", t) + padIcon(460, 330, 1, "مرة 2", t) + T("=", 320, 350, 90, ORANGE, 800) + G("", T("نفس الشكل بالظبط", 320, 560, 32, ORANGE, 800), at(u, .2, .3)); });
shot([26, 2], still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, 1, "مرة 1", t) + padIcon(460, 330, 1, "مرة 2", t) + T("=", 320, 350, 90, ORANGE, 800) + iconBox(320, 640, 160, WR.print(0, -6, 52 + 2 * Math.sin(t * 2)) + T("بصمة", 0, 72, 18, INK, 800), at(u, .1, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a man in the bath looks at his hand. line 1: the inset: his fingertips wrinkled like a raisin. line 2: his arm is smooth
  // he lies back along the tub (side view, reclined), head on the left end; only head, shoulder and the raised arm show above the water
  var id = "tb" + (++CLIPN), br = .5 + .5 * Math.sin(t * 1.5);
  var p = PERSON.side({ x: 250, y: 578, s: 1.25, rot: -40, dir: 1, breath: br, outfit: { top: "tshirt", feet: "socks", colors: { shirt: "#e0a98a", shirtD: "#c07f62" } }, legs: [{ hip: 45, knee: 4 }, { hip: 42, knee: 8 }],
    arms: [{ sh: 108 + 3 * Math.sin(t * 1.2), el: -24, hand: "open" }, { sh: 25, el: 10, hand: "relaxed" }],
    face: { mouth: li >= 1 ? "o" : "neutral", eyes: Math.sin(t * 2.3) > .96 ? .05 : li >= 1 ? 1.25 : 1, brows: li >= 1 ? "raised" : "neutral" }, head: { tilt: 0 } });
  var steam = ''; for (var q = 0; q < 4; q++) { var su = (t * .35 + q / 4) % 1, sx = 200 + q * 90 + 10 * Math.sin(t + q); steam += G('', '<path d="M' + f(sx) + ' ' + f(450 - su * 140) + ' q12 -18 0 -36 t0 -36" stroke="#9aa3a6" stroke-width="4" fill="none" stroke-linecap="round"/>', .7 * Math.sin(su * Math.PI)); }
  var s = steam + WR.tubBack(300, 470, 560) + '<clipPath id="' + id + '"><rect x="-100" y="-100" width="800" height="568"/></clipPath><g clip-path="url(#' + id + ')">' + p.svg + '</g>' + WR.foam(300, 470, 560, t) + WR.tubFront(300, 470, 560, 150, t);
  if (li >= 1) s += inset(480, 130, 110, WR.hand(10, 250, 6.5, { wr: 1, pale: .6, arm: 0 }), ease((t - LN[1].start) / .3)) + G('', '<circle cx="480" cy="130" r="110" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', ease((t - LN[1].start) / .3)) +
    iconBox(140, 110, 140, raisin(t), ease((t - LN[1].start - .9) / .3));
  if (li >= 2) s += label(194, 388, 90, 300, "ناعم", BLUE, ease((t - LN[2].start) / .5), 30);
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 330)">' + WR.hand(0, 0, 6, { wr: .5 + .5 * Math.sin(t * 2), arm: 0 }) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(-10 -40) scale(.95)">' + WR.tip(30, 160, 1.85, { wet: 1, water: 1, sig: 1, sq: 1, septa: 1 }) + '</g>' +
    callout("1", 300, 270, ease(u / .3)) + callout("2", 120, 120, ease(u / .3 - .5)) + callout("3", 230, 70, ease(u / .3 - 1)) + callout("4", 420, 270, ease(u / .3 - 1.5));
};
