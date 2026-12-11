// ── «الحشيش بيدمّن بجد؟» — shots. Drawings in draw.js (WD.*, traced from real pictures, see ../refs/SOURCES.md), people from
// the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back out. The life is in the drawing: vesicles drift, keys travel, THC spreads, the train runs, eyes blink.
var Z = WD, ZC = Z.C, PK = PERSON;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function HD(o) { return PK.front(o).joints.head; }
var YOUNG = { base: "casual", colors: { shirt: "#5f7d8c", shirtD: "#46606d", pants: "#3e4a5a", pantsD: "#2c3542" } };
function br(t, o, x, y, s) { return Z.place(x == null ? 10 : x, y == null ? 90 : y, s || 1, Z.brain(o || {})); }      // the brain, front of the head on the right
function syn(o) { return Z.place(20, 40, 1, Z.synapse(o || {})); }
var BP = function (k) { var p = Z.BRAINPT[k]; return [10 + p[0], 90 + p[1]]; };            // a brain landmark in panel units
function man(t, o) { o = Object.assign({ legs: "stand", outfit: YOUNG, breath: .5 + .5 * Math.sin(t * 1.6) }, o); return PK.front(o).svg; }

// 4 · hashish, bango, the plant they come from, THC
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(60, 560, .95 * pop(at(u, .1, .5)) || .001) + Z.bango(480, 590, pop(at(u, .5, .5)) || .001) + label(170, 570, 140, 700, "حشيش", "#6b4a33", at(u, .4, .4), 24) + label(470, 580, 520, 700, "بانجو", OLIVE, at(u, .8, .4), 24) + Z.leaf(320, 300, .95 * at(u, .2, .8), 0); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(60, 560, .95) + Z.bango(480, 590, 1) + Z.leaf(320, 300, .95, 0) + label(170, 570, 140, 700, "حشيش", "#6b4a33", 1, 24) + label(470, 580, 520, 700, "بانجو", OLIVE, 1, 24) + G('translate(320 440) scale(' + f(1 + 2 * (1 - pop(at(u, .1, .45)))) + ')', Z.stamp(0, 0, 1, "ممنوع"), at(u, .1, .25)); });
shot([4, 2], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { return pp() + Z.leaf(320, 300, .95, 0) + Z.hashish(60, 560, .95) + Z.bango(480, 590, 1) + label(320, 100, 470, 80, "القنّب", OLIVE, at(u, 1.2, .5), 22); });
shot([4, 3], still(320, 260, 1.5), function (u, d, t) { return pp() + Z.leaf(320, 300, .95, 0) + label(320, 100, 470, 80, "القنّب", OLIVE, 1, 22) + '<circle cx="320" cy="230" r="' + f(150 * at(u, 0, .5)) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3" opacity=".96"/>' + G("", Z.thc(232, 236, .75), at(u, .3, .5)) + chip("THC", 320, 330, ORANGE, at(u, .6, .3), 22); });
// 5 · «طب المادة دي بتعمل إيه جوه المخ؟» — the brain cut open, THC starts to spread
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { dots: .15 + .5 * at(u, .3, d) }) + q(540, 160, at(u, .3, .3)); }, { tr: "fade" });
// 6 · the brain's own key opening locks on the nerves; it sets mood, memory and fear
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}) + label(BP("cortex")[0], BP("cortex")[1] + 40, 520, 70, "خلايا عصبية", "#a44c40", at(u, .3, .5), 22); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "natural" }) + label(20 + 213, 40 + 520, 110, 650, "المفتاح", OLIVE, at(u, .3, .5), 24); }, { tr: "in" });
shot([6, 2], fly(W, [320, 430, 1.6], 1.8), function (u, d, t) { return pp() + syn({ mode: "natural" }) + label(20 + 213, 40 + 520, 110, 650, "المفتاح", OLIVE, 1, 24) + label(320, 426, 470, 330, "القفل", BLUE, at(u, 1.3, .5), 22); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { hi: "mood" }) + label(330, 280, 470, 70, "المزاج", OLIVE, at(u, .3, .5), 24); }, { tr: "out" });
shot([6, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { hi: "fear" }) + label(330, 280, 470, 70, "المزاج", OLIVE, 1, 24) + label(BP("hip")[0], BP("hip")[1], 140, 640, "الذاكرة", BLUE, at(u, .2, .5), 24) + label(BP("amy")[0], BP("amy")[1], 540, 640, "الخوف", ORANGE, at(u, .6, .5), 24); });
// 7 · THC: a fake copy of the key — same locks, stays much longer
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: .35 * at(u, 0, d) }) + G("", Z.thc(380, 180, .6), at(u, .2, .4)) + chip("نسخة مضروبة", 470, 720, ORANGE, at(u, .5, .3)); }, { tr: "in" });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: .35 + .65 * at(u, 0, d) }) + chip("نسخة مضروبة", 470, 720, ORANGE, 1); });
shot([7, 3], fly(W, [320, 440, 1.7], 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + label(405, 472, 520, 600, "مستني جوه", ORANGE, at(u, 1.3, .5), 22); });
// 8 · like someone with a copy of your apartment key
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.door(300, 420, .95, {}) + Z.key(480, 160, 1.6 * pop(at(u, .3, .5)) || .001, -20, ORANGE, true) + chip("نسخة", 480, 260, ORANGE, at(u, .6, .3)); }, { tr: "fade" });
shot([8, 1], fly(W, [380, 480, 1.7], 1.8), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy" }) + label(430, 476, 520, 640, "مفتاح شقتك", OLIVE, at(u, 1.3, .5), 22); });
shot([8, 2], fly([380, 480, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy", open: .25 * at(u, .4, 1.4) }); });
shot([8, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy", open: .25 }) + Z.clock(140, 140, 60, 3, 10 + u * 20) + cross(500, 140, 1, at(u, .3, .5)); });
// 9 · it turns on its user: anxiety, terror, everyone watching
function scared(t, k) { var o = { x: 320, y: 560, s: 1.3, head: { turn: -.2 * k, tilt: -6 * k }, face: { eyes: 1 + .25 * k, look: [-.8 * k, -.1], brows: k > .5 ? "worried" : "neutral", mouth: k > .5 ? "o" : "neutral" } }, h = HD(Object.assign({ legs: "stand", outfit: YOUNG }, o));
  o.arms = k > .5 ? [{ to: [h[0] - 58, h[1] + 14], bend: -1, hand: "open" }, { to: [h[0] + 58, h[1] + 14], bend: 1, hand: "open" }] : [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }]; return man(t, o); }
var EYES = [[90, 120, [.8, .3]], [540, 110, [-.8, .3]], [80, 420, [.9, -.2]], [560, 430, [-.9, -.2]], [320, 70, [0, .8]], [200, 260, [.6, .5]], [450, 270, [-.6, .5]]];
function eyesN(n, t) { var s = ""; for (var i = 0; i < n; i++) { var e = EYES[i]; s += Z.eye(e[0], e[1], .9, [e[2][0] + .1 * Math.sin(t + i), e[2][1]]); } return s; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scared(t, at(u, 1.0, .6)); }, { tr: "fade" });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a2016" opacity="' + f(.18 * at(u, 0, .5)) + '"/>' + eyesN(Math.min(4, 1 + Math.floor(u / .4)), t) + scared(t, 1); });
shot([9, 3], fly(W, [320, 330, 1.25], 1.8), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a2016" opacity=".18"/>' + eyesN(Math.min(7, 4 + Math.floor(u / .4)), t) + scared(t, 1); });
// 10 · when it keeps happening… the real trouble begins (cliffhanger)
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var m = Math.min(6, 1 + Math.floor(u / .5)); return pp() + br(t, { dots: .5 + .5 * at(u, 0, d) }, 40, 150, .9) + Z.calendar(510, 110, .6, m) + chip("كل يوم", 140, 100, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [330, 420, 1.4], 1.8), function (u, d, t) { return pp() + br(t, { dots: 1, hi: "fear" }, 40, 150, .9) + Z.calendar(510, 110, .6, 6) + T("!", 560, 600, 160, ORANGE, 800); });
// 11 · the link in the bio: the brain blurs, phone up, tap
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + br(t, { dots: 1, hi: "fear" }, 40, 150, .9), u, { phase: "in", sleeve: "#5f7d8c" }); });
// 12 · back to the drugs: «why can't people stop?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + syn({ mode: "thc", k: 1 }), u, { phase: "out", sleeve: "#5f7d8c" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + q(560, 160, at(u, .1, .3), 120); });
// 13 · every day: the brain says «too much» and pulls in some of its locks
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + Z.calendar(530, 640, .5, 1 + Math.min(5, Math.floor(u / .35))); });
shot([13, 2], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + chip("ده كتير!", 300, 150, ORANGE, at(u, .3, .3)); });
shot([13, 3], still(300, 330, 1.3), function (u, d, t) { var n = Math.min(3, Math.floor(at(u, .1, 1.2) * 3.2)); return pp() + syn({ mode: "thc", k: 1, off: n }) + label(150, 290, 140, 170, "أقفال اتقفلت", MUTE, at(u, 1.0, .5), 22); });
// 14 · the same dose stops working; he needs more and more
shot(14, fly([300, 330, 1.3], W, 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1, off: 3 }); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = 1 + Math.min(3, Math.floor(u / .5)); return pp() + syn({ mode: "thc", k: 1, off: 3 }) + chip("×" + n, 540, 120, ORANGE, 1, 34) + chip("يحتاج أكتر", 470, 720, ORANGE, at(u, .3, .3)); });
// 15 · living next to the railway: after a month, he doesn't hear the train
function roomRail(t, tx, sleep) { var sl = PK.side({ x: 330, y: 318, s: .55, rot: -90, outfit: { base: "home" }, face: { eyes: sleep ? 0 : 1 }, breath: .5 + .5 * Math.sin(t * 1.4) }).svg;
  return '<rect x="30" y="80" width="580" height="330" fill="#f3ead6" stroke="' + INK + '" stroke-width="3"/><rect x="380" y="130" width="160" height="120" fill="#cfe2ea" stroke="' + INK + '" stroke-width="3"/><path d="M460 130 V250 M380 190 H540" stroke="' + INK + '" stroke-width="2"/>' +
    Z.solidP([[60, 330], [420, 330], [420, 372], [60, 372]], "#b98a5a", 2) + Z.solidP([[60, 310], [420, 310], [420, 334], [60, 334]], "#e9e2d2", 2) + Z.solid([[62, 292], [128, 290], [132, 312], [64, 314]], "#f7f3ec", 2) + sl +
    Z.rails(-20, 700, 640) + Z.train(tx, 630, .95); }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), false) + [0, 1, 2].map(function (i) { var k = (u * 1.4 + i / 3) % 1; return '<path d="M' + f(200 + k * 60) + ' ' + f(470 - i * 10) + ' q12 -14 0 -28" fill="none" stroke="' + INK + '" stroke-width="3" opacity="' + f(1 - k) + '"/>'; }).join(""); }, { tr: "fade" });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), true) + chip("بعد شهر", 160, 740, OLIVE, at(u, .1, .3)); });
