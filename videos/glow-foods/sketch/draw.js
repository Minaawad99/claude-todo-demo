/* «الأكل اللي بينوّر البشرة» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid
   fills with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade
   side, real shapes from reference photos (refs/SOURCES.md, outlines in refs/trace/):
     carrot (Nantes root, crown and pinnate leaves; the slice with its phloem ring, cambium and xylem core),
     beta-carotene (the real skeletal formula: two beta-ionone rings and the 11 conjugated double bonds),
     intestinal villi (columnar cells, capillary net, lacteal) and the vessel under them,
     the skin block (stratum corneum, epidermis with its basal layer, papillae, dermis with collagen bundles, fibroblasts
     and capillary loops, fat lobules), the woman's face (shared person kit), a water glass and an oil drop,
     the Hass avocado (traced outline: pebbled skin, cut half with flesh gradient and pit), the kiwi (traced slice: fuzzy
     rim, radial flesh, seed ring, core), vitamin C (ascorbic acid formula), the collagen triple helix and fibril,
     red lentils in a bowl, amino acids as beads, a fingertip with its nail and a lock of hair, the open palm (traced from
     a photo), the study cards (photo frames, calendar), the ×6 chart.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var GF = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8403a", GOLD = "#e0a128";
var CAR = "#e8772e", CARD = "#b9501a", CARL = "#f7a35c", CORE = "#f3a646", LEAF = "#5f8a2e", LEAFD = "#3d6019", LEAFL = "#8fb54a",
    AVS = "#3f5a1c", AVSD = "#26380e", AVF = "#e9e07a", AVFG = "#a8c447", PIT = "#9a6a3c", PITD = "#6a4322",
    KIS = "#8a6a3e", KISD = "#5e4523", KIF = "#8fbf2e", KIFL = "#c9e36d", SEED = "#1d1a14",
    LEN = "#e2733a", LEND = "#b14d22", LENL = "#f4a066",
    SKIN = "#eec1a3", SKIND = "#d39c7e", EPI = "#f2cfb6", EPID = "#dcab8c", DERM = "#f3c9c2", DERMD = "#dba59d", COL = "#c9756e", COLL = "#e7a59c",
    FAT = "#f5df8a", FATD = "#d8bb59", VES = "#c2453c", VESD = "#8e2b25", VEIN = "#5d78a8", LACT = "#e9e2a0",
    GLASS = "#dfeaf0", WATER = "#a9cbe0";
var DEFS = '<defs><pattern id="gfh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="gfv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="gfs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="gfin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="gfcar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a35c"/><stop offset=".35" stop-color="#ec7d31"/><stop offset=".75" stop-color="#d4621f"/><stop offset="1" stop-color="#a9461a"/></linearGradient>' +
  '<radialGradient id="gfcore" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f9c46d"/><stop offset=".7" stop-color="#f1a446"/><stop offset="1" stop-color="#e48a32"/></radialGradient>' +
  '<radialGradient id="gfphl" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#ef8a39"/><stop offset=".92" stop-color="#e06d24"/><stop offset="1" stop-color="#c4561c"/></radialGradient>' +
  '<radialGradient id="gfavf" cx=".5" cy=".58" r=".55"><stop offset="0" stop-color="#f6ea8e"/><stop offset=".55" stop-color="#e3e07a"/><stop offset=".85" stop-color="#b9cf55"/><stop offset="1" stop-color="#86ad35"/></radialGradient>' +
  '<radialGradient id="gfavs" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#5f7d2a"/><stop offset=".6" stop-color="#3a5417"/><stop offset="1" stop-color="#1f300b"/></radialGradient>' +
  '<radialGradient id="gfpit" cx=".36" cy=".32" r=".7"><stop offset="0" stop-color="#e2b98a"/><stop offset=".45" stop-color="#b98353"/><stop offset="1" stop-color="#6e4422"/></radialGradient>' +
  '<radialGradient id="gfkif" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6f4dc"/><stop offset=".22" stop-color="#e6efb0"/><stop offset=".42" stop-color="#b6d84f"/><stop offset=".85" stop-color="#86b52a"/><stop offset="1" stop-color="#6f9a20"/></radialGradient>' +
  '<radialGradient id="gfkis" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#b08a55"/><stop offset=".6" stop-color="#8a6a3e"/><stop offset="1" stop-color="#5a4020"/></radialGradient>' +
  '<radialGradient id="gflen" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#f8b07a"/><stop offset=".55" stop-color="#e2733a"/><stop offset="1" stop-color="#b14d22"/></radialGradient>' +
  '<linearGradient id="gfbowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc8bb"/><stop offset=".3" stop-color="#f4f0e8"/><stop offset=".7" stop-color="#d9d2c4"/><stop offset="1" stop-color="#a59c8c"/></linearGradient>' +
  '<linearGradient id="gfglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".2"/><stop offset=".12" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".22" stop-color="#ffffff" stop-opacity=".1"/><stop offset=".8" stop-color="#9fb6c3" stop-opacity=".1"/><stop offset=".92" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#9fb6c3" stop-opacity=".35"/></linearGradient>' +
  '<linearGradient id="gfwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3ee"/><stop offset="1" stop-color="#8fb8d2"/></linearGradient>' +
  '<radialGradient id="gfoil" cx=".38" cy=".3" r=".7"><stop offset="0" stop-color="#fff6c4"/><stop offset=".5" stop-color="#f2d25a"/><stop offset="1" stop-color="#c79a1e"/></radialGradient>' +
  '<radialGradient id="gfoilo" cx=".38" cy=".3" r=".7"><stop offset="0" stop-color="#ffe0b0"/><stop offset=".5" stop-color="#f29a3a"/><stop offset="1" stop-color="#c4601c"/></radialGradient>' +
  '<radialGradient id="gfglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".6" stop-color="#ffc35a" stop-opacity=".25"/><stop offset="1" stop-color="#ffc35a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="gfepi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d7c2"/><stop offset="1" stop-color="#e5b497"/></linearGradient>' +
  '<linearGradient id="gfderm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d2cb"/><stop offset="1" stop-color="#e7b2a9"/></linearGradient>' +
  '<linearGradient id="gfves" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0716a"/><stop offset=".5" stop-color="#c2453c"/><stop offset="1" stop-color="#8e2b25"/></linearGradient>' +
  '<linearGradient id="gfvil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7948b"/><stop offset=".35" stop-color="#f4b7ad"/><stop offset="1" stop-color="#cf7a72"/></linearGradient>' +
  '<linearGradient id="gfnail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3dc"/><stop offset=".6" stop-color="#f1c1b6"/><stop offset="1" stop-color="#e8a99b"/></linearGradient>' +
  '<filter id="gfsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="gfsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="gfsoft8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="gfblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function mixc(a, b, k) { var p = function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }, A = p(a), B = p(b);
  return "#" + A.map(function (v, i) { var x = Math.round(lerp(v, B[i], clamp(k))); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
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
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "gfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "gfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#gfh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'gfv') + ')" stroke="none"/>' + (id === 'gfin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#gfsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function circ(cx, cy, r, fill, sw, ex) { return ell(cx, cy, r, r, fill, sw, ex); }
function T(txt, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + col + '">' + txt + '</text>'; }
function shadow(cx, cy, rx, ry, op) { return ell(cx, cy, rx, ry, "#2a2016", 0, ' opacity="' + (op || .18) + '" filter="url(#gfsoft8)"'); }
function shine(cx, cy, rx, ry, rot, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(' + f(rot || 0) + ' ' + f(cx) + ' ' + f(cy) + ')" fill="#fff" opacity="' + (op || .55) + '" filter="url(#gfsoft)"/>'; }
// a pigment speck of beta-carotene (orange, a little glow)
function speck(x, y, r, op) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.9) + '" fill="#ffb347" opacity="' + f(.25 * (op == null ? 1 : op)) + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#e8731f" stroke="#9c3f0f" stroke-width=".9"' + (op != null && op < 1 ? ' opacity="' + f(op) + '"' : '') + '/>'; }

// ── carrot: a Nantes/Imperator root seen from the side, shoulder left, tip right (outline after img/carrot2-3); crown and
//    pinnate leaves; ring wrinkles, lenticels, root hairs. o.leaves (default true), o.cut: cut off at fraction (shows the slice face)
function carrot(x, y, s, o) {
  o = o || {}; var t = now(), out = "", L = 330, W = 66, cut = o.cut || 0, i;
  var top = [], bot = [];
  for (i = 0; i <= 14; i++) { var u = i / 14, xx = u * L, w = W / 2 * (u < .08 ? (.82 + u / .08 * .18) : Math.pow(1 - (u - .08) / .92, .62)) + .8;
    w *= 1 + .04 * Math.sin(i * 2.1); top.push([xx, -w + 2 * Math.sin(i * 1.3)]); bot.push([xx, w * 1.02]); }
  var body = top.concat(bot.reverse());
  if (o.leaves !== false) {   // the leaves: long petioles with feathery pinnate blades, swaying a little
    for (i = 0; i < 7; i++) { var a = -2.2 - i * .16 + .05 * Math.sin(t * 1.3 + i), Ls = 150 + rnd(i) * 70, px = -4, py = -10 + i * 3;
      var pts = [], ax = px, ay = py, aa = a; for (var j = 0; j < 7; j++) { pts.push([ax, ay]); aa += .05 * (i % 2 ? 1 : -1); ax += Math.cos(aa) * Ls / 6; ay += Math.sin(aa) * Ls / 6; }
      out += line(pts, LEAFD, 5.2) + line(pts, LEAF, 3.2);
      for (j = 2; j < 7; j++) { var p = pts[j], dir = Math.atan2(pts[j][1] - pts[j - 1][1], pts[j][0] - pts[j - 1][0]);
        for (var sd = -1; sd <= 1; sd += 2) { var la = dir + sd * .9, ll = 26 - j * 2.2;
          var lp = [[p[0], p[1]], [p[0] + Math.cos(la) * ll * .5 + Math.cos(dir) * 4, p[1] + Math.sin(la) * ll * .5 + Math.sin(dir) * 4], [p[0] + Math.cos(la) * ll, p[1] + Math.sin(la) * ll]];
          out += line(lp, LEAFD, 4.6) + line(lp, j % 2 ? LEAF : LEAFL, 2.8);
          for (var q = 0; q < 3; q++) { var b = lp[1], c = la + (q - 1) * .6; out += line([[b[0] + Math.cos(la) * q * 4, b[1] + Math.sin(la) * q * 4], [b[0] + Math.cos(la) * q * 4 + Math.cos(c) * 9, b[1] + Math.sin(la) * q * 4 + Math.sin(c) * 9]], LEAF, 2.2); } } } }
  }
  var cbody = body; if (cut) cbody = body.filter(function (p) { return p[0] <= cut * L; });
  var inner = shape(cbody, "url(#gfcar)", 0);
  for (i = 0; i < 26; i++) { var rx = 14 + rnd(i + 3) * (L - 40), wr = W / 2 * Math.pow(1 - rx / L, .62);   // ring wrinkles across the root
    inner += '<path d="M' + f(rx) + ' ' + f(-wr) + ' Q' + f(rx + 6 + rnd(i) * 4) + ' 0 ' + f(rx) + ' ' + f(wr) + '" stroke="' + CARD + '" stroke-width="' + f(1 + rnd(i + 9)) + '" fill="none" opacity=".55"/>' +
      '<path d="M' + f(rx + 2) + ' ' + f(-wr * .9) + ' Q' + f(rx + 8 + rnd(i) * 4) + ' 0 ' + f(rx + 2) + ' ' + f(wr * .7) + '" stroke="#ffd29a" stroke-width="1" fill="none" opacity=".4"/>';
    if (i % 2) inner += '<path d="M' + f(rx + 3) + ' ' + f(wr * (rnd(i + 4) - .5)) + ' h' + f(5 + rnd(i) * 5) + '" stroke="#f7d2a0" stroke-width="2" stroke-linecap="round" opacity=".7"/>'; }
  inner += hatchBand(bot.map(function (p) { return [p[0], p[1] - 8]; }).filter(function (p) { return p[0] < L * .9; }), 10, .7);
  inner += shine(L * .3, -W * .22, L * .22, 5, -2, .5);
  out += shape(cbody, "url(#gfcar)", 0) + clipTo(cbody, inner) + vol(cbody) + '<path d="' + CR(cbody, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  for (i = 0; i < 6; i++) { var hx = 60 + i * 42, hw = W / 2 * Math.pow(1 - hx / L, .62); out += line([[hx, hw], [hx + 6, hw + 9 + rnd(i) * 6], [hx + 14, hw + 13 + rnd(i) * 6]], "#c98a55", 1.2); }  // root hairs
  out += ell(-2, -2, 9, W * .42, "#8a6a2e", 2) + ell(-1, -2, 5, W * .3, "#a8853e", 0);   // the crown
  if (cut) { var cx = cut * L, cw = W / 2 * Math.pow(1 - (cut * L - .08 * L) / (.92 * L), .62); out += place(cx, 0, 1, sliceFace(cw * 2, o)); }
  return place(x, y, s, out, o.rot || 0);
}
// the cut face of the root, a little turned toward us: phloem (outer orange), cambium ring, xylem core with rays
function sliceFace(d, o) {
  o = o || {}; var r = d / 2, out = "", rx = r * .45;
  out += ell(0, 0, rx, r, "url(#gfphl)", 2.2) + ell(0, 0, rx * .52, r * .52, "url(#gfcore)", 0) + ell(0, 0, rx * .56, r * .56, "none", 0, ' stroke="#f6c37a" stroke-width="2.2"');
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; out += line([[0, 0], [Math.cos(a) * rx * .5, Math.sin(a) * r * .5]], "#e88a2e", 1.2); }
  return out + ell(0, 0, rx, r, "url(#gfs)", 0);
}
// a carrot slice seen face-on with its depth: skin, phloem, cambium, xylem with rays; o.pig: carotene crystals glow
function carrotSlice(x, y, s, o) {
  o = o || {}; var out = "", R = 100, t = now(), i;
  out += shadow(8, 30, R * 1.02, R * .32, .22);
  out += '<path d="M' + -R + ' 0 v18 A' + R + ' ' + R * .34 + ' 0 0 0 ' + R + ' 18 v-18" fill="' + CARD + '" stroke="' + INK + '" stroke-width="2.2"/>';   // the thickness
  for (i = 0; i < 14; i++) { var a = Math.PI * (i + .5) / 14, xx = -Math.cos(a) * R; out += line([[xx, Math.sin(a) * R * .34], [xx, Math.sin(a) * R * .34 + 16]], "#8e3c12", 1, ' opacity=".5"'); }
  out += ell(0, 0, R, R * .34, "url(#gfphl)", 2.2);
  out += ell(0, 0, R * .55, R * .55 * .34, "url(#gfcore)", 0) + ell(0, 0, R * .58, R * .58 * .34, "none", 0, ' stroke="#f8c983" stroke-width="3"');
  for (i = 0; i < 18; i++) { var b = i / 18 * Math.PI * 2; out += line([[Math.cos(b) * 8, Math.sin(b) * 3], [Math.cos(b) * R * .52, Math.sin(b) * R * .52 * .34]], "#e58a30", 1.3, ' opacity=".8"'); }
  for (i = 0; i < 30; i++) { var c = rnd(i) * Math.PI * 2, rr = R * (.62 + rnd(i + 5) * .32); out += line([[Math.cos(c) * rr, Math.sin(c) * rr * .34], [Math.cos(c) * (rr + 6), Math.sin(c) * (rr + 6) * .34]], "#d06020", 1.2, ' opacity=".6"'); }
  if (o.pig) for (i = 0; i < 40; i++) { var d = rnd(i + 20) * Math.PI * 2, r2 = R * Math.sqrt(rnd(i + 40)) * .95, pp = .5 + .5 * Math.sin(t * 3 + i);
    out += speck(Math.cos(d) * r2, Math.sin(d) * r2 * .34, 2.6, o.pig * (.6 + .4 * pp)); }
  out += ell(0, 0, R, R * .34, "url(#gfs)", 0) + shine(-R * .35, -R * .1, R * .28, 4, -6, .55);
  return place(x, y, s, out);
}

// ── beta-carotene, the real skeletal formula: beta-ionone ring – 18-carbon conjugated chain – beta-ionone ring
//    (11 C=C double bonds in conjugation, 4 methyls on the chain at 9, 13, 13′, 9′). o.k reveal 0..1, o.glow
function betaCarotene(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, out = "", col = o.col || "#c6531a", dx = 16.5, dy = 9.5, t = now();
  // the chain from C7 to C7′: 18 atoms on a zigzag
  var ch = []; for (var i = 0; i <= 17; i++) ch.push([-140 + i * dx, (i % 2 ? -dy : dy)]);
  var dbl = [0, 2, 4, 6, 8, 10, 12, 14, 16];   // C7=C8, C9=C10, C11=C12, C13=C14, C15=C15′ …
  var me = [3, 7, 10, 14];
  function bond(a, b, dbl, w) { var s = line([a, b], col, w || 2.6); if (dbl) { var nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny), off = 4.6; nx = nx / L * off; ny = ny / L * off;
      var side = (a[1] + b[1]) / 2 > 0 ? -1 : 1; s += line([[a[0] + (b[0] - a[0]) * .15 + nx * side, a[1] + (b[1] - a[1]) * .15 + ny * side], [a[0] + (b[0] - a[0]) * .85 + nx * side, a[1] + (b[1] - a[1]) * .85 + ny * side]], col, (w || 2.6) * .85); } return s; }
  var n = Math.round(k * 17), seg = "";
  for (i = 0; i < Math.min(17, n); i++) seg += bond(ch[i], ch[i + 1], dbl.indexOf(i) >= 0);
  me.forEach(function (m) { if (m <= n) { var p = ch[m], sd = p[1] > 0 ? 1 : -1; seg += line([p, [p[0], p[1] + sd * 19]], col, 2.6); } });
  // the rings (hexagons) at both ends, each with a C5=C6 double bond, a gem-dimethyl on C1 and a methyl on C5
  function ring(vx, vy, dir) {   // vertex 0 = C6 at (vx, vy), the ring lies away from the chain (dir -1 left, +1 right)
    var r = 19, cx = vx + dir * r, pts = []; for (var j = 0; j < 6; j++) { var a = (dir < 0 ? 0 : Math.PI) + j * Math.PI / 3; pts.push([cx + r * Math.cos(a), vy + r * Math.sin(a)]); }
    var s = ""; for (j = 0; j < 6; j++) s += bond(pts[j], pts[(j + 1) % 6], j === 0, 2.6);   // C5=C6
    var out1 = function (p, ang, L) { return line([p, [p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L]], col, 2.6); };
    var a1 = Math.atan2(pts[1][1] - vy - 0, pts[1][0] - cx), a5 = Math.atan2(pts[5][1] - vy, pts[5][0] - cx);
    s += out1(pts[1], a1, 16);                                         // methyl on C5
    s += out1(pts[5], a5 - .5, 16) + out1(pts[5], a5 + .5, 16);         // gem-dimethyl on C1
    return s; }
  var e0 = [ch[0][0] - dx, ch[0][1] - dy], e1 = [ch[17][0] + dx, ch[17][1] + dy];
  if (k > .02) seg += line([ch[0], e0], col, 2.6) + ring(e0[0], e0[1], -1);
  if (k > .98) seg += line([ch[17], e1], col, 2.6) + ring(e1[0], e1[1], 1);
  if (o.glow) out += '<g filter="url(#gfsoft8)" opacity="' + f(o.glow * (.5 + .2 * Math.sin(t * 3))) + '">' + seg.replace(/stroke="#[0-9a-f]+"/g, 'stroke="#ffb347"').replace(/stroke-width="[\d.]+"/g, 'stroke-width="9"') + '</g>';
  out += '<g stroke-linejoin="round">' + seg + '</g>';
  return place(x, y, s, out);
}

// ── intestinal villi in a side cut (after the villus diagrams in img/villi1-2): each villus a finger of tall columnar
//    cells with nuclei, a capillary net (red artery side, blue vein side) and a central lacteal; under them the vessel.
//    o.pig: pigment specks in the gut (0..1), o.inside: how many got in (0..1), o.fat: fat droplets carrying them,
//    o.flow: specks running in the vessel, o.n villi (default 4), w width
function villi(x, y, s, o) {
  o = o || {}; var t = now(), out = "", n = o.n || 4, W = o.w || 560, H = 300, vw = W / n, i, j;
  // the vessel and wall under the villi
  out += '<rect x="0" y="' + (H - 10) + '" width="' + W + '" height="90" fill="url(#gfderm)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 18; i++) out += line([[i * W / 18, H + 40], [i * W / 18 + 20, H + 62]], "#c98d84", 1.4, ' opacity=".5"');
  var vy = H + 44; out += '<rect x="-4" y="' + (vy - 17) + '" width="' + (W + 8) + '" height="34" rx="17" fill="url(#gfves)" stroke="' + INK + '" stroke-width="2.2"/>' + line([[0, vy - 10], [W, vy - 10]], "#f29a92", 2.5, ' opacity=".7"');
  for (i = 0; i < 14; i++) { var bx = ((i / 14 * W + t * 60) % (W + 40)) - 20; out += ell(bx, vy + 3 * Math.sin(i), 6, 4, "#a8322b", 0, ' opacity=".8"'); }   // red cells moving
  if (o.flow) for (i = 0; i < 12; i++) { var sx = ((i / 12 * W + t * 90) % (W + 40)) - 20; out += speck(sx, vy - 3 + 5 * Math.sin(i * 2.7), 3.6, o.flow); }
  for (i = 0; i < n; i++) {
    var cx = vw * (i + .5), hw = vw * .36, top = 40 + (i % 2) * 12, sway = 3 * Math.sin(t * 1.2 + i);
    var outl = [[cx - hw, H], [cx - hw * 1.02 + sway * .3, H * .65], [cx - hw * .98 + sway * .7, top + hw * .9], [cx - hw * .7 + sway, top + hw * .25], [cx + sway, top], [cx + hw * .7 + sway, top + hw * .25], [cx + hw * .98 + sway * .7, top + hw * .9], [cx + hw * 1.02 + sway * .3, H * .65], [cx + hw, H]];
    var inn = outl.map(function (p) { return [cx + (p[0] - cx) * .72, p[1] + (p[1] < H * .5 ? 16 : 0)]; });
    var cells = ""; // columnar epithelium: tall cells along the border, each with its nucleus, brush border dots outside
    for (j = 0; j < 22; j++) { var u = j / 21, a0 = Math.PI * (1 - u), px = cx + sway + Math.cos(a0) * hw * .86, py = u > .15 && u < .85 ? top + hw - Math.sin(a0) * hw * .86 : 0;
      if (u <= .15 || u >= .85) continue; cells += line([[px, py], [cx + sway + Math.cos(a0) * hw * .62, top + hw - Math.sin(a0) * hw * .62]], "#b55f57", 1.1, ' opacity=".7"'); }
    for (j = 0; j < 7; j++) { var yy = top + hw + 14 + j * ((H - top - hw - 20) / 7); cells += line([[cx - hw * .98, yy], [cx - hw * .7, yy]], "#b55f57", 1.1, ' opacity=".7"') + line([[cx + hw * .98, yy], [cx + hw * .7, yy]], "#b55f57", 1.1, ' opacity=".7"') +
      ell(cx - hw * .84, yy + 9, 3.5, 6, "#7d3a5c", 0, ' opacity=".75"') + ell(cx + hw * .84, yy + 9, 3.5, 6, "#7d3a5c", 0, ' opacity=".75"'); }
    var net = "";   // capillary net: artery up one side, vein down the other, rungs between, lacteal in the middle
    net += line([[cx - hw * .45, H], [cx - hw * .48 + sway * .6, top + hw * 1.2], [cx + sway, top + hw * .55], [cx + hw * .48 + sway * .6, top + hw * 1.2], [cx + hw * .45, H]], VES, 3);
    net += line([[cx + hw * .3, H], [cx + hw * .32 + sway * .5, top + hw * 1.25]], VEIN, 3);
    for (j = 0; j < 6; j++) { var ry = top + hw * 1.3 + j * (H - top - hw * 1.3) / 6; net += line([[cx - hw * .47, ry], [cx - hw * .2, ry + 5], [cx + hw * .45, ry - 3]], j % 2 ? VES : "#a3537a", 1.6); }
    net += '<path d="M' + f(cx - 7) + ' ' + H + ' V' + f(top + hw * 1.1) + ' a7 7 0 0 1 14 0 V' + H + '" fill="' + LACT + '" stroke="#b9a94e" stroke-width="1.6"/>';
    out += shape(outl, "url(#gfvil)", 0) + clipTo(outl, cells + shape(inn, "#f6c8c0", 0) + net + hatchBand(outl.slice(5).map(function (p) { return [p[0] - 8, p[1]]; }), 12, .6)) + vol(outl) + '<path d="' + CR(outl, false) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
    for (j = 0; j < 26; j++) { var v = j / 25, aa = Math.PI * (1 - v), bx2 = cx + sway + Math.cos(aa) * (hw + 4), by2 = top + hw - Math.sin(aa) * (hw + 4); if (v > .12 && v < .88) out += circ(bx2, by2, 1.6, "#a8574f"); }   // brush border
    if (o.inside) for (j = 0; j < 8; j++) { var ku = ((t * .35 + j / 8 + i * .13) % 1), sp = [cx - hw * .45 + rnd(j + i * 9) * hw * .9, top + hw * .6 + ku * (H - top - hw * .6)]; if (rnd(j * 3 + i) < o.inside) out += speck(sp[0], sp[1], 3.2, 1); }
  }
  if (o.pig) for (i = 0; i < 26; i++) {   // pigment specks drifting in the gut, above and between the villi
    var gx = (rnd(i) * W + t * 14 * (rnd(i + 2) - .5)) % W, gy = 10 + rnd(i + 7) * 120 + 6 * Math.sin(t * 1.4 + i);
    if (o.fat && i % 3 === 0) { out += circ(gx, gy, 13, "url(#gfoil)", 1.6) + speck(gx - 3, gy + 2, 3, 1) + speck(gx + 4, gy - 3, 2.6, 1) + shine(gx - 4, gy - 5, 4, 2.2, -20, .7); }
    else if (!o.fat || i % 3) out += speck(gx, gy, 3.4, o.pig * (o.fat ? .5 : 1)); }
  return place(x, y, s, out);
}

// ── the skin block in a cut (after the skin diagrams in img/skin1-3): top face with fine lines and pores, the stratum
//    corneum, the epidermis with its cells and a wavy basal layer over the dermal papillae, the dermis with collagen
//    bundles, elastin, fibroblasts and capillary loops, the fat lobules. W×H in units; returns svg.
//    o.carot 0..1 (carotene in the epidermis: orange specks and a golden tint), o.flow (specks moving up the capillaries),
//    o.collagen: "net" (firm, woven) | "loose" (unlinked, sagging) — default woven, o.hi: "epi" | "derm" to highlight
function skinCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = o.w || 520, H = o.h || 520, D = 70, i, j;
  var yE = 70, yB = 160, yF = H - 110;   // epidermis top (after the cornified layer), basal wave, fat starts
  var wave = []; for (i = 0; i <= 16; i++) wave.push([i * W / 16, yB + 26 * Math.sin(i * 1.2) + 6 * Math.sin(i * 3.1)]);
  // right side face (darker), top face
  var side = [[W, 0], [W + D, -D * .55], [W + D, H - D * .55], [W, H]];
  out += '<path d="M' + W + ' 0 L' + (W + D) + ' ' + (-D * .55) + ' L' + (W + D) + ' ' + (H - D * .55) + ' L' + W + ' ' + H + ' Z" fill="' + mixc(EPID, "#c88f73", .4) + '" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M' + W + ' ' + yF + ' L' + (W + D) + ' ' + (yF - D * .55) + ' L' + (W + D) + ' ' + (H - D * .55) + ' L' + W + ' ' + H + ' Z" fill="' + FATD + '" opacity=".8"/>';
  out += '<path d="M' + W + ' 40 L' + (W + D) + ' ' + (40 - D * .55) + ' L' + (W + D) + ' ' + (yF - D * .55) + ' L' + W + ' ' + yF + ' Z" fill="' + DERMD + '" opacity=".75"/>';
  var gold = clamp(o.carot || 0);
  out += '<path d="M0 0 L' + D + ' ' + (-D * .55) + ' L' + (W + D) + ' ' + (-D * .55) + ' L' + W + ' 0 Z" fill="' + mixc("#f1c7ab", "#f2b46a", gold * .6) + '" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 9; i++) out += line([[20 + i * 60, -4], [20 + i * 60 + D * .55, -D * .5]], "#c98f73", 1.2, ' opacity=".6"');   // skin lines
  for (i = 0; i < 14; i++) out += circ(30 + rnd(i) * (W - 20) + rnd(i + 1) * D * .6, -6 - rnd(i + 1) * D * .45, 2, "#b47a60");   // pores
  // front face layers
  var front = "";
  front += '<rect x="0" y="' + yF + '" width="' + W + '" height="' + (H - yF) + '" fill="' + FAT + '"/>';
  for (i = 0; i < 9; i++) for (j = 0; j < 2; j++) { var fx = 30 + i * 62 + j * 26, fy = yF + 32 + j * 46; front += ell(fx, fy, 28, 22, "#f8e8a6", 1.4, ' stroke-opacity=".5"') + shine(fx - 8, fy - 8, 9, 5, -20, .5); }
  var derm = [[0, 0]].concat(wave).concat([[W, 0], [W, yF], [0, yF]]);
  front += '<path d="M0 ' + yB + ' ' + CR(wave, false).replace(/^M[^C]*/, 'L' + f(wave[0][0]) + ' ' + f(wave[0][1]) + ' ') + ' L' + W + ' ' + yF + ' L0 ' + yF + ' Z" fill="url(#gfderm)"/>';
  // collagen bundles: thick wavy pink fibres woven across the dermis; elastin thin blue curls; fibroblasts
  var colg = "", loose = o.collagen === "loose";
  for (i = 0; i < 16; i++) { var y0 = yB + 50 + (i % 8) * ((yF - yB - 70) / 8), dir = i < 8 ? 1 : -1, ph = rnd(i) * 6, pts = [];
    for (j = 0; j <= 10; j++) { var xx = j * W / 10, yy = y0 + dir * (j * 9 - 45) * (loose ? .2 : 1) + 9 * Math.sin(j * 1.3 + ph) + (loose ? j * j * .9 : 0); pts.push([xx, yy]); }
    if (loose) { var cutAt = 3 + (i % 5); colg += line(pts.slice(0, cutAt), "#9c4b45", 8.5) + line(pts.slice(0, cutAt), COLL, 6) + line(pts.slice(cutAt + 1), "#9c4b45", 8.5) + line(pts.slice(cutAt + 1), COLL, 6); }
    else { colg += line(pts, "#9c4b45", 7.5) + line(pts, COL, 5.2) + line(pts.map(function (p) { return [p[0], p[1] - 1.6]; }), COLL, 2, ' opacity=".8"'); } }
  for (i = 0; i < 10; i++) { var ex = 30 + rnd(i + 30) * (W - 60), ey = yB + 60 + rnd(i + 31) * (yF - yB - 90); colg += line([[ex, ey], [ex + 20, ey - 14], [ex + 36, ey + 6], [ex + 54, ey - 10]], "#5d8fa8", 2); }
  for (i = 0; i < 7; i++) { var bx = 40 + rnd(i + 50) * (W - 80), by = yB + 70 + rnd(i + 51) * (yF - yB - 100); colg += ell(bx, by, 13, 6, "#d58ab0", 1.4, ' transform="rotate(' + f(-20 + rnd(i) * 40) + ' ' + f(bx) + ' ' + f(by) + ')"') + ell(bx, by, 4, 3, "#7d3a5c", 0); }
  front += colg;
  // capillary loops rising into each papilla, fed from a vessel pair at the bottom of the dermis
  var vy = yF - 26;
  front += '<rect x="0" y="' + (vy - 9) + '" width="' + W + '" height="18" rx="9" fill="url(#gfves)" stroke="' + INK + '" stroke-width="1.8"/>' + '<rect x="0" y="' + (vy + 12) + '" width="' + W + '" height="12" rx="6" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="1.5"/>';
  var sp = yB + 80; front += line([[0, sp], [W * .25, sp + 8], [W * .5, sp - 4], [W * .75, sp + 6], [W, sp]], VESD, 7) + line([[0, sp], [W * .25, sp + 8], [W * .5, sp - 4], [W * .75, sp + 6], [W, sp]], VES, 5);
  for (i = 0; i < 4; i++) { var vx = 60 + i * 130; front += line([[vx, vy - 8], [vx + 10, (sp + vy) / 2], [vx, sp + 4]], VESD, 6) + line([[vx, vy - 8], [vx + 10, (sp + vy) / 2], [vx, sp + 4]], VES, 4); }
  for (i = 1; i < 16; i += 2) { var px = wave[i][0], py = wave[i][1] + 16; var loop = [[px - 7, sp], [px - 8, (py + sp) / 2], [px - 5, py + 8], [px, py], [px + 5, py + 8], [px + 8, (py + sp) / 2], [px + 7, sp]];
    front += line(loop, VESD, 4.5) + line(loop, VES, 3);
    if (o.flow) for (j = 0; j < 3; j++) { var ku = (t * .5 + j / 3 + i * .07) % 1, p = loop[Math.min(6, Math.floor(ku * 6))], q = loop[Math.min(6, Math.floor(ku * 6) + 1)], kk = ku * 6 % 1; front += speck(lerp(p[0], q[0], kk), lerp(p[1], q[1], kk), 3.2, o.flow); } }
  if (o.flow) for (i = 0; i < 10; i++) { var sx = ((i / 10 * W + t * 80) % (W + 20)) - 10; front += speck(sx, vy, 3.2, o.flow); }
  // epidermis: layered cells, flattening toward the top; the basal row of cubic cells along the wave
  var epi = [[0, 0], [W, 0]].concat(wave.slice().reverse());
  var cells = "";
  for (i = 0; i < 4; i++) for (j = 0; j < 20; j++) { var cxp = (j + (i % 2) * .5) * W / 19, cyp = yE + 14 + i * 22; cells += ell(cxp, cyp, 14 - i * 0, 9 - i, mixc("#f8dccb", "#f4c79a", gold * .5), 1, ' stroke="#c99079" stroke-opacity=".7"') + circ(cxp, cyp, 2.4, "#b7826b"); }
  for (j = 0; j < 34; j++) { var u = j / 33, wp = wave[Math.min(15, Math.floor(u * 16))], wq = wave[Math.min(16, Math.floor(u * 16) + 1)], kk = u * 16 % 1, bx = lerp(wp[0], wq[0], kk), byy = lerp(wp[1], wq[1], kk) - 10;
    cells += ell(bx, byy, 8, 9, "#e8b29a", 1, ' stroke="#b4775e"') + circ(bx, byy, 3.2, "#7a4a3a"); }
  if (gold > 0) for (i = 0; i < 70; i++) { var gx = rnd(i + 100) * W, gy = yE + 6 + rnd(i + 101) * (yB - yE - 10); cells += speck(gx, gy, 2.6, gold * (.7 + .3 * Math.sin(t * 2 + i))); }
  front += clipD('M0 0 L' + W + ' 0 L' + W + ' ' + f(wave[16][1]) + ' ' + CR(wave.slice().reverse(), false).replace(/^M[^C]*/, '') + ' Z', '<rect x="0" y="0" width="' + W + '" height="' + yB * 1.4 + '" fill="url(#gfepi)"/>' + cells +
    (gold ? '<rect x="0" y="0" width="' + W + '" height="' + yB * 1.4 + '" fill="#f6a640" opacity="' + f(gold * .22) + '"/>' : ''));
  // stratum corneum: flat, flaking sheets at the top
  front += '<rect x="0" y="0" width="' + W + '" height="' + yE + '" fill="' + mixc("#f7e3d4", "#f7cf95", gold * .5) + '"/>';
  for (i = 0; i < 6; i++) front += line([[0, 10 + i * 10], [W * .3, 12 + i * 10 + 2 * Math.sin(i)], [W * .7, 9 + i * 10], [W, 11 + i * 10]], "#d3a68e", 1.4, ' opacity=".7"');
  for (i = 0; i < 5; i++) { var fx2 = 40 + i * 110; front += '<path d="M' + fx2 + ' 0 q14 -10 32 -6 q-6 6 -2 10 Z" fill="#f7e8dc" stroke="#c99a82" stroke-width="1"/>'; }
  front += line(wave, "#9c5a44", 2.2);
  front += hatchBand([[W - 6, 8], [W - 6, H - 8]], 16, .5);
  out += clipD('M0 0 H' + W + ' V' + H + ' H0 Z', front) + '<path d="M0 0 H' + W + ' V' + H + ' H0 Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.hi) { var hy0 = o.hi === "epi" ? 0 : yB, hy1 = o.hi === "epi" ? yB + 26 : yF; out += '<rect x="-6" y="' + (hy0 - 4) + '" width="' + (W + 12) + '" height="' + (hy1 - hy0 + 8) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8" rx="8"/>'; }
  return place(x, y, s, out);
}

