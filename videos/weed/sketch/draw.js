/* «الحشيش والبانجو» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes
   from reference pictures (refs/SOURCES.md): the brain from a sagittal-section photo (outline traced, refs/trace/brain.json),
   the synapse from a labelled synapse diagram, the cannabis leaf from a leaf photo, Al-Azhar from photos of the mosque.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var WD = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="wdh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="wdhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="wdv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="wds" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="wdin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="wdmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="wdmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="wdpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="wdcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="wdiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="wdscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="wdskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="wdfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="wdlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="wdglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="wdsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="wdfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="wdsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="wdblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "wdc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "wdc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#wdh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'wdv') + ')" stroke="none"/>' + (id === 'wdin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#wdsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function Ld(pts) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z'; }
function solidP(pts, fill, sw, id) { var d = Ld(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'wdv') + ')"/><path d="' + d + '" fill="#000" filter="url(#wdsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function clipP(pts, inner) { var id = "wdc" + (++CID); return '<clipPath id="' + id + '"><path d="' + Ld(pts) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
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
var BRAIN = [[282, 2], [253, 5], [233, 16], [211, 12], [184, 21], [159, 33], [135, 48], [112, 65], [90, 85], [72, 107], [54, 129], [41, 154], [29, 179], [20, 206], [13, 233], [7, 261], [2, 289], [0, 318], [3, 347], [7, 374], [20, 399], [33, 423], [59, 433], [77, 455], [96, 476], [118, 497], [143, 510], [171, 511], [199, 505], [208, 531], [224, 553], [220, 582], [216, 610], [228, 624], [258, 622], [275, 607], [281, 580], [289, 552], [296, 525], [308, 500], [325, 477], [346, 457], [363, 434], [364, 405], [358, 377], [345, 396], [337, 412], [329, 388], [337, 364], [359, 350], [376, 345], [386, 367], [380, 381], [390, 407], [408, 428], [435, 435], [462, 445], [483, 442], [505, 451], [533, 444], [559, 433], [581, 415], [586, 395], [603, 385], [613, 359], [616, 342], [614, 322], [626, 301], [616, 280], [609, 255], [600, 228], [593, 203], [589, 182], [569, 168], [566, 147], [548, 124], [528, 104], [520, 95], [508, 87], [489, 81], [469, 66], [445, 56], [422, 45], [404, 31], [381, 17], [356, 11], [333, 16], [324, 15], [319, 3], [300, 15]];
var GM = "#e2b08c", GMD = "#c58763", WM = "#f3e0c6", WMD = "#dcc3a0", CB = "#d9a07a", STEM = "#ecd3b2";
function tx(pts, dx, dy, k) { return pts.map(function (p) { return [p[0] * k + dx, p[1] * k + dy]; }); }
function t() { return now(); }
function alive(seed, amp, sp) { return Math.sin(t() * (sp || 1.3) + seed * 2.1) * (amp || 1); }
function hatchIn(pts, ang, op) { return clipTo(pts, '<rect x="-2000" y="-2000" width="4000" height="4000" fill="url(#wdh)" opacity="' + (op || .6) + '"/>'); }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op || .16) + '" filter="url(#wdsoft)"/>'; }
function txt(x, y, s, w, col, str, anchor, fam) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + w + ' ' + s + 'px ' + (fam || "'Noto Sans Arabic'") + ';fill:' + (col || INK) + '">' + str + '</text>'; }

/* ---------- the brain, sagittal cut (traced from a real midsagittal section; the front of the head is on the right) ----------
   o.hi: "pfc" (frontal planning part glows) | "fear" (amygdala + hippocampus glow) | "mood" (limbic ring) ; o.dots: 0..1 THC spread ;
   o.thin: 0..1 frontal cortex thinner ; o.locks: show CB1-rich areas as small dots */
