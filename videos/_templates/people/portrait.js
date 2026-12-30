/* portrait.js — a face seen close, in every video and every skill (the user's rule, December 30 2026; locked look: videos/red-lipstick/review-face.jpg).
   Drawn on the mean of real faces, never on a made-up template: outlines and light come from portrait/woman-data.js, made by portrait/measure.py.
   Load closeup.js (with skin-tile.js) first, then portrait/woman-data.js, then this file; put CLOSEUP.DEFS once in the page's <svg>.
   Units: the mouth is 400 wide, its middle at 0,0, y down; eyes near y -560, chin near 325, top of the hair near -1300.
     PORTRAIT.woman(o)     the whole head as svg text. o.t seconds (she blinks by herself) | o.blink 0..1 | o.look [x, y] -1..1 | o.talk the 44 lip moves
                           (closeup.js rows: outer top, outer bottom, inner top, inner bottom) | o.smile 0..2 (lips at rest) | o.red 0..1 lipstick painted from the
                           left | o.shape {uo, lo, ui, li} another lip outline, 11 points each | o.brows "raised" | "worried" | o.wide 0..1 eyes opened wide |
                           o.blush | o.hair "brown" | "black" | "light", false to leave out | o.eyes, o.neck, o.teeth false to leave out | o.under drawn over the skin, clipped to the face
     PORTRAIT.lips(o)      only the lips; PORTRAIT.restLips(smile) their outline at rest */
var PORTRAIT = (function () {
var C = CLOSEUP, W = WOMAN_FACE, CR = C.CR, tap = C.tap, soft = C.soft, clip = C.clip, path = C.path, rnd = C.rnd, INK = "#3a1d12", LINE = "#6b3622";
function f(n) { return (Math.round(n * 10) / 10).toString(); } function lerp(a, b, k) { return a + (b - a) * k; } function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function at(P, u) { u = clamp(u) * (P.length - 1); var i = Math.min(P.length - 2, Math.floor(u)), k = u - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; }
function yAt(P, x) { for (var i = 0; i < P.length - 2; i++) if (x <= P[i + 1][0]) break; var a = P[i], b = P[i + 1]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0]))); }
function mir(P) { return P.map(function (p) { return [-p[0], p[1]]; }); }
function many(L, fn) { return L.map(function (q) { return CR(fn ? q.map(fn) : q, true); }).join(""); }
// thin strokes in one path: fn(i) gives points, w its width
function hairs(n, fn, col, op) { var d = ""; for (var i = 0; i < n; i++) { var q = fn(i); if (q) d += tap(q[0], q[1], { from: q[2] == null ? .9 : q[2], to: .08, m: 3 }); } return path(d, col, null, 0, op); }

// ── lips ── the light on them is the measured one; two colour ladders over it
var LAD = { red: ["#ee4356", "#e12a40", "#d01a31", "#bf1029", "#a90a21", "#8d071a", "#6d0412", "#4a020b"], nude: ["#e9b1a6", "#dfa096", "#d49087", "#c78079", "#b56d68", "#9e5956", "#824345", "#5f2c30"] };
// closed, corners a touch up
function restLips(sm) { var g = {}, k = sm == null ? 1 : sm; ["uo", "lo", "ui", "li"].forEach(function (n) { g[n] = W[n].map(function (p, i) { var e = Math.pow(Math.abs(p[0]) / 200, 2.2) * k, y = p[1]; if (n === "ui" || n === "li") y = (W.ui[i][1] + W.li[i][1]) / 2; return [p[0] * (1 + .045 * k), y - 13 * e + 3 * k]; }); }); return g; }
function shapeOf(o) { if (o.shape) return o.shape; var t = o.talk, r = ["uo", "lo", "ui", "li"], g = {}; r.forEach(function (k, z) { g[k] = W[k].map(function (p, i) { var j = (z * 11 + i) * 2; return t ? [p[0] + t[j] * .4, p[1] + t[j + 1] * .4] : p; }); });
  if (!t) return restLips(o.smile);
  g.ui.forEach(function (q, i) { if (g.li[i][1] < q[1]) { var m = (g.li[i][1] + q[1]) / 2; q[1] = m; g.li[i] = [g.li[i][0], m]; } }); return g; }
