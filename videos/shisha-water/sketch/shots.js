// ── «مية الشيشة» — shots. Drawings in draw.js (SHW.*, traced from real pictures, ../refs/SOURCES.md) and pics.js (the
// approved review sheet, ../review-drawings.jpg, as scene functions; LABS([k…], fn) times their labels).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// Life: bubbles rise, coals glow, smoke curls, the man breathes and blinks, CO molecules drift.
var W = [320, 393, 1], RED = "#c3203a", GREEN = "#4f8a3a", DARK = "#2a2016", GAS = "#5d5a56";
function pp() { return paper() + Z.DEFS; }
function q(x, y, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return G("", T("؟", x, y, sz || 150, ORANGE, 800), k); }
function L(ks, fn) { return LABS(ks, fn); }
// «أأمن؟» and the ✗ that answers it, drawn on cue
function safer2(kq, kx) { var out = Z.cigarette(70, 330, 1.1, -10) + shishaAt(470, 770, .62, { k: 1.15 }).svg + LABS([kq], function () { return CHIP(320, 110, "أأمن؟", DARK); });
  kx = pop(clamp(kx)); if (kx > 0) out += G('translate(320 200) scale(' + f(kx) + ') translate(-320 -200)', xMark(320, 200, 46)); return out; }


// one camera per drawing, on the clock: hold on a, then at each key [start, [cx, cy, z], dt] the «طب إزاي؟» fly (1.8 s,
// shorter only to land before the next key or the next drawing, never under 1 s), so a short caption chunk never cuts a
// fly in half or jumps the frame (the real voice gave chunks of 0.8–1.5 s)
function camOf(a, keys, endAt) {
  var end = startOf(endAt) - .1, fl = [], prev = -1e9;
  keys.forEach(function (k, i) { var t0 = startOf(k[0]) + (k[2] || 0), n = keys[i + 1], lim = n ? startOf(n[0]) + (n[2] || 0) - .1 : end;
    var dur = Math.min(1.8, lim - t0); if (dur < 1) { t0 = Math.max(prev, lim - 1); dur = lim - t0; }
    fl.push([t0, dur, k[1]]); prev = t0 + dur; });
  return function (t) { var c = a; for (var i = 0; i < fl.length; i++) { var k = ease((t - fl[i][0]) / fl[i][1]); if (k <= 0) break; var b = fl[i][2];
    c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; } return c; };
}
function S(spec, C, draw) { var a0 = startOf(spec); shot(spec, function (u) { return C(a0 + u); }, draw, { tr: "fade" }); }
var C;

