// ── «الضوافر الصناعي بتعمل إيه في ضفرك؟» — shots. Drawings in draw.js (NL.*, traced from real pictures, see ../refs/SOURCES.md).
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: the hand sways, the matrix glows, germs wriggle, dust falls, drops shine.
var Z = NL, NC = Z.C, RED = "#c3203a", GREEN = "#4f8a3a", PURPLE = "#7a56a0", TEAL = "#4f8a7a", PINKL = "#b25a5f", BONEC = "#8a6a3a";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
// the fingertip section, two framings: the nail alone (S) and with a long acrylic tip (A)
var SX = 215, SY = 380, SS = 1.32, AX = 150, AY = 400, AS = 1.1;
function M(X, Y, S, lx, ly) { return [X + lx * S, Y + ly * S]; }
function cutS(o) { return Z.fingerCut(SX, SY, SS, Object.assign({ layers: 6 }, o || {})); }
function cutA(o) { return Z.fingerCut(AX, AY, AS, Object.assign({ layers: 6, acr: 1 }, o || {})); }
function labS(lx, ly, px, py, txt, col, k, sz) { var p = M(SX, SY, SS, lx, ly); return label(p[0], p[1], px, py, txt, col, k, sz || 24); }
function labA(lx, ly, px, py, txt, col, k, sz) { var p = M(AX, AY, AS, lx, ly); return label(p[0], p[1], px, py, txt, col, k, sz || 24); }
var GAP = M(AX, AY, AS, 250, -40);   // the gap under a lifted acrylic, for the camera
function hand(kind, x, y, s) { return Z.handBack(x || 320, y || 470, s || 1.6, { nails: kind, ring: 1 }); }
function tip(o, x, y, s) { return Z.tipTop(x || 320, y || 440, s || 1.7, o || {}); }
function gauge(x, y, v, k) { k = clamp(k); if (k <= 0) return ""; var h = 150 * v;
  return G('translate(' + f(x) + ' ' + f(y) + ')', '<rect x="-14" y="-80" width="28" height="160" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-8" y="' + f(74 - h) + '" width="16" height="' + f(h) + '" rx="8" fill="' + (v < .4 ? RED : TEAL) + '"/>' + T("السُمك", 0, 108, 18, INK, 800), k); }
function filing(t, x, y, s, rot) { return Z.buffer(x + 18 * Math.sin(t * 7), y, s, rot); }

