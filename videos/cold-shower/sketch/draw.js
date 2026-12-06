/* «الدش الساقع» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Panel units 640 × 786. Anatomy after the textbook pictures in ../refs/SOURCES.md, cut open the way «طب إزاي؟» v20 cuts the
   skin (block with layers, fat as circles, receptors as dots on nerve endings) and v17 draws lungs and heart. */
var CS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var EPI = "#d9907d", DER = "#efc4b4", FAT = "#ece2bd", FATL = "#d8cb9c", VEIN = "#b8463a", TILE = "#dfe6e4", TILED = "#c3cfcc",
    WATER = "#8fb3c9", WATERD = "#5f8aa6", BRAIN = "#9db07e", BRAIND = "#7d915f", LUNG = "#e8a99a", LUNGD = "#cf8676", HEART = "#c4553f", HEARTD = "#9c3f2e",
    SKIN = "#e0a98a", SKIND = "#c07f62", CHROME = "#b9c0c2", CHROMED = "#8d9597";
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function rect(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function txt(s, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + s + '</text>'; }
function num(s, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + s + '</text>'; }

// ── the bathroom: tiled wall, the shower pipe and head, the water falling (animated), the floor ──
function bathroom(o) {
  o = o || {}; var s = '<rect x="-400" y="-400" width="1440" height="1600" fill="' + TILE + '"/>';
  for (var y = -400; y < 1200; y += 64) s += line([[-400, y], [1040, y]], TILED, 2);
  for (var r = 0, y2 = -400; y2 < 1200; y2 += 64, r++) for (var x = -400 + (r % 2) * 32; x < 1040; x += 64) s += line([[x, y2], [x, y2 + 64]], TILED, 2);
  var hx = o.hx == null ? 230 : o.hx, hy = o.hy == null ? 40 : o.hy;
  s += rect(hx + 150, -400, 18, hy + 400 - 30, CHROME, 2) + line([[hx + 159, hy - 30], [hx + 159, hy - 12], [hx + 70, hy - 12]], CHROMED, 16) + line([[hx + 159, hy - 30], [hx + 159, hy - 12], [hx + 70, hy - 12]], CHROME, 11);
  s += shape([[hx - 70, hy + 30], [hx - 50, hy - 6], [hx + 80, hy - 6], [hx + 100, hy + 30]], CHROME, 2.4) + rect(hx - 74, hy + 26, 178, 12, CHROMED, 2, 6);
  if (o.on !== false) s += water(hx + 15, hy + 44, o.len || 760, 150, o.k == null ? 1 : o.k);
  return s;
}
function water(x, y, len, w, k) {   // falling streaks and drops, always running
  var t = now(), s = "", n = Math.round(34 * k); if (n <= 0) return "";
  for (var i = 0; i < n; i++) {
    var sx = x - w / 2 + w * rnd(i), sp = 900 + 300 * rnd(i + 9), spread = (sx - x) * .55, ph = (t * sp / len + rnd(i + 3)) % 1, yy = y + ph * len, xx = sx + spread * ph;
    s += line([[xx, yy], [xx + spread * .04, yy + 52]], WATERD, 5, ' opacity="' + f(.85 * (1 - ph * .5)) + '"') + line([[xx, yy + 2], [xx, yy + 30]], "#d7e6ef", 1.6);
  }
  return s;
}
// the man in the shower, chest up, bare shoulders (the shared person kit with the top in his own skin colour)
function bather(x, y, s, face, o) {
  o = o || {}; var t = now(), br = .5 + .5 * Math.sin(t * 2.2);
  var arms = o.arms || [{ rel: [-20, 120], hand: "relaxed" }, { rel: [20, 120], hand: "relaxed" }];
  var p = PERSON.front({ x: x, y: y, s: s, breath: br, legs: "stand", arms: arms, head: o.head || { tilt: 2 * Math.sin(t * .9) }, face: face || {},
    outfit: "swim" });
  return p.svg;
}
// a water droplet shape
function drop(x, y, r, col) { return shape([[x, y - r * 1.7], [x + r * .7, y - r * .3], [x + r, y + r * .3], [x, y + r], [x - r, y + r * .3], [x - r * .7, y - r * .3]], col || WATER, 1.8); }

// ── the skin, cut open (v20): surface, epidermis, dermis, fat; cold receptors (blue) many, warm (orange) few;
//    nerve fibres gather into one nerve that leaves on the right. o.sig: 0..1 a signal runs along the nerve
function skinBlock(o) {
  o = o || {}; var t = now(), s = "", X0 = -40, X1 = 680, top = 300;
  var surf = []; for (var x = X0; x <= X1; x += 40) surf.push([x, top + 8 * Math.sin(x / 70)]);
  s += shape(surf.concat([[X1, 900], [X0, 900]]), FAT, 2);
  for (var i = 0; i < 26; i++) s += circ(X0 + 30 + (i % 9) * 82 + (Math.floor(i / 9) % 2) * 40, 560 + Math.floor(i / 9) * 70, 30, "#f3ead0", 1.6);
  s += shape(surf.concat([[X1, 520], [X0, 520]]), DER, 2) + shape(surf.concat(surf.slice().reverse().map(function (p) { return [p[0], p[1] + 46]; })), EPI, 2);
  s += line([[X0, 500], [X1, 492]], VEIN, 9) + line([[X0, 500], [X1, 492]], "#d76a55", 4);   // a small vessel in the dermis
  // receptors on nerve endings
  var cold = [60, 130, 190, 260, 330, 400, 460, 530, 600], warm = [225, 495];
  var nx = 560, ny = 700;
  cold.concat(warm).forEach(function (rx, i) {
    var ry = top + 64 + 10 * Math.sin(rx), isW = i >= cold.length;
    s += line([[rx, ry], [rx + (nx - rx) * .35, ry + 120], [nx - 20 + i * 2, 640], [nx, ny]], "#cbbf9f", 4) + line([[rx, ry], [rx + (nx - rx) * .35, ry + 120], [nx - 20 + i * 2, 640], [nx, ny]], "#f1e8cc", 1.6);
  });
  s += line([[nx, ny - 10], [nx + 10, 900]], "#cbbf9f", 16) + line([[nx, ny - 10], [nx + 10, 900]], "#f1e8cc", 9);
  cold.forEach(function (rx, i) { var ry = top + 64 + 10 * Math.sin(rx), lit = o.lit ? (.5 + .5 * Math.sin(t * 5 + i)) : 0; s += circ(rx, ry, 11 + 3 * lit, BLUE, 1.8) + (o.lit ? circ(rx, ry, 18 + 8 * lit, "none", 1.4, ' stroke="' + BLUE + '" opacity="' + f(.6 * (1 - lit)) + '"') : ""); });
  warm.forEach(function (rx) { var ry = top + 64 + 10 * Math.sin(rx); s += circ(rx, ry, 11, ORANGE, 1.8); });
  if (o.sig) {   // blue pulses running down every fibre into the nerve
    for (var j = 0; j < 6; j++) { var ph = (t * .9 + j / 6) % 1, px = nx + 10 * ph, py = ny + (900 - ny) * ph; s += circ(px, py, 9, BLUE, 1.4, ' opacity="' + f(o.sig) + '"'); }
    cold.forEach(function (rx, i) { var ry = top + 64 + 10 * Math.sin(rx), ph = (t * 1.1 + i * .13) % 1, p = ph < .5 ? [rx + (rx + (nx - rx) * .35 - rx) * ph * 2, ry + 120 * ph * 2] : [rx + (nx - rx) * .35 + (nx - rx - (nx - rx) * .35) * (ph - .5) * 2, ry + 120 + (ny - ry - 120) * (ph - .5) * 2]; s += circ(p[0], p[1], 6, BLUE, 1.2, ' opacity="' + f(o.sig) + '"'); });
  }
  if (o.drops) for (var d = 0; d < 7; d++) { var ph2 = (t * .8 + rnd(d)) % 1; s += drop(40 + d * 95, top - 260 + 250 * ph2, 13, WATER); }
  return s;
}

// ── the brain from the side (v20's green brain) with the emergency button on it ──
function brain(x, y, sc, o) {
  o = o || {}; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += shape([[-10, 120], [10, 120], [22, 170], [-2, 176]], BRAIND, 2.4);   // brain stem
  s += shape([[-150, 30], [-160, -40], [-110, -100], [-30, -120], [60, -110], [130, -70], [160, 0], [140, 60], [70, 90], [20, 110], [-60, 100], [-120, 80]], BRAIN, 2.6);
  s += shape([[40, 70], [120, 60], [140, 100], [90, 130], [30, 115]], BRAIND, 2.2);   // cerebellum
  [[[-120, -40], [-80, -70], [-40, -40], [0, -80]], [[-130, 20], [-80, 0], [-40, 30], [10, -10], [60, 10]], [[20, -60], [70, -70], [110, -30]], [[-90, 70], [-40, 60], [0, 80]], [[60, 40], [110, 20], [140, 30]]].forEach(function (g) { s += line(g, BRAIND, 3); });
  if (o.alarm) { var k = .5 + .5 * Math.sin(now() * 9); s += circ(-20, -20, 70 + 30 * k, "none", 3, ' stroke="' + ORANGE + '" opacity="' + f(.7 * (1 - k)) + '"'); }
  return s + '</g>';
}
// the big red emergency button (mushroom head on a yellow-black base); press: 0..1
function button(x, y, sc, press, glow) {
  var p = clamp(press || 0), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += rect(-80, 20, 160, 70, "#e2c12a", 2.4, 8);
  for (var i = -3; i < 4; i++) s += '<path d="M' + (i * 40 - 10) + ' 20 l30 0 l-30 70 l-30 0 Z" fill="' + INK + '" opacity=".85"/>';
  s += rect(-80, 20, 160, 70, "none", 2.4, 8) + rect(-34, 4 + 14 * p, 68, 20, "#8d9597", 2);
  s += '<ellipse cx="0" cy="' + f(4 + 14 * p) + '" rx="62" ry="22" fill="' + HEARTD + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<ellipse cx="0" cy="' + f(-6 + 14 * p) + '" rx="62" ry="22" fill="' + (glow ? "#e2563c" : HEART) + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<ellipse cx="-18" cy="' + f(-12 + 14 * p) + '" rx="20" ry="6" fill="#f08a74"/>';
  return s + '</g>';
}
// a fire alarm bell (analogy box), ringing
function bell(t, ring) {
  var a = ring ? 10 * Math.sin(t * 30) : 0;
  return '<g transform="rotate(' + f(a) + ' 0 -30)">' + shape([[-34, 22], [-30, -10], [-20, -34], [0, -42], [20, -34], [30, -10], [34, 22]], HEART, 2.2) + rect(-40, 20, 80, 10, HEARTD, 2, 4) + circ(0, 36, 7, "#e2c12a", 1.8) + '</g>' +
    (ring ? line([[-52, -30], [-62, -42]], ORANGE, 3) + line([[52, -30], [62, -42]], ORANGE, 3) + line([[-56, -8], [-70, -10]], ORANGE, 3) + line([[56, -8], [70, -10]], ORANGE, 3) : "");
}

// ── lungs and windpipe (v17), inflating with k (0..1); the rib-free front view ──
function lungs(x, y, sc, k, o) {
  o = o || {}; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">', g = 1 + .16 * k;
  s += rect(-16, -260, 32, 150, "#d8c9a6", 2.2, 8); for (var i = 0; i < 6; i++) s += line([[-16, -250 + i * 24], [16, -250 + i * 24]], "#b8a780", 2);
  [-1, 1].forEach(function (sd) {
    s += '<g transform="translate(' + (sd * 30) + ' -60) scale(' + f(g) + ') translate(' + (-sd * 30) + ' 60)">' + shape([[sd * 30, -120], [sd * 90, -110], [sd * 150, -40], [sd * 170, 60], [sd * 160, 150], [sd * 110, 170], [sd * 50, 140], [sd * 30, 40]], LUNG, 2.6);
    for (var b = 0; b < 4; b++) s += line([[sd * 40, -50], [sd * (70 + b * 20), -20 + b * 40], [sd * (100 + b * 15), 20 + b * 40]], LUNGD, 3);
    s += '</g>';
  });
  s += line([[0, -110], [0, -70], [-40, -40]], "#d8c9a6", 18) + line([[0, -70], [40, -40]], "#d8c9a6", 18);
  if (o.air) { var t = now(); for (var a = 0; a < 5; a++) { var ph = (t * 1.6 + a / 5) % 1; s += circ(0, -330 + 220 * ph, 9 - 3 * ph, "#cfe0ee", 1.4, ' opacity="' + f(o.air * (1 - ph * .4)) + '"'); } }
  return s + '</g>';
}
// ── the heart (v17 look: rounded, two vessels on top), beating at bpm ──
function heart(x, y, sc, bpm) {
  var t = now(), b = Math.pow(Math.max(0, Math.sin(t * Math.PI * (bpm || 70) / 60)), 8), k = 1 + .08 * b;
  var arch = '<path d="M-6 -60 C-8 -130 70 -140 74 -80" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-6 -60 C-8 -130 70 -140 74 -80" fill="none" stroke="' + HEART + '" stroke-width="24" stroke-linecap="round"/>' +
    line([[10, -118], [6, -150]], INK, 14) + line([[10, -118], [6, -150]], HEART, 9) + line([[34, -126], [36, -158]], INK, 14) + line([[34, -126], [36, -158]], HEART, 9);
  var pulm = '<path d="M30 -50 C30 -90 -40 -100 -60 -80" fill="none" stroke="' + INK + '" stroke-width="26" stroke-linecap="round"/><path d="M30 -50 C30 -90 -40 -100 -60 -80" fill="none" stroke="' + BLUE + '" stroke-width="20" stroke-linecap="round"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc * k) + ')">' + arch + shape([[-10, -60], [-60, -70], [-96, -40], [-100, 10], [-70, 60], [-10, 110], [50, 70], [86, 10], [80, -40], [40, -64]], HEART, 2.6) + pulm +
    line([[-20, -40], [-40, 20], [-8, 80]], HEARTD, 3) + '<path d="M-70 -20 Q-60 -40 -40 -44" fill="none" stroke="#e57c66" stroke-width="6" stroke-linecap="round"/></g>';
}
// a little heart-rate chip: ♥ and the bpm number
function bpmChip(x, y, n, k) { if (k <= 0) return ""; return '<g opacity="' + f(clamp(k)) + '" transform="translate(' + f(x) + ' ' + f(y) + ')">' + rect(-70, -26, 140, 52, "#fbf8f1", 2, 10) + heart(-38, 6, .2, 120) + num(String(Math.round(n)), 18, 14, 30, ORANGE) + txt("نبضة/د", 18, 38, 12, INK, 700) + '</g>'; }

