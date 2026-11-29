/* «كبسولة منع الحمل» — the episode's own drawings (sketch style). Self-contained SVG builders, used by shots.js and review.html.
   Every anatomical drawing is traced from a real photograph or a real anatomy plate listed in ../refs/SOURCES.md, and
   most of them first appear as that real photo (IM.photo) which then dissolves into the drawing (the user's choice: «الاتنين»).
   Panel units: 640 × 786. */
var IM = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#e8b49a", SKIND = "#cf9478", EPI = "#d9907d", EPID = "#c27a68", DER = "#efc4b4", DERD = "#e2ad9c", FAT = "#ece2bd", FATL = "#d8cb9c",
    MUS = "#c0675a", MUSD = "#a2524a", MUSL = "#d98a7c", BONE = "#efe6cf", BONED = "#d8cba8", ART = "#b8463a", VEIN = "#4a6f8a", NERVE = "#e6cf86",
    ROD = "#f4f1e8", RODD = "#d9d3c2", HORM = "#bd552f", MUCUS = "#e7d9a6", UT = "#d98f86", UTD = "#bd7068", UTL = "#efb8ae", OVA = "#ead2c0", OVAD = "#cfae98";
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function lerp(a, b, k) { return a + (b - a) * k; }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function PC(pts) {   // closed smooth path through midpoints
  var n = pts.length, m = function (i) { var a = pts[i % n], b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, s = m(0), d = "M" + f(s[0]) + " " + f(s[1]);
  for (var i = 1; i <= n; i++) { var c = pts[i % n], e = m(i); d += " Q" + f(c[0]) + " " + f(c[1]) + " " + f(e[0]) + " " + f(e[1]); } return d + " Z";
}
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + PC(pts) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + (+op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function hatchIn(d) { return '<path d="' + d + '" fill="url(#hatch)" stroke="none"/>'; }
var CN = 0;

// ── the real photo, laid on the paper like a print with tape, labelled «صورة حقيقية»; k 0..1 fades it in, dis 0..1 dissolves
// it into the drawing that the shot lays on top (the photo goes pale and grey while the ink lines draw over it).
// crop = [sx, sy, sw, sh] in the photo's own pixels (natural size nw × nh), placed into box x, y, w, h.
function photo(src, nw, nh, crop, x, y, w, h, k, dis, o) {
  o = o || {}; k = cl(k == null ? 1 : k); dis = cl(dis || 0); if (k <= 0 || dis >= 1) return "";
  var id = "ph" + (++CN), sx = w / crop[2], sy = h / crop[3], s = Math.max(sx, sy);
  var iw = nw * s, ih = nh * s, ix = x - crop[0] * s - (crop[2] * s - w) / 2, iy = y - crop[1] * s - (crop[3] * s - h) / 2;
  var rot = o.rot == null ? -1.5 : o.rot, cx = x + w / 2, cy = y + h / 2;
  var g = '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath>' +
    '<rect x="' + f(x - 10) + '" y="' + f(y - 10) + '" width="' + f(w + 20) + '" height="' + f(h + 20) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<g clip-path="url(#' + id + ')"><image href="' + src + '" x="' + f(ix) + '" y="' + f(iy) + '" width="' + f(iw) + '" height="' + f(ih) + '" preserveAspectRatio="none" style="filter:grayscale(' + f(dis * .9) + ') sepia(' + f(.15 + dis * .3) + ')"/></g>' +
    '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="none" stroke="' + INK + '" stroke-width="1.2"/>';
  // two strips of tape on the corners
  g += G('rotate(-28 ' + f(x + 18) + ' ' + f(y - 2) + ')', '<rect x="' + f(x - 22) + '" y="' + f(y - 14) + '" width="80" height="24" fill="#e9dcb4" opacity=".85"/>') +
       G('rotate(-28 ' + f(x + w - 18) + ' ' + f(y + h + 2) + ')', '<rect x="' + f(x + w - 58) + '" y="' + f(y + h - 10) + '" width="80" height="24" fill="#e9dcb4" opacity=".85"/>');
  if (o.tag !== false) { var tw = 128, tx = x + w - tw + 4, ty = y + h - 18; g += '<rect x="' + f(tx) + '" y="' + f(ty - 22) + '" width="' + tw + '" height="34" rx="6" fill="' + INK + '"/><text x="' + f(tx + tw / 2) + '" y="' + f(ty + 2) + '" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#fbf8f1">صورة حقيقية</text>'; }
  return G('rotate(' + f(rot) + ' ' + f(cx) + ' ' + f(cy) + ')', g, k * (1 - dis));
}

// ── the implant: a flexible rod 40 mm × 2 mm (ratio 20:1), rounded ends, milky white, a faint core. x, y = its centre; L its
// length in px; ang in degrees. o.cut: 0..1 the outer skin peels to show the core full of hormone; o.rel: 0..1 hormone dots
// seeping out all around (calm, continuous); o.glow: a soft orange halo
function rod(x, y, L, ang, o) {
  o = o || {}; var r = L / 40, g = "";
  if (o.glow) g += '<rect x="' + f(-L / 2 - 12) + '" y="' + f(-r - 12) + '" width="' + f(L + 24) + '" height="' + f(2 * r + 24) + '" rx="' + f(r + 12) + '" fill="' + ORANGE + '" opacity="' + f(.18 * o.glow * (1 + .25 * Math.sin(now() * 2.4))) + '"/>';
  if (o.rel) for (var i = 0; i < 26; i++) {
    var u = (now() * .22 + rnd(i)) % 1, side = rnd(i + 7) > .5 ? 1 : -1, px = -L / 2 + L * rnd(i + 3), py = side * (r + 4 + u * 70 * o.rel);
    g += '<circle cx="' + f(px + Math.sin(now() + i) * 4) + '" cy="' + f(py) + '" r="' + f(Math.max(1.5, r * .45)) + '" fill="' + HORM + '" opacity="' + f(o.rel * (1 - u) * .9) + '"/>';
  }
  g += '<rect x="' + f(-L / 2) + '" y="' + f(-r) + '" width="' + f(L) + '" height="' + f(2 * r) + '" rx="' + f(r) + '" fill="' + ROD + '" stroke="' + INK + '" stroke-width="' + f(Math.min(2.2, Math.max(1.2, r * .35))) + '"/>';
  if (o.cut) {   // the core: ethylene-vinyl-acetate holding the hormone, as dots; the membrane drawn as a thin outer layer
    var k = cl(o.cut), cw = (L - 2 * r) * k;
    g += '<rect x="' + f(-L / 2 + r * .45) + '" y="' + f(-r * .55) + '" width="' + f(cw) + '" height="' + f(r * 1.1) + '" rx="' + f(r * .5) + '" fill="#f6e3d4" stroke="' + INK + '" stroke-width="1"/>';
    for (var j = 0; j < 60 * k; j++) g += '<circle cx="' + f(-L / 2 + r * .7 + rnd(j + 30) * (cw - r * .5)) + '" cy="' + f((rnd(j + 90) - .5) * r * .8) + '" r="' + f(Math.max(1.4, r * .13)) + '" fill="' + HORM + '"/>';
  } else g += '<rect x="' + f(-L / 2 + r) + '" y="' + f(-r * .35) + '" width="' + f(L - 2 * r) + '" height="' + f(r * .7) + '" rx="' + f(r * .35) + '" fill="' + RODD + '" opacity=".5"/>';
  g += '<path d="M' + f(-L / 2 + r) + ' ' + f(-r * .55) + ' H' + f(L / 2 - r) + '" stroke="#ffffff" stroke-width="' + f(Math.max(1, r * .3)) + '" stroke-linecap="round" opacity=".8"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ')', g);
}
// a matchstick at the same scale as the implant (a match is about 45 × 2–3 mm), for the «قد عود الكبريت» comparison
function match(x, y, L, ang) {
  var r = L / 40, g = '<rect x="' + f(-L / 2) + '" y="' + f(-r * 1.1) + '" width="' + f(L * .86) + '" height="' + f(2.2 * r) + '" fill="#e7cf98" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<ellipse cx="' + f(L * .4) + '" cy="0" rx="' + f(L * .085) + '" ry="' + f(r * 1.9) + '" fill="#a8392c" stroke="' + INK + '" stroke-width="1.6"/>' + line([[-L / 2 + 6, -r * .3], [L * .3, -r * .3]], "#f5e6c0", 1.4);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ')', g);
}
// the hormone as a little steroid mark (four fused rings: three hexagons and a pentagon), for chips and the release
function steroid(x, y, s, col) {
  s = s || 1; col = col || HORM; var hx = function (cx, cy, r) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; };
  var r = 10, w = r * Math.sqrt(3), g = poly(hx(0, 0, r), "none", 2.2).replace(INK, col) + poly(hx(w, 0, r), "none", 2.2).replace(INK, col) + poly(hx(w * 1.5, -r * 1.5, r), "none", 2.2).replace(INK, col);
  var cx = w * 2.4, cy = -r * 1.7, pe = []; for (var i = 0; i < 5; i++) { var a = -Math.PI + .3 + i * 2 * Math.PI / 5; pe.push([cx + 8.5 * Math.cos(a), cy + 8.5 * Math.sin(a)]); }
  g += poly(pe, "none", 2.2).replace(INK, col) + line([[w * 2.75, -r * 2.5], [w * 2.95, -r * 3.4]], col, 2.2);
  return G('translate(' + f(x - w * 1.2 * s) + ' ' + f(y + r * s) + ') scale(' + s + ')', g);
}

