/* «الكحل» — the episode's own drawings (module KO), on top of the eye drawings made for «الماسكرا» (MS), in the channel's «اسكتش» hand:
   solid fills with volume (light top-left, shade bottom-right), thin ink outline, hatching on the shade side, seeded strokes.
   This file: the lid margin close up with its oil openings, the kohl on it, the pencil, the stick and pot, the shiny lead crystals.
   What each one was measured on is in refs/SOURCES.md. */
var KO = (function () {
var K = KH, M = MS, f = M.f, rnd = M.rnd, lerp = M.lerp, clamp = M.clamp, now = M.now, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, G = K.G, CR = K.CR, clipTo = K.clipTo, soft = M.soft, softL = M.softL, el = M.el, hat = M.hat, at = M.at, mix = M.mix, lash = M.lash;
var INK = "#2a2016", SK = "#eec1a3", SKD = "#c98f70", KB = "#14100f";
var DEFS = '<defs>' +
  '<linearGradient id="koBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5418"/><stop offset=".18" stop-color="#e8c56a"/><stop offset=".34" stop-color="#fff1bd"/><stop offset=".55" stop-color="#c1902f"/><stop offset=".85" stop-color="#6f4a13"/><stop offset="1" stop-color="#a87a2c"/></linearGradient>' +
  '<linearGradient id="koLac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b5660"/><stop offset=".2" stop-color="#a7a3ad"/><stop offset=".32" stop-color="#36323a"/><stop offset=".7" stop-color="#141216"/><stop offset="1" stop-color="#4a4650"/></linearGradient>' +
  '<linearGradient id="koWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9a4"/><stop offset=".4" stop-color="#e0b070"/><stop offset="1" stop-color="#8f5c28"/></linearGradient>' +
  '<linearGradient id="koLead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4447"/><stop offset=".3" stop-color="#8b8488"/><stop offset=".45" stop-color="#241f21"/><stop offset="1" stop-color="#0a0809"/></linearGradient>' +
  '<linearGradient id="koF1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9ced6"/><stop offset="1" stop-color="#8b93a0"/></linearGradient>' +
  '<linearGradient id="koF2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d95a2"/><stop offset=".5" stop-color="#5d6573"/><stop offset="1" stop-color="#3a404c"/></linearGradient>' +
  '<linearGradient id="koF3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#59606d"/><stop offset=".6" stop-color="#2c313b"/><stop offset="1" stop-color="#1a1d24"/></linearGradient>' +
  '<radialGradient id="koRbc" cx=".42" cy=".4" r=".62"><stop offset="0" stop-color="#9c1f22"/><stop offset=".34" stop-color="#b92a2b"/><stop offset=".62" stop-color="#e2524a"/><stop offset=".86" stop-color="#c9302f"/><stop offset="1" stop-color="#7d1217"/></radialGradient>' +
  '<radialGradient id="koPale" cx=".42" cy=".4" r=".62"><stop offset="0" stop-color="#fbe9e3"/><stop offset=".45" stop-color="#f3cfc6"/><stop offset=".8" stop-color="#dc8f86"/><stop offset="1" stop-color="#b6605c"/></radialGradient>' +
  '<radialGradient id="koOil" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#f8e08a"/><stop offset=".8" stop-color="#dba93a"/><stop offset="1" stop-color="#a87418"/></radialGradient>' +
  '<radialGradient id="koAlarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".85"/><stop offset=".6" stop-color="#f0402c" stop-opacity=".35"/><stop offset="1" stop-color="#f0402c" stop-opacity="0"/></radialGradient>' +
  '</defs>';
K.DEFS += DEFS;
function poly(p) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; }

// ════════ A LEAD-ORE CRYSTAL (galena): a cube, seen from a corner, with stepped growth lines, bright mirror faces and nicked edges.
//  (x, y) its middle, r half its width, rot in degrees ══
function cube(x, y, r, sd, rot, o) { o = o || {}; var a = r * .92, b = r * .5, h = r * 1.02, s = "", i, k = rnd(sd) * .3, T = [[0, -h - b * .02], [a, -h + b], [0, -h + 2 * b], [-a, -h + b]], L = [[-a, -h + b], [0, -h + 2 * b], [0, h], [-a, h - b]], R = [[0, -h + 2 * b], [a, -h + b], [a, h - b], [0, h]];
  s += '<path d="' + poly(T) + '" fill="url(#koF1)"/><path d="' + poly(L) + '" fill="url(#koF2)"/><path d="' + poly(R) + '" fill="url(#koF3)"/>';
  if (r > 7) { var n = r > 40 ? 9 : 4;   // the steps: thin lines parallel to the edges, each lit on one side
    for (i = 1; i < n; i++) { var u = i / n + (rnd(sd + i) - .5) * .06, e = rnd(sd * 3 + i) * .7; s += '<path d="M' + f(-a) + ' ' + f(lerp(-h + b, h - b, u)) + ' L' + f(-a + a * (.3 + e)) + ' ' + f(lerp(-h + b, h - b, u) + b * (.3 + e)) + '" stroke="#c4cbd6" stroke-width="' + f(r * .02 + .5) + '" opacity=".8"/><path d="M' + f(a) + ' ' + f(lerp(-h + b, h - b, u)) + ' L' + f(a - a * (.3 + e)) + ' ' + f(lerp(-h + b, h - b, u) + b * (.3 + e)) + '" stroke="#7a8494" stroke-width="' + f(r * .02 + .5) + '" opacity=".8"/><path d="M' + f(-a * (1 - u)) + ' ' + f(-h + b - b * u + 0) + ' l' + f(a * (.4 + e * .5)) + ' ' + f(b * (.4 + e * .5)) + '" stroke="#7d8694" stroke-width="' + f(r * .015 + .5) + '" opacity=".7"/>'; }
    s += '<path d="' + poly([[-a, -h + b + r * .15], [-a * .45, -h + b * 1.55 + r * .15], [-a * .45, -h + b * 1.55 + r * .8], [-a, -h + b + r * .62]]) + '" fill="#e9edf2" opacity=".55"/><path d="' + poly([[a * .2, -h + b * 1.8 + r * .5], [a * .7, -h + b * 1.3 + r * .5], [a * .7, -h + b * 1.3 + r * .95], [a * .2, -h + b * 1.8 + r * .95]]) + '" fill="#aab3c1" opacity=".4"/>'; }
  s += '<path d="' + poly([T[0], T[1], R[2], [0, h], L[3], T[3]]) + '" fill="none" stroke="#14161b" stroke-width="' + f(Math.max(.7, r * .035)) + '" stroke-linejoin="round"/><path d="M' + f(-a) + ' ' + f(-h + b) + ' L0 ' + f(-h + 2 * b) + ' L' + f(a) + ' ' + f(-h + b) + ' M0 ' + f(-h + 2 * b) + ' V' + f(h) + '" stroke="#eef2f7" stroke-width="' + f(Math.max(.6, r * .03)) + '" fill="none" opacity=".85"/>';
  if (o.glint) s += star(-a * .5, -h + b * .9, r * o.glint, .95);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0) + ')', s); }
