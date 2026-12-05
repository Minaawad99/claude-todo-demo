/* «ليه ممنوع تغسلي المهبل من جوه؟» — the episode's drawings (DC.*), in the «اسكتش» hand: ink lines, flat muted fills,
   light hatching, leader labels. Real shapes from the anatomy references in ../refs/SOURCES.md:
   - pelvis(): the female reproductive organs seen from the front (coronal), laid out like the Wikimedia scheme
     (uterus pear, cervix, vagina with its ridges, tubes arching out to the fimbriae over the ovaries, the hip bones round them);
   - wall(): a close cut through the vaginal wall: layers of flat squamous cells full of glycogen, and on top of them the
     lactobacilli (long rods, alone and in short chains, as under the microscope);
   - douche(): a douche bulb (rubber bulb + long nozzle), as sold in pharmacies.
   Self-contained: own tiny helpers, so the review page loads it without the template. */
(function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var C = {
  MUSCLE: "#d98a78", MUSCLE_D: "#b9675a", LINING: "#eeb9ab", CAVITY: "#a9473f", WALL: "#e3a08f", WALL_D: "#c47e6e",
  BONE: "#e6d8b8", BONE_D: "#cdbb93", OVARY: "#ecd5b3", OVARY_D: "#d3b88f", FAT: "#f0dcc6",
  ROD: "#b9ad5a", ROD_D: "#8c8338", BAD: "#7a4f78", BAD_D: "#5a3558", ACID: "#7fa3b9", WATER: "#9fbfd2", WATER_D: "#4a6f8a",
  INFL: "#c8402e", CELL: "#f1c6b8", CELL_D: "#d99b8a", GLY: "#d6a73c", NUC: "#8f4f55", BLOOD: "#b8443a"
};
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function P(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
function L(d, col, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function Cc(x, y, r, fill, sw) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function E(x, y, rx, ry, rot, fill, sw) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(' + f(rot || 0) + ' ' + f(x) + ' ' + f(y) + ')" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + text + '</text>'; }
function N(text, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + text + '</text>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + Math.max(0, op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function hatchIn(d, op) { return '<path d="' + d + '" fill="url(#hatch)" stroke="none"' + (op ? ' opacity="' + op + '"' : "") + '/>'; }
function mirror(s) { return G("scale(-1 1)", s); }
function now() { return window.__t || 0; }

// ── microbes ──
// a lactobacillus: a long rod with rounded ends (2–4 µm × ~1 µm), olive-yellow; n in a short chain
function rod(x, y, a, len, n, op, sc) {
  len = len || 34; n = n || 1; sc = sc || 1; var s = "";
  for (var i = 0; i < n; i++) {
    var w = 10 * sc, l = len * sc, cx = (i - (n - 1) / 2) * (l + 2 * sc);
    s += '<rect x="' + f(cx - l / 2) + '" y="' + f(-w / 2) + '" width="' + f(l) + '" height="' + f(w) + '" rx="' + f(w / 2) + '" fill="' + C.ROD + '" stroke="' + INK + '" stroke-width="' + f(1.6 * Math.max(.7, sc)) + '"/>' +
      L("M" + f(cx - l / 2 + w * .5) + " " + f(-w * .12) + " H" + f(cx + l / 2 - w * .5), "#e2d68f", 2 * sc, ' opacity=".8"');
  }
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(a) + ")", s, op);
}
// a harmful microbe (the BV mix: Gardnerella-like short rods and cocci in clumps), plum, with fine pili
function germ(x, y, r, a, op, angry) {
  r = r || 9; var s = "";
  for (var i = 0; i < 8; i++) { var q = i / 8 * Math.PI * 2 + a * .02; s += L("M" + f(Math.cos(q) * r) + " " + f(Math.sin(q) * r * .8) + " L" + f(Math.cos(q) * r * 1.45) + " " + f(Math.sin(q) * r * 1.25), INK, 1.2); }
  s += E(0, 0, r, r * .8, 0, angry ? "#9b4a5f" : C.BAD, 1.6) + E(-r * .3, -r * .25, r * .32, r * .18, -20, "#a57ea3", 0);
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(a) + ")", s, op);
}
function germClump(x, y, n, sc, t, seed, op) {
  var s = ""; for (var i = 0; i < n; i++) { var a = hash(seed + i) * 6.28, d = (i ? 1 : 0) * (10 + hash(seed + i * 3) * 16) * sc; s += germ(x + Math.cos(a) * d + Math.sin(t * 2 + i) * 1.5, y + Math.sin(a) * d, (7 + hash(seed + i * 7) * 4) * sc, hash(seed + i) * 360 + t * 20, 1); }
  return G("", s, op);
}

// ── 1 · the organs from the front (coronal), centre of the uterus at (0,0). o: {hl, bones, rods, germs, infl, block, jet, flow, egg, t}
// hl: "vagina" | "uterus" | "tubes" | "cervix" — that part keeps its colour, the rest dims a little
var UT = "M-70 -38 C-74 -98 74 -98 70 -38 C67 8 38 46 26 74 L24 118 C24 124 -24 124 -24 118 L-26 74 C-38 46 -67 8 -70 -38 Z";
var CAV = "M-42 -52 C-20 -46 20 -46 42 -52 C30 -20 10 24 4 62 L-4 62 C-10 24 -30 -20 -42 -52 Z";
var VAG = "M-30 116 C-34 160 -36 230 -32 300 L-14 316 L14 316 L32 300 C36 230 34 160 30 116 Z";
var LUM = "M-12 124 C-16 170 -16 240 -13 302 L13 302 C16 240 16 170 12 124 Z";
// the right tube (viewer's right): from the uterine horn out and over the ovary to the fimbriae; mirrored for the left
var TUBE = [[64, -60], [100, -78], [140, -86], [182, -84], [214, -70], [232, -46], [236, -18]];
function tubePath(sc) { var p = TUBE, d = "M" + p[0][0] + " " + p[0][1]; for (var i = 1; i < p.length - 1; i++) { var m = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; d += " Q" + p[i][0] + " " + p[i][1] + " " + f(m[0]) + " " + f(m[1]); } return d + " L" + p[p.length - 1][0] + " " + p[p.length - 1][1]; }
var TUBE_D = tubePath();
function tubeAt(k) {   // a point along the right tube, k 0..1
  var p = TUBE, n = p.length - 1, i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i; return [lerp(p[i][0], p[i + 1][0], u), lerp(p[i][1], p[i + 1][1], u)];
}
function oneSide(o, k) {
  var t = o.t || 0, infl = clamp(o.infl || 0), s = "";
  // the ovary under the tube's end, held by its ligament
  s += L("M70 -30 Q120 -10 170 -2", C.MUSCLE_D, 5) + E(176, 4, 34, 22, 14, C.OVARY, 2) + E(168, 0, 6, 5, 0, "#f6e6cc", 1.2) + E(188, 10, 5, 4, 0, "#f6e6cc", 1.2) + E(178, -6, 4, 3, 0, "#f6e6cc", 1.1);
  // the tube: an ink tube, thickening into the ampulla, and the fimbriae fanning at its open end
  var w = 13 + 6 * infl, col = infl > 0 ? mixc(C.MUSCLE, C.INFL, infl) : C.MUSCLE;
  s += L(TUBE_D, INK, w + 4) + L(TUBE_D, col, w) + L(TUBE_D, mixc("#f3c2b4", C.INFL, infl * .6), 3.4, ' opacity=".9"');
  for (var j = 0; j < 7; j++) { var a = (-.3 + j * .2), x0 = 236, y0 = -18, x1 = x0 + Math.sin(a) * 26 + 6 * Math.sin(t * 1.6 + j), y1 = y0 + Math.cos(a) * 24; s += L("M" + x0 + " " + y0 + " Q" + f(x0 + Math.sin(a) * 14) + " " + f(y0 + 16) + " " + f(x1) + " " + f(y1), INK, 7.5) + L("M" + x0 + " " + y0 + " Q" + f(x0 + Math.sin(a) * 14) + " " + f(y0 + 16) + " " + f(x1) + " " + f(y1), col, 4.5); }
  if (infl > .05) {   // swelling glow + heat ticks
    for (var q = 0; q < 5; q++) { var p = tubeAt(.15 + q * .18); s += Cc(p[0], p[1], 10 + 8 * infl + 2 * Math.sin(t * 4 + q), "none", 0) + '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(14 + 10 * infl + 3 * Math.sin(t * 3 + q)) + '" fill="' + C.INFL + '" opacity="' + f(.18 * infl) + '"/>'; }
  }
  if (o.block) {   // scar tissue closing the tube: a hatched knot in the ampulla
    var b = tubeAt(.55), kb = clamp(o.block);
    s += G("translate(" + f(b[0]) + " " + f(b[1]) + ") scale(" + f(kb) + ")", E(0, 0, 15, 12, 20, "#e8d2c4", 2) + L("M-10 -6 L10 6 M-10 2 L6 10 M-6 -10 L10 -2", INK, 1.4));
  }
  return s;
}
function mixc(a, b, k) {
  var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), r = Math.round(lerp(pa >> 16, pb >> 16, k)), g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, k)), bl = Math.round(lerp(pa & 255, pb & 255, k));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
}
function bones() {   // the bony pelvis seen from the front, like the anatomy scheme: the sacrum behind, the iliac wings flaring up and out,
  // the hip sockets with the femur heads, the pubic bones meeting in front under the vagina's lower third, the obturator holes
  var sac = P("M-62 -150 C-30 -164 30 -164 62 -150 L44 40 C30 70 -30 70 -44 40 Z", C.BONE_D, 2) + [-110, -70, -30, 10].map(function (y) { return Cc(-30, y, 7, "#c4b089", 1.2) + Cc(30, y, 7, "#c4b089", 1.2); }).join("");
  var fem = P("M-252 128 C-276 160 -300 220 -312 300 L-330 520 L-280 520 L-268 320 C-262 250 -250 200 -228 168 Z", C.BONE, 2.2) + Cc(-262, 136, 36, C.BONE, 2.2) + hatchIn("M-300 300 L-330 520 L-312 520 L-290 320 Z", .8);
  var ilium = "M-62 -150 C-110 -200 -230 -210 -292 -160 C-326 -128 -326 -64 -296 -16 C-276 16 -258 54 -248 96 C-238 150 -200 206 -140 236 C-100 254 -50 262 -16 262 L-16 306 C-56 310 -104 296 -140 270 C-164 256 -186 262 -198 286 C-214 310 -254 300 -262 266 C-270 226 -258 180 -232 156 C-210 120 -160 70 -118 34 C-88 6 -66 -40 -62 -150 Z";
  var bone = P(ilium, C.BONE, 2.4) + hatchIn("M-292 -160 C-326 -128 -326 -64 -296 -16 C-276 16 -258 54 -248 96 L-232 100 C-250 40 -290 -40 -270 -120 Z", .9) +
    E(-166, 226, 38, 24, -22, "#e9dfc8", 1.8) + P("M-118 34 C-160 70 -210 120 -232 156", "none", 1.4, ' opacity=".6"') + P("M-286 -150 C-240 -186 -150 -190 -90 -160", "none", 1.4, ' opacity=".5"');
  var side = fem + bone;
  return sac + side + mirror(side);
}
function body() {   // the soft outline of the hips and thighs round the bones (the scheme's skin line), faint
  var d = "M-300 -260 C-330 -180 -360 -60 -360 60 C-360 160 -346 260 -330 340 C-320 400 -312 470 -306 540 M300 -260 C330 -180 360 -60 360 60 C360 160 346 260 330 340 C320 400 312 470 306 540";
  return L(d, "#c98f78", 3, ' opacity=".7"') + L("M-40 470 C-20 440 20 440 40 470", "#c98f78", 3, ' opacity=".5"');
}
function pelvis(o) {
  o = o || {}; var t = o.t || 0, hl = o.hl, s = "", dimc = function (part) { return hl && hl !== part ? ' opacity=".55"' : ""; };
  if (o.bones !== false) s += body() + G("", bones(), hl ? .75 : 1);
  // the tubes and ovaries (behind the uterus)
  var sides = oneSide(o);
  s += G("", sides + mirror(sides), hl && hl !== "tubes" ? .55 : 1);
  // the vagina: a muscular tube with transverse ridges (rugae), the narrow canal inside
  var vg = P(VAG, C.WALL, 2.4) + P(LUM, C.LINING, 1.6);
  for (var y = 136; y < 296; y += 13) vg += L("M-11 " + y + " Q0 " + (y + 4) + " 11 " + y, C.WALL_D, 1.6) + L("M-29 " + (y + 3) + " Q-22 " + (y + 7) + " -15 " + (y + 4), C.WALL_D, 1.3) + L("M29 " + (y + 3) + " Q22 " + (y + 7) + " 15 " + (y + 4), C.WALL_D, 1.3);
  vg += hatchIn("M18 116 C30 150 34 230 32 300 L22 308 C24 240 22 170 14 120 Z", .7);
  s += '<g' + dimc("vagina") + '>' + vg + '</g>';
  // the uterus: thick muscle, the triangular cavity with its lining, the cervix poking into the top of the vagina
  var ut = P(UT, C.MUSCLE, 2.6) + hatchIn("M30 -80 C60 -76 72 -52 70 -38 C67 8 38 46 26 74 L24 118 L14 118 C20 60 50 10 54 -40 C56 -60 46 -74 30 -80 Z", .8) +
    P(CAV, C.LINING, 1.8) + L("M0 62 L0 120", C.CAVITY, 3) + L("M-26 104 Q0 112 26 104", INK, 1.6);
  s += '<g' + (hl && hl !== "uterus" && hl !== "cervix" ? ' opacity=".55"' : "") + '>' + ut + '</g>';
  if (hl === "cervix") s += P("M-26 74 L-24 118 C-24 124 24 124 24 118 L26 74", "none", 3.4, ' stroke="' + ORANGE + '"');
  // good bacteria lining the canal (tiny rods), harmful ones climbing, water jet, discharge flowing out
  if (o.rods) { for (var i = 0; i < 22 * o.rods; i++) { var yy = 130 + hash(i) * 168, xx = (hash(i * 3) - .5) * 16; s += rod(xx, yy, hash(i * 5) * 180 + 10 * Math.sin(t + i), 9, 1, 1, .45); } }
  if (o.flow) { for (var j = 0; j < 7; j++) { var u = (t * .35 + j / 7) % 1; s += E(lerp(-4, 4, hash(j)), lerp(60, 330, u), 3.5, 5.5, 0, "#f6efe2", 1.2) + ""; } s += G("", L("M48 220 L48 320", INK, 2.4) + L("M40 308 L48 322 L56 308", INK, 2.4), o.flow); }
  if (o.jet) { var kj = clamp(o.jet); for (var w = 0; w < 14; w++) { var uu = ((t * 1.3 + w / 14) % 1), yj = lerp(330, lerp(300, 40, kj), uu); s += E((hash(w) - .5) * 14 * (1 - uu * .5), yj, 4, 6, 0, C.WATER, 1.2); } }
  if (o.germs) {   // germs climbing: up the canal, through the cervix, into the cavity and out along both tubes
    var n = Math.round(12 * o.germs);
    for (var g = 0; g < n; g++) {
      var ph = (t * .12 + g / n) % 1, side = g % 2 ? 1 : -1, x, y2;
      if (ph < .45) { x = (hash(g) - .5) * 14; y2 = lerp(300, 70, ph / .45); }
      else if (ph < .65) { var v = (ph - .45) / .2; x = side * lerp(0, 52, v); y2 = lerp(70, -52, v); }
      else { var pt = tubeAt((ph - .65) / .35); x = side * pt[0]; y2 = pt[1]; }
      s += germ(x, y2, 6, t * 40 + g * 30, ph > .95 ? (1 - ph) * 20 : 1);
    }
  }
  if (o.egg) {   // an egg on its way down the tube from the ovary; o.egg = progress 0..1 (stops at the block)
    var ep = tubeAt(1 - Math.min(clamp(o.egg), o.block ? .42 : 1)); s += Cc(ep[0], ep[1], 9, "#f7ecd0", 1.8) + Cc(ep[0], ep[1], 3.5, "#d6a73c", 0);
  }
  return s;
}

