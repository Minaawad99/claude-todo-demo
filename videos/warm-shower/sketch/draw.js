/* «الدُّش الدافي» — the episode's own drawings (sketch style). Loaded before scenes.js; every function here only runs at
   draw time, so it uses the shared sketch helpers (f, G, T, N, R, C, P, clamp, lerp, ease, INK, ORANGE, BLUE, OLIVE…).
   Real shapes after the references in ../refs/SOURCES.md:
   - skinCut: the skin block cut open as in the Blausen «Components of the Integumentary System» plate (epidermis, dermis with
     its capillary loops, the cutaneous plexus: an artery and a vein side by side at the dermis–fat border, fat as round cells),
     in the isometric cut «طب إزاي؟» v20 uses for skin;
   - handArt: the arteries of the palm after Gray's Anatomy fig. 528 (radial and ulnar arteries at the wrist, the superficial
     palmar arch across the middle of the palm, common digital arteries to the finger webs, splitting into proper digital
     arteries along each finger), plus the fingertip shunts (arteriovenous anastomoses) that open in heat;
   - coreTemp: the evening fall of core body temperature (about 1 °C from the evening high to the night low, falling from
     about two hours before habitual sleep);
   - radiator: a car's down-flow radiator (top tank with the hot inlet, finned tubes, bottom tank to the pump). Panel units 640 × 786. */
