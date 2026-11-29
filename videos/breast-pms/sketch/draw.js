/* «وجع الصدر قبل الدورة» — the episode's own drawings (sketch style, the layout of «اللولب» / «القشرة»).
   Real anatomy, drawn after the sagittal breast section in ../refs/SOURCES.md: ribs and intercostal muscle, pectoralis
   major, the retromammary fat, 15–20 lobes each a branching lactiferous duct ending in grape-like lobules (acini), the
   lactiferous sinuses behind the nipple, the suspensory (Cooper's) ligaments from the pectoral fascia to the skin,
   subcutaneous fat, and the 4th intercostal nerve's branches running to the nipple. Panel units: 640 × 786. */
var BZ = (function () {
var BREASTS = 0;
var INK = "#3a2a1e", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", CREAM = "#fbf8f1";
var SKIN = "#e9b8a0", SKIND = "#d49a80", AREOLA = "#b9705e", FAT = "#f1dfa8", FATL = "#e0c98a", GLAND = "#e58f86", GLANDD = "#c96d66",
    DUCT = "#d9776f", MUSC = "#c45a4c", MUSCL = "#d9786a", RIB = "#f3ecdc", RIBD = "#d8ccb2", LIG = "#f7efe2", NERVE = "#e7b93c",
    WATER = "#7fb1d3", WATERD = "#4a6f8a";
function f(n) { return (+n).toFixed(1); }
function lerp(a, b, k) { return a + (b - a) * k; }
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), Math.max(0, Math.min(1, k)))).toString(16)).slice(-2); }).join(""); }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '"' + (ex || "") + '/>'; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function txt(x, y, s, size, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }
// a leader-line label: dot, line, the word in a coloured chip (as in «اللولب»)
function tag(x, y, s, col, side, dy) {
  col = col || INK; side = side || 1; dy = dy == null ? -34 : dy; var tx = x + side * 60, ty = y + dy, w = s.length * 12.5 + 24;
  return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + INK + '"/>' + line([[x, y], [tx, ty]], INK, 1.6) +
    '<rect x="' + f(side > 0 ? tx : tx - w) + '" y="' + f(ty - 17) + '" width="' + f(w) + '" height="34" rx="6" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    txt(side > 0 ? tx + w / 2 : tx - w / 2, ty + 7, s, 19, CREAM);
}
// a word in a box with no leader (a chip at the top of a panel)
function chip(x, y, s, col, size) { size = size || 22; var w = s.length * size * .55 + 30; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - size * .95) + '" width="' + f(w) + '" height="' + f(size * 1.6) + '" rx="6" fill="' + (col || CREAM) + '" stroke="' + INK + '" stroke-width="2"/>' + txt(x, y + size * .25, s, size, col ? CREAM : ORANGE); }

/* The breast in a side cut (sagittal), facing right. x0,y0: where the chest wall meets the top of the breast; s: scale.
   o.swell 0..1: the premenstrual state (lobules bigger, water between them, ligaments and nerves taut, skin pushed out)
   o.labels: the names on leader lines; o.hi: which part is lit ("gland" | "duct" | "fat" | "nerve" | "lig")
   Returns {svg, nipple:[x,y], lob:[x,y] a lobule to magnify}. */
