/* «إيه الحكاية؟» — «إدمان الإباحية»: the episode's drawing module, in the «اسكتش» hand locked after «البروتين»
   (videos/keratin-hair): solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline,
   hatching on the shade side, every shape from a real picture (refs/SOURCES.md):
   - the brain: outline and sulci traced by tools/brain_extract.py from a real midsagittal photo (sketch/brain-data.js),
     corpus callosum, fornix, thalamus, brainstem and cerebellum read off the same photo (tools/brain_parts.json), the
     reward pathway (VTA → nucleus accumbens → prefrontal cortex) placed where anatomy atlases put it;
   - the dopamine synapse after labelled neurotransmitter diagrams: bouton, vesicles, mitochondria, microtubules,
     transporters, the cleft, the receptors on the dendrite, receptors being pulled in when the cleft is flooded.
   draw2.js adds the hook bedroom, the face and the phone; draw3.js the objects. Exposed as window.PA. */
var PA = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="pah" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pahf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="pav" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pas" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="pain" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="pamet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="pametx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="papad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="pacu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="pairis" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="pascl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="paskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="pafade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="palidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="paglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="pasol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="pafadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="pasoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="pablur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "pac" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "pac" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pah)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'pav') + ')" stroke="none"/>' + (id === 'pain' ? '' : '<path d="' + d + '" fill="#000" filter="url(#pasol)"/>'); }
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


var DEFSP = '<defs>' +
  '<radialGradient id="paGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".95"/><stop offset=".45" stop-color="#f08a24" stop-opacity=".45"/><stop offset="1" stop-color="#f08a24" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="paDopa" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".45" stop-color="#f2a33a"/><stop offset="1" stop-color="#b8611c"/></radialGradient>' +
  '<radialGradient id="paVes" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f6e7d2"/><stop offset="1" stop-color="#e2c9a8"/></radialGradient>' +
  '<radialGradient id="paMito" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f0a48c"/><stop offset=".7" stop-color="#d0705a"/><stop offset="1" stop-color="#a24c3a"/></radialGradient>' +
  '<linearGradient id="paRec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa266"/><stop offset=".6" stop-color="#6c7442"/><stop offset="1" stop-color="#4a5030"/></linearGradient>' +
  '<linearGradient id="paDat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9ab8cf"/><stop offset=".5" stop-color="#5f86a3"/><stop offset="1" stop-color="#3f6280"/></linearGradient>' +
  '<filter id="paB2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>' +
  '<filter id="paB5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>' +
  '<filter id="paB10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>' +
  '</defs>';
