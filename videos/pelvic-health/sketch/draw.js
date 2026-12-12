/* «المهبل» (pelvic-health) — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real
   shapes traced from reference images (refs/SOURCES.md):
   - pelvisSide: the female pelvis in midline section, every organ traced on a grid from a labelled medical diagram
     (Freepik «Detailed Diagram of Female Reproductive System») and checked against Gray's Anatomy fig. 1166;
   - rugae: the vaginal wall cut open with its transverse folds (rugae), after the Wikimedia photo «Rugae vaginales»;
   - lining: a block of the wall in section: stratified squamous epithelium, lamina propria with its capillaries, muscle;
   - skirt (a real pleated skirt photo), tent (a real bell-tent photo), mouth, bacteria (a Gram stain of lactobacilli), pH.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var PH = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#f1c7ad", SKIND = "#d9a283", SKINL = "#f8dcc8", FAT = "#f0c15c", FATL = "#f8dc8e", FATD = "#d89c34",
    MUS = "#cf5f57", MUSD = "#a8403b", MUSL = "#ec8f84", MUC = "#e9a09a", MUCD = "#c86f6c", MUCL = "#f7c9c1",
    BONE = "#efe4c8", BONED = "#cdb98f", BONEL = "#fbf5e6", DISC = "#a9c4d6", BOW = "#9a2f2e", BOWD = "#6e1b1d", BOWL = "#c4524b",
    URINE = "#f2d47e", URINED = "#d8b04e", FLOOR = "#b9594a", FLOORD = "#8c3c32", PINK = "#e7a3a0";
var DEFS = '<defs><pattern id="phh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="phhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="phv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="phs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="phin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="phmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="phmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="phpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="phcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="phiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="phscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="phskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="phfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="phlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="phglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="phsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="phfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="phsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="phblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "phc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "phc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#phh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'phv') + ')" stroke="none"/>' + (id === 'phin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#phsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// a point along a Catmull-Rom polyline (approx: linear between samples)
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function alongDir(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function off(pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
function scl(pts, cx, cy, k) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }
function rotP(p, cx, cy, a) { var c = Math.cos(a), s = Math.sin(a), dx = p[0] - cx, dy = p[1] - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c]; }
function alive(t, seed, amp, sp) { return amp * Math.sin(t * (sp || 1.3) + seed * 2.1) ; }
function dots(n, x0, y0, x1, y1, r0, r1, col, seed, op) { var s = ""; for (var i = 0; i < n; i++) { var x = lerp(x0, x1, rnd(seed + i)), y = lerp(y0, y1, rnd(seed + i + 500)), r = lerp(r0, r1, rnd(seed + i + 900)); s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * 1.25) + '" ry="' + f(r) + '" fill="' + col + '" opacity="' + (op || 1) + '"/>'; } return s; }
// a soft glow behind a part being talked about
function glow(pts, col, k) { if (!(k > 0)) return ""; return '<path d="' + CR(pts, true) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="12" opacity="' + f(.35 * k) + '" filter="url(#phsoft)"/>'; }
// fibre lines filling a shape between two of its edges (muscle, ligament): n curves blended from edge a to edge b
function fibres(a, b, n, col, w, op) { var s = ""; for (var i = 1; i < n; i++) { var k = i / n; s += line(a.map(function (p, j) { var q = b[Math.round(j * (b.length - 1) / (a.length - 1))]; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; }), col, w || 1, ' opacity="' + (op || .55) + '"'); } return s; }

/* ── the pelvis in midline section (image coordinates of the traced diagram: x 165..600, y 0..430) ──
   o.tent 0..1   arousal «tenting»: the uterus and cervix lift up and back, the upper vagina lengthens and balloons
   o.prolapse    the uterus slides down the vagina and the bladder sags onto its front wall (the heavy, dragging feeling)
   o.leak        drops escape the urethra (stress leak: a laugh or a cough pushes on a weak floor)
   o.floor       the pelvic-floor muscles light up; o.squeeze 0..1 lifts them (a Kegel)
   o.hl          "vagina" | "uterus" | "bladder" | "floor": a glow on that part
   o.dim         0..1 fades every other organ (to point at one)                                                       */
