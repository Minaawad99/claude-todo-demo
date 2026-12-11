// ── «مين ساكن في رموشك؟» — shots. Drawings in draw.js (DM.*, traced from real pictures, see ../refs/SOURCES.md) on top of
// «مكبس الرموش»'s kit (LC.*), people and hands from the shared person kit, the bio-link from the shared link-hook.
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: the mites walk, wiggle and squeeze, oil drops drift, the eye blinks, lashes fall.
var Z = DM, MO = Z.C;
function pp() { return paper() + LC.DEFS + DM.DEFS; }
var W = [320, 393, 1];
function deg(a) { return a * 57.2958; }
function blinkAt(t) { var p = (t % 3.7) / 3.7; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function lens(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + cx + "_" + cy;
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="5"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>'); }

// ── mites on the lid margin ──
// a mite walking on the skin from a follicle opening h = [x, y, edgeAngle, scale], out to dist (grows with time)
function walker(h, dist, turn, s, t, seed) { var away = h[2] + Math.PI / 2 + .1 + Math.PI + (turn || 0), wob = .12 * Math.sin(t * 1.3 + (seed || 0));
  var hx = h[0] + Math.cos(away + wob) * dist, hy = h[1] + Math.sin(away + wob) * dist; return Z.mite(hx, hy, s || .46, deg(away + wob) + 180, { walk: t * 8 + (seed || 0), seed: seed }); }
// a mite going head first into an opening: what is past the rim is hidden by a mask. depth: head distance past the centre
function intoHole(h, depth, s, k, t) { var inA = h[2] + Math.PI / 2 + .1, id = "mk" + k;
  var hx = h[0] + Math.cos(inA) * depth, hy = h[1] + Math.sin(inA) * depth;
  var rim = '<g transform="translate(' + f(h[0]) + ' ' + f(h[1]) + ') rotate(' + f(deg(h[2])) + ')"><ellipse cx="0" cy="0" rx="' + f(10 * h[3]) + '" ry="' + f(4.6 * h[3]) + '"/><rect x="' + f(-10 * h[3]) + '" y="0" width="' + f(20 * h[3]) + '" height="400"/></g>';
  return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1300" height="1400"><rect x="-300" y="-300" width="1300" height="1400" fill="#fff"/><g fill="#000">' + rim + '</g></mask>' +
    '<g mask="url(#' + id + ')">' + Z.mite(hx, hy, s, deg(inA) + 180, { squeeze: .5, seed: k, walk: t * 6 + k }) + '</g>'; }
function LM(o) { return Z.lidMargin(o).svg; }
function nightLM(t, k, extra) { return LM({ night: .7, mites: function (H) { var g = clamp(k); return walker(H[3], 30 + 150 * g, .15, .46, t, 1) + walker(H[6], 20 + 60 * g, -.25, .46, t, 2) + walker(H[10], 40 + 220 * g, .3, .46, t, 3) + walker(H[17], 10 + 50 * g, 0, .42, t, 4) + walker(H[22], 30 + 130 * g, -.2, .42, t, 5) + (extra ? extra(H) : ""); } }) + Z.moon(70, 70, 28); }

// ── the follicle in section ──
var FCP = [330, 150, .86];
var DAYM = [[.17, -1, 4, .55], [.2, 1, -5, .55], [.27, .1, 2, .5]];
function FC(o) { return Z.follicleCut(FCP[0], FCP[1], FCP[2], o); }
function dayFC(t, o) { return FC(Object.assign({ mites: DAYM, sebum: .4 }, o || {})); }

// ── people and things ──
function sleeper(t) {
  var bg = '<rect width="640" height="786" fill="#24314d"/><rect width="640" height="786" fill="url(#lcv)" opacity=".4"/>' + Z.moon(560, 70, 30);
  for (var i = 0; i < 18; i++) bg += '<circle cx="' + (LC.rnd(i) * 640).toFixed(0) + '" cy="' + (LC.rnd(i * 3) * 200).toFixed(0) + '" r="1.6" fill="#f6efcf" opacity="' + f(.4 + .4 * Math.sin(t * 2 + i)) + '"/>';
  var FL = 690, o = { x: 210, y: FL - 150, s: 1.18, dir: 1, rot: -90, outfit: "home", breath: (Math.sin(t * 1.4) + 1) / 2, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: 0, mouth: "neutral" } };
  var P = PERSON.side(o), hd = P.joints.head;
  return { svg: bg + Z.bed(330, FL - 92, 1) + Z.pillowSide(hd[0] + 4, FL - 112, 1.05) + P.svg + Z.blanket(hd[0] + 70, FL - 110, 1, 430) + '<rect width="640" height="786" fill="#1d2a44" opacity=".35"/>', head: hd };
}
function viewer(t, mouth) { return PERSON.front({ x: 300, y: 560, s: 1.55, legs: "stand", outfit: "casual", breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: 2 * Math.sin(t * .8) }, face: { mouth: mouth || "o", brows: "raised", eyes: blinkAt(t) > .5 ? .05 : 1.2 } }); }
function doctor(t, arm) { return PERSON.front({ x: 220, y: 520, s: 1.45, legs: "stand", outfit: "doctor", breath: (Math.sin(t * 1.6) + 1) / 2, face: { mouth: "smile", eyes: blinkAt(t + 1) > .5 ? .05 : 1 },
  arms: [{ rel: [-10, 60], hand: "relaxed", bend: 1 }, arm ? { to: [420, 350], hand: "point", bend: -1 } : { rel: [10, 62], hand: "relaxed", bend: -1 }] }).svg; }
