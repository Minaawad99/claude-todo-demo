/* «تكميم ولا تحويل مسار؟» — the episode's own drawings in the «اسكتش» hand after «الولادة»: solid fills with volume (light
   top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes from reference
   pictures (refs/SOURCES.md): the stomach traced from the NCI plate and coloured after the anatomy plates (the vessel
   arcades on both curves, the red mucosa with its long ridges, the cream wall at a cut), the sleeve with the removed part
   as a ghost (as on the before/after plate), the Roux-en-Y bypass after the NIDDK plate (pouch, Roux limb, the Y join),
   the oesophagus with acid climbing it, the keyhole ports. People come from the shared person kit.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var SB = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var DEFS = '<defs><pattern id="sbh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="sbhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="sbv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="sbs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="sbin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="sbmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="sbmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="sbpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="sbcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="sbiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="sbscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="sbskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="sbfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="sblidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="sbglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="sbsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="sbfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="sbsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="sbblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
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
function clipTo(pts, inner) { var id = "sbc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "sbc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#sbh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'sbv') + ')" stroke="none"/>' + (id === 'sbin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#sbsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// a point along a Catmull-Rom polyline (approx: linear between samples)
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function alongDir(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function sample(pts, n) { var d = CR(pts, false), out = []; // sample a smooth curve by re-evaluating the bezier segments
  var segs = d.split(" C").slice(1).map(function (s) { return s.trim().split(" ").map(Number); }), p = pts[0], i, j;
  out.push([p[0], p[1]]);
  for (i = 0; i < segs.length; i++) { var s = segs[i]; for (j = 1; j <= n; j++) { var t = j / n, mt = 1 - t; out.push([mt * mt * mt * p[0] + 3 * mt * mt * t * s[0] + 3 * mt * t * t * s[2] + t * t * t * s[4], mt * mt * mt * p[1] + 3 * mt * mt * t * s[1] + 3 * mt * t * t * s[3] + t * t * t * s[5]]); } p = [s[4], s[5]]; }
  return out; }

// ── palette of this episode ──
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '"' + (ex || "") + '/>'; }
function ell(x, y, rx, ry, n, rot, wob, seed) { var p = []; n = n || 24; for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, w = 1 + (wob || 0) * (rnd(i + (seed || 0)) - .5); var px = Math.cos(a) * rx * w, py = Math.sin(a) * ry * w, c = Math.cos((rot || 0) * Math.PI / 180), s = Math.sin((rot || 0) * Math.PI / 180); p.push([x + px * c - py * s, y + px * s + py * c]); } return p; }
function scaleP(pts, k, cx, cy) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }
function alive(t, seed, amp, sp) { return Math.sin(t * (sp || 1.3) + seed * 2.1) * (amp || 1); }
function txt(x, y, s, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }
function rectP(x, y, w, h, r) { r = r || 4; return [[x + r, y], [x + w / 2, y], [x + w - r, y], [x + w, y + r], [x + w, y + h / 2], [x + w, y + h - r], [x + w - r, y + h], [x + w / 2, y + h], [x + r, y + h], [x, y + h - r], [x, y + h / 2], [x, y + r]]; }
function chair(x, fl, s) { var st = fl - 104 * s, g = "";
  g += solid(rectP(x - 52 * s, st - 170 * s, 104 * s, 160 * s, 10 * s), "#9a6b45", 2, "sbs") + line([[x - 36 * s, st - 140 * s], [x + 36 * s, st - 140 * s]], "#7a5133", 3);
  return g; }
function chairFront(x, fl, s) { var st = fl - 104 * s; return solid(rectP(x - 58 * s, st, 116 * s, 16 * s, 4), "#a8794f", 2, "sbs") + R(x - 52 * s, st + 16 * s, 10 * s, 88 * s, "#7a5133", 1.6) + R(x + 42 * s, st + 16 * s, 10 * s, 88 * s, "#7a5133", 1.6); }
// ── furniture and props at the people's scale (s = figure scale, H = 400·s) ──
function R(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function plate(x, y, s, food) {
  var g = '<ellipse cx="' + f(x) + '" cy="' + f(y + 3 * s) + '" rx="' + f(46 * s) + '" ry="' + f(13 * s) + '" fill="#2a2016" opacity=".15"/>' + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(44 * s) + '" ry="' + f(13 * s) + '" fill="#fbfaf6" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + f(x) + '" cy="' + f(y - 1) + '" rx="' + f(30 * s) + '" ry="' + f(8 * s) + '" fill="none" stroke="#d8d2c4" stroke-width="1.4"/>';
  if (food) { g += '<path d="M' + f(x - 30 * s) + ' ' + f(y - 2 * s) + ' Q' + f(x - 14 * s) + ' ' + f(y - 22 * s) + ' ' + f(x + 2 * s) + ' ' + f(y - 2 * s) + ' Z" fill="#f6f1e3" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var i = 0; i < 12; i++) g += '<ellipse cx="' + f(x - 26 * s + 26 * s * rnd(i)) + '" cy="' + f(y - 4 * s - 9 * s * rnd(i + 3)) + '" rx="' + f(2.4 * s) + '" ry="' + f(1.1 * s) + '" fill="#e2d9c2"/>';
    g += solid([[x + 4 * s, y - 4 * s], [x + 14 * s, y - 16 * s], [x + 30 * s, y - 14 * s], [x + 34 * s, y - 4 * s], [x + 22 * s, y + 2 * s]], "#b86d35", 1.6, "sbs") + '<path d="M' + f(x + 8 * s) + ' ' + f(y - 6 * s) + ' l' + f(-10 * s) + ' ' + f(-6 * s) + '" stroke="#f3ece0" stroke-width="' + f(3.4 * s) + '" stroke-linecap="round"/>';
    g += circ(x + 10 * s, y + 4 * s, 4 * s, "#5f8a3a", 1) + circ(x + 18 * s, y + 5 * s, 3.4 * s, "#c0392b", 1); }
  return g;
}
function tableFront(x0, fl, w, s) { var top = fl - 172 * s, g = "";
  g += R(x0 + 18 * s, top, 12 * s, 172 * s, "#8a6040", 1.8) + R(x0 + w - 30 * s, top, 12 * s, 172 * s, "#8a6040", 1.8);
  g += solid(rectP(x0 - 10 * s, top - 8 * s, w + 20 * s, 68 * s, 6), "#f3ede0", 2.2, "sbs");
  for (var i = 0; i < 8; i++) g += line([[x0 - 10 * s + i * (w + 20 * s) / 8, top + 58 * s], [x0 - 4 * s + i * (w + 20 * s) / 8 + 6 * s, top + 4 * s]], "#d8cdb6", 1.2);
  return g; }
function clock(x, y, s, hh, mm) { var g = solid(ell(x, y, 30 * s, 30 * s, 24), "#f4f1ea", 2.4, "sbs") + circ(x - 20 * s, y - 28 * s, 8 * s, "#c9a54a", 1.6) + circ(x + 20 * s, y - 28 * s, 8 * s, "#c9a54a", 1.6) + circ(x, y, 24 * s, "#fffdf6", 1.4);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += line([[x + Math.sin(a) * 20 * s, y - Math.cos(a) * 20 * s], [x + Math.sin(a) * 23 * s, y - Math.cos(a) * 23 * s]], INK, 1.4); }
  var ha = (hh % 12 + mm / 60) / 12 * 6.283, ma = mm / 60 * 6.283;
  return g + line([[x, y], [x + Math.sin(ha) * 13 * s, y - Math.cos(ha) * 13 * s]], INK, 3) + line([[x, y], [x + Math.sin(ma) * 19 * s, y - Math.cos(ma) * 19 * s]], INK, 2) + R(x - 18 * s, y + 28 * s, 36 * s, 12 * s, "#8a6040", 1.6); }
// ── palette of this episode (the stomach and bowel from the anatomy plates: a pink serosa, red vessels, an orange-red
//    mucosa with pale ridges, a cream wall layer at the cut; the bowel a warmer pink) ──
var ST = "#ec9f92", STD = "#c96e62", STL = "#f8cfc4", MUC = "#d8634c", MUCD = "#a8402f", MUCL = "#f3a07f", WALL = "#f2c9a8", WALLD = "#d39b78",
    GUT = "#efaa90", GUTD = "#c97b62", GUTL = "#fbd5c3", VES = "#b5302e", VESD = "#7d1d1c", VEIN = "#5d6fa3",
    ACID = "#c6d24a", ACIDD = "#8c9a1c", BILE = "#d9b13a", FOOD = "#c99a5b", STAPLE = "#8e979e",
    SKIN = "#e0a98a", SKIND = "#c07f62", SKINL = "#efc3a8";
var EXTRA = '<defs>' +
  '<radialGradient id="sbst" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fbd6cb"/><stop offset=".45" stop-color="#ef a596"/><stop offset=".85" stop-color="#d57d70"/><stop offset="1" stop-color="#b85d52"/></radialGradient>'.replace("#ef a596", "#efa596") +
  '<radialGradient id="sbgut" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fbd9c8"/><stop offset=".55" stop-color="#efaa90"/><stop offset="1" stop-color="#c47660"/></radialGradient>' +
  '<radialGradient id="sbmuc" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ee8a6c"/><stop offset=".6" stop-color="#d8634c"/><stop offset="1" stop-color="#a8402f"/></radialGradient>' +
  '<linearGradient id="sbacid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4ec8a"/><stop offset="1" stop-color="#a8b82e"/></linearGradient>' +
  '<radialGradient id="sbburn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6a2a" stop-opacity=".85"/><stop offset=".6" stop-color="#f2a33a" stop-opacity=".35"/><stop offset="1" stop-color="#f2a33a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="sbghost" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#e8d8cc" stop-opacity=".35"/></radialGradient>' +
  '<linearGradient id="sbyel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe58a"/><stop offset=".55" stop-color="#f2c93a"/><stop offset="1" stop-color="#c99a1c"/></linearGradient>' +
  '<radialGradient id="sbegg" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fdf6ea"/><stop offset=".6" stop-color="#efdcc0"/><stop offset="1" stop-color="#c9ad88"/></radialGradient>' +
  '<linearGradient id="sbsteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".4" stop-color="#c3cacf"/><stop offset=".6" stop-color="#8d969d"/><stop offset="1" stop-color="#dde1e4"/></linearGradient>' +
  '<filter id="sbglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="sbsoft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>' +
  '</defs>';
DEFS += EXTRA;

// a smooth tube along a centre line: ink rim, gradient-like body (fill + a light strip on the upper-left side, a shade strip
// on the lower-right side), and ring folds (plicae) across it. Used for the oesophagus, duodenum and small bowel.
function tube(pts, w, col, colD, colL, o) {
  o = o || {}; var d = CR(pts, false), g = "";
  g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  g += G('translate(' + f(w * .2) + ' ' + f(w * .2) + ')', '<path d="' + d + '" stroke="' + colD + '" stroke-width="' + f(w * .34) + '" fill="none" stroke-linecap="round" opacity=".55"/>');
  g += G('translate(' + f(-w * .2) + ' ' + f(-w * .22) + ')', '<path d="' + d + '" stroke="' + colL + '" stroke-width="' + f(w * .22) + '" fill="none" stroke-linecap="round" opacity=".8"/>');
  if (o.rings !== false) g += '<path d="' + d + '" stroke="' + colD + '" stroke-width="' + f(w * .92) + '" fill="none" stroke-dasharray="1.6 ' + f(o.gap || 13) + '" opacity=".55"/>';
  if (o.hatch) g += '<path d="' + d + '" stroke="url(#sbh)" stroke-width="' + f(w * .9) + '" fill="none" opacity=".5"/>';
  return g;
}
// points of a smooth curve, evenly spaced by arc length (n points)
function even(pts, n) { var p = sample(pts, 12), L = [0], i; for (i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  var out = [], j = 0; for (i = 0; i < n; i++) { var d = L[L.length - 1] * i / (n - 1); while (j < L.length - 2 && L[j + 1] < d) j++; var k = (d - L[j]) / ((L[j + 1] - L[j]) || 1); out.push([lerp(p[j][0], p[j + 1][0], k), lerp(p[j][1], p[j + 1][1], k)]); } return out; }
function rev(p) { return p.slice().reverse(); }
function centroid(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }
// a point moved d units toward a target
function toward(p, c, d) { var dx = c[0] - p[0], dy = c[1] - p[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * d, p[1] + dy / L * d]; }

// ── the stomach, front view, in its own units (the patient's left on the viewer's right). Traced from the NCI stomach plate
//    (refs/stomach-nci.jpg: world = 30 + 1.75 × plate px) and checked against the colour plates (img/stomach-info.jpg,
//    img/sleeve-ba.jpg): the fundus domes above the cardia, the body sweeps down, the antrum turns left to the pylorus,
//    and the duodenum curls down in its C. Centre of the stomach about (330, 380). ──
var GC = [[315, 166], [324, 119], [350, 75], [398, 54], [450, 61], [490, 96], [518, 148], [534, 224], [538, 302], [529, 390], [510, 464], [478, 523], [436, 565], [385, 593], [328, 604], [275, 595], [230, 572], [194, 548], [177, 534]],
    LC = [[180, 411], [205, 397], [231, 404], [254, 432], [278, 427], [292, 386], [294, 334], [291, 285], [282, 250]],
    SL = [[315, 166], [331, 215], [340, 285], [340, 355], [331, 416], [319, 469], [306, 521], [292, 565], [275, 595]],
    OES_L = [[282, 250], [262, 214], [246, 168], [236, 110], [232, 40], [232, -60]], OES_R = [[315, 166], [298, 140], [284, 104], [276, 50], [274, -10], [274, -60]],
    DUO = [[176, 470], [136, 470], [100, 466], [70, 484], [56, 540], [66, 610], [98, 650]];
var FULL = GC.concat(LC);                       // the whole outline (GC ends at the pylorus bottom, LC starts at its top)
var SLEEVE = SL.concat(GC.slice(16), LC);       // the sleeve: the staple line, the last of the greater curve, the lesser curve
var CUTP = GC.slice(0, 16).concat(rev(SL).slice(1));   // the part a sleeve removes
var POUCH = [[282, 250], [315, 166], [334, 196], [346, 244], [346, 292], [334, 326], [310, 338], [293, 326], [294, 300], [291, 280]];
var REMN = GC.concat(LC.slice(0, 6), [[300, 352], [322, 352], [350, 340], [364, 300], [364, 244], [352, 196], [328, 168]]);
var STAPLE_B = [[318, 172], [338, 200], [351, 244], [351, 294], [338, 332], [312, 346], [292, 338]];   // pouch side of the bypass staple line
var STAPLE_R = [[328, 168], [352, 196], [364, 244], [364, 300], [350, 340], [322, 352], [300, 352]];   // remnant side
function ridgesBetween(A, B, n, m, t, op) {      // mucosal ridges (rugae) running along the stomach between two borders
  var a = even(A, m), b = even(B, m), g = "";
  for (var i = 0; i < n; i++) { var k = (i + .5) / n, pts = [];
    for (var j = 0; j < m; j++) { var w = 5 * Math.sin(j * 1.7 + i * 2.3) + 3 * Math.sin(j * .7 + i) + (t ? alive(t, i + j * .3, 1.2, 1.1) : 0); var p = [lerp(a[j][0], b[j][0], k), lerp(a[j][1], b[j][1], k)]; pts.push([p[0] + w * .7, p[1] + w * .5]); }
    g += line(pts, MUCD, 9, ' opacity="' + (op || .55) + '"') + line(pts.map(function (q) { return [q[0] - 1.5, q[1] - 2]; }), MUCL, 3.4, ' opacity=".85"'); }
  return g;
}
// the vessels on the outside: the gastro-epiploic arcade along the greater curve and the left gastric along the lesser curve,
// each sending short branches over the wall (as on img/stomach-info.jpg), red arteries with a thin dark rim
function vessels(outline, from, to, inward, branches, seed) {
  var c = centroid(FULL), arc = [], g = "", i;
  for (i = from; i <= to; i++) arc.push(toward(outline[i], c, inward));
  g += line(arc, VESD, 6.2) + line(arc, VES, 4.2) + line(arc.map(function (q) { return [q[0] - .8, q[1] - .8]; }), "#e3746a", 1.2);
  var ev = even(arc, branches);
  for (i = 1; i < branches - 1; i++) { var p = ev[i], q = toward(p, c, 34 + 18 * rnd(i + seed)), m = toward(p, c, 16), bend = (rnd(i * 3 + seed) - .5) * 22;
    var br = [p, [m[0] + bend * .3, m[1] - bend * .3], [q[0] + bend, q[1] + bend * .4]];
    g += line(br, VESD, 3.6) + line(br, VES, 2.2);
    var fk = toward(q, c, -2), tip1 = [q[0] + bend * .8 + 10, q[1] + 10], tip2 = [q[0] - 12, q[1] + bend * .5 + 6];
    g += line([br[1], tip1], VES, 1.5) + line([q, tip2], VES, 1.3); }
  return g;
}
function staples(pts, n, col) { var e = even(pts, n), g = ""; for (var i = 1; i < n - 1; i++) { var a = Math.atan2(e[i + 1][1] - e[i - 1][1], e[i + 1][0] - e[i - 1][0]) * 180 / Math.PI;
    g += G('translate(' + f(e[i][0]) + ' ' + f(e[i][1]) + ') rotate(' + f(a + 90) + ')', '<path d="M-6 -3 V3 M6 -3 V3 M-6 -3 H6" stroke="' + (col || STAPLE) + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-6 -3 H6" stroke="#fff" stroke-width=".8" opacity=".8"/>'); }
  return line(pts, "#7a3a30", 3, ' stroke-dasharray="2 4" opacity=".6"') + g; }
// a shine on a wet organ: a soft white streak, blurred
function shine(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="#fff" stroke-width="' + (w || 14) + '" fill="none" stroke-linecap="round" opacity="' + (op || .45) + '" filter="url(#sbsoft2)"/>'; }
function oesoph(o) {   // the oesophagus coming down to the cardia, with its muscle rings; o.cut opens it
  o = o || {}; var out = OES_L.concat(rev(OES_R)), g = solid(out, "#eea596", 2.4, "sbv");
  g += clipTo(out, '<path d="' + CR([[254, -60], [254, 40], [260, 120], [280, 190], [298, 225]], false) + '" stroke="' + STD + '" stroke-width="40" fill="none" stroke-dasharray="1.6 11" opacity=".55"/>' + hatchBand([[272, -60], [276, 60], [292, 150], [312, 175]], 12, .7));
  g += shine([[244, -40], [242, 60], [252, 150]], 7, .5);
  return g;
}
function lumenOes(o) {   // the oesophagus cut open: wall, a pink lining with long folds, and what climbs it (acid, burning)
  o = o || {}; var g = "", inL = [[266, -60], [266, 40], [272, 120], [286, 190], [300, 232]], inR = [[276, -60], [278, 40], [286, 118], [300, 178], [306, 212]];
  var lum = [[262, -60], [260, 40], [266, 120], [280, 192], [296, 236], [310, 214], [300, 172], [288, 114], [282, 40], [282, -60]];
  g += solid(lum, "#c9584a", 1.6, "sbin");
  for (var i = 0; i < 3; i++) g += line([[266 + i * 6, -60], [267 + i * 6, 40], [274 + i * 5, 120], [288 + i * 4, 190]], "#f09a86", 2, ' opacity=".8"');
  if (o.reflux) { var k = clamp(o.reflux), top = lerp(236, -40, k);
    g += clipTo(lum, '<rect x="200" y="' + f(top) + '" width="160" height="' + f(260) + '" fill="url(#sbacid)" opacity=".9"/>' + (function () { var s = ""; for (var j = 0; j < 10; j++) { var yy = lerp(236, top, rnd(j + 4)); s += circ(270 + 20 * rnd(j), yy, 3 + 3 * rnd(j + 1), "#eef4b0", .8); } return s; })());
    if (o.burn) g += '<ellipse cx="276" cy="' + f(lerp(200, 40, k)) + '" rx="70" ry="' + f(120 * k + 30) + '" fill="url(#sbburn)" opacity="' + f(o.burn) + '"/>'; }
  return g;
}
function duoTube(extra) { return tube(DUO.concat(extra || []), 54, GUT, GUTD, GUTL, { gap: 12 }); }
function pylorus() { return '<path d="M178 414 Q160 470 176 532" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M178 414 Q160 470 176 532" stroke="' + STD + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M174 420 Q158 470 172 526" stroke="' + STL + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'; }
// the outside of a stomach part: pink serosa with volume, hatching on the lower right, muscle-fibre lines, a wet shine
function serosa(pts, o) {
  o = o || {}; var g = shape(pts, "url(#sbst)", 0);
  g += clipTo(pts, (function () { var s = ""; for (var i = 0; i < 16; i++) { var y0 = 40 + i * 40; s += line([[80, y0], [260, y0 + 60], [420, y0 + 40], [600, y0 + 110]], STD, 1.1, ' opacity=".35"'); } return s; })() +
    hatchBand([[540, 230], [532, 400], [480, 530], [380, 600], [260, 600]], 26, .75) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + STD + '" stroke-width="18" opacity=".35"/>');
  g += vol(pts, "sbv") + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (o.sw || 2.6) + '" stroke-linejoin="round"/>';
  return g;
}
// the inside: a cut-open part shows the wall (cream rim), then the red mucosa with its ridges
function mucosa(pts, A, B, nR, t) {
  var g = shape(pts, WALL, 0) + clipTo(pts, '<path d="' + CR(pts, true) + '" fill="none" stroke="' + WALLD + '" stroke-width="40" opacity=".55"/><path d="' + CR(pts, true) + '" fill="none" stroke="' + MUC + '" stroke-width="2" transform="" opacity="0"/>');
  var inner = scaleP(pts, .93, centroid(pts)[0], centroid(pts)[1]);
  g += shape(inner, "url(#sbmuc)", 1.4) + clipTo(inner, ridgesBetween(A, B, nR || 9, 22, t));
  g += '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  return g;
}

// the stomach in each state. o: {mode: "full"|"sleeve"|"bypass", cut (show the inside), ghost (the removed part as a ghost),
//   dash (the planned staple line), acid (0..1 level, sleeve or remnant), pressure, reflux, food (0..1 along the route), t}
function stomach(x, y, s, o) {
  o = o || {}; var t = o.t != null ? o.t : now(), g = "", mode = o.mode || "full";
  var br = 1 + .012 * Math.sin(t * 1.6);   // the organ breathes very slightly (peristalsis)
  g += duoTube();
  g += pylorus();
  if (mode === "full") {
    g += o.cut ? mucosa(FULL, GC, rev(LC), 11, t) : serosa(FULL) + vessels(GC, 3, 17, 16, 12, 1) + vessels(LC.concat([[282, 250]]), 0, 8, 12, 6, 7) + shine([[372, 110], [440, 98], [490, 150]], 16, .5) + shine([[430, 300], [470, 380], [452, 470]], 10, .3);
    if (o.dash) g += line(SL, ORANGE, 4, ' stroke-dasharray="12 9"');
  }
  if (mode === "sleeve") {
    if (o.ghost) g += G('', '<path d="' + CR(CUTP, true) + '" fill="#f3c9bd" opacity=".45"/><path d="' + CR(CUTP, true) + '" fill="url(#sbghost)"/>' + vessels(GC, 3, 15, 16, 10, 1).replace(/<path/g, '<path opacity=".35"') + shine([[372, 110], [440, 98], [490, 150]], 14, .4) + '<path d="' + CR(CUTP, true) + '" fill="none" stroke="#8d7f74" stroke-width="2.4" stroke-dasharray="9 7"/>', o.ghost);
    g += o.cut ? mucosa(SLEEVE, SL, rev(LC), 6, t) : serosa(SLEEVE) + vessels(LC.concat([[282, 250]]), 0, 8, 12, 6, 7) + shine([[300, 230], [312, 330], [300, 440]], 10, .45);
    g += staples(SL, 22);
  }
  if (mode === "bypass") {
    g += o.cut ? mucosa(REMN, GC, rev(LC), 9, t) : serosa(REMN) + vessels(GC, 3, 17, 16, 12, 1) + shine([[372, 110], [440, 98], [490, 150]], 16, .45);
    g += staples(STAPLE_R, 10);
  }
  if (o.acid && (mode === "sleeve" || o.cut)) {
    var body = mode === "sleeve" ? SLEEVE : mode === "bypass" ? REMN : FULL, lv = lerp(600, 300, clamp(o.acid)), wv = "";
    for (var xx = 60; xx <= 600; xx += 20) wv += (xx === 60 ? "M" : " L") + xx + " " + f(lv + 5 * Math.sin(xx / 30 + t * 3));
    g += clipTo(body, '<path d="' + wv + ' L600 700 L60 700 Z" fill="url(#sbacid)" opacity=".72"/><path d="' + wv + '" stroke="' + ACIDD + '" stroke-width="2" fill="none"/>' + (function () { var s = ""; for (var j = 0; j < 14; j++) s += circ(180 + 360 * rnd(j + 9), lerp(lv + 10, 600, rnd(j + 2)) - (t * 18 + j * 9) % 40, 2.5 + 2.5 * rnd(j), "#eef4b0", .7); return s; })());
  }
  if (o.pressure) { var ps = [[300, 280, -150], [318, 380, -100], [296, 470, -60]]; ps.forEach(function (q, i) { var k = .6 + .4 * Math.sin(t * 4 + i); g += G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', '<path d="M0 0 L' + f(30 * k) + ' 0" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/><path d="M' + f(30 * k + 10) + ' 0 L' + f(30 * k - 2) + ' -8 L' + f(30 * k - 2) + ' 8 Z" fill="' + ORANGE + '"/>'); }); }
  g += o.cutOes ? solid(OES_L.concat(rev(OES_R)), "#eea596", 2.4, "sbv") + lumenOes(o) : oesoph(o);
  if (o.les) g += G('translate(298 214) rotate(-35)', '<ellipse rx="24" ry="9" fill="' + (o.les === "weak" ? "#e8b4a6" : STD) + '" stroke="' + INK + '" stroke-width="2"/>' + (o.les === "weak" ? '<path d="M-10 0 H10" stroke="' + INK + '" stroke-width="2" stroke-dasharray="3 3"/>' : ""));
  return place(x, y, s * br, G('translate(-330 -380)', g));
}

// ── the gastric bypass (Roux-en-Y), from the NIDDK plate (img/rygb-niddk.png) and img/bypass-ba.jpg: a small pouch stapled
//    off the top of the stomach along the lesser curve; the rest of the stomach stays, sealed; the bowel is cut about half a
//    metre down, its lower end (the Roux limb) brought up in front of the stomach to the pouch; the duodenum's limb, carrying
//    the old stomach's juice, bile and pancreatic juice, joins it lower down: the Y. o: {food, juice (0..1 flow), cut, t, ulcer} ──
var ROUX = [[318, 340], [336, 392], [372, 452], [410, 520], [440, 600], [452, 680], [444, 760], [424, 840], [420, 920], [428, 990]];
var BPL = [[98, 650], [140, 700], [200, 744], [270, 780], [340, 806], [400, 832], [424, 840]];
function bypass(x, y, s, o) {
  o = o || {}; var t = o.t != null ? o.t : now(), g = "";
  var tmp = stomach(0, 0, 1, { mode: "bypass", cut: o.cut, acid: o.acid, t: t });
  g += tube(BPL, 46, GUT, GUTD, GUTL, { gap: 12 });
  g += G('translate(330 380)', tmp);
  g += tube(ROUX, 50, "#f0b49c", GUTD, GUTL, { gap: 12 });
  // the join of the Y: a short side-to-side seam
  g += line([[412, 816], [436, 856]], "#7a3a30", 3, ' stroke-dasharray="2 4"') + circ(424, 840, 6, ORANGE, 1.4);
  // the pouch, drawn over the top of the limb: serosa, staples, and the join to the limb at its bottom
  g += o.cut ? mucosa(POUCH, [[315, 166], [344, 240], [340, 310]], [[282, 250], [292, 290], [300, 330]], 3, t) : serosa(POUCH, { sw: 2.6 }) + shine([[300, 220], [310, 270]], 8, .5);
  g += staples(STAPLE_B, 8);
  g += solid(ell(316, 340, 22, 10, 16), "#f0b49c", 1.8, "sbv");
  if (o.ulcer) g += G('translate(320 346)', '<ellipse rx="' + f(14 * o.ulcer) + '" ry="' + f(8 * o.ulcer) + '" fill="#6e1f17" stroke="#3b0d08" stroke-width="1.5"/><ellipse rx="' + f(20 * o.ulcer) + '" ry="' + f(12 * o.ulcer) + '" fill="none" stroke="#e04a3a" stroke-width="3" opacity=".7"/>');
  g += oesoph();
  if (o.food) { var path = [[296, 150], [308, 250], [316, 330]].concat(ROUX.slice(1)), n = 9;
    for (var i = 0; i < n; i++) { var k = ((t * .12 + i / n) % 1) * clamp(o.food); var p = along(even(path, 40), k); g += solid(ell(p[0], p[1], 9, 7, 10, i * 40, .3, i), FOOD, 1.4, "sbv"); } }
  if (o.juice) { var jp = [[300, 520], [200, 470]].concat(DUO.slice(1), BPL.slice(1)), m = 8;
    for (var j = 0; j < m; j++) { var kk = ((t * .1 + j / m) % 1) * clamp(o.juice); var q = along(even(jp, 40), kk); g += circ(q[0], q[1], 6, j % 2 ? BILE : ACID, 1.2); } }
  return place(x, y, s, G('translate(-330 -440)', g));
}
// the sleeve as a whole, with food going down: the tube shaped like a banana (the remaining 20–25 %)
function sleeve(x, y, s, o) { o = o || {}; o.mode = "sleeve"; return stomach(x, y, s, o); }

// ── things around the topic, each from a photo: a banana, an egg, a plate, a road sign, a glucose meter, vitamin bottles,
//    sweets, a painkiller strip, a cigarette, a tongue, the belly with its keyhole ports, a surgical tray ──
function banana(x, y, s, rot) {   // a ripe banana: curved, five-sided (ridges along it), brown stem and black tip
  var top = [[-150, -10], [-110, -42], [-50, -62], [20, -60], [80, -40], [126, -6]], bot = [[132, 6], [84, -10], [20, -24], [-46, -22], [-104, -2], [-146, 14]];
  var body = top.concat(bot), g = solid(body, "url(#sbyel)", 2.4, "sbv");
  g += line([[-140, 0], [-100, -22], [-46, -40], [20, -42], [82, -24], [128, 0]], "#c99a1c", 2, ' opacity=".8"') + line([[-136, 8], [-90, -8], [-40, -18]], "#e0b52a", 1.6);
  g += hatchBand([[-120, 8], [-60, -10], [20, -16], [90, -2]], 10, .5) + shine([[-90, -38], [-20, -54], [50, -48]], 8, .7);
  g += solid([[126, -6], [150, -14], [158, -6], [134, 8]], "#7a5a2a", 1.8, "sbs") + solid(ell(-150, 3, 9, 11, 12), "#3a2a18", 1.6, "sbs");
  for (var i = 0; i < 6; i++) g += circ(-60 + 30 * i + 10 * rnd(i), -30 + 10 * rnd(i + 3), 1.6 + rnd(i + 5), "#8a6a2a", 0);
  return place(x, y, s, '<ellipse cx="0" cy="24" rx="140" ry="10" fill="#2a2016" opacity=".12"/>' + g, rot);
}
function egg(x, y, s, rot) { var p = []; for (var i = 0; i < 28; i++) { var a = i / 28 * 6.283, r = 1 + .16 * Math.cos(a); p.push([Math.sin(a) * 46 * r, -Math.cos(a) * 62]); }
  var g = '<ellipse cx="6" cy="64" rx="42" ry="8" fill="#2a2016" opacity=".14"/>' + solid(p, "url(#sbegg)", 2.4, "sbv") + hatchBand([[30, -20], [40, 10], [30, 44], [6, 60]], 10, .5) + shine([[-24, -40], [-30, -10]], 7, .8);
  for (var j = 0; j < 14; j++) g += circ(-30 + 60 * rnd(j), -40 + 90 * rnd(j + 7), .9 + rnd(j + 2), "#b99a74", 0);
  return place(x, y, s, g, rot); }
function plateTop(x, y, s, r, food) {   // a round plate seen from above at an angle, with rice and a piece of chicken
  var g = '<ellipse cx="' + f(x + 6) + '" cy="' + f(y + 10) + '" rx="' + f(r * s) + '" ry="' + f(r * .42 * s) + '" fill="#2a2016" opacity=".14"/>';
  g += solid(ell(x, y, r * s, r * .42 * s, 30), "#fbfaf6", 2.4, "sbs") + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * .7 * s) + '" ry="' + f(r * .29 * s) + '" fill="#efe9dc" stroke="#d8d2c4" stroke-width="1.6"/>';
  if (food) { var k = food; g += solid(ell(x - r * .2 * s, y - 6 * s, r * .38 * k * s, r * .17 * k * s, 18, 0, .3, 4), "#f6f1e3", 1.6, "sbs");
    for (var i = 0; i < 26 * k; i++) g += '<ellipse cx="' + f(x - r * .2 * s + (rnd(i) - .5) * r * .6 * k * s) + '" cy="' + f(y - 8 * s + (rnd(i + 9) - .5) * r * .24 * k * s) + '" rx="' + f(3 * s) + '" ry="' + f(1.3 * s) + '" fill="#e2d9c2"/>';
    g += solid(ell(x + r * .25 * s, y - 2 * s, r * .22 * k * s, r * .12 * k * s, 14, -10, .25, 2), "#b86d35", 1.6, "sbv") + circ(x + r * .05 * s, y + 10 * s, 5 * s * k, "#5f8a3a", 1); }
  return g; }
function roadSign(x, y, s) {   // a road with a detour: the old road crossed, a new road curving round (seen from above)
  var g = '<path d="M-180 60 L180 60" stroke="#6d6a64" stroke-width="46" stroke-linecap="round"/><path d="M-180 60 L180 60" stroke="#f4f1ea" stroke-width="3" stroke-dasharray="16 14"/>';
  g += '<path d="M-120 60 C-120 -60 120 -60 120 60" stroke="' + INK + '" stroke-width="50" fill="none"/><path d="M-120 60 C-120 -60 120 -60 120 60" stroke="#8c8a84" stroke-width="44" fill="none"/><path d="M-120 60 C-120 -60 120 -60 120 60" stroke="#f2c230" stroke-width="3" stroke-dasharray="14 12" fill="none"/>';
  g += solid(rectP(-34, 30, 68, 60, 6), "#c0392b", 2, "sbs") + '<path d="M-20 50 L20 70 M20 50 L-20 70" stroke="#fff" stroke-width="6" stroke-linecap="round"/>';
  g += '<path d="M90 -20 l22 12 l-24 10" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  return place(x, y, s, g); }
function meter(x, y, s, val, col) {   // a glucose meter with a test strip and a drop of blood
  var g = solid(rectP(-62, -100, 124, 200, 26), "#e9ecef", 2.6, "sbv") + R(-46, -78, 92, 70, "#c9d9c3", 2, 8) + '<text x="0" y="-30" text-anchor="middle" style="font:800 36px \'Noto Serif\';fill:' + (col || INK) + '">' + val + '</text><text x="30" y="-14" text-anchor="middle" style="font:700 10px \'Noto Sans\';fill:#4a5a44">mg/dL</text>';
  g += circ(-24, 30, 14, "#8d969d", 2) + circ(24, 30, 14, "#8d969d", 2) + R(-12, 100, 24, 60, "#f4f1ea", 2, 2) + R(-8, 140, 16, 14, "#e2a23a", 1.2) + circ(0, 172, 9, "#b5302e", 1.6);
  return place(x, y, s, g); }
function bottle(x, y, s, cap, lab, col) {   // a supplement bottle: body, shoulder, cap with ridges, label, pills inside showing at the top
  var g = '<ellipse cx="6" cy="92" rx="56" ry="10" fill="#2a2016" opacity=".14"/>' + solid([[-50, -40], [-40, -62], [40, -62], [50, -40], [52, 86], [-52, 86]], col || "#f4f1ea", 2.4, "sbv");
  g += solid(rectP(-36, -104, 72, 44, 6), cap || "#bd552f", 2.2, "sbs"); for (var i = -30; i <= 30; i += 8) g += line([[i, -100], [i, -64]], "#2a2016", 1, ' opacity=".35"');
  g += R(-46, -20, 92, 80, "#fbf8f1", 1.8, 4) + '<text x="0" y="28" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#2a2016">' + lab + '</text>' + hatchBand([[40, -36], [44, 40], [40, 80]], 10, .6);
  return place(x, y, s, g); }
function sweets(x, y, s) {   // a plate of basbousa squares with almonds and a glazed doughnut, syrup shining
  var g = plateTop(0, 40, 1, 150);
  for (var i = 0; i < 4; i++) { var bx = -110 + (i % 2) * 74, by = -6 + Math.floor(i / 2) * 44;
    g += solid([[bx, by], [bx + 64, by - 6], [bx + 70, by + 30], [bx + 4, by + 36]], "#d79a4a", 2, "sbv") + solid([[bx, by], [bx + 64, by - 6], [bx + 60, by - 14], [bx - 4, by - 8]], "#f0c27a", 1.6, "sbs") + solid(ell(bx + 32, by + 10, 9, 5, 10), "#f6e6c8", 1.2, "sbs"); }
  var dn = ell(80, 20, 62, 34, 26), hole = ell(80, 16, 18, 9, 16);
  g += solid(dn, "#c9803a", 2.2, "sbv") + solid(ell(80, 12, 56, 28, 26), "#7a3a24", 1.6, "sbs") + shape(hole, "#efe9dc", 2);
  for (var j = 0; j < 16; j++) g += '<rect x="' + f(40 + 80 * rnd(j)) + '" y="' + f(-4 + 30 * rnd(j + 4)) + '" width="8" height="3" rx="1.5" fill="' + ["#f2c230", "#e85a7a", "#7fb3d5", "#f4f1ea"][j % 4] + '" transform="rotate(' + f(180 * rnd(j + 2)) + ' ' + f(40 + 80 * rnd(j)) + ' ' + f(-4 + 30 * rnd(j + 4)) + ')"/>';
  g += shine([[50, 0], [70, -8]], 6, .7);
  return place(x, y, s, g); }
function blister(x, y, s, rot) {   // a painkiller strip: foil back, ten domed pills, two pushed out
  var g = solid(rectP(-110, -50, 220, 100, 8), "url(#sbsteel)", 2.4, "sbs");
  for (var i = 0; i < 5; i++) for (var j = 0; j < 2; j++) { var cx = -84 + i * 42, cy = -22 + j * 44, out = (i === 4 && j === 1) || (i === 3 && j === 1);
    g += out ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="15" ry="11" fill="#8d969d" stroke="' + INK + '" stroke-width="1.4"/><path d="M' + (cx - 12) + ' ' + cy + ' l10 -6 l6 8 l8 -4" stroke="' + INK + '" stroke-width="1.2" fill="none"/>' :
      solid(ell(cx, cy, 15, 11, 16), "#f4f1ea", 1.6, "sbv") + line([[cx - 8, cy], [cx + 8, cy]], "#c9c3b5", 1.4); }
  return place(x, y, s, g, rot); }
function cigarette(x, y, s, rot, t) {   // a lit cigarette: filter with speckles, white paper, glowing ash, curling smoke
  t = t != null ? t : now(); var g = solid(rectP(-110, -11, 60, 22, 4), "#d9973e", 2, "sbs");
  for (var i = 0; i < 14; i++) g += circ(-104 + 50 * rnd(i), -6 + 12 * rnd(i + 3), 1.2, "#a86a24", 0);
  g += solid(rectP(-50, -11, 150, 22, 3), "#fbf8f1", 2, "sbs") + solid(rectP(96, -11, 14, 22, 3), "#6d6a64", 1.6, "sbs") + '<ellipse cx="111" cy="0" rx="5" ry="10" fill="#ff6a2a" filter="url(#sbsoft2)"/>';
  var sm = []; for (var k = 0; k < 9; k++) sm.push([116 + k * 6 + 14 * Math.sin(k * .9 + t * 2), -10 - k * 18]);
  g += line(sm, "#9aa0a6", 7, ' opacity=".35"') + line(sm.map(function (q) { return [q[0] + 4, q[1]]; }), "#c9cdd1", 3, ' opacity=".5"');
  return place(x, y, s, g, rot); }
function tongue(x, y, s, o) {   // the tongue from above: its tip, the middle groove, papillae as small bumps, taste buds zone
  o = o || {}; var p = [[-120, -120], [-130, -20], [-110, 70], [-60, 130], [0, 150], [60, 130], [110, 70], [130, -20], [120, -120]];
  var g = solid(p.concat([[0, -140]]), "#e58b8b", 2.6, "sbv") + line([[0, -120], [0, -40], [4, 60]], "#b85a5a", 4, ' opacity=".7"');
  for (var i = 0; i < 90; i++) { var a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 50)), px = Math.cos(a) * r * 110, py = Math.sin(a) * r * 120; if (py < -130) continue; g += circ(px, py, 2 + 2 * rnd(i + 2), i % 7 ? "#f0a7a5" : "#d9666a", .6); }
  [[-50, -100], [0, -110], [50, -100]].forEach(function (q) { g += solid(ell(q[0], q[1], 12, 10, 12), "#d06e6e", 1.6, "sbv"); });
  return place(x, y, s, g); }
function belly(x, y, s, o) {   // the operating field as in laparoscopy photos (img/scars.jpg, surgical-photo references): the patient lying
  // flat, the belly painted brown-yellow with iodine, framed by blue drapes; the rib arch, the soft rise of the belly, the
  // navel; 5 trocars in it, each a steel tube with its valve head, one carrying the camera (its cable trailing)
  o = o || {}; var t = o.t != null ? o.t : now(), br = 1 + .015 * Math.sin(t * 1.4), g = "";
  var skin = [[-215, -250], [-120, -262], [0, -266], [120, -262], [215, -250], [238, -120], [250, 20], [244, 160], [226, 262], [0, 272], [-226, 262], [-244, 160], [-250, 20], [-238, -120]];
  g += '<radialGradient id="sbiod" cx=".48" cy=".52" r=".62"><stop offset="0" stop-color="#e4a86a"/><stop offset=".6" stop-color="#cf8a4c"/><stop offset="1" stop-color="#a8683a"/></radialGradient>';
  g += solid(scaleP(skin, br, 0, 0), "url(#sbiod)", 2.4, "sbv");
  g += clipTo(skin, (function () { var q = ""; for (var i = 0; i < 18; i++) { var yy = -240 + i * 30; q += line([[-260, yy + 10 * rnd(i)], [-80, yy + 14], [80, yy - 6], [260, yy + 8 * rnd(i + 3)]], "#9a5a2c", 3, ' opacity=".18"'); } return q; })());   // brush strokes of the iodine
  g += line([[-215, -200], [-150, -150], [-70, -118], [0, -112], [70, -118], [150, -150], [215, -200]], "#8a4f28", 3.4, ' opacity=".55"');   // the rib arch
  g += line([[0, -110], [0, 30]], "#8a4f28", 2, ' opacity=".35"') + shine([[-120, -40], [-60, 20], [-40, 120]], 26, .28) + shine([[90, -60], [140, 40]], 18, .2);
  g += line([[-200, 120], [-90, 170], [0, 182], [90, 170], [200, 120]], "#8a4f28", 3, ' opacity=".4"');   // the fold under the belly
  g += solid(ell(0, 60, 13, 18, 16), "#7a4422", 2, "sbin") + line([[-5, 52], [5, 70]], "#4a2410", 2.4);
  // the drapes: blue cloth on four sides, with folds and the edge turned under
  var dr = [[[-330, -360], [330, -360], [330, -250], [-330, -250]], [[-330, 262], [330, 262], [330, 380], [-330, 380]], [[-330, -360], [-238, -360], [-252, 380], [-330, 380]], [[238, -360], [330, -360], [330, 380], [252, 380]]];
  dr.forEach(function (q, i) { var dq = "M" + q.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; g += '<path d="' + dq + '" fill="#5d8fb3" stroke="' + INK + '" stroke-width="2.2"/>' + clipD(dq, (function () { var z = ""; for (var k = 0; k < 7; k++) { var u = -330 + k * 110 + 30 * rnd(k + i); z += line([[u, -380], [u + 20, 0], [u - 10, 400]], "#3f6f92", 4, ' opacity=".5"') + line([[u + 8, -380], [u + 28, 0], [u - 2, 400]], "#8fb6d2", 2, ' opacity=".5"'); } return z; })()); });
  var ports = o.ports || [[0, -20, 0, 1], [-120, -60, -20], [110, -70, 20], [-170, 30, -35], [170, 20, 35]];
  ports.forEach(function (q, i) { var k = o.k == null ? 1 : o.k, sw = alive(t, i, 2);
    g += G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + f(q[2] + sw) + ')', '<ellipse rx="15" ry="6" fill="#6e2a20" stroke="' + INK + '" stroke-width="1.6"/><ellipse rx="10" ry="3" fill="#3b120c"/>' + (k ? solid(rectP(-8, -150 * k, 16, 150 * k, 4), "url(#sbsteel)", 1.8, "sbs") + line([[-3, -150 * k + 6], [-3, -6]], "#fff", 2, ' opacity=".6"') +
      solid(rectP(-22, -150 * k - 44, 44, 48, 9), q[3] ? "#4a6f8a" : "#6d6a64", 2, "sbs") + R(-26, -150 * k - 10, 52, 10, "#2a2f38", 1.4, 3) + circ(0, -150 * k - 22, 8, "#2a2016", 1) + circ(-2, -150 * k - 24, 2.4, "#9fd0ff", 0) +
      R(18, -150 * k - 30, 16, 8, "#c0392b", 1.2, 2) : ""));
    if (q[3] && k) g += line([[q[0], q[1] - 190], [q[0] + 30, q[1] - 250], [q[0] + 140, q[1] - 300], [q[0] + 300, q[1] - 300]], "#2a2f38", 6); });
  return place(x, y, s, g); }
function tray(x, y, s, o) {   // a steel kidney dish with the removed part of the stomach (the greater curve) in it
  var d = [[-170, -30], [-120, -70], [0, -84], [120, -70], [170, -30], [160, 40], [90, 70], [0, 54], [-90, 70], [-160, 40]];
  var g = '<ellipse cx="8" cy="70" rx="170" ry="18" fill="#2a2016" opacity=".14"/>' + solid(d, "url(#sbsteel)", 2.6, "sbs") + shape(scaleP(d, .86, 0, -6), "#c3cacf", 1.4);
  var piece = [[-130, -20], [-100, -50], [-20, -60], [60, -48], [120, -20], [110, 10], [40, -10], [-40, -16], [-110, 4]];
  g += solid(piece, "url(#sbst)", 2.2, "sbv") + staples([[-110, 4], [-40, -16], [40, -10], [110, 10]], 10) + line([[-90, -40], [-20, -50], [60, -40], [104, -20]], VES, 2.4);
  return place(x, y, s, g); }
function scale(x, y, s, val) {   // a bathroom scale: glass top, dial window, feet
  var g = '<ellipse cx="0" cy="62" rx="150" ry="14" fill="#2a2016" opacity=".14"/>' + solid(rectP(-140, -40, 280, 96, 22), "#e9ecef", 2.6, "sbv") + R(-46, -28, 92, 40, "#2a2f38", 2, 6) + '<text x="0" y="2" text-anchor="middle" style="font:800 24px \'Noto Serif\';fill:#8be08a">' + val + '</text>';
  return place(x, y, s, g); }
function fork(x, y, s) {   // a signpost: two arms, one to each operation
  var g = R(-8, -60, 16, 260, "#8a6040", 2) + solid([[-10, -70], [-190, -70], [-214, -40], [-190, -10], [-10, -10]], "#4a6f8a", 2.4, "sbs") + solid([[10, 10], [190, 10], [214, 40], [190, 70], [10, 70]], "#bd552f", 2.4, "sbs");
  return place(x, y, s, g); }

// ── the clinic (from photos of a doctor explaining at a wall board to a seated patient: the doctor stands beside the board,
//    his near arm straight to the picture; the patient sits turned to him, hands resting on the thighs) ──
function wallBoard(x, y, w, h, inner) {   // a lightbox on the wall: steel frame, glowing white panel, the drawings on it
  return '<rect x="' + f(x + 6) + '" y="' + f(y + 8) + '" width="' + f(w) + '" height="' + f(h) + '" rx="8" fill="#2a2016" opacity=".16"/>' + solid(rectP(x, y, w, h, 8), "url(#sbsteel)", 2.6, "sbs") +
    R(x + 12, y + 12, w - 24, h - 24, "#fbfbf6", 1.8, 4) + inner; }
function desk(x0, fl, w, s) { var top = fl - 180 * s, g = "";
  g += solid(rectP(x0, top + 14 * s, w, 166 * s, 4), "#a8794f", 2.4, "sbs") + R(x0 - 8 * s, top, w + 16 * s, 18 * s, "#c99a6a", 2.2, 4);
  g += line([[x0 + w * .5, top + 30 * s], [x0 + w * .5, fl - 6]], "#7a5133", 2) + R(x0 + w * .58, top + 40 * s, w * .34, 30 * s, "#b98a5c", 1.6, 4) + circ(x0 + w * .75, top + 55 * s, 4 * s, "#e8d9b8", 1);
  return g; }
function stomachModel(x, y, s) {   // an anatomical model on its stand, on the desk
  return R(x - 30 * s, y + 70 * s, 60 * s, 12 * s, "#6d6a64", 1.6, 3) + R(x - 4 * s, y + 30 * s, 8 * s, 42 * s, "#8d969d", 1.4) + stomach(x, y, s * .16, { t: 0 }); }
function clinic(o) {
  o = o || {}; var t = o.t != null ? o.t : now(), fl = 750, g = "";
  g += '<rect x="0" y="0" width="640" height="' + fl + '" fill="#e6dcc6"/><rect x="0" y="' + fl + '" width="640" height="60" fill="#cdbf9f"/>' + line([[0, fl], [640, fl]], INK, 2);
  // the lightbox with both operations side by side and a question mark between them
  var bx = 210, by = 60, bw = 400, bh = 300, inner = stomach(bx + 110, by + 150, .3, { mode: "sleeve", ghost: .7, t: t }) + bypass(bx + 300, by + 138, .21, { t: t }) +
    '<text x="' + (bx + 205) + '" y="' + (by + 170) + '" text-anchor="middle" style="font:800 60px \'Noto Serif\';fill:' + ORANGE + '">?</text>' +
    txt(bx + 110, by + 278, "تكميم", 22, BLUE) + txt(bx + 300, by + 278, "تحويل مسار", 22, ORANGE);
  g += wallBoard(bx, by, bw, bh, inner);
  // a diploma and a shelf
  g += solid(rectP(40, 70, 120, 90, 4), "#c99a6a", 2, "sbs") + R(52, 82, 96, 66, "#fbf8f1", 1.4) + line([[66, 104], [134, 104]], "#b9a98a", 2) + line([[66, 120], [120, 120]], "#b9a98a", 2) + circ(100, 138, 8, "#bd552f", 1);
  // the doctor standing at the board, pointing at it with a straight arm, talking
  var doc = PERSON.front({ x: 150, y: fl - 208, s: .96, outfit: "doctor", legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4), head: { turn: .35, tilt: -2 },
    face: { mouth: Math.sin(t * 7) > 0 ? "open" : "smile", brows: "raised", look: [.6, -.1], eyes: 1 },
    arms: [{ to: [150 - 34, fl - 200], hand: "relaxed", bend: 1 }, { to: [262, 250], hand: "point", straight: true, front: true }] });
  // the patient: a heavy man on a chair, turned to the doctor, hands on his thighs
  var px = 480, py = fl - 120;
  g += R(560, fl - 150, 70, 150, "#a8794f", 2.2, 4) + R(552, fl - 162, 86, 14, "#c99a6a", 2, 4) + stomachModel(595, fl - 236, .9);
  g += chair(px, fl, .95) + doc.svg;
  var pat = PERSON.front({ x: px, y: py, s: .95, outfit: { base: "casual", colors: { shirt: "#7f97a6", shirtD: "#61798a" } }, legs: "sit", heavy: 1, breath: .5 + .5 * Math.sin(t * 1.2), head: { turn: -.45, tilt: 4 },
    face: { brows: "worried", mouth: "neutral", look: [-.7, -.2], eyes: 1 },
    arms: [{ to: [px - 52, py + 18], hand: "relaxed", bend: 1, rot: 70 }, { to: [px + 50, py + 18], hand: "relaxed", bend: -1, rot: 110 }] });
  g += chairFront(px, fl, .95) + pat.svg;
  return g;
}
// the man with heartburn: hand flat on the chest, the other on the belly, face screwed up (from photos of men with heartburn),
// with the burning oesophagus shown inside his chest
function heartburn(o) {
  o = o || {}; var t = o.t != null ? o.t : now(), g = "", s = 1.75, x = 300, hy = 700;
  var base = { x: x, y: hy, s: s, outfit: { base: "casual", colors: { shirt: "#7f97a6", shirtD: "#61798a" } }, legs: "stand", heavy: .8, breath: .5 + .5 * Math.sin(t * 1.5),
    head: { tilt: 6, nod: .15 }, face: { brows: "worried", mouth: "frown", eyes: .35 + .1 * Math.sin(t * 2), look: [0, .3] } };
  var j = PERSON.front(base).joints, sh = j.shoulder || [x, hy - 300 * s];
  var chest = [x + 8 * s, hy - 92 * s], bel = [x - 14 * s, hy - 40 * s];
  base.arms = [{ to: [bel[0] - 6 * s, bel[1] + 6 * s], hand: "flat", bend: 1, front: true, rot: 10 }, { to: [chest[0] + 10 * s, chest[1]], hand: "flat", bend: -1, front: true, rot: 170 }];
  var p = PERSON.front(base);
  g += p.svg;
  // the oesophagus shown through the chest: a window with the burning lining
  var wx = x - 6 * s, wy = hy - 120 * s;
  g += '<circle cx="' + f(wx) + '" cy="' + f(wy) + '" r="70" fill="url(#sbburn)" opacity="' + f(.6 + .25 * Math.sin(t * 3)) + '"/>';
  return g;
}
return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, VES: VES, ACID: ACIDD, BILE: BILE },
  stomach: stomach, sleeve: sleeve, bypass: bypass, banana: banana, egg: egg, plateTop: plateTop, roadSign: roadSign, meter: meter, bottle: bottle,
  sweets: sweets, blister: blister, cigarette: cigarette, tongue: tongue, belly: belly, tray: tray, scale: scale, fork: fork,
  clinic: clinic, heartburn: heartburn, wallBoard: wallBoard, line: line, solid: solid, ell: ell, rectP: rectP, circ: circ, txt: txt, place: place, G: G, rnd: rnd,
  ROUX: ROUX, POUCH: POUCH, GC: GC, LC: LC };
})();
