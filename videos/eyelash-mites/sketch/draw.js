/* «ساكنين في رموشك» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real
   shapes traced from reference pictures (refs/SOURCES.md):
   - the follicle mite Demodex folliculorum, from light micrographs and SEM pictures (Wikimedia Commons «Haarbalgmilbe.jpg»,
     «Demodex (human follicle mite).jpg»): a short gnathosoma with the two palps, the podosoma with four pairs of stubby
     three-segment legs ending in twin claws, the long opisthosoma finely ringed, tapering to a blunt tail. Length ≈ 0.3–0.4 mm,
     width about a sixth of it;
   - its egg (spade/heart shaped, ≈ 0.1 mm) and the six-legged larva;
   - the lid margin close-up (pores, creases, follicle openings, thick lash shafts), the lash follicle in long section
     (epidermis, dermis, root sheath, bulb and papilla, the gland of Zeis with its duct and sebum), the eye from the front
     (re-used from «مكبس الرموش», LC.eyeFront) with blepharitis (red margin, collarettes = waxy sleeves at the lash bases),
     a pillow with a fallen lash, the lid-cleansing pad, an eye-drop bottle, a bed at night.
   Uses the drawing kit of «مكبس الرموش» (LC: lashSvg, eyeFront, mascara, the volume defs) and the shared person kit. */
var DM = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var MITE = "#ecdcbc", MITED = "#c7a97c", MITEL = "#fbf3e2", LEG = "#d9c29a",
    SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", DERM = "#f3cdb8", EPI = "#e9ae95", EPID = "#c98a72",
    SHEATH = "#e8b9a0", BULB = "#6b4228", PAPI = "#d77a6a", GLAND = "#eccd7a", GLANDD = "#c9a64e", SEBUM = "#f2d77e",
    LASH = "#1e1712", RED = "#c9483e", NIGHT = "#1d2a44";
var f = LC.f, rnd = LC.rnd, line = LC.line, solid = LC.solid, shape = LC.shape, vol = LC.vol, place = LC.place, G = LC.G, CR = LC.CR, clipTo = LC.clipTo;
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
var CID = 0;
var DEFS = '<defs>' +
  '<radialGradient id="dmskin" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#f8dcc8"/><stop offset=".55" stop-color="#eec1a3"/><stop offset="1" stop-color="#cf9576"/></radialGradient>' +
  '<linearGradient id="dmmite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".35" stop-color="#efe0c2"/><stop offset=".75" stop-color="#d8bf95"/><stop offset="1" stop-color="#b8996c"/></linearGradient>' +
  '<radialGradient id="dmhole" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#2a120c"/><stop offset=".7" stop-color="#5a2a1e"/><stop offset="1" stop-color="#a5604a"/></radialGradient>' +
  '<linearGradient id="dmshaft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#120c08"/><stop offset=".35" stop-color="#4a3a2e"/><stop offset=".5" stop-color="#2a1f17"/><stop offset="1" stop-color="#0e0906"/></linearGradient>' +
  '<radialGradient id="dmsebum" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#f2d77e"/><stop offset="1" stop-color="#c9a64e"/></radialGradient>' +
  '<linearGradient id="dmpillow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfaf6"/><stop offset=".6" stop-color="#e9e6dd"/><stop offset="1" stop-color="#c9c4b6"/></linearGradient>' +
  '<linearGradient id="dmbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dee2"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".55" stop-color="#e6eaed"/><stop offset="1" stop-color="#a9b1b8"/></linearGradient>' +
  '<radialGradient id="dmred" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d94a3e" stop-opacity=".75"/><stop offset="1" stop-color="#d94a3e" stop-opacity="0"/></radialGradient>' +
  '<filter id="dmsoft"><feGaussianBlur stdDeviation="4"/></filter><filter id="dmsoft2"><feGaussianBlur stdDeviation="1.6"/></filter>' +
  '<pattern id="dmweave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5 H6 M0 4.5 H6" stroke="#cfc9bb" stroke-width=".9"/><path d="M1.5 0 V6 M4.5 0 V6" stroke="#dcd7ca" stroke-width=".7"/></pattern>' +
  '</defs>';
