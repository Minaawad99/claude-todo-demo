/* «البيبي بيصرّخ في البانيو» — the episode's own drawings in the «اسكتش» hand after «الولادة»: solid fills with volume (light
   top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes from the
   reference photos in refs/SOURCES.md: a moulded plastic baby tub (rolled rim, tapered walls, soap ledge), the skin in
   section (epidermis, dermis, fat) with a film of water evaporating, a bath thermometer, a plastic jug, a terry washcloth,
   a shower and towel rail. The baby and the mother come from the shared person kit (PERSON.baby, PERSON.side, PERSON.front).
   Each drawing works in its own local units and is placed with (x, y, s). */
var BB = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var TUB = "#8fc1d8", TUBD = "#5f97b3", TUBL = "#c9e4ef", WAT = "#9fd0e6", WATD = "#5e9ec0", SKIN = "#efb79c", SKIND = "#cf8d74",
    DERM = "#e9a08e", DERMD = "#c97b6a", FAT = "#f3dc9a", FATD = "#d6b968", TOWEL = "#f3efe6", TOWELD = "#cfc6b4", STEEL = "#c9cfd4";
var DEFS = '<defs><pattern id="bbh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".3"/></pattern>' +
  '<radialGradient id="bbv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></radialGradient>' +
  '<linearGradient id="bbtub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6fa7c2"/><stop offset=".25" stop-color="#b9dcea"/><stop offset=".55" stop-color="#8fc1d8"/><stop offset="1" stop-color="#4f87a3"/></linearGradient>' +
  '<linearGradient id="bbwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe2f0" stop-opacity=".78"/><stop offset="1" stop-color="#5e9ec0" stop-opacity=".85"/></linearGradient>' +
  '<linearGradient id="bbair" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7fb0cf" stop-opacity=".35"/><stop offset="1" stop-color="#7fb0cf" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="bbglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".4" stop-color="#e8f1f5" stop-opacity=".6"/><stop offset="1" stop-color="#9fb6c2" stop-opacity=".8"/></linearGradient>' +
  '<linearGradient id="bbheat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#bd552f"/><stop offset="1" stop-color="#bd552f" stop-opacity="0"/></linearGradient>' +
  '<filter id="bbsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="bbsoft"><feGaussianBlur stdDeviation="4"/></filter><filter id="bbblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter></defs>';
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
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "bbc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "bbc" + (++CID); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatch(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bbh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bbv') + ')"/><path d="' + d + '" fill="#000" filter="url(#bbsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function arrow(a, b, col, w, head) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = head || 12; return line([a, b], col, w || 3) + '<path d="M' + f(b[0] + Math.cos(ang) * 4) + ' ' + f(b[1] + Math.sin(ang) * 4) + ' L' + f(b[0] - Math.cos(ang - .5) * h) + ' ' + f(b[1] - Math.sin(ang - .5) * h) + ' L' + f(b[0] - Math.cos(ang + .5) * h) + ' ' + f(b[1] - Math.sin(ang + .5) * h) + ' Z" fill="' + col + '"/>'; }
function wavyUp(x, y, h, col, ph, w) { var p = []; for (var i = 0; i <= 10; i++) p.push([x + Math.sin(i * .9 + ph) * 6, y - i * h / 10]); return line(p, col, w || 2.2); }

