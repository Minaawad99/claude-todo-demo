/* «قمل العانة» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, shine, real shapes
   traced from reference photos (refs/SOURCES.md):
   - the crab louse from a dorsal micrograph of a female from a human host (Commons «Crab louse (251 23) Female…», 0.5 mm bar):
     narrow head with 5-segment antennae and eyes, broad fused thorax-abdomen, slender first legs, massive 2nd and 3rd legs
     with the tibial thumb and the big curved claw shut round a hair, dark thoracic muscle, the blood-filled gut, spiracles,
     lateral tubercles and the two posterior lobes with their fans of long setae;
   - the head louse from a macro of a male (Commons «Male human head louse»): long body, segmented abdomen with dark pleural
     plates, slimmer legs and claws;
   - the nit: an oval egg with its operculum and aeropyles, glued by a cement sheath near the base of a coarse hair;
   - skin in section (stratum corneum, epidermis, papillae, dermis, capillaries, follicles), hair in section (cuticle,
     cortex, medulla).
   Local units, placed with (x, y, s). Self-contained: own defs and helpers. Module PL. */
var PL = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var AMB = "#d9a35a", AMBD = "#a8692c", AMBL = "#f1cf8f", CHIT = "#6b3413", CHITD = "#3e1a08", GUT = "#7a2a14", GUTD = "#4e160a", BLOOD = "#b3261e",
    SETA = "#7a5a3a", HAIR = "#3a2416", HAIRL = "#7c5638", HAIRD = "#1f130b",
    SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d8c4", EPI = "#e7a99a", EPID = "#c98575", DERM = "#f3d2c2", DERMD = "#dcae98",
    NIT = "#efe6cf", NITD = "#c9b98f", CEM = "#e9dfc2", SALIVA = "#8bb04a", BRUISE = "#6f86a6";