var SKINP = [[166, 0], [168, 70], [172, 150], [182, 205], [190, 240], [198, 276], [208, 304], [222, 324], [246, 338], [284, 350], [330, 360], [382, 368], [432, 371], [480, 364], [520, 352], [552, 328], [578, 286], [592, 226], [592, 160], [576, 100], [550, 52], [520, 12], [512, 0]];
var BLADDER = [[262, 212], [290, 208], [330, 222], [362, 231], [384, 240], [392, 255], [391, 275], [383, 292], [368, 302], [352, 308], [338, 304], [318, 294], [298, 280], [280, 262], [266, 242], [259, 225]];
var UTERUS = [[250, 142], [257, 122], [280, 107], [320, 102], [360, 107], [390, 122], [415, 150], [430, 180], [437, 210], [438, 228], [434, 240], [426, 248], [415, 249], [405, 243], [396, 226], [366, 213], [330, 203], [290, 197], [265, 185], [252, 162]];
var CAVITY = [[292, 158], [330, 160], [376, 173], [404, 195], [419, 224], [415, 230], [400, 204], [370, 182], [330, 167], [292, 162]];
var RECTUM_A = [[444, 196], [440, 236], [437, 274], [440, 300], [448, 322], [456, 340], [460, 352]], RECTUM_B = [[472, 196], [478, 234], [480, 270], [478, 300], [473, 322], [469, 340], [469, 352]];
var AW = [[409, 240], [403, 270], [394, 298], [383, 322], [369, 348]], PW = [[420, 244], [413, 274], [404, 302], [393, 326], [380, 352]];
var SPINE = [[400, 4], [436, 34], [468, 66], [494, 100], [512, 136], [522, 172], [524, 204], [520, 232], [512, 252]];
function pelvisSide(o) {
  o = o || {}; var t = now(), s = "", tent = o.tent || 0, pro = o.prolapse || 0, sq = o.squeeze || 0, dim = o.dim || 0, hl = o.hl;
  var br = Math.sin(t * 1.4) * .6;                                         // breathing: the belly wall and bowel rise a little
  // the uterus moves as one: tenting lifts it up and back about the fundus; prolapse slides it down the vaginal axis
  function U(p) { var q = rotP(p, 300, 150, -.17 * tent); q = rotP(q, 415, 245, .32 * pro); q = [q[0] + 12 * tent - 18 * pro, q[1] - 26 * tent + 50 * pro - 3 * sq]; return q; }
  function Bl(p) { var w = clamp((p[1] - 230) / 70) * clamp((p[0] - 330) / 60); return [p[0] + 14 * pro * w, p[1] + 16 * pro * (.4 + w) - 2 * sq]; }
  var ut = UTERUS.map(U), cav = CAVITY.map(U), os = U([414, 247]), cvA = U([403, 238]), cvP = U([428, 243]);
  var fl = function (pts) { return off(pts, 0, -6 * sq); };
  var aw = AW.map(function (p, i) { var w = 1 - i / 4; return [p[0] + (cvA[0] - AW[0][0]) * w, p[1] + (cvA[1] - AW[0][1]) * w - 6 * sq * (i / 4)]; });
  var pw = PW.map(function (p, i) { var w = 1 - i / 4, bal = Math.sin(Math.PI * Math.min(1, (1 - i / 4) * 1.25)) * tent; return [p[0] + (cvP[0] - PW[0][0]) * w + 16 * bal, p[1] + (cvP[1] - PW[0][1]) * w - 4 * bal - 6 * sq * (i / 4)]; });
  var D = function (inner, part) { return (dim > 0 && hl && part !== hl) ? G("", inner, 1 - .65 * dim) : inner; };
  // 1 the body: skin, then the fat that fills the pelvis
  var skin = SKINP.concat([[512, 430], [200, 430]]);
  s += '<path d="M204 290 L196 430 L516 430 L540 330 Z" fill="' + SKIN + '"/><path d="M204 290 L196 430 M516 430 L540 330" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="M196 430 L516 430 L540 330 L204 290Z" fill="url(#phs)" opacity=".6"/>';
  s += '<path d="' + CR(SKINP, false) + ' Z" fill="' + SKIN + '"/>';
  s += clipD(CR(SKINP, false) + " Z", '<path d="' + CR(scl(SKINP, 390, 200, .955), false) + ' Z" fill="' + FAT + '"/>' + dots(120, 190, 10, 590, 360, 3, 9, FATL, 11, .85) + dots(60, 190, 10, 590, 360, 2, 5, FATD, 77, .35) +
    '<path d="M200 330 Q300 372 420 380 Q480 376 525 360 L520 430 L200 430 Z" fill="' + SKIN + '"/><path d="M200 330 Q300 372 420 380 Q480 376 525 360" fill="none" stroke="' + SKIND + '" stroke-width="2" opacity=".6"/>');
  s += '<path d="' + CR(SKINP, false) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // the belly cavity above the pelvis (peritoneum): a pale space behind the bowel, the fat stays below and along the walls
  var peri = [[188, -10], [190, 110], [206, 168], [246, 200], [300, 204], [360, 214], [428, 200], [462, 160], [488, 104], [496, 40], [484, -10]];
  s += '<path d="' + CR(peri, true) + '" fill="#f2d7cc" stroke="#d9a79a" stroke-width="2"/><path d="' + CR(peri, true) + '" fill="url(#phin)" opacity=".6"/>';
  // the thigh below the cut, in skin with a soft crease
  s += line([[232, 352], [300, 378], [380, 392], [470, 386]], SKIND, 2.2, ' opacity=".7"');
  // 2 the belly cavity: small bowel in front (brown-red loops), the sigmoid colon behind the uterus
  var loops = [[214, 30, 30, 22], [258, 18, 28, 20], [300, 40, 26, 20], [236, 76, 30, 22], [282, 84, 22, 18], [196, 116, 18, 24], [328, 74, 18, 16]];
  s += D(loops.map(function (l, i) { var cx = l[0], cy = l[1] - br * .8, pts = []; for (var a = 0; a < 12; a++) { var r = 1 + .08 * Math.sin(a * 2.1 + i); pts.push([cx + Math.cos(a / 12 * 6.283) * l[2] * r, cy + Math.sin(a / 12 * 6.283) * l[3] * r]); } return solid(pts, "#b8654e", 1.8) + '<path d="M' + f(cx - l[2] * .5) + ' ' + f(cy) + ' q' + f(l[2] * .5) + ' -' + f(l[3] * .4) + ' ' + f(l[2]) + ' 0" stroke="#7d3a2b" stroke-width="1.6" fill="none" opacity=".7"/>'; }).join(""), "bowel");
  var sig = [[360, 52, 26, 22], [404, 40, 24, 20], [438, 74, 24, 24], [404, 92, 22, 18], [452, 120, 22, 22], [430, 160, 20, 22], [452, 192, 20, 18]];
  s += D(sig.map(function (l, i) { var cx = l[0], cy = l[1] - br * .5, pts = []; for (var a = 0; a < 12; a++) { var r = 1 + .07 * Math.sin(a * 1.7 + i * 2); pts.push([cx + Math.cos(a / 12 * 6.283) * l[2] * r, cy + Math.sin(a / 12 * 6.283) * l[3] * r]); } return solid(pts, BOW, 1.8) + '<ellipse cx="' + f(cx - l[2] * .3) + '" cy="' + f(cy - l[3] * .35) + '" rx="' + f(l[2] * .3) + '" ry="' + f(l[3] * .18) + '" fill="#fff" opacity=".22"/>'; }).join(""), "bowel");
  // 3 the sacrum and coccyx: vertebral bodies with discs, spongy bone, the canal behind
  var sp = "";
  for (var i = 0; i < SPINE.length - 1; i++) { var a = SPINE[i], b = SPINE[i + 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = i < 6 ? 40 - i * 3.6 : 16 - (i - 6) * 3.5, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    var nx = -Math.sin(ang), ny = Math.cos(ang), ux = Math.cos(ang), uy = Math.sin(ang), h = L * .42;
    var vb = [[m[0] - ux * h - nx * w / 2, m[1] - uy * h - ny * w / 2], [m[0] + ux * h - nx * w / 2, m[1] + uy * h - ny * w / 2], [m[0] + ux * h + nx * w / 2, m[1] + uy * h + ny * w / 2], [m[0] - ux * h + nx * w / 2, m[1] - uy * h + ny * w / 2]];
    sp += '<path d="' + poly(vb) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' + '<path d="' + poly(vb) + '" fill="url(#phv)"/>' + dots(5, m[0] - 6, m[1] - 6, m[0] + 6, m[1] + 6, 1, 2.2, BONED, i * 31, .9);
    if (i < 7) sp += line([[a[0] - nx * w * .45 + ux * 1, a[1] - ny * w * .45 + uy * 1], [a[0] + nx * w * .45 + ux * 1, a[1] + ny * w * .45 + uy * 1]], DISC, 3.2); }
  sp += line(SPINE.map(function (p) { return [p[0] + 26, p[1] - 10]; }).slice(0, 7), "#d6c9a8", 6, ' opacity=".8"');
  s += D(sp, "spine");
  // 4 the rectum and anal canal (mucosal folds inside)
  var rec = RECTUM_A.concat(RECTUM_B.slice().reverse());
  s += D(solid(rec, "#dd6a5f", 2) + line(RECTUM_A.map(function (p, i) { var q = RECTUM_B[i]; return [lerp(p[0], q[0], .5), lerp(p[1], q[1], .5)]; }), "#9e3a35", 2.4, ' opacity=".8"') +
    [.25, .45, .62].map(function (k) { var p = along(RECTUM_A, k), q = along(RECTUM_B, k); return line([[lerp(p[0], q[0], .2), p[1] + 2], [lerp(p[0], q[0], .5), lerp(p[1], q[1], .5) - 3], [lerp(p[0], q[0], .8), q[1] + 2]], "#a8453f", 1.3, ' opacity=".7"'); }).join(""), "rectum");
  // 5 the pelvic floor: pubococcygeus/levator plate behind the rectum, the perineal body, the anal sphincter, the fibres under the urethra
  var fc = o.floor ? lerp(0, 1, o.floor) : 0, fcol = fc > 0 ? "#c96a4c" : FLOOR;
  var plate = fl([[466, 352], [486, 334], [504, 306], [516, 274], [522, 246], [530, 250], [526, 282], [514, 316], [494, 346], [476, 362]]);
  var perin = fl([[392, 354], [404, 342], [424, 336], [444, 340], [456, 352], [446, 362], [420, 366], [400, 364]]);
  var sph = fl([[452, 346], [462, 336], [478, 338], [486, 352], [478, 366], [462, 366]]);
  var front = fl([[300, 318], [322, 326], [346, 336], [366, 346], [362, 354], [340, 348], [316, 338], [298, 328]]);
  var floorSvg = [plate, perin, sph, front].map(function (p) { return glow(p, ORANGE, fc) + solid(p, fcol, 1.8); }).join("") +
    fibres([plate[0], plate[1], plate[2], plate[3], plate[4]], [plate[9], plate[8], plate[7], plate[6], plate[5]], 4, FLOORD, 1) +
    fibres([front[0], front[1], front[2], front[3]], [front[7], front[6], front[5], front[4]], 3, FLOORD, 1);
  s += D(floorSvg, "floor");
  // 6 the uterus: muscle (myometrium) in fibre bands, the lining round the cavity, the cervix with its canal
  var ug = solid(ut, MUS, 2.2) + glow(ut, ORANGE, hl === "uterus" ? 1 : 0);
  ug += clipTo(ut, fibres(ut.slice(0, 10), cav.slice(0, 5).concat(cav.slice(0, 5).reverse()).slice(0, 10), 8, MUSD, 1.2, .6) + fibres(ut.slice(10).reverse(), cav.slice(5), 6, MUSD, 1.2, .55));
  var endo = scl(cav, lerp(cav[0][0], cav[4][0], .5), lerp(cav[0][1], cav[4][1], .5), 1.15);
  ug += clipTo(ut, solid(endo, MUCL, 1.2)) + solid(cav, "#7a1e22", 1.4);
  ug += line([U([418, 230]), os], "#7a1e22", 2.4);
  ug += '<path d="M' + f(ut[1][0] + 8) + ' ' + f(ut[1][1] + 4) + ' Q' + f(ut[3][0]) + ' ' + f(ut[3][1] + 6) + ' ' + f(ut[5][0]) + ' ' + f(ut[5][1] + 10) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>';
  // the ovary and tube beside it
  var ov = U([283, 95]), tb = [U([300, 118]), U([288, 96]), U([276, 76]), U([268, 62])];
  ug += line(tb, "#e08b80", 5) + line(tb, INK, 1, ' opacity=".5"') + solid([[ov[0] - 12, ov[1]], [ov[0] - 6, ov[1] - 9], [ov[0] + 6, ov[1] - 10], [ov[0] + 13, ov[1] - 1], [ov[0] + 7, ov[1] + 9], [ov[0] - 6, ov[1] + 9]], "#f1e6d4", 1.6) + dots(5, ov[0] - 7, ov[1] - 5, ov[0] + 7, ov[1] + 5, 1.6, 3, "#e6c79a", 5);
  s += D(ug, "uterus");
  // 7 the vagina: front and back walls (muscle under a pink lining) with the rugae; the space between opens when it balloons
  var lumen = aw.concat(pw.slice().reverse()), vg = "";
  var awO = aw.map(function (p) { return [p[0] - 5, p[1] - 1]; }), pwO = pw.map(function (p) { return [p[0] + 5, p[1] + 1]; });
  vg += solid(awO.concat(pw.slice().reverse().map(function (p) { return [p[0] + 5, p[1] + 1]; })), MUS, 2) + glow(awO.concat(pwO.slice().reverse()), ORANGE, hl === "vagina" ? 1 : 0);
  vg += solid(lumen.map(function (p, i) { return p; }), lerp(0, 1, tent) > .05 ? "#f6c7c0" : MUC, 1.6);
  for (var r = 1; r < 9; r++) { var k = r / 9, p = along(aw, k), q = along(pw, k), amp = 3.2 * (1 - .6 * tent);
    vg += line([[p[0] + 1, p[1]], [lerp(p[0], q[0], .3), lerp(p[1], q[1], .3) - amp], [lerp(p[0], q[0], .7), lerp(p[1], q[1], .7) + amp], [q[0] - 1, q[1]]], MUCD, 1.4, ' opacity=".85"'); }
  if (tent < .05) vg += line(aw.map(function (p, i) { return [lerp(p[0], pw[i][0], .5), lerp(p[1], pw[i][1], .5)]; }), "#9e4b4b", 1.6, ' opacity=".8"');
  s += D(vg, "vagina");
  // 8 the bladder: muscular wall round the urine, the urethra down to the opening
  var bl = BLADDER.map(Bl), blIn = scl(bl, 330, 258, .82);
  var bg = solid(bl, "#d46a62", 2) + solid(blIn, URINE, 1.4) + '<ellipse cx="' + f(blIn[2][0] - 6) + '" cy="' + f(blIn[2][1] + 10) + '" rx="22" ry="6" fill="#fff" opacity=".45" transform="rotate(14 ' + f(blIn[2][0]) + ' ' + f(blIn[2][1]) + ')"/>' + glow(bl, ORANGE, hl === "bladder" ? 1 : 0);
  var ure = [Bl([352, 306]), [346, 322 - 4 * sq], [339, 336 - 5 * sq], [333, 346 - 6 * sq]];
  bg += line(ure, INK, 8.5) + line(ure, "#e28a80", 6) + line(ure, URINE, 1.6, ' opacity=".7"');
  s += D(bg, "bladder");
  // 9 the pubic bone (symphysis in section): a cortex round the spongy bone, with its cartilage disc
  s += D('<g transform="rotate(28 264 283)"><ellipse cx="264" cy="283" rx="38" ry="19" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="264" cy="283" rx="38" ry="19" fill="url(#phv)"/><ellipse cx="264" cy="283" rx="29" ry="12" fill="' + BONEL + '" stroke="' + BONED + '" stroke-width="1.2"/>' + dots(14, 240, 276, 288, 290, 1, 2, BONED, 41, .8) + '</g>', "bone");
  // 10 the clitoris and the labia under the mons, in skin
  s += D(solid([[278, 318], [288, 314], [296, 324], [294, 340], [286, 344], [279, 334]], "#d77b78", 1.6) + solid([[300, 340], [330, 344], [352, 352], [360, 362], [334, 362], [306, 354]], "#e9ab98", 1.6) + solid([[246, 338], [284, 350], [320, 360], [356, 370], [320, 372], [276, 362], [244, 348]], SKIN, 1.8), "skin");
  // 11 leaking drops from the urethra
  if (o.leak > 0) for (var d = 0; d < 4; d++) { var ph = ((t * .9 + d * .27) % 1), y0 = 350 + ph * 60; if (o.leak * 4 > d) s += '<path d="M' + f(333 - ph * 10) + ' ' + f(y0) + ' q-9 15 0 22 q9 -7 0 -22Z" fill="' + URINE + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(1 - ph * .6) + '"/>'; }
  return s;
}

/* ── the vaginal wall cut open along its length (local -170..170 × -260..260): the inner surface with its transverse
   folds (rugae) and both cut edges showing the layers. o.open 0..1 unfolds and widens it; o.head 0..1 a baby's head inside. */
function rugae(o) {
  o = o || {}; var t = now(), op = o.open || 0, s = "", W = lerp(96, 150, op), N = 12, wall = lerp(46, 30, op);
  var field = [[-W, -250], [W, -250], [W, 250], [-W, 250]];
  s += '<path d="' + poly(field) + '" fill="' + MUC + '"/>';
  // the folds: each ridge a raised wavy band, lit on top, shaded under; flattened as the wall stretches
  for (var i = 0; i < N; i++) { var y = -236 + i * (472 / (N - 1)), amp = lerp(13, 2.5, op), th = lerp(15, 5, op), top = [], bot = [];
    for (var j = 0; j <= 16; j++) { var x = -W + 2 * W * j / 16, wv = Math.sin(j * 1.3 + i * 2.2) * 3 * (1 - op) + alive(t, i + j * .2, .6 * (1 - op), 1.1), arc = Math.pow(x / W, 2) * 20; top.push([x, y + wv + arc - th / 2]); bot.push([x, y + wv + arc + th / 2 + amp * .4]); }
    s += '<path d="' + CR(top, false) + ' L' + f(bot[16][0]) + ' ' + f(bot[16][1]) + ' ' + CR(bot.slice().reverse(), false).slice(1) + ' Z" fill="' + MUCL + '" opacity="' + f(lerp(1, .45, op)) + '"/>';
    var shd = bot.map(function (p) { return [p[0], p[1] + amp * 1.3]; });
    s += '<path d="' + CR(bot, false) + ' L' + f(shd[16][0]) + ' ' + f(shd[16][1]) + ' ' + CR(shd.slice().reverse(), false).slice(1) + ' Z" fill="#a9524f" opacity="' + f(.55 * (1 - op)) + '"/>';
    s += line(bot, MUCD, lerp(3, 1.2, op), ' opacity="' + f(lerp(.9, .45, op)) + '"') + line(top, "#fff", 2, ' opacity="' + f(lerp(.7, .25, op)) + '"');
    for (var c = 0; c < 6; c++) { var cx = -W + 2 * W * rnd(i * 13 + c); s += '<path d="M' + f(cx) + ' ' + f(y - th / 2 + Math.pow(cx / W, 2) * 10) + ' l' + f(2 - 4 * rnd(c + i)) + ' ' + f(th * .9) + '" stroke="' + MUCD + '" stroke-width=".9" opacity="' + f(.5 * (1 - op)) + '"/>'; } }
  // a baby's head pressing through when it is fully open: skin, hair whorl, the ear
  if (o.head > 0) { var hy = lerp(-330, 20, o.head), hr = W * .92;
    s += G("", '<circle cx="0" cy="' + f(hy) + '" r="' + f(hr) + '" fill="#f0b89c" stroke="' + INK + '" stroke-width="2.4"/><circle cx="0" cy="' + f(hy) + '" r="' + f(hr) + '" fill="url(#phv)"/>' +
      Array.apply(null, Array(40)).map(function (_, i) { var a = -2.9 + i * .07, r0 = hr * (.55 + .4 * rnd(i)); return '<path d="M' + f(Math.cos(a) * r0 * .6) + ' ' + f(hy + Math.sin(a) * r0 * .6) + ' q' + f(Math.cos(a + .6) * 14) + ' ' + f(Math.sin(a + .6) * 14) + ' ' + f(Math.cos(a) * 22) + ' ' + f(Math.sin(a) * 22) + '" stroke="#4a3426" stroke-width="1.6" fill="none" opacity=".75"/>'; }).join("") +
      '<path d="M' + f(hr * .72) + ' ' + f(hy + 6) + ' q14 -4 12 14 q-3 14 -14 10" fill="#e6a587" stroke="' + INK + '" stroke-width="1.8"/>', clamp(o.head * 3)); }
  // the cut edges: lining, lamina propria (with small vessels), muscle in fibre bundles, the outer coat
  [-1, 1].forEach(function (sd) { var x0 = sd * W, x1 = sd * (W + wall), e = [], ein = [];
    for (var j = 0; j <= 24; j++) { var y = -260 + j * 520 / 24, wv = Math.sin(j * 1.57) * lerp(7, 1.5, op); ein.push([x0 - sd * wv * .4, y]); e.push([x1, y]); }
    var band = function (a, b) { return ein.map(function (p, j) { return [lerp(p[0], e[j][0], a), p[1]]; }).concat(ein.map(function (p, j) { return [lerp(p[0], e[j][0], b), p[1]]; }).reverse()); };
    s += '<path d="' + poly(band(0, .2)) + '" fill="' + MUCL + '" stroke="' + INK + '" stroke-width="1.2"/>';
    s += '<path d="' + poly(band(.2, .42)) + '" fill="#f4d3c4"/>' + dots(10, Math.min(x0, x1) + 0, -250, Math.max(x0, x1), 250, .9, 1.8, "#c0392b", 30 + sd * 7, .0);
    for (var v = 0; v < 9; v++) { var vy = -240 + v * 60 + 20 * rnd(v + sd * 5), vx = lerp(x0, x1, .31); s += '<path d="M' + f(vx) + ' ' + f(vy) + ' q' + f(sd * 6) + ' 8 0 16 q' + f(-sd * 6) + ' 8 0 16" stroke="#c0392b" stroke-width="1.6" fill="none"/>'; }
    s += '<path d="' + poly(band(.42, .9)) + '" fill="' + MUS + '"/>';
    for (var m = 0; m < 26; m++) { var my = -255 + m * 20; s += line([[lerp(x0, x1, .45), my], [lerp(x0, x1, .66), my + 6], [lerp(x0, x1, .87), my + 2]], MUSD, 1.2, ' opacity=".6"'); }
    s += '<path d="' + poly(band(.9, 1)) + '" fill="#f0d9c4"/>';
    s += '<path d="' + poly(band(0, 1)) + '" fill="url(#phv)" opacity=".5"/>' + '<path d="' + poly(band(0, 1)) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; });
  // the wet shine
  s += line([[-W * .5, -200], [-W * .42, -60], [-W * .5, 80]], "#fff", 3, ' opacity=".28"');
  return { svg: s, W: W, wall: wall };
}

/* ── a pleated skirt hanging (local -200..200 × -250..250), after a photo of a real knife-pleat skirt.
   o.pull 0..1: pulled out at the hem, the pleats open flat */
function skirt(o) {
  o = o || {}; var t = now(), pu = o.pull || 0, s = "", N = 16, hw = lerp(120, 195, pu), ww = 86, y0 = -205, y1 = 225, sway = alive(t, 2, 1.5 * (1 - pu), .9);
  var col = o.col || "#e98aa8", colD = "#b85a7a", colL = "#f7b9cc";
  for (var i = 0; i < N; i++) { var a = i / N, b = (i + 1) / N, xa0 = lerp(-ww, ww, a), xb0 = lerp(-ww, ww, b), xa1 = lerp(-hw, hw, a) + sway, xb1 = lerp(-hw, hw, b) + sway;
    var face = i % 2 === 0, zig = lerp(12, 3, pu) * (face ? 0 : 1), shade = face ? col : (pu > .5 ? lerp(colD, col, 0) : colD);
    var fill = face ? col : colD, op = face ? 1 : lerp(1, .55, pu);
    s += '<path d="M' + f(xa0) + ' ' + y0 + ' L' + f(xb0) + ' ' + y0 + ' L' + f(xb1) + ' ' + f(y1 + (face ? 0 : -zig)) + ' L' + f(xa1) + ' ' + f(y1 - (face ? zig * 0 : 0)) + ' Z" fill="' + (face ? col : colD) + '" opacity="' + (face ? 1 : f(lerp(1, .6, pu))) + '"/>';
    if (face) s += line([[lerp(xa0, xb0, .3), y0 + 10], [lerp(xa1, xb1, .3), y1 - 8]], colL, 2.2, ' opacity=".7"');
    s += line([[xa0, y0], [xa1, y1]], INK, 1, ' opacity=".55"'); }
  var outline = [[-ww, y0], [ww, y0], [hw + sway, y1], [-hw + sway, y1]];
  s += '<path d="' + poly(outline) + '" fill="url(#phv)" opacity=".7"/>' + '<path d="' + poly(outline) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the hem: a zigzag of the folds when hanging, nearly straight when pulled flat
  var hem = []; for (var j = 0; j <= N; j++) hem.push([lerp(-hw, hw, j / N) + sway, y1 + (j % 2 ? lerp(-10, -2, pu) : 0)]); s += '<path d="M' + hem.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  // the waistband with its button and stitching
  s += solid([[-ww - 4, y0 - 32], [ww + 4, y0 - 32], [ww + 4, y0 + 2], [-ww - 4, y0 + 2]], "#d4708f", 2.2) + line([[-ww + 2, y0 - 26], [ww - 2, y0 - 26]], "#fbe3ea", 1, ' stroke-dasharray="4 3"') + line([[-ww + 2, y0 - 4], [ww - 2, y0 - 4]], "#fbe3ea", 1, ' stroke-dasharray="4 3"') + '<circle cx="' + (ww - 16) + '" cy="' + (y0 - 15) + '" r="6" fill="#f4efe6" stroke="' + INK + '" stroke-width="1.5"/>';
  return s;
}

/* ── a bell tent (local -260..260 × -250..200), after a photo of a real canvas bell tent, cut open at the front so the
   pole and the room inside show. o.pole 0..1: the centre pole pushed up, the canvas taut and the room tall */
function tent(o) {
  o = o || {}; var t = now(), k = o.pole == null ? 1 : o.pole, s = "", R = 210, wy = 150, wt = lerp(132, 92, k), ay = lerp(-40, -200, k), sag = lerp(46, 0, k);
  s += '<ellipse cx="0" cy="' + (wy + 18) + '" rx="' + (R + 40) + '" ry="22" fill="#2a2016" opacity=".14"/>';
  s += '<path d="M-260 ' + (wy + 12) + ' H260" stroke="#7d8a4a" stroke-width="3"/>' + Array.apply(null, Array(26)).map(function (_, i) { var x = -255 + i * 20 + 8 * rnd(i); return '<path d="M' + f(x) + ' ' + (wy + 12) + ' l-3 -9 M' + f(x + 3) + ' ' + (wy + 12) + ' l2 -11 M' + f(x + 6) + ' ' + (wy + 12) + ' l5 -8" stroke="#6b7a3a" stroke-width="1.4"/>'; }).join("");
  // guy ropes to pegs
  [-1, 1].forEach(function (sd) { s += line([[sd * R * .98, wt + 2], [sd * 252, wy + 10]], "#8a7a5c", 1.4) + '<path d="M' + (sd * 252 - 3) + ' ' + (wy + 4) + ' l3 10 l3 -10Z" fill="#6d5a3a"/>'; });
  // the walls (a short drum) and the cone; the cone sags between seams when the pole is low
  var cone = [[-R, wt], [-R * .5, lerp(wt, ay, .5) + sag], [0, ay], [R * .5, lerp(wt, ay, .5) + sag], [R, wt]];
  var wall = poly([[-R, wt], [R, wt], [R, wy], [-R, wy]]); s += '<path d="' + wall + '" fill="#efe5cf"/><path d="' + wall + '" fill="url(#phv)"/><path d="' + wall + '" fill="#000" filter="url(#phsol)"/>';
  for (var sm = 1; sm < 12; sm++) s += line([[-R + sm * R / 6, wt + 2], [-R + sm * R / 6, wy - 2]], "#cdbf9c", 1.2, ' opacity=".8"');
  s += '<path d="' + wall + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<path d="M' + -R + ' ' + wt + ' Q' + (-R * .5) + ' ' + f(lerp(wt, ay, .55) + sag * 1.6) + ' 0 ' + f(ay) + ' Q' + (R * .5) + ' ' + f(lerp(wt, ay, .55) + sag * 1.6) + ' ' + R + ' ' + wt + ' Z" fill="#f4ecd9" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  s += '<path d="M' + -R + ' ' + wt + ' Q' + (-R * .5) + ' ' + f(lerp(wt, ay, .55) + sag * 1.6) + ' 0 ' + f(ay) + ' Q' + (R * .5) + ' ' + f(lerp(wt, ay, .55) + sag * 1.6) + ' ' + R + ' ' + wt + ' Z" fill="url(#phv)" opacity=".8"/>';
  for (var i = 1; i < 8; i++) { var x = -R + i * R / 4; s += line([[x, wt], [x * .5, lerp(wt, ay, .5) + sag * (1 - Math.abs(x) / R)], [0, ay]], "#c9bc9a", 1.3, ' opacity=".8"'); }
  if (k < .6) for (var w = 0; w < 6; w++) { var xx = -150 + w * 60; s += line([[xx, wt - 8], [xx + 14, wt - 20 - 10 * rnd(w)], [xx + 26, wt - 6]], "#b8aa86", 1.3, ' opacity="' + f(1 - k) + '"'); }
  // the cut-away front: the room inside (shade), the pole from the ground to the peak, the floor
  var cut = [[-R * .62, wy], [-R * .62, wt + 4], [-R * .3, lerp(wt, ay, .6) + sag], [0, ay + 10], [R * .3, lerp(wt, ay, .6) + sag], [R * .62, wt + 4], [R * .62, wy]];
  s += '<path d="' + CR(cut, false) + ' Z" fill="#5b4a33"/>' + '<path d="' + CR(cut, false) + ' Z" fill="url(#phin)"/>';
  s += '<path d="M' + (-R * .62) + ' ' + wy + ' H' + (R * .62) + ' L' + (R * .5) + ' ' + (wy - 14) + ' H' + (-R * .5) + ' Z" fill="#8c7a58"/>';
  s += solid([[-5, wy - 6], [5, wy - 6], [4, ay + 14], [-4, ay + 14]], "#b07a43", 1.6) + line([[-1.5, wy - 10], [-1, ay + 18]], "#d9a66a", 1.4);
  s += '<path d="' + CR(cut, false) + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="7 4"/>';
  // the cap at the peak
  s += solid([[-14, ay + 4], [0, ay - 14], [14, ay + 4]], "#e3d6b8", 1.8);
  return { svg: s, apex: [0, ay] };
}

/* ── a block of the vaginal wall in section (local -230..230 × -200..210): the wet lining on top (stratified squamous cells,
   flat at the surface), the lamina propria full of capillaries with blood moving in them, the muscle below.
   o.wound 0..1 a small tear in the lining; o.heal 0..1 it closes: new cells creep in from the edges */
function lining(o) {
  o = o || {}; var t = now(), s = "", wd = o.wound || 0, hl = o.heal || 0, dep = 70 * wd * (1 - hl);
  var top = -120, ep = -70, lp = 40, bt = 170, X0 = -210, X1 = 170, dx = 40, dy = -40;
  // top face (the surface, wet) and the side face
  s += '<path d="M' + X0 + ' ' + top + ' L' + (X0 + dx) + ' ' + (top + dy) + ' L' + (X1 + dx) + ' ' + (top + dy) + ' L' + X1 + ' ' + top + ' Z" fill="' + MUCL + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 6; i++) s += line([[X0 + 30 + i * 60, top - 6], [X0 + 60 + i * 60, top - 30]], "#fff", 2, ' opacity=".4"');
  s += '<path d="M' + X1 + ' ' + top + ' L' + (X1 + dx) + ' ' + (top + dy) + ' L' + (X1 + dx) + ' ' + (bt + dy) + ' L' + X1 + ' ' + bt + ' Z" fill="#c06b66" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M' + X1 + ' ' + top + ' L' + (X1 + dx) + ' ' + (top + dy) + ' L' + (X1 + dx) + ' ' + (bt + dy) + ' L' + X1 + ' ' + bt + ' Z" fill="url(#phh)" opacity=".7"/>';
  // the front face: muscle, lamina propria, epithelium
  s += '<rect x="' + X0 + '" y="' + lp + '" width="' + (X1 - X0) + '" height="' + (bt - lp) + '" fill="' + MUS + '"/>';
  for (var m = 0; m < 10; m++) { var my = lp + 8 + m * 12.5; s += line([[X0 + 4, my], [X0 + 120, my + 4], [X0 + 250, my - 3], [X1 - 4, my + 2]], MUSD, 1.3, ' opacity=".6"'); }
  for (var mm = 0; mm < 14; mm++) { var cx = X0 + 15 + mm * 27, cy = lp + 30 + 70 * rnd(mm); s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="6" ry="2" fill="#7a2a28" opacity=".55"/>'; }
  s += '<rect x="' + X0 + '" y="' + ep + '" width="' + (X1 - X0) + '" height="' + (lp - ep) + '" fill="#f4d6c9"/>';
  for (var fbr = 0; fbr < 18; fbr++) { var fy = ep + 6 + 100 * rnd(fbr + 3), fx = X0 + 380 * rnd(fbr + 40); s += '<path d="M' + f(fx) + ' ' + f(fy) + ' q20 -6 40 2" stroke="#e2b2a4" stroke-width="1.2" fill="none"/>'; }
  // capillary loops rising into each ridge under the lining, an arteriole and a venule along the bottom, blood moving in them
  var cap = "";
  cap += line([[X0, lp - 14], [X0 + 120, lp - 10], [X0 + 250, lp - 16], [X1, lp - 12]], "#b8262b", 5) + line([[X0, lp - 4], [X0 + 130, lp - 2], [X0 + 260, lp - 6], [X1, lp - 3]], "#6d3f7a", 5);
  for (var c = 0; c < 9; c++) { var bx = X0 + 22 + c * 42, hgt = 52 + 10 * rnd(c);
    var loop = [[bx - 7, lp - 12], [bx - 9, lp - 12 - hgt * .6], [bx - 4, lp - 12 - hgt], [bx + 4, lp - 12 - hgt], [bx + 9, lp - 12 - hgt * .6], [bx + 7, lp - 4]];
    cap += line(loop, "#c0392b", 3.2) + line(loop, "#e7655f", 1.2, ' opacity=".8"');
    for (var b = 0; b < 3; b++) { var pp = along(loop, ((t * .45 + b / 3 + c * .13) % 1)); cap += '<circle cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" r="2.1" fill="#7d1316"/>'; } }
  s += cap;
  // the epithelium: rows of cells, round and dark-nucleated at the base, flattening toward the surface
  var epi = "";
  for (var row = 0; row < 7; row++) { var ry = top + 6 + row * 7.6, flat = 1 - row / 7, cw = lerp(12, 26, flat), ch = lerp(8, 4, flat);
    for (var cc = 0; cc < 30; cc++) { var ex = X0 + (cc + (row % 2) * .5) * cw; if (ex > X1 - 4) break;
      var inW = wd > 0 && Math.abs(ex - (-20)) < 40 * (1 - hl * .9) && ry < top + 6 + dep; if (inW) continue;
      epi += '<ellipse cx="' + f(ex + cw / 2) + '" cy="' + f(ry) + '" rx="' + f(cw / 2 - .6) + '" ry="' + f(ch / 2 + .8) + '" fill="' + (row > 4 ? "#eeb3ac" : "#f6cfc8") + '" stroke="#c98a86" stroke-width=".8"/>' + (row > 2 ? '<ellipse cx="' + f(ex + cw / 2) + '" cy="' + f(ry) + '" rx="' + f(cw * .12) + '" ry="1.6" fill="#7a4a8a" opacity=".8"/>' : ''); } }
  s += '<rect x="' + X0 + '" y="' + top + '" width="' + (X1 - X0) + '" height="' + (ep - top) + '" fill="#f8dcd6"/>' + epi;
  // the tear: a V cut into the lining, a red clot in it, closing as it heals
  if (wd > 0) { var wv = 40 * (1 - hl * .9); s += '<path d="M' + f(-20 - wv) + ' ' + top + ' L-20 ' + f(top + dep + 4) + ' L' + f(-20 + wv) + ' ' + top + ' Z" fill="#b8262b" stroke="' + INK + '" stroke-width="1.6" opacity="' + f(1 - hl * .7) + '"/>';
    if (hl > 0) for (var nc = 0; nc < 6; nc++) { var kk = clamp(hl * 1.4 - nc * .1); s += '<ellipse cx="' + f(-20 + (nc % 2 ? 1 : -1) * (wv - kk * wv * .8)) + '" cy="' + f(top + 8 + nc * 6) + '" rx="8" ry="3" fill="#f6cfc8" stroke="#c98a86" stroke-width=".8" opacity="' + f(kk) + '"/>'; } }
  s += '<rect x="' + X0 + '" y="' + top + '" width="' + (X1 - X0) + '" height="' + (bt - top) + '" fill="url(#phs)"/><rect x="' + X0 + '" y="' + top + '" width="' + (X1 - X0) + '" height="' + (bt - top) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  s += line([[X0, ep], [X1, ep]], INK, 1, ' opacity=".5"') + line([[X0, lp], [X1, lp]], INK, 1, ' opacity=".5"');
  return { svg: s, y: { surf: top, epi: (top + ep) / 2, lp: (ep + lp) / 2, mus: (lp + bt) / 2 }, x0: X0, x1: X1 };
}

/* ── the open mouth from the front, close (local -200..200 × -150..150): lips, both rows of teeth, the tongue, and the
   inner cheek beside the back teeth with a small bite sore. o.heal 0..1 the sore fades */
function mouth(o) {
  o = o || {}; var t = now(), hl = o.heal || 0, s = "", br = alive(t, 1, 1.2, 1.1);
  s += '<ellipse cx="0" cy="0" rx="210" ry="160" fill="' + SKIN + '"/><ellipse cx="0" cy="0" rx="210" ry="160" fill="url(#phs)"/>';
  var out = [[-150, 0], [-120, -62], [-60, -86], [-20, -78], [0, -84], [20, -78], [60, -86], [120, -62], [150, 0], [120, 80 + br], [60, 108 + br], [0, 114 + br], [-60, 108 + br], [-120, 80 + br]];
  var inn = [[-124, 0], [-100, -46], [-50, -60], [0, -56], [50, -60], [100, -46], [124, 0], [100, 60 + br], [50, 80 + br], [0, 84 + br], [-50, 80 + br], [-100, 60 + br]];
  s += solid(out, "#c9737a", 2.4);
  s += '<path d="' + CR(inn, true) + '" fill="#4a1a1e"/>';
  // the inner cheek on the right, pink mucosa with its pale line, and the bite sore
  var ck = [[80, -44], [112, -38], [124, 0], [112, 50], [84, 56], [96, 10]];
  s += clipTo(inn, solid(ck, "#e7948f", 1.4) + line([[94, -30], [104, 0], [98, 36]], "#f3c6bf", 2.4) +
    (hl < 1 ? '<ellipse cx="104" cy="12" rx="' + f(11 * (1 - hl * .8)) + '" ry="' + f(7 * (1 - hl * .8)) + '" fill="#c0392b" opacity="' + f(.6 * (1 - hl)) + '"/><ellipse cx="104" cy="12" rx="' + f(7 * (1 - hl)) + '" ry="' + f(4.5 * (1 - hl)) + '" fill="#f2e6b8" stroke="#c9a65e" stroke-width=".8" opacity="' + f(1 - hl) + '"/>' : ''));
  // the tongue with its middle groove
  s += clipTo(inn, solid([[-80, 84], [-70, 30], [-30, 12], [0, 16], [30, 12], [70, 30], [80, 84]], "#d9767a", 1.8) + line([[0, 22], [0, 80]], "#b95a60", 2));
  // the teeth: upper and lower rows, incisors big in front, the back teeth smaller and darker
  var tt = "";
  [[-1, -54], [1, 80]].forEach(function (rw) { for (var i = -5; i <= 5; i++) { if (i === 0) continue; var c = (i - Math.sign(i) * .5), x = c * 19 * (1 - Math.abs(c) * .03), w = 19 - Math.abs(c) * 1.4, h = (rw[0] < 0 ? 24 : 18) - Math.abs(c) * 1.6, y = rw[1] + Math.pow(Math.abs(c), 1.6) * (rw[0] < 0 ? 1.4 : -1.6);
      var tp = rw[0] < 0 ? [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 1, y + h], [x - w / 2 + 1, y + h]] : [[x - w / 2 + 1, y - h], [x + w / 2 - 1, y - h], [x + w / 2, y], [x - w / 2, y]];
      tt += '<path d="' + CR(tp, true, .4) + '" fill="' + (Math.abs(c) > 3 ? "#e9e1cc" : "#fbf6ea") + '" stroke="' + INK + '" stroke-width="1.2"/>'; } });
  s += clipTo(inn, tt + '<path d="' + CR(inn, true) + '" fill="url(#phin)"/>');
  s += '<path d="' + CR(inn, true) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  s += line([[-60, 94 + br], [0, 100 + br], [60, 94 + br]], "#fff", 3, ' opacity=".3"');
  return s;
}

