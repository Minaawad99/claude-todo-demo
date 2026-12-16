// ── «أفنجرز دومزداي» — shots. Drawings in draw.js + draw2.js (DS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» hold-then-fly. The life is in the drawing: stones pulse, dust
// blows, lightning crackles, the man breathes, the timeline keeps branching.
var Z = DS, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function bg(col) { return '<rect x="-2000" y="-2000" width="4640" height="4800" fill="' + col + '"/>'; }
function space() { return bg("#120e1e") + '<rect width="640" height="786" fill="url(#dsspace)"/>' + Z.stars(140, 3); }
function rays(cx, cy, col, n, op) { var o = "", t = window.__t * .05; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t; o += '<path d="M' + cx + ' ' + cy + ' L' + f(cx + Math.cos(a) * 900) + ' ' + f(cy + Math.sin(a) * 900) + ' L' + f(cx + Math.cos(a + 3.14 / n) * 900) + ' ' + f(cy + Math.sin(a + 3.14 / n) * 900) + 'Z" fill="' + col + '" opacity="' + (op || .08) + '"/>'; } return o; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz, col) { return G("", T("؟", x, y, sz || 150, col || ORANGE, 800), clamp(k == null ? 1 : k)); }
function flash(k) { return k > 0 ? '<rect x="-2000" y="-2000" width="4640" height="4800" fill="#fff6dc" opacity="' + f(k) + '"/>' : ""; }

// the hero pieces
function helmetScene(o) { o = o || {}; return bg("#241a14") + rays(320, 360, "#ffcf8a", 18, .06) + Z.helmet(320, 360, 1.25, Object.assign({ damage: 1, glow: .6 + .4 * Math.sin(window.__t * 3), smoke: 1, sparks: 1 }, o)); }
function gauntletScene(lit, snap) { return space() + Z.gauntlet(320, 380, 1.05, { lit: lit, snap: snap || 0 }); }
function crowdScene(k, arm, flashK, gone) { return bg("#e9d7b8") + '<path d="M-200 700 L840 700 L840 1000 L-200 1000 Z" fill="#cdb48c"/>' + Z.crowd(770, .82, { n: 5, gone: gone || [1, 3], k: k }) +
  (arm > 0 ? '<g transform="translate(' + f(500 + (1 - arm) * 300) + ' ' + f(170 - (1 - arm) * 200) + ') rotate(-40) translate(-500 -170)">' + Z.snapArm(500, 170, .4) + '</g>' : "") + flash(flashK || 0); }
function tony(o) { o = o || {}; var m = Z.suitMan(300, 740, 1.2, { damage: o.damage == null ? .6 : o.damage, arms: o.raise ? [{ rel: [-26, 124], bend: 1, hand: "relaxed" }, { rel: [70 * o.raise - 26 * (1 - o.raise), -110 * o.raise + 124 * (1 - o.raise)], bend: -1, hand: "fist" }] : [{ rel: [-26, 124], bend: 1, hand: "relaxed" }, { rel: [26, 124], bend: -1, hand: "relaxed" }] }), w = m.joints.wr[1];
  return bg("#2a2420") + '<path d="M-200 700 Q160 660 320 690 T840 680 L840 1000 L-200 1000 Z" fill="#3a302a" stroke="' + INK + '" stroke-width="2"/>' + m.svg +
    (o.raise ? Z.glowDot(w[0], w[1] - 20, 150 * (o.snap || .4), 'dsglowo', .8) + Z.gauntlet(w[0], w[1] - 30, .17, { lit: 1, snap: o.snap || 0 }) : "") + flash(o.flash || 0); }
