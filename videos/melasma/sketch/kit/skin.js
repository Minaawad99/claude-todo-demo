/* «الواكس» — the science drawings: the cut skin with a real hair follicle, and skin seen close up with its hairs.
   Real shapes from the pictures in ../refs/SOURCES.md: the skin block after an anatomy illustration (layers, vessels, gland, muscle, bulb and papilla),
   the skin surface after a macro photo of leg hair. Same hand as the keratin episode (kit/kh1.js, kit/kh2.js). Panel units: 640 × 786. */
var WX = (function () {
var K = KH, f = K.f, rnd = K.rnd, line = K.line, solid = K.solid, vol = K.vol, G = K.G, CR = K.CR, clipTo = K.clipTo;
var INK = "#2a2016", ID = 0; function uid(p) { return p + (++ID); }
function now() { return window.__t || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function sm(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function mix(a, b, k) { return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), clamp(k))).toString(16)).slice(-2); }).join(""); }
function lg(id, x1, y1, x2, y2, st) { return '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? "" : ' stop-opacity="' + s[2] + '"') + '/>'; }).join("") + '</linearGradient>'; }
function bl(id, d) { return '<filter id="' + id + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + d + '"/></filter>'; }
var DEFS = '<defs>' + bl("wB2", 2) + bl("wB5", 5) + bl("wB12", 12) + bl("wB24", 24) +
  lg("wEpi", 0, 0, 0, 1, [[0, "#f3c9a4"], [.35, "#f0b796"], [1, "#e08f86"]]) + lg("wDer", 0, 0, 0, 1, [[0, "#f3b3ab"], [.5, "#f0a59f"], [1, "#e28f8b"]]) + lg("wFat", 0, 0, 0, 1, [[0, "#f3d684"], [1, "#d9ae4e"]]) +
  lg("wTop", 0, 0, 0, 1, [[0, "#f6d6b8"], [1, "#e9b48f"]]) + lg("wSideD", 0, 0, 1, 0, [[0, "#d98984"], [1, "#b9635f"]]) +
  lg("wHair", 0, 0, 1, 0, [[0, "#6b4a31"], [.28, "#a57c55"], [.5, "#4b3020"], [1, "#1f120a"]]) +
  lg("wWax", 0, 0, 0, 1, [[0, "#ffe08a", .95], [.45, "#f3ae35", .86], [1, "#c9761a", .9]]) + lg("wWaxH", 0, 0, 1, 1, [[0, "#ffe9a6"], [.4, "#f5b53c"], [.75, "#d5821d"], [1, "#a85a10"]]) +
  lg("wWood", 0, 0, 0, 1, [[0, "#f8dfb3"], [.5, "#e9c48c"], [1, "#c99a5c"]]) + lg("wMus", 0, 0, 1, 0, [[0, "#d1625f"], [.5, "#b0403f"], [1, "#8b2c2e"]]) +
  '<radialGradient id="wGl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#efc45f"/><stop offset="1" stop-color="#b9832a"/></radialGradient>' +
  '<radialGradient id="wFl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#f2cf73"/><stop offset="1" stop-color="#c99a3d"/></radialGradient>' +
  '<radialGradient id="wGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".95"/><stop offset=".5" stop-color="#ff8a3c" stop-opacity=".4"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="wRed" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e2473f" stop-opacity=".75"/><stop offset=".6" stop-color="#e2574c" stop-opacity=".35"/><stop offset="1" stop-color="#e2574c" stop-opacity="0"/></radialGradient>' +
  '</defs>';
function P(d, fill, st, w, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (st ? ' stroke="' + st + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (ex || "") + '/>'; }
function PL(p, close) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + (close ? " Z" : ""); }
function E(x, y, a, b, fill, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="' + fill + '"' + (ex || "") + '/>'; }

// ── a free hair: tapered, bent, with its light side. (x, y) root, ang degrees (−90 = up), L long, w thick at the root. tip "cut" = blunt end ──
function hair(x, y, ang, L, w, bend, o) {
  o = o || {}; var N = 12, a = ang * Math.PI / 180, l = [], r = [], c = [], px = x, py = y;
  for (var i = 0; i <= N; i++) { var u = i / N, hw = w / 2 * (o.cut ? 1 - .15 * u : Math.pow(1 - u, .55)) + .12; l.push([px + Math.sin(a) * hw, py - Math.cos(a) * hw]); r.unshift([px - Math.sin(a) * hw, py + Math.cos(a) * hw]); c.push([px + Math.sin(a) * hw * .35, py - Math.cos(a) * hw * .35]); a += (bend || 0) / N; px += Math.cos(a) * L / N; py += Math.sin(a) * L / N; }
  return P(PL(l.concat(r), 1), o.col || "#2b1a10", w > 4 ? INK : null, 1) + (w > 1.6 ? P(PL(c.slice(0, 10)), null, o.hi || "#9a7350", Math.max(.5, w * .2), ' opacity=".85"') : ""); }

// ════════ SKIN SEEN CLOSE (macro photo): the net of fine creases with a light and a dark side, pores, and hairs lying one way, each from its own pit.
//  o.hairs: [n, Lmin, Lmax, w] , o.ang (mean direction), o.red (0..1 inflamed), o.keep(x, y) → 0..1 length factor ══
function skinMacro(w, h, o) {
  o = o || {}; var s = o.seed || 1, c = o.cell || 24, out = "", dk = "", lt = "", dots = "", nx = Math.ceil(w / c) + 2, ny = Math.ceil(h / c) + 2;
  function q(i, j) { var n = i * 57 + j * 131 + s; return [(i - .5 + (rnd(n) - .5) * .95 + (j % 2) * .5) * c, (j - .5 + (rnd(n + 9) - .5) * .95) * c]; }
  out += '<rect width="' + w + '" height="' + h + '" fill="' + (o.base || "#dfa07a") + '"/>';
  for (var i = 0; i < 26; i++) out += E(rnd(i + s) * w, rnd(i * 3 + s) * h, 40 + rnd(i) * 70, 30 + rnd(i * 5) * 50, i % 2 ? "#f2bf9a" : "#c47e58", ' opacity=".28" filter="url(#wB24)"');
  for (var j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var a = q(i, j), b = q(i + 1, j), d = q(i, j + 1), e = q(i + (j % 2 ? 1 : -1), j + 1), n = i * 7 + j * 13 + s;
    [[a, b, .72], [a, d, .9], [a, e, .55]].forEach(function (z, k) { if (rnd(n * 3 + k) > z[2]) return; var A = z[0], B = z[1], m = [(A[0] + B[0]) / 2 + (rnd(n + k) - .5) * 6, (A[1] + B[1]) / 2 + (rnd(n + k + 4) - .5) * 6];
      var D = "M" + f(A[0]) + " " + f(A[1]) + " Q" + f(m[0]) + " " + f(m[1]) + " " + f(B[0]) + " " + f(B[1]); dk += D; lt += "M" + f(A[0] + 1.4) + " " + f(A[1] + 1.5) + " Q" + f(m[0] + 1.4) + " " + f(m[1] + 1.5) + " " + f(B[0] + 1.4) + " " + f(B[1] + 1.5); });
    if (rnd(n + 21) < .5) dots += E(a[0] + c * .5, a[1] + c * .4, 1.5, 1.1, "#a8623f", ' opacity=".55"') + E(a[0] + c * .5 - 2, a[1] + c * .3 - 2, 3.4, 2, "#ffe2c8", ' opacity=".5"'); }
  out += P(dk, null, "#a9653f", 1.5, ' opacity=".62"') + P(lt, null, "#ffe3c9", 1.3, ' opacity=".7"') + dots;
  if (o.red) out += '<rect width="' + w + '" height="' + h + '" fill="#d9403a" opacity="' + f(o.red * .3) + '"/>';
  var H = o.hairs || [34, 60, 150, 5], sh = "", hr = "", cols = Math.round(Math.sqrt(H[0] * w / h)), rows = Math.ceil(H[0] / cols);
  for (var k = 0; k < cols * rows; k++) { var r = function (z) { return rnd(k * 17 + z + s); }, x = (k % cols + .5 + (r(1) - .5) * .8) * w / cols, y = (Math.floor(k / cols) + .6 + (r(2) - .5) * .8) * h / rows, kp = o.keep ? o.keep(x, y, r(9)) : 1; if (kp <= 0) { if (o.pits) hr += pit(x, y, H[3] * .8, 1); continue; }
    var L = lerp(H[1], H[2], r(3)) * kp, an = (o.ang == null ? -82 : o.ang) + (r(4) - .5) * 30 + 2.5 * Math.sin(now() * 1.6 + k), bn = (r(5) - .5) * .8, wd = H[3] * (.6 + r(6) * .6), cut = !!o.cut;
    sh += G("translate(" + f(H[3] * 1.6) + " " + f(H[3] * 1.2) + ")", hair(x, y, an + 9, L * .96, wd, bn, { cut: cut, col: "#7d4326" })); hr += pit(x, y, wd, 0) + hair(x, y, an, L, wd, bn, { cut: cut }); }
  return out + G("", '<g filter="url(#wB2)">' + sh + '</g>', .4) + hr + (o.light === 0 ? "" : '<rect width="' + w + '" height="' + h + '" fill="url(#khs)"/>'); }
function pit(x, y, w, empty) { return E(x, y + w * .5, w * 2.1, w * 1.5, "#ffdcbf", ' opacity=".75"') + E(x + .5, y + w * .2, w * 1.35, w * .95, "#8a4a2e", ' opacity="' + (empty ? .85 : .7) + '"') + (empty ? E(x, y + w * .1, w * .8, w * .55, "#4a2114") : ""); }

// ════════ THE HAIR FOLLICLE in its cut skin. The centre line runs from the skin (u 0) down to the bulb (u 1). D deep, tilt to the left ══
function axis(x, y, D, tilt) { return function (u) { return [x - tilt * D * u + Math.sin(Math.max(0, u) * Math.PI) * D * .035, y + D * u]; }; }
function band(ax, u0, u1, hw) { var l = [], r = [], n = 34; for (var i = 0; i <= n; i++) { var u = lerp(u0, u1, i / n), p = ax(u), a = ax(u - .01), b = ax(u + .01), dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, w = hw(u); l.push([p[0] + dy / m * w, p[1] - dx / m * w]); r.unshift([p[0] - dy / m * w, p[1] + dx / m * w]); } return l.concat(r); }
// half widths, in units of z (1 = a hair 9 wide above the skin)
function hwHair(z) { return function (u) { var b = Math.exp(-Math.pow((u - .9) / .1, 2)); return z * (4.6 + 1.6 * clamp(u) + 11.5 * b) * (u > .955 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .955) / .06, 2))) : 1); }; }
function hwOut(z, x) { return function (u) { var b = Math.exp(-Math.pow((u - .9) / .13, 2)); return z * (4.6 + x * (.55 + .45 * sm(0, .15, u)) + 15 * b * .95) * (u > .98 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .98) / .07, 2))) : 1); }; }
// the hair itself with its bulb, movable: lift = how far it has slid up along the follicle (in u); out = length above the skin; thick; from = u where it starts (for a new hair)
function shaft(ax, D, z, o) {
  o = o || {}; var lift = o.lift || 0, th = o.thick || 1, up = (o.out == null ? 150 : o.out) / D, id = uid("wsh"), a0 = ax(0), a1 = ax(.12), dx = a0[0] - a1[0], dy = a0[1] - a1[1], sway = o.sway == null ? 1 : o.sway;
  function cx(u) { u = u - lift; if (u >= 0) return ax(u); var L = -u; return [a0[0] + dx / .12 * L + L * L * D * (o.lean == null ? .28 : o.lean) + sway * 5 * L * Math.sin(now() * 1.7 + a0[0]), a0[1] + dy / .12 * L + L * L * D * .06]; }
  var top = -up, w0 = hwHair(z), pts = band(cx, top, o.to || 1.012, function (u) { var t = (u - top) / (Math.max(.2, up + .2)); return Math.max(.3, w0(u) * th * (o.cut ? 1 : Math.pow(clamp(t * 1.35), .5))); });
  var tk = "", n = Math.round((up + .85) * D / 9); for (var i = 1; i < n; i++) { var u = lerp(top + .05, .84, i / n), p = cx(u), q = cx(u + .012), w = w0(u) * th * .92 * (o.cut ? 1 : Math.pow(clamp((u - top) / (up + .2) * 1.35), .5)), nx = q[1] - p[1], ny = p[0] - q[0], m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m; tk += "M" + f(p[0] + nx * w) + " " + f(p[1] + ny * w) + " Q" + f(p[0]) + " " + f(p[1] - 5) + " " + f(p[0] - nx * w) + " " + f(p[1] - ny * w); }
  var hi = []; for (i = 0; i <= 20; i++) { u = lerp(top + .06, .92, i / 20); p = cx(u); hi.push([p[0] - w0(u) * th * .4, p[1]]); }
  var dots = ""; if (!o.to || o.to > .9) for (i = 0; i < 46; i++) { u = .8 + rnd(i * 3) * .17; p = cx(u); w = w0(u) * th * .8; dots += E(p[0] + (rnd(i * 7 + 2) * 2 - 1) * w, p[1], 1.3 * z, 1.1 * z, i % 3 ? "#130a05" : "#b98457", ' opacity=".75"'); }
  return P(PL(pts, 1), "url(#wHair)") + clipP(PL(pts, 1), P(tk, null, "#1a0e07", 1.1, ' opacity=".5"') + P(PL(hi), null, "#e0b483", 2.2 * z * th, ' opacity=".6" filter="url(#wB2)"') + dots) + P(PL(pts, 1), null, INK, 1.8); }
