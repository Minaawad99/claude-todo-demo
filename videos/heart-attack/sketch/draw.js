/* «أزمة القلب» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   The heart is drawn after the anterior view in Wikimedia «Coronary arteries.svg» (refs/SOURCES.md): superior vena cava on
   the viewer's left, the aortic arch, the pulmonary trunk in front; the right coronary artery down the viewer's left side,
   the left anterior descending artery down the front to the apex, the circumflex round the viewer's right. Drawn in the hand
   of «طب إزاي؟» v17 (salmon muscle, red aorta, blue veins, hatching). Panel units: 640 × 786. */
var HA = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var MUS = "#dc9a84", MUSD = "#c27d68", MUSL = "#ebb9a5", ART = "#c8463a", ARTD = "#9e3229", VEIN = "#6f8ea2", VEIND = "#55748a",
    PULM = "#8aa4bd", DEAD = "#7d5a62", CLOT = "#6e1f1f", RBC = "#c23b30", WALL = "#e7b3a4", LUMEN = "#f6dfd6", PLAQ = "#e6cf86";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
// smooth path through points (quadratic mid-point smoothing, as the other episodes)
function P(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f(pts[0][0]) + " " + f(pts[0][1]) + " Z" : " L" + f(L[0]) + " " + f(L[1])); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + f(w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function tube(pts, w, col, colD) {   // a vessel: ink outline, fill, a darker strip on the shaded side
  return line(pts, INK, w + 5) + line(pts, col, w) + line(pts.map(function (p) { return [p[0] + w * .22, p[1] + w * .12]; }), colD, w * .3, ' opacity=".6"');
}
var CL = 0; function cid(p) { return p + (++CL) + "_" + Math.floor(now() * 1000); }
function beat(t) { var p = (t * 1.15) % 1; return Math.pow(Math.max(0, Math.sin(p * Math.PI * 2)), 6); }

// ── the heart, anterior view. o: {block 0..1 (the clot in the LAD), dead 0..1 (the starved wall darkens), flow (default on),
//    hi: "rca" | "lad" | "lcx" | "all" (the coronaries take the accent and pulse), ghost (pale), calm (slow beat)} ──
var OUT = [[-88, -137], [-122, -100], [-142, -30], [-136, 50], [-104, 96], [-40, 134], [40, 160], [86, 174], [122, 130], [146, 52], [142, -20], [112, -66], [62, -104], [3, -91]];
var RCA = [[-36, -96], [-72, -60], [-102, 0], [-110, 58], [-88, 102], [-36, 126]], RMA = [[-104, 18], [-66, 72], [-22, 104]];
var LAD = [[28, -90], [34, -50], [44, 8], [58, 68], [84, 160]], D1 = [[38, -22], [88, 6], [124, 38]], D2 = [[50, 40], [96, 74], [128, 92]];
var LCX = [[30, -90], [72, -78], [110, -46], [134, 0], [142, 44]];
var DEADZ = [[36, -26], [44, 8], [58, 68], [86, 160], [150, 96], [152, 20], [118, -30], [70, -40]];
var CLOTP = [37, -32];
function heart(x, y, s, o) {
  o = o || {}; var t = now(), b = beat(o.calm ? t * .7 : t), sc = s * (1 + .028 * b), id = cid("hc"), g = "";
  var bl = clamp(o.block || 0), dd = clamp(o.dead || 0), hi = o.hi || "";
  // great vessels behind the muscle
  g += tube([[-96, -110], [-96, -180], [-96, -255]], 34, VEIN, VEIND);                                             // superior vena cava
  g += tube([[-30, -96], [-32, -170], [-14, -228], [34, -246], [80, -228], [96, -180], [98, -150]], 40, ART, ARTD);   // aorta, its arch
  [[-8, -232], [22, -246], [52, -242]].forEach(function (p, i) { g += tube([p, [p[0] - 8 + i * 6, p[1] - 46]], 14, ART, ARTD); });
  g += '<clipPath id="' + id + '"><path d="' + P(OUT, true) + '"/></clipPath>';
  g += '<path d="' + P(OUT, true) + '" fill="' + MUS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  g += '<g clip-path="url(#' + id + ')">' +
    shape([[-150, -150], [-60, -130], [-74, -40], [-96, 30], [-160, 40]], "#d58f7b", 0) +                         // the right atrium, a shade darker
    '<path d="M60 180 Q170 80 150 -60 L200 -60 L200 200 Z" fill="url(#hatch)"/>' +                                // shading on the right side, as in the reference
    '<path d="M60 180 Q170 80 150 -60 L200 -60 L200 200 Z" fill="' + MUSD + '" opacity=".35"/>' +
    line([[-60, -128], [-74, -40], [-96, 30], [-104, 70]], "#b97563", 1.6) +                                      // the groove between atrium and ventricle
    line([[-60, -100], [-40, -60]], MUSL, 5, ' opacity=".7"') + line([[-118, -10], [-110, 40]], MUSL, 5, ' opacity=".6"');
  if (dd > 0) g += '<g opacity="' + f(.92 * dd) + '"><path d="' + P(DEADZ, true) + '" fill="' + DEAD + '"/><path d="' + P(DEADZ, true) + '" fill="url(#hatch)"/></g>';
  g += '</g>';
  // pulmonary trunk in front, to the viewer's right
  g += tube([[34, -92], [48, -150], [74, -186], [140, -196]], 42, PULM, "#6f88a2");
  g += line([[64, -170], [150, -206]], INK, 2, ' opacity=".4"');
  // coronary arteries with blood running in them; past the clot the LAD goes dark and still
  function art(pts, w, on, key, cut) {
    var col = (hi === key || hi === "all") ? "#e0503c" : ART, s2 = line(pts, INK, w + 3.5) + line(pts, col, w);
    if (on && o.flow !== false) s2 += line(pts, "#f6b4a6", w * .45, ' stroke-dasharray="3 11" stroke-dashoffset="' + f(-t * 34) + '"');
    if ((hi === key || hi === "all") && !cut) s2 = '<g style="filter:drop-shadow(0 0 ' + f(2 + 3 * b) + 'px #e0503c)">' + s2 + '</g>';
    return s2;
  }
  g += art(RCA, 7, true, "rca") + art(RMA, 4, true, "rca") + art(LCX, 6, true, "lcx");
  if (bl < .99) g += art(LAD, 7, true, "lad") + art(D1, 4, true, "lad") + art(D2, 4, true, "lad");
  else {   // up to the clot alive, past it a dark, still vessel
    g += art(LAD.slice(0, 2).concat([CLOTP]), 7, true, "lad", 1);
    var downC = "#7a3a36"; [[CLOTP, LAD[2], LAD[3], LAD[4]], D1, D2].forEach(function (pts, i) { g += line(pts, INK, (i ? 4 : 7) + 3.5) + line(pts, downC, i ? 4 : 7); });
  }
  if (bl > 0) {   // the clot: a dark red knot growing on the LAD
    var r = 4 + 9 * bl; g += '<g transform="translate(' + f(CLOTP[0]) + ' ' + f(CLOTP[1]) + ')"><circle r="' + f(r + 1.8) + '" fill="' + INK + '"/><circle r="' + f(r) + '" fill="' + CLOT + '"/>' +
      line([[-r * .6, -r * .2], [r * .5, r * .4]], "#a2443c", 1.4) + line([[-r * .3, r * .5], [r * .4, -r * .5]], "#a2443c", 1.4) + '</g>';
  }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')"' + (o.ghost ? ' opacity=".35"' : "") + '>' + g + '</g>';
}
// where a point of the heart lands in the panel (for labels): heartAt(x, y, s, [lx, ly])
function heartAt(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }

// ── the artery cut open lengthwise (for the clot and the aspirin): x0..x1 at centre y, inner radius r.
//    o: {clot 0..1 (grows from the plaque), speed (blood speed), asp 0..1 (aspirin specks in the blood; platelets stop
//    sticking), stuck 0..1 (platelets gathering)} ──
function vessel(x0, x1, y, r, o) {
  o = o || {}; var t = now(), g = "", W = 20, id = cid("vc"), clot = clamp(o.clot || 0), sp = o.speed == null ? 1 : o.speed;
  g += '<rect x="' + f(x0) + '" y="' + f(y - r - W) + '" width="' + f(x1 - x0) + '" height="' + f(2 * (r + W)) + '" fill="' + WALL + '"/>';
  g += '<rect x="' + f(x0) + '" y="' + f(y - r - W) + '" width="' + f(x1 - x0) + '" height="' + f(2 * (r + W)) + '" fill="url(#hatch)" opacity=".5"/>';
  g += '<rect x="' + f(x0) + '" y="' + f(y - r) + '" width="' + f(x1 - x0) + '" height="' + f(2 * r) + '" fill="' + LUMEN + '"/>';
  var mx = (x0 + x1) / 2, plaque = [[mx - 120, y + r], [mx - 60, y + r - 26], [mx, y + r - 34], [mx + 60, y + r - 24], [mx + 120, y + r]];
  g += shape(plaque, PLAQ, 1.8);
  // blood cells: discs carried along; past a full clot they stop
  g += '<clipPath id="' + id + '"><rect x="' + f(x0) + '" y="' + f(y - r) + '" width="' + f(x1 - x0) + '" height="' + f(2 * r) + '"/></clipPath><g clip-path="url(#' + id + ')">';
  var L = x1 - x0 + 80;
  for (var i = 0; i < 26; i++) {
    var yy = y - r * .8 + rnd(i) * r * 1.6, xx = x0 - 40 + ((rnd(i + 50) * L + t * 110 * sp) % L), past = xx > mx - 30;
    if (clot > .95 && past) xx = x0 - 40 + rnd(i + 50) * (mx - 40 - x0);   // blocked: the cells bunch before the clot
    if (yy > y + r - 40 && Math.abs(xx - mx) < 130) yy -= 36;
    g += '<ellipse cx="' + f(xx) + '" cy="' + f(yy) + '" rx="13" ry="8" fill="' + RBC + '" stroke="' + INK + '" stroke-width="1.3" transform="rotate(' + f(rnd(i + 9) * 60 - 30) + ' ' + f(xx) + ' ' + f(yy) + ')"/><ellipse cx="' + f(xx) + '" cy="' + f(yy) + '" rx="5" ry="3" fill="#a52d24"/>';
  }
  if (o.asp) for (var j = 0; j < 16; j++) {   // aspirin specks
    var ax = x0 - 20 + ((rnd(j + 90) * L + t * 150) % L), ay = y - r * .7 + rnd(j + 70) * r * 1.4;
    g += '<g opacity="' + f(clamp(o.asp)) + '"><circle cx="' + f(ax) + '" cy="' + f(ay) + '" r="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.3"/></g>';
  }
  g += '</g>';
  if (clot > 0) {   // the clot: a dark mesh rising from the plaque toward the far wall
    var h = (2 * r - 34) * clot, top = y + r - 34 - h;
    g += '<path d="M' + f(mx - 70) + ' ' + f(y + r - 22) + ' Q' + f(mx - 60) + ' ' + f(top + 10) + ' ' + f(mx) + ' ' + f(top) + ' Q' + f(mx + 60) + ' ' + f(top + 10) + ' ' + f(mx + 70) + ' ' + f(y + r - 22) + ' Z" fill="' + CLOT + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var k = 0; k < 8; k++) g += line([[mx - 50 + k * 14, y + r - 26], [mx - 40 + k * 10, top + 12 + (k % 3) * 6]], "#a2443c", 1.3);
  }
  var st = clamp(o.stuck || 0), n = Math.round(10 * st);
  for (var q = 0; q < n; q++) {   // platelets gathering on the clot: small violet plates (grey once aspirin has reached them)
    var px = mx - 60 + rnd(q + 300) * 120, py = y + r - 40 - (2 * r - 40) * clot * rnd(q + 310) * .9 - 6;
    g += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="7" ry="4" fill="' + (o.asp > .5 ? "#b9b3ad" : "#a77bb0") + '" stroke="' + INK + '" stroke-width="1.1"/>';
  }
  g += line([[x0, y - r - W], [x1, y - r - W]], INK, 2.4) + line([[x0, y + r + W], [x1, y + r + W]], INK, 2.4) + line([[x0, y - r], [x1, y - r]], "#b97563", 1.5) + line([[x0, y + r], [x1, y + r]], "#b97563", 1.5);
  return g;
}

