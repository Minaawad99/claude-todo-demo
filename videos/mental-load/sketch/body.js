/* «الحِمل الذهني» — inside the body, for the zoom that follows every movement (the user's rule, December 26 2026):
   ML.arm   the forearm and hand from the palm side, traced from Gray's Anatomy plate 415 (deep flexors and their tendons): grip k 0..1
   ML.back  the back muscles, traced from Gray's plate 409: load k 0..1
   ML.brain the brain from the side (brain.js), ML.headIn a woman's head in profile with the brain, the neck muscles and the lit front lobe
   A muscle is two edges from origin to insertion: its fibres run between them, so they converge into the tendon as the real ones do. */
var ML = (function () {
var K = KH, M = SM, f = K.f, G = K.G, place = K.place, rnd = K.rnd, CR = K.CR, INK = "#2a2016", now = M.now, lerp = M.lerp, clamp = M.clamp, cache = M.cache, N = 0;
function D(d, fill, sw, x) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (x || "") + "/>"; }
function ln(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || "") + "/>"; }
function E(x, y, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + "/>"; }
function R(x, y, w, h, fill, sw, ex, r) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '"' + (r ? ' rx="' + r + '"' : "") + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + "/>"; }
function op(v) { return ' opacity="' + (+v).toFixed(2) + '"'; }
function gr(tag, at, st) { return "<" + tag + " " + at + ">" + st.map(function (q) { return '<stop offset="' + q[0] + '" stop-color="' + q[1] + '"' + (q[2] != null ? ' stop-opacity="' + q[2] + '"' : "") + "/>"; }).join("") + "</" + tag + ">"; }
function lg(id, st, h) { return gr("linearGradient", 'id="' + id + '" x1="0" y1="0" x2="' + (h ? 1 : 0) + '" y2="' + (h ? 0 : 1) + '"', st); }
function rg(id, st, fx, fy, r) { return gr("radialGradient", 'id="' + id + '" cx=".5" cy=".5" r="' + (r || .5) + '" fx="' + (fx || .5) + '" fy="' + (fy || .5) + '"', st); }
function clip(d, inner) { var id = "mlc" + (++N); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function samp(P, n) { var out = [], L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));   // a smooth curve through P, n+1 even points
  for (i = 0; i <= n; i++) { var s = L[L.length - 1] * i / n, j = 0; while (j < P.length - 2 && L[j + 1] < s) j++; var k = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]), a = P[Math.max(0, j - 1)], b = P[j], c = P[j + 1], d = P[Math.min(P.length - 1, j + 2)];
    out.push([0, 1].map(function (q) { return .5 * (2 * b[q] + (c[q] - a[q]) * k + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * k * k + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * k * k * k); })); } return out; }
