/* «الرجل اللي بتتلوي» — the episode's own drawings, in the «اسكتش» hand after «البروتين»: solid fills with volume, thin ink
   outline, hatching on the shade side, real shapes from reference pictures (refs/SOURCES.md): the tibia, fibula and
   mortise from an AP ankle X-ray, the foot bones from a front-view anatomical render, the canvas shoe from a front photo.
   Local units: front view = right foot seen from the front (outer side on the LEFT), origin at the ankle joint's centre,
   the sole at y = 312. Self-contained: own defs and helpers (prefix ak). */
var AK = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#c3203a";
var BONE = "#ecdcb6", BONED = "#b8985f", BONEL = "#fbf3dc", PORE = "#8a6a3a", CART = "#cfe3ea", LIG = "#f3efe4", LIGD = "#a9b3b8", TEND = "#e9e6dd",
    MUS = "#b4483c", MUSD = "#7e2a24", MUSL = "#d9786a", FAT = "#f1d38a", SKIN = "#e6b08c", SKIND = "#c28460", SKINL = "#f6d2b6", BLOOD = "#a3121f", BLOODD = "#5e0810", BLOODL = "#e2404b",
    JEAN = "#3d5f86", JEAND = "#263f5e", JEANL = "#7f9fc2", CUFF = "#a9bfd6", SOCK = "#e0a030", SOCKD = "#b87a18", SHOE = "#f6f4ee", SHOED = "#d5d0c4", RUB = "#fbfaf5";
var DEFS = '<defs><pattern id="akh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="akhf" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V3.2" stroke="#2a2016" stroke-width=".6" opacity=".3"/></pattern>' +
  '<pattern id="aktwill" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0 V4" stroke="#16283f" stroke-width="1.1" opacity=".38"/><path d="M2 0 V4" stroke="#cfe0f2" stroke-width=".7" opacity=".3"/></pattern>' +
  '<pattern id="akcanvas" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0 H3 M0 0 V3" stroke="#8f8878" stroke-width=".45" opacity=".45"/></pattern>' +
  '<pattern id="akrib" width="5" height="8" patternUnits="userSpaceOnUse"><path d="M1 0 V8" stroke="#8c5a10" stroke-width="1.2" opacity=".35"/><path d="M3 0 V8" stroke="#ffe3a0" stroke-width=".9" opacity=".4"/></pattern>' +
  '<radialGradient id="akv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="aks" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<linearGradient id="akcyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2016" stop-opacity=".25"/><stop offset=".22" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".5"/></linearGradient>' +
  '<linearGradient id="akcylv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".48"/></linearGradient>' +
  '<radialGradient id="akflesh" cx=".42" cy=".4" r=".75"><stop offset="0" stop-color="#c9695a"/><stop offset=".55" stop-color="#a5443a"/><stop offset="1" stop-color="#6d211d"/></radialGradient>' +
  '<radialGradient id="akblood" cx=".5" cy=".5" r=".6" fx=".34" fy=".3"><stop offset="0" stop-color="#e2404b"/><stop offset=".5" stop-color="#a3121f"/><stop offset="1" stop-color="#4c050b"/></radialGradient>' +
  '<filter id="aksol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/>' +
  '<feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".5"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".45"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="aksoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter><filter id="aksoft2" x="-90%" y="-30%" width="280%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>' +
  '<filter id="akwet" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="2.1" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7" result="g"/>' +
  '<feGaussianBlur in="g" stdDeviation="2.3" result="h"/><feSpecularLighting in="h" surfaceScale="6" specularConstant="1.15" specularExponent="34" lighting-color="#ffe9e4" result="sp"><feDistantLight azimuth="232" elevation="48"/></feSpecularLighting><feComposite in="sp" in2="g" operator="in" result="sp2"/>' +
  '<feOffset in="h" dx="-2.2" dy="-2.4" result="up"/><feComposite in="g" in2="up" operator="out" result="sm"/><feFlood flood-color="#2c0206" flood-opacity=".75"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feMorphology in="g" operator="dilate" radius=".7" result="fat"/><feFlood flood-color="#33040a"/><feComposite in2="fat" operator="in" result="edge"/>' +
  '<feMerge><feMergeNode in="edge"/><feMergeNode in="g"/><feMergeNode in="shade"/><feMergeNode in="sp2"/></feMerge></filter>' +
  '<filter id="akglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(k) { k = clamp(k); return k * k * (3 - 2 * k); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
// a soft-edged band along a line (a filled strip, so the blur is never cut at the line's box)
function band(pts, w, col, op, big) { var L = [], R = []; pts.forEach(function (p, i) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2; L.push([p[0] + nx, p[1] + ny]); R.unshift([p[0] - nx, p[1] - ny]); }); return '<path d="' + CR(L.concat(R), true, .8) + '" fill="' + col + '" opacity="' + op + '" filter="url(#aksoft' + (big ? '2' : '') + ')"/>'; }
var CID = 0;
function clipD(d, inner) { var id = "akc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipTo(pts, inner) { return clipD(CR(pts, true), inner); }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#akh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'akv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#aksol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 1.6 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return op === 0 ? '' : '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function rot(p, a, c) { a *= Math.PI / 180; c = c || [0, 0]; var x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; }
function bbox(p) { var x = p.map(function (q) { return q[0]; }), y = p.map(function (q) { return q[1]; }); return [Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y)]; }

// ── one bone: ivory, porous at the ends, long fibres down the shaft, a hatched shade side, ink outline ──
function bone(pts, o) {
  o = o || {}; var b = bbox(pts), w = b[2] - b[0], h = b[3] - b[1], s = o.seed || 1, inn = "", i, n;
  inn += '<rect x="' + f(b[0]) + '" y="' + f(b[1]) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + (o.fill || BONE) + '"/>';
  if (o.stria) for (i = 0; i < o.stria; i++) { var x = b[0] + w * rnd(s * 7 + i), y = b[1] + h * rnd(s * 11 + i) * .9, L = h * (.08 + .16 * rnd(s * 3 + i)), k = o.slope || 0; inn += line([[x, y], [x + k * L * .5 + rnd(i) * 1.6, y + L * .5], [x + k * L, y + L]], rnd(i * 5) > .5 ? BONED : BONEL, .5 + rnd(i * 2) * .7, ' opacity=".55"'); }
  n = o.pits == null ? 26 : o.pits;
  for (i = 0; i < n; i++) { var px = b[0] + w * rnd(s * 13 + i * 1.7), py = (o.pitY ? lerp(o.pitY[0], o.pitY[1], rnd(s * 17 + i * 2.3)) : b[1] + h * rnd(s * 17 + i * 2.3)), r = .6 + rnd(i * 3 + s) * 1.3;
    inn += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(r * 1.2) + '" ry="' + f(r * .8) + '" fill="' + PORE + '" opacity="' + f(.35 + rnd(i) * .35) + '"/><path d="M' + f(px - r) + ' ' + f(py + r * .9) + ' q' + f(r) + ' ' + f(r * .5) + ' ' + f(r * 2) + ' 0" stroke="' + BONEL + '" stroke-width=".6" fill="none" opacity=".8"/>'; }
  if (o.band) inn += hatchBand(o.band, o.bandW || w * .3, .8);
  if (o.inner) inn += o.inner;
  return shape(pts, BONE, 0) + clipTo(pts, inn) + vol(pts, o.g || 'akv') + (o.shine ? line(o.shine, "#fffdf4", o.shineW || 3, ' opacity=".6" filter="url(#aksoft)"') : '') + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (o.sw || 1.5) + '" stroke-linejoin="round"/>';
}

// ── a ligament: a band of collagen fibres from edge A0-A1 to edge B0-B1, flaring where it grips the bone. o.tear 0..1 breaks
//    the fibres one by one (o.order 1: from the A1 side), the ends spring back and fray; o.slack makes it wavy; o.hot reddens it
function ligament(A0, A1, B0, B1, o) {
  o = o || {}; var n = o.n || 22, tear = o.tear || 0, slack = o.slack || 0, hot = o.hot || 0, s = o.seed || 1, i, j;
  var mA = [(A0[0] + A1[0]) / 2, (A0[1] + A1[1]) / 2], mB = [(B0[0] + B1[0]) / 2, (B0[1] + B1[1]) / 2], L = Math.hypot(mB[0] - mA[0], mB[1] - mA[1]) || 1, dx = (mB[0] - mA[0]) / L, dy = (mB[1] - mA[1]) / L, nx = -dy, ny = dx;
  var wA = Math.hypot(A1[0] - A0[0], A1[1] - A0[1]), wB = Math.hypot(B1[0] - B0[0], B1[1] - B0[1]), w = (wA + wB) / 2, waist = o.waist == null ? .22 : o.waist, order = o.order == null ? 1 : o.order, t0 = now(), whole = [], torn = [], sw = w / n * 1.45;
  function pt(u, t) { // u across, t along: narrow in the middle, flared at the ends
    var a = [lerp(A0[0], A1[0], u), lerp(A0[1], A1[1], u)], b = [lerp(B0[0], B1[0], u), lerp(B0[1], B1[1], u)], c = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], fl = 1 + (t < .12 ? (.12 - t) * 1.6 : t > .88 ? (t - .88) * 1.6 : 0), mid = [lerp(mA[0], mB[0], t), lerp(mA[1], mB[1], t)], k = waist * Math.sin(t * Math.PI);
    var wv = slack * L * .05 * Math.sin(t * Math.PI) * Math.sin(t * Math.PI * 5 + u * 1.2), sg = (o.sag || 0) * Math.sin(t * Math.PI);
    return [mid[0] + (lerp(c[0], mid[0], k) - mid[0]) * fl + nx * (wv + sg), mid[1] + (lerp(c[1], mid[1], k) - mid[1]) * fl + ny * (wv + sg)]; }
  for (i = 0; i < n; i++) {
    var u = (i + .5) / n, th = .05 + .85 * ((order > 0 ? 1 - u : u) * .72 + rnd(s * 9 + i) * .28), br = clamp((tear - th) / .1), P = [];
    if (br <= 0) { var e0 = -.02 - .13 * rnd(s * 41 + i), e1 = 1.02 + .13 * rnd(s * 43 + i); for (j = 0; j <= 8; j++) P.push(pt(u, lerp(e0, e1, j / 8))); whole.push([P, i, u]); }
    else { var m = (o.at || .5) + (rnd(s * 21 + i) - .5) * .3, rec = .1 + br * (.22 + .3 * rnd(s * 5 + i));
      [0, 1].forEach(function (side) { var len = (side ? 1 - m : m) * (1 - rec), Q = [], curl = br * (rnd(s * 31 + i + side * 50) - .5) * 15 * (L / 60); for (var j = 0; j <= 6; j++) { var q = j / 6, c = pt(u, side ? 1 - len * q : len * q), k = q * q * (1 + .08 * Math.sin(t0 * 2 + i)); Q.push([c[0] + nx * curl * k, c[1] + ny * curl * k]); } torn.push([Q, i, u]); }); }
  }
  function colr(i, u) { var c = ["#ffffff", "#f4f0e6", "#e3dfd4", "#f9f6ee", "#cfccc3"][(i * 3 + Math.floor(rnd(i + s) * 5)) % 5]; c = mixc(c, "#8b8577", Math.max(0, u - .62) * .7); return hot ? mixc(c, "#e23b30", hot * (.3 + .5 * rnd(i * 1.7 + s))) : c; }
  var out = "", all = whole.concat(torn);
  all.forEach(function (h) { out += line(h[0].slice(h[0].length > 7 ? 1 : 0, h[0].length > 7 ? 8 : 7), INK, sw + 1.7, ' opacity=".9"'); });
  all.forEach(function (h) { out += line(h[0], mixc(colr(h[1], h[2]), "#6b6253", .45), sw + .5); });
  all.forEach(function (h) { out += line(h[0], colr(h[1], h[2]), sw * .72); });
  torn.forEach(function (h) { var Q = h[0], e = Q[6], d = Q[5], an = Math.atan2(e[1] - d[1], e[0] - d[0]); out += line(Q.slice(4), "#c22a30", sw * .8) + line(Q.slice(5), "#7a0d14", sw * .8);
    [-.75, -.25, .3, .8].forEach(function (a, z) { var r = sw * (1.2 + rnd(h[1] * 3 + z) * 1.8); out += line([e, [e[0] + Math.cos(an + a) * r, e[1] + Math.sin(an + a) * r]], z % 2 ? "#f0d9d2" : "#b3262d", sw * .28); }); });
  if (whole.length > 2) out += line(whole[Math.floor(whole.length * .3)][0], "#fff", w * .1, ' opacity=".55" filter="url(#aksoft)"');
  return out;
}
function hexc(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
function mixc(a, b, k) { var x = hexc(a), y = hexc(b); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], clamp(k))).toString(16)).slice(-2); }).join(""); }

