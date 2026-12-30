/* «الماسكرا» — the episode's own drawings (module MS), in the channel's «اسكتش» hand: solid fills with volume (light top-left, shade
   bottom-right), thin ink outline, hatching on the shade side, hundreds of seeded strokes for hair, lashes, pores and fibres.
   Every outline is measured on a real picture (refs/SOURCES.md): the sleeping face and its angles from a stock clip of a sleeping
   woman, the open eye point by point from a macro photo of a brown eye, the lashes from two macro photos (bare and coated with
   mascara), the lifted lid from a photo of an eye with the lid pulled up, the ulcer from slit-lamp photos.
   Coordinates are the photos' own pixels, then placed and scaled. */
var MS = (function () {
var K = KH, f = K.f, rnd = K.rnd, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, G = K.G, CR = K.CR, clipTo = K.clipTo, place = K.place;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", RED = "#c3203a", MASC = "#16110f", MASCL = "#6a5e57";
var SK = "#eec1a3", SKD = "#c98f70", SKDD = "#9c6248", SKL = "#f9dfcd";
var HAIRC = ["#33201a", "#40281e", "#4e3225", "#5e3e2c", "#271812", "#6d4a34"];
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
var U = 0; function uid(p) { return p + (++U); }
var DEFS = '<defs>' + [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 18, 24, 26, 30, 40, 50].map(function (b) { return '<filter id="msB' + b + '" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="' + b + '"/></filter>'; }).join('') +
  '<radialGradient id="msIris" cx=".5" cy=".5" r=".5"><stop offset=".3" stop-color="#d98a45"/><stop offset=".5" stop-color="#b0602c"/><stop offset=".78" stop-color="#7d3a1c"/><stop offset=".92" stop-color="#4a2114"/><stop offset="1" stop-color="#2a1512"/></radialGradient>' +
  '<radialGradient id="msBall" cx=".45" cy=".42" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f7f0ea"/><stop offset=".85" stop-color="#dcc9c0"/><stop offset="1" stop-color="#b89a92"/></radialGradient>' +
  '<radialGradient id="msRed" cx=".5" cy=".5" r=".6"><stop offset=".3" stop-color="#e8736a" stop-opacity="0"/><stop offset=".75" stop-color="#d9564f" stop-opacity=".45"/><stop offset="1" stop-color="#b8322f" stop-opacity=".75"/></radialGradient>' +
  '<radialGradient id="msUlc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe9"/><stop offset=".45" stop-color="#f3e6b4"/><stop offset=".8" stop-color="#d9cf9c" stop-opacity=".85"/><stop offset="1" stop-color="#cfd2c0" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="msHaze" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e6ebe6" stop-opacity=".8"/><stop offset=".6" stop-color="#c9d3d4" stop-opacity=".55"/><stop offset="1" stop-color="#b9c6cb" stop-opacity=".2"/></radialGradient>' +
  '<linearGradient id="msTube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6670"/><stop offset=".16" stop-color="#34313a"/><stop offset=".45" stop-color="#1a181d"/><stop offset=".8" stop-color="#0f0d11"/><stop offset="1" stop-color="#3d3a43"/></linearGradient>' +
  '<linearGradient id="msGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9b4"/><stop offset=".3" stop-color="#d9b25c"/><stop offset=".6" stop-color="#9a7430"/><stop offset="1" stop-color="#e2c27a"/></linearGradient>' +
  '<pattern id="msHat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#5a2f1e" stroke-width="1.1" opacity=".34"/></pattern>' +
  '<pattern id="msHat2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><path d="M0 0 V5" stroke="#5a2f1e" stroke-width=".9" opacity=".26"/></pattern>' +
  '<pattern id="msWeave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1 H5 M1 0 V5" stroke="#9a8a70" stroke-width=".6" opacity=".34"/><path d="M0 3.5 H5 M3.5 0 V5" stroke="#fff" stroke-width=".6" opacity=".5"/></pattern>' +
  '</defs>';
// ── painting helpers ──
function soft(pts, col, op, b, ex) { return '<path d="' + CR(pts, true) + '" fill="' + col + '" opacity="' + op + '"' + (b ? ' filter="url(#msB' + b + ')"' : '') + (ex || '') + '/>'; }
function softL(pts, col, w, op, b) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + op + '"' + (b ? ' filter="url(#msB' + b + ')"' : '') + '/>'; }
function el(cx, cy, rx, ry, col, op, b, rot) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + col + '"' + (op == null ? '' : ' opacity="' + op + '"') + (b ? ' filter="url(#msB' + b + ')"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + f(cx) + ' ' + f(cy) + ')"' : '') + '/>'; }
function hat(pts, w, op, id) { return '<path d="' + CR(pts, false) + '" stroke="url(#' + (id || 'msHat') + ')" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
// a point on a smooth curve through pts, u 0..1, with its direction angle
function at(pts, u) { var m = pts.length - 1, x = clamp(u) * m, i = Math.min(m - 1, Math.floor(x)), t = x - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(m, i + 2)], t2 = t * t, t3 = t2 * t;
  function q(k) { return .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3); }
  function dq(k) { return .5 * ((c[k] - a[k]) + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t2); }
  return { x: q(0), y: q(1), a: Math.atan2(dq(1), dq(0)) }; }
function mix(A, B, k) { return A.map(function (p, i) { return [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]; }); }
// skin grain: pores (dark dot with a lit rim) and short fine creases, inside a box, by a density function
function grain(x0, y0, x1, y1, n, seed, o) { o = o || {}; var out = "", s = o.s || 1; for (var i = 0; i < n; i++) { var x = lerp(x0, x1, rnd(seed + i * 3.1)), y = lerp(y0, y1, rnd(seed * 7 + i * 5.7)), r = (.6 + rnd(i * 9 + seed) * .9) * s;
    if (i % 3) out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#a5674b" opacity="' + f(.18 + rnd(i) * .25) + '"/><path d="M' + f(x - r) + ' ' + f(y + r * 1.3) + ' q' + f(r) + ' ' + f(r * .8) + ' ' + f(2 * r) + ' 0" stroke="#fff4ea" stroke-width="' + f(.7 * s) + '" fill="none" opacity=".6"/>';
    else { var a = (o.a == null ? .3 : o.a) + (rnd(i * 2.2) - .5) * 1.3, L = (5 + rnd(i * 4) * 9) * s; out += '<path d="M' + f(x) + ' ' + f(y) + ' l' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + (i % 2 ? "#b57a5c" : "#fff1e4") + '" stroke-width="' + f(.8 * s) + '" opacity=".38" stroke-linecap="round"/>'; } }
  return out; }
