/* «اللبوسة» — the episode's drawings, in the «اسكتش» hand locked after «البروتين»: solid fills with volume (light top-left,
   shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes from the pictures in
   refs/SOURCES.md: the suppository and its blister strip traced from product photos, the Ebers papyrus page, the rectum and
   anal canal in coronal section after a medical illustration, the portal system after Gray's Anatomy (fig. 591), cocoa
   butter chunks and the cut cocoa pod, a milk-chocolate bar. Each drawing works in its own units, placed with (x, y, s).
   Base helpers copied from videos/keratin-hair/sketch/draw.js. */
var SP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="khh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="khhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="khv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="khs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="khin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="khmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="khmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="khpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="khcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="khiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="khscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="khskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="khfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="khlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="khglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="khsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="khfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="khsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="khblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "khc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "khc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#khh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'khv') + ')" stroke="none"/>' + (id === 'khin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#khsol)"/>'); }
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

// ════════════ the episode's own colours and gradients ════════════
var RED = "#c3203a", WAX = "#f6efdc", WAXD = "#d8c8a0", MUC = "#e9a3a0", MUCD = "#c97470", MUCL = "#f6c9c2", MUSC = "#b9534a", MUSCD = "#8e3a33",
    FAT = "#f1d27a", FATD = "#d6ac4a", VEIN = "#3f63a8", VEIND = "#28427a", ART = "#c8323c", LIV = "#8a3b2e", LIVL = "#b4574a";
var DEFS2 = '<defs>' +
  '<linearGradient id="spWax" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".35" stop-color="#f7f0de"/><stop offset=".8" stop-color="#e2d3ae"/><stop offset="1" stop-color="#cdbb92"/></linearGradient>' +
  '<linearGradient id="spWaxX" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf6"/><stop offset=".35" stop-color="#f7f0de"/><stop offset=".8" stop-color="#e2d3ae"/><stop offset="1" stop-color="#cdbb92"/></linearGradient>' +
  '<linearGradient id="spPlast" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eeede8"/><stop offset="1" stop-color="#d9d7d0"/></linearGradient>' +
  '<linearGradient id="spFoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".25" stop-color="#b9c0c5"/><stop offset=".45" stop-color="#eef1f2"/><stop offset=".7" stop-color="#9aa3a9"/><stop offset="1" stop-color="#dfe3e5"/></linearGradient>' +
  '<linearGradient id="spPap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d1a98c"/><stop offset=".5" stop-color="#c29579"/><stop offset="1" stop-color="#a97a5f"/></linearGradient>' +
  '<linearGradient id="spAmber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a2a0c"/><stop offset=".25" stop-color="#a65a1c"/><stop offset=".45" stop-color="#c8782e"/><stop offset=".75" stop-color="#8a4512"/><stop offset="1" stop-color="#4a220a"/></linearGradient>' +
  '<linearGradient id="spSyr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a3a"/><stop offset="1" stop-color="#c2541c"/></linearGradient>' +
  '<linearGradient id="spChoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5634"/><stop offset=".5" stop-color="#6a3f24"/><stop offset="1" stop-color="#4a2a16"/></linearGradient>' +
  '<linearGradient id="spButter" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3d4"/><stop offset=".6" stop-color="#efdfae"/><stop offset="1" stop-color="#d9c288"/></linearGradient>' +
  '<linearGradient id="spDenim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7ea8"/><stop offset=".55" stop-color="#3f5f8a"/><stop offset="1" stop-color="#2c4366"/></linearGradient>' +
  '<linearGradient id="spMucIn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9605c"/><stop offset=".3" stop-color="#e7a19c"/><stop offset=".55" stop-color="#f3bdb6"/><stop offset="1" stop-color="#b65a55"/></linearGradient>' +
  '<radialGradient id="spGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spHot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8553a" stop-opacity=".5"/><stop offset="1" stop-color="#e8553a" stop-opacity="0"/></radialGradient>' +
  '<filter id="spSm2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="spSm6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="spSm1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
  '<pattern id="spRib" width="6" height="3.2" patternUnits="userSpaceOnUse"><rect width="6" height="3.2" fill="#f1f0eb"/><path d="M0 .6 H6" stroke="#fff" stroke-width="1.1"/><path d="M0 2.3 H6" stroke="#c9c7bf" stroke-width=".9"/></pattern>' +
  '<pattern id="spTwill" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-62)"><rect width="5" height="5" fill="#46689a"/><path d="M0 1 H5" stroke="#6f90bd" stroke-width="1.2"/><path d="M0 3.4 H5" stroke="#2f4a73" stroke-width=".8"/></pattern>' +
  '</defs>';
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function txt(x, y, s, size, col, w, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\',\'Noto Sans\';fill:' + col + '"' + (ex || '') + '>' + s + '</text>'; }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op || .2) + '" filter="url(#spSm6)"/>'; }
function poly(p) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; }

// ════════ THE SUPPOSITORY, traced from the product photos: a torpedo, the ogive tip at x = 0, straight sides that widen a
//  little toward the back, a flat base at x = 102 with a soft rim. Waxy ivory, a long glare along the top, a faint mould
//  seam, a few surface pores. o.melt 0..1 sags it into a glossy puddle with the drug specks drifting out; o.cut shows the
//  inside (the fat with the drug spread through it); o.glow a warm halo ══
var SUP = [[0, 0], [2.5, -6], [8, -10.8], [18, -14], [34, -15.4], [58, -16], [82, -15.8], [94, -14.6], [100, -12], [102, -6], [102.6, 0], [102, 6], [100, 12], [94, 14.6], [82, 15.8], [58, 16], [34, 15.4], [18, 14], [8, 10.8], [2.5, 6]];
function supp(x, y, s, rot, o) {
  o = o || {}; var out = "", m = clamp(o.melt || 0), t = now(), i;
  var P = SUP.map(function (p) { var k = p[0] / 102; return [p[0] * (1 + m * .25), p[1] < 0 ? p[1] * (1 - m * .55) + m * 6 : p[1] * (1 - m * .2) + m * (3 + 2 * k)]; });
  if (o.glow) out += '<ellipse cx="51" cy="0" rx="90" ry="46" fill="url(#spGlow)" opacity="' + o.glow + '"/>';
  if (!o.noShadow) out += shadow(54, 22 + m * 4, 54, 6, .22);
  if (m > 0 && !o.noPuddle) { var pr = 36 + m * 62, pd = '<ellipse cx="' + f(52 + m * 10) + '" cy="' + f(15 + m * 3) + '" rx="' + f(pr) + '" ry="' + f(4 + m * 7) + '"';
    out += pd + ' fill="#f4e6bd" stroke="' + INK + '" stroke-width="1.6"/>' + pd + ' fill="url(#khs)"/>' + line([[52 + m * 10 - pr * .6, 12 + m * 2], [52 + m * 10 + pr * .1, 11 + m * 1.5]], "#fff", 2.2, ' opacity=".8"');
    for (i = 0; i < 16; i++) { var a = rnd(i * 7 + 3) * Math.PI * 2, rr = rnd(i * 5 + 1) * pr * .9 * m; out += circ(52 + m * 10 + Math.cos(a) * rr, 15 + m * 3 + Math.sin(a) * rr * .16, 1.3 + rnd(i) * 1.2, ORANGE, 0, ' opacity="' + f(.5 + .4 * m) + '"'); }
    for (i = 0; i < 3; i++) { var dx = 25 + i * 30, dl = 6 + m * 10 + rnd(i) * 6; out += '<path d="M' + f(dx) + ' ' + f(12 + m * 4) + ' q-3 ' + f(dl * .6) + ' 0 ' + f(dl) + ' q3 -' + f(dl * .4) + ' 0 -' + f(dl) + '" fill="#f4e6bd" stroke="' + INK + '" stroke-width="1.2"/>'; }
  }
  out += shape(P, "url(#spWax)", 0) + vol(P, "khs");
  if (o.cut) out += clipTo(P, (function () { var d = ""; for (var j = 0; j < 70; j++) d += circ(6 + rnd(j * 3) * 94, -13 + rnd(j * 5 + 1) * 26, .9 + rnd(j * 7) * 1.6, j % 3 ? "#d9813c" : "#b8542a", 0, ' opacity=".85"'); return d; })());
  out += clipTo(P, '<rect x="-4" y="5" width="112" height="14" fill="#b8a173" opacity=".22" filter="url(#spSm2)"/>');
  out += line([[6, -6.5], [18, -10.6], [44, -12.2], [80, -12.2], [95, -10.2]], "#fff", 3.4 - m * 1.5, ' opacity=".9"') + line([[14, -3.2], [40, -5.8]], "#fff", 1.4, ' opacity=".55"');
  out += line([[4, .4], [100, .4]], "#c9b98f", .8, ' opacity=".5"');
  for (i = 0; i < 12; i++) out += circ(14 + rnd(i * 13) * 80, -9 + rnd(i * 17) * 20, .55 + rnd(i * 3) * .5, "#b9a679", 0, ' opacity=".45"');
  if (m < .6) out += '<path d="M100.5 -11.5 Q104 0 100.5 11.5" stroke="#cbb98f" stroke-width="1.4" fill="none"/>';
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linejoin="round"/>';
  return place(x, y, s, out, rot);
}

// ════════ THE BLISTER STRIP, after the product photos: n cells of white PVC, each a raised torpedo bubble with the
//  suppository inside, ribbed flanges round it, a plain tear tab with a half-round notch at the top, perforations between
//  cells, the lot number embossed on the tab. o.open: the cell index whose foil is peeled back, the suppository sliding out
//  by o.out (0..1). Local units: a cell is 52 wide and 168 tall; the strip stands upright, tip up ══
function blister(x, y, s, rot, o) {
  o = o || {}; var n = o.n || 5, out = "", W = 52, H = 168, i;
  out += shadow(n * W / 2 + 10, H + 10, n * W * .55, 12, .25);
  var outline = [[0, 0], [n * W, 0], [n * W, H], [0, H]];
  out += '<path d="' + poly(outline) + '" fill="url(#spPlast)" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  for (i = 0; i < n; i++) { var x0 = i * W, cx = x0 + W / 2, open = o.open === i;
    out += '<rect x="' + f(x0 + 3) + '" y="26" width="' + (W - 6) + '" height="' + (H - 34) + '" fill="url(#spRib)" opacity=".95"/>';
    out += '<rect x="' + f(x0 + 3) + '" y="4" width="' + (W - 6) + '" height="19" rx="2" fill="#f7f6f2" stroke="#cfcdc4" stroke-width="1"/>';
    out += txt(cx, 18, "LOT 2612", 6.2, "#b9b6ab", 700, ' style="letter-spacing:.3px"');
    if (i > 0) { out += '<path d="M' + x0 + ' 0 a5 5 0 0 0 0 10" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6"/>';
      for (var d = 14; d < H - 4; d += 7) out += '<path d="M' + x0 + ' ' + d + ' v4" stroke="#8f8c82" stroke-width="1.4"/>'; }
    // the bubble, tip up
    var bub = SUP.map(function (p) { return [cx + p[1] * 1.32, 34 + p[0] * 1.22]; });
    out += '<path d="' + CR(bub, true) + '" fill="#e6e4dd" stroke="#bdbab0" stroke-width="1.2" transform="translate(2 3)" opacity=".7"/>';
    if (open) { out += '<path d="' + CR(bub, true) + '" fill="#d8d5cc" stroke="#9e9a8f" stroke-width="1.4"/>' + '<path d="' + CR(bub, true) + '" fill="url(#khin)"/>';
      out += line([[cx - 8, 52], [cx - 11, 100], [cx - 8, 140]], "#fff", 3, ' opacity=".7"'); }
    else { out += place(cx, 34, 1.16, supp(0, 0, 1, 90, { noShadow: 1 }));
      out += '<path d="' + CR(bub, true) + '" fill="#ffffff" opacity=".28" stroke="' + INK + '" stroke-width="1.7"/>';
      out += line([[cx - 10, 50], [cx - 13, 96], [cx - 11, 146]], "#fff", 3.2, ' opacity=".95"') + line([[cx + 12, 60], [cx + 14, 120]], "#fff", 1.4, ' opacity=".7"'); }
  }
  if (o.open != null) { var ox = o.open * W, k = clamp(o.out == null ? .5 : o.out), t = now();
    // the foil, peeled down and curling forward from the bottom of the cell: silver with crinkles, the printed back
    var fp = [[ox + 2, H - 30], [ox + W - 2, H - 30], [ox + W + 6, H + 30], [ox + W - 4, H + 70], [ox + 10, H + 74], [ox - 6, H + 34]];
    out += '<path d="' + CR(fp, true, .5) + '" fill="url(#spFoil)" stroke="' + INK + '" stroke-width="1.8"/>' + vol(fp, "khs");
    [[ox + 8, H - 10, ox + 40, H + 12], [ox + 4, H + 22, ox + 46, H + 40], [ox + 14, H + 50, ox + 38, H + 60]].forEach(function (c) { out += line([[c[0], c[1]], [(c[0] + c[2]) / 2, c[1] + 6], [c[2], c[3]]], "#7d868c", 1, ' opacity=".7"'); });
    out += txt(ox + W / 2 + 2, H + 44, "PARACETAMOL", 6.6, "#4a6f8a", 800, ' transform="rotate(8 ' + f(ox + W / 2) + ' ' + (H + 44) + ')"') + txt(ox + W / 2 + 2, H + 53, "125 mg", 6.4, "#4a6f8a", 800, ' transform="rotate(8 ' + f(ox + W / 2) + ' ' + (H + 53) + ')"');
    // the suppository sliding out of its cell, tip first
    out += supp(ox + W / 2 - 6 + k * 18, 40 + k * 120, 1.28, 76 - k * 18, { glow: o.glow });
  }
  return place(x, y, s, out, rot);
}