// ── the applicator, traced from the real Implanon photo (refs/photos/Implanon_01.jpg): a long white body with a flat grip
// at the back, the rising thumb rest with its row of grip dots, the slider, the needle at the front with the implant inside.
// x, y = the needle tip; s scale; o.slide 0..1 the needle withdraws back into the body (the implant stays behind)
function applicator(x, y, s, o) {
  o = o || {}; s = s || 1; var g = "", L = 520;
  var back = -o.slide * 90 || 0;
  // body (needle tip at 0,0 pointing left; body to the right)
  g += poly([[70, -16], [L, -30], [L + 14, -18], [L + 14, 14], [L, 22], [70, 12]], "#f6f4ee", 2.2);
  g += poly([[L - 150, -27], [L, -30], [L + 14, -18], [L - 140, -16]], "#e3e0d6", 1.6);    // the flat grip on top at the back
  g += '<path d="M120 -18 Q 200 -26 260 -62 Q 290 -78 312 -70 Q 300 -40 240 -24 Z" fill="#f6f4ee" stroke="' + INK + '" stroke-width="2"/>'; // thumb rest rising up
  for (var i = 0; i < 9; i++) g += '<circle cx="' + f(150 + i * 15) + '" cy="' + f(-22 - (i % 2) * 5 - i * 3) + '" r="2.6" fill="#d6d2c6" stroke="' + INK + '" stroke-width=".8"/>';
  g += '<rect x="' + f(250 + back * .2) + '" y="-12" width="70" height="12" rx="3" fill="#e3e0d6" stroke="' + INK + '" stroke-width="1.4"/>';   // the slider
  g += poly([[70, -16], [104, -18], [104, 13], [70, 12]], "#e9eef2", 1.6);   // the clear nose
  // the needle: steel, bevelled tip; the implant visible inside it as a pale line
  var nx = 0 - back * 0;
  g += G('translate(' + f(-back) + ' 0)', poly([[0, 0], [16, -5], [72, -5], [72, 5], [10, 5]], "#c9cdd2", 1.6) + line([[18, 0], [70, 0]], "#ffffff", 2.4, ' opacity=".8"'));
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')' + (o.rot ? ' rotate(' + o.rot + ')' : ""), g);
}
// a small local-anaesthetic syringe, needle at (x, y) pointing down-left; k plunger 0..1
function syringe(x, y, s, ang, k) {
  var g = poly([[0, 0], [40, -2], [40, 2]], "#c9cdd2", 1.2) + '<rect x="40" y="-9" width="110" height="18" rx="3" fill="#eef3f6" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<rect x="' + f(44) + '" y="-6" width="' + f(80 * (1 - (k || 0)) + 4) + '" height="12" fill="#cfe3ee"/>' + '<rect x="150" y="-14" width="6" height="28" fill="#eef3f6" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="' + f(128 - 80 * (k || 0)) + '" y="-4" width="' + f(70) + '" height="8" fill="#ddd" stroke="' + INK + '" stroke-width="1.2"/>' + '<rect x="' + f(196 - 80 * (k || 0)) + '" y="-13" width="6" height="26" fill="#eef3f6" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 1; i < 6; i++) g += line([[44 + i * 17, -9], [44 + i * 17, -3]], INK, 1);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + (s || 1) + ')', g);
}

