/* «كرمشة الصوابع» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js and review.html.
   Anatomy of the fingertip cut after the textbook sagittal sections listed in ../refs/SOURCES.md (nail plate, distal phalanx
   with its tuft, fibrous septa tying the pad skin to the bone, fat pulp, digital artery and capillary loops, the digital
   nerve, eccrine sweat glands coiled in the deep dermis with ducts spiralling to pores on the ridges); the skin layers are
   cut the way «طب إزاي؟» v20 cuts the skin. Hands are the shared person kit's hand (PERSON.hand), with the prune wrinkles
   drawn on its fingertip pads. Panel units: 640 × 786. */
var WR = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var EPI = "#d9907d", DER = "#efc4b4", FAT = "#ece2bd", FATL = "#d8cb9c", BONE = "#efe6cf", BONED = "#cfc2a0", NAIL = "#f3d9cf",
    ART = "#b8463a", ARTD = "#8f2f27", NERVE = "#d8b94a", NERVED = "#a88a2a", SWEAT = "#e6cf86", WATER = "#7fa4bd", WATERL = "#b9cfdc", SEPT = "#8a7a5a";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function sm(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + sm(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + sm(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function mix(a, b, k) { function h(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); } var A = h(a), B = h(b); return "#" + A.map(function (v, i) { var x = Math.round(lerp(v, B[i], clamp(k))).toString(16); return x.length < 2 ? "0" + x : x; }).join(""); }

// ── the hand (PERSON.hand, palm toward us, fingers up) with prune wrinkles on the pads ──
// o.wr 0..1 wrinkles · o.pale 0..1 the pads whiten (the vessels shut) · o.cut: a finger index (0 index … 3 little) whose nerve
// is cut: it stays smooth, its nerve is drawn olive with a gap · o.nerves 0..1 the nerves along every finger light up ·
// o.arm: forearm length below the wrist · o.sleeve colour · o.same: a fixed seed for the wrinkle pattern (the same every time)
var FG = { bases: [[22, -7.4], [23.6, -2.5], [23, 2.4], [21, 6.9]], lens: [17, 19, 18, 14], wds: [4.9, 5.1, 4.8, 4.2], ang: [-15, -5, 5, 15] };
function hand(cx, cy, s, o) {
  o = o || {}; var ang = -Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang), side = o.side || 1;
  function P(x, y) { y *= side; return [cx + (x * ca - y * sa) * s, cy + (x * sa + y * ca) * s]; }
  var col = Object.assign({}, PERSON.colors), g = "";
  // the forearm (a sleeve rolled up, or bare), one tube under the wrist
  var arm = o.arm == null ? 30 : o.arm;
  if (arm > 0) {
    var a0 = P(-arm, 0), w0 = 8.6 * s, w1 = 7.6 * s;
    g += '<path d="M' + f(cx - w1) + ' ' + f(cy) + ' L' + f(a0[0] - w0) + ' ' + f(a0[1]) + ' L' + f(a0[0] + w0) + ' ' + f(a0[1]) + ' L' + f(cx + w1) + ' ' + f(cy) + ' Z" fill="' + col.skin + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s / 4) + '"/>';
    if (o.sleeve) g += '<path d="M' + f(a0[0] - w0 - 4) + ' ' + f(a0[1]) + ' L' + f(a0[0] - w0 - 2) + ' ' + f(a0[1] - 14 * s * .25) + ' L' + f(a0[0] + w0 + 2) + ' ' + f(a0[1] - 14 * s * .25) + ' L' + f(a0[0] + w0 + 4) + ' ' + f(a0[1]) + ' Z" fill="' + o.sleeve + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  if (o.pale) { col.skin = mix(col.skin, "#e9cdbd", o.pale * .6); }
  var hs = PERSON.hand([cx, cy], ang, "open", side, s, col, true), q = s > 1.4 ? 1.4 / s : 1;
  g += hs.replace(/stroke-width="([\d.]+)"/g, function (m, v) { return 'stroke-width="' + f(+v * q) + '"'; });
  // pads: wrinkles on the distal (and a little on the middle) segment of each finger and the thumb
  var wr = clamp(o.wr || 0), seed = o.same != null ? o.same : 0;
  for (var i = 0; i < 4; i++) {
    var a = FG.ang[i] * Math.PI / 180, b = FG.bases[i], L = FG.lens[i], w = FG.wds[i];
    function Q(t, lat) { return P(b[0] + Math.cos(a) * L * t - Math.sin(a) * lat, b[1] + Math.sin(a) * L * t + Math.cos(a) * lat); }
    if (o.pale) { var c0 = Q(.86, 0); g += '<ellipse cx="' + f(c0[0]) + '" cy="' + f(c0[1]) + '" rx="' + f(w * .62 * s) + '" ry="' + f(L * .16 * s) + '" transform="rotate(' + f((ang + side * a) * 180 / Math.PI) + ' ' + f(c0[0]) + ' ' + f(c0[1]) + ')" fill="#f1dccf" opacity="' + f(.55 * o.pale) + '"/>'; }
    if (o.nerves) { var nk = clamp(o.nerves), nc = o.cut === i ? OLIVE : NERVED;
      [-1, 1].forEach(function (sd) { var pts = []; for (var t = -.25; t <= .95; t += .1) pts.push(Q(t, sd * w * .5)); g += '<g opacity="' + f(nk) + '">' + line(pts, nc, 3) + '</g>'; });
      if (o.cut === i) { var q1 = Q(-.35, 0); g += '<g opacity="' + f(nk) + '"><rect x="' + f(q1[0] - 2.2 * s) + '" y="' + f(q1[1] - 1.2 * s) + '" width="' + f(4.4 * s) + '" height="' + f(2.4 * s) + '" fill="' + PAPER + '"/>' + line([[q1[0] - 3 * s, q1[1] - 1.6 * s], [q1[0] + 3 * s, q1[1] + 1.6 * s]], ORANGE, 3) + line([[q1[0] + 3 * s, q1[1] - 1.6 * s], [q1[0] - 3 * s, q1[1] + 1.6 * s]], ORANGE, 3) + '</g>'; }
    }
    if (wr > 0 && o.cut !== i) {
      // prune ridges: wavy lines running along the pad, branching; their count and depth grow with wr
      var n = 6;
      for (var j = 0; j < n; j++) {
        var lat = (j - (n - 1) / 2) / ((n - 1) / 2) * w * .68, ph = rnd(seed * 31 + i * 7 + j) * 6.28, pts = [];
        var t0 = .56 + .1 * rnd(seed * 13 + i * 3 + j), t1 = .97 - .05 * Math.abs(lat / w);
        for (var t = t0; t <= t1; t += .03) pts.push(Q(t, lat * (1 - .25 * Math.pow((t - .56) / .42, 3)) + Math.sin(t * 46 + ph) * w * .2 * wr));
        g += '<g opacity="' + f(clamp(wr * 1.3)) + '">' + line(pts, "#8e4f3a", 2.2) + '</g>';
      }
      // a few cross creases on the middle segment
      for (var m = 0; m < 2; m++) { var tm = .5 + m * .07, pa = Q(tm, -w * .5), pb = Q(tm + .01, w * .5); g += '<g opacity="' + f(wr * .6) + '">' + line([pa, Q(tm + .02, 0), pb], "#a86a52", 1.1) + '</g>'; }
    }
  }
  if (o.drops) for (var di = 0; di < 4; di++) {   // drops falling from the wet fingertips (calm life on the hand)
    var dp = tipAt(cx, cy, s, di, 1.0, side), du = (now() * .55 + di * .29) % 1, dy = du * du * 260, dr = s * .9;
    g += '<path d="M' + f(dp[0]) + ' ' + f(dp[1] + 6 + dy - dr * 1.6) + ' q' + f(dr) + ' ' + f(dr * 1.4) + ' 0 ' + f(dr * 2) + ' q' + f(-dr) + ' ' + f(-dr * .6) + ' 0 ' + f(-dr * 2) + ' Z" fill="#7fa4bd" stroke="#2a2016" stroke-width="1.4" opacity="' + f(1 - du) + '"/>';
  }
  if (wr > 0) {   // the thumb pad (open pose: thumb at -60°, two segments 8 + 7 from (6,-6))
    var ta = -60 * Math.PI / 180;
    function U(t, lat) { return P(6 + Math.cos(ta) * 15 * t - Math.sin(ta) * lat, -6 + Math.sin(ta) * 15 * t + Math.cos(ta) * lat); }
    for (var j2 = 0; j2 < 5; j2++) { var lat2 = (j2 - 2) / 2 * 3.6, ph2 = rnd(seed * 17 + j2) * 6.28, p2 = [];
      for (var t2 = .55; t2 <= .95; t2 += .05) p2.push(U(t2, lat2 + Math.sin(t2 * 30 + ph2) * .9 * wr));
      g += '<g opacity="' + f(clamp(wr * 1.3)) + '">' + line(p2, "#8e4f3a", 2.2) + '</g>'; }
  }
  return g;
}
// the fingertip positions of hand() (for labels and insets): i 0..3 fingers, 4 the thumb
function tipAt(cx, cy, s, i, t, side) {
  side = side || 1; var ang = -Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang);
  function P(x, y) { y *= side; return [cx + (x * ca - y * sa) * s, cy + (x * sa + y * ca) * s]; }
  if (i === 4) { var ta = -60 * Math.PI / 180; return P(6 + Math.cos(ta) * 15 * (t || .8), -6 + Math.sin(ta) * 15 * (t || .8)); }
  var a = FG.ang[i] * Math.PI / 180, b = FG.bases[i], L = FG.lens[i]; t = t == null ? .82 : t;
  return P(b[0] + Math.cos(a) * L * t, b[1] + Math.sin(a) * L * t);
}