// ════════ THE EBERS PAPYRUS, after the photograph of its page: a sheet of pressed papyrus, pinkish brown, horizontal and
//  vertical fibre strips, a vertical joint between two sheets, ragged edges and small losses, the page number at the top,
//  lines of hieratic in black ink with the red rubrics that open each remedy. o.hl: a line number to light up ══
function papyrus(x, y, s, o) {
  o = o || {}; var out = "", W = 300, H = 400, i, j, edge = [], t = now();
  for (i = 0; i <= 24; i++) edge.push([i / 24 * W, (rnd(i * 3) - .5) * 7]);
  for (i = 1; i <= 30; i++) edge.push([W + (rnd(i * 5) - .5) * 6, i / 30 * H]);
  for (i = 23; i >= 0; i--) edge.push([i / 24 * W, H + (rnd(i * 7 + 1) - .5) * 9]);
  for (i = 29; i >= 1; i--) edge.push([(rnd(i * 11) - .5) * 6, i / 30 * H]);
  out += shadow(W / 2 + 8, H + 6, W * .55, 14, .3) + '<path d="' + poly(edge.map(function (p) { return [p[0] + 6, p[1] + 7]; })) + '" fill="#2a2016" opacity=".18" filter="url(#spSm2)"/>';
  var fib = "";
  for (i = 0; i < 150; i++) { var yy = rnd(i * 3 + 1) * H, x0 = rnd(i * 7) * W * .7, len = 40 + rnd(i * 11) * 160; fib += '<path d="M' + f(x0) + ' ' + f(yy) + ' h' + f(len) + '" stroke="' + (i % 3 ? "#8f6248" : "#e2bfa3") + '" stroke-width="' + f(.5 + rnd(i) * 1.1) + '" opacity="' + f(.18 + rnd(i * 2) * .25) + '"/>'; }
  for (i = 0; i < 60; i++) { var xx = rnd(i * 13 + 5) * W; fib += '<path d="M' + f(xx) + ' 0 v' + H + '" stroke="' + (i % 2 ? "#9b6d52" : "#d9b597") + '" stroke-width="' + f(.4 + rnd(i) * .7) + '" opacity="' + f(.08 + rnd(i * 4) * .12) + '"/>'; }
  fib += '<path d="M188 -5 C190 120 186 260 190 410" stroke="#8a5d44" stroke-width="2.4" opacity=".35"/><path d="M192 -5 C194 120 190 260 194 410" stroke="#e8c8ad" stroke-width="1.4" opacity=".4"/>';
  [[40, 360, 16], [250, 60, 10], [120, 200, 22]].forEach(function (b, k) { fib += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + (b[2] * .6) + '" fill="#7a4a32" opacity=".16" filter="url(#spSm2)"/>'; });
  // hieratic: per line, a run of signs (hooks, strokes, loops, dots), red at the start of a remedy
  var ink = "", L = 17;
  for (i = 0; i < L; i++) { var ly = 42 + i * 20.5, xg = W - 22, red = rnd(i * 31) < .35, nred = red ? 3 + Math.floor(rnd(i) * 4) : 0, g = 0;
    while (xg > 22) { var sz = 5 + rnd(i * 50 + g) * 7, kind = Math.floor(rnd(i * 70 + g * 3) * 7), col = g < nred ? "#a3291f" : "#1d140e", sw = 1.5 + rnd(g + i) * .8, d;
      if (kind === 0) d = 'M' + f(xg) + ' ' + f(ly - sz) + ' q-' + f(sz * .6) + ' ' + f(sz * .4) + ' -' + f(sz * .2) + ' ' + f(sz * 1.2);
      else if (kind === 1) d = 'M' + f(xg) + ' ' + f(ly - 2) + ' h-' + f(sz * 1.4);
      else if (kind === 2) d = 'M' + f(xg) + ' ' + f(ly) + ' c-' + f(sz * .5) + ' -' + f(sz) + ' -' + f(sz * 1.2) + ' -' + f(sz * .4) + ' -' + f(sz * .6) + ' ' + f(sz * .3);
      else if (kind === 3) d = 'M' + f(xg) + ' ' + f(ly - sz) + ' v' + f(sz * 1.3) + ' m-3 -' + f(sz * .5) + ' h-' + f(sz * .5);
      else if (kind === 4) d = 'M' + f(xg - 2) + ' ' + f(ly - 3) + ' m-1.6 0 a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0';
      else if (kind === 5) d = 'M' + f(xg) + ' ' + f(ly + 1) + ' q-' + f(sz * .4) + ' -' + f(sz * 1.3) + ' -' + f(sz) + ' -' + f(sz * .2) + ' t-' + f(sz * .5) + ' ' + f(sz * .3);
      else d = 'M' + f(xg) + ' ' + f(ly - sz * .8) + ' l-' + f(sz * .7) + ' ' + f(sz) + ' m' + f(sz * .1) + ' -' + f(sz * .6) + ' h-' + f(sz * .4);
      ink += '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(sw) + '" fill="none" stroke-linecap="round" opacity=".88"/>';
      xg -= sz * (kind === 1 ? 1.7 : 1.05) + 2 + rnd(g * 9 + i) * 4; g++; if (rnd(i * 90 + g) < .06) xg -= 10; }
    if (o.hl === i) ink += '<rect x="14" y="' + f(ly - 14) + '" width="' + (W - 28) + '" height="20" rx="4" fill="#ffd27a" opacity="' + f(.35 + .15 * Math.sin(t * 4)) + '"/>';
  }
  ink += '<path d="M150 14 h-8 m-3 0 v6 m-5 -6 a3 3 0 1 0 0.1 0" stroke="#1d140e" stroke-width="1.6" fill="none"/>';
  out += clipTo(edge, '<rect x="-10" y="-10" width="' + (W + 20) + '" height="' + (H + 20) + '" fill="url(#spPap)"/>' + fib + ink + '<rect x="-10" y="-10" width="' + (W + 20) + '" height="' + (H + 20) + '" fill="url(#khs)"/>');
  out += '<path d="' + poly(edge) + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  [[-3, 120, 14], [W + 2, 300, 10], [80, H + 2, 12]].forEach(function (b) { out += '<path d="M' + (b[0] - b[2] * .7) + ' ' + b[1] + ' q' + (b[2] * .7) + ' ' + (b[2] * .9) + ' ' + (b[2] * 1.4) + ' 0" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
  return place(x, y, s, out);
}

// ════════ A SYRUP BOTTLE (amber glass, white child-proof cap with ridges, a label), and the dosing spoon ══
function syrup(x, y, s, o) {
  o = o || {}; var out = "", bt = [[-38, 0], [-40, -120], [-34, -150], [-18, -164], [-16, -178], [16, -178], [18, -164], [34, -150], [40, -120], [38, 0], [30, 6], [-30, 6]];
  out += shadow(4, 6, 50, 7, .25) + '<path d="' + CR(bt, true, .35) + '" fill="url(#spAmber)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += clipTo(bt, '<rect x="-45" y="-128" width="90" height="140" fill="#6a2d08" opacity=".55"/><path d="M-45 -128 h90" stroke="#e8a24a" stroke-width="2" opacity=".6"/>');
  out += '<rect x="-34" y="-112" width="68" height="78" rx="3" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/><rect x="-34" y="-112" width="68" height="16" fill="' + ORANGE + '"/>' +
    txt(0, -100, "SYRUP", 9, "#fff", 800) + txt(0, -80, "خافض حرارة", 10, INK, 800) + txt(0, -64, "120mg / 5ml", 8, "#4a6f8a", 700) + '<path d="M-26 -54 h52 M-26 -47 h40 M-26 -40 h46" stroke="#c9c0ad" stroke-width="2"/>';
  out += line([[-30, -140], [-33, -60], [-31, -8]], "#fff", 4, ' opacity=".45"') + line([[28, -130], [30, -30]], "#ffd9a8", 1.6, ' opacity=".5"');
  var cap = [[-20, -178], [-20, -214], [20, -214], [20, -178]];
  out += '<path d="' + poly(cap) + '" fill="#f4f4f1" stroke="' + INK + '" stroke-width="2"/>' + vol(cap, "khs");
  for (var i = -16; i <= 16; i += 4) out += '<path d="M' + i + ' -210 v28" stroke="#c9c9c2" stroke-width="1.4"/>';
  out += '<path d="M-22 -182 h44" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, out);
}
function spoon(x, y, s, rot, o) {
  o = o || {}; var out = "", bowl = [[0, -14], [26, -16], [44, -8], [48, 0], [44, 8], [26, 16], [0, 14], [-4, 0]];
  out += '<path d="M-4 -5 L-120 -9 Q-128 0 -120 9 L-4 5 Z" fill="#f2f5f7" stroke="' + INK + '" stroke-width="1.8"/>' + line([[-112, -4], [-10, -2]], "#fff", 2, ' opacity=".8"');
  out += '<path d="' + CR(bowl, true) + '" fill="#eef2f4" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="' + CR(bowl.map(function (p) { return [p[0] * .82 + 4, p[1] * .7]; }), true) + '" fill="url(#spSyr)"/>' + line([[8, -5], [30, -6]], "#ffd2a0", 2, ' opacity=".8"');
  [[12, "2.5"], [26, "5"]].forEach(function (m) { out += '<path d="M' + m[0] + ' -15 v5" stroke="#8b949a" stroke-width="1"/>'; });
  if (o.drip) out += '<path d="M44 10 q-2 10 0 ' + (14 + o.drip * 14) + ' q3 -6 0 -' + (14 + o.drip * 14) + '" fill="#e06a2a" stroke="' + INK + '" stroke-width="1"/>';
  return place(x, y, s, out, rot);
}

// ════════ A DIGITAL THERMOMETER (the kind used for children): white body, blue power button, LCD, steel tip ══
function thermo(x, y, s, rot, o) {
  o = o || {}; var out = "", b = [[0, -7], [70, -9], [128, -15], [150, -12], [154, 0], [150, 12], [128, 15], [70, 9], [0, 7]];
  out += '<path d="M-38 -3.5 L0 -5 L0 5 L-38 3.5 Q-44 0 -38 -3.5 Z" fill="url(#khmet)" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<path d="' + CR(b, true, .5) + '" fill="#f6f7f8" stroke="' + INK + '" stroke-width="2"/>' + vol(b, "khs");
  out += '<rect x="78" y="-9" width="44" height="17" rx="3" fill="#bccbbf" stroke="' + INK + '" stroke-width="1.4"/><text x="100" y="5" text-anchor="middle" style="font:700 14px \'DejaVu Sans Mono\',monospace;fill:#1d2a22">' + (o.temp || "39.4") + '</text>';
  out += circ(140, 0, 5.4, "#3d7fc4", 1.4) + circ(138.5, -1.5, 1.6, "#fff", 0, ' opacity=".7"') + line([[10, -4], [120, -8]], "#fff", 2, ' opacity=".8"');
  return place(x, y, s, out, rot);
}

// ════════ COCOA: the cut pod (thick ridged husk, the white pulp round rows of beans) and chunks of cocoa butter, after
//  the photos ══
function cocoaPod(x, y, s, o) {
  var out = "", husk = [[-150, -6], [-120, -40], [-60, -62], [20, -64], [90, -52], [140, -30], [168, -12], [150, 12], [100, 40], [20, 56], [-60, 50], [-118, 30]];
  var inner = [[-126, -10], [-100, -34], [-50, -50], [20, -52], [84, -42], [130, -22], [138, -8], [110, 14], [60, 30], [0, 36], [-60, 30], [-106, 14]];
  out += shadow(0, 60, 150, 12, .28) + solid(husk, "#e8a33c", 2.4) + '<path d="' + CR(husk.slice(5, 12), false) + '" stroke="#b5641c" stroke-width="10" fill="none" opacity=".35"/>';
  for (var i = 0; i < 7; i++) out += line([[-130 + i * 40, 20 + Math.sin(i) * 8], [-110 + i * 40, 40]], "#b5641c", 1.6, ' opacity=".6"');
  out += '<path d="' + CR(inner, true) + '" fill="#f7efe6" stroke="' + INK + '" stroke-width="1.8"/>' + vol(inner, "khin");
  for (var r = 0; r < 3; r++) for (var j = 0; j < 8; j++) { var bx = -104 + j * 28 + r * 10, by = -34 + r * 22, bean = [[bx - 15, by + 2], [bx - 8, by - 10], [bx + 6, by - 12], [bx + 15, by - 3], [bx + 12, by + 8], [bx - 2, by + 11], [bx - 12, by + 9]];
    out += line([[bx - 12, by - 6], [bx + 4, by - 16], [bx + 18, by - 10]], "#fff", 1, ' opacity=".7"');
    out += solid(bean, "#efe2d4", 1.5, "khv") + line([[bx - 8, by - 4], [bx + 6, by - 8]], "#fff", 1.6, ' opacity=".8"') + line([[bx - 12, by + 6], [bx + 10, by + 4]], "#cdb8a2", 1, ' opacity=".8"'); }
  out += line([[-60, -56], [40, -60], [120, -40]], "#ffd27a", 3, ' opacity=".7"');
  return place(x, y, s || 1, out);
}
function butterChunk(x, y, s, rot, seed) {
  seed = seed || 1; var out = "", c = [], n = 7, i;
  for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 40 * (.7 + rnd(seed * 9 + i) * .45); c.push([Math.cos(a) * r * 1.3, Math.sin(a) * r]); }
  out += shadow(6, 36, 56, 8, .22) + '<path d="' + poly(c) + '" fill="url(#spButter)" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  out += '<path d="' + poly([c[4], c[5], c[6], [6, 4]]) + '" fill="#fffbe6" opacity=".7"/><path d="' + poly([c[0], c[1], c[2], [6, 4]]) + '" fill="#c9ae6e" opacity=".45"/>';
  out += line([c[5], [6, 4], c[1]], "#bfa266", 1.2, ' opacity=".8"') + '<path d="' + poly(c) + '" fill="#000" filter="url(#khsol)"/>';
  for (i = 0; i < 4; i++) out += '<path d="M' + f(-20 + rnd(seed + i) * 40) + ' ' + f(-14 + rnd(seed * 3 + i) * 26) + ' q6 -4 12 0" stroke="#d4bb7c" stroke-width="1" fill="none"/>';
  return place(x, y, s, out, rot);
}

// ════════ CHOCOLATE: a milk-chocolate bar of 3 × 4 bevelled squares in torn paper and crinkled foil; o.melt softens the
//  squares and drips; and the back pocket of a pair of jeans it melts in (twill, double orange stitching, rivets) ══
function chocBar(x, y, s, rot, o) {
  o = o || {}; var out = "", m = clamp(o.melt || 0), W = 150, H = 200, i, j;
  out += shadow(W / 2 + 6, H + 8, W * .6, 10, .25);
  out += '<path d="M-6 ' + (H * .55) + ' L' + (W + 6) + ' ' + (H * .5) + ' L' + (W + 8) + ' ' + (H + 6) + ' L-8 ' + (H + 6) + ' Z" fill="url(#spFoil)" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<path d="M-10 ' + (H * .62) + ' l20 -8 l16 10 l18 -9 l20 8 l22 -10 l20 9 l24 -8 l24 6 L' + (W + 10) + ' ' + (H + 10) + ' L-10 ' + (H + 10) + ' Z" fill="#7a2230" stroke="' + INK + '" stroke-width="1.8"/>' +
    txt(W / 2, H * .86, "CHOCO", 22, "#f1d9a8", 900) + '<path d="M10 ' + (H * .7) + ' h' + (W - 20) + '" stroke="#d6b26a" stroke-width="2"/>';
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { var sx = 6 + i * 47, sy = 4 + j * 38, sw = 44, sh = 35, dr = m * (j + 1) * 4, sq = [[sx, sy + dr * .3], [sx + sw, sy + dr * .2], [sx + sw + m * 3, sy + sh + dr], [sx - m * 2, sy + sh + dr * 1.2]];
    out += '<path d="' + poly(sq) + '" fill="url(#spChoc)" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
    out += '<path d="' + poly([[sx + 5, sy + 5 + dr * .3], [sx + sw - 5, sy + 5 + dr * .2], [sx + sw - 5, sy + sh - 5 + dr], [sx + 5, sy + sh - 5 + dr]]) + '" fill="#7a4a2c" stroke="#3a1f10" stroke-width=".8"/>';
    out += line([[sx + 3, sy + 3 + dr * .3], [sx + sw - 3, sy + 3]], "#b07a54", 1.4) + line([[sx + 6, sy + 8 + dr * .3], [sx + 20, sy + 7]], "#d8a882", 1.4, ' opacity="' + f(.7 - m * .4) + '"'); }
  if (m > 0) for (i = 0; i < 4; i++) { var dx = 18 + i * 38, dl = 10 + m * (20 + rnd(i) * 30); out += '<path d="M' + (dx - 6) + ' 118 q6 ' + f(dl) + ' 6 ' + f(dl) + ' q6 0 6 -' + f(dl) + ' Z" fill="#5a331c" stroke="' + INK + '" stroke-width="1.3"/>' + line([[dx - 2, 122], [dx - 1, 118 + dl * .8]], "#a8724c", 1.2); }
  return place(x, y, s, out, rot);
}
function jeansPocket(x, y, s, o) {
  o = o || {}; var out = "", m = clamp(o.melt || 0), pk = [[-120, -110], [120, -110], [116, 90], [0, 150], [-116, 90]];
  out += '<rect x="-220" y="-260" width="440" height="560" fill="url(#spTwill)"/><rect x="-220" y="-260" width="440" height="560" fill="url(#khs)"/>';
  out += '<path d="M-220 -200 C-60 -230 60 -230 220 -200" stroke="#2c4366" stroke-width="40" fill="none" opacity=".35"/><path d="M-220 -200 C-60 -230 60 -230 220 -200" stroke="#d98a2b" stroke-width="1.6" fill="none" stroke-dasharray="6 4"/>';
  out += chocBar(-70, -200, .95, -6, { melt: m });
  out += '<path d="' + poly(pk) + '" fill="url(#spTwill)" stroke="' + INK + '" stroke-width="2.2"/><path d="' + poly(pk) + '" fill="url(#khs)"/>';
  [6, 14].forEach(function (d) { out += '<path d="' + poly(pk.map(function (p) { return [p[0] * (1 - d / 130), p[1] * (1 - d / 150) + d * .1]; })) + '" fill="none" stroke="#e09a36" stroke-width="1.6" stroke-dasharray="5 3.5"/>'; });
  out += '<path d="M-78 -40 C-40 -10 40 -10 78 -40 M-78 -26 C-40 4 40 4 78 -26" stroke="#e09a36" stroke-width="1.6" fill="none" stroke-dasharray="5 3.5"/>';
  [[-116, -104], [116, -104]].forEach(function (r) { out += circ(r[0], r[1], 6, "#b88a3a", 1.6) + circ(r[0] - 1.5, r[1] - 1.5, 2, "#f3d58a"); });
  if (m > 0) out += '<path d="M-60 -110 C-70 -40 -30 ' + f(20 + m * 60) + ' 10 ' + f(30 + m * 70) + ' C40 ' + f(20 + m * 50) + ' 50 -40 40 -110 Z" fill="#3b2412" opacity="' + f(.25 + m * .35) + '" filter="url(#spSm2)"/>';
  out += line([[-114, -106], [114, -106]], "#2c4366", 2.4);
  return place(x, y, s, out);
}

// ════════ THE RECTUM AND ANAL CANAL, CORONAL SECTION (after the medical illustration in refs/SOURCES.md): the ampulla with
//  its three transverse folds, the wall in layers (mucosa, submucosa with its venous plexus, the muscle coat), the levator
//  ani slanting down to the canal, the ischioanal fat under it, the internal and external sphincters, the anal columns
//  ending on the dentate line, the perianal skin, the ischial tuberosities cut at the sides. Veins: superior rectal (up
//  the middle, to the liver), middle and inferior rectal (out to the sides, to the heart).
//  Local units: 0 at the centre line, y from -10 (top of the cut) to 520 (anal verge); 30 units ≈ 1 cm.
//  o.hl "sup" | "low" | "both": light those veins (sup orange, low blue) · o.drug 0..1: the melted drug spread on the lower
//  wall, specks going into the veins · o.supp {y, rot, melt, glow}: a suppository in the lumen · o.crop: draw only the canal ══
var RY = [-10, 40, 100, 160, 220, 280, 330, 368, 398], RHW = [86, 102, 120, 128, 122, 104, 80, 60, 50];
function rhw(y) { if (y <= RY[0]) return RHW[0]; for (var i = 0; i < RY.length - 1; i++) if (y <= RY[i + 1]) { var k = (y - RY[i]) / (RY[i + 1] - RY[i]); k = k * k * (3 - 2 * k); return lerp(RHW[i], RHW[i + 1], k); } return RHW[RHW.length - 1]; }
function side(fn, y0, y1, sd, n) { var p = []; n = n || 24; for (var i = 0; i <= n; i++) { var y = lerp(y0, y1, i / n); p.push([sd * fn(y), y]); } return p; }
function band(fo, fi, y0, y1, sd) { return side(fo, y0, y1, sd).concat(side(fi, y0, y1, sd).reverse()); }
function rectumCut(x, y, s, o) {
  o = o || {}; var out = "", t = now(), i, j, hl = o.hl || "";
  var block = [[-200, -12], [200, -12], [200, 452], [150, 470], [90, 488], [48, 500], [28, 516], [-28, 516], [-48, 500], [-90, 488], [-150, 470], [-200, 452]];
  out += '<path d="' + poly(block) + '" fill="#f3e2c4" stroke="' + INK + '" stroke-width="2.2"/>';
  var inner = "";
  // pelvic fat above the levator: soft lobules; ischioanal fat below it: plump yellow lobules
  for (i = 0; i < 46; i++) { var fx = (rnd(i * 3) - .5) * 400, fy = -10 + rnd(i * 7) * 300; if (Math.abs(fx) < rhw(fy) + 6) continue; inner += '<ellipse cx="' + f(fx) + '" cy="' + f(fy) + '" rx="' + f(12 + rnd(i) * 10) + '" ry="' + f(9 + rnd(i * 2) * 8) + '" fill="#f6e7c4" stroke="#e2c98e" stroke-width="1"/>'; }
  [-1, 1].forEach(function (sd) {
    for (i = 0; i < 40; i++) { var u = rnd(i * 11 + (sd > 0 ? 3 : 0)), v = rnd(i * 17 + (sd > 0 ? 5 : 1)), lx = sd * (70 + u * 130), ly = 360 + v * 100 - u * 50 * 0 + (1 - u) * 20;
      if (ly < 230 + (200 - Math.abs(lx)) * 0.9 - 40) continue; inner += '<ellipse cx="' + f(lx) + '" cy="' + f(ly) + '" rx="' + f(8 + rnd(i) * 7) + '" ry="' + f(6 + rnd(i * 5) * 6) + '" fill="' + FAT + '" stroke="' + FATD + '" stroke-width="1.1"/><ellipse cx="' + f(lx - 2) + '" cy="' + f(ly - 2) + '" rx="3" ry="2" fill="#fff6d0" opacity=".8"/>'; }
    // the ischial tuberosity, cut: cortical rim, spongy bone; the obturator internus on it
    var bone = [[sd * 168, 300], [sd * 196, 296], [sd * 214, 330], [sd * 210, 380], [sd * 186, 396], [sd * 164, 372], [sd * 160, 330]];
    inner += solid(bone, "#efe6d2", 2) + clipTo(bone, (function () { var d = ""; for (var k = 0; k < 26; k++) d += circ(sd * (166 + rnd(k * 3) * 44), 302 + rnd(k * 5) * 92, 2 + rnd(k) * 3, "none", 0, ' stroke="#c9b48c" stroke-width="1.2"'); return d; })());
    inner += solid([[sd * 160, 120], [sd * 200, 110], [sd * 205, 290], [sd * 166, 300], [sd * 150, 220]], "#c4685c", 1.8);
    for (i = 0; i < 9; i++) inner += line([[sd * (158 + i * 4), 130 + i * 6], [sd * (160 + i * 4.4), 290]], "#9e4a40", 1, ' opacity=".6"');
    // the levator ani, a muscular sheet slanting down to the canal, with its fibres
    var lev = [[sd * 200, 150], [sd * 200, 182], [sd * (rhw(372) + 2), 392], [sd * (rhw(360) + 2), 360]];
    inner += solid(lev, MUSC, 2.2);
    for (i = 1; i < 8; i++) { var k = i / 8; inner += line([[sd * 200, lerp(150, 182, k)], [sd * (rhw(360 + k * 30) + 4), lerp(360, 392, k)]], MUSCD, 1, ' opacity=".7"'); }
    // skin of the buttock, curving into the canal
    var sk = sd < 0 ? [[-200, 446], [-150, 464], [-90, 482], [-48, 494], [-30, 508], [-28, 516], [-200, 470]] : [[200, 446], [150, 464], [90, 482], [48, 494], [30, 508], [28, 516], [200, 470]];
    inner += '<path d="' + poly(sk) + '" fill="#e3ab8d" stroke="' + INK + '" stroke-width="1.4"/>' + line(sk.slice(0, 6), "#c88468", 3, ' opacity=".6"');
  });
  out += clipTo(block, inner);
  // the wall of the rectum: muscle coat outside, submucosa, mucosa; the lumen with the back wall seen through it
  function fo(y) { return rhw(y); } function fm(y) { return rhw(y) - 17; } function fs(y) { return rhw(y) - 29; } function fl(y) { return rhw(y) - 37; }
  var wallG = "";
  [-1, 1].forEach(function (sd) {
    wallG += '<path d="' + poly(band(fo, fm, -12, 398, sd)) + '" fill="' + MUSC + '"/>';
    for (i = 0; i < 26; i++) { var yy = -6 + i * 15.5; wallG += line([[sd * fo(yy), yy], [sd * fm(yy + 3), yy + 3]], MUSCD, 1.2, ' opacity=".75"'); }
    wallG += '<path d="' + poly(band(fm, fs, -12, 398, sd)) + '" fill="#f1c3b4"/>';
    wallG += '<path d="' + poly(band(fs, fl, -12, 398, sd)) + '" fill="' + MUC + '"/>';
  });
  out += wallG;
  // the canal: internal sphincter (the thickened circular muscle), external sphincter (striated, three parts), anoderm
  [-1, 1].forEach(function (sd) {
    var isp = [[sd * 14, 396], [sd * 46, 392], [sd * 50, 440], [sd * 40, 486], [sd * 22, 492], [sd * 13, 460]];
    out += solid(isp, "#d98c7d", 1.8); for (i = 0; i < 7; i++) out += line([[sd * (17 + i * 4.4), 398], [sd * (16 + i * 3.4), 486]], "#b56a5c", .9, ' opacity=".7"');
    [[394, 432], [436, 470], [474, 500]].forEach(function (r, k) { var ex = [[sd * 50, r[0]], [sd * (82 - k * 4), r[0] - 4], [sd * (90 - k * 6), (r[0] + r[1]) / 2], [sd * (78 - k * 8), r[1]], [sd * (44 - k * 4), r[1] - 2]];
      out += solid(ex, "#b94a43", 1.6); for (var q = r[0] + 4; q < r[1] - 2; q += 4) out += line([[sd * 52, q], [sd * (84 - k * 6), q - 1]], "#8c3530", .9, ' opacity=".8"'); });
  });
  // the lumen, its back wall in light pink, rugae, the three transverse folds
  var lum = side(fl, -12, 398, -1).concat([[-14, 400], [-12, 440], [-10, 490], [-22, 516], [22, 516], [10, 490], [12, 440], [14, 400]]).concat(side(fl, 398, -12, 1));
  var lin = '<rect x="-140" y="-20" width="280" height="560" fill="url(#spMucIn)"/>';
  for (i = 0; i < 22; i++) { var rx0 = -90 + i * 8.5; lin += '<path d="M' + f(rx0) + ' -12 C' + f(rx0 + 6) + ' 100 ' + f(rx0 - 6) + ' 250 ' + f(rx0 * .2) + ' 398" stroke="#d98680" stroke-width="1.3" fill="none" opacity=".45"/>'; }
  [[110, -1], [178, 1], [246, -1]].forEach(function (h) { var sd = h[1], yy = h[0], w = fl(yy), fold = [[sd * w, yy - 14], [sd * (w * .1), yy - 4], [sd * (-w * .15), yy + 4], [sd * (w * .1), yy + 12], [sd * w, yy + 16]];
    lin += '<path d="' + CR(fold, true, .6) + '" fill="#e79b96" stroke="#9c4c48" stroke-width="1.6"/>' + vol(fold, "khs") + line([[sd * w * .9, yy - 8], [sd * w * .15, yy - 2]], "#fde2dc", 2, ' opacity=".8"'); });
  // anal columns and the dentate line
  for (i = -2; i <= 2; i++) lin += line([[i * 4.6, 398], [i * 4.2, 438]], "#b6625d", 2.4) + line([[i * 4.6 - 1, 400], [i * 4.2 - 1, 434]], "#f6c9c2", 1);
  lin += '<path d="M-14 440 l3.5 -5 l3.5 5 l3.5 -5 l3.5 5 l3.5 -5 l3.5 5 l3.5 -5 l3.5 5" stroke="#8a3a36" stroke-width="1.4" fill="none"/>';
  lin += '<rect x="-30" y="444" width="60" height="80" fill="#e8b49c" opacity=".7"/>';
  out += clipTo(lum, lin) + '<path d="' + CR(lum, true, .6) + '" fill="none" stroke="#8e3a33" stroke-width="1.6"/>';
  // veins. submucosal plexus along both walls (little loops), the anal cushions at the top of the canal
  var vc = function (k) { return hl === "sup" && k === "sup" || hl === "both" && k === "sup" ? "#e2702e" : (hl === "low" || hl === "both") && k === "low" ? "#2f6fd0" : VEIN; };
  var plex = "";
  [-1, 1].forEach(function (sd) {
    for (i = 0; i < 26; i++) { var yy = 4 + i * 15; var xv = sd * (fs(yy) + 6); plex += '<path d="M' + f(xv) + ' ' + f(yy) + ' q' + f(sd * 6) + ' 6 0 12" stroke="' + vc(yy < 300 ? "sup" : "low") + '" stroke-width="2.2" fill="none" opacity=".9"/>'; }
    plex += '<ellipse cx="' + (sd * 20) + '" cy="404" rx="9" ry="14" fill="#6f7fb8" stroke="' + INK + '" stroke-width="1.2" opacity=".85"/>';
  });
  out += plex;
  // superior rectal vein: gathers the upper plexus and climbs out of the top of the cut (to the liver)
  var sup = vc("sup"), low = vc("low"), gl = function (c, w) { return ' stroke="' + c + '" stroke-width="' + w + '"'; };
  [-1, 1].forEach(function (sd) { out += '<path d="M' + f(sd * (fs(240) + 6)) + ' 240 C' + f(sd * (fs(150) + 2)) + ' 150 ' + f(sd * 70) + ' 60 ' + f(sd * 30) + ' -4"' + gl(sup, 4) + ' fill="none" stroke-linecap="round"/>'; });
  out += '<path d="M-30 -4 Q0 -10 30 -4 M0 -8 V-40"' + gl(sup, 6) + ' fill="none" stroke-linecap="round"/>';
  // middle rectal veins: out over the levator; inferior rectal veins: out through the ischioanal fat (to the heart)
  [-1, 1].forEach(function (sd) {
    out += '<path d="M' + f(sd * (fs(320) + 4)) + ' 320 C' + f(sd * 120) + ' 300 ' + f(sd * 150) + ' 250 ' + f(sd * 210) + ' 236"' + gl(low, 4.4) + ' fill="none" stroke-linecap="round"/>';
    out += '<path d="M' + f(sd * 36) + ' 452 C' + f(sd * 90) + ' 452 ' + f(sd * 130) + ' 420 ' + f(sd * 210) + ' 414"' + gl(low, 4) + ' fill="none" stroke-linecap="round"/>';
    out += '<path d="M' + f(sd * 36) + ' 458 C' + f(sd * 92) + ' 462 ' + f(sd * 132) + ' 430 ' + f(sd * 210) + ' 424"' + gl(ART, 2) + ' fill="none" opacity=".8"/>';
  });
  if (hl) { if (hl === "sup" || hl === "both") out += '<path d="M0 -8 V-40" stroke="' + sup + '" stroke-width="14" opacity=".25" filter="url(#spSm2)"/>';
    if (hl === "low" || hl === "both") [-1, 1].forEach(function (sd) { out += '<path d="M' + f(sd * 36) + ' 452 C' + f(sd * 90) + ' 452 ' + f(sd * 130) + ' 420 ' + f(sd * 210) + ' 414" stroke="' + low + '" stroke-width="12" fill="none" opacity=".25" filter="url(#spSm2)"/>'; }); }
  // the drug: a film of melted fat on the lower wall with orange specks, some moving into the veins
  if (o.drug) { var dk = clamp(o.drug), dd = "";
    for (i = 0; i < 60; i++) { var sd = i % 2 ? 1 : -1, yy = 250 + rnd(i * 3) * 150, xx = sd * (fl(yy) - 3 - rnd(i * 5) * 10 * dk), ph = (t * .35 + rnd(i * 7)) % 1;
      var into = ph > .5 && dk > .5; if (into) xx = sd * (fl(yy) + (ph - .5) * 2 * 28);
      dd += circ(xx, yy, 1.6 + rnd(i) * 1.6, ORANGE, 0, ' opacity="' + f(dk * (into ? 1 - (ph - .5) * 1.4 : .9)) + '"'); }
    [-1, 1].forEach(function (sd) { var film = side(fl, 250, 398, sd).concat(side(function (y) { return fl(y) - 8 * dk; }, 398, 250, sd)); dd = '<path d="' + poly(film) + '" fill="#f4e2a8" opacity="' + f(.85 * dk) + '" stroke="#c9a64e" stroke-width="1"/>' + dd; });
    out += dd; }
  if (o.supp) { var S = o.supp; out += supp(S.x || 0, S.y, S.s || .92, S.rot == null ? -90 : S.rot, { melt: S.melt, glow: S.glow, noShadow: 1, noPuddle: 1 });
    if (S.melt) for (i = 0; i < 7; i++) { var dy0 = S.y + 6 + i * 9, dl = 10 + S.melt * 40 * rnd(i * 3 + 1); out += '<path d="M' + f(-10 + rnd(i) * 20) + ' ' + f(dy0) + ' q' + f((rnd(i * 5) - .5) * 30) + ' ' + f(dl * .5) + ' ' + f((rnd(i * 7) - .5) * 50) + ' ' + f(dl) + '" stroke="#f4e2a8" stroke-width="' + f(4 + S.melt * 4) + '" fill="none" stroke-linecap="round" opacity=".9"/>'; } }
  out += '<path d="' + poly(block) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.crop) return place(x, y, s, clipD(poly(o.crop), out));
  return place(x, y, s, out);
}

