/* «أيام الدورة» — the womb, its lining, the ovary: drawn from the real things (refs/SOURCES.md).
   The frontal cut is measured on a photo of a gynaecology model (its outline, the wall's thickness, the triangle of the cavity,
   the way the tube arches over the ovary); 60 units = 1 cm, so the body is 5 cm wide as in life. The lining is drawn from two
   micrographs: a columnar skin of cells with long dark nuclei, round glands lined by the same cells, loose stroma, small vessels.
   Everything is placed with (x, y, s). KH (videos/keratin-hair/sketch/draw.js) gives the shared helpers. */
var PR = (function () {
var K = KH, f = K.f, rnd = K.rnd, CR = K.CR, INK = "#2a2016";
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function sm(a, b, t) { var k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); }
var CID = 0; function uid() { return "pr" + (++CID); }
function pth(d, st, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + st + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function fil(d, c, ex) { return '<path d="' + d + '" fill="' + c + '"' + (ex || "") + '/>'; }
function clip(d, inner) { var id = uid(); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function g(tr, inner, ex) { return '<g transform="' + tr + '"' + (ex || "") + '>' + inner + '</g>'; }
function at(x, y, s, inner, r) { return g("translate(" + f(x) + " " + f(y) + ")" + (r ? " rotate(" + f(r) + ")" : "") + " scale(" + (+s).toFixed(3) + ")", inner); }
function poly(p, open) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L") + (open ? "" : "Z"); }
function lg(id, x2, y2, stops) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + '/>'; }).join("") + '</linearGradient>'; }
function rg(id, cx, cy, r, stops, ex) { return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (ex || "") + '>' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + '/>'; }).join("") + '</radialGradient>'; }

var DEFS = '<defs>' +
  rg("prMus", .38, .3, .85, [[0, "#e58a78"], [.45, "#c9604f"], [1, "#8e3329"]]) +
  rg("prSer", .35, .22, .95, [[0, "#f3b8a4"], [.5, "#dc8a77"], [1, "#a14f42"]]) +
  rg("prVel", .42, .3, .8, [[0, "#ef9b93"], [.5, "#d2655f"], [1, "#8f2f31"]]) +
  rg("prRaw", .45, .4, .7, [[0, "#c22c2a"], [.55, "#941a1c"], [1, "#560c10"]]) +
  rg("prOv", .34, .28, .85, [[0, "#fdf4e6"], [.5, "#ecd6bd"], [1, "#b48f78"]]) +
  rg("prCL", .38, .32, .75, [[0, "#fbe08a"], [.5, "#e9b53a"], [1, "#a86f16"]]) +
  rg("prRbc", .36, .3, .8, [[0, "#f0675a"], [.55, "#c92b26"], [1, "#7d1013"]]) +
  rg("prDim", .55, .6, .6, [[0, "#8d1518"], [.7, "#b92724"], [1, "#d6453a", 0]]) +
  rg("prGlow", .5, .5, .5, [[0, "#ff5a35", .85], [.5, "#ff5a35", .32], [1, "#ff5a35", 0]]) +
  rg("prWarm", .5, .5, .5, [[0, "#ffb14a", .75], [.55, "#ff9a3a", .28], [1, "#ff9a3a", 0]]) +
  rg("prVig", .5, .5, .72, [[.5, "#200607", 0], [1, "#200607", .72]]) +
  lg("prTop", 0, 1, [[0, "#f3b0a6"], [1, "#d9726a"]]) + lg("prStr", 0, 1, [[0, "#f3c3bb"], [.6, "#eaa9a2"], [1, "#d98a84"]]) + lg("prBas", 0, 1, [[0, "#cf6f68"], [1, "#b9544c"]]) + lg("prMusB", 0, 1, [[0, "#bb4a3d"], [1, "#7f2a22"]]) +
  lg("prBlood", 0, 1, [[0, "#d8302b"], [.6, "#a81a1b"], [1, "#6d0c10"]]) +
  '<g id="prbc"><ellipse rx="10" ry="8.6" fill="url(#prRbc)" stroke="#5a0b0e" stroke-width=".8"/><ellipse cx=".8" cy=".7" rx="5.2" ry="4.1" fill="url(#prDim)"/><path d="M-7 -3.4 Q-3.6 -7.2 2.4 -6.9" fill="none" stroke="#ffc9bd" stroke-width="1.5" stroke-linecap="round" opacity=".85"/></g>' +
  '<g id="prbs"><ellipse rx="10" ry="4" fill="url(#prRbc)" stroke="#5a0b0e" stroke-width=".8"/><path d="M-6.5 -1.6 Q0 -3.8 6 -1.6" fill="none" stroke="#ffc9bd" stroke-width="1.1" stroke-linecap="round" opacity=".8"/></g>' +
  '<filter id="prShd" x="-20%" y="-250%" width="140%" height="600%"><feGaussianBlur stdDeviation="6"/></filter><filter id="prSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter><filter id="prSh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>' +
  '</defs>';

// ── curves ──────────────────────────────────────────────────────────────────────────────────────────────
function lenOf(p) { var L = [0]; for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; }
function resample(p, n) { var L = lenOf(p), T = L[L.length - 1], o = [], j = 0; for (var i = 0; i <= n; i++) { var d = T * i / n; while (j < p.length - 2 && L[j + 1] < d) j++; var k = (d - L[j]) / Math.max(1e-6, L[j + 1] - L[j]); o.push([lerp(p[j][0], p[j + 1][0], k), lerp(p[j][1], p[j + 1][1], k)]); } return o; }
function dense(p, q) { var o = [], n = p.length, i, j; for (i = 0; i < n - 1; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n - 1, i + 2)]; for (j = 0; j < q; j++) { var t = j / q, h = function (z) { return .5 * (2 * b[z] + (c[z] - a[z]) * t + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * t * t + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * t * t * t); }; o.push([h(0), h(1)]); } } o.push(p[n - 1]); return o; }
function smooth(p, n, q) { return resample(dense(p, q || 8), n); }
function normals(p) { return p.map(function (_, i) { var a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / h, (b[0] - a[0]) / h]; }); }
function ribbon(p, wf) { var N = normals(p), l = [], r = [], n = p.length - 1; p.forEach(function (q, i) { var w = typeof wf === "function" ? wf(i / n) : wf; l.push([q[0] + N[i][0] * w, q[1] + N[i][1] * w]); r.push([q[0] - N[i][0] * w, q[1] - N[i][1] * w]); }); return { l: l, r: r, all: l.concat(r.slice().reverse()), N: N }; }
// a round tube along a centreline: ink edge, body colour, a dark belly and a wet highlight
function tube(p, w, c, o) { o = o || {}; var n = p.length - 1, W = typeof w === "function" ? w : function () { return w; }, B = ribbon(p, W), d = poly(B.all), N = B.N;
  var off = function (k) { return poly(p.map(function (q, i) { var ww = W(i / n) * k, s = N[i][1] < 0 || (Math.abs(N[i][1]) < .02 && N[i][0] < 0) ? 1 : -1; return [q[0] + N[i][0] * ww * s, q[1] + N[i][1] * ww * s]; }), true); };
  var m = W(.5); return fil(d, c, ' stroke="' + (o.ink || INK) + '" stroke-width="' + (o.sw == null ? 1.4 : o.sw) + '" stroke-linejoin="round"') + pth(off(-.5), o.dark || "#5a0b0e", f(m * .7), ' opacity=".28"') + pth(off(.42), o.light || "#ffd9cf", f(Math.max(.7, m * .32)), ' opacity=".7"'); }

// ── the frontal cut ─────────────────────────────────────────────────────────────────────────────────────
var OUT = [[0, -192], [52, -188], [100, -170], [134, -138], [149, -100], [147, -58], [133, -12], [111, 36], [88, 76], [71, 104], [68, 126], [75, 152], [77, 176], [66, 198], [38, 209], [10, 203]];   // right half, from the photo
var CAV = [[0, -98], [40, -104], [78, -113], [101, -112], [97, -90], [77, -46], [54, 2], [34, 46], [19, 84], [15, 104], [20, 130], [22, 156], [16, 184], [9, 203]];                          // where the muscle ends
var HALF = 40;
function squeezeFn(o) { var a = o.sq || 0, w = o.wave == null ? -9 : o.wave;   // a contraction: the whole body narrows, and a ring of tighter muscle runs from the dome down to the neck
  return function (p) { var k = 1 - a * .07 * sm(150, 40, p[1]), e = Math.exp(-Math.pow((p[1] - lerp(-190, 120, w)) / 46, 2)) * a * .13; return [p[0] * (k - e), p[1] + a * (p[1] < 0 ? 7 : 2) * sm(120, -190, p[1])]; }; }
