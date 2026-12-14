// ── «14 حاجة بتتغير في جسمك بعد الولادة» — shots. Drawings in draw.js (PP.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, an eased ~1.8 s fly onto the
// part being talked about and back out. Life is in the drawing: the baby cries, ligaments stretch, hairs fall, cells drift.
var Z = PP, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the count badge: a big numbered disc in the top corner for each of the 14 changes
function badge(n, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var col = [ORANGE, BLUE, OLIVE][(n - 1) % 3];
  return G('translate(70 74) scale(' + f(k) + ')', '<circle r="44" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/><circle r="44" fill="url(#ppv)"/>' + N(String(n), 0, 16, 46, "#fbf8f1")); }
var MOMC = { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" };
function mom(x, fy, s, t, ex) { var hy = fy - 208 * s;
  return PERSON.front(Object.assign({ x: x, y: hy, s: s, breath: (Math.sin(t * 1.5) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC },
    face: { eyes: (t % 3.9) > 3.75 ? .1 : .8, tired: true, mouth: "neutral", brows: "worried" }, arms: [{ rel: [10, 70], bend: 1, hand: "relaxed" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] }, ex || {})); }
function ring14(cx, cy, rx, ry, k) { var s = ""; for (var i = 0; i < 14; i++) { var a = -Math.PI / 2 + i / 14 * Math.PI * 2, kk = pop(clamp(k * 14 - i)); if (kk <= 0) continue;
  s += G('translate(' + f(cx + Math.cos(a) * rx) + ' ' + f(cy + Math.sin(a) * ry) + ') scale(' + f(kk) + ')', '<circle r="22" fill="' + [ORANGE, BLUE, OLIVE][i % 3] + '" stroke="' + INK + '" stroke-width="2"/>' + N(String(i + 1), 0, 8, 22, "#fff")); } return s; }
function footS(t, o) { return Z.foot(300, 330, 1.02, o); }
function arrowR(x, y, k) { return G("", '<path d="M' + x + ' ' + y + ' h70" stroke="' + ORANGE + '" stroke-width="5"/><path d="M' + (x + 60) + ' ' + (y - 11) + ' l13 11 l-13 11" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>', clamp(k)); }

// 4 · «1: رجلك. طب ليه بتكبر؟» — the foot in profile, the count badge
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + footS(t, { flat: 0 }) + badge(1, at(u, 0, .4)); });
shot([4, 1], fly(W, [320, 470, 1.4], 1.8), function (u, d, t) { return pp() + footS(t, { flat: .6 * at(u, .2, 1.4) }) + badge(1) + q(520, 260, at(u, .3, .3)); });
// 5 · relaxin loosens the pelvic ligaments… and the foot's too
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 3); return pp() + Z.pelvisCut(320, 400, 1.05, {}) + '<circle cx="330" cy="300" r="' + f(60 + 20 * g) + '" fill="url(#ppglowB)" opacity=".8"/>' + chip("ريلاكسين", 470, 110, BLUE, at(u, .1, .4)) + badge(1); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvisCut(320, 400, 1.05, { press: .35 + .25 * Math.sin(t * 2) }) + chip("ريلاكسين", 470, 110, BLUE, 1) + label(300, 560, 470, 690, "أربطة الحوض", OLIVE, at(u, .2, .5), 22) + badge(1); });
shot([5, 2], camPath([320, 393, 1], [[.2, 1.8, [360, 520, 1.45]]]), function (u, d, t) { return pp() + footS(t, { flat: .5, bones: true, lig: .4 + .6 * at(u, .1, 1) }) + chip("ريلاكسين", 470, 110, BLUE, 1) + label(330, 545, 470, 700, "أربطة الرجل", ORANGE, at(u, .6, .5), 22) + badge(1); }, { tr: "fade" });
// 6 · the arch drops, the foot gets up to 1 cm longer. Bye bye, high heels
shot(6, still(360, 520, 1.45), function (u, d, t) { return pp() + footS(t, { flat: .5 + .5 * at(u, 0, 1.2), bones: true, lig: 1 }) + label(330, 553, 470, 700, "القوس بيهبط", ORANGE, at(u, .5, .5), 22) + badge(1); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .9);
  return pp() + Z.footprint(190, 380, 1.25, { flat: 0 }) + G("", Z.footprint(450, 380, 1.32, { flat: 1 }), k) + arrowR(270, 380, k) + chip("قبل", 190, 660, OLIVE, 1) + chip("بعد", 450, 660, ORANGE, at(u, .4, .4)) + chip("+1 سم", 450, 130, ORANGE, at(u, .8, .4)) + badge(1); }, { tr: "out" });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var j = .5 + .5 * Math.sin(t * 9);
  return pp() + Z.ruler(80, 652, 480, 24, { every: 2 }) + G('rotate(' + f(-6 * at(u, .3, .6)) + ' 320 460)', Z.pump(310, 470, 1.5, { size: "38" })) + chip("باي باي", 470, 140, ORANGE, at(u, .2, .4)) + cross(330, 360, 1.6, at(u, .6, .5)) + badge(1); });
