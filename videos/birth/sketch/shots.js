// ── «الولادة الطبيعية ولا القيصري؟» — 20 s sample shots. Drawings in draw.js (BR.*), drawn in the sketch hand after real
// anatomy; the real images appear only in a small framed box («الصورة الحقيقية»), the way the laser episode shows her face.
// Camera: the «طب إزاي؟» move — still on one drawing, then an eased fly in onto the part being talked about.
function Q(x, y) { return [12 + .82 * x, 60 + .82 * y]; }                 // traced-diagram coords → panel
function body(o) { return G('translate(12 60) scale(.82)', BR.pregCut(o)); }
function realBox(x, y, src, k, w, h) {   // a small framed box with the real anatomy image and its tag under it
  k = pop(k); if (k <= 0) return ""; w = w || 190; h = h || 200; var id = "rb" + (++CLIPN);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')',
    '<rect x="' + f(-w / 2 - 6) + '" y="' + f(-h / 2 - 6) + '" width="' + f(w + 12) + '" height="' + f(h + 12) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<clipPath id="' + id + '"><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '"/></clipPath>' +
    '<image href="' + src + '" x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
    '<rect x="' + f(-w / 2 + 10) + '" y="' + f(h / 2 - 8) + '" width="' + f(w - 20) + '" height="34" fill="' + INK + '"/>' + T("الصورة الحقيقية", 0, h / 2 + 16, 18, "#fbf8f1", 800));
}
function hormone(t, k, x0, y0, x1, y1) {   // hormone dots running through the body (calm life)
  var s = ""; for (var i = 0; i < 9; i++) { var u = (t * .35 + i / 9) % 1, x = lerp(x0, x1, u) + 18 * Math.sin(u * 9 + i), y = lerp(y0, y1, u);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(k * Math.sin(Math.PI * u)) + '"/>'; } return s;
}
var UTC = Q(250, 290), CERV = Q(487, 500);
var PREAL = "../../birth/samples/img/preg.png", PELREAL = "../../birth/samples/img/pelvis.png";

// 3 · «طب إيه اللي بيحصل جوه جسمك…؟» — the cut-open body at term, named part by part; then the real picture beside it
shot(3, still(320, 393, 1), function (u, d, t) {
  var a = Q(40, 250), b = Q(300, 420);
  return paper() + appear(at(u, 0, .6), body()) + label(a[0], a[1], 520, 660, "الرحم", WALLC, at(u, .5, .5), 26) + label(b[0], b[1], 150, 660, "البيبي", INK, at(u, 1.0, .5), 26);
});
shot([3, 2], still(320, 393, 1), function (u, d, t) {
  var a = Q(40, 250), b = Q(300, 420);
  return paper() + body() + label(a[0], a[1], 520, 660, "الرحم", WALLC, 1, 26) + label(b[0], b[1], 150, 660, "البيبي", INK, 1, 26) + realBox(490, 170, PREAL, at(u, .05, .35), 250, 268);
});
// 4 · near the due date the body releases relaxin — blue hormone dots run down to the pelvis
shot(4, still(320, 393, 1), function (u, d, t) {
  var p = Q(290, 640);
  return paper() + body() + hormone(t, at(u, .2, .6), 160, 120, p[0], p[1]) + tag("ريلاكسين", 470, 120, at(u, 1.1, .3), 24, BLUE);
});
// 5 · it loosens the pelvis's ligaments… so the pelvis widens a little (front view of the pelvis, real picture beside it)
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 430) scale(.98)', BR.pelvis({ glow: at(u, .4, .6) })) + tag("ريلاكسين", 470, 120, 1, 24, BLUE) +
    label(320, 590, 320, 700, "أربطة الحوض", ORANGE, at(u, .6, .5), 26);
});
shot([5, 1], still(320, 393, 1), function (u, d, t) {
  var sp = 16 * at(u, .1, 1.0);
  return paper() + G('translate(320 430) scale(.98)', BR.pelvis({ glow: 1, spread: sp })) + label(320, 590, 320, 700, "أربطة الحوض", ORANGE, 1, 26) +
    arrow(60, 420, 60 - 40 * at(u, .1, .8), 420, ORANGE, 6, 1) + arrow(580, 420, 580 + 40 * at(u, .1, .8), 420, ORANGE, 6, 1) +
    realBox(470, 150, PELREAL, at(u, .3, .35), 250, 200);
});
// 6 · then a second hormone, oxytocin, starts labour: the uterus squeezes and relaxes (fly in on the uterus)
var WIDE = [320, 393, 1], UT = [UTC[0] + 20, UTC[1] + 40, 1.3];
function squeeze(t, t0) { if (t < t0) return 0; return Math.pow(Math.sin(Math.PI * (((t - t0) / 1.1) % 1)), 2); }
shot(6, fly(WIDE, UT, 1.6), function (u, d, t) { return paper() + body() + hormone(t, at(u, .3, .6), 120, 60, UTC[0] - 40, UTC[1]) + tag("أوكسيتوسين", 300, 120, at(u, 1.2, .3), 22, BLUE); });
shot([6, 2], still(UT[0], UT[1], UT[2]), function (u, d, t) {
  var sq = squeeze(u, .3), s = paper() + body({ squeeze: sq, ring: .9 * sq }) + tag("أوكسيتوسين", 300, 120, 1, 22, BLUE);
  [[-1, 0], [1, 0], [0, -1], [-.7, .7]].forEach(function (v) { var r1 = 200, r0 = 165 - 18 * sq; s += arrow(UTC[0] + v[0] * r1, UTC[1] + v[1] * r1, UTC[0] + v[0] * r0, UTC[1] + v[1] * r0, ORANGE, 6, .3 + .7 * sq); });
  return s + tag("انقباضة", CERV[0] - 90, CERV[1] + 60, at(u, .4, .3), 20, ORANGE);
});