function eyeF(t, o) { return LC.eyeFront(320, 330, 1.4, Object.assign({ curl: .5, blink: blinkAt(t), look: [.1 * Math.sin(t * .5), .05] }, o || {})); }
function bleph(t, k) { return Z.eyeBleph(320, 300, 1.45, { k: k }); }
function fallingLash(t, u0) { var p = clamp(u0), x = 330 + 60 * Math.sin(t * 1.3), y = 150 + p * 460; return LC.lashSvg(x, y, .4 + p * 2.4, 120, 6, .45, "#1e1712") + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="6" ry="4.5" fill="#f4ecd6" stroke="#8a7a5a"/>'; }

// 3 · «اسمهم ديموديكس…» — the mite itself, big, then its size against a millimetre
var MITEP = function (t) { return Z.mite(80, 300, 1.75, 14 + 1.5 * Math.sin(t * .7), { walk: t * 3 }); };
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, at(u, .3, .3), 30); }, { tr: "out" });
shot([3, 1], fly(W, [200, 330, 1.35], 1.8), function (u, d, t) { return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, 1, 30) + label(100, 302, 120, 200, "عتّ", BLUE, at(u, .6, .5), 26); });
shot([3, 2], fly([200, 330, 1.35], W, 1.8), function (u, d, t) {
  var sp = '<g transform="translate(540 620) scale(.9)">' + LC.solid([[0, -22], [16, -12], [18, 8], [0, 22], [-18, 8], [-16, -12]], "#5a4636", 1.6) + '<circle cx="0" cy="-30" r="12" fill="#4a382a" stroke="#2a2016" stroke-width="1.6"/>';
  [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) { var a = (-.9 + i * .55) * s; sp += LC.line([[s * 10, -10 + i * 8], [s * 40, -30 + i * 14], [s * 58, -6 + i * 18]], "#2a2016", 3); } });
  sp += '</g>';
  return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, 1, 30) + label(100, 302, 120, 200, "عتّ", BLUE, 1, 26) + G("", '<rect x="460" y="540" width="160" height="160" rx="10" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.4"/>' + sp, at(u, .2, .4)) + chip("قريب العنكبوت", 480, 740, OLIVE, at(u, .6, .3), 20);
});
shot([3, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, .8);
  return pp() + Z.ruler(40, 600, 1.85, 1) + Z.mite(40, 450, .65, 0, { walk: t * 3 }) + LC.lashSvg(0, 280, 0, 700, 55, .02, "#1e1712", true) +
    label(150, 452, 330, 380, "عتّ واحد ≈ 0.35 مم", ORANGE, at(u, .4, .5), 24) + label(430, 270, 430, 160, "رمشة واحدة، سُمكها ≈ 0.1 مم", MUTE, at(u, 1.0, .5), 22) + G("", LC.line([[40, 490], [40, 570]], ORANGE, 3) + LC.line([[235, 490], [235, 570]], ORANGE, 3), k);
}, { tr: "fade" });
// 4 · eight short legs up front, a long body like a worm
shot(4, fly(W, [160, 300, 1.7], 1.8), function (u, d, t) { return pp() + MITEP(t) + label(185, 270, 290, 150, "8 رجلين قصيرين", OLIVE, at(u, 1.2, .5), 22) + label(150, 330, 230, 400, "", OLIVE, 0); }, { tr: "fade" });
shot([4, 1], fly([160, 300, 1.7], [330, 380, 1.15], 1.8), function (u, d, t) { return pp() + MITEP(t) + label(185, 270, 290, 150, "8 رجلين قصيرين", OLIVE, 1, 22) + label(420, 390, 500, 250, "جسم طويل مخطط", BLUE, at(u, .8, .5), 24); });
// 5 · almost every adult has them… you too
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var P = viewer(t, "neutral"); return pp() + P.svg + chip("كل الكبار تقريبًا", 320, 80, ORANGE, at(u, .2, .3), 24); }, { tr: "fade" });
shot([5, 2], fly(W, [400, 260, 1.3], 1.8), function (u, d, t) {
  var P = viewer(t, "o"), hd = P.joints.head, lm = LM({ mites: function (H) { return intoHole(H[7], -20 + 8 * Math.sin(t * 2), .5, 31, t) + walker(H[14], 60 + 10 * Math.sin(t), .1, .5, t, 6); } });
  return pp() + P.svg + G("", LC.line([[hd[0] + 12, hd[1] - 6], [470, 200]], ORANGE, 3), at(u, .1, .3)) + lens(470, 170, 140, '<g transform="translate(470 170) scale(.6) translate(-300 -330)">' + lm + '</g>', at(u, .2, .5)) + chip("وانت كمان", 160, 120, ORANGE, at(u, .6, .3), 24);
});
// 6 · all day: head down inside the lash root, tails sticking out
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dayFC(t) + chip("طول النهار", 140, 60, OLIVE, at(u, .1, .3)) + label(286, 560, 120, 680, "جذر الرمش", OLIVE, at(u, .5, .5), 24); }, { tr: "fade" });
shot([6, 1], fly(W, [320, 260, 1.6], 1.8), function (u, d, t) { return pp() + dayFC(t) + label(325, 260, 160, 330, "راسهم لتحت", ORANGE, at(u, 1.2, .5), 22); });
shot([6, 2], fly([320, 260, 1.6], [330, 160, 1.8], 1.8), function (u, d, t) { return pp() + dayFC(t) + label(325, 260, 160, 330, "راسهم لتحت", ORANGE, 1, 22) + label(350, 130, 470, 60, "ديلهم برّه", BLUE, at(u, 1.0, .5), 20); });
// 7 · they eat the oil your skin makes to keep the lash healthy
var SEBM = [[.16, -1, 4, .55], [.24, 1, -6, .55]];
function sebScene(t, k) { return '<g transform="translate(320 393) scale(1.9) translate(-330 -260)">' + FC({ mites: SEBM, sebum: .4 + .6 * k }) + '</g>'; }
shot(7, fly([330, 393, .9], W, 1.8), function (u, d, t) { return pp() + sebScene(t, at(u, 0, 2)) + label(440, 330, 520, 560, "زيت الجلد", "#a8862e", at(u, .6, .5), 24); }, { tr: "in" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sebScene(t, 1) + label(440, 330, 520, 560, "زيت الجلد", "#a8862e", 1, 24) + label(300, 560, 150, 660, "بيتغذّوا عليه", ORANGE, at(u, .3, .5), 24); });
// 8 · at night they come out to find a mate… then lay eggs in the same root
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nightLM(t, at(u, 0, d)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 240, 1.35], 1.8), function (u, d, t) { var k = at(u, 0, 1.6);
  return pp() + LM({ night: .7, mites: function (H) { return Z.mite(200 + 30 * k, 270 - 8 * k, .5, 195, { walk: t * 8 }) + Z.mite(440 - 30 * k, 200 + 6 * k, .5, 15, { walk: t * 8 + 2 }) + walker(H[19], 80, .2, .45, t, 7); } }) + Z.moon(70, 70, 28) +
    G('translate(320 212) scale(' + f(pop(at(u, 1.4, .5)) * (1 + .08 * Math.sin(t * 6))) + ')', '<path d="M0 0 c-6 -10 -20 -6 -16 6 c3 8 16 14 16 14 c0 0 13 -6 16 -14 c4 -12 -10 -16 -16 -6 z" fill="#e06a6a" stroke="#2a2016" stroke-width="1.5"/>') + chip("شريك", 320, 120, ORANGE, at(u, 1.2, .3));
});
shot([8, 2], fly([320, 240, 1.35], W, 1.8), function (u, d, t) { var k = at(u, 0, d); return pp() + LM({ night: .5 * (1 - k), mites: function (H) { return intoHole(H[6], -50 + 60 * k, .46, 41, t) + intoHole(H[10], -60 + 60 * k, .46, 42, t); } }); });
shot([8, 3], still(W[0], W[1], W[2]), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4), k = at(u, .1, 1.2);
  var eggs = [[.38, -.8, .62 * k, 10, { glow: g }], [.45, .75, .62 * at(u, .5, .6), -12, { glow: g }], [.53, -.7, .58 * at(u, .9, .6), 6, { glow: g }]].filter(function (e) { return e[2] > .01; });
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55]], eggs: eggs }) + label(300, 470, 130, 600, "البيض", ORANGE, at(u, .5, .5), 26);
}, { tr: "fade" });
// 9 · «طب… إمتى يبقوا مشكلة بجد؟»
shot(9, camPath([330, 393, 1], [[.2, 1.8, [330, 300, 1.25]]]), function (u, d, t) { return pp() + dayFC(t) + q(140, 620, at(u, .2, .3)); }, { tr: "fade" });
shot([9, 1], still(330, 300, 1.25), function (u, d, t) { return pp() + dayFC(t) + q(140, 620, 1) + chip("مشكلة؟", 330, 120, ORANGE, at(u, .1, .3), 26); });
// 10 · the bio link: the drawing blurs, a hand taps the link; 11 · back to the mites
var HOOKSCENE = function (t) { return dayFC(t); };
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSCENE(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSCENE(t), u, { phase: "out" }); });
// 12 · the eggs hatch in a few days, the young grow in the same root
shot(12, fly(W, [320, 420, 1.45], 1.8), function (u, d, t) { var h = at(u, .4, 1.2);
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55]].concat(h > .3 ? [[.45, .7, -10, .32 * h, { larva: 1 }]] : []), eggs: [[.38, -.8, .62, 10, { hatch: h > .2 ? 1 : 0 }], [.45, .75, .62 * (1 - h), -12, { hatch: 1 }], [.53, -.7, .58, 6]].filter(function (e) { return e[2] > .05; }) }) + label(300, 470, 460, 560, "بيفقس", ORANGE, at(u, .8, .5), 24);
}, { tr: "fade" });
shot([12, 1], still(320, 420, 1.45), function (u, d, t) { var g = at(u, 0, d);
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55], [.45 - .12 * g, .7, -10, .32 + .12 * g, { larva: 1 }], [.5 - .1 * g, -.7, 8, .28 + .1 * g, { larva: 1 }]], eggs: [[.58, .3, .5, 0]] }) + label(300, 500, 470, 640, "عتّ صغير", BLUE, at(u, .3, .5), 22);
});
shot([12, 2], fly([320, 420, 1.45], W, 1.8), function (u, d, t) { return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55], [.32, .6, -10, .46], [.38, -.6, 8, .42, { larva: 1 }]] }) + chip("جوه نفس الجذر", 320, 70, OLIVE, at(u, .4, .3)); });
// 13 · if their number grows, one root is crammed with mites
var CROWD = [[.12, -1.1, 6, .5], [.14, .25, -3, .5], [.16, 1.15, -6, .5], [.22, -.7, 3, .5], [.26, .85, -4, .5], [.33, -1, 5, .46], [.36, .5, 0, .4, { larva: 1 }], [.42, -.5, 4, .38, { larva: 1 }]];
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); var n = 3 + Math.round(5 * k); return pp() + FC({ swell: k, mites: CROWD.slice(0, n), eggs: k > .5 ? [[.48, .8, .46, -10], [.52, -.85, .44, 8]] : [] }) + chip("العدد بيزيد", 160, 70, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([13, 1], fly(W, [320, 230, 1.5], 1.8), function (u, d, t) { return pp() + FC({ swell: 1, mites: CROWD, eggs: [[.48, .8, .46, -10, { hatch: 1 }], [.52, -.85, .44, 8], [.56, .75, .42, 0]] }) + label(250, 200, 160, 330, "متزنق", ORANGE, at(u, 1.0, .5), 24); });
// 14 · the lid turns red and itchy… white flakes wrap round the lashes
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); return pp() + bleph(t, .2 + .8 * k) + chip("يحمرّ ويهرش", 320, 640, ORANGE, at(u, .4, .3), 26); }, { tr: "fade" });
shot([14, 1], fly(W, [400, 250, 1.9], 1.8), function (u, d, t) { return pp() + bleph(t, 1) + label(421, 225, 320, 400, "قشر أبيض", "#6d6a64", at(u, 1.2, .5), 22); });
shot([14, 2], still(400, 250, 1.9), function (u, d, t) { return pp() + bleph(t, 1) + label(421, 225, 320, 400, "قشر أبيض", "#6d6a64", 1, 22) + label(380, 235, 300, 140, "ملفوف حوالين الرمش", ORANGE, at(u, .2, .5), 18); });
// 15 · the root widens and weakens… the lash falls on the pillow
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); return pp() + FC({ swell: 1, loose: .5 * k, mites: CROWD }) + chip("بيوسع ويضعف", 160, 70, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bleph(t, .9) + fallingLash(t, at(u, .1, d)); });
shot([15, 2], fly([320, 393, 1.0], [300, 380, 1.2], 1.8), function (u, d, t) { var k = at(u, 0, 1.2);
  return pp() + Z.pillow(320, 400, 1.05, { lashes: [[-20, -40 - 120 * (1 - k), -.35 + .6 * (1 - k), 1.1], [80, 90, .5, .8], [-120, 120, 2.6, .9]] }) + '<rect width="640" height="786" fill="#24314d" opacity=".12"/>' + label(222, 340, 150, 200, "البصيلة", ORANGE, at(u, 1.1, .5), 24);
}, { tr: "fade" });
// 16 · doctors say: clean the lid margin every day with a special lid cleanser
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, false) + chip("الدكاترة بيقولوا", 440, 140, BLUE, at(u, .2, .3), 24); }, { tr: "fade" });
function wipe(t, u) { var x = 200 + 120 * (.5 + .5 * Math.sin(u * 2.6)); return LC.eyeFront(320, 330, 1.4, { blink: 1, curl: .5 }) + Z.pad(x, 330, .9, -10) + PERSON.handTap([x - 10, 322], -2.3, .9, { sleeve: "#d79b8e" }); }
shot([16, 1], fly([320, 393, 1.0], [300, 340, 1.25], 1.8), function (u, d, t) { return pp() + wipe(t, u) + chip("حافة الجفن", 320, 560, OLIVE, at(u, .5, .3)); });
shot([16, 2], still(300, 340, 1.25), function (u, d, t) { return pp() + wipe(t, u + 1) + chip("غسول للجفون", 320, 560, BLUE, at(u, .1, .3)) + check(470, 200, .9, at(u, .5, .6), OLIVE); });
// 17 · take the makeup off before bed, don't share mascara
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { var x = 360 - 140 * at(u, .2, 1.4);
  return pp() + eyeF(t, { blink: 1, coat: 1 - at(u, .4, 1.2) }) + Z.pad(x, 330, .9, -10) + Z.moon(560, 80, 30) + chip("قبل ما تنام", 160, 90, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9);
  return pp() + LC.mascara(210 - 40 * (1 - k), 380, 1.15, -25) + LC.mascara(420 + 40 * (1 - k), 360, 1.15, 205) + cross(320, 380, 2.2, at(u, .8, .6)) + chip("ماتشاركش الماسكرا", 320, 620, "#c0392b", at(u, .9, .3)); }, { tr: "fade" });