// smooth sampler for a Catmull-Rom curve through pts (same curve LC.CR draws)
function crPt(p0, p1, p2, p3, u) { var u2 = u * u, u3 = u2 * u; return [0, 1].map(function (k) { return .5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3); }); }
function curve(pts, n) { var out = [], m = pts.length; for (var i = 0; i < m - 1; i++) for (var j = 0; j < n; j++) out.push(crPt(pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(m - 1, i + 2)], j / n)); out.push(pts[m - 1]); return out; }
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function dirAt(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function clipD(d, inner) { var id = "dmc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function solidD(d, fill, sw, vid) { return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (vid || 'lcv') + ')"/><path d="' + d + '" fill="#000" filter="url(#lcsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"/>'; }
function hatch(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#lch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }

// ════════ 1. THE FOLLICLE MITE, seen from above (traced from the micrograph «Haarbalgmilbe.jpg» and SEM pictures).
//  Local units: head (palps) at x = 0, tail at x = 300, body along +x. o.walk (phase, radians) swings the legs in the
//  mite's alternating gait, o.bend curves the body (+ to the right side), o.squeeze 0..1 narrows it (going into a follicle),
//  o.larva: six legs, shorter body. Width ≈ 1/6 of the length, as measured on the micrograph. ════════
function mite(x, y, s, rot, o) {
  o = o || {}; var t = now(), out = "", L = o.larva ? 210 : 300, sq = 1 - .28 * (o.squeeze || 0), bend = (o.bend || 0) + .06 * Math.sin(t * 2.1 + (o.seed || 0));
  // half-width profile along the body (fraction of L, half-width), from the micrograph
  var PROF = o.larva ? [[0, 10], [.03, 13], [.07, 14], [.1, 11], [.14, 18], [.25, 21], [.38, 20], [.5, 17], [.7, 13], [.86, 8], [.96, 4], [1, 0]]
                     : [[0, 10], [.025, 13], [.055, 15], [.08, 12], [.11, 19], [.17, 24], [.24, 25.5], [.3, 24.5], [.34, 22.5], [.45, 21], [.6, 19], [.73, 16], [.84, 12], [.92, 8], [.975, 4], [1, 0]];
  function hw(u) { for (var i = 1; i < PROF.length; i++) if (u <= PROF[i][0]) { var a = PROF[i - 1], b = PROF[i]; return lerp(a[1], b[1], (u - a[0]) / (b[0] - a[0])) * sq; } return 0; }
  // the centre line, bent by a constant curvature
  var N = 60, C = [], A = [], ang = 0, px = 0, py = 0;
  for (var i = 0; i <= N; i++) { C.push([px, py]); A.push(ang); var du = L / N; ang += bend * (i / N > .3 ? 1.6 : .2) / N; px += Math.cos(ang) * du; py += Math.sin(ang) * du; }
  function at(u, side) { var k = Math.min(N, Math.round(u * N)), p = C[k], a = A[k], w = hw(u) * side; return [p[0] - Math.sin(a) * w, p[1] + Math.cos(a) * w]; }
  function nrm(u) { return A[Math.min(N, Math.round(u * N))]; }
  // legs (drawn first, under the body): four pairs on the podosoma (three on a larva), each three short segments and claws
  var LEGU = o.larva ? [.15, .22, .29] : [.13, .18, .23, .28], walk = o.walk == null ? t * 7 : o.walk;
  [-1, 1].forEach(function (sd) {
    LEGU.forEach(function (u, j) {
      var b = at(u, sd * .9), a0 = nrm(u) + sd * Math.PI / 2, sw = Math.sin(walk + j * 1.6 + (sd > 0 ? Math.PI : 0)) * .35;
      var fan = (j - (LEGU.length - 1) / 2) * .42, a = a0 - sd * fan + sw, segs = [[0, 0]], ll = o.larva ? 6 : 7.5;
      var pts = [b], cx = b[0], cy = b[1], aa = a;
      for (var k = 0; k < 3; k++) { cx += Math.cos(aa) * ll; cy += Math.sin(aa) * ll; pts.push([cx, cy]); aa += sd * .22 * (k ? 1 : -.5); }
      out += line(pts, INK, 7.2) + line(pts, LEG, 5) + line(pts.slice(0, 2), MITEL, 1.6, ' opacity=".7"');
      // segment joints as slight bulges, the twin claws at the end
      for (k = 1; k < 3; k++) out += '<circle cx="' + f(pts[k][0]) + '" cy="' + f(pts[k][1]) + '" r="2.1" fill="' + MITED + '" opacity=".7"/>';
      var e = pts[3]; [-.5, .5].forEach(function (c) { out += line([e, [e[0] + Math.cos(aa + c) * 4.5, e[1] + Math.sin(aa + c) * 4.5]], "#7a5a34", 1.5); });
    });
  });
  // the body outline: down the left side, round the tail, up the right side
  var lft = [], rgt = [];
  for (i = 0; i <= 40; i++) { var u = i / 40; lft.push(at(u, -1)); rgt.push(at(u, 1)); }
  var body = lft.concat(rgt.reverse().slice(1, -1));
  if (o.shadow !== false) out = '<path d="' + CR(body, true, .5) + '" fill="#3a1d12" opacity=".28" filter="url(#dmsoft2)" transform="translate(4 7)"/>' + out;
  out += '<path d="' + CR(body, true, .5) + '" fill="url(#dmmite)" stroke="none"/>' + vol(body) ;
  var inner = "";
  // podosoma: the dorsal plate with fine granules and the gut shadow showing through the clear body
  for (i = 0; i < 26; i++) { var gu = .1 + rnd(i * 3 + 1) * .24, gs = (rnd(i * 7) - .5) * 1.6, gp = at(gu, gs); inner += '<circle cx="' + f(gp[0]) + '" cy="' + f(gp[1]) + '" r="' + f(1 + rnd(i) * 1.6) + '" fill="' + MITED + '" opacity=".55"/>'; }
  var gut = []; for (i = 0; i <= 12; i++) gut.push(at(.32 + i / 12 * .5, -.45)); for (i = 12; i >= 0; i--) gut.push(at(.32 + i / 12 * .5, .4));
  inner += '<path d="' + CR(gut, true) + '" fill="#c9a77a" opacity=".32" filter="url(#dmsoft2)"/>';
  // the opisthosoma: fine transverse rings, alternately dark and light, bowed toward the tail
  for (i = 0; i < 64; i++) { var ru = .34 + i / 64 * .63, l1 = at(ru, -1.05), r1 = at(ru, 1.05), m1 = at(ru + .006, 0);
    inner += '<path d="M' + f(l1[0]) + ' ' + f(l1[1]) + ' Q' + f(m1[0] + (m1[0] - (l1[0] + r1[0]) / 2) * 1.2) + ' ' + f(m1[1] + (m1[1] - (l1[1] + r1[1]) / 2) * 1.2) + ' ' + f(r1[0]) + ' ' + f(r1[1]) + '" stroke="' + (i % 2 ? "#a88a5e" : "#fff") + '" stroke-width="' + (i % 2 ? 1.1 : .9) + '" fill="none" opacity="' + (i % 2 ? .6 : .45) + '"/>'; }
  // the border between podosoma and opisthosoma, a shine down the back, the shade band on the lower side
  var b1 = at(.34, -1.05), b2 = at(.34, 1.05), bm = at(.355, 0); inner += line([b1, bm, b2], "#a88a5e", 1.6, ' opacity=".7"');
  var shine = []; for (i = 0; i <= 10; i++) shine.push(at(.12 + i / 10 * .75, -.45)); inner += line(shine, "#fff", 3.2, ' opacity=".55"');
  var shade = []; for (i = 0; i <= 10; i++) shade.push(at(.1 + i / 10 * .85, .78)); inner += hatch(shade, 7, .8);
  out += clipTo(body, inner);
  out += '<path d="' + CR(body, true, .5) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  // the gnathosoma: two rounded palps with the stylets between them
  var h = at(0, 0), ha = nrm(0);
  out += G('translate(' + f(h[0]) + ' ' + f(h[1]) + ') rotate(' + f(ha * 57.3) + ')',
    solid([[3, -14 * sq], [-5, -14 * sq], [-12, -8 * sq], [-11, -2], [-3, -1], [3, -5]], MITE, 1.6) + solid([[3, 14 * sq], [-5, 14 * sq], [-12, 8 * sq], [-11, 2], [-3, 1], [3, 5]], MITE, 1.6) +
    line([[-4, -12 * sq], [-9, -7 * sq]], "#a88a5e", 1) + line([[-4, 12 * sq], [-9, 7 * sq]], "#a88a5e", 1) +
    line([[0, -1.5], [-11, -.8]], "#8a6a40", 1.3) + line([[0, 1.5], [-11, .8]], "#8a6a40", 1.3) + '<circle cx="-7" cy="-8" r="1.2" fill="#8a6a40"/><circle cx="-7" cy="8" r="1.2" fill="#8a6a40"/>');
  return place(x, y, s, out, rot);
}
// the egg: spade/heart shaped, clear shell with the embryo showing (≈ a third of the mite's length)
function egg(x, y, s, rot, o) { o = o || {}; var k = o.hatch || 0, out = "";
  var P = [[0, -46], [12, -30], [20, -6], [18, 16], [9, 32], [0, 40], [-9, 32], [-18, 16], [-20, -6], [-12, -30]];
  out += solid(P, "#f7f1e2", 1.8) + '<ellipse cx="0" cy="8" rx="11" ry="20" fill="#e6d3ac" opacity=".7"/>' + '<ellipse cx="-6" cy="-18" rx="4" ry="10" fill="#fff" opacity=".8"/>';
  if (k > 0) out += line([[-16, 4], [-6, -2], [2, 6], [10, -2], [18, 4]], INK, 2) ;
  if (o.glow) out += '<ellipse cx="0" cy="0" rx="30" ry="52" fill="#ffe14a" opacity=".35" filter="url(#dmsoft)"/>';
  return place(x, y, s, out, rot); }

// ════════ 2. THE LID MARGIN CLOSE UP (the hook's view): the upper lid's skin at a low angle, its edge running across the
//  frame, the row of follicle openings along it and the thick lash shafts curving out of them toward the viewer.
//  Skin: pores, fine creases, soft blotches; each opening a dark pit with a raised rim. o.night tints it for the night,
//  o.red reddens the margin. Returns {svg, holes: [[x,y,angle],…]} in panel coordinates for placing the mites. ════════
function lidMargin(o) {
  o = o || {}; var t = now(), out = "", W = 640, H = 786;
  var EDGE = curve([[-40, 560], [120, 500], [300, 430], [480, 350], [690, 250]], 12);
  out += '<rect width="' + W + '" height="' + H + '" fill="url(#dmskin)"/>';
  // the lower part: the lid margin falls away (shadow), lower lid skin far below, out of focus
  var LOW = EDGE.concat([[700, 800], [-60, 800]]);
  out += shape(LOW, "#c88d70", 0) + '<path d="' + CR(LOW, true) + '" fill="#7b4a36" opacity=".35"/>';
  out += '<path d="' + CR(EDGE.map(function (p) { return [p[0] + 20, p[1] + 60]; }), false) + '" stroke="#e8b49a" stroke-width="40" fill="none" opacity=".5" filter="url(#dmsoft)"/>';
  // skin texture on the lid: soft light and dark blotches, fine creases running along the margin, pores
  for (var i = 0; i < 26; i++) { var bx = rnd(i * 5) * 680 - 20, by = rnd(i * 9) * 520 - 20; if (by > 560 - bx * .45) continue; out += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(20 + rnd(i) * 50) + '" ry="' + f(12 + rnd(i * 2) * 30) + '" fill="' + (i % 3 ? "#fff" : SKIND) + '" opacity="' + (i % 3 ? .18 : .22) + '" filter="url(#dmsoft)"/>'; }
  for (i = 0; i < 9; i++) { var off = 60 + i * 52, cr = EDGE.map(function (p, j) { return [p[0] - off * .42 + Math.sin(j * .7 + i) * 4, p[1] - off + Math.sin(j * .5 + i * 2) * 6]; }).filter(function (p, j) { return j % 3 === 0; });
    out += line(cr, SKIND, 1.6, ' opacity=".55"') + line(cr.map(function (p) { return [p[0], p[1] + 2.5]; }), "#fff", 1.2, ' opacity=".35"'); }
  for (i = 0; i < 160; i++) { var px = rnd(i * 13) * 660 - 10, py = rnd(i * 17) * 560 - 20; if (py > 545 - (px + 40) * .44) continue; var r = 1.2 + rnd(i * 3) * 2.4;
    out += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(r) + '" ry="' + f(r * .7) + '" fill="#a76a52" opacity=".55"/><ellipse cx="' + f(px - .6) + '" cy="' + f(py + r * .7) + '" rx="' + f(r) + '" ry="' + f(r * .4) + '" fill="#fff" opacity=".35"/>'; }
  // the margin: a rounded rim (light on top), the grey line, then the openings
  out += line(EDGE.map(function (p) { return [p[0], p[1] - 14]; }), "#fff", 10, ' opacity=".35" filter="url(#dmsoft2)"') + line(EDGE, "#9c5f48", 4) + line(EDGE.map(function (p) { return [p[0], p[1] + 5]; }), "#e39a8a", 6, ' opacity=".8"');
  if (o.red) out += '<path d="' + CR(EDGE, false) + '" stroke="' + RED + '" stroke-width="' + (34 * o.red) + '" fill="none" opacity=".45" filter="url(#dmsoft)"/>';
  // follicle openings in two staggered rows just above the edge, lashes out of them (back row first)
  var holes = [], lashes = "", pits = "";
  for (var row = 2; row >= 0; row--) for (i = 0; i < 14; i++) {
    var tt = .02 + (i + rnd(i * 5 + row) * .4) / 14 * .97 + row * .022, p = along(EDGE, tt), a = dirAt(EDGE, tt), up = 14 + row * 15;
    var hx = p[0] + Math.sin(a) * up, hy = p[1] - Math.cos(a) * up, sc = .75 + tt * .5;
    if (o.skip && o.skip.indexOf(i + row * 14) >= 0) { holes.push([hx, hy, a, sc]); }
    else holes.push([hx, hy, a, sc]);
    var rx = 10 * sc, ry = 4.6 * sc;
    pits += '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(a * 57.3) + ')"><ellipse cx="0" cy="1.5" rx="' + f(rx + 5) + '" ry="' + f(ry + 4) + '" fill="#f2c6ad"/><ellipse cx="0" cy="-1" rx="' + f(rx + 4) + '" ry="' + f(ry + 3) + '" fill="#fff" opacity=".35"/>' +
      '<ellipse cx="0" cy="0" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#dmhole)" stroke="' + INK + '" stroke-width="1.2"/></g>';
    if (o.noLash && o.noLash.indexOf(i + row * 14) >= 0) continue;
    // the lash: thick at the root, curving out and down toward the viewer (big because the camera is so close)
    var la = a + Math.PI / 2 + .1 + (rnd(i * 3 + row) - .5) * .3, Ll = (300 + rnd(i * 7 + row) * 160) * sc, w = 11 * sc;
    lashes += LC.lashSvg(hx, hy, la, Ll, w, [.35 + rnd(i + row * 3) * .35, .35], row === 2 ? "#3a2c22" : row ? "#2a1f18" : LASH);
    lashes += '<path d="' + CR([[hx - Math.cos(la + 1.57) * w * .2, hy], [hx + Math.cos(la) * 40 * sc, hy + Math.sin(la) * 40 * sc]], false) + '" stroke="#8a7462" stroke-width="' + f(w * .18) + '" opacity=".5"/>';
  }
  out += pits;
  var mites = typeof o.mites === "function" ? o.mites(holes) : "";
  out += mites + lashes;
  if (o.over) out += o.over(holes);
  if (o.night) out += '<rect width="' + W + '" height="' + H + '" fill="' + NIGHT + '" opacity="' + (.38 * o.night) + '"/>' + '<rect width="' + W + '" height="' + H + '" fill="#6f8fd0" opacity="' + (.1 * o.night) + '" style="mix-blend-mode:screen"/>';
  return { svg: out, holes: holes };
}

// ════════ 3. ONE LASH FOLLICLE IN LONG SECTION (after the textbook follicle diagram «Hair_follicle-en.svg» and eyelid
//  histology): the skin surface on top (epidermis with its cell rows over the dermis), the follicle going down at a slant,
//  its root sheath, the lash shaft, the bulb with the papilla and its vessel, the gland of Zeis opening into the follicle
//  with sebum. Mites sit head-down between the shaft and the wall. o.mites [[u, side, rot, scale, opts]], o.eggs,
//  o.swell 0..1 widens the follicle (crowding), o.loose 0..1 lifts the lash out, o.sebum 0..1 shows oil flowing. ════════
function follicleCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", sw = o.swell || 0, loose = o.loose || 0;
  // skin block: surface wavy at y=0, from x -320..320, down to 760
  var SURF = [[-340, 6], [-240, -4], [-140, 8], [-60, 0], [-34, 12], [34, 12], [60, 0], [150, 8], [250, -6], [340, 4]];
  var BLK = CR(SURF, false) + ' L340 800 L-340 800 Z', AIR = CR(SURF, false) + ' L340 -600 L-340 -600 Z';
  out += solidD(BLK, DERM, 2.2, 'lcs');
  var inner = "";
  // dermis: collagen waves and a few capillaries
  for (var i = 0; i < 26; i++) { var yy = 70 + i * 28, xo = rnd(i) * 40; inner += line([[-340, yy], [-260 + xo, yy - 8], [-180, yy + 6], [-100 + xo, yy - 6]], "#e4ae98", 2, ' opacity=".7"') + line([[100, yy + 10], [180 - xo, yy], [260, yy + 12], [340, yy]], "#e4ae98", 2, ' opacity=".7"'); }
  inner += line([[-330, 610], [-240, 590], [-150, 640], [-90, 700]], "#c9483e", 3, ' opacity=".7"') + line([[330, 560], [250, 600], [170, 590], [120, 660]], "#4a6f8a", 3, ' opacity=".55"');
  // epidermis: the top band with its cell rows and the horny layer on top
  var EPIL = SURF.map(function (p) { return [p[0], p[1] + 46]; });
  inner += '<path d="' + CR(SURF, false) + ' L340 50 ' + CR(EPIL.slice().reverse(), false).replace(/^M/, 'L') + ' Z" fill="' + EPI + '"/>';
  for (i = 0; i < 60; i++) { var ex = -330 + i * 11.2, ey = 16 + (i % 2) * 6; inner += '<ellipse cx="' + f(ex) + '" cy="' + f(ey + 10) + '" rx="5.2" ry="4" fill="#f1c0a8" stroke="' + EPID + '" stroke-width=".7"/><ellipse cx="' + f(ex + 5) + '" cy="' + f(ey + 24) + '" rx="5.2" ry="4.2" fill="#e4a88f" stroke="' + EPID + '" stroke-width=".7"/>'; }
  inner += line(SURF.map(function (p) { return [p[0], p[1] + 4]; }), "#f7dccd", 5);
  out += clipD(BLK, inner);
  // the follicle: an axis from the opening (0,10) slanting down to the bulb
  var AX = [[0, 8], [-8, 160], [-20, 330], [-34, 520], [-42, 600]], ax = curve(AX, 10);
  var lum = function (u) { return (u < .06 ? 70 - u * 160 : u < .5 ? 60 - (u - .06) * 50 : 38 - (u - .5) * 34) + sw * 34 * Math.max(0, 1 - u * 1.3); };
  var wall = function (u) { return lum(u) + 20; };
  function side(fn, sd, u0, u1) { var r = []; for (var k = 0; k <= 30; k++) { var u = u0 + (u1 - u0) * k / 30, p = along(ax, u), a = dirAt(ax, u); r.push([p[0] - Math.sin(a) * fn(u) * sd, p[1] + Math.cos(a) * fn(u) * sd]); } return r; }
  // the gland of Zeis: lobules of sebum cells beside the upper follicle, its duct into the lumen
  var GL = [], LOB = [[100, 110, 34], [158, 104, 30], [196, 150, 30], [190, 214, 32], [138, 250, 32], [92, 220, 30], [80, 164, 30]];
  for (i = 0; i < 70; i++) { var ga = i / 70 * 6.283, best = 0; LOB.forEach(function (L) { var dx = Math.cos(ga), dy = Math.sin(ga), cx = L[0] - 140, cy = L[1] - 175, b = cx * dx + cy * dy, c = cx * cx + cy * cy - L[2] * L[2], disc = b * b - c; if (disc > 0) best = Math.max(best, b + Math.sqrt(disc)); }); GL.push([140 + Math.cos(ga) * best, 175 + Math.sin(ga) * best]); }
  out += solid(GL, GLAND, 2, 'lcs');
  var gi = ""; for (i = 0; i < 9; i++) { var gx = 96 + (i % 3) * 44, gy = 128 + Math.floor(i / 3) * 44; gi += '<circle cx="' + gx + '" cy="' + gy + '" r="21" fill="' + (i % 2 ? "#f3dc8f" : GLAND) + '" stroke="' + GLANDD + '" stroke-width="1.4"/>'; for (var j = 0; j < 5; j++) gi += '<circle cx="' + f(gx - 10 + rnd(i * 9 + j) * 20) + '" cy="' + f(gy - 10 + rnd(i * 5 + j) * 20) + '" r="' + f(2 + rnd(j + i) * 3) + '" fill="#fff6c8" opacity=".9"/>'; }
  out += clipTo(GL, gi) + '<path d="' + CR(GL, true) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  out += solid([[76, 126], [50, 112], [30, 120], [32, 140], [64, 148]], SEBUM, 1.6);
  // root sheath (outer wall), then the lumen
  var WL = side(wall, -1, 0, 1), WR = side(wall, 1, 0, 1), LL = side(lum, -1, 0, .93), LR = side(lum, 1, 0, .93);
  out += solid(WL.concat(WR.slice().reverse()), SHEATH, 2, 'lcs');
  for (i = 0; i < 40; i++) { var su = .05 + i / 40 * .9, sp = along(ax, su), sa = dirAt(ax, su); [-1, 1].forEach(function (sd) { var r = lum(su) + 10; out += '<ellipse cx="' + f(sp[0] - Math.sin(sa) * r * sd) + '" cy="' + f(sp[1] + Math.cos(sa) * r * sd) + '" rx="3" ry="5" fill="#d79c84" opacity=".7" transform="rotate(' + f(sa * 57.3) + ' ' + f(sp[0] - Math.sin(sa) * r * sd) + ' ' + f(sp[1] + Math.cos(sa) * r * sd) + ')"/>'; }); }
  var LUM = LL.concat(LR.slice().reverse());
  out += shape(LUM, "#f9e6cf", 1.6) + '<path d="' + CR(LUM, true) + '" fill="url(#lcin)"/>';
  // sebum in the lumen: oil drops, more when o.sebum
  var sb = o.sebum == null ? .5 : o.sebum, oil = "";
  for (i = 0; i < 30 * sb + 6; i++) { var ou = .04 + rnd(i * 3) * .4, op = along(ax, ou), oa = dirAt(ax, ou), os = (rnd(i * 7) - .5) * 2 * lum(ou) * .8, drift = ((t * .05 + rnd(i)) % 1) * .0;
    oil += '<circle cx="' + f(op[0] - Math.sin(oa) * os) + '" cy="' + f(op[1] + Math.cos(oa) * os) + '" r="' + f(3 + rnd(i) * 5) + '" fill="url(#dmsebum)" stroke="' + GLANDD + '" stroke-width=".8"/>'; }
  // the bulb and papilla at the bottom
  var bp = along(ax, 1), ba = dirAt(ax, 1) * 57.3 - 90;
  out += G('translate(' + f(bp[0]) + ' ' + f(bp[1]) + ') rotate(' + f(ba) + ')', solid([[-34, -40], [-38, 0], [-26, 30], [0, 40], [26, 30], [38, 0], [34, -40]], BULB, 2) + '<ellipse cx="0" cy="12" rx="14" ry="20" fill="' + PAPI + '" stroke="' + INK + '" stroke-width="1.4"/>' + line([[0, 32], [4, 70]], RED, 3));
  // the lash shaft from the bulb up through the lumen and out of the skin, a little loose with o.loose
  var shaftU = [], shaftL = []; var lift = loose * 90;
  for (i = 0; i <= 30; i++) { var u = i / 30 * .96, p = along(ax, u), a = dirAt(ax, u), w = 12 - u * 2; shaftU.push([p[0] - Math.sin(a) * w + Math.cos(a) * -lift, p[1] + Math.cos(a) * w - lift]); shaftL.push([p[0] + Math.sin(a) * w + Math.cos(a) * -lift, p[1] - Math.cos(a) * w - lift]); }
  var out2 = [[shaftU[0][0], shaftU[0][1]], [shaftU[0][0] + 30, shaftU[0][1] - 160], [shaftU[0][0] + 130, shaftU[0][1] - 300]];
  var mites = "";
  (o.mites || []).forEach(function (m, k) { var u = m[0], p = along(ax, u), a = dirAt(ax, u), sdx = m[1] * (lum(u) * .55), mx = p[0] - Math.sin(a) * sdx, my = p[1] + Math.cos(a) * sdx;
    mites += mite(mx, my, m[3] || .42, a * 57.3 + 180 + (m[2] || 0), Object.assign({ seed: k * 1.7, walk: t * 1.5 + k, squeeze: .6 }, m[4] || {})); });
  var eggs = ""; (o.eggs || []).forEach(function (e, k) { var p = along(ax, e[0]), a = dirAt(ax, e[0]), sdx = e[1] * lum(e[0]) * .6; eggs += egg(p[0] - Math.sin(a) * sdx, p[1] + Math.cos(a) * sdx, e[2] || .42, a * 57.3 + 90 + (e[3] || 0), e[4]); });
  var lumIn = oil + eggs + '<path d="' + CR(shaftU.concat(shaftL.slice().reverse()), true) + '" fill="url(#dmshaft)" stroke="' + INK + '" stroke-width="1.6"/>' + line(shaftU.map(function (p, k) { return [p[0] + 3, p[1]]; }).filter(function (p, k) { return k % 2 === 0; }), "#6a5a4c", 2, ' opacity=".6"') + mites;
  out += clipTo(LUM.concat(), lumIn);
  // mites whose tails stick out above the skin are drawn again over the surface (their rear half)
  // mites near the opening stick their tails out above the skin: draw them again, clipped to the air above the surface
  var outside = ""; (o.mites || []).forEach(function (m, k) { if (m[0] > .32) return; var u = m[0], p = along(ax, u), a = dirAt(ax, u), sdx = m[1] * (lum(u) * .55);
    outside += mite(p[0] - Math.sin(a) * sdx, p[1] + Math.cos(a) * sdx, m[3] || .42, a * 57.3 + 180 + (m[2] || 0), Object.assign({ seed: k * 1.7, walk: t * 1.5 + k, squeeze: .6 }, m[4] || {})); });
  if (outside) out += clipD(AIR, outside);
  // the shaft above the skin, curving away up-right
  out += LC.lashSvg(shaftU[0][0] + 12 - lift * .2, -lift + 4, -1.25, 330, 26, .55, LASH);
  out += '<path d="' + CR(SURF, false) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return place(x, y, s, out);
}

// ════════ 4. THE EYE WITH DEMODEX BLEPHARITIS: LC.eyeFront plus a swollen red lid margin and the collarettes (waxy
//  sleeves round the lash bases, the sign doctors look for), some lashes gone, crusts. Same lash bases as eyeFront. ════════
function eyeBleph(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, out = LC.eyeFront(0, 0, 1, { curl: .45, gap: .22 * k, look: [0, .05] });
  var UP = [[-150, 6], [-128, -18], [-96, -44], [-52, -64], [0, -72], [50, -66], [98, -46], [132, -20], [152, 2]], UPs = curve(UP, 8);
  var LO = [[152, 2], [118, 22], [64, 36], [4, 40], [-58, 34], [-112, 22], [-150, 6]];
  out += '<path d="' + CR(UP, false) + '" stroke="#d2443a" stroke-width="' + (18 * k) + '" fill="none" opacity=".5" filter="url(#dmsoft)"/>' + '<path d="' + CR(LO, false) + '" stroke="#d2443a" stroke-width="' + (12 * k) + '" fill="none" opacity=".4" filter="url(#dmsoft)"/>';
  out += LC.line(UP, "#b23a30", 2.2, ' opacity="' + (.8 * k) + '"');
  // collarettes at the lash bases: the same bases and angles as eyeFront's upper lashes (curl .45)
  for (var i = 0; i < 96; i++) { var t2 = .05 + i / 96 * .93; if (rnd(i + 500) < .22 * k) continue; if (rnd(i * 3 + 77) > .55 * k) continue;
    var p2 = along(UPs, t2), nrm = dirAt(UPs, t2) - Math.PI / 2, out2 = (t2 - .35) * .9, down = Math.PI / 2 + .25 + out2 * .5, upA = nrm + out2 * .6, a4 = lerp(down, upA, .45) + (rnd(i * 7) - .5) * .18;
    var len = 9 + rnd(i) * 9, cx = p2[0] + Math.cos(a4) * (len / 2 + 1), cy = p2[1] - 1.5 + Math.sin(a4) * (len / 2 + 1);
    var hl = len / 2, rag = ''; for (var q = 0; q <= 6; q++) rag += ' L' + f(hl + (q % 2 ? 2.6 : -.4) + rnd(i * 9 + q) * 1.6) + ' ' + f(-3.4 + q * 1.13);
    out += '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(a4 * 57.3) + ')"><path d="M' + f(-hl) + ' -4.6 L' + f(hl) + ' -3.4' + rag + ' L' + f(-hl) + ' 4.6 Q' + f(-hl - 2) + ' 0 ' + f(-hl) + ' -4.6 Z" fill="#f6eed8" fill-opacity=".82" stroke="#8a7a5a" stroke-width=".8"/>' +
      '<path d="M' + f(-hl + 1) + ' -2.6 L' + f(hl - 1) + ' -1.8" stroke="#fff" stroke-width="1.1" opacity=".9"/><path d="M' + f(-hl + 2) + ' 3 L' + f(hl - 2) + ' 2.4" stroke="#b8a678" stroke-width=".9" opacity=".7"/></g>'; }
  // crusts on the margin
  for (i = 0; i < 9; i++) { var cp = along(UPs, .12 + i * .09); out += '<ellipse cx="' + f(cp[0]) + '" cy="' + f(cp[1] + 2) + '" rx="' + f(3 + rnd(i) * 3) + '" ry="2.2" fill="#e9d9a8" stroke="#a08a5a" stroke-width=".7"/>'; }
  return place(x, y, s, out);
}