// ── the woman's face, big, with the shared person kit's head (hair long, fem). o.glow 0..1 (golden carotenoid glow),
//    o.tan 0..1 (sun tan), o.dull 0..1 (greyish), o.face (expression), sz = head height in px
function face(x, y, sz, o) {
  o = o || {}; var t = now(), c = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
  var base = "#e0a98a", glow = clamp(o.glow || 0), tan = clamp(o.tan || 0), dull = clamp(o.dull || 0);
  var sk = mixc(mixc(mixc(base, "#c9a596", dull * .7), "#ecae6a", glow * .55), "#a9714c", tan * .75);
  c.shirt = o.shirt || "#d79b8e"; c.shirtD = o.shirtD || "#b57a6e"; c.skin = sk; c.skinD = mixc(sk, "#8a5a40", .35); c.skinL = mixc(sk, "#fff4e0", .35 + glow * .15);
  var blink = Math.sin(t * 2.3 + (o.seed || 0)) > .965 ? .05 : 1, fc = Object.assign({ mouth: "smile" }, o.face || {}); fc.eyes = (fc.eyes || 1) * blink;
  var out = "", sc = sz / 52, P = PERSON.front({ x: 0, y: 0, s: sc, legs: "stand", outfit: { base: "woman", colors: { shirt: o.shirt || "#d79b8e", shirtD: o.shirtD || "#b57a6e" } }, colors: c, breath: .5 + .5 * Math.sin(t * 1.6), face: fc, head: { tilt: (o.tilt || 0) + 2.5 * Math.sin(t * 1.1), turn: o.turn || 0 } });
  var hx = P.joints.head[0], hy = P.joints.head[1];
  if (glow) out += circ(0, 0, sz * .95, "url(#gfglow)", 0, ' opacity="' + f(glow * (.85 + .15 * Math.sin(t * 2))) + '"');
  out += G('translate(' + f(-hx) + ' ' + f(-hy) + ')', P.svg);
  if (glow > .3) for (var i = 0; i < 5; i++) { var a = i * 1.3 + t * .4, r = sz * (.55 + .1 * rnd(i)), k = .5 + .5 * Math.sin(t * 3 + i * 2);
    out += G('translate(' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r * .7 - sz * .1) + ') scale(' + f(k * glow * sz / 200) + ')', '<path d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill="#fff6c9" stroke="#e0a128" stroke-width="1.2"/>'); }
  return place(x, y, 1, out);
}

