/* How the hands move, measured from real clips (refs/SOURCES.md, table 2).
   TAPS.at(t): the finger test at `rate` touches a second (the study's own pace is 2-4 a second); each touch closes in about 0.15 s, as in the measured clips.
   DRUM.at(t, period, phase): 0 = palm on the skin, 1 = top of the lift; the curve is the drummer's median strike (tools/drum_cycle.py): a slow lift, a quick fall. */
var TAPS = (function () {
  var SEQ = ["index", "middle", "ring", "little"], AZ = { index: -12, middle: 0, ring: 7, little: 10 };
  function sm(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function at(t, o) { o = o || {}; var r = o.rate || 3, D = 1 / r, t0 = o.t0 == null ? .35 : o.t0, amp = o.amp == null ? .44 : o.amp, u, i, k, f, g, p;
    if (t < t0) { k = sm((t - t0 + .22) / .22); return { p: TOUCH3D.mix(TOUCH3D.mix(TOUCH.open, TOUCH.index, .3), TOUCH.index, k), f: "index", n: 0, since: 9, az: AZ.index }; }
    i = Math.floor((t - t0) / D + 1e-6); u = (t - t0) / D - i; f = SEQ[i % 4]; g = SEQ[(i + 1) % 4]; k = sm((u - .14) / .74); var q = (u - .13) / .87, lift = q <= 0 ? 0 : .5 - .5 * Math.cos(2 * Math.PI * Math.min(1, q));
    p = TOUCH3D.mix(TOUCH3D.mix(TOUCH[f], TOUCH[g], k), TOUCH.open, amp * lift); return { p: p, f: u > .8 ? g : f, touch: u < .22 || u > .97, last: f, n: i + 1, since: u * D, az: AZ[f] + (AZ[g] - AZ[f]) * k }; }
  return { at: at, SEQ: SEQ };
})();
var DRUM = { C: [0, 0.03, 0.09, 0.19, 0.31, 0.4, 0.5, 0.59, 0.69, 0.77, 0.84, 0.91, 0.98, 1, 0.97, 0.86, 0.66, 0.43, 0.22, 0.08, 0],
  at: function (t, per, ph) { var u = ((t / per + (ph || 0)) % 1 + 1) % 1 * 20, i = Math.floor(u); return this.C[i] + (this.C[Math.min(20, i + 1)] - this.C[i]) * (u - i); } };
