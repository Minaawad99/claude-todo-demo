/* «What happens to her body without intimacy?» — the episode's own drawings (sketch style). Self-contained SVG builders.
   Anatomy after textbook diagrams (refs/SOURCES.md): the female reproductive tract in frontal section (uterus, tubes,
   ovaries, cervix, vagina with rugae), the vaginal wall in cross-section (stratified squamous epithelium, lamina propria
   with capillaries, muscularis) thick with estrogen and thin after menopause (genitourinary syndrome of menopause), a head
   in profile with the brain cut open as «طب إزاي؟» v04 draws it, and a night's hypnogram with 4–5 REM periods.
   Clinical and clothed: nothing explicit. Panel units: 640 × 786. */
var AN = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#e0a98a", SKIND = "#c07f62", MUSC = "#cf7f78", MUSCD = "#b0625c", LUMEN = "#f3d6cf", EPI = "#e9a9a0", EPIL = "#f2c6bd",
    LAM = "#f0cdbf", VES = "#b8463a", OVA = "#e8c9a0", BONE = "#e6dcc4", BRAIN = "#e3b9a4", BRAIND = "#c99683", SKULL = "#f1e7d6", HAIR = "#3b2519";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function S(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f((L[0] + pts[0][0]) / 2) + " " + f((L[1] + pts[0][1]) / 2) + " Z" : " L" + f(L[0]) + " " + f(L[1])); }