var DEFS = '<defs><pattern id="plh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="plv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".45"/></radialGradient>' +
  '<radialGradient id="pls" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".25"/></radialGradient>' +
  '<radialGradient id="plbody" cx=".46" cy=".42" r=".62"><stop offset="0" stop-color="#f2d08e"/><stop offset=".55" stop-color="#dca660"/><stop offset=".85" stop-color="#bf803c"/><stop offset="1" stop-color="#9a5e26"/></radialGradient>' +
  '<radialGradient id="plgut" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#b4502a"/><stop offset=".5" stop-color="#7a2a14"/><stop offset="1" stop-color="#3e1006"/></radialGradient>' +
  '<radialGradient id="plblood" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#e2533e"/><stop offset=".55" stop-color="#a81e17"/><stop offset="1" stop-color="#5a0b07"/></radialGradient>' +
  '<radialGradient id="plmus" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#a4561f"/><stop offset="1" stop-color="#5e2a0c"/></radialGradient>' +
  '<linearGradient id="plleg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dca6"/><stop offset=".5" stop-color="#dba663"/><stop offset="1" stop-color="#ad6d2f"/></linearGradient>' +
  '<linearGradient id="plclaw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8732c"/><stop offset=".5" stop-color="#6b2f0e"/><stop offset="1" stop-color="#2e1205"/></linearGradient>' +
  '<linearGradient id="plhair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f130b"/><stop offset=".3" stop-color="#7c5638"/><stop offset=".45" stop-color="#a77d58"/><stop offset=".7" stop-color="#3a2416"/><stop offset="1" stop-color="#1a0f08"/></linearGradient>' +
  '<radialGradient id="plnit" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f1e9d4"/><stop offset=".85" stop-color="#cdbd94"/><stop offset="1" stop-color="#a8966a"/></radialGradient>' +
  '<radialGradient id="plskin" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#f7dac7"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<linearGradient id="plepi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0bcae"/><stop offset="1" stop-color="#df9886"/></linearGradient>' +
  '<linearGradient id="plderm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dccd"/><stop offset="1" stop-color="#ecc3ae"/></linearGradient>' +
  '<linearGradient id="plves" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e15a48"/><stop offset=".45" stop-color="#b3261e"/><stop offset="1" stop-color="#6e0f0b"/></linearGradient>' +
  '<radialGradient id="plitch" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9443a" stop-opacity=".55"/><stop offset=".6" stop-color="#e46a5a" stop-opacity=".25"/><stop offset="1" stop-color="#e46a5a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="plbruise" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#55688c" stop-opacity=".75"/><stop offset=".55" stop-color="#7b8eae" stop-opacity=".45"/><stop offset="1" stop-color="#9fb0c8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="plshadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a2016" stop-opacity=".35"/><stop offset="1" stop-color="#2a2016" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="plshine" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<filter id="plsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="plsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="plsoft8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="plblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(t, seed, amp, sp) { return amp * (Math.sin(t * (sp || 1) * 2.1 + seed * 1.7) * .6 + Math.sin(t * (sp || 1) * 3.3 + seed * 4.1) * .4); }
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
function clipTo(pts, inner) { var id = "plc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "plc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#plh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'plv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#plsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function polyD(pts) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z'; }
function solidP(pts, fill, sw) { var d = polyD(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#plv)"/><path d="' + d + '" fill="#000" filter="url(#plsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + (+s).toFixed(4) + ')', inner); }
function ell(cx, cy, rx, ry, rot, n) { var p = []; n = n || 16; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry, c = Math.cos(rot || 0), s = Math.sin(rot || 0); p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
// a tapered outline round a centre polyline with a width at each point (a leg, an antenna, a hair, a follicle)
function limbPts(pts, ws) {
  var L = [], R = [], n = pts.length;
  for (var i = 0; i < n; i++) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w = ws[i] / 2;
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); R.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); }
  return L.concat(R.reverse());
}
function dirAt(pts, i) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }
function polyAt(pts, k) { var n = pts.length - 1, u = clamp(k) * n, i = Math.min(n - 1, Math.floor(u)), r = u - i; return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)]; }
// a seta (bristle): fine hair from a socket, slight curve
function seta(x, y, a, L, w, col, op) { var b = a + .25, mx = x + Math.cos(a) * L * .55, my = y + Math.sin(a) * L * .55, ex = x + Math.cos(b) * L, ey = y + Math.sin(b) * L;
  return '<path d="M' + f(x) + ' ' + f(y) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + (col || SETA) + '" stroke-width="' + f(w || 1.4) + '" fill="none" stroke-linecap="round"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }

// ════════ A COARSE HAIR (pubic / beard): a shaft along a centre polyline, dark with a lit streak, overlapping cuticle scale
//  edges, a slight taper. o.w width, o.scales true, o.col ════════
function hair(pts, w, o) {
  o = o || {}; var out = "", ws = pts.map(function (p, i) { return w * (1 - .25 * i / (pts.length - 1)); });
  var P = limbPts(pts, ws);
  out += '<path d="' + CR(P, true, .5) + '" fill="' + (o.col || HAIR) + '" stroke="' + INK + '" stroke-width="' + f(Math.max(1.2, w * .08)) + '"/>';
  // the lit streak and the dark side
  out += line(pts.map(function (p, i) { var d = dirAt(pts, i); return [p[0] - d[1] * ws[i] * .22, p[1] + d[0] * ws[i] * .22]; }), HAIRL, w * .26, ' opacity=".9"');
  out += line(pts.map(function (p, i) { var d = dirAt(pts, i); return [p[0] - d[1] * ws[i] * .26, p[1] + d[0] * ws[i] * .26]; }), "#d9b48c", w * .07, ' opacity=".7"');
  out += line(pts.map(function (p, i) { var d = dirAt(pts, i); return [p[0] + d[1] * ws[i] * .3, p[1] - d[0] * ws[i] * .3]; }), HAIRD, w * .22, ' opacity=".7"');
  if (o.scales !== false && w > 9) { // cuticle scale edges: small arcs across the shaft, every ~w*.55
    var len = 0, segs = []; for (var i = 1; i < pts.length; i++) { var dd = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(dd); len += dd; }
    var step = w * .5, n = Math.floor(len / step);
    for (var k = 1; k < n; k++) { var u = k / n, p = polyAt(pts, u), j = Math.min(pts.length - 1, Math.round(u * (pts.length - 1))), d = dirAt(pts, j), ww = w * (1 - .25 * u) / 2 * .92;
      var a = [p[0] - d[1] * ww, p[1] + d[0] * ww], b = [p[0] + d[1] * ww, p[1] - d[0] * ww], c = [p[0] + d[0] * w * .16 + (rnd(k) - .5) * 2, p[1] + d[1] * w * .16];
      out += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' Q' + f(c[0]) + ' ' + f(c[1]) + ' ' + f(b[0]) + ' ' + f(b[1]) + '" stroke="#170d06" stroke-width="' + f(Math.max(.8, w * .045)) + '" fill="none" opacity=".55"/>'; }
  }
  return out;
}

// ════════ THE CLAW at the end of a massive leg (traced from the micrograph): the tibia's end with its thumb (a stubby
//  process with spines), the short tarsus, the big curved claw. tip = the leg's end, d = direction, sz = size,
//  close 0 (open) .. 1 (shut round a hair), side ±1 = which way the claw folds ════════
function claw(tip, d, sz, close, side) {
  var n = [-d[1] * side, d[0] * side], out = "";
  function P(a, b) { return [tip[0] + d[0] * a * sz + n[0] * b * sz, tip[1] + d[1] * a * sz + n[1] * b * sz]; }
  // the thumb (tibial process) on the inner side, with 3 spines
  var th = [P(-.55, .32), P(-.1, .62), P(.18, .52), P(.12, .22), P(-.3, .2)];
  out += solid(th, "#c9884a", 1.6) + seta(P(.12, .55)[0], P(.12, .55)[1], Math.atan2(d[1] + n[1] * .3, d[0] + n[0] * .3), sz * .25, 1.3, CHITD) + seta(P(0, .62)[0], P(0, .62)[1], Math.atan2(d[1] + n[1], d[0] + n[0]), sz * .22, 1.2, CHITD);
  // the claw: a sickle from the tarsus end out and folding back toward the thumb
  var k = close, o = [P(.05, -.18), P(.55, -.3), P(.95, -.05), P(lerp(1.05, .85, k), lerp(.35, .45, k)), P(lerp(.85, .5, k), lerp(.75, .62, k)), P(lerp(.78, .42, k), lerp(.62, .52, k)), P(.8, .12), P(.5, -.08), P(.05, .1)];
  out += '<path d="' + CR(o, true, .8) + '" fill="url(#plclaw)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  out += line([P(.3, -.12), P(.7, -.16), P(.95, .05)], "#e8a060", sz * .06, ' opacity=".8"');
  return out;
}

// ════════ 1. THE CRAB LOUSE, from above (traced from the micrograph; local units = photo px − (700, 450), ~±450 wide).
//  o.blood 0..1 (gut filled red), o.grip: {L: [x1,y1,x2,y2] local hair line for the left claws, R: …} draws nothing itself,
//  o.walk amp, o.detail 1 (setae, texture), o.shadow ════════
var BODY = [[612,190],[560,203],[520,232],[496,278],[488,338],[497,408],[510,470],[524,538],[545,600],[566,652],[592,700],[630,742],[680,768],[730,770],[780,752],[820,716],[858,662],[893,602],[916,532],[928,462],[924,392],[910,322],[884,258],[845,216],[792,196],[745,190]].map(function (p) { return [p[0] - 700, p[1] - 450]; });
var HEAD = [[612,192],[606,152],[607,112],[614,74],[633,50],[662,40],[690,47],[706,72],[713,112],[718,152],[745,192]].map(function (p) { return [p[0] - 700, p[1] - 450]; });
function Q(px, py) { return [px - 700, py - 450]; }
// legs: centre points from the coxa out, widths, which are massive (claw) and their fold side
var LEGS = [
  { p: [Q(545, 212), Q(500, 196), Q(455, 186), Q(405, 178), Q(372, 176)], w: [34, 30, 28, 26, 20], big: false, side: -1 },
  { p: [Q(803, 205), Q(870, 172), Q(950, 142), Q(1030, 120), Q(1090, 108)], w: [36, 32, 30, 28, 22], big: false, side: 1 },
  { p: [Q(505, 292), Q(440, 300), Q(365, 316), Q(300, 330), Q(240, 342)], w: [58, 54, 60, 62, 46], big: true, side: 1 },
  { p: [Q(898, 252), Q(960, 262), Q(1020, 282), Q(1075, 310), Q(1128, 338)], w: [56, 52, 58, 60, 44], big: true, side: -1 },
  { p: [Q(508, 430), Q(470, 465), Q(438, 505), Q(405, 545), Q(372, 580)], w: [60, 54, 62, 62, 46], big: true, side: -1 },
  { p: [Q(922, 335), Q(985, 352), Q(1040, 372), Q(1095, 392), Q(1142, 404)], w: [58, 54, 60, 60, 44], big: true, side: 1 }];
var ANT = [{ p: [Q(612, 112), Q(575, 118), Q(540, 123), Q(505, 128), Q(472, 132)], w: [20, 17, 16, 15, 13] }, { p: [Q(708, 100), Q(748, 92), Q(790, 84), Q(830, 77), Q(868, 70)], w: [20, 17, 16, 15, 13] }];
var TUB = [[Q(930, 460), 0], [Q(916, 610), .5], [Q(866, 700), 1.0], [Q(530, 610), 2.6], [Q(560, 668), 2.2], [Q(628, 760), 1.75], [Q(785, 755), 1.35]]; // lateral tubercles and posterior lobes (pos, outward angle)
function legSvg(L, i, t, o) {
  var pts = L.p.map(function (p, j) { if (!j) return p; var w = alive(t, i * 3 + j, (o.walk || 1) * 3 * j / 4, 1.3); return [p[0] + w, p[1] - w * .6]; });
  var P = limbPts(pts, L.w), out = "";
  out += '<path d="' + CR(P, true, .7) + '" fill="url(#plleg)" stroke="none"/><path d="' + CR(P, true, .7) + '" fill="#000" filter="url(#plsol)"/>';
  // inner musculature: streaky lengthwise fibres, darker toward the claw on the big legs
  for (var k = 0; k < (L.big ? 9 : 5); k++) { var off = (k / ((L.big ? 9 : 5) - 1) - .5) * .7; out += line(pts.map(function (p, j) { var d = dirAt(pts, j); return [p[0] - d[1] * L.w[j] * off * .9, p[1] + d[0] * L.w[j] * off * .9]; }).slice(1), "#a2622a", .9, ' opacity=".45"'); }
  if (L.big) { var e = pts[4], d0 = dirAt(pts, 3); out += '<ellipse cx="' + f(e[0] - d0[0] * 20) + '" cy="' + f(e[1] - d0[1] * 20) + '" rx="26" ry="20" transform="rotate(' + f(Math.atan2(d0[1], d0[0]) * 57.3) + ' ' + f(e[0] - d0[0] * 20) + ' ' + f(e[1] - d0[1] * 20) + ')" fill="#6b2f0e" opacity=".75" filter="url(#plsoft)"/>'; }
  // the shade band and the shine
  out += line(pts.map(function (p, j) { var d = dirAt(pts, j); return [p[0] + d[1] * L.w[j] * .3, p[1] - d[0] * L.w[j] * .3]; }), "url(#plh)", 9, ' opacity=".8"');
  out += line(pts.slice(1, 4).map(function (p, j) { var d = dirAt(pts, j + 1); return [p[0] - d[1] * L.w[j + 1] * .26, p[1] + d[0] * L.w[j + 1] * .26]; }), "#fff6e0", 4, ' opacity=".7"');
  out += '<path d="' + CR(P, true, .7) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the joints: a ring across the leg at each segment end
  for (var j = 1; j < 4; j++) { var p = pts[j], dd = dirAt(pts, j), w = L.w[j] / 2 * .95; out += '<path d="M' + f(p[0] - dd[1] * w) + ' ' + f(p[1] + dd[0] * w) + ' Q' + f(p[0] + dd[0] * 6) + ' ' + f(p[1] + dd[1] * 6) + ' ' + f(p[0] + dd[1] * w) + ' ' + f(p[1] - dd[0] * w) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".8"/>'; }
  // setae on the legs
  if (o.detail !== 0) for (j = 0; j < 10; j++) { var u = .15 + j / 10 * .8, q = polyAt(pts, u), jd = dirAt(pts, Math.round(u * 4)), sd = j % 2 ? 1 : -1, ww = L.w[Math.round(u * 4)] / 2;
    out += seta(q[0] - jd[1] * ww * sd, q[1] + jd[0] * ww * sd, Math.atan2(jd[1], jd[0]) + sd * 1.0, 16 + rnd(i * 20 + j) * 14, 1.2, SETA, .85); }
  // the claw
  var tip = pts[4], dl = dirAt(pts, 4);
  out += claw(tip, dl, L.big ? 84 : 30, L.big ? (o.open ? .2 : 1) : .6, L.side);
  return out;
}
function louse(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, blood = o.blood == null ? .35 : o.blood;
  // the cast shadow
  if (o.shadow !== false) out += '<ellipse cx="30" cy="70" rx="470" ry="360" fill="url(#plshadow)"/>';
  // antennae (5 segments) and legs under the body edge
  ANT.forEach(function (A, k) { var pts = A.p.map(function (p, j) { var w = alive(t, 40 + k * 5 + j, 3 * j / 4, 1.8); return [p[0], p[1] + w]; }); var P = limbPts(pts, A.w);
    out += solid(P, "#e8c084", 1.8, 'pls'); for (var j = 1; j < 5; j++) { var q = pts[j], d = dirAt(pts, j), w = A.w[j] / 2; out += '<path d="M' + f(q[0] - d[1] * w) + ' ' + f(q[1] + d[0] * w) + ' L' + f(q[0] + d[1] * w) + ' ' + f(q[1] - d[0] * w) + '" stroke="' + INK + '" stroke-width="1.5"/>'; }
    for (j = 0; j < 6; j++) { var u = .2 + j * .14, qq = polyAt(pts, u); out += seta(qq[0], qq[1], -1.6 + (k ? .3 : -.3) + (j % 2) * 3.2, 10, 1, SETA, .8); } });
  for (i = 0; i < LEGS.length; i++) out += legSvg(LEGS[i], i, t, o);
  // the tubercles and posterior lobes with their fans of long setae
  TUB.forEach(function (T, k) { var p = T[0], a = T[1], c = Math.cos(a), sn = Math.sin(a), lobe = k >= 5 ? 1.6 : 1;
    var lp = [[p[0] - sn * 18, p[1] + c * 18], [p[0] + c * 26 * lobe - sn * 12, p[1] + sn * 26 * lobe + c * 12], [p[0] + c * 34 * lobe, p[1] + sn * 34 * lobe], [p[0] + c * 26 * lobe + sn * 12, p[1] + sn * 26 * lobe - c * 12], [p[0] + sn * 18, p[1] - c * 18]];
    out += solid(lp, "#e2b06c", 1.8, 'pls');
    if (o.detail !== 0) for (var j = 0; j < 7; j++) { var aa = a + (j - 3) * .2 + alive(t, k * 9 + j, .03, 1), bx = p[0] + c * 30 * lobe, by = p[1] + sn * 30 * lobe; out += seta(bx, by, aa, 60 + rnd(k * 13 + j) * 50, 1.6, "#5a3a22", .9) + '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="2" fill="' + CHITD + '"/>'; } });
  // the body: amber cuticle with volume
  out += '<path d="' + CR(BODY, true) + '" fill="url(#plbody)" stroke="none"/>';
  var inner = "";
  // thoracic muscle masses (the dark streaky wings either side of the midline) with fibres
  var M1 = [Q(548, 232), Q(610, 220), Q(660, 250), Q(650, 330), Q(605, 345), Q(560, 300)], M2 = [Q(740, 238), Q(800, 220), Q(850, 245), Q(845, 315), Q(795, 330), Q(752, 300)];
  [M1, M2].forEach(function (M, k) { inner += '<path d="' + CR(M, true) + '" fill="url(#plmus)" opacity=".85"/>'; for (var j = 0; j < 22; j++) { var a0 = polyAt(M.concat([M[0]]), j / 22), c0 = k ? Q(795, 280) : Q(605, 285); inner += line([a0, [lerp(a0[0], c0[0], .8), lerp(a0[1], c0[1], .8)]], "#3e1a08", 1, ' opacity=".5"'); } });
  // the gut, filled with blood
  var gp = ell(-12, -8, 84 + blood * 10, 128 + blood * 12, -.12, 20), pulse = 1 + alive(t, 7, .015, 1.5);
  inner += G('translate(-12 -8) scale(' + f(pulse) + ') translate(12 8)', '<path d="' + CR(gp, true) + '" fill="url(#' + (blood > .6 ? 'plblood' : 'plgut') + ')" stroke="' + GUTD + '" stroke-width="2"/>' +
    '<path d="' + CR(ell(-12, 10, 60, 90, -.12, 14), true) + '" fill="none" stroke="#2a0a04" stroke-width="1.2" opacity=".45" stroke-dasharray="6 5"/>' +
    '<ellipse cx="-44" cy="-70" rx="22" ry="40" transform="rotate(-12 -44 -70)" fill="#fff" opacity=".22"/>');
  for (i = 0; i < 70; i++) { var ga = rnd(i * 4.4) * 6.28, gr = Math.sqrt(rnd(i * 6.1)) * .85; inner += '<circle cx="' + f(-12 + Math.cos(ga) * 84 * gr) + '" cy="' + f(-8 + Math.sin(ga) * 126 * gr) + '" r="' + f(2 + rnd(i) * 4) + '" fill="' + (i % 3 ? '#5a160a' : '#c0583a') + '" opacity=".45"/>'; }
  for (i = 0; i < 140; i++) { var ra = rnd(i * 1.3) * 6.28, r0 = 120 + rnd(i * 2.2) * 60, r1 = r0 + 60 + rnd(i * 3.1) * 90; inner += line([[Math.cos(ra) * r0 * .9, 30 + Math.sin(ra) * r0], [Math.cos(ra + .05) * r1 * .9, 30 + Math.sin(ra + .05) * r1]], "#9a5a24", 1.1, ' opacity=".35"'); }
  inner += '<path d="' + CR(BODY, true) + '" fill="none" stroke="#f6dcaa" stroke-width="26" opacity=".45"/>';
  inner += line([Q(616, 300), Q(600, 380), Q(606, 470)], GUTD, 6, ' opacity=".55"') + line([Q(770, 300), Q(778, 400), Q(764, 470)], GUTD, 6, ' opacity=".5"');
  // abdominal segment lines and the midline down to the anus slit
  [0, 1, 2, 3].forEach(function (k) { var y0 = 110 + k * 50, hw = 190 - k * 38; inner += line([[-hw - 20, y0 - 30], [-hw * .5, y0 + 6], [0, y0 + 14], [hw * .5, y0 + 6], [hw + 30, y0 - 30]], "#8a4f1e", 1.6, ' opacity=".55"'); });
  inner += '<path d="M42 244 Q46 262 44 282" stroke="' + INK + '" stroke-width="3.5" fill="none"/>';
  // spiracles: a ring with a dark pore and a light halo, three each side
  [[Q(588, 512)], [Q(612, 580)], [Q(640, 640)], [Q(828, 512)], [Q(810, 585)], [Q(790, 645)], [Q(612, 548)], [Q(820, 548)]].forEach(function (S) { var p = S[0];
    inner += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="9" fill="#e4bd80" stroke="#8a4f1e" stroke-width="1.6"/><circle cx="' + f(p[0] + 1) + '" cy="' + f(p[1] + 1) + '" r="4" fill="#3e1a08"/><circle cx="' + f(p[0] - 4) + '" cy="' + f(p[1] - 4) + '" r="2.5" fill="#fff" opacity=".8"/>'; });
  // cuticle micro-folds: hundreds of short wavy strokes
  if (o.detail !== 0) for (i = 0; i < 260; i++) { var u = rnd(i * 2.3), v = rnd(i * 5.9), bx = -200 + u * 420, by = -250 + v * 560, a = rnd(i) * 3.1;
    inner += '<path d="M' + f(bx) + ' ' + f(by) + ' q' + f(Math.cos(a) * 8) + ' ' + f(Math.sin(a) * 8 - 3) + ' ' + f(Math.cos(a) * 16) + ' ' + f(Math.sin(a) * 16) + '" stroke="#8a4f1e" stroke-width=".9" fill="none" opacity=".35"/>'; }
  // body setae: short bristles in sockets over the back
  if (o.detail !== 0) for (i = 0; i < 60; i++) { var u2 = rnd(i * 7.1), v2 = rnd(i * 3.7), sx = -180 + u2 * 380, sy = -230 + v2 * 520;
    inner += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="2.2" fill="' + CHITD + '" opacity=".7"/>' + seta(sx, sy, -1.2 + (sx > 0 ? .9 : -.9) + rnd(i) * .4, 14 + rnd(i * 3) * 12, 1.1, "#4a2a14", .75); }
  out += clipTo(BODY, inner);
  out += '<path d="' + CR(BODY, true) + '" fill="url(#plv)"/><path d="' + CR(BODY, true) + '" fill="#000" filter="url(#plsol)"/>';
  out += hatchBand(BODY.slice(13, 22), 20, .8);
  out += '<ellipse cx="-120" cy="-140" rx="70" ry="34" transform="rotate(-35 -120 -140)" fill="url(#plshine)" opacity=".7"/>';
  out += '<path d="' + CR(BODY, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  // the head: segmented plate, eyes, the mouthparts at the front
  out += solid(HEAD, "#e3b26e", 2.4, 'plv');
  out += line([Q(612, 150), Q(660, 158), Q(714, 150)], "#8a4f1e", 1.5, ' opacity=".6"') + line([Q(616, 104), Q(660, 112), Q(710, 104)], "#8a4f1e", 1.3, ' opacity=".5"');
  [Q(612, 142), Q(712, 136)].forEach(function (p) { out += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="9" ry="12" fill="#2b1206" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(p[0] - 3) + '" cy="' + f(p[1] - 4) + '" r="2.6" fill="#fff" opacity=".85"/>'; });
  out += '<path d="M' + f(Q(648, 44)[0]) + ' ' + f(Q(648, 44)[1]) + ' Q' + f(Q(662, 26)[0]) + ' ' + f(Q(662, 26)[1]) + ' ' + f(Q(678, 44)[0]) + ' ' + f(Q(678, 44)[1]) + '" fill="#b06a2c" stroke="' + INK + '" stroke-width="1.6"/>';
  for (i = 0; i < 6; i++) out += seta(Q(640 + i * 9, 48)[0], Q(640, 48)[1], -1.57 + (i - 2.5) * .2, 12, 1, SETA, .8);
  out += '<ellipse cx="-50" cy="-360" rx="16" ry="30" fill="url(#plshine)" opacity=".6"/>';
  if (o.stylet) { var st = Q(662, 30); out += line([st, [st[0] + o.stylet[0], st[1] + o.stylet[1]]], "#6b2f0e", 4); }
  return place(x, y, s, out, o.rot);
}

// ════════ 2. THE HEAD LOUSE, from above (after the macro of a male: long body, segmented abdomen, dark pleural plates,
//  slimmer legs with smaller claws). Local units: ~ −120..120 × −330..330 ════════
function headLouse(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  out += '<ellipse cx="20" cy="40" rx="190" ry="330" fill="url(#plshadow)"/>';
  // legs: three pairs on the thorax, slimmer, with a smaller claw
  [[-1, -120, -.55], [1, -120, .55], [-1, -85, .15], [1, -85, -.15], [-1, -50, .6], [1, -50, -.6]].forEach(function (Lg, k) {
    var sd = Lg[0], y0 = Lg[1], tw = Lg[2], w = alive(t, k * 4, 3, 1.4);
    var pts = [[sd * 40, y0], [sd * 95, y0 - 10 + tw * 40], [sd * 140, y0 + 20 + tw * 80 + w], [sd * 168, y0 + 70 + tw * 90 + w]];
    out += solid(limbPts(pts, [24, 22, 20, 14]), "#eadbbd", 1.8, 'pls');
    for (var j = 1; j < 3; j++) { var p = pts[j], d = dirAt(pts, j); out += '<path d="M' + f(p[0] - d[1] * 11) + ' ' + f(p[1] + d[0] * 11) + ' L' + f(p[0] + d[1] * 11) + ' ' + f(p[1] - d[0] * 11) + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
    out += claw(pts[3], dirAt(pts, 3), 20, .6, sd > 0 ? 1 : -1);
  });
  // antennae
  [-1, 1].forEach(function (sd) { var pts = [[sd * 30, -250], [sd * 70, -272], [sd * 100, -300], [sd * 118, -335]]; out += solid(limbPts(pts, [14, 12, 11, 9]), "#eadbbd", 1.5, 'pls'); });
  // abdomen: seven segments with dark pleural plates and spiracles
  var AB = [[-60, -40], [-96, 10], [-118, 80], [-124, 150], [-112, 220], [-84, 280], [-40, 318], [0, 326], [40, 318], [84, 280], [112, 220], [124, 150], [118, 80], [96, 10], [60, -40]];
  out += shape(AB, "#efe3c8", 0);
  var inn = '<path d="M-40 0 Q-20 120 -10 260 L10 260 Q20 120 40 0 Z" fill="#8a6a4a" opacity=".45"/>';
  for (var k = 0; k < 7; k++) { var yy = 10 + k * 42; inn += line([[-130, yy - 6], [-60, yy + 8], [0, yy + 12], [60, yy + 8], [130, yy - 6]], "#9c7c56", 1.6, ' opacity=".7"');
    [-1, 1].forEach(function (sd) { inn += '<path d="M' + (sd * 128) + ' ' + (yy - 6) + ' Q' + (sd * 100) + ' ' + (yy + 10) + ' ' + (sd * 112) + ' ' + (yy + 36) + '" stroke="#3a2416" stroke-width="9" fill="none" opacity=".75"/><circle cx="' + (sd * 92) + '" cy="' + (yy + 18) + '" r="5" fill="#3a2416"/>'; }); }
  for (k = 0; k < 40; k++) inn += seta(-110 + rnd(k) * 220, -20 + rnd(k * 3) * 330, -1.57 + (rnd(k * 7) - .5) * 2, 12, 1, "#6a5a48", .7);
  out += clipTo(AB, inn) + vol(AB, 'plv') + hatchBand(AB.slice(9, 13), 16, .8) + '<path d="' + CR(AB, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // thorax and head
  var TH = [[-50, -150], [-62, -110], [-62, -60], [-50, -36], [0, -30], [50, -36], [62, -60], [62, -110], [50, -150], [0, -158]];
  out += solid(TH, "#f1e6cf", 2.2) + '<path d="M-30 -150 L-36 -120 M30 -150 L36 -120" stroke="#3a2416" stroke-width="6" opacity=".7"/>';
  var HD = [[-34, -150], [-44, -190], [-40, -236], [-22, -262], [0, -268], [22, -262], [40, -236], [44, -190], [34, -150]];
  out += solid(HD, "#f3e9d4", 2.2) + '<circle cx="-40" cy="-205" r="9" fill="#1a0f08"/><circle cx="40" cy="-205" r="9" fill="#1a0f08"/><circle cx="-43" cy="-208" r="2.5" fill="#fff"/><circle cx="37" cy="-208" r="2.5" fill="#fff"/>';
  out += '<ellipse cx="-30" cy="-100" rx="18" ry="30" fill="url(#plshine)" opacity=".7"/><ellipse cx="-50" cy="60" rx="20" ry="60" fill="url(#plshine)" opacity=".5"/>';
  return place(x, y, s, out, o.rot);
}

// ════════ 3. THE NIT on a hair near its root: the oval egg leaning off the shaft, its operculum (cap) with a ring of
//  aeropyle domes, the cement sheath wrapping the hair, the embryo seen through the shell (eye spots, folded legs).
//  o.hatch 0..1 (cap swings open, the nymph climbs out), o.embryo true. Local: the egg ~ 0..170 along its axis ════════
function nit(x, y, s, o) {
  o = o || {}; var t = now(), out = "", h = o.hatch || 0;
  // cement sheath: a translucent collar round the hair from y 40 to 170, with growth ribs
  var SH = [[-26, 40], [-30, -20], [-26, -100], [26, -100], [30, -20], [26, 40]];
  out += '<path d="' + CR(SH, true) + '" fill="' + CEM + '" opacity=".75" stroke="' + INK + '" stroke-width="1.4"/>';
  for (var i = 0; i < 9; i++) out += line([[-28, 30 - i * 14], [0, 36 - i * 14], [28, 30 - i * 14]], NITD, 1.2, ' opacity=".8"');
  // the egg body leaning out at ~25°
  var EG = [[0, 0], [-30, -20], [-52, -70], [-60, -130], [-50, -190], [-26, -228], [0, -236], [26, -228], [50, -190], [60, -130], [52, -70], [30, -20]];
  var body = '<path d="' + CR(EG, true) + '" fill="url(#plnit)"/>';
  if (o.embryo !== false && h < .5) { // the embryo: a folded nymph, eye spots red, legs tucked
    body += '<path d="' + CR(ell(0, -110, 34, 80, 0, 14), true) + '" fill="#e4cfa0" opacity=".7"/>' + '<circle cx="-14" cy="-178" r="6" fill="#8a1f12"/><circle cx="14" cy="-178" r="6" fill="#8a1f12"/>';
    for (i = 0; i < 3; i++) { body += line([[-14, -150 + i * 30], [-36, -140 + i * 30], [-30, -120 + i * 30]], "#b48a54", 3, ' opacity=".7"') + line([[14, -150 + i * 30], [36, -140 + i * 30], [30, -120 + i * 30]], "#b48a54", 3, ' opacity=".7"'); }
    body += line([[-8, -60], [0, -40], [8, -60]], "#b48a54", 2, ' opacity=".6"'); }
  if (h >= .5) body += '<path d="' + CR(EG, true) + '" fill="#f4ecd8" opacity=".5"/>';
  body += '<ellipse cx="-24" cy="-150" rx="12" ry="40" fill="#fff" opacity=".6"/>';
  out += G('translate(30 10) rotate(14)', clipTo(EG, body) + vol(EG, 'pls') + hatchBand(EG.slice(7, 11), 10, .7) + '<path d="' + CR(EG, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
    // the operculum: a domed cap with a ring of aeropyles; it swings open when hatching
    G('translate(0 -228) rotate(' + f(-70 * clamp(h * 2)) + ' -30 0)', '<path d="M-34 0 Q-36 -30 0 -38 Q36 -30 34 0 Z" fill="url(#plnit)" stroke="' + INK + '" stroke-width="2"/>' +
      [-24, -12, 0, 12, 24].map(function (ax, k) { return '<ellipse cx="' + ax + '" cy="' + (-24 - (k === 2 ? 8 : k % 2 ? 6 : 0)) + '" rx="6" ry="5" fill="#fbf6e8" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + ax + '" cy="' + (-25 - (k === 2 ? 8 : k % 2 ? 6 : 0)) + '" r="1.6" fill="' + INK + '"/>'; }).join("")) +
    (h > .5 ? G('translate(0 -236)', louse(0, -30 * clamp((h - .5) * 2), .09, { detail: 0, shadow: false, blood: .1 })) : ''));
  return place(x, y, s, out, o.rot);
}

// ════════ 4. SKIN BLOCK (a cut-away like the source video's: the skin's surface with its coarse hairs in perspective, and
//  the cut face showing stratum corneum, epidermis with cells, papillae, dermis with collagen, capillary loops, a vessel,
//  the follicles). o.louse: louse on the surface (true), o.feed 0..1 (stylets down into the capillary, blood up),
//  o.itch 0..1 (red halo and saliva), o.spots (bluish maculae), o.nits ════════
function skinBlock(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  var TL = [-300, -150], TR = [260, -150], BR = [320, 30], BL = [-240, 30], DEP = 360;
  // the top face (skin surface)
  var top = [TL, TR, BR, BL];
  out += '<path d="M' + top.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#plskin)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  var surf = "";
  for (i = 0; i < 70; i++) { var u = rnd(i * 3.3), v = rnd(i * 1.9), px = lerp(lerp(TL[0], TR[0], u), lerp(BL[0], BR[0], u), v), py = lerp(-150, 30, v);
    surf += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="3" ry="1.6" fill="' + SKIND + '" opacity=".6"/>'; }
  for (i = 0; i < 14; i++) { var yy = -140 + i * 13; surf += line([[-300 + (yy + 150) / 3, yy], [-100, yy + 3 + rnd(i) * 4], [100, yy - 2], [260 + (yy + 150) / 3, yy + 2]], SKIND, .9, ' opacity=".4"'); }
  if (o.itch) surf += '<ellipse cx="' + f(o.at ? o.at[0] : -10) + '" cy="' + f(o.at ? o.at[1] : -10) + '" rx="' + f(210 * o.itch) + '" ry="' + f(90 * o.itch) + '" fill="url(#plitch)"/><ellipse cx="' + f(o.at ? o.at[0] : -10) + '" cy="' + f(o.at ? o.at[1] : -10) + '" rx="' + f(90 * o.itch) + '" ry="' + f(36 * o.itch) + '" fill="url(#plitch)"/>';
  if (o.spots) [[-170, -80, 1], [120, -100, .8], [60, 0, 1.1], [-90, 10, .7], [190, -30, .9]].forEach(function (q, k) { surf += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + (40 * q[2]) + '" ry="' + (18 * q[2]) + '" fill="url(#plbruise)" transform="rotate(' + (k * 23 - 30) + ' ' + q[0] + ' ' + q[1] + ')"/>'; });
  out += clipD('M' + top.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z', surf);
  // the front cut face
  var FF = [BL, BR, [BR[0], BR[1] + DEP], [BL[0], BL[1] + DEP]];
  var cut = '<rect x="-240" y="30" width="560" height="' + DEP + '" fill="url(#plderm)"/>';
  // dermis collagen: wavy fibre bundles
  for (i = 0; i < 26; i++) { var y0 = 120 + rnd(i) * 260, x0 = -250 + rnd(i * 2) * 400; cut += line([[x0, y0], [x0 + 40, y0 - 8 + rnd(i * 5) * 16], [x0 + 80, y0 + 4], [x0 + 130, y0 - 6]], DERMD, 2, ' opacity=".7"'); }
  // epidermis with papillae: a wavy lower border, cells with nuclei
  var EB = [[-240, 30]]; for (i = 0; i <= 14; i++) EB.push([-240 + i * 40, 92 + (i % 2 ? 26 : -4)]); EB.push([320, 30]);
  cut += '<path d="' + CR(EB, false, .8) + ' Z" fill="url(#plepi)"/>';
  for (i = 0; i < 80; i++) { var cx = -236 + rnd(i * 4.1) * 552, cy = 44 + rnd(i * 2.7) * 60; cut += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="8" ry="5.5" fill="#f2c4b6" stroke="' + EPID + '" stroke-width=".9"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="2" fill="#9c5a52"/>'; }
  cut += '<rect x="-240" y="30" width="560" height="10" fill="#f6e2c8" stroke="' + EPID + '" stroke-width="1"/>' + line(EB.slice(1, -1), EPID, 2);
  // capillary loops up into each papilla, and the vessel below
  for (i = 1; i < 14; i += 2) { var cxp = -240 + i * 40; cut += '<path d="M' + (cxp - 8) + ' 190 Q' + (cxp - 9) + ' 118 ' + cxp + ' 112 Q' + (cxp + 9) + ' 118 ' + (cxp + 8) + ' 190" stroke="#c4433a" stroke-width="5" fill="none"/><path d="M' + (cxp - 8) + ' 190 Q' + (cxp - 9) + ' 118 ' + cxp + ' 112" stroke="#e98a7e" stroke-width="1.6" fill="none"/>'; }
  cut += '<path d="M-240 186 C-100 200 60 176 320 196 L320 236 C60 216 -100 240 -240 226 Z" fill="url(#plves)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 14; i++) { var bx = -230 + ((i * 41 + t * 40) % 540); cut += '<ellipse cx="' + f(bx) + '" cy="' + f(208 + Math.sin(i) * 6) + '" rx="8" ry="4.5" fill="#d8453a" stroke="#7a0f0b" stroke-width=".9"/>'; }
  cut += '<path d="M-240 286 C-60 300 100 270 320 296 L320 322 C100 296 -60 326 -240 312 Z" fill="#6f86a6" stroke="' + INK + '" stroke-width="1.8"/>';
  // follicles cut open: sheath, bulb, papilla, sebaceous gland, the hair inside
  [[-150, 1], [110, -1], [250, 1]].forEach(function (F, k) { var fx = F[0], lean = F[1] * 30;
    var fp = [[fx, 30], [fx + lean * .4, 130], [fx + lean * .8, 230], [fx + lean, 300]];
    cut += solid(limbPts(fp, [40, 44, 46, 60]), "#e8b3a0", 1.6, 'pls') + hair(fp.slice(0, 3).concat([[fx + lean * .95, 292]]), 20, { scales: false });
    cut += '<ellipse cx="' + f(fx + lean) + '" cy="300" rx="24" ry="20" fill="#d98b78" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + f(fx + lean) + '" cy="306" rx="10" ry="9" fill="#c4433a"/>';
    cut += '<path d="' + CR(ell(fx + lean * .4 + 34 * F[1], 120, 20, 28, 0, 10), true) + '" fill="#f1d27a" stroke="' + INK + '" stroke-width="1.4"/>'; });
  cut += '<rect x="-240" y="30" width="560" height="' + DEP + '" fill="url(#pls)"/>';
  // the stylets down to the capillary, blood rising
  if (o.feed) { var sx = o.at ? o.at[0] + 6 : -4, k2 = clamp(o.feed), ey2 = lerp(30, 200, k2);
    cut += line([[sx, 30], [sx + 2, ey2]], "#6b2f0e", 4) + (k2 > .7 ? line([[sx, 200], [sx + 1, 40]], BLOOD, 2.2, ' stroke-dasharray="7 6" stroke-dashoffset="' + f(-t * 40) + '"') : '');
    if (o.itch) for (i = 0; i < 9; i++) { var a = rnd(i) * 6.28, r = 14 + rnd(i * 3) * 40 * o.itch; cut += '<circle cx="' + f(sx + Math.cos(a) * r) + '" cy="' + f(70 + Math.sin(a) * r * .6) + '" r="' + f(3 + rnd(i * 2) * 4) + '" fill="' + SALIVA + '" stroke="#4d6a1e" stroke-width=".8" opacity=".85"/>'; } }
  out += clipD('M' + FF.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z', cut) + '<path d="M' + FF.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the right side face, darker
  var SF = [BR, TR, [TR[0], TR[1] + DEP], [BR[0], BR[1] + DEP]];
  out += '<path d="M' + SF.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#d9a790" stroke="' + INK + '" stroke-width="2.4"/>';
  out += clipD('M' + SF.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z', '<path d="M260 -140 L320 40 L320 84 L260 -96 Z" fill="#e6a596"/><path d="M260 30 L320 210 L320 246 L260 66 Z" fill="#a8302a"/>' + '<rect x="250" y="-160" width="80" height="460" fill="url(#plh)" opacity=".5"/>');
  // coarse hairs rising from the surface (thick, curly), drawn back to front
  var HS = o.hairs || [[-220, -120, -1], [-120, -120, 1], [150, -125, 1], [210, -90, -1], [-260, -40, 1], [-190, 0, 1], [160, 0, -1], [250, 10, 1], [-150, 30, 1], [110, 30, -1]];
  HS.forEach(function (H, k) { var hx = H[0], hy = H[1], sd = H[2], sw = alive(t, k * 3, 4, .8), Lh = 210 + rnd(k) * 80;
    var pts = [[hx, hy], [hx + sd * 10, hy - Lh * .3], [hx + sd * 4 + sw, hy - Lh * .55], [hx + sd * 22 + sw, hy - Lh * .8], [hx + sd * 46 + sw * 1.4, hy - Lh * .95]];
    out += '<ellipse cx="' + f(hx) + '" cy="' + f(hy + 2) + '" rx="12" ry="5" fill="' + SKIND + '" stroke="' + INK + '" stroke-width="1"/>' + hair(pts, 18, {});
    if (o.nits && k % 3 === 0) out += nit(hx + sd * 6, hy - 40, .22, { rot: sd * 10 }); });
  return place(x, y, s, out, o.rot);
}

// ════════ 5. HAIR IN SECTION (cuticle rings, cortex with fibres, medulla). r radius, o.oval for the pubic hair ════════
function hairX(x, y, r, o) {
  o = o || {}; var out = "", rx = r * (o.oval ? 1.25 : 1), ry = r * (o.oval ? .85 : 1);
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#a77d58" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx * .86) + '" ry="' + f(ry * .86) + '" fill="#6e4a2e" stroke="#d6b48c" stroke-width="1.2"/>';
  for (var i = 0; i < 40; i++) { var a = rnd(i) * 6.28, rr = rnd(i * 3) * .75; out += '<circle cx="' + f(x + Math.cos(a) * rx * rr) + '" cy="' + f(y + Math.sin(a) * ry * rr) + '" r="' + f(r * .05) + '" fill="#9a7048" opacity=".9"/>'; }
  out += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx * .22) + '" ry="' + f(ry * .2) + '" fill="#e9d6b5" stroke="#4a2e1a" stroke-width="1"/>';
  out += '<ellipse cx="' + f(x - rx * .35) + '" cy="' + f(y - ry * .4) + '" rx="' + f(rx * .25) + '" ry="' + f(ry * .12) + '" fill="#fff" opacity=".35" transform="rotate(-30 ' + f(x - rx * .35) + ' ' + f(y - ry * .4) + ')"/>';
  return out;
}

// ════════ 6. THE CLAW CLOSE-UP: the end of a massive leg (tibia with its thumb and spines, tarsus, claw) shut round a
//  hair seen in section. o.hair "thick" (fits: the claw closes tight) | "thin" (head hair: slips, gaps) ════════
function clawZoom(x, y, s, o) {
  o = o || {}; var t = now(), out = "", thin = o.hair === "thin";
  var pts = [[-330, 150], [-230, 90], [-120, 40], [-30, 8]];
  var P = limbPts(pts, [150, 160, 170, 150]);
  out += '<path d="' + CR(P, true, .7) + '" fill="url(#plleg)"/>';
  var inn = ""; for (var k = 0; k < 14; k++) { var off = (k / 13 - .5) * .8; inn += line(pts.map(function (p, j) { var d = dirAt(pts, j); return [p[0] - d[1] * 150 * off, p[1] + d[0] * 150 * off]; }), "#a2622a", 1.4, ' opacity=".5"'); }
  inn += '<ellipse cx="-60" cy="30" rx="80" ry="55" fill="#6b2f0e" opacity=".6" filter="url(#plsoft8)"/>';
  for (k = 0; k < 120; k++) { var a = rnd(k) * 6.28; inn += '<path d="M' + f(-300 + rnd(k * 2) * 290) + ' ' + f(-40 + rnd(k * 3) * 230) + ' q4 -3 8 0" stroke="#8a4f1e" stroke-width="1" fill="none" opacity=".4"/>'; }
  out += clipTo(P, inn) + vol(P, 'plv') + hatchBand(P.slice(0, 4).map(function (p) { return [p[0], p[1] + 4]; }), 20, .7) + '<path d="' + CR(P, true, .7) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  for (k = 1; k < 3; k++) { var p = pts[k], d = dirAt(pts, k); out += line([[p[0] - d[1] * 80, p[1] + d[0] * 80], [p[0] + d[0] * 8, p[1] + d[1] * 8], [p[0] + d[1] * 80, p[1] - d[0] * 80]], INK, 2); }
  for (k = 0; k < 16; k++) { var u = rnd(k * 9), q = polyAt(pts, u), sd = k % 2 ? 1 : -1, dq = dirAt(pts, Math.round(u * 3)); out += seta(q[0] - dq[1] * 78 * sd, q[1] + dq[0] * 78 * sd, Math.atan2(dq[1], dq[0]) + sd * 1.1, 40 + rnd(k) * 30, 2, SETA); }
  // the hair, in section, sitting in the claw's ring
  var hx = 110, hy = 20, hr = thin ? 34 : 70, wob = thin ? alive(t, 3, 10, 2.2) : 0;
  out += hairX(hx + wob, hy, hr, { oval: !thin });
  // the thumb (lower) with spines, and the claw (upper) closing round the hair
  out += solid([[-40, 60], [20, 110], [90, 104], [150, 86], [110, 70], [40, 64], [-10, 40]], "#c9884a", 2.4);
  for (k = 0; k < 4; k++) out += '<path d="M' + (50 + k * 26) + ' ' + (90 - k * 3) + ' l' + (6 + k) + ' -16 l6 14 Z" fill="' + CHITD + '"/>';
  var C = [[-40, -30], [40, -80], [140, -92], [220, -52], [236, 20], [206, 84], [168, 104], [176, 70], [196, 20], [180, -30], [120, -52], [40, -40], [-20, 10]];
  out += '<path d="' + CR(C, true, .8) + '" fill="url(#plclaw)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  out += line([[20, -60], [120, -80], [200, -50], [222, 10]], "#f0a868", 7, ' opacity=".75"') + line([[40, -58], [120, -74]], "#fff", 2.5, ' opacity=".7"');
  if (thin) out += '<path d="M' + (hx + 40) + ' ' + (hy - 50) + ' l26 -20 M' + (hx + 40) + ' ' + (hy + 50) + ' l26 20" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>';
  return place(x, y, s, out, o.rot);
}

// ════════ 7. SKIN PATCH CLOSE-UP with the bluish spots (maculae caeruleae): skin with pores, fine creases, coarse hairs,
//  slate-grey-blue irregular spots each round a bite point, and the itch scratches ════════
function bluePatch(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  var R = [[-290, -330], [290, -330], [290, 330], [-290, 330]];
  out += '<rect x="-300" y="-340" width="600" height="680" fill="url(#plskin)"/>';
  for (i = 0; i < 26; i++) out += line([[-300, -330 + i * 26 + rnd(i) * 8], [-100, -322 + i * 26], [100, -330 + i * 26 + rnd(i * 2) * 10], [300, -326 + i * 26]], SKIND, 1, ' opacity=".35"');
  for (i = 0; i < 160; i++) out += '<circle cx="' + f(-290 + rnd(i * 3.1) * 580) + '" cy="' + f(-330 + rnd(i * 1.7) * 660) + '" r="1.8" fill="' + SKIND + '" opacity=".7"/>';
  [[-120, -150, 1.2], [110, -40, 1], [-40, 140, 1.3], [170, 200, .8], [-200, 80, .7]].forEach(function (q, k) {
    var rr = 60 * q[2] * (o.show == null ? 1 : o.show);
    var pts = []; for (var j = 0; j < 12; j++) { var a = j / 12 * 6.28, r2 = rr * (.75 + rnd(k * 20 + j) * .45); pts.push([q[0] + Math.cos(a) * r2 * 1.2, q[1] + Math.sin(a) * r2]); }
    out += '<path d="' + CR(pts, true) + '" fill="#7d90b0" opacity=".45" filter="url(#plsoft)"/><path d="' + CR(pts.map(function (p) { return [lerp(q[0], p[0], .55), lerp(q[1], p[1], .55)]; }), true) + '" fill="#5a6d93" opacity=".45" filter="url(#plsoft)"/>';
    out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#9e2a22" stroke="#5a0b07" stroke-width="1"/>'; });
  // scratch marks
  [[-230, -260, 1], [-180, -250, 1], [60, 60, -1], [90, 70, -1]].forEach(function (q) { out += line([[q[0], q[1]], [q[0] + 30 * q[2], q[1] + 60], [q[0] + 50 * q[2], q[1] + 130]], "#d26a5c", 3, ' opacity=".6"'); });
  // coarse hairs over it
  [[-260, 300, 1], [-60, 320, -1], [140, 320, 1], [250, 280, -1], [-160, 330, 1]].forEach(function (H, k) { var sw = alive(t, k, 4, .8); out += hair([[H[0], H[1]], [H[0] + H[2] * 14, H[1] - 150], [H[0] + H[2] * 10 + sw, H[1] - 290], [H[0] + H[2] * 50 + sw, H[1] - 420]], 16, {}); });
  return clipTo(R.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }), place(x, y, s, out));
}


// ════════ 8. THE GORILLA'S HEAD (traced from a portrait of a western lowland gorilla; local = photo px(800 wide) − (400, 260)):
//  the high crown, the heavy brow ridge, deep-set eyes, the broad flat nose with flared nostrils, the bare dark muzzle and
//  lips, the fur all round, done strand by strand. o.blink ════════
function gorilla(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  function g(px, py) { return [px - 400, py - 260]; }
  var HEADO = [g(330, 18), g(260, 40), g(200, 90), g(158, 160), g(150, 250), g(165, 340), g(205, 420), g(270, 480), g(360, 510), g(470, 505), g(560, 470), g(610, 400), g(625, 300), g(610, 190), g(570, 100), g(500, 45), g(420, 18)];
  // the shoulders and fur mass behind
  out += solidP([g(20, 560), g(60, 440), g(160, 390), g(640, 390), g(780, 340), g(820, 560)], "#3b3633", 2.4);
  for (i = 0; i < 260; i++) { var u = rnd(i * 2.9), v = rnd(i * 4.3), px = 60 + u * 720, py = 400 + v * 130, a = -1.9 + u * .9;
    out += line([g(px, py), g(px + Math.cos(a) * 30, py + Math.sin(a) * 30)].map(function (p) { return p; }), i % 3 ? "#6a625c" : "#211d1b", 1.6, ' opacity=".7"'); }
  // the head with fur
  out += solid(HEADO, "#4a4440", 2.6);
  var fur = "";
  for (i = 0; i < 700; i++) { var ang = rnd(i * 1.7) * 6.28, rr = .55 + rnd(i * 3.3) * .5, c = g(390, 270), px2 = c[0] + Math.cos(ang) * 250 * rr, py2 = c[1] + Math.sin(ang) * 260 * rr, fa = ang + Math.PI / 2 + (rnd(i) - .5) * .6 + (Math.sin(ang) > 0 ? .4 : -.2), Lf = 18 + rnd(i * 5) * 20;
    fur += '<path d="M' + f(px2) + ' ' + f(py2) + ' q' + f(Math.cos(fa) * Lf * .5 + 3) + ' ' + f(Math.sin(fa) * Lf * .5) + ' ' + f(Math.cos(fa) * Lf) + ' ' + f(Math.sin(fa) * Lf) + '" stroke="' + (i % 4 === 0 ? '#8a817a' : i % 3 ? '#2a2523' : '#5c544e') + '" stroke-width="' + (1.2 + rnd(i) * .8) + '" fill="none" opacity=".8"/>'; }
  fur += '<ellipse cx="' + g(300, 80)[0] + '" cy="' + g(300, 80)[1] + '" rx="120" ry="60" fill="#a89c90" opacity=".25" filter="url(#plsoft8)"/>';
  out += clipTo(HEADO, fur);
  // the bare face: brow ridge, mask down to the muzzle
  var FACE = [g(268, 140), g(330, 118), g(420, 108), g(505, 118), g(530, 160), g(505, 230), g(510, 300), g(540, 370), g(525, 430), g(450, 455), g(360, 450), g(310, 410), g(300, 340), g(318, 280), g(296, 210)];
  out += solid(FACE, "#3e4a52", 2.4);
  var fc = "";
  for (i = 0; i < 40; i++) { var yy = 140 + i * 8; fc += line([g(290, yy), g(360, yy + 4 + rnd(i) * 6), g(450, yy - 2), g(530, yy + 3)], "#2a3238", 1.1, ' opacity=".55"'); }
  fc += '<path d="' + CR([g(280, 150), g(340, 128), g(420, 120), g(500, 130), g(520, 160), g(420, 152), g(330, 168)], true) + '" fill="#2b3439"/>';   // brow ridge shadow
  fc += line([g(285, 140), g(350, 120), g(430, 112), g(505, 122)], "#7b8a94", 3, ' opacity=".7"');
  out += clipTo(FACE, fc);
  // eyes: deep set, brown iris, catchlight; blink
  var bl = o.blink || 0;
  [[g(335, 212), 22], [g(445, 186), 24]].forEach(function (E, k) { var e = E[0], r = E[1];
    out += '<ellipse cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" rx="' + (r + 10) + '" ry="' + (r * .7) + '" fill="#1f2529"/>';
    out += '<ellipse cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" rx="' + r + '" ry="' + f(r * .55 * (1 - bl)) + '" fill="#5a3218" stroke="#111" stroke-width="2"/>';
    if (bl < .8) out += '<circle cx="' + f(e[0] + 2) + '" cy="' + f(e[1]) + '" r="' + f(r * .32) + '" fill="#120a06"/><circle cx="' + f(e[0] - 5) + '" cy="' + f(e[1] - 4) + '" r="3.5" fill="#fff"/>';
    out += line([[e[0] - r - 6, e[1] - r * .5], [e[0], e[1] - r * .8], [e[0] + r + 6, e[1] - r * .5]], "#111", 3);
    out += line([[e[0] - r, e[1] + r * .7], [e[0], e[1] + r * .95], [e[0] + r, e[1] + r * .7]], "#2b3439", 2, ' opacity=".8"'); });
  // nose: broad bridge and flared nostrils
  out += solid([g(360, 270), g(400, 240), g(450, 238), g(490, 270), g(500, 320), g(470, 350), g(430, 345), g(410, 352), g(370, 350), g(345, 320)], "#46535c", 2.2);
  out += '<path d="' + CR([g(368, 322), g(392, 306), g(412, 330), g(392, 344)], true) + '" fill="#141a1e"/><path d="' + CR([g(440, 328), g(462, 304), g(488, 318), g(470, 342)], true) + '" fill="#141a1e"/>';
  out += line([g(400, 250), g(420, 290), g(425, 330)], "#6f7f8a", 3, ' opacity=".6"');
  // muzzle, lips
  out += line([g(345, 405), g(400, 418), g(460, 412), g(515, 395)], "#141a1e", 3.5) + line([g(360, 425), g(430, 440), g(500, 422)], "#5c6a73", 2, ' opacity=".8"');
  out += line([g(330, 360), g(320, 400), g(345, 440)], "#2a3238", 2, ' opacity=".7"') + line([g(525, 350), g(540, 400), g(515, 440)], "#2a3238", 2, ' opacity=".7"');
  out += '<ellipse cx="' + g(430, 380)[0] + '" cy="' + g(430, 380)[1] + '" rx="60" ry="22" fill="#9aa8b2" opacity=".25"/>';
  return place(x, y, s, out, o.rot);
}

// ════════ 9. THE WASHING MACHINE (front loader, traced from a photo): white body, the control strip with display and
//  knob, the black door ring with its chrome rim and glass, the drum with sheets tumbling in hot water, the filter flap.
//  o.spin (radians), o.hot (steam and a red temperature tag) ════════
function washer(x, y, s, o) {
  o = o || {}; var t = now(), out = "", sp = o.spin == null ? t * 2.2 : o.spin;
  out += '<ellipse cx="0" cy="300" rx="190" ry="18" fill="url(#plshadow)"/>';
  out += solidP([[-160, -290], [160, -290], [166, -282], [166, 290], [-166, 290], [-166, -282]], "#f4f4f2", 2.6);
  out += '<rect x="-166" y="-290" width="332" height="80" fill="#e6e7e6" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="-150" y="-272" width="110" height="18" rx="3" fill="#2a2d33"/><rect x="-142" y="-268" width="40" height="10" fill="#7fd0f0" opacity=".8"/>';
  out += '<circle cx="40" cy="-250" r="24" fill="#cfd3d6" stroke="' + INK + '" stroke-width="2"/><circle cx="40" cy="-250" r="16" fill="#eef0f1" stroke="#8d969d" stroke-width="1.5"/><line x1="40" y1="-250" x2="52" y2="-262" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 4; i++) out += '<circle cx="' + (90 + i * 18) + '" cy="-250" r="5" fill="' + (i === 0 && o.hot ? '#e0453a' : '#b9bfc4') + '"/>';
  // the door: black ring, chrome rim, glass with the drum behind
  out += '<circle cx="0" cy="40" r="140" fill="#1c1e22" stroke="' + INK + '" stroke-width="2.6"/><circle cx="0" cy="40" r="120" fill="url(#plv)"/>';
  out += '<circle cx="0" cy="40" r="112" fill="none" stroke="#c9cfd4" stroke-width="10"/><circle cx="0" cy="40" r="112" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="60 400" opacity=".8"/>';
  var drum = '<circle cx="0" cy="40" r="104" fill="#8e9aa4"/>';
  for (i = 0; i < 40; i++) { var a = i / 40 * 6.28 + sp * .3, r = 30 + (i % 4) * 18; drum += '<circle cx="' + f(Math.cos(a) * r) + '" cy="' + f(40 + Math.sin(a) * r) + '" r="2.4" fill="#5b6670"/>'; }
  // sheets tumbling
  [[0, "#e9eef4"], [2.1, "#c9d9e8"], [4.2, "#f1e2c8"]].forEach(function (S, k) { var a = sp + S[0], cx = Math.cos(a) * 42, cy = 50 + Math.sin(a) * 36;
    drum += '<path d="' + CR([[cx - 50, cy - 10], [cx - 10, cy - 34], [cx + 40, cy - 20], [cx + 52, cy + 14], [cx + 10, cy + 30], [cx - 40, cy + 22]], true) + '" fill="' + S[1] + '" stroke="' + INK + '" stroke-width="1.6"/>' + line([[cx - 30, cy - 6], [cx + 10, cy + 4], [cx + 30, cy - 4]], "#9aa8b4", 1.4); });
  drum += '<path d="M-104 80 Q-50 ' + f(64 + Math.sin(t * 3) * 6) + ' 0 80 T104 80 L104 150 L-104 150 Z" fill="#7fb2d6" opacity=".55"/>';
  out += clipTo(ell(0, 40, 104, 104, 0, 24), drum);
  out += '<ellipse cx="-40" cy="-10" rx="40" ry="20" transform="rotate(-35 -40 -10)" fill="#fff" opacity=".35"/>';
  out += '<rect x="132" y="10" width="16" height="60" rx="5" fill="#2a2d33"/><rect x="100" y="246" width="48" height="26" rx="4" fill="#e6e7e6" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.hot) { for (i = 0; i < 4; i++) { var sx = -60 + i * 40, ph = (t * .6 + i * .27) % 1; out += line([[sx, -300 - ph * 80], [sx + 12, -330 - ph * 80], [sx - 6, -360 - ph * 80], [sx + 8, -390 - ph * 80]], "#9aa8b4", 4, ' opacity="' + f(.7 * (1 - ph)) + '"'); } }
  return place(x, y, s, out, o.rot);
}

// ════════ 10. THE LOTION BOTTLE (a pharmacy lotion: white HDPE bottle with flip cap and a printed label), the NIT COMB
//  (traced from a photo: plastic grip and a row of fine steel teeth) and a CALENDAR page ════════
function bottle(x, y, s, o) {
  o = o || {}; var out = "";
  out += '<ellipse cx="0" cy="200" rx="110" ry="14" fill="url(#plshadow)"/>';
  out += solid([[-90, -110], [-96, -60], [-96, 180], [-80, 196], [80, 196], [96, 180], [96, -60], [90, -110], [50, -140], [-50, -140]], "#f6f5f1", 2.6);
  out += solid([[-40, -140], [-42, -200], [-30, -214], [30, -214], [42, -200], [40, -140]], "#4a6f8a", 2.4) + line([[-42, -170], [42, -170]], INK, 1.6);
  out += '<rect x="-80" y="-40" width="160" height="170" rx="8" fill="#e6eef3" stroke="' + INK + '" stroke-width="1.8"/><rect x="-80" y="-40" width="160" height="40" rx="8" fill="#4a6f8a"/>';
  out += '<text x="0" y="-12" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#fff">لوشن</text><text x="0" y="40" text-anchor="middle" style="font:800 30px \'Noto Serif\';fill:#2a2016">1%</text>';
  out += '<path d="M-60 70 H60 M-60 90 H40 M-60 110 H50" stroke="#8a9aa6" stroke-width="5" stroke-linecap="round"/>';
  out += '<rect x="-84" y="-100" width="24" height="270" rx="12" fill="#fff" opacity=".55"/><rect x="60" y="-100" width="30" height="280" fill="url(#plh)" opacity=".5"/>';
  return place(x, y, s, out, o.rot);
}
function comb(x, y, s, o) {
  o = o || {}; var out = "";
  out += solid([[-160, -40], [-170, 10], [-150, 40], [150, 40], [170, 10], [160, -40], [100, -60], [-100, -60]], "#7fbf4a", 2.4);
  out += '<rect x="-150" y="-34" width="300" height="14" rx="7" fill="#a6d97a" opacity=".7"/>';
  for (var i = 0; i < 46; i++) { var xx = -140 + i * 6.2; out += '<rect x="' + f(xx) + '" y="40" width="3.4" height="150" fill="#c9cfd4" stroke="#6d757b" stroke-width=".8"/>'; }
  out += '<rect x="-142" y="40" width="290" height="10" fill="#2a2016" opacity=".25"/>';
  return place(x, y, s, out, o.rot);
}
function calendar(x, y, s, days) {
  var out = solidP([[-170, -140], [170, -140], [170, 170], [-170, 170]], "#fbf8f1", 2.4) + '<rect x="-170" y="-140" width="340" height="60" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<circle cx="-100" cy="-140" r="10" fill="#555"/><circle cx="100" cy="-140" r="10" fill="#555"/>';
  for (var d = 0; d < 14; d++) { var cx = -140 + (d % 7) * 46.7, cy = -40 + Math.floor(d / 7) * 90; out += '<text x="' + f(cx) + '" y="' + f(cy + 10) + '" text-anchor="middle" style="font:700 26px \'Noto Serif\';fill:#2a2016">' + (d + 1) + '</text>';
    if ((days || []).indexOf(d + 1) >= 0) out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'; }
  return place(x, y, s, out);
}
// ════════ 11. THE SHOWER HEAD (chrome round head with nozzle grid, the arm) and falling water ════════
function shower(x, y, s, o) {
  var t = now(), out = "";
  out += solid([[-260, -160], [-60, -160], [-60, -140], [-240, -140]], "#c9cfd4", 2);
  out += solid([[-90, -150], [-40, -168], [40, -168], [90, -150], [110, -110], [-110, -110]], "#d5dadd", 2.4);
  out += '<ellipse cx="0" cy="-110" rx="110" ry="22" fill="#9aa3a9" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 30; i++) { var a = i / 30 * 6.28, r = (i % 3 + 1) * 28; out += '<circle cx="' + f(Math.cos(a) * r * .95) + '" cy="' + f(-110 + Math.sin(a) * r * .18) + '" r="2.6" fill="#3a3f44"/>'; }
  for (i = 0; i < 70; i++) { var x0 = -100 + rnd(i) * 200, ph = (t * 1.6 + rnd(i * 3)) % 1, y0 = -90 + ph * 520, sp = x0 * .4;
    out += line([[x0 + sp * ph, y0], [x0 + sp * (ph + .05), y0 + 30]], "#4a6f8a", 2.6, ' opacity=".55"'); }
  return place(x, y, s, out);
}

// small helpers for the review / shots
function tick(x, y, s, ok) { return ok ? '<path d="M' + f(x - 22 * s) + ' ' + f(y) + ' l' + f(16 * s) + ' ' + f(18 * s) + ' l' + f(30 * s) + ' ' + f(-40 * s) + '" stroke="' + OLIVE + '" stroke-width="' + f(9 * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' :
  '<path d="M' + f(x - 22 * s) + ' ' + f(y - 22 * s) + ' l' + f(44 * s) + ' ' + f(44 * s) + ' M' + f(x + 22 * s) + ' ' + f(y - 22 * s) + ' l' + f(-44 * s) + ' ' + f(44 * s) + '" stroke="' + ORANGE + '" stroke-width="' + f(9 * s) + '" stroke-linecap="round"/>'; }

function tips(x, y, s) { return LEGS.map(function (L) { var p = L.p[4]; return [x + p[0] * s, y + p[1] * s]; }); }
return { DEFS: DEFS, tips: tips, gorilla: gorilla, washer: washer, bottle: bottle, comb: comb, calendar: calendar, shower: shower, louse: louse, headLouse: headLouse, nit: nit, skinBlock: skinBlock, hair: hair, hairX: hairX, clawZoom: clawZoom, bluePatch: bluePatch, tick: tick,
  CR: CR, line: line, shape: shape, solid: solid, vol: vol, place: place, G: G, clipTo: clipTo, alive: alive, rnd: rnd, limbPts: limbPts,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, SKIND: SKIND } };
})();
if (typeof module !== "undefined") module.exports = PL;