// ── 2 · a close cut through the vaginal wall: lumen on top, the cell layers below. Panel coordinates (640 × 786).
// o: {t, rods 0..1, acid 0..1, eat 0..1, bad 0..1, kill 0..1, wash 0..1, empty 0..1, top}
function wall(o) {
  o = o || {}; var t = o.t || 0, s = "", top = o.top || 470, acid = clamp(o.acid || 0), wash = clamp(o.wash || 0);
  // the lumen: faint blue when it is acid, back to paper as the acid goes
  var lum = mixc(PAPER, "#d5dfe0", acid * (1 - wash * .9));
  function surf(x) { return 26 * Math.sin(x / 105 + .6) + 12 * Math.sin(x / 47 + 2.1); }   // the folded surface, as in the histology photo
  s += '<rect x="-200" y="-400" width="1040" height="' + f(top + 460) + '" fill="' + lum + '"/>';
  // epithelium (after the histology photo): a thick band of stacked cells whose surface folds up and down; flat glycogen-full
  // cells at the surface, rounder darker ones at the base; under it the soft tissue with a blood vessel
  var base = top + 156, X0 = -200, X1 = 840, topD = "", baseD = "", band, id = "ep" + Math.round(top) + (o.id || "");
  for (var bx0 = X0; bx0 <= X1; bx0 += 10) topD += (bx0 === X0 ? "M" : " L") + bx0 + " " + f(top + surf(bx0));
  for (var bx1 = X1; bx1 >= X0; bx1 -= 10) baseD += " L" + bx1 + " " + f(base + surf(bx1) * .45 + 8);
  band = topD + baseD + " Z";
  var tissue = "M" + X0 + " 1000 L" + X0 + " " + f(base + surf(X0) * .45 + 8);
  for (var bx2 = X0; bx2 <= X1; bx2 += 10) tissue += " L" + bx2 + " " + f(base + surf(bx2) * .45 + 8);
  tissue += " L" + X1 + " 1000 Z";
  s += P(tissue, "#e6b3a2", 2) + '<path d="' + tissue + '" fill="url(#hatch)" opacity=".5"/>' +
    L("M-20 " + f(base + 90) + " C120 " + f(base + 60) + " 260 " + f(base + 130) + " 420 " + f(base + 90) + " S640 " + f(base + 80) + " 700 " + f(base + 100), INK, 14) + L("M-20 " + f(base + 90) + " C120 " + f(base + 60) + " 260 " + f(base + 130) + " 420 " + f(base + 90) + " S640 " + f(base + 80) + " 700 " + f(base + 100), C.BLOOD, 10);
  var cells = "";
  var rows = [[0, 20, 112, "#f5d6cb", C.NUC, 1], [.17, 24, 96, C.CELL, C.NUC, 1], [.36, 28, 80, "#ecbcb4", C.NUC, 1], [.58, 30, 64, "#e2a7b2", "#7a3f62", 0], [.8, 30, 50, "#d48fa6", "#6a3358", 0]];
  rows.forEach(function (r, ri) {
    for (var x = -r[2] - (ri % 2) * r[2] / 2; x < 700; x += r[2]) {
      var cx = x + r[2] / 2, yT = top + surf(cx), yB = base + surf(cx) * .45 + 8, cy = lerp(yT, yB, r[0]) + r[1] / 2 + 1, hw = r[2] / 2 - 3, hh = r[1] / 2;
      cells += E(cx, cy, hw, hh, 0, r[3], 1.3) + E(cx, cy, ri === 0 ? 7 : 8, ri === 0 ? 3 : 5.5, 0, r[4], 1);
      if (r[5]) for (var g = 0; g < 4; g++) { var gx = cx - hw + 10 + hash(ri * 50 + x + g) * (2 * hw - 20); if (Math.abs(gx - cx) > 11) cells += '<circle cx="' + f(gx) + '" cy="' + f(cy + (hash(x * 3 + g) - .5) * hh) + '" r="2.5" fill="' + C.GLY + '"/>'; }
    }
  });
  s += '<clipPath id="' + id + '"><path d="' + band + '"/></clipPath>' + P(band, "#efc4b6", 2.2) + '<g clip-path="url(#' + id + ')">' + cells + '</g>' + L(topD, INK, 2.4);
  // lactobacilli on and over the surface, drifting a little; washed away to the right with o.wash
  var nr = Math.round(26 * clamp(o.rods == null ? 1 : o.rods));
  for (var i = 0; i < nr; i++) {
    var bx = 20 + hash(i * 2.3) * 600, by = top - 36 + Math.min(0, surf(bx)) - hash(i * 4.1) * 290, a = hash(i * 9.7) * 180 - 90 + 6 * Math.sin(t * .8 + i);
    var gone = clamp((wash * 1.6) - hash(i * 1.7) * .6), wx = bx + gone * (700 - bx + 200) + 3 * Math.sin(t * 1.1 + i), wy = by - gone * 60 + 3 * Math.cos(t * .9 + i);
    if (o.empty) gone = Math.max(gone, clamp(o.empty));
    if (gone < .98) s += rod(wx, wy, a + gone * 160, 36, i % 3 === 0 ? 2 : 1, 1 - gone);
  }
  // eating: glycogen granules float up from the surface cells to the rods; lactic acid (blue drops) comes out
  if (o.eat) {
    for (var e = 0; e < 8; e++) { var u = (t * .45 + e / 8) % 1, ex = 50 + e * 75, ey = lerp(top + 8, top - 120, u); s += '<circle cx="' + f(ex + 8 * Math.sin(u * 6)) + '" cy="' + f(ey) + '" r="3.4" fill="' + C.GLY + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(clamp(o.eat) * (1 - u * .3)) + '"/>'; }
  }
  if (acid > 0) {
    for (var q = 0; q < 26; q++) { var uq = (t * .18 + hash(q * 3.3)) % 1, ax = (hash(q * 5.1) * 640 + t * 6 * (q % 2 ? 1 : -1)) % 640, ay = top - 30 - uq * 380; s += '<path d="M' + f(ax) + ' ' + f(ay - 6) + ' Q' + f(ax + 5) + ' ' + f(ay + 1) + ' ' + f(ax) + ' ' + f(ay + 4) + ' Q' + f(ax - 5) + ' ' + f(ay + 1) + ' ' + f(ax) + ' ' + f(ay - 6) + ' Z" fill="' + C.ACID + '" stroke="' + INK + '" stroke-width=".9" opacity="' + f(acid * (1 - wash) * Math.sin(uq * Math.PI)) + '"/>'; }
  }
  // harmful microbes arriving from the top: bounced back by the acid (kill) or taking over (after the wash)
  if (o.bad) {
    var nb = Math.round(9 * clamp(o.bad));
    for (var b = 0; b < nb; b++) {
      var gx = 60 + (b * 67) % 560, kill = clamp(o.kill || 0), land = top - 40 - hash(b * 3) * 220;
      var gy = lerp(-120, land, clamp((o.bad * 1.4) - b * .04)) + (kill ? -kill * 90 * hash(b) : 0) + 3 * Math.sin(t * 2 + b);
      s += germClump(gx, gy, wash > .5 || o.grow ? 2 + Math.round((o.grow || 0) * 3) : 1, kill ? 1 - .35 * kill : 1, t, b * 11, kill ? 1 - kill * .85 : 1);
      if (kill > .2) s += G("translate(" + f(gx) + " " + f(gy) + ")", L("M-12 -12 L12 12 M12 -12 L-12 12", ORANGE, 3.5), Math.min(1, (kill - .2) * 3) * (1 - kill * .4));
    }
  }
  if (wash > 0 && !o.calm) {   // water rushing left to right: blue bands and bubbles of soap
    for (var wv = 0; wv < 6; wv++) { var yw = top - 40 - wv * 60, d = ""; for (var xw = -40; xw <= 680 * Math.min(1, wash * 1.5); xw += 10) d += (xw > -40 ? " L" : "M") + f(xw) + " " + f(yw + 8 * Math.sin(xw / 40 - t * 7 + wv)); s += L(d, C.WATER_D, 3, ' opacity="' + f(.75 * wash) + '"'); }
    for (var bb = 0; bb < 16; bb++) { var ub = (t * .5 + hash(bb)) % 1, bx2 = ub * 720 - 40, by2 = top - 30 - hash(bb * 3) * 330; s += Cc(bx2, by2, 5 + hash(bb * 5) * 9, "#f4f7f6", 1.4) + '<circle cx="' + f(bx2 - 2) + '" cy="' + f(by2 - 3) + '" r="2" fill="#fff"/>'; }
  }
  return s;
}

