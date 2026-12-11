/* «الضوافر الصناعي» — the episode's own drawings in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, real shapes traced from reference pictures
   (refs/SOURCES.md): the fingertip in lengthways section (skin, dermis, fat, distal phalanx, nail bed, matrix, fold, plate
   in layers), the fingertip from above, a woman's hand from the back (hand.json outline), the buffer block, the acetone
   soak, tweezers, and the analogies (a ream of paper, a sticker off a painted wall). Module NL; each drawing is placed
   with (x, y, s) and reads window.__t for its small movements. */
var NL = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="nlh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="nlhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="nlv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="nls" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="nlin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="nlmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="nlmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="nlpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="nlcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="nliris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="nlscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="nlskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="nlfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="nllidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="nlglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="nlsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="nlfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="nlsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="nlblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "nlc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "nlc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#nlh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'nlv') + ')" stroke="none"/>' + (id === 'nlin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#nlsol)"/>'); }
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
function alive(t, seed, amp, speed) { return (amp || 1) * (Math.sin(t * (speed || 1) + seed) * .7 + Math.sin(t * (speed || 1) * 2.3 + seed * 1.7) * .3); }

// ── episode palette ──
var ACR = "#c3203a", ACRD = "#8a1024", ACRL = "#f0607a", PLATE = "#f6d3cc", PLATED = "#e0a9a2", PLATEL = "#fff1ed",
    BED = "#ec9f9f", BEDD = "#d0767a", MATRIX = "#e0566a", BONE = "#f3dcbc", BONED = "#d9b98d", BONEP = "#e2bf92",
    FAT = "#f2c45e", FATD = "#d9a43c", DERM = "#dc8e8c", CART = "#6fa6c9", GERM = "#5f9a3a", GERMD = "#3d6a22",
    FUNG = "#8a64b0", WATERC = "#5d97c4", GREEN = "#4f8a3a", ACET = "#bfe3ea";
