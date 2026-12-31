/* «البرفان اللي إنت مش شامه»: the shared pen of the episode. Shapes are smooth curves through points read off real photos (refs/SOURCES.md);
   shade is laid in clipped, blurred patches so a face or a hand turns solid. Global PF. Needs KH (keratin-hair/sketch/draw.js). */
var PF = (function () {
  var INK = "#2a2016", ID = 0;
  function f(n) { return (Math.round(n * 10) / 10) + ""; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function clamp(x, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return x < a ? a : x > b ? b : x; }
  function sm(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  function now() { return window.__t || 0; }
  function id(p) { return "pf" + (p || "") + (++ID); }
  // smooth path through points; a point [x, y, 1] is a hard corner
  function cr(P, closed, k) {
    k = k == null ? .5 : k; var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i, m = closed ? n : n - 1;
    function q(i) { return closed ? P[(i + n) % n] : P[i < 0 ? 0 : i > n - 1 ? n - 1 : i]; }
    for (i = 0; i < m; i++) { var a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2), t = k / 3 * 1;
      var c1 = b[2] ? b : [b[0] + (c[0] - a[0]) * t, b[1] + (c[1] - a[1]) * t], c2 = c[2] ? c : [c[0] - (e[0] - b[0]) * t, c[1] - (e[1] - b[1]) * t];
      d += "C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(c[0]) + " " + f(c[1]); }
    return d + (closed ? "Z" : ""); }
  function poly(P, closed) { return "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join("L") + (closed ? "Z" : ""); }
  function path(d, fill, stroke, w, op, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + f(w || 1) + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (op != null && op < 1 ? ' opacity="' + (+op).toFixed(3) + '"' : "") + (ex || "") + "/>"; }
  function g(inner, tr, op, ex) { return "<g" + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + (+op).toFixed(3) + '"' : "") + (ex || "") + ">" + inner + "</g>"; }
  function at(x, y, s, inner, r) { return g(inner, "translate(" + f(x) + " " + f(y) + ")" + (r ? " rotate(" + f(r) + ")" : "") + (s != null && s !== 1 ? " scale(" + (Array.isArray(s) ? s[0] + " " + s[1] : (+s).toFixed(4)) + ")" : "")); }
  function clip(d, inner) { var i = id("c"); return '<clipPath id="' + i + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + i + ')">' + inner + "</g>"; }
  function blur(inner, r, op) { if (B.indexOf(r) < 0) r = B.reduce(function (a, b) { return Math.abs(b - r) < Math.abs(a - r) ? b : a; }); return '<g filter="url(#pfb' + r + ')"' + (op != null && op < 1 ? ' opacity="' + op + '"' : "") + ">" + inner + "</g>"; }
  function ell(x, y, rx, ry, fill, op, r, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (op != null && op < 1 ? ' opacity="' + (+op).toFixed(3) + '"' : "") + (r ? ' transform="rotate(' + r + " " + f(x) + " " + f(y) + ')"' : "") + (ex || "") + "/>"; }
  function rect(x, y, w, h, fill, r, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '"' + (r ? ' rx="' + r + '"' : "") + (ex || "") + "/>"; }
  function lin(x1, y1, x2, y2, st) { var i = id("l"); return { def: '<linearGradient id="' + i + '" gradientUnits="userSpaceOnUse" x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '">' + stops(st) + "</linearGradient>", url: "url(#" + i + ")" }; }
  function rad(cx, cy, r, st, fx, fy) { var i = id("r"); return { def: '<radialGradient id="' + i + '" gradientUnits="userSpaceOnUse" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"' + (fx != null ? ' fx="' + f(fx) + '" fy="' + f(fy) + '"' : "") + ">" + stops(st) + "</radialGradient>", url: "url(#" + i + ")" }; }
  function stops(st) { return st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join(""); }
  // points along a polyline: n samples, each [x, y, dx, dy] (unit direction)
  function along(P, n) { var L = [0], i, o = []; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    for (var j = 0; j < n; j++) { var u = L[L.length - 1] * j / Math.max(1, n - 1); for (i = 1; i < L.length - 1 && L[i] < u; i++); var k = (u - L[i - 1]) / ((L[i] - L[i - 1]) || 1), dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], h = Math.hypot(dx, dy) || 1; o.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k), dx / h, dy / h]); } return o; }
  // the smooth curve through P as a dense polyline
  function dense(P, closed, m) { m = m || 8; var n = P.length, o = [], i, j; function q(i) { return closed ? P[(i + n) % n] : P[i < 0 ? 0 : i > n - 1 ? n - 1 : i]; }
    for (i = 0; i < (closed ? n : n - 1); i++) { var a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); for (j = 0; j < m; j++) { var t = j / m, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(function (z) { var m1 = b[2] ? 0 : (c[z] - a[z]) / 2, m2 = c[2] ? 0 : (e[z] - b[z]) / 2; return (2 * t3 - 3 * t2 + 1) * b[z] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c[z] + (t3 - t2) * m2; })); } }
    if (!closed) o.push(P[n - 1].slice(0, 2)); return o; }
  function inside(P, x, y) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  // a tapered stroke (a hair, a crease): width w at the root, 0 at the tip
  function taper(P, w, both) { var n = P.length, A = [], B = []; for (var i = 0; i < n; i++) { var a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = i / (n - 1), q = w / 2 * (both ? Math.sin(Math.PI * clamp(u, .02, .98)) : 1 - u * .94); A.push([P[i][0] - (b[1] - a[1]) / h * q, P[i][1] + (b[0] - a[0]) / h * q]); B.push([P[i][0] + (b[1] - a[1]) / h * q, P[i][1] - (b[0] - a[0]) / h * q]); } return cr(A.concat(B.reverse()), true); }
  // a crease in skin: dark tapered line with a light lip under it
  function crease(P, w, o) { o = o || {}; var d = taper(dense(P, false, 5), w, true); return g(path(taper(dense(P, false, 5), w * 1.5, true), o.light || "#ffe6d2"), "translate(" + (o.dx == null ? .6 : o.dx) + " " + (o.dy == null ? 1.6 : o.dy) + ")", (o.op || .8) * .55) + path(d, o.col || "#6b3a24", null, 0, o.op || .8); }
  // pores: tiny dark dots with a light lower lip, scattered inside a closed polyline
  function pores(P, n, o) { o = o || {}; var D = dense(P, true, 3), xs = D.map(function (p) { return p[0]; }), ys = D.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), a = "", b = "", s = o.seed || 0;
    for (var i = 0; i < n; i++) { var x = lerp(x0, x1, rnd(i * 2.1 + s)), y = lerp(y0, y1, rnd(i * 3.7 + s + 9)); if (!inside(D, x, y)) continue; var r = (o.r || .9) * (.6 + .8 * rnd(i + s)); a += "M" + f(x - r) + " " + f(y) + "a" + f(r) + " " + f(r * .8) + " 0 1 0 " + f(2 * r) + " 0a" + f(r) + " " + f(r * .8) + " 0 1 0 " + f(-2 * r) + " 0"; b += "M" + f(x - r) + " " + f(y + r * .9) + "q" + f(r) + " " + f(r) + " " + f(2 * r) + " 0"; }
    return path(a, o.col || "#7a4329", null, 0, o.op || .32) + path(b, null, "#fff0e0", .7, (o.op || .32) * 1.1); }
  // stubble or body hair inside a closed polyline: dir(x, y) -> angle in degrees, den(x, y) -> 0..1
  function hairs(P, n, o) { var D = dense(P, true, 3), xs = D.map(function (p) { return p[0]; }), ys = D.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), A = ["", "", ""], hi = "", s = o.seed || 0, c = 0;
    for (var i = 0; i < n; i++) { var x = lerp(x0, x1, rnd(i * 1.3 + s)), y = lerp(y0, y1, rnd(i * 2.9 + s + 31)); if (!inside(D, x, y) || (o.den && rnd(i + s + 77) > o.den(x, y))) continue;
      var a = (o.dir(x, y) + (rnd(i * 5 + s) - .5) * (o.mess || 50)) * Math.PI / 180, L = (o.len || 9) * (.55 + .8 * rnd(i * 7 + s)), b = (rnd(i * 11 + s) - .5) * .9, w = (o.w || 1.3) * (.7 + .6 * rnd(i + s + 5)), p1 = [x + Math.cos(a) * L * .55, y + Math.sin(a) * L * .55], p2 = [p1[0] + Math.cos(a + b) * L * .5, p1[1] + Math.sin(a + b) * L * .5];
      var nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2; A[i % 3] += "M" + f(x + nx) + " " + f(y + ny) + "Q" + f(p1[0] + nx * .7) + " " + f(p1[1] + ny * .7) + " " + f(p2[0]) + " " + f(p2[1]) + "Q" + f(p1[0] - nx * .7) + " " + f(p1[1] - ny * .7) + " " + f(x - nx) + " " + f(y - ny) + "Z"; if (i % 4 === 0) hi += "M" + f(x + 1) + " " + f(y + .4) + "L" + f(p1[0] + 1) + " " + f(p1[1] + .4); c++; }
    var col = o.cols || ["#2a1a10", "#3d2616", "#57361f"]; return path(A[0], col[0]) + path(A[1], col[1]) + path(A[2], col[2]) + path(hi, null, o.hi || "#d9a981", .6, .6); }
  // a bead of liquid sitting on skin or cloth
  function bead(x, y, r, o) { o = o || {}; var c = o.col || "#f3e2b4", sq = o.sq || .92; return ell(x + r * .35, y + r * .55, r * 1.05, r * .85, "#3a1c10", .42) + ell(x, y, r, r * sq, c, o.op || .55) + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * sq) + '" fill="none" stroke="#6b4a2a" stroke-width="' + f(Math.max(.5, r * .1)) + '" opacity=".6"/>' + ell(x + r * .25, y + r * .35, r * .6, r * .38, "#fffbe8", .75, -25) + ell(x - r * .36, y - r * .36, r * .3, r * .2, "#ffffff", .98, -35); }
  var B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 22, 24, 28, 34, 44], DEFS = "<defs>" + B.map(function (r) { return '<filter id="pfb' + r + '" filterUnits="userSpaceOnUse" x="-900" y="-900" width="3200" height="3200" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="' + r + '"/></filter>'; }).join("") +
    '<filter id="pfsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/><feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a1208" flood-opacity=".5"/><feComposite in2="sm" operator="in" result="shade"/><feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".45"/><feComposite in2="lm" operator="in" result="light"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge></filter>' +
    '<filter id="pfsm" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="bl"/><feOffset in="bl" dx="-1.6" dy="-1.8" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a1208" flood-opacity=".5"/><feComposite in2="sm" operator="in" result="shade"/><feOffset in="bl" dx="1.6" dy="1.8" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".5"/><feComposite in2="lm" operator="in" result="light"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge></filter></defs>';
  function solid(d, fill, sw, small) { return '<path d="' + d + '" fill="' + fill + '" filter="url(#' + (small ? "pfsm" : "pfsol") + ')"/>' + (sw === 0 ? "" : path(d, null, INK, sw || 2.2)); }
  return { INK: INK, f: f, rnd: rnd, lerp: lerp, clamp: clamp, sm: sm, now: now, id: id, cr: cr, poly: poly, path: path, g: g, at: at, clip: clip, blur: blur, ell: ell, rect: rect, lin: lin, rad: rad, along: along, dense: dense, inside: inside, taper: taper, crease: crease, pores: pores, hairs: hairs, bead: bead, solid: solid, DEFS: DEFS };
})();