// ── the baby tub, from the side (after photos of a moulded plastic baby bath): a rolled rim, walls that taper to a rounded
//  bottom, a moulded seat bump, and the near wall cut away so the water and the baby show. Local: rim from x -300..300 at
//  y 0, the inside floor at y 170. o.level the water depth in local units (5 cm ≈ 52); o.cut false draws it whole.
//  Returns {back, front, floor, water} : draw back, then the baby, then front. ──
function tub(x, y, s, o) {
  o = o || {}; var t = now(), lev = o.level == null ? 52 : o.level, wy = 170 - lev, back = "", front = "";
  var OUT = [[-318, -6], [-300, 10], [-280, 120], [-250, 178], [-180, 200], [0, 206], [180, 200], [250, 178], [280, 120], [300, 10], [318, -6], [300, -18], [-300, -18]];
  var IN = [[-286, 4], [-262, 110], [-232, 160], [-170, 176], [0, 180], [170, 176], [232, 160], [262, 110], [286, 4]];
  // the inside back wall, a band of light on the plastic, the moulded seat
  back += solid(OUT, TUB, 2.4) + shape(IN.concat([[286, 4]]), "#b2d8e8", 1.6) + line([[-250, 30], [-230, 120], [-160, 160]], "#fff", 6, ' opacity=".45"') + hatch([[230, 20], [252, 110], [210, 160]], 18, .7);
  back += shape([[120, 176], [150, 150], [210, 140], [240, 158], [236, 176]], "#a7d0e2", 1.4);
  // the water: a slab up to the level, its surface seen a little from above, ripples that move
  var surf = [], k;
  for (k = 0; k <= 24; k++) { var xx = lerp(-282 + (wy < 110 ? 0 : 20), 282 - (wy < 110 ? 0 : 20), k / 24); surf.push([xx, wy + Math.sin(k * .8 + t * 2.4) * 2.2]); }
  var wat = surf.concat([[232, 160], [170, 176], [0, 180], [-170, 176], [-232, 160]]);
  var water = '<path d="' + CR(wat, true, .6) + '" fill="url(#bbwat)" stroke="' + WATD + '" stroke-width="1.6"/>' + line(surf, "#fff", 2.4, ' opacity=".8"');
  for (k = 0; k < 5; k++) { var rx = -200 + k * 95 + Math.sin(t + k) * 10; water += line([[rx - 26, wy + 10 + k % 2 * 8], [rx, wy + 7 + k % 2 * 8], [rx + 26, wy + 10 + k % 2 * 8]], "#fff", 1.6, ' opacity=".55"'); }
  // the near rim in front: the rolled lip, cut at both ends, with its shine
  front += solid([[-318, -6], [-300, -18], [300, -18], [318, -6], [300, 8], [-300, 8]], TUBL, 2.2) + line([[-290, -12], [290, -12]], "#fff", 3, ' opacity=".8"');
  front += '<path d="' + CR([[-300, 8], [-280, 120], [-250, 178], [-180, 200], [0, 206], [180, 200], [250, 178], [280, 120], [300, 8]], false) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  front += '<ellipse cx="0" cy="214" rx="300" ry="12" fill="' + INK + '" opacity=".14"/>';
  return { back: place(x, y, s, back), water: place(x, y, s, water), front: place(x, y, s, front), wy: y + wy * s, floor: y + 176 * s, rim: y - 12 * s, x0: x - 300 * s, x1: x + 300 * s };
}
// the baby lying in the tub with the water over his lower half (the water drawn over the body, see-through)
function babyInTub(x, y, s, o) { o = o || {}; var T = tub(x, y, s, o), bs = s * .42 * (o.bscale || 1);
  var b = PERSON.baby(Object.assign({ x: x - 110 * s, y: T.floor - 28 * s, s: bs, face: "cry", rot: 6 }, o.baby || {}));
  var air = o.air ? '<rect x="' + f(T.x0 - 20) + '" y="' + f(T.rim - 240 * s) + '" width="' + f(620 * s) + '" height="' + f(T.wy - T.rim + 240 * s) + '" fill="url(#bbair)"/>' : "";
  return { svg: air + T.back + b.svg + T.water + T.front, T: T, b: b }; }
// the mother, side view, leaning over the tub from the right, both arms down to the baby
function mother(x, y, s, o) { o = o || {}; return PERSON.side(Object.assign({ x: x, y: y, s: s, dir: -1, lean: 50, outfit: "womanCasual",
  arms: [{ sh: -32, el: 18, hand: "flat" }, { sh: -22, el: 26, hand: "open" }], head: { tilt: 16 }, face: { eyes: .9, mouth: "neutral", brows: "worried" } }, o)); }