function wlips(o) {
  o = o || {}; var g = shapeOf(o), s = "", red = o.red || 0, U = CR(g.uo) + CR(g.ui.slice().reverse()).replace("M", "L") + "Z", L = CR(g.lo) + CR(g.li.slice().reverse()).replace("M", "L") + "Z";
  function warp(a, b) { return function (p) { var x = p[0], ya = yAt(W[a], x), yb = yAt(W[b], x), v = clamp((p[1] - ya) / ((yb - ya) || 1)), u = (x + 200) / 400, i = 0; while (i < 9 && x > W[a][i + 1][0]) i++; var k = clamp((x - W[a][i][0]) / (W[a][i + 1][0] - W[a][i][0]));
      function mv(n) { return [lerp(g[n][i][0] - W[n][i][0], g[n][i + 1][0] - W[n][i + 1][0], k), lerp(g[n][i][1] - W[n][i][1], g[n][i + 1][1] - W[n][i + 1][1], k)]; } var A = mv(a), B = mv(b); return [x + lerp(A[0], B[0], v), p[1] + lerp(A[1], B[1], v)]; }; }
  function coat(c) {
    function one(d, bands, a, b, sd) {
      var w = warp(a, b), q = path(d, c[0]) + '<g filter="url(#cu_b1)">' + bands.map(function (B, i) { return path(many(B, w), c[i + 1]); }).join("") + "</g>", up = a === "uo";
      function cr(i, dx) { var u = .03 + .94 * rnd(i * 3 + sd), p = at(g[a], u), r = at(g[b], u), lean = (u - .5) * (up ? 26 : -30), v0 = rnd(i + sd) * .5, v1 = v0 + .3 + .5 * rnd(i + 9 + sd); v1 = Math.min(1, v1); return [[0, .5, 1].map(function (k) { var v = lerp(v0, v1, k); return [lerp(p[0], r[0], v) + lean * Math.sin(v * 3.1) * .5 + dx, lerp(p[1], r[1], v)]; }), 1.1 + 1.5 * rnd(i + 4 + sd), .15]; }
      q += hairs(150, function (i) { return cr(i, 0); }, c[7], .3) + hairs(150, function (i) { return cr(i, 1.7); }, "#ffd9d2", c === LAD.red ? .2 : .26);
      return clip(d, q); }
    // the wet light: on the fullest part of the lower lip and along the bow
    var wet = clip(U + L, soft([at(g.lo, .3), at(g.lo, .42), at(g.lo, .56)].map(function (p, i) { var m = at(g.li, [.3, .42, .56][i]); return [p[0], lerp(m[1], p[1], .42)]; }), "#fff", 20, c === LAD.red ? .5 : .4) + hairs(26, function (i) { var u = lerp(.3, .58, rnd(i + 2)), p = at(g.li, u), q = at(g.lo, u), v = lerp(.26, .5, rnd(i + 60)), y = lerp(p[1], q[1], v); return [[[p[0] - 3, y], [p[0] + 1, y + 3], [p[0] + 3 + 5 * rnd(i), y + 5 + 5 * rnd(i + 3)]], 3.2, .4]; }, "#fff", .55));
    return one(U, W.lips.u, "uo", "ui", 5) + one(L, W.lips.l, "lo", "li", 77) + wet; }
  // skin just outside: a lit rim over the bow, a soft shade under the lower lip
  s += soft(CR(g.uo.slice(2, 9)), "#ffe6d2", 9, .38, "translate(0 -6)") + soft(CR(g.lo.slice(2, 9)), "#8a4a30", 20, .5, "translate(0 13)");
  var gap = CR(g.ui) + CR(g.li.slice().reverse()).replace("M", "L") + "Z", op = 0; g.ui.forEach(function (q, i) { op = Math.max(op, g.li[i][1] - q[1]); });
  s += path(gap, "#2a0a0c"); if (op > 26 && o.teeth !== false) { var te = "", X = [-104, -76, -46, -14, 18, 50, 80, 106]; X.slice(0, 7).forEach(function (x, i) { var w = X[i + 1] - x, y = yAt(g.ui, x + w / 2), h = (i === 2 || i === 3 || i === 4 ? 1 : .88) * Math.min(34, op * .62); te += '<path d="M' + f(x + .7) + " " + f(y - 12) + "H" + f(x + w - .7) + "V" + f(y + h - 6) + "Q" + f(x + w / 2) + " " + f(y + h + 4) + " " + f(x + .7) + " " + f(y + h - 6) + 'Z" fill="' + ["#c9b8a4", "#ddcfbd", "#eee4d5", "#f5ede1", "#eee4d5", "#ddcfbd", "#c9b8a4"][i] + '"/>'; });
    s += clip(gap, te + soft(CR(g.ui), "#3a1214", 16, .8, "translate(0 -2)")); }
  s += coat(LAD.nude);
  if (red > 0) { var x1 = lerp(-214, 214, red), E = "M-300 -300H" + f(x1), i, id = "wl" + Math.round(red * 1e4) + (o.id || ""); for (i = 0; i <= 90; i++) E += "L" + f(x1 + 7 * Math.sin(i * .19) + 4 * Math.sin(i * .61 + 1) + (rnd(i + 5) - .5) * 7) + " " + f(-300 + i * 7); E += "H-300Z";
    s += '<mask id="' + id + '" visibility="visible" maskUnits="userSpaceOnUse" x="-320" y="-320" width="640" height="660"><path d="' + E + '" fill="#fff" filter="url(#cu_b1)"/></mask><g mask="url(#' + id + ')">' + coat(LAD.red) + path(U + L, null, "#8d071a", 2, .7) + "</g>"; }
  s += path(tap(g.ui, 4.4, { from: .3, to: .3 }), "#33070c", null, 0, .85) + (op > 5 ? path(tap(g.li, 3, { from: .2, to: .2 }), "#33070c", null, 0, .6) : "");
  s += path(tap(g.uo, 2.6, { from: .5, to: .5 }), red > .5 ? "#6d0412" : LINE, null, 0, .7) + path(tap(g.lo, 2.6, { from: .5, to: .5 }), red > .5 ? "#6d0412" : LINE, null, 0, .75);
  s += C.spot(g.uo[0][0] - 5, g.uo[0][1] + 2, 14, 10, "deep", .34) + C.spot(g.uo[10][0] + 5, g.uo[10][1] + 2, 14, 10, "deep", .34); return s; }