function half(H, n) { return smooth(H, n || HALF); }
function full(h) { return h.concat(h.slice(0, -1).reverse().map(function (p) { return [-p[0], p[1]]; })); }
var OH = half(OUT), CH = half(CAV);
var CX = [0, -52];   // the lining is laid on the wall by pulling the wall's line toward the cavity's own middle line
function inset(h, L) { return h.map(function (p, i) { if (p[1] > 60) { var kk = sm(60, 96, p[1]), w = lerp(Math.min(L, p[0] * .72), Math.min(L, 8) * .5, kk); return [Math.max(2.4, p[0] - w), p[1]]; }
    var top = i / HALF < .3, q = i < 13 ? [p[0] - L * 1.05 * sm(30, 100, p[0]), p[1] + L * .92] : [p[0] - Math.min(L * 1.12, p[0] * .72), p[1] + L * .8 * sm(-40, -112, p[1])]; return q; }).map(function (q, i, A) { if (i < 9 || i > 18) return q; var x = 0, y = 0, n = 0; for (var j = -3; j <= 3; j++) { x += A[i + j][0]; y += A[i + j][1]; n++; } return [x / n, y / n]; }); }

// the muscle: fibres that run round the wall in three layers, the big vessels cut across in the middle one
function musculature(o, S) { var i, j, lt = "", dk = "", mid = "", out = "", rows = o.rows || 15;
  for (j = 0; j < rows; j++) { var u = (j + .5) / rows, c = -HALF + Math.floor(rnd(j * 3.7) * 5); while (c < HALF - 2) { var L = 4 + Math.floor(rnd(j * 31 + c * 7) * 8), e = Math.min(HALF, c + L), pts = [];
      for (i = c; i <= e; i++) { var ia = Math.abs(i), sd = i < 0 ? -1 : 1, uu = u + Math.sin(i * .7 + j * 1.7) * .02, q = S([lerp(CH[ia][0], OH[ia][0], uu), lerp(CH[ia][1], OH[ia][1], uu)]); pts.push([q[0] * sd, q[1]]); }
      if (pts.length > 1) { var d = CR(pts, false), z = Math.floor(rnd(j * 17 + c * 3) * 3); if (z === 0) lt += d; else if (z === 1) dk += d; else mid += d; } c = e + 1; } }
  out += pth(dk, "#7a231c", 1.7, ' opacity=".55"') + pth(mid, "#a63e33", 2.4, ' opacity=".5"') + pth(lt, "#f6b9a6", 1.5, ' opacity=".62"');
  [[5, .5, 5.5, 0], [8, .56, 4.2, 1], [11, .46, 6, 0], [14, .58, 4.6, 1], [17, .5, 5.4, 0], [20, .6, 4, 1], [23, .5, 4.6, 0], [26, .55, 3.8, 1], [2, .52, 4.4, 1]].forEach(function (v, n) { [1, -1].forEach(function (sd) { var a = OH[v[0]], b = CH[v[0]], q = S([lerp(b[0], a[0], v[1] + sd * .03), lerp(b[1], a[1], v[1])]), x = q[0] * sd, r = v[2];
    out += '<ellipse cx="' + f(x) + '" cy="' + f(q[1]) + '" rx="' + f(r * 1.15) + '" ry="' + f(r) + '" fill="' + (v[3] ? "#5b7fa6" : "#e2574b") + '" stroke="' + INK + '" stroke-width="1"/><ellipse cx="' + f(x + .6) + '" cy="' + f(q[1] + .7) + '" rx="' + f(r * .58) + '" ry="' + f(r * .48) + '" fill="' + (v[3] ? "#1f3350" : "#5a0b0e") + '"/><path d="M' + f(x - r * .7) + ' ' + f(q[1] - r * .3) + ' Q' + f(x - r * .3) + ' ' + f(q[1] - r * .9) + ' ' + f(x + r * .3) + ' ' + f(q[1] - r * .78) + '" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>'; }); });
  return out; }

// the velvet wall seen through the cut: folds, gland mouths, the fine red net under the skin
function velvet(d, o, S) { var i, s = "", fold = "", net = "", pit = "", hi = "", lush = o.lush == null ? .7 : o.lush, n = o.pits || 150;
  for (i = 0; i < 9; i++) { var y = -108 + i * 22 + rnd(i) * 8, w = Math.max(6, 92 - i * 10.5), p = []; for (var j = 0; j <= 8; j++) p.push(S([lerp(-w, w, j / 8), y + Math.sin(j * 1.3 + i * 2.1) * (3 + 4 * lush)])); fold += CR(p, false); }
  for (i = 0; i < n; i++) { var yy = -112 + Math.pow(rnd(i * 3.1), 1.25) * 196, ww = Math.max(5, 100 - (yy + 112) * .52), q = S([(rnd(i * 5.7) * 2 - 1) * ww, yy]), r = 1 + rnd(i * 2.3) * 1.3; pit += "M" + f(q[0] - r) + " " + f(q[1]) + "a" + f(r) + " " + f(r * .75) + " 0 1 0 " + f(2 * r) + " 0a" + f(r) + " " + f(r * .75) + " 0 1 0 " + f(-2 * r) + " 0"; hi += "M" + f(q[0] - r) + " " + f(q[1] + r * .9) + "q" + f(r) + " " + f(r * .9) + " " + f(2 * r) + " 0"; }
  for (i = 0; i < 26; i++) { var a = [(rnd(i * 9.1) * 2 - 1) * 88, -108 + rnd(i * 4.3) * 150], pp = [], an = rnd(i * 7.7) * 6.28; for (j = 0; j < 6; j++) { pp.push(S(a)); an += (rnd(i * 13 + j) - .5) * 1.5; a = [a[0] + Math.cos(an) * 11, a[1] + Math.sin(an) * 9]; } net += CR(pp, false); }
  s += fil(d, "url(#prVel)") + pth(fold, "#7c2427", 5, ' opacity=".28"') + pth(fold, "#ffcdc2", 1.8, ' opacity=".5" transform="translate(0 -4)"') + pth(net, "#a81f22", 1.2, ' opacity=".55"') + fil(pit, "#6d191c", ' opacity=".8"') + pth(hi, "#ffd9d0", .8, ' opacity=".8"');
  return clip(d, s + (o.under || "") + pth(d, "#3c0a0d", 26, ' opacity=".34" filter="url(#prSoft)"')); }

// the arteries that climb the sides in curls, their veins, and the branches to the tube and the ovary
function sideVessels(S) { var o = ""; [1, -1].forEach(function (sd) { var p = [], v = [], i; var e = half(OUT, 90); for (i = 0; i <= 110; i++) { var k = i / 110, y = lerp(168, -118, k), b = e.reduce(function (m, q) { return Math.abs(q[1] - y) < Math.abs(m[1] - y) && q[0] > 30 ? q : m; }, e[20]), q = S(b); p.push([sd * (q[0] + 11 + Math.sin(k * 46) * 8), y + Math.cos(k * 46) * 5]); v.push([sd * (q[0] + 23 + Math.sin(k * 27 + 1) * 6), y + 4]); }
    p.unshift([sd * 196, 196], [sd * 140, 178]); v.unshift([sd * 200, 210], [sd * 150, 194]);
    o += tube(smooth(v, 170, 3), 4.2, "#5d7fa8", { dark: "#1f3350", light: "#cfe0f0" }) + tube(smooth(p, 230, 3), 4.4, "#d5382f"); });
  return o; }

