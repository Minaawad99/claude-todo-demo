// ── «ليه الشد بيصحّيك بالليل؟» — shots. Drawings in draw.js (CR.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (eased ~1.8 s) onto the
// part being talked about and back out. Life comes from the drawing: signals run down the nerve, the guards glow,
// the cramping belly throbs, he breathes.
var AX = 385, AY = 440, AS = 1.15;                                        // the big calf: ankle point and scale
function calfV(o, t) { return CR.calf(AX, AY, AS, Object.assign({ cut: true, t: t, id: "m" }, o)); }
var P0 = CR.calf(AX, AY, AS, { cut: true, foot: 50 }).P;
var M = [335, 375, 1.12], SPIN = [P0.spindle[0] + 10, P0.spindle[1] - 10, 2.1], TEND = [P0.gto[0] + 40, P0.gto[1] - 10, 2.0], TOES = [500, 330, 1.5];
// the board: spinal column at the left, the long nerve down to a small calf at the bottom right
var BCX = 600, BCY = 640, BCS = .62, B0 = [320, 393, 1], BS = [190, 260, 1.6], BC = [440, 620, 1.9];
function board(t, o) {
  o = o || {}; var c = CR.calf(BCX, BCY, BCS, Object.assign({ cut: true, t: t, id: "b" }, o.calf || {})), nv = CR.bez([140, 470], [170, 640], c.P.nerveIn, 14);
  var s = CR.spine(110, 40, 470, 1, { lit: o.gas > .5 }) + CR.line(nv, INK, 9) + CR.line(nv, "#e2cf86", 6);
  if (o.nerveK != null && o.nerveK < 1) s = CR.spine(110, 40, 470, 1, {}) + draw(CR.sp(nv, false), o.nerveK, INK, 9) + draw(CR.sp(nv, false), o.nerveK, "#e2cf86", 6);
  s += c.svg;
  if (o.gas) s += CR.signals(nv, t, ORANGE, 6, .6 + .8 * o.gas, 1, Math.min(1, o.gas * 1.5), 7);
  if (o.brake) s += CR.signals(nv, t, BLUE, 5, .7, -1, o.brake, 6);
  if (o.sec) s += inset(300, 200, 92, CR.cordSection(0, 0, 90, o.gas || 0, o.brake || 0, t), o.sec);
  return { svg: s, P: c.P, nv: nv };
}
function speech(text, x, y, col, k) {   // a speech bubble the guards «say»
  k = pop(k); if (k <= 0) return ""; var w = text.length * 17 + 36;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M' + f(-w / 2) + ' -26 H' + f(w / 2) + ' V22 H14 L0 40 L-6 22 H' + f(-w / 2) + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + T(text, 0, 9, 26, col, 800));
}
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
var BED = { x: 40, y: 560, s: 1 }, BV = [320, 450, 1], FEET = [470, 470, 2.1];
function bedV(t, o) { return CR.windowNight(400, 110, 170, 190) + CR.bed(BED.x, BED.y, BED.s, Object.assign({ t: t }, o || {})).svg; }
// gas / brake over time (the HUD meters and the drawings share it)
function gb(t) {
  var K = [[LN[8].start, .5, .5], [LN[12].start, .45, .45], [LN[12].start + 1.6, .45, .05], [LN[13].start + 2.4, .6, .05], [LN[14].start + .6, 1, 0], [LN[16].start + .8, 1, 0], [LN[17].start + .5, .2, 1], [LN[18].start, .2, 1]];
  if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (var i = 1; i < K.length; i++) if (t <= K[i][0]) { var k = ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], k), lerp(K[i - 1][2], K[i][2], k)]; }
  return [K[K.length - 1][1], K[K.length - 1][2]];
}
hud([8, 1], 18, function (u, t) { var g = gb(t); return CR.meters(372, 16, g[0] + .03 * Math.sin(t * 9) * g[0], g[1], 1); });

