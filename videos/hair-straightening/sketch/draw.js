/* «فرد الشعر» — the episode's own drawings, in the «اسكتش» hand locked after «الولادة» and «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes
   from reference photos (refs/SOURCES.md): the flat iron from studio photos of a ceramic straightener (open, side) and of
   a stylist ironing a lock (face view over the hair), curly and straight locks from macro photos, the uterus traced from a
   labelled diagram, the kidney from a cut-away illustration, the cream jar and the salon bottle from product photos.
   Builds on the «مكبس الرموش» module LC (videos/lash-curler/sketch/draw.js): its helpers, defs, the hair-shaft cut, the
   keratin rope, the cuticle and the phone. Each drawing works in local units and is placed with (x, y, s). */
var HS = (function () {
var L = LC, f = L.f, rnd = L.rnd, CR = L.CR, shape = L.shape, solid = L.solid, line = L.line, vol = L.vol, place = L.place, G = L.G, clipTo = L.clipTo;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", HAIR = "#3b2519", HAIRM = "#5a3a26", HAIRL = "#8a5f3e";
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function hatch(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#lch)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
var DEFS = '<defs>' +
  '<linearGradient id="hsblk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6168"/><stop offset=".18" stop-color="#2c2f35"/><stop offset=".6" stop-color="#17191d"/><stop offset=".85" stop-color="#26292e"/><stop offset="1" stop-color="#0e0f12"/></linearGradient>' +
  '<linearGradient id="hsblkx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0e0f12"/><stop offset=".25" stop-color="#2c2f35"/><stop offset=".45" stop-color="#4f535a"/><stop offset=".7" stop-color="#1d1f24"/><stop offset="1" stop-color="#0e0f12"/></linearGradient>' +
  '<linearGradient id="hscer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e2c4"/><stop offset=".5" stop-color="#d8bd8c"/><stop offset="1" stop-color="#b8996a"/></linearGradient>' +
  '<linearGradient id="hsheat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb347" stop-opacity="0"/><stop offset=".3" stop-color="#ff8a3d" stop-opacity=".75"/><stop offset=".7" stop-color="#ff6a2b" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></linearGradient>' +
  '<radialGradient id="hsC" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#9aa0a6"/><stop offset=".5" stop-color="#4b5056"/><stop offset="1" stop-color="#1c1f22"/></radialGradient>' +
  '<radialGradient id="hsO" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#ff9f8f"/><stop offset=".5" stop-color="#d8392b"/><stop offset="1" stop-color="#7d160e"/></radialGradient>' +
  '<radialGradient id="hsH" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e6e8"/><stop offset="1" stop-color="#a3aab0"/></radialGradient>' +
  '<radialGradient id="hsvap" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#f4f1ea" stop-opacity=".55"/><stop offset="1" stop-color="#f4f1ea" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="hsbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e2d6"/><stop offset=".22" stop-color="#ffffff"/><stop offset=".55" stop-color="#efe8dc"/><stop offset=".85" stop-color="#cfc5b4"/><stop offset="1" stop-color="#b9ad99"/></linearGradient>' +
  '<linearGradient id="hsgold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6a2e"/><stop offset=".3" stop-color="#e8cf8a"/><stop offset=".55" stop-color="#b8924a"/><stop offset="1" stop-color="#6e521f"/></linearGradient>' +
  '<linearGradient id="hshairsh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#f3d9b8" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
  '<filter id="hsglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="hssoft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>' +
  '</defs>';

// ═══ a lock of hair (after macro photos of curly and straight locks): N hairs from the root (top, y = 0) down a length Lh.
//  o.curl 0 (straight) .. 1 (tight curls) · o.rootCurl: the first fraction near the root is curly, the rest follows o.curl
//  (the new growth after a relaxer) · o.from/o.to: a curl that changes along the length (the iron passing: straight above
//  o.split, curly below) · o.wet: drops on it · o.shine · o.frizz: fly-aways and split ends · o.col ═══
function lock(x, y, s, o) {
  o = o || {}; var t = now(), N = o.n || 44, Lh = o.len || 560, W = o.w || 70, out = "", back = "";
  var cols = o.cols || [HAIR, "#46301f", "#2e1d13", HAIRM, "#3f2a1c"];
  function curlAt(u) { if (o.split != null) return u < o.split ? (o.top == null ? 0 : o.top) : (o.bottom == null ? 1 : o.bottom);
    if (o.rootCurl) return u < o.rootCurl ? 1 : (o.curl || 0); return o.curl || 0; }
  for (var i = 0; i < N; i++) {
    var r1 = rnd(i * 3 + 1), r2 = rnd(i * 7 + 2), r3 = rnd(i * 11 + 5), x0 = (r1 - .5) * W * .5, pts = [], ph = r2 * 6.28, per = 70 + r3 * 18;
    var sway = Math.sin(t * 1.2 + i * .3) * 2.5, curlSum = 0;
    for (var k = 0; k <= 60; k++) { var u = k / 60, c = curlAt(u), spread = (r1 - .5) * W * (.5 + u * .9) * (1 + c * .4);
      curlSum = lerp(curlSum, c, .25);
      var amp = curlSum * (22 + r3 * 10) * (.4 + u * .6), yy = u * Lh * (1 - curlSum * .28);
      pts.push([x0 * (1 - u) + spread + Math.sin(yy / per * 6.28 + ph) * amp + sway * u, yy]); }
    var w = 2 + r2 * 1.6, col = cols[i % cols.length], d = CR(pts, false);
    var strand = '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
    if (r1 < .35) back += strand.replace(col, "#24160d"); else out += strand;
    if (i % 3 === 0) out += '<path d="' + d + '" stroke="' + HAIRL + '" stroke-width="' + f(w * .4) + '" fill="none" stroke-linecap="round" opacity=".75" transform="translate(-1 0)"/>';
    if (o.frizz && r3 < o.frizz) { var p = pts[60], q = pts[56]; out += line([p, [p[0] + (r2 - .5) * 30, p[1] + 14], [p[0] + (r2 - .5) * 44, p[1] + 26]], col, 1.4) + line([p, [p[0] + (r1 - .3) * 26, p[1] + 20]], col, 1.2); out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="2" fill="' + ORANGE + '" opacity=".7"/>'; }
  }
  var sh = "";
  if (o.shine) { var sy = Lh * (o.split != null ? o.split * .5 : .35); sh = '<ellipse cx="0" cy="' + f(sy) + '" rx="' + f(W * .75) + '" ry="' + f(Lh * (o.split != null ? o.split * .32 : .18)) + '" fill="url(#hshairsh)" opacity="' + (o.shine) + '"/>'; }
  var drops = ""; if (o.wet) for (i = 0; i < 9; i++) { var dy = ((t * 30 + i * 70) % Lh), dx = (rnd(i * 5) - .5) * W * 1.1; drops += L.drop(dx, dy, 6 + rnd(i) * 3, "#7fb2d6"); }
  return place(x, y, s, back + out + sh + drops);
}

// ═══ the flat iron, side view, open (after studio photos of a ceramic straightener): two arms on a hinge at the left, each
//  a rubber-gripped handle then a plate housing with the ceramic plate on a floating cushion; the hinge cap and the swivel
//  cord, the display with the temperature, the +/- and power buttons on the upper arm. o.open (deg), o.hot: the plates glow,
//  o.steam, o.temp ═══
function ironSide(x, y, s, o) {
  o = o || {}; var t = now(), a = o.open == null ? 16 : o.open, out = "";
  function arm(up) {
    var r = "", sgn = up ? -1 : 1;
    // the housing outline: handle (thick, slightly waisted) then the plate section, rounded tip (read off the photo grid)
    var A = [[0, -22], [120, -27], [250, -24], [330, -26], [380, -21], [720, -19], [760, -12], [772, 2], [760, 16], [720, 22], [380, 22], [330, 27], [250, 25], [120, 28], [0, 24], [-20, 2]];
    if (up) A = A.map(function (p) { return [p[0], -p[1]]; });
    r += solid(A, "url(#hsblk)", 2.6);
    r += clipTo(A, '<rect x="0" y="' + (up ? 8 : -26) + '" width="770" height="9" fill="#fff" opacity=".18"/>' + hatch([[40, up ? -16 : 18], [740, up ? -12 : 16]], 10, .5));
    // grip ridges on the handle
    for (var i = 0; i < 9; i++) r += line([[150 + i * 15, -18 * sgn * -1], [150 + i * 15, 18 * sgn * -1]], "#4a4e55", 2);
    // the plate on the inner face: ceramic, with the floating cushion line
    var py = up ? 22 : -22, ph = up ? 12 : -12;
    var P = [[395, py], [745, py], [748, py + ph], [395, py + ph]];
    r += solid(P, "url(#hscer)", 1.8) + line([[400, py + ph * .45], [742, py + ph * .45]], "#fff", 1.4, ' opacity=".6"');
    if (o.hot) r += '<rect x="395" y="' + (up ? py : py + ph) + '" width="353" height="' + Math.abs(ph) + '" fill="url(#hsheat)" opacity="' + f(.55 + .35 * Math.sin(t * 4)) + '" filter="url(#hsglow)"/>';
    return r;
  }
  var upper = arm(true), lower = arm(false);
  out += '<ellipse cx="420" cy="80" rx="380" ry="16" fill="' + INK + '" opacity=".14" filter="url(#lcsoft)"/>';
  out += G('rotate(' + f(a / 2) + ')', lower);
  out += G('rotate(' + f(-a / 2) + ')', upper +
    // display and buttons on the upper arm's outer face (seen edge-on, a little from above)
    solid([[270, -34], [350, -34], [352, -24], [268, -24]], "#101114", 1.6) + '<text x="309" y="-26" text-anchor="middle" style="font:700 10px \'Noto Sans\';fill:#ff7a3a">' + (o.temp || "230°") + '</text>' +
    '<circle cx="372" cy="-29" r="5" fill="#2c2f35" stroke="#7a7f86" stroke-width="1.2"/><circle cx="386" cy="-29" r="5" fill="#2c2f35" stroke="#7a7f86" stroke-width="1.2"/><circle cx="240" cy="-29" r="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.2"/>');
  // the hinge: metal cap with a pin, the swivel cord out of the back
  out += line([[-30, 0], [-90, 6], [-160, 30], [-230, 24]], "#1b1c20", 9) + line([[-30, 0], [-90, 6], [-160, 30], [-230, 24]], "#4a4e55", 2, ' opacity=".7"');
  for (var i = 0; i < 6; i++) out += line([[-26 - i * 9, -9], [-26 - i * 9, 9]], "#3b3e44", 6);
  out += '<circle cx="0" cy="0" r="30" fill="url(#lcmet)" stroke="' + INK + '" stroke-width="2.4"/><circle cx="0" cy="0" r="12" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".7"/>';
  if (o.steam) out += steam(560, -70, 1, 5);
  return place(x, y, s, out);
}
// steam wisps rising (alive), optional tiny formaldehyde molecules carried in them
function steam(x, y, s, n, mol) {
  var t = now(), out = "";
  for (var i = 0; i < (n || 5); i++) { var sy = (t * 34 + i * 37) % 180, op = clamp(1 - sy / 180), sx = (i - (n || 5) / 2) * 34 + Math.sin(t * 2 + i) * 8;
    var P = [[sx, -sy], [sx - 16, -sy - 26], [sx + 4, -sy - 52], [sx - 14, -sy - 80]];
    out += '<path d="' + CR(P, false) + '" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity="' + f(op * .85) + '"/><path d="' + CR(P, false) + '" stroke="#a9b3ba" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="' + f(op) + '"/>';
    if (mol && i % 2 === 0) out += place(sx - 6, -sy - 60, .2, formaldehyde(0, 0, 1, { tiny: 1 }), (t * 30 + i * 50) % 360);
  }
  return place(x, y, s, out);
}

// ═══ the flat iron seen face-on, clamped on a vertical lock (after photos of a stylist ironing a lock): the upper arm's outer
//  face with the rubber grip, the display and buttons, the tip; the lock passes behind the plates, straight and shiny above the
//  iron (already pressed) and curly below. o.hot, o.steam, o.mol ═══
function ironFace(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  var F = [[-330, -34], [-120, -40], [80, -38], [300, -36], [345, -22], [352, 0], [345, 22], [300, 36], [80, 38], [-120, 40], [-330, 34], [-350, 0]];
  out += '<ellipse cx="0" cy="58" rx="350" ry="14" fill="' + INK + '" opacity=".16" filter="url(#lcsoft)"/>';
  // the lower arm peeks out below
  out += solid(F.map(function (p) { return [p[0] + 6, p[1] + 14]; }), "#15171b", 2);
  out += solid(F, "url(#hsblk)", 2.6);
  out += clipTo(F, '<rect x="-350" y="-30" width="700" height="10" fill="#fff" opacity=".2"/>' + hatch([[-330, 26], [340, 24]], 12, .45) +
    // the grip zone with ribs
    (function () { var r = ""; for (var i = 0; i < 12; i++) r += line([[-300 + i * 14, -30], [-300 + i * 14, 30]], "#3b3e44", 3); return r; })());
  out += solid([[-40, -16], [60, -16], [62, 12], [-42, 12]], "#0b0c0e", 1.6) + '<text x="11" y="5" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:#ff7a3a">' + (o.temp || "230°") + '</text>';
  out += '<circle cx="92" cy="-2" r="9" fill="#2c2f35" stroke="#8a9097" stroke-width="1.4"/><path d="M87 -2 h10" stroke="#ddd" stroke-width="2"/><circle cx="118" cy="-2" r="9" fill="#2c2f35" stroke="#8a9097" stroke-width="1.4"/><path d="M113 -2 h10 M118 -7 v10" stroke="#ddd" stroke-width="2"/>';
  out += '<circle cx="-80" cy="-2" r="11" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-80 -8 v7 M-85 -5 a7 7 0 1 0 10 0" stroke="#fff" stroke-width="2" fill="none"/>';
  // hinge cap and cord at the left end
  out += '<circle cx="-352" cy="0" r="28" fill="url(#lcmet)" stroke="' + INK + '" stroke-width="2.2"/><circle cx="-352" cy="0" r="10" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.4"/>' + line([[-380, 6], [-430, 30], [-470, 90]], "#1b1c20", 9);
  if (o.hot) out += '<rect x="120" y="-50" width="220" height="12" rx="6" fill="#ff8a3d" opacity="' + f(.35 + .25 * Math.sin(t * 4)) + '" filter="url(#hsglow)"/>';
  if (o.steam) out += steam(230, -46, .8, 5, o.mol);
  return place(x, y, s, out);
}

// ═══ keratin chains (after textbook alpha-keratin diagrams): three coiled chains side by side, weak (hydrogen) bonds as
//  blue dashes, strong (disulfide) bridges as yellow S–S. o.wave: the bundle bends like a curl · o.hOpen 0..1: weak bonds
//  open (iron, heat) · o.water: H2O in the open gaps · o.ssBroken 0..1: the strong bridges cut (relaxer), shown snapped with
//  an orange crack · o.xlink: new formaldehyde bridges (orange, with a tiny CH2) ═══
function chains(x, y, s, o) {
  o = o || {}; var t = now(), n = 3, Lc = 500, gap = 74, wave = o.wave || 0, out = "", bonds = "";
  function P(u, v) { var xx = -Lc / 2 + u * Lc, yy = v + Math.sin(u * Math.PI * 2 * 1.5) * wave * 70; return [xx, yy]; }
  for (var c = 0; c < n; c++) {
    var v0 = (c - 1) * gap;
    for (var i = 0; i < 130; i++) { var u1 = i / 130, u2 = (i + 1) / 130, ph1 = u1 * 19 * Math.PI + c, z = Math.cos(ph1);
      var p1 = P(u1, v0 + Math.sin(ph1) * 18), p2 = P(u2, v0 + Math.sin(u2 * 19 * Math.PI + c) * 18), seg = 'M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]);
      if (z <= 0) out = '<path d="' + seg + '" stroke="' + KERD + '" stroke-width="8" stroke-linecap="round"/>' + out;
      else out += '<path d="' + seg + '" stroke="' + INK + '" stroke-width="13.5" stroke-linecap="round"/><path d="' + seg + '" stroke="' + KER + '" stroke-width="11" stroke-linecap="round"/><path d="M' + f(p1[0]) + ' ' + f(p1[1] - 2.5) + ' L' + f(p2[0]) + ' ' + f(p2[1] - 2.5) + '" stroke="' + KERL + '" stroke-width="3" stroke-linecap="round"/>';
    }
  }
  for (c = 0; c < n - 1; c++) for (var b = 0; b < 12; b++) {
    var u = .05 + b * .08 + c * .02, isS = b === 3 || b === 8, isX = o.xlink && (b === 1 || b === 5 || b === 10), a = P(u, (c - 1) * gap + 18), z2 = P(u, c * gap - 18), m = [(a[0] + z2[0]) / 2, (a[1] + z2[1]) / 2];
    if (isS) {
      var br = rnd(b + c * 30) < (o.ssBroken || 0);
      if (!br) bonds += line([a, z2], "#e0b62f", 6) + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1] + 6) + '" r="8" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + f(z2[0]) + '" cy="' + f(z2[1] - 6) + '" r="8" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.5"/>';
      else { var mA = [lerp(a[0], m[0], .55), lerp(a[1], m[1], .55) - 4], mZ = [lerp(z2[0], m[0], .55), lerp(z2[1], m[1], .55) + 4];
        bonds += line([a, mA], "#e0b62f", 6) + line([z2, mZ], "#e0b62f", 6) + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1] + 6) + '" r="8" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + f(z2[0]) + '" cy="' + f(z2[1] - 6) + '" r="8" fill="#f2cf4a" stroke="' + INK + '" stroke-width="1.5"/>' +
          line([[m[0] - 12, m[1] - 6], [m[0] - 3, m[1] + 2], [m[0] + 4, m[1] - 5], [m[0] + 12, m[1] + 4]], ORANGE, 3) + '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="15" fill="' + ORANGE + '" opacity=".18"/>'; }
      continue;
    }
    if (isX) { var gl = .5 + .5 * Math.sin(t * 4 + b);
      bonds += '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="' + f(13 + gl * 3) + '" fill="' + ORANGE + '" opacity=".22"/>' + line([a, z2], ORANGE, 5) + '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="8" fill="url(#hsC)" stroke="' + INK + '" stroke-width="1.2"/>';
      continue; }
    var open = rnd(b * 3 + c * 20) < (o.hOpen || 0);
    if (!open) bonds += line([a, z2], BLUE, 2.8, ' stroke-dasharray="4 4"') + '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="3.4" fill="' + BLUE + '"/>';
    else bonds += line([a, [lerp(a[0], m[0], .5), lerp(a[1], m[1], .5)]], "#8a9aa8", 2.2, ' stroke-dasharray="3 4" opacity=".55"') + line([z2, [lerp(z2[0], m[0], .5), lerp(z2[1], m[1], .5)]], "#8a9aa8", 2.2, ' stroke-dasharray="3 4" opacity=".55"') + (o.water ? L.water(m[0] + Math.sin(t * 2 + b) * 3, m[1], .9) : '');
  }
  return place(x, y, s, bonds + out);
}