// ── a blood vessel under the skin, cut along its length: w = open width (1 wide .. .45 narrow); cells flow; heat escapes ──
function vessel(o) {
  o = o || {}; var t = now(), w = o.w == null ? 1 : o.w, cy = 470, hw = 110 * w, s = "";
  s += rect(-60, 160, 760, 120, EPI, 2) + rect(-60, 280, 760, 420, DER, 2);
  var wall = 22;
  s += rect(-60, cy - hw - wall, 760, wall, "#c97f6b", 2) + rect(-60, cy + hw, 760, wall, "#c97f6b", 2) + rect(-60, cy - hw, 760, hw * 2, "#f3d6cc", 0);
  for (var i = 0; i < 12; i++) { var ph = ((t * (.18 + .1 * (o.speed || 0))) + i / 12) % 1, cx = -60 + 760 * ph, yy = cy + (rnd(i) - .5) * hw * 1.3; s += '<ellipse cx="' + f(cx) + '" cy="' + f(yy) + '" rx="' + f(26 * Math.max(.55, w)) + '" ry="' + f(12 * Math.max(.6, w)) + '" fill="' + HEART + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  var heat = o.heat == null ? w : o.heat;
  for (var h = 0; h < Math.round(7 * heat); h++) { var hp = (t * .7 + h / 7) % 1, hx = 30 + h * 90, hy = cy - hw - 30 - 300 * hp; s += line([[hx, hy], [hx + 10, hy - 14], [hx, hy - 28], [hx + 10, hy - 42]], ORANGE, 4, ' opacity="' + f(1 - hp) + '"'); }
  return s;
}
// a window with two shutters closing (k 0 open .. 1 shut) and snow outside
function windowBox(k) {
  var s = rect(-56, -56, 112, 112, "#cfe0ee", 2.4);
  for (var i = 0; i < 6; i++) s += circ(-44 + rnd(i) * 88, -44 + ((now() * 30 + rnd(i + 4) * 88) % 88), 3, "#fbf8f1", 0);
  var w = 56 * clamp(k); s += rect(-56, -56, w, 112, "#a9784d", 2) + rect(56 - w, -56, w, 112, "#a9784d", 2) + rect(-62, -62, 124, 124, "none", 3);
  return s;
}

// ── the body from the front (person kit) with the blood pulled to the core: arrows from the limbs to the chest ──
function bodyCore(k, face) {
  var t = now(), s = PERSON.front({ x: 320, y: 520, s: 1.25, breath: .5 + .5 * Math.sin(t * 2), legs: "stand", arms: [{ rel: [-30, 125], hand: "relaxed" }, { rel: [30, 125], hand: "relaxed" }], face: face || {}, outfit: "swim" }).svg;
  return s;
}

// ── a kidney with the adrenal gland on top, releasing noradrenaline (orange dots that drift up) ──
function adrenal(x, y, sc, k) {
  var t = now(), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += shape([[-50, -80], [10, -100], [60, -60], [70, 20], [40, 100], [-20, 110], [-60, 60], [-40, 10], [-70, -30]], "#a5473b", 2.6) + line([[-40, 10], [-90, 20], [-120, 10]], "#7a2e2e", 14);
  s += shape([[-50, -86], [-30, -140], [20, -150], [60, -110], [50, -70], [0, -96]], "#e2b04a", 2.4);
  s += '</g>';
  for (var i = 0; i < Math.round(14 * k); i++) { var ph = (t * .5 + i / 14) % 1, px = x + sc * (-10 + (rnd(i) - .5) * 160 + 40 * Math.sin(ph * 6 + i)), py = y + sc * (-150 - 500 * ph); s += mol(px, py, 9 * sc + 3, 1 - ph * .6); }
  return s;
}
function mol(x, y, r, op) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += (i ? " L" : "M") + f(x + r * Math.cos(a)) + " " + f(y + r * Math.sin(a)); } return '<path d="' + s + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(op == null ? 1 : op) + '"/>'; }

