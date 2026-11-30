// ── «أزمة القلب» — shots. Drawings in draw.js (HA.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing, then flies (~1.8 s) onto the part being talked about.
// Life inside the drawing: the heart beats, blood runs in the arteries, pain marks flicker, he breathes and blinks.
var FL = 740, S = 1.45, MX = 300, HY = FL - 208 * S;            // the man standing in his living room
var W = [320, 393, 1], CHEST = [MX + 20, HY - 70 * S, 2.1], FACE = [MX, HY - 160 * S, 2.3];
var HX = 320, HYY = 470, HS = 1.2, HEART = [320, 393, 1];       // the big heart
var CLOT = HA.heartAt(HX, HYY, HS, HA.CLOTP), CZ = [CLOT[0], CLOT[1] + 20, 1.9];
var WOMAN = { base: "woman", colors: { shirt: "#9fb7c3", shirtD: "#7f97a6" } };

function life(t, o) {   // breathing, a small head sway, blinks
  o.breath = (Math.sin(t * 1.9) + 1) / 2; o.head = Object.assign({ tilt: 0 }, o.head || {}); o.head.tilt += 1.5 * Math.sin(t * .9);
  o.face = Object.assign({ eyes: 1 }, o.face || {}); if ((t * 1000) % 3400 < 120 && o.face.eyes > .3) o.face.eyes = .05; return o;
}
// the man standing with his hand pressed on his chest, in pain (front view)
function manPain(x, y, s, t, o) {
  o = o || {};
  var p = life(t, { x: x, y: y, s: s, legs: "stand", lean: o.lean || -2, slump: o.slump == null ? .25 : o.slump, outfit: o.outfit || "home",
    head: { tilt: o.tilt == null ? 6 : o.tilt, turn: o.turn || 0, nod: o.nod || 0 },
    face: o.face || { eyes: .75, brows: "worried", mouth: "frown" },
    arms: o.arms || [{ to: [x + 18 * s, y - 92 * s], hand: "flat", bend: 1, front: true, rot: -20 },
                      { to: [x + 52 * s, y + 4 * s], hand: "relaxed", bend: -1 }] });
  return PERSON.front(p);
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function stepChip(n, x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-92" y="-30" width="184" height="60" rx="10" fill="' + INK + '"/>' + T("خطوة", 24, 12, 28, "#fbf8f1", 800) + '<circle cx="-54" cy="0" r="22" fill="' + ORANGE + '" stroke="#fbf8f1" stroke-width="2"/>' + N(n, -54, 11, 30, "#fbf8f1")); }
function chunkT(line, c) { var l = LN[line]; return l.start + (l.end - l.start) * (window.CHUNKS[line][c] || 0); }
function roomMan(t, o, door) { return paper() + HA.room(FL, door == null ? 0 : door) + manPain(MX, HY, S, t, o).svg; }
function bigHeart(o) { return paper() + HA.heart(HX, HYY, HS, o); }
function head2(x, y, s, fc) { var t = window.__t; return PERSON.head([x, y + 2 * Math.sin(t * 1.6)], s, 3 * Math.sin(t * 1.1), { face: fc, _of: {} }, PERSON.colors); }

// 4 · «طب إيه اللي بيحصل جوه؟» — the man, and his heart glowing through his chest
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  var m = manPain(MX, HY, S, t), c = [MX + 12 * S, HY - 84 * S];
  return paper() + HA.room(FL, 0) + m.svg + G("", HA.heart(c[0], c[1], .2, {}), at(u, .1, .4)) + T("؟", 520, 230, 140, ORANGE, 800);
});
// 5 · the heart is a muscle, fed by small arteries wrapped round it
shot(5, fly(W, HEART, 1.2), function (u, d, t) { return paper() + appear(at(u, 0, .6), HA.heart(HX, HYY, HS, {})) + label(HX - 100 * HS, HYY + 30 * HS, 70, 640, "عضلة", OLIVE, at(u, .6, .5), 22); });
shot([5, 1], still(HEART[0], HEART[1], HEART[2]), function (u, d, t) {
  var a = HA.heartAt(HX, HYY, HS, [50, 40]); return bigHeart({ hi: "all" }) + label(a[0], a[1], 560, 650, "شرايين", ORANGE, at(u, .2, .5), 22);
});
// 6 · a clot blocks one of them; the part after it is left without blood
shot(6, still(HEART[0], HEART[1], HEART[2]), function (u, d, t) { return bigHeart({ hi: "lad", block: .3 + .7 * at(u, .2, d) }); });
shot([6, 1], fly(HEART, CZ, 1.8), function (u, d, t) { return bigHeart({ block: 1 }) + label(CLOT[0] - 8, CLOT[1] - 4, CLOT[0] - 80, CLOT[1] - 60, "جلطة", ORANGE, at(u, .8, .5), 13); });
shot([6, 2], still(CZ[0], CZ[1], CZ[2]), function (u, d, t) {
  var a = HA.heartAt(HX, HYY, HS, [70, 60]); return bigHeart({ block: 1, dead: .35 * at(u, .2, d) }) + label(CLOT[0] - 8, CLOT[1] - 4, CLOT[0] - 80, CLOT[1] - 60, "جلطة", ORANGE, 1, 13) +
    label(a[0], a[1], a[0] - 30, a[1] + 110, "من غير دم", ORANGE, at(u, .6, .5), 13);
});
// 7 · like a garden hose someone steps on: the plant at its end wilts
shot(7, still(320, 430, 1), function (u, d, t) { return paper() + HA.hose({ press: at(u, .3, .8) }) + iconBox(540, 120, 140, HA.heart(0, 10, .32, { block: 1 }), at(u, .2, .3)); });
shot([7, 2], still(320, 430, 1), function (u, d, t) { return paper() + HA.hose({ press: 1, wilt: at(u, .1, 1.3) }) + iconBox(540, 120, 140, HA.heart(0, 10, .32, { block: 1, dead: .6 }), 1); });
// 8 · after about half an hour that muscle starts dying, bit by bit
shot(8, still(320, 393, 1), function (u, d, t) {
  return bigHeart({ block: 1, dead: .35 + .65 * at(u, .8, d + 1.2) }) + G("", HA.stopwatch(100, 130, 56, .5 * at(u, .1, 1.6)) + T("نص ساعة", 100, 222, 24, ORANGE, 800), at(u, 0, .3));
});
// 9 · how do I know it's a heart attack?
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return roomMan(t) + T("؟", 520, 230, 140, ORANGE, 800); });
// 10 · the signs, one by one on him: pressure on the chest, pain to the arm, jaw or back, cold sweat, nausea
function signs(t, n, o) {
  var m = manPain(MX, HY, S, t, o), J = m.joints, s = m.svg, h = J.head, c = [MX + 12 * S, HY - 84 * S];
  if (n >= 0) s += HA.zap(c[0] + 10, c[1], 1, 0, 1.3);
  if (n >= 1) s += HA.zap(J.el[1][0] + 8, J.el[1][1] + 10, 1, 60, 1.1) + HA.zap(J.wr[1][0], J.wr[1][1] - 10, .8, 80, .9);
  if (n >= 2) s += HA.zap(h[0] + 22, h[1] + 32, 1, 40, .9) + HA.zap(h[0] - 40, h[1] + 80, .9, -60, .9);
  if (n >= 3) s += HA.sweat(h[0] + 34, h[1] - 20, 1) + HA.sweat(h[0] - 30, h[1] - 10, 1);
  return s;
}
var SIGN = ["ضغط على الصدر", "الدراع", "الفك والضهر", "عرق ساقع", "ترجيع"];
function signList(t, n) { var s = ""; for (var i = 0; i <= n; i++) s += chip(SIGN[i], 110, 120 + i * 58, i === n ? ORANGE : "#6d6a64", at(t - chunkT(10, i), 0, .3), 18); return s; }
shot(10, fly(W, [MX + 40, HY - 80, 1.4], 1.8), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 0); });
shot([10, 1], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 1); });
shot([10, 2], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 2); });
shot([10, 3], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 3, { face: { eyes: .6, brows: "worried", mouth: "open" } }); });
shot([10, 4], fly([MX + 40, HY - 80, 1.4], W, 1.8), function (u, d, t) {
  var x = MX, y = HY, s = S; return paper() + HA.room(FL, 0) + signs(t, 3, { face: { eyes: .5, brows: "worried", mouth: "frown", tired: true }, nod: .2,
    arms: [{ to: [x + 18 * s, y - 92 * s], hand: "flat", bend: 1, front: true, rot: -20 }, { to: [x - 4 * s, y - 40 * s], hand: "flat", bend: -1, front: true, rot: 200 }] });
});
hud([10, 0], 11, function (u, t) { var l = LN[10], n = 0; for (var i = 0; i < 5; i++) if (t >= chunkT(10, i)) n = i; return signList(t, n); });
// 11 · in women the signs are often quieter: sudden tiredness, breathlessness, pain between the shoulder blades
function woman(t, fc, arms) {
  var x = 330, y = HY, s = S; return PERSON.front(life(t, { x: x, y: y, s: s, legs: "stand", outfit: WOMAN, slump: .45, lean: 0, head: { tilt: 8 }, face: fc || { eyes: .5, brows: "worried", mouth: "neutral", tired: true },
    arms: arms || [{ to: [x - 50 * s, y + 4 * s], hand: "relaxed", bend: 1 }, { to: [x + 50 * s, y + 4 * s], hand: "relaxed", bend: -1 }] }));
}
var W2 = ["تعب مفاجئ", "نهجان", "بين لوحين الكتف"];
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.room(FL, 0) + appear(at(u, 0, .5), woman(t).svg); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.room(FL, 0) + woman(t).svg + chip(W2[0], 140, 140, ORANGE, at(u, 0, .3), 18); });
shot([11, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = woman(t, { eyes: .5, brows: "worried", mouth: "open", tired: true }), h = m.joints.head, s = "";
  for (var i = 0; i < 3; i++) { var k = (t * 1.6 + i / 3) % 1; s += G("", '<path d="M' + f(h[0] + 40 + k * 40) + ' ' + f(h[1] + 40 + i * 8) + ' q12 -6 24 0" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-linecap="round"/>', 1 - k); }
  return paper() + HA.room(FL, 0) + m.svg + s + chip(W2[0], 140, 140, "#6d6a64", 1, 18) + chip(W2[1], 140, 198, BLUE, at(u, 0, .3), 18);
});
shot([11, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = woman(t), sh = m.joints.sh;
  var back = PERSON.side(life(t, { x: 0, y: 0, s: 1.0, dir: -1, outfit: WOMAN, legs: [{ hip: 0, knee: 0 }, { hip: 0, knee: 0 }], face: { eyes: .5, brows: "worried" } }));
  return paper() + HA.room(FL, 0) + m.svg + chip(W2[0], 140, 140, "#6d6a64", 1, 18) + chip(W2[1], 140, 198, "#6d6a64", 1, 18) + chip(W2[2], 140, 256, ORANGE, at(u, 0, .3), 18) +
    inset(520, 200, 92, '<g transform="translate(10 115)">' + back.svg + '</g>' + HA.zap(30, 0, 1, 90, .9), at(u, .2, .3));
});
// 12 · step 1: call the ambulance on 123 at once, and don't drive yourself
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, at(u, 0, .3)) + HA.phone(320, 440, 1.3, { k: 0 }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, 1) + HA.phone(320, 440, 1.3, { k: at(u, .1, 1.6), call: u > 1.7 }); });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, 1) + HA.phone(180, 440, .8, { k: 1, call: true }) + HA.car(450, 470, 1) + cross(450, 440, 1.4, at(u, .2, .5)); });
// 13 · if you were wrong, no harm: a mistake here is much cheaper than a delay
shot(13, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .4, 1.4), clock = HA.stopwatch(0, -20, 34, (t * .2) % 1), oops = T("؟", 0, 0, 60, INK, 800);
  return paper() + HA.balance(320, 300, 1.2, k, oops, clock) + G("", T("غلطان", 140, 620, 28, INK, 800) + T("التأخير", 500, 620, 28, ORANGE, 800), at(u, 1.2, .3));
});
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var clock = HA.stopwatch(0, -20, 34, (t * .2) % 1), oops = T("؟", 0, 0, 60, INK, 800);
  return paper() + HA.balance(320, 300, 1.2, 1, oops, clock) + T("غلطان", 140, 620, 28, INK, 800) + T("التأخير", 500, 620, 28, ORANGE, 800) + check(140, 680, .9, at(u, .2, .4), OLIVE) + cross(500, 680, .8, at(u, .8, .4));
});
// 14 · the cliffhanger: «there's a small pill in your house that can make a big difference» — the medicine cabinet,
//      its door opening on a glowing bottle we can't read yet
function cabinet(t, open, reveal) {
  var g = '<rect x="-600" y="-600" width="1840" height="1600" fill="#e9e0cb"/><rect x="-600" y="-600" width="1840" height="1600" fill="url(#grid)" opacity=".6"/>';
  var b = HA.beat(t), glow = .35 + .35 * b;
  g += '<rect x="150" y="220" width="340" height="400" fill="#b48a5e" stroke="' + INK + '" stroke-width="3"/><rect x="170" y="240" width="300" height="360" fill="#6b5640" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="320" cy="440" r="' + f(110 + 20 * b) + '" fill="#ffe08a" opacity="' + f(glow * open) + '" filter="url(#soft)"/>';
  g += '<rect x="170" y="400" width="300" height="12" fill="#8f6b48" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G("", '<rect x="196" y="350" width="40" height="50" rx="4" fill="#8aa4bd" stroke="' + INK + '" stroke-width="1.6"/><rect x="404" y="330" width="44" height="70" rx="4" fill="#d8ccae" stroke="' + INK + '" stroke-width="1.6"/>', open);
  g += G("", reveal > 0 ? appear(reveal, HA.bottle(320, 520, .55)) : '<path d="M290 470 h60 v110 h-60 Z" fill="#2a2016" opacity=".85"/>' + T("؟", 320, 550, 54, "#ffe08a", 800), open);
  var w = 300 * (1 - .82 * open);
  g += '<path d="M470 240 L' + f(470 - w) + ' ' + f(240 - 26 * open) + ' L' + f(470 - w) + ' ' + f(600 + 26 * open) + ' L470 600 Z" fill="#c79c6c" stroke="' + INK + '" stroke-width="2.6"/>' +
       '<circle cx="' + f(470 - w + 18 * (1 - open)) + '" cy="420" r="7" fill="#e2c26a" stroke="' + INK + '" stroke-width="1.6"/>';
  return g;
}
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return cabinet(t, at(u, .3, 1.4), 0); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cabinet(t, 1, 0) + HA.stopwatch(110, 150, 50, (t * .3) % 1); });
// 15 · the bio line: the cabinet keeps glowing behind, a yellow pill «اللينك في البايو ↑» near the top
shot(15, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = pop(at(u, .3, .4)), bob = 4 * Math.sin(t * 3);
  return cabinet(t, 1, 0) + HA.stopwatch(110, 150, 50, (t * .3) % 1) + G('translate(320 ' + f(110 + bob) + ') scale(' + f(k) + ')', '<rect x="-150" y="-34" width="300" height="68" rx="34" fill="#f2c230" stroke="' + INK + '" stroke-width="2.6"/>' + T("اللينك في البايو ↑", 0, 12, 32, "#1a1a1a", 900));
});
// 16 · back to the heart: step 2 is that pill — if you're not allergic to aspirin and don't take a blood thinner…
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, at(u, 0, .3)) + HA.bottle(320, 440, 1.5); });
function cond(txt, y, k) { return G("", '<rect x="90" y="' + (y - 28) + '" width="460" height="56" rx="10" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 530, y + 9, 24, INK, 800, "start") + '<rect x="110" y="' + (y - 18) + '" width="36" height="36" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + check(128, y, .6, at(k, .3, .4), OLIVE), at(k, 0, .3)); }
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, 1) + HA.bottle(320, 330, 1) + cond("مش عندك حساسية منه", 560, u); });
shot([16, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, 1) + HA.bottle(320, 330, 1) + cond("مش عندك حساسية منه", 560, 2) + cond("مش بتاخد دوا سيولة", 650, u); });
// 15 · chew one aspirin, about 300 mg; don't swallow it whole
shot(17, still(W[0], W[1], W[2]), function (u, d, t) {
  var ch = Math.sin(t * 9) > 0; return paper() + head2(320, 300, 5, { eyes: .8, brows: "worried", mouth: ch ? "open" : "neutral" }) + HA.pill(320, 640, .9, { crush: at(u, .8, 1) }) + numBox("300 mg", 320, 740, at(u, .3, .3), 26);
});
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.pill(320, 380, 1.6) + T("صحيحة", 320, 520, 34, INK, 800) + cross(320, 380, 1.8, at(u, .2, .5)); });
// 16 · why chew? it reaches the blood much faster and stops the clot from growing
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .3 + .25 * at(u, 0, d), stuck: .3 + .4 * at(u, 0, d) }) + T("؟", 540, 170, 110, ORANGE, 800); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .55, stuck: .7, asp: at(u, .1, .6) }) + chip("أسرع", 150, 170, ORANGE, at(u, .3, .3), 24) + arrow(240, 170, 420, 170, ORANGE, 5, at(u, .5, .4)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .55, stuck: .7, asp: 1 }) + label(330, 400, 250, 200, "الجلطة وقفت", OLIVE, at(u, .2, .5), 22); });
// 17 · step 3: sit half up, back against the wall, knees bent (side view)
var SX = 190, SFL = 700, SIT_TILT = 14;
function sitting(t, o) {
  o = o || {}; var p = life(t, { x: SX, y: SFL - 24, s: 1.25, dir: 1, lean: -12, outfit: "home", legs: [{ hip: 112, knee: 118, ankle: 10 }, { hip: 104, knee: 112, ankle: 10 }],
    arms: [{ sh: 30, el: 40, hand: "relaxed" }, { sh: 34, el: 48, hand: "relaxed" }], face: o.face || { eyes: .7, brows: "worried", mouth: "neutral" }, head: { tilt: SIT_TILT } });
  return PERSON.side(p);
}
function wall() { return paper() + '<rect x="-600" y="-600" width="1840" height="' + (SFL + 600) + '" fill="#e9e0cb"/><rect x="-600" y="' + SFL + '" width="1840" height="600" fill="#e3d7bd"/>' + HA.line([[-600, SFL], [1240, SFL]], INK, 2.4) + '<rect x="40" y="-600" width="90" height="' + (SFL + 600) + '" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return wall() + appear(at(u, 0, .5), sitting(t).svg) + stepChip("3", 320, 120, at(u, 0, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return wall() + sitting(t).svg + stepChip("3", 320, 120, 1) + label(150, 420, 120, 250, "ضهرك على الحيطة", OLIVE, at(u, 0, .5), 20); });
shot([19, 3], fly(W, [360, 560, 1.4], 1.8), function (u, d, t) { return wall() + sitting(t).svg + stepChip("3", 320, 120, 1) + label(150, 420, 120, 250, "ضهرك على الحيطة", OLIVE, 1, 20) + label(400, 560, 520, 430, "ركبك مثنية", OLIVE, at(u, .4, .5), 18); });
// 18 · don't lie flat; loosen the belt and collar; leave the door open for the ambulance
shot(20, fly([360, 560, 1.4], W, 1.8), function (u, d, t) {
  var lie = PERSON.side(life(t, { x: 0, y: 0, s: .42, rot: -90, outfit: "home", face: { eyes: .6 } }));
  return wall() + sitting(t).svg + iconBox(520, 160, 170, '<g transform="translate(-10 40)">' + lie.svg + '</g>' + cross(0, 0, 1.1, at(u, .5, .5)), at(u, .2, .3));
});
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = sitting(t), h = m.joints.head; return wall() + m.svg + label(SX + 14, SFL - 60, 420, 640, "فك الحزام", OLIVE, at(u, 0, .5), 20) + label(h[0] + 6, h[1] + 52, 440, 300, "والياقة", OLIVE, at(u, .4, .5), 20); });
shot([20, 2], fly(W, [380, 393, .82], 1.8), function (u, d, t) {
  return paper() + HA.room(SFL, at(u, .6, 1.4), 470) + '<rect x="40" y="-600" width="90" height="' + (SFL + 600) + '" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.4"/>' + sitting(t).svg + label(560, 450, 640, 300, "مفتوح", BLUE, at(u, 1.6, .5), 22);
});
// 19 · then don't move at all; every step makes the heart work harder
shot(21, still(W[0], W[1], W[2]), function (u, d, t) {
  var walk = PERSON.side(life(t, Object.assign({ x: 0, y: 0, s: .32, dir: 1, outfit: "home" }, PERSON.walkPose(t * 4, 1))));
  return wall() + sitting(t, { face: { eyes: .2, brows: "neutral", mouth: "neutral" } }).svg + iconBox(520, 160, 170, '<g transform="translate(0 0)">' + walk.svg + '</g>' + cross(0, 0, 1.1, at(u, .4, .5)), at(u, .1, .3));
});
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return wall() + sitting(t, { face: { eyes: .2, brows: "neutral", mouth: "neutral" } }).svg + iconBox(520, 160, 170, HA.heart(0, 14, .36, {}), at(u, 0, .3)) + chip("بيتعب", 520, 290, ORANGE, at(u, .4, .3), 20);
});
// 20 · many think coughing hard over and over will save your heart — no
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var cough = Math.sin(t * 7) > .2, s = "";
  for (var i = 0; i < 3; i++) { var k = (t * 2 + i / 3) % 1; s += G("", '<path d="M' + f(MX + 40 + k * 70) + ' ' + f(HY - 150 * S + i * 14) + ' q14 -8 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>', 1 - k); }
  return roomMan(t, { face: { eyes: cough ? .2 : .7, brows: "worried", mouth: cough ? "open" : "frown" }, nod: cough ? .15 : 0 }) + s + chip("كحّ جامد", 470, 160, "#6d6a64", at(u, .3, .3), 22);
});
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return roomMan(t) + chip("كحّ جامد", 470, 160, "#6d6a64", 1, 22) + cross(470, 160, 1.3, at(u, 0, .5)); });
// 21 · coughing has no evidence behind it, and wastes the ambulance's time
shot(23, still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + '<rect x="90" y="220" width="460" height="230" rx="18" fill="#e3efd9" stroke="' + INK + '" stroke-width="2.4"/>' + T("انشر الرسالة دي…", 525, 280, 24, INK, 800, "start") + T("كحّ جامد كل ثانيتين", 525, 330, 24, INK, 700, "start") + T("هيشغّل قلبك!", 525, 380, 24, INK, 700, "start") +
    cross(320, 335, 2.4, at(u, .3, .6)) + G("", T("ملهاش أي دليل", 320, 560, 38, ORANGE, 800), at(u, .9, .3));
});
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.phone(320, 400, 1.2, { k: 1, call: true }) + HA.stopwatch(500, 640, 60, (t * .25) % 1) + T("كل ثانية بتفرق", 320, 720, 28, ORANGE, 800); });
// 22 · bottom line: call, chew, sit, stay still — four numbered boxes
var REC = [[180, 230], [460, 230], [180, 560], [460, 560]];
function recap(t, n) {
  var b = [HA.phone(0, 0, .55, { k: 1 }), HA.pill(0, 0, .8, {}) + HA.bottle(0, -40, .4).replace("", ""), sitting(t).svg.replace(/^/, ""), ""];
  var s = paper();
  for (var i = 0; i < 4; i++) {
    var k = at(t - chunkT(24, Math.min(3, i + 1)) - (i === 3 ? .7 : 0), 0, .3), x = REC[i][0], y = REC[i][1];
    var art = i === 0 ? HA.phone(0, 0, .55, { k: 1 }) : i === 1 ? HA.pill(0, 10, .9, {}) : i === 2 ? '<g transform="translate(-' + f((SX + 70) * .38) + ' -' + f((SFL - 150) * .38) + ') scale(.38)">' + sitting(t).svg + '</g>' : '<g transform="translate(-' + f((SX + 70) * .38) + ' -' + f((SFL - 150) * .38) + ') scale(.38)">' + sitting(t, { face: { eyes: .2 } }).svg + '</g>' + T("ثابت", 0, 128, 24, ORANGE, 800);
    s += G("", '<rect x="' + (x - 125) + '" y="' + (y - 145) + '" width="250" height="290" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + G('translate(' + x + ' ' + y + ')', art) + callout(String(i + 1), x - 105, y - 125, 1, 18), k);
  }
  return s;
}
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return recap(t); });
// 23 · the oddest: about one heart attack in five passes without its owner feeling it at all
function oneIn5(k) { return appear(k, N("1", 410, 170, 70, ORANGE) + T("من", 320, 160, 44, ORANGE, 800) + N("5", 230, 170, 70, ORANGE)); }
var H5 = [[120, 300], [320, 300], [520, 300], [220, 520], [420, 520]];
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { var s = paper(); H5.forEach(function (p, i) { s += appear(at(u, .1 + i * .15, .3), HA.heart(p[0], p[1], .45, {})); }); return s; });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper(); H5.forEach(function (p, i) { s += i === 4 ? HA.heart(p[0], p[1], .45, { block: 1, dead: .6 }) : dim(at(u, .2, .4), HA.heart(p[0], p[1], .45, {})); });
  return s + G("", '<circle cx="420" cy="520" r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>', at(u, .2, .4)) + oneIn5(at(u, .4, .4));
});
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper(); H5.forEach(function (p, i) { s += i === 4 ? HA.heart(p[0], p[1], .45, { block: 1, dead: .6 }) : dim(1, HA.heart(p[0], p[1], .45, {})); });
  return s + '<circle cx="420" cy="520" r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>' + oneIn5(1) + chip("من غير أعراض", 220, 690, INK, at(u, .2, .3), 24);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: him, the pain marks building with the words (chest, left arm, jaw). line 1: «برد؟ إرهاق؟» crossed out. line 2: his heart and a stopwatch
  var x = 300, y = 640 - 208 * 1.3, s = 1.3, l0 = LN[0], k0 = clamp((t - l0.start) / Math.max(1, l0.end - l0.start));
  var m = manPain(x, y, s, t, { face: li >= 2 ? { eyes: 1.2, brows: "raised", mouth: "o" } : { eyes: .75, brows: "worried", mouth: "frown" } }), J = m.joints, h = J.head, c = [x + 12 * s, y - 84 * s];
  var g = '<rect x="-20" y="636" width="660" height="40" fill="#e3d7bd"/>' + HA.line([[-20, 640], [640, 640]], INK, 2.2) + m.svg;
  var ox = (t * 160) % 200, e = ""; for (var q = -1; q < 5; q++) { var b0 = q * 200 - ox; e += (q === -1 ? "M" : "L") + f(b0) + " 600 L" + f(b0 + 70) + " 600 L" + f(b0 + 82) + " 586 L" + f(b0 + 94) + " 616 L" + f(b0 + 108) + " 540 L" + f(b0 + 122) + " 624 L" + f(b0 + 134) + " 600"; }
  g = '<path d="' + e + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linejoin="round" opacity=".55"/>' + g;
  var bt = HA.beat(t); g += '<circle cx="' + f(c[0] + 6) + '" cy="' + f(c[1]) + '" r="' + f(34 + 22 * bt) + '" fill="' + ORANGE + '" opacity="' + f(.12 + .3 * bt) + '"/>' + HA.heart(c[0] + 6, c[1], .16 * (1 + .25 * bt), { hi: "all" });
  g += HA.zap(c[0] + 10, c[1], clamp(k0 * 4), 0, 1.2) + HA.zap(J.el[1][0] + 8, J.el[1][1] + 10, clamp(k0 * 3 - 1.2), 60, 1) + HA.zap(h[0] + 20, h[1] + 30, clamp(k0 * 3 - 2), 40, .9);
  if (li === 1) { var k1 = ease((t - LN[1].start) / .3); g += G("", '<rect x="400" y="60" width="190" height="120" rx="30" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="420" cy="200" r="9" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T("برد؟", 495, 110, 30, MUTE, 800) + T("إرهاق؟", 495, 160, 30, MUTE, 800), k1) + cross(495, 120, 1.4, clamp((t - LN[1].start - 1.2) / .6)); }
  if (li >= 2) { var k2 = ease((t - LN[2].start) / .3); g += G("", iconBox(500, 130, 170, HA.heart(0, 18, .38, {})), k2) + G("", HA.stopwatch(110, 110, 52, ((t - LN[2].start) * .25) % 1), k2); }
  return g;
};
SCENE.bumper = function (u, t) {
  var b = HA.beat(t), g = HA.heart(90, 112, .3, { hi: "all" });
  var e = "M0 170 H50 L60 150 L70 190 L80 120 L92 196 L100 170 H180";
  return g + draw(e, (t * .8) % 1.2, ORANGE, 3);
};
SCENE.outro = function (svg, u, t) {
  return HA.heart(120, 150, .42, { block: 1, dead: .5 }) + HA.phone(300, 140, .42, { k: 1 }) + HA.pill(420, 160, .5, {}) +
    '<g transform="translate(470 30) scale(.32)">' + sitting(t).svg + '</g>' +
    callout("1", 300, 50, ease(u / .3)) + callout("2", 420, 110, ease(u / .3 - .5)) + callout("3", 500, 60, ease(u / .3 - 1)) + callout("4", 575, 120, ease(u / .3 - 1.5));
};
