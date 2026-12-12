// ── «إزاي المهبل بيوسع وبيرجع تاني؟» — shots. Drawings in draw.js (PH.*, traced from real references, see ../refs/SOURCES.md),
// women from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: the body breathes, folds sway, blood runs in the lining.
var Z = PH, MUTE = "#6d6a64", RED = "#b8262b";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var MOM = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
var PS = 1.42, PX = -165 * PS + 10, PY = 60;                                 // the pelvis section across the panel
function pq(x, y) { return [PX + x * PS, PY + y * PS]; }                      // a point of the section → panel
function pel(o) { return G('translate(' + f(PX) + ' ' + f(PY) + ') scale(' + PS + ')', Z.pelvisSide(o || {})); }
function camOn(x, y, z) { var p = pq(x, y); return [p[0], p[1], z]; }
var VAG = camOn(398, 290, 1.9), UTR = camOn(360, 170, 1.6), FLR = camOn(440, 330, 1.7), BLD = camOn(330, 280, 1.7);
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function upArrows(t, pts, k) { return G("", pts.map(function (q0) { var p = pq(q0[0], q0[1]), b = 6 * Math.sin(t * 3); return '<path d="M' + f(p[0]) + ' ' + f(p[1] + 34 - b) + ' v-36" stroke="' + ORANGE + '" stroke-width="6"/><path d="M' + f(p[0] - 11) + ' ' + f(p[1] - 2 - b) + ' l11 -16 l11 16Z" fill="' + ORANGE + '"/>'; }).join(""), k); }
function squeezeAt(t) { var c = (t % 2.2) / 2.2; return c < .45 ? ease(c / .45) : c < .7 ? 1 : 1 - ease((c - .7) / .3); }
// the vaginal wall opened out, centred in the panel
function rug(o, s) { var r = Z.rugae(o); return { svg: G('translate(320 400) scale(' + (s || 1.15) + ')', r.svg), W: r.W * (s || 1.15) }; }
// the people
function mom(o) { var s = o.s || 1.2, x = o.x || 320, y = (o.floor || 770) - 208 * s; return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(Z.now() * 1.5) }, o.p || {}, { x: x, y: y, s: s })); }
function blink(t) { var p = (t % 3.9) / 3.9; return p > .955 ? .1 : 1; }
function baby(x, y, s) {
  var b = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(-18)">';
  b += Z.solid([[-64, 0], [-40, -30], [20, -34], [62, -12], [60, 16], [20, 34], [-40, 30]], "#f2e8cf", 2) + '<path d="M-40 -20 Q-10 6 30 -24 M-30 18 Q0 4 34 22" stroke="#d8c9a3" stroke-width="2" fill="none"/>';
  b += Z.solid([[-72, -6], [-66, -26], [-46, -32], [-26, -24], [-21, -4], [-28, 14], [-46, 20], [-66, 12]], "#e9b096", 2);
  b += '<path d="M-58 -8 q4 3 8 0 M-44 -10 q4 3 8 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-52 4 q4 3 8 0" stroke="#b5604a" stroke-width="1.6" fill="none"/><ellipse cx="-62" cy="0" rx="5" ry="3" fill="#e98f7c" opacity=".6"/>';
  return b + '</g>';
}
function momBaby(t, x, floor, s) { var y = floor - 208 * s; return PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "frown", brows: "worried", look: [0, .5], eyes: blink(t) }, head: { tilt: -6, nod: .25 },
  arms: [{ to: [x + 30 * s, y - 92 * s], bend: -1, hand: "relaxed" }, { to: [x - 34 * s, y - 70 * s], bend: 1, hand: "relaxed" }] }).svg + baby(x - 4, y - 92 * s + 1.5 * Math.sin(t * 2), 1.3 * s / 1.6); }