// ── the 1-hour tub at 14 °C: a tub in a cut, water level, the man sitting in it (person kit) ──
function tub(face, k) {
  var t = now(), s = "";
  s += PERSON.front({ x: 300, y: 560, s: 1.05, breath: .5 + .5 * Math.sin(t * 2.4), legs: "sit", arms: [{ rel: [-60, 60], hand: "fist" }, { rel: [60, 60], hand: "fist" }], face: face || {}, outfit: "swim" }).svg;
  var wl = 470 + 4 * Math.sin(t * 1.5);
  s += '<path d="M40 ' + f(wl) + ' Q180 ' + f(wl - 8) + ' 320 ' + f(wl) + ' T600 ' + f(wl) + ' L600 640 L40 640 Z" fill="' + WATER + '" opacity=".72" stroke="' + WATERD + '" stroke-width="2.4"/>';
  s += '<path d="M20 380 L40 660 Q320 700 600 660 L620 380" fill="none" stroke="' + INK + '" stroke-width="5"/>' + rect(10, 372, 620, 16, "#f4f2ec", 2.4, 8);
  for (var i = 0; i < 4; i++) { var px = 90 + i * 140, ph = (t * .6 + rnd(i)) % 1; s += line([[px, wl + 30 + 60 * ph], [px + 20, wl + 30 + 60 * ph]], "#d7e6ef", 3, ' opacity="' + f(1 - ph) + '"'); }
  return s;
}
function thermo(x, y, k, label) {
  var s = rect(x - 12, y, 24, 160, "#fbf8f1", 2.2, 12) + circ(x, y + 172, 20, BLUE, 2.2) + '<rect x="' + f(x - 5) + '" y="' + f(y + 150 - 140 * k) + '" width="10" height="' + f(140 * k + 10) + '" fill="' + BLUE + '"/>';
  for (var i = 0; i < 6; i++) s += line([[x + 12, y + 20 + i * 24], [x + 24, y + 20 + i * 24]], INK, 2);
  return s + (label ? num(label, x + 2, y - 16, 30, BLUE) : "");
}
// two bars before/after, b grows to `ratio` times a
function bars(x, y, k, ratio, a, b) {
  var h0 = 60, h1 = h0 + (h0 * ratio - h0) * clamp(k), s = line([[x - 20, y], [x + 260, y]], INK, 3);
  s += rect(x, y - h0, 80, h0, "#b7ad97", 2) + rect(x + 140, y - h1, 80, h1, ORANGE, 2) + txt(a, x + 40, y + 30, 20) + txt(b, x + 180, y + 30, 20);
  return s;
}

