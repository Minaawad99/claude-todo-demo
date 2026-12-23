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
  return { add: function (c) { C[c.name] = c.view === "side" ? c : neck(wrists(c)); }, clip: function (n) { return C[n]; },
    sway: function (name, t) { var d = C[name].dur, r = Math.min(.3, d / 4), s = 0; for (var i = -4; i <= 4; i++) { var u = (((t + r * i / 4) % (2 * d)) + 2 * d) % (2 * d); s += u < d ? u : 2 * d - u; } return s / 9; },
    pose: function (name, t, hands) { var c = C[name], p = mix(c.f, Math.max(0, Math.min(c.dur, t)) * c.fps); hands = hands || [];
      if (c.view === "side") return { lean: p.lean, crank: p.crank, arms: p.a.map(function (a, i) { return { sh: a[0], el: a[1], hand: hands[i] || "relaxed" }; }) };
      return Object.assign(p.l ? { legs: { k: p.l.map(function (q) { return [q[0], q[1]]; }), a: p.l.map(function (q) { return [q[2], q[3]]; }) } } : {}, { lean: p.lean, head: { tilt: p.tilt, turn: p.turn, nod: p.nod }, arms: p.a.map(function (a, i) { return { elRel: [a[0], a[1]], rel: [a[2], a[3]], rot: a[4], hand: hands[i] || "relaxed" }; }) }); } };
})();
if (typeof module !== "undefined") module.exports = MOCAP;
