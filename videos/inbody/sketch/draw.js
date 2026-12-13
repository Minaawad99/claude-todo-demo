/* «جهاز الإن بودي» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes
   from reference photos (refs/SOURCES.md): a segmental body-composition analyser (8 tactile electrodes: two grips with a thumb
   and a palm plate, four foot plates, toe and heel), its tilted touch screen with the segmental body figure and the keypad,
   the gym it stands in, the printed result sheet, a thigh in cross-section, skeletal muscle (fascicles, fibres) and white
   fat (adipocytes with their lipid droplets and squeezed nuclei), body cells as water balloons, a stomach with a gulp of water.
   Each drawing works in its own local units and is placed with (x, y, s). Built from three files: _base.js (shared helpers),
   draw_a.js (machine, gym, people on it), draw_b.js (tissue, cells, charts, analogies). */
var IB = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var DEFS = '<defs><pattern id="ibh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="ibhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="ibv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="ibs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="ibin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="ibmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="ibmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="ibpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="ibcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="ibiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="ibscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="ibskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="ibfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="iblidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="ibglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="ibsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="ibfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="ibsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="ibblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
 "";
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
function clipTo(pts, inner) { var id = "ibc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "ibc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#ibh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'ibv') + ')" stroke="none"/>' + (id === 'ibin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ibsol)"/>'); }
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

DEFS += '<linearGradient id="ibplast" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfbf9"/><stop offset=".55" stop-color="#e3e4e2"/><stop offset="1" stop-color="#b9bcbd"/></linearGradient>' +
  '<linearGradient id="ibplastD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c4c7c8"/><stop offset="1" stop-color="#8f9496"/></linearGradient>' +
  '<linearGradient id="ibcol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3f4f3"/><stop offset=".45" stop-color="#d9dbdb"/><stop offset="1" stop-color="#a9adaf"/></linearGradient>' +
  '<linearGradient id="iblcd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d4a5f"/><stop offset=".6" stop-color="#1b2f3e"/><stop offset="1" stop-color="#14222d"/></linearGradient>' +
  '<linearGradient id="iblcdL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f8fa"/><stop offset="1" stop-color="#d6e2e8"/></linearGradient>' +
  '<linearGradient id="ibgrip" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4f55"/><stop offset=".3" stop-color="#7c838a"/><stop offset=".55" stop-color="#3a3f45"/><stop offset="1" stop-color="#24282c"/></linearGradient>' +
  '<linearGradient id="ibsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".28" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#f4f6f7"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="ibsteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f7f8"/><stop offset=".45" stop-color="#bfc6cb"/><stop offset="1" stop-color="#8a939a"/></linearGradient>' +
  '<linearGradient id="ibfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d5a55"/><stop offset="1" stop-color="#46433f"/></linearGradient>' +
  '<linearGradient id="ibwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dcc6"/><stop offset="1" stop-color="#d9cdb3"/></linearGradient>' +
  '<linearGradient id="ibmirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe7ea"/><stop offset=".5" stop-color="#c3d0d5"/><stop offset="1" stop-color="#aebdc3"/></linearGradient>' +
  '<linearGradient id="ibrub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d52"/><stop offset=".5" stop-color="#2c2f33"/><stop offset="1" stop-color="#1c1e21"/></linearGradient>' +
  '<linearGradient id="ibpaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece8df"/></linearGradient>' +
  '<radialGradient id="ibglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd4ef" stop-opacity=".55"/><stop offset="1" stop-color="#9fd4ef" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="ibspark" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#bfe6ff"/><stop offset="1" stop-color="#4a8fc4" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="ibbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe6f0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".6" stop-color="#a9cfe0" stop-opacity=".85"/><stop offset="1" stop-color="#7fb0c7" stop-opacity=".9"/></linearGradient>' +
  '</defs>';
var C = { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, FAT: "#f0c75e", FATD: "#c99a32", FATL: "#fbe7a8", MUS: "#b8473e", MUSD: "#8a2f2a", MUSL: "#d9766a",
  WATER: "#6fa8c9", WATERD: "#3f7896", WATERL: "#cfe6f2", BONE: "#efe6cf", BONED: "#cdbf9c", MARROW: "#e2b77a", SKIN: "#e0a98a", SKIND: "#c07f62", SKINL: "#efc3a8",
  PLAST: "#e7e8e6", PLASTD: "#b4b8b9", GRIP: "#3a3f45", LCD: "#1e3444", CUR: "#3a8fd0", CURL: "#bfe6ff" };
// the volume filter as a plain group filter (for groups of many small shapes)
function solidG(inner) { return '<g filter="url(#ibsol)">' + inner + '</g>'; }
function rp(pts, r) {   // a polygon path with its corners rounded by r
  var n = pts.length, d = "";
  for (var i = 0; i < n; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    var a = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, b = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1, ra = Math.min(r, a / 2), rb = Math.min(r, b / 2);
    var q0 = [p1[0] - (p1[0] - p0[0]) / a * ra, p1[1] - (p1[1] - p0[1]) / a * ra], q1 = [p1[0] + (p2[0] - p1[0]) / b * rb, p1[1] + (p2[1] - p1[1]) / b * rb];
    d += (i ? " L" : "M") + f(q0[0]) + " " + f(q0[1]) + " Q" + f(p1[0]) + " " + f(p1[1]) + " " + f(q1[0]) + " " + f(q1[1]); }
  return d + " Z"; }
function box(pts, fill, sw, r, id) { var d = rp(pts, r == null ? 3 : r); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'ibs') + ')"/><path d="' + d + '" fill="#000" filter="url(#ibsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
function polyV(pts, fill, sw) { var d = rp(pts, 2); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="#000" filter="url(#ibsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function lin(a, b, col, w, ex) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
function txt(x, y, s, size, col, w, anchor, font) { return '<text x="' + f(x) + '" y="' + f(y) + '"' + (font ? ' direction="ltr" unicode-bidi="bidi-override"' : '') + ' text-anchor="' + (anchor || 'middle') + '" style="font:' + (w || 800) + ' ' + size + 'px ' + (font || "'Noto Sans Arabic'") + ';fill:' + (col || INK) + '">' + s + '</text>'; }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || '') + '/>'; }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op || .18) + '" filter="url(#ibsoft)"/>'; }
function alive(t, seed, amp, sp) { return Math.sin(t * (sp || 1.3) + seed * 2.1) * (amp || 1); }

