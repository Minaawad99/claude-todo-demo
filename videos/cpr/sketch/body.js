/* The inside of the body, for CP (draw.js). Sources: heart cut = Freepik 430360128 and 428380531 (outline, chambers, valves, chords), chest side cut = the
   same view of the breastbone, great vessels and spine, head cut = Freepik 43869049. The points are read off those pictures in their own pixels, then
   H / T / D place them in one lying body. Colours go from "no oxygen" (dusky) to "fed" with o.ox / o.brain 0..1. */
(function (C) {
  var f = C.f, cl = C.cl, lerp = C.lerp, rnd = C.rnd, mix = C.mix, W = C.W, cr = C.cr, sol = C.sol, ln = C.ln, clip = C.clip, el = C.el, tube = C.tube, dense = C.dense, off = C.off, sh = C.sh, INK = C.INK;
  var QV = null;   // the heart's own movement: {t, vf 0..1, beat 0..1}
  function H(p) { var x = p[0], y = p[1];
    if (QV) { if (QV.beat) { var k = cl((x - 118) / 40) * QV.beat, ax = 200 + (y - 130) * .1, m = 135 + (x - 140) * .22; x = x + (175 - x) * .07 * k; y = y + (m - y) * .17 * k; var a = cl((125 - x) / 30) * (QV.atr || 0); y += (((y < 105 ? 60 : 155) - y) * .13) * a; }
      if (QV.vf) { var t = QV.t, v = QV.vf * cl((x - 100) / 40); x += v * (1.7 * Math.sin(t * 31 + y * .09 + x * .05) + 1.1 * Math.sin(t * 47 - y * .16)); y += v * (2.1 * Math.sin(t * 36 + x * .1) + 1.4 * Math.sin(t * 53 - x * .19 + y * .07)); } }
    return [833 + .95 * (x - 55), -35 + .95 * (y - 10)]; }
  function T(p) { return [600 + 2.08 * p[0], 1.9 * p[1] - 99]; }
  function D(p) { return [1.38 * p[0], 1.38 * p[1] - 62]; }
  function M(m, a) { return a.map(m); }

  // ── the heart, cut open (picture pixels) ──
  var OUT = [[104, 26], [118, 19], [130, 14], [145, 10.5], [160, 10], [178, 13], [192, 19], [203, 28], [214, 37], [228, 43], [242, 51], [255, 63], [266, 78], [275, 96], [282, 116], [288, 140], [293, 165], [295, 188], [291, 205], [281, 219], [266, 227], [240, 231], [205, 232], [175, 229], [155, 221], [142, 212], [130, 206], [116, 203], [100, 203], [82, 199], [67, 188], [58, 170], [55, 150], [57, 130], [66, 114], [82, 106], [100, 100], [106, 84], [103, 60], [101, 40]],
    RA = [[110, 50], [113, 41], [120, 34], [132, 29], [148, 25], [164, 23.5], [176, 26], [188, 33], [197, 41], [200, 52], [197, 62], [188, 72], [178, 82], [165, 90], [150, 94], [140, 92], [130, 83], [120, 73], [112, 62]],
    RV = [[209, 51], [216, 54], [226, 59], [236, 66], [241, 76], [249, 84], [252, 94], [258, 103], [257, 113], [265, 123], [266, 133], [271, 142], [269, 153], [273, 163], [266, 170], [259, 165], [250, 158], [244, 152], [232, 148], [228, 141], [218, 137], [208, 131], [196, 122], [180, 115], [165, 107], [159, 102], [170, 98], [185, 97], [200, 100], [211, 91], [206, 80], [204, 65]],
    LV = [[152, 110], [160, 117], [167, 128], [175, 138], [188, 146], [200, 153], [211, 160], [219, 167], [229, 171], [235, 179], [241, 183], [243, 190], [250, 190], [246, 196], [238, 197], [237, 201], [226, 200], [218, 205], [207, 203], [205, 209], [199, 203], [192, 205], [184, 201], [176, 197], [168, 198], [160, 194], [146, 193], [133, 194], [128, 186], [126, 168], [127, 150], [131, 134], [139, 126], [143, 116]],
    LA = [[65, 150], [70, 133], [80, 121], [95, 116], [108, 117], [118, 124], [125, 133], [128, 146], [128, 166], [127, 182], [121, 191], [112, 197], [98, 196], [82, 189], [71, 176], [65, 162]],
    AO = [[60, 86], [66, 77], [78, 74], [95, 76], [112, 82], [128, 91], [141, 101], [149, 109], [146, 116], [139, 120], [134, 129], [126, 125], [118, 116], [105, 106], [90, 102], [72, 100], [62, 94]];

  function heart(o) {
    o = o || {}; var ox = o.ox == null ? 1 : o.ox, t = o.t || 0, s = "", op = o.open == null ? .5 : o.open;   // open: 1 = aortic valve open and mitral shut (the squeeze), 0 = the other way (filling)
    QV = { t: t, vf: o.vf || 0, beat: o.beat || 0, atr: o.atr || 0 };
    var mus = mix("#80504f", "#c4574a", ox), musD = mix("#5a3a3d", "#94352c", ox), rim = mix("#a98a78", "#e6a98a", ox), hol = mix("#3c1c22", "#5c1216", ox), art = mix("#5f2f38", "#a81f26", ox), ven = mix("#3f3444", "#4d3558", ox);
    var out = cr(M(H, OUT), true);
    s += sh(out, rim, { sw: 3 });
    // the cut muscle, with its fibres
    var inner = cr(M(H, OUT.map(function (p) { var dx = 180 - p[0], dy = 122 - p[1], l = Math.hypot(dx, dy); return [p[0] + dx / l * 5.5, p[1] + dy / l * 5.5]; })), true), fib = "", i;
    var VENT = [[150, 104], [163, 101], [196, 48], [206, 41], [222, 46], [240, 55], [252, 67], [262, 82], [271, 100], [278, 120], [283, 142], [288, 166], [290, 188], [286, 203], [277, 215], [262, 222], [240, 226], [205, 227], [176, 224], [157, 216], [140, 206], [128, 200], [130, 188], [140, 130]];
    for (i = 0; i < 230; i++) { var q = dense2(VENT, i / 230), a = Math.atan2(140 - q[1], 205 - q[0]) + (rnd(i) - .5) * .5, l = 7 + 21 * rnd(i + 90), d0 = 1 + 9 * rnd(i + 40), p0 = [q[0] + Math.cos(a) * d0, q[1] + Math.sin(a) * d0], p1 = [q[0] + Math.cos(a + .18) * (d0 + l * .5), q[1] + Math.sin(a + .18) * (d0 + l * .5)], p2 = [q[0] + Math.cos(a) * (d0 + l), q[1] + Math.sin(a) * (d0 + l)];
      fib += ln(M(H, [p0, p1, p2]), i % 3 ? musD : "#ffc4b0", i % 3 ? 1.1 : .9, i % 3 ? .55 : .5); }
    for (i = 0; i < 60; i++) { var u = i / 60, sx = lerp(156, 262, u), sy = lerp(108, 196, u) + (rnd(i) - .5) * 14 * (1 - u * .3); fib += ln(M(H, [[sx, sy - 6], [sx + 5, sy], [sx + 7, sy + 7]]), i % 3 ? musD : "#ffc4b0", 1.1, .5); }
    s += clip(inner, sh(cr(M(H, VENT), true), mus, { sw: 1.2, ink: musD }) + fib);
    // fat in the groove on the surface, small coronary vessels in it
    [[206, 38, 9, 5, 30], [216, 43, 8, 4, 25], [138, 209, 9, 5, 30], [128, 204, 7, 4, 10], [150, 217, 7, 3.6, 30]].forEach(function (q) { var p = W(H(q)); s += el(p[0], p[1], q[2], q[3], q[4], mix("#b59a63", "#f0cd74", ox), ' stroke="#8a6a2c" stroke-width=".8"'); });
    var sq = o.sq || 0;
    function shr(P, k) { var x = 0, y = 0; P.forEach(function (p) { x += p[0]; y += p[1]; }); x /= P.length; y /= P.length; return P.map(function (p) { return [lerp(p[0], x, k * .16), lerp(p[1], y + (p[0] - x) * .55, k * .5)]; }); }
    function drops(P, n, seed, col, ink, to) { if (!o.drops) return ""; var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), a = Math.min.apply(0, xs), b = Math.max.apply(0, xs), c = Math.min.apply(0, ys), d = Math.max.apply(0, ys), r = "", j; for (j = 0; j < n; j++) { var px = lerp(a, b, rnd(seed + j)) + 1.6 * Math.sin(t * 5 + j * 2.1), py = lerp(c, d, rnd(seed + j + 99)) + 1.6 * Math.cos(t * 4.3 + j * 1.7), g = sq * (.25 + .55 * rnd(j + seed + 5)); var z = W(H([lerp(px, to[0], g), lerp(py, to[1], g)])); r += el(z[0], z[1], 4.8, 3.5, rnd(j) * 180 + t * 40, col, ' stroke="' + ink + '" stroke-width=".9"') + el(z[0], z[1], 2.1, 1.3, rnd(j) * 180 + t * 40, ink, ' opacity=".5"'); } return '<g opacity="' + o.drops + '">' + r + '</g>'; }
    function cav(P, col, extra) { var d = cr(M(H, P), true); return '<path d="' + d + '" fill="' + col + '"/>' + clip(d, extra || "") + '<path d="' + d + '" fill="#000" filter="url(#cpCav)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>'; }
    function trab(P, n, seed, cx, cy) { var r = ""; for (var j = 0; j < n; j++) { var q = dense2(P, j / n), a = Math.atan2(cy - q[1], cx - q[0]), l = 8 + 16 * rnd(seed + j); r += ln(M(H, [q, [q[0] + Math.cos(a + .3) * l * .5, q[1] + Math.sin(a + .3) * l * .5], [q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l]]), j % 2 ? "#e0776a" : "#1f0506", j % 2 ? 1.8 : 2.4, .42); } return r; }
    // chambers. The right side carries dark blood, the left side bright blood
    s += cav(RA, ven, drops(RA, 26, 11, "#8fa8e6", "#27366b", [200, 70]) + ln(M(H, [[125, 45], [150, 36], [180, 44]]), "#fff", 5, .12, ' filter="url(#cpB2)"') + ln(M(H, [[150, 74], [156, 78], [164, 77]]), "#e0a0a0", 2, .5)) + ln(cr(M(H, RA), true), rim, 5, .55) + ln(cr(M(H, RA), true), INK, 1.2);
    var RVs = shr(RV, sq), LVs = shr(LV, sq); s += cav(RVs, mix(ven, hol, .4), drops(RV, 34, 41, "#8fa8e6", "#27366b", [172, 101]) + trab(RVs, 34, 3, 238, 120) + ln(M(H, [[214, 120], [236, 137], [256, 152]]), "#e58a7c", 5, .3, ' filter="url(#cpB1)"'));
    s += cav(LVs, mix(hol, art, .45), drops(LV, 40, 71, "#ff5a50", "#7d1015", [146, 114]) + trab(LVs, 40, 60, 190, 172));
    s += cav(LA, mix(hol, art, .35), drops(LA, 26, 91, "#ff5a50", "#7d1015", [128, 160]) + ln(M(H, [[80, 135], [96, 126], [112, 129]]), "#fff", 6, .14, ' filter="url(#cpB2)"') + ln(M(H, [[90, 180], [104, 186], [116, 180]]), "#ffb0a0", 5, .25, ' filter="url(#cpB2)"')) + ln(cr(M(H, LA), true), rim, 5.5, .6) + ln(cr(M(H, LA), true), INK, 1.2);
    if (o.cells) s += o.cells(H);
    // papillary muscles and the chords that hold the valves
    function pap(P, col) { return sol(M(H, P), col, { sw: 1.4, f: "Sm" }); }
    var tip1 = [lerp(158, 172, 1 - op), lerp(163, 150, 1 - op)], tip2 = [lerp(156, 168, 1 - op), lerp(171, 188, 1 - op)];
    s += pap([[238, 186], [222, 176], [204, 168], [196, 166], [199, 173], [214, 184], [232, 193]], mus) + pap([[226, 199], [210, 194], [194, 188], [186, 187], [190, 194], [204, 201], [220, 203]], mus);
    [[tip1, [198, 168]], [tip1, [200, 171]], [tip1, [204, 169]], [tip2, [188, 189]], [tip2, [192, 192]], [tip2, [198, 171]]].forEach(function (q, j) { s += ln(M(H, [q[0], [lerp(q[0][0], q[1][0], .5), lerp(q[0][1], q[1][1], .5) + (j % 2 ? 1.4 : -1.2)], q[1]]), "#f3e0c4", 2, .95) + ln(M(H, [q[0], q[1]]), "#7d5a3c", .6, .7); });
    s += pap([[262, 158], [246, 148], [230, 136], [226, 139], [238, 150], [254, 162]], mus);
    [[204, 98], [207, 93], [210, 88]].forEach(function (q, j) { s += ln(M(H, [q, [218, 118 + j], [229, 138]]), "#f3e0c4", 1.8, .95); });
    // valve leaves: tricuspid, mitral (move with `open`), aortic cups
    var tan = mix("#a9977c", "#ecd2a4", ox), lf = { sw: 1.6, f: "Sm" };
    s += sol(M(H, [[200, 47], [208, 50], [204, 62], [204, 74], [211, 91], [204, 88], [199, 74], [198, 60]]), tan, lf) + sol(M(H, [[150, 95], [160, 97], [172, 92], [186, 91], [202, 100], [190, 98], [176, 98], [160, 103], [152, 101]]), tan, lf);
    s += sol(M(H, [[130, 133], [136, 134], [146, 143], [tip1[0] - 2, tip1[1] - 4], tip1, [tip1[0] - 7, tip1[1] - 1], [142, 151], [134, 144]]), tan, lf) + sol(M(H, [[124, 193], [130, 189], [142, 184], [tip2[0] - 2, tip2[1] - 2], tip2, [tip2[0] - 8, tip2[1] + 5], [140, 192], [131, 198]]), tan, lf);
    QV = null; return s;
  }
  // the root of the aorta, cut open, over the heart, with its valve
  function root(hb, cells) { var ox = hb.ox == null ? 1 : hb.ox, s; QVset(hb); var aw = cr(M(H, [[54, 86], [60, 73], [78, 68], [97, 70], [115, 77], [132, 86], [146, 97], [156, 107], [151, 118], [141, 130], [131, 135], [122, 128], [113, 118], [102, 111], [88, 107], [70, 106], [57, 98]]), true), al = cr(M(H, AO), true); QVset(null);
    s = sh(aw, mix("#b08a80", "#ef9a80", ox), { sw: 2.2 }) + '<path d="' + al + '" fill="' + mix("#4f2029", "#a5161d", ox) + '"/>' + (cells ? clip(al, cells) : "") + '<path d="' + al + '" fill="#000" filter="url(#cpCav)"/><path d="' + al + '" fill="none" stroke="' + INK + '" stroke-width="1.7"/>'; return s + cups(hb); }
  // the heart on its own, with its great vessels behind it. o as heart(), o.flow moves the cells in the aorta
  function heartWhole(o) { var ox = o.ox == null ? 1 : o.ox, A = mix("#8a4a50", "#d5322f", ox), V = mix("#5a5a78", "#5273b0", .3 + .7 * ox), a = H([84, 87]), v = H([112, 44]), i = H([200, 44]);
    return tube([[v[0] + 6, v[1] + 4], [v[0] - 40, v[1] - 6], [v[0] - 100, v[1] - 12], [v[0] - 170, v[1] - 14]], 34, V, { n: 24 }) + tube([[866, 60], [842, 86], [822, 112], [800, 150], [790, 200]], 34, mix("#5d5068", "#7a62a4", .3 + .7 * ox), { n: 24 }) + [[H([64, 186]), -34, 40], [H([82, 192]), -10, 48]].map(function (q) { return tube([q[0], [q[0][0] + q[1] * .4, q[0][1] + q[2] * .6], [q[0][0] + q[1], q[0][1] + q[2]]], 20, mix("#7d4a4e", "#cf5a50", ox), { n: 16 }); }).join("") + tube([a, H([64, 86]), [810, 34], [784, 54], [768, 92], [764, 134], [768, 190], [776, 260]], function (k) { return k < .16 ? lerp(35, 46, k / .16) : 46 - 6 * k; }, A, { n: 60, sw: 2.6 }) + (o.drops ? C.cells([H([70, 86]), [810, 34], [784, 54], [768, 92], [764, 134], [768, 190], [776, 260]], 30, (o.flow || 0) * 78, { gap: 24, rows: 2, col: "#ff5a50" }) : "") + heart(o) + root(o); }

  // the valve cups of the aorta, drawn after the aorta itself
  function cups(o) { var ox = o.ox == null ? 1 : o.ox, op = o.open == null ? .5 : o.open, tan = mix("#a9977c", "#f0d6aa", ox); QV = { t: o.t || 0, vf: o.vf || 0, beat: o.beat || 0 };
    var a = lerp(0, 1, op), s = sol(M(H, [[151, 106], [lerp(150, 142, a), lerp(114, 104, a)], [lerp(144, 134, a), lerp(119, 103, a)], [lerp(139, 131, a), lerp(117, 100, a)], [lerp(144, 136, a), lerp(113, 99, a)], [148, 105]]), tan, { sw: 1.6, f: "Sm" }) + sol(M(H, [[129, 133], [lerp(136, 126, a), lerp(131, 125, a)], [lerp(140, 119, a), lerp(125, 119, a)], [lerp(138, 117, a), lerp(118, 114, a)], [lerp(134, 122, a), lerp(122, 119, a)], [129, 128]]), tan, { sw: 1.6, f: "Sm" }); QV = null; return s; }
  function dense2(p, u) { var n = p.length, x = u * n, i = Math.floor(x), k = x - i, a = p[i % n], b = p[(i + 1) % n]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }

  // the heart's wiring: sinus node, the wave over the atria, AV node, bundle and its branches. k 0..1 = where the spark is in one beat
  function wires(k, o) { o = o || {}; QV = null; var s = "", SA = [106, 34], AV = [152, 99];
    var paths = [[SA, [122, 42], [138, 62], [148, 84], AV], [SA, [130, 24], [160, 22], [186, 34], [196, 58], [170, 90], AV], [SA, [110, 74], [108, 104], [92, 114], [74, 128]], [AV, [164, 110], [178, 121], [190, 130]], [[190, 130], [214, 146], [238, 162], [262, 184], [274, 200]], [[190, 130], [218, 141], [242, 152], [262, 164], [276, 176]], [[274, 200], [262, 212], [236, 217], [206, 218], [172, 212], [148, 204]], [[276, 176], [284, 160], [280, 134], [270, 106], [254, 76], [232, 56]]];
    paths.forEach(function (p) { p = M(H, p); s += ln(p, "#3a2408", 6.5, .75) + ln(p, "#f6c431", 3.8) + ln(p, "#fff3b0", 1.2, .8); });
    [[262, 212], [236, 217], [206, 218], [172, 212], [284, 160], [280, 134], [270, 106], [254, 76], [250, 172], [226, 154]].forEach(function (q, i) { for (var j = -1; j < 2; j += 2) { var a = i < 4 ? -1.5 : i < 8 ? 3 : .8, e = [q[0] + Math.cos(a + j * .5) * 13, q[1] + Math.sin(a + j * .5) * 13]; s += ln(M(H, [q, [lerp(q[0], e[0], .5) + 1, lerp(q[1], e[1], .5)], e]), "#f6c431", 1.8); } });
    [SA, AV].forEach(function (q, i) { var p = W(H(q)); s += el(p[0], p[1], i ? 8 : 11, i ? 6 : 8, 20, "#f6c431", ' stroke="' + INK + '" stroke-width="2"') + el(p[0] - 2, p[1] - 2, 3, 2, 0, "#fff8d0"); });
    if (k != null) { var tm = [[0, .3], [0, .34], [0, .3], [.44, .55], [.55, .72], [.55, .72], [.72, .92], [.72, .92]];
      paths.forEach(function (p, i) { var u = (k - tm[i][0]) / (tm[i][1] - tm[i][0]); if (u < 0 || u > 1.25) return; var c = dense(M(H, p), 40), n = Math.min(40, Math.round(u * 40)), g = c.slice(Math.max(0, n - 12), n + 1); if (g.length > 1) s += '<g filter="url(#cpGl)">' + ln(g, "#fff2a0", 6, .95) + '</g>'; if (u <= 1) { var e = W(c[n]); s += spark(e[0], e[1], 13, Math.floor(k * 40)); } }); }
    return s; }
  function spark(x, y, r, sd) { var d = ""; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + rnd(sd + i), l = r * (.7 + rnd(sd * 3 + i)); d += "M" + f(x) + " " + f(y) + " L" + f(x + Math.cos(a + .25) * l * .5) + " " + f(y + Math.sin(a + .25) * l * .5) + " L" + f(x + Math.cos(a) * l) + " " + f(y + Math.sin(a) * l); } return '<g filter="url(#cpGl)"><path d="' + d + '" stroke="#ffe45c" stroke-width="2.2" fill="none" stroke-linejoin="round"/>' + el(x, y, Math.min(r * .3, 24), Math.min(r * .3, 24), 0, "#fff") + '</g>'; }
  // the storm of ventricular fibrillation: many small wavelets, each going its own way
  function storm(t, k) { var s = "", n = 26; k = k == null ? 1 : k; for (var i = 0; i < n; i++) { var life = .42, u = (t / life + rnd(i)) % 1, sd = i + n * Math.floor(t / life + rnd(i)), q = [lerp(150, 280, rnd(sd)), lerp(60, 220, rnd(sd + 50))]; if (q[1] < 150 - (q[0] - 130) * 1 || (q[0] > 262 && q[1] < 110)) continue; var a = rnd(sd + 9) * 6.28, r = 5 + 17 * u, p = []; for (var j = 0; j < 7; j++) { var b = a + (j - 3) * .34; p.push([q[0] + Math.cos(b) * r, q[1] + Math.sin(b) * r]); } s += '<g opacity="' + (k * Math.sin(u * 3.14)).toFixed(2) + '">' + ln(M(H, p), "#3a2408", 5.4, .6) + ln(M(H, p), "#ffdf4a", 3) + '</g>'; if (i % 4 === 0) { var z = W(H(q)); s += '<g opacity="' + (k * (1 - u)).toFixed(2) + '">' + spark(z[0], z[1], 9, sd) + '</g>'; } } return s; }

  // ── vessels (body units) ──
  var ARCH = [H([84, 87]), H([64, 86]), [810, 34], [778, 52], [756, 88], [752, 128], [768, 168], [800, 192], [850, 206], [920, 210], [1000, 206], [1080, 196], [1180, 186], [1290, 184], [1420, 190], [1560, 192]],
    ASC = [H([148, 122]), H([128, 107]), H([100, 90]), H([72, 86]), [820, 36], [796, 40]],
    CAR = [[762, 72], [730, 92], [690, 112], [640, 125], [560, 129], [480, 130], [400, 126], [340, 117], [296, 116], [268, 124], [254, 134]],
    SVC = [H([112, 44]), [856, -2], [820, -6], [780, -2], [730, 22], [680, 60], [620, 96], [540, 110], [460, 112], [390, 108], [330, 104]],
    IVC = [H([188, 50]), [986, 20], [1030, 64], [1068, 116], [1120, 150], [1200, 158], [1300, 156], [1420, 160], [1560, 162]],
    PA = [[866, 60], [842, 86], [822, 112], [806, 140]],
    TRA = [[588, 110], [640, 118], [700, 130], [760, 142], [812, 154]];

  // ── bones ──
  function bone(p, seed, o) { o = o || {}; var d = o.poly ? C.poly(p) : cr(p, true), xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }), b = [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)];
    return '<path d="' + d + '" fill="#efe0bd"/>' + clip(d, C.specks(b, o.n || Math.round((b[2] - b[0]) * (b[3] - b[1]) / 34), seed, "#a8743f", o.r || 2.3, .62) + C.specks(b, Math.round((b[2] - b[0]) * (b[3] - b[1]) / 90), seed + 31, "#fff6dc", 2.2, .8)) + '<path d="' + d + '" fill="none" stroke="#fbf1d8" stroke-width="5" opacity=".9"/><path d="' + d + '" fill="url(#cpS)"/><path d="' + d + '" fill="#000" filter="url(#cpSm)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  function rot(p, c, a) { a = a / 57.3; var k = Math.cos(a), z = Math.sin(a); return p.map(function (q) { return [c[0] + q[0] * k - q[1] * z, c[1] + q[0] * z + q[1] * k]; }); }
  var VT = [[-9, 166], [5, 172], [24, 179], [44, 187], [66, 193], [88, 199], [110, 202], [132, 203.5], [154, 203.5], [177, 203], [200, 201], [225, 198.5], [252, 195], [281, 191], [311, 187], [342, 184], [374, 182], [406, 182]];
  function spine() { var s = "", c = VT.map(T), n = c.length, i, back = [], can = [];
    var CV = [[262, 150], [284, 152], [306, 154], [328, 157], [350, 161], [371, 167], [391, 175]].map(D).concat([[572, 199]]); c = CV.concat([[609, 221]], c.slice(2)); n = c.length;
    function ang(i) { var a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; }
    // canal and cord
    for (i = 0; i < n; i++) { var a = ang(i) / 57.3, h = i < 8 ? 30 : 38; can.push([c[i][0] - Math.sin(a) * h, c[i][1] + Math.cos(a) * h]); }
    s += tube(can, 27, "#caa98b", { n: 70, sw: 1.8 }) + tube(can, function (k) { return k > .86 ? 9 : 16; }, "#f3e3a2", { n: 70, sw: 1.4 }); for (i = 0; i < 3; i++) s += ln(off(dense(can, 60), (i - 1) * 4), "#b08d3c", .8, .6);
    for (i = 0; i < n; i++) { var A = ang(i), th = i > 7, w = i < 8 ? 12.5 : 16.5 + (i - 8) * .75, h2 = i < 8 ? 12 : 21 + (i - 8) * .5;
      // the spinous process, slanting toward the feet, and the joint behind the canal
      var y0 = th ? h2 + 26 : 42, L = th ? (i < 17 ? 44 : 38) : 34, sl = th ? (i < 17 ? 30 : 12) : 14, sp = [[-w * .55, y0 - 2], [w * .5, y0 - 5], [w * .6 + sl * .5, y0 + L * .42], [w * .55 + sl, y0 + L * .86], [w * .2 + sl, y0 + L], [-w * .15 + sl * .8, y0 + L * .86], [-w * .3 + sl * .3, y0 + L * .42]];
      s += bone(rot(sp, c[i], A), 100 + i * 7, { r: 1.9 });
      if (i < n - 1) { var m = [(c[i][0] + c[i + 1][0]) / 2, (c[i][1] + c[i + 1][1]) / 2], a2 = Math.atan2(c[i + 1][1] - c[i][1], c[i + 1][0] - c[i][0]) * 57.3, g = Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]) / 2 - w * .82; s += sol(rot([[-g, -h2 - 1], [g, -h2 - 1], [g + 1.5, 0], [g, h2 + 1], [-g, h2 + 1], [-g - 1.5, 0]], m, a2), "#a9c3cf", { sw: 1.6, f: "Sm" }) + ln(rot([[0, -h2 + 4], [1, 0], [0, h2 - 4]], m, a2), "#6d8f9f", 1.2, .7); }
      s += bone(rot([[-w, -h2], [0, -h2 + 2.4], [w, -h2], [w - 2.4, 0], [w, h2], [0, h2 - 2], [-w, h2], [-w + 2.4, 0]], c[i], A), 300 + i * 11); }
    return s; }
  function sternum() {
    var man = [[53, 64], [57, 58], [66, 53], [78, 49], [90, 45], [99, 41], [101, 47], [97, 53], [87, 60], [76, 66], [64, 70], [55, 69]], bod = [[102, 40.5], [115, 35], [132, 28], [150, 23], [170, 18.5], [190, 15.5], [208, 13.5], [214, 14], [214, 20], [205, 22.5], [188, 25], [168, 28.5], [148, 33.5], [130, 39.5], [114, 46], [104, 50]], xi = [[217, 14], [228, 13.5], [240, 14.5], [248, 17.5], [242, 20.5], [229, 21.5], [218, 20.5]];
    return sol(M(T, [[98, 41], [103, 39.5], [105, 50], [100, 53]]), "#a9c3cf", { sw: 1.4, f: "Sm" }) + bone(M(T, man), 700) + bone(M(T, bod), 740) + [128, 150, 172, 194].map(function (x, i) { return ln(M(T, [[x, 29.5 - i * 4.6], [x + 1.4, 34 - i * 4.4], [x + 2, 40 - i * 5.2]]), "#a8743f", 2, .6); }).join("") + sol(M(T, xi), "#b9d0d8", { sw: 1.6, f: "Sm" }); }

  // ── head: the face from outside, the skull and brain cut open ──
  var FACE = [[437, 98], [400, 91], [372, 85], [354, 81], [347, 62], [344, 34], [338, 23], [322, 18], [306, 20], [299, 14], [292, 19], [284, 13], [272, 16], [264, 17], [258, 6], [249, -3], [239, 0], [224, 12], [208, 28], [197, 39], [188, 45], [176, 46], [160, 45], [130, 46], [105, 55], [80, 75], [62, 100], [50, 130], [46, 165], [50, 205], [62, 240], [82, 270], [105, 295], [135, 312], [170, 319], [205, 314], [235, 302], [255, 288], [275, 270], [292, 257], [312, 250], [340, 249], [370, 253], [400, 262], [437, 276]];
  var SKO = [[196, 48], [170, 50], [135, 52], [108, 62], [86, 80], [68, 106], [60, 135], [58, 168], [62, 205], [74, 238], [94, 264], [122, 281], [158, 289], [196, 286], [226, 274], [248, 254], [264, 228], [269, 208]],
    BRN = [[186, 69], [166, 62], [140, 61], [118, 66], [98, 80], [82, 104], [74, 134], [72, 166], [76, 202], [88, 234], [108, 256], [134, 268], [164, 274], [192, 270], [208, 256], [208, 240], [196, 226], [188, 210], [184, 196], [170, 190], [172, 150], [180, 134], [188, 124], [190, 96]];
  function brain(o) { var b = o.brain == null ? 1 : o.brain, t = o.t || 0, s = "", i, j;
    var g1 = mix("#8c8287", "#f2aea1", b), g2 = mix("#5f565e", "#b85f55", b), g3 = mix("#aaa1a5", "#ffd9cd", b), wh = mix("#b4acab", "#f7ebdd", b);
    var d = cr(M(D, BRN), true); s += sh(d, g1, { sw: 2.4 });
    // the folds: sulci running in from the surface, each with its dark groove and a lit bank
    var cx = 150, cy = 158, fold = "";
    for (i = 0; i < 25; i++) { var a = 1.02 - i / 25 * 5.15 - .55, R0 = 999, q; for (j = 0; j < 96; j++) { q = dense2(BRN, j / 96); var aa = Math.atan2(q[1] - cy, q[0] - cx), da = Math.abs(((aa - a) % 6.283 + 9.425) % 6.283 - 3.1416); if (da < .05) { R0 = Math.hypot(q[0] - cx, q[1] - cy); break; } } if (R0 > 900) continue;
      var L = [], k, wob = rnd(i + 3) * 6; for (k = 0; k <= 6; k++) { var u = k / 6, r = lerp(R0 + 2, lerp(56, 66, rnd(i)), u * (i % 3 ? .82 : 1)), an = a + .11 * Math.sin(u * 5 + wob) + (rnd(i + 70) - .5) * .22 * u; L.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r]); }
      var P = M(D, L); fold += ln(P, g2, 7, .55, ' filter="url(#cpB1)"') + ln(P, mix("#3b3238", "#6d2a26", b), 2.6, .95) + ln(P.map(function (z) { return [z[0] + 3.4, z[1] + 3.2]; }), g3, 2.6, .75);
      for (j = 0; j < 2; j++) { var e = L[2 + j * 2], sg = j ? 1 : -1, an2 = a + 1.57 * sg, z = M(D, [e, [e[0] + Math.cos(an2) * 7, e[1] + Math.sin(an2) * 7], [e[0] + Math.cos(an2 + .5) * 14, e[1] + Math.sin(an2 + .5) * 14]]); fold += ln(z, mix("#3b3238", "#6d2a26", b), 2, .8) + ln(z.map(function (v) { return [v[0] + 2.4, v[1] + 2.6]; }), g3, 1.8, .6); } }
    s += clip(d, fold);
    // corpus callosum, thalamus, the hollow, brainstem
    s += sol(M(D, [[186, 126], [172, 116], [150, 108], [130, 116], [118, 140], [118, 168], [128, 192], [146, 205], [166, 207], [178, 198], [176, 184], [164, 186], [150, 186], [140, 172], [136, 152], [142, 134], [154, 126], [170, 130], [180, 138]]), wh, { sw: 1.8 });
    for (i = 0; i < 16; i++) { var v = i / 15 * 3.6 + 1.45; s += ln(M(D, [[150 + Math.cos(-v) * 27 - 4, 158 - Math.sin(-v) * -38], [150 + Math.cos(-v) * 32 - 6, 158 + Math.sin(-v) * 45]]), "#b39a80", .8, .5); }
    s += sol(M(D, [[140, 152], [146, 134], [160, 128], [176, 132], [186, 142], [184, 158], [172, 170], [166, 182], [152, 180], [142, 168]]), mix("#6d6569", "#c9857a", b), { f: "Cav", sw: 1.4 }) + sol(M(D, [[146, 150], [156, 141], [168, 146], [170, 158], [160, 168], [149, 164]]), mix("#938a8c", "#e9b6a6", b), { sw: 1.4, f: "Sm" });
    s += sol(M(D, [[182, 142], [196, 142], [212, 146], [224, 154], [232, 161], [250, 165], [272, 170], [290, 171], [290, 199], [268, 198], [248, 195], [232, 194], [218, 186], [200, 180], [186, 176], [176, 170], [176, 156]]), wh, { sw: 1.8 }) + ln(M(D, [[196, 168], [226, 178], [260, 184], [288, 185]]), "#b39a80", 2, .6);
    s += sol(M(D, [[190, 146], [206, 146], [220, 153], [224, 162], [212, 168], [196, 165], [186, 156]]), mix("#a69c9c", "#f3cfbf", b), { sw: 1.4, f: "Sm" });
    // cerebellum and its tree
    var CB = [[190, 198], [200, 190], [214, 192], [226, 197], [240, 194], [250, 202], [251, 216], [244, 232], [230, 244], [212, 246], [198, 236], [190, 220], [187, 208]], dc = cr(M(D, CB), true), tr = "";
    s += sh(dc, mix("#7f7579", "#d98d7f", b), { sw: 2 }); for (i = 0; i < 44; i++) { var qq = dense2(CB, i / 44); tr += ln(M(D, [qq, [lerp(qq[0], 220, .3) + rnd(i) * 3, lerp(qq[1], 214, .3)]]), g2, 1.4, .8); }
    [[204, 200], [198, 214], [204, 232], [220, 238], [236, 230], [244, 214], [238, 202]].forEach(function (q, n) { tr += ln(M(D, [[222, 200], [lerp(222, q[0], .5) + 2, lerp(200, q[1], .55)], q]), wh, 4.4) + ln(M(D, [[lerp(222, q[0], .6), lerp(200, q[1], .6)], [q[0] + 6, q[1] - 5]]), wh, 2.4) + ln(M(D, [[lerp(222, q[0], .6), lerp(200, q[1], .6)], [q[0] - 6, q[1] + 3]]), wh, 2.4); }); s += clip(dc, tr);
    // the arteries that feed it, grown from the ring at the base over the folds; art 0..1 = how far bright blood has reached
    s += arteries(o.art == null ? b : o.art, t, o.bflow || 0);
    return s; }
  var TREE = null;
  function tree() { if (TREE) return TREE; TREE = []; var root = [186, 136];
    function grow(p, a, len, w, dep, d0, sd) { var L = [p], n = 5, x = p[0], y = p[1]; for (var i = 0; i < n; i++) { a += (rnd(sd + i * 3) - .5) * .5; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; L.push([x, y]); } if (!inside(x, y)) { if (dep) return; } TREE.push({ p: L, w: w, d: d0, l: len }); if (dep < 3) for (var j = 0; j < 2; j++) { var z = L[3 + j * 2]; grow(z, a + (j ? -1 : 1) * (.45 + .4 * rnd(sd + j + 20)), len * .62, w * .62, dep + 1, d0 + len, sd * 2 + j * 7 + 5); } }
    function main(P, w) { TREE.push({ p: P, w: w, d: 0, l: 150 }); return P; }
    var m1 = main([root, [184, 120], [170, 106], [148, 98], [126, 106], [110, 128], [106, 160], [114, 192], [132, 212], [156, 222], [178, 220]], 5);
    [[2, -.9, 34], [3, -1.5, 34], [4, -2.3, 34], [5, -2.8, 32], [6, 3.1, 32], [7, 2.6, 34], [8, 2.1, 38], [9, 1.5, 42], [10, 1.1, 36]].forEach(function (q, i) { grow(m1[q[0]], q[1], q[2], 3, 0, 14 * q[0], 11 + i * 13); });
    main([root, [200, 140], [214, 158], [222, 176], [232, 196]], 3.4); grow([222, 176], 1.2, 40, 2.6, 0, 30, 311); grow([184, 120], -.9, 40, 2.8, 0, 12, 401); return TREE; }
  function inside(x, y) { var c = false; for (var i = 0, j = BRN.length - 1; i < BRN.length; j = i++) { var a = BRN[i], b = BRN[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c || (x > 188 && x < 250 && y > 192 && y < 244); }
  function arteries(k, t, fl) { var s = "", reach = k * 330; tree().forEach(function (b, i) { var P = M(D, b.p), on = cl((reach - b.d) / b.l), w = b.w; s += ln(P, "#2a1512", w + 2, .85) + ln(P, "#6f5a63", w); if (on > .02) { var c = dense(P, 30), g = c.slice(0, Math.max(2, Math.round(on * 30) + 1)); s += ln(g, "#e0262f", w) + ln(g.map(function (q) { return [q[0] - .6, q[1] - .8]; }), "#ffb3a8", w * .3, .9); } }); return s; }

  function head(o) { var s = "", skin = o.skin || mix("#c4a99a", "#dba183", o.face == null ? 1 : o.face), skd = mix("#94796d", "#a96a4e", o.face == null ? 1 : o.face), i;
    // the skull: outer table, spongy layer, inner table, then the dark space the brain sits in
    var so = dense(M(D, SKO), 70), si = off(so, -20), bd = cr(so.concat(si.slice().reverse()), true);
    var inn = cr(off(so, -20).concat(M(D, [[262, 206], [262, 196], [250, 164], [232, 158], [226, 150], [206, 138], [198, 128], [196, 100], [196, 66]])), true);
    s += '<path d="' + inn + '" fill="#6b2f2c"/><path d="' + inn + '" fill="#000" filter="url(#cpCav)"/>' + brain(o);
    s += '<path d="' + bd + '" fill="#efe0bd"/>' + clip(bd, (function () { var z = ""; for (var j = 0; j < 260; j++) { var q = so[Math.floor(rnd(j) * 70)], w = off(so, -4 - 12 * rnd(j + 300))[Math.floor(rnd(j) * 70)]; z += el(w[0] + 5 * rnd(j + 5), w[1] + 5 * rnd(j + 6), 1.8, 1.3, 0, "#a8743f", ' opacity=".6"'); } return z; })()) + '<path d="' + bd + '" fill="#000" filter="url(#cpSm)"/><path d="' + bd + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
    // scalp and short hair
    var hs = dense(M(D, [[176, 44], [150, 45], [130, 46], [105, 55], [80, 75], [62, 100], [50, 130], [46, 165], [50, 205], [62, 240], [82, 270], [105, 295], [135, 312], [170, 319], [205, 314], [232, 303]]), 130), hr = "";
    for (i = 0; i < 520; i++) { var q = hs[Math.floor(rnd(i) * 130)], u = Math.floor(rnd(i) * 130), n1 = hs[Math.min(130, u + 1)], n0 = hs[Math.max(0, u - 1)], a = Math.atan2(n1[1] - n0[1], n1[0] - n0[0]), le = 11 + 12 * rnd(i + 7), dn = 3 + rnd(i + 8) * 9; q = [q[0] - Math.sin(a) * -dn * .7, q[1] + Math.cos(a) * -dn * .7]; hr += ln([q, [q[0] + Math.cos(a - .25) * le * .5, q[1] + Math.sin(a - .25) * le * .5], [q[0] + Math.cos(a - .08) * le, q[1] + Math.sin(a - .08) * le]], ["#17110d", "#2b2019", "#3d2d22", "#5a4433"][i % 4], 1.7, .95); }
    var hb = cr(hs.concat(off(hs, -13).reverse()), true); s += '<path d="' + hb + '" fill="#1d1612"/>' + hr + ln(off(hs, 1), INK, 2);
    // the face, whole, from the forehead to the throat
    var cut = [[432, 101], [404, 109], [372, 114], [346, 122], [322, 130], [300, 134], [276, 130], [256, 120], [236, 112], [214, 104], [200, 88], [190, 66], [176, 45]], fp = M(D, FACE.slice(1, 24)).concat(M(D, cut.slice().reverse())), fd = cr(fp, true), g = "";
    g += el.apply(0, D([232, 86]).concat([34, 26, 20, "#c96f55", ' opacity=".3" filter="url(#cpB3)"'])) + el.apply(0, D([330, 44]).concat([26, 20, 10, "#fff", ' opacity=".18" filter="url(#cpB3)"'])) + ln(M(D, [[352, 82], [344, 100], [322, 116], [296, 124]]), "#6e3b28", 9, .4, ' filter="url(#cpB3)"') + ln(M(D, [[262, 40], [272, 52], [290, 62], [300, 60]]), "#7c4530", 5, .35, ' filter="url(#cpB2)"');
    for (i = 0; i < 300; i++) { var bx = lerp(286, 392, rnd(i + 40)), by = lerp(24, 122, rnd(i + 41)); if (by < 24 + (bx > 340 ? (bx - 340) * 1.4 + 30 : 0) || by > 128 - Math.abs(bx - 330) * .3 || (bx < 304 && by > 46 && by < 96)) continue; var bp = D([bx, by]); g += ln([bp, [bp[0] + 3.4, bp[1] - 2.2]], "#33241b", 1, .5); }   // stubble
    s += '<path d="' + fd + '" fill="' + skin + '"/>' + clip(fd, '<path d="' + fd + '" fill="url(#cpV)"/>' + g) + '<path d="' + fd + '" fill="#000" filter="url(#cpSol)"/><path d="' + fd + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    var ce = M(D, cut.slice(1)); s += ln(ce, "#f3d9a0", 6.5) + ln(off(ce, 4), "#b4463c", 3.4) + ln(ce, INK, 1.2, .8) + ln(off(ce, 7), INK, 1.4);
    // eye shut (or open at the very end), brow, nostril, lips parted
    var e = D([222, 56]), eo = o.eye || 0;
    s += ln(M(D, [[206, 47], [203, 58], [207, 72]]), "#7c4530", 5, .45, ' filter="url(#cpB2)"');
    if (eo > .15) s += sol([[e[0] - 7, e[1] + 14], [e[0] - 9 * eo, e[1]], [e[0] - 2, e[1] - 15], [e[0] + 8 * eo, e[1] - 3]], "#fbf6ec", { sw: 1.4, nf: true }) + el(e[0] - 1, e[1] - 6, 5.5 * eo, 7, 0, "#4a2d1a", ' stroke="#1b120b" stroke-width="1.4"') + el(e[0] - 1, e[1] - 6, 2.4, 3.2, 0, "#0d0805") + el(e[0] - 3, e[1] - 8, 1.4, 1.4, 0, "#fff");
    else { s += ln([[e[0] - 3, e[1] - 17], [e[0] + 5, e[1] - 6], [e[0] + 5, e[1] + 8], [e[0] - 1, e[1] + 17]], INK, 2.6) + ln([[e[0] - 9, e[1] - 12], [e[0] - 7, e[1] + 2], [e[0] - 9, e[1] + 14]], "#7c4530", 1.6, .8); for (i = 0; i < 9; i++) { var y = lerp(-14, 13, i / 8), x = 5 * (1 - Math.pow(y / 18, 2)); s += ln([[e[0] + x, e[1] + y], [e[0] + x + 6, e[1] + y - 3], [e[0] + x + 8.5, e[1] + y - 6]], INK, 1.5); } }
    for (i = 0; i < 40; i++) { var bu = rnd(i), b0 = D([lerp(203, 200, bu) + 4.5 * rnd(i + 5) * (1 - bu * .4), lerp(47, 72, bu)]); s += ln([b0, [b0[0] - 2.5, b0[1] + 4], [b0[0] - 2, b0[1] + 8]], "#1d1612", 1.3, .9); }
    s += sol(M(D, [[258, 12], [262, 18], [260, 25], [255, 24], [254, 17]]), "#4a1f18", { sw: 1.4, nf: true }) + ln(M(D, [[250, 22], [252, 33], [262, 35], [267, 27]]), "#7c4530", 2.4, .85);
    s += sol(M(D, [[292, 18], [284, 13], [276, 16], [280, 27], [288, 41], [292, 38]]), "#b8665c", { sw: 1.4, f: "Sm" }) + sol(M(D, [[296, 19], [302, 15], [310, 20], [306, 31], [297, 42], [294, 38]]), "#b8665c", { sw: 1.4, f: "Sm" }) + sol(M(D, [[291, 18], [297, 18], [296, 32], [293, 41], [291, 32]]), "#3a1110", { sw: 1, nf: true }) + ln(M(D, [[292.5, 20], [293, 30]]), "#f4ead8", 2.6);
    return s; }

  // ── the whole cut body ──
  var TOPB = [[15, 81], [30, 79], [42, 73], [50, 62], [60, 54], [78, 48], [100, 37], [125, 23], [150, 14], [175, 9], [205, 6], [240, 7], [270, 10], [310, 16], [345, 22], [390, 28], [450, 32], [530, 34]];
  var SLIDE = 52;   // 2.6 cm: heart, arch and diaphragm against the breastbone, as on the CT (allowing for the breath held in it)
  function body(o) {
    o = o || {}; var t = o.t || 0, s = "", i; C.Q.c = o.c || 0; var ox = o.ox == null ? 1 : o.ox, fl = o.flow || 0, x1 = 1700;
    var top = M(D, FACE.slice(0, 5)).reverse().concat(M(T, TOPB)); top = top.filter(function (p, k) { return k === 0 || p[0] > top[k - 1][0]; });
    var bot = [[x1, 378], [1500, 378], [1240, 378], [1060, 379], [900, 378], [760, 376], [690, 366], [620, 336], [540, 304]].concat(M(D, [[370, 253], [340, 249], [312, 250], [292, 257], [275, 270]]));
    var skin = mix("#c4a99a", "#dba183", o.face == null ? 1 : o.face), out = cr(top.concat(bot), true);
    // ground shadow, skin, fat, muscle
    if (o.shadow !== false) s += '<ellipse cx="760" cy="392" rx="720" ry="20" fill="#2a2016" opacity=".28" filter="url(#cpSh)"/>';
    var hd = M(D, FACE), hc = [320, 170], hin = hd.map(function (p, k) { var dx = hc[0] - p[0], dy = hc[1] - p[1], l = Math.hypot(dx, dy); return [p[0] + dx / l * 7, p[1] + dy / l * 7]; });
    s += sh(cr(hd, true), skin, { sw: 3 }) + '<path d="' + cr(hin, true) + '" fill="#f3cf7c"/><path d="' + cr(hin, true) + '" fill="url(#cpFat)"/>' + '<path d="' + cr(M(D, [[176, 60], [200, 80], [230, 110], [300, 130], [440, 104], [437, 268], [400, 250], [360, 240], [330, 238], [300, 244], [276, 262], [250, 278], [200, 294]]), true) + '" fill="#a5443a"/><path d="' + cr(M(D, [[176, 60], [200, 80], [230, 110], [300, 130], [440, 104], [437, 268], [400, 250], [360, 240], [330, 238], [300, 244], [276, 262], [250, 278], [200, 294]]), true) + '" fill="url(#cpMus)"/>';
    s += '<g clip-path="url(#cpNk)">' + sh(out, skin, { sw: 3 });
    var tD = dense(top, 130), bD = dense(bot, 90), fat = cr(off(tD, 6).concat(off(bD, 6)), true), mus = cr(off(tD, function (k) { return 6 + 13 * cl(k * 3 - .6) + 8 * cl(k * 3 - 2.1); }).concat(off(bD, 18)), true);
    s += '<path d="' + fat + '" fill="#f3cf7c"/><path d="' + fat + '" fill="url(#cpFat)"/><path d="' + fat + '" fill="none" stroke="#8a5a2c" stroke-width="1.3"/><path d="' + mus + '" fill="#b04a40"/><path d="' + mus + '" fill="url(#cpMus)"/><path d="' + mus + '" fill="#000" filter="url(#cpSol)"/><path d="' + mus + '" fill="none" stroke="#5a1c17" stroke-width="1.6"/>';
    // long back muscles
    s += clip(mus, (function () { var z = ""; for (var j = 0; j < 90; j++) { var x = lerp(560, 1400, rnd(j)), y = lerp(306, 366, rnd(j + 60)) + (x < 700 ? (700 - x) * -.22 : 0); z += ln([[x, y], [x + 40, y - 2], [x + 90, y + 2]], j % 3 ? "#7a2620" : "#eb9d8c", 1.5, .55); } return z; })());
    s += '</g>';
    // the chest space
    var CAV = M(T, [[62, 77], [76, 68], [100, 54.5], [125, 44], [150, 35.5], [175, 29.5], [200, 26], [225, 24], [248, 25.5], [244, 33], [236, 45], [230, 60], [227, 78], [226, 98], [229, 120], [238, 145], [252, 163], [270, 172], [250, 176], [225, 181], [200, 183], [177, 184], [154, 184], [132, 183], [110, 181], [88, 177], [66, 170], [44, 163], [22, 154], [4, 144], [-6, 124], [8, 110], [34, 98]]).map(function (p) { return p[0] > 1050 && p[0] < 1170 ? [p[0] + SLIDE, p[1]] : p; }), cd = cr(CAV, true);
    s += '<path d="' + cd + '" fill="' + mix("#b98f90", "#e3a7a0", .3 + .7 * ox) + '"/><path d="' + cd + '" fill="url(#cpLung)"/><path d="' + cd + '" fill="#000" filter="url(#cpCav)" opacity=".8"/>' + clip(cd, (function () { var z = "", j; for (j = 0; j < 9; j++) z += ln(M(T, [[110 + j * 14, 46 - j * 2.5], [128 + j * 11, 80], [150 + j * 9, 120], [170 + j * 6, 172]]), "#a75f62", 1.3, .35); return z; })()) + '<path d="' + cd + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    // belly: liver, stomach, bowel under the diaphragm
    C.Q.sh = SLIDE;
    var ab = cr(M(T, [[252, 24], [246, 34], [238, 46], [232, 62], [229, 80], [229, 98], [232, 120], [241, 145], [256, 163], [280, 170], [330, 166], [390, 163], [470, 163], [470, 44], [390, 40], [345, 33], [300, 27], [270, 24]]), true);
    s += '<path d="' + ab + '" fill="#8d3b34"/><path d="' + ab + '" fill="#000" filter="url(#cpCav)"/>' + clip(ab, sol(M(T, [[250, 27], [240, 46], [234, 66], [233, 86], [240, 104], [262, 100], [290, 84], [318, 62], [336, 44], [330, 34], [300, 29], [272, 25]]), "#8c3a2a", {}) + ln(M(T, [[246, 40], [240, 62], [240, 84]]), "#e99b80", 6, .5, ' filter="url(#cpB2)"') +
      sol(M(T, [[242, 108], [252, 104], [272, 102], [296, 90], [318, 76], [330, 84], [322, 108], [300, 128], [274, 140], [252, 138], [241, 124]]), "#d58a78", {}) + (function () { var z = "", j; for (j = 0; j < 5; j++) z += ln(M(T, [[250 + j * 4, 112 + j * 5], [276 + j * 3, 108 + j * 5], [306, 92 + j * 7]]), "#8f4438", 1.6, .6); return z; })() +
      [[336, 60, 20], [364, 56, 21], [388, 70, 20], [346, 92, 22], [376, 98, 22], [334, 124, 21], [362, 132, 22], [390, 128, 20], [310, 146, 18], [340, 154, 18], [374, 156, 18]].map(function (q, j) { var p = T([q[0], q[1]]); return sol([[p[0] - q[2] * 1.5, p[1]], [p[0] - q[2], p[1] - q[2]], [p[0], p[1] - q[2] * 1.15], [p[0] + q[2] * 1.1, p[1] - q[2] * .9], [p[0] + q[2] * 1.5, p[1] + 2], [p[0] + q[2], p[1] + q[2]], [p[0], p[1] + q[2] * 1.1], [p[0] - q[2] * 1.1, p[1] + q[2] * .9]], j % 2 ? "#e2a08c" : "#d9927f", { sw: 1.8 }) + ln([[p[0] - 8, p[1] - q[2] * .9], [p[0] - 3, p[1]], [p[0] - 9, p[1] + q[2] * .9]], "#8f4438", 1.4, .6) + ln([[p[0] + 12, p[1] - q[2] * .9], [p[0] + 16, p[1]], [p[0] + 10, p[1] + q[2] * .9]], "#8f4438", 1.4, .6); }).join("")) + '<path d="' + ab + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    C.Q.sh = 0; s += spine(); C.Q.sh = SLIDE;
    // food pipe, windpipe with its rings
    s += tube([[600, 134], [680, 152], [760, 182], [840, 204], [940, 226], [1040, 222], [1090, 190], [1118, 140]], 17, "#c98474", { n: 50 });
    s += tube(TRA, 40, "#e9b8a8", { n: 40 }) + (function () { var z = "", c = dense(TRA, 19), a = off(c, 18), b = off(c, -18), j; for (j = 1; j < 19; j++) z += ln([b[j], [c[j][0] + 5, c[j][1]], a[j]], INK, 7.4) + ln([b[j], [c[j][0] + 5, c[j][1]], a[j]], "#cfe0e4", 5) + ln([[b[j][0], b[j][1] + 5], [c[j][0] + 3, c[j][1] - 4]], "#fff", 1.8, .8); return z; })();
    // the voice box
    s += sol(M(D, [[368, 92], [384, 90], [402, 94], [426, 102], [430, 116], [424, 132], [400, 136], [378, 130], [366, 114]]), "#c9dce2", {}) + ln(M(D, [[384, 96], [392, 112], [388, 130]]), "#6d8f9f", 1.8, .7) + ln(M(D, [[408, 100], [412, 116], [408, 132]]), "#6d8f9f", 1.8, .7);
    // vessels. Veins blue-violet, arteries red; bright when fed
    var A = mix("#8a4a50", "#d5322f", o.art1 == null ? ox : o.art1), V = mix("#5a5a78", "#5273b0", .3 + .7 * ox), ac = o.cellA || "#ffd0c4";
    s += tube(IVC, function (k) { return 34 - 8 * k; }, V, { n: 60 }) + tube(SVC, function (k) { return 34 - 20 * k; }, V, { n: 70 });
    s += tube([[790, 62], [738, 80], [700, 96], [640, 112], [560, 120]], function (k) { return 19 - 7 * k; }, A, { n: 24 }) + tube([[782, 74]].concat(CAR), function (k) { return 25 - 12 * k; }, A, { n: 70 });
    s += tube(ARCH, function (k) { return k < .16 ? lerp(35, 50, k / .16) : 50 - 18 * (k - .16) / .84; }, A, { n: 90, sw: 2.6 });
    s += tube(PA, 34, mix("#5d5068", "#7a62a4", .3 + .7 * ox), { n: 24 });
    // the heart in its sac
    var hb = o.heart || {}; hb.t = t; if (hb.ox == null) hb.ox = ox;
    s += sol(M(H, OUT.map(function (p) { var dx = p[0] - 180, dy = p[1] - 122, l = Math.hypot(dx, dy); return [p[0] + dx / l * 5, p[1] + dy / l * 5]; })), "#b7ccd4", { sw: 2, nf: true }) + heart(hb);
    s += root(hb, o.rootCells);
    if (o.blood) { var a = o.blood; s += C.cells(ASC, 26, fl * 78, { gap: 19, col: "#ff4a44" }) + '<g opacity="' + a + '">' + C.cells(ARCH, 34, fl * 78, { gap: 22, rows: 3, col: "#ff5a50" }) + C.cells(CAR, 17, fl * 78, { gap: 18, rows: 1, col: "#ff6a5c", r: 4.4 }) + '</g>'; }
    if (o.veins) s += '<g opacity="' + o.veins + '">' + C.cells(SVC.slice(1).reverse(), 18, (o.back || 0) * 60, { gap: 19, rows: 1, col: "#8fa8e6", ink: "#27366b" }) + C.cells(IVC.slice(3).reverse(), 22, (o.back || 0) * 60, { gap: 19, rows: 2, col: "#8fa8e6", ink: "#27366b" }) + '</g>';
    if (o.wires != null) s += wires(o.wires < 0 ? null : o.wires);
    if (o.storm) s += storm(t, o.storm);
    // the breathing muscle
    s += tube(M(T, [[250, 25], [245, 33], [237, 45], [231, 61], [228, 79], [227.5, 98], [230.5, 120], [239, 145], [254, 163], [276, 171]]), 10, "#b5483d", { n: 40, sw: 1.8 }); C.Q.sh = 0; s += sternum();
    s += head(o);
    if (o.cloth) s += cloth(tD, o.cloth);
    C.Q.c = 0; return '<g mask="url(#cpEnd)">' + s + '</g>';
  }
  function QVset(h) { QV = h ? { t: h.t || 0, vf: h.vf || 0, beat: h.beat || 0, atr: h.atr || 0 } : null; }
  // the shirt, cut along with him: a band of cloth on the skin, with its weave and wrinkles
  function cloth(tD, col) { var a = tD.filter(function (p) { return p[0] > 706; }), b = off(a, -8), d = cr(a.concat(b.slice().reverse()), true), z = "", i; for (i = 2; i < a.length - 1; i += 2) z += ln([a[i], [lerp(a[i][0], b[i][0], .5) + 2, lerp(a[i][1], b[i][1], .5)], b[i]], "#1b2a35", 1, .35); return sh(d, col, { f: "Sm", sw: 2.2 }) + clip(d, z); }

  C.H = H; C.T = T; C.D = D; C.M = M; C.body = body; C.heart = heart; C.cups = cups; C.root = root; C.heartWhole = heartWhole; C.wires = wires; C.storm = storm; C.spark = spark; C.brain = brain; C.headCut = head; C.bone = bone; C.PATH = { ARCH: ARCH, CAR: CAR, SVC: SVC, IVC: IVC, ASC: ASC }; C.HP = { OUT: OUT, LV: LV, RV: RV, LA: LA, RA: RA };
})(CP);
