/* «الفرخة اللي على الرخامة» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js and
   review.html. Shapes after real photos (refs/SOURCES.md): a whole raw chicken breast-up (round breast dome, thighs at the
   cavity end, drumsticks tucked up with the knuckle cap, wings folded on the side), a kitchen in the «طب إزاي؟» v19 hand
   (square wall tiles, counter, cabinets), the defrost simulation numbers of the source video. Panel units: 640 × 786. */
var CK = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#f2d9c6", SKIND = "#dcb39b", SKINL = "#f8e8dc", KNUCK = "#f6efe2", MEAT = "#eeb9a8", MEATD = "#d99a87",
    ICE = "#c3dbea", ICED = "#8fb4cf", FROST = "#eef5f9", THAW = "#f3d3c6", DANGER = "#d9714f", DANGERD = "#bd4a2c",
    BONE = "#e9dfca", CAV = "#c9b9a0", TILE = "#e6dcc6", COUNTER = "#e9e6de", VEIN = "#cfcac0", CAB = "#e2d4b3", CABD = "#cdbb94",
    STEEL = "#c8ccd0", STEELD = "#9ea4aa", FRIDGE = "#f1eee6", WATER = "#a9c7d9", BACT = "#7d8a45", BACTD = "#5e6a2f", TOX = "#9b4f8a";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hex(a), B = hex(b); return "#" + A.map(function (v, i) { return ("0" + Math.round(lerp(v, B[i], k)).toString(16)).slice(-2); }).join(""); }