// ── the garden hose analogy: a tap, the hose on the ground, a foot pressing on it, the plant at the end wilting ──
function hose(o) {
  o = o || {}; var t = now(), press = clamp(o.press || 0), wilt = clamp(o.wilt || 0), g = "";
  g += '<rect x="-400" y="600" width="1440" height="400" fill="#e3d7bd"/><rect x="-400" y="600" width="1440" height="400" fill="url(#hatch)" opacity=".3"/>' + line([[-400, 600], [1040, 600]], INK, 2.4);
  g += '<rect x="40" y="250" width="60" height="350" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>';   // a post with the tap
  g += shape([[96, 300], [140, 300], [150, 312], [150, 330], [96, 330]], "#a9a9a2", 2) + '<rect x="110" y="282" width="12" height="20" fill="#8f8f88" stroke="' + INK + '" stroke-width="1.6"/>' + '<rect x="96" y="276" width="40" height="8" rx="3" fill="#bd552f" stroke="' + INK + '" stroke-width="1.6"/>';
  var hp = [[150, 322], [176, 360], [180, 470], [200, 575], [260, 590], [330, 590 + 4 * press], [400, 590], [450, 580], [470, 520]];
  g += line(hp, INK, 21) + line(hp, "#6f9a55", 15) + line(hp, "#9cc27f", 4, ' opacity=".7"');
  if (press < .9) { var flow = 1 - press; for (var i = 0; i < 6; i++) { var u = ((t * 1.6 + i / 6) % 1); g += '<circle cx="' + f(lerp(470, 510, u)) + '" cy="' + f(520 - 30 * Math.sin(u * Math.PI) + 60 * u * u) + '" r="' + f(4 * flow + 1) + '" fill="' + BLUE + '" opacity="' + f(flow) + '"/>'; } }
  // the pot and the plant
  g += shape([[480, 540], [600, 540], [588, 600], [492, 600]], "#c47a4f", 2) + R(474, 530, 132, 16, "#b56b42", 2);
  var lean = wilt * 30, sx = 540, sy = 530, top = [sx + wilt * 26, sy - 150 + wilt * 40];
  g += line([[sx, sy], [sx + wilt * 10, sy - 80], top], wilt > .5 ? "#8a8a3a" : OLIVE, 5);
  [[0.4, -1], [0.6, 1], [0.8, -1], [1, 1]].forEach(function (L, i) {
    var p = [lerp(sx, top[0], L[0]), lerp(sy, top[1], L[0])], a = (L[1] * (40 + i * 4) + L[1] * lean * 1.6 + 90 * wilt) * Math.PI / 180, len = 46;
    var e = [p[0] + Math.sin(a) * len, p[1] - Math.cos(a) * len], m = [(p[0] + e[0]) / 2 + Math.cos(a) * 10, (p[1] + e[1]) / 2 + Math.sin(a) * 10], m2 = [(p[0] + e[0]) / 2 - Math.cos(a) * 10, (p[1] + e[1]) / 2 - Math.sin(a) * 10];
    g += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' Q' + f(m[0]) + ' ' + f(m[1]) + ' ' + f(e[0]) + ' ' + f(e[1]) + ' Q' + f(m2[0]) + ' ' + f(m2[1]) + ' ' + f(p[0]) + ' ' + f(p[1]) + ' Z" fill="' + (wilt > .5 ? "#a8a052" : "#7f9a4a") + '" stroke="' + INK + '" stroke-width="1.8"/>';
  });
  // the shoe pressing down on the hose
  var fy = lerp(470, 566, press);
  g += '<path d="M290 ' + f(fy - 700) + ' L290 ' + f(fy - 20) + ' L350 ' + f(fy - 20) + ' L350 ' + f(fy - 700) + ' Z" fill="#3d3c3f" stroke="' + INK + '" stroke-width="2"/>';
  g += shape([[284, fy - 30], [356, fy - 30], [400, fy - 14], [404, fy + 6], [284, fy + 6]], "#2e2a26", 2);
  return g;
}
function R(x, y, w, h, fill, sw) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }

// ── a phone dialling 123: o {k: digits typed 0..1, call: ring waves} ──
function phone(x, y, s, o) {
  o = o || {}; var t = now(), k = clamp(o.k == null ? 1 : o.k), n = Math.floor(k * 3.999), digits = "123".slice(0, n), g = "";
  g += '<rect x="-80" y="-150" width="160" height="300" rx="24" fill="#2f2c2a" stroke="' + INK + '" stroke-width="3"/><rect x="-68" y="-130" width="136" height="250" rx="10" fill="#f4ecdb"/>';
  g += '<text x="0" y="-48" text-anchor="middle" style="font:800 54px Noto Serif;fill:' + INK + ';direction:ltr">' + digits + (Math.sin(t * 8) > 0 && n < 3 ? "|" : "") + '</text>';
  for (var i = 0; i < 9; i++) { var bx = -40 + (i % 3) * 40, by = -8 + Math.floor(i / 3) * 34; g += '<circle cx="' + bx + '" cy="' + by + '" r="13" fill="#e2d8c2" stroke="' + INK + '" stroke-width="1.2"/>'; }
  g += '<circle cx="0" cy="104" r="15" fill="#4f8a5a" stroke="' + INK + '" stroke-width="1.6"/><path d="M-7 98 q4 12 14 14 l3 -4 l-4 -3 l-3 2 q-5 -3 -7 -7 l2 -3 l-3 -4 Z" fill="#fff"/>';
  if (o.call) for (var w = 0; w < 3; w++) { var u = (t * 1.2 + w / 3) % 1; g += '<path d="M' + f(96 + u * 40) + ' ' + f(-60 - u * 30) + ' a' + f(40 + u * 40) + ' ' + f(40 + u * 40) + ' 0 0 1 0 ' + f(120 + u * 60) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity="' + f(1 - u) + '"/>'; }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── aspirin: the bottle and a pill ──
function bottle(x, y, s) {
  var g = shape([[-60, -80], [60, -80], [66, -66], [66, 110], [56, 124], [-56, 124], [-66, 110], [-66, -66]], "#c27a2a", 2.4) +
    '<rect x="-72" y="-130" width="144" height="54" rx="8" fill="#f4f2ec" stroke="' + INK + '" stroke-width="2.4"/>' +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (-60 + i * 20) + ' -126 v46" stroke="#cfcac0" stroke-width="2"/>'; }).join("") +
    '<rect x="-56" y="-30" width="112" height="100" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' +
    '<text x="0" y="16" text-anchor="middle" style="font:800 28px Noto Sans Arabic;fill:' + INK + '">أسبرين</text>' +
    '<path d="M-60 -60 v160" stroke="#e3a35a" stroke-width="8" opacity=".5"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
function pill(x, y, s, o) {
  o = o || {}; var cr = clamp(o.crush || 0), g = "";
  if (cr < .5) g += '<ellipse cx="0" cy="12" rx="70" ry="22" fill="#d9d1c0" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="0" cy="0" rx="70" ry="22" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-50 0 H50" stroke="#c6c0b2" stroke-width="3"/>';
  else for (var i = 0; i < 14; i++) { var a = rnd(i) * 6.28, d = 20 + rnd(i + 5) * 60 * cr; g += '<path d="M' + f(Math.cos(a) * d) + ' ' + f(Math.sin(a) * d * .5) + ' l10 -4 l6 8 l-12 4 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── a stopwatch: k 0..1 of a turn on the dial, label under it ──
function stopwatch(x, y, r, k, col) {
  var g = '<rect x="' + f(x - 12) + '" y="' + f(y - r - 26) + '" width="24" height="18" fill="' + INK + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="4"/>';
  var a = k * Math.PI * 2;
  if (k > 0) g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r + 8) + ' A' + f(r - 8) + ' ' + f(r - 8) + ' 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(x + Math.sin(a) * (r - 8)) + ' ' + f(y - Math.cos(a) * (r - 8)) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>';
  for (var i = 0; i < 12; i++) { var b = i / 12 * Math.PI * 2; g += line([[x + Math.sin(b) * (r - 6), y - Math.cos(b) * (r - 6)], [x + Math.sin(b) * (r - 16), y - Math.cos(b) * (r - 16)]], INK, i % 3 ? 2 : 4); }
  return g + line([[x, y], [x + Math.sin(a) * (r - 18), y - Math.cos(a) * (r - 18)]], col || ORANGE, 5) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="6" fill="' + INK + '"/>';
}
// ── a small car (side), for «متسوقش بنفسك» ──
function car(x, y, s) {
  var g = shape([[-110, 10], [-104, -24], [-60, -30], [-30, -64], [44, -64], [76, -30], [108, -22], [114, 10]], "#8aa4bd", 2.4) +
    shape([[-24, -56], [10, -56], [10, -32], [-48, -32]], "#e8eef3", 1.8) + shape([[20, -56], [40, -56], [64, -32], [20, -32]], "#e8eef3", 1.8);
  [-64, 66].forEach(function (cx) { g += '<circle cx="' + cx + '" cy="12" r="22" fill="#2e2a26" stroke="' + INK + '" stroke-width="2"/><circle cx="' + cx + '" cy="12" r="9" fill="#c6c6c0"/>'; });
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── a balance: left pan / right pan, tilt -1..1 (+ = right side down) ──
function balance(x, y, s, tilt, L, Rr) {
  var a = tilt * 16 * Math.PI / 180, g = line([[0, 0], [0, 200]], INK, 6) + shape([[-60, 200], [60, 200], [40, 180], [-40, 180]], "#a9784d", 2);
  var lx = -150 * Math.cos(a), ly = -150 * Math.sin(a), rx = 150 * Math.cos(a), ry = 150 * Math.sin(a);
  g += line([[lx, ly], [rx, ry]], INK, 6) + '<circle r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  [[lx, ly, L], [rx, ry, Rr]].forEach(function (p) {
    g += line([[p[0], p[1]], [p[0] - 50, p[1] + 90]], INK, 1.6) + line([[p[0], p[1]], [p[0] + 50, p[1] + 90]], INK, 1.6) +
      '<path d="M' + f(p[0] - 62) + ' ' + f(p[1] + 90) + ' Q' + f(p[0]) + ' ' + f(p[1] + 130) + ' ' + f(p[0] + 62) + ' ' + f(p[1] + 90) + ' Z" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>' +
      '<g transform="translate(' + f(p[0]) + ' ' + f(p[1] + 60) + ')">' + (p[2] || "") + '</g>';
  });
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── the room: a wall, the floor, a door (open 0..1) ──
function room(fl, door, doorX) {
  door = clamp(door || 0); doorX = doorX == null ? 470 : doorX;
  var g = '<rect x="-600" y="-600" width="1840" height="' + f(fl + 600) + '" fill="#e9e0cb"/><rect x="-600" y="-600" width="1840" height="' + f(fl + 600) + '" fill="url(#grid)" opacity=".6"/>';
  g += '<rect x="-600" y="' + f(fl) + '" width="1840" height="600" fill="#e3d7bd"/><rect x="-600" y="' + f(fl) + '" width="1840" height="600" fill="url(#hatch)" opacity=".3"/>' + line([[-600, fl], [1240, fl]], INK, 2.4);
  g += R(-600, fl - 18, 1840, 18, "#ddd0b4", 1.6);
  if (door >= 0 && doorX < 900) {
    g += R(doorX - 6, fl - 336, 152, 336, "#cdbf9f", 2.4) + '<rect x="' + f(doorX + 4) + '" y="' + f(fl - 326) + '" width="132" height="326" fill="#7d6a52"/>';
    var w = 132 * (1 - .75 * door);
    g += '<path d="M' + f(doorX + 4) + ' ' + f(fl - 326) + ' L' + f(doorX + 4 + w) + ' ' + f(fl - 326 - 18 * door) + ' L' + f(doorX + 4 + w) + ' ' + f(fl + 14 * door) + ' L' + f(doorX + 4) + ' ' + f(fl) + ' Z" fill="#b48a5e" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="' + f(doorX + 4 + w * .85) + '" cy="' + f(fl - 160) + '" r="5" fill="#e2c26a" stroke="' + INK + '" stroke-width="1.4"/>';
  }
  return g;
}
// pain marks: short orange zigzags round a point, flickering a little
function zap(x, y, k, rot, sz) {
  if (k <= 0) return ""; var t = now(), s = sz || 1, g = "";
  for (var i = 0; i < 3; i++) { var a = (rot || 0) + (i - 1) * 40, fl = .75 + .25 * Math.sin(t * 9 + i * 2); g += '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + f(s * fl) + ')"><path d="M0 -14 l7 -9 l-9 -6 l8 -10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  return '<g opacity="' + f(clamp(k)) + '">' + g + '</g>';
}
function sweat(x, y, k) {   // cold sweat drops sliding down
  if (k <= 0) return ""; var t = now(), g = "";
  for (var i = 0; i < 3; i++) { var u = (t * .5 + i / 3) % 1, xx = x + (i - 1) * 16, yy = y + u * 30; g += '<path d="M' + f(xx) + ' ' + f(yy - 9) + ' q7 10 0 14 q-7 -4 0 -14 Z" fill="#a9c7d8" stroke="' + INK + '" stroke-width="1.3" opacity="' + f(clamp(k) * (1 - u * .6)) + '"/>'; }
  return g;
}
return { heart: heart, heartAt: heartAt, vessel: vessel, hose: hose, phone: phone, bottle: bottle, pill: pill, stopwatch: stopwatch, car: car, balance: balance, room: room, zap: zap, sweat: sweat, line: line, shape: shape, beat: beat,
         LAD: LAD, RCA: RCA, LCX: LCX, CLOTP: CLOTP };
})();
