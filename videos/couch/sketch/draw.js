/* «هقعد خمس دقايق بس» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outlines, hatching on the shade side, real shapes
   traced from reference photos (refs/SOURCES.md): the kitchen sink full of dishes, the grey sofa, the kidney with the
   adrenal gland on top (cortex, medulla), the brain from the side (lobes, sulci, cerebellum, stem), a synapse with adenosine,
   a bicycle wheel (tyre, rim, 32 crossed spokes, hub), a smartwatch on the wrist, a twin-bell alarm clock.
   People: the shared person kit (videos/_templates/people/person.js), a woman back from work.
   Each drawing works in its own units and is placed with (x, y, s). Self-contained: own defs and helpers. Module CT. */
var CT = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", WOOD = "#c9955e", WOODD = "#9a6a3c", WOODL = "#e2b885",
    TILE = "#e9ece6", TILED = "#c9cfc6", CAB = "#7f9a8e", CABD = "#5f7a6e", CABL = "#a3bcb0", PLATE = "#f6f3ec", PLATED = "#d8d2c4",
    SOFA = "#8e9499", SOFAD = "#6c7277", SOFAL = "#aab0b4", RUG = "#b9694a", KID = "#9e2f35", KIDD = "#6e1a20", KIDL = "#c9545a",
    CORT = "#f0c04a", CORTD = "#c9962a", MEDU = "#9c4a3a", VEIN = "#3f67a8", ART = "#c8373c", BR = "#e9a49c", BRD = "#c97a72", BRL = "#f6c9c1",
    GOLD = "#c9a24a", GOLDD = "#8f6e26", GOLDL = "#f0d58a";
var DEFS = '<defs><pattern id="cth" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="ctgr" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 H22 M11 0 V22" stroke="#8a7b62" stroke-width=".7" opacity=".25"/></pattern>' +
  '<radialGradient id="ctv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="cts" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="ctin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="ctmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="ctmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="ctbasin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f777d"/><stop offset=".5" stop-color="#9aa2a8"/><stop offset="1" stop-color="#c5cbcf"/></linearGradient>' +
  '<linearGradient id="ctsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6f95"/><stop offset=".55" stop-color="#d88f6a"/><stop offset="1" stop-color="#f2c77d"/></linearGradient>' +
  '<linearGradient id="ctnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a44"/><stop offset="1" stop-color="#46557a"/></linearGradient>' +
  '<radialGradient id="ctlamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="ctface" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#fbf8f1"/><stop offset=".8" stop-color="#efe6cf"/><stop offset="1" stop-color="#d9caa4"/></radialGradient>' +
  '<radialGradient id="ctscr" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#2c3340"/><stop offset="1" stop-color="#0c0f15"/></radialGradient>' +
  '<linearGradient id="ctgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a2"/><stop offset=".4" stop-color="#c9a24a"/><stop offset=".7" stop-color="#8f6e26"/><stop offset="1" stop-color="#d8b866"/></linearGradient>' +
  '<linearGradient id="cttyre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4a4e"/><stop offset=".5" stop-color="#222226"/><stop offset="1" stop-color="#101012"/></linearGradient>' +
  '<filter id="ctsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="ctsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="ctblur6"><feGaussianBlur stdDeviation="6"/></filter><filter id="ctfog" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(k) { k = clamp(k); return k * k * (3 - 2 * k); }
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
function P(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="' + P(pts) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function seg(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner, straight) { var id = "ctc" + (++CID); return '<clipPath id="' + id + '"><path d="' + (straight ? P(pts) : CR(pts, true)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "ctc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#cth)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'ctv') + ')" stroke="none"/>' + (id === 'ctin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ctsol)"/>'); }
function vol(pts, id) { return volD(CR(pts, true), id); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidP(pts, fill, sw, id) { var d = P(pts); return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function rr(x, y, w, h, r) { return "M" + f(x + r) + " " + f(y) + " H" + f(x + w - r) + " Q" + f(x + w) + " " + f(y) + " " + f(x + w) + " " + f(y + r) + " V" + f(y + h - r) + " Q" + f(x + w) + " " + f(y + h) + " " + f(x + w - r) + " " + f(y + h) + " H" + f(x + r) + " Q" + f(x) + " " + f(y + h) + " " + f(x) + " " + f(y + h - r) + " V" + f(y + r) + " Q" + f(x) + " " + f(y) + " " + f(x + r) + " " + f(y) + " Z"; }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function ellD(cx, cy, rx, ry) { return "M" + f(cx - rx) + " " + f(cy) + " A" + f(rx) + " " + f(ry) + " 0 1 0 " + f(cx + rx) + " " + f(cy) + " A" + f(rx) + " " + f(ry) + " 0 1 0 " + f(cx - rx) + " " + f(cy) + " Z"; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op || .22) + '" filter="url(#ctblur6)"/>'; }
function shine(x, y, rx, ry, rot, op) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#fff" opacity="' + (op || .6) + '"' + (rot ? ' transform="rotate(' + rot + ' ' + f(x) + ' ' + f(y) + ')"' : '') + '/>'; }
function txt(x, y, s, size, col, w, anchor, font) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + size + 'px ' + (font || "'Noto Sans Arabic'") + ';fill:' + (col || INK) + '">' + s + '</text>'; }
function steam(x, y, h, t, n, op) { var o = ""; for (var i = 0; i < (n || 3); i++) { var ph = (t * .5 + i / (n || 3)) % 1, yy = y - ph * h, a = Math.sin(ph * Math.PI);
  o += line([[x + i * 10 - 10, yy + 20], [x + i * 10 - 4 + Math.sin(t * 2 + i) * 6, yy], [x + i * 10 - 12 + Math.sin(t * 2.4 + i) * 8, yy - 24], [x + i * 10 - 6, yy - 46]], "#fff", 5, ' opacity="' + f(a * (op || .7)) + '"'); } return o; }