// ══ the rest of the episode ═══════════════════════════════════════════════════════════════════════════════════════════
var GREEN = "#5e653a", CERVC = Q(487, 500);
function pc(o, x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', BR.pregCut(o)); }
function caption2(t, x, y, k, col, sz) { return G("", T(t, x, y, sz || 24, col || INK, 800), k); }
// the patient's gown and the mother's clothes (the shared person kit; her clothes follow the scene)
var MOM = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
var GOWN = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#9fc2d6", shirtD: "#7fa3ba", pants: "#9fc2d6", pantsD: "#7fa3ba" } };
var SURGEON = { base: "doctor", colors: { shirt: "#6fa58c", shirtD: "#52866e", pants: "#6fa58c", pantsD: "#52866e" } };
function babyBundle(x, y, s, t) {   // a newborn wrapped in a blanket, its face up
  var b = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(-18)">';
  b += '<ellipse cx="0" cy="0" rx="64" ry="34" fill="#f2e8cf" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="0" rx="64" ry="34" fill="url(#vol)"/>';
  b += '<path d="M-40 -20 Q-10 6 30 -24" stroke="#d8c9a3" stroke-width="2" fill="none"/><path d="M-30 18 Q0 4 34 22" stroke="#d8c9a3" stroke-width="2" fill="none"/>';
  b += '<circle cx="-46" cy="-6" r="26" fill="#e9b096" stroke="' + INK + '" stroke-width="2"/><circle cx="-46" cy="-6" r="26" fill="url(#vol)"/>';
  b += '<path d="M-56 -8 q4 3 8 0 M-42 -10 q4 3 8 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-50 4 q4 3 8 0" stroke="#b5604a" stroke-width="1.6" fill="none"/><ellipse cx="-58" cy="0" rx="5" ry="3" fill="#e98f7c" opacity=".6"/>';
  return b + '</g>';
}
function wallClock(x, y, r, h, m) { var a = (h % 12 + m / 60) / 12 * 6.2832, b = m / 60 * 6.2832, s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#vol)"/>';
  for (var i = 0; i < 12; i++) { var c = i / 12 * 6.2832; s += '<line x1="' + f(x + Math.sin(c) * r * .8) + '" y1="' + f(y - Math.cos(c) * r * .8) + '" x2="' + f(x + Math.sin(c) * r * .92) + '" y2="' + f(y - Math.cos(c) * r * .92) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  return s + '<line x1="' + x + '" y1="' + y + '" x2="' + f(x + Math.sin(a) * r * .5) + '" y2="' + f(y - Math.cos(a) * r * .5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><line x1="' + x + '" y1="' + y + '" x2="' + f(x + Math.sin(b) * r * .75) + '" y2="' + f(y - Math.cos(b) * r * .75) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + ORANGE + '"/>'; }
function gauge(v, k) {   // a blood-pressure dial, 0–300, the needle at v
  var g = '<circle r="110" fill="#d9cfb8" stroke="' + INK + '" stroke-width="2.4"/><circle r="110" fill="url(#vol)"/><circle r="96" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M' + f(Math.cos(Math.PI * .75 + 1.5 * Math.PI * 140 / 300) * 82) + ' ' + f(Math.sin(Math.PI * .75 + 1.5 * Math.PI * 140 / 300) * 82) + ' A82 82 0 0 1 ' + f(Math.cos(Math.PI * 2.25) * 82) + ' ' + f(Math.sin(Math.PI * 2.25) * 82) + '" stroke="' + ORANGE + '" stroke-width="12" fill="none" opacity=".6"/>';
  for (var i = 0; i <= 30; i++) { var a = Math.PI * .75 + 1.5 * Math.PI * i / 30, l = i % 5 ? 8 : 16; g += line2(Math.cos(a) * 94, Math.sin(a) * 94, Math.cos(a) * (94 - l), Math.sin(a) * (94 - l), i % 5 ? 1.2 : 2.4); }
  var na = Math.PI * .75 + 1.5 * Math.PI * v * k / 300;
  return g + line2(0, 0, Math.cos(na) * 78, Math.sin(na) * 78, 5, ORANGE) + '<circle r="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + N(String(Math.round(v * k)), 0, 56, 30, ORANGE);
}
function line2(x1, y1, x2, y2, w, col) { return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
function calendar(x, y, s, big, small, k) { k = pop(k == null ? 1 : k); if (k <= 0) return "";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', '<rect x="-80" y="-70" width="160" height="150" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-80" y="-70" width="160" height="150" rx="10" fill="url(#volSoft)"/><rect x="-80" y="-70" width="160" height="40" rx="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="-50" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/><rect x="40" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/>' + N(big, 0, 34, 46, INK) + T(small, 0, 66, 18, INK, 700)); }

// 7 · with each contraction the cervix opens… up to ten centimetres
shot(7, fly(WIDE, [CERVC[0] - 30, CERVC[1] - 60, 1.9], 1.4), function (u, d, t) {
  return paper() + body({ open: .3 * at(u, .4, 1.5), squeeze: .5 * Math.max(0, Math.sin(u * 3)) }) + label(CERVC[0], CERVC[1], CERVC[0] - 40, CERVC[1] + 110, "عنق الرحم", GREEN, at(u, .9, .4), 20);
});
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var cm = 1 + 9 * at(u, .2, d - .4);
  return paper() + G('translate(320 340) scale(1.35)', BR.cervixDial(cm)) + G('translate(320 640)', BR.ruler(cm, 520)) + T("عنق الرحم من تحت", 320, 70, 26, GREEN, 800);
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 340) scale(1.35)', BR.cervixDial(10)) + G('translate(320 640)', BR.ruler(10, 520)) + T("عنق الرحم من تحت", 320, 70, 26, GREEN, 800) + numBox("10 سم", 320, 520, at(u, 0, .3), 40);
});
// 8 · the baby turns its head on the way down: sideways through the inlet, face-down through the outlet
shot(8, still(320, 393, 1), function (u, d, t) {
  var k = at(u, 1.2, 3.2), hy = lerp(250, 600, k), ang = lerp(90, 0, at(u, 2.2, 2.6));
  return paper() + G('translate(300 250) scale(.82)', BR.pelvisTop("in")) + G('translate(300 600) scale(.72)', BR.pelvisTop("out")) +
    T("فتحة الحوض من فوق: عريضة بالعرض", 320, 64, 22, INK, 800) + T("ومن تحت: طويلة لقدام", 320, 430, 22, INK, 800) +
    G('translate(300 ' + f(hy) + ') scale(' + f(lerp(.82, .72, k)) + ')', BR.headTop(ang)) + arrow(580, 260, 580, 560, ORANGE, 6, at(u, 1.2, 1)) +
    G('translate(580 410)', '<path d="M-30 -20 A36 36 0 1 1 -30 20" stroke="' + ORANGE + '" stroke-width="5" fill="none" opacity="' + f(at(u, 2.2, .4)) + '"/>');
});
// 9 · squeezed through the canal, some of the fluid in its lungs comes out
shot(9, still(320, 393, 1), function (u, d, t) {
  var k = at(u, 1, d - 1.2);
  return paper() + G('translate(320 430) scale(1.3)', BR.lungs(k)) + arrow(40, 470, 110 - 10 * Math.sin(t * 4), 470, ORANGE, 7, at(u, .6, .4)) + arrow(600, 470, 530 + 10 * Math.sin(t * 4), 470, ORANGE, 7, at(u, .6, .4)) +
    label(250, 560, 210, 720, "مية في الرئة", BLUE, at(u, .4, .4), 24) + T("رئة البيبي", 320, 60, 26, INK, 800);
});
// 10 · and good bacteria from you that start building its immunity
shot(10, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 330) scale(1.15)', appear(at(u, 0, .6), BR.bacteria(16, t))) + T("بكتيريا نافعة", 320, 80, 28, GREEN, 800) +
    G('translate(320 600) scale(' + f(pop(at(u, 1.3, .5))) + ')', BR.shield(1.3)) + T("مناعة", 320, 740, 26, BLUE, 800);
});
// 11 · after a natural birth you're on your feet within hours, the baby on your chest
var MOMCHEST = "../../birth/samples/img/momchest.png";   // free vector «Mother and child embracing» (Freepik), background cut out
shot(11, still(320, 393, 1), function (u, d, t) {
  var k = pop(at(u, 0, .5)), br = Math.sin(t * 1.5), w = 372, h = 614, cx = 320, by = 742;
  var img = '<g transform="translate(' + f(cx) + ' ' + f(by) + ') scale(' + f(k) + ' ' + f(k * (1 + .008 * br)) + ') rotate(' + f(.8 * Math.sin(t * .7)) + ')">' +
    '<ellipse cx="0" cy="4" rx="170" ry="16" fill="' + INK + '" opacity=".12"/>' +
    '<image href="' + MOMCHEST + '" x="' + f(-w / 2) + '" y="' + f(-h) + '" width="' + w + '" height="' + h + '"/></g>';
  return paper() + img + check(96, 150, 1.1, at(u, 1.4, .5), GREEN) + T("بعد ساعات", 96, 222, 24, GREEN, 800) + appear(at(u, 1.6, .4), T("على رجليكي", 96, 252, 20, INK, 700)) +
    label(290, 590, 150, 640, "على صدرك", GREEN, at(u, 3, .5), 24) + appear(at(u, 3.2, .4), T("على طول", 96, 676, 20, INK, 700));
});
// 12 · the downsides: the pain, and its date is a surprise — maybe 3 a.m.
shot(12, still(320, 393, 1), function (u, d, t) {
  var s = 1.2, x = 330, y = 770 - 208 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "frown", brows: "worried", eyes: 1.1 }, head: { tilt: 6 },
    arms: [{ to: [x - 30 * s, y - 40 * s], bend: -1, hand: "flat" }, { to: [x + 20 * s, y - 70 * s], bend: 1, hand: "flat" }] });
  var night = '<rect x="0" y="0" width="640" height="786" fill="#2c3448" opacity="' + f(.55 * at(u, 1.6, .6)) + '"/>';
  return paper() + night + '<rect x="40" y="90" width="170" height="210" fill="#1f2638" stroke="' + INK + '" stroke-width="3"/><line x1="125" y1="90" x2="125" y2="300" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="150" r="22" fill="#f4eccc"/><circle cx="100" cy="144" r="20" fill="#1f2638"/>' +
    wallClock(510, 170, 80, 3, 0) + P.svg + G("", '<path d="M' + f(x - 60) + ' ' + f(y - 60) + ' l-30 -10 m30 30 l-34 6 m60 -50 l-14 -26" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>', at(u, .5, .3) * (.6 + .4 * Math.sin(t * 6))) +
    G("", T("3:00", 510, 300, 40, "#f4eccc", 800), at(u, 1.6, .4));
});
// 13 · it can take long, or a small tear in the pelvic floor muscles
shot(13, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 400) scale(1.15)', BR.pelvicFloor({ tear: at(u, .8, .6) })) + T("عضلات قاع الحوض من فوق", 320, 70, 24, GREEN, 800) +
    label(320, 420, 440, 700, "تمزق بسيط", ORANGE, at(u, 1, .4), 24);
});
// 14 · the fix: the epidural in the back for the pain, and Kegel exercises after the birth
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(150 400) scale(.95)', BR.lumbar(at(u, .8, 1.6), u > 2.6)) + T("حقنة في الضهر", 320, 70, 26, INK, 800) + tag("إبيدورال", 470, 130, at(u, 1.4, .3), 26, BLUE) +
    label(290, 490, 470, 690, "حوالين الأعصاب", BLUE, at(u, 1.6, .4), 22);
});
shot([14, 2], still(320, 393, 1), function (u, d, t) {
  var lf = (Math.sin(u * 3) + 1) / 2;
  return paper() + G('translate(320 400) scale(1.15)', BR.pelvicFloor({ lift: lf, hl: 1 })) + tag("تمارين كيجل", 320, 80, at(u, 0, .3), 28, GREEN) +
    arrow(40, 400, 70 + 20 * lf, 400, GREEN, 7, 1) + arrow(600, 400, 570 - 20 * lf, 400, GREEN, 7, 1) + arrow(320, 740, 320, 700 - 20 * lf, GREEN, 7, 1);
});
// 15 · the C-section: major surgery, not a tooth pulled — a spinal, and you're awake
function tooth() { return '<path d="M-30 -34 Q-16 -44 0 -36 Q16 -44 30 -34 Q40 -14 30 6 Q24 40 14 44 Q6 30 0 14 Q-6 30 -14 44 Q-24 40 -30 6 Q-40 -14 -30 -34Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-30 -34 Q-16 -44 0 -36 Q16 -44 30 -34 Q40 -14 30 6 Q24 40 14 44 Q6 30 0 14 Q-6 30 -14 44 Q-24 40 -30 6 Q-40 -14 -30 -34Z" fill="url(#vol)"/>'; }
shot(15, still(320, 393, 1), function (u, d, t) {
  var S = PERSON.front({ x: 440, y: 470, s: 1.0, legs: "stand", outfit: SURGEON, face: { mouth: "neutral", look: [-.3, .6] }, head: { nod: .3 },
    arms: [{ to: [400, 548], bend: -1, hand: "open" }, { to: [500, 552], bend: 1, hand: "open" }] });
  var M = PERSON.side({ x: 300, y: 576, s: .95, rot: -90, outfit: GOWN, legs: [{ hip: 0, knee: 3, ankle: 0 }, { hip: 0, knee: 3, ankle: 0 }], arms: [{ sh: 10, el: 10 }, { sh: 6, el: 6 }], face: { eyes: 1 } });
  var lamp = '<ellipse cx="380" cy="60" rx="120" ry="30" fill="#d9cfb8" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="380" cy="60" rx="120" ry="30" fill="url(#vol)"/><path d="M290 80 L230 560 L600 560 L470 80 Z" fill="#fff7d6" opacity=".3"/>';
  var table = '<rect x="40" y="600" width="560" height="24" rx="6" fill="#b9c3c8" stroke="' + INK + '" stroke-width="2.4"/><rect x="40" y="600" width="560" height="24" rx="6" fill="url(#volSoft)"/><rect x="300" y="624" width="44" height="130" fill="#9aa6ac" stroke="' + INK + '" stroke-width="2.2"/>';
  var sheet = '<path d="M250 604 L250 574 Q330 540 400 548 Q470 556 600 576 L600 604 Z" fill="#6fa58c" stroke="' + INK + '" stroke-width="2.4"/><path d="M250 604 L250 574 Q330 540 400 548 Q470 556 600 576 L600 604 Z" fill="url(#volSoft)"/>';
  var screen = '<path d="M244 604 L244 440 L262 436 L262 604 Z" fill="#5f9680" stroke="' + INK + '" stroke-width="2.2"/><line x1="236" y1="440" x2="270" y2="434" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  return paper() + lamp + S.svg + M.svg + table + sheet + screen + tag("بنج نصفي", 130, 200, at(u, 3.4, .3), 24, BLUE) + G("", T("صاحية", 120, 520, 24, BLUE, 800), at(u, 4.2, .3)) +
    iconBox(540, 190, 120, tooth(), at(u, 1.4, .4)) + cross(540, 190, 1.1, at(u, 1.8, .5));
});
// 16–17 · the surgeon opens layer after layer to reach the uterus
// 16–17 · the real C-section vector (free «Hand drawn cesarean section illustrated», Freepik) split into layers:
// the belly closed → the cut opens along the wound → the uterus and the baby; the gloves are their own layer and move.
// Under it a lens on the wall, where the layers are cut one by one (BR.abWall) with their names.
var CSI = "../../birth/samples/img/", CS_W = 640, CS_H = 426.67, CS_Y = 70, CSC = [228, CS_Y + 186];
function csBelly(open, t, gk) {   // the closed belly, and the open one shown through a slit that widens along the cut
  var br = 1 + .006 * Math.sin(t * 1.4), id = "csm" + (++CLIPN), cx = CSC[0], cy = CSC[1] - CS_Y, rx = 152 * Math.min(1, .76 + open), ry = 112 * open;
  var el = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(12 ' + cx + ' ' + cy + ')"';
  var gy = (1 - open) * -30 + 3 * Math.sin(t * 2);
  var gl = gk > 0 ? '<g opacity="' + f(gk) + '" transform="translate(0 ' + f(gy - (1 - gk) * 80) + ')"><image href="' + CSI + 'cs_gloves.png" width="' + CS_W + '" height="' + CS_H + '"/></g>' : "";
  var inner = open >= 1 ? '<image href="' + CSI + 'cs_base.png" width="' + CS_W + '" height="' + CS_H + '"/>' :
    '<image href="' + CSI + 'cs_closed.png" width="' + CS_W + '" height="' + CS_H + '"/>' + (open > 0 ? '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + CS_W + '" height="' + CS_H + '">' + el + ' fill="#fff"/></mask>' +
      '<image href="' + CSI + 'cs_base.png" width="' + CS_W + '" height="' + CS_H + '" mask="url(#' + id + ')"/>' + el + ' fill="none" stroke="#b8442a" stroke-width="3" opacity="' + f(1 - open) + '"/>' : "");
  return '<g transform="translate(0 ' + CS_Y + ') translate(0 ' + f(CS_H * .55) + ') scale(1 ' + f(br) + ') translate(0 ' + f(-CS_H * .55) + ')">' + inner + gl + '</g>';
}
function csCut(k) {   // the incision line along the wound, drawn from left to right
  if (k <= 0) return ""; var a = 12 * Math.PI / 180, L = 230, x0 = CSC[0] - Math.cos(a) * L / 2, y0 = CSC[1] - Math.sin(a) * L / 2;
  return '<line x1="' + f(x0) + '" y1="' + f(y0) + '" x2="' + f(x0 + Math.cos(a) * L * k) + '" y2="' + f(y0 + Math.sin(a) * L * k) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="round"/>';
}
function wallShot(c0, c1) { return function (u, d, t) {
  var cut = lerp(c0, c1, at(u, .2, d - .3)), open = clamp((cut - 3.2) / 3.6), W = BR.abWall({ cut: cut }), s = '', LX = 205, LY = 514, SC = .62, lk = at(u, 0, .4);
  var ly = -1e9; W.rows.forEach(function (r, i) { var k = clamp(cut - i + .6), y = Math.max(LY + r[1] * SC + 7, ly + 25); ly = y; if (k > 0) s += G('', T(BR.LAYERS[i][0], 625, y, 19, i === 6 ? ORANGE : INK, 800, "start") + line2(378, LY + r[1] * SC, 488, y - 6, 1.2), k); });
  var cid = "csl" + (++CLIPN), lens = '<clipPath id="' + cid + '"><rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18"/></clipPath>' +
    '<rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18" fill="#fbf8f1"/>' + G('', G('translate(' + LX + ' ' + LY + ') scale(' + SC + ')', W.svg), 1).replace('<g', '<g clip-path="url(#' + cid + ')"') +
    '<rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  var con = '<circle cx="' + CSC[0] + '" cy="' + CSC[1] + '" r="16" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + line2(CSC[0] - 14, CSC[1] + 8, 44, LY - 6, 1.6) + line2(CSC[0] + 14, CSC[1] + 8, 366, LY - 6, 1.6);
  var cutK = c0 === 0 ? at(u, .1, 1.2) : 1;
  return paper() + csBelly(open, t, c0 === 0 ? at(u, 0, .6) : 1) + (open < .15 ? csCut(cutK) : "") + T("القيصري من الجنب", 320, 52, 24, INK, 800) +
    G('', con + lens + s, lk) + (open > .9 ? tag("الرحم والبيبي", 545, 150, at(u, d - 1.2, .3), 22, ORANGE) : "");
}; }
shot(16, still(320, 393, 1), wallShot(0, 3));
shot(17, still(320, 393, 1), wallShot(3, 7));
// 18 · the baby is out in about ten minutes, but closing the layers takes more than half an hour
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(170 330) scale(1.05)', BR.stopwatch(10, at(u, .2, 1.2), GREEN)) + T("البيبي يطلع", 170, 500, 24, GREEN, 800) + N("10", 170, 560, 44, GREEN) + T("دقايق", 170, 594, 18, GREEN, 700) +
    G('translate(470 330) scale(1.05)', BR.stopwatch(45, at(u, 1.8, 2), ORANGE)) + G("", T("قفل الطبقات", 470, 500, 24, ORANGE, 800) + N("+30", 470, 560, 44, ORANGE) + T("دقيقة", 470, 594, 18, ORANGE, 700), at(u, 1.8, .4));
});

