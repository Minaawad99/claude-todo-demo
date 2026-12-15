/* «بوسة البيبي» — the episode's own drawings in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes traced
   from reference photos (refs/SOURCES.md): the sleeping newborn's head from a three-quarter photo, the grandmother kissing the
   forehead from a photo of a woman kissing a newborn, lips with a cold sore from a clinical photo, the herpes virion from an
   electron micrograph and the textbook layers, the trigeminal nerve and its ganglion from Gray's Anatomy fig. 778, the old
   kitchen tap from a photo, the liver from an anatomy plate. Each drawing works in its own units, placed with (x, y, s). */
var BK = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="bkh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="bkhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="bkv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="bks" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="bkin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="bkmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="bkmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="bkpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="bkcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="bkiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="bkscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="bkskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="bkfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="bklidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="bkglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="bksol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="bkfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="bksoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="bkblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "bkc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "bkc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bkh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bkv') + ')" stroke="none"/>' + (id === 'bkin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#bksol)"/>'); }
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

// ── extra defs for this episode ──
var BSKIN = "#f3c9ad", BSKINL = "#fbe3d2", BSKIND = "#d9a184", BLUSH = "#e98f86", HAIRB = "#4a3426",
    WSKIN = "#e9b896", WSKINL = "#f5d3ba", WSKIND = "#c98f6d", LIPW = "#c77b78", LIPWD = "#a65a5a", GREY = "#c9c4bc", GREYD = "#8f8a83", GREYL = "#ece8e1",
    VIR = "#d0603f", VIRD = "#8e3424", VIRL = "#f0a07c", CAPS = "#7d3b2c", NERVE = "#e8c45a", NERVED = "#b58f2d", NERVEL = "#f8e6a4",
    RED = "#c0392b", SORE = "#d4505a", VES = "#f7eed6", CRUST = "#c98a3a", BLANK = "#f4efe6", BLANKD = "#d8cfc0";
DEFS = DEFS.replace('</defs>',
  '<radialGradient id="bkbskin" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="' + BSKINL + '"/><stop offset=".55" stop-color="' + BSKIN + '"/><stop offset="1" stop-color="' + BSKIND + '"/></radialGradient>' +
  '<radialGradient id="bkwskin" cx=".55" cy=".35" r=".75"><stop offset="0" stop-color="' + WSKINL + '"/><stop offset=".6" stop-color="' + WSKIN + '"/><stop offset="1" stop-color="' + WSKIND + '"/></radialGradient>' +
  '<radialGradient id="bkblush" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + BLUSH + '" stop-opacity=".55"/><stop offset="1" stop-color="' + BLUSH + '" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bkfever" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d83a2a" stop-opacity=".5"/><stop offset="1" stop-color="#d83a2a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bkglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bklip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98a88"/><stop offset=".55" stop-color="#c46c6d"/><stop offset="1" stop-color="#9c4a4e"/></linearGradient>' +
  '<linearGradient id="bklipl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9585b"/><stop offset=".35" stop-color="#d98a88"/><stop offset="1" stop-color="#c26a6b"/></linearGradient>' +
  '<radialGradient id="bkvir" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#f6c2a4"/><stop offset=".6" stop-color="' + VIRL + '"/><stop offset="1" stop-color="' + VIR + '"/></radialGradient>' +
  '<radialGradient id="bkves" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f8efd8"/><stop offset="1" stop-color="#e2c79a"/></radialGradient>' +
  '<linearGradient id="bknerve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + NERVEL + '"/><stop offset=".5" stop-color="' + NERVE + '"/><stop offset="1" stop-color="' + NERVED + '"/></linearGradient>' +
  '<radialGradient id="bkhalo" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="' + SORE + '" stop-opacity=".55"/><stop offset="1" stop-color="' + SORE + '" stop-opacity="0"/></radialGradient>' +
  '<pattern id="bkknit" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 0 L5 6 L10 0" fill="none" stroke="#2a2016" stroke-width=".8" opacity=".18"/></pattern>' +
  '<pattern id="bkgrain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#2a2016" opacity=".16"/><circle cx="5.5" cy="5" r=".7" fill="#2a2016" opacity=".12"/></pattern>' +
  '<linearGradient id="bkmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f888f"/><stop offset=".3" stop-color="#e9ecee"/><stop offset=".55" stop-color="#a9b1b7"/><stop offset=".8" stop-color="#d5dadd"/><stop offset="1" stop-color="#6f787f"/></linearGradient>' +
  '<radialGradient id="bkbv" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fde9db"/><stop offset=".45" stop-color="#f6d0b6"/><stop offset=".8" stop-color="#eab497"/><stop offset="1" stop-color="#d99b7e"/></radialGradient>' +
  '<linearGradient id="bkblank" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfbf6"/><stop offset=".6" stop-color="#efe9dd"/><stop offset="1" stop-color="#d6cdbd"/></linearGradient>' +
  '<linearGradient id="bkpil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa6b6"/><stop offset=".6" stop-color="#6f7b8c"/><stop offset="1" stop-color="#4d5766"/></linearGradient>' +
  '</defs>');
function T(pts, dx, dy, k) { return pts.map(function (p) { return [(p[0] + dx) * k, (p[1] + dy) * k]; }); }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function ell(x, y, rx, ry, rot, fill, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(' + f(rot || 0) + ' ' + f(x) + ' ' + f(y) + ')" fill="' + fill + '"' + (ex || '') + '/>'; }
function soft(inner, b) { return '<g filter="url(#bksoft)"' + (b ? ' opacity="' + b + '"' : '') + '>' + inner + '</g>'; }
function alive(t, seed, amp, sp) { return Math.sin(t * (sp || 1) * 2.1 + seed * 1.7) * amp + Math.sin(t * (sp || 1) * 1.3 + seed * 3.1) * amp * .5; }

// ── the herpes virion (HSV-1), after the electron micrograph and the textbook layers: a lipid envelope (double line) studded
//    with glycoprotein spikes, the tegument (protein granules), the icosahedral capsid (hexagonal outline, shaded facets with
//    capsomers) and the coiled DNA inside. (x, y) centre, r outer radius. o.cut: show the inside; o.dim: asleep (faded). ──
function virion(x, y, r, o) {
  o = o || {}; var t = now(), sp = "", i, n = 30, rot = (o.rot != null ? o.rot : alive(t, x * .01, 6, .4)), g = "";
  for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2 + rnd(i + 3) * .08, l = r * (.2 + rnd(i) * .06), c = Math.cos(a), s = Math.sin(a), r0 = r * .96;
    sp += '<path d="M' + f(c * r0) + ' ' + f(s * r0) + ' L' + f(c * (r0 + l)) + ' ' + f(s * (r0 + l)) + '" stroke="' + VIRD + '" stroke-width="' + f(Math.max(1, r * .045)) + '" stroke-linecap="round"/>' +
      circ(c * (r0 + l), s * (r0 + l), r * .065, i % 3 ? VIR : "#e7b25a", Math.max(.6, r * .018)); }
  var env = [], k;
  for (k = 0; k < 40; k++) { var aa = k / 40 * Math.PI * 2, rr = r * (1 + .025 * Math.sin(k * 3.3)); env.push([Math.cos(aa) * rr, Math.sin(aa) * rr]); }
  g += sp + solid(env, "url(#bkvir)", Math.max(1.2, r * .035)) + '<path d="' + CR(env.map(function (p) { return [p[0] * .91, p[1] * .91]; }), true) + '" fill="none" stroke="' + VIRD + '" stroke-width="' + f(Math.max(.7, r * .02)) + '" opacity=".7"/>';
  // tegument granules
  for (i = 0; i < 46; i++) { var ga = rnd(i + 40) * Math.PI * 2, gr = r * (.58 + rnd(i + 90) * .27); g += circ(Math.cos(ga) * gr, Math.sin(ga) * gr, r * (.022 + rnd(i) * .02), i % 2 ? "#b4523a" : "#e08a68"); }
  // capsid: icosahedron seen along a 3-fold axis → a hexagon split into 6 facets
  var hx = [], R = r * .52; for (i = 0; i < 6; i++) { var ha = Math.PI / 6 + i * Math.PI / 3; hx.push([Math.cos(ha) * R, Math.sin(ha) * R]); }
  var fills = ["#c46a4e", "#a9533c", "#8a3f2e", "#7a3527", "#94452f", "#b85d43"];
  for (i = 0; i < 6; i++) { var p = hx[i], q = hx[(i + 1) % 6];
    g += '<path d="M0 0 L' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + ' Z" fill="' + fills[i] + '" stroke="' + INK + '" stroke-width="' + f(Math.max(.6, r * .016)) + '" stroke-linejoin="round"' + (o.cut ? ' opacity=".55"' : '') + '/>';
    for (var u = 1; u < 4; u++) for (var v = 1; v < 4 - u + 1; v++) { var a1 = u / 4, b1 = v / 4; if (a1 + b1 > .95) continue;
      g += circ(p[0] * a1 + q[0] * b1, p[1] * a1 + q[1] * b1, r * .035, "#e9b08e", 0, ' opacity="' + (o.cut ? .5 : .85) + '"'); } }
  g += '<path d="M' + hx.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="' + f(Math.max(1, r * .03)) + '" stroke-linejoin="round"/>';
  if (o.cut) { var dna = []; for (i = 0; i < 60; i++) { var da = i * .55, dr = R * .72 * (1 - i / 75); dna.push([Math.cos(da) * dr, Math.sin(da) * dr]); }
    g += line(dna, "#3b5a7a", Math.max(1.2, r * .03)) + line(dna.map(function (p) { return [p[0] * .9 + r * .02, p[1] * .9]; }), "#6f93b3", Math.max(.8, r * .018)); }
  g += ell(-r * .35, -r * .42, r * .22, r * .11, -35, "#fff", ' opacity=".45"');
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')', g, o.dim ? .55 : 1);
}
// a small far-away virion (for swarms)
function vdot(x, y, r, op) { return virion(x, y, r, { rot: rnd(x + y) * 60 }) + (op ? '' : ''); }

