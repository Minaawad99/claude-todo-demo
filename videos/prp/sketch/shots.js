// ── «حقن البلازما» — shots. Drawings in draw.js (PR.*, traced from real photos, see ../refs/SOURCES.md), people and hands
// from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part
// being talked about and back out. Calm life only on what the narrator talks about: she breathes and blinks, the rotor spins,
// platelets drift, plasma seeps, hairs sway.
var Z = PR, PC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
var GCOL = Object.assign({}, PERSON.colors, { skin: PC.GLOVE, skinD: PC.GLOVED, skinL: "#8fb4e2" });
var PLASC = "#b8902c", PLTC = "#7d5b93", REDC = "#8e1b22";
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the woman, big: shoulders in a rose top, the kit's head breathing, swaying a little and blinking
function face(t, fc, turn, extra, cx, cy, s) {
  cx = cx || 300; cy = cy || 340; s = s || 7.5; var br = 3 * Math.sin(t * 1.6), e = fc.eyes == null ? 1 : fc.eyes;
  var F = Object.assign({}, fc, { eyes: e > .2 ? e * (1 - blinkAt(t)) : e });
  return '<path d="M' + (cx - 250) + ' 820 C' + (cx - 240) + ' ' + (cy + 250 + br) + ' ' + (cx - 120) + ' ' + (cy + 200 + br) + ' ' + cx + ' ' + (cy + 200 + br) + ' C' + (cx + 120) + ' ' + (cy + 200 + br) + ' ' + (cx + 240) + ' ' + (cy + 250 + br) + ' ' + (cx + 250) + ' 820 Z" fill="#d79b8e" stroke="#2a2016" stroke-width="2.4"/>' +
    '<path d="M' + (cx - 48) + ' ' + (cy + 150) + ' L' + (cx - 46) + ' ' + (cy + 215 + br) + ' Q' + cx + ' ' + (cy + 240 + br) + ' ' + (cx + 46) + ' ' + (cy + 215 + br) + ' L' + (cx + 48) + ' ' + (cy + 150) + ' Z" fill="#e0a98a" stroke="#2a2016" stroke-width="2.2"/>' +
    G('translate(0 ' + f(br * .5) + ')', PERSON.head([cx, cy], s, 1.5 * Math.sin(t * 1.1), { face: F, head: { turn: turn || 0 }, _of: WOMAN }, WCOL) + (extra || ""));
}
// the doctor's forearm in a coat sleeve coming in from off the panel, gloved hand at w
function gArm(w, from, ang, s) {
  var dx = w[0] - from[0], dy = w[1] - from[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, a = 30, b = 22, c0 = [w[0] - dx / d * 26, w[1] - dy / d * 26];
  var arm = [[from[0] + nx * a, from[1] + ny * a], [c0[0] + nx * b, c0[1] + ny * b], [c0[0] - nx * b, c0[1] - ny * b], [from[0] - nx * a, from[1] - ny * a]];
  var cuff = [[c0[0] + nx * (b + 2), c0[1] + ny * (b + 2)], [w[0] + nx * 17, w[1] + ny * 17], [w[0] - nx * 17, w[1] - ny * 17], [c0[0] - nx * (b + 2), c0[1] - ny * (b + 2)]];
  return Z.solid(arm, "#f6f4ee", 2.2) + Z.line([[from[0] + nx * 8, from[1] + ny * 8], [c0[0] + nx * 6, c0[1] + ny * 6]], "#d8d4c8", 2) + Z.solid(cuff, PC.GLOVE, 2) + PERSON.hand(w, ang, "relaxed", 1, s, GCOL);
}
function doctor(t, o) { o = o || {}; return PERSON.front(Object.assign({ x: 300, y: 480, s: 1.45, breath: .5 + .5 * Math.sin(t * 1.6), outfit: { base: "doctor", tie: false, hair: "long", fem: true },
  face: { mouth: "smile", look: [.6, -.2], eyes: 1 - blinkAt(t) }, head: { turn: .25, tilt: 2 * Math.sin(t * .9) } }, o)); }
function docTube(t, state) { var D = doctor(t, { arms: [{ rel: [-6, 76], bend: 1, hand: "relaxed" }, { rel: [40, -20], bend: 1, hand: "fist" }] });
  return Z.tube(D.joints.wr[1][0] + 2, D.joints.wr[1][1] - 36, .55, { state: state || "whole", rot: 6 + 2 * Math.sin(t) }) + D.svg; }
var CEN = [320, 470, 1.15];
function cen(t, o) { return Z.centrifuge(CEN[0], CEN[1], CEN[2], o); }
function tubes2(k) { return Z.tube(200, 420, 1.6, { state: k > .5 ? "spun" : "whole" }) + Z.tube(430, 420, 1.6, { state: "spun", glow: 1 }); }
// one tube that separates as it is talked about: k 0 whole → 1 spun
function sepTube(x, y, s, k) { return G("", Z.tube(x, y, s, { state: "whole" }), 1 - clamp(k)) + G("", Z.tube(x, y, s, { state: "spun", glow: 1 }), clamp(k)); }
function cal(x, y, n, k) {
  var o = '<g data-flat="1">';
  for (var i = 0; i < 3; i++) { var px = x + i * 180, kk = clamp(k * 3 - i); o += '<g opacity="' + f(.35 + .65 * (kk > 0 ? 1 : 0)) + '"><rect x="' + px + '" y="' + y + '" width="160" height="190" rx="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><rect x="' + px + '" y="' + y + '" width="160" height="40" rx="10" fill="#bd552f"/>' +
    '<text x="' + (px + 80) + '" y="' + (y + 28) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fff">شهر ' + ["1", "2", "3"][i] + '</text>';
    for (var d = 0; d < 20; d++) o += '<rect x="' + (px + 12 + (d % 5) * 28) + '" y="' + (y + 54 + Math.floor(d / 5) * 32) + '" width="22" height="24" rx="3" fill="' + (d == 7 && i < n && kk > .5 ? "#f2cf63" : "#ece3cf") + '" stroke="#2a2016" stroke-width="1"/>';
    o += '</g>'; }
  return o + '</g>';
}
function drop(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M0 -80 C-40 0 -60 40 -60 80 A60 60 0 0 0 60 80 C60 40 40 0 0 -80 Z" fill="#8e1b22" stroke="#2a2016" stroke-width="2.4"/><ellipse cx="-20" cy="60" rx="12" ry="20" fill="#fff" opacity=".4"/>'); }

// 3 · «طب الدكتورة بتعمل إيه بالدم ده؟» — the doctor holds the tube up
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + docTube(t) + q(130, 240, at(u, .3, .3)); }, { tr: "fade" });
// 4 · she draws a tube or two, puts them in a machine that spins very fast: the centrifuge
shot(4, camPath([320, 393, 1], [[.1, 1.8, [300, 500, 1.3]]]), function (u, d, t) { return pp() + Z.armDraw({ fill: .25 + .6 * at(u, 0, d) }) + label(300, 470, 470, 640, "الوريد", BLUE, at(u, .4, .5), 24); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cen(t, { lid: 1, tubes: 2, spin: 0 }) + Z.tube(lerp(200, 196, at(u, 0, 1)), lerp(120, 330, at(u, .1, 1.2)), .6, { state: "whole" }) + label(150, 470, 120, 690, "الأنابيب", ORANGE, at(u, .8, .5), 24); });
shot([4, 2], camPath([320, 393, 1], [[.1, 1.8, [290, 430, 1.4]]]), function (u, d, t) { var sp = at(u, .2, 1.2); return pp() + cen(t, { lid: 1 - at(u, 0, .6), tubes: 2, spin: t * 600 * sp, blur: sp, screen: "4000" }) + chip("الطرد المركزي", 320, 130, BLUE, at(u, .6, .3), 24); });
// 5 · like the washing machine on spin: the heavy goes out, the light stays in
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.washer(320, 400, 1.5, { spin: t * 500 }) + chip("الغسالة وهي بتعصر", 320, 70, OLIVE, at(u, .2, .3), 22); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cen(t, { lid: 0, tubes: 2, spin: t * 600, blur: 1, screen: "4000" }) + iconBox(510, 110, 220, Z.washer(0, 0, .55, { spin: t * 500 })) + chip("التقيل لبرة", 180, 110, ORANGE, at(u, .3, .3), 22); });
shot([5, 2], fly(W, [300, 430, 1.6], 1.8), function (u, d, t) { return pp() + cen(t, { lid: 0, tubes: 2, spin: t * 600, blur: 1, screen: "4000" }) + chip("الخفيف جوه", 320, 230, BLUE, at(u, 1.2, .3), 22); });
// 6 · after ten minutes the blood separates: red cells below, clear yellow plasma on top
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1.4); return pp() + sepTube(320, 420, 1.75, k) + chip("بعد 10 دقايق", 320, 70, ORANGE, at(u, 0, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [330, 530, 1.5], 1.8), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + label(342, 560, 480, 660, "الكرات الحمرا", REDC, at(u, 1.0, .5), 24); });
shot([6, 2], fly([330, 530, 1.5], [330, 330, 1.5], 1.8), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + label(342, 560, 480, 660, "الكرات الحمرا", REDC, 1, 24) + label(342, 300, 480, 220, "البلازما", PLASC, at(u, 1.0, .5), 26); });
// 7 · «طب إيه اللي مميز فيها؟»
shot(7, fly([330, 330, 1.5], W, 1.2), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + q(140, 300, at(u, .2, .3)); });
// 8 · the platelets… the ones that seal a cut
shot(8, camPath([320, 400, 1], [[.2, 1.8, [290, 330, 1.5]]]), function (u, d, t) { return pp() + Z.field(320, 400, 280, { rbc: 12, plt: 12, wbc: 1 }) + label(280, 300, 130, 90, "صفيحة", PLTC, at(u, .6, .5), 26); }, { tr: "in" });
shot([8, 1], camPath(W, [[.4, 1.8, [320, 360, 1.3]]]), function (u, d, t) { return pp() + Z.wound({ plug: at(u, .2, 2.2) }) + label(320, 360, 500, 110, "الصفايح بتسد الجرح", PLTC, at(u, 1.4, .5), 22); }, { tr: "fade" });
// 9 · inside them: growth factors telling the cells «work, repair»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.platelet(240, 300, 110, { act: at(u, .1, 1), seed: 4, release: at(u, .6, 1) }) + label(370, 380, 500, 560, "عوامل نمو", ORANGE, at(u, 1.0, .5), 26); }, { tr: "fade" });
shot([9, 1], camPath(W, [[.2, 1.8, [360, 520, 1.3]]]), function (u, d, t) { return pp() + Z.platelet(200, 230, 90, { act: 1, seed: 4, release: 1 }) + Z.fibroblast(380, 560, 1.0, { work: at(u, .4, 2) }) +
  chip("اشتغلي", 460, 380, ORANGE, at(u, .3, .3), 22) + chip("صلّحي", 520, 440, ORANGE, at(u, .9, .3), 22) + label(330, 560, 440, 720, "خلية بتصنع كولاجين", OLIVE, at(u, 1.6, .5), 22); });