// ── a plate seen at an angle (ellipse with rim and well), with food left on it (dirty 0..1) ──
function plate(cx, cy, rx, ry, rot, dirty, seed, col) {
  var o = '<g transform="rotate(' + f(rot || 0) + ' ' + f(cx) + ' ' + f(cy) + ')">';
  o += '<ellipse cx="' + f(cx + 2) + '" cy="' + f(cy + ry * .22) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + PLATED + '" stroke="' + INK + '" stroke-width="1.8"/>';
  o += ell(cx, cy, rx, ry, col || PLATE, 1.8) + volD(ellD(cx, cy, rx, ry), 'cts');
  o += '<ellipse cx="' + f(cx) + '" cy="' + f(cy + ry * .06) + '" rx="' + f(rx * .64) + '" ry="' + f(ry * .62) + '" fill="none" stroke="' + PLATED + '" stroke-width="2.2"/>';
  o += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx * .92) + '" ry="' + f(ry * .9) + '" fill="none" stroke="#8fb0c4" stroke-width="1.6" opacity=".7"/>';
  for (var i = 0; i < Math.round(14 * (dirty || 0)); i++) { var a = rnd(seed + i) * 6.28, r = Math.sqrt(rnd(seed * 3 + i)) * .55, x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
    o += i % 4 === 0 ? '<path d="M' + f(x - 6) + ' ' + f(y) + ' q6 -' + f(3 + rnd(i) * 3) + ' 12 0" stroke="#b2552c" stroke-width="3" fill="none" opacity=".75"/>' : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(2 + rnd(seed + i * 7) * 4) + '" ry="' + f(1.4 + rnd(i * 5) * 2) + '" fill="' + ["#a7682f", "#c9803a", "#6d7d3a", "#8b3a2a"][i % 4] + '" opacity=".85"/>'; }
  if (dirty > .5) o += '<path d="M' + f(cx - rx * .3) + ' ' + f(cy - ry * .1) + ' q' + f(rx * .2) + ' ' + f(ry * .3) + ' ' + f(rx * .5) + ' 0" stroke="#d9a35a" stroke-width="4" fill="none" opacity=".55"/>';
  o += shine(cx - rx * .45, cy - ry * .45, rx * .18, ry * .1, -18, .7);
  return o + '</g>';
}
// a mug (three-quarter), with a coffee ring
function mug(x, y, s, col, stain) {
  var o = "", w = 34 * s, h = 40 * s;
  o += '<path d="M' + f(x + w * .9) + ' ' + f(y + h * .25) + ' q' + f(20 * s) + ' ' + f(2 * s) + ' ' + f(16 * s) + ' ' + f(18 * s) + ' q' + f(-3 * s) + ' ' + f(10 * s) + ' ' + f(-16 * s) + ' ' + f(9 * s) + '" stroke="' + INK + '" stroke-width="' + f(8 * s) + '" fill="none"/><path d="M' + f(x + w * .9) + ' ' + f(y + h * .25) + ' q' + f(20 * s) + ' ' + f(2 * s) + ' ' + f(16 * s) + ' ' + f(18 * s) + ' q' + f(-3 * s) + ' ' + f(10 * s) + ' ' + f(-16 * s) + ' ' + f(9 * s) + '" stroke="' + col + '" stroke-width="' + f(4.5 * s) + '" fill="none"/>';
  var body = [[x - w, y], [x + w, y], [x + w * .96, y + h], [x - w * .96, y + h]];
  o += '<path d="M' + f(x - w) + ' ' + f(y) + ' L' + f(x - w * .96) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h + 10 * s) + ' ' + f(x + w * .96) + ' ' + f(y + h) + ' L' + f(x + w) + ' ' + f(y) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8"/>';
  o += '<path d="M' + f(x - w) + ' ' + f(y) + ' L' + f(x - w * .96) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h + 10 * s) + ' ' + f(x + w * .96) + ' ' + f(y + h) + ' L' + f(x + w) + ' ' + f(y) + ' Z" fill="url(#ctv)"/>';
  o += ell(x, y, w, 9 * s, "#efe9de", 1.8) + '<ellipse cx="' + f(x) + '" cy="' + f(y + 2 * s) + '" rx="' + f(w * .82) + '" ry="' + f(6 * s) + '" fill="' + (stain ? "#5a3a22" : "#d8d0c2") + '" opacity=".85"/>';
  if (stain) o += '<path d="M' + f(x - w * .7) + ' ' + f(y + 10 * s) + ' q' + f(w * .7) + ' ' + f(6 * s) + ' ' + f(w * 1.4) + ' 0" stroke="#7a5232" stroke-width="' + f(2 * s) + '" fill="none" opacity=".6"/>';
  return o + shine(x - w * .55, y + h * .5, 4 * s, 12 * s, 0, .45);
}
// a drinking glass (tumbler) with a water line
function glass(x, y, s) {
  var w = 22 * s, h = 62 * s, d = 'M' + f(x - w) + ' ' + f(y) + ' L' + f(x - w * .82) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h + 6 * s) + ' ' + f(x + w * .82) + ' ' + f(y + h) + ' L' + f(x + w) + ' ' + f(y) + ' Z';
  return '<path d="' + d + '" fill="#dfeef2" opacity=".55" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M' + f(x - w * .86) + ' ' + f(y + h * .7) + ' Q' + f(x) + ' ' + f(y + h * .74) + ' ' + f(x + w * .86) + ' ' + f(y + h * .7) + ' L' + f(x + w * .82) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h + 6 * s) + ' ' + f(x - w * .82) + ' ' + f(y + h) + ' Z" fill="#b9d6de" opacity=".7"/>' +
    ell(x, y, w, 5 * s, "none", 1.4) + seg(x - w * .55, y + 8 * s, x - w * .45, y + h - 8 * s, "#fff", 3 * s, ' opacity=".8"') + seg(x + w * .55, y + 10 * s, x + w * .5, y + h * .5, "#fff", 1.6 * s, ' opacity=".6"');
}
// a fork / spoon lying at an angle
function fork(x, y, ang, s, spoon) {
  var o = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')">';
  o += '<path d="M0 -3 L58 -2.2 Q64 0 58 2.2 L0 3 Q-4 0 0 -3 Z" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.3"/>';
  o += spoon ? '<ellipse cx="-14" cy="0" rx="16" ry="9" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.3"/>' + shine(-18, -3, 5, 2.5, 0, .8)
             : '<path d="M2 -6 L-26 -7 M2 -2 L-26 -2.4 M2 2 L-26 2.2 M2 6 L-26 6.8" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M2 -6 L-26 -7 M2 -2 L-26 -2.4 M2 2 L-26 2.2 M2 6 L-26 6.8" stroke="#d5dadd" stroke-width="1.8" stroke-linecap="round"/><path d="M-2 -8 Q6 0 -2 8 L4 3 L4 -3 Z" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.2"/>';
  return o + '</g>';
}
// soap foam: clusters of bubbles with highlights
function foam(x, y, r, n, seed, t) {
  var o = "";
  for (var i = 0; i < n; i++) { var a = rnd(seed + i) * 6.28, d = Math.sqrt(rnd(seed * 2 + i)) * r, rr2 = 3 + rnd(seed * 5 + i) * 7 + Math.sin(t * 2 + i) * .6, bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d * .6;
    o += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(rr2) + '" fill="#fff" fill-opacity=".85" stroke="#9fb4c0" stroke-width="1"/><circle cx="' + f(bx - rr2 * .35) + '" cy="' + f(by - rr2 * .35) + '" r="' + f(rr2 * .25) + '" fill="#fff"/>'; }
  return o;
}
// a wall clock (time in minutes after 12)
function wallClock(x, y, r, min, t) {
  var o = shadow(x + 6, y + 8, r, r, .25) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#3a3a3e" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .86) + '" fill="url(#ctface)" stroke="' + INK + '" stroke-width="1.4"/>';
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283, big = i % 5 === 0; o += seg(x + Math.sin(a) * r * (big ? .68 : .76), y - Math.cos(a) * r * (big ? .68 : .76), x + Math.sin(a) * r * .82, y - Math.cos(a) * r * .82, INK, big ? 2.4 : .8); }
  var hA = (min / 720) * 6.283, mA = (min % 60) / 60 * 6.283, sA = (t % 60) / 60 * 6.283;
  o += seg(x, y, x + Math.sin(hA) * r * .45, y - Math.cos(hA) * r * .45, INK, 4.5) + seg(x, y, x + Math.sin(mA) * r * .66, y - Math.cos(mA) * r * .66, INK, 3) + seg(x - Math.sin(sA) * r * .15, y + Math.cos(sA) * r * .15, x + Math.sin(sA) * r * .72, y - Math.cos(sA) * r * .72, ORANGE, 1.4);
  return o + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="3.5" fill="' + INK + '"/>' + '<path d="M' + f(x - r * .6) + ' ' + f(y - r * .55) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(x + r * .2) + ' ' + f(y - r * .8) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".55"/>';
}

