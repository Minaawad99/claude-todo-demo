/* «الولادة» — the episode's own drawings, in the «اسكتش» hand: flat fills, thin ink outline, diagonal hatching for shade
   (as «طب إزاي؟» v17 shades the baby), real anatomy traced in shape and proportion from a sagittal diagram of a woman at
   term and a front view of the pelvis (refs/SOURCES.md). Colours after v17: salmon baby, thick red-orange uterus wall,
   pale blue-grey fluid, green placenta, a striped twisted cord. Coordinates: the traced diagram (750 × 804). */
var BR = (function () {
var DEFS = '<defs><pattern id="brh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="brv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".34"/></radialGradient>' +
  '<radialGradient id="brs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".2"/></radialGradient>' +
  '<radialGradient id="brin" cx=".5" cy=".5" r=".62"><stop offset=".6" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".26"/></radialGradient>' +
  '</defs>';
var INK = "#2a2016", ORANGE = "#bd552f";
var SKIN = "#efc3a4", SKIND = "#dca788", FATC = "#ecd39a", FATD = "#dcbf7e", MUS = "#c9785f", WALL = "#c8553d", WALLD = "#a8432f", WALLL = "#d9705a",
    LINING = "#e7a08e", FLUID = "#cdd8d4", FLUIDL = "#dde5e2", BABY = "#e39a83", BABYD = "#cf826b", BABYL = "#eeb29d",
    PLAC = "#5f7a3a", PLACD = "#4b6230", PLACL = "#7a9550", JELLY = "#dfe6cf", ART = "#c8553d", VEIN = "#4a6f8a",
    BONE = "#f1e8d2", BONED = "#d9cba7", SPONGE = "#b9a77a", DISC = "#cfdde2", CANAL = "#c9d1d4", BLAD = "#e9b8a6", RECT = "#c98a72", RECTD = "#ad6f58";
function f(n) { return (+n).toFixed(1); }
// smooth curve through the points (Catmull-Rom → cubic Bézier), open or closed
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "brc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#brh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }   // shade band along an edge
function vol(pts, id) { return '<path d="' + CR(pts, true) + '" fill="url(#' + (id || 'brv') + ')" stroke="none"/>'; }   // volume: light top-left, shade bottom-right
function hatchFill(pts, op) { return '<path d="' + CR(pts, true) + '" fill="url(#brh)" stroke="none" opacity="' + (op || 1) + '"/>'; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function scalePts(pts, cx, cy, k) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ── the lumbar spine, sacrum and coccyx in the mid-line cut: vertebral bodies of spongy bone, white discs between them,
// the arch and spinous process behind each body, the spinal canal between
function spine() {
  var g = "", V = [[432, 20], [452, 86], [478, 150], [507, 210], [541, 266]];   // L1–L5 body centres
  // the canal (dura) behind the bodies, a soft grey band, and the spinous processes behind it
  g += '<path d="' + CR([[478, -10], [500, 60], [527, 125], [560, 185], [598, 240], [636, 300], [662, 370], [672, 430]], false) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/>';
  g += '<path d="' + CR([[478, -10], [500, 60], [527, 125], [560, 185], [598, 240], [636, 300], [662, 370], [672, 430]], false) + '" stroke="' + CANAL + '" stroke-width="26" fill="none" stroke-linecap="round"/>';
  g += line([[480, -8], [502, 60], [529, 125], [562, 185], [600, 240], [637, 300], [662, 368]], "#aab4b8", 1.4, ' stroke-dasharray="10 6"');   // nerve roots
  for (var i = 0; i < V.length; i++) {
    var p = V[i], q = V[Math.min(i + 1, V.length - 1)], r = V[Math.max(i - 1, 0)], a = Math.atan2(q[1] - r[1], q[0] - r[0]) * 180 / Math.PI - 90;
    var body = [[-34, -22], [-20, -25], [0, -24], [20, -25], [34, -22], [36, 0], [34, 22], [20, 25], [0, 24], [-20, 25], [-34, 22], [-32, 0]];
    var arch = [[34, -12], [52, -16], [62, -26], [70, -14], [100, -10], [128, -2], [134, 10], [124, 18], [96, 14], [66, 16], [56, 22], [48, 10], [34, 10]];
    var s = shape(arch, BONE, 1.6) + vol(arch) + hatchFill(arch, .6) + shape(body, BONE, 1.8);
    for (var k = 0; k < 18; k++) { var x = -26 + rnd(i * 31 + k) * 52, y = -17 + rnd(i * 17 + k * 3) * 34, rr = 2 + rnd(k + i) * 3.2;   // spongy bone
      s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rr) + '" ry="' + f(rr * .7) + '" fill="' + SPONGE + '" opacity=".75"/>'; }
    s += '<path d="M-34 -22 Q-20 -25 0 -24 Q20 -25 34 -22" fill="none" stroke="' + BONED + '" stroke-width="3" opacity=".8"/>' + vol(body) + '<path d="' + CR(body, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
    g += '<g transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + f(a) + ')">' + s + '</g>';
    if (i < V.length - 1) { var m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];   // the disc
      g += '<g transform="translate(' + f(m[0]) + ' ' + f(m[1]) + ') rotate(' + f(a) + ')">' + shape([[-35, -5], [0, -7], [35, -5], [36, 0], [35, 5], [0, 7], [-35, 5], [-36, 0]], DISC, 1.4) + vol([[-35, -5], [0, -7], [35, -5], [36, 0], [35, 5], [0, 7], [-35, 5], [-36, 0]]) + '</g>'; }
  }
  g += '<g transform="translate(564 300) rotate(' + f(-36) + ')">' + shape([[-34, -5], [0, -7], [34, -5], [35, 0], [34, 5], [0, 7], [-34, 5], [-35, 0]], DISC, 1.4) + '</g>';
  // sacrum: five fused pieces, curved forward, its front edge ridged, holes for the nerves; then the coccyx
  var sac = [[548, 318], [585, 306], [620, 330], [650, 370], [668, 420], [670, 470], [660, 520], [640, 552], [618, 548], [622, 505], [618, 460], [602, 420], [578, 382], [552, 350]];
  g += shape(sac, BONE, 2) + vol(sac) + clipTo(sac, hatchBand([[650, 330], [680, 420], [672, 530]], 34, .9));
  for (var j = 0; j < 4; j++) { var u = j / 4, a1 = [lerp(560, 628, u) - 8, lerp(345, 520, u)], a2 = [lerp(605, 668, u), lerp(322, 500, u)];
    g += line([a1, [(a1[0] + a2[0]) / 2 + 4, (a1[1] + a2[1]) / 2 + 6], a2], BONED, 2.2) + '<ellipse cx="' + f((a1[0] + a2[0]) / 2 + 6) + '" cy="' + f((a1[1] + a2[1]) / 2 + 22) + '" rx="5" ry="3.5" fill="' + SPONGE + '"/>'; }
  [[632, 562, 12], [624, 584, 10], [612, 602, 8]].forEach(function (c) { g += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + f(c[2] * .7) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.5"/>'; });
  return g;
}
function lerp(a, b, k) { return a + (b - a) * k; }

// ── the umbilical cord: a jelly tube along the path with two arteries and a vein twisting round each other
function cord(path, t) {
  var pts = [], N = 70, d = CR(path, false), g = "";
  // sample the Catmull-Rom curve
  for (var s = 0; s <= N; s++) { var u = s / N * (path.length - 1), i = Math.min(Math.floor(u), path.length - 2), k = u - i;
    var p0 = path[Math.max(i - 1, 0)], p1 = path[i], p2 = path[i + 1], p3 = path[Math.min(i + 2, path.length - 1)];
    var k2 = k * k, k3 = k2 * k, h = function (a, b, c, e) { return .5 * ((2 * b) + (-a + c) * k + (2 * a - 5 * b + 4 * c - e) * k2 + (-a + 3 * b - 3 * c + e) * k3); };
    pts.push([h(p0[0], p1[0], p2[0], p3[0]), h(p0[1], p1[1], p2[1], p3[1])]); }
  g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + JELLY + '" stroke-width="18.5" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#a9b494" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(3 4)" opacity=".5"/>';
  var strands = [[VEIN, 0, 4.4], [ART, 2.1, 3.4], [ART, 4.2, 3.4]];
  strands.forEach(function (st) {
    var seg = [], back = [];
    for (var s = 0; s < pts.length; s++) { var p = pts[s], q = pts[Math.min(s + 1, pts.length - 1)], r = pts[Math.max(s - 1, 0)], tx = q[0] - r[0], ty = q[1] - r[1], L = Math.hypot(tx, ty) || 1, nx = -ty / L, ny = tx / L;
      var ph = s * .55 + st[1] + t * .9, o = 5.2 * Math.sin(ph); seg.push([p[0] + nx * o, p[1] + ny * o, Math.cos(ph) > 0]); }
    // draw the strand in pieces: front pieces solid, back pieces faded (the twist)
    var cur = [seg[0]], fr = seg[0][2];
    for (var s = 1; s < seg.length; s++) { cur.push(seg[s]); if (seg[s][2] !== fr || s === seg.length - 1) { if (cur.length > 1) g += line(cur.map(function (v) { return [v[0], v[1]]; }), st[0], st[2], fr ? "" : ' opacity=".35"'); cur = [seg[s]]; fr = seg[s][2]; } }
  });
  g += '<path d="' + d + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(-3 -4)" opacity=".45"/>';   // the wet shine
  return g;
}

// ── the placenta on the upper back wall: lobed maternal side against the wall, smooth fetal plate with its vessels
function placenta(k, cx, cy) {
  var P = scalePts([[296, 52], [334, 62], [372, 88], [400, 126], [416, 170], [420, 214], [404, 222], [386, 196], [368, 160], [344, 124], [316, 96], [288, 80]], cx, cy, k);
  var g = shape(P, PLAC, 2) + vol(P);
  // cotyledons along the wall side (lobes)
  var lobes = scalePts([[300, 60], [338, 70], [372, 96], [398, 132], [412, 174]], cx, cy, k);
  for (var i = 0; i < lobes.length - 1; i++) { var a = lobes[i], b = lobes[i + 1], m = [(a[0] + b[0]) / 2 - 10, (a[1] + b[1]) / 2 + 12]; g += line([a, m, b], PLACD, 2); }
  g += clipTo(P, hatchBand(scalePts([[296, 70], [350, 84], [404, 140], [418, 210]], cx, cy, k), 16, .9));
  // vessels spreading over the fetal side from the cord's insertion
  var ins = scalePts([[364, 150]], cx, cy, k)[0];
  [[[330, 110]], [[300, 88]], [[392, 120]], [[404, 196]], [[345, 140], [320, 120]]].forEach(function (br, j) {
    var tip = scalePts(br, cx, cy, k), pts = [ins].concat(tip);
    g += line(pts, j % 2 ? VEIN : ART, 2.4) + line([pts[pts.length - 1], [pts[pts.length - 1][0] + 10 - j * 4, pts[pts.length - 1][1] - 8 + j * 3]], j % 2 ? VEIN : ART, 1.4);
  });
  return { svg: g, ins: ins };
}

// ── the baby at term, head down by the cervix, back to her belly, chin tucked, a fist at the mouth, knees up by the face,
// feet folded back by the bottom. Limbs are tapered outlines built from a centre line and widths (thigh, calf, forearm
// bulges), never pipes; the shade side is hatched.
function limbPts(c, w) {   // centre line c[i] with half-widths w[i] → a closed outline (left side down, right side back up)
  var L = [], R = [];
  for (var i = 0; i < c.length; i++) { var p = c[i], q = c[Math.min(i + 1, c.length - 1)], r = c[Math.max(i - 1, 0)], tx = q[0] - r[0], ty = q[1] - r[1], n = Math.hypot(tx, ty) || 1;
    L.push([p[0] - ty / n * w[i], p[1] + tx / n * w[i]]); R.push([p[0] + ty / n * w[i], p[1] - tx / n * w[i]]); }
  var e = c[c.length - 1], e2 = c[c.length - 2], ex = e[0] - e2[0], ey = e[1] - e2[1], en = Math.hypot(ex, ey) || 1;
  return L.concat([[e[0] + ex / en * w[w.length - 1] * .9, e[1] + ey / en * w[w.length - 1] * .9]], R.reverse());
}
var BABY_OUT = [[146, 90], [127, 105], [100, 134], [100, 161], [79, 168], [61, 211], [53, 247], [52, 269], [58, 293], [67, 296], [85, 330], [119, 363], [149, 379], [184, 385], [197, 392], [203, 403], [203, 426], [213, 454], [221, 466], [230, 474], [246, 484], [247, 487], [253, 488], [253, 498], [269, 502], [270, 495], [305, 495], [327, 489], [359, 469], [372, 454], [382, 436], [389, 409], [388, 383], [382, 364], [371, 347], [358, 337], [321, 324], [317, 319], [317, 304], [315, 301], [310, 299], [288, 299], [285, 253], [280, 252], [277, 249], [276, 242], [267, 235], [245, 236], [235, 233], [235, 219], [238, 214], [239, 204], [236, 190], [218, 171], [149, 132], [149, 118], [157, 109], [158, 102], [152, 96], [151, 90]];   // the baby's silhouette, traced from the real diagram
function polyD(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function baby(o) {
  var BC = o.hl === "baby" ? "#eba891" : BABY, g = "", t = now(), kick = Math.max(0, Math.sin(t * 1.4)) ** 3, kx = -6 * kick, ky = -7 * kick, fm = 2.5 * Math.sin(t * 2.1), sil = CR(BABY_OUT, true, .5), id = "bsl" + (++CID);
  g += '<clipPath id="' + id + '"><path d="' + sil + '"/></clipPath>';
  var inside = "";
  inside += '<path d="' + sil + '" fill="' + BC + '"/>';
  inside += '<circle cx="300" cy="405" r="105" fill="url(#brv)"/>' + vol(BABY_OUT, 'brs');   // the round head and the curled body
  // shade: the back, the bottom of the head, under the thigh (diagonal hatching, as v17)
  inside += hatchBand([[52, 214], [60, 290], [100, 350], [160, 384], [212, 440], [250, 492], [320, 500]], 34, 1);
  inside += hatchBand([[70, 232], [150, 236], [226, 232]], 14, .8);
  // thigh: from the hip at the bottom up along the belly to the knee
  var th = [[58, 178], [100, 160], [160, 158], [212, 168], [240, 186], [246, 210], [232, 230], [190, 236], [130, 232], [80, 228], [60, 208]];
  inside += shape(th, BC, 1.8) + vol(th) + clipTo(th, hatchBand([[70, 226], [150, 234], [236, 226]], 12, .8));
  // shin folded back over the thigh to the ankle, the foot pointing up with its toes
  inside += '<g transform="translate(' + f(kx) + ' ' + f(ky) + ')">' + line([[236, 184], [206, 166], [170, 152], [150, 148]], INK, 1.8);
  var ft = [[150, 152], [126, 156], [104, 146], [96, 124], [104, 104], [120, 94], [140, 96], [154, 110], [160, 132]];
  inside += shape(ft, BC, 1.8) + vol(ft) + line([[108, 112], [116, 106]], BABYD, 1.4) + line([[112, 122], [122, 116]], BABYD, 1.4) + line([[118, 132], [128, 126]], BABYD, 1.4) + '</g>';
  // upper arm from the shoulder by the neck up to the elbow; forearm across to the fist at the mouth
  var ua = [[214, 372], [196, 344], [176, 306], [158, 270], [150, 248], [166, 240], [184, 260], [204, 300], [224, 340], [228, 364]];
  inside += shape(ua, BC, 1.8) + vol(ua) + clipTo(ua, hatchBand([[150, 256], [180, 316], [214, 372]], 10, .8));
  var fa = [[150, 246], [178, 238], [214, 240], [250, 248], [266, 256], [262, 270], [236, 270], [200, 266], [166, 262], [150, 256]];
  inside += '<g transform="translate(' + f(fm * .4) + ' ' + f(-fm * .3) + ')">' + shape(fa, BC, 1.8) + vol(fa) + line([[156, 248], [162, 258]], BABYD, 1.4);   // elbow crease
  var fist = [[256, 248], [268, 236], [284, 236], [296, 246], [298, 262], [290, 276], [272, 280], [258, 270]];
  inside += '<g transform="translate(' + f(fm * .4) + ' ' + f(-fm) + ')">' + shape(fist, BC, 1.8) + vol(fist);
  [[272, 238], [281, 238], [290, 243]].forEach(function (k) { inside += line([[k[0], k[1]], [k[0] + 2, k[1] + 14]], INK, 1.1); });
  inside += shape([[262, 268], [254, 262], [258, 254], [266, 258]], BC, 1.2) + '</g></g>';   // thumb
  // head: skull outline (the part inside the body shows as the neck line), face up to the fist
  inside += '<path d="' + CR([[206, 372], [222, 330], [252, 306], [290, 298], [330, 312], [362, 340], [382, 380]], false) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  inside += '<path d="M300 300 Q310 288 322 292 Q330 300 324 310" fill="' + BC + '" stroke="' + INK + '" stroke-width="1.6"/>';   // nose
  inside += line([[296, 312], [306, 318]], INK, 1.6) + line([[290, 304], [300, 300]], BABYD, 1.4);   // lips
  inside += line([[316, 334], [330, 342], [344, 340]], INK, 1.8) + line([[322, 340], [320, 347]], INK, 1) + line([[330, 343], [330, 350]], INK, 1) + line([[338, 342], [340, 349]], INK, 1);   // closed eye
  inside += line([[330, 326], [346, 330], [360, 342]], BABYD, 2.6);   // brow
  inside += '<ellipse cx="306" cy="336" rx="12" ry="8" fill="#e98f7c" opacity=".5"/>';   // cheek
  inside += '<path d="M272 402 Q252 392 244 410 Q238 432 256 442 Q270 446 272 434 Q262 432 260 420 Q262 408 272 410 Z" fill="' + BABYD + '" stroke="' + INK + '" stroke-width="1.6"/>';   // ear
  inside += line([[300, 486], [322, 490]], BABYD, 1.6) + line([[262, 470], [278, 484]], BABYD, 1.6) + line([[346, 478], [364, 468]], BABYD, 1.6);   // fine hair
  inside += line([[190, 270], [200, 284]], BABYD, 1.6);   // belly fold
  g += '<g clip-path="url(#' + id + ')">' + inside + '</g><path d="' + sil + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  return g;
}

// ── the woman at term, cut down the middle, seen from her left (belly to the left, back to the right).
// o.squeeze 0..1 a contraction; o.ring 0..1 orange outline on the uterus; o.hl "uterus" | "baby" | "cervix"
var UT = [[86, 62], [190, 18], [318, 34], [404, 110], [436, 230], [458, 350], [492, 430], [506, 476], [484, 500], [384, 522], [252, 518], [128, 470], [54, 360], [36, 216]];
function pregCut(o) {
  o = o || {}; var g = DEFS, sq = o.squeeze || 0, t = now(), cx = 250, cy = 280, k = (1 - .035 * sq) * (1 + .006 * Math.sin(t * 1.3));   // the uterus rises and falls with her breath
  // skin and the fat under it, the belly muscle, the navel
  var skin = [[70, -10], [26, 110], [8, 270], [30, 420], [100, 530], [190, 600], [222, 650], [216, 804], [640, 804], [650, 700], [722, 630], [748, 520], [716, 420], [672, 300], [648, 160], [654, -10]];
  g += shape(skin, SKIN, 2.2) + vol(skin, 'brs') + clipTo(skin, hatchBand([[700, 420], [744, 520], [720, 630], [648, 704]], 40, .7) + hatchBand([[216, 690], [222, 804]], 20, .6));
  var fat = [[92, -10], [50, 110], [34, 270], [56, 414], [122, 516], [208, 584], [300, 630], [450, 650], [600, 650], [692, 600], [714, 520], [688, 430], [644, 300], [622, 160], [626, -10]];
  g += shape(fat, FATC, 1.4);
  g += '<path d="' + CR([[96, -10], [60, 110], [46, 270], [68, 410], [130, 508], [214, 572], [250, 590]], false) + '" stroke="' + INK + '" stroke-width="13" fill="none"/>' +
       '<path d="' + CR([[96, -10], [60, 110], [46, 270], [68, 410], [130, 508], [214, 572], [250, 590]], false) + '" stroke="' + MUS + '" stroke-width="10" fill="none"/>';   // rectus muscle
  g += '<path d="M10 300 q-8 8 0 18" fill="none" stroke="' + INK + '" stroke-width="2"/>';   // navel
  g += spine();
  // rectum and bowel behind the uterus (muscle folds), bladder in front below it, the pubic bone
  var rec = [[548, 352], [590, 400], [606, 470], [600, 548], [574, 610], [540, 640], [516, 620], [524, 560], [530, 480], [520, 410]];
  g += shape(rec, RECT, 1.8) + vol(rec) + clipTo(rec, line([[540, 380], [580, 430]], RECTD, 3) + line([[536, 430], [590, 480]], RECTD, 3) + line([[530, 480], [594, 530]], RECTD, 3) + line([[526, 530], [586, 580]], RECTD, 3) + hatchBand([[600, 420], [604, 560]], 18, .7));
  var bl = [[262, 548], [320, 530], [400, 532], [452, 548], [468, 576], [446, 600], [380, 608], [300, 604], [258, 590]];
  g += shape(bl, BLAD, 1.8) + vol(bl) + line([[290, 560], [360, 548], [430, 556]], "#d39a88", 2.4) + line([[300, 578], [380, 572], [440, 580]], "#d39a88", 2.4);
  g += shape([[248, 618], [290, 600], [336, 610], [350, 640], [316, 664], [262, 656]], BONE, 1.8) + hatchFill([[248, 618], [290, 600], [336, 610], [350, 640], [316, 664], [262, 656]], .7) +
       '<ellipse cx="300" cy="632" rx="20" ry="11" fill="' + "#cfdde2" + '" stroke="' + INK + '" stroke-width="1.2"/>' + vol([[248, 618], [290, 600], [336, 610], [350, 640], [316, 664], [262, 656]]);   // pubic symphysis
  // the vagina from the cervix down, folded inner lining
  var vag = [[444, 512], [520, 512], [510, 560], [494, 620], [478, 694], [456, 694], [466, 620], [470, 560]];
  g += shape(vag, WALL, 1.8) + vol(vag) + line([[488, 540], [482, 600], [468, 680]], WALLD, 2.4);
  // uterus: muscle wall (with its layered fibres), the lining, then the amniotic fluid inside the membrane
  var outer = scalePts(UT, cx, cy, k), inner = scalePts(scalePts(UT, cx, cy, .885), cx, cy, k);
  g += shape(outer, o.hl === "uterus" ? ORANGE : WALL, 2.4) + vol(outer, 'brs');
  g += clipTo(outer, [.975, .95, .925].map(function (s, i) { return '<path d="' + CR(scalePts(outer, cx, cy, s), true) + '" fill="none" stroke="' + (i % 2 ? WALLD : WALLL) + '" stroke-width="1.6" stroke-dasharray="' + (14 + i * 4) + ' ' + (8 + i * 2) + '"/>'; }).join("") +
       hatchBand(scalePts([[40, 240], [56, 370], [132, 476], [260, 524], [390, 526]], cx, cy, k), 40, .75));
  g += '<path d="' + CR(scalePts(scalePts(UT, cx, cy, .905), cx, cy, k), true) + '" fill="' + LINING + '" stroke="' + INK + '" stroke-width="1.2"/>';
  g += shape(inner, FLUID, 1.6) + clipTo(inner, '<path d="' + CR(scalePts(scalePts([[110, 90], [220, 50], [330, 70]], cx, cy, .885), cx, cy, k), false) + '" stroke="' + FLUIDL + '" stroke-width="14" fill="none" stroke-linecap="round"/>' + vol(inner, 'brin'));
  // cervix: the thick neck, its canal closed by the mucus plug (o.open widens it), the vaginal vault around it
  var op = o.open || 0, cv = [[454, 470], [486, 462], [516, 472], [528, 500], [520, 528], [500, 536], [474, 534], [452, 520], [446, 494]];
  g += shape(cv, o.hl === "cervix" ? ORANGE : WALLD, 2) + vol(cv) + clipTo(cv, hatchBand([[450, 480], [452, 528], [480, 538]], 16, .8));
  g += '<path d="M487 466 L' + f(487 - 3 - 8 * op) + ' 500 L487 534 L' + f(487 + 3 + 8 * op) + ' 500 Z" fill="#e6c9a8" stroke="' + INK + '" stroke-width="1.4"/>';
  // placenta + cord + baby (the baby and cord breathe a little; everything squeezes with the uterus)
  var pl = placenta(k, cx, cy), b = 1 + .008 * Math.sin(t * 1.8), sway = 9 * Math.sin(t * 1.1), rot = 2.2 * Math.sin(t * .8) + .8 * Math.sin(t * 1.9);
  g += pl.svg;
  var specks = "";   // little bits floating in the fluid
  for (var i = 0; i < 14; i++) { var px = 90 + rnd(i * 7) * 320 + 12 * Math.sin(t * .5 + i), py = 60 + rnd(i * 13) * 420 - ((t * 6 + i * 40) % 60) + 30 * Math.sin(t * .3 + i * 2);
    specks += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(1.6 + rnd(i) * 2) + '" fill="#fff" opacity=".55"/>'; }
  var bg = '<g transform="rotate(' + f(rot) + ' 300 430) translate(250 290) scale(' + f(b * k) + ') translate(-250 -290)">' + baby(o) + '</g>';
  var nv = [cx + (214 - cx) * k, cy + (276 - cy) * k], ra = rot * Math.PI / 180, navel = [300 + (nv[0] - 300) * Math.cos(ra) - (nv[1] - 430) * Math.sin(ra), 430 + (nv[0] - 300) * Math.sin(ra) + (nv[1] - 430) * Math.cos(ra)];
  g += clipTo(inner, specks + bg + cord([pl.ins, [350 + sway, 176], [318, 206], [330 - sway, 236], [300, 250], navel], t));
  if (o.ring) g += '<path d="' + CR(outer, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="7" opacity="' + f(o.ring) + '"/>';
  return g;
}

// ── the pelvis from the front (centre 0,0, ~600 wide): iliac wings with their crest and hollow, the sacrum with its four
// pairs of holes and the coccyx, the pubic rami round the obturator holes, the hip sockets and the tops of the thigh bones.
// o.spread: px each half moves out; o.glow 0..1 the ligaments (sacro-iliac joints, pubic symphysis) light up
function halfPelvis(s) {
  var M = function (pts) { return pts.map(function (p) { return [p[0] * s, p[1]]; }); };
  var g = "";
  // thigh bone: head in the socket, neck, greater trochanter, shaft going down and in
  var fem = M([[-212, 66], [-238, 52], [-262, 62], [-284, 84], [-300, 100], [-296, 130], [-280, 170], [-270, 240], [-262, 300], [-226, 300], [-226, 240], [-232, 170], [-232, 128], [-214, 104], [-206, 84]]);
  g += shape(fem, BONE, 2) + vol(fem) + hatchFill(M([[-300, 104], [-282, 170], [-272, 240], [-262, 300], [-250, 300], [-256, 240], [-266, 170], [-284, 108]]), .9);
  g += '<circle cx="' + f(-214 * s) + '" cy="70" r="24" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/>';
  // the hip bone: wing (ilium), socket rim, pubic and ischial rami round the obturator hole
  var ilium = M([[-56, -150], [-96, -192], [-160, -222], [-226, -222], [-272, -190], [-290, -130], [-276, -70], [-250, -20], [-236, 30], [-238, 70], [-222, 108], [-196, 150], [-168, 178], [-128, 190], [-84, 182], [-30, 172], [-16, 150], [-22, 124], [-72, 116], [-104, 98], [-112, 66], [-92, 26], [-68, -18], [-52, -70], [-48, -116]]);
  g += shape(ilium, BONE, 2.2) + vol(ilium);
  g += clipTo(ilium, hatchFill(M([[-110, -150], [-170, -196], [-236, -196], [-268, -150], [-264, -90], [-226, -60], [-170, -70], [-122, -100]]), .65));   // the hollow (iliac fossa) in shade
  g += line(M([[-262, -180], [-226, -208], [-160, -208], [-100, -180]]), BONED, 7) + line(M([[-262, -180], [-226, -208], [-160, -208], [-100, -180]]), INK, 1.2);   // crest rim
  g += line(M([[-92, -40], [-150, -10], [-200, 30], [-228, 60]]), INK, 1.6);   // pelvic brim (arcuate line)
  var obt = M([[-104, 120], [-138, 104], [-176, 112], [-196, 140], [-178, 166], [-140, 172], [-108, 160], [-96, 140]]);
  g += shape(obt, "#eee5d0", 1.8);
  g += '<circle cx="' + f(-222 * s) + '" cy="70" r="34" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4"/>';   // socket rim
  return g;
}
function pelvis(o) {
  o = o || {}; var sp = o.spread || 0, gl = o.glow || 0, t = now(), g = DEFS;
  g += '<g transform="translate(' + f(-sp) + ' 0)">' + halfPelvis(1) + '</g><g transform="translate(' + f(sp) + ' 0)">' + halfPelvis(-1) + '</g>';
  // L5 vertebra and its disc above the sacrum
  g += shape([[-50, -246], [0, -252], [50, -246], [54, -222], [50, -200], [0, -196], [-50, -200], [-54, -222]], BONE, 2) + shape([[-52, -196], [0, -192], [52, -196], [54, -186], [0, -180], [-54, -186]], "#cfdde2", 1.4);
  g += line([[-50, -226], [-82, -236]], INK, 1.4) + line([[50, -226], [82, -236]], INK, 1.4) + shape([[-82, -240], [-100, -232], [-84, -226]], BONE, 1.4) + shape([[82, -240], [100, -232], [84, -226]], BONE, 1.4);
  // sacrum (wings at the top, four pairs of holes, a middle ridge) and coccyx
  var sac = [[-60, -178], [-30, -184], [0, -182], [30, -184], [60, -178], [66, -140], [54, -90], [38, -40], [20, 0], [0, 14], [-20, 0], [-38, -40], [-54, -90], [-66, -140]];
  g += shape(sac, BONE, 2.2) + vol(sac) + hatchFill([[-60, -170], [-66, -140], [-54, -90], [-38, -40], [-20, 0], [-40, -60], [-50, -120]], .9);
  for (var i = 0; i < 4; i++) { var y = -150 + i * 40, x = 30 - i * 5; g += '<ellipse cx="' + (-x) + '" cy="' + y + '" rx="' + f(8 - i) + '" ry="' + f(6 - i * .6) + '" fill="#d6c9a8" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + f(8 - i) + '" ry="' + f(6 - i * .6) + '" fill="#d6c9a8" stroke="' + INK + '" stroke-width="1.2"/>';
    g += line([[-x + 10, y + 20], [x - 10, y + 20]], BONED, 2); }
  g += line([[0, -170], [0, 0]], BONED, 3);
  [[0, 26, 10], [0, 44, 8], [0, 58, 6]].forEach(function (c) { g += '<ellipse cx="0" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + f(c[2] * .75) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
  // ligaments: the sacro-iliac joints and the pubic symphysis (cartilage; orange and glowing when they loosen)
  var lc = gl > 0 ? ORANGE : "#cfdde2", pu = .5 + .5 * Math.sin(t * 5);
  [[-1, -60 - sp * .5], [1, 60 + sp * .5]].forEach(function (q) { var x = q[1], ss = q[0];
    var j = [[x - 4 * ss, -176], [x + 6 * ss, -150], [x + 10 * ss, -110], [x + 2 * ss, -70], [x - 10 * ss, -80], [x - 6 * ss, -120]];
    g += shape(j, lc, 1.6);
    for (var k2 = 0; k2 < 4; k2++) g += line([[x - 12 * ss, -160 + k2 * 24], [x + 14 * ss, -150 + k2 * 24]], gl > 0 ? "#8e3a22" : "#9fb3ba", 1.6);   // ligament fibres
    if (gl > 0) g += '<ellipse cx="' + f(x) + '" cy="-125" rx="26" ry="66" fill="' + ORANGE + '" opacity="' + f(.22 * gl * (.6 + .4 * pu)) + '"/>';
  });
  var sy = [[-14 - sp, 120], [14 + sp, 120], [16 + sp, 150], [14 + sp, 182], [-14 - sp, 182], [-16 - sp, 150]];
  g += shape(sy, lc, 1.6) + line([[-12 - sp, 140], [12 + sp, 140]], gl > 0 ? "#8e3a22" : "#9fb3ba", 1.4) + line([[-12 - sp, 162], [12 + sp, 162]], gl > 0 ? "#8e3a22" : "#9fb3ba", 1.4);
  if (gl > 0) g += '<ellipse cx="0" cy="151" rx="' + f(32 + sp) + '" ry="44" fill="' + ORANGE + '" opacity="' + f(.22 * gl * (.6 + .4 * pu)) + '"/>';
  return g;
}
return { pregCut: pregCut, pelvis: pelvis, UT: UT, shape: shape, line: line, CR: CR };
})();