function freckles(list, seed) { return list.map(function (p, i) { var r = 1 + rnd(seed + i) * 2; return el(p[0], p[1], r * 1.2, r, "#a4603c", f(.3 + rnd(i * 3 + seed) * .3)); }).join(''); }
// a flake of dried mascara: an irregular black chip with a lit facet, a crack and a soft shadow
function crumb(x, y, r, seed, o) { o = o || {}; var n = 7 + Math.floor(rnd(seed) * 3), P = [], rot = rnd(seed * 3) * 6.3; for (var i = 0; i < n; i++) { var a = rot + i / n * 6.283, q = r * (.62 + rnd(seed * 11 + i) * .55); P.push([x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q * .85]); }
  var d = "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z", c = [x - r * .15, y - r * .12];
  return (o.flat ? '' : el(x + r * .35, y + r * .6, r * 1.15, r * .6, "#3a1c10", .4, r > 6 ? 2 : 1)) + '<path d="' + d + '" fill="' + MASC + '" stroke="#0a0706" stroke-width="' + f(Math.max(.6, r * .09)) + '" stroke-linejoin="round"/>' +
    '<path d="M' + f(P[0][0]) + ' ' + f(P[0][1]) + ' L' + f(P[1][0]) + ' ' + f(P[1][1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' Z M' + f(P[3][0]) + ' ' + f(P[3][1]) + ' L' + f(P[4][0]) + ' ' + f(P[4][1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' Z" fill="' + MASCL + '" opacity=".75"/>' +
    (r > 4 ? '<path d="M' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(P[5][0]) + ' ' + f(P[5][1]) + ' M' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(P[2][0]) + ' ' + f(P[2][1]) + '" stroke="#fff" stroke-width="' + f(r * .06) + '" opacity=".45"/>' : ''); }
// one lash: root (x,y), leaves at angle a0, turns by bend along its length L; width w at the root, tapering. coat 0 bare … 1 thick,
// clumpy mascara with beads and spiky bits, drawn from the macro photo of coated lashes
function lash(x, y, a0, L, w, bend, o) { o = o || {}; var N = 16, c = o.coat == null ? 1 : o.coat, sd = o.seed || (x * 3 + y), l = [], r = [], mid = [], px = x, py = y, extra = "";
  for (var i = 0; i <= N; i++) { var u = i / N, a = a0 + bend * u * u, wob = c * (rnd(sd + i * 7.3) - .35) * w * .55 * (u > .12 ? 1 : 0), wob2 = c * (rnd(sd * 1.7 + i * 5.1) - .35) * w * .55 * (u > .12 ? 1 : 0), h = w * .5 * (1 - .82 * Math.pow(u, 1.5)) * (1 + c * .5 * Math.sin(Math.min(1, u * 1.4) * Math.PI)) ;
    var nx = -Math.sin(a), ny = Math.cos(a); l.push([px + nx * (h + Math.max(0, wob)), py + ny * (h + Math.max(0, wob))]); r.unshift([px - nx * (h + Math.max(0, wob2)), py - ny * (h + Math.max(0, wob2))]); mid.push([px - nx * h * .35, py - ny * h * .35]);
    if (c > .5 && i > 3 && i < N && rnd(sd * 2.3 + i) < .2 * c) { var br = w * (.45 + rnd(sd + i * 2) * .45); extra += '<ellipse cx="' + f(px + nx * h * .6) + '" cy="' + f(py + ny * h * .6) + '" rx="' + f(br * 1.2) + '" ry="' + f(br * .85) + '" fill="' + MASC + '" transform="rotate(' + f(a * 57.3) + ' ' + f(px) + ' ' + f(py) + ')"/>' + (w > 3 ? '<circle cx="' + f(px + nx * h * .3 - br * .3) + '" cy="' + f(py + ny * h * .3 - br * .35) + '" r="' + f(br * .22) + '" fill="#fff" opacity=".55"/>' : ''); }
    px += Math.cos(a) * L / N; py += Math.sin(a) * L / N; }
  var col = o.col || (c > .3 ? MASC : "#2a1c15");
  return '<path d="' + CR(l.concat(r), true, .7) + '" fill="' + col + '"/>' + extra + (o.shine === 0 ? '' : '<path d="' + CR(mid.slice(1, 12), false) + '" stroke="' + (c > .3 ? "#8b7f78" : "#8a6a55") + '" stroke-width="' + f(w * .16) + '" fill="none" opacity="' + (o.shine || .6) + '" stroke-dasharray="' + f(w * 2.6) + ' ' + f(w * 1.1) + '"/>'); }
// a row of lashes along a base curve, grouped as real mascara groups them: uneven clumps of 1–4 that lean toward a shared tip, a few
// strays, and a finer row behind. dir(u), len(u), bend(u) set the fan
function lashRow(base, n, w, dir, len, bend, o) { o = o || {}; var out = "", back = "", i = 0, gid = 0, sd = o.seed || 1, dy = o.dy || 0, u0 = o.u0 == null ? .02 : o.u0, u1 = o.u1 == null ? .98 : o.u1, webs = "";
  for (var b = 0; b < n * .7; b++) { var ub = lerp(u0, u1, (b + rnd(b + sd)) / (n * .7)), pb = at(base, ub); back += lash(pb.x, pb.y + dy, dir(ub) + (rnd(b * 3 + sd) - .5) * .42, len(ub) * (.55 + rnd(b * 5 + sd) * .5), w * .5, bend(ub) * (.8 + rnd(b) * .4), { seed: b * 7 + sd, coat: (o.coat == null ? 1 : o.coat) * .5, shine: .3 }); }
  while (i < n) { var g = 1 + Math.floor(rnd(gid * 5.3 + sd) * 3.6), um = lerp(u0, u1, (i + (g - 1) / 2) / (n - 1)), pm = at(base, Math.min(1, um)), dm = dir(um) + (rnd(gid * 3 + sd) - .5) * .3, Lm = len(um) * (.82 + rnd(gid * 7 + sd) * .32), bm = bend(um) + (rnd(gid * 11 + sd) - .5) * .3, tx = pm.x + Math.cos(dm) * Lm, ty = pm.y + Math.sin(dm) * Lm;
    for (var k = 0; k < g && i < n; k++, i++) { var u = lerp(u0, u1, i / (n - 1)), p = at(base, u), own = dir(u) + (rnd(i * 13 + sd) - .5) * .12, to = Math.atan2(ty - p.y, tx - p.x), d = own + (to - own) * .72; out += lash(p.x, p.y + dy, d, Lm * (.86 + rnd(i * 17 + sd) * .2), w * (.82 + rnd(i * 3 + sd) * .36), bm, { seed: i * 11 + sd, coat: o.coat, shine: o.shine }); }
    if (g > 2 && w > 4 && (o.coat == null || o.coat > .6)) { var q = .5 + rnd(gid) * .28, wx = pm.x + Math.cos(dm + bm * q * q * .5) * Lm * q, wy = pm.y + dy + Math.sin(dm + bm * q * q * .5) * Lm * q; webs += crumb(wx, wy, w * (.7 + rnd(gid * 3) * .5), gid * 3 + sd, { flat: 1 }); }
    gid++; }
  return back + out + webs; }
// a brow: hairs along a spine, each leaving at its own angle; dirA(u) gives the direction
function brow(sp, wd, n, L, dirA, seed, col) { var o = ""; for (var i = 0; i < n; i++) { var u = rnd(seed + i * 1.7), p = at(sp, u), v = (rnd(seed * 3 + i * 2.9) - .5) * wd(u), x = p.x - Math.sin(p.a) * v, y = p.y + Math.cos(p.a) * v, a = dirA(u, v / wd(u)) + (rnd(i * 7 + seed) - .5) * .3, l = L * (.6 + rnd(i * 3.3) * .55) * (u > .85 ? .7 : 1), b = (rnd(i + seed) - .3) * .35;
    var x1 = x + Math.cos(a) * l * .5, y1 = y + Math.sin(a) * l * .5, x2 = x1 + Math.cos(a + b) * l * .5, y2 = y1 + Math.sin(a + b) * l * .5;
    o += '<path d="M' + f(x) + ' ' + f(y) + ' Q' + f(x1) + ' ' + f(y1) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || HAIRC)[i % 6] + '" stroke-width="' + f((1 + rnd(i * 5) * 1.3) * L / 26) + '" fill="none" stroke-linecap="round" opacity="' + f(.7 + rnd(i) * .3) + '"/>'; } return o; }

// ════════ HOOK 1. THE SLEEPING FACE from above, on the pillow (measured on a stock clip of a sleeping woman; x runs forehead →
//  chin in the photo, the group is turned so the head lies diagonally). o.breath 0..1 lifts the cheek a hair, o.fall 0..1 the crumbs ══
function sleepFace(o) { o = o || {}; var out = "", br = o.breath == null ? .5 : o.breath;
  // the pillow: linen, soft folds pulled toward the head, a stitched hem
  out += '<rect x="-20" y="-20" width="700" height="840" fill="#eadfcd"/>' + soft([[-60, 60], [200, -60], [700, -60], [720, 400], [560, 760], [200, 860], [-60, 700]], "#f7f0e4", .9, 24);
  [[[-20, 560], [90, 590], [170, 660], [210, 800]], [[-20, 640], [60, 670], [110, 730], [130, 820]], [[690, 140], [610, 190], [580, 270], [600, 330]], [[690, 230], [640, 270], [625, 340]], [[330, 800], [350, 740], [420, 700], [520, 700]], [[60, -10], [80, 60], [60, 130]], [[620, -10], [590, 60], [610, 110]]].forEach(function (p, i) {
    out += softL(p, "#8d7a5e", 26, .34, 8) + softL(p.map(function (q) { return [q[0] - 12, q[1] - 10]; }), "#fff", 14, .8, 4) + line(p, "#7a684e", 1.6, ' opacity=".7"'); });
  out += '<rect x="-20" y="-20" width="700" height="840" fill="url(#msWeave)"/>';
  // her hair spread behind the head and past the jaw
  var g = "", hl = { shine: [.18, .4], sheen: .2, base: "#2a1a13", cols: HAIRC, ragged: .2 };
  function L(p, w0, w1, n, s, ex) { return K.lock(p, w0, w1, n, Object.assign({ seed: s }, hl, ex || {})); }
  g += soft([[-150, -160], [200, -190], [520, -60], [760, 60], [930, 260], [1010, 420], [900, 470], [640, 200], [430, 60], [140, 640], [120, 800], [-200, 700]], "#6b5138", .5, 14);
  g += L([[430, 60], [600, 40], [760, 120], [890, 260], [960, 440], [1090, 560]], 90, 130, 170, 3, { wave: .25, frizz: .08 }) + L([[420, 70], [560, 90], [720, 170], [840, 300], [900, 420], [980, 560]], 60, 80, 110, 4, { wave: .3 });
  // the neck and the shirt's collar under the jaw
  g += solid([[700, 330], [860, 380], [1010, 470], [1120, 640], [900, 860], [700, 700], [640, 640]], "#dfa788", 2) + soft([[720, 380], [860, 420], [880, 560], [760, 660], [660, 660]], "#7e452e", .55, 14) + hat([[850, 440], [840, 540], [760, 620]], 60, .8);
  g += line([[930, 480], [940, 590], [880, 720]], SKDD, 2, ' opacity=".6"') + line([[985, 500], [1000, 600], [950, 740]], SKDD, 1.6, ' opacity=".45"');
  g += solid([[1030, 420], [1080, 560], [1040, 720], [900, 900], [1300, 960], [1300, 380]], "#5f7f98", 2.4) + [0, 1, 2, 3].map(function (i) { return line([[1070 + i * 26, 430 + i * 6], [1118 + i * 24, 566 + i * 8], [1070 + i * 26, 736 + i * 14]], "#3f5b71", 1.6, ' opacity=".6"'); }).join('');
  // the face
  var F = [[410, 78], [470, 95], [540, 120], [600, 146], [660, 180], [715, 225], [755, 272], [787, 320], [815, 372], [836, 424], [832, 474], [806, 520], [764, 556], [722, 590], [688, 626], [654, 658], [612, 680], [540, 690], [430, 690], [330, 688], [230, 692], [165, 690], [132, 640], [112, 560], [100, 470], [104, 390], [130, 320], [172, 262], [225, 205], [285, 150], [345, 110]];
  g += soft(F.map(function (p) { return [p[0] - 14, p[1] + 34]; }), "#5a3a22", .55, 14);
  var inn = '<path d="' + CR(F, true) + '" fill="' + SK + '"/>';
  // big soft planes: forehead lit, temple and far cheek turning away, the pillow side in shade, the eye sockets, the cheeks' blush
  inn += soft([[180, 300], [330, 170], [390, 260], [390, 420], [330, 520], [200, 560], [140, 440]], "#fbe3d2", .8, 24) + soft([[540, 180], [660, 230], [730, 320], [640, 350], [560, 300]], "#fbe0ce", .85, 14) + soft([[500, 560], [610, 540], [650, 600], [560, 650], [480, 630]], "#f8d9c5", .7, 14);
  inn += soft([[100, 560], [200, 640], [420, 676], [620, 668], [760, 580], [700, 720], [90, 740]], "#8d4a30", .6, 14) + soft([[640, 150], [780, 260], [880, 420], [850, 330], [800, 240]], "#b06f50", .55, 8) + soft([[600, 210], [700, 250], [690, 330], [600, 320]], "#e58c78", .4, 14) + soft([[520, 570], [620, 560], [640, 640], [520, 650]], "#dd7f69", .45, 14);
  inn += soft([[430, 130], [500, 170], [540, 250], [520, 340], [470, 370], [430, 330], [415, 230]], "#b67458", .5, 8) + soft([[430, 470], [470, 510], [470, 580], [420, 640], [340, 670], [330, 640], [390, 540]], "#a8644a", .55, 8);
  // the nose: the bridge's lit ridge, its shaded side, the tip, both wings, the nostrils
  inn += softL([[450, 415], [540, 405], [620, 412], [668, 424]], "#fff0e2", 26, .85, 8) + soft([[470, 455], [560, 460], [620, 480], [650, 510], [600, 530], [520, 500], [460, 480]], "#a9664a", .55, 8) + soft([[470, 385], [560, 370], [630, 365], [640, 385], [560, 390]], "#c4805f", .4, 8);
  inn += el(664, 432, 26, 34, "#fbd9c4", .9, 4) + el(674, 424, 8, 11, "#fff", .85, 2) + el(640, 505, 24, 20, "#e2a486", .9, 4);
  inn += line([[588, 524], [606, 530], [632, 526], [652, 512], [660, 494]], "#7a412b", 2.6) + line([[604, 508], [622, 504], [640, 508]], "#9c6248", 1.6, ' opacity=".6"') + line([[634, 366], [652, 370], [668, 384], [674, 398]], "#8a4e36", 2.2) + line([[690, 412], [697, 432], [692, 456], [680, 470]], "#8a4e36", 1.8);
  inn += '<path d="' + CR([[664, 474], [676, 482], [668, 500], [656, 506], [654, 490]], true) + '" fill="#4a1f14"/>' + '<path d="' + CR([[680, 388], [688, 396], [684, 410], [676, 404]], true) + '" fill="#4a1f14"/>';
  // the mouth: philtrum, upper lip with its bow, fuller lower lip, lip creases, wet shine
  inn += softL([[700, 440], [714, 446]], "#a9664a", 12, .45, 4) + line([[697, 430], [711, 436]], "#b57a5c", 1.4, ' opacity=".7"') + line([[695, 456], [709, 460]], "#b57a5c", 1.4, ' opacity=".7"');
  var UL = [[721, 351], [713, 376], [711, 404], [715, 428], [724, 444], [714, 462], [706, 486], [694, 520], [671, 572], [704, 528], [726, 478], [738, 432], [735, 392]], LL = [[721, 351], [742, 372], [760, 402], [767, 432], [762, 470], [745, 508], [716, 542], [671, 572], [704, 528], [726, 478], [738, 432], [735, 392]];
  inn += soft(LL.map(function (p) { return [p[0] + 14, p[1] + 6]; }), "#8d4a30", .5, 4) + shape(UL, "#b9565f", 0) + shape(LL, "#cf6f74", 0) + soft([[744, 400], [756, 432], [748, 476], [736, 470], [742, 430]], "#f7c1be", .8, 2);
  inn += clipTo(LL, (function () { var s = ""; for (var i = 0; i < 26; i++) { var p = at([[724, 356], [737, 395], [738, 432], [726, 478], [704, 528], [676, 568]], i / 25); s += '<path d="M' + f(p.x + 2) + ' ' + f(p.y) + ' q12 ' + f(2 - i * .2) + ' ' + f(22 + rnd(i) * 8) + ' ' + f(4 + (i > 12 ? 8 : -4)) + '" stroke="#8d3540" stroke-width="1" fill="none" opacity=".55"/>'; } return s; })());
  inn += line([[721, 351], [735, 392], [738, 432], [726, 478], [704, 528], [671, 572]], "#5a1c22", 2.8) + '<path d="' + CR(LL, true) + '" fill="none" stroke="#7a3036" stroke-width="1.4"/><path d="' + CR(UL, true) + '" fill="none" stroke="#7a3036" stroke-width="1.4"/>' + el(717, 349, 5, 4, "#7a412b", .6, 2) + el(670, 575, 6, 5, "#7a412b", .6, 2);
  inn += softL([[776, 392], [790, 430], [782, 474], [762, 512]], "#a9664a", 10, .45, 4) + el(812, 436, 16, 30, "#fff0e2", .7, 8) + softL([[690, 350], [674, 372], [668, 392]], "#a9664a", 6, .35, 4) + softL([[640, 536], [656, 560], [664, 590]], "#a9664a", 8, .4, 4);
  // hatching along the shade side of the face, then grain and freckles
  inn += hat([[150, 660], [330, 668], [520, 672], [650, 650], [760, 575]], 46, .9) + hat([[830, 400], [838, 470], [800, 540]], 34, .8) + hat([[470, 470], [560, 478], [610, 494]], 26, .7, 'msHat2') + hat([[650, 172], [730, 236], [790, 318]], 22, .6, 'msHat2');
  inn += grain(130, 120, 830, 690, 620, 5, { s: .8 }) + freckles((function () { var a = []; for (var i = 0; i < 90; i++) a.push(i < 50 ? [500 + rnd(i) * 200, 200 + rnd(i * 3.3) * 400] : [170 + rnd(i) * 230, 200 + rnd(i * 2.1) * 430]); return a; })(), 9);
  g += clipTo(F, inn) + '<path d="' + CR(F, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // the brows, hair by hair (inner end thick, the tail thin)
  g += brow([[430, 356], [416, 300], [408, 240], [404, 185], [404, 130]], function (u) { return lerp(30, 9, u * u); }, 230, 26, function (u) { return -1.75 - u * .1; }, 3) + brow([[452, 458], [404, 500], [368, 552], [336, 606], [308, 656]], function (u) { return lerp(30, 9, u * u); }, 230, 26, function (u) { return 2.25 - u * .15; }, 8);
  // the two closed eyes: lid volume, crease, the smoky smear, lashes clumped with mascara, crumbs along the lash line
  function eye(crease, lashL, lidIn, dir, len, sd, smear) { if (o.clean) smear = smear.map(function () { return smear[0]; }); var e = soft(lidIn, "#8a5a58", .55, 4) + soft(lidIn.map(function (p) { return [p[0], p[1]]; }), "#f3cdb8", .5, 2) + softL(crease, "#7a412b", 7, .5, 4) + line(crease, "#7a412b", 2.2) + softL(lashL, "#1c1210", 16, .75, 4) + soft(smear, "#2a1d1c", .5, 8) + soft(smear.map(function (p) { return [lerp(p[0], smear[0][0], .35), lerp(p[1], smear[0][1], .35)]; }), "#1c1311", .55, 4);
    e += line(lashL, "#0f0a08", 5);
    for (var i = 0; i < 44; i++) { var u = (i + .5) / 44, p = at(lashL, u), cl = Math.floor(i / 3), a = dir(u) + (rnd(cl * 5 + sd) - .5) * .35 + ((i % 3) - 1) * -.09; e += lash(p.x, p.y, a, len(u) * (.8 + rnd(i * 3 + sd) * .35), 3.6, (rnd(cl + sd) - .5) * .4 + (u < .5 ? -.3 : .3), { seed: i * 13 + sd, shine: .5, coat: o.clean ? .15 : 1 }); }
    if (!o.clean) for (i = 0; i < 26; i++) { p = at(lashL, rnd(i * 3 + sd)); a = dir(rnd(i * 3 + sd)); var dd = 6 + rnd(i * 7 + sd) * rnd(i * 2 + sd) * 90; e += crumb(p.x + Math.cos(a) * dd + (rnd(i) - .5) * 20, p.y + Math.sin(a) * dd + (rnd(i * 9) - .5) * 24, 1.6 + rnd(i * 5) * 3, i + sd); }
    return e; }
  g += eye([[446, 172], [434, 215], [432, 265], [440, 312], [456, 344]], [[482, 190], [496, 222], [501, 256], [497, 292], [486, 322], [468, 348]], [[482, 190], [496, 222], [501, 256], [497, 292], [486, 322], [462, 342], [442, 306], [437, 262], [440, 215], [452, 180]], function (u) { return lerp(-.75, .62, u); }, function (u) { return 26 + 18 * Math.sin((1 - u) * 2.4 + .3); }, 20, [[508, 240], [540, 250], [600, 262], [640, 290], [590, 300], [540, 300], [505, 290]]);
  g += eye([[416, 494], [390, 532], [368, 576], [346, 622], [338, 650]], [[438, 478], [448, 508], [449, 544], [438, 578], [420, 604], [392, 628]], [[438, 478], [448, 508], [449, 544], [438, 578], [420, 604], [392, 628], [352, 640], [366, 590], [388, 545], [414, 505]], function (u) { return lerp(-.35, 1.15, u); }, function (u) { return 26 + 16 * Math.sin(u * 2.4 + .3); }, 77, [[452, 560], [480, 590], [520, 640], [530, 690], [480, 690], [440, 640], [424, 610]]);
  // hair over the hairline: locks leaving the forehead backwards, then a few loose strands across the cheek
  [[[150, 700], [60, 760], [-60, 800], [-200, 790]], [[120, 640], [20, 700], [-120, 720], [-260, 690]], [[106, 560], [0, 600], [-140, 590], [-280, 540]], [[98, 480], [-20, 490], [-160, 450], [-280, 380]], [[104, 400], [-10, 380], [-140, 310], [-260, 220]], [[132, 325], [30, 270], [-90, 180], [-190, 70]], [[180, 256], [90, 180], [-10, 80], [-90, -50]], [[240, 194], [160, 110], [80, 10], [30, -110]], [[305, 142], [240, 60], [180, -40], [150, -160]], [[372, 100], [320, 20], [290, -80], [290, -200]], [[425, 76], [420, 0], [440, -90], [480, -190]]].forEach(function (p, i) {
    g += L(p, 92, 150, 120, 40 + i, { wave: .16, frizz: .05, shine: [.12, .36] }); });
  for (var h = 0; h < 90; h++) { var u = rnd(h * 3), p = at([[150, 690], [104, 520], [104, 395], [175, 262], [300, 146], [410, 80]], u), nx = rnd(h * 7) * 26 - 4; g += '<path d="M' + f(p.x + nx * .9) + ' ' + f(p.y + nx * .5) + ' q' + f(-20 - rnd(h) * 20) + ' ' + f(-8 + rnd(h * 2) * 10) + ' -60 ' + f(-20 + u * -30) + '" stroke="' + HAIRC[h % 6] + '" stroke-width="' + f(.8 + rnd(h * 5)) + '" fill="none" opacity=".85"/>'; }
  [[[250, 180], [360, 130], [480, 128], [600, 170], [680, 250]], [[300, 145], [400, 150], [520, 180], [600, 260], [620, 340]], [[190, 250], [290, 230], [380, 300], [420, 400]], [[330, 120], [470, 60], [640, 130], [760, 240], [820, 340]]].forEach(function (p, i) { g += softL(p.map(function (q) { return [q[0] + 5, q[1] + 9]; }), "#6b3a24", 9, .3, 4) + K.lock(p, 3, 26, 16, { seed: 70 + i, baseOp: 0, cols: HAIRC, ragged: .5, wave: .15, frizz: .3 }); });
  // crumbs that fell off on the cheeks, and the black print on the pillow case beside the near eye
  for (var c = 0; c < (o.clean ? 0 : 26); c++) g += crumb(520 + rnd(c * 3) * 130, 230 + rnd(c * 5) * 90 + (c % 2 ? 330 : 0), 1.4 + rnd(c) * 2.6, c * 7);
  g += o.extra || '';
  out += G('translate(338 330) rotate(38) scale(.96) translate(-500 -390)', g); if (o.clean) return out;
  // on the pillow: the black mascara print, crumbs, the open tube and its wand
  out += soft([[76, 520], [130, 520], [176, 566], [160, 620], [100, 616], [64, 570]], "#2a2220", .42, 8);
  for (c = 0; c < 26; c++) { var a0 = 1.2 + rnd(c * 3) * 1.2, r0 = 20 + rnd(c) * 46; out += '<path d="M' + f(116 + Math.cos(a0) * r0 * .5 + (rnd(c * 9) - .5) * 60) + ' ' + f(530 + rnd(c * 4) * 40) + ' l' + f(-10 + rnd(c * 2) * 20) + ' ' + f(24 + rnd(c) * 26) + '" stroke="#1b1513" stroke-width="' + f(1.4 + rnd(c * 6) * 2.6) + '" opacity=".6" stroke-linecap="round" filter="url(#msB1)"/>'; }
  for (c = 0; c < 22; c++) out += crumb(20 + rnd(c * 11) * 190, 500 + rnd(c * 6) * 150, 2 + rnd(c * 2) * 4, c * 3 + 100);
  return out; }

// the mascara: tube and wand, traced on a product photo (long tapered cap, gold ring, stem, wiper, a brush of bristle rings
// loaded with product). Local units: the brush tip at 0,0 pointing left, the cap to the right ══
function wand(o) { o = o || {}; var out = "", i;
  out += line([[96, 0], [250, 0]], "#0d0b0e", 9) + line([[96, -2.4], [250, -2.4]], "#77717d", 2);
  // the brush: rings of bristles on a twisted wire, blobs of product between them
  var b = ""; for (i = 0; i < 46; i++) { var x = 6 + i * 2.2, h = 17 * Math.pow(Math.sin(Math.min(1, (i + 3) / 48) * Math.PI), .35), tw = i * .9; for (var k = 0; k < 5; k++) { var a = tw + k * 1.257, y = Math.sin(a) * h; b += '<path d="M' + f(x) + ' 0 L' + f(x + Math.cos(a) * 3) + ' ' + f(y) + '" stroke="' + (Math.cos(a) > 0 ? "#17120f" : "#372f2c") + '" stroke-width="1.7" stroke-linecap="round"/>'; } }
  for (i = 0; i < 26; i++) b += el(8 + rnd(i * 3) * 92, (rnd(i * 7) - .5) * 26, 3 + rnd(i) * 5, 2.4 + rnd(i * 5) * 3, "#120e0d", 1) + el(7 + rnd(i * 3) * 92, (rnd(i * 7) - .5) * 26 - 1.6, 1.6, .9, "#fff", .5);
  out += b + '<rect x="244" y="-17" width="30" height="34" rx="4" fill="url(#msGold)" stroke="' + INK + '" stroke-width="2"/>';
  var CAP = [[272, -19], [300, -22], [420, -25], [520, -22], [540, -14], [543, 0], [540, 14], [520, 22], [420, 25], [300, 22], [272, 19]];
  out += '<path d="' + CR(CAP, true, .6) + '" fill="url(#msTube)" stroke="' + INK + '" stroke-width="2.2"/><path d="M288 -13 Q420 -17 524 -13" stroke="#fff" stroke-width="3.4" opacity=".55" fill="none" stroke-linecap="round"/><path d="M300 14 Q420 17 510 13" stroke="#fff" stroke-width="1.4" opacity=".25" fill="none"/>';
  return out; }
function shadow(x0, x1) { return softL([[x0 + 20, 26], [(x0 + x1) / 2, 32], [x1 + 6, 26]], "#5a4630", 34, .5, 8); }
function tube(o) { o = o || {}; var T = [[0, -21], [30, -24], [160, -27], [280, -24], [300, -14], [303, 0], [300, 14], [280, 24], [160, 27], [30, 24], [0, 21]], out = '<rect x="-34" y="-12" width="40" height="24" rx="3" fill="#2a272e" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (-30 + i * 9) + ' -12 q3 12 0 24" stroke="#6a6670" stroke-width="1.6" fill="none"/>'; }).join('') + el(-34, 0, 4, 11, "#0b090c", 1);
  out += '<path d="' + CR(T, true, .6) + '" fill="url(#msTube)" stroke="' + INK + '" stroke-width="2.2"/><path d="M14 -15 Q160 -19 284 -15" stroke="#fff" stroke-width="3.4" opacity=".5" fill="none" stroke-linecap="round"/><rect x="0" y="-22" width="9" height="44" fill="url(#msGold)" stroke="' + INK + '" stroke-width="1.4"/>' +
    '<text x="150" y="8" text-anchor="middle" style="font:700 24px \'Noto Serif\',serif;letter-spacing:3px" fill="#e2c27a">MASCARA</text>';
  return out; }

// ════════ HOOK 1b. MACRO of the closed, made-up eye: the lid's folds, the brow, 60 upper lashes stuck in clumps, crumbs on the
//  lash line and the cheek, the smudge under it (lash behaviour from the two macro photos). 640 x 786 ══
var CL_U = [[30, 372], [100, 420], [200, 456], [310, 468], [420, 456], [522, 416], [606, 350]];
function closedMacro(o) { o = o || {}; var out = '<rect width="640" height="786" fill="' + SK + '"/>', i, p, a;
  out += soft([[-40, 180], [200, 90], [460, 90], [680, 220], [680, 60], [-40, 40]], "#d99f80", .6, 24) + soft([[60, 560], [320, 540], [600, 520], [680, 700], [320, 800], [-20, 740]], "#fbe0ce", .9, 40) + soft([[-60, 300], [40, 330], [60, 420], [-20, 520], [-80, 480]], "#b77455", .6, 24) + soft([[600, 420], [700, 380], [700, 800], [560, 800], [600, 640]], "#b77455", .55, 24);
  // the lid's ball, smoky shadow over it, the crease and two finer folds
  var LID = [[30, 372], [100, 420], [200, 456], [310, 468], [420, 456], [522, 416], [606, 350], [560, 280], [470, 226], [330, 200], [190, 222], [90, 282]];
  out += soft([[0, 360], [60, 250], [180, 176], [330, 150], [490, 176], [620, 260], [650, 350], [520, 430], [310, 480], [100, 430]], "#8a5247", .5, 24) + soft([[20, 372], [100, 420], [200, 456], [310, 468], [420, 456], [522, 416], [610, 350], [560, 372], [430, 400], [310, 410], [190, 398], [90, 366]], "#4a2a2c", .75, 14) + soft([[30, 350], [90, 262], [190, 206], [330, 184], [470, 208], [570, 268], [612, 340], [560, 310], [460, 254], [330, 232], [200, 250], [100, 300]], "#6d3b36", .7, 14) +
    soft([[130, 330], [220, 270], [330, 250], [450, 274], [520, 330], [420, 384], [310, 396], [200, 380]], "#f3c6b2", .9, 24) + soft([[200, 300], [300, 272], [420, 292], [410, 334], [300, 348], [210, 336]], "#ffe9dc", .85, 14) + el(286, 300, 50, 12, "#fff", .8, 4, -5) + hat([[70, 330], [150, 268], [260, 232], [390, 226], [500, 262], [580, 326]], 40, .8);
  out += softL([[24, 330], [90, 262], [190, 204], [330, 182], [470, 206], [562, 260], [618, 330]], "#6a3526", 12, .55, 4) + line([[24, 330], [90, 262], [190, 204], [330, 182], [470, 206], [562, 260], [618, 330]], "#6a3526", 3) + line([[70, 300], [160, 236], [320, 208], [450, 226]], "#8a4e3a", 1.5, ' opacity=".7"') + line([[330, 166], [470, 186], [566, 236]], "#8a4e3a", 1.4, ' opacity=".6"') + softL([[30, 312], [100, 240], [200, 182], [330, 162], [470, 184]], "#ffeadb", 9, .75, 4);
  // fine lid skin: crinkles following the ball, thin veins
  for (i = 0; i < 170; i++) { var u = rnd(i * 3.1), v = rnd(i * 7.7), top = at([[60, 310], [190, 214], [330, 192], [470, 216], [590, 310]], u), bot = at(CL_U, u); var x = lerp(top.x, bot.x, v), y = lerp(top.y, bot.y, v); out += '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(8 + rnd(i) * 10) + ' ' + f((u - .5) * -8 + 2) + ' ' + f(18 + rnd(i * 2) * 22) + ' ' + f((u - .5) * -22) + '" stroke="' + (i % 2 ? "#8a4e3a" : "#ffeadb") + '" stroke-width=".9" fill="none" opacity="' + f(.22 + rnd(i * 4) * .25) + '"/>'; }
  [[[130, 300], [170, 330], [180, 370], [210, 400]], [[430, 260], [440, 300], [470, 330], [476, 370]], [[320, 230], [330, 270], [312, 300]]].forEach(function (q) { out += softL(q, "#8a5a86", 2.2, .4, 1); });
  // glitter grains of the eye shadow
  for (i = 0; i < 130; i++) { p = at([[90, 330], [200, 250], [330, 230], [460, 252], [580, 330]], rnd(i * 5)); out += '<circle cx="' + f(p.x) + '" cy="' + f(p.y + rnd(i * 3) * 160 - 10 - Math.abs(rnd(i * 5) - .5) * 90) + '" r="' + f(.7 + rnd(i) * 1) + '" fill="#fff3e6" opacity="' + f(.4 + rnd(i * 9) * .6) + '"/>'; }
  // the smudge below: rubbed mascara, dragged outwards
  out += soft([[120, 500], [260, 520], [420, 520], [560, 460], [630, 470], [560, 580], [400, 620], [240, 600], [120, 560]], "#2c2020", .5, 14) + soft([[260, 520], [420, 512], [520, 478], [500, 560], [380, 590], [270, 570]], "#1f1614", .4, 8);
  for (i = 0; i < 46; i++) { x = 180 + rnd(i * 3) * 380; y = 510 + rnd(i * 5) * 90; out += '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(20) + ' ' + f(-3) + ' ' + f(30 + rnd(i) * 50) + ' ' + f(-10 - rnd(i * 2) * 14) + '" stroke="#231917" stroke-width="' + f(1.5 + rnd(i * 6) * 4) + '" opacity=".28" fill="none" stroke-linecap="round" filter="url(#msB1)"/>'; }
  out += hat([[600, 420], [620, 560], [580, 720]], 80, .7) + hat([[20, 400], [30, 520], [70, 640]], 60, .55) + hat([[60, 262], [190, 184], [330, 160], [470, 184], [590, 256]], 26, .7, 'msHat2');
  out += grain(0, 480, 640, 786, 420, 31, { s: 1.35, a: -.1 }) + grain(0, 90, 640, 180, 140, 32, { s: 1.2 });
  // the brow, hair by hair
  out += softL([[40, 120], [170, 62], [330, 44], [480, 62], [610, 118]], "#6a4330", 46, .4, 8) + brow([[30, 126], [160, 66], [320, 44], [480, 62], [622, 128]], function (u) { return lerp(64, 16, u * u); }, 520, 62, function (u, v) { return lerp(-1.25, .32, Math.pow(u, .6)) + v * .5; }, 12);
  // the lash line: the wet, pink lower margin under it, the black line of product
  out += softL(CL_U.map(function (q) { return [q[0], q[1] + 9]; }), "#d9756b", 12, .75, 2) + softL(CL_U, "#0f0a09", 20, .8, 4) + '<path d="' + CR(CL_U, false) + '" stroke="#0f0a09" stroke-width="10" fill="none" stroke-linecap="round"/>' + line(CL_U.map(function (q) { return [q[0], q[1] - 6]; }), "#6d5a55", 1.6, ' opacity=".7" stroke-dasharray="26 12"');
  // lower lashes first (short, fine), then the upper ones in clumps of three or four that meet at the tips
  var sw = Math.sin(now() * 1.1) * .012;
  for (i = 0; i < 40; i++) { u = .1 + i / 40 * .84; p = at(CL_U, u); out += lash(p.x, p.y + 10, 1.57 + lerp(.5, -.6, u) + (rnd(i) - .5) * .3, 40 + rnd(i * 3) * 24, 3.4, lerp(.4, -.5, u), { seed: i * 5, coat: .7, shine: .4 }); }
  out += lashRow(CL_U, 72, 6, function (u) { return 1.57 + lerp(.86, -.98, u) + sw; }, function (u) { return 78 + 78 * Math.pow(Math.sin((u * .8 + .16) * Math.PI), .8) + (u > .62 ? 22 : 0); }, function (u) { return lerp(.8, -1, u); }, { seed: 4 });
  // crumbs: on the lash line, slipping into the slit, scattered on the cheek; two in mid-fall
  for (i = 0; i < 20; i++) { p = at(CL_U, .06 + rnd(i * 3) * .88); out += crumb(p.x, p.y + 4 + rnd(i) * 10, 4 + rnd(i * 4) * 6, i + 40); }
  for (i = 0; i < 44; i++) { x = 70 + rnd(i * 13) * 510; y = 590 + Math.pow(rnd(i * 7), 1.3) * 180; out += crumb(x, y, 2.6 + rnd(i * 3) * 8 * (i % 5 ? .7 : 1.5), i * 3 + 8); }
  return out; }

// ════════ HOOK 2. THE OPEN EYE, traced on a macro photo of a brown eye (1100 x 825 px; iris centre 583,455, r 217). Options:
//  red 0..1 (bloodshot), ulcer 0..1 (white-yellow corneal ulcer, haze, pus level), scratch 0..1, blink 0..1 (upper lid comes down),
//  coat 0..1 (mascara), look [dx,dy], crumbs [[x,y,r]…] on the ball, wet (tear line), iris (gradient id), smear ══
var UPL = [[48, 628], [104, 546], [168, 452], [250, 362], [340, 296], [430, 258], [540, 238], [650, 238], [760, 258], [860, 296], [950, 346], [1040, 400], [1132, 452]];
var LOL = [[48, 628], [92, 668], [150, 668], [240, 656], [340, 664], [460, 680], [580, 678], [700, 656], [800, 626], [900, 578], [980, 532], [1056, 490], [1132, 452]];
function irisD(cx, cy, r, o) { o = o || {}; var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#msIris)"/>', i;
  for (i = 0; i < 260; i++) { var a = i / 260 * 6.283 + (rnd(i) - .5) * .03, r0 = r * (.33 + rnd(i * 3) * .1), r1 = r * (.6 + rnd(i * 7) * .36), w = (rnd(i * 5) - .5) * .07; s += '<path d="M' + f(cx + Math.cos(a) * r0) + ' ' + f(cy + Math.sin(a) * r0) + ' Q' + f(cx + Math.cos(a + w) * (r0 + r1) / 2) + ' ' + f(cy + Math.sin(a + w) * (r0 + r1) / 2) + ' ' + f(cx + Math.cos(a) * r1) + ' ' + f(cy + Math.sin(a) * r1) + '" stroke="' + ["#f0b26a", "#5a2714", "#e0904a", "#3a180e", "#c87436"][i % 5] + '" stroke-width="' + f((.9 + rnd(i * 11) * 1.9) * r / 217) + '" fill="none" opacity="' + f(.35 + rnd(i * 13) * .5) + '"/>'; }
  // the collarette's scalloped ring and the crypts
  var ring = []; for (i = 0; i < 40; i++) { a = i / 40 * 6.283; ring.push([cx + Math.cos(a) * r * (.5 + (i % 2 ? .035 : -.02) + rnd(i) * .03), cy + Math.sin(a) * r * (.5 + (i % 2 ? .035 : -.02) + rnd(i) * .03)]); } s += '<path d="' + CR(ring, true) + '" fill="none" stroke="#f2bd7c" stroke-width="' + f(r * .02) + '" opacity=".7"/>';
  for (i = 0; i < 22; i++) { a = rnd(i * 17) * 6.283; var q = r * (.6 + rnd(i * 19) * .2); s += el(cx + Math.cos(a) * q, cy + Math.sin(a) * q, r * .05, r * .022, "#3a180e", .55, 0, f(a * 57.3)); }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .965) + '" fill="none" stroke="#1d100c" stroke-width="' + f(r * .09) + '" opacity=".62" filter="url(#msB4)"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .34) + '" fill="#050304"/><circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .345) + '" fill="none" stroke="#2a120a" stroke-width="' + f(r * .03) + '"/>';
  return s; }
function vessels(cx, cy, r, n, seed, amt) { var s = ""; for (var i = 0; i < n; i++) { var a = rnd(seed + i * 3.3) * 6.283, R = r * (1.95 + rnd(i) * .8), x = cx + Math.cos(a) * R * 1.25, y = cy + Math.sin(a) * R * .9, P = [[x, y]], stop = r * (1.03 + rnd(i * 7) * .4), dir = a + Math.PI, w = (1.2 + rnd(i * 5) * 3.4) * r / 217 * amt;
    for (var k = 0; k < 16; k++) { dir += (rnd(seed * 3 + i * 31 + k * 7) - .5) * .9; dir += Math.sin(a + Math.PI - dir) * .4; x += Math.cos(dir) * r * .085; y += Math.sin(dir) * r * .085; P.push([x, y]); if (k % 4 === 2) { var d2 = dir + (rnd(i * 5 + k) > .5 ? .9 : -.9), bx = x, by = y, B = [[x, y]]; for (var m = 0; m < 5; m++) { d2 += (rnd(i * 13 + k + m * 3) - .5) * .9; bx += Math.cos(d2) * r * .055; by += Math.sin(d2) * r * .055; B.push([bx, by]); } s += line(B, "#d2473f", w * .45, ' opacity=".7"'); } if (Math.hypot(x - cx, y - cy) < stop) break; }
    s += line(P, i % 3 ? "#c93a34" : "#a92622", w, ' opacity="' + f(.55 + rnd(i * 2) * .4) + '"'); } return s; }
function openEye(o) { o = o || {}; var bl = o.blink || 0, red = o.red || 0, coat = o.coat == null ? 1 : o.coat, lk = o.look || [0, 0], cx = 583 + lk[0], cy = 455 + lk[1], R = 217, out = "", i, p, a, u;
  var up = mix(UPL, LOL.map(function (q, k) { return [UPL[k][0], at(LOL, k / 12).y - 6]; }), bl), AP = up.concat(LOL.slice(1, -1).reverse());
  var X0 = o.x0 == null ? -20 : o.x0, X1 = o.x1 == null ? 1140 : o.x1, Y0 = o.y0 == null ? -300 : o.y0, Y1 = o.y1 == null ? 1160 : o.y1, W = X1 - X0;
  // the skin field: planes, folds, the lit cheek, the shaded inner corner
  out += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + (Y1 - Y0) + '" fill="' + (red > .5 ? "#ecb79c" : SK) + '"/>';
  out += soft([[X0 - 60, Y0], [300, -40], [800, -30], [X1 + 60, 60], [X1 + 60, Y0 - 60], [X0 - 60, Y0 - 60]], "#c98b6b", .5, 40) + soft([[-60, 260], [120, 160], [420, 60], [820, 70], [1180, 220], [1180, 420], [860, 200], [560, 150], [260, 240], [60, 460]], "#f8d9c4", .9, 24) + soft([[X0 - 60, 480], [30, 520], [70, 700], [200, 900], [-100, 1000]], "#a9674b", .55, 40) + soft([[200, 800], [620, 780], [1100, 660], [1180, 900], [700, 1000], [260, 980]], "#fbe1cf", .85, 40);
  out += soft(AP.map(function (q) { return [583 + (q[0] - 583) * 1.05, 455 + (q[1] - 455) * 1.24]; }), red > .3 ? "#c9574c" : "#c4826a", .35 + red * .3, 14);
  // the crease above and the folds under the lower lid
  var CRS = [[20, 420], [110, 300], [230, 224], [400, 180], [600, 166], [800, 186], [990, 250], [1130, 340]].map(function (q) { return [q[0], q[1] + bl * 26]; });
  out += softL(CRS, "#7a3f2a", 24, .5, 8) + line(CRS, "#6a3526", 4.6) + softL(CRS.map(function (q) { return [q[0], q[1] - 16]; }), "#fff0e4", 10, .7, 4) + line([[250, 176], [420, 136], [620, 124], [820, 146]], "#9c5e46", 2.4, ' opacity=".55"');
  [[[90, 742], [260, 762], [480, 792], [700, 780], [900, 716]], [[60, 700], [140, 790], [320, 860], [540, 880]], [[330, 742], [520, 760], [700, 744], [860, 690]]].forEach(function (q, k) { out += softL(q, "#8d4d36", 14, .32, 8) + line(q, "#9c5e46", 2.2, ' opacity=".55"'); });
  out += hat([[X0 + 40, 480], [60, 700], [140, 880]], 130, .7) + hat([[1090, 560], [1040, 720], [900, 880]], 110, .6) + hat([[110, 316], [240, 236], [420, 194], [620, 184], [820, 206], [1000, 270]], 40, .7, 'msHat2');
  out += grain(X0, 700, X1, Y1, 520, 61, { s: 2, a: .1 }) + grain(X0, Y0 + 200, X1, 160, 300, 62, { s: 1.8, a: -.1 });
  if (o.smear) out += soft([[180, 720], [420, 740], [720, 728], [960, 620], [1060, 600], [980, 760], [700, 860], [380, 850], [190, 800]], "#271c1b", .5 * o.smear, 24);
  if (o.brow !== 0) out += softL([[-10, 10], [230, -130], [560, -170], [860, -110], [1130, 10]], "#6a4330", 90, .4, 14) + brow([[-20, 10], [220, -126], [540, -168], [860, -110], [1150, 26]], function (u) { return lerp(120, 40, u * u); }, 520, 110, function (u, v) { return lerp(-1.2, .3, Math.pow(u, .6)) + v * .5; }, 14);
  // the ball: white, its shade under the lid, the pink corner, the vessels, the iris
  var b = '<rect x="0" y="180" width="1160" height="540" fill="url(#msBall)"/>';
  b += soft([[40, 560], [150, 520], [230, 600], [210, 690], [40, 700]], "#e79a92", .75, 14) + soft([[1010, 380], [1150, 400], [1150, 520], [1000, 510]], "#e79a92", .55, 14);
  if (red) b += '<rect x="0" y="180" width="1160" height="540" fill="url(#msRed)" opacity="' + red + '"/>';
  b += vessels(583, 455, R, Math.round(16 + 54 * red), 5, .7 + red * .7);
  b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 9) + '" fill="#7a5a55" opacity=".35" filter="url(#msB8)"/>' + irisD(cx, cy, R);
  if (o.ulcer) { var ul = o.ulcer, UC = [cx + 46, cy + 62];
    b += '<g opacity="' + ul + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 2) + '" fill="url(#msHaze)"/>' + el(cx + 20, cy + 20, 180, 160, "#dfe6e2", .35, 14);
    // pus settled at the bottom of the front chamber (a flat level), then the crater with its ragged, piled-up edge
    b += '<clipPath id="msHyp"><circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 8) + '"/></clipPath><g clip-path="url(#msHyp)"><path d="M' + (cx - 230) + ' ' + (cy + 142) + ' q230 -14 460 0 v120 h-460 z" fill="#efe3b0" opacity=".9"/><path d="M' + (cx - 200) + ' ' + (cy + 144) + ' q200 -13 400 0" stroke="#fffbe6" stroke-width="5" fill="none" opacity=".9"/></g>';
    var E = [], E2 = []; for (i = 0; i < 26; i++) { a = i / 26 * 6.283; var q = 84 + rnd(i * 3) * 20; E.push([UC[0] + Math.cos(a) * q * 1.12, UC[1] + Math.sin(a) * q * .86]); E2.push([UC[0] + Math.cos(a) * q * .66, UC[1] + 4 + Math.sin(a) * q * .5]); }
    b += soft(E.map(function (q) { return [UC[0] + (q[0] - UC[0]) * 1.5, UC[1] + (q[1] - UC[1]) * 1.5]; }), "#eef0e2", .6, 24) + soft(E, "#f6efcd", .95, 14) + soft(E.map(function (q) { return [UC[0] + (q[0] - UC[0]) * .82, UC[1] + (q[1] - UC[1]) * .82]; }), "#fdf6d8", .95, 8) + soft(E2, "#e3cd86", .9, 8) + soft(E2.map(function (q) { return [UC[0] + 6 + (q[0] - UC[0]) * .6, UC[1] + 6 + (q[1] - UC[1]) * .55]; }), "#a98a48", .65, 8);
    b += softL(E2.slice(12, 25), "#8a6f35", 5, .55, 2) + softL(E2.slice(1, 11), "#fffdf0", 6, .9, 2);
    for (i = 0; i < 90; i++) { a = rnd(i * 3) * 6.283; q = Math.pow(rnd(i * 7), .6) * 108; b += el(UC[0] + Math.cos(a) * q * 1.1, UC[1] + Math.sin(a) * q * .82, 1.6 + rnd(i) * 6, 1.4 + rnd(i * 2) * 4, i % 2 ? "#fffdf0" : "#cdb873", .5, i % 3 ? 1 : 2); }
    for (i = 0; i < 46; i++) { a = i / 46 * 6.283; b += softL([[UC[0] + Math.cos(a) * 92, UC[1] + Math.sin(a) * 72], [UC[0] + Math.cos(a + .06) * (128 + rnd(i) * 40), UC[1] + Math.sin(a + .06) * (100 + rnd(i) * 32)]], "#fbf9e8", 3, .5, 1); }
    // the ring of fine red vessels hugging the cornea
    for (i = 0; i < 90; i++) { a = i / 90 * 6.283 + rnd(i) * .05; b += line([[cx + Math.cos(a) * (R + 2), cy + Math.sin(a) * (R + 2)], [cx + Math.cos(a + .02) * (R + 26), cy + Math.sin(a + .02) * (R + 26)], [cx + Math.cos(a - .02) * (R + 44 + rnd(i * 3) * 40), cy + Math.sin(a - .02) * (R + 44 + rnd(i * 3) * 40)]], "#b3282a", 1.6 + rnd(i * 7) * 1.6, ' opacity=".55"'); } b += '</g>'; }
  if (o.scratch) { var SC = [[[cx - 128, cy - 96], [cx - 50, cy - 40], [cx + 36, cy + 28], [cx + 122, cy + 92]], [[cx - 84, cy - 128], [cx - 6, cy - 66], [cx + 82, cy + 2], [cx + 142, cy + 40]], [[cx - 150, cy - 34], [cx - 76, cy + 22], [cx + 4, cy + 88], [cx + 60, cy + 132]]];
    SC.forEach(function (q, k) { var k1 = clamp(o.scratch * 3 - k), Q = []; for (var m = 0; m <= 14; m++) { var z = at(q, m / 14 * k1); Q.push([z.x + (rnd(m + k * 20) - .5) * 5, z.y + (rnd(m * 3 + k * 20) - .5) * 5]); } if (k1 > .02) b += softL(Q, "#eafff0", 20, .5, 4) + line(Q, "#f7fff9", 8, ' opacity=".95"') + line(Q.map(function (z) { return [z[0] + 2, z[1] + 3]; }), "#3a1c14", 2.6, ' opacity=".75"'); }); }
  // the window reflection and wet lights
  b += '<g opacity="' + (o.ulcer ? .75 : .95) + '"><path d="' + CR([[cx + 6, cy - 142], [cx + 60, cy - 148], [cx + 66, cy - 100], [cx + 10, cy - 92]], true, .5) + '" fill="#fff"/><path d="' + CR([[cx + 72, cy - 146], [cx + 112, cy - 132], [cx + 110, cy - 88], [cx + 76, cy - 98]], true, .5) + '" fill="#fff" opacity=".85"/></g>' + el(cx - 90, cy + 110, 26, 9, "#fff", .4, 4, -30);
  (o.crumbs || []).forEach(function (c, k) { b += crumb(c[0], c[1], c[2], k * 7 + 3); });
  b += softL(up.map(function (q) { return [q[0], q[1] + 16]; }), "#3a1d17", 54, .5, 14) + (o.inner || '');
  // the tear line along the lower lid
  b += softL(LOL.map(function (q) { return [q[0], q[1] - 7]; }), "#fff", 9, o.wet || .5, 2) + softL(LOL.slice(3, 10).map(function (q) { return [q[0], q[1] - 12]; }), "#dff1fb", 14, (o.wet || .3) * .7, 4);
  out += clipTo(AP, b);
  // the caruncle and the inner corner's fold, the waterline (lower margin with the glands' openings)
  if (bl < .8) out += clipTo(AP, solid([[44, 630], [84, 578], [128, 562], [152, 596], [158, 640], [120, 672], [70, 668]], "#e5877f", 2) + el(100, 604, 18, 10, "#fff", .7, 2) + el(128, 640, 10, 6, "#fff", .8, 1) + line([[158, 560], [186, 604], [178, 660]], "#b9574f", 3, ' opacity=".7"') + vessels(110, 620, 40, 10, 9, .6));
  var WL = LOL.concat([[1100, 486], [1000, 552], [910, 602], [806, 650], [704, 682], [582, 706], [460, 708], [340, 690], [240, 682], [150, 694], [86, 692]]); out += '<path d="' + CR(WL, true) + '" fill="' + (red > .3 ? "#e8857c" : "#f0b7a8") + '" stroke="#8a4a3c" stroke-width="2.2"/>' + softL(LOL.slice(2, 12).map(function (q) { return [q[0], q[1] + 10]; }), "#fff", 5, .75, 1);
  for (i = 0; i < 26; i++) { p = at(LOL, .16 + i / 26 * .74); out += '<circle cx="' + f(p.x) + '" cy="' + f(p.y + 17) + '" r="2.4" fill="#b9574f" opacity=".7"/>'; }
  if (o.kohl && window.KO) out += KO.eyeKohl(o, up, LOL);
  out += line(up, "#2a1510", 7) + softL(up.map(function (q) { return [q[0], q[1] - 7]; }), "#c4715e", 8, .6, 2);
  if (bl > .15) { var LG = clamp((bl - .15) * 1.4); out += clipTo([[60, 560], [150, 380], [330, 262], [583, 232], [840, 262], [1010, 360], [1110, 470]].concat(up.slice().reverse()), softL(up.map(function (q) { return [q[0], q[1] - 34]; }), "#6d3b36", 90, .5 * LG, 24) + soft(up.map(function (q) { return [583 + (q[0] - 583) * .62, q[1] - 150 + (q[1] - 455) * -.2]; }).concat([[780, 330], [583, 300], [380, 340]]), "#fff0e4", .75 * LG, 24)); }
  // the lashes: lower ones curve down, upper ones sweep up over the fold, stuck in groups when coated
  var lw = 5 + coat * 4.2;
  out += lashRow(LOL, 50, lw * .7, function (u) { return 1.57 + lerp(.95, -1.05, u); }, function () { return 104; }, function (u) { return lerp(.5, -.8, u); }, { seed: 2, coat: coat * .8, dy: 24, u0: .13, u1: .93 });
  out += lashRow(up, 84, lw, function (u) { return lerp(-1.57 + lerp(-.85, .95, u), 1.57 + lerp(.8, -.85, u), bl); }, function (u) { return 128 + 70 * Math.sin(u * 2.6 + .25); }, function (u) { return lerp(lerp(-.7, .85, u), lerp(.6, -.8, u), bl); }, { seed: 6, coat: coat, u0: .05, u1: .97 });
  if (coat > .5) for (i = 0; i < 20; i++) { p = at(LOL, .15 + rnd(i * 3) * .75); out += crumb(p.x + (rnd(i) - .5) * 40, p.y + 40 + rnd(i * 5) * 130, 4 + rnd(i * 7) * 8, i + 300); }
  return out; }
function eyeAt(x, y, s, o) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * 1000) / 1000 + ') translate(-583 -455)', openEye(o)); }

return { DEFS: DEFS, soft: soft, softL: softL, el: el, hat: hat, at: at, mix: mix, grain: grain, crumb: crumb, lash: lash, brow: brow, sleepFace: sleepFace, wand: wand, tube: tube, shadow: shadow, lashRow: lashRow, UPL: UPL, LOL: LOL, closedMacro: closedMacro, openEye: openEye, eyeAt: eyeAt, irisD: irisD, vessels: vessels,
  rnd: rnd, f: f, lerp: lerp, clamp: clamp, now: now, uid: uid, HAIRC: HAIRC, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, MASC: MASC, MASCL: MASCL, SK: SK, SKD: SKD, SKDD: SKDD } };
})();
KH.DEFS += MS.DEFS;
