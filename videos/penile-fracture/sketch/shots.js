// ── «الكسر اللي مالوش عضم» — shots. Drawings in draw.js (PF.*, traced from Gray's plates 1155 / 1158 and real photos,
// see ../refs/SOURCES.md), people from the shared person kit, the link hook from the shared link-hook kit.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
// The life is in the drawing: the sponge pulses with blood, the body breathes, the pressure needle trembles.
var Z = PF, PC = Z.C, MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function arrowC(d, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return draw(d, k, ORANGE, 6) + (k > .95 ? '' : ''); }
function arrowHead(x, y, ang, k) { if (k < .9) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', '<path d="M-14 -11 L8 0 L-14 11 Z" fill="' + ORANGE + '"/>'); }
// the scenes, each in one place so a crossfade never jumps
function XS(o, s) { return Z.crossSection(320, 390, s || 1.28, o || {}); }                       // the transverse section, full panel
function SIDE(o) { return Z.shaft(-20, 500, 1.0, Object.assign({ e: 1, a0: -14 }, o || {})); }    // the shaft from the side, atlas view
function BENT(b, o) { return Z.shaft(-10, 640, .9, Object.assign({ e: 1, a0: -58 + 0 * b, bend: 62 * b, at: 210, bw: 45 }, o || {})); }
function rings(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return "";
  var r = function (cx, rot) { return '<ellipse cx="' + cx + '" cy="0" rx="46" ry="46" fill="none" stroke="#8a6a1e" stroke-width="17" transform="rotate(' + rot + ' ' + cx + ' 0)"/><ellipse cx="' + cx + '" cy="0" rx="46" ry="46" fill="none" stroke="#e2b54c" stroke-width="12" transform="rotate(' + rot + ' ' + cx + ' 0)"/><path d="M' + (cx - 30) + ' -30 A42 42 0 0 1 ' + (cx + 10) + ' -44" stroke="#fff5cf" stroke-width="4" fill="none" opacity=".8"/>'; };
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', '<ellipse cx="0" cy="62" rx="90" ry="10" fill="#2a2016" opacity=".12"/>' + r(-26, -12) + r(26, 12)); }
function clock(x, y, s, t, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = t * 60, b = t * 5;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', Z.solid(Z.ell(0, 0, 62, 62, 24), "#fbf8f1", 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var q2 = i * Math.PI / 6; return '<path d="M' + f(Math.cos(q2) * 50) + ' ' + f(Math.sin(q2) * 50) + ' L' + f(Math.cos(q2) * 56) + ' ' + f(Math.sin(q2) * 56) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 2 : 4) + '"/>'; }).join("") +
    '<path d="M0 0 L0 -44" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + f(a) + ')"/><path d="M0 0 L0 -30" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + f(b) + ')"/><circle r="6" fill="' + INK + '"/>'); }
function hit(x, y, k) { if (k <= 0) return ""; var s = pop(k); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M-36 0 L-12 -10 L-20 -38 L4 -16 L22 -42 L22 -10 L48 -6 L22 8 L32 34 L6 18 L-8 42 L-10 14 Z" fill="#f5d36a" stroke="' + ORANGE + '" stroke-width="3" stroke-linejoin="round"/>'); }

// 4 · «طب هو جوّاه إيه؟» — the atlas side view, then the cut through it
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}) + '<path d="M300 300 L300 640" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8" opacity="' + f(at(u, .3, .4)) + '"/>' + q(520, 650, at(u, .2, .3)); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({}) + label(220, 360, 120, 130, "إسفنج", BLUE, at(u, .3, .5), 24); }, { tr: "in" });
shot([4, 2], fly(W, [230, 380, 1.55], 1.8), function (u, d, t) { return pp() + XS({}) + label(220, 360, 120, 130, "إسفنج", BLUE, 1, 24) + label(420, 330, 470, 150, "الأجسام الكهفية", ORANGE, at(u, .6, .5), 22); });
// 5 · wrapped in a very tough sheath: the tunica albuginea
shot(5, fly([230, 380, 1.55], W, 1.8), function (u, d, t) { return pp() + XS({}) + label(116, 372, 120, 150, "غشا جامد", OLIVE, at(u, 1.4, .5), 24); });
shot([5, 1], fly(W, [150, 380, 2.0], 1.8), function (u, d, t) { return pp() + XS({}) + label(116, 372, 150, 250, "الغلالة البيضا", BLUE, at(u, .9, .5), 22); });
// 6 · in erection, blood fills the sponge and the pressure climbs
shot(6, fly([150, 380, 2.0], W, 1.8), function (u, d, t) { return pp() + XS({ e: 0 }) + chip("وقت الانتصاب", 320, 70, ORANGE, at(u, .3, .3)); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var e = at(u, 0, 1.6); return pp() + XS({ e: e }) + chip("وقت الانتصاب", 320, 70, ORANGE, 1) + label(230, 380, 110, 690, "الدم", "#a0302c", at(u, .5, .5), 26); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 }) + Z.gauge(540, 680, .75, { k: .2 + .35 * at(u, .1, 1.5) }) + chip("الضغط", 420, 700, ORANGE, at(u, 0, .3), 20); });
// 7 · the sheath, about 2 mm thick… stretches and thins to a quarter of a millimetre
function both(u, e2) { return chip("عادي", 320, 46, MUTE, 1, 20) + Z.crossSection(320, 210, .68, { e: 0 }) + chip("وقت الانتصاب", 320, 400, ORANGE, 1, 20) + Z.crossSection(320, 590, .78, { e: e2 == null ? 1 : e2 }); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(u); });
shot([7, 1], fly(W, [210, 210, 2.1], 1.8), function (u, d, t) { return pp() + both(u) + label(222, 205, 170, 140, "2 ملّي", BLUE, at(u, 1.3, .5), 16); }, { tr: "in" });
shot([7, 2], fly([210, 210, 2.1], [200, 590, 2.1], 1.8), function (u, d, t) { return pp() + both(u) + label(222, 205, 170, 140, "2 ملّي", BLUE, 1, 16); });
shot([7, 3], still(200, 590, 2.1), function (u, d, t) { return pp() + both(u) + label(203, 586, 160, 650, "ربع ملّي", ORANGE, at(u, .2, .5), 16); });
// 8 · like a balloon: the more you blow it up, the thinner the rubber
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.balloon(320, 300, 1.15, { k: .15 + .1 * Math.sin(t * 2) * 0, cut: 1 }) + chip("جلد تخين", 320, 720, MUTE, at(u, .3, .3)); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .15 + .85 * at(u, 0, 2.0); return pp() + Z.balloon(320, 300, 1.15, { k: k, cut: 1 }); });
shot([8, 2], fly(W, [320, 560, 1.6], 1.8), function (u, d, t) { return pp() + Z.balloon(320, 300, 1.15, { k: 1, cut: 1 }) + chip("جلد رفيع", 470, 650, ORANGE, at(u, 1.0, .3), 20); });
// 9–10 · the link in bio (the shared hook): the balloon blurs, the phone comes up, a finger taps; then back to the balloon
function balloonScene() { return pp() + Z.balloon(320, 300, 1.15, { k: 1, cut: 1 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(balloonScene(), u, { phase: "in" }); });
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(balloonScene(), u, { phase: "out" }); });
// 11 · «طب بيتكسر إزاي؟» — bent suddenly while erect
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(0) + q(520, 220, at(u, .2, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .1, .7); return pp() + BENT(b) + arrowC("M470 360 C540 420 540 520 470 590", at(u, 0, .6)) + arrowHead(470, 590, 130, at(u, 0, .6)) + chip("فجأة", 540, 300, ORANGE, at(u, .3, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1) + chip("فجأة", 540, 300, ORANGE, 1); });
// 12 · the pressure inside jumps more than tenfold
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1) + Z.gauge(500, 150, 1, { k: .3 + .66 * at(u, .2, 1.4) }); });
shot([12, 1], fly(W, [500, 190, 1.7], 1.8), function (u, d, t) { return pp() + BENT(1) + Z.gauge(500, 150, 1, { k: .96 }) + chip("×10", 500, 260, ORANGE, at(u, .8, .3), 26); });
// 13 · the thin sheath tears… and you hear «crack»
shot(13, fly([500, 190, 1.7], [200, 470, 1.5], 1.8), function (u, d, t) { return pp() + BENT(1, { tear: at(u, 1.2, .5) }) + Z.gauge(500, 150, 1, { k: .96 }); });
shot([13, 1], still(200, 470, 1.5), function (u, d, t) { return pp() + BENT(1, { tear: 1 }) + Z.gauge(500, 150, 1, { k: .2 }) + tag("طق!", 300, 380, at(u, 0, .3), 34, ORANGE); });
// 14 · in a second the erection is gone… and blood spreads under the skin
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 - .8 * at(u, .2, 1.2), tear: 1, hema: .2 }) + label(150, 410, 110, 640, "التمزق", "#a0302c", at(u, .2, .5), 24); }, { tr: "fade" });
shot([14, 1], fly(W, [170, 450, 1.6], 1.8), function (u, d, t) { return pp() + XS({ e: .2, tear: 1, hema: .2 + .8 * at(u, .2, 2) }) + label(150, 470, 200, 640, "دم تحت الجلد", "#a0302c", at(u, 1.2, .5), 20); });
// 15 · it swells and turns purple: «the eggplant»
function EGG(k, o) { return Z.shaft(-40, 330, 1.0, Object.assign({ e: .35, swell: k, bruise: .2 + .8 * k, a0: 16, bend: -34 * k, at: 240, bw: 90 }, o || {})); }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + EGG(at(u, 0, 2.0)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + EGG(1) + label(260, 440, 300, 660, "دم تحت الجلد", BLUE, at(u, .2, .5), 22); });
shot([15, 2], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + EGG(1) + chip("شكل الباذنجانة", 330, 170, "#5d3b72", at(u, .2, .3), 24); });
// 16 · «طب ده بيحصل إمتى؟» — most cases, in bed
function BED(t, o) { return Z.bed(330, 600, 1.1, { w: 560 }) + PERSON.side(Object.assign({ x: 340, y: 510, s: 1.05, rot: -90, dir: 1, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: 0 } }, o || {})).svg; }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BED(t) + q(520, 260, at(u, .2, .3)); });
shot([16, 1], fly(W, [330, 520, 1.25], 1.8), function (u, d, t) { return pp() + BED(t) + chip("في السرير", 330, 330, ORANGE, at(u, .8, .3), 24); });
// 17 · a sudden bend… against something hard, like the pubic bone
function KNOCK(k, b) { return Z.pubis(130, 360, 2.0, {}) + Z.shaft(680 + 90 * (1 - k), 420, .82, { e: 1, a0: 180, bend: -46 * b, at: 240, bw: 40 }); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1), b = at(u, 1.0, .4); return pp() + KNOCK(k, b) + hit(270, 360, at(u, 1.05, .3)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + KNOCK(1, 1) + hit(270, 360, 1) + chip("حاجة جامدة", 420, 200, ORANGE, at(u, .1, .3)); });
shot([17, 2], fly(W, [170, 360, 1.5], 1.8), function (u, d, t) { return pp() + KNOCK(1, 1) + label(140, 300, 140, 120, "عضمة الحوض", OLIVE, at(u, .6, .5), 22); });
// 18 · most often in marital sex… when the movement is rough
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, at(u, .1, .6)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("العلاقة الزوجية", 320, 560, OLIVE, at(u, 0, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("العلاقة الزوجية", 320, 560, OLIVE, 1) + chip("حركة عنيفة", 320, 640, ORANGE, at(u, 0, .3)) + Z.gauge(520, 140, .7, { k: .85 }); });
// 19 · many think it only happens then… no
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("بس كده؟", 320, 560, MUTE, at(u, .2, .3)); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + cross(320, 330, 2.6, at(u, 0, .5)) + chip("لأ", 320, 600, ORANGE, at(u, .2, .3), 34); });
// 20 · in our region, most cases come from something else entirely
shot(20, fly([320, 393, .9], [330, 393, 1.15], 1.8), function (u, d, t) { return pp() + globe(320, 380, 230, 22 + (t - LN[20].start) * 1.5, 24, { dot: [31.2, 30.0] }) + chip("منطقتنا", 470, 245, ORANGE, at(u, .6, .3)); }, { tr: "fade" });
shot([20, 1], still(330, 393, 1.15), function (u, d, t) { return pp() + globe(320, 380, 230, 22 + (t - LN[20].start) * 1.5, 24, { dot: [31.2, 30.0] }) + chip("منطقتنا", 470, 245, ORANGE, 1) + q(160, 200, at(u, .1, .3)); });
// 21 · bending it by hand to make it go down… or rolling onto it asleep
function HANDB(k) { var b = at(k, 0, 1); return Z.shaft(-30, 470, .95, { e: 1, a0: -10, bend: 30 * b, at: 300, bw: 70 }) + G('translate(' + f(14 * b) + ' ' + f(36 * b) + ')', PERSON.handTap([360, 418], 1.35, 1.0, { sleeve: "#7d8fa6" })); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HANDB(u * .9) + cross(130, 650, 1.2, at(u, 1.2, .5)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HANDB(1) + cross(130, 650, 1.2, 1) + chip("غلط", 270, 650, ORANGE, at(u, 0, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var r = at(u, .3, 1.2); return pp() + BED(t, { rot: -90 + 12 * r, y: 510 - 10 * r }) + draw("M200 300 C260 250 380 250 440 300", at(u, 0, .6), ORANGE, 5) + arrowHead(440, 300, 40, at(u, 0, .6)); }, { tr: "fade" });
// 22 · if it happens: emergency, surgery within 24 hours
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: .3, tear: 1, hema: .6 }, 1.1) + chip("طوارئ", 320, 70, "#a0302c", at(u, .3, .3), 30); }, { tr: "fade" });
shot([22, 1], fly(W, [170, 420, 1.6], 1.8), function (u, d, t) { var k = at(u, .4, 1); return pp() + XS(k > .5 ? { e: .3, tear: .2, suture: 1 } : { e: .3, tear: 1, hema: .6 }, 1.1) + label(160, 380, 150, 560, "خياطة الغلالة", "#2c3e6b", at(u, 1.1, .5), 20); });
shot([22, 2], fly([170, 420, 1.6], W, 1.8), function (u, d, t) { return pp() + XS({ e: .3, tear: .2, suture: 1 }, 1.1) + clock(500, 640, 1, t, at(u, .5, .4)) + chip("24 ساعة", 330, 690, ORANGE, at(u, .9, .3), 26); });
// 23 · if delayed: it may stay curved, or erectile dysfunction
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clock(320, 300, 1.6, t * 3, 1) + chip("اتأخر", 320, 480, MUTE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shaft(-20, 520, 1.0, { e: 1, a0: -6, bend: -30 * at(u, 0, 1.2), at: 250, bw: 70 }) + chip("معووج", 470, 160, ORANGE, at(u, .4, .3), 26); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: .6 - .4 * at(u, .1, 1.5) }) + chip("ضعف انتصاب", 320, 70, ORANGE, at(u, .3, .3), 24); });
// 24 · so if it happens… don't be shy: urology ER right away (the person kit: the patient and the doctor)
function ER(t, k) { return PERSON.front({ x: 200, y: 470, s: 1.05, breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: k > .5 ? "neutral" : "worried", mouth: k > .5 ? "smile" : "frown", eyes: 1 } }).svg +
  PERSON.front({ x: 460, y: 470, s: 1.05, outfit: "doctor", breath: .5 + .5 * Math.sin(t * 1.3 + 1), face: { mouth: "smile" }, arms: [{ rel: [-60, -40], hand: "open", bend: -1 }, null] }).svg; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 0) + chip("ميتكسفش", 200, 70, OLIVE, at(u, .1, .3), 24); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 1) + chip("طوارئ مسالك", 330, 70, ORANGE, at(u, .1, .3), 26) + check(520, 70, .8, at(u, .5, .5), OLIVE); });