// ── the upper arm cut across (a slice above the elbow), traced from a real cross-section (Gray's Anatomy plate «Cross-section
// through the middle of the arm», refs). Seen from below, front (biceps) up, inner side to the left: skin, fat under it,
// biceps in front, triceps behind, the humerus in the middle, and in the inner groove between them the brachial artery,
// its veins and the median and ulnar nerves. The implant lies just under the skin over the triceps, behind that groove.
// x, y = centre; s scale. o.implant 0..1 the rod (seen end-on); o.glow the groove highlight (danger zone)
function armSlice(x, y, s, o) {
  o = o || {}; var g = "";
  var skin = [[0, -170], [70, -158], [128, -118], [158, -54], [160, 20], [140, 92], [96, 146], [30, 170], [-40, 168], [-104, 142], [-148, 92], [-166, 24], [-160, -50], [-128, -114], [-70, -158]];
  g += shape(skin, SKIN, 2.6);
  var fat = skin.map(function (p) { return [p[0] * .9, p[1] * .9]; });
  g += shape(fat, FAT, 1.4);
  for (var i = 0; i < 30; i++) { var a = i / 30 * Math.PI * 2, r = 148 + (rnd(i) - .5) * 6; g += '<circle cx="' + f(Math.cos(a) * r * .98) + '" cy="' + f(Math.sin(a) * r * 1.02) + '" r="' + f(5 + rnd(i + 4) * 3) + '" fill="none" stroke="' + FATL + '" stroke-width="1.2"/>'; }
  // biceps (front, top) and brachialis under it
  g += shape([[-92, -112], [-40, -136], [26, -136], [88, -110], [112, -64], [92, -34], [36, -46], [-22, -48], [-82, -48], [-110, -74]], MUS, 2);
  g += line([[-60, -100], [-10, -112], [50, -104]], MUSL, 2) + line([[-70, -70], [0, -80], [70, -72]], MUSD, 1.6);
  g += shape([[-80, -44], [-20, -42], [40, -40], [96, -28], [100, 0], [60, 4], [-10, 2], [-72, -8]], MUSD, 1.8);
  // triceps (back, bottom), its three heads hinted
  g += shape([[-120, 34], [-70, 22], [0, 30], [70, 26], [124, 44], [128, 92], [84, 132], [20, 146], [-48, 142], [-100, 112], [-128, 74]], MUS, 2);
  g += line([[-40, 40], [-30, 90], [-36, 134]], MUSD, 1.6) + line([[40, 36], [44, 90], [36, 136]], MUSD, 1.6) + line([[-90, 60], [0, 70], [90, 60]], MUSL, 1.6);
  // the humerus
  g += '<ellipse cx="18" cy="14" rx="32" ry="28" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="18" cy="14" rx="15" ry="12" fill="#e9d79a" stroke="' + BONED + '" stroke-width="1.4"/>';
  // the inner groove (left): brachial artery, two veins, median nerve, ulnar nerve, basilic vein near the skin
  var gx = -122, gy = 6;
  if (o.glow) g += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(36 + 3 * Math.sin(now() * 2.2)) + '" fill="' + ORANGE + '" opacity="' + f(.22 * o.glow) + '"/>';
  g += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="9" fill="' + ART + '" stroke="' + INK + '" stroke-width="1.6"/>' +
       '<circle cx="' + f(gx - 13) + '" cy="' + f(gy - 9) + '" r="6" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(gx + 12) + '" cy="' + f(gy + 10) + '" r="6" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="1.4"/>' +
       '<circle cx="' + f(gx + 6) + '" cy="' + f(gy - 16) + '" r="6.5" fill="' + NERVE + '" stroke="' + INK + '" stroke-width="1.4"/>' +
       '<circle cx="' + f(gx + 4) + '" cy="' + f(gy + 30) + '" r="5.5" fill="' + NERVE + '" stroke="' + INK + '" stroke-width="1.4"/>' +
       '<circle cx="' + f(gx - 26) + '" cy="' + f(gy + 26) + '" r="7" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="1.4"/>';
  // the implant, end-on, just under the skin over the triceps, behind the groove
  if (o.implant) { var ip = [-112, 104]; g += G('', '<circle cx="' + ip[0] + '" cy="' + ip[1] + '" r="' + f(6 + 3 * (o.glowRod || 0) * (1 + .3 * Math.sin(now() * 2.4))) + '" fill="' + (o.glowRod ? ORANGE : ROD) + '" opacity="' + (o.glowRod ? .3 : 0) + '"/><circle cx="' + ip[0] + '" cy="' + ip[1] + '" r="5" fill="' + ROD + '" stroke="' + INK + '" stroke-width="1.6"/>', o.implant); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}

// ── the skin of the inner arm cut open lengthwise (as «طب إزاي؟» v20 cuts skin): epidermis, dermis, the fat under it with
// its round cells, then the thin fascia over the muscle. The implant lies flat in the top of the fat, parallel to the skin.
// x0, y0 top-left of the cut face; w width. o.rod: {x (0..1 centre), len (px), k (0..1 how far it has been pushed in from
// the right)}; o.needle: 0..1 the needle's depth along its path; o.rel 0..1 hormone seeping; o.cap: a capillary that the
// hormone enters and that flows to the right; o.flow 0..1 dots running in it
function skinCut(x0, y0, w, o) {
  o = o || {}; var dx = 40, dy = -50, E = 22, D = 150, F = 210, M = 120, g = "";
  var wav = function (y, n, a, ph) { var pts = []; for (var i = 0; i <= n; i++) pts.push([x0 + w * i / n, y + Math.sin(i * 1.7 + (ph || 0)) * a]); return pts; };
  g += poly([[x0, y0], [x0 + dx, y0 + dy], [x0 + w + dx, y0 + dy], [x0 + w, y0]], "#e4a593", 2);
  g += poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + dy + E + D + F + M], [x0 + w, y0 + E + D + F + M]], DERD, 2);
  // muscle at the bottom with fibres, the fascia line over it
  g += '<rect x="' + x0 + '" y="' + f(y0 + E + D + F) + '" width="' + w + '" height="' + M + '" fill="' + MUS + '"/>';
  for (var m = 0; m < 7; m++) g += line(wav(y0 + E + D + F + 16 + m * 16, 10, 2, m), MUSD, 1.4);
  g += line(wav(y0 + E + D + F, 14, 1.5), "#f3ece0", 5) + line(wav(y0 + E + D + F, 14, 1.5), INK, 1.2);
  // fat with its cells
  g += '<rect x="' + x0 + '" y="' + f(y0 + E + D) + '" width="' + w + '" height="' + F + '" fill="' + FAT + '"/>';
  for (var i = 0; i < 40; i++) { var row = Math.floor(i / 10), cx = x0 + 26 + (i % 10) * (w - 40) / 9 + (row % 2) * 22, cy = y0 + E + D + 28 + row * 52; if (cx < x0 + w - 16) g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(19 + rnd(i) * 5) + '" fill="#f4ecd0" stroke="' + FATL + '" stroke-width="1.6"/>'; }
  // dermis, a vessel network line, the epidermis
  g += '<rect x="' + x0 + '" y="' + f(y0 + E) + '" width="' + w + '" height="' + D + '" fill="' + DER + '"/>' + line(wav(y0 + E + D * .6, 12, 3), DERD, 2);
  var capY = y0 + E + D + 34;
  if (o.cap) {   // a small vein running through the top of the fat, beside the implant
    var cp = wav(capY + 50, 10, 6, 1);
    g += line(cp, INK, 13 + 0) + line(cp, "#9b3b33", 10);
    if (o.flow) for (var q = 0; q < 14; q++) { var u = (now() * .18 + q / 14) % 1, px = x0 + u * w, py = capY + 50 + Math.sin(u * 10 * 1.7 + 1) * 6; g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="3" fill="' + (q % 3 === 0 ? "#f2b37a" : "#e46a5a") + '" opacity="' + f(o.flow) + '"/>'; }
  }
  g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + E + '" fill="' + EPI + '"/>' + line(wav(y0 + E, 14, 2.5), EPID, 2);
  g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + (E + D + F + M) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  var ry = y0 + E + D + 18, R = o.rod;
  if (R) {
    var len = R.len || 300, cxr = x0 + w * (R.x == null ? .5 : R.x), k = R.k == null ? 1 : R.k;
    // pushed in from the right: the visible part is the length already inside
    g += '<clipPath id="rc' + (++CN) + '"><rect x="' + x0 + '" y="' + f(y0) + '" width="' + w + '" height="900"/></clipPath><g clip-path="url(#rc' + CN + ')">' +
      rod(cxr + len * (1 - k), ry, len, 0, { rel: o.rel || 0, glow: o.glow || 0 }) + '</g>';
  }
  if (o.needle != null) {   // the needle comes in from the right at a shallow angle, runs along just under the skin, then pulls back
    var nd = o.needle, tipX = x0 + w + 60 - nd * (w * .78), tipY = ry, ang = 0;
    g += G('translate(' + f(tipX) + ' ' + f(tipY) + ')', poly([[0, 0], [14, -5], [w, -5], [w, 5], [8, 5]], "#c9cdd2", 1.6) + line([[16, 0], [w, 0]], "#ffffff", 2, ' opacity=".7"'));
  }
  if (o.labels) {
    g += tagL(x0 + 30, y0 + E / 2, "الجلد", INK, -1, x0 - 6) + tagL(x0 + 30, y0 + E + D + 60, "دهن", OLIVE, -1, x0 - 6) + tagL(x0 + 30, y0 + E + D + F + 40, "عضلة", "#a2524a", -1, x0 - 6);
  }
  return { svg: g, rodY: ry, capY: capY + 50, top: y0, fat: y0 + E + D, muscle: y0 + E + D + F };
}
function tagL(x, y, txt, col, side, ax) {   // a short leader label off the left edge
  var w = txt.length * 13 + 24, tx = (ax || x) - 30, ty = y;
  return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="3.5" fill="' + col + '"/>' + line([[x, y], [tx, ty]], col, 1.6) +
    '<rect x="' + f(tx - w) + '" y="' + f(ty - 17) + '" width="' + w + '" height="32" rx="7" fill="' + col + '"/><text x="' + f(tx - w / 2) + '" y="' + f(ty + 6) + '" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>';
}