// ════════ 1. THE ANALYSER (after photos of a segmental 8-electrode body-composition analyser, refs 1–7) ════════
// seen from the user's left, three-quarter: the platform with four foot plates, the column, the head tilted toward the user
// with its touch screen and keypad, the two hand grips on their cables. Local units: person H = 400; the origin is the floor
// under the platform's left front corner; D(x, y, d) moves d (0 front .. 1 back) into the depth.
function D(x, y, d) { return [x + 36 * d, y - 22 * d]; }
var PLAT = { x0: 0, x1: 212, top: -20 };
function standY() { return PLAT.top - 11; }
function standX(k) { return D(PLAT.x0 + (k == null ? .36 : k) * (PLAT.x1 - PLAT.x0), 0, .5)[0]; }
// a foot electrode on the platform's top: a brushed-steel plate in perspective (cx along the length, d the depth, w long)
function footPlate(cx, d, w, glow) {
  var y = PLAT.top, q = [D(cx - w / 2, y, d - .13), D(cx + w / 2, y, d - .13), D(cx + w / 2, y, d + .13), D(cx - w / 2, y, d + .13)], out = "";
  out += '<path d="' + rp(q.map(function (p) { return [p[0], p[1] + 1.6]; }), 4) + '" fill="#7d858a"/>';   // the recess it sits in
  out += box(q, "url(#ibsteel)", 1.3, 4);
  for (var i = 1; i < 9; i++) { var u = i / 9; out += lin([lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)], "#ffffff", .7, ' opacity=".55"'); }
  if (glow) out += '<path d="' + rp(q, 4) + '" fill="' + C.CURL + '" opacity="' + f(.7 * glow) + '"/>';
  return out;
}
function platform(o) {
  o = o || {}; var y = PLAT.top, x0 = PLAT.x0, x1 = PLAT.x1, out = "";
  out += shadow(x1 / 2 + 24, 1, x1 / 2 + 40, 9, .3);
  [[6, 0], [x1 - 18, 0], [x1 + 22, -22]].forEach(function (p) { out += '<rect x="' + f(p[0]) + '" y="' + f(p[1] - 4) + '" width="12" height="6" rx="2" fill="#2e2f31"/>'; });
  out += box([D(x1, y, 0), D(x1, y, 1), D(x1, -3, 1), D(x1, -3, 0)], "#a9aeb0", 2, 2);   // the right end
  out += box([[x0, y], [x1, y], [x1, -3], [x0, -3]], "url(#ibplast)", 2.2, 4);            // the front face
  out += lin([x0 + 6, y + 8], [x1 - 6, y + 8], "#9aa0a3", 1.1) + '<rect x="' + f(x0 + 3) + '" y="' + f(y + 11) + '" width="' + f(x1 - x0 - 6) + '" height="5" fill="#2a2016" opacity=".1"/>';
  out += '<circle cx="' + f(x1 - 20) + '" cy="' + f(y + 4.5) + '" r="1.8" fill="#5fd38a" stroke="#2a2016" stroke-width=".6"/>';
  var T = [D(x0, y, 0), D(x1, y, 0), D(x1, y, 1), D(x0, y, 1)];
  out += box(T, "#f1f2f0", 2.2, 5);
  var M = [D(x0 + 10, y, .1), D(x1 - 34, y, .1), D(x1 - 34, y, .9), D(x0 + 10, y, .9)];
  out += '<path d="' + rp(M, 4) + '" fill="#c4c8c9" stroke="#8f9496" stroke-width="1"/>';
  for (var i = 1; i < 30; i++) { var u = i / 30; out += lin([lerp(M[0][0], M[1][0], u), M[0][1]], [lerp(M[3][0], M[2][0], u), M[3][1]], "#aeb2b3", .6); }
  [.27, .73].forEach(function (d) { out += footPlate(42, d, 30, o.glow) + footPlate(112, d, 42, o.glow); });
  return out;
}
// the column: front face lit, right face in shade, a groove, the collar where it meets the platform
var COL = { x0: 170, x1: 196, d0: .3, d1: .72, top: -232 };
function column(o) {
  var out = "", y = PLAT.top, a = D(COL.x0, y, COL.d0), b = D(COL.x1, y, COL.d0), c = D(COL.x1, y, COL.d1);
  out += box([b, c, [c[0], COL.top + (c[1] - b[1])], [b[0], COL.top]], "#a3a8aa", 2, 1);
  out += box([a, b, [b[0], COL.top], [a[0], COL.top]], "url(#ibcol)", 2.2, 1);
  var mx = lerp(a[0], b[0], .5);
  out += lin([mx, a[1] - 10], [mx, COL.top + 10], "#9aa0a3", 1.2) + lin([mx + 1.3, a[1] - 10], [mx + 1.3, COL.top + 10], "#fff", .8, ' opacity=".8"');
  out += hatchBand([[c[0] - 4, c[1] - 10], [c[0] - 4, COL.top + (c[1] - b[1]) + 10]], 8, .6);
  out += box([D(COL.x0 - 5, y, COL.d0 - .06), D(COL.x1 + 5, y, COL.d0 - .06), [D(COL.x1 + 5, y, COL.d0 - .06)[0], D(COL.x1 + 5, y, COL.d0 - .06)[1] - 7], [D(COL.x0 - 5, y, COL.d0 - .06)[0], D(COL.x0 - 5, y, COL.d0 - .06)[1] - 7]], "#d6d9da", 1.6, 2);
  return out;
}
// the head: a wedge on the column; its top (the face) tilted toward the user holds the touch screen and the keypad
// profile corners in the near plane: L front lip, T top back, B back bottom, U under (over the column)
var HD = { L: [138, -246], T: [214, -272], B: [216, -246], U: [180, -232], d0: .04, d1: .96 };
function head(o) {
  o = o || {}; var out = "", t = now(), d0 = HD.d0, d1 = HD.d1;
  var at = function (p, d) { return D(p[0], p[1], d); };
  var P = function (u, v) { var a = [lerp(HD.L[0], HD.T[0], u), lerp(HD.L[1], HD.T[1], u)]; return D(a[0], a[1], lerp(d0, d1, v)); };   // u along L→T, v across the depth
  out += box([at(HD.T, d0), at(HD.T, d1), at(HD.B, d1), at(HD.B, d0)], "#9ea3a6", 1.8, 2);   // the back
  out += box([at(HD.L, d0), at(HD.T, d0), at(HD.B, d0), at(HD.U, d0)], "url(#ibplastD)", 2.2, 4);   // the near side wall
  out += lin(at([HD.L[0] + 8, HD.L[1] + 3], d0), at([HD.U[0] - 4, HD.U[1] - 4], d0), "#7f8588", 1);
  out += box([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "url(#ibplast)", 2.2, 5);   // the face
  // the screen (upper 60%), with the segmental body figure, the bars and a glare
  var S = [P(.4, .1), P(.95, .1), P(.95, .9), P(.4, .9)];
  out += '<path d="' + rp(S, 2) + '" fill="#3b4a52" stroke="' + INK + '" stroke-width="1.6"/>';
  var sc = function (u, v) { return [lerp(lerp(S[0][0], S[1][0], u), lerp(S[3][0], S[2][0], u), v), lerp(lerp(S[0][1], S[1][1], u), lerp(S[3][1], S[2][1], u), v)]; };
  if (o.screen !== "off") {
    var m = [(sc(1, 0)[0] - sc(0, 0)[0]) / 100, (sc(1, 0)[1] - sc(0, 0)[1]) / 100, (sc(0, 1)[0] - sc(0, 0)[0]) / 100, (sc(0, 1)[1] - sc(0, 0)[1]) / 100, sc(0, 0)[0], sc(0, 0)[1]];
    out += '<g transform="matrix(' + m.map(f).join(' ') + ')">' + screenUI(o) + '</g>';
    out += '<path d="M' + f(sc(.05, .05)[0]) + ' ' + f(sc(.05, .05)[1]) + ' L' + f(sc(.4, .05)[0]) + ' ' + f(sc(.4, .05)[1]) + ' L' + f(sc(.15, .95)[0]) + ' ' + f(sc(.15, .95)[1]) + ' L' + f(sc(.05, .95)[0]) + ' ' + f(sc(.05, .95)[1]) + ' Z" fill="#fff" opacity=".22"/>';
  }
  // the keypad on the lower face: 4 rows × 3 keys, start key green
  for (var r = 0; r < 4; r++) for (var k = 0; k < 3; k++) {
    var u0 = .06 + r * .075, v0 = .16 + k * .24, q = [P(u0, v0), P(u0 + .056, v0), P(u0 + .056, v0 + .18), P(u0, v0 + .18)];
    out += '<path d="' + rp(q, 1.2) + '" fill="' + (r === 3 && k === 1 ? "#6cbf7e" : "#fbfbfa") + '" stroke="' + INK + '" stroke-width=".9"/>' + lin(q[0], q[3], "#9aa0a3", .9);
  }
  // the grip holsters under the front lip, near and far
  [.1, .9].forEach(function (v) { var h = P(0, v); out += box([[h[0] - 6, h[1] + 2], [h[0] + 8, h[1] - 2], [h[0] + 10, h[1] + 9], [h[0] - 4, h[1] + 13]], "#8b9194", 1.5, 2); });
  return { svg: out, P: P, port: function (v) { var h = P(0, v); return [h[0] + 2, h[1] + 10]; } };
}
// what the screen shows, in a 100 × 100 box: a title bar, the segmental body figure, three bars (muscle, fat, water) or water only
function screenUI(o) {
  var k = clamp(o.k == null ? 1 : o.k), g = '<rect width="100" height="100" fill="#f3f7f9"/><rect width="100" height="13" fill="#2f5d7a"/><rect x="4" y="4" width="30" height="5" rx="2" fill="#fff" opacity=".85"/><circle cx="92" cy="6.5" r="2.6" fill="#6cbf7e"/>';
  var sg = o.screen === "water" ? ["#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4"] : ["#7fb6d6", "#5d9bc2", "#7fb6d6", "#4f86ab", "#4f86ab"];
  g += '<circle cx="21" cy="24" r="5" fill="#d7a98d"/><rect x="14" y="30" width="14" height="26" rx="5" fill="' + sg[1] + '"/>' +
    '<rect x="7" y="31" width="5.5" height="23" rx="2.7" fill="' + sg[0] + '" transform="rotate(9 9.7 31)"/><rect x="29.5" y="31" width="5.5" height="23" rx="2.7" fill="' + sg[2] + '" transform="rotate(-9 32.3 31)"/>' +
    '<rect x="14.5" y="57" width="6" height="30" rx="3" fill="' + sg[3] + '"/><rect x="21.5" y="57" width="6" height="30" rx="3" fill="' + sg[4] + '"/>';
  var bars = o.screen === "water" ? [["#4a8fc4", .92], ["#4a8fc4", .7], ["#4a8fc4", .5]] : [["#c0544a", .2 + .5 * k], ["#e0b545", .15 + .3 * k], ["#4a8fc4", .62]];
  bars.forEach(function (b, i) { g += '<rect x="44" y="' + (20 + i * 24) + '" width="18" height="4" rx="1" fill="#6b7f8c"/><rect x="44" y="' + (27 + i * 24) + '" width="50" height="9" rx="2" fill="#dde6ea"/><rect x="44" y="' + (27 + i * 24) + '" width="' + f(50 * b[1]) + '" height="9" rx="2" fill="' + b[0] + '"/>'; });
  return g;
}
// one hand grip: a slim cylinder (about 3.5 cm across) with a brushed-steel palm band, a steel thumb plate on the top end,
// a rubber foot and the cable leaving from the bottom. (x, y) is the top end; ang the direction it points (deg, 90 = down)
function grip(x, y, s, ang, o) {
  o = o || {}; var L = 40, r = 4.6, g = "";
  g += '<rect x="0" y="' + (-r) + '" width="' + L + '" height="' + (2 * r) + '" rx="' + r + '" fill="url(#ibgrip)" stroke="' + INK + '" stroke-width="1.5"/>';
  g += '<rect x="9" y="' + (-r) + '" width="' + (L - 19) + '" height="' + (2 * r) + '" fill="url(#ibsteelV)" stroke="' + INK + '" stroke-width="1"/>';
  for (var i = 0; i < 8; i++) g += lin([11 + i * 2.4, -r + 1], [11 + i * 2.4, r - 1], "#fff", .5, ' opacity=".6"');
  g += '<path d="M2 ' + (-r + .5) + ' Q-4.5 0 2 ' + (r - .5) + '" fill="url(#ibsteelV)" stroke="' + INK + '" stroke-width="1.2"/>';   // the thumb electrode cap
  g += '<rect x="' + (L - 3) + '" y="' + (-r + 1) + '" width="6" height="' + (2 * r - 2) + '" rx="2" fill="#24272b" stroke="' + INK + '" stroke-width="1.2"/>';
  g += '<rect x="1" y="' + (-r + 1.2) + '" width="' + (L - 2) + '" height="1.8" rx=".9" fill="#fff" opacity=".3"/>';
  if (o.glow) g += '<rect x="-6" y="' + (-r - 5) + '" width="' + (L + 10) + '" height="' + (2 * r + 10) + '" rx="' + (r + 5) + '" fill="url(#ibspark)" opacity="' + f(o.glow) + '"/>';
  return { svg: place(x, y, s, g, ang), end: [x + Math.cos(ang * Math.PI / 180) * (L + 3) * s, y + Math.sin(ang * Math.PI / 180) * (L + 3) * s] };
}
// a cable from a to b, hanging in a soft curve
function cable(a, b, sag, col) {
  var m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + (sag || 40)], d = 'M' + f(a[0]) + ' ' + f(a[1]) + ' Q' + f(m[0]) + ' ' + f(m[1]) + ' ' + f(b[0]) + ' ' + f(b[1]);
  return '<path d="' + d + '" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || "#6d7378") + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#c2c8cc" stroke-width=".8" fill="none" stroke-linecap="round" opacity=".8" transform="translate(-.6 -.6)"/>';
}