// ── 3 · a douche bulb: pear-shaped rubber bulb, a collar, a long nozzle with holes. (x,y) = bulb centre; a = angle of the nozzle (deg, 0 = up)
function douche(x, y, sc, a, o) {   // after the photo (Wikimedia «Vaginal bulb syringe»): an egg-shaped blue rubber bulb with a flat base and grip rings,
  // a collar at the neck, and a long white nozzle curving away, with holes near its rounded tip. (x,y) = bulb centre; a = angle (deg, 0 = nozzle up)
  o = o || {}; var t = o.t || 0, sq = o.squeeze ? .08 * Math.max(0, Math.sin(t * 5)) : 0, s = "";
  var bulb = "M-40 70 C-58 40 -62 -6 -46 -40 C-36 -62 -20 -74 -14 -76 L14 -76 C20 -74 36 -62 46 -40 C62 -6 58 40 40 70 Z";
  var body = P(bulb, "#4f93c4", 2.6) + P("M-40 70 L40 70 C34 78 -34 78 -40 70 Z", "#3b77a3", 2) + hatchIn("M16 -74 C36 -60 48 -40 54 -10 C58 20 52 50 40 70 L22 70 C34 40 38 0 30 -30 C26 -48 22 -62 16 -74 Z", 1);
  for (var r = 0; r < 5; r++) { var yy = -14 + r * 9; body += L("M" + f(-50 + r * .6) + " " + yy + " Q0 " + (yy + 10) + " " + f(50 - r * .6) + " " + yy, "#2f6488", 1.8); }
  body += E(-28, -34, 7, 16, 18, "#8cbde0", 0);
  s += G("scale(" + f(1 + sq) + " " + f(1 - sq * .7) + ")", body);
  s += P("M-17 -76 L-17 -98 L17 -98 L17 -76 Z", "#4f93c4", 2.4) + L("M-17 -88 H17", "#2f6488", 1.6);
  var nz = "M-8 -98 C-8 -150 -2 -200 18 -244 C24 -256 36 -254 32 -242 C14 -200 8 -150 8 -98 Z";
  s += P(nz, "#f6f2ea", 2.2) + L("M2 -104 C2 -150 8 -196 24 -236", "#d8d2c4", 2);
  s += '<circle cx="22" cy="-236" r="1.8" fill="' + INK + '"/><circle cx="26" cy="-227" r="1.8" fill="' + INK + '"/>';
  if (o.spray) { for (var i = 0; i < 12; i++) { var u = (t * 1.4 + i / 12) % 1, ang = .45 + (hash(i) - .5) * .8; s += E(28 + Math.sin(ang) * u * 80, -248 - Math.cos(ang) * u * 90, 3, 4.5, ang * 57, C.WATER, 1); } }
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(a || 0) + ") scale(" + f(sc || 1) + ")", s);
}