// ── one eye ── viewer's left; the other is its mirror (light stays top left)
function eye(o, flip) {
  var b = clamp(o.blink || 0), lk = o.look || [0, 0], wd = o.wide || 0, lo = W.eyeL.map(function (p, i) { return [p[0], p[1] + 5 * wd * Math.sin(Math.PI * i / 8)]; }), up = W.eyeU.map(function (p, i) { return [p[0], lerp(p[1] - 13 * wd * Math.sin(Math.PI * i / 8), lo[i][1] + 3, b)]; }), z = flip ? -1 : 1, s = "";
  var d = CR(up) + CR(lo.slice().reverse()).replace("M", "L") + "Z", cx = W.iris[0] + lk[0] * 26 * z, cy = W.iris[1] + 4 + lk[1] * 18, r = W.irisR * .97, i;
  var fan = "", fan2 = ""; for (i = 0; i < 74; i++) { var a = i / 74 * 6.283 + rnd(i) * .06, r0 = r * (.44 + .12 * rnd(i + 3)), r1 = r * (.8 + .13 * rnd(i + 8)); (i % 3 ? fan += tap([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]], 2.6, { m: 2 }) : fan2 += tap([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]], 2.4, { m: 2 })); }
  if (b < .97) s += clip(d, '<rect x="-400" y="-640" width="300" height="140" fill="#f3ebe2"/>' + soft([[-364, -560], [-330, -550], [-300, -528]], "#b58a78", 22, .6) + soft([[-137, -530], [-160, -540], [-172, -530]], "#c98478", 18, .7) + soft(CR(lo), "#c9a090", 9, .6) +
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#4f2f1b"/>' + C.spot(cx, cy + r * .5, r * 1.05, r * .8, "yel", .26) + path(fan, "#94623a", null, 0, .7) + path(fan2, "#2e170b", null, 0, .6) + '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r - 2.6) + '" fill="none" stroke="#24120a" stroke-width="6" opacity=".78"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .43) + '" fill="#0d0705"/>' +
    soft(CR(up), "#26110b", 26, .85, "translate(0 5)") + '<ellipse cx="' + f(cx - 17 * z) + '" cy="' + f(cy - 18) + '" rx="11" ry="9" fill="#fff" opacity=".95"/><ellipse cx="' + f(cx + 18 * z) + '" cy="' + f(cy + 21) + '" rx="6" ry="4.4" fill="#fff" opacity=".5"/>');
  else s += path(d, "#a06a4a");
  // the wet lower rim and the inner corner
  s += path(tap(lo.map(function (p) { return [p[0], p[1] + 2]; }), 5, { from: .3, to: .5 }), "#e9b7a4", null, 0, .9) + path(tap(lo.slice(0, 7).map(function (p) { return [p[0], p[1] + 5]; }), 4.5, { from: 1, to: .1 }), "#4a2418", null, 0, .75) + path("M-137 -530Q-150 -540 -158 -533Q-150 -526 -137 -530Z", "#d98f83", null, 0, .9);
  // lid: its fold, then the dark lash line with a small wing
  var fold = W.eyeU.map(function (p, i) { return [p[0] * 1 + (i < 2 ? 2 : 0), p[1] - 9 * wd * Math.sin(Math.PI * i / 8) - [6, 15, 22, 27, 27, 25, 20, 12, 5][i] * (1 - .25 * b)]; });
  if (b > 0) s += clip(CR(fold) + CR(up.slice().reverse()).replace("M", "L") + "Z", path(CR(fold) + CR(up.slice().reverse()).replace("M", "L") + "Z", "#b07a58", null, 0, Math.min(1, b * 1.6)) + soft(CR(fold), "#6b3622", 26, .7 * b, "translate(0 3)") + soft(up.slice(2, 7).map(function (p) { return [p[0], p[1] - 32 * b]; }), "#e8bd99", 30, .55 * b) + soft(CR(up), "#5e3020", 26, .7 * b));
  s += path(tap(fold.slice(0, 9), 4.6, { from: .3, to: .2 }), "#6b3622", null, 0, .8) + soft(CR(fold), "#f6d3b8", 9, .5, "translate(0 9)");
  var ln = [[-386, lerp(-581, -548, b)]].concat(up); s += path(tap(ln, 12.5, { from: .1, to: .25, m: 5 }), "#1c0c08");
  s += hairs(62, function (i) { var u = (i + .6 * rnd(i)) / 62, p = at(up, u), q = 1 - u, ang = lerp(-Math.PI * .5 - 1.02, -Math.PI * .5 + .22, u), l = (15 + 29 * Math.pow(q, .8)) * (.78 + .4 * rnd(i + 7)), sg = b > .3 ? lerp(1, -.75, b) : 1; if (sg < 0) ang = -ang; var c = Math.cos(ang), v = Math.sin(ang) * (b > .3 && sg > 0 ? sg : 1); return [[p, [p[0] + c * l * .55, p[1] + v * l * .42], [p[0] + c * l * 1.02, p[1] + v * l]], 3.3, 1]; }, "#170a07", .95);
  s += hairs(34, function (i) { var u = (i + .5 * rnd(i + 3)) / 40, p = at(lo, u), l = 8 + 8 * rnd(i + 5); return [[[p[0], p[1] + 5], [p[0] - l * (.62 - u * .6) , p[1] + 5 + l * .9]], 1.7, 1]; }, "#2a120b", .7);
  s = '<g transform="translate(-250 -556) scale(1.09 1.13) translate(250 556)">' + s + "</g>"; return flip ? '<g transform="scale(-1 1)">' + s + "</g>" : s; }