function breast(x0, y0, s, o) {
  o = o || {}; var k = o.swell || 0, g = "", t = now();
  var T = function (p) { return [x0 + p[0] * s, y0 + p[1] * s]; };
  var bulge = 1 + .12 * k, cid = 'bc' + (++BREASTS);
  // the outline of the mound: from the collarbone line down, out to the nipple, back under to the fold
  var prof = function (u) {             // u 0..1 top→bottom along the wall; returns the skin x at that height
    var yy = u * 470, c = 250; var d = Math.max(0, 1 - Math.pow((yy - 290) / 220, 2)); return [ (40 + 255 * Math.pow(d, .62)) * (1 + (bulge - 1) * d), yy ];
  };
  var skin = []; for (var i = 0; i <= 24; i++) skin.push(prof(i / 24));
  // chest wall: ribs (cross-sections), intercostal muscle between, pectoralis major in front
  var wall = shape([[-90, -60], [10, -60], [22, 120], [24, 300], [16, 470], [10, 560], [-90, 560]].map(T), MUSCL, 2.4);
  g += '<g>' + shape([[-90, -60], [-14, -60], [-6, 120], [-4, 300], [-10, 470], [-16, 560], [-90, 560]].map(T), "#e8d6bd", 2.2);
  for (var r = 0; r < 5; r++) { var ry = 20 + r * 112; g += '<ellipse cx="' + f(T([-44, ry])[0]) + '" cy="' + f(T([-44, ry])[1]) + '" rx="' + f(26 * s) + '" ry="' + f(36 * s) + '" fill="' + RIB + '" stroke="' + INK + '" stroke-width="2"/>' + '<ellipse cx="' + f(T([-44, ry])[0]) + '" cy="' + f(T([-44, ry])[1]) + '" rx="' + f(14 * s) + '" ry="' + f(22 * s) + '" fill="' + RIBD + '"/>'; }
  g += '</g>';
  // pectoralis major: a band of muscle over the ribs, with fibre lines
  var pec = [[-6, -60], [26, -60], [42, 100], [46, 260], [38, 400], [22, 470], [-4, 470]];
  g += shape(pec.map(T), MUSC, 2.4);
  for (var m = 0; m < 9; m++) { var yy = -40 + m * 56; g += line([T([2, yy]), T([34, yy + 18])], MUSCL, 2); }
  // the skin and subcutaneous fat: the whole mound filled with fat first
  var mound = [[24, -40]].concat(skin.map(function (p) { return [p[0] + 0, p[1]]; })).concat([[30, 500], [24, 470]]);
  // nipple and areola at the most forward point
  var tip = prof(290 / 470); var N = [tip[0] + 22 * bulge, 290];
  var outer = mound.slice(); outer.splice(Math.round(24 * 290 / 470) + 1, 0, [tip[0] + 6, 262], [N[0], 278], [N[0] + 2, 296], [tip[0] + 6, 316]);
  g += shape(outer.map(T), FAT, 2.6);
  // fat lobules: soft yellow cells
  for (var j = 0; j < 46; j++) { var u = rnd(j * 2.3), v = rnd(j * 5.1 + 1); var yy2 = 30 + u * 430, px = prof(yy2 / 470)[0]; var xx = 60 + v * (px - 80); if (xx > px - 16) continue; g += circ(T([xx, yy2])[0], T([xx, yy2])[1], (9 + rnd(j) * 9) * s, "none", 1.2, ' stroke="' + FATL + '"'); }
  // the retromammary fat line and the pectoral fascia
  g += line([[50, -30], [58, 120], [60, 300], [54, 470]].map(T), FATL, 3);
  // Cooper's ligaments: thin pale bands from the fascia out to the skin, taut when swollen
  var ligs = [.12, .3, .5, .7, .86];
  ligs.forEach(function (u, i) {
    var a = [56, 40 + u * 400], sk = prof((40 + u * 400 + (u - .5) * 70) / 470), b = [sk[0] - 6, 40 + u * 400 + (u - .5) * 70];
    var bend = (1 - k) * 18 * (i % 2 ? 1 : -1);
    var mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + bend];
    g += line([a, mid, b].map(T), INK, 5.2 * s) + line([a, mid, b].map(T), o.hi === "lig" ? mix(LIG, ORANGE, .55) : LIG, 3 * s);
  });
  // the gland: 5 lobes, each a duct from the nipple back to grape clusters (kept inside the skin)
  g += '<clipPath id="' + cid + '"><path d="' + P(outer.map(T)) + ' Z"/></clipPath><g clip-path="url(#' + cid + ')">';
  var lobes = [[-.62, 130], [-.32, 200], [0, 290], [.3, 380], [.6, 440]];
  var hiG = o.hi === "gland", hiD = o.hi === "duct";
  lobes.forEach(function (L, li) {
    var ex = 150 - Math.abs(L[0]) * 40, ey = L[1];                       // where the lobe's tree sits (deep end)
    var sin = [N[0] - 40, 290 + L[0] * 18];                               // lactiferous sinus behind the nipple
    var trunk = [[N[0] - 8, 290 + L[0] * 6], sin, [lerp(sin[0], ex, .5), lerp(sin[1], ey, .55)], [ex + 20, ey]];
    g += line(trunk.map(T), INK, 7 * s) + line(trunk.map(T), hiD ? ORANGE : DUCT, 4.2 * s);
    g += '<ellipse cx="' + f(T(sin)[0]) + '" cy="' + f(T(sin)[1]) + '" rx="' + f(9 * s) + '" ry="' + f(5 * s) + '" fill="' + (hiD ? ORANGE : DUCT) + '" stroke="' + INK + '" stroke-width="1.4"/>';
    // three branches, each ending in a lobule (a bunch of acini)
    // lobules sit all along the lobe, from deep near the wall to halfway to the nipple (as in the sagittal section)
    [[-1, -34], [1, -30], [-.8, 50], [.9, 70], [-.6, 125]].forEach(function (bq, bi) {
      var end = [ex + bq[1], ey + bq[0] * 34 * (1 - Math.max(0, bq[1]) / 260) + (ey - 290) * Math.max(0, bq[1]) / 400];
      g += line([[ex + 20, ey], [lerp(ex + 20, end[0], .5), lerp(ey, end[1], .5) + 4], end].map(T), INK, 5 * s) + line([[ex + 20, ey], [lerp(ex + 20, end[0], .5), lerp(ey, end[1], .5) + 4], end].map(T), hiD ? ORANGE : DUCT, 2.8 * s);
      var n = 6, R = (6.5 + 4.5 * k) * s, sp = 9.5 + 4.5 * k;
      for (var a = 0; a < n; a++) {
        var an = a / n * Math.PI * 2 + li, pr = a === 0 ? 0 : sp;
        var cx = end[0] - 10 + Math.cos(an) * pr * .8, cy = end[1] + Math.sin(an) * pr;
        var breathe = k > 0 ? 1 + .04 * Math.sin(t * 2.2 + li + a) * k : 1;
        g += circ(T([cx, cy])[0], T([cx, cy])[1], R * breathe, hiG ? mix(GLAND, ORANGE, .45) : GLAND, 1.5);
        g += '<circle cx="' + f(T([cx, cy])[0] - R * .3) + '" cy="' + f(T([cx, cy])[1] - R * .3) + '" r="' + f(R * .28) + '" fill="#f5c3bb"/>';
      }
    });
  });
  g += '</g>';
  // water between the lobules when swollen: small blue drops, drifting in slowly
  if (k > 0) for (var w = 0; w < Math.round(34 * k); w++) {
    var yy3 = 80 + rnd(w * 7.7) * 380, px3 = prof(yy3 / 470)[0], xx3 = 70 + rnd(w * 3.3 + 2) * (px3 - 100);
    var bob = 2 * Math.sin(t * 1.6 + w);
    g += '<path d="M' + f(T([xx3, yy3 + bob])[0]) + ' ' + f(T([xx3, yy3 + bob])[1] - 7 * s) + ' q' + f(5 * s) + ' ' + f(7 * s) + ' 0 ' + f(11 * s) + ' q' + f(-5 * s) + ' ' + f(-4 * s) + ' 0 ' + f(-11 * s) + 'z" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="1"/>';
  }
  // the nerves: branches of the 4th intercostal nerve, from the chest wall to the nipple
  var nv = [[-30, 300], [30, 312], [120, 318], [220, 302], [N[0] - 14, 292]];
  var nv2 = [[30, 312], [110, 360], [200, 390]], nv3 = [[60, 230], [150, 240], [230, 270]];
  [nv, nv2, nv3].forEach(function (q) { g += line(q.map(T), INK, 5 * s) + line(q.map(T), o.hi === "nerve" ? mix(NERVE, ORANGE, .4 + .3 * Math.sin(t * 6)) : NERVE, 2.8 * s); });
  if (o.hi === "nerve" && k > 0) [[205, 300], [195, 390], [228, 270]].forEach(function (p, i) { var c = T(p), a = .6 + .4 * Math.sin(t * 5 + i * 2); for (var z = 0; z < 5; z++) { var an = z * 1.26 + i; g += line([[c[0] + Math.cos(an) * 10 * s, c[1] + Math.sin(an) * 10 * s], [c[0] + Math.cos(an) * 28 * s * a, c[1] + Math.sin(an) * 28 * s * a]], ORANGE, 4); } });
  // areola and nipple on top
  g += shape([[tip[0] + 2, 258], [N[0] - 4, 270], [N[0] + 4, 290], [N[0] - 4, 310], [tip[0] + 2, 322]].map(T), AREOLA, 2.4);
  // the skin line over everything (a thin darker edge inside the outline)
  g += '<path d="' + P(outer.map(T)) + '" fill="none" stroke="' + SKIND + '" stroke-width="' + f(7 * s) + '" stroke-opacity=".55" transform="translate(' + f(-3.5 * s) + ' 0)"/>' + '<path d="' + P(outer.map(T)) + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  if (k > 0 && o.press) { /* skin stretch marks: little arrows pushing out */ [[.42, 1], [.7, 1]].forEach(function (q) { var p = prof(q[0]); var a0 = T([p[0] + 14, p[1]]), a1 = T([p[0] + 40, p[1]]); g += line([a0, a1], ORANGE, 3) + line([[a1[0] - 8, a1[1] - 7], a1, [a1[0] - 8, a1[1] + 7]], ORANGE, 3); }); }
  if (o.labels) {
    var L1 = lobes[1], E1 = [150 - Math.abs(L1[0]) * 40 - 44, L1[1] - 40];
    g += tag(T(E1)[0], T(E1)[1], "غدد اللبن", ORANGE, 1, -60) + tag(T([N[0] - 70, 296])[0], T([N[0] - 70, 296])[1], "مواسير", "#b8463a", 1, 70) +
      tag(T([200, 470])[0], T([200, 470])[1], "دهون", OLIVE, 1, 40) + tag(T([228, 270])[0], T([228, 270])[1], "أعصاب", "#b08a1e", 1, -58) +
      tag(T([30, 0])[0], T([30, 0])[1], "عضلة الصدر", MUSC, 1, -30);
  }
  var lb = lobes[2]; return { svg: g, nipple: T(N), lob: T([150 - 34 - 10, lb[1] - 40]), T: T };
}

