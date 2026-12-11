/* «تكيّس المبايض» — the episode's own drawings in the «اسكتش» hand after «الولادة»: solid fills with volume (light top-left,
   shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes from reference pictures
   (refs/SOURCES.md): the uterus, tubes and ovaries from the front; a healthy ovary cut open (one growing follicle among small
   ones) and a PCOS ovary (bigger, a ring of small follicles under a thick capsule); a cell membrane with insulin receptors and
   the GLUT4 glucose door; a fat cell; testosterone (the real steroid skeleton). People come from the shared person kit.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var PC = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var DEFS = '<defs><pattern id="pch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pchf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="pcv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pcs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="pcin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="pcmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="pcmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="pcpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="pccu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="pciris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="pcscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="pcskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="pcfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="pclidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="pcglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="pcsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="pcfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="pcsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="pcblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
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
function clipTo(pts, inner) { var id = "pcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "pcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'pcv') + ')" stroke="none"/>' + (id === 'pcin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#pcsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// a point along a Catmull-Rom polyline (approx: linear between samples)
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function alongDir(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function sample(pts, n) { var d = CR(pts, false), out = []; // sample a smooth curve by re-evaluating the bezier segments
  var segs = d.split(" C").slice(1).map(function (s) { return s.trim().split(" ").map(Number); }), p = pts[0], i, j;
  out.push([p[0], p[1]]);
  for (i = 0; i < segs.length; i++) { var s = segs[i]; for (j = 1; j <= n; j++) { var t = j / n, mt = 1 - t; out.push([mt * mt * mt * p[0] + 3 * mt * mt * t * s[0] + 3 * mt * t * t * s[2] + t * t * t * s[4], mt * mt * mt * p[1] + 3 * mt * mt * t * s[1] + 3 * mt * t * t * s[3] + t * t * t * s[5]]); } p = [s[4], s[5]]; }
  return out; }

// ── palette of this episode ──
var OV = "#ecbfa6", OVD = "#c98d72", OVL = "#f6dccb", CAPS = "#f3e2d2", STROMA = "#e2a88e", STROMAD = "#c07e66",
    FLU = "#cfe2e8", FLUD = "#93b6c4", GRAN = "#f0d79c", GRAND = "#c9a85e", THECA = "#d98f78", OOC = "#f5c9c3", OOCD = "#d38f88",
    MUS = "#eaa898", MUSD = "#c77d6c", ENDO = "#b84a48", ENDOD = "#8a2f30", TUBE = "#e8ab9b", VES = "#b3413a", VESB = "#5a74a8",
    MEMB = "#e9cf8f", MEMBD = "#b8994e", CYTO = "#f2e6c8", BLOODC = "#f4dbd1", RECEP = "#7d97b0", RECEPD = "#55708a",
    INS = "#bd552f", GLU = "#5e653a", FAT = "#f2d27a", FATD = "#d4ad4a", FATRIM = "#efd9b9";
var EXTRA = '<defs><radialGradient id="pcfl" cx=".5" cy=".5" r=".55" fx=".35" fy=".3"><stop offset="0" stop-color="#f4fafc"/><stop offset=".6" stop-color="#cfe2e8"/><stop offset="1" stop-color="#9fbfcc"/></radialGradient>' +
  '<radialGradient id="pcfat" cx=".5" cy=".5" r=".55" fx=".35" fy=".3"><stop offset="0" stop-color="#fbeab0"/><stop offset=".65" stop-color="#f2d27a"/><stop offset="1" stop-color="#d4ad4a"/></radialGradient>' +
  '<pattern id="pcstr" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 4 Q2.2 2 4.5 4 T9 4" stroke="#a7634d" stroke-width=".8" fill="none" opacity=".45"/></pattern>' +
  '<pattern id="pcrug" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 6 Q5 1 10 6" stroke="#a5584a" stroke-width="1" fill="none" opacity=".6"/></pattern>' +
  '<filter id="pcglow"><feGaussianBlur stdDeviation="6"/></filter></defs>';
DEFS += EXTRA;
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '"' + (ex || "") + '/>'; }
function ell(x, y, rx, ry, n, rot, wob, seed) { var p = []; n = n || 24; for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, w = 1 + (wob || 0) * (rnd(i + (seed || 0)) - .5); var px = Math.cos(a) * rx * w, py = Math.sin(a) * ry * w, c = Math.cos((rot || 0) * Math.PI / 180), s = Math.sin((rot || 0) * Math.PI / 180); p.push([x + px * c - py * s, y + px * s + py * c]); } return p; }
function scaleP(pts, k, cx, cy) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }
function alive(t, seed, amp, sp) { return Math.sin(t * (sp || 1.3) + seed * 2.1) * (amp || 1); }
function txt(x, y, s, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }

// ── a follicle in section: theca, granulosa (dotted), fluid antrum with a shine, the egg on its cumulus mound ──
function follicle(x, y, r, o) {
  o = o || {}; var g = "", t = now();
  if (r < 9) {   // a primordial / primary follicle: the egg ringed by one layer of flat cells
    g += circ(x, y, r, GRAN, 1.2) + circ(x, y, r * .62, OOC, 1) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .22) + '" fill="' + OOCD + '"/>';
    return g;
  }
  var th = ell(x, y, r * 1.16, r * 1.12, 22, 0, .06, x), gr = ell(x, y, r, r * .97, 22, 0, .04, y);
  g += solid(th, THECA, 1.6, "pcs") + solid(gr, GRAN, 1.2, "pcs");
  for (var i = 0; i < Math.round(r * 2.2); i++) { var a = rnd(i + x) * 6.283, rr = r * (.8 + .17 * rnd(i * 3 + y)); g += '<circle cx="' + f(x + Math.cos(a) * rr) + '" cy="' + f(y + Math.sin(a) * rr) + '" r="' + f(Math.max(.8, r * .035)) + '" fill="' + GRAND + '"/>'; }
  var ar = r * (o.antrum == null ? .74 : o.antrum), ox = x - r * .38, oy = y + r * .32;
  if (ar > 2) { var an = ell(x + r * .06, y - r * .05, ar, ar * .95, 22, 0, .05, r); g += shape(an, "url(#pcfl)", 1) + '<ellipse cx="' + f(x - ar * .3) + '" cy="' + f(y - ar * .45) + '" rx="' + f(ar * .28) + '" ry="' + f(ar * .14) + '" fill="#fff" opacity=".7" transform="rotate(-25 ' + f(x - ar * .3) + ' ' + f(y - ar * .45) + ')"/>'; }
  if (o.egg !== false) {   // cumulus mound + oocyte with zona pellucida
    var er = Math.max(3, r * .2);
    g += '<circle cx="' + f(ox) + '" cy="' + f(oy) + '" r="' + f(er * 1.7) + '" fill="' + GRAN + '" stroke="' + GRAND + '" stroke-width="1"/>' + circ(ox, oy, er * 1.15, "#fdf3ea", 1) + circ(ox, oy, er, OOC, 1.2) + '<circle cx="' + f(ox + er * .2) + '" cy="' + f(oy - er * .15) + '" r="' + f(er * .32) + '" fill="' + OOCD + '"/>';
  }
  return g;
}

// ── the ovary cut open. o.pcos 0..1 (healthy → polycystic), o.dom 0..1 the one follicle that grows, o.ovulate 0..1 it bursts and
//    the egg leaves, o.stop 0..1 the PCOS follicles start and stop halfway, o.andro 0..1 male hormones drift out of the stroma ──
var OVH = [[-162, -8], [-152, -52], [-118, -84], [-62, -99], [0, -101], [60, -93], [110, -72], [150, -40], [170, -6], [162, 26], [132, 60], [82, 88], [20, 100], [-46, 97], [-102, 80], [-142, 46]];
function ovaryCut(cx, cy, s, o) {
  o = o || {}; var t = now(), P = clamp(o.pcos || 0), g = "", k = 1 + .22 * P;
  var out = OVH.map(function (p, i) { return [p[0] * k * (1 + .06 * P * (p[1] < 0 ? 1 : 0)), p[1] * k * (1 + .12 * P)]; });
  // ligament and the tube stub at the hilum (right), as in the reference
  g += line([[160 * k, -2], [200 * k, -24], [246 * k, -60]], TUBE, 22, ' stroke="' + INK + '"') + line([[160 * k, -2], [200 * k, -24], [246 * k, -60]], TUBE, 18) + line([[150 * k, 30], [220 * k, 52], [262 * k, 60]], "#e9c3ad", 16);
  // capsule (thicker and paler in PCOS), cortex, stroma
  g += solid(out, CAPS, 2.4, "pcv");
  var cort = scaleP(out, .93 - .05 * P, 0, 0), str = scaleP(out, .72 - .04 * P, 0, 0);
  g += shape(cort, OV, 1.2) + vol(cort, "pcs") + shape(str, P > .5 ? "#e8b096" : STROMA, 1) + '<path d="' + CR(str, true) + '" fill="url(#pcstr)"/>' + vol(str, "pcin");
  g += clipTo(out, hatchBand(out.slice(7, 13), 18, .8));
  // vessels from the hilum, branching into the stroma (artery red, vein blue)
  [[VES, 0], [VESB, 9]].forEach(function (v) { var dy = v[1];
    g += line([[160 * k, 4 + dy], [110 * k, 10 + dy], [60 * k, -6 + dy], [0, 8 + dy], [-60 * k, -10 + dy]], v[0], 2.6) + line([[60 * k, -6 + dy], [30 * k, -40 + dy], [-10 * k, -58]], v[0], 1.6) +
      line([[0, 8 + dy], [-30 * k, 40 + dy], [-70 * k, 52]], v[0], 1.6) + line([[110 * k, 10 + dy], [90 * k, 50 + dy], [60 * k, 66]], v[0], 1.4); });
  // healthy follicles in the cortex: primordial dots and a few small antral ones
  var H = 1 - P;
  if (H > 0) { var sm = "";
    for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283 + .2, p = [Math.cos(a) * 140 * .86, Math.sin(a) * 92 * .86]; sm += follicle(p[0], p[1], 5 + 3 * rnd(i), {}); }
    [[70, -48, 13], [96, 34, 11], [-18, 62, 12], [24, -66, 9.5]].forEach(function (q) { sm += follicle(q[0], q[1], q[2]); });
    g += G("", sm, H);
    var d = clamp(o.dom == null ? 1 : o.dom), ov = clamp(o.ovulate || 0), dr = 14 + 40 * d, dx = -66 - 50 * ov, dy = 6 - 20 * ov;
    if (ov < .55) g += G("", follicle(dx, dy, dr * (1 + .1 * ov)), H);
    else {   // burst: the follicle collapses into a red corpus, the egg sails out with its cloud of cells
      var q = (ov - .55) / .45, ex = dx - 30 - 110 * q, ey = dy - 40 - 60 * q;
      g += G("", solid(ell(dx, dy, dr * .7, dr * .6, 18, 0, .25, 4), "#c96a5f", 1.6, "pcs") + line([[dx - dr * .5, dy - dr * .4], [dx - dr * .9, dy - dr * .8]], "#f4f0e4", 4), H);
      g += G("", circ(ex, ey, 15, GRAN, 1.2, ' opacity=".9"') + circ(ex, ey, 9, "#fdf3ea", 1) + circ(ex, ey, 7.4, OOC, 1.4) + '<circle cx="' + f(ex + 1.5) + '" cy="' + f(ey - 1) + '" r="2.4" fill="' + OOCD + '"/>', H);
    }
  }
  // PCOS: a ring of 13 small follicles just under the capsule, all the same size, "a string of pearls"
  if (P > 0) { var pc = "", st = o.stop == null ? 1 : clamp(o.stop);
    for (var j = 0; j < 13; j++) { var b = j / 13 * 6.283 + .1, R0 = .78, px = Math.cos(b) * 160 * R0 * k * .98, py = Math.sin(b) * 96 * R0 * k * 1.08, rr = (6 + 14 * clamp(st * 1.3 - j * .02)) * (1 + .08 * alive(t, j, 1, .9) * .3);
      pc += follicle(px, py, rr, { antrum: .72 }); }
    g += G("", pc, P);
    if (o.andro) { var an = ""; for (var m = 0; m < 6; m++) { var u = (t * .25 + m / 6) % 1, mx = -40 + 80 * rnd(m) + 120 * u * (rnd(m + 9) - .5) * 2, my = -10 - 150 * u; an += G("", testo(mx, my, .32, 0), Math.sin(u * Math.PI) * clamp(o.andro)); } g += an; }
  }
  return place(cx, cy, s, g);
}

// ── the uterus, tubes and ovaries from the front (traced from a labelled front diagram). o.hi: "ovary" lights the ovaries,
//    o.ovaryP 0..1 makes them polycystic (bigger, bumpy), o.t breathing ──
function uterusFront(cx, cy, s, o) {
  o = o || {}; var g = "", t = now(), P = clamp(o.ovaryP || 0);
  var V = [[-42, 246], [42, 246], [54, 300], [62, 362], [-62, 362], [-54, 300]];
  g += solid(V, "#e9b1a2", 2, "pcs") + '<path d="' + CR(scaleP(V, .7, 0, 300), true) + '" fill="url(#pcrug)" stroke="' + MUSD + '" stroke-width="1"/>';
  [1, -1].forEach(function (sd) {   // tube with its fimbriae, ovary on its ligament
    var T = [[96 * sd, 18], [140 * sd, 10], [190 * sd, -4], [234 * sd, -30], [266 * sd, -48], [292 * sd, -38], [302 * sd, -8], [294 * sd, 22]];
    g += line(T, INK, 20) + line(T, TUBE, 16) + line(T.slice(3), INK, 26) + line(T.slice(3), TUBE, 22) + line(T, "#f6d3c6", 4, ' opacity=".7" transform="translate(-2 -4)"');
    for (var i = 0; i < 7; i++) { var a = (i / 6 - .5) * 1.6 + (sd > 0 ? 1.55 : 1.59), L = 22 + 6 * rnd(i), bx = 294 * sd, by = 24, sw = alive(t, i, .12, 1.6);
      g += line([[bx, by], [bx + Math.cos(a + sw) * L * .6 * sd, by + Math.sin(a + sw) * L * .6], [bx + Math.cos(a + sw * 2) * L * sd, by + Math.sin(a + sw * 2) * L]], INK, 7) + line([[bx, by], [bx + Math.cos(a + sw) * L * .6 * sd, by + Math.sin(a + sw) * L * .6], [bx + Math.cos(a + sw * 2) * L * sd, by + Math.sin(a + sw * 2) * L]], TUBE, 4.5); }
    g += line([[100 * sd, 66], [160 * sd, 78], [196 * sd, 82]], "#e2b9a4", 10, ' stroke-opacity="1"') + line([[100 * sd, 66], [160 * sd, 78], [196 * sd, 82]], INK, 1.2, ' opacity=".5"');
    var ox = 236 * sd, oy = 82, rx = 54 * (1 + .25 * P), ry = 34 * (1 + .3 * P), op = ell(ox, oy, rx, ry, 26, -12 * sd, .05 + .12 * P, sd > 0 ? 3 : 11);
    var hi = o.hi === "ovary" ? (.5 + .5 * Math.sin(t * 3)) : 0;
    if (hi) g += '<ellipse cx="' + f(ox) + '" cy="' + f(oy) + '" rx="' + f(rx + 14) + '" ry="' + f(ry + 14) + '" fill="#f2b23a" opacity="' + f(.25 + .25 * hi) + '" filter="url(#pcglow)"/>';
    g += solid(op, "#f1c29a", 2, "pcv");
    for (var j = 0; j < 7 + 6 * P; j++) { var b = rnd(j + sd * 7) * 6.283, rr = .55 + .35 * rnd(j * 2 + 1); var bx2 = ox + Math.cos(b) * rx * rr, by2 = oy + Math.sin(b) * ry * rr;
      g += '<circle cx="' + f(bx2) + '" cy="' + f(by2) + '" r="' + f(4 + 4 * rnd(j) + 3 * P) + '" fill="' + (P > .5 ? "#dfeef1" : "#f7dcbc") + '" stroke="' + OVD + '" stroke-width="1"/>'; }
  });
  // body: myometrium, endometrium cavity, cervical canal
  var B = [[-102, 8], [-62, -12], [0, -18], [62, -12], [102, 8], [108, 48], [96, 104], [72, 154], [46, 190], [40, 222], [42, 252], [-42, 252], [-40, 222], [-46, 190], [-72, 154], [-96, 104], [-108, 48]];
  g += solid(B, MUS, 2.4, "pcv");
  for (var m = 0; m < 9; m++) { var u = m / 8; g += line([[-96 + 10 * u, 20 + 14 * m], [0, 40 + 16 * m - 6 * u], [96 - 10 * u, 20 + 14 * m]], MUSD, 1, ' opacity=".35"'); }
  var E = [[-66, 22], [0, 34], [66, 22], [34, 88], [10, 150], [-10, 150], [-34, 88]];
  g += solid(E, ENDO, 1.6, "pcs") + line([[-50, 30], [0, 42], [50, 30], [16, 96], [0, 146], [-16, 96], [-50, 30]], ENDOD, 1.6);
  g += line([[0, 150], [0, 250]], ENDOD, 6) + [0, 1, 2, 3, 4].map(function (i) { return line([[-12, 160 + i * 18], [0, 168 + i * 18], [12, 160 + i * 18]], ENDOD, 2); }).join("");
  g += clipTo(B, hatchBand([[106, 40], [94, 108], [70, 158], [44, 196]], 22, .9));
  return place(cx, cy, s, g);
}

// ── testosterone, the real skeleton: rings A, B, C (six) and D (five), the 3-keto oxygen, the 17-OH, two methyls ──
function testo(cx, cy, s, rot, col) {
  col = col || ORANGE; var b = 22, h = b * Math.sqrt(3) / 2, g = "";
  function hex(x, y) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([x + Math.cos(a) * b, y + Math.sin(a) * b]); } return p; }
  var A = hex(0, 0), Bc = hex(2 * h, 0), C = hex(3 * h, -1.5 * b);
  var D0 = C[0], D1 = C[5], D = [D1, D0, [D0[0] + b * .95, D0[1] + b * .3], [D0[0] + b * 1.45, D0[1] - b * .55], [D1[0] + b * .9, D1[1] - b * .5]];
  function poly(p, close) { return '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(" L") + (close ? " Z" : "") + '" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linejoin="round"/>'; }
  g += poly(A, 1) + poly(Bc, 1) + poly(C, 1) + poly(D, 1);
  g += poly([A[2], [A[2][0] - b * .85, A[2][1] + b * .5]]) + poly([[A[2][0] - 3, A[2][1] - 4], [A[2][0] - b * .85 - 3, A[2][1] + b * .5 - 4]]);   // C=O
  g += txt(A[2][0] - b * 1.25, A[2][1] + b * .75, "O", 18, col, 800);
  g += poly([[A[0][0] - 4, A[0][1] - 2], [A[1][0] - 4, A[1][1] - 2]]);   // the 4,5 double bond
  g += poly([D[3], [D[3][0] + b * .7, D[3][1] - b * .25]]) + txt(D[3][0] + b * 1.25, D[3][1] - b * .05, "OH", 17, col, 800);
  g += poly([A[5], [A[5][0], A[5][1] - b * .8]]) + poly([C[5], [C[5][0], C[5][1] - b * .8]]);   // methyls
  return place(cx, cy, s, g, rot);
}

// ── glucose: the six-member ring with its oxygen ──
function glucose(x, y, s, rot) {
  var b = 15, p = [], g = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p.push([Math.cos(a) * b, Math.sin(a) * b * .62]); }
  g += '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(" L") + ' Z" fill="#f6f2dc" stroke="' + GLU + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<circle cx="' + f(p[5][0]) + '" cy="' + f(p[5][1]) + '" r="3.6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1"/>';
  [0, 1, 2, 3].forEach(function (i) { var q = p[i]; g += '<path d="M' + f(q[0]) + ' ' + f(q[1]) + ' l' + f(q[0] * .35) + ' ' + f(q[1] * .6 + (i < 2 ? 5 : -5)) + '" stroke="' + GLU + '" stroke-width="1.8"/>'; });
  return place(x, y, s, g, rot);
}
// ── insulin: two chains of amino-acid beads (A 21, B 30) held by disulfide bridges ──
function insulin(x, y, s, rot) {
  var g = "", A = [], B = [], i;
  for (i = 0; i < 21; i++) { var a = i / 20 * 4.2; A.push([-18 + i * 1.8 + Math.cos(a) * 6, -9 + Math.sin(a) * 5]); }
  for (i = 0; i < 30; i++) { var c = i / 29 * 5; B.push([-26 + i * 1.8, 8 + Math.sin(c) * 6 - (i > 22 ? (i - 22) * 2.2 : 0)]); }
  g += '<ellipse cx="0" cy="0" rx="32" ry="24" fill="#f6d7c6" opacity=".55"/>';
  g += line([A[6], B[7]], "#e6b93a", 2.4) + line([A[19], B[19]], "#e6b93a", 2.4);
  A.forEach(function (p) { g += circ(p[0], p[1], 3.3, "#e67c4d", 1); }); B.forEach(function (p) { g += circ(p[0], p[1], 3.3, INS, 1); });
  return place(x, y, s, g, rot);
}
// ── the cell wall close-up: blood above, the cell inside below; insulin receptors and the GLUT4 glucose door.
//    o.knock 0..1 insulin arrives and taps, o.open 0..1 the door opens and glucose goes in, o.resist: the door stays shut,
//    sugar piles up outside and more insulin crowds in ──
function cellWall(cx, cy, s, o) {
  o = o || {}; var t = now(), g = "", W = 330;
  g += '<rect x="' + (-W) + '" y="-330" width="' + (2 * W) + '" height="330" fill="' + BLOODC + '"/>';
  for (var r = 0; r < 4; r++) { var rx = -250 + r * 160 + 30 * alive(t, r, 1, .6), ry = -250 + 60 * rnd(r); g += solid(ell(rx, ry, 34, 13, 20, 15 * rnd(r + 3), 0, 0), "#d86a5f", 1.6, "pcs") + '<ellipse cx="' + f(rx) + '" cy="' + f(ry) + '" rx="16" ry="5" fill="#b9493f" opacity=".6"/>'; }
  g += '<rect x="' + (-W) + '" y="30" width="' + (2 * W) + '" height="330" fill="' + CYTO + '"/>';
  g += solid([[-260, 150], [-150, 120], [-60, 150], [-90, 200], [-200, 210]], "#e9b87a", 1.8, "pcs") + line([[-240, 160], [-205, 145], [-215, 185], [-175, 140], [-170, 192], [-135, 140], [-130, 190], [-100, 155]], "#c38b4e", 1.6);
  g += solid(ell(200, 300, 150, 110, 26, 0, .04, 1), "#d9c3a0", 2, "pcv") + '<circle cx="230" cy="250" r="22" fill="#b89a6c" stroke="' + INK + '" stroke-width="1.4"/>';
  // bilayer
  g += '<rect x="' + (-W) + '" y="-6" width="' + (2 * W) + '" height="42" fill="' + MEMB + '" opacity=".55"/>';
  for (var x = -W + 6; x < W; x += 12) { var w = 1.5 * alive(t, x, 1, 1); g += line([[x, 0], [x + w, 14]], MEMBD, 1.2) + line([[x, 30], [x - w, 16]], MEMBD, 1.2) + circ(x, -1, 5, MEMB, 1.1) + circ(x, 31, 5, MEMB, 1.1); }
  // receptor at -110: two alpha arms out, beta through the membrane, kinase feet inside
  var RX = -110; g += solid([[RX - 30, -70], [RX - 14, -74], [RX - 6, -20], [RX - 12, 60], [RX - 24, 62], [RX - 20, -18]], RECEP, 1.8, "pcs") + solid([[RX + 30, -70], [RX + 14, -74], [RX + 6, -20], [RX + 12, 60], [RX + 24, 62], [RX + 20, -18]], RECEP, 1.8, "pcs") +
    solid(ell(RX - 18, 76, 14, 18, 14), RECEPD, 1.6, "pcs") + solid(ell(RX + 18, 76, 14, 18, 14), RECEPD, 1.6, "pcs");
  // GLUT4 door at +90: two columns through the membrane; the gap opens
  var op = o.resist ? 0 : clamp(o.open || 0), DX = 100, gap = 4 + 22 * op;
  g += solid([[DX - gap - 34, -26], [DX - gap, -30], [DX - gap, 62], [DX - gap - 34, 58]], "#8aa27a", 1.8, "pcs") + solid([[DX + gap + 34, -26], [DX + gap, -30], [DX + gap, 62], [DX + gap + 34, 58]], "#8aa27a", 1.8, "pcs");
  if (!op) g += line([[DX - gap, -18], [DX + gap, -18]], INK, 3);
  // insulin knocking on the receptor
  var kn = clamp(o.knock || 0), bob = Math.abs(Math.sin(t * 7)) * 8 * (o.resist ? 1 : (1 - op));
  if (kn) g += G("", insulin(RX, -118 + (1 - kn) * -160 - bob, 1.5), kn);
  if (o.resist) for (var m = 0; m < 4; m++) g += insulin(-260 + m * 62 + 6 * alive(t, m), -190 - 40 * rnd(m * 5) + 6 * alive(t, m + 2, 1, 1.7), 1.2, 30 * rnd(m));
  // glucose: in through the open door, or piling up outside
  var n = o.resist ? 14 : 8;
  for (var j = 0; j < n; j++) { var px = 30 + 260 * rnd(j * 4.1), py = -60 - 220 * rnd(j * 2.7); px += 6 * alive(t, j, 1, 1.1); py += 6 * alive(t, j + 4, 1, .9);
    if (op && j < 4) { var u = (t * .45 + j / 4) % 1; px = DX + 10 * alive(t, j, 1, 2); py = -120 + 260 * u; }
    g += glucose(px, py, 1.25, 40 * rnd(j)); }
  if (op) for (var k2 = 0; k2 < 5; k2++) g += glucose(-20 + 70 * k2 % 260 + 120, 150 + 50 * rnd(k2 + 20), 1.1, 20 * k2);
  return place(cx, cy, s, g);
}
// ── fat tissue: packed fat cells, each a big lipid droplet with the nucleus pressed to the rim; o.fill 0..1 grows them ──
function fatCells(cx, cy, s, o) {
  o = o || {}; var g = "", fl = clamp(o.fill == null ? .6 : o.fill), t = now();
  var cells = [[0, 0], [-150, -40], [150, -30], [-80, 130], [90, 125], [-210, 110], [220, 110], [-70, -150], [80, -155], [0, 260], [-170, 250], [180, 250]];
  cells.forEach(function (c, i) {
    var R0 = 72 + 22 * fl + 4 * alive(t, i, 1, .8), p = ell(c[0], c[1], R0, R0 * .92, 18, 30 * rnd(i), .16, i);
    g += solid(p, FATRIM, 2.2, "pcs");
    var d = scaleP(p, .55 + .38 * fl, c[0] + 4, c[1] + 4);
    g += shape(d, "url(#pcfat)", 1.2) + '<ellipse cx="' + f(c[0] - R0 * .28) + '" cy="' + f(c[1] - R0 * .3) + '" rx="' + f(R0 * .2) + '" ry="' + f(R0 * .09) + '" fill="#fff" opacity=".6" transform="rotate(-30 ' + f(c[0] - R0 * .28) + ' ' + f(c[1] - R0 * .3) + ')"/>';
    var na = 2.2 + rnd(i), nx = c[0] + Math.cos(na) * R0 * .82, ny = c[1] + Math.sin(na) * R0 * .82;
    g += '<ellipse cx="' + f(nx) + '" cy="' + f(ny) + '" rx="13" ry="6" fill="#8b6aa0" stroke="' + INK + '" stroke-width="1.2" transform="rotate(' + f(na * 57.3 + 90) + ' ' + f(nx) + ' ' + f(ny) + ')"/>';
  });
  return place(cx, cy, s, g);
}

// ── a flat chart: blood sugar over a day, spikes and crashes (orange) against a calm line (olive, dashed) ──
function sugarChart(x, y, w, h, k) {
  k = clamp(k == null ? 1 : k); var g = '<g data-flat="1">', N = 60, a = [], b = [];
  g += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#f7f1e2" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i <= N * k; i++) { var u = i / N, sp = Math.max(0, Math.sin(u * 3 * 6.283 - 1)) ; var v = .45 + .38 * Math.pow(sp, 3) - .22 * Math.pow(Math.max(0, Math.sin(u * 3 * 6.283 - 2.4)), 2);
    a.push([x + 20 + u * (w - 40), y + h * (1 - v)]); b.push([x + 20 + u * (w - 40), y + h * (1 - .5 - .07 * Math.sin(u * 18))]); }
  if (b.length > 1) g += line(b, OLIVE, 3, ' stroke-dasharray="8 7"');
  if (a.length > 1) g += line(a, ORANGE, 4);
  g += line([[x + 20, y + h * .78], [x + w - 20, y + h * .78]], BLUE, 1.4, ' stroke-dasharray="4 5"');
  g += txt(x + w - 26, y + h * .78 - 8, "هبوط", 18, BLUE, 800, "end");
  return g + '</g>';
}
// ── a phone battery icon draining (level 0..1) ──
function battery(x, y, s, lv) {
  var col = lv > .5 ? "#6f9a4a" : lv > .2 ? "#d9a32f" : "#c0392b", g = "";
  g += solid([[-40, -78], [40, -78], [44, -74], [44, 74], [40, 78], [-40, 78], [-44, 74], [-44, -74]], "#f4f1ea", 3, "pcs") + '<rect x="-16" y="-92" width="32" height="12" rx="3" fill="#cfc8b8" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<rect x="-34" y="' + f(68 - 136 * lv) + '" width="68" height="' + f(136 * lv) + '" rx="5" fill="' + col + '"/>' + '<rect x="-30" y="' + f(70 - 136 * lv) + '" width="14" height="' + f(Math.max(0, 136 * lv - 6)) + '" rx="4" fill="#fff" opacity=".3"/>';
  g += '<text x="0" y="8" text-anchor="middle" style="font:900 30px \'Noto Serif\';fill:' + INK + '">' + Math.round(lv * 100) + '%</text>';
  return place(x, y, s, g);
}
// ── a pregnancy test: plastic case, grip ridges, the window with C and T lines ──
function pregTest(x, y, s, lines, rot) {
  var g = "", P = [[-120, -26], [96, -26], [124, -18], [132, 0], [124, 18], [96, 26], [-120, 26], [-130, 14], [-130, -14]];
  g += solid(P, "#f8f7f3", 2.4, "pcv") + solid([[-130, -14], [-160, -12], [-168, 0], [-160, 12], [-130, 14]], "#9fb9d6", 2, "pcs");
  g += '<rect x="-20" y="-11" width="66" height="22" rx="5" fill="#f2ece0" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<rect x="22" y="-9" width="5" height="18" fill="#c43f5c"/>' + (lines > 1 ? '<rect x="2" y="-9" width="5" height="18" fill="#c43f5c" opacity=".9"/>' : "");
  g += txt(24, -16, "C", 12, INK, 800) + txt(4, -16, "T", 12, INK, 800);
  for (var i = 0; i < 6; i++) g += line([[80 + i * 7, -14], [80 + i * 7, 14]], "#cfcac0", 2);
  return place(x, y, s, g, rot);
}
// ── a real cyst against a PCOS follicle: one big sac of fluid vs a small follicle with its egg inside ──
function cystVsFollicle(x, y, s) {
  var g = "";
  g += solid(ell(-130, 0, 95, 90, 26, 0, .03, 2), "url(#pcfl)", 2.6, "pcs") + '<ellipse cx="-160" cy="-40" rx="26" ry="12" fill="#fff" opacity=".75" transform="rotate(-30 -160 -40)"/>';
  g += follicle(130, 0, 60, { antrum: .66 });
  return place(x, y, s, g);
}

function rectP(x, y, w, h, r) { r = r || 4; return [[x + r, y], [x + w / 2, y], [x + w - r, y], [x + w, y + r], [x + w, y + h / 2], [x + w, y + h - r], [x + w - r, y + h], [x + w / 2, y + h], [x + r, y + h], [x, y + h - r], [x, y + h / 2], [x, y + r]]; }
function chair(x, fl, s) { var st = fl - 104 * s, g = "";
  g += solid(rectP(x - 52 * s, st - 170 * s, 104 * s, 160 * s, 10 * s), "#9a6b45", 2, "pcs") + line([[x - 36 * s, st - 140 * s], [x + 36 * s, st - 140 * s]], "#7a5133", 3);
  return g; }
function chairFront(x, fl, s) { var st = fl - 104 * s; return solid(rectP(x - 58 * s, st, 116 * s, 16 * s, 4), "#a8794f", 2, "pcs") + R(x - 52 * s, st + 16 * s, 10 * s, 88 * s, "#7a5133", 1.6) + R(x + 42 * s, st + 16 * s, 10 * s, 88 * s, "#7a5133", 1.6); }
// ── furniture and props at the people's scale (s = figure scale, H = 400·s) ──
function R(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function plate(x, y, s, food) {
  var g = '<ellipse cx="' + f(x) + '" cy="' + f(y + 3 * s) + '" rx="' + f(46 * s) + '" ry="' + f(13 * s) + '" fill="#2a2016" opacity=".15"/>' + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(44 * s) + '" ry="' + f(13 * s) + '" fill="#fbfaf6" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + f(x) + '" cy="' + f(y - 1) + '" rx="' + f(30 * s) + '" ry="' + f(8 * s) + '" fill="none" stroke="#d8d2c4" stroke-width="1.4"/>';
  if (food) { g += '<path d="M' + f(x - 30 * s) + ' ' + f(y - 2 * s) + ' Q' + f(x - 14 * s) + ' ' + f(y - 22 * s) + ' ' + f(x + 2 * s) + ' ' + f(y - 2 * s) + ' Z" fill="#f6f1e3" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var i = 0; i < 12; i++) g += '<ellipse cx="' + f(x - 26 * s + 26 * s * rnd(i)) + '" cy="' + f(y - 4 * s - 9 * s * rnd(i + 3)) + '" rx="' + f(2.4 * s) + '" ry="' + f(1.1 * s) + '" fill="#e2d9c2"/>';
    g += solid([[x + 4 * s, y - 4 * s], [x + 14 * s, y - 16 * s], [x + 30 * s, y - 14 * s], [x + 34 * s, y - 4 * s], [x + 22 * s, y + 2 * s]], "#b86d35", 1.6, "pcs") + '<path d="M' + f(x + 8 * s) + ' ' + f(y - 6 * s) + ' l' + f(-10 * s) + ' ' + f(-6 * s) + '" stroke="#f3ece0" stroke-width="' + f(3.4 * s) + '" stroke-linecap="round"/>';
    g += circ(x + 10 * s, y + 4 * s, 4 * s, "#5f8a3a", 1) + circ(x + 18 * s, y + 5 * s, 3.4 * s, "#c0392b", 1); }
  return g;
}
function tableFront(x0, fl, w, s) { var top = fl - 172 * s, g = "";
  g += R(x0 + 18 * s, top, 12 * s, 172 * s, "#8a6040", 1.8) + R(x0 + w - 30 * s, top, 12 * s, 172 * s, "#8a6040", 1.8);
  g += solid(rectP(x0 - 10 * s, top - 8 * s, w + 20 * s, 68 * s, 6), "#f3ede0", 2.2, "pcs");
  for (var i = 0; i < 8; i++) g += line([[x0 - 10 * s + i * (w + 20 * s) / 8, top + 58 * s], [x0 - 4 * s + i * (w + 20 * s) / 8 + 6 * s, top + 4 * s]], "#d8cdb6", 1.2);
  return g; }
function bedSide(x0, fl, w, s) { var top = fl - 120 * s, g = "";
  g += R(x0 - 18 * s, fl - 240 * s, 20 * s, 240 * s, "#8a6040", 2) + R(x0 + w, fl - 170 * s, 18 * s, 170 * s, "#8a6040", 2);
  g += R(x0, top + 34 * s, w, 50 * s, "#a77a52", 2) + solid(rectP(x0, top, w, 36 * s, 10), "#f4efe3", 2, "pcs");
  return g; }
function blanket(x0, x1, top, s) { return solid([[x0, top - 20 * s], [x0 + (x1 - x0) * .3, top - 32 * s], [x1, top - 26 * s], [x1 + 10 * s, top + 26 * s], [x0 - 6 * s, top + 26 * s]], "#9fb3c2", 2.2, "pcs") + line([[x0 + 40 * s, top - 18 * s], [x0 + 90 * s, top + 16 * s]], "#7e94a6", 1.6) + line([[x0 + 150 * s, top - 22 * s], [x0 + 200 * s, top + 14 * s]], "#7e94a6", 1.6); }
function clock(x, y, s, hh, mm) { var g = solid(ell(x, y, 30 * s, 30 * s, 24), "#f4f1ea", 2.4, "pcs") + circ(x - 20 * s, y - 28 * s, 8 * s, "#c9a54a", 1.6) + circ(x + 20 * s, y - 28 * s, 8 * s, "#c9a54a", 1.6) + circ(x, y, 24 * s, "#fffdf6", 1.4);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += line([[x + Math.sin(a) * 20 * s, y - Math.cos(a) * 20 * s], [x + Math.sin(a) * 23 * s, y - Math.cos(a) * 23 * s]], INK, 1.4); }
  var ha = (hh % 12 + mm / 60) / 12 * 6.283, ma = mm / 60 * 6.283;
  return g + line([[x, y], [x + Math.sin(ha) * 13 * s, y - Math.cos(ha) * 13 * s]], INK, 3) + line([[x, y], [x + Math.sin(ma) * 19 * s, y - Math.cos(ma) * 19 * s]], INK, 2) + R(x - 18 * s, y + 28 * s, 36 * s, 12 * s, "#8a6040", 1.6); }
function counter(x0, fl, w, s) { var top = fl - 190 * s, g = "";
  g += solid(rectP(x0, top + 16 * s, w, fl - top - 16 * s, 4), "#c9b28e", 2.2, "pcs") + R(x0 - 8 * s, top, w + 16 * s, 18 * s, "#e9e3d6", 2);
  for (var i = 1; i < 3; i++) g += line([[x0 + i * w / 3, top + 26 * s], [x0 + i * w / 3, fl - 8 * s]], "#a88f6b", 2);
  g += solid([[x0 + 40 * s, top - 4 * s], [x0 + 150 * s, top - 4 * s], [x0 + 154 * s, top], [x0 + 36 * s, top]], "#b98a52", 1.6, "pcs");
  g += solid(ell(x0 + w - 110 * s, top - 26 * s, 62 * s, 26 * s, 20), "#f6f2ea", 2, "pcs");
  for (var j = 0; j < 9; j++) g += circ(x0 + w - 150 * s + 80 * s * rnd(j), top - 34 * s - 16 * s * rnd(j + 5), 8 * s, ["#5f8a3a", "#c0392b", "#e0b03a"][j % 3], 1.2);
  g += solid([[x0 + 70 * s, top - 18 * s], [x0 + 96 * s, top - 30 * s], [x0 + 120 * s, top - 18 * s], [x0 + 96 * s, top - 8 * s]], "#c0392b", 1.4, "pcs");
  return g; }
function screen(x, y, s, inner) {   // an ultrasound monitor on its arm, with a picture inside
  var g = R(x - 4 * s, y + 90 * s, 8 * s, 120 * s, "#9a9a96", 1.6) + solid(rectP(x - 110 * s, y - 80 * s, 220 * s, 170 * s, 10), "#3a3d44", 2.4, "pcs") + '<rect x="' + f(x - 98 * s) + '" y="' + f(y - 68 * s) + '" width="' + f(196 * s) + '" height="' + f(146 * s) + '" fill="#101216"/>';
  return g + clipD('M' + f(x - 98 * s) + ' ' + f(y - 68 * s) + ' h' + f(196 * s) + ' v' + f(146 * s) + ' h' + f(-196 * s) + ' Z', inner); }
function usFan(x, y, s, t) {   // what an ultrasound of a PCOS ovary looks like: a grey fan, a grey ovary, a ring of black follicles
  var g = '<path d="M' + f(x) + ' ' + f(y - 60 * s) + ' L' + f(x + 90 * s) + ' ' + f(y + 60 * s) + ' Q' + f(x) + ' ' + f(y + 86 * s) + ' ' + f(x - 90 * s) + ' ' + f(y + 60 * s) + ' Z" fill="#3b3e44"/>';
  for (var i = 0; i < 90; i++) g += '<circle cx="' + f(x - 70 * s + 140 * s * rnd(i)) + '" cy="' + f(y - 30 * s + 100 * s * rnd(i + 50)) + '" r="' + f(1.2 * s) + '" fill="#9aa0a6" opacity="' + f(.3 + .5 * rnd(i + 9)) + '"/>';
  g += '<ellipse cx="' + f(x) + '" cy="' + f(y + 18 * s) + '" rx="' + f(46 * s) + '" ry="' + f(32 * s) + '" fill="#8b9097"/>';
  for (var j = 0; j < 11; j++) { var a = j / 11 * 6.283; g += '<circle cx="' + f(x + Math.cos(a) * 36 * s) + '" cy="' + f(y + 18 * s + Math.sin(a) * 24 * s) + '" r="' + f(7 * s) + '" fill="#121417"/>'; }
  return g; }

return { DEFS: DEFS, follicle: follicle, ovaryCut: ovaryCut, uterusFront: uterusFront, testo: testo, glucose: glucose, insulin: insulin, cellWall: cellWall,
  fatCells: fatCells, sugarChart: sugarChart, battery: battery, pregTest: pregTest, cystVsFollicle: cystVsFollicle, plate: plate, tableFront: tableFront,
  bedSide: bedSide, chair: chair, chairFront: chairFront, rectP: rectP, blanket: blanket, clock: clock, counter: counter, screen: screen, usFan: usFan,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, ell: ell, circ: circ, txt: txt, alive: alive,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER } };
})();
