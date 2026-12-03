// ── «ليه بشرتك بتتغير كل أسبوع؟» — shots. Drawings in draw.js (CY.*, Rough.js line), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (eased, ~1.8 s) in onto
// the part being talked about and later back out. The life is in the drawing: oil creeps, water drops breathe, sparkles,
// the plant droops, the marker turns.
var Z = CY, C = Z.C;
var WHOLE = [330, 470, 1.0], PORE = [320, 330, 1.9], GLAND = [255, 410, 1.9], FACE = [320, 330, 1.0], CHIN = [320, 400, 1.7];
var SX = 60, SY = 330, SW = 480;   // the skin block
function sk(o) { return Z.skin(SX, SY, SW, o); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.9) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function face(o) { return Z.portrait(320, 300, Object.assign({ s: 7 }, o)).svg; }
function wk(i) { return Z.WK[i].col; }
// the week now playing, from the line (for the corner wheel)
function weekAt(t) { var L = 0; for (var i = 0; i < LN.length; i++) if (LN[i].start <= t) L = i; return L < 9 ? 0 : L < 12 ? 1 : L < 15 ? 2 : 3; }
var DAY = [3, 10, 18, 25];
// the graph sits in the middle of the panel
var GX = 80, GY = 560, GW = 500, GH = 330;
function graph(o) { return Z.graph(GX, GY, GW, GH, o); }
function gpt(fn, d) { return [GX + GW * (d - 1) / 27, GY - GH * fn(d)]; }
function legend(show) { var s = ""; if (show.e) s += chip("إستروجين", 170, 150, C.est, show.e, 18); if (show.p) s += chip("بروجسترون", 340, 150, C.pro, show.p, 18); if (show.a) s += chip("ذكورية", 500, 150, C.andr, show.a, 18); return s; }
function egg(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', Z.rough.ell(0, 0, 34, 34, { fill: "#f6e7b8", sw: 2, seed: 300 }) + Z.rough.ell(0, 0, 14, 14, { fill: "#e0b24a", sw: 1.4, seed: 301 })); }

// ══ 4 · the rule: 28 days, 4 weeks, each week has a hormone in charge ══
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), Z.wheel(320, 400, 210, -1, {})) + T("قاعدة", 320, 110, 34, ORANGE, 800); });
shot([4, 3], still(320, 393, 1), function (u, d, t) {   // 28 days: the marker runs round once
  var day = 1 + 27 * at(u, 0, Math.min(d, 2.2)); return paper() + Z.wheel(320, 400, 210, -1, { day: day }) + bigNum(String(Math.round(day)), "يوم", 320, 140, 1, ORANGE, 52);
});
shot([4, 4], still(320, 393, 1), function (u, d, t) {   // 4 weeks: the quarters take their colours one by one
  var k = [0, 1, 2, 3].map(function (i) { return at(u, i * .25, .3); });
  return paper() + Z.wheel(320, 400, 210, k[3] > .5 ? null : k[2] > .5 ? 2 : k[1] > .5 ? 1 : 0, { day: 28 }) + T("4 أسابيع", 320, 140, 40, ORANGE, 800);
});
shot([4, 5], still(320, 393, 1), function (u, d, t) {   // each week has a hormone: the curves draw across the 4 weeks
  return paper() + graph({ upto: 1 + 27 * at(u, .1, d + .6), show: { e: 1, p: 1 } }) + legend({ e: at(u, .2, .3), p: at(u, .5, .3) });
});
// ══ 5 · «طب الأسبوع الأول، أيام الدورة نفسها؟» ══
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + Z.wheel(320, 400, 210, 0, { day: 1 + 2 * at(u, 0, 1), k: [at(u, .1, .4), 0, 0, 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800);
});
// ══ 6 · hormones all low → the skin is dry, dull and more sensitive ══
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + graph({ show: { e: 1, p: 1 }, hi: [1, 7.5] }) + legend({ e: 1, p: 1 }) + arrow(150, 380, 150, 470, ORANGE, 4, at(u, .3, .5)) + chip("واطية", 150, 350, ORANGE, at(u, .5, .3));
});
shot([6, 1], fly(WHOLE, [330, 360, 1.35], 1.8), function (u, d, t) { return paper() + sk({ dry: at(u, 0, 1.2), coll: .35, gland: .8 }) + label(140, 334, 120, 200, "ناشف", ORANGE, at(u, .8, .5), 18); });
shot([6, 2], still(320, 330, 1), function (u, d, t) { return paper() + face({ dull: at(u, 0, .8), face: { mouth: "neutral" } }) + chip("باهت", 320, 690, "#8c8273", at(u, .2, .3)); });
shot([6, 3], still(320, 330, 1), function (u, d, t) {
  var red = .45 + .2 * Math.sin(t * 3);
  return paper() + face({ dull: 1, face: { mouth: "frown", brows: "worried" } }) + '<ellipse cx="250" cy="330" rx="40" ry="26" fill="' + C.red + '" opacity="' + f(red * at(u, 0, .6)) + '"/><ellipse cx="390" cy="330" rx="40" ry="26" fill="' + C.red + '" opacity="' + f(red * at(u, 0, .6)) + '"/>' +
    chip("حساس", 320, 690, C.red, at(u, .2, .3));
});
// ══ 7 · like a plant you forgot to water ══
shot(7, still(320, 393, 1), function (u, d, t) {
  var w = at(u, .2, d + .5); return paper() + Z.plant(320, 640, 1.9, w + .03 * Math.sin(t * 2)) + iconBox(110, 130, 150, G("translate(0 6) scale(.7)", Z.rough.path("M-30 30 Q-36 -10 0 -40 Q36 -10 30 30 Z", { fill: "#f4e7c9", sw: 2, seed: 310 }) + cross(0, -2, .55, 1)), at(u, .4, .3));
});
// ══ 8 · so this week: a gentle cleanser, a heavy moisturiser, no exfoliating ══
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + Z.plant(320, 640, 1.9, 1) + T("الأسبوع 1", 320, 120, 30, wk(0), 800); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, BLUE, "هادي"), pop(at(u, 0, .4))) + chip("غسول", 200, 650, BLUE, at(u, .2, .3)); });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return paper() + Z.pumpBottle(200, 600, 1.7, BLUE, "هادي") + chip("غسول", 200, 650, BLUE, 1) + G("", Z.jar(450, 600, 1.6, "#e8d9b8", "تقيل"), pop(at(u, 0, .4))) + chip("مرطب", 450, 650, OLIVE, at(u, .2, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, BLUE, "هادي") + Z.jar(450, 600, 1.6, "#e8d9b8", "تقيل"), .35) + Z.scrub(320, 420, 1.5) + cross(320, 330, 1.4, at(u, .2, .5)); });
// ══ 9 · «طب الأسبوع التاني؟» estrogen goes up ══
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 1, { day: 8 + 2 * at(u, 0, 1), k: [0, at(u, .1, .4), 0, 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800); });
shot([9, 1], still(320, 393, 1), function (u, d, t) {
  var up = 7 + 6.5 * at(u, 0, d); return paper() + graph({ upto: up, show: { e: 1 }, hi: [8, 14.5] }) + legend({ e: 1 }) + G("", arrow(gpt(Z.est, 9)[0] - 30, gpt(Z.est, 9)[1] + 20, gpt(Z.est, 12)[0] - 30, gpt(Z.est, 12.4)[1], ORANGE, 4, 1), at(u, .6, .4));
});
// ══ 10 · estrogen makes the skin hold water and build more collagen… your face at its best ══
shot(10, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ coll: .4 }) + chip("إستروجين", 160, 180, C.est, at(u, .1, .3)); });
shot([10, 1], still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ water: at(u, 0, 1), coll: .4 }) + label(470, 470, 520, 230, "مية", BLUE, at(u, .6, .5), 18); });
shot([10, 2], fly(WHOLE, [400, 430, 1.6], 1.8), function (u, d, t) { return paper() + sk({ water: 1, coll: .4 + .6 * at(u, 0, 1.4) }) + label(420, 420, 470, 300, "كولاجين", OLIVE, at(u, 1, .5), 16); });
shot([10, 3], still(320, 330, 1), function (u, d, t) { return paper() + face({ glow: at(u, 0, .8), face: { mouth: "smile" } }); });
shot([10, 4], still(320, 330, 1), function (u, d, t) { return paper() + face({ glow: 1, face: { mouth: "grin" } }) + chip("أحسن حالاته", 320, 690, ORANGE, at(u, .1, .3)); });
// ══ 11 · the best week to exfoliate, and for occasions and photos ══
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + face({ glow: 1, face: { mouth: "smile" } }) + G("", Z.scrub(540, 720, 1.1), pop(at(u, .1, .4))) + check(540, 560, .9, at(u, .5, .5)); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { var fl = Math.max(0, 1 - ((t * .9) % 1) * 3); return paper() + face({ glow: 1, face: { mouth: "grin" } }) + Z.camera(120, 150, 1.1, fl) + '<rect x="-100" y="-100" width="900" height="1000" fill="#fff8e6" opacity="' + f(fl * .25) + '"/>'; });
// ══ 12 · «طب الأسبوع التالت؟» after ovulation, a hormone called progesterone goes up ══
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 2, { day: 15 + 2 * at(u, 0, 1), k: [0, 0, at(u, .1, .4), 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800); });
shot([12, 1], still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 2, { day: 15, labels: true }) + egg(110, 120, at(u, .1, .4)) + G("", T("التبويض", 110, 180, 26, INK, 800), at(u, .2, .3)); });
shot([12, 2], still(320, 393, 1), function (u, d, t) {
  var up = 14 + 8 * at(u, 0, d + 1); return paper() + graph({ upto: up, show: { p: 1, e: .25 }, hi: [15, 22] }) + legend({ p: 1 }) + egg(gpt(Z.pro, 14)[0], GY - GH - 10, 1);
});
// ══ 13 · oil glands work harder, the skin puffs a little, presses on the pores and they look wider ══
shot(13, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { var g = 1 + .35 * at(u, .2, 1.2); return paper() + sk({ gland: g, glandHi: at(u, 0, .4) }) + label(200, 470, 120, 250, "غدد الدهون", OLIVE, at(u, .3, .5), 24); });
shot([13, 1], fly(WHOLE, GLAND, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .2 + .5 * at(u, 0, d + .5) }); });
shot([13, 2], fly(GLAND, PORE, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .7 + .3 * at(u, 0, d), swell: at(u, .6, 1) }); });
shot([13, 3], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: 1, swell: 1 + .04 * Math.sin(t * 3) }) + label(338, 327, 420, 250, "المسام", ORANGE, at(u, .1, .5), 13); });
shot([13, 4], fly(PORE, [320, 330, 1], 1.8), function (u, d, t) { return paper() + face({ oily: at(u, .3, 1), face: { mouth: "neutral", brows: "raised" } }); });
// ══ 14 · this week: a cleanser with salicylic acid, and a lighter cream ══
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, "#4f8a7a", "BHA"), pop(at(u, 0, .4))) + chip("ساليسيليك", 200, 650, "#4f8a7a", at(u, .3, .3)) + T("الأسبوع 3", 320, 120, 30, wk(2), 800); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + Z.pumpBottle(200, 600, 1.7, "#4f8a7a", "BHA") + chip("ساليسيليك", 200, 650, "#4f8a7a", 1) + G("", Z.tube(450, 600, 1.5, "#9ab0c0", "جل"), pop(at(u, 0, .4))) + chip("أخف", 450, 650, BLUE, at(u, .3, .3)); });
// ══ 15 · but week four… is the one that makes all the trouble ══
shot(15, still(320, 393, 1), function (u, d, t) { var p = .5 + .5 * Math.sin(t * 5); return paper() + Z.wheel(320, 400, 210, 3, { day: 22 + 2 * at(u, 0, 1), k: [0, 0, 0, at(u, .1, .4)], labels: true }) + '<circle cx="320" cy="400" r="' + f(236 + 8 * p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(.3 + .5 * p) + '"/>' + T("!", 560, 170, 130, ORANGE, 800); });
// ══ 16 · the bio line: the drawing blurs behind, a hand taps the link ══
function bioScene(u, d, t) {
  var tap = (t * .8) % 1, press = tap < .2 ? Math.sin(tap / .2 * Math.PI) : 0;
  var phone = Z.rough.rect(190, 170, 260, 470, { fill: "#2f2a28", sw: 2.4, seed: 320 }) + '<rect x="204" y="200" width="232" height="410" rx="10" fill="#fbf8f1"/>' +
    '<circle cx="320" cy="260" r="34" fill="#d8cfbd" stroke="' + INK + '" stroke-width="2"/>' + T("إيه الحكاية؟", 320, 330, 22, INK, 800) +
    G("translate(320 400) scale(" + f(1 - .06 * press) + ")", '<rect x="-96" y="-26" width="192" height="52" rx="26" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 8, 20, INK, 800));
  var hand = PERSON.hand([430 + 4 * press, 560 - 30 * press], -Math.PI / 2 - .5, "point", 1, 2.6, PERSON.colors);
  return '<filter id="bioBlur"><feGaussianBlur stdDeviation="9"/></filter><g filter="url(#bioBlur)" opacity=".55">' + paper() + Z.wheel(320, 400, 210, 3, { labels: true }) + '</g>' +
    G("", phone, pop(at(u, 0, .4))) + G("", hand, at(u, .3, .3)) + (press > .3 ? '<circle cx="380" cy="400" r="' + f(30 + 30 * tap * 5) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - tap * 4) + '"/>' : "");
}
shot(16, still(320, 393, 1), bioScene);
// ══ 17 · back to week four ══
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 3, { day: 23 + 2 * at(u, 0, 1), k: [0, 0, 0, 1], labels: true }); });
// ══ 18 · right before the period, estrogen and progesterone fall together ══
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + graph({ show: { e: 1, p: 1 }, hi: [22, 28] }) + legend({ e: 1, p: 1 }); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .6), dot = function (fn, col) { var dd = 22 + 6 * at(u, .1, d), p = gpt(fn, dd); return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="9" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; };
  return paper() + graph({ show: { e: 1, p: 1 }, hi: [22, 28] }) + legend({ e: 1, p: 1 }) + dot(Z.est, C.est) + dot(Z.pro, C.pro) + arrow(530, 300, 530, 470, ORANGE, 5, k);
});
// ══ 19 · so the male hormones, which every woman has a little of, end up on top ══
function bars(e, p, a, k) {   // the share each hormone has in the skin's balance, as three bars
  var B = function (x, h, col, lab) { return Z.rough.rect(x - 44, 600 - h, 88, h, { fill: col, sw: 2, seed: 330 + x, fs: "hachure", gap: 5 }) + Z.rough.rect(x - 44, 600 - h, 88, h, { sw: 2.2, seed: 340 + x }) + T(lab, x, 640, 22, INK, 800); };
  return Z.rough.line(80, 600, 560, 600, { sw: 2.4, seed: 350 }) + B(170, 40 + 300 * e, C.est, "إستروجين") + B(320, 40 + 300 * p, C.pro, "بروجسترون") + B(470, 40 + 300 * a, C.andr, "ذكورية");
}
shot(19, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + bars(lerp(.8, .15, k), lerp(.85, .1, k), .45, 1); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + bars(.15, .1, .45, 1) + chip("عند كل ست", 470, 200, ORANGE, at(u, .1, .3)); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { var p = .5 + .5 * Math.sin(t * 4); return paper() + bars(.15, .1, .45, 1) + '<rect x="420" y="' + f(250 - 6 * p) + '" width="100" height="' + f(330) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7" rx="8"/>' + T("الأعلى", 470, 220, 30, ORANGE, 800); });
// ══ 20 · more oil, the pore clogs, pimples come out, mostly on the chin and jaw ══
shot(20, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .3 + .7 * at(u, 0, d + .3) }) + chip("ذكورية", 160, 180, C.andr, at(u, .1, .3)); });
shot([20, 1], fly(WHOLE, PORE, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: 1, plug: at(u, .6, 1) }) + label(320, 345, 430, 240, "انسداد", INK, at(u, 1.4, .4), 14); });
shot([20, 2], fly(PORE, [320, 380, 1.4], 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .8, plug: 1, inflame: at(u, .2, 1.4) }) + label(380, 300, 470, 200, "حباية", C.red, at(u, 1.2, .4), 16); });
shot([20, 3], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: at(u, 0, 1.2), zones: at(u, .8, .5), face: { mouth: "frown", brows: "worried" } }); });
// ══ 21 · benzoyl peroxide on the spot only, or a pimple patch ══
shot(21, still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, face: { mouth: "neutral", brows: "worried" } }); });
shot([21, 1], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) {
  var k = at(u, 0, .8); return paper() + face({ spots: 1, face: { mouth: "neutral" } }) + Z.tube(lerp(560, 360, k), lerp(560, 500, k), .9, "#c9d8e0", "BP", lerp(0, -140, k)) + chip("بنزويل بيروكسايد", 320, 640, BLUE, at(u, .2, .3), 18);
});
shot([21, 2], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, face: { mouth: "neutral" } }) + Z.tube(360, 500, .9, "#c9d8e0", "BP", -140) + '<circle cx="320" cy="460" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + chip("على الحباية بس", 320, 640, ORANGE, at(u, .1, .3), 18); });
shot([21, 3], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, patches: at(u, .1, 1), face: { mouth: "smile" } }) + chip("لزقة حبوب", 320, 640, BLUE, at(u, .3, .3), 18); });
// ══ 22 · many women think the fix is to change the whole routine every week. No. ══
function pile(t, k) {   // bottles keep swapping in and out (the routine changing every week)
  var s = "", sw = Math.floor(t * 1.5);
  for (var i = 0; i < 6; i++) { var x = 110 + i * 84, kind = (i + sw) % 4, col = ["#b8546c", "#d19a3c", "#4f8a7a", "#7a5a8c"][(i + sw * 3) % 4], y = 600 - (i % 2) * 20;
    s += G("", kind === 0 ? Z.pumpBottle(x, y, .8, col) : kind === 1 ? Z.dropper(x, y, 1, col) : kind === 2 ? Z.tube(x, y, .8, col) : Z.jar(x, y, .6, col), pop(clamp(k * 6 - i))); }
  return s;
}
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + Z.portrait(320, 200, { s: 3.6, face: { mouth: "smile" } }).svg + pile(t, at(u, 0, 1)); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + pile(t, 1) + Z.wheel(320, 250, 120, Math.floor(t * 1.5) % 4, { labels: false }); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", pile(t, 1) + Z.wheel(320, 250, 120, 2, {}), .5) + cross(320, 420, 2.2, at(u, 0, .5)) + T("لأ", 320, 740, 60, ORANGE, 800); });
// ══ 23 · keep the basics the same every day: cleanser, moisturiser, sunscreen… and add one thing by the week ══
function basics(k) { return G("", Z.pumpBottle(150, 560, 1.3, BLUE, "غسول"), pop(k[0])) + G("", Z.jar(320, 560, 1.2, "#e8d9b8", "مرطب"), pop(k[1])) + G("", Z.tube(490, 560, 1.3, ORANGE, "SPF"), pop(k[2])); }
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + basics([at(u, .1, .4), at(u, .1, .4), at(u, .1, .4)]) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + basics([1, 1, 0]) + check(150, 650, .7, at(u, 0, .4), OLIVE) + check(320, 650, .7, at(u, .4, .4), OLIVE) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + basics([1, 1, at(u, 0, .4)]) + check(150, 650, .7, 1, OLIVE) + check(320, 650, .7, 1, OLIVE) + check(490, 650, .7, at(u, .3, .4), OLIVE) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  var w = Math.floor(t * .9) % 4; return paper() + G("", basics([1, 1, 1]), .55) + Z.wheel(320, 250, 110, w, {}) + chip("+1", 470, 160, ORANGE, at(u, .1, .3), 30);
});
// ══ 24 · if it comes back hard every month without fail, go to a dermatologist (a woman doctor): there are hormonal options ══
shot(24, still(320, 393, 1), function (u, d, t) {
  var s = ""; for (var m = 0; m < 3; m++) s += G("", Z.rough.rect(90 + m * 160, 150, 120, 110, { fill: "#fbf8f1", sw: 2, seed: 360 + m }) + Z.rough.rect(90 + m * 160, 150, 120, 28, { fill: ORANGE, sw: 2, seed: 370 + m }) +
    T(["شهر 1", "شهر 2", "شهر 3"][m], 150 + m * 160, 230, 22, INK, 800) + '<circle cx="' + (176 + m * 160) + '" cy="236" r="9" fill="' + C.red + '"/>', pop(at(u, m * .3, .3)));
  return paper() + s + Z.portrait(320, 520, { s: 4.4, spots: 1, face: { mouth: "frown", brows: "worried" } }).svg;
});
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var br = .5 + .5 * Math.sin(t * 1.5), wave = Math.sin(t * 3) * .2;
  var doc = PERSON.front({ x: 320, y: 500, s: 2.5, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, legs: "stand", breath: br, face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .98 ? .05 : 1 },
    }).svg;
  return paper() + G("", doc, at(u, 0, .4)) + chip("دكتورة جلدية", 320, 745, OLIVE, at(u, .2, .3));
});
shot([24, 3], still(320, 393, 1), function (u, d, t) {
  var br = .5 + .5 * Math.sin(t * 1.5);
  var doc = PERSON.front({ x: 200, y: 500, s: 2.5, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, legs: "stand", breath: br, face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .98 ? .05 : 1 },
    arms: [null, { to: [335, 385], bend: 1, hand: "point" }] }).svg;
  return paper() + doc + chip("دكتورة جلدية", 200, 745, OLIVE, 1) + G("", Z.graph(380, 420, 200, 140, { show: { e: 1, p: 1 } }), at(u, .1, .4)) + chip("حلول هرمونية", 480, 480, BLUE, at(u, .4, .3), 17);
});
// ══ 25 · bottom line: dry week, glowing week, oily week, pimple week ══
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, -1, { labels: true }) + T("من الآخر", 320, 120, 34, ORANGE, 800); });
[1, 2, 3, 4].forEach(function (c, i) {
  shot([25, c], still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, i, { labels: true, k: [0, 1, 2, 3].map(function (j) { return j === i ? at(u, 0, .4) : 0; }), day: DAY[i] }) + T("من الآخر", 320, 120, 34, ORANGE, 800); });
});
// ══ 26 · the oddest: the same progesterone raises body temperature up to half a degree after ovulation ══
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + graph({ show: { p: 1 }, hi: [15, 28] }) + legend({ p: 1 }); });
shot([26, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .6); return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .45 + .2 * k + .01 * Math.sin(t * 4)); });
shot([26, 2], still(320, 393, 1), function (u, d, t) { return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .65 + .01 * Math.sin(t * 4)) + bigNum("+0.5", "درجة", 490, 330, at(u, 0, .4), ORANGE, 58); });
shot([26, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .65 + .01 * Math.sin(t * 4)) + bigNum("+0.5", "درجة", 490, 330, 1, ORANGE, 58) + egg(170, 300, at(u, 0, .4)) + T("بعد التبويض", 170, 370, 22, INK, 800); });

