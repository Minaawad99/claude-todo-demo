// ── «البشرة اللي بتعجّز أبطأ» — shots. Drawings in draw.js (MA.*), the two women from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several chunks, then flies (eased, 1.8 s) onto the
// part being talked about and later back out. The life is inside the drawing: rays fall, blood runs, springs breathe, blinks.
var MID = [320, 393, 1];
var DARK = { x: 330, w: 232 }, FAIR = { x: 24, w: 232 }, BY = 330;          // two blocks side by side (RTL: "you" on the right)
var ONE = { x: 100, w: 420 };                                                  // one block in the middle
function blk(x, w, o) { return MA.skinBlock(x, BY, w, o || {}).svg; }
function two(od, of) { return blk(FAIR.x, FAIR.w, Object.assign({ type: "fair" }, of || {})) + blk(DARK.x, DARK.w, Object.assign({ type: "dark" }, od || {})); }
function cap2(k) { return G("", T("بشرة بيضا", FAIR.x + FAIR.w / 2, 740, 24, INK, 800) + T("بشرة سمرا", DARK.x + DARK.w / 2, 740, 24, INK, 800), k); }
function clip(inner) { var id = "cp" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="0" y="0" width="640" height="786"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// the two women side by side (bust), the fair friend on the left, "you" on the right
function pair(od, of, s) { s = s || 3.3; return MA.woman("fair", 175, 360, s, of || {}).svg + MA.woman("dark", 470, 360, s, od || {}).svg; }
function face(type, o, s, cy) { return MA.woman(type, 320, cy || 340, s || 6.2, o || {}).svg; }
function ageTag(x, y, k) { return numBox("45", x, y, k, 26); }
function blurred(inner, k) { return inner + (k > 0 ? G("", '<filter id="maBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '"/><g filter="url(#maBlur)">' + inner + '</g><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '" opacity=".35"/>', k) : ""); }
function bioHand(u, tap) {   // a sleeve from the bottom edge and a pointing hand; tap presses the finger onto the link
  var wy = 560 + 240 * (1 - ease(clamp(u / .5))) + 26 * tap, wx = 352;
  return '<path d="M' + (wx - 46) + ' 900 L' + (wx - 26) + ' ' + f(wy + 16) + ' L' + (wx + 26) + ' ' + f(wy + 22) + ' L' + (wx + 46) + ' 900 Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.4"/>' +
    PERSON.hand([wx, wy], -1.62, "point", 1, 3.0, Object.assign({}, PERSON.colors, MA.FACE.dark));
}
function pill(k) { return G("", '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900), k); }
function donut(cx, cy, r, k, t) {   // 80 % of the signs of age: the sun's slice fills orange, the years stay grey
  var a = 2 * Math.PI * .8 * ease(k), x = cx + r * Math.sin(a), y = cy - r * Math.cos(a), big = a > Math.PI ? 1 : 0;
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#d8d0c2" stroke="' + INK + '" stroke-width="3"/>' + (k > 0 ? '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' : "") +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .52) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' + N(Math.round(80 * ease(k)) + "%", cx, cy + 16, 46, ORANGE);
}

// ── hook card art (lines 0–1): the two friends, both 45; the fair friend's fine lines come in, "you" stay smooth
SCENE.intro = function (svg, t, li) {
  var l0 = LN[0], a = li >= 1 ? 1 : clamp((t - l0.start - 1.2) / 1.6);
  var s = '<rect x="0" y="0" width="608" height="660" fill="' + PAPER + '"/>' + '<g transform="translate(-16 40) scale(.98)">' + clip(pair({ face: { mouth: li >= 1 ? "smile" : "neutral" } }, { age: a * .7, face: { mouth: "neutral" } }, 3.2)) + '</g>';
  s += ageTag(160, 600, clamp((t - .4) / .3)) + ageTag(456, 600, clamp((t - .6) / .3));
  if (li >= 1) s += G("", T("؟", 304, 200, 120, ORANGE, 800), clamp((t - LN[1].start) / .3));
  return s;
};
// bumper: the sun over a strip of skin
SCENE.bumper = function (u, t) { return MA.sun(90, 70, 26, 1) + '<rect x="0" y="130" width="180" height="70" fill="#a8674e"/>' + '<rect x="0" y="130" width="180" height="14" fill="#8a5240"/>' + MA.rays(50, 130, 100, 132, 1, 3, 1); };

// 3 · the rule: about 80 % of the signs of age on your face come from the sun, not the years
var FC = [320, 330, 1.7];
shot(3, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .55 }, 5.2, 360)) + tag("قاعدة", 320, 90, at(u, .2, .3), 28, OLIVE); });
shot([3, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .55 }, 5.2, 360)) + MA.sun(110, 120, 40, at(u, 0, .5)) + G("", MA.rays(160, 260, 140, 300, at(u, .2, 1), 3, 0), 1); });
shot([3, 3], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, at(u, .1, 1.6), t) + G("", T("علامات السن", 320, 600, 30, INK, 800), at(u, 0, .3)); });
shot([3, 5], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, 1, t) + MA.sun(560, 160, 34, at(u, 0, .4)) + label(460, 250, 540, 220, "الشمس", ORANGE, at(u, .1, .4), 26) + T("علامات السن", 320, 600, 30, INK, 800); });
shot([3, 6], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, 1, t) + MA.sun(560, 160, 34, 1) + label(460, 250, 540, 220, "الشمس", ORANGE, 1, 26) + label(210, 230, 110, 140, "السنين", MUTE, at(u, 0, .4), 26) + T("علامات السن", 320, 600, 30, INK, 800); });
// 4 · what does the sun do to your face? — her face in the sun, a circle on the cheek, the camera flies into it
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .3 }, 5.2, 360)) + MA.sun(110, 110, 40, 1) + MA.rays(170, 250, 120, 330, 1, 3, 0) + T("؟", 540, 200, 110, ORANGE, 800); });
shot([4, 1], fly(MID, [370, 400, 2.6], 1.4), function (u, d, t) { return paper() + clip(face("fair", { age: .3 }, 5.2, 360)) + '<circle cx="372" cy="402" r="34" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 6"/>'; });
// 5 · under the skin, a layer called the dermis, full of collagen, like mattress springs
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), blk(ONE.x, ONE.w, { type: "fair", nofront: true })) + label(160, 344, 60, 250, "الجلد", INK, at(u, .2, .5), 24); }, { tr: "in" });
shot([5, 1], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", nofront: true }) + sweep(ONE.x, 360, ONE.w, 210, at(u, 0, .7), "down", '<rect x="' + ONE.x + '" y="360" width="' + ONE.w + '" height="210" fill="' + OLIVE + '" opacity=".25"/>') + label(170, 450, 130, 640, "الأدمة", OLIVE, at(u, .3, .5), 26); });
shot([5, 2], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair" }) + label(170, 450, 130, 640, "الأدمة", OLIVE, 1, 26) + label(200, 395, 90, 200, "كولاجين", OLIVE, at(u, .2, .5), 24); });
shot([5, 3], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair" }) + label(200, 395, 90, 200, "كولاجين", OLIVE, 1, 24) + iconBox(510, 140, 150, MA.mattress(.7), at(u, 0, .3)); });
// 6 · the UV rays reach down there… and cut the springs one by one
function cuts6(u) { var c = []; for (var i = 0; i < 9; i++) c.push(at(u, .3 + i * .35, .35) * (i % 3 === 1 ? 0 : 1)); return c; }
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", uv: at(u, 0, 1.2), uvN: 5, pass: 1 }) + MA.sun(90, 80, 34, 1) + tag("UV", 540, 110, at(u, .2, .3), 26, ORANGE); });
shot([6, 2], fly(MID, [300, 440, 1.5], 1.8), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", uv: 1, uvN: 5, cut: cuts6(u) }) + MA.sun(90, 80, 34, 1); });
// 7 · then why does dark skin take it better? — the two blocks side by side
shot(7, still(320, 393, 1), function (u, d, t) { return paper() + two({}, {}) + cap2(at(u, .1, .3)) + MA.sun(320, 90, 34, 1) + G("", T("؟", 470, 200, 90, ORANGE, 800), at(u, .4, .3)); });
// 8 · because it has more melanin… a pigment that drinks the rays before they reach the collagen
var DE = [470, 330, 2.1];
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + two({}, {}) + cap2(1) + MA.sun(320, 90, 34, 1); });
shot([8, 1], fly(MID, DE, 1.8), function (u, d, t) { return paper() + two({ melGlow: at(u, .6, .8) }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + label(440, 352, 500, 262, "الميلانين", ORANGE, at(u, 1.2, .5), 15); });
shot([8, 2], still(DE[0], DE[1], DE[2]), function (u, d, t) { return paper() + two({ melGlow: 1, uv: at(u, 0, .9), uvN: 4 }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + label(440, 352, 500, 262, "الميلانين", ORANGE, 1, 15); });
shot([8, 3], fly(DE, MID, 1.8), function (u, d, t) { return paper() + two({ melGlow: 1, uv: 1, uvN: 4 }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + G("", check(465, 470, 1.1, at(u, 1, .5), OLIVE), 1); });
// 9 · like a heavy curtain on the window… instead of a sheer one
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + MA.windowPair(t, at(u, .1, .8), 0) + G("", T("ستارة تقيلة", 470, 640, 28, INK, 800), at(u, .4, .3)); });
shot([9, 2], still(320, 393, 1), function (u, d, t) { return paper() + MA.windowPair(t, 1, at(u, 0, .8)) + T("ستارة تقيلة", 470, 640, 28, INK, 800) + G("", T("ستارة شفافة", 170, 640, 28, INK, 800), at(u, .3, .3)); });
// 10 · fair skin lets through about three times these rays
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + two({ melGlow: 1, uv: 1, uvN: 2 }, { uv: at(u, 0, 1.2), uvN: 6, pass: 1 }) + cap2(1) + MA.sun(320, 90, 34, 1); });
function bars(u) { var k1 = at(u, 0, .8), k2 = at(u, .3, .8), h1 = 300 * .24 / .24, h2 = 300 * .074 / .24;
  return '<path d="M120 620 H520" stroke="' + INK + '" stroke-width="3"/>' + R(170, 620 - h1 * k1, 110, h1 * k1, ORANGE, 2.4) + R(360, 620 - h2 * k2, 110, h2 * k2, "#a8674e", 2.4) +
    T("بيضا", 225, 660, 24, INK, 800) + T("سمرا", 415, 660, 24, INK, 800) + numBox("×3", 320, 230, at(u, .9, .3), 44, true); }
shot([10, 2], still(320, 393, 1), function (u, d, t) { return paper() + bars(u) + T("الأشعة اللي بتعدّي", 320, 140, 28, INK, 800); });
// 11 · and what else? — the dark block alone
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark" }) + T("؟", 320, 160, 110, ORANGE, 800); });
// 12 · the dermis of dark skin is often thicker… the cheeks have more fat, like a well-plumped pillow
shot(12, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1); return paper() + two({ thick: 1 + .25 * k }, {}) + cap2(1) + measure(316, 362, 316, 362 + 210 * (1 + .25 * k), at(u, .5, .6)) + measure(12, 362, 12, 572, at(u, .5, .6)); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1); return paper() + two({ thick: 1.25, fat: 1 + .35 * k }, {}) + cap2(1) + label(420, 650, 300, 712, "دهون أكتر", OLIVE, at(u, .3, .5), 24); });
shot([12, 4], still(320, 393, 1), function (u, d, t) { return paper() + two({ thick: 1.25, fat: 1.35 }, {}) + cap2(1) + iconBox(510, 140, 150, MA.pillow(.75, u > .4), at(u, 0, .3)); });
// 13 · so the fine lines come years later — the two friends again
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" } }, { age: .4 + .4 * at(u, .2, 1.2) })) + ageTag(175, 700, 1) + ageTag(470, 700, 1); }, { tr: "fade" });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" } }, { age: .8 })) + ageTag(175, 700, 1) + ageTag(470, 700, 1) + tag("+ سنين", 470, 120, at(u, 0, .3), 28, OLIVE); });
// 14 · but wait… this melanin has a whole other face — "you", half in shadow
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "neutral", brows: "raised" } }, 5.2, 360)); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "o", brows: "raised", eyes: 1.2 } }, 5.2, 360))  + G("", T("؟", 520, 200, 120, ORANGE, 800), at(u, .3, .3)); });
// 15 · the bio line: the drawing blurs, a phone comes up and a hand taps the link; 16 · back, the blur goes
function bioBG() { return paper() + clip(face("dark", { face: { mouth: "o", brows: "raised", eyes: 1.2 } }, 5.2, 360)); }
shot(15, still(320, 393, 1), function (u, d, t) { var b = at(u, 0, .5), ph = ease(clamp((u - .15) / .6)); return blurred(bioBG(), b) + G("translate(0 " + f(500 * (1 - ph)) + ")", MA.phone(320, 380, 1.4, { tap: 0 })) + pill(at(u, .6, .3)); });
shot([15, 2], still(320, 393, 1), function (u, d, t) { var tap = at(u, .35, .3); return blurred(bioBG(), 1) + MA.phone(320, 380, 1.4, { tap: tap }) + bioHand(u, tap) + pill(1); });
shot(16, still(320, 393, 1), function (u, d, t) { var b = 1 - at(u, 0, .6), go = at(u, 0, .5); return blurred(bioBG(), b) + G("translate(0 " + f(700 * go) + ")", MA.phone(320, 380, 1.4, { tap: 1 }) + bioHand(9, 1)); });
// 17 · any sun, heat or pimple… leaves a dark spot, and melasma
function trig(u) { return G("", MA.sun(90, 120, 30, 1), at(u, 0, .3)); }
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", {}, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), at(u, 0, .3)); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", {}, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), 1) + iconBox(100, 250, 120, MA.flame(0, 4, .9), at(u, 0, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { pimple: at(u, 0, .4) }, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), 1) + iconBox(100, 250, 120, MA.flame(0, 4, .9), 1); });
var CHK = [250, 400, 2.0];
shot([17, 3], fly(MID, CHK, 1.8), function (u, d, t) { var k = at(u, .2, 1.2); return paper() + clip(face("dark", { pimple: 1 - k, spot: k }, 5.2, 360)); });
shot([17, 4], fly(CHK, MID, 1.8), function (u, d, t) { return paper() + clip(face("dark", { spot: 1, mel: at(u, .2, 1.4) }, 5.2, 360)) + label(410, 400, 560, 560, "كلف", "#7a4a2e", at(u, 1.2, .5), 30); });
// 18 · fair skin wrinkles faster… but its marks fade faster
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .3 + .6 * at(u, .2, 1.4) }, 5.2, 360)); }, { tr: "fade" });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .9, red: 1 - at(u, .3, 1.6) }, 5.2, 360)) + tag("بتروح أسرع", 320, 90, at(u, 0, .3), 26, OLIVE); });
// 19 · no skin is better… each ages in her own way — the two friends, both smiling
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" }, mel: .6 }, { face: { mouth: "smile" }, age: .8 })); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" }, mel: .6 }, { face: { mouth: "smile" }, age: .8 })) + G("", '<path d="M120 690 H520" stroke="' + INK + '" stroke-width="3"/>' + T("=", 320, 160, 90, OLIVE, 800), at(u, 0, .4)); });
// 20 · many think dark skin needs no sunscreen… no — even on a cloudy day up to 80 % of the rays pass
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "smile" } }, 4.6, 380)) + MA.tube(530, 520, .9) + G("", T("مش محتاجة؟", 160, 130, 30, INK, 800), at(u, .2, .3)); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "smile" } }, 4.6, 380)) + MA.tube(530, 520, .9) + T("مش محتاجة؟", 160, 130, 30, INK, 800) + cross(160, 120, 2.6, at(u, 0, .2)) + G("", T("لأ", 160, 260, 70, ORANGE, 800), at(u, .05, .2)); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(400, 120, 44, 1) + MA.cloud(320, 230, 1.6 * at(u, 0, .5) + .01) + MA.rays(200, 440, 290, 560, at(u, .5, 1), 5, 0) + '<rect x="80" y="570" width="480" height="40" fill="#a8674e" stroke="' + INK + '" stroke-width="2.4"/>'; });
shot([20, 5], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(400, 120, 44, 1) + MA.cloud(320, 230, 1.6) + MA.rays(200, 440, 290, 560, 1, 5, 0) + '<rect x="80" y="570" width="480" height="40" fill="#a8674e" stroke="' + INK + '" stroke-width="2.4"/>' + numBox(Math.round(80 * at(u, 0, .9)) + "%", 320, 690, at(u, 0, .2), 40, true); });
// 21 · what to do? sunscreen SPF 30 every morning… a vitamin C serum under it
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, at(u, 0, .4)) + T("الصبح", 500, 220, 28, INK, 800) + G("", T("؟", 200, 250, 110, ORANGE, 800), at(u, 0, .3)); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, 1) + T("الصبح", 500, 220, 28, INK, 800) + G("", MA.tube(190, 470, 1.4), at(u, 0, .4)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, 1) + T("الصبح", 500, 220, 28, INK, 800) + MA.tube(190, 470, 1.4) + G("", MA.dropper(430, 470, 1.4, "C", "#d9973a"), at(u, 0, .4)) + G("", T("1", 430, 640, 34, OLIVE, 800) + T("2", 190, 640, 34, OLIVE, 800), at(u, .6, .3)); });
// 22 · retinol at night two or three times a week, after you ask the dermatologist (a woman doctor)… keep your face away from steam and heat
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + MA.moon(500, 120, 40) + T("بالليل", 500, 220, 28, INK, 800) + G("", MA.dropper(240, 450, 1.4, "A", "#8a6a9a"), at(u, 0, .4)) + G("", T("ريتينول", 240, 640, 28, INK, 800), at(u, .2, .3)); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + MA.moon(500, 120, 40) + MA.dropper(240, 450, 1.1, "A", "#8a6a9a") + MA.calendarWeek(320, 680, 1.8 * at(u, 0, .4) + .01, u > .6 ? [1, 3, 5] : []); });
var DOC = { base: "doctor", tie: false, hair: "long", fem: true, colors: { shirt: "#cfe0ee", shirtD: "#a6bfd3", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(MA.woman("dark", 320, 330, 4.2, { outfit: DOC, face: { mouth: "smile" } }).svg) + G("", tag("دكتورة جلدية", 320, 90, 1, 26, OLIVE), at(u, .2, .3)); });
shot([22, 4], still(320, 393, 1), function (u, d, t) { return paper() + MA.steamPot(320, 470, 1.8) + G("translate(500 200)", MA.flame(0, 0, 1.2), 1) + cross(320, 380, 3, at(u, .5, .5)); });
// 23 · the recap: the sun ages, melanin blocks, the thicker dermis delays the lines… but the price: spots come easier
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, at(u, 0, .3), 20); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, at(u, 0, .3), 20); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, 1, 20) + callout("3", 560, 480, at(u, .3, .3), 20); });
shot([23, 5], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1, spot: at(u, .2, .8), spotX: .55 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, 1, 20) + callout("3", 560, 480, 1, 20) + callout("4", 380, 290, at(u, .6, .3), 20); });
// 24 · the odd fact: from your twenties on, your skin loses about 1 % of its collagen every year
function colGraph(k) {
  var x0 = 110, y0 = 600, W = 440, H = 330, d = "", n = 40; for (var i = 0; i <= n * clamp(k); i++) { var a = 20 + 40 * i / n, v = a < 20 ? 1 : 1 - (a - 20) * .01; d += (i ? " L" : "M") + f(x0 + W * i / n) + " " + f(y0 - H * v); }
  var s = '<path d="M' + x0 + ' ' + (y0 - H - 20) + ' V' + y0 + ' H' + (x0 + W + 10) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>' + (d ? '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>' : "");
  [20, 30, 40, 50, 60].forEach(function (a, i) { s += N(String(a), x0 + W * i / 4, y0 + 36, 22, INK); });
  s += N("100%", x0 - 12, y0 - H + 8, 18, MUTE, "end");
  return s + T("السن", x0 + W / 2, y0 + 80, 24, INK, 800) + T("الكولاجين", x0 - 10, y0 - H - 34, 24, OLIVE, 800, "end");
}
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + colGraph(0) + T("؟", 320, 330, 120, ORANGE, 800); });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return paper() + colGraph(.5 * at(u, 0, 1.6)); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return paper() + colGraph(.5 + .5 * at(u, 0, 2.4)) + numBox("−1%", 440, 200, at(u, 0, .3), 40, true) + G("", T("كل سنة", 440, 270, 26, INK, 800), at(u, .2, .3)); });
// summary card art
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 -45) scale(.62)">' + MA.skinBlock(60, 200, 360, { type: "dark", thick: 1.1, uv: 1, uvN: 3, melGlow: 1 }).svg + '</g>' + MA.sun(110, 60, 26, 1) +
    callout("1", 200, 60, ease(u / .3)) + callout("2", 450, 92, ease(u / .3 - .5)) + callout("3", 450, 175, ease(u / .3 - 1)) + callout("4", 450, 240, ease(u / .3 - 1.5));
};