// the same mother placed so her near wrist lands on a point (under the baby's head, on the water…)
function motherAt(wr, s, o) { var m = mother(0, 0, s, o), w = m.joints.wrist; return mother(wr[0] - w[0], wr[1] - w[1], s, o); }
// ── skin in section with water on it: epidermis (cells), dermis (papillae, a vessel, a sweat duct), fat; a film of water
//  on top that evaporates (vapour wisps) and takes heat with it (orange arrows rising). o.evap 0..1 ──
function skinCut(x, y, s, o) {
  o = o || {}; var t = now(), e = o.evap == null ? 1 : o.evap, out = "", W = 260;
  var fat = [[-W, 60], [W, 60], [W, 200], [-W, 200]], der = [[-W, 0], [W, 0], [W, 60], [-W, 60]];
  out += solid(fat, FAT, 2) ;
  for (var i = 0; i < 18; i++) out += '<ellipse cx="' + f(-W + 20 + (i % 9) * 60 + (i > 8 ? 30 : 0)) + '" cy="' + f(i > 8 ? 160 : 100) + '" rx="26" ry="20" fill="#f8e6b0" stroke="' + FATD + '" stroke-width="1.4"/>';
  out += solid(der, DERM, 2);
  out += line([[-W, 112], [-120, 104], [0, 116], [120, 106], [W, 112]], "#b5463c", 7) + line([[-W, 112], [-120, 104], [0, 116], [120, 106], [W, 112]], "#e07b6e", 2.5);
  // the epidermis: a wavy band of cells over the dermal papillae
  var top = [], bot = [];
  for (i = 0; i <= 26; i++) { var xx = -W + i * W * 2 / 26; top.push([xx, -40]); bot.push([xx, -6 + Math.sin(i * 1.2) * 8]); }
  out += '<path d="' + CR(top, false) + ' L' + bot.slice().reverse().map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>' + vol([[-W, -40], [W, -40], [W, 0], [-W, 0]]);
  for (i = 0; i < 26; i++) out += '<ellipse cx="' + f(-W + 10 + i * 20) + '" cy="-22" rx="8" ry="5" fill="none" stroke="' + SKIND + '" stroke-width="1"/>';
  // a sweat duct spiralling up
  var sd = []; for (i = 0; i < 30; i++) sd.push([150 + Math.sin(i * .9) * 6, 150 - i * 6.5]); out += line(sd, "#8a6b52", 2);
  // the water film and drops on top
  out += '<path d="' + CR([[-W, -40], [-W, -52], [-150, -56], [0, -52], [150, -57], [W, -52], [W, -40]], false) + '" fill="#bfe2f0" stroke="' + WATD + '" stroke-width="1.5" opacity=".95"/>';
  [[-180, -60, 14], [-60, -58, 11], [70, -62, 16], [190, -58, 12]].forEach(function (d, j) { var r = d[2] * (1 - .35 * e * (.5 + .5 * Math.sin(t * 1.4 + j))); out += '<path d="M' + f(d[0] - r) + ' ' + f(d[1] + 6) + ' Q' + f(d[0] - r) + ' ' + f(d[1] - r * 1.2) + ' ' + f(d[0]) + ' ' + f(d[1] - r * 1.3) + ' Q' + f(d[0] + r) + ' ' + f(d[1] - r * 1.2) + ' ' + f(d[0] + r) + ' ' + f(d[1] + 6) + ' Z" fill="#cfeaf5" stroke="' + WATD + '" stroke-width="1.4"/><circle cx="' + f(d[0] - r * .35) + '" cy="' + f(d[1] - r * .6) + '" r="' + f(r * .22) + '" fill="#fff"/>'; });
  // vapour rising and heat leaving with it
  if (e > 0) for (i = 0; i < 6; i++) { var ph = (t * .5 + i / 6) % 1, vx = -210 + i * 84; out += G('', wavyUp(vx, -70 - ph * 60, 90, "#7fa9c4", t * 2 + i, 2.4), (1 - ph) * e * .9);
    out += G('', arrow([vx + 26, -60 - ph * 40], [vx + 26, -150 - ph * 50], ORANGE, 4, 13), (1 - ph) * e); }
  return place(x, y, s, out);
}
// a bath thermometer (glass tube in a frame, red spirit column) at value v °C (scale 20..50)
function thermo(x, y, s, v, o) { o = o || {}; var k = clamp((v - 20) / 30), out = "";
  out += solid([[-34, -210], [34, -210], [40, -190], [40, 190], [34, 214], [-34, 214], [-40, 190], [-40, -190]], "#f4f1ea", 2.4);
  out += '<rect x="-9" y="-180" width="18" height="320" rx="9" fill="url(#bbglass)" stroke="' + INK + '" stroke-width="1.8"/><circle cx="0" cy="166" r="20" fill="#c8402c" stroke="' + INK + '" stroke-width="1.8"/><circle cx="-6" cy="160" r="5" fill="#fff" opacity=".6"/>';
  out += '<rect x="-5" y="' + f(140 - k * 310) + '" width="10" height="' + f(k * 310 + 12) + '" fill="#c8402c"/>';
  for (var i = 0; i <= 30; i += 2) { var yy = 140 - i / 30 * 310; out += line([[12, yy], [i % 10 ? 20 : 28, yy]], INK, 1.3); }
  [20, 30, 40, 50].forEach(function (n, i) { out += '<text x="-16" y="' + f(144 - i * 103.3) + '" text-anchor="end" style="font:700 15px \'Noto Serif\';fill:#2a2016">' + n + '</text>'; });
  if (o.mark) { var my = 140 - (o.mark - 20) / 30 * 310; out += '<rect x="-30" y="' + f(my - 22) + '" width="60" height="44" fill="none" stroke="' + (o.markC || OLIVE) + '" stroke-width="3" rx="6"/>'; }
  return place(x, y, s, out); }
