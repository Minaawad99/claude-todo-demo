// ── «الروج الأحمر معمول من إيه؟» — shots. Drawings: draw.js, props.js, real.js, woman.js and the shared portrait (../refs/SOURCES.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about. Life: the measured movements
// (lipstick, pestle, spoon, ring, bite), her blinks, the colony breathing, lead running in the blood.
var Z = RL, CU = CLOSEUP, RED = "#b3142c", GREEN = "#4f8a3a", LEADC = "#4a6f8a", GOLD = "#8a6420", DARK = "#2a2016";
var ZDEFS = (CU.DEFS + Z.DEFS + Z.PDEFS).replace(/<(pattern|mask) /g, '<$1 visibility="visible" ');
function pp() { return paper() + ZDEFS; }
function flat(s) { return '<g data-flat="1">' + s + "</g>"; }                    // the drawings carry their own shading
function g(x, y, s, i) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + i + "</g>"; }
var W = [320, 393, 1];
var W1 = { base: "womanCasual", colors: { lip: "#c4142a", shirt: "#8fb0a8", shirtD: "#6a8d85" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', flat('<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800))); }
// a name on a leader line that starts on a busy drawing: dot, line, box
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var e = ease(k * 1.6), w = txt.length * 13 + 26, ax = Math.abs(lx - px) < w / 2 ? lx : lx < px ? lx + w / 2 : lx - w / 2, x = lerp(px, ax, e), y = lerp(py, ly, e);
  return flat('<path d="M' + px + ' ' + py + ' L' + f(x) + ' ' + f(y) + '" stroke="#fbf8f1" stroke-width="5" opacity=".8"/><path d="M' + px + ' ' + py + ' L' + f(x) + ' ' + f(y) + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + px + '" cy="' + py + '" r="4.6" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' + (k > .5 ? chip(txt, lx, ly, col, (k - .5) * 2, 21) : "")); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text text-anchor="middle" style="font:900 ' + (sz || 150) + "px 'Noto Sans Arabic';fill:" + ORANGE + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:10;stroke-linejoin:round">؟</text>'); }
function big(x, y, z, t, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text direction="ltr" text-anchor="middle" style="font:800 ' + z + "px 'Noto Serif',serif;fill:" + (col || "#8b0a20") + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:9;stroke-linejoin:round">' + t + "</text>"); }
function badge(x, y, r, ok, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * r / 82) + ')', flat('<circle r="82" fill="' + (ok ? OLIVE : "#b3142c") + '" stroke="#2a2016" stroke-width="4"/><path d="' + (ok ? "M-38 2L-10 32L42 -30" : "M-32 -32L32 32M32 -32L-32 32") + '" fill="none" stroke="#fbf8f1" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>')); }
function arr(x0, y0, x1, y1, k) { k = ease(k); if (k <= 0) return ""; var a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = 24, bx = X - Math.cos(a) * 10, by = Y - Math.sin(a) * 10;
  return flat('<path d="M' + x0 + " " + y0 + "L" + f(bx) + " " + f(by) + '" stroke="#fbf8f1" stroke-width="13" stroke-linecap="round"/><path d="M' + x0 + " " + y0 + "L" + f(bx) + " " + f(by) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(X) + " " + f(Y) + "L" + f(X - Math.cos(a - .5) * h) + " " + f(Y - Math.sin(a - .5) * h) + "L" + f(X - Math.cos(a + .5) * h) + " " + f(Y - Math.sin(a + .5) * h) + 'Z" fill="' + ORANGE + '" stroke="#2a2016" stroke-width="1.6"/>'); }
function grow(k, x, y, s) { k = pop(k); return k <= 0 ? "" : '<g transform="translate(' + x + " " + y + ") scale(" + f(k * 100) / 100 + ") translate(" + -x + " " + -y + ')">' + s + "</g>"; }

