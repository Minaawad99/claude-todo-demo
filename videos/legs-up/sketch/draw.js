/* «رفع الرجلين بعد العلاقة» — the episode's drawings, in the «اسكتش» hand (the «البروتين» look): helpers from videos/keratin-hair/sketch/draw.js, the parts traced from the real pictures in refs/SOURCES.md. */
var LU = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="luh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="luhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="luv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="lus" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="luin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="lumet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="lumetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="lupad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="lucu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="luiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="luscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="luskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="lufade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="lulidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="luglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="lusol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="lufadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="lusoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="lublur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  if (closed && pts.length <= 5 && tens == null) return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z";   // boxes keep their corners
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
function clipTo(pts, inner) { var id = "luc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "luc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#luh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'luv') + ')" stroke="none"/>' + (id === 'luin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#lusol)"/>'); }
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

// ═══════════ «رفع الرجلين بعد العلاقة» — the episode's own drawings (refs/SOURCES.md) ═══════════
var UT = "#e9a2a0", UTD = "#c7706f", UTL = "#f6c9c4", MYO = "#d9837f", CAV = "#b8434a", CAVD = "#8f2b33", ENDO = "#f2b3b0",
    TUBE = "#cf6a6c", TUBED = "#a9474d", OVA = "#f3ece2", OVAD = "#d9cbb8", VAG = "#d77f80", MUCUS = "#d6ecf4", MUCUSD = "#8fb6c8",
    WOOD = "#a8744a", WOODD = "#7a5233", WOODL = "#c99a6c", WALL = "#e6dcc4", WALLD = "#cfc2a4", NIGHT = "#2c3b5a", NIGHTD = "#1b2540";
var MORE_DEFS = '<defs>' +
  '<radialGradient id="luglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset=".5" stop-color="#ffd27a" stop-opacity=".3"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="lusky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2747"/><stop offset="1" stop-color="#3d5279"/></linearGradient>' +
  '<linearGradient id="luglassv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".08"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset=".92" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>' +
  '<linearGradient id="lujuice" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6b13c"/><stop offset=".45" stop-color="#f39a1f"/><stop offset="1" stop-color="#c96f10"/></linearGradient>' +
  '<linearGradient id="lusand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efcf8c"/><stop offset="1" stop-color="#c99a4a"/></linearGradient>' +
  '<radialGradient id="lumucus" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".6" stop-color="#d6ecf4" stop-opacity=".7"/><stop offset="1" stop-color="#9cc3d4" stop-opacity=".8"/></radialGradient>' +
  '<linearGradient id="lufloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5f3e"/><stop offset="1" stop-color="#6b4529"/></linearGradient>' +
  '</defs>';

function mirror(pts, cx) { return pts.map(function (p) { return [2 * cx - p[0], p[1]]; }); }
function offset(pts, d) { // a parallel polyline (d > 0 = left of travel)
  return pts.map(function (p, i) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, dd = typeof d === "function" ? d(i / (pts.length - 1)) : d; return [p[0] - dy / L * dd, p[1] + dx / L * dd]; }); }
function ribbon(pts, w0, w1) { // a tapered tube outline round a centreline
  var A = offset(pts, function (u) { return lerp(w0, w1, u) / 2; }), B = offset(pts, function (u) { return -lerp(w0, w1, u) / 2; });
  return A.concat(B.reverse()); }
function star4(x, y, r, col) { return '<path d="M' + f(x) + ' ' + f(y - r) + ' L' + f(x + r * .22) + ' ' + f(y - r * .22) + ' L' + f(x + r) + ' ' + f(y) + ' L' + f(x + r * .22) + ' ' + f(y + r * .22) + ' L' + f(x) + ' ' + f(y + r) + ' L' + f(x - r * .22) + ' ' + f(y + r * .22) + ' L' + f(x - r) + ' ' + f(y) + ' L' + f(x - r * .22) + ' ' + f(y - r * .22) + ' Z" fill="' + (col || "#fff6d8") + '"/>'; }

// ── a sperm (after micrographs: an oval head flattened like a paddle, the acrosome cap on its front 2/3, a short thicker
//    midpiece, then a long tail ~10× the head, beating in a travelling wave). Local: head at (0,0) pointing +x, length 1 = 100 units.
function sperm(x, y, s, ang, ph, o) {
  o = o || {}; var out = "", N = 18, pts = [], amp = o.still ? 0 : 7;
  for (var i = 0; i <= N; i++) { var u = i / N, xx = -14 - u * 92; pts.push([xx, Math.sin(u * 7 - ph * 6) * amp * Math.pow(u, .8)]); }
  var col = o.col || "#f5efe6", dk = o.dark || "#6a5a52";
  out += '<path d="' + CR(pts, false) + '" stroke="' + INK + '" stroke-width="' + f(3.4 / Math.max(s, .3) * .5 + 1.2) + '" fill="none" stroke-linecap="round" opacity=".85"/>';
  out += '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".9"/>';
  out += '<path d="M-6 0 L-16 0" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M-6 0 L-16 0" stroke="#d9c7b6" stroke-width="2.6" stroke-linecap="round"/>';
  out += '<ellipse cx="2" cy="0" rx="9" ry="6" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' +
         '<path d="M3 -5.6 C10 -5 12 -2 11 0 C12 2 10 5 3 5.6 C6 3 6 -3 3 -5.6 Z" fill="#c9dbe6" opacity=".9"/>' +
         '<ellipse cx="-1" cy="-2" rx="3.5" ry="1.6" fill="#fff" opacity=".8"/><ellipse cx="1" cy="2" rx="6" ry="2.4" fill="' + dk + '" opacity=".18"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang * 57.2958) + ') scale(' + f(s) + ')"' + (o.op != null ? ' opacity="' + f(o.op) + '"' : '') + '>' + out + '</g>';
}

// ── the big close-up sperm for the science circle: head with nucleus and acrosome cap, neck, the midpiece wrapped in a
//    helix of mitochondria, principal piece with its fibrous sheath rings, end piece. Pointing +x, about 560 units long.
function spermBig(x, y, s, ph) {
  var out = "", N = 40, pts = [];
  for (var i = 0; i <= N; i++) { var u = i / N; pts.push([-70 - u * 430, Math.sin(u * 6.5 - ph * 5) * 26 * Math.pow(u, .9)]); }
  var tail = ribbon(pts, 15, 2.5);
  out += solid(tail, "#efe6da", 2.2, "lus");
  for (i = 2; i < N - 4; i += 2) { var p = pts[i], q = pts[i + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]), w = lerp(15, 2.5, i / N) / 2; out += '<path d="M' + f(p[0] - Math.sin(a) * w) + ' ' + f(p[1] + Math.cos(a) * w) + ' L' + f(p[0] + Math.sin(a) * w) + ' ' + f(p[1] - Math.cos(a) * w) + '" stroke="#b5a593" stroke-width="1.3"/>'; }
  var mid = [[-30, -11], [-70, -10], [-76, 0], [-70, 10], [-30, 11], [-24, 0]];
  out += solid(mid, "#e7c9a8", 2.2);
  for (i = 0; i < 12; i++) { var xx = -32 - i * 3.6; out += '<path d="M' + f(xx) + ' -10 C' + f(xx - 3) + ' -4 ' + f(xx - 3) + ' 4 ' + f(xx) + ' 10" stroke="#b07a4e" stroke-width="2.2" fill="none"/>'; }
  out += '<path d="M-30 -7 L-14 -5 L-14 5 L-30 7 Z" fill="#dcc8b2" stroke="' + INK + '" stroke-width="1.8"/>';
  var head = [[-14, 0], [-10, -20], [10, -30], [40, -32], [64, -24], [76, -8], [78, 0], [76, 8], [64, 24], [40, 32], [10, 30], [-10, 20]];
  out += solid(head, "#f4ede4", 2.4);
  var acro = [[18, -30], [44, -32], [66, -24], [77, -8], [78, 0], [77, 8], [66, 24], [44, 32], [18, 30], [34, 18], [40, 0], [34, -18]];
  out += shape(acro, "#bcd6e5", 0, ' opacity=".9"') + vol(acro, "lus") + line([[18, -30], [34, -18], [40, 0], [34, 18], [18, 30]], "#4a6f8a", 1.6);
  out += shape([[-2, -14], [14, -20], [28, -14], [30, 0], [28, 14], [14, 20], [-2, 14], [-6, 0]], "#9c8b80", 1.2, ' opacity=".45"');
  for (i = 0; i < 14; i++) out += '<circle cx="' + f(2 + rnd(i) * 24) + '" cy="' + f(-12 + rnd(i * 3) * 24) + '" r="1.6" fill="#5b4b42" opacity=".45"/>';
  out += '<ellipse cx="30" cy="-18" rx="20" ry="5" fill="#fff" opacity=".7" transform="rotate(-10 30 -18)"/>';
  return place(x, y, s, out);
}

