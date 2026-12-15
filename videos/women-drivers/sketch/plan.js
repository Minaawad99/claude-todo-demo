/* «الستات والسواقة» — the plan view (from above): real cars traced from a real top-view photo (img/top-silver.jpg →
   trace/top.json), on a road drawn to scale (3.6 m lanes, 4.6 m cars), moving by simple, honest physics:
     - every car has a speed in m/s and a lane; its heading follows its velocity, so a lane change is an S-curve and the
       nose turns into it and back out;
     - braking is a deceleration (7 m/s² on dry asphalt); the brake lights come on with it, the rear wheels leave skid marks
       when it is hard;
     - a crash keeps momentum (equal masses, a little restitution): both cars carry on together, crumple where they met,
       spin from the off-centre blow, throw debris, and slide to a stop on friction.
   Units: world metres (x across the road, y forward/up), screen = (cx + x·ppm, cy − (y − camY)·ppm). The scenes run at
   TS = 0.45 of real time so the eye can follow them (the speeds shown are the real ones).
   Self-contained; needs PERSON (shared person kit) for the driver badges and WD (draw.js) for its helpers and defs. */
var PL = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a";
var Z = WD, f = function (n) { return (+n).toFixed(1); }, line = Z.line, CR = Z.CR, rnd = Z.rnd;
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ss(x) { x = clamp(x); return x * x * (3 - 2 * x); }
var UI = 1, TS = .45, G = 9.81, MU = 7;
var DEFS = '<defs>' +
  '<pattern id="plasph" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#6a6966"/><circle cx="4" cy="5" r="1" fill="#2a2016" opacity=".35"/><circle cx="15" cy="9" r=".8" fill="#fff" opacity=".22"/><circle cx="9" cy="17" r=".9" fill="#2a2016" opacity=".3"/><circle cx="19" cy="19" r=".6" fill="#fff" opacity=".2"/></pattern>' +
  '<pattern id="plgrass" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#a7a56e"/><path d="M3 14 l2 -6 M8 16 l1 -5 M13 12 l2 -6 M16 17 l-1 -5" stroke="#6f7040" stroke-width="1.1" stroke-linecap="round"/></pattern>' +
  '<linearGradient id="plroof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>' +
  '<linearGradient id="plglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55626e"/><stop offset=".5" stop-color="#222a32"/><stop offset="1" stop-color="#3b4651"/></linearGradient>' +
  '<radialGradient id="plcanopy" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#9aa05c"/><stop offset=".6" stop-color="#6c7442"/><stop offset="1" stop-color="#4b5230"/></radialGradient>' +
  '<radialGradient id="plsmoke" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9d4c8" stop-opacity=".85"/><stop offset="1" stop-color="#d9d4c8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="plamber" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb43a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="plred" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3b2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b2a" stop-opacity="0"/></radialGradient>' +
  '<filter id="plshadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs>';

// ─────────────── the car from above, traced from img/top-silver.jpg (nose up); local units = photo pixels about its centre ───────────────
var CX = 312, CY = 205, LEN = 391;   // 391 units = 4.6 m
var TOP = [[303, 10], [290, 12], [276, 13], [263, 16], [251, 21], [239, 27], [232, 37], [227, 49], [224, 62], [223, 76], [223, 90], [225, 103], [227, 116], [226, 130], [226, 147], [226, 161], [225, 175], [224, 188], [226, 202], [226, 216], [226, 230], [226, 244], [224, 257], [222, 271], [222, 284], [221, 298], [222, 312], [224, 325], [227, 338], [230, 351], [233, 364], [236, 377], [243, 388], [254, 394], [267, 398], [281, 399], [294, 401], [308, 401], [322, 401], [336, 400], [349, 399], [363, 397], [375, 392], [385, 384], [390, 372], [393, 359], [396, 346], [399, 334], [402, 321], [403, 307], [404, 293], [403, 280], [402, 266], [399, 253], [399, 239], [399, 225], [399, 211], [399, 197], [401, 184], [399, 170], [399, 156], [398, 143], [399, 130], [399, 112], [401, 99], [401, 85], [401, 71], [400, 57], [397, 45], [391, 33], [382, 24], [370, 19], [357, 15], [344, 13], [331, 11], [317, 10]];
function T(pts) { return pts.map(function (p) { return [p[0] - CX, p[1] - CY]; }); }
var BODYT = T(TOP);
// parts read off the photo's grid (photo pixels)
var WIND = T([[247, 82], [270, 74], [312, 71], [354, 74], [378, 82], [372, 140], [312, 136], [253, 140]]);
var ROOF = T([[255, 140], [312, 136], [370, 140], [368, 283], [312, 286], [258, 283]]);
var SUN = T([[268, 156], [358, 156], [361, 206], [266, 206]]);
var REARW = T([[256, 284], [312, 287], [369, 284], [366, 330], [312, 346], [261, 330]]);
var SIDEL = T([[236, 122], [250, 128], [254, 286], [244, 300], [236, 260]]), SIDER = T([[389, 122], [375, 128], [371, 286], [381, 300], [389, 260]]);
var MIRL = T([[227, 118], [212, 128], [212, 138], [227, 134]]), MIRR = T([[398, 118], [412, 128], [412, 138], [398, 134]]);
var HLL = T([[238, 26], [256, 18], [262, 30], [240, 44]]), HLR = T([[387, 26], [369, 18], [363, 30], [385, 44]]);
var TLL = T([[234, 356], [252, 372], [254, 392], [242, 388]]), TLR = T([[391, 356], [373, 372], [371, 392], [383, 388]]);