function fimbriae(x, y, a0, R, sd) { var o = "", i, n = 13; for (var pass = 0; pass < 2; pass++) for (i = pass; i < n; i += 2) { var a = a0 + (i / (n - 1) - .5) * 3.3, L = R * (.86 + rnd(i * 3.3) * .4), t = now(), sw = Math.sin(t * 1.4 + i) * 2, p = [], j; for (j = 0; j <= 5; j++) { var u = j / 5, aa = a + Math.sin(u * 3 + i) * .16; p.push([x + Math.cos(aa) * L * u + sw * u * u, y + Math.sin(aa) * L * u]); }
    var B = ribbon(smooth(p, 14), function (u) { return 2.4 + 5.6 * Math.sin(Math.min(1, u * 1.15) * 2.6) * (1 - u * .35); }); o += fil(CR(B.all.filter(function (_, q) { return q % 2 === 0; }), true), i % 2 ? "#e08a83" : "#c9645f", ' stroke="' + INK + '" stroke-width="1.1"') + pth(CR(p.slice(0, 5), false), "#ffd6cc", 1.5, ' opacity=".75"') + pth(CR(p.slice(0, 4).map(function (q) { return [q[0] + 2.4, q[1] + 1.6]; }), false), "#7c2427", 1.1, ' opacity=".6"'); }
  return o + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="10" ry="8" fill="#6d191c" stroke="' + INK + '" stroke-width="1"/><ellipse cx="' + f(x) + '" cy="' + f(y + 1) + '" rx="5.4" ry="4" fill="#34080a"/>'; }

// the ovary: pearly, bumpy, a few follicles showing, the yellow body on it when o.cl > 0
function ovary(o) { o = o || {}; var s = "", i, P = [], cl = o.cl == null ? 0 : o.cl, n = 26; for (i = 0; i < n; i++) { var a = i / n * 6.283, r = 1 + (rnd(i * 2.7 + 3) - .5) * .09; P.push([Math.cos(a) * 50 * r, Math.sin(a) * 32 * r]); }
  var d = CR(P, true), bu = ""; for (i = 0; i < 16; i++) { var x = (rnd(i * 4.4) * 2 - 1) * 38, y = (rnd(i * 6.1) * 2 - 1) * 21, r2 = 4 + rnd(i * 8.3) * 6; bu += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r2) + '" ry="' + f(r2 * .84) + '" fill="#c9a68d" opacity=".34"/><path d="M' + f(x - r2 * .7) + ' ' + f(y - r2 * .3) + ' Q' + f(x - r2 * .1) + ' ' + f(y - r2) + ' ' + f(x + r2 * .6) + ' ' + f(y - r2 * .5) + '" stroke="#fffaf0" stroke-width="1.6" fill="none" opacity=".9"/><path d="M' + f(x - r2 * .5) + ' ' + f(y + r2 * .7) + ' Q' + f(x + r2 * .3) + ' ' + f(y + r2) + ' ' + f(x + r2 * .9) + ' ' + f(y + r2 * .1) + '" stroke="#8d6650" stroke-width="1.3" fill="none" opacity=".6"/>'; }
  s += fil(d, "url(#prOv)") + clip(d, bu + pth("M-46 6Q-20 12 -4 2T44 -8M-30 24Q-14 16 0 22T30 18M-10 -30Q-4 -16 8 -14", "#c5493f", 1.1, ' opacity=".55"'));
  if (cl > 0) s += at(16, -9, cl, '<circle r="17" fill="url(#prCL)" stroke="' + INK + '" stroke-width="1.3"/>' + pth("M0 -3Q-6 -8 -4 -15M1 -2Q8 -6 11 -12M3 2Q10 3 16 2M1 4Q4 11 9 13M-2 4Q-6 10 -9 13M-4 1Q-10 1 -16 -2", "#8a5a10", 1.5) + '<path d="M-5 -3Q0 -7 5 -3Q6 3 0 5Q-6 4 -5 -3" fill="#a3322a" stroke="#6d191c" stroke-width="1"/>' + pth("M-11 -8Q-7 -13 -1 -14", "#fff6cf", 2, ' opacity=".9"'));
  return s + '<path d="' + d + '" fill="#000" filter="url(#khsol)" opacity=".8"/>' + pth(d, INK, 1.6); }

// side organs of one side: ligament web, tube, fringe, ovary
function adnexa(o) { var t = now(), s = "", web = [[142, -118], [196, -140], [252, -142], [300, -124], [330, -92], [318, -34], [270, 24], [196, 46], [140, 24], [138, -40]], i;
  var net = ""; for (i = 0; i < 9; i++) { var a = [150 + rnd(i) * 30, 20 - i * 14], q = [a]; for (var j = 0; j < 5; j++) { a = [a[0] + 26 + rnd(i * 5 + j) * 12, a[1] - 9 - rnd(i * 3 + j) * 13]; q.push(a); } net += CR(q, false); }
  s += '<g opacity=".72">' + fil(CR(web, true), "#e9b3a2") + clip(CR(web, true), pth(net, "#c0392f", 1.5, ' opacity=".6"') + pth(net, "#5d7fa8", 1.2, ' opacity=".5" transform="translate(5 9)"')) + pth(CR(web, true), "#9c5a4b", 1.2) + '</g>';
  s += tube(smooth([[134, -76], [162, -62], [190, -46], [214, -36]], 24), 6.5, "#e6b9a0", { dark: "#7a4434" });                         // the ovary's own ligament
  var c = smooth([[126, -118], [160, -128], [204, -146], [252, -150], [300, -134], [336, -100], [350, -58], [338, -22]], 60), w = function (u) { return 9 + 15 * Math.pow(u, 1.5) + Math.sin(u * 26) * 1.1 * u; };
  s += at(258, -22, 1, ovary(o), -14);
  s += tube(c, w, "#da7d74", { dark: "#7c2427", light: "#ffe2d8", sw: 1.8 }); var B = ribbon(c, w), fo = "", fv = ""; for (i = 3; i < 58; i += 2) { var l = B.l[i], r = B.r[i]; fo += "M" + f(lerp(l[0], r[0], .12)) + " " + f(lerp(l[1], r[1], .12)) + "Q" + f((l[0] + r[0]) / 2 + 3) + " " + f((l[1] + r[1]) / 2 + 2) + " " + f(lerp(l[0], r[0], .6)) + " " + f(lerp(l[1], r[1], .6)); }
  s += pth(fo, "#9a3a36", 1.1, ' opacity=".45"') + pth(CR(c.filter(function (_, i) { return i % 6 === 0; }).map(function (p) { return [p[0] - 1, p[1] + 5]; }), false), "#c0302a", 1.3, ' opacity=".7"');
  s += fimbriae(334, -14, 2.0, 38); return s; }

/* the whole womb, cut open from the front. o: x y s; lin (lining thickness each side, cm×60: 4 thin … 34 thick), lush, sq + wave (a squeeze),
   raw 0..1 (the lining torn off), glow, cl (yellow body on the right ovary), adn:false (body alone), closed:true (not cut), bleed 0..1 */
function womb(o) { o = o || {}; var S = squeezeFn(o), t = now(), s = "", O = OH.map(S), Cc = CH.map(S), lin = o.lin == null ? 16 : o.lin, I = inset(CH, lin).map(S), dO = CR(full(O), true), dC = CR(full(Cc), true), dI = CR(full(I), true), i;
  if (o.adn !== false) s += g("scale(-1 1)", adnexa({ cl: 0 })) + adnexa({ cl: o.cl == null ? 1 : o.cl });
  if (o.vessels !== false) s += sideVessels(S);
  s += '<path d="' + dO + '" fill="#2a0d0a" opacity=".28" transform="translate(9 12)" filter="url(#prSoft)"/>';
  if (o.closed) { var ln = ""; for (i = 0; i < 14; i++) { var y0 = -170 + i * 24; ln += CR([S([-Math.max(20, 120 - Math.abs(y0 + 100) * .5), y0]), S([0, y0 + 10]), S([Math.max(20, 120 - Math.abs(y0 + 100) * .5), y0])], false); }
    return at(o.x || 0, o.y || 0, o.s || 1, s + fil(dO, "url(#prSer)") + clip(dO, pth(ln, "#8e3329", 1.6, ' opacity=".35"')) + '<path d="' + dO + '" fill="#000" filter="url(#khsol)"/>' + pth(dO, INK, 2.2)); }
  s += fil(dO, "url(#prSer)") + g("translate(3 4) scale(.965 .972)", fil(dO, "#8e3329"));                                              // the skin of the womb and the cut edge
  s += clip(dO, g("translate(0 1) scale(.95 .958)", fil(dO, "url(#prMus)") + clip(dO, musculature(o, S))));
  s += pth(dC, "#5e1614", 3.4, ' opacity=".7"') + fil(dC, "url(#prBas)");                                                            // the root layer
  // the lining's cut edge: a thick soft cushion with glands standing on the muscle
  var gl = "", gh = "", N = normals(CH), un = ""; for (i = 1; i < HALF * .74; i++) for (var h2 = 0; h2 < 2; h2++) { var a = lerp(CH[i][0], CH[i + 1][0], h2 / 2), b = lerp(CH[i][1], CH[i + 1][1], h2 / 2), ip = inset(CH, lin), qx = lerp(ip[i][0], ip[i + 1][0], h2 / 2), qy = lerp(ip[i][1], ip[i + 1][1], h2 / 2), A = S([lerp(a, qx, .16), lerp(b, qy, .16)]), Bq = S([qx, qy]), mx = (A[0] + Bq[0]) / 2 + Math.sin(i * 2.3 + h2) * 2.4, my = (A[1] + Bq[1]) / 2 + Math.cos(i * 1.9 + h2) * 2.4; [1, -1].forEach(function (sd) { var dd = "M" + f(A[0] * sd) + " " + f(A[1]) + "Q" + f(mx * sd) + " " + f(my) + " " + f(Bq[0] * sd) + " " + f(Bq[1]); if ((i + h2) % 2) gl += dd; else gh += dd; }); }
  s += fil(dC, "url(#prStr)", ' opacity=".95"') + clip(dC, pth(gl, "#a83a3a", 2.6, ' opacity=".75"') + pth(gh, "#d5382f", 1.5, ' opacity=".9"') + pth(gl, "#fff0ea", .8, ' opacity=".7" transform="translate(-1 -1)"'));
  s += velvet(dI, o, S) + pth(dI, "#fbd7cc", 2.4, ' opacity=".85"') + pth(dI, "#6d191c", 1.1);
  var ca = ""; for (i = 0; i < 7; i++) { var y1 = 108 + i * 13; ca += "M" + f(-13) + " " + y1 + "Q-4 " + (y1 - 9) + " -1 " + (y1 - 12) + "M13 " + y1 + "Q4 " + (y1 - 9) + " 1 " + (y1 - 12); } s += clip(dI, pth(ca, "#7c2427", 1.6, ' opacity=".8"'));     // the folds of the neck's canal
  if (o.raw) s += torn(o, S, dI, dC);
  s += '<path d="' + dO + '" fill="#000" filter="url(#khsol)" opacity=".85"/>' + pth(dO, INK, 2.4) + pth(CR(full(O).slice(8, 34), false), "#fff", 0, "");
  s += pth(CR([S([-118, -140]), S([-92, -168]), S([-50, -182])], false), "#fff3ea", 5, ' opacity=".55"');
  return at(o.x || 0, o.y || 0, o.s || 1, s); }