function shape(pts, fill, sw, ex) { return '<path d="' + S(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + S(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function mirror(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }); }
function tr(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px Inter;fill:' + (col || INK) + '">' + text + '</text>'; }

// ── the head in profile (facing right) with the brain cut open, as «طب إزاي؟» v04: o.dots [{col, k}] molecules filling the brain ──
function brainHead(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  // long hair falls behind the head and over the shoulder
  g += shape([[-120, -120], [-150, -40], [-160, 60], [-150, 160], [-120, 230], [-60, 240], [-40, 160], [-30, 60], [-10, -60]], HAIR, 2.2);
  // shoulders and neck
  g += shape([[-230, 330], [-200, 250], [-120, 220], [-50, 200], [-40, 120], [60, 120], [70, 196], [140, 222], [220, 260], [250, 330]], "#d79b8e", 2.2);
  g += shape([[-46, 210], [-40, 110], [64, 112], [70, 200], [10, 218]], SKIN, 2.2);
  // the head: back of the skull, crown, forehead, brow, nose, lips, chin, jaw
  var head = [[-130, -40], [-118, -120], [-60, -172], [20, -182], [92, -150], [128, -86], [132, -40], [150, -6], [158, 16], [138, 24], [142, 40], [134, 50], [140, 64], [126, 76], [118, 100], [86, 118], [40, 112], [-20, 120], [-90, 96], [-126, 40]];
  g += shape(head, SKIN, 2.6);
  // skull band and the brain inside (the cut)
  var skull = [[-112, -40], [-100, -112], [-50, -158], [20, -166], [84, -138], [112, -84], [114, -36], [94, 0], [30, 14], [-40, 12], [-100, 10]];
  g += shape(skull, SKULL, 2);
  var br = [[-96, -40], [-86, -104], [-44, -146], [20, -152], [76, -128], [100, -80], [100, -40], [80, -12], [30, -2], [-30, -6], [-80, -8]];
  g += shape(br, BRAIN, 2.2);
  // gyri: folded lines inside the brain
  var gy = [[[-70, -90], [-50, -110], [-30, -94], [-10, -120], [10, -100]], [[20, -130], [40, -110], [64, -116], [80, -92]], [[-80, -50], [-60, -66], [-36, -52], [-14, -74], [10, -58], [36, -80], [60, -62], [84, -70]],
            [[-60, -24], [-36, -36], [-10, -22], [20, -38], [50, -24], [76, -34]], [[-40, -130], [-20, -110], [0, -134]], [[30, -94], [50, -80], [70, -98]]];
  gy.forEach(function (p) { g += line(p, BRAIND, 2.2); });
  // cerebellum (hatched) and brainstem
  g += shape([[-90, -6], [-60, -12], [-30, 2], [-40, 30], [-80, 34], [-100, 16]], "#d9a894", 2) + '<path d="M-90 4 L-40 4 M-92 16 L-36 16 M-84 27 L-46 27" stroke="' + BRAIND + '" stroke-width="1.6"/>';
  g += shape([[-14, -10], [12, -10], [14, 40], [8, 110], [-10, 110], [-16, 40]], "#d8a490", 2);
  // the face: eye (open or closed), brow, ear
  var eye = o.eyes == null ? 1 : o.eyes;
  g += eye > .2 ? '<path d="M98 -40 Q110 -48 120 -40 Q110 -34 98 -40 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.8"/><circle cx="113" cy="-40" r="3.6" fill="#4a3426"/>' : line([[98, -38], [110, -34], [120, -38]], INK, 2);
  g += line([[94, -56], [110, -60], [124, -54]], HAIR, 3) + line([[110, -38], [126, -44]], INK, 1.4);   // brow, lashes
  g += line([[134, 46], [142, 46]], "#b8545c", 3);
  // molecules: dots that fill the brain and twinkle
  (o.dots || []).forEach(function (d, j) {
    var n = Math.round(46 * clamp(d.k));
    for (var i = 0; i < n; i++) {
      var a = rnd(i * 7 + j * 101), b = rnd(i * 13 + j * 53 + 3), px = lerp(-80, 90, a), py = lerp(-138, -18, b);
      if (Math.pow((px - 5) / 92, 2) + Math.pow((py + 76) / 70, 2) > 1) continue;
      var r = 4 + 1.6 * Math.sin(t * 3 + i);
      g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(r) + '" fill="' + d.col + '" stroke="' + INK + '" stroke-width="1"/>';
    }
  });
  return tr(x, y, s, g);
}

// ── a gauge: arc in three zones, a needle at v (0..1), a word under it ──
function dial(x, y, r, v, word, col) {
  var g = "", a0 = Math.PI, zones = [["#c9a59a", 0, .33], ["#d9b47a", .33, .66], [col || ORANGE, .66, 1]];
  zones.forEach(function (z) { var A = Math.PI + z[1] * Math.PI, B = Math.PI + z[2] * Math.PI; g += '<path d="M' + f(x + Math.cos(A) * r) + ' ' + f(y + Math.sin(A) * r) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + Math.cos(B) * r) + ' ' + f(y + Math.sin(B) * r) + '" stroke="' + z[0] + '" stroke-width="' + f(r * .22) + '" fill="none"/>'; });
  g += '<path d="M' + f(x - r * 1.14) + ' ' + f(y) + ' A' + f(r * 1.14) + ' ' + f(r * 1.14) + ' 0 0 1 ' + f(x + r * 1.14) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M' + f(x - r * 1.14) + ' ' + f(y) + ' H' + f(x + r * 1.14) + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i <= 10; i++) { var a = Math.PI + i / 10 * Math.PI; g += '<path d="M' + f(x + Math.cos(a) * r * .82) + ' ' + f(y + Math.sin(a) * r * .82) + ' L' + f(x + Math.cos(a) * r * .72) + ' ' + f(y + Math.sin(a) * r * .72) + '" stroke="' + INK + '" stroke-width="2"/>'; }
  var an = Math.PI + clamp(v) * Math.PI;
  g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(an) * r * .9) + ' ' + f(y + Math.sin(an) * r * .9) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  if (word) g += T(word, x, y + r * .42 + 10, r * .26, INK, 800);
  return g;
}

