// ── «الدش الساقع» — shots. Drawings in draw.js (CS.*), the man from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for a few lines, then flies (eased, ~1.8 s) onto the
// part being talked about. The life is inside the drawing: water falls, receptors glow, signals run, the heart beats.
var MID = [320, 393, 1];
function face(o) { var t = window.__t; return Object.assign({ eyes: Math.sin(t * 2.3) > .97 ? .08 : (o.eyes || 1) }, o, { eyes: Math.sin(t * 2.3) > .97 ? .08 : (o.eyes || 1) }); }
function shower(fc, o) { o = o || {}; return CS.bathroom({ hx: o.hx == null ? 290 : o.hx, hy: 30, k: o.k }) + CS.bather(o.x || 320, o.y || 505, o.s || 1.9, face(fc), o); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-22" width="' + w + '" height="44" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, 9, 23, "#fbf8f1", 800)); }
function chunkAt(l, c) { var L = LN[l]; return L.start + (L.end - L.start) * (window.CHUNKS[l][c] || 0); }
var GASP = { mouth: "o", eyes: 1.25, brows: "raised", look: [0, -.3] }, AWAKE = { mouth: "smile", eyes: 1.25, brows: "raised" }, CALM = { mouth: "smile", eyes: 1, brows: "neutral" };

// 4 · a small rule first — the emergency button appears, dim, under a «قاعدة» tag
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + tag("قاعدة صغيرة", 320, 160, at(u, .1, .3), 34, ORANGE) + appear(at(u, .6, .8), CS.button(320, 470, 1.6, 0)); });
shot([4, 3], still(320, 393, 1), function (u, d, t) { return paper() + tag("قاعدة صغيرة", 320, 160, 1, 34, ORANGE) + CS.button(320, 470, 1.6, 0) + label(330, 440, 430, 330, "خليك فاكرها", INK, at(u, .1, .5), 24); });
// 5 · your body has an emergency button… it switches everything on at once
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + CS.button(320, 470, 1.6, 0) + G("", T("جسمك", 320, 200, 40, INK, 800), at(u, .1, .3)); });
shot([5, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.button(320, 470, 1.6, 0) + label(390, 450, 420, 300, "زرار طوارئ", ORANGE, at(u, .1, .5), 24); });
shot([5, 2], fly(MID, [320, 440, 1.35], 1.8), function (u, d, t) { var p = at(u, .4, .3); return paper() + CS.button(320, 470, 1.6, p, p > .5) + (p > .5 ? T("خطر!", 320, 240, 44, ORANGE, 800) : ""); });
shot([5, 3], fly([320, 440, 1.35], MID, 1.8), function (u, d, t) {
  var s = paper() + CS.button(320, 470, 1.6, 1, true), items = [[120, 160, CS.heart(0, 10, .45, 130)], [520, 160, CS.lungs(0, 40, .22, .6 + .4 * Math.sin(t * 6))], [110, 640, '<ellipse rx="42" ry="22" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle r="15" fill="#4a3426"/>'], [530, 640, CS.mol(0, 0, 26, 1)]];
  items.forEach(function (q, i) { s += iconBox(q[0], q[1], 140, q[2], at(u, .3 + i * .15, .3)); }); return s;
});
// 6 · so who pressed the button? — the button and a water drop, a question mark
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + CS.button(400, 520, 1.3, 0) + CS.drop(170, 300 + 18 * Math.sin(t * 3), 44, CS.C.WATER) + T("؟", 330, 260, 130, ORANGE, 800); });
// 7 · your skin is full of cold sensors, many more than the warm ones
var SK = [320, 393, 1], SKZ = [300, 380, 1.7];
shot(7, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ drops: true }) + label(80, 330, 120, 160, "الجلد", INK, at(u, .2, .5), 24); });
shot([7, 1], fly(SK, SKZ, 1.8), function (u, d, t) { return paper() + CS.skinBlock({ drops: true, lit: at(u, .5, .5) }) + label(140, 362, 200, 200, "حساسات برد", BLUE, at(u, 1, .5), 24); });
shot([7, 2], fly(SKZ, SK, 1.2), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1 }) + label(140, 362, 200, 200, "حساسات برد", BLUE, 1, 24) + label(505, 362, 470, 250, "حساسات حر", ORANGE, at(u, LN[7].end - chunkAt(7, 2) - .6 > 1 ? 1 : .5, .5), 14); });
// 8 · the water touches them; a signal runs to the brain in a split second — like a fire bell that smells smoke
shot(8, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ drops: true, lit: 1, sig: at(u, .2, .5) }); });
shot([8, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + arrow(570, 760, 600, 600, ORANGE, 5, at(u, .1, .4)) + label(565, 740, 400, 640, "إشارة للمخ", ORANGE, at(u, .3, .5), 24); });
shot([8, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + label(565, 740, 400, 640, "إشارة للمخ", ORANGE, 1, 24) + chip("جزء من الثانية", 320, 150, ORANGE, at(u, .1, .3)); });
shot([8, 3], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  var smoke = ""; for (var i = 0; i < 3; i++) { var ph = (t * .5 + i / 3) % 1; smoke += '<circle cx="' + f(-30 + 20 * i + 10 * Math.sin(t + i)) + '" cy="' + f(50 - 70 * ph) + '" r="' + f(10 + 14 * ph) + '" fill="#b7ad97" opacity="' + f(.7 * (1 - ph)) + '"/>'; }
  return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + iconBox(510, 150, 170, '<g transform="translate(0 6)">' + CS.bell(t, u > .6) + '</g>' + G("", smoke, at(u, .2, .4)), at(u, .1, .3));
});
// 9 · so why do you gasp? — his face, mouth open
var FACE = [320, 330, 1.45];
shot(9, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(GASP, { k: 1, shiver: 1, hug: true }) + CS.coldFx(320, 505, 1.9, 1) + G("", T("؟", 470, 170, 80, ORANGE, 800), at(u, .3, .3)); }, { tr: "in" });
// 10 · the brain reads the sudden cold as danger, presses the button, pulls a deep breath
var BR = [320, 393, 1];
shot(10, still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + CS.brain(320, 330, 1.35, { alarm: u > .8 }) + label(180, 260, 230, 110, "المخ", OLIVE, at(u, .2, .5), 24); }, { tr: "out" });
shot([10, 1], still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + CS.brain(320, 330, 1.35, { alarm: true }) + iconBox(130, 620, 150, CS.drop(0, 10, 34, CS.C.WATER) + T("مفاجئ", 0, 62, 18, BLUE, 800), at(u, .1, .3)); });
shot([10, 2], still(BR[0], BR[1], BR[2]), function (u, d, t) { var p = at(u, .2, .3); return paper() + CS.brain(320, 330, 1.35, { alarm: true }) + CS.button(470, 640, .9, p, p > .5) + chip("خطر", 320, 120, ORANGE, at(u, 0, .3)); });
shot([10, 3], still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + CS.lungs(320, 470, 1.25, k, { air: 1 - at(u, 1.2, .5) }) + label(420, 420, 400, 140, "نفس عميق", BLUE, at(u, .5, .5), 24); });
// 11 · then fast breathing, the heart racing
shot(11, still(320, 400, 1), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 9); return paper() + CS.lungs(320, 470, 1.25, k, { air: .7 }) + chip("سريع", 320, 120, ORANGE, at(u, .3, .3)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { var n = 70 + 50 * at(u, .2, 1.2); return paper() + CS.heart(320, 420, 2.4, n) + CS.bpmChip(320, 680, n, at(u, 0, .3)); });
// 12 · so what does the blood do? — a vessel under the skin, cut along
shot(12, still(320, 430, 1), function (u, d, t) { return paper() + CS.vessel({ w: 1 }) + label(120, 360, 120, 90, "عِرق تحت الجلد", INK, at(u, .2, .5), 24) + G("", T("؟", 540, 120, 100, ORANGE, 800), at(u, .5, .3)); });
// 13 · the vessels under the skin narrow, so the heat doesn't escape
shot(13, still(320, 430, 1), function (u, d, t) { return paper() + CS.vessel({ w: 1 }) + label(120, 360, 120, 90, "عِرق تحت الجلد", INK, 1, 24); });
shot([13, 1], still(320, 430, 1), function (u, d, t) { var w = 1 - .55 * at(u, .1, 1.4); return paper() + CS.vessel({ w: w, heat: w }) + arrow(320, 230, 320, 330, ORANGE, 5, at(u, .2, .4)) + arrow(320, 730, 320, 630, ORANGE, 5, at(u, .2, .4)) + chip("بتضيق", 320, 110, ORANGE, at(u, .4, .3)); });
shot([13, 2], fly([320, 430, 1], [320, 300, 1.5], 1.8), function (u, d, t) { return paper() + CS.vessel({ w: .45, heat: .45 - .3 * at(u, 0, 1.5) }) + label(330, 260, 300, 130, "الحرارة متهربش", ORANGE, at(u, 1.4, .5), 24); });
// 14 · like closing the windows in winter
shot(14, still(320, 300, 1.5), function (u, d, t) { return paper() + CS.vessel({ w: .45, heat: .15 }) + iconBox(420, 170, 150, CS.windowBox(at(u, .5, 1.2)), at(u, .1, .3)); });
// 15 · the blood is pushed in, to the heart and the brain, and the pressure rises a little
shot(15, still(320, 393, 1), function (u, d, t) {
  var s = paper() + CS.bodyCore(at(u, 0, 1), face(CALM)), k = at(u, .3, .8), ph = (t * .8) % 1;
  [[150, 560, 290, 420], [490, 560, 360, 420], [250, 740, 300, 520], [390, 740, 340, 520]].forEach(function (a) { s += arrow(a[0], a[1], lerp(a[0], a[2], .8), lerp(a[1], a[3], .8), ORANGE, 5, k); });
  return s;
});
shot([15, 1], fly(MID, [320, 360, 1.6], 1.8), function (u, d, t) { var s = paper() + CS.bodyCore(1, face(CALM)) + G("", CS.heart(335, 400, .3, 120), at(u, .3, .4)); return s + label(335, 400, 200, 330, "القلب", HEART_C(), at(u, 1.4, .4), 24) + label(320, 305, 200, 250, "المخ", OLIVE, at(u, 1.6, .4), 24); });
function HEART_C() { return "#c4553f"; }
shot([15, 2], still(320, 360, 1.6), function (u, d, t) { return paper() + CS.bodyCore(1, face(CALM)) + CS.heart(335, 400, .3, 120) + iconBox(450, 300, 110, CS.gauge(0, 0, 46, .45 + .25 * at(u, .2, 1.2), ""), at(u, 0, .3)) + chip("الضغط ↑", 450, 380, ORANGE, at(u, .6, .3)); });
// 16 · so where does the wide-awake feeling come from?
shot(16, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(AWAKE, { k: .8 }) + G("", T("؟", 470, 170, 80, ORANGE, 800), at(u, .3, .3)); });
// 17 · the body pumps noradrenaline — it keeps you alert and awake
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + CS.adrenal(320, 560, 1.5, at(u, .2, 1)) + label(320, 340, 440, 280, "الغدة الكظرية", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.adrenal(320, 560, 1.5, 1) + chip("النورأدرينالين", 320, 120, ORANGE, at(u, .1, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + CS.brain(320, 360, 1.35, {}), k = at(u, 0, 1);
  for (var i = 0; i < 12; i++) { var ph = (t * .45 + i / 12) % 1, x = 320 + 220 * Math.cos(i * 2.1) * (1 - ph), y = 360 + 260 * Math.sin(i * 2.1) * (1 - ph); s += CS.mol(x, y, 14, k * (1 - ph * .5)); }
  return s;
});
shot([17, 3], still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(AWAKE, { k: .8 }) + CS.mol(150, 150, 22, 1) + CS.mol(500, 260, 18, 1) + check(490, 140, .9, at(u, .3, .5)); });
// 18 · the experiment: an hour in water at 14 °C, noradrenaline up more than five times
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + CS.tub({ mouth: "frown", brows: "worried", eyes: 1 }) + chip("تجربة", 320, 110, INK, at(u, .1, .3)); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var a = t * 2; return paper() + CS.tub({ mouth: "frown", brows: "worried" }) + iconBox(530, 150, 140, '<circle r="46" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + CS.line([[0, 0], [Math.sin(a) * 36, -Math.cos(a) * 36]], ORANGE, 4) + T("ساعة", 0, 68, 18, INK, 800), at(u, .1, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + CS.tub({ mouth: "frown", brows: "worried" }) + CS.thermo(570, 130, .25, "") + G("", N("14°", 470, 200, 48, BLUE), at(u, .2, .3)); });
shot([18, 3], still(320, 393, 1), function (u, d, t) { return paper() + T("النورأدرينالين", 320, 180, 34, ORANGE, 800) + CS.bars(220, 620, at(u, .2, 1.6), 5.3, "قبل", "بعد"); }, { tr: "fade" });
shot([18, 4], still(320, 393, 1), function (u, d, t) { return paper() + T("النورأدرينالين", 320, 180, 34, ORANGE, 800) + CS.bars(220, 620, 1, 5.3, "قبل", "بعد") + G("", N("×5", 500, 300, 64, ORANGE), at(u, .1, .3)); });
// 19 · many think a cold shower means you never get sick… no
shot(19, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(CALM, { k: .8 }) + chip("مش هتعيا خالص", 320, 120, "#4f8a7a", at(u, .3, .3)); });
shot([19, 3], still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(CALM, { k: .8 }) + chip("مش هتعيا خالص", 320, 120, "#4f8a7a", 1) + cross(320, 120, 1.3, at(u, 0, .5)); });
// 20 · the study of 3,000 people: same sickness, about a third fewer days off work
shot(20, still(320, 393, 1), function (u, d, t) { var n = Math.round(80 * at(u, 0, 1.2)); return paper() + CS.crowd(100, 230, 10, 8, 49, function (i) { return i < n ? "#b7ad97" : "none"; }) + G("", N("3,000", 320, 160, 56, ORANGE), at(u, .2, .3)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.crowd(100, 230, 10, 8, 49, function (i) { return (i % 10) < 5 ? (at(u, .2, .6) > .5 ? "#7fa3bf" : "#b7ad97") : "#b7ad97"; }) + N("3,000", 320, 160, 56, ORANGE) + chip("مية ساقعة", 200, 700, "#4a6f8a", at(u, .3, .3)) + chip("مية دافية", 440, 700, "#8f8576", at(u, .3, .3)); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + T("أيام العيا", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340, k, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, k, "#b7ad97", "دافية") + G("", T("=", 320, 560, 90, INK, 800), at(u, 1, .3)); }, { tr: "fade" });
shot([20, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + T("الغياب عن الشغل", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340 * .71, k, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, k, "#b7ad97", "دافية"); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return paper() + T("الغياب عن الشغل", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340 * .71, 1, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, 1, "#b7ad97", "دافية") + measure(441, 470, 540, 470, at(u, .1, .5), "") + G("", N("−29%", 490, 560, 54, ORANGE), at(u, .4, .3)); });
// 21 · bottom line: four numbered boxes
function recap(u, n0) {
  var t = window.__t, B = [[175, 230, CS.drop(0, 10, 34, CS.C.WATER) + T("الجلد", 0, 80, 20, BLUE, 800)], [465, 230, CS.button(0, -10, .6, .3 + .3 * Math.sin(t * 4), true) + T("المخ", 0, 80, 20, OLIVE, 800)], [175, 560, CS.heart(-20, 0, .45, 130) + CS.lungs(40, 30, .2, .5 + .5 * Math.sin(t * 8)) + T("نفس وقلب", 0, 80, 20, ORANGE, 800)], [465, 560, CS.mol(-20, -10, 20, 1) + CS.mol(20, 10, 16, 1) + T("صاحي", 0, 80, 20, ORANGE, 800)]];
  var s = paper(); B.forEach(function (b, i) { var k = i < n0 ? 1 : 0; if (k) s += iconBox(b[0], b[1], 230, b[2], 1) + callout(String(i + 1), b[0] - 100, b[1] - 100, 1, 18); }); return s;
}
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + T("يعني من الآخر", 320, 400, 44, INK, 800); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return recap(u, 1); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return recap(u, 2); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return recap(u, 3); });
shot([21, 5], still(320, 393, 1), function (u, d, t) { return recap(u, 4); });
// 22 · the shock peaks in the first minute, then the body calms by itself
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, at(u, .2, 2)); }, { tr: "fade" });
shot([22, 2], fly(MID, [230, 330, 1.6], 1.8), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, 1, true) + G("", T("أول دقيقة", 260, 210, 26, ORANGE, 800), at(u, .8, .3)); });
shot([22, 3], fly([230, 330, 1.6], MID, 1.8), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, 1, true) + T("أول دقيقة", 260, 210, 26, ORANGE, 800) + label(420, 520, 470, 380, "بيهدى لوحده", BLUE, at(u, 1.4, .5), 24); });
// 23 · heart or pressure problems: ask your doctor first, don't jump into cold water at once
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + CS.heart(220, 420, 1.5, 80) + CS.gauge(470, 420, 90, .6 + .1 * Math.sin(t), "ضغط"); });
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + PERSON.front({ x: 320, y: 440, s: 1.45, breath: .5 + .5 * Math.sin(t * 2), legs: "stand", arms: [{ rel: [-20, 120], hand: "relaxed" }, { rel: [50, -40], hand: "point", straight: false }], face: face({ mouth: "smile", brows: "neutral" }), outfit: "doctor" }).svg + chip("اسأل دكتورك", 320, 110, "#4a6f8a", at(u, .2, .3));
});
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + CS.bathroom({ hx: 250, hy: 160 }) + cross(320, 480, 2, at(u, .5, .6)) + chip("مرة واحدة", 320, 110, ORANGE, at(u, .1, .3)); });

