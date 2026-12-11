/* «الصدر اللي مش زي بعض» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light
   top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes traced from
   reference pictures (refs/SOURCES.md):
   - the breast in sagittal section, traced from Patrick J. Lynch's «Breast anatomy normal scheme» (skin, areola, subcutaneous
     fat lobules, Cooper's ligaments, glandular lobes, lactiferous ducts and sinuses, retromammary fat, pectoralis major,
     intercostal muscles, rib sections with spongy bone, vessels);
   - the rib cage from Gray's Anatomy fig. 112, the pectoralis major from «Pectoralis major.png»;
   - the tree's leaves from a photo of Quercus robur; the orange peel from «Orange-Fruit-Pieces.jpg»;
   - estradiol from its structural formula.
   Every drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var BA = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", ROSE = "#b8545c";
var SKIN = "#efc3a6", SKIND = "#d49f80", SKINL = "#f7dcc8", FAT = "#f2c14e", FATD = "#d9962a", FATL = "#fbe08a",
    GLAND = "#b59a9a", GLANDD = "#8a6f73", GLANDL = "#d8c4c2", STROMA = "#f3e7a8", DUCT = "#9a6a5e", AREOLA = "#a8704f",
    MUS = "#c9584a", MUSD = "#9c3a30", MUSL = "#e48a7a", BONE = "#e6dcaa", BONED = "#b9a86a", MARROW = "#9a8a5a",
    ART = "#b8312c", VEIN = "#4f63a8", MILK = "#fbf6ea", WATER = "#7fb3d8", LEAF = "#5f7d3a", LEAFD = "#3e5a24", LEAFL = "#8fae5a",
    BARK = "#7a5a3a", BARKD = "#553c24", ORG = "#f39a1e", ORGD = "#c9700c", ORGL = "#ffc35a";
var DEFS = '<defs><pattern id="bah" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".3"/></pattern>' +
  '<radialGradient id="bav" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></radialGradient>' +
  '<radialGradient id="bas" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="bafat" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff4b8"/><stop offset=".35" stop-color="#f6cf5a"/><stop offset=".85" stop-color="#e3a232"/><stop offset="1" stop-color="#c47d1c"/></radialGradient>' +
  '<radialGradient id="baacin" cx=".38" cy=".33" r=".7"><stop offset="0" stop-color="#efe2df"/><stop offset=".5" stop-color="#b59a9a"/><stop offset="1" stop-color="#6f565a"/></radialGradient>' +
  '<radialGradient id="bamilk" cx=".38" cy=".33" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4ecdc"/><stop offset="1" stop-color="#bda98e"/></radialGradient>' +
  '<radialGradient id="babone" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f6f0cf"/><stop offset=".7" stop-color="#e0d39a"/><stop offset="1" stop-color="#b3a263"/></radialGradient>' +
  '<radialGradient id="baorg" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#f7a12a"/><stop offset="1" stop-color="#c2620a"/></radialGradient>' +
  '<radialGradient id="balump" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#e9d2c8"/><stop offset=".6" stop-color="#b98478"/><stop offset="1" stop-color="#7a4a44"/></radialGradient>' +
  '<linearGradient id="bamus" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e07a68"/><stop offset=".5" stop-color="#c9584a"/><stop offset="1" stop-color="#9c3a30"/></linearGradient>' +
  '<linearGradient id="badrop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8ecf8"/><stop offset=".6" stop-color="#7fb3d8"/><stop offset="1" stop-color="#3f7fae"/></linearGradient>' +
  '<filter id="basol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".4"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="basoft"><feGaussianBlur stdDeviation="4"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(seed, amp, sp) { return Math.sin(now() * (sp || 1.6) + seed) * (amp || 1); }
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
function clipTo(pts, inner) { var id = "bac" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bah)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bav') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#basol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function blob(cx, cy, r, seed, n, rough) { var p = [], k; n = n || 9; for (k = 0; k < n; k++) { var a = k / n * 6.2832, rr = r * (1 + (rnd(seed * 13 + k) - .5) * (rough || .35)); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .92]); } return p; }
function ell(cx, cy, rx, ry, rot, n) { var p = [], k, c = Math.cos(rot || 0), s = Math.sin(rot || 0); n = n || 16; for (k = 0; k < n; k++) { var a = k / n * 6.2832, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
function inPoly(p, poly) { var c = false, i, j; for (i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
function shiftPts(pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
// grow a polygon about a point (chest-wall anchor) — the bigger side
function growPts(pts, ax, ay, k) { return pts.map(function (p) { return [ax + (p[0] - ax) * k, ay + (p[1] - ay) * k]; }); }

/* ── 1. the breast in sagittal section (traced on a 896×1036 grid of Lynch's plate; the woman faces left) ──
   o: {grow: size factor of the breast (1), lob: amount of glandular tissue (1), fat: amount of fat (1), milk: 0..1 lobules
       full of milk, fluid: 0..1 water in the stroma, lump: 0..1, labels: false, cut: true (show inside) } */