// ── the brain cut down the middle (sagittal), traced from a real midline section photo: the cerebrum's folds, the corpus
// callosum's arch, the cerebellum behind with its tree, the brainstem; and under the middle, the hypothalamus with the
// pituitary hanging from its stalk. x, y = the pituitary; s scale. o.sig 0..1 a signal pulse running down the stalk;
// o.stop: the pituitary quiet (grey) with a ✗-ready halo; o.hl 0..1 highlight on hypothalamus + pituitary
function brain(x, y, s, o) {
  // traced from the midline anatomy plates the user sent (front at the left, cerebellum at the right, the pituitary hanging
  // under the hypothalamus) and checked against the real specimen photo; local origin = the pituitary
  o = o || {}; var g = "", Q = function (pts) { return pts.map(function (p) { return [p[0] - 235, p[1] - 275]; }); };
  var cer = Q([[80, 245], [62, 175], [84, 105], [140, 55], [230, 25], [335, 20], [428, 40], [500, 80], [545, 138], [562, 198], [548, 248], [515, 268], [470, 262], [420, 246], [380, 236], [330, 240], [290, 236], [262, 250], [230, 256], [190, 250], [150, 256], [110, 252]]);
  g += shape(cer, "#eec1b4", 2.6);
  // the folds (gyri): wavy lines following the outline, as in the plates
  for (var r = 0; r < 4; r++) { var pts = []; for (var i = 0; i <= 22; i++) { var a = Math.PI * (1.02 + i * .043), rr = 205 - r * 34, cx = 310 - 235, cy = 175 - 275; pts.push([cx + Math.cos(a) * rr * 1.18 + 9 * Math.sin(i * 2.3 + r), cy + Math.sin(a) * rr * .74 + 9 * Math.cos(i * 1.9 + r * 2)]); } g += line(pts, "#c9978b", 2); }
  // cerebellum (back, lower right) with its tree (arbor vitae)
  var cb = Q([[416, 284], [446, 244], [508, 240], [548, 280], [542, 332], [490, 356], [438, 336]]);
  g += shape(cb, "#e2a99c", 2.2);
  for (var j = 0; j < 6; j++) { var aa = -1.2 + j * .5; g += line([[446 - 235, 297 - 275], [446 - 235 + Math.cos(aa) * 40, 297 - 275 + Math.sin(aa) * 34], [446 - 235 + Math.cos(aa) * 78, 297 - 275 + Math.sin(aa) * 52]], "#f7ede4", 3); }
  // brainstem: midbrain, pons (the bulge), medulla down to the cord
  g += shape(Q([[318, 236], [372, 240], [396, 290], [392, 336], [380, 384], [378, 446], [352, 446], [348, 384], [334, 330], [322, 286]]), "#ecd2b8", 2.2);
  g += '<ellipse cx="' + (382 - 235) + '" cy="' + (318 - 275) + '" rx="22" ry="36" fill="#e7c6a6" stroke="' + INK + '" stroke-width="1.6"/>';
  // corpus callosum (the white arch) and the ventricle under it
  g += shape(Q([[188, 186], [196, 150], [252, 112], [360, 104], [424, 132], [434, 168], [414, 176], [392, 148], [350, 132], [262, 138], [218, 166], [208, 190]]), "#f7f1e6", 2);
  g += shape(Q([[232, 170], [300, 146], [384, 152], [380, 168], [300, 164], [250, 184]]), "#bcd3df", 1.6);
  // thalamus (the egg in the middle)
  g += '<ellipse cx="' + (330 - 235) + '" cy="' + (196 - 275) + '" rx="40" ry="29" fill="#d9b2c6" stroke="' + INK + '" stroke-width="1.8"/>';
  // hypothalamus (under the thalamus, in front) and the pituitary on its stalk
  var hl = o.hl || 0;
  g += shape(Q([[244, 204], [300, 212], [296, 240], [262, 248], [240, 228]]), hl ? lerp2("#e3bccd", "#e9b06a", hl) : "#e3bccd", 1.8);
  g += line(Q([[262, 244], [252, 258], [242, 266]]), INK, 9) + line(Q([[262, 244], [252, 258], [242, 266]]), "#e3bccd", 5.5);
  g += '<ellipse cx="0" cy="2" rx="17" ry="13" fill="' + (o.stop ? "#cfc6b8" : (hl ? lerp2("#e2a99c", ORANGE, hl * .6) : "#e2a99c")) + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.sig) { var u = (now() * .9) % 1; g += '<circle cx="' + f(lerp(27, 7, u)) + '" cy="' + f(lerp(-31, -9, u)) + '" r="6" fill="' + ORANGE + '" opacity="' + f(o.sig) + '"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}
function lerp2(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), cl(k))).toString(16)).slice(-2); }).join(""); }

