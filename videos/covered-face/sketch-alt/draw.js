/* «البطانية على الوش» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side,
   real shapes from reference photos (refs/SOURCES.md): a person asleep with the duvet over the head (top and side photos
   of people under white duvets), a newborn asleep on its back and a cot (photos of newborns and a white slatted cot), the
   brain in midsagittal section (a dissection photo, traced), a kraft paper bag, a pharmacy pill bottle and blister,
   the heart and lungs. People: the shared person kit (videos/_templates/people/person.js), the baby is PERSON.baby.
   Each drawing works in its own units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var CF = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64", RED = "#b8402f";
var C = { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY, RED: RED };
var WALL = "#3a4864", WALLD = "#28324a", WOOD = "#8a5a36", WOODD = "#5e3b22", WOODL = "#b07c4f", FLOOR = "#6f4c33", FLOORD = "#523624",
    DUV = "#e9edf1", DUVD = "#b7c3cf", DUVL = "#fbfcfd", SHEET = "#dfe6ec", PIL = "#f1f3f5", PILD = "#c2ccd6",
    CO2C = "#3b3b3e", OXY = "#d0443a", NIT = "#5f86b5", SKIN = "#e0a98a", SKIND = "#c07f62", KRAFT = "#c69a62", KRAFTD = "#9c7340", KRAFTL = "#e0bf8a";
var DEFS = '<defs><pattern id="cfh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="cfhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="cfv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="cfs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".25"/></radialGradient>' +
  '<radialGradient id="cfin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="cfball" cx=".36" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".25" stop-color="#fff" stop-opacity=".15"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>' +
  '<linearGradient id="cfwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28324a"/><stop offset="1" stop-color="#46557a"/></linearGradient>' +
  '<radialGradient id="cfglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98f" stop-opacity=".75"/><stop offset=".35" stop-color="#ffc56b" stop-opacity=".35"/><stop offset="1" stop-color="#ffc56b" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfmoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#dfe8f7" stop-opacity=".5"/><stop offset="1" stop-color="#dfe8f7" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="cfsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a33"/><stop offset="1" stop-color="#2c4068"/></linearGradient>' +
  '<linearGradient id="cfwood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b07c4f"/><stop offset=".55" stop-color="#8a5a36"/><stop offset="1" stop-color="#5e3b22"/></linearGradient>' +
  '<linearGradient id="cfduv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".55" stop-color="#e3e9ef"/><stop offset="1" stop-color="#aebccb"/></linearGradient>' +
  '<linearGradient id="cfnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2438" stop-opacity=".0"/><stop offset="1" stop-color="#1c2438" stop-opacity=".28"/></linearGradient>' +
  '<radialGradient id="cfco2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5a5a5e" stop-opacity=".55"/><stop offset=".7" stop-color="#5a5a5e" stop-opacity=".25"/><stop offset="1" stop-color="#5a5a5e" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfhot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e2553c" stop-opacity=".45"/><stop offset="1" stop-color="#e2553c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfsens" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffb43a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="cfglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe2ea" stop-opacity=".55"/><stop offset=".18" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".35" stop-color="#dbeaf0" stop-opacity=".2"/><stop offset=".85" stop-color="#9fbfcc" stop-opacity=".25"/><stop offset="1" stop-color="#6f95a5" stop-opacity=".55"/></linearGradient>' +
  '<linearGradient id="cfkraft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0bf8a"/><stop offset=".45" stop-color="#c69a62"/><stop offset="1" stop-color="#94683a"/></linearGradient>' +
  '<linearGradient id="cfamber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e09a3e"/><stop offset=".25" stop-color="#f6c77e"/><stop offset=".5" stop-color="#c2701f"/><stop offset="1" stop-color="#7a4211"/></linearGradient>' +
  '<linearGradient id="cfmetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<filter id="cfsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="cfsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="cfsoft8"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="cfblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "cfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "cfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#cfh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'cfv') + ')" stroke="none"/>' + (id === 'cfin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#cfsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function box(x, y, w, h, fill, sw, rx) { var d = rx ? 'M' + f(x + rx) + ' ' + f(y) + ' H' + f(x + w - rx) + ' Q' + f(x + w) + ' ' + f(y) + ' ' + f(x + w) + ' ' + f(y + rx) + ' V' + f(y + h - rx) + ' Q' + f(x + w) + ' ' + f(y + h) + ' ' + f(x + w - rx) + ' ' + f(y + h) + ' H' + f(x + rx) + ' Q' + f(x) + ' ' + f(y + h) + ' ' + f(x) + ' ' + f(y + h - rx) + ' V' + f(y + rx) + ' Q' + f(x) + ' ' + f(y) + ' ' + f(x + rx) + ' ' + f(y) + ' Z' : 'M' + f(x) + ' ' + f(y) + ' h' + f(w) + ' v' + f(h) + ' h' + f(-w) + ' Z';
  return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#cfs)"/><path d="' + d + '" fill="#000" filter="url(#cfsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + text + '</text>'; }
function N(text, x, y, sz, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + sz + 'px \'Noto Serif\';fill:' + (col || INK) + ';direction:ltr">' + text + '</text>'; }
function arrowHead(x, y, a, sz, col) { var s = sz || 12, c = Math.cos(a), si = Math.sin(a); return '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x - c * s - si * s * .55) + ' ' + f(y - si * s + c * s * .55) + ' L' + f(x - c * s + si * s * .55) + ' ' + f(y - si * s - c * s * .55) + ' Z" fill="' + (col || INK) + '"/>'; }
function arrowPath(pts, col, w) { var n = pts.length, a = Math.atan2(pts[n - 1][1] - pts[n - 2][1], pts[n - 1][0] - pts[n - 2][0]); return line(pts.slice(0, n - 1).concat([[pts[n - 1][0] - Math.cos(a) * (w || 3) * 2, pts[n - 1][1] - Math.sin(a) * (w || 3) * 2]]), col, w || 3) + arrowHead(pts[n - 1][0], pts[n - 1][1], a, (w || 3) * 4.2, col); }

// ── molecules (CPK colours): CO2 = black carbon between two red oxygens in a line; O2 = two red; N2 = two blue ──
function ball(x, y, r, col) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(Math.max(.9, r * .13)) + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#cfball)"/>'; }
function mol(kind, x, y, r, a) {
  var c = Math.cos(a || 0), s = Math.sin(a || 0), d = r * 1.25;
  if (kind === "co2") return ball(x - c * d * 1.05, y - s * d * 1.05, r * .92, OXY) + ball(x + c * d * 1.05, y + s * d * 1.05, r * .92, OXY) + ball(x, y, r, CO2C);
  return ball(x - c * r * .62, y - s * r * .62, r * .92, kind === "n2" ? NIT : OXY) + ball(x + c * r * .62, y + s * r * .62, r * .92, kind === "n2" ? NIT : OXY);
}
// a scatter of molecules inside a region given by a test function: n of each kind in [x0,y0,x1,y1], drifting with time
function cloud(x0, y0, x1, y1, list, r, seed, inside) {
  var out = "", t = now(), k = 0;
  list.forEach(function (it) {
    for (var i = 0; i < it[1]; i++) { var q = (seed || 0) * 97 + (k++) * 7.3;
      var x = x0 + rnd(q) * (x1 - x0) + Math.sin(t * .9 + q) * 4, y = y0 + rnd(q + 1.7) * (y1 - y0) + Math.cos(t * .8 + q) * 4;
      if (inside && !inside(x, y)) continue;
      out += mol(it[0], x, y, r * (it[0] === "co2" ? 1 : .95), rnd(q + 3) * 6.28 + t * .3 * (rnd(q + 5) - .5)); }
  });
  return out;
}

// ── the night bedroom behind the bed (side view): wallpaper, the window with the moon, curtains, a picture, skirting, floorboards ──
function room(o) {
  o = o || {}; var W = o.w || 640, FL = o.floor || 640, t = now(), out = "";
  out += '<rect x="-20" y="-20" width="' + (W + 40) + '" height="' + (FL + 20) + '" fill="url(#cfwall)"/>';
  // wallpaper: faint damask stripes and small diamonds
  for (var x = 8; x < W; x += 46) { out += '<path d="M' + x + ' 0 V' + FL + '" stroke="#55648a" stroke-width="1" opacity=".35"/>';
    for (var y = 30; y < FL - 60; y += 58) out += '<path d="M' + (x + 23) + ' ' + (y - 7) + ' l5 7 l-5 7 l-5 -7 Z" fill="#55648a" opacity=".35"/>'; }
  if (o.window !== false) {   // the window: frame, four panes, night sky, the moon and stars, two curtains with folds
    var wx = o.wx || 420, wy = o.wy || 70, ww = 170, wh = 220;
    out += '<rect x="' + (wx - 8) + '" y="' + (wy - 8) + '" width="' + (ww + 16) + '" height="' + (wh + 16) + '" fill="#d8d0bd" stroke="' + INK + '" stroke-width="2"/>';
    out += '<rect x="' + wx + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" fill="url(#cfsky)" stroke="' + INK + '" stroke-width="2"/>';
    out += '<circle cx="' + (wx + 118) + '" cy="' + (wy + 62) + '" r="60" fill="url(#cfmoon)"/><circle cx="' + (wx + 118) + '" cy="' + (wy + 62) + '" r="22" fill="#eef2f8" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + (wx + 110) + '" cy="' + (wy + 56) + '" r="5" fill="#d3dbe6"/><circle cx="' + (wx + 126) + '" cy="' + (wy + 70) + '" r="3.5" fill="#d3dbe6"/><circle cx="' + (wx + 122) + '" cy="' + (wy + 52) + '" r="2.5" fill="#d3dbe6"/>';
    for (var i = 0; i < 14; i++) { var sx = wx + 8 + rnd(i + 40) * (ww - 16), sy = wy + 8 + rnd(i + 60) * (wh * .7), tw = .5 + .5 * Math.sin(t * 2 + i); out += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(.8 + rnd(i) * 1.1) + '" fill="#fff" opacity="' + f(.4 + .5 * tw) + '"/>'; }
    out += '<path d="M' + wx + ' ' + (wy + wh * .58) + ' Q' + (wx + 40) + ' ' + (wy + wh * .5) + ' ' + (wx + 80) + ' ' + (wy + wh * .56) + ' T' + (wx + ww) + ' ' + (wy + wh * .52) + ' V' + (wy + wh) + ' H' + wx + ' Z" fill="#141c30" opacity=".9"/>';   // rooftops
    for (i = 0; i < 6; i++) out += '<rect x="' + f(wx + 14 + i * 26) + '" y="' + f(wy + wh * .68 + (i % 2) * 14) + '" width="7" height="9" fill="#f3c66b" opacity="' + (i % 3 ? .5 : .9) + '"/>';
    out += '<path d="M' + (wx + ww / 2) + ' ' + wy + ' V' + (wy + wh) + ' M' + wx + ' ' + (wy + wh / 2) + ' H' + (wx + ww) + '" stroke="#d8d0bd" stroke-width="7"/><path d="M' + (wx + ww / 2) + ' ' + wy + ' V' + (wy + wh) + ' M' + wx + ' ' + (wy + wh / 2) + ' H' + (wx + ww) + '" stroke="' + INK + '" stroke-width="1" opacity=".5"/>';
    out += '<rect x="' + (wx - 14) + '" y="' + (wy + wh + 6) + '" width="' + (ww + 28) + '" height="10" fill="#e5dcc6" stroke="' + INK + '" stroke-width="2"/>';
    out += '<path d="M' + (wx - 30) + ' ' + (wy - 26) + ' H' + (wx + ww + 30) + '" stroke="' + WOODD + '" stroke-width="6" stroke-linecap="round"/>';
    [[-1, wx - 36, wx + 26], [1, wx + ww - 26, wx + ww + 36]].forEach(function (cu) {   // curtains, gathered with folds
      var a = cu[1], b = cu[2], sw = Math.sin(t * .7 + cu[0]) * 2, pts = [[a, wy - 24], [b, wy - 24], [b + cu[0] * -6 + sw, wy + 120], [b + cu[0] * 4 + sw, wy + wh + 40], [a, wy + wh + 40]];
      out += solid(pts, "#7b3f46", 2);
      for (var j = 1; j < 4; j++) { var fx = lerp(a, b, j / 4); out += line([[fx, wy - 20], [fx + cu[0] * -3 + sw * .5, wy + 120], [fx + sw * .3, wy + wh + 36]], "#4e242a", 2.2, ' opacity=".8"'); }
      out += line([[a + 6, wy - 18], [a + 8, wy + wh + 34]], "#a35a62", 3, ' opacity=".6"');
    });
  }
  if (o.picture !== false) {   // a framed picture over the bed
    var px = o.px || 150, py = o.py || 110;
    out += box(px, py, 120, 86, "#c9a46a", 2) + '<rect x="' + (px + 10) + '" y="' + (py + 10) + '" width="100" height="66" fill="#8fb0c7" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M' + (px + 10) + ' ' + (py + 60) + ' L' + (px + 40) + ' ' + (py + 34) + ' L' + (px + 62) + ' ' + (py + 52) + ' L' + (px + 80) + ' ' + (py + 40) + ' L' + (px + 110) + ' ' + (py + 62) + ' V' + (py + 76) + ' H' + (px + 10) + ' Z" fill="#5e7a4e" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + (px + 88) + '" cy="' + (py + 24) + '" r="7" fill="#f1d27a"/>';
  }
  // skirting board and floorboards
  out += '<rect x="-20" y="' + (FL - 22) + '" width="' + (W + 40) + '" height="22" fill="#d8d0bd" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="-20" y="' + FL + '" width="' + (W + 40) + '" height="400" fill="' + FLOOR + '"/>';
  for (var b2 = 0; b2 < 8; b2++) { var by = FL + 10 + b2 * b2 * 4 + b2 * 12; out += '<path d="M-20 ' + by + ' H' + (W + 20) + '" stroke="' + FLOORD + '" stroke-width="2"/>';
    for (var k = 0; k < 6; k++) { var bx = ((b2 * 137 + k * 160) % (W + 40)) - 20; out += '<path d="M' + bx + ' ' + by + ' v' + f(12 + b2 * 6) + '" stroke="' + FLOORD + '" stroke-width="1.6"/>'; } }
  out += '<rect x="-20" y="' + FL + '" width="' + (W + 40) + '" height="400" fill="url(#cfnight)"/><path d="M-20 ' + FL + ' H' + (W + 20) + '" stroke="' + INK + '" stroke-width="2"/>';
  return out;
}

// ── a bedside table with a lamp (shade, base, glow), a digital alarm clock, a phone and a glass of water ──
function nightstand(x, fl, o) {
  o = o || {}; var t = now(), out = "", top = fl - 170, time = o.time || "3:12";
  if (o.lamp !== false) out += '<ellipse cx="' + f(x) + '" cy="' + f(top - 70) + '" rx="170" ry="150" fill="url(#cfglow)"/>';
  out += '<ellipse cx="' + f(x) + '" cy="' + f(fl + 2) + '" rx="66" ry="8" fill="#000" opacity=".25" filter="url(#cfsoft)"/>';
  out += box(x - 58, top, 116, 14, "#b07c4f", 2, 3);   // top
  out += box(x - 52, top + 14, 104, 140, "#8a5a36", 2);   // carcass
  out += box(x - 46, top + 22, 92, 56, "#a06c42", 1.8, 3) + box(x - 46, top + 86, 92, 60, "#a06c42", 1.8, 3);   // drawers
  out += '<ellipse cx="' + f(x) + '" cy="' + f(top + 50) + '" rx="9" ry="4" fill="url(#cfmetal)" stroke="' + INK + '" stroke-width="1.3"/><ellipse cx="' + f(x) + '" cy="' + f(top + 116) + '" rx="9" ry="4" fill="url(#cfmetal)" stroke="' + INK + '" stroke-width="1.3"/>';
  for (var i = 0; i < 5; i++) out += line([[x - 44 + i * 4, top + 26 + i * 9], [x + 40 - i * 3, top + 30 + i * 9]], "#7a4c2c", 1, ' opacity=".5"');   // wood grain
  out += box(x - 50, top + 154, 10, 16, "#5e3b22", 1.8) + box(x + 40, top + 154, 10, 16, "#5e3b22", 1.8);
  if (o.lamp !== false) {   // the lamp: a ceramic base, the stem, a fabric drum shade lit from inside
    var lx = x - 18;
    out += solid([[lx - 18, top], [lx + 18, top], [lx + 22, top - 14], [lx + 16, top - 40], [lx + 6, top - 50], [lx - 6, top - 50], [lx - 16, top - 40], [lx - 22, top - 14]], "#5f7f97", 2);
    out += '<rect x="' + f(lx - 2.5) + '" y="' + f(top - 80) + '" width="5" height="32" fill="url(#cfmetal)" stroke="' + INK + '" stroke-width="1.2"/>';
    out += solid([[lx - 26, top - 128], [lx + 26, top - 128], [lx + 38, top - 78], [lx - 38, top - 78]], "#f3dca8", 2);
    out += '<path d="M' + f(lx - 38) + ' ' + f(top - 78) + ' Q' + f(lx) + ' ' + f(top - 70) + ' ' + f(lx + 38) + ' ' + f(top - 78) + '" stroke="#e8b85c" stroke-width="5" fill="none" opacity=".7"/>';
    for (i = 0; i < 6; i++) out += line([[lx - 22 + i * 9, top - 126], [lx - 33 + i * 13.2, top - 80]], "#d9bb7e", 1, ' opacity=".6"');
  }
  // the alarm clock: black case, red digits glowing
  var cx = x + 26, cy = top - 22;
  out += box(cx - 24, cy - 14, 48, 30, "#25262b", 2, 6) + '<rect x="' + f(cx - 19) + '" y="' + f(cy - 9) + '" width="38" height="18" rx="2" fill="#140c0c"/>' +
    '<text x="' + f(cx) + '" y="' + f(cy + 6) + '" text-anchor="middle" style="font:700 15px \'Noto Sans Mono\', monospace;fill:#ff4a3a;direction:ltr">' + time + '</text>' +
    '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="30" ry="18" fill="#ff4a3a" opacity="' + f(.12 + .04 * Math.sin(t * 3)) + '" filter="url(#cfsoft)"/>';
  // a glass of water: rim ellipse, water line, highlight
  var gx = x + 2, gy = top;
  out += '<path d="M' + f(gx - 10) + ' ' + f(gy - 38) + ' L' + f(gx - 8) + ' ' + f(gy) + ' H' + f(gx + 8) + ' L' + f(gx + 10) + ' ' + f(gy - 38) + '" fill="url(#cfglass)" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + f(gx - 9.2) + ' ' + f(gy - 22) + ' L' + f(gx - 8) + ' ' + f(gy - 1) + ' H' + f(gx + 8) + ' L' + f(gx + 9.2) + ' ' + f(gy - 22) + ' Z" fill="#9ec7d8" opacity=".55"/><ellipse cx="' + f(gx) + '" cy="' + f(gy - 38) + '" rx="10" ry="2.6" fill="none" stroke="' + INK + '" stroke-width="1.4"/><path d="M' + f(gx - 6) + ' ' + f(gy - 34) + ' L' + f(gx - 5) + ' ' + f(gy - 6) + '" stroke="#fff" stroke-width="2" opacity=".8"/>';
  return out;
}

// ── the bed from the side: tufted upholstered headboard on posts, a wooden footboard, side rail, legs, a sprung mattress
//    with piped edges and quilting dimples, a fitted sheet ──
function bedBack(x0, x1, top, fl, o) {
  o = o || {}; var out = "";
  out += '<ellipse cx="' + f((x0 + x1) / 2) + '" cy="' + f(fl + 4) + '" rx="' + f((x1 - x0) / 2 + 10) + '" ry="12" fill="#000" opacity=".28" filter="url(#cfsoft)"/>';
  // headboard: two posts and a padded panel with buttons and diamond tufting
  var hx = x0 - 34, ht = top - 190;
  out += box(hx, ht - 10, 16, fl - ht + 10, "url(#cfwood)", 2, 4);
  out += solid([[hx + 14, ht + 6], [x0 + 6, ht], [x0 + 8, top + 40], [hx + 14, top + 40]], "#9a6a7a", 2);
  for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) { var bx = hx + 22 + c * 14 + (r % 2) * 7, by = ht + 22 + r * 46;
    out += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="2.6" fill="#6e4352" stroke="' + INK + '" stroke-width="1"/>' + line([[bx, by], [bx + 7, by + 23]], "#6e4352", 1.2) + line([[bx, by], [bx - 7, by + 23]], "#6e4352", 1.2); }
  // footboard
  out += box(x1 - 4, top - 30, 18, fl - top + 30, "url(#cfwood)", 2, 4) + box(x1 - 10, top - 40, 30, 12, "#b07c4f", 2, 4);
  // side rail and legs
  out += box(x0, top + 70, x1 - x0, 26, "url(#cfwood)", 2, 3);
  for (var i = 0; i < 9; i++) out += line([[x0 + 10 + i * (x1 - x0 - 20) / 9, top + 76 + (i % 3) * 4], [x0 + 60 + i * (x1 - x0 - 20) / 9, top + 78 + (i % 3) * 4]], "#6e4528", 1, ' opacity=".55"');
  out += box(x0 + 20, top + 96, 16, fl - top - 96, "#5e3b22", 2, 2) + box(x1 - 36, top + 96, 16, fl - top - 96, "#5e3b22", 2, 2);
  // mattress: white quilted side with piping top and bottom and a row of ventilation eyelets
  out += box(x0 + 4, top, x1 - x0 - 8, 70, "#eef1f4", 2, 10);
  out += '<path d="M' + f(x0 + 10) + ' ' + f(top + 6) + ' H' + f(x1 - 10) + ' M' + f(x0 + 10) + ' ' + f(top + 64) + ' H' + f(x1 - 10) + '" stroke="#b9c6d2" stroke-width="3"/>';
  for (i = 0; i < 18; i++) { var mx = x0 + 22 + i * (x1 - x0 - 44) / 17; out += '<path d="M' + f(mx) + ' ' + f(top + 14) + ' v42" stroke="#c9d3dc" stroke-width="1.2" stroke-dasharray="3 3"/>' + (i % 3 === 1 ? '<circle cx="' + f(mx) + '" cy="' + f(top + 35) + '" r="2.4" fill="#cfd8e0" stroke="#9aa9b6" stroke-width="1"/>' : ""); }
  return out;
}
// the pillow seen from the side, traced from the photos: a soft slab with rounded ends, squashed where the head lies,
// the case's seam, its open end and creases
function pillow(x, y, w, h, dent) {
  dent = dent == null ? .5 : dent;
  var pts = [[x - w / 2, y + h * .1], [x - w * .42, y - h * .42], [x - w * .15, y - h * .5 + dent * h * .1], [x + w * .1, y - h * .5 + dent * h * .32], [x + w * .38, y - h * .44], [x + w / 2, y - h * .05], [x + w * .44, y + h * .45], [x, y + h * .5], [x - w * .44, y + h * .46]];
  return solid(pts, PIL, 2) + line([[x - w * .45, y - h * .02], [x - w * .2, y + h * .02], [x + w * .2, y - h * .02], [x + w * .46, y + h * .02]], PILD, 1.4, ' stroke-dasharray="4 3"') +
    line([[x - w * .3, y - h * .3], [x - w * .18, y - h * .12]], PILD, 1.5) + line([[x + w * .26, y - h * .32], [x + w * .2, y - h * .1]], PILD, 1.5) + line([[x + w * .36, y + h * .26], [x + w * .1, y + h * .34]], PILD, 1.5) +
    hatchBand([[x - w * .3, y + h * .4], [x + w * .1, y + h * .44], [x + w * .42, y + h * .32]], 10, .7);
}
// the man asleep on his back (person kit, side view, rot -90), pyjamas, head toward the headboard (the viewer's left)
function sleeper(hx, hy, s, o) {
  o = o || {}; var t = now(), br = (Math.sin(t * 1.5) + 1) / 2;
  return PERSON.side(Object.assign({ x: hx, y: hy, s: s, dir: 1, rot: -90, breath: br, outfit: { base: "home", colors: { shirt: "#9db6cf", shirtD: "#7894b0", pants: "#8ea6bd", pantsD: "#6f879f" } },
    legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: 0, mouth: "neutral" } }, o));
}
// the duvet over a man lying on his back (hip at hx, hy; s = the kit's scale). cover 1 = over the head (the face's shape
// shows through: forehead, nose, chin), 0 = folded down under the chin. lift 0..1 = a hand pushes it up off the face.
// The near side hangs over the mattress edge to `hem` with a wavy hem; quilting channels follow the body; folds shaded.
function duvetPts(hx, hy, s, cover, lift, br) {
  var U = function (x, y) { return [hx + x * s, hy + y * s]; }, b = (br || 0) * 2.5;
  var top = cover > .5
    ? [[-226, 8], [-214, -8], [-204, -22], [-194, -34], [-182, -42], [-172, -45], [-165, -56], [-158, -48], [-150, -46], [-141, -44], [-131, -30], [-118, -32], [-98, -46 - b], [-66, -52 - b], [-30, -46 - b], [10, -40], [50, -38], [100, -36], [150, -30], [196, -26], [212, -44], [228, -46], [242, -30], [254, -6]]
    : [[-138, -22], [-128, -36], [-104, -46 - b], [-66, -50 - b], [-30, -44 - b], [10, -40], [50, -38], [100, -36], [150, -30], [196, -26], [212, -44], [228, -46], [242, -30], [254, -6]];
  if (lift) top = top.map(function (p) { var k = clamp(1 - Math.abs(p[0] + 100) / 60); return [p[0] + lift * 14 * k, p[1] - lift * 44 * k]; });
  return top.map(function (p) { return U(p[0], p[1]); });
}
function duvet(hx, hy, s, hem, o) {
  o = o || {}; var t = now(), br = (Math.sin(t * 1.5) + 1) / 2, cover = o.cover == null ? 1 : o.cover;
  var top = duvetPts(hx, hy, s, cover, o.lift || 0, br), n = top.length, out = "";
  var x0 = top[0][0], xe = top[n - 1][0];
  // the near side drapes down from the top edge to a wavy hem below the mattress top
  var hemPts = []; for (var i = 0; i <= 14; i++) { var xx = lerp(xe + 10, x0 - 6, i / 14); hemPts.push([xx, hem + Math.sin(i * 1.7 + t * .6) * 5 + (i % 2) * 4]); }
  var poly = top.concat([[xe + 12, hem - 30]], hemPts, [[x0 - 8, hem - 26]]);
  out += '<path d="' + CR(poly, true, .9) + '" fill="url(#cfduv)"/>';
  out += '<path d="' + CR(poly, true, .9) + '" fill="#000" filter="url(#cfsol)" opacity=".7"/>';
  // the cover's print: a faint check of thin lines
  out += clipD(CR(poly, true, .9), (function () { var g = ""; for (var k = -10; k < 40; k++) g += '<path d="M' + f(x0 + k * 22) + ' ' + f(top[0][1] - 120) + ' l60 300" stroke="#c7d3de" stroke-width="1" opacity=".5"/>'; return g; })());
  // quilting channels: stitched lines from the top edge down to the hem, bending with the body
  for (i = 1; i < 12; i++) { var u = i / 12, ti = Math.min(n - 1, Math.floor(u * (n - 1))), tp = top[ti], tq = top[Math.min(n - 1, ti + 1)], fr = u * (n - 1) - ti, px = lerp(tp[0], tq[0], fr), py = lerp(tp[1], tq[1], fr);
    var hx2 = lerp(xe + 10, x0 - 6, 1 - u);
    out += '<path d="M' + f(px) + ' ' + f(py + 6) + ' Q' + f(px + (hx2 - px) * .3 + 6) + ' ' + f(lerp(py, hem, .5)) + ' ' + f(hx2) + ' ' + f(hem - 6) + '" stroke="#a9b8c6" stroke-width="1.3" stroke-dasharray="5 4" fill="none"/>'; }
  // soft light on the top of each fold and shade in the hollows, as on the white duvets in the photos
  out += clipD(CR(poly, true, .9), (function () { var g = "", yy = lerp(top[0][1], hem, .5);
    for (var k = 0; k < 7; k++) { var xx = lerp(x0, xe, (k + .5) / 7); g += '<ellipse cx="' + f(xx) + '" cy="' + f(yy - 10) + '" rx="' + f((xe - x0) / 16) + '" ry="40" fill="#fff" opacity=".35" filter="url(#cfsoft8)"/>' + '<ellipse cx="' + f(xx + (xe - x0) / 14) + '" cy="' + f(yy + 20) + '" rx="10" ry="46" fill="#8496a8" opacity=".28" filter="url(#cfsoft8)"/>'; }
    return g; })());
  // folds where the duvet bends over the mattress edge and at the feet
  out += line([[x0 + 40, hem - 40], [x0 + 70, hem - 12]], "#9fb0c0", 2.2) + line([[xe - 60, hem - 46], [xe - 40, hem - 8]], "#9fb0c0", 2.2) + line([[(x0 + xe) / 2, hem - 30], [(x0 + xe) / 2 + 26, hem - 4]], "#9fb0c0", 2);
  out += hatchBand(hemPts.slice(1, 13).map(function (p) { return [p[0], p[1] - 10]; }), 16, .55);
  // the top edge where it rounds over the body, with a bright crest
  out += '<path d="' + CR(top, false) + '" stroke="#fff" stroke-width="4" opacity=".8" fill="none" transform="translate(2 5)"/>';
  out += '<path d="' + CR(poly, true, .9) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  if (cover > .5) {   // the face pressing up through the cloth: shade either side of the nose, a crease from the chin
    var nose = top[6], fh = top[3];
    out += '<path d="M' + f(nose[0] - 16) + ' ' + f(nose[1] + 10) + ' Q' + f(nose[0]) + ' ' + f(nose[1] + 4) + ' ' + f(nose[0] + 16) + ' ' + f(nose[1] + 12) + '" stroke="#9fb0c0" stroke-width="2" fill="none"/>' +
      line([[top[9][0], top[9][1] + 6], [top[9][0] + 10, top[9][1] + 40], [top[9][0] + 4, top[9][1] + 80]], "#9fb0c0", 2) + line([[fh[0] - 6, fh[1] + 8], [fh[0] - 20, fh[1] + 50]], "#9fb0c0", 1.8);
  }
  return { svg: out, top: top };
}

// ── the face in profile, lying on its back, close up (built on the classical profile proportions and checked against the
//    photos of men asleep: closed lids with the lash line, stubble, ear, short hair). Local units: head 200 tall when upright;
//    drawn facing right, then turned so the face points up (crown to the left, neck to the right). (cx, cy) = the ear.
//    o: {S, mouth "closed" | "open" | "gasp", eyes 0 (shut) | 1 (open), breath 0..1, red 0..1 (flushed), sweat 0..1} ──
function faceUp(cx, cy, S, o) {
  o = o || {}; var t = now(), out = "", red = o.red || 0;
  var P = function (x, y) { return [x, y]; };
  var mo = o.mouth || "closed";
  var face = [[0, -100], [30, -92], [47, -72], [58, -48], [66, -26], [62, -12], [68, 2], [78, 18], [89, 29], [86, 33], [75, 35], [65, 37], [70, 48], mo === "closed" ? [65, 55] : [63, 56], mo === "closed" ? [68, 61] : [69, 66], [60, 73], [66, 87], [58, 99], [44, 104], [24, 106], [16, 122], [12, 175], [-48, 175], [-44, 118], [-52, 92], [-70, 64], [-84, 28], [-88, -18], [-76, -62], [-48, -90], [-22, -100]];
  var skin = red > .3 ? "#e79c86" : SKIN;
  var g = "";
  g += '<path d="' + CR(face, true) + '" fill="' + skin + '"/>';
  g += '<path d="' + CR(face, true) + '" fill="url(#cfv)"/>';
  if (red) g += '<path d="' + CR(face, true) + '" fill="#e0533e" opacity="' + f(red * .28) + '"/>';
  // hair: short, dark, swept, fuller on top, a fade at the back and the sideburn
  var hair = [[-2, -103], [26, -96], [46, -78], [50, -66], [36, -70], [14, -72], [-8, -64], [-18, -40], [-24, -14], [-34, 2], [-40, 26], [-54, 70], [-72, 52], [-86, 18], [-92, -22], [-80, -66], [-50, -96]];
  g += '<path d="' + CR(hair, true) + '" fill="#2f2620"/><path d="' + CR(hair, true) + '" fill="url(#cfs)"/>';
  for (var i = 0; i < 26; i++) { var a = -2.6 + i * .085, r = 70 + (i % 3) * 6; g += line([[Math.cos(a) * r * .9 - 20, Math.sin(a) * r * .95 - 18], [Math.cos(a + .12) * (r + 16) * .9 - 20, Math.sin(a + .12) * (r + 16) * .95 - 18]], "#5a4a3e", 1.4, ' opacity=".7"'); }
  g += line([[-6, -40], [-14, -8], [-20, 14]], "#4d3f34", 3, ' opacity=".6"');   // sideburn edge
  // stubble on the jaw, chin and upper lip: fine dots
  var st = ""; for (i = 0; i < 260; i++) { var u = rnd(i * 3.1), v = rnd(i * 5.7), x = lerp(-12, 66, u), y = lerp(36, 104, v);
    var inJaw = (y > 40 + (x < 30 ? (30 - x) * 1.2 : 0)) && (x < 58 + (y > 70 ? 6 : -4)) && y < 100 - Math.max(0, -x) * .2; var inLip = x > 52 && x < 70 && y > 36 && y < 46;
    if (inJaw || inLip) st += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r=".9" fill="#4a3a30" opacity=".45"/>'; }
  g += st;
  // ear: rim, antihelix, bowl, lobe
  g += '<path d="M-6 -18 C6 -30 22 -22 22 -4 C22 10 14 18 12 30 C10 40 0 44 -6 36 C-10 22 -12 0 -6 -18 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<path d="M-2 -12 C8 -20 16 -12 16 -2 C16 8 8 14 8 24" stroke="' + SKIND + '" stroke-width="1.6" fill="none"/><path d="M2 -4 C8 -6 10 2 6 10 C4 14 2 14 2 18" stroke="' + SKIND + '" stroke-width="1.4" fill="none"/><ellipse cx="4" cy="6" rx="4" ry="6" fill="' + SKIND + '" opacity=".55"/>';
  // jaw line, cheekbone shade, the nasolabial fold, chin fold
  g += line([[0, 46], [20, 80], [44, 98]], SKIND, 2, ' opacity=".7"') + '<ellipse cx="40" cy="18" rx="16" ry="10" fill="#c97d62" opacity=".25" filter="url(#cfsoft)"/>' + line([[58, 30], [56, 42], [60, 52]], SKIND, 1.6) + line([[56, 72], [60, 76]], SKIND, 1.4);
  // brow and the closed (or open) eye
  g += '<path d="M36 -32 Q50 -36 62 -28" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>';
  if (o.eyes) g += '<path d="M40 -12 Q50 -18 58 -10 Q50 -4 40 -12 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/><circle cx="53" cy="-11" r="4" fill="#4a3426"/><circle cx="54" cy="-12" r="1.2" fill="#fff"/>';
  else { g += '<path d="M38 -12 Q48 -6 58 -10" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M40 -16 Q49 -20 58 -14" stroke="' + SKIND + '" stroke-width="1.4" fill="none"/>';
    for (i = 0; i < 7; i++) g += line([[40 + i * 2.8, -11 + Math.sin(i / 6 * Math.PI) * 3], [41 + i * 3, -6 + Math.sin(i / 6 * Math.PI) * 3]], INK, 1); }
  // the nose's wing and nostril
  g += '<path d="M66 24 C62 30 64 34 72 33" stroke="' + SKIND + '" stroke-width="2" fill="none"/><ellipse cx="74" cy="32" rx="5" ry="2.2" fill="#7a4232" transform="rotate(10 74 32)"/>';
  // lips
  if (mo === "closed") g += '<path d="M65 37 Q70 42 70 48 Q66 52 64 55 Q69 58 68 62 Q64 66 60 70" stroke="#a8584b" stroke-width="5" fill="none" opacity=".55"/><path d="M58 55 L66 55" stroke="#6b3328" stroke-width="1.6"/>';
  else g += '<path d="M64 52 Q' + (mo === "gasp" ? 74 : 70) + ' 58 68 66 Q60 62 60 56 Z" fill="#5a2620" stroke="' + INK + '" stroke-width="1.4"/>';
  // pyjama collar on the neck
  g += '<path d="M2 150 Q-20 158 -48 152 L-48 178 L14 178 Z" fill="#9db6cf" stroke="' + INK + '" stroke-width="2"/><path d="M2 150 L12 176" stroke="#7894b0" stroke-width="2"/>';
  if (o.sweat) for (i = 0; i < 4; i++) g += '<path d="M' + (26 + i * 12) + ' ' + (-60 + i * 9) + ' q-3 6 0 9 q3 -3 0 -9 Z" fill="#cfe6f2" stroke="' + INK + '" stroke-width="1" opacity="' + f(o.sweat) + '"/>';
  g += '<path d="' + CR(face, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += hatchBand([[-50, 120], [-60, 70], [-80, 20]], 14, .5);
  out = G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + (o.rot == null ? -90 : o.rot) + ') scale(' + f(S) + ')', g);
  return out;
}
// where a point of faceUp's local profile lands in the panel (to aim arrows at the nose and mouth)
function faceAt(cx, cy, S, x, y) { return [cx + y * S, cy - x * S]; }

// ── under the duvet, cut open: the face on the pillow, the duvet's section (cover, the fluffy fill, cover) arching over it,
//    the pocket of trapped air between. k 0..1: how stale the air is (CO2 molecules and a grey haze build up, O2 thins,
//    the air warms). o: {loop: draw the breath going out and coming back, heat} ──
function underCut(cx, cy, S, k, o) {
  o = o || {}; var t = now(), out = "", br = (Math.sin(t * 1.6) + 1) / 2;
  var nose = faceAt(cx, cy, S, 89, 29), mouth = faceAt(cx, cy, S, 70, 56), chin = faceAt(cx, cy, S, 60, 96), brow = faceAt(cx, cy, S, 66, -26), crown = faceAt(cx, cy, S, 0, -100);
  // the bed: mattress and sheet below, the pillow under the head
  out += '<rect x="-40" y="-200" width="760" height="1200" fill="url(#cfwall)"/>';
  out += '<rect x="-40" y="' + f(cy + 120 * S) + '" width="760" height="500" fill="' + SHEET + '"/>' + '<rect x="-40" y="' + f(cy + 120 * S) + '" width="760" height="500" fill="url(#cfs)"/>' + '<path d="M-40 ' + f(cy + 120 * S) + ' H720" stroke="' + INK + '" stroke-width="2"/>';
  out += pillow(crown[0] + 70 * S, cy + 104 * S, 260 * S, 70 * S, .9);
  out += faceUp(cx, cy, S, o.face || {});
  // the duvet's inner surface: on the brow, lifted over the nose and mouth, down onto the chest
  var inner = [[crown[0] - 60 * S, cy + 8 * S], [crown[0] - 10 * S, brow[1] - 40 * S], [brow[0], brow[1] - 14 * S], [nose[0] - 10 * S, nose[1] - 18 * S - br * 3], [mouth[0] + 10 * S, nose[1] - 15 * S - br * 3], [chin[0] + 40 * S, chin[1] - 30 * S], [chin[0] + 120 * S, chin[1] - 36 * S], [760, chin[1] - 30 * S]];
  var th = 46 * S, outer = inner.map(function (p, i) { return [p[0] + (i === 0 ? -10 : 0), p[1] - th - (i > 2 && i < 5 ? 8 : 0)]; });
  // the trapped air pocket: the space between the face and the inner surface
  var faceLine = [[crown[0] - 60 * S, cy + 8 * S], [crown[0], cy - 2 * S], brow, nose, mouth, chin, [chin[0] + 60 * S, chin[1] + 10 * S], [760, chin[1] + 10 * S]];
  var pocket = inner.concat(faceLine.slice().reverse());
  var inP = function (x, y) { var a = 0, b = 0; inner.forEach(function (p, i) { if (i && x >= inner[i - 1][0] && x <= p[0]) a = lerp(inner[i - 1][1], p[1], (x - inner[i - 1][0]) / (p[0] - inner[i - 1][0])); }); faceLine.forEach(function (p, i) { if (i && x >= faceLine[i - 1][0] && x <= p[0]) b = lerp(faceLine[i - 1][1], p[1], (x - faceLine[i - 1][0]) / (p[0] - faceLine[i - 1][0])); }); return y > a + 12 && y < b - 14; };
  out += '<path d="' + CR(pocket, true, .6) + '" fill="#cfe3ee" opacity="' + f(.35 * (1 - k)) + '"/>';
  out += '<path d="' + CR(pocket, true, .6) + '" fill="#6b6b70" opacity="' + f(.32 * k) + '"/>';
  if (o.heat) out += '<path d="' + CR(pocket, true, .6) + '" fill="#e2553c" opacity="' + f(.22 * k) + '"/>';
  var bx0 = crown[0] - 40 * S, bx1 = Math.min(700, chin[0] + 200 * S);
  out += cloud(bx0, inner[3][1], bx1, chin[1] + 10 * S, [["co2", Math.round(3 + 26 * k)], ["o2", Math.round(18 - 12 * k)]], 7.5 * S / 1.3, 3, inP);
  // the duvet section: cover fabric top and bottom, the fill in between (curly fibres), hatched cut face
  var sec = inner.concat(outer.slice().reverse());
  out += '<path d="' + CR(sec, true, .6) + '" fill="#f4f6f8"/>';
  out += clipD(CR(sec, true, .6), (function () { var g = ""; for (var i = 0; i < 240; i++) { var x = lerp(inner[0][0], 700, rnd(i * 1.3)), y0 = 0, y1 = 0;
      inner.forEach(function (p, j) { if (j && x >= inner[j - 1][0] && x <= p[0]) { var q = (x - inner[j - 1][0]) / (p[0] - inner[j - 1][0]); y0 = lerp(inner[j - 1][1], p[1], q); y1 = lerp(outer[j - 1][1], outer[j][1], q); } });
      var y = lerp(y1, y0, rnd(i * 2.9)), r = 4 + rnd(i) * 6; g += '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(r) + ' ' + f(-r) + ' ' + f(r * 2) + ' 0 t' + f(r * 2) + ' 0" stroke="#b9c6d2" stroke-width="1.1" fill="none"/>'; } return g; })());
  out += '<path d="' + CR(inner, false, .6) + '" stroke="#9fb0c0" stroke-width="6" fill="none"/>' + '<path d="' + CR(outer, false, .6) + '" stroke="#e1e7ed" stroke-width="7" fill="none"/>';
  out += '<path d="' + CR(sec, true, .6) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  out += clipD(CR(sec, true, .6), '<rect x="-40" y="-200" width="800" height="1200" fill="url(#cfhf)" opacity=".5"/>');
  // the outside of the duvet above the cut, receding: its top surface with quilting
  out += '<path d="' + CR(outer, false, .6) + '" stroke="#fff" stroke-width="3" fill="none" opacity=".6" transform="translate(0 4)"/>';
  // the breath: out of the nose and mouth, along the inside of the duvet, back into the nose
  if (o.loop) { var ph = (t * .5) % 1;
    out += arrowPath([[nose[0] + 2, nose[1] - 8], [nose[0] + 30 * S, nose[1] - 30 * S], [nose[0] + 90 * S, nose[1] - 22 * S], [nose[0] + 120 * S, nose[1] + 4 * S]], ORANGE, 4) +
      arrowPath([[nose[0] - 120 * S, nose[1] + 2 * S], [nose[0] - 90 * S, nose[1] - 24 * S], [nose[0] - 34 * S, nose[1] - 28 * S], [nose[0] - 6, nose[1] - 10]], BLUE, 4); }
  return { svg: out, nose: nose, mouth: mouth, pocket: [bx0, inner[3][1], bx1, chin[1]] };
}

// ── a glass jar with a cork, seen from the side: rim, shoulders, thick glass with reflections, and what is inside ──
function jar(x, y, w, h, inner) {
  var out = "", r = 18, body = [[x - w / 2 + r, y - h / 2], [x + w / 2 - r, y - h / 2], [x + w / 2, y - h / 2 + r * 1.6], [x + w / 2, y + h / 2 - r], [x + w / 2 - r, y + h / 2], [x - w / 2 + r, y + h / 2], [x - w / 2, y + h / 2 - r], [x - w / 2, y - h / 2 + r * 1.6]];
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y + h / 2 + 6) + '" rx="' + f(w / 2 + 10) + '" ry="9" fill="#000" opacity=".22" filter="url(#cfsoft)"/>';
  out += '<path d="' + CR(body, true, .5) + '" fill="#eef6f9" opacity=".55"/>';
  out += clipD(CR(body, true, .5), inner || "");
  out += '<path d="' + CR(body, true, .5) + '" fill="url(#cfglass)"/>';
  out += '<path d="' + CR(body, true, .5) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  out += line([[x - w / 2 + 12, y - h / 2 + 34], [x - w / 2 + 12, y + h / 2 - 24]], "#fff", 5, ' opacity=".75"') + line([[x - w / 2 + 24, y - h / 2 + 40], [x - w / 2 + 24, y - h / 2 + 90]], "#fff", 2.5, ' opacity=".6"');
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y + h / 2 - 3) + '" rx="' + f(w / 2 - 6) + '" ry="6" fill="none" stroke="#9fbfcc" stroke-width="2"/>';
  // the neck and the cork
  out += box(x - w / 2 + 16, y - h / 2 - 14, w - 32, 16, "#d7e6ec", 2, 4);
  out += solid([[x - w / 2 + 22, y - h / 2 - 14], [x + w / 2 - 22, y - h / 2 - 14], [x + w / 2 - 26, y - h / 2 - 44], [x - w / 2 + 26, y - h / 2 - 44]], "#c79a63", 2);
  for (var i = 0; i < 14; i++) out += '<circle cx="' + f(x - w / 2 + 30 + rnd(i) * (w - 60)) + '" cy="' + f(y - h / 2 - 20 - rnd(i + 9) * 20) + '" r="1.3" fill="#8f6739"/>';
  return out;
}

// ── a kraft paper bag held to the mouth: the gusseted body, side folds, the zigzag cut top rolled open, creases ──
function paperBag(x, y, s, puff) {
  puff = puff || 0; var out = "", w = 120 * s * (1 + .06 * puff), h = 150 * s;
  var body = [[x - w * .42, y - h / 2], [x + w * .42, y - h / 2], [x + w * .5, y + h * .1], [x + w * .5, y + h / 2], [x - w * .5, y + h / 2], [x - w * .5, y + h * .1]];
  out += solid(body, KRAFT, 2.2);
  out += line([[x - w * .3, y - h / 2 + 4], [x - w * .34, y + h / 2 - 4]], KRAFTD, 1.8) + line([[x + w * .3, y - h / 2 + 4], [x + w * .34, y + h / 2 - 4]], KRAFTD, 1.8);   // side gusset folds
  out += '<path d="M' + f(x - w * .3) + ' ' + f(y - h * .1) + ' L' + f(x - w * .5) + ' ' + f(y + h * .1) + ' M' + f(x + w * .3) + ' ' + f(y - h * .1) + ' L' + f(x + w * .5) + ' ' + f(y + h * .1) + '" stroke="' + KRAFTD + '" stroke-width="1.6"/>';
  out += '<path d="M' + f(x - w * .5) + ' ' + f(y + h * .32) + ' H' + f(x + w * .5) + '" stroke="' + KRAFTD + '" stroke-width="1.6"/>';   // the base fold
  for (var i = 0; i < 9; i++) out += line([[x - w * .4 + rnd(i) * w * .8, y - h * .3 + rnd(i + 4) * h * .5], [x - w * .4 + rnd(i) * w * .8 + 10, y - h * .3 + rnd(i + 4) * h * .5 + 14]], "#a77d4a", 1, ' opacity=".6"');   // crinkles
  var zz = "M" + f(x - w * .42) + " " + f(y - h / 2); for (i = 0; i <= 16; i++) zz += " L" + f(x - w * .42 + i * w * .84 / 16) + " " + f(y - h / 2 - (i % 2 ? 6 : 0));
  out += '<path d="' + zz + '" stroke="' + INK + '" stroke-width="2" fill="' + KRAFTL + '"/>';
  out += hatchBand([[x + w * .36, y - h * .4], [x + w * .4, y + h * .4]], 18, .7);
  return out;
}

// ── the brain in midsagittal section, traced from a dissection photo (refs: Human_brain_midsagittal_cut_description.JPG):
//    the cerebrum's outline from the trace, gyri and sulci, the corpus callosum's arch, the thalamus, the cerebellum with
//    its «tree of life», and the brainstem redrawn hanging down and back as it does in the skull (pons, medulla, cord).
//    sense 0..1 lights the CO2 sensor on the front of the medulla. Facing right. Units: 300 × 260. ──
var BRAIN = [[149, 5], [136, 7], [125, 6], [112, 8], [100, 10], [88, 11], [78, 17], [66, 21], [55, 26], [42, 33], [30, 42], [18, 52], [11, 63], [5, 74], [2, 86], [3, 98], [8, 110], [16, 120], [26, 130], [40, 138], [58, 140], [80, 136], [100, 140], [118, 146], [140, 150], [160, 152], [186, 160], [212, 170], [236, 178], [258, 176], [274, 166], [286, 152], [294, 136], [298, 118], [296, 100], [290, 84], [280, 70], [270, 56], [258, 44], [244, 34], [228, 24], [210, 15], [190, 9], [170, 6]];
function brain(x, y, s, o) {
  o = o || {}; var t = now(), sense = o.sense || 0, out = "", g = "";
  // cerebellum (back, under the occipital lobe), with the white branching «arbor vitae»
  var cb = [[24, 132], [46, 134], [74, 140], [96, 150], [108, 168], [104, 192], [86, 208], [60, 212], [36, 204], [18, 186], [14, 160]];
  g += solid(cb, "#e2b7a0", 2.2);
  for (var i = 0; i < 9; i++) { var a = 3.6 + i * .2; g += line([[78, 172], [78 + Math.cos(a) * 30, 172 + Math.sin(a) * 30], [78 + Math.cos(a) * 52, 172 + Math.sin(a) * 50]], "#f6e9dc", 4.5);
    g += line([[78 + Math.cos(a) * 30, 172 + Math.sin(a) * 30], [78 + Math.cos(a + .14) * 44, 172 + Math.sin(a + .14) * 44]], "#f6e9dc", 2.4); }
  for (i = 0; i < 7; i++) g += line([[22 + i * 2, 146 + i * 9], [100 - i * 3, 150 + i * 8]], "#b98a74", 1.2, ' opacity=".7"');
  // brainstem: midbrain → pons (the bulge) → medulla → spinal cord, going down and back
  var bs = [[150, 140], [168, 150], [176, 170], [172, 194], [162, 210], [152, 226], [146, 246], [144, 272], [122, 272], [122, 246], [124, 226], [124, 206], [120, 186], [126, 160]];
  g += solid(bs, "#ecd2bf", 2.2);
  g += line([[126, 160], [150, 166], [174, 166]], "#c9a690", 1.6) + line([[122, 210], [148, 212], [168, 204]], "#c9a690", 1.6);
  for (i = 0; i < 6; i++) g += line([[140 + i * 5, 168], [138 + i * 5, 202]], "#d9bba6", 1.2);   // pons fibres
  // the cerebrum over it all
  g += solid(BRAIN, "#efc5ae", 2.4);
  // gyri: seeded wiggles inside the outline, more on the top
  var gy = "", cxB = 150, cyB = 95;
  [.86, .72, .58].forEach(function (k, L) { var pts = BRAIN.map(function (p, j) { var w = 1 + .06 * Math.sin(j * 1.9 + L * 2); return [cxB + (p[0] - cxB) * k * w, cyB + (p[1] - cyB) * k * w]; });
    for (var j = 0; j < pts.length; j += 3) { var a = pts[j], b = pts[(j + 2) % pts.length], o = BRAIN[(j + 1) % BRAIN.length];
      gy += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' Q' + f(o[0] * .3 + a[0] * .7) + ' ' + f(o[1] * .3 + a[1] * .7) + ' ' + f(b[0]) + ' ' + f(b[1]) + '" stroke="#a9705a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
      gy += line([a, [lerp(a[0], o[0], .7), lerp(a[1], o[1], .7)]], "#a9705a", 2); } });
  for (i = 0; i < 0; i++) { var u = rnd(i * 2.3), v = rnd(i * 4.1), px = 20 + u * 260, py = 18 + v * 120, ang = rnd(i * 7) * 3.14, L = 14 + rnd(i * 9) * 22;
    gy += '<path d="M' + f(px) + ' ' + f(py) + ' q' + f(Math.cos(ang) * L * .5 + 6) + ' ' + f(Math.sin(ang) * L * .5 - 6) + ' ' + f(Math.cos(ang) * L) + ' ' + f(Math.sin(ang) * L) + ' t' + f(Math.cos(ang + .6) * L * .7) + ' ' + f(Math.sin(ang + .6) * L * .7) + '" stroke="#a9705a" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; }
  g += clipTo(BRAIN, gy + '<path d="' + CR(BRAIN, true) + '" fill="url(#cfv)"/>');
  // corpus callosum (white arch), the ventricle under it, the thalamus
  g += '<path d="M96 98 C110 72 170 62 222 74 C246 80 254 96 240 108 C230 116 214 104 196 98 C160 88 126 92 110 104 C102 110 92 108 96 98 Z" fill="#f8efe6" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M118 104 C140 94 176 94 200 104 C190 110 150 110 118 104 Z" fill="#7a4a3c" opacity=".7"/>';
  g += solid([[136, 110], [170, 108], [184, 122], [170, 138], [144, 138], [132, 124]], "#e9bfa4", 1.6);
  out += G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') translate(-150 -150)', g);
  // the sensor: chemoreceptors on the front surface of the medulla (local ≈ 170, 220)
  if (sense) { var sx = x + 22 * s, sy = y + 62 * s, pul = 1 + .15 * Math.sin(t * 5);
    out += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(36 * s * pul * sense) + '" fill="url(#cfsens)"/>' + '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(7 * s) + '" fill="#ffd34a" stroke="' + INK + '" stroke-width="1.6"/>'; }
  return out;
}
// the head in profile with the brain shown inside (skin made see-through): facing right, (x, y) = the brain's centre
function headBrain(x, y, s, o) {
  o = o || {}; var out = "";
  var H = [[-40, -200], [60, -196], [140, -150], [170, -70], [172, -20], [184, 10], [200, 60], [196, 70], [182, 74], [186, 104], [176, 122], [182, 146], [172, 168], [130, 182], [100, 196], [90, 260], [-60, 260], [-70, 170], [-130, 120], [-170, 30], [-176, -60], [-140, -150]];
  var Hs = H.map(function (p) { return [x + p[0] * s, y + p[1] * s]; });
  out += solid(Hs, "#f0c8b0", 2.4);
  out += '<path d="' + CR(Hs, true) + '" fill="#fff" opacity=".35"/>';
  out += brain(x - 8 * s, y - 52 * s, s * 1.12, o);
  // the eye, nose and ear marks so the head reads
  out += '<path d="M' + f(x + 128 * s) + ' ' + f(y - 18 * s) + ' q12 -8 24 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + '<path d="M' + f(x - 20 * s) + ' ' + f(y + 10 * s) + ' c' + f(26 * s) + ' ' + f(-24 * s) + ' ' + f(44 * s) + ' ' + f(10 * s) + ' ' + f(16 * s) + ' ' + f(50 * s) + '" stroke="' + SKIND + '" stroke-width="2.4" fill="none"/>';
  return out;
}

// ── the cot from above (traced from the photo of a white slatted cot): the rail frame with rounded corners, the slats seen
//    end-on, the mattress with a fitted sheet and its corner pockets. Returns the inner rectangle for the baby. ──
function cotTop(x, y, w, h, o) {
  o = o || {}; var out = "";
  out += '<rect x="' + f(x - w / 2 - 8) + '" y="' + f(y - h / 2 - 8) + '" width="' + f(w + 16) + '" height="' + f(h + 16) + '" rx="14" fill="#000" opacity=".25" filter="url(#cfsoft8)"/>';
  out += box(x - w / 2, y - h / 2, w, h, "#f4f1ea", 2.4, 14);
  var iw = w - 40, ih = h - 40;
  out += box(x - iw / 2, y - ih / 2, iw, ih, o.sheet || "#f3f6f8", 2, 8);
  out += '<path d="M' + f(x - iw / 2 + 8) + ' ' + f(y - ih / 2 + 30) + ' Q' + f(x - iw / 2 + 12) + ' ' + f(y - ih / 2 + 12) + ' ' + f(x - iw / 2 + 30) + ' ' + f(y - ih / 2 + 8) + ' M' + f(x + iw / 2 - 8) + ' ' + f(y + ih / 2 - 30) + ' Q' + f(x + iw / 2 - 12) + ' ' + f(y + ih / 2 - 12) + ' ' + f(x + iw / 2 - 30) + ' ' + f(y + ih / 2 - 8) + '" stroke="#c4ced6" stroke-width="1.6" fill="none"/>';
  for (var i = 0; i < 8; i++) out += line([[x - iw / 2 + 20 + rnd(i) * (iw - 40), y - ih / 2 + 20 + rnd(i + 3) * (ih - 40)], [x - iw / 2 + 50 + rnd(i) * (iw - 40), y - ih / 2 + 30 + rnd(i + 3) * (ih - 40)]], "#d5dde3", 1.4);
  // slats along the long sides, rails on top
  for (i = 0; i < 14; i++) { var sy = y - h / 2 + 22 + i * (h - 44) / 13; out += '<rect x="' + f(x - w / 2 + 4) + '" y="' + f(sy - 4) + '" width="12" height="8" rx="2" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.2"/><rect x="' + f(x + w / 2 - 16) + '" y="' + f(sy - 4) + '" width="12" height="8" rx="2" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.2"/>'; }
  out += '<rect x="' + f(x - w / 2 + 4) + '" y="' + f(y - h / 2 + 4) + '" width="' + f(w - 8) + '" height="14" rx="6" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + f(x - w / 2 + 4) + '" y="' + f(y + h / 2 - 18) + '" width="' + f(w - 8) + '" height="14" rx="6" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.6"/>';
  return { svg: out, inner: [x - iw / 2, y - ih / 2, x + iw / 2, y + ih / 2] };
}
// a soft cellular baby blanket (waffle weave, a satin edge) laid from y0 down; over: true drapes it over the face, so the
// head's round shape and the nose show through, a small hand pressing weakly from under it
function babyBlanket(x, y0, y1, w, o) {
  o = o || {}; var t = now(), out = "", col = o.col || "#f2c9c4", colD = o.colD || "#d79d97";
  var pts = [[x - w / 2, y0 + 10], [x - w * .2, y0 + (o.over ? -6 : 4)], [x, y0 + (o.over ? -14 : 2)], [x + w * .2, y0 + (o.over ? -6 : 4)], [x + w / 2, y0 + 10], [x + w / 2 + 6, y1], [x - w / 2 - 6, y1]];
  out += '<path d="' + CR(pts, true, .8) + '" fill="' + col + '"/>';
  out += clipD(CR(pts, true, .8), (function () { var g = ""; for (var gx = x - w; gx < x + w; gx += 12) g += '<path d="M' + gx + ' ' + (y0 - 40) + ' V' + (y1 + 20) + '" stroke="' + colD + '" stroke-width="1.2" opacity=".55"/>'; for (var gy = y0 - 40; gy < y1 + 20; gy += 12) g += '<path d="M' + (x - w) + ' ' + gy + ' H' + (x + w) + '" stroke="' + colD + '" stroke-width="1.2" opacity=".55"/>'; return g; })());
  out += '<path d="' + CR(pts, true, .8) + '" fill="url(#cfs)"/><path d="' + CR(pts, true, .8) + '" fill="#000" filter="url(#cfsol)" opacity=".6"/>';
  out += '<path d="' + CR(pts.slice(0, 5), false, .8) + '" stroke="#f8e3df" stroke-width="10" fill="none" opacity=".9"/>';   // satin edge
  out += '<path d="' + CR(pts, true, .8) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 4; i++) out += line([[x - w * .35 + i * w * .22, y0 + 40], [x - w * .3 + i * w * .22, y1 - 20]], colD, 2, ' opacity=".6"');   // drape folds
  return out;
}

// ── sleeping pills: an amber pharmacy bottle with a white child-proof cap and label, a foil blister with two pills pushed out ──
function pills(x, y, s) {
  var out = "", P = function (u, v) { return [x + u * s, y + v * s]; };
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y + 70 * s) + '" rx="' + f(90 * s) + '" ry="' + f(10 * s) + '" fill="#000" opacity=".2" filter="url(#cfsoft)"/>';
  // blister
  out += box(x - 10 * s, y + 20 * s, 96 * s, 50 * s, "url(#cfmetal)", 2, 6 * s);
  for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) { var bx = x + (4 + i * 22) * s, by = y + (32 + j * 24) * s; out += '<ellipse cx="' + f(bx + 8 * s) + '" cy="' + f(by) + '" rx="' + f(9 * s) + '" ry="' + f(7 * s) + '" fill="' + (i === 3 && j ? "#9aa3a9" : "#e9eef2") + '" stroke="' + INK + '" stroke-width="1.4"/>' + (i === 3 && j ? '' : '<ellipse cx="' + f(bx + 6 * s) + '" cy="' + f(by - 2 * s) + '" rx="' + f(3 * s) + '" ry="' + f(2 * s) + '" fill="#fff"/>'); }
  out += '<ellipse cx="' + f(x + 100 * s) + '" cy="' + f(y + 64 * s) + '" rx="' + f(9 * s) + '" ry="' + f(6 * s) + '" fill="#f4f1ea" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + f(x + 92 * s) + ' ' + f(y + 64 * s) + ' h' + f(16 * s) + '" stroke="#bbb" stroke-width="1.2"/>';
  // bottle
  out += solid([P(-80, -60), P(-20, -60), P(-16, -50), P(-16, 62), P(-22, 68), P(-78, 68), P(-84, 62), P(-84, -50)], "#c2701f", 2.2);
  out += '<path d="' + CR([P(-80, -60), P(-20, -60), P(-16, -50), P(-16, 62), P(-22, 68), P(-78, 68), P(-84, 62), P(-84, -50)], true) + '" fill="url(#cfamber)" opacity=".8"/>';
  out += box(x - 86 * s, y - 86 * s, 72 * s, 28 * s, "#f4f1ea", 2.2, 4 * s);
  for (i = 0; i < 12; i++) out += '<path d="M' + f(x + (-82 + i * 5.8) * s) + ' ' + f(y - 84 * s) + ' v' + f(24 * s) + '" stroke="#c9c4b8" stroke-width="1.2"/>';
  out += box(x - 80 * s, y - 34 * s, 60 * s, 58 * s, "#fbf8f1", 1.8, 2 * s) + '<path d="M' + f(x - 74 * s) + ' ' + f(y - 22 * s) + ' h' + f(48 * s) + ' M' + f(x - 74 * s) + ' ' + f(y - 10 * s) + ' h' + f(36 * s) + ' M' + f(x - 74 * s) + ' ' + f(y + 2 * s) + ' h' + f(44 * s) + '" stroke="#9a9488" stroke-width="2"/>' + '<rect x="' + f(x - 74 * s) + '" y="' + f(y + 10 * s) + '" width="' + f(20 * s) + '" height="' + f(8 * s) + '" fill="' + RED + '"/>';
  out += line([P(-74, -52), P(-74, 58)], "#fff", 4 * s, ' opacity=".55"');
  return out;
}
// ── the heart between the two lungs, from the front (anatomy plates): lobes, the trachea's rings, the bronchi, the heart's
//    vessels; beat 0..1 squeezes the heart ──
function heartLungs(x, y, s) {
  var t = now(), b = 1 + .05 * Math.max(0, Math.sin(t * 7)), out = "", P = function (u, v) { return [x + u * s, y + v * s]; };
  var L = [P(-12, -70), P(-40, -62), P(-70, -20), P(-84, 40), P(-86, 92), P(-60, 104), P(-30, 96), P(-20, 70), P(-24, 30), P(-14, -20)];
  var R = L.map(function (p) { return [2 * x - p[0], p[1]]; });
  out += solid(L, "#e59b94", 2.2) + solid(R, "#e59b94", 2.2);
  out += line([P(-30, -10), P(-70, 50)], "#b9625c", 1.8) + line([P(30, -10), P(76, 30)], "#b9625c", 1.8) + line([P(30, 20), P(70, 80)], "#b9625c", 1.8);   // fissures
  for (var i = 0; i < 30; i++) out += '<circle cx="' + f(x + (rnd(i) > .5 ? 1 : -1) * (30 + rnd(i * 3) * 46) * s) + '" cy="' + f(y + (-30 + rnd(i * 5) * 120) * s) + '" r="' + f(2 * s) + '" fill="#c9746d" opacity=".5"/>';
  // trachea with rings, bronchi
  out += box(x - 8 * s, y - 120 * s, 16 * s, 60 * s, "#f1d9c8", 1.8, 4 * s);
  for (i = 0; i < 7; i++) out += '<path d="M' + f(x - 8 * s) + ' ' + f(y + (-114 + i * 8) * s) + ' h' + f(16 * s) + '" stroke="#c9a690" stroke-width="1.6"/>';
  out += line([P(0, -60), P(-26, -34), P(-40, -14)], "#f1d9c8", 9 * s) + line([P(0, -60), P(26, -34), P(40, -14)], "#f1d9c8", 9 * s);
  // the heart
  var H = [P(-10, -20), P(16, -26), P(36, -6), P(40, 26), P(24, 62), P(0, 84), P(-22, 60), P(-34, 22), P(-30, -6)].map(function (p) { return [x + (p[0] - x) * b, y + 20 * s + (p[1] - y - 20 * s) * b]; });
  out += solid(H, "#b8402f", 2.4);
  out += line([P(-6, -14), P(10, 30), P(0, 74)], "#8a2a1e", 2.2) + line([P(14, -24), P(18, -50), P(30, -56)], "#c95c4a", 7 * s) + line([P(-8, -18), P(-12, -46)], "#5f86b5", 7 * s);
  return out;
}
// ── a clinical thermometer: glass tube, scale, the red column (level 0..1), bulb ──
function thermo(x, y, h, level, s) {
  s = s || 1; var out = "", w = 22 * s;
  out += box(x - w / 2, y - h, w, h, "#f4f8fa", 2, w / 2);
  out += '<rect x="' + f(x - 4 * s) + '" y="' + f(y - (h - 14) * level - 6) + '" width="' + f(8 * s) + '" height="' + f((h - 14) * level + 6) + '" fill="' + RED + '"/>';
  for (var i = 0; i < 10; i++) out += '<path d="M' + f(x + 5 * s) + ' ' + f(y - 14 - i * (h - 24) / 9) + ' h' + f(i % 2 ? 4 : 7) + '" stroke="' + INK + '" stroke-width="1.2"/>';
  out += '<circle cx="' + f(x) + '" cy="' + f(y + 8 * s) + '" r="' + f(16 * s) + '" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x) + '" cy="' + f(y + 8 * s) + '" r="' + f(16 * s) + '" fill="url(#cfball)"/>';
  out += line([[x - 6 * s, y - h + 14], [x - 6 * s, y - 20]], "#fff", 3, ' opacity=".8"');
  return out;
}
// ── a gauge bar with a label: value 0..1, colour ──
function gauge(x, y, w, v, col, lab) {
  return '<g data-flat="1"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="22" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(x + 3) + '" y="' + f(y + 3) + '" width="' + f((w - 6) * clamp(v)) + '" height="16" rx="4" fill="' + col + '"/>' + T(lab, x + w + 8, y + 18, 20, col, 800, "start") + '</g>';
}

// ── scenes ──
// the whole bedroom at night, the man asleep; cover 1 = duvet over the head, 0 = down at the neck; lift = his hand pushes it off
function bedroomScene(o) {
  o = o || {}; var FL = 650, top = 480, s = 1.12, hx = 430, hy = top - 29 * s - 6, out = "", cov = o.cover == null ? 1 : o.cover, t = now();
  out += room({ floor: FL, wx: 400, wy: 50, px: 250, py: 150 });
  out += nightstand(78, FL, { time: o.time });
  out += bedBack(200, 760, top, FL);
  out += pillow(232, top - 22, 150, 52, .6);
  if (o.slippers !== false) out += slippers(150, FL + 40);
  var D = duvet(hx, hy, s, top + 58, { cover: cov, lift: o.lift || 0 });
  if (cov < .5 || o.lift) out += sleeper(hx, hy, s, o.pose || {}).svg;
  out += D.svg;
  if (o.arm) out += o.arm(hx, hy, s);
  out += '<path d="M-20 -20 H660 V820 H-20 Z" fill="url(#cfnight)" opacity=".6"/>';
  return { svg: out, top: D.top, hx: hx, hy: hy, s: s };
}
function slippers(x, y) {
  var out = "";
  [[0, 0], [46, 10]].forEach(function (q, i) { var X = x + q[0], Y = y + q[1];
    out += '<ellipse cx="' + f(X + 30) + '" cy="' + f(Y + 6) + '" rx="40" ry="8" fill="#000" opacity=".3" filter="url(#cfsoft)"/>';
    out += solid([[X - 8, Y], [X + 60, Y - 4], [X + 72, Y + 2], [X + 60, Y + 8], [X - 6, Y + 8]], "#4f6a7f", 2);
    out += solid([[X + 26, Y - 2], [X + 34, Y - 18], [X + 60, Y - 16], [X + 68, Y]], "#7192aa", 2) + line([[X + 36, Y - 14], [X + 58, Y - 12]], "#a6bfd1", 2); });
  return out;
}
// the magnifier inset: a round window into what is under the duvet, with its ring and handle
function magnifier(cx, cy, r, inner) {
  var id = "cfm" + (++CID);
  return '<circle cx="' + f(cx + 8) + '" cy="' + f(cy + 10) + '" r="' + f(r + 6) + '" fill="#000" opacity=".35" filter="url(#cfsoft8)"/>' +
    '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + PAPER + '"/><g clip-path="url(#' + id + ')">' + inner + '</g>' +
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="#2b2f38" stroke-width="12"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="url(#cfmetal)" stroke-width="7"/>' +
    '<path d="M' + f(cx - r * .55) + ' ' + f(cy - r * .7) + ' A' + f(r * .9) + ' ' + f(r * .9) + ' 0 0 1 ' + f(cx + r * .3) + ' ' + f(cy - r * .86) + '" stroke="#fff" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/>';
}
// the face held up in profile breathing into a kraft paper bag (the bag puffs in and out)
function bagScene(cx, cy, S) {
  var t = now(), b = (Math.sin(t * 2.2) + 1) / 2, out = "";
  out += faceUp(cx, cy, S, { rot: 0, mouth: "closed" });
  out += '<path d="M' + f(cx - 30 * S) + ' ' + f(cy + 170 * S) + ' C' + f(cx - 40 * S) + ' ' + f(cy + 230 * S) + ' ' + f(cx + 40 * S) + ' ' + f(cy + 260 * S) + ' ' + f(cx + 90 * S) + ' ' + f(cy + 250 * S) + '" fill="none"/>';
  var bx = cx + 160 * S, by = cy + 36 * S;
  out += G('translate(' + f(bx) + ' ' + f(by) + ') rotate(-90)', paperBag(0, 0, 1.45 * S / 1.3, b));
  return out;
}
// the baby asleep in the cot, from above: blanket "over" (over the face) | "chest" (tucked under the arms) | "heavy" (wrapped up, a hat)
function cotScene(cx, cy, s, o) {
  o = o || {}; var t = now(), out = "", br = (Math.sin(t * 2.6) + 1) / 2;
  var cot = cotTop(cx, cy, 380 * s, 600 * s, {});
  out += cot.svg;
  var foot = cot.inner[3] - 6 * s, by = o.feet ? foot - 92 * s * 1.45 : cy + 10 * s;
  var B = PERSON.baby({ x: cx, y: by, s: 1.45 * s, breath: br, arms: o.arms || "up", hat: o.blanket === "heavy", face: { eyes: 0, mouth: o.mouth } });
  if (o.blanket === "over") {
    out += B.svg + babyBlanket(cx, B.joints.head[1] + 32 * s, cot.inner[3] - 10, 300 * s, { over: true });
    if (o.arms === "reach") { var hx = B.joints.head[0] + 30 * s, hy = B.joints.head[1] + 50 * s;   // a small fist pushing weakly at the blanket's edge
      out += '<path d="M' + f(hx + 4 * s) + ' ' + f(hy + 18 * s) + ' q' + f(6 * s) + ' ' + f(-10 * s) + ' 0 ' + f(-18 * s) + '" stroke="#b8cad6" stroke-width="' + f(16 * s) + '" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="' + f(hx) + '" cy="' + f(hy - 6 * s) + '" rx="' + f(11 * s) + '" ry="' + f(9 * s) + '" fill="#f1c6ad" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<path d="M' + f(hx - 6 * s) + ' ' + f(hy - 12 * s) + ' v' + f(6 * s) + ' M' + f(hx - 1 * s) + ' ' + f(hy - 14 * s) + ' v' + f(7 * s) + ' M' + f(hx + 4 * s) + ' ' + f(hy - 13 * s) + ' v' + f(6 * s) + '" stroke="#d79a80" stroke-width="1.4"/>' +
        '<path d="M' + f(hx - 22 * s) + ' ' + f(hy - 14 * s) + ' q' + f(-6 * s) + ' ' + f(-6 * s) + ' ' + f(-12 * s) + ' 0 M' + f(hx + 20 * s) + ' ' + f(hy - 16 * s) + ' q' + f(6 * s) + ' ' + f(-6 * s) + ' ' + f(12 * s) + ' 0" stroke="' + ORANGE + '" stroke-width="2.4" fill="none"/>'; }
    // the head's bump and the nose pushing the blanket
    out += '<ellipse cx="' + f(B.joints.head[0]) + '" cy="' + f(B.joints.head[1] + 34 * s) + '" rx="' + f(40 * s) + '" ry="' + f(22 * s) + '" fill="#fff" opacity=".22" filter="url(#cfsoft)"/>' + '<path d="M' + f(B.joints.head[0] - 30 * s) + ' ' + f(B.joints.head[1] + 44 * s) + ' Q' + f(B.joints.head[0]) + ' ' + f(B.joints.head[1] + 24 * s) + ' ' + f(B.joints.head[0] + 30 * s) + ' ' + f(B.joints.head[1] + 44 * s) + '" stroke="#d79d97" stroke-width="2.4" fill="none"/><ellipse cx="' + f(B.joints.head[0]) + '" cy="' + f(B.joints.head[1] + 24 * s) + '" rx="' + f(7 * s) + '" ry="' + f(5 * s) + '" fill="#fbe0dc" stroke="#d79d97" stroke-width="1.6"/>';
  } else if (o.blanket === "heavy") {
    out += B.svg + babyBlanket(cx, B.joints.chest[1] - 40 * s, cot.inner[3] - 10, 320 * s, { col: "#c7a0c9", colD: "#9f78a2" }) + babyBlanket(cx, B.joints.chest[1] - 10 * s, cot.inner[3] - 10, 330 * s, { col: "#e7c27a", colD: "#c49d55" }) + babyBlanket(cx, B.joints.chest[1] + 20 * s, cot.inner[3] - 10, 340 * s, { col: "#9cc0d6", colD: "#76a0ba" });
    out += '<ellipse cx="' + f(cx) + '" cy="' + f(B.joints.head[1]) + '" rx="' + f(70 * s) + '" ry="' + f(70 * s) + '" fill="url(#cfhot)"/>';
  } else if (o.blanket === "chest") {
    out += B.svg + babyBlanket(cx, B.joints.chest[1] + 12 * s, cot.inner[3] - 10, 300 * s, {});
  } else out += B.svg;
  return { svg: out, baby: B, cot: cot };
}

return { C: C, DEFS: DEFS, f: f, CR: CR, line: line, solid: solid, shape: shape, box: box, G: G, T: T, N: N, mol: mol, cloud: cloud, ball: ball,
  room: room, nightstand: nightstand, bedBack: bedBack, pillow: pillow, sleeper: sleeper, duvet: duvet, duvetPts: duvetPts, faceUp: faceUp, faceAt: faceAt,
  underCut: underCut, jar: jar, paperBag: paperBag, brain: brain, headBrain: headBrain, cotTop: cotTop, babyBlanket: babyBlanket, pills: pills,
  heartLungs: heartLungs, thermo: thermo, gauge: gauge, bedroomScene: bedroomScene, magnifier: magnifier, bagScene: bagScene, cotScene: cotScene, slippers: slippers,
  clipTo: clipTo, clipD: clipD, hatchBand: hatchBand, arrowPath: arrowPath, arrowHead: arrowHead, rnd: rnd, now: now, lerp: lerp, clamp: clamp };
})();
