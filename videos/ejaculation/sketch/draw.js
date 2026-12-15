/* «القذف» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), ink outlines, hatching on the shade side, real shapes
   traced from reference images (refs/SOURCES.md):
   - sagittal(): the male pelvis in median section, traced point by point off a medical sagittal illustration on a 25 px
     grid (bladder, pubic symphysis, prostate, seminal vesicle, vas deferens loop, urethra, corpora, bulb, testis,
     epididymis, scrotum, rectum, sacrum, levator ani, rectus muscle), with states for every step of the script;
   - glandsBack(): bladder base from behind (Gray 1160): ampullae, seminal vesicles, prostate, ejaculatory ducts;
   - neckCut(): the bladder neck and prostate in coronal section (a normal-prostate medical cut): wall, rugae, trigone,
     internal sphincter ring, prostate lobes, prostatic urethra, verumontanum;
   - testisCut(): testis and epididymis (Gray 1145 / 1148): tunica, septa, lobules of coiled tubules, rete, efferent ducts,
     head-body-tail of the epididymis, vas; sperm cells after a labelled sperm diagram;
   - spine(): lumbar spine in median section (Gray 661): bodies, discs, arches, spinous processes, cord, conus, cauda, roots;
   - cordCut(): spinal cord in cross-section (grey butterfly, white matter, roots, ganglion) for the reflex arc;
   - perineum(): the muscles of the male perineum from below (bulbospongiosus, ischiocavernosus, transverse perineal,
     anal sphincter, levator ani) after a pelvic-floor model; pelvicFloor(): the levator bowl from above;
   - toothpaste(), cylinder(), stopwatch(), pills(), meter().
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var EJ = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64";
var C = {
  SKIN: "#eec1a3", SKIND: "#d39c7e", FAT: "#f2dcb2", FATD: "#dcbf8c", FATL: "#f8ead0",
  MUS: "#c9675c", MUSD: "#a14a40", MUSL: "#e08f82",
  BLAD: "#d98f80", BLADD: "#b36a5c", BLADL: "#eeb2a3", CAV: "#f3d2c7",
  PROS: "#cf8a62", PROSD: "#a8653f", PROSL: "#e8ad86",
  SV: "#dba27c", SVD: "#b57a56", SVL: "#f0c6a4",
  VAS: "#e3a58f", VASD: "#b97a66",
  BONE: "#efe2c2", BONED: "#cdb88c", BONEL: "#faf3e2",
  ERECT: "#d6827c", ERECTD: "#a9574f", ERECTL: "#eba59d",
  TEST: "#efd3cb", TESTD: "#cfa79c", TESTL: "#fbece7",
  EPI: "#d98e82", EPID: "#ad6559",
  RECT: "#c66a64", RECTD: "#9c4a45", RECTL: "#e39790",
  NERVE: "#e6c25a", NERVED: "#b8952f",
  CORD: "#f1dc9a", CORDD: "#cfb466", GREYM: "#d9a77c",
  DISC: "#b9cad3", DISCD: "#8ea7b4",
  SEMEN: "#f4f1e4", SVFL: "#efd77a", PRFL: "#f7f6ee", SPERM: "#fbfaf4",
  INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY
};
var DEFS = '<defs><pattern id="ejh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="ejv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></radialGradient>' +
  '<radialGradient id="ejs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="ejin" cx=".5" cy=".5" r=".62"><stop offset=".5" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".32"/></radialGradient>' +
  '<radialGradient id="ejglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#f6a04a" stop-opacity=".45"/><stop offset="1" stop-color="#f6a04a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="ejglowb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bfe3f5" stop-opacity=".95"/><stop offset=".5" stop-color="#7fb6d6" stop-opacity=".4"/><stop offset="1" stop-color="#7fb6d6" stop-opacity="0"/></radialGradient>' +
  '<pattern id="ejbone" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#efe2c2"/><circle cx="3" cy="4" r="1.6" fill="#c9a46b" opacity=".55"/><circle cx="10" cy="9" r="1.1" fill="#b08550" opacity=".5"/><circle cx="7" cy="12" r=".8" fill="#9c7444" opacity=".45"/><path d="M1 9 Q5 7 8 10" stroke="#d8c294" stroke-width=".8" fill="none"/></pattern>' +
  '<pattern id="ejsponge" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#d6827c"/><path d="M2 3 q2 -2 4 0 q-1 3 -4 0 M7 8 q3 -1 3 2 q-3 1 -3 -2 M1 9 q1 1 2 0" fill="#8f3b35" opacity=".55"/><circle cx="9" cy="3" r="1" fill="#8f3b35" opacity=".5"/></pattern>' +
  '<pattern id="ejfat" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#f2dcb2"/><circle cx="5" cy="5" r="4.2" fill="#f8e8c6" stroke="#e3c896" stroke-width=".7"/><circle cx="13" cy="13" r="4.6" fill="#f8e8c6" stroke="#e3c896" stroke-width=".7"/><circle cx="14" cy="4" r="2.6" fill="#f7e5c0" stroke="#e3c896" stroke-width=".6"/></pattern>' +
  '<pattern id="ejtub" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#efd3cb"/><path d="M1 4 q3 -4 6 0 t6 0 M2 11 q3 4 6 0 t6 0" stroke="#c78f84" stroke-width="1.5" fill="none"/><path d="M1 4 q3 -4 6 0 t6 0 M2 11 q3 4 6 0 t6 0" stroke="#f6e3dc" stroke-width=".6" fill="none"/></pattern>' +
  '<pattern id="ejpros" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#cf8a62"/><path d="M2 2 q4 3 1 7 q-2 3 3 6 M9 1 q4 4 0 7 q-3 3 2 7 M14 3 q-3 4 1 8" stroke="#9e5a36" stroke-width="1.1" fill="none" opacity=".6"/></pattern>' +
  '<filter id="ejsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".4"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="ejsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="ejsoft2"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<linearGradient id="ejglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".15" stop-color="#fff" stop-opacity=".6"/><stop offset=".3" stop-color="#fff" stop-opacity=".05"/><stop offset=".85" stop-color="#2a2016" stop-opacity=".08"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></linearGradient>' +
  '<linearGradient id="ejmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(t, seed, amp, sp) { return amp * Math.sin(t * (sp || 1.3) + seed * 2.1) ; }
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
function clipTo(pts, inner) { var id = "ejc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatch(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#ejh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'ejv') + ')" stroke="none"/>' + (id === 'ejin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ejsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// sample a smooth (Catmull-Rom) curve into n points per segment
function sample(pts, n, closed) { var d = CR(pts, !!closed), out = [];
  var segs = d.replace(" Z", "").split(" C").slice(1).map(function (s) { return s.trim().split(" ").map(Number); }), p = pts[0], i, j;
  out.push([p[0], p[1]]);
  for (i = 0; i < segs.length; i++) { var s = segs[i]; for (j = 1; j <= n; j++) { var t = j / n, mt = 1 - t; out.push([mt * mt * mt * p[0] + 3 * mt * mt * t * s[0] + 3 * mt * t * t * s[2] + t * t * t * s[4], mt * mt * mt * p[1] + 3 * mt * mt * t * s[1] + 3 * mt * t * t * s[3] + t * t * t * s[5]]); } p = [s[4], s[5]]; }
  return out; }
// arc-length table for a sampled polyline, to place things evenly along a path
function arc(P) { var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
function at(P, L, u) { u = clamp(u) * L[L.length - 1]; var i = 1; while (i < L.length - 1 && L[i] < u) i++; var k = (u - L[i - 1]) / (L[i] - L[i - 1] || 1);
  return { p: [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)], a: Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) }; }
// a tube along a traced centreline: a closed outline with width w0 at the start and w1 at the end (bulge: extra width profile fn)
function tube(center, w0, w1, n, prof) { var P = sample(center, n || 6), lft = [], rgt = [], N = P.length - 1;
  for (var i = 0; i <= N; i++) { var q = P[Math.min(N, i + 1)], r = P[Math.max(0, i - 1)], a = Math.atan2(q[1] - r[1], q[0] - r[0]), u = i / N, w = lerp(w0, w1, u) * (prof ? prof(u) : 1) / 2;
    lft.push([P[i][0] - Math.sin(a) * w, P[i][1] + Math.cos(a) * w]); rgt.push([P[i][0] + Math.sin(a) * w, P[i][1] - Math.cos(a) * w]); }
  return lft.concat(rgt.reverse()); }
// a closed outline made lobed (glands): bumps between the traced points
function lobed(pts, amp, k, seed) { var P = sample(pts, 5, true), out = [], c = centroid(pts);
  for (var i = 0; i < P.length; i++) { var dx = P[i][0] - c[0], dy = P[i][1] - c[1], d = Math.hypot(dx, dy) || 1, b = amp * Math.abs(Math.sin(i / P.length * Math.PI * k + (seed || 0))) * (.7 + .3 * rnd(i + (seed || 0)));
    out.push([P[i][0] + dx / d * b, P[i][1] + dy / d * b]); } return out; }
function centroid(pts) { var x = 0, y = 0; pts.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }
function scaleAbout(pts, k, c) { c = c || centroid(pts); return pts.map(function (p) { return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]; }); }
function txt(x, y, s, size, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }
function glowAt(x, y, r, op, blue) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (blue ? 'ejglowb' : 'ejglow') + ')" opacity="' + f(op == null ? 1 : op) + '"/>'; }

// ── one sperm cell (after a labelled spermatozoon diagram): oval head with the acrosome cap and nucleus, the mid-piece
//    with its mitochondrial coil, the long tail whipping (phase). Local: head at (0,0) facing +x, length ~ 60 * s ──
function sperm(x, y, s, ang, ph, o) {
  o = o || {}; var out = "", tail = [], i;
  for (i = 0; i <= 12; i++) { var u = i / 12; tail.push([-14 - u * 46, Math.sin(ph - u * 5.2) * (2 + u * 6)]); }
  out += line(tail, INK, 3.2) + line(tail, o.col || C.SPERM, 1.8);
  out += '<path d="M-6 -2.6 L-15 -1.8 L-15 1.8 L-6 2.6 Z" fill="#e9c27a" stroke="' + INK + '" stroke-width="1.1"/>';
  for (i = 0; i < 4; i++) out += '<path d="M' + f(-14 + i * 2.2) + ' -2.2 l1.6 4.4" stroke="#b9862f" stroke-width=".9"/>';
  out += '<ellipse cx="0" cy="0" rx="8" ry="5.4" fill="' + (o.col || C.SPERM) + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M1 -5.2 Q8.6 -3.6 8.4 0 Q8.6 3.6 1 5.2 Q4.5 0 1 -5.2 Z" fill="#9cc6dc" opacity=".8"/><ellipse cx="-1.5" cy="0" rx="3.6" ry="3" fill="#e7b24e" opacity=".75"/><ellipse cx="-2.6" cy="-2" rx="2.4" ry="1.2" fill="#fff" opacity=".7"/>';
  return place(x, y, s, out, ang * 180 / Math.PI);
}

function stopwatch(x, y, s, o) {
  o = o || {}; var t = now(), k = o.k == null ? (t % 3) / 3 : o.k, out = "", i;
  out += solid([[-14, -118], [14, -118], [16, -100], [-16, -100]], "#c9cfd4", 2) + '<rect x="-24" y="-132" width="48" height="18" rx="6" fill="url(#ejmet)" stroke="' + INK + '" stroke-width="2"/>';
  out += place(-74, -74, 1, solid([[-10, -10], [10, -12], [14, 6], [-6, 10]], "#c9cfd4", 2), -45);
  out += '<circle r="100" fill="#c9cfd4" stroke="' + INK + '" stroke-width="3"/><circle r="100" fill="url(#ejv)"/><circle r="86" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M0 0 L0 -86 A86 86 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(Math.sin(k * 6.283) * 86) + ' ' + f(-Math.cos(k * 6.283) * 86) + ' Z" fill="' + ORANGE + '" opacity=".22"/>';
  for (i = 0; i < 60; i++) { var a = i / 60 * 6.283, r0 = i % 5 ? 78 : 70; out += '<path d="M' + f(Math.sin(a) * r0) + ' ' + f(-Math.cos(a) * r0) + ' L' + f(Math.sin(a) * 84) + ' ' + f(-Math.cos(a) * 84) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1 : 2.4) + '"/>'; }
  out += '<path d="M0 0 L' + f(Math.sin(k * 6.283) * 74) + ' ' + f(-Math.cos(k * 6.283) * 74) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/><circle r="7" fill="' + INK + '"/>';
  if (o.label) out += txt(0, 44, o.label, 30, ORANGE, 900);
  out += '<ellipse cx="-38" cy="-50" rx="26" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 -38 -50)"/>';
  return place(x, y, s, out);
}

// ════════ 1. THE MALE PELVIS IN MEDIAN SECTION (traced from a medical sagittal illustration, image px; anterior to the
//  left). Local coords = image px − (600, 470). States (all 0..1 unless noted):
//   o.nerve: the hypogastric nerve fires (pulses down to the glands) · o.sperm: sperm travel testis → vas → ampulla
//   o.sv / o.pr: the seminal vesicle / the prostate add their fluid (colour + drops into the urethra)
//   o.neck: the bladder-neck sphincter clamps shut · o.pool: semen pools in the prostatic urethra (point of no return)
//   o.push: the bulbospongiosus squeezes in 0.8 s pulses and semen moves out along the urethra
//   o.retro: the neck stays open and the fluid goes back up into the bladder · o.hl: [part names] get an orange rim
//   o.bare: no labels of its own (labels are put on by the panel / shot) ══
var OX = 600, OY = 470;
function T(pts) { return pts.map(function (p) { return [p[0] - OX, p[1] - OY]; }); }
var SG = {
  skin: T([[236, -80], [236, -10], [216, 110], [213, 240], [226, 330], [240, 400], [224, 450], [209, 530], [202, 640], [206, 730], [222, 790], [250, 816], [286, 822], [306, 800], [312, 740], [317, 652], [329, 585], [350, 547], [384, 530], [400, 548], [398, 625], [405, 722], [426, 800], [468, 838], [538, 834], [583, 798], [596, 705], [592, 622], [600, 580], [680, 578], [760, 576], [812, 566], [832, 556], [872, 566], [958, 538], [1030, 470], [1070, 360], [1080, 240], [1066, 110], [1048, -10], [1048, -80]]),
  rectus: T([[262, -10], [258, 80], [266, 160], [300, 215], [352, 245], [410, 258]]),
  pubis: T([[406, 262], [428, 250], [457, 264], [487, 298], [516, 342], [538, 386], [533, 408], [512, 412], [480, 386], [447, 344], [419, 304], [404, 280]]),
  bladder: T([[458, 228], [478, 184], [528, 156], [600, 145], [680, 150], [742, 170], [776, 205], [783, 250], [763, 300], [723, 334], [682, 350], [650, 354], [618, 352], [568, 340], [520, 318], [482, 286], [462, 258]]),
  prostate: T([[600, 358], [628, 346], [662, 343], [695, 347], [720, 363], [729, 393], [719, 428], [699, 448], [669, 457], [638, 452], [615, 432], [602, 401]]),
  svC: T([[716, 350], [727, 322], [741, 292], [756, 264], [770, 240]]),
  rectum: T([[828, 92], [872, 82], [916, 92], [946, 126], [953, 190], [942, 254], [928, 300], [904, 344], [872, 384], [856, 430], [862, 480], [852, 526], [830, 552], [806, 540], [794, 496], [772, 452], [754, 402], [754, 352], [774, 316], [808, 282], [828, 240], [837, 170]]),
  sacrum: T([[960, -10], [968, 60], [975, 130], [977, 200], [972, 262], [962, 312], [954, 338]]),
  levator: T([[956, 340], [928, 392], [892, 440], [856, 486], [812, 512], [760, 512], [722, 488]]),
  vas: T([[545, 795], [553, 745], [550, 660], [534, 575], [512, 490], [490, 420], [471, 352], [462, 292], [472, 246], [506, 222], [582, 205], [680, 190], [745, 193], [772, 216], [777, 252], [765, 288], [742, 318], [716, 343], [694, 364], [678, 400], [664, 440]]),
  ur: T([[650, 350], [652, 400], [656, 446], [648, 468], [620, 480], [560, 478], [480, 468], [400, 462], [342, 470], [306, 500], [289, 550], [281, 620], [271, 700], [263, 760], [258, 818]]),
  cc: T([[596, 446], [540, 433], [470, 423], [400, 419], [340, 425], [290, 449], [258, 491], [243, 551], [237, 620], [241, 684]]),
  cs: T([[632, 489], [560, 479], [480, 469], [400, 463], [342, 471], [306, 501], [290, 551], [282, 621], [273, 688]]),
  bulb: T([[612, 498], [640, 480], [700, 474], [758, 486], [794, 508], [801, 531], [782, 549], [734, 551], [680, 539], [632, 521]]),
  glans: T([[213, 692], [240, 672], [282, 676], [303, 701], [307, 760], [292, 806], [262, 821], [230, 809], [211, 770], [205, 726]]),
  scrotum: T([[402, 560], [398, 625], [405, 722], [426, 800], [468, 838], [538, 834], [583, 798], [596, 705], [592, 622], [586, 572]]),
  testis: T([[420, 700], [428, 650], [452, 622], [486, 614], [520, 628], [538, 668], [542, 724], [532, 776], [504, 802], [470, 802], [440, 782], [423, 746]]),
  epi: T([[446, 622], [478, 604], [516, 607], [542, 638], [556, 690], [560, 752], [548, 794]]),
  nerve: T([[812, -30], [800, 60], [794, 150], [786, 222], [764, 286], [734, 336], [700, 388]])
};
var SGP = {}; // sampled paths + arc tables for things that travel
["vas", "ur", "nerve"].forEach(function (k) { var P = sample(SG[k], 8); SGP[k] = { P: P, L: arc(P) }; });
function muscleFibres(pts, n, ang, col, op) { var c = centroid(pts), out = ""; for (var i = 0; i < n; i++) { var u = (i / (n - 1) - .5) * 2, x0 = c[0] + u * 200;
    out += '<path d="M' + f(x0 - Math.cos(ang) * 300) + ' ' + f(c[1] - Math.sin(ang) * 300 + u * 40) + ' L' + f(x0 + Math.cos(ang) * 300) + ' ' + f(c[1] + Math.sin(ang) * 300 + u * 40) + '" stroke="' + col + '" stroke-width="1.3" opacity="' + (op || .45) + '"/>'; }
  return clipTo(pts, out); }
function rim(pts, on, col) { return on ? '<path d="' + CR(pts, true) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="9" opacity=".55" stroke-linejoin="round"/>' : ""; }
function sagittal(x, y, s, o) {
  o = o || {}; var t = now(), out = "", hl = o.hl || [], i, H = function (n) { return hl.indexOf(n) >= 0; };
  var br = alive(t, 1, 1, 1.1);
  // body: subcutaneous fat field inside the skin, skin border, belly and buttock shading
  out += '<path d="' + CR(SG.skin, false) + ' Z" fill="url(#ejfat)" stroke="none"/>';
  out += clipTo(SG.skin, '<rect x="-420" y="-480" width="900" height="900" fill="url(#ejs)" opacity=".8"/>' +
    '<path d="' + CR(SG.skin, false) + '" stroke="' + C.SKIN + '" stroke-width="26" fill="none"/><path d="' + CR(SG.skin, false) + '" stroke="' + C.SKIND + '" stroke-width="10" fill="none" opacity=".6"/>');
  out += '<path d="' + CR(SG.skin, false) + '" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  // small-bowel loops and the peritoneum above the bladder (pale, behind everything)
  [[-250, -420, 46], [-170, -440, 40], [-90, -420, 44], [-10, -440, 42], [70, -420, 40], [150, -436, 36]].forEach(function (b, j) { var bp = []; for (var q = 0; q < 10; q++) { var aa = q / 10 * 6.283; bp.push([b[0] + Math.cos(aa) * b[2] * (1 + .12 * Math.sin(q * 2 + j)), b[1] + Math.sin(aa) * b[2] * .8]); }
    out += solid(bp, "#e9b9a4", 1.6, 'ejs') + '<path d="' + CR(scaleAbout(bp, .55), true) + '" fill="none" stroke="#c98f7c" stroke-width="1.4"/>'; });
  out += line(T([[300, 205], [400, 150], [470, 120], [560, 108], [680, 110], [780, 130], [820, 150]]), "#b98f7a", 2, ' stroke-dasharray="7 5"');
  // rectus abdominis band (front wall), levator ani sling
  var rec = tube(SG.rectus, 30, 18); out += solid(rec, C.MUS, 1.6) + muscleFibres(rec, 18, -1.2, C.MUSD, .5);
  var lev = tube(SG.levator, 18, 12); out += solid(lev, C.MUS, 1.6) + muscleFibres(lev, 16, .9, C.MUSD, .5) + rim(lev, H("levator"));
  // sacrum and coccyx: vertebral pieces with discs (cancellous bone)
  var SP = sample(SG.sacrum, 6), SL = arc(SP);
  for (i = 0; i < 6; i++) { var a0 = at(SP, SL, i / 6 + .015), a1 = at(SP, SL, (i + 1) / 6 - .015), mx = (a0.p[0] + a1.p[0]) / 2, my = (a0.p[1] + a1.p[1]) / 2, len = Math.hypot(a1.p[0] - a0.p[0], a1.p[1] - a0.p[1]), w = 44 - i * 5;
    var blk = [[-w / 2, -len / 2], [w / 2, -len / 2 - 2], [w / 2 + 2, len / 2], [-w / 2, len / 2 + 2]];
    out += place(mx, my, 1, '<path d="' + CR(blk, true, .5) + '" fill="url(#ejbone)" stroke="' + INK + '" stroke-width="1.6"/>' + vol(blk, 'ejs'), Math.atan2(a1.p[1] - a0.p[1], a1.p[0] - a0.p[0]) * 180 / Math.PI - 90);
    if (i < 5) out += '<circle cx="' + f(a1.p[0]) + '" cy="' + f(a1.p[1] + 4) + '" r="4" fill="' + C.DISC + '" stroke="' + INK + '" stroke-width="1"/>'; }
  // rectum: wall with mucosal folds, a darker lumen
  out += solid(SG.rectum, C.RECT, 2.2);
  var rin = scaleAbout(SG.rectum, .8, [865, 300].map(function (v, k) { return v - (k ? OY : OX); }));
  out += shape(rin, C.RECTD, 1.4) + vol(rin, 'ejin');
  for (i = 0; i < 7; i++) { var ry = -350 + i * 48; out += line([[230 + rnd(i) * 20, ry], [262 + rnd(i + 3) * 18, ry + 14], [300 + rnd(i + 5) * 15, ry + 6]], C.RECTL, 2, ' opacity=".55"'); }
  out += clipTo(rin, hatch([[340, -380], [355, -150], [330, 60]], 26, .5));
  // pubic symphysis (cut bone): cortex rim + cancellous inside, the disc line
  out += '<path d="' + CR(SG.pubis, true) + '" fill="url(#ejbone)" stroke="' + INK + '" stroke-width="2.2"/>' + vol(SG.pubis) +
    '<path d="' + CR(scaleAbout(SG.pubis, .82), true) + '" fill="none" stroke="' + C.BONED + '" stroke-width="2.4" opacity=".8"/>' + rim(SG.pubis, H("pubis"));
  // bladder: thick muscular wall (detrusor) with fibres, the cavity with rugae; urine tint
  var bl = SG.bladder, blIn = scaleAbout(bl, .86, [620 - OX, 250 - OY]);
  out += solid(bl, C.BLAD, 2.4) + muscleFibres(bl, 26, .3, C.BLADD, .35);
  out += shape(blIn, C.CAV, 1.6) + vol(blIn, 'ejin');
  for (i = 0; i < 9; i++) { var bx = -120 + i * 26, by = -280 + rnd(i) * 30; out += line([[bx, by], [bx + 10, by + 30 + rnd(i + 2) * 40], [bx + 2, by + 90 + rnd(i + 4) * 40]], C.BLADD, 1.4, ' opacity=".4"'); }
  out += '<path d="M' + f(blIn[2][0] + 20) + ' ' + f(blIn[2][1] + 20) + ' q50 -14 100 -4" stroke="#fff" stroke-width="5" opacity=".4" fill="none" stroke-linecap="round"/>' + rim(bl, H("bladder"));
  // retrograde: semen clouds the bladder
  if (o.retro) { var rk = clamp(o.retro); out += clipTo(blIn, '<ellipse cx="45" cy="-150" rx="' + f(30 + 80 * rk) + '" ry="' + f(18 + 50 * rk) + '" fill="' + C.SEMEN + '" opacity="' + f(.85 * rk) + '" filter="url(#ejsoft)"/>'); }
  // seminal vesicle: lobed sac behind the bladder
  var svT = lobed(tube(SG.svC, 30, 40), 8, 11, 1), svk = clamp(o.sv || 0);
  out += solid(svT, svk ? mixc(C.SV, C.SVFL, svk) : C.SV, 1.8);
  for (i = 0; i < 5; i++) { var sp = at(sample(SG.svC, 6), arc(sample(SG.svC, 6)), .1 + i * .2).p; out += '<path d="M' + f(sp[0] - 8) + ' ' + f(sp[1] - 4) + ' q8 -8 14 2" stroke="' + C.SVD + '" stroke-width="1.6" fill="none"/>'; }
  if (svk) out += glowAt(150, -170, 46 + br * 3, .6 * svk);
  out += rim(svT, H("sv"));
  // vas deferens: from the epididymis tail up in front of the pubis, over the bladder, down behind it; the ampulla swells
  var vasT = tube(SG.vas, 8, 8, 8, function (u) { return u > .78 && u < .93 ? 1 + 1.1 * Math.sin((u - .78) / .15 * Math.PI) : 1; });
  // prostate: lobed glandular tissue around the prostatic urethra, capsule
  var pk = clamp(o.pr || 0);
  out += '<path d="' + CR(SG.prostate, true) + '" fill="url(#ejpros)" stroke="' + INK + '" stroke-width="2.2"/>' + vol(SG.prostate);
  out += '<path d="' + CR(scaleAbout(SG.prostate, .9), true) + '" fill="none" stroke="' + C.PROSL + '" stroke-width="2" opacity=".7"/>';
  if (pk) out += '<path d="' + CR(SG.prostate, true) + '" fill="' + C.PRFL + '" opacity="' + f(.55 * pk) + '"/>' + glowAt(62, -50, 50 + br * 3, .55 * pk, true);
  out += rim(SG.prostate, H("prostate"));
  out += solid(vasT, C.VAS, 1.4) + line(SG.vas, C.VASD, 1.4, ' opacity=".5"') + rim(vasT, H("vas"));
  // bulbourethral (Cowper's) gland
  out += solid(T([[677, 450], [693, 446], [705, 458], [698, 472], [682, 472], [673, 462]]), C.PROS, 1.4);
  // the erectile bodies: corpus cavernosum (spongy, with its tunica), corpus spongiosum around the urethra, the bulb, the glans
  var ccT = tube(SG.cc, 36, 30), csT = tube(SG.cs, 24, 20);
  out += '<path d="' + CR(ccT, true) + '" fill="url(#ejsponge)" stroke="' + INK + '" stroke-width="2"/>' + vol(ccT, 'ejs') + '<path d="' + CR(ccT, true) + '" fill="none" stroke="#f3e3d6" stroke-width="3" opacity=".8"/>';
  for (i = 1; i < 10; i++) { var cp = at(sample(SG.cc, 6), arc(sample(SG.cc, 6)), i / 10); out += place(cp.p[0], cp.p[1], 1, '<path d="M0 -16 L0 16" stroke="#f3e3d6" stroke-width="2.4"/>', cp.a * 180 / Math.PI); }
  // bulbospongiosus wrapping the bulb (contracts in o.push pulses)
  var pushk = clamp(o.push || 0), beat = pushk ? Math.max(0, Math.sin(((t % .8) / .8) * Math.PI)) * pushk : 0;
  var bulbP = scaleAbout(SG.bulb, 1 - .08 * beat);
  out += '<path d="' + CR(bulbP, true) + '" fill="url(#ejsponge)" stroke="' + INK + '" stroke-width="2"/>' + vol(bulbP, 'ejs');
  var bsm = tube(T([[624, 528], [680, 552], [740, 562], [790, 556], [812, 534]]), 16 + 6 * beat, 12);
  out += solid(bsm, beat ? mixc(C.MUS, ORANGE, .5 * beat) : C.MUS, 1.6) + muscleFibres(bsm, 14, 1.2, C.MUSD, .55) + rim(bsm, H("bulbo") || beat > .3);
  out += '<path d="' + CR(csT, true) + '" fill="url(#ejsponge)" stroke="' + INK + '" stroke-width="1.8"/>' + vol(csT, 'ejs');
  out += solid(SG.glans, C.ERECTL, 2) + '<path d="' + CR(T([[226, 700], [262, 690], [296, 706]]), false) + '" stroke="' + C.ERECTD + '" stroke-width="1.6" fill="none"/>';
  // the urethra: a pale lumen line from the bladder neck to the tip
  out += line(SG.ur, "#f6dcd2", 5) + line(SG.ur, C.ERECTD, 1.2, ' opacity=".7"') + rim(tube(SG.ur, 8, 8), H("urethra"));
  // bladder neck: the internal sphincter ring (o.neck clamps it)
  var nk = clamp(o.neck || 0);
  out += place(50, -118, 1, '<ellipse cx="-14" cy="0" rx="' + f(11 + 4 * nk) + '" ry="10" fill="' + C.MUS + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="14" cy="0" rx="' + f(11 + 4 * nk) + '" ry="10" fill="' + C.MUS + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="' + f(-3 + 3 * nk) + '" y="-10" width="' + f(6 - 6 * nk) + '" height="20" fill="#f6dcd2"/>' + (nk > .5 ? '<path d="M-24 0 H24" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f((nk - .5) * 2) + '"/>' : ''));
  if (H("neck")) out += '<circle cx="50" cy="-118" r="30" fill="none" stroke="' + ORANGE + '" stroke-width="6" opacity=".6"/>';
  // scrotum, testis and epididymis
  out += clipTo(SG.scrotum, '<rect x="-250" y="60" width="300" height="400" fill="' + C.SKIN + '" opacity=".35"/>' + hatch(T([[580, 610], [592, 710], [570, 800]]), 22, .5));
  var tbr = alive(t, 3, 1.5, .9), tp = scaleAbout(SG.testis, 1 + tbr * .004);
  out += solid(tp, C.TEST, 2.2) + '<path d="' + CR(scaleAbout(tp, .92), true) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>' + '<ellipse cx="-138" cy="212" rx="16" ry="30" fill="#fff" opacity=".45" transform="rotate(-20 -138 212)"/>' + rim(tp, H("testis"));
  var epT = lobed(tube(SG.epi, 26, 16), 3, 14, 2);
  out += solid(epT, C.EPI, 1.8); for (i = 1; i < 12; i++) { var ep = at(sample(SG.epi, 6), arc(sample(SG.epi, 6)), i / 12); out += place(ep.p[0], ep.p[1], 1, '<path d="M-3 -9 q6 9 0 18" stroke="' + C.EPID + '" stroke-width="1.4" fill="none"/>', ep.a * 180 / Math.PI); }
  out += rim(epT, H("epi"));
  // the hypogastric nerve (sympathetic, from the lower spine) to the glands; o.nerve sends pulses down it
  var nkk = clamp(o.nerve || 0);
  out += line(SG.nerve, C.NERVED, 4.6) + line(SG.nerve, C.NERVE, 2.6);
  [[.35, 1], [.55, -1], [.75, 1]].forEach(function (b, j) { var q = at(SGP.nerve.P, SGP.nerve.L, b[0]); out += line([q.p, [q.p[0] + b[1] * 22, q.p[1] + 18], [q.p[0] + b[1] * 30, q.p[1] + 40]], C.NERVE, 2); });
  if (nkk) for (i = 0; i < 3; i++) { var u = ((t * .7 + i / 3) % 1), q = at(SGP.nerve.P, SGP.nerve.L, u); out += glowAt(q.p[0], q.p[1], 18, nkk) + '<circle cx="' + f(q.p[0]) + '" cy="' + f(q.p[1]) + '" r="4.5" fill="' + ORANGE + '" opacity="' + f(nkk) + '"/>'; }
  if (H("nerve")) out += line(SG.nerve, ORANGE, 9, ' opacity=".4"');
  // sperm travelling up the vas (o.sperm: how far the stream has got)
  var spk = clamp(o.sperm || 0);
  if (spk) for (i = 0; i < 16; i++) { var uu = ((i / 16 + t * .06) % 1) * spk * .93; var q2 = at(SGP.vas.P, SGP.vas.L, uu); out += sperm(q2.p[0], q2.p[1], .32, q2.a + Math.PI, t * 9 + i); }
  // fluid from the glands into the urethra, the pool, the push
  var pool = clamp(o.pool || 0);
  if (svk || pk) for (i = 0; i < 6; i++) { var v = ((t * .5 + i / 6) % 1); out += '<circle cx="' + f(lerp(116, 58, v)) + '" cy="' + f(lerp(-150, -60, v)) + '" r="3.6" fill="' + (i % 2 ? C.SVFL : C.PRFL) + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(Math.max(svk, pk)) + '"/>'; }
  if (pool) out += '<path d="' + CR(T([[648, 372], [660, 384], [662, 430], [656, 452], [644, 450], [643, 400]]), true) + '" fill="' + C.SEMEN + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(pool) + '"/>' + glowAt(54, -50, 34 + br * 4, pool * .8, true);
  if (pushk) { for (i = 0; i < 5; i++) { var w2 = ((t / .8 + i / 5) % 1), q3 = at(SGP.ur.P, SGP.ur.L, .2 + .8 * w2); out += '<ellipse cx="' + f(q3.p[0]) + '" cy="' + f(q3.p[1]) + '" rx="9" ry="5" fill="' + C.SEMEN + '" stroke="' + INK + '" stroke-width="1" opacity="' + f(pushk) + '" transform="rotate(' + f(q3.a * 180 / Math.PI) + ' ' + f(q3.p[0]) + ' ' + f(q3.p[1]) + ')"/>'; } }
  if (o.retro) { var rk2 = clamp(o.retro); for (i = 0; i < 4; i++) { var v2 = ((t * .6 + i / 4) % 1); out += '<circle cx="50" cy="' + f(lerp(-40, -200, v2)) + '" r="4" fill="' + C.SEMEN + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(rk2 * (1 - v2 * .6)) + '"/>'; } }
  return place(x, y, s, out);
}
function mixc(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bb = Math.round(lerp(A & 255, B & 255, k));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + bb).toString(16).slice(1); }
// where the labels point (local sagittal coords), for panels and shots
var SGPT = { bladder: [20, -250], pubis: [-130, -140], prostate: [62, -60], sv: [148, -170], vas: [-136, -120], ur: [-120, -4], urethra: [-120, -4],
  testis: [-120, 240], epi: [-45, 210], rectum: [270, -180], bulb: [140, 46], bulbo: [140, 84], cc: [-200, -46], nerve: [235, -350], neck: [50, -118], glans: [-342, 280], levator: [270, 20], sacrum: [372, -260], scrotum: [-30, 340] };

// ════════ 2. BLADDER BASE FROM BEHIND (Gray 1160 + a posterior medical view): the back of the bladder, the two ureters,
//  the two vasa crossing in to the ampullae, the lobed seminal vesicles, the prostate (chestnut) and the urethra below.
//  o.sv, o.pr: their fluid lights up and drips down the ejaculatory ducts; o.vas: sperm come down the ampullae ══
function glandsBack(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, svk = clamp(o.sv || 0), pk = clamp(o.pr || 0), br = alive(t, 2, 1, 1.2);
  var BL = [[-190, -40], [-200, -150], [-150, -250], [-60, -292], [60, -292], [150, -250], [200, -150], [190, -40], [130, 20], [60, 44], [-60, 44], [-130, 20]];
  out += solid(BL, C.BLAD, 2.4) + muscleFibres(BL, 30, 1.45, C.BLADD, .32) + clipTo(BL, hatch([[150, -260], [205, -120], [150, 30]], 30, .6));
  // ureters entering from above-outside
  [-1, 1].forEach(function (sd) { out += solid(tube([[sd * 250, -330], [sd * 210, -200], [sd * 150, -90], [sd * 108, -38]], 18, 14), "#e6b8a0", 1.6); });
  // vasa from the sides, crossing over the ureters, to the ampullae (sacculated) that meet in the midline
  [-1, 1].forEach(function (sd) {
    var vc = [[sd * 260, -110], [sd * 210, -90], [sd * 150, -60], [sd * 90, -20], [sd * 52, 30], [sd * 30, 90], [sd * 14, 140]];
    out += solid(tube(vc, 14, 14, 6, function (u) { return u > .5 ? 1.8 + .25 * Math.sin(u * 60) : 1; }), C.VAS, 1.6);
    for (i = 0; i < 6; i++) { var p = at(sample(vc, 6), arc(sample(vc, 6)), .55 + i * .07).p; out += '<path d="M' + f(p[0] - 9) + ' ' + f(p[1]) + ' q9 -5 18 0" stroke="' + C.VASD + '" stroke-width="1.3" fill="none"/>'; }
    // seminal vesicle: a coiled, lobed sac, upper end out and up
    var svc = [[sd * 40, 120], [sd * 78, 70], [sd * 120, 20], [sd * 160, -20], [sd * 190, -40]];
    var sv = lobed(tube(svc, 54, 40), 9, 12, sd > 0 ? 2 : 5);
    out += solid(sv, svk ? mixc(C.SV, C.SVFL, svk) : C.SV, 2);
    for (i = 0; i < 7; i++) { var q = at(sample(svc, 6), arc(sample(svc, 6)), .08 + i * .13); out += place(q.p[0], q.p[1], 1, '<path d="M-6 -18 q-10 18 0 36 M8 -16 q8 16 0 32" stroke="' + C.SVD + '" stroke-width="1.5" fill="none"/>', q.a * 180 / Math.PI); }
    if (svk) out += glowAt(sd * 110, 40, 70 + br * 3, .55 * svk);
  });
  // prostate: chestnut with lobes, capsule veins; ejaculatory ducts through it to the urethra
  var PR = [[-120, 150], [-70, 118], [0, 128], [70, 118], [120, 150], [128, 210], [100, 268], [50, 300], [0, 306], [-50, 300], [-100, 268], [-128, 210]];
  out += '<path d="' + CR(PR, true) + '" fill="url(#ejpros)" stroke="' + INK + '" stroke-width="2.4"/>' + vol(PR) + line([[0, 132], [-6, 210], [0, 300]], C.PROSD, 2, ' opacity=".6"');
  for (i = 0; i < 6; i++) out += line([[-110 + i * 6, 170 + i * 18], [-70 + i * 4, 176 + i * 20], [-30, 186 + i * 18]], "#9a5a5a", 1.1, ' opacity=".45"') + line([[110 - i * 6, 170 + i * 18], [70 - i * 4, 176 + i * 20], [30, 186 + i * 18]], "#9a5a5a", 1.1, ' opacity=".45"');
  if (pk) out += '<path d="' + CR(PR, true) + '" fill="' + C.PRFL + '" opacity="' + f(.55 * pk) + '"/>' + glowAt(0, 210, 90 + br * 4, .5 * pk, true);
  out += line([[-14, 140], [-8, 200], [0, 250]], "#f6dcd2", 4, ' stroke-dasharray="6 5"') + line([[14, 140], [8, 200], [0, 250]], "#f6dcd2", 4, ' stroke-dasharray="6 5"');
  out += solid(tube([[0, 300], [0, 340], [0, 380]], 34, 30), C.ERECT, 2) + '<ellipse cx="0" cy="381" rx="15" ry="5" fill="' + C.ERECTD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  // drops running down
  if (svk || pk) for (i = 0; i < 8; i++) { var v = ((t * .55 + i / 8) % 1), sd2 = i % 2 ? 1 : -1; out += '<circle cx="' + f(sd2 * lerp(60, 4, v)) + '" cy="' + f(lerp(110, 340, v)) + '" r="5" fill="' + (i % 3 ? C.SVFL : C.PRFL) + '" stroke="' + INK + '" stroke-width="1" opacity="' + f(Math.max(svk, pk)) + '"/>'; }
  if (o.vas) for (i = 0; i < 10; i++) { var sd3 = i % 2 ? 1 : -1, vc2 = [[sd3 * 260, -110], [sd3 * 210, -90], [sd3 * 150, -60], [sd3 * 90, -20], [sd3 * 52, 30], [sd3 * 30, 90], [sd3 * 14, 140]], P = sample(vc2, 6), L = arc(P), q2 = at(P, L, ((t * .12 + i / 10) % 1) * clamp(o.vas)); out += sperm(q2.p[0], q2.p[1], .45, q2.a + Math.PI, t * 9 + i); }
  return place(x, y, s, out);
}

// ════════ 3. BLADDER NECK + PROSTATE IN CORONAL SECTION (after a normal-prostate medical cut): the bladder's thick
//  wall with rugae, the trigone and ureter openings, the internal sphincter ring at the neck, the two prostate lobes,
//  the prostatic urethra with the verumontanum and the ejaculatory duct openings.
//  o.close: the sphincter clamps (neck narrows) · o.pool: semen pools in the prostatic urethra · o.retro: it goes up ══
function neckCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, ck = ease(o.close || 0), pool = clamp(o.pool || 0), rk = clamp(o.retro || 0), br = alive(t, 4, 1, 1.1);
  var OUT = [[-250, -330], [-262, -200], [-236, -60], [-170, 40], [-96, 96], [-60, 130], [60, 130], [96, 96], [170, 40], [236, -60], [262, -200], [250, -330]];
  var IN = [[-200, -330], [-212, -200], [-188, -80], [-130, 4], [-60, 50], [-22 + 14 * ck, 80], [22 - 14 * ck, 80], [60, 50], [130, 4], [188, -80], [212, -200], [200, -330]];
  out += '<path d="' + CR(OUT, false) + '" fill="' + C.BLAD + '" stroke="' + INK + '" stroke-width="2.6"/>' + vol(OUT.concat([[0, -330]])) + muscleFibres(OUT.concat([[0, -330]]), 34, .4, C.BLADD, .35);
  out += '<path d="' + CR(IN, false) + '" fill="#9e3b3c" stroke="' + INK + '" stroke-width="2"/>' + vol(IN.concat([[0, -330]]), 'ejin');
  for (i = 0; i < 10; i++) { var rx = -170 + i * 38; out += line([[rx, -320], [rx + 12 * Math.sin(i), -200], [rx * .7, -80], [rx * .3, 10]], "#c45b59", 2.2, ' opacity=".55"'); }
  out += '<path d="M-90 -40 Q0 -70 90 -40 L22 70 L-22 70 Z" fill="#b24a4a" opacity=".5"/>' + '<ellipse cx="-86" cy="-42" rx="9" ry="5" fill="#3a1414"/><ellipse cx="86" cy="-42" rx="9" ry="5" fill="#3a1414"/>';
  if (rk) out += '<ellipse cx="0" cy="' + f(40 - 120 * rk) + '" rx="' + f(40 + 90 * rk) + '" ry="' + f(30 + 60 * rk) + '" fill="' + C.SEMEN + '" opacity="' + f(.8 * rk) + '" filter="url(#ejsoft)"/>';
  // internal sphincter: a ring of circular muscle around the neck, drawn as two cut ends with circular fibres
  [-1, 1].forEach(function (sd) { var R = [[sd * 30, 70], [sd * (64 + 6 * ck), 60], [sd * (84 + 8 * ck), 96], [sd * (64 + 6 * ck), 132], [sd * (26 - 4 * ck), 128], [sd * (20 - 6 * ck), 100]];
    out += solid(R, ck ? mixc(C.MUS, ORANGE, .45 * ck) : C.MUS, 1.8); for (var j = 0; j < 4; j++) out += '<ellipse cx="' + f(sd * (54 + 3 * ck)) + '" cy="100" rx="' + (8 + j * 7) + '" ry="' + (5 + j * 6) + '" fill="none" stroke="' + C.MUSD + '" stroke-width="1.2" opacity=".55"/>'; });
  // prostate lobes
  [-1, 1].forEach(function (sd) { var L = [[sd * 22, 140], [sd * 80, 132], [sd * 150, 160], [sd * 186, 230], [sd * 170, 320], [sd * 110, 380], [sd * 40, 400], [sd * 18, 360], [sd * 14, 250]];
    out += '<path d="' + CR(L, true) + '" fill="url(#ejpros)" stroke="' + INK + '" stroke-width="2.4"/>' + vol(L);
    for (var j = 0; j < 5; j++) out += line([[sd * (40 + j * 22), 170 + j * 8], [sd * (60 + j * 20), 250], [sd * (40 + j * 16), 340 - j * 6]], C.PROSD, 1.3, ' opacity=".55"'); });
  // prostatic urethra + verumontanum + ejaculatory duct openings
  var uw = 18 - 10 * ck * 0;
  out += '<path d="M' + (-uw) + ' 128 L' + uw + ' 128 L14 440 L-14 440 Z" fill="#f6dcd2" stroke="' + INK + '" stroke-width="1.8"/>';
  out += '<ellipse cx="0" cy="270" rx="9" ry="22" fill="' + C.PROSL + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="-4" cy="266" r="2.2" fill="' + INK + '"/><circle cx="4" cy="266" r="2.2" fill="' + INK + '"/>';
  if (pool) out += '<path d="M-17 ' + f(300 - 150 * pool) + ' Q0 ' + f(290 - 160 * pool) + ' 17 ' + f(300 - 150 * pool) + ' L14 420 L-14 420 Z" fill="' + C.SEMEN + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(pool) + '"/>' + glowAt(0, 300, 70 + br * 5, .7 * pool, true);
  // the closed neck: the cross bar
  if (ck > .6) out += '<path d="M-36 96 H36" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round" opacity="' + f((ck - .6) * 2.5) + '"/>';
  // external sphincter below
  out += solid([[-60, 440], [60, 440], [70, 476], [-70, 476]], C.MUS, 1.8) + '<rect x="-14" y="440" width="28" height="36" fill="#f6dcd2" stroke="' + INK + '" stroke-width="1.4"/>';
  return place(x, y, s, out);
}

// ════════ 4. TESTIS AND EPIDIDYMIS, CUT OPEN (Gray 1145 / 1148 + a testicle anatomy diagram): the egg-shaped testis
//  inside its white tunica, septa fanning from the mediastinum into lobules packed with coiled seminiferous tubules,
//  the rete and efferent ducts, the epididymis (head, body, tail) as one tightly coiled duct, and the vas going up.
//  o.flow: sperm leave through the epididymis into the vas ══
function testisCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, j, k = clamp(o.flow || 0), br = alive(t, 5, 1, .9);
  var TE = [[-150, -30], [-130, -150], [-60, -218], [30, -228], [110, -180], [150, -80], [150, 40], [120, 150], [50, 214], [-40, 220], [-115, 160], [-150, 70]];
  TE = scaleAbout(TE, 1 + br * .005, [0, 0]);
  out += solid(TE, "#f7efe8", 3);
  var TI = scaleAbout(TE, .92, [0, 0]);
  var lob = "", mx = 100, my = -110;
  for (i = 0; i < 13; i++) { var a = -2.3 + i * .29, ex = mx + Math.cos(a + Math.PI) * 420, ey = my + Math.sin(a + Math.PI) * 420; lob += '<path d="M' + mx + ' ' + my + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#f9f2ec" stroke-width="7"/><path d="M' + mx + ' ' + my + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#d9b3a6" stroke-width="1.4"/>'; }
  out += clipTo(TI, '<rect x="-200" y="-260" width="400" height="500" fill="url(#ejtub)"/>' + lob + '<rect x="-200" y="-260" width="400" height="500" fill="url(#ejs)"/>');
  out += '<path d="' + CR(TI, true) + '" fill="none" stroke="#d9b3a6" stroke-width="2"/>';
  out += solid([[78, -150], [118, -140], [130, -90], [112, -60], [84, -80]], "#e9cfc4", 1.6);
  for (j = 0; j < 6; j++) out += line([[110 + j * 4, -150], [140 + j * 6, -190 + j * 4], [170 + j * 4, -200 + j * 8]], "#c9837a", 2.4);
  // epididymis along the back: head on top, body, tail, coiled duct drawn as stacked loops
  var EC = [[150, -200], [200, -180], [230, -100], [236, 0], [228, 100], [204, 190], [170, 236]];
  var EP = lobed(tube(EC, 78, 46, 6, function (u) { return u < .2 ? 1.25 : 1; }), 6, 18, 3);
  out += solid(EP, C.EPI, 2.2);
  var P = sample(EC, 6), L = arc(P);
  for (i = 0; i < 26; i++) { var q = at(P, L, (i + .5) / 26); out += place(q.p[0], q.p[1], 1, '<path d="M-6 -24 C10 -20 -10 -8 6 0 C-10 8 10 20 -6 24" stroke="' + C.EPID + '" stroke-width="2.4" fill="none"/><path d="M-6 -24 C10 -20 -10 -8 6 0" stroke="#f0b7ab" stroke-width="1" fill="none"/>', q.a * 180 / Math.PI + 90); }
  // vas from the tail going up
  var VC = [[170, 236], [214, 250], [262, 220], [276, 120], [282, 0], [290, -140], [300, -300]];
  out += solid(tube(VC, 22, 22), C.VAS, 2) + line(VC, C.VASD, 2, ' opacity=".5"');
  if (k) { var VP = sample(EC.concat(VC.slice(1)), 6), VL = arc(VP); for (i = 0; i < 14; i++) { var q2 = at(VP, VL, (i / 14 + t * .05) % 1); out += sperm(q2.p[0], q2.p[1], .55, q2.a + Math.PI, t * 9 + i, {}); } }
  // shine
  out += '<ellipse cx="-80" cy="-120" rx="26" ry="56" fill="#fff" opacity=".35" transform="rotate(30 -80 -120)"/>';
  return place(x, y, s, out);
}

// ════════ 5. LUMBAR SPINE IN MEDIAN SECTION (Gray 661 + a lumbar spine model): five vertebral bodies (cancellous,
//  waisted), discs with their nucleus, the arches and spinous processes, the canal with the cord ending at L1–L2
//  (conus) and the cauda equina below; roots leaving at each level. Anterior to the left.
//  o.signal: orange pulses run from the cord out through the T12–L2 roots (the sympathetic outflow) ══
function spine(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, sk = clamp(o.signal || 0);
  var lv = []; for (i = 0; i < 6; i++) lv.push([-20 + Math.sin(i * .45) * 14, -300 + i * 112]);
  for (i = 0; i < 6; i++) { var c = lv[i];
    var B = [[-70, -40], [0, -44], [52, -40], [56, 0], [52, 40], [0, 44], [-70, 40], [-62, 0]].map(function (p) { return [c[0] + p[0], c[1] + p[1]]; });
    out += '<path d="' + CR(B, true, .7) + '" fill="url(#ejbone)" stroke="' + INK + '" stroke-width="2.2"/>' + vol(B) + '<path d="' + CR(scaleAbout(B, .86), true, .7) + '" fill="none" stroke="' + C.BONED + '" stroke-width="2"/>';
    // arch + spinous process
    var A = [[56, -26], [110, -30], [150, -20], [230, -10], [262, 10], [236, 34], [150, 30], [110, 30], [56, 26]].map(function (p) { return [c[0] + p[0] + 62, c[1] + p[1] + 6]; });
    out += '<path d="' + CR(A, true, .7) + '" fill="url(#ejbone)" stroke="' + INK + '" stroke-width="2"/>' + vol(A);
    if (i < 5) { var D = [[-66, 44], [52, 44], [54, 68], [-66, 68]].map(function (p) { return [c[0] + p[0], c[1] + p[1]]; }); out += shape(D, C.DISC, 1.6) + '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1] + 56) + '" rx="20" ry="7" fill="#e3eef3" stroke="' + C.DISCD + '" stroke-width="1"/>'; }
    out += txt(c[0] - 4, c[1] + 10, ["T12", "L1", "L2", "L3", "L4", "L5"][i], 22, "#8a7a5a", 800); }
  // the canal: dura (pale blue tube) with the cord inside, tapering to the conus at L1–L2, then the cauda
  var CX = function (yy) { return 88 + Math.sin((yy + 300) / 112 * .45) * 14; };
  var dura = []; for (i = 0; i <= 12; i++) { var yy = -360 + i * 66; dura.push([CX(yy), yy]); }
  out += solid(tube(dura, 50, 40), "#dfe9ee", 1.8);
  var cordC = []; for (i = 0; i <= 6; i++) { var y2 = -360 + i * 48; cordC.push([CX(y2), y2]); }
  out += solid(tube(cordC, 36, 6), C.CORD, 1.8);
  for (i = 0; i < 9; i++) out += line([[CX(-100) + (i - 4) * 2, -80], [CX(100) + (i - 4) * 3.4, 120], [CX(350) + (i - 4) * 4, 400]], C.CORDD, 1.6);
  // roots leaving at each level
  for (i = 0; i < 6; i++) { var ry = lv[i][1] + 70, rx = CX(ry), fire = sk && i <= 2;
    out += line([[rx, ry - 20], [rx + 30, ry], [rx + 80, ry + 10], [rx + 150, ry + 30]], fire ? C.NERVED : C.NERVED, 5) + line([[rx, ry - 20], [rx + 30, ry], [rx + 80, ry + 10], [rx + 150, ry + 30]], C.NERVE, 3);
    out += '<ellipse cx="' + f(rx + 60) + '" cy="' + f(ry + 6) + '" rx="12" ry="8" fill="' + C.NERVE + '" stroke="' + INK + '" stroke-width="1.2"/>';
    if (fire) { var u = ((t * .8 + i * .3) % 1); out += glowAt(lerp(rx, rx + 150, u), lerp(ry - 20, ry + 30, u), 20, sk) + '<circle cx="' + f(lerp(rx, rx + 150, u)) + '" cy="' + f(lerp(ry - 20, ry + 30, u)) + '" r="5" fill="' + ORANGE + '" opacity="' + f(sk) + '"/>'; } }
  return place(x, y, s, out);
}

// ════════ 6. SPINAL CORD CROSS-SECTION (after a spinal cord anatomy diagram): white matter oval, the grey butterfly
//  with dorsal and ventral horns, central canal, pia, dorsal root with its ganglion, ventral root, the joined nerve.
//  o.arc: the reflex loop lights: signal in (blue) through the dorsal root, out (orange) through the ventral root ══
function cordCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, ak = clamp(o.arc || 0);
  var W = [[-150, 0], [-140, -70], [-80, -112], [0, -118], [80, -112], [140, -70], [150, 0], [130, 70], [60, 108], [0, 100], [-60, 108], [-130, 70]];
  out += solid(W, "#f6efe0", 2.6) + '<path d="M0 -118 L0 -60 M0 100 L0 60" stroke="' + INK + '" stroke-width="2"/>';
  var GM = [[0, -30], [-30, -40], [-60, -96], [-76, -88], [-60, -40], [-50, 0], [-96, 30], [-104, 70], [-60, 66], [-30, 30], [0, 26], [30, 30], [60, 66], [104, 70], [96, 30], [50, 0], [60, -40], [76, -88], [60, -96], [30, -40]];
  out += solid(GM, C.GREYM, 2) + '<circle cx="0" cy="0" r="6" fill="#fbf6ee" stroke="' + INK + '" stroke-width="1.4"/>';
  for (i = 0; i < 40; i++) { var a = rnd(i) * 6.28, r = 40 + rnd(i + 9) * 95; var px = Math.cos(a) * r, py = Math.sin(a) * r * .7; out += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="1.4" fill="#c9b89a" opacity=".6"/>'; }
  [-1, 1].forEach(function (sd) {
    var DR = [[sd * 66, -92], [sd * 130, -150], [sd * 200, -160], [sd * 250, -120], [sd * 300, -60]];
    var VR = [[sd * 80, 64], [sd * 140, 80], [sd * 210, 60], [sd * 260, 0], [sd * 300, -50]];
    out += solid(tube(DR, 22, 26), C.NERVE, 1.8) + solid(tube(VR, 24, 26), C.NERVE, 1.8);
    out += solid([[sd * 200, -186], [sd * 236, -180], [sd * 254, -146], [sd * 232, -118], [sd * 196, -126], [sd * 182, -156]], "#e6b95a", 2);
    out += solid(tube([[sd * 300, -56], [sd * 360, -40], [sd * 420, -10]], 40, 34), C.NERVE, 2);
  });
  if (ak) { var IN = sample([[400, -20], [300, -60], [250, -120], [200, -160], [130, -150], [66, -92], [40, -50]], 6), OUTp = sample([[40, -40], [50, 20], [80, 64], [140, 80], [210, 60], [260, 0], [300, -50], [400, 10]], 6), LI = arc(IN), LO = arc(OUTp);
    out += line(IN.filter(function (_, j) { return j % 1 === 0; }), BLUE, 4, ' stroke-dasharray="10 7" opacity="' + f(ak) + '"') + line(OUTp, ORANGE, 4, ' stroke-dasharray="10 7" opacity="' + f(ak) + '"');
    for (i = 0; i < 3; i++) { var u = (t * .6 + i / 3) % 1, q = at(IN, LI, u), q2 = at(OUTp, LO, u); out += glowAt(q.p[0], q.p[1], 16, ak, true) + glowAt(q2.p[0], q2.p[1], 16, ak); } }
  return place(x, y, s, out);
}

// ════════ 7. THE MALE PERINEUM FROM BELOW (after a pelvic-floor model and Gray's perineum): the pubic arch and the
//  ischial tuberosities, the bulb wrapped by the two halves of the bulbospongiosus (feathered fibres from the midline
//  raphe), the ischiocavernosus over each crus, the superficial transverse perineal muscles, the perineal body, the
//  anus in its external sphincter, the levator ani behind. o.squeeze: the bulbospongiosus pulses (0.8 s) ══
function perineum(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, sq = clamp(o.squeeze || 0), beat = sq ? Math.max(0, Math.sin(((t % .8) / .8) * Math.PI)) * sq : 0;
  // bone ring: pubic arch + rami + tuberosities
  [-1, 1].forEach(function (sd) { var R = [[sd * 20, -300], [sd * 70, -296], [sd * 150, -170], [sd * 220, 30], [sd * 250, 90], [sd * 216, 120], [sd * 180, 70], [sd * 110, -100], [sd * 40, -250]];
    out += '<path d="' + CR(R, true) + '" fill="url(#ejbone)" stroke="' + INK + '" stroke-width="2.4"/>' + vol(R); });
  // levator ani + coccyx behind
  var LV = [[-200, 80], [-120, 40], [0, 70], [120, 40], [200, 80], [180, 250], [80, 330], [0, 350], [-80, 330], [-180, 250]];
  out += solid(LV, C.MUS, 2) + muscleFibres(LV, 30, 1.3, C.MUSD, .4);
  out += solid([[-20, 340], [20, 340], [14, 390], [-14, 390]], C.BONE, 1.8);
  // anus + external sphincter
  out += '<ellipse cx="0" cy="210" rx="58" ry="52" fill="' + C.MUS + '" stroke="' + INK + '" stroke-width="2"/>' + vol([[-58, 210], [0, 158], [58, 210], [0, 262]]);
  for (i = 0; i < 4; i++) out += '<ellipse cx="0" cy="210" rx="' + (24 + i * 9) + '" ry="' + (20 + i * 8) + '" fill="none" stroke="' + C.MUSD + '" stroke-width="1.2" opacity=".6"/>';
  out += '<ellipse cx="0" cy="210" rx="14" ry="10" fill="#5a2a26" stroke="' + INK + '" stroke-width="1.4"/>';
  // transverse perineal muscles and the perineal body
  [-1, 1].forEach(function (sd) { out += solid(tube([[sd * 200, 70], [sd * 100, 96], [sd * 20, 110]], 24, 20), C.MUS, 1.8); });
  out += solid([[-24, 96], [24, 96], [30, 128], [0, 142], [-30, 128]], "#e6c9a8", 1.6);
  // ischiocavernosus over each crus along the rami
  [-1, 1].forEach(function (sd) { var IC = tube([[sd * 200, 60], [sd * 150, -60], [sd * 96, -180], [sd * 48, -260]], 44 + 6 * beat, 26); out += solid(IC, beat ? mixc(C.MUS, ORANGE, .35 * beat) : C.MUS, 2) + muscleFibres(IC, 16, sd * 1.1, C.MUSD, .5); });
  // the bulb under the bulbospongiosus: two feathered halves from the midline raphe
  var BS = [[0, 100], [-52 - 8 * beat, 70], [-72 - 10 * beat, -30], [-60 - 8 * beat, -150], [-30, -240], [0, -260], [30, -240], [60 + 8 * beat, -150], [72 + 10 * beat, -30], [52 + 8 * beat, 70]];
  BS = scaleAbout(BS, 1 - .07 * beat, [0, -80]);
  out += solid(BS, beat ? mixc(C.MUS, ORANGE, .5 * beat) : C.MUS, 2.4);
  var fib = ""; for (i = 0; i < 24; i++) { var yy = 80 - i * 14; fib += '<path d="M0 ' + yy + ' L-80 ' + (yy - 40) + ' M0 ' + yy + ' L80 ' + (yy - 40) + '" stroke="' + C.MUSD + '" stroke-width="1.5" opacity=".6"/>'; }
  out += clipTo(BS, fib) + '<path d="M0 100 L0 -255" stroke="#f3e3d6" stroke-width="3"/>';
  if (beat > .2) out += '<path d="' + CR(BS, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="8" opacity="' + f(.5 * beat) + '"/>';
  return place(x, y, s, out);
}

// ════════ 8. THE PELVIC FLOOR FROM ABOVE (the levator bowl in its bony ring, like «الولادة» panel 16, from a
//  pelvic-floor model): urethra and anus openings; o.lift squeezes it (arrows in, the bowl rises and tightens) ══
function pelvicFloor(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, lk = clamp(o.lift || 0), beat = lk ? (.5 + .5 * Math.sin(t * 2.4)) * lk : 0;
  var RING = [[-250, 0], [-220, -120], [-120, -190], [0, -205], [120, -190], [220, -120], [250, 0], [220, 120], [120, 186], [0, 200], [-120, 186], [-220, 120]];
  out += solid(RING, C.BONE, 3) + '<path d="' + CR(RING, true) + '" fill="url(#ejbone)" opacity=".6"/>';
  var BOWL = scaleAbout(RING, .84 - .04 * beat, [0, 0]);
  out += solid(BOWL, mixc(C.MUS, ORANGE, .3 * beat), 2.4);
  var fib = ""; for (i = 0; i < 40; i++) { var a = i / 40 * 6.28; fib += '<path d="M' + f(Math.cos(a) * 230) + ' ' + f(Math.sin(a) * 180) + ' Q' + f(Math.cos(a) * 80) + ' ' + f(Math.sin(a) * 50) + ' ' + f(Math.cos(a + .6) * 40) + ' ' + f(Math.sin(a + .6) * 30 + 20) + '" stroke="' + C.MUSD + '" stroke-width="1.3" fill="none" opacity=".5"/>'; }
  out += clipTo(BOWL, fib);
  out += '<ellipse cx="0" cy="-70" rx="14" ry="10" fill="#f6dcd2" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="0" cy="80" rx="' + f(26 - 6 * beat) + '" ry="' + f(20 - 5 * beat) + '" fill="#5a2a26" stroke="' + INK + '" stroke-width="1.8"/>';
  out += '<ellipse cx="0" cy="-160" rx="22" ry="12" fill="' + C.DISC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (lk) [[-1, 0], [1, 0]].forEach(function (d) { var x0 = d[0] * (290 - 18 * beat); out += '<path d="M' + x0 + ' 0 L' + f(x0 - d[0] * 50) + ' 0" stroke="' + OLIVE + '" stroke-width="6" stroke-linecap="round"/><path d="M' + f(x0 - d[0] * 64) + ' 0 l' + f(d[0] * 18) + ' -12 l0 24 Z" fill="' + OLIVE + '"/>'; });
  return place(x, y, s, out);
}

// ════════ 9. A TOOTHPASTE TUBE (after a product photo): crimped end with ridges, the soft body with its label and
//  creases, the shoulder, the screw cap; o.sq presses it (the middle pinches) and the paste ribbon comes out ══
function toothpaste(x, y, s, o) {
  o = o || {}; var t = now(), sq = clamp(o.sq == null ? (Math.sin(t * 7.85) * .5 + .5) : o.sq), out = "", i;
  var pin = 20 * sq;
  var BODY = [[-230, -54], [-120, -60], [0, -58 + pin], [100, -56], [190, -40], [214, -24], [214, 24], [190, 40], [100, 56], [0, 58 - pin], [-120, 60], [-230, 54]];
  out += solid([[-262, -60], [-226, -60], [-226, 60], [-262, 60]], "#e9ecee", 2); for (i = 0; i < 9; i++) out += '<path d="M' + (-258 + i * 4) + ' -58 V58" stroke="#b9c0c5" stroke-width="1.2"/>';
  out += solid(BODY, "#f3f6f8", 2.6);
  out += clipTo(BODY, '<rect x="-200" y="-60" width="250" height="120" fill="' + BLUE + '"/><rect x="-200" y="-16" width="250" height="32" fill="#fbf8f1"/><path d="M-180 0 h200" stroke="' + ORANGE + '" stroke-width="10"/>' +
    '<path d="M0 -60 Q-10 0 0 60 M-30 -60 Q-20 0 -30 60" stroke="#2a2016" stroke-width="1.2" opacity="' + f(.25 + .4 * sq) + '" fill="none"/>' + '<rect x="-240" y="-60" width="480" height="40" fill="#fff" opacity=".25"/>');
  out += solid([[214, -30], [236, -24], [236, 24], [214, 30]], "#e9ecee", 2);
  out += '<rect x="236" y="-26" width="56" height="52" rx="6" fill="url(#ejmet)" stroke="' + INK + '" stroke-width="2"/>'; for (i = 0; i < 8; i++) out += '<path d="M' + (242 + i * 6) + ' -26 V26" stroke="#8f989f" stroke-width="1.2"/>';
  if (o.open) { out = out.replace(/<rect x="236"[\s\S]*$/, ''); var L = 30 + 120 * (o.ribbon || sq); out += '<path d="M236 -16 Q' + f(236 + L * .55) + ' -40 ' + f(236 + L) + ' -6 Q' + f(236 + L + 22) + ' 14 ' + f(236 + L - 4) + ' 22 Q' + f(236 + L * .5) + ' 30 236 16 Z" fill="#fbfbfb" stroke="' + INK + '" stroke-width="2.2"/><path d="M240 -2 Q' + f(236 + L * .5) + ' -12 ' + f(236 + L * .9) + ' 4" stroke="' + BLUE + '" stroke-width="3" fill="none" opacity=".7"/>'; }
  return place(x, y, s, out);
}

// ════════ 10. A GRADUATED CYLINDER with the three parts of semen in layers (after a lab cylinder photo): seminal
//  vesicle fluid (~65 %, pale yellow gel), prostate fluid (~30 %, milky), sperm (<5 %, a thin band with cells) ══
function cylinder(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, k = clamp(o.k == null ? 1 : o.k);
  var H = 420, W = 120, base = 210;
  out += '<ellipse cx="0" cy="' + (base + 14) + '" rx="110" ry="20" fill="#2a2016" opacity=".12" filter="url(#ejsoft)"/>';
  out += '<path d="M-100 ' + base + ' L100 ' + base + ' L90 ' + (base + 20) + ' L-90 ' + (base + 20) + ' Z" fill="#dfe9ee" stroke="' + INK + '" stroke-width="2"/>';
  var y0 = base, hs = [H * .05, H * .30, H * .65], cols = [C.SPERM, C.PRFL, C.SVFL], yy = y0;
  for (i = 0; i < 3; i++) { var hh = hs[i] * k; out += '<rect x="' + (-W / 2 + 4) + '" y="' + f(yy - hh) + '" width="' + (W - 8) + '" height="' + f(hh) + '" fill="' + cols[i] + '"/>'; if (i === 0) for (var j = 0; j < 5; j++) out += sperm(-40 + j * 20, yy - hh / 2, .28, (j % 2 ? 0 : Math.PI), t * 8 + j); yy -= hh; out += '<path d="M' + (-W / 2 + 4) + ' ' + f(yy) + ' H' + (W / 2 - 4) + '" stroke="' + INK + '" stroke-width="1.4" opacity=".6"/>'; }
  out += '<path d="M' + (-W / 2) + ' ' + (base - H - 30) + ' L' + (-W / 2) + ' ' + base + ' L' + (W / 2) + ' ' + base + ' L' + (W / 2) + ' ' + (base - H - 30) + '" fill="url(#ejglass)" stroke="' + INK + '" stroke-width="2.6"/><path d="M' + (-W / 2 - 8) + ' ' + (base - H - 30) + ' H' + (W / 2 + 14) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (i = 0; i <= 20; i++) out += '<path d="M' + (W / 2 - 4) + ' ' + f(base - i * H / 20) + ' h' + (i % 5 ? -10 : -20) + '" stroke="' + INK + '" stroke-width="1.4"/>';
  return place(x, y, s, out);
}

// pills (an alpha-blocker strip) and a glucose meter, for the «والأغرب» line
function pills(x, y, s) { var out = solid([[-110, -60], [110, -60], [116, 60], [-116, 60]], "#dfe3e6", 2.4) + '<rect x="-110" y="-60" width="220" height="120" fill="url(#ejmet)" opacity=".5"/>', i;
  for (i = 0; i < 6; i++) { var px = -70 + (i % 3) * 70, py = -26 + Math.floor(i / 3) * 52; out += '<ellipse cx="' + px + '" cy="' + py + '" rx="24" ry="16" fill="#fbfbfb" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + px + '" cy="' + py + '" rx="14" ry="9" fill="' + (i % 2 ? "#e8b04a" : "#d9776a") + '" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="' + (px - 6) + '" cy="' + (py - 4) + '" rx="5" ry="2.5" fill="#fff" opacity=".8"/>'; }
  return place(x, y, s, out); }
function meter(x, y, s, v) { var out = solid([[-70, -110], [70, -110], [76, 100], [0, 126], [-76, 100]], "#3f4a58", 2.6) + '<rect x="-52" y="-86" width="104" height="70" rx="8" fill="#cfe3c9" stroke="' + INK + '" stroke-width="2"/>' + '<text x="0" y="-36" text-anchor="middle" style="font:800 38px \'Noto Serif\';fill:#2a2016">' + (v || 240) + '</text>' +
  '<circle cx="-24" cy="20" r="14" fill="#6b7888" stroke="' + INK + '" stroke-width="1.6"/><circle cx="24" cy="20" r="14" fill="#6b7888" stroke="' + INK + '" stroke-width="1.6"/><rect x="-10" y="106" width="20" height="60" fill="#f3f0e6" stroke="' + INK + '" stroke-width="1.6"/><circle cx="0" cy="160" r="6" fill="#b3302c"/>';
  return place(x, y, s, out); }

return { DEFS: DEFS, C: C, sagittal: sagittal, SGPT: SGPT, glandsBack: glandsBack, neckCut: neckCut, testisCut: testisCut, spine: spine, cordCut: cordCut,
  perineum: perineum, pelvicFloor: pelvicFloor, toothpaste: toothpaste, cylinder: cylinder, pills: pills, meter: meter, sperm: sperm, stopwatch: stopwatch,
  line: line, solid: solid, shape: shape, place: place, CR: CR, glowAt: glowAt, txt: txt, mixc: mixc };
})();