// ── a glass of water (a real tumbler: tapered wall, thick base, rim ellipse, refraction streaks) with carotene that does
//    NOT dissolve: orange clumps floating and settled. o.drop: an oil drop beside it (o.dropK 0..1 how much it took in)
function glassWater(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  out += shadow(0, 190, 120, 16, .2);
  var wall = [[-92, -150], [92, -150], [78, 180], [-78, 180]];
  out += '<path d="M-90 -86 L90 -86 L78 176 L-78 176 Z" fill="url(#gfwater)" opacity=".9"/>';
  out += ell(0, -86, 90, 14, "#dcecf5", 1.4, ' stroke-opacity=".6" opacity=".95"');
  for (i = 0; i < 9; i++) { var ax = -60 + rnd(i) * 120, ay = -88 + 3 * Math.sin(t * 1.5 + i); out += G('translate(' + f(ax) + ' ' + f(ay) + ') rotate(' + f(rnd(i) * 90) + ')', '<path d="M-8 -3 L-2 -6 L7 -4 L9 2 L1 6 L-7 4 Z" fill="#ec7d31" stroke="#9c3f0f" stroke-width="1.2"/>'); }   // floating clumps
  for (i = 0; i < 7; i++) out += G('translate(' + f(-50 + rnd(i + 9) * 100) + ' ' + f(160 + rnd(i) * 10) + ') rotate(' + f(rnd(i + 3) * 90) + ')', '<path d="M-7 -3 L-2 -5 L6 -4 L8 2 L1 5 L-6 4 Z" fill="#d4621f" stroke="#9c3f0f" stroke-width="1.2"/>');
  out += '<path d="M-78 176 L78 176 L76 196 Q0 204 -76 196 Z" fill="#cfe0ea" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M-92 -150 L92 -150 L78 180 L-78 180 Z" fill="url(#gfglass)" stroke="' + INK + '" stroke-width="2.4"/>' + ell(0, -150, 92, 15, "none", 2.4, ' stroke="' + INK + '"') + ell(0, -150, 86, 11, "none", 0, ' stroke="#fff" stroke-width="2" opacity=".7"');
  out += line([[-70, -130], [-60, 160]], "#fff", 5, ' opacity=".6"') + line([[66, -120], [58, 150]], "#fff", 3, ' opacity=".45"');
  return place(x, y, s, out);
}
function oilDrop(x, y, s, o) { o = o || {}; var k = clamp(o.k || 0), t = now(), out = "", wob = 1 + .03 * Math.sin(t * 2);
  var pts = [[0, -70 * wob], [34, -30], [52, 14], [44, 52], [0, 70], [-44, 52], [-52, 14], [-34, -30]];
  out += shadow(0, 82, 50, 8, .2) + solid(pts, k > .5 ? "url(#gfoilo)" : "url(#gfoil)", 2.4);
  if (k) { out += '<path d="' + CR(pts, true) + '" fill="#ef8a2e" opacity="' + f(k * .55) + '"/>'; for (var i = 0; i < 9; i++) out += speck(-24 + rnd(i) * 48, -10 + rnd(i + 3) * 60, 3, k); }
  return place(x, y, s, out + shine(-16, -22, 10, 18, 20, .7)); }