function lokiScene() { return bg("#14202a") + Z.glowDot(420, 300, 260, 'dsglowb', .3 + .1 * Math.sin(window.__t * 2)) + Z.loki(300, 740, 1.15); }
function clapScene(stamp, chair) { return bg("#e9dcc2") + Z.directorChair(500, 740, .9, { name: "KANG", torn: chair == null ? 1 : chair }) + Z.clapper(270, 330, .95, { stamp: stamp, rot: -6 }); }
function doomScene(o) { o = o || {}; return bg("#132016") + Z.castle(560) + '<rect x="-2000" y="560" width="4640" height="2000" fill="#0e160f"/>' + Z.doomFull(320, 760, 1.25, Object.assign({ lightning: 1 }, o)); }
function cribScene() { return bg("#e9dcc2") + '<path d="M380 0 L640 0 L640 560 L470 560 Q430 300 380 0 Z" fill="#2a2016" opacity="' + f(.22 + .05 * Math.sin(window.__t * 1.4)) + '"/>' + Z.crib(300, 640, 1) + Z.steelHand(460, 430 + 3 * Math.sin(window.__t * 1.6), 1.25, -6); }
function multiScene(t) { return space() + Z.universe(120, 170, 90, ["#9ad0ff", "#2f62c8"], t) + Z.universe(540, 220, 80, ["#ffd09a", "#d0662f"], t, { glow: 'dsglowo' }) + Z.universe(110, 640, 80, ["#b6ffb0", "#2f9a4a"], t, { glow: 'dsglowg' }) + Z.universe(540, 640, 90, ["#e0b6ff", "#7a3fc8"], t) +
  Z.doomFull(320, 740, 1.05, { lightning: 1, arms: [{ rel: [-110, -40], bend: 1, hand: "open" }, { rel: [110, -40], bend: -1, hand: "open" }] }); }
function splitScene(t) { return bg("#0f1a12") + rays(320, 393, "#7dff8a", 16, .07) + Z.splitFace(320, 380, .95, {}); }