// a smooth closed / open path through points (quadratic midpoints)
function PTH(pts, closed) {
  var n = pts.length, m = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  if (closed) { var s = m(pts[n - 1], pts[0]), d = "M" + f(s[0]) + " " + f(s[1]); for (var i = 0; i < n; i++) { var q = m(pts[i], pts[(i + 1) % n]); d += " Q" + f(pts[i][0]) + " " + f(pts[i][1]) + " " + f(q[0]) + " " + f(q[1]); } return d + " Z"; }
  var d2 = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var j = 1; j < n - 1; j++) { var q2 = m(pts[j], pts[j + 1]); d2 += " Q" + f(pts[j][0]) + " " + f(pts[j][1]) + " " + f(q2[0]) + " " + f(q2[1]); }
  return d2 + " L" + f(pts[n - 1][0]) + " " + f(pts[n - 1][1]);
}
function shape(pts, fill, sw, ex) { return '<path d="' + PTH(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + PTH(pts, false) + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function rect(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '"/>'; }
function circ(x, y, r, fill, sw) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '"/>'; }
function ell(x, y, rx, ry, fill, sw) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '"/>'; }
function txt(s, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + ';direction:ltr">' + s + '</text>'; }
function num(s, x, y, sz, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + sz + 'px \'Noto Serif\';fill:' + (col || INK) + ';direction:ltr">' + s + '</text>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + (+op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
var CLIP = 0;

// ── the simulation (the source video's numbers: a whole chicken at −18 °C on a counter at 20 °C, cut open) ──
// hour → [surface °C, middle °C]; the ice front (0 = all ice … 1 = the last ice gone at 15:55)
var TS = [[8, -16.8, -18], [8.72, -4.3, -13.3], [9.98, 1.9, -8.4], [10.97, 7.5, -6.8], [11.67, 10.1, -6.1], [12.12, 11.4, -5.7], [12.28, 11.8, -5.6],
          [12.97, 13.4, -5.1], [14.5, 15.6, -3.5], [15.92, 17.2, -1.1], [18.03, 18.7, 11.6], [20, 19.3, 16]];
var IF = [[8, 0], [9.6, 0], [10, .12], [11, .3], [12, .47], [13, .6], [14, .74], [15, .88], [15.92, 1], [24, 1]];
function interp(tab, h, col) { if (h <= tab[0][0]) return tab[0][col]; for (var i = 1; i < tab.length; i++) if (h <= tab[i][0]) { var a = tab[i - 1], b = tab[i]; return lerp(a[col], b[col], (h - a[0]) / (b[0] - a[0])); } return tab[tab.length - 1][col]; }
function sim(h) { return { s: interp(TS, h, 1), m: interp(TS, h, 2), ice: interp(IF, h, 1) }; }
// in the fridge (4 °C): 22:00 the night before → 18:32 the next day (21 h); surface never above 4
var TF = [[0, -17.9, -18], [6.5, -2, -6], [12, 1.2, -4.6], [18, 2.6, -3.4], [20.5, 3.6, -3.1], [20.8, 3.6, -1.9], [21.2, 3.6, -.5], [24, 3.9, 2]];
var IFF = [[0, 0], [5, 0], [8, .2], [14, .55], [19, .85], [21, 1], [30, 1]];
function simF(hh) { return { s: interp(TF, hh, 1), m: interp(TF, hh, 2), ice: interp(IFF, hh, 1) }; }
// the colour of the meat at depth d (0 skin … 1 middle) for a state st
function tempAt(st, d) { var fr = st.ice; if (d < fr) { var k = fr <= 0 ? 0 : d / fr; return lerp(st.s, 0, k); } var k2 = fr >= 1 ? 1 : (d - fr) / (1 - fr); return lerp(Math.min(-.5, fr > 0 ? -.5 : st.s), st.m, k2); }
function colAt(T, isIce) {
  if (isIce) return mix(ICE, ICED, clamp(-T / 18));
  if (T < 8) return mix(SKINL, THAW, clamp(T / 8));
  return mix(DANGER, DANGERD, clamp((T - 8) / 10));
}

// ── a whole raw chicken, breast up, legs to the viewer's right (cavity end). (x, y) = the middle of its base. ──
// o.ice 0..1 frost coat · o.heat 0..1 the warm skin tinted (danger) · o.drip: melt water on the plate
function bodyPts() { return [[-128, 32], [-138, 4], [-128, -32], [-98, -62], [-52, -80], [0, -84], [42, -76], [76, -54], [98, -24], [106, 12], [98, 42], [60, 54], [-60, 56], [-112, 50]]; }
// a meaty limb from A (wide end, width wA) to B (narrow end, wB), rounded at both ends
function taper(A, B, wA, wB) {
  var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, P = function (t, w, side) { return [A[0] + dx * t + nx * w / 2 * side, A[1] + dy * t + ny * w / 2 * side]; };
  return [P(-.08, wA * .7, 1), P(.12, wA, 1), P(.45, lerp(wA, wB, .55) * 1.02, 1), P(.85, wB, 1), P(1.02, wB * .8, 1), P(1.02, wB * .8, -1), P(.85, wB, -1), P(.45, lerp(wA, wB, .55) * 1.02, -1), P(.12, wA, -1), P(-.08, wA * .7, -1)];
}
function knuckle(B, ang, fill) {   // the cut end of the drumstick: a rounded cartilage cap with two lobes
  return G("translate(" + f(B[0]) + " " + f(B[1]) + ") rotate(" + f(ang) + ")", '<path d="M-4 -12 Q8 -16 15 -9 Q19 -2 14 3 Q19 9 13 14 Q4 18 -4 12 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 -8 Q10 0 4 9" stroke="#d8c9ae" stroke-width="1.4" fill="none"/>');
}
function drum(A, B, fill, kfill) { var ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI; return shape(taper(A, B, 44, 19), fill, 2.4) + knuckle(B, ang, kfill); }
function chicken(x, y, s, o) {
  o = o || {}; var ice = o.ice || 0, heat = o.heat || 0, t = now(), g = "";
  var sk = mix(mix(SKIN, FROST, ice * .75), DANGER, heat * .55), skd = mix(mix(SKIND, ICED, ice * .5), DANGERD, heat * .45), kn = mix(KNUCK, FROST, ice * .6);
  if (o.cooked) { sk = mix(sk, "#d79a52", o.cooked); skd = mix(skd, "#a8692f", o.cooked); kn = mix(kn, "#e9d3a8", o.cooked); }
  // the far leg, behind the body
  g += drum([86, -14], [138, -66], skd, kn);
  // the body (breast dome) with a soft shade under the breast and a highlight on top
  g += shape(bodyPts(), sk);
  g += '<path d="' + PTH([[-118, 34], [-60, 48], [20, 50], [90, 40]], false) + '" fill="none" stroke="' + skd + '" stroke-width="12" stroke-linecap="round" opacity=".5"/>';
  g += line([[-96, -44], [-50, -66], [2, -72]], SKINL, 7, ' opacity=".85"');
  g += line([[-4, -82], [-10, -40], [-4, 10]], skd, 1.6, ' opacity=".7"');   // the breastbone line
  g += line([[-130, 14], [-118, 22], [-104, 20]], skd, 1.6);   // the neck flap folded under
  // the folded wing on the near side: upper wing down from the shoulder, forearm back along the body, tip tucked
  g += shape([[-84, -40], [-56, -34], [-34, -10], [-26, 14], [-64, 24], [-108, 20], [-122, 2], [-108, -24]], mix(sk, skd, .22), 2.2);
  g += line([[-104, -12], [-70, -4], [-40, 4]], skd, 1.6) + line([[-110, 10], [-76, 14], [-46, 14]], skd, 1.2);
  // the near thigh: a full rounded bulge at the cavity end, then the drumstick tucked up toward the tail
  g += shape([[14, 4], [30, -26], [62, -38], [94, -28], [108, 0], [104, 30], [82, 48], [44, 50], [20, 34]], mix(sk, skd, .12), 2.4);
  g += line([[24, 30], [48, 40], [80, 38]], skd, 1.6, ' opacity=".8"');
  g += drum([70, -8], [122, -70], sk, kn);
  // goose-bump pores on the skin
  for (var i = 0; i < 30; i++) { var px = -110 + rnd(i) * 200, py = -66 + rnd(i + 40) * 96; if (px > 10 && py > -36) continue; g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="1.3" fill="' + skd + '" opacity=".7"/>'; }
  if (ice > 0) {
    g += G("", '<path d="' + PTH(bodyPts(), true) + '" fill="' + FROST + '" opacity=".3" stroke="' + FROST + '" stroke-width="7"/>', ice);
    for (var j = 0; j < 9; j++) { var cx = -100 + rnd(j + 7) * 190, cy = -60 + rnd(j + 19) * 80, r = 4 + rnd(j) * 3, a = t * .3 + j; g += G("translate(" + f(cx) + " " + f(cy) + ") rotate(" + f(a * 20) + ")", '<path d="M' + -r + ' 0 H' + r + ' M0 ' + -r + ' V' + r + ' M' + f(-r * .7) + ' ' + f(-r * .7) + ' L' + f(r * .7) + ' ' + f(r * .7) + ' M' + f(r * .7) + ' ' + f(-r * .7) + ' L' + f(-r * .7) + ' ' + f(r * .7) + '" stroke="' + ICED + '" stroke-width="1.6" stroke-linecap="round"/>', ice * (.55 + .45 * Math.sin(t * 2 + j))); }
  }
  // cold vapour off the frozen bird, warm steam off the cooked one: slow curls rising
  if (ice > .3 || o.cooked) for (var v = 0; v < 4; v++) { var vu = (t * .35 + v / 4) % 1, vx = -70 + v * 50 + 10 * Math.sin(t + v);
    g += G("", '<path d="M' + f(vx) + ' ' + f(-80 - vu * 90) + ' q14 -16 0 -32 t0 -32" stroke="' + (o.cooked ? "#b8ad98" : "#cfe2ee") + '" stroke-width="8" fill="none" stroke-linecap="round"/>', .9 * Math.sin(vu * Math.PI)); }
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}
function plate(x, y, w, o) { o = o || {}; var g = ell(x, y + 6, w / 2, w * .1, "#f6f3ec", 2.4) + ell(x, y, w * .4, w * .07, "#fbf9f4", 1.6);
  if (o.drip) g += '<ellipse cx="' + f(x) + '" cy="' + f(y + 2) + '" rx="' + f(w * .36 * o.drip) + '" ry="' + f(w * .06 * o.drip) + '" fill="' + WATER + '" opacity=".6"/>';
  return g; }

// ── the chicken cut lengthwise (the simulation view) ──
// st = sim(h) or simF(hh). The meat ring between the skin and the cavity is drawn as nested bands coloured by depth.
// o.probe: the two read points (outside, middle) · o.arrows 0..1: heat arrows coming in · o.label
function cutChicken(x, y, s, st, o) {
  o = o || {}; var t = now(), g = "", N = 14, cx = -6, cy = -8, cav = .5;
  // the drumstick (not cut): coloured by its surface
  var legC = colAt(st.s, st.ice <= 0 && st.s < 0);
  g += drum([70, -8], [122, -70], legC, KNUCK);
  // bands from the skin inward
  var bp = bodyPts();
  for (var k = 0; k < N; k++) {
    var d = k / N, sc = lerp(1, cav, d), T = tempAt(st, d + .5 / N), isIce = d + .5 / N >= st.ice && T < 0;
    var pts = bp.map(function (p) { return [cx + (p[0] - cx) * sc, cy + (p[1] - cy) * sc]; });
    g += '<path d="' + PTH(pts, true) + '" fill="' + colAt(T, isIce) + '" stroke="none"/>';
  }
  // meat fibres (faint arcs) and the skin line
  for (var m = 1; m < 5; m++) { var sc2 = lerp(1, cav, m / 5); g += '<path d="' + PTH(bp.map(function (p) { return [cx + (p[0] - cx) * sc2, cy + (p[1] - cy) * sc2]; }), true) + '" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".4" stroke-dasharray="14 10" stroke-dashoffset="' + f((t * 9 * (m % 2 ? 1 : -1)) % 24) + '"/>'; }
  if (st.s >= 8) g += '<path d="' + PTH(bp, true) + '" fill="none" stroke="' + DANGER + '" stroke-width="' + f(10 + 4 * Math.sin(t * 2.4)) + '" opacity="' + f(.25 + .15 * Math.sin(t * 2.4)) + '"/>';
  g += '<path d="' + PTH(bp, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="' + PTH(bp.map(function (p) { return [cx + (p[0] - cx) * .965, cy + (p[1] - cy) * .965]; }), true) + '" fill="none" stroke="#f6e7c8" stroke-width="3" opacity=".9"/>';   // the yellowish skin layer
  // the cavity: hollow, ribs and the backbone
  var cp = bp.map(function (p) { return [cx + (p[0] - cx) * cav, cy + (p[1] - cy) * cav]; });
  g += '<path d="' + PTH(cp, true) + '" fill="' + CAV + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var r = 0; r < 6; r++) { var rx = cx - 44 + r * 17; g += line([[rx, cy + 22], [rx + 4, cy - 2], [rx + 2, cy - 26]], BONE, 4) + line([[rx, cy + 22], [rx + 4, cy - 2], [rx + 2, cy - 26]], "#a99878", 1); }
  g += '<path d="M' + f(cx - 58) + ' ' + f(cy + 19) + ' H' + f(cx + 50) + '" stroke="' + BONE + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(cx - 58) + ' ' + f(cy + 19) + ' H' + f(cx + 50) + '" stroke="#a99878" stroke-width="1.2" stroke-dasharray="6 6"/>';
  // heat arrows from the room into the skin
  if (o.arrows) { for (var a = 0; a < 18; a++) { var ang = Math.PI * (.98 + a * .061), R0 = 188, R1 = 122, u = ((t * .85 + a * .37) % 1);
      var p0 = [cx + Math.cos(ang) * R0, cy + Math.sin(ang) * R0 * .78], p1 = [cx + Math.cos(ang) * R1, cy + Math.sin(ang) * R1 * .72];
      var pa = [lerp(p0[0], p1[0], u * .7), lerp(p0[1], p1[1], u * .7)], pb = [lerp(p0[0], p1[0], Math.min(1, u * .7 + .32)), lerp(p0[1], p1[1], Math.min(1, u * .7 + .32))];
      g += G("", '<path d="M' + f(pa[0]) + ' ' + f(pa[1]) + ' L' + f(pb[0]) + ' ' + f(pb[1]) + '" stroke="' + ORANGE + '" stroke-width="9" stroke-linecap="round"/>', o.arrows * Math.min(1, 3 * Math.sin(u * Math.PI))); } }
  // the probe marks: outside (on the skin) and middle (deepest meat)
  if (o.probe) { var pr = (t * .8) % 1; g += '<circle cx="' + f(cx - 40) + '" cy="' + f(cy - 58) + '" r="' + f(5 + 12 * pr) + '" fill="none" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(.6 * (1 - pr)) + '"/><circle cx="' + f(cx + 2) + '" cy="' + f(cy - 34) + '" r="' + f(5 + 12 * ((pr + .5) % 1)) + '" fill="none" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(.6 * (1 - (pr + .5) % 1)) + '"/>'; g += '<circle cx="' + f(cx - 40) + '" cy="' + f(cy - 58) + '" r="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/>' + '<circle cx="' + f(cx + 2) + '" cy="' + f(cy - 34) + '" r="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/>'; }
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}
// the three numbers over the cut: middle · clock · outside (as the source video's readout, in Arabic)
function readout(x, y, st, timeTxt, o) {
  o = o || {}; var mC = st.m < 0 ? BLUE : st.m >= 8 ? ORANGE : INK, sC = st.s < 0 ? BLUE : st.s >= 8 ? ORANGE : INK;
  var fmt = function (v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1) + "°"; };
  return txt(o.l1 || "النص", x - 190, y - 40, 17, INK, 700) + txt(o.l2 || "الساعة", x, y - 40, 17, INK, 700) + txt(o.l3 || "البرّاني", x + 190, y - 40, 17, INK, 700) +
    num(fmt(st.m), x - 190, y, 40, mC) + num(timeTxt, x, y, 40, INK) + num(fmt(st.s), x + 190, y, 40, sC);
}
function legend(x, y) {
  var it = [[ICE, "تلج"], [THAW, "سايح"], [DANGER, "منطقة الخطر"]], g = "";
  it.forEach(function (q, i) { var xx = x + 150 - i * 140; g += rect(xx - 12, y - 12, 18, 18, q[0], 1.6) + txt(q[1], xx - 20, y + 3, 16, INK, 700, "end"); });
  return g;
}

// ── the kitchen, front elevation in the v19 hand: tiled wall, clock, counter, cabinets; fridge at the right, sink at the left ──
// o.h: the clock time (hours, e.g. 8.0) · o.night: dark window · o.fridge, o.sink: show them · o.noChicken
function clock(x, y, r, h, dark) {
  var mA = ((h % 1) * 60) / 60 * 2 * Math.PI - Math.PI / 2, hA = ((h % 12) / 12) * 2 * Math.PI - Math.PI / 2, g = circ(x, y, r, dark ? "#e8e1d0" : "#fbf9f4", 3);
  for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; g += '<path d="M' + f(x + Math.cos(a) * r * .82) + ' ' + f(y + Math.sin(a) * r * .82) + ' L' + f(x + Math.cos(a) * r * .94) + ' ' + f(y + Math.sin(a) * r * .94) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 1.5 : 3) + '"/>'; }
  g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(hA) * r * .5) + ' ' + f(y + Math.sin(hA) * r * .5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
  g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(mA) * r * .76) + ' ' + f(y + Math.sin(mA) * r * .76) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  var sA = now() * Math.PI / 3 - Math.PI / 2; g += '<path d="M' + f(x - Math.cos(sA) * r * .15) + ' ' + f(y - Math.sin(sA) * r * .15) + ' L' + f(x + Math.cos(sA) * r * .82) + ' ' + f(y + Math.sin(sA) * r * .82) + '" stroke="' + ORANGE + '" stroke-width="1.6" stroke-linecap="round"/>';
  return g + circ(x, y, 4, INK, 0);
}
function kitchen(o) {
  o = o || {}; var g = "", top = 470;
  // wall tiles
  g += '<rect x="-200" y="-200" width="1040" height="' + (top + 200) + '" fill="#f3ecdc"/>';
  for (var yy = top - 18; yy > -200; yy -= 48) g += '<path d="M-200 ' + yy + ' H840" stroke="' + TILE + '" stroke-width="2"/>';
  for (var xx = -200; xx < 840; xx += 48) g += '<path d="M' + xx + ' -200 V' + (top - 18) + '" stroke="' + TILE + '" stroke-width="2"/>';
  // window over the sink
  if (o.window !== false) { g += rect(-20, 120, 190, 200, o.night ? "#3b4150" : "#d9e6ec", 3) + '<path d="M75 120 V320 M-20 220 H170" stroke="' + INK + '" stroke-width="3"/>' + rect(-30, 316, 210, 12, "#f6f3ec", 2);
    if (o.night) for (var s2 = 0; s2 < 5; s2++) g += '<circle cx="' + f(rnd(s2) * 180 - 10) + '" cy="' + f(130 + rnd(s2 + 9) * 180) + '" r="2" fill="#f6f3ec"/>'; }
  if (o.h != null) g += clock(o.clockX || 330, 170, 58, o.h);
  // the fridge at the right
  if (o.fridge !== false) { g += rect(520, 60, 200, 740, FRIDGE, 3, 10) + '<path d="M520 320 H720" stroke="' + INK + '" stroke-width="3"/>' + rect(538, 200, 10, 90, STEEL, 2, 4) + rect(538, 340, 10, 120, STEEL, 2, 4); }
  if (o.front === false) return g;
  return g + kitchenFront(o);
}
function kitchenFront(o) {
  o = o || {}; var g = "", top = 470;
  // counter top (marble) and cabinets
  g += rect(-200, top - 18, o.fridge !== false ? 720 : 1040, 26, COUNTER, 3);
  for (var v = 0; v < 6; v++) g += line([[-180 + v * 120, top - 10], [-140 + v * 120, top - 4], [-100 + v * 120, top - 12]], VEIN, 1.4);
  g += '<rect x="-200" y="' + (top + 8) + '" width="' + (o.fridge !== false ? 720 : 1040) + '" height="400" fill="' + CAB + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var c = 0; c < 4; c++) { var cx0 = -180 + c * 180; if (o.fridge !== false && cx0 + 160 > 520) break; g += rect(cx0, top + 30, 160, 300, mix(CAB, "#ffffff", .25), 2.4, 4) + rect(cx0 + (c % 2 ? 16 : 132), top + 60, 10, 60, STEELD, 1.8, 4); }
  // the sink at the left
  if (o.sink !== false) { g += rect(0, top - 22, 150, 12, STEEL, 2.4, 3) + line([[118, top - 22], [118, top - 110], [100, top - 132], [70, top - 132], [60, top - 116]], STEELD, 9) + line([[118, top - 22], [118, top - 110], [100, top - 132], [70, top - 132], [60, top - 116]], INK, 1.6, ' opacity=".5"') + rect(130, top - 50, 24, 10, STEEL, 2, 3); }
  return g;
}