// ════════ 1. THE KITCHEN (hook): a back wall of subway tiles, upper cabinets, a window at dusk, a hood and a pot steaming
//  on the hob, a wall clock; an island in front with the sink full of dishes (plates, mugs, a glass, a pot, cutlery), the
//  tap running, foam, a dish rack, soap and sponge, a cutting board with tomato and onion, her bag and keys just put down.
//  The woman (person kit, work clothes) behind the island, washing a plate. 640 × 786 units, origin top-left.
//  o.done 0..1 (how many plates are washed and racked), o.mood "go" | "tired", o.pot (steam) ══
function kitchen(o) {
  o = o || {}; var t = now(), out = "", done = o.done || 0;
  // back wall + tiles
  out += '<rect x="0" y="0" width="640" height="470" fill="' + TILE + '"/>';
  for (var r = 0; r < 14; r++) for (var c = -1; c < 15; c++) { var tx = c * 48 + (r % 2) * 24, ty = 150 + r * 24; if (ty > 470) continue;
    out += '<rect x="' + f(tx + 1.5) + '" y="' + f(ty + 1.5) + '" width="45" height="21" rx="3" fill="' + (rnd(r * 31 + c) < .5 ? "#eef1eb" : "#e3e8e0") + '" stroke="' + TILED + '" stroke-width="1.2"/><path d="M' + f(tx + 4) + ' ' + f(ty + 5) + ' h22" stroke="#fff" stroke-width="2" opacity=".7"/>'; }
  // upper cabinets with frame doors and knobs, and the under-cabinet light
  out += '<rect x="0" y="0" width="640" height="150" fill="' + CABD + '"/>';
  [[8, 150], [166, 150], [324, 150], [482, 150]].forEach(function (q, i) { if (i === 1 || i === 2) return; var x = q[0];
    out += solidP([[x, 4], [x + 150, 4], [x + 150, 140], [x, 140]], CAB, 2) + '<rect x="' + f(x + 14) + '" y="18" width="122" height="108" rx="4" fill="none" stroke="' + CABD + '" stroke-width="3"/><rect x="' + f(x + 14) + '" y="18" width="122" height="108" rx="4" fill="none" stroke="' + CABL + '" stroke-width="1.2" transform="translate(-1.5 -1.5)"/>' +
      ell(x + (i % 2 ? 22 : 128), 112, 5, 5, "url(#ctmet)", 1.4); });
  // the window between the cabinets at dusk (after work): sky, buildings, frame, mullion, sill, a plant
  out += '<rect x="166" y="0" width="308" height="150" fill="' + CABD + '"/>';
  out += '<rect x="176" y="40" width="288" height="230" fill="url(#ctsky)"/>';
  for (var b = 0; b < 9; b++) { var bx = 176 + b * 34, bh = 50 + rnd(b + 4) * 70; out += '<rect x="' + f(bx) + '" y="' + f(270 - bh) + '" width="' + f(28 + rnd(b) * 10) + '" height="' + f(bh) + '" fill="#4b5068" opacity=".85"/>';
    for (var wy = 270 - bh + 8; wy < 262; wy += 14) for (var wx = bx + 5; wx < bx + 26; wx += 9) if (rnd(wx * 3 + wy) < .4) out += '<rect x="' + f(wx) + '" y="' + f(wy) + '" width="4" height="6" fill="#ffd98a"/>'; }
  out += '<circle cx="410" cy="120" r="16" fill="#ffe2a0" opacity=".9"/>';
  out += '<path d="M168 32 H472 V278 H168 Z M180 44 V266 H316 V44 Z M324 44 V266 H460 V44 Z" fill="#f4f1ea" fill-rule="evenodd" stroke="' + INK + '" stroke-width="2"/>' + seg(180, 155, 460, 155, INK, 1.4) + '<rect x="176" y="150" width="288" height="10" fill="#f4f1ea" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<path d="M190 52 L232 52 L210 100 Z" fill="#fff" opacity=".18"/>';
  out += solidP([[160, 276], [480, 276], [486, 292], [154, 292]], "#f4f1ea", 1.8);
  // a basil pot on the sill
  out += solidP([[420, 248], [452, 248], [447, 276], [425, 276]], "#c0603c", 1.6) + [[-.9, 26], [-.4, 34], [0, 38], [.5, 32], [1, 24]].map(function (q, i) { var a = q[0] - 1.57 + Math.sin(t * 1.3 + i) * .05, L = q[1]; return line([[436, 248], [436 + Math.cos(a) * L * .5, 248 + Math.sin(a) * L * .5], [436 + Math.cos(a) * L, 248 + Math.sin(a) * L]], "#4e7a34", 2) + ell(436 + Math.cos(a) * L, 248 + Math.sin(a) * L, 7, 4.5, "#6d9a44", 1.2, ' transform="rotate(' + f(a * 57.3) + ' ' + f(436 + Math.cos(a) * L) + ' ' + f(248 + Math.sin(a) * L) + ')"'); }).join("");
  // the wall clock (5:40) on the tiles, right
  out += wallClock(572, 210, 40, 340, t);
  // the back counter with the hob, a pot steaming and a pan, left side the kettle
  out += solidP([[0, 420], [640, 420], [640, 446], [0, 446]], WOODL, 2) + '<rect x="0" y="446" width="640" height="30" fill="' + CABD + '"/>';
  out += solidP([[492, 412], [640, 412], [640, 422], [492, 422]], "#2f3236", 1.6);
  out += '<path d="M512 340 L606 340 L612 412 L506 412 Z" fill="#7a7e82" stroke="' + INK + '" stroke-width="2"/>';
  out += solidP([[512, 340], [606, 340], [612, 412], [506, 412]], "#9aa1a6", 2) + ell(559, 340, 47, 9, "#b9bfc4", 2) + seg(512, 360, 606, 360, INK, 1.2, ' opacity=".5"') + hatchBand([[598, 346], [604, 404]], 8);
  out += '<path d="M500 340 Q505 330 512 340 M606 340 Q613 330 618 340" stroke="' + INK + '" stroke-width="5" fill="none"/>';
  out += '<path d="M506 336 Q559 318 612 336 Q559 352 506 336 Z" fill="#c6ccd0" stroke="' + INK + '" stroke-width="1.8"/>' + ell(559, 326, 8, 4, INK, 1);
  out += steam(560, 312, 110, t, 4, .8);
  out += '<path d="M20 412 Q22 368 60 362 Q98 368 100 412 Z" fill="#c8373c" stroke="' + INK + '" stroke-width="2"/>' + volD('M20 412 Q22 368 60 362 Q98 368 100 412 Z', 'ctv') + '<path d="M44 362 Q60 342 76 362" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="M98 384 L120 372 L122 378 L100 392" fill="#2a2a2e" stroke="' + INK + '" stroke-width="1.5"/>';
  // the woman behind the island (person kit), work clothes: blouse and trousers, hair long; washing a plate
  var mood = o.mood || "go", hx = 330, hy = 600, s = 2.0, br = (Math.sin(t * 1.8) + 1) / 2, scrub = Math.sin(t * 7) * 10;
  var face = mood === "go" ? { eyes: 1, brows: "raised", mouth: "smile", look: [.1, .45] } : { eyes: .45, brows: "worried", mouth: "frown", tired: true, look: [0, .3] };
  var W = { x: hx, y: hy, s: s, legs: "stand", outfit: { base: "office", tie: false, hair: "long", fem: true, colors: { shirt: "#e9e2f0", shirtD: "#c3b8cf", pants: "#2f3a4e", pantsD: "#202838", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } },
    breath: br, head: { tilt: mood === "go" ? -3 + Math.sin(t) * 1.5 : 8, nod: .25 }, face: face,
    arms: [{ to: [hx - 74 + scrub * .3, 500], bend: -1, hand: "relaxed", rot: 30 }, { to: [hx + 62 + scrub, 508], bend: 1, hand: "fist", rot: 160 }] };
  var PW = PERSON.front(W); out += PW.svg;
  // the plate in her left hand, the sponge with foam in her right
  var hl = PW.joints.wrist ? PW.joints.wrist[0] : [hx - 64, 528], hr = PW.joints.wrist ? PW.joints.wrist[1] : [hx + 70, 534];
  out += plate(hl[0] + 34, hl[1] - 8, 54, 40, -28, .35, 7);
  out += foam(hl[0] + 40, hl[1] - 4, 26, 14, 3, t);
  out += solidD(rr(hr[0] - 6, hr[1] - 26, 44, 26, 6), "#f2c84b", 1.8) + '<path d="' + rr(hr[0] - 6, hr[1] - 26, 44, 10, 4) + '" fill="#4f8a3c" stroke="' + INK + '" stroke-width="1.4"/>' + foam(hr[0] + 18, hr[1] - 10, 18, 9, 11, t);
  // ── the island: worktop seen a little from above, then the front with doors ──
  out += solidP([[-10, 486], [650, 486], [650, 556], [-10, 556]], WOODL, 2.2);
  for (var g = 0; g < 9; g++) out += line([[-10, 494 + g * 7], [160, 492 + g * 7 + rnd(g) * 4], [400, 496 + g * 7], [650, 493 + g * 7]], WOODD, .8, ' opacity=".35"');
  out += solidP([[-10, 556], [650, 556], [650, 572], [-10, 572]], WOOD, 2) + '<rect x="-10" y="572" width="660" height="220" fill="#6f8a7e"/>';
  [[10, 200], [216, 200], [422, 210]].forEach(function (q) { out += solidP([[q[0], 584], [q[0] + q[1], 584], [q[0] + q[1], 800], [q[0], 800]], CAB, 2) + '<rect x="' + f(q[0] + 16) + '" y="600" width="' + f(q[1] - 32) + '" height="200" rx="4" fill="none" stroke="' + CABD + '" stroke-width="3"/>' + '<rect x="' + f(q[0] + q[1] / 2 - 30) + '" y="606" width="60" height="9" rx="4.5" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.4"/>'; });
  out += hatchBand([[0, 580], [640, 580]], 10, .6);
  // the sink cut into the worktop: rim, basin in perspective, drain, water pooled
  var SK = rr(186, 494, 268, 54, 16);
  out += '<path d="' + rr(180, 490, 280, 62, 20) + '" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="' + SK + '" fill="url(#ctbasin)" stroke="' + INK + '" stroke-width="1.8"/>';
  out += clipD(SK, '<rect x="186" y="494" width="268" height="18" fill="#4b5258" opacity=".55"/><ellipse cx="320" cy="534" rx="110" ry="12" fill="#a9c7d4" opacity=".6"/><ellipse cx="320" cy="536" rx="10" ry="4" fill="#3a3f44" stroke="' + INK + '"/>' +
    // the pile of dirty dishes inside the sink (fewer as she washes)
    (done < .9 ? plate(250, 520, 56, 22, -6, .8, 21) + plate(262, 512, 54, 21, 4, .9, 31) : "") +
    (done < .6 ? plate(390, 516, 52, 21, 8, 1, 41) + G('translate(0 0)', '<path d="M330 498 Q332 540 380 540 Q428 540 430 498 Z" fill="#7c8288" stroke="' + INK + '" stroke-width="2"/>' + volD('M330 498 Q332 540 380 540 Q428 540 430 498 Z') + ell(380, 498, 50, 9, "#5f656b", 1.8) + '<path d="M430 504 L468 494 L470 502 L432 512 Z" fill="#2a2a2e" stroke="' + INK + '" stroke-width="1.5"/>') : "") +
    foam(300, 520, 60, 22, 51, t));
  out += '<path d="M186 494 H454" stroke="#fff" stroke-width="2" opacity=".7"/>';
  // dishes sticking above the rim (they go as she washes)
  if (done < .5) out += plate(232, 482, 46, 30, -38, 1, 61) + fork(300, 486, -70, .9) + fork(318, 488, -110, .85, true);
  if (done < .75) out += mug(420, 476, .85, "#4a6f8a", true) + glass(258, 452, .8);
  // the tap: deck base, gooseneck, lever, running water with a splash
  out += '<path d="M314 492 L314 410 Q314 374 346 374 Q378 374 378 404 L378 414" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M314 492 L314 410 Q314 374 346 374 Q378 374 378 404 L378 414" stroke="url(#ctmetx)" stroke-width="11" fill="none" stroke-linecap="round"/>';
  out += '<path d="M316 488 L316 412 Q316 380 346 378" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>';
  out += solidD(rr(302, 482, 26, 16, 4), STEEL, 1.6) + solidD(rr(326, 440, 34, 9, 4), STEEL, 1.4) + ell(378, 416, 7, 3, "#6b7176", 1.4);
  var wf = 2 + Math.sin(t * 20) * .5;
  out += '<path d="M374 418 Q373 470 372 520 L384 520 Q383 470 382 418 Z" fill="#cfe6ef" opacity=".85" stroke="#7aa5b8" stroke-width="1"/>' + seg(377, 424, 377 + wf * .3, 516, "#fff", 1.8, ' opacity=".9"');
  for (var d = 0; d < 6; d++) { var ph = (t * 1.6 + d / 6) % 1; out += '<circle cx="' + f(378 + (d - 2.5) * 9 * ph * 2) + '" cy="' + f(520 - Math.sin(ph * Math.PI) * 16) + '" r="2.4" fill="#cfe6ef" stroke="#7aa5b8" stroke-width=".8" opacity="' + f(1 - ph) + '"/>'; }
  // left of the sink: the dish rack with clean plates (more as she washes), the soap bottle, the sponge dish
  out += '<path d="M30 482 L160 482 L156 470 L34 470 Z" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.6"/>';
  var nClean = 2 + Math.round(done * 4);
  for (var k = 0; k < nClean; k++) out += '<g>' + plate(58 + k * 18, 436, 12, 38, 0, 0, 0) + '</g>';
  for (k = 0; k < 9; k++) out += seg(36 + k * 15, 482, 40 + k * 15, 438, "#8d969d", 2);
  out += seg(32, 438, 158, 438, "#8d969d", 2.5);
  out += solidD('M126 484 L126 430 Q126 420 134 418 L134 408 L146 408 L146 418 Q154 420 154 430 L154 484 Z', "#6fb38c", 1.8) + '<rect x="128" y="440" width="24" height="26" fill="#f4f1ea" stroke="' + INK + '" stroke-width="1"/><path d="M134 408 L134 398 L150 396" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  // right: the cutting board with tomato slices and onion, a knife; her bag and keys (she just got in)
  out += solidD(rr(470, 492, 140, 52, 10), "#d9a86c", 1.8) + '<circle cx="596" cy="502" r="5" fill="' + INK + '"/>';
  [[500, 510], [522, 516], [544, 508]].forEach(function (q, i) { out += ell(q[0], q[1], 13, 8, "#d8453a", 1.6) + ell(q[0], q[1], 9, 5.5, "#f07a5e", 0) + '<path d="M' + f(q[0] - 6) + ' ' + f(q[1]) + ' h12 M' + f(q[0]) + ' ' + f(q[1] - 4) + ' v8" stroke="#f9d9a8" stroke-width="1.2"/>'; });
  out += ell(578, 526, 14, 10, "#f2e6d0", 1.6) + '<path d="M566 526 q12 -8 24 0 M568 530 q10 -5 20 0" stroke="#c9a77c" stroke-width="1" fill="none"/>';
  out += '<path d="M482 532 L560 532 L560 538 L482 540 Z" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.4"/><path d="M560 530 L600 528 Q606 534 600 540 L560 540 Z" fill="#2a2420" stroke="' + INK + '" stroke-width="1.4"/>';
  // her handbag on the worktop corner, left, with the keys
  out += G('translate(0 52)', solidD('M18 486 L26 438 Q30 428 42 428 L102 428 Q114 428 118 438 L124 486 Z', "#8a4a32", 2) + '<path d="M44 428 Q72 386 100 428" stroke="' + INK + '" stroke-width="6" fill="none"/><path d="M44 428 Q72 390 100 428" stroke="#a65e40" stroke-width="3" fill="none"/>' + seg(24, 452, 120, 452, "#5f2f1e", 1.6) + solidD(rr(64, 444, 16, 10, 2), GOLD, 1.2));
  out += '<circle cx="152" cy="500" r="7" fill="none" stroke="#8d969d" stroke-width="3"/><path d="M156 504 L176 512 L174 518 L170 514 L166 518 L154 508" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.2"/>';
  return out;
}