// ── the fingertip cut lengthwise (side view): nail on top, the pad underneath, the tip to the right ──
// local units: x 0 (cut at the last joint) → 300 (tip); top y -64, pad bottom about +72.  Drawn at (x0,y0) scale s.
// o.water 0..1: water climbs the sweat ducts from the pores · o.sig 0..1: the nerve fires (pulses run along it)
// o.sq 0..1: the vessels squeeze shut and the pulp loses volume, the pad skin folds in at the septa (the wrinkles)
// o.septa 0..1 shows the fibres tying skin to bone · o.wet: a water film under the pad · o.dimX: grey everything but key
var ANCH = [92, 140, 186, 228];   // where septa tie the pad skin down (x)
function padY(x, sq) {   // the pad surface (bottom) at x: a round pad, pulled in at the anchors when it shrinks
  var base = x < 250 ? 46 + 26 * Math.sin(clamp((x - 10) / 240) * Math.PI * .9) : 0, g = 0;
  if (x >= 250) { var u = (x - 250) / 50; base = lerp(46 + 26 * Math.sin(.9 * Math.PI), -10, u * u); }
  for (var i = 0; i < ANCH.length; i++) g += Math.exp(-Math.pow((x - ANCH[i]) / 9, 2));
  return base - sq * (5 + 13 * g) * (x > 40 && x < 262 ? 1 : x <= 40 ? x / 40 : Math.max(0, 1 - (x - 262) / 30));
}
function tip(x0, y0, s, o) {
  o = o || {}; var sq = clamp(o.sq || 0), t = now(), g = "";
  // outline: top straight, round over the tip, back along the pad
  var top = [], pad = [], x;
  for (x = 0; x <= 252; x += 12) top.push([x, -64 + (x > 200 ? Math.pow((x - 200) / 52, 2) * 6 : 0)]);
  var tipArc = []; for (var a = -80; a <= 80; a += 10) { var r = a * Math.PI / 180; tipArc.push([252 + Math.cos(r) * 46, -18 + Math.sin(r) * (a < 0 ? 48 : 69)]); }
  for (x = 256; x >= 0; x -= 4) pad.push([x, padY(x, sq)]);
  function outlinePts() { return top.concat(tipArc.slice(1)).concat(pad.filter(function (p) { return p[0] < 292; })); }
  var outer = outlinePts();
  // whole finger: the dermis colour; then the epidermis band along the pad, then the pulp (fat) inside
  g += '<path d="' + sm(outer) + ' Z" fill="' + DER + '" stroke="none"/>';
  // fat pulp: inset the pad by ~16 and the top by ~20
  var pulp = []; for (x = 12; x <= 262; x += 10) pulp.push([x, Math.max(-30, padY(x, sq) - 20)]);
  var pulpTop = [[262, -14], [200, -28], [120, -30], [12, -30]];
  g += '<path d="' + sm(pulp.concat(pulpTop)) + ' Z" fill="' + FAT + '" stroke="' + FATL + '" stroke-width="1.2"/>';
  for (var k = 0; k < 26; k++) { var fx = 20 + rnd(k) * 230, fy = lerp(-18, padY(fx, sq) - 28, rnd(k + 40)); if (fy > -22) g += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(5 + rnd(k + 9) * 4 - sq * 1.2) + '" fill="none" stroke="' + FATL + '" stroke-width="1"/>'; }
  // epidermis: a darker band along the pad
  var epi = pad.filter(function (p) { return p[0] <= 290; }), epiIn = epi.map(function (p) { return [p[0], p[1] - 7]; }).reverse();
  g += '<path d="' + sm(epi.concat(epiIn)) + ' Z" fill="' + EPI + '" stroke="none"/>';
  // the bone: distal phalanx with its base and the tuft at the tip
  g += shape([[0, -40], [40, -42], [120, -38], [180, -34], [214, -36], [228, -28], [222, -14], [200, -10], [150, -12], [80, -6], [30, 0], [0, 2]], BONE, 1.8);
  g += line([[10, -30], [60, -28], [130, -25], [190, -22]], BONED, 1.2);
  // septa: fibres from the bone down to the pad skin
  var sk = clamp(o.septa || 0);
  for (var i = 0; i < ANCH.length; i++) { var ax = ANCH[i], ay = padY(ax, sq) - 6; if (sk > 0) g += '<g opacity="' + f(sk) + '">' + line([[ax - 22, -14], [ax - 8, (ay - 14) / 2], [ax, ay]], sk > .5 ? OLIVE : SEPT, 1.2 + 1.4 * sk) + line([[ax + 14, -12], [ax + 6, (ay - 12) / 2], [ax, ay]], sk > .5 ? OLIVE : SEPT, 1.2 + 1.4 * sk) + '</g>'; }
  // the digital artery and its capillary loops to the pad; squeezing thins and darkens them
  var vw = lerp(7, 2.6, sq), vc = mix(ART, ARTD, sq);
  var art = [[0, 12], [60, 12], [120, 10], [180, 6], [240, -4], [262, -10]];
  g += line(art, INK, vw + 2.6) + line(art, vc, vw);
  for (i = 0; i < 6; i++) { var lx = 40 + i * 38, ly0 = lerp(12, -2, clamp((lx - 120) / 140)), ly1 = padY(lx, sq) - 12;
    var loop = [[lx - 4, ly0], [lx - 6, (ly0 + ly1) / 2], [lx - 2, ly1], [lx + 4, ly1], [lx + 6, (ly0 + ly1) / 2], [lx + 4, ly0]];
    g += line(loop, INK, lerp(3.4, 1.6, sq) + 1.6) + line(loop, vc, lerp(3.4, 1.6, sq)); }
  // blood cells running along the artery (calm, slow; fewer and slower when squeezed)
  for (i = 0; i < 8; i++) { var u = ((t * (.24 - .08 * sq) + i / 8) % 1), sx = u * 262, sy = lerp(10, -10, clamp((sx - 120) / 142)); if (sx < 120) sy = 12;
    g += '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(lerp(3.4, 1.6, sq)) + '" ry="' + f(lerp(2.4, 1.2, sq)) + '" fill="#e2766a"/>'; }
  // sweat glands: coils in the deep dermis just above the pad skin, ducts spiralling down to pores in the pad
  var GL = [70, 118, 164, 208, 246];
  GL.forEach(function (gx, j) {
    var py = padY(gx, sq), cy = py - 22, coil = "";
    for (var q = 0; q < 3; q++) coil += '<ellipse cx="' + f(gx - 6 + q * 6) + '" cy="' + f(cy - 8 + (q % 2) * 4) + '" rx="6" ry="4.4" fill="' + SWEAT + '" stroke="' + INK + '" stroke-width="1.1"/>';
    var duct = []; for (var v = 0; v <= 1.0001; v += .1) duct.push([gx + 6 + Math.sin(v * 12) * 3.2, lerp(cy - 4, py - 2, v)]);
    g += coil + line(duct, INK, 3.6) + line(duct, "#f6ead0", 1.6);
    // the pore: a small notch in the surface
    g += '<path d="M' + f(gx + 3) + ' ' + f(py + .5) + ' L' + f(gx + 6) + ' ' + f(py - 3) + ' L' + f(gx + 9) + ' ' + f(py + .5) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.2"/>';
    // water climbing the duct
    var wk = clamp((o.water || 0) * 1.3 - j * .06);
    if (wk > 0) { var wd = duct.slice().reverse(), m = Math.max(2, Math.round(wd.length * wk)); g += line(wd.slice(0, m), BLUE, 2.4);
      for (var d = 0; d < 3; d++) { var uu = ((t * .5 + d / 3 + j * .13) % 1) * wk, pi = Math.min(wd.length - 1, Math.floor(uu * (wd.length - 1))); g += '<circle cx="' + f(wd[pi][0]) + '" cy="' + f(wd[pi][1]) + '" r="2.4" fill="' + BLUE + '"/>'; } }
  });
  // the digital nerve: along the pulp, a branch to each gland and each loop; firing = orange pulses outward
  var nv = [[0, 34], [70, 36], [140, 32], [200, 22], [250, 6]], sig = clamp(o.sig || 0);
  g += line(nv, INK, 5.6) + line(nv, sig > 0 ? mix(NERVE, "#e6a640", sig) : NERVE, 3.4);
  GL.forEach(function (gx, j) { var ny = lerp(36, 6, clamp((gx - 70) / 180)), br = [[gx - 18, ny], [gx - 10, (ny + padY(gx, sq) - 30) / 2], [gx - 4, padY(gx, sq) - 28]]; g += line(br, INK, 3.4) + line(br, NERVE, 1.6); });
  if (sig > 0) for (i = 0; i < 6; i++) { var uu2 = (t * .9 + i / 6) % 1, ix = uu2 * 250, iy = ix < 70 ? 34 + ix / 35 : ix < 140 ? 36 - (ix - 70) / 17 : ix < 200 ? 32 - (ix - 140) / 6 : 22 - (ix - 200) / 3.1;
    g += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(4.2 * sig) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1"/>'; }
  // the nail on top
  g += shape([[150, -64], [200, -66], [250, -62], [282, -48], [286, -42], [270, -50], [240, -58], [200, -60], [150, -58]], NAIL, 1.8);
  g += line([[136, -64], [150, -60]], INK, 1.6);
  // outline last
  g += '<path d="' + sm(outer) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  // the cut edge at x 0: hatched
  g += '<path d="M0 -64 L0 ' + f(padY(0, sq)) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  // water outside: a film under the pad, with drops at the pores
  if (o.wet) { var wd2 = 'M-40 70'; for (var wx = -40; wx <= 330; wx += 10) wd2 += ' L' + wx + ' ' + f(72 + 3.5 * Math.sin(wx / 22 - now() * 2.6)); g = '<path d="' + wd2 + ' L330 130 L-40 130 Z" fill="' + WATERL + '" stroke="' + BLUE + '" stroke-width="2" opacity="' + f(o.wet) + '"/>' + g; }
  return '<g transform="translate(' + f(x0) + ' ' + f(y0) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// a point of tip() in world coords (for labels, flies)
function tipPt(x0, y0, s, x, y) { return [x0 + x * s, y0 + y * s]; }

// ── a balloon: full and round, or let down with creases (k 0..1) ──
function balloon(cx, cy, r, k, t) {
  var rr = r * (1 - .3 * k), n = 40, pts = [];
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, wob = k * (Math.sin(a * 9 + 1) * .05 + Math.sin(a * 5) * .03); pts.push([cx + Math.cos(a) * rr * (1 + wob), cy + Math.sin(a) * rr * 1.15 * (1 + wob) - (k * r * .05)]); }
  var g = '<path d="' + sm(pts.concat([pts[0]])) + ' Z" fill="#c45a3d" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<ellipse cx="' + f(cx - rr * .35) + '" cy="' + f(cy - rr * .5) + '" rx="' + f(rr * .14) + '" ry="' + f(rr * .26) + '" fill="#e9a48c" opacity=".8" transform="rotate(25 ' + f(cx - rr * .35) + ' ' + f(cy - rr * .5) + ')"/>';
  for (var j = 0; j < 6; j++) { var a2 = j * 1.05 + .3; if (k > .05) g += '<path d="M' + f(cx + Math.cos(a2) * rr * .95) + ' ' + f(cy + Math.sin(a2) * rr * 1.08) + ' q' + f(-Math.cos(a2) * rr * .25) + ' ' + f(-Math.sin(a2) * rr * .1) + ' ' + f(-Math.cos(a2) * rr * .4) + ' ' + f(-Math.sin(a2) * rr * .35) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity="' + f(k) + '"/>'; }
  var by = cy + rr * 1.15; g += '<path d="M' + f(cx - 7) + ' ' + f(by + 8) + ' L' + f(cx) + ' ' + f(by - 2) + ' L' + f(cx + 7) + ' ' + f(by + 8) + ' Z" fill="#a8452c" stroke="' + INK + '" stroke-width="1.6"/>';
  g += line([[cx, by + 8], [cx + 8 * Math.sin((t || 0) * 1.5), by + 50], [cx - 6, by + 90]], INK, 1.4);
  return g;
}

// ── a car tyre from the side on a wet road; the tread blocks, water squeezed out at the contact patch ──
function tyre(cx, cy, r, t, o) {
  o = o || {}; var g = "", rot = (t || 0) * (o.spin || 0);
  var road = cy + r;
  g += '<rect x="' + f(cx - r * 2.4) + '" y="' + f(road) + '" width="' + f(r * 4.8) + '" height="' + f(r * .5) + '" fill="#8d8a82" stroke="' + INK + '" stroke-width="2"/>';
  g += '<rect x="' + f(cx - r * 2.4) + '" y="' + f(road - 5) + '" width="' + f(r * 4.8) + '" height="8" fill="' + WATERL + '" stroke="' + BLUE + '" stroke-width="1.6"/>';
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#2f2d2b" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2 + rot, a2 = a + .07; g += '<path d="M' + f(cx + Math.cos(a) * r) + ' ' + f(cy + Math.sin(a) * r) + ' L' + f(cx + Math.cos(a) * r * .9) + ' ' + f(cy + Math.sin(a) * r * .9) + ' L' + f(cx + Math.cos(a2) * r * .9) + ' ' + f(cy + Math.sin(a2) * r * .9) + '" stroke="#57534d" stroke-width="3" fill="none"/>'; }
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .62) + '" fill="#4a4744" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .5) + '" fill="#c9c6bd" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 5; i++) { var b = i / 5 * Math.PI * 2 + rot; g += '<path d="M' + f(cx + Math.cos(b) * r * .14) + ' ' + f(cy + Math.sin(b) * r * .14) + ' L' + f(cx + Math.cos(b) * r * .46) + ' ' + f(cy + Math.sin(b) * r * .46) + '" stroke="#8f8b80" stroke-width="' + f(r * .12) + '" stroke-linecap="round"/>'; }
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .13) + '" fill="#a9a69c" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.spray) for (i = 0; i < 10; i++) { var u = ((t || 0) * 1.3 + i / 10) % 1, sd = i % 2 ? 1 : -1, sx = cx + sd * (r * .2 + u * r * 1.1), sy = road - 4 - Math.sin(u * Math.PI) * r * .35;
    g += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(3 + 2 * (1 - u)) + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(1 - u * .7) + '"/>'; }
  return g;
}
// the tread face seen from under: rubber blocks with grooves; water runs along the grooves and out of the sides (k 0..1)
function tread(x, y, w, h, t, k) {
  var g = '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="18" fill="#3a3734" stroke="' + INK + '" stroke-width="2.4"/>';
  var gx = [x + w * .25, x + w * .5, x + w * .75];
  gx.forEach(function (q) { g += '<rect x="' + f(q - 9) + '" y="' + f(y + 6) + '" width="18" height="' + f(h - 12) + '" fill="#1e1c1a"/>'; });
  for (var r = 0; r < 6; r++) { var yy = y + 30 + r * (h - 60) / 5; g += '<path d="M' + f(x + 8) + ' ' + f(yy) + ' L' + f(x + w * .25) + ' ' + f(yy + 18) + ' L' + f(x + w * .5) + ' ' + f(yy) + ' L' + f(x + w * .75) + ' ' + f(yy + 18) + ' L' + f(x + w - 8) + ' ' + f(yy) + '" stroke="#1e1c1a" stroke-width="9" fill="none"/>'; }
  if (k > 0) {
    gx.forEach(function (q, j) { for (var d = 0; d < 5; d++) { var u = ((t || 0) * .6 + d / 5 + j * .2) % 1; g += '<circle cx="' + f(q) + '" cy="' + f(y + 10 + u * (h - 20)) + '" r="4.5" fill="' + WATER + '" opacity="' + f(k) + '"/>'; } });
    for (var s2 = -1; s2 <= 1; s2 += 2) for (var r2 = 0; r2 < 3; r2++) { var yy2 = y + h * (.25 + r2 * .25), x1 = s2 < 0 ? x - 6 : x + w + 6; g += '<g opacity="' + f(k) + '">' + arrowP(x1, yy2, x1 + s2 * 60 * k, yy2, BLUE, 5) + '</g>'; }
  }
  return g;
}
function arrowP(x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = w * 3; return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2 - Math.cos(a) * h * .6) + ' ' + f(y2 - Math.sin(a) * h * .6) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="M' + f(x2) + ' ' + f(y2) + ' L' + f(x2 - Math.cos(a - .45) * h) + ' ' + f(y2 - Math.sin(a - .45) * h) + ' L' + f(x2 - Math.cos(a + .45) * h) + ' ' + f(y2 - Math.sin(a + .45) * h) + ' Z" fill="' + col + '"/>'; }