// ── a thermometer scale (−20 … 70 °C) with the danger zone 8–63 and the fridge band 0–5 ──
// o.danger 0..1 shows the zone · o.fridge 0..1 · o.marks: [[°C, text, col, k]] · o.fill: the column level (°C)
function thermo(x, y, H, o) {
  o = o || {}; var lo = -20, hi = 70, Y = function (T) { return y + H - (T - lo) / (hi - lo) * H; }, g = "";
  g += rect(x - 22, y - 16, 44, H + 32, "#fbf9f4", 3, 22) + circ(x, y + H + 40, 36, o.bulb || BLUE, 3);
  for (var T = -20; T <= 70; T += 10) g += '<path d="M' + f(x + 22) + ' ' + f(Y(T)) + ' h16" stroke="' + INK + '" stroke-width="2"/>' + num(T + "°", x + 44, Y(T) + 6, 16, INK, "start");
  if (o.danger) g += G("", '<rect x="' + f(x - 12) + '" y="' + f(Y(63)) + '" width="24" height="' + f(Y(8) - Y(63)) + '" fill="' + ORANGE + '"/>', o.danger * (.65 + .35 * Math.abs(((now() * .8) % 2) - 1))) + G("", '<path d="M' + f(x - 30) + ' ' + f(Y(63)) + ' h-14 V' + f(Y(8)) + ' h14" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', o.danger);
  if (o.fridge) g += G("", '<rect x="' + f(x - 12) + '" y="' + f(Y(5)) + '" width="24" height="' + f(Y(0) - Y(5)) + '" fill="' + BLUE + '"/>', o.fridge);
  var sh = (now() * .35) % 1; g += '<rect x="' + f(x - 3) + '" y="' + f(y + H - sh * H) + '" width="6" height="22" rx="3" fill="#ffffff" opacity="' + f(.5 * Math.sin(sh * Math.PI)) + '"/>';
  if (o.fill != null) { var yy = Y(o.fill); g += '<rect x="' + f(x - 6) + '" y="' + f(yy) + '" width="12" height="' + f(y + H + 16 - yy) + '" fill="' + (o.bulb || BLUE) + '"/>'; }
  (o.marks || []).forEach(function (m) { if (!(m[3] > 0)) return; g += G("", '<path d="M' + f(x - 30) + ' ' + f(Y(m[0])) + ' l-12 -8 v16 Z" fill="' + (m[2] || INK) + '"/>' + txt(m[1], x - 50, Y(m[0]) + 7, 20, m[2] || INK, 800, "end"), m[3]); });
  return g;
}