// ── people icons grid (3000 people study): n figures, a fraction coloured ──
function crowd(x, y, cols, rows, sz, fn) {
  var s = ""; for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var i = r * cols + c, col = fn ? fn(i) : "#b7ad97", px = x + c * sz, py = y + r * sz * 1.25; s += circ(px, py - sz * .32, sz * .17, col, 1.2) + '<path d="M' + f(px - sz * .28) + ' ' + f(py + sz * .32) + ' Q' + f(px - sz * .28) + ' ' + f(py - sz * .12) + ' ' + f(px) + ' ' + f(py - sz * .12) + ' Q' + f(px + sz * .28) + ' ' + f(py - sz * .12) + ' ' + f(px + sz * .28) + ' ' + f(py + sz * .32) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return s;
}
// a calendar-row of work days: n days, absent days marked
function hbar(x, y, w, k, col, label) { return rect(x, y, w * clamp(k), 46, col, 2, 6) + txt(label, x - 70, y + 32, 20, INK, 800); }

// ── the shock curve: rises fast in the first minute, then eases down; k draws it; dot at time u ──
function curve(x, y, w, h, k, mark) {
  var s = line([[x, y], [x + w, y]], INK, 3) + line([[x, y], [x, y - h - 20]], INK, 3), pts = [];
  for (var i = 0; i <= 60; i++) { var tt = i / 60 * 5, v = tt < 1 ? Math.sin(tt * Math.PI / 2) : Math.exp(-(tt - 1) * .9) * .85 + .15 * Math.exp(-(tt - 1) * .3); pts.push([x + w * i / 60, y - h * v]); }
  var n = Math.max(2, Math.round(pts.length * clamp(k))); s += line(pts.slice(0, n), ORANGE, 6);
  for (var m = 0; m <= 5; m++) s += line([[x + w * m / 5, y], [x + w * m / 5, y + 12]], INK, 2) + num(String(m), x + w * m / 5, y + 42, 22, INK);
  s += txt("دقايق", x + w / 2, y + 78, 20, INK, 700);
  if (mark) s += line([[x + w / 5, y], [x + w / 5, y - h]], ORANGE, 2, ' stroke-dasharray="8 8"') + circ(x + w / 5, y - h, 12, ORANGE, 2);
  return s;
}
// a coffee cup (crossed out in the hook)
function cup(x, y, sc) { var t = now(); return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">' + shape([[-40, -30], [40, -30], [32, 40], [-32, 40]], "#f4f2ec", 2.4) + '<path d="M40 -16 q30 0 26 22 q-4 18 -30 16" fill="none" stroke="' + INK + '" stroke-width="5"/>' + '<ellipse cx="0" cy="-30" rx="40" ry="8" fill="#6b4a33" stroke="' + INK + '" stroke-width="2"/>' +
  [0, 1, 2].map(function (i) { var ph = (t * .8 + i / 3) % 1; return line([[-16 + i * 16, -44 - 40 * ph], [-8 + i * 16, -56 - 40 * ph], [-16 + i * 16, -68 - 40 * ph]], "#8f8576", 3, ' opacity="' + f(1 - ph) + '"'); }).join("") + '</g>'; }