// the torn lining: raw patches with ragged lips, open vessel ends, blood that gathers and runs down the canal
var PATCH = [[-44, -78, 40, 24, 1], [38, -70, 44, 27, 2], [-4, -30, 38, 30, 3], [-34, -14, 24, 22, 4], [22, 6, 25, 25, 5]];
function torn(o, S, dI, dC) { var s = "", k = o.raw, t = now(); PATCH.forEach(function (p, n) { var q = clamp(k * 1.6 - n * .12), i, P = [], M = 22; if (q <= 0) return; for (i = 0; i < M; i++) { var a = i / M * 6.283, r = (.78 + rnd(i * 3 + p[4] * 11) * .42) * q; P.push(S([p[0] + Math.cos(a) * p[2] * r, p[1] + Math.sin(a) * p[3] * r])); }
    var d = CR(P, true, .7), thr = "", end = ""; for (i = 0; i < M; i += 2) { var c = S([p[0], p[1]]), e = P[i]; thr += "M" + f(e[0]) + " " + f(e[1]) + "Q" + f(lerp(e[0], c[0], .3) + 3) + " " + f(lerp(e[1], c[1], .3) - 2) + " " + f(lerp(e[0], c[0], .34 + rnd(i) * .3)) + " " + f(lerp(e[1], c[1], .4)); }
    for (i = 0; i < 4; i++) { var x = p[0] + (rnd(i * 7 + n) - .5) * p[2] * 1.1 * q, y = p[1] + (rnd(i * 5 + n * 3) - .5) * p[3] * 1.1 * q, w = S([x, y]); end += '<circle cx="' + f(w[0]) + '" cy="' + f(w[1]) + '" r="3.4" fill="#ef6a5c" stroke="#3c0709" stroke-width="1"/><circle cx="' + f(w[0]) + '" cy="' + f(w[1] + .4) + '" r="1.6" fill="#3c0709"/>'; }
    s += pth(d, "#ffd0c4", 4.6) + fil(d, "url(#prRaw)", ' stroke="#4a0a0d" stroke-width="1.6"') + pth(thr, "#e8938a", 1.6, ' opacity=".85"') + end; });
  var fl = clamp(k * 1.5 - .3), w0 = 44 * fl, pool = [], j; for (j = 0; j <= 8; j++) pool.push(S([lerp(-w0, w0, j / 8), 6 + Math.sin(j * 1.7 + t * .8) * 6 - Math.sin(j / 8 * 3.14) * 16 * fl]));
  pool = pool.concat([[30 * fl, 40], [15 * fl, 78], [8, 100], [12, 134], [9, 170], [5, 208], [-5, 208], [-10, 168], [-12, 134], [-8, 100], [-16 * fl, 78], [-32 * fl, 38]].map(S)); var dp = CR(pool, true, .9);
  s += pth(dp, "#4a0a0d", 5, ' opacity=".6"') + fil(dp, "url(#prBlood)", ' stroke="#4a0a0d" stroke-width="1.4"'); var hl = ""; [[-26, 8, -14, 60], [-10, -2, -3, 78], [12, 2, 6, 66], [27, 14, 15, 56]].forEach(function (q, n) { hl += CR([S([q[0], q[1]]), S([lerp(q[0], q[2], .5) + Math.sin(t + n) * 3, lerp(q[1], q[3], .5)]), S([q[2], q[3]])], false); });
  s += clip(dp, pth(hl, "#ff8d7d", 3.2, ' opacity=".5"') + pth(hl, "#ffe3dc", 1.1, ' opacity=".9"') + pth(CR([S([-4, 104]), S([-7, 140]), S([-3, 196])], false), "#ffc0b2", 1.8, ' opacity=".7"'));
  [[-52, -52, -30, 12], [6, -14, 2, 14], [50, -50, 30, 10], [30, 16, 20, 26]].forEach(function (q, n) { if (k < .4) return; var c = smooth([S([q[0], q[1]]), S([lerp(q[0], q[2], .4) + 4, lerp(q[1], q[3], .4)]), S([q[2], q[3]])], 16); s += tube(c, function (u) { return 1.6 + 2.2 * u; }, "#b81f1d", { sw: .9, ink: "#4a0a0d", light: "#ffb3a4" }); });
  for (j = 0; j < 14; j++) { var u = (t * .22 + j / 14) % 1, y2 = lerp(-6, 204, u), ww = y2 < 40 ? 34 : y2 < 90 ? 12 : 5, w2 = S([Math.sin(j * 3.1) * ww, y2]); s += '<use href="#prbc" transform="translate(' + f(w2[0]) + ' ' + f(w2[1]) + ') rotate(' + f(j * 50 + t * 60) + ') scale(.42)"/>'; }
  return clip(dI, s); }

return { DEFS: DEFS, womb: womb, ovary: ovary, tube: tube, smooth: smooth, dense: dense, ribbon: ribbon, pth: pth, fil: fil, clip: clip, at: at, g: g, sm: sm, lerp: lerp, clamp: clamp, now: now, poly: poly, resample: resample, normals: normals, uid: uid, INK: INK, fimbriae: fimbriae };
})();