// ── a bathtub from the front (white enamel, clawed feet, water line); the person sits behind its front wall ──
function tubBack(cx, y, w, h) { return '<path d="M' + f(cx - w / 2) + ' ' + f(y) + ' Q' + f(cx - w / 2) + ' ' + f(y - 26) + ' ' + f(cx - w / 2 + 30) + ' ' + f(y - 26) + ' L' + f(cx + w / 2 - 30) + ' ' + f(y - 26) + ' Q' + f(cx + w / 2) + ' ' + f(y - 26) + ' ' + f(cx + w / 2) + ' ' + f(y) + ' Z" fill="#dfe3e0" stroke="' + INK + '" stroke-width="2.2"/>'; }
function tubFront(cx, y, w, h, t) {
  var g = '<path d="M' + f(cx - w / 2) + ' ' + f(y) + ' L' + f(cx + w / 2) + ' ' + f(y) + ' Q' + f(cx + w / 2 - 6) + ' ' + f(y + h) + ' ' + f(cx + w / 2 - 50) + ' ' + f(y + h) + ' L' + f(cx - w / 2 + 50) + ' ' + f(y + h) + ' Q' + f(cx - w / 2 + 6) + ' ' + f(y + h) + ' ' + f(cx - w / 2) + ' ' + f(y) + ' Z" fill="#f4f3ee" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M' + f(cx - w / 2 + 20) + ' ' + f(y + 14) + ' Q' + f(cx) + ' ' + f(y + 22) + ' ' + f(cx + w / 2 - 20) + ' ' + f(y + 14) + '" stroke="#c9ccc6" stroke-width="4" fill="none"/>';
  [cx - w / 2 + 60, cx + w / 2 - 60].forEach(function (fx) { g += shape([[fx - 16, y + h - 2], [fx - 20, y + h + 26], [fx - 8, y + h + 30], [fx + 8, y + h + 30], [fx + 20, y + h + 26], [fx + 16, y + h - 2]], "#c9a24a", 2); });
  g += '<rect x="' + f(cx - w / 2 - 20) + '" y="' + f(y - 6) + '" width="' + f(w + 40) + '" height="12" rx="6" fill="#f4f3ee" stroke="' + INK + '" stroke-width="2.2"/>';
  return g;
}
// water surface behind the tub rim (seen in the gap): bubbles and foam bob a little
function foam(cx, y, w, t) { var g = ""; for (var i = 0; i < 9; i++) { var bx = cx - w / 2 + 30 + i * (w - 60) / 8, by = y - 10 + Math.sin(t * 1.8 + i) * 4; g += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(9 + 5 * rnd(i)) + '" fill="#fbfbf8" stroke="' + INK + '" stroke-width="1.4"/>'; } return g; }