// 10 · she takes only that part, with several times the platelets of your normal blood
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.4); return pp() + Z.tube(240, 430, 1.6, { state: "prp", left: lerp(1, .4, k) }) + Z.syringe(262, 160, 1.0, 28 - 90, { fill: lerp(.05, .6, k) }) + chip("الجزء ده بس", 470, 640, PLASC, at(u, .5, .3), 22); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.field(170, 330, 130, { rbc: 10, plt: 3 }) + Z.field(470, 330, 130, { rbc: 0, plt: Math.round(4 + 26 * at(u, .3, 1.2)) }) +
  chip("دم عادي", 170, 510, MUTE, at(u, 0, .3)) + chip("البلازما الغنية", 470, 510, ORANGE, at(u, .3, .3)) + chip("أضعاف", 320, 640, ORANGE, at(u, 1.2, .3), 30); });
// 11 · on the face: fine needles, or a pen of tiny needles
shot(11, camPath(W, [[.3, 1.8, [360, 400, 1.5]]]), function (u, d, t) { var pk = at(u, .4, 1.4), dots = [[340, 400], [360, 420], [330, 430], [372, 395], [350, 380]].slice(0, Math.round(5 * pk)).map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#c0392b" opacity=".7"/>'; }).join("");
  return pp() + face(t, { eyes: .05 }, -.2, dots) + Z.syringe(372 + 6 * Math.sin(t * 3), 410, 1.0, -28, { fill: .7, push: .3 * pk }) + gArm([540 + 6 * Math.sin(t * 3), 340], [700, 240], 3.4, 2.6); }, { tr: "fade" });
