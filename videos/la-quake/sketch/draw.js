/* «The LA earthquake» — the episode's drawings (window.LQ), in the «اسكتش» hand: ink lines, flat fills, light hatching.
   Real shapes: the coast of Santa Monica Bay and Palos Verdes from real lat/lon points (refs/SOURCES.md), the USGS epicentre
   (33.87 N, 118.47 W, 12 km deep), the LAX runways (east–west, 24R/24L and 25L/25R), the San Andreas trace and its Big Bend
   on a globe with real coastlines, and a cut-away block of the thrust fault drawn like the reference's layered blocks (v14). */
(function () {
  var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#8f8576";
  var OCEAN = "#b9c9cc", LAND = "#a7ad6c", LAND2 = "#c2c48e", SEA_SIDE = "#6f8ea2";
  function f(n) { return (+n).toFixed(1); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function pl(pts, close) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (close ? " Z" : ""); }
  function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Noto Sans;fill:' + (col || INK) + '">' + text + '</text>'; }
  var LQ = {};

  // ── the LA coast map (top view). x = 40 + (lon + 118.62)·cos34°·1436, y = 120 + (34.06 − lat)·1436 ──
  function M(lat, lon) { return [40 + (lon + 118.62) * 0.829 * 1436, 120 + (34.06 - lat) * 1436]; }
  LQ.M = M;
  var COAST = [[34.075, -118.62], [34.04, -118.62], [34.035, -118.56], [34.02, -118.52], [34.008, -118.497], [33.99, -118.478], [33.975, -118.462], [33.96, -118.452], [33.94, -118.441],
    [33.91, -118.425], [33.885, -118.413], [33.862, -118.402], [33.845, -118.393], [33.832, -118.39], [33.815, -118.392], [33.8, -118.398], [33.787, -118.412], [33.775, -118.423],
    [33.76, -118.425], [33.742, -118.412], [33.735, -118.385], [33.737, -118.36], [33.728, -118.33], [33.712, -118.3], [33.706, -118.287], [33.712, -118.275], [33.73, -118.265],
    [33.74, -118.24], [33.755, -118.21], [33.765, -118.19], [33.76, -118.12]].map(function (p) { return M(p[0], p[1]); });
  LQ.EPI = M(33.87, -118.47); LQ.LAX = M(33.943, -118.405); LQ.MB = M(33.885, -118.41);
  var PVF = [[33.69, -118.2], [33.76, -118.3], [33.8, -118.35], [33.84, -118.405], [33.875, -118.465], [33.93, -118.56], [33.96, -118.62]].map(function (p) { return M(p[0], p[1]); });
  var NIF = [[33.7, -118.1], [33.8, -118.2], [33.9, -118.3], [33.99, -118.37], [34.04, -118.4]].map(function (p) { return M(p[0], p[1]); });
  var SMF = [[34.045, -118.62], [34.05, -118.5], [34.055, -118.4], [34.06, -118.3]].map(function (p) { return M(p[0], p[1]); });
  LQ.map = function (o) {
    o = o || {}; var t = o.t || 0;
    var land = pl(COAST) + " L900 -200 L-300 -200 Z", sea = pl(COAST) + " L900 1000 L-300 1000 L-300 -200 Z";
    var s = '<path d="' + sea + '" fill="' + OCEAN + '"/>';
    for (var i = 0; i < 8; i++) s += '<path d="' + pl(COAST.map(function (p) { return [p[0] - 18 - i * 34, p[1] + 10 + i * 30]; })) + '" stroke="#d6e0df" stroke-width="1.6" fill="none" opacity="' + f(.8 - i * .08) + '"/>';   // depth lines
    s += '<path d="' + land + '" fill="' + LAND2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    // the Palos Verdes hills: raised and hatched (pushed up by the fault)
    var pv = [[33.795, -118.395], [33.775, -118.415], [33.755, -118.41], [33.745, -118.38], [33.745, -118.34], [33.75, -118.31], [33.77, -118.32], [33.79, -118.36]].map(function (p) { return M(p[0], p[1]); });
    s += '<path d="' + pl(pv, true) + '" fill="' + LAND + '" stroke="' + INK + '" stroke-width="1.4"/><path d="' + pl(pv, true) + '" fill="url(#hatch)"/>';
    // streets grid, faint
    for (var gx = 300; gx < 640; gx += 46) s += '<path d="M' + gx + ' -100 V' + f(M(33.78, -118.3)[1]) + '" stroke="#d9d5b4" stroke-width="1.2"/>';
    for (var gy = 140; gy < 520; gy += 46) s += '<path d="M' + f(M(33.9, -118.39)[0]) + ' ' + gy + ' H700" stroke="#d9d5b4" stroke-width="1.2"/>';
    s += '<path d="' + land + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    // LAX: four runways east–west, the terminal ring between them
    var a = M(33.951, -118.432), b = M(33.951, -118.378), c = M(33.936, -118.432), d2 = M(33.936, -118.378);
    s += '<rect x="' + f(a[0]) + '" y="' + f(a[1] - 6) + '" width="' + f(b[0] - a[0]) + '" height="12" fill="#efe9da" stroke="' + INK + '" stroke-width="1.4"/>';
    s += '<rect x="' + f(c[0]) + '" y="' + f(c[1] - 6) + '" width="' + f(d2[0] - c[0]) + '" height="12" fill="#efe9da" stroke="' + INK + '" stroke-width="1.4"/>';
    s += '<path d="M' + f(a[0] + 4) + ' ' + f(a[1]) + ' H' + f(b[0] - 4) + ' M' + f(c[0] + 4) + ' ' + f(c[1]) + ' H' + f(d2[0] - 4) + '" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 4"/>';
    if (o.faults) {
      var k = clamp(o.faults);
      s += '<g opacity="' + f(.6 * k) + '"><path d="' + pl(NIF) + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-dasharray="10 6"/><path d="' + pl(SMF) + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-dasharray="10 6"/></g>';
      s += '<path d="' + pl(PVF) + '" stroke="' + (o.pvHot ? ORANGE : INK) + '" stroke-width="' + (o.pvHot ? 4.5 : 2.2) + '" fill="none" stroke-dasharray="' + (o.pvHot ? "14 6" : "10 6") + '" opacity="' + f(o.pvHot ? 1 : .6 * k) + '"/>';
    }
    if (o.names !== false) {
      s += T("Santa Monica", M(34.02, -118.49)[0] + 8, M(34.02, -118.49)[1] + 4, 15, INK, 700, "start");
      s += T("LAX", LQ.LAX[0] + 40, LQ.LAX[1] + 5, 16, INK, 800, "start");
      s += T("Manhattan Beach", LQ.MB[0] + 14, LQ.MB[1] + 5, 15, OLIVE, 800, "start");
      s += T("Palos Verdes", M(33.765, -118.37)[0], M(33.765, -118.37)[1] + 4, 13, INK, 700);
      s += T("Long Beach", M(33.775, -118.19)[0] - 4, M(33.775, -118.19)[1] - 14, 14, INK, 700);
      s += T("Santa Monica Bay", M(33.93, -118.56)[0], M(33.93, -118.56)[1], 16, BLUE, 700);
      s += T("PACIFIC OCEAN", M(33.73, -118.52)[0], M(33.73, -118.52)[1], 15, BLUE, 600);
    }
    return s;
  };
  // the epicentre: a star with rings; rings(k) spread the shaking out (t-driven)
  LQ.star = function (x, y, r, col) {
    var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
    return '<path d="' + pl(p, true) + '" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  };
  LQ.rings = function (x, y, t, maxR, n, speed, col) {
    var s = ""; n = n || 4; for (var i = 0; i < n; i++) { var u = ((t * (speed || .55)) + i / n) % 1; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(12 + u * maxR) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="' + f(4 - 2.6 * u) + '" opacity="' + f(1 - u) + '"/>'; }
    return s;
  };

  // ── California on a globe with the plate boundary (San Andreas) ──
  var SAF = [[31.0, -114.9], [32.4, -115.5], [33.35, -115.75], [33.95, -116.6], [34.3, -117.45], [34.55, -118.1], [34.8, -118.85], [35.2, -119.45], [35.9, -120.4], [36.6, -121.2], [37.3, -122.0], [37.7, -122.55], [38.3, -123.05], [38.95, -123.7], [40.25, -124.35]];
  LQ.globeCA = function (cx, cy, r, o) {
    o = o || {}; var lon = -119.5, lat = 35.5, s = globe(cx, cy, r, lon, lat), g = GEO.globe(cx, cy, r, lon, lat);
    var pts = SAF.map(function (q) { return g.project([q[1], q[0]]); }).filter(Boolean);
    var k = o.draw == null ? 1 : o.draw, n = Math.max(2, Math.round(pts.length * clamp(k)));
    if (k > 0) s += '<path d="' + pl(pts.slice(0, n)) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + pl(pts.slice(0, n)) + '" stroke="' + (o.col || ORANGE) + '" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    if (o.bend) { var bp = g.project([-118.85, 34.8]); s += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="' + f(46 + 4 * Math.sin((o.t || 0) * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3.5" stroke-dasharray="9 6"/>'; }
    if (o.la) { var lp = g.project([-118.3, 34.0]); s += C(lp[0], lp[1], 8, INK, 2) + C(lp[0], lp[1], 3, "#fff", 0); }
    return { svg: s, project: g.project };
  };

  // ── the cut-away block (side cut through the coast at Manhattan Beach, looking north) ──
  // front face x 70..560, surface y 330, bottom 690; depth offset (70, -46). Fault plane from (250, 330) down to (400, 690):
  // the right block (the hanging wall, under the land) rides up along it in a thrust. slip 0..1 (1 ≈ the snap); bend 0..1 = stress.
  var BX0 = 70, BX1 = 560, BY0 = 330, BY1 = 690, DX = 70, DY = -46, F0 = [250, 330], F1 = [400, 690];
  LQ.HYPO = [lerp2(F0, F1, .62)[0], lerp2(F0, F1, .62)[1]];
  function lerp2(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  var LAYERS = ["#cdb98c", "#b9a06d", "#a48c62", "#8f7b58", "#7a6a4e"];
  LQ.block = function (o) {
    o = o || {}; var t = o.t || 0, slip = clamp(o.slip || 0), bend = clamp(o.bend || 0), uid = "bk" + Math.floor(Math.random() * 1e9);
    var ux = (F0[0] - F1[0]) / 384.6, uy = (F0[1] - F1[1]) / 384.6, sx = ux * 26 * slip, sy = uy * 26 * slip;   // slip along the plane, up-dip
    var shake = o.shake ? o.shake * Math.sin(t * 40) * 3 : 0;
    function face(dx, dy, side) {   // the layered front face of one block side, clipped by the fault
      var s = "", th = (BY1 - BY0) / LAYERS.length;
      for (var i = 0; i < LAYERS.length; i++) {
        var y0 = BY0 + i * th, d = "";
        for (var x = BX0 - 40; x <= BX1 + 40; x += 10) {   // drag fold: layers bow near the fault as stress builds
          var dist = (x - (F0[0] + (F1[0] - F0[0]) * ((y0 - BY0) / (BY1 - BY0)))), g = Math.exp(-dist * dist / 9000);
          d += (d ? " L" : "M") + f(x) + " " + f(y0 + (side ? -1 : 1) * bend * 14 * g);
        }
        d += " L" + (BX1 + 40) + " " + (BY1 + 60) + " L" + (BX0 - 40) + " " + (BY1 + 60) + " Z";
        s += '<path d="' + d + '" fill="' + LAYERS[i] + '" stroke="' + INK + '" stroke-width="1.4"/>';
      }
      for (var h = 0; h < 14; h++) s += '<circle cx="' + f(BX0 + 20 + hashL(h) * 470) + '" cy="' + f(BY0 + 30 + hashL(h + 9) * 320) + '" r="' + f(2 + hashL(h + 4) * 3) + '" fill="' + INK + '" opacity=".25"/>';   // pebbles
      return '<g transform="translate(' + f(dx) + ' ' + f(dy) + ')">' + s + '</g>';
    }
    var leftPoly = pl([[BX0, BY0 - 80], [F0[0], BY0 - 80], [F0[0], BY0], [F1[0], BY1], [BX0, BY1]], true);
    var rightPoly = pl([[F0[0], BY0 - 80], [BX1, BY0 - 80], [BX1, BY1], [F1[0], BY1], [F0[0], BY0]], true);
    var s = '<clipPath id="' + uid + 'L"><path d="' + leftPoly + '"/></clipPath><clipPath id="' + uid + 'R"><path d="' + rightPoly + '"/></clipPath><clipPath id="' + uid + 'B"><rect x="' + BX0 + '" y="' + (BY0 - 200) + '" width="' + (BX1 - BX0) + '" height="' + (BY1 - BY0 + 200) + '"/></clipPath>';
    // top face (receding): sea on the left, the beach and town on the right
    var top = pl([[BX0, BY0], [BX0 + DX, BY0 + DY], [BX1 + DX, BY0 + DY], [BX1, BY0]], true), side = pl([[BX1, BY0], [BX1 + DX, BY0 + DY], [BX1 + DX, BY1 + DY], [BX1, BY1]], true);
    s += '<path d="' + side + '" fill="#8f7b58" stroke="' + INK + '" stroke-width="2"/><path d="' + side + '" fill="url(#hatch)"/>';
    s += '<path d="' + top + '" fill="' + LAND2 + '" stroke="' + INK + '" stroke-width="2"/>';
    var shore = 400;
    s += '<path d="' + pl([[BX0, BY0], [BX0 + DX, BY0 + DY], [shore + DX, BY0 + DY], [shore, BY0]], true) + '" fill="' + OCEAN + '" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var w = 0; w < 3; w++) { var wy = BY0 - 10 - w * 13, wx = BX0 + 18 + w * 21; s += '<path d="M' + f(wx + ((t * 30 + w * 40) % 40) - 20) + ' ' + f(wy) + ' q14 -6 28 0 t28 0" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>'; }
    // the front face: two blocks; the right one moves by the slip
    s += '<g clip-path="url(#' + uid + 'B)"><g clip-path="url(#' + uid + 'L)">' + face(0, 0, 0) + '</g><g transform="translate(' + f(sx + shake) + ' ' + f(sy) + ')"><g clip-path="url(#' + uid + 'R)">' + face(0, 0, 1) + '</g></g></g>';
    // the sea in the cut (a band over the left block, to the shore)
    s += '<path d="M' + BX0 + ' ' + BY0 + ' H' + shore + ' L' + (shore + 30) + ' ' + (BY0 + 2) + ' V' + (BY0 + 24) + ' H' + BX0 + ' Z" fill="' + SEA_SIDE + '" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>';
    // the fault plane
    s += '<path d="M' + f(F0[0]) + ' ' + f(F0[1]) + ' L' + f(F1[0]) + ' ' + f(F1[1]) + '" stroke="' + (o.faultHot ? ORANGE : INK) + '" stroke-width="' + (o.faultHot ? 4.5 : 3) + '" stroke-dasharray="' + (o.faultHot ? "0" : "12 6") + '"/>';
    s += '<path d="' + pl([[BX0, BY0], [BX1, BY0], [BX1, BY1], [BX0, BY1]], true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
    // a house on the beach side (Manhattan Beach)
    if (o.house !== false) s += LQ.house(470 + DX * .45 + sx * .6 + shake, BY0 + DY * .45 + sy * .4, .7, o.houseShake ? o.houseShake * Math.sin(t * 30) * 4 : 0);
    return s;
  };
  LQ.BLOCK = { x0: BX0, x1: BX1, y0: BY0, y1: BY1, f0: F0, f1: F1 };
  function hashL(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  // a small house (two storeys, pitched roof), base centre at (x, y); sway = sideways shake in px
  LQ.house = function (x, y, s, sway) {
    sway = sway || 0; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ') skewX(' + f(sway * .8) + ')">';
    g += '<rect x="-60" y="-90" width="120" height="90" fill="#f1e8d6" stroke="' + INK + '" stroke-width="2.4"/><path d="M-72 -88 L0 -146 L72 -88 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    g += '<rect x="-44" y="-74" width="28" height="26" fill="#b9c9cc" stroke="' + INK + '" stroke-width="1.8"/><rect x="16" y="-74" width="28" height="26" fill="#b9c9cc" stroke="' + INK + '" stroke-width="1.8"/><rect x="-14" y="-40" width="28" height="40" fill="#8f4f34" stroke="' + INK + '" stroke-width="1.8"/>';
    return g + '</g>';
  };

  // an airliner in side view (generic: white body, blue tail); nose to the left. x, y = centre; rot in deg (+ = nose up, it flies left)
  LQ.plane = function (x, y, s, rot, o) {
    o = o || {}; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">';
    g += '<path d="M60 -6 L96 -52 L112 -52 L104 -4 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';   // fin
    g += '<path d="M-110 4 Q-112 -12 -92 -16 L80 -16 Q104 -16 114 -6 L114 4 Q100 14 70 14 L-86 14 Q-108 14 -110 4 Z" fill="#f6f2ea" stroke="' + INK + '" stroke-width="2.2"/>';   // body
    g += '<path d="M-104 -6 Q-100 -12 -92 -12 L-86 -12 L-90 -4 Z" fill="#43586a" stroke="' + INK + '" stroke-width="1.2"/>';   // cockpit
    for (var w = 0; w < 12; w++) g += '<rect x="' + (-74 + w * 12) + '" y="-9" width="5" height="6" rx="1.5" fill="#43586a"/>';
    g += '<path d="M78 -6 L104 -4 L100 2 L80 2 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.4"/>';   // stabiliser
    g += '<path d="M-20 6 L30 6 L52 34 L36 34 Z" fill="#d8d3c6" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';   // wing
    g += '<rect x="-14" y="14" width="34" height="13" rx="6" fill="#c6c6c0" stroke="' + INK + '" stroke-width="1.8"/>';   // engine
    if (o.gear) g += '<path d="M-70 14 V30 M10 14 V32 M30 14 V32" stroke="' + INK + '" stroke-width="3"/><circle cx="-70" cy="33" r="4.5" fill="' + INK + '"/><circle cx="10" cy="35" r="5" fill="' + INK + '"/><circle cx="30" cy="35" r="5" fill="' + INK + '"/>';
    return g + '</g>';
  };

  // the control tower (the cab on a shaft), base at (x, y)
  LQ.tower = function (x, y, s, t) {
    var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">';
    g += '<path d="M-26 0 L-18 -260 L18 -260 L26 0 Z" fill="#e7dfcd" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 0 L-15 -260 L-5 -260 L-8 0 Z" fill="url(#hatch)"/>';
    g += '<path d="M-58 -262 L58 -262 L48 -300 L-48 -300 Z" fill="#e7dfcd" stroke="' + INK + '" stroke-width="2.4"/>';
    g += '<path d="M-48 -300 L48 -300 L56 -350 L-56 -350 Z" fill="#6f8ea2" stroke="' + INK + '" stroke-width="2.4"/>';
    for (var i = -2; i <= 2; i++) g += '<path d="M' + (i * 22) + ' -300 L' + (i * 25) + ' -350" stroke="' + INK + '" stroke-width="1.6"/>';
    g += '<path d="M-62 -350 L62 -350 L50 -366 L-50 -366 Z" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -366 V-392" stroke="' + INK + '" stroke-width="2.4"/>';
    g += '<circle cx="0" cy="-394" r="4" fill="' + (Math.sin((t || 0) * 4) > 0 ? ORANGE : "#e9b949") + '" stroke="' + INK + '"/>';
    return g + '</g>';
  };

  // a headset on a front-view head (joints.head centre hc, person scale s)
  LQ.headset = function (hc, s) {
    var r = 30 * s, x = hc[0], y = hc[1];
    return '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + f(r) + ' ' + f(r * 1.12) + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="' + f(5 * s) + '" fill="none"/>' +
      '<rect x="' + f(x - r - 7 * s) + '" y="' + f(y - 9 * s) + '" width="' + f(12 * s) + '" height="' + f(22 * s) + '" rx="' + f(4 * s) + '" fill="#3a3d42" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="' + f(x + r - 5 * s) + '" y="' + f(y - 9 * s) + '" width="' + f(12 * s) + '" height="' + f(22 * s) + '" rx="' + f(4 * s) + '" fill="#3a3d42" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M' + f(x - r) + ' ' + f(y + 10 * s) + ' Q' + f(x - r + 4 * s) + ' ' + f(y + 34 * s) + ' ' + f(x - 8 * s) + ' ' + f(y + 34 * s) + '" stroke="' + INK + '" stroke-width="' + f(3 * s) + '" fill="none"/><circle cx="' + f(x - 7 * s) + '" cy="' + f(y + 34 * s) + '" r="' + f(4 * s) + '" fill="#3a3d42"/>';
  };

  // the airport terminal inside: a ceiling grid of tiles (some falling) and a glass wall (cracking). k: 0..1 the damage
  LQ.terminal = function (t, k) {
    var s = '<rect x="-50" y="-50" width="740" height="890" fill="#e9e3d3"/>';
    // glass wall with the apron and a jet tail outside
    s += '<rect x="40" y="250" width="560" height="330" fill="#cfdde2" stroke="' + INK + '" stroke-width="2.4"/>';
    s += '<path d="M40 500 H600 V580 H40 Z" fill="#c9c3b2"/>' + LQ.plane(420, 470, .9, 0, { gear: true });
    for (var m = 0; m <= 4; m++) s += '<path d="M' + (40 + m * 140) + ' 250 V580" stroke="' + INK + '" stroke-width="5"/>';
    s += '<path d="M40 410 H600" stroke="' + INK + '" stroke-width="3"/>';
    if (k > .3) {   // the cracks spread across one pane
      var c = clamp((k - .3) / .5), cx = 250, cy = 330, d = "";
      [[-60, -70], [70, -60], [80, 40], [-40, 70], [-75, 10], [20, 80]].forEach(function (p, i) { d += "M" + cx + " " + cy + " L" + f(cx + p[0] * c * .55) + " " + f(cy + p[1] * c * .55) + " L" + f(cx + p[0] * c) + " " + f(cy + p[1] * c) + " "; });
      s += '<path d="' + d + '" stroke="#fff" stroke-width="4" fill="none"/><path d="' + d + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
      for (var g = 0; g < 9; g++) { var u = clamp(c * 1.4 - g * .06), gx = cx - 40 + hashL(g) * 90, gy = 410 + u * 160; if (u > 0) s += '<path d="M' + f(gx) + ' ' + f(gy) + ' l10 4 l-4 9 Z" fill="#e6f0f2" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(1 - u * .3) + '"/>'; }
    }
    // the ceiling: tiles in a metal grid; three of them drop and turn
    s += '<path d="M-50 60 L690 60 L690 200 L-50 200 Z" fill="#f3efe5" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = -1; i <= 8; i++) s += '<path d="M' + (i * 90 + 20) + ' 60 L' + (i * 104 - 20) + ' 200" stroke="' + INK + '" stroke-width="2"/>';
    for (var j = 0; j <= 3; j++) s += '<path d="M-50 ' + (60 + j * 46.6) + ' H690" stroke="' + INK + '" stroke-width="2"/>';
    [[140, 106, 0], [380, 153, .15], [540, 106, .3]].forEach(function (q) {
      var u = clamp((k - q[2]) / .55), fall = u * u * 520;
      s += '<path d="M' + (q[0] - 44) + ' ' + (q[1] - 22) + ' h88 v44 h-88 Z" fill="#3a3530" opacity="' + f(clamp(u * 3)) + '"/>';   // the dark hole it leaves
      if (u > 0) s += '<g transform="translate(' + f(q[0]) + ' ' + f(q[1] + fall) + ') rotate(' + f(u * (q[2] ? -70 : 80)) + ')"><rect x="-42" y="-20" width="84" height="40" fill="#f6f2ea" stroke="' + INK + '" stroke-width="2"/><path d="M-30 -8 h20 M5 6 h22" stroke="' + MUTE + '" stroke-width="1.4"/></g>';
    });
    // the floor and a row of seats
    s += '<path d="M-50 580 H690 V840 H-50 Z" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>';
    for (var q = 0; q < 5; q++) s += '<rect x="' + (70 + q * 66) + '" y="640" width="56" height="44" rx="6" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="' + (70 + q * 66) + '" y="610" width="56" height="34" rx="6" fill="#5d84a0" stroke="' + INK + '" stroke-width="2"/>';
    return s;
  };

  // the runway in side view, with the inspection truck
  LQ.runway = function (t, o) {
    o = o || {}; var s = '<path d="M-200 600 H900 V900 H-200 Z" fill="#a7ad6c" stroke="' + INK + '" stroke-width="2"/><path d="M-200 600 H900 V640 H-200 Z" fill="#8a8a84" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0; i < 12; i++) s += '<rect x="' + (-180 + i * 100) + '" y="617" width="50" height="6" fill="#fbf8f1"/>';
    if (o.crack) s += '<path d="M330 600 l10 10 l-8 8 l12 10 l-6 12" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
    if (o.truck != null) {   // the check: a pick-up with a flashing light drives the runway
      var x = o.truck; s += '<g transform="translate(' + f(x) + ' 600)"><rect x="-40" y="-30" width="80" height="22" rx="4" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/><path d="M-10 -30 L0 -48 H30 L40 -30 Z" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/><path d="M4 -44 H26 L33 -32 H4 Z" fill="#b9c9cc" stroke="' + INK + '" stroke-width="1.4"/>' +
        '<rect x="8" y="-54" width="14" height="6" fill="' + (Math.sin(t * 9) > 0 ? ORANGE : "#e9b949") + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="-22" cy="-6" r="9" fill="' + INK + '"/><circle cx="24" cy="-6" r="9" fill="' + INK + '"/></g>';
    }
    return s;
  };

  // a mini seismograph trace (t-driven): amplitude a, scrolling
  LQ.seismo = function (x, y, w, a, t, col) {
    var d = ""; for (var i = 0; i <= w; i += 3) { var u = i / w, env = Math.exp(-Math.pow((u - .55) * 4, 2)), v = Math.sin(i * .9 + t * 14) * Math.sin(i * .23 + t * 3) * a * env; d += (i ? " L" : "M") + f(x + i) + " " + f(y + v); }
    return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="2.4" fill="none" stroke-linejoin="round"/>';
  };

  // the energy squares: a square of area ∝ energy (side ∝ √E)
  LQ.esq = function (x, y, side, fill, labelTxt, sz) {
    return '<rect x="' + f(x) + '" y="' + f(y - side) + '" width="' + f(side) + '" height="' + f(side) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + (labelTxt ? T(labelTxt, x + side / 2, y + (sz || 22) * 1.2, sz || 22, INK, 800) : "");
  };

  // a rug shoved against a wall (the analogy): k 0..1 how far it is pushed
  LQ.rug = function (k, t) {
    k = clamp(k); var L = 150 - 34 * k, x0 = -70 + 34 * k, d = "M" + f(x0) + " 30";
    for (var i = 0; i <= 40; i++) { var u = i / 40, x = x0 + L * u, y = 30 - Math.max(0, Math.sin(u * Math.PI * 3)) * 22 * k * Math.sin(u * Math.PI); d += " L" + f(x) + " " + f(y); }
    return '<path d="M-80 42 H80" stroke="' + INK + '" stroke-width="2"/><rect x="66" y="-60" width="14" height="102" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/><path d="' + d + '" stroke="' + ORANGE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      (k < 1 ? '<path d="M-80 18 l18 0 m-6 -6 l6 6 l-6 6" stroke="' + INK + '" stroke-width="3" fill="none"/>' : "");
  };
  // a ruler bent between two hands' worth of push, then slipping (the analogy): k 0..1 bend, snap 0..1
  LQ.ruler = function (k, snap) {
    var b = (1 - clamp(snap)) * k * 36 - clamp(snap) * 10 * Math.sin(snap * 20) * (1 - snap), d = "";
    for (var i = 0; i <= 20; i++) { var u = i / 20; d += (i ? " L" : "M") + f(-62 + 124 * u) + " " + f(-Math.sin(u * Math.PI) * b); }
    return '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#e9b949" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<path d="M-82 0 l14 0 m-5 -5 l5 5 l-5 5 M82 0 l-14 0 m5 -5 l-5 5 l5 5" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>';
  };
  // a fingernail (the analogy for 2 inches a year): a fingertip with the nail growing
  LQ.nail = function (k) {
    return '<path d="M-26 50 V-6 Q-26 -40 0 -40 Q26 -40 26 -6 V50" fill="#e0a98a" stroke="' + INK + '" stroke-width="2.4"/><path d="M-17 4 V-20 Q-17 ' + f(-34 - 8 * k) + ' 0 ' + f(-34 - 8 * k) + ' Q17 ' + f(-34 - 8 * k) + ' 17 -20 V4 Z" fill="#f4d9c9" stroke="' + INK + '" stroke-width="2"/><path d="M-17 ' + f(-26 - 8 * k) + ' Q0 ' + f(-30 - 8 * k) + ' 17 ' + f(-26 - 8 * k) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  };
  window.LQ = LQ;
})();