// one lobule, magnified: the acini (milk sacs) around a duct; o.swell: bigger, water seeping in between
function lobule(cx, cy, r, o) {
  o = o || {}; var k = o.swell || 0, g = "", t = now();
  g += line([[cx + r * .95, cy + r * .2], [cx + r * .35, cy + r * .05], [cx, cy]], INK, 12) + line([[cx + r * .95, cy + r * .2], [cx + r * .35, cy + r * .05], [cx, cy]], DUCT, 8);
  var n = 9, R = r * (.2 + .06 * k);
  for (var a = 0; a < n; a++) {
    var an = a / n * Math.PI * 2, pr = r * (.42 + .06 * k), x = cx - r * .1 + Math.cos(an) * pr, y = cy + Math.sin(an) * pr * .9;
    g += line([[cx, cy], [x, y]], INK, 7) + line([[cx, cy], [x, y]], DUCT, 4);
    var br = 1 + .03 * k * Math.sin(t * 2 + a);
    g += circ(x, y, R * br, GLAND, 2.2) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(R * .45 * br) + '" fill="' + GLANDD + '" opacity=".55"/>' + '<circle cx="' + f(x - R * .35) + '" cy="' + f(y - R * .35) + '" r="' + f(R * .2) + '" fill="#f7cfc8"/>';
  }
  if (k > 0) for (var w = 0; w < Math.round(16 * k); w++) {
    var an2 = rnd(w * 4.1) * Math.PI * 2, rr = r * (.15 + rnd(w * 9.3) * .8), drift = ((t * .25 + rnd(w)) % 1);
    var x2 = cx + Math.cos(an2) * rr * (1.3 - .3 * drift), y2 = cy + Math.sin(an2) * rr * (1.3 - .3 * drift);
    g += '<path d="M' + f(x2) + ' ' + f(y2 - 8) + ' q6 8 0 13 q-6 -5 0 -13z" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="1.2"/>';
  }
  return g;
}