// ── two bowls of the marble test: one with water and marbles; marbles hop along an arc to the other (k 0..1 progress) ──
function bowl(cx, cy, w, wet) {
  var g = '<path d="M' + f(cx - w / 2) + ' ' + f(cy) + ' Q' + f(cx - w / 2 + 6) + ' ' + f(cy + w * .45) + ' ' + f(cx) + ' ' + f(cy + w * .46) + ' Q' + f(cx + w / 2 - 6) + ' ' + f(cy + w * .45) + ' ' + f(cx + w / 2) + ' ' + f(cy) + ' Z" fill="#d8d3c5" stroke="' + INK + '" stroke-width="2.4"/>';
  if (wet) g += '<path d="M' + f(cx - w / 2 + 8) + ' ' + f(cy + 14) + ' Q' + f(cx) + ' ' + f(cy + 22) + ' ' + f(cx + w / 2 - 8) + ' ' + f(cy + 14) + ' Q' + f(cx + w / 2 - 14) + ' ' + f(cy + w * .4) + ' ' + f(cx) + ' ' + f(cy + w * .42) + ' Q' + f(cx - w / 2 + 14) + ' ' + f(cy + w * .4) + ' ' + f(cx - w / 2 + 8) + ' ' + f(cy + 14) + ' Z" fill="' + WATERL + '" stroke="' + BLUE + '" stroke-width="1.6"/>';
  return g + '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(w / 2) + '" ry="10" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
}
function marble(x, y, r, i) { x += 1.8 * Math.sin(now() * 2.1 + i * 1.7); y += 1.2 * Math.cos(now() * 1.9 + i); var cols = ["#4a6f8a", "#bd552f", "#5e653a", "#c9a24a", "#7a5a8a"], c = cols[i % 5]; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(x - r * .35) + '" cy="' + f(y - r * .35) + '" r="' + f(r * .28) + '" fill="#fff" opacity=".75"/>'; }