// ── the Hass avocado (outline traced from img/avo2): o.half = the cut half with its pit (flesh yellow in the middle, green
//    toward the skin, a thin dark rind), else the whole fruit with pebbled skin. o.oil: fat droplets glisten on the flesh
var AVO = [[-2, -100], [-17, -91], [-31, -80], [-40, -65], [-49, -50], [-58, -34], [-65, -18], [-69, 0], [-69, 17], [-69, 35], [-64, 52], [-55, 67], [-43, 80], [-27, 90], [-13, 99], [6, 99], [22, 93], [37, 83], [48, 71], [57, 57], [64, 41], [68, 24], [69, 7], [65, -11], [61, -28], [56, -45], [50, -62], [45, -79], [32, -92], [17, -100]];
function avocado(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  out += shadow(6, 104, 70, 12, .22);
  if (o.half) {
    out += solid(AVO, "url(#gfavs)", 2.4);
    var fl = AVO.map(function (p) { return [p[0] * .9, p[1] * .92 + 2]; });
    out += shape(fl, "url(#gfavf)", 1.6) + clipTo(fl, hatchBand(fl.slice(16, 26).map(function (p) { return [p[0] - 6, p[1] - 4]; }), 10, .45) +
      (o.oil ? (function () { var s2 = ""; for (var j = 0; j < 22; j++) { var a = rnd(j) * 6.28, r = 40 + rnd(j + 1) * 26, px = Math.cos(a) * r * .8, py = 18 + Math.sin(a) * r, k = .6 + .4 * Math.sin(t * 2.4 + j); s2 += circ(px, py, 3 + rnd(j + 2) * 3, "url(#gfoil)", .8, ' opacity="' + f(o.oil * k) + '"') + circ(px - 1, py - 1, 1.2, "#fff", 0, ' opacity="' + f(o.oil * .9) + '"'); } return s2; })() : ''));
    out += vol(fl, "gfs");
    out += ell(0, 28, 37, 40, "#c9b25a", 0, ' opacity=".5"');   // the pit's hollow ring
    out += circ(0, 26, 33, "url(#gfpit)", 2.2) + '<path d="M-28 14 Q-6 -2 20 4" stroke="#7a4a26" stroke-width="1.6" fill="none" opacity=".6"/><path d="M-24 40 Q4 54 28 36" stroke="#7a4a26" stroke-width="1.6" fill="none" opacity=".5"/>' + shine(-11, 12, 9, 5, -30, .75);
  } else {
    out += solid(AVO, "url(#gfavs)", 2.4);
    var bumps = ""; for (i = 0; i < 160; i++) { var a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)), px = Math.cos(a) * r * 62, py = Math.sin(a) * r * 92; bumps += circ(px, py, 1.6 + rnd(i + 2) * 2.4, rnd(i + 3) > .5 ? "#6d8a35" : "#22340b", 0, ' opacity=".7"'); }
    out += clipTo(AVO, bumps + hatchBand(AVO.slice(17, 27).map(function (p) { return [p[0] - 8, p[1]]; }), 14, .5)) + vol(AVO) + '<path d="' + CR(AVO, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    out += ell(4, -98, 7, 4, "#8a6a3e", 1.6) + shine(-26, -40, 12, 24, 20, .35);
  }
  return place(x, y, s, out, o.rot || 0);
}