function clipP(d, inner) { var id = uid("wcl"); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }

function follicle(x, y, D, o) {
  o = o || {}; var z = (o.z || 1) * D / 300, tilt = o.tilt == null ? .2 : o.tilt, ax = axis(x, y, D, tilt), out = "", i, u, p, t = now();
  // the arrector pili muscle: a striped band from the middle of the follicle up to the epidermis, on the leaning side
  if (o.muscle !== 0) { var m0 = ax(.62), m1 = [x + D * .3, y + D * .2], m = [[m0[0] + 14 * z, m0[1] - 6 * z], [lerp(m0[0], m1[0], .5) + 9 * z, lerp(m0[1], m1[1], .5) - 14 * z], [m1[0] - 8 * z, m1[1] - 3 * z], [m1[0] + 14 * z, m1[1] + 5 * z], [lerp(m0[0], m1[0], .5) + 24 * z, lerp(m0[1], m1[1], .5) + 5 * z], [m0[0] + 18 * z, m0[1] + 14 * z]];
    out += solid(m, "url(#wMus)", 1.6, "khs"); for (i = 1; i < 5; i++) out += line([[lerp(m[0][0], m[5][0], i / 5), lerp(m[0][1], m[5][1], i / 5)], [lerp(m[1][0], m[4][0], i / 5), lerp(m[1][1], m[4][1], i / 5)], [lerp(m[2][0], m[3][0], i / 5), lerp(m[2][1], m[3][1], i / 5)]], i % 2 ? "#f0a19a" : "#6f1f22", 1.1, ' opacity=".7"'); }
  // the sebaceous gland: a bunch of lobes full of round oily cells, opening into the follicle
  if (o.gland !== 0) { p = ax(.27); [[-34, 12, 15, 19], [-26, -8, 14, 14], [-46, -4, 13, 15], [-40, 30, 12, 14], [-22, 14, 12, 16]].forEach(function (q, k) { out += E(p[0] + q[0] * z, p[1] + q[1] * z, q[2] * z, q[3] * z, "url(#wGl)", ' stroke="#8a6220" stroke-width="1.4"'); for (var c = 0; c < 9; c++) out += E(p[0] + (q[0] + (rnd(k * 9 + c) - .5) * q[2] * 1.3) * z, p[1] + (q[1] + (rnd(k * 5 + c * 3) - .5) * q[3] * 1.3) * z, 3 * z, 2.8 * z, "#fff4c9", ' opacity=".7" stroke="#b98a34" stroke-width=".7"'); }); out += line([[p[0] - 24 * z, p[1]], [p[0] - 8 * z, p[1] - 8 * z]], "#efc45f", 8 * z); }
  // the sheaths: connective tissue, outer root sheath (cells), inner root sheath (pale), then the canal
  var A = band(ax, -.005, 1.05, hwOut(z, 15)), B = band(ax, -.005, 1.03, hwOut(z, 11)), C = band(ax, -.005, .97, hwOut(z, 5));
  out += solid(A, "#c9696a", 1.8, "khs") + P(PL(B, 1), "#f2aaa3", "#b7575a", 1);
  var cells = ""; for (i = 0; i < 46; i++) { u = .03 + i / 46 * .95; p = ax(u); var w = hwOut(z, 8.4)(u); [-1, 1].forEach(function (s) { cells += E(p[0] + s * w, p[1], 2.4 * z, 2 * z, "#d9726f", ' opacity=".8"') + E(p[0] + s * w, p[1], .9 * z, .9 * z, "#7a2630"); }); } out += cells;
  out += P(PL(C, 1), o.empty ? "#7d3a34" : "#fbe1d3", "#c98275", .9);
  if (o.empty) { out += clipP(PL(C, 1), P(PL(band(ax, 0, .97, hwOut(z, 1)), 1), "#4c1d1b", null, 0, ' filter="url(#wB2)" opacity=".75"')); }
  // the bulb's floor: matrix cells round the dermal papilla with its loop of blood
  var b = ax(1), glow = o.glow ? (.55 + .45 * Math.sin(t * 3.2)) * o.glow : 0;
  if (glow) out += E(b[0], b[1] - 16 * z, 80 * z, 74 * z, "url(#wGlow)", ' opacity="' + f(glow) + '"');
  if (o.hair !== 0) out += shaft(ax, D, z, o.hair || {});
  if (o.hair === 0 || (o.hair && (o.hair.lift || o.hair.to))) for (i = 0; i < 30; i++) { var an = Math.PI * (i / 29); out += E(b[0] - Math.cos(an) * (14 + rnd(i) * 3) * z, b[1] - 4 * z - Math.sin(an) * (17 + rnd(i * 3) * 4) * z, 3.1 * z, 3 * z, i % 2 ? "#a8604a" : "#7b3f30", ' stroke="#3d1a12" stroke-width=".8"'); }
  var pap = [[b[0] - 9 * z, b[1] + 15 * z], [b[0] - 8 * z, b[1] + 1 * z], [b[0] - 7 * z, b[1] - 9 * z], [b[0], b[1] - 18 * z], [b[0] + 7 * z, b[1] - 9 * z], [b[0] + 8 * z, b[1] + 1 * z], [b[0] + 9 * z, b[1] + 15 * z]];
  out += solid(pap, "#f08a4e", 1.5, "khs") + line([[b[0] - 3 * z, b[1] + 22 * z], [b[0] - 3.4 * z, b[1] - 4 * z], [b[0], b[1] - 11 * z]], "#d3202e", 2.4 * z) + line([[b[0], b[1] - 11 * z], [b[0] + 3.4 * z, b[1] - 4 * z], [b[0] + 3 * z, b[1] + 22 * z]], "#2f62b8", 2.4 * z);
  // the nerve basket: fibres that climb beside the follicle and wind round it like a ring
  if (o.nerve) { var n = o.nerve, N0 = [], uu = [.4, .47, .54]; var tr = [[b[0] - 74 * z, b[1] + 46 * z], [b[0] - 58 * z, b[1] - 20 * z], [ax(.7)[0] - 50 * z, ax(.7)[1]], [ax(.5)[0] - 26 * z, ax(.5)[1]]];
    out += line(tr, "#6e5410", 8 * z) + line(tr, "#f4c93d", 5.4 * z) + line(tr.map(function (q) { return [q[0] - 1.3 * z, q[1]]; }), "#fff0a8", 1.4 * z);
    uu.forEach(function (u, k) { var p = ax(u), w = hwOut(z, 16)(u); var fr = "M" + f(p[0] - w) + " " + f(p[1]) + " A" + f(w) + " " + f(8 * z) + " 0 0 0 " + f(p[0] + w) + " " + f(p[1]); out += P(fr, null, "#6e5410", 7 * z) + P(fr, null, "#f4c93d", 4.4 * z) + P(fr, null, "#fff0a8", 1.2 * z, ' transform="translate(0 ' + f(-1.2 * z) + ')"'); });
    for (i = 0; i < 9; i++) { u = .3 + i * .008; p = ax(.38); var X = p[0] + (i - 4) * 3.4 * z; out += line([[X, ax(.41)[1] + 5 * z], [X + 1.4 * z, ax(.33)[1]]], "#f4c93d", 1.8 * z); out += E(X + 1.4 * z, ax(.33)[1], 1.7 * z, 2.4 * z, "#fff0a8", ' stroke="#6e5410" stroke-width=".7"'); }
    if (n.fire) for (i = 0; i < 4; i++) { var k = (t * .9 + i / 4) % 1, q = KH.spine(tr.slice().reverse(), 30)[Math.round(k * 30)]; out += E(q[0], q[1], 13 * z, 13 * z, "url(#wGlow)") + E(q[0], q[1], 4 * z, 4 * z, "#fff6d8"); } }
  return { svg: out, ax: ax, z: z, bulb: b }; }

