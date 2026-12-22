/* «البخور» — the episode's own drawings in the «البروتين» look: every part traced from a real photo (refs/SOURCES.md), inner
   detail drawn, solid volume (light top-left, shade bottom-right). One function per thing, states as options, moves with window.__t.
   Placed with (x, y, s). The burner is in the units of its photo close-up (1280 × 1800). */
var IN = (function () {
var INK = "#2a2016", CID = 0;
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function PL(pts, closed) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (closed ? " Z" : ""); }
function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return path(CR(pts, false), "none", col, w || 2, ex); }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function clipD(d, inner) { var id = "inc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// a solid part from a path: fill, volume gradient, edge light / shade, ink outline
function solidD(d, fill, sw, v) { return path(d, fill) + path(d, "url(#" + (v || "inv") + ")") + path(d, "#000", null, 0, ' filter="url(#insol)"') + path(d, "none", INK, sw == null ? 2 : sw); }
function solid(pts, fill, sw, v) { return solidD(CR(pts, true), fill, sw, v); }
function solidP(pts, fill, sw, v) { return solidD(PL(pts, true), fill, sw, v); }
function hatch(pts, w, op) { return path(CR(pts, false), "none", "url(#inh)", w, ' opacity="' + (op || 1) + '"'); }
function ell(cx, cy, rx, ry, fill, stroke, w, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '"' : "") + (ex || "") + '/>'; }
function ellD(cx, cy, rx, ry) { return "M" + f(cx - rx) + " " + f(cy) + " a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(rx * 2) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-rx * 2) + " 0 Z"; }
function rrD(x, y, w, h, r) { return "M" + f(x + r) + " " + f(y) + " h" + f(w - 2 * r) + " a" + r + " " + r + " 0 0 1 " + r + " " + r + " v" + f(h - 2 * r) + " a" + r + " " + r + " 0 0 1 " + (-r) + " " + r + " h" + f(2 * r - w) + " a" + r + " " + r + " 0 0 1 " + (-r) + " " + (-r) + " v" + f(2 * r - h) + " a" + r + " " + r + " 0 0 1 " + r + " " + (-r) + " Z"; }
function shadow(cx, cy, rx, ry, op) { return ell(cx, cy, rx, ry, "#2a2016", null, 0, ' opacity="' + (op || .28) + '" filter="url(#inb8)"'); }
function grad(id, stops, dir) { return '<linearGradient id="' + id + '" ' + (dir || 'x1="0" y1="0" x2="0" y2="1"') + '>' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + '/>'; }).join("") + '</linearGradient>'; }
function rgrad(id, stops, at) { return '<radialGradient id="' + id + '" ' + (at || 'cx=".5" cy=".5" r=".5"') + '>' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + '/>'; }).join("") + '</radialGradient>'; }
function blur(id, k) { return '<filter id="' + id + '" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="' + k + '"/></filter>'; }
var X1 = 'x1="0" y1="0" x2="1" y2="0"';
var DEFS = '<defs><pattern id="inh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".35"/></pattern>' +
  rgrad("inv", [[0, "#fff", .5], [.38, "#fff", 0], [.7, "#2a2016", 0], [1, "#2a2016", .45]], 'cx=".5" cy=".5" r=".72" fx=".3" fy=".26"') +
  rgrad("invs", [[0, "#fff", .28], [.45, "#fff", 0], [.75, "#2a2016", 0], [1, "#2a2016", .25]], 'cx=".5" cy=".5" r=".7" fx=".32" fy=".28"') +
  rgrad("invin", [[.5, "#2a2016", 0], [1, "#2a2016", .42]], 'cx=".5" cy=".5" r=".62"') +
  '<filter id="insol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/><feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/><feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".4"/><feComposite in2="lm" operator="in" result="light"/><feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  blur("inb2", 2) + blur("inb4", 4) + blur("inb8", 8) + blur("inb16", 16) +
  grad("ingold", [[0, "#f7e3a0"], [.3, "#d9ab4a"], [.6, "#a9772a"], [.85, "#e2bb62"], [1, "#8f6320"]]) + grad("ingoldx", [[0, "#8f6320"], [.2, "#edcf80"], [.45, "#c4933a"], [.7, "#f4dd98"], [1, "#7d551a"]], X1) +
  grad("insil", [[0, "#efe8d2"], [.35, "#b9ab88"], [.6, "#80734f"], [.8, "#d2c6a4"], [1, "#6d6142"]], 'x1="0" y1="0" x2="1" y2="1"') +
  grad("insteel", [[0, "#5d5953"], [.25, "#c9c4bb"], [.45, "#837d74"], [.6, "#f6f3ec"], [.75, "#a49e94"], [1, "#5b564f"]], X1) +
  grad("inwoodL", [[0, "#6a4029"], [.6, "#45271a"], [1, "#2b170e"]], X1) + grad("inwoodR", [[0, "#4b2b1c"], [.5, "#361e13"], [1, "#1f0f08"]], X1) +
  grad("intable", [[0, "#b98452"], [.5, "#94633a"], [1, "#6d4526"]]) +
  rgrad("inember", [[0, "#fff1a8"], [.25, "#ffb63d"], [.55, "#f0641c"], [.85, "#a32408"], [1, "#4a1206"]]) + rgrad("inglow", [[0, "#ffb347", .85], [.5, "#ff7a1c", .35], [1, "#ff7a1c", 0]]) +
  grad("insmk", [[0, "#83868c", 0], [.35, "#83868c", .5], [.85, "#9a9da2", .75], [1, "#b8b9bb", .9]]) + grad("insmkw", [[0, "#fff", 0], [.4, "#fff", .8], [1, "#fff", .95]]) +
  grad("inlung", [[0, "#f3a08f"], [.45, "#dd6f66"], [1, "#a9423f"]], 'x1="0" y1="0" x2="1" y2="1"') + grad("intra", [[0, "#8fb6c4"], [.35, "#e2f1f4"], [.7, "#9cc3cf"], [1, "#5f8b9b"]], X1) +
  rgrad("inalv", [[0, "#ffd9d2"], [.55, "#ee9d95"], [1, "#b95a58"]], 'cx=".38" cy=".34" r=".7"') + rgrad("inalvin", [[0, "#8f3b3d"], [.6, "#c66a68"], [1, "#e8a49b"]]) +
  rgrad("insoot", [[0, "#7a7674"], [.45, "#3b3836"], [1, "#121010"]], 'cx=".34" cy=".3" r=".75"') +
  rgrad("inC", [[0, "#8a8d96"], [.45, "#3d3f46"], [1, "#17181c"]], 'cx=".34" cy=".3" r=".75"') + rgrad("inO", [[0, "#ff9d8f"], [.45, "#cf2e2e"], [1, "#6e0f12"]], 'cx=".34" cy=".3" r=".75"') + rgrad("inH", [[0, "#ffffff"], [.55, "#e4e4e4"], [1, "#9a9a9a"]], 'cx=".34" cy=".3" r=".75"') +
  grad("inciv", [[0, "#fffdf7"], [.4, "#f1ece0"], [.75, "#d2cabb"], [1, "#a69d8d"]]) + grad("incif", [[0, "#ffce86"], [.4, "#e79a3e"], [.75, "#c4731f"], [1, "#8d4c10"]]) +
  grad("inglass", [[0, "#ffffff", .75], [.4, "#b7cbd2", .4], [.7, "#8ba4ad", .55], [1, "#ffffff", .7]], X1) +
  grad("inpaint", [[0, "#8fb3c9"], [.35, "#4f7f9d"], [1, "#24485f"]]) +
  grad("incurt", [[0, "#b04a43"], [.2, "#7c2a28"], [.4, "#c25a50"], [.6, "#8a3230"], [.8, "#b9534a"], [1, "#6a2020"]], X1) +
  grad("inhair", [[0, "#8d6a4e"], [.4, "#5b3d29"], [1, "#27160c"]]) + '</defs>';