DEFS = DEFS.replace('</defs>', '') + DEFSP.replace('<defs>', '');
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function polyl(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); }
function inPoly(pts, x, y) { var c = false; for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) { var a = pts[i], b = pts[j];
  if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function volP(pts, id) { var d = poly(pts); return '<path d="' + d + '" fill="url(#' + (id || 'pav') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#pasol)"/>'; }
function solidP(pts, fill, sw, id) { var d = poly(pts); return '<path d="' + d + '" fill="' + fill + '"/>' + volP(pts, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function rectS(x, y, w, h, fill, sw, id) { return solidP([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, sw, id); }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function alive(t, seed, amp, sp) { return amp * (Math.sin(t * (sp || 1) + seed) * .6 + Math.sin(t * (sp || 1) * 1.7 + seed * 2.3) * .4); }
function dopa(x, y, r, op) { return '<g' + (op != null && op < 1 ? ' opacity="' + f(op) + '"' : '') + '><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#paDopa)" stroke="' + INK + '" stroke-width="' + f(Math.max(.8, r * .22)) + '"/><circle cx="' + f(x - r * .3) + '" cy="' + f(y - r * .35) + '" r="' + f(r * .28) + '" fill="#fff" opacity=".8"/></g>'; }
function arrowHead(p, a, sz, col) { var c = col || INK; return '<path d="M' + f(p[0] + Math.cos(a) * sz) + ' ' + f(p[1] + Math.sin(a) * sz) + ' L' + f(p[0] + Math.cos(a + 2.5) * sz) + ' ' + f(p[1] + Math.sin(a + 2.5) * sz) + ' L' + f(p[0] + Math.cos(a - 2.5) * sz) + ' ' + f(p[1] + Math.sin(a - 2.5) * sz) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>'; }

// ════════ 1. THE BRAIN, MIDSAGITTAL CUT (traced, BRAIN_DATA in image pixels; centre 735,700) ════════
//  o.path: 0..1 the reward pathway drawn in · o.glow: the nucleus accumbens lit · o.flow: dopamine running along the path
//  o.flood: many dopamine specks round the reward centre · o.dull: grey veil (life feels flat) · o.lens: no outer shadow
var BCX = 735, BCY = 700;
function bT(x, y, s) { return function (p) { return [x + (p[0] - BCX) * s, y + (p[1] - BCY) * s]; }; }
function brainAt(x, y, s, key) { var D = BRAIN_DATA, T = bT(x, y, s);
  var K = { NAC: D.NAC, VTA: D.VTA, PFC: D.PFC, CC: [640, 440], TH: [730, 650], BS: [860, 1000], CB: [1080, 1060], CORTEX: [600, 230], FRONT: [120, 520] }; return T(K[key]); }
var PATH_A = [[705, 792], [655, 772], [590, 742], [520, 705], [462, 674]], PATH_B = [[705, 792], [640, 748], [560, 700], [470, 646], [385, 590], [300, 522], [215, 470]];
function brainSag(x, y, s, o) {
  o = o || {}; var D = BRAIN_DATA, T = bT(x, y, s), t = now(), out = "", i, j;
  var OUT = D.outer.map(T), sw = Math.max(1.6, 2.4 * Math.min(1, s * 2.4));
  var CTX = "#e2b2a5", CTXD = "#b57b6f", SUL = "#7b4a43", SULL = "#f7dcd2";
  if (!o.lens) out += '<path d="' + poly(OUT.map(function (p) { return [p[0] + 8, p[1] + 12]; })) + '" fill="#2a2016" opacity=".16" filter="url(#paB10)"/>';
  out += '<path d="' + poly(OUT) + '" fill="' + CTX + '"/>';
  // cortex: every sulcus traced from the photo, a light lip above-left (the gyrus rolls toward the light) and the dark groove
  var gy = "";
  D.sulci.forEach(function (sp, k) { var P = sp.map(T);
    gy += '<path d="' + poly(P.map(function (p) { return [p[0] - 2.2 * s * 2.4, p[1] - 2.2 * s * 2.4]; })) + '" fill="' + SULL + '" opacity=".55"/>'; });
  D.sulci.forEach(function (sp) { var P = sp.map(T); gy += '<path d="' + poly(P.map(function (p) { return [p[0] + 1.6 * s * 2.4, p[1] + 1.6 * s * 2.4]; })) + '" fill="' + CTXD + '" opacity=".55"/>'; });
  D.sulci.forEach(function (sp) { gy += '<path d="' + poly(sp.map(T)) + '" fill="' + SUL + '"/>'; });
  out += gy;
  out += '<path d="' + poly(OUT) + '" fill="url(#pav)"/><path d="' + poly(OUT) + '" fill="#000" filter="url(#pasol)"/>';
  // the cut parts
  var CB = D.CB.map(T), BS = D.BS.map(T), CC = D.CC.map(T), TH = D.TH.map(T), FX = D.FX.map(T);
  // cerebellum: grey-pink folia rings, white arbor vitae from the root by the fourth ventricle
  var cb = shape(CB, "#d7a69b", 0) + vol(CB, 'pas');
  var cc0 = T([1060, 1040]);
  for (i = 1; i <= 7; i++) { var k = 1 - i * .115; cb += '<path d="' + CR(D.CB.map(function (p, q) { var w = 1 + .035 * Math.sin(q * 2.7 + i * 1.3); return T([1060 + (p[0] - 1060) * k * w, 1040 + (p[1] - 1040) * k * w]); }), true) + '" fill="none" stroke="#97625a" stroke-width="' + f(1.1 + (7 - i) * .12) + '" opacity=".75"/>'; }
  var arb = "", root = T([958, 1040]);
  function branch(p, a, L, w, d, seed) { if (d > 4 || L < 8 * s * 2.4) return; var e = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L], m = [(p[0] + e[0]) / 2 + Math.cos(a + 1.57) * L * .08 * (rnd(seed) - .5), (p[1] + e[1]) / 2 + Math.sin(a + 1.57) * L * .08 * (rnd(seed) - .5)];
    arb += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' Q' + f(m[0]) + ' ' + f(m[1]) + ' ' + f(e[0]) + ' ' + f(e[1]) + '" stroke="#f7efe2" stroke-width="' + f(w) + '" stroke-linecap="round" fill="none"/>';
    var nb = d < 1 ? 7 : 2 + (rnd(seed * 3) > .5 ? 1 : 0);
    for (var q = 0; q < nb; q++) { var aa = d < 1 ? -1.9 + q * .62 + (rnd(seed + q) - .5) * .2 : a + (q - (nb - 1) / 2) * .55 + (rnd(seed * 7 + q) - .5) * .3; branch(e, aa, L * (d < 1 ? 1.05 : .62), w * .62, d + 1, seed * 3 + q + 1); } }
  branch(root, -.1, 70 * s * 2.4 * .42, 9 * s * 2.4 * .42 + 1.5, 0, 5);
  cb += arb;
  out += clipTo(D.CB.map(T), cb) + '<path d="' + CR(CB, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(sw * .8) + '"/>';
  // brainstem: midbrain, pons, medulla in cream, long fibres, the colliculi bumps, the aqueduct
  var bs = shape(BS, "#efe2cc", 0) + vol(BS, 'pav');
  for (i = 0; i < 16; i++) { var u = i / 15; bs += line([T([668 + u * 210, 760]), T([665 + u * 215, 900]), T([680 + u * 200 + (u - .5) * 30, 1080]), T([760 + u * 140, 1250]), T([818 + u * 100, 1400])], "#d4c0a0", 1, ' opacity=".7"'); }
  bs += '<path d="' + CR([T([660, 1000]), T([700, 960]), T([790, 950]), T([880, 990]), T([890, 1120]), T([800, 1160]), T([700, 1130]), T([658, 1080])], true) + '" fill="#fff" opacity=".18"/>';
  bs += line([T([860, 770]), T([868, 840]), T([880, 900])], "#9b7f86", 3.2) + line([T([860, 770]), T([868, 840]), T([880, 900])], "#d9cbd6", 1.4);
  out += clipTo(D.BS.map(T), bs) + '<path d="' + CR(BS, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(sw * .8) + '"/>';
  // the colliculi (back of the midbrain) and the pituitary, chiasm, mammillary body under the hypothalamus
  out += solid([T([872, 760]), T([905, 752]), T([925, 780]), T([905, 806]), T([880, 800])], "#e9d6bd", sw * .6) + solid([T([880, 806]), T([912, 812]), T([925, 842]), T([900, 856]), T([884, 846])], "#e9d6bd", sw * .6);
  out += solid([T([470, 815]), T([520, 806]), T([540, 828]), T([505, 846]), T([468, 838])], "#efe2cc", sw * .6) + line([T([522, 846]), T([530, 880])], INK, sw * .9) + solid([T([505, 880]), T([548, 874]), T([562, 905]), T([535, 930]), T([502, 918])], "#e8bca9", sw * .6) + solid([T([600, 790]), T([628, 786]), T([636, 808]), T([612, 818])], "#ead2bc", sw * .6);
  // septum (translucent grey-violet), fornix, corpus callosum with its fibres, thalamus
  var sep = D.CC.slice(12, 22).map(T).concat(FX.slice().reverse().slice(0, 5));
  out += '<path d="' + CR(sep, true) + '" fill="#cfc2d2" opacity=".85"/>' + vol(sep, 'pas');
  out += solid(TH, "#d4a091", sw * .8) + '<ellipse cx="' + f(T([700, 640])[0]) + '" cy="' + f(T([700, 640])[1]) + '" rx="' + f(38 * s * 2.4 * .42) + '" ry="' + f(22 * s * 2.4 * .42) + '" fill="#fff" opacity=".25" filter="url(#paB2)"/>';
  out += line(FX, INK, sw * 3.6) + line(FX, "#f1e6d2", sw * 2.4);
  var ccf = shape(CC, "#f3e8d6", 0) + vol(CC, 'pav');
  for (i = 0; i < 9; i++) { var kk = .3 + i * .05; ccf += line(D.CC.slice(0, 11).map(function (p, q) { var q2 = D.CC[24 - Math.min(q, 13)] || D.CC[13]; return T([lerp(p[0], q2[0], kk), lerp(p[1], q2[1], kk)]); }), "#dccbb0", .9, ' opacity=".8"'); }
  for (i = 0; i < 40; i++) { var pa = along(D.CC.slice(0, 12), i / 40); var pp = T(pa); ccf += '<path d="M' + f(pp[0]) + ' ' + f(pp[1] + 2) + ' l' + f(1.5) + ' ' + f(6 * s * 2.4 * .42 + 3) + '" stroke="#d3bf9f" stroke-width=".8"/>'; }
  out += clipTo(CC, ccf) + '<path d="' + CR(CC, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(sw * .8) + '"/>';
  // the whole outline on top
  out += '<path d="' + CR(OUT, true, .5) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(sw) + '" stroke-linejoin="round"/>';
  if (o.dull) out += '<path d="' + poly(OUT) + '" fill="#9b9590" opacity="' + f(.55 * o.dull) + '" style="mix-blend-mode:saturation"/><path d="' + poly(OUT) + '" fill="#e8e2d8" opacity="' + f(.35 * o.dull) + '"/>';
  // the reward pathway: VTA (the dopamine factory) → nucleus accumbens (reward centre) → prefrontal cortex
  var pv = o.path || 0;
  if (pv > 0) {
    var PA_ = sample(PATH_A.map(T), 8), PB = sample(PATH_B.map(T), 8);
    function draw(P, k) { var n = Math.max(2, Math.round(P.length * k)), Q = P.slice(0, n); return '<path d="' + polyl(Q) + '" stroke="#f08a24" stroke-width="' + f(sw * 4.2) + '" fill="none" stroke-linecap="round" opacity=".35" filter="url(#paB5)"/>' +
      '<path d="' + polyl(Q) + '" stroke="' + INK + '" stroke-width="' + f(sw * 2.2) + '" fill="none" stroke-linecap="round"/><path d="' + polyl(Q) + '" stroke="#f2a33a" stroke-width="' + f(sw * 1.2) + '" fill="none" stroke-linecap="round"/>' +
      (k > .97 ? arrowHead(P[P.length - 1], Math.atan2(P[P.length - 1][1] - P[P.length - 3][1], P[P.length - 1][0] - P[P.length - 3][0]), sw * 4.5, "#f2a33a") : ""); }
    out += draw(PB, clamp(pv * 1.3 - .3)) + draw(PA_, clamp(pv * 1.3));
    var v = T(D.VTA); out += '<circle cx="' + f(v[0]) + '" cy="' + f(v[1]) + '" r="' + f(sw * 3.4) + '" fill="#f2a33a" stroke="' + INK + '" stroke-width="' + f(sw * .8) + '"/>';
  }
  var gl = o.glow || 0, nc = T(D.NAC);
  if (gl > 0) { var pul = 1 + .12 * Math.sin(t * 5); out += '<circle cx="' + f(nc[0]) + '" cy="' + f(nc[1]) + '" r="' + f(70 * s * 2.4 * .42 * pul * (.6 + .4 * gl) + 10) + '" fill="url(#paGlow)" opacity="' + f(gl) + '"/>'; }
  if (pv > 0 || gl > 0) out += solid([[nc[0] - 13 * s * 2.4 * .42 - 4, nc[1] - 2], [nc[0] - 2, nc[1] - 10 * s * 2.4 * .42 - 3], [nc[0] + 14 * s * 2.4 * .42 + 4, nc[1] - 1], [nc[0] + 3, nc[1] + 9 * s * 2.4 * .42 + 3]], gl > .3 ? "#f7b24a" : "#e9a07c", sw * .7);
  var fl = o.flow || 0;
  if (fl > 0) { var PA2 = sample(PATH_A.map(T), 8), PB2 = sample(PATH_B.map(T), 8), nn = Math.round(10 * fl);
    for (i = 0; i < nn; i++) { var u1 = (t * .45 + i / nn) % 1, q1 = along(PA2, u1); out += dopa(q1[0], q1[1], sw * 2.2, Math.min(1, u1 * 8)); }
    for (i = 0; i < Math.round(nn * .6); i++) { var u2 = (t * .32 + i / (nn * .6)) % 1, q2 = along(PB2, u2); out += dopa(q2[0], q2[1], sw * 1.9, Math.min(1, u2 * 8)); } }
  var fd = o.flood || 0;
  if (fd > 0) { for (i = 0; i < Math.round(36 * fd); i++) { var aa = rnd(i * 3.3) * 6.283 + t * .3 * (rnd(i) - .5), rr = (14 + rnd(i * 5.1) * 70) * s * 2.4 * .42 + 6; out += dopa(nc[0] + Math.cos(aa) * rr * 1.3, nc[1] + Math.sin(aa) * rr + alive(t, i, 2, 2), sw * (1.4 + rnd(i * 7) * .9), 1); } }
  return out;
}

// ════════ 2. THE DOPAMINE SYNAPSE (after labelled neurotransmitter diagrams), local units, ±300 ════════
//  bouton above (axon from the top), vesicles full of dopamine, mitochondria, microtubules, transporters; the cleft;
//  the dendrite below with its receptors. o.rec receptors (default 9) · o.flood 0..1 dopamine in the cleft · o.lost: receptors
//  being pulled inside (drawn as empty slots + internalised vesicles) · o.release 0..1 a vesicle fusing
var KNOB = [[-46, -330], [-42, -250], [-62, -200], [-120, -158], [-196, -112], [-246, -52], [-258, 4], [-236, 38], [-150, 52], [-40, 56], [70, 54], [170, 46], [236, 26], [254, -24], [236, -86], [180, -142], [104, -186], [56, -228], [46, -290], [48, -330]];
var DEND = [[-330, 70], [-300, 84], [-200, 98], [-80, 104], [60, 104], [190, 96], [290, 80], [330, 66], [340, 330], [-340, 330]];
function synapse(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, nrec = o.rec == null ? 9 : o.rec, fl = o.flood || 0, lost = o.lost || 0;
  var KN = KNOB, DN = DEND;
  // dendrite (post-synaptic), sand coloured, with its own cytoskeleton lines
  var dn = shape(DN, "#e7d2a6", 0) + vol(DN, 'pav');
  for (i = 0; i < 7; i++) dn += line([[-330, 150 + i * 26], [-120, 146 + i * 27], [120, 150 + i * 25], [330, 146 + i * 26]], "#cdb47f", 1.1, ' opacity=".7"');
  dn += hatchBand([[-330, 300], [0, 310], [330, 300]], 26, .5);
  out += clipTo(DN, dn) + '<path d="' + CR(DN.slice(0, 8), false) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + line(DN.slice(0, 8).map(function (p) { return [p[0], p[1] + 9]; }), "#b59a63", 1.6);
  // the bouton (pre-synaptic)
  var kn = shape(KN, "#f1cbb6", 0) + vol(KN, 'pav');
  for (i = 0; i < 5; i++) kn += line([[-30 + i * 15, -340], [-28 + i * 14, -230], [-60 + i * 30, -150], [-110 + i * 55, -70]], "#d9a58e", 1.4, ' opacity=".8"');        // microtubules
  [[-150, -60, -20], [140, -90, 25], [30, -190, 80]].forEach(function (m, k) {                                                                                    // mitochondria with cristae
    var mm = [[-52, 0], [-40, -20], [0, -26], [40, -20], [52, 0], [40, 20], [0, 26], [-40, 20]];
    var inner = solid(mm, "url(#paMito)", 1.8, 'pas'); var cr = ""; for (var q = -3; q <= 3; q++) cr += '<path d="M' + (q * 12) + ' -16 q6 8 0 16 q-6 8 0 16" stroke="#8a3a2a" stroke-width="1.4" fill="none" transform="translate(0 -8) scale(1 .62)"/>';
    kn += G('translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ')', inner + cr + '<path d="M-44 -6 Q0 -20 44 -6" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>'); });
  var VES = [[-80, -120], [-10, -140], [60, -110], [-130, -20], [-60, -50], [10, -70], [90, -40], [150, -10], [-20, -5], [55, 15]];
  VES.forEach(function (v, k) { var vx = v[0] + alive(t, k, 3, 1.3), vy = v[1] + alive(t, k + 4, 2.4, 1.1);
    kn += '<circle cx="' + f(vx) + '" cy="' + f(vy) + '" r="24" fill="url(#paVes)" stroke="' + INK + '" stroke-width="1.8"/><circle cx="' + f(vx) + '" cy="' + f(vy) + '" r="19.5" fill="none" stroke="#c9a98a" stroke-width="1"/>';
    for (var q = 0; q < 6; q++) { var a = q / 6 * 6.283 + k, r = q % 3 === 0 ? 0 : 10; kn += dopa(vx + Math.cos(a) * r, vy + Math.sin(a) * r, 4.2, 1); } });
  // a vesicle fusing with the membrane (omega shape) and opening into the cleft
  var rel = o.release == null ? .6 : o.release, rx0 = -100;
  kn += '<path d="M' + (rx0 - 26) + ' 54 C' + (rx0 - 30) + ' ' + f(20 - rel * 8) + ' ' + (rx0 + 30) + ' ' + f(20 - rel * 8) + ' ' + (rx0 + 26) + ' 54" fill="url(#paVes)" stroke="' + INK + '" stroke-width="1.8"/>';
  out += clipTo(KN, kn);
  // transporters (DAT) on the bouton's membrane: barrels that pump dopamine back
  [[-200, 44, -8], [200, 40, 10], [-245, -10, -60]].forEach(function (d) { out += G('translate(' + d[0] + ' ' + d[1] + ') rotate(' + d[2] + ')', '<rect x="-11" y="-16" width="22" height="30" rx="7" fill="url(#paDat)" stroke="' + INK + '" stroke-width="1.6"/><path d="M0 -14 V12" stroke="#2f4f68" stroke-width="2"/>'); });
  out += '<path d="' + CR(KN, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' + line(KN.slice(5, 14).map(function (p) { return [p[0] * .965, p[1] - 8]; }), "#c98d74", 1.6, ' opacity=".8"');
  // receptors across the dendrite membrane: a stalk in the membrane, two lobes making a cup for dopamine
  var slots = [-250, -190, -128, -64, 0, 64, 128, 190, 250], keep = [];
  for (i = 0; i < slots.length; i++) keep.push(i < nrec ? 1 : 0);
  if (nrec < slots.length) { keep = slots.map(function (sx, k) { return [1, 0, 1, 0, 1, 1, 0, 1, 0][k] && nrec >= 5 ? 1 : (k % 3 === 1 ? 1 : 0); }); var c = keep.reduce(function (a, b) { return a + b; }, 0);
    for (i = 0; i < slots.length && c > nrec; i++) if (keep[i]) { keep[i] = 0; c--; } for (i = 0; i < slots.length && c < nrec; i++) if (!keep[i]) { keep[i] = 1; c++; } }
  slots.forEach(function (sx, k) { var sy = 100 - Math.pow(sx / 330, 2) * 26;
    if (!keep[k]) { out += '<path d="M' + (sx - 15) + ' ' + f(sy - 4) + ' q15 10 30 0" stroke="' + OLIVE + '" stroke-width="1.6" stroke-dasharray="3 3" fill="none" opacity=".8"/>'; return; }
    var bound = fl > 0 ? rnd(k * 3 + 1) < .5 + fl * .5 : rnd(k * 3 + 1) < .45;
    out += G('translate(' + sx + ' ' + f(sy) + ')', '<rect x="-7" y="-2" width="14" height="26" rx="4" fill="url(#paRec)" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M-17 2 C-20 -14 -16 -28 -6 -30 L-4 -14 L4 -14 L6 -30 C16 -28 20 -14 17 2 Z" fill="url(#paRec)" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M-12 -4 C-14 -14 -12 -22 -8 -24" stroke="#c7cf94" stroke-width="1.6" fill="none"/>' + (bound ? dopa(0, -18, 5.2, 1) + '<circle cx="0" cy="-18" r="12" fill="url(#paGlow)" opacity=".55"/>' : '')); });
  // internalised receptors: small vesicles carrying a receptor down into the dendrite, with a little arrow
  for (i = 0; i < lost; i++) { var lx = [-150, 40, 200, -40][i % 4], ly = 168 + (i % 2) * 42 + alive(t, i, 3, 1.5);
    out += '<circle cx="' + lx + '" cy="' + f(ly) + '" r="24" fill="#f3e6c6" stroke="' + INK + '" stroke-width="1.6"/>' + G('translate(' + lx + ' ' + f(ly + 8) + ') scale(.62)', '<path d="M-17 2 C-20 -14 -16 -28 -6 -30 L-4 -14 L4 -14 L6 -30 C16 -28 20 -14 17 2 Z" fill="url(#paRec)" stroke="' + INK + '" stroke-width="2"/>') +
      line([[lx + 30, ly - 36], [lx + 34, ly - 10]], ORANGE, 2.4) + arrowHead([lx + 34, ly - 6], 1.45, 8, ORANGE); }
  // dopamine in the cleft: a few drifting across, or a flood
  var nd = 6 + Math.round(fl * 46);
  for (i = 0; i < nd; i++) { var u = (rnd(i * 1.7) + t * (.05 + rnd(i) * .06)) % 1, dx = -230 + rnd(i * 4.1) * 460 + alive(t, i, 6, 1.4), dy = 58 + u * 32 + alive(t, i + 9, 3, 2);
    if (i < 6) { dx = rx0 + (rnd(i) - .5) * 60 * (.3 + rel); dy = 52 + u * 30 * rel; }
    out += dopa(dx, dy, 4.8, 1); }
  return place(x, y, s, out);
}

return { DEFS: DEFS, brainSag: brainSag, brainAt: brainAt, synapse: synapse, dopa: dopa, arrowHead: arrowHead,
  solid: solid, solidP: solidP, volP: volP, rectS: rectS, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, clipD: clipD, hatchBand: hatchBand, poly: poly, polyl: polyl,
  f: f, rnd: rnd, lerp: lerp, clamp: clamp, ease: ease, alive: alive, now: now, along: along, sample: sample, inPoly: inPoly,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER } };
})();