// ── the real uterus vector (free «Baby inside woman womb», Freepik) split into parts that move: the empty uterus, the
// baby (turns: breech as drawn, 180 = head down, 90 = lying across), the placenta (top / low over the cervix / in the scar).
// Native px: 887×1100. Our own drawing sits beside it in a small card (wombCard).
var WB = "../../birth/samples/img/";
function womb(o, t) {
  o = o || {}; var g = "", br = 1 + .008 * Math.sin(t * 1.3), rot = (o.rot || 0) + 2 * Math.sin(t * .9), pt = o.plTop == null ? 1 : o.plTop;
  g += '<image href="' + WB + (pt >= 1 ? 'womb_empty.png' : 'womb_noplac.png') + '" width="887" height="1100"/>';
  if (pt > 0 && pt < 1) g += '<image href="' + WB + 'womb_plac.png" x="293" y="64" width="264" height="193" opacity="' + f(pt) + '"/>';
  function plac(x, y, r, s, k) { return k > 0 ? '<g opacity="' + f(k) + '" transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ') translate(-132 -96)"><image href="' + WB + 'womb_plac.png" width="264" height="193"/></g>' : ""; }
  g += '<g transform="translate(' + f(o.dx || 0) + ' ' + f(o.dy || 0) + ') translate(342 467) rotate(' + f(rot) + ') scale(' + f(o.bs || 1) + ') translate(-342 -467)"><image href="' + WB + 'womb_baby.png" x="70" y="131" width="613" height="647"/></g>';
  g += plac(640, 742, 165, .9, o.plLow || 0);
  if (o.scar) g += '<path d="M466 798 Q520 812 574 806" stroke="#4a0c10" stroke-width="8" fill="none" stroke-linecap="round" opacity="' + f(o.scar) + '"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { var x = 474 + i * 19, y = 803 + 3 * Math.sin(i * 1.3); return '<line x1="' + x + '" y1="' + (y - 12) + '" x2="' + (x + 3) + '" y2="' + (y + 12) + '" stroke="#4a0c10" stroke-width="3.4" opacity="' + f(o.scar) + '"/>'; }).join("");
  if (o.plScar) { var k = o.plScar, roots = "";
    for (var i = 0; i < 8; i++) { var x = 470 + i * 14; roots += '<path d="M' + x + ' 776 q' + f(5 * Math.sin(i * 2)) + ' ' + f(22 * k) + ' ' + (4 - i) + ' ' + f(40 * k) + '" stroke="#7a1030" stroke-width="3.4" fill="none" opacity="' + f(k) + '"/>'; }
    g += plac(520, 748, 182, .7, Math.min(1, k * 2)) + roots; }
  if (o.cord) { var c = o.cord, d = "M500 448 C560 520 640 600 700 690 C740 740 770 770 790 820 C800 860 800 900 " + f(790) + " " + f(940), L = 640 * c;
    g += ['#5a1418|19', '#d9707a|13', '#f2b1b5|3'].map(function (q) { q = q.split('|'); return '<path d="' + d + '" stroke="' + q[0] + '" stroke-width="' + q[1] + '" fill="none" stroke-linecap="round" stroke-dasharray="' + f(L) + ' 3000"/>'; }).join(""); }
  return '<g transform="translate(443 550) scale(1 ' + f(br) + ') translate(-443 -550)">' + g + '</g>';
}
function wombZ(z, o, t) {   // z 0 = the whole uterus, 1 = close on the lower segment and the cervix (native 700,760)
  var w = lerp(380, 900, z), sc = w / 887, cx = lerp(150 + .4284 * 700, 330, z), cy = lerp(40 + .4284 * 760, 300, z), id = "wz" + (++CLIPN);
  return '<clipPath id="' + id + '"><rect x="0" y="0" width="640" height="512"/></clipPath><g clip-path="url(#' + id + ')">' + wombAt(cx - 700 * sc, cy - 760 * sc, w, o, t) + '</g>';
}
function wombAt(x, y, w, o, t) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(w / 887) + ')', womb(o, t)); }
function wombCard(o, k, title) {   // our drawing of the whole body in a small card, bottom left
  if (k <= 0) return "";
  return G('', '<rect x="22" y="528" width="236" height="250" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + G('translate(40 540) scale(.25)', BR.pregCut(o)) + T(title || "جوه جسم الأم", 140, 770, 17, INK, 800), k);
}
// 19 · the C-section saves lives: a baby upside down (breech) or lying sideways
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + body({}) + tag("طوارئ", 470, 120, at(u, .2, .3), 26, ORANGE); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + wombAt(150, 40, 380, { rot: 0 }, t) + tag("مقلوب", 470, 600, at(u, 0, .3), 30, ORANGE) +
  T("رجليه ناحية عنق الرحم", 470, 680, 20, INK, 800) + wombCard({ pose: "breech" }, at(u, .4, .4)) + label(479, 370, 420, 470, "عنق الرحم", GREEN, at(u, .8, .4), 20); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + wombAt(150, 40, 380, { rot: lerp(0, -80, at(u, 0, 1.4)), bs: lerp(1, .74, at(u, 0, 1.4)), dx: lerp(0, 60, at(u, 0, 1.4)), dy: lerp(0, 40, at(u, 0, 1.4)) }, t) + tag("نايم بالعرض", 470, 600, at(u, .6, .3), 30, ORANGE) +
  T("مفيش راس ولا رجلين قدام الفتحة", 470, 680, 18, INK, 800) + wombCard({ pose: "transverse" }, 1); });