var CBL = [[48,335],[100,318],[170,316],[232,326],[250,362],[246,420],[236,470],[200,492],[140,492],[92,465],[58,420],[44,378]];
var STEMP = [[238,312],[300,312],[338,340],[356,372],[340,408],[310,430],[296,470],[284,530],[276,604],[222,604],[224,530],[226,456],[232,392]];
var CCO = [[168,300],[178,240],[222,196],[300,178],[386,190],[440,226],[462,272],[452,300],[432,296]];
var CCI = [[432,296],[422,262],[390,228],[318,212],[250,224],[212,254],[200,300],[188,316]];
function brain(o) {
  o = o || {}; var out = "", i, P = BRAIN, cx = 330, cy = 280;
  out += shadow(330, 600, 250, 26, .12);
  out += solid(P, GM, 3);
  // white matter core, inset from the cortex, with fingers into each gyrus (thinner cortex in front when o.thin)
  var inner = [], fing = "", sul = "";
  for (i = 0; i < P.length; i++) { var p = P[i], dx = cx - p[0], dy = cy - p[1], d = Math.hypot(dx, dy) || 1, front = p[0] > 440 && p[1] < 330 ? 1 : 0;
    var depth = 52 - (o.thin || 0) * 22 * front; inner.push([p[0] + dx / d * depth, p[1] + dy / d * depth]); }
  var cereb = function (p) { return !(p[0] < 250 && p[1] > 300) && !(p[1] > 420 && p[0] > 190 && p[0] < 320) && !(p[0] > 300 && p[0] < 380 && p[1] > 330); };
  out += clipTo(P, shape(inner, WM, 0) + '<path d="' + CR(inner, true) + '" fill="none" stroke="' + WMD + '" stroke-width="2"/>');
  // sulci: dark folds from the surface inward, and white cores up the gyri between them
  var ks = 0;
  for (i = 0; i < P.length; i++) { var a = P[i]; if (!cereb(a)) continue; ks++; var b = inner[i], n = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(n[0], n[1]) || 1, u = [n[0] / L, n[1] / L], w = [-u[1], u[0]];
    var pt = function (d, side) { return [a[0] + u[0] * d + w[0] * side, a[1] + u[1] * d + w[1] * side]; };
    if (ks % 3 === 0) { // a sulcus: a tapered groove curving into the white matter, its walls lit on one side
      var dep = L * (1.0 + rnd(i) * .35), sg = rnd(i + 3) > .5 ? 1 : -1, C = [], Lf = [], Rt = [], k;
      for (k = 0; k <= 6; k++) { var q = k / 6; C.push(pt(-3 + dep * q, sg * 12 * Math.sin(q * Math.PI * 1.2))); }
      for (k = 0; k <= 6; k++) { var q2 = k / 6, ww = lerp(8, 1.5, q2), c0 = C[Math.max(0, k - 1)], c1 = C[Math.min(6, k + 1)], tx0 = c1[0] - c0[0], ty0 = c1[1] - c0[1], tl = Math.hypot(tx0, ty0) || 1, nx = -ty0 / tl, ny = tx0 / tl;
        Lf.push([C[k][0] + nx * ww, C[k][1] + ny * ww]); Rt.push([C[k][0] - nx * ww, C[k][1] - ny * ww]); }
      var wedge = Lf.concat(Rt.reverse());
      sul += '<path d="' + CR(wedge, true) + '" fill="#8a5038" stroke="#5e3322" stroke-width="1.2"/>' + line(Lf.slice(0, 5), "#f6d2b6", 2, ' opacity=".8"');
    } else if (ks % 3 === 1) { var g0 = pt(L * 1.15, 0), g1 = pt(L * .4, 0); fing += line([g0, g1], WM, 12 + rnd(i) * 4); }
    else { var c2 = pt(L * .25, 0); fing += '<ellipse cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" rx="12" ry="7" fill="#f3cfb2" opacity=".55" transform="rotate(' + f(Math.atan2(w[1], w[0]) * 57.3) + ' ' + f(c2[0]) + ' ' + f(c2[1]) + ')"/>'; } }
  out += clipTo(P, fing + sul);
  // cerebellum with its leaves (folia) and the arbor vitae
  var cb = solid(CBL, CB, 2.6), arb = "";
  for (i = 0; i < 9; i++) { var an = Math.PI * (.62 + i * .12), r1 = 95 + rnd(i) * 20, e = [205 + Math.cos(an) * r1, 412 - Math.sin(an) * r1 * .9];
    arb += line([[205, 412], [205 + Math.cos(an) * r1 * .55, 412 - Math.sin(an) * r1 * .5], e], WM, 7 - i * .2) ;
    for (var j = 0; j < 3; j++) { var k = .45 + j * .2, bp = [205 + Math.cos(an) * r1 * k, 412 - Math.sin(an) * r1 * .9 * k], an2 = an + (j % 2 ? .35 : -.35); arb += line([bp, [bp[0] + Math.cos(an2) * 26, bp[1] - Math.sin(an2) * 22]], WM, 3); } }
  var fol = ""; for (i = 0; i < 34; i++) { var a2 = Math.PI * (.5 + i / 34 * 1.05), rr = 112 + (i % 3) * 6; fol += line([[205 + Math.cos(a2) * 40, 412 - Math.sin(a2) * 36], [205 + Math.cos(a2) * rr, 412 - Math.sin(a2) * rr * .82]], "#9c6446", 1.1, ' opacity=".55"'); }
  out += cb + clipTo(CBL, fol + arb + '<circle cx="205" cy="412" r="16" fill="' + WM + '"/>');
  // brainstem: midbrain, pons bulging to the front, medulla
  out += solid(STEMP, STEM, 2.6) + clipTo(STEMP, line([[270, 330], [285, 420], [256, 600]], WMD, 10, ' opacity=".7"') +
    [0, 1, 2, 3, 4, 5].map(function (q) { return line([[300, 352 + q * 12], [348, 368 + q * 9]], "#c9a57c", 1.4); }).join("") + hatchBand([[230, 330], [228, 450], [226, 600]], 18, .7));
  out += '<path d="M332 343 Q348 358 344 378" fill="none" stroke="' + INK + '" stroke-width="2"/>' + solid([[338, 372], [356, 374], [358, 392], [342, 394]], "#d9a27c", 1.6);
  // corpus callosum, fornix, thalamus, hypothalamus
  var CC = CCO.concat(CCI);
  out += solid(CC, "#f7ecd9", 2.4) + clipTo(CC, [0, 1, 2, 3, 4, 5, 6].map(function (q) { return '<path d="' + CR(CCO.map(function (p, ii) { var r = CCI[CCI.length - 1 - ii] || p; return [lerp(p[0], r[0], q / 7), lerp(p[1], r[1], q / 7)]; }), false) + '" fill="none" stroke="#d8c09a" stroke-width="1.2"/>'; }).join(""));
  out += line([[214, 300], [240, 250], [300, 236], [370, 246], [404, 290], [392, 320]], "#f1e1c6", 9) + line([[214, 300], [240, 250], [300, 236], [370, 246], [404, 290], [392, 320]], INK, 1.3, ' opacity=".5"');
  var TH = [[262, 300], [290, 268], [340, 262], [384, 284], [380, 318], [336, 332], [286, 326]];
  out += solid(TH, "#e8b993", 2) + clipTo(TH, hatchBand([[290, 330], [380, 322]], 16, .6));
  // the front part that plans (prefrontal), the fear centre (amygdala) and memory (hippocampus), drawn as inner parts
  var PFC = [[470, 110], [540, 170], [585, 250], [592, 330], [560, 360], [500, 330], [468, 260], [452, 190]];
  var AMY = [[404, 382], [420, 368], [440, 372], [446, 390], [432, 404], [412, 402]];
  var HIP = [[322, 382], [350, 366], [384, 370], [404, 384], [392, 396], [360, 392], [332, 398]];
  var on = function (k) { return o.hi === k; }, gl = .55 + .25 * Math.sin(t() * 3);
  if (on("pfc")) out += clipTo(P, '<path d="' + CR(PFC, true) + '" fill="' + ORANGE + '" opacity="' + f(gl * .55) + '"/>') + '<path d="' + CR(PFC, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="9 6"/>';
  if (on("fear") || on("mood")) { out += solid(HIP, on("mood") ? "#c98a5c" : "#d9a27c", 2) + solid(AMY, ORANGE, 2) + '<circle cx="425" cy="386" r="' + f(30 + 6 * Math.sin(t() * 3)) + '" fill="' + ORANGE + '" opacity=".22"/>'; }
  if (on("mood")) out += '<path d="' + CR(CCO, false) + '" fill="none" stroke="' + OLIVE + '" stroke-width="7" opacity=".55"/>';
  // THC spreading through the CB1-rich areas (cortex, hippocampus, cerebellum, basal ganglia)
  if (o.dots) { var dd = "", N = Math.round(90 * o.dots); for (i = 0; i < N; i++) { var q = P[Math.floor(rnd(i * 3) * P.length)], r2 = .1 + rnd(i * 7) * .8, x = lerp(q[0], cx, r2) + Math.sin(t() * 1.4 + i) * 3, y = lerp(q[1], cy, r2) + Math.cos(t() * 1.2 + i) * 3;
      dd += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(3.2 + rnd(i) * 2.5) + '" fill="' + ORANGE + '" stroke="#fff" stroke-width=".8" opacity=".9"/>'; }
    for (i = 0; i < N / 3; i++) { var x2 = 80 + rnd(i * 5) * 150, y2 = 340 + rnd(i * 11) * 130; dd += '<circle cx="' + f(x2) + '" cy="' + f(y2) + '" r="3.5" fill="' + ORANGE + '" stroke="#fff" stroke-width=".8"/>'; }
    out += clipTo(P, dd); }
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return out;
}
var BRAINPT = { pfc: [540, 230], amy: [425, 386], hip: [360, 384], cb: [140, 410], stem: [255, 540], cc: [320, 195], th: [330, 296], cortex: [300, 60] };

/* ---------- a key and a lock-shaped receptor ---------- */
function key(x, y, s, rot, col, glow) { var c = col || OLIVE, d = col === ORANGE ? "#8e3a1c" : "#3c421f";
  var body = '<circle cx="0" cy="0" r="13" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><circle cx="-2" cy="-2" r="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<path d="M11 -4 H52 V-1 H48 V7 H43 V2 H38 V8 H33 V2 H11 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M13 -3 H50" stroke="#fff" stroke-width="1.4" opacity=".5"/><circle cx="-5" cy="-6" r="3" fill="#fff" opacity=".45"/>';
  return (glow ? '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(30 * s) + '" fill="' + c + '" opacity=".22" filter="url(#wdsoft)"/>' : '') + place(x, y, s, body, rot || 0); }
// CB1 receptor: seven helices crossing the membrane, with the pocket (the "lock") on the cleft side
function receptor(x, y, s, st) { st = st || {}; var c = st.off ? "#b8b2a6" : "#7d9aae", cd = st.off ? "#8a857b" : "#4a6f8a", g = "";
  for (var i = 0; i < 7; i++) { var hx = -42 + i * 14, hy = (i % 2 ? 4 : -4); g += '<rect x="' + (hx - 6) + '" y="' + (-34 + hy) + '" width="12" height="62" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + [0, 1, 2, 3, 4].map(function (q) { return '<path d="M' + (hx - 6) + ' ' + (-26 + hy + q * 11) + ' q6 5 12 0" fill="none" stroke="' + cd + '" stroke-width="1.3"/>'; }).join(""); }
  g += '<path d="M-22 28 Q-22 46 0 46 Q22 46 22 28" fill="' + (st.off ? "#a49e92" : cd) + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-6 30 h12 v10 l-3 6 h-6 l-3 -6 z" fill="#2a2016"/>';
  return place(x, y, s, g) + (st.off ? "" : ""); }

/* ---------- the synapse (after the labelled synapse diagram): the nerve ending on top with vesicles and mitochondria,
   CB1 locks in its membrane, the cleft, the next nerve below that sends up the brain's own keys (retrograde) ----------
   o.mode: "natural" | "thc" | "tolerance" ; o.k: 0..1 progress of the keys ; o.off: how many locks pulled in (0..5) */
var BULB = [[250, -40], [350, -40], [356, 70], [410, 130], [492, 196], [540, 272], [544, 336], [512, 372], [300, 384], [88, 372], [56, 336], [60, 272], [108, 196], [190, 130], [244, 70]];
var DEND = [[20, 470], [580, 470], [596, 540], [588, 760], [12, 760], [4, 540]];
function synapse(o) {
  o = o || {}; var out = "", i, T = t();
  out += solid(DEND, "#e7a59a", 3) + clipTo(DEND, hatchBand([[20, 740], [580, 740]], 40, .5) + [0, 1, 2, 3, 4, 5].map(function (q) { return '<circle cx="' + (80 + q * 90) + '" cy="' + (600 + (q % 2) * 50) + '" r="5" fill="#c9776c"/>'; }).join(""));
  out += solid(BULB, "#eeb3a6", 3);
  // microtubules running down the axon
  out += clipTo(BULB, [0, 1, 2, 3].map(function (q) { return line([[272 + q * 18, -40], [270 + q * 22, 90], [200 + q * 66, 200]], "#c98a80", 2.2, ' stroke-dasharray="10 5"'); }).join(""));
  // mitochondria with cristae
  [[170, 250, -20], [430, 240, 25]].forEach(function (m, ii) { var g = '<ellipse cx="0" cy="0" rx="58" ry="26" fill="#d9675a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="0" rx="50" ry="19" fill="#f0a294" stroke="#a74a3f" stroke-width="1.4"/>' +
      '<path d="M-44 0 q8 -18 14 0 q6 18 14 0 q6 -18 14 0 q6 18 14 0 q6 -18 14 0 q6 18 14 0" fill="none" stroke="#a74a3f" stroke-width="2.2"/><ellipse cx="-14" cy="-10" rx="26" ry="5" fill="#fff" opacity=".35"/>';
    out += place(m[0], m[1] + alive(ii, 2), 1, g, m[2]); });
  // vesicles full of the nerve's signal
  var VS = [[250, 230], [300, 262], [350, 228], [220, 300], [290, 318], [370, 300], [420, 330], [160, 330], [330, 172], [470, 300]];
  VS.forEach(function (v, ii) { var x = v[0] + alive(ii, 3, 1.1), y = v[1] + alive(ii + 4, 3, .9); out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="21" fill="#bfe0e8" stroke="' + INK + '" stroke-width="1.8"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="21" fill="url(#wdv)"/>' + [0, 1, 2, 3, 4].map(function (q) { return '<circle cx="' + f(x - 9 + rnd(ii * 9 + q) * 18) + '" cy="' + f(y - 9 + rnd(ii * 5 + q) * 18) + '" r="2.6" fill="' + BLUE + '"/>'; }).join(""); });
  // the CB1 locks in the membrane of the ending
  var LX = [130, 215, 300, 385, 470], off = o.off || 0;
  LX.forEach(function (x, ii) { var isOff = ii < off; out += isOff ? '<circle cx="' + x + '" cy="276" r="38" fill="#f6d9d0" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4"/>' + receptor(x, 280, .5, { off: 1 }) : receptor(x, 386, .62, {}); });
  // keys: the brain's own (olive, from below, retrograde) or THC (orange, from the side, and they stay)
  var mode = o.mode || "natural", k = o.k == null ? 1 : o.k;
  LX.forEach(function (x, ii) { if (ii < off) return; var dock = [x - 2, 432];
    if (mode === "natural") { var ph = (T * .45 + ii * .21) % 1, kk = Math.min(1, k * 1.2), y = lerp(560, 432, Math.min(1, ph * 1.6)), gone = ph > .75;
      if (!gone) out += key(x - 2, y, .62, -90, OLIVE); }
    else { var st = lerp(0, 1, Math.min(1, k * 1.3 - ii * .06)), sx = lerp(-80 - ii * 60, x - 2, st), sy = lerp(450 + ii * 8, 432, st);
      out += key(sx, sy, .62, -90, ORANGE, st >= 1); } });
  if (mode !== "natural") for (i = 0; i < 14; i++) { var px = ((T * 40 + i * 60) % 700) - 60, py = 446 + Math.sin(i * 1.7 + T) * 10; out += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="3" fill="' + ORANGE + '" opacity=".6"/>'; }
  return out;
}
var SYN = { lock: [300, 386], cleft: [300, 440], ves: [290, 262], mito: [170, 250], dend: [300, 640], axon: [300, 20] };

/* ---------- cannabis leaf (seven serrated leaflets, proportions from the leaf photo) ---------- */
function leaflet(L, W, teeth) { var a = [], b = [], i, n = teeth || 16;
  for (i = 0; i <= n; i++) { var u = i / n, w = W * Math.pow(Math.sin(Math.PI * Math.pow(u, .8)), 1.1), saw = i % 2 ? 0 : -W * .22 * Math.sin(Math.PI * u);
    a.push([-(w + saw), -u * L]); b.push([w + saw, -u * L]); }
  return a.concat(b.reverse().slice(1)); }
function leaf(x, y, s, rot, o) { o = o || {}; var out = "", LS = [.42, .66, .86, 1, .86, .66, .42], AN = [-100, -66, -33, 0, 33, 66, 100], i;
  var g = line([[0, 0], [0, 150]], "#4b6a2a", 7) + line([[0, 0], [0, 150]], INK, 1.2, ' opacity=".6"');
  for (i = 0; i < 7; i++) { var L = 260 * LS[i], W = L * .085, sway = alive(i, 1.5, 1.1), pts = leaflet(L, W, 18);
    var lf = solid(pts, i % 2 ? "#5d8a35" : "#4f7d2c", 2) + line([[0, 0], [0, -L * .97]], "#a9c96c", 2.2) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) { var yy = -L * (.12 + q * .1), ww = W * .8; return line([[0, yy], [-ww, yy - ww * 1.1]], "#86a957", 1.1) + line([[0, yy], [ww, yy - ww * 1.1]], "#86a957", 1.1); }).join("") +
      clipTo(pts, '<rect x="0" y="' + (-L) + '" width="' + W * 1.5 + '" height="' + L + '" fill="url(#wdh)" opacity=".6"/>');
    g += G('rotate(' + f(AN[i] + sway) + ')', lf); }
  return place(x, y, s, g, rot || 0); }
// a pressed hashish slab (dark resin, stamped, crumbling corner) and a small pile of dried bango
function hashish(x, y, s) { var top = [[0, 0], [170, -40], [270, 10], [100, 52]], fr = [[0, 0], [100, 52], [100, 82], [0, 30]], sd = [[100, 52], [270, 10], [270, 40], [100, 82]];
  var g = shadow(140, 70, 150, 20, .2) + solidP(fr, "#4a3122", 2) + solidP(sd, "#3b261a", 2) + solidP(top, "#6b4a33", 2) +
    clipP(top, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (q) { return '<circle cx="' + (40 + q * 26) + '" cy="' + (8 + (q % 3) * 9) + '" r="' + (2 + rnd(q) * 3) + '" fill="#8b6a4e" opacity=".7"/>'; }).join("") + '<ellipse cx="140" cy="10" rx="40" ry="14" fill="none" stroke="#3b261a" stroke-width="3" opacity=".7"/>') +
    [[262, 52], [276, 60], [250, 64]].map(function (c) { return '<path d="M' + c[0] + ' ' + c[1] + ' l9 -4 l6 6 l-8 5 z" fill="#4a3122" stroke="' + INK + '" stroke-width="1"/>'; }).join("");
  return place(x, y, s, g); }
function bango(x, y, s) { var g = shadow(0, 30, 120, 16, .2), i; for (i = 0; i < 70; i++) { var a = rnd(i) * Math.PI, r = rnd(i * 3) * 100, px = Math.cos(a) * r, py = 20 - Math.sin(a) * r * .45, rot = rnd(i * 7) * 360, c = ["#6f7a38", "#8a8a45", "#5b6630", "#9c8b52"][i % 4];
    g += place(px, py, 1, '<path d="M-10 0 q6 -9 14 -6 q8 3 6 9 q-8 6 -20 -3z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.1"/>', rot); }
  return place(x, y, s, g); }

/* ---------- a front door (the "copy of your apartment key") ---------- */
function door(x, y, s, o) { o = o || {}; var open = o.open || 0, g = "";
  g += '<rect x="-150" y="-330" width="300" height="660" fill="#3b2a1d"/>' + (open ? '<rect x="-140" y="-320" width="280" height="650" fill="#f3d68a" opacity=".9"/>' : "");
  var dw = 270 * (1 - open * .35), D = [[-135, -315], [-135 + dw, -315 + open * 20], [-135 + dw, 325 - open * 20], [-135, 325]];
  g += solidP(D, "#9a6a3f", 3) + [[-110, -285, 95, 250], [5, -285, 95, 250], [-110, 0, 95, 290], [5, 0, 95, 290]].map(function (r) { var px = -135 + (r[0] + 135) * (dw / 270); return '<rect x="' + f(px) + '" y="' + r[1] + '" width="' + f(r[2] * dw / 270) + '" height="' + r[3] + '" rx="4" fill="#8a5c34" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(px + 8) + '" y="' + (r[1] + 8) + '" width="' + f(r[2] * dw / 270 - 16) + '" height="' + (r[3] - 16) + '" fill="none" stroke="#6e4524" stroke-width="2"/>'; }).join("") +
    clipP(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (q) { return line([[-135 + q * 28, -315], [-130 + q * 28, 325]], "#7d5230", 1, ' opacity=".5"'); }).join("") + hatchBand([[-135 + dw - 8, -315], [-135 + dw - 8, 325]], 26, .6));
  var hx = -135 + dw - 40; // lever handle, escutcheon and lock cylinder
  g += '<rect x="' + f(hx - 14) + '" y="-30" width="28" height="120" rx="12" fill="url(#wdmet)" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M' + f(hx) + ' 0 h-70 a10 10 0 0 1 0 -20 h70" fill="url(#wdmet)" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="' + f(hx) + '" cy="60" r="11" fill="#c9cfd4" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(hx - 2.5) + '" y="54" width="5" height="12" fill="' + INK + '"/>';
  if (o.key) g += key(hx + 4, 60, 1.2, 0, o.key === "copy" ? ORANGE : OLIVE, o.key === "copy");
  return place(x, y, s, g); }

/* ---------- molecules: THC and testosterone, real skeletal formulas ---------- */
function hexPts(cx, cy, r, a0) { var p = []; for (var i = 0; i < 6; i++) { var a = (a0 || 0) + i * Math.PI / 3; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
function poly(p, col, w) { return '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(" L") + ' Z" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>'; }
function testosterone(x, y, s, col) { var r = 30, c = col || INK, A = hexPts(0, 0, r, Math.PI / 6), B = hexPts(r * Math.sqrt(3), 0, r, Math.PI / 6), Cc = hexPts(r * Math.sqrt(3) * 1.5, -r * 1.5, r, Math.PI / 6);
  var dx = r * Math.sqrt(3) * 2, D = [[dx - r * .87 + r * .87, -r * 2], [dx + r * .9, -r * 2.4], [dx + r * 1.35, -r * 1.5], [dx + r * .87, -r * .6], [dx, -r]];
  var g = poly(A, c) + poly(B, c) + poly(Cc, c) + poly([Cc[5], [dx + r * .9, -r * 2.4], [dx + r * 1.35, -r * 1.5], [dx + r * .87, -r * .6], Cc[0]], c) +
    line([A[3], [A[3][0] - 26, A[3][1]]], c, 3) + txt(A[3][0] - 44, A[3][1] + 9, 26, 800, c, "O", "middle", "'Noto Sans'") + line([[A[3][0] - 3, A[3][1] - 5], [A[3][0] - 26, A[3][1] - 5]], c, 3) +
    line([[dx + r * 1.35, -r * 1.5], [dx + r * 2.1, -r * 1.9]], c, 3) + txt(dx + r * 2.6, -r * 1.75, 24, 800, c, "OH", "middle", "'Noto Sans'") +
    line([B[4], [B[4][0], B[4][1] - 28]], c, 3) + line([Cc[4], [Cc[4][0], Cc[4][1] - 28]], c, 3);
  return place(x, y, s, g); }
function thc(x, y, s, col) { var r = 28, c = col || ORANGE, A = hexPts(0, 0, r, Math.PI / 6), B = hexPts(r * Math.sqrt(3), 0, r, Math.PI / 6), Cc = hexPts(r * Math.sqrt(3) * 2, 0, r, Math.PI / 6);
  var g = poly(A, c) + poly(B, c) + poly(Cc, c) + line([Cc[0], [Cc[0][0] + 24, Cc[0][1] + 14], [Cc[0][0] + 48, Cc[0][1]], [Cc[0][0] + 72, Cc[0][1] + 14], [Cc[0][0] + 96, Cc[0][1]]], c, 3) +
    line([Cc[5], [Cc[5][0] + 6, Cc[5][1] - 26]], c, 3) + txt(Cc[5][0] + 12, Cc[5][1] - 32, 22, 800, c, "OH", "middle", "'Noto Sans'") + txt(B[1][0] + 2, B[1][1] + 6, 22, 800, c, "O", "middle", "'Noto Sans'") +
    line([B[2], [B[2][0] - 18, B[2][1] + 22]], c, 3) + line([B[2], [B[2][0] + 16, B[2][1] + 24]], c, 3) + line([A[4], [A[4][0], A[4][1] - 26]], c, 3) + '<path d="M' + f(A[0][0] - 6) + ' ' + f(A[0][1] - 4) + ' L' + f(A[5][0] - 4) + ' ' + f(A[5][1] + 6) + '" stroke="' + c + '" stroke-width="3"/>';
  return place(x, y, s, g); }

/* ---------- sperm under the microscope (head with acrosome cap, midpiece, tapering beating tail) ---------- */
function sperm(x, y, s, rot, ph) { var g = "", tail = [], i; for (i = 0; i <= 14; i++) { var u = i / 14; tail.push([-24 - u * 170, Math.sin(u * 6.5 - (ph || 0)) * 14 * u]); }
  g += '<path d="' + CR(tail, false) + '" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/><path d="' + CR(tail, false) + '" fill="none" stroke="#f3ece0" stroke-width="2" stroke-linecap="round"/>';
  g += '<rect x="-30" y="-4.5" width="22" height="9" rx="4" fill="#c99a7a" stroke="' + INK + '" stroke-width="1.6"/>' + '<ellipse cx="6" cy="0" rx="20" ry="13" fill="#f4e7dc" stroke="' + INK + '" stroke-width="2"/><path d="M4 -12 A20 13 0 0 1 4 12 A14 10 0 0 0 4 -12 Z" fill="#b8d4e0" opacity=".9"/><ellipse cx="4" cy="-4" rx="8" ry="3" fill="#fff" opacity=".6"/>';
  return place(x, y, s, g, rot || 0); }
function scope(x, y, r, n, few) { var id = "scp" + (++CID), g = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e9f1ee"/>', i, T = t();
  for (i = 0; i < n; i++) { var a = rnd(i * 3) * 6.28, rr = rnd(i * 5) * r * .8, px = x + Math.cos(a) * rr + Math.sin(T * .6 + i) * 10, py = y + Math.sin(a) * rr + Math.cos(T * .5 + i) * 8; g += sperm(px, py, .62, rnd(i) * 360, T * (few ? 4 : 9) + i); }
  return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#wdin)"/></g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 9) + '" fill="none" stroke="#6d6a64" stroke-width="10"/>'; }

/* ---------- Al-Azhar Mosque (after photos of the façade: crenellated Mamluk walls, the arched gate, the minarets of
   Qaitbay and al-Ghuri with their balconies on muqarnas corbels, and a ribbed dome) ---------- */
function minaret(x, base, s, o) { o = o || {}; var g = "", SAND = "#dcb37a", SANDD = "#b98b52";
  var stage = function (y0, h, w, oct) { var R = [[-w, y0], [w, y0], [w, y0 - h], [-w, y0 - h]]; var q = solidP(R, SAND, 2);
    q += clipP(R, (oct ? line([[-w * .35, y0], [-w * .35, y0 - h]], SANDD, 2) + line([[w * .35, y0], [w * .35, y0 - h]], SANDD, 2) : "") + [1, 2, 3].map(function (k) { return '<path d="M' + f(-w * .2) + ' ' + f(y0 - h * k / 4 + 10) + ' v-16 a' + f(w * .2) + ' ' + f(w * .2) + ' 0 0 1 ' + f(w * .4) + ' 0 v16 z" fill="#5a3f28"/>'; }).join("") + '<rect x="' + f(w * .45) + '" y="' + f(y0 - h) + '" width="' + f(w * .6) + '" height="' + h + '" fill="url(#wdh)" opacity=".7"/>'); return q; };
  var balcony = function (y0, w) { var q = '<path d="M' + f(-w * .7) + ' ' + y0 + ' L' + f(-w - 8) + ' ' + (y0 - 14) + ' H' + f(w + 8) + ' L' + f(w * .7) + ' ' + y0 + ' Z" fill="' + SANDD + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0; i < 7; i++) q += '<path d="M' + f(-w + i * w / 3.2) + ' ' + (y0 - 14) + ' q4 8 8 0" fill="none" stroke="' + INK + '" stroke-width="1.2"/>';
    return q + '<rect x="' + f(-w - 10) + '" y="' + (y0 - 30) + '" width="' + f(2 * w + 20) + '" height="16" fill="' + SAND + '" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<rect x="' + f(-w - 6 + k * (2 * w + 12) / 6) + '" y="' + (y0 - 28) + '" width="6" height="12" fill="#8a6640"/>'; }).join(""); };
  var y = 0; g += stage(0, 150, 34, 0); y = -150; g += balcony(y, 34); y -= 30; g += stage(y, 120, 26, 1); y -= 120; g += balcony(y, 26); y -= 30; g += stage(y, 80, 20, 1); y -= 80; g += balcony(y, 20); y -= 30;
  var heads = o.double ? [-12, 12] : [0];
  heads.forEach(function (hx) { var P = [[hx - 12, y], [hx + 12, y], [hx + 12, y - 40], [hx - 12, y - 40]]; g += solidP(P, SAND, 2) + solid([[hx - 15, y - 40], [hx + 15, y - 40], [hx + 10, y - 62], [hx, y - 72], [hx - 10, y - 62]], "#e7c58f", 2) + line([[hx, y - 72], [hx, y - 96]], INK, 2.4) + '<circle cx="' + hx + '" cy="' + (y - 84) + '" r="4" fill="#c9a14a" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + (hx - 6) + ' ' + (y - 100) + ' a7 7 0 1 0 12 0 a5 5 0 1 1 -12 0" fill="#c9a14a" stroke="' + INK + '" stroke-width="1"/>'; });
  return place(x, base, s, g); }
function azhar(x, y, s) { var g = "", SAND = "#dcb37a", SANDD = "#b98b52", W = [[-300, 0], [300, 0], [300, -170], [-300, -170]];
  g += shadow(0, 8, 320, 16, .18) + minaret(-170, -150, .95, {}) + minaret(150, -150, .9, { double: true }) + minaret(-20, -150, .8, {});
  // dome
  var DM = [[60, -170], [60, -210], [80, -250], [110, -270], [140, -250], [160, -210], [160, -170]];
  g += solid(DM, "#e8c99a", 2) + clipTo(DM, [0, 1, 2, 3, 4, 5, 6].map(function (q) { return line([[70 + q * 14, -172], [90 + q * 6, -232], [110, -268]], SANDD, 1.3); }).join("") + hatchBand([[150, -180], [150, -240]], 18, .6));
  g += solidP(W, SAND, 3) + clipP(W, [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) { return line([[-300, -20 - q * 20], [300, -20 - q * 20]], SANDD, 1, ' opacity=".6"'); }).join("") + hatchBand([[280, -170], [280, 0]], 40, .5));
  for (var i = 0; i < 24; i++) g += '<path d="M' + (-300 + i * 25) + ' -170 v-12 h6 v-6 h6 v6 h6 v12 z" fill="' + SAND + '" stroke="' + INK + '" stroke-width="1.4"/>';
  [-240, -160, 120, 200, 260].forEach(function (wx) { g += '<path d="M' + (wx - 14) + ' -40 v-50 a14 14 0 0 1 28 0 v50 z" fill="#5a3f28" stroke="' + INK + '" stroke-width="2"/><path d="M' + (wx - 14) + ' -64 h28 M' + wx + ' -40 v-64" stroke="#8a6640" stroke-width="1.5"/>'; });
  // the great gate: pointed arch, muqarnas hood, wooden doors
  g += '<path d="M-60 0 V-110 Q-60 -168 0 -190 Q60 -168 60 -110 V0 Z" fill="' + SANDD + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M-40 0 V-100 Q-40 -140 0 -156 Q40 -140 40 -100 V0 Z" fill="#7a4f2a" stroke="' + INK + '" stroke-width="2"/>' +
    [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3, 4].map(function (c) { return '<path d="M' + (-36 + c * 16 + (r % 2) * 8) + ' ' + (-150 + r * 12) + ' q8 -8 16 0" fill="none" stroke="#e7c58f" stroke-width="1.3"/>'; }).join(""); }).join("") +
    '<path d="M0 0 V-96" stroke="' + INK + '" stroke-width="2"/>' + [-24, 24].map(function (dx) { return '<circle cx="' + dx + '" cy="-50" r="3" fill="#c9a14a"/>'; }).join("");
  return place(x, y, s, g); }

/* ---------- the law: gavel on its block, handcuffs, and prison bars ---------- */
function gavel(x, y, s, swing) { var a = -30 + (swing || 0) * 40, g = shadow(0, 40, 150, 16, .2);
  g += solidP([[-110, 10], [110, 10], [120, 36], [-120, 36]], "#6b4127", 2) + solidP([[-110, 10], [-100, -4], [100, -4], [110, 10]], "#8b5a36", 2);
  var hd = solidP([[-60, -26], [60, -26], [60, 26], [-60, 26]], "#7a4a2a", 2.4) + '<rect x="-46" y="-28" width="10" height="56" fill="#c9a14a" stroke="' + INK + '" stroke-width="1.5"/><rect x="36" y="-28" width="10" height="56" fill="#c9a14a" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<ellipse cx="-60" cy="0" rx="8" ry="26" fill="#5e391f" stroke="' + INK + '" stroke-width="2"/>' + solidP([[-8, 26], [8, 26], [10, 210], [-10, 210]], "#8b5a36", 2) + '<ellipse cx="0" cy="210" rx="14" ry="10" fill="#6b4127" stroke="' + INK + '" stroke-width="2"/>';
  g += place(30, -50, 1, hd, a);
  return place(x, y, s, g); }
function cuffs(x, y, s) { var g = "";
  var ring = function (cx, cy, rot) { return place(cx, cy, 1, '<path d="M-40 0 A40 40 0 1 1 40 0 A40 40 0 1 1 -40 0 Z M-28 0 A28 28 0 1 0 28 0 A28 28 0 1 0 -28 0 Z" fill="url(#wdmet)" fill-rule="evenodd" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<rect x="26" y="-16" width="38" height="32" rx="6" fill="url(#wdmetx)" stroke="' + INK + '" stroke-width="2"/><circle cx="48" cy="0" r="5" fill="' + INK + '"/>' + [0, 1, 2, 3, 4, 5].map(function (k) { var a = -1.2 + k * .35; return '<path d="M' + f(Math.cos(a) * 28) + ' ' + f(Math.sin(a) * 28) + ' l' + f(-Math.cos(a) * 5) + ' ' + f(-Math.sin(a) * 5) + '" stroke="' + INK + '" stroke-width="1.5"/>'; }).join(""), rot); };
  g += ring(-90, 0, 200) + ring(90, 0, -20);
  for (var i = 0; i < 4; i++) g += '<ellipse cx="' + (-30 + i * 20) + '" cy="' + (i % 2 ? 4 : 0) + '" rx="12" ry="' + (i % 2 ? 4 : 8) + '" fill="none" stroke="' + INK + '" stroke-width="7"/><ellipse cx="' + (-30 + i * 20) + '" cy="' + (i % 2 ? 4 : 0) + '" rx="12" ry="' + (i % 2 ? 4 : 8) + '" fill="none" stroke="#d5dadd" stroke-width="3.5"/>';
  return place(x, y, s, g); }
function bars(x0, y0, w, h, n) { var g = '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#2a2016" opacity=".12"/>';
  for (var i = 0; i <= n; i++) { var bx = x0 + i * w / n; g += '<rect x="' + f(bx - 9) + '" y="' + y0 + '" width="18" height="' + h + '" fill="url(#wdmetx)" stroke="' + INK + '" stroke-width="2"/>'; }
  [0.12, 0.88].forEach(function (k) { g += '<rect x="' + x0 + '" y="' + f(y0 + h * k - 12) + '" width="' + w + '" height="24" fill="url(#wdmet)" stroke="' + INK + '" stroke-width="2"/>'; });
  return g; }

/* ---------- the railway next to the house (side view): locomotive with bogies, rails on sleepers ---------- */
function train(x, y, s) { var g = "", i, B = [[0, -150], [520, -150], [560, -120], [560, -20], [0, -20]];
  g += solidP(B, "#5f7d8c", 2.6) + clipP(B, '<rect x="0" y="-80" width="560" height="14" fill="#e3c25a"/>' + hatchBand([[0, -30], [560, -30]], 20, .6));
  for (i = 0; i < 6; i++) g += '<rect x="' + (40 + i * 72) + '" y="-130" width="48" height="38" rx="5" fill="#cfe2ea" stroke="' + INK + '" stroke-width="2"/><path d="M' + (44 + i * 72) + ' -126 l16 0 l-14 14 z" fill="#fff" opacity=".6"/>';
  g += '<rect x="500" y="-136" width="46" height="44" rx="6" fill="#cfe2ea" stroke="' + INK + '" stroke-width="2"/>';
  [90, 440].forEach(function (bx) { g += '<rect x="' + (bx - 70) + '" y="-24" width="140" height="18" fill="#3a3a3a" stroke="' + INK + '" stroke-width="2"/>'; [-40, 40].forEach(function (dx) { var rot = -t() * 400; g += '<g transform="translate(' + (bx + dx) + ' 2) rotate(' + f(rot) + ')"><circle r="24" fill="#4a4a4a" stroke="' + INK + '" stroke-width="2.4"/><circle r="9" fill="#888"/><path d="M-20 0 H20 M0 -20 V20" stroke="#888" stroke-width="3"/></g>'; }); });
  return place(x, y, s, g); }
function rails(x0, x1, y) { var g = ""; for (var xx = x0; xx < x1; xx += 34) g += '<rect x="' + xx + '" y="' + (y + 4) + '" width="20" height="10" fill="#7a5a3c" stroke="' + INK + '" stroke-width="1.2"/>';
  return g + '<rect x="' + x0 + '" y="' + (y - 4) + '" width="' + (x1 - x0) + '" height="8" fill="url(#wdmet)" stroke="' + INK + '" stroke-width="1.5"/>'; }

/* ---------- a wall clock and a calendar ---------- */
function clock(x, y, r, hh, mm) { var g = '<circle cx="0" cy="0" r="' + r + '" fill="#f7f1e3" stroke="' + INK + '" stroke-width="4"/><circle cx="0" cy="0" r="' + r + '" fill="url(#wdv)"/>';
  for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; g += line([[Math.cos(a) * r * .8, Math.sin(a) * r * .8], [Math.cos(a) * r * .92, Math.sin(a) * r * .92]], INK, i % 3 ? 2 : 4); }
  var ah = (hh % 12 + mm / 60) / 12 * 2 * Math.PI - Math.PI / 2, am = mm / 60 * 2 * Math.PI - Math.PI / 2;
  g += line([[0, 0], [Math.cos(ah) * r * .5, Math.sin(ah) * r * .5]], INK, 5) + line([[0, 0], [Math.cos(am) * r * .75, Math.sin(am) * r * .75]], INK, 3) + '<circle r="5" fill="' + ORANGE + '"/>';
  return place(x, y, 1, g); }
function calendar(x, y, s, month) { var g = shadow(0, 130, 110, 12, .15) + solidP([[-100, -100], [100, -100], [100, 120], [-100, 120]], "#fbf8f1", 2.4) + '<rect x="-100" y="-100" width="200" height="50" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    [-60, -20, 20, 60].map(function (rx) { return '<rect x="' + (rx - 5) + '" y="-114" width="10" height="26" rx="5" fill="#8d969d" stroke="' + INK + '" stroke-width="1.5"/>'; }).join("") + txt(0, -64, 26, 800, "#fff", "شهر " + month);
  for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) g += '<rect x="' + (-88 + c * 30) + '" y="' + (-38 + r * 38) + '" width="24" height="30" fill="none" stroke="#bcb3a0" stroke-width="1.4"/>' + (r * 6 + c < 14 ? line([[-86 + c * 30, -36 + r * 38], [-66 + c * 30, -10 + r * 38]], ORANGE, 2.4) : "");
  return place(x, y, s, g); }

/* ---------- a phone in the hand showing the free addiction helpline ---------- */
function phoneCall(x, y, s, o) { o = o || {}; var g = "", W = 150, H = 300;
  g += '<rect x="' + (-W) + '" y="' + (-H) + '" width="' + 2 * W + '" height="' + 2 * H + '" rx="34" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/><rect x="' + (-W + 10) + '" y="' + (-H + 10) + '" width="' + (2 * W - 20) + '" height="' + (2 * H - 20) + '" rx="26" fill="#f4f1ea"/>' +
    '<rect x="-40" y="' + (-H + 18) + '" width="80" height="20" rx="10" fill="#1b1d22"/>' +
    txt(0, -H + 110, 26, 700, "#6d6a64", "الخط الساخن لعلاج الإدمان") + txt(0, -H + 200, 74, 800, INK, "16023", "middle", "'Noto Serif'") + txt(0, -H + 250, 24, 700, OLIVE, "ببلاش • في سرية") +
    '<circle cx="0" cy="' + (H - 110) + '" r="' + f(46 + (o.ring ? 4 * Math.sin(t() * 8) : 0)) + '" fill="#3f9a55" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M-18 ' + (H - 122) + ' q4 -8 10 -4 l6 8 q2 4 -2 7 q6 12 16 18 q3 -4 7 -2 l8 6 q4 6 -4 10 q-30 6 -41 -43z" fill="#fff"/>';
  if (o.ring) for (var i = 1; i <= 3; i++) { var k = ((t() * .8 + i / 3) % 1); g += '<circle cx="0" cy="' + (H - 110) + '" r="' + f(46 + k * 70) + '" fill="none" stroke="#3f9a55" stroke-width="3" opacity="' + f(1 - k) + '"/>'; }
  return place(x, y, s, g); }

/* ---------- small marks ---------- */
function stamp(x, y, s, str, rot) { return place(x, y, s, '<rect x="-150" y="-44" width="300" height="88" rx="10" fill="none" stroke="#b8322a" stroke-width="7"/><rect x="-140" y="-34" width="280" height="68" rx="6" fill="none" stroke="#b8322a" stroke-width="2.5"/>' + txt(0, 20, 54, 800, "#b8322a", str), rot || -10); }
function cross(x, y, r, w) { return line([[x - r, y - r], [x + r, y + r]], "#b8322a", w || 10) + line([[x + r, y - r], [x - r, y + r]], "#b8322a", w || 10); }
function arrowDown(x, y, h, col) { return line([[x, y], [x, y + h]], col || ORANGE, 8) + '<path d="M' + (x - 20) + ' ' + (y + h - 6) + ' L' + x + ' ' + (y + h + 22) + ' L' + (x + 20) + ' ' + (y + h - 6) + ' Z" fill="' + (col || ORANGE) + '"/>'; }
function eye(x, y, s, look) { var l = look || [0, 0], g = '<path d="M-60 0 Q0 -46 60 0 Q0 46 -60 0 Z" fill="#f7f3ec" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="' + f(l[0] * 18) + '" cy="' + f(l[1] * 8) + '" r="22" fill="#6d4a2a" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(l[0] * 18) + '" cy="' + f(l[1] * 8) + '" r="10" fill="#120d08"/><circle cx="' + f(l[0] * 18 - 7) + '" cy="' + f(l[1] * 8 - 7) + '" r="4.5" fill="#fff"/>' +
    '<path d="M-60 0 Q0 -46 60 0" fill="none" stroke="' + INK + '" stroke-width="5"/>' + [-40, -20, 0, 20, 40].map(function (q) { return line([[q, -30 + Math.abs(q) * .3], [q * 1.15, -44 + Math.abs(q) * .3]], INK, 2.4); }).join("");
  var b = .5 + .5 * Math.sin(t() * 2 + x); if (b > .96) g += '<path d="M-60 0 Q0 -46 60 0 Q0 10 -60 0Z" fill="#cfa58a" stroke="' + INK + '" stroke-width="3"/>';
  return place(x, y, s, g); }

return { DEFS: DEFS, brain: brain, BRAINPT: BRAINPT, synapse: synapse, SYN: SYN, key: key, receptor: receptor, leaf: leaf, hashish: hashish, bango: bango, door: door,
  thc: thc, testosterone: testosterone, sperm: sperm, scope: scope, minaret: minaret, azhar: azhar, gavel: gavel, cuffs: cuffs, bars: bars, train: train, rails: rails,
  clock: clock, calendar: calendar, phoneCall: phoneCall, stamp: stamp, cross: cross, arrowDown: arrowDown, eye: eye, shadow: shadow, txt: txt,
  solid: solid, solidP: solidP, clipP: clipP, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, hatchBand: hatchBand,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER } };
})();