// ════════ THE ROUTES (panels 13–14): the trunk from the front, every organ traced from real anatomical plates —
//  heart, great vessels and lungs from Gray's fig. 490; liver, stomach, spleen, pancreas, duodenum, colon frame, small
//  bowel, rectum and the portal tributaries (splenic, superior and inferior mesenteric veins) from Gray's fig. 591; the
//  torso outline after fig. 1220; the inferior vena cava and the iliac veins placed by the venous anatomy (SOURCES.md).
//  It lives: the lungs breathe, the diaphragm moves, the heart beats, the bowel loops creep, blood corpuscles stream in
//  the veins. o.path "oral" | "rectal" | "upper" sends glowing medicine specks along that route: "oral" down the
//  gullet, through the stomach and the bowel, up the portal vein into the liver (half of them burst there), on to the
//  heart; "rectal" from the lower rectum by the middle rectal vein, the internal and common iliac veins, up the cava
//  straight into the right atrium; "upper" from the upper rectum up the inferior mesenteric vein to the liver.
//  o.focus fades what is not on the route. Local units: x ±185, y −215 (neck) .. 600 (groin) ══
function m1(p) { return [(p[0] - 300) * .52, (p[1] - 560) * .52 + 130]; }            // Gray 490 pixels → local
function m2(p) { return [(p[0] - 245) * .68, (p[1] - 30) * .58 + 100]; }             // Gray 591 pixels → local
function M1(a) { return a.map(m1); } function M2(a) { return a.map(m2); }
var P_ORAL = [[2, -205], [3, -150], [8, -90], [16, -20], [28, 60], [40, 100]].concat(M2([[318, 68], [370, 100], [405, 150], [380, 205], [320, 228], [262, 232], [214, 222], [182, 250], [170, 300], [196, 350], [240, 380], [262, 410], [238, 430], [218, 400], [222, 330], [221, 262], [198, 220], [170, 186], [120, 150], [80, 120]])).concat([[-60, 130], [-38, 118], [-38, 92]]).concat(M1([[222, 430], [250, 400], [320, 420], [380, 440]])),
    P_RECT = [[0, 545], [-6, 528], [-26, 516], [-52, 500], [-68, 474], [-56, 444], [-34, 414], [-24, 398], [-22, 330], [-22, 260], [-26, 200], [-31, 150], [-36, 112], [-38, 92]].concat(M1([[222, 430], [250, 400], [320, 420], [380, 440]])),
    P_UP = [[4, 530], [18, 500], [34, 478]].concat(M2([[322, 650], [335, 560], [347, 450], [345, 340], [322, 292], [282, 280], [221, 262], [198, 220], [170, 186], [120, 150], [80, 120]]));
