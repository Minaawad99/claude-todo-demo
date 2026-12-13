// ── «إزاي جهاز الإن بودي بيعرف جواك؟» — shots. Drawings in draw.js (IB.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move (the user's rule): the frame holds dead still on one drawing for a line or two, then flies
// (eased, ~1.8 s) in onto the part being talked about and later back out. The life is in the drawing: he breathes,
// the current runs, the screen glows, the water sways.
var Z = IB, C = Z.C;
function pp() { return paper() + Z.DEFS; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }

// ── the gym scene (opening, the plates, the grips) ──
var MS = 1.38, MX = 190, MY = 720, MWR = Z.onMachine(0, 0, 1, {}).wr;
var WIDE = [320, 393, 1], SCR = [452, 352, 2.7], FEET = [320, 640, 2.3], HAND = [MX + (MWR[0] + 18) * MS, MY + (MWR[1] + 6) * MS, 3.1];
function gymScene(o) { return pp() + Z.gym(640, 786, 660, { mx: 330 }) + Z.kettlebell(60, 700, .9) + Z.kettlebell(110, 706, 1, "#2c2f33") + Z.waterBottle(585, 712, .85, { level: .8 }) + Z.onMachine(MX, MY, MS, o || {}).svg; }
// ── the body from the front (water, the current's path, the segments) ──
var BW = [320, 380, 1.45], BJ = Z.bodyFront(0, 0, 1, {}).J;
function bj(p) { return [BW[0] + p[0] * BW[2], BW[1] + p[1] * BW[2]]; }
function body(o) { return pp() + Z.bodyFront(BW[0], BW[1], BW[2], o || {}).svg; }
var ARM = bj(BJ.el[0]), LEG = bj(BJ.knee[0]), CHEST = bj([0, BJ.sh[0][1] + 40]);