// a small plastic jug with a handle, tipped to pour a stream of water (o.pour 0..1)
function jug(x, y, s, rot, o) { o = o || {}; var t = now(), out = "";
  out += solid([[-50, -70], [50, -70], [58, -78], [64, -70], [52, 60], [40, 74], [-40, 74], [-52, 60], [-60, -70]], "#f2c95e", 2.2) + hatch([[40, -40], [36, 50]], 14, .7);
  out += shape([[52, -40], [92, -30], [96, 20], [48, 30], [50, 16], [80, 10], [78, -20], [52, -26]], "#e3b44a", 2);
  out += '<ellipse cx="0" cy="-70" rx="56" ry="10" fill="#9fd0e6" stroke="' + INK + '" stroke-width="2"/>';
  var j = place(x, y, s, out, rot);
  if (o.pour) { var a = rot * Math.PI / 180, lip = [x + Math.cos(a) * -58 * s - Math.sin(a) * -74 * s, y + Math.sin(a) * -58 * s + Math.cos(a) * -74 * s], end = o.to || [lip[0] - 20, lip[1] + 160];
    var st = [lip, [lip[0] - 14, lip[1] + 30], [lerp(lip[0], end[0], .6), lerp(lip[1], end[1], .6)], end];
    j = line(st, "#9fd0e6", 12 * o.pour, ' opacity=".9"') + line(st, "#fff", 3 * o.pour, ' opacity=".7"') + j;
    for (var i = 0; i < 6; i++) { var u = (t * 1.6 + i / 6) % 1; j += '<circle cx="' + f(end[0] + (rnd(i) - .5) * 60 * u) + '" cy="' + f(end[1] - 20 * Math.sin(u * Math.PI)) + '" r="' + f(4 * (1 - u)) + '" fill="#cfeaf5" stroke="' + WATD + '" stroke-width="1"/>'; } }
  return j; }
// a shower head on its arm, water falling (o.on), and a towel on a rail
function shower(x, y, s, o) { o = o || {}; var t = now(), out = "";
  out += line([[0, 0], [0, -40], [70, -40]], STEEL, 10) + line([[0, 0], [0, -40], [70, -40]], INK, 1.4, ' opacity=".5"') + solid([[52, -40], [110, -30], [118, -10], [44, -10]], STEEL, 2);
  if (o.on) for (var i = 0; i < 14; i++) { var u = (t * 1.3 + rnd(i)) % 1, xx = 54 + rnd(i + 3) * 60 + u * (rnd(i + 7) - .5) * 40; out += line([[xx, -6 + u * 260], [xx, 10 + u * 260]], "#7fb0cf", 2.4, ' opacity="' + f(1 - u * .7) + '"'); }
  return place(x, y, s, out); }
function towelRail(x, y, s) { var out = line([[-80, 0], [80, 0]], STEEL, 8) + '<circle cx="-84" cy="0" r="8" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.5"/><circle cx="84" cy="0" r="8" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.5"/>';
  out += solid([[-58, -6], [-20, -12], [22, -10], [58, -6], [62, 90], [58, 200], [30, 206], [0, 198], [-30, 206], [-60, 200], [-64, 90]], TOWEL, 2) + hatch([[44, 10], [50, 190]], 18, .55);
  out += solid([[-58, -6], [58, -6], [60, 40], [30, 46], [0, 40], [-30, 46], [-60, 40]], "#e8e2d4", 1.8);
  for (var i = 0; i < 12; i++) out += line([[-52 + i * 9.5, 52], [-54 + i * 9.5, 192]], TOWELD, 1, ' opacity=".55"');
  out += line([[-62, 168], [62, 168]], "#c9a77c", 7) + line([[-62, 180], [62, 180]], "#c9a77c", 3); return place(x, y, s, out); }