function star(x, y, r, op) { return '<g opacity="' + (op == null ? 1 : f(op * 100) / 100) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .5) + '" fill="#fff" opacity=".45" filter="url(#msB4)"/><path d="M' + f(x) + ' ' + f(y - r) + ' Q' + f(x + r * .08) + ' ' + f(y - r * .08) + ' ' + f(x + r) + ' ' + f(y) + ' Q' + f(x + r * .08) + ' ' + f(y + r * .08) + ' ' + f(x) + ' ' + f(y + r) + ' Q' + f(x - r * .08) + ' ' + f(y + r * .08) + ' ' + f(x - r) + ' ' + f(y) + ' Q' + f(x - r * .08) + ' ' + f(y - r * .08) + ' ' + f(x) + ' ' + f(y - r) + ' Z" fill="#fff"/></g>'; }
// a grain of kohl soot: an irregular dull black lump
function grit(x, y, r, sd) { var P = [], n = 7; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + rnd(sd) * 3, q = r * (.65 + rnd(sd * 5 + i) * .5); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } return '<path d="' + CR(P, true, .7) + '" fill="' + ["#1b1615", "#262020", "#100c0c"][Math.floor(rnd(sd * 2) * 3)] + '"/>' + (r > 3 ? el(x - r * .25, y - r * .3, r * .32, r * .2, "#6d6260", .7) : ''); }