// ── the sleeping newborn's head, vector style (re-drawn after the user's note: the first one came out flat). Real newborn
//    proportions from the photos (refs baby-c, kiss-a, kiss-b): the cranium is big and round, the face sits in its lower
//    third, the closed eyes on the head's mid-line, a button nose, a small pouting mouth, full cheeks, a tiny chin tucked
//    into the swaddle, the ear behind the jaw at eye-to-nose height, fine hair swirling from the crown. Three-quarter view
//    facing left. Smooth gradient shading (light top-left, soft shade at the back and under the jaw), thin warm outline.
//    Units: the head centre at 0,0, about 340 wide and 390 tall. o: breath, flush (fever), blisters, mouth, swaddle. ──
var BH_OUT = [[-118,-128],[-80,-178],[-20,-204],[50,-206],[115,-180],[160,-128],[180,-56],[178,20],[162,84],[130,130],[82,162],[22,184],[-38,188],[-78,174],[-104,152],[-128,124],[-150,86],[-160,46],[-152,12],[-148,-22],[-142,-72]];
var BH_EAR = [[98,-6],[114,-26],[138,-26],[154,-2],[154,40],[142,70],[120,82],[102,68],[106,42],[98,20]];
var BH_SW = [[-230,150],[-150,170],[-70,206],[40,206],[132,160],[196,110],[262,190],[290,400],[-280,400],[-262,230]];
var BOUT = "#7a4a36";
function babyHead(x, y, s, o) {
  o = o || {}; var t = now(), br = o.breath == null ? 1 : o.breath, b = alive(t, 2, 1.6 * br, .9), g = "", i, sw = 1.8 / s;
  var sh = function (pts, fill, w) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + BOUT + '" stroke-width="' + f(w == null ? sw : w) + '" stroke-linejoin="round"/>'; };
  var pth = function (d, col, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/>'; };
  // swaddle (behind the chin)
  if (o.swaddle !== false) g += sh(BH_SW, "url(#bkblank)", sw) + '<path d="' + CR(BH_SW, true) + '" fill="url(#bkknit)" opacity=".7"/>';
  // the head
  g += sh(BH_OUT, "url(#bkbv)");
  g += clipTo(BH_OUT,
    ell(150, 10, 70, 200, -8, "#c98366", ' opacity=".38" filter="url(#bksoft)"') +              // shade at the back of the head
    ell(20, 196, 170, 46, 0, "#c98366", ' opacity=".45" filter="url(#bksoft)"') +              // under the jaw
    ell(-50, -130, 90, 48, -12, "#fff", ' opacity=".55" filter="url(#bksoft)"') +              // light on the forehead
    ell(12, 84, 66, 50, -10, "url(#bkblush)") + ell(-140, 72, 22, 30, 0, "url(#bkblush)") +       // cheeks
    ell(-10, 50, 30, 18, -20, "#fff", ' opacity=".45" filter="url(#bksoft)"') +                 // cheek light
    (o.flush ? ell(-30, 60, 190, 160, 0, "url(#bkfever)", ' opacity="' + o.flush + '"') : ''));
  // hair: a soft cap and fine strands from the crown whorl
  var hs = "", cw = [62, -168];
  for (i = 0; i < 220; i++) { var a = -Math.PI * .95 + rnd(i + 7) * Math.PI * 1.45, L = 26 + rnd(i + 11) * 70, r0 = rnd(i + 3) * 30, sx = cw[0] + Math.cos(a) * r0, sy = cw[1] + Math.sin(a) * r0 * .6, bend = .5 + rnd(i) * .4;
    var ex = sx + Math.cos(a) * L, ey = sy + Math.sin(a) * L * .55 + L * .25; if (ex < -90 && ey > -120) continue;
    hs += pth('M' + f(sx) + ' ' + f(sy) + ' Q' + f(sx + Math.cos(a + bend) * L * .6) + ' ' + f(sy + Math.sin(a + bend) * L * .4) + ' ' + f(ex) + ' ' + f(ey), i % 5 ? "#6a4a36" : "#a07a5e", .7 + rnd(i + 2) * .8, ' opacity="' + f(.22 + rnd(i + 4) * .35) + '"'); }
  g += clipTo(BH_OUT, ell(70, -150, 130, 70, 15, "#8a6248", ' opacity=".18" filter="url(#bksoft)"') + hs);
  // the ear
  g += sh(BH_EAR, "url(#bkbv)", sw * .9) + pth('M114 -12 C132 -14 142 2 140 28 C138 50 128 62 116 66', BOUT, 1.4) + ell(124, 30, 9, 18, 8, "#c27f66", ' opacity=".55"') + pth('M108 8 C112 24 112 40 118 52', BOUT, 1, ' opacity=".6"') + ell(132, -10, 9, 5, 20, "#fff", ' opacity=".5"');
  // brows (faint)
  g += pth('M-58 -36 Q-20 -46 20 -38', "#b88a6e", 4, ' opacity=".35"') + pth('M-146 -30 Q-128 -38 -110 -34', "#b88a6e", 3.4, ' opacity=".3"');
  // closed eyes: a soft lid fold, the lid line sagging down, lashes
  var lash = function (x0, x1, yy, sag, n) { var o2 = "", k; for (k = 0; k < n; k++) { var u = k / (n - 1), px = lerp(x0, x1, u), py = yy + sag * 4 * u * (1 - u), la = Math.PI * (.62 - u * .22);
      o2 += pth('M' + f(px) + ' ' + f(py) + ' q' + f(Math.cos(la) * 4) + ' ' + f(Math.sin(la) * 4) + ' ' + f(Math.cos(la) * 3 - 3) + ' ' + f(Math.sin(la) * 9), "#4a3024", 1.2); } return o2; };
  g += pth('M-54 -10 Q-16 -26 24 -14', "#d4a088", 3, ' opacity=".7"') + pth('M-52 2 Q-16 24 22 0', "#4a3024", 2.4) + lash(-48, 18, 3, 9, 13) +
    pth('M-146 -6 Q-126 -14 -106 -6', "#d4a088", 2.4, ' opacity=".6"') + pth('M-144 4 Q-124 16 -104 6', "#4a3024", 2) + lash(-142, -106, 5, 6, 7) +
    ell(-16, 22, 34, 8, 4, "#c98366", ' opacity=".25" filter="url(#bksoft)"');
  // nose: soft bridge, round tip with a light, the near wing, nostrils, and milia
  g += ell(-86, 20, 10, 34, 12, "#c98366", ' opacity=".22" filter="url(#bksoft)"') + ell(-98, 78, 22, 7, 0, "#c98366", ' opacity=".35" filter="url(#bksoft)"') + pth('M-118 66 Q-122 52 -108 46 Q-92 42 -86 58', "#d9a084", 2, ' opacity=".7"') +
    ell(-106, 54, 6, 4, -20, "#fff", ' opacity=".55"') + pth('M-86 62 C-74 64 -74 76 -86 78', BOUT, 1.5) + ell(-98, 74, 7, 3.6, -8, "#7a3e34") + ell(-117, 72, 4, 2.6, 0, "#7a3e34", ' opacity=".8"');
  // mouth: philtrum, upper lip with its bow, the closed line, the pout of the lower lip
  var mo = (o.mouth || 0) * 8 + alive(t, 5, .4 * br);
  g += pth('M-100 84 Q-98 92 -100 98', "#c98366", 2.4, ' opacity=".7"') + pth('M-90 84 Q-88 92 -88 98', "#c98366", 2, ' opacity=".5"') +
    '<path d="M-126 106 Q-114 96 -102 100 Q-96 95 -88 98 Q-70 101 -58 110 Q-92 112 -126 108 Z" fill="url(#bklip)" stroke="' + BOUT + '" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M-126 108 Q-92 ' + f(114 + mo) + ' -58 110" fill="' + (mo > 2 ? "#7a3434" : "none") + '" stroke="#5a2a26" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M-122 ' + f(110 + mo * .6) + ' Q-94 ' + f(134 + mo) + ' -62 ' + f(112 + mo * .4) + ' Q-92 ' + f(118 + mo) + ' -122 ' + f(110 + mo * .6) + ' Z" fill="url(#bklipl)" stroke="' + BOUT + '" stroke-width="1.3"/>' +
    ell(-92, 122 + mo, 9, 3, 0, "#fff", ' opacity=".6"') + ell(-86, 152, 22, 12, 0, "#c98366", ' opacity=".25" filter="url(#bksoft)"');
  // the swaddle collar over the chin line
  if (o.swaddle !== false) g += '<path d="M-236 160 Q-150 186 -70 214 Q30 226 134 170 Q180 140 206 120 L220 150 Q150 210 40 236 Q-80 240 -240 196 Z" fill="url(#bkblank)" stroke="' + BOUT + '" stroke-width="' + f(sw) + '"/>' + pth('M-200 190 Q-60 230 140 184', "#d8cfc0", 3);
  if (o.blisters) [[10,70],[24,84],[0,92],[40,110],[56,96],[-30,140]].forEach(function (p, j) { if (j / 6 < o.blisters) g += vesicle(p[0], p[1], 7 + rnd(j) * 4); });
  return place(x, y + b, s, g);
}
// ── the newborn lying swaddled in the arms (for the cradle hold): the same head turned face-up, the wrapped bundle running
//    to the left (blanket folds, the wrap edge across the chest, the rounded foot end), head units as babyHead. ──
function babyLying(x, y, s, o) {
  o = o || {}; var g = "", sw = 1.8 / s, t = now(), b = alive(t, 3, 2, .9);
  var BU = [[-60,-150],[-200,-170],[-360,-160],[-500,-120],[-580,-40],[-590,60],[-540,140],[-400,180],[-220,186],[-80,170],[-10,120],[0,0],[-20,-100]];
  g += '<path d="' + CR(BU, true) + '" fill="url(#bkblank)" stroke="' + BOUT + '" stroke-width="' + f(sw) + '"/>' + '<path d="' + CR(BU, true) + '" fill="url(#bkknit)" opacity=".7"/>' +
    clipTo(BU, ell(-300, 160, 320, 60, 0, "#c9bfae", ' opacity=".5" filter="url(#bksoft)"') + ell(-320, -120, 240, 40, 0, "#fff", ' opacity=".6" filter="url(#bksoft)"')) +
    line([[-120,-150],[-260,-40],[-330,120],[-320,182]], "#cfc5b4", 3) + line([[-120,-150],[-260,-40],[-330,120],[-320,182]], BOUT, 1.2, ' opacity=".5"') +
    line([[-470,-110],[-520,0],[-500,120]], "#d8cfc0", 2.6) + line([[-160,40],[-240,90],[-300,100]], "#d8cfc0", 2.4);
  g += G('rotate(' + (90 + (o.turn || 0)) + ')', babyHead(0, 0, 1, { swaddle: false, mouth: o.mouth || 0 }).replace(/^<g transform="translate\(0\.0 [^)]*\) scale\(1\.0\)">/, '<g>'));
  g += '<path d="M-120 -170 C-60 -150 -10 -150 30 -190 L40 -150 C0 -110 -40 -100 -110 -110 Z" fill="url(#bkblank)" stroke="' + BOUT + '" stroke-width="' + f(sw) + '" opacity="0"/>';
  // the wrap edge round the neck
  g += '<path d="M-150 -160 C-120 -120 -110 -40 -130 40 C-140 100 -130 150 -110 176 L-170 186 C-190 120 -196 40 -186 -40 C-180 -100 -176 -140 -190 -168 Z" fill="url(#bkblank)" stroke="' + BOUT + '" stroke-width="' + f(sw) + '"/>' + line([[-160,-140],[-150,0],[-150,150]], "#d8cfc0", 2.4);
  return place(x, y + b * s, s, g);
}

