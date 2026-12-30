/* The hook of this episode: the shared portrait (videos/_templates/people/portrait.js) putting the red on with the measured stroke. Load after draw.js and portrait.js. */
(function (R) {
var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, lerp = CLOSEUP.lerp || function (a, b, k) { return a + (b - a) * k; }, soft = CLOSEUP.soft;
function at(P, u) { u = clamp(u) * (P.length - 1); var i = Math.min(P.length - 2, Math.floor(u)), k = u - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; }
// the hook: her face, the measured stroke, the hand with the tube
R.whook = function (o) {
  o = o || {}; var S = R.stroke(o.sec == null ? 2.6 : o.sec); S.talk = S.talk.map(function (v) { return v * .72; }); var g = PORTRAIT.shapeOf({ talk: S.talk }), tx = clamp((S.tip[0] + 250) / 380) * 300 - 150, u = (tx + 200) / 400, p = at(g.li, u), q = at(g.lo, u), ty = lerp(p[1], q[1], .4 + .1 * Math.sin((o.sec || 0) * 5)), k = o.k;
  // the colour stays where the bullet has been
  if (k == null) { k = 0; for (var q0 = o.from || 0; q0 <= (o.sec || 0) + .001; q0 += .05) k = Math.max(k, clamp((clamp((R.stroke(q0).tip[0] + 250) / 380) * 300 - 150 + 206) / 400)); }
  return PORTRAIT.woman(Object.assign({}, o, { talk: S.talk, red: k, under: soft([[tx - 14, ty + 34], [tx - 90, ty + 150], [tx - 190, ty + 300]], "#6b2f1a", 110, .5) })) + R.holding({ x: tx, y: ty, rot: (S.tip[2] + 82) * .35 }); };
R.woman = PORTRAIT.woman; R.restLips = PORTRAIT.restLips;
})(RL);
