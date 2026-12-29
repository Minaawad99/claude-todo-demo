/* «شعر المناخير» — the hook's face, close up: a man pulling a nose hair with steel tweezers. Every part sits where it was measured on a real
   photo (refs/SOURCES.md, photo A: a man with a worried forehead, open mouth and tweezers in his nostril), in that photo's pixels; the man himself
   is ours (black hair, darker skin, stubble). Strand by strand hair, brows and lashes, pores, forehead folds with a lit lower edge, wet eyes.
   NH.face(x, y, s, o): o.pull 0..1 (the hand draws the hair out, the nostril's edge follows), o.open [left, right] eye, o.look, o.tear 0..1, o.red 0..1,
   o.knit 0..1 (brows drop and knot), o.jaw 0..1 (mouth open), o.hand false = no hand */
var NH = (function () {
var K = KH, f = K.f, rnd = K.rnd, CR = K.CR, line = K.line, solid = K.solid, shape = K.shape, G = K.G, place = function (x, y, s, inner, rot) { return '<g transform="translate(' + (+x).toFixed(2) + ' ' + (+y).toFixed(2) + ')' + (rot ? ' rotate(' + (+rot).toFixed(2) + ')' : '') + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }, clipTo = K.clipTo, vol = K.vol, INK = "#2a2016";
function lerp(a, b, k) { return a + (b - a) * k; } function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
var CID = 0; function clipD(d, inner) { var id = "nhc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + "</g>"; }
// a smooth curve through points, sampled n steps per segment; a point at u (0..1) along a polyline
function sample(p, n) { var o = [], m = p.length - 1; for (var i = 0; i < m; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(m, i + 2)]; for (var j = 0; j < n; j++) { var t = j / n, t2 = t * t, t3 = t2 * t; o.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]); } } o.push(p[m].slice()); return o; }
function along(p, u) { var n = p.length - 1, q = clamp(u) * n, i = Math.min(n - 1, Math.floor(q)), k = q - i; return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
var SK = { l: "#f3cfae", m: "#dda780", d: "#b97b55", dd: "#8a5236", r: "#c95f4b", lip: "#c4665c", lipd: "#8f3f3a", lipl: "#e59a8c", hair: "#1d1512", hair2: "#3a2a22" };
var bl = function (id, n) { return '<filter id="' + id + '" filterUnits="userSpaceOnUse" x="-1500" y="-1500" width="3000" height="3000"><feGaussianBlur stdDeviation="' + n + '"/></filter>'; };
var DEFS = "<defs>" + bl("nhb1", 1) + bl("nhb2", 2.2) + bl("nhb4", 4.5) + bl("nhb8", 9) +
  '<linearGradient id="nhSkin" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#eec39f"/><stop offset=".4" stop-color="#e0ad86"/><stop offset="1" stop-color="#cc9068"/></linearGradient>' +
  '<linearGradient id="nhHand" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#f0c6a4"/><stop offset=".5" stop-color="#dca57f"/><stop offset="1" stop-color="#b87a55"/></linearGradient>' +
  '<linearGradient id="nhSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5f6870"/><stop offset=".25" stop-color="#e9edef"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".62" stop-color="#9aa3aa"/><stop offset="1" stop-color="#4c545b"/></linearGradient>' +
  '<linearGradient id="nhNail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe6da"/><stop offset=".6" stop-color="#eab9a4"/><stop offset="1" stop-color="#cf917a"/></linearGradient>' +
  '<radialGradient id="nhIris" cx=".5" cy=".5" r=".5"><stop offset=".2" stop-color="#a9713c"/><stop offset=".6" stop-color="#6d3f1f"/><stop offset=".9" stop-color="#3b1f0f"/><stop offset="1" stop-color="#1c0e07"/></radialGradient>' +
  '<radialGradient id="nhHole" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#160806"/><stop offset=".6" stop-color="#3a1510"/><stop offset="1" stop-color="#8a4034"/></radialGradient>' +
  '<linearGradient id="nhTear" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#dff0f7" stop-opacity=".45"/><stop offset="1" stop-color="#7aa9c0" stop-opacity=".75"/></linearGradient>' +
  "</defs>";
// soft strokes and patches: the modelling of the skin
function so(p, c, w, op, b) { return '<path d="' + CR(p, false) + '" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + op + '" filter="url(#nhb' + (b || 2) + ')"/>'; }
function pa(p, c, op, b) { return '<path d="' + CR(p, true) + '" fill="' + c + '" opacity="' + op + '" filter="url(#nhb' + (b || 4) + ')"/>'; }
function sh(p, dx, dy) { return p.map(function (q) { return [q[0] + dx, q[1] + dy]; }); }
// a line that swells in the middle and dies out at both ends, as a real crease does
function taper(p, col, w, op) { var S = sample(p, 6), n = S.length, A = [], B = []; for (var i = 0; i < n; i++) { var a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = w * .5 * Math.pow(Math.sin(Math.PI * (i + .15) / (n - .7)), .6); A.push([S[i][0] - dy / l * h, S[i][1] + dx / l * h]); B.unshift([S[i][0] + dy / l * h, S[i][1] - dx / l * h]); }
  return '<path d="M' + A.concat(B).map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L") + 'Z" fill="' + col + '" opacity="' + f(op == null ? 1 : op) + '"/>'; }
function st(c, op, b) { return '<g opacity="' + op + '" filter="url(#nhb' + b + ')">' + c + "</g>"; }
// a fold in the skin: a soft shadow over the line, the line itself, a lit ridge under it
function fold(p, w, k) { k = k == null ? 1 : k; return st(taper(sh(p, 0, -w * .55), SK.dd, w * 1.9), f(.42 * k), 1) + st(taper(sh(p, 0, w * 1.2), "#fff0dc", w * 1.8), f(.62 * k), 1) + taper(p, "#6d3823", w * .5, .9 * k); }
// inside a closed outline? (ray casting on the sampled curve)
function inside(P, x, y) { for (var i = 0, j = P.length - 1, c = false; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
function hairs(d, col, w, op) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
var cacheS = {}; function cache(k, fn) { return cacheS[k] || (cacheS[k] = fn()); }
// pores: a dark dot with a lit rim under it, inside an outline
function pores(P, box, n, seed, r, op) { var a = "", b = ""; for (var i = 0; i < n; i++) { var x = lerp(box[0], box[2], rnd(seed + i * 3.7)), y = lerp(box[1], box[3], rnd(seed + 50 + i * 5.3)); if (!inside(P, x, y)) continue; var q = r * (.6 + rnd(i) * .8);
    a += "M" + f(x) + " " + f(y) + "h.01"; b += "M" + f(x + q * .5) + " " + f(y + q * .8) + "h.01"; }
  return '<path d="' + b + '" stroke="#fff1df" stroke-width="' + r * 1.3 + '" stroke-linecap="round" opacity="' + op * .55 + '"/><path d="' + a + '" stroke="#7d4830" stroke-width="' + r * 1.25 + '" stroke-linecap="round" opacity="' + op + '"/>'; }
// stubble: short bristles of three tones, combed by dir(x, y)
function stubble(P, box, n, seed, L, dir, w) { var d = ["", "", ""]; for (var i = 0; i < n; i++) { var x = lerp(box[0], box[2], rnd(seed + i * 2.9)), y = lerp(box[1], box[3], rnd(seed + 90 + i * 4.1)); if (!inside(P, x, y)) continue; var a = dir(x, y) + (rnd(i * 7 + seed) - .5) * .9, l = L * (.5 + rnd(i * 5 + seed));
    d[i % 3] += "M" + f(x) + " " + f(y) + "q" + f(Math.cos(a) * l * .5 + 1 * (rnd(i) - .5)) + " " + f(Math.sin(a) * l * .5) + " " + f(Math.cos(a + .25) * l) + " " + f(Math.sin(a + .25) * l); }
  return hairs(d[0], "#1c1410", w) + hairs(d[1], "#3b291f", w * .9, .95) + hairs(d[2], "#6b4c39", w * .75, .9); }
// a mass of hair between two edge curves (root edge and tip edge), n strands of five tones with a sheen
function mass(A, B, n, seed, o) { o = o || {}; var SA = sample(A, 10), SB = sample(B, 10), C = o.cols || ["#0e0a08", "#19110e", "#251a15", "#33251d", "#47352a"], d = C.map(function () { return ""; }), hi = "";
  for (var i = 0; i < n; i++) { var u = rnd(seed + i * 1.7), v = clamp(u + (rnd(seed + i * 9) - .5) * (o.mix || .06)), p = along(SA, u), q = along(SB, v), len = .55 + .45 * Math.pow(rnd(seed + i * 3), .5), e = [lerp(p[0], q[0], len), lerp(p[1], q[1], len)], st = rnd(seed + i * 11) * (o.start == null ? .5 : o.start), a = [lerp(p[0], q[0], st), lerp(p[1], q[1], st)];
    var bx = (o.bow || [0, 0])[0] * (.7 + rnd(i) * .6), by = (o.bow || [0, 0])[1] * (.7 + rnd(i) * .6), s = "M" + f(a[0]) + " " + f(a[1]) + "Q" + f((a[0] + e[0]) / 2 + bx) + " " + f((a[1] + e[1]) / 2 + by) + " " + f(e[0]) + " " + f(e[1]);
    var tone = Math.floor(rnd(seed + i * 13) * C.length); d[tone] += s; if (o.shine && rnd(i * 19 + seed) < .25 && u > o.shine[0] && u < o.shine[1]) hi += s; }
  return d.map(function (x, i) { return hairs(x, C[i], (o.w || 1) * (1.15 - i * .1)); }).join("") + (hi ? hairs(hi, "#8d6f58", (o.w || 1) * .55, .5) : ""); }

// ── an eye of the face: lid opening from its corners, iris, wet rim, lashes ── c = {in, up, lo, crease} in photo pixels
function eye(c, k, look, red, seed, t) {
  var LOs = c.lo, UP = c.up.map(function (p, i) { var u = i / (c.up.length - 1), q = along(LOs, u); return [p[0], lerp(q[1] - .5, p[1], k)]; }), O = UP.concat(LOs.slice(1, -1).reverse()), ix = c.iris[0] + look[0] * 5, iy = c.iris[1] + look[1] * 3 + 6.5 * Math.max(0, .75 - k), R = c.r, b = "", i, out = "";
  // the lid between the crease and the lashes
  out += pa(c.crease.concat(UP.slice().reverse()), "#c98a68", .9, 1) + so(sh(c.crease, 0, 3), "#ffe3c9", 2.4, .55 * k, 1) + so(UP.map(function (p) { return [p[0], p[1] - 2]; }), "#8a4a36", 2.6, .55, 1);
  b += '<rect x="' + (ix - 60) + '" y="' + (iy - 40) + '" width="120" height="80" fill="#f4ece4"/>' + (red ? '<rect x="' + (ix - 60) + '" y="' + (iy - 40) + '" width="120" height="80" fill="#e0574a" opacity="' + f(.2 * red) + '"/>' : "");
  for (i = 0; i < 16; i++) { var sd = i % 2 ? 1 : -1, e = sd < 0 ? O[0] : UP[UP.length - 1], x = e[0], y = e[1] + (rnd(seed + i) - .4) * 10, d = "M" + f(x) + " " + f(y); for (var j = 0; j < 4; j++) { x -= sd * (2.2 + rnd(seed + i * 5 + j) * 2.2); y += (rnd(seed + i * 7 + j) - .5) * 3; d += " L" + f(x) + " " + f(y); } b += hairs(d, "#c23b32", .45, .35 + .5 * (red || 0)); }
  b += '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + R + '" fill="url(#nhIris)" stroke="#180c06" stroke-width="1"/>'; var fi = "", fj = "";
  for (i = 0; i < 54; i++) { var a = i / 54 * 6.283, r1 = R * (.42 + rnd(i) * .1), r2 = R * (.95 - rnd(i * 3) * .25), s = "M" + f(ix + Math.cos(a) * r1) + " " + f(iy + Math.sin(a) * r1) + "L" + f(ix + Math.cos(a + .06) * r2) + " " + f(iy + Math.sin(a + .06) * r2); if (i % 3) fi += s; else fj += s; }
  b += hairs(fi, "#d09a5c", .3, .7) + hairs(fj, "#2a1408", .35, .8) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(R * .4) + '" fill="#0c0706"/>';
  b += '<path d="' + CR(sh(UP, 0, 2.2), false) + '" stroke="#2b1610" stroke-width="6" fill="none" opacity=".5" filter="url(#nhb1)"/>';
  b += '<rect x="' + f(ix + R * .1) + '" y="' + f(iy - R * .62) + '" width="' + f(R * .42) + '" height="' + f(R * .36) + '" rx="1" fill="#fff" opacity=".96" transform="rotate(-10 ' + f(ix) + " " + f(iy) + ')"/><circle cx="' + f(ix - R * .35) + '" cy="' + f(iy + R * .4) + '" r="' + f(R * .11) + '" fill="#fff" opacity=".8"/>';
  // the tear film gathering along the lower lid
  var film = LOs.slice(1, -1); b += line(sh(film, 0, -1.4), "#eaf6fb", 2.4 + 1.4 * red, ' opacity="' + f(.35 + .55 * red) + '"') + line(sh(film, 0, -2.6 - red), "#fff", .7, ' opacity=".95"');
  var car = c.inn; b += '<ellipse cx="' + car[0] + '" cy="' + car[1] + '" rx="3.4" ry="2.4" fill="#d8786e" stroke="#8a3a34" stroke-width=".5"/><circle cx="' + (car[0] - .8) + '" cy="' + (car[1] - .8) + '" r=".7" fill="#fff"/>';
  out += clipTo(O, b) + line(sh(LOs, 0, .9), "#d98a80", 1.7) + line(sh(LOs, 0, 1.9), "#8a4438", .5, ' opacity=".8"') + line(UP, "#160d0a", 1.9) + line(c.crease, "#4d271a", 1, ' opacity=".9"');
  // lashes: upper long and curved, lower short
  var S = sample(UP, 8), Lw = sample(LOs, 8), dU = "", dL = ""; for (i = 0; i < 44; i++) { var u = .05 + i / 44 * .92, p = along(S, u), sg = c.side, w = (u - .5) * 1.7, L = (5 + 3.2 * Math.abs(w)) * (.75 + rnd(seed + i) * .5), an = -1.57 + w * .9 + (rnd(seed + i * 3) - .5) * .35, dn = lerp(1.2, an, clamp(k * 1.6));
    dU += "M" + f(p[0]) + " " + f(p[1]) + "q" + f(Math.cos(dn) * L * .4 + w) + " " + f(Math.sin(dn) * L * .3) + " " + f(Math.cos(dn) * L) + " " + f(Math.sin(dn) * L); }
  for (i = 0; i < 24; i++) { u = .1 + i / 24 * .8; p = along(Lw, u); w = (u - .5) * 1.4; L = 2.6 + rnd(seed + i * 9) * 2; dL += "M" + f(p[0]) + " " + f(p[1] + 1.6) + "q" + f(w) + " " + f(L * .5) + " " + f(w * 2.4) + " " + f(L); }
  return out + hairs(dU, "#120b08", .75) + hairs(dL, "#241711", .5, .85); }

// ── the tweezers alone, tip at 0,0, pointing up; the two arms open below; gap 0 closed ──
function tweezers(x, y, s, rot, o) { o = o || {}; var g = o.gap || 0, out = "", L = o.len || 150;
  [-1, 1].forEach(function (d) { var A = [[d * .2 + d * g, 0], [d * 2.2 + d * g, 4], [d * 3.4 + d * g, 16], [d * 5.6, 46], [d * 8.4, 84], [d * 7, L - 14], [d * 4, L], [d * 1.2, L - 12], [d * 3, 84], [d * 1.8, 46], [d * .9 + d * g, 16]];
    out += '<path d="' + CR(A, true, .8) + '" fill="url(#nhSteel)" stroke="' + INK + '" stroke-width="1"/>' + line([[d * 2.2 + d * g, 10], [d * 4.6, 46], [d * 6.6, 84], [d * 5.6, L - 18]], "#fff", .9, ' opacity=".85"');
    for (var i = 0; i < 7; i++) out += '<path d="M' + f(d * 4.4) + " " + (56 + i * 3.4) + "l" + f(d * 3.2) + ' 1.2" stroke="#3f474d" stroke-width=".7"/>'; });
  for (var i = 0; i < 4; i++) out += '<path d="M' + f(-2 - g) + " " + f(1.6 + i * 1.5) + "h" + f(4 + 2 * g) + '" stroke="#3f474d" stroke-width=".35" opacity=".7"/>';
  return place(x, y, s, out, rot); }

function drop(x, y, s, o) { return place(x, y, s, '<path d="M0 -9 C-2 -5 -5 0 -5 4 A5 5.4 0 0 0 5 4 C5 0 2 -5 0 -9Z" fill="url(#nhTear)" stroke="#4f7f97" stroke-width=".6"/><path d="M-2.6 2 q-.6 3 1.6 4.6" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="1.8" cy="-.8" r=".9" fill="#fff"/>', o); }

function face(x, y, s, o) { o = o || {}; var t = now(), pull = o.pull || 0, red = o.red == null ? .7 : o.red, kn = o.knit || 0, cm = o.calm || 0, jaw = o.jaw == null ? 1 : o.jaw, op = o.open || [.75, 1], look = o.look || [0, 0], out = "", i;
  var F = [[104, 112], [101, 135], [103, 160], [108, 190], [113, 220], [117, 255], [121, 285], [129, 306], [141, 330], [152, 352], [166, 384], [180, 409], [196, 425], [214, 433], [230, 433], [248, 428], [266, 418], [286, 400], [301, 377], [309, 352], [313, 322], [315, 290], [316, 258], [315, 228], [312, 196], [306, 164], [296, 130], [282, 100], [240, 82], [170, 82], [125, 92]];
  var FP = sample(F.concat([F[0]]), 4);
  // neck and shirt
  out += '<path d="M176 380 L40 430 V470 H372 V372 C350 360 330 350 322 330 L314 270Z" fill="#c98d66" stroke="' + INK + '" stroke-width="1.1"/>';
  out += clipD("M176 380 L40 430 V470 H372 V372 C350 360 330 350 322 330 L314 270Z", so([[180, 415], [215, 446], [262, 434], [306, 390], [320, 330]], "#5a2c1a", 34, .62, 4) + so([[300, 400], [285, 440], [270, 470]], "#6d3a24", 9, .5, 2) + so([[318, 380], [308, 430], [300, 470]], "#f0c39c", 8, .6, 2) + so([[330, 350], [350, 372], [372, 380]], "#f3c9a4", 9, .55, 2) +
    cache("nk", function () { return stubble([[180, 400], [320, 330], [330, 380], [300, 440], [190, 460]], [180, 380, 325, 455], 900, 700, 2.4, function () { return 1.9; }, .36); }));
  // the shirt's collar
  out += '<path d="M40 440 C90 430 130 440 168 452 C214 462 262 460 306 444 C332 435 352 412 372 404 V480 H40Z" fill="#4f7aa0" stroke="' + INK + '" stroke-width="1.2"/><path d="M150 458 C200 472 262 470 310 453 C334 444 354 422 372 413" stroke="#2f4f6c" stroke-width="1.6" fill="none"/><path d="M150 462 C200 477 262 475 312 457" stroke="#cfe0ec" stroke-width=".7" stroke-dasharray="3 2" fill="none"/>';
  // the far ear (left) and the near ear (right)
  var E1 = [[112, 208], [106, 212], [105, 226], [108, 242], [113, 256], [119, 262]]; out += shape(E1.concat([[120, 214]]), "#cf8d6b", 1) + so([[110, 218], [110, 236], [115, 250]], "#b2452f", 4, .7, 1);
  var E2 = [[312, 210], [318, 198], [328, 192], [338, 194], [345, 207], [347, 228], [343, 250], [335, 267], [324, 277], [313, 274]];
  out += shape(E2, "#dba17c", 1.2) + clipTo(E2, so([[322, 206], [334, 202], [339, 214], [338, 236], [330, 254]], "#8a3b28", 5, .75, 1) + so([[318, 236], [326, 224], [330, 212]], "#6f2c1c", 6, .75, 2) + so([[328, 197], [341, 204], [343, 226], [338, 248]], "#ffe2c8", 3.4, .85, 1) + pa([[318, 232], [326, 230], [328, 248], [322, 256], [317, 250]], "#5a2114", .7, 1) + so([[320, 262], [330, 262]], "#f6c9a8", 5, .7, 2)) +
    line([[322, 212], [331, 203], [338, 210], [338, 232], [331, 250]], "#6d3322", 1) + line([[320, 238], [327, 228], [327, 218]], "#6d3322", .9);
  // the face
  out += shape(F, "url(#nhSkin)", 0); var g = "";
  g += pa([[104, 128], [118, 122], [128, 150], [126, 196], [112, 204], [105, 170]], "#ffeedd", .75, 4) + pa([[276, 170], [296, 160], [309, 200], [314, 260], [306, 300], [290, 290], [284, 240]], "#ffe7d0", .62, 8) + pa([[120, 262], [140, 256], [150, 290], [140, 316], [124, 292]], "#ffe3cc", .5, 4);
  g += pa([[262, 90], [300, 96], [314, 170], [300, 196], [286, 150]], "#a7683f", .55, 8) + so([[312, 300], [309, 350], [292, 392], [250, 424], [214, 431]], "#7d4527", 22, .5, 8) + so([[124, 300], [146, 346], [172, 400]], "#8a4e30", 12, .5, 4);
  // sockets
  g += pa([[124, 214], [150, 202], [178, 206], [186, 228], [178, 244], [150, 214], [128, 226]], "#7e4229", .72, 4) + pa([[200, 200], [222, 204], [222, 222], [212, 236], [200, 232]], "#8a4a30", .66, 4) + pa([[206, 204], [240, 202], [272, 210], [270, 222], [240, 210], [214, 216]], "#a2603f", .5, 4);
  // red, tired skin round both eyes, on the nose tip and wings, cheeks
  g += pa([[130, 242], [152, 240], [172, 242], [168, 254], [146, 256]], "#c24a3a", .22 + .4 * red, 4) + pa([[218, 236], [242, 236], [262, 234], [256, 250], [232, 252]], "#c24a3a", .2 + .38 * red, 4) + pa([[182, 284], [198, 280], [216, 284], [224, 302], [204, 314], [180, 306]], "#cb4e3c", .22 + .36 * red, 4) + pa([[240, 262], [282, 256], [292, 290], [262, 306], [238, 290]], "#d0664c", .2 + .2 * red, 8) + pa([[128, 264], [160, 262], [168, 290], [144, 300]], "#d0664c", .18 + .2 * red, 8);
  // nose: the side planes, the ridge light, the wings
  g += so([[186, 206], [184, 232], [186, 262], [181, 288]], "#94532f", 7, .55, 2) + pa([[164, 252], [180, 246], [183, 270], [178, 294], [166, 282]], "#fff0e0", .8, 4) + so([[201, 214], [203, 240], [206, 262], [212, 282]], "#b06f4a", 9, .4, 4) + so([[193, 222], [194, 250], [195, 272], [195, 287]], "#fff8ee", 4.6, .92, 1) + pa([[189, 284], [198, 282], [202, 292], [195, 298], [188, 293]], "#fffaf2", .7, 2) + so([[218, 288], [224, 297], [223, 306]], "#ffe9d4", 3, .8, 1);
  g += so([[224, 288], [230, 300], [226, 313], [214, 316]], "#8a4a30", 4, .6, 2) + so([[176, 290], [173, 302], [175, 313]], "#8a4a30", 3.4, .55, 1) + pa([[182, 312], [204, 316], [222, 314], [214, 330], [196, 340], [188, 326]], "#8a4630", .6, 4);
  // cheek folds from the nose to the mouth's corners, the philtrum, the chin
  g += so([[229, 306], [240, 322], [249, 342], [254, 364], [252, 384]], "#7e4429", 6, .6, 2) + so([[236, 306], [247, 322], [256, 342], [261, 362]], "#ffe5cc", 6, .55, 2) + line([[230, 308], [240, 322], [248, 340], [252, 356]], "#6d3823", .9, ' opacity=".75"') + so([[172, 312], [164, 328], [158, 344]], "#7e4429", 5, .55, 2) + line([[172, 313], [165, 327], [160, 340]], "#6d3823", .8, ' opacity=".7"');
  g += so([[200, 320], [198, 332], [200, 342]], "#94553a", 4, .5, 1) + so([[207, 320], [207, 334], [209, 343]], "#ffdcc0", 3, .55, 1);
  var dj = (jaw - 1) * 26; // the lower lip and the chin rise as the mouth closes
  g += so([[196, 408 + dj * .8], [214, 413 + dj * .8], [232, 407 + dj * .8]], "#5f2f1c", 9, .75, 2) + pa([[198, 416], [216, 419], [234, 414], [230, 428], [206, 429]], "#f1c39d", .55, 2);
  // the forehead folds, measured; they deepen when the brows go up
  var fk = (1 - kn * .55) * (1 - cm * .8); [[[132, 146], [150, 146], [165, 152], [180, 155], [195, 150], [214, 138], [235, 138], [262, 139]], [[130, 159], [148, 158], [165, 162], [181, 167], [193, 163], [206, 152], [220, 147], [242, 150], [270, 150]], [[134, 172], [150, 168], [162, 170], [175, 176], [185, 178], [195, 172], [205, 162], [218, 157], [236, 160], [266, 161]], [[200, 179], [209, 169], [220, 165], [236, 169], [256, 171]], [[152, 176], [166, 178], [178, 184], [186, 188]], [[146, 134], [166, 140], [182, 143], [200, 135], [224, 127], [250, 128]]].forEach(function (p, i) { g += fold(sh(p, 0, kn * 5), i > 2 ? 2.4 : 3.2, (i > 4 ? .55 : i > 2 ? .8 : 1) * fk); });
  g += fold([[186, 200], [184, 190], [187, 180]], 2, (.5 + .5 * kn) * (1 - cm * .7)) + fold([[197, 200], [199, 190], [197, 181]], 2, (.5 + .5 * kn) * (1 - cm * .7));
  // under-eye folds and crow's feet
  [[[132, 246], [146, 250], [162, 248], [174, 240]], [[136, 254], [152, 259], [170, 254]], [[214, 240], [232, 246], [252, 243], [268, 235]], [[222, 250], [242, 255], [264, 248]]].forEach(function (p, i) { g += fold(p, 2, .5 + .3 * red); });
  [[[272, 226], [282, 221], [291, 219]], [[273, 232], [284, 232], [294, 234]], [[271, 238], [281, 243], [289, 250]], [[125, 242], [119, 246], [115, 252]], [[126, 237], [119, 237], [114, 240]]].forEach(function (p) { g += fold(p, 1.7, .75); });
  g += cache("pore", function () { return pores(FP, [104, 100, 314, 330], 1500, 3, .55, .34) + pores([[182, 262], [212, 262], [226, 306], [180, 308]], [178, 262, 228, 310], 200, 40, .62, .42); });
  // stubble: moustache, chin, jaw up to the ear; thinner on the cheek
  g += cache("stb", function () { var J = [[316, 262], [318, 330], [306, 380], [270, 424], [214, 440], [178, 412], [166, 384], [186, 396], [200, 410], [228, 408], [246, 390], [254, 366], [270, 356], [288, 330], [298, 290], [304, 262]];
    return pa(J, "#4a3024", .34, 4) + stubble(J, [160, 255, 320, 440], 7600, 11, 2.7, function (x, y) { return x > 285 ? 1.75 : 1.57 + (214 - x) / 220; }, .42) + pa([[186, 322], [212, 320], [236, 328], [250, 352], [226, 344], [204, 343], [188, 348]], "#4a3024", .3, 2) + stubble([[184, 322], [198, 318], [212, 320], [236, 326], [252, 354], [226, 345], [204, 344], [186, 350]], [182, 316, 254, 354], 1500, 31, 3.4, function (x) { return 1.57 + (204 - x) / 60; }, .44) + stubble([[232, 306], [300, 262], [290, 330], [254, 360]], [230, 262, 300, 360], 420, 55, 1.8, function () { return 1.7; }, .32) + stubble([[122, 288], [140, 296], [166, 330], [160, 380]], [120, 286, 170, 380], 900, 77, 2.5, function () { return 1.4; }, .4); });
  out += clipTo(F, g);
  if (jaw < .12) { // the mouth at rest: lips together, the corners a little up when calm
    var cu = -8 * cm, ML = [[178, 366 + cu], [188, 365.5 - cm * 1.5], [200, 364.5 + cm], [212, 367 + cm], [224, 364.5 + cm], [238, 365.5 - cm * 1.5], [250, 367 + cu]], U0 = [[178, 366 + cu], [190, 358], [203, 354], [212, 357], [222, 354], [236, 358], [250, 367 + cu]], L0 = [[250, 367 + cu], [240, 375], [226, 379], [212, 381], [198, 378], [186, 373], [178, 366 + cu]];
    out += so([[192, 390], [212, 394], [234, 389]], "#5f2f1c", 7, .42, 2) + shape(U0.concat(L0.slice(1, -1)), SK.lip, 0) + clipTo(U0.concat(L0.slice(1, -1)), pa(U0.concat(ML.slice().reverse()), "#8f3f3a", .5, 1) + so([[194, 377], [212, 380], [232, 376]], "#ffc9bc", 4, .8, 1) + (function () { var d = ""; for (var i = 0; i < 44; i++) { var p = along(ML, i / 43), q = along(L0.slice().reverse(), i / 43), r = along(U0, i / 43); d += "M" + f(p[0]) + " " + f(p[1]) + "L" + f(lerp(p[0], q[0], .8)) + " " + f(lerp(p[1], q[1], .8)) + "M" + f(p[0]) + " " + f(p[1]) + "L" + f(lerp(p[0], r[0], .75)) + " " + f(lerp(p[1], r[1], .75)); } return hairs(d, "#7d312d", .5, .45); })()) + line(ML, "#4d1b18", 1.6) + line(U0, "#7a3a2c", .8) + line(L0, "#7a3a2c", .8) + so([[174, 361 + cu], [176, 368 + cu], [180, 371 + cu]], "#5f2f1c", 3, .6, 1) + so([[254, 361 + cu], [252, 368 + cu], [248, 372 + cu]], "#5f2f1c", 3, .6, 1);
  } else {
  // mouth
  var UL = [[182, 364], [188, 354], [194, 349], [203, 346], [212, 348], [222, 347], [233, 352], [246, 365]], LL = [[246, 367], [241, 385 + dj], [230, 398 + dj], [215, 404 + dj], [200, 402 + dj], [190, 392 + dj], [183, 376 + dj * .5]], OPN = [[184, 366], [192, 359], [205, 358], [220, 357], [232, 361], [244, 366], [234, 374 + dj * .8], [225, 381 + dj], [212, 383 + dj], [202, 381 + dj], [195, 374 + dj * .8]];
  var LIP = UL.concat(LL), m = ""; out += shape(LIP, SK.lip, 0) + clipTo(LIP, so([[190, 352], [204, 350], [212, 352], [224, 350], [240, 360]], "#8f3f3a", 5, .6, 1) + so([[196, 394 + dj], [214, 398 + dj], [232, 390 + dj]], "#f6b7a8", 4, .75, 1) + (function () { var d = "", e = ""; for (var i = 0; i < 46; i++) { var u = i / 45, a = along(OPN.slice(5).concat([OPN[0]]), u), b = along(LL, u); d += "M" + f(a[0]) + " " + f(a[1]) + "L" + f(lerp(a[0], b[0], .85)) + " " + f(lerp(a[1], b[1], .85)); a = along(OPN.slice(0, 6), u); b = along(UL, u); e += "M" + f(a[0]) + " " + f(a[1]) + "L" + f(lerp(a[0], b[0], .8)) + " " + f(lerp(a[1], b[1], .8)); } return hairs(d, "#8f3f3a", .5, .5) + hairs(e, "#6f2c28", .5, .5); })() + so([[199, 389 + dj], [207, 392 + dj]], "#fff", 1.8, .9, 1) + so([[226, 389 + dj], [234, 380 + dj]], "#fff", 1.8, .85, 1));
  m += '<rect x="170" y="340" width="90" height="70" fill="#1a0605"/>' + pa([[196, 392 + dj], [204, 374 + dj], [218, 373 + dj], [230, 380 + dj], [226, 396 + dj]], "#a2433f", .95, 1) + so([[204, 379 + dj], [215, 377 + dj], [224, 380 + dj]], "#e08a80", 2.4, .7, 1);
  for (i = 0; i < 7; i++) { var tx = 194 + i * 6.4, tw = i === 2 || i === 3 ? 7.4 : 6.2, th = 6.6 - Math.abs(i - 2.7) * .8; m += '<path d="M' + f(tx) + " 354 v" + f(th) + " q" + f(tw / 2) + " 3 " + f(tw) + " 0 V354Z" + '" fill="#f4ecdc" stroke="#8d7a62" stroke-width=".5"/><path d="M' + f(tx + 1.4) + ' 357 v3" stroke="#fff" stroke-width="1"/>'; }
  out += clipTo(OPN, m + so(OPN.slice(0, 6), "#120302", 5, .7, 1)) + line(OPN.concat([OPN[0]]), "#4d1b18", .9) + line(UL, "#6d2f28", .9) + line(LL, "#7a3a2c", 1);
  }
  // eyes
  var eL = { up: [[130, 240], [136, 229], [145, 222], [155, 220], [165, 223], [172, 229], [177, 236]], lo: [[130, 240], [138, 240], [148, 240], [158, 240], [168, 239], [177, 236]], crease: [[126, 238], [132, 226], [141, 217], [152, 213], [165, 215], [176, 222], [184, 235]], iris: [153, 230], r: 8.6, inn: [174, 236], side: -1 },
      eR = { up: [[216, 231], [222, 223], [231, 216], [242, 213], [252, 215], [261, 221], [268, 231]], lo: [[216, 231], [224, 233], [234, 235], [245, 236], [257, 234], [268, 231]], crease: [[212, 226], [220, 214], [231, 207], [243, 205], [256, 209], [266, 218], [274, 230]], iris: [242, 224], r: 9.6, inn: [219, 231], side: 1 };
  out += eye(eL, op[0], look, red, 5, t) + eye(eR, op[1], look, red, 25, t);
  if (kn) { var sq = kn * (1 - Math.max(op[0], op[1])); if (sq > .05) out += [[[126, 244], [114, 238], [106, 236]], [[128, 249], [117, 251], [109, 256]], [[132, 253], [124, 261], [118, 270]], [[272, 238], [284, 233], [298, 230]], [[272, 243], [286, 245], [300, 249]], [[268, 248], [280, 257], [290, 267]], [[140, 226], [152, 221], [168, 226]], [[222, 219], [240, 215], [260, 221]], [[140, 250], [154, 254], [172, 248]], [[222, 247], [242, 251], [262, 246]]].map(function (p) { return fold(p, 2.6, .95 * sq); }).join("") + [[[178, 226], [190, 222], [203, 225]], [[179, 236], [191, 233], [205, 236]], [[181, 246], [192, 244], [206, 247]], [[172, 262], [180, 252], [184, 246]], [[222, 262], [213, 252], [208, 246]]].map(function (p) { return fold(p, 2.4, .9 * sq); }).join(""); }
  // brows, hair by hair (measured: the inner ends pulled up; knit drops and joins them)
  function brow(P, n, seed, dir) { var S = sample(P, 8), d = ["", "", ""]; for (var i = 0; i < n; i++) { var u = rnd(seed + i * 1.9), p = along(S, u), th = 6.2 * Math.sin(Math.pow(u, .7) * 2.9 + .15) + 1.4, v = (rnd(seed + i * 7) - .5) * 2, a = dir > 0 ? lerp(-1.25, .28, Math.pow(u, .5)) : lerp(-1.9, 2.75, Math.pow(u, .5)); if (dir < 0) a = Math.PI - lerp(-1.25, .5, Math.pow(u, .5)) * -1 - Math.PI * 0; var L = 6.5 + rnd(i * 3 + seed) * 4.5; var ax = dir * Math.cos(lerp(-1.25, .1, Math.pow(u, .5))), ay = Math.sin(lerp(-1.25, .1, Math.pow(u, .5))) - v * .25;
      if (dir < 0) ay += u * .55; else ay += u * .25; d[i % 3] += "M" + f(p[0]) + " " + f(p[1] + v * th) + "q" + f(ax * L * .5) + " " + f(ay * L * .5 - .6) + " " + f(ax * L) + " " + f(ay * L); }
    return so(P, "#3a241a", 8, .55, 2) + hairs(d[0], "#0f0a08", .95) + hairs(d[1], "#231712", .85) + hairs(d[2], "#4a352a", .7, .9); }
  out += brow([[176 + kn * 4, 199 + kn * 17 + cm * 6], [164 + kn * 2, 193 + kn * 13 + cm * 3], [152, 192 + kn * 8], [138, 199 + kn * 4 - cm * 2], [124, 207 + kn * 2 - cm * 2], [111, 217]], 460, 3, -1) + brow([[204 - kn * 3, 192 + kn * 18 + cm * 6], [216 - kn * 2, 189 + kn * 14 + cm * 4], [236, 191 + kn * 7 - cm], [256, 190 + kn * 5 - cm * 3], [270, 194 + kn * 3 - cm * 2], [283, 203]], 480, 9, 1);
  // nostrils: the hole, the lit rim, hairs strand by strand (the left one is stretched by the pull)
  var px = -5 * pull, py = 7 * pull, NL = [[179, 301], [186, 302], [191, 307], [189, 312 + py * .3], [182 + px * .6, 314 + py], [176 + px, 311 + py * .8], [175, 305]], NR = [[206, 308], [208, 302], [213, 299], [218, 302], [219, 308], [213, 312]];
  [NL, NR].forEach(function (N, j) { out += shape(N, "url(#nhHole)", .9) + clipTo(N, pa(sh(N, 0, -3), "#0b0302", .8, 1)); });
  out += so([[178, 299], [186, 299], [193, 306], [198, 313], [205, 309], [208, 300], [214, 296], [220, 300]], "#ffe0c6", 1.6, .8, 1) + line([[177, 300], [185, 300.5], [192, 307], [198, 314], [204, 310], [207, 302], [213, 298], [219, 301], [221, 308]], "#6d3322", 1) + line([[174, 288], [172 + px * .5, 300 + py * .3], [173 + px * .9, 311 + py * .8], [180 + px * .7, 316 + py]], "#6d3322", 1) + line([[222, 290], [227, 300], [224, 311], [215, 315]], "#6d3322", 1);
  out += taper([[180, 300], [187, 303], [193, 309], [198, 314.5], [204, 310], [207, 303], [213, 298]], "#5a2a1a", 1.7) + so([[190, 312], [198, 318], [207, 312]], "#5a2a1a", 4, .6, 1) + pa([[194, 306], [202, 306], [198, 312]], "#f2b79c", .7, 1);
  var nh = "", nh2 = ""; for (i = 0; i < 30; i++) { var L1 = i < 15, bx = L1 ? 177 + rnd(i * 3) * 12 : 207 + rnd(i * 3) * 11, by = L1 ? 303 + rnd(i * 5) * 5 : 301 + rnd(i * 5) * 5, a0 = 1.57 + (rnd(i * 7) - .5) * 1.5, Ln = 7 + rnd(i * 9) * 8; var q = "M" + f(bx) + " " + f(by) + "q" + f(Math.cos(a0) * Ln * .6) + " " + f(Math.sin(a0) * Ln * .5) + " " + f(Math.cos(a0 + .7 * (rnd(i) - .5)) * Ln) + " " + f(Math.sin(a0) * Ln); if (i % 2) nh += q; else nh2 += q; }
  out += hairs(nh, "#0d0706", .8) + hairs(nh2, "#2b1a13", .65);
  // sweat beads
  if (!cm) [[142, 184, .5], [262, 180, .45], [120, 176, .4], [286, 206, .4], [236, 322, .35]].forEach(function (q) { out += drop(q[0], q[1], q[2]); });
  // the hair: side (right), sideburn, top sweeping left to right, all strands
  out += cache("hr", function () { var h = "", R1 = [[262, 60], [270, 88], [280, 110], [291, 134], [298, 158], [304, 184], [310, 206], [314, 232], [316, 256]], R2 = [[330, 60], [340, 100], [340, 130], [340, 158], [338, 178], [331, 194], [322, 206], [317, 232], [317, 258]];
    h += '<path d="' + CR([[256, 60], [268, 88], [280, 112], [292, 136], [300, 162], [307, 190], [313, 214], [324, 200], [334, 186], [338, 160], [339, 120], [336, 86], [326, 56]], true) + '" fill="#1b1310" stroke="' + INK + '" stroke-width="1"/>';
    h += clipD(CR(R1.concat(R2.slice().reverse()), true), mass(R1, R2, 900, 101, { w: .6, mix: .16, bow: [2, -2], start: .7 }));
    var fz = ""; for (var z = 0; z < 90; z++) { var zp = along(sample(z % 2 ? R2.slice(0, 7) : R1, 6), rnd(z * 3)); fz += "M" + f(zp[0]) + " " + f(zp[1]) + "q" + f(z % 2 ? 1.6 : -1) + " " + f(2) + " " + f((z % 2 ? 2 : -1.4) * rnd(z)) + " " + f(4 + rnd(z * 5) * 4); } h += hairs(fz, "#1d1512", .45);
    var ln = ""; for (var i = 0; i < 700; i++) { var u = rnd(i * 3 + 7), p = along(sample(R1, 6), u), q = along(sample(R2, 6), u), v = rnd(i * 5 + 1), X = lerp(p[0], q[0], v), Y = lerp(p[1], q[1], v), L = 7 + rnd(i) * 9; ln += "M" + f(X) + " " + f(Y) + "q" + f(1 + rnd(i * 7) * 2) + " " + f(L * .5) + " " + f(rnd(i * 9) * 3 - 1) + " " + f(L); } h += clipD(CR(R1.concat(R2.slice().reverse()), true), hairs(ln, "#4a392e", .55, .75) + G("translate(3 4)", hairs(ln, "#0c0806", .45, .8)));
    // the left side
    h += '<path d="' + CR([[98, 90], [92, 112], [92, 136], [96, 162], [103, 186], [110, 206], [112, 190], [107, 160], [104, 136], [108, 118], [118, 104]], true) + '" fill="#1b1310" stroke="' + INK + '" stroke-width="1"/>' + mass([[118, 96], [106, 118], [103, 140], [107, 168], [112, 198]], [[92, 96], [90, 120], [92, 144], [98, 170], [110, 206]], 420, 201, { w: .85, mix: .25, start: .7 });
    // the top: roots at the hairline on the left, swept back and to the right
    h += '<path d="' + CR([[92, 118], [100, 122], [112, 120], [130, 126], [158, 126], [186, 122], [208, 114], [226, 104], [242, 94], [262, 88], [280, 60], [180, 40], [96, 56]], true) + '" fill="#1b1310" stroke="' + INK + '" stroke-width="1"/>';
    h += mass([[94, 118], [112, 119], [134, 125], [162, 124], [190, 119], [212, 111], [230, 101], [250, 91], [264, 86]], [[96, 60], [130, 50], [170, 48], [210, 46], [240, 46], [262, 48], [280, 54], [290, 60], [300, 66]], 2600, 301, { w: .8, mix: .12, bow: [-12, -4], shine: [.2, .62], start: .35 });
    var fr = ""; for (i = 0; i < 60; i++) { var u2 = rnd(i * 3 + 2), P = along([[104, 121], [134, 126], [162, 125], [190, 120], [212, 112], [232, 101], [256, 90]], u2); fr += "M" + f(P[0] - 6) + " " + f(P[1] - 6) + "q" + f(3 + rnd(i) * 4) + " " + f(4 + rnd(i * 5) * 3) + " " + f(8 + rnd(i * 7) * 8) + " " + f(5 + rnd(i * 9) * 7); } return h + hairs(fr, "#1d1512", .6, .9); });
  out += '<path d="' + CR(F, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.1"/>'; out += G("", "");
  // tears: filling, then a track down each cheek with a bead at its head
  if (o.tear) { [[[222, 236], [219, 252], [222, 272], [230, 292], [240, 312], [250, 336]], [[171, 241], [166, 254], [162, 272], [156, 292], [152, 312]]].forEach(function (P, j) { var k = clamp(o.tear * 1.25 - j * .25); if (k <= 0) return; var S = sample(P, 8), n = Math.max(2, Math.round(S.length * k)), T = S.slice(0, n), e = T[n - 1]; out += line(sh(T, 1, .6), "#6f3b28", 3.2, ' opacity=".35"') + line(T, "#eaf6fb", 2.6, ' opacity=".62"') + line(sh(T, -.7, 0), "#fff", .8, ' opacity=".95"') + drop(e[0], e[1] + 2, 1.05); }); }
  // the hand with the tweezers
  if (o.hand !== false) { var hx = -9 * pull - 3, hy = 16 * pull + 4; out += handTw(hx, hy, pull, NL); }
  return place(x, y, s, out); }

// ── the hand of photo A: index over thumb on the tweezers, middle, ring and little finger folded under; hx, hy shift with the pull ──
function handTw(hx, hy, pull) { var o = "", i;
  var tip = [183 + hx * 1.1, 311 + hy], ang = 29; // the hair from the nostril to the tip
  o += line([[184, 303], [lerp(184, tip[0], .5) + 1.2 * (1 - pull), lerp(303, tip[1], .5)], [tip[0], tip[1] + 2]], "#0b0605", 1.25) + line([[184.4, 304], [lerp(184, tip[0], .5) + .5, lerp(303, tip[1], .5)]], "#6b4c39", .4);
  var h = "", B = [[-30, 440], [0, 426], [14, 410], [28, 394], [37, 380], [48, 371], [80, 357], [115, 344], [140, 336], [160, 331], [176, 329], [185, 333], [189, 341], [185, 350], [178, 358], [182, 366], [180, 375], [171, 381], [175, 389], [176, 400], [171, 411], [161, 425], [163, 441], [159, 458], [146, 474], [120, 492], [40, 520], [-30, 520]];
  // thumb behind
  var T2 = [-9, 14], tw = "";
  h += G("translate(-9 14)", solid([[140, 338], [150, 331], [160, 327], [170, 328], [176, 334], [160, 344]], "#e3b08c", 1));
  h += tweezers(183, 311, .72, ang, { gap: 0, len: 150 });
  var hb = '<path d="' + CR(B, true) + '" fill="#2a1009" opacity=".34" filter="url(#nhb4)" transform="translate(5 9)"/>';
  hb += shape(B, "url(#nhHand)", 0); var g = "";
  // finger volumes: light along the top of each, dark between
  g += so([[60, 372], [100, 356], [140, 344], [172, 338]], "#ffe9d6", 9, .75, 2) + so([[110, 392], [140, 378], [168, 369]], "#ffe4cd", 8, .65, 2) + so([[118, 424], [146, 408], [168, 394]], "#ffdfc6", 8, .6, 2) + so([[130, 458], [148, 446], [158, 440]], "#ffd9bd", 6, .55, 2) + so([[2, 440], [20, 414], [36, 392], [48, 384]], "#fff0e2", 10, .6, 4);
  g += so([[84, 397], [106, 388], [128, 377], [146, 367], [166, 363], [180, 359]], "#5f2a18", 5, .8, 1) + so([[100, 431], [126, 420], [150, 404], [160, 392], [172, 382]], "#5f2a18", 6, .85, 1) + so([[110, 463], [128, 453], [146, 440], [160, 428]], "#5f2a18", 6, .85, 1) + so([[0, 500], [60, 498], [120, 490], [160, 462]], "#7a3f27", 22, .6, 8);
  // knuckles: red skin, creases
  [[62, 378, 13, 10, 0], [126, 362, 12, 9, 1], [145, 389, 11, 9, 1], [150, 416, 11, 9, 1], [152, 447, 8, 8, 1], [48, 404, 9, 12, 0], [64, 432, 10, 13, 0], [78, 466, 10, 12, 0]].forEach(function (q, j) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="#cc5a45" opacity=".42" filter="url(#nhb4)"/>'; if (q[4]) for (var m = -2; m <= 2; m++) { var X = q[0] + m * 3.1; g += line([[X - 3, q[1] - 8 + Math.abs(m)], [X + 1.4, q[1] - 1], [X + .6, q[1] + 7 - Math.abs(m)]], "#8a4630", .65, ' opacity=".7"') + line([[X - 1.8, q[1] - 7 + Math.abs(m)], [X + 2.6, q[1] - 1], [X + 1.8, q[1] + 6 - Math.abs(m)]], "#ffe0c8", .5, ' opacity=".45"'); } });
  [[[165, 335], [168, 344], [167, 354]], [[161, 338], [164, 346], [163, 356]], [[166, 367], [168, 373], [166, 379]]].forEach(function (p) { g += line(p, "#a05c42", .6, ' opacity=".7"'); });
  // veins and tendons on the back, fine hairs
  g += so([[0, 452], [24, 430], [44, 408], [56, 392]], "#6d8a8a", 4, .35, 2) + so([[6, 480], [30, 452], [54, 436]], "#6d8a8a", 4, .35, 2) + so([[20, 442], [36, 424], [50, 410]], "#fff0e2", 3, .5, 1);
  g += cache("hp", function () { return pores(sample(B.concat([B[0]]), 3), [-20, 330, 188, 510], 900, 60, .5, .3) + stubble([[-30, 430], [30, 396], [74, 400], [90, 440], [80, 500], [-30, 510]], [-28, 392, 90, 500], 210, 80, 9, function () { return 2.4; }, .5) + stubble([[84, 362], [112, 350], [116, 360], [92, 376]], [80, 348, 118, 378], 40, 90, 6, function () { return 2.7; }, .45); });
  hb += clipTo(B, g);
  // the fingers' edges
  hb += line([[88, 395], [104, 387], [125, 376], [142, 367], [162, 362.5], [178, 358]], INK, 1.3) + line([[104, 429], [126, 418], [150, 402], [160, 390], [171, 381]], INK, 1.3) + line([[112, 461], [128, 451], [146, 438], [161, 425]], INK, 1.3) + '<path d="' + CR(B, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.2"/>';
  // nails: a lunula, the free edge, a shine
  function nail(x, y, rx, ry, r) { return place(x, y, 1, '<path d="M' + -rx + " " + -ry * .7 + " Q0 " + -ry * 1.15 + " " + rx + " " + -ry * .6 + " Q" + rx * 1.25 + " 0 " + rx + " " + ry * .7 + " Q0 " + ry * 1.1 + " " + -rx + " " + ry * .75 + " Q" + -rx * 1.35 + " 0 " + -rx + " " + -ry * .7 + 'Z" fill="url(#nhNail)" stroke="#8a4a36" stroke-width=".8"/><path d="M' + rx * .82 + " " + -ry * .6 + " Q" + rx * 1.12 + " 0 " + rx * .82 + " " + ry * .7 + '" stroke="#fffaf0" stroke-width="1.6" fill="none"/><path d="M' + -rx * .4 + " " + -ry * .6 + " Q" + rx * .2 + " " + -ry * .8 + " " + rx * .55 + " " + -ry * .4 + '" stroke="#fff" stroke-width="1.5" fill="none" opacity=".9" stroke-linecap="round"/>', r); }
  hb += nail(181, 341, 5.6, 7.6, 10) + nail(175.5, 368, 5, 6.2, -14); h += G("translate(-9 14)", hb);
  return o + G("translate(" + f(hx) + " " + f(hy) + ")", h); }
return { place: place, sample: sample, along: along, clipD: clipD, lerp: lerp, clamp: clamp, DEFS: DEFS, face: face, taper: taper, st: st, tweezers: tweezers, drop: drop, so: so, pa: pa, sh: sh, fold: fold, inside: inside, hairs: hairs, pores: pores, stubble: stubble, mass: mass, cache: cache, SK: SK, eye: eye, now: now, INK: INK };
})();