// 4 · «طب الحكاية بدأت منين؟» — the empty glove in space
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gauntletScene(0) + q(540, 200, at(u, .2, .3)); }, { tr: "out" });
// 5 · six stones gather in one glove: they light one after the other
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gauntletScene(at(u, .1, 1.4)) + chip("6", 110, 140, ORANGE, at(u, .2, .3), 34); });
shot([5, 1], fly(W, [330, 300, 1.55], 1.8), function (u, d, t) { return pp() + gauntletScene(1) + label(300, 250, 140, 120, "أحجار اللانهاية", ORANGE, at(u, 1.0, .5), 24); });
shot([5, 2], fly([330, 300, 1.55], W, 1.8), function (u, d, t) { return pp() + gauntletScene(1) + label(420, 520, 500, 680, "قفاز واحد", OLIVE, at(u, .6, .5), 24); });
// 6 · Thanos puts it on and snaps: half of everyone turns to dust
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(1, at(u, 0, 1.1), 0, []); }, { tr: "in" });
shot([6, 1], camPath(W, [[.2, 1.2, [430, 300, 1.4]]]), function (u, d, t) { var fl = u < .5 ? 0 : Math.max(0, 1 - (u - .5) / .5); return pp() + crowdScene(1, 1, .6 * fl, []); });
shot([6, 2], fly([430, 300, 1.4], W, 1.6), function (u, d, t) { return pp() + crowdScene(1 - at(u, 0, 2.2), 1, 0); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(.05, 1, 0) + chip("النص", 320, 120, ORANGE, at(u, .1, .3), 28); });
// 7 · five years later, Tony snaps too: everyone comes back, and he dies
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tony({}) + chip("5 سنين", 320, 110, ORANGE, at(u, .1, .3), 28); }, { tr: "out" });
shot([7, 1], fly(W, [300, 300, 1.45], 1.8), function (u, d, t) { return pp() + tony({}) + label(300, 330, 470, 200, "توني ستارك", BLUE, at(u, .9, .5), 24); });
shot([7, 2], fly([300, 300, 1.45], W, 1.6), function (u, d, t) { var r = at(u, 0, .9), sn = at(u, .9, .3); return pp() + tony({ raise: r, snap: sn, flash: u > 1.1 ? Math.max(0, .7 - (u - 1.1) * 1.4) : 0 }); });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(at(u, 0, 1.2), 0, 0) + check(560, 120, .9, at(u, .6, .5), OLIVE); }, { tr: "in" });
shot([7, 4], camPath([320, 360, 1], [[.1, 2, [320, 340, 1.3]]]), function (u, d, t) { return pp() + helmetScene({ glow: Math.max(0, 1 - at(u, .2, 1.4)), sparks: 0 }); });
// 8 · «طب إيه اللي بوّظ الدنيا تاني؟»
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, .15) + q(320, 330, at(u, .1, .3), 190); }, { tr: "out" });
// 9 · Loki escapes with a stone; time cracks into endless branches
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lokiScene(); }, { tr: "in" });
shot([9, 1], fly(W, [400, 360, 1.6], 1.8), function (u, d, t) { return pp() + lokiScene() + label(430, 400, 520, 200, "حجر", "#4a8ad0", at(u, 1.0, .5), 24); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, at(u, 0, 2.5)); }, { tr: "in" });
shot([9, 3], fly(W, [320, 300, 1.35], 2), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, 1) + chip("∞", 320, 110, ORANGE, at(u, .2, .3), 40); });
// 10 · like a broken mirror: every shard its own world
shot(10, fly([320, 390, 1.0], [320, 390, 1.15], 2.5), function (u, d, t) { return pp() + bg("#e9dcc2") + Z.mirror(320, 390, 1); }, { tr: "in" });
shot([10, 1], fly([320, 390, 1.15], [250, 330, 1.9], 1.8), function (u, d, t) { return pp() + bg("#e9dcc2") + Z.mirror(320, 390, 1) + label(250, 330, 140, 160, "دنيا", ORANGE, at(u, 1.2, .5), 22); });
// 11 · two universes crash and both are wiped out
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.collide(320, 390, at(u, 0, 2.2) * .9, t); }, { tr: "in" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + space() + G("", Z.collide(320, 390, 1, t), 1 - k) + flash(Math.max(0, .8 - u)) + cross(320, 390, 2.2, at(u, .5, .6)); });
// 12 · «طب مين اللي ورا ده كله؟» — a shadow behind the cracks
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + G("", Z.doomFull(320, 760, 1.05, {}), .18) + q(320, 330, at(u, .1, .3), 190); }, { tr: "out" });
// 13 · it was meant to be Kang… then in 2023 Marvel fired the actor
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(0, 0); }, { tr: "in" });
shot([13, 1], fly(W, [270, 330, 1.45], 1.8), function (u, d, t) { return pp() + clapScene(0, 0) + label(270, 300, 420, 120, "كانج", ORANGE, at(u, .8, .5), 24); });
shot([13, 2], fly([270, 330, 1.45], W, 1.6), function (u, d, t) { return pp() + clapScene(0, 0) + chip("2023", 520, 120, INK, at(u, .2, .3), 30); });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(at(u, 0, .4), at(u, .3, .8)) + chip("2023", 520, 120, INK, 1, 30); });
// 14 · and suddenly the big film has no villain
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(1, 1); }, { tr: "out" });
shot([14, 1], fly(W, [440, 520, 1.25], 1.8), function (u, d, t) { return pp() + clapScene(1, 1) + chip("من غير شرير", 470, 420, ORANGE, at(u, 1.2, .3), 22); });
// 15 · the link-in-bio hook over the last scene, then back
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(clapScene(1, 1), u, { phase: "in" }); });
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(clapScene(1, 1), u, { phase: "out" }); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(1, 1) + q(140, 640, at(u, .1, .3)); });
// 17 · they called Robert Downey Jr… but not to come back as Iron Man
var PH = { x0: 190, y0: 130, x1: 450, y1: 650 }, HH = PERSON.handHold(PH, 1.05, { sleeve: "#d79b8e" });
function phone() { return bg("#e9dcc2") + HH.back + Z.callPhone(320, 390, 1) + HH.front; }
shot(17, camPath(W, [[.2, 2, [320, 330, 1.2]]]), function (u, d, t) { return pp() + phone(); }, { tr: "in" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", phone(), 1) + G('translate(520 640) scale(.4)', Z.helmet(0, 0, 1, { glow: .8 })) + cross(520, 640, 1.4, at(u, .7, .5)); });
// 18 · to play Doctor Doom: the deadliest enemy in the comics, an iron mask on his face
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doomScene(); }, { tr: "in" });
shot([18, 1], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + doomScene() + label(470, 330, 540, 130, "دكتور دوم", OLIVE, at(u, .6, .5), 24); });
shot([18, 2], still(320, 360, 1.25), function (u, d, t) { return pp() + doomScene() + label(470, 330, 540, 130, "دكتور دوم", OLIVE, 1, 24) + chip("القصص المصورة", 320, 660, INK, at(u, .2, .3), 22); });
shot([18, 3], fly([320, 360, 1.25], [325, 250, 2.1], 1.8), function (u, d, t) { return pp() + doomScene() + label(330, 270, 160, 150, "ماسك حديد", ORANGE, at(u, 1.3, .5), 20); });
// 19 · the last time we saw him: by the Fantastic Four's baby
shot(19, fly([320, 393, 1.0], [400, 450, 1.3], 3), function (u, d, t) { return pp() + cribScene(); }, { tr: "in" });
shot([19, 1], still(400, 450, 1.3), function (u, d, t) { return pp() + cribScene() + label(310, 566, 210, 690, "بيبي", ORANGE, at(u, .3, .5), 24); });
shot([19, 2], fly([400, 450, 1.3], W, 1.8), function (u, d, t) { return pp() + cribScene() + label(310, 566, 210, 690, "بيبي", ORANGE, 1, 24) + G('translate(560 120)', Z.badge(0, 0, 50, "4"), at(u, .4, .4)); });
// 20 · and now the Avengers, the Fantastic Four, the X-Men… even Steve Rogers: all coming back
function teams(kA, k4, kX, kS) { return bg("#e9dcc2") + G('translate(320 270) scale(' + f(pop(kS)) + ') translate(-320 -270)', Z.capShield(320, 270, 150, window.__t)) +
  G('translate(140 590) scale(' + f(pop(kA)) + ')', Z.badge(0, 0, 80, "a")) + G('translate(320 630) scale(' + f(pop(k4)) + ')', Z.badge(0, 0, 80, "4")) + G('translate(500 590) scale(' + f(pop(kX)) + ')', Z.badge(0, 0, 80, "x")); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(at(u, .1, 1), 0, 0, 0); }, { tr: "in" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, at(u, 0, 1), 0, 0); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, 1, at(u, 0, 1), 0); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, 1, 1, at(u, 0, 1)) + label(420, 200, 150, 90, "ستيف روجرز", BLUE, at(u, .8, .5), 20); });
