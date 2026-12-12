/* «الحباية الزرقا والشعر» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes
   from the reference pictures in ../refs/SOURCES.md:
     - the hair follicle and its blood supply (shaft, inner and outer root sheath, bulb with matrix and melanin, dermal papilla
       with its capillary loop, the perifollicular capillary net, the deep artery and vein, sebaceous gland, arrector pili);
     - the scalp cut open (epidermis with rete ridges, dermis, fat lobules, deep plexus);
     - the heart from the front with its coronary arteries (traced from a labelled anatomy picture);
     - an artery cut open (adventitia, smooth-muscle media, endothelium, red cells) closed and relaxed;
     - a black laboratory mouse (C57BL/6, the strain in the 2001 study) traced from a photo, its shaved back regrowing;
     - the blue diamond tablet, a white blood-pressure tablet, a dropper bottle, an aneroid blood-pressure dial,
       a potted plant with a hose, a cigarette.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var VH = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", EPI = "#e2a58f", EPID = "#c98471", DER = "#f2cdbf", DERD = "#e0ab99",
    FAT = "#f1e2b6", FATD = "#d7c48c", ART = "#c0392f", ARTD = "#8e2620", ARTL = "#e6786b", VEIN = "#4f6f9e", VEIND = "#344f78",
    HAIR = "#3b2519", HAIRL = "#6e4a33", ORS = "#f3d4c5", IRS = "#e3b48f", BULB = "#7a4a33", PAP = "#d98a7a", GLAND = "#ecd07c", GLANDD = "#c9a64e",
    MUSC = "#c96a5c", MUSCD = "#a24c40", PILL = "#4d86c6", PILLD = "#2f5f99", PILLL = "#9cc4ec", RBC = "#c8372d";
var DEFS = '<defs><pattern id="vhh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="vhv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="vhs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="vhin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="vhtube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity=".05"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></linearGradient>' +
  '<linearGradient id="vhtubeX" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity=".05"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></linearGradient>' +
  '<linearGradient id="vhmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="vhamber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3d12"/><stop offset=".25" stop-color="#c0741f"/><stop offset=".45" stop-color="#e3a24a"/><stop offset=".7" stop-color="#a85a17"/><stop offset="1" stop-color="#5e2c0c"/></linearGradient>' +
  '<radialGradient id="vhpill" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#a9cdf0"/><stop offset=".45" stop-color="#5a92cf"/><stop offset="1" stop-color="#2d5a92"/></radialGradient>' +
  '<filter id="vhsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="vhsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="vhglow"><feGaussianBlur stdDeviation="6"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(seed, amp, sp) { return amp * Math.sin(now() * (sp || 1.6) + seed * 2.1); }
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
function clipTo(pts, inner) { var id = "vhc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "vhc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#vhh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'vhv') + ')" stroke="none"/>' + (id === 'vhin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#vhsol)"/>'); }
function polyD(pts) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z'; }
function solidP(pts, fill, sw, id) { var d = polyD(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'vhs') + ')"/><path d="' + d + '" fill="#000" filter="url(#vhsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function circ(n, cx, cy, rx, ry) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * (ry == null ? rx : ry)]); } return p; }
// a tube along a centreline (a vessel): returns its outline points, width w (number or function of t)
function tubePts(c, w) { var L = [], R = [], n = c.length; for (var i = 0; i < n; i++) { var a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]), ww = (typeof w === "function" ? w(i / (n - 1)) : w) / 2;
  L.push([c[i][0] - Math.sin(an) * ww, c[i][1] + Math.cos(an) * ww]); R.push([c[i][0] + Math.sin(an) * ww, c[i][1] - Math.cos(an) * ww]); } return L.concat(R.reverse()); }
// a vessel drawn as a solid tube with a sheen down its length and red cells travelling along it (flow 0..)
function vessel(c, w, col, colD, flow, seed) {
  var g = '<path d="' + CR(tubePts(c, w), true, .8) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(Math.max(1, w * .16)) + '" stroke-linejoin="round"/>';
  g += line(c.map(function (p) { return [p[0] - w * .14, p[1] - w * .14]; }), "#fff", Math.max(.8, w * .22), ' opacity=".35"');
  if (flow) { var n = Math.max(2, Math.round(c.length * 1.2)); for (var i = 0; i < n; i++) { var u = ((now() * .35 * flow + i / n + (seed || 0) * .13) % 1), k = u * (c.length - 1), j = Math.min(c.length - 2, Math.floor(k)), q = k - j, p = [lerp(c[j][0], c[j + 1][0], q), lerp(c[j][1], c[j + 1][1], q)];
    g += ell(p[0], p[1], w * .32, w * .22, colD, 0, ' opacity=".8"'); } }
  return g;
}
function wavy(x0, y0, x1, y1, n, amp, seed) { var p = []; for (var i = 0; i <= n; i++) { var t = i / n; p.push([lerp(x0, x1, t) + Math.sin(t * 9 + seed) * amp * .5, lerp(y0, y1, t) + Math.sin(t * 7.3 + seed * 1.7) * amp]); } return p; }

// ── the blue tablet: a rounded diamond (rhombus), biconvex, film-coated; the edge band shows its thickness ──
// local units: 100 wide. o.crushed 0..1 breaks it into pieces and powder; o.glow
function pill(x, y, s, rot, o) {
  o = o || {}; var g = "", W = 50, H = 34, r = 9;
  var face = function (dy) { return [[-W + r, dy - 4], [-W + 2, dy], [-W + r, dy + 4], [-6, dy + H - 3], [0, dy + H], [6, dy + H - 3], [W - r, dy + 4], [W - 2, dy], [W - r, dy - 4], [6, dy - H + 3], [0, dy - H], [-6, dy - H + 3]]; };
  if (o.crushed) {
    var k = clamp(o.crushed);
    for (var i = 0; i < 70; i++) { var a = rnd(i) * 6.28, d = Math.sqrt(rnd(i + 9)) * (30 + 50 * k); g += '<circle cx="' + f(Math.cos(a) * d * 1.4) + '" cy="' + f(Math.sin(a) * d * .45 + 10) + '" r="' + f(1.2 + rnd(i + 3) * 2.2) + '" fill="' + (rnd(i + 5) > .5 ? PILLL : PILL) + '"/>'; }
    [[-30, -4, 20], [18, 8, -30], [-4, 16, 60], [36, -10, 10], [6, -14, 120], [-16, 12, 200]].forEach(function (q, i) { var p = [[0, -12], [14, -6], [9, 8], [-11, 10], [-6, -2]].map(function (v) { var c = Math.cos(q[2] / 57.3), s2 = Math.sin(q[2] / 57.3); return [q[0] * (1 + k) + v[0] * c - v[1] * s2, q[1] + v[0] * s2 + v[1] * c]; }); g += solidP(p, PILL, 1.6); });
    return place(x, y, s, g, rot);
  }
  g += '<ellipse cx="4" cy="' + f(H + 14) + '" rx="' + f(W * .95) + '" ry="10" fill="#2a2016" opacity=".16" filter="url(#vhsoft)"/>';
  g += shape(face(8), PILLD, 2.2);                       // the edge band (thickness)
  g += '<path d="' + CR(face(0), true) + '" fill="url(#vhpill)" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="' + CR(face(0), true) + '" fill="#000" filter="url(#vhsol)" opacity=".6"/>';
  g += '<path d="' + CR([[-30, -6], [-12, -22], [0, -25]], false) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>' + ell(-20, -8, 6, 3, "#fff", 0, ' opacity=".55"');
  g += '<path d="' + CR([[-W + 8, 4], [-4, H - 2], [W - 8, 4]], false) + '" stroke="' + PILLD + '" stroke-width="1.4" fill="none" opacity=".7"/>';   // the bevel line round the face
  if (o.glow) g = '<ellipse cx="0" cy="4" rx="80" ry="58" fill="' + PILLL + '" opacity="' + f(.35 * o.glow) + '" filter="url(#vhglow)"/>' + g;
  return place(x, y, s, g, rot);
}
// a small round white tablet (blood-pressure pill), with a score line
function tablet(x, y, s) {
  var g = ell(2, 22, 36, 8, "#2a2016", 0, ' opacity=".15" filter="url(#vhsoft)"') + ell(0, 8, 34, 16, "#d8d4ca", 2) + ell(0, 0, 34, 16, "#f7f5f0", 2) + '<path d="' + CR(circ(24, 0, 0, 34, 16), true) + '" fill="url(#vhs)"/>' + line([[-22, -4], [22, 4]], "#b9b3a6", 2);
  return place(x, y, s, g);
}

// ── the heart from the front, traced from the labelled anatomy picture (image px 0..685 × 0..1000, see SOURCES) ──
// o.wide 0..1: the coronary arteries widen and fill with more blood; o.beat: a gentle squeeze
function heart(x, y, s, o) {
  o = o || {}; var g = "", wd = o.wide || 0, b = 1 + .018 * Math.sin(now() * 7);
  var vent = [[64, 470], [180, 476], [330, 470], [470, 476], [600, 500], [648, 600], [652, 742], [612, 862], [522, 958], [402, 992], [300, 962], [200, 884], [112, 792], [60, 700], [40, 600]];
  var ra = [[18, 520], [24, 420], [80, 356], [168, 340], [226, 380], [236, 470], [190, 528], [120, 560], [50, 580]];          // right atrium + auricle (viewer's left)
  var la = [[392, 392], [430, 322], [500, 302], [566, 334], [582, 420], [560, 486], [470, 488], [414, 460]];                     // left auricle (viewer's right)
  var aorta = [[196, 470], [188, 330], [196, 222], [236, 146], [304, 104], [384, 98], [452, 136], [488, 214], [482, 300], [430, 300], [420, 222], [392, 168], [336, 160], [282, 196], [262, 270], [262, 470]];
  var svc = [[104, 48], [170, 48], [180, 200], [196, 360], [140, 380], [124, 220]];
  var pulm = [[222, 470], [236, 360], [300, 290], [420, 236], [580, 200], [588, 270], [440, 310], [340, 370], [300, 478]];
  // great vessels behind
  g += solid(svc, VEIN, 2.4) + solid(aorta, ART, 2.4);
  [[296, 108, 30, 40], [376, 98, 30, 44], [440, 132, 26, 40]].forEach(function (q) { g += solid([[q[0] - q[2] / 2, q[1] + 10], [q[0] - q[2] / 2 + 4, q[1] - q[3]], [q[0] + q[2] / 2 + 4, q[1] - q[3]], [q[0] + q[2] / 2, q[1] + 10]], ART, 2) + ell(q[0] + 2, q[1] - q[3], q[2] / 2, 7, ARTD, 2); });
  g += ell(137, 48, 33, 10, VEIND, 2);
  g += solid(la, "#e3929a", 2.2) + solid(ra, "#e3929a", 2.2);
  g += line([[60, 470], [120, 430], [190, 460]], "#c9707c", 1.6) + line([[430, 380], [500, 350], [560, 380]], "#c9707c", 1.6);   // auricle folds
  g += G('translate(340 720) scale(' + f(b) + ') translate(-340 -720)', solid(vent, "#c85a45", 2.6) +
    clipTo(vent, hatchBand([[560, 520], [636, 680], [600, 860], [500, 960]], 40, .8) + ell(520, 760, 90, 150, "#7a2a33", 0, ' opacity=".35" filter="url(#vhsoft)"')) +
    line([[420, 490], [404, 620], [388, 760], [396, 960]], "#a6443a", 2.2, ' opacity=".6"'));                                 // the groove between the ventricles
  g += solid(pulm, VEIN, 2.4) + ell(584, 236, 12, 34, VEIND, 2);
  // coronary arteries in their fat (yellow beads), widening with o.wide
  var cw = 9 + 9 * wd, fatW = 26 + 6 * wd;
  var rca = [[214, 452], [172, 520], [128, 600], [96, 690], [112, 780], [190, 860], [240, 900]];
  var lad = [[432, 482], [424, 590], [410, 690], [392, 800], [400, 930]];
  var cx = [[450, 500], [540, 522], [618, 580], [640, 700], [620, 820]];
  var brs = [[[410, 640], [348, 690], [300, 760]], [[398, 760], [330, 830], [296, 880]], [[420, 700], [470, 790], [520, 860]], [[150, 560], [210, 620], [240, 680]], [[104, 700], [170, 740], [220, 790]], [[610, 640], [560, 700], [530, 800]]];
  [rca, lad, cx].concat(brs).forEach(function (c, i) { var w = i < 3 ? fatW : fatW * .6; g += line(c, "#e8c25a", w, ' opacity=".9"'); for (var k = 0; k < c.length * 3; k++) { var j = Math.min(c.length - 1, Math.floor(k / 3)), p = c[j]; g += '<circle cx="' + f(p[0] + (rnd(k + i * 9) - .5) * w) + '" cy="' + f(p[1] + (rnd(k + i * 7) - .5) * w * .8) + '" r="' + f(3 + rnd(k) * 4) + '" fill="#f4d77a" stroke="#c9a23e" stroke-width="1"/>'; } });
  [rca, lad, cx].concat(brs).forEach(function (c, i) { g += vessel(c, i < 3 ? cw : cw * .62, ART, "#7d1d17", wd > 0 ? 1 + wd * 2 : .6, i); });
  [[[226, 470], [180, 540], [140, 620]], [[446, 496], [436, 600], [424, 700]]].forEach(function (c, i) { g += vessel(c, 5, VEIN, VEIND, 0, i); });
  return place(x, y, s, g);
}

// ── an artery cut open, lying left→right; the cut face at the right shows the rings. o.open 0..1: the muscle relaxes,
// the lumen widens, more red cells pass. local units: 0..420 × -120..120
function arteryCut(x, y, s, o) {
  o = o || {}; var k = clamp(o.open || 0), g = "", R = 100, Rm = lerp(72, 82, k), Ri = lerp(24, 66, k), cxE = 330, ry = 1, rx = .6;
  var tube = [[0, -R], [cxE, -R], [cxE, R], [0, R]];
  g += '<ellipse cx="200" cy="' + f(R + 20) + '" rx="210" ry="14" fill="#2a2016" opacity=".14" filter="url(#vhsoft)"/>';
  g += '<path d="M0 ' + -R + ' L' + cxE + ' ' + -R + ' A' + f(R * rx) + ' ' + R + ' 0 0 1 ' + cxE + ' ' + R + ' L0 ' + R + ' A' + f(R * rx) + ' ' + R + ' 0 0 1 0 ' + -R + ' Z" fill="#e9b7a0" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M0 ' + -R + ' L' + cxE + ' ' + -R + ' L' + cxE + ' ' + R + ' L0 ' + R + ' Z" fill="url(#vhtube)" opacity=".9"/>';
  for (var i = 0; i < 14; i++) g += line([[20 + i * 22, -R + 6], [12 + i * 22 + 8, -R * .2], [20 + i * 22, R - 6]], "#c98b76", 1.3, ' opacity=".6"');  // the outer layer's fibres
  // the cut face: adventitia, media (smooth muscle, spindle cells), intima, lumen
  g += ell(cxE, 0, R * rx, R, "#efc9b3", 2.2);
  g += ell(cxE, 0, Rm * rx, Rm, MUSC, 2);
  for (var m = 0; m < 26; m++) { var a = m / 26 * 6.28, rr = lerp(Ri + 4, Rm - 4, .5), px = cxE + Math.cos(a) * rr * rx, py = Math.sin(a) * rr; g += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(lerp(7, 4, k)) + '" ry="2" transform="rotate(' + f(a * 57.3 + 90) + ' ' + f(px) + ' ' + f(py) + ')" fill="' + MUSCD + '" opacity=".75"/>'; }
  g += ell(cxE, 0, (Ri + 5) * rx, Ri + 5, "#f6dcd2", 1.6);
  g += ell(cxE, 0, Ri * rx, Ri, "#6e1b17", 2);
  var nC = Math.round(lerp(3, 10, k));
  for (var c = 0; c < nC; c++) { var py2 = (rnd(c) - .5) * Ri * 1.4, px2 = cxE + (rnd(c + 4) - .5) * Ri * rx * 1.2, sh = (now() * 2 + c) % 1; g += ell(px2 + sh * 4, py2, 7, 7, RBC, 1.2) + ell(px2 + sh * 4, py2, 3, 3, "#9c231c"); }
  g += line([[cxE - R * rx * .7, -R * .7], [cxE - R * rx * .4, -R * .85]], "#fff", 4, ' opacity=".5"');
  return { svg: place(x, y, s, g), face: [x + cxE * s, y], Ri: Ri * s, Rm: Rm * s };
}

// ── one hair follicle cut lengthwise, with its blood supply. local units: x=0 axis, y=0 the skin surface, D = depth to the
// bottom of the bulb. o: vessels 0..1.6 (net density), flow (blood moving), mini 0..1 (miniaturised: thinner, shallower),
// rest (resting phase: club hair, bulb gone, vessels shrunk), labels, out (length above the skin), gland, muscle
function follicle(o) {
  o = o || {}; var g = "", mi = clamp(o.mini || 0), rest = !!o.rest, D = (o.depth || 400) * (1 - .45 * mi) * (rest ? .55 : 1), sc = 1 - .5 * mi, ves = o.vessels == null ? 1 : o.vessels;
  var wO = 22 * sc, wB = 40 * sc, bY = D - 38 * sc;
  // outer outline: the connective-tissue sheath round the outer root sheath, swelling into the bulb, notched at the base for the papilla
  var outer = rest ? [[-wO, 0], [-wO, D * .6], [-wO * .9, D - 14], [-10, D], [10, D], [wO * .9, D - 14], [wO, D * .6], [wO, 0]]
    : [[-wO, 0], [-wO, D * .55], [-wO - 2, bY - 40 * sc], [-wB, bY - 6], [-wB * .9, bY + 22 * sc], [-wB * .5, D - 2], [-12 * sc, D - 6], [0, D - 20 * sc], [12 * sc, D - 6], [wB * .5, D - 2], [wB * .9, bY + 22 * sc], [wB, bY - 6], [wO + 2, bY - 40 * sc], [wO, D * .55], [wO, 0]];
  // the deep supply: an arteriole and a venule rising from the deep plexus into the papilla
  if (!rest && ves > .05) { g += vessel([[-90, D + 70], [-40, D + 50], [-8, D + 24], [-3, D - 2]], 7 * sc + 2, ART, ARTD, o.flow ? 1.2 : 0, 1) + vessel([[90, D + 74], [44, D + 54], [10, D + 26], [5, D]], 7 * sc + 2, VEIN, VEIND, o.flow ? .8 : 0, 3); }
  // the capillary net round the lower follicle (behind), denser with o.vessels
  var net = "";
  if (ves > .05) {
    var nv = Math.round(3 + 4 * ves), top = rest ? D * .5 : D * lerp(.62, .3, clamp(ves - .4)), bot = rest ? D - 10 : bY + 10;
    for (var v = 0; v < nv; v++) { var sx = (v / (nv - 1) - .5) * 2, xx = sx * (rest ? wO + 6 : wB + 8), pts = wavy(xx * .82, top + rnd(v) * 20, xx, bot, 8, 3 + 2 * ves, v);
      net += line(pts, v % 2 ? VEIN : ART, (2.2 + 1.2 * ves) * (rest ? .6 : 1), ' opacity=".92"'); }
    for (var h = 0; h < Math.round(4 + 6 * ves); h++) { var yy = lerp(top + 20, bot - 10, h / (3 + 6 * ves)), xw = (rest ? wO + 6 : lerp(wO + 6, wB + 8, clamp((yy - top) / (bot - top)))); net += line(wavy(-xw, yy, xw, yy + 8 * Math.sin(h), 6, 3, h + 3), h % 2 ? ART : VEIN, 1.6 + .8 * ves, ' opacity=".85"'); }
    if (o.flow) for (var q = 0; q < 10 * ves; q++) { var u = (now() * .25 + q / (10 * ves)) % 1, ax = (rnd(q) - .5) * 2 * (wB + 6), ay = lerp(bot, top, u); net += ell(ax, ay, 2.6, 1.8, "#7d1d17"); }
  }
  g += net;
  // sebaceous gland (lobed, full of cells) and its duct, at the upper third, on the right
  if (o.gland !== false) { var gy = D * (rest ? .42 : .26); var lob = [[wO - 2, gy - 6], [wO + 16, gy - 20], [wO + 36, gy - 18], [wO + 48, gy - 2], [wO + 44, gy + 18], [wO + 26, gy + 26], [wO + 10, gy + 16]].map(function (p) { return [p[0], p[1]]; });
    g += solid(lob, GLAND, 1.6); for (var c2 = 0; c2 < 9; c2++) g += '<circle cx="' + f(wO + 12 + rnd(c2 + 2) * 30) + '" cy="' + f(gy - 10 + rnd(c2 + 7) * 28) + '" r="3.2" fill="#f6e3a8" stroke="' + GLANDD + '" stroke-width=".9"/>';
    // arrector pili: a striped muscle from the follicle below the gland, slanting up to the epidermis
    if (o.muscle !== false) { var m0 = [wO - 1, gy + 40], m1 = [wO + 96, 18]; var mp = tubePts([m0, [lerp(m0[0], m1[0], .5) + 6, lerp(m0[1], m1[1], .5)], m1], function (t) { return 12 * Math.sin(Math.PI * (t * .8 + .1)) + 3; });
      g += solid(mp, MUSC, 1.4); for (var s2 = 1; s2 < 9; s2++) { var p = [lerp(m0[0], m1[0], s2 / 9), lerp(m0[1], m1[1], s2 / 9)]; g += line([[p[0] - 4, p[1] - 3], [p[0] + 3, p[1] + 4]], MUSCD, 1, ' opacity=".8"'); } } }
  // the follicle body: outer root sheath (pale), inner root sheath (tan), then the bulb
  g += solid(outer, ORS, 2);
  g += clipTo(outer, hatchBand([[wO - 2, 10], [wO - 2, D * .7], [wB - 6, bY + 10]], 10, .6));
  var irs = rest ? [[-12 * sc, 0], [-10 * sc, D - 40], [10 * sc, D - 40], [12 * sc, 0]] : [[-13 * sc, 0], [-13 * sc, bY - 40 * sc], [-20 * sc, bY - 14], [20 * sc, bY - 14], [13 * sc, bY - 40 * sc], [13 * sc, 0]];
  g += shape(irs, IRS, 1.2, ' opacity=".9"');
  if (!rest) {
    // the bulb: hair matrix (dividing cells) and melanocytes packed round the papilla
    var bulb = [[-wB + 6, bY - 2], [-wB * .8, bY - 30 * sc], [-16 * sc, bY - 44 * sc], [16 * sc, bY - 44 * sc], [wB * .8, bY - 30 * sc], [wB - 6, bY - 2], [wB * .78, bY + 20 * sc], [wB * .4, D - 6], [12 * sc, D - 8], [0, D - 22 * sc], [-12 * sc, D - 8], [-wB * .4, D - 6], [-wB * .78, bY + 20 * sc]];
    g += solid(bulb, BULB, 1.8, 'vhs');
    for (var mcell = 0; mcell < 34; mcell++) { var aa = rnd(mcell + 5) * Math.PI * 2, rr2 = (.45 + .5 * rnd(mcell + 1)) * wB * .85; var px3 = Math.cos(aa) * rr2, py3 = bY - 6 + Math.sin(aa) * rr2 * .62; if (py3 > D - 24 * sc && Math.abs(px3) < 18 * sc) continue;
      g += '<circle cx="' + f(px3) + '" cy="' + f(py3) + '" r="' + f(mcell % 3 ? 2.6 * sc + .6 : 1.6) + '" fill="' + (mcell % 3 ? "#9a6347" : "#1a0f08") + '" stroke="' + (mcell % 3 ? "#5e3523" : "none") + '" stroke-width=".7"/>'; }
    // dermal papilla with its capillary loop
    var pap = [[-14 * sc, D - 6], [-16 * sc, D - 26 * sc], [-9 * sc, D - 44 * sc], [0, D - 50 * sc], [9 * sc, D - 44 * sc], [16 * sc, D - 26 * sc], [14 * sc, D - 6]];
    g += solid(pap, PAP, 1.6);
    if (ves > .05) g += line([[-4 * sc, D + 4], [-6 * sc, D - 24 * sc], [0, D - 40 * sc], [6 * sc, D - 24 * sc], [4 * sc, D + 4]], ART, 2.6 * Math.min(1.5, .6 + ves * .6));
  } else { g += solid([[-9, D - 70], [-11, D - 50], [-7, D - 34], [7, D - 34], [11, D - 50], [9, D - 70]], "#8a6a52", 1.4);           // club hair end
    g += solid([[-10, D + 22], [-11, D + 6], [0, D - 2], [11, D + 6], [10, D + 22]], PAP, 1.4); }                                         // papilla left below
  // the hair shaft: cortex dark with a lighter edge (cuticle), from the keratinising zone up out of the skin
  var sTop = 0, sBot = rest ? D - 60 : bY - 30 * sc, hw = 7.5 * sc + 1;
  g += shape([[-hw, sBot], [-hw, sTop], [hw, sTop], [hw, sBot], [0, sBot + 8]], HAIR, 1.3) + line([[-hw + 2, sBot - 4], [-hw + 2, 6]], HAIRL, 1.4);
  for (var mm = 0; mm < 10; mm++) g += '<circle cx="' + f((rnd(mm + 30) - .5) * hw) + '" cy="' + f(lerp(sBot - 6, 8, mm / 10)) + '" r="1.2" fill="#1a0f08"/>';
  // above the skin: the hair, tapered, slightly bent, swaying
  var out = (o.out == null ? 150 : o.out) * (1 - .6 * mi), sw = alive(o.seed || 1, 4, 1.4);
  var hp = [[0, 0], [6 + sw * .3, -out * .35], [18 + sw * .7, -out * .7], [34 + sw, -out]];
  g += '<path d="' + CR(tubePts(hp, function (t) { return 2 * hw * (1 - t * .85); }), true, .7) + '" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.2"/>';
  return g;
}

// ── the scalp cut open (isometric block, as «طب إزاي؟» v20 cuts the skin): top surface going back with hairs, the cut face
// with epidermis (rete ridges), dermis, fat lobules and the deep plexus; follicles on the cut face.
// x0, y0 = top-left of the cut face, w = width; fol: [{x: 0..1, ...follicle options}]; o.vessels, o.flow, o.deep
function scalpBlock(x0, y0, w, fol, o) {
  o = o || {}; var dx = 50, dy = -56, E = 30, Dm = 320, F = 120, g = "", H = E + Dm + F;
  // top surface with hairs going back
  var topF = [[x0, y0], [x0 + dx, y0 + dy], [x0 + w + dx, y0 + dy], [x0 + w, y0]];
  g += solidP(topF, "#e7ab95", 2.2);
  for (var h = 0; h < (o.backHairs == null ? 26 : o.backHairs); h++) { var u = rnd(h + 1), v = rnd(h + 40), hx = x0 + 14 + u * (w - 20) + v * dx, hy = y0 + v * dy + 4, L = 40 + rnd(h + 7) * 30, sw = alive(h, 3, 1.3);
    g += line([[hx, hy], [hx + 8 + sw, hy - L * .5], [hx + 20 + sw, hy - L]], INK, 5.2) + line([[hx, hy], [hx + 8 + sw, hy - L * .5], [hx + 20 + sw, hy - L]], HAIR, 3.2); }
  // right side face
  g += solidP([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + dy + H], [x0 + w, y0 + H]], DERD, 2);
  // cut face: fat, dermis, epidermis
  var face = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + H], [x0, y0 + H]];
  var inner = '<rect x="' + x0 + '" y="' + f(y0 + E + Dm - 10) + '" width="' + w + '" height="' + f(F + 10) + '" fill="' + FAT + '"/>';
  for (var i = 0; i < 18; i++) { var cx = x0 + 24 + (i % 9) * (w - 30) / 8 + (Math.floor(i / 9) % 2) * 22, cy = y0 + E + Dm + 30 + Math.floor(i / 9) * 56; var r = 22 + rnd(i) * 6 + 1.5 * Math.sin(now() * 2 + i);
    inner += solid(circ(9, cx, cy, r, r * .85).map(function (p, j) { return [p[0] + (rnd(i * 9 + j) - .5) * 6, p[1] + (rnd(i * 5 + j) - .5) * 6]; }), "#f6ecc8", 1.2, 'vhs'); }
  inner += '<rect x="' + x0 + '" y="' + f(y0 + E) + '" width="' + w + '" height="' + f(Dm - 10) + '" fill="' + DER + '"/>';
  for (var c = 0; c < 22; c++) { var px = x0 + rnd(c + 3) * w, py = y0 + E + 60 + rnd(c + 8) * (Dm - 100); inner += line([[px, py], [px + 30, py + 6], [px + 60, py - 2]], DERD, 1.2, ' opacity=".7"'); }   // collagen bundles
  // the deep plexus: an artery and a vein along the bottom of the dermis
  if (o.deep !== false) { inner += vessel(wavy(x0 - 10, y0 + E + Dm - 18, x0 + w + 10, y0 + E + Dm - 22, 14, 4, 1), 14, ART, ARTD, o.flow ? 1 : 0, 2) + vessel(wavy(x0 - 10, y0 + E + Dm + 2, x0 + w + 10, y0 + E + Dm - 2, 14, 4, 3), 14, VEIN, VEIND, o.flow ? .7 : 0, 5); }
  // epidermis with its rete ridges dipping into the dermis
  var epi = [[x0, y0]]; for (var e = 0; e <= 24; e++) { var ex = x0 + w * e / 24; epi.push([ex, y0 + E + (e % 2 ? 10 : -2)]); } epi.push([x0 + w, y0]);
  inner += '<path d="' + CR(epi, true, .7) + '" fill="' + EPI + '"/>' + '<path d="' + CR(epi.slice(1, -1), false, .7) + '" stroke="' + EPID + '" stroke-width="2" fill="none"/>' + line([[x0, y0 + 8], [x0 + w, y0 + 8]], "#f0bfae", 2, ' opacity=".6"');
  (fol || []).forEach(function (q, i) { var qo = Object.assign({ vessels: o.vessels, flow: o.flow, depth: Dm + 4, seed: i + 1 }, q); inner += place(x0 + q.x * w, y0, 1, follicle(qo), q.tilt == null ? 10 : q.tilt); });
  g += '<path d="' + polyD(face) + '" fill="' + DER + '"/>' + clipD(polyD(face), inner) + '<path d="' + polyD(face) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  g += clipD(polyD(face), hatchBand([[x0 + w - 8, y0 + 10], [x0 + w - 8, y0 + H - 10]], 18, .5));
  return { svg: g, top: y0, epi: y0 + E, derm: y0 + E + Dm, bottom: y0 + H };
}

// ── a black laboratory mouse in profile (C57BL/6), traced from a photo of a house mouse (img/mouse.jpg, box 120 290 800 700);
// local units 0..600 × 0..400, facing right. o.shaved: the depilated patch on the back; o.regrow 0..1 the hair coming back
// (thick / fast with more vessels); o.bald: bald spots left in the patch (vessels blocked); o.gray: fur colour
var MOUSE = [[386, 13], [369, 19], [358, 32], [360, 51], [369, 66], [375, 83], [357, 82], [338, 79], [320, 78], [301, 79], [285, 84], [268, 89], [256, 97], [239, 104], [225, 113], [213, 124], [201, 136], [188, 146], [176, 159], [166, 172], [161, 189], [152, 204], [146, 220], [141, 237], [137, 254], [135, 272], [128, 289], [120, 304], [109, 316], [91, 320], [73, 323], [55, 325], [37, 328], [18, 330], [1, 336], [0, 353], [14, 362], [33, 364], [51, 366], [70, 368], [88, 371], [106, 375], [124, 378], [142, 380], [161, 381], [180, 382], [198, 383], [217, 384], [236, 383], [255, 382], [274, 382], [293, 381], [309, 385], [326, 387], [338, 379], [358, 379], [377, 378], [394, 381], [410, 377], [423, 367], [429, 357], [414, 349], [404, 335], [400, 317], [395, 300], [402, 284], [420, 286], [436, 292], [451, 301], [463, 314], [472, 329], [480, 346], [493, 354], [502, 368], [518, 370], [527, 363], [515, 352], [502, 340], [494, 324], [489, 306], [486, 288], [485, 270], [487, 251], [490, 233], [496, 218], [503, 203], [512, 191], [531, 189], [548, 185], [565, 179], [581, 170], [591, 156], [600, 141], [593, 125], [580, 116], [565, 106], [551, 96], [536, 88], [520, 79], [505, 71], [492, 62], [484, 46], [475, 30], [465, 17], [459, 31], [455, 49], [440, 56], [429, 44], [418, 29], [404, 17]];
function mouse(x, y, s, o) {
  o = o || {}; var g = "", FUR = o.fur || "#2f2b2c", FURL = "#55504f", br = 1 + .012 * Math.sin(now() * 5.5);
  // body without the big ear (points 6..99), ears drawn separately
  var body = MOUSE.slice(5, 101);
  body = [[392, 92]].concat(body);
  // the tail: long, tapering, slightly curled, ringed scales
  var tail = [[24, 346], [-40, 352], [-110, 364], [-170, 376], [-215, 370], [-240, 352]];
  g += '<path d="' + CR(tubePts(tail.map(function (p, i) { return [p[0], p[1] + alive(i, i * 1.4, 2)]; }), function (t) { return 18 * (1 - t * .8); }), true, .8) + '" fill="#b89a94" stroke="' + INK + '" stroke-width="1.8"/>';
  for (var r = 1; r < 16; r++) { var t = r / 16, p = [lerp(20, -238, t), 348 + 12 * Math.sin(t * 3)]; g += line([[p[0], p[1] - 8 * (1 - t * .8)], [p[0] + 2, p[1] + 8 * (1 - t * .8)]], "#8e706a", 1, ' opacity=".7"'); }
  g += '<ellipse cx="270" cy="392" rx="250" ry="12" fill="#2a2016" opacity=".16" filter="url(#vhsoft)"/>';
  // far ear (behind)
  g += solid([[455, 49], [459, 28], [466, 16], [476, 30], [486, 50], [470, 60]], "#3e3838", 1.6);
  var bodyG = solid(body, FUR, 2.2);
  // fur: many short strokes following the body's curve, lighter on the back, darker below
  var fur = ""; for (var i = 0; i < 260; i++) { var fx = 40 + rnd(i) * 520, fy = 90 + rnd(i + 70) * 290, a = -.35 + (fx - 300) / 900; fur += line([[fx, fy], [fx - 9 * Math.cos(a), fy - 9 * Math.sin(a) + 2]], rnd(i + 3) > .5 ? FURL : "#1b1819", 1.1, ' opacity=".7"'); }
  bodyG += clipTo(body, fur + hatchBand([[60, 360], [250, 378], [420, 370]], 40, .6));
  // the shaved patch on the back and the regrowth in it
  if (o.shaved) {
    var patch = [[190, 150], [250, 104], [330, 86], [400, 96], [420, 140], [380, 196], [300, 214], [220, 206]];
    var pg = solid(patch, "#e6b5a6", 1.4, 'vhs');
    var nH = Math.round(320 * clamp(o.regrow || 0));
    for (var hh = 0; hh < nH; hh++) { var hx = 190 + rnd(hh + 300) * 230, hy = 86 + rnd(hh + 500) * 130; var inBald = (o.bald || []).some(function (b) { return Math.hypot(hx - b[0], hy - b[1]) < b[2]; }); if (inBald) continue;
      var Lh = 4 + 9 * clamp(o.regrow) * (o.thick ? 1.3 : 1); pg += line([[hx, hy], [hx - Lh * .9, hy - Lh * .45]], "#1f1b1c", o.thick ? 2 : 1.3); }
    (o.bald || []).forEach(function (b) { pg += ell(b[0], b[1], b[2], b[2] * .8, "#f0c2b3", 1.2, ' stroke-dasharray="4 3"'); });
    bodyG += clipTo(body, clipTo(patch, pg) + '<path d="' + CR(patch, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 4"/>');
  }
  g += G('translate(300 380) scale(1 ' + f(br) + ') translate(-300 -380)', bodyG);
  // the near ear: thin, round, pink-grey inside with the rim
  var ear = MOUSE.slice(0, 7).concat([[390, 74], [395, 40]]);
  g += solid([[386, 13], [369, 19], [358, 32], [360, 51], [369, 66], [380, 84], [396, 74], [402, 46], [398, 22]], "#4a4142", 2);
  g += shape([[384, 24], [372, 32], [368, 48], [376, 64], [387, 70], [393, 50], [391, 30]], "#c99a98", 0, ' opacity=".85"') + line([[376, 36], [374, 52], [382, 64]], "#a8797a", 1.2);
  // eye: black, bulging, with a catchlight; nose pink; mouth; whiskers; paws pink with toes
  g += ell(522, 128, 13, 12, "#0e0b0b", 1.6) + ell(518, 123, 4, 3.4, "#fff") + ell(526, 132, 2, 1.6, "#fff", 0, ' opacity=".6"');
  g += solid([[586, 124], [598, 132], [601, 144], [592, 150], [582, 142]], "#d98f97", 1.4) + line([[588, 154], [580, 166], [566, 170]], INK, 1.4);
  for (var wsk = 0; wsk < 7; wsk++) { var a2 = -.5 + wsk * .17, w0 = [574, 148 + wsk * 2]; g += line([w0, [w0[0] + 40 * Math.cos(a2), w0[1] + 40 * Math.sin(a2) + alive(wsk, 2, 3)], [w0[0] + 86 * Math.cos(a2 + .1), w0[1] + 86 * Math.sin(a2 + .15) + alive(wsk, 4, 3)]], "#3a3434", .9, ' opacity=".8"'); }
  [[[415, 352], [430, 368], [440, 380]], [[500, 360], [516, 372], [528, 374]], [[300, 383], [318, 390], [336, 390]]].forEach(function (pw) { g += line(pw, INK, 9) + line(pw, "#d8a3a0", 6); for (var tt = 0; tt < 3; tt++) g += ell(pw[2][0] + tt * 4, pw[2][1] + 2, 3, 2.4, "#d8a3a0", 1); });
  return place(x, y, s, g);
}

// ── a potted plant and a garden hose: o.dry 0..1 (little water: leaves droop and brown, soil cracks)
function plantHose(x, y, s, o) {
  o = o || {}; var g = "", dr = clamp(o.dry || 0), wet = 1 - dr;
  // the pot: terracotta, a rim band, tapering body, soil
  g += '<ellipse cx="0" cy="190" rx="120" ry="14" fill="#2a2016" opacity=".15" filter="url(#vhsoft)"/>';
  g += solid([[-82, 40], [82, 40], [64, 186], [-64, 186]], "#c46b45", 2.2) + solid([[-96, 10], [96, 10], [92, 46], [-92, 46]], "#d07a52", 2.2);
  g += ell(0, 12, 92, 12, lerp(0, 1, wet) > .5 ? "#4a3326" : "#8a6a4e", 2);
  if (dr > .4) g += line([[-40, 12], [-20, 8], [-6, 16]], "#5a4432", 1.4) + line([[20, 10], [40, 14], [56, 8]], "#5a4432", 1.4);
  // stems and leaves (heart-shaped, with a midrib and veins); dry → droop, brown edges
  var stems = [[-10, -150, -30], [20, -170, 15], [-40, -110, -60], [50, -120, 50], [0, -200, 0]];
  stems.forEach(function (st, i) {
    var droop = dr * (60 + 20 * i), tip = [st[0] * (1 + dr * .6) + Math.sign(st[2] || 1) * droop * .6, st[1] + droop * 1.4 + alive(i, 3, 1.2)];
    g += line([[0, 8], [st[0] * .4, st[1] * .5], tip], dr > .5 ? "#7d7a3e" : "#4f7a3a", 5);
    var ang = (st[2] + dr * 70 * Math.sign(st[2] || 1) + (dr ? 80 : 0)) / 57.3, L = 70 * (1 - .15 * dr);
    var leaf = [[0, 0], [L * .45, -L * .32], [L * .9, -L * .12], [L, 0], [L * .9, L * .12], [L * .45, L * .32]].map(function (p) { var c = Math.cos(ang - 1.57), s2 = Math.sin(ang - 1.57); return [tip[0] + p[0] * c - p[1] * s2, tip[1] + p[0] * s2 + p[1] * c]; });
    var col = dr > .5 ? "#a49a4a" : "#5f9a48";
    g += solid(leaf, col, 1.8) + line([leaf[0], leaf[3]], dr > .5 ? "#7a6e30" : "#3f6e30", 1.4);
    for (var v = 1; v < 4; v++) { var m = [lerp(leaf[0][0], leaf[3][0], v / 4), lerp(leaf[0][1], leaf[3][1], v / 4)]; g += line([m, [lerp(m[0], leaf[1][0], .5), lerp(m[1], leaf[1][1], .5)]], dr > .5 ? "#7a6e30" : "#3f6e30", .9) + line([m, [lerp(m[0], leaf[5][0], .5), lerp(m[1], leaf[5][1], .5)]], dr > .5 ? "#7a6e30" : "#3f6e30", .9); }
    if (dr > .5) g += line([leaf[1], leaf[2], leaf[3]], "#8a5a2a", 2.2, ' opacity=".8"');
  });
  // the hose: green coils on the ground, the line up to a brass nozzle aimed at the pot; water: a full arc or a few drops
  var hose = [[300, 190], [250, 196], [200, 180], [196, 120], [210, 40], [190, -40], [150, -70]];
  g += ell(300, 176, 70, 22, "none", 0) + '<path d="' + CR(tubePts(hose, 18), true, .8) + '" fill="#3f8a4a" stroke="' + INK + '" stroke-width="2"/>' + line(hose.map(function (p) { return [p[0] - 3, p[1] - 3]; }), "#8fd09a", 3, ' opacity=".6"');
  for (var co = 0; co < 3; co++) g += ell(300, 186 - co * 9, 64 - co * 4, 18, "none", 0, ' stroke="' + INK + '" stroke-width="20" opacity="0"') + '<ellipse cx="' + (300) + '" cy="' + (186 - co * 9) + '" rx="' + (64 - co * 4) + '" ry="18" fill="none" stroke="#2a2016" stroke-width="20"/><ellipse cx="300" cy="' + (186 - co * 9) + '" rx="' + (64 - co * 4) + '" ry="18" fill="none" stroke="#3f8a4a" stroke-width="16"/>';
  g += solid([[156, -84], [120, -96], [112, -80], [146, -62]], "#c9a24a", 2) + solid([[124, -98], [100, -98], [98, -80], [116, -78]], "#a9822e", 2);
  if (wet > .5) { var arc = [[100, -90], [40, -120], [0, -80], [-14, -20]]; for (var k = 0; k < 26; k++) { var u = (k / 26 + now() * .8) % 1, j = Math.min(2, Math.floor(u * 3)), q = u * 3 - j, p = [lerp(arc[j][0], arc[j + 1][0], q), lerp(arc[j][1], arc[j + 1][1], q)]; g += ell(p[0] + (rnd(k) - .5) * 10, p[1] + (rnd(k + 3) - .5) * 8, 3.4, 4.6, "#8fc6e3", 1); } }
  else for (var d2 = 0; d2 < 3; d2++) { var yy = -70 + ((now() * 60 + d2 * 40) % 120); g += ell(104, yy, 3, 4.4, "#8fc6e3", 1); }
  return place(x, y, s, g);
}

// ── a dropper bottle of hair lotion (generic; amber glass, dropper cap, label) ──
function bottle(x, y, s, label) {
  var g = ell(4, 208, 70, 10, "#2a2016", 0, ' opacity=".16" filter="url(#vhsoft)"');
  g += '<path d="' + CR([[-58, 40], [-58, 196], [-50, 206], [50, 206], [58, 196], [58, 40], [40, 22], [-40, 22]], true, .5) + '" fill="url(#vhamber)" stroke="' + INK + '" stroke-width="2.4"/>';
  g += solid([[-24, -2], [24, -2], [26, 24], [-26, 24]], "#2b2b2e", 2) + solid([[-12, -84], [12, -84], [14, -4], [-14, -4]], "#efe9df", 1.8) + solid([[-20, -118], [20, -118], [22, -84], [-22, -84]], "#2b2b2e", 2);
  for (var r = 0; r < 6; r++) g += line([[-20, -112 + r * 5], [20, -112 + r * 5]], "#4a4a4e", 1);
  g += solid([[-50, 80], [50, 80], [50, 170], [-50, 170]], "#f5f1e8", 1.8) + '<rect x="-50" y="80" width="100" height="18" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<text x="0" y="130" text-anchor="middle" style="font:800 19px \'Noto Sans Arabic\';fill:#2a2016">' + (label || "مينوكسيديل") + '</text><text x="0" y="156" text-anchor="middle" style="font:800 17px \'Noto Sans\';fill:#bd552f">5%</text>';
  g += line([[-44, 48], [-44, 190]], "#fff", 5, ' opacity=".35"');
  return place(x, y, s, g);
}

// ── an aneroid blood-pressure dial with its bulb: k 0..1 needle position (0 = 40 mmHg, 1 = 300) ──
function bpDial(x, y, s, k) {
  var g = ell(6, 122, 120, 12, "#2a2016", 0, ' opacity=".15" filter="url(#vhsoft)"');
  g += line([[96, 60], [150, 120], [220, 130]], INK, 13) + line([[96, 60], [150, 120], [220, 130]], "#3b3b3f", 9);   // tube to the bulb
  g += solid([[214, 112], [250, 96], [290, 108], [300, 134], [282, 158], [244, 162], [216, 148]], "#2f2f33", 2) + line([[230, 112], [270, 104]], "#6a6a70", 3, ' opacity=".6"');
  g += '<circle cx="0" cy="0" r="112" fill="url(#vhmet)" stroke="' + INK + '" stroke-width="2.6"/>' + '<circle cx="0" cy="0" r="96" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.8"/>';
  for (var i = 0; i <= 26; i++) { var a = (-225 + i * 270 / 26) / 57.3, r0 = i % 2 ? 84 : 78; g += line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * 92, Math.sin(a) * 92]], INK, i % 2 ? 1.2 : 2.2);
    if (i % 4 === 0) g += '<text x="' + f(Math.cos(a) * 64) + '" y="' + f(Math.sin(a) * 64 + 6) + '" text-anchor="middle" style="font:700 15px \'Noto Sans\';fill:#2a2016">' + (i * 10 + 40) + '</text>'; }
  [[-225, -153, "#4f8a7a"], [-153, -90, "#e0b44a"], [-90, 45, "#c0392f"]].forEach(function (z) { var a0 = z[0] / 57.3, a1 = z[1] / 57.3; g += '<path d="M' + f(Math.cos(a0) * 94) + ' ' + f(Math.sin(a0) * 94) + ' A94 94 0 ' + (z[1] - z[0] > 180 ? 1 : 0) + ' 1 ' + f(Math.cos(a1) * 94) + ' ' + f(Math.sin(a1) * 94) + '" stroke="' + z[2] + '" stroke-width="4" fill="none" opacity=".7"/>'; });
  g += '<text x="0" y="40" text-anchor="middle" style="font:700 14px \'Noto Sans\';fill:#6d6a64">mmHg</text>';
  var na = (-225 + 270 * clamp(k)) / 57.3 + alive(3, .015, 9);
  g += '<path d="M' + f(Math.cos(na + 1.57) * 5) + ' ' + f(Math.sin(na + 1.57) * 5) + ' L' + f(Math.cos(na) * 86) + ' ' + f(Math.sin(na) * 86) + ' L' + f(Math.cos(na - 1.57) * 5) + ' ' + f(Math.sin(na - 1.57) * 5) + ' Z" fill="#c0392f" stroke="' + INK + '" stroke-width="1.2"/>' + '<circle cx="0" cy="0" r="9" fill="#3b3b3f" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-70 -50 A86 86 0 0 1 -10 -86" stroke="#fff" stroke-width="7" fill="none" opacity=".5"/>';
  return place(x, y, s, g);
}

// ── a cigarette, lit, with smoke curling up ──
function cigarette(x, y, s, rot) {
  var g = ell(10, 22, 150, 8, "#2a2016", 0, ' opacity=".14" filter="url(#vhsoft)"');
  g += solid([[-150, -12], [-60, -12], [-60, 12], [-150, 12]], "#d69a4e", 2) + solid([[-60, -12], [130, -12], [130, 12], [-60, 12]], "#f7f4ee", 2) + solid([[130, -12], [150, -10], [150, 10], [130, 12]], "#8a8580", 2);
  for (var i = 0; i < 24; i++) g += '<circle cx="' + f(-146 + rnd(i) * 82) + '" cy="' + f(-9 + rnd(i + 5) * 18) + '" r="1.6" fill="#a86a2a" opacity=".7"/>';
  g += ell(150, 0, 5, 10, "#e2652e", 1.4) + ell(150, 0, 3, 6, "#ffc06a", 0, ' opacity="' + f(.6 + .4 * Math.sin(now() * 6)) + '"');
  for (var sm = 0; sm < 3; sm++) { var ph = now() * .7 + sm * 1.3; g += line([[154, -10], [160 + 14 * Math.sin(ph), -50], [150 + 22 * Math.sin(ph + 1), -100], [166 + 16 * Math.sin(ph + 2), -150]], "#b9b4ac", 5 - sm, ' opacity="' + f(.45 - sm * .1) + '"'); }
  return place(x, y, s, g, rot);
}

// ── the scalp from above under a dermatoscope (a hair count): a round field of scalp skin with follicular units;
// n = how many hairs in the field. The rings mark the counted ones (+1).
function trichoscope(x, y, r, n, o) {
  o = o || {}; var g = "", id = "vhtr" + (++CID);
  g += '<circle cx="' + x + '" cy="' + y + '" r="' + f(r + 14) + '" fill="url(#vhmet)" stroke="' + INK + '" stroke-width="2.6"/>';
  var inner = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e9b9a3"/>';
  for (var p = 0; p < 30; p++) inner += line([[x - r + rnd(p) * 2 * r, y - r + rnd(p + 9) * 2 * r], [x - r + rnd(p) * 2 * r + 30, y - r + rnd(p + 9) * 2 * r + 8]], "#d9a08b", 1.2, ' opacity=".6"');   // skin lines
  for (var i = 0; i < n; i++) { var a = rnd(i + 11) * 6.28, d = Math.sqrt(rnd(i + 23)) * r * .92, hx = x + Math.cos(a) * d, hy = y + Math.sin(a) * d, L = 26 + rnd(i) * 30, an = -.8 + rnd(i + 2) * .5;
    inner += ell(hx, hy, 3.2, 3.2, "#9a6a54") + line([[hx, hy], [hx + Math.cos(an) * L * .5, hy + Math.sin(an) * L * .5 + 3], [hx + Math.cos(an) * L, hy + Math.sin(an) * L]], INK, 4.4) + line([[hx, hy], [hx + Math.cos(an) * L * .5, hy + Math.sin(an) * L * .5 + 3], [hx + Math.cos(an) * L, hy + Math.sin(an) * L]], HAIR, 2.8);
    if (o.mark && i % 3 === 0) inner += '<circle cx="' + f(hx) + '" cy="' + f(hy) + '" r="8" fill="none" stroke="' + ORANGE + '" stroke-width="2"/>'; }
  inner += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#vhin)"/>';
  g += '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M' + f(x - r * .7) + ' ' + f(y - r * .5) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x - r * .2) + ' ' + f(y - r * .86) + '" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>';
  return g;
}

// ── marks ──
function cross(x, y, r, col) { col = col || ORANGE; return line([[x - r, y - r], [x + r, y + r]], col, 9) + line([[x + r, y - r], [x - r, y + r]], col, 9); }
function check(x, y, r, col) { col = col || "#4f8a7a"; return line([[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .8]], col, 9); }
function arrow(pts, col, w) { col = col || ORANGE; w = w || 5; var n = pts.length, a = pts[n - 1], b = pts[n - 2], an = Math.atan2(a[1] - b[1], a[0] - b[0]);
  return line(pts, col, w) + '<path d="M' + f(a[0] + Math.cos(an) * 10) + ' ' + f(a[1] + Math.sin(an) * 10) + ' L' + f(a[0] + Math.cos(an + 2.5) * 16) + ' ' + f(a[1] + Math.sin(an + 2.5) * 16) + ' L' + f(a[0] + Math.cos(an - 2.5) * 16) + ' ' + f(a[1] + Math.sin(an - 2.5) * 16) + ' Z" fill="' + col + '"/>'; }

return { DEFS: DEFS, pill: pill, tablet: tablet, heart: heart, arteryCut: arteryCut, follicle: follicle, scalpBlock: scalpBlock, mouse: mouse, plantHose: plantHose,
  bottle: bottle, bpDial: bpDial, cigarette: cigarette, trichoscope: trichoscope, cross: cross, check: check, arrow: arrow, line: line, shape: shape, solid: solid, place: place, vessel: vessel, ell: ell,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, ART: ART, VEIN: VEIN, PILL: PILL, SKIN: SKIN, HAIR: HAIR } };
})();
