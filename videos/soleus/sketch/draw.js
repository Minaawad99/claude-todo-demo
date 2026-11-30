/* «العضلة المستخبية في رجلك» — the episode's own drawings (sketch style). Called at render time, so they use the shared
   sketch helpers (f, G, T, P, INK, ORANGE…) from scenes.js. Panel units: 640 × 786.
   Anatomy after Gray's Anatomy (plates 437–440, the back of the leg) and standard lateral calf diagrams: the gastrocnemius is
   the big two-bellied muscle on top, ending at mid-calf; the soleus lies under it, starts just below the knee (fibula and
   tibia), is broad and flat, shows on both sides below the gastrocnemius, and runs into the Achilles tendon to the heel.
   The capillary-and-fibre block is cut open the way «طب إزاي؟» v20 draws molecules passing into tissue. */
var SL = (function () {
var PANTS = "#3b3f4a", PANTSD = "#2a2d36", SKIN = "#e0a98a", SKIND = "#c07f62", MUS = "#c1584c", SOLM = "#8f3a30", MUSD = "#93392f", MUSL = "#e08a78", SOL = "#d0703a", TEND = "#efe3c8",
    BONE = "#efe6cf", BONED = "#cdbf9c", SUGAR = "#e9b949", RBC = "#b8433a", SHOE = "#2e2a26", WOODC = "#a9784d", WOODD = "#7c5434";
function pts(a) { return a.map(function (p) { return f(p[0]) + " " + f(p[1]); }); }
function smooth(a, close) {   // a quadratic spline through the midpoints (same as the person kit's outlines)
  var d = "M" + f(a[0][0]) + " " + f(a[0][1]);
  for (var i = 1; i < a.length; i++) { var m = [(a[i - 1][0] + a[i][0]) / 2, (a[i - 1][1] + a[i][1]) / 2]; d += " Q" + f(a[i - 1][0]) + " " + f(a[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); }
  var L = a[a.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f(a[0][0]) + " " + f(a[0][1]) + " Z" : " L" + f(L[0]) + " " + f(L[1]));
}
function shape(a, fill, sw, ex) { return '<path d="' + smooth(a, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(a, col, w, ex) { return '<path d="M' + pts(a).join(" L") + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function curve(a, col, w, ex) { return '<path d="' + smooth(a, false) + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"' + (ex || "") + '/>'; }
function mixc(a, b, k) { var p = function (h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }, x = p(a), y = p(b);
  return "#" + x.map(function (v, i) { return ("0" + Math.round(v + (y[i] - v) * k).toString(16)).slice(-2); }).join(""); }
function life() { return window.LIFE || 1; }

/* ── the seated man at his desk, side view, facing right ──
   o.x, o.floor: the chair's front leg and the floor; o.lift 0..1: the soleus push-up (heel up, ball of the foot stays down);
   o.xray 0..1: the near trouser leg rolled up and the calf cut open (soleus lit by o.sol 0..1); o.face; o.screen glow.
   returns {svg, j} with j the person's joints (knee, ankle, toe, heel…) in panel units */
var S = 1.05;
function seatedPose(lift, t, face, lean) {
  var a = 30 * lift, typing = Math.sin((t || 0) * 9) * 2;
  return { legs: [{ hip: 86, knee: 86, ankle: a }, { hip: 80, knee: 74, ankle: 4 }], lean: lean == null ? 6 : lean, breath: .5 + .5 * Math.sin((t || 0) * 1.6),
    arms: [{ sh: 52 + typing, el: 42, hand: "relaxed" }, { sh: 48 - typing, el: 46, hand: "relaxed" }], face: face || {}, head: { tilt: 4 }, outfit: "office" };
}
function seated(x, hipY, floor, lift, t, face, lean) {
  // both feet flat on the floor at rest; for the push-up the ball of the near foot stays down and only the heel goes up
  var base = seatedPose(lift, t, face, lean);
  function P(near, far, y) { return PERSON.side(Object.assign({ x: x, y: y, s: S, dir: 1 }, base, { legs: [Object.assign({}, base.legs[0], near), Object.assign({}, base.legs[1], far)] })); }
  function low(q) { return Math.max(q[0][1], q[1][1]); }
  var far = { hip: 86, knee: 86, ankle: 0 }, rest = P({ hip: 86, knee: 86, ankle: 0 }, far, hipY), y = hipY + floor - low(rest.joints.foot0), dz = 0;   // the far leg beside the near one, both feet flat
  // the far foot: bend its knee until its sole is on the floor too
  if (lift > 0) { var lo = 0, hi = 40; for (var k = 0; k < 18; k++) { var d = (lo + hi) / 2; if (P({ hip: 86 + d, knee: 86 + d }, far, y).joints.foot0[1][1] > floor) lo = d; else hi = d; } dz = (lo + hi) / 2; }
  return P({ hip: 86 + dz, knee: 86 + dz }, far, y);
}
function chair(x, seatY, floor) {
  var g = "";
  g += line([[x - 10, seatY + 14], [x - 10, floor - 44]], "#3a3a40", 7) + line([[x - 70, floor - 10], [x + 54, floor - 10]], "#3a3a40", 6);
  g += '<circle cx="' + f(x - 70) + '" cy="' + f(floor - 5) + '" r="6" fill="#222" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + f(x + 54) + '" cy="' + f(floor - 5) + '" r="6" fill="#222" stroke="' + INK + '" stroke-width="1.5"/>';
  g += R(x - 72, seatY, 120, 16, "#4a4a52", 2, 6);                                                     // the seat
  g += shape([[x - 86, seatY + 4], [x - 92, seatY - 60], [x - 96, seatY - 150], [x - 78, seatY - 158], [x - 70, seatY - 60], [x - 66, seatY + 4]], "#4a4a52", 2);   // the back
  return g;
}
function desk(x, top, floor, t, glow) {
  var g = R(x, top, 300, 14, WOODC, 2) + R(x + 230, top + 14, 16, floor - top - 14, WOODD, 2) + R(x + 40, top + 14, 10, floor - top - 14, WOODD, 2, 0, ' opacity=".5"');
  // the laptop, open, seen from the side: screen tilted back toward him
  g += '<path d="M' + f(x + 30) + ' ' + f(top) + ' L' + f(x + 120) + ' ' + f(top) + ' L' + f(x + 118) + ' ' + f(top - 5) + ' L' + f(x + 30) + ' ' + f(top - 5) + ' Z" fill="#9aa3ad" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M' + f(x + 118) + ' ' + f(top - 4) + ' L' + f(x + 140) + ' ' + f(top - 92) + ' L' + f(x + 147) + ' ' + f(top - 90) + ' L' + f(x + 125) + ' ' + f(top - 3) + ' Z" fill="#7d8792" stroke="' + INK + '" stroke-width="1.8"/>';
  if (glow) g += '<path d="M' + f(x + 116) + ' ' + f(top - 6) + ' L' + f(x + 139) + ' ' + f(top - 90) + ' L' + f(x + 60) + ' ' + f(top - 70) + ' Z" fill="#cfe0ee" opacity="' + f(.22 + .05 * Math.sin(t * 3)) + '"/>';
  // a mug of tea
  g += R(x + 200, top - 34, 30, 34, "#f6f2ea", 2, 3) + curve([[x + 230, top - 26], [x + 242, top - 22], [x + 240, top - 10], [x + 229, top - 8]], INK, 2);
  for (var i = 0; i < 2; i++) { var u = (t * .5 + i * .5) % 1; g += G("", curve([[x + 210 + i * 10, top - 40 - u * 30], [x + 214 + i * 10, top - 48 - u * 30], [x + 210 + i * 10, top - 56 - u * 30]], "#b7ab92", 2), 1 - u); }
  return g;
}
// the near calf, the trouser rolled to below the knee, drawn along the shank (knee → ankle) of the side-view person
function calfOverlay(j, xray, sol, t) {
  var K = j.knee, A = j.ankle, dx = A[0] - K[0], dy = A[1] - K[1], L = Math.hypot(dx, dy), ang = Math.atan2(dx, dy) * 180 / Math.PI;
  var s = L / 98;   // local units: knee at (0,0), ankle at (0,98); back of the leg is -x (he faces right)
  var tr = "translate(" + f(K[0]) + " " + f(K[1]) + ") rotate(" + f(-ang) + ") scale(" + f(s) + ")";
  var out = [[-16, 16], [-20, 30], [-21, 44], [-17, 60], [-11, 76], [-9, 90], [-8, 100], [9, 100], [10, 86], [11, 60], [12, 36], [13, 16]];
  if (!(xray > 0)) return "";
  var g = shape(out, PANTS, 2.2);
  {
    var gas = [[-15, 18], [-19.5, 30], [-19, 44], [-14, 56], [-8, 60], [-5, 48], [-6, 30], [-8, 18]];
    var so = [[-8, 26], [-15, 40], [-18, 52], [-14, 66], [-10, 78], [-7, 84], [-4, 74], [-2, 54], [-3, 36]];
    var gx = G("", shape(so, mixc(SOLM, SOL, sol), 1.4) + line([[-7, 82], [-7.5, 100]], TEND, 3.2) + G("", shape(gas, MUS, 1.4), 1 - .55 * sol) +
      line([[4, 18], [5, 96]], BONE, 5) + line([[4, 18], [5, 96]], BONED, 1, ' opacity=".8"'), xray);
    if (sol > 0) for (var i = 0; i < 3; i++) { var u = ((t || 0) * .8 + i / 3) % 1; gx += G("", '<circle cx="' + f(-12 + 6 * u) + '" cy="' + f(40 + 36 * u) + '" r="1.6" fill="' + SUGAR + '" stroke="' + INK + '" stroke-width=".5"/>', sol * (1 - u)); }
    g += gx;
  }
  return G(tr, g);
}
function office(o) {
  var t = o.t || 0, floor = o.floor, x = o.x, hipY = floor - 112 * S, g = "";
  g += R(-600, floor, 1840, 400, "#d9cdb2", 0) + line([[-600, floor], [1240, floor]], INK, 2.4);
  g += chair(x, hipY + 6 * S, floor);
  g += desk(x + 64, floor - 172, floor, t, true);
  var p = seated(x, hipY, floor, o.lift || 0, t, o.face, o.lean);
  g += p.svg;
  if (o.roll) g += calfOverlay(p.joints, o.xray || 0, o.sol || 0, t);
  return { svg: g, j: p.joints };
}

/* ── the calf close-up, cut open, side view facing right ──
   (x, floor): the ball of the foot on the floor; s scale; o.lift 0..1 heel up (foot turns about the ball);
   o.cut 0..1 skin opens; o.gas, o.sol 0..1 how lit each muscle is; o.dimGas 0..1; o.pump 0..1 blood running up the veins */
function calf(x, floor, s, o) {
  o = o || {}; var t = o.t || 0, th = 32 * (o.lift || 0) * Math.PI / 180;
  // local foot frame: ball at (0,0); ankle at (-118, -70); heel back at (-150, 0)
  function rot(p) { if (p[0] > 0) return p; return [p[0] * Math.cos(th) - p[1] * Math.sin(th), p[0] * Math.sin(th) + p[1] * Math.cos(th)]; }   // the toes stay flat on the floor; the foot turns about the ball
  var an = rot([-118, -70]);
  var foot = [[-150, -20], [-160, 0], [-140, 14], [-40, 12], [40, 10], [62, 4], [60, -14], [20, -26], [-40, -48], [-90, -76], [-140, -64]].map(rot);
  var g = "";
  // the shank goes straight up from the ankle; the contraction thickens the soleus a little
  var c = o.sol ? .5 + .5 * (o.lift || 0) : 0, k = an;
  function S2(p) { return [k[0] + p[0], k[1] + p[1]]; }
  var leg = [[30, -470], [34, -380], [36, -250], [32, -120], [30, -40], [26, 0], [-40, 6], [-46, -40], [-54, -110], [-76, -200], [-114 - 4 * c, -280], [-130 - 6 * c, -350], [-124, -420], [-112, -500], [-104, -620], [30, -620], [30, -470]].map(S2);
  var bare = o.bare; g += shape(leg, bare ? SKIN : PANTS, 2.6);
  g += '<path d="' + smooth(foot, true) + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // shoe (sneaker) on the foot
  var shoe = [[-158, -4], [-160, 4], [-140, 16], [40, 14], [66, 6], [62, -12], [24, -30], [-30, -46], [-60, -54], [-96, -64], [-148, -46]].map(rot);
  g += '<path d="' + smooth(shoe, true) + '" fill="' + SHOE + '" stroke="' + INK + '" stroke-width="2.6"/>' + line([[-158, 6], [60, 6]].map(rot), "#f4f2ec", 5) +
       line([[-150, -30], [-96, -54]].map(rot), "#5a534c", 2) + line([[-40, -40], [-20, -26], [0, -30]].map(rot), "#f4f2ec", 2);
  if (bare) g += shape([[-44, -6], [-42, -26], [30, -28], [30, -4], [26, 4], [-40, 6]].map(S2), "#f4f2ec", 2);   // sock band
  else g += shape([[-48, 8], [-50, -40], [34, -40], [32, 4]].map(S2), PANTS, 2.6) + line([[-46, -4], [30, -6]].map(S2), PANTSD, 1.6);   // the trouser hem over the shoe
  var cut = clamp(o.cut || 0);
  if (cut > 0) {
    // inside: the tibia (front) and the fibula, the soleus under the gastrocnemius, the Achilles tendon into the heel bone
    var inner = "";
    inner += shape([[8, -460], [22, -460], [24, -300], [22, -120], [24, -30], [6, -30], [6, -120], [8, -300]].map(S2), BONE, 1.8) + line([[16, -440], [15, -60]].map(S2), BONED, 1.5);
    inner += shape([[-14, -440], [-6, -440], [-6, -60], [-12, -60]].map(S2), BONE, 1.5);
    var sol = clamp(o.sol || 0), gasK = 1 - .6 * clamp(o.dimGas || 0);
    var soleus = [[-18, -400], [-46, -390], [-84, -330], [-108 - 4 * c, -280], [-98 - 4 * c, -220], [-72, -170], [-50, -120], [-38, -90], [-26, -100], [-20, -160], [-14, -260], [-12, -340]].map(S2);
    inner += '<path d="' + smooth(soleus, true) + '" fill="' + mixc(SOLM, SOL, sol) + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0; i < 7; i++) inner += curve([[-20 - i * 8, -380 + i * 6], [-30 - i * 9, -300], [-30 - i * 4, -200], [-30 - i * 1.5, -110]].map(S2), sol ? "#a8481f" : MUSD, 1.2, ' opacity=".55"');
    if (sol > 0) inner += '<path d="' + smooth(soleus, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(3 + 2 * Math.sin(t * 4)) + '" opacity="' + f(.6 * sol) + '"/>';
    inner += line([[-34, -110], [-38, -30], [-40, 0]].map(S2), TEND, 9) + line([[-34, -110], [-38, -30], [-40, 0]].map(S2), "#cdbf9c", 1.4);   // Achilles
    inner += shape([[-50, 6], [-58, 30], [-42, 50], [-12, 46], [-6, 20], [-24, 4]].map(function (p) { return [k[0] + p[0] * .9, k[1] + p[1] * .9]; }), BONE, 1.6);   // heel bone (calcaneus)
    var gas = [[-28, -470], [-80, -470], [-122, -420], [-130 - 6 * c, -350], [-118 - 4 * c, -290], [-96, -250], [-70, -232], [-46, -250], [-32, -300], [-24, -380]].map(S2);
    var gi = '<path d="' + smooth(gas, true) + '" fill="' + MUS + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var m = 0; m < 6; m++) gi += curve([[-32 - m * 11, -460], [-40 - m * 12, -380], [-46 - m * 8, -300], [-56 - m * 3, -250]].map(S2), MUSD, 1.2, ' opacity=".55"');
    gi += curve([[-50, -460], [-60, -380], [-70, -300]].map(S2), MUSL, 3, ' opacity=".7"');
    inner += G("", gi, gasK * (o.hideGas ? 1 - o.hideGas : 1));
    // blood: an artery running down between the bones and the soleus, red cells and sugar flowing; with o.sol the sugar
    // leaves the vessel into the working soleus
    if (o.blood) {
      var vb = o.blood, vx = -14;
      inner += G("", line([[vx, -450], [vx - 2, -260], [vx - 4, -90]].map(S2), INK, 17) + line([[vx, -450], [vx - 2, -260], [vx - 4, -90]].map(S2), "#e9c2b4", 13) + line([[vx, -450], [vx - 2, -260], [vx - 4, -90]].map(S2), "#f2d6cb", 6), vb);
      for (var rc = 0; rc < 8; rc++) { var ru = ((t * .32 + rc / 8) % 1), rp = S2([vx - 1 - 3 * ru, -440 + ru * 340]); inner += G("", '<ellipse cx="' + f(rp[0]) + '" cy="' + f(rp[1]) + '" rx="4.5" ry="7" fill="' + RBC + '" stroke="' + INK + '" stroke-width="1.1"/>', vb); }
      for (var sg = 0; sg < 9; sg++) {
        var su = ((t * .32 + sg / 9 + .05) % 1), sy2 = -440 + su * 340, sx2 = vx - 1 - 3 * su, out2 = sol * clamp((su - .15 - .5 * hash(sg)) * 3) * (hash(sg + 7) < .75 ? 1 : 0);
        if (out2 > 0) { sx2 -= out2 * (40 + 30 * hash(sg + 3)); sy2 += out2 * 20; }
        var sp2 = S2([sx2, sy2]); inner += G("", SL_hex(sp2[0], sp2[1], 4.5), vb * (1 - out2 * out2));
      }
    }
    // pump: blood running up the deep veins when the calf squeezes
    if (o.pump) for (var v = 0; v < 5; v++) { var uu = ((t * .7 + v / 5) % 1); var p0 = S2([-4, -40 - uu * 420]); inner += G("", '<path d="M' + f(p0[0] - 6) + ' ' + f(p0[1] + 6) + ' L' + f(p0[0]) + ' ' + f(p0[1] - 4) + ' L' + f(p0[0] + 6) + ' ' + f(p0[1] + 6) + '" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-linecap="round"/>', o.pump * Math.sin(uu * Math.PI)); }
    var id = "cl" + (++CLIPN);
    g += '<clipPath id="' + id + '"><path d="' + smooth(leg, true) + '"/></clipPath>' + G("", '<g clip-path="url(#' + id + ')">' + inner + '</g>', cut) + '<path d="' + smooth(leg, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  } else {
    g += bare ? curve([[-60, -440], [-96, -360], [-90, -280], [-60, -230]].map(S2), SKIND, 2) + curve([[-44, -150], [-46, -60], [-44, -10]].map(S2), SKIND, 1.6)
      : curve([[-80, -420], [-100, -340], [-84, -260]].map(S2), PANTSD, 2.2) + curve([[10, -560], [12, -300], [10, -60]].map(S2), PANTSD, 1.6, ' opacity=".7"');   // cloth folds over the calf, the front crease
  }
  if (bare) g += shape([[-114, -520], [-120, -470], [34, -470], [36, -520]].map(S2), PANTS, 2.4) + line([[-116, -490], [34, -490]].map(S2), PANTSD, 1.6);   // rolled trouser
  return { svg: G("translate(" + f(x) + " " + f(floor) + ") scale(" + s + ")", g), heel: [x + rot([-150, 14])[0] * s, floor + rot([-150, 14])[1] * s], knee: [x + (k[0]) * s, floor + (k[1] - 470) * s], ankle: [x + k[0] * s, floor + k[1] * s] };
}

/* ── capillary over muscle fibres, cut open (molecules after «طب إزاي؟» v20) ──
   (x, y) top-left, w width. o.work 0..1: the fibres work and pull sugar down out of the blood; o.sleep: grey fibres, «z»;
   o.sugar 0..1: how much sugar runs in the blood; o.fat: fat drops ride along too; o.store: the fuel stored inside (glycogen) */
function capillary(x, y, w, o) {
  o = o || {}; var t = o.t || 0, g = "", H = 90, work = clamp(o.work || 0), sl = clamp(o.sleep || 0);
  // the vessel: a tube along the top
  g += R(x - 20, y, w + 40, H, "#e9c2b4", 2.4) + R(x - 20, y + 10, w + 40, H - 20, "#f2d6cb", 0);
  g += line([[x - 20, y + 10], [x + w + 20, y + 10]], "#d7a596", 1.2) + line([[x - 20, y + H - 10], [x + w + 20, y + H - 10]], "#d7a596", 1.2);
  // red cells and sugar running left → right
  var n = 9, sp = (w + 40) / n, v = 60 * life();
  for (var i = 0; i < n; i++) { var cx = x - 20 + ((i * sp + t * v) % (w + 40)), cy = y + 30 + 30 * hash(i); g += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="13" ry="8" fill="' + RBC + '" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="6" ry="3" fill="#9a342c"/>'; }
  var ns = Math.round(16 * (o.sugar == null ? 1 : o.sugar));
  for (var s2 = 0; s2 < ns; s2++) {
    var base = (s2 * (w + 40) / ns + t * v * .9 + hash(s2 + 9) * 30) % (w + 40), sx = x - 20 + base, sy = y + 22 + 46 * hash(s2 + 3);
    // with work, a share of the sugar dips through the wall into the fibres below
    var dive = work > 0 && hash(s2 + 30) < .55 * work ? clamp((base - (w + 40) * (.25 + .4 * hash(s2 + 50))) / 120) : 0;
    if (dive > 0) { sy = sy + dive * (H + 30 + 60 * hash(s2 + 70)); sx = sx - dive * 40; }
    if (dive >= 1) continue;
    g += hex(sx, sy, 6, SUGAR, 1 - dive * .4);
  }
  if (o.fat) for (var q = 0; q < 5; q++) { var fx = x - 20 + ((q * (w + 40) / 5 + t * v * .8 + 40) % (w + 40)), fy = y + 46 + 20 * hash(q + 90); g += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="7" fill="#f3e2a0" stroke="' + INK + '" stroke-width="1.3"/>'; }
  // the fibres below: long rounded tubes with stripes
  var fy0 = y + H + 18, col = mixc(mixc(MUS, "#9aa3ad", sl), ORANGE, .35 * work);
  for (var r = 0; r < (o.rows || 4); r++) {
    var yy = fy0 + r * 40, sq = work ? 2 * Math.sin(t * 6 + r) * work : 0;
    g += '<rect x="' + f(x - 10) + '" y="' + f(yy + sq) + '" width="' + f(w + 20) + '" height="34" rx="17" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var z = x + 14; z < x + w; z += 14) g += line([[z, yy + 6 + sq], [z, yy + 28 + sq]], mixc(MUSD, "#6d6a64", sl), 1.1, ' opacity=".5"');
    if (o.store) for (var b = 0; b < 6; b++) g += '<circle cx="' + f(x + 30 + b * (w - 40) / 5) + '" cy="' + f(yy + 17 + sq) + '" r="' + f(5 * o.store) + '" fill="#f3d58a" stroke="' + INK + '" stroke-width="1"/>';
  }
  if (work > 0) for (var e = 0; e < 5; e++) { var u = ((t * .9 + e / 5) % 1); g += G("", T("⚡", x + 40 + e * (w - 60) / 4, fy0 + 40 * (o.rows || 4) - 10 - u * 20, 20, ORANGE, 800), work * Math.sin(u * Math.PI)); }
  if (sl > 0) for (var zz = 0; zz < 3; zz++) { var uz = ((t * .5 + zz / 3) % 1); g += G("", T("z", x + w - 40 + zz * 14 + uz * 10, fy0 - 4 - uz * 40 - zz * 8, 18 + zz * 5, "#6d6a64", 800), sl * Math.sin(uz * Math.PI)); }
  return g;
}
function SL_hex(x, y, r) { return hex(x, y, r, SUGAR); }
function hex(x, y, r, col, op) {   // a glucose ring as a small hexagon
  var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
  return '<path d="M' + pts(p).join(" L") + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.3"' + (op != null && op < 1 ? ' opacity="' + f(op) + '"' : "") + '/>';
}

/* ── small pictures ── */
function clock(x, y, r, t, k) {   // a wall clock whose hands run (hours pass)
  var g = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; g += line([[x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82], [x + Math.cos(a) * r * .94, y + Math.sin(a) * r * .94]], INK, i % 3 ? 1.5 : 3); }
  var ah = (k || 0) * Math.PI * 2 * 2 / 12 * 1 - Math.PI / 2 + Math.PI / 6 * 9, am = (k || 0) * Math.PI * 4 + t * .6 - Math.PI / 2;
  g += line([[x, y], [x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5]], INK, 4) + line([[x, y], [x + Math.cos(am) * r * .78, y + Math.sin(am) * r * .78]], ORANGE, 3);
  return g + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + INK + '"/>';
}
function pie(x, y, r, part, k, col) {   // a share of a whole: part 0..1, drawn as it grows with k
  var a = part * clamp(k) * Math.PI * 2, g = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#d8cfbc" stroke="' + INK + '" stroke-width="2.4"/>';
  if (a > 0) g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x + Math.sin(a) * r) + ' ' + f(y - Math.cos(a) * r) + ' Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  return g;
}
function queue(t) {   // the analogy: sugar cubes in a queue at a closed window
  var g = R(-62, -58, 50, 92, "#cdbf9c", 2) + R(-56, -44, 38, 34, "#6d6a64", 2) + line([[-56, -44], [-18, -10]], INK, 1.5) + line([[-18, -44], [-56, -10]], INK, 1.5) + T("مقفول", -37, 52, 13, ORANGE, 800);
  for (var i = 0; i < 4; i++) g += hex(-2 + i * 17, 14 + Math.sin(t * 2 + i) * 1.5, 7, SUGAR);
  return g;
}
function lamp(k, t, battery) {   // the analogy: a lamp on the mains (steady) or on a battery (fading)
  var on = battery ? clamp(1 - k) : 1, g = "";
  g += G("", '<circle cx="0" cy="-22" r="' + f(30 + 3 * Math.sin(t * 4)) + '" fill="#f3d58a"/>', .5 * on);
  g += '<path d="M-14 -10 Q-22 -26 -12 -40 Q0 -52 12 -40 Q22 -26 14 -10 Z" fill="' + mixc("#d8cfbc", "#f3d58a", on) + '" stroke="' + INK + '" stroke-width="2"/>' + R(-9, -10, 18, 12, "#9aa3ad", 1.6);
  if (battery) g += R(-14, 16, 28, 40, "#f4f2ec", 2, 3) + R(-6, 12, 12, 5, INK, 0) + R(-10, 52 - 32 * on, 20, 32 * on + .1, on > .3 ? OLIVE : ORANGE, 0);
  else g += curve([[0, 2], [0, 22], [24, 36], [44, 30]], INK, 2.4) + R(44, 22, 14, 16, "#f4f2ec", 2) + line([[58, 26], [64, 26]], INK, 2) + line([[58, 34], [64, 34]], INK, 2);
  return g;
}
function graph(x, y, w, h, k, k2, t) {   // blood sugar after a sugary drink: sitting still vs soleus push-ups
  var g = line([[x, y], [x, y + h], [x + w, y + h]], INK, 2.4);
  function curveOf(peak) { var a = []; for (var i = 0; i <= 30; i++) { var u = i / 30, v = Math.exp(-Math.pow((u - .32) / .22, 2)) * peak + Math.max(0, u - .6) * .1 * peak; a.push([x + u * w, y + h - v * h * .85]); } return a; }
  var A = curveOf(1), B = curveOf(.48);
  function part(a, kk) { var n = Math.max(2, Math.round(a.length * clamp(kk))); return a.slice(0, n); }
  if (k > 0) g += curve(part(A, k), "#6d6a64", 4);
  if (k2 > 0) g += curve(part(B, k2), ORANGE, 5);
  g += T("السكر في الدم", x + 6, y - 10, 15, INK, 800, "end") + T("3 ساعات", x + w, y + h + 22, 14, "#6d6a64", 700, "end") + T("المشروب", x, y + h + 22, 14, "#6d6a64", 700, "end");
  return g;
}
function crowd(x, y, n, k, t) {   // small standing people from the kit, for the 25 volunteers
  var g = "";
  for (var i = 0; i < n; i++) {
    var c = i % 9, r = Math.floor(i / 9), kk = clamp(k * n - i);
    if (kk <= 0) continue;
    var cols = ["#a9c3dc", "#c9a77c", "#b7c48f", "#d79b8e", "#9aa3ad"], sh = cols[i % 5];
    g += G("", PERSON.front({ x: x + c * 58 + (r % 2) * 29, y: y + r * 112, s: .3, legs: "stand", breath: .5 + .5 * Math.sin(t * 1.6 + i), outfit: { base: "casual", colors: { shirt: sh, shirtD: mixc(sh, INK, .2) } },
      arms: [{ rel: [-8, 60], bend: 1, hand: "relaxed" }, { rel: [8, 60], bend: -1, hand: "relaxed" }], face: { eyes: Math.sin(t * 2 + i) > .97 ? .1 : 1, mouth: "smile" } }).svg, kk);
  }
  return g;
}
function heart(x, y, s, t) {
  var b = 1 + .06 * Math.max(0, Math.sin(t * 7));
  return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(s * b) + ")", '<path d="M0 26 C-30 4 -36 -16 -22 -26 C-12 -32 -2 -26 0 -16 C2 -26 12 -32 22 -26 C36 -16 30 4 0 26 Z" fill="' + RBC + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-16 -16 Q-20 -6 -12 2" stroke="#e07a6e" stroke-width="3" fill="none" stroke-linecap="round"/>');
}
function scale(k, t) {   // a bathroom scale reading 1%
  return R(-46, -16, 92, 40, "#f4f2ec", 2, 6) + R(-20, -10, 40, 16, "#2a3a2a", 1.4, 3) + T("1%", 0, 3, 13, "#b7e08a", 800);
}
return { office: office, calf: calf, capillary: capillary, hex: hex, clock: clock, pie: pie, queue: queue, lamp: lamp, graph: graph, crowd: crowd, heart: heart, scale: scale,
  seated: seated, chair: chair, desk: desk, line: line, curve: curve, shape: shape, mixc: mixc, C: { SUGAR: SUGAR, MUS: MUS, SOL: SOL, SKIN: SKIN } };
})();