// ════════ THE LID MARGIN, huge (640 x 786): the eye above, the tear line, the wet pink shelf with its row of oil openings, the lower
//  lashes and the skin. kohl [u0, u1] the black stroke along the shelf; powder: loose grains with shiny lead cubes in it;
//  oil 0..1 the drops standing on the openings; plug: openings under the kohl are stopped; red 0..1; look: iris offset ══
var ME = [[-60, 196], [70, 276], [200, 326], [330, 342], [460, 326], [580, 280], [720, 188]];
function shelf(u, v) { var p = at(ME, u), d = 92 + 34 * Math.sin(Math.PI * clamp(u)); return [p.x - Math.sin(p.a) * d * v, p.y + Math.cos(p.a) * d * v, p.a]; }
var HOLES = []; (function () { for (var i = 0; i < 12; i++) HOLES.push(.1 + i * .073 + (rnd(i * 3 + 1) - .5) * .012); })();
function margin(o) { o = o || {}; var out = "", i, p, red = o.red || 0, lk = o.look || [0, 0], oil = o.oil == null ? .7 : o.oil, KU = o.kohl || null, b = "";
  // the ball: white, the brown iris behind the lid's edge, vessels
  b += '<rect x="-20" y="-40" width="680" height="440" fill="#f4ebe4"/>' + soft([[-60, 60], [120, 40], [170, 300], [40, 330], [-60, 260]], "#d9bdb4", .6, 24) + soft([[520, 40], [720, 60], [720, 260], [560, 330]], "#c9a9a1", .7, 24);
  if (red) b += soft([[-60, 100], [180, 60], [170, 330], [-60, 260]], "#d8463f", .5 * red, 24) + soft([[500, 80], [720, 60], [720, 250], [520, 330]], "#d8463f", .5 * red, 24);
  b += M.vessels(330 + lk[0], 50 + lk[1], 190, Math.round(22 + 50 * red), 11, .8 + red * .6);
  b += '<circle cx="' + (330 + lk[0]) + '" cy="' + (56 + lk[1]) + '" r="272" fill="#6a4a44" opacity=".4" filter="url(#msB8)"/>' + M.irisD(330 + lk[0], 56 + lk[1], 264);
  b += '<g opacity=".95"><path d="M392 -20 L462 -14 L456 72 L388 60 Z" fill="#fff"/><path d="M476 -10 L520 0 L508 76 L470 72 Z" fill="#fff" opacity=".8"/></g>' + el(236, 214, 44, 14, "#fff", .35, 4, -34);
  // the upper lid's shade and its lashes mirrored on the wet surface
  b += soft([[-60, -60], [700, -60], [700, 10], [330, 44], [-60, 20]], "#2c1712", .6, 24);
  b += softL(ME.map(function (q) { return [q[0], q[1] - 26]; }), "#5d2f28", 34, .4, 14);
  out += b;
  // the tear line: a clear bank of water standing on the shelf, with its bright edge
  out += softL(ME.map(function (q) { return [q[0], q[1] - 8]; }), "#cfe8f2", 30, .75, 4) + line(ME.map(function (q) { return [q[0], q[1] - 20]; }), "#fff", 5, ' opacity=".95"') + softL(ME.slice(1, 5).map(function (q) { return [q[0], q[1] - 12]; }), "#fff", 10, .9, 2) + line(ME.map(function (q) { return [q[0], q[1] - 25]; }), "#6f9fb3", 1.6, ' opacity=".7"');
  // the skin below, its folds and pores
  var FE = []; for (i = 0; i <= 14; i++) { p = shelf(i / 14, 1); FE.push([p[0], p[1]]); }
  var SKP = FE.concat([[720, 860], [-60, 860]]), sk = '<rect x="-20" y="150" width="680" height="700" fill="' + (red > .4 ? "#e9ad92" : "#edbc9d") + '"/>';
  sk += softL(FE.map(function (q) { return [q[0], q[1] + 40]; }), red ? "#c9574c" : "#cf8d74", 84, .55, 24) + soft([[60, 640], [330, 600], [600, 640], [640, 800], [20, 800]], "#fbe1cf", .9, 40) + soft([[-60, 420], [40, 470], [80, 800], [-60, 800]], "#8d4a30", .5, 24) + soft([[720, 380], [600, 500], [610, 800], [720, 800]], "#8d4a30", .6, 24);
  [[[-20, 520], [150, 604], [340, 640], [520, 610], [680, 520]], [[-20, 600], [170, 690], [360, 716], [560, 680], [680, 610]], [[60, 700], [240, 760], [430, 770], [600, 730]]].forEach(function (q) { sk += softL(q, "#8d4d36", 18, .34, 8) + line(q, "#9c5e46", 2, ' opacity=".55"') + softL(q.map(function (z) { return [z[0], z[1] + 14]; }), "#fff3e8", 9, .5, 4); });
  sk += M.grain(-10, 470, 650, 790, 420, 41, { s: 2.1, a: .05 }) + hat([[600, 420], [590, 600], [560, 780]], 90, .7) + hat([[20, 460], [40, 620], [70, 780]], 60, .6);
  out += clipTo(SKP, sk);
  // the shelf itself
  var IE = []; for (i = 0; i <= 14; i++) { p = shelf(i / 14, 0); IE.push([p[0], p[1]]); }
  var SH = IE.concat(FE.slice().reverse()), s = '<rect x="-60" y="140" width="800" height="420" fill="' + (red > .4 ? "#e98d83" : "#f0aea2") + '"/>';
  function along(v, a, b2) { var P = []; for (var j = 0; j <= 16; j++) { var q = shelf(lerp(a == null ? 0 : a, b2 == null ? 1 : b2, j / 16), v); P.push([q[0], q[1]]); } return P; }
  s += softL(along(.92), "#b5604f", 30, .5, 8) + softL(along(.1), "#d9736b", 26, .55, 8) + softL(along(.66), "#fbd9cd", 26, .9, 8);
  for (i = 0; i < 130; i++) { var u = rnd(i * 3), v = rnd(i * 7), q0 = shelf(u, v), q1 = shelf(u + .012 + rnd(i) * .02, v + (rnd(i * 5) - .5) * .16); s += '<path d="M' + f(q0[0]) + ' ' + f(q0[1]) + ' L' + f(q1[0]) + ' ' + f(q1[1]) + '" stroke="' + (i % 3 ? "#fbe3da" : "#c9695e") + '" stroke-width="' + f(.9 + rnd(i * 2)) + '" opacity=".5"/>'; }
  for (i = 0; i < 20 + 26 * red; i++) { u = rnd(i * 11 + 2); var V = [], vv = rnd(i * 5) * .3; for (var j = 0; j < 6; j++) { q0 = shelf(u + (rnd(i * 7 + j) - .5) * .02 + j * .006, vv + j * .1); V.push([q0[0], q0[1]]); } s += line(V, "#c24a44", 1.2 + red, ' opacity=".55"'); }
  s += softL(along(.3), "#fff", 6, .8, 2) + line(along(.27, .2, .62), "#fff", 3, ' opacity=".9"') + softL(along(.8, .1, .5), "#fff6ee", 7, .55, 2);
  // the oil openings: a small raised ring with a dark pit, a drop of clear yellow oil standing on it
  HOLES.forEach(function (u, k) { p = shelf(u, .5); var on = KU && u > KU[0] && u < KU[1], r = 9.6 + 1.4 * Math.sin(Math.PI * u), w = oil * (on && o.plug ? 0 : 1);
    s += el(p[0], p[1] + 2, r * 1.75, r * 1.5, "#d67d6e", .75, 2) + el(p[0] - 1, p[1] - 1, r * 1.5, r * 1.25, "#fbd3c6", .9, 1) + '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r * .86) + '" ry="' + f(r * .72) + '" fill="#8a3a30" stroke="#6d2a22" stroke-width="1.4"/>' + el(p[0] + 1, p[1] + 2, r * .5, r * .4, "#3c120e", .9);
    if (w > .02) s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 3 * w) + '" rx="' + f(r * (.7 + .5 * w)) + '" ry="' + f(r * (.6 + .5 * w)) + '" fill="url(#koOil)" stroke="#9a6a16" stroke-width="1.1"/>' + el(p[0] - r * .35, p[1] - 3 * w - r * .4, r * .28, r * .2, "#fff", .95); });
  if (KU) s += kohlBand(KU[0], KU[1], o);
  out += clipTo(SH, s) + line(IE, "#8a3f36", 2) + line(FE, "#8f4f3c", 2.4) + softL(FE.map(function (q) { return [q[0], q[1] - 3]; }), "#fff0e6", 4, .5, 1);
  if (KU) out += kohlBand(KU[0], KU[1], o, 1);
  // the lashes: two uneven rows leaving the outer edge, thick at the root, curving down and out, each with its little cuff
  for (i = 0; i < 27; i++) { u = .035 + i * .0358 + (rnd(i * 3) - .5) * .014; p = shelf(u, 1.04 + (i % 2) * .13); var A = 1.57 + lerp(.72, -.72, u) + (rnd(i * 5) - .5) * .28; out += el(p[0], p[1] + 1, 8, 5, "#a65a45", .8, 1) + lash(p[0], p[1] - 2, A, 190 + rnd(i * 7) * 70, 8.4, lerp(.75, -.75, u) + (rnd(i) - .5) * .3, { seed: i * 7 + 5, coat: o.coat == null ? .25 : o.coat, col: "#1f1512" }); }
  if (o.pen) { p = shelf(o.pen, .5); out += softL([[p[0] + 22, p[1] + 34], [p[0] + 230, p[1] + 300]], "#4a2016", 44, .4, 14) + G('translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + (o.penA == null ? 52 : o.penA) + ') scale(' + (o.penS || 1.5) + ')', o.stick ? stick() : pencil()); }
  return out; }
