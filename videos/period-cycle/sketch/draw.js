/* «الدورة الشهرية» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Real anatomy after the textbook front (coronal) view of the uterus, tubes and ovaries and the ovary cut showing the
   follicles, the dominant follicle, ovulation and the corpus luteum (refs/SOURCES.md). Drawn the way «طب إزاي؟» draws organs
   (v17, v04): flat salmon fills, ink outline, light hatching, red for blood, olive for the named part. Panel units: 640 × 786. */
var MC = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", CREAM = "#fbf8f1";
var MYO = "#e4a593", MYOD = "#c98572", ENDO = "#b8463a", ENDOL = "#d46a5c", LUMEN = "#f3d9cf", TUBE = "#e9b4a2", OVA = "#efc4b4", OVAD = "#d9a08c",
    ANTRUM = "#f6ebcf", EGG = "#f6dccb", CL = "#e2b84a", CLD = "#b98f2a", ALB = "#ece5d0", BLOOD = "#a83a30";
var PH = ["#b8463a", OLIVE, ORANGE, BLUE];               // the four phases: period · follicles · ovulation · the gland
var PHD = [5, 9, 1, 13];                                  // days in a textbook 28-day cycle (for the strip)
function f(n) { return (+n).toFixed(1); }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function sm(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } d += " L" + f(pts[pts.length - 1][0]) + " " + f(pts[pts.length - 1][1]); return d + (close ? " Z" : ""); }
function shape(pts, fill, sw, ex) { return '<path d="' + sm(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + sm(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function txt(s, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + col + '">' + s + '</text>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + Math.max(0, op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function mirror(p, sx) { return p.map(function (q) { return [q[0] * sx, q[1]]; }); }
function tr(p, cx, cy, s) { return p.map(function (q) { return [cx + q[0] * s, cy + q[1] * s]; }); }

// ── an egg (oocyte): the clear shell (zona), the cell, its nucleus, a crown of small cells round it ──
function egg(x, y, r, o) {
  o = o || {}; var s = "", t = now();
  if (o.crown !== false) for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2 + .02 * Math.sin(t * 1.3 + i); s += circ(x + Math.cos(a) * r * 1.32, y + Math.sin(a) * r * 1.32, r * .2, "#f1cdb9", 1.2); }
  s += circ(x, y, r * 1.12, CREAM, 1.6) + circ(x, y, r * .9, EGG, 1.6) + circ(x + r * .2, y - r * .15, r * .28, "#e6b49c", 1.2);
  return s;
}
// ── a sperm: oval head, a short neck, a wavy tail that beats ──
function sperm(x, y, s, ang, t) {
  var pts = []; for (var i = 0; i <= 12; i++) { var u = i / 12; pts.push([-10 - u * 46, Math.sin(t * 12 - u * 7) * 5 * u]); }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')', line(pts, INK, 2) + '<ellipse cx="0" cy="0" rx="10" ry="6.5" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="1.8"/>');
}

// ── the uterus, tubes and ovaries, front view, centred on the uterine cavity (cx, cy), scale s ──
// o.lin 0..1 lining thickness · o.shed 0..1 the lining comes away and flows down the cervix · o.blue 0..1 progesterone tint
// o.dots: {k, col, from: "R"|"L"} hormone dots running from an ovary to the lining · o.egg: 0..1 along the right tube (0 at the ovary)
// o.rov: right ovary follicles {dom 0..1, burst, cl 0..1} · o.hl: "ovary" | "uterus" | "tube" (that part olive-outlined)
function uterus(cx, cy, s, o) {
  o = o || {}; var g = "", t = now(), lin = o.lin == null ? .5 : o.lin, shed = o.shed || 0;
  var body = [[-4, -118], [60, -116], [104, -96], [118, -60], [110, -6], [86, 52], [56, 96], [40, 120], [38, 170], [44, 200], [-44, 200], [-38, 170], [-40, 120], [-56, 96], [-86, 52], [-110, -6], [-118, -60], [-104, -96], [-60, -116]];
  // tubes (behind the body): cornu → arch up and out → down to the fringed end over the ovary
  [1, -1].forEach(function (sx) {
    var tb = mirror([[96, -82], [140, -104], [190, -116], [236, -100], [262, -66], [268, -26]], sx);
    g += line(tr(tb, cx, cy, s), INK, 22 * s) + line(tr(tb, cx, cy, s), TUBE, 17 * s) + line(tr(mirror([[100, -84], [150, -104], [200, -112]], sx), cx, cy, s), "#d99a87", 2 * s);
    for (var k = 0; k < 6; k++) { var a = (-.5 + k / 5) * 1.3, bx = 268 + Math.sin(a) * 14, by = -26; var fp = mirror([[bx, by], [bx + Math.sin(a) * 18, by + 14 + Math.cos(a) * 8 + 2 * Math.sin(t * 1.4 + k)]], sx);
      g += line(tr(fp, cx, cy, s), INK, 9 * s) + line(tr(fp, cx, cy, s), TUBE, 5.5 * s); }
    // the ovarian ligament and the ovary
    g += line(tr(mirror([[104, -36], [150, -4], [172, 6]], sx), cx, cy, s), INK, 7 * s) + line(tr(mirror([[104, -36], [150, -4], [172, 6]], sx), cx, cy, s), MYOD, 4 * s);
    var ox = cx + sx * 214 * s, oy = cy + 18 * s, hlO = o.hl === "ovary";
    g += '<ellipse cx="' + f(ox) + '" cy="' + f(oy) + '" rx="' + f(50 * s) + '" ry="' + f(30 * s) + '" transform="rotate(' + f(sx * 14) + ' ' + f(ox) + ' ' + f(oy) + ')" fill="' + OVA + '" stroke="' + (hlO ? OLIVE : INK) + '" stroke-width="' + f((hlO ? 3.4 : 2) * s) + '"/>';
    var rv = sx > 0 ? (o.rov || {}) : {}, n = 7;
    for (var j = 0; j < n; j++) { var fx = ox + (rnd(j + (sx > 0 ? 3 : 40)) - .5) * 64 * s, fy = oy + (rnd(j + 17 + (sx > 0 ? 0 : 9)) - .5) * 30 * s; g += circ(fx, fy, (4 + 3 * rnd(j + 5)) * s, ANTRUM, 1.1 * s); }
    if (sx > 0 && rv.dom) { var dr = (6 + 14 * rv.dom) * s; g += rv.burst ? '' : circ(ox - 8 * s, oy - 10 * s, dr, ANTRUM, 1.6 * s) + circ(ox - 8 * s + dr * .45, oy - 10 * s, dr * .3, EGG, 1 * s); }
    if (sx > 0 && rv.cl) g += circ(ox - 8 * s, oy - 10 * s, 12 * s * rv.cl + 3 * s, rv.dead ? ALB : CL, 1.6 * s);
  });
  // the egg in the right tube
  if (o.egg != null) { var tb = [[268, -30], [262, -66], [236, -100], [190, -116], [140, -104], [96, -82]], q = o.egg * (tb.length - 1), i0 = Math.min(tb.length - 2, Math.floor(q)), fr = q - i0;
    var ex = cx + (tb[i0][0] + (tb[i0 + 1][0] - tb[i0][0]) * fr) * s, ey = cy + (tb[i0][1] + (tb[i0 + 1][1] - tb[i0][1]) * fr) * s; g += egg(ex, ey, 7 * s, { crown: false }); }
  // the body (myometrium) with hatching on the right flank, the cervix and the top of the vagina
  var hlU = o.hl === "uterus";
  g += shape(tr(body, cx, cy, s), MYO, (hlU ? 3.6 : 2.4) * s, hlU ? ' style="stroke:' + OLIVE + '"' : "");
  g += '<path d="' + sm(tr([[70, -100], [104, -70], [104, -10], [80, 40]], cx, cy, s)) + '" stroke="' + MYOD + '" stroke-width="' + f(10 * s) + '" fill="none" opacity=".45" stroke-linecap="round"/>';
  g += line(tr([[-38, 150], [38, 150]], cx, cy, s), MYOD, 2 * s) + line(tr([[-44, 200], [-52, 260]], cx, cy, s), INK, 2.4 * s) + line(tr([[44, 200], [52, 260]], cx, cy, s), INK, 2.4 * s);
  // the cavity: the lining (endometrium) as a red band whose thickness is o.lin, the space inside it
  var cav = [[-74, -78], [0, -86], [74, -78], [40, 20], [10, 92], [0, 104], [-10, 92], [-40, 20]];
  var k = (.55 - .42 * lin) * (1 + .06 * Math.sin(t * 2.2)), inner = cav.map(function (p) { return [p[0] * k, -40 + (p[1] + 40) * (k * .9 + .1)]; });
  g += shape(tr(cav, cx, cy, s), ENDO, 1.8 * s) + line(tr(cav.slice(0, 3), cx, cy, s), ENDOL, 3 * s, ' opacity=".6"');
  for (var v = 0; v < 9; v++) { var vx = (rnd(v + 60) - .5) * 100 * (1 - Math.abs(v - 4) / 6), vy = -70 + rnd(v + 70) * 70; g += line(tr([[vx, vy], [vx + 6, vy + 10], [vx, vy + 20]], cx, cy, s), "#8f2f27", 1.4 * s, ' opacity=".55"'); }
  if (o.blue) g += '<path d="' + sm(tr(cav, cx, cy, s), true) + '" fill="' + BLUE + '" opacity="' + f(.28 * o.blue * (.8 + .2 * Math.sin(t * 2.4))) + '"/>';
  g += shape(tr(inner, cx, cy, s), LUMEN, 1.4 * s);
  g += line(tr([[0, 104], [0, 196]], cx, cy, s), INK, 5 * s) + line(tr([[0, 104], [0, 196]], cx, cy, s), LUMEN, 2.6 * s);
  // shedding: pieces of lining and blood drops run down the canal and out, all the time while shed > 0
  if (shed > 0) for (var d = 0; d < 9; d++) { var u = (t * .55 + d / 9) % 1, yy = 40 + u * 220, xx = (rnd(d + 90) - .5) * (u < .3 ? 60 : 10);
    g += G("", '<path d="M' + f(cx + xx * s) + ' ' + f(cy + (yy - 7) * s) + ' q' + f(5 * s) + ' ' + f(8 * s) + ' 0 ' + f(13 * s) + ' q' + f(-5 * s) + ' ' + f(-5 * s) + ' 0 ' + f(-13 * s) + '" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="' + f(1 * s) + '"/>', shed * Math.min(1, (1 - u) * 4)); }
  // hormone dots running from an ovary to the lining
  if (o.dots && o.dots.k > 0) { var sx2 = o.dots.from === "L" ? -1 : 1; for (var h = 0; h < 10; h++) { var w = (t * .45 + h / 10) % 1, px = sx2 * (214 - 170 * w), py = 18 - 40 * Math.sin(w * Math.PI) - 10 * w;
    g += circ(cx + px * s, cy + py * s, 4.5 * s, o.dots.col || ORANGE, 1 * s, ' opacity="' + f(o.dots.k * Math.min(1, w * 5, (1 - w) * 5)) + '"'); } }
  return g;
}

// ── the ovary cut open, close up: small follicles, the one that wins, ovulation, the yellow gland ──
// o.grow 0..1 all the small sacs swell · o.win 0..1 one grows, the rest shrink · o.burst 0..1 it breaks, the egg goes out
// o.cl 0..1 the empty sac folds into the yellow gland · o.dead 0..1 the gland shrinks to a pale scar · o.dots: hormone dots
function ovary(cx, cy, o) {
  o = o || {}; var g = "", t = now(), grow = o.grow || 0, win = o.win || 0, burst = o.burst || 0, clk = o.cl || 0, dead = o.dead || 0;
  var out = []; for (var i = 0; i < 40; i++) { var a = i / 40 * Math.PI * 2, r = 1 + .05 * Math.sin(a * 3 + 1) + .03 * Math.sin(a * 7); out.push([cx + Math.cos(a) * 250 * r, cy + Math.sin(a) * 175 * r]); }
  g += shape(out, OVA, 3);
  // cortex texture: little stroma flecks
  for (var j = 0; j < 70; j++) { var a2 = rnd(j) * Math.PI * 2, rr = Math.sqrt(rnd(j + 200)) * .9; g += '<path d="M' + f(cx + Math.cos(a2) * 240 * rr) + ' ' + f(cy + Math.sin(a2) * 165 * rr) + ' l6 2" stroke="' + OVAD + '" stroke-width="1.6" stroke-linecap="round"/>'; }
  // the hilum: vessels coming in from the bottom left
  g += line([[cx - 180, cy + 190], [cx - 120, cy + 110], [cx - 60, cy + 60]], BLOOD, 5) + line([[cx - 160, cy + 196], [cx - 96, cy + 120], [cx - 30, cy + 90]], BLUE, 5);
  // small follicles round the edge, each with its egg
  var SF = [[-170, -40], [-120, -110], [-40, -130], [140, -110], [190, 20], [120, 110], [20, 128], [-100, 80], [-190, 50], [60, -60], [-60, 10]];
  SF.forEach(function (p, i) {
    var r0 = 10 + 5 * rnd(i + 9), r = r0 * (1 + 1.1 * grow) * (1 - .55 * win) * (1 + .08 * Math.sin(t * 2.2 + i));
    g += G("", circ(cx + p[0], cy + p[1], r, ANTRUM, 1.5) + circ(cx + p[0] + r * .4, cy + p[1] - r * .1, Math.max(2.5, r * .3), EGG, 1), 1 - .5 * win);
  });
  // the winner, at the upper right, bulging the surface
  var W = [cx + 90, cy - 30], R = (18 + 24 * grow + 70 * win) * (1 + .04 * Math.sin(t * 2.4));
  if (clk <= 0) {
    if (burst < 1) {
      g += circ(W[0], W[1], R + 6, "#e8b39f", 2) + circ(W[0], W[1], R, ANTRUM, 2);
      var ek = burst; var ex = W[0] + R * .45 + ek * 80, ey = W[1] - R * .25 - ek * 90;
      if (burst > 0) { g += '<path d="M' + f(W[0] + R * .55) + ' ' + f(W[1] - R * .8) + ' l18 -10 l4 16 l16 -8" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
        for (var q = 0; q < 10; q++) { var aa = -1 + q * .12, dd = 40 + burst * 120 * (.6 + rnd(q) * .6); g += circ(W[0] + R * .6 + Math.cos(aa) * dd, W[1] - R * .6 + Math.sin(aa) * dd * .9, 4 + rnd(q + 3) * 3, ANTRUM, 1, ' opacity="' + f(1 - burst * .7) + '"'); } }
      g += egg(ex, ey, 16 + 6 * win);
    } else g += egg(W[0] + R * .45 + 80, W[1] - R * .25 - 90, 22);
  }
  if (burst >= 1 || clk > 0) {
    // the empty sac folds into the corpus luteum: a yellow body with a wavy, folded wall; then shrinks to a pale scar
    var rr2 = R * (.9 - .25 * clk) * (1 - .55 * dead), pts = []; for (var m = 0; m < 30; m++) { var am = m / 30 * Math.PI * 2, rw = rr2 * (1 + .09 * Math.sin(am * 9) * clk); pts.push([W[0] + Math.cos(am) * rw, W[1] + Math.sin(am) * rw]); }
    var col = dead ? mixC(CL, ALB, dead) : mixC(ANTRUM, CL, clk);
    g += shape(pts, col, 2.4);
    for (var z = 0; z < 7; z++) { var az = z / 7 * Math.PI * 2; g += line([[W[0] + Math.cos(az) * rr2 * .3, W[1] + Math.sin(az) * rr2 * .3], [W[0] + Math.cos(az + .25) * rr2 * .75, W[1] + Math.sin(az + .25) * rr2 * .75]], dead ? "#c9bfa3" : CLD, 2, ' opacity="' + f(clk) + '"'); }
  }
  if (o.dots && o.dots.k > 0) for (var h = 0; h < 12; h++) { var w = (t * .4 + h / 12) % 1, a3 = h * 2.4; g += circ(W[0] + Math.cos(a3) * (R + 10 + w * 150), W[1] + Math.sin(a3) * (R + 10 + w * 110), 5, o.dots.col || ORANGE, 1, ' opacity="' + f(o.dots.k * (1 - w)) + '"'); }
  return g;
}
function mixC(a, b, k) { var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); return "#" + pa.map(function (v, i) { return ("0" + Math.round(v + (pb[i] - v) * cl(k)).toString(16)).slice(-2); }).join(""); }

// ── the brain cut in a circle: the brain from the side, the pituitary under it (it sends the message) ──
function brain(cx, cy, r, glow) {
  var t = now(), s = r / 100, g = "";
  var out = [[-80, 10], [-86, -30], [-60, -66], [-14, -80], [36, -74], [74, -46], [86, -6], [70, 26], [40, 34], [10, 30], [-20, 40], [-56, 36]];
  g += shape(tr(out, cx, cy, s), "#e6b8a6", 2.4 * s);
  var gy = [[[-60, -40], [-40, -54], [-20, -40], [0, -60]], [[10, -50], [30, -36], [50, -50], [66, -30]], [[-70, 0], [-50, -14], [-30, 0], [-10, -16], [10, 0]], [[20, -10], [40, 4], [62, -8]], [[-50, 24], [-30, 14], [-10, 24]]];
  gy.forEach(function (p) { g += line(tr(p, cx, cy, s), "#b98472", 2.2 * s); });
  g += shape(tr([[30, 34], [62, 30], [76, 50], [56, 66], [28, 58]], cx, cy, s), "#d9a593", 2 * s);     // cerebellum
  g += shape(tr([[4, 34], [22, 36], [24, 96], [8, 98]], cx, cy, s), "#e2b09e", 2 * s);                  // brainstem
  g += line(tr([[-14, 38], [-16, 52]], cx, cy, s), INK, 3 * s);
  g += circ(cx - 16 * s, cy + 58 * s, 8 * s * (1 + .12 * glow * Math.sin(t * 6)), glow ? ORANGE : "#e2b09e", 1.8 * s);   // the pituitary
  return g;
}

// ── the 28-day strip: one cell per day, coloured by phase. o.k reveal, o.on phase lit (others dim), o.st stretch of phase 2 (extra days),
//    o.day marker, o.lock phase 4 bracketed ──
function strip(x, y, w, h, o) {
  o = o || {}; var g = "", n = 28 + Math.round(o.st || 0), cw = w / n, d = 0, k = o.k == null ? 1 : o.k;
  var lens = PHD.slice(); lens[1] += Math.round(o.st || 0);
  for (var p = 0; p < 4; p++) for (var j = 0; j < lens[p]; j++, d++) {
    if (d / n > k) break;
    var lit = o.on == null || o.on === p || (o.on === -1);
    g += '<rect x="' + f(x + d * cw + 1) + '" y="' + f(y) + '" width="' + f(cw - 2) + '" height="' + f(h) + '" rx="2" fill="' + PH[p] + '" opacity="' + (lit ? (o.on == null || o.on === -1 ? 1 : .78 + .22 * Math.sin(now() * 3.2 - d * .35)) : .25) + '" stroke="' + INK + '" stroke-width="1"/>';
  }
  return g;
}
function phaseX(x, w, n, p, st) { var lens = PHD.slice(); lens[1] += Math.round(st || 0); var a = 0; for (var i = 0; i < p; i++) a += lens[i]; return [x + a * w / n, x + (a + lens[p]) * w / n]; }

// ── the hormone graph over 28 days: estrogen (orange), the LH surge (olive), progesterone (blue). o.e/o.lh/o.p 0..1 drawn in ──
function graph(x, y, w, h, o) {
  o = o || {}; var g = "", day = function (d) { return x + (d - 1) / 27 * w; };
  g += line([[x, y + h], [x + w + 10, y + h]], INK, 2.4) + line([[x, y + h], [x, y - 10]], INK, 2.4);
  for (var d = 1; d <= 28; d += 3) g += line([[day(d), y + h], [day(d), y + h + 7]], INK, 1.6) + txt(String(d), day(d), y + h + 28, 15, INK, 700);
  function curve(fn, col, k, wd) { if (k <= 0) return ""; var pts = [], n = Math.max(2, Math.round(80 * k)); for (var i = 0; i <= n; i++) { var dd = 1 + 27 * (i / 80); pts.push([day(dd), y + h - fn(dd) * h]); } return line(pts, col, wd || 4.5); }
  var E = function (d) { return .12 + .78 * Math.exp(-Math.pow((d - 13) / 3.2, 2)) + .3 * Math.exp(-Math.pow((d - 21) / 3.5, 2)); };
  var LH = function (d) { return .08 + .9 * Math.exp(-Math.pow((d - 14) / .8, 2)); };
  var Pg = function (d) { return .05 + .7 * Math.exp(-Math.pow((d - 21) / 3.6, 2)); };
  g += curve(E, ORANGE, o.e || 0) + curve(LH, OLIVE, o.lh || 0, 4) + curve(Pg, BLUE, o.p || 0);
  return g;
}

// ── a phone showing a profile page with a link in the bio; o.press 0..1 the link pressed (ripple, highlight) ──
function phone(x, y, s, o) {
  o = o || {}; var g = "", pr = o.press || 0, w = 200, h = 400;
  g += '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" rx="30" fill="#2b2a2e" stroke="' + INK + '" stroke-width="3"/>';
  g += '<rect x="' + f(-w / 2 + 10) + '" y="' + f(-h / 2 + 12) + '" width="' + (w - 20) + '" height="' + (h - 24) + '" rx="22" fill="' + CREAM + '"/>';
  g += '<rect x="-24" y="' + f(-h / 2 + 18) + '" width="48" height="10" rx="5" fill="#2b2a2e"/>';
  g += circ(0, -112, 34, PAPER, 2.4) + '<svg x="-26" y="-138" width="52" height="52" viewBox="0 0 200 200"><use href="#mark"/></svg>';
  g += txt("إيه الحكاية؟", 0, -54, 19, INK, 800) + txt("علوم بالمصري", 0, -32, 12, "#7d7466", 700);
  g += txt("فيديوهات بتشرح الحاجات", 0, 0, 12, INK, 700) + txt("اللي حوالينا في دقيقة", 0, 16, 12, INK, 700);
  g += '<rect x="-80" y="30" width="160" height="7" rx="3.5" fill="#d8cfbd"/><rect x="-62" y="44" width="124" height="7" rx="3.5" fill="#d8cfbd"/>';
  // the link row
  g += '<rect x="-84" y="62" width="168" height="34" rx="9" fill="' + mixC(CREAM, "#d9e5ee", pr) + '" stroke="' + BLUE + '" stroke-width="' + f(1.5 + 1.5 * pr) + '"/>';
  g += txt("🔗 اللينك هنا", 0, 85, 15, BLUE, 800);
  g += '<rect x="-80" y="112" width="160" height="34" rx="9" fill="' + ORANGE + '"/>' + txt("متابعة", 0, 135, 15, CREAM, 800);
  for (var i = 0; i < 3; i++) g += '<rect x="' + f(-84 + i * 57) + '" y="156" width="54" height="22" rx="3" fill="#e3d9c4"/>';
  if (o.ripple > 0) g += '<circle cx="' + f(o.rx || 10) + '" cy="79" r="' + f(8 + 50 * o.ripple) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" opacity="' + f(1 - o.ripple) + '"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}
// ── a hand coming in from the bottom right with its sleeve, the index finger pointing to (tx, ty) ──
function tapHand(tx, ty, s, press) {
  // the fingertip of PERSON.hand "point" sits about 41 units from the wrist along the hand's axis
  var ang = -2.3, len = 41 * s, wx = tx - Math.cos(ang) * len + 6.2 * s, wy = ty - Math.sin(ang) * len - 6.2 * s + press * 3 * s, g = "";
  var bx = wx - Math.cos(ang) * 260 * s, by = wy - Math.sin(ang) * 260 * s;   // the forearm runs back down-right off the frame
  var nx = -Math.sin(ang), ny = Math.cos(ang), fw = 15 * s, sw2 = 22 * s;
  g += '<path d="M' + f(wx + nx * fw) + ' ' + f(wy + ny * fw) + ' L' + f(bx + nx * fw * 1.3) + ' ' + f(by + ny * fw * 1.3) + ' L' + f(bx - nx * fw * 1.3) + ' ' + f(by - ny * fw * 1.3) + ' L' + f(wx - nx * fw) + ' ' + f(wy - ny * fw) + ' Z" fill="' + PERSON.colors.skin + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linejoin="round"/>';
  var cx2 = wx - Math.cos(ang) * 90 * s, cy2 = wy - Math.sin(ang) * 90 * s;     // the sleeve starts a little up the forearm
  g += '<path d="M' + f(cx2 + nx * sw2) + ' ' + f(cy2 + ny * sw2) + ' L' + f(bx + nx * sw2 * 1.4) + ' ' + f(by + ny * sw2 * 1.4) + ' L' + f(bx - nx * sw2 * 1.4) + ' ' + f(by - ny * sw2 * 1.4) + ' L' + f(cx2 - nx * sw2) + ' ' + f(cy2 - ny * sw2) + ' Z" fill="#d79b8e" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linejoin="round"/>';
  g += '<path d="M' + f(cx2 + nx * sw2) + ' ' + f(cy2 + ny * sw2) + ' L' + f(cx2 - nx * sw2) + ' ' + f(cy2 - ny * sw2) + '" stroke="#b57a6e" stroke-width="' + f(6 * s) + '"/>';
  g += PERSON.hand([wx, wy], ang, "point", 1, s, PERSON.colors);
  return g;
}

// ── small objects: a calendar page, a bed being made, a thermometer, a pregnancy test, a suitcase, a moon ──
function calendar(x, y, w, o) {
  o = o || {}; var g = "", cw = w / 7, h = cw * 5 + 46;
  g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="8" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="40" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += line([[x + 40, y - 10], [x + 40, y + 10]], INK, 5) + line([[x + w - 40, y - 10], [x + w - 40, y + 10]], INK, 5);
  for (var d = 0; d < 35; d++) { var cx = x + (d % 7 + .5) * cw, cy = y + 46 + (Math.floor(d / 7) + .5) * cw, dn = d + 1; if (dn > 31) continue;
    var st = (o.mark || {})[dn]; if (st === "ring") g += circ(cx, cy - 4, cw * (.38 + .05 * Math.sin(now() * 3.5)), "none", 3, ' style="stroke:' + ORANGE + '"');
    if (st === "fill") g += '<rect x="' + f(cx - cw * .42) + '" y="' + f(cy - cw * .42 - 4) + '" width="' + f(cw * .84) + '" height="' + f(cw * .84) + '" rx="4" fill="' + PH[0] + '" opacity=".85"/>';
    if (st === "x") g += '<rect x="' + f(cx - cw * .44) + '" y="' + f(cy - cw * .44 - 4) + '" width="' + f(cw * .88) + '" height="' + f(cw * .88) + '" rx="4" fill="#cfc4ad"/>' + line([[cx - cw * .28, cy - cw * .32], [cx + cw * .28, cy + cw * .24]], "#7d7466", 2.4) + line([[cx + cw * .28, cy - cw * .32], [cx - cw * .28, cy + cw * .24]], "#7d7466", 2.4);
    if (st === "hl") g += '<rect x="' + f(cx - cw * .45) + '" y="' + f(cy - cw * .45 - 4) + '" width="' + f(cw * .9) + '" height="' + f(cw * .9) + '" rx="4" fill="' + OLIVE + '" opacity=".35"/>';
    g += txt(String(dn), cx, cy + 3, cw * .38, st === "fill" ? CREAM : INK, 700); }
  return g;
}
function dayXY(x, y, w, dn) { var cw = w / 7, d = dn - 1; return [x + (d % 7 + .5) * cw, y + 46 + (Math.floor(d / 7) + .5) * cw - 4]; }
function bed(x, y, k, t) {   // a bed from the side: headboard, mattress, a blanket that slides on (k), a pillow that drops in
  function rect(x0, y0, w, h, fill, rx) { return '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 3) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  var g = rect(x - 214, y - 150, 24, 250, "#a9784d", 6) + rect(x + 196, y - 60, 18, 160, "#a9784d", 6);
  g += rect(x - 190, y + 20, 386, 34, "#a9784d") + rect(x - 190, y - 30, 386, 50, "#f3efe6", 10) + line([[x - 180, y - 8], [x + 186, y - 8]], "#ddd3bf", 3);
  g += line([[x - 170, y + 54], [x - 170, y + 100]], INK, 7) + line([[x + 176, y + 54], [x + 176, y + 100]], INK, 7);
  var sk = cl(k * 1.4); if (sk > 0) { var bx = x + 206 - 280 * sk; g += '<path d="M' + f(bx) + ' ' + f(y - 40) + ' H' + f(x + 200) + ' Q' + f(x + 214) + ' ' + f(y - 38) + ' ' + f(x + 212) + ' ' + f(y - 20) + ' V' + f(y + 44) + ' H' + f(bx + 8) + ' Q' + f(bx - 8) + ' ' + f(y + 2) + ' ' + f(bx) + ' ' + f(y - 40) + ' Z" fill="' + ENDOL + '" stroke="' + INK + '" stroke-width="2.4"/>' + line([[bx + 20, y - 28], [x + 196, y - 28]], "#e9867a", 3); }
  var pk = cl(k * 1.6 - .6); if (pk > 0) g += G('translate(0 ' + f(-60 * (1 - pk)) + ')', '<ellipse cx="' + f(x - 140) + '" cy="' + f(y - 46) + '" rx="46" ry="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4"/>', pk);
  return g;
}
function thermo(x, y, k, s) {
  s = s || 1; var g = '<rect x="' + f(x - 10 * s) + '" y="' + f(y - 120 * s) + '" width="' + f(20 * s) + '" height="' + f(130 * s) + '" rx="' + f(10 * s) + '" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += circ(x, y + 18 * s, 17 * s, ORANGE, 2.2) + '<rect x="' + f(x - 4.5 * s) + '" y="' + f(y - 110 * s * k) + '" width="' + f(9 * s) + '" height="' + f(110 * s * k + 14 * s) + '" fill="' + ORANGE + '"/>';
  for (var i = 0; i < 6; i++) g += line([[x + 10 * s, y - 100 * s + i * 18 * s], [x + 20 * s, y - 100 * s + i * 18 * s]], INK, 1.6);
  return g;
}
function testStick(x, y, s, k) {   // a home pregnancy test, the result window lighting up (k)
  var g = shape(tr([[-22, -110], [22, -110], [26, 120], [-26, 120]], x, y, s), CREAM, 2.4);
  g += '<rect x="' + f(x - 26 * s) + '" y="' + f(y + 40 * s) + '" width="' + f(52 * s) + '" height="' + f(80 * s) + '" rx="' + f(6 * s) + '" fill="#9fb8c9" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<rect x="' + f(x - 13 * s) + '" y="' + f(y - 60 * s) + '" width="' + f(26 * s) + '" height="' + f(60 * s) + '" rx="' + f(4 * s) + '" fill="#f4eee4" stroke="' + INK + '" stroke-width="1.8"/>';
  g += line(tr([[-8, -42], [8, -42]], x, y, s), "#b8546a", 3.2 * s) + G("", line(tr([[-8, -22], [8, -22]], x, y, s), "#b8546a", 3.2 * s), k);
  g += circ(x, y - 85 * s, 9 * s, "#f4eee4", 1.6);
  return g;
}
function suitcase(x, y, s) { return '<rect x="' + f(x - 40 * s) + '" y="' + f(y - 26 * s) + '" width="' + f(80 * s) + '" height="' + f(60 * s) + '" rx="' + f(6 * s) + '" fill="#7a8a5a" stroke="' + INK + '" stroke-width="2.4"/>'  + line(tr([[-14, -26], [-14, -40], [14, -40], [14, -26]], x, y, s), INK, 4 * s) + line(tr([[-40, 4], [40, 4]], x, y, s), INK, 2 * s); }
function moonZ(x, y, s, t) { return '<path d="M' + f(x + 18 * s) + ' ' + f(y - 30 * s) + ' A' + f(32 * s) + ' ' + f(32 * s) + ' 0 1 0 ' + f(x + 20 * s) + ' ' + f(y + 30 * s) + ' A' + f(24 * s) + ' ' + f(24 * s) + ' 0 1 1 ' + f(x + 18 * s) + ' ' + f(y - 30 * s) + ' Z" fill="#e9c46a" stroke="' + INK + '" stroke-width="2.2"/>' + txt("z", x + 40 * s, y - 30 * s - 6 * Math.sin(t * 2), 22 * s, BLUE, 800) + txt("z", x + 56 * s, y - 50 * s - 6 * Math.sin(t * 2 + 1), 16 * s, BLUE, 800); }

return { uterus: uterus, ovary: ovary, egg: egg, sperm: sperm, brain: brain, strip: strip, phaseX: phaseX, graph: graph, phone: phone, tapHand: tapHand,
  calendar: calendar, dayXY: dayXY, bed: bed, thermo: thermo, testStick: testStick, suitcase: suitcase, moonZ: moonZ, mixC: mixC, line: line, shape: shape,
  C: { PH: PH, PHD: PHD, ENDO: ENDO, CL: CL, ANTRUM: ANTRUM, BLOOD: BLOOD } };
})();