shot([15, 3], fly(W, [240, 300, 1.6], 1.8), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), true) + [0, 1, 2].map(function (i) { var k = (t * .5 + i / 3) % 1; return T("z", 150 + k * 40 + i * 10, 270 - k * 60, 22 + i * 6, BLUE, 800); }).join(""); });
// 16 · trying to stop: irritable, no appetite, can't sleep
function quit(t, o) { var oo = { x: 260, y: 560, s: .95, legs: "sit", face: { brows: "angry", mouth: "frown", tired: true }, head: { tilt: 5 } }, h = HD(Object.assign({ outfit: YOUNG }, oo));
  oo.arms = o.head ? [{ to: [h[0] - 6, h[1] - 26], bend: -1, hand: "flat" }, { to: [330, 470], bend: 1, hand: "fist" }] : [{ to: [200, 470], bend: -1, hand: "fist" }, { to: [330, 470], bend: 1, hand: "fist" }]; return man(t, oo); }
function table(cross_k) { return Z.solidP([[420, 560], [600, 560], [600, 580], [420, 580]], "#8a5c34", 2) + '<ellipse cx="510" cy="550" rx="70" ry="16" fill="#f7f3ec" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="510" cy="546" rx="40" ry="8" fill="#d9a27c" stroke="' + INK + '" stroke-width="1.5"/>' + cross(510, 510, .7, cross_k); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(0); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(0) + chip("عصبية", 140, 160, ORANGE, at(u, .1, .3)); });
shot([16, 2], fly(W, [480, 540, 1.7], 1.8), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(at(u, 1.2, .5)); });
shot([16, 3], fly([480, 540, 1.7], W, 1.8), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, { head: 1 }) + table(1) + Z.clock(510, 150, 70, 3, 10 + u * 6) + '<circle cx="110" cy="130" r="40" fill="#f3e3a8" stroke="' + INK + '" stroke-width="2.4"/><circle cx="128" cy="120" r="36" fill="' + PAPER + '"/>'; });
// 17 · about 3 in 10 end up addicted
function ten(t, n, hi) { var s = ""; for (var i = 0; i < 10; i++) { var on = i < n, px = 80 + (i % 5) * 120, py = 300 + Math.floor(i / 5) * 290;
  s += man(t + i, { x: px, y: py, s: .55, outfit: { base: "casual", colors: on ? { shirt: ORANGE, shirtD: "#8e3a1c" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, face: { brows: on ? "worried" : "neutral", mouth: on ? "frown" : "neutral" }, head: { nod: on ? .4 : 0 } }); } return s; }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ten(t, 0); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ten(t, Math.min(3, Math.floor(u / .3) + 1)) + N("3 / 10", 320, 750, 70 * pop(at(u, .8, .4)) || 1, ORANGE); });
