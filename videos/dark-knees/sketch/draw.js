/* «سواد الركبة» — the episode's drawings in the «اسكتش» hand after «الولادة» (solid fills, vol(), the «solid» rim filter, hatching),
   traced from real photos and diagrams listed in refs/SOURCES.md. Helpers copied from videos/lash-curler/sketch/draw.js. */
var DK = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="dkh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="dkhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="dkv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="dks" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="dkin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="dkmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="dkmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="dkpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="dkcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="dkiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="dkscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="dkskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="dkfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="dklidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="dkglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="dksol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="dkfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="dksoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="dkblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "dkc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "dkc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#dkh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || "dkv") + ')" stroke="none"/>' + (id === "dkin" ? '' : '<path d="' + d + '" fill="#000" filter="url(#dksol)"/>'); }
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

var LEGP = [[142.0, -241.0], [124.2, -239.0], [106.0, -238.0], [87.8, -237.0], [70.0, -235.0], [52.2, -233.0], [34.6, -230.6], [17.6, -226.6], [0.4, -223.0], [-17.0, -220.0], [-33.5, -215.0], [-49.2, -207.8], [-60.0, -194.3], [-66.0, -178.1], [-68.0, -160.3], [-68.0, -141.7], [-66.0, -123.9], [-66.0, -105.3], [-68.0, -87.5], [-70.0, -69.7], [-71.0, -51.5], [-72.0, -33.3], [-73.0, -15.0], [-74.0, 3.2], [-76.0, 21.0], [-79.0, 38.4], [-83.0, 55.3], [-88.6, 71.6], [-93.3, 88.3], [-99.0, 104.6], [-105.0, 120.7], [-110.0, 137.3], [-115.0, 153.8], [-119.0, 170.8], [-120.0, 189.0], [-122.0, 206.8], [-136.5, 215.0], [-153.1, 220.1], [-163.5, 230.5], [-148.8, 237.0], [-130.2, 237.0], [-111.9, 238.0], [-94.1, 236.0], [-89.1, 222.1], [-80.9, 206.9], [-70.6, 192.6], [-57.7, 180.0], [-42.4, 172.0], [-27.9, 161.9], [-20.0, 146.6], [-25.7, 130.3], [-35.0, 115.6], [-39.0, 98.6], [-31.2, 83.2], [-24.4, 67.4], [-17.0, 51.8], [-11.0, 35.7], [-5.0, 19.5], [1.6, 4.0], [11.0, 15.6], [16.0, 32.1], [20.1, 49.1], [24.0, 66.1], [26.0, 83.9], [28.5, 101.5], [30.0, 119.5], [31.0, 137.7], [33.0, 155.5], [34.5, 173.5], [37.1, 191.1], [43.0, 207.2], [41.2, 223.0], [24.7, 228.0], [9.0, 232.7], [17.6, 246.6], [34.0, 252.0], [51.8, 254.0], [70.0, 253.0], [80.2, 243.8], [88.4, 228.6], [92.0, 211.5], [95.6, 194.4], [100.3, 177.7], [109.3, 162.7], [118.2, 147.8], [122.0, 130.8], [115.0, 115.0], [99.8, 106.8], [86.5, 95.5], [85.0, 77.4], [85.0, 58.8], [85.0, 40.2], [84.0, 22.0], [83.0, 3.8], [81.7, -14.3], [79.8, -32.2], [80.0, -50.1], [78.0, -67.9], [74.0, -84.8], [68.0, -101.0], [61.0, -116.7], [67.1, -127.0], [84.1, -123.0], [101.0, -119.0], [118.0, -115.0], [135.3, -111.7], [152.0, -107.0], [169.3, -104.0], [186.8, -101.2], [204.9, -100.0], [206.0, -117.6], [206.0, -136.2], [206.0, -154.8], [206.0, -173.4], [206.0, -192.1], [206.0, -210.7], [206.0, -229.3], [197.3, -239.7], [179.3, -241.0], [160.6, -241.0]];

// ── episode colours and extra gradients ──
var LEG = "#e3ab86", LEGD = "#c2855f", LEGL = "#f3cfb4", DARKK = "#6e4129", DENIM = "#4d6a8c", DENIMD = "#34506f",
    CORN = "#f1dcae", CORND = "#d8bb82", GRAN = "#ecc9a0", SPIN = "#f3d2b6", SPIND = "#d9ab8b", BAS = "#eab996", NUC = "#7d5a8a", NUCD = "#59406a",
    MELC = "#5a3418", MELL = "#8b5a2b", DERM = "#efb0a6", DERMD = "#d98b80", CAP = "#c0392b", LEMON = "#f2cf3b", LEMOND = "#d1a514",
    LOOF = "#e7cf94", LOOFD = "#b99a5a", TILE = "#e8e2d6", TILED = "#c8bfae", CUSH = "#8fa9a1", CUSHD = "#6b8880";
DEFS = DEFS.replace('</defs>',
  '<radialGradient id="dkdark" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + DARKK + '" stop-opacity=".95"/><stop offset=".55" stop-color="' + DARKK + '" stop-opacity=".6"/><stop offset="1" stop-color="' + DARKK + '" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dkpress" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bd552f" stop-opacity=".75"/><stop offset="1" stop-color="#bd552f" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="dkderm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1b9ad"/><stop offset="1" stop-color="#e29a8e"/></linearGradient>' +
  '<linearGradient id="dkfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe9de"/><stop offset="1" stop-color="#d6ccb9"/></linearGradient>' +
  '<radialGradient id="dkglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="dkjar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d6dc"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#e3eaee"/><stop offset="1" stop-color="#9fb0b8"/></linearGradient>' +
  '</defs>');