// ════════ 2. THE GYM BEHIND (rubber tiles, a wall with a wainscot, a mirror, a dumbbell rack, a bench corner) ════════
function dumbbell(x, y, s, w, col) {   // a hex dumbbell lying on the rack, seen end-on three-quarter: two hex heads and the knurled handle
  var g = "", L = w || 54, hx = function (cx) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([cx + Math.cos(a) * 9, Math.sin(a) * 11]); } return p; };
  g += '<rect x="8" y="-3" width="' + (L - 16) + '" height="6" fill="url(#ibsteelV)" stroke="' + INK + '" stroke-width="1.2"/>';
  for (var i = 0; i < 8; i++) g += lin([12 + i * (L - 24) / 8, -3], [15 + i * (L - 24) / 8, 3], "#5d6468", .6);
  [4, L - 4].forEach(function (cx) { g += polyV(hx(cx), col || "#2f3236", 1.6) + lin([cx - 4, -9], [cx - 4, 9], "#5a5e63", 1); });
  return place(x, y, s, g);
}
function gym(w, h, floorY, o) {
  o = o || {}; var out = "";
  out += '<rect width="' + w + '" height="' + floorY + '" fill="url(#ibwall)"/>';
  for (var y = 30; y < floorY - 90; y += 46) out += lin([0, y], [w, y], "#cbbfa4", 1, ' opacity=".55"');
  out += '<rect x="0" y="' + (floorY - 96) + '" width="' + w + '" height="86" fill="#c7bba0"/>' + lin([0, floorY - 96], [w, floorY - 96], INK, 1.6) + lin([0, floorY - 90], [w, floorY - 90], "#efe7d4", 1.2);   // wainscot panel and its rail
  for (var x = 40; x < w; x += 90) out += lin([x, floorY - 90], [x, floorY - 12], "#b3a789", 1.2);
  // a wall mirror with its frame and two diagonal glints
  if (o.mirror !== false) { var mx = o.mx == null ? w * .52 : o.mx; out += box([[mx, 40], [mx + 230, 40], [mx + 230, floorY - 120], [mx, floorY - 120]], "url(#ibmirror)", 3, 3) +
    '<path d="M' + (mx + 40) + ' 40 L' + (mx + 90) + ' 40 L' + (mx + 10) + ' ' + (floorY - 140) + ' L' + (mx) + ' ' + (floorY - 140) + ' Z" fill="#fff" opacity=".35"/><path d="M' + (mx + 120) + ' 40 L' + (mx + 140) + ' 40 L' + (mx + 60) + ' ' + (floorY - 120) + ' L' + (mx + 40) + ' ' + (floorY - 120) + ' Z" fill="#fff" opacity=".25"/>'; }
  // the floor: dark rubber tiles in perspective, speckles
  out += '<rect x="0" y="' + (floorY - 10) + '" width="' + w + '" height="' + (h - floorY + 10) + '" fill="url(#ibfloor)"/>' + '<rect x="0" y="' + (floorY - 12) + '" width="' + w + '" height="5" fill="#3a3733"/>';
  for (var i = -8; i < 14; i++) out += lin([w / 2 + i * 70, floorY - 8], [w / 2 + i * 170, h], "#3a3834", 1.4);
  for (var r = 0, yy = floorY + 18; yy < h; r++, yy += 22 + r * 12) out += lin([0, yy], [w, yy], "#3a3834", 1.4);
  for (var k = 0; k < 260; k++) out += '<circle cx="' + f(rnd(k) * w) + '" cy="' + f(floorY + rnd(k + 300) * (h - floorY)) + '" r="' + f(.6 + rnd(k + 9) * .9) + '" fill="' + (k % 3 ? "#7a766f" : "#2f2d2a") + '" opacity=".6"/>';
  // a dumbbell rack on the left wall: two shelves with dumbbells, its steel frame
  if (o.rack !== false) { var rx = o.rx == null ? 14 : o.rx, ry = floorY - 70;
    out += shadow(rx + 110, floorY - 4, 120, 8, .3);
    out += box([[rx, ry - 66], [rx + 220, ry - 66], [rx + 220, ry - 58], [rx, ry - 58]], "#3a3e43", 1.6, 2) + box([[rx, ry - 4], [rx + 220, ry - 4], [rx + 220, ry + 4], [rx, ry + 4]], "#3a3e43", 1.6, 2);
    [rx + 6, rx + 206].forEach(function (lx) { out += box([[lx, ry - 70], [lx + 9, ry - 70], [lx + 9, floorY - 6], [lx, floorY - 6]], "#2c2f33", 1.6, 2); });
    for (var j = 0; j < 4; j++) { out += dumbbell(rx + 14 + j * 50, ry - 76 + 0, .8, 54, j % 2 ? "#33363a" : "#2b2e31"); out += dumbbell(rx + 10 + j * 52, ry - 14, .95, 54); }
  }
  return out;
}
// a water bottle (for the gym floor and the drinking line): a real 1.5 L PET shape, the cap ribs, the label, the water level
function waterBottle(x, y, s, o) {
  o = o || {}; var lvl = o.level == null ? .85 : o.level, g = "";
  var body = [[-14, 0], [-16, -12], [-16, -60], [-14, -66], [-16, -72], [-16, -96], [-9, -116], [-6, -124], [6, -124], [9, -116], [16, -96], [16, -72], [14, -66], [16, -60], [16, -12], [14, 0]];
  g += shadow(0, 2, 20, 4, .25) + '<clipPath id="ibbt' + Math.round(x + y) + '"><path d="' + CR(body, true, .5) + '"/></clipPath>';
  g += '<g clip-path="url(#ibbt' + Math.round(x + y) + ')"><rect x="-20" y="' + f(-124 + 124 * (1 - lvl)) + '" width="40" height="130" fill="#7fb6d6" opacity=".7"/>' +
    '<path d="M-20 ' + f(-124 + 124 * (1 - lvl)) + ' Q-8 ' + f(-127 + 124 * (1 - lvl)) + ' 0 ' + f(-124 + 124 * (1 - lvl)) + ' T20 ' + f(-124 + 124 * (1 - lvl)) + '" stroke="#e8f4fa" stroke-width="1.5" fill="none"/></g>';
  g += '<path d="' + CR(body, true, .5) + '" fill="url(#ibbottle)" opacity=".55" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<rect x="-16" y="-58" width="32" height="26" fill="#4a6f8a" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M-10 -50 Q0 -56 10 -50 Q0 -40 -10 -50" fill="#cfe6f2" opacity=".9"/>' + lin([-12, -36], [12, -36], "#cfe6f2", 1.2);
  g += lin([-15, -66], [15, -66], "#7fa0b3", 1) + lin([-15, -72], [15, -72], "#7fa0b3", 1) + '<path d="M-9 -110 L-11 -20" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>';
  g += box([[-7, -124], [7, -124], [7, -138], [-7, -138]], "#3f7fae", 1.6, 2);
  for (var i = 0; i < 5; i++) g += lin([-5 + i * 2.5, -136], [-5 + i * 2.5, -126], "#2b5c82", .7);
  return place(x, y, s, g, o.rot || 0);
}

// ════════ 3. A PERSON ON THE MACHINE ════════
// the whole thing at (x, y) = floor under the platform's front-left corner, scale s. o.person: extra options for PERSON.side;
// o.screen, o.k as in head(); o.glow 0..1 lights the electrodes; o.ghost draws the body see-through (for the current paths).
function onMachine(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  var fy = standY(), px = standX(.33), br = .5 + .5 * Math.sin(t * 1.6);
  var pose = Object.assign({ x: 0, y: 0, s: 1, dir: 1, outfit: "gym", breath: br, lean: 1,
    legs: [{ hip: 1, knee: 1 }, { hip: -1, knee: 1 }], arms: [{ sh: 30, el: 22, hand: "fist" }, { sh: 26, el: 26, hand: "fist" }],
    head: { tilt: 14 }, face: { eyes: 1, look: [.7, .5], mouth: "neutral" } }, o.person || {});
  pose.x = px; pose.y = PERSON.sideHipY(pose, fy);
  var P = PERSON.side(pose), J = P.joints, H = head(o), wr = J.wrist;
  var gN = grip(wr[0] + 17, wr[1] - 6, 1, 86, { glow: o.glow }), gF = grip(wr[0] + 23, wr[1] - 10, 1, 88, { glow: o.glow });
  out += platform(o) + column(o) + cable(gF.end, H.port(.9), 44, "#5d6368") + H.svg + gF.svg + cable(gN.end, H.port(.1), 70) + gN.svg + (o.ghost ? '<g opacity=".35">' + P.svg + '</g>' : P.svg);
  return { svg: place(x, y, s, out), J: J, wr: wr, H: H };
}