// ── a U-shaped nursing pillow on the lap (from a photo of a woman nursing on a sofa, refs bf4): the soft grey crescent with
//    its seam and fabric shading. ──
function nursingPillow(x, y, s) {
  var P = [[-300,-20],[-200,-60],[0,-70],[200,-60],[300,-20],[320,60],[260,120],[0,140],[-260,120],[-320,60]];
  var g = '<path d="' + CR(P, true) + '" fill="url(#bkpil)" stroke="' + BOUT + '" stroke-width="2"/>' + clipTo(P, ell(0, 120, 320, 50, 0, "#3d4552", ' opacity=".35" filter="url(#bksoft)"') + ell(-60, -40, 220, 26, 0, "#fff", ' opacity=".35" filter="url(#bksoft)"')) +
    line([[-290,20],[-150,-10],[0,-16],[150,-10],[290,20]], "#56606e", 2, ' stroke-dasharray="6 6" opacity=".6"');
  return place(x, y, s, g);
}

// one blister: a red halo, a clear dome with a highlight
function vesicle(x, y, r, crust) {
  return circ(x, y, r * 1.9, "url(#bkhalo)") + circ(x, y, r, crust ? CRUST : "url(#bkves)", 1.2) + ell(x - r * .35, y - r * .4, r * .35, r * .22, -30, "#fff", ' opacity=".9"');
}

// ── the grandmother kissing (traced from a photo of a woman kissing a newborn's forehead, mirrored: refs kiss-a): her face
//    in three-quarter view tilted down to the right, the closed eye with lashes and crease, crow's-feet, the brow, the nose
//    pressed to the baby's forehead, the lips puckered in the kiss, the chin and jaw to the ear with a gold stud, grey hair
//    in strands, the neck and a cardigan. Units are the photo's pixels (800 wide). o.sore: a cold sore at the lip corner. ──
var W_FACE = [[430,134],[500,119],[570,111],[640,117],[690,140],[682,180],[666,220],[646,256],[628,286],[618,306],[613,322],[602,334],[586,336],[578,343],[566,350],[546,357],[526,361],[506,368],[480,376],[450,381],[420,372],[380,352],[344,325],[314,294],[298,264],[280,236],[262,190],[268,160],[300,148],[360,140]];
var W_EAR = [[232,112],[262,100],[294,116],[304,152],[298,196],[288,228],[272,248],[256,240],[244,206],[232,162],[228,128]];
var W_NECK = [[290,250],[344,325],[380,352],[420,376],[432,440],[424,520],[300,532],[236,470],[248,360]];
var W_HAIR = [[0,0],[800,0],[800,64],[748,102],[696,140],[640,117],[570,110],[500,118],[430,132],[360,138],[312,120],[278,98],[238,98],[212,126],[200,190],[176,242],[116,272],[40,282],[0,272]];
var W_TOP = [[0,272],[96,282],[180,306],[226,420],[290,500],[430,486],[480,530],[520,640],[0,640]];
function grandma(x, y, s, o) {
  o = o || {}; var t = now(), b = alive(t, 7, 1.2), g = "", i, sw = 2.4 / s;
  if (o.part !== "front") g += solid(W_TOP, "#7d5a78", sw) + '<path d="' + CR(W_TOP, true) + '" fill="url(#bkknit)"/>' + line([[226,420],[290,500],[430,486]], "#5e4058", 8) + line([[226,420],[290,500],[430,486]], INK, 1.4) + hatchBand([[40,420],[200,520],[420,600]], 40, .6);
  if (o.part !== "front") g += solid(W_NECK, "url(#bkwskin)", sw) + line([[300,300],[340,360],[400,400]], WSKIND, 4, ' opacity=".5"') + line([[330,420],[380,440]], WSKIND, 3, ' opacity=".5"');
  if (o.part === "back") return place(x, y + b, s, g);
  g += solid(W_FACE, "url(#bkwskin)", sw);
  g += clipTo(W_FACE, ell(330, 250, 70, 110, 0, WSKIND, ' opacity=".4" filter="url(#bksoft)"') + ell(560, 160, 90, 30, -5, "#fff", ' opacity=".4" filter="url(#bksoft)"') +
    ell(520, 300, 60, 34, -20, "#e49a8a", ' opacity=".35" filter="url(#bksoft)"') + ell(640, 230, 30, 60, 10, WSKIND, ' opacity=".35" filter="url(#bksoft)"') + hatchBand([[300,260],[350,330],[430,372]], 26, .5));
  // ear and earring
  g += solid(W_EAR, WSKIN, sw * .9) + line([[262,124],[284,140],[288,178],[278,212],[268,232]], WSKIND, 3, ' opacity=".8"') + line([[262,124],[284,140],[288,178],[278,212],[268,232]], INK, 1.2) +
    ell(262, 180, 9, 20, -8, "#b47a5c", ' opacity=".6"') + circ(268, 244, 6.5, "#e2b54a", 1.2) + circ(266, 242, 2, "#fff6c8");
  // the eye, closed: crease, lid line, lashes, crow's feet; the brow
  var lid = [[474,232],[492,240],[512,245],[532,246],[552,241]], ls = "";
  for (i = 0; i < 18; i++) { var k = i / 17, p = along(lid, k), la = Math.PI * .62 - k * .3; ls += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' q' + f(Math.cos(la) * 4 - 2) + ' ' + f(Math.sin(la) * 5) + ' ' + f(Math.cos(la) * 7 - 5) + ' ' + f(Math.sin(la) * 11) + '" stroke="#3a2a20" stroke-width="1.5" fill="none" stroke-linecap="round"/>'; }
  g += line([[470,214],[500,218],[530,222],[556,228]], WSKIND, 4, ' opacity=".7"') + line([[470,214],[500,218],[530,222],[556,228]], INK, 1.1, ' opacity=".5"') +
    line(lid, INK, 2.4) + ls + [[466,236,452,230],[466,242,450,244],[468,248,456,256]].map(function (q) { return line([[q[0], q[1]], [q[2], q[3]]], WSKIND, 2, ' opacity=".9"'); }).join("") +
    line([[452,192],[490,182],[530,180],[566,188]], GREYD, 7, ' opacity=".55"') + line([[452,192],[490,182],[530,180],[566,188]], "#6f6a64", 1.4, ' opacity=".6"');
  // nose: bridge, tip, nostril, ala crease
  g += line([[566,222],[586,262],[604,296]], WSKIND, 5, ' opacity=".45"') + ell(606, 312, 8, 6, 0, "#fff", ' opacity=".45"') +
    '<path d="M584 324 C590 334 604 336 610 328" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + ell(594, 330, 6, 3, 10, "#6e3a30") +
    line([[578,316],[572,330],[560,344]], WSKIND, 3, ' opacity=".7"');
  // lips in a kiss (puckered), the mouth corner, chin
  g += '<path d="M586 336 C576 340 568 344 564 350 C556 352 544 352 530 356 C536 348 552 340 566 338 C572 334 580 334 586 336 Z" fill="url(#bklip)" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M530 358 C540 362 552 366 562 362 C568 358 568 354 566 351 C554 354 542 356 530 358 Z" fill="url(#bklipl)" stroke="' + INK + '" stroke-width="1.6"/>' +
    line([[536,353],[548,352],[562,350]], "#7a3434", 1.6) + ell(552, 361, 7, 2.4, -10, "#fff", ' opacity=".5"') + line([[522,360],[514,364]], INK, 1.4) +
    line([[488,368],[470,374]], WSKIND, 3, ' opacity=".6"') + ell(470, 372, 22, 8, -10, WSKIND, ' opacity=".35" filter="url(#bksoft)"');
  if (o.sore) g += vesicle(524, 368, 6) + vesicle(513, 373, 5) + vesicle(531, 377, 4.6) + vesicle(520, 380, 4);
  // grey hair: the mass, then strands
  var hs = "";
  for (i = 0; i < 220; i++) { var u = rnd(i + 21), y0 = 6 + rnd(i + 31) * 120, x0 = 80 + u * 690, a = .25 + (u - .5) * .5 + (rnd(i) - .5) * .25, L = 60 + rnd(i + 3) * 120;
    hs += '<path d="M' + f(x0) + ' ' + f(y0) + ' q' + f(Math.cos(a) * L * .5) + ' ' + f(Math.sin(a) * L * .5 - 10) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + (i % 3 ? "#f4f1ec" : GREYD) + '" stroke-width="' + f(1.2 + rnd(i + 5) * 1.6) + '" fill="none" opacity="' + f(.45 + rnd(i + 6) * .5) + '"/>'; }
  g += solid(W_HAIR, GREY, sw) + clipTo(W_HAIR, hs + ell(500, 40, 200, 40, 0, "#fff", ' opacity=".35" filter="url(#bksoft)"') + hatchBand([[150,120],[200,220],[80,270]], 40, .6));
  return place(x, y + b, s, g);
}

