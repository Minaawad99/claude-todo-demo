// ── «ليه الستات عندهم شعر في الجسم؟» — shots. Skin and follicles from draw.js (LZ.*, the laser episode's cut-open skin with
// vellus hair added), people from the shared person kit. Camera: the «طب إزاي؟» hold-then-fly. Line 15 is the bio ad:
// the panel blurs, a phone with the channel's profile slides up, a hand taps the bio link, then the blur lifts (adOverlay).
var FX = [.14, .38, .62, .86], BX = 40, BY = 330, BW = 540;
var W = [320, 470, 1.0], F = [228, 470, 1.75], B = [190, 560, 2.5], WIDE = [320, 393, 1];
var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
var HAIR = "#3b2519", ANDRO = "#c9822f";

// the skin block: every follicle vellus (v 1) unless given; mid = the second follicle's own options
function block(mid, all, o) {
  var fol = FX.map(function (x, i) { return Object.assign({ x: x, v: 1 }, all || {}, i === 1 ? mid || {} : {}); });
  return LZ.skinBlock(BX, BY, BW, fol, Object.assign({ v: 1 }, o || {})).svg;
}
var MIDX = BX + FX[1] * BW;   // x of the follicle we follow (where it meets the skin)
// a face: the kit's head, breathing, tilting and blinking
function head(x, y, s, fc, of, col) {
  var t = window.__t, bl = Math.sin(t * 2.3 + x) > .965 ? .05 : (fc && fc.eyes) || 1;
  return PERSON.head([x, y + 1.5 * Math.sin(t * 1.6 + x)], s, 2.5 * Math.sin(t * 1.1 + x), { face: Object.assign({}, fc || {}, { eyes: bl }), _of: of || WOMAN }, col || WCOL);
}
// two or three dark terminal hairs on the chin of a head drawn at (x, y) scale s; k 0..1 grows them
function chinHairs(x, y, s, k, n) {
  if (k <= 0) return ""; var g = "", P = [[-5, 23.5, -.5], [1, 25.6, .1], [6, 23.2, .6]];
  for (var i = 0; i < (n || 3); i++) { var p = P[i], bx = x + p[0] * s, by = y + p[1] * s, L = (8 + 2 * (i % 3)) * s * k, a = Math.PI / 2 + p[2] + .1 * Math.sin(window.__t * 2 + i);
    g += '<path d="M' + f(bx) + ' ' + f(by) + ' q' + f(Math.cos(a) * L * .6 + 2 * s) + ' ' + f(Math.sin(a) * L * .5) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + HAIR + '" stroke-width="' + f(.95 * s) + '" fill="none" stroke-linecap="round"/>'; }
  return g;
}
// an ant walking (real anatomy: head with mandibles and elbowed antennae, thorax with 6 legs, petiole, gaster), seen from above-side
function ant(x, y, s, t, dir) {
  dir = dir || 1; var g = "", ph = t * 9, C2 = "#4a2a1a";
  for (var i = 0; i < 3; i++) for (var sd = -1; sd <= 1; sd += 2) { var sw = Math.sin(ph + i * 2.1 + (sd > 0 ? Math.PI : 0)) * 5, bx = -4 + i * 6;
    g += '<path d="M' + bx + ' 2 L' + f(bx + (i - 1) * 7 + sw) + ' ' + (sd > 0 ? 10 : 6) + ' L' + f(bx + (i - 1) * 12 + sw * 1.4) + ' 16" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'; }
  g += '<ellipse cx="-20" cy="0" rx="13" ry="9" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/>' + '<ellipse cx="-20" cy="0" rx="13" ry="9" fill="url(#vol)"/>';   // gaster
  g += '<circle cx="-7" cy="1" r="3" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.2"/>';   // petiole
  g += '<ellipse cx="3" cy="0" rx="9" ry="5.5" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="3" cy="0" rx="9" ry="5.5" fill="url(#vol)"/>';   // thorax
  g += '<ellipse cx="17" cy="-1" rx="7" ry="6.5" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="17" cy="-1" rx="7" ry="6.5" fill="url(#vol)"/><circle cx="20" cy="-3" r="1.4" fill="#111"/>';
  var aw = Math.sin(t * 5) * 2; g += '<path d="M20 -6 L26 -14 L33 ' + f(-12 + aw) + ' M18 -6 L22 -15 L30 ' + f(-18 - aw) + '" stroke="' + INK + '" stroke-width="1.3" fill="none"/><path d="M23 2 l5 2 M23 0 l5 -1" stroke="' + INK + '" stroke-width="1.4"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * dir) + ' ' + f(s) + ')">' + g + '</g>';
}
// an androgen molecule (testosterone's skeleton: three six-rings and a five-ring, a =O and an –OH), ball and stick
function steroid(x, y, s, k, glow) {
  if (k <= 0) return ""; var a = 14, r3 = Math.sqrt(3), pts = [], edges = [];
  function hex(cx, cy) { var v = []; for (var i = 0; i < 6; i++) { var an = (90 + 60 * i) * Math.PI / 180; v.push([cx + a * Math.cos(an), cy - a * Math.sin(an)]); } return v; }
  var A = hex(0, 0), Bh = hex(r3 * a, 0), Ch = hex(1.5 * r3 * a, -1.5 * a);
  var c1 = Ch[4], c2 = Ch[5], mx = (c1[0] + c2[0]) / 2 + a * .95, my = (c1[1] + c2[1]) / 2 - a * .2, D = [c2, [mx + 2, my + a * .85], [mx + a * .55, my - a * .1], [mx - 2, my - a * .95], c1];
  [A, Bh, Ch].forEach(function (v) { for (var i = 0; i < 6; i++) edges.push([v[i], v[(i + 1) % 6]]); });
  for (var i = 0; i < 4; i++) edges.push([D[i], D[i + 1]]);
  var O1 = [A[2][0] - a * .9, A[2][1] + a * .5], OH = [D[2][0] + a, D[2][1] - a * .3];
  edges.push([A[2], O1]); edges.push([D[2], OH]);
  var g = glow ? '<circle cx="' + f(a * 1.6) + '" cy="' + f(-a * .6) + '" r="' + f(a * 3.4 * (1 + .06 * Math.sin(window.__t * 4))) + '" fill="' + ANDRO + '" opacity=".22"/>' : "";
  edges.forEach(function (e) { g += '<path d="M' + f(e[0][0]) + ' ' + f(e[0][1]) + ' L' + f(e[1][0]) + ' ' + f(e[1][1]) + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M' + f(e[0][0]) + ' ' + f(e[0][1]) + ' L' + f(e[1][0]) + ' ' + f(e[1][1]) + '" stroke="#e6b25c" stroke-width="1.8" stroke-linecap="round"/>'; });
  A.concat(Bh, Ch, D).forEach(function (p) { g += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3.4" fill="' + ANDRO + '" stroke="' + INK + '" stroke-width="1.1"/>'; });
  g += '<circle cx="' + f(O1[0]) + '" cy="' + f(O1[1]) + '" r="5" fill="#c4473a" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(OH[0]) + '" cy="' + f(OH[1]) + '" r="5" fill="#c4473a" stroke="' + INK + '" stroke-width="1.2"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(8 * Math.sin(window.__t * .9 + x)) + ') scale(' + f(s * pop(k)) + ') translate(' + f(-a * 1.6) + ' ' + f(a * .6) + ')', g);
}
// androgen molecules riding the blood vessel at the bottom of the dermis; dock 0..1 pulls them to the followed follicle's bulb
function andros(n, k, dock, t) {
  var g = "", vy = BY + 26 + 250 - 4, bx = MIDX - .18 * 268, by = BY + 268 - 14;
  for (var i = 0; i < n; i++) { var u = ((t * .08 + i / n) % 1), x = BX + 20 + u * (BW - 40), y = vy - 10 + 6 * Math.sin(t * 2 + i);
    var dk = clamp(dock * 1.6 - (i % 3) * .3); if (i < 3) { x = lerp(x, bx - 20 + i * 18, dk); y = lerp(y, by + 18 - (i % 2) * 12, dk); }
    g += steroid(x, y, .42, k, dk > .9); }
  return g;
}
// a big hair close-up (shaving): skin at y0, the hair rising to a tapered tip, or cut flat at cutY; regrow 0..1 after the cut
function bigHair(x, y0, len, o) {
  o = o || {}; var w = 26, g = "", top = y0 - len, cut = o.cut != null ? o.cut : null, sw = 3 * Math.sin(window.__t * 1.6);
  g += '<rect x="-400" y="' + f(y0) + '" width="1440" height="420" fill="#e4a593"/><rect x="-400" y="' + f(y0) + '" width="1440" height="38" fill="#d9907d"/>';
  g += '<path d="M-400 ' + f(y0) + ' Q160 ' + f(y0 - 6) + ' 320 ' + f(y0) + ' T1040 ' + f(y0) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  // the follicle under the skin
  g += '<path d="M' + f(x - w * .9) + ' ' + f(y0) + ' L' + f(x - w * .9) + ' ' + f(y0 + 200) + ' Q' + f(x) + ' ' + f(y0 + 250) + ' ' + f(x + w * .9) + ' ' + f(y0 + 200) + ' L' + f(x + w * .9) + ' ' + f(y0) + '" fill="#f6d9cd" stroke="' + INK + '" stroke-width="2"/>';
  var shaft;
  if (cut == null) shaft = [[x - w / 2, y0 + 190], [x - w / 2, y0 - len * .55], [x - w * .18 + sw, top + 14], [x + sw, top], [x + w * .18 + sw, top + 14], [x + w / 2, y0 - len * .55], [x + w / 2, y0 + 190]];
  else { var ct = cut - (o.regrow || 0) * 70; shaft = [[x - w / 2, y0 + 190], [x - w / 2, ct + 3], [x - w / 2 + 3, ct], [x + w / 2 - 3, ct], [x + w / 2, ct + 3], [x + w / 2, y0 + 190]]; }
  g += '<path d="M' + shaft.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += '<path d="M' + shaft.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>';
  for (var j = 0; j < 10; j++) { var yy = y0 + 170 - j * (len + 150) / 11; if (cut != null && yy < cut - (o.regrow || 0) * 70 + 8) break; if (cut == null && yy < top + 30) break; g += '<path d="M' + f(x - w / 2 + 3) + ' ' + f(yy) + ' l' + f(w - 6) + ' -5" stroke="#6e4a33" stroke-width="1.6"/>'; }   // cuticle scales
  return g;
}
// a safety razor seen from the side: handle and head with the blade edge, at (x, y) (blade edge point), angle in deg
function razor(x, y, s, ang) {
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + f(s) + ')">' +
    '<rect x="-12" y="-150" width="24" height="140" rx="10" fill="#8a929c" stroke="' + INK + '" stroke-width="2.4"/><rect x="-12" y="-150" width="24" height="140" rx="10" fill="url(#vol)"/>' +
    '<path d="M-12 -120 h24 M-12 -100 h24 M-12 -80 h24 M-12 -60 h24" stroke="#5d646c" stroke-width="2"/>' +
    '<path d="M-70 -14 L70 -14 L76 0 L-76 0 Z" fill="#c9ced4" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M-78 0 L78 0" stroke="#eef3f7" stroke-width="3"/><path d="M-60 -20 h120" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
}
// a retro radio (analogy): body, grille, tuning window, volume knob turned by k, sound arcs as loud as v
function radio(x, y, s, k, v, t) {
  var g = '<rect x="-120" y="-70" width="240" height="140" rx="22" fill="#b8643f" stroke="' + INK + '" stroke-width="3"/><rect x="-120" y="-70" width="240" height="140" rx="22" fill="url(#vol)"/>' +
    '<path d="M-60 -70 L-20 -118 M60 -70 L90 -112" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="-114" r="5" fill="' + INK + '"/>' +
    '<rect x="-100" y="-50" width="110" height="100" rx="10" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) g += '<circle cx="' + (-88 + j * 26) + '" cy="' + (-34 + i * 17) + '" r="5" fill="#7a5a44"/>';
  g += '<rect x="24" y="-50" width="80" height="34" rx="5" fill="#f4ecd4" stroke="' + INK + '" stroke-width="2"/><path d="M32 -33 h64" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + f(50 + 30 * Math.sin(t * .3)) + ' -48 v30" stroke="' + ORANGE + '" stroke-width="2.4"/>';
  var ka = -130 + 260 * k; g += '<circle cx="64" cy="24" r="24" fill="#3a3d44" stroke="' + INK + '" stroke-width="2.4"/><circle cx="64" cy="24" r="24" fill="url(#vol)"/><path d="M64 24 L' + f(64 + 18 * Math.sin(ka * Math.PI / 180)) + ' ' + f(24 - 18 * Math.cos(ka * Math.PI / 180)) + '" stroke="#f4ecd4" stroke-width="4" stroke-linecap="round"/>';
  g += T("الصوت", 64, 66, 13, "#f4ecd4", 800);
  for (var r = 0; r < 3; r++) { var u = (t * .9 + r / 3) % 1, rr = 140 + u * 90, op = v * (1 - u); if (op > .02) g += '<path d="M' + f(-rr * .5) + ' ' + f(-rr * .87) + ' A' + rr + ' ' + rr + ' 0 0 0 ' + f(-rr * .5) + ' ' + f(rr * .87) + '" transform="translate(70 0) scale(-1 1) translate(-70 0)" stroke="' + BLUE + '" stroke-width="' + f(2 + 5 * v) + '" fill="none" opacity="' + f(op) + '"/>'; }
  for (var n = 0; n < 4; n++) { var u2 = (t * .5 + n / 4) % 1, nx = 150 + 60 * u2 + 14 * Math.sin(t * 3 + n), ny = -40 - 120 * u2; g += G('translate(' + f(nx) + ' ' + f(ny) + ')', '<path d="M0 0 v-26 l14 -5 v24" stroke="' + INK + '" stroke-width="2.6" fill="none"/><ellipse cx="-4" cy="1" rx="6" ry="4.5" fill="' + INK + '"/><ellipse cx="10" cy="-6" rx="6" ry="4.5" fill="' + INK + '"/>', (.15 + .85 * v) * (1 - u2)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// a DNA double helix (genes), turning slowly
function dna(x, y, h, t, k) {
  if (k <= 0) return ""; var g = "", n = 15, cols = [ORANGE, BLUE, OLIVE, "#c9a13f"];
  for (var i = 0; i < n; i++) { var yy = y - h / 2 + i * h / (n - 1), a = i * .62 + t * 1.2, x1 = x + 46 * Math.sin(a), x2 = x - 46 * Math.sin(a), z = Math.cos(a);
    g += '<path d="M' + f(x1) + ' ' + f(yy) + ' L' + f(x2) + ' ' + f(yy) + '" stroke="' + cols[i % 4] + '" stroke-width="5" opacity="' + f(.55 + .45 * Math.abs(z)) + '"/>';
    g += '<circle cx="' + f(x1) + '" cy="' + f(yy) + '" r="' + f(6 + 2 * z) + '" fill="#8fa9c7" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(x2) + '" cy="' + f(yy) + '" r="' + f(6 - 2 * z) + '" fill="#8fa9c7" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return appear(k, g);
}
// a dial (sensitivity) 0..1
function dial(x, y, r, v, txt) {
  var a = (-120 + 240 * v) * Math.PI / 180;
  return '<g data-flat="1"><path d="M' + f(x - r * .87) + ' ' + f(y + r * .5) + ' A' + r + ' ' + r + ' 0 1 1 ' + f(x + r * .87) + ' ' + f(y + r * .5) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>' +
    '<path d="M' + f(x + r * .5) + ' ' + f(y - r * .87) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r * .87) + ' ' + f(y + r * .5) + '" stroke="' + ORANGE + '" stroke-width="7" fill="none"/>' +
    '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + r * .8 * Math.sin(a)) + ' ' + f(y - r * .8 * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="6" fill="' + INK + '"/></g>' + T(txt, x, y + r * .9 + 20, 20, INK, 800);
}
// a woman's front with the organs that make androgens drawn through her: kidneys with the adrenal caps, the womb with both ovaries
function womanOrgans(x, y, s, kO, kA, t) {
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", look: [0, .3] } }).svg;
  var g = '<g opacity=".93">', u = function (dx, dy) { return [x + dx * s, y + dy * s]; };
  // the kidneys (bean shapes) and the adrenal glands sitting on top of them like caps
  [-1, 1].forEach(function (sd) {
    var c = u(sd * 15, -50), kid = [];
    for (var i = 0; i < 16; i++) { var an = i / 16 * Math.PI * 2, rr = 1 - (Math.cos(an) * sd < -.6 ? .25 : 0); kid.push([c[0] + Math.cos(an) * 6.5 * s * rr, c[1] + Math.sin(an) * 12 * s]); }
    g += solid(kid, "#a4513f", 1.8);
    var ad = [u(sd * 10, -62), u(sd * 15, -70), u(sd * 21, -63), u(sd * 18, -60), u(sd * 12, -60)];
    g += solid(ad, kA > 0 ? LZ.mix("#d9b860", ANDRO, kA) : "#d9b860", 1.6);
    if (kA > 0) g += '<circle cx="' + f(u(sd * 15, -65)[0]) + '" cy="' + f(u(sd * 15, -65)[1]) + '" r="' + f(12 * s * (1 + .15 * Math.sin(t * 5))) + '" fill="' + ANDRO + '" opacity="' + f(.3 * kA) + '"/>';
  });
  // the womb (an upside-down pear), the tubes and the ovaries
  var wb = [u(0, -14), u(-5, -19), u(-7.5, -28), u(-7, -36), u(0, -38), u(7, -36), u(7.5, -28), u(5, -19)];
  g += solid(wb, "#c97a6e", 1.8);
  [-1, 1].forEach(function (sd) {
    var tube = [u(sd * 6.5, -35), u(sd * 12, -38), u(sd * 18, -34), u(sd * 19, -28)]; g += '<path d="' + CRd(tube, false) + '" stroke="' + INK + '" stroke-width="' + f(3.2 * s) + '" fill="none" stroke-linecap="round"/><path d="' + CRd(tube, false) + '" stroke="#d99a8c" stroke-width="' + f(1.8 * s) + '" fill="none" stroke-linecap="round"/>';
    var oc = u(sd * 15, -26), ov = []; for (var i = 0; i < 12; i++) { var an = i / 12 * Math.PI * 2; ov.push([oc[0] + Math.cos(an) * 4.5 * s, oc[1] + Math.sin(an) * 3 * s]); }
    g += solid(ov, kO > 0 ? LZ.mix("#e8c0a8", ANDRO, kO) : "#e8c0a8", 1.6);
    if (kO > 0) g += '<circle cx="' + f(oc[0]) + '" cy="' + f(oc[1]) + '" r="' + f(9 * s * (1 + .15 * Math.sin(t * 5 + 1))) + '" fill="' + ANDRO + '" opacity="' + f(.3 * kO) + '"/>';
  });
  return P + g + '</g>';
}
// an ovary in section: stroma, a few follicles; pcos 0..1 lines it with a string of small cysts under the capsule
function ovary(x, y, s, pcos) {
  var g = "", pts = []; for (var i = 0; i < 24; i++) { var an = i / 24 * Math.PI * 2; pts.push([Math.cos(an) * 120 * (1 + .04 * Math.sin(an * 3)), Math.sin(an) * 78 * (1 + .05 * Math.cos(an * 2))]); }
  g += solid(pts, "#e6b8a2", 2.6, "volSoft");
  for (var j = 0; j < 40; j++) g += '<path d="M' + f(-100 + hash(j) * 200) + ' ' + f(-60 + hash(j + 9) * 120) + ' q6 -4 12 0" stroke="#c99580" stroke-width="1.4" fill="none"/>';
  if (pcos < .5) { g += C(-30, -8, 22, "#f4e6c6", 2) + C(40, 18, 14, "#f4e6c6", 1.8) + C(10, -36, 9, "#f4e6c6", 1.6) + C(-60, 30, 8, "#f4e6c6", 1.4); }
  else for (var c = 0; c < 13; c++) { var an = c / 13 * Math.PI * 2 + .2; g += C(Math.cos(an) * 92, Math.sin(an) * 56, 13 + 2 * Math.sin(c * 1.7), "#f2ead2", 1.8); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(' + f(1.5 * Math.sin(window.__t)) + ')">' + g + '</g>';
}
// palm, sole and lips thumbnails (the three places with no vellus)
function palmIcon() { return PERSON.hand([0, 48], -Math.PI / 2, "open", 1, 2.6, WCOL, true); }
function soleIcon() {
  var pts = [[-4, -58], [10, -56], [20, -44], [22, -22], [16, 0], [18, 24], [20, 44], [8, 58], [-8, 58], [-18, 42], [-16, 20], [-20, -4], [-22, -30], [-16, -50]];
  var g = solid(pts, WCOL.skin, 2.2);
  [[-10, -66, 8], [3, -70, 6], [13, -66, 5.5], [20, -60, 5], [25, -52, 4.5]].forEach(function (q) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + (q[2] * 1.2) + '" fill="' + WCOL.skin + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  return g + '<path d="M-14 -20 q14 6 30 0 M-12 30 q12 6 26 0" stroke="' + WCOL.skinD + '" stroke-width="1.4" fill="none"/>';
}
function lipsIcon() {
  var up = [[-46, 4], [-24, -12], [-10, -16], [0, -10], [10, -16], [24, -12], [46, 4], [0, 6]], lo = [[-46, 4], [0, 6], [46, 4], [24, 22], [0, 28], [-24, 22]];
  return solid(up, "#b8545c", 2.2) + solid(lo, "#c4626a", 2.2) + '<path d="M-46 4 Q0 10 46 4" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-18 16 q18 4 36 0" stroke="#e3a1a6" stroke-width="3" fill="none" opacity=".7"/>';
}
function noHair(x, y, k) { return G('translate(' + f(x) + ' ' + f(y) + ')', '<circle r="18" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="3"/><path d="M-6 8 q2 -10 8 -16" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-12 12 L12 -12" stroke="' + ORANGE + '" stroke-width="3.4"/>', k); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function cal(x, y, txt, k) { return iconBox(x, y, 130, '<rect x="-40" y="-34" width="80" height="70" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-40" y="-34" width="80" height="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
  '<path d="M-24 -42 V-28 M24 -42 V-28" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + T(txt, 0, 20, txt.length > 6 ? 15 : 19, INK, 800), k); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 120, ORANGE, 800), k); }
function chimp(s) {   // a chimpanzee's face: dark fur, big ears, the pale bare face with the brow ridge, deep-set eyes, wide nostrils and the long upper lip
  var fur = [[0, -62], [34, -56], [54, -30], [56, 6], [46, 40], [24, 60], [0, 64], [-24, 60], [-46, 40], [-56, 6], [-54, -30], [-34, -56]];
  var face = [[0, -30], [22, -34], [36, -20], [34, 2], [30, 22], [20, 44], [0, 52], [-20, 44], [-30, 22], [-34, 2], [-36, -20], [-22, -34]];
  var g = '<ellipse cx="-58" cy="-2" rx="14" ry="19" fill="#c9a48a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="58" cy="-2" rx="14" ry="19" fill="#c9a48a" stroke="' + INK + '" stroke-width="2"/>' + solid(fur, "#2e231c", 2.2) + solid(face, "#c9a48a", 2);
  for (var i = 0; i < 14; i++) { var an = -2.6 + i * .38; g += '<path d="M' + f(Math.cos(an) * 50) + ' ' + f(Math.sin(an) * 52) + ' l' + f(Math.cos(an) * 10) + ' ' + f(Math.sin(an) * 10) + '" stroke="#5a4636" stroke-width="2"/>'; }
  g += '<path d="M-32 -16 Q-16 -26 0 -18 Q16 -26 32 -16" stroke="' + INK + '" stroke-width="3" fill="#b38e74"/><circle cx="-14" cy="-10" r="4.5" fill="#2a1a10"/><circle cx="14" cy="-10" r="4.5" fill="#2a1a10"/>';
  g += '<path d="M-8 12 q8 6 16 0" stroke="' + INK + '" stroke-width="2" fill="none"/><circle cx="-5" cy="12" r="2.4" fill="' + INK + '"/><circle cx="5" cy="12" r="2.4" fill="' + INK + '"/><path d="M-20 34 Q0 42 20 34" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  return '<g transform="scale(' + s + ')">' + g + '</g>';
}

// 4 · «طب الشعر ده جه منين أصلاً؟» — the cut-open skin, a question mark
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), block()) + q(530, 220, at(u, .3, .3)); });
shot([4, 1], fly(W, F, 1.8), function (u, d, t) { return paper() + block() + q(530, 220, 1); });
// 5 · born covered in tiny, soft, pale hair you can't see — vellus
shot(5, still(F[0], F[1], F[2]), function (u, d, t) { return paper() + block() + label(MIDX + 12, BY - 22, MIDX + 120, BY - 120, "شعر صغير", INK, at(u, .2, .5), 20); });
shot([5, 1], fly(F, W, 1.8), function (u, d, t) { return paper() + block() + sweep(0, 0, 640, 786, at(u, .2, 1.4), "r", '<rect x="' + BX + '" y="' + (BY - 80) + '" width="' + (BW + 50) + '" height="80" fill="#e8cfae" opacity=".35"/>'); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + chip("ناعم", 160, 170, "#b08a66", at(u, .1, .3)) + chip("فاتح", 330, 170, "#c9a984", at(u, .5, .3)); });
shot([5, 3], fly(W, [320, 260, 1.8], 1.8), function (u, d, t) {   // so fine you can't see it: a magnifier finds it
  return paper() + block() + inset(470, 170, 90, '<g transform="scale(2.4) translate(' + f(-MIDX - 30) + ' ' + f(-BY + 30) + ')">' + block() + '</g>', at(u, 1.2, .4));
});
shot([5, 4], still(320, 260, 1.8), function (u, d, t) { return paper() + block() + label(MIDX + 12, BY - 22, MIDX - 60, BY - 140, "الزغب", OLIVE, at(u, .1, .5), 24); });
// 6 · except the palms, the soles and the lips
var NO = [[140, 300], [320, 300], [500, 300]];
function noZones(u, n, ks) {
  var s = paper(), icons = [palmIcon, soleIcon, lipsIcon], names = ["كف الإيد", "بطن الرجل", "الشفايف"];
  for (var i = 0; i < 3; i++) { var k = ks[i]; if (k <= 0) continue; s += iconBox(NO[i][0], NO[i][1], 160, icons[i](), k) + G("", T(names[i], NO[i][0], NO[i][1] + 120, 24, OLIVE, 800), k) + noHair(NO[i][0] + 62, NO[i][1] - 62, k); }
  return s + G("", T("مفيش زغب", 320, 560, 34, ORANGE, 800), ks[2]);
}
shot(6, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return noZones(u, 0, [at(u, 0, .3), 0, 0]); });
shot([6, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return noZones(u, 1, [1, at(u, 0, .3), 0]); });
shot([6, 2], holdFly(WIDE, [320, 360, 1.25], .4), function (u, d, t) { return noZones(u, 2, [1, 1, at(u, 0, .3)]); });
// 7 · «طب الزغب ده لازمته إيه؟»
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + q(530, 200, at(u, .2, .3)); });
// 8 · it feels any insect walking on your skin, before it can bite
function antX(t0, t) { return 120 + (t - t0) * 55; }
function bentBlock(ax) {   // the vellus hairs bend where the ant walks: the followed follicle's hair is pushed when the ant is over it
  var near = Math.abs(ax - (MIDX + 30)) < 60; return block(near ? { out: 50, tilt: .55 } : {});
}
var T8 = LN[8].start;
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { var ax = antX(T8, t); return paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var ax = antX(T8, t), s = paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t), bx = MIDX - .18 * 120, by = BY + 120;
  for (var i = 0; i < 6; i++) { var p = ((t * 1.4 + i / 6) % 1); s += '<circle cx="' + f(lerp(bx, BX + 30, p)) + '" cy="' + f(lerp(by, BY + 230, p)) + '" r="6" fill="#7fb2d6" stroke="' + BLUE + '" stroke-width="1.4"/>'; }
  return s + '<path d="M' + f(bx) + ' ' + f(by) + ' L' + (BX + 30) + ' ' + (BY + 230) + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="4 6"/>' + label(bx - 30, by + 40, 150, 680, "عصب الإحساس", BLUE, at(u, .3, .5), 19);
});
shot([8, 2], fly(W, [MIDX + 40, 300, 1.8], 1.8), function (u, d, t) { var ax = antX(T8, t); return paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t) + G("", T("!", MIDX + 70, 200, 90, ORANGE, 900), at(u, 1.4, .3)); });
// 9 · what turns a soft hair dark and thick?
shot(9, fly([MIDX + 40, 300, 1.8], W, 1.8), function (u, d, t) { return paper() + block(); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + dim(at(u, .1, .4), block({ v: 1 }, {}, {})) + '<g>' + LZ.follicle(MIDX, BY, 266, { v: 1 }) + '</g>' + '<rect x="' + (MIDX - 60) + '" y="' + (BY - 90) + '" width="120" height="390" rx="12" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>'; });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { var v = 1 - .6 * (.5 - .5 * Math.cos(Math.min(u, 3) * 2.2)); return paper() + dim(1, block()) + LZ.follicle(MIDX, BY, 266, { v: v }) + q(520, 200, at(u, .3, .3)); });
// 10 · hormones called androgens — the «male hormones»
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, at(u, 0, .5), 0, t); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, 0, t) + iconBox(470, 170, 210, steroid(0, 0, 1.7, 1, true) + T("أندروجين", 0, 88, 22, ANDRO, 800), at(u, 0, .3)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, 0, t) + iconBox(470, 170, 210, steroid(0, 0, 1.7, 1, true) + T("أندروجين", 0, 88, 22, ANDRO, 800), 1) + tag("«هرمونات رجالي»", 220, 150, at(u, .9, .3), 22, INK); });
// 11 · every woman's body makes them: the ovaries and the adrenal glands
var WO = [320, 450, 1.8], WOv = [320, 486, 3.0], WAd = [320, 430, 3.0];
shot(11, holdFly([320, 430, 1.1], WO, .9), function (u, d, t) { return paper() + womanOrgans(320, 520, 1.6, 0, 0, t); });
shot([11, 1], fly(WO, WOv, 1.4), function (u, d, t) { var k = at(u, .2, .4); return paper() + womanOrgans(320, 520, 1.6, k, 0, t) + label(296, 478, 268, 450, "المبايض", OLIVE, at(u, .4, .5), 10) + steroid(266, 495, .12, k, false); });
shot([11, 2], fly(WOv, WAd, 1.2), function (u, d, t) { var k = at(u, .3, .4); return paper() + womanOrgans(320, 520, 1.6, 1, k, t) + label(342, 414, 300, 392, "الغدة الكظرية", OLIVE, at(u, .6, .5), 10); });
// 12 · if a follicle is sensitive to them, it wakes up, and the hair grows thicker and darker
var MB = [MIDX - .18 * 266, BY + 250, 2.4];
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, at(u, .3, d), t); });
shot([12, 1], fly(W, MB, 1.6), function (u, d, t) { return paper() + block() + andros(6, 1, 1, t) + label(MB[0] + 12, MB[1] - 18, MB[0] + 70, MB[1] - 80, "البُصيلة", OLIVE, at(u, 1.2, .4), 12); });
shot([12, 2], still(MB[0], MB[1], MB[2]), function (u, d, t) { return paper() + block({ v: 1 - .15 * at(u, 0, .4), k: .5 + .4 * Math.sin(t * 6) * .5 }) + andros(6, 1, 1, t); });
shot([12, 3], fly(MB, W, 1.6), function (u, d, t) { return paper() + block({ v: 1 - at(u, .1, 2.4) }) + andros(6, 1, 1, t); });
shot([12, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + chip("أتخن وأغمق", MIDX + 20, 170, ORANGE, at(u, .1, .3)); });
// 13 · like turning up the radio: the song was already playing, you just hear it now
shot(13, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + radio(300, 440, 1.5, .08, .08, t); });
shot([13, 1], holdFly(WIDE, [380, 400, 1.2], .3), function (u, d, t) { var k = .08 + .9 * at(u, .1, 1.2); return paper() + radio(300, 440, 1.5, k, k, t); });
shot([13, 2], still(380, 400, 1.2), function (u, d, t) { return paper() + radio(300, 440, 1.5, .98, 1, t) + chip("كانت شغالة", 300, 210, BLUE, at(u, .1, .3)); });
shot([13, 3], still(380, 400, 1.2), function (u, d, t) { return paper() + radio(300, 440, 1.5, .98, 1, t) + chip("كانت شغالة", 300, 210, BLUE, 1) + iconBox(500, 640, 150, '<g transform="translate(-150 -330) scale(.5)">' + block({ v: 0 }) + '</g>', at(u, .3, .3)); });
// 14 (and 15 under the blur) · why does one woman's chin grow hair, and her friend's doesn't?
function twoWomen(u, t, kh, kq) {
  return paper() + head(170, 330, 3.2, { mouth: "neutral", look: [.4, .2] }) + chinHairs(170, 330, 3.2, kh) + head(470, 330, 3.2, { mouth: "smile", look: [-.4, .2] }, WOMAN, Object.assign({}, WCOL, { hair: "#5a3b27", hairL: "#8c6446" })) +
    G("", tag("هي", 170, 620, 1, 26, INK) + tag("صاحبتها", 470, 620, 1, 26, INK), at(u, 0, .4)) + q(325, 250, kq, 140);
}
shot(14, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoWomen(u, t, 0, 0); });
shot([14, 1], fly(WIDE, [170, 400, 1.9], 1.4), function (u, d, t) { return twoWomen(u, t, at(u, .3, .8), 0); });
shot([14, 2], fly([170, 400, 1.9], [470, 400, 1.9], 1.2), function (u, d, t) { return twoWomen(u, t, 1, 0) + check(520, 430, .7, at(u, 1, .4), OLIVE); });
shot([14, 3], fly([470, 400, 1.9], WIDE, 1.4), function (u, d, t) { return twoWomen(u, t, 1, at(u, .6, .4)); });
// 16 · back to the hair: genes decide how sensitive the follicle is, not just the amount of hormone
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1) + T("الجينات", 0, 88, 20, OLIVE, 800), at(u, 0, .3)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { var v = .5 + .45 * Math.sin(t * 1.4); return paper() + block({ v: 1 - v }) + andros(6, 1, 1, t) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1) + T("الجينات", 0, 88, 20, OLIVE, 800), 1) + G("", dial(140, 200, 56, v, "الحساسية"), at(u, 0, .3)); });
function twoFols(u, t) {   // the same hormone at both follicles: the sensitive one wakes, the other stays vellus
  var s = paper() + LZ.skinBlock(BX, BY, BW, [{ x: .25, v: 0 }, { x: .75, v: 1 }], { v: 1, backHairs: 4 }).svg;
  [[BX + .25 * BW, 0], [BX + .75 * BW, 1]].forEach(function (p, i) { var bx = p[0] - .18 * 266, by = BY + 254; s += steroid(bx - 26, by + 6, .42, 1, true) + steroid(bx + 22, by - 4, .42, 1, true); });
  return s + chip("حساسة", BX + .25 * BW, 190, ORANGE, at(u, .2, .3)) + chip("مش حساسة", BX + .75 * BW, 190, "#6d6a64", at(u, .5, .3)) + G("", T("نفس الهرمون", 320, 760, 26, ANDRO, 800), at(u, .8, .3));
}
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return twoFols(u, t); });
// 17 · so hair increases at menopause: estrogen drops and the androgens get louder
function hormBars(e, a, t, kL) {
  var g = '<g data-flat="1"><path d="M90 640 H560" stroke="' + INK + '" stroke-width="2.4"/>' + R(150, 640 - 300 * e, 130, 300 * e, "#8fb0c8", 2) + R(370, 640 - 160, 130, 160, ANDRO, 2) + '</g>';
  g += T("الإستروجين", 215, 680, 24, BLUE, 800) + T("الأندروجين", 435, 680, 24, ANDRO, 800);
  for (var r = 0; r < 3; r++) { var uu = (t * .9 + r / 3) % 1, rr = 30 + uu * 70; g += '<path d="M' + f(435 - rr) + ' ' + f(440 - rr * .5) + ' A' + rr + ' ' + rr + ' 0 0 1 ' + f(435 + rr) + ' ' + f(440 - rr * .5) + '" stroke="' + ANDRO + '" stroke-width="4" fill="none" opacity="' + f(a * (1 - uu)) + '"/>'; }
  return g;
}
var OLD = Object.assign({}, WCOL, { hair: "#a39e94", hairL: "#cfcac0" });
shot(17, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + hormBars(1, 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), at(u, 0, .3)); });
shot([17, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + hormBars(1, 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), 1) + chip("سن اليأس", 320, 318, ORANGE, at(u, .1, .3)); });
shot([17, 2], holdFly(WIDE, [250, 470, 1.2], .2, 1.4), function (u, d, t) { return paper() + hormBars(1 - .65 * at(u, .2, 1.2), 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), 1) + chip("سن اليأس", 320, 318, ORANGE, 1) + arrow(215, 380, 215, 470, BLUE, 5, at(u, .4, .5)); });
shot([17, 3], fly([250, 470, 1.2], WIDE, 1.4), function (u, d, t) { return paper() + hormBars(.35, at(u, .2, .5), t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD) + chinHairs(0, 0, 2.6, at(u, .5, 1)), 1) + chip("صوته أعلى", 435, 560, ANDRO, at(u, 1, .3)); });
// 18 · many think shaving makes hair grow back thicker. No.
var HX = 320, HY0 = 560;
shot(18, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330) + razor(560, 300, 1.2, -20); });
shot([18, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { var k = at(u, .1, .8); return paper() + bigHair(HX, HY0, 330, k > .5 ? { cut: HY0 - 40 } : {}) + razor(lerp(560, 60, k), HY0 - 40, 1.2, -8); });
shot([18, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 40, regrow: at(u, .1, .8) }) + G("", T("أتخن؟", 470, 380, 40, INK, 800), at(u, .3, .3)); });
shot([18, 3], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 40, regrow: 1 }) + T("أتخن؟", 470, 380, 40, INK, 800) + cross(470, 365, 1.2, at(u, 0, .4)); });
// 19 · the razor cuts the thin tip only, so it grows back with a blunt end that feels coarse
shot(19, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330) + label(HX, HY0 - 320, 470, 200, "طرف رفيع", OLIVE, at(u, .1, .5), 24); });
shot([19, 1], holdFly(WIDE, [320, 260, 1.7], .3, 1.4), function (u, d, t) { var k = at(u, .1, .8); return paper() + bigHair(HX, HY0, 330, k > .5 ? { cut: HY0 - 140 } : {}) + razor(lerp(580, 60, k), HY0 - 140, 1.2, -8) + label(HX, HY0 - 320, 470, 200, "طرف رفيع", OLIVE, k > .5 ? 0 : 1, 24); });
shot([19, 2], still(320, 260, 1.7), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 140, regrow: at(u, 0, .9) }) + label(HX - 12, HY0 - 210, 270, 150, "طرف تخين", ORANGE, at(u, .6, .5), 24); });
shot([19, 3], still(320, 260, 1.7), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 140, regrow: 1 }) + label(HX - 12, HY0 - 210, 270, 150, "طرف تخين", ORANGE, 1, 24) + tag("خشن", 440, 260, at(u, .1, .3), 26, INK); });
// 20 · lots of dark hair on your face, chest and back… get checked
function zones(u, t, ks) {
  var s = paper() + PERSON.front({ x: 320, y: 470, s: 1.25, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", brows: "worried", look: [0, .3] } }).svg;
  var Z = [[320, 228, 40, "الوش", 470, 190], [320, 360, 58, "الصدر", 480, 330], [250, 330, 46, "الضهر", 175, 430]];
  Z.forEach(function (z, i) { var k = ks[i]; if (k <= 0) return; s += G("", '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + f(z[2] * (1 + .04 * Math.sin(t * 3 + i))) + '" fill="' + ORANGE + '" fill-opacity=".12" stroke="' + ORANGE + '" stroke-width="3.4" stroke-dasharray="9 7"/>', k) + label(z[0] + (z[4] > z[0] ? z[2] * .7 : -z[2] * .7), z[1], z[4], z[5], z[3], ORANGE, k, 24); });
  return s;
}
shot(20, holdFly(WIDE, [320, 330, 1.35], 1.2, 1.4), function (u, d, t) { return zones(u, t, [at(u, .2, .4), at(u, .8, .4), 0]); });
shot([20, 1], still(320, 330, 1.35), function (u, d, t) { return zones(u, t, [1, 1, at(u, .1, .4)]); });
shot([20, 2], still(320, 330, 1.35), function (u, d, t) { return zones(u, t, [1, 1, 1]) + tag("اكشفي", 320, 560, at(u, 0, .3), 34, ORANGE); });
// 21 · about 1 in 10 women have it; the most common cause is PCOS
function tenWomen(u, t, kOn) {
  var s = paper();
  for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 280 + Math.floor(i / 5) * 250, on = i === 2 && kOn > 0;
    s += PERSON.front({ x: x, y: y, s: .44, legs: "stand", outfit: { base: "womanCasual", hair: "long", fem: true, colors: on ? { shirt: ORANGE, shirtD: "#b85a2a" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, breath: .5 + .5 * Math.sin(t * 1.5 + i), face: { mouth: on ? "neutral" : "smile", brows: on ? "worried" : "neutral" } }).svg; }
  return s;
}
shot(21, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return tenWomen(u, t, at(u, .2, .3)) + G("", N("1/10", 320, 760, 60, ORANGE), at(u, .3, .3)); });
shot([21, 1], holdFly(WIDE, [320, 360, 1.3], .6, 1.4), function (u, d, t) { return tenWomen(u, t, 1) + N("1/10", 320, 760, 60, ORANGE); });
shot([21, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), ovary(320, 400, 1.7, 0)) + T("مبيض طبيعي", 320, 600, 26, OLIVE, 800); });
shot([21, 3], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { var k = at(u, 0, .5); return paper() + G("", ovary(320, 400, 1.7, 0), 1 - k) + G("", ovary(320, 400, 1.7, 1), k) + T("تكيس المبايض", 320, 600, 30, ORANGE, 800) + label(440, 420, 470, 230, "أكياس صغيرة", ORANGE, at(u, .5, .5), 20); });
// 22 · if it shows up suddenly, in a few months, or your voice gets deeper, see a doctor soon
function voiceWave(x, y, w, t, low) { var d = ""; for (var s = 0; s <= w; s += 4) { var o = Math.sin(s / (low ? 34 : 12) * Math.PI - t * 8) * (low ? 30 : 18) * Math.sin(s / w * Math.PI); d += (s ? " L" : "M") + f(x + s) + " " + f(y + o); } return '<path d="' + d + '" stroke="' + (low ? ORANGE : BLUE) + '" stroke-width="4" fill="none"/>'; }
shot(22, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "o", brows: "worried", eyes: 1.2 }) + chinHairs(320, 420, 5, 1) + G("", T("فجأة!", 520, 200, 40, ORANGE, 800), at(u, .1, .3)); });
shot([22, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "o", brows: "worried", eyes: 1.2 }) + chinHairs(320, 420, 5, 1) + cal(140, 170, "كام شهر", at(u, 0, .3)); });
shot([22, 2], holdFly(WIDE, [320, 560, 1.5], .2, 1.2), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "open", brows: "worried" }) + chinHairs(320, 420, 5, 1) + cal(140, 170, "كام شهر", 1) + voiceWave(200, 650, 240, t, at(u, .5, .4) > .5) + G("", T("الصوت أتخن", 320, 730, 26, ORANGE, 800), at(u, .8, .3)); });
shot([22, 3], fly([320, 560, 1.5], WIDE, 1.4), function (u, d, t) {
  return paper() + PERSON.front({ x: 420, y: 470, s: 1.15, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "smile", look: [-.5, 0] }, head: { turn: -.3 } }).svg +
    PERSON.front({ x: 180, y: 470, s: 1.1, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6 + 1), face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, head: { turn: .3 } }).svg + tag("دكتور", 420, 110, at(u, .6, .3), 28, OLIVE);
});
// 23 · bottom line: the hair was there, the hormone turns it up, the genes decide how much
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block(); });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + callout("1", MIDX + 40, BY - 70, at(u, .1, .3), 22); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 1 - at(u, .2, 1) }) + andros(6, 1, 1, t) + callout("1", MIDX + 40, BY - 70, 1, 22) + callout("2", MIDX - 100, BY + 300, at(u, 0, .3), 22); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + callout("1", MIDX + 40, BY - 70, 1, 22) + callout("2", MIDX - 100, BY + 300, 1, 22) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1), at(u, 0, .3)) + callout("3", 440, 125, at(u, .3, .3), 22); });
// 24 · the oddest: about as many follicles as a chimpanzee, but yours are vellus
function twoSkins(u, t, kc, kd) {
  var s = paper(), L = LZ.skinBlock(20, 380, 270, [{ x: .2 }, { x: .5 }, { x: .8 }], { backHairs: 4 }).svg, Rb = LZ.skinBlock(340, 380, 270, [{ x: .2, v: 1 }, { x: .5, v: 1 }, { x: .8, v: 1 }], { backHairs: 4, v: 1 }).svg;
  s += '<g transform="translate(155 400) scale(.95) translate(-155 -400)">' + L + '</g><g transform="translate(475 400) scale(.95) translate(-475 -400)">' + Rb + '</g>';
  s += G("", T("الشمبانزي", 155, 260, 28, INK, 800) + T("إنتي", 475, 260, 28, INK, 800), at(u, 0, .4));
  if (kd > 0) [0, 1].forEach(function (k) { for (var i = 0; i < 3; i++) s += callout(String(i + 1), 20 + k * 320 + 270 * (.2 + .3 * i), 740, pop(kd), 16); });
  return s + (kc > 0 ? iconBox(155, 140, 170, '<clipPath id="cb1"><rect x="-82" y="-82" width="164" height="164"/></clipPath><g clip-path="url(#cb1)">' + chimp(1.05) + '</g>', kc) + iconBox(475, 140, 170, '<clipPath id="cb2"><rect x="-82" y="-82" width="164" height="164"/></clipPath><g clip-path="url(#cb2)">' + head(0, 14, 2.4, { mouth: "smile" }) + '</g>', kc) : "");
}
shot(24, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoSkins(u, t, at(u, .1, .3), 0); });
shot([24, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoSkins(u, t, 1, at(u, .2, .3)); });
shot([24, 2], holdFly(WIDE, [320, 450, 1.2], .2, 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + G("", T("≈", 315, 560, 90, ORANGE, 800), at(u, .2, .3)); });
shot([24, 3], fly([320, 450, 1.2], [155, 330, 1.6], 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + T("≈", 315, 560, 90, ORANGE, 800); });
shot([24, 4], fly([155, 330, 1.6], [475, 330, 1.6], 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + T("≈", 315, 560, 90, ORANGE, 800) + tag("زغب", 560, 330, at(u, .8, .3), 28, OLIVE); });

