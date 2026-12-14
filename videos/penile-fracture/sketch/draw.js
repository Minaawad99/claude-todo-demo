/* «الكسر اللي مالوش عضم» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real
   shapes traced from real anatomy (refs/SOURCES.md):
     - crossSection: Gray's Anatomy fig. 1155 (transverse section): skin, dartos / areolar layer, Buck's fascia, the tunica
       albuginea round both corpora cavernosa with the septum, the sinusoid sponge, the deep (cavernosal) arteries, the
       corpus spongiosum with the urethra, the superficial and deep dorsal veins, dorsal arteries and nerves;
     - shaft: Gray's fig. 1158 (lateral view of the cavernous bodies and their arteries): corpus cavernosum above, corpus
       spongiosum below ending in the glans, the dorsal artery and vein on top with circumflex branches;
     - femur: traced from a photo of a real femur; balloon, pubic symphysis, baculum from photos / atlas plates.
   Kept medical: every view is an anatomy-atlas view (cut or skinned), never explicit.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var PF = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#e7b596", SKIND = "#c98e70", SKINL = "#f4d3bd", AREO = "#f3e2cf", AREOD = "#dcc3a6", FASC = "#efe6d8", FASCD = "#d3c4ad",
    TUN = "#f8f4ec", TUND = "#d8cdb9", TRAB0 = "#e7b9ae", TRAB1 = "#dc958c", SIN0 = "#9b4b58", SIN1 = "#b0222d", SIND = "#6a1219",
    SPG = "#eab4ab", SPGD = "#c98379", URE = "#f6e3df", VEIN = "#5b83b3", VEIND = "#35577f", ART = "#cc3b37", ARTD = "#8f1f1d",
    NERV = "#f0dc8a", NERVD = "#bfa54a", GLANS = "#e7a29a", GLANSD = "#c47b72", BRUISE = "#5d3b72", BRUISED = "#3a2148",
    BONE = "#efe3c6", BONED = "#cdb88f", BONEL = "#fbf5e6", MARROW = "#e6c98e", RUB = "#d8433b", RUBD = "#9c2621", CART = "#cfe0e6";
var DEFS = '<defs><pattern id="pfh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pfdots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="none" stroke="#b79d7f" stroke-width=".9"/><circle cx="6.5" cy="6.5" r="1.3" fill="none" stroke="#b79d7f" stroke-width=".8"/></pattern>' +
  '<radialGradient id="pfv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pfs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".24"/></radialGradient>' +
  '<radialGradient id="pfin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".32"/></radialGradient>' +
  '<linearGradient id="pfcyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".28" stop-color="#fff" stop-opacity=".08"/><stop offset=".62" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".38"/></linearGradient>' +
  '<radialGradient id="pfbruise" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#3a2148" stop-opacity=".9"/><stop offset=".55" stop-color="#5d3b72" stop-opacity=".75"/><stop offset=".85" stop-color="#8a4f6e" stop-opacity=".35"/><stop offset="1" stop-color="#c06a6a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="pfblood" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#d0333b"/><stop offset=".7" stop-color="#9c1820"/><stop offset="1" stop-color="#5e0e14"/></radialGradient>' +
  '<radialGradient id="pfrub" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".35" stop-color="#e0473d"/><stop offset=".8" stop-color="#a8261f"/><stop offset="1" stop-color="#7a1712"/></radialGradient>' +
  '<filter id="pfsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="pfsoft"><feGaussianBlur stdDeviation="4"/></filter><filter id="pfsoft2"><feGaussianBlur stdDeviation="1.4"/></filter>' +
  '<filter id="pfblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function sm(e0, e1, x) { var k = clamp((x - e0) / (e1 - e0)); return k * k * (3 - 2 * k); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(seed, amp, sp) { var t = now(); return amp * (Math.sin(t * (sp || 1.3) + seed) * .6 + Math.sin(t * (sp || 1.3) * 1.7 + seed * 2.3) * .4); }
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
function clipTo(pts, inner) { var id = "pfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "pfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pfh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'pfv') + ')" stroke="none"/>' + (id === 'pfin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#pfsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function scalePts(pts, c, k, kx) { return pts.map(function (p) { return [c[0] + (p[0] - c[0]) * (kx || k), c[1] + (p[1] - c[1]) * k]; }); }
function ell(cx, cy, rx, ry, n, rot) { var o = [], r = (rot || 0) * Math.PI / 180; for (var i = 0; i < (n || 16); i++) { var a = i / (n || 16) * 2 * Math.PI, x = Math.cos(a) * rx, y = Math.sin(a) * ry; o.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]); } return o; }
// a ragged blob (blood pool, sinusoid space)
function blob(cx, cy, r, seed, n, irr) { var o = []; n = n || 9; for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, rr = r * (1 - (irr || .35) / 2 + (irr || .35) * rnd(seed * 13 + i)); o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return o; }
function inPoly(p, poly) { var c = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }

// ══ the sinusoid sponge: trabeculae with blood spaces; e 0 = flaccid (slit-like, dark, collapsed) → 1 = erect (round, full, bright) ══
function sponge(poly, e, seed, step, fine) {
  var xs = poly.map(function (p) { return p[0]; }), ys = poly.map(function (p) { return p[1]; }),
      x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), out = "", i = 0;
  step = step || 13; var t = now();
  out += '<path d="' + CR(poly, true) + '" fill="' + (e > .5 ? TRAB1 : TRAB0) + '"/>';
  for (var y = y0 - step; y < y1 + step; y += step * .82) for (var x = x0 - step; x < x1 + step; x += step) {
    i++; var jx = x + (rnd(seed + i) - .5) * step * .8 + ((Math.round(y / step) % 2) ? step / 2 : 0), jy = y + (rnd(seed + i * 3.1) - .5) * step * .7;
    var r = step * lerp(.26, .44, e) * (.75 + .5 * rnd(seed + i * 7.7)) * (fine ? .8 : 1), flat = lerp(.38, .92, e) * (.8 + .3 * rnd(seed + i * 5.3)),
        rot = rnd(seed + i * 2.2) * 180, pts = blob(0, 0, r, seed + i, 8, .45).map(function (p) { return [p[0], p[1] * flat]; });
    var col = e > .5 ? SIN1 : SIN0, pulse = e > .5 ? 1 + .05 * Math.sin(t * 2.4 + i) : 1;
    out += G('translate(' + f(jx) + ' ' + f(jy) + ') rotate(' + f(rot) + ') scale(' + f(pulse) + ')', '<path d="' + CR(pts, true) + '" fill="' + col + '" stroke="' + SIND + '" stroke-width=".7"/>' +
      (e > .5 ? '<ellipse cx="' + f(-r * .25) + '" cy="' + f(-r * .25 * flat) + '" rx="' + f(r * .28) + '" ry="' + f(r * .16) + '" fill="#fff" opacity=".35"/>' : ''));
  }
  return clipTo(poly, out + '<path d="' + CR(poly, true) + '" fill="url(#pfin)"/>');
}

// ══ the transverse section (Gray fig. 1155), local units = image px around the centre ══
// o.e 0..1 erection · o.tear 0..1 (rupture of the tunica, ventrolateral left) · o.suture · o.hema 0..1 blood under Buck's fascia
// o.flat: no skin (just the tunica and corpora) · o.hi: highlight one part ("tun" | "cc" | "cs" | "ure" | "fas" | "ves")
var SKIN_O = [[0,-175],[68,-172],[128,-155],[178,-125],[208,-80],[218,-25],[210,35],[188,85],[148,130],[88,165],[18,182],[-52,175],[-112,150],[-167,105],[-202,55],[-215,-5],[-210,-65],[-182,-110],[-132,-145],[-72,-167]];
var FASC_O = [[0,-146],[55,-146],[110,-124],[160,-96],[184,-56],[188,-10],[180,30],[160,58],[118,76],[78,128],[38,166],[-18,170],[-66,150],[-92,98],[-130,72],[-168,50],[-184,12],[-188,-34],[-176,-80],[-140,-112],[-100,-130],[-52,-146]];
var TUN_O = [[0,-90],[30,-97],[70,-100],[120,-96],[152,-82],[166,-46],[166,-6],[154,28],[124,46],[70,52],[26,48],[0,40],[-26,48],[-70,52],[-124,46],[-154,28],[-166,-6],[-166,-46],[-152,-82],[-120,-96],[-70,-100],[-30,-97]];
var CC_L = [[-8,-84],[-36,-90],[-74,-92],[-118,-89],[-145,-76],[-157,-44],[-157,-8],[-146,22],[-120,37],[-74,42],[-30,38],[-10,26],[-6,-10],[-6,-50]];
var CS_O = ell(8, 104, 58, 52, 20);
function crossSection(x, y, s, o) {
  o = o || {}; var e = o.e || 0, tk = lerp(1, .22, e), out = "", t = now(), br = alive(1.2, .006, 1.1);
  var gs = 1 + .2 * e, sk = 1 + .13 * e;                                     // the corpora swell more than the skin
  var cc = [0, -24], skin = scalePts(SKIN_O, [0, -5], sk * (1 + br)), fas = scalePts(FASC_O, [0, -5], sk * (1 + br));
  var tun = scalePts(TUN_O, cc, gs), L = scalePts(CC_L, cc, gs), R = L.map(function (p) { return [-p[0], p[1]]; }).reverse();
  // inner sponge outline = the corpus shrunk toward its own centre by the tunica thickness (thick 2 mm → thin 0.25 mm)
  function inset(poly, cx) { var c = [cx * gs, cc[1] - 22 * gs + 22], k = 1 - (7 * tk) / 72; return scalePts(poly, c, k); }
  var Li = inset(L, -82), Ri = inset(R, 82), csO = scalePts(CS_O, [8, 104], 1 + .06 * e).map(function (p) { return [p[0], p[1] + 14 * e]; });
  if (!o.flat) {
    // skin: dermis band + the loose dartos / areolar layer (dotted, as Gray draws it)
    out += solid(skin, SKIN, 2.4, 'pfs');
    var sub = scalePts(skin, [0, -5], .955);
    out += shape(sub, AREO, 1.2) + clipTo(sub, '<rect x="-260" y="-230" width="520" height="460" fill="url(#pfdots)" opacity=".85"/>');
    // superficial dorsal vein in the areolar layer
    out += solid(ell(-4, -156 * sk, 15, 6.5, 14), VEIN, 1.6);
    // Buck's fascia: a tough band with fibres running round
    out += solid(fas, FASC, 2, 'pfs');
    var fibers = ""; for (var k = 1; k < 5; k++) fibers += '<path d="' + CR(scalePts(fas, [0, 0], 1 - k * .016), true) + '" fill="none" stroke="' + FASCD + '" stroke-width=".9" opacity=".8"/>';
    out += clipTo(fas, fibers);
    // under the fascia, on top: deep dorsal vein (in the groove), dorsal arteries, dorsal nerves
    var vy = -116 * lerp(1, 1.06, e);
    out += solid(ell(0, vy, 18, 9, 16), VEIN, 1.8) + '<ellipse cx="0" cy="' + f(vy) + '" rx="8" ry="3" fill="' + VEIND + '"/>';
    [-1, 1].forEach(function (sd) {
      var ax = 34 * sd, ay = vy - 2 * sd; out += solid(ell(ax, ay, 9, 9, 12), ART, 1.6) + '<circle cx="' + ax + '" cy="' + f(ay) + '" r="3.3" fill="' + ARTD + '"/>';
      out += solid(ell(58 * sd, vy - 6, 6, 6, 10), NERV, 1.3) + '<circle cx="' + 58 * sd + '" cy="' + f(vy - 6) + '" r="2" fill="' + NERVD + '"/>';
    });
    // blood leaking under Buck's fascia (the hematoma stays inside it)
    if (o.hema) { var hk = clamp(o.hema); out += clipTo(fas, '<g filter="url(#pfsoft)" opacity="' + f(.85 * hk) + '">' + '<path d="' + CR(blob(-150, 42, 30 + 70 * hk, 5, 12, .4), true) + '" fill="' + SIND + '"/></g>'); }
  }
  // the tunica albuginea round both corpora (+ septum); its thickness is the gap to the sponge
  out += solid(tun, TUN, 2.4, 'pfs');
  var rings = ""; for (var k2 = 1; k2 < 4; k2++) rings += '<path d="' + CR(scalePts(tun, cc, 1 - k2 * .02 * tk), true) + '" fill="none" stroke="' + TUND + '" stroke-width=".9"/>';
  out += clipTo(tun, rings);
  // the two corpora cavernosa: sponge with blood spaces, the deep artery in the middle of each
  [[Li, -82, 11], [Ri, 82, 23]].forEach(function (q, j) {
    out += sponge(q[0], e, q[2], 15);
    out += '<path d="' + CR(q[0], true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    var axx = q[1] * gs * .92, ayy = -20 * gs; out += solid(ell(axx, ayy, 8 + 2 * e, 8 + 2 * e, 12), ART, 1.5) + '<circle cx="' + f(axx) + '" cy="' + f(ayy) + '" r="' + f(3 + 1.5 * e) + '" fill="' + ARTD + '"/>';
  });
  // septum pectiniforme: comb-like gaps in the middle wall
  for (var c2 = 0; c2 < 6; c2++) { var sy = lerp(-70, 20, c2 / 5) * gs; out += '<path d="M-3 ' + f(sy) + ' L3 ' + f(sy + 4) + '" stroke="' + TUND + '" stroke-width="1.2"/>'; }
  // corpus spongiosum with the urethra
  out += solid(csO, TUN, 2, 'pfs');
  var csi = scalePts(csO, [8, 104 + 14 * e], .9); out += sponge(csi, e * .45, 41, 10, true) + '<path d="' + CR(csi, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.3"/>';
  var uy = 108 + 14 * e, ure = [[-18, uy - 2], [0, uy - 6], [20, uy - 3], [26, uy + 2], [16, uy + 5], [0, uy + 3], [-14, uy + 5], [-22, uy + 2]];
  out += shape(ure, URE, 1.6) + line([[-14, uy + 1], [0, uy - 1], [16, uy + 1]], "#c48b87", 1);
  // the tear: a ragged gap through the tunica, blood pushing out of the sponge
  if (o.tear) {
    var k3 = clamp(o.tear), a0 = Math.PI * .83, cx = -152 * gs, cy = 22 * gs, gap = 3 + 16 * k3;
    var rag = [[cx - gap, cy - 26], [cx - gap * .4, cy - 12], [cx - gap * .9, cy], [cx - gap * .3, cy + 14], [cx - gap, cy + 26], [cx + gap * .7 + 14, cy + 20], [cx + gap + 12, cy + 4], [cx + gap * .5 + 14, cy - 14], [cx + gap + 10, cy - 24]];
    out += G('rotate(-38 ' + f(cx) + ' ' + f(cy) + ')', shape(rag, "url(#pfblood)", 1.8));
    if (!o.suture) for (var d2 = 0; d2 < 7; d2++) { var dd = 18 + 55 * k3 * rnd(d2 + 3), aa = a0 + (rnd(d2 * 2.7) - .5) * 1.1; out += '<path d="' + CR(blob(cx + Math.cos(aa) * dd, cy + Math.sin(aa) * dd + 10, 3 + 6 * rnd(d2), d2, 7, .4), true) + '" fill="' + SIN1 + '" stroke="' + SIND + '" stroke-width=".8" opacity="' + f(k3) + '"/>'; }
  }
  if (o.suture) {
    var sx = -152 * gs, syy = 22 * gs; out += G('rotate(-38 ' + f(sx) + ' ' + f(syy) + ')', [-18, -6, 6, 18].map(function (q) { return '<path d="M' + f(sx - 12) + ' ' + f(syy + q) + ' L' + f(sx + 14) + ' ' + f(syy + q - 3) + '" stroke="#2c3e6b" stroke-width="2.4" stroke-linecap="round"/><circle cx="' + f(sx + 14) + '" cy="' + f(syy + q - 3) + '" r="2" fill="#2c3e6b"/>'; }).join(""));
  }
  return place(x, y, s, out);
}

// ══ the shaft from the side, anatomy-atlas style (Gray fig. 1158) ══
// a centreline from the base (0,0) along +x; o.bend (deg) concentrated round o.at (u); o.e erection (thickness);
// o.tear 0..1 a transverse rupture of the corpus on the bend; o.swell 0..1 + o.bruise: the "eggplant" (skin over, purple, swollen)
function shaftFrame(o) {
  var L = o.len || 430, at = o.at || 220, bend = (o.bend || 0) * Math.PI / 180, w = o.bw || 60, pts = [], a = (o.a0 || 0) * Math.PI / 180, x = 0, y = 0, du = 4;
  for (var u = 0; u <= L + 60; u += du) { pts.push([x, y, a]); var k = sm(at - w, at + w, u + du) - sm(at - w, at + w, u); a += bend * k; x += Math.cos(a) * du; y += Math.sin(a) * du; }
  return function (u, v) { var i = Math.max(0, Math.min(pts.length - 1, Math.round(u / du))), p = pts[i]; return [p[0] - Math.sin(p[2]) * v, p[1] + Math.cos(p[2]) * v]; };
}
function band(P, u0, u1, vTop, vBot, n) {   // vTop / vBot are functions of u
  var top = [], bot = [], i; n = n || 24;
  for (i = 0; i <= n; i++) { var u = lerp(u0, u1, i / n); top.push(P(u, vTop(u))); bot.push(P(u, vBot(u))); }
  return top.concat(bot.reverse());
}
function shaft(x, y, s, o) {
  o = o || {}; var e = o.e == null ? 1 : o.e, sw = o.swell || 0, P = shaftFrame(o), out = "", t = now(), L = o.len || 430, br = 1 + alive(2.1, .01, 1.4);
  var th = lerp(.72, 1, e) * (1 + .35 * sw) * br;
  var ccT = function (u) { return -60 * th * (1 - .06 * u / L); }, ccB = function () { return 18 * th; },
      csT = function () { return 12 * th; }, csB = function (u) { return 50 * th * (1 - .05 * u / L); };
  var gU = L - 60;   // where the glans starts
  // corpus spongiosum (under), then corpus cavernosum (over it)
  var cs = band(P, 0, gU + 8, csT, csB); out += solid(cs, SPG, 2, 'pfs') + '<path d="' + CR(cs, true) + '" fill="url(#pfcyl)" opacity=".5"/>';
  var cc = band(P, 0, gU + 18, ccT, ccB); out += solid(cc, TUN, 2.2, 'pfs');
  var stip = ""; for (var sp = 0; sp < 160; sp++) { var su = rnd(sp) * gU, sv = lerp(-50, 14, rnd(sp * 1.7)) * th, sq = P(su, sv); stip += '<circle cx="' + f(sq[0]) + '" cy="' + f(sq[1]) + '" r="' + f(.8 + rnd(sp * 3) * (sv > -10 * th ? 1.6 : .7)) + '" fill="#a89a86" opacity="' + f(sv > -10 * th ? .55 : .25) + '"/>'; }
  out += clipTo(cc, stip);
  // the tunica's sheen and fibres along the body, a hatched shade band along the ventral side
  var fib = ""; for (var k = 1; k < 6; k++) { var fv = lerp(-40, 8, k / 6) * th, fl = []; for (var i = 0; i <= 20; i++) fl.push(P(lerp(8, gU, i / 20), fv)); fib += line(fl, TUND, 1, ' opacity=".9"'); }
  var sh = []; for (var i2 = 0; i2 <= 20; i2++) sh.push(P(lerp(6, gU, i2 / 20), 8 * th));
  out += clipTo(cc, fib + hatchBand(sh, 12 * th, .8) + line(band(P, 10, gU, function () { return -36 * th; }, function () { return -36 * th; }, 10).slice(0, 11), "#fff", 7 * th, ' opacity=".55"'));
  // the dorsal vessels on top: deep dorsal vein (blue) and the dorsal artery (red, wavy) with circumflex branches round the sides
  var vein = [], art = []; for (var j = 0; j <= 30; j++) { var u = lerp(0, gU + 10, j / 30); vein.push(P(u, ccT(u) - 3)); art.push(P(u, ccT(u) + 4 + 2.5 * Math.sin(u / 14))); }
  out += line(vein, VEIND, 7.5 * th) + line(vein, VEIN, 5 * th) + line(art, ARTD, 4 * th) + line(art, ART, 2.6 * th);
  for (var b = 0; b < 7; b++) { var ub = 40 + b * (gU - 60) / 6, br2 = []; for (var q = 0; q <= 6; q++) { var vv = lerp(ccT(ub) + 4, 12 * th, q / 6); br2.push(P(ub + 10 * Math.sin(q * .9 + b) + q * 3, vv)); } out += line(br2, ARTD, 2.6 * th) + line(br2, ART, 1.5 * th); }
  // the glans: cap with a flared corona, the meatus at the tip, fine vessels
  var gl = [[0, -50], [28, -53], [62, -44], [88, -24], [99, 0], [96, 20], [82, 34], [48, 46], [12, 48], [-2, 44], [4, 0]].map(function (p) { return P(gU + p[0] * 1.15 * (1 + .1 * sw), p[1] * th * 1.25 + 2 * th); });
  out += solid(gl, GLANS, 2.2, 'pfv');
  var gv = ""; for (var g = 0; g < 6; g++) { var gpts = []; for (var q2 = 0; q2 < 4; q2++) gpts.push(P(gU + 16 + g * 12 + q2 * 6 * rnd(g + q2), lerp(-36, 34, (g * 4 + q2) % 9 / 9) * th)); gv += line(gpts, "#c0645c", 1, ' opacity=".6"'); }
  out += clipTo(gl, gv) + line([P(gU + 2, -58 * th), P(gU + 6, 0), P(gU + 2, 56 * th)], GLANSD, 2.4) + line([P(gU + 110, 12 * th), P(gU + 106, 24 * th)], INK, 2);
  // the base: a cut face showing the inside (two corpora + spongiosum), so it reads as an atlas piece
  var c0 = P(0, -16 * th), ang0 = Math.atan2(P(1, 0)[1] - P(0, 0)[1], P(1, 0)[0] - P(0, 0)[0]) * 180 / Math.PI;
  out += G('translate(' + f(c0[0]) + ' ' + f(c0[1] + 10 * th) + ') rotate(' + f(ang0) + ')', solid(ell(0, -10 * th, 12, 36 * th, 16), TUN, 1.8) + '<ellipse cx="0" cy="' + f(-12 * th) + '" rx="8" ry="' + f(30 * th) + '" fill="' + (e > .5 ? SIN1 : SIN0) + '" opacity=".85"/>' + solid(ell(0, 33 * th, 9, 14 * th, 12), SPG, 1.6));
  // the rupture: a transverse tear on the ventral-lateral side at the bend, the sponge showing, blood jetting out
  if (o.tear) {
    var k4 = clamp(o.tear), at = o.at || 260, tp = [];
    var rag = [[-6, -8], [-2, -18], [-9, -28], [-3, -36], [4, -30], [10, -22], [6, -12], [12, -2], [8, 8], [0, 12], [-8, 4]];
    tp = rag.map(function (p) { return P(at + p[0] * (.4 + k4), (p[1] * (.5 + .6 * k4) + 2) * th); });
    out += shape(tp, "url(#pfblood)", 2) + clipTo(tp, sponge(tp, 1, 77, 7, true));
    for (var d3 = 0; d3 < 9; d3++) { var dd = 18 + 70 * k4 * (.4 + .6 * rnd(d3 + 9)), vv2 = (6 + 40 * rnd(d3 * 1.9)) * th, q3 = P(at + (rnd(d3 * 3.3) - .5) * 50 * k4, vv2 + dd * .55); out += '<path d="' + CR(blob(q3[0], q3[1], 3 + 6 * rnd(d3 + 1), d3, 7, .4), true) + '" fill="' + SIN1 + '" stroke="' + SIND + '" stroke-width=".8" opacity="' + f(k4 * .95) + '"/>'; }
    out += G('', '<path d="' + CR(blob(P(at + 10, 46 * th)[0], P(at + 10, 46 * th)[1], 24 + 40 * k4, 21, 12, .5), true) + '" fill="' + SIND + '" opacity="' + f(.55 * k4) + '" filter="url(#pfsoft)"/>');
  }
  // the "eggplant": skin over the whole shaft, swollen and purple with blood under it, deviated away from the tear
  if (o.bruise) {
    var bk = clamp(o.bruise), sk = band(P, -10, gU + 4, function (u) { return ccT(u) - 9; }, function (u) { return csB(u) + 9; });
    var skinPath = '<path d="' + CR(sk, true) + '"';
    out += skinPath + ' fill="' + SKIN + '"/>' + clipTo(sk, '<path d="' + CR(band(P, 30, gU - 6, function (u) { return ccT(u) - 30; }, function (u) { return csB(u) + 30; }), true) + '" fill="url(#pfbruise)" opacity="' + f(bk) + '"/>' +
      '<path d="' + CR(blob(P(gU * .55, 30 * th)[0], P(gU * .55, 30 * th)[1], 70, 4, 12, .5), true) + '" fill="' + BRUISED + '" opacity="' + f(.5 * bk) + '" filter="url(#pfsoft)"/>') +
      vol(sk, 'pfv') + skinPath + ' fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    // stretched shiny skin
    var shn = []; for (var z = 0; z <= 10; z++) shn.push(P(lerp(40, gU - 30, z / 10), ccT(lerp(40, gU - 30, z / 10)) + 4));
    out += line(shn, "#fff", 5, ' opacity=".35"') + solid(gl, GLANS, 2.2, 'pfv') + line([P(gU + 96, 8 * th), P(gU + 92, 18 * th)], INK, 2);
  }
  return place(x, y, s, out);
}

// ══ the femur, traced from a photo; o.crack 0..1 opens a fracture across the shaft ══
var FEMUR = [[-212,-153],[-221,-136],[-233,-120],[-254,-119],[-274,-121],[-292,-110],[-300,-91],[-297,-70],[-283,-54],[-263,-48],[-243,-55],[-229,-70],[-208,-73],[-188,-66],[-173,-54],[-153,-60],[-133,-54],[-114,-46],[-95,-38],[-76,-30],[-58,-20],[-40,-10],[-21,-1],[-3,8],[16,17],[34,26],[53,36],[71,45],[90,55],[108,64],[127,74],[145,82],[164,92],[181,104],[198,117],[208,136],[226,147],[245,153],[263,145],[269,126],[272,105],[290,95],[300,76],[292,60],[276,48],[256,41],[236,46],[215,44],[194,40],[174,34],[154,27],[135,21],[116,13],[97,5],[78,-3],[59,-11],[40,-20],[21,-29],[3,-38],[-16,-46],[-35,-55],[-53,-64],[-72,-74],[-90,-83],[-109,-92],[-127,-102],[-144,-114],[-158,-130],[-170,-144],[-190,-152]];
function femur(x, y, s, o) {
  o = o || {}; var k = clamp(o.crack || 0), out = "";
  var tex = ""; for (var i = 0; i < 26; i++) { var px = -260 + rnd(i) * 520, py = px * .5 - 40 + rnd(i * 3.3) * 80; tex += '<path d="M' + f(px) + ' ' + f(py) + ' l' + f(14 + rnd(i * 2) * 30) + ' ' + f(7 + rnd(i * 5) * 12) + '" stroke="' + BONED + '" stroke-width="1.3" opacity=".75"/>'; }
  var sh = [[-150, -50], [-60, -14], [40, 34], [150, 86], [200, 120]];
  function whole() { return solid(FEMUR, BONE, 2.4, 'pfs') + clipTo(FEMUR, tex + hatchBand(sh, 20, .75) + '<path d="M-180 -120 C-80 -76 60 -8 190 58" stroke="#fff" stroke-width="8" opacity=".5" fill="none" stroke-linecap="round"/>'); }
  if (!k) return place(x, y, s, whole());
  // a ragged oblique break through the mid-shaft (x ≈ 0): two halves pulled apart and turned a little
  var jag = [[-40, -90], [-14, -44], [-24, -30], [-4, -16], [-12, -2], [8, 10], [2, 22], [20, 34], [30, 90]];
  var dA = "M-400 -400 L" + jag.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L-400 400 Z", dB = "M400 -400 L" + jag.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L400 400 Z";
  out += G('translate(' + f(-10 * k) + ' ' + f(-6 * k) + ') rotate(' + f(-3 * k) + ')', clipD(dA, whole() + line(jag, MARROW, 9) + line(jag, INK, 2)));
  out += G('translate(' + f(10 * k) + ' ' + f(8 * k) + ') rotate(' + f(4 * k) + ')', clipD(dB, whole() + line(jag, MARROW, 9) + line(jag, INK, 2)));
  out += '<g opacity="' + f(k) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"><path d="M-46 -64 l-22 -20"/><path d="M-30 -84 l-6 -28"/><path d="M38 44 l24 14"/><path d="M28 62 l10 26"/></g>';
  return place(x, y, s, out);
}

// ══ the balloon (analogy): o.k 0 = slack (thick wall) → 1 = blown up (thin wall); o.cut shows the wall thickness in a cut ══
function balloon(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, t = now(), out = "", sc = lerp(.42, 1, k), wob = alive(3.3, 2, 1.2);
  var B = [[0, -150], [62, -138], [104, -100], [118, -40], [104, 30], [64, 92], [22, 128], [0, 140], [-22, 128], [-64, 92], [-104, 30], [-118, -40], [-104, -100], [-62, -138]].map(function (p) { return [p[0] * sc, p[1] * sc + wob]; });
  if (k < .5) B = B.map(function (p, i) { return [p[0] * (1 + .08 * Math.sin(i * 2.1)), p[1] * (1 + .05 * Math.cos(i * 1.7))]; });   // wrinkles when slack
  var knotY = 140 * sc + wob;
  out += '<path d="M0 ' + f(knotY + 12) + ' C14 ' + f(knotY + 60) + ' -16 ' + f(knotY + 100) + ' 6 ' + f(knotY + 160) + '" stroke="#6d6a64" stroke-width="2" fill="none"/>';
  out += shape(B, k > .5 ? "url(#pfrub)" : RUB, lerp(2.2, 2, k));
  out += vol(B, 'pfv') + '<ellipse cx="' + f(-44 * sc) + '" cy="' + f(-80 * sc + wob) + '" rx="' + f(20 * sc) + '" ry="' + f(34 * sc) + '" transform="rotate(25 ' + f(-44 * sc) + ' ' + f(-80 * sc + wob) + ')" fill="#fff" opacity="' + f(lerp(.15, .5, k)) + '"/>';
  if (k < .5) for (var i = 0; i < 5; i++) out += line([[-40 * sc + i * 18 * sc, -60 * sc], [-30 * sc + i * 18 * sc, 0], [-38 * sc + i * 18 * sc, 50 * sc]], RUBD, 1.4, ' opacity=".6"');
  out += solid([[-12, knotY - 2], [12, knotY - 2], [8, knotY + 14], [-8, knotY + 14]], RUBD, 1.6);
  // the wall in a cut (a window on the right side): a band as thick as the rubber
  if (o.cut) {
    var wall = lerp(14, 2.4, k), cx = -70, cy = knotY + 140;
    out += '<g><circle cx="' + f(cx + 70) + '" cy="' + f(cy - 70) + '" r="52" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      clipD('M' + f(cx + 18) + ' ' + f(cy - 70) + ' a52 52 0 1 0 104 0 a52 52 0 1 0 -104 0', '<rect x="' + f(cx + 18) + '" y="' + f(cy - 122) + '" width="104" height="104" fill="#f6e9e6"/><rect x="' + f(cx + 62) + '" y="' + f(cy - 122) + '" width="' + f(wall * 2.2) + '" height="104" fill="url(#pfrub)" stroke="' + INK + '" stroke-width="1.4"/>') +
      line([[0, knotY - 40 * sc], [cx + 70, cy - 122]], INK, 1.5, ' stroke-dasharray="4 4"') + '</g>';
  }
  return place(x, y, s, out);
}

// ══ a pressure gauge (dial, needle, red zone) ══
function gauge(x, y, s, o) {
  o = o || {}; var k = clamp(o.k || 0), out = "", a = lerp(-120, 120, k) + alive(5, 2.5 * k, 9);
  out += solid(ell(0, 0, 70, 70, 24), "#e9eef0", 2.6, 'pfs') + '<circle r="58" fill="#fbfaf6" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<path d="' + arc(48, 60, 160) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none"/>';
  for (var i = 0; i <= 10; i++) { var aa = (lerp(-120, 120, i / 10) - 90) * Math.PI / 180; out += '<path d="M' + f(Math.cos(aa) * 46) + ' ' + f(Math.sin(aa) * 46) + ' L' + f(Math.cos(aa) * 56) + ' ' + f(Math.sin(aa) * 56) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.4 : 2.6) + '"/>'; }
  out += G('rotate(' + f(a) + ')', '<path d="M-4 6 L0 -50 L4 6 Z" fill="' + RUBD + '" stroke="' + INK + '" stroke-width="1.2"/>') + solid(ell(0, 0, 8, 8, 10), "#5a5f63", 1.4);
  function arc(r, a0, a1) { var p0 = [Math.cos((a0 - 90) * Math.PI / 180) * r, Math.sin((a0 - 90) * Math.PI / 180) * r], p1 = [Math.cos((a1 - 90) * Math.PI / 180) * r, Math.sin((a1 - 90) * Math.PI / 180) * r]; return "M" + f(p0[0]) + " " + f(p0[1]) + " A" + r + " " + r + " 0 0 1 " + f(p1[0]) + " " + f(p1[1]); }
  return place(x, y, s, out);
}

// ══ the pubic bone in sagittal section (the symphysis): cortical rim, spongy bone, cartilage disc ══
function pubis(x, y, s, o) {
  var out = "", P = [[-40, -86], [-8, -96], [26, -84], [44, -50], [48, -6], [40, 40], [18, 78], [-10, 92], [-38, 76], [-52, 34], [-56, -16], [-54, -58]];
  out += solid(P, BONE, 2.6, 'pfs');
  var inner = scalePts(P, [-4, -2], .8);
  var tr = ""; for (var i = 0; i < 70; i++) { var px = -50 + rnd(i) * 100, py = -90 + rnd(i * 2.9) * 180; tr += '<path d="' + CR(blob(px, py, 4 + 3 * rnd(i * 4), i, 6, .5), true) + '" fill="' + MARROW + '" stroke="' + BONED + '" stroke-width=".8"/>'; }
  out += clipTo(inner, '<path d="' + CR(inner, true) + '" fill="' + BONEL + '"/>' + tr) + '<path d="' + CR(inner, true) + '" fill="none" stroke="' + BONED + '" stroke-width="1.4"/>';
  out += hatchBand([[36, -60], [44, -4], [36, 44], [14, 80]], 12, .7);
  return place(x, y, s, out);
}

// ══ the baculum (the penis bone of dogs and chimps): the dog's, long with the urethral groove underneath; the chimp's, tiny ══
function baculum(x, y, s, o) {
  o = o || {}; var out = "";
  var B = [[-190, -18], [-150, -26], [-80, -24], [0, -20], [80, -15], [140, -10], [178, -6], [196, -2], [200, 3], [190, 8], [150, 10], [80, 14], [0, 20], [-80, 24], [-150, 28], [-188, 22], [-200, 4]];
  out += solid(B, BONE, 2.4, 'pfs');
  // the groove for the urethra along the underside (proximal two thirds), seen as a shaded channel
  out += clipTo(B, line([[-185, 14], [-100, 16], [-10, 12], [70, 8], [110, 6]], BONED, 9) + line([[-185, 12], [-100, 14], [-10, 10], [70, 6]], "#b49c70", 3) + hatchBand([[-190, 20], [0, 18], [180, 8]], 10, .6));
  // spongy base, the cartilage tip
  for (var i = 0; i < 10; i++) out += '<circle cx="' + f(-185 + rnd(i) * 30) + '" cy="' + f(-14 + rnd(i * 3) * 28) + '" r="' + f(1.5 + rnd(i * 5) * 2.5) + '" fill="' + BONED + '"/>';
  out += solid([[194, -3], [214, -2], [226, 2], [214, 7], [196, 8]], CART, 1.6);
  out += line([[-160, -14], [0, -12], [150, -4]], "#fff", 4, ' opacity=".5"');
  return place(x, y, s, out);
}

// ══ a bed in profile, to the person kit's scale (H = 400 at s = 1): mattress, sheet, pillow, frame ══
function bed(x, y, s, o) {
  o = o || {}; var out = "", W = o.w || 500;
  out += solid([[-W / 2, 0], [W / 2, 0], [W / 2, 18], [-W / 2, 18]], "#8a6a4a", 2) + solid([[-W / 2 - 14, -120], [-W / 2, -120], [-W / 2, 70], [-W / 2 - 14, 70]], "#7a5a3c", 2);
  out += solid([[W / 2 - 14, -40], [W / 2, -40], [W / 2, 70], [W / 2 - 14, 70]], "#7a5a3c", 2);
  out += solid([[-W / 2, -56], [W / 2 - 4, -56], [W / 2, -40], [W / 2, 0], [-W / 2, 0]], "#f1ede4", 2, 'pfs') + line([[-W / 2 + 10, -30], [W / 2 - 10, -30]], "#d6cfbf", 2);
  out += solid([[-W / 2 + 10, -86], [-W / 2 + 96, -92], [-W / 2 + 112, -70], [-W / 2 + 96, -56], [-W / 2 + 14, -56]], "#fbf9f3", 2, 'pfs');
  return place(x, y, s, out);
}

return { DEFS: DEFS, crossSection: crossSection, shaft: shaft, femur: femur, balloon: balloon, gauge: gauge, pubis: pubis, baculum: baculum, bed: bed,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, ell: ell, blob: blob,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, ART: ART, VEIN: VEIN, BRUISE: BRUISE, SIN1: SIN1 } };
})();