// ════════ SMOKE: sheets of smoke that rise as one column, then fold and spread (after the burner photo): soft grey body, bright folds,
//  fine filaments on the edges. o.n sheets, o.drift sideways, o.w width at the top, o.op, o.specks particles inside ══
function plume(x, y, H, o) {
  o = o || {}; var t = now(), n = o.n || 6, W = o.w || H * .3, op = o.op == null ? 1 : o.op, out = "", i, k, sd = o.seed || 0;
  function mid(i, u) { var ph = i * 1.9 + sd - t * .9; return x + (o.drift || 0) * u * u + Math.sin(u * 5.2 + ph) * W * .32 * Math.pow(u, 1.1) + (i / Math.max(1, n - 1) - .5) * W * Math.pow(u, 1.3) * .9; }
  function wid(i, u) { return (o.base || 10) * .5 + W * .24 * Math.pow(u, .8) * (.55 + .45 * Math.sin(u * 7 + i * 2.3 + sd - t * .7)); }
  for (i = 0; i < n; i++) { var L = [], R = [], h = H * (.72 + .28 * rnd(i + sd * 7));
    for (k = 0; k <= 12; k++) { var u = k / 12, m = mid(i, u), w = Math.max(1.5, wid(i, u)); L.push([m - w, y - u * h]); R.push([m + w, y - u * h]); }
    var d = CR(L.concat(R.slice().reverse()), true);
    out += path(d, "url(#insmk)", null, 0, ' opacity="' + f(.42 * op) + '" filter="url(#inb4)"');
    out += path(CR(L, false), "none", "url(#insmkw)", 5, ' opacity="' + f(.8 * op) + '" filter="url(#inb2)"') + path(CR(R, false), "none", "#6d7077", 1.3, ' opacity="' + f(.34 * op) + '"');
    var M = L.map(function (p, q) { return [lerp(p[0], R[q][0], .35 + .3 * Math.sin(q + i)), p[1]]; });
    out += path(CR(M, false), "none", "#fff", 2.2, ' opacity="' + f(.6 * op) + '"') + path(CR(M.map(function (p) { return [p[0] + 5, p[1]]; }), false), "none", "#7b7e84", 1, ' opacity="' + f(.4 * op) + '"'); }
  for (i = 0; i < (o.specks || 0); i++) { var v = (rnd(i * 3 + 1) + t * (.05 + .04 * rnd(i))) % 1, q = i % n; var r = (o.sr || 3) * (.6 + rnd(i * 5) * .9);
    out += '<circle cx="' + f(mid(q, v) + (rnd(i * 11) - .5) * wid(q, v) * 2.6) + '" cy="' + f(y - v * H * .94) + '" r="' + f(r) + '" fill="url(#insoot)" stroke="#14100c" stroke-width=".6" opacity="' + f(Math.min(1, (1 - v) * 3) * Math.min(1, v * 8)) + '"/>'; }
  return out;
}
// ════════ a gold filigree band along a line (the burner's trims) ══
function band(pts, w) {
  var d = CR(pts, false), S = function (c, k, ex) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + f(w * k) + '"' + (ex || "") + '/>'; };
  return S("#1d0f07", 1.32) + S("#7d551a", 1.1) + S("#d9ab4a", 1) + S("#f6df9a", .84) + S("#b98631", .7) + S("#5d3a10", .5, ' stroke-dasharray="' + f(w * .13) + ' ' + f(w * .3) + '"') + S("#f8e6ad", .3, ' stroke-linecap="round" stroke-dasharray=".1 ' + f(w * .43) + '"') + S("#5d3a10", .12, ' stroke-linecap="round" stroke-dasharray=".1 ' + f(w * .43) + '"') + S("#fffbe9", .34, ' stroke-linecap="round" stroke-dasharray=".1 ' + f(w * 6.2) + '" stroke-dashoffset="' + f(-w * 2) + '"');
}
// carved arabesque inside a panel: scrolls and leaves, each with a lit edge and a deep cut
function carve(pts, seed, step, mir) {
  var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), out = "", i = seed * 50;
  for (var y = y0 - step / 2; y < y1 + step; y += step * .8) for (var x = x0 - step / 2 + ((Math.round((y - y0) / (step * .8)) % 2) ? step / 2 : 0); x < x1 + step; x += step) {
    i++; var a = rnd(i) * 360, r = step * .46, sp = []; for (var k = 0; k <= 9; k++) { var th = k * .75, q = r * (1 - k / 11); sp.push([q * Math.cos(th), q * Math.sin(th)]); }
    var leaf = [[-r * .2, -r * .9], [r * .55, -r * 1.05], [r * 1.05, -r * .35], [r * .5, -r * .5]], d = CR(sp, false), l = CR(leaf, true), sg = rnd(i * 3) > .5 ? 1 : -1;
    out += G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(a) + ") scale(" + sg + " 1)", path(d, "none", "#160a05", step * .19) + path(l, "#160a05", "#160a05", step * .08) + path(d, "none", "#6e452d", step * .11) + path(l, "#6e452d") + G("translate(" + f(-step * .02) + " " + f(-step * .025) + ")", path(d, "none", "#a87750", step * .03) + path(l, "none", "#a87750", step * .025))); }
  return clipD(CR(pts, true, 0), out) ;
}
function pearl(cx, cy, w, h, rot) { var d = PL([[0, -h], [w * .75, -h * .15], [w * .6, h * .35], [0, h], [-w * .75, h * .15], [-w * .6, -h * .35]], true); return G("translate(" + cx + " " + cy + ") rotate(" + (rot || 0) + ")", path(d, "#160a05", "#160a05", 12) + path(d, "#ece8e0", "#b8892f", 3) + path(PL([[0, -h], [w * .75, -h * .15], [0, 0]], true), "#ffffff") + path(PL([[0, h], [-w * .75, h * .15], [0, 0]], true), "#bfcad0") + path(PL([[0, 0], [w * .6, h * .35], [0, h]], true), "#dccfd6")); }
function diamond(cx, cy, w, h, rot) { return G("translate(" + cx + " " + cy + ") rotate(" + (rot || 0) + ")", path(PL([[0, -h], [w, 0], [0, h], [-w, 0]], true), "#160a05", "#160a05", 12) + path(PL([[0, -h], [w, 0], [0, h], [-w, 0]], true), "#e6e4de", "#b8892f", 3) + path(PL([[0, -h], [w, 0], [0, 0]], true), "#ffffff") + path(PL([[0, h], [-w, 0], [0, 0]], true), "#b9c6cd")); }
// engraved metal corner plate
function plate(pts, seed) { var d = CR(pts, true, .7), xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), g = "";
  for (var i = 0; i < 22; i++) { var x = lerp(x0, x1, rnd(seed + i * 3)), y = lerp(y0, y1, rnd(seed + i * 5 + 1)), r = 9 + rnd(i) * 13, a = rnd(i * 7 + seed) * 6.3; g += path("M" + f(x) + " " + f(y) + " q" + f(r * Math.cos(a) * 1.6) + " " + f(r * Math.sin(a) * 1.6) + " " + f(r * Math.cos(a + 1) * 2) + " " + f(r * Math.sin(a + 1) * 2) + " t" + f(r * Math.cos(a + 2)) + " " + f(r * Math.sin(a + 2)), "none", "#4e4326", 3.4) + '<circle cx="' + f(x - 3) + '" cy="' + f(y - 3) + '" r="4" fill="#fbf4dc"/>'; }
  return path(d, "#160a05", "#160a05", 8) + solidD(d, "url(#insil)", 3) + clipD(d, g + path(d, "none", "#f7f0d8", 7, ' opacity=".6"')); }
