/* The same face with the right half opened: skin and fat lifted off, the ring muscle and the muscles that pull on it, the artery and the gel.
   Everything rides on the measured lips, so what the mouth does outside is what the muscle does inside. Face units (closeup.js). */
(function (LF) {
var C = LF.C, f = C.f, CR = C.CR, PL = C.PL, tap = C.tap, part = C.part, path = C.path, clip = C.clip, spot = C.spot, Air = C.Air, rnd = C.rnd, lerp = C.lerp, clamp = C.clamp, ease = C.ease, soft = C.soft, at = C.at, INK = C.INK, T = C.TONE;
function mixc(a, b, k) { var o = "#"; for (var j = 1; j < 7; j += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(j, 2), 16), parseInt(b.substr(j, 2), 16), k)).toString(16)).slice(-2); return o; }
// a muscle: cross-lines along its length, each [side a, side b]; its strands run through them
function fibres(S, n, o) {
  o = o || {}; var c = clamp(o.c || 0), sd = o.seed || 0, a = [], b = [], out = "", i, k, g = { d: "", m: "", l: "", h: "", s: "" }, pal = [mixc("#8f332c", "#a8372e", c), mixc("#b24a3f", "#cf4c3e", c), mixc("#c96353", "#e56854", c)];
  S.forEach(function (q) { a.push(q[0]); b.push(q[1]); }); out += o.nobase ? "" : path(CR(a.concat(b.slice().reverse()), true), mixc("#6d221d", "#7d211c", c), INK, o.sw || 2.2);
  for (i = 0; i < n; i++) { if (o.skip && o.skip(i)) continue; var v = (i + .5 + (rnd(i * 3 + sd) - .5) * .35) / n, L = S.map(function (q, z) { var w = clamp(v + (rnd(i * 7 + z * 3 + sd) - .5) * .35 / n); return [lerp(q[0][0], q[1][0], w), lerp(q[0][1], q[1][1], w)]; }), m = S[Math.floor(S.length / 2)], W = Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]) / n * (o.fat || 1.05), r = rnd(i * 5 + sd);
    var d = tap(L, W, { from: o.from == null ? .75 : o.from, to: o.to == null ? .6 : o.to, m: 3 }); g[r < .3 ? "d" : r < .72 ? "m" : "l"] += d; g.h += tap(L.map(function (p) { return [p[0] - W * .16, p[1] - W * .2]; }), W * .26, { m: 3 }); if (W > 3.4) g.s += tap(L.map(function (p) { return [p[0] + W * .2, p[1] + W * .24]; }), W * .2, { m: 3 }); }
  out += path(g.d, pal[0]) + path(g.m, pal[1]) + path(g.l, pal[2]) + '<path d="' + g.s + '" fill="#4d1411" opacity=".5"/><path d="' + g.h + '" fill="#ffc7b3" opacity="' + f(.5 + .25 * c) + '"/>';
  return out; }
function low(g) { return function (p) { return [p[0], p[1] + g.chin * ease((p[1] + 60) / 260)]; }; }
// the ring: u 0..1 along the mouth, j 0 at the free edge, .3 at the edge of the red part, 1 at its outer border
function ringPt(g, up, u, j) { var a = clamp((u - .5) / .5), lw = low(g), I = at(up ? g.ui : g.li, u), O = at(up ? g.uo : g.lo, u), cn = at(g.ui, 1), mod = [cn[0] + 38, cn[1] + 4], y0 = up ? -176 : lw([0, 182])[1], th = a * Math.PI / 2, E = [mod[0] * Math.pow(Math.sin(th), .92), lerp(mod[1], y0, Math.pow(Math.cos(th), .78))];
  return j < .3 ? [lerp(I[0], O[0], j / .3), lerp(I[1], O[1], j / .3)] : [lerp(O[0], E[0], (j - .3) / .7), lerp(O[1], E[1], (j - .3) / .7)]; }