// 4 · the rule: the nail you see is dead, and it can't repair itself
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 500, 1.5); });
shot([4, 1], fly(W, [320, 440, 1.0], 1.8), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75); }, { tr: "in" });
shot([4, 2], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + label(330, 270, 470, 120, "خلايا ميتة", MUTE, at(u, .1, .5), 26); });
shot([4, 3], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + label(330, 270, 470, 120, "خلايا ميتة", MUTE, 1, 26) + chip("مبيصلّحش نفسه", 320, 690, RED, at(u, .1, .3), 26) + cross(150, 690, .7, at(u, .3, .5)); });
// 5 · «طب الضفر أصلاً معمول من إيه؟»
shot(5, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + q(540, 640, at(u, .2, .3)); });
// 6 · thin layers of keratin, stacked like a ream of paper
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS() + labS(-80, 100, 110, 640, "الصباع من جوه", MUTE, at(u, .3, .5), 22); }, { tr: "in" });
shot([6, 1], fly(W, [400, 360, 1.7], 1.8), function (u, d, t) { return pp() + cutS() + labS(150, -24, 400, 250, "طبقات كيراتين", ORANGE, at(u, 1.2, .5), 22); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ream(300, 560, 1.35, { n: 22 }) + chip("رزمة ورق", 320, 140, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
// 7 · these layers give the nail its strength
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 3), P = M(SX, SY, SS, 150, -20);
  var sh = '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>';
  return pp() + cutS() + '<ellipse cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" rx="230" ry="34" fill="' + TEAL + '" opacity="' + f(.12 + .1 * gl) + '"/>' + G('translate(140 170) scale(' + f(pop(at(u, .2, 1))) + ')', sh) + chip("صلابة", 260, 170, TEAL, at(u, .4, .3), 24);
}, { tr: "fade" });
// 8 · «طب التركيب بيعمل فيه إيه؟» — the hand with long red nails
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("acrylic") + q(540, 650, at(u, .3, .3)); }, { tr: "fade" });
// 9 · before the fake nail goes on, they file your nail rough so the glue sticks
shot(9, still(320, 470, 1.0), function (u, d, t) { return pp() + tip({ filed: at(u, .4, 1) }, 320, 520, 1.5) + filing(t, 330, 300, 1.25, -6); }, { tr: "fade" });
shot([9, 1], still(320, 470, 1.0), function (u, d, t) {
  var dust = ""; for (var i = 0; i < 30; i++) { var p = (t * .5 + i / 30) % 1; dust += '<circle cx="' + f(230 + Z.rnd(i) * 200) + '" cy="' + f(300 + p * 180) + '" r="' + f(1.5 + Z.rnd(i * 5) * 2.5) + '" fill="#f0d7cf" stroke="#b98580" stroke-width=".6" opacity="' + f(1 - p) + '"/>'; }
  return pp() + tip({ filed: 1 }, 320, 520, 1.5) + filing(t, 330, 300, 1.25, -6) + dust + chip("برد السطح", 500, 140, ORANGE, at(u, .1, .3));
});
shot([9, 2], fly([320, 470, 1.0], [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + tip({ filed: 1 }, 320, 520, 1.5) + label(310, 420, 470, 640, "خشن", ORANGE, at(u, 1.2, .5), 26); });
// 10 · so every time, part of the ream is gone
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS({ filed: 1, thin: .35 * at(u, .1, 1.2), dust: 1 }) + filing(t, 420, 250, .9, -4) + chip("سطح خشن", 130, 130, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ream(300, 560, 1.35, { n: 22, lost: Math.min(3, Math.floor(u / .5)) }) + chip("جزء من الرزمة", 320, 140, ORANGE, at(u, 0, .3), 26); }, { tr: "fade" });
// 11 · with every new set: thinner, weaker, peels easily
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(3, 1 + Math.floor(u / .55)); return pp() + cutS({ thin: .35 + .5 * at(u, 0, 1.6), filed: .6 }) + chip("×" + n + " تركيبات", 130, 130, MUTE, 1) + gauge(560, 200, 1 - .7 * at(u, 0, 1.6), 1); }, { tr: "fade" });
shot([11, 1], fly(W, [400, 360, 1.6], 1.8), function (u, d, t) { return pp() + cutS({ thin: .85, filed: .6, crack: at(u, .8, .3) > .5 }) + labS(232, -14, 470, 560, "شرخ", RED, at(u, 1.1, .5), 22); });
shot([11, 2], fly([400, 360, 1.6], W, 1.8), function (u, d, t) { return pp() + cutS({ thin: .85, filed: .6, crack: 1 }) + chip("أضعف وأسهل يتقشّر", 400, 650, RED, at(u, .6, .3)) + gauge(560, 200, .3, 1); });
// 12 · not the worst part… the worst is when the fake nail starts lifting
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, acr: at(u, .1, 1) }) + labA(380, -10, 470, 190, "الضفر الصناعي", RED, at(u, .9, .5), 22); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3 }) + labA(380, -10, 470, 190, "الضفر الصناعي", RED, 1, 22) + labA(150, -24, 200, 640, "ضفرك الحقيقي", PINKL, at(u, .1, .5), 22); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .55 * at(u, .1, 1.2) }) + bang(470, 200, at(u, 1.0, .4)); });
// 13 · the link-in-bio hook: the section blurs, a phone comes up in her hand and a finger taps the link
function liftScene() { return cutA({ thin: .3, lift: .55 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(liftScene(), u, { phase: "in" }); });
// 14 · back to the nails: the gap under the lifted edge
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(liftScene(), u, { phase: "out" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .55 + .15 * at(u, 0, 1) }); });
shot([14, 2], fly(W, [GAP[0] - 30, GAP[1] + 10, 1.8], 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7 }) + labA(200, -44, 230, 230, "فراغ", MUTE, at(u, 1.2, .5), 22); });
shot([14, 3], still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7 }) + labA(200, -44, 230, 230, "فراغ", MUTE, 1, 22); });
// 15 · moisture gets trapped… a home for bacteria and fungi
shot(15, still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7, water: at(u, .1, .4) > .5 }) + labA(260, -50, 470, 230, "رطوبة", BLUE, at(u, .4, .5), 20); });
shot([15, 1], still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7, water: 1, germs: at(u, .1, .3) > .5 }) + labA(260, -50, 470, 230, "رطوبة", BLUE, 1, 20); });
shot([15, 2], fly([GAP[0] - 30, GAP[1] + 10, 1.8], W, 1.8), function (u, d, t) {
  return pp() + cutA({ thin: .3, lift: .7, water: 1, germs: 1, fungi: 1 }) + G("", Z.colony(450, 180, 130, { fungi: 1 }) + Z.line([GAP, [430, 310]], INK, 1.6), at(u, 1.2, .5)) + chip("بكتيريا", 160, 120, GREEN, at(u, 1.5, .3)) + chip("فطريات", 160, 180, PURPLE, at(u, 1.8, .3));
});
// 16 · «طب والشيل؟»
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("acrylic") + q(540, 650, at(u, .1, .3)); }, { tr: "fade" });
// 17 · acetone dries the nail and the skin around it, for a while
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.soak(300, 500, 1.35); }, { tr: "fade" });
shot([17, 1], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ dry: at(u, 0, 1) }, 320, 470, 1.65) + chip("جفاف", 470, 150, BONEC, at(u, .3, .3)); }, { tr: "fade" });
shot([17, 2], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ dry: 1 - .8 * at(u, .3, 1.6) }, 320, 470, 1.65) + chip("مؤقت", 470, 150, TEAL, at(u, .1, .3)) + check(360, 150, .6, at(u, .3, .5), TEAL); });
// 18 · pull it off by force and it rips off the top layers of your real nail
shot(18, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .2, 1.2), tw = M(AX, 480, AS, 290, -40);
  return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1 }) + Z.tweezers(lerp(620, tw[0] + 61 * 1.4, k), lerp(160, tw[1] - 18 * 1.4, k), 1.4, 165, { k: k });
}, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.0); return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 * k }) + Z.tweezers(470 + 61 * 1.4, 356 - 18 * 1.4 - 30 * k, 1.4, 165, { k: 1 }); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 }) + Z.tweezers(470 + 61 * 1.4, 326 - 18 * 1.4, 1.4, 165, { k: 1 }) + label(AX + 150 * AS, 480 - 62 * AS, 200, 170, "طبقات اتقلعت", RED, at(u, .1, .5), 24); });
shot([18, 3], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 }) + label(AX + 160 * AS, 480 - 22 * AS, 260, 560, "سطح مجروح", PINKL, at(u, 1.0, .5), 20); });
// 19 · like a sticker off a wall: it takes the paint with it
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sticker(300, 470, 1.05); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sticker(300, 470, 1.05) + chip("بتاخد الدهان معاها", 400, 690, BLUE, at(u, .1, .3)); });
// 20 · «طب هيرجع زي الأول؟» — the damaged nail
shot(20, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ damage: 1 }, 320, 440, 1.75) + q(540, 650, at(u, .1, .3)); }, { tr: "fade" });
// 21 · the damaged part, no… the new nail grows from under the skin and pushes the old one forward
shot(21, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ damage: 1 }, 320, 440, 1.75) + cross(320, 260, 1.4, at(u, .1, .6)); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS({ grow: 1 }); }, { tr: "fade" });
shot([21, 2], fly(W, [250, 420, 1.7], 1.8), function (u, d, t) { return pp() + cutS({ grow: 1 }) + labS(-80, 30, 190, 560, "منطقة النمو", "#c0394f", at(u, 1.0, .5), 22); });
shot([21, 3], fly([250, 420, 1.7], W, 1.8), function (u, d, t) { var k = at(u, .3, 1.4); return pp() + cutS({ grow: 1 }) + labS(-80, 30, 110, 610, "منطقة النمو", "#c0394f", 1, 22) + (k > 0 ? Z.arrow([M(SX, SY, SS, 0, -64), M(SX, SY, SS, 40 + 100 * k, -80), M(SX, SY, SS, 60 + 200 * k, -84)], "#c0394f", 6) : ""); });
// 22 · four to six months until the whole nail is replaced
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .2, d + 1.5), bar = '<rect x="120" y="680" width="400" height="22" rx="11" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="120" y="680" width="' + f(400 * g) + '" height="22" rx="11" fill="' + TEAL + '"/>';
  return pp() + cutS({ grow: 1 }) + Z.arrow([M(SX, SY, SS, 0, -64), M(SX, SY, SS, 140, -80), M(SX, SY, SS, 260, -84)], "#c0394f", 6) + G('translate(470 150) scale(' + f(pop(at(u, .1, 1))) + ')', '<rect x="-110" y="-46" width="220" height="92" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("4–6", -30, 18, 54, ORANGE) + T("شهور", 62, 14, 26, INK, 800)) + bar;
});
// 23 · the myth: the nail needs to breathe… no, it's fed by the blood
function o2(k, crossed) { k = pop(k); if (k <= 0) return ""; return G('translate(470 160) scale(' + f(k) + ')', '<circle r="56" fill="#dbe9f2" stroke="' + INK + '" stroke-width="2.4"/><text x="0" y="14" text-anchor="middle" style="font:800 40px \'Noto Sans\';fill:' + BLUE + '">O<tspan font-size="22" dy="8">2</tspan></text>'); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS(); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = (t * .6) % 1; return pp() + cutS() + o2(at(u, .1, 1)) + '<circle cx="' + f(400 - 40 * b) + '" cy="' + f(250 + 50 * b) + '" r="8" fill="#dbe9f2" stroke="' + BLUE + '" stroke-width="1.5" opacity="' + f(1 - b) + '"/>' + chip("يتنفّس؟", 470, 250, BLUE, at(u, .3, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS() + o2(1) + cross(470, 160, 1.3, at(u, 0, .5)); });
shot([23, 3], fly(W, [300, 420, 1.5], 1.8), function (u, d, t) { return pp() + cutS({ blood: 1 }) + o2(1) + cross(470, 160, 1.3, 1); });
shot([23, 4], still(300, 420, 1.5), function (u, d, t) { return pp() + cutS({ blood: 1 }) + labS(60, 32, 300, 560, "الدم", "#c0394f", at(u, .1, .5), 24); });
// 24 · bottom line: rest between sets, no over-filing, never pull it off
function tipsRow(n, u) { var s = "", L = [["cal", "راحة بين التركيب", TEAL], ["file", "متبرديش زيادة", "#c97a86"], ["force", "متشدّيهوش بالعافية", RED]];
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .4) : 1; s += G('translate(' + (120 + i * 200) + ' 130) scale(' + f(.95 * pop(k)) + ')', Z.tipIcon(0, 0, L[i][0], L[i][1], L[i][2])); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(1, u); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(2, u); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(3, u) + chip("ضفر سليم", 470, 310, GREEN, at(u, .6, .3)) + check(360, 310, .6, at(u, .8, .5), GREEN); });
// 25 · the weirdest: a green spot under the fake nail is a bacteria colony
var CLEAR = "rgba(236,170,175,.55)";
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: at(u, .3, .3) > .5 }, 320, 600, 1.25); }, { tr: "fade" });
shot([25, 1], fly(W, [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 320, 600, 1.25) + label(330, 515, 470, 640, "بقعة خضرا", GREEN, at(u, 1.0, .5), 22); });
shot([25, 2], fly([320, 520, 1.5], W, 1.8), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 210, 590, 1.2) + chip("مش صبغة", 470, 420, MUTE, at(u, .6, .3)) + cross(470, 420, .9, at(u, .9, .5)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 210, 590, 1.2) + G("", Z.colony(470, 220, 130) + Z.line([[226, 540], [380, 320]], INK, 1.6), at(u, 0, .4)) + chip("بكتيريا", 470, 420, GREEN, at(u, .4, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the hand with long red acrylic nails. line 1: the same, a gentle turn. line 2: after removal, thin and peeling
  var s = Z.DEFS;
  if (li < 2) s += Z.handBack(304, 380, 1.3, { nails: "acrylic", ring: 1 });
  else s += Z.handBack(200, 430, .95, { nails: "damaged", ring: 1 }) + '<circle cx="430" cy="230" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="inP"><circle cx="430" cy="230" r="137"/></clipPath><g clip-path="url(#inP)">' + Z.tipTop(430, 300, 1.05, { damage: 1 }) + '</g>';
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.tipTop(90, 168, .42, { acr: 1, len: 120 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.fingerCut(250, 140, .62, { layers: 6, thin: .3, acr: 1, lift: .55, water: 1, germs: 1 }) +
    callout("1", 300, 175, ease(u / .3)) + callout("2", 250, 90, ease(u / .3 - .5)) + callout("3", 440, 95, ease(u / .3 - 1)) + callout("4", 190, 175, ease(u / .3 - 1.5));
};