// 7 · the link in the bio (the shared hook), over the foot blurred
function scene7(t) { return Z.DEFS + footS(t, { flat: 1 }); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + LINKHOOK.frame(scene7(t), u * d, { phase: "in", sleeve: MOMC.shirt }); });
// 8 · back to your body. 2: the voice gets deeper, for about a year
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + LINKHOOK.frame(scene7(t), u * d, { phase: "out", sleeve: MOMC.shirt }); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.larynx(230, 400, .95, { thick: at(u, .2, 1), vib: 1 }) + badge(2, at(u, 0, .4)) + label(262, 410, 450, 700, "الأحبال الصوتية", ORANGE, at(u, .6, .5), 22); }, { tr: "fade" });
shot([8, 2], fly(W, [470, 300, 1.25], 1.8), function (u, d, t) {
  return pp() + Z.larynx(230, 400, .95, { thick: 1, vib: 1 }) + '<circle cx="470" cy="250" r="128" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.foldsTop(470, 250, .92, { thick: 1, vib: 1 }) +
    Z.wave(370, 480, 200, 6, 16, "#9aa1a8", -t * 8) + Z.wave(370, 560, 200, 3.4, 26, ORANGE, -t * 5) + T("قبل", 470, 450, 18, MUTE) + T("بعد: أتقل", 470, 615, 20, ORANGE) + chip("سنة", 560, 80, BLUE, at(u, 1.4, .4)) + badge(2); });
// 9 · 3: in month three, the hair falls by the handful. So why?
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom(320, 770, 1.62, t, { arms: [{ to: [300, 380], bend: 1, hand: "relaxed" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] }).svg + badge(3, at(u, 0, .4)) + chip("الشهر 3", 500, 120, ORANGE, at(u, .3, .4)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = .3 + .7 * at(u, 0, 1.4), fl = ""; for (var i = 0; i < 8; i++) { var p = (t * .3 + i / 8) % 1; fl += G('translate(' + f(-120 + i * 40) + ' ' + f(p * 300) + ') rotate(' + f(p * 90) + ' 320 120)', Z.line([[300, 120], [330, 160], [310, 210], [340, 250]], "#4a2f1f", 2), p > .8 ? (1 - p) * 5 : 1); }
  return pp() + Z.brush(300, 420, 1.15, { hair: n }) + fl + badge(3) + chip("بالكوم", 320, 140, ORANGE, at(u, .5, .4)); }, { tr: "fade" });