// ── the female reproductive tract, frontal section. o.wall 0..1 (vaginal wall thickness: 1 with estrogen, .3 after menopause),
//    o.flow 0..1 (blood running in the wall), o.hi: "uterus" | "ovaries" | "vagina" (that part in colour, the rest dimmed), o.pelvis ──
function anatomy(x, y, s, o) {
  o = o || {}; var t = now(), g = "", wall = o.wall == null ? 1 : o.wall, hi = o.hi;
  function part(name, inner) { return hi && hi !== name ? '<g opacity=".38" style="filter:saturate(.3)">' + inner + '</g>' : inner; }
  if (o.pelvis !== false) {   // the pelvic bones behind, faint: iliac wings, sacrum, pubic arch
    var wing = [[60, -150], [150, -230], [250, -250], [300, -190], [270, -90], [200, -20], [150, 60], [110, 150], [40, 170], [30, 120], [90, 40], [110, -40]];
    g += '<g opacity=".55">' + shape(wing, BONE, 1.8) + shape(mirror(wing), BONE, 1.8) + shape([[-50, -170], [50, -170], [44, -60], [0, -10], [-44, -60]], BONE, 1.8) + '</g>';
  }
  // ovaries and their ligaments
  var ov = "";
  [-1, 1].forEach(function (sd) { ov += line([[sd * 70, -110], [sd * 120, -70], [sd * 150, -60]], "#c9a58a", 3) + '<ellipse cx="' + f(sd * 168) + '" cy="-62" rx="34" ry="22" fill="' + OVA + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="' + f(sd * 160) + '" cy="-66" r="6" fill="#f6e3c4" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(sd * 178) + '" cy="-56" r="4" fill="#f6e3c4" stroke="' + INK + '" stroke-width="1.2"/>'; });
  // fallopian tubes from the top corners, arching out to the fimbriae over the ovaries
  var tb = "";
  [-1, 1].forEach(function (sd) {
    var p = [[sd * 66, -150], [sd * 120, -168], [sd * 180, -160], [sd * 214, -130], [sd * 218, -96]];
    tb += line(p, INK, 15) + line(p, MUSC, 10.5);
    for (var i = 0; i < 6; i++) { var a = (-20 + i * 30) * Math.PI / 180; tb += line([[sd * 218, -96], [sd * (218 + Math.cos(a) * 10), -96 + 16 + Math.sin(a) * 8]], MUSCD, 4); }
  });
  // the uterus: a pear, thick muscle wall, triangular cavity, the cervix below
  var ut = [[-78, -160], [-40, -190], [40, -190], [78, -160], [70, -90], [40, -30], [28, 20], [-28, 20], [-40, -30], [-70, -90]];
  var cav = [[-44, -150], [44, -150], [10, -60], [6, 10], [-6, 10], [-10, -60]];
  var uterus = shape(ut, MUSC, 2.6) + '<path d="M-60 -130 Q0 -110 60 -130 M-52 -90 Q0 -76 52 -90 M-36 -48 Q0 -38 36 -48" stroke="' + MUSCD + '" stroke-width="1.6" fill="none"/>' + shape(cav, LUMEN, 2);
  // the vagina: a tube from the cervix down, its walls thick (estrogen) or thin; rugae folds on the inner wall
  var w = lerp(9, 30, wall), top = 26, bot = 230, L = [], R = [], Li = [], Ri = [];
  for (var yy = top; yy <= bot; yy += 17) { var k = (yy - top) / (bot - top), half = lerp(46, 38, k); L.push([-half, yy]); R.push([half, yy]); Li.push([-half + w, yy]); Ri.push([half - w, yy]); }
  var vag = '<path d="' + S(L) + ' L' + S(R.slice().reverse()).slice(1) + ' Z" fill="' + MUSC + '" stroke="' + INK + '" stroke-width="2.6"/>';
  vag += '<path d="' + S(Li) + ' L' + S(Ri.slice().reverse()).slice(1) + ' Z" fill="' + (wall > .6 ? LUMEN : "#f1e4dc") + '" stroke="' + INK + '" stroke-width="1.8"/>';
  var nr = Math.round(lerp(2, 11, wall));   // rugae: many soft folds when thick, few when thin
  for (var i = 0; i < nr; i++) { var ry = top + 14 + i * (bot - top - 24) / Math.max(1, nr - 1); [-1, 1].forEach(function (sd) { var xi = sd * (lerp(46, 38, (ry - top) / (bot - top)) - w); vag += line([[xi, ry - 5], [xi - sd * 7, ry], [xi, ry + 5]], MUSCD, 1.8); }); }
  // the cervix plug where uterus meets vagina
  vag += shape([[-30, 14], [30, 14], [26, 42], [-26, 42]], "#d48d86", 2) + line([[-6, 36], [6, 36]], INK, 2.2);
  // blood in the wall: small red runs along both walls, moving down
  if (o.flow) { for (var j = 0; j < 14; j++) { var u = (t * .35 + j / 14) % 1, yy2 = lerp(top + 10, bot - 6, u); [-1, 1].forEach(function (sd) { var xx = sd * (lerp(46, 38, u) - w * .5); vag += '<circle cx="' + f(xx) + '" cy="' + f(yy2) + '" r="' + f(2.6 + 2.4 * o.flow) + '" fill="' + VES + '" opacity="' + f(clamp(o.flow) * (1 - Math.abs(u - .5))) + '"/>'; }); } }
  g += part("ovaries", ov) + part("uterus", tb + uterus) + part("vagina", vag);
  return tr(x, y, s, g);
}