// ── lips with a cold sore, from a clinical photo (refs lip-hsv3): skin round the mouth, the upper lip and its border, the
//    upper teeth, the dark mouth, the lower teeth, the full lower lip with its vertical lines, and the sore: a cluster of
//    clear blisters on a red base. o.sore 0..1 (0 = none), o.crust, o.shed (virions on a lip with no sore). Photo pixels. ──
var L_UP = [[16,262],[60,212],[130,150],[220,96],[320,58],[420,42],[520,48],[620,82],[700,132],[760,190],[790,236],[694,370],[640,320],[560,272],[480,240],[400,214],[300,196],[200,206],[120,238],[44,264]];
var L_LO = [[30,282],[160,292],[260,300],[360,322],[460,348],[560,378],[650,410],[700,446],[730,420],[680,460],[600,486],[500,502],[380,500],[262,480],[160,440],[80,378]];
var L_MOUTH = [[44,266],[120,240],[200,208],[300,198],[400,216],[480,242],[560,274],[640,322],[694,372],[700,446],[650,410],[560,378],[460,348],[360,322],[260,300],[160,292],[40,276]];
function lips(x, y, s, o) {
  o = o || {}; var t = now(), g = "", i, sw = 2.6 / s;
  if (!o.bare) g += '<rect x="-60" y="-80" width="920" height="720" fill="url(#bkwskin)"/>' + ell(400, 280, 470, 330, 0, "none", ' stroke="' + WSKIND + '" stroke-width="80" opacity=".25" filter="url(#bksoft)"');
  g += solid(L_MOUTH, "#4a2222", sw);
  // teeth: upper row and lower row, each tooth with its own shade
  var up = [[200,206],[250,200],[300,198],[352,204],[400,216],[450,232],[500,248],[548,270]], tg = "";
  for (i = 0; i < up.length - 1; i++) { var a = up[i], c = up[i + 1], h = 52 - Math.abs(i - 2.5) * 6; tg += solid([[a[0] + 2, a[1]], [c[0] - 2, c[1]], [c[0] - 4, c[1] + h], [(a[0] + c[0]) / 2, c[1] + h + 6], [a[0] + 4, a[1] + h]], "#f6f1e6", 1.4) + line([[a[0] + 8, a[1] + 8], [a[0] + 10, a[1] + h - 6]], "#fff", 3, ' opacity=".7"'); }
  var lo = [[170,292],[230,298],[300,306],[370,322],[440,342],[510,362],[580,384],[640,408]];
  for (i = 0; i < lo.length - 1; i++) { var a2 = lo[i], c2 = lo[i + 1]; tg += solid([[a2[0] + 2, a2[1] + 4], [c2[0] - 2, c2[1] + 4], [c2[0] - 2, c2[1] - 34], [a2[0] + 2, a2[1] - 34]], "#efe7d6", 1.3); }
  g += clipTo(L_MOUTH, tg + ell(420, 300, 250, 40, 15, "#2a1010", ' opacity=".45" filter="url(#bksoft)"'));
  // lips with volume and vertical lines
  g += solid(L_UP, "url(#bklip)", sw) + solid(L_LO, "url(#bklipl)", sw);
  var ln = "";
  for (i = 0; i < 46; i++) { var u = i / 45, p = along([[70,250],[220,140],[420,70],[620,110],[740,200]], u), q = along([[70,262],[200,214],[400,222],[600,290],[700,370]], u);
    ln += line([[p[0], p[1] + 10], [lerp(p[0], q[0], .5) + (rnd(i) - .5) * 8, lerp(p[1], q[1], .5)], [q[0], q[1] - 6]], LIPWD, 1, ' opacity=".35"'); }
  for (i = 0; i < 54; i++) { var u2 = i / 53, p2 = along([[60,300],[200,320],[380,350],[560,400],[680,440]], u2), q2 = along([[100,380],[240,460],[400,492],[560,486],[660,462]], u2);
    ln += line([[p2[0], p2[1] + 8], [lerp(p2[0], q2[0], .5) + (rnd(i + 9) - .5) * 10, lerp(p2[1], q2[1], .5)], [q2[0], q2[1] - 8]], LIPWD, 1.1, ' opacity=".35"'); }
  g += clipTo(L_UP, ln) + clipTo(L_LO, ln) + ell(420, 430, 150, 26, 8, "#fff", ' opacity=".35" filter="url(#bksoft)"') + ell(400, 110, 140, 18, -4, "#fff", ' opacity=".3" filter="url(#bksoft)"') +
    line([[60,212],[130,150],[220,96],[320,58],[420,42],[520,48],[620,82],[700,132]], "#fff", 3, ' opacity=".35"');
  if (o.sore) { var k = o.sore, pts = [[182,384],[166,370],[198,368],[176,400],[204,392],[156,392],[214,378],[190,410],[150,375],[258,340],[272,350],[264,330]];
    g += ell(184, 386, 72 * k, 50 * k, -10, "url(#bkhalo)") + ell(264, 342, 34 * k, 24 * k, 0, "url(#bkhalo)") + ell(184, 388, 46 * k, 32 * k, -10, SORE, ' opacity=".35"');
    pts.forEach(function (p, j) { if (j / pts.length < k + .05) g += vesicle(p[0], p[1], 9 + rnd(j + 4) * 7, o.crust); }); }
  if (o.shed) for (i = 0; i < 7; i++) g += virion(150 + i * 70 + rnd(i) * 30, 360 + rnd(i + 4) * 80 - (i * 70 > 300 ? 0 : 20), 13, {});
  return place(x, y, s, G('translate(-400 -270)', g));
}