shot([11, 1], fly([360, 400, 1.5], [300, 230, 1.6], 1.8), function (u, d, t) { return pp() + face(t, { eyes: .05 }, -.2) + Z.mpen(250 + 8 * Math.sin(t * 4), 236, .62, -40, { on: 1 }) + label(250, 236, 120, 110, "جهاز إبر", BLUE, at(u, 1.2, .5), 22); });
// 12 · the cells make more collagen, the skin smoother, scars fade
shot(12, camPath(W, [[.2, 1.8, [300, 330, 1.3]]]), function (u, d, t) { return pp() + Z.skin(300, 400, 1.0, { collagen: .25, needles: at(u, 0, .8), plasma: at(u, .6, 1), line: 1 }) + label(120, 300, 110, 110, "البلازما", PLASC, at(u, 1.2, .5), 24); }, { tr: "in" });
shot([12, 1], fly([300, 330, 1.3], W, 1.8), function (u, d, t) { var k = at(u, .2, 2.2); return pp() + Z.skin(300, 400, 1.0, { collagen: lerp(.25, 1, k), line: lerp(1, .15, k), work: k }) + label(200, 470, 120, 690, "كولاجين", OLIVE, at(u, .6, .5), 26) + chip("أنعم", 520, 110, BLUE, at(u, 1.4, .3), 24); });
// 13 · «طب والشعر؟» — her hair, then the head from above
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, look: [0, -1], brows: "raised", mouth: "neutral" }, 0) + q(540, 160, at(u, .2, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpTop(320, 420, 1.45, { thin: .8 }); }, { tr: "fade" });
// 14 · the link-in-bio hook over the scalp, then back to the hair
function scalpS(t, o) { return Z.scalpTop(320, 420, 1.45, Object.assign({ thin: .8 }, o || {})); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(scalpS(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(scalpS(t), u, { phase: "out" }); });
// 15 · she injects the scalp in small points close together where the hair is thin
shot([15, 1], camPath(W, [[.2, 1.8, [320, 330, 1.35]]]), function (u, d, t) { var k = at(u, .2, 2.4); return pp() + scalpS(t, { dots: k }) + Z.syringe(340, lerp(150, 400, k), .95, -30, { fill: .6 - .3 * k }); });
shot([15, 2], still(320, 330, 1.35), function (u, d, t) { return pp() + scalpS(t, { dots: 1 }) + label(320, 300, 470, 150, "الحتة الخفيفة", ORANGE, at(u, .2, .5), 22); });
// 16 · plasma reaches the follicle, like fertilizer to a root: it strengthens it and lengthens the growth phase
shot(16, camPath(W, [[.2, 1.8, [340, 520, 1.4]]]), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: at(u, .3, 1.2) }) + label(330, 560, 160, 700, "البُصيلة", ORANGE, at(u, 1.2, .5), 26); }, { tr: "in" });
shot([16, 1], still(340, 520, 1.4), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: 1 }) + iconBox(450, 380, 200, Z.seedling(0, -10, .6, {}), at(u, 0, 1)); });
shot([16, 2], fly([340, 520, 1.4], W, 1.8), function (u, d, t) { var k = at(u, .2, 2); return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: 1 - k * .5, grow: k }) + chip("بتقوى", 320, 90, OLIVE, at(u, .8, .3), 24); });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: .5, grow: 1 }) + chip("فترة نمو أطول", 320, 90, BLUE, at(u, 0, .3), 24); });
// 17 · not right away: about three sessions, a month apart
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpTop(320, 420, 1.45, { thin: .8, grow: 0 }) + chip("مش على طول", 320, 90, ORANGE, at(u, .3, .3), 24); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cal(50, 300, 3, at(u, .1, 1.8)) + Z.syringe(200, 200, .9, 0, { fill: .7 }) + N("3", 320, 640, 90, ORANGE); });
// 18 · the myth: plasma grows hair on any bald spot. No.
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, look: [.6, -.6], brows: "raised", mouth: "smile" }, .2); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 520, 250, "حتة صلعا", MUTE, at(u, .3, .5), 22); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 520, 250, "حتة صلعا", MUTE, 1, 22) + cross(320, 640, 1.6, at(u, 0, .5)); });
// 19 · if the follicle is dead, nothing can wake it
shot(19, camPath(W, [[.1, 1.8, [340, 380, 1.5]]]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 500, 230, "البُصيلة ماتت", ORANGE, at(u, .8, .5), 22); });
// 20 · allergy is rare… but redness and bruising for a few days
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, mouth: "smile" }, 0) + check(520, 160, .9, at(u, .3, .6), OLIVE); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, mouth: "smile" }, 0) + check(520, 160, .9, 1, OLIVE) + chip("حساسية نادرة", 320, 90, BLUE, at(u, 0, .3), 24); });
shot([20, 2], camPath(W, [[.2, 1.8, [300, 410, 1.4]]]), function (u, d, t) { var k = at(u, .1, 1.2);
  return pp() + face(t, { eyes: 1, brows: "worried", mouth: "frown" }, 0, '<ellipse cx="360" cy="400" rx="60" ry="44" fill="url(#prred)" opacity="' + f(k) + '"/><ellipse cx="240" cy="410" rx="46" ry="36" fill="url(#prbruise)" opacity="' + f(k) + '"/>') +
    label(360, 400, 500, 560, "احمرار", "#c0392b", at(u, 1.2, .5), 22) + label(240, 410, 130, 560, "زرقان", "#6b4a7a", at(u, 1.6, .5), 22); });