// ── bacteria: olive rods with flagella; n of them, dividing ──
function bacterium(x, y, s, ang, o) {
  o = o || {}; var t = now(), w = 34, h = 14, g = '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" rx="7" fill="' + (o.dead ? "#b9b4a2" : BACT) + '" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="-6" cy="-1" r="2" fill="' + BACTD + '"/><circle cx="6" cy="2" r="1.6" fill="' + BACTD + '"/>';
  if (!o.dead) g += '<path d="M' + f(w / 2) + ' 0 q8 ' + f(6 * Math.sin(t * 9 + x)) + ' 14 0 t14 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  if (o.split) g += '<path d="M0 ' + f(-h / 2 - 2) + ' V' + f(h / 2 + 2) + '" stroke="' + INK + '" stroke-width="' + f(2 * o.split) + '"/>';
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(ang) + ") scale(" + f(s) + ")", g);
}
function colony(x, y, n, s, seed, o) {   // n bacteria scattered in a cluster (n grows as they double)
  var g = "", t = now(); for (var i = 0; i < n; i++) { var a = i * 2.399 + (seed || 0), r = 14 * Math.sqrt(i) * s; g += bacterium(x + Math.cos(a) * r + 4 * s * Math.sin(t * 1.3 + i), y + Math.sin(a) * r * .8 + 3 * s * Math.cos(t * 1.1 + i), s, rnd(i + (seed || 0)) * 180 + 14 * Math.sin(t * .9 + i * 1.7), o); } return g;
}
function toxin(x, y, s, k) { var g = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; g += '<path d="M' + f(x + Math.cos(a) * 9 * s) + ' ' + f(y + Math.sin(a) * 9 * s) + '" />'; } var pts = []; for (var j = 0; j < 6; j++) pts.push(f(x + Math.cos(j * Math.PI / 3) * 8 * s) + "," + f(y + Math.sin(j * Math.PI / 3) * 8 * s)); return G("", '<polygon points="' + pts.join(" ") + '" fill="' + TOX + '" stroke="' + INK + '" stroke-width="1.6"/>', k == null ? 1 : k); }