/* ── the vaginal flora under the microscope (local circle r 200): big flat lining cells with their nuclei and the
   rod-shaped lactobacilli on and between them, after a Gram stain. Alive: the rods drift a little */
function flora(o) {
  o = o || {}; var t = now(), s = "", R = 200, cid = "phfl" + (++CID);
  s += '<clipPath id="' + cid + '"><circle r="' + R + '"/></clipPath><g clip-path="url(#' + cid + ')"><circle r="' + R + '" fill="#f6dfe6"/>';
  for (var i = 0; i < 6; i++) { var cx = -150 + 300 * rnd(i + 3), cy = -150 + 300 * rnd(i + 30), pts = [];
    for (var a = 0; a < 7; a++) { var r = 70 + 26 * rnd(i * 7 + a); pts.push([cx + Math.cos(a / 7 * 6.283 + i) * r, cy + Math.sin(a / 7 * 6.283 + i) * r * .8]); }
    s += '<path d="' + CR(pts, true, .5) + '" fill="#f2c8d6" stroke="#c98aa8" stroke-width="1.5" opacity=".95"/><ellipse cx="' + f(cx + 6) + '" cy="' + f(cy) + '" rx="10" ry="8" fill="#9b5aa0" opacity=".85"/>'; }
  for (var b = 0; b < 90; b++) { var bx = -190 + 380 * rnd(b + 100) + alive(t, b, 2, .7), by = -190 + 380 * rnd(b + 300) + alive(t, b + 9, 2, .6), ang = 360 * rnd(b + 600), L = 18 + 10 * rnd(b + 700);
    s += '<g transform="translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(ang) + ')"><rect x="' + f(-L / 2) + '" y="-3.2" width="' + f(L) + '" height="6.4" rx="3.2" fill="#7b2f8f" stroke="#4d1660" stroke-width=".8"/><rect x="' + f(-L / 2 + 3) + '" y="-2" width="' + f(L * .4) + '" height="1.6" rx=".8" fill="#fff" opacity=".35"/></g>'; }
  s += '<circle r="' + R + '" fill="url(#phin)"/></g><circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="6"/><circle r="' + (R + 8) + '" fill="none" stroke="#5a5048" stroke-width="10"/>';
  return s;
}