// ════════ 5. PROPS ════════
// a pillow corner, cotton weave, a seam and a fold, with fallen lashes on it (the root bulb white at one end)
function pillow(x, y, s, o) { o = o || {}; var out = "";
  var P = [[-300, -260], [280, -300], [330, -40], [310, 280], [-280, 300], [-320, 20]];
  out += shape(P, "url(#dmpillow)", 2.2) + clipTo(P, '<rect x="-340" y="-320" width="700" height="640" fill="url(#dmweave)" opacity=".8"/>' +
    '<path d="' + CR([[-320, 120], [-100, 60], [120, 90], [330, 30]], false) + '" stroke="#bfb9aa" stroke-width="22" fill="none" opacity=".5" filter="url(#dmsoft)"/>' +
    '<path d="' + CR([[-320, 130], [-100, 70], [120, 100], [330, 40]], false) + '" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>' +
    line([[-292, -220], [270, -258]], "#b7b1a2", 2, ' stroke-dasharray="7 6"')) + vol(P, 'lcs');
  (o.lashes || [[0, 0, -.3, 1]]).forEach(function (q, i) { var a = q[2], L = 150 * (q[3] || 1), sx = q[0] - Math.cos(a) * L / 2, sy = q[1] - Math.sin(a) * L / 2;
    out += '<path d="' + CR([[sx + 3, sy + 4], [sx + Math.cos(a) * L * .5 + 3, sy + Math.sin(a) * L * .5 + 9], [sx + Math.cos(a) * L + 3, sy + Math.sin(a) * L + 4]], false) + '" stroke="#8d877a" stroke-width="5" fill="none" opacity=".35" filter="url(#dmsoft2)"/>';
    out += LC.lashSvg(sx, sy, a, L, 6, .45, LASH) + '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="7" ry="5" fill="#f4ecd6" stroke="#8a7a5a" stroke-width="1" transform="rotate(' + f(a * 57.3) + ' ' + f(sx) + ' ' + f(sy) + ')"/>'; });
  return place(x, y, s, out); }