// ── pictures used more than once ──
function facePic(t, o) { return g(322, 486, .43, Z.woman(Object.assign({ t: t }, o || {}))); }
function lensColony(t, k) { return grow(k, 330, 545, Z.lens(330, 545, 178, Z.pad({ x: 330, y: 800, s: 2.1 }) + g(330, 545, .62, Z.colony({ t: t, n: .7 })), { handle: false })); }
function boxPic(k, hi) { return Z.carton({ x: 318, y: 262, s: .94, rot: 24 }) + grow(k, 330, 560, Z.lens(330, 560, 172, '<g transform="translate(330 560) rotate(8) scale(1.78) translate(' + -Z.CARM[0] + " " + -Z.CARM[1] + ')">' + Z.carton({ hi: hi == null ? 1 : hi }) + "</g>", { ang: 50 })); }
function crush(k) { return Z.palm({ x: -128, y: 150, s: .66, k: k }) + Z.lens(116, 158, 98, Z.bug({ x: 116, y: 158, s: 1.62, sd: 4, bare: .05, n: 3.4 }), { handle: false }); }
var SEVENTY = (function () { var s = ""; for (var i = 0; i < 112; i++) s += Z.bug({ x: 30 + (i % 16) * 38.5 + 30 * (CU.rnd(i) - .5), y: 562 + Math.floor(i / 16) * 31 + 24 * (CU.rnd(i + 5) - .5), s: .36, rot: 360 * CU.rnd(i + 9), sd: i, dry: 1, n: .4 }) + "\n"; return s.split("\n"); })();
var POW = Z.powder({ x: -86, y: 86, s: .4 }), RICE = Z.riceClose({ x: -190, y: -110, s: .8 }), RICE0 = Z.riceClose({ x: -190, y: -110, s: .8, stone: false }), PREG = null;
function eat(t) { var o = Object.assign({ x: 320, y: 690, s: 2.75, lw: .66, breath: .5 + .5 * Math.sin(t * 1.5), outfit: W1, legs: "stand" }, MOCAP.pose("eatSofa", .6 + t, ["fist", "relaxed"]), { face: { eyes: 1, mouth: "neutral", look: [0, .4] } }), P = PERSON.front(o), w = P.joints.wr[0], h = P.joints.head, d = Math.hypot(w[0] - h[0], w[1] - h[1]), k = CU.ease((250 - d) / 90), r = o.arms[0].rot * Math.PI / 180;
  if (k > 0) { var to = [h[0] + 8 - Math.cos(r) * 82, h[1] + 20 - Math.sin(r) * 82]; o.arms[0] = Object.assign({}, o.arms[0], { rel: null, front: true, to: [w[0] + (to[0] - w[0]) * k, w[1] + (to[1] - w[1]) * k] }); if (k > .55) o.face.mouth = "open"; P = PERSON.front(o); w = P.joints.wr[0]; }
  return P.svg + (t > 1.15 ? "" : g(w[0] + Math.cos(r) * 76, w[1] + Math.sin(r) * 76, .36, Z.berry({ rot: r * 57.3 - 90 }))); }
function preg(t, k) { var s = "", P = [[70, 300], [74, 210], [110, 130], [180, 92], [262, 104], [300, 180], [316, 260]], i; for (i = 0; i < 26 * k; i++) { var u = (i / 26 + t * .05) % 1, q = CU.at(P, u); s += Z.lead(q[0] + 10 * (CU.rnd(i) - .5), q[1] + 10 * (CU.rnd(i + 3) - .5), 5); } return g(-6, 70, .84, BR.pregCut({})) + flat(s); }