// 21 · a clean clinic and a specialist; infections happened in places that weren't sterile
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sterilePack(320, 330, 1.3, 0) + chip("معقمة ومقفولة", 320, 470, OLIVE, at(u, .3, .3)) + check(320, 580, 1, at(u, .6, .6), OLIVE); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.syringe(150, 400, 1.0, 0, { fill: .3, col: "#9a7b5c" }) + Z.germs(330, 400, 1.5 * at(u, 0, 1) + .01) + chip("مش معقمة", 320, 560, ORANGE, at(u, .5, .3)) + cross(320, 660, 1, at(u, 1.0, .5)); });
// 22 · a blood problem, or blood thinners: ask your doctor first
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + drop(320, 330, 1.6 + .04 * Math.sin(t * 2)) + chip("مشكلة في الدم", 320, 620, REDC, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(320, 340, 1.8) + chip("دوا سيولة", 320, 560, ORANGE, at(u, .1, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, { face: { mouth: "smile", look: [0, 0], eyes: 1 - blinkAt(t) }, arms: [{ rel: [-6, 76], bend: 1, hand: "relaxed" }, { rel: [56, 30], bend: 1, hand: "point" }] }).svg + chip("اسألي دكتورتك", 320, 70, OLIVE, at(u, .1, .3), 24); });
// 23 · the recap
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, at(u, .2, 1.2)) + chip("يتفصل", 320, 70, BLUE, at(u, .1, .3), 24); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.field(320, 400, 260, { rbc: 0, plt: Math.round(6 + 30 * at(u, 0, 1.2)) }) + chip("تتركّز", 320, 70, ORANGE, at(u, .1, .3), 24); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skin(320, 230, .7, { collagen: 1, line: .15 }) + Z.follicle(320, 590, .72, { state: "healthy" }) + chip("جلدك وشعرك", 320, 410, OLIVE, at(u, .3, .3), 22); });
// 24 · the oddest: platelets are not whole cells, but pieces of a giant cell in the bone marrow
shot(24, camPath([320, 300, 1.4], [[.2, 1.8, [320, 393, 1]]]), function (u, d, t) { return pp() + Z.megakaryocyte() + label(470, 200, 520, 60, "صفيحة", PLTC, at(u, .3, .5), 22); }, { tr: "out" });
shot([24, 1], camPath(W, [[.2, 1.8, [320, 470, 1.3]]]), function (u, d, t) { return pp() + Z.megakaryocyte() + label(320, 470, 480, 680, "خلية عملاقة", "#6c3f93", at(u, .5, .5), 24) + chip("نخاع العضم", 160, 700, OLIVE, at(u, 1.2, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) { var k = ease(clamp(t / 2.2)); s += G('translate(-16 -30) scale(1.05)', face(t, { eyes: 1.25, brows: "raised", mouth: "o", look: [.6, 0] }, .15) + Z.syringe(lerp(470, 395, k), lerp(380, 420, k), .72, -24, { fill: .8, col: PC.BLOOD }) + gArm([lerp(640, 560, k), lerp(320, 350, k)], [720, 250], 3.5, 2.6)); }
  else s += G('translate(-16 -30) scale(1.05)', face(t, { eyes: 1, brows: "raised", mouth: "smile", look: [.5, .2] }, .15)) + Z.tube(520, 420, .9, { state: "spun", glow: 1, rot: 10 });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.tube(90, 150, .32, { state: "spun", glow: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.tube(70, 150, .65, { state: "whole" }) + Z.centrifuge(210, 160, .32, { lid: 0, spin: t * 600, blur: 1, tubes: 2 }) + Z.tube(360, 150, .65, { state: "spun", glow: 1 }) +
    Z.follicle(500, 150, .42, { state: "healthy" }) +
    callout("1", 70, 40, ease(u / .3)) + callout("2", 210, 40, ease(u / .3 - .5)) + callout("3", 360, 40, ease(u / .3 - 1)) + callout("4", 500, 40, ease(u / .3 - 1.5));
};