// a magnifier circle (as in «اللولب» / «القشرة»): content clipped to a circle, a ring, and a cone back to the source point
function inset(id, cx, cy, r, from, inner, col) {
  col = col || ORANGE; var g = "";
  if (from) { var a = Math.atan2(cy - from[1], cx - from[0]), p1 = [cx + Math.cos(a + 1.75) * r, cy + Math.sin(a + 1.75) * r], p2 = [cx + Math.cos(a - 1.75) * r, cy + Math.sin(a - 1.75) * r]; g += '<path d="M' + f(from[0]) + ' ' + f(from[1]) + ' L' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + ' Z" fill="' + col + '" opacity=".12"/>' + circ(from[0], from[1], 12, "none", 2.4, ' stroke="' + col + '"'); }
  return g + '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#f7e2d6"/><g clip-path="url(#' + id + ')">' + inner + '</g>' + circ(cx, cy, r, "none", 7, ' stroke="' + INK + '"') + circ(cx, cy, r - 2, "none", 3.5, ' stroke="' + col + '"');
}

// the 28-day cycle: a strip of days, the two hormone curves, ovulation marked; o.upto: days shown (0..28), o.preg: progesterone stays high
function cycle(x, y, w, h, o) {
  o = o || {}; var g = "", upto = o.upto == null ? 28 : o.upto, dx = w / 28;
  g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var d = 0; d < 28; d++) { var c = d < 5 ? "#c9605a" : d === 13 ? "#e7b93c" : "#efe6d2"; g += '<rect x="' + f(x + d * dx + 2) + '" y="' + f(y + h - 30) + '" width="' + f(dx - 4) + '" height="22" rx="3" fill="' + c + '" stroke="' + INK + '" stroke-width="1"' + (d >= upto ? ' opacity=".25"' : '') + '/>'; }
  var base = y + h - 44, top = y + 30, H = base - top;
  var E = function (d) { return .18 + .72 * Math.exp(-Math.pow((d - 12.5) / 2.6, 2)) + .32 * Math.exp(-Math.pow((d - 21) / 3.5, 2)); };
  var Pg = function (d) { return o.preg && d > 14 ? .08 + .84 * Math.min(1, (d - 14) / 6) : .06 + .86 * Math.exp(-Math.pow((d - 21) / 3.6, 2)); };
  var curve = function (fn) { var pts = []; for (var d = 0; d <= upto; d += .5) pts.push([x + d * dx + dx / 2 - dx / 2, base - fn(d) * H]); return pts; };
  if (upto > 0) {
    if (!o.only || o.only === "e") g += line(curve(E), INK, 7) + line(curve(E), BLUE, 4.5);
    if (!o.only || o.only === "p") g += line(curve(Pg), INK, 8) + line(curve(Pg), ORANGE, 5.5);
  }
  if (upto >= 14) g += '<path d="M' + f(x + 13.5 * dx) + ' ' + f(y + h - 34) + ' l6 -12 l6 12z" fill="#e7b93c" stroke="' + INK + '" stroke-width="1.4"/>';
  return g;
}