// ── the womb from the front, traced from a real specimen photo with its tubes and ovaries (refs): the pear-shaped body,
// the cavity cut open with its lining, the narrow neck (cervix) and its canal down to the vagina, the two tubes curving
// out with their fringed ends, the ovaries hanging under them on their ligaments.
// x, y = centre of the womb's body; s scale. o.cut: show the cavity; o.mucus 0..1 the canal filling with thick mucus;
// o.ovL / o.ovR: ovary options {fol: 0..1 follicle size, egg: 0..1 an egg leaving, x: show ✗}
function womb(x, y, s, o) {
  o = o || {}; var g = "";
  // tubes (behind), from the horns out and down, fringes around the ovaries
  [-1, 1].forEach(function (sd) {
    var tp = [[sd * 92, -96], [sd * 150, -108], [sd * 210, -96], [sd * 248, -60], [sd * 252, -14], [sd * 232, 12]];
    g += line(tp, INK, 20) + line(tp, UTL, 16);
    for (var i = 0; i < 7; i++) { var a = (i / 6 - .5) * 1.8 + (sd > 0 ? 0 : Math.PI); g += line([[sd * 232, 12], [sd * 232 + Math.cos(a + Math.PI / 2 * sd) * 24, 12 + Math.abs(Math.sin(a)) * 26 + 6]], INK, 7) + line([[sd * 232, 12], [sd * 232 + Math.cos(a + Math.PI / 2 * sd) * 24, 12 + Math.abs(Math.sin(a)) * 26 + 6]], UTL, 4); }
    // the ovarian ligament and the ovary
    g += line([[sd * 88, -40], [sd * 130, -14], [sd * 160, 4]], "#c9978b", 6);
    g += ovary(sd * 188, 22, .9, sd < 0 ? o.ovL : o.ovR);
  });
  // body and cervix
  var body = [[-96, -110], [-40, -132], [40, -132], [96, -110], [110, -60], [98, 10], [70, 70], [42, 108], [36, 150], [40, 190], [24, 206], [-24, 206], [-40, 190], [-36, 150], [-42, 108], [-70, 70], [-98, 10], [-110, -60]];
  g += shape(body, UT, 2.6);
  g += '<path d="' + PC(body.map(function (p) { return [p[0] * .82, p[1] * .86 - 6]; })) + '" fill="none" stroke="' + UTD + '" stroke-width="1.6" opacity=".7"/>';
  if (o.cut) {   // the cavity: a triangle with its lining, the canal down the neck
    g += shape([[-62, -96], [0, -88], [62, -96], [24, 30], [0, 60], [-24, 30]], UTL, 1.8);
    g += '<path d="M-6 60 L-8 196 L8 196 L6 60 Z" fill="' + UTL + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (o.mucus) { var mk = cl(o.mucus); g += '<path d="M-7 ' + f(196 - 120 * mk) + ' L-8 196 L8 196 L7 ' + f(196 - 120 * mk) + ' Z" fill="' + MUCUS + '" stroke="#b8a35c" stroke-width="1.4"/>'; for (var b = 0; b < 8 * mk; b++) g += '<circle cx="' + f((rnd(b) - .5) * 8) + '" cy="' + f(196 - rnd(b + 3) * 110 * mk) + '" r="1.8" fill="#fbf3d8"/>'; }
  }
  // the vagina's top, below
  g += '<path d="M-44 206 Q -50 250 -56 300 M44 206 Q 50 250 56 300" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M-44 206 Q -50 250 -56 300 L56 300 Q 50 250 44 206 Z" fill="#e4a593" opacity=".55"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}
// one ovary: an almond with follicles of every size inside (as in a real cut ovary), the biggest one ripening.
// o.fol 0..1 how big the leading follicle has grown; o.egg 0..1 the egg bursting out; o.quiet: everything small and grey
function ovary(x, y, s, o) {
  o = o || {}; var g = shape([[-40, -6], [-20, -26], [16, -28], [40, -10], [42, 14], [18, 30], [-20, 30], [-42, 14]], o.quiet ? "#e3d6c8" : OVA, 2);
  for (var i = 0; i < 9; i++) g += '<circle cx="' + f(-26 + rnd(i + 11) * 44) + '" cy="' + f(-14 + rnd(i + 21) * 30) + '" r="' + f(3 + rnd(i) * 4) + '" fill="#f6ead8" stroke="' + OVAD + '" stroke-width="1"/>';
  if (o.fol) { var r = 6 + 14 * cl(o.fol); g += '<circle cx="14" cy="-4" r="' + f(r) + '" fill="#fbf1de" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(14 + r * .35) + '" cy="' + f(-4 - r * .3) + '" r="' + f(2 + r * .18) + '" fill="#e9c46a" stroke="' + INK + '" stroke-width="1"/>'; }
  if (o.egg) { var e = cl(o.egg); g += '<circle cx="' + f(20 + 22 * e) + '" cy="' + f(-14 - 22 * e) + '" r="7" fill="#f3d27a" stroke="' + INK + '" stroke-width="1.6"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}
// a sperm cell: an oval head, a short midpiece, a beating tail; x, y head; ang direction (deg); ph phase
function sperm(x, y, s, ang, ph) {
  var t = [], n = 14; for (var i = 0; i <= n; i++) { var u = i / n; t.push([-8 - u * 52, Math.sin(u * 7 - (ph || 0)) * 6 * u]); }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + (s || 1) + ')', line(t, INK, 2) + '<ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#f6f1e6" stroke="' + INK + '" stroke-width="1.6"/>');
}

// ── everyday things
function blister(x, y, s, taken, missed) {   // a 28-pill strip: 4 rows of 7; taken = how many popped; missed = index of the forgotten one
  var g = '<rect x="-150" y="-80" width="300" height="160" rx="12" fill="#e8e6e0" stroke="' + INK + '" stroke-width="2.2"/>';
  var days = ["س", "ح", "ن", "ث", "ر", "خ", "ج"];
  for (var i = 0; i < 28; i++) { var cx = -120 + (i % 7) * 40, cy = -48 + Math.floor(i / 7) * 34; var done = i < taken && i !== missed;
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (done ? "#cfcac0" : "#fbf8f1") + '" stroke="' + INK + '" stroke-width="1.4"' + (done ? ' stroke-dasharray="3 3"' : "") + '/>' + (done ? "" : '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#f3d7dd" stroke="' + INK + '" stroke-width="1"/>');
    if (i === missed) g += '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}
function freshener(x, y, s, t) {   // a plug-in / gel air freshener cone with scent wisps rising slowly
  var g = '<path d="M-40 60 L-30 -30 Q 0 -50 30 -30 L40 60 Z" fill="#cfe0ee" stroke="' + INK + '" stroke-width="2.2"/><rect x="-46" y="56" width="92" height="16" rx="4" fill="#9fb8c4" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-24 -10 Q0 -20 24 -10 L28 40 L-28 40 Z" fill="#9cc6a8" opacity=".8"/>';
  for (var i = 0; i < 3; i++) { var u = ((t || 0) * .25 + i / 3) % 1; g += G('', line([[-14 + i * 14, -40 - u * 60], [-6 + i * 14, -54 - u * 60], [-14 + i * 14, -70 - u * 60]], "#6f9e7c", 3), 1 - u); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', g);
}
function honey(x, y, s, t) {   // a honey jar with a thick drip off a spoon
  var d = 20 + 8 * Math.sin((t || 0) * 1.2);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')', '<path d="M-38 -20 Q-44 50 -30 64 L30 64 Q44 50 38 -20 Z" fill="#e3a93a" stroke="' + INK + '" stroke-width="2.2"/><rect x="-42" y="-34" width="84" height="16" rx="3" fill="#a8784a" stroke="' + INK + '" stroke-width="2"/>' +
    line([[-50, -60], [30, -78]], INK, 6) + line([[-50, -60], [30, -78]], "#c9cdd2", 3) + '<path d="M-44 -60 q 2 ' + f(d) + ' 4 ' + f(d + 4) + ' q 3 -2 3 -' + f(d + 4) + '" fill="#e3a93a" stroke="' + INK + '" stroke-width="1.4"/>');
}

return { photo: photo, rod: rod, match: match, steroid: steroid, applicator: applicator, syringe: syringe, armSlice: armSlice, skinCut: skinCut, brain: brain, womb: womb, ovary: ovary, sperm: sperm,
  blister: blister, freshener: freshener, honey: honey, line: line, shape: shape, poly: poly, mix: lerp2,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SKIN: SKIN, SKIND: SKIND, MUCUS: MUCUS, UT: UT } };
})();