shot([17, 3], fly(W, [200, 300, 1.5], 1.8), function (u, d, t) { return pp() + ten(t, 3) + N("3 / 10", 320, 750, 70, ORANGE) + chip("إدمان", 200, 100, ORANGE, at(u, 1.2, .3)); });
// 18 · «it's natural, so it's harmless»… no
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, at(u, .5, .3), 30); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, 1, 30) + chip("مالوش ضرر؟", 320, 680, MUTE, at(u, .1, .3), 26); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, 1, 30) + chip("مالوش ضرر؟", 320, 680, MUTE, 1, 26) + cross(320, 680, 2, at(u, 0, .4)) + T("لأ", 320, 470, 170 * pop(at(u, .1, .4)) || 1, ORANGE, 800); });
// 19 · the brain keeps building until 25; in early starters the planning part thins faster
function ruler(k) { var s = '<rect x="80" y="690" width="480" height="20" rx="10" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="80" y="690" width="' + f(480 * k) + '" height="20" rx="10" fill="' + OLIVE + '"/>';
  [0, 5, 10, 15, 20, 25].forEach(function (a) { s += N(String(a), 80 + a / 25 * 480, 750, 26, a === 25 ? ORANGE : INK); }); return s; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}, 40, 60, .9) + ruler(at(u, 0, d + 1.5) * .6); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}, 40, 60, .9) + ruler(.6 + .4 * at(u, 0, .8)) + chip("لحد 25 سنة", 470, 640, ORANGE, at(u, .6, .3)); });