// o: {col, brake (0..1), blink "L" | "R" | null, crushF / crushR (0..1 front / rear crumple), crushS ("L"/"R" side dent 0..1),
//     driver: "woman" | "man" (badge), badge: true, t}
function car(x, y, s, rot, o) {
  o = o || {}; var t = o.t || 0, col = o.col || "#9aa3ab", out = "";
  var cf = clamp(o.crushF || 0), crr = clamp(o.crushR || 0), csL = clamp(o.crushL || 0), csR = clamp(o.crushR2 || 0);
  function C(p, i) { var q = [p[0], p[1]];
    if (cf && q[1] < -120) { var u = clamp((-120 - q[1]) / 75); q[1] += cf * 70 * u; q[0] *= 1 - cf * .12 * u; q[0] += (rnd(i * 3.3) - .5) * 6 * cf * u; q[1] += (rnd(i * 1.9) - .5) * 5 * cf * u; }
    if (crr && q[1] > 120) { var v = clamp((q[1] - 120) / 75); q[1] -= crr * 60 * v; q[0] += (rnd(i * 2.7) - .5) * 5 * crr * v; }
    if (csL && q[0] < -60 && Math.abs(q[1] + 40) < 110) { var w = 1 - Math.abs(q[1] + 40) / 110; q[0] += csL * 40 * w * w; }
    if (csR && q[0] > 60 && Math.abs(q[1] + 40) < 110) { var w2 = 1 - Math.abs(q[1] + 40) / 110; q[0] -= csR * 40 * w2 * w2; }
    return q; }
  function CP(pts) { return pts.map(C); }
  var body = BODYT.map(C);
  // shadow, offset toward the bottom right (the light is top left)
  out += '<path d="' + CR(body, true, .7) + '" transform="translate(10 12)" fill="#2a2016" opacity=".35" filter="url(#plshadow)"/>';
  // paint, the side shading, the light along the roof line
  out += '<path d="' + CR(body, true, .7) + '" fill="' + col + '"/>';
  out += Z.clipTo(body, '<rect x="-100" y="-200" width="200" height="400" fill="url(#plroof)"/>' + '<path d="M-60 -190 Q-72 0 -64 190" stroke="#fff" stroke-width="6" opacity=".35" fill="none"/>' + '<path d="M60 -190 Q72 0 64 190" stroke="#000" stroke-width="8" opacity=".18" fill="none"/>');
  out += '<path d="' + CR(body, true, .7) + '" fill="#000" filter="url(#wdsol)" opacity=".7"/>';
  // bonnet creases and the trunk's edge
  out += line(CP(T([[265, 22], [262, 50], [258, 76]])), INK, 1.1, ' opacity=".5"') + line(CP(T([[359, 22], [362, 50], [366, 76]])), INK, 1.1, ' opacity=".5"');
  out += line(CP(T([[264, 352], [312, 358], [360, 352]])), INK, 1.1, ' opacity=".45"');
  // glass: windscreen, side strips, rear window; the roof and the sunroof
  [WIND, REARW, SIDEL, SIDER].forEach(function (g, i) { out += '<path d="' + CR(CP(g), true, .5) + '" fill="url(#plglass)" stroke="' + INK + '" stroke-width="1.6"/>'; });
  out += line(CP(T([[262, 86], [290, 122]])), "#fff", 3, ' opacity=".3"') + line(CP(T([[270, 300], [290, 330]])), "#fff", 3, ' opacity=".25"');
  out += '<path d="' + CR(CP(ROOF), true, .5) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/><path d="' + CR(CP(ROOF), true, .5) + '" fill="url(#plroof)"/>';
  out += '<path d="' + CR(CP(SUN), true, .3) + '" fill="url(#plglass)" stroke="' + INK + '" stroke-width="1.4"/>' + line(CP(T([[276, 162], [300, 200]])), "#fff", 2.4, ' opacity=".3"');
  out += '<path d="' + CR(CP(T([[309, 268], [315, 268], [316, 282], [308, 282]])), true, .5) + '" fill="#2b2d31" stroke="' + INK + '" stroke-width=".8"/>';   // shark-fin aerial
  // door seams along the sides
  out += line(CP(T([[227, 200], [236, 200]])), INK, 1) + line(CP(T([[398, 200], [389, 200]])), INK, 1);
  // mirrors, lamps
  out += Z.solid(CP(MIRL), col, 1.4) + Z.solid(CP(MIRR), col, 1.4);
  out += '<path d="' + CR(CP(HLL), true, .5) + '" fill="#e9f1f5" stroke="' + INK + '" stroke-width="1.2"/><path d="' + CR(CP(HLR), true, .5) + '" fill="#e9f1f5" stroke="' + INK + '" stroke-width="1.2"/>';
  var br = clamp(o.brake || 0);
  out += '<path d="' + CR(CP(TLL), true, .5) + '" fill="' + (br ? "#ff4a32" : "#9c1f1a") + '" stroke="' + INK + '" stroke-width="1.2"/><path d="' + CR(CP(TLR), true, .5) + '" fill="' + (br ? "#ff4a32" : "#9c1f1a") + '" stroke="' + INK + '" stroke-width="1.2"/>';
  if (br) out += '<ellipse cx="-70" cy="180" rx="38" ry="26" fill="url(#plred)" opacity="' + f(br) + '"/><ellipse cx="70" cy="180" rx="38" ry="26" fill="url(#plred)" opacity="' + f(br) + '"/>';
  // indicators: amber at the front and rear corner on the side it turns, blinking at 1.5 Hz
  if (o.blink && Math.sin(t * Math.PI * 3) > 0) { var sx = o.blink === "L" ? -1 : 1; out += '<ellipse cx="' + (sx * 66) + '" cy="-178" rx="26" ry="20" fill="url(#plamber)"/><ellipse cx="' + (sx * 68) + '" cy="176" rx="26" ry="20" fill="url(#plamber)"/>' + '<circle cx="' + (sx * 64) + '" cy="-176" r="6" fill="#ffb43a" stroke="' + INK + '" stroke-width="1"/><circle cx="' + (sx * 66) + '" cy="178" r="6" fill="#ffb43a" stroke="' + INK + '" stroke-width="1"/>'; }
  // crumple marks
  if (cf > .05) out += line(CP(T([[250, 40], [280, 52], [300, 36], [330, 54], [370, 40]])), INK, 1.6) + line(CP(T([[256, 60], [290, 66], [330, 60], [364, 66]])), "#fff", 1.4, ' opacity=".5"');
  if (crr > .05) out += line(CP(T([[250, 372], [290, 362], [320, 376], [372, 364]])), INK, 1.6);
  out += '<path d="' + CR(body, true, .7) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(s) + ')">' + out + '</g>';
  return g;
}
// a round badge with the driver's face, held above the car (does not turn with it)
function badge(x, y, r, who, mood) {
  r *= UI; var id = "plb" + Math.round(x * 7 + y * 13 + r);
  var p = PERSON.front({ x: 0, y: 0, s: 1, outfit: who === "woman" ? "woman" : "office", face: mood || { mouth: "neutral" } });
  // the head sits about 165 units above the hip at s = 1: frame it
  var k = r / 62;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><circle r="' + f(r + 4) + '" fill="' + (who === "woman" ? "#c9a24a" : "#7f97a6") + '" stroke="' + INK + '" stroke-width="2.4"/><clipPath id="' + id + '"><circle r="' + f(r) + '"/></clipPath><g clip-path="url(#' + id + ')"><circle r="' + f(r) + '" fill="#eee5d0"/><g transform="scale(' + f(k) + ') translate(0 ' + 170 + ')">' + p.svg + '</g></g></g>';
}

