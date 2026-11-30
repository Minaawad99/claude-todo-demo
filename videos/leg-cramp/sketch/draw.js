/* «شدّة السمانة» — the episode's drawings (CR.*). Real shapes after the anatomy references in refs/SOURCES.md:
   the calf seen from the side, lying in bed (knee to the left, shin up, calf belly down, foot at the right):
   tibia, gastrocnemius belly with its fibres, the Achilles tendon to the heel bone, the tibial nerve with its branch into
   the muscle, a muscle spindle in the belly (the «gas» guard) and a Golgi tendon organ at the muscle–tendon junction
   (the «brake» guard). Spinal column after the reference v20 (cream vertebrae, grey cord, green cross-section).
   Everything takes a time or a 0..1 state, so the render stays deterministic. */
var CR = (function () {
  var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a";
  var SKIN = "#e4ad92", SKIND = "#c98d72", SKINCUT = "#f0cdb8", MUS = "#c46a58", MUSD = "#9e4e40", MUSL = "#d98c78",
      BONE = "#efe4c8", BONED = "#d7c9a3", TEND = "#f3ecdc", NERVE = "#e2cf86", NERVED = "#b9a45c", CORD = "#a9b07a";
  function f(n) { return (+n).toFixed(1); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rot(p, a, o) { a = a * Math.PI / 180; var c = Math.cos(a), s = Math.sin(a), x = p[0], y = p[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; }
  // smooth path through points (quadratic midpoints), closed or open
  function sp(pts, close) {
    var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
    if (close) { var m0 = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2]; d = "M" + f(m0[0]) + " " + f(m0[1]); for (var i = 1; i <= pts.length; i++) { var p = pts[i % pts.length], q = pts[(i + 1) % pts.length]; d += " Q" + f(p[0]) + " " + f(p[1]) + " " + f((p[0] + q[0]) / 2) + " " + f((p[1] + q[1]) / 2); } return d + " Z"; }
    for (var j = 1; j < pts.length - 1; j++) d += " Q" + f(pts[j][0]) + " " + f(pts[j][1]) + " " + f((pts[j][0] + pts[j + 1][0]) / 2) + " " + f((pts[j][1] + pts[j + 1][1]) / 2);
    var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]);
  }
  function path(d, fill, sw, col, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + (col || INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
  function line(pts, col, w, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
  // a point a fraction u along a polyline
  function along(pts, u) {
    var L = 0, seg = []; for (var i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    var s = clamp(u) * L; for (var j = 0; j < seg.length; j++) { if (s <= seg[j] || j === seg.length - 1) { var k = seg[j] ? s / seg[j] : 0; return [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]; } s -= seg[j]; }
  }
  function bez(p0, p1, p2, n) { var out = []; for (var i = 0; i <= n; i++) { var u = i / n; out.push([(1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1]]); } return out; }
  // signal dots running along a polyline: n dots, speed (cycles/s), dir 1 forward / -1 back; k fades them in
  function signals(pts, t, col, n, speed, dir, k, r) {
    k = k == null ? 1 : k; if (k <= 0) return ""; var s = "";
    for (var i = 0; i < n; i++) { var u = ((t * speed + i / n) % 1 + 1) % 1; if (dir < 0) u = 1 - u; var p = along(pts, u), a = Math.sin(Math.PI * u);
      s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f((r || 6) * (.7 + .3 * a)) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(k * Math.min(1, a * 3)) + '"/>'; }
    return s;
  }

  // the foot after the lateral X-ray-style plate (refs/SOURCES.md): drawn in the plate's own coordinates (heel at the left,
  // toes at the right, dorsum up), then turned into the foot's local frame (toes up, sole to the right, ankle at 0,0)
  var RK = .246;
  function RL(p) { return [(p[1] - 410) * RK, -(p[0] - 235) * RK]; }
  var FOOT_BODY = [[324, 288], [430, 316], [570, 366], [690, 424], [730, 456], [736, 600], [700, 620], [520, 614], [300, 622], [140, 646], [50, 616], [14, 530], [26, 440], [137, 318]];
  var FOOT_TOES = [[640, 424], [700, 438], [780, 462], [880, 486], [934, 514], [946, 552], [918, 590], [800, 610], [700, 622], [640, 612]];
  var BALL = [690, 528];
  // bones: [polygon] or [tube: x1, y1, x2, y2, w1, w2]; "t" marks the toe bones (they curl with the toes)
  var FOOT_BONES = [
    { p: [[40, 470], [110, 452], [170, 420], [232, 440], [292, 424], [302, 470], [298, 522], [270, 546], [190, 562], [158, 600], [86, 606], [42, 582], [34, 522]] },     // calcaneus
    { p: [[166, 412], [190, 366], [240, 352], [290, 366], [302, 388], [346, 384], [342, 420], [300, 426], [268, 442], [218, 446], [180, 432]] },                      // talus
    { p: [[344, 388], [404, 386], [462, 404], [470, 430], [420, 442], [348, 432]] },                                                                                  // navicular + cuneiforms
    { p: [[302, 430], [382, 424], [422, 460], [404, 500], [342, 530], [306, 520]] },                                                                                  // cuboid
    { b: [466, 416, 700, 490, 26, 20] }, { b: [470, 440, 706, 514, 22, 18] }, { b: [458, 462, 690, 532, 22, 18] }, { b: [430, 488, 672, 548, 22, 18] },               // metatarsals 1–4
    { b: [356, 530, 628, 566, 34, 20] },                                                                                                                              // metatarsal 5 with its tuberosity
    { t: 1, b: [710, 488, 800, 500, 18, 13] }, { t: 1, b: [806, 501, 862, 508, 13, 11] }, { t: 1, b: [866, 509, 912, 520, 11, 9] },                                     // toe bones (phalanges), top row = big toe
    { t: 1, b: [714, 516, 790, 530, 15, 11] }, { t: 1, b: [794, 531, 838, 538, 11, 9] }, { t: 1, b: [842, 539, 880, 546, 9, 8] },
    { t: 1, b: [698, 536, 768, 552, 14, 10] }, { t: 1, b: [772, 553, 810, 560, 10, 8] }, { t: 1, b: [814, 561, 846, 568, 8, 7] },
    { t: 1, b: [680, 552, 740, 570, 13, 10] }, { t: 1, b: [744, 571, 776, 578, 9, 8] }, { t: 1, b: [780, 579, 806, 585, 8, 7] }];
  function tube(x1, y1, x2, y2, w1, w2) {   // a long bone: a shaft that narrows in the middle, knobbed ends
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, pts = [];
    [[0, 1], [.12, .8], [.5, .55], [.88, .78], [1, 1]].forEach(function (q) { var w = lerp(w1, w2, q[0]) * q[1] / 2; pts.push([x1 + dx * q[0] + nx * w, y1 + dy * q[0] + ny * w]); });
    pts.push([x2 + dx / L * w2 * .45, y2 + dy / L * w2 * .45]);
    [[1, 1], [.88, .78], [.5, .55], [.12, .8], [0, 1]].forEach(function (q) { var w = lerp(w1, w2, q[0]) * q[1] / 2; pts.push([x1 + dx * q[0] - nx * w, y1 + dy * q[0] - ny * w]); });
    pts.push([x1 - dx / L * w1 * .45, y1 - dy / L * w1 * .45]);
    return pts;
  }
  /* ── the calf, side view (ankle at x, y; s scale) ──
     o.foot: foot angle in degrees (0 toes to the ceiling, + pointed away like under a blanket, - pulled toward you)
     o.cramp 0..1 (the belly bunches, darkens and throbs; the toes curl) · o.cut: show the inside (bone, muscle, tendon, nerve)
     o.gas 0..1 (the spindle glows orange, motor signals run down the nerve) · o.brake 0..1 (the tendon organ glows blue,
     its signal runs back up) · o.tired 0..1 (pale, faint patches) · o.twitch 0..1 (a flicker in the belly)
     o.hand: draw a hand pulling the toes · o.blanket: a blanket pressing on the toes · t: time for the life
     returns {svg, P: named points in world coords} */
  function calf(x, y, s, o) {
    o = o || {}; var t = o.t || 0, cr = clamp(o.cramp || 0), gas = clamp(o.gas || 0), brake = clamp(o.brake || 0);
    var A = [x, y], W = function (p) { return [x + p[0] * s * .74, y + p[1] * s]; }, WF = function (p) { return [x + p[0] * s * 1.3, y + p[1] * s * 1.3]; };
    var fa = (o.foot || 0) + 14 * cr;                                   // a cramping calf points the foot further
    var throb = cr * (.06 * Math.sin(t * 13) + .04 * Math.sin(t * 7.3));
    // the heel's tendon insertion moves with the foot; the belly's junction moves toward the knee as it shortens
    var Hloc = rot(RL([58, 452]), fa, [0, 0]);
    var short = clamp(fa / 60), slackRaw = Math.max(0, short - cr * 1.2);
    var Jx = -190 - 34 * short - 46 * cr, J = [Jx, 40];
    var thick = 58 * (1 + .22 * short + .34 * cr + throb) + 6 * (o.twitch || 0) * Math.sin(t * 40);
    var bx = lerp(-430, Jx, .42);                                       // where the belly is fattest
    // skin outline: shin top (knee → ankle front), calf underside (heel → knee) bulging with the muscle
    var skinTop = [[-560, -62], [-470, -58], [-330, -50], [-180, -44], [-60, -40], [-8, -36]];
    var under = [[-560, 74], [-470, 70], [bx, 40 + thick + 16], [Jx + 40, 58 + thick * .1], [-70, 44], [-18, 42]];
    var leg = sp(skinTop.concat([[18, -10], [14, 34]]).concat(under.slice().reverse()), true);
    // foot (local, toes up): body + toes that curl about the ball
    var curl = 60 * cr + (o.curl || 0), ball = RL(BALL);
    var footBody = FOOT_BODY.map(RL);
    var toes = FOOT_TOES.map(function (p) { var q = RL(p); return rot([q[0] - ball[0], q[1] - ball[1]], curl, ball); });
    function TW(q) { return WF(rot(rot([q[0] - ball[0], q[1] - ball[1]], curl, ball), fa, [0, 0])); }   // a toe point, curled and turned
    var FB = footBody.map(function (p) { return WF(rot(p, fa, [0, 0])); }), TO = toes.map(function (p) { return WF(rot(p, fa, [0, 0])); });
    var LEG = (function () { var d = sp(skinTop.concat([[18, -10], [14, 34]]).concat(under.slice().reverse()).map(W), true); return d; })();
    var sw = 2.4, s1 = "";
    // ink pass then fill pass, so only the outer contour of leg ∪ foot ∪ toes is inked (no seam at the ankle)
    [LEG, sp(FB, true), sp(TO, true)].forEach(function (d) { s1 += path(d, INK, sw * 2, INK); });
    [LEG, sp(FB, true), sp(TO, true)].forEach(function (d) { s1 += path(d, SKIN, 0, SKIN); });
    // skin shading on the underside, toe lines and the nail of the big toe
    var tip = rot((function (q) { return [q[0] - ball[0], q[1] - ball[1]]; })(RL([934, 540])), curl, ball), tipW = WF(rot(tip, fa, [0, 0]));
    // the toes seen from the side: the little ones peeking under the big toe, a nail on the big toe
    [[[800, 560], [870, 566], [904, 580]], [[760, 584], [820, 590]]].forEach(function (ln) { s1 += line(ln.map(function (p) { return TW(RL(p)); }), SKIND, 1.6); });
    s1 += path(sp([[880, 498], [918, 512], [928, 530], [896, 526]].map(function (p) { return TW(RL(p)); }), true), "#f4dcd0", 1.2);
    s1 += path(sp([[-540, 62], [bx, 30 + thick + 12], [Jx + 60, 54]].map(W), false), "none", 6 * s, SKIND, ' opacity=".55"');
    s1 += line([[520, 600], [300, 606]].map(function (p) { return WF(rot(RL(p), fa, [0, 0])); }), SKIND, 3 * s, ' opacity=".45"');   // the sole pad
    var Jw = W(J), Hw = WF(Hloc);
    var P = { ankle: A, heel: Hw, J: W(J), belly: W([bx, 40 + thick * .45]), toe: tipW, ball: WF(rot(ball, fa, [0, 0])), knee: W([-520, 0]),
      spindle: W([bx + 30, 30 + thick * .35]), gto: [lerp(Jw[0], Hw[0], .2), lerp(Jw[1], Hw[1], .2)], nerveIn: W([-560, 92]), shin: W([-300, -50]), skinUnder: W([bx, 40 + thick + 16]) };
    var cut = "";
    if (o.cut) {
      var cid = "cc" + Math.floor(x * 7 + y * 3 + s * 100) + (o.id || "");
      cut += '<clipPath id="' + cid + '"><path d="' + LEG + '"/><path d="' + sp(FB, true) + '"/><path d="' + sp(TO, true) + '"/></clipPath><g clip-path="url(#' + cid + ')">';
      // the cut face: paler skin, a fat layer line
      cut += path(sp([W([-570, -20]), W([-300, -18]), W([-40, -14]), WF([Hloc[0] + 30, Hloc[1] - 30]), WF([Hloc[0] + 20, Hloc[1] + 40]), W([Jx + 40, 52 + thick * .1]), W([bx, 32 + thick + 14]), W([-570, 70])], true), SKINCUT, 0);
      // tibia with the inner ankle knob
      cut += path(sp([[-580, -48], [-300, -44], [-60, -36], [-22, -38], [-8, -28], [-18, -14], [-50, -16], [-300, -22], [-580, -26]].map(W), true), BONE, 2);
      cut += line([[-500, -36], [-120, -30]].map(W), BONED, 3 * s);
      // the foot cut open: paler cut face, then every bone after the plate (the toe bones curl with the toes)
      var shrink = function (pts, k) { var cx = 0, cy = 0; pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= pts.length; cy /= pts.length; return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); };
      cut += path(sp(shrink(FOOT_BODY, .9).map(function (p) { return WF(rot(RL(p), fa, [0, 0])); }), true), SKINCUT, 0) + path(sp(shrink(FOOT_TOES, .86).map(function (p) { return TW(RL(p)); }), true), SKINCUT, 0);
      FOOT_BONES.forEach(function (bn) {
        var pts = bn.p || tube.apply(null, bn.b.slice(0, 4).concat([bn.b[4] * 1.45, bn.b[5] * 1.45])), map = bn.t ? function (p) { return TW(RL(p)); } : function (p) { return WF(rot(RL(p), fa, [0, 0])); };
        cut += path(sp(pts.map(map), true), BONE, 1.4);
        if (bn.b && !bn.t) cut += line([[bn.b[0] + (bn.b[2] - bn.b[0]) * .2, bn.b[1] + (bn.b[3] - bn.b[1]) * .2], [bn.b[0] + (bn.b[2] - bn.b[0]) * .8, bn.b[1] + (bn.b[3] - bn.b[1]) * .8]].map(map), BONED, 1.4);
      });
      // the fibula, thin, under the tibia, ending in the outer ankle knob
      cut += path(sp(tube(-580, -16, -24, -10, 14, 22).map(W), true), BONE, 1.6);
      // Achilles tendon: J → heel; wavy when slack, a straight taut band otherwise
      var tp = [], n = 26, amp = 9 * slackRaw * s;
      for (var i = 0; i <= n; i++) { var u = i / n, px = lerp(Jw[0], Hw[0], u), py = lerp(Jw[1], Hw[1], u), nx = -(Hw[1] - Jw[1]), ny = Hw[0] - Jw[0], nl = Math.hypot(nx, ny) || 1; var w = Math.sin(u * Math.PI * 3) * amp * Math.sin(u * Math.PI); tp.push([px + nx / nl * w, py + ny / nl * w]); }
      var tw = 14 - 3 * slackRaw;
      cut += line(tp, INK, (tw + 4) * s) + line(tp, TEND, tw * s) + line(tp, "#ddd3bd", 2 * s, ' opacity=".8"');
      // gastrocnemius: origin at the knee, belly, junction J
      var mt = [[-590, 6], [-470, 4], [bx, 2], [J[0] + 30, 30], [J[0], 42]], mb = [[J[0], 42], [J[0] + 10, 54], [bx, 40 + thick], [-470, 62], [-590, 64]];
      var mus = sp(mt.concat(mb).map(W), true), mc = cr > 0 ? (cr > .5 ? "#b04a36" : MUS) : (o.tired ? "#c98170" : MUS);
      cut += path(mus, mc, 2.4);
      // fibres along the belly (zigzag when cramping)
      for (var fi = 1; fi < 8; fi++) {
        var v = fi / 8, pts = [];
        for (var j = 0; j <= 20; j++) { var uu = j / 20, xx = lerp(-590, J[0] + 10, uu), top = lerp(4, 36, Math.pow(uu, 2)), bot = 40 + thick * Math.sin(Math.PI * Math.min(1, (xx + 590) / (J[0] + 600))) * .98 + 22 * (1 - uu);
          var yy = lerp(top + 4, bot - 4, v * (1 - .5 * Math.pow(uu, 4)) + .25 * Math.pow(uu, 4)); yy += cr * 4.5 * (j % 2 ? 1 : -1); pts.push([xx, yy]); }
        cut += line(pts.map(W), cr > .3 ? "#7e2f22" : MUSD, 1.5 * s, ' opacity=".8"');
      }
      if (o.tired) for (var q = 0; q < 5; q++) cut += '<ellipse cx="' + f(W([lerp(-480, Jx, q / 5 + .08), 40 + thick * (.3 + .4 * ((q * 37) % 5) / 5)])[0]) + '" cy="' + f(W([0, 40 + thick * (.3 + .4 * ((q * 37) % 5) / 5)])[1]) + '" rx="' + f(16 * s) + '" ry="' + f(7 * s) + '" fill="#f0c9b6" opacity="' + f(.6 * o.tired) + '"/>';
      if (cr > 0) cut += path(mus, "#e2582f", 0, INK, ' opacity="' + f(.25 * cr * (.6 + .4 * Math.sin(t * 13))) + '"');
      // tibial nerve: enters from the knee pit, runs along the belly, a branch into the muscle
      var nv = [[-600, 92], [-520, 82], [-430, 70], [-360, 60]].map(W), br1 = bez([-430, 70], [-400, 50], [-370, 36], 6).map(W), br2 = bez([-360, 60], [-330, 50], [bx + 30, 30 + thick * .35], 6).map(W);
      cut += line(nv, INK, 9 * s) + line(nv, NERVE, 6 * s) + line(br1, INK, 5 * s) + line(br1, NERVE, 3 * s) + line(br2, INK, 5 * s) + line(br2, NERVE, 3 * s);
      // the two guards: spindle in the belly (gas), tendon organ at the junction (brake)
      var Sp = P.spindle, Go = P.gto;
      cut += '<g transform="translate(' + f(Sp[0]) + ' ' + f(Sp[1]) + ') rotate(4)"><ellipse rx="' + f(34 * s) + '" ry="' + f(9 * s) + '" fill="' + (gas > .05 ? "#f2b27a" : "#e9c9a8") + '" stroke="' + INK + '" stroke-width="1.6"/>';
      for (var c2 = -3; c2 <= 3; c2++) cut += '<path d="M' + f(c2 * 6 * s) + ' ' + f(-9 * s) + ' q' + f(4 * s) + ' ' + f(9 * s) + ' 0 ' + f(18 * s) + '" stroke="' + (gas > .05 ? ORANGE : NERVED) + '" stroke-width="' + f(1.8 * s + .6) + '" fill="none"/>';
      cut += '</g>';
      cut += '<g transform="translate(' + f(Go[0]) + ' ' + f(Go[1]) + ')"><ellipse rx="' + f(18 * s) + '" ry="' + f(9 * s) + '" fill="' + (brake > .05 ? "#a9c4d6" : "#d9d6cb") + '" stroke="' + INK + '" stroke-width="1.6"/>';
      for (var c3 = -2; c3 <= 2; c3++) cut += '<path d="M' + f(c3 * 6 * s) + ' ' + f(-9 * s) + ' q' + f(4 * s) + ' ' + f(9 * s) + ' 0 ' + f(18 * s) + '" stroke="' + (brake > .05 ? BLUE : NERVED) + '" stroke-width="' + f(1.6 * s + .6) + '" fill="none"/>';
      cut += '</g>';
      // a thin sensory line from each guard back to the nerve
      var sl1 = bez([Sp[0], Sp[1]], [W([-380, 40])[0], W([-380, 40])[1]], W([-430, 70]), 8), sl2 = bez([Go[0], Go[1]], W([-200, 70]), W([-360, 62]), 8);
      cut += line(sl1, INK, 3.4 * s) + line(sl1, gas > .05 ? "#f2b27a" : NERVE, 2 * s) + line(sl2, INK, 3.4 * s) + line(sl2, brake > .05 ? "#a9c4d6" : NERVE, 2 * s);
      // signals: brake runs from the tendon organ back to the nerve; gas runs down the nerve into the muscle
      cut += signals(sl2.concat(nv.slice().reverse()), t, BLUE, 4, .9, 1, brake, 5 * s + 1);
      cut += signals(nv.concat(br2), t, ORANGE, 5, .9 + 1.6 * gas, 1, gas, 5 * s + 1.5);
      if (gas > 0) cut += '<ellipse cx="' + f(Sp[0]) + '" cy="' + f(Sp[1]) + '" rx="' + f(46 * s) + '" ry="' + f(18 * s) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(gas * (.4 + .4 * Math.sin(t * 8))) + '"/>';
      if (brake > 0) cut += '<ellipse cx="' + f(Go[0]) + '" cy="' + f(Go[1]) + '" rx="' + f(30 * s) + '" ry="' + f(16 * s) + '" fill="none" stroke="' + BLUE + '" stroke-width="2" opacity="' + f(brake * (.4 + .4 * Math.sin(t * 6))) + '"/>';
      cut += '</g>';
      // the cut edge: a dashed line round the window
      cut += path(LEG, "none", 1.2, INK, ' stroke-dasharray="2 5" opacity=".0"');
    }
    var extra = "";
    if (cr > .05) {   // cramp marks round the belly
      for (var m = 0; m < 7; m++) { var a = (25 + m * 22) * Math.PI / 180, c0 = W([bx, 40 + thick + 16]), r1 = 18 * s, r2 = r1 + (20 + 6 * Math.sin(t * 12 + m)) * s;
        extra += line([[c0[0] + Math.cos(a) * r1 * 2.4, c0[1] + Math.sin(a) * r1], [c0[0] + Math.cos(a) * r2 * 2.4, c0[1] + Math.sin(a) * r2]], ORANGE, 4 * s + 1, ' opacity="' + f(cr) + '"'); }
    }
    return { svg: s1 + cut + extra, P: P, fa: fa };
  }

  // ── the spinal column, side view after reference v20: cream vertebrae, discs, the grey cord behind ──
  function spine(x, y0, y1, s, o) {
    o = o || {}; var g = "", n = Math.round((y1 - y0) / (34 * s));
    g += line([[x + 26 * s, y0 - 10], [x + 26 * s, y1 + 10]], INK, 16 * s) + line([[x + 26 * s, y0 - 10], [x + 26 * s, y1 + 10]], o.lit ? "#c9cf96" : CORD, 12 * s);
    for (var i = 0; i < n; i++) { var yy = y0 + i * 34 * s, wv = 1 + .25 * i / n;
      g += '<rect x="' + f(x - 34 * s * wv) + '" y="' + f(yy) + '" width="' + f(52 * s * wv) + '" height="' + f(26 * s) + '" rx="' + f(7 * s) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<rect x="' + f(x - 30 * s * wv) + '" y="' + f(yy + 26 * s) + '" width="' + f(44 * s * wv) + '" height="' + f(8 * s) + '" rx="' + f(3 * s) + '" fill="#c7b9a0" stroke="' + INK + '" stroke-width="1.2"/>' +
        path("M" + f(x + 36 * s) + " " + f(yy + 4 * s) + " q" + f(22 * s) + " " + f(6 * s) + " " + f(24 * s) + " " + f(18 * s) + " q" + f(-4 * s) + " " + f(6 * s) + " " + f(-12 * s) + " " + f(2 * s) + " q" + f(-6 * s) + " " + f(-4 * s) + " " + f(-12 * s) + " " + f(-2 * s) + " Z", BONE, 1.6); }
    return g;
  }
  // the cord's cross-section (green, the grey butterfly inside) with a motor neuron star that lights orange or calms blue
  function cordSection(x, y, r, gas, brake, t) {
    var g = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#b5bd86" stroke="' + INK + '" stroke-width="2.4"/>';
    var bf = [[0, -.15], [.25, -.6], [.5, -.55], [.42, -.15], [.6, .35], [.45, .6], [.12, .25], [0, .3], [-.12, .25], [-.45, .6], [-.6, .35], [-.42, -.15], [-.5, -.55], [-.25, -.6]].map(function (p) { return [x + p[0] * r, y + p[1] * r]; });
    g += path(sp(bf, true), "#8c946a", 1.8) + '<circle cx="' + f(x) + '" cy="' + f(y - .05 * r) + '" r="' + f(.06 * r) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="1"/>';
    var nx = x + .44 * r, ny = y + .38 * r, glow = gas * (.7 + .3 * Math.sin(t * 12)), col = gas > brake ? ORANGE : brake > .05 ? BLUE : "#e6dcc0";
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + .3; g += line([[nx, ny], [nx + Math.cos(a) * .16 * r, ny + Math.sin(a) * .16 * r]], INK, 2.6) + line([[nx, ny], [nx + Math.cos(a) * .16 * r, ny + Math.sin(a) * .16 * r]], col, 1.2); }
    g += '<circle cx="' + f(nx) + '" cy="' + f(ny) + '" r="' + f(.08 * r) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (glow > 0) g += '<circle cx="' + f(nx) + '" cy="' + f(ny) + '" r="' + f(.18 * r) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(glow) + '"/>';
    return g;
  }

  // ── the bed, side view, with the man lying flat on his back (shared person kit), head on the pillow, blanket on ──
  // o: pain 0..1 (face screws up, he lifts his head), point (foot pointed under the blanket), wake, t, reach (hand toward the calf)
  function bed(x, y, s, o) {
    o = o || {}; var t = o.t || 0, pain = clamp(o.pain || 0), g = "";
    // frame, mattress, pillow (to the person's scale: mattress top ~0.2H above the floor)
    var L = 560 * s, mt = y, top = mt - 12 * s;
    g += '<rect x="' + f(x - 20 * s) + '" y="' + f(mt - 70 * s) + '" width="' + f(16 * s) + '" height="' + f(150 * s) + '" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/>';
    g += '<rect x="' + f(x + L) + '" y="' + f(mt - 30 * s) + '" width="' + f(16 * s) + '" height="' + f(110 * s) + '" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/>';
    g += '<rect x="' + f(x - 8 * s) + '" y="' + f(mt + 26 * s) + '" width="' + f(L + 12 * s) + '" height="' + f(18 * s) + '" fill="#7c5434" stroke="' + INK + '" stroke-width="2"/>';
    g += '<rect x="' + f(x - 6 * s) + '" y="' + f(top) + '" width="' + f(L + 8 * s) + '" height="' + f(40 * s) + '" rx="' + f(10 * s) + '" fill="#e8e1d0" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M' + f(x + 4 * s) + ' ' + f(top - 34 * s) + ' q' + f(50 * s) + ' ' + f(-14 * s) + ' ' + f(100 * s) + ' 0 q' + f(8 * s) + ' ' + f(18 * s) + ' 0 ' + f(34 * s) + ' q' + f(-50 * s) + ' ' + f(8 * s) + ' ' + f(-100 * s) + ' 0 q' + f(-8 * s) + ' ' + f(-18 * s) + ' 0 ' + f(-34 * s) + ' Z" fill="#f4efe4" stroke="' + INK + '" stroke-width="2"/>';
    var hipX = x + 245 * s, hipY = top - 29 * s * .9, br = (Math.sin(t * 1.4) + 1) / 2;
    var ankle = o.point == null ? 55 : o.point;
    var pose = { x: hipX, y: hipY, s: s * .9, dir: 1, rot: -90, breath: br, outfit: { base: "home", colors: { shirt: "#8aa3b8", shirtD: "#6a8399", pants: "#8aa3b8", pantsD: "#6a8399" } },
      legs: [{ hip: 0, knee: 0, ankle: ankle }, { hip: 0, knee: 0, ankle: ankle }], arms: [{ sh: 4 + 30 * (o.reach || 0), el: 6 + 20 * (o.reach || 0), hand: o.reach ? "open" : "relaxed" }, { sh: 2, el: 6, hand: "relaxed" }],
      head: { tilt: -18 * pain }, face: { eyes: pain > .1 ? .06 : (o.wake ? 1 : .05), brows: pain > .1 ? "worried" : "neutral", mouth: pain > .4 ? "open" : "neutral" } };
    var P = PERSON.side(pose), J = P.joints;
    g += P.svg;
    // the blanket from the chest to past the feet, a bump over the pointed toes
    var toe = J.toe, an = J.ankle, kn = J.knee, hd = J.head;
    var bl = [[hipX - 120 * s, top + 26 * s], [hipX - 124 * s, top - 50 * s], [hipX - 40 * s, top - 52 * s], [kn[0], top - 40 * s], [an[0] - 6 * s, top - 34 * s], [toe[0] - 8 * s, Math.min(toe[1], an[1]) - 14 * s], [toe[0] + 22 * s, toe[1] + 8 * s], [toe[0] + 30 * s, top + 34 * s]];
    if (!o.noBlanket) g += path(sp(bl, false) + " Z", "#c9b38a", 2.2) + line([[hipX - 60 * s, top - 40 * s], [kn[0] + 20 * s, top - 34 * s]], "#a88f63", 1.4) + line([[an[0] - 40 * s, top - 28 * s], [toe[0] - 6 * s, toe[1] - 4 * s]], "#a88f63", 1.4);
    return { svg: g, J: J, top: top };
  }
  // night window with the moon
  function windowNight(x, y, w, h) {
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#4b5a6e" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + f(x + w * .68) + '" cy="' + f(y + h * .32) + '" r="' + f(w * .12) + '" fill="#e9e2c8" stroke="' + INK + '" stroke-width="1.6"/>' +
      line([[x + w / 2, y], [x + w / 2, y + h]], INK, 3) + line([[x, y + h / 2], [x + w, y + h / 2]], INK, 3) +
      [[.15, .2], [.3, .7], [.85, .75], [.2, .45]].map(function (p) { return '<circle cx="' + f(x + w * p[0]) + '" cy="' + f(y + h * p[1]) + '" r="2" fill="#e9e2c8"/>'; }).join("");
  }
  // gas and brake meters (HUD)
  function meters(x, y, gas, brake, k) {
    if (k <= 0) return ""; var g = '<rect x="' + f(x) + '" y="' + f(y) + '" width="250" height="92" rx="8" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
    [["بنزين", gas, ORANGE, 0], ["فرامل", brake, BLUE, 42]].forEach(function (q) {
      g += '<text x="' + f(x + 238) + '" y="' + f(y + 34 + q[3]) + '" text-anchor="start" style="font:800 19px Noto Sans Arabic;fill:' + q[2] + '">' + q[0] + '</text>';
      g += '<rect x="' + f(x + 14) + '" y="' + f(y + 18 + q[3]) + '" width="150" height="20" rx="10" fill="#e4dbc6" stroke="' + INK + '" stroke-width="1.6"/>';
      if (q[1] > .01) g += '<rect x="' + f(x + 14) + '" y="' + f(y + 18 + q[3]) + '" width="' + f(150 * clamp(q[1])) + '" height="20" rx="10" fill="' + q[2] + '" stroke="' + INK + '" stroke-width="1.6"/>';
    });
    return '<g opacity="' + f(k) + '">' + g + '</g>';
  }
  // two car pedals (the analogy)
  function pedals(t, gas, brake) {
    function ped(px, w, h, col, down) { return '<g transform="translate(' + f(px) + ' ' + f(-20 + down * 10) + ') rotate(' + f(down * 12) + ')">' + line([[0, -60], [0, -8]], INK, 5) + '<rect x="' + f(-w / 2) + '" y="-10" width="' + w + '" height="' + h + '" rx="5" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2"/></g>'; }
    return ped(-30, 46, 38, BLUE, brake) + ped(34, 28, 54, ORANGE, gas) + '<text x="-30" y="66" text-anchor="middle" style="font:800 15px Noto Sans Arabic;fill:' + BLUE + '">فرامل</text><text x="34" y="66" text-anchor="middle" style="font:800 15px Noto Sans Arabic;fill:' + ORANGE + '">بنزين</text>';
  }
  function banana(x, y, s, peel) {
    var b = sp([[-70, -6], [-30, 26], [30, 30], [72, 2], [80, -14], [66, -8], [30, 10], [-24, 8], [-62, -18]].map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), true);
    return path(b, "#e8c84a", 2.4) + line([[-50, 4], [0, 20], [50, 14]].map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), "#c9a42e", 1.6 * s) +
      '<rect x="' + f(x + 74 * s) + '" y="' + f(y - 22 * s) + '" width="' + f(12 * s) + '" height="' + f(12 * s) + '" fill="#6d5a2e" stroke="' + INK + '" stroke-width="1.4" transform="rotate(20 ' + f(x + 80 * s) + ' ' + f(y - 16 * s) + ')"/>';
  }
  function clock(x, y, r, t, k) {
    var a = (k == null ? t * 1.2 : k * Math.PI * 2) - Math.PI / 2;
    return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' +
      (k != null ? '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r * .86) + ' A' + f(r * .86) + ' ' + f(r * .86) + ' 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * .86) + ' ' + f(y + Math.sin(a) * r * .86) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * Math.PI / 6; return line([[x + Math.cos(b) * r * .8, y + Math.sin(b) * r * .8], [x + Math.cos(b) * r * .92, y + Math.sin(b) * r * .92]], INK, 2); }).join("") +
      line([[x, y], [x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72]], INK, 3) + line([[x, y], [x + r * .4 * Math.cos(-Math.PI / 2 + .5), y + r * .4 * Math.sin(-Math.PI / 2 + .5)]], INK, 4) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + INK + '"/>';
  }
  function stopwatch(x, y, r, k, col) {
    var a = k * Math.PI * 2 - Math.PI / 2;
    return '<rect x="' + f(x - 8) + '" y="' + f(y - r - 18) + '" width="16" height="12" fill="' + INK + '"/>' + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r * .82) + ' A' + f(r * .82) + ' ' + f(r * .82) + ' 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * .82) + ' ' + f(y + Math.sin(a) * r * .82) + ' Z" fill="' + col + '" opacity=".55"/>' +
      line([[x, y], [x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8]], INK, 3) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + INK + '"/>';
  }
  function pickles(x, y, s) {
    var g = '<rect x="' + f(x - 56 * s) + '" y="' + f(y - 150 * s) + '" width="' + f(112 * s) + '" height="' + f(22 * s) + '" rx="4" fill="#8f8576" stroke="' + INK + '" stroke-width="2"/>';
    g += path(sp([[-50, -128], [-58, -100], [-58, 0], [-50, 10], [50, 10], [58, 0], [58, -100], [50, -128]].map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), true), "#d7dcb4", 2.4);
    g += '<rect x="' + f(x - 58 * s) + '" y="' + f(y - 90 * s) + '" width="' + f(116 * s) + '" height="' + f(100 * s) + '" fill="#b9c27a" opacity=".55"/>';
    [[-28, -60, -10], [0, -50, 8], [28, -64, -6], [-14, -20, 14], [20, -16, -12]].forEach(function (q) { g += '<ellipse cx="' + f(x + q[0] * s) + '" cy="' + f(y + q[1] * s) + '" rx="' + f(14 * s) + '" ry="' + f(36 * s) + '" transform="rotate(' + q[2] + ' ' + f(x + q[0] * s) + ' ' + f(y + q[1] * s) + ')" fill="#6f7a3a" stroke="' + INK + '" stroke-width="1.6"/>'; });
    return g + line([[x - 40 * s, y - 116 * s], [x - 40 * s, y - 20 * s]], "#fff", 3, ' opacity=".5"');
  }
  function glass(x, y, s, col, lvl) {
    return path("M" + f(x - 34 * s) + " " + f(y - 90 * s) + " L" + f(x - 26 * s) + " " + f(y) + " L" + f(x + 26 * s) + " " + f(y) + " L" + f(x + 34 * s) + " " + f(y - 90 * s), "#eef2f2", 2.4) +
      path("M" + f(x - 32 * s) + " " + f(y - 90 * s * lvl) + " L" + f(x - 26 * s) + " " + f(y) + " L" + f(x + 26 * s) + " " + f(y) + " L" + f(x + 32 * s) + " " + f(y - 90 * s * lvl) + " Z", col, 1.6);
  }
  function salt(x, y, s) { return path(sp([[-22, -50], [22, -50], [26, 30], [-26, 30]].map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), true), "#f2f0ea", 2.2) + '<rect x="' + f(x - 22 * s) + '" y="' + f(y - 66 * s) + '" width="' + f(44 * s) + '" height="' + f(18 * s) + '" rx="' + f(5 * s) + '" fill="#b8b2a4" stroke="' + INK + '" stroke-width="2"/>' + [-10, 0, 10].map(function (d) { return '<circle cx="' + f(x + d * s) + '" cy="' + f(y - 58 * s) + '" r="' + f(2 * s) + '" fill="' + INK + '"/>'; }).join(""); }
  function drop(x, y, s, col) { return path("M" + f(x) + " " + f(y - 40 * s) + " C" + f(x + 30 * s) + " " + f(y - 4 * s) + " " + f(x + 26 * s) + " " + f(y + 24 * s) + " " + f(x) + " " + f(y + 24 * s) + " C" + f(x - 26 * s) + " " + f(y + 24 * s) + " " + f(x - 30 * s) + " " + f(y - 4 * s) + " " + f(x) + " " + f(y - 40 * s) + " Z", col || "#9fbfd3", 2.2); }
  return { calf: calf, spine: spine, cordSection: cordSection, bed: bed, windowNight: windowNight, meters: meters, pedals: pedals, banana: banana, clock: clock, stopwatch: stopwatch,
    pickles: pickles, glass: glass, salt: salt, drop: drop, signals: signals, along: along, bez: bez, line: line, path: path, sp: sp,
    C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SKIN: SKIN, MUS: MUS, NERVE: NERVE, CORD: CORD, BONE: BONE } };
})();