shot([19, 3], fly(W, [520, 300, 1.6], 1.8), function (u, d, t) { return pp() + br(t, { hi: "pfc" }, 40, 60, .9) + ruler(1) + label(40 + 540 * .9, 60 + 200 * .9, 470, 110, "التفكير والتخطيط", ORANGE, at(u, 1.2, .5), 20); });
shot([19, 4], still(520, 300, 1.6), function (u, d, t) { return pp() + br(t, { hi: "pfc", thin: at(u, .1, 1.2) }, 40, 60, .9) + label(40 + 540 * .9, 60 + 200 * .9, 470, 110, "بيرِق", ORANGE, 1, 22); });
// 20 · daily use: about 5× the risk of psychosis, losing touch with reality
var ROOM = '<rect x="60" y="70" width="170" height="130" fill="#cfe2ea" stroke="' + INK + '" stroke-width="4"/><path d="M145 70 V200 M60 135 H230" stroke="' + INK + '" stroke-width="3"/><rect x="380" y="240" width="140" height="100" fill="#e8c99a" stroke="' + INK + '" stroke-width="4"/>';
function psych(t, k) { var o = { x: 360, y: 640, s: 1.25, head: { tilt: 8 * k }, face: { eyes: 1 + .2 * k, look: [.5, -.5], brows: k > .5 ? "worried" : "neutral", mouth: k > .5 ? "open" : "neutral" } }, h = HD(Object.assign({ legs: "stand", outfit: YOUNG }, o));
  o.arms = k > .5 ? [{ to: [h[0] - 40, h[1] - 30], bend: -1, hand: "open" }, { to: [h[0] + 44, h[1] - 26], bend: 1, hand: "open" }] : [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }];
  var g = ROOM + Z.clock(470, 130, 60, 10, 10), sp = 18 * k * (1 + .3 * Math.sin(t * 3));
  return (k > 0 ? '<g opacity="' + f(.5 * k) + '" transform="translate(' + f(sp) + ' ' + f(sp * .5) + ') rotate(' + f(3 * k) + ' 320 400)">' + g.replace(/#cfe2ea/g, "#e7a3a0").replace(/#e8c99a/g, "#c9a2d8") + '</g>' : "") + g +
    (k > .3 ? '<path d="M250 40 l-30 120 l40 40 l-40 150" fill="none" stroke="' + INK + '" stroke-width="4" opacity="' + f(k) + '"/>' : "") + man(t, o); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, 0) + Z.calendar(130, 620, .55, 1 + Math.min(5, Math.floor(u / .3))); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, at(u, .1, 1)) + chip("ذهان", 130, 400, ORANGE, at(u, .4, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, 1) + chip("ذهان", 130, 400, ORANGE, 1) + N("×5", 130, 580, 120 * pop(at(u, .1, .4)) || 1, ORANGE); });
