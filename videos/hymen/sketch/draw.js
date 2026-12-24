/* «غشاء البكارة» — the episode's own drawings, in the «اسكتش» hand with the «البروتين» look: solid shaded parts (light top-left,
   shade bottom-right, the «solid» rim filter), thin ink outline, real shapes read from reference photos (refs/SOURCES.md).
   draw.js: helpers, the hook (an old padlock, ring and chain on a weathered wooden door, from a real photo) and the carved door.
   draw2.js: the anatomy (side section of the pelvis, the ring as a tissue model, the wall, the inside of the cheek).
   draw3.js: the things (scrunchie, newborn, bicycle, beam, museum case, papers, scalpel, calendar).
   Each drawing works in its own local units and is placed with place(x, y, s, …). */
var HY = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", BLOOD = "#a81f2b", BLOODD = "#6f1019", BLOODL = "#d14a4f";
var P = "hy";
var DEFS = '<defs><pattern id="hyh" visibility="visible" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="hyhf" visibility="visible" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="hyv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="hys" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="hyin" cx=".5" cy=".5" r=".62"><stop offset=".5" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".36"/></radialGradient>' +
  '<filter id="hysol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="hysol2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="bl"/>' +
  '<feOffset in="bl" dx="-2" dy="-2" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#1a120a" flood-opacity=".55"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="2" dy="2" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".5"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="hyb2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter><filter id="hyb4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><filter id="hyb9" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>' +
  // the hook: iron, bronze, zinc, wood
  '<radialGradient id="hyiron" cx=".5" cy=".5" r=".56" fx=".34" fy=".28"><stop offset="0" stop-color="#8e97a0"/><stop offset=".22" stop-color="#545b62"/><stop offset=".6" stop-color="#25282c"/><stop offset="1" stop-color="#0c0d0f"/></radialGradient>' +
  '<radialGradient id="hybrass" cx=".5" cy=".5" r=".56" fx=".36" fy=".3"><stop offset="0" stop-color="#d9b98a"/><stop offset=".25" stop-color="#8a6238"/><stop offset=".62" stop-color="#4a2f18"/><stop offset="1" stop-color="#170d05"/></radialGradient>' +
  '<linearGradient id="hystrap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#101215"/><stop offset=".22" stop-color="#3a4047"/><stop offset=".45" stop-color="#717a83"/><stop offset=".6" stop-color="#3b4148"/><stop offset="1" stop-color="#0d0f11"/></linearGradient>' +
  '<linearGradient id="hyplate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8b9b5"/><stop offset=".4" stop-color="#8d8f8d"/><stop offset=".7" stop-color="#77787a"/><stop offset="1" stop-color="#4f5152"/></linearGradient>' +
  '<linearGradient id="hyzinc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e7e4"/><stop offset=".5" stop-color="#b9bbb9"/><stop offset="1" stop-color="#8b8e8e"/></linearGradient>' +
  '<linearGradient id="hybronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9c3a0"/><stop offset=".35" stop-color="#8f6f4a"/><stop offset="1" stop-color="#3b2613"/></linearGradient>' +
  '<radialGradient id="hygold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d98f2c" stop-opacity=".95"/><stop offset=".45" stop-color="#b8701f" stop-opacity=".7"/><stop offset="1" stop-color="#6e3d10" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="hyrust" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8601c" stop-opacity=".75"/><stop offset="1" stop-color="#8c3a0c" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="hywood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1713"/><stop offset=".3" stop-color="#2b221a"/><stop offset=".62" stop-color="#3b2d1e"/><stop offset="1" stop-color="#4a3822"/></linearGradient>' +
  '<radialGradient id="hyvig" cx=".52" cy=".46" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>' +
  '<filter id="hygrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".16 .006" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .08  0 0 0 0 .05  0 0 0 0 .02  1.9 0 0 0 -.78"/></filter>' +
  '<filter id="hygrainL" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".22 .008" numOctaves="4" seed="21"/><feColorMatrix values="0 0 0 0 .93  0 0 0 0 .76  0 0 0 0 .5  1.7 0 0 0 -.86"/></filter>' +
  '<filter id="hymott" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .98  2.6 0 0 0 -1.1"/></filter>' +
  '<filter id="hymottD" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="4" seed="12"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .2  0 0 0 0 .1  2.4 0 0 0 -1.18"/></filter>' +
  // the carved door
  '<linearGradient id="hyoak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a87842"/><stop offset=".3" stop-color="#c99a5e"/><stop offset=".7" stop-color="#b88549"/><stop offset="1" stop-color="#8f6231"/></linearGradient>' +
  '<linearGradient id="hyoakv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9ad72"/><stop offset=".5" stop-color="#b88549"/><stop offset="1" stop-color="#83572a"/></linearGradient>' +
  '<radialGradient id="hylight" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#fffdf2"/><stop offset=".45" stop-color="#ffefb8"/><stop offset="1" stop-color="#f3c968"/></radialGradient>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ss(x) { x = clamp(x); return x * x * (3 - 2 * x); }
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
function polyD(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "hyc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "hyc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#hyh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'hyv') + ')" stroke="none"/>' + (id === 'hyin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#hysol)"/>'); }
function vol(pts, id) { return volD(CR(pts, true), id); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + (+s).toFixed(3) + ')', inner); }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' + (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"') + (ex || '') + '/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function ell(x, y, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function rep(n, fn) { var g = "", i; for (i = 0; i < n; i++) g += fn(i); return g; }
function sample(pts, n, closed) {   // a smooth curve as many points
  var out = [], N = pts.length, i, j, seg = closed ? N : N - 1;
  for (i = 0; i < seg; i++) { var p0 = pts[closed ? (i - 1 + N) % N : Math.max(0, i - 1)], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[closed ? (i + 2) % N : Math.min(N - 1, i + 2)];
    for (j = 0; j < n; j++) { var t = j / n, t2 = t * t, t3 = t2 * t; out.push([.5 * (2 * p1[0] + (p2[0] - p0[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (3 * p1[0] - p0[0] - 3 * p2[0] + p3[0]) * t3), .5 * (2 * p1[1] + (p2[1] - p0[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (3 * p1[1] - p0[1] - 3 * p2[1] + p3[1]) * t3)]); } }
  if (!closed) out.push(pts[N - 1].slice());
  return out;
}
function limb(c, w) {   // centre line with half-widths → a closed outline
  var L = [], R = []; c.forEach(function (p, i) { var a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = typeof w === "number" ? w : w[i]; L.push([p[0] - dy / d * h, p[1] + dx / d * h]); R.push([p[0] + dy / d * h, p[1] - dx / d * h]); });
  return L.concat(R.reverse());
}
function arcPts(cx, cy, r, a0, a1, n) { var o = []; for (var i = 0; i <= n; i++) { var a = lerp(a0, a1, i / n) * Math.PI / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }

// ─────────────────────────── the hook: weathered planks, forged strap, ring, padlock, chain (units of the photo, 419 × 626) ───────────────────────────
function planks(x0, y0, x1, y1) {
  var W = x1 - x0, H = y1 - y0, g = rect(x0, y0, W, H, "url(#hywood)", 0), i;
  // warm worn patches where hands and the chain rubbed the paint away
  g += [[372, 330, 150, 210, 1], [330, 245, 90, 90, .8], [205, 292, 74, 74, .9], [392, 470, 70, 110, .55], [210, 575, 60, 70, .4], [330, 95, 70, 120, .35]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="url(#hygold)" opacity="' + q[4] + '"/>'; }).join("");
  g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" filter="url(#hygrain)" opacity=".95"/><rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" filter="url(#hygrainL)" opacity=".34"/>';
  // grain drawn line by line: it bends round the knots
  var knots = [[386, 243, 13, 26], [388, 322, 11, 34], [60, 470, 9, 22], [330, 585, 10, 20]];
  function bend(x, y) { var dx = 0; knots.forEach(function (k) { var u = (y - k[1]) / (k[3] * 1.7), d = x - k[0], e = Math.exp(-u * u); if (Math.abs(d) < 48) dx += (d >= 0 ? 1 : -1) * e * k[2] * (1 - Math.abs(d) / 48); }); return x + dx; }
  for (i = 0; i < 210; i++) {
    var gx = x0 + W * (i + rnd(i)) / 210, ya = y0 + rnd(i * 3) * H * .7, yb = Math.min(y1, ya + H * (.12 + rnd(i * 7) * .6)), pts = [], y, lit = rnd(i * 11) > .56, warm = gx > 190 && ya > 150;
    for (y = ya; y <= yb; y += 26) pts.push([bend(gx + Math.sin(y * .021 + i) * 1.3 + (rnd(i * 5 + Math.floor(y / 26)) - .5) * .9, y), y]);
    if (pts.length > 2) g += line(pts, lit ? (warm ? "#e0a552" : "#8a7a62") : "#0f0a06", lit ? .5 + rnd(i * 13) * .7 : .6 + rnd(i * 13) * 1.3, ' opacity="' + f(lit ? .22 + rnd(i) * .34 : .4 + rnd(i) * .45) + '"');
  }
  knots.forEach(function (k, j) { for (var r = 0; r < 5; r++) g += '<ellipse cx="' + k[0] + '" cy="' + k[1] + '" rx="' + f(k[2] * (1 - r * .19)) + '" ry="' + f(k[3] * (1 - r * .19)) + '" fill="' + (r === 0 ? "rgba(58,30,10,.55)" : "none") + '" stroke="' + (r % 2 ? "#b87a30" : "#1a0d04") + '" stroke-width="' + (r % 2 ? .8 : 1.4) + '" opacity=".85"/>'; g += '<path d="M' + (k[0] - 2) + ' ' + (k[1] - k[3] * .5) + ' q3 ' + f(k[3] * .5) + ' 1 ' + k[3] + '" stroke="#080402" stroke-width="2.4" fill="none"/>'; });
  // plank seams, each with a lit edge
  [-32, 26, 137, 285, 455].forEach(function (sx, j) { if (sx < x0 || sx > x1) return; var a = [], y; for (y = y0; y <= y1 + 1; y += 40) a.push([sx + Math.sin(y * .03 + j) * .8, y]); g += line(a, "#050302", 3.6) + line(a.map(function (p) { return [p[0] + 2.6, p[1]]; }), "#b08a55", .9, ' opacity=".5"') + line(a.map(function (p) { return [p[0] - 2.8, p[1]]; }), "#000", 2.2, ' opacity=".35"'); });
  // long splits in the wood: dark inside, a pale torn lip
  [[[222, 0], [225, 60], [221, 118], [226, 150]], [[246, 20], [243, 92], [247, 160], [244, 210]], [[304, 60], [309, 140], [305, 215], [312, 262]], [[372, 262], [366, 320], [374, 372], [369, 430]], [[352, 285], [356, 330], [350, 372]], [[196, 478], [201, 520], [195, 566], [200, 640]], [[322, 520], [318, 570], [325, 640]], [[90, 330], [87, 400], [92, 460]], [[58, 60], [62, 140], [57, 210]], [[404, 180], [399, 250], [405, 330], [400, 420]], [[262, 540], [259, 590], [265, 640]]].forEach(function (c, j) {
    var L = sample(c, 6, false), w = L.map(function (_, i) { return Math.sin(i / (L.length - 1) * Math.PI) * (.75 + rnd(j) * .7) * (.55 + rnd(i * 3 + j) * .9) + .22; }), o = limb(L, w);
    g += '<path d="' + polyD(o) + '" fill="#040201"/>' + line(L.map(function (p, i) { return [p[0] + w[i] + .7, p[1]]; }), "#d6a763", .8, ' opacity=".6"') + line(L.map(function (p, i) { return [p[0] - w[i] - .6, p[1]]; }), "#5a4128", .7, ' opacity=".7"'); });
  // chips and flecks of old paint, scratches
  for (i = 0; i < 130; i++) { var cx = x0 + rnd(i * 17 + 3) * W, cy = y0 + rnd(i * 19 + 5) * H, h = 2 + rnd(i * 23) * 9; g += '<path d="M' + f(cx) + ' ' + f(cy) + ' l' + f(1 + rnd(i) * 1.6) + ' ' + f(h * .4) + ' l' + f(-.6 - rnd(i * 2)) + ' ' + f(h * .6) + ' l' + f(-1.2) + ' ' + f(-h * .5) + ' Z" fill="' + (i % 4 ? "#cbb894" : "#f0e6cf") + '" opacity="' + f(.18 + rnd(i * 29) * .5) + '"/>'; }
  [[14, 118, 24, 142], [10, 158, 16, 176], [12, 310, 26, 338], [120, 262, 126, 276], [84, 300, 92, 312], [354, 455, 372, 492], [300, 505, 306, 540]].forEach(function (s) { g += line([[s[0], s[1]], [(s[0] + s[2]) / 2 + 1, (s[1] + s[3]) / 2], [s[2], s[3]]], "#e9dcc0", 1.1, ' opacity=".55"'); });
  // rust that ran from the ring and the chain into the wood
  g += '<path d="' + CR(arcPts(161, 251, 136, -78, -12, 10), false) + '" stroke="url(#hyrust)" stroke-width="26" fill="none" opacity=".0"/>' + line(arcPts(163, 249, 134, -76, -22, 9), "#b0581a", 9, ' opacity=".42" filter="url(#hyb4)"') + line(arcPts(161, 251, 92, 20, 78, 9), "#d28a2e", 12, ' opacity=".4" filter="url(#hyb4)"');
  g += [[330, 402, 60, 14], [360, 470, 66, 12], [300, 384, 34, 12]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="#b4531a" opacity=".5" filter="url(#hyb4)"/>'; }).join("");
  return g;
}
function stud(x, y, r, kind, seed) {   // a hand-forged stud: domed, hammered, a peened button in the middle
  var g = '<ellipse cx="' + (x + r * .22) + '" cy="' + (y + r * .34) + '" rx="' + f(r * 1.08) + '" ry="' + f(r * 1.04) + '" fill="#000" opacity=".62" filter="url(#hyb4)"/>' + circ(x, y, r, "url(#" + (kind === "brass" ? "hybrass" : "hyiron") + ")", 1.6), i;
  for (i = 0; i < 26; i++) { var a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i * 3 + seed)) * r * .86, q = 1 + rnd(i * 7 + seed) * 2.6; g += '<ellipse cx="' + f(x + Math.cos(a) * d) + '" cy="' + f(y + Math.sin(a) * d) + '" rx="' + f(q) + '" ry="' + f(q * .7) + '" fill="' + (i % 3 ? "#000" : kind === "brass" ? "#e6c48f" : "#aeb6bd") + '" opacity="' + f(.12 + rnd(i * 5) * .2) + '" transform="rotate(' + f(a * 57) + ' ' + f(x + Math.cos(a) * d) + ' ' + f(y + Math.sin(a) * d) + ')"/>'; }
  g += line(arcPts(x, y, r * .86, 195, 275, 8), kind === "brass" ? "#f0d2a0" : "#c9d1d8", 1.6, ' opacity=".75"') + line(arcPts(x, y, r * .9, 20, 95, 8), kind === "brass" ? "#b5702c" : "#5f6a74", 1.4, ' opacity=".6"');
  g += circ(x, y, r * .42, kind === "brass" ? "#5a3a1c" : "#1b1d20", 1, ' opacity=".95"') + circ(x - .6, y - .6, r * .33, "url(#" + (kind === "brass" ? "hybrass" : "hyiron") + ")", 0) + circ(x, y, r * .17, kind === "brass" ? "#a87a45" : "#6d757d", .8) + circ(x - 1, y - 1, r * .07, "#fff", 0, ' opacity=".7"');
  return g;
}
function torus(cx, cy, R, w, cols, o) {   // a round iron ring lit from the top left: nested strokes, hammer marks, rust
  o = o || {}; var g = "", i, a0 = o.a0 == null ? 0 : o.a0, a1 = o.a1 == null ? 360 : o.a1, n = 72, P0 = arcPts(cx, cy, R, a0, a1, n), D = CR(P0, false);
  g += '<path d="' + D + '" stroke="' + INK + '" stroke-width="' + (w + 3) + '" fill="none"/><path d="' + D + '" stroke="' + cols[0] + '" stroke-width="' + w + '" fill="none"/>';
  // the tube is brighter toward the light: bands shifted to the top left
  [[-.1, .74, cols[1], 1], [-.17, .5, cols[2], .9], [-.24, .26, cols[3], .85], [-.27, .1, cols[4], .8]].forEach(function (b) { g += '<path d="' + CR(arcPts(cx + b[0] * w, cy + b[0] * w, R, a0, a1, n), false) + '" stroke="' + b[2] + '" stroke-width="' + f(w * b[1]) + '" fill="none" opacity="' + b[3] + '"/>'; });
  // light side strong, shade side weak: stacked arcs that fade in along the ring, so there is no edge
  if (a1 - a0 >= 359) for (i = 0; i < 11; i++) g += '<path d="' + CR(arcPts(cx, cy, R, -62 + i * 9, 122 - i * 6.4, 26), false) + '" stroke="#150b04" stroke-width="' + f(w * .98) + '" fill="none" opacity=".072"/>';
  if (a1 - a0 >= 359) for (i = 0; i < 7; i++) g += '<path d="' + CR(arcPts(cx - w * .24, cy - w * .24, R, 168 + i * 9, 292 - i * 8, 22), false) + '" stroke="#fff1d6" stroke-width="' + f(w * .16) + '" fill="none" opacity=".09"/>';
  for (i = 0; i < 90; i++) { var a = lerp(a0, a1, rnd(i + 40)), d = (rnd(i * 3 + 9) - .5) * w * .8, l = 3 + rnd(i * 7) * 9, dk = i % 3; g += line(arcPts(cx, cy, R + d, a, a + l, 3), dk === 0 ? "#f0dcb8" : dk === 1 ? "#1b0e05" : "#9a4a17", .7 + rnd(i * 5) * 1.1, ' opacity="' + f(.25 + rnd(i * 11) * .4) + '"'); }
  for (i = 0; i < 60; i++) { var b2 = lerp(a0, a1, rnd(i * 13 + 2)) * Math.PI / 180, e = R + (rnd(i * 17) - .5) * w * .84; g += circ(cx + Math.cos(b2) * e, cy + Math.sin(b2) * e, .6 + rnd(i * 19) * 1.6, i % 2 ? "#7a3a12" : "#160b04", 0, ' opacity="' + f(.3 + rnd(i) * .4) + '"'); }
  return g;
}
// one chain link seen flat (an open oval) or edge-on (a bar with its slit); w = half height, l = half length, t = wire
function linkFace(x, y, l, w, t, ang, seed) {
  var d = 'M' + f(-l + w) + ' ' + f(-w) + ' H' + f(l - w) + ' A' + f(w) + ' ' + f(w) + ' 0 0 1 ' + f(l - w) + ' ' + f(w) + ' H' + f(-l + w) + ' A' + f(w) + ' ' + f(w) + ' 0 0 1 ' + f(-l + w) + ' ' + f(-w) + ' Z', g = "", i;
  g += G("translate(3 5)", '<path d="' + d + '" stroke="#000" stroke-width="' + (t + 2) + '" fill="none" opacity=".55" filter="url(#hyb2)"/>');
  g += '<path d="' + d + '" stroke="#120a05" stroke-width="' + (t + 2.6) + '" fill="none"/><path d="' + d + '" stroke="#3a2417" stroke-width="' + t + '" fill="none"/>' +
    G("translate(-.7 -1)", '<path d="' + d + '" stroke="#6a4630" stroke-width="' + f(t * .62) + '" fill="none"/>') + G("translate(-1.1 -1.6)", '<path d="' + d + '" stroke="#a98264" stroke-width="' + f(t * .28) + '" fill="none" opacity=".9"/>') + G("translate(-1.2 -1.9)", '<path d="M' + f(-l + w) + ' ' + f(-w) + ' H' + f(l - w) + '" stroke="#f0dcc6" stroke-width="' + f(t * .13) + '" fill="none" opacity=".9"/>');
  for (i = 0; i < 16; i++) { var u = rnd(i + seed) * 2 - 1, top = rnd(i * 3 + seed) > .5 ? -1 : 1; g += '<ellipse cx="' + f(u * (l - w * .6)) + '" cy="' + f(top * w + (rnd(i * 5) - .5) * t * .6) + '" rx="' + f(1.2 + rnd(i * 7) * 2.4) + '" ry="' + f(.6 + rnd(i * 9)) + '" fill="' + (i % 3 ? "#c4601f" : "#1a0c04") + '" opacity="' + f(.35 + rnd(i) * .4) + '"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', g);
}
function linkEdge(x, y, l, w, ang, seed) {
  var d = 'M' + f(-l + w) + ' ' + f(-w) + ' H' + f(l - w) + ' A' + f(w) + ' ' + f(w) + ' 0 0 1 ' + f(l - w) + ' ' + f(w) + ' H' + f(-l + w) + ' A' + f(w) + ' ' + f(w) + ' 0 0 1 ' + f(-l + w) + ' ' + f(-w) + ' Z', g = "", i;
  g += G("translate(3 6)", '<path d="' + d + '" fill="#000" opacity=".5" filter="url(#hyb2)"/>') + '<path d="' + d + '" fill="#2c1a10" stroke="#120a05" stroke-width="1.6"/>' + clipD(d, '<rect x="' + f(-l) + '" y="' + f(-w) + '" width="' + f(2 * l) + '" height="' + f(w * 1.05) + '" fill="#5c3b28"/><rect x="' + f(-l) + '" y="' + f(-w * .82) + '" width="' + f(2 * l) + '" height="' + f(w * .5) + '" fill="#94694c" opacity=".9"/><rect x="' + f(-l) + '" y="' + f(-w * .7) + '" width="' + f(2 * l) + '" height="' + f(w * .16) + '" fill="#f3e0ca" opacity=".85"/><rect x="' + f(-l) + '" y="' + f(w * .45) + '" width="' + f(2 * l) + '" height="' + f(w * .3) + '" fill="#a34d18" opacity=".55"/>' +
    rep(22, function (i) { return '<ellipse cx="' + f((rnd(i + seed) * 2 - 1) * l) + '" cy="' + f((rnd(i * 3 + seed) * 2 - 1) * w) + '" rx="' + f(1 + rnd(i * 7) * 3) + '" ry="' + f(.5 + rnd(i * 9) * .9) + '" fill="' + (i % 3 ? "#c4601f" : "#120803") + '" opacity="' + f(.3 + rnd(i) * .4) + '"/>'; }));
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', g);
}
function chainRun(list, sway) { // face-on links first, then the edge-on ones that pass through them
  var t = now(), g = ""; list.forEach(function (q, i) { if (q[5] === "f") g += linkFace(q[0], q[1] + Math.sin(t * 1.7 + i * .5) * (sway || 0) * i * .3, q[2], q[3], 9, q[4], i * 7 + 3); }); list.forEach(function (q, i) { if (q[5] !== "f") g += linkEdge(q[0], q[1] + Math.sin(t * 1.7 + i * .5) * (sway || 0) * i * .3, q[2], q[3], q[4], i * 11 + 5); }); return g;
}
function padlock(o) {   // the old six-lever padlock of the photo: iron plate over mottled zinc, a raised keyhole housing, rivets, a thick dark body behind
  o = o || {}; var g = "", i;
  var face = [[178.5, 336], [186, 337], [206, 351], [212, 358], [212.5, 369], [247, 391], [262, 393], [276, 403], [287, 416], [287, 424], [271, 453], [262, 470], [247, 486], [226, 495.5], [205, 491], [183, 480], [167, 468], [152, 449], [142, 424], [140, 404], [142, 386], [152, 371], [165, 356], [173, 340]];
  var back = [[140, 390], [131, 410], [130, 442], [138, 468], [158, 490], [182, 502], [211, 503], [229, 495], [226, 480], [180, 470], [150, 440], [142, 410]];
  g += '<ellipse cx="205" cy="446" rx="86" ry="74" fill="#000" opacity=".6" filter="url(#hyb9)"/>';
  g += '<path d="' + CR(back, true) + '" fill="#0d0c0b" stroke="#000" stroke-width="1.6"/>' + line([[133, 414], [133, 444], [142, 470], [162, 489], [186, 498], [212, 499]], "#4c4138", 2.4, ' opacity=".8"') + line([[137, 420], [138, 445], [148, 466], [168, 483], [190, 491]], "#241d18", 3) + rep(9, function (i) { var p = [[133, 420], [134, 432], [136, 446], [141, 460], [149, 473], [160, 483], [173, 491], [188, 496], [204, 498]][i]; return line([p, [p[0] + 6, p[1] - 3]], "#6d5b49", .9, ' opacity=".6"'); });
  g += '<path d="' + CR(face, true, .8) + '" fill="url(#hyplate)" stroke="#17120d" stroke-width="2"/>';
  var fd = CR(face, true, .8);
  // zinc quadrants
  var zl = [[158, 371], [176, 382], [185, 391], [186, 402], [180, 424], [171, 446], [163, 455], [152, 446], [143, 424], [140, 402], [143, 384]], zr = [[231, 436], [244, 440], [263, 451], [261, 470], [247, 485], [228, 494], [208, 488], [216, 470], [226, 446]];
  g += clipD(fd, [zl, zr].map(function (z) { return '<path d="' + CR(z, true, .7) + '" fill="url(#hyzinc)" stroke="#1e1a16" stroke-width="2.6"/>' + clipD(CR(z, true, .7), '<rect x="130" y="360" width="150" height="140" filter="url(#hymott)" opacity=".6"/><rect x="130" y="360" width="150" height="140" filter="url(#hymottD)" opacity=".3"/>' + rep(230, function (i) { var x = 138 + rnd(i * 3 + 7) * 130, y = 364 + rnd(i * 5 + 11) * 134, r = 2 + rnd(i * 7) * 4.4, a = rnd(i * 9) * 6.28, q = [0, 1, 2, 3].map(function (k) { var b = a + k * 1.57 + (rnd(i * 11 + k) - .5) * .8, e = r * (.5 + rnd(i * 13 + k)); return f(x + Math.cos(b) * e) + ' ' + f(y + Math.sin(b) * e * .8); }); return '<path d="M' + q.join(' L') + ' Z" fill="' + ['#ffffff', '#d3d6d6', '#9da2a4', '#7b8083'][i % 4] + '" opacity="' + f(.25 + rnd(i) * .45) + '"/>'; })) + line(z.slice(0, 5).map(function (p) { return [p[0] + 1.4, p[1] + 1.6]; }), "#fff", 1.1, ' opacity=".7"'); }).join("") +
    '<rect x="130" y="330" width="160" height="170" filter="url(#hymottD)" opacity=".55"/>' +
    rep(70, function (i) { var x = 142 + rnd(i * 3 + 1) * 142, y = 338 + rnd(i * 5 + 2) * 155; return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(.7 + rnd(i * 7) * 2.6) + '" ry="' + f(.5 + rnd(i * 9) * 1.5) + '" fill="' + (i % 4 ? "#a65b24" : "#3b2412") + '" opacity="' + f(.35 + rnd(i) * .45) + '" transform="rotate(' + f(rnd(i) * 90) + ' ' + f(x) + ' ' + f(y) + ')"/>'; }) +
    rep(34, function (i) { var x = 150 + rnd(i * 13) * 126, y = 345 + rnd(i * 17) * 140, a = rnd(i * 19) * 3.14, l = 4 + rnd(i * 21) * 13; return '<path d="M' + f(x) + ' ' + f(y) + ' l' + f(Math.cos(a) * l) + ' ' + f(Math.sin(a) * l) + '" stroke="' + (i % 2 ? "#f4f2ea" : "#22190f") + '" stroke-width=".7" opacity="' + f(.3 + rnd(i) * .35) + '"/>'; }));
  // engraving: a fine double line inside the edge, an eight-point star between the top rivets, hammer dents
  g += line([[158, 370], [168, 358], [176, 344], [184, 342], [203, 355], [208, 361], [209, 371], [245, 395.5], [261, 397.5], [273, 406.5], [282, 417.5]], "#2a2016", .9, ' opacity=".55"') + line([[159, 371], [169, 359], [177, 345.4], [184, 343.6], [202, 356], [206.6, 362], [207.6, 372], [244, 397], [260, 399], [272, 408], [281, 419]], "#f6f1e4", .7, ' opacity=".55"');
  (function () { var sx = 188, sy = 380, r = 11, d = ""; [0, 45].forEach(function (a) { var q = [0, 1, 2, 3].map(function (k) { var b = (a + k * 90 + 32) * Math.PI / 180; return f(sx + Math.cos(b) * r) + " " + f(sy + Math.sin(b) * r); }); d += "M" + q.join(" L") + " Z "; }); g += '<path d="' + d + '" stroke="#231a10" stroke-width="1.3" fill="none" opacity=".8"/><path d="' + d + '" stroke="#fbf6e9" stroke-width=".7" fill="none" opacity=".6" transform="translate(.9 1)"/>' + circ(sx, sy, 3, "#6e6a64", .8) + rep(8, function (k) { var b = k * .785 + .56; return line([[sx + Math.cos(b) * 14, sy + Math.sin(b) * 14], [sx + Math.cos(b) * 17, sy + Math.sin(b) * 17]], "#231a10", .9, ' opacity=".6"'); }); })();
  g += rep(16, function (i) { var x = 206 + rnd(i * 31) * 62, y = 386 + rnd(i * 37) * 46; return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.8 + rnd(i) * 2.6) + '" ry="' + f(1.2 + rnd(i * 3) * 1.6) + '" fill="#1c150d" opacity=".22"/><ellipse cx="' + f(x + .9) + '" cy="' + f(y + 1) + '" rx="' + f(1.4 + rnd(i) * 2.2) + '" ry="' + f(.8 + rnd(i * 3) * 1.2) + '" fill="#fff" opacity=".22"/>'; });
  // bevel: a bright worn edge on the light side, a dark one below
  g += line([[143, 386], [152, 371], [165, 356], [173, 340], [179, 336], [187, 338], [206, 351]], "#f1efe6", 1.6, ' opacity=".85"') + line([[213, 369], [247, 391], [262, 393], [276, 403]], "#efe9da", 1.4, ' opacity=".7"') + line([[286, 425], [271, 453], [262, 470], [247, 485], [226, 494], [205, 490]], "#201509", 2.2, ' opacity=".6"');
  // the raised keyhole housing
  var hs = [[204, 398.5], [209, 399], [227, 411], [228, 419], [201, 476], [194, 478], [163, 461], [161, 453], [197, 402]], hi = [[204, 406], [222, 418], [196, 470], [168, 454]];
  g += G("translate(3 4)", '<path d="' + CR(hs, true, .6) + '" fill="#120c06" opacity=".55" filter="url(#hyb2)"/>') + '<path d="' + CR(hs, true, .6) + '" fill="#8a7f72" stroke="#1a130c" stroke-width="1.8"/>' + clipD(CR(hs, true, .6), '<rect x="150" y="390" width="90" height="95" filter="url(#hymottD)" opacity=".75"/>') + line([[162, 453], [197, 402], [205, 399]], "#fbf6ea", 1.6, ' opacity=".9"') + line([[228, 419], [201, 476], [194, 478]], "#23170c", 2, ' opacity=".7"') +
    '<path d="' + polyD(hi) + '" fill="#a49a8c" stroke="#2b2015" stroke-width="1.6"/>' + clipD(polyD(hi), '<rect x="150" y="390" width="90" height="95" filter="url(#hymottD)" opacity=".5"/><rect x="150" y="390" width="90" height="95" filter="url(#hymott)" opacity=".3"/>') + line([[168, 454], [204, 406]], "#fff", 1, ' opacity=".6"') + line([[199, 407], [213, 416]], "#fff6e0", 1, ' opacity=".7"');
  // the keyhole: a dark opening, the lever's post inside, worn bright rim
  var kh = [[192, 433.5], [207, 442], [190.5, 470.5], [177, 462.5]];
  g += '<path d="' + polyD(kh) + '" fill="#050302" stroke="#160e07" stroke-width="2"/>' + line([[177, 462.5], [192, 433.5], [207, 442]], "#e9dfcc", 1.5) + '<path d="M181 462 L193 440 L201 444.5 L189 467 Z" fill="#1d130b"/>' + circ(192, 449, 6, "#3f2d1c", 1.2) + circ(190.6, 447.6, 2.2, "#b08d62", 0) + '<path d="M189 454 L186.5 464 L190 465.5 L194 456 Z" fill="#2c1e11" stroke="#0a0603" stroke-width=".8"/>' + line([[196, 442], [203, 446]], "#7a5a38", 1.4) + (o.glow ? '<path d="' + polyD(kh) + '" fill="#ffdf8a" opacity="' + f(o.glow * .8) + '" filter="url(#hyb2)"/>' : '');
  // rivets
  [[176, 349.5, 5], [200.5, 369.5, 4.8], [267.5, 414.5, 5.4], [151, 432, 5], [222.5, 486, 4.6]].forEach(function (r, i) { g += circ(r[0] + 1.2, r[1] + 1.8, r[2] + .6, "#140c06", 0, ' opacity=".65"') + circ(r[0], r[1], r[2], i === 4 ? "#a8672c" : "#8f7a62", 1.2) + circ(r[0] - 1.3, r[1] - 1.4, r[2] * .5, "#e8d6ba", 0, ' opacity=".75"') + line(arcPts(r[0], r[1], r[2] * .7, 20, 120, 4), "#3a2210", 1, ' opacity=".7"'); });
  if (o.glint != null) { var gx = lerp(110, 320, o.glint); g += clipD(fd, '<path d="M' + f(gx) + ' 320 l26 0 l-60 190 l-26 0 Z" fill="#fff" opacity=".5" filter="url(#hyb2)"/>'); }
  return g;
}
function lockDoor(o) {   // the whole hook, in the photo's units (419 × 626); o.jig: the padlock swings a little on the ring; o.glint 0..1: a light runs over it
  o = o || {}; var g = "", t = now(), jig = (o.jig || 0) * Math.sin(t * 9) * 2.2 + Math.sin(t * 1.3) * .5;
  g += planks(o.x0 == null ? -30 : o.x0, o.y0 == null ? -30 : o.y0, o.x1 == null ? 450 : o.x1, o.y1 == null ? 660 : o.y1);
  g += stud(364, 40, 26, "iron", 3) + stud(362, 521, 25, "brass", 9) + stud(2, 524, 17, "iron", 15) + stud(12, 70, 15, "iron", 22);
  // shadow of the ring on the wood
  g += '<circle cx="170" cy="264" r="113" stroke="#000" stroke-width="30" fill="none" opacity=".5" filter="url(#hyb9)"/>';
  // the lower lozenge of the strap with its stud (behind the ring)
  var low = [[137, 172], [177, 172], [180, 196], [191, 213], [176, 232], [165, 250], [158, 268], [150, 250], [138, 232], [121, 218], [134, 196]];
  g += G("translate(5 7)", '<path d="' + CR(low, true, .7) + '" fill="#000" opacity=".6" filter="url(#hyb4)"/>') + '<path d="' + CR(low, true, .7) + '" fill="#1c1f23" stroke="#050505" stroke-width="2"/>' + clipD(CR(low, true, .7), '<rect x="110" y="165" width="90" height="110" fill="url(#hystrap)" opacity=".75"/><rect x="110" y="165" width="90" height="110" filter="url(#hymott)" opacity=".12"/>') + line([[122, 218], [134, 197], [138, 176]], "#8b96a1", 1.2, ' opacity=".8"') + line([[158, 266], [165, 250], [176, 232], [190, 214]], "#5b646d", 1.1, ' opacity=".7"') + stud(156, 213, 24, "iron", 31);
  // the big ring
  var cols = ["#2e1a0c", "#5a3b22", "#8a6645", "#c4a37a", "#f1dcb9"];
  g += torus(161, 251, 113, 27, cols);
  // the shackle passes behind the ring on the right and through it
  var sh = [[178, 352], [186, 333], [201, 318], [220, 311], [240, 313], [258, 325], [272, 345], [279, 366]];
  function tube(p, w, c) { return line(p, "#120a05", w + 3) + line(p, c[0], w) + G("translate(-1.4 -1.8)", line(p, c[1], w * .66)) + G("translate(-2.2 -2.8)", line(p, c[2], w * .32)) + G("translate(-2.6 -3.3)", line(p, c[3], w * .12)); }
  var br = ["#5b4125", "#94764d", "#cdb083", "#fff1d2"];
  g += G("rotate(" + f(jig) + " 226 318)", G("translate(6 8)", line(sh, "#000", 15, ' opacity=".5" filter="url(#hyb4)"')) + tube(sh, 14.5, br) + rep(26, function (i) { var S = sample(sh, 8, false), p = S[Math.floor(rnd(i * 3) * (S.length - 1))]; return circ(p[0] + (rnd(i) - .5) * 10, p[1] + (rnd(i * 5) - .5) * 10, .6 + rnd(i * 7) * 1.5, i % 2 ? "#7a3f16" : "#23140a", 0, ' opacity=".55"'); }));
  // the ring again where it lies in front of the shackle
  g += '<clipPath id="hyrf' + (++CID) + '"><path d="M206 300 L262 296 L262 350 L206 362 Z"/></clipPath><g clip-path="url(#hyrf' + CID + ')">' + torus(161, 251, 113, 27, cols) + '</g>';
  // chain: two rusty strands pulling to the right
  var sw = o.sway == null ? 1 : o.sway;
  g += chainRun([[252, 371, 17, 8, 78, "f"], [300, 383, 34, 22, 26, "f"], [378, 413, 32, 23, -4, "f"], [454, 420, 34, 22, 8, "f"], [263, 383, 29, 9, -4, "e"], [338.5, 401, 33, 10, 20, "e"], [414, 418, 30, 9.5, 4, "e"]], sw);
  g += chainRun([[338, 449, 31, 20, 27, "f"], [370, 474, 30, 18, 8, "f"], [446, 470, 32, 21, 4, "f"], [303, 441, 27, 10, 25, "e"], [404, 468, 28, 9.5, -3, "e"]], sw * .8);
  // the forged strap over the ring
  var up = [[145, -6], [153, 10], [166, 26], [185, 39], [177, 58], [173, 78], [174, 98], [176, 118], [177, 150], [177, 168], [134, 166], [133, 140], [132, 112], [131, 92], [128, 74], [122, 58], [114, 41], [130, 24], [139, 8]];
  g += G("translate(7 6)", '<path d="' + CR(up, true, .7) + '" fill="#000" opacity=".6" filter="url(#hyb4)"/>') + '<path d="' + CR(up, true, .7) + '" fill="url(#hystrap)" stroke="#050505" stroke-width="2"/>' + clipD(CR(up, true, .7), '<rect x="105" y="-10" width="90" height="185" filter="url(#hymott)" opacity=".16"/>' +
    '<rect x="125" y="94" width="60" height="16" fill="#fff" opacity=".28" filter="url(#hyb2)"/><rect x="125" y="108" width="60" height="7" fill="#000" opacity=".45" filter="url(#hyb2)"/><rect x="125" y="148" width="60" height="24" fill="#000" opacity=".55" filter="url(#hyb4)"/>' +
    rep(30, function (i) { var x = 118 + rnd(i * 3) * 64, y = rnd(i * 5) * 165; return '<path d="M' + f(x) + ' ' + f(y) + ' l' + f(3 + rnd(i) * 9) + ' ' + f(rnd(i * 7) * 3 - 1.5) + '" stroke="' + (i % 2 ? "#c9d3dc" : "#000") + '" stroke-width=".8" opacity=".35"/>'; })) +
    line([[131, 92], [150, 95.5], [173, 94]], "#aeb9c3", 1.2, ' opacity=".7"') + line([[133, 116], [152, 119], [175, 117]], "#050505", 1.8, ' opacity=".8"') + line([[134, 148], [155, 151], [176, 149]], "#050505", 1.6, ' opacity=".7"') + line([[115, 41], [130, 25], [139, 9], [145, -4]], "#94a0ab", 1.3, ' opacity=".8"') + stud(143, 40, 23, "iron", 44);
  // nobody opened it for years: a cobweb between the strap and the ring, dew on its threads
  (function () { var o0 = [128, 210], ends = [[62, 236], [66, 210], [76, 186], [92, 166], [112, 153], [132, 150]], w = "", k, i; ends.forEach(function (e) { w += line([o0, [(o0[0] + e[0]) / 2, (o0[1] + e[1]) / 2 + 2], e], "#f3ecdc", .9, ' opacity=".72"'); });
    for (k = 1; k <= 7; k++) for (i = 0; i < ends.length - 1; i++) { var u = k / 7.6, a = [lerp(o0[0], ends[i][0], u), lerp(o0[1], ends[i][1], u)], b = [lerp(o0[0], ends[i + 1][0], u), lerp(o0[1], ends[i + 1][1], u)], m = [(a[0] + b[0]) / 2 * .93 + o0[0] * .07, (a[1] + b[1]) / 2 * .93 + o0[1] * .07]; if (k === 5 && i === 2) continue; w += line([a, m, b], "#f3ecdc", .75, ' opacity=".62"'); if (rnd(k * 9 + i) > .45) w += circ(m[0], m[1], 1.1, "#fff", 0, ' opacity=".9"'); }
    var sp = [lerp(o0[0], ends[3][0], .52), lerp(o0[1], ends[3][1], .52) + Math.sin(t * 1.1) * .8]; w += ell(sp[0], sp[1], 3.4, 4.4, "#15100b", .6) + circ(sp[0], sp[1] - 5.2, 2.2, "#241a11", .5) + rep(8, function (j) { var s = j < 4 ? -1 : 1, q = j % 4; return line([[sp[0] + s * 1.6, sp[1] - 4 + q * 1.7], [sp[0] + s * (6 + q * .4), sp[1] - 9 + q * 4.4], [sp[0] + s * (8.6 + q * .3), sp[1] - 6 + q * 5.6]], "#15100b", .9); }) + circ(sp[0] - 1, sp[1] - 1, .8, "#a98a5c", 0); g += w; })();
  // padlock last: it hangs in front of the ring's lower edge
  g += G("rotate(" + f(jig) + " 226 318)", padlock(o));
  g += rect(o.x0 == null ? -30 : o.x0, o.y0 == null ? -30 : o.y0, (o.x1 == null ? 450 : o.x1) - (o.x0 == null ? -30 : o.x0), (o.y1 == null ? 660 : o.y1) - (o.y0 == null ? -30 : o.y0), "url(#hyvig)", 0);
  return g;
}
return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, BLOOD: BLOOD, BLOODD: BLOODD, BLOODL: BLOODL }, f: f, clamp: clamp, lerp: lerp, ss: ss, rnd: rnd, now: now, CR: CR, polyD: polyD, shape: shape, line: line, clipTo: clipTo, clipD: clipD, hatchBand: hatchBand, vol: vol, volD: volD, solid: solid, solidD: solidD, G: G, place: place, rect: rect, circ: circ, ell: ell, rep: rep, sample: sample, limb: limb, arcPts: arcPts,
  lockDoor: lockDoor, padlock: padlock, planks: planks, stud: stud, chainRun: chainRun, linkFace: linkFace, linkEdge: linkEdge };
})();