var DEFS2 = '<defs>' +
  '<linearGradient id="nlacr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f26a82"/><stop offset=".35" stop-color="#d22a45"/><stop offset=".8" stop-color="#a5132c"/><stop offset="1" stop-color="#7c0c20"/></linearGradient>' +
  '<linearGradient id="nlacrx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c1429"/><stop offset=".35" stop-color="#e0405a"/><stop offset=".55" stop-color="#c41f3a"/><stop offset="1" stop-color="#7a0b1f"/></linearGradient>' +
  '<linearGradient id="nlplate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4f0"/><stop offset=".5" stop-color="#f6d3cc"/><stop offset="1" stop-color="#e6b1aa"/></linearGradient>' +
  '<linearGradient id="nlbed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1a7a8"/><stop offset="1" stop-color="#d27a7f"/></linearGradient>' +
  '<radialGradient id="nlmat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6f86" stop-opacity=".95"/><stop offset=".6" stop-color="#e0566a" stop-opacity=".55"/><stop offset="1" stop-color="#e0566a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="nlfadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eee5d0" stop-opacity="1"/><stop offset="1" stop-color="#eee5d0" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="nlfadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eee5d0" stop-opacity="0"/><stop offset="1" stop-color="#eee5d0" stop-opacity="1"/></linearGradient>' +
  '<linearGradient id="nlskinV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a283"/><stop offset=".25" stop-color="#f3cdb3"/><stop offset=".55" stop-color="#f7dac6"/><stop offset=".85" stop-color="#e5b394"/><stop offset="1" stop-color="#c98f70"/></linearGradient>' +
  '<linearGradient id="nlnailV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e5aaa3"/><stop offset=".3" stop-color="#f8d9d2"/><stop offset=".6" stop-color="#fbe4de"/><stop offset="1" stop-color="#dca19a"/></linearGradient>' +
  '<linearGradient id="nlacet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f1f5" stop-opacity=".85"/><stop offset="1" stop-color="#8fc6d2" stop-opacity=".9"/></linearGradient>' +
  '<linearGradient id="nlglassB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9dde6" stop-opacity=".55"/><stop offset=".25" stop-color="#ffffff" stop-opacity=".7"/><stop offset=".5" stop-color="#cfe9ef" stop-opacity=".35"/><stop offset="1" stop-color="#8bbac6" stop-opacity=".6"/></linearGradient>' +
  '<linearGradient id="nlwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6dccb"/><stop offset="1" stop-color="#cdbfa6"/></linearGradient>' +
  '<radialGradient id="nlgreen" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3d7a2a" stop-opacity=".95"/><stop offset=".6" stop-color="#5f9a3a" stop-opacity=".7"/><stop offset="1" stop-color="#7fb04f" stop-opacity="0"/></radialGradient>' +
  '<filter id="nlblur2"><feGaussianBlur stdDeviation="2"/></filter><filter id="nlblur6"><feGaussianBlur stdDeviation="6"/></filter>' +
  '</defs>';
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function lerpP(A, B, k) { return A.map(function (p, i) { return [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]; }); }
function rectPts(x0, y0, x1, y1, c) { c = c || 4; return [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]]; }
function rev(a) { return a.slice().reverse(); }
// y on a polyline for a given x (polyline sorted by x)
function yAt(P, x) { for (var i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) { var k = (x - P[i][0]) / (P[i + 1][0] - P[i][0]); return lerp(P[i][1], P[i + 1][1], k); } return x < P[0][0] ? P[0][1] : P[P.length - 1][1]; }
function resample(P, x0, x1, n) { var o = []; for (var i = 0; i <= n; i++) { var x = lerp(x0, x1, i / n); o.push([x, yAt(P, x)]); } return o; }
function arrowHead(x, y, a, s, col) { return '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x - Math.cos(a - .45) * s) + ' ' + f(y - Math.sin(a - .45) * s) + ' L' + f(x - Math.cos(a + .45) * s) + ' ' + f(y - Math.sin(a + .45) * s) + ' Z" fill="' + col + '"/>'; }
function arrow(pts, col, w) { var n = pts.length, a = Math.atan2(pts[n - 1][1] - pts[n - 2][1], pts[n - 1][0] - pts[n - 2][0]); return line(pts, col, w || 4) + arrowHead(pts[n - 1][0] + Math.cos(a) * 6, pts[n - 1][1] + Math.sin(a) * 6, a, (w || 4) * 4, col); }

// ════════ 1. THE FINGERTIP CUT LENGTHWAYS (traced from a sagittal section of the distal phalanx: skin, dermis, fat lobules,
//  the distal phalanx with its tuft and the joint, nail bed, matrix under the proximal fold, eponychium, nail plate in
//  layers, hyponychium). Local units: origin where the plate leaves the fold, finger pointing right, ~700 wide.
//  o.layers (6), o.filed 0..1 (top worn rough), o.thin 0..1 (layers lost), o.acr 0..1 (acrylic on top), o.lift 0..1,
//  o.water, o.germs, o.fungi, o.peel 0..1 (forced removal tearing the top layers off), o.grow (growth arrows + matrix glow),
//  o.blood (capillaries under the bed), o.dust, o.crack, o.labels (false) ══
var F_TOP = [[-430, -112], [-330, -102], [-240, -92], [-165, -80], [-95, -62], [-45, -46], [-12, -33], [8, -26]];
var F_FRONT = [[262, 16], [281, 40], [291, 88], [282, 138], [252, 180], [196, 213], [106, 237], [-14, 246], [-165, 234], [-255, 224], [-330, 222], [-430, 220]];
var P_BOT0 = [[-118, 30], [-60, 28], [0, 22], [100, 12], [200, 8], [262, 14], [300, 12], [312, 8]];
var P_TOP0 = [[-118, -4], [-60, -12], [0, -21], [100, -36], [200, -40], [262, -32], [300, -18], [314, -2]];
function fingerCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, j, k;
  var nL = o.layers || 6, thin = o.thin || 0, filed = o.filed || 0, acr = o.acr || 0, lift = o.lift || 0, peel = o.peel || 0;
  var br = alive(t, 3, 1.2, 1.1);
  // the plate: top surface lowered by thinning (top layers gone)
  var X = resample(P_TOP0, -118, 312, 43).map(function (p) { return p[0]; });
  var bot = X.map(function (x) { return [x, yAt(P_BOT0, x)]; }), top0 = X.map(function (x) { return [x, yAt(P_TOP0, x)]; });
  var keep = 1 - thin * .55; // fraction of thickness that stays
  var top = X.map(function (x, i) { var b = bot[i][1], tp = top0[i][1], th = b - tp, exposed = x > 4 ? 1 : 0; return [x, exposed ? b - th * keep : tp]; });
  // finger body
  var BODY = F_TOP.concat(top.filter(function (p) { return p[0] > 10 && p[0] < 262; })).concat(F_FRONT);
  out += '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  out += shape(BODY, "#f1c4a8", 0);
  out += clipTo(BODY,
    // dermis band under the skin line (pink), then the fat lobules (yellow) in the pulp and above the bone
    '<path d="' + CR(F_FRONT.slice(1), false) + '" stroke="' + DERM + '" stroke-width="34" fill="none"/>' +
    '<path d="' + CR(F_TOP, false) + '" stroke="' + DERM + '" stroke-width="30" fill="none"/>' +
    '<path d="' + CR(F_FRONT.slice(1), false) + '" stroke="#f6d9c6" stroke-width="10" fill="none" opacity=".8"/>' +
    (function () { var s2 = ""; for (var q = 0; q < 70; q++) { var u = rnd(q * 3.3), v = rnd(q * 7.1), fx = -420 + u * 690, fy = lerp(150, 214, v) - (fx > 150 ? (fx - 150) * .45 * v : 0); if (fx > 250) continue;
      s2 += ell(fx, fy, 15 + rnd(q) * 8, 11 + rnd(q + 1) * 5, FAT, 1, ' stroke-opacity=".55" transform="rotate(' + f(rnd(q + 2) * 40 - 20) + ' ' + f(fx) + ' ' + f(fy) + ')"'); }
      for (q = 0; q < 26; q++) { var u2 = rnd(q * 5.5 + 9), fx2 = -420 + u2 * 380, fy2 = lerp(-70, -42, rnd(q * 2.2)) + (fx2 + 420) * .055; s2 += ell(fx2, fy2, 13 + rnd(q) * 6, 9, FAT, 1, ' stroke-opacity=".5"'); }
      return s2; })() +
    '<rect x="-440" y="-130" width="900" height="400" fill="url(#nlv)" opacity=".5"/>');
  // the bone: distal phalanx with its tuft, joint, cartilage cap, and the next bone fading off left
  var BONE1 = [[-232, 46], [-150, 44], [-40, 44], [60, 42], [170, 50], [228, 66], [246, 96], [232, 126], [180, 134], [60, 140], [-90, 142], [-200, 136], [-236, 118], [-246, 82]];
  out += solid(BONE1, BONE, 2, 'nls');
  out += clipTo(BONE1, (function () { var s3 = ""; for (var q = 0; q < 70; q++) { var bx = -225 + rnd(q * 4.1) * 460, by = 56 + rnd(q * 2.9) * 78; if (bx > 220) continue; s3 += ell(bx, by, 4 + rnd(q) * 6, 3 + rnd(q + 3) * 4, BONEP, 0, ' opacity=".8"'); } return s3; })() +
    '<path d="' + CR(BONE1, true) + '" stroke="#e9cfa8" stroke-width="16" fill="none"/>');
  var JOINT = [[-262, 40], [-246, 52], [-252, 90], [-246, 128], [-262, 140], [-274, 90]];
  out += solid(JOINT, CART, 1.6, 'nls');
  out += solid([[-430, 40], [-300, 34], [-276, 50], [-282, 92], [-276, 132], [-300, 146], [-430, 150]], BONE, 2, 'nls');
  // the nail bed: a pink band between the plate and the bone, with fine ridges; capillaries if o.blood
  var BEDP = bot.filter(function (p) { return p[0] >= -118 && p[0] <= 262; }).concat([[250, 30], [228, 58], [170, 44], [60, 38], [-40, 40], [-118, 44]]);
  out += solid(BEDP, BED, 1.4, 'nls');
  for (i = 0; i < 16; i++) { var bx2 = -60 + i * 19; out += line([[bx2, yAt(P_BOT0, bx2) + 3], [bx2 + 4, yAt(P_BOT0, bx2) + 14]], BEDD, 1.2, ' opacity=".6"'); }
  if (o.blood) { var bp = [[-110, 38], [-40, 34], [40, 30], [120, 24], [200, 22], [246, 30]]; out += line(bp, "#c0283a", 4.2) + line(bp.map(function (p) { return [p[0], p[1] + 6]; }), "#3d5a9a", 3.2);
    for (i = 0; i < 14; i++) { var cx = -100 + i * 24, cy = yAt(bp, cx); out += line([[cx, cy], [cx + 6, cy - 9], [cx + 12, cy]], "#c0283a", 1.6) + '<circle cx="' + f(cx + 4 + (t * 40 + i * 9) % 18) + '" cy="' + f(cy - 2) + '" r="2.4" fill="#e03a4c"/>'; } }
  // the matrix (where the nail is made) under the fold
  out += ell(-80, 30, 52 + (o.grow ? alive(t, 5, 6, 3) : 0), 18, "url(#nlmat)", 0) + shape([[-128, 30], [-100, 22], [-50, 22], [-10, 28], [-40, 40], [-100, 42]], MATRIX, 1.4, ' opacity=".85"');
  if (o.grow) for (i = 0; i < 7; i++) { var gx = -116 + i * 14, gy = 30 + Math.sin(i) * 3; out += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(4 + 1.5 * Math.sin(t * 4 + i)) + '" fill="#ff98a6" stroke="' + INK + '" stroke-width=".8"/>'; }
  // ── the nail plate in layers
  var PL = top.concat(rev(bot));
  out += shape(PL, "url(#nlplate)", 0) + '<path d="' + CR(PL, true) + '" fill="#000" filter="url(#nlsol)"/>';
  var nKeep = Math.max(1, Math.round(nL * keep));
  for (j = 1; j < nKeep; j++) { var kk = j / nKeep; out += line(X.map(function (x, i) { return [x, lerp(top[i][1], bot[i][1], kk) + Math.sin(x * .07 + j) * .6]; }), PLATED, 1.6) + line(X.map(function (x, i) { return [x, lerp(top[i][1], bot[i][1], kk) + 2.2]; }), "#fff", 1, ' opacity=".55"'); }
  // rough, scratched top after filing
  if (filed > 0 || thin > 0) { var rough = []; for (i = 0; i < 70; i++) { var rx = 8 + i * 3.6; if (rx > 300) break; rough.push([rx, yAt(top, rx) + (rnd(i * 3.7) - .2) * 5 * Math.max(filed, thin)]); }
    out += '<path d="M' + rough.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" fill="none" stroke="' + PLATED + '" stroke-width="2.4"/>';
    for (i = 0; i < 26; i++) { var sx = 14 + rnd(i * 2.3) * 280; out += line([[sx, yAt(top, sx) + 1], [sx + 10, yAt(top, sx + 10) + 4]], "#b98580", 1, ' opacity=".7"'); } }
  out += '<path d="' + CR(PL, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  out += line(X.filter(function (x) { return x > 20 && x < 280; }).map(function (x) { return [x, yAt(top, x) + 3]; }), "#fff", 2.4, ' opacity=".75"');
  if (o.crack) out += line([[230, yAt(top, 230)], [236, yAt(top, 236) + 6], [232, yAt(top, 232) + 11], [240, yAt(bot, 240)]], INK, 2.4) + '<circle cx="236" cy="' + f(yAt(top, 236) - 18) + '" r="0" />';
  // the proximal fold (eponychium) laid over the root, drawn after the plate
  var FOLD = [[-160, -76], [-95, -62], [-45, -46], [-12, -33], [8, -26], [12, -20], [-6, -16], [-60, -11], [-118, -4], [-150, 2]];
  out += shape(FOLD, "#f1c4a8", 0) + clipTo(FOLD, '<path d="' + CR(F_TOP, false) + '" stroke="' + DERM + '" stroke-width="22" fill="none"/>' + '<rect x="-170" y="-80" width="200" height="100" fill="url(#nls)"/>');
  out += line([[-10, -16], [-60, -11], [-118, -4]], INK, 1.4, ' opacity=".5"');
  // the outline of the whole finger
  out += line(F_TOP.concat([[12, -20], [2, -16]]), INK, 2.6) + line(F_FRONT, INK, 2.6);
  // ── acrylic: a hard layer bonded on top, an almond tip past the free edge
  if (acr > 0) {
    var aTh = 26 * acr, ATOP = [], ABOT = [];
    var px0 = 14;
    for (i = 0; i <= 30; i++) { var ax = lerp(px0, 300, i / 30), ab = yAt(top, ax); ABOT.push([ax, ab]); ATOP.push([ax, ab - aTh * (i < 3 ? i / 3 : 1)]); }
    // the extension past the free edge, tapering to a tip
    var EXT = [[300, yAt(top, 300) - aTh], [350, -18 - aTh * .6], [410, -6], [440, 6], [404, 12], [350, 12], [312, 8]];
    var AC = ATOP.concat(EXT.slice(1, 4)).concat([[404, 12], [350, 14], [312, 10]]).concat(rev(ABOT));
    // lifting: rotate the distal part up about a hinge
    var hinge = lerp(260, 30, lift), ang = -lift * 13;
    var gapSvg = "";
    if (lift > 0) {
      var hy = yAt(top, hinge);
      var R = function (p) { if (p[0] <= hinge) return p; var dx = p[0] - hinge, dy = p[1] - hy, c = Math.cos(ang * Math.PI / 180), sn = Math.sin(ang * Math.PI / 180); return [hinge + dx * c - dy * sn, hy + dx * sn + dy * c]; };
      AC = AC.map(R); var underA = rev(ABOT).map(R).filter(function (p) { return p[0] >= hinge - 1; });
      var GAP = top.filter(function (p) { return p[0] >= hinge && p[0] <= 312; }).concat(rev(underA));
      gapSvg = shape(GAP, "#fbf3ea", 1.2, ' opacity=".95"') + clipTo(GAP, '<rect x="' + f(hinge) + '" y="-140" width="400" height="200" fill="url(#nlin)"/>');
      // water drops, bacteria rods and fungal threads in the gap
      if (o.water) for (i = 0; i < 9; i++) { var wx = lerp(hinge + 20, 300, rnd(i * 3.1)), wy = yAt(top, wx) - 5 - rnd(i * 5.3) * (wx - hinge) * .12; out += ''; gapSvg += '<g transform="translate(' + f(wx) + ' ' + f(wy) + ')">' + drop2(0, 0, 4.6 + rnd(i) * 3) + '</g>'; }
      if (o.germs) for (i = 0; i < 20; i++) { var gx2 = lerp(hinge + 18, 300, rnd(i * 2.7 + 1)), gy2 = yAt(top, gx2) - 4 - rnd(i * 4.4) * (gx2 - hinge) * .11, ga = rnd(i * 9) * 3;
        gapSvg += '<g transform="translate(' + f(gx2) + ' ' + f(gy2) + ') rotate(' + f(ga * 57 + Math.sin(t * 2 + i) * 15) + ')"><rect x="-6" y="-2.6" width="12" height="5.2" rx="2.6" fill="' + GERM + '" stroke="' + GERMD + '" stroke-width="1"/><path d="M6 0 q4 -3 7 0" stroke="' + GERMD + '" stroke-width=".8" fill="none"/></g>'; }
      if (o.fungi) for (i = 0; i < 4; i++) { var fx3 = lerp(hinge + 40, 280, rnd(i * 6.1 + 2)), fy3 = yAt(top, fx3) - 3; var hyph = [[fx3, fy3]]; for (j = 1; j < 6; j++) hyph.push([fx3 + j * 7, fy3 - j * 2.2 * (1 + rnd(i + j)) + Math.sin(j + t) * 1.5]);
        gapSvg += line(hyph, FUNG, 2) + '<circle cx="' + f(hyph[5][0]) + '" cy="' + f(hyph[5][1]) + '" r="4.2" fill="' + FUNG + '" stroke="' + INK + '" stroke-width=".8"/>' + line([hyph[2], [hyph[2][0] + 4, hyph[2][1] - 9]], FUNG, 1.6) + '<circle cx="' + f(hyph[2][0] + 4) + '" cy="' + f(hyph[2][1] - 11) + '" r="3" fill="' + FUNG + '"/>'; }
    }
    out += gapSvg;
    // with o.peel the acrylic is pulled off, tearing the top layers of the plate with it
    var tornSvg = "";
    if (peel > 0) {
      var pv = -peel * 14, pr = -peel * 14;
      var TORN = top.filter(function (p) { return p[0] > 30 && p[0] < 300; });
      var tornBot = TORN.map(function (p, i) { return [p[0], p[1] + 5 + (rnd(i * 3.3) - .3) * 5]; });
      var TP = TORN.concat(rev(tornBot));
      tornSvg = '<g transform="translate(0 ' + f(pv) + ') rotate(' + f(pr) + ' 20 -30)">' + shape(TP, PLATE, 1.6) + line(TORN.map(function (p) { return [p[0], p[1] + 2.5]; }), PLATED, 1.2) + '</g>';
      AC = AC.map(function (p) { return p; });
      out += '<g transform="translate(0 ' + f(pv) + ') rotate(' + f(pr) + ' 20 -30)">' + acrBody(AC) + '</g>' + tornSvg;
      // jagged torn surface left on the nail
      var jag = []; for (i = 0; i < 48; i++) { var jx = 30 + i * 5.6; jag.push([jx, yAt(top, jx) + 5 + (i % 2 ? 4 : -1) * (.6 + rnd(i))]); }
      out += '<path d="M' + jag.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" fill="none" stroke="#c46a6a" stroke-width="2.4"/>';
    } else out += acrBody(AC);
  }
  if (o.dust) for (i = 0; i < 40; i++) { var dx2 = 30 + rnd(i * 3.9) * 260, dy2 = -40 - rnd(i * 6.1) * 70 - ((t * 30 + i * 13) % 40); out += '<circle cx="' + f(dx2) + '" cy="' + f(dy2) + '" r="' + f(1.2 + rnd(i) * 2.2) + '" fill="#f0d7cf" stroke="#b98580" stroke-width=".6"/>'; }
  // soft fade into the paper on the cut-off left side
  out += '<rect x="-440" y="-140" width="200" height="420" fill="url(#nlfadeL)"/>';
  return out + '</g>';
}
function acrBody(AC) { return shape(AC, "url(#nlacr)", 0) + '<path d="' + CR(AC, true) + '" fill="#000" filter="url(#nlsol)"/>' + '<path d="' + CR(AC, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
  line(AC.slice(2, Math.min(AC.length, 30)).map(function (p) { return [p[0], p[1] + 5]; }).filter(function (p, i) { return i % 2 == 0; }), "#ffd0d8", 3, ' opacity=".75"'); }
function drop2(x, y, r) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]]; return shape(p, WATERC, 1.1) + ell(x - r * .3, y - r * .1, r * .25, r * .35, "#fff", 0, ' opacity=".8"'); }