// a kitchen sponge, side view; k 0 dry (thin, pale) .. 1 soaked (thick, darker, drops)
function sponge(x, y, w, k) {
  var h = w * (.32 + .22 * k), g = "", t = now(), col = mix("#e8c64a", "#c9a32d", k);
  g += shape([[x, y], [x + w, y - 4], [x + w + 6, y - h], [x + 4, y - h - 6]], col, 2.6);
  g += shape([[x + 4, y - h - 6], [x + w + 6, y - h], [x + w + 2, y - h - 18], [x + 2, y - h - 22]], "#4f7a56", 2.4);
  for (var i = 0; i < 26; i++) { var px = x + 12 + rnd(i + w) * (w - 24), py = y - 8 - rnd(i * 3 + w) * (h - 20); g += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(3 + rnd(i) * 4) + '" ry="' + f(2 + rnd(i * 2) * 3) + '" fill="' + mix(col, "#8a6a18", .45) + '"/>'; }
  if (k > .3) for (var j = 0; j < 4; j++) { var ph = ((t * .7 + j * .25) % 1); g += '<path d="M' + f(x + 30 + j * (w - 60) / 3) + ' ' + f(y + 6 + ph * 40) + ' q6 8 0 13 q-6 -5 0 -13z" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="1.2" opacity="' + f(1 - ph) + '"/>'; }
  return g;
}

// a bra, front (for the hook and the symptom card); tight: the band digs in, red marks
function bra(cx, cy, s, tight) {
  var g = "", T = function (p) { return [cx + p[0] * s, cy + p[1] * s]; };
  g += line([[-120, -6], [-62, 10], [0, 4], [62, 10], [120, -6]].map(T), INK, 14 * s) + line([[-120, -6], [-62, 10], [0, 4], [62, 10], [120, -6]].map(T), "#d98c96", 9 * s);
  [-1, 1].forEach(function (sd) { g += shape([[sd * 6, 4], [sd * 20, -40], [sd * 52, -62], [sd * 92, -46], [sd * 112, -6], [sd * 62, 12]].map(T), "#e8a3ac", 2.4) + line([[sd * 52, -62], [sd * 66, -120]].map(T), INK, 6 * s) + line([[sd * 52, -62], [sd * 66, -120]].map(T), "#d98c96", 3 * s); });
  if (tight) [[-1, 1]].concat([[1, 1]]).forEach(function (q) { var p = T([q[0] * 126, -6]); for (var z = 0; z < 3; z++) g += line([[p[0] + q[0] * 6, p[1] - 14 + z * 12], [p[0] + q[0] * 22, p[1] - 18 + z * 12]], ORANGE, 3); });
  return g;
}

