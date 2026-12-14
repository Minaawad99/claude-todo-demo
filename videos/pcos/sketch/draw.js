/* «تكيس المبايض» — the episode's drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light top-left, shade
   bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes from reference pictures (refs/SOURCES.md):
   the uterus, tubes, fimbriae, ovaries and ligaments from Gray 1161, the ovary in section from Gray 1163-style histology, the
   polycystic ovary from ultrasound, the pancreas traced from Blausen 0699, the muscle layers from labelled muscle diagrams, the
   cell wall (bilayer, insulin receptor, GLUT4) from membrane diagrams. Each drawing works in local units, placed with (x, y, s). */
var PC = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e",  LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="pch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pchf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="pcv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pcs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="pcin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="pcmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="pcmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="pcpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="pccu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="pciris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="pcscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="pcskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="pcfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="pclidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="pcglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="pcsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="pcfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<radialGradient id="pcglow"><stop offset="0" stop-color="#ffb35a" stop-opacity=".95"/><stop offset=".55" stop-color="#f08a3a" stop-opacity=".45"/><stop offset="1" stop-color="#f08a3a" stop-opacity="0"/></radialGradient><filter id="pcsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="pcblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "pcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "pcc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'pcv') + ')" stroke="none"/>' + (id === 'pcin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#pcsol)"/>'); }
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


// ───────────────────────── «تكيس المبايض» drawings ─────────────────────────
var RED = "#b8433a", REDD = "#8a2c25", VEIN = "#5b6f9e", VEIND = "#3f5180", UT = "#e59a8f", UTD = "#c97467", UTL = "#f4c0b5",
    ENDO = "#c9545a", OVC = "#f1cdb4", OVCD = "#d9a988", OVL = "#fae6d6", FOL = "#f6efd2", FOLD = "#d8c48e", THECA = "#e0915f",
    MUSC = "#b9493f", MUSCD = "#8e3129", MUSCL = "#dd7a6c", FASC = "#efe0c8", TEND = "#e8e1d0", TENDD = "#bfb39a",
    PANC = "#f0c75e", PANCD = "#c99a35", PANCL = "#fbe39c", DUOD = "#e8a0a8", DUODD = "#c27580",
    BRASS = "#d8a53c", BRASSD = "#9a6e1c", BRASSL = "#f6dc8a", WOOD = "#a8743f", WOODD = "#7a5028", WOODL = "#c99460",
    IRON = "#4b4a48", IRONL = "#7d7b77", RUST = "#9a4a22", LIPID = "#e8c27a", LIPIDD = "#b98d45", GLUT = "#4a7fb0", GLUTD = "#2f5a85",
    RECP = "#7e8a3e", RECPD = "#58622a";
function ellPts(cx, cy, rx, ry, n, rot) { var p = [], c = Math.cos(rot || 0), s = Math.sin(rot || 0); n = n || 24;
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
function blob(cx, cy, rx, ry, n, amp, seed, rot) { var p = [], c = Math.cos(rot || 0), s = Math.sin(rot || 0);
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, k = 1 + amp * (rnd(seed + i * 3.1) - .5) * 2, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
// a tapered tube along a centreline: widths w(u) at each sample; returns the closed outline
function tubeOut(cl, wf) { var pts = sample(cl, 6), n = pts.length, L = [], Rr = [];
  for (var i = 0; i < n; i++) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]), w = wf(i / (n - 1)) / 2;
    L.push([pts[i][0] - Math.sin(an) * w, pts[i][1] + Math.cos(an) * w]); Rr.push([pts[i][0] + Math.sin(an) * w, pts[i][1] - Math.cos(an) * w]); }
  return { out: L.concat(Rr.reverse()), left: L, right: Rr.reverse(), mid: pts }; }
function mirror(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }); }
function T(x, y, txt, sz, col, wt, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (wt || 800) + ' ' + (sz || 20) + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + txt + '</text>'; }

// ── sugar (a glucose ring: six corners, the ring oxygen marked) ──
function glucose(x, y, r, rot, op) { var p = ellPts(0, 0, r, r, 6, (rot || 0) + Math.PI / 6), d = "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z";
  return G('translate(' + f(x) + ' ' + f(y) + ')', '<path d="' + d + '" fill="#fbfaf4" stroke="' + INK + '" stroke-width="' + f(Math.max(1.2, r * .16)) + '" stroke-linejoin="round"/>' +
    '<path d="' + d + '" fill="url(#pcv)"/><circle cx="' + f(p[0][0]) + '" cy="' + f(p[0][1]) + '" r="' + f(r * .26) + '" fill="#d0503e" stroke="' + INK + '" stroke-width="' + f(r * .08) + '"/>' +
    '<path d="M' + f(p[2][0]) + ' ' + f(p[2][1]) + ' l' + f(-r * .5) + ' ' + f(-r * .35) + '" stroke="' + INK + '" stroke-width="' + f(r * .12) + '"/>', op); }

// ── the key (insulin): a real cylinder-lock key: round bow with a hole, shoulder, blade with the cuts, brass ──
function key(x, y, s, rot, o) { o = o || {}; var out = "", br = o.color || BRASS;
  var bow = ellPts(-62, 0, 26, 24, 30);
  var blade = [[-38, -9], [-30, -12], [70, -12], [74, -8], [74, 0], [66, 2], [62, 10], [55, 4], [48, 12], [40, 5], [32, 12], [24, 4], [16, 10], [8, 5], [-30, 8], [-38, 9]];
  out += '<ellipse cx="4" cy="16" rx="78" ry="7" fill="' + INK + '" opacity=".14"/>';
  out += solid(blade, br, 2, 'pcv') + line([[-28, -2], [68, -2]], BRASSD, 2.2) + line([[-26, -8], [70, -8]], BRASSL, 2, ' opacity=".9"');
  out += solid(bow, br, 2.2, 'pcv') + '<circle cx="-70" cy="0" r="8" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-80 -14 A20 20 0 0 1 -50 -18" stroke="' + BRASSL + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  out += '<rect x="-42" y="-13" width="8" height="26" rx="3" fill="' + BRASSD + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.label) out += T(-62, 6, o.label, 13, INK, 800);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out, o.op); }

// ── a steroid (testosterone): three six-rings and a five-ring, the OH and the =O ──
function testo(x, y, s, rot, op) { var out = "", h = 14, w = h * Math.sqrt(3);
  function hex(cx, cy) { return ellPts(cx, cy, h, h, 6, Math.PI / 6); }
  var R = [hex(0, 0), hex(w, 0), hex(w * 1.5, -h * 1.5), hex(w * 2.5, -h * 1.5)];
  R[3] = [[w * 2, -h * 2], [w * 2.9, -h * 2.6], [w * 3.5, -h * 1.7], [w * 3, -h * .7], [w * 2, -h]];
  R.forEach(function (p) { out += '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z" fill="#f3c9a4" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'; });
  out += '<path d="M' + f(-w / 2) + ' ' + f(h / 2) + ' l-12 7" stroke="' + INK + '" stroke-width="2"/>' + T(-w / 2 - 20, h / 2 + 16, 'O', 12, ORANGE, 800);
  out += '<path d="M' + f(w * 3.5) + ' ' + f(-h * 1.7) + ' l12 -6" stroke="' + INK + '" stroke-width="2"/>' + T(w * 3.5 + 22, -h * 1.7 - 4, 'OH', 12, ORANGE, 800);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', '<g filter="url(#pcsol)">' + out + '</g>' + out, op); }

// ── the ovary (outside), an almond with follicles bulging under its skin. o.pcos: bigger, a thick pale capsule, a ring of small follicles ──
function ovaryOut(cx, cy, s, rot, o) { o = o || {}; var out = "", pc = o.pcos ? 1 : 0, rx = 36 + 10 * pc, ry = 21 + 7 * pc;
  var body = blob(0, 0, rx, ry, 30, .03, 7, 0);
  out += '<ellipse cx="4" cy="' + f(ry + 6) + '" rx="' + f(rx * .9) + '" ry="5" fill="' + INK + '" opacity=".12"/>';
  out += solid(body, pc ? "#f4ddd0" : OVC, 2, 'pcv');
  // follicles under the surface: normal = a few of all sizes, one bigger; pcos = many small ones round the rim
  var fol = [];
  if (pc) for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2 + .2; fol.push([Math.cos(a) * rx * .72, Math.sin(a) * ry * .62, 5.2 + rnd(i + 3) * 1.6]); }
  else fol = [[-14, -4, 9], [12, 6, 5], [20, -7, 4], [-24, 9, 3.5], [2, -11, 3.2], [-4, 9, 3]];
  fol.forEach(function (q, i) { out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(q[2]) + '" fill="' + (pc ? "#f9eedc" : "#fbe9d0") + '" stroke="' + OVCD + '" stroke-width="1.3"/>' +
    '<circle cx="' + f(q[0] - q[2] * .3) + '" cy="' + f(q[1] - q[2] * .35) + '" r="' + f(q[2] * .35) + '" fill="#fff" opacity=".7"/>'; });
  if (!pc) out += '<path d="M14 -14 q6 -3 10 1 q-4 4 -10 -1" fill="#fffaf2" stroke="' + OVCD + '" stroke-width="1.1"/>';   // a white scar (corpus albicans)
  // surface creases and the shade band
  out += line([[-rx * .6, ry * .55], [-rx * .1, ry * .75], [rx * .5, ry * .6]], OVCD, 1.2, ' opacity=".7"');
  out += clipTo(body, hatchBand([[-rx, ry * .9], [0, ry * 1.25], [rx, ry * .6], [rx * 1.1, -ry * .2]], 12, .6));
  if (o.glow) out = '<ellipse cx="0" cy="0" rx="' + f(rx * 1.8) + '" ry="' + f(ry * 2) + '" fill="url(#pcglow)" opacity="' + f(o.glow) + '"/>' + out;
  return G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out); }

