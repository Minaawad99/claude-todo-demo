// ── «إزاي السماعة بتقيس نبضك؟» — shots. Drawings in draw.js (AP.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing, then flies (~1.8 s) onto the part being talked
// about and back out. The life is in the drawing, all on one heartbeat clock: the vessels swell, the light runs, the wave scrolls.
var E = [320, 393, 1], EC = [262, 392, 2.1], SK = [320, 450, 1];
function ear(o) { return AP.earCut(o).svg; }
function skinV(o) { return AP.skin(40, 300, 560, o).svg; }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = (sz || 22) * 1.35; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 130, ORANGE, 800), clamp(k)); }
function chunkT(li, c) { var l = LN[li], ch = window.CHUNKS[li]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// the small skin (scaled) above a graph of the returned light
function skinSmall(o) { return G("translate(130 40) scale(.68)", AP.skin(40, 300, 560, o).svg); }
function soundRings(x, y, t, k, col) { var s = ""; for (var i = 0; i < 3; i++) { var u = (t * .8 + i / 3) % 1; s += '<path d="M' + f(x + 20 + u * 70) + ' ' + f(y - 30 - u * 30) + ' Q' + f(x + 40 + u * 80) + ' ' + f(y) + ' ' + f(x + 20 + u * 70) + ' ' + f(y + 30 + u * 30) + '" stroke="' + (col || BLUE) + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - u)) + '"/>'; } return s; }