// a cotton pad (lid cleansing): fibrous round with quilted dots, damp on one edge
function pad(x, y, s, rot) { var out = "", P = []; for (var i = 0; i < 24; i++) { var a = i / 24 * 6.283, r = 70 + (rnd(i) - .5) * 4; P.push([Math.cos(a) * r, Math.sin(a) * r * .9]); }
  out += solid(P, "#fbfaf5", 2, 'lcs'); var fib = ""; for (i = 0; i < 90; i++) { var fx = (rnd(i * 3) - .5) * 130, fy = (rnd(i * 5) - .5) * 110, fa = rnd(i * 7) * 6.28; fib += line([[fx, fy], [fx + Math.cos(fa) * 10, fy + Math.sin(fa) * 6]], "#d9d6cc", 1); }
  for (i = 0; i < 25; i++) fib += '<circle cx="' + f(-60 + (i % 5) * 30) + '" cy="' + f(-50 + Math.floor(i / 5) * 26) + '" r="3" fill="#e4e0d4"/>';
  fib += '<ellipse cx="-30" cy="30" rx="50" ry="30" fill="#bcd6e2" opacity=".45" filter="url(#dmsoft)"/>';
  out += clipTo(P, fib); return place(x, y, s, out, rot); }
// an eye-drop bottle (after product photos): white squeeze body with shoulders, the nozzle, the ribbed cap beside it, label
function drops(x, y, s, o) { o = o || {}; var out = "";
  var B = [[-48, -40], [-50, 120], [-44, 150], [44, 150], [50, 120], [48, -40], [36, -66], [14, -80], [-14, -80], [-36, -66]];
  out += solid(B, "url(#dmbottle)", 2.2);
  out += solid([[-14, -80], [-12, -110], [-6, -136], [6, -136], [12, -110], [14, -80]], "#f4f6f8", 2) + line([[-4, -130], [-6, -96]], "#fff", 2);
  out += '<rect x="-46" y="10" width="92" height="96" rx="6" fill="#f6f1e4" stroke="' + INK + '" stroke-width="1.6"/><rect x="-46" y="10" width="92" height="22" fill="' + BLUE + '"/><text x="0" y="62" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#2a2016">نقط</text><text x="0" y="86" text-anchor="middle" style="font:700 13px \'Noto Sans\';fill:#6d6a64">eye drops</text>';
  out += line([[-34, -30], [-36, 130]], "#fff", 4, ' opacity=".7"');
  if (o.drop) { var dy = 40 * ((now() * .8) % 1); out += LC.drop(0, -150 + dy, 8); }
  return place(x, y, s, out); }