// ── the vaginal wall in cross-section, a block cut open (like the skin block in «الليزر»).
//    o.th 0..1: epithelium thickness (1 = estrogen, thick, many cell layers, folds; 0 = thin, flat); o.moist 0..1 (a film of fluid and drops),
//    o.flow 0..1 (blood running in the capillaries), o.dry 0..1 (cracks on the surface) ──
function wallCut(x, y, w, h, o) {
  o = o || {}; var t = now(), g = "", th = clamp(o.th == null ? 1 : o.th), dep = 46;
  var epi = lerp(26, 96, th), lam = h * .42, mus = h - epi - lam;
  // the surface line: folds (rugae) when thick, flat when thin
  var surf = []; for (var i = 0; i <= 40; i++) { var xx = x + w * i / 40; surf.push([xx, y + Math.sin(i / 40 * Math.PI * 6) * 9 * th]); }
  // top face (isometric depth)
  g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + dep) + ' ' + f(y - dep * .7) + ' L' + f(x + w + dep) + ' ' + f(y - dep * .7) + ' L' + f(x + w) + ' ' + f(y) + ' Z" fill="' + (o.moist ? "#ecd0cb" : "#e6cfc6") + '" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M' + f(x + w) + ' ' + f(y) + ' L' + f(x + w + dep) + ' ' + f(y - dep * .7) + ' L' + f(x + w + dep) + ' ' + f(y + h - dep * .7) + ' L' + f(x + w) + ' ' + f(y + h) + ' Z" fill="' + MUSCD + '" stroke="' + INK + '" stroke-width="2"/>';
  // muscle layer at the bottom: striped
  var my = y + epi + lam;
  g += '<rect x="' + f(x) + '" y="' + f(my) + '" width="' + w + '" height="' + f(mus) + '" fill="' + MUSC + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var k = 0; k < 6; k++) g += line([[x + 6, my + 12 + k * (mus - 18) / 5], [x + w * .5, my + 8 + k * (mus - 18) / 5], [x + w - 6, my + 12 + k * (mus - 18) / 5]], MUSCD, 2);
  // lamina propria: loose tissue with capillary loops reaching up toward the epithelium
  var ly = y + epi;
  g += '<rect x="' + f(x) + '" y="' + f(ly) + '" width="' + w + '" height="' + f(lam) + '" fill="' + LAM + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var c = 0; c < 9; c++) { var r0 = rnd(c + 3); g += '<path d="M' + f(x + 10 + c * w / 9) + ' ' + f(ly + lam * (.3 + .4 * r0)) + ' q' + f(6) + ' ' + f(-8) + ' ' + f(12) + ' 0" stroke="#d9a79a" stroke-width="1.4" fill="none"/>'; }
  var vy = ly + lam * .62, ves = [];
  for (var v = 0; v <= 30; v++) { var vx = x + w * v / 30; ves.push([vx, vy + Math.sin(v / 30 * Math.PI * 4) * lam * .22 - (v % 5 === 2 ? lam * .25 : 0)]); }
  var vw = lerp(5, 13, clamp(o.flow == null ? .6 : o.flow));
  g += line(ves, INK, vw + 3.4) + line(ves, VES, vw);
  if (o.flow) for (var d = 0; d < 16; d++) { var u = (t * .25 + d / 16) % 1, idx = Math.floor(u * 30), fr = u * 30 - idx, p = [lerp(ves[idx][0], ves[idx + 1][0], fr), lerp(ves[idx][1], ves[idx + 1][1], fr)]; g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="4.4" ry="2.8" fill="#e8786a" stroke="' + INK + '" stroke-width=".8" opacity="' + f(clamp(o.flow)) + '"/>'; }
  // epithelium: rows of flattened cells, more rows when thick
  g += '<path d="' + S(surf) + ' L' + f(x + w) + ' ' + f(ly) + ' L' + f(x) + ' ' + f(ly) + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2"/>';
  var rows = Math.max(2, Math.round(epi / 15));
  for (var rr = 1; rr < rows; rr++) { var yy3 = ly - rr * epi / rows, cw = 24 - rr * 1.5; for (var cx = x + (rr % 2) * cw / 2; cx < x + w - 6; cx += cw) { var sy = Math.sin((cx - x) / w * Math.PI * 6) * 9 * th * (rr / rows); g += '<ellipse cx="' + f(cx + cw / 2) + '" cy="' + f(yy3 + sy) + '" rx="' + f(cw / 2 - 1.5) + '" ry="' + f(Math.min(6, epi / rows / 2 - .5)) + '" fill="' + EPIL + '" stroke="#c98c84" stroke-width="1"/>'; } }
  // moisture: a blue film on the surface and drops
  if (o.moist) { g += '<path d="' + S(surf.map(function (p) { return [p[0], p[1] - 3]; })) + '" stroke="#8fb3c7" stroke-width="' + f(5 * o.moist) + '" fill="none" opacity=".9"/>'; for (var q = 0; q < 6; q++) { var qx = x + 30 + q * (w - 60) / 5, qy = y - 14 - 6 * Math.sin(t * 2 + q); g += '<path d="M' + f(qx) + ' ' + f(qy - 12) + ' Q' + f(qx + 8) + ' ' + f(qy) + ' ' + f(qx) + ' ' + f(qy + 4) + ' Q' + f(qx - 8) + ' ' + f(qy) + ' ' + f(qx) + ' ' + f(qy - 12) + ' Z" fill="#a9c6d6" stroke="' + INK + '" stroke-width="1.3" opacity="' + f(o.moist) + '"/>'; } }
  if (o.dry) for (var z = 0; z < 5; z++) { var zx = x + 50 + z * (w - 100) / 4; g += line([[zx, y + 2], [zx + 6, y + 10], [zx - 2, y + 18], [zx + 5, y + 26]], ORANGE, 2.2, ' opacity="' + f(o.dry) + '"'); }
  g += '<rect x="' + f(x) + '" y="' + f(y - 12) + '" width="' + w + '" height="' + f(h + 12) + '" fill="none" stroke="none"/>';
  return { svg: g, epiY: [y, ly], lamY: [ly, my], musY: [my, y + h] };
}