// ════════ 2. THE FINGERTIP SEEN FROM ABOVE (traced from a dorsal fingertip: rounded pulp, lateral folds, eponychium and
//  cuticle, lunula, nail plate with its free edge and smile line, DIP-joint wrinkles). Local units, nail at the top,
//  finger ~170 wide. o.acr (long almond acrylic, red), o.len (acrylic length), o.damage 0..1 (thin, peeling, ridges, crack),
//  o.dry 0..1 (chalky white, flaky cuticle), o.green (green spot), o.filed (scratches + dust), o.lift (white gap at the tip) ══
var FT = [[-86, 420], [-86, 200], [-88, 40], [-84, -60], [-74, -120], [-52, -160], [-20, -178], [20, -178], [52, -160], [74, -120], [84, -60], [88, 40], [86, 200], [86, 420]];
function tipTop(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  var NAIL = [[-58, 14], [-62, -60], [-58, -126], [-44, -158], [-16, -168], [16, -168], [44, -158], [58, -126], [62, -60], [58, 14], [30, 26], [0, 29], [-30, 26]];
  out += '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  // finger
  out += shape(FT, "url(#nlskinV)", 0) + vol(FT, 'nls');
  out += clipTo(FT, ell(0, 380, 140, 50, "#000", 0, ' opacity="0"') +
    // wrinkles at the last joint (from the photo: three wavy creases, one deep)
    [[200, 1.7], [222, 2.4], [246, 1.5], [268, 1.2]].map(function (w, k) { return line([[-80, w[0] + 6], [-40, w[0] - 2], [0, w[0] + 4 * (k % 2 ? -1 : 1)], [40, w[0] - 3], [82, w[0] + 5]], "#b07a62", w[1], ' opacity=".75"'); }).join('') +
    ell(0, 240, 70, 30, "#b07a62", 0, ' opacity=".12" filter="url(#nlblur6)"') +
    // lateral nail folds, a soft rim of shade along each side of the nail
    line([[-64, 30], [-70, -60], [-64, -130], [-48, -164]], "#c48c70", 9, ' opacity=".45" filter="url(#nlblur2)"') + line([[64, 30], [70, -60], [64, -130], [48, -164]], "#c48c70", 9, ' opacity=".45" filter="url(#nlblur2)"') +
    // eponychium fold over the base
    '<path d="' + CR([[-64, 20], [-30, 40], [0, 44], [30, 40], [64, 20]], false) + '" stroke="#d79b80" stroke-width="16" fill="none" opacity=".6" filter="url(#nlblur2)"/>');
  // the nail plate
  var dmg = o.damage || 0, dry = o.dry || 0;
  out += shape(NAIL, "url(#nlnailV)", 0) + vol(NAIL, 'nls');
  out += clipTo(NAIL,
    // pink bed showing through, the white free edge and smile line
    '<rect x="-70" y="-130" width="140" height="160" fill="' + BED + '" opacity="' + f(.35 + dmg * .1) + '"/>' +
    '<path d="M-70 -128 Q0 -112 70 -128 L70 -180 L-70 -180 Z" fill="#fbf4ee"/>' + line([[-62, -128], [0, -113], [62, -128]], "#e2c3b8", 2) +
    // lunula
    '<path d="M-44 30 Q-42 -8 0 -12 Q42 -8 44 30 Z" fill="#fff3ef" opacity=".85"/>' + line([[-44, 26], [-40, -4], [0, -12], [40, -4], [44, 26]], "#e7c2b9", 1.4) +
    // fine lengthwise lines of the plate
    [-40, -24, -8, 8, 24, 40].map(function (lx) { return line([[lx, 20], [lx * 1.02, -60], [lx * .95, -120]], "#e6b4ab", 1, ' opacity=".6"'); }).join('') +
    // shine
    '<path d="' + CR([[-30, -20], [-34, -80], [-26, -120], [-18, -80], [-20, -20]], true) + '" fill="#fff" opacity=".55" filter="url(#nlblur2)"/>' +
    (dmg ? (function () { var d = ""; // ridges across, white peeling patches at the edge, a split
      for (var r = 0; r < 6; r++) d += line([[-62, -20 - r * 18], [0, -24 - r * 18 + (r % 2 ? 3 : -2)], [62, -20 - r * 18]], "#d09b93", 1.6 + dmg, ' opacity="' + f(.4 + dmg * .4) + '"');
      d += '<path d="' + CR([[-60, -130], [-34, -136], [-20, -118], [-36, -104], [-58, -110]], true) + '" fill="#fff" opacity=".9" stroke="#d6b7ae" stroke-width="1.4"/>' +
        '<path d="' + CR([[18, -150], [50, -146], [56, -120], [36, -112], [20, -126]], true) + '" fill="#fff" opacity=".9" stroke="#d6b7ae" stroke-width="1.4"/>' +
        '<path d="' + CR([[-10, -160], [4, -158], [8, -140], [-6, -136]], true) + '" fill="#fff" opacity=".85"/>';
      d += line([[6, -170], [2, -150], [8, -132], [3, -112]], INK, 2.2);
      return d; })() : '') +
    (dry ? (function () { var d = ""; for (var q = 0; q < 16; q++) { var qx = -50 + rnd(q * 3.3) * 100, qy = -130 + rnd(q * 7.7) * 150; d += ell(qx, qy, 10 + rnd(q) * 14, 6 + rnd(q + 1) * 8, "#fff", 0, ' opacity="' + f(.5 * dry) + '" filter="url(#nlblur2)"'); } return d; })() : '') +
    (o.filed ? (function () { var d = ""; for (var q = 0; q < 40; q++) { var qx = -56 + rnd(q * 2.1) * 112, qy = -150 + rnd(q * 4.3) * 170; d += line([[qx, qy], [qx + 16, qy - 3]], "#c79a92", 1, ' opacity=".75"'); } return '<rect x="-70" y="-180" width="140" height="220" fill="#fff" opacity=".25"/>' + d; })() : '') +
    (o.green ? '<ellipse cx="14" cy="-70" rx="40" ry="34" fill="url(#nlgreen)"/>' + ell(6, -80, 14, 10, "#2f5e20", 0, ' opacity=".55" filter="url(#nlblur2)"') : ''));
  out += '<path d="' + CR(NAIL, true) + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  // cuticle edge
  out += line([[-54, 20], [-28, 30], [0, 32], [28, 30], [54, 20]], "#b8785f", 2.2);
  if (dry) for (i = 0; i < 9; i++) { var cx = -50 + i * 12; out += '<path d="M' + f(cx) + ' ' + f(28 + Math.sin(i) * 3) + ' l5 ' + f(-6 - rnd(i) * 5) + ' l4 4" fill="#fff" stroke="#c9a08c" stroke-width="1" opacity="' + f(dry) + '"/>'; }
  // acrylic: a long almond nail built over the plate
  if (o.acr) {
    var L = o.len || 150, lift = o.lift || 0;
    var AC = [[-58, 4], [-62, -60], [-60, -126], [-54, -170], [-40, -170 - L * .45], [-18, -170 - L * .85], [0, -170 - L], [18, -170 - L * .85], [40, -170 - L * .45], [54, -170], [60, -126], [62, -60], [58, 4], [30, 14], [0, 17], [-30, 14]];
    out += solid(AC, o.acrCol || ACR, 2, 'nlv');
    out += clipTo(AC, '<path d="' + CR([[-34, -20], [-40, -120], [-28, -200], [-10, -170 - L * .8], [-14, -150], [-20, -40]], true) + '" fill="#fff" opacity=".6" filter="url(#nlblur2)"/>' +
      ell(30, -60, 12, 60, "#fff", 0, ' opacity=".18" filter="url(#nlblur2)"') + '<rect x="-80" y="-40" width="160" height="60" fill="#7c0c20" opacity=".25"/>' +
      (o.green ? '<ellipse cx="10" cy="-40" rx="46" ry="38" fill="url(#nlgreen)" opacity=".9"/>' : '') +
      (lift ? '<path d="' + CR([[-56, -150], [-20, -158], [20, -156], [56, -148], [52, -120], [0, -128], [-50, -122]], true) + '" fill="#fff" opacity="' + f(.75 * lift) + '"/>' : ''));
    if (o.green) out += clipTo(AC, '<rect x="-80" y="-120" width="160" height="140" fill="#c3203a" opacity=".35"/>');
  }
  out += '<rect x="-100" y="300" width="200" height="130" fill="url(#nlfadeB)"/>';
  return out + '</g>';
}