// a bed at night, side view: frame, mattress, pillow, blanket (the sleeper is the person kit lying on it)
function bed(x, y, s) { var out = "";
  out += solid([[-300, 40], [300, 40], [300, 70], [-300, 70]], "#8a6a4a", 2) + solid([[-320, -120], [-300, -120], [-300, 120], [-320, 120]], "#7a5a3a", 2) + solid([[-300, 70], [-288, 70], [-288, 120], [-300, 120]], "#6a4a2e", 2) + solid([[288, 70], [300, 70], [300, 120], [288, 120]], "#6a4a2e", 2);
  out += solid([[-298, -6], [298, -6], [302, 40], [-298, 40]], "#e8e3d6", 2, 'lcs');
  return place(x, y, s, out); }
function pillowSide(x, y, s) { return place(x, y, s, solid([[-70, -10], [-40, -30], [50, -28], [76, -6], [60, 18], [-60, 18]], "url(#dmpillow)", 2, 'lcs') + line([[-40, 2], [40, 0]], "#cfc9bb", 2)); }
function blanket(x, y, s, w) { var out = solid([[0, -38], [w * .3, -46], [w * .7, -40], [w, -30], [w + 12, 10], [w, 40], [0, 40], [-12, 0]], "#4f6d8f", 2.2, 'lcs');
  for (var i = 0; i < 5; i++) out += line([[w * (.12 + i * .18), -40], [w * (.16 + i * .18), 30]], "#3c5875", 2, ' opacity=".6"');
  return place(x, y, s, out); }