// ── the fimbriae: the tube's fringed mouth, finger-like folds spreading toward the ovary (Gray 1161) ──
function fimbriae(cx, cy, s, rot) { var out = "", fing = [];
  for (var i = 0; i < 9; i++) { var a = -1.1 + i * .3, L = 16 + rnd(i + 11) * 10; fing.push([a, L]); }
  fing.forEach(function (q, i) { var a = q[0], L = q[1], b = [Math.cos(a) * 6, Math.sin(a) * 6], c = [Math.cos(a) * L, Math.sin(a) * L], m = [Math.cos(a + .25) * L * .6, Math.sin(a + .25) * L * .6];
    var tb = tubeOut([b, m, c], function (u) { return 7 - 4 * u; });
    out += solid(tb.out, i % 2 ? UTL : "#efada3", 1.4, 'pcs'); out += line([b, m, c], UTD, 1, ' opacity=".6"'); });
  return G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out); }

// ── the uterus, both tubes and both ovaries, from the front (real proportions; Gray 1161 for the tube, fimbriae and ligaments).
//    local units: the fundus top at (0,0), the body 150 wide; the whole thing spans x -300..300, y -70..330.
//    o.cut: the front wall opened to show the muscle wall, the lining and the cavity · o.pcos · o.glow (ovaries) · o.vessels ──
function uterusFront(x, y, s, o) { o = o || {}; var t = now(), out = "", side, br = alive(t, 3, 1, .9);
  var UTR = [[0, -2], [32, 0], [62, 10], [80, 28], [82, 60], [76, 102], [62, 146], [44, 182], [38, 200], [36, 240], [40, 268], [44, 290], [48, 322],
             [-48, 322], [-44, 290], [-40, 268], [-36, 240], [-38, 200], [-44, 182], [-62, 146], [-76, 102], [-82, 60], [-80, 28], [-62, 10], [-32, 0]];
  // the broad ligament: a thin see-through sheet hanging from the tube down to the uterus side (Gray 1161), with its fibre lines
  for (side = -1; side <= 1; side += 2) {
    var BL = [[78, 26], [130, 14], [190, 6], [240, 30], [262, 80], [250, 150], [200, 210], [130, 238], [70, 222], [76, 120]].map(function (p) { return [p[0] * side, p[1]]; });
    out += '<path d="' + CR(BL, true) + '" fill="#f6d9cf" opacity=".55" stroke="' + UTD + '" stroke-width="1.2" stroke-dasharray="5 4"/>';
    for (var k = 0; k < 7; k++) out += line([[side * 84, 60 + k * 22], [side * (130 + k * 6), 70 + k * 24], [side * (200 - k * 6), 100 + k * 18]], UTD, 1, ' opacity=".28"');
  }
  // vessels: the ovarian artery and vein running down the suspensory ligament, the uterine artery winding up each side
  for (side = -1; side <= 1; side += 2) {
    out += line([[side * 248, 88], [side * 272, 30], [side * 290, -20], [side * 300, -70]], VEIN, 7) + line([[side * 248, 88], [side * 272, 30], [side * 290, -20], [side * 300, -70]], "#7f93c2", 3);
    out += line([[side * 240, 90], [side * 262, 34], [side * 282, -16], [side * 292, -70]], RED, 5) + line([[side * 240, 90], [side * 262, 34], [side * 282, -16], [side * 292, -70]], "#e07a6c", 1.8);
    var ua = []; for (var j = 0; j <= 12; j++) ua.push([side * (84 - j * 1 + Math.sin(j * 1.9) * 5), 200 - j * 15]);
    out += line(ua, RED, 4.5) + line(ua, "#e07a6c", 1.6);
    for (j = 2; j < 12; j += 2) out += line([ua[j], [ua[j][0] - side * 22, ua[j][1] - 6], [ua[j][0] - side * 34, ua[j][1] + 2]], RED, 2, ' opacity=".8"');
    // the round ligament running down and out to the groin
    out += line([[side * 74, 46], [side * 120, 110], [side * 150, 190], [side * 170, 270]], "#d8b08e", 6) + line([[side * 74, 46], [side * 120, 110], [side * 150, 190], [side * 170, 270]], "#f0d3b5", 2.5);
  }
  // the tubes: narrow isthmus, wider ampulla arching over the ovary, the trumpet (infundibulum) and its fimbriae
  for (side = -1; side <= 1; side += 2) {
    var TC = [[side * 70, 20], [side * 120, 10], [side * 170, 4], [side * 214, 6], [side * 248, 26], [side * 266, 60], [side * 262, 96]];
    var tb = tubeOut(TC, function (u) { return 12 + 22 * u * u; });
    out += solid(tb.out, "#ec9f92", 1.8, 'pcv');
    for (var r2 = 1; r2 < 14; r2++) { var pp = sample(TC, 6)[r2 * 2]; if (pp) out += '<path d="M' + f(pp[0] - 3) + ' ' + f(pp[1] - 7 - r2 * .7) + ' q4 ' + f(7 + r2 * .7) + ' 0 ' + f(14 + r2 * 1.4) + '" stroke="' + UTD + '" stroke-width="1.1" fill="none" opacity=".6"/>'; }
    out += line(tb.mid, "#f6c6bc", 3, ' opacity=".7"');
    out += fimbriae(side * 262, 100, 1.9, side > 0 ? 100 : 80);
  }
  // the ovaries and their ligaments (ovarian ligament from the uterus corner to the ovary's inner pole)
  for (side = -1; side <= 1; side += 2) {
    out += line([[side * 76, 44], [side * 120, 72], [side * 156, 92]], "#d9b9a0", 7) + line([[side * 76, 44], [side * 120, 72], [side * 156, 92]], "#f2dcc8", 3);
    out += ovaryOut(side * (o.pcos ? 206 : 198), 104 + br * .6, 1.08, side * -22, { pcos: o.pcos, glow: o.glow });
  }
  // the uterus: muscle body, front surface fibres, or cut open
  out += '<ellipse cx="6" cy="330" rx="60" ry="8" fill="' + INK + '" opacity=".12"/>';
  out += solid(UTR, UT, 2.4, 'pcv');
  if (o.cut) {
    var MYO = UTR.map(function (p) { return [p[0] * .82, p[1] * .96 + 6]; });
    out += shape(MYO, "#e8a597", 0);
    for (var m = 0; m < 22; m++) out += clipTo(MYO, line([[-90, 30 + m * 14], [0, 40 + m * 14 + 14], [90, 30 + m * 14]], UTD, 1.2, ' opacity=".45"'));
    var CAV = [[0, 26], [40, 30], [52, 36], [44, 70], [26, 120], [10, 160], [0, 176], [-10, 160], [-26, 120], [-44, 70], [-52, 36], [-40, 30]];
    out += solid(CAV.map(function (p) { return [p[0] * 1.18, p[1] * 1.05 - 3]; }), ENDO, 1.6, 'pcs');                // the lining
    out += shape(CAV, "#f9d8d2", 1.4);                                                                                  // the cavity
    var CAN = [[0, 176], [10, 200], [12, 240], [8, 280], [10, 322], [-10, 322], [-8, 280], [-12, 240], [-10, 200]];
    out += shape(CAN, "#f2c4bb", 1.4);
    for (m = 0; m < 6; m++) { var yy = 196 + m * 18; out += line([[0, yy], [9, yy - 6], [14, yy - 3]], UTD, 1.2) + line([[0, yy], [-9, yy - 6], [-14, yy - 3]], UTD, 1.2); }   // the palm-leaf folds of the cervix
  } else {
    for (var m2 = 0; m2 < 9; m2++) out += clipTo(UTR, line([[-82, 34 + m2 * 18], [0, 42 + m2 * 19], [82, 34 + m2 * 18]], UTD, 1.1, ' opacity=".4"'));
    out += line([[0, 190], [0, 320]], UTD, 1.2, ' opacity=".5"');
  }
  out += clipTo(UTR, hatchBand([[60, 0], [86, 70], [70, 150], [44, 240], [50, 330]], 24, .7));
  out += '<path d="M-48 30 Q-30 8 6 10" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>';
  return place(x, y, s, out); }