function brow(kind, k) { k = k == null ? 1 : k; var mv = kind === "raised" ? [-14, -34, -42, -36, -26] : kind === "worried" ? [10, -2, -14, -34, -48] : [0, 0, 0, 0, 0], up = [6, 2, 0, -8, -16].map(function (v, i) { return v + mv[i] * k; }), th = [0, -2, -4, -9, -34], A = W.browU.map(function (p, i) { return [p[0] - (i > 3 ? 8 : 0), p[1] + up[i]]; }), B = W.browL.map(function (p, i) { return [p[0] - (i > 3 ? 14 : 0), p[1] + up[i] + th[i]]; }), d = CR(A, false) + CR(B.slice().reverse()).replace("M", "L") + "Z", s = '<g filter="url(#cu_b3)">' + path(d, "#4a2d1e", null, 0, .85) + "</g>";
  function hr(i) { var u = Math.pow(rnd(i * 3 + 1), .9), v = rnd(i * 7 + 2), a = at(A, u), b = at(B, u), x = lerp(a[0], b[0], v), y = lerp(a[1], b[1], v), l = 22 + 14 * rnd(i + 4), an = lerp(-3.55, -2.3, Math.pow(u, 1.4)) + (v - .5) * -.5 + (rnd(i + 11) - .5) * .16; return [[[x, y], [x + Math.cos(an) * l * .5, y + Math.sin(an) * l * .5 - 1], [x + Math.cos(an - .12) * l, y + Math.sin(an - .12) * l]], 2.1, .9]; }
  return s + hairs(260, hr, "#2c170d", .6) + hairs(50, function (i) { return hr(i + 500); }, "#7a523a", .5); }