shot([20, 5], fly(W, [320, 400, .92], 1.8), function (u, d, t) { return pp() + teams(1, 1, 1, 1) + check(560, 90, .8, at(u, .3, .5), OLIVE); });
// 21 · universes crashing, and in the middle one man in an iron mask
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + multiScene(t); }, { tr: "in" });
shot([21, 2], fly(W, [320, 330, 1.9], 1.8), function (u, d, t) { return pp() + multiScene(t) + label(345, 300, 500, 160, "ماسك حديد", ORANGE, at(u, 1.2, .5), 20); });
// 22 · many think it's Tony turned evil… no: a different character with the same face
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + splitScene(t); }, { tr: "in" });
shot([22, 1], fly(W, [220, 370, 1.5], 1.8), function (u, d, t) { return pp() + splitScene(t) + label(200, 300, 110, 140, "توني؟", BLUE, at(u, 1.0, .5), 24); });
shot([22, 2], still(220, 370, 1.5), function (u, d, t) { return pp() + splitScene(t) + label(200, 300, 110, 140, "توني؟", BLUE, 1, 24) + cross(200, 380, 1.4, at(u, 0, .4)); });
shot([22, 3], fly([220, 370, 1.5], [420, 370, 1.5], 1.6), function (u, d, t) { return pp() + splitScene(t) + label(440, 300, 540, 140, "شخصية تانية", OLIVE, at(u, 1.4, .5), 20); });
shot([22, 5], fly([420, 370, 1.5], W, 1.8), function (u, d, t) { return pp() + splitScene(t) + chip("نفس الوش", 320, 700, ORANGE, at(u, .4, .3), 26); });
// 23 · the bottom line, piece by piece
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + splitScene(t); });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(.3, 1, 0); }, { tr: "in" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(1, 0, 0) + check(560, 120, .9, at(u, .2, .5), OLIVE); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, 1); }, { tr: "in" });
shot([23, 4], camPath([320, 360, 1], [[.1, 1.8, [320, 330, 1.2]]]), function (u, d, t) { return pp() + helmetScene({ glow: 1, damage: 0, smoke: 0, sparks: 0 }); }, { tr: "in" });
shot([23, 5], fly([320, 380, 1.1], [320, 400, .95], 2.4), function (u, d, t) { return pp() + bg("#0d150f") + Z.doomMask(320, 400, 1.05, { lightning: 1 }) + cross(540, 160, 1, at(u, .9, .5)); }, { tr: "in" });
// 24 · the oddest: Downey revealed the role himself, pulling off Doom's mask before thousands at Comic-Con
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stage({ lift: 0 }); }, { tr: "in" });
shot([24, 2], camPath(W, [[.1, 1.8, [320, 260, 1.5]]]), function (u, d, t) { return pp() + Z.stage({ lift: at(u, .2, 1.2) }); });
shot([24, 3], fly([320, 260, 1.5], [320, 520, 1.15], 1.8), function (u, d, t) { return pp() + Z.stage({ lift: 1 }) + chip("آلاف", 320, 700, ORANGE, at(u, .5, .3), 28); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="ic"><rect x="4" y="4" width="600" height="652" rx="10"/></clipPath><g clip-path="url(#ic)">';
  if (li === 0) s += '<rect width="608" height="660" fill="#241a14"/>' + rays(304, 330, "#ffcf8a", 18, .07) + Z.helmet(304, 330, 1.18 + .04 * clamp(t / 3), { damage: 1, glow: .6 + .4 * Math.sin(t * 3), smoke: 1, sparks: 1 });
  else if (li === 1) s += G('translate(-16 -63)', Z.cinema({ screen: '<rect x="110" y="88" width="420" height="214" fill="#2a1d18"/>' + rays(320, 195, "#ffd58a", 16, .1) + Z.helmet(320, 200, .42, { glow: 1 }) })) + Z.ticket(310, 560, .95, {});
  else s += '<rect width="608" height="660" fill="#0f1a12"/>' + rays(304, 330, "#7dff8a", 16, .08) + Z.splitFace(304, 320, .86, {});
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; var n = Math.min(38, Math.floor(4 + u * 14)); return Z.DEFS + G('translate(90 192) scale(.3) translate(-220 -640)', Z.filmStack(220, 640, n)); };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.gauntlet(80, 150, .3, { lit: 1 }) + Z.helmet(220, 140, .3, { glow: 1 }) + Z.universe(370, 130, 52, ["#9ad0ff", "#2f62c8"], t) + Z.doomMask(510, 140, .3, {}) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 180, 40, ease(u / .3 - .5)) + callout("3", 330, 40, ease(u / .3 - 1)) + callout("4", 470, 40, ease(u / .3 - 1.5));
};
// the bumper's line: what the narrator says («38 فيلم… أو دقيقة»), keeping the English under it
(function () { function set() { var g = document.createElement("div"); g.innerHTML = '<svg width="0" height="0" style="position:absolute">' + Z.DEFS + '</svg>'; document.body.insertBefore(g.firstChild, document.body.firstChild);
  var sub = document.querySelector('#bumper .sub'); if (!sub) return; var en = sub.querySelector('.en'); sub.innerHTML = '<span class="k-o">38</span> فيلم… أو <span class="k-o">دقيقة.</span>' + (en ? en.outerHTML : ''); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", set); else set(); })();