// ── the rice plate in the microwave (the analogy): hot rim, cold middle ──
function ricePlate(x, y, s) {
  var t = now(), g = ell(0, 10, 92, 30, "#f6f3ec", 2.4) + '<path d="M-74 4 Q-60 -40 0 -46 Q60 -40 74 4 Q0 22 -74 4 Z" fill="#f7f0de" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 40; i++) { var px = -60 + rnd(i) * 120, py = -36 + rnd(i + 3) * 38; if (Math.abs(px) / 70 + (py + 40) / 60 > 1.5) continue; g += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="3.4" ry="1.6" transform="rotate(' + f(rnd(i + 8) * 180) + ' ' + f(px) + ' ' + f(py) + ')" fill="#fffdf6" stroke="#bfb59c" stroke-width=".8"/>'; }
  g += '<path d="M-74 4 Q-66 -22 -46 -36" stroke="' + ORANGE + '" stroke-width="6" fill="none" opacity=".75"/><path d="M74 4 Q66 -22 46 -36" stroke="' + ORANGE + '" stroke-width="6" fill="none" opacity=".75"/>';
  for (var j = 0; j < 3; j++) { var xx = [-62, 62, -40][j], u = (t * .6 + j * .3) % 1; g += G("", '<path d="M' + xx + ' ' + f(-30 - u * 30) + ' q6 -8 0 -16 t0 -16" stroke="' + ORANGE + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 1 - u); }
  g += '<g transform="translate(0 -18)"><path d="M-9 0 H9 M0 -9 V9 M-6 -6 L6 6 M6 -6 L-6 6" stroke="' + BLUE + '" stroke-width="2.6" stroke-linecap="round"/></g>';
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}