// 4 · «طب إزاي بيوسع كده أصلاً؟» — the whole section, the vagina lit
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var p = pq(398, 300); return pp() + pel({ hl: "vagina", dim: .4 * at(u, .1, .5) }) + label(p[0], p[1], 520, 700, "المهبل", ORANGE, at(u, .2, .5), 26) + q(560, 200, at(u, .6, .3)); });
// 5 · its walls are lined with transverse folds: fly onto the vagina, then the wall opened out
shot(5, fly(W, VAG, 1.8), function (u, d, t) { return pp() + pel({ hl: "vagina", dim: .4 }); });
shot([5, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: 0 }); return pp() + r.svg + label(320, 330, 500, 90, "ثنية", ORANGE, at(u, .4, .5), 24); }, { tr: "in" });
shot([5, 2], fly([320, 400, 1], [320, 400, 1.18], 1.8), function (u, d, t) { var r = rug({ open: 0 }); return pp() + r.svg + label(320, 330, 500, 90, "ثنية", ORANGE, 1, 24) + chip("الثنيات المهبلية", 320, 730, OLIVE, at(u, .2, .3), 24); });
// 6 · like a pleated skirt: folded hanging, flat when pulled
shot(6, still(320, 400, 1), function (u, d, t) { return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: 0 })); }, { tr: "out" });
shot([6, 1], still(320, 400, 1), function (u, d, t) { return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: 0 })) + chip("مطبّقة", 320, 700, MUTE, at(u, .1, .3), 24); });
shot([6, 2], still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: k })) + arrow(150, 640, 60, 640, ORANGE, 6, k) + arrow(490, 640, 580, 640, ORANGE, 6, k) + chip("اتفردت", 320, 720, ORANGE, at(u, 1.0, .3), 24); });
// 7 · at birth the folds unfold and the head passes
shot(7, still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.6), r = rug({ open: k }); return pp() + r.svg + chip("بتتفرد", 320, 730, ORANGE, at(u, 1.2, .3), 24); }, { tr: "in" });
shot([7, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: 1, head: at(u, 0, 1.8) * .8 }); return pp() + r.svg + measure(320 - r.W, 80, 320 + r.W, 80, at(u, .3, .6), "حوالي 10 سم", 22); });
// 8 · it recovers over months; Kegels help
shot(8, still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.6), r = rug({ open: 1 - .9 * k }); return pp() + r.svg + chip("بيرجع", 320, 730, BLUE, at(u, .4, .3), 24); });
shot([8, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: .1 }); return pp() + r.svg + chip("شهور", 320, 90, INK, at(u, .1, .3), 26) + check(450, 90, .5, at(u, .4, .5), OLIVE); });
shot([8, 2], fly(W, FLR, 1.8), function (u, d, t) { var p = pq(500, 320); return pp() + pel({ floor: 1, squeeze: squeezeAt(t), hl: "floor", dim: .45 }) + upArrows(t, [[330, 382], [440, 392], [520, 352]], at(u, .4, .4)) + label(p[0], p[1], 470, 700, "عضلات قاع الحوض", ORANGE, at(u, .2, .5), 22); }, { tr: "out" });
// 9 · the link-in-bio hook over the Kegel scene; 10 · back to the vagina
function kegelScene(t) { return pp() + pel({ floor: 1, squeeze: squeezeAt(t), hl: "floor", dim: .45 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), u, { phase: "in" }); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), t - LN[9].start, { phase: "in" }); });
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pel({ hl: "vagina", dim: .3 }) + q(540, 200, at(u, .2, .3)); }, { tr: "fade" });
// 11 · it changes shape: the top lengthens and balloons
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + pel({ tent: k, hl: "vagina", dim: .3 }); });
shot([11, 1], fly(W, camOn(405, 255, 1.7), 1.8), function (u, d, t) { return pp() + pel({ tent: 1, hl: "vagina", dim: .3 }); });
shot([11, 2], still(camOn(405, 255, 1.7)[0], camOn(405, 255, 1.7)[1], 1.7), function (u, d, t) { var p = pq(412, 252), b = .9 + .1 * Math.sin(t * 2.4); return pp() + pel({ tent: b, hl: "vagina", dim: .3 }) + label(p[0], p[1], p[0] + 30, p[1] - 140, "زي البالونة", ORANGE, at(u, .2, .5), 20); });
// 12 · the uterus and cervix lift out of the way
shot(12, fly(camOn(405, 255, 1.7), UTR, 1.8), function (u, d, t) { var p = pq(330, 118); return pp() + pel({ tent: 1, hl: "uterus", dim: .3 }) + label(p[0], p[1], p[0] - 60, p[1] - 70, "الرحم بيترفع", OLIVE, at(u, 1.2, .5), 20); });
shot([12, 1], fly(UTR, W, 1.8), function (u, d, t) { var k = .6 + .4 * Math.sin(t * 1.2); return pp() + pel({ tent: k, hl: "uterus", dim: .3 }) + chip("بيفسحوا الطريق", 320, 720, OLIVE, at(u, .6, .3), 22); });
// 13 · like a tent when you push its pole up
shot(13, still(320, 400, 1), function (u, d, t) { var tt = Z.tent({ pole: at(u, .2, 1.6) }); return pp() + G('translate(320 470) scale(1.05)', tt.svg) + arrow(320, 700, 320, 600, ORANGE, 6, at(u, .1, .4)); }, { tr: "fade" });
shot([13, 1], fly([320, 400, 1], [320, 420, 1.45], 1.8), function (u, d, t) { return pp() + G('translate(320 470) scale(1.05)', Z.tent({ pole: 1 }).svg) + label(330, 480, 480, 250, "وسعت من جوه", ORANGE, at(u, .8, .5), 22); });
// 14 · that takes time, so rushing hurts
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = .5 + .5 * Math.sin(t * .9); return pp() + pel({ tent: k, hl: "vagina", dim: .3 }) + chip("بياخد وقت", 520, 110, BLUE, at(u, .1, .3), 22); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pel({ tent: .15, hl: "vagina", dim: .3 }) + G('translate(540 150) scale(' + f(pop(at(u, .1, .4)) * (1 + .06 * Math.sin(t * 8))) + ')', Z.bolt()) + chip("بيوجع", 540, 260, ORANGE, at(u, .3, .3), 24); });
// 15 · «طب ليه بيلم بسرعة؟» — a block of the lining
var LB = [330, 420, 1.18];
function lin(o) { var r = Z.lining(o || {}); return { svg: G('translate(' + LB[0] + ' ' + LB[1] + ') scale(' + LB[2] + ')', r.svg), y: function (k) { return LB[1] + LB[2] * r.y[k]; } }; }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lin().svg + q(540, 180, at(u, .2, .3), 110); }, { tr: "fade" });
// 16 · soft, moist, full of blood
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin(); return pp() + L0.svg + label(250, L0.y("surf") + 8, 130, 140, "مبلولة", BLUE, at(u, .2, .5), 24) + label(420, L0.y("epi"), 540, 150, "طرية", OLIVE, at(u, .7, .5), 24); });
shot([16, 1], fly(W, [260, 470, 1.7], 1.8), function (u, d, t) { var L0 = lin(); return pp() + L0.svg + label(210, L0.y("lp") + 20, 190, 650, "دم كتير", RED, at(u, 1.2, .5), 22); });
// 17 · just like inside your mouth: a bitten cheek heals in days
var MB = [320, 390, 1.35];
function mo(h) { return G('translate(' + MB[0] + ' ' + MB[1] + ') scale(' + MB[2] + ')', Z.mouth({ heal: h })); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mo(0); }, { tr: "fade" });
shot([17, 1], fly(W, [440, 410, 1.6], 1.8), function (u, d, t) { return pp() + mo(0) + label(MB[0] + MB[2] * 104, MB[1] + MB[2] * 12, 470, 600, "عضّة", ORANGE, at(u, 1.0, .5), 22); });
shot([17, 2], fly([440, 410, 1.6], W, 1.8), function (u, d, t) { return pp() + mo(at(u, .3, 1.6)) + chip("كام يوم", 320, 700, OLIVE, at(u, .6, .3), 26) + check(440, 700, .5, at(u, 1.2, .5), OLIVE); });
// 18 · small tears, even from birth, close in a few weeks
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin({ wound: at(u, .1, .5), heal: 0 }); return pp() + L0.svg + label(LB[0] - LB[2] * 20, L0.y("surf") + 30, 160, 140, "جرح صغير", ORANGE, at(u, .4, .5), 22); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin({ wound: 1, heal: .45 * at(u, 0, 1.4) }); return pp() + L0.svg + label(LB[0] - LB[2] * 20, L0.y("surf") + 30, 160, 140, "جرح صغير", ORANGE, 1, 22); });
shot([18, 2], fly(W, [330, 330, 1.5], 1.8), function (u, d, t) { var L0 = lin({ wound: 1, heal: .45 + .55 * at(u, .2, 1.6) }); return pp() + L0.svg + chip("كام أسبوع", 330, 200, INK, at(u, .4, .3), 24); });
// 19 · but some things you shouldn't keep quiet about
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom({ s: 1.5, floor: 830, p: { face: { mouth: "neutral", brows: "raised", eyes: blink(t) }, arms: [{ rel: [-20, 70], bend: 1, hand: "relaxed" }, { rel: [20, 70], bend: -1, hand: "relaxed" }] } }).svg + chip("!", 520, 150, ORANGE, at(u, .2, .3), 60); }, { tr: "fade" });
// 20 · the three signs: pain, a heavy dragging feeling, leaking with a laugh
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { var s = 1.4, x = 340, y = 830 - 208 * s;
  var P0 = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "frown", brows: "worried", eyes: .8 * blink(t) }, head: { tilt: 8 }, arms: [{ to: [x - 22 * s, y - 6 * s], bend: 1, hand: "flat" }, { to: [x + 22 * s, y - 10 * s], bend: -1, hand: "flat" }] });
  return pp() + P0.svg + G('translate(130 200) scale(' + f(pop(at(u, .2, .4))) + ')', Z.bolt()) + chip("وجع", 130, 300, ORANGE, at(u, .4, .3), 24); });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); var p = pq(380, 255); return pp() + pel({ prolapse: k, hl: "uterus", dim: .4 }) + G('translate(560 120) scale(' + f(.8 * pop(at(u, .2, .4))) + ')', Z.weight()) + label(p[0], p[1] + 40 * k, 460, 600, "تقل لتحت", ORANGE, at(u, 1.0, .5), 22); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = .95, x = 505, y = 775 - 208 * s, ps = 1.08, px = -165 * ps - 4, py = 30;
  var P0 = PERSON.front({ x: x, y: y + 2 * Math.sin(t * 9), s: s, legs: "stand", outfit: MOM, face: { mouth: "grin", eyes: .25 }, head: { tilt: -10 + 3 * Math.sin(t * 9) }, arms: [{ to: [x - 30 * s, y - 128 * s], bend: -1, hand: "relaxed" }, { to: [x + 24 * s, y - 8 * s], bend: 1, hand: "relaxed" }] });
  return pp() + G('translate(' + f(px) + ' ' + py + ') scale(' + ps + ')', Z.pelvisSide({ leak: at(u, .3, 1), hl: "bladder", dim: .45 })) + P0.svg + chip("هاهاها", 430, 300, ORANGE, at(u, .1, .3)) + chip("بتنقطي", 150, 620, BLUE, at(u, .8, .3), 24); });