function pl(P) { return "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); }

var DEFS = "<defs>" + '<filter id="mlb2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter><filter id="mlb4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter><filter id="mlb9" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>' +
  lg("mlBone", [[0, "#fbf3df"], [.45, "#ecdcb9"], [1, "#b99d6c"]], 1) + lg("mlSkin", [[0, "#f3c9aa"], [.5, "#e2a781"], [1, "#b97a56"]], 1) + rg("mlHot", [[0, "#ff5a36", .75], [.55, "#ff5a36", .3], [1, "#ff5a36", 0]]) + rg("mlLit", [[0, "#fff6c8", .95], [.35, "#ffd257", .75], [1, "#ffb52e", 0]]) +
  rg("mlWarm", [[0, "#e8a92c", .8], [.6, "#d98a1c", .45], [1, "#d98a1c", 0]]) + lg("mlSpA", [[0, "#ffd75a"], [.5, "#f4bd31"], [1, "#d1931c"]]) + lg("mlSpG", [[0, "#4b9a63"], [1, "#22603a"]]) + rg("mlBub", [[0, "#ffffff", .25], [.6, "#dff0f8", .35], [.86, "#bcdcec", .75], [1, "#ffffff", .95]], .4, .35) +
  rg("mlBr", [[0, "#f8cdbb"], [.5, "#eba993"], [.85, "#d1826f"], [1, "#a95d50"]], .38, .24, .62) + rg("mlCb", [[0, "#e9a893"], [.6, "#cf7f6c"], [1, "#96503f"]], .4, .25, .6) + lg("mlStem", [[0, "#c98a72"], [.4, "#efc0a6"], [1, "#a96a54"]], 1) + "</defs>";

// ── a muscle: edges A and B (origin → insertion); o.k contraction, o.t0/o.t1 where the red turns into white tendon at each end, o.n fibres ──
function muscle(A, B, o) {
  o = o || {}; var n = 26, a = samp(A, n), b = samp(B, n), k = o.k || 0, i, j, v, sd = o.seed || 1, t0 = o.t0 == null ? 0 : o.t0, t1 = o.t1 == null ? 1 : o.t1;
  var tw = k * Math.sin(now() * 21 + sd) * .25;   // a working muscle trembles a little
  for (i = 0; i <= n; i++) { var u = i / n, g = 1 + (.17 * k * (o.g == null ? 1 : o.g)) * Math.pow(Math.sin(Math.PI * clamp(u / Math.max(.3, t1))), 1.3), mx = (a[i][0] + b[i][0]) / 2, my = (a[i][1] + b[i][1]) / 2; a[i] = [mx + (a[i][0] - mx) * g + tw, my + (a[i][1] - my) * g]; b[i] = [mx + (b[i][0] - mx) * g + tw, my + (b[i][1] - my) * g]; }
  function P(u, v) { var x = clamp(u) * n, q = Math.min(n - 1, Math.floor(x)), r = x - q; return [lerp(lerp(a[q][0], a[q + 1][0], r), lerp(b[q][0], b[q + 1][0], r), v), lerp(lerp(a[q][1], a[q + 1][1], r), lerp(b[q][1], b[q + 1][1], r), v)]; }
  function run(v, u0, u1, m) { var p = []; for (var z = 0; z <= m; z++) p.push(P(lerp(u0, u1, z / m), v)); return pl(p); }
  var ring = pl(a.concat(b.slice().reverse())) + "Z", mixc = M.mix, base = mixc("#c25344", "#d8412f", k), out = D(ring, base, 0), W = o.w || 1, g2 = "";
  function band(v0, v1, c, q) { var p = []; for (i = 0; i <= n; i++) p.push(P(i / n, v0)); for (i = n; i >= 0; i--) p.push(P(i / n, v1)); return D(pl(p) + "Z", c, 0, op(q)); }
  for (j = 0; j < 7; j++) g2 += band(.58 + j * .06, 1.02, "#5a1712", .085) + (j < 4 ? band(-.02, .16 - j * .04, "#5a1712", .1) : "") + band(.2 + j * .018, .5 - j * .02, "#ffd9c8", .055 + .03 * k);
  var nf = o.n || 26; for (j = 0; j < nf; j++) { v = (j + .5 + (rnd(sd * 31 + j) - .5) * .9) / nf; var r1 = rnd(sd * 7 + j * 3), r2 = rnd(sd * 11 + j * 5), dk = j % 2, u0 = r1 * .12, u1 = 1 - r2 * .1;
    g2 += ln(run(v, u0, u1, 12), dk ? "#7d221b" : "#f4aa98", f((dk ? .75 + r1 * .8 : .6 + r2 * .8) * W), op(dk ? .55 : .5 + .25 * k)); if (r2 > .55) g2 += ln(run(v + .012, .25 + r1 * .3, .5 + r1 * .4, 6), "#ffe3d6", f(.8 * W), op(.45 + .3 * k)); }
  [[t0, 0, 1], [t1, 1, -1]].forEach(function (q, e) { if (e ? t1 >= 1 : t0 <= 0) return;   // the tendon end: white, its fibres reaching into the red
    var far = q[1], nr = q[0], poly = []; for (i = 0; i <= 26; i++) poly.push(P(nr + q[2] * (.01 + .05 * rnd(sd + i * 5)), i / 26)); poly.push(P(far, 1)); poly.push(P((far + nr) / 2, 1)); var bk = []; for (i = 8; i >= 0; i--) bk.push(P(far, i / 8)); var sideL = []; for (i = 0; i <= 8; i++) sideL.push(P(lerp(far, nr, i / 8), 0)); var sideR = []; for (i = 0; i <= 8; i++) sideR.push(P(lerp(nr, far, i / 8), 1));
    g2 += D(pl(sideL.concat(poly.slice(0, 27), sideR, bk)) + "Z", "#ebe3cf", 0); for (j = 0; j < nf; j++) { v = (j + .5) / nf; g2 += ln(run(v, far, nr + q[2] * (.02 + .13 * rnd(sd + j * 9)), 6), j % 3 ? "#f8f3e6" : "#b3a585", f((j % 3 ? 1.1 : .7) * W), op(.85)); }
    g2 += (function () { var p = []; for (i = 0; i <= 8; i++) p.push(P(lerp(far, nr, i / 8), .8)); for (i = 8; i >= 0; i--) p.push(P(lerp(far, nr, i / 8), 1)); return D(pl(p) + "Z", "#6d5a38", 0, op(.35)); })(); });
  return out + clip(ring, g2) + D(ring, "none", (o.sw || 1.5)); }

// ── a tendon: a round glossy cord; slide (px) moves its sheen along it as the muscle pulls ──
function tendon(P, w, o) { o = o || {}; var d = CR(P, false), s = o.slide || 0; return ln(d, INK, w + 1.8) + ln(d, "#b7a985", w) + ln(d, "#ece4d0", w * .78, ' transform="translate(' + f(-w * .09) + ' 0)"') + ln(d, "#fffdf5", w * .28, ' transform="translate(' + f(-w * .2) + ' 0)" opacity=".9"') + ln(d, "#8d7b55", w * .1, ' transform="translate(' + f(w * .2) + ' 0)" opacity=".7"') +
  '<path d="' + d + '" fill="none" stroke="#a08f66" stroke-width="' + f(w * .7) + '" stroke-dasharray="1 ' + f(w * 2.6) + '" stroke-dashoffset="' + f(-s) + '" opacity=".55"/>'; }
function bone(a, b, w, o) { o = o || {}; var an = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = w / 2; if (L < 3) return "";   // a phalanx: broad base, waisted shaft, two-knobbed head
  var p = [[-h * 1.15, 0], [-h * .95, L * .14], [-h * .62, L * .4], [-h * .66, L * .72], [-h * .98, L * .9], [-h * .7, L * 1.0], [0, L * .965], [h * .7, L * 1.0], [h * .98, L * .9], [h * .66, L * .72], [h * .62, L * .4], [h * .95, L * .14], [h * 1.15, 0], [0, -h * .22]], d = CR(p, true, .9);
  return G("translate(" + f(a[0]) + " " + f(a[1]) + ") rotate(" + f(an * 180 / Math.PI) + ")", D(d, "url(#mlBone)", 0) + ln("M" + f(-h * .25) + " " + f(L * .16) + " L" + f(-h * .2) + " " + f(L * .82), "#fffaf0", h * .34, op(.8)) + ln("M" + f(h * .4) + " " + f(L * .2) + " L" + f(h * .4) + " " + f(L * .8), "#8d7446", h * .16, op(.5)) + D(d, "none", 1.5)); }

// ── THE FOREARM AND HAND, palm side, in the pixels of Gray 415 (337 × 1000, elbow at the top). k: the grip ──
var FG = [[64, 800, 97, 200, 15], [97, 812, 160, 184, 18], [140, 818, 182, 180, 20], [182, 814, 166, 175, 19]];   // knuckle x, y, finger length, direction, width
function fing(q, k, i) { var a1 = lerp(6, 58, k), a2 = a1 + lerp(8, 78, k), a3 = a2 + lerp(6, 44, k), r = Math.PI / 180, dr = lerp(q[3], 180 + (q[3] - 180) * .45, k) * r, L = [.46, .3, .24], p = [[q[0], q[1]]], cs = [a1, a2, a3].map(function (a) { return Math.cos(a * r); });
  L.forEach(function (l, j) { var c = p[j]; p.push([c[0] - Math.sin(-dr) * -1 * l * q[2] * cs[j] * -1, c[1] - Math.cos(dr) * l * q[2] * cs[j]]); }); return { p: p, c: cs, w: q[4] }; }
function limb(p, ws) { var l = [], r = [], n = p.length; p.forEach(function (c, i) { var a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; l.push([c[0] - dy / L * ws[i], c[1] + dx / L * ws[i]]); r.unshift([c[0] + dy / L * ws[i], c[1] - dx / L * ws[i]]); }); var e = p[n - 1], q = p[n - 2], dx = e[0] - q[0], dy = e[1] - q[1], L = Math.hypot(dx, dy) || 1, w = ws[n - 1]; return l.concat([[e[0] + dx / L * w * .95, e[1] + dy / L * w * .95]], r); }
function skinO(P, o) { var d = CR(P, true, .9); return D(d, "url(#mlSkin)", 0, op(o || .34)) + D(d, "none", 2.4); }
function arm(x, y, s, o) { o = o || {}; var k = o.k == null ? 1 : o.k, t = now(), sl = 26 * k, out = "", F = FG.map(function (q, i) { return fing(q, clamp(k * (1 - i * .03)), i); }), i;
  var skin = [[62, -20], [56, 80], [50, 150], [50, 250], [48, 330], [58, 420], [74, 500], [86, 580], [90, 650], [84, 700], [58, 750], [44, 800], [54, 836], [97, 846], [140, 852], [186, 848], [212, 826], [250, 806], [276, 836], [312, 872], [338, 878], [350, 858], [334, 822], [300, 770], [262, 716], [236, 672], [230, 620], [226, 560], [230, 480], [232, 410], [222, 330], [226, 230], [220, 150], [210, 80], [204, -20]];
  out += D(CR(skin, true, .9), "#6b2f22", 0, op(.16) + ' transform="translate(7 8)" filter="url(#mlb4)"') + skinO(skin, .5);
  function cold() { return cache("armB", function () { var g = "";   // what does not move: the elbow, the wrist bones, the metacarpals
    g += D(CR([[130, -30], [126, 20], [104, 44], [84, 60], [79, 92], [70, 118], [72, 142], [120, 150], [170, 146], [190, 132], [196, 104], [184, 76], [180, 50], [182, -30]], true, .9), "url(#mlBone)", 1.8) + ln("M150 -20 C146 20 140 40 120 60", "#fffaf0", 7, op(.7)) + E(176, 106, 13, 15, "#fff8e8", 0, op(.8)) + E(100, 84, 14, 10, "#fff8e8", 0, op(.5)) + ln("M112 66 C130 78 150 78 166 68", "#9b8353", 2, op(.6)) + ln("M116 100 C134 108 150 106 160 98", "#9b8353", 1.6, op(.5));
    for (var j = 0; j < 26; j++) g += ln("M" + f(92 + j * 3) + " " + f(112 + 6 * rnd(j)) + " L" + f(90 + j * 3.2) + " " + f(140 + 6 * rnd(j * 3)), j % 2 ? "#fffaf0" : "#a08a5c", .9, op(.6));
    g += D(CR([[104, 560], [102, 640], [110, 660], [124, 640], [122, 560]], true), "url(#mlBone)", 1.6) + D(CR([[176, 560], [172, 640], [182, 668], [214, 664], [224, 636], [212, 560]], true), "url(#mlBone)", 1.6);
    [[116, 676, 13, 12], [138, 680, 14, 13], [164, 678, 15, 13], [192, 684, 17, 14], [112, 700, 12, 11], [136, 704, 13, 13], [160, 704, 14, 13], [188, 708, 15, 13], [214, 706, 13, 12]].forEach(function (c) { g += E(c[0], c[1], c[2], c[3], "url(#mlBone)", 1.5) + E(c[0] - 4, c[1] - 4, c[2] * .4, c[3] * .3, "#fffaf0", 0, op(.8)); });
    FG.forEach(function (q, i) { g += bone([[112, 716], [130, 718], [150, 718], [172, 718]][i], [q[0], q[1] - 6], q[4] * .95); }); g += bone([216, 720], [262, 776], 21) + bone([264, 780], [300, 818], 18) + bone([302, 821], [330, 856], 15);
    return g; }); }
  out += cold();
  // the square pronator across the wrist, then the palm's small muscles
  out += muscle([[106, 578], [160, 572], [214, 566]], [[104, 632], [160, 640], [218, 634]], { n: 16, seed: 4, k: .2 * k, sw: 1.3 });
  out += muscle([[146, 746], [190, 744], [262, 770]], [[146, 812], [200, 812], [262, 786]], { n: 20, seed: 6, k: k, t1: .86, sw: 1.4 }) + muscle([[126, 706], [96, 716], [66, 764]], [[132, 736], [104, 762], [70, 792]], { n: 16, seed: 9, k: k, t1: .85, sw: 1.4 }) + muscle([[186, 726], [226, 730], [268, 764]], [[180, 748], [220, 766], [262, 778]], { n: 14, seed: 12, k: k, t1: .84, sw: 1.4 });
  // the two deep flexors and the supinator
  out += muscle([[186, 128], [202, 180], [206, 230], [200, 292]], [[150, 158], [140, 210], [164, 254], [190, 296]], { n: 22, seed: 15, k: .3 * k });
  out += muscle([[200, 296], [208, 370], [212, 440], [207, 520], [192, 610]], [[142, 226], [152, 330], [164, 420], [174, 520], [182, 612]], { n: 30, seed: 21, k: k, t1: .8 });
  out += muscle([[70, 140], [73, 220], [66, 320], [84, 430], [104, 540], [118, 640]], [[134, 180], [138, 280], [142, 380], [146, 470], [150, 560], [154, 640]], { n: 44, seed: 27, k: k, t1: .62 });
  // tendons through the tunnel, fanning out to the fingers; they follow each finger as it folds
  var TT = [[[121, 600], [126, 650], [133, 700], [122, 742]], [[132, 596], [137, 650], [140, 700], [130, 750]], [[143, 590], [147, 650], [148, 700], [146, 752]], [[160, 470], [168, 580], [160, 690], [172, 750]]];
  out += tendon([[184, 590], [186, 650], [184, 700], [214, 742], [256, 784], [292, 820], [322, 850]], 8, { slide: sl * .8 });
  TT.forEach(function (T, i) { var q = F[i].p; out += tendon(T.concat([[q[0][0], q[0][1]]]), 8.4, { slide: sl }); });
  // the median nerve with its signal, and the radial artery with the blood running faster
  var nv = [[150, 250], [154, 380], [156, 520], [155, 640], [156, 700], [160, 742]], ar = [[196, 270], [218, 360], [221, 460], [214, 560], [208, 640], [222, 690], [200, 744], [160, 786], [120, 782]];
  out += ln(CR(nv, false), INK, 6.4) + ln(CR(nv, false), "#e7b52f", 4.8) + ln(CR(nv, false), "#fff0b0", 1.5, op(.9));
  out += ln(CR(ar, false), INK, 8) + ln(CR(ar, false), "#c3222b", 6.2) + ln(CR(ar, false), "#ff9a8c", 1.6, ' transform="translate(-1.4 0)" opacity=".85"'); var AS = samp(ar, 60), NS = samp(nv, 40);
  for (i = 0; i < 11; i++) { var u = (i / 11 + t * (.06 + .1 * k)) % 1, p = AS[Math.round(u * 60)]; out += E(p[0], p[1], 2.6, 1.9, "#ffcfc6", 0, op(.9)); }
  for (i = 0; i < 3; i++) { u = (i / 3 + t * .7) % 1; p = NS[Math.round(u * 40)]; out += E(p[0], p[1], 8, 8, "url(#mlLit)", 0, op(k)); }
  // the roof of the carpal tunnel
  var RF = "M100 690 C124 680 176 680 214 690 L212 716 C178 706 126 706 102 714Z"; out += D(RF, "#f1ebd9", 0, op(.62)) + clip(RF, (function () { var g = ""; for (var j = 0; j < 12; j++) g += ln("M98 " + f(684 + j * 3) + " C130 " + f(676 + j * 3) + " 176 " + f(676 + j * 3) + " 218 " + f(686 + j * 3), j % 2 ? "#fffdf6" : "#b9aa84", 1, op(.8)); return g; })()) + D(RF, "none", 1.6);
  // fingers: near segments, the sponge, then the segments folded over it
  function seg(Fi, a, b) { var p = Fi.p.slice(a, b + 1), w = Fi.w, ws = p.map(function (_, j) { return w * [.98, .92, .84, .74][a + j]; }), g = skinO(limb(p, ws), .55), palm = Fi.c[a] > 0; for (var j = a; j < b; j++) g += bone(Fi.p[j], Fi.p[j + 1], w * [.95, .82, .7][j]);
    if (palm) g += tendon(p, 6, { slide: sl }) + [.5].map(function (u) { var c = [lerp(p[0][0], p[1][0], u), lerp(p[0][1], p[1][1], u)]; return R(c[0] - w * .62, c[1] - 5, w * 1.24, 10, "#efe7d3", 1.2, op(.85), 3); }).join("");
    else { g += ln(CR(p, false), "#efe7d3", 4, op(.85)); if (b === 3) { var e = Fi.p[3], q = Fi.p[2], an = Math.atan2(e[1] - q[1], e[0] - q[0]) * 180 / Math.PI + 90; g += G("translate(" + f(e[0]) + " " + f(e[1]) + ") rotate(" + f(an) + ")", D("M-8 6 C-9 -8 -5 -12 0 -12 C5 -12 9 -8 8 6 C4 9 -4 9 -8 6Z", "#f7d5c4", 1.4) + ln("M-4 -7 Q-6 -2 -5 4", "#fff", 1.6, op(.8))); } } return g; }
  F.forEach(function (Fi) { out += seg(Fi, 0, 1); });
  if (o.sponge !== false) out += sponge(136, 800, .92, { k: k });
  F.forEach(function (Fi) { out += seg(Fi, 1, 3); });
  return place(x, y, s, out, o.rot || 0); }

// ── the sponge: yellow foam with its pores, the green scourer, suds pressed out of it ──
function sponge(x, y, s, o) { o = o || {}; var k = o.k || 0, w = 84 - 5 * k, h = 50 - 7 * k, q = 9 * k, body = "M" + f(-w) + " " + f(-h) + " C" + f(-w * .5) + " " + f(-h + q) + " " + f(w * .5) + " " + f(-h + q) + " " + f(w) + " " + f(-h) + " Q" + f(w + 8) + " 0 " + f(w) + " " + f(h) + " C" + f(w * .5) + " " + f(h - q) + " " + f(-w * .5) + " " + f(h - q) + " " + f(-w) + " " + f(h) + " Q" + f(-w - 8) + " 0 " + f(-w) + " " + f(-h) + "Z", g = "";
  g += D(body, "url(#mlSpG)", 2.2, ' transform="translate(7 12)"') + D(body, "url(#mlSpA)", 0) + clip(body, cache("spP", function () { var p = ""; for (var i = 0; i < 90; i++) { var a = -84 + rnd(i * 3) * 168, b = -50 + rnd(i * 7) * 100, r = 1 + rnd(i * 11) * 4.2; p += E(a, b, r, r * (.6 + .4 * rnd(i)), "#a8700f", 0, op(.62)) + E(a + r * .3, b + r * .35, r * .7, r * .4, "#ffe68e", 0, op(.8)); } return p; })) + D(body, "none", 2.2);
  var t = now(); for (var i = 0; i < 16; i++) { var u = (rnd(i * 5) + t * .35) % 1, a2 = rnd(i * 9) * 6.28; g += bub(Math.cos(a2) * (w + 4 + u * 14 * k), Math.sin(a2) * (h + 6 + u * 14 * k) + 6, 3 + rnd(i * 2) * 8 * (.6 + .4 * k)); } return place(x, y, s, g, o.rot || 0); }
function bub(x, y, r) { return E(x, y, r, r, "url(#mlBub)", 0, ' stroke="#7fa9bd" stroke-width=".7"') + ln("M" + f(x - r * .55) + " " + f(y - r * .1) + " Q" + f(x - r * .5) + " " + f(y - r * .55) + " " + f(x - r * .05) + " " + f(y - r * .6), "#fff", Math.max(.8, r * .2)); }

// ── THE BACK, in the pixels of Gray 409 (x 400 = the spine), the left side traced and mirrored. k: the load ──
function back(x, y, s, o) { o = o || {}; var k = o.k == null ? 1 : o.k, t = now(), out = "", side = "";
  var sil = [[322, 0], [312, 60], [318, 130], [318, 190], [262, 232], [160, 268], [80, 276], [30, 330], [6, 420], [-6, 540], [-14, 680], [-26, 800], [-38, 960], [-46, 1180], [42, 1180], [54, 960], [70, 800], [86, 660], [102, 540], [122, 466], [150, 540], [176, 620], [192, 720], [204, 800], [196, 880], [170, 950], [160, 1040], [168, 1180]], full = sil.concat(sil.slice().reverse().map(function (p) { return [800 - p[0], p[1]]; }));
  out += D(CR(full, true, .8), "#6b2f22", 0, op(.16) + ' transform="translate(9 9)" filter="url(#mlb9)"') + D(CR(full, true, .8), "url(#mlSkin)", 0, op(.5));
  side += muscle([[318, 66], [322, 130], [330, 208]], [[346, 58], [348, 130], [336, 210]], { n: 14, seed: 41, k: k * .4, w: 1.6 });   // sternomastoid
  side += muscle([[190, 900], [206, 840], [216, 780]], [[262, 900], [250, 850], [222, 780]], { n: 12, seed: 43, k: k, w: 1.6 });   // external oblique
  side += D(CR([[390, 640], [330, 730], [280, 860], [262, 900], [330, 960], [340, 1030], [396, 1130]], true, .6), "#e9e1cb", 0) + (function () { var g = "", i; for (i = 0; i < 34; i++) { var yy = 650 + i * 14; g += ln("M396 " + f(yy) + " C" + f(360 - i * .6) + " " + f(yy + 8) + " " + f(330 - i) + " " + f(yy + 14) + " " + f(300 - i * .8) + " " + f(yy + 6), i % 2 ? "#fffdf6" : "#a99a74", 1.6, op(.6)); } return clip(CR([[398, 640], [330, 730], [280, 860], [262, 900], [330, 960], [340, 1030], [398, 1130]], true, .6), g + ln("M396 640 V1130", "#8a7a52", 14, op(.3))); })() + D(CR([[390, 640], [330, 730], [280, 860], [262, 900], [330, 960], [340, 1030], [396, 1130]], true, .6), "none", 2);
  side += muscle([[36, 300], [60, 280], [120, 276], [160, 284]], [[34, 452], [110, 450], [190, 442], [230, 434]], { n: 4, seed: 45, k: 0, w: 1.6 });
  side += muscle([[100, 290], [54, 330], [22, 410], [20, 540]], [[236, 432], [160, 446], [100, 470], [44, 580]], { n: 36, seed: 47, k: k, t1: .93, w: 1.8 });   // deltoid
  side = muscle([[22, 440], [2, 560], [-6, 700], [-8, 860]], [[104, 470], [92, 590], [76, 720], [54, 860]], { n: 34, seed: 46, k: k, t1: .62, w: 1.8 }) + muscle([[6, 600], [-10, 760], [-22, 900], [-34, 1060]], [[24, 600], [14, 760], [2, 900], [-12, 1060]], { n: 10, seed: 48, k: k, w: 1.6 }) + side;   // triceps
  side += muscle([[250, 446], [200, 440], [150, 452]], [[292, 540], [250, 566], [178, 540]], { n: 22, seed: 49, k: k, w: 1.7 });   // infraspinatus
  side += muscle([[116, 456], [140, 520], [184, 566]], [[142, 450], [170, 500], [250, 568]], { n: 14, seed: 51, k: k, w: 1.6 });   // teres major
  side += muscle([[396, 690], [340, 740], [286, 880], [264, 900]], [[300, 556], [230, 566], [186, 570], [170, 540]], { n: 4, seed: 52, k: 0, w: 1.5 });
  side += muscle([[388, 664], [330, 610], [250, 566], [160, 520]], [[262, 898], [222, 800], [196, 680], [150, 530]], { n: 46, seed: 53, k: k, t0: .2, w: 2 });   // latissimus
  side += muscle([[396, 700], [350, 600], [300, 500], [252, 424]], [[396, 420], [340, 416], [290, 414], [240, 412]], { n: 38, seed: 55, k: k, t0: .1, t1: .9, w: 1.9 });   // lower trapezius
  side += muscle([[396, 412], [340, 404], [280, 402], [210, 396]], [[396, 240], [330, 262], [250, 286], [150, 296]], { n: 40, seed: 57, k: k, t0: .13, t1: .84, w: 1.9 });   // middle trapezius
  side += muscle([[396, 256], [330, 262], [230, 284], [130, 292]], [[384, 64], [356, 130], [330, 212], [176, 284]], { n: 34, seed: 59, k: k, t0: .06, t1: .92, w: 1.9 });   // upper trapezius
  side += D(CR([[96, 296], [130, 290], [160, 330], [220, 392], [240, 428], [212, 402], [150, 354], [104, 340]], true, .8), "url(#mlBone)", 2);   // spine of the scapula
  side += D(CR([[176, 950], [190, 912], [240, 896], [300, 920], [336, 970], [340, 1010], [310, 1040], [250, 1000], [200, 990]], true, .9), "url(#mlBone)", 2) + ln("M190 938 C214 910 262 906 306 942", "#fffaf0", 8, op(.7));
  out += side + G("translate(800 0) scale(-1 1)", side);
  for (var i = 0; i < 19; i++) { var yy = 236 + i * 38, r = 12 + i * .55, j = i > 11 ? k * 1.6 * Math.sin(t * 23 + i) : 0; out += D(CR([[400 - r * .8 + j, yy - 15], [400 + r * .8 + j, yy - 15], [400 + r * .62 + j, yy], [400 + r * .9 + j, yy + 15], [400 - r * .9 + j, yy + 15], [400 - r * .62 + j, yy]], true, .8), "url(#mlBone)", 2) + ln("M" + f(396 + j) + " " + (yy - 11) + " V" + (yy + 10), "#fffaf0", 4, op(.85)); }
  var pu = .72 + .28 * Math.sin(t * 5); out += E(400, 830, 170, 210, "url(#mlHot)", 0, op(k * pu)) + E(262, 330, 120, 90, "url(#mlHot)", 0, op(k * pu * .6)) + E(538, 330, 120, 90, "url(#mlHot)", 0, op(k * pu * .6));
  return place(x, y, s, out + D(CR(full, true, .8), "none", 3), o.rot || 0); }

// ── THE BRAIN from the side (facing left), in the pixels of its reference. o.lit 0..1: the front lobe at work ──
function brain(x, y, s, o) { o = o || {}; var lit = o.lit == null ? 1 : o.lit, t = now(), B = BRAIN, O = CR(B.out, true, .7);
  var body = cache("brainB", function () { var g = "", cb = B.out.filter(function (p) { return p[0] > 345 && p[1] > 352 && p[0] < 436; }), i, SK = function (q) { return q[0][1] < 345 || q[0][0] < 300; };
    var CBD = CR([[336, 338], [356, 337], [384, 341], [410, 350], [428, 360], [433, 380], [429, 397], [416, 404], [400, 405], [384, 400], [366, 387], [352, 374], [342, 358]], true, .9), ST = CR([[314, 340], [322, 352], [318, 372], [318, 402], [320, 416], [334, 420], [342, 404], [342, 380], [350, 366], [340, 344]], true, .8);
    g += D(O, "url(#mlBr)", 0);
    var S = B.sul.map(function (p, i) { return { d: CR(p, false, .9), w: B.w[i], p: p }; }).filter(function (q) { return q.p[0][1] < 346; }), sh = "", mid = "", ink = "", hi = "";
    S.forEach(function (q) { sh += ln(q.d, "#7c3226", f(q.w * 2.6 + 9), op(.36)); mid += ln(q.d, "#6e281e", f(q.w * .9 + 2.6), op(.5)); ink += ln(q.d, "#37120e", f(Math.max(1.5, q.w * .42)), ""); });
    B.rid.forEach(function (p) { if (p[0][1] > 345) return; hi += ln(CR(p, false, .9), "#fff1e6", 7, op(.62)); }); var gl = B.rid.map(function (p, i) { return p[0][1] > 345 || p.length < 5 ? "" : ln(CR(p.slice(1, Math.max(4, Math.round(p.length * .55))), false, .9), "#ffffff", 2.1, op(.7)); }).join("");
    var ves = [[[262, 330], [282, 306], [318, 290], [352, 292], [390, 300]], [[318, 290], [330, 262], [344, 240]], [[282, 306], [252, 288], [226, 262], [190, 250]], [[226, 262], [212, 236], [204, 200]], [[352, 292], [372, 262], [402, 250], [434, 254]]].map(function (p) { var d = CR(p, false); return ln(d, "#7e1a1f", 2.6, op(.75)) + ln(d, "#d8434a", 1.5, op(.9)); }).join("");
    g += clip(O, G("translate(1.5 2)", sh).replace("<g", '<g filter="url(#mlb4)"') + '<g filter="url(#mlb2)" transform="translate(-2 -3)">' + hi + "</g>" + mid + ink + gl + ves + D(O, "url(#khin)", 0));
    g += D(ST, "url(#mlStem)", 1.8) + ln("M326 362 C324 384 325 400 327 412", "#fff0e0", 4, op(.6)) + D(CBD, "url(#mlCb)", 0) + clip(CBD, (function () { var c = ""; for (i = 0; i < 24; i++) { var a = i / 23, y0 = 330 + a * 84; c += ln("M" + f(332 + a * 26) + " " + f(338 + a * 52) + " C" + f(352 + a * 20) + " " + f(332 + a * 62) + " " + f(392 + a * 6) + " " + f(338 + a * 66) + " " + f(444) + " " + f(352 + a * 62), i % 2 ? "#ffd8c6" : "#6d2c20", i % 2 ? 1.1 : 1.7, op(.7)); } return c; })() + D(CBD, "url(#khv)", 0)) + D(CBD, "none", 1.9);
    return g + D(O, "none", 2.4); });
  var pu = .8 + .2 * Math.sin(t * 6), glow = "", i; if (lit > 0) { glow = clip(O, E(180, 200, 100, 112, "url(#mlWarm)", 0, op(lit * pu) + ' style="mix-blend-mode:color-dodge"') + E(180, 200, 92, 104, "url(#mlLit)", 0, op(lit * pu * .5) + ' style="mix-blend-mode:soft-light"'));
    var W = [[[176, 206], [240, 170], [300, 170]], [[176, 206], [220, 240], [300, 252], [360, 236]], [[176, 206], [260, 200], [380, 190]], [[180, 200], [262, 290], [340, 318]]]; W.forEach(function (p, j) { var q = samp(p, 30), u = (t * .8 + j * .27) % 1, z = q[Math.round(u * 30)]; glow += E(z[0], z[1], 11, 11, "url(#mlLit)", 0, op(lit * Math.sin(u * 3.14))); }); }
  return place(x, y, s, G("translate(-312 -258)", body + glow), o.rot || 0); }

// ── A WOMAN'S HEAD IN PROFILE, seen through: skin, hair and bun strand by strand, neck muscles, the brain in its place ──
function headIn(x, y, s, o) { o = o || {}; var t = now(), lit = o.lit == null ? 1 : o.lit, tn = o.tense == null ? .7 : o.tense, g = "";
  var PR = [[320, 62], [250, 74], [190, 108], [156, 158], [141, 210], [136, 244], [137, 262], [130, 282], [112, 310], [98, 332], [97, 346], [110, 356], [122, 360], [121, 372], [114, 383], [118, 394], [128, 400], [119, 409], [120, 420], [128, 431], [123, 452], [130, 474], [152, 490], [190, 496], [226, 500], [246, 520], [252, 560], [250, 610], [238, 660], [560, 660], [520, 600], [496, 548], [482, 496], [484, 440], [508, 380], [530, 310], [534, 240], [516, 170], [472, 112], [404, 72]], d = CR(PR, true, .9);
  g += D(d, "#5a2a1c", 0, op(.18) + ' transform="translate(10 10)" filter="url(#mlb9)"') + D(d, "url(#mlSkin)", 0) + D(d, "url(#khv)", 0, op(.7));
  g += clip(d, muscle([[426, 340], [470, 470], [498, 560], [560, 662]], [[462, 366], [486, 470], [512, 560], [640, 662]], { n: 20, seed: 71, k: tn, w: 1.6 }) + muscle([[392, 360], [340, 500], [286, 660]], [[430, 356], [392, 500], [330, 660]], { n: 24, seed: 73, k: tn, w: 1.6 }) + muscle([[420, 340], [440, 540], [470, 662]], [[462, 340], [480, 540], [540, 662]], { n: 22, seed: 75, k: tn, w: 1.5 }) + E(450, 520, 90, 130, "url(#mlHot)", 0, op(tn * (.6 + .25 * Math.sin(t * 5)))));
  // the skull's inner wall, then the brain
  var CV = CR([[322, 74], [252, 86], [196, 118], [165, 164], [153, 214], [160, 250], [186, 268], [226, 274], [246, 296], [276, 322], [312, 342], [340, 366], [384, 382], [440, 372], [492, 330], [518, 262], [508, 184], [464, 122], [400, 84]], true, .9);
  g += D(CV, "#f4ead2", 0) + D(CV, "none", 9, ' stroke-opacity="0"') + '<path d="' + CV + '" fill="#4a1d1a" stroke="#efe2c2" stroke-width="9"/><path d="' + CV + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' + clip(CV, brain(343, 226, 1.03, { lit: lit }));
  // the face: brow, closed-tired eye with lashes, nostril, lips, ear with its folds, blush
  g += E(196, 372, 44, 30, "#e8735f", 0, op(.22)) + ln("M150 236 C164 224 188 222 206 230", "#4a2c1c", 7, op(.95)) + ln("M152 235 C168 226 188 225 203 231", "#7a5236", 2, op(.8)) + D("M150 276 C156 262 178 258 192 272 C182 282 162 286 150 276Z", "#fbf6ee", 1.8) + E(160, 273, 6.6, 8.4, "#5a3219", 1.2) + E(158, 272, 3, 4, "#150c07", 0) + E(156.6, 269, 1.8, 1.8, "#fff", 0) + D("M144 272 C154 254 182 252 197 270 C182 262 160 263 148 274Z", "#d99a7a", 1.8) + ln("M148 273 L136 268 M151 268 L141 260 M157 264 L149 254", INK, 2) + ln("M154 290 C166 298 184 296 194 288", "#a9634a", 2.2, op(.7)) + ln("M158 297 C168 303 180 302 188 296", "#a9634a", 1.4, op(.5));
  g += D("M112 347 C118 340 128 343 130 351 C124 355 116 354 112 347Z", "#8d4a36", 1.2) + ln("M134 332 C142 342 140 354 130 358", "#a9634a", 2, op(.8)) + D("M128 400 C121 394 114 388 115 383 C124 380 136 388 150 401 C142 403 134 402 128 400Z", "#c4605a", 1.4) + D("M128 401 C121 405 117 411 121 418 C130 422 140 413 150 402 C142 404 134 403 128 401Z", "#d6766d", 1.4) + ln("M150 402 C156 404 158 408 158 412", "#8d4a36", 1.8, op(.8)) + ln("M124 412 Q128 415 134 411", "#fff", 2, op(.6));
  return place(x, y, s, g + D(d, "none", 2.8) + hair(t) + ear(), o.rot || 0); }
function ear() { return G("translate(352 392)", D("M-20 -8 C-28 -44 6 -58 22 -36 C32 -18 18 6 8 22 C2 34 -14 32 -14 16 C-14 8 -18 2 -20 -8Z", "url(#mlSkin)", 2) + D("M-20 -8 C-28 -44 6 -58 22 -36 C32 -18 18 6 8 22 C2 34 -14 32 -14 16 C-14 8 -18 2 -20 -8Z", "url(#khv)", 0) + ln("M-12 -14 C-14 -38 6 -44 14 -30 C20 -16 8 0 2 12", "#8d4a36", 3, op(.75)) + ln("M-8 -4 C-2 -18 8 -16 6 -4 C4 4 -4 6 -8 14", "#8d4a36", 2.4, op(.7)) + E(-6, 36, 4.4, 5, "#f0c64a", 1.2) + E(-7.4, 34.4, 1.4, 1.6, "#fff8d8", 0)); }
function hair(t) { return cache("hairIn", function () { var g = "", H = ["#2f1c12", "#452a1a", "#5d3b25", "#7b5236", "#3a2417"], i, j; // a thin veil of strands over the skull, combed back to a bun
  for (i = 0; i < 190; i++) { var u = i / 189, r = rnd(i * 3), a0 = [lerp(168, 420, u), lerp(140, 70, Math.sin(u * 1.57))], a = Math.PI * (1.02 - u * .98); var X0 = 336 + Math.cos(a) * 196, Y0 = 250 - Math.sin(a) * 190, k = .82 + .24 * r; X0 = 336 + (X0 - 336) * (k > 1 ? 1 : k); Y0 = 250 + (Y0 - 250) * (k > 1 ? 1 : k);
    if (X0 < 190 && Y0 > 170) continue; var mx = lerp(X0, 545, .55), my = Math.min(Y0, 250) - 26 + u * 40 + r * 20; g += ln("M" + f(X0) + " " + f(Y0) + " Q" + f(mx) + " " + f(my) + " " + f(536 + r * 14) + " " + f(232 + rnd(i * 7) * 60), H[i % 5], f(.8 + r * 1.2), op(.16 + .2 * rnd(i * 9))); }
  var bk = ""; for (i = 0; i < 210; i++) { var q = rnd(i * 5), z = rnd(i * 11), x0 = lerp(452, 536, q), y0 = lerp(96, 262, q), wv = 14 * Math.sin(i * .7); bk += ln("M" + f(x0) + " " + f(y0) + " C" + f(lerp(520, 572, z) + wv) + " " + f(y0 + 90) + " " + f(lerp(504, 590, z) - wv) + " " + f(430 + 30 * q) + " " + f(lerp(500, 620, z) + wv) + " " + f(690), H[i % 5], f(1.4 + rnd(i) * 2.2)); }
  for (i = 0; i < 26; i++) { z = rnd(i * 17); bk += ln("M" + f(lerp(500, 536, z)) + " " + f(lerp(140, 250, z)) + " C" + f(lerp(530, 572, z)) + " 300 " + f(lerp(520, 584, z)) + " 420 " + f(lerp(510, 616, z)) + " " + f(560 + 130 * rnd(i * 3)), "#b98a5e", 1.3, op(.55)); }
  g = D("M470 104 C540 150 560 230 572 330 C584 450 604 560 634 700 L500 700 C512 600 498 480 520 380 C540 300 540 220 516 170Z", "#2f1c12", 0) + bk + g;
  return g; }); }

return { DEFS: DEFS, D: D, ln: ln, E: E, R: R, op: op, lg: lg, rg: rg, clip: clip, sm: sm, samp: samp, pl: pl, muscle: muscle, tendon: tendon, bone: bone, arm: arm, sponge: sponge, bub: bub, back: back, brain: brain, headIn: headIn };
})();