// ── the ovary cut through (Gray 1163 layout): pale capsule, a cortex full of follicles at every stage, the vessel-rich medulla
//    and the hilum. o.pcos: a thick capsule, 12+ small follicles in a ring under it ("a string of pearls"), no ripe follicle, no
//    yellow body, a thick stroma. o.theca: the theca layers glow orange (the cells that make the male hormones) ──
function ovaryCut(x, y, s, o) { o = o || {}; var t = now(), out = "", pc = o.pcos ? 1 : 0, br = alive(t, 5, 1, .8);
  var RX = 230 + pc * 25, RY = 140 + pc * 16;
  var OUT = blob(0, 0, RX, RY, 48, .012, 3, 0), COR = blob(0, 0, RX - 12 - pc * 8, RY - 12 - pc * 8, 48, .01, 5, 0), MED = blob(0, 30, RX * .45, RY * .42, 30, .05, 9, 0);
  out += '<ellipse cx="10" cy="' + f(RY + 14) + '" rx="' + f(RX * .9) + '" ry="12" fill="' + INK + '" opacity=".14"/>';
  out += solid(OUT, pc ? "#f8eee6" : "#f7e3d4", 2.6, 'pcv');                       // capsule (tunica albuginea)
  out += shape(COR, pc ? "#eec3a6" : "#f0caae", 1.2);                              // cortex stroma
  for (var i = 0; i < (pc ? 150 : 90); i++) { var a = rnd(i) * 6.28, rr = .35 + rnd(i + 50) * .6, px = Math.cos(a) * RX * rr, py = Math.sin(a) * RY * rr;
    out += clipTo(COR, '<path d="M' + f(px) + ' ' + f(py) + ' q6 -3 12 0" stroke="#c99a7c" stroke-width="1" fill="none" opacity=".55"/>'); }
  out += shape(MED, "#e8b8a2", 1.2, ' stroke-dasharray="4 3"');                    // medulla
  // the hilum and the vessels branching through the medulla into the cortex
  var vs = [[0, RY + 4], [-6, 110], [4, 70], [-10, 30]];
  out += line(vs, RED, 7) + line(vs, "#e07a6c", 2.5);
  out += line(vs.map(function (p) { return [p[0] + 14, p[1]]; }), VEIN, 7) + line(vs.map(function (p) { return [p[0] + 14, p[1]]; }), "#8aa0cc", 2.5);
  [[-10, 30, -90, -30, -150, -40], [-10, 30, 70, -20, 130, -50], [4, 70, -110, 60, -170, 40], [4, 70, 120, 70, 170, 50], [-6, 110, -60, 120, -90, 105]].forEach(function (b, k) {
    out += line([[b[0], b[1]], [b[2], b[3]], [b[4], b[5]]], k % 2 ? VEIN : RED, 3.2, ' opacity=".85"'); });
  out += '<rect x="-40" y="' + f(RY - 6) + '" width="80" height="22" rx="8" fill="#e8b8a2" stroke="' + INK + '" stroke-width="2"/>';   // hilum stub
  function follicle(cx, cy, r, k, opts) { opts = opts || {}; var q = "";
    var th = r * 1.28, gr = r * 1.12;
    q += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(th) + '" fill="' + (o.theca ? "#f0a46c" : "#ebb48e") + '" stroke="' + INK + '" stroke-width="1.4"/>';   // theca
    if (r > 10) for (var j = 0; j < 24; j++) { var aa = j / 24 * 6.28; q += '<path d="M' + f(cx + Math.cos(aa) * gr * 1.04) + ' ' + f(cy + Math.sin(aa) * gr * 1.04) + ' L' + f(cx + Math.cos(aa + .1) * th * .96) + ' ' + f(cy + Math.sin(aa + .1) * th * .96) + '" stroke="' + (o.theca ? "#b8582a" : "#c48a62") + '" stroke-width="1"/>'; }
    q += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(gr) + '" fill="#f1dba5" stroke="' + INK + '" stroke-width="1.1"/>';                                      // granulosa
    if (r > 6) for (j = 0; j < Math.round(r * 2.2); j++) { aa = j / Math.round(r * 2.2) * 6.28; q += '<circle cx="' + f(cx + Math.cos(aa) * gr * .9) + '" cy="' + f(cy + Math.sin(aa) * gr * .9) + '" r="' + f(Math.max(1, r * .06)) + '" fill="#b89252"/>'; }
    q += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .82) + '" fill="' + FOL + '" stroke="' + FOLD + '" stroke-width="1"/>';                                   // antrum fluid
    q += '<circle cx="' + f(cx - r * .3) + '" cy="' + f(cy - r * .32) + '" r="' + f(r * .25) + '" fill="#fff" opacity=".75"/>';
    if (opts.egg) { var ex = cx + r * .45, ey = cy + r * .25; q += '<circle cx="' + f(ex) + '" cy="' + f(ey) + '" r="' + f(r * .36) + '" fill="#f1dba5" stroke="' + INK + '" stroke-width="1"/><circle cx="' + f(ex) + '" cy="' + f(ey) + '" r="' + f(r * .2) + '" fill="#fbf4e6" stroke="#9ea7b0" stroke-width="' + f(r * .04) + '"/><circle cx="' + f(ex) + '" cy="' + f(ey) + '" r="' + f(r * .07) + '" fill="#7a5a3a"/>'; }
    return q; }
  if (pc) {
    for (i = 0; i < 15; i++) { var aa2 = i / 15 * 6.28 + .15, r0 = 17 + rnd(i + 2) * 7; out += follicle(Math.cos(aa2) * (RX - 52), Math.sin(aa2) * (RY - 46), r0 * (1 + br * .01), i, { egg: i % 3 === 0 }); }
    for (i = 0; i < 26; i++) { var a3 = rnd(i + 70) * 6.28, rr3 = .55 + rnd(i + 90) * .2; out += '<circle cx="' + f(Math.cos(a3) * RX * rr3) + '" cy="' + f(Math.sin(a3) * RY * rr3) + '" r="2.4" fill="#f6e6c8" stroke="#b58b60" stroke-width=".8"/>'; }
  } else {
    out += follicle(-120, -20, 52 * (1 + br * .01), 0, { egg: true });   // the ripe (Graafian) follicle
    out += follicle(110, -70, 16, 1, { egg: true }) + follicle(160, 20, 11, 2) + follicle(-30, -100, 9, 3) + follicle(60, -105, 7, 4) + follicle(-180, 60, 8, 5);
    // the yellow body (corpus luteum): folded yellow wall round a clot
    var CL = blob(120, 70, 42, 34, 26, .12, 21, 0);
    out += solid(CL, "#f2c44a", 2, 'pcv') + shape(blob(120, 70, 22, 16, 18, .2, 31, 0), "#b8594a", 1.4);
    for (i = 0; i < 10; i++) { var a4 = i / 10 * 6.28; out += line([[120 + Math.cos(a4) * 24, 70 + Math.sin(a4) * 18], [120 + Math.cos(a4 + .2) * 38, 70 + Math.sin(a4 + .2) * 30]], "#c9962a", 1.4); }
    out += shape(blob(-70, 85, 22, 14, 16, .15, 41, 0), "#fbf6ee", 1.4);   // a white scar (corpus albicans)
    for (i = 0; i < 30; i++) { var a5 = rnd(i + 70) * 6.28, rr5 = .72 + rnd(i + 90) * .16; out += '<circle cx="' + f(Math.cos(a5) * RX * rr5) + '" cy="' + f(Math.sin(a5) * RY * rr5) + '" r="2.6" fill="#f6e6c8" stroke="#b58b60" stroke-width=".8"/>'; }   // resting follicles
  }
  out += clipTo(OUT, hatchBand([[-RX * .6, RY * 1.02], [RX * .3, RY * 1.0], [RX * .95, RY * .3]], 30, .55));
  out += '<path d="' + CR(OUT, true) + '" fill="none" stroke="#fff" stroke-width="' + (pc ? 7 : 3) + '" opacity=".55" transform="scale(.985)"/>';
  return place(x, y, s, out); }