// ── the kiwi (slice outline traced from img/kiwi1): fuzzy brown rim, green flesh with radial translucent lines, a ring
//    of black seeds pointing outward, the white core. o.whole: the fuzzy whole fruit. o.c: vitamin C letters rising
var KIWI = [[-11, -96], [-27, -90], [-46, -82], [-63, -73], [-76, -60], [-89, -45], [-97, -27], [-100, -6], [-96, 14], [-88, 33], [-80, 51], [-71, 67], [-54, 77], [-36, 88], [-16, 95], [7, 96], [29, 93], [48, 86], [67, 77], [81, 63], [91, 46], [97, 26], [100, 4], [97, -16], [89, -36], [79, -53], [66, -67], [50, -80], [32, -89], [11, -93]];
function kiwi(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  out += shadow(6, 104, 96, 14, .22);
  if (o.whole) {
    var sh = KIWI.map(function (p) { return [p[0] * 1.15, p[1] * .8]; });
    out += solid(sh, "url(#gfkis)", 2.4);
    var hair = ""; for (i = 0; i < 420; i++) { var a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)) * .98, px = Math.cos(a) * r * 112, py = Math.sin(a) * r * 76, aa = rnd(i + 3) * 6.28; hair += line([[px, py], [px + Math.cos(aa) * 4, py + Math.sin(aa) * 4]], rnd(i + 4) > .5 ? "#5e4523" : "#c7a171", 1.1); }
    out += clipTo(sh, hair + hatchBand(sh.slice(16, 26).map(function (p) { return [p[0] - 8, p[1] - 4]; }), 14, .5)) + '<path d="' + CR(sh, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    for (i = 0; i < 40; i++) { var b = i / 40 * 6.28, p = [Math.cos(b) * 114, Math.sin(b) * 78]; out += line([p, [p[0] + Math.cos(b) * 5, p[1] + Math.sin(b) * 5]], "#8a6a3e", 1.2); }
    out += ell(-112, -4, 6, 9, "#5e4523", 1.6);
    return place(x, y, s, out, o.rot || 0);
  }
  out += shape(KIWI, "#7b5c32", 2.4);
  for (i = 0; i < 90; i++) { var a2 = i / 90 * 6.28, R = 100; out += line([[Math.cos(a2) * R * .98, Math.sin(a2) * R * .96], [Math.cos(a2) * (R + 1.5), Math.sin(a2) * (R + 1.2)]], "#8a6a3e", .9); }
  var fl = KIWI.map(function (p) { return [p[0] * .93, p[1] * .93]; });
  var inn = '<rect x="-110" y="-110" width="220" height="220" fill="url(#gfkif)"/>';
  for (i = 0; i < 64; i++) { var a3 = i / 64 * 6.28 + .03 * Math.sin(i); inn += line([[Math.cos(a3) * 26, Math.sin(a3) * 26], [Math.cos(a3) * 92, Math.sin(a3) * 92]], i % 2 ? "#d6ec8e" : "#7fae24", i % 2 ? 2 : 1.2, ' opacity=".55"'); }
  for (i = 0; i < 70; i++) { var a4 = i / 70 * 6.28 + .05 * rnd(i), r4 = 38 + rnd(i + 2) * 12; inn += G('translate(' + f(Math.cos(a4) * r4) + ' ' + f(Math.sin(a4) * r4) + ') rotate(' + f(a4 * 180 / Math.PI) + ')', '<path d="M-5 0 Q0 -3.4 6 0 Q0 3.4 -5 0 Z" fill="' + SEED + '"/><circle cx="2" cy="-1" r=".9" fill="#fff" opacity=".6"/>'); }
  var core = []; for (i = 0; i < 16; i++) { var a5 = i / 16 * 6.28, r5 = (i % 2 ? 22 : 30) + rnd(i + 7) * 4; core.push([Math.cos(a5) * r5 * 1.1, Math.sin(a5) * r5 * .7]); }
  inn += shape(core, "#f7f5e0", 0) + '<path d="' + CR(core, true) + '" fill="#fffef2" opacity=".6" filter="url(#gfsoft)"/>';
  inn += hatchBand(fl.slice(16, 26).map(function (p) { return [p[0] - 6, p[1] - 6]; }), 10, .35);
  out += clipTo(fl, inn) + '<path d="' + CR(fl, true) + '" fill="none" stroke="#5e7a1a" stroke-width="1.6"/>' + vol(KIWI, "gfs");
  out += shine(-40, -50, 26, 8, -40, .45);
  if (o.c) for (i = 0; i < 6; i++) { var ku = (t * .3 + i / 6) % 1, cx = -70 + i * 28 + 8 * Math.sin(t + i), cy = -110 - ku * 120; out += G('translate(' + f(cx) + ' ' + f(cy) + ')', circ(0, 0, 14, "#fff6c9", 2, ' stroke="#e0a128"') + T("C", 0, 7, 18, "#c27c0e", 800), (1 - ku) * o.c); }
  return place(x, y, s, out, o.rot || 0);
}