var WS = (function () {
var RED = "#b8463a", REDL = "#d46a5a", VEIN = "#4a6f8a", VEINL = "#7f9db3",
    EPI = "#d9907d", EPID = "#c27a68", DER = "#efc4b4", DERD = "#e2ad9c", FAT = "#ecdcaa", FATL = "#d8c690",
    SKINC = "#e8b49a", SKINCD = "#cf9478", TILE = "#dfe6e3", TILED = "#b9c6c4", WATER = "#8fb3c7", STEAM = "#f6f2ea";
function now() { return window.__t || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function sm(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + sm(pts) + '" stroke="' + col + '" stroke-width="' + f(w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function tube(pts, w, col) { return line(pts, INK, w + 3.2) + line(pts, col, w); }   // a vessel: ink outline + fill
function mixc(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; k = clamp(k); return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), k)).toString(16)).slice(-2); }).join(""); }
// points spaced along a polyline (for blood cells running along a vessel): u 0..1
function along(pts, u) {
  var L = [0]; for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  var s = clamp(u) * L[L.length - 1]; for (var j = 1; j < pts.length; j++) if (s <= L[j]) { var k = (s - L[j - 1]) / ((L[j] - L[j - 1]) || 1); return [lerp(pts[j - 1][0], pts[j][0], k), lerp(pts[j - 1][1], pts[j][1], k)]; }
  return pts[pts.length - 1];
}
function cells(pts, n, speed, r, col, ph) { var s = ""; for (var i = 0; i < n; i++) { var p = along(pts, ((now() * speed + i / n + (ph || 0)) % 1 + 1) % 1); s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r) + '" ry="' + f(r * .7) + '" fill="' + col + '" stroke="' + INK + '" stroke-width=".9"/>'; } return s; }
// heat leaving a surface: orange squiggles that rise and fade (k = how strong)
function heatRise(x, y, w, k, n, ang) {
  if (k <= 0) return ""; n = n || 5; var s = "", a = (ang || 0) * Math.PI / 180;
  for (var i = 0; i < n; i++) {
    var u = (now() * .55 + i / n + rnd(i) * .3) % 1, bx = x - w / 2 + w * (i + .5) / n, d = 12 + u * 70;
    var px = bx + Math.sin(a) * d, py = y - Math.cos(a) * d;
    var tr = "translate(" + f(px) + " " + f(py) + ") rotate(" + f(ang || 0) + ")";
    s += G(tr, '<path d="M0 0 q7 -8 0 -16 t0 -16" stroke="' + ORANGE + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>', k * Math.sin(u * Math.PI));
  }
  return s;
}

// ── the skin block, cut open ──
// x0,y0 = top-left of the cut face, w its width. o.dil 0..1: the vessels widen (vasodilation) and fill with blood;
// o.flow: blood cells run; o.warm 0..1: the skin surface warms (orange tint) ; o.heatOut 0..1: heat leaves the surface;
// o.water: drops landing on the top; o.labels: leader labels; o.ava: show the shunt (artery → vein) open
function skinCut(x0, y0, w, o) {
  o = o || {}; var dx = 44, dy = -54, E = 22, D = 210, F = 120, s = "", dil = clamp(o.dil || 0), warm = clamp(o.warm || 0);
  var top = [[x0, y0], [x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + dx, y0 + dy]];
  var epi = mixc(EPI, "#df8a68", warm);
  s += '<path d="M' + top.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + mixc("#e7a490", "#e8946e", warm) + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var g = 1; g < 7; g++) s += line([[x0 + w * g / 7, y0], [x0 + w * g / 7 + dx, y0 + dy]], EPID, 1, ' opacity=".55"');   // skin creases
  // the right side face, darker
  s += '<path d="M' + f(x0 + w) + ' ' + f(y0) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy + E + D + F) + ' L' + f(x0 + w) + ' ' + f(y0 + E + D + F) + ' Z" fill="' + DERD + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + f(x0 + w) + ' ' + f(y0 + E + D) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy + E + D) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy + E + D + F) + ' L' + f(x0 + w) + ' ' + f(y0 + E + D + F) + ' Z" fill="' + FATL + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<path d="M' + f(x0 + w) + ' ' + f(y0) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy) + ' L' + f(x0 + w + dx) + ' ' + f(y0 + dy + E) + ' L' + f(x0 + w) + ' ' + f(y0 + E) + ' Z" fill="' + EPID + '" stroke="' + INK + '" stroke-width="1.6"/>';
  // cut face: epidermis (with the wavy dermal papillae under it), dermis, fat
  var wv = []; for (var i = 0; i <= 24; i++) wv.push([x0 + w * i / 24, y0 + E + 5 * Math.sin(i * Math.PI / 2)]);
  s += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(E + D + F) + '" fill="' + DER + '" stroke="none"/>';
  s += '<path d="M' + f(x0) + ' ' + f(y0) + ' H' + f(x0 + w) + ' V' + f(y0 + E) + ' ' + sm(wv.slice().reverse()).replace("M", "L") + ' Z" fill="' + epi + '" stroke="' + INK + '" stroke-width="1.4"/>';
  s += '<rect x="' + f(x0) + '" y="' + f(y0 + E + D) + '" width="' + f(w) + '" height="' + f(F) + '" fill="' + FAT + '" stroke="none"/>';
  for (var c = 0; c < 34; c++) { var cx = x0 + 12 + (c % 9) * (w - 24) / 8 + (Math.floor(c / 9) % 2) * 18, cy = y0 + E + D + 18 + Math.floor(c / 9) * 30; if (cx > x0 + w - 10) continue; s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="13" fill="' + FAT + '" stroke="' + FATL + '" stroke-width="1.6"/>'; }
  s += line([[x0, y0 + E + D], [x0 + w, y0 + E + D]], INK, 1.2, ' stroke-dasharray="5 5" opacity=".5"');
  // the cutaneous plexus: an artery (red) and a vein (blue) running across at the dermis–fat border
  var py = y0 + E + D - 14, aw = 9 + 7 * dil, vw = 10 + 7 * dil;
  var art = [[x0 - 4, py], [x0 + w * .3, py - 8], [x0 + w * .6, py + 4], [x0 + w + 4, py - 6]];
  var vei = [[x0 - 4, py + 22], [x0 + w * .3, py + 14], [x0 + w * .6, py + 26], [x0 + w + 4, py + 16]];
  // after Blausen: a deep plexus (artery + vein) at the dermis–fat border, a thin superficial plexus just under the
  // epidermis, wavy vessels climbing between them, and a capillary loop up into every dermal papilla
  var sy = y0 + E + 30, BR = [], br = "", acol = mixc(REDL, RED, dil), vcol = mixc(VEINL, VEIN, dil * .6), wa = 3 + 3.5 * dil, wl = 2.4 + 2.6 * dil;
  var sArt = [], sVei = [];
  for (var q = 0; q <= 12; q++) { sArt.push([x0 + w * q / 12, sy + 4 * Math.sin(q * 1.3)]); sVei.push([x0 + w * q / 12, sy + 12 + 4 * Math.sin(q * 1.3 + 1)]); }
  [.16, .5, .78].forEach(function (c, j) {
    var bx = x0 + w * c, ay = along(art, c)[1], vy = along(vei, c)[1];
    var up = [[bx - 8, ay], [bx - 20, lerp(ay, sy, .3)], [bx - 4, lerp(ay, sy, .55)], [bx - 18, lerp(ay, sy, .8)], [bx - 10, sy + 2]];
    var dn = [[bx + 12, sy + 12], [bx + 22, lerp(vy, sy, .75)], [bx + 8, lerp(vy, sy, .5)], [bx + 24, lerp(vy, sy, .25)], [bx + 12, vy]];
    BR.push(up, dn.slice().reverse());
    br += tube(dn, wa, vcol) + tube(up, wa, acol);
    var side = [[bx - 14, lerp(ay, sy, .55)], [bx - 44, lerp(ay, sy, .62)], [bx - 60, lerp(ay, sy, .52)]]; br += tube(side, wl, acol);   // a side branch to the hair and glands
  });
  for (var pi = 0; pi < 24; pi += 2) {   // capillary loops into the papillae (the crests of the wavy border)
    var px = x0 + w * (pi + 1) / 24, top = y0 + E - 1;
    var lp = [[px - 5, sy + 2], [px - 4, top + 6], [px, top], [px + 4, top + 6], [px + 5, sy + 12]];
    br += line(lp, INK, wl + 2.4) + line(lp.slice(0, 3), acol, wl) + line(lp.slice(2), vcol, wl);
  }
  br += tube(sVei, wl + .6, vcol) + tube(sArt, wl + .6, acol);
  // a hair follicle and a coiled sweat gland, as in the plate (muted: they are not the subject)
  var hx = x0 + w * .34, hb = y0 + E + D - 36;
  br += '<path d="M' + f(hx - 9) + ' ' + f(y0 + 2) + ' L' + f(hx - 14) + ' ' + f(hb - 10) + ' Q' + f(hx) + ' ' + f(hb + 22) + ' ' + f(hx + 14) + ' ' + f(hb - 10) + ' L' + f(hx + 9) + ' ' + f(y0 + 2) + ' Z" fill="#f2d3c6" stroke="' + INK + '" stroke-width="1.4"/>' +
        line([[hx, hb - 4], [hx, y0 - 70]], INK, 5.5) + line([[hx, hb - 4], [hx, y0 - 70]], "#6e4a33", 3) + '<ellipse cx="' + f(hx) + '" cy="' + f(hb - 6) + '" rx="9" ry="11" fill="#6e4a33" stroke="' + INK + '" stroke-width="1.4"/>' +
        '<path d="M' + f(hx + 10) + ' ' + f(y0 + 70) + ' q16 -4 18 10 q-2 14 -16 10 z" fill="#ecd690" stroke="' + INK + '" stroke-width="1.2"/>';
  var gx = x0 + w * .64, gy = y0 + E + D - 40;
  br += line([[gx, y0 + 4], [gx + 6, y0 + 50], [gx - 4, y0 + 100], [gx + 4, gy - 20]], "#9a8a6a", 2.2) + '<path d="M' + f(gx - 14) + ' ' + f(gy) + ' c0 -14 28 -14 28 0 c0 12 -28 12 -28 0 c0 -10 22 -10 22 0" fill="none" stroke="#9a8a6a" stroke-width="3"/>';
  BR.push(sArt);
  s += br + tube(vei, vw, VEIN) + tube(art, aw, RED);
  if (o.ava) {   // the shunt: a short, coiled vessel straight from the artery to the vein (in the skin of the hands and feet)
    var ax = x0 + w * .82, a1 = along(art, .82), v1 = along(vei, .82), k = clamp(o.ava);
    var coil = [[a1[0], a1[1]], [ax - 12, a1[1] - 16], [ax + 10, a1[1] - 26], [ax + 16, a1[1] - 8], [ax - 4, a1[1] + 2], [v1[0] + 6, v1[1]]];
    s += tube(coil, 3 + 6 * k, mixc("#c99a90", RED, k));
  }
  if (o.flow) {
    s += cells(art, 10, .35 + .25 * dil, 4 + 1.5 * dil, "#e8796a") + cells(vei, 9, .28 + .2 * dil, 4, "#9cb7cc");
    if (dil > .2) BR.forEach(function (q, j) { s += cells(q, 3, .45, 2.4 + 1.2 * dil, j % 2 ? "#9cb7cc" : "#e8796a", j * .17); });
  }
  if (o.water) {   // drops hitting the top of the block
    for (var dd = 0; dd < 9; dd++) { var u = (now() * 1.4 + dd / 9) % 1, xx = x0 + 30 + dd * (w - 20) / 9 + dx * .5, yy = y0 + dy * .5 - 220 + u * 220; s += '<path d="M' + f(xx) + ' ' + f(yy - 14) + ' L' + f(xx + 2) + ' ' + f(yy) + '" stroke="' + WATER + '" stroke-width="3.4" stroke-linecap="round" opacity="' + f(.8 * (1 - u * .4)) + '"/>'; }
  }
  if (o.heatOut) s += heatRise(x0 + w / 2 + dx / 2, y0 + dy / 2 - 6, w * .8, o.heatOut, 7);
  if (o.labels) {
    s += label(x0 + w * .12, y0 + E / 2 + 2, x0 + 30, y0 - 100, "الجلد", INK, o.labels, 22);
    s += label(x0 + w * .3, py - 8, x0 + w * .25, y0 + E + D + F + 50, "الأوعية", OLIVE, o.labels, 22);
  }
  return s;
}