// ── the head in profile with the trigeminal nerve (after Gray's Anatomy fig. 778, refs gray778): the skull outline with brow,
//    nose, lips and chin, the ear, short hair; under the skin the nerve as a yellow cable with fascicle lines: the
//    trigeminal ganglion (a crescent in front of the ear), its three branches (to the forehead, to the cheek and upper lip,
//    to the jaw, chin and lower lip) and their twigs. Photo pixels of the plate. o.sleep: virions asleep in the ganglion;
//    o.travel 0..1: virions running down to the lip; o.sore: the blister on the lip; o.glow: the ganglion highlighted. ──
var H_OUT = [[140,-30],[220,-70],[320,-62],[400,-30],[445,20],[460,80],[462,124],[472,152],[484,186],[502,214],[520,240],[512,254],[492,262],[488,282],[496,298],[480,311],[492,326],[476,346],[470,372],[478,400],[465,432],[430,450],[380,458],[340,470],[322,520],[318,600],[110,600],[105,500],[70,420],[38,330],[22,240],[30,150],[70,50]];
var H_HAIR = [[140,-30],[220,-70],[320,-62],[400,-30],[436,6],[412,10],[350,-6],[270,2],[206,40],[160,100],[130,128],[96,120],[60,140],[40,110],[70,50]];
var H_EAR = [[58,132],[96,116],[128,150],[132,196],[122,236],[100,258],[76,248],[66,212],[62,172]];
var NV = {
  v1: [[204,138],[260,128],[330,118],[390,104],[432,84],[452,50],[452,16]], v1b: [[390,104],[420,60],[430,10]], lac: [[300,122],[350,132],[378,140]],
  v2: [[208,156],[262,174],[320,186],[380,194],[430,204],[456,214]], v2n: [[440,208],[470,232],[488,226]], v2l: [[436,210],[458,250],[476,282],[486,300]], v2l2: [[420,206],[436,252],[456,290],[470,306]],
  sa: [[300,190],[316,236],[334,262]], v3: [[194,172],[190,230],[200,290],[220,350],[246,410],[290,438],[350,444],[410,438],[452,410],[468,370],[480,336]],
  lin: [[196,238],[240,320],[300,388],[350,418]], buc: [[204,214],[262,264],[330,298],[400,318],[462,322]], at: [[190,188],[146,200],[112,180],[112,110],[124,60]]
};
var GANG = [[150,128],[176,121],[206,131],[214,150],[202,171],[178,180],[158,171],[146,150]];
function nerve(pts, w) { return line(pts, NERVED, w + 2.4) + line(pts, NERVE, w) + line(pts.map(function (p) { return [p[0] - w * .15, p[1] - w * .2]; }), NERVEL, w * .32, ' opacity=".9"'); }
// the head itself, redrawn after the user's note (the first one looked like a mannequin): an adult profile with the
// canonical proportions (eyes at mid-height, the ear between brow and nose base, the skull deeper than the face), vector
// shading, full hair in locks, the eye with lid and lashes, the nostril wing, coloured lips, the jaw and the neck.
// Units: head centre 0,0; crown -230, chin 200. The Gray nerve paths are mapped into it (ganglion just in front of the ear).
var HP_OUT = [[-20,-232],[60,-222],[122,-190],[160,-142],[178,-90],[188,-44],[181,-24],[187,0],[204,28],[226,52],[232,62],[222,74],[204,80],[196,84],[201,96],[204,104],[194,112],[202,122],[198,132],[186,142],[192,160],[196,176],[186,196],[160,208],[118,214],[96,224],[88,262],[84,330],[-112,330],[-104,250],[-118,186],[-170,130],[-206,60],[-218,-20],[-210,-100],[-172,-170],[-110,-214]];
var HP_HAIR = [[-24,-248],[64,-240],[132,-206],[176,-150],[172,-128],[148,-150],[110,-176],[60,-188],[20,-170],[-14,-140],[-40,-96],[-60,-60],[-94,-40],[-134,-20],[-170,40],[-196,96],[-214,40],[-226,-30],[-216,-112],[-176,-182],[-110,-230]];
var HP_EAR = [[-34,-30],[-6,-40],[16,-26],[22,4],[16,40],[6,70],[-8,92],[-26,94],[-36,76],[-30,50],[-40,20],[-44,-6]];
function hpm(pts) { return pts.map(function (p) { return [40 + .508 * (p[0] - 175), -5 + .714 * (p[1] - 150)]; }); }
function headNerve(x, y, s, o) {
  o = o || {}; var g = "", sw = 1.9 / s, i, OUT = "#7a4a36";
  var sh = function (pts, fill, w) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + OUT + '" stroke-width="' + f(w == null ? sw : w) + '" stroke-linejoin="round"/>'; };
  // shirt collar and shoulders below the neck
  g += sh([[-260,300],[-140,270],[66,300],[150,320],[240,420],[-280,420]], "#7f97a6") + line([[-140,272],[-40,330],[66,300]], "#61798a", 3);
  g += sh(HP_OUT, "url(#bkwskin)") + clipTo(HP_OUT,
    ell(-120, 40, 110, 240, 0, WSKIND, ' opacity=".35" filter="url(#bksoft)"') + ell(80, 250, 100, 60, 0, WSKIND, ' opacity=".5" filter="url(#bksoft)"') +
    ell(110, -140, 60, 30, -20, "#fff", ' opacity=".3" filter="url(#bksoft)"') + ell(140, 60, 40, 30, 0, "#e49a8a", ' opacity=".35" filter="url(#bksoft)"') +
    ell(70, 190, 120, 24, 0, WSKIND, ' opacity=".45" filter="url(#bksoft)"') + ell(200, -40, 14, 30, 0, WSKIND, ' opacity=".35" filter="url(#bksoft)"'));
  // the jaw line with the shade under it, and the throat
  g += line([[-12,104],[40,160],[110,200],[160,206]], OUT, 1.4, ' opacity=".55"') + clipTo(HP_OUT, '<path d="M-20 110 L40 166 L112 206 L170 210 L170 260 L-20 260 Z" fill="' + WSKIND + '" opacity=".35" filter="url(#bksoft)"/>') + line([[90,232],[96,270]], WSKIND, 3, ' opacity=".6"');
  // a lighter window where the cheek is "opened" to show the nerve
  var NW = hpm([[180,100],[330,90],[440,120],[470,240],[470,360],[440,446],[300,448],[200,420],[160,300],[150,160]]);
  g += '<path d="' + CR(NW, true) + '" fill="#fff" opacity=".3" stroke="' + OUT + '" stroke-width="1.2" stroke-dasharray="6 6" stroke-opacity=".5"/>';
  var nv = function (k, w) { return nerve(hpm(NV[k]), w); };
  g += nv("at", 2.2) + nv("lin", 2.6) + nv("buc", 2.4) + nv("sa", 2) + nv("v3", 4) + nv("v2n", 1.8) + nv("v2l2", 1.8) + nv("v2l", 2.2) + nv("v2", 4) + nv("lac", 1.8) + nv("v1b", 2) + nv("v1", 3.8) + nerve(hpm([[150,140],[120,136],[96,128]]), 4.6);
  var GG = hpm(GANG);
  g += solid(GG, o.glow ? "#f0b43c" : NERVE, 1.8) + ell(36, -12, 9, 4, -10, "#fff", ' opacity=".6"');
  if (o.glow) g += circ(40, -6, 34, "none", 0, ' stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 6"');
  if (o.sleep) g += virion(32, -6, 8, { rot: 10 }) + virion(48, -2, 7, { rot: 40 }) + virion(44, -16, 6, { rot: 70 });
  if (o.travel) for (i = 0; i < 4; i++) { var k = clamp(o.travel - i * .12); if (k <= 0) continue; var path = hpm(NV.v2.slice(0, 4).concat(NV.v2l.slice(1))), p = along(path, k); g += virion(p[0], p[1], 7, { rot: i * 30 }); }
  // the eye in profile: the lid fold, the eye wedge with iris, lashes, brow
  g += '<path d="M150 -22 C160 -32 174 -32 182 -22 C174 -14 160 -12 150 -18 Z" fill="#f7f3ec" stroke="' + OUT + '" stroke-width="1.4"/>' + ell(172, -22, 5, 7, 0, "#6b4a2e") + circ(174, -22, 2.6, "#1e1712") + circ(172, -24, 1.2, "#fff") +
    line([[148,-24],[164,-34],[184,-24]], "#2a1a12", 2.2) + [0,1,2,3,4].map(function (j) { return line([[166 + j * 4, -32], [170 + j * 5, -40]], "#2a1a12", 1.1); }).join("") +
    line([[150,-38],[166,-44],[184,-38]], WSKIND, 2.4, ' opacity=".7"') + line([[136,-56],[160,-66],[190,-58]], "#4a3226", 6, ' opacity=".85"') + line([[156,-10],[176,-6]], WSKIND, 2, ' opacity=".6"');
  // nose wing and nostril, the smile line
  g += '<path d="M196 70 C186 64 182 76 190 82 C198 84 206 80 206 80" fill="none" stroke="' + OUT + '" stroke-width="1.6"/>' + ell(202, 78, 5, 2.4, 10, "#6e3a30") + line([[186,70],[176,96],[180,118]], WSKIND, 2.4, ' opacity=".6"');
  // lips
  g += '<path d="M196 84 C202 92 204 98 204 104 L194 111 C190 102 190 92 196 84 Z" fill="url(#bklip)" opacity=".9"/><path d="M194 112 L202 122 C200 130 194 136 188 138 C186 128 188 118 194 112 Z" fill="url(#bklipl)" opacity=".9"/>' + line([[194,112],[180,112]], "#5a2a26", 1.8);
  if (o.sore) g += vesicle(201, 126, 4.6) + vesicle(195, 132, 3.8) + vesicle(203, 134, 3.2);
  // the ear: rim, inner fold, bowl, tragus, lobe
  g += sh(HP_EAR, "url(#bkwskin)", sw * .9) + line([[-26,-22],[0,-26],[10,0],[4,36],[-6,60]], OUT, 1.3) + ell(-14, 30, 9, 18, 0, "#b47a5c", ' opacity=".6"') + line([[-30,40],[-18,52]], OUT, 1.2) + ell(-4, -30, 8, 4, 0, "#fff", ' opacity=".5"');
  // hair: the mass and locks
  var hs = ""; for (i = 0; i < 140; i++) { var u = rnd(i + 3), p2 = along([[160,-148],[110,-196],[40,-232],[-60,-228],[-150,-190],[-206,-110],[-220,-20]], u), L = 30 + rnd(i) * 60, a = Math.atan2(p2[1] + 20, p2[0] + 20) + Math.PI + .9 + (rnd(i + 5) - .5) * .4;
    hs += '<path d="M' + f(p2[0]) + ' ' + f(p2[1]) + ' q' + f(Math.cos(a) * L * .5 + 6) + ' ' + f(Math.sin(a) * L * .5) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + (i % 3 ? "#5a4236" : "#1e1612") + '" stroke-width="' + f(1.2 + rnd(i + 2)) + '" fill="none" opacity=".6"/>'; }
  g += sh(HP_HAIR, "#2f241e") + clipTo(HP_HAIR, hs + ell(40, -210, 120, 22, -10, "#fff", ' opacity=".22" filter="url(#bksoft)"'));
  return place(x, y, s, g);
}

// ── the old kitchen tap (traced from a photo, refs faucet): the round base on the sink, the column with its rings, the two
//    cross handles (closed), the swan-neck spout with its aerator; a drop forms at the mouth and falls; ripples below. ──
function faucet(x, y, s, o) {
  o = o || {}; var t = now(), g = "", ph = ((t * .55) % 1);
  var MET = "url(#bkmetx)";
  g += ell(0, 300, 200, 26, 0, "#2f3a44") + ell(0, 296, 190, 20, 0, "#45525e") + ell(-40, 292, 90, 8, 0, "#6f7f8d", ' opacity=".6"');   // the dark sink
  g += solid([[-60,250],[60,250],[66,272],[-66,272]], MET, 2) + solid([[-34,120],[34,120],[38,250],[-38,250]], MET, 2) + solid([[-42,226],[42,226],[42,244],[-42,244]], MET, 2) + solid([[-40,118],[40,118],[40,132],[-40,132]], MET, 2);
  // cross handles
  [-1, 1].forEach(function (sd) { var cx = sd * 96, cy = 196; g += solid([[sd * 34, 190], [cx, 184], [cx, 208], [sd * 34, 214]], MET, 2) + solid([[cx - 12, 170], [cx + 12, 170], [cx + 12, 222], [cx - 12, 222]], MET, 2) +
    solid([[cx - 6, 140], [cx + 6, 140], [cx + 4, 196], [cx - 4, 196]], MET, 1.8) + circ(cx, 138, 10, "#d8dde1", 1.8) + solid([[cx - 34, 192], [cx + 34, 192], [cx + 34, 200], [cx - 34, 200]], MET, 1.6) + circ(cx, 196, 6, "#7f8a93", 1.4); });
  // swan neck spout
  var SP = [[-14,120],[-18,40],[-30,-20],[-70,-56],[-130,-66],[-190,-56],[-226,-32],[-236,-6],[-212,-4],[-200,-26],[-170,-40],[-130,-44],[-86,-34],[-56,-8],[-42,40],[-40,120]];
  g += solid(SP, MET, 2.2) + line([[-30,110],[-34,30],[-52,-20],[-100,-46],[-170,-50]], "#fff", 4, ' opacity=".6"') + solid([[-244,-10],[-206,-10],[-206,6],[-244,6]], "#9aa3a9", 2) + line([[-240,0],[-210,0]], INK, 1, ' opacity=".5"');
  // the drop: grows at the mouth, then falls
  var dy = ph < .6 ? 0 : (ph - .6) / .4 * 280, dr = ph < .6 ? 4 + ph / .6 * 7 : 11;
  g += '<path d="M' + f(-225 - dr * .8) + ' ' + f(12 + dy) + ' C' + f(-225 - dr) + ' ' + f(12 + dy + dr * 1.4) + ' ' + f(-225 + dr) + ' ' + f(12 + dy + dr * 1.4) + ' ' + f(-225 + dr * .8) + ' ' + f(12 + dy) + ' C' + f(-225 + dr * .4) + ' ' + f(dy + 2) + ' ' + f(-225 - dr * .4) + ' ' + f(dy + 2) + ' ' + f(-225 - dr * .8) + ' ' + f(12 + dy) + ' Z" fill="#a9cbe0" stroke="' + INK + '" stroke-width="1.6"/>' + circ(-228, 14 + dy + dr * .3, dr * .3, "#fff", 0, ' opacity=".8"');
  var rp = ph < .3 ? ph / .3 : 0; if (rp) g += ell(-225, 294, 20 + rp * 60, 4 + rp * 10, 0, "none", ' stroke="#a9cbe0" stroke-width="2" opacity="' + f(1 - rp) + '"');
  return place(x, y, s, g);
}