// a framed icon card with a word under it (the symptom cards of «اللولب»)
function card(x, y, w, inner, word, col) {
  return '<rect x="' + f(x + 5) + '" y="' + f(y + 5) + '" width="' + f(w) + '" height="' + f(w) + '" rx="10" fill="' + INK + '" opacity=".18"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(w) + '" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6"/>' + inner + txt(x + w / 2, y + w + 36, word, 24, col || INK);
}

// the phone of the link line: avatar, «إيه الحكاية؟», the orange «اللينك» button, a 3×3 grid; press 0..1 the finger taps
function phone(cx, cy, s, press) {
  var g = "", w = 250 * s, h = 470 * s, x = cx - w / 2, y = cy - h / 2;
  g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(34 * s) + '" fill="#2f2b2a" stroke="' + INK + '" stroke-width="3"/>';
  g += '<rect x="' + f(x + 12 * s) + '" y="' + f(y + 14 * s) + '" width="' + f(w - 24 * s) + '" height="' + f(h - 28 * s) + '" rx="' + f(24 * s) + '" fill="' + CREAM + '"/>';
  g += circ(cx, y + 80 * s, 34 * s, "#e7a38f", 2.4) + txt(cx, y + 148 * s, "إيه الحكاية؟", 22 * s, INK);
  g += '<rect x="' + f(cx - 70 * s) + '" y="' + f(y + 160 * s) + '" width="' + f(140 * s) + '" height="' + f(8 * s) + '" rx="4" fill="#d9ccb0"/><rect x="' + f(cx - 50 * s) + '" y="' + f(y + 176 * s) + '" width="' + f(100 * s) + '" height="' + f(8 * s) + '" rx="4" fill="#d9ccb0"/>';
  var pr = press || 0, bs = 1 - .06 * Math.sin(Math.min(1, pr) * Math.PI);
  g += '<g transform="translate(' + f(cx) + ' ' + f(y + 218 * s) + ') scale(' + f(bs) + ')"><rect x="' + f(-74 * s) + '" y="' + f(-20 * s) + '" width="' + f(148 * s) + '" height="' + f(40 * s) + '" rx="' + f(20 * s) + '" fill="' + (pr > .5 ? "#a3452a" : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>' + txt(10 * s, 8 * s, "اللينك", 20 * s, CREAM) + '<g transform="translate(' + f(-34 * s) + ' ' + f(-1 * s) + ') rotate(-45)"><rect x="' + f(-9 * s) + '" y="' + f(-4 * s) + '" width="' + f(12 * s) + '" height="' + f(8 * s) + '" rx="' + f(4 * s) + '" fill="none" stroke="' + CREAM + '" stroke-width="2.4"/><rect x="' + f(-3 * s) + '" y="' + f(-4 * s) + '" width="' + f(12 * s) + '" height="' + f(8 * s) + '" rx="' + f(4 * s) + '" fill="none" stroke="' + CREAM + '" stroke-width="2.4"/></g></g>';
  for (var i = 0; i < 9; i++) { var gx = cx - 90 * s + (i % 3) * 62 * s, gy = y + 262 * s + Math.floor(i / 3) * 62 * s; g += '<rect x="' + f(gx) + '" y="' + f(gy) + '" width="' + f(56 * s) + '" height="' + f(56 * s) + '" rx="4" fill="#ddd0b4" stroke="' + INK + '" stroke-width="1.4"/>'; }
  if (pr > 0) {   // a hand comes in from below right and the index finger taps the button
    var fx = cx + 52 * s + 140 * s * (1 - Math.min(1, pr * 1.6)), fy = y + 226 * s + 200 * s * (1 - Math.min(1, pr * 1.6));
    g += '<g transform="translate(' + f(fx) + ' ' + f(fy) + ') rotate(-28) scale(' + f(s) + ')">' + shape([[-7, 0], [-8, -8], [-3, -12], [3, -12], [8, -8], [9, 40], [26, 46], [30, 70], [22, 120], [-26, 120], [-30, 60], [-16, 40], [-9, 40]], "#e9b8a0", 2.4) + line([[-3, -8], [4, -8]], "#c98d76", 2) + line([[10, 54], [26, 56]], "#c98d76", 2) + '</g>';
  }
  return g;
}

return { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, CREAM: CREAM, WATER: WATER, NERVE: NERVE, GLAND: GLAND,
  f: f, P: P, line: line, shape: shape, circ: circ, txt: txt, tag: tag, chip: chip, mix: mix, rnd: rnd, now: now,
  breast: breast, lobule: lobule, inset: inset, cycle: cycle, sponge: sponge, bra: bra, card: card, phone: phone };
})();