// ── a night's sleep (8 h): wake, REM (dreams), light, deep — with REM periods every ~90 min that get longer toward morning.
//    o.mark: show the blood-flow bars under each REM block (k 0..1); hours drawn up to hDraw ──
var HY = [[0, 0], [.2, 2], [.6, 3], [1.1, 2], [1.4, 1], [1.6, 2], [2.1, 3], [2.6, 2], [2.9, 1], [3.25, 2], [3.9, 3], [4.3, 2], [4.5, 1], [5.0, 2], [5.7, 2], [6.0, 1], [6.6, 2], [7.0, 1], [7.7, 0], [8, 0]];
var HYC = [INK, BLUE, OLIVE, "#6f8090"], HYN = ["Awake", "Dreams", "Light", "Deep"];
function hypno(x, y, w, h, hDraw, o) {
  o = o || {}; var g = "", row = function (s) { return y + s * h / 3; }, X = function (hr) { return x + hr / 8 * w; };
  for (var s = 0; s < 4; s++) g += '<path d="M' + f(x) + ' ' + f(row(s)) + ' H' + f(x + w) + '" stroke="#cbbf9f" stroke-width="1.2" stroke-dasharray="4 6"/>' + T(HYN[s], x - 12, row(s) + 7, 21, s === 1 ? BLUE : MUTEC, 700, "end");
  g += '<path d="M' + f(x) + ' ' + f(y - 14) + ' V' + f(y + h + 14) + ' H' + f(x + w) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  for (var hr = 0; hr <= 8; hr++) g += '<path d="M' + f(X(hr)) + ' ' + f(y + h + 14) + ' v8" stroke="' + INK + '" stroke-width="2"/>' + T(hr + "h", X(hr), y + h + 44, 19, INK, 700);
  var d = "", rem = [];
  for (var i = 0; i < HY.length - 1; i++) {
    var a = HY[i], b = HY[i + 1]; if (a[0] > hDraw) break;
    var bx = Math.min(b[0], hDraw);
    d += (i ? " L" : "M") + f(X(a[0])) + " " + f(row(a[1])) + " L" + f(X(bx)) + " " + f(row(a[1]));
    if (b[0] <= hDraw) d += " L" + f(X(b[0])) + " " + f(row(b[1]));
    if (a[1] === 1) rem.push([a[0], bx]);
  }
  rem.forEach(function (r) { g += '<rect x="' + f(X(r[0])) + '" y="' + f(row(1) - 10) + '" width="' + f(X(r[1]) - X(r[0])) + '" height="20" fill="' + BLUE + '" opacity=".35"/>'; });
  g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
  if (o.mark) rem.forEach(function (r, j) {   // blood rushes: an orange bar under each dream block, pulsing
    var k = clamp(o.mark * 5 - j), p = .85 + .15 * Math.sin(now() * 5 + j);
    if (k > 0) g += '<rect x="' + f(X(r[0])) + '" y="' + f(y + h + 60) + '" width="' + f((X(r[1]) - X(r[0])) * k) + '" height="' + f(30 * p) + '" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>';
  });
  return g;
}
var MUTEC = "#8f8576";

