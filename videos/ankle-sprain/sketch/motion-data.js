/* Joint movement measured from real video (never shown, only measured).
   SPRAIN: a real ankle sprain filmed in a tennis match (Fong et al. 2012, Am J Sports Med, case 2, figure 2): degrees of
   inversion (inv) and internal rotation (rot) every 0.02 s, t = seconds after the foot touches the ground.
   STEP: a man's foot coming down a stair, filmed from the front (Magnific footage 6585487, 25 frames a second), tracked frame by
   frame: dx, dy = the shoe from its landing spot in shoe widths, lean = the shank in degrees (+ = to the outer side). */
var AKMOVE = {
  SPRAIN: { t: [-.08, -.06, -.04, -.02, 0, .02, .04, .06, .08, .10, .12, .14, .16, .18, .20],
    inv: [5, 7, 8.8, 12.2, 21, 29.3, 38.6, 45, 47.3, 43.3, 30.6, 18.6, 15, 12, 8], // (the last two: the foot set down again; the film shows a second, smaller roll)
    rot: [-5, -4.4, -3.2, .5, 7.4, 15.6, 22.4, 25.3, 24.6, 23.4, 22.8, 20.9, 17.2, 12.7, 8.9] },
  STEP: { t: [-.44, -.40, -.36, -.32, -.28, -.24, -.20, -.16, -.12, -.08, -.04, 0, .04, .08, .12, .16, .20, .24, .28],
    dx: [.59, .57, .56, .555, .53, .40, .26, .155, .09, .05, .02, 0, 0, 0, 0, 0, 0, 0, 0],
    dy: [-2.13, -1.96, -1.61, -1.36, -1.16, -.95, -.76, -.585, -.40, -.24, -.07, 0, 0, 0, 0, 0, 0, 0, 0],
    lean: [-6, -5, -3, -1.6, 0, 2, 5.3, 6.3, 7.5, 7.5, 8.4, 8.4, 8.8, 10, 11.3, 13.2, 16.1, 16.9, 17.9] },
  // a smooth curve through the measured points (Catmull-Rom in time)
  at: function (set, key, t) { var T = set.t, V = set[key], n = T.length; if (t <= T[0]) return V[0]; if (t >= T[n - 1]) return V[n - 1]; for (var i = 0; i < n - 2 && t > T[i + 1]; i++); var u = (t - T[i]) / (T[i + 1] - T[i]), a = V[Math.max(0, i - 1)], b = V[i], c = V[i + 1], d = V[Math.min(n - 1, i + 2)];
    return b + .5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))); }
};
