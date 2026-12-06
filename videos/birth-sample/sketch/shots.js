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