// ── a bed from the side with her lying on her back under the blanket (person kit side view, rot -90); o.eyes, o.mouth ──
function bed(x, y, s, o) {
  o = o || {}; var t = now(), g = "", br = .5 + .5 * Math.sin(t * 1.6);
  g += '<rect x="' + f(x - 30) + '" y="' + f(y - 120) + '" width="26" height="200" rx="6" fill="#a9784d" stroke="' + INK + '" stroke-width="2.4"/>';   // headboard
  g += '<rect x="' + f(x + 560) + '" y="' + f(y - 50) + '" width="22" height="130" rx="6" fill="#a9784d" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<rect x="' + f(x - 10) + '" y="' + f(y) + '" width="580" height="44" rx="10" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + f(x - 10) + '" y="' + f(y + 44) + '" width="580" height="22" fill="#a9784d" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M' + f(x) + ' ' + f(y + 66) + ' v26 M' + f(x + 550) + ' ' + f(y + 66) + ' v26" stroke="' + INK + '" stroke-width="8"/>';
  g += '<ellipse cx="' + f(x + 70) + '" cy="' + f(y - 14) + '" rx="78" ry="26" fill="#efe6d2" stroke="' + INK + '" stroke-width="2.2"/>';   // pillow
  var p = PERSON.side({ x: x + 250, y: y - 36, s: s, dir: 1, rot: -90, outfit: { base: "woman", colors: { shirt: "#c7a0b8", shirtD: "#a37f96" } }, breath: br,
    legs: [{ hip: 0, knee: 4 }, { hip: 0, knee: 4 }], arms: [{ sh: 6, el: 30, hand: "relaxed" }, { sh: 4, el: 30, hand: "relaxed" }], face: { eyes: o.eyes == null ? .05 : o.eyes, mouth: o.mouth || "neutral" } });
  g += p.svg;
  // the blanket over her from the chest down, rising and falling with her breath
  g += '<path d="M' + f(x + 150) + ' ' + f(y + 4) + ' Q' + f(x + 160) + ' ' + f(y - 74 - 3 * br) + ' ' + f(x + 250) + ' ' + f(y - 70 - 3 * br) + ' L' + f(x + 520) + ' ' + f(y - 56) + ' Q' + f(x + 556) + ' ' + f(y - 40) + ' ' + f(x + 560) + ' ' + f(y + 30) + ' L' + f(x + 150) + ' ' + f(y + 30) + ' Z" fill="#8aa0ae" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M' + f(x + 300) + ' ' + f(y - 60) + ' Q' + f(x + 320) + ' ' + f(y - 20) + ' ' + f(x + 300) + ' ' + f(y + 20) + ' M' + f(x + 420) + ' ' + f(y - 54) + ' Q' + f(x + 440) + ' ' + f(y - 16) + ' ' + f(x + 420) + ' ' + f(y + 20) + '" stroke="#6d8494" stroke-width="2" fill="none"/>';
  return g;
}
function moonStars(x, y, t) {
  var g = '<path d="M' + f(x) + ' ' + f(y - 40) + ' A40 40 0 1 0 ' + f(x + 30) + ' ' + f(y + 28) + ' A32 32 0 1 1 ' + f(x) + ' ' + f(y - 40) + ' Z" fill="#e9d48a" stroke="' + INK + '" stroke-width="2.2"/>';
  [[70, -30, 1], [110, 20, .7], [60, 50, .55]].forEach(function (s, i) { var k = s[2] * (.85 + .15 * Math.sin(t * 2 + i)); g += '<path d="M' + f(x + s[0]) + ' ' + f(y + s[1] - 14 * k) + ' L' + f(x + s[0] + 4 * k) + ' ' + f(y + s[1] - 4 * k) + ' L' + f(x + s[0] + 14 * k) + ' ' + f(y + s[1]) + ' L' + f(x + s[0] + 4 * k) + ' ' + f(y + s[1] + 4 * k) + ' L' + f(x + s[0]) + ' ' + f(y + s[1] + 14 * k) + ' L' + f(x + s[0] - 4 * k) + ' ' + f(y + s[1] + 4 * k) + ' L' + f(x + s[0] - 14 * k) + ' ' + f(y + s[1]) + ' L' + f(x + s[0] - 4 * k) + ' ' + f(y + s[1] - 4 * k) + ' Z" fill="' + INK + '"/>'; });
  return g;
}