// ─────────────── the road from above ───────────────
// a straight highway going up: grass verges with trees, a hard shoulder, three lanes (dashed lines, solid edge lines), the
// central reserve with a steel barrier on its posts, kilometre posts. All in world metres; camY is the camera's y.
function highway(V, o) {
  o = o || {}; var out = "", p = V.ppm, w = V.w, h = V.h;
  function X(x) { return V.cx + x * p; }
  function Y(y) { return V.cy - (y - V.camY) * p; }
  var yTop = V.camY + V.cy / p + 10, yBot = V.camY - (h - V.cy) / p - 10;
  out += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="url(#plgrass)"/>';
  // asphalt: the reserve's edge at −6.2 to the hard shoulder's edge at +8.0
  out += '<rect x="' + f(X(-6.2)) + '" y="-10" width="' + f(14.2 * p) + '" height="' + (h + 20) + '" fill="url(#plasph)"/>';
  out += line([[X(-6.2), -10], [X(-6.2), h + 10]], INK, 2.2) + line([[X(8), -10], [X(8), h + 10]], INK, 2.2);
  // central reserve: a strip of grass and the steel barrier on its posts
  out += '<rect x="' + f(X(-9)) + '" y="-10" width="' + f(2.8 * p) + '" height="' + (h + 20) + '" fill="#b7b07e"/>';
  var y0 = Math.floor(yBot / 4) * 4;
  for (var y = y0; y < yTop; y += 4) out += '<rect x="' + f(X(-7.1) - 3) + '" y="' + f(Y(y) - 3) + '" width="6" height="6" fill="#5f666c" stroke="' + INK + '" stroke-width=".8"/>';
  out += '<rect x="' + f(X(-7.1) - 4) + '" y="-10" width="8" height="' + (h + 20) + '" fill="url(#wdsteel)" stroke="' + INK + '" stroke-width="1.2"/>';
  // edge lines (solid white), lane lines (3 m dash, 9 m gap: the real highway rhythm)
  out += '<rect x="' + f(X(-5.4) - 2) + '" y="-10" width="4" height="' + (h + 20) + '" fill="#f4efe2"/><rect x="' + f(X(5.4) - 2) + '" y="-10" width="4" height="' + (h + 20) + '" fill="#f4efe2"/>';
  [-1.8, 1.8].forEach(function (lx) { for (var y = Math.floor(yBot / 12) * 12; y < yTop; y += 12) out += '<rect x="' + f(X(lx) - 2.5) + '" y="' + f(Y(y + 3)) + '" width="5" height="' + f(3 * p) + '" fill="#f4efe2" stroke="' + INK + '" stroke-width=".5"/>'; });
  // the shoulder's rumble strip
  for (y = Math.floor(yBot); y < yTop; y += 1) out += '<rect x="' + f(X(5.9)) + '" y="' + f(Y(y)) + '" width="' + f(.5 * p) + '" height="2" fill="#2a2016" opacity=".25"/>';
  // trees on the verges: canopies with lobes, shade, a cast shadow; fixed to the world so they scroll by
  for (y = Math.floor(yBot / 14) * 14; y < yTop; y += 14) [[-12.5, 0], [11.5, 7]].forEach(function (q, j) { var yy = y + q[1], k = rnd(Math.round(yy) * 1.3 + j), r = (2.2 + k * 1.2) * p, tx = X(q[0] + (k - .5) * 1.6), ty = Y(yy);
    out += tree(tx, ty, r, Math.round(yy) + j); });
  // kilometre posts
  for (y = Math.ceil(yBot / 100) * 100; y < yTop; y += 100) out += '<rect x="' + f(X(8.6)) + '" y="' + f(Y(y) - 8) + '" width="' + f(1.6 * p) + '" height="16" rx="3" fill="#f4efe2" stroke="' + INK + '" stroke-width="1.2"/>' + Z.txt(X(9.4), Y(y) + 5, Math.round(y / 1000 * 10) / 10 + "", 12, INK, 800, "middle", "'Noto Sans'");
  return out;
}
function tree(x, y, r, seed) {
  var pts = [], n = 11;
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (.82 + rnd(seed * 7 + i) * .22); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  var out = '<path d="' + CR(pts, true, 1.2) + '" transform="translate(' + f(r * .35) + ' ' + f(r * .4) + ')" fill="#2a2016" opacity=".28" filter="url(#plshadow)"/>';
  out += '<path d="' + CR(pts, true, 1.2) + '" fill="url(#plcanopy)" stroke="' + INK + '" stroke-width="1.6"/>';
  for (i = 0; i < 5; i++) { var a2 = rnd(seed + i) * 6.28, d = r * .45 * rnd(seed * 3 + i); out += '<path d="M' + f(x + Math.cos(a2) * d - r * .2) + ' ' + f(y + Math.sin(a2) * d) + ' q' + f(r * .2) + ' ' + f(-r * .22) + ' ' + f(r * .4) + ' 0" fill="none" stroke="#4b5230" stroke-width="1.2" opacity=".7"/>'; }
  return out;
}
// a four-way junction from above: two 2-lane roads crossing, kerbs with rounded corners, pavements, zebra crossings,
// stop lines, lane arrows, the traffic lights on their poles (lit colour per approach)
function junction(V, o) {
  o = o || {}; var out = "", p = V.ppm, w = V.w, h = V.h;
  function X(x) { return V.cx + x * p; }
  function Y(y) { return V.cy - (y - V.camY) * p; }
  var R = 7.2;   // half width of each road (2 lanes each way × 3.6)
  out += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#d8ceb4"/>';
  // blocks (pavement corners) with their kerbs
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
    var x0 = q[0] > 0 ? X(R) : Math.min(0, X(-R)), x1 = q[0] > 0 ? Math.max(w, X(R)) : X(-R), y0 = q[1] > 0 ? Math.min(0, Y(R)) : Y(-R), y1 = q[1] > 0 ? Y(R) : Math.max(h, Y(-R));
    out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(x1 - x0) + '" height="' + f(y1 - y0) + '" fill="#cdbf9f"/>';
    for (var gx = x0; gx < x1; gx += 24) out += '<path d="M' + f(gx) + ' ' + f(y0) + ' V' + f(y1) + '" stroke="#b5a785" stroke-width="1"/>';
    for (var gy = y0; gy < y1; gy += 24) out += '<path d="M' + f(x0) + ' ' + f(gy) + ' H' + f(x1) + '" stroke="#b5a785" stroke-width="1"/>';
  });
  out += '<rect x="' + f(X(-R)) + '" y="-10" width="' + f(2 * R * p) + '" height="' + (h + 20) + '" fill="url(#plasph)"/><rect x="-10" y="' + f(Y(R)) + '" width="' + (w + 20) + '" height="' + f(2 * R * p) + '" fill="url(#plasph)"/>';
  // kerb lines
  out += line([[X(-R), -10], [X(-R), Y(R)]], INK, 2.4) + line([[X(R), -10], [X(R), Y(R)]], INK, 2.4) + line([[X(-R), Y(-R)], [X(-R), h + 10]], INK, 2.4) + line([[X(R), Y(-R)], [X(R), h + 10]], INK, 2.4);
  out += line([[-10, Y(R)], [X(-R), Y(R)]], INK, 2.4) + line([[X(R), Y(R)], [w + 10, Y(R)]], INK, 2.4) + line([[-10, Y(-R)], [X(-R), Y(-R)]], INK, 2.4) + line([[X(R), Y(-R)], [w + 10, Y(-R)]], INK, 2.4);
  // centre lines (double yellow) and lane dashes outside the box
  function dash(x0, y0, x1, y1) { return '<path d="M' + f(x0) + ' ' + f(y0) + ' L' + f(x1) + ' ' + f(y1) + '" stroke="#f4efe2" stroke-width="4" stroke-dasharray="' + f(3 * p) + ' ' + f(5 * p) + '"/>'; }
  out += line([[X(-.15), -10], [X(-.15), Y(R + 5)]], "#e2b23a", 3) + line([[X(.15), -10], [X(.15), Y(R + 5)]], "#e2b23a", 3) + line([[X(-.15), Y(-R - 5)], [X(-.15), h + 10]], "#e2b23a", 3) + line([[X(.15), Y(-R - 5)], [X(.15), h + 10]], "#e2b23a", 3);
  out += line([[-10, Y(-.15)], [X(-R - 5), Y(-.15)]], "#e2b23a", 3) + line([[-10, Y(.15)], [X(-R - 5), Y(.15)]], "#e2b23a", 3) + line([[X(R + 5), Y(-.15)], [w + 10, Y(-.15)]], "#e2b23a", 3) + line([[X(R + 5), Y(.15)], [w + 10, Y(.15)]], "#e2b23a", 3);
  out += dash(X(3.6), Y(R + 5), X(3.6), -10) + dash(X(-3.6), Y(R + 5), X(-3.6), -10) + dash(X(3.6), Y(-R - 5), X(3.6), h + 10) + dash(X(-3.6), Y(-R - 5), X(-3.6), h + 10);
  out += dash(X(-R - 5), Y(3.6), -10, Y(3.6)) + dash(X(-R - 5), Y(-3.6), -10, Y(-3.6)) + dash(X(R + 5), Y(3.6), w + 10, Y(3.6)) + dash(X(R + 5), Y(-3.6), w + 10, Y(-3.6));
  // zebra crossings and stop lines on all four arms
  function zebraV(yc) { var s = ""; for (var k = -R + .5; k < R; k += 1.2) s += '<rect x="' + f(X(k)) + '" y="' + f(Y(yc + 1.6)) + '" width="' + f(.6 * p) + '" height="' + f(3.2 * p) + '" fill="#f4efe2" stroke="' + INK + '" stroke-width=".5"/>'; return s; }
  function zebraH(xc) { var s = ""; for (var k = -R + .5; k < R; k += 1.2) s += '<rect x="' + f(X(xc - 1.6)) + '" y="' + f(Y(k + .6)) + '" width="' + f(3.2 * p) + '" height="' + f(.6 * p) + '" fill="#f4efe2" stroke="' + INK + '" stroke-width=".5"/>'; return s; }
  out += zebraV(R + 2.4) + zebraV(-R - 2.4) + zebraH(R + 2.4) + zebraH(-R - 2.4);
  out += '<rect x="' + f(X(0)) + '" y="' + f(Y(-R - 4.6)) + '" width="' + f(R * p) + '" height="5" fill="#f4efe2"/>' + '<rect x="' + f(X(-R - 4.6)) + '" y="' + f(Y(0)) + '" width="5" height="' + f(R * p) + '" fill="#f4efe2"/>';
  // the traffic lights: a pole on the corner, the arm over the lanes, a head with three lamps; the lit one glows
  function lights(px, py, ax, ay, state) {
    var s = line([[px, py], [ax, ay]], "#4a4f55", 6) + line([[px, py], [ax, ay]], "#8d969d", 3) + Z.circ(px, py, 7, "#5f666c", 1.6);
    var cols = { red: "#ff3b2a", amber: "#ffb43a", green: "#3fc46a" }, order = ["red", "amber", "green"];
    s += '<rect x="' + f(ax - 12) + '" y="' + f(ay - 30) + '" width="24" height="60" rx="5" fill="#1c1d20" stroke="' + INK + '" stroke-width="1.6"/>';
    order.forEach(function (c, i) { var on = c === state; s += '<circle cx="' + f(ax) + '" cy="' + f(ay - 18 + i * 18) + '" r="7" fill="' + (on ? cols[c] : "#3a3d43") + '"/>' + (on ? '<circle cx="' + f(ax) + '" cy="' + f(ay - 18 + i * 18) + '" r="22" fill="' + cols[c] + '" opacity=".35"/>' : ""); });
    return s; }
  out += lights(X(R + 1.2), Y(-R - 1.2), X(3.6), Y(-R - 1.2), o.ns || "green") + lights(X(-R - 1.2), Y(-R - 1.2), X(-R - 1.2), Y(-3.6), o.ew || "red");
  return out;
}