// ═══ THE UTERUS, TUBES AND OVARIES, front cut (traced from the coronal diagram, img/female-reproductive-system-diagram).
//  Drawn in the diagram's own pixels (x 230..1206, y 190..990, midline x 718), then placed: (x, y) = where the cervix's
//  external os goes, s = scale.
//  o.sperm: count of sperm drawn · o.k: 0..1 how far the race has gone (vagina → cervix → cavity → tubes)
//  o.squeeze 0..1: uterine contraction (walls pull in, arrows up) · o.mucus: channels in the cervical canal
//  o.pool 0..1: the semen pool in the vagina · o.egg: an egg in the right tube · o.flag: a finish flag at the tube end
//  o.fade: fraction of early sperm drawn faded (the odd fact) · o.reservoir: sperm resting in the cervical crypts
var MX = 718;
var UOUT = [[718, 312], [676, 315], [636, 322], [600, 333], [578, 346], [566, 366], [570, 400], [568, 440], [566, 480], [566, 520], [572, 566], [592, 606],
  [616, 642], [630, 680], [628, 712], [616, 732], [622, 760], [632, 800], [646, 846], [660, 892], [666, 940], [668, 984], [700, 980], [736, 980], [768, 986],
  [768, 940], [774, 892], [788, 846], [804, 800], [814, 760], [820, 732], [808, 712], [806, 680], [820, 642], [844, 606], [864, 566], [870, 520],
  [870, 480], [868, 440], [866, 400], [870, 366], [858, 346], [836, 333], [800, 322], [760, 315]];