// ════════ 3. A WOMAN'S HAND FROM THE BACK, fingers spread (outline traced from a photo: hand.json), with knuckles,
//  tendons, joint creases, and nails of each kind: o.nails "acrylic" (long red almond), "natural", "damaged" ══
var HAND = [[179,154],[176,165],[175,177],[176,189],[176,201],[176,214],[175,226],[176,237],[176,250],[177,262],[174,272],[168,265],[165,254],[160,244],[155,233],[152,222],[149,211],[146,200],[144,188],[139,178],[129,178],[126,190],[126,202],[128,214],[129,225],[132,237],[133,248],[136,259],[139,270],[142,282],[139,290],[130,284],[121,276],[113,267],[104,258],[97,248],[90,239],[80,232],[73,237],[76,248],[81,259],[87,269],[93,278],[100,288],[106,297],[112,307],[120,317],[124,327],[127,338],[129,350],[131,361],[133,373],[136,384],[140,394],[143,406],[142,418],[142,430],[140,441],[137,452],[134,464],[130,474],[127,485],[123,496],[121,507],[118,518],[115,530],[112,541],[109,552],[107,563],[104,574],[101,586],[98,597],[96,608],[93,619],[100,640],[208,640],[208,622],[208,610],[209,598],[210,586],[211,574],[212,563],[214,551],[216,539],[217,527],[219,516],[220,504],[222,492],[224,481],[226,469],[227,458],[231,447],[236,437],[244,428],[254,421],[264,415],[274,409],[283,403],[292,395],[298,385],[304,376],[312,366],[319,357],[327,348],[335,339],[343,331],[348,320],[338,316],[326,318],[316,323],[306,329],[298,337],[289,345],[280,354],[269,357],[259,351],[256,340],[252,329],[250,318],[249,306],[249,294],[250,282],[253,270],[255,259],[256,247],[257,235],[258,223],[260,212],[261,200],[261,187],[259,176],[251,171],[244,181],[240,192],[237,203],[235,214],[232,225],[229,236],[226,248],[223,259],[221,270],[215,278],[207,272],[206,260],[206,248],[205,236],[204,224],[202,213],[200,201],[199,189],[197,178],[194,166],[190,156]];
// each finger: tip, base (knuckle), width at the nail
var FING = [{ tip: [76, 234], base: [128, 296], w: 15 }, { tip: [133, 179], base: [150, 288], w: 17 }, { tip: [186, 155], base: [192, 282], w: 18 }, { tip: [254, 172], base: [234, 290], w: 17 }, { tip: [344, 318], base: [280, 360], w: 18 }];
function handBack(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, kind = o.nails || "natural";
  var cx = 180, cy = 400, sway = alive(t, 7, 1.4, .7);
  out += '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(' + f(sway) + ') translate(' + (-cx) + ' ' + (-cy) + ')">';
  out += ell(200, 650, 120, 14, "#2a2016", 0, ' opacity=".12" filter="url(#nlblur6)"');
  out += shape(HAND, "#efc3a6", 0) + vol(HAND, 'nls');
  out += clipTo(HAND,
    // back-of-hand light and the wrist shade
    ell(190, 360, 70, 60, "#fff", 0, ' opacity=".22" filter="url(#nlblur6)"') + '<rect x="80" y="520" width="160" height="130" fill="#c98f70" opacity=".25" filter="url(#nlblur6)"/>' +
    // tendons fanning from the wrist to the knuckles
    FING.slice(0, 4).map(function (F, k) { return line([[160 + k * 10, 470], [lerp(160 + k * 10, F.base[0], .5), lerp(470, F.base[1], .5) + 4], F.base], "#d9a082", 3, ' opacity=".35"') + line([[162 + k * 10, 470], F.base], "#fff", 1.6, ' opacity=".25"'); }).join('') +
    // knuckle bumps and joint creases on every finger
    FING.map(function (F, k) { var a = Math.atan2(F.base[1] - F.tip[1], F.base[0] - F.tip[0]), nx = -Math.sin(a), ny = Math.cos(a), w = F.w * .75, r = "";
      [.34, .62].forEach(function (u, m) { var px = lerp(F.tip[0], F.base[0], u), py = lerp(F.tip[1], F.base[1], u);
        for (var c = 0; c < (m ? 3 : 2); c++) { var off = (c - 1) * 3.2; r += line([[px - nx * w + Math.cos(a) * off, py - ny * w + Math.sin(a) * off], [px + Math.cos(a) * (off + 2), py + Math.sin(a) * (off + 2)], [px + nx * w + Math.cos(a) * off, py + ny * w + Math.sin(a) * off]], "#b07a62", m ? 1.4 : 1.1, ' opacity=".6"'); } });
      if (k < 4) r += ell(F.base[0], F.base[1] + 6, 9, 6, "#fff", 0, ' opacity=".35" filter="url(#nlblur2)"') + ell(F.base[0] + 6, F.base[1] + 12, 9, 5, "#c98f70", 0, ' opacity=".35" filter="url(#nlblur2)"');
      return r; }).join('') +
    // between-finger webs shade
    [[150, 270], [204, 272], [140, 288], [262, 352]].map(function (p) { return ell(p[0], p[1], 8, 14, "#b07a62", 0, ' opacity=".35" filter="url(#nlblur2)"'); }).join(''));
  out += '<path d="' + CR(HAND, true, .6) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.2 / s * 1.4) + '" stroke-linejoin="round"/>';
  // nails
  FING.forEach(function (F, k) {
    var a = Math.atan2(F.tip[1] - F.base[1], F.tip[0] - F.base[0]), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, w = F.w * .5;
    var P = function (u, v) { return [F.tip[0] + ux * u + nx * v, F.tip[1] + uy * u + ny * v]; };
    var nl = F.w * 1.05;
    if (kind === "acrylic") {
      var L = F.w * 2.6 + (k == 4 ? -4 : 0);
      var AC = [P(-nl, -w * .95), P(-nl * .5, -w * 1.05), P(0, -w * 1.02), P(L * .45, -w * .8), P(L * .85, -w * .3), P(L, 0), P(L * .85, w * .3), P(L * .45, w * .8), P(0, w * 1.02), P(-nl * .5, w * 1.05), P(-nl, w * .95), P(-nl - 2, 0)];
      out += solid(AC, ACR, 1.6, 'nlv') + line([P(-nl * .6, -w * .35), P(L * .3, -w * .4), P(L * .7, -w * .12)], "#fff", 2.6, ' opacity=".8"') + line([P(-nl * .5, w * .55), P(L * .4, w * .5)], "#7c0c20", 2, ' opacity=".5"');
    } else {
      var dm = kind === "damaged";
      var NP = [P(-nl, -w * .9), P(-nl * .4, -w * 1.02), P(2, -w * .95), P(5, 0), P(2, w * .95), P(-nl * .4, w * 1.02), P(-nl, w * .9), P(-nl - 2, 0)];
      out += solid(NP, dm ? "#f1d3cd" : "#f5cfc6", 1.3, 'nls') + line([P(1, -w * .9), P(-3, 0), P(1, w * .9)], "#fff", 2.2, ' opacity=".9"') +
        line([P(-nl * .7, -w * .3), P(-nl * .1, -w * .3)], "#fff", 1.6, ' opacity=".7"') + '<path d="M' + P(-nl, -w * .8).map(f).join(' ') + ' Q' + P(-nl * .65, 0).map(f).join(' ') + ' ' + P(-nl, w * .8).map(f).join(' ') + '" fill="#fff" opacity=".55"/>';
      if (dm) out += line([P(-nl * .6, -w * .8), P(-nl * .62, w * .8)], "#c99189", 1.1) + line([P(-nl * .3, -w * .85), P(-nl * .3, w * .85)], "#c99189", 1.1) +
        '<path d="M' + P(3, -w * .3).map(f).join(' ') + ' L' + P(-6, -w * .1).map(f).join(' ') + ' L' + P(-3, w * .2).map(f).join(' ') + '" stroke="' + INK + '" stroke-width="1.2" fill="none"/>' + ell(P(-2, w * .5)[0], P(-2, w * .5)[1], 3, 2, "#fff", 0);
    }
  });
  if (o.ring) { var R = [[150, 262], [168, 268]]; out += line([[141, 258], [155, 264], [170, 262]], "#c9a23a", 4.5) + line([[142, 257], [156, 262], [169, 260]], "#f7df8a", 1.6); }
  return out + '</g>';
}

