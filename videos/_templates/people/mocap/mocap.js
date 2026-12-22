/* Real movements for the person kit (retarget.py). MOCAP.pose(name, t) gives {arms, lean, head, ...} to merge into PERSON.front() or
   PERSON.side(); t in seconds, held at both ends. hands: ["relaxed", "open" …] for each arm. */
var MOCAP = (function () {
  var C = {};
  function cr(a, b, c, d, k) { return .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }
  function mix(F, x) { var n = F.length, i = Math.max(0, Math.min(n - 1, Math.floor(x))), k = Math.max(0, Math.min(1, x - i)), g = function (j) { return F[Math.max(0, Math.min(n - 1, j))]; };
    return (function go(a, b, c, d) { if (typeof b === "number") return cr(a, b, c, d, k); if (Array.isArray(b)) return b.map(function (_, q) { return go(a[q], b[q], c[q], d[q]); });
      var o = {}; for (var q in b) o[q] = go(a[q], b[q], c[q], d[q]); return o; })(g(i - 1), g(i), g(i + 1), g(i + 2)); }
  // hands on the head (washing the hair, gripping the temples): the wrists go where they really were beside the head, measured from the
  // head itself, so they touch it whatever the kit's proportions. o: what goes to PERSON.front(), p: pose(), w: 0..1 how much, d: [dx, dy] nudge out / down
  function onHead(o, p, w, d) { var J = PERSON.front(o).joints, s = o.s || 1; d = d || [0, 0]; return p.arms.map(function (a, i) { var sg = i ? 1 : -1, k = Array.isArray(w) ? w[i] : w, to = [J.head[0] + (p.h[i][0] + sg * d[0]) * s, J.head[1] + (p.h[i][1] + d[1]) * s], wr = J.wr[i];
    return Object.assign({}, a, { rel: null, front: true, to: [wr[0] + (to[0] - wr[0]) * k, wr[1] + (to[1] - wr[1]) * k] }); }); }
  return { onHead: onHead, add: function (c) { C[c.name] = c; }, clip: function (n) { return C[n]; },
    pose: function (name, t, hands) { var c = C[name], p = mix(c.f, Math.max(0, Math.min(c.dur, t)) * c.fps); hands = hands || [];
      if (c.view === "side") return { lean: p.lean, arms: p.a.map(function (a, i) { return { sh: a[0], el: a[1], hand: hands[i] || "relaxed" }; }) };
      return { lean: p.lean, h: p.h, head: { tilt: p.tilt, turn: p.turn, nod: p.nod }, arms: p.a.map(function (a, i) { return { elRel: [a[0], a[1]], rel: [a[2], a[3]], rot: a[4], hand: hands[i] || "relaxed" }; }) }; } };
})();
if (typeof module !== "undefined") module.exports = MOCAP;