// 21 · see a gynaecologist or a pelvic-floor physio
function clinic(t, u, n) { var y = 770 - 208;
  var M = PERSON.front({ x: 190, y: y, s: 1, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", look: [.6, 0], eyes: blink(t) }, head: { turn: .4 } });
  var D = PERSON.front({ x: 450, y: y - 6, s: 1.04, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.5 + 1), face: { mouth: (t * 3 | 0) % 2 ? "open" : "smile", look: [-.6, 0], eyes: blink(t + 1) }, head: { turn: -.4 } });
  return pp() + M.svg + D.svg + chip("دكتور نسا", 450, 120, OLIVE, n === 0 ? at(u, .2, .3) : 1, 24) + (n > 0 ? chip("علاج طبيعي لقاع الحوض", 450, 172, BLUE, at(u, .1, .3), 22) : ""); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return clinic(t, u, 0); }, { tr: "fade" });
shot([21, 1], fly(W, [400, 330, 1.25], 1.8), function (u, d, t) { return clinic(t, u, 1); });
// 22 · many think it's normal and must be endured… no: common and treatable
function thinker(t, txt, k) { return mom({ s: 1.4, x: 230, floor: 830, p: { face: { mouth: "frown", brows: "worried", look: [.6, -.4], eyes: blink(t) }, head: { tilt: 6, turn: .2 }, arms: [{ rel: [-20, 70], bend: 1, hand: "relaxed" }, { rel: [20, 70], bend: -1, hand: "relaxed" }] } }).svg +
  G("", '<ellipse cx="470" cy="190" rx="140" ry="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle cx="350" cy="290" r="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="325" cy="325" r="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 470, 202, 30, INK, 800), k); }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "عادي…", at(u, .3, .4)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "طبيعي بعد الولادة", 1); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "لازم أستحمل", 1); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "لازم أستحمل", 1) + cross(470, 190, 1.6, at(u, 0, .4)); });
function signs(u, tick) { return [[Z.bolt(), "وجع"], [Z.weight(), "تقل"], [Z.drops(), "تنقيط"]].map(function (c, i) { var x = 130 + i * 190, k = at(u, .1 + i * .2, .3);
  return G('translate(' + x + ' 330) scale(' + f(pop(k)) + ')', '<rect x="-80" y="-110" width="160" height="230" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><g transform="translate(0 -20) scale(.9)">' + c[0] + '</g>' + T(c[1], 0, 90, 26, INK, 800)) + check(x, 500, .6, tick ? at(u, .6 + i * .2, .4) : 0, OLIVE); }).join(""); }
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(u, true) + chip("منتشر وليه علاج", 320, 640, OLIVE, at(u, .3, .3), 26); }, { tr: "fade" });
// 23 · in short: stretches, changes shape, heals fast — and pain is not normal
function recap(u, n) { var items = [[G('scale(.46)', Z.skirt({ pull: 1 })), "بيوسع"], [G('translate(0 40) scale(.52)', Z.tent({ pole: 1 }).svg), "بيغيّر شكله"], [G('scale(.44)', Z.lining({ wound: 1, heal: .9 }).svg), "بيلم بسرعة"]];
  return items.map(function (c, i) { if (i > n) return ""; var y = 160 + i * 230, k = at(u, .1, .3); return G('translate(0 0)', G('translate(190 ' + y + ') scale(' + f(i === n ? pop(k) : 1) + ')', c[0]) + chip(c[1], 470, y, [ORANGE, BLUE, OLIVE][i], i === n ? k : 1, 26)); }).join(""); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 0); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(2, Math.floor(u / .9)); return pp() + recap(u - n * .9, n) + (n > 0 ? recap(1, n - 1) : ""); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330) scale(' + f(1.6 * pop(at(u, .1, .4))) + ')', Z.bolt()) + cross(320, 330, 2, at(u, .5, .5)) + chip("الوجع مش طبيعي", 320, 600, ORANGE, at(u, .3, .3), 28); }, { tr: "fade" });
