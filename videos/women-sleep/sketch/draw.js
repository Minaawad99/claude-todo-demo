/* «نوم الستات» (women-sleep) — the bedroom. Drawn after real photos and night footage (refs/SOURCES.md): the whole bed seen from above
   (walnut headboard with posts, two pillows, bedside tables, plank floor), a couple filmed asleep from a high angle with both lamps on,
   and a woman asleep with her hair spread over the pillow. Helpers from KH (the locked look) and SM. Static layers are cached; the
   breathing, the lamps' flicker and the clock's hand move. */
var WS = (function () {
var K = KH, f = K.f, line = K.line, solid = K.solid, shape = K.shape, vol = K.vol, CR = K.CR, G = K.G, place = K.place, rnd = K.rnd, lock = K.lock, INK = "#2a2016";
var P = SM.P, R = SM.R, E = SM.E, L = SM.L, mix = SM.mix, dark = SM.dark, lite = SM.lite, S = SM.S;
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function D(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex || "") + "/>"; }
var CACHE = {}; function cache(n, fn) { return CACHE[n] || (CACHE[n] = fn()); }
var CN = 0; function clip(d, inner) { var id = "wsc" + (++CN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + "</g>"; }
var DEFS = '<defs>' +
  '<filter id="wsB1" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1500" height="1700"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="wsB4" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1500" height="1700"><feGaussianBlur stdDeviation="5"/></filter><filter id="wsB9" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1500" height="1700"><feGaussianBlur stdDeviation="11"/></filter>' +
  '<radialGradient id="wsLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffcf78" stop-opacity=".5"/><stop offset=".65" stop-color="#ffb04a" stop-opacity=".16"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="wsShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cf86"/><stop offset=".55" stop-color="#fff2c6"/><stop offset="1" stop-color="#ffd98a"/></linearGradient>' +
  '<linearGradient id="wsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33475a"/><stop offset="1" stop-color="#5a7080"/></linearGradient>' +
  '<linearGradient id="wsDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d9bd"/><stop offset="1" stop-color="#d8c7a2"/></linearGradient>' +
  '<radialGradient id="wsNight" cx=".5" cy=".42" r=".75"><stop offset=".38" stop-color="#101a38" stop-opacity="0"/><stop offset=".78" stop-color="#101a38" stop-opacity=".34"/><stop offset="1" stop-color="#0b1230" stop-opacity=".68"/></radialGradient>' +
  '<linearGradient id="wsDv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9db7c8"/><stop offset=".5" stop-color="#7d9bb0"/><stop offset="1" stop-color="#55738a"/></linearGradient>' +
  '<linearGradient id="wsGlassW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="#cfe6ee" stop-opacity=".28"/><stop offset=".7" stop-color="#9cc4d2" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>' +
  '<pattern id="wsSprig" width="46" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><g fill="#f3ead6" stroke="none"><path d="M10 30 C12 20 16 12 22 6" stroke="#f3ead6" stroke-width="1.2" fill="none"/><ellipse cx="13" cy="21" rx="2" ry="4.6" transform="rotate(-52 13 21)"/><ellipse cx="20.5" cy="17" rx="2" ry="4.6" transform="rotate(58 20.5 17)"/><ellipse cx="16" cy="12.6" rx="1.8" ry="4.2" transform="rotate(-44 16 12.6)"/><ellipse cx="23" cy="4.4" rx="1.8" ry="4" transform="rotate(32 23 4.4)"/><circle cx="36" cy="40" r="2.1" fill="#e5b76a"/><circle cx="36" cy="35.6" r="2"/><circle cx="40" cy="38.6" r="2"/><circle cx="38.6" cy="43.6" r="2"/><circle cx="33.4" cy="43.6" r="2"/><circle cx="32" cy="38.6" r="2"/></g></pattern>' +
  '<pattern id="wsPaper" width="44" height="58" patternUnits="userSpaceOnUse"><path d="M22 6 C30 14 30 22 22 30 C14 22 14 14 22 6 M22 30 V50 M22 40 C16 36 12 38 9 43 M22 40 C28 36 32 38 35 43" stroke="#cfdbe0" stroke-width="1.3" fill="none" opacity=".26"/><circle cx="22" cy="18" r="2.4" fill="#cfdbe0" opacity=".26"/></pattern>' +
  '</defs>';

// ── wood: a board with its grain, a few knots, light on the top edge (after the walnut headboard and the floor of the photos) ──
function wood(x, y, w, h, col, seed, o) { o = o || {}; var r = S(seed), vert = o.vert == null ? h > w : o.vert, n = Math.round((vert ? w : h) / (o.gap || 3.4)), g = "", i, j, kx = r(.25, .75), ky = r(.25, .75), kn = r() < (o.knot == null ? .5 : o.knot);
  for (i = 0; i < n; i++) { var u = (i + r(.2, .8)) / n, p = [], am = r(.4, 1.8), ph = r(0, 6), lw = r(.5, 1.5), c = r() < .62 ? dark(col, r(.18, .5)) : lite(col, r(.1, .32));
    for (j = 0; j <= 6; j++) { var v = j / 6, q = (vert ? w : h) * u + Math.sin(v * 5 + ph) * am; if (kn) { var d = (vert ? [q - w * kx, h * (v - ky)] : [h * u - h * ky, w * (v - kx)]), a = Math.exp(-(d[1] * d[1]) / 420); q += (d[0] > 0 ? 1 : -1) * a * 5 * Math.exp(-Math.abs(d[0]) / 9); } p.push(vert ? [x + q, y + h * v] : [x + w * v, y + q]); }
    g += line(p, c, f(lw), ' opacity="' + r(.35, .8).toFixed(2) + '"'); }
  if (kn) { var kxx = vert ? x + w * kx : x + w * kx, kyy = vert ? y + h * ky : y + h * ky; g += E(kxx, kyy, vert ? 2.6 : 4.4, vert ? 5 : 2.4, dark(col, .55), 0) + E(kxx, kyy, vert ? 4.4 : 7.4, vert ? 8 : 4, "none", 0, ' stroke="' + dark(col, .4) + '" stroke-width=".9"'); }
  return R(x, y, w, h, col, 0) + clip("M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z", g) + R(x, y, w, h, "url(#" + (o.grad || "smFace") + ")", 0) + (o.sw === 0 ? "" : R(x, y, w, h, "none", o.sw || 1.6)); }

// ── one fold of cloth: a blurred shadow, its dark crease, a light ridge beside it ──
// (tapered to nothing at both ends, as a real crease is)
function spl(p, n) { var m = p.length - 1, o = [], i; for (i = 0; i < n; i++) { var u = i / (n - 1) * m, a = Math.min(m - 1, Math.floor(u)), k = u - a, g = function (j) { return p[clamp01(j, m)]; }, A = g(a - 1), B = g(a), C = g(a + 1), E0 = g(a + 2), h = function (d) { return .5 * (2 * B[d] + (C[d] - A[d]) * k + (2 * A[d] - 5 * B[d] + 4 * C[d] - E0[d]) * k * k + (3 * B[d] - A[d] - 3 * C[d] + E0[d]) * k * k * k); }; o.push([h(0), h(1)]); } return o; }
function clamp01(j, m) { return Math.max(0, Math.min(m, j)); }
function taper(p, w, k0) { var q = spl(p, 14), n = q.length, a = [], b = []; for (var i = 0; i < n; i++) { var u = i / (n - 1), A = q[Math.max(0, i - 1)], B = q[Math.min(n - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, h = w / 2 * Math.pow(Math.sin(Math.PI * lerp(k0 || .04, .97, u)), .8); a.push([q[i][0] - dy / l * h, q[i][1] + dx / l * h]); b.unshift([q[i][0] + dy / l * h, q[i][1] - dx / l * h]); }
  return "M" + a.concat(b).map(function (z) { return f(z[0]) + " " + f(z[1]); }).join("L") + "Z"; }
function fold(p, w, o) { o = o || {}; var c = o.col || "#1d3145", hi = o.hi || "#fff", dx = o.dx == null ? -w * .5 : o.dx, dy = o.dy == null ? -w * .62 : o.dy, mv = function (k) { return p.map(function (q) { return [q[0] + dx * k, q[1] + dy * k]; }); };
  return D(taper(mv(-.35), w * 1.5), c, 0, ' opacity="' + (o.op || .34) + '" filter="url(#' + (w > 8 ? "wsB4" : "wsB1") + ')"') + D(taper(mv(.9), w * .9), hi, 0, ' opacity="' + (o.hop || .5) + '" filter="url(#wsB1)"') + D(taper(p, Math.max(1.1, w * .2)), c, 0, ' opacity="' + (o.cr || .6) + '"'); }

// ── a pillow pressed by a head: puffed corners, piping round the edge, folds running from the dent out to the edges ──
function pillow(cx, cy, w, h, o) { o = o || {}; var W = w / 2, H = h / 2, col = o.col || "#f4efe4", sh = o.sh || "#8f8a86", r = S(o.seed || 3), out = "", i;
  var p = [[-W, -H * .98], [-W * .6, -H * .9], [0, -H * .96], [W * .62, -H * .9], [W, -H * .98], [W * .95, -H * .5], [W * .97, 0], [W * .95, H * .55], [W * 1.01, H], [W * .55, H * .93], [0, H * .98], [-W * .58, H * .93], [-W * 1.01, H], [-W * .95, H * .5], [-W * .97, 0], [-W * .95, -H * .5]].map(function (q) { return [cx + q[0], cy + q[1]]; });
  out += D(CR(p.map(function (q) { return [q[0] + 5, q[1] + 9]; }), true), "#141c30", 0, ' opacity=".4" filter="url(#wsB4)"') + D(CR(p, true), col, 0);
  var inn = E(cx, cy + H * .1, W * .5, H * .62, sh, 0, ' opacity=".42" filter="url(#wsB9)"');
  if (o.stripe) for (i = -8; i <= 8; i++) { var sx = cx + i * W / 8.5; inn += line([[sx - i * .6, cy - H], [sx + i * .5, cy], [sx - i * .6, cy + H]], o.stripe, 2, ' opacity=".55"') + line([[sx - i * .6 + 4, cy - H], [sx + i * .5 + 4, cy], [sx - i * .6 + 4, cy + H]], o.stripe, .8, ' opacity=".5"'); }
  for (i = 0; i < 30; i++) { var a = i / 30 * 6.283 + r(-.08, .08), k0 = r(.42, .62), k1 = r(.78, .98), ca = Math.cos(a), sa = Math.sin(a), b = r(-.16, .16), m = (k0 + k1) / 2;
    inn += fold([[cx + ca * W * k0, cy + sa * H * k0], [cx + Math.cos(a + b) * W * m, cy + Math.sin(a + b) * H * m], [cx + ca * W * k1, cy + sa * H * k1]], r(2.5, 6.5), { col: sh, op: .5, cr: .5, hop: .9 }); }
  out += clip(CR(p, true), inn) + D(CR(p, true), "url(#khv)", 0) + D(CR(p, true), "none", 2.1);
  var q = p.map(function (z) { return [cx + (z[0] - cx) * .945, cy + (z[1] - cy) * .93]; }); out += D(CR(q, true), "none", 0, ' stroke="' + (o.pipe || "#b9a887") + '" stroke-width="1.5" stroke-dasharray="4 2.6"') + D(CR(p.map(function (z) { return [cx + (z[0] - cx) * .985, cy + (z[1] - cy) * .98]; }), true), "none", 0, ' stroke="#fff" stroke-width="1.6" opacity=".75"');
  return out; }

// ── a bedside lamp, lit: pleated shade with its rims, the bulb's light inside, a glazed ceramic base, a brass neck, the pull chain ──
function lamp(x, y, s, o) { o = o || {}; var on = o.on == null ? 1 : o.on, g = "", i, fl = 1 + .03 * Math.sin(now() * 7) * on;
  if (on && !o.noGlow) g += '<ellipse cx="0" cy="-84" rx="' + f(150 * fl) + '" ry="' + f(140 * fl) + '" fill="url(#wsLamp)"/>';
  g += E(2, 1, 25, 5, "#1a130c", 0, ' opacity=".4"') + D("M-17 0 C-17 -4 -13 -6 -9 -7 C-24 -14 -25 -34 -9 -43 C-6 -45 -5 -47 -5 -50 H5 C5 -47 6 -45 9 -43 C25 -34 24 -14 9 -7 C13 -6 17 -4 17 0Z", o.base || "#3f7a80", 1.8) + D("M-17 0 C-17 -4 -13 -6 -9 -7 C-24 -14 -25 -34 -9 -43 C-6 -45 -5 -47 -5 -50 H5 C5 -47 6 -45 9 -43 C25 -34 24 -14 9 -7 C13 -6 17 -4 17 0Z", "url(#smCyl)", 0);
  for (i = 0; i < 5; i++) g += '<path d="M' + (-19 + i * .8) + " " + (-16 - i * 4.4) + " Q0 " + (-11 - i * 4.4) + " " + (19 - i * .8) + " " + (-16 - i * 4.4) + '" stroke="#e9dfc6" stroke-width="' + (i % 2 ? .8 : 1.5) + '" fill="none" opacity=".7"/>';
  g += E(-9, -31, 3.4, 7, "#fff", 0, ' opacity=".6" transform="rotate(18 -9 -31)"') + R(-4.4, -62, 8.8, 13, "#c9a04e", 1.3) + R(-4.4, -62, 8.8, 13, "url(#smCyl)", 0) + L(-4, -56, 4, -56, "#7a5a1e", .9);
  g += D("M-21 -124 L21 -124 L36 -62 Q0 -52 -36 -62Z", on ? "url(#wsShade)" : "#e5d7b6", 1.9);
  for (i = -7; i <= 7; i++) g += L(i * 2.9, -123.6, i * 5, -61 + 4 * (1 - i * i / 49), on ? "#d99a45" : "#a8946a", i % 2 ? .7 : 1.1, ' opacity=".55"');
  if (on) g += E(0, -82, 15, 20, "#fffbe6", 0, ' opacity=".85" filter="url(#wsB4)"');
  g += '<path d="M-36 -62 Q0 -52 36 -62 L35 -66 Q0 -56 -35 -66Z" fill="#b98a4a" stroke="' + INK + '" stroke-width="1.2"/>' + R(-21.5, -127, 43, 4.6, "#b98a4a", 1.3) + L(10, -56, 10, -40, "#c9a04e", 1, ' stroke-dasharray="1.6 1.6"') + E(10, -38, 2, 2.6, "#d9b25e", .9);
  return place(x, y, s, g); }

// a glass of water, seen a little from above
function water(x, y, s) { return place(x, y, s, E(3, 1, 14, 4, "#1a130c", 0, ' opacity=".35"') + D("M-11 -36 L-8.4 -2 Q0 2 8.4 -2 L11 -36Z", "url(#wsGlassW)", 1.4) + D("M-10 -24 L-8.3 -3 Q0 .8 8.3 -3 L10 -24 Q0 -20 -10 -24Z", "#a9d3e2", 0, ' opacity=".75"') + E(0, -24, 10, 2.8, "#d8eef5", .9) + E(0, -36, 11, 3.2, "#fff", 1.3, ' fill-opacity=".35"') + L(-7.6, -32, -6, -6, "#fff", 2, ' opacity=".85"') + L(6.6, -18, 5.6, -7, "#fff", 1, ' opacity=".6"') + E(-3, -12, 1, 1, "#fff", 0) + E(2, -16, .8, .8, "#fff", 0)); }
// a phone lying on the table with its cable, the screen showing the hour
function bedPhone(x, y, s, txt) { return place(x, y, s, '<path d="M0 12 C6 26 -14 30 -8 44 C-4 56 14 58 10 84" stroke="' + INK + '" stroke-width="3.4" fill="none"/><path d="M0 12 C6 26 -14 30 -8 44 C-4 56 14 58 10 84" stroke="#f2ede2" stroke-width="2" fill="none"/>' + D("M-15 -12 L13 -14 L17 10 L-17 12Z", "#1c1f27", 1.5) + D("M-12.6 -10 L11.4 -11.8 L14.4 8 L-14.4 9.8Z", "#2c4a6a", 0) + '<text x="0" y="3" text-anchor="middle" style="direction:ltr;font:800 9px \'Noto Sans\';fill:#eaf3fa">' + (txt || "3:00") + "</text>" + L(-11, -9, -2, -9.6, "#fff", 1, ' opacity=".6"') + R(-3.4, 10, 6.8, 6, "#e9e4d8", 1)); }
// two books and a pair of glasses on top
function books(x, y, s) { var g = E(3, 2, 24, 4, "#1a130c", 0, ' opacity=".35"') + P([[-21, -6], [19, -6], [22, 0], [-22, 0]], "#8a3f34", 1.3) + R(-20, -4.6, 39, 3, "#f2e8d2", 0) + [0, 1, 2].map(function (i) { return L(-19, -4 + i, 18, -4 + i, "#b9a67e", .4); }).join("") + P([[-17, -12], [16, -13], [18, -7], [-18, -6]], "#c7964a", 1.3) + R(-16, -10.6, 32, 3, "#f5edda", 0) + L(-15, -9.4, 15, -9.8, "#b9a67e", .5);
  return place(x, y, s, g + E(-6, -16, 5.6, 3.6, "#dfeef2", 1.4, ' fill-opacity=".5"') + E(7, -16.4, 5.6, 3.6, "#dfeef2", 1.4, ' fill-opacity=".5"') + '<path d="M-.6 -16.6 Q.6 -18.6 1.6 -16.8 M-11.4 -17 L-16 -12.6 M12.4 -17.4 L17 -13" stroke="' + INK + '" stroke-width="1.3" fill="none"/>'); }
// a pair of slippers from above. kind "m" leather | "w" fluffy with a bow
function slippers(x, y, s, rot, kind) { var g = "", r = S(kind === "w" ? 5 : 9); [-1, 1].forEach(function (sd) { var q = "", c = kind === "w" ? "#dba3a6" : "#8a5a36", sole = [[0, -34], [11, -28], [13, -10], [10, 10], [11, 26], [0, 35], [-11, 26], [-10, 10], [-13, -10], [-11, -28]];
    q += D(CR(sole.map(function (p) { return [p[0] + 4, p[1] + 4]; }), true), "#1a130c", 0, ' opacity=".35" filter="url(#wsB1)"') + solid(sole, kind === "w" ? "#efd9cf" : "#c79b6c", 1.6) + D(CR(sole.map(function (p) { return [p[0] * .8, p[1] * .88]; }), true), "none", 0, ' stroke="' + dark(c, .2) + '" stroke-width=".9" stroke-dasharray="2.4 2"');
    var up = [[0, -36], [12, -30], [15.5, -12], [14.5, 3], [0, 7], [-14.5, 3], [-15.5, -12], [-12, -30]]; q += solid(up, c, 1.7);
    if (kind === "w") { for (var i = 0; i < 70; i++) { var a = r(0, 6.28), d = Math.sqrt(r()) * .94, px = Math.cos(a) * 14 * d, py = -15 + Math.sin(a) * 20 * d; q += L(px, py, px + r(-2.6, 2.6), py + r(1.4, 4), r() < .5 ? "#f6d9d8" : "#b9787c", .9); } q += D("M0 -12 C-8 -19 -12 -12 0 -10 C12 -12 8 -19 0 -12Z", "#a9485a", 1.1) + E(0, -11.4, 2, 2, "#c9687a", .9); }
    else q += D("M-14 2 Q0 9 14 2", "none", 0, ' stroke="#e9c79a" stroke-width="2.4"') + D("M-10 -27 Q0 -20 10 -27", "none", 0, ' stroke="#5a3820" stroke-width="1.1"') + D("M-11.6 -13 Q0 -7 11.6 -13", "none", 0, ' stroke="#5a3820" stroke-width="1" stroke-dasharray="2 1.6"') + L(-7, -26, -9, -10, "#fff", 2, ' opacity=".35"');
    g += G("translate(" + sd * 17 + " " + (sd > 0 ? 5 : 0) + ") rotate(" + sd * 4 + ")", q); }); return place(x, y, s, g, rot); }

// ── a bedside table: top, two drawers with brass knobs, its shade side ──
function table(x, y, w, h, seed) { var c = "#7d5233", o = R(x + 5, y + 20, w, h, "#10182c", 0, ' opacity=".4" filter="url(#wsB4)"') + wood(x, y + 24, w, h - 24, dark(c, .12), seed, { vert: false, gap: 4 });
  o += wood(x - 3, y, w + 6, 24, lite(c, .14), seed + 1, { vert: false, gap: 3, sw: 1.8, knot: 0 }) + R(x - 3, y + 21, w + 6, 6, dark(c, .3), 1.3);
  [0, 1].forEach(function (i) { var dy = y + 34 + i * (h - 40) / 2, dh = (h - 52) / 2; o += wood(x + 7, dy, w - 14, dh, c, seed + 3 + i, { vert: false, gap: 3.6 }) + R(x + 11, dy + 4, w - 22, dh - 8, "none", 0, ' stroke="' + dark(c, .5) + '" stroke-width="1.2"') + L(x + 11, dy + dh - 3.6, x + w - 11, dy + dh - 3.6, "#fff", 1, ' opacity=".3"') + E(x + w / 2 + 1, dy + dh / 2 + 3, 6.5, 4, "#1a130c", 0, ' opacity=".4"') + E(x + w / 2, dy + dh / 2, 5.6, 5.6, "#c9a04e", 1.4) + E(x + w / 2, dy + dh / 2, 5.6, 5.6, "url(#khv)", 0) + E(x + w / 2 - 1.8, dy + dh / 2 - 2, 1.6, 1.3, "#fff", 0); });
  return o; }

// ── THE HOOK: a couple asleep, the whole bed from above at night ──────────────────────────────────────────────────────────
// o.sleep 0..1 how asleep, o.wake = her eyes open a little, o.restless, o.noPeople
var HIM = { base: "pajamas", print: { kind: "stripe", col: "#e6efe2", col2: "#35563f", step: 11 }, printPants: { kind: "stripe", col: "#e6efe2", col2: "#35563f", step: 11 }, piping: "#f3ead6", colors: { shirt: "#7c9c80", shirtD: "#54745a", pants: "#7c9c80", pantsD: "#54745a", hair: "#2a211b", hairL: "#5a4a3c" } },
    HER = { base: "womanPajamas", colors: { hair: "#2a1810", hairL: "#62412c" } };
function room() { return cache("room", function () { var o = "", i, r = S(77);
  o += R(0, 0, 640, 190, "url(#wsWall)", 0) + R(0, 0, 640, 190, "url(#wsPaper)", 0) + R(0, 168, 640, 9, "#d9cfb8", 1.2) + R(0, 168, 640, 3, "#fff", 0, ' opacity=".5"');
  // the plank floor, both sides of the bed
  for (i = 0; i < 9; i++) { var y = 177 + i * 70; [[-30, 130], [520, 150]].forEach(function (b, j) { var off = (i * 47 + j * 31) % 90; o += wood(b[0], y, b[1], 70, mix("#8a6440", "#6f4d31", r()), 300 + i * 7 + j, { vert: false, gap: 4.4, sw: 1.4, knot: .6 }) + L(b[0] + 20 + off, y, b[0] + 20 + off, y + 70, INK, 1.3) + E(b[0] + 14 + off, y + 8, 1.3, 1.3, "#2a1a10", 0) + E(b[0] + 26 + off, y + 62, 1.3, 1.3, "#2a1a10", 0); }); }
  return o; }); }
function headboard(x0, x1, yT, yB) { return cache("hb" + [x0, x1, yT, yB].join("_"), function () { var c = "#6a4128", w = x1 - x0, cx = (x0 + x1) / 2, o = "", i;
  var arch = "M" + x0 + " " + yB + " V" + (yT + 26) + " C" + (x0 + w * .16) + " " + (yT + 20) + " " + (x0 + w * .28) + " " + (yT - 4) + " " + cx + " " + (yT - 6) + " C" + (x1 - w * .28) + " " + (yT - 4) + " " + (x1 - w * .16) + " " + (yT + 20) + " " + x1 + " " + (yT + 26) + " V" + yB + "Z";
  o += D(arch, "#0e1526", 0, ' opacity=".5" transform="translate(7 10)" filter="url(#wsB4)"') + D(arch, c, 2.4) + clip(arch, wood(x0, yT - 10, w, yB - yT + 10, c, 41, { vert: false, gap: 3, sw: 0, knot: 0 }));
  o += '<path d="M' + x0 + " " + (yT + 34) + " C" + (x0 + w * .16) + " " + (yT + 28) + " " + (x0 + w * .28) + " " + (yT + 4) + " " + cx + " " + (yT + 2) + " C" + (x1 - w * .28) + " " + (yT + 4) + " " + (x1 - w * .16) + " " + (yT + 28) + " " + x1 + " " + (yT + 34) + '" stroke="#a87650" stroke-width="2.6" fill="none"/><path d="M' + x0 + " " + (yT + 38) + " C" + (x0 + w * .16) + " " + (yT + 32) + " " + (x0 + w * .28) + " " + (yT + 8) + " " + cx + " " + (yT + 6) + " C" + (x1 - w * .28) + " " + (yT + 8) + " " + (x1 - w * .16) + " " + (yT + 32) + " " + x1 + " " + (yT + 38) + '" stroke="#2c180c" stroke-width="2" fill="none"/>';
  // carved leaves in the middle of the arch
  for (i = -3; i <= 3; i++) if (i) o += G("translate(" + (cx + i * 15) + " " + (yT + 21 + Math.abs(i) * 1.4) + ") rotate(" + (i * 9 + (i > 0 ? 62 : -62)) + ")", D("M0 9 C-5 3 -5 -5 0 -10 C5 -5 5 3 0 9Z", "#8a5a38", 1.2) + L(0, 7, 0, -8, "#2c180c", .9) + L(-1.6, 4, -2, -5, "#d09a6c", 1, ' opacity=".8"'));
  o += E(cx, yT + 20, 7, 7, "#8a5a38", 1.5) + E(cx, yT + 20, 7, 7, "url(#khv)", 0) + E(cx, yT + 20, 2.6, 2.6, "#c58a58", 1);
  var n = 3, pw = (w - 70) / n; for (i = 0; i < n; i++) { var px = x0 + 26 + i * (pw + 9), py = yT + 44 + (i === 1 ? -6 : 0); o += R(px, py, pw, yB - py, "#2c180c", 0) + wood(px + 4, py + 4, pw - 8, yB - py, "#754a2e", 50 + i, { vert: true, gap: 3.4, sw: 1.3 }) + L(px + 5, py + 5.6, px + pw - 5, py + 5.6, "#d09a6c", 1.6, ' opacity=".7"'); }
  [x0 - 4, x1 - 14].forEach(function (px, j) { o += wood(px, yT + 8, 18, yB - yT - 8, "#5d3822", 60 + j, { vert: true, gap: 2.8, sw: 2, grad: "smCyl", knot: 0 }) + R(px - 3, yT + 4, 24, 7, "#8a5a38", 1.6) + E(px + 9, yT - 7, 10.5, 11.5, "#754a2e", 1.9) + E(px + 9, yT - 7, 10.5, 11.5, "url(#khv)", 0) + E(px + 5.6, yT - 11.6, 2.6, 2, "#fff", 0, ' opacity=".7"') + R(px + 5, yT - 21, 8, 4, "#8a5a38", 1.2); });
  return o; }); }
// her hair, spread over the pillow lock by lock (after the photo of the woman asleep): (x, y) the middle of the head, s the head's scale
var HCOL = ["#1f120c", "#2a1810", "#3b2519", "#4d3122", "#62412c", "#35211a", "#2b1a13", "#7a5238"];
// one clump: strands that leave the scalp side by side, bend together and close to a point
function clump(p, w0, n, seed, o) { o = o || {}; var r = S(seed), q = spl(p, 12), m = q.length, out = "", nr = q.map(function (z, i) { var A = q[Math.max(0, i - 1)], B = q[Math.min(m - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; }), W = function (u) { return w0 * Math.pow(1 - u, .9) * (.9 + .3 * Math.sin(u * 3.1)); }, a = [], b = [];
  q.forEach(function (z, i) { var h = W(i / (m - 1)) * .5; a.push([z[0] + nr[i][0] * h, z[1] + nr[i][1] * h]); b.unshift([z[0] - nr[i][0] * h, z[1] - nr[i][1] * h]); });
  out += D(CR(a.concat(b), true), o.base || "#22140d", 0);
  for (var k = 0; k < n; k++) { var v = r(-.5, .5), e = Math.round((m - 1) * (1 - Math.pow(r(), 3) * .3)), pt = [], br = .05 * w0 * r(-1, 1); for (i = 0; i <= e; i++) { var u = i / (m - 1), h2 = W(u) * v + br * u * u; pt.push([q[i][0] + nr[i][0] * h2, q[i][1] + nr[i][1] * h2]); }
    var lit = Math.abs(v + .12) < .2; out += line(pt, HCOL[Math.floor(r() * (lit ? 8 : 7))], r(.5, 1.35).toFixed(1), ' opacity="' + r(.75, 1).toFixed(2) + '"'); if (lit && r() < .55) out += line(pt.slice(Math.floor(e * .22), Math.floor(e * .62)), "#c99a72", r(.6, 1.2).toFixed(1), ' opacity="' + r(.35, .7).toFixed(2) + '"'); }
  return out; }
function hairSpread(x, y, s, o) { o = o || {}; var key = "hair" + [x, y, s, o.seed || 1].join("_"); return cache(key, function () { var r = S(o.seed || 11), out = "", dk = "", N = 26, i, j, LK = [], sil = [];
  for (i = 0; i < N; i++) { var a = lerp(-222, 42, i / (N - 1)) + r(-3, 3), ra = a * Math.PI / 180, up = Math.max(0, -Math.sin(ra)), L0 = 84 - 26 * up + 9 * Math.sin(i * 1.7) + r(-5, 5), sd = Math.cos(ra) >= 0 ? 1 : -1, p = [], cv = (.85 + .4 * Math.sin(i * .8)) * sd;
    for (j = 0; j <= 5; j++) { var v = j / 5, aa = ra + cv * v * v + .2 * sd * Math.sin(v * 6.2 + i * .5) * v, d = 6 + L0 * v; p.push([x + Math.cos(aa) * d * s * 1.06, y + (Math.sin(aa) * d * .92 + 10 * v * v) * s]); } LK.push([p, r(25, 31) * s, i]); sil.push([p[3][0], p[3][1]]); }
  LK.sort(function (a, b) { return (a[2] * 11 % 7) - (b[2] * 11 % 7); });
  LK.forEach(function (q) { dk += line(q[0].map(function (z) { return [z[0] + 4, z[1] + 8]; }), "#1a1420", 15, ' opacity=".26" filter="url(#wsB4)"'); });
  dk += D(CR(sil, true), "#22140d", 0);
  LK.forEach(function (q) { out += clump(q[0], q[1], 42, q[2] * 3 + 5); });
  for (i = 0; i < 18; i++) { var b = r(-205, 25) * Math.PI / 180, c2 = r(-.6, .6); out += line([0, 1, 2, 3].map(function (k) { var d2 = (54 + k * 10) * s, b2 = b + c2 * k / 3; return [x + Math.cos(b2) * d2 * 1.06, y + Math.sin(b2) * d2 * .9 + k * 2]; }), "#3b2519", .8, ' opacity=".65"'); }
  return dk + E(x, y, 27 * s, 32 * s, "#22140d", 0) + out; }); }
// the hair beside her face, over the kit's side hair, falling to the pillow and the shoulder
function hairFront(x, y, s, rot) { return cache("hf" + [s].join("_"), function () { var g = ""; [[-1, [[2, -29], [-17, -20], [-23, 6], [-30, 26], [-45, 43], [-50, 60]], 17, 3], [-1, [[-14, -22], [-23.5, -6], [-26, 14], [-36, 30], [-56, 38]], 13, 8], [1, [[1, -29], [17, -20], [23, 4], [27, 22], [40, 37], [54, 42]], 17, 5], [1, [[13, -24], [22.6, -8], [26.5, 12], [34, 34], [36, 52], [44, 66]], 14, 9]].forEach(function (q) { g += line(q[1].map(function (z) { return [z[0] + 2, z[1] + 3]; }), "#1a1420", 9, ' opacity=".28" filter="url(#wsB1)"') + clump(q[1], q[2], 26, q[3] * 7 + 2); }); return g; }).replace(/^/, '<g transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(rot || 0) + ") scale(" + s + ')">') + "</g>"; }

// the duvet over two people lying on their backs. xs = the middles of the bodies, yH the hem, hip the hips' height, s their scale
function duvet(o) { var x0 = o.x0, x1 = o.x1, y0 = o.y0, yb = 800, xs = o.xs, s = o.s, hip = o.hip; return cache("dv" + [x0, x1, y0, xs.join("-"), o.key || ""].join("_"), function () { var out = "", r = S(91), i, W = x1 - x0;
  var top = [[x0 - 12, y0 + 30]]; for (i = 0; i <= 14; i++) { var u = i / 14, x = lerp(x0, x1, u), b = 0; xs.forEach(function (c) { b += 17 * Math.exp(-Math.pow((x - c) / (46 * s), 2)); }); top.push([x, y0 + 26 - b + Math.sin(i * 2.1) * 2.2]); } top.push([x1 + 12, y0 + 31]);
  var side = [[x1 + 17, y0 + 120], [x1 + 11, y0 + 210], [x1 + 18, y0 + 300], [x1 + 12, y0 + 390], [x1 + 14, yb]], sideL = [[x0 - 14, yb], [x0 - 11, y0 + 380], [x0 - 18, y0 + 290], [x0 - 12, y0 + 200], [x0 - 17, y0 + 110]], all = top.concat(side, sideL), d = CR(all, true);
  out += D(d, "#0d1428", 0, ' opacity=".55" transform="translate(6 12)" filter="url(#wsB9)"') + D(d, "url(#wsDv)", 0) + D(d, "url(#wsSprig)", 0, ' opacity=".78"');
  var inn = "";
  // the bodies under it: a light ridge down each trunk and each leg, soft dark valleys beside and between them
  xs.forEach(function (c, k) { var bl = function (p, w, col, op) { inn += line(p, col, w, ' opacity="' + op + '" filter="url(#wsB9)"'); };
    bl([[c - 4, y0 + 40], [c - 6, hip - 10], [c - 10, hip + 20]], 74 * s, "#fff", .2); bl([[c - 20 * s, hip + 10], [c - 25 * s, hip + 120 * s], [c - 30 * s, hip + 205 * s]], 26 * s, "#fff", .34); bl([[c + 16 * s, hip + 10], [c + 17 * s, hip + 110 * s], [c + 20 * s, hip + 205 * s]], 26 * s, "#fff", .28);
    bl([[c - 3, hip + 26], [c - 5, hip + 120 * s], [c - 6, hip + 210 * s]], 13 * s, "#14263a", .62); bl([[c + 52 * s, y0 + 60], [c + 46 * s, hip], [c + 44 * s, hip + 120 * s], [c + 48 * s, hip + 220 * s]], 20 * s, "#14263a", .6); bl([[c - 52 * s, y0 + 60], [c - 48 * s, hip], [c - 52 * s, hip + 120 * s], [c - 56 * s, hip + 220 * s]], 14 * s, "#14263a", .42);
    [-28, 20].forEach(function (fx) { inn += E(c + fx * s, hip + 203 * s, 20 * s, 15 * s, "#fff", 0, ' opacity=".42" filter="url(#wsB4)"') + D("M" + f(c + (fx - 20) * s) + " " + f(hip + 210 * s) + " Q" + f(c + fx * s) + " " + f(hip + 232 * s) + " " + f(c + (fx + 20) * s) + " " + f(hip + 208 * s), "none", 0, ' stroke="#14263a" stroke-width="' + f(7 * s) + '" opacity=".4" filter="url(#wsB4)"'); });
    // folds pulled from the hips and the knees to the sides
    for (i = 0; i < 15; i++) { var yy = hip - 54 + i * 21 * s + r(-7, 7), sg = (i * 5 % 3) - 1 || (i % 2 ? 1 : -1), a0 = c + sg * r(2, 20) * s, a1 = c + sg * r(40, 74) * s, sag = r(16, 54); inn += fold([[a0, yy], [lerp(a0, a1, .4), yy + sag * .22], [lerp(a0, a1, .75), yy + sag * .6], [a1, yy + sag]], r(5, 11), { op: .36, hop: .34, cr: .45 }); }
    inn += fold([[c - 30 * s, hip - 6], [c - 6, hip + 12], [c + 26 * s, hip - 2]], 8, { op: .4 }) + fold([[c - 34 * s, hip + 98 * s], [c - 20 * s, hip + 104 * s], [c - 8 * s, hip + 96 * s]], 6) + fold([[c + 6 * s, hip + 92 * s], [c + 20 * s, hip + 100 * s], [c + 36 * s, hip + 92 * s]], 6); });
  // the valley between them: the cloth hangs there in long folds that meet
  var mx = xs.length > 1 ? (xs[0] + xs[1]) / 2 : 0; if (mx) { inn += line([[mx, y0 + 50], [mx - 3, y0 + 200], [mx + 2, yb]], "#14263a", 34, ' opacity=".5" filter="url(#wsB9)"');
    [[-46, -12, 60, 250], [-30, -6, 74, 200], [-14, 4, 58, 330], [16, -3, 66, 290], [32, 8, 60, 210], [47, 13, 70, 260], [-20, 6, 240, 420], [12, -8, 262, 424]].forEach(function (q, n) { inn += fold([[mx + q[0], y0 + q[2]], [mx + lerp(q[0], q[1], .6) + r(-3, 3), y0 + lerp(q[2], q[3], .4)], [mx + q[1], y0 + q[3]]], n % 2 ? 7 : 10, { op: .5, hop: .42 }); }); }
  // the sides falling over the edge of the bed
  for (i = 0; i < 13; i++) { var ys = y0 + 54 + i * 31 + r(-6, 6), l = r(20, 52); inn += fold([[x0 - 16, ys + r(4, 14)], [x0 + l * .5, ys + 4], [x0 + l, ys - r(0, 9)]], r(4, 9), { op: .44 }) + fold([[x1 + 16, ys + r(8, 20)], [x1 - l * .5, ys + 5], [x1 - l, ys - r(0, 9)]], r(4, 9), { op: .5, hop: .36 }); }
  inn += line([[x0 + 3, y0 + 40], [x0 + 1, y0 + 220], [x0 + 3, yb]], "#14263a", 7, ' opacity=".34" filter="url(#wsB1)"') + line([[x1 - 3, y0 + 40], [x1 - 1, y0 + 220], [x1 - 3, yb]], "#14263a", 9, ' opacity=".42" filter="url(#wsB1)"');
  out += clip(d, inn) + D(d, "none", 2.4);
  // the turned-down hem: the white back of the cover, a scalloped edge and a row of stitched sprigs
  var bot = top.slice().reverse().map(function (p, i2) { return [p[0], p[1] + 46 + Math.sin(i2 * 1.3) * 4]; }), hm = top.concat(bot), hd = "M" + CR(top, false).slice(1) + " L" + CR(bot, false).slice(1) + "Z"; var hin = "";
  out += D(CR(bot, false), "none", 0, ' stroke="#0f1e30" stroke-width="13" opacity=".5" transform="translate(2 6)" filter="url(#wsB4)"') + D(hd, "#f6f1e6", 0);
  for (i = 0; i < 34; i++) { var hx = lerp(x0 - 8, x1 + 8, (i + r(.1, .9)) / 34), t0 = y0 + r(8, 26); hin += fold([[hx, t0], [hx + r(-7, 7), t0 + r(16, 26)], [hx + r(-12, 12), t0 + r(34, 56)]], r(2.5, 6.5), { col: "#7c7f92", op: .44, cr: .4, hop: .9 }); }
  xs.forEach(function (c) { hin += line([[c - 50 * s, y0 + 52], [c, y0 + 34], [c + 50 * s, y0 + 52]], "#fff", 22, ' opacity=".7" filter="url(#wsB4)"') + line([[c + 50 * s, y0 + 20], [c + 62 * s, y0 + 64]], "#5d6278", 18, ' opacity=".36" filter="url(#wsB4)"'); });
  for (i = 0; i < 24; i++) { var q = bot[Math.min(bot.length - 2, 1 + Math.floor((1 - i / 24) * (bot.length - 2)))], u2 = (i + .5) / 24, xq = lerp(x0, x1, u2), b2 = 0; xs.forEach(function (c) { b2 += 17 * Math.exp(-Math.pow((xq - c) / (46 * s), 2)); }); var yq = y0 + 56 - b2; hin += G("translate(" + f(xq) + " " + f(yq) + ") rotate(" + (i % 2 ? 12 : -12) + ")", '<path d="M0 5 C0 0 0 -3 0 -7" stroke="#7b9b74" stroke-width="1.3" fill="none"/><ellipse cx="-3" cy="1" rx="1.3" ry="3.2" fill="#7b9b74" transform="rotate(-50 -3 1)"/><ellipse cx="3" cy="-1" rx="1.3" ry="3.2" fill="#7b9b74" transform="rotate(50 3 -1)"/><circle cx="0" cy="-8.4" r="2.5" fill="#c65f74"/><circle cx="0" cy="-8.4" r=".9" fill="#f3d27a"/>'); }
  out += clip(hd, hin) + D(CR(top, false), "none", 2.2) + D(CR(bot, false), "none", 2) + D(CR(bot.map(function (p) { return [p[0], p[1] - 4]; }), false), "none", 0, ' stroke="#a9485a" stroke-width="1.5" stroke-dasharray="5 3"') + D(CR(top.map(function (p) { return [p[0], p[1] + 3.4]; }), false), "none", 0, ' stroke="#fff" stroke-width="1.8" opacity=".9"');
  return out; }); }
function bedTop(o) { o = o || {}; var t = now(), out = "", s = 1.4, hx1 = 214, hx2 = 428, hipY = 486, b1 = Math.sin(t * 1.5), b2 = Math.sin(t * 1.75 + 1.4), y0 = 372;
  out += room() + headboard(104, 536, 40, 190) + cache("bt1", function () { var q = table(-16, 158, 104, 168, 21) + table(552, 158, 104, 168, 31);
    q += slippers(42, 470, 1.12, 8, "m") + slippers(600, 486, 1.06, -10, "w");
    return q; });
  out += lamp(30, 172, .98) + lamp(611, 172, .98) + SM.clock(73, 156, 20, 3, 0) + books(26, 181, .9).replace("<g", "<g") + water(574, 183, .95) + bedPhone(622, 188, .82, "3:00");
  // the bed: wooden rail, mattress edge, fitted sheet with its folds, pillows
  out += cache("bt2", function () { var q = R(92, 176, 456, 640, "#0d1428", 0, ' opacity=".55" filter="url(#wsB9)"') + wood(92, 178, 456, 640, "#5d3822", 71, { vert: true, gap: 3, sw: 2.2 }), r = S(17), i;
    q += R(101, 168, 438, 640, "#e9e2d2", 2, ' rx="16"') + R(101, 168, 438, 640, "url(#smFace)", 0, ' rx="16"'); q += L(107, 190, 107, 786, "#a99f8c", 1.6, ' stroke-dasharray="7 4"') + L(533, 190, 533, 786, "#a99f8c", 1.6, ' stroke-dasharray="7 4"');
    for (i = 0; i < 22; i++) { var x = r(112, 528), y = r(300, 380); q += fold([[x, y], [x + r(-16, 16), y + r(10, 24)], [x + r(-26, 26), y + r(30, 60)]], r(3, 8), { col: "#857c6e", op: .34, hop: .8 }); }
    q += pillow(212, 246, 208, 156, { seed: 4, stripe: "#9db4a0", pipe: "#54745a" }) + pillow(430, 248, 206, 156, { seed: 8, pipe: "#a9485a" }); return q; });
  if (!o.noPeople) {
    var him = Object.assign({ x: hx1, y: hipY, s: s, outfit: HIM, breath: .5 + .5 * b1, face: { eyes: 0, brows: "neutral", mouth: o.him || "neutral" }, head: { tilt: 5, turn: .25, nod: .28 }, arms: [{ to: [hx1 - 34, 214], elTo: [hx1 - 98, 236], rot: 15, hand: "open" }, { to: [hx1 + 4, 424], elTo: [hx1 + 84, 404], rot: 178, hand: "flat" }] }, o.himO || {});
    var her = Object.assign({ x: hx2, y: hipY + 2, s: s, outfit: HER, fineHair: true, hairBack: false, breath: .5 + .5 * b2, face: { eyes: o.eyes || 0, brows: o.brows || "neutral", mouth: "neutral", tired: true }, head: { tilt: -7, turn: -.35, nod: .28 }, arms: [{ to: [hx2 - 6, 428], elTo: [hx2 - 80, 404], rot: 4, hand: "flat" }, { to: [hx2 + 66, 226], elTo: [hx2 + 96, 306], rot: -112, hand: "open" }] }, o.herO || {});
    var A = PERSON.front(him), B = PERSON.front(her), hA = A.joints.head, hB = B.joints.head;
    out += E(hA[0] + 6, hA[1] + 10, 46, 50, "#3a3f55", 0, ' opacity=".5" filter="url(#wsB4)"') + hairSpread(Math.round(hB[0]), 250, s, {}) + A.svg + B.svg;
    out += hairFront(hB[0], hB[1], s, -7);
    var A2 = PERSON.front(Object.assign({}, him, { split: true })), B2 = PERSON.front(Object.assign({}, her, { split: true }));
    out += G("translate(0 " + f(-1.6 * b1 + .4) + ")", duvet({ x0: 104, x1: 536, y0: y0, xs: [hx1, hx2], s: s, hip: hipY }));
    var sh = function (a, j, i) { var w = j.wr[i], e = j.el[i]; return line([[e[0] + 3, e[1] + 10], [w[0] + 3, w[1] + 12]], "#0f1e30", 24, ' opacity=".42" filter="url(#wsB4)"'); };
    out += clip("M" + (hx1 - 30) + " 340 H" + (hx1 + 110) + " V480 H" + (hx1 - 60) + "Z", sh(A2, A2.joints, 1)) + clip("M0 " + (y0 - 2) + " H640 V786 H0Z", A2.arms[1] + "") + clip("M0 " + (y0 - 2) + " H640 V786 H0Z", sh(B2, B2.joints, 0) + B2.arms[0]);
  }
  // the moon through the window panes on the cover, the lamps' warm light, the night in the corners
  out += '<g opacity=".17" filter="url(#wsB1)" fill="#d7e8ff">' + [[0, 0], [1, 0], [0, 1], [1, 1]].map(function (q) { var x = 352 + q[0] * 74 - q[1] * 42, y = 560 + q[1] * 104 + q[0] * 12; return '<path d="M' + x + " " + y + " l66 11 l-37 92 l-66 -11Z\"/>"; }).join("") + "</g>";
  out += R(0, 0, 640, 786, "url(#wsNight)", 0) + '<ellipse cx="30" cy="96" rx="230" ry="210" fill="url(#wsLamp)" opacity=".5"/><ellipse cx="611" cy="96" rx="230" ry="210" fill="url(#wsLamp)" opacity=".5"/>';
  return out; }

return { DEFS: DEFS, S: S, D: D, cache: cache, clip: clip, wood: wood, fold: fold, pillow: pillow, lamp: lamp, water: water, bedPhone: bedPhone, books: books, slippers: slippers, table: table, room: room, headboard: headboard, hairSpread: hairSpread, hairFront: hairFront, clump: clump, taper: taper, spl: spl, duvet: duvet, bedTop: bedTop, HIM: HIM, HER: HER, clamp: clamp, lerp: lerp, now: now };
})();
if (typeof window !== "undefined") window.WS = WS;
