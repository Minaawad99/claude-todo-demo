/* «الرصاصة اللي بتفضل جواك» — the episode's own drawings, in the «اسكتش» hand after «البروتين», on the helpers of the ankle
   episode (AK: videos/ankle-sprain/sketch/draw.js). The inside of the leg: a front cut of the right lower thigh and knee
   (the outer side is on the viewer's left), traced from a front-view knee anatomy picture and Gray's plates 430 and 550
   (refs/SOURCES.md). Local units = the panel, 640 × 786. */
var GK = (function () {
var A = AK, C = AK.C, f = A.f, cl = A.clamp, L = A.lerp, E = A.ease, R = A.rnd, CR = A.CR, G = A.G, line = A.line, shape = A.shape, solid = A.solid, vol = A.vol, bone = A.bone, clipTo = A.clipTo, mixc = A.mixc, INK = C.INK;
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
var N = 0, FATC = "#f0cf82", FATD = "#c98f3c", WOOL = "#2f3f5e", WOOLD = "#1b2740", WOOLL = "#6b80a8";
var DEFS = '<defs><linearGradient id="gkcop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3212"/><stop offset=".14" stop-color="#b8662c"/><stop offset=".3" stop-color="#ffe0b8"/><stop offset=".42" stop-color="#d98a48"/><stop offset=".68" stop-color="#a5561f"/><stop offset=".9" stop-color="#57260c"/><stop offset="1" stop-color="#8a4a20"/></linearGradient>' +
  '<linearGradient id="gkmus" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d2a24"/><stop offset=".4" stop-color="#b2473b"/><stop offset="1" stop-color="#73231f"/></linearGradient>' +
  '<radialGradient id="gkfat" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fdf0c4"/><stop offset=".5" stop-color="#f0cf82"/><stop offset="1" stop-color="#cf9743"/></radialGradient>' +
  '<radialGradient id="gkhole" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#12020a"/><stop offset=".7" stop-color="#3a070c"/><stop offset="1" stop-color="#6d1216"/></radialGradient>' +
  '<pattern id="gkwool" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0 V7" stroke="#0f1830" stroke-width="1.8" opacity=".5"/><path d="M3.4 0 V7" stroke="#93a7cc" stroke-width="1" opacity=".32"/></pattern>' +
  '<filter id="gkb3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter><filter id="gkb8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter><filter id="gkb20" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="20"/></filter></defs>';
var K = 3.1;
function P(p) { return [(p[0] - 165) * K + 350, (p[1] - 205) * K + 640]; }
function PP(a) { return a.map(P); }
// the bullet's track: in through the outer skin, to a stop in the muscle beside the bone
var T0 = P([60, 88]), T1 = P([121, 97]), TA = Math.atan2(T1[1] - T0[1], T1[0] - T0[0]);
function track(u) { return [L(T0[0], T1[0], u), L(T0[1], T1[1], u)]; }
// x along the outer skin, the band, the bone … read by y (picture units)
function at(cv, y) { for (var i = 0; i < cv.length - 1; i++) if (y <= cv[i + 1][1]) { var k = (y - cv[i][1]) / (cv[i + 1][1] - cv[i][1]); return L(cv[i][0], cv[i + 1][0], cl(k)); } return cv[cv.length - 1][0]; }
var SKO = [[57, -30], [59, 20], [62, 60], [66, 92], [72, 120], [82, 150], [92, 175], [99, 200], [102, 215], [100, 235], [95, 262], [90, 300]], SKI = [[270, -30], [267, 40], [262, 92], [256, 130], [251, 160], [249, 185], [248, 210], [246, 235], [246, 262], [246, 300]];
var ITB = [[74, -30], [76, 20], [78, 60], [82, 92], [89, 125], [99, 155], [107, 178], [114, 204], [123, 227]];
var FEM = [[149, -30], [148.5, 30], [147, 62], [144, 86], [137.5, 107], [128.5, 125], [121, 145], [119, 165], [119, 182], [122, 196], [128, 203], [137, 205], [147, 203], [154, 196], [159, 188], [166, 183], [174, 182], [182, 185], [188, 192], [194, 199], [204, 202], [214, 199], [221, 190], [224, 176], [222, 160], [215, 142], [205, 126], [195, 107], [188.5, 86], [185.5, 60], [184.5, 30], [184, -30]];
var CAL = [[119, 174], [120, 192], [128, 203.6], [137, 206], [148, 203.6], [155, 196], [161, 187], [154, 189], [146, 195], [137, 197], [129, 194], [124, 186]], CAM = [[183, 185], [189, 193], [196, 200.6], [205, 203], [215, 199.6], [222.6, 189], [224.4, 174], [219, 185], [212, 193], [204, 195], [196, 192], [190, 186]];
var TIB = [[123, 215], [125, 226], [133, 240], [145, 254], [150, 280], [196, 280], [201, 255], [212, 240], [222, 226], [225, 214], [214, 212], [196, 212], [186, 211], [180, 206], [175, 209], [170, 206], [163, 211], [150, 213], [136, 213]];
var FIB = [[124, 238], [129, 230], [138, 230], [144, 237], [143, 250], [141, 280], [129, 280], [127, 252]];
var VL = [[74, -30], [77, 20], [79, 60], [83, 92], [90, 124], [100, 152], [108, 170], [114, 176], [119, 165], [121, 145], [128.5, 125], [137.5, 107], [144, 86], [147, 62], [148.5, 30], [149, -30]];
var VM = [[184, -30], [184.5, 30], [185.5, 60], [188.5, 86], [195, 107], [205, 126], [215, 142], [222, 158], [231, 164], [240, 158], [246, 140], [250, 115], [253, 80], [256, 40], [258, -30]];

// how far the temporary stretch pushes a point away from the track (o.cav 0..1), and how the tissue is pushed for good round the channel
function push(p, cav, head) { if (!cav) return p; var c = track(cl(((p[0] - T0[0]) * Math.cos(TA) + (p[1] - T0[1]) * Math.sin(TA)) / Math.hypot(T1[0] - T0[0], T1[1] - T0[1])) * (head == null ? 1 : head)), dx = p[0] - c[0], dy = p[1] - c[1], d = Math.hypot(dx, dy) || 1, k = cav * 52 * Math.exp(-Math.pow(d / 105, 2)) * Math.min(1, d / 14); return [p[0] + dx / d * k, p[1] + dy / d * k]; }

// ── muscle: bundles of fibres; a bundle the bullet has crossed is torn, its two ends pull back, curl and fray ──
function muscle(reg, o) {
  var n = o.n, sd = o.seed, S = "", ends = "", tips = "", y0 = o.y0, y1 = o.y1, i, j, t = now(), cav = o.cav || 0, hd = o.head == null ? 0 : o.head, tn = o.tension || 0;
  function pt(u, k) { var y = L(y0, y1, k), xl = at(o.l, y), xr = at(o.r, y), uu = u + o.drift * (k - .5); return P([L(xl, xr, uu), y]); }
  function strand(Q, w, c, i, cut) { var g = "", m = mixc(c, "#4b1210", .55), hi = mixc(c, "#ffd9c4", .45);
    g += line(Q, "#4a1512", w + 1.8) + line(Q, c, w);
    g += line(Q.map(function (q) { return [q[0] + w * .27, q[1] + w * .1]; }), m, w * .34, ' opacity=".7"') + line(Q.map(function (q) { return [q[0] - w * .24, q[1] - w * .08]; }), hi, w * .2, ' opacity=".85"');
    for (var z = 0; z < 2; z++) { var of = (z - .5) * w * .42 + (R(i * 7 + z) - .5) * w * .3; g += line(Q.map(function (q) { return [q[0] + of, q[1]]; }), z ? "#6d211d" : "#e08e7c", .8, ' opacity=".6"'); }
    if (cut) { g = [g, ""]; var a = Q[Q.length - 1], b = Q[Q.length - 2], ang = Math.atan2(a[1] - b[1], a[0] - b[0]);   // the torn end: a raw wet face and loose threads
      for (z = 0; z < 6; z++) { var aa = ang + (R(i * 13 + z * 3) - .5) * 1.5, ln = w * (.7 + 1.5 * R(i * 17 + z)), of2 = (z / 5 - .5) * w * .9, sx = a[0] - Math.sin(ang) * of2, sy = a[1] + Math.cos(ang) * of2, wv = Math.sin(t * 2.1 + i + z) * 1.4; g[0] += line([[sx, sy], [sx + Math.cos(aa) * ln * .5, sy + Math.sin(aa) * ln * .5], [sx + Math.cos(aa + .7 * (z % 2 ? 1 : -1)) * ln + wv, sy + Math.sin(aa + .7 * (z % 2 ? 1 : -1)) * ln]], z % 3 ? "#e9a08e" : "#c23a35", w * .15 + .5); }
      g[0] += '<ellipse cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" rx="' + f(w * .3) + '" ry="' + f(w * .52) + '" transform="rotate(' + f(ang * 57.3) + ' ' + f(a[0]) + ' ' + f(a[1]) + ')" fill="#d8453f" stroke="#5e0d10" stroke-width="1"/>'; }
    return g; }
  for (i = 0; i < n; i++) {
    var u = L(-.35, 1.35, (i + .5) / n), w = o.w * (.8 + .45 * R(sd + i * 3)), c = ["#b4483c", "#a53c33", "#c25646", "#98352d", "#bb5042"][Math.floor(R(sd * 3 + i) * 5)], Q = [], hit = null;
    for (j = 0; j <= 14; j++) Q.push(pt(u, j / 14));
    if (o.cut) for (j = 0; j < 14; j++) { // where this bundle crosses the track
      var s0 = side(Q[j]), s1 = side(Q[j + 1]); if (s0 * s1 <= 0) { var kk = s0 / (s0 - s1), h = [L(Q[j][0], Q[j + 1][0], kk), L(Q[j][1], Q[j + 1][1], kk)], uu = along(h); if (uu > -.1 && uu < 1.03) hit = { j: j, k: kk, u: uu, p: h }; break; } }
    if (hit && hd > hit.u) {
      var tr = E(cl((hd - hit.u) / .22)) * (o.settle == null ? 1 : o.settle), gap = (9 + 24 * R(sd * 5 + i)) * tr, D = 0;
      [0, 1].forEach(function (sdx) { var W = [], cur = (R(sd + i * 9 + sdx * 5) - .5) * 34 * tr, rest = 0;
        var pts = sdx ? Q.slice(hit.j + 1).reverse() : Q.slice(0, hit.j + 1); pts = pts.concat([hit.p]);
        // walk back from the cut by "gap" along the bundle
        var end = pts[pts.length - 1], acc = 0, z; for (z = pts.length - 2; z >= 0; z--) { var sg = Math.hypot(pts[z][0] - end[0], pts[z][1] - end[1]); if (acc + sg >= gap) { var q = (gap - acc) / sg; end = [L(end[0], pts[z][0], q), L(end[1], pts[z][1], q)]; break; } acc += sg; end = pts[z]; }
        W = pts.slice(0, Math.max(1, z + 1)); W.push(end); var m = W.length; if (m > 2) W[m - 1] = [end[0] + cur * .5, end[1]], W[m - 2] = [W[m - 2][0] - cur * .12, W[m - 2][1]];
        if (cav) W = W.map(function (p) { return push(p, cav, hd); });
        var sr = strand(W, w * (1 + .1 * tr), mixc(c, "#7d1a18", .25 * tr), i + sdx * 40, true); tips += sr[0]; });
    } else S += strand(Q.map(function (p, j) { p = push(p, cav, hd); if (tn && o.cut) { var d = Math.hypot(p[0] - T1[0], p[1] - T1[1]); } return p; }), w, c, i, false);
  }
  S += ends; if (o.ends) o.ends.push(tips); else S += tips;
  return clipTo(PP(reg).map(function (p) { return push(p, cav, hd); }), '<rect x="-140" y="-460" width="960" height="1500" fill="#6d211d"/>' + S + '<path d="' + CR(PP(reg), true) + '" fill="none" stroke="#3a0d0b" stroke-width="16" opacity=".45" filter="url(#gkb8)"/>') + '<path d="' + CR(PP(reg).map(function (p) { return push(p, cav, hd); }), true) + '" fill="none" stroke="#f0d8cf" stroke-width="3" opacity=".75"/><path d="' + CR(PP(reg).map(function (p) { return push(p, cav, hd); }), true) + '" fill="none" stroke="' + INK + '" stroke-width="1.5"/>';
}
function along(p) { return ((p[0] - T0[0]) * Math.cos(TA) + (p[1] - T0[1]) * Math.sin(TA)) / Math.hypot(T1[0] - T0[0], T1[1] - T0[1]); }
function side(p) { return -(p[0] - T0[0]) * Math.sin(TA) + (p[1] - T0[1]) * Math.cos(TA); }

// ── a band or ligament of white fibres along a curve; cut: 0..1 snaps its fibres at the point "at" (0..1 along) ──
function sheet(cv, w, n, o) { o = o || {}; var S = "", T = "", i, j, k, cut = o.cut || 0, m = cv.length, t = now(), tot = [0]; for (i = 1; i < m; i++) tot.push(tot[i - 1] + Math.hypot(cv[i][0] - cv[i - 1][0], cv[i][1] - cv[i - 1][1]));
  function pos(x) { var d = x * tot[m - 1], z = 1; while (z < m - 1 && tot[z] < d) z++; var q = (d - tot[z - 1]) / (tot[z] - tot[z - 1]), a = cv[z - 1], b = cv[z], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [L(a[0], b[0], q), L(a[1], b[1], q), -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }
  var ed = [[], []]; for (j = 0; j <= 16; j++) { k = pos(j / 16); var ww = w * (1 + (o.flare || .25) * Math.pow(Math.abs(j / 8 - 1), 4)) / 2; ed[0].push([k[0] + k[2] * ww, k[1] + k[3] * ww]); ed[1].unshift([k[0] - k[2] * ww, k[1] - k[3] * ww]); }
  if (!cut) S += '<path d="' + CR(ed[0].concat(ed[1]), true, .8) + '" fill="' + (o.base || "#d9d2c0") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  for (i = 0; i < n; i++) { var u = (i + .5) / n - .5, br = E(cl((cut - R(i * 3 + (o.seed || 1)) * .55) / .4)), c = ["#ffffff", "#f3efe4", "#e2dccb", "#fbf8ef", "#cfc8b6"][Math.floor(R(i * 5 + (o.seed || 1)) * 5)]; c = mixc(c, "#8c8470", cl(u + .1) * .5); var fw = w / n * 1.5;
    function run(a, b, end) { var Q = [], z, cc = 9; for (z = 0; z <= cc; z++) { var x = L(a, b, z / cc), q = pos(x), wd = w * (1 + (o.flare || .25) * Math.pow(Math.abs(x * 2 - 1), 4)), wave = Math.sin(x * 60 + i) * .4, e2 = end ? Math.pow(z / cc, 3) : 0, cu = end ? e2 * br * (R(i * 7 + end) - .5) * 24 + e2 * Math.sin(t * 2 + i) * 1.6 : 0; Q.push([q[0] + q[2] * (u * wd + wave + cu), q[1] + q[3] * (u * wd + wave + cu)]); } return Q; }
    if (br <= 0) { var W = run(0, 1); S += line(W, "#8f8670", fw + .9) + line(W, c, fw); }
    else { var g = (o.gap || .05) * br * (.6 + .9 * R(i * 11)); [[0, (o.at || .5) - g, 1], [1, (o.at || .5) + g, 2]].forEach(function (z) { var W = run(z[0], z[1], z[2]); T += line(W, "#6d6450", fw + 1) + line(W, c, fw); var a = W[W.length - 1]; T += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(fw * .55) + '" fill="#e06a5c"/>'; }); } }
  if (!cut) S += '<path d="' + CR(ed[0].concat(ed[1]), true, .8) + '" fill="url(#aks)"/><path d="' + CR(ed[0].concat(ed[1]), true, .8) + '" fill="none" stroke="' + INK + '" stroke-width="1.5" opacity=".8"/>';
  return S + T; }

// ── fat: packed lobules ──
function fatCells(l, r, y0, y1, d, seed, o) { var S = "", y, i = 0, row = 0; o = o || {}; for (y = y0; y < y1; y += d * .8, row++) { var a = at(l, y), b = at(r, y); for (var x = a + (row % 2) * d * .5; x < b; x += d * .95) { i++; var q = P([x + (R(seed + i) - .5) * d * .5, y + (R(seed + i * 3) - .5) * d * .5]), rr = d * K * (.46 + .16 * R(seed + i * 7)); if (o.skip && o.skip(q)) continue; if (o.push) q = o.push(q); S += '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" rx="' + f(rr) + '" ry="' + f(rr * .88) + '" fill="url(#gkfat)" stroke="#a8722a" stroke-width=".9"/>' + '<path d="M' + f(q[0] - rr * .5) + ' ' + f(q[1] - rr * .25) + ' q' + f(rr * .2) + ' ' + f(-rr * .35) + ' ' + f(rr * .5) + ' ' + f(-rr * .3) + '" stroke="#fffbe6" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".9"/>'; } } return S; }
function vessel(p, w, art, o) { o = o || {}; var c = art ? "#c3202c" : "#3f5f92", d = art ? "#6e0a12" : "#1f3358", h = art ? "#ff9a92" : "#a9c1ea"; return line(p, INK, w + 2.4) + line(p, d, w + .6) + line(p, c, w * .78) + line(p.map(function (q) { return [q[0] - w * .16, q[1] - w * .16]; }), h, w * .22, ' opacity=".9"'); }

// ── the bullet: a 9 mm round-nose, copper jacket, the rifling's grooves, the lead seen at the base; nose at +x; o.mush flattens the nose ──
function bullet(x, y, s, a, o) { o = o || {}; var m = o.mush || 0, r = 17.5, nose = 31 - 7 * m, S = "", i, b = -29;
  var out = [[b, -r + 1.5], [b + 3, -r], [2, -r], [12, -r + 1 + 1.5 * m - 2 * m], [22 - 2 * m, -r + 6.5 - 5 * m], [nose - 2, -5 - 3 * m], [nose, 0], [nose - 2 + 1.4 * m, 5 + 3 * m], [21 - m, r - 6 + 4.5 * m], [12, r - 1], [2, r], [b + 3, r], [b, r - 1.5]], d = CR(out, true, .7);
  S += '<path d="' + d + '" fill="url(#gkcop)" stroke="' + INK + '" stroke-width="2"/>';
  var inn = ""; for (i = 0; i < 6; i++) { var yy = -14 + i * 5.6, sq = Math.sqrt(1 - Math.pow(yy / 18, 2)); inn += '<path d="M' + (b + 2) + ' ' + f(yy - 1.5) + ' L6 ' + f(yy + 1.6) + ' L6 ' + f(yy + 1.6 + 1.8 * sq) + ' L' + (b + 2) + ' ' + f(yy - 1.5 + 1.8 * sq) + ' Z" fill="#4a210b" opacity=".6"/><path d="M' + (b + 2) + ' ' + f(yy - 2.2) + ' L6 ' + f(yy + .9) + '" stroke="#ffe7c8" stroke-width=".7" opacity=".6"/>'; }   // rifling marks
  inn += '<path d="M7 -19 Q11 0 7 19" stroke="#4a210b" stroke-width="1" fill="none" opacity=".5"/>'; if (m) inn += '<path d="M' + f(nose - 6) + ' -9 l3 5 l-4 4 l4 5 l-3 4" stroke="#3a1606" stroke-width="1.2" fill="none"/><path d="M' + f(nose - 11) + ' -12 l3 3 M' + f(nose - 12) + ' 10 l4 -3" stroke="#3a1606" stroke-width="1" fill="none"/>';
  S += A.clipD(d, inn + '<rect x="' + (b - 2) + '" y="-20" width="7" height="40" fill="#2a2016" opacity=".25"/><ellipse cx="6" cy="-7" rx="19" ry="2.4" fill="#fff" opacity=".75" filter="url(#gkb3)"/>');
  S += '<ellipse cx="' + (b + .6) + '" cy="0" rx="4.2" ry="' + f(r - 1.8) + '" fill="#8e9399" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + (b + .2) + '" cy="1" rx="2.4" ry="' + f(r - 6) + '" fill="#5d6269"/><path d="M' + (b - 1.6) + ' -9 q1.4 -4 2.6 -5" stroke="#e6eaee" stroke-width="1.2" fill="none"/>';
  S += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(a) + ") scale(" + f(s) + ")", (o.shadow === 0 ? "" : '<ellipse cx="3" cy="9" rx="33" ry="17" fill="#1a0205" opacity=".45" filter="url(#gkb3)"/>') + S + (o.wet ? '<g opacity="' + o.wet + '"><path d="M-22 -16 q6 9 1 17 q-3 6 2 11 l-7 3 l-3 -29 Z" fill="#8d0f1a" opacity=".85"/><path d="M8 13 q6 -5 13 -2 q-3 6 -11 6 Z" fill="#a8121f" opacity=".9"/><circle cx="14" cy="-10" r="2.6" fill="#b5162a"/><circle cx="-6" cy="11" r="2" fill="#8d0f1a"/></g>' : "")); }

// ════════ the inside of the leg ════════
// o.head: how far the bullet has got (0 at the skin .. 1 stopped); o.cav: the stretch 0..1; o.blood 0..1; o.bullet: false hides it; o.angle: its turn; o.swell
function thighInside(o) {
  o = o || {}; var S = "", h = o.head || 0, cav = o.cav || 0, bl = o.blood || 0, i, t = now(), id = "gkti" + (++N), pu = function (p) { return push(p, cav, h); };
  var skin = PP(SKO).concat(PP(SKI).reverse()).map(pu), torn = cl(h * 4);
  // the leg's own body: skin, then fat
  S += '<rect x="-500" y="-400" width="1700" height="1700" fill="#1c2436"/>' + (o.behind || "");
  S += '<path d="' + CR(skin, true, .9) + '" fill="#b8854a" stroke="' + INK + '" stroke-width="2"/>';
  var ci = '<rect x="-40" y="-40" width="760" height="880" fill="#d8a653"/>';
  var EN = [], skip = h > .02 ? function (q) { return Math.abs(side(q)) < 12 + 5 * R(q[0]) && along(q) < h + .02 && along(q) > -.2; } : null;
  ci += fatCells(SKO, ITB, -26, 262, 5.4, 3, { skip: skip, push: cav ? pu : null });
  ci += fatCells([[258, -30], [252, 90], [246, 130], [236, 162], [228, 185], [226, 210], [214, 240], [200, 262]], SKI, -26, 262, 5.4, 9);
  ci += fatCells([[100, 150], [112, 182], [116, 212], [122, 240], [126, 262]], [[122, 150], [122, 212], [140, 240], [160, 262]], 150, 262, 5, 21);
  // muscles either side of the bone
  ci += muscle(VM, { n: 17, seed: 31, w: 13, y0: -34, y1: 172, drift: -.75, l: [[184, -30], [188, 85], [205, 126], [222, 160], [226, 172]], r: [[258, -30], [253, 80], [246, 140], [238, 172]], cav: 0 });
  ci += muscle(VL, { n: 19, seed: 11, w: 12.5, y0: -34, y1: 180, drift: .8, l: ITB, r: [[149, -30], [147, 60], [137, 108], [121, 145], [116, 180]], cut: true, head: h, cav: cav, settle: o.settle, ends: EN });
  // the bones, the joint
  ci += bone(PP(FIB), { seed: 5, pits: 16, stria: 12 });
  ci += '<path d="' + CR(PP([[112, 196], [150, 176], [200, 176], [234, 196], [234, 222], [172, 224], [112, 222]]), true) + '" fill="#7d3a30"/><path d="' + CR(PP([[150, 180], [172, 176], [196, 182], [192, 214], [172, 216], [154, 212]]), true) + '" fill="#4e1c18" filter="url(#gkb8)"/>';
  ci += sheet(PP([[190, 186], [181, 198], [168, 212]]), 25, 12, { seed: 5, base: "#cfc7b4" });
  ci += sheet(PP([[155, 184], [167, 198], [181, 212]]), 27, 14, { seed: 8 });
  ci += bone(PP(TIB), { seed: 8, pits: 60, stria: 16, pitY: P([0, 214]).concat().slice(1).concat(P([0, 262])[1]) });
  ci += bone(PP(FEM), { seed: 3, pits: 90, stria: 70, pitY: [P([0, 112])[1], P([0, 200])[1]], shine: PP([[158, -30], [156, 60], [152, 100], [144, 135]]), shineW: 9, band: PP([[183, -30], [186, 60], [192, 106], [206, 140], [216, 170]]), bandW: 24, inner: A.band(PP([[150, -40], [149, 40], [146, 80], [138, 108], [126, 135], [121, 165]]), 26, "#7a5a2c", .5) + A.band(PP([[183, -40], [184, 40], [187, 80], [196, 108], [212, 142], [222, 165], [221, 185]]), 44, "#5a3f1c", .5, true) + A.band(PP([[158, -40], [157, 60], [152, 100], [142, 140]]), 16, "#ffffff", .7) });
  ci += line(PP([[127, 128], [140, 121], [158, 124], [172, 126], [188, 122], [204, 128]]), "#a07f4a", 1.6, ' opacity=".6"') + line(PP([[150, 178], [156, 160], [168, 152], [182, 158], [188, 176]]), "#a07f4a", 1.5, ' opacity=".55"');   // the growth line, the groove for the kneecap
  [CAL, CAM].forEach(function (q) { ci += solid(PP(q), "#d6e6ea", 1.5, "aks") + line(PP(q.slice(1, 6)).map(function (p) { return [p[0] - 1, p[1] - 4]; }), "#ffffff", 3, ' opacity=".8"'); });
  ci += solid(PP([[126, 215], [138, 213.4], [152, 213], [162, 211.6], [152, 216.5], [138, 217.5], [127, 218.6]]), "#cfe0e5", 1.2, "aks") + solid(PP([[222, 214.6], [212, 212.8], [197, 212.6], [187, 211.6], [197, 216.4], [211, 217], [222, 218.4]]), "#cfe0e5", 1.2, "aks");
  [[[117, 206], [122, 203], [131, 207.6], [146, 208], [151, 210.6], [146, 213], [131, 213], [118, 214]], [[229, 205], [222, 202], [211, 205.6], [197, 206.6], [192, 209.6], [198, 212], [212, 212.4], [228, 213.4]]].forEach(function (q) { ci += solid(PP(q), "#e8d9b4", 1.6) + line(PP([q[1], q[2], q[3]]).map(function (p) { return [p[0], p[1] + 5]; }), "#b89a62", 1.2) + line(PP([q[1], q[2], q[3]]).map(function (p) { return [p[0], p[1] + 9]; }), "#fff6dc", 1.4); });
  ci += sheet(PP([[121, 160], [114, 182], [113, 206], [121, 226], [131, 242]]), 25, 13, { seed: 2, flare: .4 });   // outer collateral ligament
  ci += sheet(PP([[225, 160], [231, 182], [232, 206], [224, 236], [213, 268]]), 32, 15, { seed: 4, flare: .3 });     // inner collateral ligament
  // the white band on the outside of the thigh
  ci += sheet(PP(ITB).map(pu), 21, 13, { seed: 6, flare: .12, cut: cl((h - .3) * 5), at: .455, gap: .045 });
  // the track: a dark raw channel through skin, fat, band and muscle
  if (h > 0) { var up = [], dn = [], m = 16, uE = Math.min(h, 1); for (i = 0; i <= m; i++) { var u = L(-.02, uE, i / m), q = track(u), wd = (13 + 6 * R(i * 3) + 7 * Math.sin(u * 3.1)) * (i === m ? .5 : 1) + cav * 46 * Math.sin(cl(u * 1.1) * 3.14 * .9), wd2 = (13 + 6 * R(i * 3 + 1) + 7 * Math.sin(u * 3.1)) * (i === m ? .5 : 1) + cav * 46 * Math.sin(cl(u * 1.1) * 3.14 * .9), nx = -Math.sin(TA), ny = Math.cos(TA); up.push([q[0] - nx * wd, q[1] - ny * wd]); dn.unshift([q[0] + nx * wd2, q[1] + ny * wd2]); }
    var hole = up.concat(dn), hd = CR(hole, true, .9);
    var ho = '<path d="' + hd + '" fill="url(#gkhole)" opacity=".93"/><path d="' + hd + '" fill="none" stroke="#7c1218" stroke-width="7" opacity=".8" filter="url(#gkb3)"/><path d="' + hd + '" fill="none" stroke="#2a0508" stroke-width="1.6"/>';
    // raw threads hanging into the channel, and strands of cloth the bullet dragged in
    for (i = 0; i < 30; i++) { var uu = R(i * 3 + 2) * uE, c0 = track(uu), sg = i % 2 ? 1 : -1, wA = 13 + 6 * Math.sin(uu * 3.1) + cav * 44 * Math.sin(cl(uu * 1.1) * 2.8), p0 = [c0[0] + sg * Math.sin(TA) * -wA, c0[1] + sg * Math.cos(TA) * wA], ln = 6 + 9 * R(i * 5), sw = Math.sin(t * 1.8 + i) * 1.5; ho += line([p0, [p0[0] + 3 + sw, p0[1] - sg * ln * .5], [p0[0] + (R(i) - .3) * 12 + sw, p0[1] - sg * ln]], uu < .22 ? "#f1d08a" : uu < .42 ? "#f3efe4" : (i % 3 ? "#d8584c" : "#8f2620"), 1.2 + R(i * 7) * 1.4); }
    ci += ho; }
  if (EN[0]) ci += clipTo(PP(VL).map(pu), EN[0]);
  // small vessels: the artery and vein that loop above the knee, and branches in the fat and muscle; the ones on the track are torn
  var g1 = PP([[134, 122], [122, 127], [112, 124], [106, 114], [104, 104]]), g1v = PP([[132, 129], [121, 134], [109, 130], [101, 119], [98, 107]]);
  ci += vessel(g1v, 7, false) + vessel(g1, 7, true) + vessel(PP([[121, 128], [116, 142], [118, 156]]), 4, true) + vessel(PP([[112, 124], [106, 136], [106, 150]]), 3.4, true);
  if (h < .45) ci += vessel(PP([[104, 104], [101, 92], [103, 76], [99, 58], [104, 38]]), 6.4, true) + vessel(PP([[98, 107], [95, 92], [96, 74], [92, 56], [96, 36]]), 6.4, false);
  else { ci += vessel(PP([[101, 70], [99, 58], [104, 38], [102, 10], [106, -30]]).map(pu), 6.4, true) + vessel(PP([[94, 68], [92, 56], [96, 36], [94, 10], [97, -30]]).map(pu), 6.4, false); }
  if (h < .45) ci += vessel(PP([[104, 38], [102, 10], [106, -30]]), 6.4, true) + vessel(PP([[96, 36], [94, 10], [97, -30]]), 6.4, false);
  // blood: soaking between the fibres, then a pool round the bullet
  if (bl > 0) { var c1 = track(.97), c2 = track(.62), so = "";
    [[c1, 74, 60, .62], [c2, 62, 40, .5], [[c1[0] - 26, c1[1] + 78], 46, 62, .5], [[c1[0] - 60, c1[1] + 40], 60, 40, .45]].forEach(function (q, j) { var k = E(cl(bl * 1.5 - j * .2)); so += '<ellipse cx="' + f(q[0][0]) + '" cy="' + f(q[0][1]) + '" rx="' + f(q[1] * k) + '" ry="' + f(q[2] * k) + '" fill="#6d0510" opacity="' + q[3] + '" filter="url(#gkb8)"/>'; });
    ci += clipTo(PP(VL), so); ci += bloodPool(c1, c2, bl, o); }
  // the bullet, turned a little sideways where it stopped
  if (o.bullet !== false && h > 0) { var bp = track(Math.min(h, 1) - .03), an = o.angle == null ? L(TA * 57.3, TA * 57.3 + 34, E(cl((h - .6) / .4))) : o.angle; ci += bullet(bp[0], bp[1], .96, an, { mush: cl((h - .5) * 2), wet: h > .3 ? cl((h - .3) * 2) : 0 }); if (bl > .3) ci += A.blood(bp[0] - 14, bp[1] + 26, 15, { k: cl((bl - .3) * 1.6), seed: 23, n: 9, drips: 1 }); }
  S += A.clipD(CR(skin, true, .9), ci);
  // the skin's own thickness along the outer edge, with the hole pushed in
  S += skinEdge(SKO, h, pu, true) + skinEdge(SKI, 0, pu, false);
  // the trouser cloth over it
  if (o.cloth !== false) S += cloth(h, pu);
  return S;
}
function bloodPool(c1, c2, bl, o) { var S = A.blood(c1[0] - 4, c1[1] + 6, 44, { k: cl(bl * 1.15), seed: 4, n: 34, drips: 2 }); S += A.blood(c2[0] + 4, c2[1] + 6, 26, { k: cl(bl * 1.4 - .25), seed: 9, n: 22, drips: 1 }); if (bl > .55) S += A.blood(c1[0] - 34, c1[1] + 74, 24, { k: cl((bl - .55) * 2.2), seed: 14, n: 18, drips: 1 }); return S; }
function skinEdge(cv, h, pu, left) { var o = [], n = [], j, S = "", yh = 88.5; function seg(a, b, tip) { var X = [], Y = [], q, z; for (z = 0; z <= 14; z++) { var y = L(a, b, z / 14), x = at(cv, y), p = P([x, y]), dv = h > 0 && left ? Math.exp(-Math.pow((y - yh) / 5.2, 2)) * 15 : 0; X.push(pu([p[0] + dv, p[1]])); Y.unshift(pu([p[0] + dv * 1.5 + (left ? 13 : -13), p[1]])); } return X.concat(Y); }
  (h > 0 && left ? [[-30, yh - 4.6], [yh + 4.8, 262]] : [[-30, 262]]).forEach(function (r) { var q = seg(r[0], r[1]); S += '<path d="' + CR(q, true, .85) + '" fill="' + C.SKIN + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="' + CR(q.slice(0, 15).map(function (p) { return [p[0] + (left ? 3 : -3), p[1]]; }), false) + '" stroke="#9b5c3c" stroke-width="3.4" fill="none"/><path d="' + CR(q.slice(0, 15).map(function (p) { return [p[0] + (left ? 7 : -7), p[1]]; }), false) + '" stroke="#f8dcc4" stroke-width="3" fill="none" opacity=".9"/>'; });
  if (h > 0 && left) [yh - 4.6, yh + 4.8].forEach(function (y, k) { var p = pu(P([at(cv, y), y])); S += A.blood(p[0] + 18, p[1] + (k ? 2 : -1), 8, { k: cl(h * 3), seed: 40 + k, n: 7, drips: 0 }); });
  return S; }
function cloth(h, pu) { var S = "", yh = 88.5, z; function seg(a, b) { var X = [], Y = []; for (z = 0; z <= 14; z++) { var y = L(a, b, z / 14), p = P([at(SKO, y), y]), dv = h > 0 ? Math.exp(-Math.pow((y - yh) / 5, 2)) * 17 : 0, wv = Math.sin(y * .11) * 2.5; X.push(pu([p[0] - 25 + dv + wv, p[1]])); Y.unshift(pu([p[0] - 7 + dv + wv * .5, p[1]])); } return X.concat(Y); }
  (h > 0 ? [[-30, yh - 4], [yh + 4.2, 262]] : [[-30, 262]]).forEach(function (r, k) { var q = seg(r[0], r[1]); S += '<path d="' + CR(q, true, .85) + '" fill="' + WOOL + '" stroke="' + INK + '" stroke-width="2"/><path d="' + CR(q, true, .85) + '" fill="url(#gkwool)"/><path d="' + CR(q.slice(0, 15).map(function (p) { return [p[0] + 3, p[1]]; }), false) + '" stroke="' + WOOLL + '" stroke-width="2.4" fill="none" opacity=".7"/>'; });
  if (h > 0) { var c = P([at(SKO, yh), yh]), t = now(); for (z = 0; z < 26; z++) { var sg = z % 2 ? 1 : -1, y0 = c[1] + sg * (12 + 3 * R(z)), x0 = c[0] - 22 + R(z * 3) * 22 + 12, ln = 10 + 16 * R(z * 5); S += line([[x0, y0], [x0 + ln * .6, y0 - sg * (4 + 4 * R(z * 7))], [x0 + ln * (1 + .5 * R(z)), y0 - sg * (4 + 9 * R(z * 11)) + Math.sin(t * 2 + z)]], z % 3 ? "#3d5078" : "#8ea2c8", 1.5); } }
  return S; }
return { DEFS: DEFS, P: P, PP: PP, track: track, TA: TA, T0: T0, T1: T1, thighInside: thighInside, bullet: bullet, sheet: sheet, muscle: muscle, fatCells: fatCells, vessel: vessel, at: at, push: push, along: along, side: side, SKO: SKO, SKI: SKI, ITB: ITB, WOOL: WOOL, WOOLD: WOOLD, WOOLL: WOOLL, now: now, SHAPES: { FEM: FEM, TIB: TIB, FIB: FIB, VL: VL, VM: VM } };
})();