// ── the palm and its arteries (Gray 528) ──
// x,y = the centre of the wrist crease; s scale. Palm up, fingers up, thumb on the viewer's left. o.k 0..1: the
// arteries widen and fill red; o.glow: the hand warms (orange tint + heat leaving the fingers); o.flow: cells run.
function handArt(x, y, s, o) {
  o = o || {}; var k = clamp(o.k || 0), gl = clamp(o.glow || 0), out = "";
  var X = function (p) { return [x + p[0] * s, y + p[1] * s]; }, M = function (pts) { return pts.map(X); };
  // fingers: [base x, base y, angle (deg from up), length, width]; index → little finger, then the thumb
  var FG = [[-58, -190, -9, 150, 40], [-14, -200, -2, 168, 41], [30, -194, 5, 156, 39], [70, -178, 13, 122, 34]];
  var skin = mixc(SKINC, "#ec9a76", gl), skinD = mixc(SKINCD, "#d47c58", gl);
  var shape = "";
  // the forearm stub and the palm
  shape += '<path d="' + sm(M([[-62, 150], [-58, 40], [-70, 0], [-92, -60], [-86, -140], [-76, -192], [-40, -206], [10, -212], [50, -206], [86, -186], [96, -120], [90, -40], [64, 20], [60, 150]])) + ' Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
  FG.forEach(function (q) {
    var a = q[2] * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux, b = [q[0], q[1] + 16], e = [q[0] + ux * q[3], q[1] + uy * q[3]], w = q[4] / 2;
    var pts = [[b[0] - nx * w, b[1] - ny * w], [e[0] - nx * w * .85 - ux * 10, e[1] - ny * w * .85 - uy * 10], [e[0], e[1]], [e[0] + nx * w * .85 - ux * 10, e[1] + ny * w * .85 - uy * 10], [b[0] + nx * w, b[1] + ny * w]];
    shape += '<path d="' + sm(M(pts)) + ' Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
    [.36, .66].forEach(function (c) { var m = [q[0] + ux * q[3] * c, q[1] + uy * q[3] * c]; shape += line(M([[m[0] - nx * w * .6, m[1] - ny * w * .6], [m[0] + nx * w * .6, m[1] + ny * w * .6]]), skinD, 1.6); });   // the finger creases
  });
  // the thumb, from the heel of the palm, out to the left
  shape += '<path d="' + sm(M([[-64, 20], [-104, -10], [-140, -56], [-160, -96], [-150, -110], [-128, -100], [-98, -70], [-80, -50], [-72, -10]])) + ' Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
  shape += line(M([[-62, 0], [-30, -40], [-10, -100], [-20, -150]]), skinD, 1.8) + line(M([[-82, -130], [-20, -140], [40, -134], [88, -146]]), skinD, 1.8) + line(M([[-86, -104], [-40, -100], [10, -112]]), skinD, 1.6);   // palm creases
  out += shape;
  // arteries
  var col = mixc("#c98d83", RED, k), w1 = (4 + 5 * k) * Math.max(.7, s), w2 = (2.6 + 3.4 * k) * Math.max(.7, s);
  var radial = [[-44, 150], [-48, 60], [-58, 10], [-78, -30]], ulnar = [[40, 150], [44, 60], [46, 0], [40, -40]];
  var arch = [[40, -40], [10, -62], [-30, -66], [-66, -52], [-78, -30]];   // superficial palmar arch (completed by the radial's palmar branch)
  var V = [];
  out += tube(M(radial), w1, col) + tube(M(ulnar), w1, col) + tube(M(arch), w1 * .85, col); V.push(radial, ulnar, arch);
  // common digital arteries to the webs, splitting into proper digitals along the fingers
  var webs = [[-36, -64, -36, -186], [8, -66, 8, -192], [48, -54, 50, -180]];
  webs.forEach(function (q, i) {
    var cd = [[q[0], q[1]], [q[2], q[3]]]; out += tube(M(cd), w2, col); V.push(cd);
    var lf = FG[i], rf = FG[i + 1];
    [[lf, 1], [rf, -1]].forEach(function (z) { var f2 = z[0], a = f2[2] * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), nx = -uy * z[1], ny = ux * z[1], wf = f2[4] * .32;
      var pd = [[q[2], q[3]], [f2[0] + nx * wf + ux * 40, f2[1] + ny * wf + uy * 40], [f2[0] + nx * wf + ux * (f2[3] - 18), f2[1] + ny * wf + uy * (f2[3] - 18)]]; out += tube(M(pd), w2 * .8, col); V.push(pd); });
  });
  var little = FG[3], la = little[2] * Math.PI / 180, lux = Math.sin(la), luy = -Math.cos(la);
  var pl = [[44, -10], [70, -90], [little[0] + 12 + lux * 40, little[1] + luy * 40], [little[0] + 12 + lux * (little[3] - 18), little[1] + luy * (little[3] - 18)]]; out += tube(M(pl), w2 * .8, col); V.push(pl);
  var pp = [[-58, 10], [-96, -40], [-130, -78], [-146, -98]]; out += tube(M(pp), w2 * .9, col); V.push(pp);   // the thumb's artery (princeps pollicis)
  if (o.flow) V.forEach(function (q, i) { out += cells(M(q), q.length > 3 ? 4 : 2, .5 + k * .4, (2.6 + 1.6 * k) * Math.max(.7, s), "#ef8b7a", i * .13); });
  if (gl > 0) FG.concat([[-150, -104, -60, 0, 30]]).forEach(function (q, i) { var a = q[2] * Math.PI / 180, e = X([q[0] + Math.sin(a) * q[3], q[1] - Math.cos(a) * q[3]]); out += heatRise(e[0], e[1] - 6, 30, gl, 2, q[2]); });
  return out;
}