shot([20, 3], fly(W, [330, 300, 1.35], 1.8), function (u, d, t) { return pp() + psych(t, 1) + N("×5", 130, 580, 120, ORANGE); });
// 21 · in men: testosterone may drop, and the sperm count
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man(t, { x: 320, y: 560, s: 1.2, face: { brows: "worried" }, arms: [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }] }) + chip("الرجالة", 320, 120, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testosterone(120, 330, .95) + Z.arrowDown(560, 240, 160 * at(u, .3, .8) + 1) + chip("هرمون الرجولة", 320, 160, BLUE, at(u, 0, .3)); });
shot([21, 2], fly(W, [270, 320, 1.4], 1.8), function (u, d, t) { return pp() + Z.testosterone(120, 330, .95) + Z.arrowDown(560, 240, 161) + chip("التستوستيرون", 320, 160, BLUE, 1); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scope(320, 420, 230 * at(u, 0, .5) + 1, Math.max(3, 12 - Math.floor(u * 3)), true) + chip("عدد أقل", 320, 720, ORANGE, at(u, .8, .3)); }, { tr: "in" });
// 22 · and beyond all that: drugs are haram — Al-Azhar and Dar al-Ifta
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.azhar(320, 620, .95); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + chip("حرام", 320, 720, "#b8322a", at(u, .1, .3), 34); });
shot([22, 2], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + label(320, 470, 480, 140, "الأزهر", OLIVE, at(u, 1.2, .5), 24); });
shot([22, 3], fly([320, 360, 1.35], W, 1.8), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + chip("حرام", 320, 720, "#b8322a", 1, 34) + chip("بيغيّب العقل", 320, 100, ORANGE, at(u, .3, .3)); });
// 23 · the law punishes use with prison and a fine
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { var sw = Math.max(0, Math.sin(t * 4)); return pp() + Z.gavel(320, 560, 1.15, sw) + chip("القانون", 320, 120, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.gavel(320, 560, 1.15, .2) + Z.cuffs(320, 330, 1.2 * pop(at(u, .2, .5)) || .001); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .6); return pp() + Z.gavel(320, 560, 1.15, .2) + Z.cuffs(320, 330, 1.2) + G('translate(0 ' + f(-800 * (1 - k)) + ')', Z.bars(0, 0, 640, 786, 6)) + chip("سجن وغرامة", 320, 720, ORANGE, at(u, .6, .3)); });
// 24 · bottom line: it steals your brain, health, faith and future — never try it
var LOSS = [["مخك", "brain"], ["صحتك", "scope"], ["دينك", "azhar"], ["مستقبلك", "cal"]];
function lossIcon(k, x, y) { if (k === "brain") return Z.place(x - 60, y - 55, .19, Z.brain({ dots: 1 })); if (k === "scope") return Z.place(x, y, 1, Z.scope(0, 0, 55, 4, true)); if (k === "azhar") return Z.minaret(x, y + 60, .32, {}); return Z.calendar(x, y, .5, 12); }
function losses(n, u0, t) { var s = ""; for (var i = 0; i < 4; i++) { if (i >= n) break; var x = 170 + (i % 2) * 300, y = 200 + Math.floor(i / 2) * 260, k = i === n - 1 ? at(u0, 0, .4) : 1;
  s += G('translate(0 0)', lossIcon(LOSS[i][1], x, y), k) + chip(LOSS[i][0], x, y + 100, ORANGE, k, 24) + cross(x, y, 1.6, i === n - 1 ? at(u0, .3, .4) : 1); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(110, 380, 1.4) + Z.bango(320, 600, 1.2); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + losses(u < .8 ? 1 : 2, u < .8 ? u : u - .8, t); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + losses(u < .7 ? 3 : 4, u < .7 ? u : u - .7, t); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(110, 380, 1.4) + Z.bango(320, 600, 1.2) + G('translate(320 380) scale(' + f(1 + 2 * (1 - pop(at(u, .05, .45)))) + ')', Z.stamp(0, 0, 1.3, "ماتجرّبش"), at(u, .05, .25)); });