// ════════ 2. THE LIVING ROOM (the trap): wall with a framed print and a window at night, a floor lamp glowing, a wall clock,
//  a grey three-seat sofa (after a photo: low square arms, three seat and back cushions with piping, two throw pillows,
//  metal legs), the woman sinking into it (person kit, work clothes), shoes kicked off, the bag dropped with keys and phone,
//  a side table with tea steaming and the remote, a rug with fringe; through the doorway on the right the sink full of
//  dishes waiting. o.slump 0..1, o.eyes, o.nap (asleep), o.min (clock), o.hand ("head" | "lap") ══
function livingRoom(o) {
  o = o || {}; var t = now(), out = "", sl = o.slump == null ? .6 : o.slump;
  out += '<rect x="0" y="0" width="640" height="600" fill="#d9cdb3"/>';
  for (var i = 0; i < 40; i++) out += seg(i * 16, 0, i * 16, 600, "#cbbd9e", 1.2, ' opacity=".5"');
  out += '<rect x="0" y="560" width="640" height="10" fill="#efe6d2" stroke="' + INK + '" stroke-width="1.5"/>';
  // the floor (wood planks)
  out += '<rect x="0" y="570" width="640" height="220" fill="#b98a5a"/>';
  for (i = 0; i < 9; i++) out += seg(0, 580 + i * 24, 640, 580 + i * 24, "#8f6438", 1.2, ' opacity=".6"');
  for (i = 0; i < 30; i++) out += seg((rnd(i) * 640), 580 + (i % 9) * 24, rnd(i) * 640, 604 + (i % 9) * 24, "#8f6438", 1.2, ' opacity=".6"');
  // the doorway to the kitchen (right) with the sink and the pile of dishes waiting
  out += '<rect x="500" y="150" width="140" height="420" fill="#f2ecdf" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="508" y="158" width="132" height="402" fill="#e6e1d4"/>';
  for (var r = 0; r < 10; r++) for (var c = 0; c < 6; c++) out += '<rect x="' + f(508 + c * 24 + (r % 2) * 12) + '" y="' + f(260 + r * 13) + '" width="22" height="11" fill="#eef1eb" stroke="#c9cfc6" stroke-width=".8"/>';
  out += solidP([[508, 392], [640, 392], [640, 410], [508, 410]], WOODL, 1.6) + '<rect x="508" y="410" width="132" height="150" fill="' + CAB + '" stroke="' + INK + '" stroke-width="1.6"/>';
  out += plate(560, 384, 30, 10, -4, 1, 71) + plate(566, 376, 28, 10, 6, 1, 81) + plate(556, 368, 26, 10, -8, 1, 91) + mug(608, 366, .55, "#c8373c", true) + glass(592, 350, .55) + fork(540, 360, -60, .6);
  out += '<path d="M524 392 L524 330 Q524 312 542 312 Q558 312 558 326" stroke="' + INK + '" stroke-width="7" fill="none"/><path d="M524 392 L524 330 Q524 312 542 312 Q558 312 558 326" stroke="#c9cfd4" stroke-width="4" fill="none"/>';
  out += '<rect x="500" y="150" width="140" height="420" fill="#2a2016" opacity=".12"/>';
  // the window at night with curtains, left
  out += '<rect x="40" y="70" width="170" height="210" fill="url(#ctnight)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 14; i++) out += '<circle cx="' + f(50 + rnd(i) * 150) + '" cy="' + f(80 + rnd(i * 3) * 80) + '" r="1.3" fill="#fff" opacity=".8"/>';
  out += '<circle cx="172" cy="110" r="14" fill="#f6edc8"/><circle cx="178" cy="106" r="12" fill="#2a3452"/>';
  for (var b = 0; b < 5; b++) { var bh = 40 + rnd(b + 9) * 60; out += '<rect x="' + f(40 + b * 34) + '" y="' + f(280 - bh) + '" width="30" height="' + f(bh) + '" fill="#141a2b"/>'; for (var wy = 288 - bh; wy < 274; wy += 12) if (rnd(b * 7 + wy) < .5) out += '<rect x="' + f(48 + b * 34) + '" y="' + f(wy) + '" width="5" height="6" fill="#ffd98a"/><rect x="' + f(58 + b * 34) + '" y="' + f(wy) + '" width="5" height="6" fill="#ffd98a" opacity=".6"/>'; }
  out += '<path d="M40 70 H210 V280 H40 Z M123 70 V280 M40 175 H210" fill="none" stroke="#f4f1ea" stroke-width="7"/><path d="M40 70 H210 V280 H40 Z" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M22 56 Q40 170 30 300 L60 300 Q70 170 56 56 Z" fill="#9c5a46" stroke="' + INK + '" stroke-width="1.8"/><path d="M196 56 Q186 170 196 300 L228 300 Q236 170 226 56 Z" fill="#9c5a46" stroke="' + INK + '" stroke-width="1.8"/>' + line([[36, 70], [42, 180], [40, 290]], "#7a3f2e", 2) + line([[212, 70], [208, 180], [214, 290]], "#7a3f2e", 2) + seg(10, 56, 240, 56, "#3a3a3e", 5);
  // the framed print and the wall clock (it moves on as she sits)
  out += solidP([[262, 80], [380, 80], [380, 190], [262, 190]], "#5c4632", 2) + '<rect x="272" y="90" width="98" height="90" fill="#e9dcc0"/><path d="M272 160 Q300 120 320 150 Q340 110 370 150 L370 180 L272 180 Z" fill="#8aa07a"/><circle cx="345" cy="112" r="9" fill="#e8a65a"/>';
  out += wallClock(440, 130, 36, o.min == null ? 342 : o.min, t);
  // the floor lamp glowing (left of the sofa)
  out += '<ellipse cx="34" cy="300" rx="120" ry="150" fill="url(#ctlamp)"/>' + seg(34, 330, 34, 560, "#3a3a3e", 4) + ell(34, 562, 26, 6, "#3a3a3e", 1.6) + solidP([[6, 260], [62, 260], [76, 330], [-8, 330]], "#efe1b8", 1.8);
  // the rug with a border and fringe
  out += '<path d="M60 640 L590 640 L620 760 L30 760 Z" fill="' + RUG + '" stroke="' + INK + '" stroke-width="2"/><path d="M84 652 L568 652 L592 748 L58 748 Z" fill="none" stroke="#e8c79a" stroke-width="4"/><path d="M110 664 L540 664 L560 736 L88 736 Z" fill="none" stroke="#7a3a26" stroke-width="2"/>';
  for (i = 0; i < 46; i++) out += seg(34 + i * 13, 760, 32 + i * 13, 774, "#e8c79a", 2);
  // the side table with the tea mug steaming and the remote (right of the sofa)
  out += shadow(470, 560, 40, 8) + solidP([[430, 470], [510, 470], [510, 480], [430, 480]], "#7a5638", 1.8) + seg(440, 480, 440, 560, "#5c3e26", 5) + seg(500, 480, 500, 560, "#5c3e26", 5);
  out += mug(462, 440, .7, "#e8e2d4", false) + steam(462, 430, 70, t, 3, .6) + solidD(rr(478, 460, 28, 9, 3), "#2a2a2e", 1.4) + '<circle cx="486" cy="464" r="2" fill="#c8373c"/>';
  // the sofa (back, arms, three seat cushions with piping, two pillows, metal legs)
  var fl = 600, sx0 = 70, sx1 = 430;
  out += shadow(250, fl - 4, 200, 12, .3);
  out += solidD('M' + (sx0 + 10) + ' 470 L' + (sx0 + 14) + ' 360 Q' + (sx0 + 16) + ' 344 ' + (sx0 + 34) + ' 344 L' + (sx1 - 34) + ' 344 Q' + (sx1 - 16) + ' 344 ' + (sx1 - 14) + ' 360 L' + (sx1 - 10) + ' 470 Z', SOFAD, 2);
  for (i = 0; i < 3; i++) { var cx0 = sx0 + 44 + i * 96; out += solidD(rr(cx0, 356, 92, 112, 18), SOFA, 2) + line([[cx0 + 20, 380], [cx0 + 46, 386], [cx0 + 72, 380]], SOFAD, 1.4, ' opacity=".7"') + line([[cx0 + 30, 420], [cx0 + 46, 428], [cx0 + 62, 420]], SOFAD, 1.2, ' opacity=".5"'); }
  out += solidD(rr(sx0 + 34, 464, sx1 - sx0 - 68, 48, 12), SOFAL, 2);
  for (i = 1; i < 3; i++) out += seg(sx0 + 34 + i * (sx1 - sx0 - 68) / 3, 466, sx0 + 34 + i * (sx1 - sx0 - 68) / 3, 510, SOFAD, 2);
  out += solidD(rr(sx0 + 26, 504, sx1 - sx0 - 52, 70, 8), SOFA, 2) + hatchBand([[sx0 + 40, 566], [sx1 - 40, 566]], 10, .7);
  [sx0, sx1 - 56].forEach(function (ax, k) { out += solidD(rr(ax, 420, 56, 156, 14), SOFA, 2.2) + solidD(rr(ax + 2, 420, 52, 26, 12), SOFAL, 1.4) + line([[ax + (k ? 10 : 46), 452], [ax + (k ? 10 : 46), 560]], SOFAD, 1.4, ' opacity=".6"'); });
  [sx0 + 18, sx1 - 24].forEach(function (lx) { out += '<path d="M' + lx + ' 574 L' + (lx + 4) + ' 598 L' + (lx + 10) + ' 598 L' + (lx + 8) + ' 574 Z" fill="#2a2a2e" stroke="' + INK + '" stroke-width="1.2"/>'; });
  // throw pillows: a mustard one and a patterned one
  out += solidD('M96 418 Q92 384 116 380 Q140 384 160 380 Q176 392 172 424 Q176 456 158 460 Q130 454 108 460 Q92 452 96 418 Z', "#d8a23a", 1.8) + line([[112, 400], [134, 420], [154, 444]], "#a77a22", 1.4, ' opacity=".7"');
  out += solidD('M330 418 Q326 384 350 380 Q374 384 394 380 Q410 392 406 424 Q410 456 392 460 Q364 454 342 460 Q326 452 330 418 Z', "#e9e0cc", 1.8);
  for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) out += '<path d="M' + f(344 + i * 15) + ' ' + f(394 + j * 16) + ' l5 -5 l5 5 l-5 5 z" fill="' + BLUE + '" opacity=".6"/>';
  // the woman sinking into the sofa (person kit): from upright to slumped, head back, a hand on the forehead
  var s = 1.22, hx = 250, hy = fl - 112 * s + sl * 6, br = (Math.sin(t * (o.nap ? 1.1 : 1.6)) + 1) / 2;
  var eyes = o.eyes != null ? o.eyes : (o.nap ? 0 : lerp(1, .35, sl)), blink = (t * 1000) % 3700 < 140 && !o.nap ? .05 : null;
  if (o.nap) { var sp2 = .86, st = 496, SW = PERSON.side({ x: 262, y: st - 27 * sp2, s: sp2, dir: -1, rot: 90, outfit: { base: "office", tie: false, hair: "long", fem: true, feet: "socks", colors: { shirt: "#e9e2f0", shirtD: "#c3b8cf", pants: "#2f3a4e", pantsD: "#202838", socks: "#d8d2c6", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } },
      breath: br, legs: [{ hip: 0, knee: 8, ankle: -12 }, { hip: 6, knee: 14, ankle: -8 }], arms: [{ sh: -4, el: 120, wrist: 40 }, { sh: 10, el: 30 }], face: { eyes: 0, mouth: "open" } });
    var gh2 = SW.joints.head; out += '<ellipse cx="' + f(gh2[0] + 6) + '" cy="' + f(st - 6) + '" rx="40" ry="14" fill="#d8a23a" stroke="' + INK + '" stroke-width="2"/>' + SW.svg;
    var zt = (t * .6) % 1; for (i = 0; i < 3; i++) { var kz = (zt + i / 3) % 1; out += txt(gh2[0] + 10 + kz * 60, gh2[1] - 40 - kz * 90, "z", 20 + kz * 24, BLUE, 800, "middle", "'Noto Serif'").replace("<text", '<text opacity="' + f(Math.sin(kz * Math.PI)) + '"'); }
    out += '<path d="M100 470 Q250 520 410 470 L410 520 Q250 560 100 520 Z" fill="#9c5a46" opacity=".0"/>';
  } else {
  var W = { x: hx, y: hy, s: s, legs: { k: [[-30, 12], [28, 14]], a: [[-46, 100], [40, 100]] }, slump: sl, lean: sl * 4, outfit: { base: "office", tie: false, hair: "long", fem: true, feet: "socks", colors: { shirt: "#e9e2f0", shirtD: "#c3b8cf", pants: "#2f3a4e", pantsD: "#202838", socks: "#d8d2c6", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } },
    breath: br, head: { tilt: lerp(0, 14, sl) + Math.sin(t * .7) * 1.2, nod: o.nap ? .3 : 0, turn: .1 },
    face: { eyes: blink != null ? blink : eyes, brows: sl > .4 ? "worried" : "neutral", mouth: o.nap ? "open" : (sl > .5 ? "frown" : "neutral"), tired: sl > .3 } };
  var gh = PERSON.front(W).joints.head;
  W.arms = o.hand === "lap" || o.nap ? [{ to: [hx - 46 * s, hy + 10 * s], hand: "relaxed", bend: 1, rot: 80 }, { to: [hx + 46 * s, hy + 10 * s], hand: "relaxed", bend: -1, rot: 100 }]
    : [{ to: [hx - 62 * s, hy - 10 * s], hand: "relaxed", bend: 1, rot: 90 }, { to: [gh[0] + 23 * s, gh[1] - 13 * s], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  out += PERSON.front(W).svg;
  }
  // her shoes kicked off and the bag dropped on the rug, keys and phone beside it
  [[150, 664, -24], [214, 690, 18]].forEach(function (q) { out += G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', shadow(2, 8, 40, 9, .25) + solidD('M-40 2 Q-40 -14 -18 -16 L24 -14 Q42 -10 42 2 Q42 14 24 16 L-18 16 Q-40 16 -40 2 Z', "#3a2a24", 1.8) + '<path d="M-24 2 Q-22 -8 -6 -9 L18 -8 Q30 -4 30 2 Q30 8 18 9 L-6 9 Q-22 10 -24 2 Z" fill="#c9a77c" stroke="' + INK + '" stroke-width="1.2"/>' + seg(-32, -6, 28, -6, "#5a4438", 1.2, ' opacity=".6"') + shine(-24, -9, 8, 3, 0, .35)); });
  out += solidD('M300 700 L306 662 Q310 654 320 654 L370 654 Q380 654 384 662 L390 700 Z', "#8a4a32", 1.8) + '<path d="M322 654 Q346 626 368 654" stroke="' + INK + '" stroke-width="5" fill="none"/>' + solidD(rr(336, 668, 14, 9, 2), GOLD, 1);
  out += G('rotate(-12 418 712)', solidD(rr(402, 690, 34, 58, 7), "#1d2028", 1.6) + '<rect x="406" y="696" width="26" height="44" rx="3" fill="url(#ctscr)"/>' + shine(412, 702, 3, 10, 20, .3));
  out += '<circle cx="270" cy="716" r="6" fill="none" stroke="#8d969d" stroke-width="2.6"/><path d="M274 720 L290 726 L288 731 L272 725 Z" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1"/>';
  return out;
}

// ════════ 3. KIDNEY + ADRENAL GLAND (after the anatomy picture): the kidney (cortex, a lobed surface, the hilum with renal
//  artery and vein, the ureter), the adrenal gland capping it like a hat, its outer yellow cortex in a cut window showing the
//  three zones and the red-brown medulla; adrenaline and cortisol drops leaving into the adrenal vein. o.flow 0..1, o.cut ══
var KIDNEY = [[-50, -126], [-63, -115], [-74, -102], [-82, -88], [-89, -72], [-94, -55], [-98, -36], [-100, -17], [-100, 3], [-100, 23], [-95, 40], [-90, 57], [-83, 73], [-74, 87], [-61, 101], [-47, 111], [-31, 118], [-14, 124], [4, 126], [24, 126], [40, 120], [51, 107], [57, 92], [54, 72], [45, 56], [35, 41], [30, 22], [32, 4], [33, -18], [32, -32], [34, -45], [38, -54], [34, -72], [26, -88], [17, -103], [3, -112], [-12, -120], [-27, -120], [-37, -122]];
var ADRENAL = [[-62, -118], [-70, -132], [-72, -148], [-60, -160], [-52, -174], [-38, -180], [-28, -196], [-14, -206], [0, -224], [14, -232], [26, -226], [30, -210], [38, -196], [44, -178], [46, -160], [44, -142], [36, -128], [30, -108], [20, -104], [6, -112], [-12, -120], [-30, -120], [-46, -122]];
function adrenal(x, y, s, o) {
  o = o || {}; var t = now(), out = "", fl = o.flow == null ? 1 : o.flow;
  // the vessels at the hilum: renal artery (red) and vein (blue), the ureter going down
  out += line([[30, 10], [90, 0], [160, 6]], INK, 22) + line([[30, 10], [90, 0], [160, 6]], VEIN, 17) + line([[34, -8], [80, -20], [70, -60], [100, -150], [150, -170]], INK, 12) + line([[34, -8], [80, -20], [70, -60], [100, -150], [150, -170]], VEIN, 8);
  out += line([[30, 30], [90, 34], [160, 44]], INK, 16) + line([[30, 30], [90, 34], [160, 44]], ART, 11) + line([[40, 0], [90, -6]], "#fff", 2.5, ' opacity=".4"');
  out += line([[40, 50], [56, 110], [50, 200], [56, 260]], INK, 16) + line([[40, 50], [56, 110], [50, 200], [56, 260]], "#e9b36a", 11);
  // the kidney: dark red, lobed glossy surface, a shine
  out += solid(KIDNEY, KID, 2.4);
  out += clipTo(KIDNEY, '<ellipse cx="-50" cy="-40" rx="26" ry="38" fill="' + KIDL + '" opacity=".5" filter="url(#ctsoft)"/><ellipse cx="-20" cy="60" rx="30" ry="26" fill="' + KIDL + '" opacity=".4" filter="url(#ctsoft)"/>' +
    line([[-96, -10], [-60, 0], [-30, -6]], KIDD, 2, ' opacity=".5"') + line([[-80, 70], [-50, 50], [-20, 60]], KIDD, 2, ' opacity=".5"') + line([[-70, -90], [-40, -70], [-10, -80]], KIDD, 2, ' opacity=".5"') +
    hatchBand([[20, -100], [38, -40], [40, 60], [10, 118]], 16, .8));
  out += shine(-62, -70, 8, 22, 20, .55);
  // the adrenal gland on top: knobbly yellow cortex
  out += solid(ADRENAL, CORT, 2.4);
  var knob = ""; for (var i = 0; i < 70; i++) { var a = rnd(i) * 6.28, rr2 = rnd(i * 3), px = -14 + Math.cos(a) * rr2 * 52, py = -165 + Math.sin(a) * rr2 * 52; knob += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(4 + rnd(i * 7) * 5) + '" fill="#f8d878" stroke="' + CORTD + '" stroke-width="1.1"/>'; }
  out += clipTo(ADRENAL, knob + '<path d="' + CR(ADRENAL, true) + '" fill="url(#ctv)"/>');
  // the cut window: three cortex zones and the medulla in the middle, with chromaffin cells making adrenaline
  if (o.cut !== false) {
    var CUT = [[-46, -146], [-30, -176], [-6, -200], [14, -212], [28, -192], [32, -160], [20, -132], [-10, -128], [-36, -132]];
    out += solid(CUT, "#f6d36a", 2) + clipTo(CUT, '<path d="' + CR(CUT.map(function (p) { return [p[0] * .82 - 1, p[1] * .82 - 30]; }), true) + '" fill="#e9a94a" stroke="' + CORTD + '" stroke-width="1"/>' +
      '<path d="' + CR(CUT.map(function (p) { return [p[0] * .64 - 1, p[1] * .64 - 60]; }), true) + '" fill="#d98a3a" stroke="' + CORTD + '" stroke-width="1"/>' +
      '<path d="' + CR(CUT.map(function (p) { return [p[0] * .42 - 2, p[1] * .42 - 96]; }), true) + '" fill="' + MEDU + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      (function () { var c = ""; for (var k = 0; k < 18; k++) c += '<circle cx="' + f(-10 + (rnd(k + 50) - .5) * 30) + '" cy="' + f(-168 + (rnd(k + 70) - .5) * 30) + '" r="2.6" fill="#c26a52" stroke="#6e2a1e" stroke-width=".8"/>'; return c; })());
    out += line([[-6, -168], [-20, -150]], "#fff", 2, ' opacity=".5"');
  }
  // hormone drops leaving into the vein: orange = adrenaline, olive = cortisol, running along the vein to the right
  var VP = [[20, -150], [70, -60], [80, -20], [90, 0], [160, 6]];
  for (i = 0; i < 12; i++) { var ph = (t * .35 + i / 12) % 1; if (ph > fl) continue; var k2 = ph * (VP.length - 1), j = Math.floor(k2), u = k2 - j, a0 = VP[j], b0 = VP[Math.min(j + 1, VP.length - 1)];
    out += '<circle cx="' + f(lerp(a0[0], b0[0], u) + 6) + '" cy="' + f(lerp(a0[1], b0[1], u)) + '" r="5.5" fill="' + (i % 2 ? ORANGE : OLIVE) + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return place(x, y, s, out);
}

// ════════ 4. THE BRAIN FROM THE SIDE (traced from a lateral photo-illustration): frontal, parietal, temporal, occipital
//  lobes with gyri and sulci, the Sylvian and central fissures, the cerebellum with folia, the brain stem. o.aden 0..1:
//  adenosine (blue dots) building up; o.fog 0..1 (sleep inertia haze); o.glow (orange, "alert") ══
var BRAIN = [[17, -150], [5, -144], [-11, -144], [-26, -139], [-42, -139], [-57, -134], [-72, -130], [-85, -122], [-99, -113], [-113, -107], [-124, -96], [-135, -85], [-145, -74], [-157, -64], [-167, -52], [-176, -40], [-184, -27], [-182, -12], [-178, 2], [-176, 18], [-167, 32], [-158, 43], [-144, 51], [-129, 54], [-113, 52], [-98, 57], [-92, 71], [-78, 79], [-62, 81], [-46, 79], [-31, 82], [-16, 79], [1, 79], [16, 76], [40, 80], [64, 84], [92, 96], [106, 98], [120, 89], [132, 79], [145, 68], [157, 58], [166, 45], [173, 32], [181, 19], [184, 3], [184, -13], [182, -29], [177, -44], [172, -58], [163, -72], [151, -82], [141, -95], [128, -103], [118, -115], [103, -121], [89, -127], [75, -132], [62, -141], [48, -148], [34, -150]];
var CEREB = [[52, 84], [76, 74], [108, 68], [140, 66], [166, 60], [178, 80], [170, 108], [146, 126], [112, 132], [84, 124], [62, 108]];
var STEM = [[30, 70], [60, 76], [62, 110], [56, 150], [48, 190], [30, 192], [26, 150], [24, 108]];
function brain(x, y, s, o) {
  o = o || {}; var t = now(), out = "", aden = o.aden || 0;
  out += solid(STEM, "#e8b4a6", 2.2) + line([[36, 90], [38, 140], [36, 186]], BRD, 1.6, ' opacity=".6"');
  out += solid(CEREB, "#e39b92", 2.2);
  var fol = ""; for (var i = 0; i < 9; i++) fol += line([[56 + i * 2, 92 + i * 4], [100, 82 + i * 6], [140, 78 + i * 6], [176, 74 + i * 5]], BRD, 1.4);
  out += clipTo(CEREB, fol + hatchBand([[70, 120], [150, 124], [176, 100]], 14, .7));
  out += solid(BRAIN, BR, 2.6);
  // gyri: wavy sulci in each lobe, the Sylvian fissure (lateral) and the central sulcus
  var g = "";
  var SYL = [[-120, 30], [-80, 10], [-40, 6], [0, 0], [40, -14], [70, -30]], CEN = [[-10, -146], [-6, -110], [-22, -80], [-10, -50], [-24, -20], [-14, 4]];
  g += '<path d="' + CR(BRAIN, true) + '" fill="' + BR + '"/>';
  for (i = 0; i < 64; i++) { var sx = -175 + rnd(i * 3) * 355, sy = -145 + rnd(i * 5) * 215, a = rnd(i * 7) * 6.28, pts = [[sx, sy]];
    for (var k = 0; k < 7; k++) { a += (rnd(i * 13 + k) - .5) * 2.2; sx += Math.cos(a) * 13; sy += Math.sin(a) * 13; pts.push([sx, sy]); }
    g += line(pts, "#b0655d", 3.4) + line(pts.map(function (p) { return [p[0] - 2.5, p[1] - 3]; }), BRL, 2, ' opacity=".85"'); }
  g += line(SYL, "#9c5a52", 5) + line(CEN, "#9c5a52", 4.5);
  g += '<path d="' + CR(BRAIN, true) + '" fill="url(#ctv)"/>' + hatchBand([[-150, 50], [-60, 76], [40, 76], [120, 84], [170, 40]], 18, .7);
  out += clipTo(BRAIN, g);
  out += '<path d="' + CR(BRAIN, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  out += shine(-100, -90, 26, 10, -25, .45);
  if (o.glow) out += '<path d="' + CR(BRAIN, true) + '" fill="' + ORANGE + '" opacity="' + f(.18 + .08 * Math.sin(t * 4)) + '"/>';
  // adenosine piling up (blue specks that settle)
  var N = Math.round(aden * 90);
  for (i = 0; i < N; i++) { var px = -160 + rnd(i * 13) * 330, py = -130 + rnd(i * 17) * 200; if (py > 60 && px < -100) continue; var bob = Math.sin(t * 1.5 + i) * 2;
    out += '<circle cx="' + f(px) + '" cy="' + f(py + bob) + '" r="5" fill="' + BLUE + '" stroke="#fff" stroke-width="1.2" opacity=".9"/>'; }
  if (o.fog) out += '<ellipse cx="0" cy="-30" rx="230" ry="150" fill="#d8dfe4" opacity="' + f(o.fog * .7) + '" filter="url(#ctfog)"/>';
  return place(x, y, s, out);
}
// an adenosine molecule (purine ring + ribose), small, for a label or inset
function adenosine(x, y, s, col) {
  var hex = [], pen = [];
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + .52; hex.push([Math.cos(a) * 14, Math.sin(a) * 14]); }
  for (i = 0; i < 5; i++) { var b = i / 5 * 6.283 + 3.14; pen.push([24 + Math.cos(b) * 11, -6 + Math.sin(b) * 11]); }
  var o = poly(hex, col || "#8fb3cc", 1.8) + poly(pen, col || "#8fb3cc", 1.8) + seg(-12, 7, -24, 14, INK, 1.8) + txt(-28, 19, "N", 11, INK, 700, "middle", "'Noto Sans'") + poly([[30, 6], [44, 4], [48, 18], [38, 26], [28, 18]], "#e8d8a8", 1.6) + seg(34, 2, 30, 6, INK, 1.6);
  return place(x, y, s, o);
}
// ── the synapse close-up: the end of one nerve cell over the next, receptors on the membrane; adenosine (o.aden 0..1) sits in
//  the receptors and dims the signal; little vesicles with the alert signal fire less ──
function synapse(x, y, s, o) {
  o = o || {}; var t = now(), out = "", ad = o.aden || 0;
  var TOP = [[-200, -200], [200, -200], [200, -60], [150, -30], [60, -10], [-60, -10], [-150, -30], [-200, -60]];
  out += solid(TOP, "#f0c8b0", 2.4) + clipTo(TOP, hatchBand([[-190, -50], [-60, -16], [60, -16], [190, -50]], 14, .6));
  for (var i = 0; i < 9; i++) { var vx = -120 + (i % 5) * 60 + (i > 4 ? 30 : 0), vy = -110 + (i > 4 ? 40 : 0); out += ell(vx, vy, 16, 16, "#fbe6d6", 1.6) + volD(ellD(vx, vy, 16, 16), 'cts'); for (var k = 0; k < 4; k++) out += '<circle cx="' + f(vx + Math.cos(k * 1.6) * 7) + '" cy="' + f(vy + Math.sin(k * 1.6) * 7) + '" r="2.6" fill="' + ORANGE + '"/>'; }
  var BOT = [[-200, 200], [200, 200], [200, 60], [-200, 60]];
  out += solidP(BOT, "#e9b9a4", 2.4) + hatchBand([[-190, 190], [190, 190]], 16, .5);
  // the receptors on the lower membrane
  for (i = 0; i < 6; i++) { var rx = -150 + i * 60; out += '<path d="M' + (rx - 14) + ' 60 L' + (rx - 14) + ' 40 Q' + (rx - 14) + ' 30 ' + (rx - 6) + ' 30 L' + (rx - 6) + ' 44 L' + (rx + 6) + ' 44 L' + (rx + 6) + ' 30 Q' + (rx + 14) + ' 30 ' + (rx + 14) + ' 40 L' + (rx + 14) + ' 60 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="1.6"/>';
    if (i < Math.round(ad * 6)) out += adenosine(rx - 10, 30 - (1 - ease(clamp(ad * 6 - i))) * 60, .7, BLUE); }
  // signal dots crossing the gap (fewer when the receptors are full)
  var n = Math.round(lerp(10, 2, ad));
  for (i = 0; i < n; i++) { var ph = (t * .8 + i / n) % 1; out += '<circle cx="' + f(-160 + rnd(i * 5) * 320) + '" cy="' + f(-6 + ph * 40) + '" r="4" fill="' + ORANGE + '" opacity="' + f(1 - ph * .5) + '"/>'; }
  return place(x, y, s, out);
}

// ════════ 5. BICYCLE WHEEL (after the photos): knobbly tyre, double-wall rim with the brake track, 32 spokes laced in a
//  cross pattern to two hub flanges, the hub and quick-release lever, the valve. o.spin (rad), o.blur 0..1 (moving) ══
function wheel(x, y, s, o) {
  o = o || {}; var out = "", sp = o.spin || 0, bl = o.blur || 0, R = 200;
  out += shadow(0, R + 14, R * .9, 14, .3);
  out += '<circle cx="0" cy="0" r="' + R + '" fill="url(#cttyre)" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 72; i++) { var a = sp + i / 72 * 6.283; out += '<path d="M' + f(Math.cos(a - .025) * (R + 1)) + ' ' + f(Math.sin(a - .025) * (R + 1)) + ' L' + f(Math.cos(a - .02) * (R + 7)) + ' ' + f(Math.sin(a - .02) * (R + 7)) + ' L' + f(Math.cos(a + .02) * (R + 7)) + ' ' + f(Math.sin(a + .02) * (R + 7)) + ' L' + f(Math.cos(a + .025) * (R + 1)) + ' ' + f(Math.sin(a + .025) * (R + 1)) + ' Z" fill="#26262a" stroke="' + INK + '" stroke-width="1"/>'; }
  out += '<circle cx="0" cy="0" r="' + (R - 16) + '" fill="none" stroke="#3a3a3e" stroke-width="3"/>' + '<path d="M' + f(-R * .7) + ' ' + f(-R * .72) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(R * .2) + ' ' + f(-R * .98) + '" stroke="#77777d" stroke-width="5" fill="none" opacity=".6"/>';
  // the rim: brake track (silver), inner wall, spoke holes
  out += '<circle cx="0" cy="0" r="' + (R - 24) + '" fill="none" stroke="' + INK + '" stroke-width="20"/><circle cx="0" cy="0" r="' + (R - 24) + '" fill="none" stroke="url(#ctmet)" stroke-width="16"/>';
  out += '<circle cx="0" cy="0" r="' + (R - 34) + '" fill="#eee5d0" fill-opacity=".0" stroke="' + INK + '" stroke-width="1.4"/>';
  // spokes: 32, two sets (left/right flange), each tangent to the hub (3-cross look)
  var sp2 = "";
  for (i = 0; i < 32; i++) { var a2 = sp + i / 32 * 6.283, side = i % 2 ? 1 : -1, hubA = a2 + side * .55, hr = i % 4 < 2 ? 26 : 20;
    var x1 = Math.cos(hubA) * hr, y1 = Math.sin(hubA) * hr, x2 = Math.cos(a2) * (R - 34), y2 = Math.sin(a2) * (R - 34);
    sp2 += seg(x1, y1, x2, y2, INK, 3.2) + seg(x1, y1, x2, y2, i % 4 < 2 ? "#e6eaec" : "#b8c0c5", 1.8) + '<circle cx="' + f(Math.cos(a2) * (R - 36)) + '" cy="' + f(Math.sin(a2) * (R - 36)) + '" r="2.6" fill="#d5dadd" stroke="' + INK + '" stroke-width=".8"/>'; }
  out += bl > 0 ? G('', sp2, 1 - bl * .75) + '<circle cx="0" cy="0" r="' + (R - 90) + '" fill="none" stroke="#c9cfd4" stroke-width="110" opacity="' + f(bl * .45) + '"/>' : sp2;
  // the hub: flanges, body, axle, quick release lever
  out += '<circle cx="0" cy="0" r="30" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 16; i++) { var a3 = sp + i / 16 * 6.283; out += '<circle cx="' + f(Math.cos(a3) * 25) + '" cy="' + f(Math.sin(a3) * 25) + '" r="2" fill="' + INK + '"/>'; }
  out += '<circle cx="0" cy="0" r="16" fill="#9aa3a9" stroke="' + INK + '" stroke-width="1.8"/><circle cx="0" cy="0" r="7" fill="#d5dadd" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<path d="M4 -4 L64 -46 Q72 -50 74 -42 L14 4 Z" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="1.8"/>' + shine(-8, -8, 5, 3, -30, .8);
  // the valve on the rim
  var va = sp + 2.2; out += G('translate(' + f(Math.cos(va) * (R - 34)) + ' ' + f(Math.sin(va) * (R - 34)) + ') rotate(' + f(va * 57.3 + 90) + ')', '<rect x="-4" y="-2" width="8" height="22" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.4"/><rect x="-5" y="16" width="10" height="8" rx="2" fill="#2a2a2e"/>');
  // motion: speed arcs when spinning
  if (bl > 0) for (i = 0; i < 3; i++) out += '<path d="M' + f(Math.cos(-2.4 + i * .1) * (R + 26 + i * 14)) + ' ' + f(Math.sin(-2.4 + i * .1) * (R + 26 + i * 14)) + ' A' + (R + 26 + i * 14) + ' ' + (R + 26 + i * 14) + ' 0 0 1 ' + f(Math.cos(-1.3) * (R + 26 + i * 14)) + ' ' + f(Math.sin(-1.3) * (R + 26 + i * 14)) + '" stroke="' + ORANGE + '" stroke-width="' + (4 - i) + '" fill="none" stroke-linecap="round" opacity="' + f(bl * (.9 - i * .25)) + '"/>';
  return place(x, y, s, out);
}
// a hand pushing (the kit's tapping hand, open), for the "first push" of the wheel
function push(tip, s) { return PERSON.handTap ? PERSON.handTap(tip, Math.PI, s, {}) : ""; }

// ════════ 6. THE SMARTWATCH ON THE WRIST (after a photo): the forearm in her blouse cuff, the silicone band with its holes
//  and buckle, the rounded-square case, the crown and side button, the screen: a beating heart, BPM, an ECG line. o.bpm ══
function watch(x, y, s, o) {
  o = o || {}; var t = now(), out = "", bpm = o.bpm || 72, beat = (t * bpm / 60) % 1, pulse = Math.exp(-beat * 9);
  var sk = PERSON.colors ? PERSON.colors.skin : "#e0a98a";
  // the forearm across the frame, the cuff
  out += solidD('M-320 -70 Q0 -96 320 -84 L320 84 Q0 104 -320 76 Z', sk, 2.4) + hatchBand([[-310, 66], [0, 86], [310, 74]], 18, .5);
  out += solidD('M-320 -82 L-240 -88 Q-230 0 -238 92 L-320 90 Z', "#e9e2f0", 2.2) + line([[-262, -80], [-258, 0], [-262, 86]], "#c3b8cf", 2);
  // the band: above and below the case, with holes and the buckle
  out += solidD('M-70 -96 L70 -96 L64 96 L-64 96 Z', "#2f3d4f", 2.2);
  for (var i = 0; i < 4; i++) out += '<ellipse cx="0" cy="' + f(66 + i * 0) + '" rx="0" ry="0"/>';
  // the case and screen
  out += shadow(10, 14, 108, 120, .3) + solidD(rr(-104, -120, 208, 240, 52), "url(#ctmetx)", 2.4) + '<path d="' + rr(-92, -108, 184, 216, 44) + '" fill="#0b0d12" stroke="' + INK + '" stroke-width="1.6"/>';
  out += solidD(rr(102, -46, 14, 40, 5), STEEL, 1.6) + solidD(rr(102, 14, 10, 34, 4), STEEL, 1.4);
  for (i = 0; i < 8; i++) out += seg(104, -42 + i * 4.6, 114, -42 + i * 4.6, STEELD, 1);
  out += '<path d="' + rr(-84, -100, 168, 200, 38) + '" fill="url(#ctscr)"/>';
  // screen content
  var hs = 1 + pulse * .25;
  out += G('translate(-40 -46) scale(' + f(hs) + ')', '<path d="M0 14 C-18 2 -20 -8 -14 -14 C-8 -20 -1 -16 0 -10 C1 -16 8 -20 14 -14 C20 -8 18 2 0 14 Z" fill="#ff4a5a"/>');
  out += txt(36, -34, String(Math.round(bpm)), 44, "#fff", 800, "middle", "'Noto Sans'") + txt(36, -10, "BPM", 15, "#ff8a95", 700, "middle", "'Noto Sans'");
  var ecg = [], w = 150, span = 2.2;
  for (i = 0; i <= 60; i++) { var u = i / 60, ph2 = ((u * span - t * bpm / 60) % 1 + 1) % 1, v = ph2 > .4 && ph2 < .44 ? -26 * Math.sin((ph2 - .4) / .04 * Math.PI) : ph2 > .44 && ph2 < .47 ? 12 : ph2 > .6 && ph2 < .7 ? -6 * Math.sin((ph2 - .6) / .1 * Math.PI) : 0; ecg.push([-75 + u * w, 50 + v]); }
  out += '<path d="M' + ecg.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(" L") + '" stroke="#57e39a" stroke-width="3" fill="none" stroke-linejoin="round"/>';
  out += '<path d="M-60 -96 Q-20 -104 40 -98" stroke="#fff" stroke-width="5" opacity=".18" fill="none"/>';
  return place(x, y, s, out);
}

// ════════ 7. THE ALARM CLOCK (twin bells, after the photo): brass case, two bells with the hammer between, feet, the face
//  with numerals, hands, the alarm hand; o.min (time after 12, minutes), o.alarm (min), o.ring 0..1 ══
function alarmClock(x, y, s, o) {
  o = o || {}; var t = now(), out = "", rg = o.ring || 0, shake = rg ? Math.sin(t * 60) * 4 * rg : 0, R = 120;
  out += shadow(0, R + 64, R, 14, .3);
  // feet and bells
  out += line([[-70, 96], [-96, 150]], INK, 12) + line([[-70, 96], [-96, 150]], GOLD, 7) + ell(-98, 152, 14, 7, GOLDD, 1.6) + line([[70, 96], [96, 150]], INK, 12) + line([[70, 96], [96, 150]], GOLD, 7) + ell(98, 152, 14, 7, GOLDD, 1.6);
  [[-1], [1]].forEach(function (q) { var sx = q[0], bx = sx * 82, by = -112; out += G('rotate(' + f(sx * 32 + shake) + ' ' + bx + ' ' + by + ')', solidD('M' + (bx - 46) + ' ' + (by + 22) + ' Q' + (bx - 46) + ' ' + (by - 34) + ' ' + bx + ' ' + (by - 36) + ' Q' + (bx + 46) + ' ' + (by - 34) + ' ' + (bx + 46) + ' ' + (by + 22) + ' Z', "url(#ctgold)", 2.2) + ell(bx, by - 38, 7, 5, GOLDD, 1.4) + shine(bx - 20, by - 14, 8, 16, -20, .55)); });
  out += line([[0, -128], [0, -170]], INK, 8) + G('rotate(' + f(shake * 6) + ' 0 -150)', '<rect x="-4" y="-172" width="8" height="22" fill="' + GOLDD + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="0" cy="-174" r="7" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.4"/>');
  // body
  out += G('translate(' + f(shake) + ' 0)', '<circle cx="0" cy="0" r="' + R + '" fill="url(#ctgold)" stroke="' + INK + '" stroke-width="2.6"/>' + volD(ellD(0, 0, R, R)) + '<circle cx="0" cy="0" r="' + (R - 14) + '" fill="url(#ctface)" stroke="' + INK + '" stroke-width="2"/>' +
    (function () { var c = "", nums = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"]; for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283, big = i % 5 === 0; c += seg(Math.sin(a) * (R - 22), -Math.cos(a) * (R - 22), Math.sin(a) * (R - (big ? 34 : 27)), -Math.cos(a) * (R - (big ? 34 : 27)), INK, big ? 2.6 : 1); }
      for (i = 0; i < 12; i++) { var a2 = i / 12 * 6.283; c += txt(Math.sin(a2) * (R - 50), -Math.cos(a2) * (R - 50) + 9, nums[i], 24, INK, 700, "middle", "'Noto Serif'"); } return c; })() +
    (o.alarm != null ? seg(0, 0, Math.sin(o.alarm / 720 * 6.283) * 50, -Math.cos(o.alarm / 720 * 6.283) * 50, ORANGE, 4) + '<circle cx="' + f(Math.sin(o.alarm / 720 * 6.283) * 50) + '" cy="' + f(-Math.cos(o.alarm / 720 * 6.283) * 50) + '" r="5" fill="' + ORANGE + '"/>' : "") +
    seg(0, 0, Math.sin((o.min || 0) / 720 * 6.283) * 52, -Math.cos((o.min || 0) / 720 * 6.283) * 52, INK, 7) + seg(0, 0, Math.sin(((o.min || 0) % 60) / 60 * 6.283) * 84, -Math.cos(((o.min || 0) % 60) / 60 * 6.283) * 84, INK, 4.5) +
    seg(0, 16, Math.sin(t * 6.283 / 60 * 6) * -88 * -1, -Math.cos(t * 6.283 / 60 * 6) * 88, "#c8373c", 1.8) + '<circle cx="0" cy="0" r="8" fill="' + GOLDD + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M' + f(-R * .7) + ' ' + f(-R * .5) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(-R * .1) + ' ' + f(-R * .86) + '" stroke="#fff" stroke-width="7" fill="none" opacity=".45"/>');
  if (rg) for (var i = 0; i < 3; i++) out += '<path d="M' + (-150 - i * 16) + ' ' + (-120 + i * 4) + ' q-12 24 0 48 M' + (150 + i * 16) + ' ' + (-120 + i * 4) + ' q12 24 0 48" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(rg * (1 - i * .25)) + '"/>';
  return place(x, y, s, out);
}

// ════════ 8. THE MODE DIAL (a real car-style gauge, shaded): from «طوارئ» (orange) to «راحة» (blue); o.k 0 (alert) .. 1 (rest) ══
function modeDial(x, y, s, o) {
  o = o || {}; var out = "", k = o.k || 0, R = 150, a0 = Math.PI * 1.15, a1 = -Math.PI * .15;
  out += shadow(0, 30, R, 30, .3) + solidD('M' + (-R - 16) + ' 30 A' + (R + 16) + ' ' + (R + 16) + ' 0 1 1 ' + (R + 16) + ' 30 Z', "#33363c", 2.4);
  out += '<path d="M' + (-R) + ' 22 A' + R + ' ' + R + ' 0 1 1 ' + R + ' 22 Z" fill="#f4efe2" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 0; i <= 40; i++) { var a = lerp(a0, a1, i / 40), c = i < 20 ? ORANGE : BLUE; out += seg(Math.cos(a) * (R - 10), -Math.sin(a) * (R - 10), Math.cos(a) * (R - (i % 5 ? 22 : 34)), -Math.sin(a) * (R - (i % 5 ? 22 : 34)), c, i % 5 ? 2 : 4); }
  out += txt(-70, 2, "طوارئ", 28, ORANGE, 800) + txt(70, 2, "راحة", 28, BLUE, 800);
  var an = lerp(a0, a1, k); out += '<path d="M' + f(Math.cos(an + 1.57) * 8) + ' ' + f(-Math.sin(an + 1.57) * 8) + ' L' + f(Math.cos(an) * (R - 30)) + ' ' + f(-Math.sin(an) * (R - 30)) + ' L' + f(Math.cos(an - 1.57) * 8) + ' ' + f(-Math.sin(an - 1.57) * 8) + ' Z" fill="#c8373c" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<circle cx="0" cy="0" r="16" fill="url(#ctmet)" stroke="' + INK + '" stroke-width="2"/><path d="M' + (-R * .8) + ' ' + (-R * .4) + ' A' + R + ' ' + R + ' 0 0 1 ' + (-R * .1) + ' ' + (-R * .9) + '" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>';
  return place(x, y, s, out);
}

// ════════ 9. THE CHAIR (a plain wooden dining chair, three-quarter) for «اقعدي على كرسي مش سرير» ══
function chair(x, y, s) {
  var out = shadow(0, 200, 110, 12, .3);
  out += solidP([[-70, 0], [70, 0], [70, 190], [56, 190], [56, 24], [-56, 24], [-56, 190], [-70, 190]], WOOD, 2);
  out += solidP([[-80, -210], [-60, -210], [-58, 0], [-74, 0]], WOODD, 2) + solidP([[60, -210], [80, -210], [74, 0], [58, 0]], WOODD, 2);
  [-180, -130, -80].forEach(function (yy) { out += solidP([[-62, yy], [62, yy], [62, yy + 22], [-62, yy + 22]], WOOD, 1.8); });
  out += solidP([[-90, -6], [90, -6], [100, 16], [-100, 16]], WOODL, 2) + solidP([[-100, 16], [100, 16], [100, 28], [-100, 28]], WOOD, 2);
  out += solidP([[-94, 28], [-80, 28], [-82, 200], [-94, 200]], WOODD, 1.8) + solidP([[80, 28], [94, 28], [94, 200], [82, 200]], WOODD, 1.8) + solidP([[-84, 120], [84, 120], [84, 132], [-84, 132]], WOOD, 1.4);
  for (var i = 0; i < 6; i++) out += line([[-84 + i * 30, -2], [-70 + i * 30, 10], [-60 + i * 30, 24]], WOODD, 1, ' opacity=".4"');
  return place(x, y, s, out);
}

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER },
  kitchen: kitchen, livingRoom: livingRoom, adrenal: adrenal, brain: brain, adenosine: adenosine, synapse: synapse, wheel: wheel,
  watch: watch, alarmClock: alarmClock, modeDial: modeDial, chair: chair, plate: plate, mug: mug, glass: glass, wallClock: wallClock,
  steam: steam, foam: foam, place: place, line: line, seg: seg, txt: txt, clipTo: clipTo, shine: shine, ease: ease, lerp: lerp };
})();
