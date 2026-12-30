/* Real movements for the person kit (retarget.py). MOCAP.pose(name, t) gives {arms, lean, head, ...} to merge into PERSON.front() or
   PERSON.side(); t in seconds, held at both ends. hands: ["relaxed", "open" …] for each arm. A clip measured with "legs" gives legs too,
   one measured with "pedal" gives crank (degrees, 0 = the near thigh at its highest). MOCAP.pose(name, MOCAP.sway(name, t)) goes there and
   back along the clip for as long as the scene lasts, slowing into each turn: for a balance or a sway, not for a gesture that ends. */
var MOCAP = (function () {
  var C = {};
  function cr(a, b, c, d, k) { return .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }
  function mix(F, x) { var n = F.length, i = Math.max(0, Math.min(n - 1, Math.floor(x))), k = Math.max(0, Math.min(1, x - i)), g = function (j) { return F[Math.max(0, Math.min(n - 1, j))]; };
    return (function go(a, b, c, d) { if (typeof b === "number") return cr(a, b, c, d, k); if (Array.isArray(b)) return b.map(function (_, q) { return go(a[q], b[q], c[q], d[q]); });
      var o = {}; for (var q in b) o[q] = go(a[q], b[q], c[q], d[q]); return o; })(g(i - 1), g(i), g(i + 1), g(i + 2)); }
  // The wrist. The landmarks of a hand that points at the camera give any angle at all (up to 180 from the forearm), so every measured hand
  // angle is kept inside what a real wrist does, a hanging hand follows its arm, and the series is smoothed, trusting most the poses
  // where the forearm is seen at its full length.
  function wrists(c) {
    var W = function (v) { return ((v % 360) + 540) % 360 - 180; }, S = function (x, y, v) { v = Math.max(0, Math.min(1, (v - x) / (y - x))); return v * v * (3 - 2 * v); };
    [0, 1].forEach(function (i) {
      var R = [], K = [];
      c.f.forEach(function (q, n) { var a = q.a[i], dx = a[2] - a[0], dy = a[3] - a[1], fo = Math.atan2(dy, dx) * 180 / Math.PI, d = W(a[4] - fo), L = 15 + 45 * S(16, 58, Math.abs(W(fo - 90))), r = fo + L * Math.tanh(d / L) * (1 - S(105, 170, Math.abs(d)));
        R.push(n ? R[n - 1] + W(r - R[n - 1]) : r); K.push(.04 + Math.pow(Math.min(1, Math.hypot(dx, dy) / 58), 2)); });
      c.f.forEach(function (q, n) { var s = 0, w = 0; for (var j = Math.max(0, n - 5); j <= Math.min(R.length - 1, n + 5); j++) { var k = K[j] * Math.exp(-(j - n) * (j - n) / 6.5); s += R[j] * k; w += k; } q.a[i][4] = s / w; });
    });
    return c; }
  // The head. It tilts toward a shoulder by 12 degrees at most (on a drawn head more reads as a broken neck), and a clip's "head" (0 … 1) calms its
  // tilt and turn further: the doctor of «غشاء البكارة» turned hers too much.
  function neck(c) { var k = c.head == null ? 1 : c.head; c.f.forEach(function (q) { q.tilt = 12 * Math.tanh(q.tilt / 12) * k; q.turn *= k; }); return c; }
  // one real stride (walkcycle.py), ph in strides (0 = the near heel lands, .5 = the far one), looping. o.amp < 1 = shorter steps
  function walk(name, ph, o) { var c = C[name], n = c.f.length, x = (ph - Math.floor(ph)) * n, i = Math.floor(x), k = x - i, A = (o = o || {}).amp == null ? 1 : o.amp, H = o.hands || [], F = [-1, 0, 1, 2].map(function (d) { return c.f[(i + d + n) % n]; });
    function v(g) { return cr(g(F[0]), g(F[1]), g(F[2]), g(F[3]), k); } if (c.m == null) c.m = c.f.reduce(function (a, q) { return a + q.lean; }, 0) / n;
    return { lean: v(function (q) { return q.lean; }) - c.m, legs: [0, 1].map(function (j) { var g = [0, 1, 2].map(function (z) { return v(function (q) { return q.g[j][z]; }); }); var pt = g[0] - g[1] - g[2], h = g[0] * A, kn = g[1] * (.5 + .5 * A); pt *= A * (pt < 0 ? .72 : 1);   // the kit's foot is a little long: ease the toe-down swing so it clears the floor
        return { hip: h, knee: kn, ankle: h - kn - pt }; }),
      arms: [0, 1].map(function (j) { return { sh: v(function (q) { return q.a[j][0]; }) * A, el: v(function (q) { return q.a[j][1]; }), hand: H[j] || "relaxed" }; }) }; }
  // how far the hips have travelled after ph strides (kit units × scale), so that the foot on the floor never slides
  function travel(name, ph, o) { var c = C[name], key = "t" + ((o || {}).amp == null ? 1 : o.amp), M = 96, T = c[key], i;
    if (!T) { T = [0]; var foot = function (p) { return walk(name, p, o).legs.map(function (L) { var r = Math.PI / 180, b = L.hip - L.knee, t = (b - L.ankle) * r, x = 98 * (Math.sin(L.hip * r) + Math.sin(b * r)), y = 98 * (Math.cos(L.hip * r) + Math.cos(b * r));
        return [[-14, 14], [48, 13]].map(function (q) { return [x + Math.cos(t) * q[0] + Math.sin(t) * q[1], y - Math.sin(t) * q[0] + Math.cos(t) * q[1]]; }); }); }, A = foot(0), B;
      for (i = 1; i <= M; i++) { B = foot(i / M); var l = i <= M / 2 ? 0 : 1, e = A[l][0][1] + B[l][0][1] > A[l][1][1] + B[l][1][1] ? 0 : 1; T.push(T[i - 1] + A[l][e][0] - B[l][e][0]); A = B; } c[key] = T; }
    var w = Math.floor(ph), x = (ph - w) * M; i = Math.min(M - 1, Math.floor(x)); return w * T[M] + T[i] + (T[i + 1] - T[i]) * (x - i); }
  // hands on the head (washing the hair, gripping the temples): the wrists go where they really were beside the head, measured from the
  // head itself, so they touch it whatever the kit's proportions. o: what goes to PERSON.front(), p: pose(), w: 0..1 how much, d: [dx, dy] nudge out / down
  function onHead(o, p, w, d) { var J = PERSON.front(o).joints, s = o.s || 1; d = d || [0, 0]; return p.arms.map(function (a, i) { var sg = i ? 1 : -1, k = Array.isArray(w) ? w[i] : w, to = [J.head[0] + (p.h[i][0] + sg * d[0]) * s, J.head[1] + (p.h[i][1] + d[1]) * s], wr = J.wr[i];
    return Object.assign({}, a, { rel: null, front: true, to: [wr[0] + (to[0] - wr[0]) * k, wr[1] + (to[1] - wr[1]) * k] }); }); }
  return { add: function (c) { C[c.name] = c.view === "front" ? neck(c.raw ? c : wrists(c)) : c;   // raw: the arm was read off a clear picture, keep its quick wrist (a wave)
    }, clip: function (n) { return C[n]; }, walk: walk, travel: travel, onHead: onHead,
    sway: function (name, t) { var d = C[name].dur, r = Math.min(.3, d / 4), s = 0; for (var i = -4; i <= 4; i++) { var u = (((t + r * i / 4) % (2 * d)) + 2 * d) % (2 * d); s += u < d ? u : 2 * d - u; } return s / 9; },
    pose: function (name, t, hands) { var c = C[name], p = mix(c.f, Math.max(0, Math.min(c.dur, t)) * c.fps); hands = hands || [];
      if (c.view === "side") { var q = { lean: p.lean, crank: p.crank, arms: p.a.map(function (a, i) { return { sh: a[0], el: a[1], hand: hands[i] || "relaxed" }; }) };
        if (p.l) q.legs = p.l.map(function (l) { return { hip: l[0], knee: Math.max(0, l[1]), ankle: l[2] }; }); return q; }
      // p.h holds one of two measures: [elbow x, y, wrist x, y] from the hips (a body bent toward us), or [wrist x, y] from the head (for onHead)
      var fromHips = p.h && p.h[0].length === 4, o = { lean: p.lean, head: { tilt: p.tilt, turn: p.turn, nod: p.nod, drop: p.hd == null ? 0 : 1 - p.hd },
        arms: p.a.map(function (a, i) { var A = { elRel: [a[0], a[1]], rel: [a[2], a[3]], rot: a[4], hand: hands[i] || "relaxed" }; if (fromHips) { A.elHip = [p.h[i][0], p.h[i][1]]; A.hip = [p.h[i][2], p.h[i][3]]; } return A; }) };
      if (p.l) o.legs = { k: p.l.map(function (q) { return [q[0], q[1]]; }), a: p.l.map(function (q) { return [q[2], q[3]]; }) };
      if (p.tr != null) o.trunk = p.tr; if (p.h && !fromHips) o.h = p.h; return o; } };
})();
if (typeof module !== "undefined") module.exports = MOCAP;