// ── hair ── centre parting, long, falling in front of the shoulders; strands follow two guides
var GI = [[6, -1120], [-150, -1090], [-318, -985], [-432, -820], [-486, -620], [-506, -400], [-496, -170], [-462, 40], [-446, 240], [-486, 460], [-540, 700], [-560, 1000]],
    GO = [[4, -1300], [-250, -1306], [-480, -1190], [-640, -960], [-716, -690], [-764, -410], [-812, -130], [-852, 140], [-884, 400], [-900, 640], [-906, 860], [-900, 1040]];
// darkest strand to lightest, then the sheen
var HAIR = { brown: ["#1d0e08", "#2f190f", "#432617", "#583421", "#6f452c", "#8a5a3a", "#b27a50", "#efc79a"], black: ["#0c0808", "#171010", "#231817", "#30211f", "#40302d", "#54423e", "#7d6a66", "#cfc0ba"], light: ["#3f2412", "#5c3a1e", "#7a502c", "#98693c", "#b58550", "#cda16a", "#e2be8c", "#fff0d0"] };
var HC = {};
function hairSide(z, tone) { var pal = HAIR[tone] || HAIR.brown, key = z + (tone || ""); if (HC[key]) return HC[key]; var s = "", i, j, n = GI.length, sm = 20;
  var gi = C.samp(GI, 3), go = C.samp(GO, 3); function P(v, k) { var a = at(gi, k), b = at(go, k); return [lerp(a[0], b[0], v) * z, lerp(a[1], b[1], v)]; }
  var out = GI.concat(GO.slice().reverse()).map(function (p) { return [p[0] * z, p[1]]; });
  s += '<g filter="url(#cu_b1)">' + path(CR(out, true), "#2c170e") + "</g>";
  var L = pal.slice(0, 6).map(function () { return ""; });
  for (i = 0; i < 620; i++) { var c = Math.floor(rnd(i * 5 + z) * 26), cv = (c + .5) / 26, v = clamp(cv + (rnd(i * 3 + 7) - .5) * .085), ph = rnd(c + 31) * 6.3, am = .014 + .03 * rnd(c + 3), q = [], k0 = rnd(i + 90) < .75 ? 0 : rnd(i) * .5, k1 = .72 + .3 * rnd(i + 13), m = 9; for (j = 0; j <= m; j++) { var k = lerp(k0, Math.min(1, k1), j / m); q.push(P(v + am * Math.sin(k * 7 + ph) * Math.min(1, k * 4) + (rnd(i + 2) - .5) * .02 * k, k)); }
    var e = Math.abs((v - cv) / .045), tone = clamp(.72 - e * .42 + (rnd(c + 60) - .5) * .4 + (rnd(i + 17) - .5) * .3); L[Math.min(5, Math.floor(tone * 6))] += tap(q, 3.2 + 2.6 * rnd(i + 5), { from: .6, to: .12, m: 2 }); }
  L.forEach(function (d, i) { s += path(d, pal[i], null, 0, .92); });
  // the sheen: lit pieces of strands where the hair bends to the light
  [[.17, .11, .9], [.52, .12, .62], [.8, .08, .4]].forEach(function (b, bi) { var d = "", d2 = ""; for (i = 0; i < 210; i++) { var c = Math.floor(rnd(i * 5 + z + bi) * 26), v = clamp((c + .5) / 26 + (rnd(i * 3 + 7) - .5) * .06), k = b[0] + (rnd(i + 50) - .5) * .05 + .02 * Math.sin(c * 2.1), h = b[1] * (.35 + .65 * rnd(i + 4)), q = []; for (j = 0; j <= 4; j++) { var kk = clamp(k - h / 2 + h * j / 4); q.push(P(v + (.014 + .03 * rnd(c + 3)) * Math.sin(kk * 7 + rnd(c + 31) * 6.3) * Math.min(1, kk * 4), kk)); } (i % 3 ? d += tap(q, 3, { m: 2 }) : d2 += tap(q, 2.4, { m: 2 })); }
    s += path(d, pal[6], null, 0, b[2] * .6) + path(d2, pal[7], null, 0, b[2] * .55); });
  // roundness: dark at the back and where it turns under by the face
  s += clip(CR(out, true), soft(GO.map(function (p) { return [p[0] * z, p[1]]; }), "#0d0503", z > 0 ? 130 : 90, .6) + soft(GI.map(function (p) { return [p[0] * z, p[1]]; }), "#0d0503", 60, .45));
  s += hairs(16, function (i) { var v = i % 2 ? .06 + .1 * rnd(i) : 1.01 + .05 * rnd(i), k0 = .1 + .5 * rnd(i + 3), q = []; for (j = 0; j <= 5; j++) q.push(P(v * (.6 + .4 * Math.sin(j * .7 + i)) + (i % 2 ? 0 : .3), clamp(k0 + j * .07))); return i % 2 ? [q, 2.2, .3] : null; }, "#3a2115", .8);
  return HC[key] = s; }

