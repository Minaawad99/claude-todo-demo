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

/* The breast in a side cut (sagittal), facing right, after the references in ../refs (Lynch, Gray, SPL): the chest wall
   (ribs, intercostal muscle), pectoralis major, the retromammary fat, then the breast: a straight upper slope from the
   collarbone, a full rounded lower pole, the nipple low and pointing slightly down; under the skin a layer of fat lobules;
   inside, the gland: ducts fanning out from the nipple, each branching and ending in lobules (grape bunches); the
   suspensory ligaments as thin pale bands from the fascia to the skin.
   x0,y0: the chest wall at the collarbone; s: scale. o.swell 0..1 (premenstrual: lobules bigger, water in between, skin
   fuller, ligaments taut); o.labels; o.hi: "gland" | "duct" | "nerve" | "lig". Returns {svg, nipple, lob, T}. */
function breast(x0, y0, s, o) {
  o = o || {}; var k = o.swell || 0, g = "", t = now(), cid = 'bc' + (++BREASTS);
  var T = function (p) { return [x0 + p[0] * s, y0 + p[1] * s]; };
  var fx = 1 + .1 * k;                                   // the swelling pushes the skin forward
  var W = function (x) { return 40 + (x - 40) * fx; };
  // the skin profile, top to bottom (local units: x forward from the wall, y down from the collarbone)
  var sk = [[34, -20], [W(60), 60], [W(110), 150], [W(170), 240], [W(222), 300], [W(258), 340], [W(266), 352], [W(262), 368],
            [W(246), 400], [W(214), 438], [W(168), 466], [W(112), 480], [62, 478], [44, 470], [40, 480], [40, 560]];
  var N = [W(268), 352];
  // chest wall: the ribs in cross-section behind the muscle
  g += shape([[-90, -60], [-6, -60], [-2, 120], [0, 300], [-2, 470], [-6, 560], [-90, 560]].map(T), "#ecdcc4", 2.2);
  for (var r = 0; r < 6; r++) { var ry = -10 + r * 100, c = T([-40, ry]); g += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" rx="' + f(22 * s) + '" ry="' + f(34 * s) + '" fill="' + RIB + '" stroke="' + INK + '" stroke-width="2" transform="rotate(-8 ' + f(c[0]) + ' ' + f(c[1]) + ')"/>' + '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" rx="' + f(12 * s) + '" ry="' + f(22 * s) + '" fill="' + RIBD + '" transform="rotate(-8 ' + f(c[0]) + ' ' + f(c[1]) + ')"/>'; }
  // pectoralis major: a thick muscle band over the ribs, fibres slanting
  g += shape([[-4, -60], [30, -60], [38, 120], [40, 300], [36, 440], [30, 560], [-2, 560]].map(T), MUSC, 2.4);
  for (var m = 0; m < 11; m++) { var yy = -50 + m * 56; g += line([T([4, yy]), T([30, yy + 16])], MUSCL, 2); }
  // the breast: the whole mound in fat first
  var mound = [[34, -20]].concat(sk.slice(1, 13)).concat([[40, 470], [40, 300], [40, 100]]);
  g += shape(mound.map(T), FAT, 2.6);
  g += '<clipPath id="' + cid + '"><path d="' + P(mound.map(T)) + ' Z"/></clipPath><g clip-path="url(#' + cid + ')">';
  // fat lobules: soft cells everywhere (the subcutaneous layer and the fat between the lobes)
  for (var j = 0; j < 90; j++) { var u = rnd(j * 2.3), v = rnd(j * 5.1 + 1), yy2 = -10 + u * 480, xx = 44 + v * 230; g += circ(T([xx, yy2])[0], T([xx, yy2])[1], (8 + rnd(j) * 7) * s, "none", 1.4, ' stroke="' + FATL + '"'); }
  // the gland: a cone of paler glandular tissue from the nipple back toward the wall (fat all round it)
  var cone = [[N[0] - 18, N[1] - 10], [180, 150], [110, 70], [66, 70], [56, 200], [58, 380], [90, 440], [170, 420], [N[0] - 18, N[1] + 12]];
  g += shape(cone.map(T), mix(FAT, GLAND, .28 + .2 * k), 0, ' opacity=".9"');
  // suspensory (Cooper's) ligaments: thin pale bands from the deep fascia, through the gland, out to the skin
  [[60, 40, 120, 0], [60, 140, 190, 120], [70, 250, 236, 260], [80, 420, 214, 470], [70, 330, 250, 400]].forEach(function (L, i) {
    var a = [L[0], L[1]], b = [W(L[2]), L[3]], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (1 - k) * 14 * (i % 2 ? 1 : -1)];
    g += line([a, mid, b].map(T), INK, 4.8 * s) + line([a, mid, b].map(T), o.hi === "lig" ? mix(LIG, ORANGE, .55) : LIG, 2.8 * s);
  });
  // ducts: ~8 lactiferous ducts fan from the nipple, widen into a sinus behind it, branch, and end in lobules
  var hiG = o.hi === "gland", hiD = o.hi === "duct";
  var ends = [[150, 90], [100, 130], [80, 210], [72, 290], [82, 370], [118, 420], [176, 410], [200, 170]];
  ends.forEach(function (E, li) {
    var sin = [N[0] - 34, N[1] + (E[1] - N[1]) * .08];
    var mid = [lerp(sin[0], E[0], .5), lerp(sin[1], E[1], .5)];
    var tr = [[N[0] - 4, N[1] + (E[1] - N[1]) * .02], sin, mid, E];
    g += line(tr.map(T), INK, 6.4 * s) + line(tr.map(T), hiD ? ORANGE : DUCT, 3.8 * s);
    for (var q = 0; q < 2; q++) { var ph = ((t * .22 + q * .5 + li * .13) % 1), pp = ph < .5 ? [lerp(E[0], mid[0], ph * 2), lerp(E[1], mid[1], ph * 2)] : [lerp(mid[0], sin[0], ph * 2 - 1), lerp(mid[1], sin[1], ph * 2 - 1)], cq = T(pp); g += '<circle cx="' + f(cq[0]) + '" cy="' + f(cq[1]) + '" r="' + f(2.6 * s) + '" fill="' + (hiD ? '#fff3d0' : '#f6d4cc') + '" opacity="' + f(.85 * Math.sin(ph * Math.PI)) + '"/>'; }
    g += '<ellipse cx="' + f(T(sin)[0]) + '" cy="' + f(T(sin)[1]) + '" rx="' + f(8 * s) + '" ry="' + f(4.5 * s) + '" fill="' + (hiD ? ORANGE : DUCT) + '" stroke="' + INK + '" stroke-width="1.3"/>';
    // side branches off the middle of the duct and the end: each ends in a lobule (a bunch of acini)
    var buds = [E, [mid[0] + (rnd(li) - .5) * 30 - 10, mid[1] + (li % 2 ? 26 : -26)], [lerp(mid[0], E[0], .55) - 6, lerp(mid[1], E[1], .55) + (li % 2 ? -24 : 24)]];
    buds.forEach(function (B, bi) {
      if (bi) { var from = bi === 1 ? mid : [lerp(mid[0], E[0], .45), lerp(mid[1], E[1], .45)]; g += line([from, B].map(T), INK, 4.4 * s) + line([from, B].map(T), hiD ? ORANGE : DUCT, 2.4 * s); }
      var n = 7, R = (5.8 + 4.2 * k) * s, sp = 8.5 + 4.2 * k;
      for (var a = 0; a < n; a++) {
        var an = a / n * Math.PI * 2 + li + bi, pr = a === 0 ? 0 : sp, cx = B[0] + Math.cos(an) * pr * .9, cy = B[1] + Math.sin(an) * pr;
        var breathe = 1 + (.035 + .04 * k) * Math.sin(t * 2.2 + li + a), c2 = T([cx, cy]);
        g += circ(c2[0], c2[1], R * breathe, hiG ? mix(GLAND, ORANGE, .45) : GLAND, 1.4) + '<circle cx="' + f(c2[0] - R * .3) + '" cy="' + f(c2[1] - R * .3) + '" r="' + f(R * .28) + '" fill="#f5c3bb"/>';
      }
    });
  });
  // water between the lobules when swollen: small blue drops drifting slowly
  if (k > 0) for (var w = 0; w < Math.round(40 * k); w++) {
    var p0 = [70 + rnd(w * 3.3 + 2) * 170, 80 + rnd(w * 7.7) * 340], bob = 2 * Math.sin(t * 1.6 + w), q = T([p0[0], p0[1] + bob]);
    g += '<path d="M' + f(q[0]) + ' ' + f(q[1] - 7 * s) + ' q' + f(5 * s) + ' ' + f(7 * s) + ' 0 ' + f(11 * s) + ' q' + f(-5 * s) + ' ' + f(-4 * s) + ' 0 ' + f(-11 * s) + 'z" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="1"/>';
  }
  // nerves: the 4th intercostal nerve's branches from between the ribs out to the nipple
  var nv = [[-20, 330], [40, 336], [130, 344], [210, 350], [N[0] - 12, N[1]]], nv2 = [[40, 336], [120, 300], [190, 250]], nv3 = [[40, 336], [110, 390], [190, 430]];
  var hn = o.hi === "nerve" || o.labels; [nv, nv2, nv3].forEach(function (q) { g += line(q.map(T), INK, (hn ? 4.6 : 3) * s, hn ? '' : ' opacity=".5"') + line(q.map(T), o.hi === "nerve" ? mix(NERVE, ORANGE, .4 + .3 * Math.sin(t * 6)) : NERVE, (hn ? 2.6 : 1.6) * s); });
  if (o.hi === "nerve" && k > 0) [[190, 250], [210, 350], [190, 430]].forEach(function (p, i) { var c = T(p), a = .6 + .4 * Math.sin(t * 5 + i * 2); for (var z = 0; z < 6; z++) { var an = z * 1.05 + i; g += line([[c[0] + Math.cos(an) * 10 * s, c[1] + Math.sin(an) * 10 * s], [c[0] + Math.cos(an) * 28 * s * a, c[1] + Math.sin(an) * 28 * s * a]], ORANGE, 4); } });
  g += '</g>';
  // skin: a darker band just inside the outline, then the outline, the areola and the nipple
  g += '<path d="' + P(sk.slice(0, 13).map(T)) + '" fill="none" stroke="' + SKIN + '" stroke-width="' + f(9 * s) + '" transform="translate(' + f(-3 * s) + ' 0)"/>';
  g += '<path d="' + P(sk.map(T)) + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  g += shape([[W(254), 334], [W(268), 342], [W(276), 352], [W(268), 364], [W(254), 370]].map(T), AREOLA, 2.2);
  if (k > 0 && o.press) [[W(200), 280], [W(220), 440]].forEach(function (p, i) { var a0 = T([p[0] + 12, p[1] + (i ? 10 : -6)]), a1 = T([p[0] + 40, p[1] + (i ? 24 : -16)]); g += line([a0, a1], ORANGE, 3) + '<circle cx="' + f(a1[0]) + '" cy="' + f(a1[1]) + '" r="4" fill="' + ORANGE + '"/>'; });
  if (o.labels) {
    g += tag(T([150, 90])[0], T([150, 90])[1] - 6, "Milk glands", ORANGE, 1, -50) + tag(T([N[0] - 50, N[1] + 4])[0], T([N[0] - 50, N[1] + 4])[1], "Ducts", "#b8463a", 1, 74) +
      tag(T([200, 470])[0], T([200, 460])[1], "Fat", OLIVE, 1, 40) + tag(T([190, 250])[0], T([190, 250])[1], "Nerves", "#b08a1e", 1, -40) +
      tag(T([30, 20])[0], T([30, 20])[1], "Chest muscle", MUSC, 1, -40) + tag(T([-40, 190])[0], T([-40, 190])[1], "Rib", "#8a7a5c", 1, 0);
  }
  return { svg: g, nipple: T(N), lob: T([80, 210]), T: T };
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
  if (upto > 1 && !o.still) { var td = Math.max(.5, upto - 1.5 + 1.2 * Math.sin(now() * .8)), tx = x + td * dx; g += '<path d="M' + f(tx) + ' ' + f(y + 18) + ' V' + f(y + h - 34) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6" opacity=".45"/>'; if (!o.only || o.only !== 'none') { var en = o.only === 'e' ? E(upto) : Pg(upto); g += '<circle cx="' + f(x + upto * dx) + '" cy="' + f(base - en * H) + '" r="' + f(7 + 2.5 * Math.sin(now() * 3)) + '" fill="' + (o.only === 'e' ? BLUE : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>'; } }
  if (upto >= 14) g += '<path d="M' + f(x + 13.5 * dx) + ' ' + f(y + h - 34) + ' l6 -12 l6 12z" fill="#e7b93c" stroke="' + INK + '" stroke-width="1.4"/>';
  return g;
}