function pathLen(P) { var L = 0, a = [0]; for (var i = 1; i < P.length; i++) { L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); a.push(L); } return { L: L, a: a }; }
function atLen(P, d) { var pl = pathLen(P), D = d * pl.L; for (var i = 1; i < P.length; i++) if (pl.a[i] >= D) { var k = (D - pl.a[i - 1]) / (pl.a[i] - pl.a[i - 1] || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } return P[P.length - 1]; }
function tube(pts, w, fill, ex) { var d = CR(pts, false); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/><path d="' + d + '" stroke="' + fill + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/><path d="' + d + '" stroke="#fff" stroke-width="' + f(w * .28) + '" fill="none" stroke-linecap="round" opacity=".35" transform="translate(' + f(-w * .18) + ' ' + f(-w * .18) + ')"' + (ex || '') + '/>'; }
function vein(pts, w, col, ex) { var d = CR(pts, false); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.6) + '" fill="none" stroke-linecap="round"' + (ex || '') + '/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"' + (ex || '') + '/><path d="' + d + '" stroke="#fff" stroke-width="' + f(Math.max(1, w * .22)) + '" fill="none" stroke-linecap="round" opacity=".4" transform="translate(' + f(-w * .2) + ' ' + f(-w * .15) + ')"' + (ex || '') + '/>'; }
function cells(P, n, t, sp, col, r, seed) { var o = ""; for (var i = 0; i < n; i++) { var u = (t * sp + rnd(i + seed) ) % 1, p = atLen(P, u); o += '<ellipse cx="' + f(p[0] + (rnd(i * 3 + seed) - .5) * 3) + '" cy="' + f(p[1]) + '" rx="' + f(r) + '" ry="' + f(r * .62) + '" fill="' + col + '" opacity=".85"/>'; } return o; }
function routes(x, y, s, o) {
  o = o || {}; var out = "", t = now(), i, j, paths = (o.path || "").split(",");
  var br = Math.sin(t * Math.PI * 2 / 4.2), ph = (t * 1.2) % 1, hb = ph < .12 ? Math.sin(ph / .12 * Math.PI) : ph < .3 ? .45 * Math.sin((ph - .12) / .18 * Math.PI) : 0;
  var foc = o.focus || paths[0], dim = function (k) { return foc && k.indexOf(foc) < 0 ? ' opacity=".55"' : ''; };
  // the torso (after Gray 1220): neck, trapezius, shoulders cut round, flanks, waist, hips, groin
  var body = [[-44, -215], [-40, -168], [-96, -150], [-160, -128], [-186, -96], [-184, -40], [-168, 30], [-160, 120], [-150, 210], [-138, 300], [-146, 380], [-164, 450], [-160, 530], [-130, 600], [130, 600], [160, 530], [164, 450], [146, 380], [138, 300], [150, 210], [160, 120], [168, 30], [184, -40], [186, -96], [160, -128], [96, -150], [40, -168], [44, -215]];
  out += shadow(0, 610, 170, 14, .25) + solid(body, "#f2d6c4", 2.6, "khs");
  var org = '<path d="' + CR(body, true) + '" fill="#e9c4b0"/>';                     // the cavity, a shade darker
  // the ribs and the hip bones behind, faint
  for (i = 0; i < 9; i++) { var ry = -130 + i * 26, rw = 120 + Math.min(i, 5) * 10; [-1, 1].forEach(function (sd) { org += line([[sd * 12, ry], [sd * rw * .55, ry + 8 + i * 2], [sd * rw, ry + 30 + i * 4], [sd * (rw + 12), ry + 60 + i * 5]], "#d8b9a2", 6, ' opacity=".7"'); }); }
  [-1, 1].forEach(function (sd) { org += solid([[sd * 30, 470], [sd * 90, 420], [sd * 150, 410], [sd * 156, 450], [sd * 120, 520], [sd * 70, 560], [sd * 36, 540]], "#eadac6", 1.2, "khs").replace(/<path/g, '<path opacity=".6"'); });
  org += solid([[-24, 440], [24, 440], [30, 500], [0, 540], [-30, 500]], "#e8d6bf", 1.2, "khs");   // the sacrum
  // the lungs (Gray 490), breathing: lobes, fissures, the mottled surface
  var lr = M1([[200, 62], [170, 46], [130, 70], [95, 110], [70, 170], [50, 250], [35, 340], [22, 430], [20, 510], [38, 550], [90, 560], [160, 548], [215, 520], [190, 470], [175, 390], [172, 300], [180, 210], [195, 130]]),
      ll = M1([[380, 55], [400, 45], [440, 50], [490, 90], [530, 150], [555, 230], [570, 330], [580, 430], [585, 520], [565, 560], [520, 565], [480, 545], [470, 520], [440, 500], [420, 470], [410, 420], [420, 370], [440, 330], [420, 260], [400, 180], [385, 110]]);
  var lung = '';
  [[lr, [[20, 330], [70, 300], [175, 260]], [[22, 430], [100, 410], [180, 420]]], [ll, [[585, 470], [500, 360], [420, 230]], null]].forEach(function (L, k) {
    lung += solid(L[0], "#e8a9a6", 2.2, "khv") + clipTo(L[0], (function () { var z = ""; for (j = 0; j < 70; j++) { var c = L[0][Math.floor(rnd(j + k * 99) * L[0].length)], cx = lerp(c[0], k ? 70 : -70, rnd(j * 7 + k)), cy = lerp(c[1], 10, rnd(j * 5 + k)); z += '<path d="M' + f(cx) + ' ' + f(cy) + ' l6 -3 l5 4 l-2 6 l-7 1 z" fill="none" stroke="#c98582" stroke-width=".9" opacity=".8"/>'; } return z + hatchBand(L[0].slice(0, 8), 14, .35); })());
    lung += line(M1(L[1]), "#9c5654", 1.8); if (L[2]) lung += line(M1(L[2]), "#9c5654", 1.6); });
  org += G('translate(0 -60) scale(' + f(1 + .012 * br) + ' ' + f(1 + .03 * br) + ') translate(0 60)', lung);
  // the gullet behind, the trachea with its rings
  org += tube([[2, -215], [4, -150], [10, -80], [22, 20], [36, 90], [44, 104]], 13, "#d98f80");
  var tr = M1([[262, 0], [322, 0], [318, 150], [266, 150]]); org += solid(tr, "#eadfcf", 1.6, "khs"); for (i = 0; i < 9; i++) org += line([m1([266, 12 + i * 16]), m1([292, 18 + i * 16]), m1([318, 12 + i * 16])], "#b8a68e", 2);
  // the diaphragm, rising and falling
  org += '<path d="M-168 ' + f(140 + 4 * br) + ' C-120 ' + f(92 + 4 * br) + ' -50 ' + f(96 + 4 * br) + ' 0 ' + f(118 + 4 * br) + ' C50 ' + f(98 + 4 * br) + ' 120 ' + f(92 + 4 * br) + ' 168 ' + f(140 + 4 * br) + '" stroke="#a9675c" stroke-width="5" fill="none" opacity=".8"/>';
  // the colon frame (Gray 591): caecum, ascending, transverse, descending, sigmoid; haustra and the taenia
  var colon = M2([[112, 650], [86, 570], [78, 460], [84, 360], [110, 305], [180, 318], [260, 336], [340, 320], [410, 300], [436, 340], [442, 430], [440, 520], [432, 585], [455, 630], [452, 675], [410, 690], [360, 668], [310, 660], [288, 680]]);
  var cl = tube(colon, 34, "#e8b495"), cs = sample(colon, 7);
  for (i = 1; i < cs.length - 1; i += 2) { var a = Math.atan2(cs[i + 1][1] - cs[i - 1][1], cs[i + 1][0] - cs[i - 1][0]) + Math.PI / 2, w = 16 + Math.sin(t * 2.4 - i * .5) * 1.2; cl += '<path d="M' + f(cs[i][0] - Math.cos(a) * w) + ' ' + f(cs[i][1] - Math.sin(a) * w) + ' Q' + f(cs[i][0] + Math.cos(a - 1.2) * 5) + ' ' + f(cs[i][1] + Math.sin(a - 1.2) * 5) + ' ' + f(cs[i][0] + Math.cos(a) * w) + ' ' + f(cs[i][1] + Math.sin(a) * w) + '" stroke="#b9765c" stroke-width="1.7" fill="none"/>'; }
  cl += line(colon, "#c98a6c", 3, ' opacity=".6"') + solid(M2([[96, 640], [130, 636], [140, 672], [112, 690], [88, 676]]), "#e8b495", 2, "khs");   // the caecum
  cl += solid(M2([[118, 676], [124, 674], [140, 716], [134, 720]]), "#e3a98c", 1.4);                                                        // the appendix
  org += G('', cl, null).replace('<g>', '<g' + dim("oral upper") + '>');
  // the rectum and the anal canal: the end of the route for the suppository
  var rec = [[16, 466], [42, 470], [44, 500], [30, 524], [14, 540], [-12, 540], [-16, 520], [-2, 496]];
  org += solid(rec, "#df9a8e", 2.2, "khv") + line([[30, 480], [22, 510], [4, 534]], "#a8594f", 1.6) + line([[36, 494], [10, 500]], "#b86a5e", 1.2) + line([[28, 512], [0, 516]], "#b86a5e", 1.2);
  org += solid([[-12, 538], [12, 538], [8, 560], [-8, 560]], "#c97d72", 1.8);
  // the small bowel: jejunum and ileum coiled in the frame, creeping
  var sb = "";
  for (i = 0; i < 16; i++) { var cx = -78 + (i % 4) * 52 + (Math.floor(i / 4) % 2) * 22, cy = 300 + Math.floor(i / 4) * 44, wob = Math.sin(t * 2.2 + i * 1.3) * 2.2, rot = rnd(i * 3) * 70 - 35;
    sb += G('translate(' + f(cx) + ' ' + f(cy + wob) + ') rotate(' + f(rot + wob * 2) + ')', '<path d="M-30 -4 C-26 -24 4 -26 10 -10 C16 6 34 4 32 -10" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M-30 -4 C-26 -24 4 -26 10 -10 C16 6 34 4 32 -10" stroke="#f0bfae" stroke-width="13.5" fill="none" stroke-linecap="round"/><path d="M-28 -8 C-22 -20 2 -22 7 -12" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>' + line([[-14, -20], [-12, -14]], "#c47f6d", 1) + line([[16, -4], [18, 2]], "#c47f6d", 1)); }
  org += G('', sb).replace('<g>', '<g' + (foc === "rectal" ? ' opacity=".5"' : '') + '>');
  // the pancreas with its lobules, the duodenum in a C round its head, the spleen
  var pan = M2([[190, 265], [230, 255], [290, 262], [360, 268], [420, 270], [440, 285], [420, 300], [360, 300], [290, 298], [240, 305], [210, 320], [190, 300]]);
  org += solid(pan, "#f0cc96", 1.8, "khs") + clipTo(pan, (function () { var z = ""; for (j = 0; j < 30; j++) { var p = m2([195 + rnd(j) * 240, 262 + rnd(j * 3) * 40]); z += circ(p[0], p[1], 3 + rnd(j * 5) * 2, "none", 0, ' stroke="#c99f5e" stroke-width=".9"'); } return z; })());
  org += tube(M2([[214, 222], [182, 250], [168, 300], [180, 335], [222, 342], [256, 330]]), 15, "#eeb9a2");
  org += solid(M2([[425, 225], [455, 220], [470, 260], [462, 310], [440, 328], [418, 300], [415, 260]]), "#8e4352", 2, "khv") + line(M2([[430, 250], [440, 290]]), "#5e2232", 1.4);
  // the stomach (Gray 591): fundus, body, the pylorus, rugae and the vessels along the curvatures
  var st = M2([[300, 72], [320, 48], [370, 40], [420, 55], [448, 95], [455, 150], [445, 200], [420, 230], [370, 248], [310, 252], [260, 250], [225, 240], [205, 222], [210, 205], [245, 210], [300, 200], [330, 175], [340, 130], [325, 95]]);
  var sg = solid(st, "#e9ab95", 2.2, "khv") + clipTo(st, (function () { var z = ""; for (j = 0; j < 9; j++) z += line(M2([[350 + j * 9, 80 + j * 4], [372 + j * 6, 150 + j * 3], [330 + j * 4, 230]]), "#c07c68", 1.3, ' opacity=".75"'); return z; })());
  sg += line(M2([[440, 140], [430, 200], [380, 236], [300, 244], [230, 232]]), "#3f63a8", 2.2) + line(M2([[330, 110], [320, 170], [280, 202], [220, 212]]), "#3f63a8", 1.8);
  for (i = 0; i < 6; i++) { var q = m2([300 + i * 25, 242 - (i > 3 ? (i - 3) * 6 : 0)]); sg += line([q, [q[0] + 4, q[1] - 14]], "#3f63a8", 1.2); }
  sg += line(M2([[212, 205], [210, 226]]), INK, 2.4);                                          // the pyloric ring
  org += G('', sg).replace('<g>', '<g' + dim("oral") + '>');
  // the liver (Gray 591): right and left lobes, the falciform ligament, the gall bladder under the edge; hatched
  var lv = M2([[22, 88], [45, 70], [90, 55], [130, 45], [160, 20], [200, 10], [250, 15], [285, 35], [320, 60], [336, 96], [300, 140], [270, 160], [240, 185], [215, 205], [190, 230], [160, 250], [110, 272], [60, 268], [35, 240], [22, 190], [15, 130]]);
  var lg = solid(lv, LIV, 2.6, "khv") + clipTo(lv, hatchBand(M2([[20, 140], [40, 230], [100, 270], [170, 248]]), 22, .5) + line(M2([[60, 90], [140, 60], [200, 40]]), LIVL, 5, ' opacity=".45"'));
  lg += line(M2([[232, 18], [226, 90], [214, 160], [212, 205]]), "#5e2219", 1.8) + solid(M2([[150, 248], [168, 244], [180, 270], [168, 286], [150, 278]]), "#7b8a3a", 1.6, "khv");
  org += lg;
  // the heart (Gray 490), beating: ventricles with the coronary vessels, the right auricle, the aorta and its arch, the
  //  pulmonary trunk, the superior vena cava and the left brachiocephalic vein
  var hc = m1([330, 420]), hs = 1 + .045 * hb, hrt = "";
  hrt += vein(M1([[300, 180], [255, 60]]), 9, ART) + vein(M1([[322, 178], [338, 20]]), 8, ART) + vein(M1([[346, 182], [372, 60]]), 8, ART);
  hrt += solid(M1([[198, 108], [234, 108], [236, 330], [200, 336]]), VEIN, 2) + solid(M1([[232, 172], [330, 118], [350, 110], [356, 140], [246, 202]]), VEIN, 1.8) + '<ellipse cx="' + f(m1([216, 108])[0]) + '" cy="' + f(m1([216, 108])[1]) + '" rx="9.4" ry="3" fill="' + VEIND + '" stroke="' + INK + '" stroke-width="1.4"/>';
  hrt += solid(M1([[210, 318], [205, 250], [220, 210], [260, 190], [320, 178], [362, 180], [382, 196], [370, 216], [330, 216], [292, 226], [272, 252], [266, 318]]), "#c8505a", 2, "khv");
  hrt += solid(M1([[270, 322], [275, 260], [300, 235], [332, 228], [356, 246], [356, 292], [336, 318]]), "#6d8fbf", 2, "khv");
  var hv = M1([[215, 330], [200, 380], [205, 440], [230, 485], [300, 505], [380, 512], [440, 500], [456, 450], [446, 390], [420, 345], [380, 322], [330, 318], [280, 316], [250, 320]]);
  hrt += solid(hv, "#c9564c", 2.6, "khv") + line(M1([[360, 330], [372, 400], [400, 460], [430, 500]]), "#f1d6a2", 4, ' opacity=".9"') + line(M1([[360, 330], [372, 400], [400, 460], [430, 500]]), ART, 1.4) + line(M1([[280, 340], [300, 400], [290, 460]]), ART, 1.2) + line(M1([[330, 360], [350, 420], [380, 470]]), VEIN, 1.2);
  hrt += solid(M1([[200, 322], [258, 312], [262, 334], [232, 362], [206, 372]]), "#b54a44", 1.8, "khv") + line(M1([[212, 340], [240, 336]]), "#7a2a24", 1);
  out += clipTo(body, org + G('translate(' + f(hc[0]) + ' ' + f(hc[1]) + ') scale(' + f(hs) + ') translate(' + f(-hc[0]) + ' ' + f(-hc[1]) + ')', hrt));
  // the veins on top, so the routes read: the inferior vena cava (dashed where it runs behind the liver) into the right
  //  atrium, the common, internal and external iliac veins, the middle rectal veins; the aorta beside it; the portal
  //  vein with the splenic, superior and inferior mesenteric veins, the superior rectal vein; the hepatic veins
  var V = "", ivc = [[-24, 398], [-22, 330], [-22, 260], [-26, 206]], ivcB = [[-26, 206], [-31, 150], [-36, 112], [-38, 92]], hep = [[-60, 130], [-38, 118]], hep2 = [[-6, 120], [-34, 112]];
  var vdim = foc === "oral" || foc === "upper" ? ' opacity=".55"' : '', pdim = foc === "rectal" ? ' opacity=".45"' : '';
  V += vein([[0, 100], [2, 200], [4, 300], [6, 390]], 9, ART, ' opacity=".7"') + vein([[6, 390], [40, 450], [76, 600]], 6, ART, ' opacity=".7"') + vein([[6, 390], [-40, 450], [-96, 600]], 6, ART, ' opacity=".7"');
  V += '<g' + vdim + '>' + vein(ivc, 14, VEIN) + '<path d="' + CR(ivcB, false) + '" stroke="' + VEIN + '" stroke-width="13" fill="none" stroke-dasharray="9 5" opacity=".85"/>' +
    vein([[-24, 398], [-60, 444], [-70, 470], [-114, 600]], 10, VEIN) + vein([[-24, 398], [20, 440], [44, 470], [90, 600]], 10, VEIN) +
    vein([[-68, 474], [-56, 500], [-28, 516], [-8, 528]], 6, VEIN) + vein([[44, 472], [40, 500], [22, 522]], 6, VEIN) + vein([[-58, 500], [-32, 540], [-10, 552]], 4, VEIN) + '</g>';
  V += '<g' + pdim + '>' + '<path d="' + CR(hep, false) + '" stroke="' + VEIN + '" stroke-width="7" fill="none" stroke-dasharray="7 4"/><path d="' + CR(hep2, false) + '" stroke="' + VEIN + '" stroke-width="6" fill="none" stroke-dasharray="7 4"/>' +
    vein(M2([[440, 270], [380, 285], [300, 284], [250, 268], [221, 262]]), 7, "#3768b4") + vein(M2([[196, 620], [200, 520], [215, 420], [222, 330], [221, 262]]), 8, "#3768b4") +
    vein(M2([[322, 650], [335, 560], [347, 450], [345, 340], [322, 292], [282, 280]]), 6, "#3768b4") + vein([[34, 478], [18, 500], [6, 526]], 4.5, "#3768b4") +
    vein(M2([[221, 262], [198, 220], [170, 186]]), 11, "#3768b4") + '<path d="' + CR(M2([[170, 186], [120, 150], [80, 120]]), false) + '" stroke="#3768b4" stroke-width="7" fill="none" stroke-dasharray="7 4"/><path d="' + CR(M2([[170, 186], [200, 140], [230, 110]]), false) + '" stroke="#3768b4" stroke-width="6" fill="none" stroke-dasharray="7 4"/>';
  for (i = 0; i < 7; i++) { var b = m2([215 - i * 2, 420 + i * 30]); V += line([b, [b[0] + 18 + rnd(i) * 10, b[1] + 8], [b[0] + 34, b[1] + 22]], "#3768b4", 1.8); b = m2([344 - i, 360 + i * 40]); V += line([b, [b[0] + 14, b[1] + 6], [b[0] + 24, b[1] + 18]], "#3768b4", 1.6); }
  V += '</g>';
  // blood corpuscles streaming in the veins all the time
  V += cells([[-24, 398], [-22, 300], [-26, 206], [-38, 92]], 14, t, .22, "#9fb8e6", 2.6, 1) + cells(M2([[196, 620], [215, 420], [221, 262], [170, 186]]), 10, t, .2, "#9fb8e6", 2.2, 40) + cells([[-114, 600], [-70, 470], [-24, 398]], 6, t, .3, "#9fb8e6", 2.2, 70) + cells([[90, 600], [44, 470], [-24, 398]], 6, t, .3, "#9fb8e6", 2.2, 90);
  out += clipTo(body, V);
  // the medicine on its way: a glowing track with marching dashes, then bright specks; in the liver half of the oral
  //  and upper specks burst into fragments with a flash
  var liv = m2([110, 150]), flash = 0;
  paths.forEach(function (pn) { var P = pn === "oral" ? P_ORAL : pn === "rectal" ? P_RECT : pn === "upper" ? P_UP : null; if (!P) return;
    var col = pn === "rectal" ? "#2f6fd0" : "#e2702e", n = 18, d = CR(P, false), sp = o.speed || .11, pl = pathLen(P).L;
    var lu = 0; for (j = 0; j <= 60; j++) { var q = atLen(P, j / 60); if (Math.hypot(q[0] - liv[0], q[1] - liv[1]) < 24) { lu = j / 60; break; } }
    out += '<path d="' + d + '" stroke="' + col + '" stroke-width="22" fill="none" opacity=".25" stroke-linecap="round" stroke-linejoin="round" filter="url(#spSm6)"/>';
    out += '<path d="' + d + '" stroke="#fff" stroke-width="7" fill="none" opacity=".85" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="12 10" stroke-dashoffset="' + f(-t * 60) + '"/>';
    for (i = 0; i < n; i++) { var u = (t * sp + i / n) % 1, p = atLen(P, u), dead = lu && u > lu && i % 2 === 0;
      if (dead) { var k = (u - lu) / .08; if (k < 1) { flash = Math.max(flash, 1 - k); for (j = 0; j < 6; j++) { var aa = j / 6 * Math.PI * 2 + i; out += circ(p[0] + Math.cos(aa) * k * 14, p[1] + Math.sin(aa) * k * 14, 2.2 * (1 - k * .6), col, 0, ' opacity="' + f(1 - k) + '"'); } out += '<path d="M' + f(p[0] - 9) + ' ' + f(p[1]) + ' L' + f(p[0] + 9) + ' ' + f(p[1]) + ' M' + f(p[0]) + ' ' + f(p[1] - 9) + ' L' + f(p[0]) + ' ' + f(p[1] + 9) + '" stroke="#fff3c4" stroke-width="2.4" opacity="' + f(1 - k) + '"/>'; } continue; }
      var fade = u > .94 ? (1 - u) / .06 : 1;
      out += '<g opacity="' + f(fade) + '">' + circ(p[0], p[1], 9, col, 0, ' opacity=".35" filter="url(#spSm2)"') + circ(p[0], p[1], 5, col, 1.4) + circ(p[0] - 1.6, p[1] - 1.6, 1.6, "#fff", 0, ' opacity=".9"') + '</g>'; }
    if (pn !== "upper") { var hp = m1([330, 420]); out += circ(hp[0], hp[1], 30 + 10 * hb, col, 0, ' opacity="' + f(.18 + .25 * hb) + '" filter="url(#spSm6)"'); } });
  if (flash > 0) out += circ(liv[0], liv[1], 40, "#ffb060", 0, ' opacity="' + f(.35 * flash) + '" filter="url(#spSm6)"');
  return place(x, y, s, out);
}

// ════════ THE WALL UP CLOSE: the lining of the rectum, cut — a row of columnar cells with their nuclei over a bed of
//  capillaries draining into a small vein; melted fat droplets on the surface give off drug specks that pass the cells
//  into the blood. Drawn for a circle of radius r ══
function absorb(x, y, r, o) {
  o = o || {}; var out = "", t = now(), i, k = o.k == null ? 1 : o.k, id = "abs" + Math.round(x * 3 + y);
  var g = '<rect x="-' + r + '" y="-' + r + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#f7d7cf"/>';
  g += '<rect x="-' + r + '" y="-' + r + '" width="' + (2 * r) + '" height="' + (r * .55) + '" fill="#fbeedd"/>';
  var surf = []; for (i = 0; i <= 24; i++) surf.push([-r + i * r / 12, -r * .45 + Math.sin(i * 1.3) * 6]);
  for (i = 0; i < 24; i++) { var a = surf[i], b = surf[i + 1], cell = [a, b, [b[0], b[1] + 52], [a[0], a[1] + 52]];
    g += '<path d="' + poly(cell) + '" fill="#f2b7ab" stroke="#b8706a" stroke-width="1.2"/>' + '<ellipse cx="' + f((a[0] + b[0]) / 2) + '" cy="' + f(a[1] + 34) + '" rx="3.6" ry="6" fill="#7a4a8a" opacity=".85"/>' + line([[a[0] + 1, a[1] + 1], [b[0] - 1, b[1] + 1]], "#fff", 1.4, ' opacity=".7"'); }
  g += line(surf, INK, 2);
  // capillary loops and the vein they drain into
  for (i = 0; i < 6; i++) { var cx = -r + 20 + i * r / 3; g += '<path d="M' + f(cx - 10) + ' ' + f(r * .5) + ' C' + f(cx - 12) + ' ' + f(-r * .05) + ' ' + f(cx + 12) + ' ' + f(-r * .05) + ' ' + f(cx + 10) + ' ' + f(r * .5) + '" stroke="#c8323c" stroke-width="4" fill="none"/><path d="M' + f(cx + 3) + ' ' + f(-r * .02) + ' C' + f(cx + 12) + ' ' + f(r * .1) + ' ' + f(cx + 10) + ' ' + f(r * .3) + ' ' + f(cx + 10) + ' ' + f(r * .5) + '" stroke="#5a5aa8" stroke-width="4" fill="none"/>'; }
  g += '<path d="M-' + r + ' ' + f(r * .58) + ' C-' + f(r * .3) + ' ' + f(r * .5) + ' ' + f(r * .3) + ' ' + f(r * .66) + ' ' + r + ' ' + f(r * .58) + '" stroke="' + INK + '" stroke-width="26" fill="none"/><path d="M-' + r + ' ' + f(r * .58) + ' C-' + f(r * .3) + ' ' + f(r * .5) + ' ' + f(r * .3) + ' ' + f(r * .66) + ' ' + r + ' ' + f(r * .58) + '" stroke="' + VEIN + '" stroke-width="22" fill="none"/>' + line([[-r, r * .53], [r, r * .53]], "#8aa6dc", 3, ' opacity=".7"');
  // droplets and specks
  for (i = 0; i < 4; i++) { var dx = -r * .6 + i * r * .4, dy = -r * .52 + Math.sin(i * 1.3) * 4; g += '<ellipse cx="' + f(dx) + '" cy="' + f(dy) + '" rx="22" ry="11" fill="#f4e2a8" stroke="#b8963e" stroke-width="1.4"/>' + '<ellipse cx="' + f(dx - 6) + '" cy="' + f(dy - 4) + '" rx="7" ry="3" fill="#fff" opacity=".85"/>'; }
  for (i = 0; i < 22; i++) { var u = (t * .25 + rnd(i * 3)) % 1, sx = -r * .7 + rnd(i * 7) * r * 1.4, sy = lerp(-r * .55, r * .56, u * k); if (sy > r * .5) sx += (u - .9) * 60; g += circ(sx, sy, 3, ORANGE, 1, ' opacity="' + f(.95 * k) + '"'); }
  out += '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '</g><circle r="' + r + '" fill="url(#khs)"/><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return place(x, y, 1, out);
}

// ════════ THE RING ROAD: a city from above at three-quarter view — blocks of shaded buildings, streets jammed with cars,
//  and the ring road round it with one car speeding past ══
function car(x, y, rot, col, s) { var b = [[-14, -7], [14, -7], [16, -4], [16, 4], [14, 7], [-14, 7], [-16, 4], [-16, -4]];
  return place(x, y, s || 1, '<path d="' + poly(b) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M2 -5 L9 -5 L9 5 L2 5 Z" fill="#2c3a48"/><path d="M-10 -5 L-5 -5 L-5 5 L-10 5 Z" fill="#2c3a48"/>' + line([[-12, -5], [12, -5]], "#fff", 1, ' opacity=".6"'), rot); }
function ringRoad(x, y, s, o) {
  o = o || {}; var out = "", t = now(), i, j, R = 250, cols = ["#c3203a", "#e8c547", "#4a6f8a", "#f2f2ee", "#5e653a", "#bd552f", "#2a2016"];
  out += '<rect x="-300" y="-300" width="600" height="600" fill="#cfd8b6"/>';
  out += '<rect x="-' + (R + 22) + '" y="-' + (R + 22) + '" width="' + (2 * R + 44) + '" height="' + (2 * R + 44) + '" rx="120" fill="none" stroke="#5c5f63" stroke-width="44"/><rect x="-' + (R + 22) + '" y="-' + (R + 22) + '" width="' + (2 * R + 44) + '" height="' + (2 * R + 44) + '" rx="120" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="12 10"/>';
  out += '<rect x="-' + R + '" y="-' + R + '" width="' + (2 * R) + '" height="' + (2 * R) + '" rx="96" fill="#8f9396"/>';
  for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var bx = -R + 30 + i * 118, by = -R + 30 + j * 118, h = 10 + rnd(i * 4 + j) * 22;
    out += '<rect x="' + bx + '" y="' + by + '" width="86" height="86" fill="#b9b2a2" stroke="' + INK + '" stroke-width="1.2"/>';
    for (var q = 0; q < 4; q++) { var qx = bx + 6 + (q % 2) * 40, qy = by + 6 + Math.floor(q / 2) * 40, hh = h * (.6 + rnd(q + i * 9 + j * 3));
      out += '<path d="M' + qx + ' ' + (qy + 34) + ' l' + f(hh * .5) + ' -' + f(hh * .5) + ' h34 v34 l-' + f(hh * .5) + ' ' + f(hh * .5) + ' Z" fill="#8c8473"/><rect x="' + f(qx + hh * .5) + '" y="' + f(qy - hh * .5) + '" width="34" height="34" fill="' + ["#e6ddc8", "#d9c6a8", "#c9d2d8", "#e2c2a6"][Math.floor(rnd(q * 7 + i + j) * 4)] + '" stroke="' + INK + '" stroke-width="1.2"/>' + line([[qx + hh * .5 + 4, qy - hh * .5 + 4], [qx + hh * .5 + 30, qy - hh * .5 + 4]], "#fff", 1.4, ' opacity=".6"'); } }
  for (i = 0; i < 3; i++) for (j = 0; j < 7; j++) { var rx = -R + 130 + i * 118 - 15, ry = -R + 20 + j * 68; out += car(rx + (j % 2) * 4, ry, 90, cols[(i * 7 + j) % cols.length], .95); out += car(-R + 20 + j * 68, -R + 130 + i * 118 - 15, 0, cols[(i * 5 + j + 2) % cols.length], .95); }
  for (i = 0; i < 8; i++) { var ang = i / 8 * Math.PI * 2; out += '<path d="M' + f(Math.cos(ang) * 40) + ' ' + f(Math.sin(ang) * 40) + ' l4 4" stroke="' + RED + '" stroke-width="3"/>'; }
  var u = (t * .14) % 1, pa = u * Math.PI * 2, px = Math.cos(pa) * (R + 22) * 1.04, py = Math.sin(pa) * (R + 22) * 1.04, cap = function (v) { return Math.max(-(R + 22), Math.min(R + 22, v)); };
  px = cap(px); py = cap(py);
  out += car(px, py, pa * 180 / Math.PI + 90, "#2f6fd0", 1.5);
  for (i = 1; i < 5; i++) { var pb = pa - i * .05; out += circ(cap(Math.cos(pb) * (R + 22) * 1.04), cap(Math.sin(pb) * (R + 22) * 1.04), 6 - i, "#2f6fd0", 0, ' opacity="' + f(.5 - i * .1) + '"'); }
  return place(x, y, s, out);
}

// ════════ THE CANAL AND THE SPHINCTER, side by side for the «blunt end first» fact: a cut of the lower canal with the
//  sphincter ring; the suppository going in tip first (pushed back out) or base first (pushed in) ══
function canal(x, y, s, o) {
  o = o || {}; var out = "", t = now(), blunt = !!o.blunt, sq = .5 + .5 * Math.sin(t * 3), crop = [[-120, 250], [120, 250], [120, 520], [-120, 520]];
  // blunt first: the base went in first, the taper sits in the sphincter, which squeezes it up; tip first: the flat base
  // sits in the sphincter, nothing pushes it in and it slips back out
  var sup = blunt ? { y: 476 - sq * 6, rot: -90, s: 1 } : { y: 368 + sq * 6, rot: 90, s: 1 };
  out += rectumCut(0, 0, 1, { crop: crop, supp: sup });
  [-1, 1].forEach(function (sd) { out += '<path d="M' + (sd * 118) + ' 450 L' + (sd * (64 - sq * 6)) + ' 450" stroke="' + ORANGE + '" stroke-width="6" marker-end="url(#spArr)"/>'; });
  out += blunt ? '<path d="M0 360 V286" stroke="#4f8a3a" stroke-width="8" marker-end="url(#spArrG)"/>' : '<path d="M0 470 V506" stroke="' + RED + '" stroke-width="8" marker-end="url(#spArrR)"/>';
  out += '<path d="' + poly(crop) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  return place(x, y - 250 * s, s, out);
}
// ════════ A VEIN, cut open along its length: the wall in layers, red cells (biconcave discs, face-on and edge-on) and a
//  few white cells flowing; o.drug: orange specks joining the stream ══
function vessel(x, y, s, o) {
  o = o || {}; var out = "", t = now(), i, L = 520, R = 70;
  out += '<rect x="0" y="-' + (R + 18) + '" width="' + L + '" height="' + (2 * R + 36) + '" rx="10" fill="#b9524a" stroke="' + INK + '" stroke-width="2.4"/>';
  for (i = 0; i < 40; i++) out += line([[i * 13, -R - 16], [i * 13 + 6, -R - 2]], "#8e3a33", 1.2) + line([[i * 13, R + 2], [i * 13 + 6, R + 16]], "#8e3a33", 1.2);
  out += '<rect x="0" y="-' + R + '" width="' + L + '" height="' + (2 * R) + '" fill="#f4c7b8"/><rect x="0" y="-' + R + '" width="' + L + '" height="' + (2 * R) + '" fill="url(#khs)"/>';
  for (i = 0; i < 34; i++) { var u = (rnd(i * 3) + t * .12) % 1, cx = u * (L + 60) - 30, cy = (rnd(i * 7) - .5) * (2 * R - 30), edge = rnd(i * 11) < .3, a = rnd(i * 5) * 60 - 30;
    if (edge) out += place(cx, cy, 1, '<rect x="-6" y="-17" width="12" height="34" rx="6" fill="#c8323c" stroke="' + INK + '" stroke-width="1.4"/><path d="M0 -12 V12" stroke="#8e1f28" stroke-width="2"/>', a);
    else out += place(cx, cy, 1, '<circle r="17" fill="#d23a42" stroke="' + INK + '" stroke-width="1.5"/><circle r="8" fill="#a4222c"/><circle r="17" fill="url(#khv)"/><path d="M-10 -9 q6 -5 12 -2" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>', a); }
  [[.3, -20], [.75, 30]].forEach(function (w, k) { var cx = ((w[0] + t * .1) % 1) * L; out += circ(cx, w[1], 20, "#f3eee6", 1.6) + circ(cx - 4, w[1] - 3, 7, "#9a7ab8") + circ(cx + 6, w[1] + 5, 6, "#9a7ab8"); });
  if (o.drug) for (i = 0; i < 18; i++) { var u2 = (rnd(i * 13) + t * .12) % 1; out += circ(u2 * L, (rnd(i * 17) - .5) * 100, 4, ORANGE, 1.2); }
  out = clipTo([[0, -R - 18], [L, -R - 18], [L, R + 18], [0, R + 18]], out) + '<rect x="0" y="-' + (R + 18) + '" width="' + L + '" height="' + (2 * R + 36) + '" rx="10" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  return place(x, y, s, out);
}
// ════════ A TEMPLE WALL with carved, painted reliefs: sandstone blocks, mortar joints, columns of signs (ankh, sun,
//  water, loaf, mouth, reed, basket, eye, the horned viper) cut in sunk relief (shadow on the upper-left inner edge, light
//  on the lower-right), with traces of blue, red and ochre paint, wear and chips ══
function relief(x, y, w, h, o) {
  o = o || {}; var out = "", i, j, cols = ["#2c5f8f", "#a33a2a", "#c08a2a", "#2f7a6a"];
  out += '<rect width="' + w + '" height="' + h + '" fill="#d9bf8c"/>';
  for (j = 0; j * 70 < h; j++) for (i = -1; i * 150 < w; i++) { var bx = i * 150 + (j % 2) * 75, by = j * 70; out += '<rect x="' + bx + '" y="' + by + '" width="148" height="68" fill="' + ["#dcc391", "#d3b783", "#e0c999"][(i + j * 3 + 9) % 3] + '" stroke="#a88a58" stroke-width="2"/>';
    for (var q = 0; q < 6; q++) out += circ(bx + rnd(i * 31 + j * 7 + q) * 148, by + rnd(i * 13 + j * 17 + q) * 68, .8 + rnd(q + i) * 1.6, "#b39463", 0, ' opacity=".6"'); }
  var S = [
    'M0 -14 a6 7 0 1 1 0.1 0 M0 -1 V18 M-9 0 H9',
    'M0 0 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M0 0 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0',
    'M-14 0 l3.5 -4 l3.5 4 l3.5 -4 l3.5 4 l3.5 -4 l3.5 4 l3.5 -4 l3.5 4',
    'M-12 6 Q-12 -8 0 -8 Q12 -8 12 6 Z',
    'M-12 0 Q0 -8 12 0 Q0 8 -12 0 Z',
    'M0 16 C-6 4 -6 -8 2 -16 C4 -6 4 6 0 16 Z',
    'M-12 -4 Q0 12 12 -4 Z',
    'M-13 0 Q0 -9 13 0 Q0 7 -13 0 Z M0 0 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M-6 5 L-9 14',
    'M-14 6 Q-8 -2 0 4 Q8 10 14 2 M12 2 l2 -6 M8 3 l1 -6'];
  for (i = 0; i * 42 + 30 < w; i++) { out += '<path d="M' + (i * 42 + 8) + ' 0 V' + h + '" stroke="#9c7e4c" stroke-width="1.6" opacity=".7"/>';
    for (j = 0; j * 40 + 30 < h; j++) { var k = Math.floor(rnd(i * 19 + j * 7 + (o.seed || 1)) * S.length), cx = i * 42 + 29, cy = j * 40 + 26, col = cols[(i + j * 2) % 4], fillable = k === 1 || k === 3 || k === 4 || k === 5 || k === 6 || k === 7;
      out += '<path d="' + S[k] + '" transform="translate(' + (cx + 1.6) + ' ' + (cy + 1.6) + ')" stroke="#fff3d6" stroke-width="3.4" fill="none" opacity=".7"/>' +
        '<path d="' + S[k] + '" transform="translate(' + cx + ' ' + cy + ')" stroke="#6b5130" stroke-width="3" fill="' + (fillable ? col : "none") + '" fill-opacity=".75" stroke-linecap="round" stroke-linejoin="round"/>'; } }
  out += '<rect width="' + w + '" height="' + h + '" fill="url(#khs)"/>';
  return place(x, y, 1, out);
}
var DEFS3 = '<defs><marker id="spArr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="' + ORANGE + '"/></marker>' +
  '<marker id="spArrG" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#4f8a3a"/></marker>' +
  '<marker id="spArrR" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="' + RED + '"/></marker></defs>';

// ════════ A BED for the child (wooden headboard with posts, a pillow, the mattress and a quilted blanket), and a basin ══
function bed(x, y, s, o) {
  o = o || {}; var out = "";
  out += shadow(0, 10, 300, 14, .25);
  var hb = [[-250, -10], [-250, -230], [-236, -246], [-222, -230], [-222, -190], [222, -190], [222, -230], [236, -246], [250, -230], [250, -10]];
  out += '<path d="' + poly(hb) + '" fill="#a8703f" stroke="' + INK + '" stroke-width="2.2"/><path d="' + poly(hb) + '" fill="url(#khs)"/><path d="' + poly(hb) + '" fill="#000" filter="url(#khsol)"/>' + '<rect x="-210" y="-180" width="420" height="110" rx="6" fill="#bd8550" stroke="' + INK + '" stroke-width="1.8"/>';
  [-236, 236].forEach(function (px) { out += circ(px, -250, 12, "#a8703f", 2) + circ(px - 4, -254, 4, "#e0b07a"); });
  for (var i = 0; i < 6; i++) out += line([[-200 + i * 6, -172], [-205 + i * 70, -66]], "#94602f", 1, ' opacity=".5"');
  var mat = [[-240, -60], [240, -60], [246, 0], [-246, 0]]; out += solid(mat, "#f2efe6", 2);
  return place(x, y, s, out);
}
function blanket(x, y, s) { var bl = [[-246, -96], [-120, -112], [60, -116], [246, -100], [250, 4], [-250, 4]]; var out = solid(bl, "#6f9bb3", 2.2, "khs");
  for (var i = 0; i < 5; i++) out += line([[-230 + i * 110, -104], [-226 + i * 110, 0]], "#527d96", 1.6, ' stroke-dasharray="6 5"');
  out += line([[-246, -84], [246, -88]], "#f2efe6", 10) + line([[-246, -84], [246, -88]], INK, 1.2, ' transform="translate(0 6)"');
  return place(x, y, s, out); }
function basin(x, y, s) { var b = [[-60, -20], [60, -20], [48, 26], [-48, 26]]; return place(x, y, s, shadow(0, 30, 60, 6, .25) + solid(b, "#e7eef0", 2) + '<ellipse cx="0" cy="-20" rx="60" ry="12" fill="#c9d4d8" stroke="' + INK + '" stroke-width="2"/>'); }

return { DEFS: DEFS + DEFS2 + DEFS3, supp: supp, blister: blister, papyrus: papyrus, syrup: syrup, spoon: spoon, thermo: thermo, cocoaPod: cocoaPod, butterChunk: butterChunk,
  chocBar: chocBar, vessel: vessel, relief: relief, jeansPocket: jeansPocket, rectumCut: rectumCut, routes: routes, absorb: absorb, ringRoad: ringRoad, canal: canal, bed: bed, blanket: blanket, basin: basin,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, circ: circ, txt: txt, shadow: shadow,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED, VEIN: VEIN } };
})();