// 24 · the oddest: it cleans itself — good bacteria keep it as acidic as tomato juice
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 380) scale(1.3)', Z.flora()); }, { tr: "fade" });
shot([24, 1], fly(W, [300, 360, 1.6], 1.8), function (u, d, t) { return pp() + G('translate(320 380) scale(1.3)', Z.flora()) + chip("بكتيريا نافعة", 320, 120, "#7b2f8f", at(u, .8, .3), 24); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(210 300) scale(.85)', Z.flora()) + G('translate(490 330) scale(.85)', Z.tomatoJuice()) + G('translate(70 640)', Z.phScale(500, [[4, "المهبل", ORANGE], [4.4, "", "#c8322a"]], at(u, .3, .4))) + chip("حمضي", 320, 90, ORANGE, at(u, .6, .3), 26); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += momBaby(t, 304, 690, 1.45);
  else if (li === 1) { var k = clamp((t - LN[1].start) / 2.4), r = Z.rugae({ open: k, head: k * .7 }); s += G('translate(304 340) scale(1.12)', r.svg); }
  else { var k2 = clamp((t - LN[2].start) / 1.0), r2 = Z.rugae({ open: 1 - .9 * k2 }); s += G('translate(304 340) scale(1.12)', r2.svg); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('translate(90 112) scale(.3)', Z.rugae({ open: .5 + .5 * Math.sin(t * 2) }).svg); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + G('translate(-40 -20) scale(.62)', Z.pelvisSide({ tent: .5 + .5 * Math.sin(t) })) +
    G('translate(500 140) scale(.42)', Z.rugae({ open: .2 }).svg) +
    callout("1", 450, 40, ease(u / .3)) + callout("2", 130, 60, ease(u / .3 - .5)) + callout("3", 560, 250, ease(u / .3 - 1)) + callout("4", 250, 250, ease(u / .3 - 1.5));
};
