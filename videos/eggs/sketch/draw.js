/* «البويضات» — the episode's own drawings in the «اسكتش» hand, on the shading defs of the birth episode (BR.DEFS: brv/brs/brin
   gradients, the brh hatch, the brsol «solid» edge filter; load ../../birth/sketch/draw.js first).
   Real shapes (refs/SOURCES.md): the uterus, tubes and ovaries traced point by point off a labelled front-view diagram
   (img/scientific-medical-illustration-female-repoductive-system…, read on a grid); the ovary cut after the classic
   ovarian-cycle section (cortex with primordial follicles under the surface, growing follicles, the Graafian follicle with its
   antrum and cumulus, corpus luteum and albicans, vessels from the hilum); the egg after the ovum diagrams (corona radiata,
   zona pellucida, cytoplasm, nucleus, polar body); the sperm (acrosome, head, midpiece, tail). */
var EG = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a";
var WALL = "#c8553d", WALLD = "#a8432f", WALLL = "#d9705a", MYO = "#e9a493", MYOD = "#d98c7a", ENDO = "#b9433a",
    OVC = "#efd9cc", OVD = "#e2c2b1", STROMA = "#e9c9b6", MED = "#f1ddcf", FOLL = "#f6e7c4", GRAN = "#e8c27a", THECA = "#d79a7f",
    ANTR = "#cfdbe0", ANTRL = "#e3ebee", CL = "#e8b84a", CLD = "#c99a2e", CALB = "#f3efe6", OOC = "#f8e9dc", OOCD = "#ead2bf",
    ZONA = "#c9dbe3", ZONAD = "#9fb9c6", CORO = "#e99a86", COROD = "#cf7d6a", NUC = "#d77a8a", NUCD = "#b65a6c", ART = "#c8553d", VEIN = "#4a6f8a",
    SPH = "#e9d6b8", SPA = "#cfe0ea", MID = "#d9b27a";
