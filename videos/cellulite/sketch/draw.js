/* «السيلوليت» — the episode's own drawings (sketch style), used by shots.js. Panel units 640 × 786.
   The skin cut follows the real cross-sections in ../refs/SOURCES.md (Wikimedia «Formation of Cellulite» and
   «PrzekrojCellulitu»): a thin epidermis, the dermis with a vessel, the upper fat in chambers walled by fibrous cords
   (septa) that tie the dermis to the fascia, the fascia, then muscle. In women the cords stand upright and the chambers are
   tall, so the fat pushes up into the dermis between the anchor points (the dimples); in men the cords cross on the slant
   like a net and the chambers are small, so the surface stays flat (Nürnberger & Müller 1978; Querleux 2002 MRI).
   Cut open like «طب إزاي؟» v20 (wavy top surface going back, layers on the cut face, fat as circles). */
var CL = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var EPI = "#d9907d", EPID = "#c27a68", DER = "#efc4b4", DERD = "#e2ad9c", TOP = "#e4a593", FAT = "#ecd9a0", FATC = "#f5e8bd", FATL = "#cfb877",
    CORD = "#f7efe6", FAS = "#d7b48c", MUS = "#b9483c", MUSD = "#93352c", VES = "#b8463a", SKIN = "#e8b49a", SKIND = "#cf9478";
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); }
function smooth(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + smooth(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + smooth(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;

// ── the skin cut ──
// o.sex "f" (upright cords, tall chambers) | "m" (crossed cords, a net)
// o.k 0..1 how far the fat pushes up between the cords (women only) · o.pull 0..1 arrows on the cords pulling the skin down
// o.thin 0..1 the woman's thinner dermis · o.fat 0..1 extra fat (men: the layer gets thicker, the surface stays flat)
// o.cords 0..1 the cords draw in · o.glow [i] chambers lit orange · o.est 0..1 estrogen tint (stiffer, darker cords, slow blood)
// o.n chambers (women, default 5)
function cut(x0, y0, w, o) {
  o = o || {}; var sex = o.sex || "f", n = o.n || 5, k = sex === "f" ? (o.k == null ? 1 : o.k) : 0, dx = 38, dy = -46, g = "", id = "cl" + (++CID);
  var E = 14, D = lerp(sex === "f" ? 74 : 92, 52, o.thin || 0), FT = sex === "f" ? 270 : 230 + 60 * (o.fat || 0), FA = 12, MU = 90;
  var sep = []; for (var j = 1; j < n; j++) sep.push(x0 + w * j / n);
  var breathe = 1 + .12 * Math.sin(now() * 1.8);
  // the surface: bumps between the cords, dimples where they hold (women); flat for men
  function bump(x) { if (sex !== "f") return 0; var u = (x - x0) / (w / n), fr = u - Math.floor(u); var v = Math.sin(Math.PI * fr); return k * breathe * (22 * Math.pow(v, .8) + 4 * rnd(Math.floor(u) + 3) * v); }
  function sY(x) { return y0 - bump(x); }                            // top of the epidermis
  function dY(x) { return y0 + E + D - bump(x) * 2.1; }              // bottom of the dermis: the fat pushes up into it
  var fB = y0 + E + D + FT, faY = fB + FA, mB = faY + MU, N = 64, xs = []; for (var i = 0; i <= N; i++) xs.push(x0 + w * i / N);
  var surf = xs.map(function (x) { return [x, sY(x)]; }), dbot = xs.map(function (x) { return [x, dY(x)]; });
  // top surface going back (with the same ridges), then the right side face
  var back = surf.map(function (p) { return [p[0] + dx, p[1] + dy]; });
  g += '<path d="' + smooth(surf) + ' L' + smooth(back.slice().reverse()).slice(1) + ' Z" fill="' + TOP + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  if (sex === "f" && k > .05) for (var r = 0; r < 3; r++) sep.forEach(function (sx, q) {   // dimples on the top surface, along each cord's line going back
    var bx = sx + dx * (.25 + r * .3) + (rnd(q + r * 7) - .5) * 10, by = sY(sx) + dy * (.25 + r * .3);
    g += '<ellipse cx="' + f(bx) + '" cy="' + f(by + 2) + '" rx="' + f(9 * k) + '" ry="' + f(3.5 * k) + '" fill="#c98472" opacity="' + f(.7 * k) + '"/>';
  });
  g += '<path d="' + poly([[x0 + w, sY(x0 + w)], [x0 + w + dx, sY(x0 + w) + dy], [x0 + w + dx, mB + dy], [x0 + w, mB]]) + ' Z" fill="' + DERD + '" stroke="' + INK + '" stroke-width="2"/>';
  // muscle with fibres, fascia
  g += '<rect x="' + x0 + '" y="' + f(faY) + '" width="' + w + '" height="' + MU + '" fill="' + MUS + '"/>';
  for (var m = 0; m < 9; m++) g += line([[x0 + 4, faY + 10 + m * 9], [x0 + w * .3, faY + 7 + m * 9 + 3], [x0 + w * .7, faY + 12 + m * 9], [x0 + w - 4, faY + 9 + m * 9]], MUSD, 1.6, ' opacity=".7"');
  g += '<rect x="' + x0 + '" y="' + f(fB) + '" width="' + w + '" height="' + FA + '" fill="' + FAS + '" stroke="' + INK + '" stroke-width="1.4"/>';
  // the fat layer: packed fat cells, clipped to the layer under the (bumped) dermis
  var fatPath = smooth(dbot) + ' L' + f(x0 + w) + ' ' + f(fB) + ' L' + f(x0) + ' ' + f(fB) + ' Z';
  g += '<clipPath id="' + id + 'f"><path d="' + fatPath + '"/></clipPath><path d="' + fatPath + '" fill="' + FAT + '"/>';
  var cells = "", rr = 13;
  for (var cy = fB - rr, row = 0; cy > y0 - 30; cy -= rr * 1.72, row++) for (var cx = x0 + (row % 2 ? rr : 0); cx < x0 + w + rr; cx += rr * 2) {
    var hh = rnd(cx * .37 + cy * .11), rad = rr * (.86 + .2 * hh) * (1 + .09 * Math.sin(now() * 2.2 + hh * 6));   // the fat cells swell and settle a little, each on its own beat
    cells += '<circle cx="' + f(cx + (hh - .5) * 3) + '" cy="' + f(cy) + '" r="' + f(rad) + '" fill="' + FATC + '" stroke="' + FATL + '" stroke-width="1.6"/>';
  }
  g += '<g clip-path="url(#' + id + 'f)">' + cells;
  if (o.glow) o.glow.forEach(function (q) { g += '<rect x="' + f(x0 + w * q / n) + '" y="' + f(y0 - 40) + '" width="' + f(w / n) + '" height="' + f(fB - y0 + 40) + '" fill="' + ORANGE + '" opacity="' + f(.22 + .06 * Math.sin(now() * 3)) + '"/>'; });
  g += '</g>';
  // the cords (septa): from the dermis down to the fascia
  var ck = o.cords == null ? 1 : cl(o.cords), cc = o.est ? lerp(0, 1, o.est) : 0, cordCol = cc ? "#e9d3c4" : CORD, cords = "";
  function cord(p1, p2, seed) {   // a fibrous cord: an ink outline and a pale core, slightly wavy, branching where it meets the dermis
    var pts = []; for (var t = 0; t <= 1.0001; t += .125) pts.push([lerp(p1[0], p2[0], t) + Math.sin(t * 9 + seed) * 2.2, lerp(p1[1], p2[1], t)]);
    if (ck <= 0) return ""; var L = Math.max(2, Math.round(pts.length * ck)); pts = pts.slice(0, L);
    var s = line(pts, INK, 7.5 + 2 * cc) + line(pts, cordCol, 4.5 + 1.5 * cc);
    if (ck > .9) s += line([[p1[0] - 12, p1[1] - 6], [p1[0] - 4, p1[1] + 6], [p1[0], p1[1] + 12]], INK, 4) + line([[p1[0] + 12, p1[1] - 6], [p1[0] + 4, p1[1] + 6], [p1[0], p1[1] + 12]], INK, 4) +
      line([[p1[0] - 12, p1[1] - 6], [p1[0] - 4, p1[1] + 6], [p1[0], p1[1] + 12]], cordCol, 2) + line([[p1[0] + 12, p1[1] - 6], [p1[0] + 4, p1[1] + 6], [p1[0], p1[1] + 12]], cordCol, 2);
    return s;
  }
  if (sex === "f") sep.forEach(function (sx, q) { cords += cord([sx, dY(sx) - 2], [sx + (rnd(q) - .5) * 8, fB], q); });
  else {   // a net: cords on the slant both ways, small diamond chambers
    var step = w / 6, top = y0 + E + D;
    for (var a = -3; a <= 6; a++) {
      var xa = x0 + a * step, xb = xa + (fB - top) * .75;
      cords += '<g clip-path="url(#' + id + 'f)">' + cord([xa, top], [xb, fB], a) + cord([xa + (fB - top) * .75, top], [xa, fB], a + 9) + '</g>';
    }
  }
  g += cords;
  // a vein and an artery running just above the fascia (real anatomy: the subdermal vessels lie at the base of the fat), blood running
  var vb = function (x) { return fB - 14 + 4 * Math.sin((x - x0) * .03); }, vpts = xs.filter(function (x, i) { return i % 4 === 0; }).map(function (x) { return [x, vb(x)]; });
  g += line(vpts, VES, 7) + line(vpts, "#f3b0a4", 3, ' stroke-dasharray="12 12" stroke-dashoffset="' + f(-now() * (o.est ? lerp(80, 25, o.est) : 80)) + '"');
  var apts = vpts.map(function (p) { return [p[0], p[1] - 12]; });
  g += line(apts, "#5b6f9a", 5) + line(apts, "#a9bde0", 2.2, ' stroke-dasharray="10 12" stroke-dashoffset="' + f(now() * 60) + '"');
  // pull arrows on the cords (women): the skin held down
  if (o.pull && sex === "f") sep.forEach(function (sx) { var y = dY(sx) + 40, p = cl(o.pull); g += '<g opacity="' + f(p) + '">' + line([[sx + 16, y], [sx + 16, y + 44 + 6 * Math.sin(now() * 4)]], ORANGE, 4) + '<path d="M' + f(sx + 8) + ' ' + f(y + 38 + 6 * Math.sin(now() * 4)) + ' l8 12 l8 -12" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>'; });
  // dermis over the fat, with a vessel running through it
  var derm = smooth(surf.map(function (p) { return [p[0], p[1] + E]; })) + ' L' + smooth(dbot.slice().reverse()).slice(1) + ' Z';
  g += '<path d="' + derm + '" fill="' + DER + '"/>' + line(dbot, INK, 1.8);
  var vy = function (x) { return (sY(x) + E + dY(x)) / 2 + 6; }, vp = xs.filter(function (x, i) { return i % 4 === 0; }).map(function (x) { return [x, vy(x)]; });
  var speed = o.est ? lerp(70, 22, o.est) : 70;
  g += line(vp, VES, 7) + line(vp, "#f3b0a4", 3, ' stroke-dasharray="10 14" stroke-dashoffset="' + f(-now() * speed) + '"');
  // epidermis
  g += '<path d="' + smooth(surf) + ' L' + smooth(surf.map(function (p) { return [p[0], p[1] + E]; }).reverse()).slice(1) + ' Z" fill="' + EPI + '"/>' + line(surf.map(function (p) { return [p[0], p[1] + E]; }), EPID, 1.6);
  // outline of the cut face
  g += '<path d="' + smooth(surf) + ' L' + f(x0 + w) + ' ' + f(mB) + ' L' + f(x0) + ' ' + f(mB) + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  return { svg: g, sY: sY, dY: dY, sep: sep, top: y0, epi: y0 + E, derm: y0 + E + D, fat: fB, fascia: faY, bottom: mB, x0: x0, w: w };
}

// a close-up of the back of a thigh, the skin in light: the dimpled «orange peel» look (after the reference photo)
// drawn around 0,0 within radius r; k 0..1 how strong the dimples are
function dimples(r, k, seed) {
  seed = seed || 1; var g = '<rect x="' + f(-r) + '" y="' + f(-r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + SKIN + '"/>';
  g += '<path d="M' + f(r * .4) + ' ' + f(-r) + ' Q' + f(r * .8) + ' 0 ' + f(r * .5) + ' ' + f(r) + ' L' + f(r) + ' ' + f(r) + ' L' + f(r) + ' ' + f(-r) + ' Z" fill="' + SKIND + '" opacity=".35"/>';
  for (var i = 0; i < 26; i++) {
    var x = (rnd(i * 3 + seed) - .5) * 1.8 * r, y = (rnd(i * 5 + seed * 2) - .5) * 1.8 * r, s = .6 + rnd(i + seed) * .8;
    if (x * x + y * y > r * r) continue;
    g += '<path d="M' + f(x - 14 * s) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y + 9 * s) + ' ' + f(x + 14 * s) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y + 3 * s) + ' ' + f(x - 14 * s) + ' ' + f(y) + ' Z" fill="#b97a60" opacity="' + f(.75 * k) + '"/>' +
      '<path d="M' + f(x - 12 * s) + ' ' + f(y - 2) + ' Q' + f(x) + ' ' + f(y - 9 * s) + ' ' + f(x + 12 * s) + ' ' + f(y - 2) + '" stroke="#f3cdb8" stroke-width="' + f(2.5 * s) + '" fill="none" opacity="' + f(.8 * k) + '"/>';
  }
  return g;
}
function smoothSkin(r) {   // the man's thigh close-up: even skin, a few fine hairs
  var g = '<rect x="' + f(-r) + '" y="' + f(-r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + SKIN + '"/>' + '<path d="M' + f(r * .4) + ' ' + f(-r) + ' Q' + f(r * .8) + ' 0 ' + f(r * .5) + ' ' + f(r) + ' L' + f(r) + ' ' + f(r) + ' L' + f(r) + ' ' + f(-r) + ' Z" fill="' + SKIND + '" opacity=".35"/>';
  for (var i = 0; i < 30; i++) { var x = (rnd(i * 7) - .5) * 1.8 * r, y = (rnd(i * 11) - .5) * 1.8 * r; g += line([[x, y], [x + 4, y - 9]], "#5a3a28", 1.3, ' opacity=".6"'); }
  return g;
}

// a tufted (capitonné) sofa, front view, buttons in a diamond grid; k 0..1 how deep the buttons pull (cushion puffs between)
function sofa(cx, cy, s, k) {
  var g = '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ')">', C1 = "#c4566b", C2 = "#a5435a", C3 = "#e08c9c";
  function box(pts, fill) { return '<path d="' + poly(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  g += '<rect x="-250" y="104" width="20" height="30" fill="#6b4a33" stroke="' + INK + '" stroke-width="2.4"/><rect x="230" y="104" width="20" height="30" fill="#6b4a33" stroke="' + INK + '" stroke-width="2.4"/>';
  g += box([[-226, -160], [226, -160], [230, 34], [-230, 34]], C1);                              // the back
  var rows = [-135, -95, -55, -15], bx = [];
  rows.forEach(function (y, r) { for (var x = -200 + (r % 2) * 40; x <= 200; x += 80) bx.push([x, y]); });
  rows.slice(0, 2).forEach(function (y, r) { for (var x = -200 + (r % 2) * 40; x <= 200; x += 80) if (x > -200 && x < 200) {   // a puff in each diamond: lit on top, shadowed below
    var yy = y + 40; g += '<path d="M' + f(x) + ' ' + f(yy - 34 - 4 * k) + ' Q' + f(x + 36 + 4 * k) + ' ' + f(yy) + ' ' + f(x) + ' ' + f(yy + 34 + 4 * k) + ' Q' + f(x - 36 - 4 * k) + ' ' + f(yy) + ' ' + f(x) + ' ' + f(yy - 34 - 4 * k) + ' Z" fill="' + C3 + '" opacity="' + f(.3 + .5 * k) + '"/>' +
      '<ellipse cx="' + f(x - 6) + '" cy="' + f(yy - 10) + '" rx="10" ry="6" fill="#f2b8c2" opacity="' + f(.6 * k) + '"/>'; } });
  bx.forEach(function (b) { bx.forEach(function (q) { if (q[1] - b[1] === 40 && Math.abs(q[0] - b[0]) === 40) g += line([b, q], C2, 1.4 + 2.6 * k); }); });
  bx.forEach(function (b) { g += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(4 + 2 * k) + '" fill="#7d2c3f" stroke="' + INK + '" stroke-width="1.6"/>'; });
  g += box([[-206, 26], [206, 26], [212, 110], [-212, 110]], C1) + line([[-196, 64], [196, 64]], C2, 2);   // the seat cushion
  g += box([[-272, -70], [-212, -76], [-206, 116], [-272, 116]], C2) + box([[272, -70], [212, -76], [206, 116], [272, 116]], C2);   // the arms
  return g + '</g>';
}
// estradiol: rings A (aromatic, OH at C3), B, C and the five-membered D ring (OH at C17), the standard steroid layout
function estradiol(cx, cy, s, k, col) {
  k = k == null ? 1 : k; col = col || ORANGE; var L = 26, h = L * Math.sqrt(3) / 2, g = "";
  function hex(x, y) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([x + L * Math.cos(a), y + L * Math.sin(a)]); } return p; }   // pointy-top hexagon
  var A = hex(0, 0), B = hex(2 * h, 0), Cc = hex(3 * h, -1.5 * L);
  var d0 = Cc[5], d1 = Cc[0];   // C ring's right edge (upper-right → lower-right)
  var ang = Math.atan2(d1[1] - d0[1], d1[0] - d0[0]), Dp = [d0, d1];
  for (var i = 1; i <= 3; i++) { var a = ang - i * (2 * Math.PI / 5); var q = Dp[Dp.length - 1]; Dp.push([q[0] + L * Math.cos(a), q[1] + L * Math.sin(a)]); }
  function ring(p) { return '<path d="' + poly(p) + ' Z" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linejoin="round"/>'; }
  g += ring(A) + ring(B) + ring(Cc) + '<path d="' + poly(Dp) + ' Z" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linejoin="round"/>';
  g += '<circle cx="0" cy="0" r="' + f(L * .55) + '" fill="none" stroke="' + col + '" stroke-width="2.4"/>';          // aromatic ring A
  var a3 = A[3]; g += line([a3, [a3[0] - 22, a3[1]]], col, 3.2) + '<text x="' + f(a3[0] - 28) + '" y="' + f(a3[1] + 6) + '" text-anchor="end" style="font:800 17px Noto Sans;fill:' + col + '">HO</text>';
  var d17 = Dp[3]; g += line([d17, [d17[0] + 14, d17[1] - 16]], col, 3.2) + '<text x="' + f(d17[0] + 16) + '" y="' + f(d17[1] - 18) + '" style="font:800 17px Noto Sans;fill:' + col + '">OH</text>';
  var c13 = d0; g += line([c13, [c13[0], c13[1] - 22]], col, 3.2);                                           // the methyl at C13
  return '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ') rotate(' + f(4 * Math.sin(now() * 1.3 + cx * .01)) + ' 60 -20)" opacity="' + f(k) + '">' + g + '</g>';   // it turns gently
}

// a bathroom scale seen from above-front, with its number
function scale(cx, cy, s, txt) {
  return '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ')"><path d="' + poly([[-80, -20], [80, -20], [90, 40], [-90, 40]]) + ' Z" fill="#f1ede4" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<rect x="-40" y="-12" width="80" height="30" rx="4" fill="#2f3a3f" stroke="' + INK + '" stroke-width="2"/><text x="0" y="12" text-anchor="middle" direction="ltr" style="font:800 22px Noto Sans;fill:#9be0b5;unicode-bidi:bidi-override">' + txt + '</text>' +
    '<rect x="-62" y="24" width="40" height="10" rx="3" fill="#ddd6c8"/><rect x="22" y="24" width="40" height="10" rx="3" fill="#ddd6c8"/></g>';
}