// ── immune cells (after textbook micrographs): a neutrophil (round cell, granular cytoplasm, a nucleus of three to five
//    lobes), antibodies (Y-shaped: two heavy and two light chains). ──
function wcell(x, y, r, o) {
  o = o || {}; var g = "", i, out = [];
  for (i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2; out.push([Math.cos(a) * r * (1 + .06 * Math.sin(i * 2.7 + x)), Math.sin(a) * r * (1 + .06 * Math.cos(i * 1.9 + y))]); }
  g += solid(out, "#eef0f6", 2) + clipTo(out, '<rect x="' + f(-r) + '" y="' + f(-r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="url(#bkgrain)"/>');
  [[-.35, -.1, .3], [0, .2, .28], [.32, -.05, .27], [.05, -.35, .24]].forEach(function (q) { g += ell(q[0] * r, q[1] * r, q[2] * r, q[2] * r * .78, q[0] * 60, "#7a5aa8", ' stroke="' + INK + '" stroke-width="1.2"'); });
  g += line([[-.12 * r, 0], [0, .05 * r], [.15 * r, -.02 * r]], "#7a5aa8", r * .1) + ell(-r * .35, -r * .45, r * .25, r * .12, -30, "#fff", ' opacity=".7"');
  return G('translate(' + f(x) + ' ' + f(y) + ')' + (o.small ? ' scale(.6)' : ''), g);
}
function antibody(x, y, s, rot) {
  var g = line([[0, 0], [0, 22]], "#4a6f8a", 6) + line([[0, 0], [-16, -18]], "#4a6f8a", 6) + line([[0, 0], [16, -18]], "#4a6f8a", 6) + line([[-8, -10], [-22, -26]], "#88aac4", 4) + line([[8, -10], [22, -26]], "#88aac4", 4);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', g);
}

// ── the spark on a wet tile floor vs. on dry paper (the analogy, drawn from photos of a tiled floor and a paper stack):
//    tiles in perspective with grout, a puddle with reflections, the spark (a hot core and rays); paper sheets with their
//    curled corners, and flames (layered tongues, hot core) with smoke. ──
function tiles(w, h) { var g = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#d9d2c4"/>', i;
  for (i = 0; i <= 10; i++) g += line([[w / 2 + (i - 5) * 30, 0], [w / 2 + (i - 5) * 130, h]], "#b3a994", 2);
  for (i = 0; i < 7; i++) { var yy = h * Math.pow(i / 6, 1.6); g += line([[0, yy], [w, yy]], "#b3a994", 2); }
  return g; }
function spark(x, y, r) { var g = circ(x, y, r * 1.8, "url(#bkglow)"), i; for (i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2 + now() * 2; g += line([[x + Math.cos(a) * r * .4, y + Math.sin(a) * r * .4], [x + Math.cos(a) * r * (1.1 + rnd(i) * .6), y + Math.sin(a) * r * (1.1 + rnd(i) * .6)]], i % 2 ? "#f2b632" : "#e85a2a", 3); }
  return g + circ(x, y, r * .38, "#fff6c8", 1.4); }
function wetFloor(x, y, s, o) {
  o = o || {}; var g = tiles(640, 420), out = o.out || 0;
  var PU = [[120,220],[220,180],[380,186],[520,230],[540,300],[440,350],[260,356],[120,320],[90,270]];
  g += solid(PU, "#8fb3c9", 2, "bks") + '<path d="' + CR(PU, true) + '" fill="#a9cbe0" opacity=".5"/>' + ell(300, 230, 120, 16, -4, "#fff", ' opacity=".55"') + ell(420, 300, 60, 8, -4, "#fff", ' opacity=".4"');
  g += out < 1 ? spark(320, 250 - (1 - out) * 120, 30 * (1 - out * .7)) : '';
  if (out > .3) for (var i = 0; i < 3; i++) g += line([[300 + i * 20, 230 - out * 40], [292 + i * 20, 190 - out * 60], [306 + i * 20, 150 - out * 70]], "#c9c3b8", 4, ' opacity="' + f(1 - out * .5) + '"');
  return place(x, y, s, g);
}
function paperFire(x, y, s, o) {
  o = o || {}; var g = "", k = o.fire == null ? 1 : o.fire, t = now(), i;
  for (i = 0; i < 5; i++) { var yy = 300 - i * 14, dx = (rnd(i) - .5) * 30; g += solid([[100 + dx, yy], [480 + dx, yy - 20], [540 + dx, yy + 30], [160 + dx, yy + 52]], i % 2 ? "#f6f1e4" : "#ece4d0", 1.8) + line([[150 + dx, yy + 26], [440 + dx, yy + 6]], "#b9ae98", 1.2); }
  if (k > 0) { var FL = function (cx, h, w, c, sd) { var sway = Math.sin(t * 6 + sd) * w * .15; return '<path d="M' + f(cx - w) + ' 260 C' + f(cx - w) + ' ' + f(260 - h * .4) + ' ' + f(cx - w * .2 + sway) + ' ' + f(260 - h * .6) + ' ' + f(cx + sway) + ' ' + f(260 - h) + ' C' + f(cx + w * .3 + sway) + ' ' + f(260 - h * .6) + ' ' + f(cx + w) + ' ' + f(260 - h * .4) + ' ' + f(cx + w) + ' 260 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>'; };
    g += FL(320, 250 * k, 150, "#e85a2a", 1) + FL(250, 180 * k, 80, "#f08a2a", 2) + FL(400, 200 * k, 80, "#f08a2a", 3) + FL(320, 170 * k, 90, "#f6b632", 4) + FL(320, 90 * k, 50, "#fff0a8", 5);
    for (i = 0; i < 4; i++) g += circ(200 + i * 70, 60 - ((t * 40 + i * 30) % 80), 8 + i * 2, "#8a8378", 0, ' opacity=".35"'); }
  return place(x, y, s, g);
}

// ── a newborn lying on its back, three-quarter (the head as above, the body in a sleepsuit from the same photo), with a
//    see-through cut: the brain inside the skull (lobes and folds), the liver under the right ribs (traced from an anatomy
//    plate: the big right lobe, the left lobe, the falciform notch, the gallbladder), blood vessels; o.spread 0..1 red
//    virions travel to the liver and brain; o.red: the organs inflamed. ──
var LIV = [[0,30],[30,-10],[110,-30],[200,-26],[250,-10],[300,0],[340,20],[300,40],[230,70],[150,110],[80,150],[30,150],[6,110]];
function liver(x, y, s, o) { o = o || {};
  var g = solid(LIV, o.red ? "#b8323a" : "#a8443e", 2.4 / s) + line([[150,-26],[160,40],[150,110]], "#6e2523", 2.4) + ell(120, 70, 60, 30, -20, "#fff", ' opacity=".25" filter="url(#bksoft)"') +
    solid([[96,128],[120,108],[146,116],[136,152],[110,158]], "#8db06a", 1.6) + hatchBand([[20,120],[100,150],[220,80]], 22, .6);
  return place(x, y, s, g); }
var BRAIN = [[-120,10],[-112,-40],[-70,-80],[0,-96],[70,-84],[116,-46],[124,0],[100,40],[40,56],[-20,58],[-80,50]];
function brain(x, y, s, o) { o = o || {}; var g = solid(BRAIN, o.red ? "#e08a8a" : "#e8b8b0", 2.4 / s), i;
  for (i = 0; i < 9; i++) g += line([[-100 + i * 24, -60 + rnd(i) * 20], [-90 + i * 24 + rnd(i + 3) * 10, -20 + rnd(i + 1) * 20], [-100 + i * 24, 20 + rnd(i + 2) * 20], [-92 + i * 24, 44]], "#b36f6a", 2);
  g += line([[-100,8],[-40,-4],[30,-2],[110,10]], "#9a5550", 2.4) + ell(-30, -60, 50, 14, -10, "#fff", ' opacity=".35"');
  return place(x, y, s, g); }
var BODY = [[150,600],[240,640],[330,664],[430,652],[520,620],[600,700],[640,860],[620,1060],[560,1240],[300,1260],[120,1200],[70,1000],[80,780]];
function babyBody(x, y, s, o) {
  o = o || {}; var g = "", sp = o.spread || 0, i;
  g += solid(BODY, "#f2ede4", 2.4 / s) + '<path d="' + CR(BODY, true) + '" fill="url(#bkknit)"/>' + line([[340,670],[345,900],[350,1220]], "#cfc5b4", 3) + hatchBand([[560,700],[620,900],[580,1200]], 40, .6);
  for (i = 0; i < 9; i++) g += circ(342, 720 + i * 50, 5, "#e5ddd0", 1);
  // the see-through window over the trunk
  g += '<path d="' + CR([[170,760],[520,760],[560,1000],[500,1150],[200,1150],[140,1000]], true) + '" fill="#f3c9ad" opacity=".75" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="8 6"/>';
  for (i = 0; i < 5; i++) g += line([[190, 780 + i * 34], [350, 770 + i * 30], [510, 780 + i * 34]], "#e2b49a", 6, ' opacity=".7"');   // ribs
  g += liver(170, 880, 1.05, { red: sp > .6 });
  g = place(0, 0, 1, g) + babyHead(340, 440, 1, { swaddle: false });
  g += brain(352, 350, .95, { red: sp > .8 });
  // blood route: mouth → neck → liver, and up to the brain
  var R1 = [[250,548],[290,620],[320,700],[330,820],[300,930]], R2 = [[320,700],[380,560],[370,390]];
  g += line(R1, RED, 3, ' stroke-dasharray="6 7" opacity=".7"') + line(R2, RED, 3, ' stroke-dasharray="6 7" opacity=".7"');
  for (i = 0; i < 6; i++) { var k = clamp(sp * 1.3 - i * .1); if (k > 0) { var p = along(i % 2 ? R2 : R1, k); g += virion(p[0], p[1], 12, { rot: i * 20 }); } }
  return place(x, y, s, G('translate(-340 -800)', g));
}

// ── the six-week calendar (a flat chart): a spiral-bound sheet, 6 rows of 7 days, filled day by day; a baby on top. ──
function calendar(x, y, s, o) {
  o = o || {}; var k = o.fill == null ? 1 : o.fill, g = "", i;
  g += '<rect x="-224" y="-244" width="460" height="520" rx="10" fill="#2a2016" opacity=".18"/><rect x="-230" y="-250" width="460" height="520" rx="10" fill="#f7f3ea" stroke="' + INK + '" stroke-width="2.4"/><path d="M-220 -250 H220 A10 10 0 0 1 230 -240 V-170 H-230 V-240 A10 10 0 0 1 -220 -250 Z" fill="#bd552f" stroke="' + INK + '" stroke-width="2.4"/><text x="0" y="-196" text-anchor="middle" style="font:800 34px \'Noto Sans Arabic\';fill:#fbf8f1">أول ٦ أسابيع</text>';
  for (i = 0; i < 9; i++) g += '<rect x="' + (-200 + i * 50) + '" y="-268" width="10" height="34" rx="5" fill="#8d969d" stroke="' + INK + '" stroke-width="1.4"/>';
  for (i = 0; i < 42; i++) { var r = Math.floor(i / 7), c = i % 7, on = i / 42 < k;
    g += '<rect x="' + (-205 + c * 59) + '" y="' + (-150 + r * 68) + '" width="52" height="60" rx="6" fill="' + (on ? "#e7a38f" : "#efe8da") + '" stroke="' + INK + '" stroke-width="1.4"/>' + (on ? '<path d="M' + (-195 + c * 59) + ' ' + (-130 + r * 68) + ' l14 16 l20 -28" stroke="#c0392b" stroke-width="3.4" fill="none"/>' : ''); }
  for (i = 0; i < 6; i++) g += '<text x="-222" y="' + (-112 + i * 68) + '" style="font:800 20px \'Noto Sans Arabic\';fill:#2a2016" text-anchor="end">' + (i + 1) + '</text>';
  return place(x, y, s, g);
}

// ── a tiny swaddled newborn for counts (the same head, small) ──
function babyIcon(x, y, s, grey) { return G('', babyHead(x, y, s, { breath: 0 }), grey ? .3 : 1); }

// ── the newborn's fist at its mouth (traced from a photo of a newborn's hand by its face, refs baby-a): the plump fist with
//    four curled fingers, their knuckle dimples and tiny nails, the thumb tucked, wrist creases, a sleeve cuff. ──
function babyFist(x, y, s, o) {
  o = o || {}; var g = "", i;
  g += solid([[-120,70],[-60,40],[-10,48],[10,90],[-20,130],[-120,140]], "#f2ede4", 2) + '<path d="M-120 70 L-60 40 L-10 48 L10 90 L-20 130 L-120 140 Z" fill="url(#bkknit)"/>';
  var FI = [[-20,48],[10,10],[48,-6],[86,0],[104,24],[106,58],[92,86],[60,100],[20,104],[-6,92]];
  g += solid(FI, "url(#bkbskin)", 2);
  for (i = 0; i < 4; i++) { var cx = 40 + i * 16, cy = 18 + i * 14; g += line([[cx - 20, cy - 6], [cx + 6, cy + 2], [cx + 22, cy + 14]], BSKIND, 2.6) + ell(cx + 22, cy + 10, 6, 4, 30, "#f7ddd0", ' stroke="' + INK + '" stroke-width="1"'); }
  g += line([[20,30],[30,60],[50,80]], BSKIND, 3) + line([[-4,70],[0,96]], BSKIND, 2.4) + line([[-10,60],[-6,84]], BSKIND, 2) + ell(50, 14, 22, 8, -20, "#fff", ' opacity=".5"');
  if (o.virus) for (i = 0; i < 4; i++) g += virion(20 + i * 24, 36 + rnd(i) * 44, 12, { rot: i * 33 });
  return place(x, y, s, g);
}

// ── a surgical face mask over the kit's head (three pleats, ear loops) ──
function mask(cx, cy, w) { var h = w * .62;
  return '<path d="M' + f(cx - w / 2) + ' ' + f(cy - h * .4) + ' C' + f(cx - w * .2) + ' ' + f(cy - h * .55) + ' ' + f(cx + w * .2) + ' ' + f(cy - h * .55) + ' ' + f(cx + w / 2) + ' ' + f(cy - h * .4) + ' L' + f(cx + w * .46) + ' ' + f(cy + h * .3) + ' C' + f(cx + w * .2) + ' ' + f(cy + h * .6) + ' ' + f(cx - w * .2) + ' ' + f(cy + h * .6) + ' ' + f(cx - w * .46) + ' ' + f(cy + h * .3) + ' Z" fill="#cfe3ee" stroke="' + INK + '" stroke-width="1.6"/>' +
    [-.15, .05, .25].map(function (k) { return line([[cx - w * .45, cy + h * k], [cx, cy + h * (k + .04)], [cx + w * .45, cy + h * k]], "#8fb3c9", 1.6); }).join("") + line([[cx - w / 2, cy - h * .3], [cx - w * .62, cy - h * .1]], "#e9f1f5", 2.4) + line([[cx + w / 2, cy - h * .3], [cx + w * .62, cy - h * .1]], "#e9f1f5", 2.4); }

// ── the digital thermometer (from a photo): the white body, the grey display with the reading, the button, the steel tip ──
function thermo(x, y, s, rot, txt) {
  var g = solid([[-20,-150],[20,-150],[24,60],[8,120],[-8,120],[-24,60]], "#f4f2ec", 2) + solid([[-14,-120],[14,-120],[14,-40],[-14,-40]], "#b7c4b0", 1.6) + solid([[-6,110],[6,110],[5,150],[-5,150]], "#c9cfd4", 1.6) + circ(0, 0, 9, "#4a6f8a", 1.4) +
    '<text transform="translate(5 -80) rotate(90)" text-anchor="middle" style="font:800 22px \'Noto Serif\';fill:#c0392b">' + (txt || "38.5°") + '</text>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', g);
}

// ── a mother breastfeeding on a sofa, traced from a photo (refs bf5: a young woman in a pink sweater, a grey U pillow on her
//    lap, the baby lying across in a white sleepsuit with its face at her breast, her left arm cradling the head and holding
//    the bottom, her right hand at the baby's cheek). Coordinates are photo pixels (1200×800). o.mask puts a surgical mask on. ──
var M_HAIRB = [[700,56],[646,80],[614,130],[600,200],[598,268],[590,330],[640,352],[880,362],[912,396],[906,336],[880,276],[862,214],[846,148],[818,94],[770,60]];
var M_FACE = [[652,160],[680,146],[730,146],[774,158],[788,190],[786,228],[772,262],[752,288],[730,300],[706,296],[684,280],[664,252],[654,214]];
var M_NECK = [[706,284],[762,276],[768,330],[732,346],[700,332]];
var M_HAIRL = [[700,56],[650,78],[622,128],[612,190],[616,258],[624,318],[646,338],[660,300],[656,250],[650,196],[658,164],[694,140],[700,96]];
var M_HAIRR = [[700,56],[700,96],[712,132],[750,140],[784,160],[796,206],[798,250],[812,292],[848,336],[884,368],[906,384],[904,336],[880,278],[860,216],[846,150],[818,94],[770,60]];
var M_TORSO = [[628,322],[676,308],[716,334],[742,348],[784,326],[836,312],[880,330],[904,372],[914,450],[904,526],[860,566],[640,566],[600,500],[588,420],[598,356]];
var M_JEANS = [[300,600],[420,606],[530,640],[640,700],[720,760],[730,830],[300,830]];
var M_PIL = [[352,498],[430,478],[560,488],[700,520],[812,540],[896,528],[930,580],[924,676],[884,738],[760,760],[600,732],[462,692],[362,642],[332,580]];
var M_UPR = [[632,342],[600,348],[540,362],[470,374],[430,382],[432,418],[480,410],[560,398],[630,392]];
var M_FORE = [[440,356],[470,330],[520,322],[570,318],[584,350],[530,360],[478,372],[446,384]];
var M_HANDR = [[568,320],[598,304],[636,306],[664,324],[686,348],[694,368],[680,374],[664,358],[646,352],[650,368],[640,372],[620,360],[598,362],[576,360]];
var M_BABY = [[404,430],[418,402],[460,386],[530,372],[586,352],[636,340],[690,352],[716,378],[712,420],[650,430],[600,440],[560,470],[500,490],[440,482],[410,462]];
var M_BHEAD = [[700,372],[716,350],[752,340],[792,348],[818,374],[826,414],[818,452],[790,478],[752,482],[720,468],[704,440],[698,406]];
var M_ARML = [[872,336],[904,360],[918,430],[912,500],[884,536],[820,540],[740,512],[660,478],[600,456],[560,446],[562,412],[610,420],[680,446],[760,474],[830,488],[862,470],[866,420],[850,370]];
var M_HANDL = [[566,410],[540,394],[506,384],[474,384],[456,392],[470,400],[458,408],[470,416],[462,424],[478,430],[520,434],[566,446]];
var M_SOFA = [[300,380],[460,360],[980,370],[980,830],[300,830]];
function nursingMum(x, y, s, o) {
  o = o || {}; var t = now(), b = alive(t, 5, 2.2, .7), g = "", i, sw = 2.2 / s, PINK = "#e7a7a9", PINKD = "#c27f84", PINKL = "#f6cfcd", HAIR = "#5a3a28", HAIRD = "#2e1c12", HAIRL = "#9a6a48";
  // the sofa behind and the seat, then the jeans
  g += solid(M_SOFA, "#cdbfae", sw) + line([[300,500],[980,510]], "#a8998a", 3) + line([[930,380],[934,820]], "#a8998a", 3) + hatchBand([[320,560],[600,580],[960,600]], 60, .35);
  g += solid(M_JEANS, "#3f5f8a", sw) + line([[330,660],[470,670],[620,740]], "#2c4468", 3) + line([[360,700],[520,720]], "#7f9cc0", 2, ' opacity=".6"');
  // the hair behind the shoulders
  g += solid(M_HAIRB, HAIRD, sw);
  // the torso in a pink knit sweater, the neck, the neckline
  g += solid(M_TORSO, PINK, sw) + clipTo(M_TORSO, '<rect x="580" y="300" width="340" height="280" fill="url(#bkknit)" opacity=".5"/>' + ell(640, 460, 50, 120, 0, PINKD, ' opacity=".5" filter="url(#bksoft)"') + ell(780, 360, 90, 30, 0, PINKL, ' opacity=".6" filter="url(#bksoft)"'));
  g += solid(M_NECK, "url(#bkwskin)", sw) + clipTo(M_NECK, ell(734, 286, 50, 26, 0, "#9a6450", ' opacity=".75" filter="url(#bksoft)"')) +
    '<path d="M690 330 C710 352 750 356 780 326 L784 336 C752 366 708 362 686 340 Z" fill="' + PINKD + '" stroke="' + INK + '" stroke-width="' + f(sw) + '"/>' + line([[690,338],[730,356],[782,332]], PINKL, 2, ' opacity=".8"');
  // the face: tilted down to her baby
  g += G('translate(0 ' + f(b * .4) + ')', (function () {
    var h = solid(M_FACE, "url(#bkwskin)", sw) + clipTo(M_FACE, ell(660, 230, 26, 70, 0, "#b77b62", ' opacity=".55" filter="url(#bksoft)"') + ell(740, 176, 44, 20, 0, "#fff", ' opacity=".45" filter="url(#bksoft)"') +
      ell(690, 250, 18, 12, 0, "#e88f86", ' opacity=".5" filter="url(#bksoft)"') + ell(772, 238, 14, 12, 0, "#e88f86", ' opacity=".45" filter="url(#bksoft)"') + ell(736, 298, 50, 14, 0, "#b77b62", ' opacity=".45" filter="url(#bksoft)"'));
    // brows, lowered lids with lashes (she looks down at the baby)
    h += line([[662,206],[678,199],[698,201]], "#4a2f22", 4.2) + line([[724,188],[742,182],[762,185]], "#4a2f22", 4.2);
    [[[676,222],[688,228],[702,225]], [[724,207],[740,213],[758,208]]].forEach(function (L) {
      h += line([[L[0][0], L[0][1] - 6], L[1].map(function (v, k) { return k ? v - 8 : v; }), [L[2][0], L[2][1] - 6]], "#b77b62", 2, ' opacity=".7"') + line(L, INK, 2.6);
      for (var j = 0; j < 7; j++) { var p = along(L, j / 6); h += line([p, [p[0] - 3 + j * .6, p[1] + 6]], "#2a1a12", 1.4); }
    });
    // nose, the smile
    h += line([[724,214],[726,236],[730,250]], "#b77b62", 3, ' opacity=".7"') + '<path d="M716 252 C722 258 732 258 738 252" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + ell(726, 255, 4, 2, 0, "#7a4236") +
      '<path d="M712 268 C726 274 744 272 756 262 C748 278 724 280 712 268 Z" fill="url(#bklip)" stroke="' + INK + '" stroke-width="1.6"/>' + line([[712,268],[734,271],[756,262]], "#7a3434", 1.6);
    return h;
  })());
  // the hair framing the face, with strands
  var hs = "";
  for (i = 0; i < 160; i++) { var u = rnd(i + 3), left = u < .45, x0 = left ? 620 + rnd(i + 7) * 60 : 720 + rnd(i + 7) * 140, y0 = 70 + rnd(i + 11) * 60, L = 120 + rnd(i + 13) * 220;
    hs += '<path d="M' + f(x0) + ' ' + f(y0) + ' q' + f(left ? -20 : 40) + ' ' + f(L * .5) + ' ' + f(left ? -10 + rnd(i) * 20 : 60 + rnd(i) * 40) + ' ' + f(L) + '" stroke="' + (i % 4 ? HAIRL : HAIRD) + '" stroke-width="' + f(1 + rnd(i + 5) * 1.8) + '" fill="none" opacity="' + f(.35 + rnd(i + 6) * .5) + '"/>'; }
  g += solid(M_HAIRL, HAIR, sw) + clipTo(M_HAIRL, hs) + solid(M_HAIRR, HAIR, sw) + clipTo(M_HAIRR, hs + ell(780, 100, 50, 26, -20, "#c99a74", ' opacity=".5" filter="url(#bksoft)"')) + line([[700,62],[700,100],[712,132]], HAIRD, 2.4);
  if (o.mask) g += G('rotate(-6 735 266)', mask(735, 266, 104));
  // the pillow on her lap
  g += solid(M_PIL, "url(#bkpil)", sw) + clipTo(M_PIL, ell(640, 720, 300, 50, 0, "#3d4552", ' opacity=".35" filter="url(#bksoft)"') + ell(520, 520, 160, 20, 0, "#fff", ' opacity=".35" filter="url(#bksoft)"')) + line([[380,600],[560,640],[760,700],[900,690]], "#56606e", 2, ' stroke-dasharray="7 6" opacity=".6"');
  // her right arm: upper arm out to the elbow, forearm back to the baby, sleeve folds
  g += solid(M_UPR, PINK, sw) + clipTo(M_UPR, ell(520, 410, 110, 16, 0, PINKD, ' opacity=".6" filter="url(#bksoft)"')) + solid(M_FORE, PINK, sw) + clipTo(M_FORE, ell(510, 330, 80, 10, 0, PINKL, ' opacity=".7" filter="url(#bksoft)"')) + line([[560,322],[568,350]], PINKD, 3);
  // the baby: sleepsuit body and legs, the round head with fine hair and the ear, its face pressed to her breast
  var bb = G('translate(0 ' + f(b * .5) + ')', solid(M_BABY, "url(#bkblank)", sw) + clipTo(M_BABY, ell(560, 432, 150, 16, 0, "#c9bfae", ' opacity=".6" filter="url(#bksoft)"')) + line([[420,440],[470,446],[540,440],[600,420]], "#cfc5b4", 3) + line([[420,440],[470,446],[540,440],[600,420]], BOUT, 1.2, ' opacity=".6"') + ell(414, 418, 16, 12, -10, "#f4f0e8", ' stroke="' + BOUT + '" stroke-width="1.4"') + ell(420, 458, 16, 12, 10, "#f4f0e8", ' stroke="' + BOUT + '" stroke-width="1.4"') + line([[580,360],[600,420]], "#d8cfc0", 2.4) +
    solid(M_BHEAD, "url(#bkbskin)", sw) + clipTo(M_BHEAD, (function () { var s2 = ""; for (var j = 0; j < 70; j++) { var a = rnd(j + 40) * Math.PI * 2, r = 14 + rnd(j + 50) * 46, a2 = a + .5 + rnd(j + 60) * .4; s2 += '<path d="M' + f(784 + Math.cos(a) * r) + ' ' + f(392 + Math.sin(a) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(784 + Math.cos(a2) * r) + ' ' + f(392 + Math.sin(a2) * r) + '" stroke="#7a4e32" stroke-width="' + f(.9 + rnd(j) * 1.1) + '" fill="none" opacity=".5"/>'; } s2 += ell(784, 392, 34, 34, 0, "#7a4e32", ' opacity=".18" filter="url(#bksoft)"'); return s2; })() + ell(790, 440, 40, 50, 0, "#c98a6a", ' opacity=".5" filter="url(#bksoft)"') + ell(748, 366, 30, 14, -20, "#fff", ' opacity=".5" filter="url(#bksoft)"')) +
    ell(730, 404, 12, 17, -10, "url(#bkbskin)", ' stroke="' + INK + '" stroke-width="1.6"') + line([[726,396],[734,404],[730,414]], "#b77b62", 1.6));
  g += bb;
  // her right hand at the baby's cheek
  g += solid(M_HANDR, "url(#bkwskin)", sw) + [[[640,320],[672,350]], [[628,330],[650,356]], [[610,336],[628,358]]].map(function (L) { return line(L, "#b77b62", 1.8); }).join("") + ell(680, 365, 6, 3, 30, "#f3d6cc");
  // her left arm cradling the head and holding the bottom, the cuff, the hand with its fingers
  g += solid(M_ARML, PINK, sw) + clipTo(M_ARML, '<rect x="540" y="330" width="400" height="220" fill="url(#bkknit)" opacity=".5"/>' + ell(760, 520, 150, 22, 10, PINKD, ' opacity=".6" filter="url(#bksoft)"') + ell(880, 400, 14, 60, 0, PINKL, ' opacity=".6" filter="url(#bksoft)"')) +
    line([[880,470],[860,500],[820,510]], PINKD, 3) + line([[574,414],[576,446]], PINKD, 3);
  g += solid(M_HANDL, "url(#bkwskin)", sw) + [[[540,404],[470,398]], [[540,414],[470,412]], [[540,424],[476,426]]].map(function (L) { return line(L, "#b77b62", 1.8); }).join("") + ell(464, 396, 5, 3, 0, "#f3d6cc");
  return place(x, y, s, g);
}

return { nursingMum: nursingMum, DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, VIR: VIR, NERVE: NERVE }, f: f, CR: CR, line: line, solid: solid, shape: shape, place: place, G: G, circ: circ, ell: ell, rnd: rnd, alive: alive,
  virion: virion, babyHead: babyHead, vesicle: vesicle, grandma: grandma, lips: lips, clipTo: clipTo, hatchBand: hatchBand, vol: vol, headNerve: headNerve, faucet: faucet, wcell: wcell, antibody: antibody, wetFloor: wetFloor, paperFire: paperFire, babyBody: babyBody, babyLying: babyLying, nursingPillow: nursingPillow, liver: liver, brain: brain, calendar: calendar, babyIcon: babyIcon, babyFist: babyFist, mask: mask, thermo: thermo, spark: spark };
})();
