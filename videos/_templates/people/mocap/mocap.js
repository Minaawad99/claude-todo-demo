/* Real movements for the person kit (retarget.py). MOCAP.pose(name, t) gives {arms, lean, head, ...} to merge into PERSON.front() or
   PERSON.side(); t in seconds, held at both ends. hands: ["relaxed", "open" …] for each arm. */
var MOCAP = (function () {
  var C = {};
  function cr(a, b, c, d, k) { return .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }
  function mix(F, x) { var n = F.length, i = Math.max(0, Math.min(n - 1, Math.floor(x))), k = Math.max(0, Math.min(1, x - i)), g = function (j) { return F[Math.max(0, Math.min(n - 1, j))]; };
    return (function go(a, b, c, d) { if (typeof b === "number") return cr(a, b, c, d, k); if (Array.isArray(b)) return b.map(function (_, q) { return go(a[q], b[q], c[q], d[q]); });
      var o = {}; for (var q in b) o[q] = go(a[q], b[q], c[q], d[q]); return o; })(g(i - 1), g(i), g(i + 1), g(i + 2)); }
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
  return { add: function (c) { C[c.name] = c; }, clip: function (n) { return C[n]; }, walk: walk, travel: travel,
    pose: function (name, t, hands) { var c = C[name], p = mix(c.f, Math.max(0, Math.min(c.dur, t)) * c.fps); hands = hands || [];
      if (c.view === "side") return { lean: p.lean, arms: p.a.map(function (a, i) { return { sh: a[0], el: a[1], hand: hands[i] || "relaxed" }; }) };
      return { lean: p.lean, head: { tilt: p.tilt, turn: p.turn, nod: p.nod, drop: p.hd == null ? 0 : 1 - p.hd }, legs: p.l ? { k: p.l.map(function (l) { return [l[0], l[1]]; }), a: p.l.map(function (l) { return [l[2], l[3]]; }) } : undefined, trunk: p.tr,
        arms: p.a.map(function (a, i) { var A = { elRel: [a[0], a[1]], rel: [a[2], a[3]], rot: a[4], hand: hands[i] || "relaxed" }; if (p.h) { A.elHip = [p.h[i][0], p.h[i][1]]; A.hip = [p.h[i][2], p.h[i][3]]; } return A; }) }; } };
})();
if (typeof module !== "undefined") module.exports = MOCAP;