// ── one follicle up close: fluid, granulosa cells, the egg in its mound, the basement line, theca interna (the hormone cells,
//    spindle-shaped with lipid drops) and theca externa, a capillary with red cells. o.keys: insulin keys docking on the theca,
//    o.testo: testosterone leaving ──
function follicleZoom(x, y, s, o) { o = o || {}; var t = now(), out = "", R = 150;
  var TE = blob(0, 0, R + 70, R + 64, 40, .02, 2, 0), TI = blob(0, 0, R + 40, R + 36, 40, .02, 4, 0), GR = blob(0, 0, R, R, 40, .01, 6, 0), AN = blob(0, 0, R - 34, R - 36, 40, .02, 8, 0);
  out += solid(TE, "#e9b796", 2, 'pcv');
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.28; out += line([[Math.cos(a) * (R + 46), Math.sin(a) * (R + 42)], [Math.cos(a + .07) * (R + 66), Math.sin(a + .07) * (R + 60)]], "#c48a62", 1.1, ' opacity=".7"'); }
  out += shape(TI, o.theca ? "#f2a56a" : "#efbf95", 1.6);
  for (i = 0; i < 44; i++) { var b = i / 44 * 6.28, cx = Math.cos(b) * (R + 20), cy = Math.sin(b) * (R + 18);   // theca cells: spindle bodies, nucleus, lipid drops
    out += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="11" ry="5.5" transform="rotate(' + f(b * 57.3 + 90) + ' ' + f(cx) + ' ' + f(cy) + ')" fill="' + (o.theca ? "#f7c08b" : "#f3cfa8") + '" stroke="#a86a3e" stroke-width="1"/>' +
      '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="2.6" fill="#6d4a8a"/><circle cx="' + f(cx + 5 * Math.cos(b)) + '" cy="' + f(cy + 5 * Math.sin(b)) + '" r="1.5" fill="#fff6c8"/>'; }
  out += shape(GR, "#f3dfab", 1.8);
  out += '<path d="' + CR(GR, true) + '" fill="none" stroke="' + INK + '" stroke-width="3.2"/>';   // basement membrane
  for (i = 0; i < 120; i++) { var c2 = rnd(i) * 6.28, rr = R - 6 - rnd(i + 40) * 26, gx = Math.cos(c2) * rr, gy = Math.sin(c2) * rr;   // granulosa cells
    out += '<path d="' + CR(blob(gx, gy, 6, 5, 6, .2, i, c2), true) + '" fill="#f7e4b4" stroke="#c49d5a" stroke-width=".8"/><circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="1.8" fill="#6d4a8a"/>'; }
  out += shape(AN, FOL, 1.2) + '<path d="' + CR(AN, true) + '" fill="url(#pcs)"/>';
  for (i = 0; i < 14; i++) { var dx = -80 + rnd(i + 5) * 160, dy = -80 + rnd(i + 8) * 120 + alive(t, i, 4, .6); out += '<circle cx="' + f(dx) + '" cy="' + f(dy) + '" r="1.6" fill="#d8c48e"/>'; }
  // the egg on its mound (cumulus)
  var CU = blob(70, 60, 52, 46, 20, .1, 12, 0); out += shape(CU, "#f3dfab", 1.2);
  for (i = 0; i < 26; i++) { var e = i / 26 * 6.28; out += '<circle cx="' + f(70 + Math.cos(e) * 40) + '" cy="' + f(60 + Math.sin(e) * 36) + '" r="4.5" fill="#f7e4b4" stroke="#c49d5a" stroke-width=".8"/>'; }
  out += '<circle cx="70" cy="60" r="29" fill="#eef3f6" stroke="#7d8b96" stroke-width="5"/><circle cx="70" cy="60" r="25" fill="#fbf2e2" stroke="' + INK + '" stroke-width="1.2"/><circle cx="66" cy="56" r="9" fill="#d7c3e0" stroke="#6d4a8a" stroke-width="1.4"/><circle cx="64" cy="54" r="2.5" fill="#6d4a8a"/>';
  // a capillary in the theca with red cells flowing
  var CP = [[-R - 120, -170], [-R - 40, -140], [-R + 10, -R - 30], [-10, -R - 60], [90, -R - 56], [170, -R + 10]];
  out += line(CP, INK, 22) + line(CP, "#e7a59c", 18);
  var cs = sample(CP, 6); for (i = 0; i < 9; i++) { var u = ((i / 9 + t * .08) % 1), p = cs[Math.floor(u * (cs.length - 1))]; out += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="7" ry="5" fill="' + RED + '" stroke="' + REDD + '" stroke-width="1"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="3" ry="2" fill="' + REDD + '" opacity=".5"/>'; }
  if (o.keys) for (i = 0; i < 6; i++) { var kb = -2.6 + i * .32, kr = R + 52 + (1 - clamp(o.keys)) * 60; out += key(Math.cos(kb) * kr, Math.sin(kb) * kr, .32, kb * 57.3 + 180, { op: clamp(o.keys * 1.5) }); }
  if (o.testo) for (i = 0; i < 5; i++) { var tb2 = .5 + i * .5, tr = R + 90 + ((t * 30 + i * 40) % 90) * o.testo; out += testo(Math.cos(tb2) * tr, Math.sin(tb2) * tr, .55, i * 20, clamp(o.testo)); }
  return place(x, y, s, out); }

