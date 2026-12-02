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
  if (o.steam > 0) { for (var j = 0; j < 3; j++) { var u = (t * .35 + j / 3) % 1, sx = cx - 50 + j * 50; s += Gp("", Pth("M" + f(sx) + " " + f(y - 20 - u * 90) + " q14 -16 0 -32 t0 -32", null, 4, ' stroke="#b8b2a4"'), cl(o.steam) * (1 - u) * (u * 4 > 1 ? 1 : u * 4)); } }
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
  g = Gp("translate(" + f(x) + " " + f(y) + ") rotate(" + f(rot || 0) + ") scale(" + f(s) + ")", g, 1 - .35 * dead);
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
  if (o.steam > 0) for (var j = 0; j < 5; j++) { var u = (t * .45 + j / 5) % 1, sx = x + 30 + j * (w - 60) / 4; s += Gp("", Pth("M" + f(sx) + " " + f(by - h - 10 - u * 120) + " q12 -14 0 -28 t0 -28", null, 4, ' stroke="#b8b2a4"'), cl(o.steam) * (1 - u) * cl(u * 4)); }
  if (o.out > 0) for (var k = 0; k < 4; k++) { var u2 = (t * .5 + k / 4) % 1, ax = x + 40 + k * (w - 80) / 3; s += Gp("", Pth("M" + f(ax) + " " + f(by - h - 6 - u2 * 70) + " v-22 m-8 8 l8 -8 l8 8", null, 3, ' stroke="' + BLUE + '"'), cl(o.out) * (1 - u2)); }
  return s;
}
// the fridge, front, door open on the right (shelves, a pot on the middle shelf if o.item). cx, by base, s scale
function fridge(cx, by, s, o) {
  o = o || {}; var w = 220 * s, h = 400 * s, x = cx - w / 2, y = by - h, g = "", t = now();
  g += R(x, y, w, h, "#f5f2ea", 2.4, 10) + R(x + 10 * s, y + 10 * s, w - 20 * s, h * .3 - 10 * s, "#dfe8ee", 1.6, 4) + R(x + 10 * s, y + h * .3 + 6 * s, w - 20 * s, h * .7 - 16 * s, "#e6eef3", 1.6, 4);
  [.18, .52, .72].forEach(function (k) { g += Pth("M" + f(x + 10 * s) + " " + f(y + h * k + (k > .3 ? 20 * s : 0)) + " H" + f(x + w - 10 * s), null, 2); });
  g += R(x + 30 * s, y + h * .18 - 34 * s, 34 * s, 34 * s, "#f1d9a6", 1.6, 3) + R(x + 140 * s, y + h * .18 - 54 * s, 26 * s, 54 * s, "#fbf8f1", 1.6, 4) + R(x + 30 * s, y + h * .72 + 20 * s - 40 * s, 60 * s, 40 * s, "#cfe0c0", 1.6, 6);
  if (o.item) g += Gp("", R(x + 34 * s, y + h * .52 + 20 * s - 22 * s, 150 * s, 22 * s, STEEL, 2, 3) + R(x + 40 * s, y + h * .52 + 20 * s - 28 * s, 138 * s, 8 * s, RICE, 1.4, 3), cl(o.item));
  g += Pth("M" + f(x + w) + " " + f(y + 4) + " L" + f(x + w + 70 * s) + " " + f(y - 20 * s) + " V" + f(by + 20 * s) + " L" + f(x + w) + " " + f(by - 4), "#ece8de", 2.4);
  for (var i = 0; i < 4; i++) { var u = (t * .3 + i / 4) % 1; g += Gp("", Tx("❄", x + w * (.2 + .2 * i), y + h * .45 - u * 30 * s, 22 * s, "#8fb0c6", 700), (1 - u) * .8); }
  return g;
}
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
function nightWin(x, y, w, h, k) { var g = R(x, y, w, h, mix("#cfe0ee", "#2c3446", k), 3) + Pth("M" + f(x + w / 2) + " " + y + " V" + f(y + h) + " M" + x + " " + f(y + h / 2) + " H" + f(x + w), null, 3); if (k > .3) g += Gp("", '<circle cx="' + f(x + w * .72) + '" cy="' + f(y + h * .28) + '" r="16" fill="#f1e6c0"/><circle cx="' + f(x + w * .78) + '" cy="' + f(y + h * .24) + '" r="14" fill="' + mix("#cfe0ee", "#2c3446", k) + '"/>', cl((k - .3) / .4)); return g; }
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
  blanket: blanket, phone: phone, wok: wok, sunIcon: sunIcon, moonIcon: moonIcon, graph: graph, defs: defs, riceFill: riceFill };
})();
