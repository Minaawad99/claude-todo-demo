// ── «ليه بنستنى ست شهور قبل الأكل؟» — shots. Drawings in draw.js (BF.*): the sitting baby traced from a real photo, the
// mouth-and-throat cut, the belly cut; the pregnant cut-away comes from «الولادة» (BR.pregCut, ../../birth/sketch/draw.js).
// Camera: the «طب إزاي؟» move — still on one drawing, then an eased fly onto the part being talked about.
var WIDE = [320, 393, 1];
function B(o, x, y, s) { return G('translate(' + f(x == null ? 24 : x) + ' ' + f(y == null ? 30 : y) + ') scale(' + f(s || 1.3) + ')', BF.baby(o)); }
function BP(x, y, ox, oy, s) { s = s || 1.3; return [(ox == null ? 24 : ox) + x * s, (oy == null ? 30 : oy) + y * s]; }   // a point on the baby photo → panel
function M(o, x, y, s) { return G('translate(' + f(x == null ? 20 : x) + ' ' + f(y == null ? 120 : y) + ') scale(' + f(s || 1.45) + ')', BF.mouthCut(o)); }
function MP(x, y) { return [20 + x * 1.45, 120 + y * 1.45]; }
function big(text, x, y, sz, col, k) { return appear(k == null ? 1 : k, T(text, x, y, sz || 30, col || INK, 800)); }
function ask(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="40" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + T("؟", 0, 20, 56, ORANGE, 800)); }