function chain(x, y, L, sw) { var t = now(), a = Math.sin(t * 1.3 + x) * (sw == null ? 1.6 : sw), g = "", i; for (i = 0; i < L / 13; i++) g += ell(0, i * 13, i % 2 ? 4 : 7, 8, "none", "#6d5a2c", 5) + ell(0, i * 13, i % 2 ? 4 : 7, 8, "none", "#e6d199", 2.6);
  g += solidD(ellD(0, L + 40, 33, 33), "url(#insil)", 3) + ell(0, L + 40, 33, 11, "none", "#4e4326", 3) + ell(0, L + 40, 13, 33, "none", "#4e4326", 3) + ell(-10, L + 28, 8, 6, "#fffbe9") + solidD(ellD(0, L + 80, 10, 10), "url(#insil)", 2.5) + solidD(rrD(-10, L - 6, 20, 16, 5), "url(#insil)", 2.5);
  return G("translate(" + x + " " + y + ") rotate(" + f(a) + ")", g); }
// ════════ a burning piece of charcoal: ash-grey crust, glowing cracks. (x, y) centre, r ══
function coal(x, y, r, seed, hot) {
  var t = now(), p = [], i, g = "", n = 11, fl = .82 + .18 * Math.sin(t * 5 + seed * 2.1); hot = hot == null ? 1 : hot;
  for (i = 0; i < n; i++) { var a = i / n * 6.283, q = r * (.86 + .24 * rnd(seed * 9 + i)); p.push([x + q * Math.cos(a), y + q * .68 * Math.sin(a)]); }
  var top = p.map(function (v) { return [lerp(x, v[0], .74), lerp(y, v[1], .66) - r * .2]; });
  g += path(CR(p, true, .5), "#2b2623") + path(CR(p, true, .5), "url(#inember)", null, 0, ' opacity="' + f(.95 * hot * fl) + '"');
  for (i = 0; i < n; i++) { var j = (i + 1) % n; g += path(PL([p[i], p[j], [lerp(top[j][0], p[j][0], .16), lerp(top[j][1], p[j][1], .16)], [lerp(top[i][0], p[i][0], .16), lerp(top[i][1], p[i][1], .16)]], true), ["#1d1917", "#2e2926", "#3b3531"][i % 3], "#0f0c0a", 1.2, ' opacity="' + f(i > n * .1 && i < n * .55 ? .72 : .9) + '"'); }
  g += path(CR(top, true, .5), "#8b847c", INK, 1.4) + path(CR(top, true, .5), "url(#invs)");
  for (i = 0; i < 26; i++) { var a2 = rnd(seed + i * 2) * 6.283, d2 = Math.sqrt(rnd(seed + i * 3)) * r * .62; g += ell(x + d2 * Math.cos(a2), y - r * .2 + d2 * .6 * Math.sin(a2), r * .05 + rnd(i) * r * .05, r * .03 + rnd(i) * r * .03, ["#cdc6bc", "#e8e3da", "#655e57", "#a39b91"][i % 4], null, 0, ' opacity=".8"'); }
  for (i = 0; i < 4; i++) { var a3 = rnd(seed * 3 + i) * 6.283, c = [[x, y - r * .2], [x + r * .3 * Math.cos(a3 + .3), y - r * .2 + r * .2 * Math.sin(a3 + .3)], [x + r * .7 * Math.cos(a3), y - r * .2 + r * .46 * Math.sin(a3)]]; g += line(c, "#6b1606", r * .1) + line(c, "#ff7a1c", r * .06, ' opacity="' + f(fl * hot) + '"') + line(c, "#ffe08a", r * .024, ' opacity="' + f(fl * hot) + '"'); }
  return g + path(CR(p, true, .5), "none", INK, 2);
}
// ════════ a piece of agarwood (oud), outline and grain from the photo: dark resin veins, splintered ends. k = burnt share from the left ══
var OUD = [[8, 128], [30, 118], [62, 112], [92, 96], [128, 86], [166, 84], [200, 66], [236, 48], [270, 50], [304, 42], [352, 40], [338, 60], [318, 74], [334, 86], [322, 104], [300, 120], [262, 132], [226, 140], [190, 160], [150, 176], [128, 182], [104, 170], [72, 162], [40, 152]];
function oud(x, y, s, rot, o) {
  o = o || {}; var i, g = "", d = CR(OUD, true, .55), k = o.burn || 0, bx = 8 + 344 * k, t = now(), fl = .8 + .2 * Math.sin(t * 4 + x);
  g += path(d, "#6b4730");
  for (i = 0; i < 64; i++) { var v = i / 63, y0 = 60 + v * 112, pts = [], bend = (rnd(i) - .5) * 10; for (var q = 0; q <= 6; q++) { var u = q / 6; pts.push([u * 360, y0 + (1 - u) * 52 * (1 - v * .4) - u * 38 + Math.sin(u * 5 + i * .7) * 4 + bend]); }
    g += line(pts, ["#2a1810", "#8f6545", "#3c2417", "#a87d58", "#1b0f09", "#5a3a26", "#c39a70"][i % 7], 1.2 + rnd(i * 3) * 3.6, ' opacity="' + f(.55 + rnd(i * 5) * .4) + '"'); }
  for (i = 0; i < 16; i++) { var sx = 20 + rnd(i * 13) * 300, sy = 60 + rnd(i * 17) * 110; g += path("M" + f(sx) + " " + f(sy) + " l" + f(26 + rnd(i) * 34) + " " + f(-6 - rnd(i) * 8) + " l-6 6 Z", "#120a06", null, 0, ' opacity=".8"') + line([[sx, sy - 2], [sx + 30, sy - 11]], "#d8b288", 1.1, ' opacity=".7"'); }
  if (o.oil) for (i = 0; i < 9; i++) { var ox = 40 + rnd(i * 7) * 270, oy = 82 + rnd(i * 5) * 66, b = 3 + 3 * Math.abs(Math.sin(t * 2 + i)); g += ell(ox, oy, b * 1.6, b, "#d99a2b", "#5a3208", 1) + ell(ox - b * .5, oy - b * .3, b * .5, b * .3, "#fff3c4"); }
  if (k > 0) { var e = []; for (i = 0; i <= 10; i++) e.push([bx + (rnd(i * 3) - .5) * 26, 20 + i * 18]);
    var burnt = [[-10, 20]].concat(e, [[-10, 200]]), ash = [[-10, 20]].concat(e.map(function (p) { return [p[0] - 60, p[1]]; }), [[-10, 200]]);
    g += path(PL(burnt, true), "#1a1411", null, 0, ' opacity=".93"'); for (i = 0; i < 26; i++) { var cx = rnd(i * 3 + 2) * (bx - 6), cy = 60 + rnd(i * 5) * 116; g += path("M" + f(cx) + " " + f(cy) + " l" + f(8 + rnd(i) * 16) + " " + f(-5) + " l" + f(3) + " " + f(10) + " z", ["#3a322d", "#4c433c", "#0d0a08"][i % 3], "#0a0706", 1); }
    if (bx > 80) g += path(PL(ash, true), "#b3aca2", null, 0, ' opacity=".55"');
    g += line(e, "#8c1f06", 20, ' opacity=".9"') + line(e, "#f0641c", 12, ' opacity="' + f(fl) + '"') + line(e, "#ffd66b", 5, ' opacity="' + f(fl) + '"') + line(e, "#ff7a1c", 34, ' opacity="' + f(.4 * fl) + '" filter="url(#inb8)"'); }
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + (rot || 0) + ") scale(" + s + ") translate(-180 -112)", clipD(d, g) + path(d, "url(#inv)", null, 0, ' opacity=".8"') + path(d, "#000", null, 0, ' filter="url(#insol)"') + path(d, "none", INK, 2.4 / Math.max(.5, s)));
}
// ════════ THE BURNER (mabkhara): carved dark wood, gold filigree bands, mother-of-pearl, engraved corner plates, chains, a pierced
//  gold crown round a steel dish with live charcoal and oud. (x, y) = its base centre on the table, s: 1 = 1800 units tall. o.smoke, o.H ══
function mir(p) { return p.map(function (q) { return [1310 - q[0], q[1]]; }); }
function crownPetal(cx, w, y0, y1, back) { var h = y1 - y0, g = "", d = "M" + f(cx - w) + " " + f(y1) + " L" + f(cx - w) + " " + f(y0 + h * .42) + " Q" + f(cx - w * .72) + " " + f(y0 + h * .4) + " " + f(cx - w * .62) + " " + f(y0 + h * .2) + " Q" + f(cx - w * .3) + " " + f(y0 + h * .16) + " " + f(cx) + " " + f(y0) + " Q" + f(cx + w * .3) + " " + f(y0 + h * .16) + " " + f(cx + w * .62) + " " + f(y0 + h * .2) + " Q" + f(cx + w * .72) + " " + f(y0 + h * .4) + " " + f(cx + w) + " " + f(y0 + h * .42) + " L" + f(cx + w) + " " + f(y1) + " Z";
  g += solidD(d, back ? "#d9b560" : "url(#ingold)", 3, "invs"); var hole = back ? "#8a6a2c" : "#3a2208";
  [[0, .42, .16, .2], [-.36, .5, .1, .12], [.36, .5, .1, .12], [-.66, .58, .08, .1], [.66, .58, .08, .1], [0, .78, .12, .1], [-.4, .8, .1, .07], [.4, .8, .1, .07]].forEach(function (q) { var X = cx + q[0] * w, Y = y0 + q[1] * h; g += path("M" + f(X) + " " + f(Y - q[3] * h) + " Q" + f(X + q[2] * w * 1.3) + " " + f(Y) + " " + f(X) + " " + f(Y + q[3] * h) + " Q" + f(X - q[2] * w * 1.3) + " " + f(Y) + " " + f(X) + " " + f(Y - q[3] * h) + " Z", hole, "#fbeeb9", 3); });
  for (var i = 0; i < 15; i++) g += '<circle cx="' + f(cx - w * .92 + i * w * .131) + '" cy="' + f(y1 - h * .06) + '" r="5" fill="#fdf1bf" stroke="#6b4712" stroke-width="1.6"/>';
  return g + path(d, "none", "#fff3c0", 3, ' opacity=".7" transform="translate(2 3)"'); }