// ── a potted plant: green and upright (k 1) or drooping and brown (k 0); soil wet or dry; a watering can pouring (pour 0..1) ──
function plant(x, y, s, k, pour) {
  var t = now(), g = "", sw = 3 * Math.sin(t * 1.4);
  var green = k > .5 ? "#7d9a4f" : "#a89356", droop = (1 - k) * 60;
  [[-1, .9], [1, .8], [-1, .55], [1, .5], [0, 1.1]].forEach(function (l, i) {
    var bx = 0, by = -40 - i * 18, tx = l[0] * (60 + i * 6) + sw, ty = by - 60 * l[1] + droop * (l[0] ? 1 : .3);
    g += line([[0, -30], [l[0] * 6, by], [tx * .6, (by + ty) / 2]], OLIVE, 4) + shape([[tx * .55, (by + ty) / 2], [tx * .8 - 10, ty - 6], [tx, ty], [tx * .8 + 8, ty + 12]], green, 2);
  });
  g += shape([[-62, -30], [62, -30], [48, 70], [-48, 70]], "#bd7a52", 2.4) + '<rect x="-68" y="-40" width="136" height="20" rx="4" fill="#cd8a60" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<ellipse cx="0" cy="-40" rx="60" ry="8" fill="' + (k > .5 ? "#5a3f2a" : "#b59a72") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (k <= .5) g += line([[-30, -40], [-22, -36], [-26, -32]], INK, 1.4) + line([[18, -42], [26, -38]], INK, 1.4);
  if (pour) {
    g += tr(110, -150, 1, '<g transform="rotate(' + f(-25 * pour) + ')">' + shape([[-40, -30], [40, -30], [44, 40], [-44, 40]], "#7f97a6", 2.4) + '<path d="M-40 -10 L-100 -50 L-104 -42 L-44 6" fill="#7f97a6" stroke="' + INK + '" stroke-width="2.2"/><path d="M40 -20 Q80 0 40 30" stroke="' + INK + '" stroke-width="6" fill="none"/></g>');
    for (var d = 0; d < 8; d++) { var u = (t * 1.2 + d / 8) % 1; g += '<circle cx="' + f(18 - u * 10 + (d % 3 - 1) * 6) + '" cy="' + f(-160 + u * 120) + '" r="4" fill="#8fb3c7" stroke="' + INK + '" stroke-width="1" opacity="' + f(pour) + '"/>'; }
  }
  return tr(x, y, s, g);
}