// a folded baby blanket (the analogy box)
function blanket(x, y, s) { var out = solid([[-140, -40], [140, -50], [150, 40], [-150, 50]], "#cfe0ee", 2.2) + line([[-150, 10], [150, 0]], "#9fb6cc", 2) + hatch([[120, -30], [130, 30]], 18, .6);
  for (var i = 0; i < 12; i++) out += '<circle cx="' + f(-120 + i * 22) + '" cy="' + f(-20 + (i % 2) * 34) + '" r="4" fill="#fff" opacity=".8"/>'; return place(x, y, s, out); }
// cold air: blue wavy streams drifting across, with small ✱ snow ticks (o.k strength)
function coldAir(x0, y0, x1, y1, k) { var t = now(), out = "";
  for (var i = 0; i < 4; i++) { var y = lerp(y0, y1, i / 3), p = []; for (var j = 0; j <= 14; j++) p.push([lerp(x0, x1, j / 14), y + Math.sin(j * .9 + t * 2 + i) * 8]); out += line(p, "#5b8fb3", 2.6, ' opacity="' + f(.75 * (k == null ? 1 : k)) + '" stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 40) + '"');
    out += arrow([x1 - 30, p[14][1]], [x1, p[14][1]], "#5b8fb3", 2.6, 9); }
  return out; }
function shiver(x, y, h) { var t = now(), out = ""; [-1, 1].forEach(function (d) { for (var i = 0; i < 3; i++) out += line([[x + d * (14 + i * 10), y - h / 2 + i * 6], [x + d * (20 + i * 10) + Math.sin(t * 30 + i) * 2, y], [x + d * (14 + i * 10), y + h / 2 - i * 6]], "#5b8fb3", 2.4, ' opacity=".8"'); }); return out; }
function drops(x0, y0, x1, y1, n) { var out = ""; for (var i = 0; i < n; i++) { var x = lerp(x0, x1, rnd(i)), y = lerp(y0, y1, rnd(i + 31)); out += '<path d="M' + f(x) + ' ' + f(y - 7) + ' Q' + f(x + 5) + ' ' + f(y + 1) + ' ' + f(x) + ' ' + f(y + 4) + ' Q' + f(x - 5) + ' ' + f(y + 1) + ' ' + f(x) + ' ' + f(y - 7) + ' Z" fill="#cfeaf5" stroke="#4a6f8a" stroke-width="1"/>'; } return out; }
function cross(x, y, r, col) { return line([[x - r, y - r], [x + r, y + r]], col || ORANGE, 6) + line([[x + r, y - r], [x - r, y + r]], col || ORANGE, 6); }
function check(x, y, r, col) { return line([[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .8]], col || OLIVE, 7); }
function steam(x, y, w, n) { var t = now(), out = ""; for (var i = 0; i < (n || 4); i++) { var ph = (t * .6 + i / (n || 4)) % 1; out += G('', wavyUp(x - w / 2 + i * w / ((n || 4) - 1), y - ph * 40, 70, "#b9a99a", t * 2 + i, 3), 1 - ph); } return out; }
function heatOut(cx, cy, r, n, len) { var t = now(), out = ""; for (var i = 0; i < n; i++) { var a = -Math.PI + i / (n - 1) * Math.PI, ph = (t * .7 + i * .13) % 1, d0 = r + ph * 20; out += G('', arrow([cx + Math.cos(a) * d0, cy + Math.sin(a) * d0 * .7], [cx + Math.cos(a) * (d0 + len), cy + Math.sin(a) * (d0 + len) * .7], ORANGE, 3.4, 11), 1 - ph * .7); } return out; }
return { DEFS: DEFS, tub: tub, babyInTub: babyInTub, mother: mother, motherAt: motherAt, skinCut: skinCut, thermo: thermo, jug: jug, shower: shower, towelRail: towelRail, blanket: blanket,
  coldAir: coldAir, shiver: shiver, drops: drops, cross: cross, check: check, steam: steam, heatOut: heatOut, arrow: arrow, line: line, solid: solid, place: place, clipR: clipR, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER } };
})();