function f(n) { return (+n).toFixed(1); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function lerp(a, b, k) { return a + (b - a) * k; }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
var CID = 0;
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'brv') + ')" stroke="none"/>' + (id === 'brin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#brsol)"/>'); }
function solid(pts, fill, sw, kind) { return shape(pts, fill, sw) + vol(pts, kind); }
function clipTo(pts, inner) { var id = "egc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#brh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function circ(cx, cy, r, fill, sw, ex) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '"' + (ex || "") + '/>'; }
function cvol(cx, cy, r, kind) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="url(#' + (kind || 'brv') + ')"/>' + (r > 10 ? '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#000" filter="url(#brsol)"/>' : ''); }
function blob(cx, cy, rx, ry, n, wob, seed, rot) { var p = [], a0 = (rot || 0) * Math.PI / 180; for (var i = 0; i < n; i++) { var a = i / n * 6.2832, w = 1 + (wob || 0) * (rnd(i * 3.1 + (seed || 0)) - .5), x = Math.cos(a) * rx * w, y = Math.sin(a) * ry * w; p.push([cx + x * Math.cos(a0) - y * Math.sin(a0), cy + x * Math.sin(a0) + y * Math.cos(a0)]); } return p; }
function mirror(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }); }
function T(text, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" paint-order="stroke" stroke="#eee5d0" stroke-width="5" stroke-linejoin="round" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + text + '</text>'; }

// ───────────────────────── the uterus, tubes and ovaries from the front (traced off the front-view diagram, read on its grid;
// origin = the middle of the top of the uterus, ~800 wide). o.ovary 0..1 orange on the ovaries; o.glow one egg in the right ovary
var UT_R = [[0, -4], [52, -6], [96, -10], [122, -2], [126, 30], [122, 80], [120, 130], [110, 186], [90, 236], [76, 284], [72, 330], [80, 360], [72, 392], [62, 430], [58, 490], [54, 540]];   // right half, mirrored
var CAV_R = [[0, 34], [52, 26], [100, 16], [84, 70], [52, 130], [24, 186], [12, 214]];
var TUBE_R = [[118, 8], [146, -26], [168, -62], [204, -82], [252, -96], [302, -104], [342, -92], [372, -62], [388, -16], [386, 40], [376, 92], [362, 118]];
var OVR = [266, 112];
function uterusFront(o) {
  o = o || {}; var g = "", t = now(), br = 1 + .006 * Math.sin(t * 1.3);
  // tubes: a thick muscular tube, the inner lumen line, the funnel's fimbriae fingers reaching to the ovary
  [1, -1].forEach(function (sx) {
    var tp = TUBE_R.map(function (p) { return [p[0] * sx, p[1]]; });
    g += '<path d="' + CR(tp, false) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="' + CR(tp, false) + '" stroke="' + WALL + '" stroke-width="26" fill="none" stroke-linecap="round"/>' +
         '<path d="' + CR(tp, false) + '" stroke="' + WALLD + '" stroke-width="8" fill="none" stroke-linecap="round" transform="translate(2 3)" opacity=".7"/>' +
         '<path d="' + CR(tp.slice(0, 9), false) + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(-3 -5)" opacity=".4"/>';
    for (var j = 0; j < 6; j++) { var a = (40 + j * 22) * Math.PI / 180, b = [362 * sx, 118], sw = 2 * Math.sin(t * 1.6 + j);   // fimbriae
      var e = [b[0] + sx * (-Math.cos(a) * 34 + sw), b[1] + Math.sin(a) * 30]; g += line([b, [lerp(b[0], e[0], .5) + sx * 4, lerp(b[1], e[1], .5)], e], INK, 8) + line([b, [lerp(b[0], e[0], .5) + sx * 4, lerp(b[1], e[1], .5)], e], WALLL, 5); }
    // the ovarian ligament and the ovary (lumpy, pale, with follicles bulging through its surface)
    var oc = [OVR[0] * sx, OVR[1]];
    g += line([[118 * sx, 70], [lerp(118, OVR[0], .5) * sx, 96], [(OVR[0] - 50) * sx, OVR[1] - 6]], INK, 14) + line([[118 * sx, 70], [lerp(118, OVR[0], .5) * sx, 96], [(OVR[0] - 50) * sx, OVR[1] - 6]], "#efe4d8", 10);
    var ov = blob(oc[0], oc[1], 66, 46, 22, .16, sx > 0 ? 3 : 9, sx * -12);
    g += solid(ov, OVC, 2.2) + clipTo(ov, hatchBand([[oc[0] - 60, oc[1] + 40], [oc[0], oc[1] + 52], [oc[0] + 60, oc[1] + 30]], 22, .7));
    for (var k = 0; k < 7; k++) { var px = oc[0] + (rnd(k * 7 + sx) - .5) * 90, py = oc[1] + (rnd(k * 11 + sx * 3) - .5) * 56, r = 6 + rnd(k + sx * 5) * 9;
      g += circ(px, py, r, "#f7ebe2", 1.1) + '<circle cx="' + f(px + r * .25) + '" cy="' + f(py + r * .3) + '" r="' + f(r * .75) + '" fill="' + OVD + '" opacity=".6"/>' + cvol(px, py, r); }
    if (o.ovary) g += '<path d="' + CR(ov, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" opacity="' + f(o.ovary) + '"/>';
  });
  // the uterus: muscle body, the shiny pink outer layer, the dark lining of the cavity, the cervix canal with its folds
  var body = UT_R.concat(mirror(UT_R).reverse().slice(1, -1)).map(function (p) { return [p[0] * br, p[1]]; });
  var right = UT_R, left = mirror(UT_R).reverse(); body = right.concat(left.slice(1, left.length - 1));
  body = [[0, -4]].concat(UT_R.slice(1)).concat(mirror(UT_R.slice(1)).reverse());
  g += solid(body, MYO, 2.4, 'brs') + clipTo(body, hatchBand([[110, 40], [116, 190], [80, 300], [64, 430], [52, 540]], 30, .8) +
       [.9, .8].map(function (s) { return '<path d="' + CR(body.map(function (p) { return [p[0] * s, p[1] * (s * .1 + .9) + 10]; }), true) + '" fill="none" stroke="' + MYOD + '" stroke-width="2" stroke-dasharray="16 9"/>'; }).join(""));
  var cav = CAV_R.concat(mirror(CAV_R).reverse().slice(1));
  g += shape(cav.map(function (p) { return [p[0] * 1.12, p[1] - 6]; }), "#e98a80", 1.2) + solid(cav, ENDO, 1.8, 'brin');
  var canal = [[10, 214], [14, 240], [6, 262], [14, 284], [6, 306], [14, 330], [8, 354], [-8, 354], [-14, 330], [-6, 306], [-14, 284], [-6, 262], [-14, 240], [-10, 214]];
  g += shape(canal, ENDO, 1.6);
  // the cervix bulging into the top of the vagina; the vagina with its folds (rugae)
  g += shape([[-70, 346], [-30, 340], [-12, 356], [-30, 378], [-70, 384]], WALLD, 1.6) + shape([[70, 346], [30, 340], [12, 356], [30, 378], [70, 384]], WALLD, 1.6);
  var vag = [[-22, 362], [22, 362], [30, 420], [34, 480], [36, 540], [-36, 540], [-34, 480], [-30, 420]];
  g += solid(vag, WALL, 1.6);
  for (var r = 0; r < 9; r++) { var y = 380 + r * 17; g += line([[-26 - r * .9, y], [0, y + 5], [26 + r * .9, y]], WALLD, 2.4); }
  if (o.glow) { var e = [OVR[0] + 22, OVR[1] - 10], gl = o.glow * (.8 + .2 * Math.sin(t * 3)); g += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(22 * gl) + '" fill="' + ORANGE + '" opacity=".28"/>' + circ(e[0], e[1], 8, "#fff4e2", 1.6) + circ(e[0], e[1], 3, ORANGE, 0); }
  return g;
}
uterusFront.ovaryAt = function (sx) { return [OVR[0] * (sx || 1), OVR[1]]; };

// ───────────────────────── the ovary cut open (origin at its centre, ~560 × 360). The classic ovarian-cycle section:
// surface epithelium and tunica albuginea, cortex packed with primordial follicles, medulla with the vessels coming in at the hilum.
// o.dens 0..1 how many primordial follicles are left (7 million → 300 000 → almost none);
// o.wake 0..1 the month's cohort grows (orange rings); o.win 0..1 one wins and the rest shrink and die (atresia);
// o.burst 0..1 ovulation: the big follicle bursts at the surface and the egg leaves; o.hl "cortex" | "graaf"; o.age 0..1 old
var OV_OUT = blob(0, 0, 280, 176, 40, .05, 17);
OV_OUT = OV_OUT.map(function (p, i) { var a = i / 40 * 6.2832; return [p[0] * (1 + .04 * Math.sin(a * 5)), p[1] * (1 - .12 * Math.max(0, Math.sin(a)) * Math.max(0, Math.cos(a - .4)))]; });
function inOv(x, y, s) { return (x * x) / (280 * 280 * s * s) + (y * y) / (176 * 176 * s * s) < 1; }
var PRIM = (function () { var p = []; for (var i = 0; p.length < 220 && i < 4000; i++) { var a = rnd(i * 1.7) * 6.2832, r = .62 + rnd(i * 2.3 + 1) * .3, x = Math.cos(a) * 280 * r, y = Math.sin(a) * 176 * r;
  if (y > 100 && Math.abs(x) < 90) continue;   // not in the hilum
  if (Math.hypot(x - 150, y + 70) < 80 || Math.hypot(x + 150, y - 70) < 60) continue;   // not under the big follicle and the corpus luteum
  var ok = true; for (var j = 0; j < p.length; j++) if (Math.hypot(p[j][0] - x, p[j][1] - y) < 13) { ok = false; break; } if (ok) p.push([x, y, rnd(i)]); } return p; })();
var COH = [[-60, -110], [30, -128], [-150, -20], [100, 40], [-40, 96], [190, 50], [-210, 60], [40, -40], [-110, -90]];   // the month's cohort
function primordial(x, y, s, col) { return circ(x, y, 6 * s, col || "#f0d9a8", .9) + circ(x, y, 3.6 * s, OOC, .9) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1.4 * s) + '" fill="' + NUCD + '"/>'; }
function follicle(x, y, r, o) {   // a growing follicle of radius r: theca, granulosa (with cells), the antrum when r > 22, the egg in its cumulus
  o = o || {}; var g = "", ant = r > 22, t = now(), seed = Math.round(x * 3 + y);
  var th = blob(x, y, r * 1.14, r * 1.1, 20, .08, seed);
  g += solid(th, o.dead ? "#d8c6b6" : THECA, 1.4);
  var gr = blob(x, y, r, r * .96, 20, .06, seed + 2);
  g += shape(gr, o.dead ? "#e2d6c4" : GRAN, 1.2);
  var nc = Math.round(r * 1.2); for (var i = 0; i < nc; i++) { var a = i / nc * 6.2832 + seed, rr = r * (ant ? .9 : .5 + rnd(i + seed) * .45); g += '<circle cx="' + f(x + Math.cos(a) * rr) + '" cy="' + f(y + Math.sin(a) * rr) + '" r="' + f(Math.max(1, r * .045)) + '" fill="#b88a3e" opacity=".7"/>'; }
  var ex = x, ey = y, er = Math.max(4, Math.min(r * .42, 15));
  if (ant) {   // the fluid-filled antrum, the cumulus hill holding the egg
    var aa = blob(x + r * .08, y - r * .06, r * .74, r * .7, 18, .1, seed + 5);
    g += shape(aa, ANTR, 1.2) + vol(aa, 'brin') + '<path d="' + CR(aa.slice(10, 16), false) + '" stroke="' + ANTRL + '" stroke-width="5" fill="none" opacity=".8"/>';
    ex = x - r * .52; ey = y + r * .34;
    g += solid(blob(ex, ey, er * 1.9, er * 1.7, 14, .12, seed + 7), GRAN, 1.1);
  }
  if (!o.noEgg) g += circ(ex, ey, er + 2.2, ZONA, 1) + circ(ex, ey, er, o.dead ? "#e5dbd0" : OOC, 1) + '<circle cx="' + f(ex + er * .15) + '" cy="' + f(ey - er * .1) + '" r="' + f(er * .38) + '" fill="' + NUC + '" stroke="' + INK + '" stroke-width=".8"/>';
  if (o.ring) g += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.25 + 3 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3.5" opacity="' + f(o.ring) + '"/>';
  if (o.dead) g += '<path d="M' + f(x - r * .6) + ' ' + f(y - r * .6) + ' L' + f(x + r * .6) + ' ' + f(y + r * .6) + ' M' + f(x + r * .6) + ' ' + f(y - r * .6) + ' L' + f(x - r * .6) + ' ' + f(y + r * .6) + '" stroke="' + INK + '" stroke-width="2" opacity="' + f(o.dead * .55) + '"/>';
  return g;
}
function ovaryCut(o) {
  o = o || {}; var g = "", t = now(), dens = o.dens == null ? 1 : o.dens, wake = o.wake || 0, win = o.win || 0, burst = o.burst || 0, age = o.age || 0;
  var br = 1 + .006 * Math.sin(t * 1.2);
  var out = OV_OUT.map(function (p) { return [p[0] * br, p[1] * br]; });
  // the surface epithelium (a thin darker skin) over the tunica albuginea, then the cortex stroma and the paler medulla
  g += solid(out, age > .5 ? "#e3cbbd" : OVC, 2.6, 'brs');
  g += clipTo(out, '<path d="' + CR(out.map(function (p) { return [p[0] * .965, p[1] * .955]; }), true) + '" fill="' + STROMA + '" stroke="' + OVD + '" stroke-width="2"/>' +
    (function () { var s = ""; for (var i = 0; i < 90; i++) { var a = rnd(i * 5.1) * 6.2832, r = .45 + rnd(i * 3.7) * .45, x = Math.cos(a) * 280 * r, y = Math.sin(a) * 176 * r, l = 10 + rnd(i) * 14, b = a + 1.4; s += line([[x - Math.cos(b) * l, y - Math.sin(b) * l], [x + Math.cos(b) * l * .3, y + Math.sin(b) * l * .3 + 2], [x + Math.cos(b) * l, y + Math.sin(b) * l]], "#d8ad97", 1.2, ' opacity=".7"'); } return s; })() +   // stroma fibres
    '<path d="' + CR(blob(0, 30, 150, 80, 16, .2, 4), true) + '" fill="' + MED + '" stroke="' + OVD + '" stroke-width="1.4" stroke-dasharray="6 5"/>' +
    hatchBand([[260, 40], [200, 140], [60, 176], [-120, 168], [-250, 90]], 40, .75));
  // vessels in from the hilum (bottom): arteries coiled, veins beside them, branching into the medulla
  var V = [[[-20, 200], [-14, 150], [-40, 100], [-90, 70], [-150, 40]], [[0, 200], [6, 140], [50, 90], [110, 60], [170, 30]], [[-10, 200], [-6, 130], [0, 60], [-20, 10]]];
  g += clipTo(out.map(function (p) { return [p[0], p[1] + 30]; }), V.map(function (v, i) { return line(v, ART, 4.4) + line(v.map(function (p) { return [p[0] + 7, p[1] + 3]; }), VEIN, 4) + line([v[2], [v[2][0] + 30, v[2][1] - 30]], ART, 2.2) + line([v[3], [v[3][0] - 10, v[3][1] - 34]], ART, 2); }).join(""));
  // primordial follicles: dense under the surface; their number falls with o.dens (shown ones fade out from the inside)
  var nShow = Math.round(PRIM.length * Math.pow(dens, .8)), prim = "";
  for (var i = 0; i < PRIM.length; i++) { var p = PRIM[i]; if (p[2] * 1.0001 > dens && i >= nShow) continue; if (i >= nShow) continue;
    var w = .03 * Math.sin(t * 1.5 + i); prim += primordial(p[0], p[1] + 1.5 * w * 10, 1 + (age > .5 ? -.1 : 0), age > .5 ? "#dcc39a" : null); }
  g += clipTo(out, prim);
  // a corpus albicans (white scar) and a corpus luteum (yellow, folded) from earlier months
  var ca = blob(-150, 70, 30, 24, 14, .3, 21); g += solid(ca, CALB, 1.4) + line([[-168, 66], [-150, 76], [-132, 64]], "#cfc6b4", 2) + line([[-160, 82], [-140, 86]], "#cfc6b4", 2);
  var clu = blob(-60, 110, 46, 38, 18, .18, 31); g += solid(clu, CL, 1.8) + clipTo(clu, [0, 1, 2, 3].map(function (j) { return '<path d="' + CR(blob(-60, 110, 40 - j * 9, 32 - j * 7, 14, .3, 40 + j), true) + '" fill="none" stroke="' + CLD + '" stroke-width="2.4"/>'; }).join("") + '<circle cx="-60" cy="110" r="10" fill="#c45a3c" opacity=".55"/>');
  // a few growing follicles (primary, secondary, an antral one)
  g += follicle(80, -60, 9) + follicle(-200, -40, 11) + follicle(130, 110, 17) + follicle(-120, -110, 15) + follicle(200, -10, 24);
  // the month's cohort: ~1000 wake (here 9 stand for them), grow together; one wins, the rest shrink and die
  if (wake > 0) COH.forEach(function (c, j) {
    var winner = j === 1, r = (winner ? lerp(10, 18, wake) : lerp(8, 16, wake)) * (winner ? 1 : 1 - .55 * win), dead = winner ? 0 : win;
    if (!winner || win < .02) g += follicle(c[0], c[1], r, { ring: winner ? 0 : wake * (1 - win) * .9, dead: dead });
  });
  // the big (Graafian) follicle near the top-right surface: the winner grows into it; o.burst: it breaks and the egg leaves
  var gR = wake > 0 ? lerp(18, 70, win) : (o.graaf == null ? 70 : o.graaf), gx = wake > 0 ? lerp(COH[1][0], 150, win) : 150, gy = wake > 0 ? lerp(COH[1][1], -84, win) : -84;
  if (gR > 0 && burst < 1) g += follicle(gx, gy, gR * (1 - .2 * burst), { ring: wake > 0 ? 1 : (o.hl === "graaf" ? 1 : 0), noEgg: burst > .3 });
  if (burst > 0) {   // the egg, in its cloud of cumulus cells, floats out through the torn surface
    var u = cl(burst), ex = lerp(150 - 36, 330, u), ey = lerp(-84 + 24, -250, u);
    g += '<path d="M' + f(150 + 30) + ' ' + f(-84 - 62) + ' l18 -16 l6 22 l16 -12" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - u * .5) + '"/>';
    g += egg(ex, ey, .3, { glow: .8 });
  }
  if (o.hl === "cortex") g += '<path d="' + CR(out.map(function (p) { return [p[0] * .8, p[1] * .78]; }), true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 8" opacity=".9"/>';
  if (age > 0) g += '<path d="' + CR(out, true) + '" fill="#8a7a6a" opacity="' + f(.18 * age) + '"/>';
  return g;
}
ovaryCut.cohort = COH; ovaryCut.graaf = [150, -84];

// ───────────────────────── the egg (oocyte) close up, at (cx, cy) scale s (r ≈ 160·s for the whole with its corona):
// corona radiata cells, zona pellucida with its radial texture, the space under it, the cytoplasm with granules, the
// nucleus (germinal vesicle) with its nucleolus, the first polar body. o.chrom 0..1: the chromosomes paused mid-division
// (pairs lined up on a spindle) with a «pause»; o.age 0..1 older egg; o.glow an orange halo; o.corona false to hide the cells
function egg(cx, cy, s, o) {
  o = o || {}; var g = "", t = now(), age = o.age || 0, br = 1 + .01 * Math.sin(t * 1.4 + cx * .01);
  var inner = '';
  if (o.glow) inner += '<circle cx="0" cy="0" r="' + f(185 * (1 + .05 * Math.sin(t * 3))) + '" fill="' + ORANGE + '" opacity="' + f(.16 * o.glow) + '"/>';
  if (o.corona !== false) {   // two rings of loose corona cells, each with its nucleus, drifting a little
    for (var ring = 1; ring >= 0; ring--) { var n = ring ? 30 : 24, R = ring ? 150 : 128;
      for (var i = 0; i < n; i++) { var a = i / n * 6.2832 + ring * .1 + .02 * Math.sin(t * .8 + i), rr = R + 6 * (rnd(i * 7 + ring) - .5) + 1.5 * Math.sin(t * 1.3 + i),
        x = Math.cos(a) * rr, y = Math.sin(a) * rr, cr = (ring ? 15 : 14) * (.85 + rnd(i + ring * 3) * .3);
        var cp = blob(x, y, cr, cr * .82, 9, .2, i * 3 + ring, a * 57.3);
        inner += solid(cp, age > .5 ? "#d9a596" : CORO, 1.3) + '<circle cx="' + f(x + cr * .1) + '" cy="' + f(y + cr * .05) + '" r="' + f(cr * .34) + '" fill="' + COROD + '" stroke="' + INK + '" stroke-width=".7"/>'; } }
  }
  // zona pellucida: a thick clear coat with fine radial lines
  inner += circ(0, 0, 112, ZONA, 2.2) + '<circle r="112" fill="url(#brv)"/>';
  for (var j = 0; j < 72; j++) { var a2 = j / 72 * 6.2832; inner += line([[Math.cos(a2) * 98, Math.sin(a2) * 98], [Math.cos(a2) * 110, Math.sin(a2) * 110]], ZONAD, 1, ' opacity=".7"'); }
  inner += circ(0, 0, 97, "#e7eef0", 1.2);   // the space under the zona
  // the egg cell itself: cytoplasm with yolk granules, the polar body squeezed in the space
  inner += circ(0, 0, 90 * br, age > .5 ? "#eedfcf" : OOC, 2) + cvol(0, 0, 90 * br);
  for (var k = 0; k < 70; k++) { var a3 = rnd(k * 1.3) * 6.2832, r3 = Math.sqrt(rnd(k * 2.9)) * 80, gx = Math.cos(a3) * r3, gy = Math.sin(a3) * r3;
    if (Math.hypot(gx - 18, gy + 6) < 38) continue; inner += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(1.3 + rnd(k) * 2.4) + '" fill="' + (age > .5 ? "#c9ab8e" : OOCD) + '" opacity=".9"/>'; }
  inner += circ(70, 66, 12, "#f1dccb", 1.4) + cvol(70, 66, 12);
  // the nucleus (germinal vesicle) with its nucleolus, or the paused chromosomes on their spindle
  if (o.chrom) {
    var k2 = cl(o.chrom);
    inner += '<g opacity="' + f(k2) + '">' + [-1, 1].map(function (sd) { return [-30, -15, 0, 15, 30].map(function (yy) { return line([[18 + sd * 44, -6 + yy * .3], [18, yy]], "#9aa7ae", 1.1); }).join(""); }).join("");
    [-30, -15, 0, 15, 30].forEach(function (yy, m) { var x0 = 18, c1 = m % 2 ? NUC : "#7f8ab8"; inner += '<g transform="translate(' + f(x0) + ' ' + f(yy) + ') rotate(' + (8 * Math.sin(m * 2)) + ')">' +
      '<path d="M-7 -8 Q-3 0 -7 8 M-2 -8 Q-5 0 -2 8" stroke="' + INK + '" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M-7 -8 Q-3 0 -7 8 M-2 -8 Q-5 0 -2 8" stroke="' + c1 + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M7 -8 Q3 0 7 8 M2 -8 Q5 0 2 8" stroke="' + INK + '" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M7 -8 Q3 0 7 8 M2 -8 Q5 0 2 8" stroke="' + c1 + '" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>'; });
    inner += '</g>';
    if (o.pause) { var pk = o.pause; inner += '<g opacity="' + f(pk) + '" transform="translate(18 -62)"><circle r="17" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.8"/><rect x="-7" y="-8" width="4.5" height="16" fill="#fff"/><rect x="2.5" y="-8" width="4.5" height="16" fill="#fff"/></g>'; }
  } else {
    inner += circ(18, -6, 30, "#f3cdd3", 1.6) + cvol(18, -6, 30) + '<circle cx="24" cy="-2" r="11" fill="' + NUC + '" stroke="' + INK + '" stroke-width="1.2"/>' + line([[4, -14], [14, -20], [26, -16]], NUCD, 1.2, ' opacity=".6"') + line([[6, 6], [18, 12]], NUCD, 1.2, ' opacity=".6"');
  }
  if (age > 0) inner += '<circle r="112" fill="#6b5a48" opacity="' + f(.16 * age) + '"/>';
  return '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ')">' + inner + '</g>';
}

// ───────────────────────── a sperm cell at (x, y), heading ang (deg), scale s: the oval head with its acrosome cap and nucleus,
// the neck, the midpiece wrapped in its mitochondrial spiral, the long whipping tail
function sperm(x, y, ang, s, ph) {
  var t = now(), p = (ph || 0) + t * 9, g = "";
  var tail = []; for (var i = 0; i <= 16; i++) { var u = i / 16, xx = -26 - u * 150, yy = Math.sin(p - u * 7) * (2 + u * 16); tail.push([xx, yy]); }
  g += line(tail, INK, 4.6) + line(tail, "#efe6d6", 2.4);
  g += '<rect x="-28" y="-4.5" width="20" height="9" rx="4" fill="' + MID + '" stroke="' + INK + '" stroke-width="1.4"/>';
  for (var k = 0; k < 5; k++) g += line([[-26 + k * 4, -4], [-24 + k * 4, 4]], "#a07a44", 1.2);
  var hd = [[-8, 0], [-4, -9], [8, -12], [22, -10], [30, -4], [32, 0], [30, 4], [22, 10], [8, 12], [-4, 9]];
  g += solid(hd, SPH, 1.6) + '<path d="M16 -11 Q30 -8 32 0 Q30 8 16 11 Q22 0 16 -11 Z" fill="' + SPA + '" stroke="' + INK + '" stroke-width="1"/>' + '<ellipse cx="8" cy="0" rx="9" ry="6.5" fill="#cbb08c" opacity=".7"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')">' + g + '</g>';
}
function spermSwarm(cx, cy, w, h, n, k, seed) {   // n sperm swimming right across a band (k 0..1 how many shown)
  var t = now(), g = ""; for (var i = 0; i < n * cl(k); i++) { var r1 = rnd(i * 3 + (seed || 0)), r2 = rnd(i * 7 + 1), x = cx - w / 2 + ((r1 * w + t * (40 + r2 * 40)) % w), y = cy - h / 2 + r2 * h + 6 * Math.sin(t * 2 + i);
    g += sperm(x, y, -6 + 14 * (r1 - .5), .9 + .4 * r2, i); } return g;
}

// ───────────────────────── eggs left over a life: a flat chart (kept flat on purpose: data-flat). k 0..1 draws the curve.
// x: age from conception to 55; y: millions. Real milestones: ~7 M at 20 weeks of pregnancy, 1–2 M at birth, ~300 000 at
// the first period, ~25 000 at 37, ~1 000 at menopause (~51).
var PTS = [[-.75, 0], [-.55, 3.4], [-.35, 7], [-.2, 4.2], [0, 1.6], [5, .7], [12.5, .32], [25, .12], [37, .028], [45, .008], [51, .001]];
function eggChart(k, o) {
  o = o || {}; var W = 520, H = 360, X = function (a) { return -W / 2 + (a + 1) / 56 * W; }, Y = function (m) { return H / 2 - m / 7.6 * H; }, g = '<g data-flat="1">';
  g += '<rect x="' + f(-W / 2 - 30) + '" y="' + f(-H / 2 - 40) + '" width="' + f(W + 60) + '" height="' + f(H + 110) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
  for (var m = 1; m <= 7; m++) g += line([[-W / 2, Y(m)], [W / 2, Y(m)]], "#d8ccb3", 1);
  g += line([[-W / 2, H / 2], [W / 2, H / 2]], INK, 2.4) + line([[-W / 2, H / 2], [-W / 2, -H / 2 - 10]], INK, 2.4);
  [[0, "الولادة"], [12.5, "أول دورة"], [35, "35"], [51, "51"]].forEach(function (a) { g += line([[X(a[0]), H / 2], [X(a[0]), H / 2 + 8]], INK, 2) + T(a[1], X(a[0]), H / 2 + 32, 17, INK, 700); });
  // dense sampling along the milestones
  var cur = []; for (var i = 0; i < PTS.length - 1; i++) for (var j = 0; j < 10; j++) { var u = j / 10, a = PTS[i], b = PTS[i + 1]; cur.push([X(lerp(a[0], b[0], u)), Y(i < 2 ? lerp(a[1], b[1], u) : a[1] * Math.pow(Math.max(b[1], 1e-4) / a[1], u))]); }
  cur.push([X(51), Y(.001)]);
  var n = Math.max(2, Math.round(cur.length * cl(k)));
  var sh = cur.slice(0, n); g += '<path d="' + CR(sh.concat([[sh[sh.length - 1][0], H / 2], [sh[0][0], H / 2]]).map(function (p) { return p; }), false).replace(/$/, "") + '" fill="none"/>';
  g += '<path d="M' + sh.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' L' + f(sh[sh.length - 1][0]) + ' ' + f(H / 2) + ' L' + f(sh[0][0]) + ' ' + f(H / 2) + ' Z" fill="' + ORANGE + '" opacity=".14"/>';
  g += '<path d="M' + sh.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" fill="none" stroke="' + ORANGE + '" stroke-width="4.5" stroke-linejoin="round"/>';
  (o.marks || []).forEach(function (mk) { var p = [X(mk[0]), Y(mk[1])]; if (cl(mk[3]) <= 0) return; g += '<g opacity="' + f(cl(mk[3])) + '"><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(mk[2], p[0] + (mk[4] || 0), p[1] + (mk[5] || -16), 20, INK, 800) + '</g>'; });
  g += T("عدد البويضات", -W / 2 + 70, -H / 2 - 14, 18, OLIVE, 800) + T("السن", W / 2 - 20, H / 2 + 58, 17, OLIVE, 800);
  return g + '</g>';
}
eggChart.XY = function (a, m) { return [-260 + (a + 1) / 56 * 520, 180 - m / 7.6 * 360]; };

// ───────────────────────── a piggy bank from the side (filled once, then only withdrawals): body, snout with nostrils, ear, legs,
// the coin slot on the back, the cork plug under the belly. o.coins 0..1 coins falling out of the plug; o.fill 0..1 how full (cut-away)
function piggy(o) {
  o = o || {}; var g = "", t = now(), PINK = "#e8a7a0", PINKD = "#cf8a83";
  var body = [[-150, 10], [-140, -50], [-100, -96], [-30, -116], [50, -110], [112, -80], [150, -40], [168, 0], [160, 50], [120, 90], [40, 110], [-50, 108], [-120, 80], [-148, 46]];
  [[-90, 90], [-40, 100], [60, 100], [110, 84]].forEach(function (L, i) { var lg = [[L[0] - 16, L[1] - 20], [L[0] + 16, L[1] - 20], [L[0] + 14, L[1] + 36], [L[0] - 14, L[1] + 36]]; g += solid(lg, i % 2 ? PINKD : PINK, 2) + '<rect x="' + f(L[0] - 15) + '" y="' + f(L[1] + 28) + '" width="30" height="10" rx="3" fill="#a66a63" stroke="' + INK + '" stroke-width="1.6"/>'; });
  g += solid(body, PINK, 2.6) + clipTo(body, hatchBand([[-140, 60], [-60, 110], [60, 112], [150, 60]], 30, .7));
  if (o.fill != null) {   // a cut-away window showing the coins inside
    var win = [[-70, -40], [70, -40], [80, 20], [60, 70], [-60, 70], [-80, 20]], lvl = lerp(66, -36, cl(o.fill));
    g += shape(win, "#5a4636", 2) + clipTo(win, (function () { var s = ""; for (var i = 0; i < 40; i++) { var cx = -70 + (i % 8) * 20 + (Math.floor(i / 8) % 2) * 10, cy = 62 - Math.floor(i / 8) * 13; if (cy < lvl) continue; s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="11" ry="6" fill="#e0b84a" stroke="' + INK + '" stroke-width="1.2"/>'; } return s; })());
  }
  g += solid([[150, -40], [190, -46], [204, -10], [196, 30], [160, 30]], PINK, 2.2) + '<ellipse cx="200" cy="-8" rx="10" ry="30" fill="' + PINKD + '" stroke="' + INK + '" stroke-width="2"/>' + '<ellipse cx="200" cy="-20" rx="3.4" ry="7" fill="#7a3f3a"/><ellipse cx="200" cy="4" rx="3.4" ry="7" fill="#7a3f3a"/>';
  g += solid([[60, -108], [72, -160], [110, -124], [96, -96]], PINK, 2) + '<path d="M70 -112 L76 -146 L100 -122 Z" fill="' + PINKD + '"/>';
  g += '<circle cx="118" cy="-48" r="7" fill="' + INK + '"/><circle cx="120" cy="-50" r="2.2" fill="#fff"/>';
  g += '<rect x="-46" y="-122" width="72" height="12" rx="5" fill="#5a3a34" stroke="' + INK + '" stroke-width="2" transform="rotate(4)"/>';
  g += line([[-150, 0], [-172, -10], [-178, -30], [-164, -36], [-162, -20]], INK, 3.4);
  g += '<ellipse cx="0" cy="111" rx="16" ry="7" fill="#a66a63" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.coins) for (var i = 0; i < 4; i++) { var u = ((t * .7 + i / 4) % 1); if (u > o.coins * 1.2) continue; var cy = 120 + u * 120, op = 1 - u;
    g += '<g opacity="' + f(op) + '" transform="translate(' + f(-4 + 8 * Math.sin(i * 2)) + ' ' + f(cy) + ') scale(' + f(Math.abs(Math.cos(t * 4 + i)) * .8 + .2) + ' 1)"><circle r="14" fill="#e0b84a" stroke="' + INK + '" stroke-width="1.8"/><circle r="9" fill="none" stroke="#b8902e" stroke-width="1.4"/></g>'; }
  return g;
}

// ───────────────────────── a blister pack of the pill (21 pills, days printed on the foil, the arrows of the order)
function pillPack(o) {
  o = o || {}; var g = "", W = 300, H = 200, taken = o.taken || 0;
  g += '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" rx="16" fill="#d9dfe2" stroke="' + INK + '" stroke-width="2.4"/>' + '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" rx="16" fill="url(#brs)"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) { var x = -W / 2 + 32 + c * 39, y = -H / 2 + 46 + r * 56, i = r * 7 + c;
    if (i < taken) g += '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#c4cbd0" stroke="' + INK + '" stroke-width="1.4"/>' + line([[x - 9, y - 4], [x - 2, y + 3], [x + 6, y - 6], [x + 10, y + 2]], "#8b959b", 1.6);
    else g += '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#f6f1ea" stroke="' + INK + '" stroke-width="1.6"/>' + cvol(x, y, 15) + '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#f1d6dc" stroke="' + INK + '" stroke-width="1"/>'; }
  return g;
}

// ───────────────────────── a running track for the «1000 runners» analogy: lanes in perspective, the finish line, a crowd of
// runners drawn with the shared person kit (PERSON.side + walkPose), one ahead breaking the tape. k 0..1 the race.
function race(k, o) {
  o = o || {}; var g = "", t = now();
  g += '<path d="M-330 -40 L330 -40 L330 250 L-330 250 Z" fill="#c9765a" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-330 -40 L330 -40 L330 250 L-330 250 Z" fill="url(#brs)"/>';
  for (var l = 0; l < 6; l++) g += line([[-330, -40 + l * 50], [330, -40 + l * 50]], "#f3e9da", 2.4);
  g += '<rect x="196" y="-40" width="14" height="250" fill="#fff"/>' + (function () { var s = ""; for (var y = -40; y < 210; y += 14) s += '<rect x="' + (196 + ((y / 14) % 2 ? 7 : 0)) + '" y="' + y + '" width="7" height="7" fill="' + INK + '"/>'; return s; })();
  if (typeof PERSON === "undefined") return g;
  var lanes = [[10, .3], [75, .55], [140, .15], [205, 0]], P = [];
  lanes.forEach(function (ln, i) { var lead = i === 3, x = lerp(-280, lead ? 230 : 120 - i * 18, cl(k)) - ln[1] * 40, ph = t * 11 + i * 1.7, w = PERSON.runPose(ph, 1);
    var oo = { x: x, s: .62, lean: w.lean, legs: w.legs, arms: w.arms, outfit: { base: "casual", colors: { shirt: ["#4a6f8a", "#5e653a", "#7f97a6", "#bd552f"][i], shirtD: "#3a3a3a" } }, face: { mouth: lead ? "grin" : "open", brows: lead ? "raised" : "worried" } };
    oo.y = PERSON.sideHipY(oo, ln[0] + 20) + w.bob * .62; P.push([ln[0], PERSON.side(oo).svg]); });
  P.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (p) { g += p[1]; });
  return g;
}

return { uterusFront: uterusFront, ovaryCut: ovaryCut, follicle: follicle, egg: egg, sperm: sperm, spermSwarm: spermSwarm, eggChart: eggChart, piggy: piggy, pillPack: pillPack, race: race, CR: CR, shape: shape, line: line, solid: solid, circ: circ, T: T };
})();