var API = { DEFS: DEFS, C: C, CR: CR, solid: solid, vol: vol, shape: shape, line: line, place: place, G: G, lin: lin, txt: txt, ell: ell, poly: poly, polyV: polyV, box: box, rp: rp, screenUI: screenUI, shadow: shadow, hatchBand: hatchBand,
  clipTo: clipTo, clipD: clipD, rnd: rnd, now: now, clamp: clamp, lerp: lerp, alive: alive, f: f,
  platform: platform, column: column, head: head, grip: grip, cable: cable, gym: gym, dumbbell: dumbbell, waterBottle: waterBottle, onMachine: onMachine, footPlate: footPlate, PLAT: PLAT, D: D };
// ════════ 4. THE SCREEN FACE-ON (the analyser's head straight on: bezel, screen with the result, keypad, grips in holsters) ════════
// local box about 520 × 400, centred on (x, y). o.k counts the numbers up; o.show: "result" | "water"; o.vals: {mus, fat, wat}
function screenFront(x, y, s, o) {
  o = o || {}; var k = clamp(o.k == null ? 1 : o.k), g = "", v = o.vals || { mus: 34.2, fat: 18.6, wat: 44.1 }, t = now();
  // the grips in their holsters on both sides, cables looping down
  [-1, 1].forEach(function (sd) { var gx = sd * 252;
    g += '<path d="M' + (gx) + ' 120 Q' + (gx + sd * 30) + ' 230 ' + (gx - sd * 40) + ' 250" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M' + (gx) + ' 120 Q' + (gx + sd * 30) + ' 230 ' + (gx - sd * 40) + ' 250" stroke="#6d7378" stroke-width="4" fill="none" stroke-linecap="round"/>';
    g += box([[gx - 22, -40], [gx + 22, -40], [gx + 18, 30], [gx - 18, 30]], "#9ba1a4", 2, 6);
    g += '<g transform="translate(' + gx + ' -86) rotate(90) scale(2.3)">' + grip(0, 0, 1, 0, { glow: o.glow }).svg + '</g>';
  });
  // the head's face: a rounded slab with a soft bevel
  g += shadow(6, 214, 250, 16, .25);
  g += box([[-236, -196], [236, -196], [244, 200], [-244, 200]], "url(#ibplast)", 3, 26);
  g += '<path d="' + rp([[-222, -182], [222, -182], [229, 186], [-229, 186]], 20) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>';
  // the screen
  g += box([[-200, -170], [200, -170], [200, 60], [-200, 60]], "#2b3a44", 2.4, 8);
  g += '<g transform="translate(-192 -162) scale(3.84 2.14)">' + screenFace(o) + '</g>';
  g += '<path d="M-192 -162 L-60 -162 L-140 52 L-192 52 Z" fill="#fff" opacity=".16"/>';
  // keypad: 4 × 3 digits and two function keys, a green start key
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "◀", "0", "▶"];
  for (var i = 0; i < 12; i++) { var kx = -120 + (i % 3) * 64, ky = 82 + Math.floor(i / 3) * 27;
    g += box([[kx, ky], [kx + 54, ky], [kx + 54, ky + 21], [kx, ky + 21]], "#fbfbfa", 1.4, 5) + txt(kx + 27, ky + 16, keys[i], 14, "#4a4f55", 700, "middle", "'Noto Sans'"); }
  g += box([[90, 86], [176, 86], [176, 128], [90, 128]], "#6cbf7e", 2, 8) + txt(133, 113, "START", 15, "#fff", 800, "middle", "'Noto Sans'");
  g += box([[90, 140], [176, 140], [176, 182], [90, 182]], "#e8eaea", 1.6, 8) + txt(133, 167, "PRINT", 13, "#4a4f55", 800, "middle", "'Noto Sans'");
  for (var j = 0; j < 18; j++) g += '<circle cx="' + (-200 + (j % 6) * 9) + '" cy="' + (100 + Math.floor(j / 6) * 9) + '" r="2.2" fill="#8f9496"/>';   // speaker holes
  return place(x, y, s, g);
}
// the result screen in a 100 × 100 box (stretched by the caller): segmental figure, three labelled bars with numbers
function screenFace(o) {
  var k = clamp(o.k == null ? 1 : o.k), v = o.vals || { mus: 34.2, fat: 18.6, wat: 44.1 }, w = o.show === "water", g = "";
  g += '<rect width="100" height="100" fill="#f4f8fa"/><rect width="100" height="11" fill="#2f5d7a"/>';
  g += '<g transform="scale(.26 .46)">' + txt(14, 18, "Body Composition", 13, "#fff", 700, "start", "'Noto Sans'") + '</g>';
  // the segmental body figure, each segment shaded by how much it holds
  var sg = w ? ["#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4"] : ["#7fb6d6", "#5d9bc2", "#6aa6cb", "#4f86ab", "#5a90b4"];
  g += '<g transform="translate(4 14) scale(.95 1)"><ellipse cx="14" cy="8" rx="4.5" ry="5.5" fill="#d7a98d"/><rect x="7.5" y="15" width="13" height="30" rx="4" fill="' + sg[1] + '"/>' +
    '<rect x="1" y="16" width="5" height="28" rx="2.5" fill="' + sg[0] + '" transform="rotate(8 3.5 16)"/><rect x="22" y="16" width="5" height="28" rx="2.5" fill="' + sg[2] + '" transform="rotate(-8 24.5 16)"/>' +
    '<rect x="8" y="46" width="5.6" height="36" rx="2.8" fill="' + sg[3] + '"/><rect x="14.4" y="46" width="5.6" height="36" rx="2.8" fill="' + sg[4] + '"/></g>';
  var rows = w ? [["مية", "#4a8fc4", v.wat, .9]] : [["عضل", "#c0544a", v.mus, .72], ["دهون", "#d6a531", v.fat, .46], ["مية", "#4a8fc4", v.wat, .9]];
  rows.forEach(function (r, i) { var yy = 18 + i * 27;
    g += '<g transform="translate(96 ' + (yy + 6) + ') scale(.32 .56)">' + txt(0, 0, r[0], 20, "#2a3a44", 800, "start") + '</g>';
    g += '<rect x="36" y="' + (yy + 9) + '" width="44" height="9" rx="2" fill="#dde6ea"/><rect x="36" y="' + (yy + 9) + '" width="' + f(44 * r[3] * k) + '" height="9" rx="2" fill="' + r[1] + '"/>';
    g += '<g transform="translate(37 ' + (yy + 5.5) + ') scale(.3 .52)">' + txt(0, 0, (r[2] * k).toFixed(1) + " kg", 17, r[1], 800, "start", "'Noto Serif'") + '</g>';
  });
  return g;
}