// ── core body temperature through the evening and the night ──
// x,y = the graph's top-left, w,h its size. Hours 18:00 → 07:00 on x; 35.9 → 37.4 °C on y.
// o.k 0..1 how much of the curve is drawn; o.fast 0..1 the after-shower curve (falls sooner and faster); o.bed: the bedtime
// mark; o.drop: the «≈1°» bracket; o.fill: tint under the curve; o.dot: a dot running on the curve
var BED = 23, SHW = 21.5;
function tNorm(h) { return h < BED - 2 ? 37.2 : h < 4.5 + 24 ? 37.2 - 1.0 * ease((h - (BED - 2)) / (28.5 - (BED - 2))) : 36.2 + .9 * ease((h - 28.5) / 4); }
function tFast(h) { var b = h < SHW ? 0 : .28 * Math.sin(clamp((h - SHW) / .9) * Math.PI); return h < SHW ? tNorm(h) : lerp(tNorm(h), tNorm(h + 1.3), clamp((h - SHW - .3) / .7)) + b; }   // after the shower: a short warm bump, then the same fall about 1.3 h sooner
function coreTemp(x, y, w, h, o) {
  o = o || {}; var s = "", H0 = 18, H1 = 31, X = function (hh) { return x + (hh - H0) / (H1 - H0) * w; }, Y = function (c) { return y + (37.5 - c) / 1.6 * h; };
  s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
  for (var hh = 19; hh < H1; hh += 2) s += line([[X(hh), y], [X(hh), y + h]], "#d9cfb6", 1);
  [37, 36.5].forEach(function (c) { s += line([[x, Y(c)], [x + w, Y(c)]], "#d9cfb6", 1) + N(c.toFixed(1) + "°", x + 6, Y(c) - 6, 19, MUTE, "start"); });
  [[20, "8 م"], [24, "12"], [28, "4 ص"]].forEach(function (q) { s += T(q[1], X(q[0]), y + h + 30, 22, INK, 700); });
  // the night (bedtime → 7 am) hatched
  s += '<rect x="' + f(X(BED)) + '" y="' + f(y + 1) + '" width="' + f(X(H1) - X(BED) - 1) + '" height="' + f(h - 2) + '" fill="url(#hatch)" opacity=".5"/>';
  function curve(fn, k) { var d = ""; for (var q = H0; q <= H0 + (H1 - H0) * clamp(k); q += .1) d += (d ? " L" : "M") + f(X(q)) + " " + f(Y(fn(q))); return d; }
  var k = o.k == null ? 1 : o.k;
  if (o.fill) s += '<path d="' + curve(tNorm, k) + ' L' + f(X(H0 + (H1 - H0) * k)) + ' ' + f(y + h) + ' L' + f(x) + ' ' + f(y + h) + ' Z" fill="' + ORANGE + '" opacity="' + f(.12 * o.fill) + '"/>';
  s += '<path d="' + curve(tNorm, k) + '" stroke="' + (o.fast ? MUTE : ORANGE) + '" stroke-width="' + (o.fast ? 3 : 4.5) + '" fill="none" stroke-linecap="round"' + (o.fast ? ' stroke-dasharray="8 7"' : "") + '/>';
  if (o.fast) s += '<path d="' + curve(tFast, lerp((SHW - H0) / (H1 - H0), 1, o.fast)) + '" stroke="' + BLUE + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
  if (o.bed) s += G("", line([[X(BED), y - 6], [X(BED), y + h]], INK, 2, ' stroke-dasharray="4 5"') + bedIcon(X(BED), y - 30, .8), o.bed);
  if (o.drop) { var dk = clamp(o.drop), xa = X(30.2); s += measure(xa, Y(37.2), xa, Y(37.2) + (Y(36.2) - Y(37.2)) * dk, dk, "") + G("", N("≈1°", xa - 14, (Y(37.2) + Y(36.2)) / 2 + 8, 24, ORANGE, "end"), clamp(dk * 2 - 1)); }
  if (o.dot != null) { var q = H0 + (H1 - H0) * clamp(o.dot), fn = o.fast ? tFast : tNorm; s += C(X(q), Y(fn(q)), 7, o.fast ? BLUE : ORANGE, 2); }
  if (o.shower) s += G("", line([[X(SHW), y + h], [X(SHW), y - 6]], BLUE, 2, ' stroke-dasharray="4 5"') + showerIcon(X(SHW), y - 34, .75), o.shower);
  return s;
}
function TX(hh, x, w) { return x + (hh - 18) / 13 * w; }