// ── blood: an uneven, glossy clot that grows round a point, with drops running off it ──
function blob(cx, cy, r, seed, sq, wob) { var p = [], n = 22; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, k = 1 + .17 * Math.sin(a * 2 + seed) + .1 * Math.sin(a * 3 + seed * 2.1) + .05 * Math.sin(a * 5 + seed * 3.3 + now() * (wob == null ? .8 : wob)); p.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * (sq || 1)]); } return p; }
// a pool of blood that spreads from a torn spot: a soaked halo in the flesh, then the wet liquid itself (merged drops with a
// glossy surface) that grows, creeps down and drips. k 0..1
function blood(cx, cy, r, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, s = o.seed || 1, t = now(), n = o.n || 26, i, d = "", soak = ""; if (k <= 0) return "";
  for (i = 0; i < 9; i++) { var a = i / 9 * 6.28 + rnd(s + i), R = r * (.5 + .6 * rnd(s * 3 + i)) * k; soak += '<ellipse cx="' + f(cx + Math.cos(a) * R) + '" cy="' + f(cy + Math.sin(a) * R * .85 + r * .2 * k) + '" rx="' + f(r * .55 * k) + '" ry="' + f(r * .45 * k) + '" fill="#6d0a13" opacity=".5"/>'; }
  for (i = 0; i < n; i++) { var u = rnd(s * 7 + i * 1.3), a2 = rnd(s * 11 + i * 2.1) * 6.28, kk = ease(clamp((k - u * .55) / .45)); if (kk <= 0) continue;
    var dist = r * (.1 + .95 * Math.sqrt(u)) * (.4 + .6 * kk), x = cx + Math.cos(a2) * dist, y = cy + Math.sin(a2) * dist * .7 + kk * kk * r * .3 * rnd(i + s) + Math.sin(t * .9 + i) * .5, rr = r * (.34 - .2 * u + .1 * rnd(i * 3 + s)) * kk;
    d += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rr) + '" fill="' + (i % 4 ? "#a01220" : "#7e0a15") + '"/>'; }
  for (i = 0; i < (o.drips == null ? 3 : o.drips); i++) { var dk = clamp((k - .35 - i * .12) / .5), dx = cx + (rnd(s * 5 + i) - .5) * r * 1.3, y0 = cy + r * .4, Ld = r * (.7 + 1.1 * rnd(s * 9 + i)) * dk; if (dk <= 0) continue;
    var P = [[dx, y0], [dx + 2 * Math.sin(i + s), y0 + Ld * .5], [dx + 3 * Math.sin(i * 2 + s), y0 + Ld]]; d += '<path d="' + CR(P, false) + '" stroke="#a8121f" stroke-width="' + f(r * .1) + '" fill="none" stroke-linecap="round"/><circle cx="' + f(P[2][0]) + '" cy="' + f(P[2][1]) + '" r="' + f(r * .1 * (1 + .1 * Math.sin(t * 2 + i))) + '" fill="#a8121f"/>'; }
  for (i = 0; i < (o.drops || 0); i++) { var q = (t * .8 + rnd(s + i * 7)) % 1, a3 = rnd(s * 4 + i) * 6.28; d += '<circle cx="' + f(cx + Math.cos(a3) * r * (.5 + q * 1.1)) + '" cy="' + f(cy + Math.sin(a3) * r * (.4 + q * .7) + q * q * r * .8) + '" r="' + f(r * .085 * (1 - q * .5) * k) + '" fill="#a8121f"/>'; }
  return '<g filter="url(#aksoft)" opacity=".8">' + soak + '</g><g filter="url(#akwet)">' + d + '</g>';
}

// ════════ 1. THE ANKLE FROM THE FRONT ════════
// foot bones read off the front-view render (image px), straightened to a foot pointing at the viewer
function LF(p) { return p.map(function (q) { var dx = q[0] - 430, dy = q[1] - 278, k = dy > 0 ? dy : 0; return [(dx - .30 * k - .0015 * k * k) * 1.95 * (1 - .2 * clamp(dy / 40)), dy * 1.92 + 2]; }); }
// shank bones read off the AP X-ray (image px), mirrored so the outer side is on the left
function XR(p) { return p.map(function (q) { return [-(q[0] - 81) * 2, (q[1] - 175) * 2]; }); }
var F = {
  tibia: XR([[69, -300], [69, -140], [69, 0], [69, 60], [69.5, 110], [69, 128], [66, 142], [61, 155], [55, 164], [52, 173], [53.5, 180], [57, 185], [61, 184], [64, 178], [67.5, 173.5], [76, 171.5], [86, 170.5], [91, 169], [95, 165], [96, 156], [92.5, 142], [89.5, 125], [88.5, 100], [88, 60], [88, 0], [88, -140], [89, -300]]),
  fibula: XR([[98, -300], [98, -140], [98, 0], [98, 60], [98.5, 110], [98.8, 130], [97.5, 146], [95.5, 158], [95, 170], [97.5, 180], [102, 188], [106, 192], [110, 191], [112, 184], [111, 172], [109, 160], [107, 146], [106, 130], [106.5, 100], [107.5, 60], [108, 0], [108, -140], [108, -300]]),
  talus: LF([[409, 288], [412, 281], [418, 276.5], [426, 273], [433, 272.5], [441, 274], [449, 278], [455, 281], [458, 288], [457.5, 296], [450, 293.5], [441, 294.5], [436, 299], [434.5, 306], [430, 304], [422, 299], [414, 295]]),
  talusB: LF([[409, 289], [414, 295], [420, 300], [412, 300], [404, 298]]),
  calc: LF([[411, 299], [404, 302], [398, 308], [393, 318], [392, 326], [396, 333], [402, 336.5], [410, 335], [416, 326], [420, 312], [418, 302]]),
  cuboid: LF([[416, 299.5], [412, 304], [408, 312], [406.8, 318], [409, 327], [411, 334], [414, 336], [419, 334], [424, 335], [427, 337], [428.5, 326], [427.5, 312], [424, 304], [420, 300.5]]),
  navic: LF([[435, 304], [437, 297.5], [442, 293.5], [450, 292], [458, 294.5], [464, 299.5], [468, 306], [469, 310], [465, 312], [460, 307.5], [453, 306.5], [449, 312], [446.5, 308], [441, 305], [436, 306]]),
  cun3: LF([[436, 309], [438, 305.8], [442, 305], [446, 308], [448, 314], [448.5, 321], [445, 324], [444, 330], [439.5, 326.5], [437, 318]]),
  cun2: LF([[451.5, 311], [453, 307], [459, 306], [464, 308.5], [465.5, 312], [462, 316], [457, 316.5], [456, 322], [454, 324], [451, 319]]),
  cun1: LF([[467, 313], [469, 311], [474, 315], [480, 323], [482.5, 329], [478, 333], [472.5, 340], [469, 333], [466.5, 322]]),
  m5: LF([[408, 338.5], [411, 336], [417, 334.5], [423, 335], [427, 338.5], [428, 350], [429, 370], [431, 385], [434, 396], [436, 401], [433, 403], [429, 402], [427, 396], [424, 378], [419, 358], [413, 347]]),
  m4: LF([[433, 335], [435, 330], [438, 334], [441, 348], [445, 364], [448, 380], [452, 393], [450, 397], [447, 397], [445, 388], [441, 370], [436, 352]]),
  m3: LF([[443.8, 326], [447, 323.5], [451, 323], [454, 327], [456, 338], [461, 355], [467, 372], [472, 386], [472, 392], [467, 394], [463, 387], [461, 376], [455, 356], [448, 340]]),
  m2: LF([[456, 320], [459, 316.5], [463, 316.8], [466, 322], [467.5, 332], [473, 346], [480, 362], [487, 378], [490, 388], [488, 394], [483, 394], [481, 382], [475, 362], [466, 343], [458.5, 329]]),
  m1: LF([[472, 342], [477, 335], [482, 331], [485, 334], [487, 341], [495, 354], [505, 368], [515, 384], [519, 391], [516, 399], [512, 401], [507, 395], [499, 379], [488, 361], [479, 350], [474, 347]]),
  p5: LF([[430, 403], [434, 401], [440, 405], [447, 411], [453, 417], [456.5, 422], [454, 424], [448, 420], [440, 412], [433, 408]]),
  p4: LF([[449, 398], [454, 395], [460, 399], [467, 407], [473, 415], [477, 423], [474.5, 424], [468, 416], [460, 407], [452, 402]]),
  p3: LF([[469, 396], [474, 392], [481, 395], [490, 403], [496, 411], [501, 420], [498, 421.5], [492, 414], [484, 403], [475, 399]]),
  p2: LF([[488, 394], [494, 389], [501, 393], [510, 404], [517, 413], [523, 424], [519, 426], [513, 416], [504, 402], [494, 398]]),
  p1: LF([[513, 396], [518, 389.5], [526, 389], [531, 394], [536, 399], [542, 402], [543, 407], [538, 411], [531, 409], [524, 407], [517, 403]]),
  p1b: LF([[538, 405], [543, 401.5], [548, 404], [555, 408], [559, 412], [556, 417], [548, 417], [541, 414], [537, 410]])
};
// skin of the leg and foot in one outline (front): the shank from the X-ray's soft-tissue edge, the foot from the render.
// The top part turns with the shank, the ankle's skin bends between the two.
var SKL = [[-128, -900], [-122, -560], [-104, -350], [-92, -220], [-78, -110], [-69, -50], [-68, -12], [-72, 16], [-69, 40], [-70, 66], [-80, 100], [-90, 140], [-94, 176], [-93, 210], [-90, 240]],
    SKR = [[92, 214], [86, 178], [84, 140], [80, 100], [73, 66], [67, 36], [69, 6], [66, -30], [64, -70], [66, -130], [76, -220], [88, -350], [106, -560], [112, -900]];
var TOES = [[[441, 398], [452, 401], [460, 411], [462.5, 422], [459, 430], [451, 432.5], [443, 428], [437, 417], [436, 405]], [[459, 398], [471, 401], [481, 411], [484, 422], [480, 430], [472, 431.5], [465, 427], [460, 415], [457, 404]], [[482, 396], [493, 398], [503, 409], [507, 420], [504, 429], [496, 431.5], [488, 428], [483, 416], [480, 404]], [[503, 396], [515, 400], [526, 411], [530, 423], [527, 431], [519, 433.5], [511, 430], [506, 418], [502, 405]], [[524, 388], [541, 393], [557, 402], [566, 415], [563, 428], [551, 435], [537, 434], [528, 427], [524, 412], [521, 398]]].map(LF);
function bend(p, inv) { return rot(p, inv * ease((46 - p[1]) / 84), [4, 6]); }
function skinPts(inv, swell) { var sw = swell || 0; return SKL.concat([[-84, 262], [-60, 284], [-20, 292], [20, 294], [60, 292], [90, 262]]).concat(SKR).map(function (p) { var d = Math.exp(-Math.pow((p[1] - 24) / 62, 2)) * sw, e = Math.exp(-Math.pow((p[1] - 140) / 90, 2)) * sw; return bend([p[0] + (p[0] < 0 ? -34 * d - 12 * e : 14 * d + 6 * e), p[1]], inv || 0); }); }