// 25 · treatment exists: the addiction helpline 16023, free and confidential
var PHN = { x0: 170, y0: 90, x1: 470, y1: 690 }, HHN = PERSON.handHold(PHN, 1.1, { sleeve: "#5f7d8c" });
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9), dy = (1 - k) * 800; return pp() + G('translate(0 ' + f(dy) + ')', HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 0 }) + HHN.front); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front + chip("العلاج موجود", 320, 60, OLIVE, at(u, .1, .3)); });
shot([25, 3], fly(W, [320, 270, 1.5], 1.8), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front; });
shot([25, 4], still(320, 270, 1.5), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front; });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a young man offered «just once». line 1: the months go by, he can't stop. line 2: «they thought it wasn't addictive»
  var s = Z.DEFS;
  if (li === 0) { var o = { x: 230, y: 470, s: 1.25, legs: "stand", outfit: YOUNG, head: { turn: .3, tilt: 4 }, face: { look: [.6, 0], brows: "raised" }, arms: [{ rel: [-10, 100], hand: "relaxed" }, { to: [320, 330], bend: 1, hand: "relaxed" }], breath: .5 + .5 * Math.sin(t * 1.6) };
    s += PERSON.front(o).svg + Z.line([[320, 318], [366, 300]], "#f4efe3", 8) + Z.line([[362, 302], [374, 297]], ORANGE, 8) + [0, 1, 2].map(function (i) { var k = (t * .6 + i / 3) % 1; return '<path d="M' + f(376 + k * 20) + ' ' + f(292 - k * 120) + ' q14 -14 0 -28" fill="none" stroke="#8d969d" stroke-width="3" opacity="' + f(.7 * (1 - k)) + '"/>'; }).join("") + chip("مرة واحدة بس", 470, 560, ORANGE, 1, 26); }
  else if (li === 1) { var m = 1 + Math.min(5, Math.floor((t - LN[1].start) / .45)); s += Z.calendar(450, 150, .85, m) + PERSON.front({ x: 230, y: 470, s: 1.25, legs: "stand", outfit: YOUNG, head: { nod: .3 }, face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-10, 100], hand: "fist" }, { rel: [10, 100], hand: "fist" }], breath: .5 + .5 * Math.sin(t * 1.6) }).svg + Z.cuffs(400, 560, .9); }
  else s += Z.place(20, 60, .92, Z.brain({ dots: .4 + .6 * clamp((t - LN[2].start) / 2) })) + T("؟", 540, 200, 140, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.leaf(90, 120, .28, 6 * Math.sin(t * 2)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 10, .42, Z.synapse({ mode: "thc", k: 1, off: 2 })) + Z.place(300, 20, .4, Z.brain({ hi: "pfc", dots: .5 })) + Z.minaret(545, 270, .3, {}) +
    callout("1", 60, 210, ease(u / .3)) + callout("2", 140, 120, ease(u / .3 - .5)) + callout("3", 490, 80, ease(u / .3 - 1)) + callout("4", 560, 40, ease(u / .3 - 1.5));
};
