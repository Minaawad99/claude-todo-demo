/* «المسام» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes
   from reference pictures (refs/SOURCES.md): the skin block with its layers (stratum corneum, living epidermis with rete
   ridges, dermis with collagen and elastin, vessels, sweat gland, fat lobules) from the anatomy diagrams; the
   pilosebaceous unit (funnel-shaped opening, canal, vellus hair, lobed oil gland with its duct, bulb and papilla,
   arrector pili) from the follicle cross-sections; the open comedo (oil plug with dead-cell flakes, dark oxidised top)
   from the acne cross-section; the skin surface (furrow diamonds, pore pits) from the macro nose photos.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var PO = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", HORN = "#f3dcc4", HORND = "#d9b89a",
    EPI = "#e9a99a", EPID = "#cf8676", DERM = "#f6d9cf", DERMD = "#e8bcae", COL = "#c98a9b", COLD = "#a86476", ELA = "#7fb3b0",
    FAT = "#f2d77a", FATD = "#d9b54c", FATL = "#fbeaa6", OIL = "#f0c443", OILD = "#c99a1f", OILL = "#fbe28c",
    GLD = "#f3d27a", GLDD = "#cfa443", GLDL = "#fbe9b0", HAIR = "#3a2a20", ART = "#c8463c", VEIN = "#4f7fb3", MUSC = "#c7685a",
    FLAKE = "#f4efe6", FLAKED = "#cfc4b2", ICE = "#cfe6f2", ICED = "#8fb9d1", ICEL = "#f4fbff";
var DEFS = '<defs><pattern id="poh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="pov" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pos" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="poin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="poice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7fcff" stop-opacity=".95"/><stop offset=".45" stop-color="#cfe6f2" stop-opacity=".85"/><stop offset="1" stop-color="#86b2cc" stop-opacity=".9"/></linearGradient>' +
  '<linearGradient id="poiceS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8cde0" stop-opacity=".9"/><stop offset="1" stop-color="#6f9fbd" stop-opacity=".95"/></linearGradient>' +
  '<linearGradient id="potop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8dcc8"/><stop offset="1" stop-color="#e9b597"/></linearGradient>' +
  '<linearGradient id="poside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2016" stop-opacity=".08"/><stop offset="1" stop-color="#2a2016" stop-opacity=".32"/></linearGradient>' +
  '<linearGradient id="pometal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f989f"/><stop offset=".3" stop-color="#eef0f1"/><stop offset=".55" stop-color="#b9c0c5"/><stop offset="1" stop-color="#6f787f"/></linearGradient>' +
  '<linearGradient id="poamber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3d12"/><stop offset=".28" stop-color="#c47a35"/><stop offset=".5" stop-color="#a85d22"/><stop offset="1" stop-color="#5a2a0a"/></linearGradient>' +
  '<linearGradient id="pofrost" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d3d8"/><stop offset=".3" stop-color="#f4f7f8"/><stop offset=".6" stop-color="#dfe6e9"/><stop offset="1" stop-color="#aab6bc"/></linearGradient>' +
  '<linearGradient id="potube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7d7a8"/><stop offset=".3" stop-color="#fffbe9"/><stop offset=".65" stop-color="#f3e7c2"/><stop offset="1" stop-color="#c9b47c"/></linearGradient>' +
  '<radialGradient id="posun" cx=".42" cy=".38" r=".6"><stop offset="0" stop-color="#fff1b0"/><stop offset=".6" stop-color="#f2c443"/><stop offset="1" stop-color="#d9922a"/></radialGradient>' +
  '<radialGradient id="poball" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#f08a6a"/><stop offset=".55" stop-color="#cf4f35"/><stop offset="1" stop-color="#8f2a1a"/></radialGradient>' +
  '<radialGradient id="popit" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6b3a26"/><stop offset=".6" stop-color="#a8664a"/><stop offset="1" stop-color="#d9a283" stop-opacity="0"/></radialGradient>' +
  '<filter id="posol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="posoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="posoft8"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="poblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
var CID = 0;
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function clipTo(pts, inner) { var id = "poc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "poc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#poh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'pov') + ')" stroke="none"/>' + (id === 'poin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#posol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function blob(cx, cy, rx, ry, n, seed, wob) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * 6.283, w = 1 + (rnd(seed + i) - .5) * (wob || .18); p.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); } return p; }

// ════════ 1. THE SKIN BLOCK IN SECTION WITH ONE PORE (the pilosebaceous unit) ═══════════════════════════════════════
//  local units: the cut face is 600 wide (x -300..300), the surface at y 0, epidermis to ~70, dermis to 400, fat to 490;
//  the top surface runs back (dx 70, dy -46) and the right side face shows the depth.
//  o.stretch 0..1 widens the opening and the top of the canal (clogged / sagging) · o.oil 0..1 droplets rising
//  o.soft (steam: oil runs freer, steam over the surface) · o.cold (ice cold: surface tightens a hair, blue tint)
//  o.clog 0..1 plug of oil + dead-cell flakes · o.black 0..1 the plug's top oxidised dark · o.acid 0..1 salicylic molecules in
//  o.age 0..1 collagen thin and broken, the surface sags into the pore · o.hair "vellus" (default) | "none" · o.gland 0..1 glow
function poreCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = 300, DX = 70, DY = -46, st = clamp(o.stretch || 0), age = clamp(o.age || 0),
      cold = o.cold ? 1 : 0, sag = age * 26;
  var w0 = lerp(30, 58, st) * (1 - cold * .06), wc = lerp(15, 21, st);           // half-widths: opening, canal
  function surfY(xx) { var d = Math.abs(xx) / 90; return (d < 1 ? sag * (1 - d * d) : 0) + Math.sin(xx * .05) * 1.5; }
  // the canal wall, right side (mirror for left): opening funnel → canal → bulb at y 330
  function wallR(sign) { var pts = [[sign * w0 * 1.9, surfY(w0 * 1.9)], [sign * w0, 6 + sag], [sign * (wc + (w0 - wc) * .35), 50], [sign * wc, 100], [sign * (wc - 1), 200], [sign * (wc - 2), 280], [sign * 22, 315], [sign * 26, 340], [sign * 18, 362]]; return pts; }
  var R0 = wallR(1), L0 = wallR(-1);
  // ── back faces: top surface and right side ──
  var topPts = [[-W, surfY(-W)], [-W + DX, DY], [W + DX, DY], [W, surfY(W)]];
  var top = '<path d="M' + f(-W) + ' 0 L' + f(-W + DX) + ' ' + DY + ' L' + f(W + DX) + ' ' + DY + ' L' + W + ' 0 Z" fill="url(#potop)" stroke="' + INK + '" stroke-width="2"/>';
  // surface furrows (diamond net from the macro photos) and other pores on the top face, in perspective
  var fur = ""; for (var i = 0; i < 14; i++) { var u = i / 14; fur += line([[-W + u * 2 * W, 0], [-W + u * 2 * W + DX * .5 + 30, DY * .5], [-W + u * 2 * W + DX + 10, DY]], "#c98d70", 1, ' opacity=".55"') + line([[-W + u * 2 * W + 40, 0], [-W + u * 2 * W + DX * .5 + 5, DY * .5], [-W + u * 2 * W + DX - 30, DY]], "#c98d70", 1, ' opacity=".45"'); }
  for (i = 0; i < 9; i++) { var px = -W + 50 + rnd(i * 3) * (2 * W - 40), pv = .2 + rnd(i * 5) * .7, pr = 4 + rnd(i * 7) * 3; if (Math.abs(px + DX * pv) < 70) continue;
    fur += '<ellipse cx="' + f(px + DX * pv) + '" cy="' + f(DY * pv) + '" rx="' + f(pr * lerp(1, 1.6, st)) + '" ry="' + f(pr * .45 * lerp(1, 1.6, st)) + '" fill="url(#popit)"/>'; }
  top += clipD('M' + f(-W) + ' 0 L' + f(-W + DX) + ' ' + DY + ' L' + f(W + DX) + ' ' + DY + ' L' + W + ' 0 Z', fur);
  var side = '<path d="M' + W + ' 0 L' + (W + DX) + ' ' + DY + ' L' + (W + DX) + ' ' + (490 + DY) + ' L' + W + ' 490 Z" fill="' + DERMD + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M' + W + ' 0 L' + (W + DX) + ' ' + DY + ' L' + (W + DX) + ' ' + (22 + DY) + ' L' + W + ' 22 Z" fill="' + HORND + '"/>' +
    '<path d="M' + W + ' 22 L' + (W + DX) + ' ' + (22 + DY) + ' L' + (W + DX) + ' ' + (75 + DY) + ' L' + W + ' 75 Z" fill="' + EPID + '"/>' +
    '<path d="M' + W + ' 400 L' + (W + DX) + ' ' + (400 + DY) + ' L' + (W + DX) + ' ' + (490 + DY) + ' L' + W + ' 490 Z" fill="' + FATD + '"/>' +
    '<path d="M' + W + ' 0 L' + (W + DX) + ' ' + DY + ' L' + (W + DX) + ' ' + (490 + DY) + ' L' + W + ' 490 Z" fill="url(#poside)" stroke="' + INK + '" stroke-width="2"/>';
  out += side + top;
  // ── the front cut face ──
  var face = "";
  // dermis ground
  face += '<rect x="' + (-W) + '" y="0" width="' + (2 * W) + '" height="490" fill="' + DERM + '"/>';
  // fat lobules (yellow, packed, each shaded)
  var fat = '<rect x="' + (-W) + '" y="392" width="' + (2 * W) + '" height="100" fill="' + FATD + '"/>';
  for (i = 0; i < 26; i++) { var fx = -W + 10 + (i % 13) * 47 + (Math.floor(i / 13) % 2) * 22, fy = 418 + Math.floor(i / 13) * 46 + rnd(i) * 6;
    fat += solid(blob(fx, fy, 24 + rnd(i * 2) * 4, 21, 9, i * 9, .15), FAT, 1.2, 'pos') + '<ellipse cx="' + f(fx - 7) + '" cy="' + f(fy - 7) + '" rx="7" ry="4" fill="' + FATL + '" opacity=".8"/>'; }
  face += fat;
  // collagen bundles (wavy pink-mauve ropes) and elastin (thin teal curls); age thins and breaks them
  var col = ""; for (i = 0; i < 34; i++) { if (rnd(i * 13) < age * .55) continue;
    var cy0 = 95 + rnd(i * 3) * 290, cx0 = -W + rnd(i * 5) * 2 * W, L = 70 + rnd(i * 7) * 90, a = (rnd(i * 11) - .5) * 1.2, pts = [];
    if (Math.abs(cx0) < 80 && cy0 < 330) continue;
    for (var j = 0; j <= 8; j++) { var u2 = j / 8, br = age > .3 && j > 4 && rnd(i + j) < age ? 1 : 0; if (br) break;
      pts.push([cx0 + Math.cos(a) * (u2 - .5) * L, cy0 + Math.sin(a) * (u2 - .5) * L + Math.sin(u2 * 9 + i) * lerp(7, 2, age) + age * u2 * 10]); }
    if (pts.length > 2) col += line(pts, COLD, lerp(7, 4, age)) + line(pts, COL, lerp(5, 2.8, age)) + line(pts.map(function (p) { return [p[0] - 1, p[1] - 1.5]; }), "#e6b6c2", 1.2, ' opacity=".8"'); }
  for (i = 0; i < 16; i++) { if (rnd(i * 17) < age * .7) continue; var ex = -W + rnd(i * 19) * 2 * W, ey = 110 + rnd(i * 23) * 260, ep = []; if (Math.abs(ex) < 80) continue;
    for (j = 0; j <= 10; j++) ep.push([ex + j * 7, ey + Math.sin(j * 1.4 + i) * 6]); col += line(ep, ELA, 1.6, ' opacity=".9"'); }
  // fibroblasts (small spindle cells)
  for (i = 0; i < 10; i++) { var bx = -W + rnd(i * 29) * 2 * W, by = 110 + rnd(i * 31) * 260; if (Math.abs(bx) < 80) continue; col += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="9" ry="3.6" fill="#9a6f9a" stroke="' + INK + '" stroke-width=".8" transform="rotate(' + f(rnd(i) * 60 - 30) + ' ' + f(bx) + ' ' + f(by) + ')"/>'; }
  face += col;
  // vessels: an artery (red) and a vein (blue) along the bottom of the dermis with capillary loops up to the papillae
  var vy = 372, art = [], vn = []; for (i = 0; i <= 12; i++) { art.push([-W + i * 50, vy + Math.sin(i * .9) * 6]); vn.push([-W + i * 50, vy + 14 + Math.sin(i * .9 + 1) * 6]); }
  face += line(vn, "#2f557f", 9) + line(vn, VEIN, 6.5) + line(vn.map(function (p) { return [p[0], p[1] - 1.6]; }), "#9cc0e2", 1.4) + line(art, "#8a2a22", 9) + line(art, ART, 6.5) + line(art.map(function (p) { return [p[0], p[1] - 1.6]; }), "#f0a39a", 1.4);
  [-230, -150, 130, 220].forEach(function (cx, k) { face += line([[cx, vy], [cx - 8, 260], [cx + 6, 160], [cx - 4, 95]], ART, 2.4) + line([[cx + 12, vy + 14], [cx + 16, 250], [cx + 4, 150], [cx + 8, 95]], VEIN, 2.2); });
  // sweat gland (eccrine): a coiled tube deep in the dermis, its straight-ish duct spiralling up to its own tiny pore
  var sx = 205, coil = ""; for (i = 0; i < 46; i++) { var aa = i * .55, rr = 16 + 6 * Math.sin(i * .3); coil += (i ? " L" : "M") + f(sx + Math.cos(aa) * rr + Math.sin(i * .7) * 6) + " " + f(345 + Math.sin(aa) * rr * .6); }
  face += '<path d="' + coil + '" stroke="#b9783a" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="' + coil + '" stroke="#f0b067" stroke-width="5" fill="none" stroke-linejoin="round"/>';
  var duct = []; for (i = 0; i <= 14; i++) duct.push([sx + Math.sin(i * 1.3) * (i > 10 ? 4 : 7), 330 - i * 23.5]); duct[14] = [sx, surfY(sx)];
  face += line(duct, "#b9783a", 6) + line(duct, "#f0b067", 3.4);
  // epidermis: living layer pink with rete ridges dipping into the dermis, then the horny layer on top with flakes
  var epB = []; for (i = 0; i <= 60; i++) { var ex2 = -W + i * 10; epB.push([ex2, 62 + Math.sin(ex2 * .07) * 10 + Math.sin(ex2 * .023) * 4 + (Math.abs(ex2) < 60 ? 10 : 0)]); }
  var epTop = []; for (i = 0; i <= 60; i++) { var ex3 = -W + i * 10; epTop.push([ex3, surfY(ex3) + 18]); }
  var epiPoly = epTop.concat(epB.slice().reverse());
  face += '<path d="' + CR(epiPoly, true, .5) + '" fill="' + EPI + '" stroke="none"/>';
  // basal cells (a row of small dark ovals along the bottom) and the spiny cells above
  for (i = 0; i < 58; i++) { var bp = epB[i]; face += '<ellipse cx="' + f(bp[0] + 5) + '" cy="' + f(bp[1] - 5) + '" rx="4.4" ry="5.5" fill="' + EPID + '" stroke="#9e5a4c" stroke-width=".7"/>'; }
  for (i = 0; i < 70; i++) { var cx2 = -W + rnd(i * 37) * 2 * W, cy2 = 26 + rnd(i * 41) * 28; if (Math.abs(cx2) < w0 + 10) continue; face += '<path d="M' + f(cx2 - 5) + ' ' + f(cy2) + ' l5 -3 l5 3 l-5 3 z" fill="none" stroke="#c07a6a" stroke-width=".8" opacity=".8"/>'; }
  face += line(epB, "#9e5a4c", 1.6);
  var horn = epTop.map(function (p) { return [p[0], p[1] - 18]; }).concat(epTop.slice().reverse());
  face += '<path d="' + CR(horn, true, .4) + '" fill="' + HORN + '"/>';
  for (i = 0; i < 30; i++) { var hx = -W + i * 20 + rnd(i) * 8; if (Math.abs(hx) < w0 + 6) continue; face += line([[hx, surfY(hx) + 5 + rnd(i * 3) * 4], [hx + 16, surfY(hx + 16) + 6 + rnd(i * 5) * 4]], HORND, 1.4); }
  // the arrector pili: a thin strap of smooth muscle from the follicle wall up to the epidermis (it lifts the hair, it does not close the pore)
  face += line([[-wc - 6, 250], [-70, 190], [-120, 120], [-140, 74]], "#8f4136", 8) + line([[-wc - 6, 250], [-70, 190], [-120, 120], [-140, 74]], MUSC, 5.5) + line([[-wc - 6, 248], [-70, 188], [-120, 118]], "#e5978a", 1.2);
  // ── the pore: cut the canal out of the layers (paper-dark inside), with its lining ──
  var canal = L0.concat(R0.slice().reverse());
  var lumen = '<path d="' + CR(canal, true, .6) + '" fill="#f7e8d8"/>';
  // the follicle's sheath around the canal (a band of lining, slightly darker)
  var sheathL = L0.map(function (p, k) { return [p[0] - 9, p[1] + (k === 0 ? 0 : 0)]; }), sheathR = R0.map(function (p) { return [p[0] + 9, p[1]]; });
  face += '<path d="' + CR(sheathL.concat(sheathR.slice().reverse()), true, .6) + '" fill="#e2a08f" stroke="' + INK + '" stroke-width="1.6"/>' + lumen;
  face += line(L0, "#b9897a", 1.4) + line(R0, "#b9897a", 1.4);
  // the oil gland (sebaceous): grape-like lobes on the right of the canal with a short duct into it at y 110; a smaller one left
  function gland(gx, gy, sc, seed, side) { var g = "", lobes = [[0, 0, 30, 26], [28, 18, 24, 22], [6, 36, 26, 22], [-16, 18, 20, 20], [30, -12, 18, 17]];
    var glow = (o.gland || 0) * (.6 + .4 * Math.sin(t * 3));
    if (glow > 0) g += '<ellipse cx="' + f(gx + side * 14 * sc) + '" cy="' + f(gy + 14 * sc) + '" rx="' + f(70 * sc) + '" ry="' + f(60 * sc) + '" fill="' + OIL + '" opacity="' + f(.35 * glow) + '" filter="url(#posoft8)"/>';
    lobes.forEach(function (l, k) { var p = blob(gx + side * l[0] * sc, gy + l[1] * sc, l[2] * sc, l[3] * sc, 10, seed + k * 11, .14); g += solid(p, GLD, 1.6);
      for (var c = 0; c < 7; c++) { var a3 = rnd(seed + k * 7 + c) * 6.28, r3 = rnd(seed + c * 3 + k) * l[2] * sc * .6; g += '<circle cx="' + f(gx + side * l[0] * sc + Math.cos(a3) * r3) + '" cy="' + f(gy + l[1] * sc + Math.sin(a3) * r3 * .8) + '" r="' + f(4 * sc) + '" fill="' + GLDL + '" stroke="' + GLDD + '" stroke-width=".8"/>'; } });
    return g; }
  face += line([[wc, 112], [wc + 16, 118], [wc + 28, 128]], GLDD, 10) + line([[wc, 112], [wc + 16, 118], [wc + 28, 128]], GLD, 7) + gland(wc + 52, 140, 1, 5, 1);
  face += line([[-wc, 128], [-wc - 12, 134], [-wc - 22, 142]], GLDD, 8) + line([[-wc, 128], [-wc - 12, 134], [-wc - 22, 142]], GLD, 5) + gland(-wc - 40, 156, .62, 21, -1);
  // the bulb and its papilla at the bottom of the canal, with a capillary loop inside
  var bulb = [[-26, 318], [-30, 340], [-22, 362], [0, 370], [22, 362], [30, 340], [26, 318], [12, 312], [-12, 312]];
  face += solid(bulb, "#c98e74", 1.8) + solid([[-10, 370], [-12, 352], [0, 338], [12, 352], [10, 370]], "#e3a6a0", 1.4) + line([[-4, 372], [-5, 352], [0, 346], [5, 352], [4, 372]], ART, 1.6);
  // the hair: on the face a fine vellus hair grows from the bulb up the canal and just past the opening
  var hairK = o.hair === "none" ? 0 : 1;
  if (hairK) { var sway = Math.sin(t * 1.3) * 3, hp = [[0, 318], [-1, 250], [1, 170], [0, 90], [2, 30], [4 + sway * .4, sag - 6], [12 + sway, sag - 40], [22 + sway * 1.4, sag - 66]];
    face += line(hp, INK, 6.2) + line(hp, o.hair === "dark" ? HAIR : "#a1785a", 4.2) + line(hp.map(function (p) { return [p[0] - 1, p[1]]; }), "#e2c4a2", 1, ' opacity=".7"'); }
  // oil: droplets rising up the canal from the duct to the opening, then a sheen at the mouth
  var oilK = o.oil == null ? .7 : o.oil, soft = o.soft ? 1 : 0, sp = lerp(26, 60, soft) * (1 - cold * .5);
  if (oilK > 0 && !(o.clog > .5)) for (i = 0; i < 7; i++) { var ph = ((t * sp / 140) + i / 7) % 1, oy = lerp(118, 4 + sag, ph), ox = Math.sin(ph * 7 + i) * (wc - 6) * lerp(.6, 1, ph);
    var rr2 = lerp(5, 7.5, rnd(i)) * (soft ? .85 : 1) * oilK; face += '<ellipse cx="' + f(ox) + '" cy="' + f(oy) + '" rx="' + f(rr2 * (soft ? 1.35 : 1)) + '" ry="' + f(rr2) + '" fill="' + (soft ? OILL : OIL) + '" stroke="' + OILD + '" stroke-width="1.2"/><circle cx="' + f(ox - 2) + '" cy="' + f(oy - 2) + '" r="1.8" fill="#fff" opacity=".8"/>'; }
  if (oilK > 0) face += '<path d="M' + f(-w0 * 1.2) + ' ' + f(sag + 2) + ' Q0 ' + f(sag + 10) + ' ' + f(w0 * 1.2) + ' ' + f(sag + 2) + '" stroke="' + OIL + '" stroke-width="3" fill="none" opacity="' + f(.7 * oilK) + '"/>';
  // the plug: oil packed with dead-cell flakes filling the funnel and stretching it; its top oxidises dark (blackhead)
  var cl = clamp(o.clog || 0);
  if (cl > 0) { var plugPts = [[-w0 * .95, sag + 2], [-(wc + (w0 - wc) * .3), 46], [-wc + 1, 100], [-wc + 2, lerp(100, 150, cl)], [wc - 2, lerp(100, 150, cl)], [wc - 1, 100], [wc + (w0 - wc) * .3, 46], [w0 * .95, sag + 2], [0, sag - 8 * cl]];
    var plug = solid(plugPts, OIL, 1.8);
    var fl = ""; for (i = 0; i < 22; i++) { var fy2 = sag + 6 + rnd(i * 3) * lerp(90, 140, cl), half = fy2 < 46 ? lerp(w0, wc + (w0 - wc) * .3, fy2 / 46) : wc; var fx2 = (rnd(i * 5) - .5) * 1.6 * half * .8;
      fl += '<path d="M' + f(fx2 - 7) + ' ' + f(fy2) + ' l7 -2.5 l7 2.5 l-7 2.5 z" fill="' + FLAKE + '" stroke="' + FLAKED + '" stroke-width=".9" transform="rotate(' + f(rnd(i) * 70 - 35) + ' ' + f(fx2) + ' ' + f(fy2) + ')"/>'; }
    var bk = clamp(o.black || 0);
    var cap = bk > 0 ? '<path d="' + CR([[-w0 * .95, sag + 2], [-w0 * .8, sag + 16], [0, sag + 20], [w0 * .8, sag + 16], [w0 * .95, sag + 2], [0, sag - 8 * cl]], true) + '" fill="#2a1d14" opacity="' + f(bk) + '"/><ellipse cx="' + f(-w0 * .3) + '" cy="' + f(sag - 2) + '" rx="' + f(w0 * .3) + '" ry="3" fill="#fff" opacity="' + f(.35 * bk) + '"/>' : '';
    face += G('', clipTo(plugPts, '<rect x="-80" y="-20" width="160" height="200" fill="' + OIL + '"/>' + fl + '<rect x="-80" y="-20" width="160" height="200" fill="url(#pov)"/>') + line(plugPts.concat([plugPts[0]]), INK, 1.8) + cap, cl); }
  // salicylic acid: orange molecules sinking from the surface into the canal and dissolving the plug
  var ac = clamp(o.acid || 0);
  if (ac > 0) for (i = 0; i < 12; i++) { var ph2 = ((t * .28) + i / 12) % 1, my = lerp(-40, 120, ph2 * ac), mx = Math.sin(i * 2.1 + t) * lerp(w0 * 1.6, wc - 4, clamp(ph2 * ac * 1.6));
    face += hexMol(mx, my, .5, ph2 < .9 ? 1 : (1 - ph2) * 10); }
  out += clipD('M' + (-W) + ' -80 H' + W + ' V490 H' + (-W) + ' Z', face);
  out += '<path d="M' + (-W) + ' 0 V490 H' + W + ' V0" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + line(epTop.map(function (p) { return [p[0], p[1] - 18]; }), INK, 2.4);
  // steam over the surface (hot water)
  if (o.soft) for (i = 0; i < 6; i++) { var sx2 = -200 + i * 80, ph3 = (t * .35 + i * .17) % 1, sy = -40 - ph3 * 150; out += line([[sx2, sy + 50], [sx2 + 12 * Math.sin(t + i), sy + 25], [sx2 - 8, sy], [sx2 + 6, sy - 26]], "#ffffff", 7, ' opacity="' + f(.75 * (1 - ph3)) + '"') + line([[sx2, sy + 50], [sx2 + 12 * Math.sin(t + i), sy + 25], [sx2 - 8, sy], [sx2 + 6, sy - 26]], "#9fb5c2", 1.4, ' opacity="' + f(.6 * (1 - ph3)) + '"'); }
  if (cold) out += '<rect x="' + (-W) + '" y="-46" width="' + (2 * W + DX) + '" height="120" fill="#7fb3d6" opacity=".14"/>';
  return place(x, y, s, out);
}
// a salicylic-acid molecule: a benzene ring with its two arms (OH, COOH), drawn as a small solid hexagon
function hexMol(x, y, s, op) { var p = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p.push([Math.cos(a) * 18, Math.sin(a) * 18]); }
  var g = solid(p, "#f08a5a", 1.6) + '<circle cx="0" cy="0" r="8" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' + line([[18, 0], [30, -8]], INK, 2) + '<circle cx="33" cy="-10" r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1"/>' + line([[9, -16], [14, -28]], INK, 2) + '<circle cx="15" cy="-31" r="5" fill="#e14b3b" stroke="' + INK + '" stroke-width="1"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g, op); }

// ════════ 2. ICE CUBE: three-quarter view, rounded edges, frosty core, air bubbles, melt drops (from ice-cube photos) ═══
function iceCube(x, y, s, o) { o = o || {}; var t = now(), out = "", a = 70;
  var topF = [[-a, -a * .55], [0, -a], [a, -a * .55], [0, -a * .1]], lf = [[-a, -a * .55], [0, -a * .1], [0, a * .95], [-a, a * .5]], rf = [[0, -a * .1], [a, -a * .55], [a, a * .5], [0, a * .95]];
  out += '<ellipse cx="6" cy="' + f(a * 1.05) + '" rx="' + f(a * 1.1) + '" ry="12" fill="#2a2016" opacity=".12" filter="url(#posoft)"/>';
  out += shape(lf, "url(#poiceS)", 2.4, '') + shape(rf, "url(#poice)", 2.4) + shape(topF, "#f4fbff", 2.4);
  // frosted core and fracture lines
  out += clipTo(lf, '<ellipse cx="-30" cy="26" rx="26" ry="34" fill="#fff" opacity=".45" filter="url(#posoft)"/>' + line([[-60, 0], [-38, 20], [-20, 6]], "#fff", 1.4, ' opacity=".8"'));
  out += clipTo(rf, '<ellipse cx="34" cy="24" rx="24" ry="32" fill="#fff" opacity=".5" filter="url(#posoft)"/>' + line([[16, 40], [40, 30], [56, 50]], "#fff", 1.4, ' opacity=".8"'));
  for (var i = 0; i < 9; i++) out += '<circle cx="' + f(-50 + rnd(i * 3) * 100) + '" cy="' + f(-10 + rnd(i * 5) * 70) + '" r="' + f(1.5 + rnd(i) * 2.5) + '" fill="#fff" stroke="' + ICED + '" stroke-width=".7"/>';
  // edge highlights (rounded edges catch light)
  out += line([[-a + 6, -a * .55 + 2], [0, -a * .1 + 3], [a - 6, -a * .55 + 2]], "#fff", 4, ' opacity=".9"') + line([[0, -a * .1 + 6], [0, a * .9]], "#fff", 3, ' opacity=".6"');
  // melt drops running down and falling
  if (o.melt !== false) { out += line([[a * .55, a * .2], [a * .58, a * .55], [a * .56, a * .7]], ICED, 5, ' opacity=".7"');
    var ph = (t * .7) % 1; out += drop(a * .56, a * .75 + ph * 90, 6 + ph * 1.5, ph); }
  return place(x, y, s, out, o.rot || 0); }
function drop(x, y, r, ph) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]];
  return '<g opacity="' + f(1 - (ph || 0) * .6) + '">' + shape(p, "#b8dcef", 1.4) + '<circle cx="' + f(x - r * .3) + '" cy="' + f(y) + '" r="' + f(r * .25) + '" fill="#fff"/></g>'; }

// ════════ 3. A PIPE CUT OPEN: thin metal pipe, oil rising inside and spilling at the top (the analogy) ════════════════
function pipe(x, y, s, o) { o = o || {}; var t = now(), out = "", H = 300, r = 34;
  out += '<rect x="' + (-r) + '" y="' + (-H / 2) + '" width="' + (2 * r) + '" height="' + H + '" fill="url(#pometal)" stroke="' + INK + '" stroke-width="2.4"/>';
  // the cut window showing inside
  out += '<rect x="' + (-r + 10) + '" y="' + (-H / 2 + 30) + '" width="' + (2 * r - 20) + '" height="' + (H - 60) + '" rx="4" fill="#7d858b" stroke="' + INK + '" stroke-width="1.6"/>' + '<rect x="' + (-r + 10) + '" y="' + (-H / 2 + 30) + '" width="12" height="' + (H - 60) + '" fill="#4d555b" opacity=".6"/>' + '<path d="M' + (-r + 18) + ' ' + (H / 2 - 30) + ' V' + (-H / 2 + 30) + ' H' + (r - 18) + ' V' + (H / 2 - 30) + ' Z" fill="' + OIL + '" opacity=".55"/>';
  for (var i = 0; i < 6; i++) { var ph = (t * .45 + i / 6) % 1; out += '<ellipse cx="' + f(Math.sin(ph * 8 + i) * 8) + '" cy="' + f(H / 2 - 40 - ph * (H - 80)) + '" rx="9" ry="7" fill="' + OIL + '" stroke="' + OILD + '" stroke-width="1.2"/>'; }
  out += '<ellipse cx="0" cy="' + (-H / 2) + '" rx="' + r + '" ry="10" fill="#6f787f" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="' + (-H / 2) + '" rx="' + (r - 7) + '" ry="6" fill="' + OIL + '"/>';
  out += '<path d="M' + (r - 8) + ' ' + (-H / 2 + 2) + ' q14 4 14 30" stroke="' + OILD + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M' + (r - 8) + ' ' + (-H / 2 + 2) + ' q14 4 14 30" stroke="' + OIL + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  out += '<rect x="' + (-r) + '" y="' + (-H / 2) + '" width="' + (2 * r) + '" height="' + H + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return place(x, y, s, out); }

// ════════ 4. BALLOON: rubber balloon with knot and string, inflation 0..1 (the stretch analogy) ══════════════════════
function balloon(x, y, s, k) { var t = now(), rx = lerp(34, 92, k), ry = lerp(40, 108, k), out = "";
  var p = [[0, -ry], [rx * .78, -ry * .72], [rx, -ry * .1], [rx * .8, ry * .55], [rx * .3, ry * .95], [0, ry], [-rx * .3, ry * .95], [-rx * .8, ry * .55], [-rx, -ry * .1], [-rx * .78, -ry * .72]];
  out += line([[0, ry + 10], [8 * Math.sin(t), ry + 60], [-6, ry + 110], [4, ry + 160]], INK, 1.6);
  out += shape([[-8, ry + 12], [8, ry + 12], [0, ry - 2]], "#a8321f", 1.6) + shape(p, "url(#poball)", 2.4) + '<path d="' + CR(p, true) + '" fill="#000" filter="url(#posol)"/>';
  out += '<ellipse cx="' + f(-rx * .38) + '" cy="' + f(-ry * .45) + '" rx="' + f(rx * .16) + '" ry="' + f(ry * .26) + '" fill="#fff" opacity=".55" transform="rotate(25 ' + f(-rx * .38) + ' ' + f(-ry * .45) + ')"/>';
  return place(x, y, s, out); }

// ════════ 5. SUN (solid disc with rays) ═══════════════════════════════════════════════════════════════════════════
function sun(x, y, s) { var t = now(), out = ""; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6 + t * .2; out += line([[Math.cos(a) * 52, Math.sin(a) * 52], [Math.cos(a) * 74, Math.sin(a) * 74]], "#d9922a", 7) ; }
  out += '<circle r="44" fill="url(#posun)" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="-14" cy="-16" rx="12" ry="8" fill="#fff" opacity=".5"/>'; return place(x, y, s, out); }

// ════════ 6. DROPPER BOTTLE (serum): glass body (amber or frosted), collar, rubber bulb, glass pipette, label ════════════
function dropper(x, y, s, o) { o = o || {}; var out = "", glass = o.frost ? "url(#pofrost)" : "url(#poamber)", t = now();
  var body = [[-58, -40], [58, -40], [64, -20], [64, 150], [56, 166], [-56, 166], [-64, 150], [-64, -20]];
  out += '<ellipse cx="6" cy="170" rx="80" ry="12" fill="#2a2016" opacity=".15" filter="url(#posoft)"/>';
  out += shape(body, glass, 2.4) + '<path d="' + CR(body, true) + '" fill="#000" filter="url(#posol)"/>';
  out += '<rect x="-40" y="-30" width="10" height="180" rx="5" fill="#fff" opacity=".35"/>';
  out += '<rect x="-52" y="20" width="104" height="110" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<text x="0" y="62" text-anchor="middle" style="font:800 19px \'Noto Sans\';fill:#2a2016">' + (o.name || "BHA") + '</text><text x="0" y="96" text-anchor="middle" style="font:800 26px \'Noto Sans\';fill:' + ORANGE + '">' + (o.pct || "2%") + '</text><path d="M-36 112 H36" stroke="#cfc4b2" stroke-width="3"/>';
  out += '<rect x="-34" y="-76" width="68" height="40" rx="5" fill="url(#pometal)" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 6; i++) out += '<path d="M' + (-28 + i * 11) + ' -72 V-40" stroke="#6f787f" stroke-width="1.2"/>';
  var sq = .5 + .5 * Math.sin(t * 2);
  out += '<path d="' + CR([[-24, -76], [-30, -110], [-24, -150], [0, -164], [24, -150], [30, -110], [24, -76]], false) + ' Z" fill="#2c2a2a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="-10" cy="-128" rx="5" ry="16" fill="#fff" opacity=".25"/>';
  return place(x, y, s, out); }

// ════════ 7. SUNSCREEN TUBE: squeeze tube with crimped end, flip cap, SPF label ═══════════════════════════════════════
function tube(x, y, s) { var out = "", body = [[-46, -150], [46, -150], [52, 60], [36, 130], [-36, 130], [-52, 60]];
  out += '<ellipse cx="6" cy="186" rx="70" ry="10" fill="#2a2016" opacity=".15" filter="url(#posoft)"/>';
  out += shape(body, "url(#potube)", 2.4) + '<path d="' + CR(body, true) + '" fill="#000" filter="url(#posol)"/>';
  out += '<rect x="-56" y="-172" width="112" height="24" rx="3" fill="#e9dcb4" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 12; i++) out += '<path d="M' + (-50 + i * 9) + ' -170 V-150" stroke="#b9a676" stroke-width="1.2"/>';
  out += '<circle cx="0" cy="-50" r="30" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/><text x="0" y="-42" text-anchor="middle" style="font:800 20px \'Noto Sans\';fill:#fff">SPF</text><text x="0" y="20" text-anchor="middle" style="font:800 34px \'Noto Sans\';fill:#2a2016">50</text>';
  out += '<rect x="-30" y="128" width="60" height="50" rx="8" fill="#f4f0e4" stroke="' + INK + '" stroke-width="2"/><rect x="-30" y="140" width="60" height="5" fill="#cfc4b2"/>';
  out += '<rect x="-34" y="-140" width="12" height="250" rx="6" fill="#fff" opacity=".5"/>';
  return place(x, y, s, out); }

// ════════ 8. APPLE CUT IN HALF: skin rim, flesh, core star with seeds; o.brown 0..1 turns the flesh brown (oxidation) ══
function appleHalf(x, y, s, o) { o = o || {}; var b = clamp(o.brown || 0), out = "";
  var rim = [[0, -96], [44, -110], [92, -80], [110, -20], [100, 50], [62, 104], [0, 112], [-62, 104], [-100, 50], [-110, -20], [-92, -80], [-44, -110]];
  var flesh = rim.map(function (p) { return [p[0] * .93, p[1] * .93 + 2]; });
  out += '<ellipse cx="6" cy="120" rx="110" ry="12" fill="#2a2016" opacity=".15" filter="url(#posoft)"/>';
  out += shape(rim, "#b8322a", 2.4) + shape(flesh, "#f6ecc4", 1.4);
  if (b > 0) out += clipTo(flesh, '<rect x="-120" y="-120" width="240" height="240" fill="#a8672e" opacity="' + f(.75 * b) + '"/>' + (function () { var g = ""; for (var i = 0; i < 26; i++) g += '<circle cx="' + f(-90 + rnd(i * 3) * 180) + '" cy="' + f(-90 + rnd(i * 5) * 180) + '" r="' + f(6 + rnd(i) * 12) + '" fill="#7a4418" opacity="' + f(.35 * b) + '" filter="url(#posoft)"/>'; return g; })());
  out += '<path d="' + CR(flesh, true) + '" fill="url(#pov)"/>';
  var star = []; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 16 : 36; star.push([Math.cos(a) * r, 8 + Math.sin(a) * r]); }
  out += shape(star, b > .5 ? "#d1a06a" : "#efe1b0", 1.4);
  for (i = 0; i < 5; i++) { var a2 = i * Math.PI * 2 / 5 - Math.PI / 2; out += '<ellipse cx="' + f(Math.cos(a2) * 22) + '" cy="' + f(8 + Math.sin(a2) * 22) + '" rx="5" ry="9" fill="#4a2a15" stroke="' + INK + '" stroke-width="1" transform="rotate(' + f(a2 * 57.3 + 90) + ' ' + f(Math.cos(a2) * 22) + ' ' + f(8 + Math.sin(a2) * 22) + ')"/>'; }
  out += line([[0, -96], [4, -126], [10, -140]], "#5a3a1e", 6) + '<path d="M8 -128 q30 -26 52 -8 q-24 18 -52 8 z" fill="#6f8a3a" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, out); }

// ════════ 9. SKIN SURFACE, MACRO (as the nose photos): furrow diamonds, pore pits, one pore with its fine hair ════════
function skinMacro(x, y, s, o) { o = o || {}; var t = now(), out = "", R = 260, big = o.big == null ? 1 : o.big;
  var disc = '<circle r="' + R + '" fill="#eab394"/>';
  var g = '<rect x="-300" y="-300" width="600" height="600" fill="#ecb79a"/>';
  // soft colour blotches
  for (var i = 0; i < 14; i++) g += '<circle cx="' + f(-240 + rnd(i * 3) * 480) + '" cy="' + f(-240 + rnd(i * 5) * 480) + '" r="' + f(40 + rnd(i) * 60) + '" fill="' + (i % 2 ? "#f3c8ad" : "#dca083") + '" opacity=".5" filter="url(#posoft8)"/>';
  // the furrow net: crossing shallow lines forming diamonds, each with a light lip on the upper side
  for (i = -8; i <= 8; i++) { var p1 = [], p2 = []; for (var j = -8; j <= 8; j++) { p1.push([i * 40 + j * 34 + Math.sin(j + i) * 6, j * 36 + Math.cos(i * 2 + j) * 5]); p2.push([i * 40 - j * 34 + Math.sin(j * 1.3 + i) * 6, j * 36 + Math.sin(i + j) * 5]); }
    g += line(p1, "#b97a5c", 2.2, ' opacity=".6"') + line(p1.map(function (p) { return [p[0], p[1] - 2.5]; }), "#f9dcc8", 1.4, ' opacity=".7"') + line(p2, "#b97a5c", 2, ' opacity=".5"'); }
  // pores at the furrow crossings: a dark pit with a light rim; the big one in the middle
  for (i = 0; i < 40; i++) { var px = -240 + rnd(i * 7) * 480, py = -240 + rnd(i * 11) * 480; if (Math.hypot(px, py) < 70) continue; var pr = 5 + rnd(i * 13) * 6;
    g += '<ellipse cx="' + f(px) + '" cy="' + f(py + 1.5) + '" rx="' + f(pr + 3) + '" ry="' + f(pr + 2) + '" fill="#f6d3bd" opacity=".8"/><ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(pr) + '" ry="' + f(pr * .85) + '" fill="url(#popit)"/>'; }
  var br = 34 * big; g += '<ellipse cx="0" cy="6" rx="' + f(br + 14) + '" ry="' + f(br + 10) + '" fill="#f8dcc8" opacity=".9"/><ellipse cx="0" cy="0" rx="' + f(br) + '" ry="' + f(br * .82) + '" fill="#8a4a30" stroke="#6b3a26" stroke-width="2"/><ellipse cx="0" cy="' + f(br * .2) + '" rx="' + f(br * .7) + '" ry="' + f(br * .5) + '" fill="#4a2414"/><path d="M' + f(-br) + ' ' + f(-br * .1) + ' A' + f(br) + ' ' + f(br * .82) + ' 0 0 1 ' + f(br) + ' ' + f(-br * .1) + '" stroke="#2a1208" stroke-width="5" fill="none" opacity=".5"/>';
  if (o.hair !== false) { var sw = Math.sin(t * 1.4) * 5; g += line([[2, 8], [18 + sw * .3, -30], [40 + sw, -70], [56 + sw * 1.4, -96]], INK, 4.5) + line([[2, 8], [18 + sw * .3, -30], [40 + sw, -70], [56 + sw * 1.4, -96]], "#c9a27c", 2.8); }
  if (o.oil) g += '<ellipse cx="-6" cy="-4" rx="' + f(br * .6) + '" ry="' + f(br * .4) + '" fill="' + OIL + '" opacity=".75"/><circle cx="-12" cy="-10" r="4" fill="#fff" opacity=".8"/>';
  out += '<circle r="' + (R + 8) + '" fill="#2a2016" opacity=".12" filter="url(#posoft8)"/>' + '<clipPath id="pomc' + (++CID) + '"><circle r="' + R + '"/></clipPath><g clip-path="url(#pomc' + CID + ')">' + g + '<circle r="' + R + '" fill="url(#poin)"/></g>' + '<circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return place(x, y, s, out); }

// ════════ 10. A CROSS ✗ and CHECK ✓ in pencil, and a plain arrow ══════════════════════════════════════════════════
function cross(x, y, s, col) { return place(x, y, s, line([[-40, -40], [40, 40]], col || "#c0392b", 12) + line([[40, -40], [-40, 40]], col || "#c0392b", 12)); }
function check(x, y, s, col) { return place(x, y, s, line([[-40, 0], [-10, 32], [44, -38]], col || OLIVE, 12)); }
function arrow(a, b, col, w) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (w || 4) * 4;
  return line([a, b], col || INK, w || 4) + '<path d="M' + f(b[0] + Math.cos(ang) * h * .6) + ' ' + f(b[1] + Math.sin(ang) * h * .6) + ' L' + f(b[0] + Math.cos(ang + 2.5) * h) + ' ' + f(b[1] + Math.sin(ang + 2.5) * h) + ' L' + f(b[0] + Math.cos(ang - 2.5) * h) + ' ' + f(b[1] + Math.sin(ang - 2.5) * h) + ' Z" fill="' + (col || INK) + '"/>'; }

return { DEFS: DEFS, poreCut: poreCut, iceCube: iceCube, pipe: pipe, balloon: balloon, sun: sun, dropper: dropper, tube: tube,
  appleHalf: appleHalf, skinMacro: skinMacro, hexMol: hexMol, cross: cross, check: check, arrow: arrow, drop: drop,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, OIL: OIL } };
})();