function fscale(o) { return { swell: o.swell || 0 }; }
// all the bones, ligaments, vessels and tendons, in the foot's frame; the shank turned by inv about the joint's centre
function ankleInside(o) {
  o = o || {}; var lg = o.bare ? function () { return ""; } : ligament, inv = o.inv || 0, tal = inv * .52, tear = o.tear || 0, bl = o.blood || 0, t = now(), S = "", sc = [4, 6], st = [2, 34];
  var sh = function (p) { return rot(p, inv, sc); }, ta = function (p) { return rot(p, tal, st); };
  var shank = function (inner) { return '<g transform="rotate(' + f(inv) + ' ' + sc[0] + ' ' + sc[1] + ')">' + inner + '</g>'; }, talus = function (inner) { return '<g transform="rotate(' + f(tal) + ' ' + st[0] + ' ' + st[1] + ')">' + inner + '</g>'; };
  // calcaneus behind, then the talus, the mortise, the midfoot and the rays
  S += bone(F.calc, { seed: 3, pits: 40, band: [[-70, 110], [-40, 118]], bandW: 18 });
  S += talus(bone(F.talusB, { seed: 5, pits: 6 }) + bone(F.talus, { seed: 4, pits: 34, inner: line(LF([[409, 286], [413, 280], [422, 274], [433, 271], [445, 274], [457, 282]]), CART, 9, ' opacity=".95"') + line(LF([[411, 284], [422, 276], [433, 273], [445, 276.5]]), "#ffffff", 2.4, ' opacity=".8"') + line(LF([[411, 291], [420, 296], [432, 305]]), BONED, 2.4) + hatchBand(LF([[426, 302], [438, 292], [452, 290]]), 14, .8) }));
  // interosseous membrane + the shank's bones
  var mem = ""; for (var i = 0; i < 70; i++) { var y = -820 + i * 11; mem += line([[-17, y], [-34, y + 15]], i % 2 ? "#d8cdb6" : "#f0e8d6", 1.5, ' opacity=".8"'); }
  S += shank(mem + bone(F.fibula, { seed: 7, pits: 34, pitY: [-34, 32], stria: 70, g: 'akcyl', inner: hatchBand([[-32, -40], [-30, 0], [-38, 22]], 7, .9), shine: [[-52, -330], [-51, -90], [-54, -20]], shineW: 4 }) +
    bone(F.tibia, { seed: 8, pits: 70, pitY: [-62, 12], stria: 130, g: 'akcyl', inner: line(XR([[58, 185], [64, 179], [68, 174.5], [76, 172.8], [86, 172], [91, 170.5]]), CART, 8, ' opacity=".95"') + line(XR([[69, 172.5], [78, 170.5], [88, 169.5]]), "#fff", 1.8, ' opacity=".8"') + line([[-10, -80], [2, -52], [14, -30]], BONED, 2, ' opacity=".7"') + hatchBand([[14, -320], [15, -120], [26, -60], [44, -20]], 12, .8), shine: [[4, -340], [4, -120], [10, -50]], shineW: 8 }) +
    // the front tibiofibular ligament ties the two bones
    lg([-12, -40], [-6, -14], [-44, -20], [-40, 6], { n: 16, seed: 41 }));
  // midfoot, metatarsals, toes: far to near
  ["cun1", "cun2", "cun3", "navic", "cuboid"].forEach(function (k, j) { S += bone(F[k], { seed: 20 + j, pits: 14 }); });
  [[[428, 342], [434, 338], [448, 392], [436, 398]], [[441, 334], [446, 338], [466, 390], [452, 392]], [[455, 332], [460, 334], [483, 390], [472, 388]], [[470, 344], [476, 350], [507, 394], [489, 388]]].forEach(function (q, j) { var p = LF(q), inn = ""; for (var z = 0; z < 26; z++) { var v = z / 26, a = [lerp(p[0][0], p[3][0], v), lerp(p[0][1], p[3][1], v)], b = [lerp(p[1][0], p[2][0], v), lerp(p[1][1], p[2][1], v)], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 13]; inn += line([a, m], z % 2 ? MUSD : MUSL, 1.3, ' opacity=".7"') + line([b, m], z % 2 ? MUSL : MUSD, 1.3, ' opacity=".7"'); }
    S += shape(p, "#a03a31", 1) + clipTo(p, inn) + vol(p, 'aks'); });
  ["m1", "m2", "m3", "m4", "m5"].forEach(function (k, j) { S += bone(F[k], { seed: 30 + j, pits: 8, stria: 22, slope: .3 - .08 * j, sw: 1.4 }); });
  ["p1b", "p1", "p2", "p3", "p4", "p5"].forEach(function (k, j) { S += bone(F[k], { seed: 50 + j, pits: j < 2 ? 8 : 3, sw: 1.3 }); if (j < 2) return; var q = F[k], m = q.length >> 1; [.36, .68].forEach(function (u) { var a = q[Math.round(u * m)], b = q[(q.length - Math.round(u * m)) % q.length]; S += line([a, b], INK, 1.2) + line([[a[0], a[1] + 2], [b[0], b[1] + 2]], CART, 2, ' opacity=".9"'); }); });
  // small straps between the midfoot bones
  [[[416, 300], [436, 304], [422, 306], [437, 310]], [[448, 312], [456, 311], [448, 319], [455, 319]], [[424, 334], [436, 330], [425, 340], [436, 337]], [[464, 300], [474, 316], [468, 298], [480, 314]], [[450, 322], [462, 316], [452, 328], [464, 323]]].forEach(function (q, j) { var p = LF(q); S += lg(p[0], p[2], p[1], p[3], { n: 9, seed: 60 + j, waist: .1 }); });
  // the deltoid on the inner side: a fan, slack when the foot rolls in
  var d0 = sh([42, 12]), d1 = sh([56, 6]), slack = clamp(inv / 45);
  S += lg(d0, d1, ta([50, 38]), ta([58, 26]), { n: 14, seed: 71, slack: slack * .6, sag: slack * 7 }) + lg(sh([48, 14]), sh([60, 4]), [62, 62], [78, 52], { n: 16, seed: 72, slack: slack * .6, sag: slack * 8 });
  // tendons to the toes, over the front of the joint
  if (o.tendons !== 0 && !o.bare) { var te = "", al = o.tendons == null ? 1 : o.tendons; [[[34, -860], [30, -330], [27, -80], [32, 10], [58, 66], [74, 118]], [[22, -860], [20, -330], [17, -90], [20, 12], [44, 110], [66, 200], [84, 258]], [[12, -860], [12, -330], [9, -90], [12, 14], [24, 110], [36, 246]], [[4, -860], [4, -330], [2, -90], [6, 16], [6, 110], [0, 250]]].forEach(function (p, j) {
      var P = p.map(function (q) { return bend(q, inv); }), wd = [6, 4.6, 3.4, 3.2][j]; te += line(P, INK, wd + 2) + line(P, "#c9c4b6", wd) + line(P.map(function (q) { return [q[0] - wd * .14, q[1]]; }), "#f3f0e7", wd * .6) + line(P.map(function (q) { return [q[0] - wd * .22, q[1]]; }), "#fff", wd * .22); }); S += G("", te, al); }
  // the outer side: the heel strap (CFL) under, then the front one (ATFL), the weakest
  var hot = o.hot == null ? clamp((inv - 14) / 26) * (1 - tear * .4) : o.hot, tE = clamp((tear - .45) / .55) * (o.cfl == null ? .55 : o.cfl);
  S += lg(sh([-62, 26]), sh([-46, 33]), [-68, 92], [-44, 98], { n: 20, seed: 81, hot: hot * .7, tear: tE, slack: inv < 4 ? .3 : 0, at: .45, order: -1 });
  // vessels round the outer ankle: artery red, veins blue, branching; they snap with the ligament
  var br = clamp((tear - .35) / .3), ves = [[[[-86, -860], [-80, -330], [-72, -90], [-74, -20], [-70, 24], [-54, 52], [-34, 80]], "#c22f34", 3], [[[-94, -860], [-88, -330], [-77, -80], [-76, 0], [-75, 40], [-78, 90], [-82, 150], [-78, 220]], "#41618f", 3.6], [[[-70, 24], [-52, 26], [-30, 30], [-14, 42]], "#c22f34", 2], [[[-78, 40], [-60, 50], [-40, 54], [-20, 62]], "#41618f", 2.2], [[[-54, 52], [-58, 74], [-50, 100]], "#c22f34", 2.2], [[[-74, -20], [-58, -6], [-44, -2]], "#c22f34", 2]];
  if (!o.bare) ves.forEach(function (v, j) { var P = v[0].map(function (q) { return bend(q, inv); }), cut = br > 0 && (j === 2 || j === 3 || j === 4);
    var draw = function (Q) { return line(Q, "#2a0d0d", v[2] + 1.4) + line(Q, v[1], v[2]) + line(Q.map(function (q) { return [q[0] - .7, q[1] - .7]; }), "#ffffff", v[2] * .25, ' opacity=".6"'); };
    if (!cut) S += draw(P); else { var h = Math.floor(P.length / 2); S += draw(P.slice(0, h + 1)) + (P.length - h > 2 ? draw(P.slice(h + 1)) : ''); } });
  var af = [sh([-56, -6]), sh([-46, 26]), ta([-12, 12]), ta([-8, 42])];
  var mid = [(af[0][0] + af[3][0]) / 2 - 3, (af[0][1] + af[3][1]) / 2]; // blood starts in the gap and runs down from it
  if (bl > 0) S += blood(mid[0] - 5, mid[1] + 34, 27, { seed: 12, k: bl * 1.25 - .25, n: 34, drips: 4 });
  S += lg(af[0], af[1], af[2], af[3], { n: 30, seed: 91, tear: tear, hot: hot, waist: .2 + inv * .003, slack: inv < 4 ? .25 : 0, at: .5 });
  if (bl > 0) S += blood(mid[0], mid[1] + 8, 15, { seed: 9, k: Math.min(1, bl * 1.5), n: 18, drips: 2, drops: 6 }) + blood(-60, 84, 15, { seed: 8, k: bl * 1.5 - .5, n: 14, drips: 2 });
  return S;
}
// the body of flesh round the bones: skin rim, a thin yellow fat layer, muscle fibres in the shank, deep red inside
function fleshBack(o) {
  o = o || {}; var inv = o.inv || 0, S = "", i, pts = skinPts(inv, o.swell), mus = "", webs = "";
  for (i = 0; i < 170; i++) { var x = -110 + rnd(i * 3) * 200, y = -860 + rnd(i * 7) * 780, L = 60 + rnd(i) * 80; mus += line([[x, y], [x - x * .05, y + L * .5], [x - x * .14, y + L]].map(function (q) { return bend(q, inv); }), rnd(i * 9) > .45 ? MUSD : MUSL, 1 + rnd(i * 2) * 1.8, ' opacity=".5"'); }
  for (i = 0; i < 60; i++) { var wx = -90 + rnd(i * 5) * 190, wy = 10 + rnd(i * 11) * 280; webs += line([[wx, wy], [wx + 8 - rnd(i) * 16, wy + 10], [wx + 14 - rnd(i * 3) * 28, wy + 24]], rnd(i * 13) > .5 ? "#7a2822" : "#cf7a6a", 1.2, ' opacity=".5"'); }
  function rim(p, inner, w) { var d = CR(p, true); return '<path d="' + d + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="3"/><path d="' + d + '" fill="url(#akflesh)"/>' + clipD(d, inner + '<path d="' + d + '" fill="none" stroke="' + FAT + '" stroke-width="' + 2.1 * w + '"/><path d="' + d + '" fill="none" stroke="#b9792b" stroke-width="' + 2 * w + '" stroke-dasharray="1.2 4.6" opacity=".5"/><path d="' + d + '" fill="none" stroke="#c98a5e" stroke-width="' + 1.15 * w + '"/><path d="' + d + '" fill="none" stroke="' + SKIN + '" stroke-width="' + w + '"/>'); }
  S += rim(pts, mus + webs, 9);
  TOES.forEach(function (T, j) { S += rim(T, webs, 7); });
  // where the toes meet the foot: the flesh runs through
  S += '<path d="' + CR(LF([[436, 398], [460, 398], [482, 396], [503, 394], [524, 388], [520, 402], [502, 408], [481, 409], [459, 409], [440, 408]]), true) + '" fill="#a5443a" filter="url(#aksoft)"/>';
  S += '<path d="' + CR(pts, true) + '" fill="#000" filter="url(#aksol)" opacity=".7"/>';
  return S;
}

// ════════ 2. THE OUTSIDE: the canvas shoe (front photo), the sock, the turned-up jeans ════════
function SP(p) { return p.map(function (q) { return [(q[0] - 182) * 2.5, (q[1] - 292) * 2.5]; }); }
var SH = {
  upper: SP([[154, 308], [152.5, 322], [150.5, 340], [147.5, 358], [145, 374], [144.5, 382], [148, 387], [156, 391], [180, 393], [205, 391.5], [215, 390], [219.5, 384], [220, 376], [217, 360], [213.5, 340], [211.5, 322], [209.5, 311], [200, 306.5], [188, 304.5], [175, 306]]),
  rubber: SP([[144.4, 377], [142, 386], [140, 396], [140.5, 405], [146, 411], [158, 414.5], [171, 417], [185, 418], [200, 416.5], [212, 413.5], [219.5, 409], [221.5, 400], [221, 388], [220, 377], [218.5, 385], [214, 389.5], [204, 391], [180, 392], [158, 390.5], [149, 387]]),
  stripe: SP([[144.6, 374], [145, 381], [149, 387], [157, 390], [180, 391.7], [204, 390.7], [214, 389], [218.8, 384], [220, 376]]),
  cap: SP([[153, 388], [159, 382], [166, 374.5], [174, 370.5], [184, 369], [196, 369.5], [204, 374.5], [210, 382], [214, 389]]),
  tongue: SP([[166, 311], [168, 340], [169, 372], [184, 369], [197, 370], [198, 340], [199, 310], [190, 302], [182, 300.5], [174, 302.5]]),
  qL: SP([[154, 308], [160, 309], [168, 312], [170, 330], [170.5, 350], [168, 370], [158, 381], [152, 387], [147, 385], [145, 376], [148, 356], [151, 338], [153, 320]]),
  qR: SP([[209.5, 311], [204, 310], [196.5, 313], [196, 332], [196.5, 352], [198, 369], [206, 377], [213, 388], [218, 384], [219.8, 376], [217, 358], [213.5, 338], [211.5, 322]])
};
var EYL = SP([[163.5, 319], [163.3, 330], [163, 341], [162.5, 351.5], [161.5, 361.5], [159.5, 371]]), EYR = SP([[202, 319], [203, 330], [203.8, 341], [204.6, 351.5], [205.6, 361.5], [208, 371]]);
function lace(a, b, sag) { var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (sag || 0)], P = [a, m, b]; var out = line(P, INK, 9.4) + line(P, "#d9d4c8", 7.4) + line(P.map(function (q) { return [q[0], q[1] - 1]; }), "#ffffff", 4.6), i; for (i = 1; i < 13; i++) { var t = i / 13, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t) + (sag || 0) * 4 * t * (1 - t) * .75; out += '<path d="M' + f(x - 1.6) + ' ' + f(y + 2.6) + ' l2.6 -5" stroke="#aaa395" stroke-width=".7"/>'; } return out; }
function shoeFront(o) {
  o = o || {}; var S = "", i, t = now(), inn = "";
  // sole and rubber
  S += solid(SH.upper, SHOE, 2.2, 'aks');
  S += clipTo(SH.upper, '<rect x="-110" y="20" width="220" height="260" fill="url(#akcanvas)"/>' + '<path d="' + CR(SP([[214, 312], [215, 340], [218, 370], [212, 386]]), false) + '" stroke="#8f8a9c" stroke-width="30" opacity=".35" fill="none" filter="url(#aksoft)"/>');
  // tongue
  S += solid(SH.tongue, "#efece4", 1.8, 'aks') + clipTo(SH.tongue, '<rect x="-60" y="10" width="120" height="200" fill="url(#akcanvas)"/><path d="' + CR(SP([[168, 318], [169, 345], [170, 370]]), false) + '" stroke="#2a2016" stroke-width="12" opacity=".3" fill="none" filter="url(#aksoft)"/><path d="' + CR(SP([[196, 318], [197, 345], [198, 370]]), false) + '" stroke="#2a2016" stroke-width="8" opacity=".25" fill="none" filter="url(#aksoft)"/>');
  // the toe box: canvas behind the bumper, creases where it bends
  var cap = SH.cap.concat(SP([[204, 391], [180, 392], [158, 390.5]])); S += solid(cap, "#f3f0e8", 1.8, 'aks') + clipTo(cap, '<rect x="-90" y="180" width="190" height="80" fill="url(#akcanvas)"/>' + '<path d="' + CR(SP([[160, 389], [182, 391], [208, 389]]), false) + '" stroke="#6f6a5c" stroke-width="12" opacity=".35" fill="none" filter="url(#aksoft)"/>');
  S += line(SP([[172, 376], [184, 374.5], [196, 376]]), "#b5ae9f", 1.6) + line(SP([[168, 381], [184, 379], [201, 381]]), "#b5ae9f", 1.4, ' opacity=".8"');
  // the two quarters with double stitching and eyelets
  [SH.qL, SH.qR].forEach(function (q, z) { S += solid(q, "#fbfaf5", 1.9, 'aks') + clipTo(q, '<rect x="-110" y="20" width="220" height="260" fill="url(#akcanvas)"/>' + '<path d="' + CR(q, true) + '" fill="none" stroke="#8d8676" stroke-width="7"/><path d="' + CR(q, true) + '" fill="none" stroke="#fbfaf5" stroke-width="5.4"/><path d="' + CR(q, true) + '" fill="none" stroke="#8d8676" stroke-width="11.5" stroke-dasharray="3.4 2.6" opacity="0"/>' + hatchBand(z ? SP([[214, 330], [217, 356], [218, 380]]) : SP([[150, 356], [148, 372], [150, 384]]), 11, .55)); });
  var stL = SP([[166, 313], [168, 330], [168.4, 350], [166.2, 369], [157, 379.5]]), stR = SP([[198.4, 314], [198, 332], [198.6, 351], [200, 368], [207.6, 376]]);
  [stL, stR].forEach(function (q) { S += line(q, "#9a9282", 1.1, ' stroke-dasharray="3.6 2.4"') + line(q.map(function (p) { return [p[0] + (p[0] < 0 ? -3.4 : 3.4), p[1] + 1]; }), "#9a9282", 1.1, ' stroke-dasharray="3.6 2.4"'); });
  // eyelets and laces, bottom to top, each strap over the one below
  EYL.concat(EYR).forEach(function (p) { S += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="4.6" fill="#b9bfc3" stroke="' + INK + '" stroke-width="1.3"/><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2" fill="#2a2016"/><path d="M' + f(p[0] - 3) + ' ' + f(p[1] - 1.6) + ' a3.4 3.4 0 0 1 3 -2" stroke="#fff" stroke-width="1.1" fill="none"/>'; });
  for (i = 5; i >= 0; i--) { S += '<path d="M' + f(EYL[i][0] + 3) + ' ' + f(EYL[i][1] + 5) + ' L' + f(EYR[i][0] - 3) + ' ' + f(EYR[i][1] + 5) + '" stroke="#2a2016" stroke-width="7" opacity=".25" filter="url(#aksoft)"/>'; if (i > 0) S += lace(EYR[i], EYL[i - 1], 1) ; S += lace(EYL[i], i > 0 ? EYR[i - 1] : EYR[0], 1); }
  // rubber: bumper, foxing, the red line, the grip texture at the tip
  S += solid(SH.rubber, RUB, 2.2, 'aks') + clipTo(SH.rubber, '<path d="' + CR(SP([[142, 405], [160, 412], [184, 414], [208, 411], [221, 404]]), false) + '" stroke="#8a8373" stroke-width="13" opacity=".45" fill="none" filter="url(#aksoft)"/>' + line(SP([[141, 399], [152, 405], [172, 407.6], [186, 408], [204, 406.6], [216, 403], [221, 398]]), "#a39c8b", 1.5) + line(SP([[141, 401], [152, 407], [172, 409.4], [186, 409.8], [204, 408.4], [216, 405], [221, 400]]), "#fff", 1.4) +
    (function () { var g = ""; for (var r = 0; r < 4; r++) for (var c = 0; c < 34; c++) { var u = c / 33, x = lerp(150, 213, u), y = 410 + r * 1.9 + 3.6 * Math.sin(u * Math.PI); g += '<path d="M' + SP([[x, y]])[0].map(f).join(" ") + ' l2 -2 l2 2 l-2 2 z" fill="#cbc5b6" stroke="#8d8676" stroke-width=".5"/>'; } return g; })() + hatchBand(SP([[200, 412], [216, 407], [221, 392]]), 14, .7) + line(SP([[146, 392], [158, 397], [180, 399]]), "#fff", 7, ' opacity=".8" filter="url(#aksoft)"'));
  S += line(SH.stripe, "#5a0f12", 5.6) + line(SH.stripe, "#d0342c", 4.2) + line(SH.stripe.map(function (p) { return [p[0], p[1] - 1]; }), "#f28a7c", 1.1);
  // street dirt on the rubber
  for (i = 0; i < 40; i++) { var dx = -95 + rnd(i * 3) * 190, dy = 262 + rnd(i * 7) * 44; S += clipTo(SH.rubber, '<circle cx="' + f(dx) + '" cy="' + f(dy) + '" r="' + f(.7 + rnd(i) * 1.6) + '" fill="#8a7a5e" opacity=".5"/>'); }
  // collar opening with its lining, and the bow
  var sw = Math.sin(t * 2.1) * 1.5 + (o.flap || 0) * 10;
  function loop(P, w) { return line(P, INK, w + 3) + line(P, "#d9d4c8", w) + line(P, "#ffffff", w * .55); }
  S += loop(SP([[184, 316], [172, 310], [158, 309], [145, 312 + sw * .3], [137, 317 + sw * .5], [142, 322 + sw * .5], [156, 320], [172, 318], [184, 317]]), 7.4) + loop(SP([[184, 316], [196, 311], [208, 312], [219, 317 + sw * .3], [223, 323 + sw * .5], [217, 325 + sw * .4], [205, 321], [184, 317]]), 7.4) +
    loop(SP([[184, 317], [193, 326], [202, 336], [211, 346 + sw], [217, 353 + sw]]), 7.4) + loop(SP([[183, 317], [175, 327], [166, 335 + sw * .5], [158, 346 + sw]]), 7.4) +
    solid(SP([[178, 312], [184, 310.5], [190, 312], [191, 318], [187, 322], [181, 322], [177, 318]]), "#f7f5ef", 1.8);
  var ag = SP([[217, 353 + sw]])[0], ag2 = SP([[158, 346 + sw]])[0]; S += line([ag, [ag[0] + 8, ag[1] + 9]], INK, 8) + line([ag, [ag[0] + 8, ag[1] + 9]], "#cfd4d6", 5.4) + line([ag2, [ag2[0] - 7, ag2[1] + 9]], INK, 8) + line([ag2, [ag2[0] - 7, ag2[1] + 9]], "#cfd4d6", 5.4);
  return S;
}
function BP(p, inv) { return p.map(function (q) { return bend(q, inv); }); }
function sockFront(inv) {
  var P = BP([[-60, -150], [-58, -100], [-60, -60], [-64, -28], [-69, 4], [-70, 40], [-40, 46], [0, 34], [40, 38], [68, 48], [69, 10], [66, -20], [60, -60], [56, -100], [58, -150]], inv), inn = "", i;
  inn += '<g transform="rotate(' + f(inv * .6) + ' 4 6)"><rect x="-160" y="-260" width="320" height="340" fill="url(#akrib)"/></g>';
  [[-34, 5], [-8, 6], [16, 5]].forEach(function (r, z) { inn += line(BP([[-80, r[0] - 8], [-30, r[0] + 6], [10, r[0] + 9], [50, r[0] + 3], [80, r[0] - 6]], inv), "#8c5a10", r[1], ' opacity=".5" filter="url(#aksoft)"') + line(BP([[-70, r[0] - 5], [-30, r[0] + 5], [10, r[0] + 8], [46, r[0] + 3], [72, r[0] - 5]], inv), "#8c5a10", 1.6) + line(BP([[-60, r[0] - 9], [-30, r[0] - 1], [6, r[0] + 1]], inv), "#ffe09a", 3, ' opacity=".7"'); });
  if (inv > 12) for (i = 0; i < 5; i++) { var y = -8 + i * 11; inn += line(BP([[70, y], [48, y + 5], [22 - i * 3, y + 3]], inv), "#8c5a10", 2, ' opacity="' + f(clamp((inv - 12) / 20) * .9) + '"'); }
  inn += band(BP([[64, -120], [58, -40], [66, 40]], inv), 30, "#6b4208", .55, 1) + '<path d="' + CR(BP([[-60, 44], [0, 34], [66, 48]], inv), false) + '" stroke="#3a2408" stroke-width="16" opacity=".5" fill="none" filter="url(#aksoft)"/>';
  return solid(P, SOCK, 2.2, 'aks') + clipTo(P, inn);
}
function jeansFront(inv) {
  var leg = BP([[-190, -900], [-150, -560], [-122, -380], [-104, -250], [-96, -160], [-40, -148], [30, -148], [92, -160], [98, -250], [116, -380], [146, -560], [190, -900]], inv), cuff = BP([[-102, -164], [-103, -134], [-100, -100], [-97, -84], [-60, -74], [0, -70], [60, -75], [96, -86], [99, -110], [101, -140], [99, -166], [50, -154], [0, -151], [-56, -154]], inv), inn = "", c = "", i;
  inn += '<g transform="rotate(' + f(inv) + ' 4 6)"><rect x="-260" y="-920" width="520" height="800" fill="url(#aktwill)"/></g>';
  inn += band(BP([[-26, -900], [-22, -500], [-18, -300], [-14, -150]], inv), 84, "#b9d3ec", .42, 1) + band(BP([[160, -900], [106, -380], [90, -150]], inv), 62, "#14253c", .6, 1) + band(BP([[-180, -900], [-124, -380], [-102, -150]], inv), 26, "#14253c", .4, 1);
  for (i = 0; i < 260; i++) { var fx = -110 + rnd(i * 3) * 220, fy = -900 + rnd(i * 7) * 740, fl = 6 + rnd(i) * 22; inn += line(BP([[fx, fy], [fx + rnd(i * 5) * 3 - 1.5, fy + fl]], inv), i % 3 ? "#c4daf0" : "#1c3048", .9, ' opacity=".35"'); }
  [[-196, 0], [-226, 1], [-262, 0], [-306, 1], [-356, 0], [-410, 1]].forEach(function (y, z) { var d = y[1] ? 1 : -1; inn += line(BP([[d * 104, y[0] - 14], [d * 56, y[0] + 6], [d * 4, y[0] + 12], [-d * 40, y[0] + 4]], inv), "#1c3048", 9, ' opacity=".5" filter="url(#aksoft)"') + line(BP([[d * 100, y[0] - 13], [d * 56, y[0] + 5], [d * 10, y[0] + 11]], inv), "#1c3048", 2) + line(BP([[d * 92, y[0] - 20], [d * 52, y[0] - 3], [d * 12, y[0] + 3]], inv), "#b9d2ea", 3.4, ' opacity=".6"'); });
  var seam = BP([[-92, -900], [-84, -560], [-76, -380], [-70, -250], [-68, -150]], inv); inn += line(seam, "#1c3048", 7) + line(seam, "#4d709a", 4.6) + line(seam.map(function (p) { return [p[0] + 6, p[1]]; }), "#d98a3a", 1.7, ' stroke-dasharray="6 3.4"') + line(seam.map(function (p) { return [p[0] + 11, p[1]]; }), "#d98a3a", 1.7, ' stroke-dasharray="6 3.4"');
  c += '<g transform="rotate(' + f(inv) + ' 4 6)"><g opacity=".55"><rect x="-140" y="-190" width="280" height="140" fill="url(#aktwill)"/></g></g>' + line(BP([[-104, -122], [-50, -110], [0, -107], [50, -110], [104, -124]], inv), "#4d6a8a", 3) + line(BP([[-104, -118], [-50, -106], [0, -103], [50, -106], [104, -120]], inv), "#e6eff8", 2, ' opacity=".8"') + line(BP([[-104, -92], [-50, -82], [0, -78], [50, -83], [104, -94]], inv), "#d98a3a", 1.8, ' stroke-dasharray="6 3.4"') +
    line(BP([[-72, -158], [-72, -80]], inv), "#4d6a8a", 6) + line(BP([[-72, -158], [-72, -80]], inv), "#c9d9ea", 3.4) + band(BP([[90, -162], [88, -82]], inv), 34, "#1c3048", .5, 1) + line(BP([[-28, -140], [-22, -122], [-30, -108]], inv), "#5b7897", 2) + line(BP([[40, -146], [34, -126], [42, -106]], inv), "#5b7897", 2);
  for (i = 0; i < 46; i++) { var u = i / 45, x = lerp(-97, 96, u), y = -84 + 13 * Math.sin(u * Math.PI), q = bend([x, y], inv), a = rnd(i * 3) - .5; c += ''; }
  return solid(leg, JEAN, 2.4, 'akcyl') + clipTo(leg, inn) + '<path d="' + CR(BP([[-100, -170], [0, -158], [98, -170]], inv), false) + '" stroke="#101c2c" stroke-width="16" opacity=".5" fill="none" filter="url(#aksoft)"/>' + solid(cuff, CUFF, 2.4, 'aks') + clipTo(cuff, c) + '<path d="' + CR(cuff, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
}
// the whole front ankle. o.cut 0 dressed .. 1 opened up (bones, ligaments), the shoe and jeans left as a faint outline
function footFront(o) {
  o = o || {}; var cut = o.cut || 0, inv = o.inv || 0, S = "";
  if (cut > 0) S += fleshBack(o) + ankleInside(o);
  if (cut < 1) S += G("", sockFront(inv) + jeansFront(inv) + (o.yaw ? G('translate(0 40) skewX(' + f(o.yaw * .3) + ') translate(0 -40)', shoeFront(o)) : shoeFront(o)), 1 - cut); // o.yaw: the toes turning in, degrees
  if (cut > 0 && o.ghost !== 0) S += G("", '<path d="' + CR(SH.upper, true) + '" fill="#fff" fill-opacity=".05" stroke="#fdf6e6" stroke-width="2.4" stroke-dasharray="9 6"/><path d="' + CR(SH.rubber, true) + '" fill="#fff" fill-opacity=".1" stroke="#fdf6e6" stroke-width="2.4" stroke-dasharray="9 6"/>', cut * (o.ghost == null ? .8 : o.ghost));
  return S;
}

// ════════ 3. THE STREET: a painted kerb running past the foot, asphalt below it, paving above ════════
// a ground point: X = screen x at the foot's depth, z = depth (1 at the foot, > 1 further), h = px below the kerb's top there
var VP = [-90, 30], FY = 640;
function gp(X, z, h) { return [VP[0] + (X - VP[0]) / z, VP[1] + (FY + (h || 0) - VP[1]) / z]; }
function street(o) {
  o = o || {}; var S = "", i, j, KE = o.edge == null ? 318 : o.edge, KW = 150, KH = 124, near = .74, id = "akst" + (++CID), W = 640;
  var road = "", pave = "", kerb = "", face = "";
  // asphalt
  road += '<rect x="-20" y="-20" width="700" height="840" fill="#6b6862"/>';
  for (i = 0; i < 2600; i++) { var z = 1 / (.12 + 1.24 * rnd(i * 1.3)), X = -900 + rnd(i * 2.9) * 1300, p = gp(X, z, KH), r = (2 + Math.pow(rnd(i * 5), 2) * 8) / z; if (p[0] < -10 || p[0] > 660 || p[1] > 800) continue; var c = ["#4a4843", "#8d8981", "#a9a498", "#57544e", "#c2bcae"][Math.floor(rnd(i * 7) * 5)]; road += '<path d="M' + f(p[0] - r) + ' ' + f(p[1]) + ' L' + f(p[0] - r * .3) + ' ' + f(p[1] - r * .6) + ' L' + f(p[0] + r * .8) + ' ' + f(p[1] - r * .4) + ' L' + f(p[0] + r) + ' ' + f(p[1] + r * .3) + ' L' + f(p[0]) + ' ' + f(p[1] + r * .6) + ' Z" fill="' + c + '" opacity=".8"/>'; }
  [[[40, .9], [90, 1], [70, 1.2], [140, 1.4], [120, 1.7]], [[-120, .95], [-60, 1.1], [-90, 1.35]], [[200, .86], [150, .98], [170, 1.12]]].forEach(function (cr) { var P = [], u, v; for (u = 0; u < cr.length - 1; u++) for (v = 0; v < 6; v++) P.push(gp(lerp(cr[u][0], cr[u + 1][0], v / 6) + (rnd(u * 9 + v * 3 + cr[0][0]) - .5) * 34, lerp(cr[u][1], cr[u + 1][1], v / 6), KH)); road += '<g>' + line(P, "#24221e", 3.4) + line(P.map(function (q) { return [q[0] + 1.6, q[1] + 1.6]; }), "#a5a094", 1.1) + '</g>'; });
  road += '<path d="M' + [gp(KE, near, KH), gp(KE, 12, KH), gp(KE - 90, 12, KH), gp(KE - 90, near, KH)].map(function (q) { return q.map(f).join(" "); }).join(" L") + ' Z" fill="#1d1b18" opacity=".55" filter="url(#aksoft2)"/>';
  // paving slabs with bevels, chips and dust
  pave += '<rect x="-20" y="-20" width="700" height="840" fill="#b7a98f"/>'; var T = 170;
  for (i = 0; i < 9; i++) for (j = 0; j < 22; j++) { var X0 = KE + KW + 8 + i * T, z0 = .5 + j * .34, a = [gp(X0, z0), gp(X0 + T - 7, z0), gp(X0 + T - 7, z0 + .315), gp(X0, z0 + .315)]; if (a[3][0] > 700 || a[0][1] < 20) continue;
    var sh = rnd(i * 13 + j * 7), cc = (i + j) % 2 ? mixc("#c9bb9f", "#ad9d80", sh) : mixc("#b8695a", "#9d5446", sh); pave += poly(a, cc, 1.4 / z0) + '<path d="M' + a[0].map(f).join(" ") + ' L' + a[3].map(f).join(" ") + ' L' + a[2].map(f).join(" ") + '" stroke="#fff3da" stroke-width="' + f(3.2 / z0) + '" fill="none" opacity=".55"/><path d="M' + a[0].map(f).join(" ") + ' L' + a[1].map(f).join(" ") + ' L' + a[2].map(f).join(" ") + '" stroke="#3a2c1c" stroke-width="' + f(3.6 / z0) + '" fill="none" opacity=".5"/>';
    for (var q = 0; q < 16; q++) { var g = gp(X0 + rnd(i * 31 + j * 17 + q) * (T - 12), z0 + rnd(i * 7 + j * 3 + q * 5) * .3); pave += '<circle cx="' + f(g[0]) + '" cy="' + f(g[1]) + '" r="' + f((.8 + rnd(q) * 1.6) / z0) + '" fill="' + (q % 3 ? "#6d5a40" : "#f0e4ca") + '" opacity=".5"/>'; } }
  // the kerb stones, painted black and white in turn, chipped to the concrete
  var zs = [.42, .86, 1.62, 2.38, 3.14, 3.9, 4.66, 5.42, 6.2, 7, 7.8, 8.6, 9.4];
  for (i = zs.length - 2; i >= 0; i--) { var za = zs[i] + .012, zb = zs[i + 1] - .012, white = i % 2 === 0, col = white ? "#efeade" : "#33312d", colF = white ? "#cfc8b8" : "#211f1c";
    var top = [gp(KE, za), gp(KE + KW, za), gp(KE + KW, zb), gp(KE, zb)], fc = [gp(KE, za, 7), gp(KE, zb, 7), gp(KE, zb, KH), gp(KE, za, KH)];
    var A = poly(fc, colF, 0), B = poly(top, col, 0), k, tx = "", fx = "";
    for (k = 0; k < 90; k++) { var zz = lerp(za, zb, rnd(i * 91 + k)), g1 = gp(KE + rnd(i * 17 + k * 3) * KW, zz), rr = (.8 + rnd(k * 5) * 2) / zz; tx += '<circle cx="' + f(g1[0]) + '" cy="' + f(g1[1]) + '" r="' + f(rr) + '" fill="' + (white ? (k % 2 ? "#b5ab98" : "#fffdf5") : (k % 2 ? "#5b5750" : "#121110")) + '" opacity=".7"/>'; var g2 = gp(KE, zz, 8 + rnd(k * 7 + i) * (KH - 12)); fx += '<circle cx="' + f(g2[0]) + '" cy="' + f(g2[1]) + '" r="' + f(rr) + '" fill="' + (white ? "#a39a87" : "#4d4943") + '" opacity=".7"/>'; }
    for (k = 0; k < 9; k++) { var zc = lerp(za + .05, zb - .05, rnd(i * 23 + k * 7)), onE = k < 6, xc = onE ? KE + 3 : KE + rnd(i * 3 + k) * KW, hc = onE ? 0 : 0, base = gp(xc, zc, hc), R = (7 + rnd(k * 9 + i) * 13) / zc, C = []; for (var v = 0; v < 9; v++) { var an = v / 9 * 6.28; C.push([base[0] + Math.cos(an) * R * (.7 + .6 * rnd(k * 40 + v)), base[1] + Math.sin(an) * R * (.45 + .35 * rnd(k * 50 + v))]); } tx += shape(C, "#a29a8a", .8 / zc) + clipTo(C, C.map(function (h, w) { return '<circle cx="' + f(lerp(base[0], h[0], .6)) + '" cy="' + f(lerp(base[1], h[1], .6)) + '" r="' + f(1.6 / zc) + '" fill="' + (w % 2 ? "#6f685b" : "#d8d0bf") + '"/>'; }).join("")); }
    face += A + fx + poly(fc, "none", 1.8 / za); kerb += B + tx + poly(top, "none", 1.8 / za) +
      '<path d="M' + gp(KE, za, 3).map(f).join(" ") + ' L' + gp(KE, zb, 3).map(f).join(" ") + '" stroke="' + (white ? "#fffdf6" : "#8a857a") + '" stroke-width="' + f(9 / ((za + zb) / 2)) + '" stroke-linecap="butt"/><path d="M' + gp(KE, za, 7).map(f).join(" ") + ' L' + gp(KE, zb, 7).map(f).join(" ") + '" stroke="' + INK + '" stroke-width="' + f(1.4 / za) + '"/>'; }
  face += '<path d="M' + [gp(KE, .42, 0), gp(KE, 10, 0), gp(KE, 10, KH), gp(KE, .42, KH)].map(function (q) { return q.map(f).join(" "); }).join(" L") + ' Z" fill="#1a1712" opacity=".25"/>';
  var clR = [gp(KE, .3, KH), gp(KE, 30, KH), [-40, 0], [-40, 900]], clP = [gp(KE + KW, .3), gp(KE + KW, 30), [700, -40], [900, 900]];
  function pd(P) { return "M" + P.map(function (q) { return q.map(f).join(" "); }).join(" L") + " Z"; }
  S += clipD(pd(clR), road) + clipD(pd(clP), pave) + '<path d="' + pd([gp(KE + KW + 9, .3), gp(KE + KW + 9, 20), gp(KE, 20), gp(KE, .3)]) + '" fill="#4b443a"/><path d="' + pd([gp(KE, .3), gp(KE, 20), gp(KE, 20, KH), gp(KE, .3, KH)]) + '" fill="#3a342c"/>' + face + kerb;
  // grass and a crushed can's worth of life at the joint
  [[.98, 0], [1.62, 1], [2.38, 2]].forEach(function (g, n) { for (var k = 0; k < 14; k++) { var b = gp(KE + KW + 2 + rnd(k + n * 9) * 6, g[0] + (rnd(k * 3 + n) - .5) * .12), L = (16 + rnd(k * 7 + n) * 22) / g[0], a = -1.57 + (rnd(k * 5 + n) - .5) * 1.4 + Math.sin(now() * 1.4 + k) * .03; if (n === 0) continue; S += line([b, [b[0] + Math.cos(a) * L * .6, b[1] + Math.sin(a) * L * .6], [b[0] + Math.cos(a + .3) * L, b[1] + Math.sin(a + .3) * L * .9]], k % 2 ? "#5e7a35" : "#7f9a4a", 2.2 / g[0]); } });
  if (o.shadow !== 0) { var sx = o.shadowX || 0; S += '<g filter="url(#aksoft2)" opacity=".5"><ellipse cx="' + f(340 + sx) + '" cy="' + f(FY + 4) + '" rx="120" ry="24" fill="#120f0b"/><path d="M' + [gp(KE + 10, 1.02), gp(KE + KW + 30, 1.05), gp(KE + KW + 420, 1.9), gp(KE + KW + 220, 1.95)].map(function (q) { return q.map(f).join(" "); }).join(" L") + ' Z" fill="#120f0b"/></g>'; }
  // the scene fades into the paper at the top
  return '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="' + (o.fade0 == null ? .16 : o.fade0) + '" stop-color="#000"/><stop offset="' + (o.fade1 == null ? .42 : o.fade1) + '" stop-color="#fff"/></linearGradient><mask id="' + id + '"><rect x="-20" y="0" width="' + (W + 60) + '" height="800" fill="url(#' + id + 'g)"/></mask><g mask="url(#' + id + ')">' + S + '</g>';
}

// ════════ 4. THE SWOLLEN, BRUISED FOOT (after a photo of a man on a kerb): o.swell, o.bruise 0..1, o.old 0..1 (turning yellow-green) ════════
function BR(p) { return p.map(function (q) { return [(q[0] - 146) * 2.18, (q[1] - 186) * 2.18 + 26]; }); }
// asphalt seen from a low camera, y0 (far) to y1 (near)
function asphalt(y0, y1, n, seed) { var S = '<rect x="-20" y="' + y0 + '" width="700" height="' + (y1 - y0) + '" fill="#6b6862"/>', i; for (i = 0; i < (n || 1500); i++) { var u = Math.pow(rnd(i * 1.3 + (seed || 0)), .7), y = lerp(y0, y1, u), x = -10 + rnd(i * 2.9 + (seed || 0)) * 680, k = .25 + u * 1.1, r = (2 + Math.pow(rnd(i * 5), 2) * 9) * k, c = ["#4a4843", "#8d8981", "#a9a498", "#57544e", "#c2bcae", "#3a3834"][Math.floor(rnd(i * 7) * 6)];
    S += '<path d="M' + f(x - r) + ' ' + f(y) + ' L' + f(x - r * .3) + ' ' + f(y - r * .55) + ' L' + f(x + r * .8) + ' ' + f(y - r * .4) + ' L' + f(x + r) + ' ' + f(y + r * .25) + ' L' + f(x) + ' ' + f(y + r * .5) + ' Z" fill="' + c + '" opacity=".85"/>' + (r > 5 ? '<path d="M' + f(x - r * .3) + ' ' + f(y - r * .5) + ' L' + f(x + r * .8) + ' ' + f(y - r * .38) + '" stroke="#e6e0d0" stroke-width="' + f(r * .12) + '" opacity=".6"/>' : ''); } return S; }
// the kerb seen square on from the road: painted face, worn top edge, paving behind
function kerbFront(yT, yB, o) { o = o || {}; var S = "", i, k, x = -60, w = 236; 
  for (i = 0; i < 4; i++) { var white = i % 2 === (o.first || 0), x0 = x + i * w, top = [[x0 + 2, yT], [x0 + w - 3, yT], [x0 + w - 6, yT - 26], [x0 + 6, yT - 26]], fc = [[x0 + 2, yT], [x0 + w - 3, yT], [x0 + w - 3, yB], [x0 + 2, yB]]; S += poly(fc, white ? "#e6dfcf" : "#2b2926", 2) + poly(top, white ? "#fbf7ec" : "#45423d", 1.6); var tx = "";
    for (k = 0; k < 120; k++) tx += '<circle cx="' + f(x0 + rnd(i * 13 + k) * w) + '" cy="' + f(yT + rnd(i * 7 + k * 3) * (yB - yT)) + '" r="' + f(.7 + rnd(k) * 1.8) + '" fill="' + (white ? (k % 2 ? "#b0a591" : "#fffdf5") : (k % 2 ? "#5e5a52" : "#121110")) + '" opacity=".7"/>';
    for (k = 0; k < 9; k++) { var cx = x0 + rnd(i * 23 + k * 7) * w, cy = k < 6 ? yT + rnd(k) * 8 : lerp(yT, yB, rnd(k * 3 + i)), R = 8 + rnd(k * 9 + i) * 15, C = []; for (var v = 0; v < 9; v++) { var an = v / 9 * 6.28; C.push([cx + Math.cos(an) * R * (.7 + .6 * rnd(k * 40 + v + i)), cy + Math.sin(an) * R * (.45 + .35 * rnd(k * 50 + v))]); } tx += shape(C, "#a29a8a", 1) + C.map(function (h, z) { return '<circle cx="' + f(lerp(cx, h[0], .6)) + '" cy="' + f(lerp(cy, h[1], .6)) + '" r="1.6" fill="' + (z % 2 ? "#6f685b" : "#d8d0bf") + '"/>'; }).join(""); }
    tx += '<path d="M' + x0 + ' ' + (yT + 4) + ' H' + (x0 + w) + '" stroke="#fff" stroke-width="5" opacity="' + (white ? .8 : .25) + '"/><rect x="' + x0 + '" y="' + (yB - 34) + '" width="' + w + '" height="34" fill="#1a1712" opacity=".35"/><rect x="' + x0 + '" y="' + (yB - 13) + '" width="' + w + '" height="13" fill="#1a1712" opacity=".4"/>'; S += clipD("M" + fc.map(function (q) { return q.join(" "); }).join(" L") + " Z", tx) + poly(fc, "none", 2); }
  return S; }
var FT = { out: BR([[250, 262], [253, 276], [257, 288], [263, 302], [269, 318], [276, 333], [283, 345], [291, 356], [300, 367], [314, 379], [330, 390], [348, 401], [366, 411], [384, 420], [397, 426], [409, 431], [417, 435], [420.5, 440], [419, 446], [413, 449], [411, 453], [411, 458], [406, 461.5], [402, 463], [399, 466.5], [393, 467], [389, 468], [384, 470.5], [376, 469.5], [371, 468.5], [366, 473], [356, 472], [344, 467], [328, 462], [311, 457], [294, 451], [275, 445], [255, 439], [238, 433], [222, 427], [207, 419], [195, 409], [187, 397], [184, 384], [187, 371], [192, 358], [192, 343], [187, 325], [180, 306], [172, 288], [168, 274]]) };
// one shoe standing on the ground, three-quarter side view (outline from the same photo, drawn as the canvas shoe)
function shoeSide(o) {
  o = o || {}; var up = BR([[288, 333], [302, 332], [318, 327], [332, 317], [343, 314], [352, 318], [362, 311], [374, 314], [386, 324], [398, 334], [410, 341], [428, 346], [443, 352], [452, 361], [451, 370], [430, 377], [396, 378], [360, 374], [326, 366], [300, 357], [287, 346]]), so = BR([[284, 340], [290, 351], [306, 361], [332, 369], [364, 376], [398, 380], [430, 379], [452, 370], [457, 366], [455, 377], [442, 386], [420, 391], [392, 391], [358, 387], [326, 378], [300, 369], [287, 360]]), S = "", i;
  if (o.shadow !== 0) S += '<ellipse cx="' + f(BR([[372, 388]])[0][0]) + '" cy="' + f(BR([[372, 390]])[0][1]) + '" rx="200" ry="22" fill="#120f0b" opacity=".5" filter="url(#aksoft2)"/>';
  if (o.ow) S += [up, so, BR([[289, 333], [302, 326], [320, 315], [338, 307], [351, 312], [349, 322], [330, 330], [306, 337]])].map(function (p) { return shape(p, INK, o.ow); }).join(""); // a heavier outline when it is drawn small
  // the dark opening and the lining, the sock stuffed inside
  S += solid(BR([[289, 333], [302, 326], [320, 315], [338, 307], [351, 312], [349, 322], [330, 330], [306, 337]]), "#6b6354", 1.8);
  S += solid(BR([[300, 330], [296, 312], [304, 298], [316, 302], [322, 290], [334, 292], [340, 304], [338, 320], [322, 330]]), SOCK, 2) + clipTo(BR([[300, 330], [296, 312], [304, 298], [316, 302], [322, 290], [334, 292], [340, 304], [338, 320], [322, 330]]), '<g transform="rotate(12 380 280)"><rect x="300" y="200" width="160" height="160" fill="url(#akrib)"/></g>' + line(BR([[304, 300], [312, 312], [310, 328]]), "#8c5a10", 2.4) + line(BR([[322, 293], [324, 308], [320, 324]]), "#8c5a10", 2.4));
  S += solid(up, SHOE, 2.2, 'aks') + clipTo(up, '<rect x="280" y="240" width="420" height="240" fill="url(#akcanvas)"/>' + line(BR([[352, 318], [348, 336], [336, 352], [326, 365]]), "#8d8676", 2) + line(BR([[355, 319], [351, 337], [339, 353], [329, 366]]), "#8d8676", 1.1, ' stroke-dasharray="3.6 2.4"') + line(BR([[404, 340], [398, 352], [392, 366], [390, 378]]), "#8d8676", 2) + line(BR([[290, 342], [300, 344], [316, 340]]), "#8d8676", 1.4) + hatchBand(BR([[300, 354], [340, 366], [400, 374], [446, 366]]), 18, .7));
  for (i = 0; i < 5; i++) { var a = BR([[lerp(356, 397, i / 4), lerp(324, 352, i / 4)]])[0], b = BR([[lerp(366, 404, i / 4), lerp(312, 340, i / 4)]])[0]; S += lace(a, b, 2) + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="4.2" fill="#b9bfc3" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="1.8" fill="#2a2016"/>'; }
  S += line(BR([[362, 316], [352, 330], [346, 344], [350, 356]]), INK, 8.4) + line(BR([[362, 316], [352, 330], [346, 344], [350, 356]]), "#f7f5ef", 5.8) + line(BR([[366, 314], [378, 306], [386, 312], [378, 322], [367, 318]]), INK, 8.4) + line(BR([[366, 314], [378, 306], [386, 312], [378, 322], [367, 318]]), "#f7f5ef", 5.8);
  S += solid(so, RUB, 2.2, 'aks') + clipTo(so, line(BR([[288, 354], [306, 366], [332, 374], [364, 381], [398, 385], [432, 384], [454, 374]]), "#a39c8b", 1.6) + hatchBand(BR([[300, 368], [340, 382], [400, 390], [446, 384]]), 12, .7)) + line(BR([[285, 342], [291, 352], [306, 361], [332, 369], [364, 376], [398, 380], [430, 379], [452, 370]]), "#5a0f12", 5) + line(BR([[285, 342], [291, 352], [306, 361], [332, 369], [364, 376], [398, 380], [430, 379], [452, 370]]), "#d0342c", 3.6);
  return S;
}
function bruised(o) {
  o = o || {}; var sw = o.swell == null ? 1 : o.swell, br = o.bruise == null ? 1 : o.bruise, old = o.old || 0, t = now(), S = "", i, inn = "", th = 1 + (o.throb == null ? .5 : o.throb) * .02 * Math.sin(t * 6.2) * sw;
  var mal = BR([[228, 348]])[0];
  function puff(p) { var dx = p[0] - mal[0], dy = p[1] - mal[1], d = Math.hypot(dx, dy) || 1, k = Math.exp(-Math.pow(Math.max(0, d - 60) / 95, 2)) * sw * 24 * th; return [p[0] + dx / d * k, p[1] + dy / d * k * .7]; }
  var out = FT.out.map(puff);
  // shadow on the ground
  S += '<path d="' + CR(BR([[190, 412], [230, 440], [290, 460], [360, 480], [420, 470], [440, 452], [420, 446], [300, 440]]), true) + '" fill="#0f0c08" opacity=".6" filter="url(#aksoft2)" transform="translate(6 14)"/>';
  function blot(p, r, c, op, sy, a) { var q = BR([p])[0]; return '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" rx="' + f(r * 2.18) + '" ry="' + f(r * 2.18 * (sy || .6)) + '" fill="' + c + '" opacity="' + f1(op) + '" transform="rotate(' + (a || 0) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')" filter="url(#aksoft2)"/>'; }
  function f1(n) { return n.toFixed(3); }
  inn += '<rect x="-60" y="-20" width="760" height="800" fill="' + SKIN + '"/>';
  // form: the shin's light, the heel's and sole's shade, the instep ridge
  inn += blot([228, 300], 26, SKINL, .9, 1.4, 14) + blot([300, 398], 60, SKINL, .85, .34, 32) + blot([352, 430], 34, SKINL, .7, .4, 28) + '<path d="' + CR(BR([[172, 288], [186, 320], [190, 350], [184, 384], [198, 408], [240, 432], [300, 452], [370, 470]]), false) + '" stroke="#8a4f34" stroke-width="44" fill="none" opacity=".5" filter="url(#aksoft2)"/>' + '<path d="' + CR(BR([[258, 285], [272, 322], [292, 356]]), false) + '" stroke="#a5674a" stroke-width="16" fill="none" opacity=".45" filter="url(#aksoft2)"/>';
  // the ankle bone: a hard bump normally, drowned in a tight shiny swelling when sprained
  inn += blot([228, 344], 21, SKINL, .5 + .4 * (1 - sw), .8, -14) + blot([236, 358], 17, "#9c5f42", .7 * (1 - sw), .5, -22) + blot([226, 343], 12, "#fff1e6", .9 * (1 - sw), .7, -20);
  if (sw > 0) inn += blot([232, 352], 40, "#e88f7c", .55 * sw, .82, 20) + blot([222, 340], 23, "#fff1e6", .8 * sw, .62, -24) + blot([216, 335], 8, "#ffffff", .7 * sw, .5, -24) + '<path d="' + CR(BR([[196, 372], [222, 396], [262, 398], [284, 380]]).map(puff), false) + '" stroke="#8d4636" stroke-width="20" fill="none" opacity="' + f1(.5 * sw) + '" filter="url(#aksoft2)"/>';
  // the bruise: red, then purple-black where blood pools low along the heel and the outer edge, yellow-green round it as it ages
  if (br > 0) { var pu = 1 - old * .75; inn += blot([244, 396], 58, mixc("#c0483f", "#c6b14a", old), .5 * br, .5, 18) + blot([232, 322], 32, mixc("#a8505a", "#bfae52", old), .55 * br, .5, -6) + blot([290, 420], 40, mixc("#b86a62", "#c9bb62", old), .4 * br, .42, 24) +
      blot([228, 402], 30, mixc("#6b2a5e", "#8f9a4e", old), .85 * br * pu, .42, 22) + blot([258, 412], 28, mixc("#4f2458", "#7f8a4a", old), .85 * br * pu, .42, 20) + blot([230, 320], 20, mixc("#5d2b58", "#94964e", old), .75 * br * pu, .38, -10) + blot([214, 398], 18, "#331a40", .8 * br * pu, .5, 24) + blot([262, 420], 17, "#2e1739", .8 * br * pu, .42, 20) + blot([244, 404], 14, "#7d1f33", .7 * br * pu, .5, 20);
    for (i = 0; i < 150; i++) { var bp = BR([[205 + rnd(i * 3) * 90, 385 + rnd(i * 7) * 48 + rnd(i * 3) * 8]])[0]; inn += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="' + f(.8 + rnd(i) * 1.9) + '" fill="' + (i % 3 ? "#4a1530" : "#8a2436") + '" opacity="' + f1((.2 + .35 * rnd(i * 5)) * br * pu) + '"/>'; } }
  // tendons, veins, skin creases, pores and hairs
  [[[262, 352], [300, 386], [340, 412], [372, 432]], [[256, 364], [292, 396], [330, 422], [358, 440]], [[250, 380], [284, 408], [318, 432], [342, 448]]].forEach(function (p, j) { var P = BR(p); inn += line(P, "#fbe3cf", 7, ' opacity="' + f1(.7 - .35 * sw) + '" filter="url(#aksoft)"') + line(P.map(function (q) { return [q[0] - 4, q[1] + 6]; }), "#a5674a", 3.4, ' opacity="' + f1(.55 - .25 * sw) + '" filter="url(#aksoft)"'); });
  [[[288, 372], [306, 396], [330, 404], [350, 418], [364, 420]], [[306, 396], [312, 418], [334, 434]], [[240, 290], [246, 306], [258, 322]]].forEach(function (p) { inn += line(BR(p), "#5f7f94", 4, ' opacity=".4" filter="url(#aksoft)"') + line(BR(p), "#5f7f94", 1.6, ' opacity=".45"'); });
  [[[262, 356], [254, 366], [244, 370]], [[268, 361], [259, 372], [248, 377]], [[274, 368], [264, 379], [255, 383]], [[190, 392], [198, 400], [208, 405]], [[196, 388], [204, 396], [213, 400]]].forEach(function (p) { inn += line(BR(p).map(puff), "#8d5236", 1.7, ' opacity=".75"') + line(BR(p).map(puff).map(function (q) { return [q[0] + 1.4, q[1] + 1.8]; }), "#fde6d4", 1.1, ' opacity=".7"'); });
  for (i = 0; i < 260; i++) { var pp = BR([[176 + rnd(i * 3) * 230, 280 + rnd(i * 7) * 190]])[0]; inn += '<circle cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" r=".9" fill="#a5674a" opacity=".35"/>'; }
  for (i = 0; i < 46; i++) { var hp = BR([[182 + rnd(i * 11) * 74, 284 + rnd(i * 5) * 40]])[0], ha = 1.2 + rnd(i) * .7; inn += line([hp, [hp[0] + Math.cos(ha) * 6, hp[1] + Math.sin(ha) * 6], [hp[0] + Math.cos(ha + .3) * 13, hp[1] + Math.sin(ha + .3) * 13]], "#4a2c1c", 1, ' opacity=".6"'); }
  // the scrapes from the kerb
  if (o.scrape !== 0) [[[211, 339], [214, 331], [217, 325]], [[215, 341], [218, 334]], [[242, 325], [248, 328]], [[250, 332], [256, 335], [260, 336]], [[236, 322], [241, 324]]].forEach(function (p) { inn += line(BR(p), "#7a1a1a", 3.2, ' opacity=".9"') + line(BR(p), "#d85a4a", 1.1); });
  S += shape(out, SKIN, 0) + clipTo(out, inn + '<path d="' + CR(out, true) + '" fill="none" stroke="#7a4026" stroke-width="12" opacity=".35" filter="url(#aksoft)"/>') + '<path d="' + CR(out, true) + '" fill="#000" filter="url(#aksol)" opacity=".85"/><path d="' + CR(out, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  // toes: the gaps, knuckle creases and nails, little toe nearest
  [[[411, 450], [402, 445], [391, 438], [381, 434], [373, 432]], [[402, 462.5], [394, 455], [383, 447], [373, 442], [364, 440]], [[389, 468], [382, 461], [372, 453], [363, 448], [355, 446.5]], [[371, 468], [367, 461], [360, 454], [351, 450], [343, 450]]].forEach(function (p, j) { var P = BR(p); S += line(P.map(function (q) { return [q[0] - 2, q[1] + 5]; }), "#7a3f28", 9, ' opacity=".4" filter="url(#aksoft)"') + line(P, INK, 2.2); });
  [[[406, 434], [413, 434.5], [418.5, 438], [416.5, 442], [409, 440.5]], [[401, 451.5], [407, 453], [409.8, 457], [405, 460], [400.5, 456]], [[389.5, 458], [395, 460], [397.5, 464], [392, 466], [388, 462]], [[375.5, 462], [381, 463.5], [383.5, 467.5], [377.5, 469], [374, 466]], [[358.5, 463.5], [364, 465], [367, 469.5], [361, 471.2], [357, 467.5]]].forEach(function (p) { var P = BR(p); S += solid(P, "#f7d9c6", 1.4, 'aks') + line([P[1], [(P[1][0] + P[2][0]) / 2 + 1, (P[1][1] + P[2][1]) / 2], P[2]], "#fff8f0", 2.4, ' opacity=".9"') + line([P[0], P[4]], "#c98a72", 1.4); });
  [[388, 431], [380, 443], [369, 452], [354, 458]].forEach(function (p, j) { [0, 4].forEach(function (d) { S += line(BR([[p[0] - 3 + d, p[1] + 5 - d * .2], [p[0] + d, p[1] + 1], [p[0] + 4 + d, p[1] - 2]]), "#b97b5c", 1.2, ' opacity=".55"'); }); });
  // the rolled-up jeans
  var leg = BR([[130, 120], [142, 200], [146, 236], [200, 236], [252, 232], [246, 200], [244, 120]]), c1 = BR([[141, 214], [170, 206], [206, 196], [238, 188], [247, 192], [252, 210], [256, 230], [252, 238], [214, 244], [180, 254], [154, 264], [147, 248]]), c2 = BR([[150, 258], [178, 250], [214, 240], [248, 232], [252, 244], [254, 264], [250, 273], [222, 280], [196, 288], [176, 293], [166, 286], [156, 276]]);
  function denim(P, col, extra) { return solid(P, col, 2.4, 'aks') + clipTo(P, '<rect x="-60" y="-160" width="420" height="460" fill="url(#aktwill)"/>' + extra) + '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'; }
  S += '<path d="' + CR(BR([[172, 296], [200, 293], [230, 284], [254, 276]]), false) + '" stroke="#5a2f1c" stroke-width="16" fill="none" opacity=".5" filter="url(#aksoft)"/>';
  S += denim(leg, JEAN, line(BR([[150, 190], [190, 176], [230, 172]]), "#1c3048", 6, ' opacity=".5" filter="url(#aksoft)"') + line(BR([[150, 150], [190, 170], [240, 160]]), "#b9d2ea", 5, ' opacity=".4" filter="url(#aksoft)"'));
  S += denim(c2, "#93aac2", line(BR([[158, 268], [186, 260], [220, 251], [252, 246]]), "#4d6a8a", 5, ' opacity=".6" filter="url(#aksoft)"') + line(BR([[162, 278], [190, 271], [224, 262], [254, 257]]), "#e6eff8", 3, ' opacity=".7"') + line(BR([[172, 288], [200, 281], [230, 272], [254, 266]]), "#d98a3a", 1.7, ' stroke-dasharray="6 3.4"') + hatchBand(BR([[180, 290], [220, 280], [254, 268]]), 14, .6));
  S += denim(c1, CUFF, line(BR([[146, 226], [176, 216], [212, 205], [250, 198]]), "#4d6a8a", 5, ' opacity=".55" filter="url(#aksoft)"') + line(BR([[150, 250], [180, 240], [214, 230], [256, 222]]), "#d98a3a", 1.7, ' stroke-dasharray="6 3.4"') + line(BR([[150, 243], [180, 233], [214, 223], [256, 215]]), "#e6eff8", 2.6, ' opacity=".8"') + line(BR([[208, 195], [213, 220], [217, 246]]), "#4d6a8a", 15) + line(BR([[208, 195], [213, 220], [217, 246]]), "#3d5f86", 11) + line(BR([[205, 197], [210, 220], [214, 246]]), "#d98a3a", 1.6, ' stroke-dasharray="5 3"') + line(BR([[212, 195], [217, 220], [221, 246]]), "#d98a3a", 1.6, ' stroke-dasharray="5 3"'));
  // heat and throbbing pain: arcs that beat over the swelling
  if (o.pain) { var pk = (t * 1.05) % 1; [0, .5].forEach(function (d) { var q = (pk + d) % 1; S += '<ellipse cx="' + f(mal[0] + 6) + '" cy="' + f(mal[1] + 20) + '" rx="' + f(60 + q * 90) + '" ry="' + f(46 + q * 70) + '" fill="none" stroke="#d8392f" stroke-width="' + f(5 * (1 - q)) + '" opacity="' + f1((1 - q) * .7 * o.pain) + '"/>'; }); }
  return S;
}
function bruisedScene(o) { // the whole frame: he sits on the kerb, the shoe off beside the foot
  o = o || {}; var id = "akbs" + (++CID);
  return '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#000"/><stop offset=".34" stop-color="#fff"/></linearGradient><mask id="' + id + '"><rect x="-20" y="0" width="700" height="800" fill="url(#' + id + 'g)"/></mask><g mask="url(#' + id + ')">' +
    '<rect x="-20" y="0" width="700" height="300" fill="#b7a98f"/>' + (function () { var S = "", i, j; for (j = 0; j < 7; j++) for (i = -2; i < 9; i++) { var y = 214 - j * 30 + j * j * 1.6, y2 = 214 - (j + 1) * 30 + (j + 1) * (j + 1) * 1.6, k = 1 - j * .09, k2 = 1 - (j + 1) * .09, w = 120, a = [[320 + (i * w - 380) * k, y], [320 + (i * w + w - 4 - 380) * k, y], [320 + (i * w + w - 4 - 380) * k2, y2 + 2], [320 + (i * w - 380) * k2, y2 + 2]]; S += poly(a, (i + j) % 2 ? "#bcad90" : "#ab6252", 1.4); } return S; })() +
    asphalt(330, 800, 1900, 3) + kerbFront(238, 350, { first: 1 }) + '</g>' + shoeSide() + bruised(o);
}

// ════════ 5. THE ANKLE FROM THE OUTER SIDE (bones and ligaments traced from Gray's plate 355; toes and skin from a labelled side view) ════════
function GP(p) { return p.map(function (q) { return [(q[0] - 230) * .7, (q[1] - 250) * .7]; }); }
var D = {
  fibula: GP([[143, -640], [145, -300], [147, 0], [150, 60], [154, 120], [160, 170], [166, 210], [172, 238], [180, 256], [192, 264], [203, 260], [213, 242], [223, 224], [236, 206], [241, 190], [236, 172], [224, 150], [208, 118], [197, 84], [188, 40], [183, 0], [181, -300], [181, -640]]),
  tibia: GP([[122, -640], [128, -300], [133, 0], [134, 60], [133, 100], [126, 140], [121, 165], [124, 190], [136, 210], [150, 218], [200, 214], [238, 200], [250, 186], [257, 162], [258, 146], [250, 125], [241, 90], [234, 50], [231, 0], [232, -300], [238, -640]]),
  talus: GP([[146, 228], [156, 214], [200, 206], [240, 192], [252, 185], [262, 192], [272, 203], [284, 203], [300, 200], [312, 203], [318, 214], [316, 232], [308, 246], [294, 256], [278, 258], [262, 262], [251, 276], [244, 290], [232, 296], [215, 291], [200, 285], [186, 279], [170, 270], [154, 264], [138, 264], [128, 270], [122, 264], [130, 254], [144, 250]]),
  calc: GP([[83, 322], [100, 319], [118, 317], [129, 306], [136, 288], [141, 272], [156, 269], [172, 277], [186, 287], [200, 297], [216, 303], [236, 307], [256, 309], [280, 304], [296, 300], [304, 312], [307, 330], [309, 348], [306, 364], [296, 378], [274, 392], [250, 402], [228, 412], [208, 423], [196, 440], [176, 450], [140, 451], [112, 443], [98, 426], [92, 404], [84, 386], [74, 366], [73, 346], [77, 331]]),
  cuboid: GP([[307, 308], [322, 299], [340, 292], [360, 292], [382, 297], [406, 303], [430, 312], [441, 326], [439, 345], [431, 362], [414, 374], [398, 385], [386, 377], [370, 370], [352, 375], [334, 369], [318, 357], [310, 340]]),
  navic: GP([[317, 211], [330, 207], [344, 211], [356, 217], [369, 222], [373, 233], [367, 247], [354, 257], [340, 261], [328, 254], [320, 240], [316, 226]]),
  cunL: GP([[374, 243], [400, 239], [424, 246], [444, 254], [453, 268], [447, 284], [424, 292], [400, 292], [380, 284], [370, 263]]), cunI: GP([[372, 223], [396, 218], [420, 219], [440, 225], [448, 240], [438, 251], [412, 245], [390, 240], [374, 239]]), cunM: GP([[418, 217], [450, 216], [470, 221], [480, 232], [468, 240], [446, 236], [428, 229]]),
  m5: GP([[371, 403], [384, 399], [396, 386], [412, 372], [440, 364], [470, 359], [500, 367], [540, 380], [600, 398], [660, 416], [700, 426], [720, 432], [727, 446], [717, 457], [694, 454], [660, 446], [620, 437], [570, 427], [520, 419], [470, 416], [440, 420], [414, 427], [392, 421], [376, 413]]),
  m4: GP([[451, 339], [476, 327], [500, 332], [540, 344], [600, 363], [660, 385], [710, 401], [742, 408], [753, 422], [742, 433], [716, 429], [672, 415], [620, 397], [560, 377], [510, 363], [480, 358], [457, 356]]),
  m3: GP([[463, 297], [486, 290], [510, 298], [560, 314], [620, 336], [680, 358], [728, 376], [758, 384], [767, 398], [756, 407], [730, 403], [690, 389], [630, 365], [560, 339], [510, 325], [478, 319], [465, 311]]),
  m2: GP([[473, 256], [496, 262], [530, 276], [580, 296], [640, 322], [700, 346], [748, 363], [776, 370], [785, 384], [774, 393], [748, 389], [704, 373], [640, 347], [580, 321], [530, 301], [500, 289], [480, 279]]),
  m1: GP([[476, 229], [494, 225], [510, 234], [540, 247], [590, 268], [650, 296], [710, 323], [752, 340], [782, 345], [796, 360], [787, 376], [760, 376], [716, 360], [650, 332], [590, 304], [540, 281], [506, 265], [484, 249]])
};
var DT = [[[[798, 362], [862, 392], [918, 432]], 24], [[[790, 388], [846, 410], [874, 432], [896, 452]], 16], [[[772, 402], [826, 424], [852, 444], [872, 460]], 15], [[[757, 426], [806, 444], [830, 460], [848, 472]], 14], [[[730, 448], [774, 462], [796, 472], [814, 480]], 13]];
var DSK = GP([[78, -640], [86, -300], [92, -100], [92, 30], [86, 130], [72, 226], [54, 300], [46, 350], [50, 402], [64, 448], [94, 476], [140, 485], [220, 481], [330, 474], [440, 480], [560, 487], [680, 487], [770, 489], [800, 494], [822, 491], [834, 482], [850, 485], [864, 476], [876, 477], [888, 467], [900, 466], [910, 455], [928, 453], [942, 441], [946, 424], [934, 405], [900, 384], [840, 354], [770, 324], [690, 288], [600, 248], [520, 216], [440, 192], [370, 180], [316, 166], [288, 144], [274, 104], [268, 50], [272, -100], [284, -300], [296, -640]]);
function phal(p, w, seed) { var S = ""; for (var i = p.length - 2; i >= 0; i--) { var a = p[i], b = p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, nx = -uy, ny = ux, last = i === p.length - 2, W = w * (1 - i * .1); a = [a[0] + ux * 3, a[1] + uy * 3];
  var g = function (t, k) { return [lerp(a[0], b[0], t) + nx * W * k, lerp(a[1], b[1], t) + ny * W * k]; }; S += bone([g(-.02, 0), g(.03, -.42), g(.16, -.48), g(.5, -.28), g(.84, last ? -.3 : -.42), g(1, 0), g(.84, last ? .3 : .42), g(.5, .28), g(.16, .48), g(.03, .42)], { seed: seed + i, pits: 5, sw: 1.4 }); } return S; }
// the peroneal muscle and its tendon, looping behind the outer ankle bone; o.pull 0..1 shortens and lights it
function peroneal(o) { o = o || {}; var k = o.pull || 0, S = "", i, ten = GP([[166, 40], [162, 120], [164, 190], [170, 244], [186, 288], [222, 330], [286, 372], [340, 396], [378, 406]]), ten2 = GP([[158, 60], [153, 130], [155, 200], [164, 258], [184, 306], [226, 350], [290, 388], [330, 400]]), w = 1 + k * .22;
  [ten2, ten].forEach(function (T, j) { S += line(T, INK, 13 - j) + line(T, "#b9b3a4", 10.4 - j) + line(T.map(function (q) { return [q[0] - 1.2, q[1] - 1.4]; }), "#f1eee5", 6.4) + line(T.map(function (q) { return [q[0] - 2, q[1] - 2.4]; }), "#fff", 1.8); });
  var M = GP([[150, -640], [136 - k * 6, -300], [130 - k * 10, -140], [134 - k * 6, -20], [146, 60], [158, 112], [168, 96], [178 + k * 4, 20], [190 + k * 10, -120], [188 + k * 6, -300], [184, -640]]), inn = ""; for (i = 0; i < 130; i++) { var u = rnd(i * 3), y = -640 + rnd(i * 7) * 720, x = lerp(134, 188, u), L = 60 + rnd(i) * 60; inn += line(GP([[x, y], [lerp(x, 162, .14), y + L * .5], [lerp(x, 162, .34), y + L]]), rnd(i * 9) > .5 ? "#7e2a24" : "#e58a7a", 1 + rnd(i * 2) * 1.3, ' opacity=".6"'); }
  for (i = 0; i < 14; i++) { var u2 = i / 13; inn += line(GP([[lerp(146, 176, u2), 40 + rnd(i) * 26], [lerp(152, 170, u2), 90], [162, 124]]), "#f1eee5", 1.5, ' opacity=".9"'); }
  return S + solid(M, mixc("#b4483c", "#e0432f", k), 1.8) + clipTo(M, inn) + '<path d="' + CR(M, true) + '" fill="#000" filter="url(#aksol)" opacity=".7"/>'; }
function nerve(P, w, col) { return line(P, INK, w + 2) + line(P, col || "#e6b93a", w) + line(P.map(function (q) { return [q[0] - .8, q[1] - .8]; }), "#fff3c0", w * .35); }
var SL = { atfl: GP([[222, 218], [205, 254], [266, 236], [246, 284]]), cfl: GP([[211, 246], [190, 262], [198, 356], [168, 346]]), ptfl: GP([[172, 236], [178, 258], [136, 249], [134, 264]]) };
function sideInside(o) {
  o = o || {}; var S = "", tear = o.tear || 0, hot = o.hot || 0, i, bl = o.blood || 0;
  // far to near
  DT.slice(0, 1).forEach(function (d, j) { S += phal(GP(d[0]), d[1], 200 + j * 9); }); S += bone(D.m1, { seed: 101, pits: 10, stria: 30, slope: 2, g: 'akcylv' });
  ["cunM", "cunI", "navic", "cunL"].forEach(function (k, j) { S += bone(D[k], { seed: 110 + j, pits: 16 }); });
  [["m2", 1], ["m3", 2], ["m4", 3]].forEach(function (m) { S += phal(GP(DT[m[1]][0]), DT[m[1]][1], 200 + m[1] * 9) + bone(D[m[0]], { seed: 120 + m[1], pits: 10, stria: 26, g: 'akcylv' }); });
  S += bone(D.tibia, { seed: 131, pits: 50, pitY: [-90, -20], stria: 120, g: 'akcyl', inner: hatchBand(GP([[128, 60], [130, 140], [126, 190]]), 12, .9) + line(GP([[150, 216], [200, 211], [238, 198], [249, 187]]), CART, 9), shine: GP([[214, -300], [214, 40], [234, 130]]), shineW: 7 });
  S += bone(D.talus, { seed: 132, pits: 50, inner: line(GP([[150, 226], [160, 216], [200, 209], [240, 196], [254, 188], [262, 196]]), CART, 11, ' opacity=".95"') + line(GP([[240, 199], [252, 192], [260, 199]]), "#fff", 2.6) + hatchBand(GP([[216, 288], [244, 282], [262, 258], [300, 246]]), 14, .9) });
  S += bone(D.calc, { seed: 133, pits: 110, inner: line(GP([[141, 274], [158, 272], [186, 290], [214, 305]]), CART, 8) + hatchBand(GP([[116, 430], [180, 440], [230, 404], [300, 366]]), 26, .9) + hatchBand(GP([[150, 300], [152, 340], [176, 372], [220, 380]]), 16, .6), shine: GP([[92, 340], [100, 370]]), shineW: 12 });
  S += bone(D.cuboid, { seed: 134, pits: 40, inner: hatchBand(GP([[330, 366], [390, 376], [434, 350]]), 16, .9) + line(GP([[352, 372], [380, 352], [392, 330]]), BONED, 3, ' opacity=".7"') });
  S += phal(GP(DT[4][0]), DT[4][1], 240) + bone(D.m5, { seed: 135, pits: 26, stria: 34, g: 'akcylv' });
  // the many small ligaments of the foot
  [[[[288, 206], [290, 254], [362, 222], [340, 246]], 26], [[[286, 262], [312, 256], [250, 300], [278, 304]], 20], [[[304, 302], [306, 324], [352, 296], [352, 322]], 16], [[[356, 226], [366, 246], [392, 240], [380, 258]], 12], [[[420, 246], [430, 230], [462, 258], [474, 240]], 12], [[[388, 350], [400, 384], [420, 330], [436, 376]], 22], [[[420, 300], [418, 318], [464, 304], [466, 320]], 14], [[[446, 268], [440, 286], [474, 268], [476, 284]], 12], [[[290, 384], [302, 366], [364, 372], [368, 352]], 18], [[[446, 340], [452, 362], [470, 330], [480, 356]], 12]].forEach(function (q, j) { var p = GP(q[0]); S += ligament(p[0], p[1], p[2], p[3], { n: q[1], seed: 140 + j, waist: .08 }); });
  S += ligament(SL.ptfl[0], SL.ptfl[1], SL.ptfl[2], SL.ptfl[3], { n: 16, seed: 161 });
  S += bone(D.fibula, { seed: 136, pits: 60, pitY: [-70, 12], stria: 90, g: 'akcyl', inner: hatchBand(GP([[160, 60], [168, 170], [182, 240]]), 12, .8) + line(GP([[190, 40], [206, 120], [234, 180]]), BONED, 2, ' opacity=".6"'), shine: GP([[176, -300], [178, 40], [204, 180]]), shineW: 7 });
  var ai = GP([[228, 142], [256, 142], [234, 192], [250, 184]]); S += ligament(ai[0], ai[1], ai[2], ai[3], { n: 18, seed: 162 });
  if (o.per !== 0) S += G("", peroneal({ pull: o.pull }), o.per == null ? 1 : o.per);
  // Achilles
  var ach = GP([[98, -640], [100, -300], [100, -60], [96, 100], [84, 220], [74, 300], [76, 344], [90, 336], [100, 300], [112, 220], [124, 100], [130, -60], [134, -300], [138, -640]]), af = ""; for (i = 0; i < 34; i++) { var u = i / 33; af += line(GP([[lerp(98, 138, u), -640], [lerp(100, 130, u), -60], [lerp(90, 118, u), 160], [lerp(76, 98, u), 320]]), i % 3 ? "#ffffff" : "#a59f90", 1, ' opacity=".7"'); }
  S += solid(ach, "#ddd8ca", 1.8, 'akcyl') + clipTo(ach, af);
  S += ligament(SL.cfl[0], SL.cfl[1], SL.cfl[2], SL.cfl[3], { n: 24, seed: 163, hot: hot * .6, tear: o.cfl || 0, order: 1 });
  if (bl > 0) S += blood(16, 26, 34, { seed: 12, k: bl, n: 30, drips: 3 });
  S += ligament(SL.atfl[0], SL.atfl[1], SL.atfl[2], SL.atfl[3], { n: 34, seed: 164, tear: tear, hot: hot, waist: .16, slack: o.slack || 0, order: -1 });
  if (bl > 0) S += blood(8, 14, 13, { seed: 9, k: bl, n: 18, drips: 2, drops: 6 });
  return S;
}
function sideFlesh(o) { o = o || {}; var S = "", i, webs = "", d = CR(DSK, true); for (i = 0; i < 260; i++) { var q = GP([[60 + rnd(i * 5) * 860, -640 + rnd(i * 11) * 1130]])[0], up = q[1] < -60; webs += line(up ? [q, [q[0] + 2, q[1] + 26], [q[0] + 1, q[1] + 52]] : [q, [q[0] + 14, q[1] + 5], [q[0] + 30, q[1] + 11]], rnd(i * 13) > .5 ? "#7a2822" : "#cf7a6a", 1.2, ' opacity=".45"'); }
  S += '<path d="' + d + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="3.4"/><path d="' + d + '" fill="url(#akflesh)"/>' + clipD(d, webs + '<path d="' + d + '" fill="none" stroke="' + FAT + '" stroke-width="25"/><path d="' + d + '" fill="none" stroke="#b9792b" stroke-width="24" stroke-dasharray="1.3 5" opacity=".5"/>' + '<path d="' + CR(GP([[70, 440], [120, 474], [330, 466], [560, 478], [800, 486]]), false) + '" stroke="' + FAT + '" stroke-width="22" fill="none"/>' + (function () { var g = ""; for (var i = 0; i < 90; i++) { var x = 70 + rnd(i) * 740, p = GP([[x, 462 + rnd(i * 3) * 18]])[0]; g += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(3 + rnd(i * 5) * 3) + '" fill="#f7dfa0" stroke="#b9792b" stroke-width=".8"/>'; } return g; })() + '<path d="' + d + '" fill="none" stroke="#c98a5e" stroke-width="13"/><path d="' + d + '" fill="none" stroke="' + SKIN + '" stroke-width="10.5"/>') + '<path d="' + d + '" fill="#000" filter="url(#aksol)" opacity=".7"/>'; return S; }
function footSide(o) { return sideFlesh(o) + sideInside(o); }
return { DEFS: DEFS, f: f, clamp: clamp, lerp: lerp, ease: ease, rnd: rnd, CR: CR, shape: shape, line: line, poly: poly, clipTo: clipTo, clipD: clipD, hatchBand: hatchBand, vol: vol, solid: solid, G: G, rot: rot, bbox: bbox, mixc: mixc,
  bone: bone, ligament: ligament, blood: blood, blob: blob, LF: LF, XR: XR, F: F, TOES: TOES, skinPts: skinPts, bend: bend, ankleInside: ankleInside, fleshBack: fleshBack, footFront: footFront, shoeFront: shoeFront, sockFront: sockFront, jeansFront: jeansFront, street: street, gp: gp, footSide: footSide, sideInside: sideInside, sideFlesh: sideFlesh, peroneal: peroneal, nerve: nerve, phal: phal, GP: GP, D: D, DT: DT, DSK: DSK, SL: SL, bruised: bruised, bruisedScene: bruisedScene, shoeSide: shoeSide, asphalt: asphalt, kerbFront: kerbFront, BR: BR, band: band,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED, SKIN: SKIN, SKIND: SKIND, SKINL: SKINL, BONE: BONE, BONED: BONED, BONEL: BONEL, LIG: LIG, JEAN: JEAN, JEAND: JEAND, JEANL: JEANL, CUFF: CUFF, SOCK: SOCK, SOCKD: SOCKD, SHOE: SHOE, SHOED: SHOED, RUB: RUB, FAT: FAT, MUS: MUS, MUSD: MUSD, MUSL: MUSL, CART: CART } };
})();