// ── melting ice soaks up heat: an ice cube on a thermometer stuck at 0 ──
function iceCube(x, y, s, melt) {
  melt = melt || 0; var h = 70 * (1 - .5 * melt), g = ell(0, 6, 70, 14, WATER, 1.6);
  g += '<path d="M-40 0 V' + f(-h) + ' L-16 ' + f(-h - 20) + ' H52 V-20 L40 0 Z" fill="' + ICE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += '<path d="M-40 ' + f(-h) + ' H40 L52 ' + f(-h - 20) + ' M40 ' + f(-h) + ' V0" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="M-30 ' + f(-h + 10) + ' l12 -6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  var du = (now() * 1.2) % 1; g += '<path d="M44 ' + f(-14 + du * 30) + ' q7 9 0 14 q-7 -5 0 -14 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6" opacity="' + f(1 - du * .6) + '"/>';
  g += '<ellipse cx="0" cy="6" rx="' + f(50 + 12 * du) + '" ry="' + f(9 + 3 * du) + '" fill="none" stroke="' + BLUE + '" stroke-width="2" opacity="' + f(1 - du) + '"/>';
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}

// ── the fridge, door open: shelves, the chicken in a bowl on the bottom shelf, a dial at 4 °C ──
function fridgeOpen(x, y, s, o) {
  o = o || {}; var g = rect(-170, -300, 340, 600, FRIDGE, 3, 12) + rect(-150, -280, 300, 560, "#f8f7f2", 2.4, 6);
  for (var i = 0; i < 3; i++) g += '<path d="M-150 ' + (-150 + i * 130) + ' H150" stroke="' + STEELD + '" stroke-width="4"/>';
  g += rect(-140, -270, 70, 110, "#e7efe2", 1.8, 4) + rect(-60, -240, 40, 80, "#f2e3c9", 1.8, 6) + rect(40, -255, 36, 95, "#dfe9f1", 1.8, 10);   // jars on the top shelf
  g += rect(-140, -130, 110, 50, "#f4e9cf", 1.8, 6) + ell(70, -100, 50, 22, "#f1d6a0", 1.8);   // cheese box, a plate
  // the bowl with the chicken on the bottom shelf (y 110)
  g += '<path d="M-110 70 Q-104 150 0 152 Q104 150 110 70 Z" fill="#e5edf2" stroke="' + INK + '" stroke-width="2.4"/>';
  g += G("", chicken(0, 70, .62, { ice: o.ice == null ? .6 : o.ice }).replace(/^<g/, "<g"));
  g += '<path d="M-110 70 Q-104 150 0 152 Q104 150 110 70" fill="#e5edf2" stroke="' + INK + '" stroke-width="2.4" opacity=".92"/>';
  g += rect(-150, 180, 300, 90, "#eef1ea", 2, 6) + txt("خضار", 0, 235, 18, "#8b8574", 700);
  for (var c2 = 0; c2 < 4; c2++) { var cu = (now() * .25 + c2 / 4) % 1; g += G("", '<path d="M' + f(-110 + c2 * 70) + ' ' + f(-270 + cu * 200) + ' q14 -10 28 0 t28 0" stroke="' + ICED + '" stroke-width="3" fill="none" stroke-linecap="round"/>', .7 * Math.sin(cu * Math.PI)); }
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}

// ── a bowl of cold water with the chicken in a sealed bag ──
function coldBowl(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  g += '<path d="M-190 -40 Q-180 120 0 126 Q180 120 190 -40 Z" fill="#e4e9ec" stroke="' + INK + '" stroke-width="3"/>';
  g += '<path d="M-182 -16 Q0 ' + f(-6 + 9 * Math.sin(t * 2)) + ' 182 -16 Q172 112 0 118 Q-172 112 -182 -16 Z" fill="' + WATER + '" opacity=".75"/>';
  g += G("", '<path d="M-150 -46 Q-160 60 0 72 Q160 60 150 -46 Z" fill="#f6fbfd" opacity=".45" stroke="' + INK + '" stroke-width="1.6"/>' + chicken(0, 52, .78, { ice: o.ice == null ? .5 : o.ice }) + '<path d="M-150 -46 H150" stroke="' + INK + '" stroke-width="3"/><path d="M-150 -40 H150" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 4"/>');
  g += '<path d="M-182 -16 Q0 ' + f(-6 + 9 * Math.sin(t * 2)) + ' 182 -16" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>';
  for (var i = 0; i < 4; i++) { var u = (t * .6 + i * .25) % 1; g += circ(-120 + i * 80, 100 - u * 100, 8, "#eef6fa", 1.6).replace(/<circle/, '<circle opacity="' + (1 - u).toFixed(2) + '"'); }
  g += '<path d="M-190 -40 Q-180 120 0 126 Q180 120 190 -40" fill="none" stroke="' + INK + '" stroke-width="3"/>' + ell(0, -40, 190, 14, "none", 3);
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}
function timer(x, y, r, k, label) {   // a kitchen timer dial filling k of 30 minutes
  var a = -Math.PI / 2 + k * 2 * Math.PI, g = circ(x, y, r, "#fbf9f4", 3);
  if (k > 0) g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r + 6) + ' A' + f(r - 6) + ' ' + f(r - 6) + ' 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * (r - 6)) + ' ' + f(y + Math.sin(a) * (r - 6)) + ' Z" fill="' + BLUE + '" opacity=".35"/>';
  g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(a) * (r - 10)) + ' ' + f(y + Math.sin(a) * (r - 10)) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + rect(x - 10, y - r - 14, 20, 12, STEELD, 2, 3);
  return g + (label ? txt(label, x, y + r + 34, 24, BLUE, 800) : "");
}