// ── the corner wheel: which week we are in, held over the week sections (not when the wheel is the main drawing) ──
[[6, 9], [10, 12], [13, 15], [18, 24]].forEach(function (r) { hud(r[0], r[1], function (u, t) { var w = weekAt(t); return '<g transform="translate(560 84)">' + Z.wheel(0, 0, 56, w, { day: DAY[w] }) + '</g>'; }); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the mirror, her face glowing. line 1: two weeks later, pimples on the chin and jaw. line 2: not chance, not the new cream
  var s = "", k1 = li >= 1 ? ease((t - LN[1].start) / .5) : 0;
  if (li === 0) s += Z.mirror(304, 330, 400, 560) + Z.mirrorClip(304, 330, 400, 560, Z.portrait(304, 300, { s: 6, glow: ease(t / 1.2), face: { mouth: "smile" } }).svg);
  else s += Z.mirror(304, 330, 400, 560) + Z.mirrorClip(304, 330, 400, 560, Z.portrait(304, 300, { s: 6, spots: li >= 1 ? clamp((t - LN[1].start - 1.2) / 1.6) : 0, zones: clamp((t - LN[1].start - 2.4) / .5) * (li === 1 ? 1 : 0), face: { mouth: "frown", brows: "worried" } }).svg) +
    G("", Z.rough.rect(450, 40, 130, 110, { fill: "#fbf8f1", sw: 2, seed: 390 }) + Z.rough.rect(450, 40, 130, 30, { fill: ORANGE, sw: 2, seed: 391 }) + T("أسبوعين", 515, 122, 24, INK, 800), k1 * (li === 1 ? 1 : .0));
  if (li >= 2) { var k2 = ease((t - LN[2].start) / .3); s += G("", Z.jar(510, 640, 1, "#e8d9b8", "جديد") + cross(510, 590, .9, ease((t - LN[2].start - .8) / .4)), k2) + T("؟", 90, 160, 110, ORANGE, 800); }
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 100)">' + Z.wheel(0, 0, 66, Math.floor(t * 2) % 4, { day: (t * 14) % 28 + 1 }) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 140)">' + Z.wheel(0, 0, 118, null, { labels: true }) + '</g>' + G("translate(300 0) scale(.55)", Z.graph(20, 440, 500, 340, { show: { e: 1, p: 1 } }), ease(u / .5));
};