/* ── the pH scale 0..14 with markers (local 0..w × 0..60), a flat chart */
function phScale(w, marks, k) {
  k = k == null ? 1 : k; var s = '<g data-flat="1">', cols = ["#c0392b", "#d6542f", "#e7802f", "#efa83a", "#efcf4a", "#cfd94e", "#8fc65a", "#4fae6a", "#3d9b8a", "#3f86a8", "#4a6fb0", "#5a58a8", "#6b479c", "#6e3b8a"];
  for (var i = 0; i < 14; i++) s += '<rect x="' + f(i * w / 14) + '" y="0" width="' + f(w / 14 + .5) + '" height="26" fill="' + cols[i] + '"/>' + '<text x="' + f((i + .5) * w / 14) + '" y="46" text-anchor="middle" style="font:700 15px \'Noto Serif\';fill:' + INK + '">' + i + '</text>';
  s += '<rect x="0" y="0" width="' + w + '" height="26" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  (marks || []).forEach(function (m) { var x = m[0] / 14 * w; s += G("", '<path d="M' + f(x) + ' -4 l-8 -14 h16 Z" fill="' + (m[2] || INK) + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<text x="' + f(x) + '" y="-24" text-anchor="middle" style="font:800 19px \'Noto Sans Arabic\';fill:' + (m[2] || INK) + '">' + m[1] + '</text>', k); });
  return s + '</g>';
}