// ── small icons ──
function speaker(x, y, s, muted) { var g = shape([[-40, -18], [-16, -18], [12, -42], [12, 42], [-16, 18], [-40, 18]], "#d8ccae", 2.4); if (muted) g += '<path d="M28 -20 L64 20 M64 -20 L28 20" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>'; else g += '<path d="M26 -16 Q40 0 26 16 M38 -30 Q62 0 38 30" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; return tr(x, y, s, g); }
function note(x, y, s) { return tr(x, y, s, '<path d="M-6 30 V-34 L34 -44 V20" stroke="' + INK + '" stroke-width="5" fill="none"/><ellipse cx="-16" cy="32" rx="13" ry="9" fill="' + INK + '"/><ellipse cx="24" cy="22" rx="13" ry="9" fill="' + INK + '"/>'); }
function pill(x, y, s, rot) { return tr(x, y, s, '<g transform="rotate(' + (rot || -30) + ')"><rect x="-50" y="-20" width="100" height="40" rx="20" fill="#8fb3c7" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -20 V20" stroke="' + INK + '" stroke-width="2"/><path d="M0 -20 H30 A20 20 0 0 1 30 20 H0 Z" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/></g>'); }
function clock(x, y, r, h, m) { var g = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="3"/>'; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; g += '<path d="M' + f(x + Math.sin(a) * r * .8) + ' ' + f(y - Math.cos(a) * r * .8) + ' L' + f(x + Math.sin(a) * r * .9) + ' ' + f(y - Math.cos(a) * r * .9) + '" stroke="' + INK + '" stroke-width="2"/>'; } var ah = (h + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2; return g + '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(ah) * r * .5) + ' ' + f(y - Math.cos(ah) * r * .5) + ' M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(am) * r * .75) + ' ' + f(y - Math.cos(am) * r * .75) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + ORANGE + '"/>'; }
function calendar(x, y, s, crossed, word) { var g = '<rect x="-80" y="-70" width="160" height="150" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-80" y="-70" width="160" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-44 -82 V-58 M44 -82 V-58" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' + T(word || "MONTHS", 0, -46, 18, "#fbf8f1", 800);
  for (var i = 0; i < 20; i++) { var cx = -60 + (i % 5) * 30, cy = -14 + Math.floor(i / 5) * 24; g += '<rect x="' + f(cx - 10) + '" y="' + f(cy - 9) + '" width="20" height="18" fill="none" stroke="#c9bd9f" stroke-width="1.2"/>'; if (i < crossed) g += '<path d="M' + f(cx - 8) + ' ' + f(cy - 7) + ' L' + f(cx + 8) + ' ' + f(cy + 7) + ' M' + f(cx + 8) + ' ' + f(cy - 7) + ' L' + f(cx - 8) + ' ' + f(cy + 7) + '" stroke="' + ORANGE + '" stroke-width="2.6" stroke-linecap="round"/>'; }
  return tr(x, y, s, g); }
function heart(x, y, s, col) { return tr(x, y, s, '<path d="M0 34 C-44 4 -48 -18 -34 -32 C-20 -46 -4 -38 0 -24 C4 -38 20 -46 34 -32 C48 -18 44 4 0 34 Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="3"/>'); }
function bubble(x, y, w, h, inner) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + f(h / 2.4) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + '<circle cx="' + f(x - w * .3) + '" cy="' + f(y + h / 2 + 18) + '" r="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(x - w * .38) + '" cy="' + f(y + h / 2 + 42) + '" r="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + inner; }
function phone(x, y, s, inner) { return tr(x, y, s, '<rect x="-90" y="-170" width="180" height="340" rx="24" fill="#2e2a26" stroke="' + INK + '" stroke-width="3"/><rect x="-78" y="-150" width="156" height="296" rx="10" fill="#f4ecdb"/>' + (inner || "")); }

return { brainHead: brainHead, dial: dial, anatomy: anatomy, wallCut: wallCut, hypno: hypno, bed: bed, moonStars: moonStars, plant: plant,
  speaker: speaker, note: note, pill: pill, clock: clock, calendar: calendar, heart: heart, bubble: bubble, phone: phone, shape: shape, line: line, T: T };
})();