// the stroke itself: waxy, streaked along its length, broken at the edges, with loose grains (over: only what spills past the shelf)
function kohlBand(u0, u1, o, over) { var s = "", i, p, L = u1 - u0, pw = o.powder || 0; function P(v, a, b, j2) { var r = []; for (var j = 0; j <= 14; j++) { var q = shelf(lerp(a, b, j / 14), v + (j2 ? (rnd(j * 3 + j2) - .5) * .09 : 0)); r.push([q[0], q[1]]); } return r; }
  if (!over) { var A = P(.17, u0, u1, 3), B = P(.86, u0 + .006, u1 - .004, 9).reverse(); s += softL(P(.5, u0, u1), "#5a2a22", 96, .45, 8) + '<path d="' + CR(A.concat(B), true, .6) + '" fill="' + KB + '" opacity=".96"/>';
    for (i = 0; i < 220 * L; i++) { var u = u0 + rnd(i * 3.1) * L * .96, v = .16 + rnd(i * 7.7) * .72, l = .02 + rnd(i * 5) * .09; s += line(P(v, u, Math.min(u1 + .01, u + l)), ["#3d3532", "#000", "#584d49", "#241d1c", "#0b0908"][i % 5], .8 + rnd(i) * 2.6, ' opacity="' + f(.4 + rnd(i * 2) * .5) + '"'); }
    s += softL(P(.36, u0 + .01, u1 - .02), "#9a8f8b", 5, .5, 2) + softL(P(.33, lerp(u0, u1, .3), lerp(u0, u1, .8)), "#fff", 3, .55, 1);
    // where the point dragged past an opening it leaves a dimple filled with wax
    HOLES.forEach(function (u) { if (u > u0 + .01 && u < u1 - .01) { p = shelf(u, .5); s += el(p[0], p[1], 11, 9, "#000", .85, 1) + '<path d="M' + f(p[0] - 11) + ' ' + f(p[1] - 1) + ' q11 -11 22 0" stroke="#8a7f7b" stroke-width="2" fill="none" opacity=".8"/>'; } }); }
  for (i = 0; i < (over ? 150 : 90) * L; i++) { u = u0 + rnd(i * 5 + 1) * L; v = over ? 1 + rnd(i * 7) * rnd(i * 3) * .7 : (rnd(i) > .5 ? .12 - rnd(i * 9) * .2 : .9 + rnd(i * 9) * .1); p = shelf(u, v); s += grit(p[0], p[1], 1.4 + rnd(i * 11) * 4, i + 3); }
  if (pw && !over) for (i = 0; i < 26 * L * pw; i++) { p = shelf(u0 + rnd(i * 13 + 4) * L, .2 + rnd(i * 17) * .62); var r = 5 + rnd(i * 19) * 8; s += cube(p[0], p[1], r, i * 3 + 1, rnd(i * 7) * 90, { glint: i % 4 ? 0 : 1.1 }); }
  return s; }