// 4 · «طب العضلة بتتقبض إزاي؟» — the calf, cut open, and a question mark
shot(4, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), calfV({ foot: 10 }, t).svg) + G("", T("؟", 520, 190, 150, ORANGE, 800), at(u, .5, .3)); });
// 5 · it doesn't move by itself — a nerve from the spinal cord tells it to work
shot(5, still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 10 }, t); return paper() + c.svg + label(c.P.belly[0], c.P.belly[1], 150, 640, "العضلة", INK, at(u, .2, .5), 22) + T("؟", 520, 190, 150, ORANGE, 800); });
shot([5, 1], still(B0[0], B0[1], B0[2]), function (u, d, t) { var b = board(t, { nerveK: at(u, .1, 1.1), calf: { foot: 10 } }); return paper() + b.svg + label(160, 600, 260, 540, "عصب", OLIVE, at(u, .9, .5), 22); }, { tr: "out" });
shot([5, 2], fly(B0, BS, 1.8), function (u, d, t) { return paper() + board(t, { calf: { foot: 10 } }).svg + label(136, 300, 250, 330, "الحبل الشوكي", OLIVE, at(u, 1.2, .5), 20); });
shot([5, 3], fly(BS, B0, 1.8), function (u, d, t) { var b = board(t, { gas: .7, calf: { foot: 10, gas: .6 } }); return paper() + b.svg + label(136, 300, 250, 330, "الحبل الشوكي", OLIVE, 1, 20) + speech("اشتغلي", 380, 520, ORANGE, at(u, .6, .3)); });
// 6 · the nerve listens to two guards — ① in the muscle, ② in the tendon
shot(6, fly(B0, BC, 1.8), function (u, d, t) { var b = board(t, { calf: { foot: 10 } }); return paper() + b.svg + callout("1", b.P.spindle[0] - 6, b.P.spindle[1] - 34, at(u, 1.2, .3), 13) + callout("2", b.P.gto[0] + 4, b.P.gto[1] - 30, at(u, 1.6, .3), 13); });
shot([6, 1], still(BC[0], BC[1], BC[2]), function (u, d, t) { var b = board(t, { calf: { foot: 10, gas: .3 * (1 + Math.sin(t * 3)) / 2, brake: .3 * (1 - Math.sin(t * 3)) / 2 } }); return paper() + b.svg + callout("1", b.P.spindle[0] - 6, b.P.spindle[1] - 34, 1, 13) + callout("2", b.P.gto[0] + 4, b.P.gto[1] - 30, 1, 13); });
// 7 · one in the muscle says «squeeze», one in the tendon says «let go»
shot(7, fly(M, SPIN, 1.8), function (u, d, t) { var c = calfV({ foot: 10, gas: .25 * at(u, .6, .8) }, t); return paper() + c.svg + label(c.P.spindle[0], c.P.spindle[1], c.P.spindle[0] - 60, c.P.spindle[1] + 90, "حارس العضلة", ORANGE, at(u, 1.4, .5), 12); });
shot([7, 1], still(SPIN[0], SPIN[1], SPIN[2]), function (u, d, t) { var c = calfV({ foot: 10, gas: .9 }, t); return paper() + c.svg + label(c.P.spindle[0], c.P.spindle[1], c.P.spindle[0] - 60, c.P.spindle[1] + 90, "حارس العضلة", ORANGE, 1, 12) + speech("اقبض", c.P.spindle[0] - 10, c.P.spindle[1] - 56, ORANGE, at(u, .1, .3)); });
shot([7, 2], fly(SPIN, TEND, 1.6), function (u, d, t) { var c = calfV({ foot: 10, brake: .3 * at(u, .8, .6) }, t); return paper() + c.svg + label(c.P.gto[0], c.P.gto[1], c.P.gto[0] + 40, c.P.gto[1] + 80, "حارس الوتر", BLUE, at(u, 1.1, .5), 12); });
shot([7, 3], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = calfV({ foot: 10, brake: .9 }, t); return paper() + c.svg + label(c.P.gto[0], c.P.gto[1], c.P.gto[0] + 40, c.P.gto[1] + 80, "حارس الوتر", BLUE, 1, 12) + speech("سيب", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)); });
// 8 · like the gas and the brake in a car
shot(8, fly(TEND, M, 1.8), function (u, d, t) { var c = calfV({ foot: 10, gas: .5, brake: .5 }, t); return paper() + c.svg + iconBox(130, 150, 190, CR.pedals(t, .3 + .3 * Math.sin(t * 2), .3 - .3 * Math.sin(t * 2)), at(u, .9, .3)); });
shot([8, 1], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 10, gas: .5, brake: .5 }, t); return paper() + c.svg + iconBox(130, 150, 190, CR.pedals(t, .3 + .3 * Math.sin(t * 2), .3 - .3 * Math.sin(t * 2)), 1); });
// 9 · why does it happen when you're asleep?
shot(9, still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t) + G("", T("؟", 150, 260, 140, ORANGE, 800), at(u, .5, .3)); });
shot([9, 1], still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t) + T("؟", 150, 260, 140, ORANGE, 800) + G("", T("z", 120 + 10 * Math.sin(t * 2), 430 - (t * 20 % 40), 34, MUTE, 800) + T("z", 100, 470, 24, MUTE, 800), .7); });
// 10 · you sleep with your foot pointed down, and the blanket pushes it further
shot(10, still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t); });
shot([10, 1], fly(BV, FEET, 1.8), function (u, d, t) { var j = CR.bed(BED.x, BED.y, BED.s, { t: t }).J; return paper() + bedV(t) + label(j.toe[0], j.toe[1] - 14, j.toe[0] - 70, j.toe[1] - 90, "قدم مفرودة", ORANGE, at(u, 1.3, .5), 13); });
shot([10, 2], still(FEET[0], FEET[1], FEET[2]), function (u, d, t) { var j = CR.bed(BED.x, BED.y, BED.s, { t: t }).J; return paper() + bedV(t) + label(j.toe[0], j.toe[1] - 14, j.toe[0] - 70, j.toe[1] - 90, "قدم مفرودة", ORANGE, 1, 13) + arrow(j.toe[0] + 10, j.toe[1] - 70, j.toe[0] + 10, j.toe[1] - 26, INK, 3, at(u, .2, .4) * (.85 + .15 * Math.sin(t * 5))) + G("", T("البطانية", j.toe[0] + 40, j.toe[1] - 80, 15, INK, 800), at(u, .4, .3)); });
// 11 · so the calf stays short and loose all night
shot(11, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 10 + 45 * at(u, .1, 1.2) }, t).svg; });
shot([11, 1], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + measure(40, 620, c.P.J[0], 620, at(u, 0, .7), "") + tag("قصيرة ومرخية", 220, 700, at(u, .5, .3), 22, ORANGE); });
shot([11, 2], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + measure(40, 620, c.P.J[0], 620, 1, "") + tag("قصيرة ومرخية", 220, 700, 1, 22, ORANGE) + iconBox(120, 150, 170, '<circle r="56" fill="#4b5a6e" stroke="' + INK + '" stroke-width="2"/>' + moon(14, -10, 22) + T("طول الليل", 0, 76, 17, INK, 800), at(u, .1, .3)); });
// 12 · the tendon goes slack, and the brake falls silent
shot(12, fly(M, TEND, 1.8), function (u, d, t) { var c = calfV({ foot: 55, brake: .45 * (1 - at(u, .3, 1.4)) }, t); return paper() + c.svg + label(c.P.gto[0] + 40, c.P.gto[1] + 8, c.P.gto[0] + 70, c.P.gto[1] + 80, "الوتر مرخي", INK, at(u, 1.5, .5), 12); });
shot([12, 1], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + label(c.P.gto[0] + 40, c.P.gto[1] + 8, c.P.gto[0] + 70, c.P.gto[1] + 80, "الوتر مرخي", INK, 1, 12) + speech("…", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)) + cross(c.P.gto[0] + 6, c.P.gto[1] - 56, .5, at(u, .5, .4)); });
// 13 · if the muscle is tired from the day, a small twitch in your sleep…
shot(13, fly(TEND, M, 1.8), function (u, d, t) { return paper() + calfV({ foot: 55, tired: at(u, .8, .8) }, t).svg; });
shot([13, 1], still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, tired: 1 }, t).svg + tag("تعبانة من اليوم", 220, 700, at(u, .1, .3), 22, INK); });
shot([13, 2], still(M[0], M[1], M[2]), function (u, d, t) {
  var tw = Math.max(0, Math.sin(u * 5)) * at(u, .1, .2), c = calfV({ foot: 55, tired: 1, twitch: tw, gas: .5 * tw }, t);
  var b = c.P.belly, spk = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + u; spk += CR.line([[b[0] + Math.cos(a) * 30, b[1] + Math.sin(a) * 18], [b[0] + Math.cos(a) * (46 + 10 * tw), b[1] + Math.sin(a) * (28 + 6 * tw)]], ORANGE, 3); }
  return paper() + c.svg + G("", spk, tw) + tag("رعشة", 220, 700, at(u, .1, .3), 24, ORANGE);
});
shot([13, 3], still(M[0], M[1], M[2]), function (u, d, t) { var tw = Math.max(0, Math.sin(u * 6)); return paper() + calfV({ foot: 55, tired: 1, twitch: tw, gas: .5 }, t).svg + iconBox(120, 150, 170, '<circle r="56" fill="#4b5a6e" stroke="' + INK + '" stroke-width="2"/>' + moon(14, -10, 22) + T("وإنت نايم", 0, 76, 17, INK, 800), at(u, .1, .3)); });
// 14 · the nerve presses the gas, and nobody brakes
shot(14, still(B0[0], B0[1], B0[2]), function (u, d, t) { var g = at(u, 0, .8); return paper() + board(t, { gas: g, calf: { foot: 55, gas: g, tired: 1 } }).svg; });
shot([14, 1], fly(B0, BS, 1.8), function (u, d, t) { return paper() + board(t, { gas: 1, sec: at(u, .9, .4), calf: { foot: 55, gas: 1 } }).svg + cross(300, 200, 1, at(u, 1.6, .5)) + G("", T("مفيش فرامل", 300, 330, 22, BLUE, 800), at(u, 1.9, .3)); });
// 15 · the muscle balls up and locks, and your toes curl by themselves
shot(15, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: at(u, 0, .7) }, t).svg + G("", T("!", 520, 200, 140, ORANGE, 800), at(u, .5, .2)); });
shot([15, 1], fly(M, TOES, 1.8), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, at(u, 1.2, .5), 15); });
// 15 (middle) · «طب تفكها إزاي؟» → the bio line (the user's rule for every video) over the locked calf → «نرجع للسمانة…»
shot([15, 2], still(TOES[0], TOES[1], TOES[2]), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, 1, 15) + G("", T("؟", 420, 275, 110, ORANGE, 800), at(u, .1, .3)); });
shot([15, 3], still(TOES[0], TOES[1], TOES[2]), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, 1, 15) + T("؟", 420, 275, 110, ORANGE, 800); });
shot([15, 7], fly(TOES, M, 1.6), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: 1 }, t).svg; });
hud([15, 3], [15, 7], function (u, t) { var k = pop(clamp(u / .35)), b = 1 + .03 * Math.sin(t * 4); return G('translate(190 52) scale(' + f(k * b) + ')', '<rect x="-120" y="-24" width="240" height="48" rx="24" fill="#f2c230" stroke="' + INK + '" stroke-width="2.2"/>' + T("اللينك في البايو ↑", 0, 9, 24, INK, 800)); });
// 16 · so when you pull your toes toward you, the cramp lets go
shot(16, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: 1 }, t).svg + bedFace(t, 1, at(u, .8, .3)); });
function bedFace(t, pain, k) {   // his face in a framed box (iconBox look)
  var sz = 170; return iconBox(120, 150, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(t * 1.6)], sz / 80, 4 * Math.sin(t * 9) * pain, { face: pain > .5 ? { eyes: .06, brows: "worried", mouth: "open" } : { eyes: 1, brows: "raised", mouth: "smile" } }, PERSON.colors) + '</g>', k);
}
function pull(u, d, t, k) {   // a hand pulls the toes toward him: the foot comes up, the cramp lets go
  var c = calfV({ foot: lerp(55, -12, k), gas: lerp(1, .3, k), cramp: 1 - k, brake: k }, t), ball = c.P.ball, toe = c.P.toe;
  var ang = Math.atan2(toe[1] - ball[1], toe[0] - ball[0]) + Math.PI * .9;
  var ha = Math.atan2(.55, .8), hx = toe[0] + 6, hy = toe[1] + 14;
  return { c: c, svg: c.svg + PERSON.hand([hx - Math.cos(ha) * 118, hy - Math.sin(ha) * 118], ha, "relaxed", 1, 3.2, PERSON.colors, false) + arrow(toe[0] + 40, toe[1] + 20, toe[0] - 50, toe[1] - 10, BLUE, 5, at(u, .1, .4)) };
}
shot([16, 1], still(M[0], M[1], M[2]), function (u, d, t) { var k = at(u, .3, 1.6); return paper() + pull(u, d, t, k).svg + G("", T("ناحيتك", 200, 230, 34, BLUE, 800), at(u, .2, .3)); });
shot([16, 2], still(M[0], M[1], M[2]), function (u, d, t) { return paper() + pull(u, d, t, 1).svg + check(250, 620, 1.6, at(u, .2, .5), OLIVE) + bedFace(t, 0, at(u, .1, .3)); });
// 17 · the tendon stretches, and the brake says «let go» again
shot(17, fly(M, TEND, 1.8), function (u, d, t) { var c = pull(u, d, t, 1).c; return paper() + pull(u, d, t, 1).svg + label(c.P.gto[0] + 40, c.P.gto[1] + 4, c.P.gto[0] + 60, c.P.gto[1] + 80, "الوتر بيتمط", BLUE, at(u, 1.4, .5), 12); });
shot([17, 1], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = pull(u, d, t, 1).c; return paper() + pull(u, d, t, 1).svg + speech("سيب", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)); });
// 18 · it gets worse with age, with pregnancy, and with long standing or sitting
function frame4(i, k, inner, cap) { var X = [170, 470, 170, 470][i], Y = [230, 230, 560, 560][i]; return k > 0 ? G('translate(' + X + ' ' + Y + ') scale(' + f(pop(k)) + ')', '<rect x="-130" y="-140" width="260" height="280" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/><clipPath id="fr' + i + '"><rect x="-128" y="-138" width="256" height="276"/></clipPath><g clip-path="url(#fr' + i + ')">' + inner + '</g>' + T(cap, 0, 168, 22, INK, 800)) : ""; }
var OLD = Object.assign({}, PERSON.colors, { hair: "#cfcac0", hairL: "#e9e4da" });
function four(u, t, n, t0) {
  var s = paper();
  s += frame4(0, n >= 0 ? at(t - t0[0], 0, .35) : 0, PERSON.head([0, 10 + 2 * Math.sin(t * 1.5)], 2.6, 0, { face: { eyes: Math.sin(t * 2.3) > .97 ? .05 : .8, brows: "neutral", mouth: "neutral", tired: true } }, OLD) + T("+60", 80, -100, 26, ORANGE, 800), "السن");
  s += frame4(1, n >= 1 ? at(t - t0[1], 0, .35) : 0, PERSON.front({ x: 0, y: 95, s: .58, outfit: { base: "woman", colors: { shirt: "#d79b8e", shirtD: "#b57a6e" } }, breath: (Math.sin(t * 1.4) + 1) / 2, arms: [{ rel: [10, 40], hand: "relaxed" }, { rel: [-30, 70], hand: "flat" }], face: { mouth: "smile" } }).svg +
    '<path d="M-14 22 Q22 26 22 50 Q20 72 -12 72" fill="#d79b8e" stroke="' + INK + '" stroke-width="2"/>', "الحمل");
  s += frame4(2, n >= 2 ? at(t - t0[2], 0, .35) : 0, PERSON.front({ x: 0, y: 30, s: .5, outfit: "worker", breath: (Math.sin(t * 1.4) + 1) / 2, face: { mouth: "neutral", tired: true } }).svg + clock(80, -100, 26, t), "الوقفة الطويلة");
  s += frame4(3, n >= 3 ? at(t - t0[3], 0, .35) : 0, '<rect x="-60" y="40" width="110" height="14" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/><rect x="-60" y="-30" width="14" height="80" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/>' + line4() +
    PERSON.front({ x: 0, y: 40, s: .5, legs: "sit", outfit: "office", breath: (Math.sin(t * 1.4) + 1) / 2, face: { mouth: "neutral" } }).svg + clock(80, -100, 26, t), "القعدة الطويلة");
  return s;
}
function line4() { return '<rect x="38" y="54" width="10" height="70" fill="#7c5434" stroke="' + INK + '" stroke-width="1.6"/><rect x="-58" y="54" width="10" height="70" fill="#7c5434" stroke="' + INK + '" stroke-width="1.6"/>'; }
function clock(x, y, r, t) { return CR.clock(x, y, r, t); }
shot(18, still(320, 393, 1), function (u, d, t) { var c = calfV({ foot: 10 }, t); return paper() + dim(at(u, .2, .6), c.svg); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var l = LN[18], c = window.CHUNKS[18], t0 = [1, 2, 3, 4].map(function (j) { return l.start + (l.end - l.start) * c[j]; }), n = -1; t0.forEach(function (q, j) { if (t >= q) n = j; }); return four(u, t, n, t0); });
// 19 · many think the fix is a banana, for the potassium. No.
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4) + tag("بوتاسيوم", 320, 230, at(u, .1, .3), 30, OLIVE); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4) + tag("بوتاسيوم", 320, 230, 1, 30, OLIVE) + cross(320, 400, 2.2, at(u, 0, .4)); });
// 20 · the banana takes about an hour to raise potassium, and only a little
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(u, .3, LN[21].start - LN[20].start - .5)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(t - LN[20].start, .3, LN[21].start - LN[20].start - .5)) + tag("حوالي ساعة", 450, 420, at(u, .1, .3), 24, ORANGE); });
function graph(k, t) {   // potassium level over an hour: a tiny rise
  var s = '<path d="M80 720 H580 M80 720 V480" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + T("البوتاسيوم في الدم", 330, 470, 18, INK, 800) + T("ساعة", 560, 750, 16, INK, 700);
  s += '<path d="M80 580 H580" stroke="' + MUTE + '" stroke-width="1.5" stroke-dasharray="6 6"/>';
  var d = ""; for (var i = 0; i <= 50 * k; i++) { var x = 80 + i * 10, y = 580 - 14 * Math.pow(i / 50, 1.5); d += (i ? " L" : "M") + f(x) + " " + f(y); }
  return s + (d ? '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : "");
}
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(t - LN[20].start, .3, LN[21].start - LN[20].start - .5)) + tag("حوالي ساعة", 450, 420, 1, 24, ORANGE) + graph(at(u, .1, 1.6), t); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, 1) + graph(1, t) + measure(600, 580, 600, 566, at(u, .1, .4), "") + tag("حاجة بسيطة", 440, 640, at(u, .3, .3), 22, ORANGE); });
// 21 · a study of 200 triathletes: the ones who cramped had the same salt and water as the rest
function runner(x, y, s, t, ph, col) { var w = PERSON.walkPose(t * 7 + ph, 1); return PERSON.side(Object.assign({ x: x, y: y, s: s, dir: 1, lean: 8, outfit: { base: "casual", colors: { shirt: col, shirtD: col } } }, w)).svg; }
function crowd(t, k, split) {
  var s = ""; for (var i = 0; i < 8; i++) { var row = Math.floor(i / 4), x = 110 + (i % 4) * 140 + row * 40, y = 470 + row * 150, grp = split && i % 4 === 0; s += G("", runner(x, y, .4, t, i * 1.3, grp && split ? ORANGE : "#7f97a6"), clamp(k * 8 - i)); } return s;
}
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + numBox("200", 320, 150, at(u, .2, .3), 54) + crowd(t, at(u, .3, 1), false); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + numBox("200", 320, 150, 1, 54) + crowd(t, 1, true) + chip("جالهم شد", 160, 260, ORANGE, at(u, .1, .3)); });
function sw(x, lab, col) { return CR.salt(x - 50, 560, 1) + CR.drop(x + 50, 560, 1.3) + T(lab, x, 690, 24, col, 800); }
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + G("", sw(160, "", ORANGE), at(u, .2, .4)); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + sw(160, "", ORANGE) + G("", sw(480, "", INK), at(u, .1, .4)) + G("", N("=", 320, 590, 90, INK), at(u, .5, .3)); });
shot([21, 5], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + sw(160, "", ORANGE) + sw(480, "", INK) + N("=", 320, 590, 90, INK) + tag("نفس الملح والمية", 320, 720, at(u, .1, .3), 24, BLUE); });
// 22 · bottom line: foot pointed, tendon slack, brake quiet, gas floored (numbered on the calf)
var RC = [330, 430, 1.05];
shot(22, still(RC[0], RC[1], RC[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: .6 }, t).svg + CR.meters(372, 120, .6, .05, 1); });
function recap(u, t, n, t0) {
  var c = calfV({ foot: 55, gas: 1, cramp: n >= 3 ? .5 : 0 }, t), P = c.P, s = paper() + c.svg + CR.meters(372, 120, n >= 3 ? 1 : .6, .05, 1);
  var pts = [[P.toe[0] - 10, P.toe[1] - 40], [P.gto[0] + 40, P.gto[1] - 40], [580, 230], [P.spindle[0], P.spindle[1] - 46]];
  for (var i = 0; i <= n; i++) s += callout(String(i + 1), pts[i][0], pts[i][1], at(t - t0[i], 0, .3), 18);
  return s;
}
shot([22, 1], still(RC[0], RC[1], RC[2]), function (u, d, t) { var l = LN[22], c = window.CHUNKS[22], t0 = [1, 2, 3, 4].map(function (j) { return l.start + (l.end - l.start) * c[j]; }), n = 0; t0.forEach(function (q, j) { if (t >= q) n = j; }); return recap(u, t, n, t0); });
// 23 · the oddest: a little pickle juice stopped the cramp about 50 seconds faster than plain water
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CR.pickles(200, 560, 1.5) + CR.glass(440, 560, 1.4, "#b9c27a", .6)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.pickles(200, 560, 1.5) + CR.glass(440, 560, 1.4, "#b9c27a", .6) + calfMini(t, 1 - at(u, .2, 1.2)); });
function calfMini(t, cr) { return iconBox(470, 170, 230, '<g transform="translate(-20 0)">' + CR.calf(60, 0, .3, { foot: 30 + 25 * cr, cramp: cr, t: t }).svg + '</g>', 1); }
function race(u, t, k) {
  var g = CR.glass(160, 380, 1.1, "#b9c27a", .6) + CR.glass(480, 380, 1.1, "#bfd3df", .6) + T("مية مخلل", 160, 420, 22, OLIVE, 800) + T("مية", 480, 420, 22, BLUE, 800);
  return g + CR.stopwatch(160, 560, 80, Math.min(k, .63), "#b9c27a") + CR.stopwatch(480, 560, 80, k, "#9fbfd3") + (k >= .63 ? check(160, 690, .9, at(k, .63, .1), OLIVE) : "");
}
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, at(u, .1, LN[24].start - (LN[23].start + (LN[23].end - LN[23].start) * window.CHUNKS[23][3]) - .3)); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, 1) + G("", '<rect x="230" y="120" width="180" height="120" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>', at(u, 0, .3)) + bigNum("50", "ثانية أسرع", 320, 190, at(u, .1, .3), ORANGE, 62); });
// 24 · faster than it could even reach the blood: the sour taste itself calms the nerves
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, 1) + bigNum("50", "ثانية أسرع", 320, 190, 1, ORANGE, 62); });
shot([24, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + CR.glass(140, 380, 1.3, "#b9c27a", .6) + arrow(200, 330, 400, 330, INK, 4, at(u, .1, .6)) + CR.drop(480, 330, 2.4, "#b0473a") + T("الدم", 480, 440, 26, INK, 800) + cross(480, 330, 1.3, at(u, .9, .4)) + G("", T("لسه ماوصلتش", 320, 520, 28, ORANGE, 800), at(u, 1.1, .3));
});
function sour(t, k) { var sz = 190; return iconBox(470, 150, sz, '<clipPath id="sr' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#sr' + CLIPN + ')">' + PERSON.head([0, sz * .1], sz / 80, 6 * Math.sin(t * 7), { face: { eyes: .08, brows: "angry", mouth: "o" } }, PERSON.colors) + '</g>', k); }
shot([24, 2], fly([320, 393, 1], B0, .1), function (u, d, t) { var k = at(u, .3, 1.4); return paper() + board(t, { gas: 1 - k, brake: k, calf: { foot: 55 - 30 * k, cramp: 1 - k, gas: 1 - k, brake: k } }).svg + sour(t, at(u, 0, .3)) + draw("M420 210 Q260 120 140 60", at(u, .2, .6), BLUE, 3, ' stroke-dasharray="8 8"'); });
shot([24, 3], still(B0[0], B0[1], B0[2]), function (u, d, t) { return paper() + board(t, { brake: 1, sec: at(u, .1, .4), calf: { foot: 25, brake: 1 } }).svg + sour(t, 1) + G("", T("بتهدّي الأعصاب", 300, 340, 22, BLUE, 800), at(u, .5, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  if (li === 0) { var p = clamp((t - LN[0].start - .9) / .6); return '<g transform="translate(-30 30) scale(1.05)">' + CR.windowNight(380, 40, 150, 170) + CR.bed(20, 470, 1, { t: t, pain: p }).svg + '</g>' + G("", T("!", 110, 330, 110, ORANGE, 800), p); }
  if (li === 1) { var c = CR.calf(360, 330, .95, { foot: 55, cramp: 1, cut: true, gas: 1, t: t, id: "h" }); return c.svg + tag("زي الحجر", 220, 560, ease((t - LN[1].start) / .3), 30, ORANGE); }
  var c2 = CR.calf(560, 560, .5, { foot: 55, cramp: 1, gas: 1, cut: true, t: t, id: "i" }), nv = CR.bez([150, 420], [170, 560], c2.P.nerveIn, 12);
  return CR.spine(130, 30, 420, .9, { lit: true }) + CR.line(nv, INK, 8) + CR.line(nv, "#e2cf86", 5) + CR.signals(nv, t, ORANGE, 5, 1.2, 1, 1, 6) + c2.svg + arrow(400, 420, 230, 220, ORANGE, 6, ease((t - LN[2].start - 1.5) / .6)) + G("", T("ضهرك", 330, 200, 40, ORANGE, 800), ease((t - LN[2].start - 2) / .3));
};
SCENE.bumper = function (u, t) { return CR.calf(150, 110, .26, { foot: 55, cramp: 1, t: t }).svg; };
SCENE.outro = function (svg, u, t) {
  var c = CR.calf(470, 160, .6, { foot: 55, gas: 1, cut: true, t: t, id: "o" }), P = c.P;
  return c.svg + callout("1", P.toe[0] - 10, P.toe[1] - 20, ease(u / .3)) + callout("2", P.gto[0] + 20, P.gto[1] - 26, ease(u / .3 - .5)) + callout("3", P.gto[0] - 10, P.gto[1] + 30, ease(u / .3 - 1)) + callout("4", P.spindle[0], P.spindle[1] - 30, ease(u / .3 - 1.5));
};