/* The lining itself, as a block cut out of the wall (front face + the velvet top), and the open wound seen from close up. */
(function () {
var P = PR, f = KH.f, rnd = KH.rnd, CR = KH.CR, INK = P.INK, pth = P.pth, fil = P.fil, clip = P.clip, at = P.at, g = P.g, sm = P.sm, lerp = P.lerp, clamp = P.clamp;

// a row of the lining's own cells along a line: tall, side by side, a long dark nucleus in each (from the micrograph)
function cells(p, h, side, o) { o = o || {}; var N = P.normals(p), n = p.length - 1, b = "", nu = "", hl = "", i; for (i = 0; i < n; i++) { var a = p[i], c = p[i + 1], A = [a[0] + N[i][0] * h * side, a[1] + N[i][1] * h * side], C = [c[0] + N[i + 1][0] * h * side, c[1] + N[i + 1][1] * h * side]; b += "M" + f(a[0]) + " " + f(a[1]) + "L" + f(A[0]) + " " + f(A[1]);
    var k = .34 + rnd(i * 3.3 + (o.seed || 0)) * .22, mx = lerp((a[0] + c[0]) / 2, (A[0] + C[0]) / 2, k), my = lerp((a[1] + c[1]) / 2, (A[1] + C[1]) / 2, k), an = Math.atan2(N[i][1] * side, N[i][0] * side) * 57.3, w = Math.hypot(c[0] - a[0], c[1] - a[1]); nu += '<ellipse cx="' + f(mx) + '" cy="' + f(my) + '" rx="' + f(h * .25) + '" ry="' + f(Math.min(w * .36, h * .15)) + '" transform="rotate(' + f(an) + ' ' + f(mx) + ' ' + f(my) + ')"/>'; }
  var out = p.map(function (q, i) { return [q[0] + N[i][0] * h * side, q[1] + N[i][1] * h * side]; }), d = P.poly(p.concat(out.slice().reverse()));
  return fil(d, o.c || "#e79aa0", ' stroke="#7d3445" stroke-width="1.2"') + pth(b, "#a8566a", .9, ' opacity=".8"') + '<g fill="#5b2a5e">' + nu + '</g>' + pth(P.poly(out, true), "#ffe6e2", 1.4, ' opacity=".8"'); }

// a spiral artery: a wire of muscle and blood, front coils over back coils; pinch 0..1 squeezes it shut from the top down
function spiral(x, y0, y1, A, turns, w, o) { o = o || {}; var n = Math.round(turns * 16), i, pts = [], t = P.now(), pc = o.pinch || 0; for (i = 0; i <= n; i++) { var k = i / n, a = k * turns * 6.283 + (o.ph || 0); pts.push([x + Math.sin(a) * A * (.75 + .25 * k) * (1 - pc * .15), lerp(y0, y1, k) + Math.cos(a) * w * .55, Math.cos(a)]); }
  var W = function (k) { return w * (1 - .3 * k) * (1 - pc * .62 * sm(-.1, .5, k)); }, back = "", front = "", s = "", run = [], z = null, segs = [];
  pts.forEach(function (p, i) { var fr = p[2] >= 0; if (z === null) z = fr; if (fr !== z && run.length > 1) { segs.push([z, run, i]); run = [pts[i - 1]]; z = fr; } run.push(p); }); if (run.length > 1) segs.push([z, run, n]);
  [false, true].forEach(function (fr) { segs.forEach(function (sg) { if (sg[0] !== fr) return; var c = P.smooth(sg[1].map(function (q) { return [q[0], q[1]]; }), 12, 2), k1 = (sg[2] - sg[1].length) / n; s += P.tube(c, function (u) { return Math.max(1.2, W(k1 + u * sg[1].length / n)); }, fr ? (pc > .5 ? "#a9666b" : "#d8382f") : (pc > .5 ? "#7a4a52" : "#9c2320"), { sw: fr ? .9 : .6, ink: "#4a0a0d", light: "#ffd3c8" }); }); });
  return { svg: s, pts: pts, tip: pts[n] }; }

/* the block. o: x y s, th 0..1 (thin … thick), pinch, shed 0..1 (the upper layer breaks up and falls), pro 0..1 (yellow glow of progesterone), W, heal 0..1 */
function block(o) { o = o || {}; var W = o.W || 540, th = o.th == null ? 1 : o.th, H = lerp(34, 270, th), Y0 = 0, Yb = 44, Ym = 150, D = 58, sk = 46, t = P.now(), s = "", i, j, shed = o.shed || 0, pinch = o.pinch || 0, top = Y0 - H;
  // muscle
  var X0 = -W / 2, X1 = W / 2, mus = "M" + X0 + " " + Yb + "H" + X1 + "V" + (Yb + Ym) + "H" + X0 + "Z", m1 = "", m2 = "", dots = ""; s += fil(mus, "url(#prMusB)");
  for (i = 0; i < 26; i++) { var y = Yb + 8 + rnd(i * 2.2) * (Ym - 14), x = X0 + rnd(i * 5.1) * W * .8, L = 60 + rnd(i * 3.3) * 120, h = 6 + rnd(i) * 5, wv = Math.sin(i) * 7, d = "M" + f(x) + " " + f(y) + "Q" + f(x + L / 2) + " " + f(y - h + wv) + " " + f(x + L) + " " + f(y + wv * .6) + "Q" + f(x + L / 2) + " " + f(y + h + wv) + " " + f(x) + " " + f(y) + "Z"; m1 += d; m2 += "M" + f(x + 6) + " " + f(y - 1) + "Q" + f(x + L / 2) + " " + f(y - h * .8 + wv) + " " + f(x + L - 8) + " " + f(y + wv * .6 - 1); dots += '<ellipse cx="' + f(x + L * .46) + '" cy="' + f(y + wv * .5) + '" rx="9" ry="2.6" transform="rotate(' + f(wv * .6) + ' ' + f(x + L * .46) + ' ' + f(y) + ')"/>'; }
  s += clip(mus, fil(m1, "#cf6353", ' stroke="#6b1f18" stroke-width="1.3"') + pth(m2, "#ffc4b2", 1.4, ' opacity=".6"') + '<g fill="#4c1a3c" opacity=".85">' + dots + '</g>');
  // the root layer: it stays when the rest falls
  var bas = "M" + X0 + " " + Y0 + "H" + X1 + "V" + (Yb + 8) + "C" + (X1 - 60) + " " + (Yb + 18) + " " + (X1 - 120) + " " + (Yb + 2) + " " + (X1 - 190) + " " + (Yb + 11) + "S60 " + (Yb + 17) + " 0 " + (Yb + 4) + "S-150 " + (Yb + 19) + " -200 " + (Yb + 7) + "S" + (X0 + 30) + " " + (Yb + 14) + " " + X0 + " " + (Yb + 8) + "Z"; s += fil(bas, "url(#prBas)") + pth(bas, "#5e1614", 1.4, ' opacity=".6"');
  // stroma specks
  var speck = function (n, y0, y1, sd) { var a = ""; for (var q = 0; q < n; q++) { var x = X0 + 6 + rnd(q * 1.7 + sd) * (W - 12), y = lerp(y0, y1, rnd(q * 2.9 + sd)), r = 2.2 + rnd(q * 4.1) * 1.6; a += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * 1.7) + '" ry="' + f(r * .85) + '" transform="rotate(' + f(rnd(q * 6.3) * 180) + ' ' + f(x) + ' ' + f(y) + ')"/>'; } return a; };
  s += '<g fill="#5b2145" opacity=".55">' + speck(60, Y0 + 5, Yb - 6, 3) + '</g>';
  var ax = [-190, -62, 68, 196].map(function (q) { return q * W / 540; }), gx = [-250, -126, 2, 132, 252].map(function (q) { return q * W / 540; });
  // feeding arteries through the muscle and straight stubs in the root layer
  ax.forEach(function (x, n) { s += P.tube(P.smooth([[x - 22, Yb + Ym], [x - 16, Yb + 112], [x - 2, Yb + 70], [x + 4, Yb + 30], [x, Y0 - 2]], 60), function (u) { return 8.5 - 2.5 * u; }, "#cf332b", { sw: 1.3 }); });
  // everything above the root layer is drawn once, then shown whole or in pieces
  var up = "", wob = function (x) { return Math.sin(x * .023 + 1) * 5 * th + Math.sin(x * .061) * 2.6 * th; }, surf = [], NS = Math.round(W / 9); for (i = 0; i <= NS; i++) { x = X0 + W * i / NS; surf.push([x, top + wob(x)]); }
  var face = P.poly(surf.concat([[X1, Y0], [X0, Y0]]));
  up += fil(face, "url(#prStr)"); var fib = ""; for (i = 0; i < 60 * th + 10; i++) { x = X0 + rnd(i * 3.9) * W; y = lerp(top + 14, Y0, rnd(i * 5.3)); fib += "M" + f(x) + " " + f(y) + "q" + f(10 + rnd(i) * 12) + " " + f(-7 + rnd(i * 2) * 14) + " " + f(26 + rnd(i * 7) * 16) + " " + f(-4 + rnd(i * 4) * 8); }
  up += pth(fib, "#c4777a", 1.1, ' opacity=".55"') + '<g fill="#6a2a56" opacity=".5">' + speck(Math.round(40 + 190 * th), top + 16, Y0 - 3, 11) + '</g>';
  // small vessels and lakes of blood under the skin
  var cap = ""; for (i = 0; i < 9; i++) { x = X0 + 30 + i * W / 9; cap += "M" + f(x) + " " + f(top + wob(x) + 30 * th + 12) + "q" + f(14) + " " + f(-14 * th - 2) + " 30 " + f(-2) + "t26 " + f(6 * th); } up += pth(cap, "#7d1013", 5 * (.5 + .5 * th)) + pth(cap, "#d8382f", 3.4 * (.5 + .5 * th)) + pth(cap, "#ffd0c4", .9, ' opacity=".8" transform="translate(0 -1)"');
  // glands: wavy wells open at the top, lined with the same tall cells
  gx.forEach(function (x, n) { var a = [], b = [], M = Math.round(8 + 14 * th), gw = lerp(5, 10, th), dep = 14; for (i = 0; i <= M; i++) { var k = i / M, y = lerp(top + wob(x) - 1, Y0 + dep, k), wv = Math.sin(k * (4 + 9 * th) + n) * 9 * th * k, sac = 1 + .55 * th * Math.sin(k * (7 + 13 * th) + n * 2) * (k > .15 ? 1 : 0); a.push([x + wv - gw * sac, y]); b.push([x + wv + gw * sac, y]); }
    var well = a.concat([[a[M][0] + gw * .5, Y0 + dep + 7], [b[M][0] - gw * .5, Y0 + dep + 7]]).concat(b.slice().reverse()), line = P.smooth(well, Math.round(34 + 70 * th), 4), hc = lerp(8, 12.5, th);
    up += cells(line, hc, 1, { seed: n * 7, c: "#e6a0ab" }) + fil(P.poly(line), "#fff1ea") + fil(P.poly(line), "#b9606a", ' opacity=".28"') + pth(P.poly(line), "#7d3445", 1.1); });
  // spiral arteries
  ax.forEach(function (x, n) { var tp = lerp(top, Y0, .13) + wob(x) * .5; if (H < 60) tp = top + 12; up += spiral(x, Y0 + 2, tp, lerp(7, 21, th), Math.max(1, Math.round(H / 34)), lerp(4.6, 7.2, th), { pinch: pinch, ph: n }).svg; });
  up = clip("M" + X0 + " " + f(top - 60) + "H" + X1 + "V" + (Y0 + 40) + "H" + X0 + "Z", up);
  if (o.pale) up += fil(face, "#6f6470", ' opacity="' + f(.42 * o.pale) + '"');
  // the skin of cells on top
  up += cells(surf, lerp(10, 15, th), 1, { seed: 77 });
  // the velvet top going back
  var tb = surf.map(function (q) { return [q[0] * .9, q[1] - D + (q[1] - top) * .3]; }), topD = P.poly(surf.concat(tb.slice().reverse())), pit = "", pl = ""; for (i = 0; i < 46; i++) { var u = rnd(i * 3.7), v = .12 + rnd(i * 6.1) * .78, a = surf[Math.floor(u * NS)], b = tb[Math.floor(u * NS)], X = lerp(a[0], b[0], v), Y = lerp(a[1], b[1], v), r = lerp(5, 3, v); pit += "M" + f(X - r) + " " + f(Y) + "a" + f(r) + " " + f(r * .45) + " 0 1 0 " + f(2 * r) + " 0a" + f(r) + " " + f(r * .45) + " 0 1 0 " + f(-2 * r) + " 0"; pl += "M" + f(X - r) + " " + f(Y + 1.4) + "q" + f(r) + " " + f(r * .7) + " " + f(2 * r) + " 0"; }
  var back = fil(topD, "url(#prTop)", ' stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"') + clip(topD, fil(pit, "#8d2c33") + pth(pl, "#ffe3dc", 1, ' opacity=".9"') + pth(CR(tb.filter(function (_, i) { return i % 6 === 0; }).map(function (q, i) { return [q[0], q[1] + 16 + Math.sin(i * 2) * 5]; }), false), "#fff0ea", 5, ' opacity=".4"'));
  var foot = '<ellipse cx="6" cy="' + (Yb + Ym + 8) + '" rx="' + (W * .52) + '" ry="16" fill="#2a2016" opacity=".28" filter="url(#prSoft)"/>', out = foot + s, side;
  var frame = pth("M" + X0 + " " + Y0 + "V" + (Yb + Ym) + "H" + X1 + "V" + Y0, INK, 2.2), sheen = '<path d="' + mus + '" fill="#000" filter="url(#khsol)" opacity=".7"/>';
  if (shed <= 0) { out += back + up + '<path d="' + face + '" fill="#000" filter="url(#khsol)" opacity=".6"/>' + sheen + frame + pth("M" + X0 + " " + Y0 + "V" + f(surf[0][1]) + "M" + X1 + " " + Y0 + "V" + f(surf[NS][1]), INK, 2.2); if (o.pro) out += '<ellipse cx="0" cy="' + f(top + 30) + '" rx="' + (W * .62) + '" ry="' + f(H * .8) + '" fill="url(#prWarm)" opacity="' + f(o.pro) + '"/>'; }
  else { // pieces with ragged edges; the ones by the squeezed arteries go first
    var id = P.uid(), cols = 5, rows = 3, pcs = "", all = back + up, open = ""; out += '<defs><g id="' + id + '">' + all + '</g><clipPath id="' + id + 'u"><path d="' + P.poly(surf.concat([[X1, Y0 + 2], [X0, Y0 + 2]])) + topD + '"/></clipPath></defs>';
    var node = function (c, r) { return [X0 - 6 + (W + 12) * c / cols + (c > 0 && c < cols ? (rnd(c * 7 + r * 13) - .5) * 44 : 0), lerp(top - D - 26, Y0 + 2, r / rows) + (r > 0 && r < rows ? (rnd(c * 11 + r * 5) - .5) * 34 : 0)]; };
    var edge = function (a, b, sd) { var q = [], n = 7; for (var z = 0; z < n; z++) { var k = z / n, w = z ? 7 : 0; q.push([lerp(a[0], b[0], k) + (rnd(sd + z * 3) - .5) * w * 2, lerp(a[1], b[1], k) + (rnd(sd + z * 5 + 1) - .5) * w * 2]); } return q; };
    // the raw floor: open artery mouths that ooze
    var fl = []; for (i = 0; i <= 40; i++) fl.push([X0 + W * i / 40, Y0 - 3 - rnd(i * 2.3) * 9 * (1 - (o.heal || 0))]); var fd = P.poly(fl.concat([[X1, Y0 + 12], [X0, Y0 + 12]])); var ftb = fl.map(function (q) { return [q[0] * .9, q[1] - D * .8]; });
    out += fil(P.poly(fl.concat(ftb.slice().reverse())), "url(#prRaw)", ' stroke="' + INK + '" stroke-width="1.5"') + fil(fd, "#b32a28") + pth(P.poly(fl, true), "#ff9a8a", 1.6, ' opacity=".8"');
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var hd = Math.abs(((c * 3 + r * 5) % 7) / 7 - .1) * .42 + (r === 0 ? 0 : r * .1), k = sm(hd, hd + .5, shed); var a = node(c, r), b = node(c + 1, r), cc = node(c + 1, r + 1), dd = node(c, r + 1), pg = edge(a, b, c * 10 + r * 100).concat(edge(b, cc, (c + 1) * 10 + r * 100 + 500), edge(dd, cc, c * 10 + (r + 1) * 100).reverse().map(function (q) { return q; }), edge(a, dd, c * 10 + r * 100 + 500).reverse()); pg[0] = a;
      var mx = (a[0] + cc[0]) / 2, my = (a[1] + cc[1]) / 2, dx = (rnd(c * 3 + r) - .5) * 70 * k + (c - 2) * 26 * k, dy = -Math.sin(Math.min(1, k * 1.6) * 3.14) * 34 + k * k * (o.fall || 470) + (rnd(c + r * 9) - .5) * 60 * k, ro = (rnd(c * 5 + r * 2) - .5) * 80 * k, cid = P.uid(), op = 1 - sm(.93, 1, k) * (o.gone || 0); if (op <= .01) continue;
      pcs += '<clipPath id="' + cid + '"><path d="' + P.poly(pg) + '"/></clipPath><g transform="translate(' + f(mx + dx) + ' ' + f(my + dy) + ') rotate(' + f(ro) + ') scale(' + f(1 - .12 * k) + ') translate(' + f(-mx) + ' ' + f(-my) + ')"' + (op < 1 ? ' opacity="' + f(op) + '"' : "") + '><g clip-path="url(#' + cid + ')"><use href="#' + id + '"/>' + (k > .02 ? '<g clip-path="url(#' + id + 'u)">' + pth(P.poly(pg), "#7d1013", 11, ' opacity=".8"') + pth(P.poly(pg), "#ff9a8a", 2.4, ' opacity=".8"') + '</g>' : "") + '</g></g>'; }
    ax.forEach(function (x, n) { var q = sm(.2, .6, shed), yy = Y0 - 6; open += '<ellipse cx="' + f(x) + '" cy="' + f(yy) + '" rx="9" ry="5" fill="#f0675a" stroke="#3c0709" stroke-width="1.4"/><ellipse cx="' + f(x) + '" cy="' + f(yy + .5) + '" rx="5" ry="2.6" fill="#3c0709"/>'; for (var z = 0; z < 9; z++) { var kk = (t * .5 + z / 9 + n * .23) % 1; open += '<use href="#' + (z % 3 ? "prbc" : "prbs") + '" transform="translate(' + f(x + Math.sin(z * 2.4 + n) * 34 * kk) + ' ' + f(yy - Math.sin(kk * 3.14) * 44 * q + kk * 16) + ') rotate(' + f(z * 47 + kk * 200) + ') scale(' + f(.62 * q) + ')"/>'; } });
    var bl = [], kb = sm(.15, .7, shed); for (i = 0; i <= 26; i++) bl.push([X0 + W * i / 26, Y0 - 4 - kb * (9 + 6 * Math.sin(i * 1.1 + t) + 5 * rnd(i))]); var bd = P.poly(bl.concat([[X1, Y0 + 7], [X0, Y0 + 7]])); out += fil(bd, "url(#prBlood)", ' opacity=".9"') + pth(P.poly(bl, true), "#ff9d8c", 1.6, ' opacity=".9"') + open + pcs + sheen + frame; }
  return at(o.x || 0, o.y || 0, o.s || 1, out); }