// kohl on the whole open eye: the black line on the lower and upper waterline, a smudge into the lash roots, grains in the corner
function eyeKohl(o, up, LOL) { var s = "", k = o.kohl, i, p, a = .1, b = lerp(.1, .97, clamp(k)), P = [], Q = [], cl = o.kohlDir ? 1 : 0;
  for (i = 0; i <= 20; i++) { p = at(LOL, cl ? 1 - lerp(.03, .03 + .87 * clamp(k), i / 20) : lerp(a, b, i / 20)); P.push([p.x, p.y + 14 + (o.kohlOut ? 52 : 0) + (rnd(i * 3) - .5) * 5]); }
  s += softL(P.map(function (q) { return [q[0], q[1] + 12]; }), "#2a1a18", 34, .5, 8) + line(P, KB, 23) + softL(P, KB, 28, .8, 2);
  for (i = 0; i < 120 * k; i++) { p = at(P, rnd(i * 3)); var L = 14 + rnd(i * 5) * 40, dy = (rnd(i * 7) - .5) * 20; s += '<path d="M' + f(p.x - Math.cos(p.a) * L / 2) + ' ' + f(p.y + dy - Math.sin(p.a) * L / 2) + ' l' + f(Math.cos(p.a) * L) + ' ' + f(Math.sin(p.a) * L) + '" stroke="' + ["#4a403c", "#000", "#2b2321"][i % 3] + '" stroke-width="' + f(1 + rnd(i) * 2.6) + '" opacity=".7" stroke-linecap="round"/>'; }
  s += softL(P.slice(3, 17).map(function (q) { return [q[0], q[1] - 7]; }), "#b5aaa6", 3.4, .6, 1);
  for (i = 0; i < 40 * k; i++) { p = at(P, rnd(i * 11)); s += grit(p.x + (rnd(i) - .5) * 30, p.y + 14 + rnd(i * 5) * 34, 2 + rnd(i * 7) * 4, i + 9); }
  if (o.kohl2 !== 0 && !o.kohlOut) { up.forEach(function (q, i2) { if (i2 > 0 && i2 < up.length) Q.push([q[0], q[1] + 7]); }); s += line(Q, KB, 15) + softL(Q.slice(3, 9).map(function (q) { return [q[0], q[1] - 3]; }), "#8d8380", 3, .5, 1); }
  return s; }