/* ── a glass of tomato juice with a tomato beside it (local -120..120 × -150..140) */
function tomatoJuice() {
  var s = "", t = now();
  s += '<ellipse cx="0" cy="132" rx="120" ry="12" fill="#2a2016" opacity=".14"/>';
  s += '<path d="M-58 -130 L58 -130 L46 126 L-46 126 Z" fill="#fbf8f1" opacity=".5" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-54 -84 L54 -84 L46 122 L-46 122 Z" fill="#c8322a"/><path d="M-54 -84 L54 -84 L46 122 L-46 122 Z" fill="url(#phv)"/><ellipse cx="0" cy="-84" rx="54" ry="7" fill="#e0574a" stroke="#8c1f1a" stroke-width="1.2"/>';
  s += line([[-40, -120], [-32, 110]], "#fff", 5, ' opacity=".5"');
  var tp = [[70, 96], [84, 62], [118, 54], [150, 66], [162, 98], [148, 128], [112, 136], [80, 124]];
  s += solid(tp, "#d23a2c", 2.2) + '<ellipse cx="100" cy="74" rx="14" ry="7" fill="#fff" opacity=".35"/>' + '<path d="M116 56 l-10 -8 l12 2 l0 -12 l6 12 l12 -4 l-8 10 l10 6 l-14 0 Z" fill="#5f8a3a" stroke="' + INK + '" stroke-width="1.4"/>';
  return s;
}