function moon(x, y, r) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#f6efcf" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x + r * .45) + '" cy="' + f(y - r * .2) + '" r="' + f(r * .85) + '" fill="' + NIGHT + '"/>'; }
function ruler(x, y, s, mm) { var out = solidD('M-10 -30 H' + (mm * 300 + 10) + ' V30 H-10 Z', "#f3e7c4", 2, 'lcs');
  for (var i = 0; i <= mm * 10; i++) { var xx = i * 30, h = i % 10 === 0 ? 26 : i % 5 === 0 ? 18 : 11; out += line([[xx, -30], [xx, -30 + h]], INK, i % 10 === 0 ? 2 : 1.2); }
  for (i = 0; i <= mm; i++) out += '<text x="' + (i * 300) + '" y="22" text-anchor="middle" style="font:700 16px \'Noto Sans\';fill:#2a2016">' + i + '</text>';
  return place(x, y, s, out); }

return { DEFS: DEFS, mite: mite, egg: egg, lidMargin: lidMargin, follicleCut: follicleCut, eyeBleph: eyeBleph, pillow: pillow, pad: pad, drops: drops,
  bed: bed, pillowSide: pillowSide, blanket: blanket, moon: moon, ruler: ruler, curve: curve, along: along,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, NIGHT: NIGHT, RED: RED } };
})();