function burner(x, y, s, o) {
  o = o || {}; var g = "", t = now(), i, hot = o.hot == null ? 1 : o.hot;
  var faceL = [[52, 258], [130, 470], [215, 680], [300, 870], [345, 1050], [340, 1180], [290, 1310], [235, 1420], [192, 1528]], topL = [[655, 430], [560, 545], [440, 535], [330, 480], [240, 395], [165, 285], [150, 250]];
  var dL = CR(faceL, false) + " L655 1745 L655 430 L560 540 " + CR(topL.slice(1), false).replace("M", "L") + " Z", dR = CR(mir(faceL), false) + " L655 1745 L655 430 L750 540 " + CR(mir(topL.slice(1)), false).replace("M", "L") + " Z";
  // inside of the back walls
  g += solidD("M52 258 L175 228 Q260 310 380 330 L930 330 Q1050 310 1135 228 L1258 258 L1090 470 L880 590 L655 640 L430 590 L220 470 Z", "#2a160d", 4);
  // the crown's back, the dish
  g += crownPetal(360, 105, 105, 330, 1) + crownPetal(950, 105, 105, 330, 1) + crownPetal(655, 150, 62, 300, 1);
  g += path(ellD(655, 300, 305, 92), "#4b463f", INK, 4) + path(ellD(655, 292, 292, 84), "url(#insteel)") + path(ellD(655, 318, 236, 60), "#3b3630", null, 0, ' opacity=".75"');
  // embers and oud
  g += ell(655, 270, 330, 170, "url(#inglow)", null, 0, ' opacity="' + f(hot * (.75 + .12 * Math.sin(t * 4))) + '"');
  g += coal(500, 290, 78, 3, hot) + coal(810, 292, 80, 5, hot) + coal(655, 268, 84, 7, hot) + coal(585, 322, 74, 11, hot) + coal(735, 324, 76, 13, hot);
  if (o.oud !== 0) g += oud(560, 226, .62, 12, { burn: .35, oil: 1 }) + oud(745, 214, .66, -16, { burn: .22, oil: 1 }) + oud(660, 186, .55, 4, { burn: .15, oil: 1 });
  // the crown's front
  g += path("M300 196 Q330 420 470 478 Q655 520 840 478 Q980 420 1010 196 L1000 330 L310 330 Z", "#8f6320", INK, 4);
  g += G("rotate(24 400 330)", crownPetal(405, 100, 252, 440)) + G("rotate(-24 910 330)", crownPetal(905, 100, 252, 440)) + crownPetal(655, 172, 300, 505);
  g += line([[352, 420], [470, 478], [655, 505], [840, 478], [958, 420]], "#5d3a10", 12) + line([[352, 417], [470, 474], [655, 500], [840, 474], [958, 417]], "#f7e3a0", 5);
  // the two faces
  [[dL, "inwoodL", 1], [dR, "inwoodR", 2]].forEach(function (F, side) {
    var m = side ? mir : function (p) { return p; }, h = path(F[0], "url(#" + F[1] + ")");
    var P = [[[170, 400], [235, 575], [570, 690], [570, 560], [440, 555], [320, 500], [225, 410]], [[250, 610], [330, 800], [380, 965], [570, 1030], [570, 720]], [[385, 1010], [402, 1090], [402, 1160], [570, 1220], [570, 1075]], [[395, 1205], [345, 1325], [575, 1400], [575, 1270]], [[328, 1365], [272, 1470], [580, 1590], [580, 1450]], [[255, 1510], [215, 1535], [640, 1735], [640, 1650]]];
    P.forEach(function (p, j) { h += path(CR(m(p), true, 0), "#24120a") + carve(m(p), j + 1 + side * 9, j === 1 ? 58 : 46); });
    // carved outer rail and front post
    h += carve(m([[60, 270], [160, 420], [235, 610], [325, 830], [372, 1000], [385, 1180], [330, 1330], [262, 1480], [200, 1530], [290, 1310], [340, 1180], [345, 1050], [300, 870], [215, 680], [130, 470]]), 20 + side, 34) + carve(m([[612, 640], [655, 640], [655, 1640], [612, 1640]]), 24 + side, 34);
    h += band(m([[232, 592], [400, 640], [575, 702]]), 34) + band(m([[372, 985], [470, 1012], [575, 1052]]), 32) + band(m([[398, 1178], [490, 1205], [578, 1246]]), 32) + band(m([[336, 1342], [460, 1375], [582, 1426]]), 33) + band(m([[268, 1486], [430, 1545], [590, 1622]]), 36);
    h += band(m([[170, 410], [240, 600], [320, 800], [375, 970], [397, 1085], [388, 1180], [345, 1310], [268, 1480]]), 34) + band(m([[582, 560], [584, 1000], [590, 1630]]), 36) + band(m([[168, 286], [232, 365], [320, 432], [430, 475], [556, 488]]), 40);
    [[422, 745], [440, 822], [454, 906]].forEach(function (q) { var v = m([q])[0]; h += pearl(v[0], v[1], 22, 38, side ? 12 : -12); });
    var c = m([[486, 1112]])[0]; h += pearl(c[0], c[1], 28, 36, side ? 20 : -20);
    [[414, 1026], [484, 1062], [540, 1076], [420, 1090], [532, 1130], [434, 1156], [490, 1166], [546, 1200]].forEach(function (q) { var v = m([q])[0]; h += '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="14" fill="#160a05"/><circle cx="' + v[0] + '" cy="' + v[1] + '" r="9.5" fill="#d9c79c" stroke="#7d6a3a" stroke-width="2"/><circle cx="' + (v[0] - 3) + '" cy="' + (v[1] - 3) + '" r="3.4" fill="#fffdf2"/>'; });
    [[476, 1300, 25, 40], [446, 1465, 25, 42]].forEach(function (q) { var v = m([q])[0]; h += diamond(v[0], v[1], q[2], q[3], side ? 8 : -8); });
    g += clipD(F[0], h) + path(F[0], "url(#invs)") + (side ? path(F[0], "#0d0502", null, 0, ' opacity=".22"') : path(F[0], "#fff", null, 0, ' opacity=".05"')) + path(F[0], "none", INK, 6); });
  g += line([[655, 640], [655, 1745]], "#0c0502", 5) + line([[651, 660], [651, 1600]], "#8d6040", 2);
  // engraved plates and chains
  var TL = [[50, 256], [175, 228], [150, 300], [160, 390], [140, 470], [118, 455]], BL = [[240, 1392], [252, 1440], [282, 1490], [292, 1574], [190, 1528]];
  g += plate(TL, 3) + plate(mir(TL), 4) + plate(BL, 5) + plate(mir(BL), 6) + plate([[655, 412], [745, 430], [762, 470], [730, 560], [700, 620], [655, 662], [610, 620], [580, 560], [548, 470], [565, 430]], 7) + line([[655, 450], [655, 655]], "#3d3319", 3.5) + plate([[655, 1585], [690, 1640], [752, 1660], [768, 1692], [655, 1748], [552, 1692], [560, 1660], [622, 1640]], 8) + line([[655, 1600], [655, 1744]], "#3d3319", 3.5);
  g += chain(120, 470, 290) + chain(1190, 470, 290) + chain(655, 668, 310);
  var pl = o.smoke === 0 ? "" : plume(655, 215, o.H || 900, { n: o.n || 7, w: o.w || 420, base: 120, drift: o.drift || 0, specks: o.specks || 0, sr: o.sr || 9, op: o.op });
  return (o.shadow === 0 ? "" : shadow(x + 10 * s, y - 40 * s, 560 * s, 90 * s, .45)) + G("translate(" + f(x) + " " + f(y) + ") scale(" + s + ") translate(-655 -1745)", g + pl);
}
return { DEFS: DEFS, INK: INK, f: f, clamp: clamp, lerp: lerp, rnd: rnd, now: now, CR: CR, PL: PL, path: path, line: line, G: G, clipD: clipD, solidD: solidD, solid: solid, solidP: solidP, hatch: hatch, ell: ell, ellD: ellD, rrD: rrD, shadow: shadow, plume: plume, band: band, carve: carve, plate: plate, coal: coal, oud: oud, burner: burner, OUD: OUD };
})();
