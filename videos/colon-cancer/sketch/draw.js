/* «سرطان القولون» — the episode's own drawings (CC.*), in the «اسكتش» hand after «الولادة»: traced real shapes, flat fill,
   ink outline, vol()/solid() shading and hatching on the shade side. Sources: refs/SOURCES.md.
   - colon(): the large intestine traced from a front-view anatomy diagram (ascending, transverse, descending, sigmoid,
     rectum, appendix), haustral pouches and the pale taenia band drawn along a hand-placed centre line.
   - wall(): a cut block of the colon wall (lining with crypts, mucus with bacteria, submucosa with vessels, two muscle
     layers), a polyp growing out of the lining (sessile bump → stalked, lobed head the size of a blueberry).
   - foods: broccoli (florets of bead clusters on branching stalks), fava beans and lentils in a bowl, mustard seeds, a probiotic
     capsule, Brazil nuts, frozen mixed berries, luncheon slices / sausage / pastrami, edamame pods; a colonoscope with a snare. */
var CC = (function () {
function now() { return window.__t || 0; }
function sh(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function ln(pts, col, w, ex) { return '<path d="' + CRd(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(cx, cy, r, n, jit, seed) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + jit * (hash(seed + i) - .5) * 2); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; }
function ell(cx, cy, rx, ry, rot, n) { var p = [], c = Math.cos(rot || 0), s = Math.sin(rot || 0); n = n || 16; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
var GUT = "#c9604f", GUTD = "#9c4134", GUTL = "#e08a78", TAEN = "#ecb3a3";

// ── the colon, traced (image px of the reference, box ≈ 155–375 × 73–338) ──
var COLON = [[345,73],[335,77],[324,80],[314,84],[304,87],[295,94],[283,94],[273,97],[261,97],[249,97],[238,95],[228,93],[216,91],[208,86],[198,81],[188,77],[176,78],[167,85],[159,92],[157,103],[158,114],[158,126],[160,137],[159,148],[159,160],[157,171],[158,182],[156,193],[157,204],[157,216],[160,226],[166,236],[172,245],[181,250],[192,249],[203,249],[206,260],[210,268],[213,258],[209,248],[204,238],[206,227],[205,216],[201,206],[197,196],[196,184],[195,173],[194,162],[195,151],[195,140],[200,131],[210,135],[222,136],[232,139],[243,140],[255,139],[266,140],[276,137],[288,136],[298,133],[308,128],[319,127],[320,137],[318,148],[318,160],[318,171],[321,181],[321,193],[324,204],[321,214],[320,225],[315,234],[310,244],[301,250],[289,249],[278,248],[267,247],[256,245],[246,249],[238,257],[233,267],[233,278],[235,289],[237,299],[235,310],[239,321],[244,330],[249,338],[254,331],[259,321],[263,311],[263,299],[267,289],[272,279],[283,280],[293,284],[304,285],[315,282],[326,283],[336,278],[344,270],[350,261],[355,251],[356,240],[358,229],[359,218],[357,207],[358,196],[355,185],[355,174],[355,163],[357,152],[360,142],[362,131],[367,121],[370,110],[373,100],[372,89],[366,80],[356,74]];
// centre line with half-widths: ascending (viewer's left), transverse, descending, sigmoid, rectum
var CL = [[177,238,21],[177,215,20],[176,190,19],[176,165,19],[177,140,19],[180,112,20],[190,92,19],[212,108,21],[240,116,22],[268,117,21],[296,110,20],[322,104,19],[343,98,18],[352,118,18],[340,140,17],[338,165,18],[340,190,18],[340,215,18],[332,240,17],[310,264,17],[282,264,16],[256,262,15],[249,282,13],[249,305,13],[249,328,12]];
function colonCL(i) { return CL[i]; }
// pos(u): a point at fraction u (0 = caecum, 1 = rectum) along the colon, for placing a polyp, a scope, bacteria
function colonAt(u) { var L = [0], i; for (i = 1; i < CL.length; i++) L.push(L[i - 1] + Math.hypot(CL[i][0] - CL[i - 1][0], CL[i][1] - CL[i - 1][1]));
  var s = clamp(u) * L[L.length - 1]; for (i = 1; i < CL.length; i++) if (L[i] >= s) { var k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [lerp(CL[i - 1][0], CL[i][0], k), lerp(CL[i - 1][1], CL[i][1], k), lerp(CL[i - 1][2], CL[i][2], k), Math.atan2(CL[i][1] - CL[i - 1][1], CL[i][0] - CL[i - 1][0])]; }
  return CL[CL.length - 1].concat([Math.PI / 2]); }
// colon(o): o.glow (0..1 red alarm), o.polyp {u, r}, o.fill, o.hi = [u0,u1] a stretch lit in orange
function colon(o) {
  o = o || {}; var s = "", fill = o.fill || GUT;
  s += '<path d="' + CRd(COLON, true) + '" fill="' + fill + '"/>';
  s += '<path d="' + CRd(COLON, true) + '" fill="url(#vol)"/>';
  // haustra: a sagging crease across the tube every few px, light on each pouch
  var inner = "";
  for (var u = 0.012; u < .985; u += .028) {
    var p = colonAt(u), a = p[3] + Math.PI / 2, w = p[2] * 1.15, nx = Math.cos(a), ny = Math.sin(a), tx = Math.cos(p[3]), ty = Math.sin(p[3]);
    inner += '<path d="M' + f(p[0] - nx * w) + ' ' + f(p[1] - ny * w) + ' Q' + f(p[0] + tx * 4) + ' ' + f(p[1] + ty * 4) + ' ' + f(p[0] + nx * w) + ' ' + f(p[1] + ny * w) + '" stroke="' + GUTD + '" stroke-width="1.6" fill="none" opacity=".85"/>';
    var q = colonAt(u + .014); inner += '<ellipse cx="' + f(q[0] - nx * q[2] * .35) + '" cy="' + f(q[1] - ny * q[2] * .35) + '" rx="' + f(q[2] * .28) + '" ry="' + f(q[2] * .16) + '" transform="rotate(' + f(q[3] * 180 / Math.PI) + ' ' + f(q[0] - nx * q[2] * .35) + ' ' + f(q[1] - ny * q[2] * .35) + ')" fill="#fff" opacity=".28"/>';
  }
  var tl = []; for (var v = 0; v <= 1.001; v += .02) { var r = colonAt(v), aa = r[3] + Math.PI / 2; tl.push([r[0] + Math.cos(aa) * r[2] * .2, r[1] + Math.sin(aa) * r[2] * .2]); }
  inner += ln(tl, TAEN, 3.2, ' opacity=".75"');
  // shade band on the right of each limb
  inner += shadeBand([[194, 130], [196, 240]], 14, .8) + shadeBand([[356, 120], [356, 250]], 14, .8) + shadeBand([[210, 136], [318, 128]], 10, .6);
  if (o.hi) { var hl = []; for (var w2 = o.hi[0]; w2 <= o.hi[1]; w2 += .01) { var c = colonAt(w2); hl.push([c[0], c[1]]); } inner += ln(hl, ORANGE, 14, ' opacity=".55"'); }
  s += clipPts(COLON, inner);
  s += '<path d="' + CRd(COLON, true) + '" fill="#000" filter="url(#solid)"/>';
  if (o.glow) s += '<path d="' + CRd(COLON, true) + '" fill="#e0402a" opacity="' + f(o.glow * .35) + '"/>';
  s += '<path d="' + CRd(COLON, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  if (o.polyp) { var pp = colonAt(o.polyp.u), pr = o.polyp.r || 6; s += solid(blob(pp[0] + 2, pp[1], pr, 9, .12, 7), "#d2463a", 1.4); s += '<circle cx="' + f(pp[0] - pr * .3) + '" cy="' + f(pp[1] - pr * .35) + '" r="' + f(pr * .25) + '" fill="#fff" opacity=".5"/>'; }
  return s;
}

// ── the colon wall, cut as a block (x, y = top-left of the front face, w wide) ──
// o.polyp: 0 (none) … 1 (1 mm bump) … 3 (blueberry on a stalk); o.bact: 0..1 bacteria in the mucus; o.fiber 0..1; o.inflame 0..1;
// o.butyrate 0..1 (dots from the bacteria into the lining); o.dna (a cell with DNA glowing); o.seed for the bacteria
var MUC = "#e59b8b", MUCD = "#c97767", SUB = "#f2dcc9", CIRC = "#c25e4c", LONG = "#a94b3c", MUCUS = "#cfe0e4";
function wall(x, y, w, o) {
  o = o || {}; var t = now(), D = 70, dx = 46, dy = -D, s = "";
  var H1 = 62, H2 = 66, H3 = 52, H4 = 30, H = H1 + H2 + H3 + H4;
  // top surface (lumen side), a parallelogram receding up-right
  var top = [[x, y], [x + w, y], [x + w + dx, y + dy], [x + dx, y + dy]];
  s += '<path d="M' + top.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + MUC + '" stroke="' + INK + '" stroke-width="2"/>';
  var pits = ""; for (var i = 0; i < 46; i++) { var u = hash(i * 3.1), v = hash(i * 7.7 + 2); var px = x + u * w + v * dx, py = y + v * dy; if (px > x + w + v * dx - 8) continue; pits += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="3.2" ry="1.8" fill="' + MUCD + '"/>'; }
  s += pits;
  // side face (right)
  s += '<path d="M' + f(x + w) + ' ' + f(y) + ' L' + f(x + w + dx) + ' ' + f(y + dy) + ' L' + f(x + w + dx) + ' ' + f(y + dy + H) + ' L' + f(x + w) + ' ' + f(y + H) + ' Z" fill="' + CIRC + '" stroke="' + INK + '" stroke-width="2"/>' +
       '<path d="M' + f(x + w) + ' ' + f(y) + ' L' + f(x + w + dx) + ' ' + f(y + dy) + ' L' + f(x + w + dx) + ' ' + f(y + dy + H) + ' L' + f(x + w) + ' ' + f(y + H) + ' Z" fill="url(#hatchD)" opacity=".8"/>';
  [H1, H1 + H2, H1 + H2 + H3].forEach(function (hh) { s += '<path d="M' + f(x + w) + ' ' + f(y + hh) + ' L' + f(x + w + dx) + ' ' + f(y + dy + hh) + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
  // front face layers
  var fy = y;
  // mucosa with crypts (test-tube glands opening to the top)
  s += R(x, fy, w, H1, MUC, 1.6);
  var cr = ""; for (var cx = x + 10; cx < x + w - 6; cx += 15) { cr += '<path d="M' + f(cx) + ' ' + f(fy) + ' V' + f(fy + H1 - 12) + ' a5 5 0 0 0 10 0 V' + f(fy) + '" fill="#f3c2b4" stroke="' + MUCD + '" stroke-width="1.3"/>'; }
  s += cr + '<path d="M' + f(x) + ' ' + f(fy + H1 - 3) + ' H' + f(x + w) + '" stroke="' + LONG + '" stroke-width="2.4"/>';
  fy += H1;
  // submucosa with an artery and a vein
  s += R(x, fy, w, H2, SUB, 1.6);
  var ar = [], vn = []; for (var k = 0; k <= 12; k++) { var xx = x + k / 12 * w; ar.push([xx, fy + 22 + 6 * Math.sin(k * 1.3)]); vn.push([xx, fy + 44 + 6 * Math.sin(k * 1.1 + 2)]); }
  s += ln(ar, INK, 7) + ln(ar, "#c8453a", 4.4) + ln(vn, INK, 8) + ln(vn, "#5a7ea0", 5.4);
  fy += H2;
  // circular muscle (cut across: rows of fibre ends) then longitudinal muscle (long fibres)
  s += R(x, fy, w, H3, CIRC, 1.6); var mf = ""; for (var r = 0; r < 3; r++) for (var c2 = 0; c2 < w / 16; c2++) mf += '<ellipse cx="' + f(x + 8 + c2 * 16 + (r % 2) * 8) + '" cy="' + f(fy + 10 + r * 16) + '" rx="6" ry="4.5" fill="#d47a66" stroke="#9e4535" stroke-width="1"/>';
  s += mf; fy += H3;
  s += R(x, fy, w, H4, LONG, 1.6); for (var q = 0; q < 3; q++) s += '<path d="M' + f(x + 4) + ' ' + f(fy + 7 + q * 8) + ' H' + f(x + w - 4) + '" stroke="#8a3a2e" stroke-width="1.4"/>';
  s += '<path d="M' + f(x) + ' ' + f(y) + ' H' + f(x + w) + ' V' + f(y + H) + ' H' + f(x) + ' Z" fill="url(#vol)" opacity=".5"/>';
  // mucus film with bacteria on the lining
  if (o.bact) {
    var b = "", n = Math.round(34 * o.bact);
    b += '<path d="M' + f(x) + ' ' + f(y - 6) + ' L' + f(x + w) + ' ' + f(y - 6) + ' L' + f(x + w + dx) + ' ' + f(y + dy - 6) + ' L' + f(x + dx) + ' ' + f(y + dy - 6) + ' Z" fill="' + MUCUS + '" opacity=".55"/>';
    for (var j = 0; j < n; j++) { var bu = hash(j * 5.3 + (o.seed || 0)), bv = hash(j * 2.9 + 1), bx = x + 14 + bu * (w - 28) + bv * dx, by = y + bv * dy - 6 + 2 * Math.sin(t * 2 + j), ang = (hash(j) * 180 + 20 * Math.sin(t + j)), kind = j % 3;
      b += '<g transform="translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(ang) + ')">' + (kind === 0 ? '<rect x="-7" y="-3" width="14" height="6" rx="3" fill="#7fae7a" stroke="' + INK + '" stroke-width="1.1"/>' : kind === 1 ? '<circle r="3.8" fill="#9bc08a" stroke="' + INK + '" stroke-width="1.1"/>' : '<rect x="-9" y="-2.6" width="18" height="5.2" rx="2.6" fill="#6f9fb0" stroke="' + INK + '" stroke-width="1.1"/>') + '</g>'; }
    s += b;
  }
  if (o.fiber) { var fb = ""; for (var m = 0; m < 7; m++) { var fu = hash(m * 9.1 + 4), fx0 = x + 20 + fu * (w - 80), fy0 = y - 40 - hash(m + 3) * 30 - (1 - o.fiber) * 160; fb += ln([[fx0, fy0], [fx0 + 22, fy0 - 8 + 4 * Math.sin(t * 1.6 + m)], [fx0 + 44, fy0 + 2], [fx0 + 66, fy0 - 6]], "#6f8a3c", 4.5, ' opacity="' + f(o.fiber) + '"'); } s += fb; }
  if (o.butyrate) { var bt = ""; for (var z = 0; z < 14; z++) { var zu = (t * .5 + z / 14) % 1, zx = x + 20 + hash(z * 4.4) * (w - 40); bt += '<circle cx="' + f(zx) + '" cy="' + f(y - 4 + zu * (H1 - 6)) + '" r="3.4" fill="#e9b949" stroke="' + INK + '" stroke-width="1" opacity="' + f(o.butyrate * Math.sin(Math.PI * zu)) + '"/>'; } s += bt; }
  if (o.inflame) { s += '<path d="M' + f(x) + ' ' + f(y) + ' H' + f(x + w) + ' V' + f(y + H1) + ' H' + f(x) + ' Z" fill="#e0402a" opacity="' + f(o.inflame * (.3 + .08 * Math.sin(t * 4))) + '"/>'; }
  if (o.polyp) s += polyp(x + w * (o.px || .45) + dx * .45, y + dy * .45, o.polyp, o.pcol);
  return s;
}
// polyp(x, y, g): growing out of the lining at (x, y). g 0..1 a flat 1 mm bump, 1..2 a dome, 2..3 a stalked lobed head (blueberry)
function polyp(x, y, g, col) {
  var t = now(), b = 1 + .02 * Math.sin(t * 1.7), s = "", cc = col || "#cf4b3c";
  if (g <= 1) { var r = 3 + 4 * g; return solid(ell(x, y - r * .4, r, r * .6), cc, 1.3) + '<circle cx="' + f(x - r * .3) + '" cy="' + f(y - r * .65) + '" r="' + f(r * .22) + '" fill="#fff" opacity=".55"/>'; }
  if (g <= 2) { var k = g - 1, R2 = 7 + 13 * k; return solid([[x - R2, y], [x - R2 * .8, y - R2 * .9], [x, y - R2 * 1.25], [x + R2 * .8, y - R2 * .9], [x + R2, y]], cc, 1.6) + '<circle cx="' + f(x - R2 * .3) + '" cy="' + f(y - R2 * .8) + '" r="' + f(R2 * .2) + '" fill="#fff" opacity=".5"/>'; }
  var k3 = clamp(g - 2), stalk = 8 + 30 * k3, hr = 20 + 14 * k3;
  s += solid([[x - 7, y + 2], [x - 5, y - stalk * .5], [x - 6, y - stalk], [x + 6, y - stalk], [x + 5, y - stalk * .5], [x + 7, y + 2]], "#d8705f", 1.6);
  var hy = y - stalk - hr * .7, lobes = [[0, 0, 1], [-.55, .2, .62], [.55, .22, .6], [-.3, -.45, .58], [.35, -.42, .55], [0, .45, .55], [-.7, -.25, .45], [.72, -.15, .45]], hh = "";
  lobes.forEach(function (l, i) { var lx = x + l[0] * hr * b, ly = hy + l[1] * hr * b, lr = l[2] * hr * .62; hh += solid(blob(lx, ly, lr, 10, .08, i * 5), i % 2 ? "#c8443a" : cc, 1.4) + '<circle cx="' + f(lx - lr * .3) + '" cy="' + f(ly - lr * .35) + '" r="' + f(lr * .22) + '" fill="#fff" opacity=".45"/>'; });
  return s + hh;
}

// ── foods ──
// broccoli: a head of floret domes (bead clusters) on branching pale-green stalks. (x, y) = bottom of the stalk, s scale
var BG = "#4f7a35", BGD = "#3a5c26", BGL = "#6d9a49", STK = "#a9c27a", STKD = "#86a05a";
function broccoli(x, y, s, o) {
  o = o || {}; var t = now(), sw = 1.6 / s, q = "";
  q += solid([[-22, 0], [-16, -60], [-40, -98], [-30, -104], [-8, -78], [0, -110], [10, -108], [8, -78], [30, -104], [42, -96], [16, -60], [22, 0]], STK, 2.2 / s);
  q += shadeBand([[12, -6], [12, -60]], 8, .7) + ln([[-6, -10], [-4, -60]], STKD, 1.6 / s) + ln([[4, -10], [5, -58]], STKD, 1.6 / s);
  var fl = [[-62, -118, 34], [-28, -146, 38], [14, -150, 38], [52, -126, 34], [-40, -104, 28], [34, -100, 28], [-4, -122, 34], [-74, -86, 22], [70, -92, 22]];
  fl.forEach(function (c, i) { var cx = c[0], cy = c[1] + .8 * Math.sin(t * 1.2 + i), r = c[2];
    q += solid(blob(cx, cy, r, 14, .1, i * 3), i % 3 ? BG : BGL, 2 / s);
    var beads = ""; for (var j = 0; j < 16; j++) { var a = hash(i * 31 + j) * Math.PI * 2, rr = Math.sqrt(hash(i * 17 + j * 3)) * r * .8; beads += '<circle cx="' + f(cx + Math.cos(a) * rr) + '" cy="' + f(cy + Math.sin(a) * rr) + '" r="' + f(r * .17) + '" fill="' + (hash(j + i) > .5 ? BGL : BG) + '" stroke="' + BGD + '" stroke-width="' + f(1 / s) + '"/>'; }
    q += clipPts(blob(cx, cy, r, 14, .1, i * 3), beads + '<path d="M' + f(cx) + ' ' + f(cy - r) + ' a' + r + ' ' + r + ' 0 0 1 0 ' + f(2 * r) + '" fill="' + BGD + '" opacity=".35"/>');
  });
  if (o.cut) q += solid([[-40, -100], [40, -100], [36, -60], [-36, -60]], "#cfe2a6", 2 / s);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', q);
}
function bowl(x, y, w, inner, col, inCol) {   // a ceramic bowl seen a little from above, filled with `inner` (drawn round x, y-10)
  var h = w * .42, rim = w * .13, s = "";
  s += '<ellipse cx="' + f(x) + '" cy="' + f(y + h + 6) + '" rx="' + f(w * .42) + '" ry="' + f(w * .07) + '" fill="#2a2016" opacity=".18"/>';
  s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(w / 2) + '" ry="' + f(rim) + '" fill="' + (inCol || "#6b4a33") + '" stroke="' + INK + '" stroke-width="2"/>';
  s += inner;
  s += solid([[x - w / 2, y], [x - w * .44, y + h * .55], [x - w * .26, y + h * .95], [x, y + h], [x + w * .26, y + h * .95], [x + w * .44, y + h * .55], [x + w / 2, y], [x, y + rim]], col || "#d9cdb4", 2.2, "volSoft");
  s += '<path d="M' + f(x - w / 2) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y + rim * 2) + ' ' + f(x + w / 2) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  s += '<path d="M' + f(x - w * .36) + ' ' + f(y + h * .3) + ' Q' + f(x - w * .3) + ' ' + f(y + h * .7) + ' ' + f(x - w * .12) + ' ' + f(y + h * .85) + '" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>';
  return s;
}
function heap(x, y, w, n, item, seed) { var s = "", rows = 5; for (var i = 0; i < n; i++) { var r = Math.floor(i / (n / rows)), u = hash(i * 7 + (seed || 0)), ww = w * (.95 - r * .14); s += item(x - ww / 2 + u * ww, y - r * 9 - hash(i * 3) * 6, i); } return s; }
// fava bean (فول): brown kidney-ish bean with a black hilum line
function favaBean(x, y, rot, s, i) { s = s || 1; var c = ["#b08a55", "#a37b48", "#bb9763"][i % 3], pts = [[-13, 0], [-10, -7], [-1, -9], [9, -7], [13, -1], [11, 6], [2, 8.5], [-8, 7]];
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + s + ')', solid(pts, c, 1.2) + '<path d="M10 -5 Q13 -1 11 3" stroke="#2a2016" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-8 -5 Q-2 -7.5 4 -6" stroke="#fff" stroke-width="1.6" fill="none" opacity=".5"/>'); }
function lentil(x, y, rot, s, i) { s = s || 1; return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + s + ')', '<ellipse rx="6.5" ry="4.5" fill="' + (["#d9772f", "#e08a3c", "#cc6a28"][i % 3]) + '" stroke="' + INK + '" stroke-width="1.1"/><ellipse cx="-1.8" cy="-1.5" rx="2" ry="1.1" fill="#fff" opacity=".45"/>'); }
function mustardSeed(x, y, r) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#c99a2e" stroke="' + INK + '" stroke-width="1"/><circle cx="' + f(x - r * .3) + '" cy="' + f(y - r * .35) + '" r="' + f(r * .3) + '" fill="#fff" opacity=".5"/>'; }
// probiotic capsule: two-part gel capsule, see-through half full of bacteria of several kinds
function capsule(x, y, s, rot) {
  var t = now(), q = "";
  q += solid([[-70, -26], [0, -26], [0, 26], [-70, 26], [-96, 0]], "#e6dccb", 2.2);
  q += '<path d="M0 -26 H70 A26 26 0 0 1 70 26 H0 Z" fill="#cfe0e4" opacity=".75" stroke="' + INK + '" stroke-width="2.2"/>';
  var b = ""; for (var j = 0; j < 14; j++) { var bx = 8 + hash(j * 3.3) * 78, by = -16 + hash(j * 1.7) * 32 + 1.5 * Math.sin(t * 2 + j), k = j % 3; b += '<g transform="translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(hash(j) * 180 + 15 * Math.sin(t + j)) + ')">' + (k === 0 ? '<rect x="-7" y="-3" width="14" height="6" rx="3" fill="#7fae7a" stroke="' + INK + '" stroke-width="1"/>' : k === 1 ? '<circle r="3.6" fill="#e9b949" stroke="' + INK + '" stroke-width="1"/>' : '<rect x="-9" y="-2.5" width="18" height="5" rx="2.5" fill="#6f9fb0" stroke="' + INK + '" stroke-width="1"/>') + '</g>'; }
  q += b + '<path d="M-84 -14 Q-60 -22 -20 -20" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/><path d="M8 -18 H80" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + s + ')', q);
}
// Brazil nut (shelled): a long three-sided kernel, brown papery skin with a pale ridge, (x, y) centre, l = length
function brazilNut(x, y, l, rot, bite) {
  var q = "", h = l * .3;
  var out = [[-l / 2, -h * .05], [-l * .36, -h * .55], [-l * .1, -h * .78], [l * .18, -h * .74], [l * .4, -h * .48], [l / 2, -h * .1], [l * .42, h * .2], [l * .16, h * .34], [-l * .14, h * .36], [-l * .4, h * .2]];
  q += solid(out, "#6e4126", 2.2);
  q += clipPts(out, '<path d="' + CRd([[-l * .5, -h * .1], [-l * .2, -h * .3], [l * .15, -h * .28], [l * .5, -h * .12]], false) + '" stroke="#c99a6a" stroke-width="' + f(l * .035) + '" fill="none" opacity=".9"/>' +
    '<path d="' + CRd([[-l * .5, -h * .05], [-l * .1, h * .02], [l * .5, -h * .08]], false) + '" stroke="#3e2112" stroke-width="2" fill="none"/>' + shadeBand([[-l * .4, h * .3], [l * .4, h * .28]], l * .12, .9) +
    ln([[-l * .3, -h * .5], [-l * .02, -h * .6]], "#4a2816", 1.4) + ln([[l * .05, -h * .55], [l * .3, -h * .45]], "#4a2816", 1.4) + ln([[-l * .2, h * .2], [l * .15, h * .22]], "#4a2816", 1.4) + ln([[-l * .35, -h * .25], [-l * .15, -h * .32]], "#a8784c", 1.6));
  if (bite) q += solid([[l * .18, -h * .7], [l * .4, -h * .2], [l * .3, h * .3], [l * .15, -h * .1]], "#efe2c2", 1.6);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', q);
}
// frozen berries: blueberries (crown on top), raspberries (drupelets), blackberries, with a frost rim
function blueberry(x, y, r, i) { return solid(blob(x, y, r, 12, .05, i), "#3f4e86", 1.4) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#c9d3e6" opacity=".22"/>' + '<path d="M' + f(x - r * .28) + ' ' + f(y - r * .2) + ' l' + f(r * .28) + ' ' + f(-r * .28) + ' l' + f(r * .28) + ' ' + f(r * .28) + ' l' + f(-r * .28) + ' ' + f(r * .28) + ' Z" fill="#2b355e" stroke="' + INK + '" stroke-width=".9"/>'; }
function rasp(x, y, r, col, dcol) { var s = solid(blob(x, y, r, 12, .06, x), col, 1.4), d = ""; for (var i = 0; i < 11; i++) { var a = hash(i * 4.1 + x) * Math.PI * 2, rr = Math.sqrt(hash(i * 2.3 + y)) * r * .75; d += '<circle cx="' + f(x + Math.cos(a) * rr) + '" cy="' + f(y + Math.sin(a) * rr) + '" r="' + f(r * .26) + '" fill="' + col + '" stroke="' + dcol + '" stroke-width=".9"/><circle cx="' + f(x + Math.cos(a) * rr - r * .07) + '" cy="' + f(y + Math.sin(a) * rr - r * .08) + '" r="' + f(r * .07) + '" fill="#fff" opacity=".6"/>'; } return s + clipPts(blob(x, y, r, 12, .06, x), d); }
function berries(x, y, w, frost) {
  var s = "", n = 30, R0 = w / 22; for (var i = 0; i < n; i++) { var r = Math.floor(i / 8), ww = w * (.84 - r * .2), u = hash(i * 3.7), bx = x - ww / 2 + u * ww, by = y - r * R0 * 1.3 - hash(i * 1.9) * R0 * .6, k = i % 3;
    s += k === 0 ? blueberry(bx, by, R0 * .9, i) : k === 1 ? rasp(bx, by, R0 * 1.05, "#c23a4a", "#8e2433") : rasp(bx, by, R0, "#3a2236", "#1e1220"); }
  if (frost) for (var j = 0; j < 40; j++) s += '<circle cx="' + f(x - w * .4 + hash(j * 5.5) * w * .8) + '" cy="' + f(y - R0 * 4 + hash(j * 2.2) * R0 * 4) + '" r="' + f(1.4 + hash(j) * 1.6) + '" fill="#fff" opacity=".8"/>';
  return s;
}
// luncheon slices (pink, fat dots), a sausage link (curved, glossy, tied end), pastrami slices (dark spiced rim, red inside)
function luncheon(x, y, r, n) { var s = ""; for (var i = n - 1; i >= 0; i--) { var cx = x + i * r * .35, cy = y - i * r * .12; s += solid(ell(cx, cy, r, r * .42), "#e7a3a0", 2); var d = ""; for (var j = 0; j < 12; j++) d += '<ellipse cx="' + f(cx - r * .7 + hash(j * 3 + i) * r * 1.4) + '" cy="' + f(cy - r * .25 + hash(j * 7 + i) * r * .5) + '" rx="2.6" ry="1.6" fill="#f6dcd6"/>'; s += clipPts(ell(cx, cy, r, r * .42), d); } return s; }
function sausage(x, y, l, rot) { var q = solid([[-l / 2, 0], [-l * .4, -l * .12], [0, -l * .17], [l * .4, -l * .12], [l / 2, 0], [l * .4, l * .07], [0, l * .1], [-l * .4, l * .07]], "#9c4a33", 2.2) + '<path d="' + CRd([[-l * .38, -l * .07], [0, -l * .11], [l * .38, -l * .07]], false) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>' +
  ln([[l / 2, 0], [l / 2 + 10, -4], [l / 2 + 16, 2]], INK, 2.4) + ln([[-l / 2, 0], [-l / 2 - 10, -4], [-l / 2 - 16, 2]], INK, 2.4); return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', q); }
function pastrami(x, y, w) { var s = ""; for (var i = 2; i >= 0; i--) { var cx = x + i * 16, cy = y - i * 8, pts = [[cx - w / 2, cy], [cx - w * .3, cy - w * .26], [cx + w * .25, cy - w * .28], [cx + w / 2, cy - w * .05], [cx + w * .3, cy + w * .18], [cx - w * .3, cy + w * .16]]; s += solid(pts, "#a8302f", 2) + clipPts(pts, '<path d="' + CRd(pts, true) + '" stroke="#5b2a1a" stroke-width="10" fill="none"/>' + ln([[cx - w * .3, cy - w * .05], [cx + w * .3, cy - w * .1]], "#e7b2a6", 3)); } return s; }
// edamame: a fuzzy green pod with two or three bean bulges
function edamame(x, y, l, rot, open) {
  var q = "", h = l * .28, pts = [[-l / 2, 0], [-l * .42, -h * .7], [-l * .2, -h * .55], [0, -h * .8], [l * .2, -h * .55], [l * .42, -h * .7], [l / 2, -2], [l * .4, h * .55], [l * .2, h * .4], [0, h * .6], [-l * .2, h * .4], [-l * .4, h * .55]];
  q += solid(pts, "#7fa548", 2);
  q += clipPts(pts, [-.3, 0, .3].map(function (k) { return '<ellipse cx="' + f(k * l) + '" cy="0" rx="' + f(l * .14) + '" ry="' + f(h * .55) + '" fill="#9cc25e" stroke="#5d7f30" stroke-width="1.3"/>'; }).join("") + shadeBand([[-l * .45, h * .5], [l * .45, h * .5]], l * .12, .7));
  for (var j = 0; j < 10; j++) q += '<path d="M' + f(-l * .45 + j * l * .1) + ' ' + f(-h * .7 + Math.abs(j - 4.5) * 1.2) + ' l-2 -4" stroke="#5d7f30" stroke-width="1"/>';
  q += ln([[l / 2, -2], [l / 2 + 8, -8]], "#5d7f30", 3);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', q);
}
// colonoscope tip inside a lumen + snare loop. (x, y) the tip, rot, k snare 0..1 (closing)
function scopeTip(x, y, s, rot, snare) {
  var q = solid([[-260, -16], [0, -18], [10, -12], [10, 12], [0, 18], [-260, 16]], "#3b3d42", 2.2, "volSoft");
  q += '<circle cx="9" cy="-7" r="4.5" fill="#f6efd6" stroke="' + INK + '" stroke-width="1.2"/><circle cx="9" cy="7" r="3.5" fill="#9fb7c3" stroke="' + INK + '" stroke-width="1.2"/><circle cx="10" cy="0" r="2.4" fill="#2a2016"/>';
  for (var i = 1; i < 8; i++) q += '<path d="M' + f(-i * 32) + ' -16 V16" stroke="#55585f" stroke-width="1.4"/>';
  if (snare != null) { var r = 22 * (1 - .75 * snare); q += ln([[10, 0], [40, 0]], "#c9ccd2", 2.4) + '<ellipse cx="' + f(40 + r) + '" cy="0" rx="' + f(r) + '" ry="' + f(r * .8) + '" fill="none" stroke="#c9ccd2" stroke-width="2.6"/><ellipse cx="' + f(40 + r) + '" cy="0" rx="' + f(r) + '" ry="' + f(r * .8) + '" fill="none" stroke="' + INK + '" stroke-width=".8"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + s + ')', q);
}
// the lumen: looking down the inside of the colon, rings of haustral folds receding (like the reference's tunnel)
function lumen(cx, cy, R0, t) {
  var s = '<rect x="-400" y="-400" width="1500" height="1700" fill="#b84c3e"/>';
  for (var i = 0; i < 9; i++) { var k = i / 9, r = R0 * Math.pow(.72, i), ox = 18 * Math.sin(i * .9 + .5), oy = 12 * Math.cos(i * .7);
    s += '<ellipse cx="' + f(cx + ox * k * 3) + '" cy="' + f(cy + oy * k * 3) + '" rx="' + f(r) + '" ry="' + f(r * .86) + '" fill="' + (i % 2 ? "#d2705f" : "#c85f4f") + '" stroke="#8e3a2e" stroke-width="' + f(3 - i * .25) + '"/>' +
         '<path d="M' + f(cx + ox * k * 3 - r * .8) + ' ' + f(cy + oy * k * 3 - r * .45) + ' A' + f(r) + ' ' + f(r * .86) + ' 0 0 1 ' + f(cx + ox * k * 3 + r * .3) + ' ' + f(cy + oy * k * 3 - r * .82) + '" stroke="#f1b3a4" stroke-width="' + f(5 - i * .4) + '" fill="none" opacity=".7"/>'; }
  return s + '<ellipse cx="' + f(cx - 30) + '" cy="' + f(cy - 25) + '" rx="' + f(R0 * .07) + '" ry="' + f(R0 * .06) + '" fill="#3a1410"/>';
}
// DNA ladder (double helix seen from the side), with one wrong rung highlighted when err > 0 and fixed back by fix
function dna(x, y, l, t, err, fix) {
  var s = "", n = 14, a1 = [], a2 = [];
  for (var i = 0; i <= n * 4; i++) { var u = i / (n * 4), px = x + u * l, ph = u * Math.PI * 4 + t * 1.2; a1.push([px, y + Math.sin(ph) * 26]); a2.push([px, y - Math.sin(ph) * 26]); }
  for (var j = 0; j < n; j++) { var u2 = (j + .5) / n, px2 = x + u2 * l, ph2 = u2 * Math.PI * 4 + t * 1.2, y1 = y + Math.sin(ph2) * 26, y2 = y - Math.sin(ph2) * 26, bad = err && j === 8 && !(fix > .5);
    s += '<path d="M' + f(px2) + ' ' + f(y1) + ' V' + f((y1 + y2) / 2) + '" stroke="' + (bad ? ORANGE : ["#5e653a", "#4a6f8a"][j % 2]) + '" stroke-width="' + (bad ? 6 : 4) + '"/><path d="M' + f(px2) + ' ' + f((y1 + y2) / 2) + ' V' + f(y2) + '" stroke="' + (bad ? ORANGE : ["#e9b949", "#bd552f"][j % 2]) + '" stroke-width="' + (bad ? 6 : 4) + '"/>'; }
  return s + ln(a1, INK, 7) + ln(a1, "#8f6aa8", 4) + ln(a2, INK, 7) + ln(a2, "#5a7ea0", 4);
}
// a hand-drawn bar chart (kept flat: data-flat)
function bars(x, y, vals, cols, labels, k, maxv, bw) {
  var s = '<g data-flat="1">' + '<path d="M' + f(x - 10) + ' ' + f(y) + ' H' + f(x + vals.length * (bw + 40) + 10) + '" stroke="' + INK + '" stroke-width="2.4"/>'; bw = bw || 90;
  vals.forEach(function (v, i) { var h = v / maxv * 260 * clamp(k), bx = x + i * (bw + 40); s += '<rect x="' + f(bx) + '" y="' + f(y - h) + '" width="' + bw + '" height="' + f(h) + '" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width="2"/>' + T(labels[i], bx + bw / 2, y + 34, 24, INK, 800); });
  return s + '</g>';
}
return { colon: colon, colonAt: colonAt, COLON: COLON, wall: wall, polyp: polyp, broccoli: broccoli, bowl: bowl, heap: heap, favaBean: favaBean, lentil: lentil, mustardSeed: mustardSeed,
  capsule: capsule, brazilNut: brazilNut, berries: berries, blueberry: blueberry, rasp: rasp, luncheon: luncheon, sausage: sausage, pastrami: pastrami, edamame: edamame, scopeTip: scopeTip, lumen: lumen, dna: dna, bars: bars, ell: ell, blob: blob, ln: ln, sh: sh };
})();