// ── opening card (608 × 660), bumper (180 × 200), summary art (600 × 280) ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t;   // the hook card does not set the drawing clock by itself: without this the water stood still
  // the hook from frame one: the cold water already falling on him, he hugs himself and shivers, cold all around him;
  // line 1 the gasp (shiver hardest), line 2 he's wide awake and the coffee is crossed out
  var fc = li === 0 ? { mouth: "o", eyes: 1.2, brows: "worried", look: [0, -.2] } : li === 1 ? { mouth: "o", eyes: 1.3, brows: "raised", look: [0, -.3] } : AWAKE;
  var sv = li === 2 ? Math.max(0, 1 - (t - LN[2].start) / 1.2) : 1, hug = li < 2 || sv > .4;
  var s = '<defs><clipPath id="ic"><rect x="0" y="0" width="608" height="660"/></clipPath></defs><g clip-path="url(#ic)">' + CS.bathroom({ hx: 280, hy: 40, k: 2.2 }) +
    CS.bather(304, 590, 1.75, face(fc), { shiver: (li === 1 ? 1.4 : 1) * sv, hug: hug }) + CS.water(296, 250, 420, 150, .7) + CS.coldFx(304, 590, 1.75, sv) + '</g>';   // streams running over his head and shoulders too
  if (li === 0) s += G("", T("؟", 520, 190, 110, ORANGE, 800), ease((t - .6) / .3));
  if (li === 1) s += G("", '<rect x="440" y="96" width="140" height="120" fill="#eee5d0" stroke="#2a2016" stroke-width="2"/>' + CS.heart(510, 166, .42, 150), ease((t - LN[1].start - 1.6) / .3));
  if (li >= 2) { var k = ease((t - LN[2].start - 1.2) / .4); s += G("", '<rect x="430" y="90" width="150" height="150" fill="#eee5d0" stroke="#2a2016" stroke-width="2"/>' + CS.cup(505, 175, .9), k) + (k > 0 ? cross(505, 165, 1.3, ease((t - LN[2].start - 1.8) / .5)) : ""); }
  return s;
};
SCENE.bumper = function (u, t) { window.__t = t; return '<g transform="translate(0 -20)">' + CS.shape([[50, 70], [62, 46], [118, 46], [130, 70]], "#b9c0c2", 2) + CS.rect(46, 66, 88, 8, "#8d9597", 2, 4) + CS.water(90, 78, 130, 70, .7) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return '<g transform="translate(20 20)">' + CS.drop(70, 130, 40, CS.C.WATER) + CS.brain(220, 120, .45, {}) + CS.button(220, 210, .45, .5, true) + CS.heart(370, 130, .7, 120) + CS.mol(510, 110, 22, 1) + CS.mol(540, 150, 16, 1) + '</g>' +
    callout("1", 90, 60, ease(u / .3)) + callout("2", 240, 50, ease(u / .3 - .5)) + callout("3", 390, 50, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