// 4 · «طب الدخان ده بيطلع منين أصلاً؟» — the whole shisha, its parts named one by one (a 1.5 s line: no fly)
C = camOf(W, [], 5);
S(4, C, function (u, d, t) { return pp() + L([0, 1, 2, 3, 4, 5, 6].map(function (k) { return at(u, .08 + .13 * k, .3); }), parts) + q(520, 640, at(u, .05, .3), 130); });
// 5 · the bowl cut open: ma'assel = tobacco, molasses, glycerin
C = camOf(W, [], 6);
S(5, C, function (u, d, t) { return pp() + L([0, 0, 0, at(u, .2, .3)], bowlA); });
S([5, 1], C, function (u, d, t) { return pp() + L([at(u, .05, .4), at(u, .5, .4), at(u, .95, .4), 1], bowlA); });
// 6 · the burning charcoal heats it until it smokes
C = camOf(W, [[[6, 1], [320, 520, 1.5], -.25]], 7);
S(6, C, function (u, d, t) { return pp() + L([at(u, .2, .4), 0], bowlB); });
S([6, 1], C, function (u, d, t) { return pp() + L([1, at(u, 1.0, .4)], bowlB); });
// 7 · when you draw, the smoke goes down the stem… into the water
C = camOf(W, [[[7, 2], [330, 600, 1.5], -.33]], 8);
S(7, C, function (u, d, t) { return pp() + L([0, 0], puff); });
S([7, 1], C, function (u, d, t) { return pp() + L([at(u, .1, .4), 0], puff); });
S([7, 2], C, function (u, d, t) { return pp() + L([1, at(u, .7, .4)], puff); });
// 8–9 · «طب المية بتعمل فيه إيه؟» — out from the tip of the stem under water: the smoke goes through it as bubbles
C = camOf([330, 600, 1.5], [[8, W]], 10);
S(8, C, function (u, d, t) { return pp() + L([0], bubbles) + q(520, 300, at(u, .3, .3), 140); });
S(9, C, function (u, d, t) { return pp() + L([at(u, .2, .4)], bubbles); });
// 10 · the water only touches the bubble's skin… what's inside comes out as it is
C = camOf(W, [[[10, 1], [450, 320, 1.7]], [[10, 2], W]], 11);
S(10, C, function (u, d, t) { return pp() + L([0, 0], bubbleCutPic); });
S([10, 1], C, function (u, d, t) { return pp() + L([at(u, .9, .4), 0], bubbleCutPic); });
S([10, 2], C, function (u, d, t) { return pp() + L([1, 0], bubbleCutPic); });
S([10, 3], C, function (u, d, t) { return pp() + L([1, at(u, .1, .4)], bubbleCutPic); });
// 11 · like pushing a closed bag under the water in the sink: wet outside, dry inside
C = camOf(W, [[[11, 2], [330, 500, 1.35]]], 12);
S(11, C, function (u, d, t) { return pp() + L([0, 0], sinkPic); });
S([11, 2], C, function (u, d, t) { return pp() + L([at(u, .1, .4), 0], sinkPic); });
S([11, 3], C, function (u, d, t) { return pp() + L([1, at(u, .5, .4)], sinkPic); });
// 12 · link in bio, over the bubble
function cliff() { return LABS([], bubbleCutPic); }
C = camOf(W, [], 14);
S(12, C, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in", sleeve: "#dfe6ea" }); });
// 13 · back to the shisha: so what does get caught? — the yellow base after an hour
S(13, C, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out", sleeve: "#dfe6ea" }); });
S([13, 1], C, function (u, d, t) { return pp() + L([0, 0, 0], hook2) + q(150, 300, at(u, .2, .3), 140); });
// 14 · a few heavy things dissolve in the water and colour it
C = camOf(W, [[[14, 1], [440, 560, 1.5], .4]], 15);
S(14, C, function (u, d, t) { return pp() + L([at(u, .1, .3), 0, 0], caught); });
S([14, 1], C, function (u, d, t) { return pp() + L([1, at(u, .1, .3), at(u, .4, .4)], caught); });
S([14, 2], C, function (u, d, t) { return pp() + L([1, 1, 1], caught); });
// 15 · but tar, cancer-causing chemicals and enough nicotine get through
C = camOf(W, [[[15, 2], [200, 260, 1.6]]], 16);
S(15, C, function (u, d, t) { return pp() + L([0, at(u, .2, .4), 0], passes); });
S([15, 1], C, function (u, d, t) { return pp() + L([0, 1, at(u, .1, .4)], passes); });
S([15, 2], C, function (u, d, t) { return pp() + L([at(u, .2, .4), 1, 1], passes); });
S([15, 3], C, function (u, d, t) { return pp() + L([1, 1, 1], passes); });
// 16 · carbon monoxide from the charcoal hardly dissolves in water at all
C = camOf(W, [[[16, 1], [400, 560, 1.3], .2]], 17);
S(16, C, function (u, d, t) { return pp() + L([0, at(u, .3, .3)], coPass); });
S([16, 1], C, function (u, d, t) { return pp() + L([0, 1], coPass); });
S([16, 2], C, function (u, d, t) { return pp() + L([at(u, .8, .4), 1], coPass); });
S([16, 3], C, function (u, d, t) { return pp() + L([1, 1], coPass); });
// 17 · that's the headache and the dizziness after the session
C = camOf(W, [[17, [320, 300, 1.25], .3]], 18);
S(17, C, function (u, d, t) { return pp() + L([0, 0], dizzy); });
S([17, 1], C, function (u, d, t) { return pp() + L([at(u, .1, .4), at(u, .5, .4)], dizzy); });
S([17, 2], C, function (u, d, t) { return pp() + L([1, 1], dizzy); });
// 18 · «طب أمال المية لازمتها إيه؟»
C = camOf(W, [], 19);
S(18, C, function (u, d, t) { return pp() + L([0], bubbles) + q(500, 300, at(u, .2, .3), 140); });
// 19 · it cools the smoke… so it's smooth and doesn't make you cough
C = camOf(W, [[[19, 1], [490, 440, 1.5], -.15]], 20);
S(19, C, function (u, d, t) { return pp() + L([at(u, .1, .3), at(u, .6, .3)], cool); });
S([19, 1], C, function (u, d, t) { return pp() + L([1, 1], cool); });
// 20 · the problem: it doesn't choke you, so you draw deeper and stay longer
C = camOf(W, [[20, [320, 420, 1.5], .3]], [20, 2]);
S(20, C, function (u, d, t) { return pp() + L([0], chest); });
S([20, 1], C, function (u, d, t) { return pp() + L([0], chest); });
C = camOf(W, [], 21);
S([20, 2], C, function (u, d, t) { return pp() + L([at(u, .1, .3), 0], deeper); });
S([20, 3], C, function (u, d, t) { return pp() + L([1, at(u, .1, .3)], deeper); });
// 21 · still think shisha is safer than cigarettes? No.
C = camOf(W, [], 22);
S(21, C, function (u, d, t) { return pp() + safer2(0, 0); });
S([21, 1], C, function (u, d, t) { return pp() + safer2(at(u, .1, .3), 0); });
S([21, 2], C, function (u, d, t) { return pp() + safer2(1, at(u, .05, .35)); });
// 22 · a cigarette is five minutes, a session an hour, puff after puff
C = camOf([200, 380, 1.5], [[[22, 1], [470, 420, 1.4], -.25]], 23);
S(22, C, function (u, d, t) { return pp() + times(); });
S([22, 1], C, function (u, d, t) { return pp() + times(); });
S([22, 2], C, function (u, d, t) { return pp() + times(); });
// 23 · in short: the water cools ✓ (seen whole), it doesn't clean ✗ (fly onto it); the smoke is smooth, not cleaner
C = camOf(W, [[[23, 2], [500, 360, 1.5], -.4], [[23, 4], W, -.4]], 24);
S(23, C, function (u, d, t) { return pp() + recap(); });
S([23, 1], C, function (u, d, t) { return pp() + recap(); });
S([23, 2], C, function (u, d, t) { return pp() + recap(); });
S([23, 3], C, function (u, d, t) { return pp() + recap(); });
// 24 · the oddest: WHO — an hour of shisha can mean 100 to 200 times one cigarette's smoke
C = camOf(W, [[[24, 2], [520, 520, 1.5]], [[24, 4], [120, 620, 1.8]], [[24, 5], W]], 25);
S(24, C, function (u, d, t) { return pp() + oddFact(); });
S([24, 2], C, function (u, d, t) { return pp() + oddFact(); });
S([24, 4], C, function (u, d, t) { return pp() + oddFact(); });
S([24, 5], C, function (u, d, t) { return pp() + oddFact(); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var u = t - window.TIMING.lines[li].start, s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -40) scale(.95)', hook1());
  else if (li === 1) s += G('translate(-16 -78) scale(.95)', LABS([at(u, 2.2, .4), at(u, 1.4, .4), at(u, .4, .3)], hook2));
  else s += G('translate(-16 -30) scale(.95)', LABS([at(u, 1.4, .4)], chest));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; var S = shishaAt(80, 170, .135, { k: 1.15 }), p = S.P.port;
  return Z.DEFS + Z.place(80, 170, .135, Z.hose([p, [p[0] + 50, p[1] - 6], [p[0] + 90, p[1] + 110], [p[0] + 70, -30]], { w: 13 })) + S.svg; };
SCENE.outro = function (svg, u, t) { window.__t = t; var S = shishaAt(110, 272, .3, { k: 1.15 }), P = S.P, c = S.at(P.coal), b = S.at(P.bowl), w = S.at([0, P.water + 30]);
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + S.svg + Z.bubbleCut(330, 140, .42, {}) + Z.place(510, 272, 1, Z.vase({ k: .62, yellow: .9, level: .56, bubbles: 3, stain: 1 }).svg) +
    callout("1", c[0] + 26, c[1], ease(u / .3)) + callout("2", b[0] + 30, b[1] + 10, ease(u / .3 - .5)) + callout("3", 400, 70, ease(u / .3 - 1)) + callout("4", 560, 200, ease(u / .3 - 1.5));
};
