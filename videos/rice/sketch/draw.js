/* «الرز البايت» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Panel units 640 × 786. The kitchen is drawn the way «طب إزاي؟» v16 (pressure cooker) and v19 (kitchen fire) draw it:
   a tiled wall, a dark stove top, the pot cut open from the side with a thermometer beside it. Bacillus cereus after
   micrographs (rod 1 × 3–5 µm, chains; oval central spore with a thick coat) — see ../refs/SOURCES.md. */
var RZ = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#8f8576",
    TILE = "#e6dcc4", TILEL = "#d4c8ab", STEEL = "#cfcbc2", STEELD = "#a8a399", STEELL = "#ebe8e1", STOVE = "#4a4640", STOVED = "#34312c",
    RICE = "#f7f2e4", RICED = "#e2d8bf", BAC = "#8a9152", BACD = "#5e653a", SPORE = "#c9b98c", SPORED = "#7d6a43", WARM = "#e8a27c", COLD = "#a9c0d1";
function f(n) { return (+n).toFixed(1); }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; var o = "#"; for (var i = 0; i < 3; i++) { var v = Math.round(p(a, i) + (p(b, i) - p(a, i)) * cl(k)); o += (v < 16 ? "0" : "") + v.toString(16); } return o; }
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function Pth(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
function Tx(t, x, y, sz, col, w, a) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (a || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + t + '</text>'; }
function Nx(t, x, y, sz, col, a) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (a || "middle") + '" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + t + '</text>'; }
function Gp(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
// temperature → colour of the rice (the reference colours a level by what it is: hot cream, danger orange, cold blue)
function tcol(T) { return T >= 63 ? RICE : T > 8 ? mix(RICE, WARM, cl((63 - T) / 30) * .9 + .1) : mix(RICE, COLD, .8); }

// a puff of steam: soft cream cloud of overlapping circles, faint outline; it grows and fades as it rises (u 0..1)
function puff(x, y, r, op) { if (op <= 0) return ""; var c = "", o = [[0, 0, 1], [-.7, .25, .72], [.7, .2, .78], [-.3, -.5, .7], [.4, -.45, .66]];
  o.forEach(function (q) { c += '<circle cx="' + f(x + q[0] * r) + '" cy="' + f(y + q[1] * r) + '" r="' + f(r * q[2]) + '" fill="#f4f1ea" stroke="#b9b2a2" stroke-width="1.4"/>'; });
  o.forEach(function (q) { c += '<circle cx="' + f(x + q[0] * r) + '" cy="' + f(y + q[1] * r) + '" r="' + f(r * q[2] - 1.4) + '" fill="#f4f1ea"/>'; });
  return Gp("", c, op); }
function steamUp(cx, y0, spread, n, k, rise, r0) { var s = "", t = now(); for (var i = 0; i < n; i++) { var u = (t * .28 + i / n) % 1, x = cx + (rnd(i * 5) - .5) * spread + Math.sin(t * 1.3 + i) * 8 * u; s += puff(x, y0 - u * (rise || 150), (r0 || 14) * (.6 + u * 1.1), cl(k) * Math.min(1, u * 5) * Math.min(1, (1 - u) * 1.6)); } return s; }
// ── the kitchen, side view ──
function wall(y2) { var s = R(-400, -400, 1440, y2 + 400, TILE, 0); for (var y = y2; y > -400; y -= 64) s += '<path d="M-400 ' + y + ' H1040" stroke="' + TILEL + '" stroke-width="2"/>'; for (var x = -400; x < 1040; x += 64) s += '<path d="M' + x + ' -400 V' + y2 + '" stroke="' + TILEL + '" stroke-width="2"/>'; return s; }
// counter with the hob: top at y, the dark stove glass from x1 to x2
function counter(y, x1, x2) {
  return R(-400, y, 1440, 18, "#d9d2c2", 2) + R(-400, y + 18, 1440, 600, "#efeae0", 2) + (x1 != null ? R(x1, y - 4, x2 - x1, 14, STOVE, 2) : "") +
    Pth("M-400 " + (y + 30) + " H1040", null, 1.5) + R(40, y + 70, 250, 300, "#f5f1e8", 2) + R(350, y + 70, 250, 300, "#f5f1e8", 2) + Pth("M250 " + (y + 110) + " V" + (y + 160), null, 4) + Pth("M390 " + (y + 110) + " V" + (y + 160), null, 4);
}
// a gas burner under the pot with flames (k 0..1)
function flame(cx, y, w, k) {
  if (k <= 0) return ""; var s = "", t = now(), n = 7;
  for (var i = 0; i < n; i++) { var x = cx - w / 2 + w * (i + .5) / n, h = (18 + 8 * Math.sin(t * 9 + i * 1.7)) * k; s += Pth("M" + f(x - 7) + " " + y + " Q" + f(x - 6) + " " + f(y - h * .6) + " " + f(x) + " " + f(y - h) + " Q" + f(x + 6) + " " + f(y - h * .6) + " " + f(x + 7) + " " + y + " Z", ORANGE, 1.4) + Pth("M" + f(x - 3) + " " + y + " Q" + f(x) + " " + f(y - h * .5) + " " + f(x + 3) + " " + y + " Z", "#e9b949", 0); }
  return s;
}
// rice texture inside a clip: many small grains, coloured by temperature field fn(x,y) → °C
function riceFill(x, y, w, h, Tfn, seed, big) {
  var s = "", gl = big ? 22 : 15, gw = big ? 8 : 5.5, n = 0;
  for (var yy = y + gw; yy < y + h; yy += gw * 1.35) for (var xx = x + (n % 2) * gl * .5; xx < x + w + gl; xx += gl * .95) {
    n++; var a = (rnd(n + (seed || 0)) - .5) * 1.4, T = Tfn ? Tfn(xx, yy) : 90;
    s += '<ellipse cx="' + f(xx + rnd(n * 3) * 6) + '" cy="' + f(yy) + '" rx="' + f(gl / 2) + '" ry="' + f(gw / 2) + '" transform="rotate(' + f(a * 57) + ' ' + f(xx) + ' ' + f(yy) + ')" fill="' + tcol(T) + '" stroke="' + mix(RICED, INK, .25) + '" stroke-width="1"/>';
  }
  return s;
}
// the pot, cut open from the side. cx: centre, by: base (sits on the hob). o.w, o.h; o.lid 0..1 (1 on); o.T(x,y) → °C field;
// o.steam 0..1; o.trap 0..1 curved heat arrows bouncing off the lid; o.grain: mark the centre grain; o.cut false = closed (no inside)
var CLN = 0;
function pot(cx, by, o) {
  o = o || {}; var w = o.w || 300, h = o.h || 200, x = cx - w / 2, y = by - h, s = "", id = "pc" + (++CLN), t = now(), lvl = o.lvl == null ? .72 : o.lvl;
  // handles
  s += Pth("M" + f(x) + " " + f(y + 30) + " h-34 q-12 0 -12 12 v6 q0 12 12 12 h34", STEELD, 2.4) + Pth("M" + f(x + w) + " " + f(y + 30) + " h34 q12 0 12 12 v6 q0 12 -12 12 h-34", STEELD, 2.4);
  if (o.cut === false) {
    s += Pth("M" + f(x) + " " + f(y) + " V" + f(by - 10) + " Q" + f(x) + " " + by + " " + f(x + 10) + " " + by + " H" + f(x + w - 10) + " Q" + f(x + w) + " " + by + " " + f(x + w) + " " + f(by - 10) + " V" + f(y) + " Z", STEEL, 2.4);
    s += R(x + 14, y + 8, 18, h - 22, STEELL, 0, 9) + R(x + w - 46, y + 8, 22, h - 22, STEELD, 0, 9, ' opacity=".5"');
  } else {
    var ry = y + h * (1 - lvl);
    s += '<clipPath id="' + id + '"><rect x="' + f(x + 8) + '" y="' + f(ry) + '" width="' + f(w - 16) + '" height="' + f(by - ry - 8) + '" rx="6"/></clipPath>';
    s += Pth("M" + f(x) + " " + f(y) + " V" + f(by - 10) + " Q" + f(x) + " " + by + " " + f(x + 10) + " " + by + " H" + f(x + w - 10) + " Q" + f(x + w) + " " + by + " " + f(x + w) + " " + f(by - 10) + " V" + f(y) + " Z", STEELD, 2.4);
    s += R(x + 8, y, w - 16, h - 8, "#fbf8f1", 0);
    s += '<g clip-path="url(#' + id + ')">' + R(x, ry, w, h, RICE, 0) + riceFill(x + 8, ry, w - 16, by - ry, o.T, o.seed, o.big) + '</g>';
    if (o.boil > 0) {   // boiling water over the rice: a wavy surface, bubbles rising from the bottom and popping
      var bk = cl(o.boil), wy = ry - 30 * bk, sd = "M" + f(x + 8) + " " + f(by);
      for (var q = 0; q <= 24; q++) { var qx = x + 8 + (w - 16) * q / 24; sd += " L" + f(qx) + " " + f(wy + Math.sin(q * 1.3 + t * 7) * 3.5 * bk + Math.sin(q * .5 - t * 4) * 2 * bk); }
      s += '<g clip-path="url(#' + id + 'w)"><path d="' + sd.replace("M" + f(x + 8) + " " + f(by), "M" + f(x + 8) + " " + f(ry)) + ' L' + f(x + w - 8) + ' ' + f(ry) + ' Z" fill="#9fc0d6" fill-opacity=".7" stroke="' + BLUE + '" stroke-width="2"/>' + R(x + 8, ry, w - 16, by - ry - 8, "#9fc0d6", 0, 0, ' opacity=".22"');
      for (var bI = 0; bI < 18; bI++) { var bu = (t * (.55 + rnd(bI) * .5) + rnd(bI * 7)) % 1, bx = x + 20 + rnd(bI * 3) * (w - 40) + Math.sin(t * 5 + bI) * 3, byy = by - 12 - bu * (by - 12 - wy); s += '<circle cx="' + f(bx) + '" cy="' + f(byy) + '" r="' + f((3 + 6 * bu) * bk) + '" fill="#eef6fb" stroke="' + BLUE + '" stroke-width="1.3"/>'; }
      s += '</g>';
      s = s.replace('<clipPath id="' + id + '">', '<clipPath id="' + id + 'w"><rect x="' + f(x + 8) + '" y="' + f(y) + '" width="' + f(w - 16) + '" height="' + f(h - 8) + '"/></clipPath><clipPath id="' + id + '">');
    }
    s += Pth("M" + f(x + 8) + " " + f(ry) + " H" + f(x + w - 8), null, 1.6);
    // the cut face: hatched wall thickness on both sides
    s += R(x, y, 8, h - 8, STEEL, 1.4) + R(x + w - 8, y, 8, h - 8, STEEL, 1.4) + R(x, by - 8, w, 8, STEEL, 1.4);
    if (o.trap > 0) {   // heat that cannot get out: arrows rise, hit the lid and turn back down
      for (var i = 0; i < 3; i++) { var ax = x + w * (.25 + .25 * i), ph = (t * .6 + i * .33) % 1, k = cl(o.trap); s += Gp("", Pth("M" + f(ax) + " " + f(ry - 4) + " Q" + f(ax) + " " + f(y + 18) + " " + f(ax + 26) + " " + f(y + 22) + " Q" + f(ax + 44) + " " + f(y + 26) + " " + f(ax + 40) + " " + f(ry - 6), null, 3, ' stroke="' + ORANGE + '" stroke-dasharray="7 7" stroke-dashoffset="' + f(-ph * 28) + '"') + Pth("M" + f(ax + 33) + " " + f(ry - 14) + " L" + f(ax + 40) + " " + f(ry - 4) + " L" + f(ax + 47) + " " + f(ry - 14), null, 3, ' stroke="' + ORANGE + '"'), k); }
    }
    if (o.grain) {   // the grain in the middle, ringed
      var gx = cx, gy = ry + (by - ry) * .55, Tg = o.T ? o.T(gx, gy) : 90;
      s += '<ellipse cx="' + gx + '" cy="' + f(gy) + '" rx="13" ry="6" fill="' + tcol(Tg) + '" stroke="' + INK + '" stroke-width="2"/>' + '<circle cx="' + gx + '" cy="' + f(gy) + '" r="' + f(22 + 2 * Math.sin(t * 3)) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    }
  }
  // lid
  var lk = o.lid == null ? 1 : o.lid;
  if (lk > 0) { var ly = y - 6 - (1 - lk) * 120, lx = (1 - lk) * 60; s += Gp("translate(" + f(lx) + " 0)", Pth("M" + f(x - 8) + " " + f(ly + 6) + " Q" + f(cx) + " " + f(ly - 36) + " " + f(x + w + 8) + " " + f(ly + 6) + " Z", STEEL, 2.4) + R(cx - 16, ly - 40, 32, 18, STOVED, 2, 5), lk); }
  if (o.steam > 0) s += lk > .5 ? steamUp(cx + w * .45, y - 14, 20, 4, o.steam * .8, 110, 10) + steamUp(cx - w * .45, y - 14, 20, 3, o.steam * .6, 100, 9) : steamUp(cx, y - 10, w * .8, 10, o.steam, 220, 24);
  return s;
}
// a thermometer reading val °C, scale 0–100; band 8–63 hatched orange «منطقة الخطر»; o.band 0..1, o.labels
function thermo(x, top, hgt, val, o) {
  o = o || {}; var yOf = function (T) { return top + hgt - hgt * T / 100; }, s = "", w = 26;
  s += R(x - w / 2, top - 14, w, hgt + 26, "#fbf8f1", 2.2, 13);
  if (o.band > 0) { var bk = cl(o.band), y1 = yOf(63), y2 = yOf(8); s += '<rect x="' + f(x + w / 2 + 4) + '" y="' + f(y2 - (y2 - y1) * bk) + '" width="' + f(o.bw || 30) + '" height="' + f((y2 - y1) * bk) + '" fill="url(#rzHatch)" stroke="' + ORANGE + '" stroke-width="2"/>'; }
  [0, 8, 63, 100].forEach(function (T) { var yy = yOf(T), key = T === 8 || T === 63; s += Pth("M" + f(x - w / 2) + " " + f(yy) + " h-10", null, key ? 2.4 : 1.4) + Nx(T + "°", x - w / 2 - 14, yy + 6, key ? 17 : 14, key ? ORANGE : INK, "end"); });
  var v = Math.max(0, Math.min(100, val)), col = v >= 63 ? INK : v > 8 ? ORANGE : BLUE;
  s += R(x - 6, yOf(v), 12, top + hgt - yOf(v) + 8, col, 0) + '<circle cx="' + x + '" cy="' + f(top + hgt + 24) + '" r="22" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.read) s += Nx(Math.round(v) + "°", x, top - 30, 30, col);
  return s;
}
// ── the microbes ──
// a rice grain, big (macro view): long oval, slight point, the germ notch, a shine
function grain(x, y, L, rot, fill) {
  return Gp("translate(" + f(x) + " " + f(y) + ") rotate(" + f(rot || 0) + ")", Pth("M" + f(-L / 2) + " 0 C" + f(-L / 2) + " " + f(-L * .2) + " " + f(L * .32) + " " + f(-L * .21) + " " + f(L / 2) + " -2 C" + f(L * .52) + " " + f(L * .12) + " " + f(L * .2) + " " + f(L * .2) + " " + f(-L * .2) + " " + f(L * .19) + " C" + f(-L * .42) + " " + f(L * .17) + " " + f(-L / 2) + " " + f(L * .1) + " " + f(-L / 2) + " 0 Z", fill || RICE, 2.2) +
    Pth("M" + f(-L * .3) + " " + f(-L * .07) + " Q0 " + f(-L * .12) + " " + f(L * .28) + " " + f(-L * .1), null, 2, ' stroke="#fffdf6" stroke-width="4"'));
}
// the spore: oval, thick hard coat (two outlines, the space between hatched), dark core. o.crack 0..1 opens it
function spore(x, y, s, rot, o) {
  o = o || {}; var c = o.crack || 0, g = "";
  g += '<ellipse rx="26" ry="16" fill="' + SPORE + '" stroke="' + INK + '" stroke-width="2.4"/><ellipse rx="26" ry="16" fill="url(#rzHatch2)"/>' + '<ellipse rx="17" ry="9" fill="' + SPORED + '" stroke="' + INK + '" stroke-width="1.6"/>' + '<ellipse cx="-5" cy="-3" rx="5" ry="2.4" fill="#a8946a"/>';
  if (c > 0) g += Pth("M-4 -16 L2 -6 L-3 2 L4 10 L0 16", null, 2.4 * cl(c * 2), ' stroke="' + INK + '"') + (c > .5 ? Pth("M10 -14 L14 -4 L9 4", null, 2) : "");
  return Gp("translate(" + f(x) + " " + f(y) + ") rotate(" + f(rot || 0) + ") scale(" + f(s) + ")", g, o.op);
}
// the bacterium (Bacillus cereus): a rod with round ends, a few flagella; o.dead: grey, broken; o.toxin 0..1 orange dots coming off
function bac(x, y, s, rot, o) {
  o = o || {}; var t = now(), g = "", dead = o.dead || 0, col = mix(BAC, "#b7b2a6", dead), wob = Math.sin(t * 3 + x) * 2;
  if (!dead) for (var i = 0; i < 4; i++) { var ax = -30 + i * 20; g += Pth("M" + ax + " " + (i % 2 ? 14 : -14) + " q6 " + f((i % 2 ? 10 : -10) + wob) + " 0 " + f(i % 2 ? 20 : -20) + " t0 " + f(i % 2 ? 18 : -18), null, 1.4, ' stroke="' + BACD + '"'); }
  g += R(-40, -14, 80, 28, col, 2.4, 14) + Pth("M-28 -5 H26", null, 2, ' stroke="' + mix("#b3ba78", "#d6d2c6", dead) + '" stroke-width="4"');
  if (dead) g += Pth("M-6 -16 L4 -2 L-4 6 L6 16", null, 2.4) ;
  var jx = dead ? 0 : 5 * s * Math.sin(t * 1.8 + x * .7), jy = dead ? 0 : 4 * s * Math.cos(t * 1.5 + y * .5);
  g = Gp("translate(" + f(x + jx) + " " + f(y + jy) + ") rotate(" + f((rot || 0) + (dead ? 0 : 6 * Math.sin(t * 1.2 + x))) + ") scale(" + f(s) + ")", g, 1 - .35 * dead);
  if (o.toxin > 0) { for (var j = 0; j < 6; j++) { var u = (t * .4 + j / 6) % 1, a = j * 1.05 + rot * .02, r = (40 + 50 * u) * s; g += toxin(x + Math.cos(a) * r, y + Math.sin(a) * r, s * .8, cl(o.toxin) * (u < .15 ? u / .15 : 1)); } }
  return g;
}
// one toxin molecule: a small orange hexagon ring (cereulide is a ring-shaped molecule)
function toxin(x, y, s, op) { var d = ""; for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i + .5; d += (i ? "L" : "M") + f(x + Math.cos(a) * 9 * s) + " " + f(y + Math.sin(a) * 9 * s); } return Gp("", '<path d="' + d + 'Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '"/>', op); }
// ── objects ──
// a shallow metal tray, rice spread thin. cx, by (base), w; o.T field, o.steam
function tray(cx, by, w, o) {
  o = o || {}; var x = cx - w / 2, h = 34, t = now(), s = "", id = "tr" + (++CLN);
  s += '<clipPath id="' + id + '"><rect x="' + f(x + 6) + '" y="' + f(by - h + 8) + '" width="' + f(w - 12) + '" height="' + f(h - 12) + '"/></clipPath>';
  s += Pth("M" + f(x - 10) + " " + f(by - h) + " L" + f(x) + " " + f(by) + " H" + f(x + w) + " L" + f(x + w + 10) + " " + f(by - h), STEEL, 2.4) + R(x + 2, by - h + 6, w - 4, h - 10, "#fbf8f1", 0);
  s += '<g clip-path="url(#' + id + ')">' + riceFill(x + 6, by - h + 10, w - 12, h - 14, o.T, 7) + '</g>' + Pth("M" + f(x - 14) + " " + f(by - h) + " H" + f(x + w + 14), null, 3);
  if (o.steam > 0) s += steamUp(cx, by - h - 6, w * .9, 10, o.steam, 170, 14);
  if (o.out > 0) for (var k = 0; k < 4; k++) { var u2 = (t * .5 + k / 4) % 1, ax = x + 40 + k * (w - 80) / 3; s += Gp("", Pth("M" + f(ax) + " " + f(by - h - 6 - u2 * 70) + " v-22 m-8 8 l8 -8 l8 8", null, 3, ' stroke="' + BLUE + '"'), cl(o.out) * (1 - u2)); }
  return s;
}
// ── the fridge, three-quarter (after our «التلاجة» 3D episode and real fridges): a box seen from the upper right, the door
// swung open, the inside lit, glass shelves, real food on them. cx = front centre, by = floor, s = scale. o.item 0..1 the
// rice tray on the middle shelf (ringed when o.ring), o.light 0..1, o.cold 0..1 cold air curling out
var DX = 58, DY = -34;   // the depth direction of the box (up and right)
function ibox(x, by, w, h, d, cf, ct, cs, sw) {   // an upright box: front face, top, right side
  var dx = DX * d, dy = DY * d, t = by - h;
  return Pth("M" + f(x + w) + " " + f(by) + " L" + f(x + w + dx) + " " + f(by + dy) + " V" + f(t + dy) + " L" + f(x + w) + " " + f(t) + " Z", cs, sw || 1.8) +
    Pth("M" + f(x) + " " + f(t) + " L" + f(x + dx) + " " + f(t + dy) + " H" + f(x + w + dx) + " L" + f(x + w) + " " + f(t) + " Z", ct, sw || 1.8) + R(x, t, w, h, cf, sw || 1.8);
}
function cyl(cx, by, r, h, col, colD, top, sw) {   // an upright cylinder: body, bottom curve, top ellipse
  var ry = r * .34;
  return Pth("M" + f(cx - r) + " " + f(by - h) + " V" + f(by) + " A" + f(r) + " " + f(ry) + " 0 0 0 " + f(cx + r) + " " + f(by) + " V" + f(by - h), col, sw || 1.8) +
    R(cx + r * .35, by - h + 2, r * .45, h - 2, colD, 0, 0, ' opacity=".55"') + '<ellipse cx="' + f(cx) + '" cy="' + f(by - h) + '" rx="' + f(r) + '" ry="' + f(ry) + '" fill="' + (top || col) + '" stroke="' + INK + '" stroke-width="' + (sw || 1.8) + '"/>';
}
function fruit(x, y, r, col, leaf) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + f(x - r * .35) + '" cy="' + f(y - r * .35) + '" rx="' + f(r * .28) + '" ry="' + f(r * .18) + '" fill="#fff" opacity=".55"/>' + (leaf ? Pth("M" + f(x) + " " + f(y - r) + " q6 -8 12 -6 q-4 8 -12 6", "#7f9a4a", 1.2) : ""); }
function fridge(cx, by, s, o) {
  o = o || {}; var t = now(), g = "", W = 240, H = 440, id = "fz" + (++CLN), L = o.light == null ? 1 : o.light;
  var BODY = "#f4f1ea", SIDE = "#d6d0c3", TOP = "#e9e4d8", BACK = "#e4eef4", WALL = "#cddde8", FLOOR = "#d9e6ee", GLASS = "#cfe3ee";
  var dX = DX * .92, dY = DY * .92;
  // outside: right side, top, front frame
  g += Pth("M" + W + " " + H + " L" + f(W + DX) + " " + f(H + DY) + " V" + f(DY) + " L" + W + " 0 Z", SIDE, 2.4) + Pth("M0 0 L" + DX + " " + DY + " H" + f(W + DX) + " L" + W + " 0 Z", TOP, 2.4) + R(0, 0, W, H, BODY, 2.6, 6);
  // inside, clipped to the opening
  var x1 = 14, y1 = 14, x2 = W - 14, y2 = H - 14;
  g += '<clipPath id="' + id + '"><rect x="' + x1 + '" y="' + y1 + '" width="' + (x2 - x1) + '" height="' + (y2 - y1) + '"/></clipPath><g clip-path="url(#' + id + ')">';
  g += R(x1 + dX, y1 + dY, x2 - x1, y2 - y1, BACK, 1.6) +                                                       // back wall
    Pth("M" + x1 + " " + y1 + " L" + f(x1 + dX) + " " + f(y1 + dY) + " V" + f(y2 + dY) + " L" + x1 + " " + y2 + " Z", WALL, 1.6) +   // left wall
    Pth("M" + x1 + " " + y2 + " L" + f(x1 + dX) + " " + f(y2 + dY) + " H" + f(x2 + dX) + " L" + x2 + " " + y2 + " Z", FLOOR, 1.6);    // floor
  // the lamp and its light
  g += R(x1 + dX + 70, y1 + dY + 4, 60, 10, "#fff6d6", 1.4, 4) + Gp("", Pth("M" + f(x1 + dX + 70) + " " + f(y1 + dY + 14) + " L" + x1 + " " + f(y2 - 40) + " H" + x2 + " L" + f(x1 + dX + 130) + " " + f(y1 + dY + 14) + " Z", "#fff3c4", 0), .32 * L);
  function shelf(y) { return Pth("M" + x1 + " " + y + " L" + f(x1 + dX) + " " + f(y + dY) + " H" + f(x2 + dX) + " L" + x2 + " " + y + " Z", GLASS, 1.4, ' fill-opacity=".75"') + R(x1, y, x2 - x1, 6, "#b9d2df", 1.6); }
  var S1 = 150, S2 = 280, S3 = 340;
  // top shelf: milk carton, a jar, eggs in their tray
  g += shelf(S1);
  g += ibox(34, S1 - 6, 34, 64, .4, "#fbf8f1", "#f0ece2", "#ddd8cc") + Pth("M34 " + (S1 - 70) + " L51 " + (S1 - 84) + " L68 " + (S1 - 70), "#fbf8f1", 1.6) + R(34, S1 - 44, 34, 14, "#4a6f8a", 1.2);   // milk
  g += cyl(104, S1 - 10, 16, 40, "#c0563a", "#8f3c28", "#e2c58a") + R(88, S1 - 54, 32, 8, "#e2c58a", 1.4, 2);   // jam jar
  g += ibox(132, S1 - 8, 70, 14, .35, "#e8dcc0", "#efe6d0", "#d3c6a6");
  for (var e = 0; e < 4; e++) g += '<ellipse cx="' + f(144 + e * 16 + 6) + '" cy="' + f(S1 - 28) + '" rx="8" ry="10" fill="#f7ecd8" stroke="' + INK + '" stroke-width="1.4"/>';
  // middle shelf: cheese, tomatoes, a bowl of grapes — and the rice tray when it goes in
  g += shelf(S2);
  g += fruit(188, S2 - 22, 14, "#c94a3a", true) + fruit(210, S2 - 16, 12, "#d4553f", true);
  for (var gp = 0; gp < 9; gp++) g += '<circle cx="' + f(154 + (gp % 3) * 9 + (gp > 5 ? 4 : 0)) + '" cy="' + f(S2 - 20 - Math.floor(gp / 3) * 8) + '" r="5.5" fill="#7d4f8a" stroke="' + INK + '" stroke-width="1"/>';
  if (o.item > 0) { var ik = cl(o.item); g += Gp("translate(" + f((1 - ik) * -160) + " 0)", ibox(30, S2 - 8, 118, 16, .45, STEEL, "#eee9dd", STEELD) + riceTop(30, S2 - 26, 118), ik);
    if (o.ring) g += '<ellipse cx="102" cy="' + f(S2 - 26) + '" rx="' + f(84 + 3 * Math.sin(t * 3)) + '" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="3.4" stroke-dasharray="10 7"/>'; }
  else g += Pth("M36 " + (S2 - 8) + " H86 L76 " + (S2 - 36) + " Z", "#e9c54a", 1.6) + Pth("M86 " + (S2 - 8) + " L100 " + (S2 - 16) + " L90 " + (S2 - 44) + " L76 " + (S2 - 36) + " Z", "#d2ab31", 1.6) + '<circle cx="58" cy="' + (S2 - 18) + '" r="4" fill="#d2ab31"/><circle cx="72" cy="' + (S2 - 26) + '" r="3" fill="#d2ab31"/>';
  // bottom: the crisper drawer, vegetables behind its clear front
  g += shelf(S3);
  g += Pth("M40 " + (y2 - 16) + " q-4 -40 24 -54 q30 -6 34 20 q6 30 -10 34 Z", "#7fa15a", 1.6) + Pth("M60 " + (y2 - 50) + " q10 18 6 32", null, 1.4) + fruit(122, y2 - 30, 16, "#9cbc5a", true) + fruit(150, y2 - 24, 15, "#c94a3a", true) + Pth("M168 " + (y2 - 18) + " L214 " + (y2 - 54) + " L220 " + (y2 - 46) + " Z", "#e08a3c", 1.6) + Pth("M214 " + (y2 - 54) + " l10 -10 m-6 8 l4 -14", null, 1.6, ' stroke="#5f8a3a"');
  g += R(20, S3 + 14, W - 40, y2 - S3 - 14, "#cfe3ee", 1.8, 4, ' fill-opacity=".35"') + R(W / 2 - 30, S3 + 22, 60, 8, "#b9d2df", 1.2, 4);
  g += '</g>';
  // the opening's frame shadow, and the door swung open on the right with its shelves and bottles
  g += R(x1, y1, x2 - x1, y2 - y1, "none", 2.4);
  var dw = 118, d0 = [W, 4], d1 = [W + dw, 40], d2 = [W + dw, H + 12], d3 = [W, H - 4];
  g += Pth("M" + d0 + " L" + d1 + " L" + d2 + " L" + d3 + " Z", "#eef2f4", 2.6) + Pth("M" + (W + 10) + " 18 L" + (W + dw - 10) + " 50 L" + (W + dw - 10) + " " + (H - 4) + " L" + (W + 10) + " " + (H - 14) + " Z", "#e2eaef", 1.6);
  [[90, ["#4a6f8a", "#fbf8f1"]], [230, ["#e08a3c", "#c94a3a", "#7f9a4a"]], [360, ["#cfe3ee", "#cfe3ee"]]].forEach(function (bn, bi) {
    var by0 = bn[0], n = bn[1].length;
    bn[1].forEach(function (col, k) { var bx = W + 30 + k * (80 / n) + 8, byy = by0 + 10 + (bx - W) * .3; g += Pth("M" + f(bx - 9) + " " + f(byy) + " V" + f(byy - 52) + " q0 -8 6 -12 v-14 h6 v14 q6 4 6 12 V" + f(byy) + " Z", col, 1.6) + R(bx - 9, byy - 36, 18, 12, "#fbf8f1", 1, 0, ' opacity=".8"'); });
    g += Pth("M" + (W + 14) + " " + f(by0 + 4) + " L" + (W + dw - 12) + " " + f(by0 + 34) + " V" + f(by0 + 58) + " L" + (W + 14) + " " + f(by0 + 28) + " Z", "#d5e3ea", 1.8, ' fill-opacity=".85"');
  });
  // cold air curling out of the open door
  if (o.cold > 0) for (var c = 0; c < 3; c++) { var u = (t * .35 + c / 3) % 1; g += Gp("", Pth("M" + f(30 + c * 60) + " " + f(H - 20 + u * 30) + " q20 " + f(12 + 10 * u) + " " + f(40 + 30 * u) + " 4 t" + f(40 + 30 * u) + " -2", null, 3.4, ' stroke="#8fb4cc" stroke-dasharray="8 6"'), cl(o.cold) * (1 - u) * cl(u * 4)); }
  return Gp("translate(" + f(cx - W / 2 * s) + " " + f(by - H * s) + ") scale(" + f(s) + ")", g);
}
function riceTop(x, y, w) { var g = ""; for (var i = 0; i < 18; i++) g += '<ellipse cx="' + f(x + 12 + (i % 9) * (w - 4) / 9 + (i > 8 ? 14 : 0)) + '" cy="' + f(y + 4 - (i > 8 ? 8 : 0)) + '" rx="6" ry="2.6" fill="' + RICE + '" stroke="' + RICED + '" stroke-width="1"/>'; return g; }
// the microwave, front. cx, by, s; o.on (light inside, plate turning), o.steam, o.time text
function microwave(cx, by, s, o) {
  o = o || {}; var w = 300 * s, h = 180 * s, x = cx - w / 2, y = by - h, t = now(), g = "";
  g += R(x, y, w, h, "#f5f2ea", 2.4, 8) + R(x + 14 * s, y + 16 * s, w * .64, h - 32 * s, o.on ? "#f6e3a6" : "#d8d2c4", 2.2, 4) + R(x + w * .72, y + 16 * s, w * .24, 40 * s, STOVED, 2, 3) + Nx(o.time || "0:30", x + w * .84, y + 44 * s, 20 * s, "#e9b949") + '<circle cx="' + f(x + w * .84) + '" cy="' + f(y + 100 * s) + '" r="' + f(22 * s) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + Pth("M" + f(x + w * .84) + " " + f(y + 100 * s) + " l" + f(12 * s * Math.cos(t)) + " " + f(12 * s * Math.sin(t)), null, 3);
  var pcx = x + 14 * s + w * .32; g += '<ellipse cx="' + f(pcx) + '" cy="' + f(by - 34 * s) + '" rx="' + f(70 * s) + '" ry="' + f(12 * s) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + plate(pcx, by - 40 * s, s * .8, {});
  if (o.steam > 0) for (var j = 0; j < 3; j++) { var u = (t * .4 + j / 3) % 1; g += Gp("", Pth("M" + f(pcx - 24 * s + j * 24 * s) + " " + f(by - 70 * s - u * 40 * s) + " q8 -10 0 -20 t0 -20", null, 3, ' stroke="#9c9482"'), cl(o.steam) * (1 - u)); }
  return g;
}
// a bowl of rice (side), cx, y = rim, s
function plate(cx, y, s, o) {
  o = o || {}; var w = 80 * s, g = "";
  g += Pth("M" + f(cx - w) + " " + f(y) + " Q" + f(cx - w * .5) + " " + f(y - 40 * s) + " " + f(cx) + " " + f(y - 44 * s) + " Q" + f(cx + w * .5) + " " + f(y - 40 * s) + " " + f(cx + w) + " " + f(y) + " Z", o.col || RICE, 2) ;
  for (var i = 0; i < 9; i++) g += '<ellipse cx="' + f(cx - w * .6 + i * w * .15) + '" cy="' + f(y - 14 * s - 16 * s * Math.sin(i / 8 * Math.PI)) + '" rx="' + f(6 * s) + '" ry="' + f(2.6 * s) + '" fill="none" stroke="' + RICED + '" stroke-width="1.4"/>';
  g += Pth("M" + f(cx - w) + " " + f(y) + " Q" + f(cx) + " " + f(y + 56 * s) + " " + f(cx + w) + " " + f(y) + " Z", o.bowl || "#7f97a6", 2.2) + Pth("M" + f(cx - w * .6) + " " + f(y + 14 * s) + " Q" + f(cx) + " " + f(y + 34 * s) + " " + f(cx + w * .6) + " " + f(y + 14 * s), null, 2, ' stroke="#fbf8f1" stroke-width="3"');
  return g;
}
// a clock face: hours 0..12 for the hand, o.night moon
function clock(cx, cy, r, hrs, o) {
  o = o || {}; var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>';
  if (o.arc) g += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + f(cy - r + 4) + ' A' + f(r - 4) + ' ' + f(r - 4) + ' 0 ' + (o.arc > .5 ? 1 : 0) + ' 1 ' + f(cx + Math.sin(o.arc * 6.283) * (r - 4)) + ' ' + f(cy - Math.cos(o.arc * 6.283) * (r - 4)) + ' Z" fill="' + (o.arcCol || ORANGE) + '" opacity=".35"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += Pth("M" + f(cx + Math.sin(a) * r * .8) + " " + f(cy - Math.cos(a) * r * .8) + " L" + f(cx + Math.sin(a) * r * .92) + " " + f(cy - Math.cos(a) * r * .92), null, i % 3 ? 1.6 : 3); }
  var ha = hrs / 12 * 6.283, ma = hrs * 6.283;
  g += Pth("M" + cx + " " + cy + " L" + f(cx + Math.sin(ha) * r * .5) + " " + f(cy - Math.cos(ha) * r * .5), null, 5) + Pth("M" + cx + " " + cy + " L" + f(cx + Math.sin(ma) * r * .75) + " " + f(cy - Math.cos(ma) * r * .75), null, 3) + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
  return g;
}
// a warning triangle with «!»
function warn(cx, cy, s) { return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", Pth("M0 -46 L50 40 H-50 Z", "#e9b949", 3.4) + R(-5, -18, 10, 34, INK, 0, 4) + '<circle cy="28" r="6" fill="' + INK + '"/>'); }
// a window with the night sky and the moon (behind the stove at night)
function nightWin(x, y, w, h, k) { var g = R(x, y, w, h, mix("#cfe0ee", "#2c3446", k), 3) + Pth("M" + f(x + w / 2) + " " + y + " V" + f(y + h) + " M" + x + " " + f(y + h / 2) + " H" + f(x + w), null, 3); if (k > .3) { for (var si = 0; si < 6; si++) g += '<circle cx="' + f(x + 12 + rnd(si) * (w * .5)) + '" cy="' + f(y + 10 + rnd(si + 7) * (h - 20)) + '" r="' + f(1.5 + 1.5 * Math.abs(Math.sin(now() * 2 + si))) + '" fill="#f1e6c0" opacity="' + f(cl(k) * .9) + '"/>'; }
  if (k > .3) g += Gp("", '<circle cx="' + f(x + w * .72) + '" cy="' + f(y + h * .28) + '" r="16" fill="#f1e6c0"/><circle cx="' + f(x + w * .78) + '" cy="' + f(y + h * .24) + '" r="14" fill="' + mix("#cfe0ee", "#2c3446", k) + '"/>', cl((k - .3) / .4)); return g; }
// a blanket (analogy thumbnail): folded quilt with stitching
function blanket(s) { return Gp("scale(" + f(s) + ")", Pth("M-50 -20 Q0 -40 50 -20 L56 30 Q0 14 -56 30 Z", "#d79b8e", 2.4) + Pth("M-44 -6 Q0 -22 44 -6 M-48 10 Q0 -4 48 10", null, 1.6, ' stroke-dasharray="5 5"') + Pth("M-30 -44 q8 -12 0 -22 M0 -48 q8 -12 0 -22 M30 -44 q8 -12 0 -22", null, 3, ' stroke="' + ORANGE + '"')); }
// a phone in a hand, the bio link: o.tap 0..1 (finger down), o.glow
function phone(cx, cy, s, o) {
  o = o || {}; var g = "", t = now();
  g += R(-90, -170, 180, 340, "#26231f", 3, 24) + R(-80, -150, 160, 300, "#f5f1e8", 2, 8) + '<circle cx="0" cy="-118" r="26" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>' + Tx("إيه الحكاية؟", 0, -74, 17, INK) + R(-60, -60, 120, 8, "#c6c6c0", 0, 4) + R(-50, -44, 100, 8, "#c6c6c0", 0, 4);
  var pk = o.tap || 0; g += Gp("translate(0 -6) scale(" + f(1 - .06 * pk) + ")", R(-66, -18, 132, 38, mix("#e9b949", ORANGE, pk), 2, 19) + Tx("اللينك ↗", 0, 8, 18, INK));
  for (var i = 0; i < 3; i++) g += R(-70, 40 + i * 34, 64, 26, "#d8ccae", 0, 4) + R(6, 40 + i * 34, 64, 26, "#d8ccae", 0, 4);
  if (pk > .5) g += '<circle cx="0" cy="0" r="' + f(20 + 40 * ((t * 1.6) % 1)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - (t * 1.6) % 1) + '"/>';
  return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", g);
}
// a wok with fried rice (restaurant), cx, y rim, s
function wok(cx, y, s, t) {
  var g = Pth("M-150 0 Q0 110 150 0 Z", STOVED, 3) + Pth("M150 -2 L270 -40 L276 -26 L156 10 Z", "#7c5434", 2.4) + Pth("M-140 0 Q0 -30 140 0", "#e6c27a", 2.4);
  for (var i = 0; i < 10; i++) g += '<ellipse cx="' + f(-110 + i * 24) + '" cy="' + f(-8 - 6 * Math.sin(i)) + '" rx="8" ry="3.5" fill="' + (i % 3 ? "#f1d38c" : "#9cb06a") + '" stroke="' + INK + '" stroke-width="1"/>';
  return Gp("translate(" + f(cx) + " " + f(y) + ") scale(" + f(s) + ")", g);
}
// a sun / moon over a timeline (morning → night)
function sunIcon(cx, cy, r) { var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; g += Pth("M" + f(cx + Math.cos(a) * r * 1.3) + " " + f(cy + Math.sin(a) * r * 1.3) + " L" + f(cx + Math.cos(a) * r * 1.7) + " " + f(cy + Math.sin(a) * r * 1.7), null, 3, ' stroke="#c9962a"'); } return g; }
function moonIcon(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f1e6c0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + f(cx + r * .45) + '" cy="' + f(cy - r * .3) + '" r="' + f(r * .85) + '" fill="' + PAPER + '"/>'; }
// the cooling graph: temperature (0–100) against hours (0..hmax). curves: [{fn(h) → °C, col, lab, k (0..1 drawn)}]
function graph(x, y, w, h, hmax, curves, o) {
  o = o || {}; var X = function (hh) { return x + w * hh / hmax; }, Y = function (T) { return y + h - h * T / 100; }, g = "";
  g += '<rect x="' + x + '" y="' + f(Y(63)) + '" width="' + w + '" height="' + f(Y(8) - Y(63)) + '" fill="url(#rzHatch)" stroke="none"/>' + Pth("M" + x + " " + f(Y(63)) + " H" + (x + w) + " M" + x + " " + f(Y(8)) + " H" + (x + w), null, 1.6, ' stroke="' + ORANGE + '" stroke-dasharray="6 5"');
  g += Pth("M" + x + " " + y + " V" + (y + h) + " H" + (x + w), null, 2.6);
  [8, 63, 100].forEach(function (T) { g += Nx(T + "°", x - 8, Y(T) + 6, 16, T === 100 ? INK : ORANGE, "end"); });
  for (var hh = 0; hh <= hmax; hh += (o.step || 2)) g += Pth("M" + f(X(hh)) + " " + (y + h) + " v8", null, 1.6) + Nx(String(hh), X(hh), y + h + 28, 15, INK);
  if (o.xlab) g += Tx(o.xlab, x + w / 2, y + h + 56, 17, INK, 700);
  curves.forEach(function (c) {
    var k = cl(c.k == null ? 1 : c.k), d = "", n = 60; if (k <= 0) return;
    for (var i = 0; i <= n * k; i++) { var hh = hmax * i / n; d += (i ? "L" : "M") + f(X(hh)) + " " + f(Y(c.fn(hh))); }
    g += '<path d="' + d + '" fill="none" stroke="' + c.col + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  return g;
}
function defs() {   // hatch patterns this episode uses (put once in each frame)
  return '<defs><pattern id="rzHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="' + ORANGE + '" opacity=".14"/><path d="M0 0 V10" stroke="' + ORANGE + '" stroke-width="2.4" opacity=".55"/></pattern>' +
    '<pattern id="rzHatch2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="' + SPORED + '" stroke-width="1.4" opacity=".6"/></pattern>' +
    '<filter id="rzBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs>';
}
return { C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RICE: RICE, STEEL: STEEL, STOVE: STOVE, BAC: BAC }, mix: mix, tcol: tcol, wall: wall, counter: counter, flame: flame, pot: pot, thermo: thermo,
  grain: grain, spore: spore, bac: bac, toxin: toxin, tray: tray, fridge: fridge, microwave: microwave, plate: plate, clock: clock, warn: warn, nightWin: nightWin,
  blanket: blanket, phone: phone, wok: wok, sunIcon: sunIcon, moonIcon: moonIcon, graph: graph, defs: defs, riceFill: riceFill, steamUp: steamUp, puff: puff, ibox: ibox, cyl: cyl };
})();