// ════════ 5. A THIGH IN CROSS-SECTION (after MRI slices of the mid-thigh): skin, the fat under it with its septa, the
// fascia, the four quadriceps heads in front, the hamstrings behind, the adductors inside, the femur (cortex and marrow)
// and the femoral artery and vein. Drawn as a thick slice (a disc with its side band). o.cur 0..1 runs sparks; o.water dots.
var THIGH = (function () {   // outlines, in local units of a slice about 300 wide (front at the top, inside on the left)
  var out = [], i, n = 60; for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 150 + 10 * Math.cos(2 * a) - 8 * Math.sin(a) + 6 * Math.cos(3 * a + .4); out.push([Math.cos(a) * r * 1.02, Math.sin(a) * r * .94]); }
  var fas = out.map(function (p, i) { var a = i / n * Math.PI * 2, k = .78 + .05 * Math.sin(a * 2 + 1) - .04 * Math.cos(a); return [p[0] * k, p[1] * k]; });
  return { skin: out, fascia: fas };
})();
function thighCut(x, y, s, o) {
  o = o || {}; var t = now(), g = "", th = 34;
  // the side band of the slice (the thigh goes on below the cut)
  var band = THIGH.skin.map(function (p) { return [p[0], p[1] + th]; });
  g += shadow(0, 176, 170, 18, .25);
  g += '<path d="' + CR(band, true) + '" fill="' + C.SKIND + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M' + f(-156) + ' ' + f(0) + ' L' + f(-156) + ' ' + f(th) + ' A156 145 0 0 0 156 ' + th + ' L156 0 Z" fill="' + C.SKIN + '" opacity=".9"/>';
  for (i = 0; i < 26; i++) { var a = Math.PI * (i / 25); g += lin([Math.cos(a) * 154, Math.sin(a) * 141 + 4], [Math.cos(a) * 154, Math.sin(a) * 141 + th - 2], C.SKIND, 1, ' opacity=".5"'); }
  g += hatchBand([[60, 150], [150, 70]], 26, .5);
  // the cut face: skin, then fat with lobules and septa
  g += solid(THIGH.skin, C.SKINL, 2.6, "ibs");
  var fatR = THIGH.skin.map(function (p) { return [p[0] * .965, p[1] * .962]; });
  g += '<path d="' + CR(fatR, true) + '" fill="' + C.FAT + '" stroke="' + C.FATD + '" stroke-width="1.4"/>';
  g += clipTo(fatR, (function () { var q = ""; for (var j = 0; j < 140; j++) { var a = rnd(j) * Math.PI * 2, rr = 118 + rnd(j + 50) * 34, cx = Math.cos(a) * rr * 1.02, cy = Math.sin(a) * rr * .94, r0 = 6 + rnd(j + 99) * 7;
      q += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r0) + '" fill="' + C.FATL + '" stroke="' + C.FATD + '" stroke-width=".8" opacity=".85"/>'; }
    for (j = 0; j < 30; j++) { var a2 = j / 30 * Math.PI * 2 + rnd(j) * .2; q += lin([Math.cos(a2) * 112, Math.sin(a2) * 104], [Math.cos(a2 + .05) * 156, Math.sin(a2 + .05) * 146], C.FATD, 1, ' opacity=".55"'); }
    return q; })());
  // the fascia and the muscle groups inside it
  g += '<path d="' + CR(THIGH.fascia, true) + '" fill="' + C.MUSD + '" stroke="' + INK + '" stroke-width="2"/>';
  var groups = [   // centre, radii, rotation, colour shade: quadriceps (rectus, vastus lateralis, medialis, intermedius), hamstrings ×3, adductors ×2, sartorius, gracilis
    [10, -78, 40, 30, 0, 0], [80, -30, 44, 52, 25, 1], [-62, -50, 36, 40, -20, 1], [16, -22, 46, 24, 0, 2], [60, 62, 34, 36, 0, 1], [18, 88, 30, 26, 0, 0], [-28, 70, 32, 30, 0, 2], [-80, 16, 34, 44, 10, 0], [-58, 70, 22, 20, 0, 1], [-104, -18, 12, 16, 0, 2], [-104, 50, 12, 14, 0, 0]];
  var shade = [C.MUS, "#a93f37", "#c25a4f"];
  groups.forEach(function (m, j) { var pts = []; for (var q = 0; q < 22; q++) { var a = q / 22 * Math.PI * 2, rr = 1 + .08 * Math.sin(a * 3 + j); pts.push([m[0] + Math.cos(a) * m[2] * rr, m[1] + Math.sin(a) * m[3] * rr]); }
    var rot = m[4] * Math.PI / 180; pts = pts.map(function (p) { var dx = p[0] - m[0], dy = p[1] - m[1]; return [m[0] + dx * Math.cos(rot) - dy * Math.sin(rot), m[1] + dx * Math.sin(rot) + dy * Math.cos(rot)]; });
    g += clipTo(THIGH.fascia, solid(pts, shade[m[5]], 1.4, "ibs") + clipTo(pts, (function () { var d = ""; for (var u = 0; u < 34; u++) d += '<circle cx="' + f(m[0] + (rnd(u + j * 40) - .5) * m[2] * 1.8) + '" cy="' + f(m[1] + (rnd(u + j * 40 + 7) - .5) * m[3] * 1.8) + '" r="' + f(1.6 + rnd(u) * 1.6) + '" fill="' + C.MUSD + '" opacity=".45"/>'; return d; })()));
  });
  // the femur: cortex ring, marrow, a little posterior ridge (linea aspera)
  g += solid([[-30, -2], [-22, -24], [0, -32], [24, -24], [32, -2], [22, 22], [6, 30], [0, 38], [-8, 30], [-26, 20]], C.BONE, 2.2, "ibs");
  g += solid([[-17, -2], [-12, -16], [0, -20], [13, -15], [18, -2], [11, 13], [0, 17], [-12, 12]], C.MARROW, 1.4, "ibs");
  // the femoral artery and vein (medial, between the adductors and sartorius)
  g += ell(-74, -12, 9, 8, "#c0392b", 1.6) + ell(-74, -12, 4, 3.5, "#7b1e16", 0) + ell(-60, -4, 11, 9, "#4a6f8a", 1.6);
  // water: blue dots in the muscle, few in the fat; the current: sparks racing round the muscle, crawling in the fat
  if (o.water) for (var w2 = 0; w2 < 70; w2++) { var a3 = rnd(w2 + 500) * Math.PI * 2, rr3 = rnd(w2 + 600) * 100; g += '<circle cx="' + f(Math.cos(a3) * rr3) + '" cy="' + f(Math.sin(a3) * rr3 * .9) + '" r="2.4" fill="' + C.WATERL + '" stroke="' + C.WATERD + '" stroke-width=".8" opacity="' + f(o.water) + '"/>'; }
  if (o.cur) for (var c = 0; c < 10; c++) { var ph = (t * .6 + c / 10) % 1, a4 = ph * Math.PI * 2 + c, r4 = 60 + 30 * Math.sin(c); g += '<circle cx="' + f(Math.cos(a4) * r4) + '" cy="' + f(Math.sin(a4) * r4 * .9) + '" r="5" fill="url(#ibspark)" opacity="' + f(o.cur) + '"/>'; }
  return place(x, y, s, g);
}

// ════════ 6. MUSCLE (after an anatomical cut of skeletal muscle: the belly in its sheath, fascicles in the cut end, fibres pulled
// out with their stripes and nuclei) and FAT (after light micrographs and a 3D render of white adipose tissue: packed round
// adipocytes, each one big lipid droplet, a thin rim and a nucleus squeezed to the edge, a capillary between them) ════════
function muscleBlock(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  // the belly: a tapering spindle, cut square at the right, fibres along it
  var belly = [[-230, -40], [-150, -78], [-40, -96], [60, -96], [120, -92], [126, -60], [128, 0], [126, 60], [120, 92], [60, 96], [-40, 94], [-150, 72], [-230, 34], [-262, 0]];
  g += shadow(-40, 120, 230, 14, .25);
  g += solid(belly, C.MUS, 2.6, "ibs");
  g += clipTo(belly, (function () { var d = ""; for (var i = 0; i < 26; i++) { var yy = -92 + i * 7.4; d += '<path d="M-270 ' + f(yy * .4) + ' Q-120 ' + f(yy * 1.02) + ' 130 ' + f(yy) + '" stroke="' + (i % 2 ? C.MUSD : C.MUSL) + '" stroke-width="' + (i % 2 ? 1.4 : 1) + '" fill="none" opacity=".6"/>'; } return d; })());
  g += hatchBand([[-200, 60], [-40, 88], [110, 86]], 20, .55);
  // the tendon into the bone at the left
  g += solid([[-262, 0], [-300, -8], [-340, -10], [-344, 8], [-300, 10]], "#efe3cf", 2, "ibs") + lin([-336, -2], [-268, -1], "#cdbb9a", 1.2);
  // the cut end: an ellipse packed with fascicles (each with fibre dots and its perimysium)
  g += ell(126, 0, 34, 96, "#f0d2c0", 2.4);
  var fp = [[126, -62, 16, 26], [132, -14, 18, 26], [124, 36, 16, 24], [116, 74, 12, 16], [140, 70, 8, 14], [110, -24, 9, 20], [112, 12, 9, 18], [140, 18, 9, 18]];
  fp.forEach(function (q, j) { g += ell(q[0], q[1], q[2] * .55, q[3], C.MUS, 1.2); for (var u = 0; u < 9; u++) g += '<circle cx="' + f(q[0] + (rnd(u + j * 9) - .5) * q[2] * .8) + '" cy="' + f(q[1] + (rnd(u + j * 9 + 3) - .5) * q[3] * 1.5) + '" r="1.6" fill="' + C.MUSD + '"/>'; });
  // three fibres pulled out of the cut, striated, with nuclei
  [[-18, 0], [20, 1], [52, 2]].forEach(function (q, j) { var y0 = q[0];
    var fb = [[140, y0 - 6], [240, y0 - 8 - j * 10], [330, y0 - 14 - j * 22], [334, y0 - 2 - j * 22], [244, y0 + 4 - j * 10], [140, y0 + 6]];
    g += solid(fb, C.MUSL, 1.6, "ibs");
    for (var u = 0; u < 22; u++) { var k = u / 22, ax = lerp(150, 326, k), ay = lerp(y0, y0 - 8 - j * 22, k); g += lin([ax, ay - 6], [ax + 2, ay + 6], C.MUSD, .9, ' opacity=".7"'); }
    g += ell(lerp(150, 326, .4), lerp(y0, y0 - 8 - j * 22, .4) - 3, 5, 2, "#4a6f8a", .8) + ell(lerp(150, 326, .75), lerp(y0, y0 - 8 - j * 22, .75) + 3, 5, 2, "#4a6f8a", .8);
  });
  // water in it (drops between the fibres) and the current racing along the fibres
  if (o.water) for (var w = 0; w < 26; w++) g += drop(-200 + rnd(w + 70) * 310, -70 + rnd(w + 80) * 140, 5 + rnd(w) * 3, o.water);
  if (o.cur) for (var c = 0; c < 9; c++) { var ph = (t * .9 + c / 9) % 1, yy2 = -64 + c * 16; g += spark(lerp(-240, 120, ph), yy2 * (1 - .3 * (1 - ph)), 9, o.cur) + lin([lerp(-240, 120, ph) - 40, yy2 * (1 - .3 * (1 - ph))], [lerp(-240, 120, ph) - 8, yy2 * (1 - .3 * (1 - ph))], C.CUR, 2.4, ' opacity="' + f(.6 * o.cur) + '"'); }
  return place(x, y, s, g);
}
function drop(cx, cy, r, op) { return '<path d="M' + f(cx) + ' ' + f(cy - r * 1.6) + ' Q' + f(cx + r) + ' ' + f(cy - r * .2) + ' ' + f(cx + r) + ' ' + f(cy + r * .3) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx - r) + ' ' + f(cy + r * .3) + ' Q' + f(cx - r) + ' ' + f(cy - r * .2) + ' ' + f(cx) + ' ' + f(cy - r * 1.6) + ' Z" fill="' + C.WATER + '" stroke="' + C.WATERD + '" stroke-width="1" opacity="' + f(op == null ? 1 : op) + '"/><circle cx="' + f(cx - r * .35) + '" cy="' + f(cy - r * .1) + '" r="' + f(r * .25) + '" fill="#fff" opacity="' + f(.8 * (op == null ? 1 : op)) + '"/>'; }
function spark(cx, cy, r, op) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 1.8) + '" fill="url(#ibspark)" opacity="' + f(op) + '"/><path d="M' + f(cx - r * .3) + ' ' + f(cy - r * .9) + ' L' + f(cx + r * .4) + ' ' + f(cy - r * .1) + ' L' + f(cx - r * .1) + ' ' + f(cy + r * .05) + ' L' + f(cx + r * .3) + ' ' + f(cy + r * .9) + '" stroke="#fff" stroke-width="1.6" fill="none" opacity="' + f(op) + '"/>'; }
// adipocytes packed like soap bubbles: a jittered grid of centres, each cell a rounded polygon toward its neighbours
function fatTissue(x, y, s, o) {
  o = o || {}; var t = now(), g = "", W = o.w || 520, H = o.h || 420, R = o.r || 46;
  var cells = []; for (var r = 0; r * R * 1.6 < H + R; r++) for (var c = 0; c * R * 1.85 < W + R; c++) { var i = cells.length; cells.push([-W / 2 + c * R * 1.85 + (r % 2) * R * .92 + (rnd(i) - .5) * R * .35, -H / 2 + r * R * 1.6 + (rnd(i + 40) - .5) * R * .3, R * (.88 + rnd(i + 90) * .22)]); }
  g += '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" fill="#f6e7c7"/>';
  // a capillary snaking between the cells with red cells in it
  var cap = [[-W / 2, -20], [-W / 4, 30], [0, -10], [W / 4, 40], [W / 2, 0]];
  g += line(cap, "#9c2f28", 12) + line(cap, "#d9544a", 8);
  for (var b = 0; b < 12; b++) { var p = along(cap, (b / 12 + t * .05) % 1); g += ell(p[0], p[1], 4.5, 3, "#b3352d", .6); }
  cells.forEach(function (q, i) { var pts = []; for (var a = 0; a < 18; a++) { var an = a / 18 * Math.PI * 2, rr = q[2] * (1 + .06 * Math.sin(an * 3 + i)) + alive(t, i + a * .1, .8, 1.2); pts.push([q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr * .92]); }
    g += solid(pts, C.FAT, 1.8, "ibv");
    var hl = pts.map(function (p) { return [q[0] + (p[0] - q[0]) * .82, q[1] + (p[1] - q[1]) * .82]; });
    g += '<path d="' + CR(hl, true) + '" fill="none" stroke="' + C.FATL + '" stroke-width="2" opacity=".8"/>';
    var na = rnd(i + 7) * Math.PI * 2; g += '<path d="M' + f(q[0] + Math.cos(na - .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na - .35) * q[2] * .8) + ' Q' + f(q[0] + Math.cos(na) * q[2] * 1.02) + ' ' + f(q[1] + Math.sin(na) * q[2] * .96) + ' ' + f(q[0] + Math.cos(na + .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na + .35) * q[2] * .8) + ' Q' + f(q[0] + Math.cos(na) * q[2] * .88) + ' ' + f(q[1] + Math.sin(na) * q[2] * .82) + ' ' + f(q[0] + Math.cos(na - .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na - .35) * q[2] * .8) + '" fill="#7a5a9a" stroke="' + INK + '" stroke-width=".8"/>';   // the nucleus pressed to the rim
    g += '<ellipse cx="' + f(q[0] - q[2] * .32) + '" cy="' + f(q[1] - q[2] * .34) + '" rx="' + f(q[2] * .22) + '" ry="' + f(q[2] * .12) + '" fill="#fff" opacity=".55" transform="rotate(-30 ' + f(q[0] - q[2] * .32) + ' ' + f(q[1] - q[2] * .34) + ')"/>';
  });
  // the current crawling: a few sparks that move slowly and stop at cell walls, with little × marks
  if (o.cur) for (var c2 = 0; c2 < 5; c2++) { var ph = (t * .12 + c2 / 5) % 1, sx = lerp(-W / 2, -W / 2 + W * .45, ph), sy = -H / 2 + 60 + c2 * (H - 120) / 4; g += spark(sx, sy, 7, o.cur * (1 - ph * .7)); }
  return place(x, y, s, clipD('M' + (-W / 2) + ' ' + (-H / 2) + ' h' + W + ' v' + H + ' h' + (-W) + ' Z', g));
}