// 4 · «طب الجهاز بيعمل إيه وإنت واقف عليه؟» — the gym, he stands on it, a question mark over the machine
shot(4, still(WIDE[0], WIDE[1], 1), function (u, d, t) { return gymScene({ screen: "body", k: 1 }) + G('', T("؟", 520, 230, 120, ORANGE, 800), at(u, .2, .4)); });
shot([4, 1], fly(WIDE, [330, 520, 1.5], 1.8), function (u, d, t) { return gymScene({ screen: "body", k: 1 }); });
// 5 · metal plates under the feet and in the grips, sending a current too weak to feel
shot(5, fly([330, 520, 1.5], FEET, 1.8), function (u, d, t) { return gymScene({ screen: "body", glow: .3 + .3 * Math.sin(t * 3) }); }, { tr: "in" });
shot([5, 1], still(FEET[0], FEET[1], FEET[2]), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .3 * Math.sin(t * 3) }) + label(262, 672, 220, 600, "ألواح معدن", BLUE, at(u, .1, .5), 12); });
shot([5, 2], fly(FEET, HAND, 1.8), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .4 * Math.sin(t * 3) }); });
shot([5, 3], still(HAND[0], HAND[1], HAND[2]), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .4 * Math.sin(t * 3) }) + label(HAND[0] + 8, HAND[1] - 30, HAND[0] - 70, HAND[1] - 70, "كهربا ضعيفة", ORANGE, at(u, .1, .5), 10); });
// 6 · that's why you go barefoot: the current has to touch your skin
function feetClose(o) { return pp() + Z.onMachine(-40, 700, 3.6, Object.assign({ screen: "body" }, o || {})).svg; }
shot(6, still(320, 420, 1), function (u, d, t) { return feetClose({ glow: .4 + .3 * Math.sin(t * 3) }) + chip("حافي", 470, 150, ORANGE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([6, 1], still(320, 420, 1), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var p = (t * .8 + i / 6) % 1; s += Z.spark(250 + i * 50, 655 - p * 80, 8, 1 - p); }
  return feetClose({ glow: .7 + .3 * Math.sin(t * 3) }) + s + chip("الكهربا تلمس الجلد", 360, 150, BLUE, at(u, .1, .3), 22) + check(560, 150, .7, at(u, .4, .5), OLIVE); });
// 7 · current runs through salty water, and you are mostly salty water
shot(7, still(BW[0], 393, 1), function (u, d, t) { return body({ water: .62 * at(u, .2, 2.2) }); });
shot([7, 1], fly([BW[0], 393, 1], [CHEST[0], CHEST[1] + 60, 1.8], 1.8), function (u, d, t) { return body({ water: .62 }) + chip("مية + أملاح", 320, 120, BLUE, at(u, .4, .3), 24); });
// 8 · muscle is about three quarters water: the current gets through fast
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.muscleBlock(350, 390, 1.0, { water: at(u, .1, .8), cur: at(u, .8, .5) }) + label(230, 330, 150, 170, "عضلة", C.MUS, at(u, .2, .5), 22); }, { tr: "fade" });
shot([8, 1], fly([320, 393, 1], [250, 400, 1.5], 1.8), function (u, d, t) { return pp() + Z.muscleBlock(350, 390, 1.0, { water: 1, cur: 1 }) + label(230, 330, 150, 170, "عضلة", C.MUS, 1, 22) + chip("75% مية", 300, 560, BLUE, at(u, .6, .3), 22); });
// 9 · fat is almost dry: the current gets stuck in it
shot(9, still(320, 393, 1), function (u, d, t) { return pp() + Z.fatTissue(320, 393, 1, { w: 640, h: 786, cur: at(u, .4, .5) }); }, { tr: "fade" });
shot([9, 1], fly([320, 393, 1], [200, 300, 1.5], 1.8), function (u, d, t) { return pp() + Z.fatTissue(320, 393, 1, { w: 640, h: 786, cur: 1 }) + chip("مية قليلة", 200, 420, ORANGE, at(u, .5, .3), 22); });
// 10 · like a car on asphalt and a car stuck in sand
shot(10, still(320, 393, 1), function (u, d, t) { return pp() + Z.carRoads(320, 300, 1) + check(560, 190, .8, at(u, .4, .5), OLIVE); }, { tr: "fade" });
shot([10, 1], fly([320, 393, 1], [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + Z.carRoads(320, 300, 1) + check(560, 190, .8, 1, OLIVE) + cross(560, 470, .8, at(u, .8, .5)); });
// 11 · the machine measures how much the current slowed, hand to foot
shot(11, still(BW[0], 393, 1), function (u, d, t) { return body({ path: ["ra", "tr", "rl"], k: at(u, .2, 2.2), ghost: .9 }); }, { tr: "fade" });
shot([11, 1], still(BW[0], 393, 1), function (u, d, t) { return body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 }) + label(bj(BJ.wr[0])[0], bj(BJ.wr[0])[1], 120, 610, "من إيدك", BLUE, at(u, .1, .5), 22) + label(bj(BJ.ankle[0])[0], bj(BJ.ankle[0])[1], 150, 720, "لرجلك", BLUE, at(u, .6, .5), 22); });
// 12 · the link in the bio (the shared hook), over the current's path
function pathScene(t) { return body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 }); }
shot(12, still(BW[0], 393, 1), function (u, d, t) { return LINKHOOK.frame(pathScene(t), u, { phase: "in" }); });
// 13 · back to the machine: why a number for each arm and leg?
shot(13, still(BW[0], 393, 1), function (u, d, t) { return LINKHOOK.frame(pathScene(t), u, { phase: "out" }); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.screenFront(320, 380, 1.15, { k: 1 }) + T("؟", 320, 700, 90, ORANGE, 800); }, { tr: "fade" });
// 14 · it keeps switching the path: right arm, left arm, the legs, the trunk
var ROUTES = [["ra", "tr", "rl"], ["la", "trl", "ll"], ["rl", "ll"], ["ra", "la"]];
shot(14, still(BW[0], 393, 1), function (u, d, t) { var i = Math.min(3, Math.floor(u / Math.max(.8, d / 4))); return body({ path: ROUTES[i], k: 1, ghost: .9 }) + chip("سكة " + (i + 1), 520, 120, BLUE, 1, 22); }, { tr: "fade" });
// 15 · so it knows your right arm has more muscle than the left
shot(15, still(BW[0], 393, 1), function (u, d, t) { return body({ seg: at(u, 0, .6) }) + chip("الدراع اليمين 3.6", 160, 160, "#c0544a", at(u, .5, .3), 20) + chip("الشمال 3.3", 500, 160, "#d9766a", at(u, .9, .3), 20); }, { tr: "fade" });
shot([15, 1], fly([BW[0], 393, 1], [ARM[0] + 40, ARM[1], 1.8], 1.8), function (u, d, t) { return body({ seg: 1 }) + chip("الدراع اليمين 3.6", 160, 160, "#c0544a", 1, 20) + chip("الشمال 3.3", 500, 160, "#d9766a", 1, 20); });
// 16 · is that water inside the cells or outside them?
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }) + T("جوه؟", 200, 120, 44, BLUE, 800) + T("برا؟", 460, 120, 44, BLUE, 800); }, { tr: "fade" });
// 17 · a cell is a balloon full of water, and its skin blocks the slow current
shot(17, fly([320, 393, 1], [320, 393, 1.6], 1.8), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }); });
shot([17, 1], still(320, 393, 1.6), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }) + label(320, 365, 240, 260, "بالونة مية", OLIVE, at(u, .1, .5), 14) + label(375, 393, 420, 300, "الغشا", ORANGE, at(u, .6, .5), 14); });
// 18 · slow waves go round, fast ones go through: the difference is the water inside
shot(18, fly([320, 393, 1.6], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "slow", k: at(u, .3, 2) }) + chip("بطيئة", 140, 110, ORANGE, at(u, .3, .3), 22); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "both", k: 1, k2: at(u, .1, 1.6) }) + chip("بطيئة", 140, 110, ORANGE, 1, 22) + chip("سريعة", 500, 690, BLUE, at(u, .1, .3), 22); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "both", k: 1, k2: 1 }) + chip("الفرق = المية اللي جوه", 320, 690, BLUE, at(u, .1, .3), 22); });
// 19 · so the machine really measures one thing: water
shot(19, still(320, 393, 1), function (u, d, t) { return pp() + Z.screenFront(320, 340, 1.15, { show: "water", k: 1 }) + chip("بيقيس المية بس", 320, 680, BLUE, at(u, .5, .3), 26); }, { tr: "fade" });
// 20 · from water: the fat-free weight; subtracted from the scale… the rest is written as fat
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 1 + Math.floor(at(u, .2, 1.6) * 1.99), brace: u > 1.4 }); }, { tr: "fade" });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 3, brace: 1 }) + chip("الباقي = دهون", 320, 110, ORANGE, at(u, .2, .3), 24); });
// 21 · drink a bottle first: the scale feels it, the current doesn't, it's still in your stomach… so it counts as fat
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .2 + .55 * at(u, .2, 2) }) + Z.waterBottle(130, 650, 1.3, { level: .8 - .5 * at(u, .2, 2), rot: -20 }); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .75 }) + Z.waterBottle(130, 650, 1.3, { level: .3, rot: -20 }) + Z.lcdNum(480, 130, 1, "+1.0 kg", ORANGE) + chip("الميزان حس", 480, 220, OLIVE, at(u, .2, .3), 20); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .75 }) + Z.lcdNum(480, 130, 1, "+1.0 kg", ORANGE) + chip("الكهربا لأ", 480, 220, BLUE, at(u, .1, .3), 20) + cross(600, 220, .5, at(u, .3, .4)) + label(330, 420, 140, 300, "لسه في المعدة", BLUE, at(u, .6, .5), 22); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 3, brace: 1 }) + chip("+1 kg دهون؟!", 320, 110, ORANGE, at(u, .1, .3), 24); }, { tr: "fade" });
// 22 · many think the number is as exact as a scale. No.
shot(22, still(320, 393, 1), function (u, d, t) { var j = Math.floor(t * 3); return pp() + Z.screenFront(320, 360, 1.15, { vals: { mus: 34.2 + (j % 3) * .4, fat: 18.6 + ((j + 1) % 3) * .5, wat: 44.1 - (j % 2) * .6 }, k: 1 }) + cross(320, 690, 1.2, at(u, 1, .5)); }, { tr: "fade" });
// 23 · food, water and training shift it: measure in the morning, before eating
function plate() { var g = '<ellipse rx="52" ry="20" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><ellipse rx="36" ry="12" fill="none" stroke="#d6ccb5" stroke-width="1.6"/><ellipse cx="-12" cy="-6" rx="16" ry="9" fill="#d9a441" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="14" cy="-4" rx="14" ry="8" fill="#7d8f45" stroke="' + INK + '" stroke-width="1.6"/>'; return g; }
function sunrise(t) { var s = '<path d="M-60 20 H60" stroke="' + INK + '" stroke-width="3"/><path d="M-34 20 A34 34 0 0 1 34 20 Z" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>'; for (var r = 0; r < 7; r++) { var a = Math.PI + r * Math.PI / 6; s += '<path d="M' + f(Math.cos(a) * 44) + ' ' + f(20 + Math.sin(a) * 44) + ' L' + f(Math.cos(a) * 56) + ' ' + f(20 + Math.sin(a) * 56) + '" stroke="#c9962a" stroke-width="4" stroke-linecap="round"/>'; } return s; }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + iconBox(130, 250, 170, plate(), at(u, .1, .3)) + iconBox(320, 250, 170, Z.waterBottle(0, 60, .8, { level: .8 }), at(u, .5, .3)) + iconBox(510, 250, 170, Z.dumbbell(-36, 0, 1.3, 54), at(u, .9, .3)) +
  G('', T("بيغيّروا الرقم", 320, 420, 34, ORANGE, 800), at(u, 1.3, .3)); }, { tr: "fade" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + iconBox(130, 250, 170, plate()) + iconBox(320, 250, 170, Z.waterBottle(0, 60, .8, { level: .8 })) + iconBox(510, 250, 170, Z.dumbbell(-36, 0, 1.3, 54)) + cross(130, 250, 1, at(u, .1, .4)) +
  iconBox(320, 560, 220, sunrise(t), at(u, .3, .3)) + chip("الصبح على الريق", 320, 720, OLIVE, at(u, .6, .3), 24) + check(470, 720, .7, at(u, .9, .5), OLIVE); });