// 20 · or the placenta blocks the way, or the cord comes first, or your blood pressure is high
shot(20, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, .6);
  return paper() + wombZ(at(u, 0, .8), { rot: 180, bs: .82, dx: -20, dy: -30, plTop: 1 - k, plLow: k }, t) + label(269, 288, 150, 480, "المشيمة", ORANGE, at(u, .6, .3), 24) + label(391, 322, 500, 485, "عنق الرحم", GREEN, at(u, .8, .3), 20) +
    tag("قافلة الطريق", 470, 600, at(u, .7, .3), 30, ORANGE) + wombCard({ placenta: "low" }, at(u, .2, .4)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + wombZ(.8, { rot: 180, bs: .82, dx: -20, dy: -30, cord: at(u, .2, 1.8) }, t) + label(412, 400, 260, 480, "الحبل السري", ORANGE, at(u, 1.2, .4), 24) +
    tag("نازل قبل البيبي", 470, 600, at(u, 1.2, .3), 26, ORANGE) + wombCard({ cord: "down" }, 1); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 360) scale(1.4)', gauge(170, at(u, .2, 1))) + T("ضغط الأم", 320, 90, 28, INK, 800) + tag("خطر", 320, 640, at(u, 1.2, .3), 30, ORANGE); });
// 21 · natural-birth pain ends when you deliver… C-section pain starts after
shot(21, still(320, 393, 1), function (u, d, t) {
  var a = at(u, .2, 1.8), b = at(u, 2.6, 1.6);
  return paper() + G('translate(320 380) scale(1.15)', BR.painGraph(a, "nat") + (b > 0 ? BR.painGraph(b, "cs") : "")) + T("الوجع", 70, 200, 22, INK, 800) + T("الولادة", 320, 540, 22, INK, 800) +
    G("", T("طبيعي", 180, 240, 26, GREEN, 800), a) + G("", T("قيصري", 470, 300, 26, ORANGE, 800), b);
});
// 22 · four to six weeks to recover, and a risk of bleeding or a wound infection
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 430) scale(1.1)', BR.belly(at(u, 0, 1), true)) + calendar(520, 150, .9, "4–6", "أسابيع", at(u, .3, .4)) + tag("نزيف", 140, 120, at(u, 2.2, .3), 24, ORANGE) + tag("التهاب", 140, 210, at(u, 3.2, .3), 24, ORANGE);
});
// 23 · the scar in the uterus has its say in the next pregnancy: a gap between births
shot(23, still(320, 393, 1), function (u, d, t) { var p = Q(198, 503); return paper() + body({ scar: at(u, .3, .5) }) + label(p[0], p[1], 120, 720, "الندبة", ORANGE, at(u, .6, .4), 26) + calendar(520, 640, .8, "سنة+", "بين الولادتين", at(u, 3, .4)); });
// 24 · every C-section raises the chance the placenta grows into the scar
shot(24, still(320, 393, 1), function (u, d, t) { var k = at(u, .4, 1.6);
  return paper() + wombZ(.75, { rot: 180, bs: .82, dx: -20, dy: -30, scar: 1, plTop: 1 - Math.min(1, k * 2), plScar: k }, t) + label(200, 360, 120, 480, "الندبة", ORANGE, at(u, .2, .4), 24) +
    tag("المشيمة لازقة في الندبة", 400, 600, at(u, 1.6, .3), 22, ORANGE) + wombCard({ scar: 1, placenta: "scar" }, 1); });