// ── a pot on the flame (the toxin beat) ──
function potFlame(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  for (var i = 0; i < 5; i++) { var fx = -80 + i * 40, hh = 44 + 16 * Math.sin(t * 6 + i * 2); g += '<path d="M' + (fx - 14) + ' 110 Q' + (fx - 12) + ' ' + f(110 - hh * .6) + ' ' + fx + ' ' + f(110 - hh) + ' Q' + (fx + 12) + ' ' + f(110 - hh * .6) + ' ' + (fx + 14) + ' 110 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + (fx - 6) + ' 110 Q' + fx + ' ' + f(110 - hh * .5) + ' ' + (fx + 6) + ' 110 Z" fill="#e9b949"/>'; }
  g += rect(-130, 110, 260, 16, "#5b5751", 2.4, 3);
  g += '<path d="M-120 -40 V60 Q-120 80 -100 80 H100 Q120 80 120 60 V-40 Z" fill="#9aa1a8" stroke="' + INK + '" stroke-width="3"/>' + rect(-128, -48, 256, 12, "#b6bcc2", 2.4, 4) + rect(-160, -30, 40, 12, "#5b5751", 2.4, 5) + rect(120, -30, 40, 12, "#5b5751", 2.4, 5);
  for (var j = 0; j < 4; j++) { var u = (t * .9 + j * .25) % 1; g += G("", '<path d="M' + (-75 + j * 50) + ' ' + f(-60 - u * 90) + ' q12 -14 0 -28 t0 -28" stroke="#b8b0a0" stroke-width="7" fill="none" stroke-linecap="round"/>', Math.sin(u * Math.PI)); }
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}

// ── the sink: water from the tap on the raw chicken, droplets fly onto the counter ──
function sinkSplash(o) {
  o = o || {}; var t = now(), k = o.k == null ? 1 : o.k, g = "", top = 470;
  g += '<rect x="-200" y="-200" width="1040" height="' + (top + 200) + '" fill="#f3ecdc"/>';
  for (var yy = top - 18; yy > -200; yy -= 48) g += '<path d="M-200 ' + yy + ' H840" stroke="' + TILE + '" stroke-width="2"/>';
  for (var xx = -200; xx < 840; xx += 48) g += '<path d="M' + xx + ' -200 V' + (top - 18) + '" stroke="' + TILE + '" stroke-width="2"/>';
  g += rect(-200, top - 18, 1040, 26, COUNTER, 3) + '<rect x="-200" y="' + (top + 8) + '" width="1040" height="400" fill="' + CAB + '" stroke="' + INK + '" stroke-width="3"/>';
  g += rect(40, top + 30, 250, 280, mix(CAB, "#ffffff", .25), 2.4, 4) + rect(350, top + 30, 250, 280, mix(CAB, "#ffffff", .25), 2.4, 4);
  // the basin cut open in the counter
  g += '<path d="M150 ' + (top - 18) + ' V' + (top + 120) + ' Q150 ' + (top + 150) + ' 180 ' + (top + 150) + ' H460 Q490 ' + (top + 150) + ' 490 ' + (top + 120) + ' V' + (top - 18) + '" fill="#d9dde0" stroke="' + INK + '" stroke-width="3"/>';
  g += rect(140, top - 24, 360, 10, STEEL, 2.4, 3);
  // the tap
  g += line([[470, top - 24], [470, top - 190], [450, top - 220], [380, top - 222], [360, top - 200]], STEELD, 16) + line([[470, top - 24], [470, top - 190], [450, top - 220], [380, top - 222], [360, top - 200]], INK, 2, ' opacity=".45"');
  g += rect(486, top - 70, 40, 14, STEEL, 2, 4);
  // the stream and the chicken in the basin
  g += chicken(320, top + 105, .8, {});
  g += '<path d="M352 ' + (top - 196) + ' Q350 ' + (top - 60) + ' 346 ' + (top + 52) + ' L368 ' + (top + 52) + ' Q366 ' + (top - 60) + ' 368 ' + (top - 196) + ' Z" fill="' + WATER + '" opacity=".8"/>';
  for (var fl = 0; fl < 5; fl++) { var fu = (t * 1.6 + fl / 5) % 1; g += '<path d="M358 ' + f(top - 190 + fu * 230) + ' v26" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".8"/>'; }
  var sp = (t * 1.5) % 1; g += '<ellipse cx="357" cy="' + (top + 52) + '" rx="' + f(14 + 40 * sp) + '" ry="' + f(5 + 12 * sp) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - sp) + '"/>';
  for (var dd = 0; dd < 6; dd++) { var du = (t * .9 + dd / 6) % 1, dir2 = dd % 2 ? 1 : -1, ex2 = 357 + dir2 * (60 + dd * 40), dx2 = lerp(357, ex2, du), dy2 = top + 48 - 170 * 4 * du * (1 - du) + 40 * du;
    g += '<path d="M' + f(dx2) + ' ' + f(dy2 - 9) + ' Q' + f(dx2 + 7) + ' ' + f(dy2) + ' ' + f(dx2) + ' ' + f(dy2 + 6) + ' Q' + f(dx2 - 7) + ' ' + f(dy2) + ' ' + f(dx2) + ' ' + f(dy2 - 9) + ' Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  // droplets: arcs from the impact point out over the counter, each carrying bacteria
  var P0 = [357, top + 48];
  for (var i = 0; i < 14; i++) {
    var dir = i % 2 ? 1 : -1, reach = 160 + rnd(i) * 260, hgt = 90 + rnd(i + 5) * 120, u = clamp(k * 1.25 - rnd(i + 11) * .25);
    if (u <= 0) continue;
    var ex = P0[0] + dir * reach, ey = top - 26 - (rnd(i + 2) > .7 ? 140 + rnd(i + 3) * 160 : 0), px = lerp(P0[0], ex, u), py = lerp(P0[1], ey, u) - hgt * 4 * u * (1 - u);
    g += '<path d="M' + f(P0[0]) + ' ' + f(P0[1]) + ' Q' + f((P0[0] + ex) / 2) + ' ' + f(Math.min(P0[1], ey) - hgt * 1.2) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + BLUE + '" stroke-width="1.2" stroke-dasharray="4 6" fill="none" opacity="' + f(.5 * u) + '"/>';
    g += '<path d="M' + f(px) + ' ' + f(py - 8) + ' Q' + f(px + 6) + ' ' + f(py) + ' ' + f(px) + ' ' + f(py + 5) + ' Q' + f(px - 6) + ' ' + f(py) + ' ' + f(px) + ' ' + f(py - 8) + ' Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (u >= 1) g += '<circle cx="' + f(ex) + '" cy="' + f(ey + 2) + '" r="7" fill="' + BACT + '" stroke="' + INK + '" stroke-width="1.4" opacity=".85"/>';
  }
  return g;
}

// ── the bio beat: a phone with the profile, a hand tapping the link ──
function phone(x, y, s, k, tap) {
  var g = rect(-110, -200, 220, 400, "#2f2c29", 3, 26) + rect(-98, -184, 196, 368, "#fbf9f4", 2, 14);
  g += circ(-54, -130, 30, "#e9dcc1", 2) + rect(-12, -150, 90, 12, "#d8d0bf", 0, 6) + rect(-12, -128, 60, 10, "#e5ddcc", 0, 5);
  g += rect(-80, -80, 160, 44, "#e9b949", 2.4, 12) + txt("اللينك في البايو ↑", 0, -51, 18, INK, 800);
  for (var i = 0; i < 6; i++) g += rect(-86 + (i % 3) * 60, 0 + Math.floor(i / 3) * 80, 52, 72, ["#e6d8bd", "#dfe7ec", "#f0dcd2"][i % 3], 1.6, 4);
  if (tap) g += '<circle cx="0" cy="-58" r="' + f(16 + 22 * tap) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - tap) + '"/>';
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s * (k == null ? 1 : k)) + ")", g);
}