function PL(pts) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z'; }
function polyS(pts, fill, sw) { var d = PL(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#dks)"/><path d="' + d + '" fill="#000" filter="url(#dksol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"/>'; }
function C2(p) { return [p[0] - 210, p[1] - 320]; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function ell(x, y, rx, ry, fill, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (ex || '') + '/>'; }
function txt(x, y, s, size, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }

// ════════ 1. THE LEGS (traced from a studio photo of a woman's legs, one crossed over the other, on tiptoe: img/legs-front.jpg,
//  refs/SOURCES.md): the near leg (knee at the top left, shin running down to the right foot) in front of the far leg (its
//  shin and foot to the left). Inner detail from the photo: kneecap and its rim of shade, the thigh's top light, the shin
//  bone's edge light, the calf's bulge in shade, ankle bones, heel, the arch, toes with nails. Denim shorts over the thigh.
//  o.dark 0..1 knee darkening (o.darkFar for the far knee), o.dry 0..1 dry rough lines and flakes, o.shine (moisturised gloss) ══
function legs(x, y, s, o) {
  o = o || {}; var t = now(), out = "", dk = o.dark == null ? 0 : o.dark, dry = o.dry || 0;
  var P = LEGP, H = [[163, 124], [168, 160], [178, 205], [192, 255], [204, 295]].map(C2);
  var NEAR = H.concat(P.slice(58), P.slice(0, 12)), FAR = P.slice(12, 58).concat(H.slice().reverse());
  // the far leg: a touch deeper in tone, behind
  out += solid(FAR, LEGD, 2.2) + clipTo(FAR, '<rect x="-220" y="-250" width="440" height="560" fill="' + LEG + '" opacity=".55"/>' + vol(FAR, 'dkv') +
    hatchBand(P.slice(46, 58), 14, .5) +
    // far ankle bone, heel, arch and the toes, from the photo
    line([[-74, 125], [-66, 115], [-58, 122]], LEGD, 2, ' opacity=".8"') + line([[-118, 216], [-92, 196], [-60, 182], [-36, 166]], LEGD, 2, ' opacity=".55"') +
    line([[-150, 225], [-145, 232]], INK, 1.2) + line([[-138, 228], [-133, 236]], INK, 1.2) + line([[-126, 230], [-121, 237]], INK, 1.2) +
    ell(-158, 232, 6, 4, '#f4d6c6', ' stroke="' + INK + '" stroke-width="1"') +
    (dk ? ell(-58, -168, 40, 44, 'url(#dkdark)', ' opacity="' + f(dk * (o.darkFar == null ? .9 : o.darkFar)) + '"') : ""));
  out += '<path d="' + CR(FAR, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  // the near leg
  var inner = '<rect x="-220" y="-260" width="460" height="560" fill="' + LEG + '"/>';
  inner += '<path d="' + CR([[-60, -230], [60, -238], [200, -244]], false) + '" stroke="' + LEGL + '" stroke-width="34" fill="none" opacity=".75" filter="url(#dksoft)"/>';  // the thigh's top light
  inner += '<path d="' + CR([[-38, -185], [-30, -130], [-14, -60], [8, 10], [22, 90], [30, 160]], false) + '" stroke="' + LEGL + '" stroke-width="16" fill="none" opacity=".8" filter="url(#dksoft)"/>'; // shin edge light
  inner += '<path d="' + CR([[84, -110], [88, -40], [86, 40], [96, 110], [112, 150]], false) + '" stroke="' + LEGD + '" stroke-width="40" fill="none" opacity=".55" filter="url(#dksoft)"/>'; // calf in shade
  inner += '<path d="' + CR([[70, -130], [140, -118], [200, -110]], false) + '" stroke="' + LEGD + '" stroke-width="30" fill="none" opacity=".55" filter="url(#dksoft)"/>'; // under the thigh
  inner += vol(NEAR, 'dkv');
  // the knee: darkened patch (o.dark), the kneecap's rim, the soft fold above it
  if (dk) inner += ell(-30, -172, 56 + dk * 6, 52 + dk * 6, 'url(#dkdark)', ' opacity="' + f(dk) + '"') + ell(-26, -176, 34, 30, DARKK, ' opacity="' + f(dk * .25) + '" filter="url(#dksoft)"');
  inner += line([[-56, -200], [-40, -214], [-12, -212], [6, -192], [2, -160], [-16, -146], [-40, -150]], LEGD, 2.2, ' opacity=".7"');
  inner += line([[-50, -196], [-34, -206], [-14, -204]], LEGL, 3, ' opacity=".8"');
  if (dk > .2 || dry) { // fine creases and dryness on the knee skin
    for (var i = 0; i < 9; i++) { var yy = -204 + i * 8, w = 22 - Math.abs(i - 4) * 3; inner += line([[-34 - w, yy + 2], [-30, yy - 2], [-26 + w, yy + 1]], '#3a2216', 1, ' opacity="' + f(.18 + dry * .35) + '"'); } }
  if (dry) for (i = 0; i < 26; i++) { var fx = -70 + rnd(i * 3) * 80, fy = -220 + rnd(i * 5) * 90; inner += '<path d="M' + f(fx) + ' ' + f(fy) + ' l' + f(5 + rnd(i) * 6) + ' -2 l-2 4 z" fill="#f6efe6" opacity="' + f(dry * .85) + '" stroke="#b49a86" stroke-width=".6"/>'; }
  if (o.shine) inner += ell(-36, -196, 30, 12, '#fff', ' opacity="' + f(o.shine * .6) + '" filter="url(#dksoft)"') + ell(10, -40, 8, 60, '#fff', ' opacity="' + f(o.shine * .35) + '" filter="url(#dksoft)"');
  // ankle bone, heel, achilles, arch, toes and nails of the near foot
  inner += line([[88, 104], [100, 96], [108, 104]], LEGD, 2, ' opacity=".8"') + line([[112, 128], [118, 146], [116, 160]], LEGD, 2, ' opacity=".6"');
  inner += line([[30, 236], [56, 224], [80, 206], [92, 186]], LEGD, 2, ' opacity=".55"');
  inner += line([[18, 236], [22, 244]], INK, 1.2) + line([[30, 240], [34, 248]], INK, 1.2) + line([[42, 244], [45, 251]], INK, 1.2);
  inner += ell(12, 236, 6, 4, '#f4d6c6', ' stroke="' + INK + '" stroke-width="1"');
  out += solid(NEAR, LEG, 0) + clipTo(NEAR, inner) + '<path d="' + CR(NEAR, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // denim shorts over the end of the thigh: hem with double stitching, a fold
  var SH = [[150, -300], [330, -300], [330, -60], [150, -86], [138, -180]];
  out += polyS(SH, DENIM, 2.2) + '<path d="' + PL(SH) + '" fill="url(#dkh)" opacity=".35"/>' + line([[146, -100], [142, -180], [150, -258]], '#e0c07a', 1.6, ' stroke-dasharray="5 4"') + line([[156, -104], [152, -180], [160, -256]], '#e0c07a', 1.2, ' stroke-dasharray="5 4"') +
    line([[170, -220], [190, -170], [184, -120]], DENIMD, 2.4, ' opacity=".8"');
  // a slow sway from the hip, so the leg is alive
  return place(x, y, s, G('rotate(' + f(Math.sin(t * .9) * .8) + ' 180 -170)', out));
}

// ════════ 2. KNEELING ON THE FLOOR, side view (after a photo of a woman kneeling on a wooden floor, img/kneel-wood.jpg):
//  thigh down from the shorts to the knee resting on the tiles, the shin lying back along the floor, the foot turned sole-up
//  with the toes on the floor. Inner detail: kneecap bulge, the crease behind the knee where thigh meets calf, calf in shade,
//  ankle bone, heel, toes. o.press 0..1 the pressure glow and squash at the knee, o.dark knee darkening, o.cushion 0..1 a
//  cushion slides under the knee and the leg rides on it (o.cushion=1). Floor of tiles with grout lines. ══
function kneel(x, y, s, o) {
  o = o || {}; var t = now(), out = "", cu = o.cushion || 0, lift = -cu * 38, pr = o.press || 0, dk = o.dark || 0;
  // the floor: tiles in shallow perspective
  out += '<rect x="-340" y="0" width="680" height="200" fill="url(#dkfloor)"/>' + line([[-340, 0], [340, 0]], INK, 2);
  for (var i = -6; i <= 6; i++) out += line([[i * 70, 0], [i * 110, 200]], TILED, 2, ' opacity=".9"');
  [40, 95, 160].forEach(function (yy) { out += line([[-340, yy], [340, yy]], TILED, 2, ' opacity=".9"'); });
  out += '<rect x="-340" y="0" width="680" height="200" fill="url(#dkh)" opacity=".25"/>';
  // a soft shadow under the shin
  out += ell(20, 4 + lift * .2, 200, 10, '#2a2016', ' opacity=".18" filter="url(#dksoft)"');
  if (cu) { // the cushion: plump, with a piped seam, buttons and a soft shade
    var cx = -150 + (1 - cu) * -260, CU = [[cx - 90, -6], [cx - 70, -46], [cx, -54], [cx + 70, -46], [cx + 92, -6], [cx + 70, 6], [cx, 10], [cx - 70, 6]];
    out += solid(CU, CUSH, 2.2) + line([[cx - 84, -24], [cx, -32], [cx + 86, -24]], CUSHD, 2, ' stroke-dasharray="3 4"') + circ(cx, -30, 4, CUSHD, 1.2) + hatchBand([[cx - 60, 4], [cx, 8], [cx + 60, 4]], 10, .6); }
  // the leg (local: knee at -170,-6; hip/shorts top right; foot to the right)
  var L = [[150, -330], [110, -300], [90, -268], [10, -210], [-70, -150], [-140, -96], [-186, -54], [-200, -28], [-192, -6], [-170, 0], [-110, 2], [-30, 0], [60, -2],
    [140, -6], [196, -10], [236, -8], [268, -2], [290, -4], [298, -14], [286, -30], [262, -66], [244, -100], [226, -118], [196, -116], [150, -100],
    [100, -88], [60, -86], [20, -94], [70, -150], [130, -196], [176, -230], [200, -262], [230, -300], [250, -330]];
  var sq = pr * 4;
  L = L.map(function (p) { return [p[0], p[1] + lift + (p[0] < -120 && p[1] > -40 ? sq * (p[1] > -10 ? -1 : 0) : 0)]; });
  var inner = '<rect x="-260" y="-340" width="600" height="380" fill="' + LEG + '"/>';
  inner += '<path d="' + CR([[140, -280], [40, -214], [-60, -150], [-150, -88]].map(function (p) { return [p[0], p[1] + lift]; }), false) + '" stroke="' + LEGL + '" stroke-width="30" fill="none" opacity=".75" filter="url(#dksoft)"/>';
  inner += '<path d="' + CR([[-120, -6], [0, -10], [120, -14], [220, -16]].map(function (p) { return [p[0], p[1] + lift]; }), false) + '" stroke="' + LEGD + '" stroke-width="22" fill="none" opacity=".55" filter="url(#dksoft)"/>';
  inner += '<path d="' + CR([[40, -96], [120, -100], [200, -110]].map(function (p) { return [p[0], p[1] + lift]; }), false) + '" stroke="' + LEGD + '" stroke-width="26" fill="none" opacity=".5" filter="url(#dksoft)"/>';
  inner += vol(L, 'dkv');
  if (dk) inner += ell(-176, -26 + lift, 48, 44, 'url(#dkdark)', ' opacity="' + f(dk) + '"');
  if (pr) inner += ell(-178, -6 + lift, 46 + pr * 10, 26, 'url(#dkpress)', ' opacity="' + f(pr * (.8 + .2 * Math.sin(t * 6))) + '"');
  // kneecap, the crease where the thigh rests on the calf, ankle bone, heel, toes
  inner += line([[-186, -60], [-196, -36], [-190, -16]].map(function (p) { return [p[0], p[1] + lift]; }), LEGD, 2.2, ' opacity=".7"');
  inner += line([[20, -94], [-20, -66], [-60, -48]].map(function (p) { return [p[0], p[1] + lift]; }), INK, 1.8, ' opacity=".7"');
  inner += line([[214, -46], [226, -54], [236, -46]].map(function (p) { return [p[0], p[1] + lift]; }), LEGD, 2, ' opacity=".8"');
  [[276, -6], [284, -10], [290, -16]].forEach(function (p) { inner += line([[p[0] - 6, p[1] + lift - 4], [p[0], p[1] + lift + 2]], INK, 1.1); });
  out += solid(L, LEG, 0) + clipTo(L, inner) + '<path d="' + CR(L, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the shorts at the hip
  var SH = [[84, -520], [300, -520], [262, -286], [200, -262], [140, -270], [96, -298]].map(function (p) { return [p[0], p[1] + lift]; });
  out += polyS(SH, DENIM, 2.2) + line([[100, -292], [140, -264], [200, -256], [258, -280]].map(function (p) { return [p[0], p[1] + lift]; }), '#e0c07a', 1.6, ' stroke-dasharray="5 4"');
  if (pr) { // pressure arrows down onto the knee
    out += G('translate(0 ' + f(Math.sin(t * 4) * 3) + ')', line([[-176, -170 + lift], [-176, -104 + lift]], ORANGE, 6) + '<path d="M-190 ' + f(-110 + lift) + ' L-176 ' + f(-86 + lift) + ' L-162 ' + f(-110 + lift) + ' Z" fill="' + ORANGE + '"/>');
  }
  return place(x, y, s, out);
}

// ════════ 3. THE SKIN IN SECTION (after labelled diagrams of the epidermis, img/skin-layers.jpg, and standard histology):
//  a block cut through the skin, top face showing the surface's fine lines, front face showing, from the top: the horny layer
//  (flat dead cells without nuclei, stacked like shingles), the granular layer (flattened cells with dark granules), the
//  spiny layer (many-sided cells, each nucleus with a brown melanin cap on its sunny side), the basal layer (one row of tall
//  cells on the wavy border) with the melanocytes (dark cells whose branches reach up between the others, packed with melanin
//  grains), then the dermis (pink, wavy collagen, a capillary loop in each papilla).
//  o.thick 0..1 the horny layer thickens; o.mel 0..1 melanin caps; o.active 0..1 melanocytes busy (bigger, more grains,
//  grains travelling up the branches); o.rub 0..1 friction arrows on the surface; o.dry 0..1 flakes lifting; o.renew 0..1
//  cells climbing; o.tone 0..1 skin tone (more melanin, same melanocytes); o.light 0..1 light rays on the surface. ══
function skinCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = 260, th = o.thick || 0, mel = o.mel == null ? .5 : o.mel, act = o.active || 0, tone = o.tone == null ? .4 : o.tone;
  var top = -210, hc = 22 + th * 62, gTop = top + hc, gH = 22, sTop = gTop + gH;
  function jy(xx) { return 90 + Math.sin(xx * .028 + .6) * 26; }        // the wavy border (rete ridges and papillae)
  var J = []; for (var xx = -W; xx <= W; xx += 12) J.push([xx, jy(xx)]);
  // the top face of the block (perspective strip) with the surface's fine lines
  var TF = [[-W, top], [-W + 70, top - 50], [W + 70, top - 50], [W, top]];
  out += polyS(TF, th > .4 ? '#d9b994' : '#f0d3b8', 2);
  for (var i = 0; i < 14; i++) out += line([[-W + 10 + i * 38, top - 2], [-W + 60 + i * 38, top - 48]], '#b88d6c', 1, ' opacity=".5"');
  for (i = 0; i < 5; i++) out += line([[-W + 20 + i * 14, top - 10 - i * 8], [W + 20 + i * 14, top - 10 - i * 8]], '#b88d6c', .8, ' opacity="' + f(.25 + th * .4) + '"');
  // the right face of the block
  var RF = [[W, top], [W + 70, top - 50], [W + 70, 190], [W, 240]];
  out += polyS(RF, DERMD, 2) + clipD(PL(RF), '<rect x="' + W + '" y="' + (top - 60) + '" width="80" height="' + (hc + 60) + '" fill="' + CORND + '"/><rect x="' + W + '" y="' + f(top + hc - 30) + '" width="80" height="' + f(jy(W) - top - hc + 30) + '" fill="' + SPIND + '"/><rect x="' + W + '" y="' + (top - 60) + '" width="80" height="340" fill="url(#dkh)" opacity=".6"/>');
  // front face: the dermis first
  var FF = [[-W, top], [W, top], [W, 240], [-W, 240]], dermis = '<rect x="-' + W + '" y="0" width="' + (2 * W) + '" height="260" fill="url(#dkderm)"/>';
  for (i = 0; i < 18; i++) { var yy = 120 + i * 7, pts = []; for (var k = 0; k <= 12; k++) pts.push([-W + k * 44, yy + Math.sin(k * 1.3 + i) * 5]); dermis += line(pts, DERMD, 1.6, ' opacity=".55"'); }
  for (xx = -W + 30; xx < W; xx += 224 / 2) { var px = xx; // capillary loops in the papillae (where the border rises)
    var pk = Math.round(((-.6 + Math.PI * 1.5) / .028 - 0) / 1); }
  [-198, 26, 250 - 224 * 2 + 224, -198 + 224 * 2].forEach(function (cx0) { var cy = jy(cx0); dermis += line([[cx0 - 10, 240], [cx0 - 8, cy + 30], [cx0, cy + 12], [cx0 + 8, cy + 30], [cx0 + 10, 240]], CAP, 3, ' opacity=".8"'); });
  // the epidermis region above the border
  var EP = [[-W, top]].concat([[W, top]], J.slice().reverse()), epi = "";
  epi += '<rect x="-' + W + '" y="' + top + '" width="' + (2 * W) + '" height="330" fill="' + SPIN + '"/>';
  // spiny cells: rows of many-sided cells with nuclei and melanin caps
  var rowH = 34, mCap = mel * (.5 + tone);
  for (var r = 0; r < 12; r++) { var cyR = sTop + 18 + r * rowH; if (cyR > 140) break;
    for (k = 0; k < 18; k++) { var cxC = -W - 10 + k * 32 + (r % 2 ? 16 : 0) + (rnd(r * 31 + k) - .5) * 6, cyC = cyR + (rnd(r * 17 + k) - .5) * 6;
      if (cyC > jy(cxC) - 30) continue;
      var poly = []; for (var a = 0; a < 6; a++) { var an = a / 6 * Math.PI * 2 + .5, rr = 17 + (rnd(r * 7 + k * 3 + a) - .5) * 4; poly.push([cxC + Math.cos(an) * rr, cyC + Math.sin(an) * rr * .92]); }
      epi += '<path d="' + CR(poly, true, .5) + '" fill="' + (rnd(r + k * 9) < .5 ? SPIN : '#f6dbc3') + '" stroke="' + SPIND + '" stroke-width="1.4"/>';
      epi += ell(cxC, cyC + 2, 6.5, 5.5, NUC, ' stroke="' + NUCD + '" stroke-width="1"');
      if (mCap > .05) epi += '<path d="M' + f(cxC - 9) + ' ' + f(cyC - 1) + ' Q' + f(cxC) + ' ' + f(cyC - 17) + ' ' + f(cxC + 9) + ' ' + f(cyC - 1) + ' Q' + f(cxC) + ' ' + f(cyC - 9) + ' ' + f(cxC - 9) + ' ' + f(cyC - 1) + ' Z" fill="' + MELC + '" opacity="' + f(Math.min(1, mCap * (1.2 - r * .06))) + '"/>';
    } }
  // basal cells: one row of tall cells standing on the border
  for (xx = -W + 6; xx < W; xx += 15) { var by = jy(xx), ang = Math.atan(Math.cos(xx * .028 + .6) * 26 * .028) * 57.3;
    epi += G('translate(' + f(xx) + ' ' + f(by - 14) + ') rotate(' + f(ang) + ')', '<rect x="-7" y="-15" width="14" height="30" rx="6" fill="' + BAS + '" stroke="' + SPIND + '" stroke-width="1.2"/>' + ell(0, 2, 4.5, 8, NUC) +
      (mCap > .05 ? '<path d="M-6 -6 Q0 -16 6 -6 Z" fill="' + MELC + '" opacity="' + f(Math.min(1, mCap * 1.3)) + '"/>' : '')); }
  // melanocytes (about one in ten basal cells): dark body with branches reaching up between the spiny cells
  [-210, -120, -30, 60, 150, 236].forEach(function (mx, n) { var my = jy(mx) - 12, sc = 1 + act * .25 + Math.sin(t * 3 + n) * act * .04, br = "";
    var arms = [[-50, -70], [-14, -96], [30, -84], [58, -46]];
    arms.forEach(function (d, j) { var p1 = [mx + d[0] * .5, my + d[1] * .55], p2 = [mx + d[0], my + d[1]];
      br += line([[mx, my], p1, p2], MELC, 5 - j * .3) + circ(p2[0], p2[1], 3.4, MELC);
      var ng = 3 + Math.round(act * 5); for (var g = 0; g < ng; g++) { var u = ((g / ng) + (act ? t * .35 : 0)) % 1, q = u < .5 ? [lerp(mx, p1[0], u * 2), lerp(my, p1[1], u * 2)] : [lerp(p1[0], p2[0], u * 2 - 1), lerp(p1[1], p2[1], u * 2 - 1)];
        br += circ(q[0] + 3, q[1], 2.1, MELL); } });
    epi += G('translate(' + f(mx) + ' ' + f(my) + ') scale(' + f(sc) + ') translate(' + f(-mx) + ' ' + f(-my) + ')', br + ell(mx, my, 15, 11, MELC, ' stroke="' + INK + '" stroke-width="1.4"') + ell(mx, my + 1, 6, 4.5, '#2b190b') +
      (act ? circ(mx, my, 22 + Math.sin(t * 4 + n) * 3, 'none', 0, ' stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(act * .5) + '"') : '')); });
  // granular layer: flattened cells with dark keratohyalin granules
  for (k = 0; k < 20; k++) { var gx = -W + k * 28 + 6; epi += '<rect x="' + f(gx) + '" y="' + f(gTop + 3) + '" width="26" height="' + (gH - 4) + '" rx="8" fill="' + GRAN + '" stroke="' + SPIND + '" stroke-width="1.2"/>';
    for (var g2 = 0; g2 < 5; g2++) epi += circ(gx + 4 + rnd(k * 7 + g2) * 18, gTop + 6 + rnd(k * 3 + g2) * 12, 1.5, '#6d4a2a'); }
  // horny layer: flat dead cells stacked like shingles, more rows when it thickens; flakes lifting when dry
  var nRow = Math.round(hc / 7);
  for (r = 0; r < nRow; r++) { var ry = top + 3 + r * (hc - 4) / nRow;
    for (k = 0; k < 11; k++) { var sx = -W - 20 + k * 52 + (r % 2 ? 26 : 0) + (rnd(r * 5 + k) - .5) * 10;
      epi += '<path d="M' + f(sx) + ' ' + f(ry + 3) + ' Q' + f(sx + 26) + ' ' + f(ry - 1.5) + ' ' + f(sx + 52) + ' ' + f(ry + 3) + ' Q' + f(sx + 26) + ' ' + f(ry + 6) + ' ' + f(sx) + ' ' + f(ry + 3) + ' Z" fill="' + (rnd(r * 9 + k) < .5 ? CORN : '#f5e5c2') + '" stroke="' + CORND + '" stroke-width="1"/>'; } }
  epi += '<rect x="-' + W + '" y="' + top + '" width="' + (2 * W) + '" height="330" fill="#7a4a2a" opacity="' + f(Math.max(0, tone - .4) * .45) + '"/>';
  if (th > .3) epi += '<rect x="-' + W + '" y="' + top + '" width="' + (2 * W) + '" height="' + f(hc) + '" fill="#8c6a40" opacity="' + f((th - .3) * .35) + '"/>';
  if (o.renew) for (k = 0; k < 4; k++) { var ax = -170 + k * 110, u2 = (t * .25 + k * .25) % 1, ay = lerp(70, top + 10, u2);
    epi += G('', line([[ax, 70], [ax, top + 14]], OLIVE, 3, ' stroke-dasharray="7 6" opacity=".7"') + '<path d="M' + (ax - 9) + ' ' + (top + 26) + ' L' + ax + ' ' + (top + 10) + ' L' + (ax + 9) + ' ' + (top + 26) + ' Z" fill="' + OLIVE + '"/>' + ell(ax, ay, 9, 7, NUC, ' stroke="' + INK + '" stroke-width="1.2" opacity=".9"')); }
  dermis = '<rect x="-' + W + '" y="0" width="' + (2 * W) + '" height="260" fill="url(#dkderm)"/>' + dermis;
  out += clipTo(FF, dermis + clipD(CR(J, false) + ' L' + W + ' ' + top + ' L-' + W + ' ' + top + ' Z', epi) + '<path d="' + CR(J, false) + '" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".75"/>' +
    '<rect x="-' + W + '" y="' + top + '" width="' + (2 * W) + '" height="460" fill="url(#dks)"/>');
  out += '<path d="M-' + W + ' ' + top + ' H' + W + ' V240 H-' + W + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // flakes lifting off a dry surface
  if (o.dry) for (k = 0; k < 9; k++) { var fx = -W + 20 + k * 58, lift = (Math.sin(t * 1.6 + k) * .5 + .5) * 6 * o.dry;
    out += '<path d="M' + f(fx) + ' ' + f(top) + ' Q' + f(fx + 18) + ' ' + f(top - 12 - lift) + ' ' + f(fx + 38) + ' ' + f(top - 6 - lift) + ' L' + f(fx + 30) + ' ' + f(top) + ' Z" fill="' + CORN + '" stroke="' + CORND + '" stroke-width="1.2"/>'; }
  // friction: arrows sliding both ways along the surface
  if (o.rub) { var sh2 = Math.sin(t * 6) * 26 * o.rub; out += G('translate(' + f(sh2) + ' 0)', line([[-120, top - 70], [120, top - 70]], ORANGE, 6) + '<path d="M120 ' + (top - 84) + ' L146 ' + (top - 70) + ' L120 ' + (top - 56) + ' Z" fill="' + ORANGE + '"/><path d="M-120 ' + (top - 84) + ' L-146 ' + (top - 70) + ' L-120 ' + (top - 56) + ' Z" fill="' + ORANGE + '"/>'); }
  // light: rays coming in, bouncing straight off a smooth surface, or scattering off a thick rough one
  if (o.light) { for (k = 0; k < 4; k++) { var lx = -150 + k * 90; out += line([[lx - 70, top - 160], [lx, top - 52]], '#e2a72b', 3, ' opacity=".9"');
      if (th < .4) out += line([[lx, top - 52], [lx + 70, top - 160]], '#e2a72b', 3, ' opacity=".9"');
      else out += line([[lx, top - 52], [lx + 30, top - 90]], '#e2a72b', 2, ' opacity=".45" stroke-dasharray="4 4"') + line([[lx, top - 52], [lx - 34, top - 80]], '#e2a72b', 2, ' opacity=".45" stroke-dasharray="4 4"'); } }
  return place(x, y, s, out);
}

// ════════ 4. THE LOOFAH (after a photo of a natural loofah, img/loofah.jpg): an oblong of tangled plant fibre, cut flat at
//  the ends, the fibres crossing in a net with dark holes between them; light on the top-left, shade bottom-right. ══
function loofah(x, y, s, rot, o) {
  o = o || {}; var out = "", LF = [[-120, -44], [-60, -54], [0, -56], [60, -54], [118, -46], [128, -10], [124, 30], [116, 50], [60, 56], [0, 58], [-60, 56], [-116, 50], [-128, 12], [-126, -24]];
  var net = '<rect x="-140" y="-70" width="280" height="140" fill="' + LOOF + '"/>';
  for (var i = 0; i < 90; i++) net += ell(-120 + rnd(i * 3) * 240, -48 + rnd(i * 7) * 96, 5 + rnd(i) * 7, 3 + rnd(i * 2) * 4, '#8a6a34', ' opacity=".55" transform="rotate(' + f(rnd(i * 5) * 180) + ' ' + f(-120 + rnd(i * 3) * 240) + ' ' + f(-48 + rnd(i * 7) * 96) + ')"');
  for (i = 0; i < 160; i++) { var x0 = -130 + rnd(i * 11) * 260, y0 = -56 + rnd(i * 13) * 112, a = rnd(i * 17) * Math.PI, L = 18 + rnd(i * 19) * 30;
    net += line([[x0, y0], [x0 + Math.cos(a) * L / 2, y0 + Math.sin(a) * L / 2 + 4], [x0 + Math.cos(a) * L, y0 + Math.sin(a) * L]], i % 3 ? '#f4e2b4' : LOOFD, 2.4 - (i % 3) * .5, ' opacity=".9"'); }
  out += solid(LF, LOOF, 0) + clipTo(LF, net + vol(LF, 'dkv') + hatchBand([[-110, 50], [0, 56], [116, 48]], 16, .6)) + '<path d="' + CR(LF, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  out += ell(-122, 4, 8, 44, LOOFD, ' stroke="' + INK + '" stroke-width="1.6" opacity=".9"');
  return place(x, y, s, out, rot);
}

// ════════ 5. PROPS: an umbrella (canopy panels, ribs, ferrule, J handle) for the «شمسية» analogy; a heel with a callus
//  (the near foot from the traced legs, the thick yellow pad on the heel, cracks); a lemon half (rind, pith, segments full of
//  juice sacs, seeds) and the sun; a jar of cream (glass, lid, label, a swirl); a week's calendar; a cushion; a ✗ / ✓ ══
function umbrella(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, n = 8;
  // canopy seen from the side, a little from below: a dome with 8 gores, the ribs ending in tips, a scalloped hem
  var hem = []; for (i = 0; i <= n; i++) { var a = Math.PI - i / n * Math.PI; hem.push([Math.cos(a) * 170, 20 + Math.sin(a) * 26]); }
  for (i = 0; i < n; i++) { var p1 = hem[i], p2 = hem[i + 1], m = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 - 12];
    out += '<path d="M0 -120 Q' + f(p1[0] * .55) + ' ' + f(-110 + Math.abs(p1[0]) * .1) + ' ' + f(p1[0]) + ' ' + f(p1[1]) + ' Q' + f(m[0]) + ' ' + f(m[1]) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + ' Q' + f(p2[0] * .55) + ' ' + f(-110 + Math.abs(p2[0]) * .1) + ' 0 -120 Z" fill="' + (i % 2 ? ORANGE : '#d9744a') + '" stroke="' + INK + '" stroke-width="2"/>'; }
  out += '<path d="M-170 20 Q-150 -120 0 -122 Q150 -120 170 20 Q0 50 -170 20 Z" fill="url(#dkv)" opacity=".85"/>';
  hem.forEach(function (p) { out += circ(p[0], p[1] + 2, 3, INK); });
  out += line([[0, -122], [0, -146]], INK, 5) + line([[0, -110], [0, 150], [3, 170], [20, 178], [36, 166]], '#5b3b22', 8);
  out += ell(0, 210, 120, 10, '#2a2016', ' opacity=".15" filter="url(#dksoft)"');
  if (o.sun) { out += circ(-170, -200, 30, '#f2c94c', 2); for (i = 0; i < 10; i++) { var a2 = i / 10 * 6.283 + t * .3; out += line([[-170 + Math.cos(a2) * 38, -200 + Math.sin(a2) * 38], [-170 + Math.cos(a2) * 52, -200 + Math.sin(a2) * 52]], '#e2a72b', 3); }
    for (i = 0; i < 4; i++) { var x0 = -130 + i * 40, u = (t * .8 + i / 4) % 1; out += line([[x0, -170], [lerp(x0, x0 + 60, u), lerp(-170, -100, u)]], '#e2a72b', 3, ' opacity=".85"'); }
    // shade under the canopy
    out += '<path d="M-150 30 L150 30 L110 200 L-110 200 Z" fill="#2a2016" opacity=".08"/>'; }
  return place(x, y, s, out);
}
function heelCallus(x, y, s, o) {
  o = o || {}; var out = "", F = LEGP.slice(62, 92), k = o.k == null ? 1 : o.k;
  F = F.concat([[90, 40], [60, 20]]);
  var inner = '<rect x="-60" y="0" width="200" height="300" fill="' + LEG + '"/>' + vol(F, 'dkv');
  var CL = [[96, 118], [118, 132], [124, 150], [116, 168], [96, 176], [86, 160], [88, 136]];
  inner += G('', '<path d="' + CR(CL, true) + '" fill="#e8c977" opacity="' + f(k) + '" stroke="#b18b39" stroke-width="1.6"/>' + line([[100, 140], [112, 150]], '#8d6a22', 1.4, ' opacity="' + f(k) + '"') + line([[98, 156], [108, 166]], '#8d6a22', 1.4, ' opacity="' + f(k) + '"'));
  out += solid(F, LEG, 0) + clipTo(F, inner) + '<path d="' + CR(F, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return place(x, y, s, out);
}
function lemon(x, y, s, o) {
  o = o || {}; var out = "", i, R = 110;
  out += ell(-90, -30, 110, 80, LEMON, ' stroke="' + INK + '" stroke-width="2.4"') + ell(-90, -30, 110, 80, 'url(#dkv)') + ell(-200, -30, 14, 9, LEMOND, ' stroke="' + INK + '" stroke-width="2"');
  for (i = 0; i < 40; i++) out += circ(-150 + rnd(i) * 120, -80 + rnd(i * 3) * 100, 1.4, LEMOND, 0, ' opacity=".7"');
  out += circ(60, 20, R, LEMON, 2.6) + circ(60, 20, R - 10, '#fbf3d8', 0) + circ(60, 20, R - 14, '#f7e7a8', 0);
  for (i = 0; i < 10; i++) { var a1 = i / 10 * 6.283 + .04, a2 = (i + 1) / 10 * 6.283 - .04, r1 = 10, r2 = R - 18;
    var seg = [[60 + Math.cos(a1) * r1, 20 + Math.sin(a1) * r1], [60 + Math.cos(a1) * r2, 20 + Math.sin(a1) * r2], [60 + Math.cos((a1 + a2) / 2) * (r2 + 2), 20 + Math.sin((a1 + a2) / 2) * (r2 + 2)], [60 + Math.cos(a2) * r2, 20 + Math.sin(a2) * r2], [60 + Math.cos(a2) * r1, 20 + Math.sin(a2) * r1]];
    var sacs = ""; for (var j = 0; j < 14; j++) { var rr = 22 + rnd(i * 20 + j) * 60, aa = lerp(a1, a2, .15 + rnd(i * 30 + j) * .7); sacs += ell(60 + Math.cos(aa) * rr, 20 + Math.sin(aa) * rr, 6, 2.5, '#fff6c2', ' opacity=".8" transform="rotate(' + f(aa * 57.3) + ' ' + f(60 + Math.cos(aa) * rr) + ' ' + f(20 + Math.sin(aa) * rr) + ')"'); }
    out += '<path d="' + CR(seg, true, .3) + '" fill="#f6d64e" stroke="#e9d9a0" stroke-width="2.5"/>' + sacs; }
  out += ell(84, 2, 7, 4, '#f3ecd2', ' stroke="' + INK + '" stroke-width="1.2"') + ell(40, 46, 7, 4, '#f3ecd2', ' stroke="' + INK + '" stroke-width="1.2"');
  out += circ(60, 20, R, 'url(#dks)', 0) + '<circle cx="60" cy="20" r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  return place(x, y, s, out);
}
function sun(x, y, s) { var t = now(), out = '<circle r="70" fill="url(#dkglow)"/>' + circ(0, 0, 38, '#f2c94c', 2.4) + circ(0, 0, 38, 'url(#dkv)', 0);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283 + t * .25; out += line([[Math.cos(a) * 48, Math.sin(a) * 48], [Math.cos(a) * 66, Math.sin(a) * 66]], '#e2a72b', 4); } return place(x, y, s, out); }
function jar(x, y, s, o) {
  o = o || {}; var out = "";
  var J = [[-80, -40], [80, -40], [86, -30], [86, 70], [74, 86], [-74, 86], [-86, 70], [-86, -30]];
  out += ell(0, 90, 96, 12, '#2a2016', ' opacity=".18" filter="url(#dksoft)"');
  out += '<path d="' + CR(J, true, .4) + '" fill="url(#dkjar)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<rect x="-70" y="0" width="140" height="58" rx="8" fill="#f6efe2" stroke="' + INK + '" stroke-width="1.6"/>' + txt(0, 28, 'يوريا', 22, OLIVE) + txt(0, 50, 'لاكتيك أسيد', 14, INK, 700);
  out += ell(0, -40, 80, 14, '#fbfbf7', ' stroke="' + INK + '" stroke-width="2"') + '<path d="M-40 -44 Q-10 -70 10 -52 Q24 -40 4 -36 Q-20 -34 -40 -44 Z" fill="#fff" stroke="#c9c2b4" stroke-width="1.4"/>';
  out += ell(-56, 30, 6, 40, '#fff', ' opacity=".55"');
  // the lid, set aside
  out += G('translate(150 66) rotate(-8)', ell(0, 0, 80, 16, '#7fa3a6', ' stroke="' + INK + '" stroke-width="2"') + '<rect x="-80" y="-26" width="160" height="26" fill="#7fa3a6" stroke="' + INK + '" stroke-width="2"/>' + ell(0, -26, 80, 16, '#a6c4c6', ' stroke="' + INK + '" stroke-width="2"') + ell(-30, -30, 20, 4, '#fff', ' opacity=".5"'));
  return place(x, y, s, out);
}
function drop(x, y, r, col) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]];
  return '<path d="' + CR(p, true, .6) + '" fill="' + (col || '#7fb3d5') + '" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="' + f(x - r * .3) + '" cy="' + f(y - r * .2) + '" rx="' + f(r * .22) + '" ry="' + f(r * .4) + '" fill="#fff" opacity=".7"/>'; }
function calendar(x, y, s, o) {
  o = o || {}; var out = "", days = ['السبت', 'الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة'], on = o.on || [1, 4];
  out += '<rect x="-250" y="-90" width="500" height="190" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-250" y="-90" width="500" height="44" rx="12" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' + txt(0, -60, 'الأسبوع', 22, '#fbf8f1');
  for (var i = 0; i < 4; i++) out += circ(-180 + i * 120, -90, 7, '#fbf8f1', 2);
  days.forEach(function (d, i) { var cx = 214 - i * 71; out += '<rect x="' + (cx - 32) + '" y="-36" width="64" height="120" rx="6" fill="' + (on.indexOf(i) >= 0 ? '#f0e6c8' : '#fbf8f1') + '" stroke="#c9bda4" stroke-width="1.4"/>' + txt(cx, -14, d, 13, INK, 700);
    if (on.indexOf(i) >= 0) out += '<path d="M' + (cx - 16) + ' 36 L' + (cx - 4) + ' 52 L' + (cx + 20) + ' 16" stroke="' + OLIVE + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; });
  return place(x, y, s, out);
}
function mark(x, y, s, ok) { return place(x, y, s, circ(0, 0, 34, ok ? OLIVE : '#b2322a', 2.4) + (ok ? '<path d="M-15 0 L-4 13 L17 -12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')); }

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, LEG: LEG, DARKK: DARKK }, legs: legs, kneel: kneel, skinCut: skinCut,
  loofah: loofah, umbrella: umbrella, heelCallus: heelCallus, lemon: lemon, sun: sun, jar: jar, drop: drop, calendar: calendar, mark: mark,
  line: line, place: place, clipTo: clipTo, ell: ell, circ: circ, G: G, LEGP: LEGP };
})();