function ring(g, up, j0, j1, n, o) { var S = []; for (var i = 0; i <= 9; i++) { var u = .492 + .508 * i / 9; S.push([ringPt(g, up, u, j0), ringPt(g, up, u, j1)]); } return fibres(S, n, Object.assign({ from: 1, to: .7 }, o)); }
// gel lying along the fibres: list of {up, u, j, l: half length in u, w: thickness in units}
function drops(g, L, o) { o = o || {}; return (L || []).map(function (e, k) { if (!(e.w > .6)) return ""; var A = [], B = [], i; for (i = 0; i <= 10; i++) { var s = i / 10 * 2 - 1, u = e.u + s * e.l, p = ringPt(g, e.up, u, e.j + .02 * Math.sin(s * 3 + k)), q = ringPt(g, e.up, u, e.j + .06), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, h = e.w * Math.pow(1 - s * s, .55) * (1 + .16 * Math.sin(s * 9 + k * 2)); A.push([p[0] - dx / l * h * .5, p[1] - dy / l * h * .5]); B.push([p[0] + dx / l * h * .5, p[1] + dy / l * h * .5]); }
    var d = CR(A.concat(B.reverse()), true), m = ringPt(g, e.up, e.u, e.j), hl = A.map(function (p, i) { return [lerp(p[0], B[10 - i][0], .28), lerp(p[1], B[10 - i][1], .28)]; });
    var net = ""; for (i = 1; i < 10; i++) { net += "M" + f(A[i][0]) + " " + f(A[i][1]) + "L" + f(B[10 - i][0] + 2) + " " + f(B[10 - i][1]); } net += CR(A.map(function (p, i) { return [lerp(p[0], B[10 - i][0], .5), lerp(p[1], B[10 - i][1], .5)]; }));
    return path(d, null, "#176b80", 5) + part(A.concat(B), { fill: "#8fe0ec", dark: "#1f7f97", light: "#fff", rim: Math.min(9, e.w * .3), sw: 0, over: path(net, null, "#fff", 1.1, .5) }) + path(tap(hl, Math.max(2, e.w * .2)), "#fff", null, 0, .9); }).join(""); }