shot([9, 2], still(300, 420, 1.15), function (u, d, t) { return pp() + Z.brush(300, 420, 1.15, { hair: 1 }) + badge(3) + q(520, 640, at(u, .1, .3)); });
// 10 · the pregnancy hormones held the hair… once they drop, it all falls at once
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: 0 }) + chip("هرمونات الحمل", 320, 110, BLUE, at(u, .1, .4)) + label(235, 540, 120, 720, "شعرة بتكبر", OLIVE, at(u, .6, .5), 22) + badge(3); }, { tr: "in" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: .4 * at(u, .1, 1) }) + chip("الإستروجين ↓", 320, 110, BLUE, 1) + badge(3); });
shot([10, 2], camPath([320, 393, 1], [[.1, 1.8, [300, 330, 1.3]]]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: .4 + .6 * at(u, 0, 1.6) }) + label(158, 350, 140, 130, "شعرة نايمة", ORANGE, at(u, .4, .5), 22) + chip("مرة واحدة", 470, 110, ORANGE, at(u, 1.2, .4)) + badge(3); });
// 11 · 4: the breasts change, one can end up bigger
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bra(320, 400, 1.35, { big: 0 }) + badge(4, at(u, 0, .4)); }, { tr: "out" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bra(320, 400, 1.35, { big: at(u, .1, 1) }) + label(470, 400, 520, 640, "أكبر", ORANGE, at(u, .8, .5), 24) + label(170, 400, 130, 640, "أصغر", OLIVE, at(u, 1.1, .5), 22) + badge(4); });
// 12 · 5: the nipple darkens, because the baby can't see well, so it finds its food
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.2); return pp() + Z.areola(320, 380, 1.4, { dark: k }) + chip(k > .5 ? "بعد" : "قبل", 320, 650, k > .5 ? ORANGE : OLIVE, 1) + badge(5, at(u, 0, .4)); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = 9 * (1 - .4 * at(u, .2, 1));
  return pp() + Z.areola(170, 280, .85, { dark: 0 }) + Z.areola(470, 280, .85, { dark: 1 }) + '<circle cx="320" cy="600" r="120" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><g filter="url(#ppblur)">' + Z.areola(320, 600, .6, { dark: 1 }) + '</g>' + chip("عين البيبي", 320, 455, BLUE, at(u, .2, .4), 20) + badge(5); }, { tr: "out" });
shot([12, 2], fly([320, 393, 1], [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.areola(170, 280, .85, { dark: 0 }) + Z.areola(470, 280, .85, { dark: 1 }) + '<circle cx="320" cy="600" r="120" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><g filter="url(#ppblur)">' + Z.areola(320, 600, .6, { dark: 1 }) + '</g>' + Z.baby(470, 640, .45, { cry: 0 }) + badge(5); });
// 13 · 6: a dark line down the belly, like the baby left the zipper open
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { line: at(u, .1, 1.2) }) + label(320, 300, 520, 200, "خط غامق", ORANGE, at(u, .9, .5), 22) + badge(6, at(u, 0, .4)); }, { tr: "out" });
shot([13, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 300, 1.4]]]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { line: .6, zip: .15 + .75 * at(u, .2, 1.6) }) + badge(6); });
// 14 · 7: dark patches on the face, "the mask of pregnancy"
var F14 = { x: 320, y: 1400, s: 6.2, outfit: { base: "woman", hair: "long", fem: true }, face: { eyes: 1, mouth: "neutral", look: [0, 0] } };
function face14(t, k) { var p = PERSON.front(Object.assign({}, F14, { face: { eyes: (t % 3.6) > 3.45 ? .1 : 1, mouth: "neutral", look: [.1 * Math.sin(t * .5), 0] } })), hc = p.joints.head, mel = "";
  [[-10, 10, 5.5, 3.6], [10, 10, 5.5, 3.6], [0, -17, 8, 2.6], [0, 13.5, 4, 1.2], [-12, 5, 2.6, 2.2], [12, 13, 2.6, 1.8]].forEach(function (q, i) { var kk = clamp(k * 6 - i);
    mel += '<ellipse cx="' + f(hc[0] + q[0] * 6.2) + '" cy="' + f(hc[1] + q[1] * 6.2) + '" rx="' + f(q[2] * 6.2) + '" ry="' + f(q[3] * 6.2) + '" fill="#8a5a3a" opacity="' + f(.42 * kk) + '" filter="url(#ppsoft6)"/>'; });
  return { svg: p.svg + mel, hc: hc }; }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var F = face14(t, at(u, .1, 1.4)); return pp() + F.svg + badge(7, at(u, 0, .4)); }, { tr: "fade" });