// ── small icons ──
function bedIcon(x, y, s) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + s + ")", R(-40, -6, 80, 18, "#f4ecdb", 2.4, 3) + R(-44, -26, 8, 44, WOODC, 2.4, 2) + R(36, -14, 8, 32, WOODC, 2.4, 2) + '<ellipse cx="-22" cy="-12" rx="12" ry="7" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + R(-8, -14, 44, 10, BLUE, 2.4, 3)); }
var WOODC = "#a9784d";
function showerIcon(x, y, s) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + s + ")", line([[-30, -30], [10, -30], [10, -16]], INK, 4) + '<path d="M-6 -16 h32 l-6 12 h-20 z" fill="' + GREY + '" stroke="' + INK + '" stroke-width="2.4"/>' + line([[0, 2], [-6, 26]], WATER, 4) + line([[10, 2], [10, 28]], WATER, 4) + line([[20, 2], [26, 26]], WATER, 4)); }
// a thermometer: x,y the top of the tube, k 0..1 the column, col its colour
function thermo(x, y, hgt, k, col, sc) {
  sc = sc || 1; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + sc + ')">';
  s += '<rect x="-12" y="0" width="24" height="' + hgt + '" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><circle cx="0" cy="' + (hgt + 10) + '" r="20" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<rect x="-5" y="' + f(hgt - (hgt - 12) * clamp(k)) + '" width="10" height="' + f((hgt - 12) * clamp(k) + 14) + '" fill="' + col + '"/>';
  for (var i = 1; i < 6; i++) s += line([[12, hgt * i / 6], [4, hgt * i / 6]], INK, 1.6);
  return s + '</g>';
}
// a clock face; min = minutes to show as an arc from 12, k = how much of it; ticks when tick=true
function clockFace(x, y, r, min, k, col) {
  var s = C(x, y, r + 8, "#f4ecdb", 3) + C(x, y, r, "#fbf8f1", 2);
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; s += line([[x + Math.sin(a) * r * .82, y - Math.cos(a) * r * .82], [x + Math.sin(a) * r * .94, y - Math.cos(a) * r * .94]], INK, i % 3 ? 2 : 4); }
  function wedge(rr, mins, op) { if (mins <= 0) return ""; if (mins >= 59.9) return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rr) + '" fill="' + (col || ORANGE) + '" opacity="' + op + '"/>'; var e = mins / 60 * 2 * Math.PI;
    return '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 ' + (e > Math.PI ? 1 : 0) + ' 1 ' + f(x + Math.sin(e) * rr) + ' ' + f(y - Math.cos(e) * rr) + ' Z" fill="' + (col || ORANGE) + '" opacity="' + op + '"/>'; }
  if (min) { var mm = min * clamp(k); s += wedge(r * .7, Math.min(60, mm), .45) + wedge(r * .45, mm - 60, .8); }
  var m = (min || 0) * clamp(k), am = m / 60 * 2 * Math.PI, ah = (m / 60 / 12) * 2 * Math.PI;
  s += line([[x, y], [x + Math.sin(ah) * r * .45, y - Math.cos(ah) * r * .45]], INK, 6) + line([[x, y], [x + Math.sin(am) * r * .72, y - Math.cos(am) * r * .72]], INK, 4) + C(x, y, 6, INK, 0);
  return s;
}
// the brain (side view, as in «القيلولة»), col tint
function brain(x, y, sc, col) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + sc + ")", '<path d="M-40 10 C-50 -20 -30 -42 -6 -40 C10 -50 40 -40 44 -14 C56 4 44 28 22 30 L10 30 L8 44 L-6 44 L-6 30 C-30 32 -46 26 -40 10 Z" fill="' + (col || "#e3b6a8") + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-20 -20 q10 8 0 18 M10 -26 q-8 12 4 20 M24 4 q-12 4 -16 16 M-30 6 q12 -2 16 10" stroke="' + INK + '" stroke-width="1.8" fill="none"/>'); }
function moonIcon(x, y, r) { return '<path d="M' + f(x + r * .3) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(x + r) + ' ' + f(y + r * .35) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(x + r * .3) + ' ' + f(y - r) + ' Z" fill="#e9d48a" stroke="' + INK + '" stroke-width="2.4"/>'; }