// ── neck and shoulders ──
var NK = [[-300, -160], [-346, -20], [-362, 160], [-370, 260], [-376, 360], [-386, 490], [-420, 600], [-520, 690], [-700, 764], [-960, 850], [-1100, 1100], [1100, 1100], [960, 850], [700, 764], [520, 690], [420, 600], [386, 490], [376, 360], [370, 260], [362, 160], [346, -20], [300, -160]];
function neck() { return C.part(NK, { fill: "#dba986", dark: "#7d4129", light: "#ffe9d6", rim: 26, dk: .5, lt: .3, sw: 2.6, ink: LINE,
    ao: [[[[-400, 190], [-250, 330], [-90, 396], [60, 398], [230, 340], [400, 200]], 190, .8, "#7a3d26"], [[[-330, 220], [-160, 352], [0, 384], [160, 352], [330, 220]], 90, .7, "#57260f"], [[[262, 330], [200, 520], [92, 690]], 60, .34], [[[-262, 330], [-196, 520], [-86, 690]], 46, .26], [[[-46, 720], [0, 752], [46, 720]], 40, .5]],
    hi: [[[[-160, 470], [-118, 600], [-70, 690]], 44, .4], [[[-560, 752], [-330, 742], [-120, 772]], 30, .5], [[[560, 752], [330, 742], [120, 772]], 26, .3]] }); }

