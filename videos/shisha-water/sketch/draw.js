/* «مية الشيشة» — the episode's own drawings, in the «اسكتش» hand at the «البروتين» level (videos/_templates/DRAWING.md):
   solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade
   side, real shapes traced from photos (refs/SOURCES.md):
   - the glass base: the bell vase traced from a studio photo of a hookah base (trace.py, right half mirrored);
   - the stem's turned profile, the tray, the hose port and purge valve from studio photos and a labelled hookah infographic;
   - the clay bowl (the Egyptian «حجر»), foil with holes and natural charcoal from close-ups of a lit bowl;
   - the lungs traced from a labelled anatomy plate (outline, fissures, trachea, bronchi);
   - the tea glass from a photo of a tea glass on its saucer; the bag in water from a photo of a plastic bag under water.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var SHW = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var CLAY = "#b8643c", CLAYD = "#8a4426", CLAYL = "#d98a5e", BRASS = "#c9a24e", BRASSD = "#8c6a26", COAL = "#2e2c2b", EMBER = "#ff7a2a",
    TOB = "#4a2614", TOBL = "#7a4422", MOL = "#a8561c", GLY = "#f1e3a8", WATER = "#8fc2cc", WATERD = "#5e9aa8", YEL = "#d8b04e", YELD = "#a7802c",
    HOSE = "#33443a", HOSEL = "#5f7868", SMK = "#f4f2ee", NIC = "#7a5aa8", TAR = "#5a3518", CO_C = "#33353b", CO_O = "#d8323a", RED = "#c3203a";
var DEFS = '<defs><pattern id="shh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="shv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="shs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  // turned metal (lathe) lit from the left: a bright band, a dark core, reflected light on the right
  '<linearGradient id="shbr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5a20"/><stop offset=".18" stop-color="#f3dc98"/><stop offset=".34" stop-color="#d4ae5a"/><stop offset=".7" stop-color="#8c6a26"/><stop offset=".88" stop-color="#b8924a"/><stop offset="1" stop-color="#5e4416"/></linearGradient>' +
  '<linearGradient id="shst" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f777d"/><stop offset=".2" stop-color="#f4f6f7"/><stop offset=".38" stop-color="#c3c9cd"/><stop offset=".72" stop-color="#7c858b"/><stop offset=".9" stop-color="#aeb5ba"/><stop offset="1" stop-color="#596167"/></linearGradient>' +
  '<linearGradient id="shcl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4426"/><stop offset=".22" stop-color="#e3976a"/><stop offset=".45" stop-color="#c06a40"/><stop offset=".8" stop-color="#8a4426"/><stop offset="1" stop-color="#6e341c"/></linearGradient>' +
  '<linearGradient id="shrb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#151517"/><stop offset=".25" stop-color="#55565c"/><stop offset=".5" stop-color="#26272b"/><stop offset="1" stop-color="#0e0e10"/></linearGradient>' +
  '<linearGradient id="shwd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a2e14"/><stop offset=".25" stop-color="#c98a52"/><stop offset=".5" stop-color="#9a5a2c"/><stop offset="1" stop-color="#4a240e"/></linearGradient>' +
  '<linearGradient id="shtray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".5" stop-color="#b9c0c5"/><stop offset="1" stop-color="#6f777d"/></linearGradient>' +
  '<linearGradient id="shfoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#c9cdd0"/><stop offset=".55" stop-color="#eef0f1"/><stop offset=".8" stop-color="#9aa1a6"/><stop offset="1" stop-color="#d9dcde"/></linearGradient>' +
  '<radialGradient id="shember" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3a0"/><stop offset=".35" stop-color="#ffb43a"/><stop offset=".7" stop-color="#ff6a1e"/><stop offset="1" stop-color="#c02a10" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="shglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb04a" stop-opacity=".75"/><stop offset=".6" stop-color="#ff7a2a" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="shglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".08"/><stop offset=".12" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".2" stop-color="#ffffff" stop-opacity=".05"/><stop offset=".78" stop-color="#ffffff" stop-opacity="0"/><stop offset=".86" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#2a2016" stop-opacity=".15"/></linearGradient>' +
  '<linearGradient id="shwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0e6" stop-opacity=".85"/><stop offset=".25" stop-color="#8fc2cc" stop-opacity=".78"/><stop offset="1" stop-color="#4f8b99" stop-opacity=".9"/></linearGradient>' +
  '<linearGradient id="shwaty" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d98a" stop-opacity=".88"/><stop offset=".3" stop-color="#d8b04e" stop-opacity=".85"/><stop offset="1" stop-color="#8a6420" stop-opacity=".92"/></linearGradient>' +
  '<radialGradient id="shbub" cx=".5" cy=".5" r=".5" fx=".4" fy=".36"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".55" stop-color="#f1efea" stop-opacity=".7"/><stop offset=".86" stop-color="#9fb9bf" stop-opacity=".75"/><stop offset=".96" stop-color="#2f5f6b" stop-opacity=".6"/><stop offset="1" stop-color="#ffffff" stop-opacity=".9"/></radialGradient>' +
  '<radialGradient id="shbubc" cx=".5" cy=".5" r=".5" fx=".4" fy=".36"><stop offset="0" stop-color="#ffffff" stop-opacity=".2"/><stop offset=".7" stop-color="#dff2f5" stop-opacity=".25"/><stop offset=".92" stop-color="#2f5f6b" stop-opacity=".45"/><stop offset="1" stop-color="#ffffff" stop-opacity=".9"/></radialGradient>' +
  '<radialGradient id="shball" cx=".5" cy=".5" r=".5" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
  '<radialGradient id="shsmk" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".55" stop-color="#f1efea" stop-opacity=".7"/><stop offset="1" stop-color="#e6e2da" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="shheart" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#e07468"/><stop offset=".6" stop-color="#b8433b"/><stop offset="1" stop-color="#7e2a25"/></radialGradient>' +
  '<radialGradient id="shlung" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f0a29a"/><stop offset=".6" stop-color="#d9706a"/><stop offset="1" stop-color="#a8423f"/></radialGradient>' +
  '<radialGradient id="shtea" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#e07a2a"/><stop offset=".6" stop-color="#9a3a10"/><stop offset="1" stop-color="#5a1c06"/></radialGradient>' +
  '<filter id="shsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="shblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="shblur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter>' +
  '<filter id="shblur1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>' +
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
function PL(pts, closed) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (closed ? " Z" : ""); }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "shc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "shc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#shh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'shv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#shsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + (sw === 0 ? 'none' : INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function ball(cx, cy, r, col) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="url(#shball)"/>'; }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op == null ? .22 : op) + '" filter="url(#shblur2)"/>'; }

// ── a lathe-turned part from a profile [[y, halfWidth], …] (y downward), drawn as one solid with a metal gradient,
//    with an ink ring at each waist so every bead and groove of the turned stem reads ──
function lathe(prof, grad, o) { o = o || {};
  var R = prof.map(function (p) { return [p[1], p[0]]; }), L = prof.slice().reverse().map(function (p) { return [-p[1], p[0]]; });
  var pts = R.concat(L), d = PL(pts, true), out = '<path d="' + d + '" fill="url(#' + grad + ')" stroke="none"/>';
  for (var i = 1; i < prof.length - 1; i++) { var a = prof[i - 1][1], b = prof[i][1], c = prof[i + 1][1];
    if ((b < a && b <= c) || (b > a && b >= c) || Math.abs(b - a) > 3) out += '<path d="M' + f(-b) + ' ' + f(prof[i][0]) + ' Q0 ' + f(prof[i][0] + b * .22) + ' ' + f(b) + ' ' + f(prof[i][0]) + '" stroke="' + INK + '" stroke-width="' + (b < a && b <= c ? 1.6 : 1) + '" fill="none" opacity=".75"/>'; }
  out += '<path d="' + d + '" fill="#000" filter="url(#shsol)" opacity=".6"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (o.sw || 2) + '" stroke-linejoin="round"/>';
  return out;
}

// ════════ THE GLASS BASE (القزازة): the bell traced from the studio photo (right half, mirrored), k scales it.
//   Water inside up to o.level (0..1 of the height), clear blue-green or o.yellow (0..1) after a session; the down-stem
//   seen through the glass, bubbles rising from its tip (o.bubbles), cut-glass facets on the lower bell, highlights. ══
var VASE_R = [[29, 11], [29, 28], [28.5, 41], [28, 53], [27.5, 65], [27, 77], [26.5, 89], [26.5, 102], [28, 114], [29, 126], [32, 138], [35, 150], [39, 161], [43, 172], [47, 183], [52, 194], [58, 204], [65, 214], [72, 223], [80, 232], [88, 241], [95, 250], [99, 260], [100, 272], [96, 283], [86, 290]];
function vasePts(k) { var R = VASE_R.map(function (p) { return [p[0] * k, (p[1] - 290) * k]; }); var L = R.slice().reverse().map(function (p) { return [-p[0], p[1]]; }); return R.concat(L); }
function vaseHalf(y, k) { // half width of the bell at height y (local, negative up)
  for (var i = 0; i < VASE_R.length - 1; i++) { var a = (VASE_R[i][1] - 290) * k, b = (VASE_R[i + 1][1] - 290) * k; if (y >= a && y <= b) return lerp(VASE_R[i][0], VASE_R[i + 1][0], (y - a) / (b - a)) * k; }
  return 30 * k; }
function bubbleSvg(x, y, r, op, clear) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (clear ? 'shbubc' : 'shbub') + ')" stroke="#2f5f6b" stroke-width="' + f(Math.max(.8, r * .06)) + '" opacity="' + (op == null ? 1 : op) + '"/>' +
  '<ellipse cx="' + f(x - r * .38) + '" cy="' + f(y - r * .4) + '" rx="' + f(r * .22) + '" ry="' + f(r * .13) + '" transform="rotate(-35 ' + f(x - r * .38) + ' ' + f(y - r * .4) + ')" fill="#fff" opacity=".95"/>' +
  '<path d="M' + f(x + r * .55) + ' ' + f(y + r * .25) + ' A' + f(r * .62) + ' ' + f(r * .62) + ' 0 0 1 ' + f(x + r * .1) + ' ' + f(y + r * .6) + '" stroke="#fff" stroke-width="' + f(Math.max(1, r * .08)) + '" fill="none" stroke-linecap="round" opacity=".7"/>'; }
function vase(o) { o = o || {}; var k = o.k || 1.15, t = now(), P = vasePts(k), top = -279 * k, H = 279 * k, out = "";
  var lvl = o.level == null ? .52 : o.level, wy = -H * lvl, yel = o.yellow || 0;
  out += shadow(0, 4, 118 * k, 12 * k, .28);
  // back wall of the glass (seen through the front), and the water body clipped to the bell
  out += shape(P, "#dfecec", 0, ' opacity=".55"');
  var wave = Math.sin(t * 2.2) * 2.5, hw = vaseHalf(wy, k) + 2;
  var water = '<rect x="' + f(-130 * k) + '" y="' + f(wy) + '" width="' + f(260 * k) + '" height="' + f(-wy + 4) + '" fill="url(#shwat)"/>' +
    (yel ? '<rect x="' + f(-130 * k) + '" y="' + f(wy) + '" width="' + f(260 * k) + '" height="' + f(-wy + 4) + '" fill="url(#shwaty)" opacity="' + f(yel) + '"/>' : '');
  // specks of what the water did catch, settled and floating (only when yellow)
  if (yel) for (var i = 0; i < 40; i++) { var sx = (rnd(i * 3) - .5) * 170 * k, sy = wy + rnd(i * 5) * -wy * .95, sr = .8 + rnd(i) * 1.8; out += ''; water += '<circle cx="' + f(sx) + '" cy="' + f(sy + Math.sin(t + i) * 2) + '" r="' + f(sr) + '" fill="#6e4a14" opacity="' + f(.35 * yel) + '"/>'; }
  out += clipTo(P, water + '<path d="M' + f(-hw) + ' ' + f(wy) + ' Q0 ' + f(wy + 7 + wave) + ' ' + f(hw) + ' ' + f(wy) + '" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".85"/>' +
    '<path d="M' + f(-hw) + ' ' + f(wy) + ' Q0 ' + f(wy - 6 - wave) + ' ' + f(hw) + ' ' + f(wy) + ' Q0 ' + f(wy + 7 + wave) + ' ' + f(-hw) + ' ' + f(wy) + 'Z" fill="' + (yel > .5 ? '#f4e2a2' : '#d6eef2') + '" opacity=".75"/>');
  // o.stain: a brown tide-mark on the glass above the water and a layer of settled flakes on the bottom (an old, yellow base)
  if (o.stain) { var st = o.stain, sd2 = "";
    var edge = []; for (var e = 0; e <= 16; e++) edge.push([lerp(-130 * k, 130 * k, e / 16), wy - (10 + rnd(e * 7) * 18) * k]);
    sd2 += '<path d="M' + f(-130 * k) + ' ' + f(wy + 2) + ' L' + edge.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' L' + f(130 * k) + ' ' + f(wy + 2) + ' Z" fill="#a77b2c" opacity="' + f(.28 * st) + '"/>';
    sd2 += '<path d="M' + f(-130 * k) + ' ' + f(wy - 3) + ' H' + f(130 * k) + '" stroke="#6e4a14" stroke-width="' + f(2.2 * k) + '" opacity="' + f(.45 * st) + '"/>';
    for (var d2 = 0; d2 < 22; d2++) { var dx = (rnd(d2 * 13) - .5) * 220 * k, dy = wy - rnd(d2 * 17) * 26 * k; sd2 += '<path d="M' + f(dx) + ' ' + f(dy) + ' q' + f(1.5 * k) + ' ' + f(5 * k) + ' 0 ' + f(9 * k) + '" stroke="#8a5f1e" stroke-width="' + f(1.6 * k) + '" opacity="' + f(.4 * st) + '" stroke-linecap="round" fill="none"/>'; }
    sd2 += '<ellipse cx="0" cy="' + f(-10 * k) + '" rx="' + f(92 * k) + '" ry="' + f(7 * k) + '" fill="#7a531c" opacity="' + f(.45 * st) + '"/>';
    for (var fl = 0; fl < 30; fl++) sd2 += '<path d="M' + f((rnd(fl * 23) - .5) * 180 * k) + ' ' + f(-8 * k - rnd(fl * 29) * 8 * k) + ' l' + f(3 * k) + ' ' + f(-1.5 * k) + ' l' + f(2 * k) + ' ' + f(2 * k) + ' Z" fill="' + (fl % 2 ? '#4a2f10' : '#8a5f1e') + '" opacity="' + f(.8 * st) + '"/>';
    out += clipTo(P, sd2); }
  // the down-stem (الماسورة) seen through the glass: steel tube from the neck to below the water, the smoke going down
  //   inside it, the diffuser holes at its end
  var tip = o.stemTip == null ? -26 * k : o.stemTip, sw = 9 * k;
  out += '<rect x="' + f(-sw) + '" y="' + f(top - 4) + '" width="' + f(sw * 2) + '" height="' + f(tip - top + 4) + '" fill="url(#shst)" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>';
  if (o.stemSmoke) { var ss = ""; for (var w2 = 0; w2 < 6; w2++) { var yy0 = top + ((t * 60 + w2 * 70 * k) % (tip - top)); ss += '<path d="M' + f(-sw * .5) + ' ' + f(yy0) + ' q' + f(sw * .5) + ' ' + f(12 * k) + ' 0 ' + f(24 * k) + ' q' + f(-sw * .4) + ' ' + f(10 * k) + ' ' + f(sw * .3) + ' ' + f(20 * k) + '" stroke="#f2efe9" stroke-width="' + f(3 * k) + '" fill="none" opacity=".65" stroke-linecap="round"/>'; }
    out += '<rect x="' + f(-sw * .7) + '" y="' + f(top) + '" width="' + f(sw * 1.4) + '" height="' + f(tip - top) + '" fill="#9a958f" opacity=".35"/>' + clipTo([[-sw * .7, top], [sw * .7, top], [sw * .7, tip], [-sw * .7, tip]], ss); }
  out += '<rect x="' + f(-sw) + '" y="' + f(wy) + '" width="' + f(sw * 2) + '" height="' + f(tip - wy) + '" fill="#4f8b99" opacity=".35"/>';
  out += '<rect x="' + f(-sw * .78) + '" y="' + f(top) + '" width="' + f(sw * .35) + '" height="' + f(tip - top) + '" fill="#fff" opacity=".45"/>';
  for (var hh = 0; hh < 3; hh++) out += ell(0, tip - (8 + hh * 9) * k, sw * .55, 2.2 * k, "#24282b", 0, ' opacity=".8"');
  out += ell(0, tip, sw, sw * .35, "#3a4246", 1.4);
  // bubbles leaving the tip and rising to the surface (o.bubbles: how many in flight)
  var nb = o.bubbles == null ? 7 : o.bubbles;
  for (var j = 0; j < nb; j++) { var u = (t * .45 + j / nb + rnd(j * 3) * .05) % 1, by = lerp(tip - 6, wy + 8, u), bx = Math.sin(u * 6 + j * 2.4) * 16 * k * u + (rnd(j) - .5) * 26 * k * u, br = (4 + rnd(j * 7) * 8) * k * (o.big ? 1.4 : 1) * (1 + u * .2);
    out += bubbleSvg(bx, by, br); }
  // surface pops
  if (nb) out += '<circle cx="' + f(Math.sin(t * 3) * 10) + '" cy="' + f(wy - 2) + '" r="' + f(4 + (t * 2 % 1) * 6) + '" fill="none" stroke="#fff" stroke-width="1.4" opacity="' + f(1 - (t * 2 % 1)) + '"/>';
  // cut-glass facets on the lower bell (diamond grid), the thick glass foot, highlights, outline
  var cuts = ""; for (var c = -6; c <= 6; c++) { cuts += '<path d="M' + f(c * 26 * k) + ' ' + f(-6 * k) + ' L' + f(c * 26 * k + 60 * k) + ' ' + f(-110 * k) + '" stroke="#ffffff" stroke-width="1.3" opacity=".55"/><path d="M' + f(c * 26 * k) + ' ' + f(-6 * k) + ' L' + f(c * 26 * k - 60 * k) + ' ' + f(-110 * k) + '" stroke="#2f5f6b" stroke-width="1" opacity=".3"/>'; }
  out += clipTo(P, cuts + '<rect x="' + f(-130 * k) + '" y="' + f(-130 * k) + '" width="' + f(260 * k) + '" height="' + f(30 * k) + '" fill="#fff" opacity=".0"/>');
  out += clipTo(P, '<rect x="' + f(-110 * k) + '" y="' + f(top) + '" width="' + f(220 * k) + '" height="' + f(H) + '" fill="url(#shglass)"/>' +
    line([[-20 * k, top + 20], [-18 * k, top + 90 * k], [-34 * k, top + 170 * k], [-70 * k, top + 235 * k]], "#ffffff", 5 * k, ' opacity=".7"') +
    line([[24 * k, top + 120 * k], [44 * k, top + 185 * k], [78 * k, top + 240 * k]], "#ffffff", 2.5 * k, ' opacity=".55"') +
    '<path d="' + PL([[-100 * k, -14 * k], [100 * k, -14 * k], [100 * k, 0], [-100 * k, 0]], true) + '" fill="#cfe3e6" opacity=".5"/>' +
    '<path d="M' + f(-96 * k) + ' ' + f(-14 * k) + ' Q0 ' + f(-4 * k) + ' ' + f(96 * k) + ' ' + f(-14 * k) + '" stroke="#2f5f6b" stroke-width="1.4" fill="none" opacity=".5"/>' +
    '<path d="' + PL([[60 * k, top], [110 * k, top], [110 * k, 0], [60 * k, 0]], true) + '" fill="#2f5f6b" opacity=".12"/>');
  out += '<path d="' + CR(P, true, .9) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  out += '<path d="M' + f(-32 * k) + ' ' + f(top) + ' Q0 ' + f(top + 6) + ' ' + f(32 * k) + ' ' + f(top) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  return { svg: out, top: top, water: wy, tip: tip };
}

// ════════ THE WHOLE SHISHA (side view, from the studio photos and the labelled infographic), origin = base bottom centre.
//   o.k glass scale; o.yellow water tint; o.glow charcoal glow 0..1; o.smoke smoke path shown 0..1; o.hose: false to skip
//   the hose (drawn by the scene) — returns {svg, pts:{bowl, tray, stem, port, mouthStart, glass, water, tip, coal}} ══
function shisha(o) { o = o || {}; var k = o.k || 1.15, t = now(), V = vase({ k: k, yellow: o.yellow, level: o.level, bubbles: o.bubbles, big: o.big }), top = V.top, out = "";
  out += V.svg;
  // rubber grommet and collar on the neck
  var y0 = top;
  out += lathe([[y0 + 6, 38 * k], [y0 - 4, 40 * k], [y0 - 14, 36 * k], [y0 - 22, 30 * k]], "shrb");
  // the base plate and the port body: a ball with the hose port (right) and the purge valve (left)
  var yb = y0 - 22;
  out += lathe([[yb, 30 * k], [yb - 6, 44 * k], [yb - 12, 44 * k], [yb - 16, 24 * k], [yb - 22, 30 * k], [yb - 44, 36 * k], [yb - 62, 30 * k], [yb - 70, 20 * k], [yb - 76, 22 * k], [yb - 82, 14 * k]], "shbr");
  var py = yb - 40, port = [44 * k + 40, py - 26];
  // hose port arm (right, angled up) with its grommet; purge valve (left) with its ball cap
  out += '<g transform="translate(' + f(28 * k) + ' ' + f(py) + ') rotate(-32)">' + '<rect x="0" y="-8" width="62" height="16" rx="3" fill="url(#shbr)" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<rect x="44" y="-11" width="22" height="22" rx="4" fill="url(#shrb)" stroke="' + INK + '" stroke-width="1.8"/><path d="M6 -8 V8 M20 -8 V8" stroke="' + INK + '" stroke-width="1" opacity=".6"/></g>';
  port = [28 * k + Math.cos(-32 * Math.PI / 180) * 66, py + Math.sin(-32 * Math.PI / 180) * 66];
  out += '<g transform="translate(' + f(-28 * k) + ' ' + f(py + 4) + ') rotate(205)">' + '<rect x="0" y="-6" width="34" height="12" rx="3" fill="url(#shbr)" stroke="' + INK + '" stroke-width="1.6"/></g>' +
    ball(-28 * k - 34, py + 4 + 15, 8, BRASS);
  // the turned stem (beads, waists, a long shank) up to the tray
  var ys = yb - 82, prof = [[ys, 12], [ys - 6, 18], [ys - 22, 22], [ys - 34, 16], [ys - 40, 10], [ys - 52, 10], [ys - 58, 17], [ys - 84, 23], [ys - 100, 19], [ys - 108, 11], [ys - 120, 11], [ys - 126, 16], [ys - 150, 21], [ys - 166, 16], [ys - 172, 9], [ys - 230, 8], [ys - 236, 12], [ys - 244, 12], [ys - 250, 8], [ys - 270, 8]];
  out += lathe(prof.map(function (p) { return [p[0], p[1] * k]; }), "shbr");
  var yt = ys - 270;
  // the ash tray (صينية): a wide shallow dish seen a little from above, with ash and a spent coal
  out += '<path d="M' + f(-120 * k) + ' ' + f(yt) + ' Q' + f(-100 * k) + ' ' + f(yt + 18) + ' 0 ' + f(yt + 20) + ' Q' + f(100 * k) + ' ' + f(yt + 18) + ' ' + f(120 * k) + ' ' + f(yt) + ' Z" fill="url(#shst)" stroke="' + INK + '" stroke-width="2"/>';
  out += ell(0, yt, 120 * k, 17 * k, "url(#shtray)", 2.2) + ell(0, yt + 1, 104 * k, 12 * k, "#9aa1a6", 1.2, ' opacity=".8"') + ell(-6, yt + 1, 88 * k, 9 * k, "#c9ced2", 0);
  for (var a = 0; a < 14; a++) out += '<circle cx="' + f((rnd(a * 3) - .5) * 150 * k) + '" cy="' + f(yt + (rnd(a * 5) - .5) * 12 * k) + '" r="' + f(1 + rnd(a) * 2.5) + '" fill="' + (a % 3 ? '#8d8a86' : '#d8d5cf') + '"/>';
  out += solid([[55 * k, yt - 2], [70 * k, yt - 6], [82 * k, yt - 1], [74 * k, yt + 5], [58 * k, yt + 4]], "#6b6764", 1.4);
  // the clay bowl (الحجر): a narrow spigot in the stem, a flared cup with turned ridges, a thick lip
  var yq = yt - 4;
  out += lathe([[yq + 2, 12 * k], [yq - 8, 15 * k], [yq - 14, 13 * k]], "shrb");
  var yc = yq - 14, bowlProf = [[yc, 13 * k], [yc - 20, 14 * k], [yc - 26, 18 * k], [yc - 30, 26 * k], [yc - 38, 36 * k], [yc - 50, 44 * k], [yc - 64, 50 * k], [yc - 80, 53 * k], [yc - 90, 54 * k], [yc - 93, 58 * k], [yc - 100, 58 * k], [yc - 104, 54 * k]];
  out += lathe(bowlProf, "shcl");
  for (var r = 0; r < 5; r++) { var yy = yc - 34 - r * 11, hw2 = lerp(20, 50, r / 4) * k; out += '<path d="M' + f(-hw2) + ' ' + f(yy) + ' Q0 ' + f(yy + hw2 * .2) + ' ' + f(hw2) + ' ' + f(yy) + '" stroke="' + CLAYD + '" stroke-width="1.4" fill="none" opacity=".7"/>'; }
  var yr = yc - 104;
  // foil dome with holes, crinkled, folded over the lip
  var foil = [[-58 * k, yr + 8], [-56 * k, yr - 2], [-40 * k, yr - 10], [0, yr - 14], [40 * k, yr - 10], [56 * k, yr - 2], [58 * k, yr + 8], [40 * k, yr + 4], [0, yr + 6], [-40 * k, yr + 4]];
  out += solid(foil, "url(#shfoil)", 1.6);
  for (var h = 0; h < 18; h++) out += '<circle cx="' + f((rnd(h * 9) - .5) * 90 * k) + '" cy="' + f(yr - 4 + (rnd(h * 4) - .5) * 9) + '" r="1.4" fill="#2a2016" opacity=".7"/>';
  out += line([[-50 * k, yr + 3], [-30 * k, yr - 4], [-12 * k, yr + 1]], "#ffffff", 1.4, ' opacity=".9"') + line([[10 * k, yr - 6], [30 * k, yr - 2], [46 * k, yr - 6]], "#7c858b", 1.1);
  // natural charcoal lumps, glowing: cracks of ember, grey ash rims, a halo and rising heat shimmer
  var gl = o.glow == null ? .9 : o.glow, cy0 = yr - 10;
  out += '<ellipse cx="0" cy="' + f(cy0 - 10) + '" rx="' + f(80 * k) + '" ry="' + f(40 * k) + '" fill="url(#shglow)" opacity="' + f(gl * (.75 + Math.sin(t * 3) * .15)) + '"/>';
  out += coals([[-28 * k, cy0 - 4, 1.0 * k, 0], [6 * k, cy0 - 12, 1.15 * k, 1], [32 * k, cy0 - 2, .9 * k, 2]], gl);
  if (o.smokeUp !== false) out += wisp([[0, cy0 - 26]], 70, { n: 3, op: .35 });
  return { svg: out, pts: { bowl: [0, yc - 50], bowlTop: [0, yr], tray: [0, yt], stem: [0, ys - 120], port: port, glass: [0, -120 * k], water: V.water, tip: V.tip, coal: [0, cy0 - 10], top: top, purge: [-28 * k - 34, py + 19] } };
}
// natural charcoal lumps (after the close-ups of a lit bowl): angular matte-black chunks with the wood's grain still on
//   them, grey-white ash on the edges, glowing orange cracks and an ember underside; [x, y, scale, seed]
function coals(list, gl) { var t = now(), out = "";
  list.forEach(function (c) { var x = c[0], y = c[1], s = c[2], sd = c[3], P = [];
    for (var i = 0; i < 7; i++) { var a = i / 7 * Math.PI * 2 + rnd(sd * 3) * .5, r = (14 + rnd(sd * 11 + i) * 8) * s; P.push([x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * .78]); }
    var d = CR(P, true, .25);
    out += '<path d="' + d + '" fill="#262423" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    var tex = "";
    for (var g = 0; g < 4; g++) tex += '<path d="M' + f(x - 20 * s) + ' ' + f(y - 10 * s + g * 6 * s) + ' q' + f(16 * s) + ' ' + f(-5 * s) + ' ' + f(34 * s) + ' ' + f(2 * s) + '" stroke="#55514d" stroke-width="1.2" fill="none" opacity=".8"/>';
    for (var q = 0; q < 26; q++) tex += '<circle cx="' + f(x + (rnd(sd * 17 + q) - .5) * 40 * s) + '" cy="' + f(y + (rnd(sd * 19 + q) - .5) * 24 * s) + '" r="' + f(.6 + rnd(q) * 1.1) + '" fill="' + (q % 3 ? '#4a4643' : '#0e0d0c') + '"/>';
    tex += '<path d="' + d + '" fill="none" stroke="#cfcac2" stroke-width="' + f(6 * s) + '" opacity=".55" filter="url(#shblur1)"/>';
    tex += '<ellipse cx="' + f(x + 4 * s) + '" cy="' + f(y + 14 * s) + '" rx="' + f(26 * s) + '" ry="' + f(10 * s) + '" fill="url(#shember)" opacity="' + f(gl * (.85 + Math.sin(t * 4 + sd) * .15)) + '"/>';
    tex += '<path d="M' + f(x - 16 * s) + ' ' + f(y + 2 * s) + ' l' + f(8 * s) + ' ' + f(-4 * s) + ' l' + f(6 * s) + ' ' + f(5 * s) + ' l' + f(9 * s) + ' ' + f(-6 * s) + ' l' + f(8 * s) + ' ' + f(4 * s) + '" stroke="' + EMBER + '" stroke-width="' + f(2.6 * s) + '" fill="none" stroke-linejoin="bevel" opacity="' + f(gl) + '"/>' +
      '<path d="M' + f(x - 16 * s) + ' ' + f(y + 2 * s) + ' l' + f(8 * s) + ' ' + f(-4 * s) + ' l' + f(6 * s) + ' ' + f(5 * s) + ' l' + f(9 * s) + ' ' + f(-6 * s) + ' l' + f(8 * s) + ' ' + f(4 * s) + '" stroke="#ffd36a" stroke-width="' + f(5 * s) + '" fill="none" opacity="' + f(gl * .5) + '" filter="url(#shblur1)"/>';
    tex += '<path d="M' + f(x + 6 * s) + ' ' + f(y - 12 * s) + ' l' + f(-3 * s) + ' ' + f(7 * s) + ' l' + f(4 * s) + ' ' + f(5 * s) + '" stroke="#ff9a3a" stroke-width="' + f(1.8 * s) + '" fill="none" opacity="' + f(gl) + '"/>';
    out += clipD(d, tex) + '<path d="' + d + '" fill="url(#shs)"/>' + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    for (var j = 0; j < 4; j++) out += '<circle cx="' + f(x + (rnd(sd * 5 + j) - .5) * 30 * s) + '" cy="' + f(y + 12 * s + rnd(sd * 7 + j) * 6 * s) + '" r="' + f((1 + rnd(j) * 1.3) * Math.max(1, s * .6)) + '" fill="#ffd36a" opacity="' + f(gl * (.5 + .5 * Math.sin(t * 5 + j + sd))) + '"/>';
  });
  return out; }

// ── smoke: soft white wisps curling up from points (o.n, o.op, o.drift, o.w) ──
function wisp(src, H, o) { o = o || {}; var t = now(), out = "", n = o.n || 5;
  for (var i = 0; i < n; i++) { var p = src[i % src.length], ph = t * (.7 + rnd(i) * .5) + i * 1.7, h = H * (.6 + rnd(i * 3) * .5), dx = o.drift == null ? 18 : o.drift, pts = [];
    for (var k = 0; k <= 8; k++) { var u = k / 8; pts.push([p[0] + Math.sin(u * 5 + ph) * (6 + u * 22) + u * dx, p[1] - u * h]); }
    out += '<path d="' + CR(pts, false) + '" stroke="#fff" stroke-width="' + f((o.w || 12) + rnd(i) * 10) + '" fill="none" stroke-linecap="round" opacity="' + f((o.op || .5) * (.6 + rnd(i * 7) * .4)) + '" filter="url(#shblur)"/>' +
      '<path d="' + CR(pts, false) + '" stroke="#d9d4cb" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5" filter="url(#shblur1)"/>'; }
  return out; }
// a puffed cloud of smoke: overlapping soft blobs, drifting and growing (cx, cy, r, seed)
function cloud(cx, cy, r, sd, op) { var t = now(), out = "";
  for (var i = 0; i < 11; i++) { var a = rnd(sd * 13 + i) * Math.PI * 2, d = rnd(sd * 7 + i) * r * .8, rr = r * (.35 + rnd(i * 3 + sd) * .4) * (1 + Math.sin(t * .8 + i) * .06);
    out += '<circle cx="' + f(cx + Math.cos(a) * d + Math.sin(t * .5 + i) * 4) + '" cy="' + f(cy + Math.sin(a) * d * .7) + '" r="' + f(rr) + '" fill="url(#shsmk)" opacity="' + f((op || .9)) + '" filter="url(#shblur2)"/>'; }
  for (var j = 0; j < 4; j++) { var a2 = rnd(sd + j * 5) * Math.PI * 2; out += '<path d="M' + f(cx + Math.cos(a2) * r * .4) + ' ' + f(cy + Math.sin(a2) * r * .3) + ' q' + f(r * .2) + ' ' + f(-r * .25) + ' ' + f(r * .45) + ' ' + f(-r * .05) + '" stroke="#cfc9be" stroke-width="1.6" fill="none" opacity=".6"/>'; }
  return out; }

// ════════ THE HOSE (اللي): a wrapped leather hose along a curve, with its spiral binding, and the wooden mouthpiece ══
function hose(pts, o) { o = o || {}; var w = o.w || 15, out = "", d = CR(pts, false);
  out += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 4) + '" fill="none" stroke-linecap="round"/>' +
    '<path d="' + d + '" stroke="' + (o.col || HOSE) + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>' +
    '<path d="' + d + '" stroke="#0e1410" stroke-width="' + w + '" fill="none" stroke-dasharray="2 7" opacity=".45"/>' +
    '<path d="' + d + '" stroke="' + HOSEL + '" stroke-width="' + (w * .28) + '" fill="none" stroke-linecap="round" opacity=".8" transform="translate(-2 -3)"/>' +
    '<path d="' + d + '" stroke="#e9efe9" stroke-width="1.4" fill="none" stroke-dasharray="1 9" opacity=".7" transform="translate(-2 -4)"/>';
  return out; }
function mouthpiece(x, y, ang, s) { s = s || 1; var out = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')">';
  out += lathe([[0, 9], [-10, 10], [-14, 7], [-20, 7], [-26, 10], [-60, 12], [-80, 9], [-86, 6], [-94, 7], [-104, 4]].map(function (p) { return [p[0], p[1]]; }), "shwd");
  out += '<rect x="-12" y="-110" width="24" height="10" rx="3" fill="url(#shbr)" stroke="' + INK + '" stroke-width="1.6" transform="rotate(0)"/>';
  return out + '</g>'; }

// ════════ THE BOWL IN SECTION (حجر مقطوع): the clay cup cut in half, its holes at the bottom, the ma'assel packed in it
//   (shreds of tobacco soaked in molasses, glistening drops of glycerin), the foil and the coals on top; o.heat 0..1 draws
//   the heat going down and smoke forming in the tobacco; o.labels unused (labels are the panel's) ══
function bowlCut(x, y, s, o) { o = o || {}; var t = now(), out = "";
  // outer clay body (cut face) — left half shows the outside, right half is cut open
  var outer = [[-150, -170], [-140, -150], [-120, -90], [-90, -30], [-60, 10], [-34, 40], [-30, 120], [30, 120], [34, 40], [60, 10], [90, -30], [120, -90], [140, -150], [150, -170]];
  var inner = [[-122, -166], [-112, -140], [-94, -90], [-68, -40], [-40, -6], [-14, 14], [14, 14], [40, -6], [68, -40], [94, -90], [112, -140], [122, -166]];
  out += shadow(0, 130, 120, 14, .2);
  out += '<path d="' + CR(outer, false) + ' L150 -186 L-150 -186 Z" fill="url(#shcl)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<path d="' + CR(outer, false) + ' L150 -186 L-150 -186 Z" fill="#000" filter="url(#shsol)" opacity=".5"/>';
  // the cut face: clay texture (stippling) between the outer and inner walls
  var cutFace = outer.concat(inner.slice().reverse());
  out += clipTo(cutFace, '<rect x="-160" y="-200" width="320" height="330" fill="#c77650"/>' + Array.apply(null, Array(160)).map(function (_, i) { return '<circle cx="' + f((rnd(i) - .5) * 300) + '" cy="' + f(-190 + rnd(i * 3) * 320) + '" r="' + f(.8 + rnd(i * 5) * 1.6) + '" fill="' + (i % 2 ? '#8a4426' : '#e3a27a') + '" opacity=".6"/>'; }).join('') +
    '<rect x="-160" y="-200" width="320" height="330" fill="url(#shh)" opacity=".5"/>');
  // the holes in the bottom of the bowl (Egyptian clay bowl: several small holes)
  [-18, 0, 18].forEach(function (hx) { out += '<rect x="' + f(hx - 4) + '" y="4" width="8" height="118" fill="#2a1a10" stroke="' + INK + '" stroke-width="1.2"/>'; });
  // the ma'assel: a dark mass of wet shreds, molasses sheen, glycerin drops
  var mas = [[-118, -162], [-104, -124], [-86, -82], [-62, -38], [-36, -6], [-12, 10], [12, 10], [36, -6], [62, -38], [86, -82], [104, -124], [118, -162], [60, -168], [0, -166], [-60, -168]];
  var shreds = ""; for (var i = 0; i < 90; i++) { var sx = (rnd(i * 3) - .5) * 220, sy = -160 + rnd(i * 5) * 160, L = 18 + rnd(i * 7) * 26, a = rnd(i * 11) * Math.PI;
    shreds += line([[sx, sy], [sx + Math.cos(a) * L * .5, sy + Math.sin(a) * L * .3 + 4], [sx + Math.cos(a) * L, sy + Math.sin(a) * L * .4]], i % 3 ? TOBL : "#2e170b", 2.2 + rnd(i) * 1.8); }
  var gloss = ""; for (var j = 0; j < 22; j++) { var gx = (rnd(j * 13) - .5) * 190, gy = -150 + rnd(j * 17) * 130; gloss += '<ellipse cx="' + f(gx) + '" cy="' + f(gy) + '" rx="' + f(5 + rnd(j) * 6) + '" ry="' + f(2.5 + rnd(j) * 2) + '" fill="' + MOL + '" opacity=".75"/><ellipse cx="' + f(gx - 2) + '" cy="' + f(gy - 1) + '" rx="2" ry="1" fill="#fff" opacity=".8"/>'; }
  var gly = ""; for (var g = 0; g < 9; g++) { var qx = (rnd(g * 23) - .5) * 160, qy = -130 + rnd(g * 29) * 100; gly += '<circle cx="' + f(qx) + '" cy="' + f(qy) + '" r="' + f(4 + rnd(g) * 3) + '" fill="' + GLY + '" stroke="#b49a4a" stroke-width="1.2"/><circle cx="' + f(qx - 1.5) + '" cy="' + f(qy - 1.5) + '" r="1.4" fill="#fff"/>'; }
  out += clipTo(mas, '<rect x="-130" y="-180" width="260" height="200" fill="' + TOB + '"/>' + shreds + gloss + gly + '<rect x="-130" y="-180" width="260" height="200" fill="url(#shv)" opacity=".5"/>');
  out += '<path d="' + CR(mas, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  // inner wall line
  out += line(inner, INK, 2);
  // heat: tobacco near the top darkens and gives smoke; smoke wisps going down through the holes
  var heat = o.heat || 0;
  if (heat) { out += clipTo(mas, '<rect x="-130" y="-175" width="260" height="' + f(30 + heat * 50) + '" fill="#ff7a2a" opacity="' + f(.22 * heat) + '"/>');
    for (var w = 0; w < 6; w++) { var u = (t * .35 + w / 6) % 1, wx = (rnd(w * 31) - .5) * 160 * (1 - u * .8), wy = lerp(-150, 110, u); out += '<circle cx="' + f(wx) + '" cy="' + f(wy) + '" r="' + f(10 + rnd(w) * 8) + '" fill="url(#shsmk)" opacity="' + f(heat * .9 * Math.sin(u * Math.PI)) + '" filter="url(#shblur2)"/>'; }
    for (var d = 0; d < 3; d++) out += '<path d="M' + f(-60 + d * 60) + ' -215 l0 30 m-7 -9 l7 9 l7 -9" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="' + f(heat * (.6 + .4 * Math.sin(t * 4 + d))) + '"/>'; }
  // foil with holes over the rim
  var foil = [[-164, -176], [-150, -192], [-80, -198], [0, -200], [80, -198], [150, -192], [164, -176], [150, -168], [80, -180], [0, -182], [-80, -180], [-150, -168]];
  out += solid(foil, "url(#shfoil)", 1.8);
  for (var hh = 0; hh < 16; hh++) out += '<ellipse cx="' + f(-120 + hh * 16) + '" cy="' + f(-190 + (hh % 2) * 3) + '" rx="2.2" ry="1.4" fill="#2a2016"/>';
  // coals
  if (o.coal !== false) { out += '<ellipse cx="0" cy="-232" rx="170" ry="70" fill="url(#shglow)" opacity="' + f((o.glow == null ? .9 : o.glow) * .8) + '"/>' + coals([[-78, -222, 2.0, 0], [8, -236, 2.3, 1], [88, -220, 1.8, 2]], o.glow == null ? .9 : o.glow); }
  return place(x, y, s, out);
}

// ════════ THE BUBBLE IN SECTION: one big smoke bubble rising in water, cut open: the thin water skin (the only place the
//   water touches the smoke), the smoke and its particles inside untouched. o.mark: show the skin highlighted ══
function bubbleCut(x, y, s, o) { o = o || {}; var t = now(), out = "", r = 150;
  out += '<rect x="-320" y="-400" width="640" height="800" fill="url(#shwat)" opacity=".55"/>';
  for (var i = 0; i < 26; i++) { var u = (t * .12 + rnd(i)) % 1; out += bubbleSvg((rnd(i * 3) - .5) * 560, 380 - u * 760, 3 + rnd(i * 7) * 6, .7); }
  // the bubble: a skin ring with refraction, smoke filling it
  var wob = function (a) { return r * (1 + .04 * Math.sin(a * 3 + t * 2) + .03 * Math.sin(a * 5 - t * 1.4)); };
  var P = []; for (var a = 0; a < 40; a++) { var an = a / 40 * Math.PI * 2; P.push([Math.cos(an) * wob(an), Math.sin(an) * wob(an) * .94]); }
  out += clipTo(P, '<rect x="-170" y="-170" width="340" height="340" fill="#e9e6df"/>' + cloud(0, 0, 120, 3, .95) + cloud(-30, 30, 80, 5, .8) +
    Array.apply(null, Array(60)).map(function (_, i) { var px = (rnd(i * 13) - .5) * 240, py = (rnd(i * 17) - .5) * 240 + Math.sin(t + i) * 4; return '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(2 + rnd(i) * 3.5) + '" fill="' + (i % 4 === 0 ? '#7a4a1c' : i % 4 === 1 ? NIC : i % 4 === 2 ? '#5d5a56' : TAR) + '" opacity=".85"/>'; }).join(''));
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="#3f7f8e" stroke-width="' + (o.mark ? 14 : 9) + '" opacity="' + (o.mark ? .95 : .7) + '"/>';
  if (o.mark) out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + BLUE + '" stroke-width="22" opacity="' + f(.25 + .15 * Math.sin(t * 4)) + '" filter="url(#shblur2)"/>';
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="M' + f(-r * .7) + ' ' + f(-r * .45) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(-r * .1) + ' ' + f(-r * .86) + '" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/>';
  return place(x, y, s, out);
}

// ════════ LUNGS IN THE CHEST (front view), traced from a real chest X-ray (img/female-chest-x-ray_1101-452.jpg, dark lung
//   fields at threshold 125, smoothed) and sized against the 3D male figure (img/3d-medical-illustration-…-12259.jpg): the
//   right lung (viewer's left) wider with its three lobes, the left lung longer with the heart's notch; the heart between
//   them, the aortic knob and the vena cava, the trachea with its rings splitting at the carina into the two main bronchi
//   and the bronchial tree. o.chest draws the see-through rib cage around them (outline, ribs, clavicles, sternum).
//   Local units: y 0 = the clavicles, the bases at y ~140; on a man drawn at scale s use lungs(…, .39 * s). ══
var LUNG_R = [[-36, -8], [-46, -5], [-54, 4], [-60, 18], [-64, 34], [-66.5, 52], [-67, 72], [-66.5, 92], [-65.5, 110], [-62.5, 124], [-58, 131], [-50, 126], [-42, 123], [-34, 124], [-27, 122], [-22, 108], [-18, 88], [-16, 70], [-14, 50], [-13, 30], [-14, 12], [-19, 0], [-27, -6]].map(function (p) { return [p[0] * 1.06, p[1]]; });
var LUNG_L = [[30, -8], [40, -4], [49, 8], [56, 24], [60.5, 42], [63, 60], [63.5, 80], [63, 100], [62, 118], [60, 132], [56, 140], [49, 138], [42, 132], [36, 116], [30, 102], [24, 90], [19, 78], [15, 62], [12.5, 46], [14.5, 36], [14, 26], [10, 18], [10.5, 6], [17, -2], [23, -7]].map(function (p) { return [p[0] * 1.06, p[1]]; });
var HEART = [[-12, 58], [-3, 52], [9, 51], [15, 61], [21, 79], [30, 97], [39, 115], [46, 130], [39, 137], [21, 140], [3, 137], [-12, 131], [-21, 119], [-22, 101], [-19, 82], [-15, 68]];
var THORAX = [[0, -16], [-30, -20], [-58, -10], [-73, 14], [-81, 50], [-83, 90], [-81, 130], [-76, 158], [-58, 170], [-32, 150], [-9, 124], [0, 120], [9, 124], [32, 150], [58, 170], [76, 158], [81, 130], [83, 90], [81, 50], [73, 14], [58, -10], [30, -20]];
function lungs(x, y, s, o) { o = o || {}; var t = now(), b = 1 + (o.breath || 0) * .05 * (1 + Math.sin(t * 1.6)) / 2, out = "", sm = o.smoke || 0, trTop = o.trTop == null ? -44 : o.trTop;
  var BONE = "#efe4cf";
  if (o.chest) { // the see-through chest: skin-pink cavity with a soft dark rim, dashed cut line
    out += '<path d="' + CR(THORAX, true, .7) + '" fill="#ecd0bf" opacity=".93"/>' + clipTo(THORAX, '<rect x="-90" y="-25" width="180" height="200" fill="url(#shv)" opacity=".5"/><path d="' + CR(THORAX, true, .7) + '" fill="none" stroke="#b9877a" stroke-width="10" opacity=".45" filter="url(#shblur1)"/>') +
      '<path d="' + CR(THORAX, true, .7) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 4"/>'; }
  // great vessels behind: the superior vena cava (right) and the aortic arch with its knob (left)
  out += line([[-11, -12], [-12, 20], [-13, 52]], INK, 9.5) + line([[-11, -12], [-12, 20], [-13, 52]], "#7d8fb8", 7);
  out += line([[-2, 50], [-3, 30], [4, 20], [14, 24], [16, 40], [15, 60]], INK, 11) + line([[-2, 50], [-3, 30], [4, 20], [14, 24], [16, 40], [15, 60]], "#c4483f", 8) + line([[-1, 46], [-2, 31], [4, 23]], "#e9837a", 2.4);
  // the heart between the lungs, its apex to the left (viewer's right)
  out += shape(HEART, "url(#shheart)", 1.8) + clipTo(HEART, '<rect x="-30" y="44" width="90" height="110" fill="url(#shv)" opacity=".55"/>' +
    // the right atrium (its own rounded bulge on the right border), the groove between the ventricles with the coronary
    // artery and its yellow fat, small vessels branching off it, a soft highlight
    '<path d="M-22 96 Q-10 92 -6 104 Q-6 122 -16 130" stroke="#7e2a25" stroke-width="1.6" fill="none" opacity=".8"/>' +
    '<path d="M4 54 Q12 92 34 132" stroke="#e2c27a" stroke-width="4.2" fill="none" opacity=".85"/><path d="M4 54 Q12 92 34 132" stroke="#9a2c26" stroke-width="1.6" fill="none"/>' +
    '<path d="M10 78 l-10 8 M14 92 l-12 10 M20 106 l-12 12 M12 72 l10 4 M18 90 l12 2" stroke="#9a2c26" stroke-width="1" fill="none" opacity=".8"/>' +
    '<ellipse cx="2" cy="82" rx="8" ry="14" fill="#fff" opacity=".18"/>');
  [LUNG_R, LUNG_L].forEach(function (L, side) {
    var P = L.map(function (p) { return [p[0] * b, p[1] * b]; }), x0 = side ? 12 : -72, w0 = 60;
    var tex = '<rect x="-80" y="-10" width="160" height="160" fill="url(#shv)" opacity=".7"/>' +
      Array.apply(null, Array(90)).map(function (_, i) { var px = x0 + rnd(i * 3 + side) * w0, py = -6 + rnd(i * 5 + side) * 146; return '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(.9 + rnd(i) * 1.2) + '" fill="#b44a44" opacity=".35"/>'; }).join('');
    // the bronchial tree inside the lung
    var hil = side ? [21, 52] : [-18, 52], d = side ? 1 : -1, tree = [[hil, [d * 34, 22], [d * 42, 6]], [hil, [d * 44, 40], [d * 58, 32]], [hil, [d * 44, 74], [d * 60, 80]], [hil, [d * 40, 100], [d * 54, 122]], [hil, [d * 30, 98], [d * 34, 124]], [[d * 34, 22], [d * 26, 4]], [[d * 44, 74], [d * 52, 98]], [[d * 40, 100], [d * 46, 130]]];
    tree.forEach(function (br, i) { tex += line(br, "#c9877f", i < 5 ? 2.6 : 1.6, ' opacity=".85"') + line(br, "#f4c9c0", i < 5 ? 1 : .6, ' opacity=".8"'); });
    if (sm) tex += '<rect x="-80" y="-10" width="160" height="160" fill="#5f5a54" opacity="' + f(.3 * sm) + '"/>' + Array.apply(null, Array(60)).map(function (_, i) { var px = x0 + rnd(i * 7 + side * 3) * w0, py = -4 + rnd(i * 11 + side) * 142 + Math.sin(t + i) * 1.5; return '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(.8 + rnd(i * 3) * 1.5) + '" fill="#3a3530" opacity="' + f(.8 * sm) + '"/>'; }).join('');
    out += shape(P, "url(#shlung)", 0) + clipTo(P, tex + '<path d="' + CR(P, true) + '" fill="#000" filter="url(#shsol)" opacity=".6"/>');
    out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
    // fissures: oblique on both lungs, horizontal on the right one
    out += line(side ? [[47, 136], [56, 100], [66, 56]] : [[-38, 124], [-56, 100], [-70, 74]], "#7a2c28", 1.4);
    if (!side) out += line([[-70, 74], [-46, 74], [-22, 78]], "#7a2c28", 1.2);
  });
  // trachea with its C-rings, the carina, the two main bronchi (the right one shorter and steeper)
  var tr = '<rect x="-6" y="' + f(trTop) + '" width="12" height="' + f(36 - trTop) + '" rx="4" fill="#e8c1b5" stroke="' + INK + '" stroke-width="1.5"/>';
  for (var i = trTop + 4; i < 32; i += 5.5) tr += '<path d="M-6 ' + f(i) + ' q6 2.6 12 0" stroke="#b78f84" stroke-width="1.8" fill="none"/>';
  tr += '<rect x="-4.6" y="' + f(trTop) + '" width="3" height="' + f(36 - trTop) + '" fill="#fff" opacity=".35"/>';
  var bR = [[0, 33], [-8, 41], [-18, 52]], bL = [[0, 33], [10, 39], [21, 52]];
  out += line(bR, INK, 9) + line(bL, INK, 9) + line(bR, "#e8c1b5", 6.4) + line(bL, "#e8c1b5", 6.4) + tr;
  if (sm) for (var p = 0; p < 7; p++) { var u = (t * .4 + p / 7) % 1; out += '<circle cx="' + f(Math.sin(p * 2) * 2) + '" cy="' + f(trTop + u * (34 - trTop)) + '" r="2" fill="#4a4540" opacity="' + f(sm * Math.sin(u * Math.PI)) + '"/>'; }
  if (o.chest) { // ribs over the lungs (front parts, up from the sternum then down the side), the sternum, the clavicles
    var ribs = ""; for (var r = 0; r < 9; r++) { var ry = 6 + r * 14.5, rw = Math.min(80, 58 + r * 4); [-1, 1].forEach(function (d) {
      var dd = 'M' + f(d * 8) + ' ' + f(ry + 6) + ' Q' + f(d * rw * .55) + ' ' + f(ry - 8) + ' ' + f(d * rw) + ' ' + f(ry + 6 + r * .8);
      ribs += '<path d="' + dd + '" stroke="' + INK + '" stroke-width="4.6" fill="none" opacity=".35" stroke-linecap="round"/><path d="' + dd + '" stroke="' + BONE + '" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>'; }); }
    out += clipTo(THORAX, ribs);
    out += '<path d="M-7 -8 L7 -8 L9 8 L4.5 12 L5 96 L0 112 L-5 96 L-4.5 12 L-9 8 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1" opacity=".22"/>' +
      '<path d="M-7 -8 L7 -8 L9 8 L4.5 12 L-4.5 12 L-9 8 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.2" opacity=".7"/>';
    [-1, 1].forEach(function (d) { var cd = 'M' + f(d * 7) + ' -9 C' + f(d * 26) + ' -2 ' + f(d * 46) + ' -20 ' + f(d * 76) + ' -15';
      out += '<path d="' + cd + '" stroke="' + INK + '" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="' + cd + '" stroke="' + BONE + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="' + cd + '" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8" transform="translate(0 -1.2)"/>'; }); }
  return place(x, y, s, out);
}

// ════════ MOLECULES: nicotine (a pyridine ring bonded to a methyl-pyrrolidine ring), carbon monoxide (C≡O), a tar
//   droplet and a cancer-causing PAH (benzo[a]pyrene: five fused rings) ══
function nicotine(x, y, s, rot) { var out = "", A = [], B = [], i;
  for (i = 0; i < 6; i++) A.push([Math.cos(i / 6 * Math.PI * 2 + Math.PI / 6) * 30 - 34, Math.sin(i / 6 * Math.PI * 2 + Math.PI / 6) * 30]);
  for (i = 0; i < 5; i++) B.push([Math.cos(i / 5 * Math.PI * 2 + Math.PI) * 26 + 40, Math.sin(i / 5 * Math.PI * 2 + Math.PI) * 26]);
  var bond = function (p, q) { return line([p, q], INK, 7) + line([p, q], "#d8d6d2", 4); };
  for (i = 0; i < 6; i++) out += bond(A[i], A[(i + 1) % 6]); for (i = 0; i < 5; i++) out += bond(B[i], B[(i + 1) % 5]);
  out += bond(A[0], B[0]) + bond(B[2], [B[2][0] + 18, B[2][1] - 26]);
  A.forEach(function (p, j) { out += ball(p[0], p[1], j === 3 ? 10 : 8.5, j === 3 ? "#4a6fd0" : "#3d3f46"); });
  B.forEach(function (p, j) { out += ball(p[0], p[1], j === 1 ? 10 : 8.5, j === 1 ? "#4a6fd0" : "#3d3f46"); });
  out += ball(B[2][0] + 18, B[2][1] - 26, 8, "#3d3f46");
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>'; }
function co(x, y, s, rot) { var out = line([[0, -5], [44, -5]], INK, 8) + line([[0, 5], [44, 5]], INK, 8) + line([[0, -5], [44, -5]], "#d8d6d2", 4) + line([[0, 5], [44, 5]], "#d8d6d2", 4) + ball(0, 0, 19, CO_C) + ball(46, 0, 17, CO_O);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>'; }
function tarDrop(x, y, s) { var P = [[0, -26], [12, -8], [18, 8], [10, 20], [0, 23], [-10, 20], [-18, 8], [-12, -8]];
  return place(x, y, s, solid(P, TAR, 2) + '<ellipse cx="-6" cy="2" rx="4" ry="7" fill="#fff" opacity=".55"/>' + '<path d="M0 -26 q-2 -14 4 -22" stroke="' + TAR + '" stroke-width="3" fill="none"/>'); }
function pah(x, y, s, rot) { var out = "", c = [[0, 0], [52, 0], [26, 45], [78, 45], [104, 0]];
  c.forEach(function (q, i) { var H = []; for (var k = 0; k < 6; k++) H.push([q[0] + Math.cos(k / 6 * Math.PI * 2 + Math.PI / 6) * 30, q[1] + Math.sin(k / 6 * Math.PI * 2 + Math.PI / 6) * 30]);
    out += '<path d="' + PL(H, true) + '" fill="#f3d8d0" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/><path d="' + PL(H, true) + '" fill="url(#shs)"/>' + '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="15" fill="none" stroke="' + RED + '" stroke-width="2" opacity=".7"/>'; });
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>'; }

// ════════ CAFE PROPS: the Egyptian «قهوة» chair (wood frame, woven straw seat), a round metal table, the tea glass on its
//   saucer with a spoon (from the tea-glass photo), a cigarette ══
function chair(x, y, s) { var out = "", W = 150, D = 46;
  // back legs and back with two slats (behind the sitter)
  out += solid([[-W / 2 + 6, -330], [-W / 2 + 22, -330], [-W / 2 + 22, 0], [-W / 2 + 6, 0]], "#8a5a30", 1.8) + solid([[W / 2 - 22, -330], [W / 2 - 6, -330], [W / 2 - 6, 0], [W / 2 - 22, 0]], "#8a5a30", 1.8);
  out += solid([[-W / 2 + 10, -318], [W / 2 - 10, -318], [W / 2 - 10, -296], [-W / 2 + 10, -296]], "#9a6838", 1.8) + solid([[-W / 2 + 10, -268], [W / 2 - 10, -268], [W / 2 - 10, -252], [-W / 2 + 10, -252]], "#9a6838", 1.8);
  // seat: woven straw (a trapezoid seen from slightly above), front rail, front legs
  var seat = [[-W / 2, -150], [W / 2, -150], [W / 2 + 14, -150 + D], [-W / 2 - 14, -150 + D]];
  var weave = ""; for (var i = -12; i < 14; i++) weave += '<path d="M' + (i * 12) + ' -152 L' + (i * 12 + 30) + ' ' + (-150 + D) + '" stroke="#b4904a" stroke-width="5"/><path d="M' + (i * 12) + ' -152 L' + (i * 12 - 30) + ' ' + (-150 + D) + '" stroke="#e3c27c" stroke-width="3.2" opacity=".8"/>';
  out += '<path d="' + PL(seat, true) + '" fill="#d6b066" stroke="' + INK + '" stroke-width="2"/>' + clipD(PL(seat, true), weave) + '<path d="' + PL(seat, true) + '" fill="url(#shv)"/>';
  out += solid([[-W / 2 - 16, -150 + D], [W / 2 + 16, -150 + D], [W / 2 + 16, -150 + D + 14], [-W / 2 - 16, -150 + D + 14]], "#8a5a30", 1.8);
  out += solid([[-W / 2 - 14, -150 + D + 12], [-W / 2 + 4, -150 + D + 12], [-W / 2 + 2, 26], [-W / 2 - 12, 26]], "#7a4a24", 1.8) + solid([[W / 2 - 4, -150 + D + 12], [W / 2 + 14, -150 + D + 12], [W / 2 + 12, 26], [W / 2 - 2, 26]], "#7a4a24", 1.8);
  out += solid([[-W / 2 - 4, -30], [W / 2 + 4, -30], [W / 2 + 4, -22], [-W / 2 - 4, -22]], "#7a4a24", 1.2);
  return place(x, y, s, out); }
function chairBack(x, y, s) { return chair(x, y, s); }
function teaGlass(x, y, s, o) { o = o || {}; var t = now(), out = shadow(0, 8, 64, 8, .25);
  // saucer
  out += '<path d="M-62 0 Q0 16 62 0 L54 -6 Q0 6 -54 -6 Z" fill="url(#shst)" stroke="' + INK + '" stroke-width="1.8"/>' + ell(0, -6, 54, 9, "#e9ecee", 1.6) + ell(0, -6, 30, 5, "#c9ced2", 1);
  // the glass: a tapered tumbler (wider at the top), tea inside, faceted glass
  var G0 = [[-26, -8], [26, -8], [34, -96], [-34, -96]], T = [[-26, -8], [26, -8], [32, -78], [-32, -78]];
  out += '<path d="' + PL(T, true) + '" fill="url(#shtea)" opacity=".92"/>' + ell(0, -78, 32, 5, "#c66a24", 1, ' opacity=".9"');
  for (var i = -3; i <= 3; i++) out += line([[i * 8, -10], [i * 10, -94]], "#ffffff", 1.2, ' opacity=".35"');
  out += '<path d="' + PL(G0, true) + '" fill="url(#shglass)" stroke="' + INK + '" stroke-width="2"/>' + ell(0, -96, 34, 6, "none", 2) + ell(0, -9, 26, 4, "none", 1.4);
  // spoon in the glass, steam
  out += line([[8, -70], [22, -118]], "#c9ced2", 4) + line([[8, -70], [22, -118]], INK, 1, ' opacity=".6"') + ell(24, -122, 5, 3, "#c9ced2", 1.4);
  out += wisp([[0, -100]], 60, { n: 2, op: .35, w: 8, drift: 8 });
  return place(x, y, s, out); }
function table(x, y, s) { var out = shadow(0, 210, 90, 10, .25);
  out += solid([[-8, 10], [8, 10], [10, 200], [-10, 200]], "#4a4a50", 1.6) + '<path d="M-60 206 Q0 214 60 206 L50 198 Q0 204 -50 198 Z" fill="#4a4a50" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<path d="M-110 0 Q0 26 110 0 L110 12 Q0 38 -110 12 Z" fill="#7a7f84" stroke="' + INK + '" stroke-width="1.8"/>' + ell(0, 0, 110, 18, "url(#shtray)", 2);
  return place(x, y, s, out); }
function cigarette(x, y, s, rot, o) { o = o || {}; var t = now(), out = "";
  var L = 210, burn = o.burn || 0, Lb = L * (1 - burn * .7);
  out += shadow(L / 2, 18, L / 2, 6, .2);
  out += '<rect x="0" y="-12" width="62" height="24" rx="4" fill="#d99a4a" stroke="' + INK + '" stroke-width="1.8"/>';
  for (var i = 0; i < 26; i++) out += '<circle cx="' + f(4 + rnd(i) * 54) + '" cy="' + f(-9 + rnd(i * 3) * 18) + '" r="1.2" fill="#8a5a20" opacity=".7"/>';
  out += '<rect x="62" y="-12" width="' + f(Lb - 62) + '" height="24" fill="#f7f5f0" stroke="' + INK + '" stroke-width="1.8"/>' + line([[66, -6], [Lb - 4, -6]], "#ffffff", 3) + line([[66, 7], [Lb - 4, 7]], "#d7d2c8", 3);
  out += '<path d="M' + f(Lb) + ' -12 q8 2 12 12 q-4 10 -12 12 Z" fill="#8a8580" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + f(Lb + 9) + '" cy="0" rx="5" ry="9" fill="url(#shember)"/>';
  out += '<rect x="0" y="-12" width="' + f(Lb) + '" height="24" fill="url(#shv)" opacity=".5"/>';
  out += '<g transform="rotate(' + f(-(rot || 0)) + ' ' + f(Lb + 10) + ' 0)">' + wisp([[Lb + 10, -6]], 110, { n: 2, op: .45, w: 7, drift: 10 }) + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>'; }

// ════════ CLOCK and THERMOMETER (shaded instruments) ══
function clock(x, y, r, o) { o = o || {}; var t = now(), out = shadow(4, r + 8, r * .9, 8, .2);
  out += '<circle cx="0" cy="0" r="' + f(r + 8) + '" fill="url(#shst)" stroke="' + INK + '" stroke-width="2.2"/><circle cx="0" cy="0" r="' + f(r) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.sweep) { var a1 = o.sweep * Math.PI * 2; out += '<path d="M0 0 L0 ' + f(-r + 4) + ' A' + f(r - 4) + ' ' + f(r - 4) + ' 0 ' + (o.sweep > .5 ? 1 : 0) + ' 1 ' + f(Math.sin(a1) * (r - 4)) + ' ' + f(-Math.cos(a1) * (r - 4)) + ' Z" fill="' + (o.col || ORANGE) + '" opacity=".28"/>'; }
  for (var i = 0; i < 60; i++) { var a = i / 60 * Math.PI * 2, L = i % 5 ? 4 : 9; out += '<path d="M' + f(Math.sin(a) * (r - 2)) + ' ' + f(-Math.cos(a) * (r - 2)) + ' L' + f(Math.sin(a) * (r - 2 - L)) + ' ' + f(-Math.cos(a) * (r - 2 - L)) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1 : 2.2) + '"/>'; }
  var hm = o.min == null ? t * 6 : o.min, ah = (o.hour == null ? 10 : o.hour) / 12 * Math.PI * 2 + hm / 720 * Math.PI * 2, am = hm / 60 * Math.PI * 2;
  out += line([[0, 0], [Math.sin(ah) * r * .5, -Math.cos(ah) * r * .5]], INK, 5) + line([[0, 0], [Math.sin(am) * r * .78, -Math.cos(am) * r * .78]], INK, 3) + '<circle r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<circle cx="0" cy="0" r="' + f(r + 8) + '" fill="url(#shs)"/>';
  return place(x, y, 1, out); }
function thermo(x, y, s, lvl, col) { var t = now(), h = 220, out = shadow(0, 30, 30, 6, .2);
  out += '<rect x="-13" y="' + f(-h) + '" width="26" height="' + f(h + 6) + '" rx="13" fill="#f4f6f7" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="12" r="24" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>';
  var lv = h * lvl + Math.sin(t * 2) * 2; out += '<rect x="-6" y="' + f(-lv) + '" width="12" height="' + f(lv + 10) + '" rx="6" fill="' + col + '"/>';
  for (var i = 1; i < 10; i++) out += '<path d="M13 ' + f(-i * 22) + ' h' + (i % 2 ? 8 : 14) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<circle cx="0" cy="12" r="24" fill="url(#shball)"/><rect x="-9" y="' + f(-h + 8) + '" width="5" height="' + f(h - 10) + '" rx="2.5" fill="#fff" opacity=".7"/>';
  return place(x, y, s, out); }

// ════════ THE SINK AND THE BAG (the analogy): a steel sink cut open at the front, water in it, a tied clear plastic bag
//   held under the water by a hand; the outside of the bag wet (drops, sheen), the tissues inside it dry and white ══
function sinkBag(x, y, s, o) { o = o || {}; var t = now(), out = "";
  // counter and the sink basin in section
  out += solid([[-300, -170], [300, -170], [300, -140], [-300, -140]], "#d9cfbf", 1.8);
  var basin = [[-250, -150], [250, -150], [240, 110], [200, 150], [-200, 150], [-240, 110]];
  out += '<path d="' + PL(basin, true) + '" fill="url(#shst)" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="' + PL([[-230, -140], [230, -140], [222, 100], [188, 134], [-188, 134], [-222, 100]], true) + '" fill="#e3e7ea" stroke="' + INK + '" stroke-width="1.6"/>';
  // faucet (gooseneck) on the left
  var fz = [[230, -170], [230, -250], [200, -290], [150, -290], [130, -260], [130, -238]];
  out += solid([[212, -170], [248, -170], [244, -184], [216, -184]], "#c9ced2", 1.6) + line(fz, INK, 16) + line(fz, "#c9ced2", 11) + line([[234, -190], [234, -246], [206, -282]], "#fff", 3) + solid([[250, -232], [276, -236], [278, -226], [250, -222]], "#c9ced2", 1.4);
  // water
  var wy = -70 + Math.sin(t * 2) * 2;
  var water = '<rect x="-240" y="' + f(wy) + '" width="480" height="240" fill="url(#shwat)"/>';
  out += clipD(PL([[-222, -140], [222, -140], [214, 100], [184, 128], [-184, 128], [-214, 100]], true), water + '<path d="M-230 ' + f(wy) + ' Q0 ' + f(wy + 8) + ' 230 ' + f(wy) + '" stroke="#fff" stroke-width="3" fill="none"/>');
  // the bag: a tied clear bag pushed under, its knot above the water, crinkles; inside folded tissues, dry
  var bag = [[-30, -150], [-50, -120], [-110, -60], [-140, 10], [-130, 80], [-80, 110], [0, 118], [80, 110], [130, 80], [140, 10], [110, -60], [50, -120], [30, -150]];
  out += clipTo(bag, '<rect x="-150" y="-60" width="300" height="190" fill="#fbf8f1"/>' +
    solid([[-90, 0], [70, -12], [96, 70], [-80, 88]], "#ffffff", 1.6) + solid([[-70, -26], [80, -38], [90, 10], [-80, 24]], "#f4f2ee", 1.6) +
    line([[-80, 40], [80, 30]], "#d8d4cc", 1.6) + line([[-76, 60], [86, 52]], "#d8d4cc", 1.6) +
    '<rect x="-150" y="' + f(wy) + '" width="300" height="200" fill="#8fc2cc" opacity=".15"/>');
  out += '<path d="' + CR(bag, true) + '" fill="#dfeef2" fill-opacity=".25" stroke="' + INK + '" stroke-width="2"/>';
  for (var c = 0; c < 9; c++) out += line([[(rnd(c) - .5) * 220, -40 + rnd(c * 3) * 130], [(rnd(c) - .5) * 220 + 30, -30 + rnd(c * 3) * 130]], "#ffffff", 2.4, ' opacity=".8"');
  // drops on the wet outside
  for (var d = 0; d < 14; d++) { var a = d / 14 * Math.PI * 2, dx = Math.cos(a) * 136, dy = 20 + Math.sin(a) * 92; if (dy > wy) out += '<circle cx="' + f(dx) + '" cy="' + f(dy) + '" r="4" fill="#bfe0e6" stroke="#3f7f8e" stroke-width="1.2"/><circle cx="' + f(dx - 1.2) + '" cy="' + f(dy - 1.2) + '" r="1.2" fill="#fff"/>'; }
  // knot and neck of the bag above the water
  out += solid([[-30, -150], [-14, -176], [-26, -200], [0, -188], [26, -200], [14, -176], [30, -150]], "#e7f1f3", 1.8);
  // a hand pressing the bag down (the person kit's hand)
  if (typeof PERSON !== "undefined" && PERSON.handTap) out += PERSON.handTap([40, -140], -100, 1.2, {});
  return place(x, y, s, out); }

return { DEFS: DEFS, f: f, rnd: rnd, now: now, CR: CR, PL: PL, line: line, solid: solid, shape: shape, vol: vol, clipTo: clipTo, hatchBand: hatchBand, place: place, shadow: shadow, ell: ell, ball: ball, lathe: lathe,
  vase: vase, shisha: shisha, coals: coals, wisp: wisp, cloud: cloud, hose: hose, mouthpiece: mouthpiece, bowlCut: bowlCut, bubbleCut: bubbleCut, bubbleSvg: bubbleSvg, lungs: lungs,
  nicotine: nicotine, co: co, tarDrop: tarDrop, pah: pah, chair: chair, teaGlass: teaGlass, table: table, cigarette: cigarette, clock: clock, thermo: thermo, sinkBag: sinkBag,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, YEL: YEL, NIC: NIC, TAR: TAR } };
})();
