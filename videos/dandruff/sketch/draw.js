/* «القشرة» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes
   from reference pictures (refs/SOURCES.md): Malassezia from SEM and light micrographs (round-oval yeast, broad-based
   bud at one pole, collar), a dandruff flake from an SEM (a clump of overlapping polygonal corneocytes), the scalp in
   section (stratum corneum, granular, spinous and basal layers on rete ridges, papillary dermis with capillary loops,
   follicles with root sheaths, bulb and papilla, sebaceous glands in lobules with their duct, arrector pili).
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var DD = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="ddh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="ddhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="ddv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="dds" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="ddin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="ddmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="ddmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="ddpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="ddcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="ddiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="ddscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="ddskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="ddfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="ddlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="ddglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="ddsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="ddfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="ddsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="ddblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "ddc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "ddc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#ddh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'ddv') + ')" stroke="none"/>' + (id === 'ddin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ddsol)"/>'); }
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

// ── one hair: a tapered body from the root along a bending centreline (angle a0, length L, bend per unit length) ──
function hairPath(x, y, a0, L, w, bend, blunt) {
  var N = 14, pts = [], a = a0, px = x, py = y, i, b0 = 0;
  if (bend && bend.length) { b0 = bend[1]; bend = bend[0]; }
  for (i = 0; i <= N; i++) { pts.push([px, py]); if (i / N >= b0) a += bend / N / (1 - b0); px += Math.cos(a) * L / N; py += Math.sin(a) * L / N; }
  var lft = [], rgt = [];
  for (i = 0; i <= N; i++) { var p = pts[i], q = pts[Math.min(N, i + 1)], r = pts[Math.max(0, i - 1)], aa = Math.atan2(q[1] - r[1], q[0] - r[0]);
    var ww = w * (blunt ? (1 - .45 * i / N) : Math.pow(1 - i / N, .75)) / 2 + .15; lft.push([p[0] - Math.sin(aa) * ww, p[1] + Math.cos(aa) * ww]); rgt.push([p[0] + Math.sin(aa) * ww, p[1] - Math.cos(aa) * ww]); }
  return { d: CR(lft.concat(rgt.reverse()), true, .6), tip: pts[N], mid: pts[N >> 1], pts: pts };
}
function lashSvg(x, y, a0, L, w, bend, col, blunt, coat) {
  var h = hairPath(x, y, a0, L, w * (coat ? 1.9 : 1), bend, blunt);
  var s = '<path d="' + h.d + '" fill="' + (col || LASH) + '"/>';
  if (!coat) { var hl = hairPath(x, y, a0, L * .8, w * .25, bend && bend.length ? [bend[0] * .8, bend[1] * 1.25] : bend * .8); s += '<path d="' + hl.d + '" fill="' + LASHL + '" opacity=".55" transform="translate(' + f(-Math.sin(a0) * w * .18) + ' ' + f(Math.cos(a0) * w * .18) + ')"/>'; }
  else { for (var k = 1; k < 4; k++) { var p = h.pts[Math.round(k * 14 / 4)]; s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(w * 1.5) + '" ry="' + f(w * 1.1) + '" fill="#120d0a"/>'; } s += '<path d="' + hairPath(x, y, a0, L * .7, w * .5, bend && bend.length ? [bend[0], bend[1] * 1.4] : bend).d + '" fill="#5b5660" opacity=".5"/>'; }
  if (blunt) { var t = h.tip; s += '<circle cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" r="' + f(w * .42) + '" fill="' + ORANGE + '" opacity=".85"/>'; }
  return s;
}

// ── colours of this episode ──
var DERM = "#eaa792", DERMD = "#cf7f6c", EPI = "#f2c9ae", EPID = "#dca387", CORN = "#f7e8d4", CORND = "#d9c2a4",
    BASAL = "#e5a98c", NUC = "#7a4a5a", SEB = "#efd27a", SEBD = "#c9a645", SEBL = "#fbecb4", YST = "#cdbb73", YSTD = "#8f7f3c", YSTL = "#ece0a6",
    HAIR = "#2f2119", HAIRL = "#5a4434", SHEATH = "#efcfb6", SHEATHD = "#cfa287", CAP = "#c2463c", CAPD = "#8f2c25", VEIN = "#6f7fa6",
    FLK = "#f6f1e7", FLKD = "#cfc6b5", ACID = "#e07a2e", FOAM = "#fbfbf8", FOAMD = "#b9c7d3", MUS = "#c7685a";
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); }).join(""); }
function box(x0, y0, x1, y1, fill, rx, sw, id) { var a = '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(x1 - x0) + '" height="' + f(y1 - y0) + '" rx="' + (rx || 0) + '"';
  return a + ' fill="' + fill + '"/>' + a + ' fill="url(#' + (id || 'dds') + ')"/>' + a + ' fill="#000" filter="url(#ddsol)"/>' + a + ' fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function alive(i, amp, sp) { return Math.sin(now() * (sp || 1.3) + i * 1.7) * (amp || 1); }
function ell(cx, cy, rx, ry, n, rot) { var out = [], r = (rot || 0) * Math.PI / 180; for (var i = 0; i < (n || 14); i++) { var a = i / (n || 14) * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; out.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]); } return out; }
function blob(cx, cy, r, seed, n, wob) { var out = []; n = n || 11; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + (rnd(seed + i * 3.3) - .5) * (wob || .35)); out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .9]); } return out; }
function hair(x, y, a, L, w, bend, col) { var h = hairPath(x, y, a, L, w, bend); return '<path d="' + h.d + '" fill="' + (col || HAIR) + '"/>' + '<path d="' + hairPath(x + 1, y, a, L * .85, w * .28, bend).d + '" fill="' + HAIRL + '" opacity=".6"/>'; }

// ════════ 1. MALASSEZIA: one yeast cell (after the SEM and the light micrograph): an oval mother cell with a thick wall,
//  a broad-based bud at one pole with its collar, a nucleus, a vacuole and lipid droplets inside, a wet shine.
//  bud 0..1 (size of the bud), o.fade 0..1 (killed by the shampoo: paler, shrunk, wall broken), o.glow (orange = acid) ══
function yeast(x, y, s, rot, o) {
  o = o || {}; var b = o.bud == null ? .7 : o.bud, fd = o.fade || 0, out = "", sh = 1 - fd * .25;
  var M = ell(0, 0, 19, 14.5, 16), B = ell(17 + 8 * b, -1, 3 + 8 * b, 3 + 7 * b, 12);
  if (o.glow) out += '<ellipse cx="4" cy="2" rx="34" ry="26" fill="' + ACID + '" opacity="' + (.22 * o.glow) + '" filter="url(#ddsoft)"/>';
  out += '<ellipse cx="3" cy="15" rx="22" ry="4" fill="#2a2016" opacity=".16"/>';
  if (b > .05) out += solid(B, fd ? "#ddd3ad" : YST, 1.6, 'dds');
  out += solid(M, fd ? "#ddd3ad" : YST, 1.8);
  // the collar where the bud sits (a ring of wall), the bud scar
  if (b > .05) out += line([[15, -9], [18, 0], [15, 9]], YSTD, 2.2) + line([[17.5, -7], [20, 0], [17.5, 7]], YSTD, 1, ' opacity=".6"');
  out += '<ellipse cx="-14" cy="5" rx="3.2" ry="2" fill="none" stroke="' + YSTD + '" stroke-width="1.1" opacity=".7"/>';
  // the wall's inner line, the vacuole, the nucleus with nucleolus, lipid droplets with catch-lights
  out += '<path d="' + CR(ell(0, 0, 15.5, 11.2, 14), true) + '" fill="none" stroke="' + YSTD + '" stroke-width="1" opacity=".55"/>';
  out += '<ellipse cx="-4" cy="2" rx="7" ry="5.5" fill="' + YSTL + '" stroke="' + YSTD + '" stroke-width=".9" opacity=".9"/>';
  out += '<circle cx="5" cy="-3" r="4.2" fill="#8a6d3a" stroke="' + INK + '" stroke-width=".9"/><circle cx="6" cy="-4" r="1.4" fill="#4d3a1c"/>';
  [[-10, -5, 2.2], [-2, 8, 1.8], [9, 6, 2]].forEach(function (p) { out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + SEBL + '" stroke="' + SEBD + '" stroke-width=".7"/><circle cx="' + (p[0] - .6) + '" cy="' + (p[1] - .7) + '" r=".7" fill="#fff"/>'; });
  out += '<ellipse cx="-8" cy="-7" rx="6" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-20 -8 -7)"/>';
  if (fd > .3) out += line([[-6, -14], [-2, -8], [-6, -3]], INK, 1.4) + line([[8, 12], [4, 7]], INK, 1.2);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s * sh) + ')', out, 1 - fd * .45);
}

// ════════ 2. THE MICROSCOPE VIEW (a lens): a cluster of Malassezia as in the micrographs, budding at one pole,
//  with sebum droplets; o.eat 0..1 draws the oil droplets into the cells ══
function yeastLens(x, y, r, o) {
  o = o || {}; var out = "", t = now(), id = "ddl" + (++CID);
  out += '<circle cx="0" cy="0" r="' + (r + 10) + '" fill="#3a3f46" stroke="' + INK + '" stroke-width="3"/><circle cx="0" cy="0" r="' + (r + 4) + '" fill="url(#ddmet)" stroke="' + INK + '" stroke-width="1.5"/>';
  out += '<clipPath id="' + id + '"><circle cx="0" cy="0" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#f1e7dc"/>';
  out += '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="url(#ddv)" opacity=".5"/>';
  // oil droplets drifting toward the cells
  for (var i = 0; i < 14; i++) { var a = rnd(i * 5.1) * 6.28, d = r * (.55 + .4 * rnd(i * 2.3)) * (1 - .55 * (o.eat || 0) * ((t * .25 + rnd(i)) % 1)), rr = 4 + rnd(i * 9) * 7;
    out += '<circle cx="' + f(Math.cos(a) * d) + '" cy="' + f(Math.sin(a) * d) + '" r="' + f(rr) + '" fill="' + SEB + '" stroke="' + SEBD + '" stroke-width="1.2" opacity=".9"/><circle cx="' + f(Math.cos(a) * d - rr * .3) + '" cy="' + f(Math.sin(a) * d - rr * .3) + '" r="' + f(rr * .3) + '" fill="#fff" opacity=".8"/>'; }
  var C = [[-60, -70, 2.3, 20, .9], [30, -90, 2.0, -35, .4], [95, -20, 2.2, 80, .8], [-110, 20, 2.1, 150, .3], [-20, 10, 2.6, -10, 1], [70, 70, 2.2, 200, .6], [-60, 100, 2.0, 60, .5], [130, 80, 1.7, -60, .2], [-130, -60, 1.6, 30, .7]];
  C.forEach(function (c, i) { out += yeast(c[0] + alive(i, 1.5, .8), c[1] + alive(i + 3, 1.5, .7), c[2], c[3] + alive(i, 3, .5), { bud: c[4], glow: o.acid }); });
  out += '</g><circle cx="0" cy="0" r="' + r + '" fill="url(#ddin)"/><path d="M' + (-r * .6) + ' ' + (-r * .72) + ' A' + r + ' ' + r + ' 0 0 1 ' + (r * .55) + ' ' + (-r * .78) + '" stroke="#fff" stroke-width="6" fill="none" opacity=".35"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}

// ════════ 3. A DANDRUFF FLAKE (after the SEM): a clump of flat polygonal corneocytes overlapping like shingles, edges lifting ══
function flake(x, y, s, rot, seed) {
  seed = seed || 1; var out = "", P = blob(0, 0, 30, seed, 12, .45);
  out += '<path d="' + CR(P.map(function (p) { return [p[0] + 3, p[1] + 5]; }), true) + '" fill="#2a2016" opacity=".18"/>';
  out += solid(P, FLK, 1.6);
  for (var i = 0; i < 7; i++) { var cx = (rnd(seed * 7 + i) - .5) * 34, cy = (rnd(seed * 3 + i * 2) - .5) * 28, Q = blob(cx, cy, 9 + rnd(i + seed) * 6, seed + i * 11, 6, .3);
    out += '<path d="' + CR(Q, true, .3) + '" fill="' + (i % 2 ? "#fbf8f2" : "#efe8db") + '" stroke="' + FLKD + '" stroke-width="1" opacity=".95"/>'; }
  out += line([P[2], [P[2][0] - 4, P[2][1] + 6]], FLKD, 1) + '<ellipse cx="-8" cy="-9" rx="10" ry="4" fill="#fff" opacity=".7"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out);
}
function speck(x, y, r, seed) { var P = blob(x, y, r, seed, 7, .5); return '<path d="' + CR(P, true, .4) + '" fill="' + FLK + '" stroke="#8d8576" stroke-width=".8"/>'; }

// ════════ 4. THE SCALP IN SECTION (after the hair-follicle and skin-layer diagrams). Local box -330..330 × -420..420,
//  the skin surface near y = -110.
//  o.oil 0..1 sebum film + droplets rising · o.fungus 0..1 how many yeast cells · o.acid 0..1 oleic acid seeping in
//  o.irritate 0..1 redness, swollen capillaries, heat arcs · o.turn 0..1 fast turnover (thicker corneum, cells rising)
//  o.flakes 0..1 clumps lifting off · o.foam 0..1 shampoo foam · o.anti 0..1 the fungus fading under it · o.ring 0..1 ═══
var FOL = [[-205, 11], [5, 9], [210, 12]];   // follicle mouth x, slant (deg)
function SURF(x) { return -110 + 5 * Math.sin(x / 62) + 2.5 * Math.sin(x / 21 + 1); }
function scalpCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = 340, Y1 = 430, irr = o.irritate || 0, turn = o.turn || 0, i, j, k;
  var ct = 22 + 26 * turn;                                   // corneum thickness
  function J(xx) { return SURF(xx) + ct + 74 + 16 * Math.sin(xx / 34 + .6); }   // dermo-epidermal junction with rete ridges
  var top = [], cb = [], jn = [];
  for (var xx = -W; xx <= W; xx += 12) { top.push([xx, SURF(xx)]); cb.push([xx, SURF(xx) + ct]); jn.push([xx, J(xx)]); }
  var derm = jn.concat([[W, Y1], [-W, Y1]]), epi = cb.concat(jn.slice().reverse()), corn = top.concat(cb.slice().reverse());
  // ── dermis: collagen bundles, a deep artery and vein, capillary loops up into each papilla
  out += shape(derm, irr ? mix(DERM, "#e2796a", irr * .7) : DERM, 0) + '<path d="' + CR(derm, true) + '" fill="url(#ddv)" opacity=".6"/>';
  var fib = ""; for (i = 0; i < 70; i++) { var fx = -W + rnd(i * 3.7) * 2 * W, fy = J(fx) + 30 + rnd(i * 5.3) * 330, L = 40 + rnd(i) * 70;
    fib += line([[fx, fy], [fx + L * .33, fy - 6], [fx + L * .66, fy + 5], [fx + L, fy - 2]], i % 3 ? "#f6cdbd" : DERMD, i % 3 ? 3 : 1.4, ' opacity=".75"'); }
  out += clipTo(derm, fib);
  out += clipTo(derm, line([[-W, 360], [-150, 352], [0, 366], [150, 356], [W, 364]], CAPD, 18) + line([[-W, 360], [-150, 352], [0, 366], [150, 356], [W, 364]], CAP, 13) + line([[-W, 357], [-150, 349], [0, 363], [150, 353], [W, 361]], "#e8857a", 4, ' opacity=".7"') +
    line([[-W, 392], [-140, 398], [10, 386], [160, 396], [W, 390]], "#4f5c80", 16) + line([[-W, 392], [-140, 398], [10, 386], [160, 396], [W, 390]], VEIN, 11));
  var caps = ""; for (xx = -W + 20; xx < W; xx += 2 * Math.PI * 34 / 1) { }
  for (i = -4; i <= 4; i++) { var px = (Math.PI / 2 - .6) * 34 + i * 2 * Math.PI * 34, py = J(px), dw = 1 + irr * 1.2;
    if (px < -W + 10 || px > W - 10) continue;
    caps += line([[px - 9, py + 70], [px - 7, py + 12], [px, py + 4], [px + 7, py + 12], [px + 9, py + 70]], CAPD, 4.5 * dw) + line([[px - 9, py + 70], [px - 7, py + 12], [px, py + 4], [px + 7, py + 12], [px + 9, py + 70]], irr ? "#d9473b" : CAP, 2.6 * dw); }
  out += clipTo(derm, caps);
  // ── follicles: outer and inner root sheath, the shaft inside, bulb and papilla at the bottom; sebaceous gland on one
  //    side (lobules of oil cells) with its duct into the canal; the arrector pili muscle to the junction
  var fol = "", shafts = "", oilUp = "";
  FOL.forEach(function (F, n) {
    var a = (90 + F[1]) * Math.PI / 180, x0 = F[0], y0 = SURF(x0), Ld = 370, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    function P(d, off) { return [x0 + dx * d + nx * off, y0 + dy * d + ny * off]; }
    // sebaceous gland on the left side, at depth 70..150
    var gd = 110, gc = P(gd, -48), lob = "";
    [[0, 0, 26], [-22, -20, 18], [-24, 18, 19], [4, 30, 17], [6, -30, 17]].forEach(function (q, m) { var c = [gc[0] + q[0], gc[1] + q[1]], L = blob(c[0], c[1], q[2], n * 10 + m, 10, .15);
      lob += solid(L, SEB, 1.6, 'dds'); for (var c2 = 0; c2 < 6; c2++) { var aa = c2 / 6 * 6.28 + m, rr = q[2] * .55; lob += '<circle cx="' + f(c[0] + Math.cos(aa) * rr) + '" cy="' + f(c[1] + Math.sin(aa) * rr) + '" r="2.6" fill="' + SEBL + '" stroke="' + SEBD + '" stroke-width=".7"/>'; }
      lob += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="3" fill="' + SEBD + '" opacity=".6"/>'; });
    fol += line([gc, P(gd - 30, -18), P(gd - 52, -10)], SEBD, 9) + line([gc, P(gd - 30, -18), P(gd - 52, -10)], SEB, 5) + lob;
    // arrector pili
    var ap = [P(185, -16), P(160, -62), P(95, -86)]; fol += line(ap, "#9e4a40", 10, ' opacity=".9"') + line(ap, MUS, 6.5) + line(ap.map(function (q) { return [q[0] - 1.5, q[1] - 1.5]; }), "#e39a8e", 1.5, ' opacity=".7"');
    // sheath and canal
    var shL = [], shR = []; for (k = 0; k <= 10; k++) { var d = k / 10 * Ld, w = 17 + (k > 8 ? (k - 8) * 9 : 0); shL.push(P(d, -w)); shR.push(P(d, w)); }
    var sheath = shL.concat(shR.reverse());
    fol += solid(sheath, SHEATH, 1.8, 'dds') + line([P(4, -8), P(Ld - 30, -8)], SHEATHD, 1.4) + line([P(4, 8), P(Ld - 30, 8)], SHEATHD, 1.4);
    // bulb (onion shape) and papilla with a capillary
    var bc = P(Ld + 6, 0), bulb = blob(bc[0], bc[1], 34, n * 7 + 3, 12, .08);
    fol += solid(bulb, "#d9a07c", 2) + solid(ell(bc[0], bc[1] + 14, 15, 18, 12, F[1]), "#e46f66", 1.6) + line([[bc[0] - 4, bc[1] + 30], [bc[0], bc[1] + 6], [bc[0] + 5, bc[1] + 30]], CAPD, 2.4);
    for (k = 0; k < 9; k++) { var aa2 = Math.PI * (1.05 + k * .1); fol += '<circle cx="' + f(bc[0] + Math.cos(aa2) * 24) + '" cy="' + f(bc[1] + Math.sin(aa2) * 22) + '" r="2.4" fill="#5a3a2a"/>'; }
    // the shaft: inside the canal from the bulb up, out through the surface and up above the skin with a small sway
    var top2 = -440, sw = alive(n, 4, .9), up = [];
    for (k = 0; k <= 12; k++) { var d2 = Ld - 10 - k / 12 * (Ld - 10 + (y0 - top2) / dy); up.push(P(d2, k > 9 ? sw * (k - 9) / 3 : 0)); }
    shafts += line(up, HAIR, 12) + line(up.map(function (p) { return [p[0] - 2.5, p[1]]; }), HAIRL, 3, ' opacity=".7"');
    for (k = 1; k < 12; k++) shafts += line([[up[k][0] - 5, up[k][1] + 3], [up[k][0] + 5, up[k][1] - 3]], "#120c08", 1, ' opacity=".35"');
    // oil rising up the duct and the canal to the surface
    if (o.oil) for (k = 0; k < 5; k++) { var u = (t * .22 + k / 5 + n * .13) % 1, d3 = lerp(gd - 50, -4, u), pp = P(d3, -9 + 4 * Math.sin(u * 9)); oilUp += '<circle cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" r="' + f(5.5 * o.oil) + '" fill="' + SEB + '" stroke="' + SEBD + '" stroke-width="1"/><circle cx="' + f(pp[0] - 1.6) + '" cy="' + f(pp[1] - 1.6) + '" r="1.5" fill="#fff"/>'; }
  });
  // ── living epidermis: the basal row along the junction, spinous cells above, the granular row
  out += shape(epi, irr ? mix(EPI, "#eea58e", irr * .6) : EPI, 0) + '<path d="' + CR(epi, true) + '" fill="url(#dds)"/>';
  var cells = "", rise = (t * (8 + turn * 30)) % 22;
  for (xx = -W; xx <= W; xx += 13) { var jy = J(xx); cells += solid(ell(xx, jy - 9, 6, 10, 10), BASAL, 1); cells += '<circle cx="' + f(xx) + '" cy="' + f(jy - 9) + '" r="3.4" fill="' + NUC + '"/>';
    if (turn && rnd(xx) < .25 + turn * .4) cells += '<circle cx="' + f(xx + 2) + '" cy="' + f(jy - 15) + '" r="2.6" fill="' + NUC + '"/>'; }
  for (j = 0; j < 4; j++) for (xx = -W + (j % 2) * 13; xx <= W; xx += 26) { var yy = J(xx) - 30 - j * 17 - (turn ? rise * .6 : 0), yb = SURF(xx) + ct + 6; if (yy < yb + 14) continue;
    cells += '<path d="' + CR(ell(xx, yy, 12, 8, 6, 8), true, .5) + '" fill="#f6d7c1" stroke="' + EPID + '" stroke-width="1.1"/><circle cx="' + f(xx) + '" cy="' + f(yy) + '" r="3" fill="' + NUC + '" opacity=".8"/>'; }
  for (xx = -W; xx <= W; xx += 22) { var gy = SURF(xx) + ct + 8; cells += '<ellipse cx="' + f(xx) + '" cy="' + f(gy) + '" rx="10" ry="3.6" fill="#eec0a3" stroke="' + EPID + '" stroke-width="1"/>'; for (k = 0; k < 3; k++) cells += '<circle cx="' + f(xx - 5 + k * 5) + '" cy="' + f(gy) + '" r="1.3" fill="#6b3b2b"/>'; }
  if (turn) for (xx = -260; xx <= 260; xx += 130) { var ay = J(xx) - 22 - ((t * 40 + xx) % 40); cells += '<path d="M' + f(xx - 9) + ' ' + f(ay + 8) + ' L' + f(xx) + ' ' + f(ay) + ' L' + f(xx + 9) + ' ' + f(ay + 8) + '" stroke="' + ORANGE + '" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="' + (.9 * turn) + '"/>'; }
  out += clipTo(epi, cells) + line(jn, EPID, 1.6);
  // follicles over the epidermis and dermis, the irritation glow under the fungus
  out += fol;
  if (irr) out += '<ellipse cx="-100" cy="-40" rx="170" ry="80" fill="#e0453a" opacity="' + f(.18 * irr * (.85 + .15 * Math.sin(t * 3))) + '" filter="url(#ddsoft)"/><ellipse cx="120" cy="-40" rx="170" ry="80" fill="#e0453a" opacity="' + f(.18 * irr * (.85 + .15 * Math.sin(t * 3 + 1))) + '" filter="url(#ddsoft)"/>';
  // ── stratum corneum: flat dead cells stacked like shingles (more rows when it renews too fast)
  out += shape(corn, CORN, 0); var bricks = "", rows = Math.round(ct / 7);
  for (j = 0; j < rows; j++) for (xx = -W - 20 + (j % 2) * 22; xx <= W + 20; xx += 44) { var by = SURF(xx) + 4 + j * (ct - 6) / Math.max(1, rows - 1);
    bricks += '<path d="' + CR([[xx - 21, by], [xx - 10, by - 3.2], [xx + 10, by - 3.2], [xx + 21, by], [xx + 10, by + 3.2], [xx - 10, by + 3.2]], true, .6) + '" fill="' + (j % 2 ? "#fbf1e3" : CORN) + '" stroke="' + CORND + '" stroke-width="1"/>'; }
  out += clipTo(corn, bricks) + '<path d="' + CR(corn, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  out += oilUp + shafts;
  // ── sebum film pooled on the surface around each hair
  if (o.oil) FOL.forEach(function (F, n) { var pts = [], pb = []; for (var q = -70; q <= 70; q += 10) { var xq = F[0] + q, h = 9 * o.oil * Math.cos(q / 70 * Math.PI / 2); pts.push([xq, SURF(xq) - h]); pb.push([xq, SURF(xq) + 1]); }
    out += '<path d="' + CR(pts.concat(pb.reverse()), true, .5) + '" fill="' + SEB + '" stroke="' + SEBD + '" stroke-width="1.4" opacity=".92"/>' + line(pts.slice(3, 9).map(function (p) { return [p[0], p[1] + 2.5]; }), "#fff", 2, ' opacity=".7"'); });
  // ── acid drops sinking from the yeast into the corneum, heat arcs
  if (o.acid) for (i = 0; i < 9; i++) { var ax = -280 + i * 70 + 12, u2 = (t * .35 + rnd(i * 4)) % 1, ay2 = SURF(ax) - 6 + u2 * (ct + 34); out += '<path d="M' + f(ax) + ' ' + f(ay2 - 7) + ' Q' + f(ax + 5) + ' ' + f(ay2 + 1) + ' ' + f(ax) + ' ' + f(ay2 + 4) + ' Q' + f(ax - 5) + ' ' + f(ay2 + 1) + ' ' + f(ax) + ' ' + f(ay2 - 7) + 'Z" fill="' + ACID + '" stroke="#8a3e12" stroke-width="1" opacity="' + f(o.acid * (1 - u2 * .6)) + '"/>'; }
  if (irr) for (i = 0; i < 6; i++) { var hx = -250 + i * 100, hy = SURF(hx) + ct + 40, ph = (t * 1.2 + i * .4) % 1; out += '<path d="M' + f(hx - 22) + ' ' + f(hy + 8 - ph * 10) + ' Q' + f(hx) + ' ' + f(hy - 6 - ph * 10) + ' ' + f(hx + 22) + ' ' + f(hy + 8 - ph * 10) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity="' + f(irr * (1 - ph)) + '"/>'; }
  // ── flakes: clumps of corneum lifting and coming loose
  if (o.flakes) for (i = 0; i < 6; i++) { var fx2 = -275 + i * 108 + rnd(i * 3) * 30, lift = o.flakes * (14 + rnd(i) * 40 + ((t * 9 + i * 13) % 30) * (i % 2)); if (Math.abs(fx2 - 5) < 30 || Math.abs(fx2 + 205) < 30 || Math.abs(fx2 - 210) < 30) fx2 += 44;
    out += flake(fx2, SURF(fx2) - 10 - lift, .9 + rnd(i * 7) * .5, rnd(i) * 60 - 30, i + 2); }
  // ── the yeast cells on the surface, mostly round the oily mouths of the hairs
  var nf = Math.round((o.fungus || 0) * 14), fg = "";
  for (i = 0; i < nf; i++) { var F2 = FOL[i % 3], fx3 = F2[0] + (i % 2 ? 1 : -1) * (24 + rnd(i * 2.2) * 60), sc = .95 + rnd(i * 3) * .45 + (o.grow || 0) * .4;
    fg += yeast(fx3 + alive(i, 1.2, .7), SURF(fx3) - 13 * sc + 2, sc, rnd(i * 6) * 40 - 20 + alive(i, 3, .6), { bud: rnd(i * 8), fade: o.anti || 0, glow: o.acid });
    if (o.ring) fg += '<circle cx="' + f(fx3) + '" cy="' + f(SURF(fx3) - 13 * sc) + '" r="' + f(30 + 4 * Math.sin(t * 4 + i)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5" opacity="' + f(o.ring) + '"/>'; }
  out += fg;
  // ── shampoo foam: bubbles of many sizes along the surface, each with its shade and catch-light
  if (o.foam) { var fm = ""; for (i = 0; i < 70; i++) { var bx = -W + rnd(i * 1.9) * 2 * W, br = 7 + rnd(i * 4.4) * 16, by2 = SURF(bx) - br * .7 - rnd(i * 2.7) * 34 * o.foam + alive(i, 1.5, 1);
      if (rnd(i * 9.1) > o.foam) continue;
      fm += '<circle cx="' + f(bx) + '" cy="' + f(by2) + '" r="' + f(br) + '" fill="' + FOAM + '" stroke="' + FOAMD + '" stroke-width="1.3"/><path d="M' + f(bx + br * .2) + ' ' + f(by2 + br * .85) + ' A' + f(br) + ' ' + f(br) + ' 0 0 0 ' + f(bx + br * .85) + ' ' + f(by2 + br * .2) + '" stroke="' + FOAMD + '" stroke-width="' + f(br * .25) + '" fill="none" opacity=".55"/><circle cx="' + f(bx - br * .35) + '" cy="' + f(by2 - br * .35) + '" r="' + f(br * .22) + '" fill="#fff"/>'; }
    out += G("", fm, o.anti != null ? 1 : .96); }
  return place(x, y, s, out);
}

// ════════ 5. THE MAN WITH DANDRUFF (the shared person kit), close on the head and shoulders: dark T-shirt, flakes in the
//  hair and on the shoulders, o.scratch 0..1 one hand scratching the crown, o.face worried ══
function manFlakes(x, y, s, o) {
  o = o || {}; var t = now(), sc = o.scratch == null ? 1 : o.scratch;
  var hipY = y + 166 * s;
  var arms = [sc ? { rel: [-2, 122], bend: 1, hand: "relaxed" } : { rel: [3, 124], bend: 1, hand: "relaxed" }, sc ? { to: [x + 22 * s, y - 22 * s + Math.sin(t * 14) * 2 * s], bend: 1, hand: "relaxed", rot: 200 } : { rel: [-3, 124], bend: -1, hand: "relaxed" }];
  var P = PERSON.front({ x: x, y: hipY, s: s, breath: (Math.sin(t * 1.6) + 1) / 2, outfit: { base: "casual", colors: { shirt: "#2d3a55", shirtD: "#1f2840" } },
    arms: arms, head: { tilt: sc ? -6 : 0, turn: o.turn || .15 }, face: { brows: "worried", mouth: o.mouth || "frown", look: [.3, -.6], eyes: 1 } });
  var out = P.svg, hc = P.joints && P.joints.head ? P.joints.head : [x, y], u = s * 1;
  // flakes in the hair (on the crown and sides), and fallen on the shoulders of the dark shirt
  var fl = "";
  for (var i = 0; i < 46; i++) { var a = Math.PI * (1.05 + rnd(i * 2.1) * .9), r = (14 + rnd(i * 3.3) * 12) * u; fl += speck(hc[0] + Math.cos(a) * r * 1.0, hc[1] - 4 * u + Math.sin(a) * r * 1.05, (.9 + rnd(i) * 1.2) * u, i); }
  var sh = P.joints.sh;
  for (i = 0; i < 80; i++) { var side = i % 2 ? 1 : -1, b = sh[side > 0 ? 1 : 0], k = rnd(i * 5.5), px = lerp(x + side * 16 * u, b[0] - side * 4 * u, k), py = lerp(sh[0][1] - 6 * u, b[1] - 2 * u, k) + rnd(i * 1.7) * 12 * u;
    fl += speck(px, py, (.7 + rnd(i * 7) * 1.1) * u, i + 90); }
  // a few falling
  for (i = 0; i < 8; i++) { var ff = (t * .35 + i / 8) % 1; fl += speck(hc[0] + (rnd(i) - .5) * 70 * u, hc[1] + 20 * u + ff * 60 * u, 1.2 * u, i + 300); }
  return { svg: out + fl, joints: P.joints };
}

// ════════ 6. THE PARTING CLOSE-UP (after the macro photo of dandruff in hair): the scalp along a parting, hundreds of
//  hairs combed to both sides, flakes stuck at the roots and caught along the hairs ══
function parting(x, y, s, o) {
  o = o || {}; var out = "", i;
  out += '<rect x="-340" y="-420" width="680" height="840" fill="#3a2a20"/>';
  var band = [[-60, -430], [-30, -200], [-46, 0], [-22, 210], [-40, 430], [40, 430], [22, 210], [46, 0], [30, -200], [60, -430]];
  out += solid(band, "#e7b79b", 0, 'dds') + clipTo(band, '<rect x="-80" y="-440" width="160" height="880" fill="url(#ddv)" opacity=".5"/>' + (function () { var r = ""; for (var k = 0; k < 90; k++) r += '<circle cx="' + f((rnd(k) - .5) * 70) + '" cy="' + f(-420 + rnd(k * 3) * 840) + '" r="1.4" fill="#5a3a2a" opacity=".6"/>'; return r; })());
  // hairs, left side then right side, from roots along the parting outward and down
  var hs = "";
  for (i = 0; i < 420; i++) { var side = i % 2 ? 1 : -1, yy = -440 + rnd(i * 1.3) * 880, rx = side * (24 + rnd(i * 2.9) * 14), a = side > 0 ? (.25 + rnd(i * 4) * .5) : Math.PI - (.25 + rnd(i * 4) * .5);
    hs += hair(rx, yy, a, 160 + rnd(i * 7) * 220, 3 + rnd(i * 5) * 2, side * (.3 + rnd(i) * .5), i % 5 ? HAIR : "#4a362a"); }
  out += hs;
  // flakes: big clumps at the roots on the parting, small bits along the hairs
  var fs = "";
  for (i = 0; i < 30; i++) fs += flake((rnd(i * 3.1) - .5) * 90, -410 + i * 28 + rnd(i) * 14, .25 + rnd(i * 2) * .38, rnd(i * 5) * 90, i + 7);
  for (i = 0; i < 24; i++) { var sd2 = i % 2 ? 1 : -1; fs += flake(sd2 * (60 + rnd(i * 4.4) * 200), -400 + rnd(i * 2.6) * 800, .18 + rnd(i) * .2, rnd(i * 3) * 90, i + 70); }
  for (i = 0; i < 90; i++) { var sd = i % 2 ? 1 : -1; fs += speck(sd * (50 + rnd(i * 6.6) * 260), -420 + rnd(i * 8.8) * 840, 2.2 + rnd(i) * 3.5, i + 40); }
  out += fs;
  return place(x, y, s, out);
}

// ════════ 7. A WALL CALENDAR PAGE (spiral rings, a month grid); o.days = [first, last] circled, o.col ══
function calendar(x, y, s, o) {
  o = o || {}; var out = "", col = o.col || ORANGE, i;
  out += '<rect x="-150" y="-150" width="300" height="320" rx="10" fill="#2a2016" opacity=".15" transform="translate(6 8)"/>';
  out += box(-150, -150, 150, 170, "#fbf8f1", 10, 2.2) + box(-150, -150, 150, -86, o.head || "#4a6f8a", 10, 2);
  out += '<text x="0" y="-105" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#fbf8f1">' + (o.title || "") + '</text>';
  for (i = 0; i < 8; i++) out += '<rect x="' + (-128 + i * 35) + '" y="-166" width="9" height="30" rx="4" fill="url(#ddmetx)" stroke="' + INK + '" stroke-width="1.5"/>';
  var n = 1; for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) { if (n > 30) break; var cx = 112 - c * 37, cy = -60 + r * 44;
    out += '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" style="font:700 19px \'Noto Serif\';fill:#2a2016">' + n + '</text>';
    if (o.span && n >= o.span[0] && n <= o.span[1]) out += '<rect x="' + (cx - 17) + '" y="' + (cy - 15) + '" width="34" height="30" rx="6" fill="' + col + '" opacity=".16"/>';
    if (o.days && o.days.indexOf(n) >= 0) out += '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="18" ry="16" fill="none" stroke="' + col + '" stroke-width="3.5"/>';
    n++; }
  for (r = 0; r <= 5; r++) out += line([[-140, -82 + r * 44], [140, -82 + r * 44]], "#d8cdb6", 1);
  return place(x, y, s, out);
}

// an open hand, palm up, fingers up (traced from a photo of an open palm): the palm's pad and the thumb's ball, four
// fingers with their pads and two crease lines each, the heart, head and life lines, the wrist creases
function palm(x, y, s) {
  var out = "", SK = "#e6ab8c", SKD = "#c98a6c", SKL = "#f3c9b0";
  function fing(bx, by, a, L, w) { var c = Math.cos(a), sn = Math.sin(a), nx = -sn, ny = c, pts = [];
    [[0, -1], [.5, -.96], [.85, -.84], [1, -.5], [1.04, 0], [1, .5], [.85, .84], [.5, .96], [0, 1]].forEach(function (q) { var d = q[0] * L, ww = w / 2 * (q[0] > .9 ? 1 : 1 - q[0] * .12); pts.push([bx + c * d + nx * ww * q[1] * (q[0] > .95 ? .8 : 1), by + sn * d + ny * ww * q[1]]); });
    pts.splice(4, 1, [bx + c * L * 1.06, by + sn * L * 1.06]);
    var r = solid(pts, SK, 2.2);
    [.42, .7].forEach(function (k) { var px = bx + c * L * k, py = by + sn * L * k; r += line([[px + nx * w * .38, py + ny * w * .38], [px - c * 3, py - sn * 3], [px - nx * w * .38, py - ny * w * .38]], SKD, 1.8); });
    r += '<ellipse cx="' + f(bx + c * L * .86) + '" cy="' + f(by + sn * L * .86) + '" rx="' + f(w * .3) + '" ry="' + f(w * .22) + '" fill="' + SKL + '" opacity=".7"/>';
    return r; }
  out += fing(-80, -20, -Math.PI / 2 - .2, 140, 40) + fing(-26, -36, -Math.PI / 2 - .05, 160, 43) + fing(30, -32, -Math.PI / 2 + .08, 150, 41) + fing(80, -10, -Math.PI / 2 + .24, 116, 35);
  // the thumb, out to the side from the palm's heel
  out += solid([[-96, 130], [-128, 80], [-168, 30], [-196, -10], [-206, -34], [-190, -48], [-164, -36], [-130, -4], [-92, 30], [-70, 70]], SK, 2.2);
  out += line([[-170, -20], [-158, -8]], SKD, 1.8) + '<ellipse cx="-188" cy="-30" rx="10" ry="8" fill="' + SKL + '" opacity=".7"/>';
  // the palm and the wrist
  var PL = [[-100, -20], [-50, -42], [10, -44], [60, -34], [102, -8], [112, 60], [100, 150], [70, 230], [64, 330], [-70, 330], [-76, 230], [-104, 150], [-96, 60]];
  out += solid(PL, SK, 2.2) + clipTo(PL, '<ellipse cx="-70" cy="110" rx="50" ry="70" fill="' + SKL + '" opacity=".5"/><ellipse cx="40" cy="20" rx="70" ry="26" fill="' + SKL + '" opacity=".45"/>' + hatchBand([[100, 0], [108, 80], [94, 170], [70, 240]], 16, .55));
  out += line([[-96, 20], [-40, 30], [20, 16], [104, 4]], SKD, 2.4) + line([[-98, 50], [-30, 56], [40, 70], [80, 92]], SKD, 2.2) + line([[-96, 30], [-70, 80], [-56, 140], [-44, 200]], SKD, 2.4) + line([[-30, 220], [20, 226]], SKD, 1.6) + line([[-60, 262], [50, 262]], SKD, 1.8) + line([[-58, 280], [52, 280]], SKD, 1.5);
  // the sleeve cuff
  out += box(-100, 300, 96, 400, "#d79b8e", 6, 2.2);
  return place(x, y, s, out);
}

// ════════ 8. FLOUR ON AN OILY HAND (the analogy): an open palm (the person kit's hand) with an oily shine, flour falling
//  from above and clumping into white lumps where it lands ══
function flourHand(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  out += palm(x, y, s);
  // the oil sheen on the palm
  for (i = 0; i < 9; i++) out += '<ellipse cx="' + f(x + (rnd(i) - .5) * 70 * s) + '" cy="' + f(y + (rnd(i * 3) - .2) * 60 * s) + '" rx="' + f((8 + rnd(i * 5) * 10) * s) + '" ry="' + f(3 * s) + '" fill="#fff" opacity=".55" transform="rotate(' + f(rnd(i * 2) * 60 - 30) + ' ' + f(x) + ' ' + f(y) + ')"/>';
  // the falling flour
  for (i = 0; i < 60; i++) { var u = (t * .5 + rnd(i * 2.2)) % 1, fx = x + (rnd(i * 4.1) - .5) * 60 * s; out += '<circle cx="' + f(fx) + '" cy="' + f(y - 300 * s + u * 290 * s) + '" r="' + f(1.6 * s) + '" fill="#fbfaf6" stroke="#c9c2b3" stroke-width=".6" opacity="' + f(1 - u * .3) + '"/>'; }
  // lumps where it lands
  for (i = 0; i < (o.lumps == null ? 12 : o.lumps); i++) out += flake(x + (rnd(i * 6.3) - .5) * 80 * s, y + (rnd(i * 3.7) - .3) * 60 * s, (.35 + rnd(i) * .4) * s, rnd(i * 9) * 90, i + 20);
  return out;
}

// ════════ 9. THE ANTI-DANDRUFF SHAMPOO (a real flip-top bottle shape, no brand): tall body with round shoulders, a flip
//  cap with its hinge and spout, a label, a shine down the side ══
function bottle(x, y, s, o) {
  o = o || {}; var out = "";
  var B = [[-70, -150], [-78, -120], [-84, -40], [-86, 80], [-84, 160], [-74, 190], [74, 190], [84, 160], [86, 80], [84, -40], [78, -120], [70, -150], [40, -168], [-40, -168]];
  out += '<ellipse cx="6" cy="198" rx="100" ry="12" fill="#2a2016" opacity=".18"/>';
  out += solid(B, o.col || "#3c79b0", 2.4);
  out += '<path d="' + CR([[50, -140], [62, -60], [64, 60], [60, 170]], false) + '" stroke="#fff" stroke-width="12" opacity=".35" fill="none" stroke-linecap="round"/>';
  out += hatchBand([[-74, -100], [-80, 0], [-80, 120], [-72, 180]], 16, .7);
  // the cap: base ring, the flip lid with its thumb notch and hinge
  out += box(-46, -196, 46, -166, "#f2f2ee", 5, 2) + box(-38, -228, 38, -196, "#e6e6e0", 9, 2) + line([[-30, -204], [30, -204]], "#b8b8b0", 1.5) + line([[22, -224], [30, -198]], "#b8b8b0", 2);
  // the label
  out += box(-62, -60, 62, 110, "#f7f4ec", 8, 1.8);
  out += '<text x="0" y="-22" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#2a2016">شامبو</text><text x="0" y="14" text-anchor="middle" style="font:800 23px \'Noto Sans Arabic\';fill:' + ORANGE + '">ضد القشرة</text>';
  out += line([[-40, 36], [40, 36]], "#c8c0ae", 2) + line([[-40, 52], [26, 52]], "#c8c0ae", 2) + line([[-40, 68], [34, 68]], "#c8c0ae", 2) + line([[-40, 84], [14, 84]], "#c8c0ae", 2);
  return place(x, y, s, out);
}

// ════════ 10. A STOPWATCH (a real mechanical one: crown and side buttons, a ring, minute ticks); k 0..1 of the 5 minutes ══
function stopwatch(x, y, s, k) {
  var out = "", i, a;
  out += box(-14, -128, 14, -102, "#c9cfd4", 2, 2) + box(-22, -146, 22, -126, "#e9ecee", 5, 2);
  out += solid([[60, -86], [76, -102], [88, -90], [72, -74]], "#c9cfd4", 2);
  out += '<circle cx="4" cy="6" r="104" fill="#2a2016" opacity=".16"/>' + solid(ell(0, 0, 104, 104, 24), "#c9cfd4", 2.4) + solid(ell(0, 0, 88, 88, 24), "#fbf8f1", 2, 'dds');
  var a1 = -Math.PI / 2 + (k || 0) * Math.PI * 2 * 5 / 60;
  if (k) out += '<path d="M0 0 L0 -84 A84 84 0 ' + (a1 + Math.PI / 2 > Math.PI ? 1 : 0) + ' 1 ' + f(Math.cos(a1) * 84) + ' ' + f(Math.sin(a1) * 84) + ' Z" fill="' + ORANGE + '" opacity=".28"/>';
  for (i = 0; i < 60; i++) { a = i / 60 * Math.PI * 2; var r0 = i % 5 ? 78 : 70; out += line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * 84, Math.sin(a) * 84]], INK, i % 5 ? 1.2 : 2.4); }
  out += line([[0, 0], [Math.cos(a1) * 74, Math.sin(a1) * 74]], ORANGE, 4) + '<circle r="6" fill="' + INK + '"/>';
  return place(x, y, s, out);
}

// ════════ 11. A BOTTLE OF OIL POURING (the myth): a glass bottle with square shoulders, a long neck, golden oil inside
//  with its meniscus, tilted, a thin stream running down ══
function oilBottle(x, y, s, rot, o) {
  o = o || {}; var t = now(), out = "";
  var B = [[-16, -170], [-16, -110], [-54, -80], [-56, 150], [56, 150], [54, -80], [16, -110], [16, -170]];
  out += solid(B, "#d9e4d0", 2.2, 'dds');
  out += clipTo(B, solid([[-60, -30], [60, -30], [60, 160], [-60, 160]], "#d7a62c", 0) + line([[-60, -30], [60, -30]], "#f3d27a", 4) + '<rect x="24" y="-90" width="12" height="230" fill="#fff" opacity=".35"/>');
  out += box(-19, -194, 19, -168, "#3f4a2e", 4, 2);
  out = place(x, y, s, out, rot);
  if (o.pour) { var sx = x + Math.sin(rot * Math.PI / 180) * 185 * s, sy = y - Math.cos(rot * Math.PI / 180) * 185 * s; out += line([[sx, sy], [sx + 6 * s, sy + 60 * s], [sx + 8 * s, sy + 200 * s]], "#d7a62c", 6 * s) + line([[sx - 1, sy], [sx + 5 * s, sy + 60 * s], [sx + 7 * s, sy + 200 * s]], "#f3d27a", 2 * s);
    for (var i = 0; i < 4; i++) { var u = (t * .8 + i / 4) % 1; out += '<circle cx="' + f(sx + 8 * s) + '" cy="' + f(sy + 200 * s + u * 60 * s) + '" r="' + f(5 * s) + '" fill="#d7a62c" opacity="' + f(1 - u) + '"/>'; } }
  return out;
}

// ════════ 12. THE ODD FACT: a deep-sea black smoker (a craggy mineral chimney, black plume, tube worms on the base)
//  and Antarctic ground (ice cliffs, bare rocky soil) ══
function smoker(x, y, s) {
  var t = now(), out = "", i;
  out += '<rect x="-480" y="-400" width="960" height="800" fill="#16324a"/><rect x="-480" y="-400" width="960" height="800" fill="url(#ddv)" opacity=".35"/>';
  for (i = 0; i < 40; i++) out += '<circle cx="' + f((rnd(i) - .5) * 620) + '" cy="' + f(-390 + ((rnd(i * 2) * 780 + t * 8) % 780)) + '" r="1.6" fill="#a9c7da" opacity=".5"/>';
  out += solid([[-480, 260], [-320, 250], [-200, 220], [-80, 240], [60, 215], [200, 235], [320, 220], [480, 240], [480, 400], [-480, 400]], "#3b3a38", 2);
  var C = [[-70, 240], [-64, 140], [-74, 60], [-56, -20], [-62, -90], [-40, -160], [-30, -200], [30, -200], [40, -150], [58, -80], [52, 0], [70, 70], [62, 150], [76, 240]];
  // the plume billowing up
  for (i = 0; i < 12; i++) { var u = (t * .15 + i / 12) % 1; out += '<circle cx="' + f(Math.sin(u * 6 + i) * 30 * u) + '" cy="' + f(-205 - u * 220) + '" r="' + f(24 + u * 70) + '" fill="#0b0d10" opacity="' + f(.75 * (1 - u)) + '"/>'; }
  out += solid(C, "#5b524a", 2.4);
  for (i = 0; i < 14; i++) out += solid(blob(-40 + rnd(i * 3) * 80, 220 - i * 30, 12 + rnd(i) * 10, i + 3, 8, .5), i % 3 ? "#6f655b" : "#a7642c", 1.2);
  out += hatchBand([[50, -150], [60, -40], [62, 100], [70, 230]], 22, .8);
  // tube worms: white tubes with red plumes at the base
  for (i = 0; i < 9; i++) { var bx = -150 + i * 36 + (i > 3 ? 130 : 0), h = 60 + rnd(i) * 50, sw = alive(i, 4, 1.1);
    out += line([[bx, 240], [bx + sw * .4, 240 - h * .5], [bx + sw, 240 - h]], "#efe9dc", 9) + line([[bx - 2, 240], [bx - 2 + sw * .4, 240 - h * .5], [bx - 2 + sw, 240 - h]], "#fff", 2) + solid(blob(bx + sw, 240 - h - 8, 9, i, 8, .3), "#d0423a", 1.3); }
  return place(x, y, s, out);
}
function antarctic(x, y, s) {
  var out = "", i;
  out += '<rect x="-480" y="-400" width="960" height="800" fill="#cfe1ea"/>';
  out += solid([[-480, -60], [-320, -40], [-240, -120], [-150, -90], [-60, -160], [40, -110], [140, -170], [240, -100], [320, -140], [480, -90], [480, 60], [-480, 60]], "#f4f8fa", 2);
  for (i = 0; i < 8; i++) out += line([[-300 + i * 80, -100 + rnd(i) * 30], [-292 + i * 80, 50]], "#b5cad6", 2);
  out += solid([[-320, 60], [-200, 40], [-60, 70], [80, 50], [220, 75], [320, 55], [480, 70], [480, 400], [-480, 400]], "#8a7a66", 2);
  for (i = 0; i < 26; i++) out += solid(blob(-300 + rnd(i * 2) * 600, 110 + rnd(i * 3) * 260, 10 + rnd(i) * 22, i + 9, 8, .45), i % 2 ? "#6d6153" : "#9c8d78", 1.3);
  for (i = 0; i < 12; i++) out += solid(blob(-300 + rnd(i * 5) * 600, 90 + rnd(i * 7) * 280, 16 + rnd(i) * 20, i + 50, 9, .3), "#f4f8fa", 1.2);
  return place(x, y, s, out);
}

function clipRect(x0, y0, x1, y1, inner) { return clipD('M' + x0 + ' ' + y0 + ' H' + x1 + ' V' + y1 + ' H' + x0 + ' Z', inner); }
return { DEFS: DEFS, clipRect: clipRect, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SEB: SEB }, CR: CR, line: line, shape: shape, solid: solid, place: place, G: G, clipTo: clipTo,
  yeast: yeast, yeastLens: yeastLens, flake: flake, speck: speck, scalpCut: scalpCut, SURF: SURF, FOL: FOL, manFlakes: manFlakes, parting: parting,
  calendar: calendar, flourHand: flourHand, bottle: bottle, stopwatch: stopwatch, oilBottle: oilBottle, smoker: smoker, antarctic: antarctic };
})();