// ── the bio ad (line 15): blur the panel, a phone with the channel's profile, a hand taps the bio link, the blur lifts ──
function phone(t, tap) {
  var g = '<rect x="165" y="95" width="310" height="610" rx="44" fill="#23262c" stroke="' + INK + '" stroke-width="3"/><rect x="165" y="95" width="310" height="610" rx="44" fill="url(#volSoft)"/>' +
    '<rect x="179" y="109" width="282" height="582" rx="32" fill="#fbf8f1"/><rect x="280" y="116" width="80" height="20" rx="10" fill="#23262c"/>';
  g += '<circle cx="320" cy="215" r="46" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="4"/><use href="#mark" transform="translate(286 180) scale(.34)"/>';
  g += T("إيه الحكاية؟", 320, 296, 28, INK, 800) + T("بنشرح أي حاجة في دقيقة", 320, 330, 17, "#6f6556", 600);
  // the bio link: highlighted when tapped
  var hl = clamp(tap); g += '<rect x="205" y="350" width="230" height="46" rx="23" fill="' + LZ.mix("#e7eef4", "#bcd3e6", hl) + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<path d="M228 373 a7 7 0 0 1 7 -7 h7 a7 7 0 0 1 0 14 h-4 M248 373 a7 7 0 0 1 -7 7 h-7 a7 7 0 0 1 0 -14 h4" stroke="' + BLUE + '" stroke-width="2.6" fill="none" transform="rotate(-35 238 373)"/>' +
    T("اعملي فيديوهات زي دي", 332, 380, 16, BLUE, 800);
  g += '<rect x="215" y="412" width="210" height="40" rx="10" fill="' + ORANGE + '"/>' + T("متابعة", 320, 439, 19, "#fbf8f1", 800);
  for (var i = 0; i < 6; i++) { var x = 192 + (i % 3) * 87, y = 470 + Math.floor(i / 3) * 110; g += '<rect x="' + x + '" y="' + y + '" width="83" height="104" fill="#eee5d0" stroke="#cbbf9f" stroke-width="1.4"/><circle cx="' + (x + 42) + '" cy="' + (y + 46) + '" r="' + (18 + (i % 3) * 3) + '" fill="' + ["#e4a593", "#8fb0c8", "#a7ad6c"][i % 3] + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return g;
}
function tapHand(tip, k, press) {   // the kit's hand pointing, with the forearm coming up from below the screen
  var ang = -Math.PI / 2 - .28, s = 3.1, dx = Math.cos(ang), dy = Math.sin(ang), off = (1 - k) * 520, pr = press * 10;
  var tp = [tip[0] - dx * off + dx * pr, tip[1] - dy * off + dy * pr], w = [tp[0] - dx * 40 * s + 7.4 * s * Math.sin(ang) * -1, tp[1] - dy * 40 * s + 7.4 * s * Math.cos(ang)];
  var e = [w[0] - dx * 380, w[1] - dy * 380], nx = -dy, ny = dx;
  var arm = [[w[0] + nx * 26, w[1] + ny * 26], [e[0] + nx * 42, e[1] + ny * 42], [e[0] - nx * 42, e[1] - ny * 42], [w[0] - nx * 26, w[1] - ny * 26]];
  var sl = [[lerp(w[0], e[0], .45) + nx * 40, lerp(w[1], e[1], .45) + ny * 40], [e[0] + nx * 48, e[1] + ny * 48], [e[0] - nx * 48, e[1] - ny * 48], [lerp(w[0], e[0], .45) - nx * 40, lerp(w[1], e[1], .45) - ny * 40]];
  return '<path d="M' + arm.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + WCOL.skin + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + arm.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>' +
    '<path d="M' + sl.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + sl.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>' +
    PERSON.hand(w, ang, "point", 1, s, WCOL, false);
}
var AD0 = LN[15].start, AD1 = LN[16].start, TAP = (function () { var l = LN[15], c = window.CHUNKS[15]; return l.start + (l.end - l.start) * c[2] + .35; })();
function adOverlay(t) {
  var pan = document.querySelector(".panel"), el = document.getElementById("adL");
  if (!el) { el = document.createElement("div"); el.id = "adL"; el.style.cssText = "position:absolute;left:15px;top:15px;width:330px;height:405px;overflow:hidden;pointer-events:none"; el.innerHTML = '<svg viewBox="0 0 640 786" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"></svg>'; document.getElementById("main").appendChild(el); }
  var kb = Math.min(ease((t - AD0 + .05) / .35), ease((AD1 - .05 - t) / .35));
  pan.style.filter = kb > .001 ? "blur(" + (4.5 * kb).toFixed(2) + "px)" : "none";
  if (kb <= .001) { el.style.display = "none"; return; }
  el.style.display = "block";
  var kp = Math.min(ease((t - AD0 - .1) / .5), ease((AD1 - .15 - t) / .4)), kh = Math.min(ease((t - TAP + .65) / .6), ease((AD1 - .35 - t) / .5)), press = clamp(1 - Math.abs(t - TAP - .1) / .18), tap = clamp((t - TAP) / .15);
  var g = '<rect width="640" height="786" fill="' + PAPER + '" opacity="' + f(.3 * kb) + '"/>';
  g += '<g transform="translate(0 ' + f((1 - kp) * 800) + ') rotate(' + f(-3 + 1.2 * Math.sin(t * 1.3)) + ' 320 400)">' + phone(t, tap);
  for (var r = 0; r < 2; r++) { var ru = (t - TAP - r * .18) / .6; if (ru > 0 && ru < 1) g += '<circle cx="300" cy="373" r="' + f(10 + 60 * ru) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 * (1 - ru)) + '"/>'; }
  if (kh > 0) g += tapHand([300, 375], kh, press);
  g += '</g>' + G("", '<rect x="170" y="26" width="300" height="52" rx="26" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 320, 62, 26, INK, 800), kp);
  el.firstChild.innerHTML = g;
}
var basePanel = SCENE.panel;
SCENE.panel = function (A, B, t) { basePanel(A, B, t); adOverlay(t); };

// ── opening card, bumper and summary art ──
// the hook picture (the user's choice: the Gemini illustration instead of the drawn mirror): her face in the bathroom mirror,
// a slow push onto the chin, a pulsing ring on the dark chin hairs and a magnifier that shows them 3× bigger. Built once as
// HTML inside the intro card (so the image never reloads between frames); only transforms and opacities change per frame.
var HOOK = { W: 1536, H: 1520, cx: 551, cy: 861 }, HK = null;
function hookImg(t, li) {
  var card = document.getElementById("intro"); if (!card) return;
  if (!HK) {
    var bs = Math.max(304 / HOOK.W, 330 / HOOK.H), iw = HOOK.W * bs, ih = HOOK.H * bs, ox = (304 - iw) / 2, chx = HOOK.cx * bs + ox, chy = HOOK.cy * bs, ms = bs * 3, R = 46, mx = 50, my = 54;
    HK = document.createElement("div"); HK.style.cssText = "position:absolute;left:28px;top:236px;width:304px;height:330px;overflow:hidden;border:1.2px solid #2a2016;box-sizing:border-box;background:#eee5d0";
    HK.innerHTML = '<img id="hkI" src="../img/hook-gemini.jpg" style="position:absolute;left:' + ox.toFixed(2) + 'px;top:0;width:' + iw.toFixed(2) + 'px;height:' + ih.toFixed(2) + 'px;transform-origin:' + (chx - ox).toFixed(2) + 'px ' + chy.toFixed(2) + 'px">' +
      '<svg id="hkS" viewBox="0 0 304 330" style="position:absolute;inset:0;width:100%;height:100%"></svg>' +
      '<div id="hkM" style="position:absolute;left:' + (mx - R) + 'px;top:' + (my - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px;border-radius:50%;overflow:hidden;border:3px solid #bd552f;box-shadow:0 3px 10px rgba(0,0,0,.35);background:#eee5d0"><img src="../img/hook-gemini.jpg" style="position:absolute;left:' + (R - 3 - HOOK.cx * ms).toFixed(2) + 'px;top:' + (R - 3 - HOOK.cy * ms).toFixed(2) + 'px;width:' + (HOOK.W * ms).toFixed(2) + 'px;height:' + (HOOK.H * ms).toFixed(2) + 'px"></div>';
    HK.dataset.c = chx + "," + chy + "," + mx + "," + my + "," + R;
    card.appendChild(HK);
  }
  var c = HK.dataset.c.split(",").map(Number), l1 = LN[1].start, l2 = LN[2].start;
  HK.style.opacity = (1 - ease((t - l2 + .05) / .35)).toFixed(3); HK.style.display = t > l2 + .4 ? "none" : "block";
  var z = t < l1 ? 1 + .06 * ease(t / 2.2) : 1.06 + .5 * ease((t - l1) / 1.3);
  HK.querySelector("#hkI").style.transform = "scale(" + z.toFixed(4) + ")";
  var km = li >= 1 ? ease((t - l1 - .7) / .4) : 0, kr = li >= 1 ? ease((t - l1 - .3) / .3) : 0, m = HK.querySelector("#hkM");
  m.style.opacity = km.toFixed(3); m.style.transform = "scale(" + (.6 + .4 * pop(km)).toFixed(3) + ")";
  var r = 13 + 1.6 * Math.sin(t * 6);
  HK.querySelector("#hkS").innerHTML = kr > 0 ? '<g opacity="' + kr.toFixed(3) + '"><circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="none" stroke="#bd552f" stroke-width="2.2"/>' +
    (km > 0 ? '<path d="M' + (c[0] - 10).toFixed(1) + ' ' + (c[1] - 8).toFixed(1) + ' L' + (c[2] + c[4] * .62).toFixed(1) + ' ' + (c[3] + c[4] * .62).toFixed(1) + '" stroke="#bd552f" stroke-width="1.6" stroke-dasharray="4 3" opacity="' + km.toFixed(3) + '"/>' : "") + '</g>' : "";
}
SCENE.intro = function (svg, t, li) {
  // line 0: her face in the mirror in sunlight. line 1: the chin, two or three dark hairs in a magnifier. line 2: belly and chest marked
  var s = "";
  hookImg(t, li);   // lines 0–1: the Gemini illustration (img/hook-gemini.jpg) with a push onto the chin and a magnifier
  if (li <= 1) {
    return " ";
  } else {
    var k = ease((t - LN[2].start) / .3);
    s += PERSON.front({ x: 304, y: 590, s: 2.1, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "frown", brows: "worried", look: [0, .4] } }).svg;
    [[304, 520, 58], [304, 400, 74]].forEach(function (z, i) { s += G("", '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + z[2] + '" fill="' + ORANGE + '" fill-opacity=".1" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7"/>', ease((t - LN[2].start - i * .7) / .3)); });
  }
  return s;
};
SCENE.bumper = function (u, t) {
  var g = '<rect x="0" y="130" width="180" height="80" fill="#e4a593"/><path d="M0 130 H180" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 9; i++) { var x = 14 + i * 19, sw = 3 * Math.sin(t * 2 + i); g += '<path d="M' + x + ' 130 q4 -10 ' + f(8 + sw) + ' -16" stroke="#cdb08e" stroke-width="1.6" fill="none"/>'; }
  var k = clamp(u / 1.4); g += '<path d="M92 130 q6 -' + f(30 * k) + ' ' + f(14 + 3 * Math.sin(t * 2)) + ' -' + f(60 * k) + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 130 q6 -' + f(30 * k) + ' ' + f(14 + 3 * Math.sin(t * 2)) + ' -' + f(60 * k) + '" stroke="' + HAIR + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return g;
};
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(40 -120) scale(.62)">' + LZ.skinBlock(40, 330, 540, [{ x: .3, v: 1 }, { x: .62, v: 0 }], { backHairs: 4, v: 1 }).svg + steroid(320, 580, .5, 1, true) + '</g>' +
    callout("1", 175, 75, ease(u / .3)) + callout("2", 270, 255, ease(u / .3 - .5)) + callout("3", 255, 215, ease(u / .3 - 1)) + '<g transform="translate(470 140) scale(.8)">' + dna(0, 0, 200, t, 1) + '</g>' + callout("4", 470, 40, ease(u / .3 - 1.5));
};