// a pressure gauge (dial): v 0..1
function gauge(x, y, r, v, lab) {
  var s = circ(x, y, r, "#fbf8f1", 3), a0 = Math.PI * .8, a1 = Math.PI * 2.2;
  for (var i = 0; i <= 8; i++) { var a = a0 + (a1 - a0) * i / 8; s += line([[x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], i > 5 ? ORANGE : INK, 3); }
  var av = a0 + (a1 - a0) * clamp(v); s += line([[x, y], [x + Math.cos(av) * r * .72, y + Math.sin(av) * r * .72]], ORANGE, 5) + circ(x, y, 8, INK, 0);
  return s + (lab ? txt(lab, x, y + r * .55, r * .24, INK, 800) : "");
}
return { bathroom: bathroom, water: water, bather: bather, drop: drop, skinBlock: skinBlock, brain: brain, button: button, bell: bell, lungs: lungs, heart: heart, bpmChip: bpmChip, vessel: vessel, windowBox: windowBox, bodyCore: bodyCore, adrenal: adrenal, mol: mol, tub: tub, thermo: thermo, bars: bars, crowd: crowd, hbar: hbar, curve: curve, cup: cup, gauge: gauge, line: line, shape: shape, txt: txt, num: num, circ: circ, rect: rect,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SKIN: SKIN, WATER: WATER } };
})();