// ── the sole of a foot seen from under, toes up; prune lines on the toe pads (wr 0..1) ──
function foot(cx, cy, s, wr) {
  var g = shape([[0, 150], [-38, 130], [-52, 70], [-48, 10], [-56, -40], [-50, -84], [-30, -104], [0, -110], [30, -104], [48, -84], [52, -40], [40, 20], [38, 80], [30, 132]].map(function (p) { return [cx + p[0] * s, cy + p[1] * s]; }), "#e0a98a", 2.4);
  g += '<path d="M' + f(cx - 30 * s) + ' ' + f(cy - 20 * s) + ' Q' + f(cx - 10 * s) + ' ' + f(cy + 30 * s) + ' ' + f(cx - 20 * s) + ' ' + f(cy + 80 * s) + '" stroke="#c07f62" stroke-width="2" fill="none" opacity=".7"/>';
  var toes = [[-36, -118, 16], [-10, -126, 13], [11, -125, 11.5], [29, -118, 10], [44, -105, 8.5]];
  toes.forEach(function (q, i) { var x = cx + q[0] * s, y = cy + q[1] * s, r = q[2] * s; g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * 1.25) + '" fill="#e0a98a" stroke="' + INK + '" stroke-width="2.2"/>';
    if (wr > 0) for (var j = 0; j < 3; j++) { var lx = x + (j - 1) * r * .45; g += '<g opacity="' + f(wr) + '">' + line([[lx, y - r * .7], [lx + r * .15 * Math.sin(j + i), y - r * .2], [lx - r * .1, y + r * .3], [lx, y + r * .7]], "#9a5a43", 1.3) + '</g>'; } });
  return g;
}

