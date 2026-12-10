/* «ليه البنزين بيغلى؟» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»:
   solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the
   shade side, cast shadows, shine on metal and glass. Every thing is drawn from real photos (refs/SOURCES.md) and every
   map is real: Natural Earth 1:10m coastlines, borders, rivers and lakes (sketch/maps.js, made by tools/mkmaps.py).
   Each drawing works in local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var FP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8432f", GREEN = "#4f7a4a";
var LAND = "#eadcb4", LANDD = "#d9c69a", SEA = "#a9cbd3", SEAD = "#7eaab8", SEAL = "#cfe6ea";
var DEFS = '<defs>' +
  '<pattern id="fph" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="fphw" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V5" stroke="#fff" stroke-width="1" opacity=".35"/></pattern>' +
  '<pattern id="fpwave" width="26" height="12" patternUnits="userSpaceOnUse"><path d="M0 8 q6.5 -5 13 0 t13 0" fill="none" stroke="#4a6f8a" stroke-width="1" opacity=".28"/></pattern>' +
  '<pattern id="fpdots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#7b6440" opacity=".35"/><circle cx="6.5" cy="6" r=".7" fill="#7b6440" opacity=".25"/></pattern>' +
  '<pattern id="fpcorr" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="2.5" height="10" fill="#fff" opacity=".28"/><rect x="2.5" width="2.5" height="10" fill="#2a2016" opacity=".14"/></pattern>' +
  '<radialGradient id="fpv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="fpvs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".25"/></radialGradient>' +
  '<linearGradient id="fpcyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2016" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".45"/><stop offset=".42" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#2a2016" stop-opacity=".22"/><stop offset="1" stop-color="#2a2016" stop-opacity=".45"/></linearGradient>' +
  '<linearGradient id="fpvert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".35"/></linearGradient>' +
  '<linearGradient id="fpchrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".3" stop-color="#c9d0d5"/><stop offset=".5" stop-color="#6f7a82"/><stop offset=".72" stop-color="#dfe4e7"/><stop offset="1" stop-color="#8d979e"/></linearGradient>' +
  '<linearGradient id="fpsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d7dd"/><stop offset="1" stop-color="#93bcc7"/></linearGradient>' +
  '<linearGradient id="fpseaside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc3cc"/><stop offset="1" stop-color="#6f9caa"/></linearGradient>' +
  '<linearGradient id="fpsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e1cf"/><stop offset="1" stop-color="#f4eee1"/></linearGradient>' +
  '<linearGradient id="fpflame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c8361c"/><stop offset=".45" stop-color="#f08a24"/><stop offset=".8" stop-color="#ffd25a"/><stop offset="1" stop-color="#fff3c0"/></linearGradient>' +
  '<linearGradient id="fpheat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c8502a"/><stop offset=".5" stop-color="#e9a64a"/><stop offset="1" stop-color="#f3e0a0"/></linearGradient>' +
  '<radialGradient id="fpsmoke" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#8a847c"/><stop offset=".7" stop-color="#5d5852"/><stop offset="1" stop-color="#46423d"/></radialGradient>' +
  '<radialGradient id="fpglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd25a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd25a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="fpglobe" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#d4ebef"/><stop offset=".7" stop-color="#9cc3cc"/><stop offset="1" stop-color="#6e9aa8"/></radialGradient>' +
  '<radialGradient id="fpglobesh" cx=".38" cy=".32" r=".72"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".45"/></radialGradient>' +
  '<radialGradient id="fpshadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a2016" stop-opacity=".35"/><stop offset="1" stop-color="#2a2016" stop-opacity="0"/></radialGradient>' +
  '<filter id="fpsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/>' +
  '<feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="fpsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="fpsoft8"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="fphalo" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="#f4eee1"/><feComposite in2="d" operator="in" result="h"/><feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
  '</defs>';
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
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function P(pts, closed) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (closed === false ? "" : " Z"); }
function path(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
// a solid part: fill + volume gradient + the «solid» rim filter + ink outline (d = any path)
function solidD(d, fill, sw, grad) { return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (grad || "fpv") + ')"/><path d="' + d + '" fill="#000" filter="url(#fpsol)"/>' + path(d, "none", sw == null ? 2 : sw); }
function solid(pts, fill, sw, grad) { return solidD(CR(pts, true), fill, sw, grad); }
function solidP(pts, fill, sw, grad) { return solidD(P(pts), fill, sw, grad); }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function seg(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipD(d, inner) { var id = "fpc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function txt(x, y, s, size, col, w, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '"' + (ex || "") + '>' + s + '</text>'; }
function halo(inner) { return '<g filter="url(#fphalo)">' + inner + '</g>'; }
function shadow(cx, cy, rx, ry) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#fpshadow)"/>'; }

// ---------------------------------------------------------------- real maps
function proj(name, lon, lat) { var m = FPMAPS[name]; return [(lon - m.lon0) * m.kx, (m.lat1 - lat) * m.ky]; }
// o.col: {A3: fill}; o.hi: A3 drawn stronger; o.grat: graticule step in degrees
function mapView(name, o) {
  o = o || {}; var m = FPMAPS[name], t = now(), out = "", k;
  out += '<rect width="' + m.w + '" height="' + m.h + '" fill="url(#fpsea)"/>';
  out += '<rect x="' + f(-26 + (t * 6) % 26) + '" width="' + (m.w + 30) + '" height="' + m.h + '" fill="url(#fpwave)"/>';
  if (o.grat) { var g = ""; for (var lo = Math.ceil(m.lon0); lo < m.lon0 + m.w / m.kx; lo += o.grat) { var x = proj(name, lo, 0)[0]; g += seg(x, 0, x, m.h, "#4a6f8a", .7, ' opacity=".25" stroke-dasharray="3 5"'); }
    for (var la = Math.floor(m.lat1); la > m.lat1 - m.h / m.ky; la -= o.grat) { var y = proj(name, 0, la)[1]; g += seg(0, y, m.w, y, "#4a6f8a", .7, ' opacity=".25" stroke-dasharray="3 5"'); } out += g; }
  // shallow water along every coast
  var glow = "", land = "", fx = "", ink = "";
  for (k in m.c) { glow += '<path d="' + m.c[k] + '" fill="none" stroke="#e0f0f1" stroke-width="16" opacity=".55" stroke-linejoin="round"/><path d="' + m.c[k] + '" fill="none" stroke="#eef7f6" stroke-width="6" opacity=".7" stroke-linejoin="round"/>';
    var c = (o.col && o.col[k]) || LAND;
    land += '<path d="' + m.c[k] + '" fill="' + c + '"/>';
    fx += '<path d="' + m.c[k] + '" fill="#000"/>';
    ink += '<path d="' + m.c[k] + '" fill="none" stroke="' + INK + '" stroke-width="' + ((o.hi && o.hi.indexOf(k) >= 0) ? 2.4 : 1.5) + '" stroke-linejoin="round"/>'; }
  out += glow + land + '<g opacity=".9">' + Object.keys(m.c).map(function (k) { return '<path d="' + m.c[k] + '" fill="url(#fpdots)"/>'; }).join("") + '</g>';
  out += '<g filter="url(#fpsol)" opacity=".85">' + fx + '</g>';
  out += m.lak.map(function (d) { return '<path d="' + d + '" fill="url(#fpsea)" stroke="' + BLUE + '" stroke-width="1"/>'; }).join("");
  out += m.riv.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#5f8fa8" stroke-width="' + (o.riverW || 1.8) + '" stroke-linecap="round"/>'; }).join("");
  out += ink;
  return out;
}
function mapLabel(x, y, s, size, col, ex) { return halo(txt(x, y, s, size || 22, col || "#6b5636", 800, ' letter-spacing="1"' + (ex || ""))); }
function seaLabel(x, y, s, size, rot) { return halo('<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" transform="rotate(' + (rot || 0) + ' ' + f(x) + ' ' + f(y) + ')" style="font:700 ' + (size || 20) + 'px \'Noto Sans Arabic\';fill:#3e6680">' + s + '</text>'); }
function dot(x, y, col, r) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + (r || 6) + '" fill="' + (col || RED) + '" stroke="#fff" stroke-width="2"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + (r || 6) + '" fill="none" stroke="' + INK + '" stroke-width="1.2"/>'; }
function lane(name, pts, col, w, dash) { var q = pts.map(function (p) { return proj(name, p[0], p[1]); }); return line(q, col || "#fbf8f1", (w || 6) + 4, ' opacity=".8"') + line(q, col === undefined ? ORANGE : col, w || 6, dash ? ' stroke-dasharray="' + dash + '"' : ""); }
// a burst for a strike/explosion on a map: star + glow
function burst(x, y, s, t) { var k = 1 + .12 * Math.sin(t * 9), pts = []; for (var i = 0; i < 16; i++) { var r = (i % 2 ? 9 : 20) * k; pts.push([Math.cos(i / 16 * 6.283) * r, Math.sin(i / 16 * 6.283) * r]); }
  return place(x, y, s, '<circle r="30" fill="url(#fpglow)"/>' + '<path d="' + P(pts) + '" fill="url(#fpflame)" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><circle r="5" fill="#fff3c0"/>'); }

// ---------------------------------------------------------------- the tanker (side view, after a photo of a loaded VLCC:
// bow on the left, long flat deck with pipe runs and catwalk, the manifold crane amidships, accommodation block aft with
// bridge wings, the funnel with its band, lifeboat, black topsides over the red boot-top). Waterline y 0, bow x -300.
function tanker(x, y, s, o) {
  o = o || {}; var t = now(), out = "", rock = o.calm ? 0 : Math.sin(t * 1.3) * .6 + (o.list || 0);
  var deck = [[-300, -66], [-286, -66], [-270, -60], [296, -60]];
  var hull = [[-300, -66], [-286, -66], [-270, -60], [298, -60], [296, -30], [294, 0], [-292, 0], [-296, -30]];
  var g = "";
  // red boot-top band and black topsides
  g += '<path d="' + P(hull) + '" fill="#1f2830"/>';
  g += '<path d="M-294 -30 L296 -30 L294 0 L-292 0 Z" fill="#8a3a2a"/>';
  g += '<path d="' + P(hull) + '" fill="url(#fpvert)"/>';
  for (var i = -250; i < 290; i += 38) g += seg(i, -58, i, -31, "#fff", .7, ' opacity=".12"');
  g += seg(-268, -57, 294, -57, "#fff", 1.6, ' opacity=".35"');
  g += '<path d="' + P(hull) + '" fill="#000" filter="url(#fpsol)"/>' + path(P(hull), "none", 2.4) + seg(-294, -30, 296, -30, INK, 1.2);
  // draft marks at bow and stern, hawse pipe + anchor
  for (var d = 0; d < 4; d++) { g += seg(-284, -8 - d * 7, -278, -8 - d * 7, "#fff", 1.4); g += seg(284, -8 - d * 7, 290, -8 - d * 7, "#fff", 1.4); }
  g += '<ellipse cx="-272" cy="-50" rx="5" ry="4" fill="#0e1418" stroke="' + INK + '" stroke-width="1"/>' + path("M-272 -46 L-272 -34 M-277 -36 Q-272 -30 -267 -36", "none", 1.6);
  // deck: pipe runs, catwalk with railing, fore mast, small masts, manifold crane
  var dk = "";
  dk += seg(-268, -62, 196, -62, "#6f7a82", 3) + seg(-268, -65, 196, -65, "#9aa3a9", 2);
  for (i = -260; i < 196; i += 9) dk += seg(i, -60, i, -68, INK, .6, ' opacity=".7"');
  dk += seg(-268, -69, 196, -69, INK, 1.1);
  dk += solidP([[-218, -60], [-212, -60], [-212, -98], [-218, -98]], "#d9d2c4", 1.2) + seg(-226, -88, -204, -88, INK, 1.6);
  dk += solidP([[-142, -60], [-138, -60], [-138, -80], [-142, -80]], "#d9d2c4", 1);
  dk += solidP([[-28, -60], [-20, -60], [-20, -102], [-28, -102]], "#d9d2c4", 1.2) + path("M-24 -100 L60 -76", "none", 2.6) + path("M-24 -100 L60 -76", "none", 1, ' stroke="#c9cfd4"') + seg(60, -76, 60, -64, INK, 1);
  dk += solidP([[40, -60], [80, -60], [78, -66], [42, -66]], "#a8a196", 1);
  g += dk;
  // accommodation block: 5 decks, windows, bridge with wings, funnel, mast, lifeboat
  var ac = "";
  ac += solidP([[196, -60], [268, -60], [268, -116], [196, -116]], "#efede6", 2, "fpvs");
  for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) ac += '<rect x="' + (202 + c * 9.4) + '" y="' + (-108 + r * 12) + '" width="5.5" height="5" fill="#33424e"/>';
  ac += solidP([[186, -116], [278, -116], [278, -126], [186, -126]], "#efede6", 1.6, "fpvs");
  for (c = 0; c < 10; c++) ac += '<rect x="' + (190 + c * 8.6) + '" y="-123" width="6" height="4.5" fill="#23313b"/>';
  ac += solidP([[246, -126], [266, -126], [264, -150], [248, -150]], "#efede6", 1.6, "fpvs") + '<rect x="247.5" y="-146" width="17" height="6" fill="' + RED + '" stroke="' + INK + '" stroke-width="1"/>' + '<rect x="248" y="-153" width="16" height="4" fill="#1f2830" stroke="' + INK + '" stroke-width="1"/>';
  ac += seg(228, -126, 228, -168, INK, 1.8) + seg(220, -156, 236, -156, INK, 1.4) + seg(222, -146, 234, -146, INK, 1.2);
  ac += solid([[168, -66], [192, -66], [192, -74], [168, -74]], "#e8742c", 1.4) + seg(170, -70, 190, -70, "#fff", 1, ' opacity=".6"');
  ac += path("M268 -60 L296 -60", "none", 1.6);
  g += ac;
  if (o.hit) { // a torn hole at the waterline amidships, the plates bent outward
    g += '<path d="M-40 -2 L-30 -40 L-10 -34 L6 -48 L18 -20 L30 -30 L26 4 Z" fill="#0b0f12" stroke="' + INK + '" stroke-width="2"/>' + path("M-30 -40 L-38 -50 M6 -48 L10 -58 M30 -30 L40 -36", "none", 2);
  }
  out += G('rotate(' + f(rock) + ')', g);
  // water: the waterline wash and reflection
  out += '<path d="M-330 0 H330 V34 H-330 Z" fill="url(#fpseaside)" opacity=".9"/>' + '<path d="M-300 6 H296" stroke="#2a2016" stroke-width="10" opacity=".15"/>';
  for (i = 0; i < 9; i++) { var wx = -310 + i * 78 + Math.sin(t * 1.5 + i) * 8; out += path("M" + f(wx) + " " + f(10 + (i % 3) * 7) + " q10 -5 20 0 t20 0", "none", 1.2, ' stroke="#fbf8f1" opacity=".8"'); }
  out += path("M-330 0 H330", "none", 1.6);
  if (o.fire) out += smoke(-10, -150, 1.2, t) + fire(-6, -40, 1.8, t);
  if (o.blast) out += splash(-10, 0, 1, t);
  return place(x, y, s, out);
}
// flames: layered tongues that flicker (seeded), hot core
function fire(x, y, s, t) {
  var out = "", layers = [["url(#fpflame)", 1], ["#ffd25a", .62], ["#fff3c0", .32]];
  layers.forEach(function (L, li) { var pts = [], n = 9; for (var i = 0; i <= n; i++) { var u = i / n, ang = Math.PI * u, hh = (i % 2 ? 1 : .55) * (60 + 30 * Math.sin(t * 7 + i * 1.7 + li)) * L[1];
      pts.push([Math.cos(ang) * -44 * L[1], -Math.abs(Math.sin(ang)) * hh]); }
    pts = [[-48 * L[1], 4]].concat(pts).concat([[48 * L[1], 4]]);
    out += '<path d="' + CR(pts, true, .8) + '" fill="' + L[0] + '"' + (li === 0 ? ' stroke="' + INK + '" stroke-width="1.6"' : '') + '/>'; });
  return place(x, y, s, '<ellipse rx="70" ry="40" cy="-30" fill="url(#fpglow)"/>' + out);
}
// smoke: billows rising and growing, ink-rimmed, lit on the upper left
function smoke(x, y, s, t) { var out = ""; for (var i = 0; i < 9; i++) { var u = (t * .25 + i / 9) % 1, r = 18 + u * 42, cx = Math.sin(i * 2.1) * 14 + u * 70, cy = 40 - u * 230;
    out += '<g opacity="' + f(.95 - u * .55) + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="url(#fpsmoke)" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(cx - r * .3) + '" cy="' + f(cy - r * .3) + '" r="' + f(r * .45) + '" fill="#fff" opacity=".12"/></g>'; }
  return place(x, y, s, out); }
// a mine's water column: white spray fans up
function splash(x, y, s, t) { var out = ""; for (var i = 0; i < 14; i++) { var a = -Math.PI / 2 + (i - 6.5) * .12, L = 90 + rnd(i) * 80 + Math.sin(t * 5 + i) * 8;
    out += '<path d="M0 0 Q' + f(Math.cos(a) * L * .4) + ' ' + f(Math.sin(a) * L * .6) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="#fbf8f1" stroke-width="' + f(6 + rnd(i + 9) * 6) + '" fill="none" stroke-linecap="round"/>'; }
  for (i = 0; i < 20; i++) out += '<circle cx="' + f((rnd(i + 30) - .5) * 160) + '" cy="' + f(-rnd(i + 50) * 190) + '" r="' + f(2 + rnd(i + 70) * 4) + '" fill="#fbf8f1" stroke="' + BLUE + '" stroke-width=".8"/>';
  return place(x, y, s, '<g opacity=".95">' + out + '</g>'); }

// ---------------------------------------------------------------- the oil barrel (after a photo of a black 55-gal steel drum:
// rolled chime at top and bottom, two rolling hoops each with three ridges, the lid with its two bungs, a vertical shine)
function barrel(x, y, s, o) {
  o = o || {}; var out = "", W = 120, H = 170, e = 20;
  out += shadow(10, H / 2 + 6, W * .95, 18);
  var body = "M" + -W / 2 + " " + -H / 2 + " L" + -W / 2 + " " + H / 2 + " A" + W / 2 + " " + e + " 0 0 0 " + W / 2 + " " + H / 2 + " L" + W / 2 + " " + -H / 2 + " Z";
  out += '<path d="' + body + '" fill="' + (o.col || "#1d2227") + '"/><path d="' + body + '" fill="url(#fpcyl)"/>';
  [-H / 6, H / 6].forEach(function (hy) { for (var r = -1; r <= 1; r++) { var yy = hy + r * 7; out += '<path d="M' + -W / 2 + ' ' + yy + ' A' + W / 2 + ' ' + e + ' 0 0 0 ' + W / 2 + ' ' + yy + '" fill="none" stroke="#000" stroke-width="3.5"/><path d="M' + -W / 2 + ' ' + (yy - 1.6) + ' A' + W / 2 + ' ' + e + ' 0 0 0 ' + W / 2 + ' ' + (yy - 1.6) + '" fill="none" stroke="#fff" stroke-width="1.1" opacity=".45"/>'; } });
  out += '<rect x="' + (-W / 2 + 22) + '" y="' + (-H / 2 + 8) + '" width="9" height="' + (H - 10) + '" fill="#fff" opacity=".32" rx="4"/>';
  out += path(body, "none", 2.4);
  out += '<ellipse cx="0" cy="' + -H / 2 + '" rx="' + W / 2 + '" ry="' + e + '" fill="#2c3238" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="0" cy="' + (-H / 2 + 2) + '" rx="' + (W / 2 - 7) + '" ry="' + (e - 5) + '" fill="#20262b" stroke="#000" stroke-width="1"/>';
  out += '<ellipse cx="-24" cy="' + (-H / 2 - 2) + '" rx="8" ry="3.5" fill="#545c63" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="26" cy="' + (-H / 2 + 4) + '" rx="5" ry="2.5" fill="#545c63" stroke="' + INK + '" stroke-width="1.2"/>';
  if (o.label) out += '<g transform="translate(0 6)"><rect x="-36" y="-24" width="72" height="44" rx="4" fill="#efe7d4" stroke="' + INK + '" stroke-width="1.5"/>' + txt(0, 6, o.label, 22, INK) + '</g>';
  return place(x, y, s, out);
}

// ---------------------------------------------------------------- the pump nozzle (after a photo of a fuel nozzle: chrome
// spout with the steel spring guard and the anti-drip ring, the moulded body, the trigger lever inside its guard, the swivel
// and the black hose)
function nozzle(x, y, s, o) {
  o = o || {}; var t = now(), out = "", col = o.col || "#2f6fb0";
  out += line([[150, 10], [196, 70], [214, 170], [222, 300]], INK, 30) + line([[150, 10], [196, 70], [214, 170], [222, 300]], "#2b2f34", 25) + line([[156, 14], [196, 68], [210, 170]], "#fff", 3, ' opacity=".25"');
  out += solidP([[128, -16], [160, -10], [166, 22], [134, 26]], "#c9cfd4", 1.8) + seg(140, -14, 138, 25, INK, 1) + seg(150, -12, 148, 24, INK, 1);
  // body
  var body = [[-34, -54], [40, -70], [112, -54], [140, -26], [138, 22], [108, 32], [70, 20], [40, 6], [-24, 6], [-40, -14]];
  out += solid(body, col, 2.4);
  out += path(CR([[-20, -52], [40, -64], [104, -50]], false), "none", 1.4, ' stroke="#fff" opacity=".55"');
  out += solidP([[-8, -60], [60, -74], [66, -62], [-4, -48]], "#e9edf0", 1.6);
  // guard and trigger lever
  out += path("M108 30 C108 90 70 118 30 110 L-10 40", "none", 9) + path("M108 30 C108 90 70 118 30 110 L-10 40", "none", 5, ' stroke="#c9cfd4"');
  out += solidP([[0, 8], [96, 22], [92, 36], [6, 22]], "#30353b", 1.6);
  // spout: chrome tube, the spring guard coils, the tip ring
  out += solidD("M-40 -34 L-250 -20 L-250 -2 L-40 -10 Z", "url(#fpchrome)", 2);
  for (var i = 0; i < 12; i++) { var xx = -60 - i * 11.5; out += '<ellipse cx="' + f(xx) + '" cy="' + f(-22 + i * .55) + '" rx="4" ry="13" fill="none" stroke="#5b656c" stroke-width="3"/><ellipse cx="' + f(xx + 1) + '" cy="' + f(-24 + i * .55) + '" rx="2.5" ry="10" fill="none" stroke="#f5f7f8" stroke-width="1.2"/>'; }
  out += solidP([[-250, -24], [-262, -23], [-262, 2], [-250, 2]], "#aab2b8", 1.6) + '<ellipse cx="-262" cy="-10.5" rx="3" ry="11" fill="#1a1d20"/>';
  if (o.drip) { var u = (t * .9) % 1; out += '<path d="M-264 ' + f(8 + u * 60) + ' q-6 10 0 14 q6 -4 0 -14" fill="#d9a83b" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - u) + '"/>'; }
  return place(x, y, s, out);
}

// ---------------------------------------------------------------- a fuel price board (a generic station pylon, no brand):
// lit header, rows with the fuel name and seven-segment style price digits in red on black, the old price struck out
function priceBoard(x, y, s, rows, o) {
  o = o || {}; var out = "", H = 70 + rows.length * 92;
  out += shadow(10, H + 20, 120, 14) + solidP([[-18, H - 10], [18, H - 10], [18, H + 20], [-18, H + 20]], "#8d969d", 1.6);
  out += solidD("M-150 -8 Q-150 -20 -138 -20 H138 Q150 -20 150 -8 V" + H + " H-150 Z", "#f4f1ea", 2.6, "fpvs");
  out += '<rect x="-150" y="-20" width="300" height="58" rx="12" fill="' + (o.head || "#2c5d8a") + '"/>' + path("M-150 -8 Q-150 -20 -138 -20 H138 Q150 -20 150 -8 V38 H-150 Z", "none", 2);
  out += txt(0, 20, o.title || "محطة وقود", 26, "#fbf8f1");
  rows.forEach(function (r, i) { var yy = 56 + i * 92;
    out += txt(64, yy + 50, r[0], 25, INK) + '<rect x="-136" y="' + (yy + 12) + '" width="142" height="62" rx="6" fill="#111417" stroke="' + INK + '" stroke-width="2"/>';
    out += '<text x="-65" y="' + (yy + 59) + '" text-anchor="middle" style="font:700 44px \'DSEG7 Classic\', \'Noto Sans Mono\', monospace;fill:#ff4a3a;letter-spacing:2px" filter="url(#fpsoft)" opacity=".6">' + r[1] + '</text>';
    out += '<text x="-65" y="' + (yy + 59) + '" text-anchor="middle" style="font:700 44px \'Noto Sans Mono\', monospace;fill:#ff5a46;letter-spacing:2px">' + r[1] + '</text>';
    if (r[2]) out += txt(64, yy + 80, '<tspan style="text-decoration:line-through">' + r[2] + '</tspan>', 17, "#8a7d6a", 700);
    if (i < rows.length - 1) out += seg(-136, yy + 88, 136, yy + 88, INK, 1, ' opacity=".3"'); });
  return place(x, y, s, out);
}

// ---------------------------------------------------------------- the refinery's crude column, cut open (textbook fractional
// distillation): the furnace heats crude to ~350–400 °C, it enters near the bottom, vapour rises through bubble-cap trays and
// each fraction is drawn off at its own height; lighter ones higher up.
function column(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = 120, top = -300, bot = 260;
  var outs = o.outs || [["غاز", "#9fb7c8"], ["بنزين", "#e9c45a"], ["كيروسين", "#d9a34a"], ["سولار", "#b9822f"], ["مازوت", "#5a4430"]];
  // furnace
  out += solidP([[-260, 120], [-170, 120], [-170, 250], [-260, 250]], "#b7aea0", 2) + '<rect x="-250" y="196" width="70" height="40" fill="#1a1410" stroke="' + INK + '" stroke-width="1.5"/>';
  for (var i = 0; i < 4; i++) out += '<path d="M' + (-244 + i * 17) + ' 234 q-5 -14 4 -' + f(22 + 6 * Math.sin(t * 8 + i)) + ' q8 12 4 ' + f(22 + 6 * Math.sin(t * 8 + i)) + '" fill="url(#fpflame)" stroke="' + INK + '" stroke-width=".8"/>';
  out += solidP([[-236, 60], [-196, 60], [-196, 120], [-236, 120]], "#a39b8d", 1.6);
  out += txt(-215, 110, "فرن", 17, "#fbf8f1");
  out += line([[-300, 170], [-260, 170]], INK, 12) + line([[-300, 170], [-260, 170]], "#3a2a1e", 8);
  out += line([[-170, 150], [-110, 150], [-110, 180], [-W / 2, 180]], INK, 14) + line([[-170, 150], [-110, 150], [-110, 180], [-W / 2, 180]], "#c2602e", 9);
  out += txt(-275, 155, "خام", 18, INK);
  // shell: cut-open cylinder with the hot gradient inside
  var shell = "M" + -W / 2 + " " + top + " Q0 " + (top - 40) + " " + W / 2 + " " + top + " V" + bot + " H" + -W / 2 + " Z";
  out += '<path d="' + shell + '" fill="url(#fpheat)"/><path d="' + shell + '" fill="url(#fpcyl)" opacity=".7"/>';
  var n = outs.length, step = (bot - top - 40) / n;
  for (i = 1; i < 9; i++) { var ty = top + 20 + i * (bot - top - 60) / 9; out += seg(-W / 2, ty, W / 2 - 18, ty, INK, 2.4) + seg(-W / 2 + 4, ty - 2, W / 2 - 22, ty - 2, "#fff", .8, ' opacity=".4"');
    for (var b = 0; b < 4; b++) out += '<path d="M' + f(-44 + b * 24) + ' ' + f(ty) + ' v-6 h-6 q8 -8 16 0 h-6 v6" fill="#8d969d" stroke="' + INK + '" stroke-width="1"/>'; }
  for (i = 0; i < 26; i++) { var u = (t * .35 + rnd(i)) % 1, by = lerp(bot - 30, top + 20, u), bx = -40 + rnd(i + 5) * 70 + Math.sin(t * 3 + i) * 4;
    out += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(2.5 + rnd(i + 9) * 3) + '" fill="#fff" opacity="' + f(.65 - u * .4) + '" stroke="' + INK + '" stroke-width=".6"/>'; }
  out += '<path d="' + shell + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  out += path("M" + (-W / 2 + 10) + " " + (top + 6) + " V" + (bot - 6), "none", 4, ' stroke="#fff" opacity=".45"');
  // the draw-offs on the right, with tanks of each product
  outs.forEach(function (q, k) { var yy = top + 40 + k * step + (k === n - 1 ? step - 30 : 0);
    out += line([[W / 2, yy], [W / 2 + 70, yy]], INK, 12) + line([[W / 2, yy], [W / 2 + 70, yy]], q[1], 8);
    out += solidD("M" + (W / 2 + 70) + " " + (yy - 26) + " h58 a6 6 0 0 1 6 6 v40 a6 6 0 0 1 -6 6 h-58 a6 6 0 0 1 -6 -6 v-40 a6 6 0 0 1 6 -6 Z", q[1], 1.8);
    out += halo(txt(W / 2 + 196, yy + 9, q[0], 25, INK)); });
  out += halo(txt(0, top - 46, "برج التقطير", 22, INK));
  return place(x, y, s, out);
}

// ---------------------------------------------------------------- a refinery skyline (after photos of a refinery: tall
// fractionating columns with platform rings and ladders, a flare stack, cracker structures, spherical and roofed tanks)
function refinery(x, y, s, o) {
  o = o || {}; var t = now(), out = "", base = 0;
  function col(cx, w, h, k) { var d = "M" + (cx - w / 2) + " " + base + " V" + (base - h + w / 2) + " A" + w / 2 + " " + w / 3 + " 0 0 1 " + (cx + w / 2) + " " + (base - h + w / 2) + " V" + base + " Z", g = solidD(d, k || "#d8d4cb", 2, "fpvs") + '<path d="' + d + '" fill="url(#fpcyl)"/>';
    for (var r = 1; r < h / 34; r++) { var yy = base - r * 34; g += seg(cx - w / 2 - 6, yy, cx + w / 2 + 6, yy, INK, 1.6) + seg(cx - w / 2 - 6, yy - 6, cx + w / 2 + 6, yy - 6, INK, .8); }
    g += seg(cx + w / 2 + 3, base, cx + w / 2 + 3, base - h + 10, INK, 1) + seg(cx + w / 2 + 8, base, cx + w / 2 + 8, base - h + 10, INK, 1); return g; }
  // structures behind
  out += solidP([[-210, 0], [-110, 0], [-110, -110], [-210, -110]], "#cfc9bd", 1.6, "fpvs");
  for (var i = 0; i < 4; i++) out += seg(-210, -i * 27 - 20, -110, -i * 27 - 20, INK, 1.2) + seg(-210 + i * 33, 0, -210 + i * 33, -110, INK, .8);
  out += path("M-210 0 L-160 -110 L-110 0 M-210 -110 L-160 0 L-110 -110", "none", .8, ' opacity=".6"');
  out += col(-250, 34, 230) + col(-60, 46, 290, "#e1ddd3") + col(10, 30, 200) + col(150, 40, 250, "#e1ddd3");
  // flare stack + flame
  out += solidP([[226, 0], [236, 0], [234, -320], [228, -320]], "#bfb8ab", 1.4) + fire(231, -322, .32, t);
  // tanks
  out += '<g>' + solidD("M40 0 V-56 Q85 -70 130 -56 V0 Z", "#ece8df", 2, "fpvs") + '<path d="M40 0 V-56 Q85 -70 130 -56 V0 Z" fill="url(#fpcyl)"/>' + seg(40, -30, 130, -30, INK, .8) + '</g>';
  out += '<circle cx="-150" cy="-36" r="34" fill="#ece8df" stroke="' + INK + '" stroke-width="2"/><circle cx="-150" cy="-36" r="34" fill="url(#fpv)"/>' + seg(-176, 0, -170, -20, INK, 2) + seg(-124, 0, -130, -20, INK, 2);
  // pipe rack
  out += seg(-300, -16, 300, -16, "#8d969d", 5) + seg(-300, -24, 300, -24, "#b9b2a5", 4) + path("M-300 -16 H300 M-300 -24 H300", "none", .8);
  out += path("M-310 0 H320", "none", 2.4);
  if (o.hit) out += fire(-40, -10, 1.3, t) + smoke(-30, -110, 1.5, t) + fire(30, -4, .8, t + 2);
  return place(x, y, s, out);
}

// ---------------------------------------------------------------- grain silos (after photos of steel grain silos:
// corrugated walls with vertical stiffeners, conical roofs with ribs and a top vent, a caged ladder, the catwalk truss to
// the bucket elevator tower)
function silos(x, y, s) {
  var out = "";
  function silo(cx, w, h) { var g = "", d = "M" + (cx - w / 2) + " 0 V" + -h + " L" + cx + " " + (-h - w * .32) + " L" + (cx + w / 2) + " " + -h + " V0 Z";
    g += '<path d="' + d + '" fill="#c9cfd4"/><path d="M' + (cx - w / 2) + ' 0 V' + -h + ' H' + (cx + w / 2) + ' V0 Z" fill="url(#fpcorr)"/>';
    for (var r = 1; r < h / 22; r++) g += seg(cx - w / 2, -r * 22, cx + w / 2, -r * 22, INK, .7, ' opacity=".45"');
    for (var v = 1; v < 6; v++) g += seg(cx - w / 2 + v * w / 6, 0, cx - w / 2 + v * w / 6, -h, "#7d868d", 1.4);
    for (v = 0; v < 7; v++) g += seg(cx, -h - w * .32, cx - w / 2 + v * w / 6, -h, INK, .7, ' opacity=".5"');
    g += '<path d="' + d + '" fill="url(#fpcyl)"/><path d="' + d + '" fill="#000" filter="url(#fpsol)"/>' + path(d, "none", 2.2);
    g += solidP([[cx - 7, -h - w * .32 - 2], [cx + 7, -h - w * .32 - 2], [cx + 5, -h - w * .32 - 14], [cx - 5, -h - w * .32 - 14]], "#aab2b8", 1.2);
    var lx = cx + w * .3; g += seg(lx, 0, lx, -h, INK, 1.4) + seg(lx + 8, 0, lx + 8, -h, INK, 1.4); for (r = 0; r < h / 9; r++) g += seg(lx, -r * 9, lx + 8, -r * 9, INK, .8);
    for (r = 1; r < h / 30; r++) g += '<path d="M' + (lx - 3) + ' ' + (-r * 30) + ' q7 -10 14 0" fill="none" stroke="' + INK + '" stroke-width=".9"/>';
    return g; }
  out += shadow(0, 4, 300, 16);
  out += silo(-180, 120, 190) + silo(160, 120, 190) + silo(-10, 150, 250);
  // elevator tower and the truss gallery
  out += solidP([[250, 0], [282, 0], [282, -340], [250, -340]], "#bfc6cb", 1.8, "fpvs");
  for (var i = 0; i < 10; i++) out += seg(250, -i * 34, 282, -i * 34 - 34, INK, .8) + seg(282, -i * 34, 250, -i * 34 - 34, INK, .8);
  out += solidP([[-230, -330], [266, -330], [266, -314], [-230, -314]], "#bfc6cb", 1.6);
  for (i = 0; i < 20; i++) out += seg(-230 + i * 25, -314, -230 + i * 25 + 12, -330, INK, .8);
  out += seg(-180, -253, -180, -314, INK, 2) + seg(-10, -300, -10, -314, INK, 2) + seg(160, -253, 160, -314, INK, 2);
  out += path("M-330 0 H330", "none", 2.4);
  return place(x, y, s, out);
}
// a fuel storage tank (after a photo: white welded shell with ring courses, the spiral stair with its handrail, roof rail)
function storeTank(x, y, s, o) {
  o = o || {}; var out = "", W = 200, H = 150;
  out += shadow(10, 6, W * .65, 14);
  var d = "M" + -W / 2 + " 0 V" + -H + " Q0 " + (-H - 26) + " " + W / 2 + " " + -H + " V0 Z";
  out += solidD(d, "#efede6", 2.4, "fpvs") + '<path d="' + d + '" fill="url(#fpcyl)"/>';
  for (var r = 1; r < 5; r++) out += seg(-W / 2, -r * H / 5, W / 2, -r * H / 5, INK, .8, ' opacity=".45"');
  out += path("M" + -W / 2 + " 0 L" + (W / 2 - 10) + " " + -H, "none", 6, ' stroke="#9aa3a9"') + path("M" + -W / 2 + " -16 L" + (W / 2 - 10) + " " + (-H - 16), "none", 1.4);
  for (var i = 0; i < 14; i++) { var u = i / 14; out += seg(-W / 2 + u * (W - 10), -u * H, -W / 2 + u * (W - 10), -u * H - 16, INK, .9); }
  out += path("M" + (-W / 2 + 6) + " " + (-H - 4) + " Q0 " + (-H - 32) + " " + (W / 2 - 6) + " " + (-H - 4), "none", 1.2) ;
  if (o.label) out += '<rect x="-50" y="' + (-H / 2 - 22) + '" width="100" height="40" rx="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>' + txt(0, -H / 2 + 7, o.label, 21, INK);
  out += path("M" + (-W / 2 - 30) + " 0 H" + (W / 2 + 30), "none", 2.4);
  return place(x, y, s, out);
}
// a sack of sugar and a bottle of cooking oil, a bag of wheat: the reserves on the shelf
function sack(x, y, s, label, col) { var b = [[-46, 60], [-52, -10], [-40, -60], [-20, -70], [0, -64], [20, -72], [40, -60], [52, -10], [46, 60]];
  var out = shadow(0, 64, 60, 9) + solid(b, col || "#efe6cf", 2.2) + line([[-30, -58], [-4, -44], [24, -60]], INK, 1.2) + line([[-36, 20], [36, 22]], INK, .8, ' opacity=".4"') + line([[-40, 40], [40, 42]], INK, .8, ' opacity=".4"');
  out += '<rect x="-30" y="-14" width="60" height="34" rx="3" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.2"/>' + txt(0, 10, label, 17, INK);
  return place(x, y, s, out); }
function bottle(x, y, s) { var b = [[-22, 70], [-24, -10], [-14, -40], [-10, -62], [10, -62], [14, -40], [24, -10], [22, 70]];
  var out = shadow(0, 72, 32, 7) + '<path d="' + CR(b, true, .6) + '" fill="#e3b63a" opacity=".92"/><path d="' + CR(b, true, .6) + '" fill="url(#fpcyl)"/>' + path(CR(b, true, .6), "none", 2.2);
  out += '<rect x="-12" y="-76" width="24" height="15" rx="3" fill="#c0392b" stroke="' + INK + '" stroke-width="1.6"/><rect x="-21" y="4" width="42" height="34" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.2"/>' + txt(0, 28, "زيت", 16, INK);
  out += '<rect x="-15" y="-30" width="5" height="90" rx="2" fill="#fff" opacity=".45"/>';
  return place(x, y, s, out); }
// six month pages in a row, each ticked: the reserve
function months(x, y, s, n) { var out = "", N = n || 6; for (var i = 0; i < N; i++) { var cx = (i - (N - 1) / 2) * 92;
    out += solidP([[cx - 38, -40], [cx + 38, -40], [cx + 38, 44], [cx - 38, 44]], "#fbf8f1", 1.8, "fpvs") + '<rect x="' + (cx - 38) + '" y="-40" width="76" height="20" fill="' + RED + '" stroke="' + INK + '" stroke-width="1.8"/>';
    out += '<circle cx="' + (cx - 20) + '" cy="-40" r="3" fill="' + INK + '"/><circle cx="' + (cx + 20) + '" cy="-40" r="3" fill="' + INK + '"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) out += '<rect x="' + (cx - 32 + c * 13) + '" y="' + (-12 + r * 14) + '" width="9" height="8" fill="#d9cfb8"/>';
    out += path("M" + (cx - 16) + " 8 l12 14 l22 -30", "none", 5, ' stroke="' + GREEN + '"'); }
  return place(x, y, s, out); }

// ---------------------------------------------------------------- a fuel dispenser (after photos of a station dispenser:
// tall cabinet with the display head — amount, litres, price per litre — the nozzle holsters, the hoses on their retractor)
function dispenser(x, y, s, o) {
  o = o || {}; var out = "";
  out += shadow(10, 6, 150, 16) + solidP([[-130, 0], [130, 0], [130, -26], [-130, -26]], "#b5ada0", 2);
  out += solidD("M-100 -26 V-380 Q-100 -400 -80 -400 H80 Q100 -400 100 -380 V-26 Z", "#e9e6df", 2.6, "fpvs") + '<path d="M-100 -26 V-380 Q-100 -400 -80 -400 H80 Q100 -400 100 -380 V-26 Z" fill="url(#fpcyl)" opacity=".6"/>';
  out += '<rect x="-100" y="-400" width="200" height="40" rx="20" fill="#c0392b" stroke="' + INK + '" stroke-width="2"/>';
  out += solidP([[-78, -350], [78, -350], [78, -220], [-78, -220]], "#2b3036", 2);
  [["المبلغ", o.amount || "1250.00", -324], ["لتر", o.litres || "50.00", -278], ["سعر اللتر", o.ppl || "25.00", -236]].forEach(function (r) {
    out += '<rect x="-70" y="' + (r[2] - 22) + '" width="100" height="30" fill="#c9e0b0" stroke="' + INK + '" stroke-width="1"/>' + '<text x="-20" y="' + (r[2]) + '" text-anchor="middle" style="font:700 21px \'Noto Sans Mono\', monospace;fill:#1d2a12">' + r[1] + '</text>' + txt(52, r[2] - 2, r[0], 12, "#e9e6df", 700); });
  for (var i = 0; i < 3; i++) { var hx = -60 + i * 60; out += solidP([[hx - 20, -190], [hx + 20, -190], [hx + 20, -130], [hx - 20, -130]], ["#2f6fb0", "#3c8a4a", "#1d2227"][i], 1.6) + nozzleSmall(hx, -160, ["#2f6fb0", "#3c8a4a", "#1d2227"][i]); }
  out += line([[-60, -130], [-90, -60], [-80, -30]], INK, 9) + line([[-60, -130], [-90, -60], [-80, -30]], "#2b2f34", 6);
  out += line([[60, -130], [110, -80], [120, -28]], INK, 9) + line([[60, -130], [110, -80], [120, -28]], "#2b2f34", 6);
  return place(x, y, s, out);
}
function nozzleSmall(x, y, col) { return place(x, y, .16, '<g transform="rotate(90)">' + solidP([[-34, -54], [40, -70], [112, -54], [140, -26], [138, 22], [70, 20], [-24, 6], [-40, -14]], col, 6) + solidD("M-40 -34 L-200 -20 L-200 -2 L-40 -10 Z", "url(#fpchrome)", 5) + '</g>'); }
// a paper sign taped on the pump
function sign(x, y, s, l1, l2, rot) { var out = '<g transform="rotate(' + (rot || -4) + ')">' + solidP([[-110, -64], [110, -64], [110, 64], [-110, 64]], "#fbf8f1", 2, "fpvs") +
    '<rect x="-30" y="-74" width="60" height="18" fill="#e4d9a6" opacity=".85" transform="rotate(6)"/>' + txt(0, -12, l1, 34, RED, 900) + txt(0, 38, l2, 22, INK) + '</g>'; return place(x, y, s, out); }

// ---------------------------------------------------------------- the microbus (after a photo of a long passenger van in
// side view: sloped bonnet and windscreen, the window band, the sliding door rail, alloy wheels, mirror, roof vent)
function microbus(x, y, s, o) {
  o = o || {}; var t = now(), out = "", bob = Math.sin(t * 6) * 1.2;
  var body = [[-300, -40], [-300, -92], [-280, -118], [-200, -176], [-160, -196], [300, -196], [308, -190], [312, -40], [300, -28], [-290, -28]];
  out += shadow(0, 4, 330, 16);
  var g = solidP(body, "#f2f0ea", 2.6, "fpvs");
  g += '<path d="M-150 -186 H296 V-130 H-150 Z" fill="#26313a" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) g += seg(-40 + i * 100, -186, -40 + i * 100, -130, "#e8e6df", 5);
  g += '<path d="M-150 -186 H296 V-170 H-150 Z" fill="#fff" opacity=".12"/>';
  g += '<path d="M-196 -168 L-160 -186 L-156 -132 L-238 -130 Z" fill="#2f3b45" stroke="' + INK + '" stroke-width="2"/><path d="M-200 -160 L-176 -174" stroke="#fff" stroke-width="3" opacity=".35"/>';
  g += '<path d="M-150 -186 L-150 -40 M-40 -186 L-40 -40" stroke="' + INK + '" stroke-width="1.6"/>' + seg(-40, -108, 296, -108, INK, 1.2, ' opacity=".55"');
  g += '<path d="M-300 -86 H312 V-70 H-300 Z" fill="' + BLUE + '" opacity=".9"/>' + seg(-300, -86, 312, -86, INK, 1) + seg(-300, -70, 312, -70, INK, 1);
  g += solidP([[-300, -60], [-288, -60], [-288, -44], [-300, -44]], "#f5c24a", 1.2) + solidP([[300, -100], [312, -100], [312, -76], [300, -76]], "#c0392b", 1.2);
  g += solidP([[-206, -126], [-222, -126], [-224, -110], [-208, -110]], "#2b3036", 1.2) + seg(-138, -118, -126, -118, INK, 3) + seg(-28, -118, -16, -118, INK, 3);
  g += solidP([[60, -196], [140, -196], [136, -206], [64, -206]], "#d9d6ce", 1.2);
  out += G('translate(0 ' + f(bob) + ')', g);
  [-196, 208].forEach(function (wx) { out += '<circle cx="' + wx + '" cy="-28" r="46" fill="#1d2227" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + wx + '" cy="-28" r="30" fill="url(#fpchrome)" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var k = 0; k < 5; k++) { var a = t * 5 + k * 1.2566; out += seg(wx, -28, wx + Math.cos(a) * 26, -28 + Math.sin(a) * 26, "#5b656c", 4); }
    out += '<circle cx="' + wx + '" cy="-28" r="7" fill="#aab2b8" stroke="' + INK + '" stroke-width="1.2"/>'; });
  out += path("M-340 18 H340", "none", 2.4);
  return place(x, y, s, out);
}
// a wooden crate of tomatoes (slats, nails, fruit with calyx and shine)
function crate(x, y, s) { var out = shadow(0, 70, 160, 12);
  for (var i = 0; i < 16; i++) { var tx = -110 + (i % 8) * 31 + (Math.floor(i / 8) ? 15 : 0), ty = -6 - Math.floor(i / 8) * 26 + rnd(i) * 6;
    out += '<circle cx="' + f(tx) + '" cy="' + f(ty) + '" r="19" fill="#d23b2a" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(tx) + '" cy="' + f(ty) + '" r="19" fill="url(#fpv)"/><path d="M' + f(tx - 6) + ' ' + f(ty - 16) + ' l6 4 l6 -4 l-2 6 l6 2 l-10 0 Z" fill="' + GREEN + '" stroke="' + INK + '" stroke-width=".8"/>'; }
  out += solidP([[-140, 0], [140, 0], [130, 66], [-130, 66]], "#d7b07a", 2.2);
  for (i = 0; i < 3; i++) out += seg(-138, 16 + i * 20, 138, 16 + i * 20, INK, 1.2) + '<circle cx="-122" cy="' + (8 + i * 20) + '" r="2" fill="' + INK + '"/><circle cx="122" cy="' + (8 + i * 20) + '" r="2" fill="' + INK + '"/>';
  out += '<rect x="-140" y="0" width="280" height="66" fill="url(#fph)" opacity=".25"/>';
  return place(x, y, s, out); }

// ---------------------------------------------------------------- the globe (orthographic, real Natural Earth countries)
function globe(x, y, s, o) {
  o = o || {}; var m = FPMAPS.globe, R = m.r, out = "", k;
  out += shadow(16, R + 26, R * .9, 18);
  out += '<circle r="' + R + '" fill="url(#fpglobe)"/>';
  var land = "";
  for (k in m.c) land += '<path d="' + m.c[k] + '" fill="' + ((o.col && o.col[k]) || LAND) + '" stroke="' + INK + '" stroke-width="' + ((o.hi && o.hi.indexOf(k) >= 0) ? 2 : 1) + '" stroke-linejoin="round"/>';
  out += clipD("M" + -R + " 0 A" + R + " " + R + " 0 1 0 " + R + " 0 A" + R + " " + R + " 0 1 0 " + -R + " 0 Z", land + '<circle r="' + R + '" fill="url(#fpglobesh)"/>');
  for (var la = -60; la <= 60; la += 30) { var p0 = Math.PI * m.lat / 180, p = Math.PI * la / 180, yy = -(Math.cos(p0) * Math.sin(p)) * R, ry = Math.abs(Math.sin(p0) * Math.cos(p)) * R; out += '<ellipse cx="0" cy="' + f(yy) + '" rx="' + f(Math.cos(p) * R) + '" ry="' + f(ry) + '" fill="none" stroke="#4a6f8a" stroke-width=".8" opacity=".3"/>'; }
  out += '<circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + -R * .38 + '" cy="' + -R * .45 + '" rx="' + R * .22 + '" ry="' + R * .12 + '" transform="rotate(-35 ' + -R * .38 + ' ' + -R * .45 + ')" fill="#fff" opacity=".35"/>';
  return place(x, y, s, out);
}
function gproj(lon, lat) { var m = FPMAPS.globe, l0 = m.lon * Math.PI / 180, p0 = m.lat * Math.PI / 180, l = lon * Math.PI / 180, p = lat * Math.PI / 180;
  return [Math.cos(p) * Math.sin(l - l0) * m.r, -(Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l - l0)) * m.r]; }
// an olive branch (after photos of olive twigs: narrow lanceolate leaves, grey-green above and silver below, small olives)
function olive(x, y, s, rot) { var out = line([[-120, 40], [-40, 10], [40, -6], [130, -30]], "#6b5a3a", 5) + line([[-120, 40], [-40, 10], [40, -6], [130, -30]], INK, 1, ' opacity=".6"');
  for (var i = 0; i < 12; i++) { var u = i / 12, px = lerp(-110, 120, u), py = lerp(36, -28, u) + Math.sin(u * 3) * 4, side = i % 2 ? 1 : -1, a = -20 + side * 48 + u * 10, L = 52 - u * 10;
    out += place(px, py, 1, '<path d="M0 0 Q' + f(L * .5) + ' -9 ' + L + ' 0 Q' + f(L * .5) + ' 9 0 0 Z" fill="' + (side > 0 ? "#7d8b5a" : "#a7b08c") + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M2 0 L' + (L - 4) + ' 0" stroke="' + INK + '" stroke-width=".6" opacity=".5"/>', a); }
  [[-20, 26], [70, 6], [10, 18]].forEach(function (q) { out += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="8" ry="11" fill="#4f5a32" stroke="' + INK + '" stroke-width="1.3"/><ellipse cx="' + (q[0] - 2) + '" cy="' + (q[1] - 4) + '" rx="2.5" ry="3" fill="#fff" opacity=".4"/>'; });
  return place(x, y, s, out, rot); }
// a stack of dollar notes (green intaglio paper, border lattice, the oval, the numerals)
function dollars(x, y, s) { var out = shadow(0, 46, 150, 12);
  for (var i = 3; i >= 0; i--) { var dy = -i * 7, dx = i * 4;
    out += '<g transform="translate(' + dx + ' ' + dy + ') rotate(' + (-3 + i * 1.5) + ')">' + solidP([[-140, -60], [140, -60], [140, 60], [-140, 60]], "#cfdcc0", 1.8, "fpvs") +
      '<rect x="-130" y="-50" width="260" height="100" fill="none" stroke="#3e5a3a" stroke-width="3"/><rect x="-124" y="-44" width="248" height="88" fill="none" stroke="#3e5a3a" stroke-width="1" stroke-dasharray="2 2"/>' +
      '<ellipse cx="0" cy="0" rx="34" ry="40" fill="#b8cba8" stroke="#3e5a3a" stroke-width="2"/><text x="0" y="12" text-anchor="middle" style="font:900 36px \'Noto Serif\';fill:#3e5a3a">$</text>' +
      '<text x="-100" y="-20" text-anchor="middle" style="font:900 20px \'Noto Serif\';fill:#3e5a3a">100</text><text x="100" y="38" text-anchor="middle" style="font:900 20px \'Noto Serif\';fill:#3e5a3a">100</text></g>'; }
  return place(x, y, s, out); }
// a fat up arrow with a number
function upArrow(x, y, s, col) { return place(x, y, s, solidP([[-22, 60], [22, 60], [22, -10], [46, -10], [0, -64], [-46, -10], [-22, -10]], col || RED, 2.4)); }

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, GREEN: GREEN, PAPER: PAPER },
  f: f, rnd: rnd, CR: CR, P: P, path: path, solid: solid, solidP: solidP, line: line, seg: seg, place: place, G: G, txt: txt, halo: halo, shadow: shadow, clipD: clipD,
  proj: proj, mapView: mapView, mapLabel: mapLabel, seaLabel: seaLabel, dot: dot, lane: lane, burst: burst,
  tanker: tanker, fire: fire, smoke: smoke, splash: splash, barrel: barrel, nozzle: nozzle, priceBoard: priceBoard, column: column, refinery: refinery,
  silos: silos, storeTank: storeTank, sack: sack, bottle: bottle, months: months, dispenser: dispenser, sign: sign, microbus: microbus, crate: crate,
  globe: globe, gproj: gproj, olive: olive, dollars: dollars, upArrow: upArrow };
})();