var SKIN_OUT = [[440, 0], [400, 60], [350, 140], [300, 215], [250, 280], [200, 340], [150, 400], [105, 460], [75, 510], [60, 548], [52, 575], [58, 602], [76, 640], [90, 700], [110, 760], [140, 820], [185, 870], [240, 905], [310, 926], [400, 936], [470, 934], [520, 922], [548, 900]];
var PEC_F = [[700, 0], [660, 150], [625, 300], [605, 450], [595, 600], [590, 750], [585, 900], [580, 1036]],
    PEC_B = [[760, 0], [720, 150], [690, 300], [660, 450], [640, 600], [625, 750], [615, 900], [610, 1036]],
    WALL_B = [[830, 0], [790, 150], [755, 300], [720, 450], [692, 600], [672, 750], [660, 900], [655, 1036]];
var GLAND_P = [[70, 572], [130, 520], [200, 470], [250, 420], [320, 345], [400, 312], [480, 300], [552, 312], [582, 362], [584, 452], [578, 560], [568, 680], [552, 760], [500, 800], [420, 812], [330, 792], [240, 752], [170, 694], [110, 632]];
var RIBS = [[858, 22, -.18], [786, 192, -.22], [742, 372, -.26], [688, 582, -.22], [652, 812, -.12], [644, 1012, -.06]];
function sagittal(o) {
  o = o || {}; var g = o.grow || 1, lob = o.lob == null ? 1 : o.lob, fatk = o.fat == null ? 1 : o.fat, milk = clamp(o.milk || 0), fl = clamp(o.fluid || 0);
  var br = .5 + .5 * alive(.3, 1, 1.3), AX = 590, AY = 620; // breathing; the anchor on the chest wall
  var skin = growPts(SKIN_OUT, AX, AY, g), gland = growPts(GLAND_P, AX, AY, g * (0.9 + .1 * lob));
  var out = "";
  // the body behind (trunk below the fold, back tissue), skin colour, solid
  var body = [[440, 0], [1100, 0], [1100, 1036], [480, 1036], [470, 990], [490, 952], [skin[skin.length - 1][0], skin[skin.length - 1][1]]].concat(skin.slice().reverse().slice(0, 1));
  out += solid([[skin[0][0], 0], [1100, 0], [1100, 1036], [478, 1036], [470, 985], [500, 948], [548, 905], [590, 880], [590, 200]], SKIN, 0, 'bas');
  // the deep layers: ribs/intercostals (WALL_B → right edge), pectoralis major (PEC_F → PEC_B), the second muscle band
  var wall = PEC_B.concat([[1100, 1036], [1100, 0]]);
  out += shape(PEC_B.concat(WALL_B.slice().reverse()), MUSD, 0) + vol(PEC_B.concat(WALL_B.slice().reverse()), 'bas');
  out += shape(WALL_B.concat([[1100, 1036], [1100, 0]]), "#e9c1a5", 0) + vol(WALL_B.concat([[1100, 1036], [1100, 0]]), 'bas');
  // muscle fibres in the deep band
  var i, k;
  for (i = 0; i < 26; i++) { var yy = i * 40 + 10; out += line([[lerp(PEC_B[0][0], 610, yy / 1036) + 6, yy], [lerp(WALL_B[0][0], 655, yy / 1036) - 6, yy + 26]], "#7c2a22", 1.4, ' opacity=".5"'); }
  // ribs: oval sections, cortex + spongy marrow
  RIBS.forEach(function (r, j) {
    var o1 = ell(r[0], r[1], 30, 66, r[2], 18), o2 = ell(r[0], r[1], 22, 56, r[2], 18);
    out += solid(o1, BONE, 2.2, 'babone') + shape(o2, "#d8cc8e", 1);
    for (k = 0; k < 22; k++) { var a = rnd(j * 40 + k) * 6.28, rr = Math.sqrt(rnd(j * 40 + k + 7)) * .8; var cx = r[0] + Math.cos(a) * 18 * rr, cy = r[1] + Math.sin(a) * 48 * rr;
      out += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(2 + rnd(k + j) * 3) + '" ry="' + f(2 + rnd(k * 3 + j) * 4) + '" fill="' + MARROW + '" opacity=".75"/>'; }
  });
  // pectoralis major: red band with fibre bundles and white fascia lines
  var pec = PEC_F.concat(PEC_B.slice().reverse());
  out += shape(pec, "url(#bamus)", 0) + vol(pec, 'bas');
  out += clipTo(pec, (function () { var s = ""; for (i = 0; i < 40; i++) { var y0 = i * 27; s += line([[560, y0], [700, y0 + 34], [790, y0 + 40]], "#fbd6cc", 1.3, ' opacity=".55"'); s += line([[560, y0 + 12], [790, y0 + 52]], "#7c2a22", 1, ' opacity=".45"'); } return s; })());
  out += line(PEC_F, INK, 2.2) + line(PEC_B, INK, 1.8) + line(WALL_B, INK, 1.8);
  // the breast: skin → fat → gland
  var inner = growPts(SKIN_OUT, AX, AY, g * .975).map(function (p) { return [p[0] + 10, p[1]]; });
  var breast = skin.concat([[586, 880], [596, 600], [606, 300], [640, 100], [700, 0]]);
  out += shape(breast, FAT, 0);
  // fat lobules packed in the breast, between skin and gland (yellow, each a little cushion with a highlight)
  var fatS = "", n = 0;
  for (var yy2 = 10; yy2 < 940; yy2 += 34) for (var xx = 40; xx < 600; xx += 38) {
    var cx = xx + (rnd(n * 3 + 1) - .5) * 14 + (Math.floor(yy2 / 34) % 2) * 18, cy = yy2 + (rnd(n * 5 + 2) - .5) * 12; n++;
    if (!inPoly([cx, cy], breast)) continue;
    var rr2 = (17 + rnd(n) * 7) * (0.85 + .25 * fatk);
    var b = blob(cx, cy, rr2, n, 9, .3);
    fatS += '<path d="' + CR(b, true) + '" fill="url(#bafat)" stroke="#b8761c" stroke-width="1.3"/>' + '<ellipse cx="' + f(cx - rr2 * .35) + '" cy="' + f(cy - rr2 * .38) + '" rx="' + f(rr2 * .22) + '" ry="' + f(rr2 * .14) + '" fill="#fff" opacity=".75"/>';
  }
  out += clipTo(breast, fatS);
  // Cooper's ligaments: pale strands from the gland to the skin
  var lig = "";
  [[150, 470, 120, 420], [250, 420, 200, 340], [330, 345, 290, 225], [420, 310, 380, 140], [500, 302, 460, 40], [170, 694, 110, 770], [250, 755, 180, 870], [340, 795, 300, 922], [440, 812, 440, 934], [520, 795, 545, 900]].forEach(function (q, j) {
    lig += line([[q[0], q[1]], [lerp(q[0], q[2], .5) + (rnd(j) - .5) * 20, lerp(q[1], q[3], .5)], [q[2], q[3]]], "#fff6e0", 3.2, ' opacity=".85"') + line([[q[0], q[1]], [q[2], q[3]]], "#c9a25a", .9, ' opacity=".6"');
  });
  out += clipTo(breast, lig);
  // gland region: pale stroma, lobes of lobules (grape clusters), ducts to the nipple
  var glandG = growPts(GLAND_P, AX, AY, 1);
  out += shape(glandG, STROMA, 0) + vol(glandG, 'bas');
  var lobS = "", m = 0, NP = [60, 575];
  // lobes: 7 lobes fanning from the nipple; each lobe = a duct branching into clusters
  var lobes = [[-.62, 470], [-.42, 500], [-.22, 510], [0, 520], [.2, 505], [.42, 460], [.6, 400]];
  var ductS = "";
  lobes.forEach(function (L, j) {
    var a = L[0], len = L[1] * (0.95 + .1 * lob), cs = Math.cos(a), sn = Math.sin(a);
    var p0 = [NP[0] + 8, NP[1]], sinus = [NP[0] + 85 * cs, NP[1] + 85 * sn * .9], end = [NP[0] + len * cs, NP[1] + len * sn];
    // the main duct with its sinus (a widening just behind the nipple)
    var dpts = [p0, [NP[0] + 50 * cs, NP[1] + 50 * sn], sinus, [NP[0] + 140 * cs, NP[1] + 140 * sn + (rnd(j) - .5) * 10], [NP[0] + 260 * cs, NP[1] + 260 * sn + (rnd(j + 4) - .5) * 20], end];
    ductS += line(dpts, "#6e4a40", 7.5) + line(dpts, "#c79a86", 4.5) + line([dpts[1], dpts[2], dpts[3]], "#6e4a40", 13) + line([dpts[1], dpts[2], dpts[3]], "#d9b09c", 9);
    // branches and lobule clusters along it
    for (var t = .35; t <= 1.0001; t += .13) {
      var bp = [lerp(dpts[3][0], end[0], t), lerp(dpts[3][1], end[1], t)];
      for (var side = -1; side <= 1; side += 2) {
        var ba = a + side * (.5 + rnd(j * 9 + t * 10) * .4), bl = 40 + rnd(j * 7 + t * 31 + side) * 40;
        var tip = [bp[0] + Math.cos(ba) * bl, bp[1] + Math.sin(ba) * bl];
        ductS += line([bp, tip], "#8a6258", 2.4);
        // the lobule: a cluster of acini (grapes)
        var nA = Math.round(7 + 6 * lob), rA = 5.2 + 1.8 * lob + milk * 3.2;
        for (var q = 0; q < nA; q++) { var aa = rnd(m * 3 + q) * 6.28, rr3 = Math.sqrt(rnd(m * 7 + q)) * (13 + 5 * lob + milk * 6);
          var ax = tip[0] + Math.cos(aa) * rr3, ay = tip[1] + Math.sin(aa) * rr3;
          lobS += '<circle cx="' + f(ax) + '" cy="' + f(ay) + '" r="' + f(rA * (0.8 + rnd(q + m) * .4)) + '" fill="url(#' + (milk > .3 ? 'bamilk' : 'baacin') + ')" stroke="#5a4044" stroke-width=".9"/>'; }
        m++;
      }
    }
  });
  out += clipTo(glandG, ductS + lobS);
  // fluid in the stroma (the cycle): small blue droplets and a soft blue wash
  if (fl > 0) { var fS = '<path d="' + CR(glandG, true) + '" fill="' + WATER + '" opacity="' + f(.22 * fl) + '"/>';
    for (i = 0; i < 40; i++) { var px = lerp(150, 560, rnd(i * 3 + 1)), py = lerp(330, 790, rnd(i * 5 + 2)); if (!inPoly([px, py], glandG)) continue;
      var dr = 5 + rnd(i) * 4, bob = alive(i, 2.5, 2);
      fS += '<path d="M' + f(px) + ' ' + f(py - dr * 1.6 + bob) + ' C' + f(px + dr) + ' ' + f(py - dr * .2 + bob) + ' ' + f(px + dr) + ' ' + f(py + dr + bob) + ' ' + f(px) + ' ' + f(py + dr + bob) + ' C' + f(px - dr) + ' ' + f(py + dr + bob) + ' ' + f(px - dr) + ' ' + f(py - dr * .2 + bob) + ' ' + f(px) + ' ' + f(py - dr * 1.6 + bob) + ' Z" fill="url(#badrop)" stroke="#2f6a96" stroke-width="1" opacity="' + f(fl) + '"/>'; }
    out += clipTo(glandG, fS); }
  // a new lump: a hard irregular mass with spiky edges
  if (o.lump) { var lp = [], cx2 = 330, cy2 = 470, LR = 44 * clamp(o.lump);
    for (k = 0; k < 22; k++) { var a2 = k / 22 * 6.28, r4 = LR * (k % 2 ? .72 : 1.08) * (0.9 + rnd(k) * .3); lp.push([cx2 + Math.cos(a2) * r4, cy2 + Math.sin(a2) * r4]); }
    out += '<circle cx="' + cx2 + '" cy="' + cy2 + '" r="' + f(LR * 1.9) + '" fill="#c0392b" opacity=".12"/>' + solid(lp, "#a86a60", 2.4, 'balump'); }
  // vessels: an artery and a vein winding down through the fat
  out += clipTo(breast, line([[560, 30], [520, 120], [470, 180], [450, 260], [400, 330], [380, 420], [330, 470]], ART, 4) + line([[600, 80], [560, 160], [520, 230], [470, 300], [440, 380], [400, 450], [350, 520]], VEIN, 4) +
    line([[560, 640], [480, 650], [420, 690], [330, 700], [250, 720]], ART, 3) + line([[570, 660], [490, 680], [400, 720], [300, 735], [220, 735]], VEIN, 3));
  // skin: a band along the outline, the areola thicker and brown round the nipple
  out += line(skin, SKIND, 12) + line(skin, SKIN, 8);
  out += line([[100, 478], [80, 512], [62, 548], [55, 575], [60, 602], [74, 636], [88, 668]], AREOLA, 14) + line([[100, 478], [80, 512], [62, 548], [55, 575], [60, 602], [74, 636], [88, 668]], "#c58a62", 7);
  out += '<path d="' + CR(skin, false) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  out += hatchBand(skin.slice(12, 22).map(function (p) { return [p[0] + 14, p[1] - 12]; }), 18, .8);
  // the fold under the breast and the trunk's skin line below
  out += line([[548, 900], [520, 925], [492, 955], [474, 995], [478, 1036]], INK, 3);
  out += line([[548, 900], [575, 885], [590, 870]], INK, 1.6, ' opacity=".6"');
  out += hatchBand([[505, 935], [485, 975], [482, 1030]], 14, .7);
  out = G('translate(0 ' + f(br * 3) + ')', out);
  if (o.labels) {
    out += lab(200, 175, 90, 70, "الجلد") + lab(240, 560, 70, 300, "قنوات اللبن", ORANGE) + lab(360, 440, 330, 230, "الفصوص", ROSE) +
      lab(150, 820, 120, 980, "الدهون", "#a8761c") + lab(640, 450, 860, 300, "العضلة", MUSD) + lab(742, 372, 960, 470, "الضلوع", OLIVE) + lab(300, 760, 330, 1000, "الأربطة", BLUE);
  }
  return out;
}
// a leader-line label at local units (pt → box)
function lab(px, py, lx, ly, txt, col, fs) { fs = fs || 34; var w = txt.length * fs * .62 + 36, ax = lx < px ? lx + w / 2 : lx - w / 2;
  return '<path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="#fff" stroke-width="7" opacity=".75"/><path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + px + '" cy="' + py + '" r="7" fill="' + INK + '" stroke="#fff" stroke-width="2.4"/>' +
    '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - fs * .95) + '" width="' + f(w) + '" height="' + f(fs * 1.8) + '" rx="10" fill="' + (col || INK) + '" stroke="#fbf8f1" stroke-width="3"/><text x="' + lx + '" y="' + f(ly + fs * .35) + '" text-anchor="middle" style="font:800 ' + fs + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }

/* ── 2. one lobe as a tree (front-ish): a duct trunk branching into ducts with lobule clusters; grow 0..1 ── */
function ductTree(o) {
  o = o || {}; var gr = o.grow == null ? 1 : o.grow, lobk = o.lob == null ? 1 : o.lob, out = "", m = 0, sway = alive(1, 1.2, 1.1);
  function br(x, y, a, len, depth, w) {
    var L = len * (0.55 + .45 * gr), x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, mx = (x + x2) / 2 + Math.sin(a) * 8 * (rnd(depth * 31 + x) - .5), my = (y + y2) / 2 - Math.cos(a) * 8 * (rnd(depth * 17 + y) - .5);
    out += line([[x, y], [mx, my], [x2, y2]], "#6e4a40", w + 3) + line([[x, y], [mx, my], [x2, y2]], "#d9b09c", w);
    if (depth >= 3 || (depth >= 2 && gr < .5)) { // lobule: grape cluster at the tip
      var nA = Math.round((8 + 8 * lobk) * (0.4 + .6 * gr)), rA = 9 * (0.7 + .3 * gr);
      for (var q = 0; q < nA; q++) { var aa = rnd(m * 5 + q) * 6.28, rr = Math.sqrt(rnd(m * 11 + q)) * (16 + 10 * lobk) * (0.6 + .4 * gr);
        out += '<circle cx="' + f(x2 + Math.cos(aa) * rr + Math.cos(a) * 12) + '" cy="' + f(y2 + Math.sin(aa) * rr + Math.sin(a) * 12) + '" r="' + f(rA * (0.8 + rnd(q + m) * .4)) + '" fill="url(#baacin)" stroke="#5a4044" stroke-width="1.2"/>'; }
      m++; return; }
    var sp = .42 + rnd(depth + x) * .15;
    br(x2, y2, a - sp + sway * .01, len * .72, depth + 1, w * .7);
    br(x2, y2, a + sp + sway * .01, len * .72, depth + 1, w * .7);
    if (depth < 2) br(x2, y2, a + (rnd(x + y) - .5) * .2, len * .6, depth + 1, w * .6);
  }
  out += '<ellipse cx="0" cy="24" rx="34" ry="10" fill="' + INK + '" opacity=".14" filter="url(#basoft)"/>';
  br(0, 0, -1.5708, 150, 0, 16);
  // the nipple end of the trunk: the duct's opening
  out += '<circle cx="0" cy="2" r="9" fill="#d9b09c" stroke="' + INK + '" stroke-width="2.4"/>';
  return out;
}

/* ── 3. a real tree (oak): trunk with bark, branches, clusters of lobed oak leaves (leaf outline traced from Quercus robur) ── */
var OAK = [[0, 0], [5, -6], [13, -9], [15, -15], [10, -20], [19, -26], [20, -33], [13, -37], [19, -44], [16, -52], [9, -54], [6, -62], [0, -66], [-6, -62], [-9, -54], [-16, -52], [-19, -44], [-13, -37], [-20, -33], [-19, -26], [-10, -20], [-15, -15], [-13, -9], [-5, -6]];
function oakLeaf(x, y, a, s, seed) { var c = [LEAF, LEAFD, LEAFL][Math.floor(rnd(seed) * 3)];
  return place(x, y, s, shape(OAK, c, 1.6) + '<path d="' + CR(OAK, true) + '" fill="url(#bav)"/>' + line([[0, 0], [0, -60]], "#c9d79a", 1.6) + line([[0, -20], [10, -26]], "#c9d79a", 1) + line([[0, -20], [-10, -26]], "#c9d79a", 1) + line([[0, -38], [9, -44]], "#c9d79a", 1) + line([[0, -38], [-9, -44]], "#c9d79a", 1), a * 57.3 + 90); }
function tree(o) {
  o = o || {}; var gr = o.grow == null ? 1 : o.grow, out = "", leaves = "", m = 0, sway = alive(2, 1, 1.2);
  var trunk = [[-26, 0], [-20, -60], [-16, -120], [-12, -170], [12, -170], [16, -120], [22, -60], [30, 0]];
  out += '<ellipse cx="0" cy="6" rx="120" ry="16" fill="' + INK + '" opacity=".16" filter="url(#basoft)"/>';
  out += solid(trunk, BARK, 2.4, 'bav');
  for (var i = 0; i < 9; i++) out += line([[-18 + i * 4.5, -6], [-14 + i * 3.4 + rnd(i) * 4, -90], [-10 + i * 2.6, -165]], BARKD, 1.4, ' opacity=".6"');
  out += hatchBand([[18, -10], [14, -90], [10, -160]], 10, .9);
  function br(x, y, a, len, depth, w) {
    var L = len * (0.6 + .4 * gr), x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L;
    out += line([[x, y], [(x + x2) / 2 + (rnd(depth * 7 + x) - .5) * 14, (y + y2) / 2], [x2, y2]], BARKD, w + 2.4) + line([[x, y], [(x + x2) / 2, (y + y2) / 2], [x2, y2]], BARK, w);
    if (depth >= 3) { for (var q = 0; q < 6; q++) { var aa = a + (rnd(m * 7 + q) - .5) * 2.4; leaves += oakLeaf(x2 + Math.cos(aa) * 10, y2 + Math.sin(aa) * 10, aa + sway * .03, 1.0 * (0.7 + .3 * gr), m * 7 + q); } m++; return; }
    br(x2, y2, a - .5, len * .72, depth + 1, w * .65); br(x2, y2, a + .5, len * .72, depth + 1, w * .65);
  }
  br(0, -165, -1.5708, 90, 0, 14);
  return out + leaves;
}

/* ── 4. a lobule close-up: a terminal duct ending in a cluster of acini, each acinus cut to show its lining cells ── */
function lobule(o) { o = o || {}; var milk = clamp(o.milk || 0), out = "";
  out += line([[0, 220], [0, 120], [-4, 60]], "#6e4a40", 22) + line([[0, 220], [0, 120], [-4, 60]], "#d9b09c", 16);
  var ac = [[-70, -40], [-30, -70], [20, -78], [66, -44], [80, 6], [-90, 10], [-50, 14], [0, -20], [40, 26], [-20, 50], [30, -40], [-60, -90], [50, -100], [0, -120]];
  ac.forEach(function (p, i) { var r = 30 + rnd(i) * 8 + milk * 8 + alive(i, 1, 1.4);
    out += line([[-4, 60], [p[0] * .4, p[1] * .4 + 30], p], "#8a6258", 4);
    out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(r) + '" fill="url(#baacin)" stroke="' + INK + '" stroke-width="2"/>';
    for (var k = 0; k < 10; k++) { var a = k / 10 * 6.28; out += '<circle cx="' + f(p[0] + Math.cos(a) * r * .72) + '" cy="' + f(p[1] + Math.sin(a) * r * .72) + '" r="' + f(r * .2) + '" fill="#e9d6d3" stroke="#6f565a" stroke-width=".8"/>'; }
    out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(r * .42) + '" fill="' + (milk > .2 ? MILK : "#f4ecdc") + '" stroke="#6f565a" stroke-width="1"/>';
  });
  return out; }

/* ── 5. the rib cage from the front (Gray 112): sternum, 10 rib pairs with costal cartilage, spine behind; o.tilt: one side
      sits more forward (drawn a touch bigger and brighter), pec: draw the two pectoralis major fans over it ── */
function ribcage(o) { o = o || {}; var tilt = o.tilt || 0, out = "", br = alive(5, 1, 1.2);
  // spine behind
  for (var v = 0; v < 13; v++) out += solid([[-16, -260 + v * 38], [16, -260 + v * 38], [18, -232 + v * 38], [-18, -232 + v * 38]], "#e3d9b0", 1.4);
  [-1, 1].forEach(function (sd) { var k = sd > 0 ? 1 + tilt : 1;
    for (var i = 0; i < 10; i++) {
      var y0 = -250 + i * 34, wmax = (78 + Math.min(i, 7) * 19 - Math.max(0, i - 8) * 6) * k + br, ylow = y0 + 50 + i * 12, xs = sd * 34;
      var rib = [[sd * 20, y0], [sd * wmax * .7, y0 - 14], [sd * wmax, y0 + 30], [sd * wmax * .98, ylow], [sd * (wmax * .7), ylow + 28]];
      out += line(rib, INK, 15) + line(rib, sd > 0 && tilt ? "#f7efcf" : BONE, 11) + line(rib.map(function (p) { return [p[0], p[1] - 3]; }), "#fff9e6", 3, ' opacity=".7"');
      if (i < 7) { // costal cartilage back to the sternum
        var cc = [[sd * (wmax * .7), ylow + 28], [sd * (wmax * .45), ylow + 18 - i * 4], [xs, -200 + i * 30]];
        out += line(cc, INK, 13) + line(cc, "#b9c6cc", 9); }
    }
  });
  // sternum: manubrium, body, xiphoid
  out += solid([[-34, -250], [34, -250], [40, -215], [24, -190], [30, -40], [20, 10], [8, 40], [-8, 40], [-20, 10], [-30, -40], [-24, -190], [-40, -215]], "#efe6c4", 2.4, 'babone');
  for (var j = 0; j < 4; j++) out += line([[-24, -150 + j * 45], [24, -150 + j * 45]], BONED, 1.4);
  if (o.pec) [-1, 1].forEach(function (sd) { var k = sd > 0 ? 1 + tilt : 1;
    var p = [[sd * 30, -232], [sd * 130 * k, -236], [sd * 196 * k, -196], [sd * 186 * k, -140], [sd * 116 * k, -80], [sd * 40, -66]];
    var fib = ""; for (var q = 0; q < 14; q++) fib += line([[sd * 34, -228 + q * 12], [sd * 196 * k, -196 + q * 3]], "#7c2a22", 1.3, ' opacity=".5"');
    out += G('', shape(p, MUS, 0, ' opacity=".9"') + vol(p, 'bas') + clipTo(p, fib) + '<path d="' + CR(p, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>');
  });
  return out; }

/* ── 6. estradiol (E2): four rings (A aromatic with the 3-OH, D five-membered with the 17-OH, a methyl) — ball-and-stick ── */
function estrogen(o) { o = o || {}; var out = "", r = 30, h = r * Math.sqrt(3) / 2;
  function hex(cx, cy) { var p = []; for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3 + Math.PI / 6; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
  var A = hex(0, 0), B = hex(2 * h, -r * 1.5 + r * 1.5 - 0), Cc = hex(4 * h, -r * 1.5), D = [];
  B = hex(2 * h, 0); Cc = hex(3 * h, -1.5 * r);
  var dcx = 3 * h + 2 * h * .92, dcy = -1.5 * r - 0;
  for (var k = 0; k < 5; k++) { var a = k * 2 * Math.PI / 5 + Math.PI; D.push([dcx + Math.cos(a) * r * .9, dcy + Math.sin(a) * r * .9]); }
  [A, B, Cc].forEach(function (p) { out += '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>'; });
  out += '<path d="M' + D.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
  out += '<circle cx="0" cy="0" r="14" fill="none" stroke="' + INK + '" stroke-width="3"/>'; // aromatic ring A
  out += line([A[3], [A[3][0] - 34, A[3][1] + 8]], INK, 5) + '<circle cx="' + f(A[3][0] - 50) + '" cy="' + f(A[3][1] + 12) + '" r="16" fill="' + ROSE + '" stroke="' + INK + '" stroke-width="2.4"/><text x="' + f(A[3][0] - 50) + '" y="' + f(A[3][1] + 19) + '" text-anchor="middle" style="font:800 17px \'Noto Sans\';fill:#fff">OH</text>';
  var t = D[3]; out += line([t, [t[0] + 30, t[1] - 18]], INK, 5) + '<circle cx="' + f(t[0] + 44) + '" cy="' + f(t[1] - 26) + '" r="16" fill="' + ROSE + '" stroke="' + INK + '" stroke-width="2.4"/><text x="' + f(t[0] + 44) + '" y="' + f(t[1] - 19) + '" text-anchor="middle" style="font:800 17px \'Noto Sans\';fill:#fff">OH</text>';
  out += line([D[4], [D[4][0] - 6, D[4][1] - 36]], INK, 5);
  var all = A.concat(B, Cc, D); all.forEach(function (q) { out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="6" fill="#6d6a64" stroke="' + INK + '" stroke-width="1.4"/>'; });
  return place(-90, 30, 1, out); }

/* ── 7. an orange, whole (peel with oil-gland pits, calyx) and a close-up disc of the dimpled peel ── */
function orange(o) { o = o || {}; var out = "", R = 120;
  out += '<ellipse cx="10" cy="' + (R + 6) + '" rx="' + R * .9 + '" ry="16" fill="' + INK + '" opacity=".18" filter="url(#basoft)"/>';
  var p = ell(0, 0, R, R * .96, 0, 24); out += solid(p, ORG, 2.6, 'baorg');
  for (var i = 0; i < 260; i++) { var a = rnd(i) * 6.28, rr = Math.sqrt(rnd(i + 99)) * R * .93, x = Math.cos(a) * rr, y = Math.sin(a) * rr * .96;
    out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1.4 + rnd(i * 3) * 1.6) + '" fill="#b5590a" opacity="' + f(.35 + .35 * (rr / R)) + '"/>'; }
  out += '<ellipse cx="-40" cy="-48" rx="34" ry="20" fill="#fff" opacity=".35" transform="rotate(-30 -40 -48)"/>';
  out += solid([[-8, -R + 4], [8, -R + 4], [12, -R + 14], [0, -R + 20], [-12, -R + 14]], "#7a9a3a", 1.6) + line([[0, -R + 4], [4, -R - 14]], "#5a6f2a", 4);
  return out; }
function peel(o) { o = o || {}; var out = "", R = 110, k = o.k == null ? 1 : o.k;
  out += '<circle cx="0" cy="0" r="' + R + '" fill="url(#baorg)" stroke="' + INK + '" stroke-width="3"/>';
  var s = "";
  for (var i = 0; i < 70; i++) { var x = (rnd(i) - .5) * 2 * R, y = (rnd(i + 50) - .5) * 2 * R, r = 6 + rnd(i * 3) * 5;
    s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * .85) + '" fill="#b5590a" opacity="' + f(.55 * k) + '"/><ellipse cx="' + f(x - r * .3) + '" cy="' + f(y - r * .35) + '" rx="' + f(r * .55) + '" ry="' + f(r * .35) + '" fill="#ffd890" opacity="' + f(.7 * k) + '"/>'; }
  return out + '<clipPath id="bapeel"><circle r="' + (R - 2) + '"/></clipPath><g clip-path="url(#bapeel)">' + s + '</g>'; }

/* ── 8. small things: a drop (discharge), a calendar month, a measuring arrow, a bowl of food ── */
function drop(x, y, s, col) { var d = 'M0 -40 C18 -12 26 4 26 18 C26 34 14 44 0 44 C-14 44 -26 34 -26 18 C-26 4 -18 -12 0 -40 Z';
  return place(x, y, s, '<path d="' + d + '" fill="' + (col || "#efe2a8") + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + d + '" fill="url(#bav)"/><ellipse cx="-9" cy="14" rx="6" ry="10" fill="#fff" opacity=".75"/>'); }
function calendar(o) { o = o || {}; var out = "", W = 300, H = 250, hl = o.hl || [];
  out += '<rect x="-150" y="-110" width="' + W + '" height="' + H + '" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><rect x="-150" y="-110" width="' + W + '" height="50" rx="14" fill="' + ROSE + '" stroke="' + INK + '" stroke-width="3"/>';
  out += '<path d="M-150 -60 H150" stroke="' + INK + '" stroke-width="3"/>';
  [-90, 90].forEach(function (x) { out += '<rect x="' + (x - 7) + '" y="-124" width="14" height="30" rx="6" fill="#6d6a64" stroke="' + INK + '" stroke-width="2"/>'; });
  out += '<text x="0" y="-75" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#fff">' + (o.title || "الشهر") + '</text>';
  for (var d = 0; d < 28; d++) { var cx = -128 + (d % 7) * 42.6, cy = -40 + Math.floor(d / 7) * 44;
    var on = hl.indexOf(d + 1) >= 0; out += '<rect x="' + f(cx - 2) + '" y="' + f(cy - 2) + '" width="36" height="36" rx="6" fill="' + (on ? "#f4c9c9" : "#eee5d0") + '" stroke="' + (on ? ROSE : "#bfb39a") + '" stroke-width="' + (on ? 2.6 : 1.2) + '"/>' +
      '<text x="' + f(cx + 16) + '" y="' + f(cy + 24) + '" text-anchor="middle" style="font:700 17px \'Noto Sans\';fill:#4a4036">' + (d + 1) + '</text>'; }
  out += '<path d="M-150 -60 H150 V130 a14 14 0 0 1 -14 14" fill="none"/>';
  return out + vol([[-150, -110], [150, -110], [150, 140], [-150, 140]], 'bas'); }
function bowl(x, y, s) { return place(x, y, s, solid([[-40, 0], [40, 0], [34, 22], [16, 34], [-16, 34], [-34, 22]], "#f4f2ec", 2.2) + solid([[-36, 2], [-20, -16], [0, -22], [20, -16], [36, 2]], "#e6b24a", 1.8) + '<circle cx="-10" cy="-8" r="6" fill="#c0392b" stroke="' + INK + '" stroke-width="1.2"/><circle cx="12" cy="-6" r="5" fill="#6a8f3a" stroke="' + INK + '" stroke-width="1.2"/>'); }
function arrow(x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), L = 16;
  return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + col + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/><path d="M' + f(x2 + Math.cos(a) * 6) + ' ' + f(y2 + Math.sin(a) * 6) + ' L' + f(x2 - Math.cos(a - .5) * L) + ' ' + f(y2 - Math.sin(a - .5) * L) + ' L' + f(x2 - Math.cos(a + .5) * L) + ' ' + f(y2 - Math.sin(a + .5) * L) + ' Z" fill="' + col + '"/>'; }

return { C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, ROSE: ROSE, MUSD: MUSD, FATD: FATD }, DEFS: DEFS,
  sagittal: sagittal, ductTree: ductTree, tree: tree, oakLeaf: oakLeaf, lobule: lobule, ribcage: ribcage, estrogen: estrogen, orange: orange, peel: peel,
  drop: drop, calendar: calendar, bowl: bowl, arrow: arrow, lab: lab, place: place, G: G, line: line, solid: solid, shape: shape, ell: ell };
})();