// the whole head; the outline runs up under the hair
var OV = [[0, -1150], [170, -1130], [330, -1050], [440, -920], [505, -760]].concat(W.oval.slice(7, 30), [[-505, -760], [-440, -920], [-330, -1050], [-170, -1130]]);
function woman(o) {
  o = o || {}; if (o.t != null && o.blink == null) { var bt = (o.t + 1.1) % 3.1; o = Object.assign({}, o, { blink: bt < .22 ? Math.sin(bt / .22 * Math.PI) : 0 }); } var s = "", ov = OV, d = CR(ov, true);
  if (o.hair !== false) s += path(CR([[-560, -500], [-600, 0], [-640, 500], [-700, 1100], [700, 1100], [640, 500], [600, 0], [560, -500]], true), (HAIR[o.hair] || HAIR.brown)[0]) + hairs(150, function (i) { var x = (rnd(i) - .5) * 1240, y = -200 + 700 * rnd(i + 3); return [[[x * .93, y], [x, y + 220], [x * 1.04, y + 460]], 5, .3]; }, (HAIR[o.hair] || HAIR.brown)[2], .6);
  if (o.neck !== false) s += neck();
  s += path(d, W.base) + clip(d, '<g filter="url(#cu_b4)">' + W.skin.map(function (b) { return path(many(b[1]), b[0], null, 0, 1, ' fill-rule="evenodd"'); }).join("") + "</g>" +
    // light from the top left: the far side a little darker, the jaw turning under
    soft([[540, -760], [560, -420], [500, -60], [360, 170], [150, 300]], "#8a4527", 150, .42) + soft(ov.slice(6, 27), "#7d3e25", 46, .5) + C.spot(-330, -330, 170, 84, "li", .2, 18) + C.spot(330, -330, 150, 74, "li", .1, -18) +
    C.spot(-335, -235, 190, 120, "bl", .3 * (o.blush == null ? 1 : o.blush), -22) + C.spot(335, -235, 190, 120, "bl", .3 * (o.blush == null ? 1 : o.blush), 22) +
    soft([[-3, -600], [-4, -440], [-5, -300]], "#fff6ea", 26, .55) + C.spot(-8, -262, 34, 26, "li", .8) + C.spot(-6, 218, 74, 40, "li", .4) + C.spot(1, -120, 17, 40, "sh", .3) + C.spot(-22, -114, 13, 36, "li", .4) + C.spot(24, -114, 12, 36, "li", .28) +
    // pores and the finest down, only just there
    '<g opacity=".16"><path d="' + d + '" fill="url(#cu_tile2)"/></g>' + hairs(170, function (i) { var a = rnd(i) * 6.283, x = Math.cos(a) * (330 + 130 * rnd(i + 5)), y = -240 + 470 * Math.sin(a) * (.5 + .5 * rnd(i + 9)); return [[[x, y], [x + 3 * (x < 0 ? -1 : 1), y + 9]], 1.1, .6]; }, "#9c5b3c", .22));
  // nose: openings, wings, base
  s += '<g filter="url(#cu_b1)">' + path(many(W.nos), "#6a3020", null, 0, .85) + '</g><g filter="url(#cu_b0)">' + W.nos.map(function (q) { var c = [0, 0]; q.forEach(function (p) { c[0] += p[0] / q.length; c[1] += p[1] / q.length; }); return path(CR(q.map(function (p) { return [c[0] + (p[0] - c[0]) * .74, c[1] - 2 + (p[1] - c[1]) * .66]; }), true), "#240c06", null, 0, .9); }).join("") + "</g>"; [1, -1].forEach(function (z) { s += path(tap([[-140 * z, -258], [-147 * z, -236], [-144 * z, -211], [-129 * z, -193], [-112 * z, -187]], 5, { from: .05, to: .1 }), LINE, null, 0, .7) + soft([[-141 * z, -262], [-152 * z, -230], [-140 * z, -196]], "#8a4527", 16, .4) + ""; });
  s += path(tap([[-34, -172], [-17, -163], [0, -160], [17, -163], [34, -172]], 3.4, { from: .05, to: .05 }), LINE, null, 0, .5);
  if (o.eyes !== false) s += eye(o) + eye(Object.assign({}, o, { look: o.look ? [o.look[0], o.look[1]] : 0 }), true) + brow(o.brows, o.browK) + '<g transform="scale(-1 1)">' + brow(o.brows, o.browK) + "</g>";
  s += wlips(o);
  s += path(tap(ov.slice(6, 31), 5.4, { from: .5, to: .5, m: 3 }), INK, null, 0, .9);
  if (o.under) s += clip(d, o.under);
  if (o.hair !== false) s += clip(d, soft(GI, "#6b3018", 240, .42) + soft(mir(GI), "#6b3018", 240, .42) + soft(GI, "#4a1f0f", 70, .5) + soft(mir(GI), "#4a1f0f", 70, .45)) + hairSide(1, o.hair) + hairSide(-1, o.hair) + soft([[3, -1300], [5, -1210], [6, -1118]], "#d9a583", 9, .7);
  return s; }
return { woman: woman, lips: wlips, restLips: restLips, shapeOf: shapeOf, eye: eye, brow: brow, HAIR: HAIR };
})();