// ════════ THE KOHL PENCIL: the point at (0, 0), the body along +x (sharpened cone, wood with its grain, lacquered barrel) ══
function pencil(o) { o = o || {}; var s = "", i, B = o.len || 420, brk = [[74, -17], [70, -11.5], [75, -5.5], [69.5, 0], [75, 5.5], [70, 11.5], [74, 17]];
  s += '<path d="' + CR([[74, -18], [74, -18], [B, -18], [B, -18], [B, 18], [B, 18], [74, 18], [74, 18]], true, .2) + '" fill="url(#koLac)"/>';
  s += '<path d="M27 -6.4 L74 -18 L' + brk.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L') + ' L74 18 L27 6.4 Q23 0 27 -6.4 Z" fill="url(#koWood)" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/>'; for (i = 0; i < 16; i++) { var v = (i - 7.5) / 8; s += '<path d="M' + (28 + rnd(i) * 6) + ' ' + f(v * 5.8) + ' L' + (62 + rnd(i * 3) * 6) + ' ' + f(v * 14.6) + '" stroke="' + (i % 2 ? "#a06a30" : "#fff0cf") + '" stroke-width=".8" opacity=".6"/>'; }
  s += '<path d="M' + brk.map(function (q) { return q[0] + ' ' + q[1]; }).join(' Q' + (o.q || '72 0') + ' ') + '" fill="none" stroke="none"/><path d="M' + brk.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L') + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  s += '<path d="M0 .8 Q3 -3.4 28 -7 Q31 0 28 7 Q8 6.2 0 .8 Z" fill="url(#koLead)" stroke="#070505" stroke-width="1.2"/><path d="M5 -.8 Q14 -3.6 25 -5" stroke="#cfc6c4" stroke-width="1.4" fill="none" opacity=".8"/>' + [0, 1, 2, 3, 4].map(function (k) { return grit(3 + k * 5, 4 + rnd(k) * 4, 1.4 + rnd(k * 3), k); }).join('');
  s += '<rect x="' + (B - 40) + '" y="-18.4" width="16" height="36.8" fill="url(#msGold)" stroke="' + INK + '" stroke-width="1"/><path d="' + CR([[74, -18], [74, -18], [B, -18], [B, -18], [B, 18], [B, 18], [74, 18], [74, 18]], true, .2) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/><path d="M84 -10 H' + (B - 48) + '" stroke="#fff" stroke-width="2.6" opacity=".55"/>';
  if (o.text !== 0) s += '<text x="' + (o.tx || 190) + '" y="7" style="font:700 19px \'Noto Serif\';letter-spacing:4px;direction:ltr;fill:#e2c27a">' + (o.text || "KOHL") + '</text>';
  return s; }
// ════════ THE KOHL STICK (مِرْوَد): a slim polished rod with a rounded, kohl-black tip at (0,0), a turned grip further back ══
function stick(o) { o = o || {}; var P = [[-2, 0], [2, -7], [14, -9.4], [30, -8.6], [70, -5.4], [150, -5], [250, -6], [262, -10], [270, -10], [276, -6], [292, -8], [310, -13], [330, -13], [346, -8], [356, -9], [362, -14], [376, -15], [388, -9], [394, 0]], Q = P.concat(P.slice(1, -1).reverse().map(function (q) { return [q[0], -q[1]]; })), s = '<linearGradient id="koRod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5f1e"/><stop offset=".25" stop-color="#fff0ba"/><stop offset=".5" stop-color="#c8962f"/><stop offset="1" stop-color="#5e3f10"/></linearGradient><path d="' + CR(Q, true) + '" fill="url(#koRod)" stroke="' + INK + '" stroke-width="1.5"/>';
  s += '<path d="' + CR([[-3, 0], [2, -8.4], [14, -11], [32, -10], [60, -7.4], [74, -5], [70, 0], [76, 5], [60, 7.4], [32, 10], [14, 11], [2, 8.4]], true) + '" fill="' + KB + '" stroke="#000" stroke-width="1"/>' + softL([[4, -5], [24, -7], [56, -4]], "#a89d99", 2.4, .8, 1); for (var i = 0; i < 40; i++) s += grit(rnd(i) * 74, (rnd(i * 3) - .5) * 22, 1 + rnd(i * 5) * 2.2, i); 
  return s + '<path d="M262 -10 V10 M276 -6 V6 M346 -8 V8 M356 -9 V9" stroke="#5e3f10" stroke-width="1.6"/>'; }
// ════════ THE BRASS KOHL POT (مكحلة): a small round-bellied brass bottle on a foot, engraved, its stopper is the stick. (0,0) the foot's middle ══
function pot(o) { o = o || {}; var R = [[34, 0], [58, -6], [60, -18], [40, -30], [30, -42], [44, -58], [78, -92], [92, -132], [84, -174], [56, -206], [34, -222], [28, -240], [30, -262], [40, -272], [42, -286], [30, -292]], P = R.map(function (q) { return [q[0], q[1]]; }).concat(R.slice().reverse().map(function (q) { return [-q[0], q[1]]; })), s = "", i;
  s += el(16, 6, 86, 16, "#3a2410", .5, 8);
  if (o.open !== 1) s += G('translate(0 -470) rotate(90)', stick()); 
  s += '<path d="' + CR(P, true) + '" fill="url(#koBrass)" stroke="' + INK + '" stroke-width="2.6"/>';
  var g = soft([[40, -210], [96, -150], [90, -80], [50, -50], [70, -120]], "#4a2f08", .55, 8) + soft([[-60, -180], [-44, -190], [-40, -110], [-58, -90], [-70, -130]], "#fffbe2", .85, 4);
  // engraving: bands with petals, a row of dots, hatched leaves round the belly
  [[-196, 62], [-68, 54]].forEach(function (q) { g += '<path d="M' + (-q[1] - 8) + ' ' + q[0] + ' Q0 ' + (q[0] + 16) + ' ' + (q[1] + 8) + ' ' + q[0] + '" stroke="#5e3f10" stroke-width="2.4" fill="none"/><path d="M' + (-q[1] - 8) + ' ' + (q[0] + 6) + ' Q0 ' + (q[0] + 22) + ' ' + (q[1] + 8) + ' ' + (q[0] + 6) + '" stroke="#fff0ba" stroke-width="1.4" fill="none" opacity=".8"/>'; });
  for (i = -4; i <= 4; i++) { var cx = Math.sin(i * .36) * 94, w = Math.cos(i * .36) * 17; g += '<path d="M' + f(cx) + ' -172 Q' + f(cx + w) + ' -136 ' + f(cx) + ' -92 Q' + f(cx - w) + ' -136 ' + f(cx) + ' -172 Z" fill="none" stroke="#5e3f10" stroke-width="1.8"/><path d="M' + f(cx) + ' -164 V-100" stroke="#5e3f10" stroke-width="1.1"/><path d="M' + f(cx + 1.4) + ' -160 Q' + f(cx + w * .8) + ' -136 ' + f(cx + 1.4) + ' -104" stroke="#fff0ba" stroke-width="1" fill="none" opacity=".8"/>'; }
  g += hat([[70, -190], [86, -130], [66, -70]], 40, .9); s += clipTo(P, g);
  s += '<path d="M-42 -286 Q0 -274 42 -286 M-30 -262 Q0 -254 30 -262 M-60 -14 Q0 0 60 -14" stroke="#5e3f10" stroke-width="2" fill="none"/>' + (o.open ? '<ellipse cx="0" cy="-292" rx="31" ry="9" fill="#0d0a09" stroke="' + INK + '" stroke-width="2.2"/><path d="M-30 -293 Q0 -304 30 -293" stroke="#ffe9a8" stroke-width="2.4" fill="none"/>' : '');
  for (i = 0; i < 26; i++) s += grit((rnd(i) - .5) * 74, -292 + rnd(i * 3) * 26, 1 + rnd(i * 5) * 2.4, i);
  return s; }
// a heap of black powder (x, y the middle of its base)
function heap(x, y, w, h, sd, o) { o = o || {}; var P = [[x - w, y], [x - w * .7, y - h * .3], [x - w * .34, y - h * .72], [x - w * .06, y - h], [x + w * .22, y - h * .8], [x + w * .6, y - h * .34], [x + w, y], [x + w * .5, y + h * .1], [x - w * .5, y + h * .1]], s = el(x + 10, y + 4, w * 1.05, h * .22, "#3a2410", .5, 8) + '<path d="' + CR(P, true) + '" fill="#1b1615"/>', g = soft([[x - w * .8, y - h * .1], [x - w * .1, y - h], [x + w * .05, y - h * .5], [x - w * .3, y]], "#5c5250", .7, 8), i;
  for (i = 0; i < w * 2.2; i++) { var u = rnd(i * 3 + sd) * 2 - 1, v = rnd(i * 7 + sd); g += grit(x + u * w, y - v * h * (1 - Math.abs(u) * .9), 1.4 + rnd(i) * 3.2, i + sd); }
  s += clipTo(P, g); for (i = 0; i < w * .5; i++) { u = (rnd(i * 5 + sd) * 2 - 1) * 1.3; s += grit(x + u * w, y + (rnd(i * 9) - .3) * h * .24, 1 + rnd(i) * 2.6, i * 3); }
  if (o.lead) for (i = 0; i < w * .16 * o.lead; i++) { u = (rnd(i * 13 + sd) * 2 - 1) * .86; v = rnd(i * 17 + sd) * .9; s += cube(x + u * w, y - v * h * (1 - Math.abs(u)), 4 + rnd(i * 3) * 6, i * 5 + sd, rnd(i) * 90, { glint: i % 3 ? 0 : 1.5 }); }
  return s; }
// ════════ THE POWDER UNDER THE MICROSCOPE: dull black soot and, all through it, mirror-bright grey cubes: lead ══
function powderLens(cx, cy, r, o) { o = o || {}; var s = '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#4a423f"/>', i, a, d, k = r / 200; for (i = 0; i < 520; i++) { a = rnd(i * 3) * 6.283; d = Math.sqrt(rnd(i * 7)) * r * 1.02; s += grit(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (4 + rnd(i) * 11) * k, i); }
  var N = o.n || 17; for (i = 0; i < N; i++) { a = i * 2.4 + .6; d = Math.sqrt((i + .4) / N) * r * .84; var q = (15 + rnd(i * 5 + 2) * 27) * k * (o.big || 1); s += el(cx + Math.cos(a) * d + q * .3, cy + Math.sin(a) * d + q * .9, q * 1.1, q * .5, "#000", .6, 4) + cube(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, i * 7 + 2, (rnd(i * 9) - .5) * 70, { glint: i % 3 ? 0 : .8 }); }
  return s; }
function lens(cx, cy, r, inner, bg) { return M.lens(cx, cy, r, inner, bg); }

return { margin: margin, shelf: shelf, HOLES: HOLES, kohlBand: kohlBand, eyeKohl: eyeKohl, pencil: pencil, stick: stick, pot: pot, heap: heap, cube: cube, star: star, grit: grit, powderLens: powderLens, poly: poly };
})();
