/* «الولادة» — the episode's own drawings, in the «اسكتش» hand (flat fills, thin ink outline, light hatching).
   Shapes and proportions traced from real anatomy diagrams (refs/SOURCES.md: a sagittal cut of a woman at term, a front
   view of the pelvis); colours after the reference «طب إزاي؟» v17 (the baby in the womb): salmon baby, thick red-orange
   uterus wall, pale blue-grey fluid, green placenta, striped cord. Panel units: 640 × 786. */
var BR = (function () {
var INK = "#2a2016", ORANGE = "#bd552f";
var SKIN = "#efc3a4", FATC = "#ecd39a", WALL = "#c8553d", WALLD = "#a8432f", FLUID = "#cdd8d4", BABY = "#e39a83", BABYD = "#cf826b",
    PLAC = "#5f7a3a", CORDG = "#8fa86b", CORDR = "#c8553d", BONE = "#f1e8d2", BONED = "#ddd0b0", BLAD = "#e9b8a6", RECT = "#c98a72", CART = "#b9cfd6";
function f(n) { return (+n).toFixed(1); }
function P(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); }
  var L = pts[pts.length - 1]; if (close) { var a = pts[0], m2 = [(L[0] + a[0]) / 2, (L[1] + a[1]) / 2]; return d + " Q" + f(L[0]) + " " + f(L[1]) + " " + f(m2[0]) + " " + f(m2[1]) + " Z"; } return d + " L" + f(L[0]) + " " + f(L[1]); }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function limb(pts, w) { var d = 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L');   // a limb: ink outline + fill, round ends and joints
  return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BABY + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function scalePts(pts, cx, cy, k) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }

// ── the woman at term, cut down the middle, seen from her left side (belly to the left, back to the right).
// Drawn in the coordinates of the traced diagram (750 × 804); o.squeeze 0..1 tightens the uterus (a contraction),
// o.hl: "uterus" | "baby" | "pelvis" lights that part orange; o.dim dims everything else.
var UT = [[90, 60], [200, 20], [320, 40], [400, 120], [430, 240], [450, 360], [490, 440], [500, 488], [470, 505], [380, 520], [250, 515], [130, 470], [55, 360], [40, 220]];
function pregCut(o) {
  o = o || {}; var g = "", sq = o.squeeze || 0, t = now();
  var cx = 250, cy = 280, k = 1 - .035 * sq;
  // body: skin, then the fat layer inside it
  g += shape([[70, -10], [20, 120], [5, 300], [40, 450], [130, 560], [220, 620], [215, 804], [640, 804], [650, 700], [735, 620], [748, 500], [700, 400], [660, 260], [640, 120], [655, -10]], SKIN, 2.2);
  g += shape([[92, -10], [45, 120], [32, 300], [66, 440], [150, 540], [240, 600], [300, 640], [520, 650], [640, 640], [715, 560], [720, 480], [675, 390], [632, 250], [612, 120], [625, -10]], FATC, 1.4);
  // spine: lumbar vertebrae down to the sacrum (bone blocks with discs)
  var V = [[430, 30], [455, 95], [480, 160], [505, 222], [540, 280], [580, 330], [615, 385], [635, 445], [640, 505], [632, 565]];
  for (var i = 0; i < V.length; i++) { var p = V[i], w = i < 5 ? 34 : 26 - (i - 5) * 3, h = i < 5 ? 26 : 22, a = i < 5 ? 22 : 40 + (i - 5) * 12;
    g += '<g transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + a + ')"><rect x="' + f(-w) + '" y="' + f(-h) + '" width="' + f(2 * w) + '" height="' + f(2 * h) + '" rx="8" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="' + f(-w) + '" y="' + f(-h) + '" width="' + f(2 * w) + '" height="' + f(2 * h) + '" rx="8" fill="url(#hatch)" stroke="none"/></g>'; }
  // rectum behind the uterus, bladder in front below it, pubic bone at the front
  g += shape([[560, 360], [600, 420], [610, 520], [590, 600], [545, 640], [520, 600], [540, 520], [535, 430]], RECT, 1.8);
  g += shape([[270, 540], [360, 528], [450, 540], [470, 575], [440, 600], [330, 602], [262, 585]], BLAD, 1.8);
  g += shape([[255, 615], [295, 598], [335, 610], [345, 640], [310, 660], [265, 652]], BONE, 1.8);
  // the birth canal from the cervix down
  g += shape([[478, 505], [500, 512], [492, 600], [470, 690], [452, 688], [468, 600]], WALL, 1.6);
  // uterus: thick muscle wall, fluid inside
  var hl = o.hl === "uterus";
  g += shape(scalePts(UT, cx, cy, k), hl ? ORANGE : WALL, 2.2);
  g += shape(scalePts(UT.map(function (p) { return [cx + (p[0] - cx) * .87, cy + (p[1] - cy) * .87]; }), cx, cy, k), FLUID, 1.6);
  // cervix: the neck at the bottom, closed (o.open 0..1 widens its opening)
  var op = o.open || 0;
  g += shape([[470, 470], [505, 470], [512, 512], [500, 522], [474, 522], [462, 512]], o.hl === "cervix" ? ORANGE : WALLD, 1.8);
  g += line([[487, 474 - 3 * op], [487, 520]], INK, 1.6 + 6 * op);
  // placenta on the upper back wall, cord to the baby's belly (striped, swaying a little)
  g += shape(scalePts([[290, 58], [350, 82], [392, 140], [408, 210], [384, 205], [352, 150], [312, 100]], cx, cy, k), PLAC, 1.8);
  var cw = 4 * Math.sin(t * 1.3), cord = [[372, 150], [345 + cw, 175], [360, 215], [330 - cw, 240], [305, 250]];
  // the baby, head down, back towards her belly, knees and feet up by the placenta (breathes a little)
  var b = 1 + .006 * Math.sin(t * 1.8);
  var bab = shape([[235, 328], [160, 318], [105, 268], [90, 190], [120, 120], [185, 85], [245, 100], [290, 150], [310, 220], [322, 292]], o.hl === "baby" ? "#e8a68f" : BABY, 2) +   // back and bottom
    limb([[205, 150], [318, 190], [290, 92]], 50) +                                                                // leg folded up: thigh to the knee, shin up
    shape([[262, 98], [254, 66], [276, 52], [300, 70], [296, 92]], BABYD, 1.6) +                                     // foot
    '<circle cx="300" cy="400" r="92" fill="' + BABY + '" stroke="' + INK + '" stroke-width="2"/>' +                // head
    line([[318, 360], [338, 362]], INK, 2) + line([[352, 378], [362, 392], [352, 400]], INK, 1.8) +                   // closed eye, nose
    '<path d="M248 405 q-14 -2 -14 14 q0 14 14 14" fill="' + BABYD + '" stroke="' + INK + '" stroke-width="1.6"/>' +   // ear
    limb([[258, 300], [330, 322]], 30);                                                                              // arm by the face
  g += line(cord, INK, 11) + line(cord, CORDG, 8) + line(cord, CORDR, 3, ' stroke-dasharray="6 7"');
  g += '<g transform="translate(250 270) scale(' + f(b * k) + ') translate(-250 -270)">' + bab + '</g>';
  if (o.ring) g += '<path d="' + P(scalePts(UT, cx, cy, k), true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" opacity="' + f(o.ring) + '"/>';
  return g;
}

// ── the pelvis seen from the front (centre 0,0, about 560 wide). o.spread: px each half moves out; o.glow 0..1 the ligaments
function halfPelvis(s) {   // the viewer's left half; s = -1 mirrors it
  var M = function (pts) { return pts.map(function (p) { return [p[0] * s, p[1]]; }); };
  var g = shape(M([[-62, -150], [-120, -205], [-200, -222], [-262, -190], [-282, -110], [-255, -30], [-215, 30], [-190, 95], [-150, 150], [-95, 172], [-22, 170], [-16, 128], [-70, 120], [-112, 70], [-100, 20], [-70, -40], [-55, -95]]), BONE, 2.2);
  g += '<path d="' + P(M([[-250, -150], [-200, -190], [-130, -175], [-95, -120]])) + '" fill="none" stroke="' + BONED + '" stroke-width="9" stroke-linecap="round"/>';   // the iliac crest's shading
  g += shape(M([[-160, 70], [-120, 55], [-85, 80], [-80, 120], [-110, 140], [-150, 125]]), "#eee5d0", 1.8);   // obturator hole
  return g;
}
function pelvis(o) {
  o = o || {}; var sp = o.spread || 0, gl = o.glow || 0, t = now(), g = "";
  g += '<g transform="translate(' + f(-sp) + ' 0)">' + halfPelvis(1) + '</g><g transform="translate(' + f(sp) + ' 0)">' + halfPelvis(-1) + '</g>';
  // sacrum (with its holes) and the last lumbar vertebra
  g += shape([[-58, -160], [58, -160], [44, -60], [22, 10], [0, 30], [-22, 10], [-44, -60]], BONE, 2);
  g += '<path d="M-58 -160 L58 -160 L44 -60 L22 10 L0 30 L-22 10 L-44 -60 Z" fill="url(#hatch)"/>';
  [[-24, -125], [24, -125], [-18, -85], [18, -85], [-12, -45], [12, -45]].forEach(function (p) { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#d6c9a8" stroke="' + INK + '" stroke-width="1.2"/>'; });
  g += '<rect x="-46" y="-215" width="92" height="44" rx="10" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/><rect x="-46" y="-176" width="92" height="10" fill="' + CART + '" stroke="' + INK + '" stroke-width="1.4"/>';
  // ligaments: the two sacro-iliac joints and the pubic symphysis (cartilage, lit orange when they loosen)
  var lc = gl > 0 ? ORANGE : CART, pu = .5 + .5 * Math.sin(t * 5);
  [[-60 - sp * .5, -105], [60 + sp * .5, -105]].forEach(function (p) {
    g += '<rect x="' + f(p[0] - 7) + '" y="' + f(p[1] - 50) + '" width="14" height="100" rx="6" fill="' + lc + '" stroke="' + INK + '" stroke-width="1.6"/>';
    if (gl > 0) g += '<rect x="' + f(p[0] - 16) + '" y="' + f(p[1] - 60) + '" width="32" height="120" rx="14" fill="' + ORANGE + '" opacity="' + f(.22 * gl * (.6 + .4 * pu)) + '"/>';
  });
  g += '<rect x="' + f(-12 - sp) + '" y="125" width="' + f(24 + 2 * sp) + '" height="50" rx="6" fill="' + lc + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (gl > 0) g += '<rect x="' + f(-24 - sp) + '" y="112" width="' + f(48 + 2 * sp) + '" height="76" rx="14" fill="' + ORANGE + '" opacity="' + f(.22 * gl * (.6 + .4 * pu)) + '"/>';
  return g;
}

// ── a woman pictogram for the opening stat (col fills her dress)
function woman(x, y, s, col) {
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' +
    '<circle cx="0" cy="-46" r="15" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-14 -50 Q-16 -66 0 -66 Q16 -66 14 -50 Q18 -36 12 -30 L-12 -30 Q-18 -36 -14 -50 Z" fill="#3b2519" opacity=".9"/>' +
    '<circle cx="0" cy="-44" r="11" fill="' + SKIN + '"/>' +
    '<path d="M-12 -26 L12 -26 L30 34 L-30 34 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M-9 34 V58 M9 34 V58" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
}
return { pregCut: pregCut, pelvis: pelvis, woman: woman, UT: UT, shape: shape, line: line };
})();