// ── the bathroom: tiled wall, shower head on its pipe, water, steam ──
// x = the wall's left, fl = the floor line, w the width; o.on 0..1 water running; o.steam 0..1
function bathroom(x, fl, w, o) {
  o = o || {}; var s = "", top = fl - 560;
  s += '<rect x="' + f(x) + '" y="' + f(top) + '" width="' + f(w) + '" height="' + f(560) + '" fill="' + TILE + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var yy = top + 46; yy < fl; yy += 46) s += line([[x, yy], [x + w, yy]], TILED, 1.4);
  for (var r = 0; yy = top + r * 46, yy < fl; r++) for (var xx = x + (r % 2 ? 23 : 0); xx < x + w; xx += 46) s += line([[xx, yy], [xx, Math.min(fl, yy + 46)]], TILED, 1.4);
  s += '<rect x="' + f(x - 20) + '" y="' + f(fl) + '" width="' + f(w + 40) + '" height="34" fill="#d5d9d6" stroke="' + INK + '" stroke-width="2"/>';
  return s;
}
function showerHead(x, y, t, on, len) {   // the pipe from the wall, the head angled down, streams of water to y+len
  var s = line([[x + 90, y - 40], [x + 90, y - 20], [x + 20, y - 20]], INK, 9) + line([[x + 90, y - 40], [x + 90, y - 20], [x + 20, y - 20]], "#c9cdd0", 5);
  s += '<path d="M' + f(x - 34) + ' ' + f(y + 4) + ' L' + f(x + 30) + ' ' + f(y - 26) + ' L' + f(x + 40) + ' ' + f(y - 8) + ' L' + f(x - 20) + ' ' + f(y + 22) + ' Z" fill="#c9cdd0" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  if (on > 0) for (var i = 0; i < 9; i++) {
    var sx = x - 26 + i * 7, sy = y + 18 - i * 3.6, ex = sx - 40 + i * 6, ey = y + len;
    for (var j = 0; j < 4; j++) { var u = (t * 1.6 + j / 4 + rnd(i) * .5) % 1, px = lerp(sx, ex, u), py = lerp(sy, ey, u); s += '<path d="M' + f(px) + ' ' + f(py) + ' l' + f((ex - sx) * .05) + ' ' + f((ey - sy) * .05) + '" stroke="' + WATER + '" stroke-width="3" stroke-linecap="round" opacity="' + f(on * .9) + '"/>'; }
  }
  return s;
}
function steam(x, y, w, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 6; i++) { var u = (t * .18 + i / 6) % 1, cx = x - w / 2 + (i + .5) * w / 6 + 14 * Math.sin(t * .8 + i), cy = y - u * 160; s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(26 + 22 * u) + '" ry="' + f(14 + 10 * u) + '" fill="' + STEAM + '" opacity="' + f(k * .55 * Math.sin(u * Math.PI)) + '"/>'; } return s; }