/* ── small warning icons for the three signs (local -60..60) */
function bolt(c) { return '<path d="M8 -58 L-30 6 L-4 6 L-14 58 L30 -10 L4 -10 Z" fill="' + (c || "#f0b429") + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 -58 L-30 6 L-4 6 L-14 58 L30 -10 L4 -10 Z" fill="url(#phv)"/>'; }
function weight() { return '<path d="M-18 -40 a18 18 0 1 1 36 0" fill="none" stroke="' + INK + '" stroke-width="10"/><path d="M-18 -40 a18 18 0 1 1 36 0" fill="none" stroke="#6c7a86" stroke-width="6"/>' + solid([[-40, -30], [40, -30], [52, 50], [-52, 50]], "#5d6872", 2.4) + '<text x="0" y="24" text-anchor="middle" style="font:800 26px \'Noto Serif\';fill:#f4efe6">kg</text>'; }
function drops() { var s = ""; [[-22, -10, 1], [20, -26, .8], [10, 30, .9]].forEach(function (d) { s += '<g transform="translate(' + d[0] + ' ' + d[1] + ') scale(' + d[2] + ')"><path d="M0 -32 C14 -10 24 2 24 14 a24 24 0 0 1 -48 0 C-24 2 -14 -10 0 -32 Z" fill="#9cc7e6" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="-8" cy="8" rx="5" ry="9" fill="#fff" opacity=".6"/></g>'; }); return s; }

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, MUS: MUS, MUC: MUC },
  pelvisSide: pelvisSide, rugae: rugae, skirt: skirt, tent: tent, lining: lining, mouth: mouth, flora: flora, phScale: phScale, tomatoJuice: tomatoJuice,
  bolt: bolt, weight: weight, drops: drops, line: line, solid: solid, shape: shape, G: G, place: place, CR: CR, along: along, rnd: rnd, now: now };
})();
