/* «عياط البيبي بالليل» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js and by
   review.html. People: the shared person kit (PERSON.front / PERSON.head / PERSON.baby). Panel units: 640 × 786.
   Real shapes after the photos in ../refs/SOURCES.md: a bedside bassinet with mesh sides on splayed wooden legs, a parent's
   handheld video baby monitor with sound-level lights, a stopwatch, an infant hypnogram (active / quiet sleep, ~50 min cycles). */
var BN = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", CREAM = "#fbf8f1";
var NIGHT = "#2f4054", NIGHT2 = "#3d5268", WOOD = "#b98a5e", WOODD = "#8c6240", WOODL = "#d3aa7f", FLOOR = "#c49a6c", FLOORD = "#a57b50",
    SHEET = "#f4f0e6", SHEETD = "#ddd5c4", BLANKET = "#9fbfb8", BLANKETD = "#7a9e97", BLANKETL = "#bcd5cf", MESH = "#e9eef0", MESHD = "#b7c3c8",
    WALL = "#e6dcc4", MOON = "#f1e3b0", GREY = "#6d6a64";
var WOMAN = { hair: "long", fem: true }, WCOL = null;
function wcol() { if (!WCOL) WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" }); return WCOL; }
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function Pd(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]) + (close ? " Z" : ""); }
function line(pts, col, w, ex) { return '<path d="' + Pd(pts) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + Pd(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function poly(pts, fill, sw) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function txt(t, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + t + '</text>'; }
function num(t, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Serif\',Georgia,serif;fill:' + (col || INK) + '">' + t + '</text>'; }
var CN = 0;

// ── the mother's head on the pillow, the blanket up to her chin (seen from the foot of the bed) ──
// fc: face options for PERSON.head; o.hands: her fingers over the blanket's edge
function momInBed(cx, cy, s, fc, o) {
  o = o || {}; var t = now(), br = Math.sin(t * 1.7);
  var g = '';
  // the pillow
  g += shape([[cx - 92 * s, cy - 30 * s], [cx - 60 * s, cy - 52 * s], [cx + 60 * s, cy - 52 * s], [cx + 92 * s, cy - 30 * s], [cx + 96 * s, cy + 6 * s], [cx + 70 * s, cy + 30 * s], [cx - 70 * s, cy + 30 * s], [cx - 96 * s, cy + 6 * s]], CREAM, 2.2) +
       line([[cx - 70 * s, cy - 30 * s], [cx - 40 * s, cy - 24 * s]], SHEETD, 1.6) + line([[cx + 40 * s, cy - 36 * s], [cx + 72 * s, cy - 28 * s]], SHEETD, 1.6);
  var face = Object.assign({ eyes: 1, look: [0, 0] }, fc || {});
  if (face.eyes > .2 && Math.sin(t * 2.1 + 1) > .985) face.eyes = .05;          // a blink now and then
  g += PERSON.head([cx, cy - 4 * s + br * .6], 1.45 * s, (o.tilt || 0) + 1.5 * Math.sin(t * .9), { face: face, _of: WOMAN }, wcol());
  // the blanket, rising and falling with her breath; the folded sheet edge on top
  var by = cy + 30 * s - br * 1.2;
  g += shape([[cx - 150 * s, by + 6 * s], [cx - 80 * s, by - 6 * s], [cx, by - 2 * s], [cx + 80 * s, by - 6 * s], [cx + 150 * s, by + 6 * s], [cx + 160 * s, by + 120 * s], [cx - 160 * s, by + 120 * s]], BLANKET, 2.2) +
       shape([[cx - 150 * s, by + 6 * s], [cx - 80 * s, by - 6 * s], [cx, by - 2 * s], [cx + 80 * s, by - 6 * s], [cx + 150 * s, by + 6 * s], [cx + 150 * s, by + 22 * s], [cx + 80 * s, by + 14 * s], [cx, by + 18 * s], [cx - 80 * s, by + 14 * s], [cx - 150 * s, by + 22 * s]], SHEET, 2) +
       line([[cx - 60 * s, by + 40 * s], [cx - 30 * s, by + 70 * s], [cx - 40 * s, by + 110 * s]], BLANKETD, 2.4) + line([[cx + 50 * s, by + 44 * s], [cx + 70 * s, by + 90 * s]], BLANKETD, 2.4) + line([[cx - 120 * s, by + 50 * s], [cx - 110 * s, by + 100 * s]], BLANKETL, 3);
  if (o.hands) [-1, 1].forEach(function (sd) {   // her fingers curled over the blanket's edge
    g += PERSON.hand([cx + sd * 34 * s, by + 34 * s], -Math.PI / 2 + sd * .12, "relaxed", sd, .95 * s, wcol(), false);
    g += shape([[cx + sd * 34 * s - 13 * s, by + 34 * s], [cx + sd * 34 * s + 13 * s, by + 34 * s], [cx + sd * 34 * s + 14 * s, by + 60 * s], [cx + sd * 34 * s - 14 * s, by + 60 * s]], BLANKET, 0);
  });
  return g;
}

// ── a bedside bassinet in side view: splayed wooden legs, a frame, mesh sides you can see the baby through ──
// x, y: top-left of the basket; w, h. inner: what lies inside (drawn behind the mesh)
function bassinet(x, y, w, h, inner) {
  var g = '', legY = y + h, fy = legY + 120;
  // legs (A-frame, side view) and the bar between them
  g += poly([[x + 30, legY], [x + 44, legY], [x + 14, fy], [x + 2, fy]], WOOD, 2) + poly([[x + w - 44, legY], [x + w - 30, legY], [x + w - 2, fy], [x + w - 14, fy]], WOOD, 2) +
       rect(x + 20, legY + 70, w - 40, 10, WOODD, 2, 4);
  // the far rail and mattress, the baby, then the near mesh side and the rails
  g += rect(x, y, w, h, MESH, 2.2, 10) + rect(x + 8, y + h - 24, w - 16, 16, SHEET, 1.6, 6);
  g += '<g>' + (inner || "") + '</g>';
  var mesh = ''; for (var i = 1; i < 22; i++) { var mx = x + i * w / 22; mesh += '<path d="M' + f(mx) + ' ' + f(y + 6) + ' V' + f(y + h - 4) + '" stroke="' + MESHD + '" stroke-width="1.1"/>'; }
  for (var j = 1; j < 6; j++) { var my = y + j * h / 6; mesh += '<path d="M' + f(x + 4) + ' ' + f(my) + ' H' + f(x + w - 4) + '" stroke="' + MESHD + '" stroke-width=".8"/>'; }
  g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10" fill="' + MESH + '" opacity=".38"/>' + mesh;
  g += rect(x - 6, y - 8, w + 12, 14, CREAM, 2.2, 7) + rect(x - 4, y + h - 2, w + 8, 14, WOODL, 2.2, 6);
  return g;
}

// ── the bedroom at 3 a.m., seen from the foot of the bed ──
// o.mom: face options · o.baby: options for PERSON.baby (side view) · o.creak: 0..1 the bed creaks · o.clock: text
function bedroom(o) {
  o = o || {}; var t = now(), g = '';
  // wall, skirting and the wooden floor
  g += '<rect x="-400" y="-400" width="1440" height="1040" fill="' + WALL + '" opacity=".55"/>';
  g += '<rect x="-400" y="640" width="1440" height="400" fill="' + FLOOR + '"/>';
  for (var i = -8; i < 20; i++) g += '<path d="M' + (i * 70) + ' 640 L' + (i * 70 - 60) + ' 900" stroke="' + FLOORD + '" stroke-width="1.6"/>';
  g += '<path d="M-400 700 H1040 M-400 790 H1040" stroke="' + FLOORD + '" stroke-width="1.2"/>' + rect(-400, 626, 1440, 16, CREAM, 2);
  // the window with the night outside: moon, stars, curtains
  g += window_(36, 70, 196, 230, t);
  // the clock on the shelf: 3:00 in red digits
  g += clock(522, 176, o.clock || "3:00", o.clockGlow);
  // the parents' bed from the foot: headboard, the mattress, the mother, the footboard
  g += rect(262, 300, 360, 200, WOOD, 2.4, 16) + rect(282, 320, 320, 160, WOODL, 1.6, 10) + line([[300, 340], [584, 340]], WOODD, 1.2);
  g += momInBed(442, 448, 1, o.mom, { hands: o.hands });
  g += rect(242, 576, 400, 30, WOODD, 2.4, 8) + rect(258, 604, 20, 42, WOODD, 2) + rect(606, 604, 20, 42, WOODD, 2);
  if (o.creak) {   // the bed creaks: squiggles at the corner of the frame, and a word
    var k = clamp(o.creak), j = Math.sin(t * 40) * 1.2 * k;
    g += G('translate(' + f(j) + ' 0)', line([[232, 600], [214, 588], [228, 574], [210, 560]], ORANGE, 3.4) + line([[290, 566], [300, 548], [286, 534], [298, 516]], ORANGE, 3.4) + line([[330, 570], [346, 554], [336, 538]], ORANGE, 3), k);
    g += G('', txt("زييييق", 330, 508, 30, ORANGE, 800), k);
  }
  // the bassinet beside her, the baby inside
  var bo = Object.assign({ x: 142, y: 498, s: .78, view: "side", t: t, face: { eyes: 0 } }, o.baby || {});
  g += bassinet(30, 420, 230, 96, PERSON.baby(bo).svg);
  return g;
}
function window_(x, y, w, h, t) {
  var g = rect(x - 10, y - 10, w + 20, h + 20, CREAM, 2.4, 4) + rect(x, y, w, h, NIGHT, 2);
  for (var i = 0; i < 9; i++) { var sx = x + 14 + ((i * 53) % (w - 28)), sy = y + 16 + ((i * 37) % (h - 40)), tw = .35 + .65 * Math.abs(Math.sin(t * 2.2 + i * 1.7)); g += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(1.4 + (i % 3) * .6) + '" fill="#f5efd8" opacity="' + f(tw) + '"/>'; }
  g += '<circle cx="' + (x + w - 52) + '" cy="' + (y + 54) + '" r="24" fill="' + MOON + '"/><circle cx="' + (x + w - 42) + '" cy="' + (y + 46) + '" r="22" fill="' + NIGHT + '"/>';
  g += '<path d="M' + (x + w / 2) + ' ' + y + ' V' + (y + h) + ' M' + x + ' ' + (y + h / 2) + ' H' + (x + w) + '" stroke="' + CREAM + '" stroke-width="6"/>';
  g += shape([[x - 24, y - 20], [x + 26, y - 20], [x + 14, y + 90], [x + 30, y + h + 30], [x - 24, y + h + 30]], "#c98f6f", 2) + line([[x - 4, y - 10], [x + 4, y + h + 20]], "#a8735a", 1.4) +
       shape([[x + w - 26, y - 20], [x + w + 24, y - 20], [x + w + 24, y + h + 30], [x + w - 30, y + h + 30], [x + w - 14, y + 90]], "#c98f6f", 2) + line([[x + w + 4, y - 10], [x + w - 4, y + h + 20]], "#a8735a", 1.4) +
       rect(x - 40, y - 28, w + 80, 10, WOODD, 2, 4);
  return g;
}
function clock(cx, cy, label, glow) {
  var g = rect(cx - 74, cy + 34, 148, 10, WOOD, 2, 3);
  g += rect(cx - 60, cy - 34, 120, 68, "#2b2f36", 2.4, 12) + rect(cx - 50, cy - 24, 100, 46, "#15181d", 1.4, 6);
  g += '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" direction="ltr" unicode-bidi="bidi-override" style="direction:ltr;unicode-bidi:bidi-override;font:700 36px \'Courier New\',monospace;fill:#ff5a4a;letter-spacing:1px" opacity="' + f(.85 + .15 * (glow || 0)) + '">' + (Math.floor(now() * 2) % 2 ? label : label.replace(':', ' ')) + '</text>';
  return g;
}

// ── a stopwatch: sec = the hand position in seconds (0..30 marks the half-minute in orange) ──
function stopwatch(cx, cy, r, sec, opt) {
  opt = opt || {}; var g = '', a = -Math.PI / 2 + (sec / 60) * 2 * Math.PI;
  g += rect(cx - 14, cy - r - 30, 28, 20, "#c9c3b4", 2, 4) + rect(cx - 22, cy - r - 40, 44, 12, "#a39d8e", 2, 4) + poly([[cx + r * .62, cy - r * .9], [cx + r * .78, cy - r * 1.04], [cx + r * .9, cy - r * .9], [cx + r * .74, cy - r * .78]], "#a39d8e", 2);
  g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(r + 8) + '" fill="#d8d2c2" stroke="' + INK + '" stroke-width="2.6"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>';
  var fill = clamp(sec / 30), arc = Math.min(sec, 30) / 60 * 2 * Math.PI;
  if (fill > 0) g += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r * .86) + ' A' + f(r * .86) + ' ' + f(r * .86) + ' 0 ' + (arc > Math.PI ? 1 : 0) + ' 1 ' + f(cx + Math.sin(arc) * r * .86) + ' ' + f(cy - Math.cos(arc) * r * .86) + ' Z" fill="' + ORANGE + '" opacity=".22"/>';
  for (var i = 0; i < 60; i++) { var b = i / 60 * 2 * Math.PI, big = i % 5 === 0; g += '<path d="M' + f(cx + Math.sin(b) * r * (big ? .8 : .88)) + ' ' + f(cy - Math.cos(b) * r * (big ? .8 : .88)) + ' L' + f(cx + Math.sin(b) * r * .95) + ' ' + f(cy - Math.cos(b) * r * .95) + '" stroke="' + (i <= 30 && big ? ORANGE : INK) + '" stroke-width="' + (big ? 2.6 : 1.2) + '"/>'; }
  [0, 15, 30, 45].forEach(function (n) { var b = n / 60 * 2 * Math.PI; g += num(n === 0 ? "60" : String(n), cx + Math.sin(b) * r * .62, cy - Math.cos(b) * r * .62 + r * .09, r * .2, n === 30 || n === 15 ? ORANGE : INK); });
  g += line([[cx, cy], [cx + Math.cos(a) * r * .84, cy + Math.sin(a) * r * .84]], ORANGE, Math.max(2.5, r * .045)) + '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .07) + '" fill="' + INK + '"/>';
  if (opt.big) g += num(String(Math.floor(sec)), cx, cy + r * .42, r * .34, INK);
  return g;
}

// ── a thought bubble with a number (her silent count) ──
function thought(x, y, r, inner, k, toX, toY) {
  if (k <= 0) return ""; var s = ease(k) * (k < .25 ? 1.08 : 1) * (1 + .035 * Math.sin(now() * 3.2)), g = '';
  var cl = [[0, -1], [.7, -.75], [1, 0], [.72, .72], [0, 1], [-.72, .72], [-1, 0], [-.7, -.75]], d = '';
  cl.forEach(function (p, i) { var q = cl[(i + 1) % cl.length]; if (!i) d += 'M' + f(p[0] * r) + ' ' + f(p[1] * r); d += ' Q' + f((p[0] + q[0]) * r * .75) + ' ' + f((p[1] + q[1]) * r * .75) + ' ' + f(q[0] * r) + ' ' + f(q[1] * r); });
  g += '<path d="' + d + ' Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4"/>' + inner;
  var bx = toX - x, by = toY - y; [.62, .78, .9].forEach(function (u, i) { g += '<circle cx="' + f(bx * u) + '" cy="' + f(by * u) + '" r="' + (10 - i * 3) + '" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>'; });
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}

// ── the infant's night as a hypnogram: cycles of ~50 min; active sleep (orange, light) and quiet sleep (blue, deep) ──
// k: 0..1 the line draws; hl: index of the cycle to bracket; stir: 0..1 the small stirs at each cycle's end
function hypnogram(x, y, w, h, k, o) {
  o = o || {}; var g = '', lv = { wake: y, act: y + h * .38, quiet: y + h * .92 };
  g += line([[x, y + h + 20], [x + w, y + h + 20]], INK, 2) + line([[x, y - 20], [x, y + h + 20]], INK, 2);
  [["صاحي", lv.wake, GREY], ["نوم نشط", lv.act, ORANGE], ["نوم هادي", lv.quiet, BLUE]].forEach(function (q) { g += txt(q[0], x - 12, q[1] + 7, 19, q[2], 800, "end") + '<path d="M' + x + ' ' + f(q[1]) + ' H' + (x + w) + '" stroke="' + q[2] + '" stroke-width="1" stroke-dasharray="4 6" opacity=".55"/>'; });
  // 3 cycles: each starts in active sleep, sinks to quiet, comes back up to active, then a stir at the border
  var cw = w / 3, segs = [];
  for (var c = 0; c < 3; c++) { var x0 = x + c * cw; segs.push([x0, lv.act, x0 + cw * .32, lv.act, "a"], [x0 + cw * .32, lv.quiet, x0 + cw * .78, lv.quiet, "q"], [x0 + cw * .78, lv.act, x0 + cw * .97, lv.act, "a"], [x0 + cw * .97, lv.wake + h * .1, x0 + cw, lv.wake + h * .1, "s"]); }
  var shown = k * segs.length;
  for (var i = 0; i < segs.length; i++) {
    var sgk = clamp(shown - i); if (sgk <= 0) break;
    var s = segs[i], col = s[4] === "a" ? ORANGE : s[4] === "q" ? BLUE : GREY, x2 = s[0] + (s[2] - s[0]) * sgk;
    g += '<path d="M' + f(s[0]) + ' ' + f(s[1]) + ' H' + f(x2) + '" stroke="' + col + '" stroke-width="7" stroke-linecap="round"/>';
    if (i + 1 < segs.length && sgk >= 1) g += '<path d="M' + f(s[2]) + ' ' + f(s[3]) + ' V' + f(segs[i + 1][1]) + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  if (k > 0 && k < 1) { var si = Math.min(segs.length - 1, Math.floor(shown)), sk = shown - si, sg = segs[si], ph2 = (now() * 1.5) % 1; g += '<circle cx="' + f(sg[0] + (sg[2] - sg[0]) * sk) + '" cy="' + f(sg[1]) + '" r="' + f(10 + 46 * ph2) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - ph2) + '"/>'; }
  for (var m = 0; m <= 3; m++) g += line([[x + m * cw, y + h + 14], [x + m * cw, y + h + 26]], INK, 2) + txt(m * 50 + "", x + m * cw, y + h + 54, 18, INK, 800);
  g += txt("دقيقة", x + w, y + h + 82, 16, GREY, 800, "end");
  if (o.stir) for (var c2 = 0; c2 < 2; c2++) { var sx = x + (c2 + 1) * cw - 4, sk = clamp(o.stir * 2 - c2); if (sk > 0) g += G('translate(' + f(sx) + ' ' + f(lv.wake - 6) + ') scale(' + f(ease(sk)) + ')', '<path d="M-36 -40 H36 Q44 -40 44 -32 V-8 Q44 0 36 0 H8 L0 10 L-8 0 H-36 Q-44 0 -44 -8 V-32 Q-44 -40 -36 -40 Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>' + txt("واا", 0, -12, 18, ORANGE, 800)); }
  if (o.bracket != null) { var bk = clamp(o.bracketK == null ? 1 : o.bracketK), bx0 = x + o.bracket * cw, bx1 = bx0 + cw * bk;
    if (bk > 0) g += '<path d="M' + f(bx0) + ' ' + f(y + h + 96) + ' V' + f(y + h + 106) + ' H' + f(bx1) + ' V' + f(y + h + 96) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>' + G('', txt("دورة ≈ 50 دقيقة", bx0 + cw / 2, y + h + 140, 22, ORANGE, 800), bk); }
  return g;
}

// ── a brain seen from the side (the baby's), lit up in active sleep: k 0..1 how busy ──
function brain(cx, cy, s, k) {
  var t = now(), g = '', R = 1;
  var out = [[-60, 10], [-64, -14], [-52, -38], [-28, -52], [0, -56], [28, -50], [52, -36], [64, -12], [60, 12], [44, 26], [20, 30], [-4, 34], [-30, 32], [-50, 24]].map(function (p) { return [cx + p[0] * s, cy + p[1] * s]; });
  g += shape(out, "#eab3ae", 2.4);
  g += shape([[cx + 18 * s, cy + 26 * s], [cx + 50 * s, cy + 22 * s], [cx + 58 * s, cy + 40 * s], [cx + 34 * s, cy + 50 * s], [cx + 14 * s, cy + 40 * s]], "#dc9b96", 2);   // cerebellum
  g += shape([[cx + 2 * s, cy + 32 * s], [cx + 14 * s, cy + 34 * s], [cx + 12 * s, cy + 70 * s], [cx + 4 * s, cy + 70 * s]], "#dc9b96", 2);                                    // stem
  var gy = [[[-46, -20], [-30, -30], [-14, -22], [0, -36], [16, -28]], [[-50, 2], [-30, -8], [-12, 4], [8, -10], [30, -4], [48, -16]], [[-36, 18], [-16, 12], [2, 22], [24, 12]], [[22, -42], [36, -26], [52, -22]]];
  gy.forEach(function (row) { g += line(row.map(function (p) { return [cx + p[0] * s, cy + p[1] * s]; }), "#b8716c", 2); });
  // the busy brain: sparks that flash in turn
  for (var i = 0; i < 7; i++) {
    var ph = (t * 1.6 + i * .37) % 1, px = cx + (-44 + (i * 29) % 88) * s, py = cy + (-36 + (i * 17) % 52) * s, a = k * Math.max(0, 1 - ph * 1.8);
    if (a > 0) g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f((4 + 10 * ph) * s) + '" fill="#f2c94c" opacity="' + f(a * .8) + '"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(3 * s) + '" fill="' + ORANGE + '" opacity="' + f(a) + '"/>';
  }
  return g;
}

// ── the parent's handheld monitor: screen with the baby from above, sound lights, held in her hand ──
// lv: 0..1 the sound level (lights); bo: options for the baby on screen
function monitor(cx, cy, s, lv, bo, o) {
  o = o || {}; var g = '', w = 170 * s, h = 270 * s, x = cx - w / 2, y = cy - h / 2, hc = wcol();
  if (o.hand !== false) {   // her hand behind the set: the palm cups the bottom, the sleeve comes in from below
    g += shape([[cx - w * .05, y + h + 120 * s], [cx + w * .2, y + h - 10 * s], [cx + w * .62, y + h + 10 * s], [cx + w * .5, y + h + 140 * s]], "#e9d6c3", 2.2);
    g += PERSON.hand([cx + w * .18, y + h + 26 * s], -Math.PI / 2 - .1, "flat", 1, 2.6 * s, hc, true);
  }
  g += rect(cx + w * .28, y - 70 * s, 14 * s, 80 * s, "#d8d4cc", 2, 7 * s);                                    // the antenna
  g += rect(x, y, w, h, "#f3f1ec", 2.6, 28 * s) + rect(x + 14 * s, y + 18 * s, w - 28 * s, h * .6, "#1f3340", 2, 14 * s);
  var sx = cx, sy = y + 18 * s + h * .3, clip = 'mc' + (++CN);
  g += '<clipPath id="' + clip + '"><rect x="' + f(x + 16 * s) + '" y="' + f(y + 20 * s) + '" width="' + f(w - 32 * s) + '" height="' + f(h * .6 - 4 * s) + '" rx="' + f(12 * s) + '"/></clipPath><g clip-path="url(#' + clip + ')">' +
       '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(52 * s) + '" ry="' + f(70 * s) + '" fill="' + SHEET + '" stroke="' + MESHD + '" stroke-width="3"/>' +
       PERSON.baby(Object.assign({ x: sx, y: sy + 16 * s, s: .5 * s, view: "top", t: now(), face: { eyes: 0 } }, bo || {})).svg + '</g>';
  g += '<circle cx="' + f(x + w - 30 * s) + '" cy="' + f(y + 32 * s) + '" r="' + f(4 * s) + '" fill="#7fd36a"/>';
  // sound-level lights: five, they light from the left with the level
  for (var i = 0; i < 5; i++) { var on = lv * 5 > i + .2; g += '<circle cx="' + f(cx - 44 * s + i * 22 * s) + '" cy="' + f(y + h * .75) + '" r="' + f(7 * s) + '" fill="' + (on ? (i < 3 ? "#7fd36a" : i < 4 ? "#f2c94c" : ORANGE) : "#d8d4cc") + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  g += rect(cx - 30 * s, y + h * .84, 60 * s, 20 * s, "#e3dfd6", 2, 10 * s);
  if (o.hand !== false) {   // the thumb over the front edge, and the fingertips curling round the right side
    g += shape([[x - 4 * s, y + h * .72], [x + 22 * s, y + h * .7], [x + 34 * s, y + h * .78], [x + 22 * s, y + h * .86], [x - 4 * s, y + h * .86]], hc.skin, 2.2) + '<ellipse cx="' + f(x + 24 * s) + '" cy="' + f(y + h * .78) + '" rx="' + f(6 * s) + '" ry="' + f(4.5 * s) + '" fill="' + hc.skinL + '" stroke="' + hc.skinD + '" stroke-width="1"/>';
    [0, 1, 2].forEach(function (i) { var fy = y + h * (.5 + i * .075); g += shape([[x + w - 2 * s, fy], [x + w + 14 * s, fy - 2 * s], [x + w + 16 * s, fy + 14 * s], [x + w - 2 * s, fy + 16 * s]], hc.skin, 2); });
  }
  return g;
}

// ── a sound trace over 30 s: bursts at times ts (s) with amplitudes as; p 0..1 how far it has played; col ──
function trace(x, y, w, ts, as, p, col, o) {
  o = o || {}; var g = '', px = x + w * p, t = now();
  g += line([[x, y], [x + w, y]], col, 1.4, ' opacity=".5"');
  ts.forEach(function (tt, i) {
    var bx = x + w * tt / 30; if (bx > px) return;
    var a = as[i], n = 5 + Math.round(a * 4);
    for (var j = 0; j < n; j++) { var hh = a * 46 * (0.35 + 0.65 * Math.abs(Math.sin(j * 1.9 + i))) * (1 - Math.abs(j - n / 2) / (n * .75)); g += '<path d="M' + f(bx + j * 3.4) + ' ' + f(y - hh) + ' V' + f(y + hh) + '" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/>'; }
  });
  g += '<path d="M' + f(px) + ' ' + (y - 58) + ' V' + (y + 58) + '" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="' + f(px) + '" cy="' + y + '" r="5" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>';
  var ph = (t * 1.3) % 1; if (p > 0 && p < 1) g += '<circle cx="' + f(px) + '" cy="' + y + '" r="' + f(10 + 50 * ph) + '" fill="none" stroke="' + col + '" stroke-width="3" opacity="' + f(1 - ph) + '"/>';
  return g;
}
var ASLEEP = { ts: [.5, 3.5, 9.5, 20.5], as: [1, .7, .45, .22] }, AWAKE = { ts: [.5, 6, 10.5, 14, 17, 19.5, 21.8, 23.8, 25.6, 27.2, 28.6], as: [.35, .38, .45, .5, .58, .64, .72, .8, .88, .95, 1] };
function timeAxis(x, y, w, k) {
  var g = line([[x, y], [x + w * k, y]], INK, 2);
  for (var s = 0; s <= 30; s += 5) if (s / 30 <= k + .001) g += line([[x + w * s / 30, y - 6], [x + w * s / 30, y + 6]], INK, 2) + txt(String(s), x + w * s / 30, y + 30, 18, s === 30 ? ORANGE : INK, 800);
  return g;
}

// ── a small car in side view; the speed lines behind it shrink as it slows ──
function car(x, y, s, col, sp) {
  var g = '', c = col || ORANGE;
  for (var i = 0; i < 3; i++) g += line([[x - 70 * s - i * 6 * s, y - 30 * s + i * 14 * s], [x - 70 * s - (28 + 30 * sp) * s - i * 6 * s, y - 30 * s + i * 14 * s]], GREY, 3 * s);
  g += shape([[x - 62 * s, y - 14 * s], [x - 60 * s, y - 34 * s], [x - 30 * s, y - 38 * s], [x - 14 * s, y - 60 * s], [x + 28 * s, y - 60 * s], [x + 48 * s, y - 38 * s], [x + 64 * s, y - 34 * s], [x + 66 * s, y - 14 * s]], c, 2.4);
  g += poly([[x - 8 * s, y - 54 * s], [x + 8 * s, y - 54 * s], [x + 8 * s, y - 38 * s], [x - 22 * s, y - 38 * s]], "#cfe0ea", 2) + poly([[x + 14 * s, y - 54 * s], [x + 26 * s, y - 54 * s], [x + 40 * s, y - 38 * s], [x + 14 * s, y - 38 * s]], "#cfe0ea", 2);
  [-36, 38].forEach(function (wx) { g += '<circle cx="' + f(x + wx * s) + '" cy="' + f(y - 12 * s) + '" r="' + f(14 * s) + '" fill="#3a3632" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x + wx * s) + '" cy="' + f(y - 12 * s) + '" r="' + f(5 * s) + '" fill="#c9c3b4"/>'; });
  return g;
}
// the slowing car: ghost positions closer and closer, then it stops at a line
function slowingCar(x, y, w, k) {
  var g = line([[x - 40, y + 2], [x + w + 40, y + 2]], INK, 2.4), xs = [0, .34, .58, .76, .88, .95, 1], n = Math.max(1, Math.round(k * (xs.length - 1)) + 1);
  for (var i = 0; i < n - 1; i++) g += G('', car(x + w * .78 * xs[i] + 40, y, .8, "#d9b8a6", 0), .3);
  for (var d = 0; d < 7; d++) g += '<path d="M' + f(x - 40 + d * 110) + ' ' + f(y + 26) + ' h50" stroke="' + GREY + '" stroke-width="3"/>';
  g += car(x + w * .78 * xs[n - 1] + 40, y, .8, ORANGE, 1 - xs[n - 1]) + (k >= 1 ? '<path d="M' + f(x + w * .78 + 104) + ' ' + f(y - 70) + ' V' + f(y + 4) + '" stroke="' + INK + '" stroke-width="4"/>' + rect(x + w * .78 + 92, y - 96, 26, 26, "#d6453a", 2, 13) : "");
  return g;
}

// ── a doorway with the hall light falling in (the myth: going in is what wakes him) ──
function doorway(x, y, k) {
  var g = rect(x - 12, y - 12, 184, 452, WOODD, 2.4) + rect(x, y, 160, 440, "#f7e7b4", 2);
  g += '<path d="M' + x + ' ' + (y + 440) + ' L' + (x + 160) + ' ' + (y + 440) + ' L' + (x + 160 - 420 * k) + ' ' + (y + 560) + ' L' + (x - 300 * k) + ' ' + (y + 560) + ' Z" fill="#f7e7b4" opacity="' + f(.55 * k) + '"/>';
  g += poly([[x + 160, y], [x + 160 + 70 * k, y + 20], [x + 160 + 70 * k, y + 430], [x + 160, y + 440]], WOOD, 2.2);
  return g;
}
// ── a fever thermometer ──
function thermometer(cx, cy, s, k) {
  var g = rect(cx - 12 * s, cy - 110 * s, 24 * s, 170 * s, CREAM, 2.4, 12 * s) + '<circle cx="' + cx + '" cy="' + f(cy + 72 * s) + '" r="' + f(22 * s) + '" fill="#d6453a" stroke="' + INK + '" stroke-width="2.4"/>';
  g += rect(cx - 5 * s, cy + 56 * s - 150 * s * k, 10 * s, 150 * s * k + 6 * s, "#d6453a", 0, 5 * s);
  for (var i = 0; i < 7; i++) g += line([[cx + 12 * s, cy - 90 * s + i * 22 * s], [cx + (i % 2 ? 20 : 26) * s, cy - 90 * s + i * 22 * s]], INK, 1.6);
  g += txt("38°", cx + 52 * s, cy - 54 * s, 22 * s, "#d6453a", 800);
  return g;
}
// ── a pie of one night's sleep: frac of it in active sleep (orange); a head on top ──
function pie(cx, cy, r, frac, k, col) {
  var a = 2 * Math.PI * frac * ease(k), g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (col || "#c8d6de") + '" stroke="' + INK + '" stroke-width="2.4"/>';
  if (a > .01) g += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(cx + Math.sin(a) * r) + ' ' + f(cy - Math.cos(a) * r) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  return g;
}
// ── an ear with sound arcs, for «اسمعي» ──
function ear(cx, cy, s, k) {
  var g = shape([[cx + 10 * s, cy - 60 * s], [cx + 40 * s, cy - 48 * s], [cx + 46 * s, cy - 10 * s], [cx + 30 * s, cy + 24 * s], [cx + 22 * s, cy + 52 * s], [cx, cy + 64 * s], [cx - 18 * s, cy + 50 * s], [cx - 10 * s, cy + 30 * s], [cx - 22 * s, cy + 6 * s], [cx - 26 * s, cy - 30 * s], [cx - 12 * s, cy - 56 * s]], "#e0a98a", 2.4);
  g += line([[cx - 8 * s, cy - 34 * s], [cx + 16 * s, cy - 40 * s], [cx + 26 * s, cy - 14 * s], [cx + 10 * s, cy + 6 * s], [cx + 2 * s, cy + 22 * s]], "#c07f62", 3 * s);
  for (var i = 0; i < 3; i++) { var kk = clamp(k * 3 - i) * (.55 + .45 * Math.sin(now() * 4 - i * 1.3)); if (kk > 0) g += G('', '<path d="M' + f(cx - 50 * s - i * 22 * s) + ' ' + f(cy - 30 * s - i * 12 * s) + ' Q' + f(cx - 70 * s - i * 26 * s) + ' ' + f(cy) + ' ' + f(cx - 50 * s - i * 22 * s) + ' ' + f(cy + 30 * s + i * 12 * s) + '" stroke="' + BLUE + '" stroke-width="' + f(4 * s) + '" fill="none" stroke-linecap="round"/>', kk); }
  return g;
}
// ── a sleeping grown-up's head on a pillow, talking in his sleep (the analogy) ──
function sleepTalker(cx, cy, s) {
  var t = now(), g = shape([[cx - 70 * s, cy + 10 * s], [cx - 60 * s, cy - 24 * s], [cx + 60 * s, cy - 24 * s], [cx + 70 * s, cy + 10 * s], [cx + 60 * s, cy + 34 * s], [cx - 60 * s, cy + 34 * s]], CREAM, 2);
  g += PERSON.head([cx - 6 * s, cy - 4 * s], 1.3 * s, -64, { face: { eyes: 0, mouth: Math.sin(t * 5) > 0 ? "open" : "neutral" } }, PERSON.colors);
  var bx = cx + 10 * s, by = cy - 96 * s, bw = 104 * s, bh = 46 * s;
  g += '<path d="M' + f(bx) + ' ' + f(by) + ' h' + f(bw) + ' q' + f(10 * s) + ' 0 ' + f(10 * s) + ' ' + f(10 * s) + ' v' + f(bh - 20 * s) + ' q0 ' + f(10 * s) + ' ' + f(-10 * s) + ' ' + f(10 * s) + ' h' + f(-bw + 40 * s) + ' l' + f(-24 * s) + ' ' + f(22 * s) + ' l' + f(4 * s) + ' ' + f(-22 * s) + ' h' + f(-20 * s) + ' q' + f(-10 * s) + ' 0 ' + f(-10 * s) + ' ' + f(-10 * s) + ' v' + f(-bh + 20 * s) + ' q0 ' + f(-10 * s) + ' ' + f(10 * s) + ' ' + f(-10 * s) + ' z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += txt(Math.sin(t * 3) > 0 ? "بلا بلا…" : "مممم…", bx + bw / 2, by + bh * .66, 15 * s, INK, 800);
  for (var zi = 0; zi < 3; zi++) { var zp = (t * .5 + zi / 3) % 1; g += G('', txt("z", cx - 64 * s - zp * 30 * s, cy - 40 * s - zp * 60 * s, (12 + zp * 10) * s, BLUE, 800), 1 - zp); }
  return g;
}
return { bedroom: bedroom, momInBed: momInBed, bassinet: bassinet, window_: window_, clock: clock, stopwatch: stopwatch, thought: thought, hypnogram: hypnogram,
  brain: brain, monitor: monitor, trace: trace, timeAxis: timeAxis, ASLEEP: ASLEEP, AWAKE: AWAKE, car: car, slowingCar: slowingCar, doorway: doorway,
  thermometer: thermometer, pie: pie, ear: ear, sleepTalker: sleepTalker, line: line, shape: shape, rect: rect, txt: txt, num: num, G: G,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, CREAM: CREAM, NIGHT: NIGHT, GREY: GREY, BLANKET: BLANKET }, WOMAN: WOMAN, wcol: wcol };
})();
