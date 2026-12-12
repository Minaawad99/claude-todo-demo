/* «الهالات السودا» — the episode's own drawings, in the «اسكتش» hand after «الولادة» (solid fills with volume, the «solid»
   rim filter, ink outline, hatching on the shade side), traced from the reference photos in refs/SOURCES.md: the eye from
   the front (shared with «مكبس الرموش», now with the dark circle and a cut-open window under it), the vein web, the
   orbicularis oculi ring, the skin in a block (under-eye vs cheek), red cells in the vein under a lens, the blue pen under
   a tissue or a blanket, the cold compress, the concealer and the colour wheel.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var DC = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="dch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="dchf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="dcv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="dcs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="dcin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="dcmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="dcmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="dcpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="dccu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="dciris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="dcscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="dcskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="dcfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="dclidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="dcglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="dcsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="dcfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="dcsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="dcblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="dcwide" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter><filter id="dcsoft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<radialGradient id="dcmus" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#c7685a"/><stop offset=".85" stop-color="#a44c40"/><stop offset="1" stop-color="#7e3328"/></radialGradient>' +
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
function clipTo(pts, inner) { var id = "dcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "dcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#dch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'dcv') + ')" stroke="none"/>' + (id === 'dcin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#dcsol)"/>'); }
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
function hairPath(x, y, a0, L, w, bend, blunt) {
  var N = 14, pts = [], a = a0, px = x, py = y, i, b0 = 0;
  if (bend && bend.length) { b0 = bend[1]; bend = bend[0]; }
  for (i = 0; i <= N; i++) { pts.push([px, py]); if (i / N >= b0) a += bend / N / (1 - b0); px += Math.cos(a) * L / N; py += Math.sin(a) * L / N; }
  var lft = [], rgt = [];
  for (i = 0; i <= N; i++) { var p = pts[i], q = pts[Math.min(N, i + 1)], r = pts[Math.max(0, i - 1)], aa = Math.atan2(q[1] - r[1], q[0] - r[0]);
    var ww = w * (blunt ? (1 - .45 * i / N) : Math.pow(1 - i / N, .75)) / 2 + .15; lft.push([p[0] - Math.sin(aa) * ww, p[1] + Math.cos(aa) * ww]); rgt.push([p[0] + Math.sin(aa) * ww, p[1] - Math.cos(aa) * ww]); }
  return { d: CR(lft.concat(rgt.reverse()), true, .6), tip: pts[N], mid: pts[N >> 1], pts: pts };
}
function lashSvg(x, y, a0, L, w, bend, col, blunt, coat) {
  var h = hairPath(x, y, a0, L, w * (coat ? 1.9 : 1), bend, blunt);
  var s = '<path d="' + h.d + '" fill="' + (col || LASH) + '"/>';
  if (!coat) { var hl = hairPath(x, y, a0, L * .8, w * .25, bend && bend.length ? [bend[0] * .8, bend[1] * 1.25] : bend * .8); s += '<path d="' + hl.d + '" fill="' + LASHL + '" opacity=".55" transform="translate(' + f(-Math.sin(a0) * w * .18) + ' ' + f(Math.cos(a0) * w * .18) + ')"/>'; }
  else { for (var k = 1; k < 4; k++) { var p = h.pts[Math.round(k * 14 / 4)]; s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(w * 1.5) + '" ry="' + f(w * 1.1) + '" fill="#120d0a"/>'; } s += '<path d="' + hairPath(x, y, a0, L * .7, w * .5, bend && bend.length ? [bend[0], bend[1] * 1.4] : bend).d + '" fill="#5b5660" opacity=".5"/>'; }
  if (blunt) { var t = h.tip; s += '<circle cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" r="' + f(w * .42) + '" fill="' + ORANGE + '" opacity=".85"/>'; }
  return s;
}

// ════════ 1. THE EYE FROM THE FRONT (after a macro photo): brow, crease, lid fold, sclera with vessels, iris fibres and
//  collarette, pupil, catchlights, caruncle, waterline, upper and lower lashes. o.curl 0 (down, short) .. 1 (curled up),
//  o.gap: fraction of lashes missing, o.broken: fraction of short blunt broken lashes, o.look [dx,dy], o.blink 0..1, o.coat ══
function eyeFront(x, y, s, o) {
  o = o || {}; var t = now(), curl = o.curl == null ? .5 : o.curl, look = o.look || [0, 0], bl = o.blink || 0, out = "";
  var open = 1 - bl;
  var UP = [[-150, 6], [-128, -18], [-96, -44], [-52, -64], [0, -72], [50, -66], [98, -46], [132, -20], [152, 2]].map(function (p) { return [p[0], lerp(4, p[1], open)]; });
  var LO = [[152, 2], [118, 22], [64, 36], [4, 40], [-58, 34], [-112, 22], [-150, 6]];
  var OPEN = UP.concat(LO.slice(1, -1));
  // skin field, soft-edged
  out += '<rect x="-420" y="-520" width="840" height="900" fill="url(#dcskin)"/>';
  if (o.tone) out += '<rect x="-420" y="-520" width="840" height="900" fill="' + o.tone + '" opacity=".55"/>';
  out += underEye(o);
  // the bony socket shade above, and the under-eye fold
  out += '<path d="' + CR([[-230, -40], [-170, -150], [-60, -170], [60, -168], [170, -140], [235, -50]], false) + '" stroke="' + SKIND + '" stroke-width="26" fill="none" opacity=".35" filter="url(#dcsoft)"/>';
  out += line([[-140, 72], [-60, 96], [40, 98], [130, 74]], SKIND, 3, ' opacity=".6"') + line([[-110, 108], [-20, 126], [80, 116]], SKIND, 2, ' opacity=".35"');
  // the brow: an arch of single hairs, dense at the head, thinning to the tail
  out += '<path d="' + CR([[-190,-138],[-120,-178],[0,-196],[110,-186],[190,-150]], false) + '" stroke="#6a5040" stroke-width="26" fill="none" opacity=".35" filter="url(#dcsoft)"/>';
  for (var i = 0; i < 300; i++) { var u = rnd(i * 3.1), v = rnd(i * 7.7) - .5, bx = -190 + u * 380, by = -150 - 40 * Math.sin((u * .92 + .04) * Math.PI) + v * 26 * (1.2 - u * .6) + u * 18;
    var ang = u < .25 ? -1.25 + u * 2 : -.4 + (u - .25) * .5, Lh = 26 - u * 10 + rnd(i) * 8; out += lashSvg(bx, by + 10, ang, Lh, 3.2 - u * 1.2, .25, i % 4 ? BROW : "#5a4434"); }
  // the lid: crease line with a soft shadow band, the lid skin lighter, a little shine on the lid
  var CRS = [[-160, -20], [-120, -78], [-50, -108], [20, -112], [90, -96], [140, -64], [172, -18]];
  out += shape(CRS.concat([[152, 2]]).concat(UP.slice().reverse().slice(1)), LID, 0) + vol(CRS.concat(UP.slice().reverse()), 'dcs');
  out += '<path d="' + CR(CRS, false) + '" stroke="' + LIDD + '" stroke-width="16" fill="none" opacity=".55" filter="url(#dcsoft)"/>' + line(CRS, INK, 2.2) + hatchBand(CRS.map(function (p) { return [p[0], p[1] - 7]; }), 10, .6);
  out += '<ellipse cx="10" cy="-88" rx="40" ry="8" fill="#fff" opacity=".28" filter="url(#dcsoft)"/>';
  // the eyeball: sclera, vessels, iris, pupil, lid shadow on the ball
  var ix = look[0] * 40, iy = -14 + look[1] * 14 + (1 - open) * 20, ball = "";
  ball += '<rect x="-160" y="-90" width="320" height="140" fill="' + SCL + '"/><rect x="-160" y="-90" width="320" height="140" fill="url(#dcscl)"/>';
  for (i = 0; i < 5; i++) { var side = i % 2 ? 1 : -1, sy = -20 + rnd(i + 40) * 50, sx = side * 150; var pts = [[sx, sy]]; for (var j = 1; j < 5; j++) pts.push([sx - side * j * (14 + rnd(i * 9 + j) * 8), sy + (rnd(i * 5 + j) - .5) * 18]); ball += line(pts, "#c4574d", .9 + rnd(i) * .5, ' opacity=".55"'); }
  var g = '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="url(#dciris)"/>';
  for (i = 0; i < 110; i++) { var a = i / 110 * Math.PI * 2 + rnd(i) * .03, r1 = 24 + rnd(i * 2) * 6, r2 = 58 - rnd(i * 3) * 8;
    g += '<path d="M' + f(ix + Math.cos(a) * r1) + ' ' + f(iy + Math.sin(a) * r1) + ' Q' + f(ix + Math.cos(a + .05) * (r1 + r2) / 2) + ' ' + f(iy + Math.sin(a + .05) * (r1 + r2) / 2) + ' ' + f(ix + Math.cos(a) * r2) + ' ' + f(iy + Math.sin(a) * r2) + '" stroke="' + (i % 3 ? IRISL : IRISD) + '" stroke-width="' + (i % 3 ? .9 : .7) + '" opacity="' + (i % 3 ? .55 : .45) + '" fill="none"/>'; }
  var col = []; for (i = 0; i < 28; i++) { var a2 = i / 28 * Math.PI * 2, rr = 34 + (i % 2 ? 4 : -2) + rnd(i + 9) * 3; col.push([ix + Math.cos(a2) * rr, iy + Math.sin(a2) * rr]); }
  g += '<path d="' + CR(col, true, .5) + '" fill="none" stroke="' + IRISD + '" stroke-width="1.4" opacity=".7"/>';
  for (i = 0; i < 12; i++) { var a3 = rnd(i * 11) * 6.28, rc = 40 + rnd(i * 13) * 14; g += '<ellipse cx="' + f(ix + Math.cos(a3) * rc) + '" cy="' + f(iy + Math.sin(a3) * rc) + '" rx="3.2" ry="1.6" transform="rotate(' + f(a3 * 57.3) + ' ' + f(ix + Math.cos(a3) * rc) + ' ' + f(iy + Math.sin(a3) * rc) + ')" fill="' + IRISD + '" opacity=".6"/>'; }
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="62" fill="none" stroke="#24130a" stroke-width="5" opacity=".75"/>';
  var pr = 21 + Math.sin(t * .7) * .8; g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(pr) + '" fill="#100b08"/>';
  g += '<rect x="' + f(ix + 14) + '" y="' + f(iy - 34) + '" width="20" height="15" rx="5" fill="#fff" opacity=".92" transform="rotate(-12 ' + f(ix + 24) + ' ' + f(iy - 26) + ')"/><circle cx="' + f(ix - 22) + '" cy="' + f(iy + 22) + '" r="4" fill="#fff" opacity=".7"/>';
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  ball += g + '<path d="' + CR(UP, false) + '" stroke="url(#dclidsh)" stroke-width="40" fill="none" transform="translate(0 16)"/>';
  // the caruncle and the plica at the inner corner (left), the waterline pink along the lower lid
  ball += shape([[-152, 6], [-140, -8], [-126, -4], [-122, 10], [-134, 18]], "#e58f8d", 1.2) + line([[-118, -10], [-114, 6], [-118, 18]], "#d77a76", 1.2);
  out += clipTo(OPEN, ball);
  out += '<path d="' + CR(LO, false) + '" stroke="' + PINK + '" stroke-width="7" fill="none" opacity=".9"/>' + line(LO.map(function (p) { return [p[0], p[1] + 5]; }), PINKD, 1.4, ' opacity=".7"');
  // lid margins
  out += line(UP, INK, 3.4) + line(LO, INK, 1.8);
  out += line(UP.map(function (p) { return [p[0], p[1] - 6]; }), LIDD, 2, ' opacity=".7"');
  out += underWin(o);
  // lower lashes: short, down and out, sparse
  var LOs = sample(LO, 8);
  for (i = 0; i < 46; i++) { var tt = .06 + i / 46 * .86, p = along(LOs, tt), dir = alongDir(LOs, tt) - Math.PI / 2 + .45 * (tt - .5) * -2; if (rnd(i + 300) < .2) continue;
    out += lashSvg(p[0], p[1] + 3, dir + (rnd(i) - .5) * .25 + Math.PI, 10 + rnd(i * 2) * 12 + (tt < .5 ? 0 : 6), 2.2, (tt - .5) * .6, LASH); }
  // upper lashes: denser and longer to the outer corner (right); curl lifts them up and out
  var UPs = sample(UP, 8), gap = o.gap || 0, broken = o.broken || 0;
  for (i = 0; i < 96; i++) { var t2 = .05 + i / 96 * .93; if (rnd(i + 500) < gap) continue;
    var p2 = along(UPs, t2), nrm = alongDir(UPs, t2) - Math.PI / 2, out2 = (t2 - .35) * .9, Lb = 40 + 34 * Math.sin(Math.min(1, t2 * 1.15) * Math.PI * .85) + rnd(i * 3) * 12;
    var down = Math.PI / 2 + .25 + out2 * .5, upA = nrm + out2 * .6, a4 = lerp(down, upA, curl) + (rnd(i * 7) - .5) * .18, L = Lb * lerp(.62, 1, curl), bend = lerp(-.1, .75, curl) * (t2 > .5 ? 1 : -.6) * (o.straight ? .2 : 1);
    var isBroken = rnd(i + 900) < broken; if (isBroken) L *= .35 + rnd(i) * .25;
    out += lashSvg(p2[0], p2[1] - 1.5, a4, L, 3.1, bend, LASH, isBroken, o.coat); }
  out += hatchBand([[-140, 30], [-60, 50], [40, 52], [120, 34]], 8, .35);
  return place(x, y, s, out);
}

// ════════ 2. THE CURLER FROM THE FRONT (after a real curler): the curved top frame over the lash line, the rubber pad on its

// ════════ THE UNDER-EYE: the dark circle and the cut-open window (traced from the dark-circle photos in refs/SOURCES.md:
//  a crescent under the lower lid, darkest and deepest at the inner corner by the nose (the tear trough), thinning to the
//  outer corner). Local units of eyeFront (eye 300 wide, lower lid y 2..40).
//  o.circle 0..1 strength · o.kind "blood" (blue-purple) | "pig" (brown pigment) | "hollow" (grey shadow of a hollow)
//  o.cut 0..1 the skin opens in a half-moon window · o.layer "veins" | "muscle" | "both" (what the window shows) ══
var CRES = [[-166, 12], [-160, 46], [-128, 88], [-70, 116], [0, 122], [70, 108], [126, 78], [160, 36], [164, 8], [118, 26], [64, 40], [4, 44], [-58, 38], [-112, 26]];
var WIN = [[-150, 30], [-138, 70], [-96, 112], [-20, 136], [60, 130], [122, 100], [152, 56], [148, 30], [110, 46], [60, 56], [0, 60], [-60, 54], [-110, 44]];
var VEIN = "#5b4a8c", VEIND = "#3b2d66", VEINL = "#8a7cc0", DERM = "#e9a9a0", DERMD = "#cf8579";
function underEye(o) {
  var k = o.circle || 0, out = ""; if (k <= 0) return "";
  var col = o.kind === "pig" ? "#6e4228" : o.kind === "hollow" ? "#5a4a48" : "#5d3a66";
  out += '<g filter="url(#dcwide)" opacity="' + f(.62 * k) + '"><path d="' + CR(CRES, true) + '" fill="' + col + '"/></g>';
  // the darkest band right under the lid and the tear trough running down from the inner corner
  out += '<g filter="url(#dcsoft2)" opacity="' + f(.55 * k) + '">' + line([[-150, 30], [-112, 50], [-50, 62], [20, 62], [90, 52], [140, 32]], col, 22) + line([[-150, 34], [-132, 70], [-96, 98]], col, 16) + '</g>';
  if (o.kind === "blood") for (var i = 0; i < 6; i++) { var x0 = -120 + i * 46, pts = [[x0, 52 + rnd(i) * 10]]; for (var j = 1; j < 4; j++) pts.push([x0 + (rnd(i * 7 + j) - .5) * 40, pts[j - 1][1] + 14 + rnd(i * 3 + j) * 10]);
    out += '<g filter="url(#dcsoft)">' + line(pts, VEIND, 3, ' opacity="' + f(.22 * k) + '"') + '</g>'; }
  if (o.kind === "hollow") out += '<g filter="url(#dcsoft2)" opacity="' + f(.5 * k) + '">' + line([[-120, 132], [-30, 150], [80, 140], [140, 112]], "#fff", 18) + '</g>';
  return out;
}
// the vein web under the skin: branching, seeded, thicker trunks along the lid, twigs down to the cheek
function veinWeb(seed, op) {
  var out = "", hi = "", sd = seed * 31;
  function br(x, y, a, L, w, d) { if (d > 4 || w < .9) return; var pts = [[x, y]], n = 5, i, px = x, py = y;
    for (i = 1; i <= n; i++) { a += (rnd(sd++) - .5) * .7; px += Math.cos(a) * L / n; py += Math.sin(a) * L / n; pts.push([px, py]); }
    out += line(pts, VEIND, w + 2.4) + line(pts, VEIN, w); if (w > 3) hi += line(pts.map(function (p) { return [p[0] - .6, p[1] - w * .3]; }), VEINL, w * .3, ' opacity=".7"');
    var m = 1 + (rnd(sd++) > .45 ? 1 : 0); for (i = 0; i < m; i++) { var q = pts[2 + Math.floor(rnd(sd++) * 3)]; br(q[0], q[1], a + (rnd(sd++) > .5 ? 1 : -1) * (.5 + rnd(sd++) * .7), L * (.55 + rnd(sd++) * .2), w * .66, d + 1); } }
  // two trunks along the lid curve, from the inner corner outwards, branching down to the cheek and up to the lid
  br(-160, 66, -.05, 120, 8, 0); br(-50, 80, .1, 110, 7, 0); br(50, 82, -.12, 110, 7, 0);
  br(-130, 100, .2, 100, 5.5, 1); br(10, 116, -.05, 110, 5.5, 1); br(100, 96, -.4, 80, 5, 1);
  return '<g opacity="' + (op == null ? 1 : op) + '">' + out + hi + '</g>';
}
// the orbicularis oculi seen from the front (after the anatomy renders): an oval sheet of fibres running round the eye,
// the orbital part wide over the brow and cheek, the palpebral part thin on the lids. Centre (0, -10) of eyeFront.
function muscleFibres(rx0, ry0, rx1, ry1, n, squeeze, ext) {
  var out = '<ellipse cx="0" cy="-10" rx="' + rx1 + '" ry="' + ry1 + '" fill="url(#dcmus)"/>', i, j;
  for (i = 0; i < n; i++) { var u = i / (n - 1), rx = lerp(rx0, rx1, u) * (1 - squeeze * .04 * (1 - u)), ry = lerp(ry0, ry1, u) * (1 - squeeze * .08 * (1 - u)), pts = [];
    for (j = 0; j < 40; j++) { var a = j / 40 * Math.PI * 2, w = 1 + (rnd(i * 41 + j) - .5) * .02; pts.push([Math.cos(a) * rx * w, -10 + Math.sin(a) * ry * w]); }
    out += '<path d="' + CR(pts, true, .9) + '" fill="none" stroke="' + (i % 3 ? MUSD : "#e08a78") + '" stroke-width="' + (i % 3 ? 1.6 : 1.1) + '" opacity="' + (i % 3 ? .6 : .5) + '"/>'; }
  out += '<ellipse cx="0" cy="-10" rx="' + rx1 + '" ry="' + ry1 + '" fill="url(#dcv)"/>';
  out += '<path d="M' + f(rx1 * .2) + ' ' + f(-10 + ry1 * .98) + ' A' + rx1 + ' ' + ry1 + ' 0 0 0 ' + f(rx1 * .98) + ' ' + f(-10 + ry1 * .2) + '" stroke="url(#dch)" stroke-width="26" fill="none" opacity=".8"/>';
  return out;
}
function underWin(o) {
  var k = o.cut || 0, out = ""; if (k <= 0) return "";
  var W = WIN.map(function (p) { return [p[0] * (.25 + .75 * k), 30 + (p[1] - 30) * (.2 + .8 * k)]; });
  var inner = '<rect x="-200" y="0" width="400" height="200" fill="' + DERM + '"/>';
  var lay = o.layer || "veins";
  if (lay !== "veins") inner += muscleFibres(160, 70, 260, 200, 30, o.squeeze || 0);
  else for (var i = 0; i < 40; i++) inner += line([[-200 + rnd(i) * 400, 10 + rnd(i * 3) * 180], [-180 + rnd(i) * 400, 20 + rnd(i * 5) * 180]], DERMD, 1.2, ' opacity=".5"');
  if (lay !== "muscle") inner += veinWeb(3, lay === "both" ? .95 : 1);
  inner += '<path d="' + CR(W, true) + '" fill="url(#dcin)"/>';
  out += clipTo(W, inner);
  // the cut edge: the skin's thickness as a pale rim, then the ink line, and a lifted flap shade below
  out += '<path d="' + CR(W, true) + '" fill="none" stroke="#f4d3c0" stroke-width="9"/>' + '<path d="' + CR(W, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  out += hatchBand(W.slice(1, 6).map(function (p) { return [p[0], p[1] + 10]; }), 8, .5);
  return out;
}
// the whole muscle ring over the face, from brow to cheek (o.k shows it, o.squeeze closes the lids)
function muscleRing(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, sq = o.squeeze || 0, out = "";
  var ring = muscleFibres(150, 62, 270, 200, 42, sq);
  var hole = [[-150, 4], [-96, -46], [0, -74], [98, -48], [152, 2], [64, 38], [-58, 36]];
  var id = "dcm" + (++CID);
  out += '<mask id="' + id + '"><rect x="-400" y="-400" width="800" height="800" fill="#fff"/><path d="' + CR(hole, true) + '" fill="#000"/></mask>';
  out += '<g mask="url(#' + id + ')" opacity="' + f(k) + '">' + ring + '<ellipse cx="0" cy="-10" rx="270" ry="200" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>';
  return place(x, y, s, out);
}

// ════════ THE SKIN IN A BLOCK (after the skin cross-section diagrams): epidermis with its wavy base, dermis with collagen
//  and the small red and blue vessels, the vein, fat lobules, muscle fibres. o.thin true = the under-eye skin (about 0.5 mm:
//  thin dermis, little fat, the vein and the muscle right under it), false = the cheek (thick dermis, deep fat). ══
function skinBlock(x, y, s, o) {
  o = o || {}; var thin = !!o.thin, W = 300, D = 70, out = "", i;
  var ep = thin ? 10 : 18, de = thin ? 26 : 92, fa = thin ? 22 : 96, mu = 56, H = ep + de + fa + mu;
  var y1 = ep, y2 = ep + de, y3 = y2 + fa, y4 = H;
  function wav(y, a, n) { var p = []; for (var i = 0; i <= n; i++) p.push([i / n * W, y + Math.sin(i * 1.7) * a]); return p; }
  var front = "";
  // muscle
  front += '<rect x="0" y="' + y3 + '" width="' + W + '" height="' + mu + '" fill="' + MUS + '"/>';
  for (i = 0; i < 16; i++) front += line([[0, y3 + 4 + i * 3.3], [W, y3 + 4 + i * 3.3 + Math.sin(i) * 2]], i % 2 ? MUSD : "#e08a78", 1.3, ' opacity=".7"');
  // fat lobules
  front += '<rect x="0" y="' + y2 + '" width="' + W + '" height="' + fa + '" fill="#f3d98a"/>';
  var r = thin ? 8 : 16; for (i = 0; i < (thin ? 34 : 40); i++) { var cx = (i % (thin ? 17 : 10)) * (thin ? 18 : 31) + (Math.floor(i / (thin ? 17 : 10)) % 2) * (thin ? 9 : 15) + 4, cy = y2 + r + Math.floor(i / (thin ? 17 : 10)) * r * 1.7;
    if (cy + r * .6 > y3) continue; front += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(r * .95) + '" ry="' + f(r * .8) + '" fill="#f7e2a0" stroke="#c9a64e" stroke-width="1.2"/><ellipse cx="' + f(cx - r * .3) + '" cy="' + f(cy - r * .3) + '" rx="' + f(r * .3) + '" ry="' + f(r * .2) + '" fill="#fff" opacity=".6"/>'; }
  // dermis with collagen wisps and capillary loops
  front += '<path d="' + CR(wav(y1 + 4, 4, 12).concat([[W, y2], [0, y2]]), true, .6) + '" fill="' + DERM + '"/>';
  for (i = 0; i < (thin ? 14 : 40); i++) { var wx = rnd(i * 3) * W, wy = y1 + 8 + rnd(i * 7) * (de - 12); front += line([[wx, wy], [wx + 14, wy - 3], [wx + 28, wy + 1]], DERMD, 1.2, ' opacity=".6"'); }
  for (i = 0; i < 6; i++) { var lx = 20 + i * 50; front += line([[lx, y2 - 2], [lx + 4, y1 + 10], [lx + 12, y1 + 8], [lx + 14, y2 - 2]], i % 2 ? "#4a6fb0" : "#c43d3d", 2); }
  // the vein: right under thin skin, deep in the fat on the cheek
  var vy = thin ? y2 + 6 : y2 + fa * .7, vr = 11;
  front += '<rect x="0" y="' + f(vy - vr) + '" width="' + W + '" height="' + (vr * 2) + '" fill="' + VEIN + '" stroke="' + VEIND + '" stroke-width="2"/><rect x="0" y="' + f(vy - vr + 3) + '" width="' + W + '" height="4" fill="' + VEINL + '" opacity=".7"/>';
  // epidermis
  front += '<path d="' + CR([[0, 0], [W, 0]].concat(wav(y1 + 4, 4, 12).reverse()), true, .6) + '" fill="#f6d6c0"/>' + line(wav(y1 + 4, 4, 12), "#c98d74", 1.6);
  for (i = 0; i < 30; i++) front += '<path d="M' + f(i * 10) + ' ' + f(3) + ' v' + f(y1 - 2) + '" stroke="#e0b49a" stroke-width=".8"/>';
  front = clipD('M0 0 H' + W + ' V' + H + ' H0 Z', front); out += front;
  out += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#dcv)"/><rect x="0" y="0" width="' + W + '" height="' + H + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  [y1 + 4, y2, y3].forEach(function (yy) { out += line([[0, yy], [W, yy]], INK, 1, ' opacity=".35"'); });
  // top face (skin surface with fine lines) and the right side face in shade
  out += '<path d="M0 0 L' + D + ' ' + (-D * .55) + ' L' + (W + D) + ' ' + (-D * .55) + ' L' + W + ' 0 Z" fill="' + SKINL + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (i = 0; i < 9; i++) out += line([[20 + i * 30, -4], [30 + i * 30 + D * .5, -D * .3]], SKIND, 1, ' opacity=".5"');
  out += '<path d="M' + W + ' 0 L' + (W + D) + ' ' + (-D * .55) + ' L' + (W + D) + ' ' + (H - D * .55) + ' L' + W + ' ' + H + ' Z" fill="' + SKIND + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + W + ' 0 L' + (W + D) + ' ' + (-D * .55) + ' L' + (W + D) + ' ' + (H - D * .55) + ' L' + W + ' ' + H + ' Z" fill="url(#dch)"/>';
  out += '<ellipse cx="' + (W / 2 + D / 2) + '" cy="' + (H + 14) + '" rx="' + (W * .6) + '" ry="10" fill="#2a2016" opacity=".15" filter="url(#dcsoft)"/>';
  return place(x, y, s, out);
}
// a thickness bracket with a size tag
function bracket(x, y0, y1, txt, col) { return line([[x, y0], [x + 10, y0]], col, 3) + line([[x + 10, y0], [x + 10, y1]], col, 3) + line([[x, y1], [x + 10, y1]], col, 3) +
  '<rect x="' + (x + 18) + '" y="' + ((y0 + y1) / 2 - 18) + '" width="' + (txt.length * 13 + 22) + '" height="36" rx="8" fill="' + col + '"/><text x="' + (x + 29) + '" y="' + ((y0 + y1) / 2 + 7) + '" style="font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }

// ════════ THE BLOOD IN THE VEIN under a lens: the vein cut lengthwise (wall in two layers), red cells as biconcave discs
//  drifting along; o.ox 1 bright (full of oxygen) .. 0 dark (gave some up); o.release shows O₂ leaving through the wall ══
function rbc(x, y, r, a, col, dk) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')', '<ellipse rx="' + f(r) + '" ry="' + f(r * .62) + '" fill="' + col + '" stroke="' + dk + '" stroke-width="1.6"/><ellipse rx="' + f(r * .5) + '" ry="' + f(r * .26) + '" fill="' + dk + '" opacity=".55"/><ellipse cx="' + f(-r * .4) + '" cy="' + f(-r * .3) + '" rx="' + f(r * .28) + '" ry="' + f(r * .12) + '" fill="#fff" opacity=".45"/>'); }
function bloodZoom(x, y, s, o) {
  o = o || {}; var t = now(), ox = o.ox == null ? 1 : o.ox, R = 150, out = "", i;
  var col = mix("#7c2347", "#d9303a", ox), dk = mix("#4a1030", "#8e1820", ox);
  var inner = '<rect x="-160" y="-160" width="320" height="320" fill="' + DERM + '"/>';
  inner += '<rect x="-170" y="-78" width="340" height="156" fill="' + mix("#6a4a8c", "#d9706a", ox) + '"/><rect x="-170" y="-64" width="340" height="128" fill="' + mix("#3a2040", "#f4c0b0", ox) + '" opacity=".5"/>';
  for (i = 0; i < 16; i++) { var px = ((i * 47 + t * 40) % 380) - 190, py = -40 + (i % 4) * 26 + Math.sin(i * 2.3 + t) * 4; inner += rbc(px, py, 19 + rnd(i) * 3, (rnd(i * 3) - .5) * 60 + Math.sin(t + i) * 8, col, dk); }
  inner += line([[-170, -78], [170, -78]], INK, 2.4) + line([[-170, 78], [170, 78]], INK, 2.4) + line([[-170, -70], [170, -70]], "#fff", 2, ' opacity=".4"');
  if (o.release) for (i = 0; i < 5; i++) { var bx = -110 + i * 55, by = -96 - ((t * 30 + i * 23) % 50); inner += '<circle cx="' + bx + '" cy="' + f(by) + '" r="13" fill="#bfe1f2" stroke="' + BLUE + '" stroke-width="1.6"/><text x="' + bx + '" y="' + f(by + 5) + '" text-anchor="middle" style="font:700 12px \'Noto Sans\';fill:#2a4a66">O₂</text>'; }
  inner += '<circle r="' + R + '" fill="url(#dcin)"/>';
  out += '<circle r="' + (R + 10) + '" fill="#d9d2c2" stroke="' + INK + '" stroke-width="3"/>' + clipD('M' + (-R) + ' 0 A' + R + ' ' + R + ' 0 1 0 ' + R + ' 0 A' + R + ' ' + R + ' 0 1 0 ' + (-R) + ' 0 Z', inner);
  out += '<circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/><path d="M-100 -96 A140 140 0 0 1 40 -136" stroke="#fff" stroke-width="10" fill="none" opacity=".45" stroke-linecap="round"/>';
  return place(x, y, s, out);
}
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); }).join(""); }

// ════════ THE BLUE PEN (after a photo of a clear hexagonal ballpoint): clear barrel with its facets, the blue ink tube
//  inside, the brass tip with the ball, the end plug; and what covers it: o.cover "tissue" (a thin sheet, the pen shows
//  blue through it) | "blanket" (a thick quilted fold that hides it) | none ══
function pen(x, y, s, rot) { var out = "";
  out += '<path d="M-200 -13 L150 -13 L176 -6 L196 0 L176 6 L150 13 L-200 13 Z" fill="#3a66c8" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="-196" y="-4" width="350" height="8" fill="#2f5cc0"/><rect x="-196" y="-3" width="350" height="2" fill="#7fa2ea" opacity=".7"/>';
  out += line([[-200, -5], [150, -5]], "#fff", 2, ' opacity=".7"') + line([[-200, 7], [150, 7]], "#9aa6ae", 1.4, ' opacity=".6"');
  out += '<path d="M176 -6 L200 -2 L206 0 L200 2 L176 6 Z" fill="#d8b25a" stroke="' + INK + '" stroke-width="1.6"/><circle cx="207" cy="0" r="2.4" fill="#555"/>';
  out += '<rect x="-224" y="-11" width="28" height="22" rx="4" fill="#2f5cc0" stroke="' + INK + '" stroke-width="2"/><rect x="-222" y="-8" width="24" height="5" rx="2" fill="#7fa2ea" opacity=".7"/>';
  return place(x, y, s, out, rot); }
function cover(x, y, s, o) {
  o = o || {}; var out = "", t = now();
  if (o.kind === "tissue") {
    var T = [[-250, -90], [-120, -104], [40, -96], [240, -108], [252, 20], [236, 100], [60, 92], [-120, 106], [-246, 94]];
    out += pen(0, 0, 1, -6);
    out += '<path d="' + CR(T, true, .5) + '" fill="#fbfaf6" opacity=".55" stroke="#b9b2a4" stroke-width="2"/>';
    for (var i = 0; i < 14; i++) out += line([[-230 + i * 34, -90 + rnd(i) * 20], [-220 + i * 34 + rnd(i * 3) * 20, 90 - rnd(i * 5) * 20]], "#d8d1c2", 1.4, ' opacity=".7"');
    out += '<path d="' + CR(T, true, .5) + '" fill="url(#dcv)" opacity=".6"/>';
  } else if (o.kind === "blanket") {
    out += pen(150, 6, 1, -6);
    var B = [[-262, -120], [-80, -138], [120, -126], [262, -136], [272, -20], [262, 130], [60, 140], [-140, 128], [-266, 136]];
    out += solid(B, "#8aa0b8", 2.6); var st = "";
    for (var j = -3; j <= 3; j++) st += line([[j * 80 - 100, -130], [j * 80 + 100, 130]], "#5f7690", 2, ' stroke-dasharray="7 6" opacity=".8"') + line([[j * 80 + 100, -130], [j * 80 - 100, 130]], "#5f7690", 2, ' stroke-dasharray="7 6" opacity=".8"');
    out += clipTo(B, st);
    out += line([[-260, -96], [-60, -112], [140, -100], [262, -112]], "#c7d4e2", 6, ' opacity=".7"') + hatchBand([[-250, 110], [0, 120], [250, 108]], 16, .6);
    out += '<path d="M-262 -120 Q-300 -10 -266 136" stroke="#6f86a0" stroke-width="16" fill="none"/>' + line([[-262, -120], [-300, -10], [-266, 136]], INK, 2.4);
  } else out += pen(0, 0, 1, -6);
  return place(x, y, s, out);
}

// ════════ COLD COMPRESS: a folded hand towel (terry loops on the edge, a fold) with ice cubes (translucent, rounded
//  corners, trapped bubbles, shine) and a little frost mist. CONCEALER: a clear bottle with peach liquid, the cap with
//  the wand and its doe-foot tip; o.swipe draws a peach swatch ══
function poly(pts, fill, sw) { return '<path d="M' + pts.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>'; }
function iceCube(x, y, s, a) {
  var T = [[-34, -20], [0, -38], [36, -20], [0, -2]], L = [[-34, -20], [0, -2], [0, 40], [-32, 22]], R = [[0, -2], [36, -20], [34, 22], [0, 40]];
  return place(x, y, s, poly(L, "#b6dbec", 2, '', .5) + poly(R, "#9cc9df", 2) + poly(T, "#e6f5fb", 2) + '<path d="M0 -2 L36 -20 L34 22 L0 40 Z" fill="url(#dch)" opacity=".5"/>' +
    '<circle cx="-16" cy="12" r="3.5" fill="#fff" opacity=".8"/><circle cx="14" cy="14" r="2.5" fill="#fff" opacity=".7"/><circle cx="20" cy="2" r="1.8" fill="#fff" opacity=".7"/>' +
    line([[-24, -18], [-2, -30]], "#fff", 4, ' opacity=".9"') + line([[-28, -10], [-28, 14]], "#fff", 3, ' opacity=".6"'), a); }
function coldPack(x, y, s) {
  var out = "", t = now(), i, top = [[-200, -10], [-150, -50], [170, -50], [210, -10]], fr = [[-200, -10], [210, -10], [214, 30], [-204, 30]], fr2 = [[-204, 30], [214, 30], [216, 58], [-206, 58]];
  out += '<ellipse cx="0" cy="70" rx="220" ry="16" fill="#2a2016" opacity=".16" filter="url(#dcsoft)"/>';
  out += solid(fr2, "#c9d9e2", 2.2) + solid(fr, "#dde9ef", 2.2) + solid(top, "#eef5f8", 2.2, 'dcs');
  for (i = 0; i < 46; i++) out += '<circle cx="' + f(-200 + i * 9.2) + '" cy="' + f(31 + Math.sin(i * 1.3) * 1.5) + '" r="2.6" fill="none" stroke="#a9bcc7" stroke-width="1.2"/>';
  out += line([[-196, 12], [212, 12]], "#9fb3bf", 2, ' stroke-dasharray="5 4"') + line([[-196, 18], [212, 18]], "#9fb3bf", 1.4) + hatchBand([[-200, 48], [214, 48]], 10, .5);
  for (i = 0; i < 60; i++) out += '<circle cx="' + f(-140 + rnd(i) * 290) + '" cy="' + f(-44 + rnd(i * 3) * 30) + '" r="1.3" fill="#b9cad3"/>';
  out += '<path d="M-60 -20 Q0 -10 80 -22" stroke="#bfe0ef" stroke-width="20" fill="none" opacity=".6" filter="url(#dcsoft)"/>';
  out += iceCube(-70, -56, 1.05, -8) + iceCube(5, -70, 1.2, 4) + iceCube(80, -54, 1.0, 12);
  for (var j = 0; j < 5; j++) { var u = (t * 18 + j * 14) % 70; out += '<path d="M' + (-80 + j * 40) + ' ' + f(-112 - u) + ' q10 -12 0 -24 q-10 -12 0 -24" stroke="#bcd9e8" stroke-width="3" fill="none" opacity="' + f(.6 - u / 120) + '"/>'; }
  return place(x, y, s, out); }
function concealer(x, y, s, o) {
  o = o || {}; var out = "";
  if (o.swipe) out += '<path d="M-40 170 C10 140 120 140 180 160 C120 182 20 190 -40 184 Z" fill="#f2b48c" stroke="#d08f68" stroke-width="1.5"/><path d="M0 166 C60 152 120 154 160 160" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>';
  out += '<ellipse cx="-40" cy="178" rx="48" ry="9" fill="#2a2016" opacity=".16" filter="url(#dcsoft)"/>';
  // the bottle: clear glass (thick base, rounded shoulders), peach liquid, the neck thread
  var bot = [[-74, 2], [-72, -6], [-60, -12], [-20, -12], [-8, -6], [-6, 2], [-6, 166], [-12, 176], [-68, 176], [-74, 166]];
  out += solid(bot, "#f4d9c4", 2.4) + solid([[-68, 4], [-12, 4], [-12, 150], [-68, 150]], "#f0b48d", 1.2) + '<rect x="-68" y="150" width="56" height="20" fill="#e6efef" opacity=".7"/>';
  out += '<rect x="-64" y="8" width="8" height="150" rx="4" fill="#fff" opacity=".55"/><rect x="-22" y="14" width="4" height="140" fill="#fff" opacity=".3"/>';
  out += solid([[-56, -30], [-24, -30], [-24, -12], [-56, -12]], "#d9d4cc", 1.6);
  for (var i = 0; i < 4; i++) out += line([[-56, -27 + i * 4.5], [-24, -25 + i * 4.5]], "#a8a39a", 1);
  // the wand, out of the bottle, tilted: the black cap (ribbed), the steel stem and the doe-foot sponge with peach on it
  var w = solid([[-17, -150], [17, -150], [17, -60], [-17, -60]], "#25252a", 2.4, 'dcs');
  for (i = 0; i < 10; i++) w += line([[-15 + i * 3.3, -146], [-15 + i * 3.3, -64]], "#3d3d44", 1);
  w += '<rect x="-12" y="-146" width="6" height="80" fill="#fff" opacity=".22"/><rect x="-2.5" y="-60" width="5" height="110" fill="url(#dcmetx)"/>';
  w += solid([[-11, 50], [11, 50], [15, 86], [6, 110], [-6, 110], [-15, 86]], "#f0a77e", 2) + '<path d="M-6 62 Q-8 86 -2 104" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/>';
  out += place(70, 10, 1, w, 18);
  return place(x, y, s, out); }
// the colour wheel slice: blue faces peach-orange, so peach over blue turns to skin
function wheel(x, y, s) { var out = "", cols = ["#d9433a", "#ef8a3a", "#f2c24a", "#86b84a", "#3f8fb8", "#4a5fb0", "#7a4ab0", "#c44a8a"];
  for (var i = 0; i < 8; i++) { var a0 = i / 8 * Math.PI * 2 - Math.PI / 2, a1 = (i + 1) / 8 * Math.PI * 2 - Math.PI / 2;
    out += '<path d="M0 0 L' + f(Math.cos(a0) * 90) + ' ' + f(Math.sin(a0) * 90) + ' A90 90 0 0 1 ' + f(Math.cos(a1) * 90) + ' ' + f(Math.sin(a1) * 90) + ' Z" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width="1.5"/>'; }
  out += '<circle r="90" fill="url(#dcs)"/>' + line([[60, -40], [-50, 40]], INK, 3) + '<circle cx="62" cy="-42" r="6" fill="' + INK + '"/><circle cx="-52" cy="42" r="6" fill="' + INK + '"/>';
  return place(x, y, s, '<g data-flat="1">' + out + '</g>'); }

return { DEFS: DEFS, eyeFront: eyeFront, muscleRing: muscleRing, skinBlock: skinBlock, bracket: bracket, bloodZoom: bloodZoom, cover: cover, pen: pen,
  coldPack: coldPack, concealer: concealer, wheel: wheel, lashSvg: lashSvg, solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR,
  clipTo: clipTo, f: f, rnd: rnd, mix: mix,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, LASH: LASH, VEIN: VEIN, MUS: MUS } };
})();