// 4 · «طب السماعة بتعرف النبض منين؟» — the bud, big, and a question mark
shot(4, still(E[0], E[1], E[2]), function (u, d, t) { return paper() + AP.bud(300, 360, 2.6 + .03 * Math.sin(t * 1.5), {}) + q(520, 260, at(u, .3, .3)); });
// 5 · inside each bud a small sensor, resting on the skin inside your ear
shot(5, still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + AP.bud(300, 360, 2.6, { glow: .25 + .2 * Math.sin(t * 3) }) + label(264, 446, 150, 560, "حساس النبض", OLIVE, at(u, .2, .5), 24);
});
shot([5, 1], still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + AP.bud(300, 360, 2.6, { glow: .3 }) + label(264, 446, 150, 560, "حساس النبض", OLIVE, 1, 24) + inset(470, 600, 110, AP.sensorFace(0, 0, 2, .3 + .2 * Math.sin(t * 3)), at(u, .1, .4)) + draw("M290 450 L380 540", at(u, .1, .4), INK, 1.6, ' stroke-dasharray="5 5"');
});
shot([5, 2], still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + ear({}) + label(258, 410, 120, 600, "الحساس على الجلد", OLIVE, at(u, .4, .5), 23) + label(420, 296, 470, 200, "قناة الودن", INK, at(u, .9, .5), 21);
}, { tr: "fade" });
// 6 · it sends out infrared light, which your eyes can't see
shot(6, fly(E, EC, 1.8), function (u, d, t) { return paper() + ear({ glow: at(u, .4, .8) }); });
shot([6, 1], still(EC[0], EC[1], EC[2]), function (u, d, t) {
  return paper() + ear({ glow: .85 + .15 * Math.sin(t * 9) }) + chip("ضوء تحت الأحمر", 250, 520, "#a5332a", at(u, 0, .3), 13);
});
shot([6, 2], still(EC[0], EC[1], EC[2]), function (u, d, t) {
  return paper() + ear({ glow: .85 + .15 * Math.sin(t * 9) }) + chip("ضوء تحت الأحمر", 250, 520, "#a5332a", 1, 13) + iconBox(330, 300, 96, G("scale(.8)", AP.eye(.6 + .4 * Math.abs(Math.cos(t * 1.3)))) + cross(0, 0, .8, at(u, .4, .5)), at(u, .05, .3));
});
// 7 · not once… 256 times a second
shot(7, still(EC[0], EC[1], EC[2]), function (u, d, t) { var on = Math.sin(t * 22) > 0 ? 1 : .25; return paper() + ear({ glow: on }) + callout("1", 330, 330, at(u, .1, .3), 16); });
shot([7, 1], fly(EC, E, 1.8), function (u, d, t) {
  var on = Math.sin(t * 26) > 0 ? 1 : .2; return paper() + ear({ glow: on }) + G("", '<rect x="400" y="560" width="210" height="120" rx="12" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + N(count(256, at(u, .2, 1.6)), 505, 640, 62, ORANGE), at(u, .1, .3));
});
shot([7, 2], still(E[0], E[1], E[2]), function (u, d, t) {
  var on = Math.sin(t * 26) > 0 ? 1 : .2; return paper() + ear({ glow: on }) + '<rect x="400" y="560" width="210" height="120" rx="12" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + N("256", 505, 640, 62, ORANGE) + T("مرة في الثانية", 505, 712, 20, INK, 800);
});
// 8 · the light goes into the skin; part of it is drunk by the blood; the rest comes back to the sensor
shot(8, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ light: at(u, .3, .6), labels: u > .8 }) + label(600, 330, 560, 200, "الجلد", INK, at(u, 1, .4), 21); }, { tr: "in" });
shot([8, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  return paper() + skinV({ light: 1, labels: 1 }) + label(300, 470, 300, 640, "الدم بيشرب الضوء", ORANGE, at(u, .1, .5), 21);
});
shot([8, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  return paper() + skinV({ light: 1, labels: 1, meter: 1 }) + label(300, 470, 300, 640, "الدم بيشرب الضوء", ORANGE, 1, 21) + arrow(470, 420, 500, 300, BLUE, 5, at(u, .1, .5)) + G("", T("بيرجع", 560, 400, 22, BLUE, 800), at(u, .4, .3));
});
// 9 · so what does the heart have to do with it?
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(300, 420, 2.2) + q(520, 260, at(u, .2, .3)); });
// 10 · every beat pushes an extra surge of blood into the small vessels in your ear
shot(10, still(320, 393, 1), function (u, d, t) {
  var b = AP.beat(); return paper() + AP.heart(300, 420, 2.2) + G("", T("دق", 520, 260, 50 + 14 * b, ORANGE, 800), at(u, .1, .3));
});
shot([10, 1], still(320, 393, 1), function (u, d, t) {   // the surge travels up the artery to the ear
  var s = paper() + AP.heart(170, 560, 1.3) + draw("M190 400 C200 300 320 220 450 230", at(u, 0, .6), BLOOD_C, 8) + inset(480, 240, 120, G("translate(-220 -300) scale(.75)", AP.earCut({}).svg), at(u, .2, .3));
  for (var i = 0; i < 3; i++) { var p = ((t * .9 + i / 3) % 1); s += '<circle cx="' + f(190 + p * 260 - 60 * Math.sin(p * 3)) + '" cy="' + f(400 - 170 * Math.sin(p * 1.6)) + '" r="9" fill="#e27b6e" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(at(u, .5, .3)) + '"/>'; }
  return s;
});
var BLOOD_C = "#b8463a";
shot([10, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ noSensor: 1 }) + label(316, 380, 470, 230, "عروق صغيرة", BLOOD_C, at(u, .3, .5), 23); });
shot([10, 3], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ noSensor: 1 }) + label(316, 380, 470, 230, "عروق صغيرة", BLOOD_C, 1, 23) + iconBox(140, 180, 130, AP.heart(0, 10, .55), 1); });
// 11 · more blood: more light drunk, less light back
shot(11, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: .55 + .45 * at(u, 0, .6), light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, at(u, .1, .3)); });
shot([11, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1, light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, 1) + label(300, 470, 300, 640, "ضوء أكتر بيتشرب", ORANGE, at(u, .1, .5), 21); });
shot([11, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1, light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, 1) + arrow(616, 160, 616, 250, BLUE, 5, at(u, .1, .4)) + G("", T("أقل", 560, 140, 22, BLUE, 800), at(u, .2, .3)); });
// 12 · between beats: less blood, more light back
shot(12, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1 - at(u, .2, 1.4), light: 1, meter: 1 }) + chip("بين الدقتين", 160, 190, INK, at(u, .1, .3)); });
shot([12, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 0, light: 1, meter: 1 }) + chip("دم أقل", 150, 190, "#6d6a64", at(u, .1, .3)); });
shot([12, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 0, light: 1, meter: 1 }) + chip("دم أقل", 150, 190, "#6d6a64", 1) + arrow(616, 250, 616, 160, BLUE, 5, at(u, .1, .4)) + G("", T("أكتر", 560, 140, 22, BLUE, 800), at(u, .2, .3)); });
// 13 · like a phone's flashlight behind your finger: it glows red — that's light passing through blood
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, 0) + G("", T("كشاف الموبايل", 330, 680, 30, INK, 800), at(u, .3, .3)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, at(u, .1, .5) * (.85 + .15 * AP.beat())); });
shot([13, 2], fly([320, 393, 1], [330, 430, 1.4], 1.8), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, .85 + .15 * AP.beat()) + G("", T("أحمر", 330, 300, 40, "#c0392b", 800), at(u, .3, .3)); });
shot([13, 3], still(330, 430, 1.4), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, .85 + .15 * AP.beat()) + T("أحمر", 330, 300, 40, "#c0392b", 800) + label(380, 440, 330, 690, "الضوء بيعدّي من الدم", INK, at(u, .2, .5), 20); });
// 14 · so the light coming back rises and falls with every beat, like a wave
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, { k: at(u, .2, 1.2) }); }, { tr: "out" });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, {}) + arrow(30, 700, 30, 600, ORANGE, 4, at(u, .1, .3)); });
shot([14, 2], fly([320, 393, 1], [320, 645, 1.6], 1.8), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, {}) + G("", T("موجة", 320, 760, 26, ORANGE, 800), at(u, .2, .3)); });
// 15 · the bud counts these waves per minute — and that's your pulse
var GZ = [320, 470, 1.25];
shot(15, fly([320, 645, 1.6], GZ, 1.8), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }); });
shot([15, 1], still(GZ[0], GZ[1], GZ[2]), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }) + N(count(152, at(u, 0, 1)), 320, 650, 58, ORANGE) + T("في الدقيقة", 320, 690, 20, INK, 800); });
shot([15, 2], still(GZ[0], GZ[1], GZ[2]), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }) + N("152", 320, 650, 58, ORANGE) + chip("نبضك", 320, 300, ORANGE, at(u, .05, .3), 24); });
// 16 · it's called PPG — the same idea as the Apple Watch on your wrist
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, at(u, .2, .3), 54, BLUE) + G("", T("ضوء + دم = نبض", 320, 360, 26, INK, 800), at(u, .8, .3)) + AP.graph(80, 450, 480, 150, t, { k: at(u, .4, 1) }); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, 1, 54, BLUE) + G("translate(200 520)", AP.watchBack(1.5)) + G("translate(440 520)", AP.bud(0, 0, 1.5, { glow: .6 })); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, 1, 54, BLUE) + G("translate(200 520)", AP.watchBack(1.5)) + G("translate(440 520)", AP.bud(0, 0, 1.5, { glow: .6 })) + T("=", 320, 535, 60, ORANGE, 800) + label(200, 520, 120, 700, "ساعة أبل", INK, at(u, .2, .4), 21); });
// 17 · why does the pulse sometimes show as dashes?
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + AP.phone(300, 420, 1.8, { dashes: 1 }) + q(530, 250, at(u, .5, .3)); });
// 18 · because the sensor has to touch the skin
shot(18, still(EC[0], EC[1], EC[2]), function (u, d, t) {
  var gp = 14 * at(u, .1, .6) * (1 - at(u, 1.3, .5)); return paper() + ear({ glow: .8, gap: gp }) + (u < 1.4 ? cross(330, 320, .6, at(u, .5, .4)) : check(330, 320, .7, at(u, 1.6, .4), "#4f8a7a"));
}, { tr: "fade" });
// 19 · Apple says the tip that seals sound best isn't always the best for the pulse
var TS = [["XXS", 20], ["XS", 25], ["S", 30], ["M", 36], ["L", 42]];
function tips(sel, k) { var s = "", x = 26; TS.forEach(function (q, i) { var r = q[1] * 1.72; x += r; s += G("", AP.earTip(x, 470 - r * .3, r, i === sel, q[0]), clamp(k * 5 - i)); x += r + 12; }); return s; }
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + tips(-1, at(u, 0, .8)) + T("السدادات", 320, 280, 40, INK, 800); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + tips(4, 1) + chip("عزل الصوت", 550, 600, "#4f8a7a", at(u, .1, .3), 16) + check(550, 660, .5, at(u, .4, .4), "#4f8a7a"); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + tips(4, 1) + chip("عزل الصوت", 550, 600, "#4f8a7a", 1, 16) + check(550, 660, .5, 1, "#4f8a7a") + chip("النبض", 320, 600, ORANGE, at(u, .1, .3), 16) + q(320, 700, at(u, .4, .3), 60); });
// 20 · so try another tip size
shot(20, still(320, 393, 1), function (u, d, t) { var i = Math.min(4, Math.floor(at(u, 0, 1.2) * 3) + 2); i = 4 - Math.min(2, Math.floor(u / .45)); return paper() + tips(i, 1) + arrow(520, 560, 300, 560, ORANGE, 4, at(u, .1, .6)); });
// 21 · as a result, in the cold the reading can drop out
function flakes(t, k) { var s = ""; for (var i = 0; i < 8; i++) { var y = ((t * 40 + i * 110) % 860) - 40, x = 50 + (i * 83) % 560 + 12 * Math.sin(t + i); s += AP.snow(x, y, 14 + (i % 3) * 5, t * .5 + i); } return G("", s, k); }
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, at(u, 0, .5)) + AP.phone(320, 430, 1.7, {}); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, 1) + AP.phone(320, 430, 1.7, { dashes: u > .5 }) + cross(470, 250, .7, at(u, .6, .4)); });
// 22 · the cold sends less blood to your ears, so the wave is weaker
shot(22, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ cold: 1, noSensor: 1 }) + flakes(t, .6) + chip("دم أقل", 150, 190, BLUE, at(u, .3, .3)); });
shot([22, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ cold: 1, noSensor: 1 }) + flakes(t, .6) + chip("دم أقل", 150, 190, BLUE, 1) + label(316, 380, 470, 230, "عروق أرفع", BLUE, at(u, .2, .5), 21); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, .5) + AP.graph(40, 220, 560, 170, t, { amp: 1 }) + AP.graph(40, 470, 560, 170, t, { amp: .3 }) + chip("دافي", 100, 200, ORANGE, 1, 16) + chip("برد", 100, 450, BLUE, at(u, .1, .3), 16); });
// 23 · many people think the bud listens to your heartbeat with its mic. No.
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, 1) + AP.mic(470, 400, 1.6); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, 1) + AP.mic(470, 400, 1.6) + G("", T("دقات قلبك", 320, 640, 26, INK, 800), at(u, .1, .3)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, .4) + AP.mic(470, 400, 1.6) + cross(470, 380, 1.6, at(u, 0, .4)) + G("", T("لأ", 320, 680, 60, ORANGE, 800), at(u, .1, .3)); });
// 24 · bottom line: light, the blood drinks it, it rises and falls with each beat, the waves are counted
function recap(n, t) { return paper() + skinSmall({ light: 1 }) + AP.graph(40, 560, 560, 170, t, { dots: n >= 4 }) + callout("1", 240, 230, n >= 1 ? 1 : 0, 18) + callout("2", 300, 370, n >= 2 ? 1 : 0, 18) + callout("3", 70, 590, n >= 3 ? 1 : 0, 18) + callout("4", 580, 590, n >= 4 ? 1 : 0, 18); }
shot(24, still(320, 393, 1), function (u, d, t) { return recap(0, t); }, { tr: "fade" });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return recap(u > .6 ? 2 : 1, t); });
shot([24, 2], still(320, 393, 1), function (u, d, t) { return recap(3, t); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return recap(4, t); });
// 25 · the oddest: one bud alone in your ear is enough to read your pulse
var RZ = [330, 300, 1.7];
shot(25, still(320, 393, 1), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg; });
shot([25, 1], fly([320, 393, 1], RZ, 1.8), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg + callout("1", r.ear[0] + 60, r.ear[1] - 50, at(u, 1.2, .3), 18); });
shot([25, 2], still(RZ[0], RZ[1], RZ[2]), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg + callout("1", r.ear[0] + 60, r.ear[1] - 50, 1, 18) + check(r.ear[0] + 110, r.ear[1] + 20, .6, at(u, .3, .4), "#4f8a7a"); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: running, a bud in his ear, no watch. line 1: the phone shows the pulse. line 2: the bud never heard the heart
  var s = "";
  if (li === 0) { var r = AP.runner(250, 600, 1.25, t); s += '<path d="M0 600 H608" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 6; i++) { var x = 608 - ((t * 260 + i * 120) % 720); s += '<path d="M' + f(x) + ' 620 h40" stroke="' + INK + '" stroke-width="2" opacity=".4"/>'; } s += r.svg + inset(500, 150, 90, G("translate(-" + f(r.ear[0] * 3) + " -" + f(r.ear[1] * 3) + ") scale(3)", r.svg), ease((t - LN[0].start - .6) / .4)); }
  else if (li === 1) s += AP.phone(304, 330, 1.9, {}) + G("", AP.heart(520, 150, .5), ease((t - LN[1].start - .4) / .3));
  else s += AP.bud(200, 300, 2.2, {}) + AP.heart(470, 360, 1.1) + soundRings(250, 300, t, 1, "#8a857b") + cross(390, 300, 1.2, ease((t - LN[2].start - .5) / .4));
  return s;
};
SCENE.bumper = function (u, t) { return AP.bud(100, 100, .95, { glow: .5 + .5 * Math.abs(Math.sin(t * 6)) }); };
SCENE.outro = function (svg, u, t) {
  return G("translate(10 -40) scale(.42)", AP.skin(40, 300, 560, { light: 1 }).svg) + G("translate(0 0)", AP.graph(270, 60, 320, 150, t, { dots: 1 })) +
    callout("1", 70, 110, ease(u / .3)) + callout("2", 140, 200, ease(u / .3 - .5)) + callout("3", 300, 50, ease(u / .3 - 1)) + callout("4", 560, 50, ease(u / .3 - 1.5));
};