// ════════ 7. THE ANALOGY: A CAR ON ASPHALT, A CAR STUCK IN SAND (a hatchback traced from a side photo: bonnet, A-pillar,
// roof, hatch, wheel arches, doors, windows, mirror, lights, tyres with alloy rims) ════════
function car(x, y, s, o) {
  o = o || {}; var t = now(), g = "", spin = (o.spin || 0) * 360, sink = o.sink || 0;
  var body = [[-150, -18], [-148, -44], [-132, -54], [-80, -60], [-52, -98], [-20, -108], [52, -108], [92, -100], [128, -64], [150, -58], [156, -40], [154, -16], [130, -14], [126, -34], [112, -48], [84, -48], [70, -34], [66, -14], [-70, -14], [-74, -34], [-88, -48], [-116, -48], [-130, -34], [-134, -18]];
  g += shadow(0, 4, 150, 8, .35);
  g += solid(body, o.col || "#b5473a", 2.4, "ibs");
  g += box([[-46, -94], [-20, -102], [20, -102], [20, -64], [-62, -62]], "#cfe0e8", 1.8, 4) + box([[26, -102], [50, -102], [84, -96], [114, -66], [26, -64]], "#cfe0e8", 1.8, 4);   // windows
  g += '<path d="M-40 -96 L-20 -100 L-36 -66 L-50 -66 Z" fill="#fff" opacity=".5"/><path d="M34 -100 L48 -100 L32 -66 L28 -66 Z" fill="#fff" opacity=".5"/>';
  g += lin([22, -102], [22, -16], INK, 1.8) + lin([-64, -60], [-68, -16], INK, 1.4) + lin([116, -62], [118, -18], INK, 1.4) + lin([-6, -54], [10, -54], INK, 2.4) + lin([66, -54], [80, -54], INK, 2.4);   // door lines and handles
  g += '<path d="M-60 -64 L-72 -70 L-74 -62 L-62 -58 Z" fill="' + (o.col || "#b5473a") + '" stroke="' + INK + '" stroke-width="1.4"/>';   // mirror
  g += box([[-150, -40], [-138, -46], [-130, -40], [-148, -34]], "#f6e7a8", 1.2, 2) + box([[146, -54], [154, -52], [155, -40], [146, -42]], "#d9544a", 1.2, 2);   // lights
  g += hatchBand([[-140, -22], [150, -22]], 10, .6);
  [[-102, -14], [98, -14]].forEach(function (w) { var cx = w[0], cy = w[1] + 0;
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="31" fill="url(#ibrub)" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + cx + '" cy="' + cy + '" r="19" fill="url(#ibsteel)" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var k = 0; k < 5; k++) { var a = (k / 5 * 360 + spin) * Math.PI / 180; g += lin([cx + Math.cos(a) * 5, cy + Math.sin(a) * 5], [cx + Math.cos(a) * 17, cy + Math.sin(a) * 17], "#6d757b", 3.2); }
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#4a5055" stroke="' + INK + '" stroke-width="1"/>';
    for (var k2 = 0; k2 < 16; k2++) { var a2 = (k2 / 16 * 360 + spin) * Math.PI / 180; g += lin([cx + Math.cos(a2) * 26, cy + Math.sin(a2) * 26], [cx + Math.cos(a2) * 30, cy + Math.sin(a2) * 30], "#111", 1.6); }
  });
  return place(x, y + sink * 26, s, g, o.tilt || 0);
}
function carRoads(x, y, s, o) {
  o = o || {}; var t = now(), g = "", ph = (t * .5) % 1;
  // top: asphalt with a dashed centre line, the car moving fast (speed lines, wheel spin)
  g += box([[-300, -60], [300, -60], [300, 40], [-300, 40]], "#55524d", 2.4, 2);
  for (var i = 0; i < 260; i++) g += '<circle cx="' + f(-296 + rnd(i) * 592) + '" cy="' + f(-56 + rnd(i + 3) * 92) + '" r=".9" fill="' + (i % 2 ? "#7a766f" : "#3a3733") + '"/>';
  for (var d = 0; d < 7; d++) { var dx = ((d * 100 - ph * 400) % 700 + 700) % 700 - 330; g += '<rect x="' + f(dx) + '" y="-12" width="54" height="7" fill="#f4ead2"/>'; }
  g += car(40, -14, .8, { spin: t * 3, col: "#b5473a" });
  for (var k = 0; k < 4; k++) g += lin([-170 - k * 18, -100 + k * 18], [-110 - k * 10, -100 + k * 18], INK, 2, ' opacity=".5"');
  // bottom: a sand dune, the car sunk to its hubs, sand thrown back from a spinning wheel
  var sy = 200;
  g += '<path d="M-300 ' + (sy + 40) + ' Q-200 ' + (sy - 10) + ' -60 ' + (sy + 6) + ' Q80 ' + (sy + 20) + ' 160 ' + (sy - 6) + ' Q240 ' + (sy - 24) + ' 300 ' + (sy + 4) + ' L300 ' + (sy + 120) + ' L-300 ' + (sy + 120) + ' Z" fill="#e2c48e" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var j = 0; j < 220; j++) g += '<circle cx="' + f(-296 + rnd(j + 900) * 592) + '" cy="' + f(sy + 20 + rnd(j + 901) * 96) + '" r="1" fill="#b99a62" opacity=".8"/>';
  g += hatchBand([[-300, sy + 110], [300, sy + 110]], 20, .4);
  g += car(10, sy + 46, .8, { spin: t * 4, col: "#4a6f8a", tilt: -4 });
  g += '<path d="M-300 ' + (sy + 52) + ' Q-150 ' + (sy + 18) + ' -40 ' + (sy + 30) + ' Q90 ' + (sy + 40) + ' 300 ' + (sy + 30) + ' L300 ' + (sy + 120) + ' L-300 ' + (sy + 120) + ' Z" fill="#e8cf9d" stroke="' + INK + '" stroke-width="2"/>';   // the sand in front of the wheels
  for (var q = 0; q < 18; q++) { var p = (t * 1.4 + q / 18) % 1, ax = -76 - p * 90, ay = sy + 20 - Math.sin(p * Math.PI) * 60 - rnd(q) * 20; g += '<circle cx="' + f(ax) + '" cy="' + f(ay) + '" r="' + f(2 + rnd(q + 5) * 2) + '" fill="#c9a46a" opacity="' + f(1 - p) + '"/>'; }
  return place(x, y, s, g);
}