// ════════ 4. THE BUFFER BLOCK (after a photo of a pink/white buffing block on a nail) and a long nail file ══
function buffer(x, y, s, rot, o) { o = o || {}; var t = now(), out = "";
  var B = [[-90, -26], [90, -26], [96, -20], [96, 20], [90, 26], [-90, 26], [-96, 20], [-96, -20]];
  out += ell(6, 40, 90, 8, "#2a2016", 0, ' opacity=".15" filter="url(#nlblur6)"');
  out += solid(B, "#f6f1ea", 2, 'nls') + solid([[-92, -26], [92, -26], [96, -20], [96, -4], [-96, -4], [-96, -20]], "#f2a9b7", 1.4, 'nls');
  out += clipTo(B, (function () { var d = ""; for (var q = 0; q < 160; q++) d += '<circle cx="' + f(-94 + rnd(q * 3.1) * 188) + '" cy="' + f(-26 + rnd(q * 7.3) * 52) + '" r=".9" fill="#2a2016" opacity=".25"/>'; return d; })() + '<rect x="-96" y="10" width="192" height="16" fill="#2a2016" opacity=".12"/>');
  out += line([[-92, -4], [92, -4]], INK, 1.2);
  return place(x, y, s, out, rot);
}
// a pair of cuticle nippers / tweezers prying the acrylic (after a steel tweezers photo)
function tweezers(x, y, s, rot, o) { o = o || {}; var out = "", k = o.k || 0, sp = 1 - k * .7;
  function arm(sg, fill) { var P = [[-190, 0], [-150, sg * 6], [-60, sg * 15 * sp + sg * 2], [20, sg * 9 * sp + sg * 1], [62, sg * 2], [70, sg * .5], [66, sg * 4], [20, sg * 15 * sp + sg * 5], [-60, sg * 22 * sp + sg * 6], [-150, sg * 13], [-190, sg * 8]];
    return solid(P, fill, 1.8, 'nlv') + line([[-170, sg * 5], [-60, sg * (15 * sp + 4)], [30, sg * (9 * sp + 3)]], "#fff", 1.6, ' opacity=".8"') +
      [-120, -100, -80].map(function (gx) { return line([[gx, sg * (12 * sp + 3)], [gx + 6, sg * (13 * sp + 5)]], "#7f888f", 1.2); }).join(''); }
  out += ell(-40, 40, 140, 8, "#2a2016", 0, ' opacity=".12" filter="url(#nlblur6)"') + arm(1, "#aab3b9") + arm(-1, "#d7dde1");
  return place(x, y, s, out, rot);
}
// ════════ 5. THE ACETONE SOAK (after a photo of fingers soaking in a bowl): bowl with the liquid line, fingertips under it,
//  vapour, and the remover bottle with its label ══
function soak(x, y, s, o) { o = o || {}; var t = now(), out = "", i;
  // bottle
  var BT = [[150, -40], [210, -40], [216, -30], [218, 90], [210, 100], [150, 100], [142, 90], [144, -30]];
  out += ell(180, 104, 44, 7, "#2a2016", 0, ' opacity=".18" filter="url(#nlblur6)"');
  out += solid([[160, -70], [200, -70], [202, -40], [158, -40]], "#3d6a8a", 1.8, 'nlv') + solid(BT, "#d9eef3", 2, 'nlv') + clipTo(BT, '<rect x="140" y="0" width="80" height="100" fill="' + ACET + '" opacity=".8"/>' + '<rect x="154" y="-30" width="10" height="120" fill="#fff" opacity=".6"/>') +
    solid([[152, 20], [208, 20], [208, 64], [152, 64]], "#fbf8f1", 1.4) + '<text x="180" y="47" text-anchor="middle" style="font:800 14px \'Noto Sans Arabic\';fill:#2a2016">أسيتون</text>';
  // bowl (glass), liquid, hand dipping
  var BW = [[-180, -10], [110, -10], [96, 70], [60, 104], [-130, 104], [-166, 70]];
  out += ell(-35, 112, 140, 10, "#2a2016", 0, ' opacity=".18" filter="url(#nlblur6)"');
  out += shape(BW, "#e9f4f6", 2.2);
  var fing = '<g transform="translate(-40 ' + f(-92 + Math.sin(t * 1.2) * 3) + ') rotate(180) scale(.62)">' + handBack(0, 0, 1, { nails: "acrylic" }) + '</g>';
  out += fing;
  out += '<path d="' + CR([[-176, 22], [-60, 26], [104, 22], [96, 70], [60, 104], [-130, 104], [-166, 70]], true) + '" fill="url(#nlacet)" opacity=".85"/>';
  out += line([[-176, 22], [-120, 18 + Math.sin(t * 2) * 2], [-60, 26], [0, 20 - Math.sin(t * 2) * 2], [60, 25], [104, 22]], "#5aa1b4", 2.2);
  out += '<path d="' + CR(BW, true) + '" fill="url(#nlglassB)" stroke="' + INK + '" stroke-width="2.2"/>' + line([[-160, 6], [-150, 64], [-120, 92]], "#fff", 4, ' opacity=".8"');
  // bubbles and vapour
  for (i = 0; i < 10; i++) out += '<circle cx="' + f(-150 + rnd(i * 3) * 240) + '" cy="' + f(96 - ((t * 25 + i * 17) % 70)) + '" r="' + f(2 + rnd(i) * 3) + '" fill="#fff" stroke="#5aa1b4" stroke-width=".8" opacity=".8"/>';
  for (i = 0; i < 4; i++) out += line([[-130 + i * 60, -20], [-140 + i * 60, -50 - ((t * 20 + i * 9) % 20)], [-126 + i * 60, -80], [-134 + i * 60, -110]], "#8fc6d2", 2.2, ' opacity=".5"');
  return place(x, y, s, out);
}