shot([14, 1], fly(W, [260, 420, 1.35], 1.8), function (u, d, t) { var F = face14(t, 1); return pp() + F.svg + label(F.hc[0] - 62, F.hc[1] + 30, 140, 700, "كلف", ORANGE, at(u, .3, .5), 24) + tag("قناع الحمل", 300, 200, at(u, .8, .4), 28, BLUE) + badge(7); });
// 15 · 8: up to 9 in 10 get stretch marks — on the belly and in the skin (the dermis tears)
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 360, 1.15, { striae: at(u, .1, 1.2) }) + chip("9 من 10", 500, 120, ORANGE, at(u, .3, .4)) + badge(8, at(u, 0, .4)); }, { tr: "out" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinCut(320, 330, 1.05, { tear: at(u, .1, 1.2) }) + label(320, 380, 470, 620, "ألياف اتقطعت", ORANGE, at(u, .9, .5), 22) + label(150, 330, 130, 130, "الجلد", OLIVE, at(u, .3, .5), 22) + badge(8); }, { tr: "in" });
// 16 · 9: the abs split down the middle; 6 in 10 still have it at six weeks
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { abs: at(u, .1, .8), gap: 0, belly: .9 }) + label(400, 420, 470, 680, "عضلة البطن", OLIVE, at(u, .6, .5), 22) + badge(9, at(u, 0, .4)); }, { tr: "out" });
shot([16, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 380, 1.35]]]), function (u, d, t) { var g = at(u, .2, 1.6); return pp() + Z.torso(320, 420, 1.35, { abs: 1, gap: g, belly: .9 }) + G("", measure(320 - 46 * g, 300, 320 + 46 * g, 300, 1, ""), g) + chip("فتحة", 320, 250, ORANGE, at(u, 1.4, .4), 20) + badge(9); });
shot([16, 2], still(320, 380, 1.35), function (u, d, t) { var cal = ""; for (var i = 0; i < 10; i++) cal += '<circle cx="' + (140 + (i % 5) * 90) + '" cy="' + (620 + Math.floor(i / 5) * 80) + '" r="28" fill="' + (i < 6 ? ORANGE : "#cbbfa6") + '" stroke="' + INK + '" stroke-width="2" opacity="' + f(pop(clamp(u * 3 - i * .15))) + '"/>';
  return pp() + Z.torso(320, 380, 1.1, { abs: 1, gap: 1, belly: .9 }) + '<rect x="90" y="570" width="460" height="190" rx="14" fill="#eee5d0" stroke="' + INK + '" stroke-width="2.4"/>' + cal + chip("6 أسابيع", 320, 120, BLUE, at(u, .4, .4)) + badge(9); });