// 25 · many think a C-section is easier and safer… no: safer only when there's a reason
shot(25, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(.9)', BR.belly(1, false)) + tag("أسهل وأأمن؟", 320, 110, at(u, .2, .3), 30, INK) + cross(320, 110, 1.4, at(u, 2.6, .5));
});
shot([25, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(.9)', BR.belly(1, false)) + tag("بس لما يبقى فيه سبب", 320, 110, at(u, 0, .3), 28, GREEN) + check(320, 230, 1.4, at(u, .6, .5), GREEN);
});
// 26 · in short: natural birth is the way God made your body for; the C-section for emergencies
shot(26, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(10 140) scale(.42)', BR.pregCut({ open: .5 })) + arrow(222, 330, 222, 420, GREEN, 7, at(u, .6, .6)) + check(160, 90, 1, at(u, 1.2, .5), GREEN) + T("الطريق الطبيعي", 160, 520, 26, GREEN, 800) +
    G('translate(480 330) scale(.55)', appear(at(u, 3.6, .6), BR.belly(1, false))) + G("", T("للطوارئ", 480, 520, 26, ORANGE, 800) + '<circle cx="480" cy="90" r="34" fill="' + ORANGE + '" opacity="' + f(.3 + .3 * Math.sin(t * 8)) + '"/>' + N("!", 480, 106, 46, "#fbf8f1"), at(u, 3.6, .4));
});
// 27 · in the end you decide with your doctor
shot(27, still(320, 393, 1), function (u, d, t) {
  var s = 1.05, y = 760 - 208 * s, br = (Math.sin(t * 1.4) + 1) / 2;
  var W = PERSON.front({ x: 200, y: y, s: s, legs: "stand", outfit: MOM, breath: br, face: { mouth: "smile", look: [.6, 0] }, head: { turn: .4 } });
  var D = PERSON.front({ x: 450, y: y, s: s * 1.04, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: 1 - br, face: { mouth: (u * 4 | 0) % 2 ? "open" : "smile", look: [-.6, 0] }, head: { turn: -.4 },
    arms: [{ to: [370, y - 120], bend: -1, hand: "open", palm: true }, null] });
  return paper() + W.svg + D.svg + tag("اسألي دكتورك", 320, 100, at(u, .4, .3), 28, BLUE);
});