// ════════ THE CUT SKIN BLOCK: top surface going back, horny layer in flakes, living cells, the wavy border with capillary loops, dermis with collagen, the red and blue vessels, fat lobes.
//  o.fol(yTop) draws what sits inside; o.top (y of the skin), o.back (draw on the top surface) ══
function block(o) {
  o = o || {}; var X0 = o.x0 == null ? 30 : o.x0, X1 = o.x1 == null ? 556 : o.x1, Y = o.top || 300, B = o.bot || 740, dx = o.dx == null ? 54 : o.dx, dy = o.dy == null ? -58 : o.dy, H = B - Y, e1 = Y + 16, e2 = Y + H * .15, d2 = Y + H * .78, i, out = "", t = now(), W = X1 - X0, r = o.seed || 3;
  function wav(x) { return e2 + Math.sin(x * .05 + r) * 7 + Math.sin(x * .021) * 6; }
  function top(x) { var b = o.bump; return Y + (b ? -b.h * Math.exp(-Math.pow((x - b.x) / b.w, 2)) : 0) + Math.sin(x * .03 + r) * 1.8; }
  function row(fn, a, b, st) { var p = []; for (var x = a; st > 0 ? x <= b : x >= b; x += st) p.push([x, fn(x)]); return p; }
  var TOP = row(top, X0, X1, 8); TOP.push([X1, top(X1)]);
  out += E((X0 + X1) / 2 + 20, B + 12, W * .55, 20, "#2a2016", ' opacity=".28" filter="url(#wB12)"');
  // the top surface with its creases
  var ts = PL(TOP.concat([[X1 + dx, Y + dy], [X0 + dx, Y + dy]]), 1), cr = "", cl = ""; for (i = 0; i < 90; i++) { var u = rnd(i * 3 + r), v = rnd(i * 5 + r), x = X0 + u * W + v * dx, y = Y + v * dy, L = 10 + rnd(i) * 16, s = rnd(i * 7) - .5; cr += "M" + f(x) + " " + f(y) + " q" + f(L / 2) + " " + f(s * 7) + " " + f(L) + " " + f(s * 4); cl += "M" + f(x) + " " + f(y + 1.6) + " q" + f(L / 2) + " " + f(s * 7) + " " + f(L) + " " + f(s * 4); }
  out += P(ts, "url(#wTop)", INK, 2) + clipP(ts, P(cr, null, "#b9784f", 1.2, ' opacity=".7"') + P(cl, null, "#fff0de", 1.1, ' opacity=".8"') + (o.red ? '<rect x="0" y="0" width="640" height="786" fill="#e0423c" opacity="' + f(.3 * o.red) + '"/>' : "") + (o.back || ""));
  if (o.behind) out += o.behind;
  // the right side
  out += P(PL([[X1, Y], [X1 + dx, Y + dy], [X1 + dx, B + dy * .55], [X1, B]], 1), "url(#wSideD)", INK, 2) + P(PL([[X1, Y], [X1 + dx, Y + dy], [X1 + dx, e2 + dy], [X1, e2]], 1), "#cf8a6c") + P(PL([[X1, d2], [X1 + dx, d2 + dy * .7], [X1 + dx, B + dy * .55], [X1, B]], 1), "#c79a3e") + P(PL([[X1, Y], [X1 + dx, Y + dy], [X1 + dx, B + dy * .55], [X1, B]], 1), null, INK, 2);
  // the cut face
  var face = PL(TOP.concat([[X1, B], [X0, B]]), 1), g = "";
  g += '<rect x="' + X0 + '" y="' + (Y - 90) + '" width="' + W + '" height="' + (H + 90) + '" fill="url(#wDer)"/>';
  for (i = 0; i < 80; i++) { x = X0 + rnd(i + 50) * W; y = lerp(e2 + 24, d2 - 10, rnd(i + 80)); L = 24 + rnd(i) * 60; s = (rnd(i * 9) - .5) * 16; g += P("M" + f(x) + " " + f(y) + " q" + f(L / 3) + " " + f(s) + " " + f(L * .6) + " " + f(s * .2) + " t" + f(L * .5) + " " + f(-s * .4), null, i % 3 ? "#ffd3cb" : "#c96d69", i % 3 ? 2.2 : 1.2, ' opacity="' + (i % 3 ? .5 : .35) + '"'); }
  for (i = 0; i < 26; i++) { x = X0 + rnd(i + 5) * W; y = lerp(e2 + 24, d2 - 8, rnd(i + 31)); g += E(x, y, 4, 1.8, "#a5464c", ' opacity=".5" transform="rotate(' + f(rnd(i) * 90 - 45) + " " + f(x) + " " + f(y) + ')"'); }
  // fat lobes
  var fy = function (x) { return d2 + Math.sin(x * .035 + 2) * 9; }; g += P(PL(row(fy, X0, X1 + 8, 10).concat([[X1, B], [X0, B]]), 1), "url(#wFat)");
  for (var j = 0; j < 5; j++) for (i = 0; i < 24; i++) { x = X0 + (i + .5 + (j % 2) * .5 + (rnd(i + j * 40) - .5) * .4) * 25; y = d2 + 20 + j * 21 + (rnd(i * 3 + j) - .5) * 8; if (y < fy(x) + 6) continue; g += E(x, y, 14 + rnd(i + j) * 3, 12 + rnd(i * j + 2) * 2.4, "url(#wFl)", ' stroke="#a97c2c" stroke-width="1.2"') + E(x - 4, y - 4, 3.6, 2.2, "#fffbe6", ' opacity=".8"'); }
  // the deep vessels: an artery and a vein twisting along the border of the fat, the nerve with them
  [["#8c6d14", "#e9bd35", 14, 2.2, 7, 6], ["#7d1420", "#e23a43", 0, 0, 9, 8], ["#1b3670", "#3f78d6", 5, 1.7, 9, 8]].forEach(function (v) { var pp = row(function (x) { return d2 - 4 + v[2] + Math.sin(x * .03 + v[3]) * 9; }, X0 - 10, X1 + 10, 14); g += P(PL(pp), null, v[0], v[4]) + P(PL(pp), null, v[1], v[4] - 3) + P(PL(pp.map(function (q) { return [q[0], q[1] - 1.6]; })), null, "#fff", 1.3, ' opacity=".55"');
    if (v[0] === "#7d1420") g += P(PL(pp), null, "#ffb3ae", 2.4, ' stroke-dasharray="7 26" stroke-dashoffset="' + f(-t * 42) + '" opacity=".9"'); });
  // capillary loops under the epidermis
  for (i = 0; i < 9; i++) { x = X0 + 22 + i * W / 9; y = wav(x) + 4; g += line([[x - 8, d2 - 120 + 60], [x - 12, y + 44], [x - 5, y + 14], [x + 1, y + 9]], "#d8323c", 2.2, ' opacity=".8"') + line([[x + 1, y + 9], [x + 7, y + 14], [x + 12, y + 46], [x + 16, d2 - 60]], "#3a6cc4", 2.2, ' opacity=".8"'); }
  // epidermis: living cells, the dark basal row, the horny flakes
  var ep = TOP.concat(row(wav, X1, X0, -8)); g += P(PL(ep, 1), "url(#wEpi)"); var ce = "";
  for (j = 0; j < 4; j++) for (i = 0; i < W / 15; i++) { x = X0 + (i + (j % 2) * .5) * 15 + 6; y = lerp(top(x) + 21, wav(x) - 9, j / 3); ce += E(x, y, 7, lerp(3.2, 5, j / 3), j > 1 ? "#efa093" : "#f7c3a6", ' stroke="#c9756a" stroke-width=".9"') + E(x, y, 2, 1.7, "#8f3f49"); }
  for (x = X0; x < X1; x += 8) ce += E(x + 4, wav(x) - 1, 3.6, 5.4, "#c0596a", ' stroke="#7d2b3f" stroke-width=".8"') + E(x + 4, wav(x) - .5, 1.5, 2.2, "#5a1a30");
  g += ce + P(PL(row(wav, X0, X1 + 8, 8)), null, "#8c3444", 1.6);
  for (j = 0; j < 4; j++) { var fl = ""; for (x = X0 - rnd(j) * 30; x < X1; x += 30 + rnd(x + j) * 14) { y = top(x) + 2 + j * 4; fl += "M" + f(x) + " " + f(y + 2) + " q14 " + f(-3 - rnd(x) * 2) + " 28 " + f(rnd(x * 2) * 2); } g += P(fl, null, j % 2 ? "#c98f63" : "#fff0d6", 2.2, ' opacity=".9"'); }
  out += P(face, "#f0a59f") + clipP(face, g) + P(face, null, INK, 2.4);
  if (o.fol) out += o.fol(Y);
  // the follicle's mouth: the skin lip over the cut
  return out; }
return { DEFS: DEFS, hair: hair, skinMacro: skinMacro, pit: pit, follicle: follicle, shaft: shaft, axis: axis, block: block, band: band, clipP: clipP, P: P, PL: PL, E: E, uid: uid, now: now, lerp: lerp, clamp: clamp, sm: sm, mix: mix, INK: INK };
})();