// 17 · 10: the uterus shrinks from a watermelon to a pear, in six weeks
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterus(320, 330, 1.25, { size: 1 }) + label(320, 300, 520, 120, "الرحم", OLIVE, at(u, .4, .5), 24) + badge(10, at(u, 0, .4)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterus(200, 330, .95, { size: 1 }) + Z.watermelon(440, 360, .9 * pop(at(u, .2, 1))) + chip("بطيخة", 440, 560, ORANGE, at(u, .6, .4)) + badge(10); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + Z.uterus(200, 330 + 50 * k, .95, { size: 1 - k }) + G("", Z.watermelon(440, 360, .9), 1 - k) + G("", Z.pear(440, 400, 1.1), k) + chip(k > .5 ? "كمتراية" : "بطيخة", 440, 560, k > .5 ? OLIVE : ORANGE, 1) + chip("6 أسابيع", 320, 120, BLUE, at(u, .3, .4)) + badge(10); });
// 18 · 11: one in three leaks a little on a sneeze… so she crosses her legs before every «achoo»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvisCut(330, 400, 1.15, {}) + label(380, 600, 520, 700, "عضلات قاع الحوض", OLIVE, at(u, .4, .5), 22) + label(210, 400, 100, 300, "المثانة", BLUE, at(u, .8, .5), 22) + badge(11, at(u, 0, .4)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .4); return pp() + Z.pelvisCut(330, 400, 1.15, { press: k, leak: at(u, .5, .8) }) + chip("هاتشو!", 160, 100, ORANGE, k) + badge(11); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8);
  var sit = PERSON.front({ x: 320, y: 500, s: 1.45, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC }, legs: "sit", face: { eyes: .3, mouth: "o", brows: "worried" }, arms: [{ to: [300, 520], bend: 1, hand: "relaxed" }, { to: [340, 520], bend: -1, hand: "relaxed" }] });
  return pp() + '<rect x="160" y="500" width="320" height="40" rx="8" fill="#c9b48c" stroke="' + INK + '" stroke-width="2.2"/><rect x="180" y="540" width="16" height="220" fill="#a8916a" stroke="' + INK + '" stroke-width="2"/><rect x="444" y="540" width="16" height="220" fill="#a8916a" stroke="' + INK + '" stroke-width="2"/>' + sit.svg + chip("هاتشو!", 470, 140, ORANGE, at(u, .6, .4)) + chip("رجلين مضمومة", 320, 740, OLIVE, at(u, .9, .4), 20) + badge(11); }, { tr: "out" });
// 19 · 12: the hormones crash: she wakes up soaked in sweat
function bed(t, wet) { var sl = PERSON.side({ x: 300, y: 470, s: 1.3, dir: 1, rot: -90, breath: (Math.sin(t * 2.4) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: wet > .5 ? 1.2 : 0, brows: wet > .5 ? "worried" : "neutral", mouth: wet > .5 ? "o" : "neutral" } }), hj = sl.joints.head, dr = "";
  for (var d = 0; d < 9; d++) { var p = (t * .5 + d / 9) % 1; dr += G("", Z.drop(hj[0] - 30 + (d % 5) * 22 + Math.floor(d / 5) * 60, hj[1] - 40 - (d % 3) * 18 + p * 20, 6), wet * (p > .8 ? (1 - p) * 5 : 1)); }
  return '<rect x="60" y="80" width="170" height="200" fill="#26324a" stroke="#2a2016" stroke-width="3"/><circle cx="170" cy="140" r="26" fill="#f3e6b0"/><path d="M145 80 v200 M60 180 h170" stroke="#eee5d0" stroke-width="6"/>' +
    '<rect x="40" y="480" width="580" height="160" rx="14" fill="#e3d4bc" stroke="#2a2016" stroke-width="2.4"/><ellipse cx="' + f(hj[0] - 6) + '" cy="' + f(hj[1] + 24) + '" rx="70" ry="22" fill="#f6f1e6" stroke="#2a2016" stroke-width="2.4"/>' + sl.svg +
    '<path d="M180 470 Q400 440 600 480 L600 600 L180 600 Z" fill="#c9a7d6" stroke="#2a2016" stroke-width="2.4"/>' + dr; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var g = 1 - at(u, .1, 1.2); return pp() + bed(t, at(u, .8, .4)) + '<rect x="420" y="110" width="40" height="' + f(140 * g) + '" transform="translate(0 ' + f(140 * (1 - g)) + ')" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="420" y="110" width="40" height="140" fill="none" stroke="' + INK + '" stroke-width="2"/>' + chip("الإستروجين", 500, 290, BLUE, at(u, .2, .4), 18) + badge(12, at(u, 0, .4)); }, { tr: "fade" });