/* the wound from close up: a ragged tear across the velvet, the layers in its wall, gland wells and curled arteries cut open, blood that pools
   and spills over the lower lip. o: x y s, open 0..1, heal 0..1 (a new skin over it, no scar), w h */
function wound(o) { o = o || {}; var t = P.now(), op = o.open == null ? 1 : o.open, s = "", i, j, x, y, W = o.w || 700, H = o.h || 900, bg = "M" + (-W / 2) + " " + (-H / 2) + "h" + W + "v" + H + "h" + (-W) + "Z", beat = .5 + .5 * Math.sin(t * 7.2);
  // the velvet: soft folds, gland mouths, fine vessels, wet lights
  var fold = "", pit = "", ph = "", pd = ""; s += fil(bg, "#dc746d"); for (i = 0; i < 15; i++) { var p = []; for (j = 0; j <= 12; j++) { x = -W / 2 + W * j / 12; y = -H / 2 + 10 + i * H / 14 + Math.sin(j * .8 + i * 2.3) * 16 + Math.sin(j * 1.9 + i) * 7; var pu = Math.exp(-(x * x / 90000 + y * y / 26000)); y += (y < 0 ? -1 : 1) * pu * 34 * op; p.push([x, y]); } fold += CR(p, false); }
  s += pth(fold, "#9c3437", 22, ' opacity=".26" filter="url(#prSoft)"') + pth(fold, "#f9bcb0", 13, ' opacity=".5" transform="translate(0 -17)" filter="url(#prSoft)"') + pth(fold, "#fff0ea", 2.2, ' opacity=".55" transform="translate(0 -20)"') + pth(fold, "#8a2a2e", 1.6, ' opacity=".5"');
  for (i = 0; i < 520; i++) { x = (rnd(i * 1.9) - .5) * W; y = (rnd(i * 3.7) - .5) * H; var r = 2.6 + rnd(i * 2.7) * 3.2, m = Math.sin(x * .02 + 2) * Math.cos(y * .023); if (m < -.35) continue; pit += "M" + f(x - r) + " " + f(y) + "a" + f(r) + " " + f(r * .68) + " 0 1 0 " + f(2 * r) + " 0a" + f(r) + " " + f(r * .68) + " 0 1 0 " + f(-2 * r) + " 0"; ph += "M" + f(x - r - 1) + " " + f(y + 1) + "q" + f(r + 1) + " " + f(r * 1.4) + " " + f(2 * r + 2) + " 0"; pd += "M" + f(x - r) + " " + f(y - 1) + "q" + f(r) + " " + f(-r * 1.3) + " " + f(2 * r) + " 0"; }
  s += fil(pit, "#64161a") + pth(ph, "#ffe0d8", 1.6, ' opacity=".9"') + pth(pd, "#8e2c30", 1.3, ' opacity=".7"');
  var net = "", n2 = ""; for (i = 0; i < 46; i++) { var a = [(rnd(i * 5.9) - .5) * W, (rnd(i * 8.3) - .5) * H], q = [a], an = rnd(i * 2.1) * 6.28; for (j = 0; j < 9; j++) { an += (rnd(i * 11 + j) - .5) * 1.1; a = [a[0] + Math.cos(an) * 19, a[1] + Math.sin(an) * 15]; q.push(a); if (j === 4) n2 += CR([a, [a[0] + 12, a[1] - 12], [a[0] + 30, a[1] - 16]], false); } net += CR(q, false); } s += pth(net, "#a81c1c", 2.3, ' opacity=".55"') + pth(n2, "#a81c1c", 1.3, ' opacity=".55"') + pth(net, "#ff9c8c", .8, ' opacity=".6" transform="translate(-1 -1)"');
  // ragged outline at depth k: the deeper rings sink down the picture, so the upper wall shows
  var ring = function (k, sd, M) { M = M || 96; var q = []; for (var z = 0; z < M; z++) { var a = z / M * 6.2832, c = Math.cos(a), sn = Math.sin(a), rr = 1 + .1 * Math.sin(a * 3 + 1.1) + .07 * Math.sin(a * 5 + 2) + .045 * Math.sin(a * 11 + sd) + .03 * Math.sin(a * 19 + sd * 2) + (rnd(z * 2.7 + sd) - .5) * .05 + .3 * Math.exp(-Math.pow((Math.abs(c) - 1) / .03, 2)); q.push([c * 214 * rr * lerp(k, 1, .12 * (1 - k)), sn * 168 * rr * k * op + (1 - k) * 46 * op]); } return q; };
  if (op > .02) { var o0 = ring(1.13, 0), d0 = CR(o0, true); s += '<path d="' + CR(ring(1.28, 0), true) + '" fill="#7c1f22" opacity=".55" filter="url(#prSh)"/>' + fil(d0, "#f6b5a8", ' stroke="#8a2a2e" stroke-width="2"') + '<path d="' + d0 + '" fill="#000" filter="url(#khsol)"/>';                               // the swollen lip
    var lipL = ""; for (i = 0; i < 96; i += 2) { var e = o0[i], v = ring(1, 3)[i]; lipL += "M" + f(lerp(e[0], v[0], .15)) + " " + f(lerp(e[1], v[1], .15)) + "L" + f(v[0]) + " " + f(v[1]); } s += pth(lipL, "#c4605c", 2, ' opacity=".6"');
    // the wall: skin of cells, pink stroma with cut glands, deep red, floor
    var LV = [[1, "#e98d84", 3], [.9, "#d9655e", 3], [.77, "#b93a36", 6], [.62, "#8f1d1f", 9], [.5, "#6a0f13", 12]], R = LV.map(function (l) { return ring(l[0], l[2]); });
    LV.forEach(function (l, n) { var d = CR(R[n], true); s += '<path d="' + d + '" fill="' + l[1] + '" stroke="#4a0a0d" stroke-width="' + (n ? 1.4 : 2.4) + '"/>'; if (n < 4) { var a1 = "", a2 = ""; for (i = 0; i < 96; i++) { var A = R[n][i], B = R[n + 1][i], h = "M" + f(A[0]) + " " + f(A[1]) + "Q" + f(lerp(A[0], B[0], .5) + Math.sin(i * 2) * 5) + " " + f(lerp(A[1], B[1], .5)) + " " + f(lerp(A[0], B[0], .9)) + " " + f(lerp(A[1], B[1], .9)); if (i % 2) a1 += h; else a2 += h; } s += pth(a1, "#4a0a0d", 2.4, ' opacity=".4"') + pth(a2, "#ffc9bd", 1.5, ' opacity=".5"'); } s += '<path d="' + d + '" fill="#000" filter="url(#khsol)" opacity=".75"/>'; });
    var skin = R[0].slice(50, 95); s += cells(P.smooth(skin, 74, 3), 13 * op, 1, { seed: 5, c: "#efa7ad" });
    // cut gland wells in the upper wall
    [[-150, -84, 13], [-84, -112, 16], [-20, -122, 14], [52, -118, 17], [122, -98, 13], [168, -58, 11]].forEach(function (v, n) { var c = []; for (i = 0; i <= 22; i++) { var aa = i / 22 * 6.2832; c.push([v[0] + Math.cos(aa) * v[2] * 1.05, v[1] * op + Math.sin(aa) * v[2] * .8 * op]); } s += cells(c, 7, -1, { seed: n * 3, c: "#eaa0a8" }) + fil(P.poly(c), "#5a1218", ' stroke="#7d3445" stroke-width="1"'); });
    var fd = CR(R[4], true), fl = ""; for (i = 0; i < 60; i++) { x = (rnd(i * 7.7) - .5) * 300; y = (rnd(i * 4.9) - .4) * 150 * op; fl += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(7 + rnd(i) * 12) + '" ry="' + f(4 + rnd(i * 2) * 7) + '" fill="' + (i % 3 ? "#8f1719" : "#c23a33") + '" opacity=".75"/><path d="M' + f(x - 6) + " " + f(y - 4) + 'q6 -4 12 0" stroke="#ffc4b8" stroke-width="1.6" fill="none" opacity=".7"/>'; } s += clip(fd, fil(fd, "url(#prRaw)") + fl);
    // threads that still hold across the gap, sagging
    var th = "", tk = ""; [[50, 66, 60], [54, 78, 74], [60, 90, 62], [69, 94, 58], [76, 92, 40], [57, 70, 34]].forEach(function (v, n) { var A = R[1][v[0] % 96], B = R[1][v[1] % 96], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + v[2]; var d = CR([A, [lerp(A[0], mx, .55), lerp(A[1], my, .72)], [mx, my], [lerp(B[0], mx, .55), lerp(B[1], my, .72)], B], false); if (n % 3) th += d; else tk += d; }); s += pth(th + tk, "#2e0608", 4, ' opacity=".4" transform="translate(2 5)"') + pth(tk, "#d98a80", 5) + pth(tk, "#ffd9cd", 1.6, ' transform="translate(0 -1)"') + pth(th, "#f3b9aa", 2.2) + pth(th, "#fff0ea", .8, ' transform="translate(0 -.8)"');
    // the curled arteries, torn: each one throws its cells with the pulse
    [[-128, -26, -38, 1], [-46, -58, -12, 1.12], [44, -54, 14, 1.16], [130, -22, 40, 1]].forEach(function (v, n) { var c = spiral(0, 74, 0, 17, 2.5, 11, { ph: n * 1.3 }); s += at(v[0], v[1] * op, v[3] * Math.min(1, op * 1.1), c.svg + '<ellipse cx="' + f(c.tip[0]) + '" cy="' + f(c.tip[1] - 4) + '" rx="14" ry="9" fill="#f0675a" stroke="#3c0709" stroke-width="1.8"/><path d="M' + f(c.tip[0] - 10) + " " + f(c.tip[1] - 8) + 'q10 -7 20 0" stroke="#ffe0d8" stroke-width="2" fill="none"/><ellipse cx="' + f(c.tip[0]) + '" cy="' + f(c.tip[1] - 3) + '" rx="8.6" ry="5" fill="#3c0709"/>', v[2]);
      for (var z = 0; z < 15; z++) { var k = (t * .6 + z / 15 + n * .17) % 1, dir = (v[2] - 90 + (rnd(z + n * 9) - .5) * 54) / 57.3, dd = Math.pow(k, .7) * (64 + 50 * rnd(z * 3)) * (.85 + .3 * beat), xx = v[0] + Math.cos(dir) * dd, yy = v[1] * op + Math.sin(dir) * dd * op + k * k * 116 * op; s += '<use href="#' + (z % 4 ? "prbc" : "prbs") + '" transform="translate(' + f(xx) + ' ' + f(yy) + ') rotate(' + f(z * 60 + k * 220) + ') scale(' + f((.72 + .55 * rnd(z * 5)) * Math.min(1, op * 1.2) * (1 - .25 * k)) + ')"/>'; } });
    // the pool: it fills the low side of the tear, clings to the wall, and finds three ways over the lip
    var IN = ring(.93, 3), pl = [], lv = 52; for (i = 0; i <= 14; i++) { x = lerp(-222, 222, i / 14); pl.push([x, (lv + Math.sin(i * 1.7 + t * 1.6) * 3.4 - Math.pow(Math.abs(x) / 222, 4) * 16) * op]); }
    var pd2 = P.poly(P.smooth(pl, 60, 4).concat([[260, 260], [-260, 260]])); 
    var drip = function (x0, w, len, b, sd) { var y0 = 118 * op, L = len * op, wv = Math.sin(t * 1.1 + sd) * 5 * op, d = "M" + f(x0 - w * 2.6) + " " + f(y0 - 22) + "C" + f(x0 - w * 1.5) + " " + f(y0 + 16) + " " + f(x0 - w) + " " + f(y0 + L * .3) + " " + f(x0 - w * .8) + " " + f(y0 + L * .6) + "C" + f(x0 - w * .8) + " " + f(y0 + L * .8) + " " + f(x0 - b) + " " + f(y0 + L * .86 + wv) + " " + f(x0 - b) + " " + f(y0 + L + wv) + "A" + f(b) + " " + f(b) + " 0 0 0 " + f(x0 + b) + " " + f(y0 + L + wv) + "C" + f(x0 + b) + " " + f(y0 + L * .86 + wv) + " " + f(x0 + w * .8) + " " + f(y0 + L * .8) + " " + f(x0 + w * .8) + " " + f(y0 + L * .6) + "C" + f(x0 + w) + " " + f(y0 + L * .3) + " " + f(x0 + w * 1.7) + " " + f(y0 + 16) + " " + f(x0 + w * 2.8) + " " + f(y0 - 24) + "Z";
      return '<path d="' + d + '" fill="#3c0709" opacity=".5" transform="translate(7 9)" filter="url(#prSoft)"/>' + fil(d, "url(#prBlood)", ' stroke="#4a0a0d" stroke-width="1.8"') + pth("M" + f(x0 - w * .42) + " " + f(y0 + 8) + "Q" + f(x0 - w * .5) + " " + f(y0 + L * .5) + " " + f(x0 - w * .36) + " " + f(y0 + L * .72), "#ff9d8c", w * .32, ' opacity=".7"') + '<ellipse cx="' + f(x0 - b * .36) + '" cy="' + f(y0 + L * .97 + wv) + '" rx="' + f(b * .24) + '" ry="' + f(b * .42) + '" fill="#fff" opacity=".85"/><path d="M' + f(x0 + b * .1) + " " + f(y0 + L + b * .74 + wv) + "Q" + f(x0 + b * .7) + " " + f(y0 + L + b * .6 + wv) + " " + f(x0 + b * .74) + " " + f(y0 + L + wv) + '" stroke="#ff8d7d" stroke-width="2.4" fill="none" opacity=".8"/>'; };
    if (op > .15) s += drip(-104, 15, 150, 21, 1) + drip(18, 20, 246, 27, 2) + drip(122, 13, 104, 18, 3) + drip(-36, 8, 78, 12, 4);
    var pid = P.uid(); s += '<clipPath id="' + pid + '"><path d="' + CR(IN, true) + '"/></clipPath><g clip-path="url(#' + pid + ')">' + fil(pd2, "url(#prBlood)") + pth(CR(pl, false), "#5a0b0e", 3) + pth(CR(pl.map(function (q) { return [q[0], q[1] + 7]; }), false), "#ff8f7f", 6, ' opacity=".55"') + pth(CR(pl.map(function (q) { return [q[0], q[1] + 4]; }), false), "#fff", 2, ' opacity=".9"') + '</g>';
    for (i = 0; i < 34; i++) { x = (rnd(i * 6.7) - .5) * 330; y = (70 + rnd(i * 3.1) * 54 * (1 - Math.pow(Math.abs(x) / 200, 2) * .7)) * op + Math.sin(t * 1.3 + i) * 3; s += '<use href="#' + (i % 3 ? "prbc" : "prbs") + '" transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(i * 40 + t * 14) + ') scale(' + f((.62 + rnd(i) * .5) * Math.min(1, op * 1.2)) + ')"/>'; } }
  if (o.heal) { for (i = 0; i < 9; i++) s += '<ellipse cx="' + f((rnd(i * 3) - .5) * 420) + '" cy="' + f((rnd(i * 7) - .5) * 420) + '" rx="' + f(24 + rnd(i) * 40) + '" ry="' + f(7 + rnd(i * 2) * 9) + '" fill="#fff" opacity="' + f(.34 * o.heal) + '" filter="url(#prSoft)" transform="rotate(-14)"/>'; }
  s += fil(bg, "url(#prVig)", ' opacity="' + f(1 - .55 * (o.heal || 0)) + '"'); return at(o.x || 0, o.y || 0, o.s || 1, s); }

PR.cells = cells; PR.spiral = spiral; PR.block = block; PR.wound = wound;
})();
