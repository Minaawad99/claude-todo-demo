/* The real right palm of this episode, in vector: outline, light and shade, creases traced from a photo (tools in fingers/tools),
   moved by a skeleton (21 real joints), so each finger opens and closes by itself.
   HAND.palm({ang: {index, middle, ring, little, thumb}, s, x, y, ...}) : ang in degrees from the «رقم سبعة» pose, + = toward the thumb.
   Units: the photo's pixels (740 × 1520, fingers up). HAND.at(name, ang) gives a joint's moved place for labels and arrows. */
var HAND = (function () {
  var D = HAND_DATA, LM = D.lm, N = 0, INK = "#2a2016", F = { index: [5, 6, 7, 8], middle: [9, 10, 11, 12], ring: [13, 14, 15, 16], little: [17, 18, 19, 20] }, NM = ["index", "middle", "ring", "little"];
  var TONE = ["#f8d6ba", "#f5ccab", "#f0c19d", "#eab58f", "#e3a981", "#d99c74", "#cc8c66", "#ba7957", "#a06347", "#7f4c36"], BASE = "#fce1c9";
  function rnd(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function ss(a, b, x) { var k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var AX = {}; NM.forEach(function (n) { var a = LM[F[n][0]], b = LM[F[n][1]], t = LM[F[n][3]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); AX[n] = { o: a, u: [(t[0] - a[0]) / Math.hypot(t[0] - a[0], t[1] - a[1]), (t[1] - a[1]) / Math.hypot(t[0] - a[0], t[1] - a[1])], L: L }; });
  function warp(ang) {   // returns f(point, part) -> moved point
    var A = {}; NM.forEach(function (n) { A[n] = (ang && ang[n] || 0) * Math.PI / 180; }); var TH = (ang && ang.thumb || 0) * Math.PI / 180, To = LM[2];
    function rot(n, p, k) { var o = AX[n].o, a = A[n] * k, c = Math.cos(a), s = Math.sin(a), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; }
    function ax(n, p) { var o = AX[n].o, u = AX[n].u; return ((p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]) / AX[n].L; }
    return function (p, part) {
      if (part && part !== "palm" && AX[part]) return rot(part, p, ss(-.22, .36, ax(part, p)));
      var W = 0, x = 0, y = 0;
      NM.forEach(function (n) { if (!A[n]) { } var o = AX[n].o, u = AX[n].u, s = ax(n, p), d = Math.abs((p[0] - o[0]) * -u[1] + (p[1] - o[1]) * u[0]), w = Math.exp(-(d / 38) * (d / 38)) + 1e-9, q = rot(n, p, ss(-.22, .36, s)); W += w; x += w * q[0]; y += w * q[1]; });
      p = [x / W, y / W];
      if (TH) { var k = ss(330, 480, p[0]) * ss(980, 860, p[1] + (p[0] - 400) * .2), c = Math.cos(TH * k), s2 = Math.sin(TH * k), dx = p[0] - To[0], dy = p[1] - To[1]; p = [To[0] + dx * c - dy * s2, To[1] + dx * s2 + dy * c]; }
      return p;
    };
  }
  function cr(P, closed) { var n = P.length, d = "M" + r1(P[0][0]) + " " + r1(P[0][1]), g = function (i) { return closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; };
    for (var i = 0; i < (closed ? n : n - 1); i++) { var a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += "C" + r1(b[0] + (c[0] - a[0]) / 6) + " " + r1(b[1] + (c[1] - a[1]) / 6) + " " + r1(c[0] - (e[0] - b[0]) / 6) + " " + r1(c[1] - (e[1] - b[1]) / 6) + " " + r1(c[0]) + " " + r1(c[1]); } return d + (closed ? "Z" : ""); }
  function runs(P, fl) { var n = P.length, o = [], cur = null, s = fl.indexOf(0); if (s < 0) return [P.concat([P[0]])]; for (var k = 1; k <= n; k++) { var i = (s + k) % n; if (fl[i]) { (cur = cur || []).push(P[i]); } else if (cur) { o.push(cur); cur = null; } } if (cur) o.push(cur); return o.filter(function (r) { return r.length > 3; }); }
  // fingerprints: loops of real ridges on the pad, one line at a time
  function print(n, w, col) { var J = F[n] || [1, 2, 3, 4], a = LM[J[2]], t = LM[J[3]], ux = t[0] - a[0], uy = t[1] - a[1], L = Math.hypot(ux, uy); ux /= L; uy /= L; var c = [a[0] + ux * L * .74, a[1] + uy * L * .74], R = n === "thumb" ? 40 : n === "little" ? 25 : 32, o = "", seed = n.length * 7;
    for (var i = 1; i < 15; i++) { var r = R * i / 11, P = []; for (var k = 0; k <= 26; k++) { var th = -2.55 + k * 5.1 / 26, wob = 1 + .05 * Math.sin(th * 3 + seed + i * .5), x = Math.sin(th) * r * .86 * wob + i * .5 * Math.sin(seed), y = Math.cos(th) * r * 1.12 * wob - Math.max(0, Math.abs(th) - 1.7) * r * .7; P.push(w([c[0] - uy * x + ux * y, c[1] + ux * x + uy * y], n)); }
      o += '<path d="' + cr(P) + '" stroke-dasharray="' + (14 + rnd(i + seed) * 40).toFixed(0) + ' ' + (1.2 + rnd(i * 3 + seed) * 2).toFixed(1) + '"/>'; }
    for (i = 0; i < 7; i++) { var q = [], y0 = -L * .42 + i * 4.4; for (k = -6; k <= 6; k++) { x = k / 6 * R * 1.05; q.push(w([c[0] - uy * x + ux * (y0 + 5 * Math.cos(k / 6 * 1.5)), c[1] + ux * x + uy * (y0 + 5 * Math.cos(k / 6 * 1.5))], n)); } o += '<path d="' + cr(q) + '"/>'; }
    return '<g fill="none" stroke="' + (col || "#9a5a3f") + '" stroke-width="1.25" stroke-linecap="round" opacity=".6">' + o + '</g>'; }
  function grain(n, w) { var P = D.parts[n].out, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, o = "", m = n === "palm" ? 520 : 70; P.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); if (n === "palm") y1 = Math.min(y1, 1000);
    for (var i = 0; i < m; i++) { var x = x0 + rnd(i * 2.3 + n.length) * (x1 - x0), y = y0 + rnd(i * 3.7 + 5 + n.length) * (y1 - y0), a = n === "palm" ? -.5 + (x - 200) / 420 + rnd(i) * .5 : 1.45 + rnd(i) * .3, l = 5 + rnd(i * 5.1) * 9, p = w([x, y], n), q = w([x + Math.cos(a) * l, y + Math.sin(a) * l], n); o += "M" + r1(p[0]) + " " + r1(p[1]) + "L" + r1(q[0]) + " " + r1(q[1]); }
    return '<path d="' + o + '" stroke="#a8674a" stroke-width=".9" opacity=".22" fill="none" stroke-linecap="round"/>'; }
  // a skin fold: a line that swells in the middle and thins at both ends, with a lit edge under it
  function crease(q, b, col) { var n = q.length, A = [], B = []; q.forEach(function (p, i) { var a = q[Math.max(0, i - 1)], c = q[Math.min(n - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, h = b * .5 * Math.sin(Math.PI * (i + .35) / (n - .3)); A.push([p[0] - (c[1] - a[1]) / l * h, p[1] + (c[0] - a[0]) / l * h]); B.unshift([p[0] + (c[1] - a[1]) / l * h, p[1] - (c[0] - a[0]) / l * h]); });
    return '<path d="' + cr(q.map(function (p) { return [p[0] + .8, p[1] + b * .9 + 1]; })) + '" stroke="#fff3e2" stroke-width="' + b + '" opacity=".38" fill="none" stroke-linecap="round"/><path d="' + cr(A.concat(B), true) + '" fill="' + col + '" opacity=".78"/>'; }
  function part(n, w, o) {
    var P = D.parts[n], id = "hd" + (++N), out = P.out.map(function (p) { return w(p, n); }), d = cr(out, true), T = o.tones || TONE, s = "";
    var soft = n === "palm" ? "" : runs(out, P.ink.map(function (v) { return v ? 0 : 1; })).map(function (r) { return '<path d="' + cr(r) + '" stroke="#000" stroke-width="20" fill="none" filter="url(#hdFe)"/>'; }).join("");   // the finger melts into the palm at its root
    s += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + (soft ? '<mask id="m' + id + '" maskUnits="userSpaceOnUse" x="-400" y="-300" width="1600" height="2200"><path d="' + d + '" fill="#fff"/>' + soft + '</mask><g mask="url(#m' + id + ')">' : '<g>') + '<path d="' + d + '" fill="' + (o.base || BASE) + '"/><g clip-path="url(#' + id + ')">';
    if (!o.flat) { s += '<g filter="url(#hdBlur)">'; P.tone.forEach(function (cs, i) { var q = cs.map(function (c) { return cr(c.map(function (p) { return w(p, n); }), true); }).join(""); if (q) s += '<path d="' + q + '" fill="' + T[i] + '" fill-rule="evenodd"/>'; });
      P.red.forEach(function (cs, i) { var q = cs.map(function (c) { return cr(c.map(function (p) { return w(p, n); }), true); }).join(""); if (q) s += '<path d="' + q + '" fill="#e0604a" opacity=".13" fill-rule="evenodd"/>'; }); s += '</g>'; }
    if (o.tint && o.tint[n]) s += '<path d="' + d + '" fill="' + o.tint[n][0] + '" opacity="' + o.tint[n][1] + '"/>';
    if (o.detail !== 0) { s += grain(n, w); if (n !== "palm") s += print(n, w, o.printCol); else s += print("thumb", w, o.printCol);
      D.lines.forEach(function (l) { if (l[0] !== n) return; var k = Math.min(1, (l[1] - 2.5) / 9); s += '<path d="' + cr(l[2].map(function (p) { return w(p, n); })) + '" stroke="' + (o.lineCol || "#7a4430") + '" stroke-width="' + r1(.9 + 2.1 * k) + '" opacity="' + r1((.38 + .5 * k) * 10) / 10 + '" fill="none" stroke-linecap="round"/>'; });
      D.main.forEach(function (l, i) { if (l[0] !== n) return; var q = l[1].map(function (p) { return w(p, n); }), big = n === "palm" ? (i < 3 ? 3.4 : 2) : 2.3; s += crease(q, big, o.lineCol || "#74402c"); }); }
    s += (o.inside ? o.inside(n, w) : "") + '</g></g>';
    var ink = runs(out, P.ink); s += ink.map(function (r) { return '<path d="' + cr(r) + '" fill="none" stroke="' + (o.ink || INK) + '" stroke-width="' + (o.sw || 3.4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }).join("");
    return s;
  }
  var DEFS = '<defs><filter id="hdBlur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4.2"/></filter><filter id="hdFe" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="hdSh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter></defs>';
  return { DEFS: DEFS, D: D, F: F, NM: NM, LM: LM, cr: cr, rnd: rnd, ss: ss, warp: warp,
    at: function (i, ang) { var n = NM.filter(function (k) { return F[k].indexOf(i) >= 0; })[0]; return warp(ang)(LM[i], n || "palm"); },
    palm: function (o) { o = o || {}; var w = warp(o.ang), s = "", sh = "";
      if (o.shadow !== 0) { ["palm"].concat(NM).forEach(function (n) { sh += cr(D.parts[n].out.map(function (p) { return w(p, n); }), true); }); s += '<path d="' + sh + '" fill="#2a2016" opacity=".28" transform="translate(16 20)" filter="url(#hdSh)"/>'; }
      s += part("palm", w, o); ["middle", "ring", "index", "little"].forEach(function (n) { s += part(n, w, o); });
      return '<g transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') scale(' + (o.s || 1) + ')">' + s + (o.after ? o.after(w) : "") + '</g>'; } };
})();