// the phone with a profile page; o.tap 0..1 the link's ripple
function phone(cx, cy, s, o) {
  o = o || {}; var g = '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ')">';
  g += '<rect x="-120" y="-240" width="240" height="480" rx="34" fill="#22252b" stroke="' + INK + '" stroke-width="3"/><rect x="-108" y="-226" width="216" height="452" rx="24" fill="#fbf8f1"/>';
  g += '<rect x="-28" y="-220" width="56" height="12" rx="6" fill="#22252b"/>';
  g += '<circle cx="0" cy="-150" r="40" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="4"/><text x="0" y="-140" text-anchor="middle" style="font:900 22px Noto Sans Arabic;fill:' + INK + '">؟</text>';
  g += '<text x="0" y="-88" text-anchor="middle" style="font:800 19px Noto Sans Arabic;fill:' + INK + '">إيه الحكاية؟</text>';
  g += '<rect x="-80" y="-70" width="160" height="10" rx="5" fill="#e3dccd"/><rect x="-60" y="-52" width="120" height="10" rx="5" fill="#e3dccd"/>';
  var tp = o.tap || 0, lk = tp > 0 ? 1 - .06 * Math.sin(Math.PI * Math.min(1, tp * 2.5)) : 1;
  g += '<g transform="translate(0 -14) scale(' + f(lk) + ')"><rect x="-90" y="-20" width="180" height="40" rx="20" fill="' + (tp > .2 ? ORANGE : "#4a6f8a") + '"/><text x="0" y="7" text-anchor="middle" style="font:800 17px Noto Sans Arabic;fill:#fff">🔗 اللينك في البايو</text></g>';
  if (tp > 0) g += '<circle cx="0" cy="-14" r="' + f(20 + 70 * tp) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 * (1 - tp)) + '" opacity="' + f(1 - tp) + '"/>';
  for (var i = 0; i < 6; i++) g += '<rect x="' + f(-100 + (i % 3) * 68) + '" y="' + f(30 + Math.floor(i / 3) * 96) + '" width="64" height="90" fill="' + ["#e4a593", "#ecd9a0", "#c4566b", "#b9483c", "#4a6f8a", "#5e653a"][i] + '" opacity=".75"/>';
  return g + '</g>';
}
// a hand reaching up from below the frame, index finger out, its tip at (x, y)
function tapHand(x, y, s) {
  var c = window.PERSON ? PERSON.colors : { skin: SKIN }, hs = s * 1.1, ang = -Math.PI / 2 - .22, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
  var wr = [x - ux * 39 * hs, y - uy * 39 * hs];   // the fingertip of the pointing index lands on (x, y)
  function A(d, wd) { return [[wr[0] - ux * d + nx * wd, wr[1] - uy * d + ny * wd], [wr[0] - ux * d - nx * wd, wr[1] - uy * d - ny * wd]]; }
  var a0 = A(-2, 7.8 * hs), a1 = A(70 * hs, 10.5 * hs), a2 = A(420, 12 * hs), s0 = A(130 * hs, 13.5 * hs), s1 = A(440, 15 * hs);
  var arm = '<path d="' + poly([a0[0], a1[0], a2[0], a2[1], a1[1], a0[1]]) + ' Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="' + poly([s0[0], s1[0], s1[1], s0[1]]) + ' Z" fill="#d79b8e" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + line([A(128 * hs, 13 * hs)[0], A(128 * hs, 13 * hs)[1]], "#b57a6e", 2);
  return arm + (window.PERSON ? PERSON.hand(wr, ang, "point", -1, hs, Object.assign({}, PERSON.colors)) : "");
}
return { cut: cut, dimples: dimples, smoothSkin: smoothSkin, sofa: sofa, estradiol: estradiol, scale: scale, phone: phone, tapHand: tapHand, line: line, shape: shape,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SKIN: SKIN, SKIND: SKIND, FAT: FAT, MUS: MUS } };
})();