// 4 · «طب الروج الأحمر معمول من إيه أصلاً؟»
function stickPic() { return Z.stick({ x: 350, y: 90, s: 1.3, rot: 10 }) + Z.cap({ x: 60, y: 660, s: 1.1, rot: -14 }); }
shot(4, fly(W, [330, 300, 1.2], 2.2), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .3, .4), 190); }, { tr: "in" });
// 5 · wax, oil and colour… the colour often comes from an insect, the cochineal
function inPic(t) { return Z.inside({ x: 300, y: 60, s: 1.6, t: t }); }
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(inPic(t)) + lab(250, 300, 100, 190, "شمع", GOLD, at(u, .05, .5)) + lab(398, 302, 556, 230, "زيت", "#a86a10", at(u, .45, .5)) + lab(300, 560, 96, 560, "لون", RED, at(u, .9, .5)); }, { tr: "fade" });
shot([5, 1], fly(W, [290, 560, 1.9], 1.6), function (u, d, t) { return pp() + flat(inPic(t)) + lab(300, 560, 160, 500, "لون", RED, 1); });
shot([5, 2], fly([320, 393, .92], [320, 400, 1.08], 1.8), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 370, s: 4.4, sd: 4, bare: .06, n: 4, legs: 1 })) + lab(430, 260, 500, 110, "حشرة حقيقية", LEADC, at(u, .4, .5)); }, { tr: "fade" });
shot([5, 3], still(320, 400, 1.08), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 370, s: 4.4, sd: 4, bare: .06, n: 4, legs: 1 })) + lab(430, 260, 500, 110, "حشرة حقيقية", LEADC, 1) + chip("الدودة القرمزية", 320, 680, RED, at(u, .05, .35), 34); });
// 6 · on the prickly pear, white outside; crushed, it bleeds deep red
shot(6, holdFly(W, [320, 420, 1.22], .8, 1.4), function (u, d, t) { return pp() + flat(Z.cactus({ x: 320, y: 716, s: .84, t: t, bugs: .75 })) + lab(322, 222, 480, 170, "تين شوكي", OLIVE, at(u, .1, .5)); }, { tr: "fade" });
shot([6, 1], fly([320, 393, 1], [330, 400, 1.3], 2.2), function (u, d, t) { return pp() + flat(Z.pad({ x: 320, y: 1010, s: 4.1 }) + g(320, 390, 1, Z.colony({ t: t }))) + lab(262, 330, 180, 210, "شمع أبيض", LEADC, at(u, .5, .5)); }, { tr: "in" });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(crush(at(u, .55, 1))) + arr(190, 236, 274, 336, u / .4); }, { tr: "fade" });
shot([6, 3], fly(W, [330, 400, 1.55], 1.7), function (u, d, t) { return pp() + flat(crush(1)) + chip("ده لون الروج", 360, 590, RED, at(u, .5, .35), 26); });
// 7 · how does it reach your lips?
shot(7, fly([320, 330, 1.12], W, 1.5), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, look: [0, .1] })) + qm(520, 700, at(u, .4, .4), 150); }, { tr: "fade" });
// 8 · dried, ground, boiled, strained; half a kilo takes about 70,000 insects
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.tray({ x: 320, y: 560, s: 1.28 }) + Z.bug({ x: 190, y: 240, s: 2.3, sd: 6, bare: .1, n: 3.4 }) + grow(at(u, .1, .3), 476, 250, Z.bug({ x: 476, y: 250, s: 1.7, sd: 3, dry: 1, rot: 20 }))) + arr(310, 244, 380, 248, (u - .05) / .25); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.mortar({ x: 300, y: 430, s: 2.3, k: .45, t: t })); }, { tr: "fade" });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.pot({ x: 320, y: 340, s: 1.02, t: t })); }, { tr: "fade" });
shot([8, 3], fly([320, 420, 1.6], [320, 393, 1], 1.8), function (u, d, t) { return pp() + flat(POW) + chip("بودرة الكارمين", 320, 640, RED, at(u, .4, .35), 28); }, { tr: "fade" });
shot([8, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(POW + SEVENTY.slice(0, Math.floor(112 * at(u, .1, 1.3))).join("")) + chip("نص كيلو", 320, 130, GOLD, at(u, .1, .35), 34); });
shot([8, 5], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(POW + SEVENTY.join("")) + big(320, 130, 110, count(70000, at(u, 0, .9)), null, 1); });
// 9 · it is called carmine: that is the name on the box, with no word about an insect
var CARDS = [["كارمين", 110], ["CI 75470", 320], ["E120", 530]];
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 190, s: 2.5, sd: 9, bare: .1, n: 4 }) + CARDS.map(function (q, i) { var k = at(u, .3 + i * .3, .4); return arr(320 + (q[1] - 320) * .45, 330, q[1], 430, k) + grow(k, q[1], 490, '<rect x="' + (q[1] - 95) + '" y="446" width="190" height="92" rx="8" fill="#fbf6ea" stroke="#2a2016" stroke-width="2.6"/>' + Z.txt(q[0], q[1], 504, 34, "#8b0a20", 0, "Noto Sans Arabic", 800)); }).join("") + Z.smear({ x: 110, y: 655, s: 1.28 })); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(boxPic(at(u, -.1, .35))); }, { tr: "fade" });
shot([9, 2], fly(W, [330, 545, 1.55], 1.5), function (u, d, t) { return pp() + flat(boxPic(1)); });
shot([9, 3], fly([330, 545, 1.55], W, 1.7), function (u, d, t) { return pp() + flat(boxPic(1)) + grow(at(u, 1, .5), 556, 660, flat(Z.bug({ x: 556, y: 650, s: 1.3, sd: 2, n: 2 }))) + qm(550, 180, at(u, 1.2, .4), 130); });
// 10 · is it dangerous?
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, brows: "worried", browK: at(u, .1, .5), wide: .4 * at(u, .1, .5), smile: 1 - 1.4 * at(u, .1, .5) })) + qm(530, 700, at(u, .2, .4), 170); }, { tr: "fade" });
// 11 · not for most people; a few are allergic, sometimes badly
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, smile: 1.7 * at(u, 0, .6) })) + badge(530, 680, 66, 1, at(u, .5, .4)); });
function sw(k, face) { return Z.swollen({ k: k, face: face }); }
shot([11, 1], fly([320, 330, .96], [320, 330, 1.1], 1.8), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(at(u, .2, 1.8)))); }, { tr: "in" });
shot([11, 2], still(320, 330, 1.1), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(1) + G("", CU.dabsRash(), at(u, .05, .7)))) + lab(230, 318, 110, 150, "ورم", RED, at(u, .3, .5)) + lab(560, 330, 520, 180, "طفح", RED, at(u, .6, .5)); });
shot([11, 3], fly([322, 486, 2.1], W, 1.9), function (u, d, t) { return pp() + flat(g(322, 486, .43, sw(1, { hair: "brown", eyes: true, brows: "worried", wide: .8, t: t }) + CU.dabsRash())); }, { tr: "fade" });
// 12 · when is it really poisonous? when it is fake
shot(12, fly(W, [310, 290, 1.2], 1.8), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .2, .4), 170); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.stall({ x: 320, y: 640, s: 1 })) + badge(540, 160, 62, 0, at(u, .4, .4)); }, { tr: "fade" });
// 13 · a British lab: lead at 370 times the limit
function tubeP(t) { return Z.tube({ x: 90, y: 130, s: 1.5, t: t, lev: 100 }); }
function leadLens(t) { var s = '<rect x="200" y="290" width="420" height="420" fill="#c8405a"/>', i; for (i = 0; i < 34; i++) s += Z.lead(250 + 320 * CU.rnd(i * 3) + 5 * Math.sin(t * 1.1 + i), 340 + 320 * CU.rnd(i * 5 + 1) + 5 * Math.cos(t * .9 + i * 2), 9 + 9 * CU.rnd(i + 8)); return Z.lens(410, 500, 172, s + Z.lead(446, 478, 24), { handle: false }); }
function tubes(t) { return Z.tube({ x: 120, y: 240, s: 1.7, t: t, lev: 100 }) + Z.tube({ x: 320, y: 240, s: 1.7, t: t + 2, lev: 130 }) + Z.tube({ x: 520, y: 240, s: 1.7, t: t + 4, lev: 80 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubes(t)) + chip("معمل في بريطانيا", 320, 140, OLIVE, at(u, .2, .4), 28); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubeP(t) + G('translate(' + f(60 * (1 - at(u, 0, .6))) + ' 0)', Z.stick({ x: 420, y: 250, s: .82, rot: 14 }), at(u, 0, .4))) + chip("معمل في بريطانيا", 400, 170, OLIVE, 1, 28) + chip("مقلّد", 540, 640, RED, at(u, .5, .35), 30); });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubeP(t) + Z.lead(262, 210, 9 * at(u, .1, .4)) + G("", Z.txt("المسموح", 262, 262, 24, OLIVE, 0, "Noto Sans Arabic", 800), at(u, .3, .4)) + grow(at(u, .1, .5), 410, 500, leadLens(t))) + lab(446, 478, 500, 280, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(370 * at(u, .05, 1.5)); return pp() + flat(tubeP(t) + Z.lead(262, 210, 9) + Z.txt("المسموح", 262, 262, 24, OLIVE, 0, "Noto Sans Arabic", 800) + (n ? Z.leads({ x: 170, y: 330, n: n, cols: 23, r: 9 }) : "") + G("", Z.txt("اللي لقوه في المقلّد", 380, 706, 28, "#8b0a20", 0, "Noto Sans Arabic", 800), at(u, .9, .4))) + big(450, 240, 96, "×" + Math.max(1, n), null, 1); });
// 14 · lead hides in mineral colours, like small stones in rice; a decent factory cleans it out, nobody tests a fake
function minP(t) { return Z.lens(320, 390, 260, Z.mineral({ x: 320, y: 390, s: 1.62, lead: .1 }), { handle: false }); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(minP(t)) + lab(362, 200, 520, 90, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
shot([14, 1], fly(W, [350, 330, 1.5], 1.7), function (u, d, t) { return pp() + flat(minP(t)) + lab(362, 200, 440, 150, "رصاص", LEADC, 1) + chip("لون من معدن", 330, 480, RED, at(u, .4, .35), 24); });
shot([14, 2], fly([320, 393, 1], [330, 350, 1.35], 2), function (u, d, t) { return pp() + flat(RICE) + lab(270, 350, 150, 230, "زلطة", "#3b3438", at(u, .5, .5)); }, { tr: "fade" });
shot([14, 3], still(330, 350, 1.35), function (u, d, t) { var k = at(u, .2, 1.3); return pp() + flat(RICE0 + '<g transform="translate(' + f(-190 + 330 * k) + " " + f(-110 - 480 * k) + ") scale(.8) rotate(" + f(-14 * k) + ' 610 600)">' + Z.pebble() + "</g>") + badge(200, 540, 52, 1, at(u, 1.1, .4)); });
shot([14, 4], fly([330, 350, 1.35], W, 1.7), function (u, d, t) { return pp() + flat(RICE) + qm(500, 640, at(u, .5, .4), 170) + chip("مقلّد", 130, 690, RED, at(u, .9, .35), 30); }, { tr: "fade" });
// 15 · swallowed with every bite, stored in the bones for years, then it harms the kidneys and the brain
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eat(Math.min(2.2, u * .95)); }, { tr: "fade" });
function boneP(k) { return Z.bone({ x: 320, y: 400, s: 1.95, pb: k }); }
shot([15, 1], holdFly(W, [360, 470, 1.5], .9, 1.7), function (u, d, t) { return pp() + flat(boneP(at(u, .2, 1.8))) + lab(376, 520, 500, 600, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
function organs(k) { return Z.kidney({ x: 300, y: 215, s: 1.12, pb: .7 * k }) + Z.brain({ x: 320, y: 580, s: .72, pb: .6 * k }); }
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(organs(at(u, .1, .9))); }, { tr: "fade" });
shot([15, 3], fly(W, [320, 393, 1.12], 1.6), function (u, d, t) { return pp() + flat(organs(1)) + lab(480, 120, 540, 60, "الكلى", RED, at(u, .05, .4)) + lab(236, 520, 100, 460, "المخ", "#a9625c", at(u, .5, .4)); });
// 16 · in pregnancy it can leave the bone for the blood and reach the baby
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 0) + lab(500, 250, 560, 120, "العضم", GOLD, at(u, .4, .5)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, at(u, 0, 1.4)) + lab(500, 250, 560, 120, "العضم", GOLD, 1) + lab(180, 92, 130, 34, "الدم", RED, at(u, .7, .5)); });
shot([16, 2], fly(W, [210, 330, 1.6], 1.7), function (u, d, t) { return pp() + preg(t, 1); });
// 17 · the gold-ring myth
function ringP(t, k) { return Z.ringRub({ x: 10, y: 172, s: 1.56, t: t }); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(ringP(t)); }, { tr: "fade" });
shot([17, 1], camPath(W, [[.7, 1.6, [370, 400, 1.6]]]), function (u, d, t) { return pp() + flat(ringP(t)) + lab(398, 354, 450, 240, "دبلة دهب", GOLD, at(u, .2, .5)) + lab(330, 384, 230, 270, "اسودّ", "#3b3438", at(u, 1.5, .5)); });
shot([17, 2], still(370, 400, 1.6), function (u, d, t) { return pp() + flat(ringP(t)) + lab(330, 384, 230, 270, "اسودّ", "#3b3438", 1) + chip("رصاص؟", 440, 250, LEADC, at(u, .1, .35), 24); });
shot([17, 3], still(370, 400, 1.6), function (u, d, t) { return pp() + flat(ringP(t)) + badge(245, 232, 56, 0, at(u, 0, .3)) + chip("إشاعة", 440, 232, RED, at(u, .15, .3), 34); });
shot([17, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubes(t)) + badge(180, 130, 66, 1, at(u, .3, .4)) + chip("المعمل بس", 400, 135, OLIVE, at(u, .5, .35), 38); }, { tr: "fade" });
// 18 · the link in the bio (after second 60: the test on three episodes)
function ringScene() { return flat(ringP(0)); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ringScene(), u, { phase: "in" }); });
// 19 · back: do we throw ours away? no: 400 lipsticks tested in the US, none over the limit
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ringScene(), u, { phase: "out" }); });
shot([19, 1], fly(W, [350, 300, 1.3], 1.6), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .2, .4), 170); }, { tr: "fade" });
function rackP(n) { return Z.rack({ x: 320, y: 610, s: 1.32, n: 8, rows: n || 6 }); }
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + chip("معمل في أمريكا", 320, 150, OLIVE, at(u, .5, .35), 30); }, { tr: "fade" });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + chip("معمل في أمريكا", 320, 150, OLIVE, 1, 30) + big(320, 720, 76, count(400, at(u, 0, 1)) + " / 400", OLIVE, 1); });
shot([19, 4], fly([320, 393, 1], [320, 420, 1.1], 1.7), function (u, d, t) { return pp() + flat(rackP()) + badge(320, 165, 76, 1, at(u, .2, .4)) + big(320, 720, 76, "400 / 400", OLIVE, 1); });
// 20 · in short
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, smile: 1.4 })); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + badge(150, 150, 62, 1, at(u, .5, .4)) + chip("مكان مضمون", 390, 150, OLIVE, at(u, .2, .35), 36); }, { tr: "fade" });
shot([20, 2], fly([320, 393, 1.18], W, 1.6), function (u, d, t) { return pp() + flat(Z.tissue({ x: 320, y: 410, s: 2, kiss: at(u, .2, .8) })) + chip("قبل الأكل", 320, 700, LEADC, at(u, .5, .35), 34); }, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(.55) + CU.dabsRash())); }, { tr: "fade" });
shot([20, 4], holdFly(W, [330, 545, 1.5], .7, 1.6), function (u, d, t) { return pp() + flat(boxPic(at(u, .1, .5))); }, { tr: "fade" });
// 21 · the odd fact: the same insect is eaten, in strawberry yogurt and red sweets
shot(21, fly([320, 393, .94], [320, 393, 1.1], 1.8), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 390, s: 4.6, sd: 2, n: 4, legs: 1 })); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eat(Math.min(1.25, .5 + u * .7)); }, { tr: "fade" });
function yog(k) { return Z.yogurt({ x: 260, y: 560, s: 1.55 }) + grow(k, 520, 560, Z.lens(520, 560, 96, Z.bug({ x: 520, y: 560, s: 1.4, sd: 2 }), { handle: false })); }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(yog(at(u, .1, .35))) + arr(430, 500, 350, 450, (u - .4) / .3); }, { tr: "fade" });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(G('rotate(' + f(3 * Math.sin(t * 1.6)) + ' 240 640)', Z.lolly({ x: 240, y: 300, s: 1.7 })) + Z.jelly({ x: 420, y: 520, s: 2.1, rot: -14 }) + Z.jelly({ x: 520, y: 660, s: 1.8, rot: 24 })) + chip("E120", 460, 200, RED, at(u, .3, .35), 44); }, { tr: "fade" });