/* half(o): o.talk, o.plump, o.jaw, o.t as in C.face; o.gel drops; o.c muscle tightness 0..1; o.shelf; o.lift 0..1 how far the skin is lifted off */
function half(o) {
  o = o || {}; var F = C.face(Object.assign({ neck: true }, o)), g = F.g, lw = low(g), c = o.c || 0, i, K = o.lift == null ? 1 : o.lift, cn = at(g.ui, 1), md = [cn[0] + 36, cn[1] + 4];
  var W0 = [[0, -152], [34, -156], [84, -176], [132, -224], [196, -262], [270, -252], [330, -196], [358, -104], [350, 6], [312, 100], [252, 172], [176, 226], [92, 262], [30, 272], [0, 272]].map(lw);
  if (K < 1) W0 = W0.map(function (p) { return [p[0] * K, lerp(20, p[1], K)]; });
  var hole = g.ui.slice(11).concat(g.li.slice(11).reverse()); hole[0] = [-1, hole[0][1]]; hole[hole.length - 1] = [-1, hole[hole.length - 1][1]]; var dw = CR(W0) + "Z", x, s = "";
  // cheek fat, the deep layer
  s += path(dw, "#e9b48e"); var fa = "", fh = ""; for (i = 0; i < 330; i++) { var a = rnd(i + 5) * 380, b = lerp(-270, 285, rnd(i + 700)), r = 8 + 7 * rnd(i + 90), rg = [], q = lw([a, b]); for (var z = 0; z < 7; z++) rg.push([q[0] + Math.cos(z * .9) * r * (.8 + .35 * rnd(i * 7 + z)), q[1] + Math.sin(z * .9) * r * (.75 + .3 * rnd(i * 5 + z))]); fa += CR(rg, true); fh += "M" + f(q[0] - r * .3) + " " + f(q[1] - r * .35) + "h.1"; }
  s += path(fa, "#f4d07a", "#c08e3e", 1.6) + path(fh, null, "#fffbe0", 5, .85);
  function M(S, n, o2) { return fibres(S, n, Object.assign({ c: c * .7 }, o2)); } var Q = lw, up = at(g.uo, .72), lo = at(g.lo, .72), ul = at(g.uo, .6), ll = at(g.lo, .6), rl = ringPt(g, false, .62, .8), rm = ringPt(g, false, .84, .8);
  s += M([[Q([368, -58]), Q([368, 64])], [Q([310, -34]), Q([310, 46])], [[md[0] + 4, md[1] - 16], [md[0] + 4, md[1] + 18]]], 11, { seed: 3 });
  s += M([[Q([196, -272]), Q([282, -256])], [Q([166, -190]), Q([226, -178])], [[up[0] + 4, up[1] - 40], [up[0] + 44, up[1] - 26]]], 9, { seed: 11 }) + M([[Q([104, -230]), Q([186, -272])], [Q([92, -176]), Q([152, -186])], [[ul[0] - 4, ul[1] - 40], [ul[0] + 60, ul[1] - 34]]], 10, { seed: 17 }) + M([[Q([58, -196]), Q([96, -220])], [Q([52, -160]), Q([82, -168])], [[30, ul[1] - 34], [58, ul[1] - 36]]], 5, { seed: 23 });
  s += M([[Q([300, -262]), Q([366, -198])], [Q([276, -132]), Q([318, -96])], [[md[0] - 8, md[1] - 16], [md[0] + 18, md[1] - 2]]], 9, { seed: 29 });
  s += M([[Q([372, 26]), Q([364, 78])], [Q([306, 14]), Q([306, 46])], [[md[0] + 6, md[1] + 2], [md[0] + 6, md[1] + 14]]], 6, { seed: 31 });
  s += M([[Q([44, 292]), Q([166, 256])], [Q([42, 236]), Q([150, 210])], [[rl[0] - 44, rl[1] + 10], [rm[0] - 34, rm[1] + 6]], [[rl[0] - 48, rl[1] - 24], [rm[0] - 40, rm[1] - 26]]], 12, { seed: 37 }) + M([[Q([150, 250]), Q([290, 168])], [Q([196, 146]), Q([274, 100])], [[md[0] - 12, md[1] + 8], [md[0] + 14, md[1] + 14]]], 12, { seed: 41 });
  s += M([[[-4, ringPt(g, false, .5, .8)[1]], [18, ringPt(g, false, .54, .8)[1]]], [Q([-4, 226]), Q([42, 214])], [Q([-4, 292]), Q([60, 284])]], 7, { seed: 43 });
  // the face artery and the branch that runs round the lips
  function tube(P, w, col, dk) { return path(CR(P), null, INK, w + 4) + path(CR(P), null, dk, w + 1) + path(CR(P.map(function (p) { return [p[0] - w * .12, p[1] - w * .14]; })), null, col, w * .7) + path(CR(P.map(function (p) { return [p[0] - w * .22, p[1] - w * .28]; })), null, "#ffd0c6", w * .18, .9); }
  s += tube([Q([322, 226]), Q([296, 178]), Q([302, 134]), Q([280, 92]), [md[0] + 42, md[1] + 46], [md[0] + 27, md[1] + 16], [md[0] + 25, md[1] - 28], Q([252, -84]), Q([206, -128]), Q([182, -186]), Q([150, -236])], 9, "#e2473f", "#a3201d") + tube([Q([340, 214]), Q([316, 172]), Q([320, 130]), Q([300, 88]), [md[0] + 62, md[1] + 40], [md[0] + 54, md[1] - 22], Q([272, -96]), Q([232, -150]), Q([214, -200]), Q([186, -250])], 7, "#6f86c6", "#34457f");
  // the ring, gel among its strands, and the strands that cross over the gel
  s += soft(CR([ringPt(g, true, .5, 1.06), ringPt(g, true, .72, 1.08), ringPt(g, true, .9, 1.1), md, ringPt(g, false, .9, 1.1), ringPt(g, false, .72, 1.08), ringPt(g, false, .5, 1.06)]), "#3a0f0c", 34, .6, "translate(5 8)");
  s += ring(g, true, 0, 1, 25, { c: c, seed: 51 }) + ring(g, false, 0, 1, 25, { c: c, seed: 61 });
  var ar = []; for (i = 0; i <= 8; i++) ar.push(ringPt(g, true, .5 + .46 * i / 8, .235 + .02 * Math.sin(i * 1.7))); var ar2 = []; for (i = 0; i <= 8; i++) ar2.push(ringPt(g, false, .5 + .46 * i / 8, .235 + .02 * Math.sin(i * 1.7))); if (o.artery !== false) s += tube(ar, 4.6, "#e2473f", "#a3201d") + tube(ar2, 4.6, "#e2473f", "#a3201d");
  s += drops(g, o.gel); if (o.gel && o.gel.length) { function sk(k) { return function (i) { return rnd(i * 13 + k) < .74; }; } s += ring(g, true, 0, 1, 25, { c: c, seed: 51, nobase: true, skip: sk(2), fat: .62 }) + ring(g, false, 0, 1, 25, { c: c, seed: 61, nobase: true, skip: sk(9), fat: .62 }); }
  if (o.extra) s += o.extra(g, ringPt);
  // the knot where they all meet
  var kn = "", kd = ""; for (i = 0; i < 26; i++) { var an = i / 26 * 6.283 + .2 * rnd(i), r1 = 15 + 13 * rnd(i + 4), r0 = 6 * rnd(i + 9), pw = 4.4 + 2.4 * rnd(i + 2), dx = Math.cos(an), dy = Math.sin(an) * .86, ln = tap([[md[0] - dx * r0, md[1] - dy * r0], [md[0] + dx * r1 * .5 - dy * 2, md[1] + dy * r1 * .5 + dx * 2], [md[0] + dx * r1, md[1] + dy * r1]], pw, { from: 1, to: .1 }); if (i % 3) kn += ln; else kd += ln; }
  s += spot(md[0] + 3, md[1] + 4, 40, 36, "deep", .6) + path(kd, "#c98f7a") + path(kn, "#f0d3bd") + spot(md[0] - 4, md[1] - 5, 13, 11, "wh", .8);
  // rim of the red part left at the mouth's edge
  s += clip(PL(g.uo.concat(g.ui.slice().reverse()), true), path(CR(g.ui), null, "#7c2a33", 13) + path(CR(g.ui), null, "#d97c7c", 9.5) + path(CR(g.ui), null, "#ffd0c8", 3, .8, ' transform="translate(0 -3)"')) + clip(PL(g.lo.concat(g.li.slice().reverse()), true), path(CR(g.li), null, "#7c2a33", 13) + path(CR(g.li), null, "#e08d8a", 9.5) + path(CR(g.li), null, "#ffe3dc", 3, .9, ' transform="translate(0 3)"'));
  // cut edge: the skin's own layers, shade falling inward
  var id = "lfh" + Math.round(rnd(g.chin * 3 + g.uo[5][1] + 7) * 1e6) + (LF._n = (LF._n || 0) + 1), op = CR(W0), out = F.svg;
  s += soft(op, "#2c0d0a", 60, .75, "translate(10 12)") + path(op, null, "#8a4a30", 31) + path(op, null, "#f4d07a", 27) + path(op, null, "#c98f45", 14.5) + path(op, null, "#eda98f", 12.5) + path("M0 " + f(W0[0][1]) + "V" + f(W0[W0.length - 1][1]), null, "#8a4a30", 25) + path("M0 " + f(W0[0][1]) + "V" + f(W0[W0.length - 1][1]), null, "#f4d07a", 21) + path("M0 " + f(W0[0][1]) + "V" + f(W0[W0.length - 1][1]), null, "#eda98f", 11);
  var gr = ""; for (i = 0; i < W0.length - 1; i++) for (z = 0; z < 5; z++) { var e = [lerp(W0[i][0], W0[i + 1][0], z / 5), lerp(W0[i][1], W0[i + 1][1], z / 5)], ct = [170, 20], dd = Math.hypot(ct[0] - e[0], ct[1] - e[1]); gr += "M" + f(e[0] + (ct[0] - e[0]) / dd * 10) + " " + f(e[1] + (ct[1] - e[1]) / dd * 10) + "h.1"; } s += path(gr, null, "#fff3b8", 6, .9);
  out += '<clipPath id="' + id + '"><path clip-rule="evenodd" d="' + dw + PL(hole, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + s + "</g>" + path(op + "M0 " + f(W0[0][1]) + "V" + f(hole[0][1]) + "M0 " + f(hole[hole.length - 1][1]) + "V" + f(W0[W0.length - 1][1]), null, INK, 2.6) + path(op, null, "#fff2e6", 2, .7, ' transform="translate(-2 -2)"');
  // the mouth's edge again, over the cut
  return { svg: out, g: g, ringPt: ringPt };
}
// chewing with the lips closed, from the measured clip: turned into the same 53 moves the face takes
function chew(i) { var M = MOVES.chew, a = M[Math.floor(i) % M.length], b = M[(Math.floor(i) + 1) % M.length], k = i - Math.floor(i), m = a.map(function (v, z) { return lerp(v, b[z], k); }), out = [], LX = [-1, -.9, -.74, -.52, -.26, .02, .3, .57, .78, .92, 1];
  for (var r = 0; r < 4; r++) for (var z = 0; z < 11; z++) { var e = Math.pow(Math.abs(LX[z]), 1.6), lowr = r % 2; out.push(m[0] * (.35 + .35 * lowr) - (LX[z] > 0 ? 1 : -1) * Math.max(0, -m[2]) * e, m[4] * .8 + (lowr && r === 1 ? .30 : .10) * m[1] * (1 - .6 * e) + m[3] * .5 * e); }
  for (z = 0; z < 9; z++) out.push(m[0], z === 1 ? m[1] : 0); return out; }
function talkAt(sec) { var M = MOVES.talk, x = sec * MOVES.fps, i = Math.floor(x), k = x - i, a = M[((i % M.length) + M.length) % M.length], b = M[(((i + 1) % M.length) + M.length) % M.length]; return a.map(function (v, z) { return lerp(v, b[z], k); }); }
LF.half = half; LF.chewAt = chew; LF.talkAt = talkAt; LF.fibres = fibres; LF.ringPt = ringPt; LF.mixc = mixc;
})(LF);