// 25 · bottom line: no bone… a sheath that thins… bend it and it tears
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}) + chip("مفيش عضمة", 160, 110, INK, at(u, 0, .3), 22) + cross(300, 110, .8, at(u, .2, .4)); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 }) + chip("غشا بيرق", 320, 70, BLUE, at(u, 0, .3), 24); }, { tr: "fade" });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1, { tear: at(u, .2, .6) }) + chip("يتقطع", 500, 160, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
// 26 · the oddest: dogs and chimps have a real bone in there… only humans lost it
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + q(320, 420, at(u, .1, .3), 200); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + label(140, 240, 120, 120, "عضمة الكلب", OLIVE, at(u, .2, .5), 22) + Z.baculum(250, 470, .16, {}) + label(250, 470, 250, 560, "عضمة الشمبانزي", OLIVE, at(u, .9, .5), 20); });
shot([26, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + label(140, 240, 120, 120, "عضمة الكلب", OLIVE, 1, 22) + Z.baculum(250, 470, .16, {}) + label(250, 470, 250, 560, "عضمة الشمبانزي", OLIVE, 1, 20); });
shot([26, 3], fly(W, [460, 600, 1.4], 1.8), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + Z.baculum(250, 470, .16, {}) + Z.crossSection(500, 650, .4, {}) + cross(500, 650, 1.1, at(u, .8, .5)) + chip("الإنسان", 330, 700, INK, at(u, .5, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a real femur breaks. line 1: the organ (atlas view) bends with a «crack». line 2: no bone anywhere in it
  var s = Z.DEFS;
  if (li === 0) s += Z.femur(304, 330, .9, { crack: clamp((t - .6) / .5) });
  else if (li === 1) { var c = (t % 2.4) / 2.4; s += Z.shaft(-6, 470, .8, { e: 1, a0: -40, bend: 50 * ease(c * 2.2), at: 210, bw: 45, tear: c > .45 ? 1 : 0 }) + (c > .45 ? tag("طق!", 430, 230, (c - .45) * 6, 30, ORANGE) : ""); }
  else s += Z.shaft(-16, 420, .82, { e: 1, a0: -14 }) + G("", Z.femur(320, 220, .32, {}), .35) + cross(320, 220, 1.4, clamp(t - LN[2].start - .2));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.crossSection(90, 140, .28, { e: .5 + .5 * Math.sin(t * 2) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.crossSection(130, 140, .52, { e: 1 }) + Z.shaft(270, 230, .48, { e: 1, a0: -40, bend: 55, at: 210, bw: 45, tear: 1 }) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 230, 70, ease(u / .3 - .5)) + callout("3", 330, 200, ease(u / .3 - 1));
};
