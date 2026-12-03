/* «التقويم» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js and review.html.
   Real anatomy after the sources in ../refs/SOURCES.md: a tooth cut lengthwise (enamel, dentin, pulp, root) held in its
   socket by the periodontal ligament (~0.2 mm), the alveolar bone with its spongy inside, the gum on top, the gum fibres
   from the tooth's neck; a row of front teeth seen from the front with brackets and the arch wire; the wire's arch from
   above; a bonded retainer wire behind the teeth and a clear tray. Panel units: 640 × 786. */
var BR = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var BONE = "#e7d8b4", BONED = "#cdb98c", BONEL = "#f1e6cb", GUM = "#e3a598", GUMD = "#c9877a", ENAMEL = "#fbf8f1", DENTIN = "#f0dfb8",
    PULP = "#d27a6a", PDL = "#7f9fb8", STEEL = "#b9c0c6", STEELD = "#7d868e", WIRE = "#8e979f", NEWB = "#5e653a", CLAST = "#bd552f";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function pathOf(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) d += " L" + f(pts[i][0]) + " " + f(pts[i][1]); return d + (close ? " Z" : ""); }

// ── one tooth cut lengthwise, in its socket ────────────────────────────────────────────────────────────────────────
// The outline is sampled as points so the socket, the ligament and the new-bone band can follow the real root curve.
function rootEdge(cx, side, n) {   // the root's side from the neck (y 345) to the apex (y 678), side -1 left / +1 right
  var pts = []; n = n || 14;
  for (var i = 0; i <= n; i++) { var u = i / n, y = 345 + 333 * u, w = 62 * (1 - Math.pow(u, 1.7)) + 10 * Math.pow(u, 1.7); pts.push([cx + side * w, y]); }
  return pts;
}
function toothPath(cx) {
  var L = rootEdge(cx, -1), Rr = rootEdge(cx, 1), d = "M" + f(cx - 75) + " 330 C" + f(cx - 84) + " 250 " + f(cx - 72) + " 172 " + f(cx - 30) + " 168 Q" + f(cx) + " 184 " + f(cx + 30) + " 168 C" + f(cx + 72) + " 172 " + f(cx + 84) + " 250 " + f(cx + 75) + " 330";
  d += " L" + f(Rr[0][0]) + " " + f(Rr[0][1]);
  for (var i = 1; i < Rr.length; i++) d += " L" + f(Rr[i][0]) + " " + f(Rr[i][1]);
  d += " Q" + f(cx) + " 696 " + f(L[L.length - 1][0]) + " " + f(L[L.length - 1][1]);
  for (var j = L.length - 2; j >= 0; j--) d += " L" + f(L[j][0]) + " " + f(L[j][1]);
  return d + " Z";
}
function enamelPath(cx) { return "M" + f(cx - 75) + " 330 C" + f(cx - 84) + " 250 " + f(cx - 72) + " 172 " + f(cx - 30) + " 168 Q" + f(cx) + " 184 " + f(cx + 30) + " 168 C" + f(cx + 72) + " 172 " + f(cx + 84) + " 250 " + f(cx + 75) + " 330 L" + f(cx + 58) + " 322 C" + f(cx + 62) + " 260 " + f(cx + 56) + " 196 " + f(cx + 26) + " 192 Q" + f(cx) + " 200 " + f(cx - 26) + " 192 C" + f(cx - 56) + " 196 " + f(cx - 62) + " 260 " + f(cx - 58) + " 322 Z"; }
function pulpPath(cx) { return "M" + f(cx - 22) + " 262 Q" + f(cx) + " 240 " + f(cx + 22) + " 262 L" + f(cx + 16) + " 380 C" + f(cx + 12) + " 500 " + f(cx + 6) + " 600 " + f(cx + 2) + " 664 L" + f(cx - 2) + " 664 C" + f(cx - 6) + " 600 " + f(cx - 12) + " 500 " + f(cx - 16) + " 380 Z"; }
function boneBlock(x, y, w, h, seed) {   // alveolar bone: a cut block, the spongy inside as rings, the hard outer layer
  var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 46; i++) { var cx = x + 16 + rnd(i + seed) * (w - 32), cy = y + 20 + rnd(i * 3.1 + seed) * (h - 36), r = 6 + rnd(i * 7.7 + seed) * 11;
    s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + BONEL + '" stroke="' + BONED + '" stroke-width="1.4"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .45) + '" fill="none" stroke="' + BONED + '" stroke-width="1"/>'; }
  return s;
}
function gumBand(x, w, cx, k) {   // the gum over the bone, scalloped around the tooth's neck
  return '<path d="M' + x + ' 372 L' + x + ' 352 Q' + f(x + w * .2) + ' 336 ' + f(cx - 92) + ' 330 Q' + f(cx - 80) + ' 300 ' + f(cx - 70) + ' 300 L' + f(cx + 70) + ' 300 Q' + f(cx + 80) + ' 300 ' + f(cx + 92) + ' 330 Q' + f(x + w * .8) + ' 336 ' + f(x + w) + ' 352 L' + f(x + w) + ' 372 Z" fill="' + GUM + '" stroke="' + INK + '" stroke-width="2.2"/>';
}
// gum fibres: elastic bands from the tooth's neck out to the gum and the next tooth. stretch 0..1 pulls them long and orange.
function fibres(cx, dx, stretch, side, t) {
  var s = "", n = 3; stretch = stretch || 0;
  for (var i = 0; i < n; i++) {
    var y = 318 + i * 14, x0 = cx + dx + side * 66, x1 = cx + side * (150 + i * 14) + (side < 0 ? 0 : 0), coils = 7, pts = [];
    for (var c = 0; c <= coils * 2; c++) { var u = c / (coils * 2), amp = (c % 2 ? 1 : -1) * (6 - 4 * stretch) * (c === 0 || c === coils * 2 ? 0 : 1); pts.push([lerp(x0, x1, u), y + amp + Math.sin(t * (stretch > .4 ? 9 : 2.4) + i + c * .5) * (stretch > .4 ? 1.4 : 1.1)]); }
    s += '<path d="' + pathOf(pts) + '" fill="none" stroke="' + (stretch > .3 ? ORANGE : "#a8607a") + '" stroke-width="' + f(2.6 + stretch) + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  return s;
}
// o: dx (tooth moved, px), clasts 0..1 (bone eaten on the pressure side), newBone 0..1 (built behind), pdl (ligament
// highlight), bracket, wire, force 0..1 (arrow), squeeze 0..1 (too much force: the ligament crushed, grey), fibres
// {left, right: stretch 0..1}, rough (draw the new bone with the hand-drawn pen), cx
function toothCut(o) {
  o = o || {}; var cx = o.cx || 320, dx = o.dx || 0, t = now(), s = "", X = 120, W = 400;
  s += boneBlock(X, 360, W, 360, 3);
  // the socket wall: a darker line just outside the ligament, where the tooth stood at first
  var Ls = rootEdge(cx, -1), Rs = rootEdge(cx, 1);
  // new bone: the band the root leaves behind on the stretched side (olive, hatched)
  if (o.newBone > 0) {
    var band = Ls.map(function (p) { return [p[0] - 7, p[1]]; }).concat(Ls.slice().reverse().map(function (p) { return [p[0] + dx * o.newBone - 7, p[1]]; }));
    s += o.rough && typeof rPoly === "function" ? rPoly(band, { stroke: NEWB, strokeWidth: 1.6, fill: NEWB, fillStyle: "cross-hatch", hachureGap: 7, fillWeight: 1.3, roughness: 1.3 }) :
      '<path d="' + pathOf(band, true) + '" fill="' + NEWB + '" fill-opacity=".35" stroke="' + NEWB + '" stroke-width="1.6"/><path d="' + pathOf(band, true) + '" fill="url(#hatch)"/>';
    for (var b = 0; b < 4; b++) { var p = Ls[3 + b * 2]; s += '<ellipse cx="' + f(p[0] + dx * o.newBone * .5 - 8) + '" cy="' + f(p[1]) + '" rx="6" ry="9" fill="#7aa0b8" stroke="' + INK + '" stroke-width="1.2" opacity="' + clamp(o.newBone * 3 - b * .4).toFixed(2) + '"/>'; }   // bone-building cells
  }
  // bone eaten on the pressure side: the cells (orange, with bites) sit on the wall the root presses into
  var tooth = "";
  var sock = pathOf(Ls.concat([[cx, 694]]).concat(Rs.slice().reverse()));
  tooth += '<path d="' + sock + '" fill="none" stroke="' + (o.squeeze ? "#8e8a86" : PDL) + '" stroke-width="' + f(16 - 8 * (o.squeeze || 0)) + '" stroke-linejoin="round"' + (o.pdl ? ' opacity="1"' : "") + '/>';
  if (o.pdl) tooth += '<path d="' + sock + '" fill="none" stroke="' + BLUE + '" stroke-width="' + f(16 + 6 * Math.sin(t * 4)) + '" stroke-opacity="' + (.35 * o.pdl).toFixed(2) + '" stroke-linejoin="round"/>';
  tooth += '<path d="' + toothPath(cx) + '" fill="' + DENTIN + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="' + enamelPath(cx) + '" fill="' + ENAMEL + '" stroke="none"/><path d="' + toothPath(cx) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="' + pulpPath(cx) + '" fill="' + PULP + '" stroke="' + INK + '" stroke-width="1.4"/>' + '<path d="' + pulpPath(cx) + '" fill="#f3b3a3" opacity="' + (.45 * Math.pow(Math.max(0, Math.sin(t * 2.6)), 3)).toFixed(3) + '"/>';
  if (o.bracket !== false) tooth += bracket(cx, 250, 1);
  s += G("translate(" + f(dx) + " 0)", tooth);
  if (o.clasts > 0) for (var c = 0; c < 5; c++) {
    var q = Rs[2 + c * 2], k = clamp(o.clasts * 5 - c * .7), bx = q[0] + dx + 10, by = q[1];
    if (k <= 0) continue;
    s += G("translate(" + f(bx) + " " + f(by) + ") scale(" + f(.4 + .6 * k) + ")", '<path d="M-6 -12 Q10 -16 12 -4 Q16 4 8 12 Q-2 16 -8 8 Q-2 0 -8 -6 Z" fill="' + CLAST + '" stroke="' + INK + '" stroke-width="1.3"/><circle cx="3" cy="-1" r="2.6" fill="#7a2f1d"/>' +
      '<path d="M16 -6 l6 -2 M17 2 l7 1 M14 9 l5 4" stroke="' + ORANGE + '" stroke-width="1.6" stroke-linecap="round" opacity="' + (.5 + .5 * Math.sin(t * 6 + c)).toFixed(2) + '"/>');
  }
  s += gumBand(X, W, cx + dx * .6, 1);
  if (o.fibres) s += fibres(cx, dx, o.fibres.left || 0, -1, t) + fibres(cx, dx, o.fibres.right || 0, 1, t);
  if (o.wire !== false) s += '<path d="M60 250 L580 250" stroke="' + WIRE + '" stroke-width="5" stroke-linecap="round"/><path d="M60 248 L580 248" stroke="#e6eaee" stroke-width="1.4"/>';
  if (o.wire !== false && o.bracket !== false) s += G("translate(" + f(dx) + " 0)", bracketTie(cx, 250));
  if (o.force > 0) s += forceArrow(cx + dx + 110, 180, o.force, t);
  if (o.squeeze > 0) s += G("", '<path d="M' + f(cx + dx + 66) + ' 420 q14 30 0 60 q-14 30 0 60" stroke="#6d6a64" stroke-width="3" fill="none" stroke-dasharray="6 6"/>', o.squeeze);
  return s;
}
function bracket(cx, y, k) {   // a metal bracket bonded on the crown: base pad, the slot and four tie wings
  return '<rect x="' + f(cx - 30) + '" y="' + f(y - 26) + '" width="60" height="52" rx="6" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + f(cx - 24) + '" y="' + f(y - 34) + '" width="16" height="14" rx="3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + f(cx + 8) + '" y="' + f(y - 34) + '" width="16" height="14" rx="3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="' + f(cx - 24) + '" y="' + f(y + 20) + '" width="16" height="14" rx="3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + f(cx + 8) + '" y="' + f(y + 20) + '" width="16" height="14" rx="3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="' + f(cx - 30) + '" y="' + f(y - 6) + '" width="60" height="12" fill="' + STEELD + '" stroke="' + INK + '" stroke-width="1.4"/>';
}
function bracketTie(cx, y) { return '<path d="M' + f(cx - 26) + ' ' + f(y - 8) + ' Q' + f(cx) + ' ' + f(y - 16) + ' ' + f(cx + 26) + ' ' + f(y - 8) + ' M' + f(cx - 26) + ' ' + f(y + 8) + ' Q' + f(cx) + ' ' + f(y + 16) + ' ' + f(cx + 26) + ' ' + f(y + 8) + '" stroke="#9aa6b0" stroke-width="3" fill="none"/>'; }
function forceArrow(x, y, k, t) { k = clamp(k); if (k <= 0) return ""; var L = 110 * k * (1 + .08 * Math.sin(t * 5)), w = 7 + 3 * Math.sin(t * 5);
  return '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + L) + ' ' + f(y) + '" stroke="' + ORANGE + '" stroke-width="' + f(w) + '" stroke-linecap="round"/><path d="M' + f(x + L - 18) + ' ' + f(y - 16) + ' L' + f(x + L + 4) + ' ' + f(y) + ' L' + f(x + L - 18) + ' ' + f(y + 16) + '" stroke="' + ORANGE + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }

// ── a row of front teeth seen from the front: crowns over the gum, roots in the cut-away bone ───────────────────────
// o.k 0 crooked .. 1 straight; o.brackets 0..1 (how many are on), o.wire 0..1; o.crowd (squeezed into a small jaw);
// o.gap: index of a lost tooth (o.tilt: how far the neighbour leans into the gap); o.retainer 0..1 (bonded wire behind);
// o.tray 0..1 (clear tray); o.age 0..1 (crowding coming back slowly over the years); o.ghost: dashed outline of the start
var CROOK = [[-6, 8, -9], [10, -4, 12], [-14, 10, -16], [12, 6, 10], [-8, -6, -8], [6, 10, 7]];   // dx, dy, rotation per tooth
function arch(o) {
  o = o || {}; var k = o.k == null ? 0 : o.k, t = now(), n = 6, x0 = 320 - 2.5 * 86, s = "", wpts = [];
  var crowd = o.crowd || 0, sp = 86 - 14 * crowd;
  s += '<rect x="40" y="430" width="560" height="260" rx="12" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 14; i++) s += '<circle cx="' + f(60 + rnd(i + 9) * 520) + '" cy="' + f(560 + rnd(i * 2.3) * 110) + '" r="' + f(6 + rnd(i * 5) * 8) + '" fill="' + BONEL + '" stroke="' + BONED + '" stroke-width="1.2"/>';
  var T = [];
  for (var j = 0; j < n; j++) {
    if (o.gap === j) { T.push(null); continue; }
    var c = CROOK[j], amt = (1 - k) * (1 + crowd * .6) + (o.age || 0) * .8;
    var cx = 320 + (j - 2.5) * sp + c[0] * amt, cy = 400 + c[1] * amt, rot = c[2] * amt;
    if (o.gap != null && Math.abs(j - o.gap) === 1) { var dir = j > o.gap ? -1 : 1; rot += dir * 22 * (o.tilt || 0); cx += dir * 18 * (o.tilt || 0); }
    T.push([cx, cy, rot]);
  }
  T.forEach(function (q, j) {   // roots first (behind the gum), faint in the bone
    if (!q) return; s += G("rotate(" + f(q[2]) + " " + f(q[0]) + " " + f(q[1]) + ")", '<path d="M' + f(q[0] - 26) + ' ' + f(q[1] + 30) + ' Q' + f(q[0] - 22) + ' ' + f(q[1] + 190) + ' ' + f(q[0]) + ' ' + f(q[1] + 230) + ' Q' + f(q[0] + 22) + ' ' + f(q[1] + 190) + ' ' + f(q[0] + 26) + ' ' + f(q[1] + 30) + ' Z" fill="' + DENTIN + '" stroke="' + INK + '" stroke-width="1.8" opacity=".85"/>' +
      '<path d="M' + f(q[0] - 28) + ' ' + f(q[1] + 34) + ' Q' + f(q[0] - 24) + ' ' + f(q[1] + 194) + ' ' + f(q[0]) + ' ' + f(q[1] + 236) + ' Q' + f(q[0] + 24) + ' ' + f(q[1] + 194) + ' ' + f(q[0] + 28) + ' ' + f(q[1] + 34) + '" fill="none" stroke="' + PDL + '" stroke-width="3" opacity=".8"/>');
  });
  if (o.ghost) T.forEach(function (q, j) { if (!q) return; var gx = 320 + (j - 2.5) * 86; s += '<rect x="' + f(gx - 36) + '" y="250" width="72" height="150" rx="26" fill="none" stroke="' + BLUE + '" stroke-width="2.2" stroke-dasharray="7 6" opacity="' + o.ghost.toFixed(2) + '"/>'; });
  // gum: one band with a scallop around every neck
  var gd = "M40 470 L40 430";
  for (var g = 0; g < n; g++) { var gx2 = 320 + (g - 2.5) * sp; gd += " L" + f(gx2 - 43) + " 440 Q" + f(gx2) + " 380 " + f(gx2 + 43) + " 440"; }
  s += '<path d="' + gd + ' L600 430 L600 470 Z" fill="' + GUM + '" stroke="' + INK + '" stroke-width="2.2"/>';
  T.forEach(function (q, j) {   // crowns
    if (!q) { if (o.gap === j && o.ghostGap) s += '<rect x="' + f(320 + (j - 2.5) * sp - 34) + '" y="262" width="68" height="150" rx="26" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6" opacity=".5"/>'; return; }
    var cr = '<path d="M' + f(q[0] - 36) + ' ' + f(q[1] + 36) + ' L' + f(q[0] - 38) + ' ' + f(q[1] - 90) + ' Q' + f(q[0] - 36) + ' ' + f(q[1] - 128) + ' ' + f(q[0]) + ' ' + f(q[1] - 130) + ' Q' + f(q[0] + 36) + ' ' + f(q[1] - 128) + ' ' + f(q[0] + 38) + ' ' + f(q[1] - 90) + ' L' + f(q[0] + 36) + ' ' + f(q[1] + 36) + ' Q' + f(q[0]) + ' ' + f(q[1] + 46) + ' ' + f(q[0] - 36) + ' ' + f(q[1] + 36) + ' Z" fill="' + ENAMEL + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M' + f(q[0] - 22) + ' ' + f(q[1] - 100) + ' Q' + f(q[0] - 26) + ' ' + f(q[1] - 40) + ' ' + f(q[0] - 20) + ' ' + f(q[1] + 10) + '" stroke="#e4dccb" stroke-width="5" fill="none" stroke-linecap="round"/>';
    var bk = o.brackets == null ? 1 : clamp(o.brackets * n - j);
    if (bk > 0) cr += G("translate(" + f(q[0]) + " " + f(q[1] - 46) + ") scale(" + f(.55 * (.6 + .4 * bk)) + ") translate(" + f(-q[0]) + " " + f(-(q[1] - 46)) + ")", bracket(q[0], q[1] - 46), bk);
    s += G("rotate(" + f(q[2]) + " " + f(q[0]) + " " + f(q[1]) + ")", cr);
    var a = q[2] * Math.PI / 180; wpts.push([q[0] + Math.sin(-a) * -46 * 0 + 46 * Math.sin(a), q[1] - 46 * Math.cos(a)]);
  });
  if (o.wire > 0) {   // the arch wire threads through every slot: bent where the teeth are crooked
    var d = "M50 " + f(wpts[0][1]) + " L" + wpts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L590 " + f(wpts[wpts.length - 1][1]);
    s += '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - clamp(o.wire)).toFixed(3) + '" stroke="' + WIRE + '" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - clamp(o.wire)).toFixed(3) + '" stroke="#eef1f3" stroke-width="1.4" fill="none" stroke-linejoin="round"/>' + (o.wire >= 1 ? '<path d="' + d + '" pathLength="100" stroke-dasharray="6 94" stroke-dashoffset="' + f(-((t * 22) % 100)) + '" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>' : '');
  }
  if (o.retainer > 0) {   // bonded retainer: a thin wire glued on the back of the teeth, seen through them
    var rk = clamp(o.retainer), rx = 320 + (-2.5) * sp, rl = 5 * sp;
    s += '<path d="M' + f(rx) + ' 360 L' + f(rx + rl) + ' 360" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - rk).toFixed(3) + '" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (rk >= 1) s += '<path d="M' + f(rx) + ' 360 L' + f(rx + rl) + ' 360" pathLength="100" stroke-dasharray="7 93" stroke-dashoffset="' + f(-((t * 22) % 100)) + '" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    for (var r = 0; r < n; r++) if (rk * n > r) s += '<circle cx="' + f(rx + r * sp) + '" cy="360" r="7" fill="#dfe8ee" stroke="' + BLUE + '" stroke-width="1.8"/>';
  }
  if (o.tray > 0) {   // clear tray: one see-through shell over all the crowns
    var tk = clamp(o.tray), ty = 230 - (1 - tk) * 120;
    s += G("", '<path d="M44 ' + f(ty + 200) + ' L44 ' + f(ty + 40) + ' Q44 ' + f(ty) + ' 90 ' + f(ty) + ' L550 ' + f(ty) + ' Q596 ' + f(ty) + ' 596 ' + f(ty + 40) + ' L596 ' + f(ty + 200) + '" fill="#cfe3ef" fill-opacity=".45" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M70 ' + f(ty + 30) + ' Q80 ' + f(ty + 12) + ' 110 ' + f(ty + 12) + ' L250 ' + f(ty + 12) + '" stroke="#fbf8f1" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>', tk);
  }
  return s;
}

// ── the arch wire from above: nickel-titanium remembers its arch ─────────────────────────────────────────────────────
// bend 0 = its own smooth U, 1 = bent to fit crooked teeth; heat 0..1 = the warmth of the mouth (orange glow)
function wireTop(cx, cy, bend, heat, t) {
  var pts = [];
  for (var i = 0; i <= 40; i++) { var u = i / 40, a = Math.PI * (1 - u), x = cx + Math.cos(a) * 200, y = cy - Math.sin(a) * 230 + 130;
    var j = bend * (Math.sin(u * 23) * 26 + Math.sin(u * 9 + 1) * 14) * Math.sin(u * Math.PI); pts.push([x + j * Math.cos(a) * .6, y - j * Math.sin(a)]); }
  var d = pathOf(pts), s = "";
  if (heat > 0) s += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="' + f(22 + 4 * Math.sin(t * 3)) + '" stroke-opacity="' + (.22 * heat).toFixed(2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  return s + '<path d="' + d + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + WIRE + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="#eef1f3" stroke-width="1.6" fill="none"/><path d="' + d + '" pathLength="100" stroke-dasharray="6 94" stroke-dashoffset="' + f(-((t * 20) % 100)) + '" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
}
function heatWaves(cx, cy, t, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 3; i++) { var u = (t * .6 + i / 3) % 1, x = cx - 60 + i * 60, y = cy - u * 80;
  s += '<path d="M' + f(x) + ' ' + f(y) + ' q10 -12 0 -24 t0 -24" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + (k * Math.sin(u * Math.PI)).toFixed(2) + '"/>'; } return s; }

// ── small things for the analogy boxes ──────────────────────────────────────────────────────────────────────────────
function moon(x, y, r) { return '<path d="M' + f(x + r * .3) + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(x + r * .3) + ' ' + f(y + r) + ' A' + f(r * .78) + ' ' + f(r * .78) + ' 0 1 1 ' + f(x + r * .3) + ' ' + f(y - r) + ' Z" fill="#e9d38a" stroke="' + INK + '" stroke-width="2"/>'; }
function babyTooth(x, y, s) { return '<path d="M' + f(x - 18 * s) + ' ' + f(y) + ' Q' + f(x - 20 * s) + ' ' + f(y - 36 * s) + ' ' + f(x) + ' ' + f(y - 38 * s) + ' Q' + f(x + 20 * s) + ' ' + f(y - 36 * s) + ' ' + f(x + 18 * s) + ' ' + f(y) + ' L' + f(x + 10 * s) + ' ' + f(y + 20 * s) + ' L' + f(x) + ' ' + f(y + 6 * s) + ' L' + f(x - 10 * s) + ' ' + f(y + 20 * s) + ' Z" fill="' + ENAMEL + '" stroke="' + INK + '" stroke-width="2"/>'; }

return { toothCut: toothCut, arch: arch, wireTop: wireTop, heatWaves: heatWaves, bracket: bracket, forceArrow: forceArrow, rootEdge: rootEdge, toothPath: toothPath,
  boneBlock: boneBlock, moon: moon, babyTooth: babyTooth, C: { BONE: BONE, GUM: GUM, ENAMEL: ENAMEL, DENTIN: DENTIN, PULP: PULP, PDL: PDL, WIRE: WIRE, STEEL: STEEL } };
})();