// short first words: these pictures come in a quarter of a second early, inside the pause before the line
[8, 13].forEach(function (i) { SH.forEach(function (q) { if (q.a === LN[i].start) q.a -= .25; }); });

// ── the hook card: 608 × 660, a new picture every second or two ──
SCENE.intro = function (svg, t, li) {
  window.__t = t; var a = LN[li].start, u = t - a, d = (li < 2 ? LN[li + 1].start : LN[3].start) - a, s = ZDEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/><g data-flat="1">';
  if (li === 0) s += g(304, 420, .44, Z.whook({ sec: 1.2 + t, from: 1.2, t: t + .6, look: [0, .15] }));
  else if (li === 1) { var c1 = d * .3, c2 = d * .7;                          // the lips → the colony in the lens → the crushed insect
    if (u < c1) s += g(304, 300, lerp(.8, .98, ease(u / c1)), Z.whook({ sec: 1.2 + t, from: 1.2, t: t, hair: false, eyes: false }));
    else if (u < c2) { var k = u - c1; s += g(-12, -74, 1, g(320, 236, .74, Z.woman({ red: 1, hair: false, eyes: false })) + lensColony(t, at(k, .05, .4)) + arr(330, 352, 330, 306, (k - .5) / .4)); }
    else { var k2 = u - c2; s += g(-12, -70, 1, crush(at(k2, .1, .8))); } }
  else s += g(-20 - 40 * at(u, .8, 1.6), -70 - 160 * at(u, .8, 1.6), lerp(1, 1.3, at(u, .8, 1.6)), boxPic(at(u, .15, .4)));
  return s + "</g></g>";
};
SCENE.bumper = function (u, t) { window.__t = t; return ZDEFS + flat(Z.stick({ x: 92, y: 18, s: .3, rot: 12 })); };
SCENE.outro = function (svg, u, t) { window.__t = t; return ZDEFS + flat(Z.bug({ x: 110, y: 140, s: 1.75, sd: 4, bare: .06, n: 2.4 }) + g(200, 72, .128, Z.powder({ x: 0, y: 0, s: 1 })) + Z.stick({ x: 540, y: 24, s: .48, rot: 12 })) + arr(186, 150, 226, 150, u / .4 - .4) + arr(430, 150, 474, 150, u / .4 - 1) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 310, 50, ease(u / .3 - .8)) + callout("3", 478, 50, ease(u / .3 - 1.6)); };