// ── 4 · small analogy drawings (drawn round 0,0, for iconBox) ──
function eye(t, tear) {   // an eye with a tear running down; the lid blinks now and then
  var bl = Math.sin(t * 2.1) > .97 ? .1 : 1, s = "";
  s += P("M-52 0 Q0 " + f(-40 * bl) + " 52 0 Q0 " + f(36 * bl) + " -52 0 Z", "#fbf8f1", 2.4);
  if (bl > .5) s += Cc(0, 0, 18, "#5b7a6a", 1.6) + Cc(0, 0, 8, INK, 0) + '<circle cx="5" cy="-6" r="4" fill="#fff"/>';
  s += L("M-52 0 Q0 " + f(-40 * bl) + " 52 0", INK, 3.4);
  for (var i = 0; i < 6; i++) s += L("M" + (-30 + i * 12) + " " + f(-28 * bl - 2) + " l" + (-4 + i * 1.6) + " -10", INK, 2);
  s += L("M-52 -48 Q0 -76 52 -48", INK, 6) + L("M-52 -48 Q0 -76 52 -48", "#4a3426", 3);
  if (tear) { var u = (t * .6) % 1; s += P("M" + f(-40) + " " + f(10 + u * 50) + " q6 10 0 16 q-6 -6 0 -16 Z", C.WATER, 1.4, ' opacity="' + f(1 - u * .6) + '"'); }
  return s;
}
function yogurt() {   // a yogurt cup with a spoon and a little cream
  return P("M-46 -20 L-36 52 C-34 60 34 60 36 52 L46 -20 Z", "#fbf8f1", 2.4) + P("M-50 -30 L50 -30 L46 -18 L-46 -18 Z", "#f1ebdd", 2) +
    P("M-40 -30 C-30 -48 30 -48 40 -30 Z", "#fdfbf6", 2) + '<rect x="-34" y="0" width="68" height="22" fill="' + BLUE + '"/>' + L("M-30 11 H30", "#fbf8f1", 2.4) +
    P("M18 -36 L44 -78 C48 -84 56 -80 52 -74 L26 -32 Z", "#d9d6cf", 2);
}
function nose(t, ok) {   // a nose in profile with soft scent lines rising to it
  var s = P("M-10 -60 C-6 -30 -14 -4 -34 14 C-40 22 -30 30 -18 26 C-12 30 -2 30 4 24", "#e0a98a", 2.6);
  for (var i = 0; i < 3; i++) { var d = "", ph = t * 2 + i; for (var y = 60; y > 20; y -= 4) d += (y === 60 ? "M" : " L") + f(-60 + i * 18 + 5 * Math.sin(y / 8 + ph)) + " " + y; s += L(d, ok ? OLIVE : ORANGE, 2.6, ' opacity=".8"'); }
  return s;
}
function tap(t) {   // a tap with warm water running
  var s = P("M-60 -60 L20 -60 C40 -60 46 -46 46 -30 L46 -12 L26 -12 L26 -30 C26 -38 22 -42 14 -42 L-60 -42 Z", "#c9cbc6", 2.2) + P("M-20 -80 L0 -80 L0 -60 L-20 -60 Z", "#b2b4ad", 2) + P("M-34 -92 L14 -92 L14 -80 L-34 -80 Z", "#c9cbc6", 2);
  for (var i = 0; i < 6; i++) { var u = (t * 1.2 + i / 6) % 1; s += E(36 + (hash(i) - .5) * 6, -6 + u * 70, 4, 6, 0, C.WATER, 1.2); }
  for (var j = 0; j < 2; j++) s += L("M" + (-8 + j * 14) + " 50 q5 -8 0 -16 t0 -16", ORANGE, 2.4, ' opacity=".7"');
  return s;
}
function pants(t) {   // cotton underwear on a hanger peg, with a cotton boll
  var s = L("M-60 -54 H60", INK, 2.4) + P("M-44 -50 L44 -50 L40 -14 C26 -10 12 4 8 30 L-8 30 C-12 4 -26 -10 -40 -14 Z", "#f6f2ea", 2.4) + L("M-44 -42 H44", "#d8cfbe", 2) + P("M-8 -60 L-2 -48 L2 -48 L8 -60", "none", 1.8);
  s += G("translate(40 40)", Cc(0, 0, 10, "#fbf8f1", 1.6) + Cc(-9, 4, 8, "#fbf8f1", 1.6) + Cc(9, 4, 8, "#fbf8f1", 1.6) + P("M-12 10 L0 22 L12 10", "#8a6a4e", 1.6));
  return s;
}
function roll() {   // a toilet-paper roll, the sheet hanging down
  return E(-20, -10, 30, 36, 0, "#fbf8f1", 2.2) + P("M-20 -46 L40 -46 C58 -46 58 26 40 26 L-20 26", "#fbf8f1", 2.2) + E(40, -10, 18, 36, 0, "#f1ebdd", 2) + E(40, -10, 7, 12, 0, "#c9b79a", 1.6) + P("M-50 -10 L-50 56 L-6 56 L-6 -6", "#fbf8f1", 2);
}
function coffee(t) {   // a cup of coffee with steam
  var s = P("M-44 -24 L-38 40 C-36 50 36 50 38 40 L44 -24 Z", "#fbf8f1", 2.4) + E(0, -24, 44, 10, 0, "#5a3a26", 2.2) + P("M42 -10 C70 -12 70 26 38 24", "none", 4) + E(0, 50, 64, 9, 0, "#f1ebdd", 2);
  for (var i = 0; i < 3; i++) { var d = "", ph = t * 2 + i * 2; for (var y = -40; y > -84; y -= 4) d += (y === -40 ? "M" : " L") + f(-16 + i * 16 + 5 * Math.sin(y / 8 + ph)) + " " + y; s += L(d, "#8f8576", 2.4, ' opacity=".7"'); }
  return s;
}
function test(neg) {   // a pregnancy test stick: control line only = negative
  var s = P("M-80 -16 L60 -16 C74 -16 80 -8 80 0 C80 8 74 16 60 16 L-80 16 Z", "#fbf8f1", 2.2) + P("M-80 -16 L-40 -16 L-40 16 L-80 16 Z", "#9fb7c3", 2) + '<rect x="0" y="-8" width="40" height="16" rx="3" fill="#f1ebdd" stroke="' + INK + '" stroke-width="1.6"/>';
  s += L("M26 -6 V6", "#b8545c", 3.4); if (!neg) s += L("M12 -6 V6", "#b8545c", 3.4); else s += L("M12 -6 V6", "#d8c6c0", 2, ' stroke-dasharray="2 2"');
  return s;
}
function calendar(txt) {
  return P("M-40 -34 L40 -34 L40 36 L-40 36 Z", "#fbf8f1", 2.4) + P("M-40 -34 L40 -34 L40 -16 L-40 -16 Z", ORANGE, 2.4) + L("M-24 -42 V-28 M24 -42 V-28", INK, 4) + T(txt, 0, 20, txt.length > 5 ? 14 : 18, INK, 800);
}
// a house with its two guards at the door (the shared person kit, dressed as guards). o: {t, out 0..1 guards walk off, door 0..1 open, germs 0..1}
var GUARD = { base: "office", tie: false, hat: "cap", colors: { shirt: "#3d4b63", shirtD: "#2c384d", pants: "#2a2d36", pantsD: "#1d2028", hat: "#2c384d", hatD: "#1d2535" } };
function house(o) {
  o = o || {}; var t = o.t || 0, s = "", out = clamp(o.out || 0), door = clamp(o.door || 0);
  // the ground, the house walls, the roof, a window, the door (opening inwards = a dark gap)
  s += L("M-40 640 H700", INK, 2.4) + '<rect x="-40" y="640" width="740" height="160" fill="#d8ccae"/>' + '<rect x="-40" y="640" width="740" height="160" fill="url(#hatch)" opacity=".5"/>';
  var hs = "";
  hs += P("M150 380 L490 380 L490 640 L150 640 Z", "#e9dcc0", 2.6) + hatchIn("M420 380 L490 380 L490 640 L420 640 Z", .8);
  hs += P("M120 390 L320 230 L520 390 Z", "#a9583f", 2.6) + L("M150 370 L320 246 L490 370", "#8a4430", 2, ' opacity=".7"');
  hs += P("M190 430 L260 430 L260 500 L190 500 Z", "#9fb7c3", 2.2) + L("M225 430 V500 M190 465 H260", INK, 2);
  hs += P("M330 480 L420 480 L420 640 L330 640 Z", "#3a2c22", 2.4);
  hs += P("M330 480 L" + f(lerp(420, 352, door)) + " " + f(lerp(480, 470, door)) + " L" + f(lerp(420, 352, door)) + " " + f(lerp(640, 650, door)) + " L330 640 Z", "#8b5a3a", 2.4) + Cc(lerp(406, 346, door), 562, 4, "#e2c06a", 1.4);
  s += G("translate(-90 0)", hs);
  // the two guards, standing either side of the door, then walking off to the right
  [[130, -1], [452, 1]].forEach(function (g, i) {
    var gx = g[0] + out * (380 + i * 60), lift = out > 0 ? Math.abs(Math.sin(t * 6 + i)) * 4 : 0, sc = .78;
    s += PERSON.front({ x: gx, y: 640 - 208 * sc - lift, s: sc, outfit: GUARD, breath: .5 + .5 * Math.sin(t * 1.4 + i), head: { turn: out > 0 ? .6 : g[1] * .15 },
      face: { mouth: out > 0 ? "neutral" : "neutral", brows: "neutral", eyes: Math.sin(t * 2.2 + i * 2) > .97 ? .1 : 1, look: out > 0 ? [.8, 0] : [g[1] * .3, 0] },
      arms: out > 0 ? [{ rel: [-22, 124], hand: "relaxed" }, { rel: [22, 124], hand: "relaxed" }] : [{ rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] }).svg;
  });
  if (o.germs) { var n = Math.round(8 * o.germs); for (var k = 0; k < n; k++) { var u = clamp(o.germs * 1.3 - k * .06), gx2 = lerp(-60 - k * 40, 270 + (k % 3) * 18, u), gy2 = 600 - (k % 4) * 28 + 4 * Math.sin(t * 3 + k); s += germ(gx2, gy2, 13, t * 30 + k * 40, u > .97 ? .7 : 1, true); } }
  return s;
}
// the pH ruler: 14 flat blocks from red (acid) through green (neutral, 7) to blue (base); o.marks = [{v, txt, col}]
var PHC = ["#b8443a", "#c4573a", "#cd6d3c", "#d78a41", "#e0a948", "#d9bd52", "#b7bf5a", "#8fae5e", "#6f9f6c", "#5f9286", "#557f95", "#4f6c97", "#535c92", "#56508a"];
function phScale(x, y, w, k, o) {
  o = o || {}; var s = "", bw = w / 14;
  for (var i = 0; i < 14; i++) if (k * 14 > i) s += '<rect x="' + f(x + i * bw) + '" y="' + f(y) + '" width="' + f(bw) + '" height="34" fill="' + PHC[i] + '" stroke="' + INK + '" stroke-width="1.4"/>' + N(String(i), x + i * bw + bw / 2, y + 60, 15, INK);
  (o.marks || []).forEach(function (m) { if (!m.k) return; var mx = x + m.v / 14 * w; s += G("", L("M" + f(mx) + " " + f(y - 6) + " L" + f(mx) + " " + f(y - 40), INK, 2.2) + '<path d="M' + f(mx - 7) + ' ' + f(y - 14) + ' L' + f(mx) + ' ' + f(y - 2) + ' L' + f(mx + 7) + ' ' + f(y - 14) + ' Z" fill="' + INK + '"/>' + T(m.txt, mx, y - 50, 18, m.col || INK, 800), m.k); });
  if (o.band) s += G("", '<rect x="' + f(x + 3.8 / 14 * w) + '" y="' + f(y - 4) + '" width="' + f(.7 / 14 * w) + '" height="42" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', o.band);
  return s;
}
// two bars for the risk: without douching (100) and with (173, the meta-analysis odds ratio 1.73)
function bars(x, y, k, k2) {
  var s = L("M" + x + " " + y + " H" + (x + 400), INK, 2.4), h1 = 160 * clamp(k), h2 = 277 * clamp(k2);
  s += '<rect x="' + (x + 50) + '" y="' + f(y - h1) + '" width="110" height="' + f(h1) + '" fill="#c6c6c0" stroke="' + INK + '" stroke-width="2"/>' + T("من غير دش", x + 105, y + 34, 18, INK, 800);
  s += '<rect x="' + (x + 230) + '" y="' + f(y - h2) + '" width="110" height="' + f(h2) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="' + (x + 230) + '" y="' + f(y - h2) + '" width="110" height="' + f(h2) + '" fill="url(#hatch)" opacity=".5"/>' + T("بدش مهبلي", x + 285, y + 34, 18, INK, 800);
  if (k2 > .98) s += L("M" + (x + 230) + " " + f(y - 160) + " H" + (x + 340), INK, 2, ' stroke-dasharray="6 5"');
  return s;
}

window.DC = { C: C, pelvis: pelvis, wall: wall, douche: douche, rod: rod, germ: germ, germClump: germClump, eye: eye, yogurt: yogurt, nose: nose, tap: tap, pants: pants, roll: roll,
  coffee: coffee, test: test, calendar: calendar, house: house, phScale: phScale, bars: bars, tubeAt: tubeAt, mixc: mixc, GUARD: GUARD };
})();
