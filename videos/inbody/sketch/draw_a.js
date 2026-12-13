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
//=include _base.js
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
//=include draw_b.js
return API;
})();