// ── a fingerprint whorl (the odd fact: the same pattern every time) ──
function print(cx, cy, r, col) { var g = ""; for (var i = 1; i <= 7; i++) { var rr = r * i / 7; g += '<ellipse cx="' + f(cx + (i % 2) * 2) + '" cy="' + f(cy + i * 1.5) + '" rx="' + f(rr) + '" ry="' + f(rr * 1.25) + '" stroke="' + (col || "#9a5a43") + '" stroke-width="2.2" fill="none"/>'; } return g; }

// ── a sponge (the myth: skin drinking water like a sponge) ──
function sponge(cx, cy, w, h, k) {
  var g = '<rect x="' + f(cx - w / 2) + '" y="' + f(cy - h / 2) + '" width="' + f(w) + '" height="' + f(h * (1 + .1 * k)) + '" rx="10" fill="#e3c25a" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 14; i++) g += '<ellipse cx="' + f(cx - w / 2 + 12 + rnd(i) * (w - 24)) + '" cy="' + f(cy - h / 2 + 10 + rnd(i + 20) * (h - 20)) + '" rx="' + f(3 + rnd(i + 5) * 4) + '" ry="' + f(2.5 + rnd(i + 7) * 3) + '" fill="#b8962f"/>';
  return g;
}

return { hand: hand, tipAt: tipAt, tip: tip, tipPt: tipPt, padY: padY, ANCH: ANCH, balloon: balloon, tyre: tyre, tread: tread, tubBack: tubBack, tubFront: tubFront, foam: foam,
  bowl: bowl, marble: marble, foot: foot, print: print, sponge: sponge, line: line, shape: shape, mix: mix, arrow: arrowP };
})();