// ═══ formaldehyde, ball-and-stick (real geometry: planar, H–C–H about 116°, C=O double bond): carbon dark grey, oxygen red,
//  two hydrogens white, shaded spheres ═══
function formaldehyde(x, y, s, o) {
  o = o || {}; var out = "", C = [0, 0], O = [0, -110], H1 = [Math.sin(2.03) * 95, -Math.cos(2.03) * 95], H2 = [-Math.sin(2.03) * 95, -Math.cos(2.03) * 95];
  function bond(p, q, dbl) { if (!dbl) return line([p, q], INK, 14) + line([p, q], "#d8d2c6", 9) + line([p, q], "#fff", 2.5, ' opacity=".6"');
    return [-9, 9].map(function (d) { return line([[p[0] + d, p[1]], [q[0] + d, q[1]]], INK, 11) + line([[p[0] + d, p[1]], [q[0] + d, q[1]]], "#d8d2c6", 6.5); }).join(""); }
  function ball(p, r, g) { return '<circle cx="' + f(p[0] + 6) + '" cy="' + f(p[1] + 8) + '" r="' + r + '" fill="' + INK + '" opacity=".15" filter="url(#lcsoft)"/><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + r + '" fill="url(#' + g + ')" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="' + f(p[0] - r * .35) + '" cy="' + f(p[1] - r * .4) + '" rx="' + f(r * .25) + '" ry="' + f(r * .16) + '" fill="#fff" opacity=".7"/>'; }
  out += bond(C, O, true) + bond(C, H1) + bond(C, H2) + ball(H1, 30, "hsH") + ball(H2, 30, "hsH") + ball(C, 44, "hsC") + ball(O, 46, "hsO");
  if (!o.tiny) out += lab2(O[0] + 4, O[1], "O", "#fff") + lab2(C[0] + 4, C[1], "C", "#fff") + lab2(H1[0] + 3, H1[1], "H", INK) + lab2(H2[0] + 3, H2[1], "H", INK);
  return place(x, y, s, out);
}
function lab2(x, y, t, c) { return '<text x="' + f(x) + '" y="' + f(y + 9) + '" text-anchor="middle" style="font:800 24px \'Noto Sans\';fill:' + c + '">' + t + '</text>'; }

// ═══ the salon bottle (after product photos of smoothing treatments): a tall round-shouldered bottle with a flip cap, a
//  wrap label with the product name, a liquid level window; o.label (Arabic line on it), o.vapor, o.cross ═══
function bottle(x, y, s, o) {
  o = o || {}; var out = "";
  var B = [[-70, -150], [-58, -190], [-36, -204], [36, -204], [58, -190], [70, -150], [72, 230], [64, 248], [-64, 248], [-72, 230]];
  out += '<ellipse cx="10" cy="256" rx="96" ry="12" fill="' + INK + '" opacity=".2" filter="url(#lcsoft)"/>';
  out += solid(B, "url(#hsbottle)", 2.6);
  out += clipTo(B, '<rect x="-72" y="40" width="150" height="210" fill="#e5d3b0" opacity=".55"/><path d="M-72 40 Q0 32 76 40" stroke="#c9ae7a" stroke-width="2" fill="none"/>' + hatch([[52, -150], [56, 230]], 16, .5) + '<rect x="-52" y="-180" width="12" height="400" rx="6" fill="#fff" opacity=".7"/>');
  // cap: collar, flip top with hinge line and the spout
  out += solid([[-38, -204], [38, -204], [40, -226], [-40, -226]], "url(#hsgold)", 2) + solid([[-34, -226], [34, -226], [30, -262], [-30, -262]], "#2b2b31", 2.2) + line([[-30, -244], [30, -244]], "#55565e", 1.6) + '<rect x="-24" y="-258" width="14" height="10" rx="3" fill="#55565e"/>';
  // the label
  var LB = [[-72, -120], [72, -120], [72, 120], [-72, 120]];
  out += clipTo(B, '<rect x="-72" y="-120" width="150" height="240" fill="#2f3f52"/><rect x="-72" y="-120" width="150" height="240" fill="url(#lcv)" opacity=".5"/>' +
    '<path d="M-72 -90 H76 M-72 96 H76" stroke="url(#hsgold)" stroke-width="3"/>' +
    '<text x="0" y="-48" text-anchor="middle" style="font:800 30px \'Noto Serif\';fill:#e8cf8a;letter-spacing:1px">KERATIN</text>' +
    '<text x="0" y="-20" text-anchor="middle" style="font:600 13px \'Noto Sans\';fill:#d9e2ea;letter-spacing:2px">SMOOTHING</text>' +
    '<text x="0" y="22" text-anchor="middle" style="font:800 ' + ((o.label || '').length > 8 ? 15 : 24) + 'px \'Noto Sans Arabic\';fill:#fff">' + (o.label || "كيراتين") + '</text>' +
    '<text x="0" y="60" text-anchor="middle" style="font:600 12px \'Noto Sans\';fill:#b9c6d2">1000 ml</text>');
  out += '<path d="' + CR(B, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  if (o.vapor) out += steam(0, -270, 1, 4, o.mol);
  if (o.cross) out += '<path d="M-90 -30 L90 80 M90 -30 L-90 80" stroke="' + ORANGE + '" stroke-width="12" stroke-linecap="round" opacity=".92"/>';
  return place(x, y, s, out);
}

// ═══ the relaxer jar (after photos of an open cosmetic jar): a squat white jar, threaded rim, the lid leaning on it, a
//  whipped cream surface with a peak, the tint brush across it; o.label ═══
function jar(x, y, s, o) {
  o = o || {}; var out = "";
  out += '<ellipse cx="0" cy="150" rx="210" ry="22" fill="' + INK + '" opacity=".18" filter="url(#lcsoft)"/>';
  // the lid leaning on the right
  out += G('translate(190 40) rotate(-14)', solid([[-26, -110], [26, -110], [30, 110], [-30, 110]], "#e9eef0", 2.2) + '<ellipse cx="-27" cy="0" rx="12" ry="110" fill="#cfd6da" stroke="' + INK + '" stroke-width="2"/>' + hatch([[18, -100], [22, 100]], 12, .5));
  var J = [[-140, -60], [140, -60], [146, 110], [130, 140], [-130, 140], [-146, 110]];
  out += solid(J, "url(#hsbottle)", 2.6);
  out += clipTo(J, '<rect x="-150" y="-10" width="300" height="80" fill="#c94f3c"/><rect x="-150" y="-10" width="300" height="80" fill="url(#lcv)" opacity=".5"/>' +
    '<text x="0" y="34" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#fff">' + (o.label || "كريم فرد") + '</text>' +
    '<text x="0" y="60" text-anchor="middle" style="font:700 12px \'Noto Sans\';fill:#ffe2d8;letter-spacing:2px">RELAXER</text>' + hatch([[118, -50], [124, 130]], 18, .5) + '<rect x="-120" y="-55" width="14" height="190" rx="7" fill="#fff" opacity=".7"/>');
  out += '<path d="' + CR(J, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // rim threads and the cream
  out += '<ellipse cx="0" cy="-60" rx="140" ry="30" fill="#eef1f2" stroke="' + INK + '" stroke-width="2.4"/>' + line([[-136, -50], [136, -50]], "#c4ccd1", 2);
  out += '<ellipse cx="0" cy="-58" rx="124" ry="22" fill="#fbfaf6" stroke="#c9c3b6" stroke-width="1.6"/>';
  out += solid([[-60, -60], [-20, -74], [6, -104], [14, -78], [60, -66], [30, -52], [-30, -50]], "#ffffff", 1.6, 'lcs') + line([[-30, -64], [4, -96]], "#d9d3c6", 1.6);
  // the tint brush across
  out += G('translate(-40 -110) rotate(-24)', solid([[-200, -9], [40, -12], [40, 12], [-200, 9]], "#2a2a30", 2) + solid([[40, -14], [70, -14], [70, 14], [40, 14]], "url(#lcmet)", 1.6) + solid([[70, -20], [140, -18], [150, 0], [140, 18], [70, 20]], "#f0efe9", 1.8) + line([[80, -10], [140, -8]], "#d6d2c6", 1.4) + line([[80, 8], [140, 6]], "#d6d2c6", 1.4));
  return place(x, y, s, out);
}

// ═══ a shirt collar standing stiff (after photos of a starched dress shirt): the collar band and two points standing crisp,
//  the yoke, the placket with buttons, folds; a starch spray can puffing a mist ═══
function collar(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = "#f4f6f8", WD = "#c9d3db";
  function poly(pts, fill, sw) { var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z";
    return '<path d="' + d + '" fill="' + fill + '" stroke="none"/><path d="' + d + '" fill="url(#lcs)"/><path d="' + d + '" fill="#000" filter="url(#lcsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2.4) + '" stroke-linejoin="round"/>'; }
  // the hanger: hook and wooden bar under the shoulders
  out += '<path d="M0 -190 C0 -230 40 -236 44 -210 C46 -196 30 -190 18 -196" stroke="url(#lcmet)" stroke-width="7" fill="none"/><path d="M0 -190 C0 -230 40 -236 44 -210" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  // shirt body with the shoulders sloping, sleeves hanging at the sides, tails curving at the hem
  var BODY = [[-60, -142], [-150, -118], [-232, -84], [-262, -40], [-272, 120], [-236, 124], [-226, 360], [-120, 384], [0, 370], [120, 384], [226, 360], [236, 124], [272, 120], [262, -40], [232, -84], [150, -118], [60, -142]];
  out += poly(BODY, W) + clipTo(BODY, hatch([[214, -70], [220, 360]], 30, .45));
  out += line([[-232, -84], [-226, 120]], WD, 2) + line([[232, -84], [226, 120]], WD, 2) + line([[-200, -96], [-60, -110], [60, -110], [200, -96]], WD, 2, ' stroke-dasharray="6 5"');
  // pocket, placket and buttons
  out += poly([[-170, 30], [-90, 30], [-90, 120], [-130, 134], [-170, 120]], "#f7f9fa", 1.8) + line([[-170, 44], [-90, 44]], WD, 1.6);
  out += poly([[-24, -60], [24, -60], [24, 372], [-24, 372]], "#fbfcfd", 2);
  for (var i = 0; i < 5; i++) out += '<circle cx="0" cy="' + (-20 + i * 82) + '" r="9" fill="#efefe8" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-3" cy="' + (-21 + i * 82) + '" r="1.4" fill="' + INK + '"/><circle cx="3" cy="' + (-19 + i * 82) + '" r="1.4" fill="' + INK + '"/>';
  // the collar band standing up round the empty neck, the inside of the back showing, then the two crisp points
  out += '<ellipse cx="0" cy="-150" rx="74" ry="22" fill="#8e9aa4" stroke="' + INK + '" stroke-width="2"/>';
  out += poly([[-78, -150], [-74, -196], [74, -196], [78, -150], [60, -120], [-60, -120]], "#eef2f5") + line([[-70, -186], [70, -186]], WD, 1.6, ' stroke-dasharray="5 4"');
  out += '<ellipse cx="0" cy="-196" rx="74" ry="18" fill="#d9e0e5" stroke="' + INK + '" stroke-width="2"/>';
  out += poly([[-6, -124], [-80, -176], [-132, -40], [-30, -66]], W) + line([[-22, -124], [-116, -50]], WD, 1.4, ' stroke-dasharray="5 4"');
  out += poly([[6, -124], [80, -176], [132, -40], [30, -66]], W) + line([[22, -124], [116, -50]], WD, 1.4, ' stroke-dasharray="5 4"');
  [[-118, -56], [118, -56], [-60, -190]].forEach(function (p, k) { var g = .5 + .5 * Math.sin(t * 3 + k * 2); out += G('translate(' + p[0] + ' ' + p[1] + ') scale(' + f(.6 + g * .5) + ')', '<path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z" fill="#fff" stroke="' + INK + '" stroke-width="1"/>'); });
  if (o.can !== false) {
    out += G('translate(250 -170) rotate(-24)', solid([[-36, -60], [36, -60], [38, 150], [-38, 150]], "#4f86b0", 2.4) + '<rect x="-36" y="-20" width="72" height="100" fill="#f4f1e6"/><text x="0" y="40" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">نشا</text>' + hatch([[26, -56], [30, 146]], 12, .5) +
      solid([[-28, -60], [28, -60], [22, -86], [-22, -86]], "url(#lcmet)", 2) + solid([[-12, -86], [12, -86], [12, -108], [-12, -108]], "#e8e4d8", 1.8) + '<circle cx="-12" cy="-98" r="3" fill="' + INK + '"/>');
    for (i = 0; i < 26; i++) { var k = (t * .8 + i / 26) % 1, a = (rnd(i) - .5) * .5, r = 20 + k * 150; out += '<circle cx="' + f(196 - Math.cos(a) * r) + '" cy="' + f(-262 + Math.sin(a) * r + k * 40) + '" r="' + f(2 + k * 3) + '" fill="#bcd8ec" opacity="' + f((1 - k) * .9) + '"/>'; }
  }
  return place(x, y, s, out);
}

// ═══ the woman (shared person kit), close-up head and shoulders, salon cape; long straight hair given silky shine strands;
//  o.mood: "happy" | "teary" (watering, reddened eyes, a cough), o.vapor: steam with formaldehyde rising to her face,
//  o.iron: a stylist's iron clamped on a lock at the side ═══
function woman(x, y, s, o) {
  o = o || {}; var t = now(), out = "", teary = o.mood === "teary";
  var P = PERSON.front({ x: x, y: y + 0.415 * 400 * s, s: s, outfit: { base: "woman", colors: { shirt: "#2b2d33", shirtD: "#1b1c20", hair: "#3b2519", hairL: "#8a5f3e" } }, breath: (Math.sin(t * 1.6) + 1) / 2,
    face: teary ? { eyes: .55, brows: "worried", mouth: "frown", look: [.2, -.2] } : { eyes: 1, brows: "raised", mouth: "smile", look: [-.15, 0] }, head: { turn: teary ? .15 : -.1, tilt: teary ? 4 : -3 } });
  out += P.svg;
  var H = P.joints.head || [x, y], hx = H[0], hy = H[1], u = s * 400 / 100; // u: one hundredth of the body height
  // silky straight strands over the kit's hair mass, falling past the shoulders, with a moving shine band
  var hair = "";
  for (var i = 0; i < 70; i++) { var side = i < 35 ? -1 : 1, k = (i % 35) / 35, x0 = hx + side * (3.2 + k * 1.6) * u, y0 = hy - 3.6 * u + k * 4 * u;
    hair += line([[x0, y0], [x0 + side * (.6 + k) * u, y0 + 6 * u], [x0 + side * (1.2 + k * .8) * u, y0 + 14 * u + rnd(i) * 3 * u]], i % 3 ? "#2a1a10" : "#6b4630", .9 + rnd(i * 3) * 1.1, ' opacity=".75"'); }
  var shy = hy + 2 * u + Math.sin(t * .8) * u;
  hair += '<ellipse cx="' + f(hx - 4 * u) + '" cy="' + f(shy) + '" rx="' + f(.9 * u) + '" ry="' + f(5 * u) + '" fill="#f3d9b8" opacity=".35" filter="url(#lcsoft)"/><ellipse cx="' + f(hx + 4.2 * u) + '" cy="' + f(shy + u) + '" rx="' + f(.9 * u) + '" ry="' + f(5 * u) + '" fill="#f3d9b8" opacity=".35" filter="url(#lcsoft)"/>';
  out += hair;
  if (teary) { // reddened rims, tears running, a cough cloud
    [-1, 1].forEach(function (sd, k) { var ex = hx + sd * 1.55 * u + .15 * u, ey = hy - .2 * u;
      out += '<ellipse cx="' + f(ex) + '" cy="' + f(ey + .35 * u) + '" rx="' + f(.9 * u) + '" ry="' + f(.28 * u) + '" fill="#d9534f" opacity=".28" filter="url(#lcsoft)"/>';
      var ty = ((t * 22 + k * 30) % (4 * u)); out += L.drop(ex + sd * .2 * u, ey + .8 * u + ty, .22 * u, "#8fc3e6");
      out += line([[ex + sd * .2 * u, ey + .6 * u], [ex + sd * .25 * u, ey + .6 * u + ty]], "#bfe0f3", .08 * u, ' opacity=".8"'); });
  }
  if (o.vapor) { var vx = hx + (o.vx || 0) * u; out += G('', steam(vx, hy + 8 * u, u / 14, 6, true), .95);
    out += '<path d="' + CR([[vx - 1.5 * u, hy + 5 * u], [hx - .5 * u, hy + 2.6 * u], [hx, hy + 1.2 * u]], false) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 7" opacity=".85"/>'; }
  if (o.iron) out += ironFace(hx + (o.ix || 6.5) * u, hy + (o.iy || 9) * u, u / 62, { hot: 1, steam: o.vapor ? 0 : 1, rot: 0 });
  return out;
}

// ═══ scalp in section with one follicle and its hair (after textbook skin diagrams): epidermis, dermis with collagen,
//  fat below, the follicle with its sheath, bulb and papilla, a sebaceous gland; the hair leaving the skin: o.newCurl length
//  of curly new growth near the root, then the straight treated length (o.weak: cuticle lifting, cracks) ═══
function scalp(x, y, s, o) {
  o = o || {}; var t = now(), out = "", g = o.grow == null ? 1 : o.grow;
  var SK = [[-300, 0], [-150, -6], [0, -2], [150, -8], [300, -2], [300, 330], [-300, 330]];
  out += solid(SK, "#f2cdb5", 2.4, 'lcs');
  out += clipTo(SK, '<rect x="-300" y="-10" width="600" height="42" fill="#d99c80"/><rect x="-300" y="230" width="600" height="110" fill="#f3e2a8"/>' +
    (function () { var r = ""; for (var i = 0; i < 40; i++) { var cx = -280 + rnd(i) * 560, cy = 60 + rnd(i * 3) * 160; r += line([[cx, cy], [cx + 30, cy + (rnd(i * 5) - .5) * 20], [cx + 60, cy]], "#e3aa92", 2, ' opacity=".7"'); }
      for (i = 0; i < 14; i++) r += '<circle cx="' + f(-280 + i * 42) + '" cy="' + f(270 + (i % 2) * 22) + '" r="22" fill="#f7ebbd" stroke="#d6c07a" stroke-width="1.4"/>'; return r; })());
  out += line([[-300, 30], [300, 28]], "#b9765c", 1.6);
  // the follicle, slanting
  var fx = -30, ang = .32, len = 250, bx = fx + Math.sin(ang) * len, by = len;
  out += solid([[fx - 22, 0], [fx + 22, 0], [bx + 26, by - 10], [bx + 30, by + 20], [bx, by + 40], [bx - 30, by + 20], [bx - 26, by - 10]], "#e7b097", 1.8, 'lcs');
  out += '<ellipse cx="' + f(fx + 40) + '" cy="80" rx="18" ry="26" fill="#eccd7a" stroke="' + INK + '" stroke-width="1.4"/>';
  out += solid([[bx - 20, by], [bx, by - 22], [bx + 20, by], [bx + 14, by + 22], [bx - 14, by + 22]], "#6b4228", 1.6) + '<ellipse cx="' + f(bx) + '" cy="' + f(by + 10) + '" rx="8" ry="10" fill="#d77a6a" stroke="' + INK + '" stroke-width="1.1"/>';
  out += line([[bx, by - 20], [fx, 0]], HAIR, 10) + line([[bx - 2, by - 22], [fx - 2, 0]], HAIRL, 2.5, ' opacity=".6"');
  // above the skin: curly new growth, then the straight (treated) length running off to the upper right
  var pts = [[fx, 0]], cl = (o.newCurl || 0) * g, i;
  for (i = 1; i <= 40; i++) { var u = i / 40, yy = -u * 150 * cl; pts.push([fx + Math.sin(u * 6.28 * 2.5) * 26 * Math.min(1, u * 4), yy]); }
  var top = pts[pts.length - 1], rest = [];
  for (i = 0; i <= 12; i++) rest.push([top[0] + i * 30 + Math.sin(i * .7) * 3, top[1] - i * 34]);
  var allp = pts.concat(rest.slice(1));
  out += line(allp, INK, 12) + line(allp, HAIR, 9) + line(allp.map(function (p) { return [p[0] - 1.5, p[1] - 1.5]; }), HAIRL, 2.4, ' opacity=".7"');
  if (o.weak) for (i = 3; i < 12; i += 2) { var p = rest[i]; out += line([[p[0] - 8, p[1] + 4], [p[0] + 10, p[1] - 2]], ORANGE, 2.6) + line([[p[0] + 4, p[1] + 10], [p[0] + 14, p[1] + 4]], "#f3d9b8", 2); }
  return place(x, y, s, out);
}

// ═══ the uterus with the tubes and ovaries (outline traced from a labelled diagram, img/uterus2.jpg): muscle wall, the
//  lining and the cavity, the cervix canal, the tubes with their fringes, the ovaries with follicles ═══
var UT = [[240,350],[197,376],[156,406],[123,442],[114,492],[132,538],[158,582],[157,631],[183,662],[198,630],[205,594],[242,566],[286,560],[281,543],[229,543],[187,518],[176,469],[203,428],[248,408],[294,429],[343,427],[384,453],[393,503],[426,539],[454,579],[448,626],[444,679],[451,730],[479,772],[506,815],[509,866],[504,918],[513,968],[531,1014],[545,1062],[549,1114],[566,1138],[617,1135],[644,1123],[645,1070],[656,1025],[674,979],[686,930],[682,878],[683,826],[707,782],[735,740],[745,698],[742,645],[741,597],[752,550],[792,520],[805,472],[832,431],[883,433],[926,409],[974,421],[1010,456],[1012,505],[976,538],[925,544],[898,552],[931,565],[974,584],[980,623],[993,659],[1030,641],[1027,600],[1049,555],[1073,511],[1075,460],[1051,416],[1007,391],[969,357],[920,356],[878,384],[829,397],[783,415],[765,461],[732,498],[681,502],[631,492],[579,490],[529,499],[477,502],[434,478],[417,431],[380,400],[330,393],[288,363]];
function uterus(x, y, s, o) {
  o = o || {}; var t = now(), b = 1 + Math.sin(t * 1.4) * .006, out = "";
  var P = UT.map(function (p) { return [(p[0] - 595) * b, (p[1] - 760) * b]; });
  // ovaries behind the tube ends
  [[-325, -130], [325, -130]].forEach(function (c) { out += solid([[c[0] - 52, c[1]], [c[0] - 30, c[1] - 34], [c[0] + 8, c[1] - 40], [c[0] + 46, c[1] - 18], [c[0] + 50, c[1] + 20], [c[0] + 14, c[1] + 40], [c[0] - 30, c[1] + 34]], "#f3ece4", 2, 'lcs');
    for (var k = 0; k < 6; k++) out += '<circle cx="' + f(c[0] - 26 + rnd(k + c[0]) * 52) + '" cy="' + f(c[1] - 18 + rnd(k * 3 + c[0]) * 40) + '" r="' + f(6 + rnd(k) * 5) + '" fill="#fff" stroke="#d8c7b8" stroke-width="1.2"/>'; });
  out += line([[-290, -120], [-150, -228]], "#efe4d8", 8) + line([[290, -120], [150, -228]], "#efe4d8", 8);
  out += solid(P, "#d9605a", 2.6, 'lcs');
  // the wall's lighter outer muscle band, the lining and the cavity, the cervical canal with its folds
  var inner = [[-150, -268], [-60, -262], [60, -262], [150, -268], [120, -140], [60, -40], [40, 60], [34, 180], [44, 300], [56, 372], [-56, 372], [-44, 300], [-34, 180], [-40, 60], [-60, -40], [-120, -140]];
  out += clipTo(P, solid(inner, "#f2b3a5", 1.6, 'lcs') +
    solid([[-118, -238], [118, -238], [60, -120], [12, -20], [0, 30], [-12, -20], [-60, -120]], "#b8343a", 1.8) +
    line([[0, 30], [0, 180]], "#8e2430", 6) + (function () { var r = ""; for (var k = 0; k < 6; k++) r += line([[-14, 50 + k * 22], [0, 58 + k * 22], [14, 50 + k * 22]], "#8e2430", 2.4); return r; })() +
    (function () { var r = ""; for (var k = 0; k < 18; k++) { var a = -2.7 + k * .3; r += line([[Math.cos(a) * 210, -150 + Math.sin(a) * 150], [Math.cos(a) * 160, -150 + Math.sin(a) * 110]], "#b84a46", 1.6, ' opacity=".55"'); } return r; })() +
    hatch([[200, -250], [120, 0], [70, 370]], 26, .45));
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  if (o.risk) { var g = .5 + .5 * Math.sin(t * 3); out += '<circle cx="50" cy="-150" r="' + f(38 + g * 8) + '" fill="' + ORANGE + '" opacity=".22"/><circle cx="50" cy="-150" r="22" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>'; }
  return place(x, y, s, out);
}

// ═══ the kidney cut lengthways (after a cut-away illustration and textbook diagrams): the capsule, the cortex, the medulla
//  in pyramids with their stripes, the calyces gathering into the pelvis, the ureter leaving downward, the renal artery (red)
//  and vein (blue) at the hilum; o.hurt: oxalate crystals glinting in the pyramids, an orange alarm glow ═══
function kidney(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  var K = [[-30, -250], [60, -240], [130, -190], [160, -100], [165, 0], [150, 110], [110, 200], [40, 250], [-40, 245], [-100, 200], [-120, 130], [-80, 70], [-60, 30], [-62, -30], [-84, -70], [-122, -120], [-110, -200]];
  out += solid(K, "#b5533a", 2.6, 'lcs');
  var CT = K.map(function (p) { return [p[0] * .86 + 6, p[1] * .88]; });
  var inner = solid(CT, "#d0704e", 1.4, 'lcs');
  // pyramids: striped triangles pointing at the sinus
  for (var i = 0; i < 7; i++) { var a = -1.25 + i * .42, ox = 18 + Math.cos(a) * 120, oy = Math.sin(a) * 190, tx = -10 + Math.cos(a) * 46, ty = Math.sin(a) * 74, nx = -Math.sin(a) * 34, ny = Math.cos(a) * 34;
    var tri = [[ox + nx, oy + ny], [ox - nx, oy - ny], [tx, ty]];
    inner += solid(tri, "#8f3a2c", 1.6) + clipTo(tri, (function () { var r = ""; for (var k = -3; k <= 3; k++) r += line([[ox + nx * k / 3.5, oy + ny * k / 3.5], [tx, ty]], "#6e2a1f", 1.4, ' opacity=".7"'); return r; })());
    if (o.hurt) for (var k = 0; k < 3; k++) { var cx = lerp(ox, tx, .3 + k * .2) + (rnd(i * 7 + k) - .5) * 20, cy = lerp(oy, ty, .3 + k * .2), g = .5 + .5 * Math.sin(t * 5 + i + k);
      inner += G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(rnd(i + k) * 180) + ')', '<path d="M-7 0 L0 -3 L7 0 L0 3 Z" fill="#fff" stroke="' + INK + '" stroke-width=".8"/>', .6 + .4 * g); }
  }
  // the sinus fat, calyces and pelvis
  inner += solid([[-62, -100], [-20, -130], [20, -80], [30, 0], [20, 80], [-20, 130], [-62, 100], [-80, 0]], "#f3e0a6", 1.4, 'lcs');
  out += clipTo(K, inner);
  var PEL = [[-20, -110], [10, -70], [-6, -30], [10, 0], [-6, 30], [10, 70], [-20, 110], [-60, 60], [-110, 40], [-110, -10], [-60, -40]];
  out += solid(PEL, "#efe2c6", 2, 'lcs');
  out += solid([[-100, 20], [-80, 40], [-90, 300], [-110, 300], [-120, 40]], "#efe2c6", 2, 'lcs');
  // artery and vein at the hilum
  out += line([[-60, -40], [-150, -60], [-220, -50]], INK, 22) + line([[-60, -40], [-150, -60], [-220, -50]], "#c3363a", 17) + line([[-62, -46], [-150, -66], [-220, -56]], "#fff", 3, ' opacity=".45"');
  out += line([[-70, -10], [-160, -14], [-230, 0]], INK, 26) + line([[-70, -10], [-160, -14], [-230, 0]], "#4a6fa8", 21) + line([[-72, -16], [-160, -20], [-230, -6]], "#fff", 3, ' opacity=".4"');
  if (o.hurt) out += '<path d="' + CR(K, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(6 + 4 * Math.sin(t * 3)) + '" opacity=".55" filter="url(#hsglow)"/>';
  return place(x, y, s, out);
}

// ═══ a flat bar chart (data-flat): the Sister Study, risk of uterine cancer by age 70 ═══
function riskChart(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, out = '<g data-flat="1">', H = 300;
  out += line([[-200, 0], [220, 0]], INK, 2.4);
  [[-100, 1.64, "#8a9aa8", "مابيفردوش"], [110, 4.05, ORANGE, "بيفردوا +4 مرات"]].forEach(function (q) {
    var h = q[1] / 4.5 * H * k; out += '<rect x="' + (q[0] - 56) + '" y="' + f(-h) + '" width="112" height="' + f(h) + '" fill="' + q[2] + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<text x="' + q[0] + '" y="' + f(-h - 16) + '" text-anchor="middle" style="font:700 44px \'Noto Serif\';fill:' + INK + '">' + (q[1] * k).toFixed(2).replace(".", "٫").replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }) + '٪</text>' +
      '<text x="' + q[0] + '" y="44" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:' + INK + '">' + q[3] + '</text>'; });
  return place(x, y, s, out + '</g>');
}

// ═══ a woman in profile with long straight hair to the shoulders (person kit side view) and a measuring line along the hair:
//  about 1 cm a month, the ends about two years old ═══
function hairAge(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  var P = PERSON.side({ x: x, y: y + 0.415 * 400 * s, s: s, outfit: { base: "womanCasual" }, breath: (Math.sin(t * 1.6) + 1) / 2, face: { eyes: 1, mouth: "neutral" } });
  out += P.svg;
  var H = P.joints.head || [x, y], u = s * 4;
  var top = [H[0] - 3 * u, H[1] - 6 * u], end = [H[0] - 5.2 * u, H[1] + 15.4 * u];
  var M = [[top[0] - 7 * u, top[1]], [end[0] - 7 * u, end[1]]];
  out += line(M, INK, 3);
  for (var i = 0; i <= 24; i++) { var k = i / 24, px = lerp(M[0][0], M[1][0], k), py = lerp(M[0][1], M[1][1], k), big = i % 6 === 0;
    out += line([[px, py], [px + (big ? 18 : 9), py]], INK, big ? 2.6 : 1.4);
    if (big) out += '<text x="' + f(px - 10) + '" y="' + f(py + 8) + '" text-anchor="end" style="font:800 22px \'Noto Sans Arabic\';fill:' + INK + '">' + ["الجذر", "٦ شهور", "سنة", "سنة ونص", "سنتين"][i / 6] + '</text>'; }
  out += line([[M[1][0] + 18, M[1][1]], [end[0] - 1.2 * u, end[1]]], ORANGE, 2.4, ' stroke-dasharray="6 5"');
  out += '<circle cx="' + f(end[0]) + '" cy="' + f(end[1]) + '" r="' + f(1.4 * u + Math.sin(t * 3) * 2) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>';
  return out;
}

return { DEFS: DEFS, lock: lock, ironSide: ironSide, ironFace: ironFace, steam: steam, chains: chains, formaldehyde: formaldehyde, bottle: bottle,
  jar: jar, collar: collar, woman: woman, scalp: scalp, uterus: uterus, kidney: kidney, riskChart: riskChart, hairAge: hairAge };
})();