// 18 · if the itch and flakes go on… see an eye doctor, there are special drops
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bleph(t, 1) + chip("لسه بيهرش؟", 320, 640, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, true) + Z.drops(500, 420, 1.2) + chip("دكتور عيون", 220, 90, OLIVE, at(u, .2, .3), 24); }, { tr: "fade" });
shot([18, 2], fly(W, [480, 330, 1.5], 1.8), function (u, d, t) { return pp() + doctor(t, true) + Z.drops(500, 420, 1.2, { drop: 1 }) + chip("نقط مخصوصة", 480, 600, BLUE, at(u, .8, .3), 22); });
// 19 · your lashes aren't just hair… they're a home with residents
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .6 }); }, { tr: "fade" });
shot([19, 1], fly([320, 393, 1.0], [330, 330, 1.15], 1.8), function (u, d, t) { var b = 4 * Math.sin(t * 2);
  return pp() + LM({ mites: function (H) { return intoHole(H[2], 10 + b, .46, 51, t) + intoHole(H[6], 20 - b, .46, 52, t) + intoHole(H[10], 4 + b, .46, 53, t) + intoHole(H[17], 14 - b, .42, 54, t) + intoHole(H[21], 6 + b, .4, 55, t); } }) + chip("سكان", 320, 80, ORANGE, at(u, .6, .3), 30); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
SCENE.intro = function (svg, t, li) {
  // line 0: asleep at night, a lens on his eye: mites crawl out. line 1: before morning they squeeze back into the roots
  var s = LC.DEFS + DM.DEFS, inner;
  if (li === 0) { var S = sleeper(t), k = clamp(t / 4); inner = S.svg + lens(330, 250, 190, '<g transform="translate(330 250) scale(.75) translate(-300 -330)">' + LM({ night: .6, mites: function (H) { return walker(H[5], 40 + 100 * k, .2, .5, t, 1) + walker(H[9], 20 + 60 * k, -.3, .5, t, 2) + walker(H[18], 10 + 40 * k, .1, .45, t, 3); } }) + '</g>', clamp(t / .5)) + LC.line([[S.head[0] + 8, S.head[1] - 6], [250, 420]], ORANGE, 3); }
  else { var u = t - LN[1].start, k2 = clamp(u / 3.5); inner = LM({ mites: function (H) { return intoHole(H[6], -60 + 50 * k2, .46, 61, t) + intoHole(H[10], -80 + 70 * k2, .46, 62, t) + walker(H[19], 110 - 60 * k2, 0, .42, t, 3); } }) + '<rect width="640" height="786" fill="#f3b46a" opacity=".1"/>'; }
  return s + '<g transform="scale(.95)">' + inner + '</g>';
};
SCENE.bumper = function (u, t) { return LC.DEFS + DM.DEFS + '<rect width="180" height="200" fill="#efe0c8"/>' + Z.mite(30, 120, .42, -12, { walk: t * 6 }); };
SCENE.outro = function (svg, u, t) {
  return LC.DEFS + DM.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + '<g transform="translate(330 20) scale(.36)">' + FC({ mites: DAYM, eggs: [[.42, .7, .6, -10]] }) + '</g>' + Z.mite(20, 150, .7, -8, { walk: t * 5 }) +
    callout("1", 60, 110, ease(u / .3)) + callout("2", 450, 230, ease(u / .3 - .5)) + callout("3", 520, 90, ease(u / .3 - 1)) + callout("4", 400, 200, ease(u / .3 - 1.5));
};