// 4 · in the first six months milk alone is enough: the baby, the calendar, the milk drop
function milkScene(u, kc, kd, kk) {
  return paper() + B({ look: [.5, 0] }, -20, 150, 1.0) + G('translate(470 170)', appear(kc, BF.calendar(0, 0, .9, "6", "شهور"))) +
    G('translate(470 470) scale(.95)', appear(kd, BF.milkDrop({}))) + label(470, 520, 540, 690, "اللبن", BLUE, kd, 26) + check(470, 470, 1.4, kk, OLIVE);
}
shot(4, still(320, 393, 1), function (u, d, t) { return milkScene(u, at(u, .2, .4), 0, 0); });
shot([4, 1], still(320, 393, 1), function (u, d, t) { return milkScene(u, 1, at(u, 0, .5), 0); });
shot([4, 2], still(320, 393, 1), function (u, d, t) { return milkScene(u, 1, 1, at(u, .1, .5)); });
// 5 · it has the water, the energy, everything — fly into the drop
var DROP = [470, 470, 1.9];
shot(5, fly(WIDE, DROP, 1.4), function (u, d, t) {
  return paper() + B({}, -20, 150, 1.0) + G('translate(470 470) scale(.95)', BF.milkDrop({ water: at(u, .6, 1.4) })) + label(410, 520, 330, 600, "مية", BLUE, at(u, 1.4, .4), 18);
});
shot([5, 1], still(DROP[0], DROP[1], DROP[2]), function (u, d, t) {
  return paper() + G('translate(470 470) scale(.95)', BF.milkDrop({ water: 1, bolt: at(u, 0, .5) })) + label(410, 520, 330, 600, "مية", BLUE, 1, 18) + label(490, 430, 580, 360, "طاقة", ORANGE, at(u, .3, .4), 18);
});
shot([5, 2], fly(DROP, [430, 450, 1.3], 1.6), function (u, d, t) {
  return paper() + B({ mouth: "smile" }, -20, 150, 1.0) + G('translate(470 470) scale(.95)', BF.milkDrop({ water: 1, bolt: 1, dots: at(u, 0, .6) })) + label(410, 520, 330, 600, "مية", BLUE, 1, 18) +
    label(490, 430, 580, 360, "طاقة", ORANGE, 1, 18) + label(450, 560, 560, 640, "كل اللي محتاجاه", OLIVE, at(u, .4, .4), 18);
});
// 6 · what if you put the spoon in her mouth now? — the mouth cut, the spoon comes in
var MOUTH = MP(300, 262);
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), M({ spoon: at(u, .6, 1.4), food: "spoon" })); });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return paper() + M({ spoon: 1, food: "spoon" }) + label(MOUTH[0] + 80, MOUTH[1] - 10, 560, 190, "المعلقة", ORANGE, at(u, .1, .4), 22); });
shot([6, 2], fly(WIDE, [MOUTH[0] - 40, MOUTH[1], 1.5], 1.6), function (u, d, t) { return paper() + M({ spoon: 1, food: "mouth" }) + ask(560, 170, at(u, .2, .4)); });
// 7 · her tongue pushes the food out, without meaning to (the tongue-thrust / extrusion reflex)
var MZ = [MOUTH[0] - 40, MOUTH[1], 1.5];
function thrust(u, t0) { return Math.max(0, Math.sin(Math.PI * clamp((u - t0) / 1.1))); }
shot(7, still(MZ[0], MZ[1], MZ[2]), function (u, d, t) {
  var p = thrust(u, .2);
  return paper() + M({ spoon: 1, push: p, food: u < 1 ? "mouth" : "out", sp: 1 }) + label(MP(260, 268)[0], MP(260, 268)[1], MP(240, 190)[0], MP(240, 190)[1], "اللسان", OLIVE, at(u, .3, .4), 20) +
    arrow(MP(330, 300)[0], MP(330, 300)[1], MP(372, 300)[0], MP(372, 300)[1], ORANGE, 5, at(u, .3, .4) * (.5 + .5 * p));
});
shot([7, 2], fly(MZ, WIDE, 1.6), function (u, d, t) { var p = thrust(u % 1.6, 0); return paper() + M({ spoon: 1, push: p, food: "out" }) + label(MP(260, 268)[0], MP(260, 268)[1], MP(240, 190)[0], MP(240, 190)[1], "اللسان", OLIVE, 1, 20); });
// 8 · a reflex she is born with, to protect her from choking — the airway lights up
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + M({ spoon: 1, push: thrust(u % 1.4, 0) * .8, food: "out" }) + tag("من يوم ما اتولدت", 320, 90, at(u, .2, .3), 24, BLUE); });
shot([8, 1], holdFly(WIDE, [MP(215, 320)[0], MP(215, 320)[1], 1.35], .5, 1.6), function (u, d, t) {
  return paper() + M({ spoon: 1, food: "out", air: 1 }) + label(MP(214, 360)[0], MP(214, 360)[1], 520, 650, "مجرى النَفَس", BLUE, at(u, .2, .4), 22) + tag("من يوم ما اتولدت", 320, 90, 1, 24, BLUE);
});
shot([8, 2], still(MP(215, 320)[0], MP(215, 320)[1], 1.35), function (u, d, t) {
  return paper() + M({ spoon: 1, food: "out", air: 1 }) + label(MP(214, 360)[0], MP(214, 360)[1], 520, 650, "مجرى النَفَس", BLUE, 1, 22) + cross(MP(300, 330)[0], MP(300, 330)[1], 1, at(u, .1, .5)) + T("شرقة", MP(300, 330)[0], MP(300, 330)[1] + 60, 22, ORANGE, 800);
});
// 9 · like a door that shuts by itself when something strange comes near
shot(9, still(320, 393, 1), function (u, d, t) {
  var k = at(u, .9, .6), p = thrust(u % 1.6, .1);
  return paper() + G('translate(320 380) scale(1.3)', BF.door(k)) + G('translate(' + f(lerp(600, 420, at(u, .2, .9))) + ' 380)', BF.foodBlob(0, 0, 2.2)) +
    iconBox(130, 640, 190, G('translate(-120 -82) scale(.5)', BF.mouthCut({ spoon: 1, push: p, food: "out" })), at(u, 1.6, .4));
});
shot([9, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(1.3)', BF.door(1)) + G('translate(' + f(420 + 30 * at(u, 0, .4)) + ' 380)', BF.foodBlob(0, 0, 2.2)) + cross(420, 380, 1.1, at(u, .2, .4)) +
    iconBox(130, 640, 190, G('translate(-120 -82) scale(.5)', BF.mouthCut({ spoon: 1, push: thrust(u % 1.6, 0), food: "out" })), 1);
});
// 10 · the reflex fades little by little, between month 4 and 6 — a flat chart that draws itself
function reflexChart(k, hl) {
  var X = function (m) { return 90 + m * 62; }, Y = function (v) { return 560 - v * 330; }, pts = [];
  for (var m = 0; m <= 8.01; m += .25) { var v = 1 / (1 + Math.exp((m - 5) * 2.2)); pts.push([X(m), Y(v * .92 + .04)]); }
  var s = '<g data-flat="1"><rect x="' + X(4) + '" y="200" width="' + (X(6) - X(4)) + '" height="360" fill="' + BLUE + '" opacity="' + f(.18 * hl) + '"/>';
  s += '<path d="M90 190 V560 H600" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  for (var i = 0; i <= 8; i += 2) s += '<path d="M' + X(i) + ' 560 v10" stroke="' + INK + '" stroke-width="2"/>' + N(String(i), X(i), 600, 24, INK);
  s += T("عمر البيبي بالشهور", 345, 650, 22, INK, 700) + T("قوة زقة اللسان", 90, 170, 22, INK, 700, "end");
  s += draw(CRd(pts, false), k, ORANGE, 5) + '</g>';
  return s;
}
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + reflexChart(at(u, .1, 2.2), 0); });
shot([10, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + reflexChart(1, at(u, 0, .5)) + tag("4 – 6", 400, 300, at(u, .3, .3), 30, BLUE) + B({ mouth: "smile" }, 470, 380, .4);
});
// 11 · to swallow safely she must sit with her head steady — slumped ✗, upright ✓
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + B({ slump: .9 * at(u, .2, .8), eyes: .8 }, 90, 120, 1.15); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return paper() + B({ slump: .9, eyes: .8 }, 90, 120, 1.15) + cross(500, 220, 1.3, at(u, .1, .5)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) {
  var h = BP(200, 120, 90, 120, 1.15);
  return paper() + B({ look: [0, 0] }, 90, 120, 1.15) + draw("M" + f(h[0]) + " 120 V700", at(u, .1, .6), BLUE, 2.4, ' stroke-dasharray="10 8"') + check(500, 220, 1.3, at(u, .3, .5), OLIVE);
});
shot([11, 3], fly(WIDE, [BP(200, 180, 90, 120, 1.15)[0], BP(200, 180, 90, 120, 1.15)[1], 1.7], 1.6), function (u, d, t) {
  var h = BP(200, 120, 90, 120, 1.15);
  return paper() + B({}, 90, 120, 1.15) + '<path d="M' + f(h[0]) + ' 120 V700" stroke="' + BLUE + '" stroke-width="2.4" stroke-dasharray="10 8"/>' + label(BP(150, 160, 90, 120, 1.15)[0], BP(150, 160, 90, 120, 1.15)[1], 140, 140, "راسها ثابتة", OLIVE, at(u, .3, .4), 22) + check(500, 220, 1.3, 1, OLIVE);
});
// 12 · and her stomach? her gut is still maturing — the belly cut
var BELLY = BP(200, 360, 24, 20, 1.3);
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + B({ skin: 1, cut: BF.bellyCut({}) }, 24, 20, 1.3) + ask(540, 160, at(u, .1, .4)); });
shot([12, 1], fly(WIDE, [BELLY[0], BELLY[1], 1.9], 1.4), function (u, d, t) {
  return paper() + B({ skin: 1, cut: BF.bellyCut({ gut: 1 }) }, 24, 20, 1.3) + label(BP(200, 370)[0], BP(200, 370 - 10, 24, 20)[1], 470, 600, "الأمعاء", OLIVE, at(u, 1, .4), 16);
});
shot([12, 2], still(BELLY[0], BELLY[1], 1.9), function (u, d, t) {
  return paper() + B({ skin: 1, cut: BF.bellyCut({ gut: 1 }) }, 24, 20, 1.3) + label(BP(200, 370)[0], BP(200, 360, 24, 20)[1], 470, 600, "الأمعاء", OLIVE, 1, 16) + tag("لسه بتنضج", BELLY[0] - 70, BELLY[1] - 110, at(u, .1, .3), 16, ORANGE);
});
// 13 · and her kidneys can't handle salt yet — kidneys light up, salt grains fall
shot(13, still(BELLY[0], BELLY[1] - 20, 1.7), function (u, d, t) {
  var s = paper() + B({ skin: 1, cut: BF.bellyCut({ kid: 1 }) }, 24, 20, 1.3), k1 = BP(165, 336, 24, 20), k2 = BP(235, 336, 24, 20);
  for (var i = 0; i < 10; i++) { var ph = (u * .7 + i / 10) % 1, x = BELLY[0] + 80 + (i * 31) % 60, y = BELLY[1] - 130 + ph * 110; s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="8" height="8" transform="rotate(' + (i * 40) + ' ' + f(x + 4) + ' ' + f(y + 4) + ')" fill="#fbfbf6" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(at(u, .4, .3) * (1 - ph)) + '"/>'; }
  return s + label(k1[0], k1[1], k1[0] - 70, k1[1] + 120, "الكلى", ORANGE, at(u, .2, .4), 16) + label(k2[0], k2[1], k2[0] + 70, k2[1] + 120, "الكلى", ORANGE, at(u, .2, .4), 16) + tag("ملح", BELLY[0] + 110, BELLY[1] - 150, at(u, .6, .3), 16, INK);
});
// 14 · like a small water filter: run salty water through it and it wears out fast
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 420) scale(1.35)', appear(at(u, .3, .5), BF.filterJug(0))) + label(300, 330, 470, 150, "فلتر", BLUE, at(u, 1, .4), 26);
});
shot([14, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .2, d - .3), s = paper() + G('translate(300 420) scale(1.35)', BF.filterJug(k)) + label(300, 330, 470, 150, "فلتر", BLUE, 1, 26);
  for (var i = 0; i < 6; i++) { var ph = (u * .8 + i / 6) % 1; s += '<rect x="' + f(260 + i * 14) + '" y="' + f(90 + ph * 150) + '" width="9" height="9" fill="#fbfbf6" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(1 - ph) + '"/>'; }
  return s + tag("مية مالحة", 160, 130, at(u, .1, .3), 22, ORANGE);
});
shot([14, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 420) scale(1.35)', BF.filterJug(1)) + label(300, 330, 470, 150, "فلتر", BLUE, 1, 26) + cross(300, 380, 1.4, at(u, .1, .5)) +
    iconBox(530, 640, 150, G('translate(-50 -24) scale(.5)', '<g transform="translate(0 0)">' + kidneyPair() + '</g>'), at(u, .4, .4));
});
function kidneyPair() { var K = [[30, 0], [62, -10], [80, 20], [70, 46], [80, 70], [56, 92], [26, 80], [16, 40]]; return solid(K, "#c9584a", 2) + solid(K.map(function (p) { return [200 - p[0], p[1]]; }), "#c9584a", 2); }
// 15 · so why six months exactly? — the calendar pages flip 1 → 6
shot(15, still(320, 393, 1), function (u, d, t) {
  var m = Math.min(6, 1 + Math.floor(at(u, 0, 1.1) * 5.99));
  return paper() + G('translate(320 380) scale(' + f(1.6 + .06 * Math.sin(t * 3)) + ')', BF.calendar(0, 0, 1, String(m), "شهور")) + ask(500, 170, at(u, .9, .4));
});
// 16 · the baby is born with an iron store from her mother's body — iron dots run down the cord (the cut-away from «الولادة»)
var PLAC = [292, 104], BBY = [200, 318];
function pregIron(u, t, k) {
  var s = BR.DEFS + G('translate(12 60) scale(.82)', BR.pregCut({}));
  for (var i = 0; i < 10; i++) { var ph = (t * .45 + i / 10) % 1, x = lerp(PLAC[0], BBY[0], ph) + 18 * Math.sin(ph * 7), y = lerp(PLAC[1], BBY[1], ph);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + BF.IRON + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(k * Math.sin(Math.PI * ph)) + '"/>'; }
  return s;
}
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), pregIron(u, t, at(u, .4, .4))) + tag("حديد", 520, 90, at(u, .8, .3), 26, BF.IRON); });
shot([16, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + pregIron(u, t, 1) + tag("حديد", 520, 90, 1, 26, BF.IRON) + G('translate(560 640) scale(' + f(.6 * pop(at(u, .1, .4))) + ')', BF.ironJar(at(u, .3, 1.2), "حديد")) + T("مخزون", 560, 545, 22, BF.IRON, 800);
});
shot([16, 2], holdFly(WIDE, [BBY[0], BBY[1], 1.4], .2, 1.6), function (u, d, t) {
  return paper() + pregIron(u, t, 1) + G('translate(560 640) scale(.6)', BF.ironJar(1, "حديد")) + T("مخزون", 560, 545, 22, BF.IRON, 800) + label(BBY[0] + 20, BBY[1], 250, 680, "من بطن أمه", OLIVE, at(u, .3, .4), 22);
});
// 17 · the store starts running out around month 6, and milk has little iron — the jar drains along a timeline
function timeline(k) {
  var s = '<g data-flat="1"><path d="M80 660 H560" stroke="' + INK + '" stroke-width="3"/>';
  for (var m = 0; m <= 6; m++) s += '<path d="M' + (80 + m * 80) + ' 650 v20" stroke="' + INK + '" stroke-width="2.4"/>' + N(String(m), 80 + m * 80, 705, 24, m === 6 ? ORANGE : INK);
  return s + '<circle cx="' + f(80 + 480 * k) + '" cy="660" r="12" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>' + T("شهور", 590, 705, 20, INK, 700, "end") + '</g>';
}
shot(17, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, d - .2); return paper() + G('translate(320 330) scale(1.6)', BF.ironJar(1 - .9 * k, "حديد")) + timeline(k); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 330) scale(1.6)', BF.ironJar(.1 - .04 * Math.sin(t * 2) * 0, "حديد")) + timeline(1) + tag("بيخلص", 320, 560, at(u, 0, .3), 26, ORANGE); });
shot([17, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(220 400) scale(1.25)', BF.milkDrop({ iron: 1 })) + label(245, 488, 470, 600, "حديد قليل", BF.IRON, at(u, .3, .4), 26) + G('translate(500 300) scale(.8)', BF.ironJar(.1, "حديد"));
});
// 18 · like a lunch bag packed for a trip: after six months it is empty
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 420) scale(1.7)', appear(at(u, 0, .4), BF.lunchBag(1))) + T("شنطة الرحلة", 320, 120, 30, BLUE, 800); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(1.7)', BF.lunchBag(1 - at(u, .1, 1.2))) + T("شنطة الرحلة", 320, 120, 30, BLUE, 800) + G('translate(520 640) scale(' + f(.7 * pop(at(u, .5, .4))) + ')', BF.calendar(0, 0, 1, "6", "شهور"));
});
// 19–20 · three signs together — a checklist held on top, ticked one by one
var SIGNS = [["تقعد وراسها ثابتة", [20, 0]], ["تحط الأكل في بُقها", [20, 1]], ["تبلعه بدل ما تزقه", [20, 3]]];
hud([19, 2], 21, function (u, t) {
  var s = '<g data-flat="1"><rect x="330" y="24" width="290" height="160" rx="12" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2"/>';
  SIGNS.forEach(function (sg, i) { var on = t >= startOf(sg[1]) + .3, y = 64 + i * 46;
    s += '<rect x="580" y="' + (y - 20) + '" width="28" height="28" rx="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(sg[0], 568, y + 2, 20, on ? OLIVE : MUTE, 800, "start") +
      (on ? check(594, y - 6, .55, ease((t - startOf(sg[1]) - .3) / .4), OLIVE) : ""); });
  return s + '</g>';
});
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + B({ look: [0, 0] }, 24, 120, 1.15) + ask(530, 200, at(u, .2, .4)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + B({}, 24, 160, 1.1) + big("3", 120, 200, 90, ORANGE, at(u, 0, .3)); });
// 20 · she sits with her head steady… she brings food to her mouth… and swallows it instead of pushing it out
shot([20, 0], fly(WIDE, [300, 420, 1.15], 1.6), function (u, d, t) { var h = BP(200, 120, 24, 160, 1.1); return paper() + B({}, 24, 160, 1.1) + draw("M" + f(h[0]) + " 170 V760", at(u, .2, .6), BLUE, 2.4, ' stroke-dasharray="10 8"'); });
shot([20, 1], still(300, 420, 1.15), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + B({ armR: "mouth", armK: k, food: 1, mouth: k > .8 ? "o" : "neutral", look: [.3, .4] }, 24, 160, 1.1); });
shot([20, 3], still(320, 393, 1), function (u, d, t) {
  var dn = at(u, .3, d - .5);
  return paper() + M({ food: "down", down: dn }) + label(MP(189, 370)[0], MP(189, 370)[1], 480, 700, "بتبلع", OLIVE, at(u, .6, .4), 22) + arrow(MP(196, 300)[0] - 50, MP(196, 300)[1], MP(196, 300)[0] - 50, MP(196, 380)[1], OLIVE, 5, at(u, .5, .5));
});
// 21 · many think a baby needs water in the heat… no: milk has all the water she needs
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + BF.sun(130, 140, 50) + B({ mouth: "o" }, 40, 210, .95) + G('translate(500 450)', appear(at(u, .4, .4), BF.cup(0, 0, 1.4))); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + BF.sun(130, 140, 50) + B({}, 40, 210, .95) + G('translate(500 450)', BF.cup(0, 0, 1.4)) + cross(500, 450, 1.5, at(u, 0, .5)) + big("لأ", 500, 300, 60, ORANGE, at(u, .2, .3)); });
shot([21, 3], fly(WIDE, [470, 440, 1.3], 1.6), function (u, d, t) {
  return paper() + BF.sun(130, 140, 50) + B({ mouth: "smile" }, 40, 210, .95) + G('translate(480 440) scale(.95)', appear(at(u, 0, .5), BF.milkDrop({ water: at(u, .3, 1.2) }))) + check(480, 640, 1.2, at(u, 1.3, .4), OLIVE);
});
// 22 · and that sucking her fist or waking at night means she wants food… no again
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + B({ armR: "mouth", armK: 1, mouth: "o", eyes: .9 }, 24, 140, 1.15); });
shot([22, 1], still(320, 393, 1), function (u, d, t) {
  var n = at(u, 0, .6);
  return paper() + '<rect x="-20" y="-20" width="700" height="840" fill="#2c3448" opacity="' + f(.5 * n) + '"/>' + G("", BF.moon(520, 150, 54), n) + B({ mouth: "o", eyes: 1.1 }, 24, 140, 1.15);
});
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + '<rect x="-20" y="-20" width="700" height="840" fill="#2c3448" opacity=".5"/>' + BF.moon(520, 150, 54) + B({ mouth: "o" }, 24, 140, 1.15) + BF.bowl(510, 560, .9) + ask(510, 430, at(u, .2, .4)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(40 120) scale(.42)', B({ armR: "mouth", armK: 1, mouth: "o" }, 0, 0, 1)) + G('translate(360 120) scale(.42)', '<rect x="-30" y="-30" width="740" height="840" rx="30" fill="#2c3448" opacity=".6"/>' + BF.moon(560, 120, 70) + B({ mouth: "o" }, 0, 0, 1)) +
    cross(170, 560, 1.4, at(u, 0, .4)) + cross(490, 560, 1.4, at(u, .25, .4)) + T("مص الإيد", 170, 660, 24, INK, 800) + T("الصحيان بالليل", 490, 660, 24, INK, 800) + T("مش جوع للأكل", 320, 740, 26, ORANGE, 800);
});
// 23 · bottom line: milk for six months, then the three signs, then food, slowly
function recap(k1, k2, k3) {
  return G('translate(120 300) scale(.62)', appear(k1, BF.milkDrop({ water: 1 }))) + appear(k1, N("6", 120, 440, 46, ORANGE)) +
    arrow(190, 300, 240, 300, INK, 4, k2) + G('translate(320 300)', appear(k2, '<rect x="-70" y="-80" width="140" height="160" rx="12" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.4"/>' + check(-20, -40, .7, 1, OLIVE) + check(-20, 0, .7, 1, OLIVE) + check(-20, 40, .7, 1, OLIVE) + N("3", 40, 16, 50, OLIVE))) +
    arrow(400, 300, 450, 300, INK, 4, k3) + appear(k3, BF.bowl(530, 300, .8) + BF.spoon(540, 250, -30, .7, 1)) + appear(k3, T("بالراحة", 530, 440, 26, ORANGE, 800));
}
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(at(u, .1, .4), 0, 0); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, 0, 0) + T("اللبن لوحده", 120, 500, 22, BLUE, 800); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, at(u, 0, .4), 0) + T("اللبن لوحده", 120, 500, 22, BLUE, 800) + appear(at(u, .3, .3), T("العلامات", 320, 500, 22, OLIVE, 800)); });
shot([23, 3], fly(WIDE, [430, 360, 1.25], 1.6), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, 1, at(u, 0, .4)) + T("اللبن لوحده", 120, 500, 22, BLUE, 800) + T("العلامات", 320, 500, 22, OLIVE, 800) + B({ mouth: "chew" }, 470, 520, .35); });
// 24 · the oddest part: the taste of your food reaches her before she eats — what you eat changes the taste of your milk
var MOM = { base: "woman", colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
function momEats(u, t, k) {
  var s = 1.25, x = 200, y = 790 - 208 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: k > .5 ? "smile" : "open", brows: "raised" }, head: { tilt: -4 },
    arms: [{ to: [x - 50 * s, y + 10 * s], bend: -1, hand: "relaxed" }, { to: [x + 30 * s, y - 140 * s + 3 * Math.sin(t * 2.4)], bend: 1, hand: "fist", front: true }] });
  var w = P.joints.wr[1];
  return P.svg + BF.carrot(w[0] + 4, w[1] - 4, 112, 1.1);
}
function taste(t, x0, y0, x1, y1, k) { var s = ""; for (var i = 0; i < 3; i++) s += wave(x0, y0 + i * 22 - 22, x1, y1 + i * 22 - 22, t + i, "#e5822f", 6, 26, k, 3.2); return s; }
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + momEats(u, t, at(u, 1, .4)) + tag("طعم", 470, 160, at(u, .8, .3), 30, ORANGE); });
shot([24, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + momEats(u, t, 1) + taste(t, 260, 300, 440, 420, at(u, 0, .8)) + G('translate(500 470) scale(.8)', BF.milkDrop({})) +
    '<g transform="translate(500 470) scale(.8)" opacity="' + f(.35 * at(u, .6, .8)) + '"><path d="' + CRd([[0, -150], [40, -80], [84, -10], [96, 50], [76, 110], [30, 140], [-30, 140], [-76, 110], [-96, 50], [-84, -10], [-40, -80]], true) + '" fill="#e5822f"/></g>';
});
shot([24, 2], fly(WIDE, [440, 470, 1.25], 1.6), function (u, d, t) {
  return paper() + momEats(u, t, 1) + G('translate(500 470) scale(.8)', BF.milkDrop({})) + '<g transform="translate(500 470) scale(.8)" opacity=".35"><path d="' + CRd([[0, -150], [40, -80], [84, -10], [96, 50], [76, 110], [30, 140], [-30, 140], [-76, 110], [-96, 50], [-84, -10], [-40, -80]], true) + '" fill="#e5822f"/></g>' +
    label(560, 430, 600, 300, "طعم لبنك", ORANGE, at(u, .6, .4), 22) + B({ mouth: "smile" }, 400, 560, .38);
});