shot([19, 1], fly(W, [250, 420, 1.5], 1.8), function (u, d, t) { return pp() + bed(t, 1) + chip("غرقانة عرق", 470, 140, BLUE, at(u, .5, .4)) + badge(12); });
// 20 · 13: the brain rewires itself to read every cry
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(350, 330, .82, { glow: at(u, .3, 1.2) }) + badge(13, at(u, 0, .4)) + label(180, 290, 330, 100, "مناطق المشاعر", ORANGE, at(u, .9, .5), 22); }, { tr: "fade" });
shot([20, 1], camPath([320, 393, 1], [[.1, 1.8, [300, 450, 1.2]]]), function (u, d, t) { return pp() + Z.brain(350, 330, .82, { glow: 1 }) + Z.baby(150, 640, .9) + Z.wave(230, 600, 120, 4, 14, ORANGE, -t * 9) + badge(13); });
// 21 · 14: breastfeeding hormone puts desire on airplane mode… and the husband? still waiting at the gate
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.phoneSettings(320, 400, 1.2, { on: 0 }) + chip("هرمون الرضاعة", 320, 80, BLUE, at(u, .2, .4), 20) + badge(14, at(u, 0, .4)); }, { tr: "fade" });
shot([21, 1], camPath([320, 393, 1], [[.6, 1.6, [320, 360, 1.12]]]), function (u, d, t) { return pp() + Z.phoneSettings(320, 400, 1.2, { on: at(u, .2, .5) }) + badge(14); });
function gate(t, u, k) { var man = PERSON.front({ x: 400, y: 770 - 208 * 1.45, s: 1.45, breath: (Math.sin(t * 1.4) + 1) / 2, outfit: "office", face: { eyes: (t % 3.3) > 3.15 ? .1 : 1, mouth: "neutral", brows: "worried", look: [-.4, -.4] }, arms: [{ to: [330, 520], bend: 1, hand: "fist" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] });
  return Z.board(320, 170, 1.05, { rows: [[{ t: "الرغبة" }, { t: "بوابة 14" }, { t: (t % 1.2) < .6 && k ? "متأخرة" : "متأخرة", c: "#ff6b5a" }], [{ t: "النوم" }, { t: "بوابة 3" }, { t: "ملغية", c: "#ff6b5a" }]] }) + man.svg + Z.bouquet(330, 500, .9, -10 + 3 * Math.sin(t * 1.2)); }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gate(t, u, 0) + q(140, 640, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 3], fly(W, [330, 330, 1.3], 1.8), function (u, d, t) { return pp() + gate(t, u, 1) + badge(14); });
// 22 · the myth: it all goes back after the forty days. No… some take months, the shoe size may never go back
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 400, 1.3, { title: "الأربعين", crossed: Math.floor(40 * at(u, 0, 1.8)) }); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 400, 1.3, { title: "الأربعين", crossed: 40 }) + cross(320, 410, 3.2, at(u, 0, .5)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var cal = ""; for (var i = 0; i < 12; i++) cal += '<rect x="' + (110 + (i % 4) * 110) + '" y="' + (220 + Math.floor(i / 4) * 120) + '" width="90" height="100" rx="8" fill="' + (i < Math.floor(12 * at(u, 0, 1.6)) ? "#f3d9c8" : "#fbf7ee") + '" stroke="' + INK + '" stroke-width="2"/>' + T(String(i + 1), 155 + (i % 4) * 110, 280 + Math.floor(i / 4) * 120, 28, INK, 800);
  return pp() + cal + chip("شهور", 320, 140, BLUE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pump(287, 600, .9, { size: "38" }) + footS(t, { flat: 1 }) + chip("على طول", 520, 130, ORANGE, at(u, .3, .4)); }, { tr: "fade" });
// 23 · bottom line: the baby rebuilds your body, from the feet to the brain
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }).svg + Z.baby(336, 418, .56); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }); return pp() + m.svg + Z.baby(336, 418, .56) + ring14(320, 420, 255, 330, at(u, 0, 1.2)); });
shot([23, 3], camPath([320, 393, 1], [[.1, 1.6, [320, 520, 1.25]]]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }), hj = m.joints.head, a = m.joints.ankle;
  return pp() + m.svg + Z.baby(336, 418, .56) + ring14(320, 420, 255, 330, 1) + label(a[0][0], a[0][1], 140, 700, "رجلك", ORANGE, at(u, .3, .5), 22) + label(hj[0], hj[1] - 20, 480, 100, "مخك", OLIVE, at(u, .9, .5), 22); });