// ── skeletal muscle (after the OpenStax / Freepik layered diagrams): bone and tendon on the left, the muscle belly with its
//    sheath, the cut end showing fascicles in their sheaths, and bundles drawn out into single fibres with nuclei and stripes ──
function muscleBundle(x, y, s, o) { o = o || {}; var t = now(), out = "", br = alive(t, 2, 1, .7), sq = o.squeeze || 0;
  // bone end
  var BN = [[-330, -70], [-300, -96], [-262, -86], [-250, -40], [-262, 10], [-250, 60], [-280, 96], [-320, 84], [-338, 30], [-342, -20]];
  out += solid(BN, "#ebe2cc", 2.2, 'pcv'); for (var i = 0; i < 12; i++) out += '<circle cx="' + f(-325 + rnd(i) * 60) + '" cy="' + f(-70 + rnd(i + 3) * 140) + '" r="' + f(1.5 + rnd(i + 9) * 2) + '" fill="#cfc2a2"/>';
  out += clipTo(BN, hatchBand([[-260, -80], [-250, 20], [-270, 96]], 16, .6));
  // tendon fanning into the belly
  var TD = [[-258, -26], [-200, -30], [-150, -62], [-150, 62], [-200, 30], [-258, 26]]; out += solid(TD, TEND, 2, 'pcv');
  for (i = 0; i < 6; i++) out += line([[-256, -18 + i * 7], [-200, -22 + i * 9], [-152, -50 + i * 20]], TENDD, 1.1);
  // the belly: one fusiform muscle, slightly thicker when it squeezes
  var w = 1 + sq * .12, BELLY = [[-160, -64 * w], [-60, -104 * w], [60, -112 * w], [150, -100 * w], [190, -86 * w], [190, 86 * w], [150, 100 * w], [60, 112 * w], [-60, 104 * w], [-160, 64 * w]];
  out += solid(BELLY, MUSC, 2.4, 'pcv');
  for (i = 0; i < 16; i++) { var yy = -96 * w + i * 12.5 * w; out += clipTo(BELLY, line([[-170, yy * .6], [-40, yy * .98], [100, yy], [190, yy * .92]], MUSCD, 1.4, ' opacity=".55"') + line([[-170, yy * .6 + 4], [-40, yy * .98 + 4], [100, yy + 4], [190, yy * .92 + 4]], MUSCL, 1, ' opacity=".5"')); }
  out += clipTo(BELLY, hatchBand([[-150, 80], [0, 120 * w], [150, 110 * w], [190, 60]], 26, .6));
  out += '<path d="M-110 -70 Q0 -104 120 -94" stroke="#fff" stroke-width="8" fill="none" opacity=".25" stroke-linecap="round"/>';
  // the cut face: sheath (epimysium), fascicles with their sheaths (perimysium), fibres inside, vessels
  var FX = 190, FC = blob(FX, 0, 34, 98 * w, 34, .015, 2, 0);
  out += solid(FC, FASC, 2.2, 'pcs');
  var fas = [[0, -62], [-8, -22], [8, 18], [-4, 58], [14, -42], [12, 40], [-14, 0]];
  fas.forEach(function (q, k) { var P = blob(FX + q[0] * .9, q[1] * w, 13, 17, 12, .12, k * 7, 0); out += shape(P, "#d36e60", 1.3);
    for (var j = 0; j < 9; j++) out += '<circle cx="' + f(FX + q[0] * .9 + (rnd(k * 9 + j) - .5) * 18) + '" cy="' + f(q[1] * w + (rnd(k * 9 + j + 50) - .5) * 26) + '" r="2.6" fill="' + MUSCD + '" stroke="#e9b2a8" stroke-width=".6"/>'; });
  [[FX - 18, -84], [FX + 20, 80], [FX + 22, -10]].forEach(function (q, k) { out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1] * w) + '" r="5" fill="' + (k % 2 ? VEIN : RED) + '" stroke="' + INK + '" stroke-width="1.2"/>'; });
  // bundles drawn out: three fascicles leave the face and run right, one splits into fibres
  var pulls = [[-50, 285, -120], [10, 300, -20], [60, 280, 80]];
  pulls.forEach(function (p, k) { var cl = [[FX + 8, p[0] * w], [FX + 50, p[0] * w + (p[2] - p[0]) * .25], [p[1], p[2]]], tb = tubeOut(cl, function (u) { return 34 - 8 * u + 5 * Math.sin(u * 3.1); });
    out += solid(tb.out, MUSC, 1.8, 'pcv'); for (var j = 0; j < 5; j++) out += line([[FX + 12, p[0] * w - 12 + j * 6], [FX + 90, p[0] * w + (p[2] - p[0]) * .3 - 12 + j * 6], [p[1], p[2] - 12 + j * 6]], MUSCD, 1, ' opacity=".6"');
    var E = ellPts(p[1], p[2], 8, 15, 18); out += solid(E, "#d36e60", 1.6, 'pcs'); for (j = 0; j < 6; j++) out += '<circle cx="' + f(p[1] + (rnd(k * 6 + j) - .5) * 9) + '" cy="' + f(p[2] + (rnd(k * 6 + j + 7) - .5) * 20) + '" r="2" fill="' + MUSCD + '"/>'; });
  // one single fibre (a muscle cell) enlarged: stripes, nuclei on its surface, its membrane
  if (o.fiber !== false) {
    var FB = tubeOut([[150, 200], [220, 206], [300, 200]], function (u) { return 30 + 4 * Math.sin(u * 3.1); });
    out += solid(FB.out, "#d9786a", 2, 'pcv');
    for (i = 0; i < 30; i++) { var xx = 152 + i * 5; out += clipTo(FB.out, line([[xx, 175], [xx + 2, 230]], i % 2 ? "#b4544a" : "#efa497", 2.4)); }
    [[175, 192], [228, 212], [272, 192]].forEach(function (q) { out += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="8" ry="4" fill="#6a7fb0" stroke="' + INK + '" stroke-width="1"/>'; });
    out += line([[FX + 20, 98], [260, 180]], INK, 1.4, ' stroke-dasharray="4 4"');
  }
  return place(x, y, s, out); }

// ── a piece of the muscle cell's wall up close: blood above, the cell inside below. The lipid bilayer (heads and tails), the
//    insulin receptor (a lock: two arms over a keyhole, crossing the wall), GLUT4 sugar gates, and GLUT4 bubbles waiting inside.
//    o.state: "closed" (no key) · "open" (key turned, gates up, sugar flows in) · "stuck" (key won't turn, rust, gates stay in,
//    sugar piles up outside) · "move" (no key; the moving muscle lifts the gates itself). o.keys: extra keys crowding (0..1) ──
function membrane(x, y, s, o) { o = o || {}; var t = now(), out = "", st = o.state || "closed", W = 600, open = st === "open" || st === "move";
  out += '<rect x="-300" y="-330" width="600" height="300" fill="#f3d6cf"/><rect x="-300" y="30" width="600" height="300" fill="#f1ddc7"/>';
  out += T(-230, -296, "الدم", 24, RED, 800, "middle") + T(-160, 300, "جوه خلية العضلة", 24, OLIVE, 800, "middle");
  // red cells drifting in the blood
  for (var i = 0; i < 6; i++) { var rx = -260 + ((i * 110 + t * 18) % 560), ry = -270 + (i % 3) * 34; out += '<ellipse cx="' + f(rx) + '" cy="' + f(ry) + '" rx="20" ry="13" fill="' + RED + '" stroke="' + REDD + '" stroke-width="1.4"/><ellipse cx="' + f(rx) + '" cy="' + f(ry) + '" rx="9" ry="5" fill="' + REDD + '" opacity=".5"/>'; }
  // the bilayer: two rows of heads, tails meeting in the middle
  for (i = 0; i < 40; i++) { var hx = -295 + i * 15; if (Math.abs(hx + 150) < 44 || Math.abs(hx - 120) < 40) continue;
    out += line([[hx - 2, -18], [hx - 4, -2], [hx - 2, 10]], LIPIDD, 1.4) + line([[hx + 2, -18], [hx + 4, -4], [hx + 2, 8]], LIPIDD, 1.4);
    out += line([[hx - 2, 18], [hx - 4, 2], [hx - 2, -10]], LIPIDD, 1.4) + line([[hx + 2, 18], [hx + 4, 4], [hx + 2, -8]], LIPIDD, 1.4);
    out += '<circle cx="' + f(hx) + '" cy="-24" r="7" fill="' + LIPID + '" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(hx) + '" cy="24" r="7" fill="' + LIPID + '" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<circle cx="' + f(hx - 2) + '" cy="-26" r="2.2" fill="#fff" opacity=".7"/><circle cx="' + f(hx - 2) + '" cy="22" r="2.2" fill="#fff" opacity=".7"/>'; }
  // the insulin receptor = the lock, at x -150: two alpha arms outside forming the slot, beta parts through the wall, kinase feet inside
  var LX = -150, rust = st === "stuck";
  var arm = [[-40, -40], [-46, -96], [-30, -132], [-12, -136], [-8, -100], [-10, -40]];
  out += solid(arm.map(function (p) { return [LX + p[0], p[1]]; }), RECP, 2, 'pcv') + solid(arm.map(function (p) { return [LX - p[0], p[1]]; }), RECP, 2, 'pcv');
  out += solid([[LX - 34, -44], [LX + 34, -44], [LX + 30, 44], [LX - 30, 44]], RECPD, 2, 'pcv');
  out += solid([[LX - 32, 44], [LX - 10, 44], [LX - 12, 96], [LX - 36, 100]], RECP, 2, 'pcv') + solid([[LX + 32, 44], [LX + 10, 44], [LX + 12, 96], [LX + 36, 100]], RECP, 2, 'pcv');
  out += '<path d="M' + (LX - 7) + ' -96 a7 7 0 1 1 14 0 l4 26 h-22 z" fill="' + INK + '"/>';   // the keyhole between the arms
  if (rust) for (i = 0; i < 26; i++) out += '<circle cx="' + f(LX + (rnd(i) - .5) * 92) + '" cy="' + f(-130 + rnd(i + 30) * 170) + '" r="' + f(2 + rnd(i + 60) * 4) + '" fill="' + RUST + '" opacity=".75"/>';
  // the key: in the lock, turned (open), or stuck half way with a strain arc
  if (st === "open" || st === "stuck") { var turn = st === "open" ? 90 : 18 + Math.sin(t * 9) * 6; out += key(LX, -178, .95, -90, {});
    out += '<path d="M' + (LX - 40) + ' -230 A44 44 0 0 1 ' + (LX + 40) + ' -230" stroke="' + (st === "open" ? OLIVE : ORANGE) + '" stroke-width="4" fill="none"/><path d="M' + (LX + 40) + ' -230 l-12 -6 l2 12 z" fill="' + (st === "open" ? OLIVE : ORANGE) + '"/>'; }
  // signal from the lock to the gates (open) — a dashed relay inside
  if (st === "open") out += line([[LX + 20, 100], [LX + 80, 150], [70, 150]], OLIVE, 3, ' stroke-dasharray="7 6"');
  if (st === "move") { out += '<path d="M-70 260 l40 -46 h-26 l38 -54" stroke="' + ORANGE + '" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' + line([[120, 190], [120, 70]], ORANGE, 5, ' stroke-dasharray="10 7"') + '<path d="M108 76 L120 52 L132 76 Z" fill="' + ORANGE + '"/>'; }
  // GLUT4 gates: at x 120 in the wall when open, else waiting inside in bubbles
  function gate(gx, gy, k) { return solid([[gx - 26, gy - 40], [gx - 8, gy - 44], [gx - 8, gy + 44], [gx - 26, gy + 40]], GLUT, 1.8, 'pcv') + solid([[gx + 26, gy - 40], [gx + 8, gy - 44], [gx + 8, gy + 44], [gx + 26, gy + 40]], GLUT, 1.8, 'pcv') +
    line([[gx - 17, gy - 34], [gx - 17, gy + 34]], GLUTD, 1.4) + line([[gx + 17, gy - 34], [gx + 17, gy + 34]], GLUTD, 1.4); }
  if (open) out += gate(120, 0);
  var bubbles = open ? [[200, 190], [40, 240]] : [[120, 110], [210, 190], [40, 240]];
  bubbles.forEach(function (b, k) { out += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="46" fill="#f6e7c8" stroke="' + LIPIDD + '" stroke-width="6"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="46" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' + G('translate(' + b[0] + ' ' + b[1] + ') scale(.55)', gate(0, 0)); });
  if (!open) out += '<rect x="96" y="-34" width="48" height="68" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4"/>';
  // sugar: outside, crowding when the gates are shut; flowing through the gate when open
  var nOut = st === "stuck" || st === "closed" ? 16 : 7;
  for (i = 0; i < nOut; i++) { var gxo = -270 + rnd(i + 3) * 540, gyo = -230 + rnd(i + 7) * 170 + alive(t, i, 5, .7); if (Math.abs(gxo - LX) < 60 && gyo > -190) gxo += 120; out += glucose(gxo, gyo, 13, rnd(i) * 2); }
  if (open) for (i = 0; i < 5; i++) { var u = (t * .35 + i / 5) % 1; out += glucose(120 + Math.sin(u * 6) * 4, -120 + u * 300, 12, u * 3); }
  if (st === "move") out += T(0, -300 + 600, "", 1);
  return place(x, y, s, out); }

// ── the old door: wooden planks with grain, an iron rim lock with its keyhole, an old key turning (and not), rust ──
function oldDoor(x, y, s, o) { o = o || {}; var t = now(), out = "";
  out += '<rect x="-260" y="-320" width="520" height="640" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="-260" y="-320" width="520" height="640" fill="url(#pcv)"/>';
  for (var i = 0; i < 5; i++) { var px = -260 + i * 104; out += '<path d="M' + px + ' -320 V320" stroke="' + WOODD + '" stroke-width="3"/>';
    for (var j = 0; j < 9; j++) { var gx = px + 14 + j * 10 + rnd(i * 9 + j) * 6; out += line([[gx, -320], [gx + 4 + rnd(j) * 6, -150], [gx - 4, 0], [gx + 6, 170], [gx, 320]], j % 3 ? WOODD : WOODL, 1, ' opacity=".55"'); }
    out += '<ellipse cx="' + f(px + 50) + '" cy="' + f(-120 + rnd(i) * 300) + '" rx="10" ry="18" fill="none" stroke="' + WOODD + '" stroke-width="1.6" opacity=".7"/>'; }
  // the lock box
  out += '<rect x="-120" y="-90" width="240" height="180" rx="10" fill="' + IRON + '" stroke="' + INK + '" stroke-width="3"/><rect x="-120" y="-90" width="240" height="180" rx="10" fill="url(#pcv)"/>';
  [[-100, -70], [100, -70], [-100, 70], [100, 70]].forEach(function (p) { out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + IRONL + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + (p[0] - 5) + ' ' + p[1] + ' h10" stroke="' + INK + '" stroke-width="1.6"/>'; });
  for (i = 0; i < 40; i++) out += '<circle cx="' + f(-110 + rnd(i) * 220) + '" cy="' + f(-80 + rnd(i + 9) * 160) + '" r="' + f(2 + rnd(i + 20) * 5) + '" fill="' + RUST + '" opacity="' + f(.4 + rnd(i + 3) * .4) + '"/>';
  out += '<circle cx="0" cy="-10" r="30" fill="' + IRONL + '" stroke="' + INK + '" stroke-width="2"/><path d="M-8 -18 a8 8 0 1 1 16 0 l5 34 h-26 z" fill="#1a1612"/>';
  out += '<rect x="-150" y="120" width="40" height="80" rx="6" fill="' + IRON + '" stroke="' + INK + '" stroke-width="2"/>';   // the handle plate
  var wob = Math.sin(t * 8) * 8; out += key(0, -10, 1.0, -90 + wob, { color: "#b9a37a" });
  out += '<path d="M-70 -190 A80 80 0 0 1 70 -190" stroke="' + ORANGE + '" stroke-width="5" fill="none"/><path d="M70 -190 l-14 -10 l0 18 z" fill="' + ORANGE + '"/>';
  return place(x, y, s, out); }

// ── the pancreas (traced from Blausen 0699): lobulated head in the duodenal C, neck, body and tail; the main duct and its branches.
//    o.islet: a zoom circle on one islet of Langerhans (beta cells) · o.keys: keys (insulin) pouring out into a vessel (0..1, more = more keys) ──
var PANC_O = [[400, 1190], [450, 1250], [560, 1265], [680, 1250], [740, 1210], [790, 1130], [815, 1040], [800, 980], [760, 945], [830, 890], [900, 860], [1000, 835], [1090, 790], [1200, 740], [1300, 700], [1380, 690], [1450, 660], [1500, 620], [1535, 560], [1530, 480], [1500, 440], [1430, 435], [1350, 445], [1280, 440], [1210, 455], [1150, 480], [1080, 500], [1020, 520], [960, 540], [900, 560], [850, 575], [790, 590], [720, 600], [680, 615], [640, 625], [560, 660], [500, 700], [440, 760], [390, 800], [360, 860], [340, 940], [330, 1020], [340, 1080], [360, 1140]];
function pancreas(x, y, s, o) { o = o || {}; var t = now(), out = "";
  var P = PANC_O.map(function (p) { return [(p[0] - 930) * .5, (p[1] - 850) * .5]; });
  // the lobulated rim: push each point out a little with a seeded bump
  var dense = sample(P.concat([P[0]]), 4), Pb = dense.map(function (p, i) { var c = [0, 0]; var k = 1 + .018 * Math.sin(i * .55) + .008 * Math.sin(i * 1.3); return [p[0] * k, p[1] * k]; });
  // duodenum C round the head
  var DU = [[-250, -150], [-325, -140], [-375, -70], [-395, 30], [-375, 140], [-320, 210], [-230, 245], [-120, 240], [-20, 205], [60, 140], [140, 110]];
  var dt = tubeOut(DU, function (u) { return 70; });
  out += solid(dt.out, DUOD, 2.2, 'pcv'); out += line(dt.mid, "#f3c3c8", 14, ' opacity=".45"');
  for (var i = 0; i < 18; i++) { var q = sample(DU, 2)[i]; if (q) out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4" fill="' + DUODD + '" opacity=".35"/>'; }
  out += clipTo(dt.out, hatchBand(dt.right, 18, .5));
  out += solid(Pb, PANC, 2.4, 'pcv');
  // lobules: little rounded bumps all over
  var lob = ""; for (i = 0; i < 120; i++) { var lx = -280 + rnd(i) * 600, ly = -220 + rnd(i + 40) * 440, r = 9 + rnd(i + 80) * 9;
    lob += ('<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(r) + '" fill="' + PANCL + '" opacity=".55"/><path d="M' + f(lx - r) + ' ' + f(ly + r * .3) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(lx + r) + ' ' + f(ly + r * .3) + '" stroke="' + PANCD + '" stroke-width="1.3" fill="none" opacity=".75"/>'); }
  out += clipTo(Pb, lob);
  // the main duct from the tail to the papilla, with side branches
  var DC = [[290, -150], [200, -100], [100, -40], [0, 0], [-90, 20], [-160, 50], [-250, 50], [-300, 30]].map(function (p) { return [p[0], p[1] + 10]; });
  out += clipTo(Pb.concat([]), line(DC, PANCD, 9) + line(DC, "#fbe7ae", 5));
  for (i = 0; i < 12; i++) { var b = sample(DC, 3)[i * 2]; if (b) { var sg = i % 2 ? 1 : -1; out += clipTo(Pb, line([b, [b[0] + 18, b[1] + sg * 26], [b[0] + 10, b[1] + sg * 44]], PANCD, 5) + line([b, [b[0] + 18, b[1] + sg * 26], [b[0] + 10, b[1] + sg * 44]], "#fbe7ae", 2.4)); } }
  out += clipTo(Pb, hatchBand([[-250, 180], [-120, 210], [40, 30], [200, -30], [300, -80]], 34, .55));
  // splenic vessels along the top
  out += line([[-60, -150], [60, -140], [180, -175], [310, -225]], RED, 7) + line([[-60, -150], [60, -140], [180, -175], [310, -225]], "#e07a6c", 2.4);
  if (o.keys) { var n = Math.round(4 + o.keys * 14); for (i = 0; i < n; i++) { var u = (t * .25 + i / n) % 1; out += key(60 + rnd(i + 2) * 320, -180 - u * 230 - rnd(i + 5) * 40, .6, -30 + rnd(i) * 60, { op: u < .1 ? u * 10 : 1 }); } }
  if (o.islet) { var IX = o.islet[0], IY = o.islet[1];
    out += line([[IX + 90, IY + 110], [20, -90]], INK, 1.6, ' stroke-dasharray="6 5"') + line([[IX + 130, IY + 50], [120, -120]], INK, 1.6, ' stroke-dasharray="6 5"');
    out += '<circle cx="' + IX + '" cy="' + IY + '" r="140" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>';
    var inner = "";
    for (i = 0; i < 26; i++) { var aa = rnd(i) * 6.28, rr = 70 + rnd(i + 9) * 70, ax = IX + Math.cos(aa) * rr, ay = IY + Math.sin(aa) * rr;   // acini: grape-like clusters
      inner += solid(blob(ax, ay, 22, 20, 10, .12, i, 0), "#f2c26a", 1.2, 'pcs') + '<circle cx="' + f(ax) + '" cy="' + f(ay) + '" r="4" fill="' + PANCD + '"/>'; }
    var IS = blob(IX, IY, 62, 56, 24, .06, 4, 0); inner += solid(IS, "#f7e8c8", 2, 'pcv');
    for (i = 0; i < 34; i++) { var ia = rnd(i + 3) * 6.28, ir = rnd(i + 5) * 50; inner += '<circle cx="' + f(IX + Math.cos(ia) * ir) + '" cy="' + f(IY + Math.sin(ia) * ir * .9) + '" r="7" fill="' + (i % 5 ? "#9fc0dd" : "#e6b3a7") + '" stroke="#4a6f8a" stroke-width="1"/><circle cx="' + f(IX + Math.cos(ia) * ir) + '" cy="' + f(IY + Math.sin(ia) * ir * .9) + '" r="2.2" fill="#3a4f80"/>'; }
    inner += line([[IX - 140, IY + 70], [IX - 40, IY + 64], [IX + 40, IY + 76], [IX + 140, IY + 60]], RED, 12) + line([[IX - 140, IY + 70], [IX - 40, IY + 64], [IX + 40, IY + 76], [IX + 140, IY + 60]], "#e07a6c", 7);
    var id = "pci" + (++CID); out += '<clipPath id="' + id + '"><circle cx="' + IX + '" cy="' + IY + '" r="138"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + IX + '" cy="' + IY + '" r="140" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'; }
  return place(x, y, s, out); }

// ── a blood vessel cut along its length: wall layers, red cells, sugar rising after a meal (o.sugar 0..1) ──
function vessel(x, y, s, o) { o = o || {}; var t = now(), out = "", n = Math.round(4 + (o.sugar || 0) * 20);
  out += '<rect x="-300" y="-120" width="600" height="240" fill="#e7a59c"/>';
  out += '<rect x="-300" y="-150" width="600" height="34" fill="#c9675c" stroke="' + INK + '" stroke-width="2"/><rect x="-300" y="116" width="600" height="34" fill="#c9675c" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="-300" y="-122" width="600" height="8" fill="#f3d1c8"/><rect x="-300" y="114" width="600" height="8" fill="#f3d1c8"/>';
  for (var i = 0; i < 30; i++) out += line([[-300 + i * 20, -148], [-290 + i * 20, -118]], "#a84e44", 1.2, ' opacity=".6"') + line([[-300 + i * 20, 118], [-290 + i * 20, 148]], "#a84e44", 1.2, ' opacity=".6"');
  for (i = 0; i < 12; i++) { var rx = -320 + ((i * 60 + t * 50) % 640), ry = -80 + rnd(i) * 160; out += '<g transform="rotate(' + f(rnd(i) * 60 - 30) + ' ' + f(rx) + ' ' + f(ry) + ')"><ellipse cx="' + f(rx) + '" cy="' + f(ry) + '" rx="26" ry="16" fill="' + RED + '" stroke="' + REDD + '" stroke-width="1.6"/><ellipse cx="' + f(rx) + '" cy="' + f(ry) + '" rx="12" ry="6" fill="' + REDD + '" opacity=".5"/><ellipse cx="' + f(rx - 8) + '" cy="' + f(ry - 6) + '" rx="6" ry="3" fill="#fff" opacity=".35"/></g>'; }
  for (i = 0; i < n; i++) { var gx = -300 + ((i * 47 + t * 40) % 600), gy = -90 + rnd(i + 30) * 180; out += glucose(gx, gy, 14, rnd(i) * 3); }
  out += '<rect x="-300" y="-150" width="600" height="300" fill="url(#pcv)" opacity=".6"/>';
  return place(x, y, s, out); }

// ── an Egyptian loaf (aish baladi): puffed round, bran-flecked crust, a dusting of bran, a torn edge showing the pocket ──
function loaf(x, y, s) { var out = "", L = blob(0, 0, 140, 64, 30, .025, 4, 0);
  out += '<path d="' + CR(blob(0, 14, 140, 60, 30, .025, 4, 0), true) + '" fill="#b98446" stroke="' + INK + '" stroke-width="2.2"/>';   // the bottom crust's rim
  out += '<ellipse cx="6" cy="84" rx="140" ry="12" fill="' + INK + '" opacity=".15"/>';
  out += solid(L, "#d8a865", 2.2, 'pcv');
  out += '<path d="' + CR(blob(-14, -10, 92, 36, 20, .06, 9, 0), true) + '" fill="#efcb94" opacity=".75"/><path d="M-120 -6 Q-40 -50 90 -30" stroke="#fff3dc" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>';
  for (var i = 0; i < 70; i++) out += '<ellipse cx="' + f(-100 + rnd(i) * 200) + '" cy="' + f(-80 + rnd(i + 3) * 160) + '" rx="2.4" ry="1.2" transform="rotate(' + f(rnd(i + 5) * 180) + ')" fill="#8a5a2c" opacity=".7"/>';
  for (i = 0; i < 8; i++) out += '<ellipse cx="' + f(-60 + rnd(i + 30) * 120) + '" cy="' + f(-50 + rnd(i + 40) * 100) + '" rx="' + f(8 + rnd(i) * 8) + '" ry="5" fill="#9b6a35" opacity=".45"/>';
  out += clipTo(L, hatchBand([[-80, 100], [40, 110], [120, 40]], 26, .5));
  return place(x, y, s, out); }

// ── a wall calendar: spiral rings, month grid, period days marked in red and then missing (o.missing) ──
function calendar(x, y, s, o) { o = o || {}; var out = "";
  out += '<rect x="-164" y="-144" width="340" height="340" fill="' + INK + '" opacity=".12"/><rect x="-170" y="-150" width="340" height="340" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-170" y="-150" width="340" height="340" fill="url(#pcs)"/><rect x="-170" y="-150" width="340" height="340" fill="#000" filter="url(#pcsol)"/><path d="M110 190 L170 130 L170 190 Z" fill="#e3dccb" stroke="' + INK + '" stroke-width="1.6"/>' + '<rect x="-170" y="-150" width="340" height="70" fill="#bd552f" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 9; i++) out += '<rect x="' + (-150 + i * 37) + '" y="-166" width="9" height="30" rx="4" fill="#9aa1a8" stroke="' + INK + '" stroke-width="1.6"/>';
  out += T(0, -102, o.title || "الشهر ده", 28, "#fff", 800);
  for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) { var cx = 145 - c * 46, cy = -54 + r * 48, n = r * 7 + c + 1; if (n > 30) continue;
    out += '<rect x="' + (cx - 20) + '" y="' + (cy - 20) + '" width="40" height="42" fill="none" stroke="#d8d1c2" stroke-width="1.2"/>' + T(cx, cy + 8, n, 15, "#6d6a64", 700);
    var mark = (o.days || []).indexOf(n) >= 0; if (mark) out += '<path d="M' + cx + ' ' + (cy - 14) + ' q10 14 0 22 q-10 -8 0 -22" fill="' + RED + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  if (o.missing) out += '<circle cx="' + (145 - 3 * 46) + '" cy="' + (-54 + 2 * 48) + '" r="34" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="6 5"/>' + T(145 - 3 * 46, -54 + 2 * 48 + 76, "فين؟", 26, ORANGE, 800);
  return place(x, y, s, out); }

// ── skin up close (cheek/jaw): pores, an inflamed spot with its white head, two coarse dark hairs from their follicles ──
function skinPatch(x, y, s, o) { o = o || {}; var out = "";
  out += solid([[-200, -140], [200, -140], [200, 140], [-200, 140]], "#e9b896", 2, 'pcv');
  for (var i = 0; i < 90; i++) out += '<circle cx="' + f(-190 + rnd(i) * 380) + '" cy="' + f(-130 + rnd(i + 8) * 260) + '" r="1.4" fill="#b98466" opacity=".7"/>';
  for (i = 0; i < 12; i++) out += line([[-200, -130 + i * 24], [-60, -120 + i * 24 + rnd(i) * 8], [200, -126 + i * 24]], "#d49a7a", 1, ' opacity=".35"');
  if (o.acne !== false) [[-90, -20, 26], [40, 50, 18], [110, -60, 14]].forEach(function (a) {
    out += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + f(a[2] * 1.9) + '" fill="#d77a6c" opacity=".45"/><circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + a[2] + '" fill="#cf6253" stroke="#9a3b30" stroke-width="1.6"/>' +
      '<circle cx="' + a[0] + '" cy="' + f(a[1] - 2) + '" r="' + f(a[2] * .38) + '" fill="#fbf1d8" stroke="#c9b27a" stroke-width="1"/><circle cx="' + f(a[0] - a[2] * .4) + '" cy="' + f(a[1] - a[2] * .45) + '" r="' + f(a[2] * .2) + '" fill="#fff" opacity=".8"/>'; });
  if (o.hair !== false) [[-150, 90, -1.1], [-20, 100, -1.45], [150, 80, -1.9], [70, 110, -1.3]].forEach(function (h) {
    var hp = hairPath(h[0], h[1], h[2], 110, 4.2, .5); out += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="5" fill="#8a5a44"/><path d="' + hp.d + '" fill="#241812"/>'; });
  return place(x, y, s, out); }
// a hair (tapered, bending) — kept from «مكبس الرموش»
function hairPath(x, y, a0, L, w, bend) { var N = 14, pts = [], a = a0, px = x, py = y, i;
  for (i = 0; i <= N; i++) { pts.push([px, py]); a += bend / N; px += Math.cos(a) * L / N; py += Math.sin(a) * L / N; }
  var lft = [], rgt = []; for (i = 0; i <= N; i++) { var p = pts[i], q = pts[Math.min(N, i + 1)], r = pts[Math.max(0, i - 1)], aa = Math.atan2(q[1] - r[1], q[0] - r[0]), ww = w * Math.pow(1 - i / N, .75) / 2 + .15;
    lft.push([p[0] - Math.sin(aa) * ww, p[1] + Math.cos(aa) * ww]); rgt.push([p[0] + Math.sin(aa) * ww, p[1] - Math.cos(aa) * ww]); }
  return { d: CR(lft.concat(rgt.reverse()), true, .6) }; }

// ── a bathroom scale (seen from the front-top): glass top, the two foot pads, the screen with the weight ──
function scale(x, y, s, o) { o = o || {}; var out = "";
  out += '<ellipse cx="0" cy="120" rx="170" ry="16" fill="' + INK + '" opacity=".16"/>';
  out += solid([[-160, -110], [160, -110], [170, 110], [-170, 110]], "#dfe4e8", 2.6, 'pcv') + '<rect x="-146" y="-96" width="292" height="192" rx="14" fill="#c9d1d7" stroke="' + INK + '" stroke-width="1.6" opacity=".6"/>';
  out += '<rect x="-74" y="-84" width="148" height="56" rx="8" fill="#1d2a2a" stroke="' + INK + '" stroke-width="2"/>' + '<text x="0" y="-44" text-anchor="middle" style="font:700 34px \'Noto Serif\';fill:#7fe0b0">' + (o.kg || "68.0") + '</text>';
  [[-60, 40], [60, 40]].forEach(function (p) { out += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="40" ry="50" fill="#b7c0c7" stroke="' + INK + '" stroke-width="1.4"/>'; for (var i = 0; i < 6; i++) out += line([[p[0] - 26, p[1] - 30 + i * 12], [p[0] + 26, p[1] - 30 + i * 12]], "#98a2aa", 1.4); });
  out += '<path d="M-150 -100 L-60 -100 L-150 20 Z" fill="#fff" opacity=".25"/>';
  return place(x, y, s, out); }

function alive(t, seed, amp, speed) { return amp * Math.sin(t * (speed || 1) * 2 + seed * 1.7); }
return { DEFS: DEFS, uterusFront: uterusFront, ovaryOut: ovaryOut, ovaryCut: ovaryCut, follicleZoom: follicleZoom, muscleBundle: muscleBundle,
  membrane: membrane, oldDoor: oldDoor, pancreas: pancreas, vessel: vessel, loaf: loaf, calendar: calendar, skinPatch: skinPatch, scale: scale,
  key: key, glucose: glucose, testo: testo, fimbriae: fimbriae,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, blob: blob, ellPts: ellPts, T: T,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED } };
})();