// 24 · in short: current, runs through water, sticks in fat, and from water it works out the rest
var STEPS = [["كهربا", BLUE], ["تجري في المية", BLUE], ["تتزنق في الدهن", ORANGE], ["يحسب الباقي", OLIVE]];
shot(24, still(BW[0], 393, 1), function (u, d, t) { var n = Math.min(4, 1 + Math.floor(u / Math.max(.7, d / 4))), s = body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 });
  for (var i = 0; i < n; i++) s += chip(STEPS[i][0], i % 2 ? 500 : 140, 150 + i * 150, STEPS[i][1], i === n - 1 ? at(u - i * Math.max(.7, d / 4), 0, .3) : 1, 20); return s; }, { tr: "out" });
// 25 · oddest: the trunk is half your weight, but only a tenth of the resistance
shot(25, still(BW[0], 393, 1), function (u, d, t) { return body({ seg: .9 }) + chip("الوسط = 50% من وزنك", 320, 110, BLUE, at(u, .2, .3), 22); }, { tr: "fade" });
shot([25, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.tube(80, 220, 1, 480, 26, { cur: 1, speed: .25 }) + Z.tube(220, 520, 1, 200, 120, { cur: 1, speed: 1 }) + chip("دراع: رفيع وطويل", 320, 140, ORANGE, at(u, .1, .3), 22) + chip("وسط: عريض وقصير", 320, 700, BLUE, at(u, .4, .3), 22); }, { tr: "fade" });
shot([25, 2], fly([320, 393, 1], [320, 520, 1.4], 1.8), function (u, d, t) { return pp() + Z.tube(80, 220, 1, 480, 26, { cur: 1, speed: .25 }) + Z.tube(220, 520, 1, 200, 120, { cur: 1, speed: 1 }) + chip("وسط: عريض وقصير", 320, 700, BLUE, 1, 22) + chip("10% بس من التعطيل", 320, 330, ORANGE, at(u, .6, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the gym and the man on the machine. line 1: the screen with muscle and fat, a thigh cut. line 2: fat it never saw
  var s = Z.DEFS;
  if (li === 0) s += '<g transform="translate(-16 -63) scale(1)">' + Z.gym(640, 786, 660, { mx: 330 }) + Z.kettlebell(60, 700, .9) + Z.kettlebell(110, 706, 1, "#2c2f33") + Z.waterBottle(585, 712, .85, { level: .8 }) + Z.onMachine(MX, MY, MS, { screen: "body", k: 1, glow: .25 + .25 * Math.sin(t * 3) }).svg + '</g>';
  else if (li === 1) { var k = clamp((t - LN[1].start) / 1.6); s += Z.screenFront(304, 190, .95, { k: k }) + Z.thighCut(304, 500, .85, { cur: .8 }) + '<g>' + label(240, 460, 90, 600, "عضل", C.MUS, 1, 24) + label(420, 560, 520, 630, "دهون", "#a77a12", 1, 24) + '</g>'; }
  else s += Z.fatTissue(304, 330, 1, { w: 608, h: 660, r: 54 }) + Z.eyeCross(304, 320, 1.4 + .05 * Math.sin(t * 2)) + chip("ولا جرام", 304, 600, ORANGE, clamp((t - LN[2].start) / .3), 28);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.grip(88, 30, 3.2, 90 + 6 * Math.sin(t * 2), { glow: .5 + .4 * Math.sin(t * 4) }).svg; };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.onMachine(20, 268, .9, { screen: "body", glow: .4 }).svg + Z.muscleBlock(470, 80, .32, { cur: 1 }) + Z.fatTissue(470, 210, .5, { w: 220, h: 120, r: 26 }) +
    callout("1", 60, 250, ease(u / .3)) + callout("2", 250, 120, ease(u / .3 - .5)) + callout("3", 360, 60, ease(u / .3 - 1)) + callout("4", 360, 210, ease(u / .3 - 1.5));
};
