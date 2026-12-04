/* «البشرة اللي بتعجّز أبطأ» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Panel units 640 × 786. The skin block is cut open the way «طب إزاي؟» v20 cuts the skin (and our «الليزر» episode): the top
   surface going back, the cut face with epidermis, dermis, a vessel line and fat as circles. Real anatomy after the
   textbook sections in ../refs/SOURCES.md: melanocytes on the basal layer with dendrites, melanin caps over the nuclei in
   dark skin, collagen bundles in the dermis (drawn as springs, the episode's analogy), elastin, the fat lobules. */
var MA = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#8f8576", YEL = "#e9b949";
var DER = "#efc4b4", DERD = "#e2ad9c", FAT = "#ece2bd", FATL = "#d8cb9c", LINE = "#b8463a", COL = "#f6e7da", COLD = "#c99a86";
// two skins: the cut face and the top surface of the epidermis; melanin granules
var SK = { fair: { epi: "#ecb9a6", epiD: "#d79a85", top: "#f0c6b5", mel: "#a8755a", n: 10 },
           dark: { epi: "#a8674e", epiD: "#8a5240", top: "#9c5f48", mel: "#4a2a1a", n: 90 } };
var FACE = { dark: { skin: "#b47652", skinD: "#8c5636", skinL: "#c98e6a", hair: "#2a1a12", hairL: "#5a3a28", lip: "#9a4a46" },
             fair: { skin: "#f3d2bf", skinD: "#d9a993", skinL: "#fbe4d6", hair: "#c49a5e", hairL: "#e2c08a", lip: "#c0646a" } };
function f(n) { return (+n).toFixed(1); }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ez(x) { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; var o = "#"; for (var i = 0; i < 3; i++) { var v = Math.round(p(a, i) + (p(b, i) - p(a, i)) * cl(k)); o += (v < 16 ? "0" : "") + v.toString(16); } return o; }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function Tx(t, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + t + '</text>'; }
function Nx(t, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + t + '</text>'; }
function Gp(tr, inner, op) { if (op != null && op <= 0) return ""; return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }

// ── a collagen bundle as a spring (the episode's analogy: «زي سوست المرتبة»): from (x1,y) to (x2,y). o.cut 0..1: the
// spring snaps in the middle and the two halves recoil, turning orange; o.k 0..1 draws it in
function spring(x1, x2, y, o) {
  o = o || {}; var cut = cl(o.cut || 0), n = o.n || 9, a = o.a || 9, g = "", L = x2 - x1, br = Math.sin(now() * 2.2 + x1 * .05) * 1.2;   // a soft breath
  function coil(xa, xb, turns, col) {   // a looping coil (cycloid): reads as a spring seen from the side
    var pts = [], N = Math.max(8, Math.round(turns * 14)), r = a * .55;
    for (var i = 0; i <= N; i++) { var u = i / N, th = 2 * Math.PI * turns * u; pts.push([xa + (xb - xa) * u - r * Math.sin(th) * (i && i < N ? 1 : 0), y - (a + br) * Math.cos(th) * (i && i < N ? 1 : 0)]); }
    var d = P(pts); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }
  if (cut <= 0) g += coil(x1, x2, n, COL);
  else {   // two halves pulled back toward the ends, the broken ends frayed
    var m = x1 + L / 2, gap = L * .22 * ez(cut), col = mix(COL, "#e8a27c", cut);
    g += coil(x1, m - gap, n / 2, col) + coil(m + gap, x2, n / 2, col);
    g += line([[m - gap, y], [m - gap + 6, y - 7]], ORANGE, 2) + line([[m - gap, y], [m - gap + 7, y + 5]], ORANGE, 2) + line([[m + gap, y], [m + gap - 6, y - 7]], ORANGE, 2) + line([[m + gap, y], [m + gap - 7, y + 5]], ORANGE, 2);
  }
  return Gp("", g, o.k == null ? 1 : o.k);
}
// ── the skin block, cut open. x0, y0 = top-left of the cut face; w the width.
// o.type "fair" | "dark"; o.thick: dermis height factor; o.fat: fat factor; o.cut: [0..1 per spring] snapped springs;
// o.uv: 0..1 rays falling; o.uvN; o.melGlow 0..1: the melanin lit orange as it drinks the rays; o.spot 0..1: a dark spot
// (clumped melanin) in the epidermis; o.nofront: hide springs (plain dermis)
function skinBlock(x0, y0, w, o) {
  o = o || {}; var s = SK[o.type || "fair"], dx = 46, dy = -58, E = 30, D = 210 * (o.thick || 1), F = 110 * (o.fat || 1), g = "", t = now();
  var wav = function (y, n, a) { var pts = []; for (var i = 0; i <= n; i++) pts.push([x0 + w * i / n, y + Math.sin(i * 1.7) * a]); return pts; };
  g += shape([[x0, y0], [x0 + dx, y0 + dy], [x0 + w + dx, y0 + dy], [x0 + w, y0]], s.top, 2);
  // fine surface texture on the top: a few skin lines
  for (var i = 0; i < 5; i++) { var u = .15 + i * .17; g += line([[x0 + dx * .3 + w * u, y0 + dy * .3], [x0 + dx * .7 + w * u + 24, y0 + dy * .7]], s.epiD, 1.2, ' opacity=".6"'); }
  g += poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + dy + E + D + F], [x0 + w, y0 + E + D + F]], DERD, 2);
  g += R(x0 + w, y0, 0, 0, "none", 0);
  // fat lobules
  g += '<rect x="' + f(x0) + '" y="' + f(y0 + E + D) + '" width="' + f(w) + '" height="' + f(F) + '" fill="' + FAT + '"/>';
  var rr = 18 * Math.sqrt(o.fat || 1), cols = Math.max(4, Math.floor((w - 20) / (rr * 2.3)));
  for (var r = 0; r < 3; r++) for (var c = 0; c < cols; c++) { var cx = x0 + 16 + rr + c * (w - 32 - 2 * rr) / (cols - 1) + (r % 2) * rr * .8, cy = y0 + E + D + rr + 6 + r * rr * 1.9; if (cx < x0 + w - rr * .6 && cy < y0 + E + D + F - rr * .4) g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(rr * (.85 + rnd(r * 9 + c) * .3) + .8 * Math.sin(t * 2 + c + r)) + '" fill="#f4ecd0" stroke="' + FATL + '" stroke-width="2"/>'; }
  // dermis, with the vessel line running at its base (blood running in it)
  g += '<rect x="' + f(x0) + '" y="' + f(y0 + E) + '" width="' + f(w) + '" height="' + f(D) + '" fill="' + DER + '"/>';
  g += line(wav(y0 + E + D - 6, 10, 2), LINE, 6) + line(wav(y0 + E + D - 6, 10, 2), "#f3b0a4", 2.6, ' stroke-dasharray="10 14" stroke-dashoffset="' + f(-t * 60) + '"');
  // collagen springs in rows
  if (!o.nofront) {
    var rows = Math.max(2, Math.round(D / 70)), per = Math.max(2, Math.round(w / 150)), cut = o.cut || [];
    for (var ri = 0; ri < rows; ri++) for (var ci = 0; ci < per; ci++) {
      var idx = ri * per + ci, sw = (w - 30) / per, xa = x0 + 15 + ci * sw + (ri % 2 ? sw * .25 : 0), xb = Math.min(x0 + w - 12, xa + sw * .82);
      g += spring(xa, xb, y0 + E + 34 + ri * (D - 60) / Math.max(1, rows - 1) * .92, { cut: cut[idx] || 0, n: 4.5, a: 11 });
    }
    // elastin: a thin wavy olive thread between the rows
    g += line(wav(y0 + E + D * .52, 16, 5), "#a9a76a", 1.6, ' opacity=".8"');
  }
  // epidermis with the basal layer
  g += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + E + '" fill="' + s.epi + '"/>' + line(wav(y0 + E, 14, 2.5), s.epiD, 2);
  // melanocytes on the basal layer (dendritic cells) and melanin granules up in the epidermis
  var mcN = Math.max(3, Math.round(w / 95));
  for (var m = 0; m < mcN; m++) { var mx = x0 + 30 + m * (w - 60) / (mcN - 1), my = y0 + E - 5, mc = mix(s.mel, ORANGE, (o.melGlow || 0) * .8);
    g += '<ellipse cx="' + f(mx) + '" cy="' + f(my) + '" rx="6" ry="4" fill="' + mc + '" stroke="' + INK + '" stroke-width="1.2"/>' + line([[mx - 5, my - 1], [mx - 14, my - 9]], mc, 1.6) + line([[mx + 5, my - 1], [mx + 13, my - 10]], mc, 1.6) + line([[mx, my - 3], [mx + 2, my - 14]], mc, 1.6); }
  var gN = s.n * w / 500;
  for (var k = 0; k < gN; k++) { var gx = x0 + 5 + rnd(k * 3 + 1) * (w - 10), gy = y0 + 4 + rnd(k * 7 + 2) * (E - 12); g += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(1.6 + rnd(k) * 1.2) + '" fill="' + mix(s.mel, ORANGE, (o.melGlow || 0) * (.5 + .5 * Math.sin(t * 5 + k))) + '"/>'; }
  if (o.spot) { var sx = x0 + w * (o.spotX || .5); g += Gp("", '<ellipse cx="' + f(sx) + '" cy="' + f(y0 + E * .45) + '" rx="' + f(46 * o.spot) + '" ry="10" fill="#3a2014" opacity=".85"/>' + '<ellipse cx="' + f(sx + 20) + '" cy="' + f(y0 + dy * .45 + 2) + '" rx="' + f(38 * o.spot) + '" ry="9" fill="#3a2014" opacity=".75" transform="skewX(-20)"/>', cl(o.spot * 2)); }
  g += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(E + D + F) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // the rays
  if (o.uv) g += rays(x0 + 30, x0 + w - 30, y0 - 230, o.type === "dark" ? y0 + E * .6 : y0 + E + D * .62, o.uv, o.uvN || 4, o.type === "dark" ? 1 : (o.pass || 0));
  return { svg: g, top: y0, epi: y0 + E, derm: y0 + E + D, bottom: y0 + E + D + F, dx: dx, dy: dy };
}
// UV rays: wavy orange lines falling from yTop to yStop between xa and xb; k 0..1 how far they have come; stopped 1 = they
// end in a small burst (drunk by the melanin); dashes running down all the time
function rays(xa, xb, yTop, yStop, k, n, stopped) {
  var g = "", t = now();
  for (var i = 0; i < n; i++) {
    var x = xa + (n > 1 ? i * (xb - xa) / (n - 1) : 0), y2 = yTop + (yStop - yTop) * cl(k), pts = [];
    for (var y = yTop; y <= y2; y += 8) pts.push([x + Math.sin((y - yTop) / 14 - t * 6 + i) * 6 , y]);
    if (pts.length < 2) continue;
    g += '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + ORANGE + '" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-dasharray="14 8" stroke-dashoffset="' + f(-t * 50) + '"/>';
    var e = pts[pts.length - 1];
    if (k >= 1 && stopped) { var b = 5 + 2 * Math.sin(t * 8 + i); for (var a = 0; a < 6; a++) { var an = a * Math.PI / 3 + t; g += line([[e[0] + Math.cos(an) * 3, e[1] + Math.sin(an) * 3], [e[0] + Math.cos(an) * (b + 4), e[1] + Math.sin(an) * (b + 4)]], ORANGE, 2); } }
    else g += '<path d="M' + f(e[0] - 7) + ' ' + f(e[1] - 9) + ' L' + f(e[0]) + ' ' + f(e[1] + 3) + ' L' + f(e[0] + 7) + ' ' + f(e[1] - 9) + '" stroke="' + ORANGE + '" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  return g;
}
// ── a woman's face close-up from the shared person kit, cropped by the panel: type "dark" | "fair"; cx, cy = head centre;
// s the kit scale; o.age 0..1 fine lines; o.mel 0..1 melasma patches on the cheeks; o.spot 0..1 a dark mark; o.red 0..1 a
// red mark; o.face, o.head as the kit; o.outfit
function woman(type, cx, cy, s, o) {
  o = o || {}; var c = Object.assign({}, PERSON.colors, FACE[type]), t = now();
  var blink = (Math.sin(t * 1.9 + (type === "dark" ? 0 : 2)) > .985) ? .05 : 1;
  var fc = Object.assign({ mouth: "neutral", eyes: 1 }, o.face || {}); fc.eyes = (fc.eyes || 1) * blink;
  var outfit = o.outfit || { base: "womanCasual", colors: type === "dark" ? { shirt: "#e9d6c3", shirtD: "#c9b29c", hair: c.hair, hairL: c.hairL, lip: c.lip } : { shirt: "#b9cbd8", shirtD: "#93a9b9", hair: c.hair, hairL: c.hairL, lip: c.lip } };
  var p = PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: outfit, colors: { skin: c.skin, skinD: c.skinD, skinL: c.skinL }, breath: .5 + .5 * Math.sin(t * 1.5), head: Object.assign({ tilt: 2 * Math.sin(t * .9) }, o.head || {}), face: fc, arms: o.arms });
  var g = p.svg, h = p.joints.head, X = function (u) { return h[0] + u * s; }, Y = function (v) { return h[1] + v * s; }, lw = function (w) { return f(w * s); };
  // fine lines (crow's feet, under the eyes, smile lines, forehead) — drawn in the kit's units on the head
  if (o.age) { var a = cl(o.age), lc = mix(c.skin, "#7a4a3a", .75);
    [-1, 1].forEach(function (sd) {
      g += Gp("", '<path d="M' + f(X(sd * 12.4)) + ' ' + f(Y(-3.2)) + ' l' + f(sd * 3 * s) + ' ' + f(-1.6 * s) + ' M' + f(X(sd * 12.6)) + ' ' + f(Y(-1)) + ' l' + f(sd * 3.4 * s) + ' 0 M' + f(X(sd * 12.4)) + ' ' + f(Y(1.2)) + ' l' + f(sd * 3 * s) + ' ' + f(1.8 * s) + '" stroke="' + lc + '" stroke-width="' + lw(.7) + '" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + f(X(sd * 4.6)) + ' ' + f(Y(3.2)) + ' Q' + f(X(sd * 7.6)) + ' ' + f(Y(4.6)) + ' ' + f(X(sd * 10.4)) + ' ' + f(Y(3)) + '" stroke="' + lc + '" stroke-width="' + lw(.6) + '" fill="none"/>' +
        '<path d="M' + f(X(sd * 3.6)) + ' ' + f(Y(7.8)) + ' Q' + f(X(sd * 6.6)) + ' ' + f(Y(12)) + ' ' + f(X(sd * 6.4)) + ' ' + f(Y(16.5)) + '" stroke="' + lc + '" stroke-width="' + lw(.85) + '" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + f(X(sd * 5.6)) + ' ' + f(Y(17.5)) + ' Q' + f(X(sd * 6.6)) + ' ' + f(Y(20)) + ' ' + f(X(sd * 6.2)) + ' ' + f(Y(22.5)) + '" stroke="' + lc + '" stroke-width="' + lw(.6) + '" fill="none"/>', a);
    });
    g += Gp("", '<path d="M' + f(X(-8)) + ' ' + f(Y(-12.4)) + ' Q' + f(X(0)) + ' ' + f(Y(-13.4)) + ' ' + f(X(8)) + ' ' + f(Y(-12.4)) + '" stroke="' + lc + '" stroke-width="' + lw(.6) + '" fill="none"/>', a * .9);
  }
  if (o.mel) [-1, 1].forEach(function (sd) {   // melasma: blotchy brown patches on the cheekbones and the upper lip
    g += Gp("", '<path d="' + P([[X(sd * 6), Y(4)], [X(sd * 11), Y(3)], [X(sd * 15.5), Y(6)], [X(sd * 14), Y(11)], [X(sd * 9), Y(11.5)], [X(sd * 6.5), Y(8)]]) + 'Z" fill="#5e3420" opacity=".55"/>' +
      '<circle cx="' + f(X(sd * 13.5)) + '" cy="' + f(Y(13)) + '" r="' + f(1.2 * s) + '" fill="#5e3420" opacity=".5"/>', cl(o.mel));
  });
  if (o.mel) g += Gp("", '<path d="' + P([[X(-4), Y(13.6)], [X(0), Y(13)], [X(4), Y(13.6)], [X(3), Y(14.8)], [X(-3), Y(14.8)]]) + 'Z" fill="#5e3420" opacity=".4"/>', cl(o.mel - .3));
  if (o.spot) g += Gp("", '<circle cx="' + f(X(-11)) + '" cy="' + f(Y(10)) + '" r="' + f(2.2 * s) + '" fill="#4a2616" opacity=".8"/>', cl(o.spot));
  if (o.red) g += Gp("", '<circle cx="' + f(X(10.5)) + '" cy="' + f(Y(10)) + '" r="' + f(2.2 * s) + '" fill="#c0545a" opacity=".7"/>', cl(o.red));
  if (o.pimple) g += Gp("", '<circle cx="' + f(X(-11)) + '" cy="' + f(Y(10)) + '" r="' + f(1.6 * s) + '" fill="#d0605a" stroke="#a03c3c" stroke-width="' + lw(.4) + '"/><circle cx="' + f(X(-11.3)) + '" cy="' + f(Y(9.6)) + '" r="' + f(.6 * s) + '" fill="#f6e1c8"/>', cl(o.pimple));
  return { svg: g, head: h, X: X, Y: Y };
}
// ── the sun (yellow disc, turning rays)
function sun(cx, cy, r, k) { var t = now(), g = '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + YEL + '" stroke="' + INK + '" stroke-width="2.6"/>'; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6 + t * .35; g += line([[cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * 1.3], [cx + Math.cos(a) * r * 1.75, cy + Math.sin(a) * r * 1.75]], "#c9962a", 4); } return Gp("", g, k); }
function moon(cx, cy, r) { return '<path d="M' + f(cx + r * .2) + ' ' + f(cy - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(cx + r * .2) + ' ' + f(cy + r) + ' A' + f(r * .75) + ' ' + f(r * .75) + ' 0 1 1 ' + f(cx + r * .2) + ' ' + f(cy - r) + ' Z" fill="#f1e6c0" stroke="' + INK + '" stroke-width="2.4"/>'; }
function cloud(cx, cy, s, col) { return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", '<path d="M-80 30 Q-100 30 -100 10 Q-100 -14 -74 -14 Q-70 -48 -34 -48 Q-14 -72 20 -60 Q46 -76 66 -48 Q100 -46 100 -12 Q112 30 80 30 Z" fill="' + (col || "#dcd6c8") + '" stroke="' + INK + '" stroke-width="3"/><path d="M-60 0 Q-40 -20 -10 -10 M20 -20 Q46 -34 70 -14" stroke="#c2bba9" stroke-width="3" fill="none"/>'); }
// ── two windows in a wall, the sun outside: the right one with a heavy curtain drawn (kh 0..1), the left one with a sheer
// curtain (ks 0..1). The rays stop on the heavy cloth; they pass the sheer one and light the floor.
function windowPair(t, kh, ks) {
  var g = R(-20, 80, 680, 470, "#e6dcc4", 0) + R(-20, 550, 680, 250, "#d8c9a8", 0) + line([[-20, 550], [660, 550]], INK, 3);
  [[470, kh, true], [170, ks, false]].forEach(function (q) {
    var cx = q[0], k = q[1], heavy = q[2], w = 200, h = 250, x = cx - w / 2, y = 150;
    if (k <= 0 && !heavy) return;
    g += R(x - 12, y - 12, w + 24, h + 24, "#c9b18e", 3) + R(x, y, w, h, "#cfe3ee", 2.4) + sun(cx + 30, y + 70, 24, 1) + line([[cx, y], [cx, y + h]], INK, 3) + line([[x, y + h / 2], [x + w, y + h / 2]], INK, 3);
    var pass = heavy ? .06 * k + (1 - k) * .7 : .7;
    g += '<path d="M' + f(x + 6) + ' 552 L' + f(x + w - 6) + ' 552 L' + f(x + w + 40) + ' 690 L' + f(x - 40) + ' 690 Z" fill="' + YEL + '" opacity="' + f(pass * (.85 + .15 * Math.sin(t * 2))) + '"/>';
    var cw = (w + 30) / 2 * ez(k), col = heavy ? "#7a3f36" : "#f4efe6";
    [-1, 1].forEach(function (sd) {
      var x1 = sd < 0 ? x - 15 : x + w + 15, x2 = x1 - sd * cw;
      g += '<path d="M' + f(x1) + ' ' + f(y - 24) + ' L' + f(x2) + ' ' + f(y - 24) + ' L' + f(x2 + sd * 4 * Math.sin(t * 1.3)) + ' ' + f(y + h + 34) + ' L' + f(x1) + ' ' + f(y + h + 34) + ' Z" fill="' + col + '" fill-opacity="' + (heavy ? 1 : .5) + '" stroke="' + INK + '" stroke-width="2.4"/>';
      for (var i = 1; i < 5; i++) { var fx = x1 - sd * cw * i / 5; g += line([[fx, y - 20], [fx + sd * 3 * Math.sin(t + i), y + h + 30]], heavy ? "#5a2c26" : "#d8d0c2", 2); }
    });
    g += R(x - 34, y - 32, w + 68, 12, "#6e5a44", 2, 6);
    // three rays from the sun into the window: stopped by the heavy curtain, through the sheer one
    g += Gp("", rays(x + 40, x + w - 40, y + 90, heavy ? y + 150 : 600, 1, 3, heavy ? 1 : 0), k);
  });
  return g;
}
// ── a mattress cut open: springs inside (the analogy), o.sag 0..1
function mattress(s) { var g = R(-90, -40, 180, 80, "#efe8da", 3, 16); for (var i = 0; i < 4; i++) { var x = -66 + i * 44, pts = []; for (var j = 0; j <= 8; j++) pts.push([x + (j % 2 ? 9 : -9), -24 + j * 6]); g += '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'; } return Gp("scale(" + f(s) + ")", g); }
function pillow(s, full) { var p = full ? 1 : .45; return Gp("scale(" + f(s) + ")", '<path d="M-80 -' + f(20 + 22 * p) + ' Q0 -' + f(30 + 30 * p) + ' 80 -' + f(20 + 22 * p) + ' Q' + f(88 + 6 * p) + ' 0 80 ' + f(20 + 22 * p) + ' Q0 ' + f(30 + 30 * p) + ' -80 ' + f(20 + 22 * p) + ' Q-' + f(88 + 6 * p) + ' 0 -80 -' + f(20 + 22 * p) + ' Z" fill="#f4efe6" stroke="' + INK + '" stroke-width="3"/><path d="M-50 -10 Q0 ' + f(4 - 6 * p) + ' 50 -10" stroke="#d8d0c2" stroke-width="2.4" fill="none"/>'); }
// ── products: the sunscreen tube, the serum dropper, the retinol bottle
function tube(cx, cy, s, txt) { return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", '<path d="M-36 -90 L36 -90 L30 70 L-30 70 Z" fill="#f6f2ea" stroke="' + INK + '" stroke-width="2.6"/>' + R(-24, 70, 48, 26, "#e9b949", 2.4, 4) + R(-36, -96, 72, 12, "#e0d6c2", 2.4, 3) + R(-26, -50, 52, 52, "#e9b949", 0, 4) + Nx(txt || "SPF 30", 0, -16, 14, INK) + Nx("50 ml", 0, 40, 10, MUTE)); }
function dropper(cx, cy, s, letter, col) { return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", '<path d="M-10 -96 Q-10 -110 0 -110 Q10 -110 10 -96 L10 -70 L-10 -70 Z" fill="#3a3a3a" stroke="' + INK + '" stroke-width="2.4"/>' + R(-16, -72, 32, 22, "#e0d6c2", 2.4, 3) + '<path d="M-34 -50 L34 -50 L34 70 Q34 80 24 80 L-24 80 Q-34 80 -34 70 Z" fill="' + (col || "#c98a3a") + '" fill-opacity=".85" stroke="' + INK + '" stroke-width="2.6"/>' + R(-24, -14, 48, 50, "#f6f2ea", 2, 4) + Nx(letter, 0, 22, 26, INK)); }
function tag2(txt, x, y, col, k) { if (k != null && k <= 0) return ""; var w = txt.length * 13 + 24; return Gp("", '<rect x="' + f(x - w / 2) + '" y="' + f(y - 18) + '" width="' + w + '" height="34" rx="8" fill="' + (col || INK) + '"/>' + Tx(txt, x, y + 7, 19, "#fbf8f1"), k); }
// a phone in a hand, the bio link (as «الرز البايت»): o.tap 0..1
function phone(cx, cy, s, o) {
  o = o || {}; var g = "", t = now();
  g += R(-90, -170, 180, 340, "#26231f", 3, 24) + R(-80, -150, 160, 300, "#f5f1e8", 2, 8) + '<circle cx="0" cy="-118" r="26" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>' + Tx("إيه الحكاية؟", 0, -74, 17, INK) + R(-60, -60, 120, 8, "#c6c6c0", 0, 4) + R(-50, -44, 100, 8, "#c6c6c0", 0, 4);
  var pk = o.tap || 0; g += Gp("translate(0 -6) scale(" + f(1 - .06 * pk) + ")", R(-66, -18, 132, 38, mix(YEL, ORANGE, pk), 2, 19) + Tx("اللينك ↗", 0, 8, 18, INK));
  for (var i = 0; i < 3; i++) g += R(-70, 40 + i * 34, 64, 26, "#d8ccae", 0, 4) + R(6, 40 + i * 34, 64, 26, "#d8ccae", 0, 4);
  if (pk > .5) g += '<circle cx="0" cy="0" r="' + f(20 + 40 * ((t * 1.6) % 1)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - (t * 1.6) % 1) + '"/>';
  return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", g);
}
// a pot with steam (keep the face away from steam and heat)
function steamPot(cx, cy, s) { var t = now(), g = '<path d="M-70 -20 L70 -20 L60 50 Q58 62 46 62 L-46 62 Q-58 62 -60 50 Z" fill="#cfcbc2" stroke="' + INK + '" stroke-width="3"/>' + R(-80, -30, 160, 14, "#a8a399", 3, 6) + R(-100, -14, 30, 10, "#a8a399", 2.4, 4) + R(70, -14, 30, 10, "#a8a399", 2.4, 4);
  for (var i = 0; i < 3; i++) { var u = (t * .5 + i / 3) % 1; g += Gp("", '<path d="M' + f(-36 + i * 36) + ' ' + f(-40 - u * 70) + ' q12 -14 0 -28 t0 -28" stroke="#9fb3c2" stroke-width="5" fill="none" stroke-linecap="round"/>', 1 - u); }
  return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", g); }
function flame(cx, cy, s) { var t = now(), k = 1 + .06 * Math.sin(t * 9); return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + " " + f(s * k) + ")", '<path d="M0 -50 Q30 -14 26 14 Q22 40 0 42 Q-22 40 -26 14 Q-28 -10 -8 -24 Q-6 -6 4 -4 Q10 -26 0 -50 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 0 Q12 14 8 28 Q0 36 -8 28 Q-10 14 0 0 Z" fill="' + YEL + '"/>'); }
function calendarWeek(cx, cy, s, marks) { var g = R(-120, -50, 240, 100, "#fbf8f1", 2.6, 6) + R(-120, -50, 240, 24, ORANGE, 2.6, 0); var d = ["س", "ح", "ن", "ث", "ر", "خ", "ج"]; for (var i = 0; i < 7; i++) { var x = 102 - i * 34; g += Tx(d[i], x, -32, 13, "#fbf8f1") + R(x - 14, -14, 28, 28, (marks || []).indexOf(i) >= 0 ? "#e9d6c3" : "#f4efe6", 1.4, 4); if ((marks || []).indexOf(i) >= 0) g += moon(x, 0, 8); } return Gp("translate(" + f(cx) + " " + f(cy) + ") scale(" + f(s) + ")", g); }
return { skinBlock: skinBlock, spring: spring, rays: rays, woman: woman, sun: sun, moon: moon, cloud: cloud, windowPair: windowPair, mattress: mattress, pillow: pillow, tube: tube, dropper: dropper, tag2: tag2, phone: phone, steamPot: steamPot, flame: flame, calendarWeek: calendarWeek, line: line, shape: shape, poly: poly, mix: mix, FACE: FACE, SK: SK,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, YEL: YEL, MUTE: MUTE } };
})();