// ── vitamin C (L-ascorbic acid), the real formula: a five-membered lactone ring with the C=C enediol (two OH), the ring
//    O and the C=O, and the side chain CH(OH)–CH2OH. Drawn in ink with O in red.
function vitC(x, y, s, o) {
  o = o || {}; var out = "", c = o.col || INK, r = 34;
  var P = []; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; P.push([Math.cos(a) * r, Math.sin(a) * r]); }   // P0 = ring O (top)
  function b(a, b2, dbl) { var s2 = line([a, b2], c, 3); if (dbl) { var nx = b2[1] - a[1], ny = -(b2[0] - a[0]), L = Math.hypot(nx, ny); nx = nx / L * 6; ny = ny / L * 6; s2 += line([[a[0] * .8 + b2[0] * .2 + nx, a[1] * .8 + b2[1] * .2 + ny], [a[0] * .2 + b2[0] * .8 + nx, a[1] * .2 + b2[1] * .8 + ny]], c, 3); } return s2; }
  out += b(P[0], P[1]) + b(P[1], P[2]) + b(P[2], P[3], true) + b(P[3], P[4]) + b(P[4], P[0]);
  out += b(P[1], [P[1][0] + 30, P[1][1] - 14], true) + T("O", P[1][0] + 40, P[1][1] - 8, 22, RED, 800);
  out += b(P[2], [P[2][0] + 24, P[2][1] + 26]) + T("OH", P[2][0] + 40, P[2][1] + 44, 20, RED, 800);
  out += b(P[3], [P[3][0] - 24, P[3][1] + 26]) + T("HO", P[3][0] - 40, P[3][1] + 44, 20, RED, 800);
  var s1 = [P[4][0] - 34, P[4][1] - 12], s2 = [s1[0] - 22, s1[1] - 28]; out += b(P[4], s1) + b(s1, s2) + b(s1, [s1[0] - 30, s1[1] + 12]) + T("OH", s1[0] - 50, s1[1] + 22, 18, RED, 800) + T("OH", s2[0] - 4, s2[1] - 10, 18, RED, 800);
  out += '<circle cx="' + f(P[0][0]) + '" cy="' + f(P[0][1]) + '" r="11" fill="' + PAPER + '"/>' + T("O", P[0][0], P[0][1] + 8, 22, RED, 800);
  return place(x, y, s, out);
}