// 24 · the oddest: the baby's cells live on in the mother for years
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }); return pp() + m.svg; }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }), hj = m.joints.head, k = at(u, .1, 1.2);
  return pp() + m.svg + G("", Z.cells(hj[0], hj[1] - 8, .5, 6, 1) + Z.cells(330, 370, .7, 8, 7) + Z.cells(290, 470, .6, 6, 3), k) + G("", '<circle cx="520" cy="160" r="96" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.cells(520, 160, 1.1, 9, 11), at(u, .8, .4)) + chip("خلايا البيبي", 520, 290, BLUE, at(u, 1.0, .4), 18); });
shot([24, 2], fly(W, [520, 200, 1.6], 1.8), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }), hj = m.joints.head;
  return pp() + m.svg + Z.cells(hj[0], hj[1] - 8, .5, 6, 1) + Z.cells(330, 370, .7, 8, 7) + Z.cells(290, 470, .6, 6, 3) + '<circle cx="520" cy="160" r="96" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.cells(520, 160, 1.1, 9, 11) + chip("سنين", 520, 290, ORANGE, at(u, 1.2, .4), 20); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the pair of pumps she wore before. line 1: the foot comes down and doesn't fit. line 2: the mother and the fourteen marks
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) { var sp = .5 + .5 * Math.sin(t * 4); s += Z.ruler(60, 560, 480, 24, { every: 2 }) + Z.pump(360, 330, 1.25, { size: "38", col: "url(#ppredH)" }) + Z.pump(300, 380, 1.55, { size: "38" }) +
      '<path d="M470 290 l6 -18 l6 18 l18 6 l-18 6 l-6 18 l-6 -18 l-18 -6 z" fill="#fff" opacity="' + f(.4 + .6 * sp) + '"/>' + Z.chip(300, 110, "مقاس 38", ZC.OLIVE, 26); }
  else if (li === 1) { var k = ease(clamp(u / 1.2)), sq = .5 + .5 * Math.sin(t * 10);
    s += Z.pump(287, 560, .9, { size: "38" }) + Z.foot(300, 150 + 90 * k, .92, { flat: 1 }) + G("", Z.measure(127, 471, 640, "") + Z.T(299, 630, "+1 سم", 24, ZC.ORANGE), k) +
      G("", '<path d="M470 470 l40 -20 M478 500 l46 -4 M470 530 l40 16" stroke="#bd552f" stroke-width="4" stroke-linecap="round"/>', k * sq) + G("", '<path d="M200 300 L410 510 M410 300 L200 510" stroke="#bd552f" stroke-width="12" stroke-linecap="round" opacity=".85"/>', clamp((u - 1.4) / .3) * .9); }
  else { var m = PERSON.front({ x: 304, y: 640 - 208 * 1.35, s: 1.35, breath: (Math.sin(t * 1.5) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" } }, face: { eyes: .8, tired: true, brows: "worried" }, arms: [{ to: [288, 300], bend: 1, hand: "relaxed" }, { to: [348, 320], bend: -1, hand: "relaxed" }] });
    s += m.svg + Z.baby(318, 318, .48) + ring14(304, 340, 250, 290, clamp(u / 2.4)); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pump(90, 112, .36, { size: "" }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.foot(110, 120, .38, { flat: 1 }) + Z.torso(250, 150, .38, { abs: 1, gap: 1 }) + Z.uterus(390, 140, .45, { size: 0 }) + Z.pear(390, 230, .4) + Z.brain(520, 140, .22, { glow: 1 }) +
    callout("1", 60, 40, ease(u / .3)) + callout("2", 210, 40, ease(u / .3 - .5)) + callout("3", 350, 40, ease(u / .3 - 1)) + callout("4", 470, 40, ease(u / .3 - 1.5));
};