var ULEN = [[612, 404], [660, 414], [718, 418], [776, 414], [824, 404], [818, 460], [796, 522], [766, 576], [738, 610], [718, 620], [698, 610], [670, 576], [640, 522], [618, 460]];
var UCAV = [[630, 420], [672, 428], [718, 431], [764, 428], [806, 420], [796, 466], [778, 520], [752, 566], [730, 594], [718, 602], [706, 594], [684, 566], [658, 520], [640, 466]];
var FUND = [[606, 352], [660, 349], [718, 348], [776, 349], [830, 352], [822, 380], [790, 398], [718, 404], [646, 398], [614, 380]];
var TUBEC = [[590, 350], [566, 304], [532, 262], [488, 246], [442, 240], [402, 220], [362, 202], [320, 204], [282, 232], [260, 284], [256, 344], [266, 404], [282, 452], [296, 488]];
var OVAR = [[393, 404], [371, 409], [349, 415], [330, 429], [322, 449], [318, 472], [318, 494], [332, 511], [352, 522], [374, 524], [395, 530], [412, 529], [434, 523], [452, 508], [469, 490], [462, 466], [449, 450], [441, 430], [425, 414], [405, 404]];
// the race path, vagina → canal → cavity → horn → tube (left; the right one is its mirror)
var RACE = [[718, 960], [718, 880], [718, 800], [718, 740], [718, 680], [718, 610], [700, 540], [660, 460], [612, 400], [590, 350]].concat(TUBEC.slice(1, 8));
function canal(t, o) { // the cervical canal: wavy walls with the palm-leaf folds (plicae palmatae), mucus strands when fertile
  var L = [], R = [], i, out = "";
  for (i = 0; i <= 16; i++) { var y = 602 + i * 10.6, w = 7 + Math.sin(i * 1.7) * 3 + (i > 13 ? (i - 13) * 2 : 0); L.push([MX - w, y]); R.push([MX + w, y]); }
  var C = L.concat(R.slice().reverse());
  out += shape(C, o.mucus ? "#cfe6ef" : CAV, 1.6);
  if (o.mucus) for (i = -1; i <= 1; i++) out += line([[MX + i * 3.5, 604], [MX + i * 4.5, 660], [MX + i * 3.5, 720], [MX + i * 4, 770]], MUCUSD, 1, ' opacity=".8"');
  for (i = 1; i < 16; i++) { var y2 = 602 + i * 10.6; out += line([[MX - 26, y2 - 6], [MX - 12, y2 + 1], [MX - 9, y2 + 2]], UTD, 1.4, ' opacity=".75"') + line([[MX + 26, y2 - 6], [MX + 12, y2 + 1], [MX + 9, y2 + 2]], UTD, 1.4, ' opacity=".75"'); }
  return out;
}
function repro(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, sq = o.squeeze || 0, br = Math.sin(t * 1.6) * 1.2;
  // broad ligament shadow behind, the round ligaments, the uterine arteries along the sides
  
  // ovarian ligaments (pale bands from the ovary to the uterus)
  [0, 1].forEach(function (sd) { var lg = [[462, 476], [512, 468], [572, 458]]; if (sd) lg = mirror(lg, MX);
    out += solid(ribbon(lg, 22, 14), "#f1e6da", 1.8, "lus") + line(lg, "#d8c4ae", 1.2); });
  // tubes: isthmus thin by the uterus, ampulla wide, infundibulum and the fimbriae fringing the ovary
  [0, 1].forEach(function (sd) { var c = sd ? mirror(TUBEC, MX) : TUBEC, rb = ribbon(c, 16, 34);
    out += solid(rb, TUBE, 2.2) + hatchBand(offset(c, sd ? -8 : 8).slice(3), 7, .5);
    out += line(c.slice(1), "#f0a3a2", 5, ' opacity=".55"') + line(c.slice(2), TUBED, 1.4, ' opacity=".7" stroke-dasharray="6 7"');
    for (var k = 2; k < c.length - 1; k++) { var p = c[k], q = c[k + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]); out += '<path d="M' + f(p[0] - Math.sin(a) * 9) + ' ' + f(p[1] + Math.cos(a) * 9) + ' q' + f(Math.cos(a) * 6) + ' ' + f(Math.sin(a) * 6) + ' ' + f(Math.sin(a) * 18) + ' ' + f(-Math.cos(a) * 18) + '" stroke="' + TUBED + '" stroke-width="1.1" fill="none" opacity=".55"/>'; }
    var e = c[c.length - 1], fr = "";
    for (k = 0; k < 7; k++) { var a2 = (sd ? -1 : 1) * (-.2 + k * .26) + Math.PI / 2 + (sd ? 0 : 0), L = 22 + rnd(k + sd * 9) * 14, sw = Math.sin(t * 1.3 + k) * .08;
      var bx = e[0] + (sd ? -1 : 1) * (k - 3) * 5, by = e[1] + 6, tx = bx + Math.cos(a2 + sw) * L * (sd ? -1 : 1) * .6 + (sd ? -1 : 1) * 10, ty = by + Math.sin(a2 + sw) * L;
      fr += solid(ribbon([[bx, by], [lerp(bx, tx, .5) + 3, lerp(by, ty, .5)], [tx, ty]], 9, 4), TUBE, 1.6, "lus"); }
    out += fr; });
  // ovaries: follicles bulging under the surface, a dominant one, the scar dimples
  [0, 1].forEach(function (sd) { var ov = sd ? mirror(OVAR, MX) : OVAR, cx = sd ? 2 * MX - 394 : 394;
    out += solid(ov, OVA, 2.2);
    for (var k = 0; k < 9; k++) { var fx = cx - 50 + rnd(k * 7 + sd) * 100, fy = 430 + rnd(k * 5 + sd) * 80, fr2 = 7 + rnd(k * 3) * 9; out += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(fr2) + '" fill="#fbf6ee" stroke="' + OVAD + '" stroke-width="1.3"/><path d="M' + f(fx - fr2 * .5) + ' ' + f(fy - fr2 * .3) + ' a' + f(fr2 * .6) + ' ' + f(fr2 * .6) + ' 0 0 1 ' + f(fr2 * .7) + ' ' + f(-fr2 * .4) + '" stroke="#fff" stroke-width="1.6" fill="none"/>'; }
    for (k = 0; k < 6; k++) out += line([[cx - 40 + rnd(k + 40) * 80, 440 + rnd(k + 50) * 60], [cx - 34 + rnd(k + 40) * 80, 446 + rnd(k + 50) * 60]], OVAD, 1.4);
    if (o.egg && sd) out += '<circle cx="' + f(cx - 20) + '" cy="458" r="18" fill="#fff4d8" stroke="' + ORANGE + '" stroke-width="2"/>'; });
  // the uterus: perimetrium, myometrium (muscle fibres sweeping round), endometrium, cavity; contraction pulls the walls in
  var sqx = function (p) { var d = p[0] - MX, k = 1 - sq * .05 * Math.max(0, Math.min(1, (p[1] - 340) / 300)); return [MX + d * k, p[1]]; };
  var UO = UOUT.map(sqx);
  out += solid(UO, UT, 2.6);
  out += clipTo(UO, (function () { var g = "";
    g += '<path d="' + CR(FUND, true) + '" fill="' + UTL + '" opacity=".8"/>';
    for (var k = 0; k < 9; k++) { var r = 60 + k * 16; g += '<path d="M' + f(MX - 150 - k * 4) + ' ' + f(430 + k * 6) + ' C' + f(MX - 120) + ' ' + f(640 + k * 10) + ' ' + f(MX + 120) + ' ' + f(640 + k * 10) + ' ' + f(MX + 150 + k * 4) + ' ' + f(430 + k * 6) + '" stroke="' + UTD + '" stroke-width="1.2" fill="none" opacity="' + f(.22 + (k % 2) * .12) + '"/>'; }
    for (k = 0; k < 7; k++) g += '<path d="M' + f(MX - 160) + ' ' + f(360 + k * 9) + ' Q' + MX + ' ' + f(390 + k * 12) + ' ' + f(MX + 160) + ' ' + f(360 + k * 9) + '" stroke="' + UTD + '" stroke-width="1" fill="none" opacity=".25"/>';
    // the uterine arteries climbing each side, arcuate branches inward
    [-1, 1].forEach(function (sd) { var A = [[MX + sd * 128, 700], [MX + sd * 140, 640], [MX + sd * 150, 560], [MX + sd * 150, 470], [MX + sd * 140, 380]];
      g += line(A, "#a8323a", 3.2, ' opacity=".6"') + line(A.map(function (p) { return [p[0] + sd * 6, p[1]]; }), "#5a6f9a", 2.2, ' opacity=".45"');
      for (var j = 0; j < 6; j++) { var p0 = along(A, .1 + j * .15); g += line([p0, [p0[0] - sd * 30, p0[1] - 8], [p0[0] - sd * 52, p0[1] - 2]], "#a8323a", 1.4, ' opacity=".45"'); } });
    // the vagina's folds (rugae) and wall
    for (k = 0; k < 13; k++) { var yy = 812 + k * 13.5; g += '<path d="M' + f(MX - 52 + k * .8) + ' ' + f(yy) + ' q26 ' + f(7 + (k % 3)) + ' 52 0 t52 0" stroke="' + UTD + '" stroke-width="1.5" fill="none" opacity=".6"/>'; }
    return g; })());
  out += hatchBand(UO.slice(26, 40).map(function (p) { return [p[0] - 7, p[1]]; }), 12, .45);
  // the endometrium and the cavity
  var UL = ULEN.map(sqx), UC = UCAV.map(sqx);
  out += solid(UL, ENDO, 1.6, "lus");
  for (i = 0; i < 26; i++) { var a = along(UL.concat([UL[0]]), i / 26), b = along(UC.concat([UC[0]]), i / 26); out += line([a, [lerp(a[0], b[0], .5) + Math.sin(i) * 2, lerp(a[1], b[1], .5)], b], "#d98a88", 1, ' opacity=".6"'); }
  out += shape(UC, CAV, 1.8) + vol(UC, "luin") + line(UC.slice(0, 5).map(function (p) { return [p[0], p[1] + 5]; }), "#d65c63", 2, ' opacity=".7"');
  // cervix: the canal, the lips of the external os hanging into the vagina, the fornices behind them
  out += canal(t, o);
  [-1, 1].forEach(function (sd) { var lip = [[MX + sd * 10, 742], [MX + sd * 36, 734], [MX + sd * 64, 742], [MX + sd * 74, 766], [MX + sd * 64, 790], [MX + sd * 38, 798], [MX + sd * 14, 790], [MX + sd * 8, 770]];
    out += solid(lip, "#ee9c9a", 2, "lus") + line([[MX + sd * 20, 750], [MX + sd * 48, 746]], "#fff", 2.2, ' opacity=".55"'); });
  var VL = [[MX - 8, 800], [MX - 30, 802], [MX - 50, 830], [MX - 44, 880], [MX - 36, 930], [MX - 30, 980], [MX + 30, 980], [MX + 36, 930], [MX + 44, 880], [MX + 50, 830], [MX + 30, 802], [MX + 8, 800]];
  out += shape(VL, "#c55a5f", 1.6, ' opacity=".55"');
  for (i = 0; i < 12; i++) { var yv = 812 + i * 14; out += line([[MX - 44 + Math.abs(i - 5), yv], [MX - 20, yv + 5], [MX, yv + 2], [MX + 20, yv + 5], [MX + 44 - Math.abs(i - 5), yv]], "#a8404a", 1.3, ' opacity=".6"'); }
  // the semen pool in the vagina (fresh: a whitish coagulum; o.pool 0..1 how much is left)
  if (o.pool) { var pl = o.pool, pool = [[MX - 40, 940 - 110 * pl], [MX, 930 - 120 * pl], [MX + 40, 940 - 110 * pl], [MX + 34, 975], [MX, 980], [MX - 34, 975]];
    out += shape(pool, "#f4f1ea", 1.6, ' opacity=".9"') + vol(pool, "lus");
    for (i = 0; i < 6; i++) out += '<circle cx="' + f(MX - 28 + rnd(i * 4) * 56) + '" cy="' + f(950 - rnd(i * 6) * 90 * pl) + '" r="' + f(3 + rnd(i) * 4) + '" fill="#fff" opacity=".8"/>'; }
  // the sperm on the race path
  var n = o.sperm || 0, k0 = o.k == null ? 0 : o.k;
  for (i = 0; i < n; i++) { var sd2 = i % 2, path = sd2 ? mirror(RACE, MX) : RACE, sp = .55 + rnd(i * 3.3) * .9, d0 = rnd(i * 7.1) * .35;
    var u = clamp((k0 - d0) * sp * 1.6); if (o.reservoir && i % 3 === 0) u = Math.min(u, .22);
    if (o.scatter) u = rnd(i * 2.3) * k0;
    var p1 = along(path, u), dir = alongDir(path, u), wid = u < .3 ? 14 : u < .55 ? 40 * (u - .3) / .25 + 6 : 8, jj = (rnd(i * 5.7) - .5) * 2 * wid;
    if (u > .3 && u < .55) jj = (rnd(i * 5.7) - .5) * 2 * Math.min(70, 90 * (u - .3) / .25);
    var px = p1[0] + Math.cos(dir + Math.PI / 2) * jj, py = p1[1] + Math.sin(dir + Math.PI / 2) * jj;
    var fadeIt = o.fade && rnd(i * 9.9) < o.fade && u > .6;
    out += sperm(px, py, .72 + rnd(i) * .12, dir + (rnd(i * 2) - .5) * .4, t + i * .37, { op: fadeIt ? .3 : 1 }); }
  if (o.reservoir) for (i = 0; i < 16; i++) { var sdr = i % 2 ? 1 : -1, ry = 620 + rnd(i * 4) * 140; out += sperm(MX + sdr * (17 + rnd(i * 6) * 7), ry, .38, sdr > 0 ? Math.PI : 0, t * .3 + i, { still: 1 }); }
  if (sq) [-1, 1].forEach(function (sd) { for (var j = 0; j < 3; j++) { var yy = 700 - j * 110, xx = MX + sd * (110 - j * 12) - sd * sq * 10;
    out += '<path d="M' + f(xx + sd * 34) + ' ' + f(yy) + ' L' + f(xx + sd * 10) + ' ' + f(yy) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/><path d="M' + f(xx + sd * 18) + ' ' + f(yy - 9) + ' L' + f(xx + sd * 8) + ' ' + f(yy) + ' L' + f(xx + sd * 18) + ' ' + f(yy + 9) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; } });
  if (o.flag) [0, 1].forEach(function (sd) { var p = sd ? mirror([[340, 190]], MX)[0] : [340, 190];
    var fl = ""; for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) fl += '<rect x="' + f(p[0] + 4 + c * 9) + '" y="' + f(p[1] - 60 + r * 9) + '" width="9" height="9" fill="' + ((r + c) % 2 ? "#fff" : INK) + '"/>';
    out += '<path d="M' + p[0] + ' ' + p[1] + ' V' + (p[1] - 64) + '" stroke="' + INK + '" stroke-width="3"/>' + fl + '<rect x="' + (p[0] + 4) + '" y="' + (p[1] - 60) + '" width="36" height="27" fill="none" stroke="' + INK + '" stroke-width="1.5"/>'; });
  return G('translate(' + f(x - MX * s) + ' ' + f(y - 770 * s) + ') scale(' + f(s) + ')', out);
}
// points of the diagram in panel coordinates, for labels: P(x, y, s, [ix, iy])
function rp(x, y, s, p) { return [x + (p[0] - MX) * s, y + (p[1] - 770) * s]; }

// ═══ THE CERVIX CLOSE-UP (after histology sections of the endocervix in the fertile days): the canal running up, deep
//  crypts branching into the wall, mucus strands lined up in parallel channels, sperm swimming up the channels and others
//  parked in the crypts. Local box 0..440 × 0..640, the canal vertical in the middle. o.reservoir: sperm in the crypts.
function cervixCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  var W = [[0, 0], [440, 0], [440, 640], [0, 640]];
  out += shape(W, UT, 0) + '<rect width="440" height="640" fill="url(#luv)" opacity=".5"/>';
  for (i = 0; i < 40; i++) out += line([[rnd(i) * 440, rnd(i * 2) * 640], [rnd(i) * 440 + 20, rnd(i * 2) * 640 + 6]], UTD, 1, ' opacity=".35"');
  var crypts = [];
  // crypts after endocervix histology: deep clefts that branch into the wall, lined with tall mucus cells (the dots)
  [-1, 1].forEach(function (sd) { for (var k = 0; k < 6; k++) { var cy = 50 + k * 102 + (sd > 0 ? 48 : 0), bx = 220 + sd * 60, L = 90 + rnd(k * 3 + sd) * 50, a0 = (rnd(k + sd * 7) - .5) * .5;
    var main = [[bx, cy], [bx + sd * L * .35, cy + Math.sin(a0) * 20 - 4], [bx + sd * L * .7, cy + Math.sin(a0) * 34 + 6], [bx + sd * L, cy + Math.sin(a0) * 40]];
    var br1 = [main[1], [main[1][0] + sd * 26, main[1][1] - 26], [main[1][0] + sd * 48, main[1][1] - 40]], br2 = [main[2], [main[2][0] + sd * 22, main[2][1] + 24], [main[2][0] + sd * 34, main[2][1] + 44]];
    [main, br1, br2].forEach(function (pl, j) { var rb = ribbon(pl, j ? 16 : 24, j ? 9 : 12); out += shape(rb, "#f7d3cf", 1.6) + vol(rb, "luin");
      for (var m = 0; m < 7; m++) { var pp = along(pl, m / 7 + .05), aa = alongDir(pl, m / 7 + .05), ww = (j ? 8 : 11); [-1, 1].forEach(function (e) { out += '<ellipse cx="' + f(pp[0] - Math.sin(aa) * ww * e) + '" cy="' + f(pp[1] + Math.cos(aa) * ww * e) + '" rx="3.4" ry="2.2" transform="rotate(' + f(aa * 57.3) + ' ' + f(pp[0] - Math.sin(aa) * ww * e) + ' ' + f(pp[1] + Math.cos(aa) * ww * e) + ')" fill="#e39390" opacity=".85"/>'; }); }
      out += line(pl, "#e6f3f8", j ? 3 : 4, ' opacity=".9"'); });
    crypts.push({ sd: sd, c: main[2] }); } });
  var CAN = [[150, 0], [290, 0], [278, 160], [286, 320], [276, 480], [290, 640], [150, 640], [162, 480], [154, 320], [162, 160]];
  out += shape(CAN, o.dry ? "#e7b9b7" : MUCUS, 2) + '<path d="' + CR(CAN, true) + '" fill="url(#lumucus)" opacity=".8"/>';
  // mucus strands: long parallel micelles that make the channels
  if (!o.dry) for (i = 0; i < 9; i++) { var xx = 168 + i * 13; out += line([[xx, 0], [xx + Math.sin(i) * 4, 160], [xx - 2, 320], [xx + 3, 480], [xx, 640]], MUCUSD, 1.2, ' opacity=".7"'); }
  else for (i = 0; i < 30; i++) { var a = rnd(i) * 6.28, cx = 170 + rnd(i * 3) * 100, cy = rnd(i * 5) * 640; out += line([[cx, cy], [cx + Math.cos(a) * 30, cy + Math.sin(a) * 30]], "#b78f8c", 1.4, ' opacity=".7"'); }
  out += hatchBand([[300, 0], [292, 200], [300, 420], [300, 640]], 14, .4);
  for (i = 0; i < 12; i++) { var lane = 174 + (i % 8) * 13 + 6, py = ((t * 34 + i * 83) % 700) - 30; out += sperm(lane, 640 - py, .42, -Math.PI / 2, t + i, {}); }
  if (o.reservoir) crypts.forEach(function (c, k) { for (var j = 0; j < 3; j++) out += sperm(c.c[0] - c.sd * j * 12, c.c[1] + (j - 1) * 8, .3, c.sd > 0 ? Math.PI * .95 : .05, t * .3 + k + j, {}); });
  out += '<path d="' + CR(W, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return place(x, y, s, out);
}

// ═══ EGG WHITE ON A SPOON (the analogy for fertile mucus: thin, clear, stretchy): a raw egg cracked into a glass bowl,
//  the white lifted on a spoon in a long clear string. Local about 0..420 × 0..420.
function eggWhite(x, y, s) {
  var t = now(), out = "", st = 1 + Math.sin(t * 1.2) * .06;
  var bowl = [[20, 250], [400, 250], [380, 330], [320, 392], [210, 408], [100, 392], [40, 330]];
  out += '<ellipse cx="210" cy="410" rx="170" ry="16" fill="#2a2016" opacity=".12"/>';
  out += solid(bowl, "#dfe9ee", 2.4) + '<path d="' + CR(bowl, true) + '" fill="url(#luglassv)"/>';
  out += '<ellipse cx="210" cy="250" rx="190" ry="36" fill="#eef5f8" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<ellipse cx="210" cy="262" rx="150" ry="24" fill="#f4f6ee" stroke="#b9c6c8" stroke-width="1.5" opacity=".9"/>';
  out += '<ellipse cx="226" cy="262" rx="44" ry="22" fill="#f5b52e" stroke="#c98612" stroke-width="2"/><ellipse cx="214" cy="254" rx="14" ry="6" fill="#fff" opacity=".7"/>';
  // the spoon held up, the white running down from it in a string
  var sp = [[250, 30], [300, 10], [350, 22], [360, 48], [330, 70], [282, 70], [252, 54]];
  var strand = [[300, 72], [302 + 4 * st, 120], [296, 170], [300, 215], [270, 255]];
  out += '<path d="' + CR(strand, false) + '" stroke="#e8f3f7" stroke-width="' + f(12 / st) + '" fill="none" stroke-linecap="round" opacity=".95"/>' + line(strand, "#9cc3d4", 1.8, ' opacity=".9"') + line(strand.map(function (p) { return [p[0] - 3, p[1]]; }), "#fff", 2, ' opacity=".9"');
  out += '<path d="M352 40 L440 -40" stroke="#9aa3a9" stroke-width="14" stroke-linecap="round"/><path d="M352 40 L440 -40" stroke="url(#lumetx)" stroke-width="10" stroke-linecap="round"/>';
  out += solid(sp, "#c9cfd4", 2.2) + '<path d="' + CR(sp, true) + '" fill="url(#lumet)" opacity=".8"/><ellipse cx="300" cy="44" rx="40" ry="14" fill="#e3f0f5" opacity=".9" stroke="#9cc3d4"/>';
  out += '<ellipse cx="80" cy="300" rx="10" ry="40" fill="#fff" opacity=".45"/>';
  // the eggshell halves beside the bowl
  out += solid([[330, 380], [360, 340], [400, 330], [420, 352], [410, 384]], "#f1e2c8", 2) + line([[330, 380], [345, 368], [360, 378], [378, 365], [392, 378], [410, 384]], INK, 1.5);
  return place(x, y, s, out);
}

// ═══ A GLASS OF JUICE WITH A STRAW (the analogy for the uterus pulling the sperm up): tumbler with thick base, orange
//  juice with pulp and ice, condensation drops, a striped straw with the juice climbing inside it. k 0..1 how far up.
function juice(x, y, s, k) {
  var t = now(), out = "", kk = k == null ? .7 : k;
  var gl = [[20, 60], [220, 60], [206, 380], [200, 400], [40, 400], [34, 380]];
  out += '<ellipse cx="120" cy="404" rx="110" ry="12" fill="#2a2016" opacity=".14"/>';
  var J = [[24, 140], [216, 140], [206, 370], [34, 370]];
  out += shape(J, "url(#lujuice)", 0);
  for (var i = 0; i < 26; i++) out += '<ellipse cx="' + f(40 + rnd(i) * 160) + '" cy="' + f(150 + rnd(i * 2) * 210) + '" rx="3" ry="1.4" fill="#ffd27a" opacity=".7" transform="rotate(' + f(rnd(i * 3) * 180) + ' ' + f(40 + rnd(i) * 160) + ' ' + f(150 + rnd(i * 2) * 210) + ')"/>';
  [[60, 150, 14], [130, 160, -10], [170, 148, 20]].forEach(function (c) { var ic = [[c[0] - 22, c[1] - 18], [c[0] + 22, c[1] - 22], [c[0] + 26, c[1] + 18], [c[0] - 18, c[1] + 22]];
    out += G('rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')', solid(ic, "#f3f8fa", 1.6, "lus") + line([[c[0] - 12, c[1] - 8], [c[0] + 8, c[1] - 12]], "#fff", 3, ' opacity=".9"'), .85); });
  out += '<path d="M24 140 Q120 152 216 140" stroke="#fbe1a6" stroke-width="3" fill="none"/>';
  // the straw: white with red stripes, bent at the top, juice rising in it
  var SX = 150, top = 0, bot = 360, lvl = lerp(bot, top + 30, kk);
  out += '<path d="M' + SX + ' ' + bot + ' V' + (top + 20) + ' Q' + SX + ' ' + top + ' ' + (SX + 20) + ' ' + (top - 12) + ' L' + (SX + 60) + ' ' + (top - 34) + '" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/>';
  out += '<path d="M' + SX + ' ' + bot + ' V' + (top + 20) + ' Q' + SX + ' ' + top + ' ' + (SX + 20) + ' ' + (top - 12) + ' L' + (SX + 60) + ' ' + (top - 34) + '" stroke="#f6f2ea" stroke-width="13" fill="none" stroke-linecap="round"/>';
  out += '<path d="M' + SX + ' ' + bot + ' V' + f(lvl) + '" stroke="#f39a1f" stroke-width="8" fill="none" opacity=".85"/>';
  for (i = 0; i < 9; i++) { var yy = 20 + i * 40; out += '<path d="M' + (SX - 6) + ' ' + yy + ' L' + (SX + 6) + ' ' + (yy - 12) + '" stroke="#c3203a" stroke-width="4" opacity=".75"/>'; }
  for (i = 0; i < 4; i++) { var by = lvl + 10 + ((t * 60 + i * 30) % 60); if (by < bot) out += '<path d="M' + (SX - 10) + ' ' + f(by + 8) + ' l4 -8 l4 8" stroke="' + ORANGE + '" stroke-width="1.6" fill="none" opacity=".7"/>'; }
  out += '<path d="' + CR(gl, true) + '" fill="#e6f1f5" fill-opacity=".18" stroke="' + INK + '" stroke-width="2.6"/><path d="' + CR(gl, true) + '" fill="url(#luglassv)"/>';
  out += '<ellipse cx="120" cy="60" rx="100" ry="10" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="M40 390 Q120 404 200 390" stroke="#9fb2ba" stroke-width="10" fill="none" opacity=".5"/>';
  for (i = 0; i < 14; i++) { var dx = 34 + rnd(i * 5) * 170, dy = 90 + rnd(i * 7) * 270; out += '<ellipse cx="' + f(dx) + '" cy="' + f(dy) + '" rx="3" ry="4.5" fill="#fff" opacity=".75" stroke="#9cc3d4" stroke-width=".8"/>'; }
  // an orange slice on the rim
  out += '<g transform="translate(206 70) rotate(20)"><circle r="34" fill="#f39a1f" stroke="' + INK + '" stroke-width="2"/><circle r="27" fill="#ffc35c"/>';
  for (i = 0; i < 8; i++) { var a = i / 8 * 6.28; out += '<path d="M0 0 L' + f(Math.cos(a) * 25) + ' ' + f(Math.sin(a) * 25) + '" stroke="#fde3a8" stroke-width="2.4"/>'; }
  out += '<rect x="-36" y="-4" width="20" height="8" fill="#eee5d0"/></g>';
  return place(x, y, s, out);
}

// ═══ AN HOURGLASS (wooden caps, turned posts, glass bulbs, sand running) — k 0..1 time gone
function hourglass(x, y, s, k) {
  var t = now(), out = "", kk = k == null ? .5 : k;
  out += solid([[-70, -150], [70, -150], [74, -132], [-74, -132]], WOOD, 2) + solid([[-70, 150], [70, 150], [74, 132], [-74, 132]], WOOD, 2);
  [-58, 58].forEach(function (px) { out += solid([[px - 6, -132], [px + 6, -132], [px + 4, -60], [px + 8, 0], [px + 4, 60], [px + 6, 132], [px - 6, 132], [px - 4, 60], [px - 8, 0], [px - 4, -60]], WOODL, 1.6); });
  var top = [[-44, -128], [44, -128], [40, -70], [8, -10], [4, 0], [-4, 0], [-8, -10], [-40, -70]], bot = top.map(function (p) { return [p[0], -p[1]]; });
  var sT = -128 + 70 + kk * 60, sB = 128 - kk * 90;
  out += clipTo(top, '<rect x="-50" y="' + f(sT) + '" width="100" height="160" fill="url(#lusand)"/>');
  out += clipTo(bot, '<path d="M-50 140 L-50 ' + f(sB + 20) + ' Q0 ' + f(sB - 18) + ' 50 ' + f(sB + 20) + ' L50 140 Z" fill="url(#lusand)"/>');
  out += '<path d="M0 0 V' + f(sB) + '" stroke="#d9b066" stroke-width="2.4" stroke-dasharray="3 3" stroke-dashoffset="' + f(-t * 30) + '"/>';
  out += '<path d="' + CR(top, true) + '" fill="#dfeef3" fill-opacity=".2" stroke="' + INK + '" stroke-width="2.2"/><path d="' + CR(bot, true) + '" fill="#dfeef3" fill-opacity=".2" stroke="' + INK + '" stroke-width="2.2"/>';
  out += line([[-32, -116], [-30, -80]], "#fff", 4, ' opacity=".8"') + line([[-32, 116], [-30, 80]], "#fff", 4, ' opacity=".6"');
  return place(x, y, s, out);
}

// ═══ AN IUI CATHETER ON A SYRINGE (after product photos: a 1 ml syringe with graduations, finger flange, plunger with a
//  rubber stopper, the long thin soft catheter with its depth marks and a side-holed tip). Points right, ~600 long.
function iui(x, y, s, rot) {
  var out = "";
  out += solid([[-300, -16], [-130, -16], [-130, 16], [-300, 16]], "#eef3f5", 2) + '<rect x="-300" y="-16" width="170" height="32" fill="url(#luglassv)" opacity=".8"/>';
  out += '<rect x="-260" y="-12" width="120" height="24" fill="#f2e7c9" opacity=".9"/>';
  for (var i = 0; i < 16; i++) out += '<path d="M' + (-290 + i * 10) + ' -16 v' + (i % 5 ? 8 : 14) + '" stroke="' + INK + '" stroke-width="1.2"/>';
  out += solid([[-318, -40], [-300, -40], [-300, 40], [-318, 40]], "#dfe7eb", 2) + solid([[-262, -14], [-248, -14], [-248, 14], [-262, 14]], "#3b3f4a", 1.6);
  out += solid([[-420, -6], [-262, -6], [-262, 6], [-420, 6]], "#e4ebef", 1.8) + solid([[-432, -30], [-420, -30], [-420, 30], [-432, 30]], "#dfe7eb", 2);
  out += solid([[-130, -9], [-96, -6], [-96, 6], [-130, 9]], "#d7dfe3", 1.8);
  out += '<path d="M-96 0 C40 0 150 -6 300 -2" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-96 0 C40 0 150 -6 300 -2" stroke="#f4f6f7" stroke-width="5.5" fill="none" stroke-linecap="round"/>';
  for (i = 0; i < 6; i++) out += '<path d="M' + (180 + i * 18) + ' -7 v10" stroke="#4a6f8a" stroke-width="1.6"/>';
  out += '<circle cx="292" cy="-2" r="2" fill="#4a6f8a"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out);
}

// ═══ A WALL CALENDAR PAGE (spiral binding, red header, the days, the fertile window shaded and the ovulation day ringed)
function calendar(x, y, s, o) {
  o = o || {}; var out = "", i;
  var P = [[0, 0], [420, 0], [420, 380], [0, 380]];
  out += '<rect x="8" y="10" width="420" height="380" fill="#2a2016" opacity=".15"/>' + solid(P, "#fbf8f1", 2.4);
  out += solid([[0, 0], [420, 0], [420, 70], [0, 70]], "#c3203a", 2.4) + '<text x="210" y="50" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#fff">' + (o.title || "الشهر ده") + '</text>';
  for (i = 0; i < 9; i++) out += '<rect x="' + (30 + i * 45) + '" y="-12" width="10" height="24" rx="5" fill="#9aa3a9" stroke="' + INK + '" stroke-width="1.6"/>';
  var start = o.start || 8, ov = o.ov || 14;
  for (i = 0; i < 28; i++) { var r = Math.floor(i / 7), c = 6 - i % 7, cx = 30 + c * 55 + 25, cy = 100 + r * 66 + 25, d = i + 1, fert = d > ov - 6 && d <= ov;
    out += '<rect x="' + (cx - 24) + '" y="' + (cy - 26) + '" width="48" height="52" rx="6" fill="' + (fert ? (d === ov ? "#bd552f" : "#f3d27a") : "#fff") + '" stroke="#b9ab90" stroke-width="1.4"/>';
    out += '<text x="' + cx + '" y="' + (cy + 9) + '" text-anchor="middle" style="font:700 22px \'Noto Serif\';fill:' + (d === ov ? "#fff" : "#2a2016") + '">' + d + '</text>'; }
  return place(x, y, s, out);
}

// ═══ THE EGG (oocyte) after micrographs: the corona radiata cells round it, the clear zona pellucida, the cytoplasm
//  with granules, the nucleus. r ~ 100.
function egg(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  for (i = 0; i < 46; i++) { var a = i / 46 * 6.28, r = 112 + rnd(i) * 22; out += '<ellipse cx="' + f(Math.cos(a) * r) + '" cy="' + f(Math.sin(a) * r) + '" rx="13" ry="9" transform="rotate(' + f(a * 57.3) + ' ' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r) + ')" fill="#f3d9a8" stroke="#b48a4a" stroke-width="1.3"/><circle cx="' + f(Math.cos(a) * r) + '" cy="' + f(Math.sin(a) * r) + '" r="3" fill="#9c6a2a" opacity=".6"/>'; }
  out += '<circle r="100" fill="#f6efe0" stroke="' + INK + '" stroke-width="2.4"/><circle r="86" fill="#fde9b7" stroke="#c9a24a" stroke-width="1.6"/>';
  out += '<circle r="86" fill="url(#luv)"/>';
  for (i = 0; i < 60; i++) { var aa = rnd(i * 3) * 6.28, rr = rnd(i * 5) * 78; out += '<circle cx="' + f(Math.cos(aa) * rr) + '" cy="' + f(Math.sin(aa) * rr) + '" r="1.8" fill="#c9a24a" opacity=".5"/>'; }
  out += '<circle cx="-18" cy="10" r="24" fill="#e9c27a" stroke="#9c6a2a" stroke-width="1.6"/><circle cx="-14" cy="8" r="7" fill="#9c6a2a" opacity=".7"/>';
  out += '<ellipse cx="-40" cy="-46" rx="22" ry="10" fill="#fff" opacity=".6" transform="rotate(-35 -40 -46)"/>';
  if (o.dying) out += '<circle r="100" fill="#6d6a64" opacity="' + f(o.dying * .5) + '"/>';
  return place(x, y, s, out);
}

// ═══ THE BEDROOM AT NIGHT (the hook, over-detailed on purpose): the back wall with damask wallpaper, a window with a
//  crescent moon, stars and city lights behind sheer and heavy curtains on a rod, a framed photo, the wooden bed seen
//  from the side (headboard with panels and grain, quilted mattress, fitted sheet folds, two pillows, a crumpled duvet),
//  a nightstand with a glowing lamp, an alarm clock, a phone and a glass of water, a rug, slippers, and the right-hand
//  wall the legs rest on. The woman (person kit, pyjamas) lies on her back. o.pose: "wall" (legs up the wall), "flat",
//  "sit" (sitting on the edge, worried). Panel units 640×786.
var PJ = { base: "woman", feet: "socks", colors: { shirt: "#c97a86", shirtD: "#a65a67", pants: "#d9a3ad", pantsD: "#b27f89", socks: "#efe2d6", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
function bedroom(o) {
  o = o || {}; var t = now(), out = "", i, pose = o.pose || "wall", FL = 640, MT = 478;
  // back wall + damask wallpaper
  out += '<rect x="0" y="0" width="640" height="' + FL + '" fill="' + WALL + '"/>';
  for (i = 0; i < 70; i++) { var wx = (i % 10) * 70 + (Math.floor(i / 10) % 2) * 35, wy = Math.floor(i / 10) * 92 + 20;
    out += '<path d="M' + wx + ' ' + (wy - 16) + ' C' + (wx + 12) + ' ' + (wy - 6) + ' ' + (wx + 12) + ' ' + (wy + 6) + ' ' + wx + ' ' + (wy + 16) + ' C' + (wx - 12) + ' ' + (wy + 6) + ' ' + (wx - 12) + ' ' + (wy - 6) + ' ' + wx + ' ' + (wy - 16) + ' Z M' + (wx - 10) + ' ' + wy + ' H' + (wx + 10) + '" stroke="' + WALLD + '" stroke-width="1.4" fill="none" opacity=".75"/>'; }
  out += '<rect x="0" y="0" width="640" height="' + FL + '" fill="url(#luv)" opacity=".35"/>';
  // the lamp's warm glow on the wall
  out += '<circle cx="60" cy="360" r="230" fill="url(#luglow)"/>';
  // window
  var WX0 = 196, WX1 = 404, WY0 = 70, WY1 = 300;
  out += '<rect x="' + (WX0 - 14) + '" y="' + (WY0 - 14) + '" width="' + (WX1 - WX0 + 28) + '" height="' + (WY1 - WY0 + 28) + '" fill="#f4efe3" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<rect x="' + WX0 + '" y="' + WY0 + '" width="' + (WX1 - WX0) + '" height="' + (WY1 - WY0) + '" fill="url(#lusky)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 18; i++) out += star4(WX0 + 10 + rnd(i * 3) * 190, WY0 + 10 + rnd(i * 7) * 130, 2 + rnd(i) * 3 * (.7 + .3 * Math.sin(t * 2 + i)), "#fff6d8");
  out += '<circle cx="' + (WX1 - 56) + '" cy="' + (WY0 + 56) + '" r="30" fill="#fbeec0"/><circle cx="' + (WX1 - 42) + '" cy="' + (WY0 + 46) + '" r="27" fill="#25335a"/>';
  // city roofline with lit windows
  var city = "M" + WX0 + " " + WY1; [[0, 250], [30, 250], [30, 222], [62, 222], [62, 240], [96, 240], [96, 200], [124, 200], [124, 232], [160, 232], [160, 214], [208, 214], [208, 250]].forEach(function (p) { city += " L" + (WX0 + p[0]) + " " + (p[1] + 50 - 50 + WY0 + 0 + (p[1] - 250 + 230 - WY0 + 0) * 0) ; });
  var blds = [[0, 246, 30], [30, 218, 32], [62, 236, 34], [96, 196, 28], [124, 228, 36], [160, 210, 48]];
  blds.forEach(function (b, k) { out += '<rect x="' + (WX0 + b[0]) + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (WY1 - b[1]) + '" fill="' + (k % 2 ? "#141b30" : "#1a2340") + '"/>';
    for (var r = 0; r < 6; r++) for (var c = 0; c < 3; c++) if (rnd(k * 31 + r * 7 + c) > .45) out += '<rect x="' + (WX0 + b[0] + 5 + c * 9) + '" y="' + (b[1] + 6 + r * 12) + '" width="5" height="6" fill="#ffd27a" opacity=".85"/>'; });
  out += '<path d="M' + ((WX0 + WX1) / 2) + ' ' + WY0 + ' V' + WY1 + ' M' + WX0 + ' ' + ((WY0 + WY1) / 2) + ' H' + WX1 + '" stroke="#f4efe3" stroke-width="7"/><path d="M' + ((WX0 + WX1) / 2) + ' ' + WY0 + ' V' + WY1 + ' M' + WX0 + ' ' + ((WY0 + WY1) / 2) + ' H' + WX1 + '" stroke="' + INK + '" stroke-width="1.2" opacity=".5"/>';
  out += '<rect x="' + (WX0 - 22) + '" y="' + (WY1 + 14) + '" width="' + (WX1 - WX0 + 44) + '" height="12" fill="#f4efe3" stroke="' + INK + '" stroke-width="2"/>';
  // curtains: rod with finials, sheer panel, heavy pleated drapes with tie-backs
  out += '<path d="M' + (WX0 - 70) + ' ' + (WY0 - 34) + ' H' + (WX1 + 70) + '" stroke="#6b4a30" stroke-width="7" stroke-linecap="round"/><circle cx="' + (WX0 - 72) + '" cy="' + (WY0 - 34) + '" r="8" fill="#8a6440" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + (WX1 + 72) + '" cy="' + (WY0 - 34) + '" r="8" fill="#8a6440" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<rect x="' + WX0 + '" y="' + (WY0 - 30) + '" width="' + (WX1 - WX0) + '" height="' + (WY1 - WY0 + 50) + '" fill="#fff" opacity=".12"/>';
  [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? WX0 - 62 : WX1 + 62, x1 = sd < 0 ? WX0 + 18 : WX1 - 18, sw = Math.sin(t * .8) * 2;
    var dr = [[x0, WY0 - 30], [x1, WY0 - 30], [lerp(x0, x1, .45) + sw, WY0 + 140], [lerp(x0, x1, .3), WY0 + 170], [lerp(x0, x1, .5), WY1 + 60], [x0 + sd * 6, WY1 + 62]];
    out += solid(dr, "#7a4b5a", 2.2);
    for (var k = 1; k < 5; k++) out += line([[lerp(x0, x1, k / 5), WY0 - 28], [lerp(x0, lerp(x0, x1, .4), k / 5) + sw, WY0 + 150], [lerp(x0, lerp(x0, x1, .5), k / 5), WY1 + 58]], "#5a3242", 1.6, ' opacity=".7"');
    out += solid([[lerp(x0, x1, .1), WY0 + 150], [lerp(x0, x1, .5), WY0 + 158], [lerp(x0, x1, .48), WY0 + 172], [lerp(x0, x1, .1), WY0 + 168]], "#c9a24a", 1.6); });
  // the framed photo (a couple, tiny) right of the window
  out += solid([[452, 110], [540, 110], [540, 210], [452, 210]], "#8a6440", 2) + '<rect x="462" y="120" width="68" height="80" fill="#d8cdb6" stroke="' + INK + '" stroke-width="1.2"/>';
  out += '<circle cx="486" cy="148" r="9" fill="#d39c7e"/><circle cx="508" cy="146" r="9" fill="#d39c7e"/><path d="M474 200 Q486 162 498 200 Z M496 200 Q508 160 522 200 Z" fill="#6f8a9c"/><path d="M499 138 q9 -10 18 2 q2 14 -4 26" fill="#3b2519"/>';
  // the right-hand wall (the corner), skirting
  out += '<path d="M560 0 L640 -40 L640 ' + (FL + 40) + ' L560 ' + FL + ' Z" fill="#d6cbb0" stroke="' + INK + '" stroke-width="2"/><path d="M560 0 L640 -40 L640 ' + (FL + 40) + ' L560 ' + FL + ' Z" fill="url(#luh)" opacity=".5"/>';
  // floor: planks
  out += '<rect x="0" y="' + FL + '" width="640" height="' + (786 - FL) + '" fill="url(#lufloor)"/>';
  for (i = 0; i < 6; i++) out += '<path d="M0 ' + (FL + 14 + i * 24) + ' H640" stroke="#5a3a22" stroke-width="1.5" opacity=".7"/>';
  for (i = 0; i < 14; i++) { var px = rnd(i * 3) * 640, py = FL + 14 + Math.floor(rnd(i * 5) * 6) * 24; out += '<path d="M' + f(px) + ' ' + py + ' v24" stroke="#5a3a22" stroke-width="1.5" opacity=".7"/>'; }
  out += '<rect x="0" y="' + (FL - 14) + '" width="560" height="14" fill="#f4efe3" stroke="' + INK + '" stroke-width="1.8"/>';
  // the rug
  out += solid([[70, FL + 70], [520, FL + 70], [540, FL + 120], [50, FL + 120]], "#9a4a4a", 2) + '<path d="M90 ' + (FL + 82) + ' H500 L514 ' + (FL + 110) + ' H76 Z" fill="none" stroke="#e7c98a" stroke-width="3"/>';
  for (i = 0; i < 24; i++) out += '<path d="M' + (56 + i * 20) + ' ' + (FL + 120) + ' v8" stroke="#e7c98a" stroke-width="2"/>';
  // nightstand + lamp + clock + phone + glass
  out += solid([[0, 430], [96, 430], [96, FL], [0, FL]], WOOD, 2.2) + solid([[-4, 420], [102, 420], [102, 432], [-4, 432]], WOODL, 2);
  out += solid([[8, 452], [88, 452], [88, 530], [8, 530]], "#b8834f", 1.6) + '<rect x="38" y="486" width="20" height="6" rx="3" fill="#c9a24a" stroke="' + INK + '" stroke-width="1.2"/>';
  out += line([[14, 560], [80, 562]], WOODD, 1.2) + line([[14, 600], [80, 598]], WOODD, 1.2);
  out += solid([[26, 420], [50, 420], [46, 380], [30, 380]], "#e7d9bf", 1.8) + solid([[2, 380], [74, 380], [62, 316], [14, 316]], "#f7e7c2", 2) + '<path d="M2 380 L74 380 L62 316 L14 316 Z" fill="url(#luglow)" opacity=".9"/>';
  for (i = 0; i < 6; i++) out += line([[8 + i * 12, 379], [16 + i * 9, 318]], "#d9c298", 1, ' opacity=".7"');
  out += solid([[58, 418], [92, 418], [92, 396], [58, 396]], "#2f3340", 1.6) + '<rect x="62" y="400" width="26" height="12" fill="#1a1d24"/><text x="75" y="410" text-anchor="middle" style="font:700 10px monospace;fill:#ff6b4a">01:12</text>';
  out += '<rect x="-2" y="412" width="26" height="8" rx="2" fill="#20232b" stroke="' + INK + '" stroke-width="1.2"/>';
  // the bed: headboard (left), frame, quilted mattress, sheet, pillows, duvet
  var HB = [[96, 300], [122, 286], [148, 300], [148, FL - 2], [96, FL - 2]];
  out += solid(HB, WOOD, 2.4) + solid([[104, 320], [140, 320], [140, 420], [104, 420]], WOODL, 1.6) + solid([[104, 432], [140, 432], [140, 470], [104, 470]], WOODL, 1.6);
  for (i = 0; i < 6; i++) out += line([[100 + i * 8, 300], [102 + i * 8 + Math.sin(i) * 3, 400], [100 + i * 8, 620]], WOODD, 1, ' opacity=".4"');
  out += solid([[148, MT + 52], [548, MT + 52], [548, MT + 86], [148, MT + 86]], WOOD, 2.2) + solid([[530, MT + 86], [548, MT + 86], [548, FL], [530, FL]], WOODD, 2) + solid([[150, MT + 86], [168, MT + 86], [168, FL], [150, FL]], WOODD, 2);
  var MAT = [[148, MT], [548, MT], [552, MT + 8], [552, MT + 52], [148, MT + 52]];
  out += solid(MAT, "#f1ece0", 2.2);
  for (i = 0; i < 16; i++) { out += '<circle cx="' + (170 + i * 25) + '" cy="' + (MT + 26) + '" r="2.2" fill="#c9bea8"/>'; out += line([[160 + i * 25, MT + 8], [170 + i * 25, MT + 26], [160 + i * 25, MT + 46]], "#d9cfbb", 1.2); }
  out += solid([[148, MT - 4], [548, MT - 4], [550, MT + 20], [520, MT + 30], [470, MT + 22], [420, MT + 32], [148, MT + 26]], "#dfe7ec", 1.8);
  for (i = 0; i < 7; i++) out += line([[200 + i * 52, MT + 2], [210 + i * 52, MT + 20]], "#aebdc6", 1.4);
  // the crumpled duvet at the far end (behind her), hanging over the side
  if (false) { var DV = [[150, MT - 20], [210, MT - 34], [250, MT - 22], [262, MT + 4], [250, MT + 60], [220, MT + 88], [160, MT + 80]];
    out += solid(DV, "#e8c9a6", 2) + line([[170, MT - 10], [210, MT + 10], [230, MT + 50]], "#c7a07a", 1.6) + line([[200, MT - 26], [240, MT - 4]], "#c7a07a", 1.6); }
  // pillow
  var PIL = [[156, MT - 30], [190, MT - 40], [250, MT - 38], [278, MT - 26], [282, MT - 6], [250, MT + 2], [180, MT + 2], [152, MT - 8]];
  out += solid(PIL, "#f9f6ef", 2) + line([[180, MT - 22], [212, MT - 14], [240, MT - 24]], "#d9d2c4", 1.6) + line([[196, MT - 6], [230, MT - 10]], "#d9d2c4", 1.4);
  // the person
  if (pose === "sit") {
    var SS = 1.25, ps = PERSON.side({ x: 300, y: MT - 6 * SS, s: SS, dir: 1, lean: -4, outfit: PJ, legs: [{ hip: 90, knee: 4, ankle: -6 }, { hip: 88, knee: 8, ankle: -4 }],
      arms: [{ sh: 34, el: 14, hand: "flat" }, { sh: 30, el: 10, hand: "flat" }], head: { tilt: 14 }, face: { eyes: 1, brows: "worried", mouth: "frown" }, breath: (Math.sin(t * 1.5) + 1) / 2 });
    out += ps.svg;
  } else {
    var S = pose === "wall" ? 1.32 : .98, hx = pose === "wall" ? 532 : 372, legs = pose === "wall" ? [{ hip: 90, knee: 0, ankle: -45 }, { hip: 88, knee: 2, ankle: -40 }] : [{ hip: -5, knee: 3, ankle: -8 }, { hip: -6, knee: 2, ankle: -10 }];
    var pp = PERSON.side({ x: hx, y: MT - 29 * S, s: S, dir: 1, rot: -90, outfit: PJ, legs: legs, arms: [{ sh: 2, el: 6, hand: "flat" }, { sh: 0, el: 4, hand: "flat" }], head: { tilt: -6 }, face: { eyes: o.eyesClosed ? 0 : 1, mouth: "neutral", brows: o.brows || "raised" }, breath: (Math.sin(t * 1.5) + 1) / 2 });
    out += pp.svg;
  }
  // slippers on the rug
  [[300, FL + 96], [346, FL + 100]].forEach(function (p, k) { out += solid([[p[0] - 30, p[1]], [p[0] + 24, p[1] - 4], [p[0] + 30, p[1] + 6], [p[0] - 30, p[1] + 10]], "#d9a3ad", 1.8) + '<path d="M' + (p[0] + 2) + ' ' + (p[1] - 2) + ' q14 -14 28 4" fill="#c97a86" stroke="' + INK + '" stroke-width="1.6"/>'; });
  // the night shade over everything but the lamp side
  out += '<rect x="0" y="0" width="640" height="786" fill="' + NIGHTD + '" opacity=".1"/>';
  return out;
}
return { DEFS: DEFS + MORE_DEFS, CR: CR, shape: shape, line: line, solid: solid, vol: vol, clipTo: clipTo, hatchBand: hatchBand, G: G, place: place, rnd: rnd, sperm: sperm, spermBig: spermBig, repro: repro, rp: rp, cervixCut: cervixCut, eggWhite: eggWhite, juice: juice, hourglass: hourglass, iui: iui, calendar: calendar, egg: egg, bedroom: bedroom, PJ: PJ };
})();