// ── collagen (after img/collagen1): three alpha chains, each a string of amino-acid beads (Gly small grey, Pro, Hyp),
//    wound into a right-handed triple helix. o.k 0..1 how wound (0 = three loose wavy chains), o.ties 0..1 cross-links
//    (the bonds vitamin C lets the body make) glowing between the chains, L length, o.fibril: the banded fibril
function collagen(x, y, s, o) {
  o = o || {}; var t = now(), out = "", L = o.L || 420, k = o.k == null ? 1 : o.k, ties = o.ties || 0, N = 60, i, c;
  var cols = [["#c9756e", "#9c4b45"], ["#d99a6a", "#a8693c"], ["#b9708c", "#874760"]];
  if (o.fibril) {   // a fibril: many molecules side by side, the D-banding of light and dark stripes
    var fb = ""; for (i = 0; i < 18; i++) { var xx = -L / 2 + i * L / 18; fb += '<rect x="' + f(xx) + '" y="-34" width="' + f(L / 36) + '" height="68" fill="#f6dcc8" opacity=".8"/>'; }
    for (i = 0; i < 9; i++) fb += line([[-L / 2, -30 + i * 7.5], [L / 2, -30 + i * 7.5 + 2 * Math.sin(i)]], "#9c4b45", 1, ' opacity=".5"');
    var rect = [[-L / 2, -34], [L / 2, -34], [L / 2 + 10, 0], [L / 2, 34], [-L / 2, 34], [-L / 2 - 10, 0]];
    return place(x, y, s, shape(rect, "#d58475", 0) + clipTo(rect, fb) + vol(rect) + '<path d="' + CR(rect, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>');
  }
  var pts = [[], [], []], dep = [[], [], []];
  for (c = 0; c < 3; c++) for (i = 0; i <= N; i++) { var u = i / N, ph = u * Math.PI * 2 * 3.2 + c * 2.094 + t * .6, amp = 18,
      loose = (1 - k) * (c - 1) * 46 + (1 - k) * 10 * Math.sin(u * 9 + c * 2 + t);
      pts[c].push([-L / 2 + u * L, Math.sin(ph) * amp * k + loose]); dep[c].push(Math.cos(ph) * k); }
  // draw back-to-front in short pieces so the strands weave
  var pieces = []; for (c = 0; c < 3; c++) for (i = 0; i < N; i++) pieces.push({ c: c, i: i, d: (dep[c][i] + dep[c][i + 1]) / 2 });
  pieces.sort(function (a, b) { return a.d - b.d; });
  pieces.forEach(function (p) { var a = pts[p.c][p.i], b = pts[p.c][p.i + 1], lt = .5 + .5 * p.d;
    out += line([a, b], cols[p.c][1], 13) + line([a, b], mixc(cols[p.c][1], cols[p.c][0], .5 + .5 * lt), 9.5) + line([[a[0], a[1] - 2.5], [b[0], b[1] - 2.5]], "#fff", 2, ' opacity="' + f(.15 + .3 * lt) + '"');
    if (p.i % 3 === 0) out += circ(a[0], a[1], p.i % 6 ? 4.2 : 3, p.i % 6 ? cols[p.c][0] : "#ddd6c8", 1, ' stroke="' + cols[p.c][1] + '"'); });
  if (ties) for (i = 2; i < N; i += 4) { var a = pts[0][i], b = pts[1][i], cc = pts[2][i], kk = clamp(ties * 1.3 - i / N * .3), pl = .6 + .4 * Math.sin(t * 4 + i);
    if (kk > 0) out += line([a, b], "#ffcf5a", 6, ' opacity="' + f(kk * .5 * pl) + '" filter="url(#gfsoft)"') + line([a, b], GOLD, 2.4, ' opacity="' + f(kk) + '"') + line([b, cc], GOLD, 2.4, ' opacity="' + f(kk * .8) + '"'); }
  return place(x, y, s, out);
}

// ── red lentils in a ceramic bowl, three-quarter view (after img/lentil1-2): hundreds of lens-shaped split lentils, each
//    shaded, heaped above the rim; a few scattered. o.bowl false = just a heap
function lentils(x, y, s, o) {
  o = o || {}; var out = "", i;
  function lens(px, py, r, rot, j) { return G('translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(rot) + ')', ell(0, 0, r, r * (.55 + rnd(j) * .4), "url(#gflen)", .9, ' stroke="' + LEND + '"') + ell(-r * .3, -r * .2, r * .35, r * .18, "#fff", 0, ' opacity=".35"')); }
  if (o.bowl !== false) {
    out += shadow(0, 118, 190, 22, .22);
    out += '<path d="M-180 0 Q-170 110 0 118 Q170 110 180 0 Z" fill="url(#gfbowl)" stroke="' + INK + '" stroke-width="2.4"/>' + hatchBand([[60, 80], [150, 40]], 18, .4) + shine(-110, 40, 30, 10, 30, .5);
    out += '<path d="M-60 114 L-50 132 H50 L60 114" fill="#c9c1b2" stroke="' + INK + '" stroke-width="2"/>';
    out += ell(0, 0, 180, 40, "#e9e3d7", 2.4);
  }
  var heap = ""; heap += ell(0, -4, 168, 34, "#c55a28", 0);
  var n = 0; for (i = 0; i < 520; i++) { var a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)), px = Math.cos(a) * r * 164, py = Math.sin(a) * r * 30 - (1 - r * r) * 44 - 2;
    heap += lens(px, py, 6.5 + rnd(i + 2) * 2, rnd(i + 3) * 180, i); n++; }
  out += clipD('M-172 -4 Q-160 -60 0 -70 Q160 -60 172 -4 A172 36 0 0 1 -172 -4 Z', heap);
  if (o.scatter !== false) for (i = 0; i < 14; i++) out += lens(-220 + rnd(i + 600) * 440, 128 + rnd(i + 601) * 40, 7, rnd(i + 602) * 180, i + 600);
  return place(x, y, s, out);
}

// ── amino acids: beads in four real colours (the building blocks), loose → linked into a chain (o.k 0..1)
function amino(x, y, s, o) {
  o = o || {}; var k = clamp(o.k || 0), t = now(), out = "", N = o.n || 14, cols = ["#6d9bc3", "#e0a128", "#7fa650", "#c9756e"], i, pts = [];
  for (i = 0; i < N; i++) { var lx = -((N - 1) * 22) / 2 + i * 22, ly = 12 * Math.sin(i * 1.1), fx = (rnd(i) - .5) * 360, fy = (rnd(i + 5) - .5) * 220 + 8 * Math.sin(t * 1.3 + i);
    pts.push([lerp(fx, lx, ease(k)), lerp(fy, ly, ease(k))]); }
  if (k > .6) out += line(pts, "#7a6a58", 3, ' opacity="' + f((k - .6) / .4) + '"');
  pts.forEach(function (p, j) { out += circ(p[0], p[1], 10, cols[j % 4], 1.8) + circ(p[0] - 3, p[1] - 3, 3, "#fff", 0, ' opacity=".55"'); });
  return place(x, y, s, out);
}

// ── a fingertip with its nail (dorsal view: the nail plate, lunula, cuticle, free edge) and beside it a lock of hair;
//    keratin labels are added by the shots
function nailTip(x, y, s, o) {
  o = o || {}; var out = "", c = PERSON.colors;
  var fin = [[-58, 200], [-60, 40], [-54, -40], [-36, -96], [0, -114], [36, -96], [54, -40], [60, 40], [58, 200]];
  out += solid(fin, "#e8b394", 2.4);
  out += line([[-40, 120], [-20, 128], [10, 126], [40, 118]], "#c98a6c", 1.6, ' opacity=".7"') + line([[-36, 140], [0, 146], [36, 138]], "#c98a6c", 1.4, ' opacity=".6"');
  var nail = [[-40, 40], [-44, -20], [-38, -70], [-20, -94], [0, -100], [20, -94], [38, -70], [44, -20], [40, 40], [0, 48]];
  out += shape(nail, "url(#gfnail)", 2) + '<path d="M-36 40 Q0 18 36 40 Q0 50 -36 40 Z" fill="#fbf1ee" opacity=".9"/>' + line([[-38, 42], [0, 52], [38, 42]], "#c98a6c", 2);
  out += '<path d="' + CR([[-38, -70], [-20, -94], [0, -100], [20, -94], [38, -70]], false) + '" stroke="#fbf6f0" stroke-width="9" fill="none" opacity=".9"/>';
  for (var i = 0; i < 6; i++) out += line([[-24 + i * 10, 30], [-26 + i * 10.4, -70]], "#e4a497", 1, ' opacity=".45"');
  out += shine(-16, -20, 8, 34, 0, .6);
  return place(x, y, s, out);
}
function hairLock(x, y, s, o) { o = o || {}; var t = now(), out = "", i;
  for (i = 0; i < 46; i++) { var x0 = -40 + rnd(i) * 80, sw = 10 * Math.sin(t * 1.2 + i * .2), pts = [[x0, -220], [x0 + 20 + sw * .3, -120], [x0 - 10 + sw * .6, -20], [x0 + 18 + sw, 90], [x0 + 4 + sw, 200]];
    out += line(pts, i % 3 ? "#3b2519" : "#7a5238", 2.4 + rnd(i + 2) * 1.6); }
  return place(x, y, s, out); }

// ── the open palm (traced by hand on a grid from img/palm4: four fingers, the thumb out to the side, the heel and wrist):
//    palm creases (heart, head, life lines), finger-joint creases, pads; o.orange 0..1 tints it toward carotenemia
//    (strongest on the palm, the pads and the creases); o.sleeve colour
function palm(x, y, s, o) {
  o = o || {}; var k = clamp(o.orange || 0), t = now(), out = "", sk = mixc("#e9b99c", "#f2a25a", k * .45), skd = mixc("#c98d70", "#c4601c", k * .5), skl = mixc("#f8dcc8", "#ffd09a", k * .6);
  var X = function (p) { return [(p[0] - 150) * 2.2, (p[1] - 200) * 2.2]; };
  // a finger (or the thumb) from its base [b0, b1] to the tip: a tapered round-tipped body, joint creases, the pad
  function digit(b0, tp, b1, segs, open) { var A = X(b0), Tt = X(tp), B = X(b1), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, w = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, dx = Tt[0] - mx, dy = Tt[1] - my, Ln = Math.hypot(dx, dy), ux = dx / Ln, uy = dy / Ln, nx = -uy, ny = ux;
    var P = function (u, v) { return [mx + ux * Ln * u + nx * w * v, my + uy * Ln * u + ny * w * v]; };
    var sh = [P(-.22, -1.04), P(.3, -.98), P(.62, -.9), P(.86, -.76), P(.97, -.42), P(1, 0), P(.97, .42), P(.86, .76), P(.62, .9), P(.3, .98), P(-.22, 1.04)];
    var s2 = shape(sh, sk, 0) + vol(sh, "gfs");
    segs.forEach(function (u) { s2 += line([P(u, -.75), P(u + .02, 0), P(u, .75)], skd, 1.7, ' opacity=".85"') + line([P(u + .03, -.55), P(u + .045, 0), P(u + .03, .55)], skd, 1, ' opacity=".5"'); });
    s2 += '<ellipse cx="' + f(P(.86, 0)[0]) + '" cy="' + f(P(.86, 0)[1]) + '" rx="' + f(w * .55) + '" ry="' + f(Ln * .09) + '" fill="' + skl + '" opacity=".75" transform="rotate(' + f(Math.atan2(uy, ux) * 180 / Math.PI + 90) + ' ' + f(P(.86, 0)[0]) + ' ' + f(P(.86, 0)[1]) + ')"/>';
    s2 += '<path d="' + CR(sh.slice(1, 10), false) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    return s2; }
  // forearm and sleeve
  out += shape([[90, 330], [176, 330], [186, 452], [84, 452]].map(X), sk, 2.2) + line([[118, 360], [116, 420]].map(X), skd, 1.2, ' opacity=".4"');
  out += shape([[74, 404], [196, 404], [204, 470], [66, 470]].map(X), o.sleeve || "#d79b8e", 2.2);
  for (var i = 0; i < 12; i++) out += line([[80 + i * 10, 408], [78 + i * 10.4, 466]].map(X), "#b57a6e", 1.4, ' opacity=".7"');
  // the thumb, out to the side at an angle, then the palm over its root
  out += digit([200, 236], [266, 176], [218, 292], [.5], true);
  var pal = [[88, 162], [120, 168], [146, 176], [172, 176], [203, 168], [206, 206], [214, 240], [222, 270], [214, 306], [190, 334], [160, 350], [118, 350], [92, 336], [83, 290], [82, 220]].map(X);
  [[[86, 186], [104, 104], [122, 186]], [[119, 192], [134, 72], [149, 196]], [[146, 196], [158, 58], [174, 196]], [[171, 194], [186, 84], [205, 190]]].forEach(function (q) { out += digit(q[0], q[1], q[2], [.42, .7]); });
  var palTop = [[86, 178], [120, 186], [146, 192], [172, 192], [204, 184], [206, 206], [214, 240], [222, 270], [214, 306], [190, 334], [160, 350], [118, 350], [92, 336], [83, 290], [82, 220]].map(X);
  out += shape(palTop, sk, 0) + vol(palTop, "gfs") + '<path d="' + CR(palTop.slice(4).concat([palTop[0]]), false) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  pal = palTop;
  // the palm's creases: heart line, head line, life line round the ball of the thumb, the wrist creases; pads lit
  var cr = [[[90, 206], [120, 214], [160, 212], [200, 196]], [[86, 236], [120, 240], [156, 250], [188, 268]], [[200, 216], [180, 254], [170, 300], [170, 340]], [[110, 338], [160, 338]], [[120, 290], [140, 300]]];
  cr.forEach(function (c2, j) { out += line(c2.map(X), skd, j < 3 ? 2.4 : 1.4, j < 3 ? '' : ' opacity=".6"'); });
  out += ell(X([196, 284])[0], X([196, 284])[1], 46, 70, skl, 0, ' opacity=".55" filter="url(#gfsoft8)"') + ell(X([110, 300])[0], X([110, 300])[1], 44, 56, skl, 0, ' opacity=".45" filter="url(#gfsoft8)"') + ell(X([140, 196])[0], X([140, 196])[1], 90, 22, skl, 0, ' opacity=".45" filter="url(#gfsoft8)"');
  out += hatchBand([[96, 300], [120, 340], [160, 346]].map(X), 16, .4);
  if (k) out += '<path d="' + CR(pal, true) + '" fill="#ff8a1a" opacity="' + f(k * .2 * (.85 + .15 * Math.sin(t * 2))) + '"/>';
  return place(x, y, s, out);
}

// ── study cards: a photo in a white frame with a caption, a calendar with the number of weeks, a portion plate
function photo(x, y, w, h, inner, cap, rot) { var id = "gfph" + (++CID);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', shadow(4, h / 2 + 8, w * .45, 8, .2) + '<rect x="' + f(-w / 2 - 12) + '" y="' + f(-h / 2 - 12) + '" width="' + f(w + 24) + '" height="' + f(h + 60) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<clipPath id="' + id + '"><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#d9e2e6"/><g clip-path="url(#' + id + ')">' + inner + '</g>' +
    '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' + (cap ? T(cap, 0, h / 2 + 38, 24, INK, 800) : '')); }
