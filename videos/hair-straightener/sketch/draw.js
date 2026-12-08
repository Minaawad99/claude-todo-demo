/* «مكواة الشعر» (part 2 of «مكبس الرموش») — the episode's drawings. Starts from the lash-curler module (same helpers, keratin,
   cuticle, shirt iron, phone) and adds: the flat iron, the hair tress it passes along, the hair shaft cut open with water
   inside and steam bubbles (bubble hair), the sponge-like cross-section, the thermometer, the popcorn kernel, scissors, the
   heat-protectant spray and a kitchen scale. Real shapes from the photos in refs/SOURCES.md. */
/* «مكبس الرموش» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light top-left,
   shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes from reference
   photos (refs/SOURCES.md): the eye from a macro photo, the curler's mechanism from a side photo of a real curler, the lash
   layers (cuticle scales, cortex of twisted keratin, medulla), alpha-keratin coils with hydrogen and disulfide bonds, the
   upper eyelid in sagittal section (tarsus, meibomian glands, orbicularis, follicles at the margin).
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var HS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="lch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="lchf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="lcv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="lcs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="lcin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="lcmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="lcmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="lcpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="lccu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="lciris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="lcscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="lcskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="lcfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="lclidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="lcglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="lcsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="lcfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="lcsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="lcblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<linearGradient id="hsHot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0a35a"/><stop offset=".5" stop-color="#e2572a"/><stop offset="1" stop-color="#f0a35a"/></linearGradient>' +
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
function clipTo(pts, inner) { var id = "lcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "lcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#lch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'lcv') + ')" stroke="none"/>' + (id === 'lcin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#lcsol)"/>'); }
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
  out += '<rect x="-420" y="-520" width="840" height="900" fill="url(#lcskin)"/>';
  // the bony socket shade above, and the under-eye fold
  out += '<path d="' + CR([[-230, -40], [-170, -150], [-60, -170], [60, -168], [170, -140], [235, -50]], false) + '" stroke="' + SKIND + '" stroke-width="26" fill="none" opacity=".35" filter="url(#lcsoft)"/>';
  out += line([[-140, 72], [-60, 96], [40, 98], [130, 74]], SKIND, 3, ' opacity=".6"') + line([[-110, 108], [-20, 126], [80, 116]], SKIND, 2, ' opacity=".35"');
  // the brow: an arch of single hairs, dense at the head, thinning to the tail
  out += '<path d="' + CR([[-190,-138],[-120,-178],[0,-196],[110,-186],[190,-150]], false) + '" stroke="#6a5040" stroke-width="26" fill="none" opacity=".35" filter="url(#lcsoft)"/>';
  for (var i = 0; i < 300; i++) { var u = rnd(i * 3.1), v = rnd(i * 7.7) - .5, bx = -190 + u * 380, by = -150 - 40 * Math.sin((u * .92 + .04) * Math.PI) + v * 26 * (1.2 - u * .6) + u * 18;
    var ang = u < .25 ? -1.25 + u * 2 : -.4 + (u - .25) * .5, Lh = 26 - u * 10 + rnd(i) * 8; out += lashSvg(bx, by + 10, ang, Lh, 3.2 - u * 1.2, .25, i % 4 ? BROW : "#5a4434"); }
  // the lid: crease line with a soft shadow band, the lid skin lighter, a little shine on the lid
  var CRS = [[-160, -20], [-120, -78], [-50, -108], [20, -112], [90, -96], [140, -64], [172, -18]];
  out += shape(CRS.concat([[152, 2]]).concat(UP.slice().reverse().slice(1)), LID, 0) + vol(CRS.concat(UP.slice().reverse()), 'lcs');
  out += '<path d="' + CR(CRS, false) + '" stroke="' + LIDD + '" stroke-width="16" fill="none" opacity=".55" filter="url(#lcsoft)"/>' + line(CRS, INK, 2.2) + hatchBand(CRS.map(function (p) { return [p[0], p[1] - 7]; }), 10, .6);
  out += '<ellipse cx="10" cy="-88" rx="40" ry="8" fill="#fff" opacity=".28" filter="url(#lcsoft)"/>';
  // the eyeball: sclera, vessels, iris, pupil, lid shadow on the ball
  var ix = look[0] * 40, iy = -14 + look[1] * 14 + (1 - open) * 20, ball = "";
  ball += '<rect x="-160" y="-90" width="320" height="140" fill="' + SCL + '"/><rect x="-160" y="-90" width="320" height="140" fill="url(#lcscl)"/>';
  for (i = 0; i < 5; i++) { var side = i % 2 ? 1 : -1, sy = -20 + rnd(i + 40) * 50, sx = side * 150; var pts = [[sx, sy]]; for (var j = 1; j < 5; j++) pts.push([sx - side * j * (14 + rnd(i * 9 + j) * 8), sy + (rnd(i * 5 + j) - .5) * 18]); ball += line(pts, "#c4574d", .9 + rnd(i) * .5, ' opacity=".55"'); }
  var g = '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="url(#lciris)"/>';
  for (i = 0; i < 110; i++) { var a = i / 110 * Math.PI * 2 + rnd(i) * .03, r1 = 24 + rnd(i * 2) * 6, r2 = 58 - rnd(i * 3) * 8;
    g += '<path d="M' + f(ix + Math.cos(a) * r1) + ' ' + f(iy + Math.sin(a) * r1) + ' Q' + f(ix + Math.cos(a + .05) * (r1 + r2) / 2) + ' ' + f(iy + Math.sin(a + .05) * (r1 + r2) / 2) + ' ' + f(ix + Math.cos(a) * r2) + ' ' + f(iy + Math.sin(a) * r2) + '" stroke="' + (i % 3 ? IRISL : IRISD) + '" stroke-width="' + (i % 3 ? .9 : .7) + '" opacity="' + (i % 3 ? .55 : .45) + '" fill="none"/>'; }
  var col = []; for (i = 0; i < 28; i++) { var a2 = i / 28 * Math.PI * 2, rr = 34 + (i % 2 ? 4 : -2) + rnd(i + 9) * 3; col.push([ix + Math.cos(a2) * rr, iy + Math.sin(a2) * rr]); }
  g += '<path d="' + CR(col, true, .5) + '" fill="none" stroke="' + IRISD + '" stroke-width="1.4" opacity=".7"/>';
  for (i = 0; i < 12; i++) { var a3 = rnd(i * 11) * 6.28, rc = 40 + rnd(i * 13) * 14; g += '<ellipse cx="' + f(ix + Math.cos(a3) * rc) + '" cy="' + f(iy + Math.sin(a3) * rc) + '" rx="3.2" ry="1.6" transform="rotate(' + f(a3 * 57.3) + ' ' + f(ix + Math.cos(a3) * rc) + ' ' + f(iy + Math.sin(a3) * rc) + ')" fill="' + IRISD + '" opacity=".6"/>'; }
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="62" fill="none" stroke="#24130a" stroke-width="5" opacity=".75"/>';
  var pr = 21 + Math.sin(t * .7) * .8; g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(pr) + '" fill="#100b08"/>';
  g += '<rect x="' + f(ix + 14) + '" y="' + f(iy - 34) + '" width="20" height="15" rx="5" fill="#fff" opacity=".92" transform="rotate(-12 ' + f(ix + 24) + ' ' + f(iy - 26) + ')"/><circle cx="' + f(ix - 22) + '" cy="' + f(iy + 22) + '" r="4" fill="#fff" opacity=".7"/>';
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  ball += g + '<path d="' + CR(UP, false) + '" stroke="url(#lclidsh)" stroke-width="40" fill="none" transform="translate(0 16)"/>';
  // the caruncle and the plica at the inner corner (left), the waterline pink along the lower lid
  ball += shape([[-152, 6], [-140, -8], [-126, -4], [-122, 10], [-134, 18]], "#e58f8d", 1.2) + line([[-118, -10], [-114, 6], [-118, 18]], "#d77a76", 1.2);
  out += clipTo(OPEN, ball);
  out += '<path d="' + CR(LO, false) + '" stroke="' + PINK + '" stroke-width="7" fill="none" opacity=".9"/>' + line(LO.map(function (p) { return [p[0], p[1] + 5]; }), PINKD, 1.4, ' opacity=".7"');
  // lid margins
  out += line(UP, INK, 3.4) + line(LO, INK, 1.8);
  out += line(UP.map(function (p) { return [p[0], p[1] - 6]; }), LIDD, 2, ' opacity=".7"');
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
//  lower bar that rises to meet it (k 0 open .. 1 closed), the two side struts to the hinge, the plunger and the loop handles ══
function curlerFront(x, y, s, o) {
  o = o || {}; var k = clamp(o.k || 0), out = "", gap = lerp(26, 2, k), arc = function (yy, w, h) { return [[-w, yy + h], [-w * .72, yy + h * .3], [-w * .35, yy], [0, yy - 2], [w * .35, yy], [w * .72, yy + h * .3], [w, yy + h]]; };
  var top = arc(0, 176, 46), bar = arc(gap + 12, 168, 44);
  // struts down from each end of the frame to the hinge block, crossing over the face (they sit behind the bars at the top)
  [-1, 1].forEach(function (sd) {
    var st = [[sd * 176, 46], [sd * 160, 110], [sd * 98, 230], [sd * 40, 340], [sd * 26, 430]];
    out += line(st, INK, 13) + line(st, "url(#lcmetx)", 9) + line(st.map(function (p) { return [p[0] - sd * 2, p[1]]; }), "#fff", 1.6, ' opacity=".7"');
  });
  // the plunger rod from the pad bar down the middle, and the handle loops at the bottom
  out += solid([[-7, gap + 44], [7, gap + 44], [8, 420], [-8, 420]], STEEL, 1.8);
  out += solid([[-40, 410], [40, 410], [44, 446], [-44, 446]], STEEL, 2);
  [-1, 1].forEach(function (sd) { var lp = [[sd * 30, 440], [sd * 74, 470], [sd * 90, 520], [sd * 60, 556], [sd * 20, 540], [sd * 22, 490]];
    out += '<path d="' + CR(lp, true) + '" fill="none" stroke="' + INK + '" stroke-width="15"/><path d="' + CR(lp, true) + '" fill="none" stroke="url(#lcmetx)" stroke-width="11"/>'; });
  // the lower bar with the pink rubber pad on top
  out += '<path d="' + CR(bar, false) + '" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="' + CR(bar, false) + '" stroke="url(#lcmet)" stroke-width="14" fill="none" stroke-linecap="round"/>';
  var padT = bar.slice(1, 6).map(function (p) { return [p[0], p[1] - 12]; }), padB = bar.slice(1, 6).map(function (p) { return [p[0], p[1] - 3]; }).reverse();
  out += shape(padT.concat(padB), "url(#lcpad)", 1.8) + line(padT.map(function (p) { return [p[0], p[1] + 3]; }), "#fff", 1.4, ' opacity=".5"');
  // the top frame: a curved steel band with a lip, the shine along it
  out += '<path d="' + CR(top, false) + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="' + CR(top, false) + '" stroke="url(#lcmet)" stroke-width="12" fill="none" stroke-linecap="round"/>' + line(top.map(function (p) { return [p[0], p[1] - 3]; }), "#fff", 2, ' opacity=".8"');
  [-1, 1].forEach(function (sd) { out += solid([[sd * 182, 34], [sd * 192, 52], [sd * 180, 66], [sd * 166, 52]], STEEL, 1.8) + '<circle cx="' + f(sd * 178) + '" cy="50" r="3.4" fill="' + STEELD + '" stroke="' + INK + '"/>'; });
  return place(x, y, s, out);
}

// ════════ 3. THE EYE IN PROFILE (facing left, after profile photos of the eye): forehead, brow ridge and the nose bridge as
//  the silhouette on the left; inside the face the brow hairs, the upper lid with its sulcus, crease and fold, the narrow
//  wedge of the open eye with the cornea's glassy dome and the iris edge-on behind it, the outer corner, the lower lid, the
//  cheek. Lashes fan out of the upper lid margin. o.curl 0..1, o.wet (mist), o.tear, o.coat (mascara), o.droop ══
function eyeSide(x, y, s, o) {
  o = o || {}; var t = now(), curl = o.curl == null ? 0 : o.curl, out = "";
  // the skin field and the profile: forehead, glabella, nose bridge running down-left to the nose (paper beyond it)
  var SIL = [[-96, -400], [-112, -250], [-126, -160], [-122, -122], [-112, -96], [-124, -60], [-150, 20], [-182, 110], [-214, 196], [-218, 230], [-190, 250], [-170, 262], [-160, 400], [500, 400], [500, -400]];
  out += solid(SIL, SKIN, 2.6, 'lcs');
  out += '<path d="' + CR([[-112, -96], [-124, -60], [-150, 20], [-182, 110], [-214, 196]], false) + '" stroke="#fff" stroke-width="18" fill="none" opacity=".25" filter="url(#lcsoft)"/>';
  // the orbit: shade in the socket under the brow ridge and over the nose side
  out += '<ellipse cx="-10" cy="-50" rx="110" ry="70" fill="' + SKIND + '" opacity=".35" filter="url(#lcsoft)"/>';
  out += '<path d="' + CR([[-96, -20], [-110, 60], [-120, 140], [-150, 200]], false) + '" stroke="' + SKIND + '" stroke-width="30" fill="none" opacity=".3" filter="url(#lcsoft)"/>';
  out += '<ellipse cx="60" cy="150" rx="80" ry="36" fill="#fff" opacity=".25" filter="url(#lcsoft)"/>' + line([[-60, 70], [-10, 96], [60, 96], [110, 80]], SKIND, 2.4, ' opacity=".6"') + line([[-40, 110], [30, 130], [100, 124]], SKIND, 1.8, ' opacity=".35"');
  // brow: hairs on the ridge, slanting back and up
  out += '<ellipse cx="10" cy="-140" rx="120" ry="22" fill="#6a5040" opacity=".3" filter="url(#lcsoft)" transform="rotate(-6 10 -140)"/>';
  for (var i = 0; i < 160; i++) { var u = rnd(i * 5.3), bx = -110 + u * 230, by = -146 + u * 6 - 8 * Math.sin(u * 3) + (rnd(i * 2) - .5) * 22; out += lashSvg(bx, by, -.35 + (rnd(i) - .5) * .35 - (1 - u) * .5, 18 + rnd(i * 3) * 14, 2.6, .25, i % 5 ? BROW : "#5a4434"); }
  // the upper lid: the sulcus under the brow, the crease, the lid fold bulging over the ball, down to the margin
  var LIDU = [[-86, -104], [-80, -70], [-84, -44], [-82, -20], [-68, -6], [-30, -8], [20, -14], [64, -24], [96, -40], [100, -80], [40, -100]];
  out += shape(LIDU, LID, 0) + vol(LIDU, 'lcs') + '<path d="' + CR(LIDU, true) + '" fill="url(#lcfadeR)"/>' + line(LIDU.slice(2, 6), INK, 2) + line([[-68, -6], [-30, -8], [20, -14], [64, -24]], INK, 2.4);
  out += line([[-80, -62], [-40, -56], [10, -58], [60, -66], [96, -76]], LIDD, 2.4) + hatchBand([[-78, -54], [-30, -48], [20, -50], [80, -62]], 9, .55);
  out += '<ellipse cx="-50" cy="-30" rx="26" ry="9" fill="#fff" opacity=".35" filter="url(#lcsoft)"/>';
  // the open eye: a wedge from the front (cornea) to the outer corner (x≈70)
  var EYE = [[-70, -6], [-30, -8], [20, -14], [64, -24], [72, -12], [40, 8], [0, 18], [-40, 22], [-64, 20]];
  var ball = '<rect x="-90" y="-40" width="180" height="80" fill="' + SCL + '"/><rect x="-90" y="-40" width="180" height="80" fill="url(#lcscl)"/>' +
    line([[60, -12], [40, -6], [26, 2]], "#c4574d", 1, ' opacity=".5"') +
    // iris edge-on: a narrow brown ellipse behind the cornea, the pupil a dark slit at its front
    '<ellipse cx="-50" cy="7" rx="7" ry="20" fill="' + IRIS + '" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="-52" cy="7" rx="2.5" ry="7" fill="#100b08"/>' +
    '<path d="' + CR([[-30, -8], [-10, 0], [-8, 14], [-30, 22]], false) + '" stroke="' + SCLD + '" stroke-width="5" fill="none" opacity=".6"/>' +
    '<path d="' + CR([[-70, -6], [-58, -4], [-60, 20]], false) + '" stroke="url(#lclidsh)" stroke-width="14" fill="none"/>';
  out += clipTo(EYE, ball) + line(EYE.slice(0, 5), INK, 2.2) + line(EYE.slice(4), INK, 1.6);
  // the cornea: a clear dome standing out of the front, with its shine
  out += '<path d="' + CR([[-64, -5], [-75, 2], [-77, 10], [-74, 17], [-63, 20]], false) + '" fill="#d8e7ec" fill-opacity=".55" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M-72 2 Q-75 7 -73 12" stroke="#fff" stroke-width="2.4" fill="none"/>';
  // the lower lid and its margin with the waterline, a few short lashes
  var LIDL = [[-64, 20], [-40, 22], [0, 18], [40, 8], [72, -12], [100, 10], [60, 50], [-20, 60], [-60, 50], [-74, 30]];
  out += shape(LIDL, LID, 0) + vol(LIDL, 'lcs') + '<path d="' + CR(LIDL, true) + '" fill="url(#lcfadeR)"/>' + line([[-64, 20], [-74, 30], [-60, 46], [-30, 54]], INK, 1.8);
  out += line([[-62, 23], [-20, 24], [30, 12], [66, -6]], PINK, 3.5);
  for (i = 0; i < 12; i++) out += lashSvg(-66 + i * 5, 26 + i * .6, 2.1 + i * .05, 9 + rnd(i) * 7, 1.9, .25, LASH);
  // the upper lashes from the margin: a fan, near ones dark and long, far ones lighter; curl turns them up
  var N = o.n || 30, droop = o.droop || 0, clamp0 = o.clamp;
  for (i = N - 1; i >= 0; i--) { var q = i / (N - 1), rx = -70 + q * 60, ry = -5 - q * 6, L = (78 + rnd(i * 7) * 26) * (1 - q * .3);
    var a0 = Math.PI + .12 + (rnd(i * 3) - .5) * .3 - q * .2, bend = lerp(.05, 1.5, curl) * (1 - .4 * droop) + (rnd(i * 11) - .5) * .18;
    var bb = -bend; if (clamp0) { a0 = Math.PI + .02 - q * .06; bb = [-(1.7 + (rnd(i) - .5) * .3), (30 - q * 20 + 6) / L]; }
    out += lashSvg(rx, ry, a0, L, 3.2 - q * 1.2, bb, q > .6 ? "#4a3b30" : LASH, false, o.coat); }
  if (o.wet) { for (i = 0; i < 26; i++) { var dx = -220 + rnd(i * 3) * 200, dy = -200 + rnd(i * 5) * 200 + ((t * 18 + i * 37) % 50); out += '<circle cx="' + f(dx) + '" cy="' + f(dy) + '" r="' + f(2 + rnd(i) * 3) + '" fill="#9ec3d6" stroke="' + INK + '" stroke-width=".8" opacity=".85"/>'; } }
  if (o.tear) { var ty = 36 + ((t * 26) % 110); out += line([[-62, 30], [-66, ty - 6]], "#9ec3d6", 3, ' opacity=".7"') + drop(-66, ty, 6); }
  return place(x, y, s, out);
}
function drop(x, y, r, col) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]];
  return solid(p, col || "#9ec3d6", 1.3, 'lcs') + '<ellipse cx="' + f(x - r * .35) + '" cy="' + f(y) + '" rx="' + f(r * .22) + '" ry="' + f(r * .4) + '" fill="#fff" opacity=".8"/>'; }

// ════════ 4. THE CURLER IN PROFILE AT THE LID (after the side photo of a real curler): the frame's top bar end-on just in
//  front of the lid margin, its side plate running down in front of the face to the hinge; under the lashes the pink pad on
//  its holder and rod, which rise with k (0 open .. 1 closed) and pinch the lashes against the bar ══
function curlerSide(x, y, s, o) {
  o = o || {}; var k = clamp(o.k || 0), out = "", py = lerp(40, 5, k);
  // side plate (behind the bar), down and slightly forward to the hinge rivet, then the handle loop
  out += solid([[-94, -18], [-84, -18], [-88, 120], [-104, 300], [-118, 300], [-102, 120]], "url(#lcmetx)", 2) + line([[-90, -14], [-96, 120], [-110, 296]], "#fff", 1.6, ' opacity=".7"');
  out += '<circle cx="-106" cy="292" r="7" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.8"/>';
  // the pad, its holder and rod rising from the hinge
  out += G('translate(0 ' + f(py) + ')', solid([[-76, -3], [-102, -3], [-104, 9], [-74, 9]], "url(#lcpad)", 1.8) + line([[-100, 0], [-78, 0]], "#fff", 1.4, ' opacity=".5"') +
    solid([[-106, 8], [-72, 8], [-74, 18], [-104, 18]], STEEL, 1.8) + solid([[-94, 16], [-84, 16], [-98, 280 - py], [-108, 280 - py]], "url(#lcmetx)", 1.6));
  // the top bar end-on, a rolled steel band with its shine
  out += solid([[-104, -22], [-80, -24], [-74, -16], [-76, -7], [-102, -7]], STEEL, 2) + line([[-100, -19], [-80, -20]], "#fff", 2, ' opacity=".85"');
  return place(x, y, s, out);
}

// ════════ 5. A LASH CUT OPEN (after textbook hair-shaft diagrams): the cuticle's overlapping scales outside, the cortex of
//  long spindle cells filled with twisted keratin ropes, the spongy medulla at the core; the layers stepped back at the
//  cut end so each shows. o.damage 0..1 lifts and cracks scales ══
function lashCut(x, y, s, o) {
  o = o || {}; var d = o.damage || 0, out = "", R = 70, L = 420;
  // the shaft along x from -L/2 to L/2, a cylinder seen slightly from above: ellipse ends
  function cyl(x0, x1, r, fill, extra) { var p = [[x0, -r], [x1, -r], [x1, r], [x0, r]];
    return '<path d="M' + f(x0) + ' ' + f(-r) + ' L' + f(x1) + ' ' + f(-r) + ' A' + f(r * .32) + ' ' + f(r) + ' 0 0 1 ' + f(x1) + ' ' + f(r) + ' L' + f(x0) + ' ' + f(r) + ' A' + f(r * .32) + ' ' + f(r) + ' 0 0 1 ' + f(x0) + ' ' + f(-r) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + (extra || ""); }
  function face(xc, r, fill, inner) { return '<ellipse cx="' + f(xc) + '" cy="0" rx="' + f(r * .32) + '" ry="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + (inner || ""); }
  // cuticle: the outer tube with roof-tile scale edges
  var scales = ""; for (var i = 0; i < 16; i++) { var sx = -L / 2 + 20 + i * 15; var lift = d > 0 && rnd(i + 3) < d ? 1 : 0;
    var pts = []; for (var j = 0; j <= 8; j++) { var v = -R + j * R / 4, w = Math.sin(j * 1.3 + i) * 3; pts.push([sx + w + Math.sqrt(Math.max(0, 1 - v * v / (R * R))) * 6 - (lift ? 6 : 0), v]); }
    scales += line(pts, CUTD, 1.4, ' opacity=".9"') + (lift ? line(pts.map(function (p) { return [p[0] + 4, p[1] - 3]; }), INK, 1.6) + line([[sx, -R * .2], [sx + 10, -R * .1], [sx + 4, R * .2]], ORANGE, 1.4) : ""); }
  out += cyl(-L / 2, 30, R, "url(#lccu)", clipD('M' + (-L / 2) + ' ' + (-R) + ' H30 V' + R + ' H' + (-L / 2) + ' Z', scales + '<rect x="-210" y="-70" width="240" height="40" fill="#fff" opacity=".18"/>'));
  // cortex: brown, longer, with fibre lines and spindle cells
  var fib = ""; for (i = 0; i < 18; i++) { var yy = -R * .78 + i * R * .088; fib += line([[30, yy], [80, yy + Math.sin(i) * 2], [130, yy + Math.sin(i + 1) * 2]], i % 2 ? KERD : KERL, 1.3, ' opacity=".8"'); }
  for (i = 0; i < 10; i++) { var cx = 40 + rnd(i * 4) * 90, cy = (rnd(i * 6) - .5) * R * 1.3; fib += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="16" ry="3" fill="' + KERD + '" opacity=".55"/>'; }
  out += cyl(30, 140, R * .8, KER, clipD('M30 ' + (-R * .8) + ' H140 V' + (R * .8) + ' H30 Z', fib + '<rect x="30" y="' + (-R * .8) + '" width="110" height="18" fill="#fff" opacity=".2"/>'));
  out += face(30, R, CUT, '');
  // the cortex face: macrofibril bundles as little twisted ropes seen end-on (rings with a dot)
  var cf = ""; for (i = 0; i < 26; i++) { var a = rnd(i * 3) * 6.28, rr = Math.sqrt(rnd(i * 7)) * R * .62; cf += '<circle cx="' + f(140 + Math.cos(a) * rr * .32) + '" cy="' + f(Math.sin(a) * rr) + '" r="3" fill="' + KERL + '" stroke="' + KERD + '" stroke-width=".8"/>'; }
  // medulla core, sticking out further, spongy with air holes
  var md = ""; for (i = 0; i < 9; i++) md += '<ellipse cx="' + f(160 + i * 10) + '" cy="' + f((rnd(i) - .5) * 18) + '" rx="4" ry="6" fill="#fff" stroke="' + KERD + '" stroke-width=".8"/>';
  out += face(140, R * .8, KER, cf);
  out += cyl(140, 250, R * .3, MED, clipD('M140 ' + (-R * .3) + ' H250 V' + (R * .3) + ' H140 Z', md)) + face(250, R * .3, MED);
  return place(x, y, s, out);
}

// ════════ 6. KERATIN: alpha-helix chains (coiled ribbons) side by side, held by hydrogen bonds (blue dots) and disulfide
//  bridges (yellow S–S). o.bend 0..1 arcs the bundle; o.broken 0..1 opens the hydrogen bonds; o.water puts H2O in the gaps ══
function keratin(x, y, s, o) {
  o = o || {}; var t = now(), bend = o.bend || 0, br = o.broken || 0, out = "", n = 3, L = 460, gapY = 70, R = bend ? lerp(3000, 230, bend) : 0;
  function P(u, v) { // u along the bundle (0..1), v across; bend curls the bundle up at both ends (a U, like a curled lash)
    var xx = -L / 2 + u * L, yy = v; if (!bend) return [xx, yy]; var a = xx / R; return [Math.sin(a) * (R + yy), -R + Math.cos(a) * (R + yy)]; }
  function Q(u, v) { var p = P(u, v); return bend ? [p[0], p[1] - R + R] : p; }
  for (var c = 0; c < n; c++) {
    var v0 = (c - 1) * gapY;
    for (var i = 0; i < 120; i++) { var u1 = i / 120, u2 = (i + 1) / 120, ph1 = u1 * 18 * Math.PI + c, z = Math.cos(ph1);
      var p1 = P(u1, v0 + Math.sin(ph1) * 18), p2 = P(u2, v0 + Math.sin(u2 * 18 * Math.PI + c) * 18);
      var seg = '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + (z > 0 ? KER : KERD) + '" stroke-width="' + f(z > 0 ? 11 : 8) + '" stroke-linecap="round"/>';
      if (z <= 0) out = seg + out; else out += '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + INK + '" stroke-width="13.5" stroke-linecap="round"/>' + seg + '<path d="M' + f(p1[0]) + ' ' + f(p1[1] - 2.5) + ' L' + f(p2[0]) + ' ' + f(p2[1] - 2.5) + '" stroke="' + KERL + '" stroke-width="3" stroke-linecap="round"/>';
    }
  }
  // bonds: hydrogen (blue dashes), disulfide bridges (yellow S–S, they never move). o.broken opens hydrogen bonds;
  // o.reform: the chains have slid against each other in the bend, so new hydrogen bonds close at new partners (orange, glowing)
  var bonds = "", rf = o.reform || 0;
  for (c = 0; c < n - 1; c++) for (var b = 0; b < 12; b++) { var u = .06 + b * .08 + c * .02, isS = b === 3 || b === 9, a = P(u, (c - 1) * gapY + 18), z = P(u, c * gapY - 18);
    if (isS) { bonds += line([a, z], "#e0b62f", 5) + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1] + 6) + '" r="7" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(z[0]) + '" cy="' + f(z[1] - 6) + '" r="7" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.4"/>'; continue; }
    var open = rnd(b + c * 20) < br; var m = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2];
    if (!open) bonds += line([a, z], BLUE, 2.6, ' stroke-dasharray="4 4"') + '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="3.2" fill="' + BLUE + '"/>';
    else {
      bonds += line([a, [lerp(a[0], m[0], .55), lerp(a[1], m[1], .55)]], "#8a9aa8", 2.2, ' stroke-dasharray="3 4" opacity=".55"') + line([z, [lerp(z[0], m[0], .55), lerp(z[1], m[1], .55)]], "#8a9aa8", 2.2, ' stroke-dasharray="3 4" opacity=".55"') + (o.water ? water(m[0] + Math.sin(t + b) * 3, m[1], .9) : '');
      if (rf > 0) { var a2 = P(u + .035, (c - 1) * gapY + 18), z2 = P(u - .015, c * gapY - 18), m2 = [(a2[0] + z2[0]) / 2, (a2[1] + z2[1]) / 2], gl = .5 + .5 * Math.sin(t * 4 + b);
        bonds += G('', '<circle cx="' + f(m2[0]) + '" cy="' + f(m2[1]) + '" r="' + f(9 + gl * 3) + '" fill="' + ORANGE + '" opacity=".22"/>' + line([a2, z2], ORANGE, 3.4) + '<circle cx="' + f(m2[0]) + '" cy="' + f(m2[1]) + '" r="4.6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1"/>', rf); }
    }
  }
  return place(x, y, s, bonds + out);
}
function water(x, y, s) { return place(x, y, s || 1, '<circle cx="-9" cy="-7" r="6" fill="#f4f6f8" stroke="' + INK + '" stroke-width="1.3"/><circle cx="9" cy="-7" r="6" fill="#f4f6f8" stroke="' + INK + '" stroke-width="1.3"/><circle cx="0" cy="2" r="10" fill="#4f86b0" stroke="' + INK + '" stroke-width="1.5"/><circle cx="-3" cy="-1" r="3" fill="#fff" opacity=".6"/>'); }

// ════════ 7. THE CUTICLE CLOSE (after SEM photos of hair): a lash segment lying across, its surface a stack of thin
//  overlapping scales whose free edges point to the tip (right); damage lifts edges, cracks them and chips them off so the
//  fibrous cortex shows underneath ══
function cuticle(x, y, s, o) {
  o = o || {}; var d = o.damage || 0, out = "", L = 760, R = 90;
  var body = [[-L / 2, -R], [-L / 4, -R - 2], [0, -R - 3], [L / 4, -R - 4], [L / 2, -R - 5], [L / 2, R - 5], [L / 4, R - 4], [0, R - 3], [-L / 4, R - 2], [-L / 2, R]];
  var under = ""; for (var i = 0; i < 26; i++) { var yy = -R + i * 7; under += line([[-L / 2, yy], [0, yy + Math.sin(i) * 2], [L / 2 + 30, yy]], i % 2 ? KERD : KER, 5); }
  var sc = "";
  for (i = 0; i < 22; i++) {
    var ex = -L / 2 + 26 + i * 34 + (rnd(i) - .5) * 8, id = i, pts = [];
    for (var j = 0; j <= 10; j++) { var v = -R + j * R / 5; pts.push([ex + Math.cos(v / R * 1.4) * 14 + (rnd(id * 20 + j) - .5) * 7, v]); }
    var lifted = rnd(id * 3 + 1) < d, chip = lifted && rnd(id * 7) < .5;
    // the scale's face: from this edge back to the previous one, lit at the edge, shadowed just under it
    sc += '<path d="' + CR(pts, false) + '" stroke="#5b3a1d" stroke-width="' + (lifted ? 12 : 7) + '" fill="none" opacity="' + (lifted ? .45 : .28) + '" transform="translate(' + (lifted ? 7 : 4) + ' 0)" filter="url(#lcsoft)"/>';
    if (chip) { var cy = (rnd(id * 9) - .5) * R, hole = [[ex - 30, cy - 26], [ex + 2, cy - 30], [ex + 12, cy - 4], [ex + 4, cy + 26], [ex - 26, cy + 22], [ex - 36, cy]];
      sc += clipTo(hole, under) + line(hole.concat([hole[0]]), INK, 1.8); }
    sc += line(pts, lifted ? INK : "#7b5330", lifted ? 2.6 : 1.8) + line(pts.map(function (p) { return [p[0] - 2.5, p[1]]; }), "#fff", 1.4, ' opacity=".6"');
    if (lifted && !chip) { var c0 = rnd(id * 5) * R - R / 2; sc += line([[ex + 2, c0], [ex - 14, c0 + 12], [ex - 8, c0 + 24], [ex - 24, c0 + 36]], ORANGE, 2.2) + line([[ex + 2, c0 - 40], [ex - 12, c0 - 30]], ORANGE, 1.8); }
  }
  out += solid(body, CUT, 2.4) + clipTo(body, '<rect x="' + (-L / 2) + '" y="' + (-R) + '" width="' + (L + 40) + '" height="' + (2 * R) + '" fill="url(#lccu)" opacity=".55"/>' + sc + '<rect x="' + (-L / 2) + '" y="' + (-R * .75) + '" width="' + (L + 40) + '" height="16" fill="#fff" opacity=".25"/>');
  out += '<path d="' + CR(body, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return place(x, y, s, out);
}

// ════════ 8. THE UPPER LID MARGIN IN SECTION (after sagittal eyelid diagrams): skin and epidermis in front, the orbicularis
//  in bundles, the tarsal plate with a meibomian gland, the conjunctiva behind on the eyeball, the cornea and iris; three lash
//  follicles slanting in the front of the margin, each with its sheath, bulb and papilla and a Zeis gland. o.newHair: the
//  middle follicle grows a new lash (o.grow 0..1) ══
function eyelidCut(x, y, s, o) {
  o = o || {}; var out = "", g = o.grow == null ? 1 : o.grow;
  // the eye behind: sclera shell, cornea dome, the iris and the lens in section
  out += solid([[170, -420], [380, -380], [460, -200], [460, 420], [190, 420], [150, 260], [140, 100], [150, -100]], SCL, 2, 'lcs');
  out += '<path d="' + CR([[150, 120], [112, 170], [104, 250], [128, 320], [176, 360]], false) + '" fill="#d8e7ec" fill-opacity=".6" stroke="' + INK + '" stroke-width="2"/>';
  out += solid([[170, 150], [190, 150], [192, 240], [184, 330], [168, 330], [176, 240]], IRIS, 1.6) + '<ellipse cx="240" cy="240" rx="40" ry="80" fill="#eef3f5" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>';
  // the lid: front skin (left), back conjunctiva (right), the margin at the bottom
  var LID = [[-150, -420], [-170, -250], [-170, -100], [-150, 20], [-118, 100], [-90, 150], [-20, 166], [60, 162], [120, 140], [140, 40], [150, -200], [160, -420]];
  out += solid(LID, "#f2cdb5", 2.4, 'lcs');
  var inner = "";
  inner += line([[-150, -420], [-170, -250], [-170, -100], [-150, 20], [-118, 100], [-90, 150]], "#e1a387", 18) + line([[160, -420], [150, -200], [140, 40], [120, 140], [60, 162]], CONJ, 16);
  // orbicularis bundles (front half), the levator tendon above the tarsus
  for (var i = 0; i < 46; i++) { var yy = -400 + i * 11, xx = -132 + (i % 3) * 22 + (yy > -60 ? (yy + 60) * .12 : 0), w = 18, h = 8;
    inner += '<ellipse cx="' + f(xx) + '" cy="' + f(yy) + '" rx="' + w / 2 + '" ry="' + h / 2 + '" fill="' + (i % 2 ? MUS : MUSD) + '" stroke="' + INK + '" stroke-width=".9"/>' + '<ellipse cx="' + f(xx + 22) + '" cy="' + f(yy + 5) + '" rx="' + w / 2 + '" ry="' + h / 2 + '" fill="' + (i % 2 ? MUSD : MUS) + '" stroke="' + INK + '" stroke-width=".9"/>'; }
  inner += solid([[0, -420], [40, -420], [44, -150], [16, -140]], "#efe5d1", 1.4);
  // the tarsus with one long meibomian gland of grape-like acini on a central duct opening at the margin
  var TAR = [[10, -150], [120, -160], [130, 20], [118, 140], [30, 150], [0, 20]];
  inner += solid(TAR, TARS, 2, 'lcs');
  var gl = line([[66, -140], [70, 158]], GLANDD, 4); for (var j = 0; j < 16; j++) { var gy = -134 + j * 18; gl += '<ellipse cx="54" cy="' + gy + '" rx="10" ry="9" fill="' + GLAND + '" stroke="' + GLANDD + '" stroke-width="1.1"/><ellipse cx="84" cy="' + (gy + 9) + '" rx="10" ry="9" fill="' + GLAND + '" stroke="' + GLANDD + '" stroke-width="1.1"/>'; }
  inner += clipTo(TAR, gl);
  out += clipTo(LID, inner) + '<path d="' + CR(LID, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // lash follicles: three, slanting down and forward to the front of the margin
  [[-58, 30, .2, 0], [-30, 50, .14, 1], [-84, 60, .3, 2]].forEach(function (F) {
    var bx = F[0], by = F[1], a = Math.PI / 2 + F[2], len = 150 - by, ex = bx + Math.cos(a) * len, ey = by + Math.sin(a) * len, nx = -Math.sin(a), ny = Math.cos(a), k = F[3];
    out += solid([[bx + nx * 14, by + ny * 14], [ex + nx * 7, ey + ny * 7], [ex - nx * 7, ey - ny * 7], [bx - nx * 14, by - ny * 14]], "#e7b097", 1.3, 'lcs');
    out += '<ellipse cx="' + f(bx + nx * 22 + Math.cos(a) * 40) + '" cy="' + f(by + ny * 22 + Math.sin(a) * 40) + '" rx="9" ry="13" fill="' + GLAND + '" stroke="' + INK + '" stroke-width="1.2" transform="rotate(' + f(a * 57.3 - 90) + ' ' + f(bx + nx * 22 + Math.cos(a) * 40) + ' ' + f(by + ny * 22 + Math.sin(a) * 40) + ')"/>';
    out += G('translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(a * 57.3 - 90) + ')', solid([[-17, 4], [-14, -14], [0, -22], [14, -14], [17, 4], [8, 14], [-8, 14]], "#6b4228", 1.6) + '<ellipse cx="0" cy="-6" rx="7" ry="9" fill="#d77a6a" stroke="' + INK + '" stroke-width="1.1"/>' + line([[0, -22], [0, -40]], "#c4574d", 2));
    var isNew = k === 1 && o.newHair, outL = isNew ? 20 + 170 * g : 210 - k * 30;
    out += lashSvg(bx + Math.cos(a) * 10, by + Math.sin(a) * 10, a, len + outL, 7, isNew ? 1.4 * g : 2.1 + k * .15, isNew ? "#2c211a" : LASH);
  });
  out += '<circle cx="70" cy="161" r="4" fill="' + GLANDD + '"/>';
  return place(x, y, s, out);
}

// ════════ 9. PROPS (after product photos): the mascara wand, a steam iron pressing a shirt, a copper wire bent until it
//  cracks, the phone with the bio link ══
function mascara(x, y, s, rot, o) { o = o || {}; var out = "";
  out += solid([[-260, -14], [-60, -16], [-60, 16], [-260, 14]], "#1d1b22", 2) + '<rect x="-250" y="-12" width="180" height="6" fill="#fff" opacity=".22"/>' + solid([[-60, -10], [0, -8], [0, 8], [-60, 10]], "#c7a35b", 1.8);
  out += line([[0, 0], [120, 0]], "#6d6a70", 5);
  for (var i = 0; i < 40; i++) { var bx = 120 + i * 3, a = i * .9, l = 24 * Math.sin(Math.min(1, (i + 2) / 42) * Math.PI) + 8; out += line([[bx, 0], [bx + Math.cos(a) * 2, -l * Math.cos(a)]], "#121016", 2.6); out += line([[bx, 0], [bx + 2, l * Math.cos(a + 1.5)]], "#25222a", 2.2); }
  out += '<ellipse cx="180" cy="0" rx="62" ry="18" fill="#121016" opacity=".55"/>';
  return place(x, y, s, out, rot); }
function iron(x, y, s, o) { o = o || {}; var t = now(), out = "";
  // seen from above at an angle (after photos of a steam iron on a shirt): the board's pointed end with its striped cover,
  // a shirt laid out (collar, yoke seam, placket with buttons, pocket, a sleeve folded across), wrinkled behind the iron and
  // flat with a sharp pressed crease where it has passed, then the iron: steel soleplate rim, white body, blue water tank,
  // the handle arching over with its steam and spray buttons, the dial, the cord; steam puffing out of the soleplate
  var BOARD = [[-330, 40], [-250, -150], [-120, -210], [360, -220], [360, 300], [-120, 290], [-250, 240]];
  var cover = ""; for (var i = -12; i < 30; i++) cover += line([[-360 + i * 26, -240], [-300 + i * 26, 320]], "#c3ccd3", 3, ' opacity=".6"');
  out += solid(BOARD, "#e6ebee", 2.4, 'lcs') + clipTo(BOARD, cover) + '<path d="' + CR(BOARD, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the shirt: body, collar at the left, placket down the middle (horizontal here), pocket, the folded sleeve
  var SH = [[-210, -150], [330, -160], [340, 250], [-200, 240], [-226, 120], [-230, -40]];
  out += solid(SH, "#f4f6f8", 2.2, 'lcs');
  out += solid([[-232, -40], [-170, -70], [-150, 0], [-170, 70], [-232, 110], [-250, 40]], "#fbfcfd", 2, 'lcs') + line([[-170, -70], [-196, 30], [-170, 70]], "#b9c4cc", 2);
  out += line([[-160, 40], [340, 36]], "#b9c4cc", 2.4) + line([[-160, 54], [340, 50]], "#b9c4cc", 2.4);
  for (i = 0; i < 6; i++) { var bx = -110 + i * 80; out += '<circle cx="' + bx + '" cy="45" r="7" fill="#f6f6f2" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + (bx - 2) + '" cy="44" r="1.2" fill="' + INK + '"/><circle cx="' + (bx + 2) + '" cy="46" r="1.2" fill="' + INK + '"/>'; }
  out += solid([[180, 100], [270, 98], [272, 190], [226, 206], [182, 190]], "#f4f6f8", 1.8) + line([[180, 112], [270, 110]], "#b9c4cc", 1.6);
  // wrinkles on the part the iron hasn't reached (left), the crisp crease where it has (right)
  for (i = 0; i < 9; i++) { var wx = -140 + rnd(i * 3) * 160, wy = -130 + rnd(i * 7) * 120; out += line([[wx, wy], [wx + 30, wy + 8 + rnd(i) * 10], [wx + 60, wy - 4]], "#aab6bf", 2.2) + line([[wx + 2, wy + 4], [wx + 32, wy + 12 + rnd(i) * 10], [wx + 62, wy]], "#fff", 1.6, ' opacity=".8"'); }
  out += line([[90, -150], [340, -156]], "#7e8d99", 3) + line([[90, -146], [340, -152]], "#fff", 2.4) + hatchBand([[100, -138], [330, -144]], 10, .4);
  // the iron
  var IX = 40, IY = -70;
  var SOLE = [[-170, 20], [-120, -40], [-40, -62], [120, -60], [170, -40], [176, 30], [140, 60], [-20, 66], [-120, 54]].map(function (p) { return [p[0] + IX, p[1] + IY]; });
  out += '<path d="' + CR(SOLE.map(function (p) { return [p[0] + 14, p[1] + 26]; }), true) + '" fill="#2a2016" opacity=".18" filter="url(#lcsoft)"/>';
  out += solid(SOLE, "url(#lcmet)", 2.2);
  var BODY = SOLE.map(function (p) { return [IX + (p[0] - IX) * .9 + 6, IY + (p[1] - IY) * .82 - 16]; });
  out += solid(BODY, "#f5f6f7", 2.2, 'lcv');
  out += solid([[-150, -2], [-110, -36], [-50, -48], [-30, -20], [-60, 18], [-120, 24]].map(function (p) { return [p[0] + IX, p[1] + IY - 10]; }), "#8fbfdc", 1.6, 'lcs') + line([[-130, -10], [-70, -34]].map(function (p) { return [p[0] + IX, p[1] + IY - 10]; }), "#fff", 2, ' opacity=".7"');
  var HND = [[-60, -30], [-40, -96], [40, -110], [130, -90], [150, -40]].map(function (p) { return [p[0] + IX, p[1] + IY]; });
  out += '<path d="' + CR(HND, false) + '" stroke="' + INK + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + CR(HND, false) + '" stroke="#4f7aa0" stroke-width="28" fill="none" stroke-linecap="round"/><path d="' + CR(HND.slice(0, 4).map(function (p) { return [p[0] - 2, p[1] - 8]; }), false) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".35"/>';
  out += '<ellipse cx="' + (IX - 30) + '" cy="' + (IY - 96) + '" rx="12" ry="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="' + (IX - 6) + '" cy="' + (IY - 104) + '" rx="10" ry="7" fill="#e9eef2" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<ellipse cx="' + (IX + 70) + '" cy="' + (IY - 8) + '" rx="22" ry="15" fill="#eef1f3" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + (IX + 70) + ' ' + (IY - 8) + ' l14 -8" stroke="' + ORANGE + '" stroke-width="3"/>';
  out += line([[IX + 170, IY - 30], [IX + 230, IY - 60], [IX + 300, IY - 40], [IX + 360, IY - 80]], "#3f4954", 7);
  for (i = 0; i < 5; i++) { var sy = (t * 32 + i * 20) % 100, op = 1 - sy / 100, sx = IX - 190 - i * 10; out += '<path d="' + CR([[sx, IY + 10 - sy], [sx - 14, IY - 8 - sy], [sx, IY - 26 - sy], [sx - 14, IY - 44 - sy]], false) + '" stroke="#ffffff" stroke-width="9" fill="none" stroke-linecap="round" opacity="' + f(op * .9) + '"/><path d="' + CR([[sx, IY + 10 - sy], [sx - 14, IY - 8 - sy], [sx, IY - 26 - sy], [sx - 14, IY - 44 - sy]], false) + '" stroke="#b7c3cc" stroke-width="2" fill="none" opacity="' + f(op) + '"/>'; }
  return place(x, y, s, out); }
function wire(x, y, s, o) { o = o || {}; var t = now(), out = "", k = o.k == null ? .6 : o.k, ang = .5 + (o.flex ? Math.sin(t * 3) * .45 : 0);
  // two ghost positions behind (bent back and forth), then the wire now, its bend whitened and cracking
  function bentWire(a, col, op) { var A = [[-240, 0], [-60, 0], [0, 0]], B = [[0, 0], [Math.cos(-a) * 240, Math.sin(-a) * 240]], r = "";
    [A, B].forEach(function (p) { r += line(p, INK, 22) + line(p, col, 17) + line(p.map(function (q) { return [q[0], q[1] - 4]; }), "#fff", 3, ' opacity=".55"') + line(p.map(function (q) { return [q[0], q[1] + 5]; }), "#7a3e16", 2, ' opacity=".5"'); });
    return G('', r, op); }
  out += bentWire(-.55, "#d9a77c", .35) + bentWire(1.0, "#d9a77c", .35) + bentWire(ang, "#c9824a", 1);
  out += '<path d="M-40 -60 A70 70 0 0 1 40 -70" stroke="' + ORANGE + '" stroke-width="3" fill="none" marker-end=""/><path d="M40 -70 l-12 -2 l6 10 z" fill="' + ORANGE + '"/><path d="M-40 60 A70 70 0 0 0 40 70" stroke="' + ORANGE + '" stroke-width="3" fill="none"/><path d="M40 70 l-12 2 l6 -10 z" fill="' + ORANGE + '"/>';
  out += '<circle cx="0" cy="0" r="14" fill="#f0d2b6" stroke="' + INK + '" stroke-width="2"/>' + line([[-8, -10], [2, -2], [-4, 6], [4, 12]], INK, 2.4) + line([[6, -12], [10, -4]], ORANGE, 2.2);
  return place(x, y, s, out); }
function phone(x, y, s, o) { o = o || {}; var t = now(), k = o.tap || 0, out = "";
  out += '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#lcglass)" stroke="' + INK + '" stroke-width="3"/><rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#lcv)"/>';
  out += '<rect x="-131" y="-150" width="5" height="40" rx="2" fill="#3a3f4a"/><rect x="126" y="-170" width="5" height="70" rx="2" fill="#3a3f4a"/>';
  out += '<rect x="-114" y="-236" width="228" height="472" rx="26" fill="#fbf8f1"/>';
  out += '<rect x="-34" y="-226" width="68" height="18" rx="9" fill="#151820"/>';
  out += '<text x="96" y="-180" text-anchor="end" style="font:700 12px \'Noto Sans\';fill:#2a2016">9:41</text>';
  out += '<circle cx="62" cy="-130" r="36" fill="#f6efe0" stroke="' + ORANGE + '" stroke-width="3"/><text x="62" y="-128" text-anchor="middle" style="font:800 16px \'Noto Sans Arabic\';fill:#2a2016">إيه</text><text x="62" y="-110" text-anchor="middle" style="font:800 12px \'Noto Sans Arabic\';fill:#bd552f">الحكاية؟</text>';
  [["٢٤٠", "فيديو"], ["١٢٠ك", "متابع"]].forEach(function (q, i) { out += '<text x="' + (-20 - i * 60) + '" y="-134" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">' + q[0] + '</text><text x="' + (-20 - i * 60) + '" y="-114" text-anchor="middle" style="font:600 12px \'Noto Sans Arabic\';fill:#6d6a64">' + q[1] + '</text>'; });
  out += '<text x="96" y="-70" text-anchor="end" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">إيه الحكاية؟</text>';
  out += '<rect x="-60" y="-56" width="156" height="7" rx="3" fill="#d8d1c2"/><rect x="-20" y="-42" width="116" height="7" rx="3" fill="#d8d1c2"/>';
  var glow = .5 + .5 * Math.sin(t * 5);
  out += '<rect x="-98" y="-24" width="196" height="44" rx="22" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="-98" y="-24" width="196" height="44" rx="22" fill="none" stroke="#8fc0e0" stroke-width="' + f(4 + glow * 5) + '" opacity="' + f(.3 + .4 * glow) + '"/>' +
         '<text x="8" y="5" text-anchor="middle" style="font:800 17px \'Noto Sans Arabic\';fill:#fff">اللينك في البايو</text><path d="M-74 -6 a6 6 0 0 1 8 -8 l6 6 a6 6 0 0 1 -8 8 M-62 6 a6 6 0 0 1 -8 8 l-6 -6 a6 6 0 0 1 8 -8" stroke="#fff" stroke-width="2.4" fill="none"/>';
  var thumbs = ["#d9c9a8", "#c9b48d", "#e0cfae"]; for (var i = 0; i < 6; i++) { var tx = -106 + (i % 3) * 72, ty = 40 + Math.floor(i / 3) * 98; out += '<rect x="' + tx + '" y="' + ty + '" width="68" height="94" fill="' + thumbs[i % 3] + '" stroke="' + INK + '" stroke-width="1"/><path d="M' + (tx + 28) + ' ' + (ty + 38) + ' l14 9 l-14 9 z" fill="#fff" opacity=".8"/>'; }
  if (k > 0) { out += '<circle cx="0" cy="-2" r="' + f(14 + k * 50) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - k) + '"/><circle cx="0" cy="-2" r="14" fill="' + BLUE + '" opacity=".35"/>'; }
  return place(x, y, s, out); }

// a macrofibril: the keratin rope, three strands twisted round each other
function rope(x, y, s, L) { L = L || 300; var out = "", segs = 150;
  for (var c = 0; c < 3; c++) for (var i = 0; i < segs; i++) { var u1 = i / segs, u2 = (i + 1) / segs, p1 = u1 * 7 * Math.PI + c * 2.09, p2 = u2 * 7 * Math.PI + c * 2.09, z = Math.cos(p1);
    var a = [-L / 2 + u1 * L, Math.sin(p1) * 34], b = [-L / 2 + u2 * L, Math.sin(p2) * 34];
    var seg = '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + (z > 0 ? [KER, KERL, "#c99a62"][c] : KERD) + '" stroke-width="' + (z > 0 ? 26 : 20) + '" stroke-linecap="round"/>';
    out = z > 0 ? out + '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + INK + '" stroke-width="29" stroke-linecap="butt" opacity=".9"/>' + seg + '<path d="M' + f(a[0]) + ' ' + f(a[1] - 4) + ' L' + f(b[0]) + ' ' + f(b[1] - 4) + '" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>' : seg + out; }
  return place(x, y, s, out); }
// ═══════════════════════════ «مكواة الشعر» additions ═══════════════════════════
var HAIR = "#5a3a24", HAIRD = "#3b2519", HAIRL = "#8a6040", DRY = "#9a7550", CER = "#e9d8c8", CERD = "#c9b3a0", HOT = "#e2572a";
function P(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function rot(p, c, a) { var co = Math.cos(a), si = Math.sin(a), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * co - dy * si, c[1] + dx * si + dy * co]; }
function steamPuff(x, y, t, n, sc) { var out = ""; sc = sc || 1;   // curls of steam rising, each fading as it climbs
  for (var i = 0; i < (n || 4); i++) { var k = ((t * .45 + i / (n || 4)) % 1), yy = y - k * 110 * sc, xx = x + Math.sin(k * 6 + i) * 14 * sc + (i - (n || 4) / 2) * 12 * sc;
    out += '<path d="' + CR([[xx, yy + 20 * sc], [xx - 10 * sc, yy + 6 * sc], [xx + 4 * sc, yy - 8 * sc], [xx - 6 * sc, yy - 24 * sc]], false) + '" stroke="#fff" stroke-width="' + f(9 * sc) + '" fill="none" stroke-linecap="round" opacity="' + f(.75 * (1 - k)) + '"/>' +
      '<path d="' + CR([[xx, yy + 20 * sc], [xx - 10 * sc, yy + 6 * sc], [xx + 4 * sc, yy - 8 * sc], [xx - 6 * sc, yy - 24 * sc]], false) + '" stroke="#9aa8b3" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="' + f(.8 * (1 - k)) + '"/>'; }
  return out; }

// ════════ A. THE FLAT IRON in profile (after the photos: two long arms hinged at the back, the front half a metal plate
//  housing with rows of vent holes, the plates — ceramic, on a floating cushion — along the inner faces, a heat-proof tip,
//  the handle half in matte black with the LED temperature window, + / − buttons, the power button, a lock slider by the
//  hinge, the swivel collar and the cord). o.open 0..1 swings the top arm up; o.glow heats the plates; o.temp the display ══
function flatIron(x, y, s, o) {
  o = o || {}; var t = now(), out = "", A = -(o.open || 0) * .32, H = [300, 0], gl = o.glow || 0;
  function arm(top) { var sg = top ? -1 : 1, r = "";
    var body = [[-300, 3], [-302, 22], [-292, 40], [-268, 47], [-60, 48], [30, 49], [60, 56], [250, 58], [296, 50], [316, 30], [314, 3]].map(function (p) { return [p[0], p[1] * sg]; });
    var head = [[-300, 3], [-302, 22], [-292, 40], [-268, 47], [-60, 48], [30, 49], [40, 3]].map(function (p) { return [p[0], p[1] * sg]; });
    var grip = [[30, 3 * sg], [30, 49 * sg], [60, 56 * sg], [250, 58 * sg], [296, 50 * sg], [316, 30 * sg], [314, 3 * sg]];
    r += solid(grip, "#34373e", 2.2);
    r += '<path d="M' + f(-300) + ' ' + f(3 * sg) + ' L-302 ' + f(22 * sg) + ' Q-300 ' + f(40 * sg) + ' -268 ' + f(47 * sg) + ' L30 ' + f(49 * sg) + ' L40 ' + f(3 * sg) + ' Z" fill="url(#lcmet)" stroke="' + INK + '" stroke-width="2.2"/>';
    r += '<path d="M-300 ' + f(3 * sg) + ' L-302 ' + f(22 * sg) + ' Q-300 ' + f(40 * sg) + ' -268 ' + f(47 * sg) + ' L30 ' + f(49 * sg) + ' L40 ' + f(3 * sg) + ' Z" fill="#000" filter="url(#lcsol)"/>';
    // the heat-proof tip
    r += P('M-300 ' + f(3 * sg) + ' L-302 ' + f(22 * sg) + ' Q-300 ' + f(40 * sg) + ' -268 ' + f(47 * sg) + ' L-262 ' + f(3 * sg) + ' Z', "#2d2f35", 2);
    // vent holes in two staggered rows, smaller toward the tip (as in the photo)
    for (var i = 0; i < 15; i++) { var hx = -240 + i * 18, rr = 2.4 + i * .1; r += '<ellipse cx="' + f(hx) + '" cy="' + f(sg * 22) + '" rx="' + f(rr) + '" ry="' + f(rr * 1.2) + '" fill="#4a4f56"/><ellipse cx="' + f(hx + 9) + '" cy="' + f(sg * 34) + '" rx="' + f(rr * .85) + '" ry="' + f(rr) + '" fill="#4a4f56"/>'; }
    r += line([[-262, sg * 12], [30, sg * 12]], "#fff", 2, ' opacity=".55"');
    // rubber grip ribs and a shine along the handle
    for (i = 0; i < 6; i++) r += line([[120 + i * 18, sg * 12], [120 + i * 18, sg * 50]], "#24262b", 2);
    r += line([[60, sg * 14], [290, sg * 14]], "#fff", 2.4, ' opacity=".18"');
    // the plate on the inner face: ceramic on a floating cushion (a thin rubber gap)
    r += '<rect x="-262" y="' + f(top ? -8 : 3) + '" width="292" height="5" fill="' + (gl > 0 ? "url(#hsHot)" : CER) + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (!top) { // the bottom arm carries the controls: LED window, + / −, power button
      r += '<rect x="80" y="18" width="70" height="24" rx="5" fill="#101214" stroke="' + INK + '" stroke-width="1.6"/><text x="115" y="36" text-anchor="middle" style="font:700 17px \'Noto Sans\';fill:#ff5a3c">' + (o.temp || 200) + '°</text>';
      r += '<circle cx="176" cy="30" r="8" fill="#2a2c31" stroke="#6b7078" stroke-width="1.4"/><path d="M172 30 H180 M176 26 V34" stroke="#c9cfd4" stroke-width="1.6"/><circle cx="198" cy="30" r="8" fill="#2a2c31" stroke="#6b7078" stroke-width="1.4"/><path d="M194 30 H202" stroke="#c9cfd4" stroke-width="1.6"/>';
      r += '<circle cx="240" cy="32" r="11" fill="#2a2c31" stroke="#6b7078" stroke-width="1.6"/><path d="M240 25 V32 M234.5 28 A7 7 0 1 0 245.5 28" stroke="' + (o.on === false ? "#8d969d" : "#ff5a3c") + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    } else r += '<rect x="250" y="-40" width="28" height="12" rx="5" fill="#5d626a" stroke="' + INK + '" stroke-width="1.4"/><rect x="254" y="-38" width="10" height="8" rx="3" fill="#c9cfd4"/>';
    return r; }
  // the cord: swivel collar with ridges, then the cable curling away
  out += line([[330, 0], [380, 10], [420, 50], [470, 60], [520, 30]], "#1d1f23", 11) + line([[330, -2], [380, 8], [420, 48], [470, 58], [520, 28]], "#4a4f56", 3);
  out += P('M312 -16 L340 -13 L340 13 L312 16 Z', "#2a2c31", 2) + line([[320, -14], [320, 14]], "#55595f", 1.6) + line([[330, -13], [330, 13]], "#55595f", 1.6);
  var bottom = arm(false), topA = arm(true);
  // the gap between the arms when open: the hinge pin
  out += bottom + G('rotate(' + f(A * 57.3) + ' ' + H[0] + ' ' + H[1] + ')', topA) + '<circle cx="300" cy="0" r="6" fill="#8d969d" stroke="' + INK + '" stroke-width="1.6"/>';
  if (gl > 0) out += '<rect x="-262" y="-10" width="292" height="20" fill="#ff7a3c" opacity="' + f(.18 * gl * (.8 + .2 * Math.sin(t * 5))) + '" filter="url(#lcsoft)"/>';
  if (o.steam) out += steamPuff(-120, -60, t, 5, 1.1);
  return place(x, y, s, out);
}

// ════════ B. A TRESS OF HAIR hanging (many strands, seeded): above o.cut it is ironed straight and glossy, below it keeps
//  its waves and frizz; o.ends: dry split ends; o.wet: dark wet strands with drops; o.n strands ══
function tress(x, y, s, o) {
  o = o || {}; var t = now(), out = "", N = o.n || 46, L = o.L || 560, cut = o.cut == null ? -1 : o.cut, W0 = o.w || 90, col = o.wet ? "#3a2418" : (o.dry ? DRY : HAIR);
  // body: a filled mass behind the strands so it reads solid
  var mass = [];
  for (var j = 0; j <= 20; j++) { var yy = j / 20 * L * .93, k = clamp((yy - cut) / 60); mass.push([-W0 / 2 - k * (8 + 6 * Math.sin(yy * .05)) - yy / L * W0 * .12, yy]); }
  for (j = 0; j <= 6; j++) mass.push([lerp(-W0 / 2 - W0 * .1, W0 / 2 + W0 * .1, j / 6), L * (j % 2 ? .96 : .9)]);   // the ends: tapered clumps, not a cut line
  for (j = 20; j >= 0; j--) { yy = j / 20 * L * .93; k = clamp((yy - cut) / 60); mass.push([W0 / 2 + k * (8 + 6 * Math.sin(yy * .05 + 1)) + yy / L * W0 * .12, yy]); }
  out += '<path d="' + CR(mass, true) + '" fill="' + col + '" opacity=".9"/>' + vol(mass, 'lcv');
  for (var i = 0; i < N; i++) {
    var x0 = (i / (N - 1) - .5) * W0, ph = rnd(i) * 6.3, amp = 10 + rnd(i * 3) * 10, len = L * (.9 + rnd(i * 5) * .1), pts = [];
    for (j = 0; j <= 28; j++) { yy = j / 28 * len; var wv = yy > cut ? amp * Math.sin(yy * .035 + ph) * clamp((yy - cut) / 60) : 0; pts.push([x0 * (1 + yy / L * .25) + wv + (o.frizz && yy > cut ? (rnd(i * 31 + j) - .5) * 8 : 0), yy]); }
    var sh = i % 3 === 0 ? (o.wet ? "#5a3a28" : HAIRL) : i % 3 === 1 ? HAIRD : col;
    out += line(pts, sh, 1.6 + rnd(i * 7) * 1.2);
    if (o.ends && rnd(i * 11) < .55) { var e = pts[pts.length - 1], b = pts[pts.length - 4]; out += line([b, [e[0] - 9, e[1] + 14]], DRY, 1.3) + line([b, [e[0] + 8, e[1] + 12]], DRY, 1.3) + line([[e[0] + 8, e[1] + 12], [e[0] + 12, e[1] + 22]], DRY, 1); }
    if (o.frizz && rnd(i * 13) < .35) { var q = pts[10 + Math.floor(rnd(i) * 16)]; if (q[1] > cut) out += line([q, [q[0] + (x0 > 0 ? 16 : -16), q[1] - 6], [q[0] + (x0 > 0 ? 22 : -22), q[1] + 4], [q[0] + (x0 > 0 ? 30 : -30), q[1] - 3]], HAIRL, 1); }
  }
  // the gloss band on the straight part (light catches ironed hair)
  if (cut > 40) out += clipTo(mass, '<path d="M' + f(-W0) + ' ' + f(cut * .3) + ' Q0 ' + f(cut * .3 + 26) + ' ' + f(W0) + ' ' + f(cut * .3) + '" stroke="#fff" stroke-width="' + f(Math.min(30, cut * .1)) + '" fill="none" opacity=".3" filter="url(#lcsoft)"/>');
  if (o.wet) for (i = 0; i < 6; i++) { var p = ((t * .5 + i / 6) % 1); out += drop(-30 + i * 14, L + p * 120, 6, "#8fbfdc"); }
  return place(x, y, s, out);
}

// ════════ C. ONE HAIR CUT OPEN along its length (after hair-shaft cross-section diagrams and SEM of «bubble hair»): the
//  cuticle's roof-tile scales on the outside, the cortex of keratin fibres, the medulla in the core; o.water shows water
//  molecules held between the fibres; o.boil 0..1 jiggles them, then they turn into steam bubbles that grow and swell the
//  shaft; o.crack lifts and cracks the scales; o.snap 0..1 breaks it at the bubbles ══
var BUB = [[-150, -30, 16], [-95, 24, 22], [-40, -18, 28], [10, 30, 20], [55, -34, 24], [100, 10, 30], [150, -20, 20], [190, 28, 18], [-120, 44, 12], [130, 44, 13], [30, -48, 12], [-10, 4, 14], [75, 48, 11]];
function hairCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", L = 560, R = 78, b = o.boil || 0, sw = clamp(b * 1.4 - .3), sn = o.snap || 0;
  function bulge(xx) { var v = 0; BUB.forEach(function (q) { v += Math.exp(-Math.pow((xx - q[0]) / 50, 2)) * q[2] * .45; }); return v * sw; }
  function half(sg, x0, x1) { var pts = []; for (var j = 0; j <= 30; j++) { var xx = lerp(x0, x1, j / 30); pts.push([xx, sg * (R + bulge(xx))]); } return pts; }
  function body(x0, x1, dx) {
    var top = half(-1, x0, x1), bot = half(1, x0, x1).reverse(), sh = top.concat(bot), r = "";
    var inner = "";
    // cortex fibres
    for (var i = 0; i < 22; i++) { var vy = -R * .82 + i * R * .078, fp = []; for (var j = 0; j <= 16; j++) { var xx = lerp(x0, x1, j / 16); fp.push([xx, vy * (1 + bulge(xx) / R) + Math.sin(j * 1.7 + i) * 1.6]); } inner += line(fp, i % 2 ? KERD : KERL, 1.5, ' opacity=".85"'); }
    // spindle cells
    for (i = 0; i < 26; i++) { var cx = lerp(x0, x1, rnd(i * 4)), cy = (rnd(i * 6) - .5) * R * 1.4; inner += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="18" ry="3" fill="' + KERD + '" opacity=".45"/>'; }
    // medulla core
    inner += '<rect x="' + f(x0) + '" y="-11" width="' + f(x1 - x0) + '" height="22" fill="' + MED + '" opacity=".85"/>' + line([[x0, -11], [x1, -11]], KERD, 1.2) + line([[x0, 11], [x1, 11]], KERD, 1.2);
    // water molecules: blue H2O between the fibres, jiggling as it heats; then bubbles
    if (o.water && b < .45) for (i = 0; i < 26; i++) { var wx = lerp(-260, 260, rnd(i * 9 + 1)), wy = (rnd(i * 17) - .5) * R * 1.5, jg = b * 14; if (wx < x0 || wx > x1) continue;
      inner += water(wx + Math.sin(t * 20 + i) * jg, wy + Math.cos(t * 23 + i) * jg, .55); }
    if (b > 0) BUB.forEach(function (q, i) { var rr = q[2] * clamp(b * 1.6 - .25 - (i % 4) * .08) * (1 + .04 * Math.sin(t * 6 + i)); if (rr < 1.5 || q[0] < x0 || q[0] > x1) return;
      var by = q[1] * (1 + bulge(q[0]) / R);
      inner += '<ellipse cx="' + f(q[0]) + '" cy="' + f(by) + '" rx="' + f(rr * 1.25) + '" ry="' + f(rr) + '" fill="#f6efe2" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + f(q[0]) + '" cy="' + f(by) + '" rx="' + f(rr * 1.25) + '" ry="' + f(rr) + '" fill="url(#lcin)"/>' +
        '<ellipse cx="' + f(q[0] - rr * .4) + '" cy="' + f(by - rr * .4) + '" rx="' + f(rr * .3) + '" ry="' + f(rr * .18) + '" fill="#fff" opacity=".9"/>'; });
    r += shape(sh, KER, 0) + clipTo(sh, '<rect x="' + f(x0) + '" y="' + f(-R * 1.6) + '" width="' + f(x1 - x0) + '" height="' + f(R * 3.2) + '" fill="url(#lccu)" opacity=".35"/>' + inner) + vol(sh, 'lcs');
    // the cuticle: a band along each edge with roof-tile scale edges; crack lifts them
    var cu = ""; for (i = 0; i < 30; i++) { var ex = x0 + 8 + i * (x1 - x0) / 30; if (ex > x1 - 6) break; [-1, 1].forEach(function (sg) { var yb = sg * (R + bulge(ex)), lift = o.crack && rnd(i * 3 + sg + 5) < o.crack;
        cu += line([[ex, yb - sg * 13], [ex + 6, yb - sg * 6], [ex + 8 + (lift ? 8 : 0), yb + sg * (lift ? 8 : 0)]], lift ? INK : CUTD, lift ? 2.2 : 1.6);
        if (lift && i % 2) cu += line([[ex + 3, yb - sg * 12], [ex - 3, yb - sg * 20], [ex + 4, yb - sg * 26]], ORANGE, 1.6); }); }
    r += clipTo(sh, line(half(-1, x0, x1).map(function (p) { return [p[0], p[1] + 7]; }), CUT, 14) + line(half(1, x0, x1).map(function (p) { return [p[0], p[1] - 7]; }), CUT, 14)) + cu;
    r += '<path d="' + CR(sh, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    return G(dx ? 'translate(' + f(dx) + ' 0)' : "", r);
  }
  if (sn > 0) { // snapped between the two biggest bubbles: jagged ends pull apart
    out += body(-L / 2, 60, -sn * 40) + body(66, L / 2, sn * 40);
    out += G('translate(' + f(-sn * 40) + ' 0)', line([[60, -R - 20], [48, -40], [70, -10], [50, 20], [66, 50], [56, R + 20]], INK, 2.4)) + G('translate(' + f(sn * 40) + ' 0)', line([[66, -R - 20], [54, -40], [76, -10], [56, 20], [72, 50], [62, R + 20]], INK, 2.4));
    for (var i = 0; i < 6; i++) out += line([[63 + (rnd(i) - .5) * 30, (rnd(i * 2) - .5) * 140], [63 + (rnd(i) - .5) * 60 * sn, (rnd(i * 2) - .5) * 160]], ORANGE, 2, ' opacity="' + f(1 - sn) + '"');
  } else out += body(-L / 2, L / 2, 0);
  return place(x, y, s, out);
}
// ════════ D. THE HAIR END-ON, under the microscope (after SEM cross-sections): cuticle ring, cortex, medulla; o.holes 0..1
//  fills the cortex with steam holes until it reads like a sponge ══
function hairEnd(x, y, s, o) {
  o = o || {}; var h = o.holes || 0, out = "", R = 150;
  var ring = []; for (var i = 0; i < 40; i++) { var a = i / 40 * 6.283; ring.push([Math.cos(a) * R * (1 + (rnd(i) - .5) * .05), Math.sin(a) * R * .9 * (1 + (rnd(i + 9) - .5) * .05)]); }
  out += '<circle cx="0" cy="0" r="' + (R + 46) + '" fill="#d9d4c6" stroke="' + INK + '" stroke-width="3"/><circle cx="0" cy="0" r="' + (R + 46) + '" fill="url(#lcin)"/>';
  out += solid(ring, CUT, 2.4);
  var inn = ring.map(function (p) { return [p[0] * .88, p[1] * .88]; }); out += solid(inn, KER, 1.8);
  var dots = ""; for (i = 0; i < 60; i++) { var a2 = rnd(i * 3) * 6.283, rr = Math.sqrt(rnd(i * 7)) * R * .78; dots += '<circle cx="' + f(Math.cos(a2) * rr) + '" cy="' + f(Math.sin(a2) * rr * .9) + '" r="3.4" fill="' + KERL + '" stroke="' + KERD + '" stroke-width=".8"/>'; }
  out += clipTo(inn, dots) + '<ellipse cx="6" cy="-4" rx="24" ry="20" fill="' + MED + '" stroke="' + KERD + '" stroke-width="1.4"/>';
  for (i = 0; i < 46; i++) { if (rnd(i * 5 + 2) > h) continue; var a3 = rnd(i * 13) * 6.283, r3 = 38 + Math.sqrt(rnd(i * 19)) * R * .62, rh = 6 + rnd(i * 23) * 16 * h;
    out += '<ellipse cx="' + f(Math.cos(a3) * r3) + '" cy="' + f(Math.sin(a3) * r3 * .9) + '" rx="' + f(rh) + '" ry="' + f(rh * .8) + '" fill="#2f2219" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="' + f(Math.cos(a3) * r3 + rh * .2) + '" cy="' + f(Math.sin(a3) * r3 * .9 + rh * .25) + '" rx="' + f(rh * .6) + '" ry="' + f(rh * .35) + '" fill="#6b4a30" opacity=".7"/>'; }
  for (i = 0; i < 10; i++) { var a4 = i / 10 * 6.283 + .2; out += line([[Math.cos(a4) * R * .9, Math.sin(a4) * R * .81], [Math.cos(a4) * R * 1.02, Math.sin(a4) * R * .92]], CUTD, 1.4); }
  out += '<circle cx="0" cy="0" r="' + (R + 46) + '" fill="none" stroke="#3a3d44" stroke-width="14"/><circle cx="0" cy="0" r="' + (R + 53) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  return place(x, y, s, out);
}
// ════════ E. A LAB THERMOMETER (glass stem, bulb, red spirit, ticks 0–250 °C) with marks: water boils at 100, the iron at 180–200 ══
function thermo(x, y, s, o) {
  o = o || {}; var T = o.t == null ? 200 : o.t, out = "", H = 560, y0 = 230, sc = H / 250;
  out += '<rect x="-26" y="' + f(y0 - H - 30) + '" width="52" height="' + f(H + 40) + '" rx="26" fill="#eef4f7" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<rect x="-26" y="' + f(y0 - H - 30) + '" width="52" height="' + f(H + 40) + '" rx="26" fill="url(#lcv)"/>';
  out += '<circle cx="0" cy="' + (y0 + 40) + '" r="44" fill="#d2402a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="0" cy="' + (y0 + 40) + '" r="44" fill="url(#lcv)"/><ellipse cx="-14" cy="' + (y0 + 24) + '" rx="12" ry="8" fill="#fff" opacity=".55"/>';
  out += '<rect x="-7" y="' + f(y0 - T * sc) + '" width="14" height="' + f(T * sc + 20) + '" fill="#d2402a" stroke="' + INK + '" stroke-width="1.2"/><rect x="-5" y="' + f(y0 - T * sc) + '" width="4" height="' + f(T * sc + 20) + '" fill="#f39a86"/>';
  for (var v = 0; v <= 250; v += 10) { var ty = y0 - v * sc, big = v % 50 === 0; out += line([[26, ty], [26 + (big ? 22 : 12), ty]], INK, big ? 2.4 : 1.4); if (big) out += '<text x="' + 80 + '" y="' + f(ty + 7) + '" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:' + INK + '">' + v + '</text>'; }
  out += line([[-20, y0 - H - 10], [-20, y0 + 10]], "#fff", 4, ' opacity=".6"');
  return place(x, y, s, out);
}
// ════════ F. A POPCORN KERNEL (after the photo of half-popped kernels): a glossy yellow-orange teardrop hull with the pale
//  tip cap and the germ, cut open to show the starch and the drop of water inside; o.heat steams it, o.pop 0..1 bursts
//  the hull and the white flake foams out in lumps ══
function kernel(x, y, s, o) {
  o = o || {}; var t = now(), out = "", p = o.pop || 0, hh = o.heat || 0;
  var K = [[0, -92], [40, -84], [66, -52], [70, -6], [52, 44], [22, 82], [0, 96], [-22, 82], [-52, 44], [-70, -6], [-66, -52], [-40, -84]];
  if (p < 1) {
    var kk = 1 - p * .2;
    out += '<path d="' + CR(K.map(function (q) { return [q[0] * kk + 8, q[1] * kk + 10]; }), true) + '" fill="#2a2016" opacity=".16" filter="url(#lcsoft)"/>';
    out += G(p > 0 ? 'scale(' + f(kk) + ')' : '', solid(K, "#e7a73a", 2.4) +
      '<path d="' + CR([[-40, 20], [-20, -40], [22, -46], [40, 10], [20, 62], [-14, 64]], true) + '" fill="#f2d48a" opacity=".85"/>' +              // germ patch
      '<path d="' + CR([[-14, 74], [0, 70], [14, 74], [8, 94], [-8, 94]], true) + '" fill="#f6e7c2" stroke="' + INK + '" stroke-width="1.6"/>' +   // tip cap
      (o.cut ? clipTo(K, '<path d="M-80 -100 L10 -100 L-6 110 L-80 110 Z" fill="#fbf3dc"/>' + (function () { var d = ""; for (var i = 0; i < 26; i++) d += '<circle cx="' + f(-60 + rnd(i) * 60) + '" cy="' + f(-80 + rnd(i * 3) * 160) + '" r="' + f(3 + rnd(i * 5) * 4) + '" fill="#efe2bd" stroke="#d8c48e" stroke-width=".8"/>'; return d; })() +
        drop(-28 + Math.sin(t * 18) * hh * 3, -8, 18 * (1 - p * .5), "#5f9ccc") + line([[-6, -100], [-6, 110]], INK, 2)) : '') +
      '<ellipse cx="-26" cy="-50" rx="16" ry="26" fill="#fff" opacity=".45" transform="rotate(20 -26 -50)"/>');
    if (p > .2) out += line([[-10, -88], [4, -60], [-8, -30], [10, 0]], INK, 2) + line([[30, -70], [20, -40]], INK, 1.6);
  }
  if (p > 0) { // the flake: lumps of white foam bursting out
    var k = clamp((p - .25) / .75), lumps = [[0, -80, 70], [-70, -40, 56], [70, -50, 60], [-40, 30, 58], [50, 30, 54], [0, -10, 64], [-90, 20, 40], [95, 0, 40], [10, 70, 44]], fl = "";
    lumps.forEach(function (q, i) { var rr = q[2] * k; if (rr < 2) return; var pts = []; for (var j = 0; j < 10; j++) { var a = j / 10 * 6.283, w = rr * (1 + (rnd(i * 20 + j) - .5) * .35); pts.push([q[0] * k + Math.cos(a) * w, q[1] * k + Math.sin(a) * w]); }
      fl += solid(pts, "#fbf5e3", 2) + line(pts.slice(2, 6).map(function (pp) { return [pp[0] * .9 + q[0] * k * .1, pp[1] * .9 + q[1] * k * .1]; }), "#e2d4ad", 1.4); });
    out += fl + (p > .4 ? solid([[-30, 70], [0, 60], [30, 70], [20, 100], [-20, 100]].map(function (q) { return [q[0], q[1] + 30 * k]; }), "#e7a73a", 2) : "");
  }
  if (hh > 0 && p < .3) out += steamPuff(0, -110, t, 3, .8);
  return place(x, y, s, out);
}
// ════════ G. HAIRDRESSING SCISSORS (after salon scissors photos): two long slim blades crossing at the pivot screw, the
//  finger ring with its rest tang and the offset thumb ring; o.open 0..1 ══
function scissors(x, y, s, o) {
  o = o || {}; var a = (o.open == null ? .3 : o.open) * .32, out = "";
  function half(sg) { var r = "";
    r += P('M0 ' + f(-6 * sg) + ' L-300 ' + f(-2 * sg) + ' Q-306 0 -300 ' + f(2 * sg) + ' L0 ' + f(8 * sg) + ' Z', "url(#lcmet)", 2);
    r += line([[-290, 0], [-10, 3 * sg]], "#fff", 1.4, ' opacity=".8"');
    r += P('M0 ' + f(-6 * sg) + ' L60 ' + f(-6 * sg) + ' Q90 ' + f(-4 * sg) + ' 110 ' + f(18 * sg) + ' L96 ' + f(26 * sg) + ' Q80 ' + f(10 * sg) + ' 56 ' + f(10 * sg) + ' L0 ' + f(10 * sg) + ' Z', "url(#lcmet)", 2);
    var cx = 132, cy = (sg > 0 ? 44 : 30) * sg, rx = sg > 0 ? 34 : 28;
    r += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .8) + '" fill="none" stroke="' + INK + '" stroke-width="14"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .8) + '" fill="none" stroke="#c9cfd4" stroke-width="10"/><ellipse cx="' + (cx - 6) + '" cy="' + (cy - 4) + '" rx="' + rx + '" ry="' + (rx * .8) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
    if (sg > 0) r += P('M150 78 Q176 96 196 92 Q180 84 166 70 Z', "url(#lcmet)", 1.8);
    return r; }
  out += G('rotate(' + f(-a * 57.3) + ')', half(-1)) + G('rotate(' + f(a * 57.3) + ')', half(1));
  out += '<circle cx="0" cy="0" r="11" fill="#8d969d" stroke="' + INK + '" stroke-width="2"/><path d="M-6 0 H6" stroke="' + INK + '" stroke-width="2"/>';
  return place(x, y, s, out);
}
// ════════ H. THE HEAT-PROTECTANT SPRAY (after the photo: a clear aqua cylinder with a rounded shoulder, a black pump-spray
//  head with its nozzle and the liquid inside); o.spray 0..1 puffs a mist cone ══
function spray(x, y, s, o) {
  o = o || {}; var t = now(), out = "", sp = o.spray || 0;
  var B = [[-62, -150], [-62, 210], [-56, 226], [56, 226], [62, 210], [62, -150], [44, -186], [24, -196], [-24, -196], [-44, -186]];
  out += '<ellipse cx="10" cy="232" rx="90" ry="14" fill="#2a2016" opacity=".16" filter="url(#lcsoft)"/>';
  out += P('M' + B.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z', "#a9dce0", 2.4, ' opacity=".9"');
  out += '<path d="M-58 -60 L-58 210 Q-52 222 0 222 Q52 222 58 210 L58 -60 Q0 -48 -58 -60 Z" fill="#6cc2cb" opacity=".75"/>';
  out += vol(B, 'lcv') + line([[-44, -150], [-44, 200]], "#fff", 7, ' opacity=".55"') + line([[40, -140], [40, 200]], "#2a2016", 4, ' opacity=".12"');
  out += '<rect x="-40" y="-40" width="80" height="120" rx="6" fill="#f7f3ea" stroke="' + INK + '" stroke-width="1.6" opacity=".95"/>' + T2("واقي", 0, 10, 22) + T2("حرارة", 0, 40, 20);
  out += P('M-26 -196 L-26 -232 L26 -232 L26 -196 Z', "#1d1f23", 2) + P('M-20 -232 L-20 -262 Q0 -272 20 -262 L20 -232 Z', "#2a2c31", 2) + P('M20 -258 L46 -256 L46 -244 L20 -242 Z', "#2a2c31", 1.6);
  out += line([[-14, -226], [-14, -200]], "#fff", 2, ' opacity=".35"');
  if (sp > 0) for (var i = 0; i < 30; i++) { var k = ((t * 1.4 + i / 30) % 1), a = (rnd(i) - .5) * .7; out += '<circle cx="' + f(50 + Math.cos(a) * k * 220) + '" cy="' + f(-250 + Math.sin(a) * k * 220) + '" r="' + f(2 + k * 4) + '" fill="#bfe3ea" stroke="#7fb2bd" stroke-width=".8" opacity="' + f(sp * (1 - k)) + '"/>'; }
  return place(x, y, s, out);
}
function T2(txt, x, y, sz) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:' + INK + '">' + txt + '</text>'; }
// ════════ I. A KITCHEN SCALE with a hank of hair on the pan (the odd fact: hair soaks up to a third of its weight) ══
function scale(x, y, s, o) {
  o = o || {}; var out = "", wet = o.wet || 0, g = Math.round(lerp(30, 40, wet));
  out += '<ellipse cx="0" cy="96" rx="200" ry="18" fill="#2a2016" opacity=".16" filter="url(#lcsoft)"/>';
  out += solid([[-180, 0], [180, 0], [196, 70], [180, 92], [-180, 92], [-196, 70]], "#e8ebee", 2.4);
  out += '<rect x="-80" y="26" width="160" height="46" rx="6" fill="#26302a" stroke="' + INK + '" stroke-width="2"/><text x="0" y="62" text-anchor="middle" style="font:700 32px \'Noto Sans\';fill:#9be38a">' + g + ' g</text>';
  out += '<circle cx="130" cy="48" r="12" fill="#cfd5d9" stroke="' + INK + '" stroke-width="1.6"/>';
  out += solid([[-170, -10], [170, -10], [160, 0], [-160, 0]], "url(#lcmet)", 2);
  out += G('translate(' + f(70 + wet * 8) + ' -34) rotate(90)', tress(0, 0, .5, { n: 30, L: 280, w: wet ? 70 : 90, cut: wet ? 600 : -1, wet: wet > .5 }));
  return place(x, y, s, out);
}
return { flatIron: flatIron, tress: tress, hairCut: hairCut, hairEnd: hairEnd, thermo: thermo, kernel: kernel, scissors: scissors, spray: spray, scale: scale, steamPuff: steamPuff, T2: T2, rope: rope, DEFS: DEFS, eyeFront: eyeFront, curlerFront: curlerFront, eyeSide: eyeSide, curlerSide: curlerSide, lashCut: lashCut, keratin: keratin,
  water: water, cuticle: cuticle, eyelidCut: eyelidCut, mascara: mascara, iron: iron, wire: wire, phone: phone, drop: drop, lashSvg: lashSvg,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, LASH: LASH } };
})();