// ── summary art, opening card and bumper ──
SCENE.outro = function (svg, u, t) {
  return G('translate(40 20) scale(.45)', BF.baby({ mouth: "smile" })) + G('translate(300 140) scale(.55)', BF.milkDrop({ water: 1 })) + BF.bowl(490, 170, .7) + BF.spoon(500, 120, -30, .6, 1) + N("6", 300, 270, 30, ORANGE);
};
var GRANNY = { base: "woman", colors: { hair: "#b8b3ab", hairL: "#e2ded6", shirt: "#7d6a8f", shirtD: "#5f4f70", pants: "#5a4f45", pantsD: "#40372f" } };
var DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = "", l = LN[li], u = t - l.start, k = ease(u / .4);
  if (li === 0) {
    s += G('translate(110 40) scale(1.0)', BF.baby({ look: [.4, -.2] })) + G('translate(500 120)', BF.calendar(0, 0, .8, "6", "شهور")) +   // the picture is there from frame one (qa.py)
      BF.spoon(490, 470, -20, 1, 1) + ask(500, 330, ease((u - 1.4) / .4));
  } else if (li === 1) {
    var x = 170, y = 640 - 208 * 1.2;
    var P = PERSON.front({ x: x, y: y, s: 1.2, legs: "stand", outfit: GRANNY, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: "smile", brows: "raised" }, head: { tilt: 6 },
      arms: [{ to: [x - 40, y + 20], bend: -1, hand: "relaxed" }, { to: [x + 150, y - 140 + 6 * Math.sin(t * 2)], straight: true, hand: "fist" }] });
    var w = P.joints.wr[1];
    s += G('translate(300 220) scale(.75)', BF.baby({ mouth: "o", look: [-.6, 0] })) + appear(k, P.svg) + BF.spoon(w[0] - 6, w[1] - 4, 180, 1, 1) + appear(ease((u - .6) / .4), T("لقمة صغيرة…", 450, 120, 32, ORANGE, 800));
  } else {
    var x2 = 440, y2 = 640 - 208 * 1.2;
    var D = PERSON.front({ x: x2, y: y2, s: 1.2, legs: "stand", outfit: DOC, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: "neutral", brows: "raised" },
      arms: [{ to: [x2 - 120, y2 - 150], bend: -1, hand: "flat", palm: true, rot: -90 }, { to: [x2 + 40, y2 + 20], bend: 1, hand: "relaxed" }] });
    s += G('translate(20 260) scale(.6)', BF.baby({ look: [.6, 0] })) + appear(k, D.svg) + appear(ease((u - .5) / .4), T("استني!", 300, 140, 40, BLUE, 800)) + ask(140, 160, ease((u - 1.2) / .4));
  }
  return s;
};
SCENE.bumper = function (u, t) {
  return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)"><rect x="0" y="0" width="180" height="200" fill="#f4ecdb"/>' + BF.bowl(90, 130, .55) + BF.spoon(100, 86, -30, .5, 1) + '</g>';
};