function calendar(x, y, s, txt, sub) { var out = shadow(0, 96, 90, 10, .2) + '<rect x="-90" y="-80" width="180" height="170" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-90 -40 V-68 a12 12 0 0 1 12 -12 H78 a12 12 0 0 1 12 12 V-40 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<path d="M-50 -94 V-64 M50 -94 V-64" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' + T(sub || "أسبوع", 0, -50, 22, "#fbf8f1", 800) + '<text x="0" y="58" text-anchor="middle" style="font:700 84px \'Noto Serif\';fill:' + INK + '">' + txt + '</text>';
  for (var i = 0; i < 3; i++) out += line([[-90, 92 + i * 4], [90, 92 + i * 4]], "#d8cdb6", 1.4);
  return place(x, y, s, out); }
// a small real tomato (round, ribbed, its green calyx star) for the «fruit and veg» plate
function tomato(x, y, s) { var pts = []; for (var i = 0; i < 20; i++) { var a = i / 20 * 6.28; pts.push([Math.cos(a) * (40 + 2 * Math.cos(a * 5)), Math.sin(a) * (34 + 1.5 * Math.cos(a * 5))]); }
  var out = shadow(4, 36, 40, 7, .2) + solid(pts, "#d9412f", 2.2) + line([[-16, -30], [-10, -4], [-14, 22]], "#a52a1e", 1.4, ' opacity=".5"') + line([[16, -30], [10, -4], [14, 22]], "#a52a1e", 1.4, ' opacity=".5"') + shine(-16, -14, 10, 6, -30, .7);
  for (i = 0; i < 5; i++) { var b = i / 5 * 6.28 - 1.57; out += '<path d="M0 -30 Q' + f(Math.cos(b - .3) * 10) + ' ' + f(-30 + Math.sin(b - .3) * 6) + ' ' + f(Math.cos(b) * 18) + ' ' + f(-30 + Math.sin(b) * 9) + ' Q' + f(Math.cos(b + .3) * 10) + ' ' + f(-30 + Math.sin(b + .3) * 6) + ' 0 -30 Z" fill="' + LEAF + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return place(x, y, s, out + '<rect x="-2" y="-42" width="4" height="12" rx="2" fill="' + LEAFD + '"/>'); }
function plate(x, y, s, inner) { return place(x, y, s, shadow(0, 30, 200, 20, .2) + ell(0, 0, 200, 60, "#f7f4ee", 2.4) + ell(0, -4, 150, 42, "#efeae0", 1.2, ' stroke-opacity=".5"') + shine(-90, -20, 40, 8, -8, .6) + (inner || '')); }

// ── the bar chart: carrot alone vs carrot + avocado (flat, a chart)
function bars(x, y, s, o) { o = o || {}; var k = clamp(o.k == null ? 1 : o.k), out = '<g data-flat="1">';
  out += line([[-150, 160], [170, 160]], INK, 3) + '<rect x="-110" y="' + f(160 - 46 * ease(k)) + '" width="90" height="' + f(46 * ease(k)) + '" fill="#d8b28a" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<rect x="30" y="' + f(160 - 290 * ease(clamp(k * 1.25 - .25))) + '" width="90" height="' + f(290 * ease(clamp(k * 1.25 - .25))) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.2"/>';
  return place(x, y, s, out + '</g>'); }

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED, GOLD: GOLD }, f: f, line: line, shape: shape, solid: solid, place: place, G: G, T: T, speck: speck, circ: circ, ell: ell, rnd: rnd, ease: ease, clamp: clamp, lerp: lerp, mixc: mixc,
  carrot: carrot, carrotSlice: carrotSlice, betaCarotene: betaCarotene, villi: villi, skinCut: skinCut, face: face, glassWater: glassWater, oilDrop: oilDrop,
  avocado: avocado, kiwi: kiwi, vitC: vitC, collagen: collagen, lentils: lentils, amino: amino, nailTip: nailTip, hairLock: hairLock, palm: palm,
  photo: photo, calendar: calendar, tomato: tomato, plate: plate, bars: bars };
})();
