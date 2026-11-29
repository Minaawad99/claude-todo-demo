/* «زلزال لوس أنجلوس» (Egyptian version) — the episode's own drawings (window.EG), more detailed than the English cut and
   drawn differently: the Earth cut open (crust, mantle currents, outer and inner core), the plate boundaries with the
   geologist's symbols, the San Andreas from the air as a block (from the real Carrizo Plain photo: the trench, the
   wrinkled hills on one side, the plain on the other, Wallace Creek pushed 130 m along the fault), Southern California
   with the Big Bend and the mountains it squeezes up, a cross-section under Santa Monica Bay (the sea, the shore with
   the Manhattan Beach pier and its round house, the layers, the fault band, the focus and the epicentre, P and S waves),
   a drum seismograph, and energy cubes. Shared pieces (the coast map, the plane, the tower, the person kit) come from
   ../../la-quake/sketch/draw.js (LQ) and the shared kits. Sources: refs/SOURCES.md. */
(function () {
  var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#8f8576";
  function f(n) { return (+n).toFixed(1); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function pl(pts, close) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (close ? " Z" : ""); }
  function hs(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function Ta(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + text + '</text>'; }
  function Tn(text, x, y, sz, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + text + '</text>'; }
  var EG = {}, UID = 0;

  // ── the Earth cut open: a wedge removed shows the layers (radii to scale-ish: crust exaggerated so it shows) ──
  EG.earthCut = function (cx, cy, r, t, o) {
    o = o || {}; var id = "ec" + (++UID), s = globe(cx, cy, r, -100, 25);
    var a0 = -10 * Math.PI / 180, a1 = 80 * Math.PI / 180;   // the wedge: from 10° above the horizontal right, round to straight down
    var wedge = "M" + f(cx) + " " + f(cy) + " L" + f(cx + Math.cos(a0) * (r + 8)) + " " + f(cy + Math.sin(a0) * (r + 8)) + " A" + f(r + 8) + " " + f(r + 8) + " 0 0 1 " + f(cx + Math.cos(a1) * (r + 8)) + " " + f(cy + Math.sin(a1) * (r + 8)) + " Z";
    s += '<clipPath id="' + id + '"><path d="' + wedge + '"/></clipPath><g clip-path="url(#' + id + ')">';
    var L = [[1, "#9a8a6a"], [.955, "#c9703f"], [.55, "#e0a24a"], [.19, "#f3d27a"]];   // crust, mantle, outer core, inner core
    L.forEach(function (q) { s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * q[0]) + '" fill="' + q[1] + '" stroke="' + INK + '" stroke-width="2"/>'; });
    // mantle currents: slow loops that turn (convection)
    for (var i = 0; i < 3; i++) {
      var am = a0 + (i + .5) * (a1 - a0) / 3, rr = r * .75, x = cx + Math.cos(am) * rr, y = cy + Math.sin(am) * rr, ph = t * .9 + i * 2;
      s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * .14) + '" ry="' + f(r * .085) + '" transform="rotate(' + f(am * 180 / Math.PI + 90) + ' ' + f(x) + ' ' + f(y) + ')" fill="none" stroke="#7a3518" stroke-width="2.2" stroke-dasharray="10 8" stroke-dashoffset="' + f(-ph * 12) + '"/>';
    }
    s += '<path d="' + wedge + '" fill="url(#hatch)" opacity=".5"/></g>';
    s += '<path d="M' + f(cx + Math.cos(a0) * r) + ' ' + f(cy + Math.sin(a0) * r) + ' L' + f(cx) + ' ' + f(cy) + ' L' + f(cx + Math.cos(a1) * r) + ' ' + f(cy + Math.sin(a1) * r) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>';
    if (o.labels) {
      var k = o.labels, lx = cx + r * .2;
      var pts = [[.975, "القشرة", ORANGE], [.75, "صخر سخن", INK], [.37, "اللب الخارجي", INK], [.08, "اللب الداخلي", INK]];
      pts.forEach(function (q, j) { var a = (40 - j * 6) * Math.PI / 180, px = cx + Math.cos(a) * r * q[0], py = cy + Math.sin(a) * r * q[0]; s += label(px, py, cx + r * 1.12, cy - r * .35 + j * 62, q[1], q[2], clamp(k * 4 - j), 24); });
    }
    return s;
  };

  // ── boundary symbols on a projected line: teeth (one plate dives under), half-arrows (sliding past), double lines (spreading) ──
  EG.teeth = function (pts, side, col) {   // triangles on the overriding side
    var s = '<path d="' + pl(pts) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>';
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * side, ny = dx / L * side;
      s += '<path d="M' + f(mx - dx / L * 9) + ' ' + f(my - dy / L * 9) + ' L' + f(mx + nx * 14) + ' ' + f(my + ny * 14) + ' L' + f(mx + dx / L * 9) + ' ' + f(my + dy / L * 9) + ' Z" fill="' + (col || INK) + '"/>';
    }
    return s;
  };
  EG.halfArrows = function (p, ang, t, col) {   // two half-arrows pointing opposite ways along the fault at p (right-lateral)
    var c = Math.cos(ang), sn = Math.sin(ang), nx = -sn, ny = c, o = 6 * Math.sin(t * 2.4), s = "";
    [[1, 14], [-1, -14]].forEach(function (q) {
      var bx = p[0] + nx * q[1] + c * o * q[0], by = p[1] + ny * q[1] + sn * o * q[0], ex = bx + c * 36 * q[0], ey = by + sn * 36 * q[0];
      s += '<path d="M' + f(bx - c * 36 * q[0]) + ' ' + f(by - sn * 36 * q[0]) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(ex - c * 14 * q[0] + nx * 10 * Math.sign(q[1])) + ' ' + f(ey - sn * 14 * q[0] + ny * 10 * Math.sign(q[1])) + '" stroke="' + (col || ORANGE) + '" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    });
    return s;
  };

  // ── the San Andreas from the air, as a block (from the Carrizo Plain photo and USGS's Wallace Creek) ──
  // front face x 40..600 at y 470..700; the top recedes by (DX, DY). The fault runs straight back from (320, 470).
  // slip 0..1: how far the right-hand block has moved (Wallace Creek's 130 m jog grows with it)
  var SX0 = 40, SX1 = 600, SY0 = 470, SY1 = 700, SDX = 120, SDY = -230, SF = 320;
  EG.SA = { f0: [SF, SY0], f1: [SF + SDX, SY0 + SDY] };
  EG.strikeSlip = function (t, o) {
    o = o || {}; var slip = o.slip == null ? 1 : o.slip, s = "", u = (1 - .0) * slip;
    function P(x, d) { return [x + SDX * d, SY0 + SDY * d]; }   // a point on the top face: x along the front, d 0..1 back
    // the right side of the block (end face) and the front face with layers
    s += '<path d="' + pl([[SX1, SY0], P(SX1, 1), [SX1 + SDX, SY1 + SDY], [SX1, SY1]], true) + '" fill="#a48c62" stroke="' + INK + '" stroke-width="2"/><path d="' + pl([[SX1, SY0], P(SX1, 1), [SX1 + SDX, SY1 + SDY], [SX1, SY1]], true) + '" fill="url(#hatch)"/>';
    var bands = ["#c9b07a", "#b89a66", "#a48a5c", "#8f7b58"], th = (SY1 - SY0) / bands.length;
    bands.forEach(function (c, i) { s += '<rect x="' + SX0 + '" y="' + f(SY0 + i * th) + '" width="' + (SX1 - SX0) + '" height="' + f(th) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1.3"/>'; });
    for (var i = 0; i < 16; i++) s += '<circle cx="' + f(SX0 + 15 + hs(i) * 540) + '" cy="' + f(SY0 + 12 + hs(i + 5) * 210) + '" r="' + f(2 + hs(i + 2) * 3) + '" fill="' + INK + '" opacity=".22"/>';
    s += '<path d="M' + SF + ' ' + SY0 + ' V' + SY1 + '" stroke="' + INK + '" stroke-width="3.5"/><path d="M' + (SF - 4) + ' ' + SY0 + ' V' + SY1 + '" stroke="' + INK + '" stroke-width="1" stroke-dasharray="6 6"/>';   // the fault on the cut: vertical
    // the top: the plain on the left (Pacific side), the wrinkled hills on the right
    s += '<path d="' + pl([[SX0, SY0], P(SX0, 1), P(SF, 1), [SF, SY0]], true) + '" fill="#b9b07a" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="' + pl([[SF, SY0], P(SF, 1), P(SX1, 1), [SX1, SY0]], true) + '" fill="#d9c08c" stroke="' + INK + '" stroke-width="2"/>';
    for (var r = 0; r < 9; r++) {   // the hills: ridge lines running away from the fault, like the photo
      var d = .06 + r * .105, a = P(SF + 8, d), b = P(SX1 - 4, d + .02), mid = P((SF + SX1) / 2, d + .01);
      s += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' Q' + f(mid[0]) + ' ' + f(mid[1] - 14) + ' ' + f(b[0]) + ' ' + f(b[1]) + '" stroke="#8a6a3e" stroke-width="2" fill="none"/>';
      s += '<path d="M' + f(a[0]) + ' ' + f(a[1] + 8) + ' Q' + f(mid[0]) + ' ' + f(mid[1] - 4) + ' ' + f(b[0]) + ' ' + f(b[1] + 8) + '" stroke="#8a6a3e" stroke-width="1" fill="none" opacity=".5"/>';
    }
    for (var g = 0; g < 26; g++) { var q = P(SX0 + 10 + hs(g + 30) * (SF - SX0 - 20), hs(g + 40)); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="1.8" fill="#6f7a3e" opacity=".6"/>'; }   // shrubs on the plain
    // the fault trench along the top
    var f0 = P(SF, 0), f1 = P(SF, 1);
    s += '<path d="M' + f(f0[0]) + ' ' + f(f0[1]) + ' L' + f(f1[0]) + ' ' + f(f1[1]) + '" stroke="#5a4a32" stroke-width="7" stroke-linecap="round"/><path d="M' + f(f0[0]) + ' ' + f(f0[1]) + ' L' + f(f1[0]) + ' ' + f(f1[1]) + '" stroke="' + (o.hot ? ORANGE : "#7d6a4a") + '" stroke-width="3" stroke-linecap="round"/>';
    // Wallace Creek: comes down the hills from the right, runs along the fault for the offset, then out across the plain
    var dC = .42, off = .2 * slip, c1 = P(SX1 - 20, dC + off - .05), c2 = P(SF + 30, dC + off), c3 = P(SF + 4, dC + off), c4 = P(SF - 4, dC), c5 = P(SF - 60, dC - .01), c6 = P(SX0 + 20, dC - .06);
    var creek = "M" + f(c1[0]) + " " + f(c1[1]) + " Q" + f((c1[0] + c2[0]) / 2) + " " + f((c1[1] + c2[1]) / 2 - 10) + " " + f(c2[0]) + " " + f(c2[1]) + " L" + f(c3[0]) + " " + f(c3[1]) + " L" + f(c4[0]) + " " + f(c4[1]) + " L" + f(c5[0]) + " " + f(c5[1]) + " Q" + f((c5[0] + c6[0]) / 2) + " " + f((c5[1] + c6[1]) / 2 + 8) + " " + f(c6[0]) + " " + f(c6[1]);
    s += '<path d="' + creek + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + creek + '" stroke="#7fa3b8" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    if (o.measure && slip > .2) { var m0 = P(SF + 20, dC), m1 = P(SF + 20, dC + off); s += draw("M" + f(m0[0]) + " " + f(m0[1]) + " L" + f(m1[0]) + " " + f(m1[1]), o.measure, ORANGE, 3) + (o.measure > .8 ? Tn("130 m", m1[0] + 26, (m0[1] + m1[1]) / 2 + 6, 24, ORANGE, "start") : ""); }
    if (o.arrows) s += EG.halfArrows(P(SF, .75), Math.atan2(SDY, SDX), t);
    return s;
  };

  // ── Southern California: the San Andreas, its Big Bend and the mountains it squeezes up (on a zoomed globe) ──
  var SAF2 = [[32.4, -115.5], [33.35, -115.75], [33.95, -116.6], [34.3, -117.45], [34.55, -118.1], [34.8, -118.85], [35.2, -119.45], [35.9, -120.4], [36.6, -121.2]];
  var RANGES = [[[34.33, -118.35], [34.3, -117.9], [34.25, -117.6]], [[34.1, -118.95], [34.08, -118.7], [34.1, -118.5]], [[34.2, -117.2], [34.15, -116.9], [34.1, -116.6]], [[34.55, -119.6], [34.5, -119.2], [34.45, -118.95]]];
  EG.socal = function (cx, cy, r, t, o) {
    o = o || {}; var lon = -118.4, lat = 34.4, s = globe(cx, cy, r, lon, lat), g = GEO.globe(cx, cy, r, lon, lat), P = function (q) { return g.project([q[1], q[0]]); };
    RANGES.forEach(function (rg) { var p = rg.map(P); s += '<path d="' + pl(p) + '" stroke="#7a6a3e" stroke-width="22" stroke-linecap="round" fill="none" opacity=".55"/>'; for (var i = 0; i < 6; i++) { var k = i / 5, a = p[0], b = p[p.length - 1], x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k); s += '<path d="M' + f(x - 10) + ' ' + f(y + 6) + ' L' + f(x) + ' ' + f(y - 9) + ' L' + f(x + 10) + ' ' + f(y + 6) + '" stroke="' + INK + '" stroke-width="2" fill="none"/>'; } });
    var sp = SAF2.map(P); s += '<path d="' + pl(sp) + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="' + pl(sp) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
    var la = P([34.05, -118.25]); s += C(la[0], la[1], 9, INK, 2) + C(la[0], la[1], 3.5, "#fff", 0);
    if (o.bend) { var b = P([34.75, -118.75]); s += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(70 + 5 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7"/>'; }
    if (o.squeeze) { var k = clamp(o.squeeze), w = 6 * Math.sin(t * 4); s += arrow(la[0] - 20, la[1] + 150 + w, la[0] - 10, la[1] + 40, ORANGE, 8, k) + arrow(la[0] + 30, la[1] - 170 - w, la[0] + 15, la[1] - 50, ORANGE, 8, k); }
    return { svg: s, P: P };
  };

  // ── the cross-section under Santa Monica Bay (looking north): 25 px = 1 km, the surface at y 300 ──
  // sea x < 520 (the seafloor slopes up to the beach), Manhattan Beach on the right with the pier; the fault band from
  // (250, 300) down to (430, 760). The hanging wall (right) rides up it by slip 0..1. Focus at 12 km, epicentre above it.
  var KM = 25, SY = 300, F0 = [250, SY], F1 = [430, 760], SHORE = 520;
  var FT = (SY + 12 * KM - SY) / (F1[1] - F0[1]); EG.FOCUS = [lerp(F0[0], F1[0], FT), lerp(F0[1], F1[1], FT)]; EG.EPIC = [EG.FOCUS[0], SY];
  EG.section = function (t, o) {
    o = o || {}; var slip = clamp(o.slip || 0), bend = clamp(o.bend || 0), id = "xs" + (++UID);
    var ux = (F0[0] - F1[0]) / Math.hypot(F1[0] - F0[0], F1[1] - F0[1]), uy = (F0[1] - F1[1]) / Math.hypot(F1[0] - F0[0], F1[1] - F0[1]), sx = ux * 22 * slip, sy = uy * 22 * slip;
    var layers = [["#d6c296", 40], ["#c2a873", 55], ["#ab915f", 70], ["#977f55", 80], ["#b7a59a", 220]];   // sands, silts, shales, sandstone, then the old hard rock (hatched)
    function ground(side) {
      var s = "", y0 = SY;
      layers.forEach(function (q, i) {
        var d = "";
        for (var x = -40; x <= 700; x += 10) { var fx = lerp(F0[0], F1[0], (y0 - SY) / (F1[1] - F0[1])), dist = x - fx, g = Math.exp(-dist * dist / 7000); d += (d ? " L" : "M") + f(x) + " " + f(y0 + (side ? -1 : 1) * bend * 16 * g); }
        s += '<path d="' + d + ' L700 900 L-40 900 Z" fill="' + q[0] + '" stroke="' + INK + '" stroke-width="1.4"/>'; y0 += q[1];
      });
      s += '<path d="M-40 ' + (SY + 245) + ' H700 V900 H-40 Z" fill="url(#hatch)"/>';
      for (var i = 0; i < 22; i++) s += '<circle cx="' + f(hs(i) * 640) + '" cy="' + f(SY + 10 + hs(i + 3) * 230) + '" r="' + f(1.5 + hs(i + 6) * 2.5) + '" fill="' + INK + '" opacity=".25"/>';
      return s;
    }
    var left = pl([[-40, 0], [F0[0], 0], F0, F1, [F1[0], 900], [-40, 900]], true), right = pl([[F0[0], 0], [700, 0], [700, 900], [F1[0], 900], F1, F0], true);
    var s = '<clipPath id="' + id + 'L"><path d="' + left + '"/></clipPath><clipPath id="' + id + 'R"><path d="' + right + '"/></clipPath><clipPath id="' + id + 'B"><rect x="-40" y="' + SY + '" width="740" height="600"/></clipPath>';
    s += '<g clip-path="url(#' + id + 'B)"><g clip-path="url(#' + id + 'L)">' + ground(0) + '</g><g transform="translate(' + f(sx) + ' ' + f(sy) + ')"><g clip-path="url(#' + id + 'R)">' + ground(1) + '</g></g></g>';
    // the fault band
    s += '<path d="M' + f(F0[0]) + ' ' + f(F0[1]) + ' L' + f(F1[0]) + ' ' + f(F1[1]) + '" stroke="' + (o.hot ? ORANGE : INK) + '" stroke-width="' + (o.hot ? 6 : 4) + '"' + (o.hot ? "" : ' stroke-dasharray="14 7"') + '/>';
    // the sea: water over the seafloor, which climbs to the beach
    var bed = [[-40, SY + 46], [150, SY + 40], [330, SY + 28], [450, SY + 14], [SHORE, SY]];
    s += '<path d="M-40 ' + (SY - 6) + ' H' + SHORE + ' L' + pl(bed.slice().reverse()).slice(1) + ' Z" fill="#6f8ea2" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="' + pl(bed) + ' L' + SHORE + ' ' + (SY + 60) + ' L-40 ' + (SY + 60) + ' Z" fill="none"/>';
    for (var w = 0; w < 6; w++) { var wx = -30 + w * 92 + ((t * 26) % 92); s += '<path d="M' + f(wx) + ' ' + (SY - 6) + ' q12 -8 24 0 t24 0" stroke="#d6e0df" stroke-width="2.2" fill="none"/>'; }
    // the land: beach, the Strand, houses climbing the hill
    s += '<path d="M' + SHORE + ' ' + SY + ' L700 ' + (SY - 30) + ' L700 ' + (SY + 10) + ' Z" fill="#e6d3a3" stroke="' + INK + '" stroke-width="1.6"/>';
    [[560, -6, .34], [600, -14, .38], [640, -22, .36], [680, -28, .4]].forEach(function (h, i) { s += LQ.house(h[0] + (o.shake ? o.shake * Math.sin(t * 30 + i) * 3 : 0), SY + h[1], h[2], o.shake ? o.shake * Math.sin(t * 30 + i) * 4 : 0); });
    // the Manhattan Beach pier: deck on pilings out over the water, the round house at the end
    s += '<path d="M' + (SHORE + 6) + ' ' + (SY - 12) + ' H360" stroke="' + INK + '" stroke-width="6"/><path d="M' + (SHORE + 6) + ' ' + (SY - 12) + ' H360" stroke="#efe6cf" stroke-width="3"/>';
    for (var pp = 372; pp < SHORE; pp += 18) s += '<path d="M' + pp + ' ' + (SY - 10) + ' V' + (SY + 30) + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="344" y="' + (SY - 34) + '" width="30" height="22" fill="#e8dcc0" stroke="' + INK + '" stroke-width="2"/><path d="M340 ' + (SY - 34) + ' Q359 ' + (SY - 54) + ' 378 ' + (SY - 34) + ' Z" fill="#4a6f8a" stroke="' + INK + '" stroke-width="2"/>';
    if (o.labels) { s += label(150, SY + 20, 90, SY - 70, "البحر", BLUE, o.labels, 20) + label(359, SY - 40, 300, SY - 110, "رصيف مانهاتن بيتش", OLIVE, o.labels, 18); }
    if (o.walls) { s += Ta("الكتلة اللي فوق", 560, 560, 20, INK, 800) + Ta("الكتلة اللي تحت", 120, 700, 20, INK, 800); }
    return s;
  };
  // the focus (البؤرة) and the epicentre (المركز), with the dashed line between them
  EG.focus = function (t, k, kEpi) {
    var F = EG.FOCUS, E = EG.EPIC, s = "";
    if (kEpi > 0) s += draw("M" + f(E[0]) + " " + f(E[1]) + " L" + f(F[0]) + " " + f(F[1]), kEpi, INK, 2.4, ' stroke-dasharray="8 6"') + G("translate(" + f(E[0]) + " " + f(E[1] - 10) + ") scale(" + f(pop(kEpi)) + ")", '<path d="M0 0 L-12 -22 L12 -22 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>');
    if (k > 0) s += G("translate(" + f(F[0]) + " " + f(F[1]) + ") scale(" + f(pop(k)) + ")", LQ.star(0, 0, 20));
    return s;
  };
  // P waves: rings with ticks (squeeze–stretch), fast; S waves: wavy rings (side to side), slower. Clipped under the surface.
  EG.waves = function (t, kP, kS, o) {
    o = o || {}; var F = EG.FOCUS, s = '<clipPath id="wv' + (++UID) + '"><rect x="-200" y="' + SY + '" width="1100" height="700"/></clipPath><g clip-path="url(#wv' + UID + ')">';
    for (var i = 0; i < 3; i++) {
      var uP = ((t * .7) + i / 3) % 1, rP = 20 + uP * 430 * kP;
      if (kP > 0) { s += '<circle cx="' + f(F[0]) + '" cy="' + f(F[1]) + '" r="' + f(rP) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - uP) + '"/>'; for (var a = 0; a < 24; a++) { var an = a / 24 * Math.PI * 2; s += '<path d="M' + f(F[0] + Math.cos(an) * (rP - 6)) + ' ' + f(F[1] + Math.sin(an) * (rP - 6)) + ' L' + f(F[0] + Math.cos(an) * (rP + 6)) + ' ' + f(F[1] + Math.sin(an) * (rP + 6)) + '" stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(1 - uP) + '"/>'; } }
      var uS = ((t * .45) + i / 3) % 1, rS = 20 + uS * 300 * kS;
      if (kS > 0) { var d = ""; for (var b = 0; b <= 120; b++) { var an2 = b / 120 * Math.PI * 2, rr = rS + 7 * Math.sin(an2 * 18 + t * 6); d += (b ? " L" : "M") + f(F[0] + Math.cos(an2) * rr) + " " + f(F[1] + Math.sin(an2) * rr); } s += '<path d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="3" opacity="' + f(1 - uS) + '"/>'; }
    }
    return s + '</g>';
  };

  // ── a drum seismograph: the drum turns, the heavy pen arm stays still while the ground (and the base) shakes ──
  EG.seismograph = function (cx, cy, t, amp) {
    var sh = amp * Math.sin(t * 22) * 4, s = '<g transform="translate(' + f(cx + sh) + ' ' + f(cy) + ')">';
    s += '<rect x="-230" y="90" width="460" height="34" fill="#8f7b58" stroke="' + INK + '" stroke-width="2.4"/><rect x="-230" y="90" width="460" height="34" fill="url(#hatch)"/>';
    s += '<rect x="-200" y="-150" width="22" height="240" fill="#6d6a64" stroke="' + INK + '" stroke-width="2"/><rect x="178" y="-60" width="18" height="150" fill="#6d6a64" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="M-60 -10 L-60 70 M140 -10 L140 70" stroke="' + INK + '" stroke-width="5"/>';
    // the drum
    s += '<rect x="-90" y="-60" width="260" height="110" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="-90" cy="-5" rx="16" ry="55" fill="#e6dfcc" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="170" cy="-5" rx="16" ry="55" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>';
    for (var l = 0; l < 5; l++) { var y = -42 + l * 20, d = ""; for (var x = -80; x <= 160; x += 4) { var q = (x + t * 40) * .09, v = l === 2 ? amp * Math.sin(q * 3.1) * Math.sin(q * .7) * 16 * Math.exp(-Math.pow((x - 60) / 70, 2)) : Math.sin(q * 2.2 + l) * .8; d += (x === -80 ? "M" : " L") + f(x) + " " + f(y + v); } s += '<path d="' + d + '" stroke="' + (l === 2 ? INK : "#b3a995") + '" stroke-width="' + (l === 2 ? 2 : 1.2) + '" fill="none"/>'; }
    for (var r = 0; r < 6; r++) { var rx = -80 + ((r * 44 + t * 40) % 250); s += '<path d="M' + f(rx) + ' -60 V50" stroke="#d6cbb2" stroke-width="1"/>'; }
    s += '</g>';
    // the arm with its heavy mass hangs still (that's the trick), its pen on the middle line
    s += '<path d="M' + f(cx - 189) + ' ' + f(cy - 120) + ' L' + f(cx + 60) + ' ' + f(cy - 18) + '" stroke="' + INK + '" stroke-width="5"/><circle cx="' + f(cx - 120) + '" cy="' + f(cy - 92) + '" r="30" fill="#4a4740" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + f(cx + 60) + '" cy="' + f(cy - 18) + '" r="5" fill="' + ORANGE + '"/>';
    return s;
  };

  // ── an isometric energy cube (volume = energy, so the side grows as the cube root) ──
  EG.cube = function (x, y, a, top, side, front) {
    var dx = a * .5, dy = a * .3;
    return '<path d="' + pl([[x, y], [x + a, y], [x + a + dx, y - dy], [x + dx, y - dy]], true) + '" fill="' + top + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="' + pl([[x + a, y], [x + a + dx, y - dy], [x + a + dx, y - dy + a], [x + a, y + a]], true) + '" fill="' + side + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(a) + '" height="' + f(a) + '" fill="' + front + '" stroke="' + INK + '" stroke-width="2"/>';
  };

  // ── two hands rubbing past each other (the analogy for plates sliding side by side) ──
  EG.hands = function (t) {   // palm against palm, one sliding right, one sliding left
    var o = 12 * Math.sin(t * 5), s = "";
    s += PERSON.hand([-62 + o, -12], 0, "flat", 1, 1.55) + PERSON.hand([62 - o, 12], Math.PI, "flat", 1, 1.55);
    for (var i = 0; i < 3; i++) s += '<path d="M' + f(-30 + i * 30) + ' ' + f(-44 - 6 * Math.abs(Math.sin(t * 5 + i))) + ' q6 -8 0 -16" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return s;
  };
  window.EG = EG;
})();