// ════════ 8. THE BODY FROM THE FRONT, WITH THE CURRENT'S PATH (the shared person kit; grips in both hands, arms a little out) ════════
// o.path: list of segment names to light: "ra" right arm, "la", "tr" trunk, "rl" right leg, "ll"; o.k 0..1 how far the light has run;
// o.seg: colour each segment and show its number; o.water 0..1 fills the body with salty water to that height
function bodyFront(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  var pose = { x: 0, y: 0, s: 1, outfit: "gym", breath: .5 + .5 * Math.sin(t * 1.6), arms: [{ rel: [-26, 128], bend: 1, hand: "fist" }, { rel: [26, 128], bend: -1, hand: "fist" }], face: o.face || { mouth: "neutral", eyes: 1 } };
  var P = PERSON.front(pose), J = P.joints;
  g += shadow(0, 212, 70, 9, .3);
  g += o.ghost ? '<g opacity="' + o.ghost + '">' + P.svg + '</g>' : P.svg;
  // grips in the fists
  [0, 1].forEach(function (i) { var w = J.wr[i]; g += grip(w[0] + (i ? 6 : -6), w[1] - 12, 1, 90).svg; });
  // the water inside the body: a blue fill clipped to a body silhouette, salt crystals sparkling
  if (o.water) { var lvl = 200 - 420 * o.water;
    var sil = [J.wr[0], J.el[0], J.sh[0], [J.sh[0][0] + 6, J.sh[0][1] - 18], [0, J.sh[0][1] - 26], [J.sh[1][0] - 6, J.sh[1][1] - 18], J.sh[1], J.el[1], J.wr[1], [J.hip[1][0] + 18, J.hip[1][1] - 20], J.knee[1], J.ankle[1], [J.ankle[1][0] - 6, J.ankle[1][1]], [6, J.hip[0][1] + 20], [J.ankle[0][0] + 6, J.ankle[0][1]], J.ankle[0], J.knee[0], [J.hip[0][0] - 18, J.hip[0][1] - 20]];
    var lim = function (a, b, w) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="#000" stroke-width="' + w + '" stroke-linecap="round"/>'; };
    var mask = lim(J.sh[0], J.el[0], 24) + lim(J.el[0], J.wr[0], 18) + lim(J.sh[1], J.el[1], 24) + lim(J.el[1], J.wr[1], 18) + lim(J.hip[0], J.knee[0], 34) + lim(J.knee[0], J.ankle[0], 24) + lim(J.hip[1], J.knee[1], 34) + lim(J.knee[1], J.ankle[1], 24) +
      '<rect x="' + f(J.sh[0][0] - 4) + '" y="' + f(J.sh[0][1] - 8) + '" width="' + f(J.sh[1][0] - J.sh[0][0] + 8) + '" height="' + f(J.hip[0][1] - J.sh[0][1] + 24) + '" rx="22"/>' + '<ellipse cx="' + f(J.head[0]) + '" cy="' + f(J.head[1]) + '" rx="24" ry="29"/>';
    g += '<mask id="ibwat" maskUnits="userSpaceOnUse" x="-300" y="-300" width="600" height="700"><g>' + mask.replace(/#000/g, "#fff").replace(/<rect /, '<rect fill="#fff" ').replace(/<ellipse /, '<ellipse fill="#fff" ') + '</g></mask>';
    g += '<g mask="url(#ibwat)"><rect x="-120" y="' + f(lvl) + '" width="240" height="420" fill="' + C.WATER + '" opacity=".62"/>' +
      '<path d="M-120 ' + f(lvl) + ' Q-60 ' + f(lvl - 6 + alive(t, 1, 3)) + ' 0 ' + f(lvl) + ' T120 ' + f(lvl) + '" stroke="#e8f4fa" stroke-width="2.4" fill="none"/>';
    for (var k = 0; k < 40; k++) { var sx = -70 + rnd(k + 300) * 140, sy = lvl + 10 + rnd(k + 301) * (200 - lvl); g += '<rect x="' + f(sx) + '" y="' + f(sy + alive(t, k, 2)) + '" width="3" height="3" fill="#fff" transform="rotate(45 ' + f(sx) + ' ' + f(sy) + ')" opacity=".9"/>'; }
    g += '</g>';
  }
  // segment colours and numbers
  if (o.seg) { var SG = segPaths(J), cols = { ra: "#c0544a", la: "#d9766a", tr: "#4a6f8a", rl: "#5e653a", ll: "#7d8a4f" };
    Object.keys(SG).forEach(function (n) { g += '<path d="' + SG[n] + '" stroke="' + cols[n] + '" stroke-width="' + (n === "tr" ? 54 : n[1] === "a" ? 18 : 28) + '" stroke-linecap="round" fill="none" opacity="' + f(.55 * o.seg) + '"/>'; });
  }
  // the current's path: a glowing blue line with sparks running along it
  if (o.path) { var SG2 = segPaths(J, true), d = o.path.map(function (n) { return SG2[n]; }).join(" ");
    g += '<path d="' + d + '" stroke="' + C.CUR + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35" pathLength="1" stroke-dasharray="' + f(o.k == null ? 1 : o.k) + ' 1"/>';
    g += '<path d="' + d + '" stroke="' + C.CURL + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 7" stroke-dashoffset="' + f(-t * 40) + '" opacity=".95"/>';
  }
  return { svg: place(x, y, s, g), J: J };
}
// the five segments as stroke paths through the joints (for colour), or one path hand → foot pieces (for the current)
function segPaths(J, run) {
  var M = function (p) { return f(p[0]) + ' ' + f(p[1]); }, mid = [0, (J.sh[0][1] + J.hip[0][1]) / 2];
  if (run) return { ra: 'M' + M(J.wr[0]) + ' L' + M(J.el[0]) + ' L' + M(J.sh[0]), la: 'M' + M(J.wr[1]) + ' L' + M(J.el[1]) + ' L' + M(J.sh[1]),
    tr: 'M' + M(J.sh[0]) + ' Q' + M([J.sh[0][0] + 20, mid[1]]) + ' ' + M(J.hip[0]), trl: 'M' + M(J.sh[1]) + ' Q' + M([J.sh[1][0] - 20, mid[1]]) + ' ' + M(J.hip[1]),
    rl: 'M' + M(J.hip[0]) + ' L' + M(J.knee[0]) + ' L' + M(J.ankle[0]), ll: 'M' + M(J.hip[1]) + ' L' + M(J.knee[1]) + ' L' + M(J.ankle[1]) };
  return { ra: 'M' + M(J.wr[0]) + ' L' + M(J.el[0]) + ' L' + M(J.sh[0]), la: 'M' + M(J.wr[1]) + ' L' + M(J.el[1]) + ' L' + M(J.sh[1]),
    tr: 'M' + M([0, J.sh[0][1] + 18]) + ' L' + M([0, J.hip[0][1] - 6]), rl: 'M' + M(J.hip[0]) + ' L' + M(J.knee[0]) + ' L' + M(J.ankle[0]), ll: 'M' + M(J.hip[1]) + ' L' + M(J.knee[1]) + ' L' + M(J.ankle[1]) };
}

// ════════ 9. CELLS AS WATER BALLOONS (a membrane of lipid beads, the water inside with a nucleus, the water between cells);
// the slow wave goes round them, the fast wave goes through ════════
function cellsField(x, y, s, o) {
  o = o || {}; var t = now(), g = "", W = 560, H = 420, mode = o.mode || "both";
  g += '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" fill="#d6e8f1"/>';
  for (var i = 0; i < 90; i++) g += '<circle cx="' + f(-W / 2 + rnd(i + 40) * W) + '" cy="' + f(-H / 2 + rnd(i + 41) * H) + '" r="1.6" fill="' + C.WATERD + '" opacity=".35"/>';   // the water between the cells
  var cells = [[-200, -120], [-60, -130], [80, -118], [215, -128], [-140, 0], [0, 4], [140, -4], [-210, 124], [-70, 128], [70, 124], [210, 128], [270, 10], [-270, 4]];
  cells.forEach(function (q, j) { var r = 58 + rnd(j) * 6, pts = []; for (var a = 0; a < 24; a++) { var an = a / 24 * Math.PI * 2, rr = r * (1 + .05 * Math.sin(an * 3 + j) + .02 * Math.sin(t * 2 + an * 2 + j)); pts.push([q[0] + Math.cos(an) * rr * 1.08, q[1] + Math.sin(an) * rr * .86]); }
    g += solid(pts, "#a9d0e4", 2.4, "ibv");
    var inner = pts.map(function (p) { return [q[0] + (p[0] - q[0]) * .9, q[1] + (p[1] - q[1]) * .9]; });
    g += '<path d="' + CR(inner, true) + '" fill="none" stroke="#e6c96e" stroke-width="2" stroke-dasharray="1.5 3" opacity=".9"/>';   // the lipid layer of the membrane
    g += ell(q[0] + 12, q[1] + 6, 17, 14, "#8d77b0", 1.6) + ell(q[0] + 16, q[1] + 3, 5, 4, "#5f4a85", 0);
    g += '<ellipse cx="' + f(q[0] - r * .45) + '" cy="' + f(q[1] - r * .4) + '" rx="' + f(r * .22) + '" ry="' + f(r * .1) + '" fill="#fff" opacity=".7" transform="rotate(-30 ' + f(q[0] - r * .45) + ' ' + f(q[1] - r * .4) + ')"/>';
  });
  // the slow wave: a long gentle wave weaving in the gaps; the fast wave: a tight one straight through the middle row
  if (mode !== "fast" && mode !== "none") { var d = "M" + (-W / 2) + " -62"; for (var xx = -W / 2; xx <= W / 2; xx += 6) d += " L" + xx + " " + f(-62 + 14 * Math.sin(xx / 70 * Math.PI)); g += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="' + f(o.k == null ? 2000 : o.k * 2000) + ' 2000"/>'; }
  if (mode !== "slow" && mode !== "none") { var d2 = "M" + (-W / 2) + " 4"; for (var x2 = -W / 2; x2 <= W / 2; x2 += 2) d2 += " L" + x2 + " " + f(4 + 12 * Math.sin(x2 / 11 * Math.PI)); g += '<path d="' + d2 + '" stroke="' + C.CUR + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="' + f(o.k2 == null ? 4000 : o.k2 * 4000) + ' 4000"/>'; }
  return place(x, y, s, clipD('M' + (-W / 2) + ' ' + (-H / 2) + ' h' + W + ' v' + H + ' h' + (-W) + ' Z', g));
}

// ════════ 10. THE SUM (a flat chart: kept flat) — your weight on the scale = water + the rest of the lean body + fat ════════
function stackChart(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 3 : o.k, g = '<g data-flat="1">', W = 150, B = 160, h = function (v) { return v * 4.2; };
  var parts = [[44.1, C.WATER, "مية", "44.1"], [16.1, "#b9a77a", "بروتين ومعادن", "16.1"], [18.6, C.FAT, "دهون", "18.6"]];
  var yy = B;
  parts.forEach(function (p, i) { if (i >= k) return; var ph = h(p[0]); yy -= ph;
    g += '<rect x="' + (-W / 2) + '" y="' + f(yy) + '" width="' + W + '" height="' + f(ph) + '" fill="' + p[1] + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      (i === 2 ? '<rect x="' + (-W / 2) + '" y="' + f(yy) + '" width="' + W + '" height="' + f(ph) + '" fill="url(#ibh)"/>' : '') +
      txt(0, yy + ph / 2 + 10, p[3], 30, i === 0 ? "#fff" : INK, 800, "middle", "'Noto Serif'") + txt(W / 2 + 18, yy + ph / 2 + 8, p[2], 24, i === 0 ? C.WATERD : i === 2 ? "#a77a12" : OLIVE, 800, "end");
  });
  g += lin([-W / 2 - 30, B], [W / 2 + 30, B], INK, 3);
  if (k >= 3) g += txt(0, B - h(78.8) - 14, "على الميزان: 78.8 kg", 24, INK, 800, "middle");
  if (o.brace) g += '<path d="M' + (-W / 2 - 16) + ' ' + B + ' Q' + (-W / 2 - 30) + ' ' + f(B - h(30)) + ' ' + (-W / 2 - 24) + ' ' + f(B - h(60.2) / 2) + ' Q' + (-W / 2 - 30) + ' ' + f(B - h(45)) + ' ' + (-W / 2 - 16) + ' ' + f(B - h(60.2)) + '" stroke="' + OLIVE + '" stroke-width="3" fill="none"/>' + txt(-W / 2 - 36, B - h(30), "من غير دهون", 22, OLIVE, 800, "start");
  return place(x, y, s, g + '</g>');
}

// ════════ 11. THE GULP OF WATER (a torso cut-away: oesophagus, the stomach traced from an anatomy plate — fundus, body,
// greater curve, the pylorus into the duodenum — with the water sloshing in it, and the current's path that runs down the
// arm and leg without going through it) ════════
function stomach(x, y, s, o) {
  o = o || {}; var t = now(), g = "", lv = o.level == null ? .7 : o.level;
  var st = [[-8, -96], [4, -86], [30, -92], [58, -84], [76, -60], [80, -24], [70, 14], [48, 44], [18, 62], [-16, 70], [-44, 66], [-62, 54], [-60, 40], [-40, 40], [-16, 38], [12, 26], [30, 4], [36, -22], [24, -50], [4, -64], [-8, -74]];
  g += solid([[-14, -170], [-2, -170], [-2, -92], [-14, -92]], "#e9a3a0", 1.8, "ibs");   // the oesophagus
  g += solid(st, "#e79a93", 2.6, "ibs");
  var inner = st.map(function (p) { return [p[0] * .86 + 6, p[1] * .86 - 2]; }), top = 70 - lv * 150;
  g += clipTo(inner, '<rect x="-80" y="' + f(top + alive(t, 2, 2)) + '" width="180" height="200" fill="' + C.WATER + '" opacity=".85"/><path d="M-80 ' + f(top) + ' Q-20 ' + f(top - 8 + alive(t, 1, 4, 2.5)) + ' 30 ' + f(top) + ' T120 ' + f(top) + '" stroke="#e8f4fa" stroke-width="3" fill="none"/>' +
    (function () { var b = ""; for (var i = 0; i < 9; i++) { var p = (t * .3 + i / 9) % 1; b += '<circle cx="' + f(-20 + rnd(i) * 60) + '" cy="' + f(60 - p * (60 - top)) + '" r="' + f(2 + rnd(i + 3) * 3) + '" fill="none" stroke="#e8f4fa" stroke-width="1.2" opacity="' + f(1 - p) + '"/>'; } return b; })());
  for (var r = 0; r < 7; r++) g += '<path d="M' + f(-30 + r * 14) + ' ' + f(-60 + r * 6) + ' Q' + f(-10 + r * 14) + ' ' + f(-20 + r * 8) + ' ' + f(-40 + r * 16) + ' ' + f(30 + r * 4) + '" stroke="#c46f69" stroke-width="1.4" fill="none" opacity=".45"/>';   // rugae
  g += solid([[-62, 54], [-90, 60], [-110, 78], [-104, 92], [-84, 80], [-60, 70]], "#e7a59e", 2, "ibs");   // pylorus into the duodenum
  return place(x, y, s, g);
}

// ════════ 12. A SMALL BATHROOM SCALE'S DISPLAY and a big number tag ════════
function lcdNum(x, y, s, txtv, col) { var g = box([[-90, -36], [90, -36], [90, 36], [-90, 36]], "#2b3a44", 2.4, 8) + box([[-80, -26], [80, -26], [80, 26], [-80, 26]], "#bcd7a8", 1.4, 4) + txt(0, 16, txtv, 40, col || "#26331c", 800, "middle", "'Noto Serif'"); return place(x, y, s, g); }
// a wide short tube and a thin long tube (for the trunk and the arm): the same material, the current through both
function tube(x, y, s, len, rad, o) {
  o = o || {}; var t = now(), g = "", col = o.col || C.MUS;
  g += solid([[0, -rad], [len, -rad], [len, rad], [0, rad]], col, 2.4, "ibs");
  g += ell(0, 0, rad * .32, rad, "#f0d2c0", 2.2) + ell(len, 0, rad * .32, rad, col, 2.2);
  g += hatchBand([[10, rad - 6], [len - 10, rad - 6]], 10, .5);
  if (o.cur) { var n = Math.round(rad / 7); for (var i = 0; i < n; i++) { var ph = (t * (o.speed || .6) + i / n) % 1, yy = -rad + 8 + i * (2 * rad - 16) / Math.max(1, n - 1); g += spark(len * ph, yy, 6, o.cur); } }
  return place(x, y, s, g);
}

function eyeCross(x, y, s) {   // an eye in a tag, struck through: "it never saw"
  var g = shadow(0, 70, 90, 10, .25) + '<circle r="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="4"/>';
  g += '<path d="M-56 0 Q0 -46 56 0 Q0 46 -56 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle r="20" fill="#6a4a32" stroke="' + INK + '" stroke-width="2.4"/><circle r="9" fill="#1d1510"/><circle cx="-6" cy="-7" r="4" fill="#fff"/>';
  g += lin([-58, -58], [58, 58], ORANGE, 11) + lin([-58, -58], [58, 58], "#fbf8f1", 3, ' opacity=".35"');
  return place(x, y, s, g);
}
function kettlebell(x, y, s, col) { var g = shadow(0, 2, 30, 5, .3) + '<path d="M-16 -44 Q-18 -72 0 -72 Q18 -72 16 -44" stroke="' + INK + '" stroke-width="11" fill="none"/><path d="M-16 -44 Q-18 -72 0 -72 Q18 -72 16 -44" stroke="#3a3e43" stroke-width="7" fill="none"/>' +
  solid([[-26, -40], [0, -50], [26, -40], [32, -14], [22, 0], [-22, 0], [-32, -14]], col || "#3a3e43", 2.2, "ibv") + txt(0, -16, "12", 13, "#d9d4c6", 800, "middle", "'Noto Sans'"); return place(x, y, s, g); }
function towel(x, y, s) { var g = solid([[0, 0], [60, -4], [62, 70], [50, 82], [6, 84], [-2, 70]], "#f1ebdc", 2, "ibs"); for (var i = 0; i < 6; i++) g += lin([6 + i * 9, 4], [8 + i * 8, 78], "#d6ccb5", 1.2); g += '<rect x="2" y="64" width="58" height="7" fill="#4a6f8a" opacity=".8"/>'; return place(x, y, s, g); }

Object.assign(API, { eyeCross: eyeCross, kettlebell: kettlebell, towel: towel,  screenFront: screenFront, screenFace: screenFace, thighCut: thighCut, muscleBlock: muscleBlock, fatTissue: fatTissue, drop: drop, spark: spark, car: car, carRoads: carRoads,
  bodyFront: bodyFront, segPaths: segPaths, cellsField: cellsField, stackChart: stackChart, stomach: stomach, lcdNum: lcdNum, tube: tube, grip: grip });

return API;
})();
