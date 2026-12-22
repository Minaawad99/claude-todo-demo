/* «جزمة البيبي»: the episode's own drawings, in the «البروتين» look: solid fills with volume (light top-left, shade
   bottom-right), thin ink outline, hatching on the shade side, real shapes traced from photos (refs/SOURCES.md).
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var BS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="bsh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="bshf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="bsv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="bss" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="bsin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="bsmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="bsmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="bspad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="bscu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="bsiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="bsscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="bsskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="bsfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="bslidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="bsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="bssol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="bsfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="bssoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="bsblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "bsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "bsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bsh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bsv') + ')" stroke="none"/>' + (id === 'bsin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#bssol)"/>'); }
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

// ── one hair: a tapered body from the root along a bending centreline (angle a0, length L, bend per unit length) ──
// ════════ this episode's drawings ════════
var SK = "#efbfa3", SKD = "#cf8f73", SKL = "#fae0d0", BLUSH = "#e58d7c", BONE = "#f1e2bf", BONED = "#c9ad78", CART = "#a9cfe0", CARTD = "#5f94ad",
    RED = "#cf3036", REDD = "#8f1b22", RUB = "#f7f3ea", RUBD = "#cbc3b2", TAN = "#d9a860";
var XD = '<defs><pattern id="bsweave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1.2 H5 M0 3.7 H5" stroke="#000" stroke-width=".7" opacity=".16"/><path d="M1.2 0 V5 M3.7 0 V5" stroke="#fff" stroke-width=".7" opacity=".2"/></pattern>' +
  '<pattern id="bsknit" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M0 1 Q3 3 5 8 Q7 3 10 1" stroke="#000" stroke-width="1.3" fill="none" opacity=".2"/><path d="M0 -1.4 Q3 .6 5 5.6 Q7 .6 10 -1.4" stroke="#fff" stroke-width="1.1" fill="none" opacity=".4"/></pattern>' +
  '<pattern id="bsfab" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 2 H7 M0 5.5 H7 M2 0 V7 M5.5 0 V7" stroke="#2a2016" stroke-width=".6" opacity=".14"/></pattern>' +
  '<radialGradient id="bsbl"><stop offset="0" stop-color="#e2705f" stop-opacity=".6"/><stop offset="1" stop-color="#e2705f" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bswh"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="bssh"><stop offset="0" stop-color="#2a2016" stop-opacity=".45"/><stop offset="1" stop-color="#2a2016" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bshot"><stop offset="0" stop-color="#d3122c" stop-opacity=".75"/><stop offset="1" stop-color="#d3122c" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bswood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2a26b"/><stop offset="1" stop-color="#a87443"/></linearGradient>' +
  '<linearGradient id="bssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fcbe4"/><stop offset="1" stop-color="#e6f2f3"/></linearGradient></defs>';
DEFS += XD;
function blob(x, y, rx, ry, id, op) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry || rx) + '" fill="url(#' + (id || "bsbl") + ')" opacity="' + (op == null ? 1 : op) + '"/>'; }
function shadow(x, y, rx, ry) { return blob(x, y, rx, ry || rx * .16, "bssh"); }
function paint(pts, id, op) { return '<path d="' + CR(pts, true) + '" fill="url(#' + id + ')" opacity="' + (op || 1) + '"/>'; }
function outl(pts, w, close) { return '<path d="' + CR(pts, close !== false) + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
function rect(x, y, w, h, fill, r, sw) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + '/>'; }
function poly(pts, fill, sw) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }

// ── the foot from its inner side, cut open: outline and bones traced from an anatomy plate (bonesH), px of that image.
//  baby 0..1 (short, fat, no arch) · age 0..1 (cartilage → bone) · cut (skin turned glassy, bones seen) · arch 0..1 · muscle · nerves
var B = {
  tibia: [[197, -420], [253, -420], [252, 30], [246, 110], [240, 170], [244, 205], [258, 228], [250, 244], [236, 254], [228, 240], [205, 236], [196, 222], [200, 200], [205, 170], [201, 110], [197, 30]],
  talus: [[202, 246], [214, 240], [234, 247], [250, 240], [264, 234], [281, 239], [292, 251], [290, 272], [276, 285], [260, 291], [244, 298], [222, 291], [206, 280], [198, 262]],
  calc: [[152, 322], [158, 298], [178, 287], [204, 287], [226, 297], [250, 304], [262, 314], [262, 330], [240, 340], [218, 344], [202, 358], [186, 370], [164, 362], [153, 344]],
  nav: [[290, 247], [302, 252], [311, 264], [312, 284], [302, 302], [287, 305], [279, 294], [284, 272]],
  cub: [[266, 312], [282, 307], [300, 312], [306, 328], [290, 340], [270, 336]],
  cun: [[316, 264], [338, 268], [368, 280], [376, 302], [366, 326], [344, 345], [320, 339], [307, 318], [310, 294]],
  mt2: [[374, 282], [400, 285], [440, 302], [474, 314], [491, 318], [490, 330], [470, 325], [440, 318], [400, 304], [378, 298]],
  mt1: [[380, 298], [398, 304], [426, 319], [452, 329], [472, 325], [488, 333], [493, 350], [484, 370], [464, 375], [442, 364], [410, 354], [376, 348], [352, 347], [364, 328]],
  pp2: [[496, 320], [508, 322], [530, 332], [552, 338], [557, 348], [530, 345], [510, 332]],
  pp1: [[498, 335], [508, 333], [528, 343], [550, 350], [559, 353], [561, 364], [556, 377], [547, 375], [534, 370], [514, 368], [499, 376], [492, 368]],
  dp1: [[565, 355], [577, 357], [594, 362], [608, 368], [606, 376], [594, 378], [576, 374], [564, 379], [559, 373]] };
var CENTRE = { tibia: 1, talus: .55, calc: .62, nav: 0, cub: .35, cun: 0, mt2: .62, mt1: .62, pp2: .5, pp1: .5, dp1: .45 };   // how much is already bone at birth
var ADULT = [[112, -420], [118, 30], [122, 120], [137, 180], [141, 240], [138, 290], [132, 325], [138, 360], [160, 383], [200, 391], [240, 387], [285, 380], [340, 384], [400, 392], [440, 396], [480, 393], [514, 387], [545, 393], [580, 397], [605, 388], [613, 368], [608, 350], [594, 341], [565, 336], [530, 322], [500, 310], [470, 298], [400, 266], [340, 238], [300, 218], [276, 192], [268, 160], [274, 30], [280, -420]];
var BABY  = [[84, -420], [92, 30], [90, 110], [104, 176], [122, 226], [116, 280], [112, 325], [122, 364], [152, 389], [200, 397], [240, 398], [285, 398], [340, 398], [400, 398], [440, 398], [480, 397], [514, 394], [540, 396], [568, 398], [596, 388], [607, 362], [600, 336], [580, 320], [554, 314], [526, 312], [494, 288], [462, 258], [404, 222], [350, 198], [314, 184], [296, 170], [308, 140], [322, 30], [330, -420]];
function mixP(a, b, k) { return a.map(function (p, i) { return [lerp(p[0], b[i][0], k), lerp(p[1], b[i][1], k)]; }); }
function cen(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }
function shrink(p, k, kx) { var c = cen(p); return p.map(function (q) { return [c[0] + (q[0] - c[0]) * (kx || k), c[1] + (q[1] - c[1]) * k]; }); }
function boneTex(p, seed) { var c = cen(p), o = ""; for (var i = 0; i < 26; i++) { var a = rnd(seed + i) * 6.28, r = rnd(seed + i + 50); o += '<ellipse cx="' + f(c[0] + Math.cos(a) * 50 * r) + '" cy="' + f(c[1] + Math.sin(a) * 34 * r) + '" rx="' + f(1.2 + rnd(i) * 1.6) + '" ry=".9" fill="#7a5a2c" opacity=".28"/>'; } return clipTo(p, o); }
function footSide(x, y, s, o) {
  o = o || {}; var b = o.baby || 0, age = o.age == null ? 1 : o.age, arch = o.arch == null ? (b ? 0 : .6) : o.arch, sq = o.squeeze || 0, g = "";
  var toe = o.toe || 0;   // toes curl down (grip) in px
  function M(p) { var q = [p[0], p[1]]; if (q[0] > 200 && q[0] < 440 && q[1] > 230) q[1] -= arch * 18 * Math.sin((q[0] - 200) / 240 * Math.PI) * (q[1] > 370 ? 1.5 : .6);
    if (q[0] > 495) { var k = (q[0] - 495) / 110; q[1] += toe * k * k; q[0] -= Math.abs(toe) * k * .3 + sq * 26 * k; } if (sq) q[1] += (330 - q[1]) * .12 * sq * clamp((q[0] - 300) / 200); return q; }
  var skin = mixP(ADULT, BABY, b).map(M), bm = function (p) { return p.map(function (q) { return M([q[0] + b * (q[0] < 300 ? 2 : -(q[0] - 300) * .05), q[1] + b * (q[1] > 230 ? 6 : 4)]); }); };
  if (o.cut) {
    g += '<path d="' + CR(skin, true) + '" fill="#f4c3b4"/>' + paint(skin, "bsv") + clipTo(skin, '<path d="' + CR(skin, true) + '" fill="none" stroke="#e79a86" stroke-width="16" opacity=".75"/><path d="' + CR(skin, true) + '" fill="none" stroke="' + SK + '" stroke-width="8"/>' +
      (b ? fatPad(M, b * (o.fat == null ? 1 : o.fat)) : fatPad(M, .5)));
    if (o.muscle) g += muscles(M, o.muscle);
    ["tibia", "mt2", "pp2", "cub", "calc", "talus", "nav", "cun", "mt1", "pp1", "dp1"].forEach(function (n, i) { var p = bm(B[n]), c0 = CENTRE[n], long = /mt|pp|dp/.test(n), k = lerp(c0, 1, age), full = k > .97, c = shrink(p, long ? lerp(.86, 1, age) : k, k);
      if (!full) { g += '<path d="' + CR(p, true) + '" fill="' + CART + '"/>' + vol(p) + clipTo(p, blob(cen(p)[0] - 12, cen(p)[1] - 12, 16, 8, 'bswh')) + '<path d="' + CR(p, true) + '" fill="none" stroke="' + CARTD + '" stroke-width="2"/>';
        if (k > .08) g += clipTo(p, '<path d="' + CR(c, true) + '" fill="' + BONE + '"/>' + vol(c) + boneTex(c, i * 9) + '<path d="' + CR(c, true) + '" fill="none" stroke="#8a6a34" stroke-width="1.5" stroke-dasharray="3 2"/>'); }
      else g += solid(p, BONE, 1.8) + boneTex(p, i * 9) ; });
    if (age > .97) g += line([M([332, 268]), M([326, 300]), M([336, 342])], "#7a5a2c", 1.6);
    g += '<path d="' + CR(skin, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  } else {
    if (b > .5) [[540, 306, 15], [566, 310, 13]].forEach(function (q) { var c = M(q), P = []; for (var i = 0; i < 10; i++) P.push([c[0] + Math.cos(i * .628) * q[2] * 1.2, c[1] + Math.sin(i * .628) * q[2]]); g += solid(P, SKD, 2); });
    g += solid(skin, SK, 2.4) + paint(skin, "bss") + clipTo(skin, blob(150, 372, 60, 40) + blob(M([570, 372])[0], M([570, 372])[1], 60, 40) + blob(450, 400, 90, 34) + hatchBand([[140, 384], [240, 392], [400, 390], [560, 392]], 22, .7) +
      line([[210, 150], [240, 200], [300, 236], [420, 280]].map(M), "#fff", 12, ' opacity=".28"') + (b ? "" : line([[330, 256], [380, 276], [440, 300]].map(M), "#7f9fb4", 4, ' opacity=".4"')));
    if (b) g += line([[118, 224], [150, 240], [196, 236]], SKD, 3) + line([[298, 172], [262, 190], [222, 192]], SKD, 3.2) + line([[302, 178], [270, 198], [240, 202]], "#fff", 2, ' opacity=".5"') + line([[100, 172], [130, 182], [160, 180]], SKD, 2.2);
    g += line([[214, 222], [226, 238], [216, 254]], SKD, 2.2) + line([[232, 214], [252, 226], [250, 248]], SKD, 2);   // ankle bone
    g += line([[494, 392], [502, 372], [500, 352]].map(M), SKD, 2.4) + line([[540, 332], [548, 340]].map(M), SKD, 2) + line([[536, 340], [544, 350]].map(M), SKD, 1.6);
    var nl = [[566, 336], [584, 335], [600, 346], [602, 354], [586, 350], [570, 346]].map(function (p) { return M([p[0] + b * 3, p[1] - b * 14]); }); g += solid(nl, "#f8d5c8", 1.5) + line([[572, 339 - b * 14], [588, 340 - b * 14]].map(M), "#fff", 2.4, ' opacity=".9"');
  }
  return place(x, y, s, G("translate(-350 -396)", (o.noShadow ? "" : shadow(360, 402, 280, 16)) + g));
}
function fatPad(M, k) { var o = ""; for (var i = 0; i < 74; i++) { var u = i / 73, px = 150 + u * 420, r = 9 + rnd(i) * 5, py = 386 - rnd(i + 9) * (28 * k + 8); if (px > 250 && px < 460) py -= rnd(i + 3) * 16 * k; var q = M([px, py]); o += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(r) + '" fill="#f5d781" stroke="#c39a3c" stroke-width="1.2"/><circle cx="' + f(q[0] - r * .3) + '" cy="' + f(q[1] - r * .35) + '" r="' + f(r * .3) + '" fill="#fff" opacity=".6"/>'; } return o; }
function muscles(M, k) { var o = "", t = 1 + .12 * k * Math.sin(now() * 3);
  [[[[186, 352], [250, 350], [340, 362], [430, 374], [500, 376], [590, 380]], 22], [[[172, 340], [230, 366], [320, 376], [420, 384], [520, 382]], 18]].forEach(function (m, j) { var c = m[0].map(M), w = m[1] * t, up = [], dn = []; c.forEach(function (p, i) { var h = w * Math.sin((i + .35) / (c.length - .3) * Math.PI) / 2 + 2.5; up.push([p[0], p[1] - h]); dn.unshift([p[0], p[1] + h]); });
    var P = up.concat(dn); o += solid(P, j ? "#b8493f" : "#cf6052", 1.6) + clipTo(P, [-.3, -.12, .08, .26].map(function (q) { return line(c.map(function (p) { return [p[0], p[1] + q * w]; }), "#f0a898", 1.4, ' opacity=".8"'); }).join("")); });
  return o; }

// ── a toe seen from above or below: a tapered body with a round tip; a real nail (plate, lunula, folds) when seen from above
function toe(b, t, r0, r1, o) {
  o = o || {}; var dx = t[0] - b[0], dy = t[1] - b[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, P = function (a, c) { return [b[0] + ux * a - uy * c, b[1] + uy * a + ux * c]; };
  var pts = [P(-r0 * 1.5, -r0 * .5), P(-r0 * .4, -r0 * .86), P(d * .3, -r0 * .94), P(d * .58, -r1 * .92), P(d - r1 * .5, -r1 * 1.06), P(d + r1 * .35, -r1 * .82), P(d + r1 * .86, 0), P(d + r1 * .35, r1 * .82), P(d - r1 * .5, r1 * 1.06), P(d * .58, r1 * .92), P(d * .3, r0 * .94), P(-r0 * .4, r0 * .86), P(-r0 * 1.5, r0 * .5)];
  var g = '<path d="' + CR(pts, true) + '" fill="' + SK + '"/>' + vol(pts, "bsv") + '<path d="' + CR(pts, false) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
  if (o.sole) g += clipTo(pts, blob(P(d, 0)[0], P(d, 0)[1], r1 * 1.1, r1 * 1.1) + [.35, .55, .75].map(function (q) { return line([P(d + r1 * .2, -r1 * q * .8), P(d + r1 * (.2 + q * .6), 0), P(d + r1 * .2, r1 * q * .8)], SKD, 1, ' opacity=".55"'); }).join("")) + line([P(d * .32, -r0 * .7), P(d * .24, 0), P(d * .32, r0 * .7)], SKD, 2);
  else {
    [.34, .42, .5].forEach(function (q, i) { g += line([P(d * q, -r1 * (.5 - i * .06)), P(d * q + 3, 0), P(d * q, r1 * (.5 - i * .06))], SKD, 1.6); });
    var L = r1 * 1.15, w = r1 * .62, n0 = d - r1 * .42, N = [P(n0, -w * .8), P(n0 - r1 * .12, 0), P(n0, w * .8), P(n0 + L * .5, w), P(n0 + L * .92, w * .84), P(n0 + L, 0), P(n0 + L * .92, -w * .84), P(n0 + L * .5, -w)];
    if (o.hurt) g += clipTo(pts, blob(P(n0 + L * .5, o.hurt * w)[0], P(n0 + L * .5, o.hurt * w)[1], r1 * 1.1, r1 * 1.1, "bshot") + blob(P(n0 + L * .5, -o.hurt * w)[0], P(n0 + L * .5, -o.hurt * w)[1], r1 * .7, r1 * .7, "bshot"));
    g += '<path d="' + CR(N, true) + '" fill="' + SKD + '" stroke="' + SKD + '" stroke-width="5" opacity=".55"/>' + solid(N, "#f7d3c6", 1.8) + clipTo(N, '<ellipse cx="' + f(P(n0, 0)[0]) + '" cy="' + f(P(n0, 0)[1]) + '" rx="' + f(w * .62) + '" ry="' + f(w * .5) + '" fill="#fff5ee" opacity=".8"/>' + line([P(n0 + L * .97, -w), P(n0 + L * 1.02, 0), P(n0 + L * .97, w)], "#fffaf2", 5) + [-.5, -.15, .2, .55].map(function (q) { return line([P(n0, q * w), P(n0 + L, q * w * 1.1)], "#c98a78", .8, ' opacity=".5"'); }).join("")) + line([P(n0 + L * .2, -w * .5), P(n0 + L * .7, -w * .55)], "#fff", 3, ' opacity=".85"');
    if (o.hurt) { var e = o.hurt, S = [P(n0 + L * .1, e * w * .7), P(n0 + L * .5, e * w * .62), P(n0 + L * .98, e * w * .55), P(n0 + L * 1.12, e * w * 1.05), P(n0 + L * .7, e * w * 1.6), P(n0 + L * .2, e * w * 1.45)]; g += solid(S, "#d9534f", 1.8) + line([P(n0 + L * .3, e * w * 1.2), P(n0 + L * .8, e * w * 1.2)], "#ffb3a6", 3, ' opacity=".9"'); var dp = P(n0 + L * .98, e * w * .75); g += drop(dp[0], dp[1] + 4, r1 * .16, "#b3121e"); }
  }
  if (o.whole) return g;
  var id = "bstm" + (++CID), a = P(-r0 * 1.35, 0), z = P(r0 * .15, 0);
  return '<linearGradient id="' + id + 'g" gradientUnits="userSpaceOnUse" x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(z[0]) + '" y2="' + f(z[1]) + '"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="' + id + '" maskUnits="userSpaceOnUse" x="' + f(b[0] - 300) + '" y="' + f(b[1] - 400) + '" width="600" height="800"><rect x="' + f(b[0] - 300) + '" y="' + f(b[1] - 400) + '" width="600" height="800" fill="url(#' + id + 'g)"/></mask><g mask="url(#' + id + ')">' + g + '</g>';
}
function drop(x, y, r, col) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r * .8, y + r * .5], [x, y + r], [x - r * .8, y + r * .5], [x - r * .75, y - r * .3]]; return solid(p, col, 1.2) + '<circle cx="' + f(x - r * .3) + '" cy="' + f(y) + '" r="' + f(r * .25) + '" fill="#fff" opacity=".8"/>'; }
// ── the foot from above (sole: true = from below), toes up; the outline is the bare baby sole in the photo, set upright.
//  squeeze 0..1 crooks the toes in a pointed shoe's shape (big toe inward, the second riding over, the little toe curled under)
var FT = [[-6, 196], [-44, 188], [-66, 158], [-68, 112], [-62, 60], [-66, 0], [-84, -56], [-96, -104], [-90, -146], [-60, -166], [-10, -170], [40, -160], [80, -140], [96, -104], [94, -56], [82, 0], [70, 60], [66, 112], [58, 158], [34, 188]];
function footTop(x, y, s, o) {
  o = o || {}; var q = o.squeeze || 0, w = o.wig ? Math.sin(now() * 2.4) * o.wig : 0, sole = o.sole, g = "";
  var P = FT.map(function (p) { var k = clamp((-p[1] - 20) / 150); return [p[0] * (1 - q * .16 * k), p[1]]; });
  g += '<path d="' + CR(P, true) + '" fill="' + SK + '" stroke="' + INK + '" stroke-width="2.6"/>' + vol(P);
  g += clipTo(P, blob(-6, 160, 62, 44) + blob(-46, -110, 60, 50) + blob(56, -110, 50, 46) + hatchBand([[70, -120], [80, -40], [66, 60], [50, 160]], 24, .6));
  if (sole) g += line([[-84, -62], [-30, -40], [30, -44], [84, -66]], SKD, 2.6) + line([[-62, 20], [-20, 34], [30, 30]], SKD, 2) + line([[-52, 60], [0, 76], [44, 66]], SKD, 1.8) + line([[-48, 128], [-6, 118], [44, 130]], SKD, 2) + line([[-22, -96], [-26, -40], [-14, 10]], SKD, 1.8) + line([[-74, -110], [-54, -130], [-30, -126]], "#fff", 6, ' opacity=".35"') + line([[-30, 150], [-8, 140], [14, 146]], "#fff", 6, ' opacity=".4"');
  else { g += line([[-60, -40], [-54, 40], [-40, 100]], "#fff", 12, ' opacity=".25"'); [[-52, -140], [-14, -146], [20, -142], [50, -132]].forEach(function (p, i) { g += line([p, [p[0] * .7, -60], [p[0] * .35, 10 + i * 6]], SKD, 1.8, ' opacity=".55"'); }); g += line([[-30, 40], [-4, -10], [28, -50]], "#7f9fb4", 4, ' opacity=".35"') + line([[-46, 120], [0, 134], [44, 120]], SKD, 2.2) + line([[-40, 132], [0, 146], [38, 132]], SKD, 1.6);
    if (q) g += clipTo(P, blob(-88, -110, 70, 56, "bshot", q) + blob(84, -100, 56, 46, "bshot", q * .8)) + outl(P, 2.6); }
  var T = [[[-58, -150], [-62, -212], [-22, -222], 33, 30], [[-14, -160], [-14, -222], [-2, -206], 21, 18.5], [[20, -154], [24, -212], [22, -222], 19, 17], [[50, -140], [58, -190], [40, -204], 18, 16], [[78, -118], [90, -158], [62, -172], 17, 15]];
  var ord = q > .3 ? [4, 3, 0, 2, 1] : [4, 3, 2, 1, 0];
  ord.forEach(function (i) { var t = T[i], e = [lerp(t[1][0], t[2][0], q) + w * (i - 1.6) * 1.6, lerp(t[1][1], t[2][1], q) + w * (i % 2 ? 1 : -1)]; g += toe([t[0][0] * (1 - q * .14), t[0][1]], e, t[3], t[4], { sole: sole, hurt: q > .6 && !sole ? (i === 0 ? 1 : i === 3 ? -1 : 0) : 0 }); });
  if (o.nerves) for (var i = 0; i < 46; i++) { var a = rnd(i) * 2 - 1, v = rnd(i + 70), py = -150 + v * 320, px = a * (py < -40 ? 78 : 50), k = .5 + .5 * Math.sin(now() * 4 - v * 6 + i); g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(4 + 5 * k) + '" fill="#f2b632" opacity="' + f(.25 + .3 * k) + '"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="3.4" fill="#e08a12" stroke="#7a4a08" stroke-width="1"/>'; }
  return place(x, y, s, G((o.flip ? "scale(-1 1)" : ""), g), o.rot);
}

// ── a baby's sneaker from the side (toe right): last traced from a real baby boot, the finish from the red canvas pair:
//  rubber cup sole with grooves, white toe cap, double stitching, eyelets, crossed laces and a bow, padded collar, heel loop.
//  bend 0..1 flexes the front · cut: the side opened, whatever `inside` holds shows · stiff: brown hard leather
function shoeSide(x, y, s, o) {
  o = o || {}; var bn = o.bend || 0, g = "", col = o.col || (o.stiff ? "#8a5330" : RED), cd = o.stiff ? "#54301a" : REDD;
  function M(p) { var k = p[0] - 250; if (bn && k > 0) { var a = -bn * 1.15 * clamp(k / 110), r = [k * Math.cos(a), k * Math.sin(a)], h = p[1] - 190; return [250 + r[0] - h * Math.sin(a), 190 + r[1] + h * Math.cos(a) - bn * 6 * clamp(k / 110)]; } return p; }
  var m = function (a) { return a.map(M); };
  var soleP = m([[14, 160], [10, 184], [18, 204], [60, 210], [150, 208], [230, 206], [310, 210], [372, 208], [402, 196], [410, 176], [404, 158], [360, 164], [280, 170], [180, 170], [80, 168]]);
  var up = m([[20, 168], [14, 130], [20, 88], [30, 50], [28, 20], [44, 8], [80, 14], [120, 20], [152, 16], [176, 22], [196, 48], [228, 76], [268, 94], [320, 100], [366, 112], [396, 136], [406, 166], [300, 174], [160, 174]]);
  g += o.noShadow ? "" : shadow(206, 212, 220, 18);
  // tongue behind, lining
  var tong = m([[128, 30], [140, -14], [162, -34], [190, -30], [200, -8], [206, 40], [236, 82], [190, 80]]);
  g += solid(tong, col, 2.2) + paint(tong, "bsweave") + line(m([[148, -8], [166, -24], [186, -22], [192, -2], [200, 40]]), "#f3d59a", 2.2, ' stroke-dasharray="6 4"');
  var lin = m([[28, 22], [48, -2], [90, 0], [130, 4], [164, 6], [176, 22], [150, 34], [90, 34], [44, 30]]); g += solid(lin, "#7f858c", 2) + clipTo(lin, hatchBand([[30, 24], [100, 26], [170, 22]], 26, .9));
  if (o.cut) { g += '<path d="' + CR(up, true) + '" fill="#f6e9d6" stroke="none"/>' + paint(up, "bsin") + (function () { var id = "bscu" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(up, true) + '"/><rect x="-20" y="-700" width="230" height="722"/></clipPath><g clip-path="url(#' + id + ')">' + (o.inside || "") + "</g>"; })() + '<path d="' + CR(up, true) + '" fill="none" stroke="' + cd + '" stroke-width="15"/><path d="' + CR(up, true) + '" fill="none" stroke="' + col + '" stroke-width="9"/><path d="' + CR(up, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>'; }
  else {
    g += solid(up, col, 2.4) + clipTo(up, paint(up, "bsweave") + hatchBand(m([[24, 150], [160, 160], [280, 160], [390, 150]]), 28, .7) + line(m([[40, 60], [44, 110], [90, 130]]), "#fff", 14, ' opacity=".14"'));
    var heel = m([[18, 168], [14, 130], [20, 88], [30, 52], [60, 60], [76, 100], [82, 168]]); g += solid(heel, o.stiff ? "#6d3f22" : "#a8222a", 2) + line(m([[64, 66], [80, 104], [86, 166]]), "#fbe9d0", 1.8, ' stroke-dasharray="6 4"') + line(m([[70, 64], [86, 102], [92, 166]]), "#fbe9d0", 1.4, ' stroke-dasharray="6 4"');
    if (!o.stiff) { var cap = m([[318, 100], [366, 112], [396, 136], [408, 168], [330, 172], [312, 150], [308, 122]]); g += solid(cap, RUB, 2.2) + clipTo(cap, line(m([[330, 116], [360, 124], [386, 146]]), "#fff", 9, ' opacity=".8"') + hatchBand(m([[330, 164], [370, 164], [404, 156]]), 14, .8)) + line(m([[304, 102], [298, 126], [304, 152], [322, 172]]), "#fbe9d0", 1.8, ' stroke-dasharray="6 4"'); }
    else g += line(m([[300, 98], [290, 130], [300, 168]]), "#f1d3a4", 2, ' stroke-dasharray="6 4"') + line(m([[330, 112], [366, 124], [388, 146]]), "#fff", 9, ' opacity=".35"');
    // eyestay with eyelets, crossed laces
    var stay = m([[150, 20], [174, 22], [196, 50], [230, 78], [262, 94], [248, 118], [210, 104], [176, 76], [156, 46]]); g += solid(stay, o.stiff ? "#7a4827" : "#b9272e", 1.8) + line(m([[158, 44], [180, 74], [212, 98], [246, 111]]), "#fbe9d0", 1.6, ' stroke-dasharray="5 4"');
    [[166, 38], [184, 62], [208, 83], [236, 99]].forEach(function (p, i) { var a = M(p), b2 = M([p[0] + 24, p[1] - 28 + i * 3]); g += line([[a[0] + 1, a[1] + 3], [(a[0] + b2[0]) / 2 - 3, (a[1] + b2[1]) / 2 - 5], b2], INK, 11) + line([a, [(a[0] + b2[0]) / 2 - 3, (a[1] + b2[1]) / 2 - 7], b2], "#fdfaf2", 8) + line([a, [(a[0] + b2[0]) / 2 - 3, (a[1] + b2[1]) / 2 - 7], b2], "#bdb4a2", 1, ' stroke-dasharray="2 3"') + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="6" fill="#e39a3c" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="2.4" fill="#2a2016"/>'; });
    if (o.bow !== false) { var bw = M([188, 8]), z = Math.sin(now() * 2) * 2; [[[0, 0], [-26, -22], [-46, -10 + z], [-34, 8], [0, 2]], [[0, 0], [18, -30], [44, -30 - z], [40, -8], [0, 2]]].forEach(function (p) { var q = p.map(function (v) { return [bw[0] + v[0], bw[1] + v[1]]; }); g += line(q, INK, 9.5) + line(q, "#fdfaf2", 6.5); }); [[[0, 0], [-16, 22], [-30, 46 + z]], [[0, 0], [22, 14], [44, 34 - z]]].forEach(function (p) { var q = p.map(function (v) { return [bw[0] + v[0], bw[1] + v[1]]; }); g += line(q, INK, 8.5) + line(q, "#fdfaf2", 5.6) + line([q[2], [q[2][0] + (q[2][0] < bw[0] ? -3 : 5), q[2][1] + 8]], "#9a8f7c", 5); }); g += '<ellipse cx="' + f(bw[0]) + '" cy="' + f(bw[1]) + '" rx="8" ry="6.5" fill="#fdfaf2" stroke="' + INK + '" stroke-width="1.6"/>'; }
    g += line(m([[30, 24], [80, 22], [130, 26], [168, 24]]), "#fff", 5, ' opacity=".3"');
    // side stitching swoosh-free panel and vent eyelets
    g += line(m([[92, 60], [140, 84], [176, 116], [220, 132], [296, 134]]), "#fbe9d0", 1.6, ' stroke-dasharray="6 4"');
    [[126, 128], [144, 134]].forEach(function (p) { var a = M(p); g += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="5" fill="#cfd4d8" stroke="' + INK + '" stroke-width="1.3"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="2" fill="#2a2016"/>'; });
  }
  var loop = [[24, 56], [8, 40], [10, 8], [24, 0], [30, 14]]; g += line(loop, INK, 11) + line(loop, TAN, 7.6) + line(loop, "#8a5e22", 1, ' stroke-dasharray="3 3"');
  g += solid(soleP, o.stiff ? "#3e2a1c" : RUB, 2.4) + line(m([[18, 178], [120, 184], [240, 184], [330, 182], [404, 174]]), o.stiff ? "#1c120b" : "#b9afa0", 2) + line(m([[18, 184], [120, 190], [240, 190], [330, 188], [406, 180]]), o.stiff ? "#7a5638" : "#cf3036", o.stiff ? 1.5 : 3.4);
  for (var i = 0; i < 26; i++) { var a = M([30 + i * 14.4, 197]), b3 = M([30 + i * 14.4, 207]); g += line([a, b3], o.stiff ? "#120b06" : "#9a917f", 2); }
  return place(x, y, s, G((o.dir === -1 ? "scale(-1 1) " : "") + "translate(-206 -208)", g), o.rot);
}

// ── the outer ear, traced from a photo ──
function ear(x, y, s) {
  var O = [[186, 168], [145, 161], [113, 171], [91, 194], [81, 224], [84, 255], [95, 290], [112, 325], [140, 350], [165, 366], [185, 382], [212, 392], [236, 390], [245, 376], [242, 350], [240, 320], [226, 290], [220, 262], [212, 236], [204, 200]];
  var g = solid(O, "#efb399", 2.6) + paint(O, "bss");
  var inn = [[101, 262], [98, 232], [103, 208], [118, 192], [150, 187], [176, 197], [190, 216], [193, 236], [168, 240], [146, 262], [136, 290], [148, 318], [128, 304], [112, 278]];
  g += '<path d="' + CR(inn, true) + '" fill="#d98a70" opacity=".5"/>' + clipTo(inn, blob(106, 220, 26, 60, "bsbl") + blob(178, 206, 26, 20, "bshot", .5)) + line([[150, 324], [128, 306], [111, 276], [99, 246], [100, 212], [118, 192], [150, 187], [178, 198], [192, 226]], "#9a4a36", 2.6);
  g += line([[142, 200], [132, 236], [132, 270], [146, 306]], "#fff", 13, ' opacity=".55"') + line([[190, 214], [160, 226], [144, 236]], "#fff", 8, ' opacity=".45"');
  var con = [[192, 230], [168, 240], [150, 262], [138, 282], [147, 298], [167, 303], [192, 299], [212, 317], [226, 320], [229, 308], [216, 294], [213, 276], [215, 258], [205, 268], [192, 275], [192, 250]];
  g += solid(con, "#d28268", 2) + clipTo(con, hatchBand([[186, 236], [156, 264], [146, 292]], 22, 1) + line([[182, 252], [166, 270], [164, 288]], "#fff", 11, ' opacity=".5"'));
  g += solid([[210, 262], [215, 260], [214, 280], [218, 296], [229, 308], [224, 319], [214, 317], [215, 300], [209, 284]], "#4a1c14", 1.4) + line([[214, 392], [200, 376], [178, 352]], "#fff", 9, ' opacity=".35"') + line([[92, 220], [96, 200], [114, 180], [146, 171], [180, 178]], "#fff", 6, ' opacity=".5"');
  return place(x, y, s, G("translate(-163 -276)", g)); }

// ── a cotton ankle sock from the side: ribbed cuff, heel and toe patches, knitted stitches, rubber dots under it ──
function sock(x, y, s, o) { o = o || {}; var P = [[98, -20], [92, 60], [84, 130], [80, 176], [100, 214], [150, 226], [250, 224], [350, 226], [402, 212], [418, 180], [404, 146], [356, 122], [290, 104], [240, 78], [222, 40], [220, -20]], c = "#dfe6e2";
  var g = shadow(250, 230, 200, 16) + solid(P, c, 2.4) + paint(P, "bsknit") + clipTo(P, hatchBand([[96, 200], [200, 214], [330, 212], [410, 194]], 28, .8) + blob(150, 60, 50, 90, "bssh", .25));
  g += outl(P, 2.4) + clipTo(P, solid([[60, 120], [120, 140], [150, 190], [140, 240], [60, 240]], "#7fb0a8", 1.8) + solid([[356, 100], [346, 150], [352, 240], [440, 240], [440, 100]], "#7fb0a8", 1.8) + paint([[60, 120], [120, 140], [150, 190], [140, 240], [60, 240]], "bsknit") + paint([[356, 100], [346, 150], [352, 240], [440, 240], [440, 100]], "bsknit"));
  var K = [[82, -46], [236, -46], [232, 10], [86, 10]]; g += poly(K, "#7fb0a8", 2.2); for (var i = 0; i < 15; i++) g += line([[90 + i * 9.8, -42], [93 + i * 9.4, 6]], "#2a2016", 2, ' opacity=".28"') + line([[94 + i * 9.8, -42], [97 + i * 9.4, 6]], "#fff", 2, ' opacity=".35"');
  for (i = 0; i < 17; i++) g += '<ellipse cx="' + (112 + i * 17.5) + '" cy="' + f(225 + Math.sin(i) * 1) + '" rx="6.4" ry="5" fill="#e07a3a" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="' + (110 + i * 17.5) + '" cy="223" rx="2" ry="1.4" fill="#fff" opacity=".7"/>';
  g += line([[108, 30], [106, 110]], "#fff", 8, ' opacity=".4"') + line([[232, 84], [206, 96], [186, 116]], INK, 1.6, ' opacity=".5"') + line([[236, 96], [214, 110]], INK, 1.4, ' opacity=".4"');
  return place(x, y, s, G("translate(-250 -226)", g)); }

// ── the brain from the side, folds and cerebellum ──
function brain(x, y, s) { var P = [[-100, 6], [-104, -34], [-80, -72], [-36, -92], [16, -92], [64, -76], [98, -40], [104, 0], [84, 28], [52, 34], [30, 52], [-10, 52], [-34, 34], [-74, 32]];
  var st = solid([[20, 40], [44, 38], [52, 70], [58, 104], [38, 106], [28, 74]], "#e2a493", 2), cb = solid([[46, 34], [84, 26], [98, 44], [84, 66], [56, 66], [44, 52]], "#d98f82", 2); [40, 47, 54, 60].forEach(function (yy) { cb += line([[50, yy], [70, yy + 3], [92, yy - 3]], "#8a4a42", 1.5); });
  var g = st + cb + solid(P, "#efb0a4", 2.4);
  [[[-96, -10], [-70, -24], [-52, -8], [-30, -24]], [[-84, -46], [-60, -56], [-44, -40], [-22, -52], [-6, -36]], [[-40, -84], [-26, -68], [-4, -76], [8, -58]], [[20, -90], [16, -64], [34, -44], [22, -22]], [[44, -80], [54, -58], [76, -58], [82, -40]], [[60, -30], [82, -18], [70, 0], [90, 12]], [[-90, 14], [-50, 6], [-10, -8], [36, -18]], [[-60, 26], [-30, 18], [-6, 24], [20, 8], [44, 12]], [[-20, 44], [6, 34], [30, 38]], [[34, -10], [48, 6], [66, 18]], [[-14, -26], [2, -14], [12, -30]]].forEach(function (l) { g += line(l, "#fff", 7, ' opacity=".28"') + line(l, "#9a4f48", 2.8); });
  return place(x, y, s, g); }

// ── wet footprint (arch 0 = flat) ──
function print(x, y, s, arch, col) { var a = arch * 74, P = [[-6, 190], [-40, 176], [-52, 140], [-44, 100], [-50 + a, 40], [-54 + a, 0], [-66 + a * .5, -44], [-86, -90], [-76, -132], [-30, -146], [30, -138], [72, -112], [78, -60], [66, 0], [58, 70], [50, 140], [30, 176]], c = col || "#5b9dc0";
  var g = '<path d="' + CR(P, true) + '" fill="' + c + '" opacity=".55"/>' + paint(P, "bsin") + '<path d="' + CR(P, true) + '" fill="none" stroke="#2d6888" stroke-width="2"/>' + line([[-60, -100], [-40, -124], [0, -126]], "#fff", 7, ' opacity=".6"'); [[-58, -186, 27], [-14, -196, 17], [20, -188, 15], [50, -170, 14], [74, -146, 12]].forEach(function (t) { g += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + f(t[2] * 1.12) + '" fill="' + c + '" opacity=".6" stroke="#2d6888" stroke-width="2"/><ellipse cx="' + (t[0] - t[2] * .3) + '" cy="' + (t[1] - t[2] * .4) + '" rx="' + f(t[2] * .3) + '" ry="' + f(t[2] * .2) + '" fill="#fff" opacity=".7"/>'; });
  return place(x, y, s, g); }

// ── a thick knitted glove, the thumb and first finger pinching at (0,0); the arm goes down-left ──
function glove(x, y, s, dir, col) { var c = col || "#4a6f8a"; function L(p, w) { var up = [], dn = [], n = p.length; for (var i = 0; i < n; i++) { var a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; up.push([p[i][0] + nx * w[i], p[i][1] + ny * w[i]]); dn.unshift([p[i][0] - nx * w[i], p[i][1] - ny * w[i]]); } var e = p[n - 1], q = p[n - 2], dd = Math.hypot(e[0] - q[0], e[1] - q[1]); return up.concat([[e[0] + (e[0] - q[0]) / dd * w[n - 1] * .8, e[1] + (e[1] - q[1]) / dd * w[n - 1] * .8]], dn); }
  function K(P) { return solid(P, c, 2.4) + paint(P, "bsknit"); }
  var g = K(L([[-150, 40], [-84, 78], [-36, 96]], [34, 31, 27])) + K(L([[-160, 10], [-86, 36], [-30, 58]], [34, 32, 28])) + K([[-250, 40], [-226, -40], [-170, -62], [-120, -40], [-96, 20], [-112, 92], [-170, 130], [-240, 120]]) + K(L([[-170, -30], [-100, -44], [-44, -26], [-14, -4]], [36, 35, 32, 27])) + K(L([[-180, 96], [-110, 82], [-50, 44], [-14, 18]], [38, 37, 32, 25]));
  var cuff = [[-236, -44], [-214, 126], [-330, 176], [-366, 8]]; g += poly(cuff, "#d9d2c0", 2.4) + '<path d="M-236 -44 L-214 126 L-330 176 L-366 8 Z" fill="url(#bsv)"/>'; for (var i = 0; i < 11; i++) { var u = (i + .5) / 11; g += line([[lerp(-236, -214, u), lerp(-44, 126, u)], [lerp(-366, -330, u), lerp(8, 176, u)]], "#8f8672", 3); }
  return place(x, y, s, G(dir === -1 ? "scale(-1 1)" : "", g)); }

// ── a warm living room, over-detailed: window with curtains, framed pictures, wall lamp, sofa, rug, toys ──
function room() { var g = rect(0, 0, 640, 786, "#efe0c4"), i;
  for (i = 0; i < 14; i++) g += rect(i * 48, 0, 24, 560, "#e8d6b5");
  for (i = 0; i < 70; i++) g += '<path d="M' + (12 + (i % 14) * 48 + 24) + ' ' + (30 + Math.floor(i / 14) * 105) + ' q5 -9 0 -16 q-5 7 0 16" fill="#cfa877" opacity=".55"/>';
  // window
  g += rect(34, 70, 220, 270, "#fbf6ea", 4, 2.4) + rect(48, 84, 92, 242, "url(#bssky)", 0, 1.8) + rect(150, 84, 92, 242, "url(#bssky)", 0, 1.8);
  g += '<g opacity=".95"><path d="M48 326 V262 Q70 236 92 262 Q118 230 140 268 V326 Z" fill="#8fae74" stroke="#4f6a3c" stroke-width="1.4"/><path d="M150 326 V276 Q176 240 204 268 Q224 246 242 270 V326 Z" fill="#7d9f66" stroke="#4f6a3c" stroke-width="1.4"/><ellipse cx="186" cy="130" rx="28" ry="10" fill="#fff" opacity=".85"/><ellipse cx="206" cy="123" rx="17" ry="10" fill="#fff" opacity=".85"/></g><path d="M56 200 L110 92 M66 226 L132 98" stroke="#fff" stroke-width="6" opacity=".4"/>' + rect(24, 338, 240, 16, "#e7d9bd", 3, 2);
  [[14, 62, 1], [274, 226, -1]].forEach(function (q) { var x0 = q[0], d = q[2], P = [[x0, 54], [x0 + d * 60, 54], [x0 + d * 52, 160], [x0 + d * 24, 262], [x0 + d * 34, 400], [x0 - d * 6, 404]]; g += solid(P, "#c97b5a", 2); for (var k = 0; k < 6; k++) g += line([[x0 + d * (6 + k * 9), 60], [x0 + d * (5 + k * 7.6), 170], [x0 + d * (3 + k * 3.6), 262], [x0 + d * (k * 5.4), 396]], k % 2 ? "#e6a585" : "#8a452c", 2.2, ' opacity=".7"'); g += line([[x0 - d * 4, 266], [x0 + d * 30, 256]], "#e0b04a", 8) + line([[x0 - d * 4, 266], [x0 + d * 30, 256]], "#8a6420", 1.4); });
  g += rect(4, 44, 284, 10, "url(#bswood)", 5, 1.8) + '<circle cx="4" cy="49" r="9" fill="#b98046" stroke="' + INK + '" stroke-width="1.8"/><circle cx="288" cy="49" r="9" fill="#b98046" stroke="' + INK + '" stroke-width="1.8"/>';
  // pictures
  g += rect(330, 74, 104, 124, "url(#bswood)", 2, 2.2) + rect(342, 86, 80, 100, "#fbf6ea", 0, 1.4) + place(382, 142, .19, G("", footTopRaw())) + rect(462, 60, 140, 104, "url(#bswood)", 2, 2.2) + rect(474, 72, 116, 80, "#cfe3e8", 0, 1.4) + '<path d="M474 152 L510 104 L534 134 L556 112 L590 152 Z" fill="#7d9f8a" stroke="' + INK + '" stroke-width="1.3"/><circle cx="568" cy="90" r="9" fill="#f2c25a"/>';
  // floor boards
  g += rect(0, 560, 640, 230, "url(#bswood)"); for (i = 0; i < 6; i++) g += '<path d="M0 ' + (560 + i * i * 7 + i * 6) + ' H640" stroke="#6d4522" stroke-width="1.5" opacity=".8"/>'; for (i = 0; i < 26; i++) { var yy = 566 + rnd(i) * 210, xx = rnd(i + 40) * 600; g += line([[xx, yy], [xx + 40, yy + 3], [xx + 80, yy]], "#7a4c26", 1.2, ' opacity=".45"'); } g += rect(0, 540, 640, 20, "#fbf6ea", 0, 1.8);
  return g; }
function footTopRaw() { return print(-90, 10, .9, .8, "#c97b5a") + print(110, 10, .9, .8, "#c97b5a"); }
function sofa(x, y, w, h) { var c = "#6f8f86", cd = "#4c6b63", bk = [[x + 10, y - h * 1.2], [x + w * .5, y - h * 1.32], [x + w, y - h * 1.25], [x + w, y + 10], [x + 6, y + 10]], g = "", st = [[x - 14, y - 6], [x + w * .4, y - 16], [x + w + 10, y - 12], [x + w + 10, y + h * .32], [x - 12, y + h * .34], [x - 22, y + h * .14]], fr = [[x - 6, y + h * .3], [x + w + 10, y + h * .3], [x + w + 10, y + h * .72], [x - 4, y + h * .72]];
  g += rect(x + 8, y + h * .68, 20, h * .2, "url(#bswood)", 3, 2) + solid(bk, c, 2.4) + paint(bk, "bsfab") + solid(fr, cd, 2.2) + paint(fr, "bsfab") + solid(st, c, 2.4) + paint(st, "bsfab") + clipTo(st, hatchBand([[x - 10, y + h * .3], [x + w, y + h * .28]], 20, .9)) + line([[x - 10, y + 4], [x + w * .5, y - 6], [x + w, y - 2]], "#fff", 5, ' opacity=".25"');
  [[.35, -.72], [.72, -.76]].forEach(function (p) { var bx = x + w * p[0], by = y + h * p[1]; g += '<circle cx="' + bx + '" cy="' + by + '" r="6" fill="' + cd + '" stroke="' + INK + '" stroke-width="1.6"/>' + line([[bx - 26, by - 16], [bx - 8, by - 4]], cd, 2.4) + line([[bx + 26, by - 14], [bx + 8, by - 4]], cd, 2.4) + line([[bx - 2, by + 26], [bx, by + 9]], cd, 2.4); });
  g += line([[x + 6, y + h * .36], [x + w, y + h * .36]], "#e8dcc0", 1.6, ' stroke-dasharray="7 5"');
  return g; }
function rug(x, y, rx, ry) { var g = ""; [[1, "#b9483f"], [.88, "#efdcb4"], [.8, "#3f6170"], [.58, "#efdcb4"], [.52, "#b9483f"]].forEach(function (q) { g += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx * q[0] + '" ry="' + ry * q[0] + '" fill="' + q[1] + '" stroke="' + INK + '" stroke-width="1.6"/>'; }); for (var i = 0; i < 40; i++) { var a = i / 40 * 6.283, p = [x + Math.cos(a) * rx * .69, y + Math.sin(a) * ry * .69]; g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="9" ry="4" fill="' + (i % 2 ? "#efdcb4" : "#d98a4e") + '" stroke="' + INK + '" stroke-width="1"/>'; } for (i = 0; i < 100; i++) { a = i / 100 * 6.283; g += line([[x + Math.cos(a) * rx, y + Math.sin(a) * ry], [x + Math.cos(a) * (rx + 9), y + Math.sin(a) * (ry + 6)]], "#8a6a42", 1.6); } return g + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#bsfab)"/>'; }
function blocks(x, y, s) { var g = shadow(40, 48, 90, 10); [[0, 0, "#e0a53a", "أ"], [50, 0, "#4a8a9a", "ب"], [25, -48, "#cf5a4a", "ت"]].forEach(function (b) { var x0 = b[0], y0 = b[1]; g += poly([[x0, y0], [x0 + 12, y0 - 11], [x0 + 58, y0 - 11], [x0 + 46, y0]], "#fff3d8", 1.8) + poly([[x0 + 46, y0], [x0 + 58, y0 - 11], [x0 + 58, y0 + 35], [x0 + 46, y0 + 46]], b[2], 1.8) + rect(x0 + 46, y0, .1, .1, "none") + rect(x0, y0, 46, 46, b[2], 4, 2) + rect(x0 + 6, y0 + 6, 34, 34, "#fbf3df", 4, 1.3) + '<text x="' + (x0 + 23) + '" y="' + (y0 + 33) + '" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\'" fill="' + b[2] + '">' + b[3] + '</text>'; }); return place(x, y, s, g); }
function teddy(x, y, s) { var c = "#b98250", l = "#e3bd8c", E = function (a, b, rx, ry, col) { var P = []; for (var i = 0; i < 18; i++) { var t = i / 18 * 6.283, k = 1 + (i % 2 ? .035 : 0); P.push([a + Math.cos(t) * rx * k, b + Math.sin(t) * ry * k]); } return solid(P, col, 1.8); };
  return place(x, y, s, shadow(0, 62, 64, 10) + E(-26, -58, 13, 13, c) + E(26, -58, 13, 13, c) + E(-26, -58, 7, 7, l) + E(26, -58, 7, 7, l) + E(-38, 8, 13, 25, c) + E(38, 8, 13, 25, c) + E(0, 18, 34, 40, c) + E(0, 22, 21, 26, l) + E(-28, 52, 20, 15, c) + E(28, 52, 20, 15, c) + E(-31, 53, 10, 9, l) + E(31, 53, 10, 9, l) + E(0, -34, 32, 28, c) + E(0, -24, 14, 11, l) + '<circle cx="-12" cy="-40" r="3.6" fill="#1c120b"/><circle cx="12" cy="-40" r="3.6" fill="#1c120b"/><circle cx="-13" cy="-41.4" r="1.1" fill="#fff"/><circle cx="11" cy="-41.4" r="1.1" fill="#fff"/><ellipse cx="0" cy="-29" rx="5" ry="3.6" fill="#3a2416"/>' + line([[0, -26], [0, -20], [-6, -17]], INK, 1.6) + line([[0, -20], [6, -17]], INK, 1.6) + line([[0, -8], [0, 40]], "#7a4f2a", 1.2, ' stroke-dasharray="3 3"')); }
function ruler(x, y, L, n, s) { var g = rect(0, 0, L, 40, "#e8bf62", 3, 2.2) + '<rect width="' + L + '" height="40" fill="url(#bsv)" opacity=".5"/>'; for (var i = 0; i <= n * 5; i++) { var px = 8 + i * (L - 16) / (n * 5); g += line([[px, 1], [px, i % 5 ? 9 : 17]], INK, i % 5 ? 1.1 : 1.8); if (i % 5 === 0) g += '<text x="' + f(px) + '" y="33" text-anchor="middle" style="font:700 14px \'Noto Serif\'" fill="' + INK + '">' + i / 5 + '</text>'; } return place(x, y, s || 1, g); }
function arrow(a, b, col, w) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; w = w || 9; var P = function (l, c) { return [a[0] + ux * l - uy * c, a[1] + uy * l + ux * c]; }; return poly([P(0, -w / 2), P(d - w * 1.9, -w / 2), P(d - w * 1.9, -w * 1.35), P(d, 0), P(d - w * 1.9, w * 1.35), P(d - w * 1.9, w / 2), P(0, w / 2)], col, 1.6); }
function xmark(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#fff" stroke-width="' + r * .62 + '" stroke-linecap="round"/><path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c3203a" stroke-width="' + r * .4 + '" stroke-linecap="round"/>'; }
function tick(x, y, r) { var d = 'M' + (x - r) + ' ' + y + ' L' + (x - r * .25) + ' ' + (y + r * .75) + ' L' + (x + r) + ' ' + (y - r * .8); return '<path d="' + d + '" stroke="#fff" stroke-width="' + r * .62 + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="#4f8a3a" stroke-width="' + r * .4 + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function lens(x, y, r, inner) { var id = "bsl" + (++CID); return '<circle cx="' + (x + 4) + '" cy="' + (y + 6) + '" r="' + (r + 3) + '" fill="#2a2016" opacity=".2"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + PAPER + '"/><clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>'; }
return { DEFS: DEFS, footSide: footSide, footTop: footTop, toe: toe, shoeSide: shoeSide, ear: ear, sock: sock, brain: brain, print: print, glove: glove, room: room, sofa: sofa, rug: rug, blocks: blocks, teddy: teddy, ruler: ruler, arrow: arrow, xmark: xmark, tick: tick, lens: lens,
  shadow: shadow, blob: blob, rect: rect, poly: poly, paint: paint, drop: drop, hatchBand: hatchBand, solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, lerp: lerp, C: { INK: INK, SK: SK, SKD: SKD, RED: RED, BONE: BONE, CART: CART } };
})();