// ─────────────── the simulations ───────────────
// A car's state over time is integrated from t = 0 each frame (deterministic): position, speed, heading, brake, the skid
// marks behind it. A "plan" is a list of events: {t, v (target speed, m/s), a (how fast to get there, m/s²), lane (target x),
// dur (lane-change time), blink}.
function simCar(c, tEnd, dt) {
  var st = { x: c.x, y: c.y, v: c.v, rot: c.rot || 0, brake: 0, blink: null, skid: [], lane: c.x, lx0: c.x, lt0: -1, ldur: 1 }, ev = c.plan || [], i, tt;
  var target = c.v, acc = 2;
  for (tt = 0; tt <= tEnd + 1e-6; tt += dt) {
    ev.forEach(function (e) { if (Math.abs(e.t - tt) < dt / 2) { if (e.v != null) { target = e.v; acc = e.a || 2; } if (e.lane != null) { st.lx0 = st.x; st.lane = e.lane; st.lt0 = tt; st.ldur = e.dur || 2; } if (e.blink !== undefined) st.blink = e.blink; } });
    var dv = target - st.v, step = Math.sign(dv) * Math.min(Math.abs(dv), acc * dt);
    st.brake = dv < -.1 ? clamp(acc / 4) : 0;
    st.v += step;
    var nx = st.lt0 >= 0 ? lerp(st.lx0, st.lane, ss((tt - st.lt0) / st.ldur)) : st.x, ny = st.y + st.v * dt;
    var dx = nx - st.x, dy = ny - st.y;
    if (dx * dx + dy * dy > 1e-8) st.rot = Math.atan2(dx, dy) * 180 / Math.PI;
    st.x = nx; st.y = ny;
    if (st.brake > .9 && st.v > 2) st.skid.push([st.x, st.y]); else if (st.skid.length && st.skid[st.skid.length - 1] !== null) st.skid.push(null);
  }
  return st;
}
function skidMarks(V, pts, rot) {
  // two dark streaks under the rear wheels (±0.8 m across, 1.6 m behind the centre)
  var out = "", segs = [[]];
  pts.forEach(function (q) { if (q === null) segs.push([]); else segs[segs.length - 1].push(q); });
  segs.forEach(function (sg) { if (sg.length < 2) return; [-.8, .8].forEach(function (ox) {
    out += '<path d="M' + sg.map(function (q) { return f(V.cx + (q[0] + ox) * V.ppm) + " " + f(V.cy - (q[1] - 1.6 - V.camY) * V.ppm); }).join(" L") + '" stroke="#1b1a18" stroke-width="' + f(.24 * V.ppm) + '" fill="none" opacity=".55" stroke-linecap="round"/>'; }); });
  return out;
}
function speedTag(x, y, kmh, col) { var w = 74; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(UI) + ')"><rect x="' + f(-w / 2) + '" y="-14" width="' + w + '" height="26" rx="6" fill="' + col + '" stroke="' + INK + '" stroke-width="1.4"/>' + Z.txt(0, 6, Math.round(kmh) + " كم/س", 15, "#fbf8f1", 800) + '</g>'; }