// ── the two curves over the day (a flat graph): outside and middle, the danger zone shaded, drawn up to hour hNow ──
function chart(x, y, w, h, hNow, o) {
  o = o || {}; var h0 = 8, h1 = o.h1 || 16, T0 = -20, T1 = 20, X = function (hh) { return x + (hh - h0) / (h1 - h0) * w; }, Y = function (T) { return y + h - (T - T0) / (T1 - T0) * h; }, g = "";
  g += '<rect x="' + f(x) + '" y="' + f(Y(20)) + '" width="' + f(w) + '" height="' + f(Y(8) - Y(20)) + '" fill="' + DANGER + '" opacity=".22"/>' + '<path d="M' + f(x) + ' ' + f(Y(8)) + ' H' + f(x + w) + '" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="8 6"/>';
  g += '<path d="M' + f(x) + ' ' + f(y) + ' V' + f(y + h) + ' H' + f(x + w) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M' + f(x) + ' ' + f(Y(0)) + ' H' + f(x + w) + '" stroke="' + INK + '" stroke-width="1" opacity=".4"/>';
  [-20, -10, 0, 10, 20].forEach(function (T) { g += num(T + "°", x - 10, Y(T) + 6, 16, INK, "end"); });
  for (var hh = h0; hh <= h1; hh += 2) g += num((hh < 10 ? "0" : "") + hh + ":00", X(hh), y + h + 26, 15, INK);
  g += txt("منطقة الخطر", x + w - 6, Y(8) - 10, 17, ORANGE, 800, "end");
  var ps = [], pm = []; for (var q = h0; q <= Math.min(hNow, h1) + 1e-6; q += .1) { var st = sim(q); ps.push([X(q), Y(st.s)]); pm.push([X(q), Y(Math.max(T0, st.m))]); }
  if (ps.length > 1) { g += line(ps, ORANGE, 4) + line(pm, BLUE, 4) + circ(ps[ps.length - 1][0], ps[ps.length - 1][1], 6 + 2 * Math.sin(now() * 4), ORANGE, 2) + circ(pm[pm.length - 1][0], pm[pm.length - 1][1], 6, BLUE, 2);
    var tr = (now() * .3) % 1, ia = Math.floor(tr * (ps.length - 1)); g += circ(ps[ia][0], ps[ia][1], 9, "#f4ecdb", 3) + circ(pm[ia][0], pm[ia][1], 9, "#f4ecdb", 3);
    g += txt("البرّاني", ps[ps.length - 1][0] + 10, ps[ps.length - 1][1] - 12, 17, ORANGE, 800, "start") + txt("النص", pm[pm.length - 1][0] + 10, pm[pm.length - 1][1] + 24, 17, BLUE, 800, "start"); }
  return g;
}
// ── bacteria asleep in a block of ice (Zz), or awake ──
function sleepers(x, y, s, awake) {
  var t = now(), g = rect(-110, -70, 220, 140, awake ? "none" : ICE, awake ? 0 : 2.4, 10);
  if (!awake) { var gl = (t * .5) % 1; g += '<path d="M-90 -50 l30 -8 M60 40 l24 -6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M' + f(-120 + gl * 240) + ' -66 l-40 132" stroke="#ffffff" stroke-width="14" opacity="' + f(.55 * Math.sin(gl * Math.PI)) + '"/>'; }
  g += colony(0, 0, 5, 1.2, 2, { dead: false });
  if (!awake) for (var i = 0; i < 3; i++) { var u = (t * .4 + i / 3) % 1; g += G("", txt("z", 60 + u * 50, -60 - u * 70, 22 + u * 16, BLUE, 800), 1 - u); }
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s) + ")", g);
}
return { chicken: chicken, plate: plate, cutChicken: cutChicken, readout: readout, legend: legend, sim: sim, simF: simF, kitchen: kitchen, kitchenFront: kitchenFront, clock: clock,
  thermo: thermo, bacterium: bacterium, colony: colony, toxin: toxin, ricePlate: ricePlate, iceCube: iceCube, fridgeOpen: fridgeOpen, coldBowl: coldBowl,
  timer: timer, chart: chart, sleepers: sleepers, potFlame: potFlame, sinkSplash: sinkSplash, phone: phone, shape: shape, line: line, mix: mix,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, ICE: ICE, ICED: ICED, DANGER: DANGER, THAW: THAW, WATER: WATER, BACT: BACT, TOX: TOX } };
})();