// ── a bed in profile (head to the right), seen from the side: frame, mattress, pillow, blanket drawn over the sleeper ──
function bedSide(x, fl, w) { var top = fl - 104; return R(x, top - 4, 14, 108, WOODC, 2.4, 3) + R(x + w - 14, top - 64, 14, 168, WOODC, 2.4, 3) + R(x + 6, top + 40, w - 12, 22, "#8f6440", 2.4, 2) + R(x + 10, top, w - 20, 42, "#f4ecdb", 2.4, 8); }
function blanket(x, y, w, h) { return '<path d="M' + f(x) + ' ' + f(y + 8) + ' Q' + f(x + w * .3) + ' ' + f(y - 6) + ' ' + f(x + w * .6) + ' ' + f(y + 2) + ' T' + f(x + w) + ' ' + f(y) + ' L' + f(x + w + 6) + ' ' + f(y + h) + ' L' + f(x - 6) + ' ' + f(y + h) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2.4"/>' + line([[x + w * .25, y + 10], [x + w * .3, y + h - 6]], "#3b5a70", 2) + line([[x + w * .62, y + 8], [x + w * .66, y + h - 6]], "#3b5a70", 2); }

// ── the car radiator (front view, down-flow): hot coolant in at the top tank, down the finned tubes, out of the bottom
// tank; air blows through the fins and carries the heat away. x,y = centre; k 0..1 flow; o.air: air arrows
function radiator(x, y, sc, t, o) {
  o = o || {}; var s = "", W = 300, H = 300, l = x - W / 2, tp = y - H / 2, n = 11;
  s += R(l - 10, tp - 44, W + 20, 46, "#7d7f84", 2.6, 8);                               // top tank
  s += R(l - 10, tp + H - 2, W + 20, 46, "#7d7f84", 2.6, 8);                            // bottom tank
  s += R(l, tp, W, H, "#b9bcc0", 2.4);                                                   // the core
  for (var i = 0; i < n; i++) {   // tubes, with zig-zag fins between them
    var tx = l + 10 + i * (W - 20) / (n - 1);
    s += R(tx - 5, tp, 10, H, "#9ea2a7", 1.6);
    if (i < n - 1) { var fx = tx + 5, fw = (W - 20) / (n - 1) - 10, d = "M" + f(fx) + " " + f(tp); for (var z = 0; z < H; z += 8) d += " L" + f(fx + ((z / 8) % 2 ? 0 : fw)) + " " + f(tp + z + 8); s += '<path d="' + d + '" stroke="#6f7378" stroke-width="1.2" fill="none"/>'; }
    // coolant running down each tube: orange at the top, blue at the bottom
    if (o.flow) for (var j = 0; j < 4; j++) { var u = (t * .45 + j / 4 + i * .07) % 1; s += '<rect x="' + f(tx - 3) + '" y="' + f(tp + u * (H - 14)) + '" width="6" height="14" rx="3" fill="' + mixc(ORANGE, BLUE, u) + '"/>'; }
  }
  // hoses: hot in (top left), cool out (bottom right)
  s += tube([[l - 90, tp - 70], [l - 40, tp - 30], [l - 8, tp - 22]], 22, ORANGE) + tube([[l + W + 8, tp + H + 22], [l + W + 50, tp + H + 40], [l + W + 90, tp + H + 80]], 22, BLUE);
  s += R(l + W * .45, tp - 66, 34, 24, "#7d7f84", 2.4, 4);                              // the cap
  if (o.air) for (var a = 0; a < 5; a++) { var u2 = (t * .8 + a / 5) % 1, ay = tp + 30 + a * (H - 60) / 4; s += G("", wave(l - 150 + u2 * 60, ay, l - 30 + u2 * 60, ay, t, BLUE, 5, 26, 1, 3.4), Math.sin(u2 * Math.PI) * o.air); }
  if (o.heat) s += heatRise(x + 20, tp - 70, W * .9, o.heat, 6);
  return G(sc === 1 ? "" : "translate(" + f(x * (1 - sc)) + " " + f(y * (1 - sc)) + ") scale(" + sc + ")", s);
}

// ── the study funnel: a pile of papers, a funnel, 17 out at the bottom ──
function paperSheet(x, y, r, col) { return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(r) + ")", '<rect x="-16" y="-21" width="32" height="42" fill="' + (col || "#fbf8f1") + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-10 -12 h20 M-10 -5 h20 M-10 2 h14 M-10 9 h18" stroke="' + MUTE + '" stroke-width="1.6"/>'); }
function funnel(x, y, k1, k2, t) {
  var s = "", n = 34;
  for (var i = 0; i < n; i++) { var u = clamp(k1 * 1.3 - i / n * .3); if (u <= 0) continue; s += G("", paperSheet(x - 150 + (i % 9) * 37 + (Math.floor(i / 9) % 2) * 16, y - 190 + Math.floor(i / 9) * 22 - 30 * (1 - u), (rnd(i) - .5) * 30), u); }
  s += '<path d="M' + f(x - 190) + ' ' + f(y - 80) + ' L' + f(x + 190) + ' ' + f(y - 80) + ' L' + f(x + 30) + ' ' + f(y + 60) + ' L' + f(x + 30) + ' ' + f(y + 110) + ' L' + f(x - 30) + ' ' + f(y + 110) + ' L' + f(x - 30) + ' ' + f(y + 60) + ' Z" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  s += '<ellipse cx="' + f(x) + '" cy="' + f(y - 80) + '" rx="190" ry="20" fill="#c9bb98" stroke="' + INK + '" stroke-width="2.4"/>';
  if (k2 > 0) for (var j = 0; j < 17; j++) { var v = clamp(k2 * 1.5 - j / 17 * .5); if (v <= 0) continue; var col = j % 6, row = Math.floor(j / 6); s += G("", paperSheet(x - 125 + col * 50, y + 170 + row * 52 - 40 * (1 - v), 0, "#f3d9b8"), v); }
  return s;
}

return { skinCut: skinCut, handArt: handArt, coreTemp: coreTemp, TX: TX, tNorm: tNorm, bedIcon: bedIcon, showerIcon: showerIcon, thermo: thermo, clockFace: clockFace,
  brain: brain, moonIcon: moonIcon, bathroom: bathroom, showerHead: showerHead, steam: steam, bedSide: bedSide, blanket: blanket, radiator: radiator,
  funnel: funnel, heatRise: heatRise, line: line, tube: tube, cells: cells, mixc: mixc, RED: RED, WATER: WATER };
})();