// a kitchen sponge, side view; k 0 dry (thin, pale) .. 1 soaked (thick, darker, drops)
function sponge(x, y, w, k) {
  var h = w * (.32 + .22 * k), g = "", t = now(), col = mix("#e8c64a", "#c9a32d", k); y += 3 * Math.sin(t * 1.5 + x * .01);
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
  g += circ(cx, y + 80 * s, 34 * s, "#e7a38f", 2.4) + txt(cx, y + 148 * s, "Here's the Deal", 22 * s, INK);
  g += '<rect x="' + f(cx - 70 * s) + '" y="' + f(y + 160 * s) + '" width="' + f(140 * s) + '" height="' + f(8 * s) + '" rx="4" fill="#d9ccb0"/><rect x="' + f(cx - 50 * s) + '" y="' + f(y + 176 * s) + '" width="' + f(100 * s) + '" height="' + f(8 * s) + '" rx="4" fill="#d9ccb0"/>';
  var pr = press || 0, bs = (1 - .06 * Math.sin(Math.min(1, pr) * Math.PI)) * (1 + .04 * Math.sin(now() * 3.2));
  g += '<g transform="translate(' + f(cx) + ' ' + f(y + 218 * s) + ') scale(' + f(bs) + ')"><rect x="' + f(-74 * s) + '" y="' + f(-20 * s) + '" width="' + f(148 * s) + '" height="' + f(40 * s) + '" rx="' + f(20 * s) + '" fill="' + (pr > .5 ? "#a3452a" : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>' + txt(10 * s, 8 * s, "Link", 20 * s, CREAM) + '<g transform="translate(' + f(-34 * s) + ' ' + f(-1 * s) + ') rotate(-45)"><rect x="' + f(-9 * s) + '" y="' + f(-4 * s) + '" width="' + f(12 * s) + '" height="' + f(8 * s) + '" rx="' + f(4 * s) + '" fill="none" stroke="' + CREAM + '" stroke-width="2.4"/><rect x="' + f(-3 * s) + '" y="' + f(-4 * s) + '" width="' + f(12 * s) + '" height="' + f(8 * s) + '" rx="' + f(4 * s) + '" fill="none" stroke="' + CREAM + '" stroke-width="2.4"/></g></g>';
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