// the summary card's drawing: the two ways side by side
SCENE.outro = function (svg, u, t) {
  return G('translate(20 0) scale(.34)', BR.pregCut({})) + G('translate(440 140) scale(.4)', BR.belly(1, false)) + T("طبيعي", 150, 272, 22, GREEN, 800) + T("قيصري للطوارئ", 440, 272, 22, ORANGE, 800);
};

// ── opening card and bumper ──
var WALLC = "#c8553d";
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: ten women, seven of them light up orange (a C-section). line 1: her body cut open — made for this
  var s = "";
  if (li === 0) { var l = LN[0];
    for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 290 + Math.floor(i / 5) * 230, k = ease((t - l.start - .2 - i * .08) / .3), on = i < 7 && t > l.start + 1.4 + i * .1;
      var W = PERSON.front({ x: x, y: y, s: .44, legs: "stand", outfit: { base: "womanCasual", hair: "long", fem: true, colors: on ? { shirt: ORANGE, shirtD: "#b85a2a" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, face: { mouth: on ? "neutral" : "smile", brows: on ? "worried" : "neutral" } }).svg;
      s += G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(k)) + ') translate(' + f(-x) + ' ' + f(-y) + ')', W); }
    s += G("", T("٧ من ١٠ … قيصري", 320, 690, 34, ORANGE, 800), ease((t - l.start - 2.0) / .3));
  } else {
    var k1 = ease((t - LN[1].start) / .4);
    s += G('translate(70 20) scale(.62)', appear(k1, BR.pregCut({}))) + check(500, 120, 1.1, ease((t - LN[1].start - .9) / .5), OLIVE);
  }
  return s;
};
SCENE.bumper = function (u, t) {
  return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)"><g transform="translate(90 100) scale(.36) translate(-260 -300)">' + BR.pregCut({}) + '</g></g>';
};