// ════════ 6. ANALOGIES: a ream of paper (layers stuck together), a sticker peeled off a painted wall ══
function ream(x, y, s, o) { o = o || {}; var t = now(), out = "", i, n = o.n || 18, h = n * 7, W = 300, D = 90, sk = 60;
  var A = [-W / 2, 0], B = [W / 2, 0], C = [W / 2 + sk, -D * .6], Dp = [-W / 2 + sk, -D * .6];
  out += ell(20, 14, 200, 14, "#2a2016", 0, ' opacity=".15" filter="url(#nlblur6)"');
  // front face: the edges of every sheet
  var FR = [[A[0], A[1] - h], [B[0], B[1] - h], B, A];
  out += '<path d="M' + FR.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#f4eee2" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 1; i < n; i++) out += '<path d="M' + f(A[0]) + ' ' + f(-i * 7 + Math.sin(i) * .8) + ' L' + f(B[0]) + ' ' + f(-i * 7 - Math.sin(i * 2) * .8) + '" stroke="#b9ab90" stroke-width="1.2"/>';
  // side face
  var SD = [[B[0], B[1] - h], [C[0], C[1] - h], C, B];
  out += '<path d="M' + SD.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#e2d8c4" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 1; i < n; i++) out += '<path d="M' + f(B[0]) + ' ' + f(-i * 7) + ' L' + f(C[0]) + ' ' + f(C[1] - i * 7) + '" stroke="#a99a7e" stroke-width="1.1"/>';
  // top sheet
  var TP = [[A[0], -h], [B[0], -h], [C[0], C[1] - h], [Dp[0], Dp[1] - h]];
  out += '<path d="M' + TP.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M' + f(A[0] + 20) + ' ' + f(-h - 10) + ' L' + f(B[0] - 40) + ' ' + f(-h - 10) + '" stroke="#fff" stroke-width="6" opacity=".7"/>';
  // one sheet lifting off the top
  var k = .5 + .5 * Math.sin(t * 1.4);
  var LS = [[A[0] + 6, -h - 3], [B[0] + 6, -h - 14 - k * 10], [C[0] + 4, C[1] - h - 24 - k * 14], [Dp[0] + 2, Dp[1] - h - 6 - k * 4]];
  out += '<path d="M' + LS.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.8"/>';
  return place(x, y, s, out);
}
function sticker(x, y, s, o) { o = o || {}; var t = now(), out = "", k = o.k == null ? .7 : o.k;
  out += '<rect x="-260" y="-330" width="520" height="630" fill="#8fb0c8"/><rect x="-260" y="-330" width="520" height="630" fill="url(#nls)"/>' + (function () { var d = ""; for (var q = 0; q < 70; q++) { var wx = -250 + rnd(q) * 490, wy = -320 + rnd(q * 2) * 610; d += line([[wx, wy], [wx + 14, wy + 2]], "#7c9db6", 1.4, ' opacity=".6"'); } return d; })();
  // bare plaster: the sticker's shape with ragged edges where the paint tore
  var BARE = [[-120, -46], [-60, -48], [0, -44], [60, -48], [118, -46], [124, 20], [120, 96], [60, 98], [0, 94], [-60, 98], [-120, 96], [-124, 30]];
  var rag = BARE.map(function (p, q) { return [p[0] + (rnd(q * 3) - .5) * 10, p[1] + (rnd(q * 5) - .5) * 10]; });
  out += solid(rag, "#efe6d4", 1.8, 'nlin') + clipTo(rag, (function () { var d = ""; for (var q = 0; q < 60; q++) d += '<circle cx="' + f(-120 + rnd(q * 3.3) * 240) + '" cy="' + f(-46 + rnd(q * 5.1) * 144) + '" r="' + f(1 + rnd(q) * 2.4) + '" fill="#c6b597"/>'; return d; })() + '<path d="' + CR(rag, true) + '" fill="none" stroke="#6d8ea8" stroke-width="8" opacity=".35"/>');
  // the sticker, peeled off and held up to the right: its back is covered in torn blue paint, one corner still curling
  var ST = rectPts(-120, -46, 120, 96, 10), sw = Math.sin(t * 1.3) * 2;
  var stk = solid(ST, "#f7f1e2", 2.2, 'nlv') + clipTo(ST, (function () { var d = ""; for (var q = 0; q < 26; q++) { var px = -118 + rnd(q * 4.4) * 230, py = -44 + rnd(q * 6.6) * 136; d += shape([[px, py], [px + 18 + rnd(q) * 22, py - 5], [px + 30, py + 12], [px + 4, py + 20]], "#8fb0c8", 1); } return d; })()) +
    shape([[120, 94], [80, 96], [112, 58]], "#fdf6dc", 1.6);
  out += ell(140, -40, 130, 16, "#2a2016", 0, ' opacity=".18" filter="url(#nlblur6)"');
  out += '<g transform="translate(110 ' + f(-200 + sw) + ') rotate(' + f(-16 + sw) + ') scale(.78)">' + stk + '</g>';
  out += '<path d="' + CR([[-60, -70], [-10, -140], [40, -170]], false) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="8 7"/>';
  return place(x, y, s, out);
}
// a big bacteria/fungi colony inset (rod bacteria in a slime, fungal threads with spores)
function colony(x, y, r, o) { o = o || {}; var t = now(), out = "", i, id = "nlcol" + (++CID);
  out += '<clipPath id="' + id + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r - 3) + '"/></clipPath><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#eef3e2" stroke="' + INK + '" stroke-width="3"/><g clip-path="url(#' + id + ')">';
  out += ell(x, y + r * .3, r * 1.1, r * .6, "#cfe2b6", 0, ' opacity=".8"');
  for (i = 0; i < 60; i++) { var bx = x + (rnd(i * 3.1) - .5) * r * 1.8, by = y + (rnd(i * 5.7) - .5) * r * 1.8, a = rnd(i * 2) * 180 + Math.sin(t * 2 + i) * 10;
    out += '<g transform="translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(a) + ')"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="' + GERM + '" stroke="' + GERMD + '" stroke-width="1.4"/><rect x="-10" y="-3.5" width="12" height="3" rx="1.5" fill="#fff" opacity=".45"/><path d="M14 0 q6 -5 12 0 q6 5 12 0" stroke="' + GERMD + '" stroke-width="1.2" fill="none"/></g>'; }
  if (o.fungi) for (i = 0; i < 5; i++) { var fx = x - r * .7 + i * r * .35, fy = y + r * .7, hy = [[fx, fy]]; for (var j = 1; j < 7; j++) hy.push([fx + Math.sin(j * 1.3 + i) * 12, fy - j * r * .17]);
    out += line(hy, FUNG, 4) + '<circle cx="' + f(hy[6][0]) + '" cy="' + f(hy[6][1]) + '" r="10" fill="' + FUNG + '" stroke="' + INK + '" stroke-width="1.4"/>' + '<circle cx="' + f(hy[6][0] - 3) + '" cy="' + f(hy[6][1] - 3) + '" r="3" fill="#fff" opacity=".5"/>'; }
  return out + '</g>';
}
// the tips row: calendar (rest between sets), crossed-out file (don't over-file), crossed-out tweezers (don't force it)
function tipIcon(x, y, kind, label, col) { var out = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">' + solid(rectPts(-80, -70, 80, 70, 12), "#fbf8f1", 2.4, 'nls');
  if (kind === "cal") out += solid(rectPts(-44, -44, 44, 28, 6), "#fff", 2) + solid(rectPts(-44, -44, 44, -22, 5), "#c0392b", 2) + '<path d="M-24 -52 V-36 M24 -52 V-36" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    [0, 1, 2, 3].map(function (c) { return [0, 1].map(function (r) { return '<rect x="' + (-36 + c * 19) + '" y="' + (-14 + r * 18) + '" width="13" height="12" rx="2" fill="' + (c == 1 && r == 0 ? "#4f8a7a" : "#e6dccb") + '"/>'; }).join(''); }).join('');
  if (kind === "file") out += buffer(0, -6, .42, -30) + line([[-50, -50], [50, 40]], "#c0392b", 7);
  if (kind === "force") out += tweezers(16, -10, .4, -30) + line([[-50, -50], [50, 40]], "#c0392b", 7);
  out += '<rect x="-72" y="42" width="144" height="22" rx="11" fill="' + col + '"/><text x="0" y="58" text-anchor="middle" style="font:800 14px \'Noto Sans Arabic\';fill:#fbf8f1">' + label + '</text>';
  return out + '</g>'; }
return { DEFS: DEFS + DEFS2, fingerCut: fingerCut, tipTop: tipTop, handBack: handBack, buffer: buffer, tweezers: tweezers, soak: soak, ream: ream, sticker: sticker, colony: colony, tipIcon: tipIcon,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, arrow: arrow, ell: ell,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, ACR: ACR, GERM: GERM, FUNG: FUNG, MATRIX: MATRIX, WATERC: WATERC } };
})();
