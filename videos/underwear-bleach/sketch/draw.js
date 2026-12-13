/* «البقعة البرتقالي» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real
   shapes from reference photos (refs/SOURCES.md):
     brief()      a woman's cotton brief, flat from the front (traced from a flat-lay photo)
     briefIn()    the same brief spread open, inside up: back panel, the gusset liner with its seams, the front panel; the patch
     knit()       single-jersey cotton knit close up (columns of V stitches, each yarn plied from fibres), bleaching from a centre
     dyeFibre()   one cotton fibre with the black dye on it: navy, red and yellow dye molecules; acid breaks the navy ones
     repro()      the uterus, tubes, ovaries, cervix and vagina from the front (after a labelled medical diagram)
     wallCut()    the vaginal wall in section (after an H&E slide): basal, intermediate and surface cells full of glycogen,
                  cells shedding into the canal, lactobacilli eating the glycogen and giving off lactic acid; bad bugs kept out
     lacto()      lactobacilli close up: long rods in chains, Gram-violet
     yogurt()     a yogurt cup with a spoon (after a product photo)
     bleachJug()  a gallon bleach jug (after a photo)
     dog()        a dog in profile (traced from a photo)
     phScale(), phDial()  the pH scale (flat chart) and a gauge
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var UB = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#6d6a64";
var CLOTH = "#2a292f", CLOTHD = "#17161b", CLOTHL = "#4c4b55", RUST = "#b7642c", RUSTL = "#dc9a5a", RUSTD = "#7c3f22",
    FLESH = "#e59a8f", FLESHD = "#c4685f", FLESHL = "#f5c4b8", MUS = "#cf6f66", MUSD = "#a94c46", OVA = "#f0c98a", OVAD = "#cf9f58",
    GLY = "#c4508e", CELL = "#f3d3d6", CELLD = "#dcaab0", NUC = "#6a3f7a", LAM = "#f0b9b9", VIO = "#7a5a9a", VIOD = "#553c74", VIOL = "#a688c2",
    BAD = "#8a8f72", BADD = "#5f644a", YEAST = "#d8c98f", YEASTD = "#a8975c", ACID = "#e3a33b", PLAST = "#f4f4f1", PLASTD = "#c9cac6";
var DEFS = '<defs><pattern id="ubh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="ubhw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#fff" stroke-width="1" opacity=".16"/></pattern>' +
  '<radialGradient id="ubv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="ubs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".24"/></radialGradient>' +
  '<radialGradient id="ubdark" cx=".5" cy=".5" r=".72" fx=".3" fy=".24"><stop offset="0" stop-color="#8d8a98" stop-opacity=".55"/><stop offset=".4" stop-color="#8d8a98" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>' +
  '<radialGradient id="ubin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="ubpatch" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e3a466"/><stop offset=".45" stop-color="#c97a3c"/><stop offset=".75" stop-color="#9a522b"/><stop offset="1" stop-color="#3a2a24" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="ubph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8382f"/><stop offset=".14" stop-color="#e0683a"/><stop offset=".28" stop-color="#ecaa3e"/><stop offset=".42" stop-color="#d9d24a"/><stop offset=".5" stop-color="#8fbf4e"/><stop offset=".62" stop-color="#4c9e6a"/><stop offset=".78" stop-color="#3b7d9e"/><stop offset=".9" stop-color="#3f4f9a"/><stop offset="1" stop-color="#5a3c8a"/></linearGradient>' +
  '<linearGradient id="ubplast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dad6"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".6" stop-color="#eeeeea"/><stop offset="1" stop-color="#b9bab5"/></linearGradient>' +
  '<linearGradient id="ubcup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d6e0"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".65" stop-color="#e9eef2"/><stop offset="1" stop-color="#a9b8c4"/></linearGradient>' +
  '<linearGradient id="ubmet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa3a9"/><stop offset=".35" stop-color="#f2f4f5"/><stop offset=".6" stop-color="#c6ccd0"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<filter id="ubsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="ubsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="ubsoft8"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="ubblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function mixC(a, b, k) { k = clamp(k); var A = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), B = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
  return "#" + A.map(function (v, i) { var c = Math.round(lerp(v, B[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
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
function clipTo(pts, inner) { var id = "ubc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "ubc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op, pat) { return '<path d="' + CR(pts, false) + '" stroke="url(#' + (pat || 'ubh') + ')" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'ubv') + ')" stroke="none"/>' + (id === 'ubin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ubsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function circ(n, cx, cy, rx, ry, j, seed, rot) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2 + (rot || 0), r = 1 + (rnd(seed + i * 3.3) - .5) * (j || 0); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; }
function T(txt, x, y, sz, col, w, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\',\'Noto Sans\';fill:' + (col || INK) + '">' + txt + '</text>'; }
// a rod (bacterium, molecule bond…) from a to b, round ends, solid
function rod(a, b, w, fill, light, sw) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2;
  var d = 'M' + f(a[0] + nx) + ' ' + f(a[1] + ny) + ' L' + f(b[0] + nx) + ' ' + f(b[1] + ny) + ' A' + f(w / 2) + ' ' + f(w / 2) + ' 0 0 0 ' + f(b[0] - nx) + ' ' + f(b[1] - ny) + ' L' + f(a[0] - nx) + ' ' + f(a[1] - ny) + ' A' + f(w / 2) + ' ' + f(w / 2) + ' 0 0 0 ' + f(a[0] + nx) + ' ' + f(a[1] + ny) + ' Z';
  return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.4 : sw) + '"/>' + '<path d="' + d + '" fill="url(#ubv)"/>' +
    '<path d="M' + f(a[0] + nx * .45 - dx / L * -w * .1) + ' ' + f(a[1] + ny * .45) + ' L' + f(b[0] + nx * .45) + ' ' + f(b[1] + ny * .45) + '" stroke="' + (light || '#fff') + '" stroke-width="' + f(w * .18) + '" stroke-linecap="round" opacity=".55"/>'; }
function sphere(cx, cy, r, fill, sw) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.2 : sw) + '"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="url(#ubv)"/><circle cx="' + f(cx - r * .35) + '" cy="' + f(cy - r * .38) + '" r="' + f(r * .22) + '" fill="#fff" opacity=".7"/>'; }
function drop(cx, cy, r, fill, sw) { var p = 'M' + f(cx) + ' ' + f(cy - r * 1.7) + ' C' + f(cx + r * .3) + ' ' + f(cy - r) + ' ' + f(cx + r) + ' ' + f(cy - r * .3) + ' ' + f(cx + r) + ' ' + f(cy + r * .2) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx - r) + ' ' + f(cy + r * .2) + ' C' + f(cx - r) + ' ' + f(cy - r * .3) + ' ' + f(cx - r * .3) + ' ' + f(cy - r) + ' ' + f(cx) + ' ' + f(cy - r * 1.7) + ' Z';
  return '<path d="' + p + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.4 : sw) + '"/><path d="' + p + '" fill="url(#ubv)"/><ellipse cx="' + f(cx - r * .35) + '" cy="' + f(cy - r * .1) + '" rx="' + f(r * .18) + '" ry="' + f(r * .35) + '" fill="#fff" opacity=".75"/>'; }

// ═══════════ 1. THE BRIEF, flat from the front (outline traced from a flat-lay photo, refs/trace/brief.json) ═══════════
// local box -200..200 × -150..150: waistband at the top, the leg openings sweep in to the crotch at the bottom.
var BRIEF = [[-185, -150], [-191, -135], [-195, -119], [-197, -103], [-196, -86], [-198, -69], [-188, -56], [-178, -43], [-168, -30], [-158, -16], [-148, -3], [-139, 11], [-131, 25], [-123, 39], [-114, 52], [-106, 67], [-98, 81], [-89, 94], [-81, 108], [-73, 122], [-68, 138], [-55, 145], [-39, 147], [-22, 148], [-5, 149], [12, 149], [30, 150], [47, 150], [62, 146], [70, 132], [81, 119], [90, 106], [99, 92], [107, 78], [117, 64], [126, 51], [136, 38], [145, 24], [155, 11], [164, -3], [172, -17], [181, -31], [189, -45], [192, -61], [195, -77], [198, -93], [198, -111], [198, -128], [191, -140], [173, -140], [139, -140], [104, -139], [70, -138], [36, -137], [1, -137], [-34, -138], [-68, -140], [-101, -143], [-135, -146], [-168, -149]];
function fabricLines(x0, x1, y0, y1, step, col, op) { var s = ""; for (var x = x0; x <= x1; x += step) s += '<path d="M' + f(x) + ' ' + y0 + ' Q' + f(x + 3) + ' ' + f((y0 + y1) / 2) + ' ' + f(x) + ' ' + y1 + '" stroke="' + col + '" stroke-width=".8" opacity="' + (op || .35) + '"/>'; return s; }
function brief(x, y, s, o) {
  o = o || {}; var out = "", P = BRIEF;
  out += '<ellipse cx="8" cy="160" rx="190" ry="16" fill="#2a2016" opacity=".16" filter="url(#ubsoft8)"/>';
  var body = clipTo(P, '<rect x="-210" y="-160" width="420" height="320" fill="' + CLOTH + '"/>' + fabricLines(-200, 200, -150, 160, 5, CLOTHL, .35) +
    // soft folds: a light ridge and a shade valley across the front panel
    line([[-150, -60], [-60, -20], [40, -40], [150, -70]], "#6a6874", 10, ' opacity=".35" filter="url(#ubsoft)"') + line([[-120, 0], [-20, 40], [110, 10]], "#000", 12, ' opacity=".35" filter="url(#ubsoft)"') +
    // the front crotch seam (the gusset is sewn in behind it)
    line([[-62, 96], [0, 104], [62, 96]], CLOTHD, 2.2) + line([[-62, 101], [0, 109], [62, 101]], "#5a5964", .9, ' stroke-dasharray="3 3"') +
    (o.patch ? '<ellipse cx="0" cy="128" rx="' + f(38 * o.patch) + '" ry="' + f(16 * o.patch) + '" fill="url(#ubpatch)" opacity=".85"/>' : '') +
    hatchBand([[200, -120], [160, 0], [80, 140]], 26, .7, 'ubhw'));
  out += body + vol(P, 'ubdark');
  // the waistband: a band of ribbed elastic with a stitch line under it
  var WB = [[-185, -150], [-100, -143], [0, -137], [100, -139], [198, -140], [197, -112], [100, -112], [0, -110], [-100, -115], [-196, -122]];
  out += solid(WB, "#232228", 1.8, 'ubdark') + clipTo(WB, fabricLines(-196, 198, -150, -108, 3.2, "#57565f", .5)) + line([[-194, -108], [0, -104], [196, -107]], "#6b6a74", 1, ' stroke-dasharray="4 3"');
  // the leg bindings: a narrow turned edge along each leg opening with a double stitch
  var LL = P.slice(6, 21), LR = P.slice(29, 43);
  [LL, LR].forEach(function (L, i) { var dx = i ? -7 : 7; out += line(L.map(function (p) { return [p[0] + dx, p[1] - 3]; }), "#6b6a74", 1, ' stroke-dasharray="4 3"') + line(L.map(function (p) { return [p[0] + dx * 1.7, p[1] - 5]; }), "#6b6a74", .9, ' stroke-dasharray="4 3"'); });
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  return place(x, y, s, out);
}

// ═══════════ 2. THE BRIEF SPREAD OPEN, INSIDE UP (how the patch is really seen) ═══════════
// local -210..210 × -290..290: the back panel (top, waistband at the top edge), the narrow gusset liner sewn across the
// middle, the front panel (bottom, waistband at the bottom edge). o.patch 0..1 grows the bleached patch on the liner;
// o.wet 0..1 shows drops of discharge on the liner; o.zoom adds no outline change (the caller scales).
var SPREAD = [[-205, -282], [-100, -292], [0, -296], [100, -292], [205, -282], [198, -230], [170, -170], [125, -110], [82, -60], [66, -10], [66, 50], [78, 100], [118, 150], [162, 200], [188, 250], [192, 282], [100, 288], [0, 290], [-100, 288], [-192, 282], [-188, 250], [-162, 200], [-118, 150], [-78, 100], [-66, 50], [-66, -10], [-82, -60], [-125, -110], [-170, -170], [-198, -230]];
var GUSSET = [[-72, -70], [-36, -84], [0, -88], [36, -84], [72, -70], [64, -20], [62, 40], [70, 96], [36, 112], [0, 116], [-36, 112], [-70, 96], [-62, 40], [-64, -20]];
function patchPts(k, seed) { var p = []; for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2, r = 1 + .22 * Math.sin(a * 3 + seed) + .14 * (rnd(seed + i) - .5); p.push([Math.cos(a) * 46 * k * r, 12 + Math.sin(a) * 84 * k * r]); } return p; }
function briefIn(x, y, s, o) {
  o = o || {}; var out = "", k = o.patch == null ? 1 : o.patch, t = now();
  out += '<ellipse cx="10" cy="300" rx="200" ry="18" fill="#2a2016" opacity=".16" filter="url(#ubsoft8)"/>';
  var inner = '<rect x="-220" y="-300" width="440" height="600" fill="#26252b"/>' + fabricLines(-215, 215, -300, 300, 5, CLOTHL, .3) +
    // gentle folds of the spread cloth
    line([[-180, -200], [-60, -150], [60, -170], [180, -210]], "#62606b", 14, ' opacity=".3" filter="url(#ubsoft)"') + line([[-170, 220], [-50, 180], [80, 200], [170, 240]], "#000", 14, ' opacity=".35" filter="url(#ubsoft)"');
  out += clipTo(SPREAD, inner) + vol(SPREAD, 'ubdark');
  // the gusset liner: a separate layer of cotton, a shade lighter, its two curved seams with overlock stitching
  var gl = '<rect x="-80" y="-95" width="160" height="220" fill="#302f36"/>' + fabricLines(-80, 80, -95, 125, 4, "#5c5b66", .35);
  if (k > 0) {
    var PP = patchPts(k, 2.3), PO = patchPts(k * 1.25, 4.1);
    gl += '<path d="' + CR(PO, true) + '" fill="' + RUSTD + '" opacity=".55" filter="url(#ubsoft8)"/>';     // the rusty halo where it fades into black
    gl += '<path d="' + CR(PP, true) + '" fill="url(#ubpatch)" filter="url(#ubsoft)"/>';
    // a tide line at the edge (where the liquid stopped and dried) and mottled darker flecks, fibre streaks inside
    gl += '<path d="' + CR(PP.map(function (p) { return [p[0] * 1.02, 12 + (p[1] - 12) * 1.02]; }), true) + '" fill="none" stroke="#6b3a20" stroke-width="2.4" opacity="' + f(.6 * k) + '"/>';
    for (var i = 0; i < 70; i++) { var a = rnd(i * 3.7) * 6.28, r = Math.sqrt(rnd(i * 5.1)) * .9; gl += ell(Math.cos(a) * 36 * k * r, 12 + Math.sin(a) * 66 * k * r, 1.2 + rnd(i) * 2.4, .8 + rnd(i * 2) * 1.2, i % 3 ? "#8a4a26" : "#f0b87e", 0, ' opacity="' + f(.45 * k) + '"'); }
    gl += fabricLines(-40 * k, 40 * k, 12 - 70 * k, 12 + 70 * k, 4, "#f3c08a", .22 * k);
  }
  if (o.wet) for (i = 0; i < 6; i++) { var px = (rnd(i * 9) - .5) * 60, py = -20 + rnd(i * 4) * 90; gl += G("", drop(px, py + Math.sin(t * 1.5 + i) * 1.5, 6 + rnd(i) * 3, "#f4f0e2", 1), clamp(o.wet * 1.4 - i * .1)); }
  out += clipTo(GUSSET, gl) + vol(GUSSET, 'ubdark') + '<path d="' + CR(GUSSET, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  out += line([[-70, -64], [0, -80], [70, -64]], "#7a7984", 1, ' stroke-dasharray="3 2.5"') + line([[-66, 90], [0, 108], [66, 90]], "#7a7984", 1, ' stroke-dasharray="3 2.5"');
  // the waistbands (top = back, bottom = front), ribbed, with their stitch line
  var WT = [[-205, -282], [0, -296], [205, -282], [203, -252], [0, -266], [-203, -252]], WBm = [[-192, 282], [0, 290], [192, 282], [190, 252], [0, 260], [-190, 252]];
  [WT, WBm].forEach(function (W, i) { out += solid(W, "#212026", 1.8, 'ubdark') + clipTo(W, fabricLines(-210, 210, -300, 300, 3.2, "#57565f", .5)) + line(i ? [[-188, 248], [0, 255], [188, 248]] : [[-200, -248], [0, -262], [200, -248]], "#6b6a74", 1, ' stroke-dasharray="4 3"'); });
  // the care label sewn inside the back waistband, and the two side seams of the back panel
  out += G('rotate(-3 0 -240)', solid([[-22, -256], [22, -256], [24, -204], [-20, -206]], '#f3efe4', 1.4, 'ubs') + line([[-12, -236], [12, -236]], MUTE, 1.2) + line([[-12, -226], [8, -226]], MUTE, 1.2) + line([[-12, -216], [12, -216]], MUTE, 1.2));
  out += line([[-200, -250], [-196, -228]], '#6b6a74', 1.4) + line([[200, -250], [196, -228]], '#6b6a74', 1.4);
  // the leg bindings
  var L1 = SPREAD.slice(5, 15), L2 = SPREAD.slice(20, 30);
  [L1, L2].forEach(function (L, i) { var dx = i ? 7 : -7; out += line(L.map(function (p) { return [p[0] + dx, p[1]]; }), "#6b6a74", 1, ' stroke-dasharray="4 3"'); });
  out += hatchBand([[205, -260], [150, -150], [80, -40], [80, 100], [180, 260]], 22, .55, 'ubhw');
  out += '<path d="' + CR(SPREAD, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  return place(x, y, s, out);
}

// ═══════════ 3. SINGLE-JERSEY COTTON KNIT, CLOSE UP (after a macro photo of a knit) ═══════════
// columns (wales) of V-shaped stitches; each leg is a plied yarn with its twist and fuzz. o.bleach 0..1 grows an orange
// zone from o.at [x,y] (local); o.cols, o.rows. Local box about -300..300 × -380..380.
function knit(x, y, s, o) {
  o = o || {}; var out = "", cw = 64, rh = 46, cols = o.cols || 11, rows = o.rows || 18, b = o.bleach || 0, c0 = o.at || [0, 0], R = 420 * b, t = now();
  out += '<rect x="-360" y="-440" width="720" height="880" fill="#141317"/>';
  for (var r = -1; r < rows; r++) for (var c = 0; c < cols; c++) {
    var cx = -((cols - 1) / 2) * cw + c * cw + (r % 2 ? 0 : 0), cy = -((rows - 1) / 2) * rh + r * rh;
    var d = Math.hypot(cx - c0[0], (cy - c0[1]) * .8), w = R > 0 ? clamp((R - d) / 140) : 0, wob = rnd(r * 31 + c) * 25;
    var base = mixC("#2c2b31", "#c27a3c", w * (.85 + rnd(r * 7 + c) * .15)), lite = mixC("#5c5a66", "#f0b277", w), dark = mixC("#0e0d11", "#7a3f20", w);
    for (var side = -1; side <= 1; side += 2) {
      var a = side * .42, L = rh * 1.42, ww = cw * .44, px = cx + side * cw * .22, py = cy;
      var pts = [[0, -L / 2], [ww * .55, -L * .3], [ww * .5, L * .25], [0, L / 2], [-ww * .5, L * .25], [-ww * .55, -L * .3]];
      var leg = '<path d="' + CR(pts, true, .9) + '" fill="' + base + '" stroke="' + dark + '" stroke-width="1.6"/>';
      // the ply twist: slanted strands across the yarn, a lit ridge, and loose fibre ends (fuzz)
      var tw = ""; for (var j = -4; j <= 4; j++) tw += '<path d="M' + f(-ww * .5) + ' ' + f(j * 9 - 6) + ' Q0 ' + f(j * 9 + 2) + ' ' + f(ww * .5) + ' ' + f(j * 9 + 7) + '" stroke="' + dark + '" stroke-width="1.3" opacity=".55" fill="none"/>';
      tw += '<path d="M' + f(-ww * .15) + ' ' + f(-L * .38) + ' Q' + f(-ww * .28) + ' 0 ' + f(-ww * .12) + ' ' + f(L * .36) + '" stroke="' + lite + '" stroke-width="4" opacity=".55" fill="none" stroke-linecap="round"/>';
      for (j = 0; j < 3; j++) { var fx = (rnd(r * 13 + c * 5 + j + side) - .5) * ww, fy = (rnd(r * 3 + c * 11 + j) - .5) * L; tw += '<path d="M' + f(fx) + ' ' + f(fy) + ' q' + f(6 + j * 2) + ' ' + f(-4 - j) + ' ' + f(12 + j * 3) + ' ' + f(-2) + '" stroke="' + lite + '" stroke-width=".8" fill="none" opacity=".6"/>'; }
      out += G('translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(a * 57.3) + ')', leg + clipD(CR(pts, true, .9), tw) + '<path d="' + CR(pts, true, .9) + '" fill="url(#ubv)" opacity=".6"/>');
    }
  }
  // the glow of the bleach front: a soft warm haze over the orange zone
  if (b > 0) out += '<ellipse cx="' + f(c0[0]) + '" cy="' + f(c0[1]) + '" rx="' + f(R * .9) + '" ry="' + f(R * 1.1) + '" fill="#f6b46c" opacity=".12" filter="url(#ubsoft8)"/>';
  return place(x, y, s, out);
}

// ═══════════ 4. ONE COTTON FIBRE WITH ITS BLACK DYE (structure after textbook cotton fibre micrographs) ═══════════
// a flat, twisted ribbon (cotton's natural convolutions) with dye molecules bound along it: navy, red and yellow together
// read as black. o.k 0..1: acid ions arrive and the navy molecules break off and fade, leaving red + yellow = orange.
// local -300..300 × -120..120
function dyeFibre(x, y, s, o) {
  o = o || {}; var k = o.k || 0, t = now(), out = "";
  // the ribbon: an outline that narrows at each twist
  var top = [], bot = []; for (var i = 0; i <= 24; i++) { var xx = -300 + i * 25, w = 46 + 26 * Math.cos(i * .78); top.push([xx, -w + 6 * Math.sin(i * .5)]); bot.push([xx, w + 6 * Math.sin(i * .5)]); }
  var RB = top.concat(bot.reverse());
  out += solid(RB, "#f1e7cf", 2.2, 'ubs');
  for (i = 0; i < 24; i++) { var xt = -300 + (i + .5) * 25; if (Math.cos((i + .5) * .78) < -.6) out += line([[xt - 8, -20], [xt + 8, 20]], "#b9a987", 1.6); }   // the twist lines
  out += line(top.map(function (p) { return [p[0], p[1] + 10]; }), "#fff", 3, ' opacity=".6"') + hatchBand(bot.slice().reverse().map(function (p) { return [p[0], p[1] - 9]; }), 14, .6);
  // the dye molecules: each a small cluster of rings with a tail bound to the fibre
  var DY = ["#2b3f8f", "#b2352f", "#e0a92a"];
  for (i = 0; i < 27; i++) {
    var type = i % 3, mx = -280 + i * 21 + (rnd(i) - .5) * 8, my = (rnd(i * 3) - .5) * 60, isB = type === 0, gone = isB ? clamp(k * 1.6 - rnd(i * 7) * .6) : 0;
    var lift = gone * (60 + rnd(i) * 70), ox = mx + gone * (rnd(i * 2) - .5) * 60, oy = my - lift;
    var mol = sphere(ox - 6, oy, 6.5, DY[type], 1) + sphere(ox + 6, oy - 3, 6.5, DY[type], 1) + (gone > .3 ? "" : line([[ox, oy + 4], [mx, my + 10]], DY[type], 1.6));
    if (gone > .2) mol = G('translate(' + f(ox) + ' ' + f(oy) + ') rotate(' + f(gone * 70) + ') translate(' + f(-ox) + ' ' + f(-oy) + ')', sphere(ox - 9 * gone - 6, oy, 6.5, "#7f8ab5", 1) + sphere(ox + 9 * gone + 6, oy - 3, 5, "#9aa2c4", 1));
    out += G("", mol, 1 - gone * .75);
  }
  // the acid: small H⁺ ions raining in
  if (k > 0) for (i = 0; i < 14; i++) { var p = (t * .5 + i / 14) % 1, hx = -270 + i * 40 + 10 * Math.sin(t + i), hy = -180 + p * 150;
    out += G("", sphere(hx, hy, 9, ACID, 1.2) + T("+", hx + 11, hy - 8, 14, INK, 800), clamp(k * 2) * (p < .15 ? p / .15 : p > .85 ? (1 - p) / .15 : 1)); }
  return place(x, y, s, out);
}
// a swatch of mixed colours: three dye discs merging into the colour they make (for «navy+red+yellow = black»)
function swatch(x, y, s, o) { o = o || {}; var out = "", noB = o.noBlue || 0;
  var col = mixC("#1f1d22", "#c27a3c", noB);
  out += solid(circ(24, 0, 0, 58, 58, .05, 5), col, 2.2, 'ubdark');
  return place(x, y, s, out); }

// ═══════════ 5. THE FEMALE REPRODUCTIVE ORGANS FROM THE FRONT (after a labelled medical diagram, refs/trace/repro-grid.png) ═══════════
// local box about -260..260 × -200..260. o.hl: "vagina" | "ovary" | "cervix" | "uterus" (that part takes the colour, the
// rest dims a little); o.est 0..1 sends estrogen dots from the ovaries down to the vaginal wall.
function repro(x, y, s, o) {
  o = o || {}; var out = "", t = now(), hl = o.hl || "", br = Math.sin(t * 1.1) * 1.2;
  // the uterus body (myometrium) with the fundus on top, narrowing to the cervix
  var UT = [[-110, -150], [-60, -176], [0, -182], [60, -176], [110, -150], [118, -110], [104, -50], [78, 10], [56, 56], [-56, 56], [-78, 10], [-104, -50], [-118, -110]].map(function (p) { return [p[0] * (1 + br * .004), p[1]]; });
  // the tubes: from the top corners, arching out to the fimbriae over the ovaries
  [-1, 1].forEach(function (sd) {
    var TU = [[sd * 108, -146], [sd * 160, -156], [sd * 210, -150], [sd * 250, -126], [sd * 262, -92]];
    out += line(TU, INK, 22) + line(TU, MUS, 18) + line(TU.map(function (p) { return [p[0], p[1] - 4]; }), FLESHL, 4, ' opacity=".7"');
    // fimbriae: finger-like fringe at the open end
    for (var i = 0; i < 7; i++) { var a = (sd > 0 ? 1.2 : Math.PI - 1.2) + (i - 3) * .28 * sd, bx = sd * 262, by = -92; out += rod([bx, by], [bx + Math.cos(a) * 34, by + Math.sin(a) * 34], 9, MUS, FLESHL, 1.2); }
    // the ovary with follicles, hung on its ligament
    out += line([[sd * 104, -100], [sd * 150, -82], [sd * 186, -70]], OVAD, 6, ' opacity=".8"');
    var OV = circ(20, sd * 216, -52, 48, 32, .12, sd > 0 ? 3 : 9, .3 * sd);
    out += solid(OV, hl === "ovary" ? "#f3b766" : OVA, 2, 'ubv');
    for (i = 0; i < 6; i++) out += '<circle cx="' + f(sd * 216 + (rnd(i * 3 + sd) - .5) * 56) + '" cy="' + f(-52 + (rnd(i * 5 + sd) - .5) * 34) + '" r="' + f(4 + rnd(i) * 6) + '" fill="#f7dfb0" stroke="' + OVAD + '" stroke-width="1"/>';
  });
  out += solid(UT, hl === "uterus" ? "#e07f74" : MUS, 2.4);
  // the endometrium lining and the triangular cavity inside
  out += shape([[-70, -140], [0, -150], [70, -140], [30, -40], [8, 30], [-8, 30], [-30, -40]], "#efa59b", 1.4) + shape([[-50, -132], [0, -138], [50, -132], [14, -50], [3, 20], [-3, 20], [-14, -50]], "#f6cfc7", 1.2);
  for (var i = 0; i < 9; i++) out += line([[-100 + i * 6, -120 + i * 18], [-80 + i * 8, -110 + i * 18]], MUSD, 1.2, ' opacity=".5"') + line([[100 - i * 6, -120 + i * 18], [80 - i * 8, -110 + i * 18]], MUSD, 1.2, ' opacity=".5"');
  out += hatchBand([[112, -120], [96, -40], [60, 40]], 14, .7);
  // the cervix: a firm neck with its canal, bulging a little into the top of the vagina
  var CX = [[-56, 50], [56, 50], [52, 100], [40, 122], [-40, 122], [-52, 100]];
  out += solid(CX, hl === "cervix" ? "#e07f74" : "#d97b72", 2) + line([[0, 52], [0, 114]], "#8c3f3a", 3) + ell(0, 118, 9, 4, "#8c3f3a");
  // the vagina: a muscular tube with its folds (rugae), cut open so the wall shows
  var VG = [[-64, 104], [64, 104], [70, 160], [74, 220], [70, 262], [-70, 262], [-74, 220], [-70, 160]];
  var vcol = hl === "vagina" ? "#e2685f" : "#c9564f";
  out += solid(VG, vcol, 2.4);
  var vin = ""; for (i = 0; i < 12; i++) { var yy = 126 + i * 11.5; vin += line([[-50, yy + 3], [-20, yy - 1], [20, yy - 1], [50, yy + 3]], "#8e2f2b", 2.4, ' opacity=".7"') + line([[-46, yy + 7], [0, yy + 4], [46, yy + 7]], "#f19a90", 1.6, ' opacity=".7"'); }
  out += clipTo([[-50, 116], [50, 116], [54, 262], [-54, 262]], '<rect x="-60" y="110" width="120" height="160" fill="#b2433d"/>' + vin) + line([[-50, 116], [-54, 262]], INK, 1.4) + line([[50, 116], [54, 262]], INK, 1.4);
  if (hl === "vagina") out += '<path d="' + CR(VG, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(.5 + .3 * Math.sin(t * 3)) + '"/>';
  if (o.est) for (i = 0; i < 16; i++) { var sd = i % 2 ? 1 : -1, p = (t * .35 + i / 16) % 1, ex = lerp(sd * 216, sd * 62, p) + 10 * Math.sin(p * 6 + i), ey = lerp(-52, 180, p * p); out += G("", sphere(ex, ey, 6, "#e7a0c8", 1), clamp(o.est) * (p < .1 ? p * 10 : p > .9 ? (1 - p) * 10 : 1)); }
  return place(x, y, s, out);
}

// ═══════════ 6. THE VAGINAL WALL IN SECTION (after an H&E slide of vaginal mucosa, img/histo.jpg) ═══════════
// stratified squamous epithelium: small dark basal cells on the bottom row, big pale intermediate cells packed with
// glycogen (magenta granules), flat surface cells shedding into the canal above; the lamina propria below with vessels.
// local -300..300 × -380..380 (the canal is the top half). o.gly 0..1 granules; o.shed 0..1 cells peel off and burst;
// o.bact 0..1 lactobacilli appear and eat; o.acid 0..1 lactic acid drops rise; o.bad 0..1 bad bugs come in and are pushed back.
function wallCut(x, y, s, o) {
  o = o || {}; var out = "", t = now(), gly = o.gly == null ? 1 : o.gly;
  out += '<rect x="-320" y="-400" width="640" height="800" fill="#f4ece0"/>';            // the canal: a pale fluid
  for (var i = 0; i < 26; i++) out += ell(-300 + rnd(i * 3) * 600, -380 + ((rnd(i * 5) * 400 + t * 6 * (1 + rnd(i))) % 400), 2 + rnd(i) * 2, 2 + rnd(i) * 2, "#d9cdb8", 0, ' opacity=".6"');
  // the lamina propria: loose pink connective tissue, wavy fibres and small vessels
  var LP = '<rect x="-320" y="150" width="640" height="260" fill="' + LAM + '"/>';
  for (i = 0; i < 22; i++) LP += line([[-320, 170 + i * 11], [-160, 178 + i * 11 + 6 * Math.sin(i)], [0, 168 + i * 11], [160, 176 + i * 11], [320, 170 + i * 11]], "#d98e95", 1.3, ' opacity=".6"');
  for (i = 0; i < 5; i++) { var vx = -240 + i * 120, vy = 260 + (i % 2) * 60; LP += solid(circ(14, vx, vy, 22, 13, .1, i), "#f6d2cf", 1.4) + ell(vx, vy, 14, 7, "#c0392b", 1) + ell(vx - 4, vy - 2, 4, 2, "#e46a5c"); }
  out += LP + hatchBand([[-320, 380], [320, 380]], 40, .5);
  // the epithelium: rows of cells from the wavy basement line (bottom) to the surface (top)
  var base = function (xx) { return 150 + 18 * Math.sin(xx / 70); };
  var rowsY = [0, 1, 2, 3, 4, 5, 6];
  for (var r = 0; r < 7; r++) {
    var hgt = r === 0 ? 22 : r < 5 ? 40 : 18, wdt = r === 0 ? 30 : r < 5 ? 64 : 92;
    var yb = 150 - (r === 0 ? 0 : 22 + (Math.min(r, 5) - 1) * 40 + (r > 5 ? 18 : 0)) - hgt / 2 - 4;
    var n = Math.ceil(640 / wdt) + 2;
    for (var c = 0; c < n; c++) {
      var cx = -340 + c * wdt + (r % 2 ? wdt / 2 : 0) + (rnd(r * 17 + c) - .5) * 6, cy = yb + base(cx) - 150 + (rnd(r * 5 + c) - .5) * 4;
      var shed = 0; if (r >= 5 && o.shed) { shed = clamp(o.shed * 2 - rnd(r * 9 + c) * 1.2); }
      var lift = shed * (90 + rnd(c * 3) * 120), rot = shed * (rnd(c) - .5) * 60;
      var pts = circ(12, 0, 0, wdt / 2 - 1, hgt / 2 - 1, .14, r * 31 + c);
      var col = r === 0 ? "#d7a7c5" : mixC(CELL, "#f8e7ea", r / 6);
      var cell = solid(pts, col, 1.3, 'ubs');
      // glycogen: magenta granules filling the intermediate and surface cells (they are what feeds the bacteria)
      if (r >= 1) { var ng = Math.round((r < 5 ? 16 : 8) * gly * (1 - shed * .9)); for (var g = 0; g < ng; g++) { var ga = rnd(r * 100 + c * 7 + g) * 6.28, gr = Math.sqrt(rnd(r * 50 + c * 3 + g)) * .78; cell += ell(Math.cos(ga) * (wdt / 2 - 4) * gr, Math.sin(ga) * (hgt / 2 - 3) * gr, 2.6, 2.2, GLY, 0, ' opacity=".85"'); } }
      // the nucleus: round and dark in the basal row, smaller and darker going up, a flat dot at the surface
      cell += ell(0, 0, r === 0 ? 8 : r < 5 ? 7 : 6, r === 0 ? 7 : r < 5 ? 6 : 2.5, NUC, 1, ' opacity=".9"');
      out += G('translate(' + f(cx) + ' ' + f(cy - lift) + ') rotate(' + f(rot) + ')', cell, 1 - shed * .25);
      // a burst cell spills its glycogen granules into the canal
      if (shed > .6 && c % 2 === 0) for (g = 0; g < 8; g++) out += ell(cx + (rnd(g + c) - .5) * 70, cy - lift - 30 - rnd(g * 3 + c) * 60, 2.6, 2.2, GLY, 0, ' opacity="' + f((shed - .6) * 2.2) + '"');
    }
  }
  out += line([[-320, base(-320)], [-160, base(-160)], [0, base(0)], [160, base(160)], [320, base(320)]].map(function (p) { return [p[0], p[1] + 12]; }), "#9a5070", 2.2);   // the basement membrane
  // the lactobacilli: long Gram-violet rods in chains, lying in the canal and on the surface, eating the granules
  if (o.bact) { var nb = Math.round(26 * clamp(o.bact)); for (i = 0; i < nb; i++) {
      var bx = -280 + rnd(i * 7.1) * 560, by = -340 + rnd(i * 3.3) * 300 + (i % 3 === 0 ? 120 : 0), a = rnd(i * 2.2) * 3.14 + .3 * Math.sin(t * .6 + i), len = 30 + rnd(i) * 18, segs = 1 + (i % 3);
      for (var sg = 0; sg < segs; sg++) { var ax = bx + Math.cos(a) * (len + 4) * sg, ay = by + Math.sin(a) * (len + 4) * sg; out += rod([ax, ay], [ax + Math.cos(a) * len, ay + Math.sin(a) * len], 10, VIO, VIOL, 1.2); } } }
  // lactic acid: small amber drops rising from the bacteria
  if (o.acid) for (i = 0; i < 18; i++) { var p = (t * .3 + i / 18) % 1, dx = -280 + rnd(i * 4.4) * 560 + 14 * Math.sin(t + i), dy = -40 - p * 320; out += G("", drop(dx, dy, 7, ACID, 1.1), clamp(o.acid * 1.5) * (p < .1 ? p * 10 : p > .85 ? (1 - p) / .15 : 1)); }
  // the bad bugs (Gardnerella-like coccobacilli in clumps, a budding Candida yeast) coming in from the top, pushed back by the acid
  if (o.bad) { var bk = clamp(o.bad), push = clamp(o.bad * 2 - 1);
    for (i = 0; i < 3; i++) { var gx = -200 + i * 200, gy = -330 + (1 - bk) * -80 + push * -40 + Math.sin(t + i) * 4, clump = "";
      for (var q = 0; q < 9; q++) clump += rod([gx + (rnd(q + i * 9) - .5) * 50, gy + (rnd(q * 3 + i) - .5) * 30], [gx + (rnd(q + i * 9) - .5) * 50 + 12, gy + (rnd(q * 3 + i) - .5) * 30 + 4], 10, BAD, "#c9cdb3", 1);
      if (i === 1) clump = solid(circ(16, gx, gy - 4, 22, 16, .08, 4), YEAST, 1.6) + solid(circ(12, gx + 26, gy - 18, 12, 9, .08, 6), YEAST, 1.4) + line([[gx - 20, gy + 8], [gx - 50, gy + 26], [gx - 80, gy + 20]], YEASTD, 5);
      out += G("", clump, bk * (1 - push * .55)); } }
  return place(x, y, s, out);
}

// ═══════════ 7. LACTOBACILLI CLOSE UP (after Gram-stain micrographs: long slender rods, often in chains) ═══════════
function lacto(x, y, s, o) {
  o = o || {}; var out = "", t = now();
  var L = [[-150, -90, .5, 3], [-40, 40, -.35, 2], [60, -120, .9, 2], [-180, 90, -.1, 1], [120, 60, 2.1, 3], [-10, -10, 1.4, 1], [150, -40, .2, 1]];
  L.forEach(function (b, i) { var a = b[2] + .06 * Math.sin(t * .7 + i), len = 62; for (var k = 0; k < b[3]; k++) { var ax = b[0] + Math.cos(a) * (len + 6) * k, ay = b[1] + Math.sin(a) * (len + 6) * k;
    out += rod([ax, ay], [ax + Math.cos(a) * len, ay + Math.sin(a) * len], 22, VIO, VIOL, 1.8) + line([[ax + Math.cos(a) * len * .5 - Math.sin(a) * 6, ay + Math.sin(a) * len * .5 + Math.cos(a) * 6], [ax + Math.cos(a) * len * .5 + Math.sin(a) * 6, ay + Math.sin(a) * len * .5 - Math.cos(a) * 6]], VIOD, 1, ' opacity=".5"'); } });
  return place(x, y, s, out);
}

// ═══════════ 8. A YOGURT CUP (after a product photo) ═══════════
function yogurt(x, y, s, o) {
  o = o || {}; var out = "", t = now();
  out += ell(0, 132, 92, 14, "#2a2016", 0, ' opacity=".16" filter="url(#ubsoft)"');
  var CUP = [[-88, -96], [88, -96], [66, 120], [56, 130], [-56, 130], [-66, 120]];
  out += shape(CUP, "url(#ubcup)", 2.2) + clipTo(CUP, '<rect x="-100" y="-10" width="200" height="60" fill="' + BLUE + '" opacity=".85"/><rect x="-100" y="-10" width="200" height="6" fill="#fff" opacity=".4"/>' + T("زبادي", 0, 32, 26, "#fbf8f1", 800)) + vol(CUP, 'ubs');
  out += line([[-72, -60], [-56, 110]], "#fff", 6, ' opacity=".6"');
  // the rim, the yogurt surface with its glossy swirl, and the peeled foil lid standing up behind
  out += solid([[-52, -150], [70, -170], [96, -100], [-10, -96]], "url(#ubmet)", 1.8, 'ubs');
  out += ell(0, -96, 92, 20, "#e9eef2", 2.2) + ell(0, -94, 80, 15, "#fbfaf4", 1.4) + line([[-40, -96], [-10, -100], [24, -94], [40, -98]], "#e6e2d2", 2) + ell(22, -98, 14, 4, "#fff", 0, ' opacity=".8"');
  // the spoon dipped in
  out += G('rotate(' + f(-22 + Math.sin(t * .8) * 2) + ' 20 -100)', rod([20, -100], [60, -250], 10, "#dfe4e7", "#fff", 1.6) + ell(18, -92, 16, 7, "#dfe4e7", 1.6));
  return place(x, y, s, out);
}

// ═══════════ 9. A GALLON BLEACH JUG (after a photo) ═══════════
function bleachJug(x, y, s) {
  var out = "", J = [[-14, -200], [14, -200], [16, -178], [40, -160], [66, -112], [70, -80], [72, 150], [66, 176], [40, 186], [-40, 186], [-66, 176], [-72, 150], [-70, -80], [-66, -112], [-40, -160], [-16, -178]];
  out += ell(0, 192, 84, 12, "#2a2016", 0, ' opacity=".18" filter="url(#ubsoft)"');
  out += shape(J, "url(#ubplast)", 2.4) + vol(J, 'ubs');
  // the handle moulded into the shoulder, the cap with ridges, the panel ribs and a label
  out += shape([[30, -150], [56, -120], [62, -86], [46, -86], [40, -110], [24, -136]], "#d9dad6", 1.6) + ell(50, -104, 6, 14, "#a9aaa5", 0, ' opacity=".6"');
  out += shape([[-16, -214], [16, -214], [18, -196], [-18, -196]], "#3d6fa8", 1.8) + line([[-10, -212], [-10, -198]], "#2a4f7a", 1) + line([[0, -212], [0, -198]], "#2a4f7a", 1) + line([[10, -212], [10, -198]], "#2a4f7a", 1);
  out += line([[-72, -64], [72, -64]], PLASTD, 2) + line([[-72, 156], [72, 156]], PLASTD, 2);
  out += shape([[-56, -20], [56, -20], [56, 90], [-56, 90]], "#3d6fa8", 1.6) + T("كلور", 0, 46, 34, "#fff", 800) + line([[-50, 62], [50, 62]], "#fff", 1.4, ' opacity=".6"');
  out += line([[-50, -110], [-56, 140]], "#fff", 8, ' opacity=".7"');
  return place(x, y, s, out);
}

// ═══════════ 10. A DOG IN PROFILE (silhouette read off a photo, img/dog.jpg; local = photo px − (300, 260)) ═══════════
function dog(x, y, s, o) {
  o = o || {}; var t = now(), out = "", br = Math.sin(t * 2) * 1.2;
  var D = [[221, -97], [210, -108], [195, -110], [180, -122], [168, -142], [150, -160], [125, -150], [105, -120], [60, -112], [0, -117], [-60, -118], [-110, -110], [-135, -90], [-142, -65], [-140, -30], [-132, 30], [-128, 80], [-126, 110], [-98, 116], [-96, 104], [-104, 80], [-100, 40], [-85, 15], [-72, 2], [-52, -6], [0, -4], [18, -2], [22, 40], [22, 108], [18, 118], [50, 118], [50, 80], [52, 20], [72, -28], [95, -55], [120, -70], [155, -78], [190, -79], [205, -84], [221, -92]];
  D = D.map(function (p) { return p[1] > -8 && p[1] < 0 ? [p[0], p[1] + br] : p; });
  out += ell(-30, 120, 160, 10, "#2a2016", 0, ' opacity=".16" filter="url(#ubsoft)"');
  var TL = [[-137, -88], [-170, -85], [-195, -95], [-205, -112], [-200, -125]];
  out += line(TL, INK, 13) + line(TL, "#e1b77e", 9);                                                             // the tail, curled up
  // the far legs, in shade behind
  out += solid([[-110, 20], [-104, 80], [-100, 108], [-92, 118], [-70, 118], [-76, 100], [-86, 40], [-80, 0]], "#c99a5f", 1.6, 'ubs');
  out += solid([[0, 0], [4, 60], [2, 112], [-2, 118], [24, 118], [24, 60], [30, 10]], "#c99a5f", 1.6, 'ubs');
  out += solid(D, "#e6bf86", 2.2);
  // the hanging ear, the eye, the nose, the mouth, the elbow and stifle folds, toes, and the light along the back
  out += solid([[130, -150], [152, -152], [170, -130], [162, -90], [147, -82], [136, -110]], "#d4a05e", 1.6, 'ubs');
  out += ell(177, -128, 5, 4.5, "#2a1a10", 1) + ell(175.5, -129.5, 1.6, 1.6, "#fff") + line([[168, -134], [184, -133]], "#a37a48", 1.4);
  out += solid(circ(10, 216, -101, 8, 6.5, .1, 3), "#2a1a12", 1.2) + line([[206, -86], [190, -82], [176, -84]], "#7a5530", 1.8) + line([[150, -88], [175, -79]], "#c79a62", 1.4, ' opacity=".7"');
  out += line([[22, 0], [28, 30]], "#b98b52", 1.6) + line([[-100, -40], [-82, 0], [-84, 30]], "#b98b52", 1.6) + line([[-134, 100], [-132, 110]], "#b98b52", 1.2) + line([[26, 108], [28, 116]], "#b98b52", 1.2) + line([[38, 108], [40, 116]], "#b98b52", 1.2);
  out += line([[-120, -108], [-40, -116], [40, -114], [100, -122], [140, -150]], "#fff", 5, ' opacity=".45"') + hatchBand([[-60, -8], [0, -6], [40, -4]], 12, .6);
  return place(x, y, s, out);
}
// ═══════════ 11. THE pH SCALE (a flat chart: universal-indicator colours) and a pH GAUGE ═══════════
// phScale: local 0..560 wide, the bar at y 0..44; marks [{v, txt, col, up}] point at a value.
function phScale(x, y, s, o) {
  o = o || {}; var out = '<g data-flat="1">', W = 560, k = o.k == null ? 1 : o.k;
  out += '<rect x="0" y="0" width="' + f(W * k) + '" height="44" rx="8" fill="url(#ubph)" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i <= 14; i++) { var xx = i / 14 * W; if (xx > W * k + 1) break; out += line([[xx, 44], [xx, 56]], INK, 1.6) + T(String(i), xx, 82, 22, INK, 700); }
  out += T("حمضي", 40, -16, 22, "#c8382f", 800) + T("قلوي", W - 40, -16, 22, "#3f4f9a", 800);
  (o.marks || []).forEach(function (m) { var xx = m.v / 14 * W, up = m.up, yy = up ? -50 : 120, kk = m.k == null ? 1 : m.k; if (kk <= 0) return;
    out += G("", line([[xx, up ? -6 : 50], [xx, up ? -34 : 98]], m.col || INK, 2.4) + '<path d="M' + f(xx - 7) + ' ' + f(up ? -12 : 56) + ' L' + f(xx) + ' ' + f(up ? -2 : 46) + ' L' + f(xx + 7) + ' ' + f(up ? -12 : 56) + '" fill="' + (m.col || INK) + '"/>' +
      (m.range ? '<rect x="' + f(m.range[0] / 14 * W) + '" y="-4" width="' + f((m.range[1] - m.range[0]) / 14 * W) + '" height="52" rx="6" fill="none" stroke="' + (m.col || INK) + '" stroke-width="3.4"/>' : '') +
      T(m.txt, xx, yy, m.sz || 24, m.col || INK, 800), kk); });
  return place(x, y, s, out + '</g>');
}
// phDial: a gauge from 3 to 8, needle at o.v
function phDial(x, y, s, o) {
  o = o || {}; var v = o.v == null ? 4 : o.v, out = "";
  out += solid(circ(40, 0, 0, 150, 150, 0, 1), "#f7f2e6", 2.6, 'ubs');
  for (var i = 0; i <= 50; i++) { var vv = 3 + i / 10, a = Math.PI * (1 - (vv - 3) / 5), r0 = i % 10 ? 118 : 106; out += line([[Math.cos(a) * r0, -Math.sin(a) * r0], [Math.cos(a) * 126, -Math.sin(a) * 126]], i % 10 ? MUTE : INK, i % 10 ? 1.2 : 2.6); if (i % 10 === 0) out += T(String(vv), Math.cos(a) * 88, -Math.sin(a) * 88 + 8, 22, INK, 800); }
  // the healthy band 3.8–4.5 in olive
  var a0 = Math.PI * (1 - .8 / 5), a1 = Math.PI * (1 - 1.5 / 5);
  out += '<path d="M' + f(Math.cos(a0) * 132) + ' ' + f(-Math.sin(a0) * 132) + ' A132 132 0 0 1 ' + f(Math.cos(a1) * 132) + ' ' + f(-Math.sin(a1) * 132) + '" stroke="' + OLIVE + '" stroke-width="10" fill="none"/>';
  var an = Math.PI * (1 - (clamp((v - 3) / 5))); out += rod([0, 0], [Math.cos(an) * 112, -Math.sin(an) * 112], 8, ORANGE, "#f6b08f", 1.6) + sphere(0, 0, 14, INK, 1);
  out += T("pH", 0, 62, 30, INK, 800);
  return place(x, y, s, out);
}

return { DEFS: DEFS, brief: brief, briefIn: briefIn, knit: knit, dyeFibre: dyeFibre, swatch: swatch, repro: repro, wallCut: wallCut, lacto: lacto,
  yogurt: yogurt, bleachJug: bleachJug, dog: dog, phScale: phScale, phDial: phDial, sphere: sphere, drop: drop, rod: rod, line: line, solid: solid, circ: circ, T: T, place: place,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, MUTE: MUTE, VIO: VIO, ACID: ACID, RUST: RUST, GLY: GLY, BAD: BAD } };
})();