function S(V, x, y) { return [V.cx + x * V.ppm, V.cy - (y - V.camY) * V.ppm]; }
var CARS = { woman: "#c9a24a", man: "#7f97a6", other: "#d9d6cf", other2: "#a9a49a", truck: "#b9b4a8" };

// Scene «عادات»: two roads side by side, the same stretch of highway. Left: the woman at 90, she signals, moves out, passes a
// slow car, signals and moves back. Right: the man at 140, no signal ever: he undertakes on the right, is boxed in, cuts in
// tight in front of a car, brakes hard behind the next one, swerves out. Each camera rides with its car.
function habitsW(u, V) {
  var t = u * TS, out = "", dt = 1 / 120, s = V.ppm / 85;
  var W = simCar({ x: 0, y: 0, v: 25, plan: [{ t: .4, blink: "L" }, { t: 1.2, lane: -3.6, dur: 2.4 }, { t: 3.7, blink: null }, { t: 4.6, blink: "R" }, { t: 5.4, lane: 0, dur: 2.4 }, { t: 7.9, blink: null }] }, t, dt);
  var T1 = simCar({ x: 0, y: 26, v: 20 }, t, dt), T2 = simCar({ x: 3.6, y: 8, v: 22 }, t, dt), T3 = simCar({ x: -3.6, y: -30, v: 26 }, t, dt);
  V.camY = W.y + 6;
  out += highway(V);
  [[T1, CARS.other], [T2, CARS.other2], [T3, CARS.other], [W, CARS.woman]].forEach(function (q) { var c = q[0], p = S(V, c.x, c.y); out += car(p[0], p[1], s, c.rot, { col: q[1], brake: c.brake, blink: c.blink, t: t }); });
  var pw = S(V, W.x, W.y);
  return out + header(V, "woman", W.v * 3.6, OLIVE, { mouth: "smile" }) + ring(pw, s, OLIVE);
}
function habitsM(u, V) {
  var t = u * TS, out = "", dt = 1 / 120, s = V.ppm / 85;
  var M = simCar({ x: 0, y: -10, v: 39, plan: [{ t: .5, lane: 3.6, dur: .7 }, { t: 3.0, lane: 0, dur: .7 }, { t: 4.2, v: 25, a: 8 }, { t: 4.8, lane: -3.6, dur: .7 }, { t: 5.2, v: 40, a: 3 }] }, t, dt);
  var T0 = simCar({ x: 0, y: 6, v: 25 }, t, dt), T1 = simCar({ x: 0, y: 30, v: 20 }, t, dt), T2 = simCar({ x: 3.6, y: 70, v: 24 }, t, dt), T3 = simCar({ x: 0, y: 70, v: 24 }, t, dt), T4 = simCar({ x: -3.6, y: 4, v: 26 }, t, dt);
  V.camY = M.y + 6;
  out += highway(V) + skidMarks(V, M.skid);
  [[T0, CARS.other2], [T1, CARS.other], [T2, CARS.other2], [T3, CARS.other], [T4, CARS.other], [M, CARS.man]].forEach(function (q) { var c = q[0], p = S(V, c.x, c.y); out += car(p[0], p[1], s, c.rot, { col: q[1], brake: c.brake, blink: c.blink, t: t }); });
  var pm = S(V, M.x, M.y);
  return out + header(V, "man", M.v * 3.6, ORANGE, { mouth: "grin" }) + ring(pm, s, ORANGE);
}
// a card fixed at the top of a half: the driver's face and the speed; a coloured ring on the road under the car it follows
function header(V, who, kmh, col, mood) {
  var x = V.w / 2, y = (22 + 32) * UI;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(UI) + ') translate(' + f(-x) + ' ' + f(-y) + ')"><rect x="' + f(x - 92) + '" y="' + f(y - 40) + '" width="184" height="80" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + (function () { var k = UI; UI = 1; var r = badge(x - 50, y, 30, who, mood) + speedTag(x + 34, y, kmh, col); UI = k; return r; })() + '</g>';
}
function ring(p, s, col) { return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(150 * s) + '" ry="' + f(240 * s) + '" fill="none" stroke="#fbf8f1" stroke-width="6" opacity=".8"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(150 * s) + '" ry="' + f(240 * s) + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-dasharray="8 6" opacity=".9"/>'; }
function sceneHabits(u, V) {
  UI = V.h / 786;
  var h = V.w / 2, out = "";
  [[habitsW, 0], [habitsM, h]].forEach(function (q, i) { var v = { ppm: V.ppm, w: h, h: V.h, cx: h * .47, cy: V.cy, camY: 0 }, id = "plh" + i;
    out += '<clipPath id="' + id + '"><rect width="' + f(h) + '" height="' + f(V.h) + '"/></clipPath><g transform="translate(' + f(q[1]) + ' 0)"><g clip-path="url(#' + id + ')">' + q[0](u, v) + '</g></g>'; });
  return out + '<rect x="' + f(h - 3) + '" y="0" width="6" height="' + f(V.h) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="2"/>';
}
// Scene «الحادثة»: the man tailgates at 130 in the fast lane; the car ahead brakes; he brakes 0.9 s late; he hits it.
// Momentum is kept: equal masses, restitution 0.15; the off-centre blow spins them; both slide to a stop at 7 m/s².
function crashSim(t) {
  var dt = 1 / 240, A = { x: -3.6, y: 26, v: 27, vx: 0, rot: 0, w: 0, brake: 0, crush: 0, skid: [] }, B = { x: -3.3, y: 0, v: 36, vx: 0, rot: 0, w: 0, brake: 0, crush: 0, skid: [] }, hit = -1, hp = null, tt;
  for (tt = 0; tt <= t + 1e-6; tt += dt) {
    if (hit < 0) {
      if (tt > .6) { A.v = Math.max(0, A.v - MU * dt); A.brake = 1; }          // the car ahead brakes for traffic
      if (tt > 1.5) { B.v = Math.max(0, B.v - MU * dt); B.brake = 1; B.skid.push([B.x, B.y]); }   // he reacts 0.9 s late
      A.y += A.v * dt; B.y += B.v * dt;
      if (A.y - B.y <= 4.5) {   // bumpers meet (car length 4.6)
        hit = tt; hp = [(A.x + B.x) / 2, A.y - 2.3]; var e = .15, va = A.v, vb = B.v;
        A.v = (va + vb) / 2 + e * (vb - va) / 2; B.v = (va + vb) / 2 - e * (vb - va) / 2;
        A.w = -38; B.w = 52; A.vx = -1.6; B.vx = 1.2;   // the blow lands 0.3 m off centre: they spin apart
        B.skid.push(null);
      }
    } else {
      var k = tt - hit;
      [A, B].forEach(function (c) { c.v = Math.max(0, c.v - MU * dt); c.vx *= Math.pow(.2, dt); c.w *= Math.pow(.35, dt);
        var r = c.rot * Math.PI / 180; c.y += c.v * dt; c.x += c.vx * dt; c.rot += c.w * dt; if (c.v > 1) c.skid.push([c.x, c.y]); });
      A.crush = clamp(k / .08); B.crush = clamp(k / .08); A.brake = 0; B.brake = 0;
    }
  }
  return { A: A, B: B, hit: hit, hp: hp };
}
function sceneCrash(u, V) {
  UI = V.h / 786;
  var t = u * TS, out = "", s = V.ppm / 85, R = crashSim(t), A = R.A, B = R.B;
  V.camY = A.y - 1;
  out += highway(V);
  out += skidMarks(V, B.skid) + skidMarks(V, A.skid);
  var pa = S(V, A.x, A.y), pb = S(V, B.x, B.y);
  out += car(pa[0], pa[1], s, A.rot, { col: CARS.other, brake: A.brake, crushR: A.crush, t: t }) + car(pb[0], pb[1], s, B.rot, { col: CARS.man, brake: B.brake, crushF: B.crush, t: t });
  if (R.hit > 0) { var k = t - R.hit, ip = S(V, R.hp[0], R.hp[1]);
    // debris: bits of lamp glass and bumper thrown forward (they keep the cars' speed) and sideways, sliding to rest
    for (var i = 0; i < 18; i++) { var a = (rnd(i) - .5) * 2.4, sp = 3 + rnd(i + 30) * 8, d = sp * (1 - Math.exp(-2.5 * k)) / 2.5, v0 = 20 * (.7 + rnd(i + 7) * .45), kk = Math.min(k, v0 / MU), fw = v0 * kk - MU / 2 * kk * kk;   // carried forward at the cars' speed, sliding to rest on friction
      var q = S(V, R.hp[0] + Math.sin(a) * d, R.hp[1] + Math.cos(a) * d * .5 + fw); out += '<path d="M' + f(q[0]) + ' ' + f(q[1]) + ' l' + f(3 + rnd(i) * 4) + ' -3 l2 5 l-5 2 Z" fill="' + (i % 3 ? "#cfdde6" : "#2b2d31") + '" stroke="' + INK + '" stroke-width=".8"/>'; }
    // a puff of dust and coolant steam at the hit, spreading and fading
    var pr = (10 + 60 * (1 - Math.exp(-3 * k))), po = clamp(1 - k / 2.2);
    out += '<circle cx="' + f(ip[0]) + '" cy="' + f(ip[1]) + '" r="' + f(pr) + '" fill="url(#plsmoke)" opacity="' + f(po) + '"/>';
    if (k < .25) out += '<g opacity="' + f(1 - k / .25) + '">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { var a2 = j / 8 * 6.28; return line([[ip[0] + Math.cos(a2) * 20, ip[1] + Math.sin(a2) * 20], [ip[0] + Math.cos(a2) * 50, ip[1] + Math.sin(a2) * 50]], ORANGE, 4); }).join("") + '</g>';
  }
  out += badge(pb[0] - 74 * UI, pb[1] + 10 * UI, 26, "man", R.hit > 0 ? { mouth: "o", brows: "worried", eyes: 1.25 } : { mouth: "grin" }) + speedTag(pb[0] - 74 * UI, pb[1] + 56 * UI, B.v * 3.6, ORANGE);
  return out;
}
// Scene «من قدام»: a junction; the woman drives through on green at 60; a man runs the red at 90 from the left; she brakes
// (0.8 s reaction, 7 m/s²) but her front hits his side. The two cars carry their shared momentum up and to the right, spin,
// and stop. Her car: front crushed; his: the near side caved in.
function junctionSim(t) {
  var dt = 1 / 240, W = { x: 1.8, y: -36.5, vx: 0, vy: 16.7, rot: 0, w: 0, brake: 0, crush: 0, skid: [] }, M = { x: -46, y: -1.8, vx: 25, vy: 0, rot: 90, w: 0, brake: 0, crush: 0, skid: [] }, hit = -1, tt;
  for (tt = 0; tt <= t + 1e-6; tt += dt) {
    if (hit < 0) {
      if (tt > 1.55) { W.vy = Math.max(0, W.vy - MU * dt); W.brake = 1; W.skid.push([W.x, W.y]); }
      W.y += W.vy * dt; M.x += M.vx * dt;
      if (W.y + 2.3 >= M.y - .9 && Math.abs(W.x - M.x) < 2.6) {   // her bumper meets his side
        hit = tt; var vx = (W.vx + M.vx) / 2, vy = (W.vy + M.vy) / 2;
        W.vx = vx * .8; W.vy = vy * .7; M.vx = vx * 1.2; M.vy = vy * 1.3; W.w = 70; M.w = -95; W.skid.push(null);
      }
    } else {
      [W, M].forEach(function (c) { var sp = Math.hypot(c.vx, c.vy), ns = Math.max(0, sp - 11 * dt), k = sp > 0 ? ns / sp : 0; c.vx *= k; c.vy *= k; c.w *= Math.pow(.3, dt);
        c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.w * dt; if (sp > 1) c.skid.push([c.x, c.y]); });
      var q = clamp((tt - hit) / .08); W.crush = q; M.crush = q; W.brake = 0;
    }
  }
  return { W: W, M: M, hit: hit };
}
function sceneJunction(u, V) {
  UI = V.h / 786;
  var t = u * TS, out = "", s = V.ppm / 85, R = junctionSim(t), W = R.W, M = R.M;
  // after the hit the camera drifts to keep both sliding cars in view
  var kc = R.hit > 0 ? ss((t - R.hit) / 1.2) : 0, mx = (W.x + M.x) / 2, my = (W.y + M.y) / 2;
  V.camY = my * kc * .8; V.cx = V.w / 2 - mx * V.ppm * kc * .8;
  out += junction(V, { ns: "green", ew: "red" });
  out += skidMarks(V, W.skid) + skidMarks(V, M.skid);
  var pw = S(V, W.x, W.y), pm = S(V, M.x, M.y);
  out += car(pm[0], pm[1], s, M.rot, { col: CARS.man, crushL: M.crush, t: t }) + car(pw[0], pw[1], s, W.rot, { col: CARS.woman, brake: W.brake, crushF: W.crush, t: t });
  if (R.hit > 0) { var k = t - R.hit, ip = S(V, (W.x + M.x) / 2, (W.y + M.y) / 2);
    out += '<circle cx="' + f(ip[0]) + '" cy="' + f(ip[1]) + '" r="' + f(10 + 55 * (1 - Math.exp(-3 * k))) + '" fill="url(#plsmoke)" opacity="' + f(clamp(1 - k / 2.2)) + '"/>';
    for (var i = 0; i < 14; i++) { var a = rnd(i) * 6.28, d = (3 + rnd(i + 9) * 6) * (1 - Math.exp(-2.5 * k)) / 2.5 * V.ppm; out += '<path d="M' + f(ip[0] + Math.cos(a) * d) + ' ' + f(ip[1] + Math.sin(a) * d) + ' l4 -3 l2 5 l-5 2 Z" fill="' + (i % 3 ? "#cfdde6" : "#c9a24a") + '" stroke="' + INK + '" stroke-width=".8"/>'; }
    if (k < .25) out += '<g opacity="' + f(1 - k / .25) + '">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { var a2 = j / 8 * 6.28; return line([[ip[0] + Math.cos(a2) * 20, ip[1] + Math.sin(a2) * 20], [ip[0] + Math.cos(a2) * 50, ip[1] + Math.sin(a2) * 50]], ORANGE, 4); }).join("") + '</g>';
  }
  out += badge(pw[0] + 62 * UI, pw[1] + 40 * UI, 24, "woman", R.hit > 0 ? { mouth: "o", brows: "worried", eyes: 1.25 } : { mouth: "neutral" });
  out += badge(pm[0], pm[1] - 66 * UI, 24, "man", { mouth: R.hit > 0 ? "o" : "grin", brows: R.hit > 0 ? "worried" : "neutral" });
  if (R.hit < 0) out += speedTag(pw[0] + 62 * UI, pw[1] + 84 * UI, W.vy * 3.6, OLIVE) + speedTag(pm[0], pm[1] - 22 * UI, M.vx * 3.6, ORANGE);
  return out;
}
// Scene «تعدّيك»: the man at 80 in the middle lane; she comes up at 100, signals, moves out, passes, signals, moves back.
function scenePass(u, V) {
  UI = V.h / 786;
  var t = u * TS, out = "", dt = 1 / 120, s = V.ppm / 85;
  var M = simCar({ x: 0, y: 0, v: 22.2 }, t, dt);
  var W = simCar({ x: 0, y: -16, v: 27.8, plan: [{ t: .2, blink: "L" }, { t: .9, lane: -3.6, dur: 2.2 }, { t: 3.1, blink: null }, { t: 4.4, blink: "R" }, { t: 5.2, lane: 0, dur: 2.4 }, { t: 7.6, blink: null }] }, t, dt);
  V.camY = M.y + 4;
  out += highway(V);
  [[M, CARS.man], [W, CARS.woman]].forEach(function (q) { var c = q[0], p = S(V, c.x, c.y); out += car(p[0], p[1], s, c.rot, { col: q[1], brake: c.brake, blink: c.blink, t: t }); });
  var pw = S(V, W.x, W.y), pm = S(V, M.x, M.y);
  out += badge(pm[0] + 74 * UI, pm[1], 26, "man", { mouth: "smile" }) + speedTag(pm[0] + 74 * UI, pm[1] + 44 * UI, M.v * 3.6, "#6d6a64");
  out += badge(pw[0] - 74 * UI, pw[1], 26, "woman", { mouth: "smile" }) + speedTag(pw[0] - 74 * UI, pw[1] + 44 * UI, W.v * 3.6, OLIVE);
  return out;
}
return { DEFS: DEFS, car: car, badge: badge, highway: highway, junction: junction, sceneHabits: sceneHabits, sceneCrash: sceneCrash, sceneJunction: sceneJunction, scenePass: scenePass, TS: TS, crashSim: crashSim, junctionSim: junctionSim };
})();
