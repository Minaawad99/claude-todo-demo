/* «لبس الجرّاحين الأخضر» — shared helpers of the sketch hand (curves, volume, clip) and the front-view eye, taken from
   «مكبس الرموش» / «البروتين» (videos/lash-curler, videos/keratin-hair). The episode's own drawings are in draw.js. */
var GS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="gsh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="gshf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="gsv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="gss" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="gsin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="gsmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="gsmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="gspad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="gscu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="gsiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="gsscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="gsskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="gsfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="gslidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="gsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="gssol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="gsfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="gssoft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="gsblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "gsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "gsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#gsh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'gsv') + ')" stroke="none"/>' + (id === 'gsin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#gssol)"/>'); }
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
  out += '<rect x="-420" y="-520" width="840" height="900" fill="url(#gsskin)"/>';
  // the bony socket shade above, and the under-eye fold
  out += '<path d="' + CR([[-230, -40], [-170, -150], [-60, -170], [60, -168], [170, -140], [235, -50]], false) + '" stroke="' + SKIND + '" stroke-width="26" fill="none" opacity=".35" filter="url(#gssoft)"/>';
  out += line([[-140, 72], [-60, 96], [40, 98], [130, 74]], SKIND, 3, ' opacity=".6"') + line([[-110, 108], [-20, 126], [80, 116]], SKIND, 2, ' opacity=".35"');
  // the brow: an arch of single hairs, dense at the head, thinning to the tail
  out += '<path d="' + CR([[-190,-138],[-120,-178],[0,-196],[110,-186],[190,-150]], false) + '" stroke="#6a5040" stroke-width="26" fill="none" transform="translate(0 34)" opacity=".35" filter="url(#gssoft)"/>';
  for (var i = 0; i < 300; i++) { var u = rnd(i * 3.1), v = rnd(i * 7.7) - .5, bx = -190 + u * 380, by = -150 - 40 * Math.sin((u * .92 + .04) * Math.PI) + v * 26 * (1.2 - u * .6) + u * 18;
    var ang = u < .25 ? -1.25 + u * 2 : -.4 + (u - .25) * .5, Lh = 26 - u * 10 + rnd(i) * 8; out += lashSvg(bx, by + 10, ang, Lh, 3.2 - u * 1.2, .25, i % 4 ? BROW : "#5a4434"); }
  // the lid: crease line with a soft shadow band, the lid skin lighter, a little shine on the lid
  var CRS = [[-160, -20], [-120, -78], [-50, -108], [20, -112], [90, -96], [140, -64], [172, -18]];
  out += shape(CRS.concat([[152, 2]]).concat(UP.slice().reverse().slice(1)), LID, 0) + vol(CRS.concat(UP.slice().reverse()), 'gss');
  out += '<path d="' + CR(CRS, false) + '" stroke="' + LIDD + '" stroke-width="16" fill="none" opacity=".55" filter="url(#gssoft)"/>' + line(CRS, INK, 2.2) + hatchBand(CRS.map(function (p) { return [p[0], p[1] - 7]; }), 10, .6);
  out += '<ellipse cx="10" cy="-88" rx="40" ry="8" fill="#fff" opacity=".28" filter="url(#gssoft)"/>';
  // the eyeball: sclera, vessels, iris, pupil, lid shadow on the ball
  var ix = look[0] * 40, iy = -14 + look[1] * 14 + (1 - open) * 20, ball = "";
  ball += '<rect x="-160" y="-90" width="320" height="140" fill="' + SCL + '"/><rect x="-160" y="-90" width="320" height="140" fill="url(#gsscl)"/>';
  for (i = 0; i < 5; i++) { var side = i % 2 ? 1 : -1, sy = -20 + rnd(i + 40) * 50, sx = side * 150; var pts = [[sx, sy]]; for (var j = 1; j < 5; j++) pts.push([sx - side * j * (14 + rnd(i * 9 + j) * 8), sy + (rnd(i * 5 + j) - .5) * 18]); ball += line(pts, "#c4574d", .9 + rnd(i) * .5, ' opacity=".55"'); }
  var g = '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="url(#gsiris)"/>';
  for (i = 0; i < 110; i++) { var a = i / 110 * Math.PI * 2 + rnd(i) * .03, r1 = 24 + rnd(i * 2) * 6, r2 = 58 - rnd(i * 3) * 8;
    g += '<path d="M' + f(ix + Math.cos(a) * r1) + ' ' + f(iy + Math.sin(a) * r1) + ' Q' + f(ix + Math.cos(a + .05) * (r1 + r2) / 2) + ' ' + f(iy + Math.sin(a + .05) * (r1 + r2) / 2) + ' ' + f(ix + Math.cos(a) * r2) + ' ' + f(iy + Math.sin(a) * r2) + '" stroke="' + (i % 3 ? IRISL : IRISD) + '" stroke-width="' + (i % 3 ? .9 : .7) + '" opacity="' + (i % 3 ? .55 : .45) + '" fill="none"/>'; }
  var col = []; for (i = 0; i < 28; i++) { var a2 = i / 28 * Math.PI * 2, rr = 34 + (i % 2 ? 4 : -2) + rnd(i + 9) * 3; col.push([ix + Math.cos(a2) * rr, iy + Math.sin(a2) * rr]); }
  g += '<path d="' + CR(col, true, .5) + '" fill="none" stroke="' + IRISD + '" stroke-width="1.4" opacity=".7"/>';
  for (i = 0; i < 12; i++) { var a3 = rnd(i * 11) * 6.28, rc = 40 + rnd(i * 13) * 14; g += '<ellipse cx="' + f(ix + Math.cos(a3) * rc) + '" cy="' + f(iy + Math.sin(a3) * rc) + '" rx="3.2" ry="1.6" transform="rotate(' + f(a3 * 57.3) + ' ' + f(ix + Math.cos(a3) * rc) + ' ' + f(iy + Math.sin(a3) * rc) + ')" fill="' + IRISD + '" opacity=".6"/>'; }
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="62" fill="none" stroke="#24130a" stroke-width="5" opacity=".75"/>';
  var pr = 21 + Math.sin(t * .7) * .8; g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(pr) + '" fill="#100b08"/>';
  g += '<rect x="' + f(ix + 14) + '" y="' + f(iy - 34) + '" width="20" height="15" rx="5" fill="#fff" opacity=".92" transform="rotate(-12 ' + f(ix + 24) + ' ' + f(iy - 26) + ')"/><circle cx="' + f(ix - 22) + '" cy="' + f(iy + 22) + '" r="4" fill="#fff" opacity=".7"/>';
  g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="64" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  ball += g + '<path d="' + CR(UP, false) + '" stroke="url(#gslidsh)" stroke-width="40" fill="none" transform="translate(0 16)"/>';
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
return { DEFS: DEFS, eyeFront: eyeFront, solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, clipD: clipD, hatchBand: hatchBand,
  f: f, rnd: rnd, lerp: lerp, clamp: clamp, now: now, sample: sample, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, LASH: LASH } };
})();
