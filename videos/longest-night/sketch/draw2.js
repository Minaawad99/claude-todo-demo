/* «أطول ليلة في السنة» — objects and diagrams: the wall clock, the flashlight and its beam (photo: img/flashlight2.jpg),
   the spinning top «نحلة» (photo: img/top.jpg), the orbit, the sky dome over Cairo, the charts (computed with the NOAA
   solar equations for Cairo 30.04° N, 31.24° E, UTC+2). */
(function () {
var Z = LN, f = Z.f, rnd = Z.rnd, lerp = Z.lerp, clamp = Z.clamp, CR = Z.CR, G = Z.G, now = Z.now, INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", GOLD = "#e8b23a", RAD = Math.PI / 180;
var AR = "٠١٢٣٤٥٦٧٨٩"; function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[d]; }); }
function T(x, y, txt, sz, col, w, anc, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '"' + (ex || "") + '>' + txt + '</text>'; }
function halo(x, y, txt, sz, col, w, anc) { return T(x, y, txt, sz, "#eee5d0", w, anc, ' stroke="#eee5d0" stroke-width="7" stroke-linejoin="round"') + T(x, y, txt, sz, col, w, anc); }

// ── NOAA solar position for Cairo (minutes after local midnight) ──
function solar(doy) { var g = 2 * Math.PI / 365 * (doy - 1);
  var eot = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  var dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  var phi = 30.044 * RAD, ha = Math.acos(Math.cos(90.833 * RAD) / (Math.cos(phi) * Math.cos(dec)) - Math.tan(phi) * Math.tan(dec)) / RAD, noon = 720 - 4 * 31.236 - eot + 120;
  return { rise: noon - 4 * ha, set: noon + 4 * ha, len: 8 * ha, dec: dec / RAD, alt: 90 - Math.abs(30.044 - dec / RAD) }; }

/* a wall clock, the round kitchen kind: moulded rim, Arabic-Indic numerals, minute track, spade hands, red sweep second hand, glass glare */
function wallClock(x, y, r, hh, mm, ss) {
  var s = '<ellipse cx="' + f(x + r * .08) + '" cy="' + f(y + r * 1.06) + '" rx="' + f(r * .9) + '" ry="' + f(r * .12) + '" fill="#2a2016" opacity=".18"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#6b3f22" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#khv)"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .9) + '" fill="#4a2a16" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .86) + '" fill="#f7f1e2" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .86) + '" fill="url(#khin)"/>';
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283, big = i % 5 === 0, r1 = r * (big ? .7 : .76), r2 = r * .81;
    s += '<path d="M' + f(x + Math.sin(a) * r1) + ' ' + f(y - Math.cos(a) * r1) + ' L' + f(x + Math.sin(a) * r2) + ' ' + f(y - Math.cos(a) * r2) + '" stroke="' + INK + '" stroke-width="' + (big ? f(r * .03) : f(r * .012)) + '"/>'; }
  for (i = 1; i <= 12; i++) { var a2 = i / 12 * 6.283; s += T(x + Math.sin(a2) * r * .57, y - Math.cos(a2) * r * .57 + r * .07, ar(i), f(r * .17), INK, 800); }
  var ha = ((hh % 12) + mm / 60) / 12 * 360, ma = (mm + ss / 60) / 60 * 360, sa = ss / 60 * 360;
  function hand(ang, L, w, col, tail) { return G('rotate(' + f(ang) + ' ' + f(x) + ' ' + f(y) + ')', '<path d="M' + f(x - w) + ' ' + f(y + (tail || r * .1)) + ' L' + f(x - w * .7) + ' ' + f(y - L * .75) + ' L' + f(x) + ' ' + f(y - L) + ' L' + f(x + w * .7) + ' ' + f(y - L * .75) + ' L' + f(x + w) + ' ' + f(y + (tail || r * .1)) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/>'); }
  s += hand(ha, r * .45, r * .05, "#1e1a16") + hand(ma, r * .68, r * .035, "#1e1a16");
  s += G('rotate(' + f(sa) + ' ' + f(x) + ' ' + f(y) + ')', '<path d="M' + f(x) + ' ' + f(y + r * .2) + ' L' + f(x) + ' ' + f(y - r * .76) + '" stroke="#c0392b" stroke-width="' + f(r * .015 + .8) + '"/><circle cx="' + f(x) + '" cy="' + f(y + r * .16) + '" r="' + f(r * .04) + '" fill="#c0392b"/>');
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .05) + '" fill="#c9a24a" stroke="' + INK + '" stroke-width="1.2"/>';
  s += '<path d="M' + f(x - r * .7) + ' ' + f(y - r * .3) + ' A' + f(r * .78) + ' ' + f(r * .78) + ' 0 0 1 ' + f(x + r * .1) + ' ' + f(y - r * .78) + '" stroke="#fff" stroke-width="' + f(r * .07) + '" fill="none" opacity=".45" stroke-linecap="round"/>';
  return s;
}

/* the flashlight from the photo, drawn along +x in local units (L = length): knurled tail, tapering body, slider switch,
   wider head, chrome bezel, lens with the reflector inside */
function flashlight(x, y, L, ang, o) {
  o = o || {}; var w = function (u) { return u * L; }, s = "";
  var top = [[0, -.055], [.08, -.058], [.62, -.072], [.70, -.09], [.93, -.098], [1, -.1]], bot = top.map(function (p) { return [p[0], -p[1]]; }).reverse();
  var body = top.concat(bot).map(function (p) { return [w(p[0]), w(p[1])]; });
  s += '<path d="M' + body.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#lnAlu)" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 26; i++) { var u = .03 + i * .011; s += '<path d="M' + f(w(u)) + ' ' + f(w(-.055)) + ' V' + f(w(.055)) + '" stroke="#000" stroke-width="1" opacity=".35"/>'; }
  s += '<path d="M' + f(w(.33)) + ' ' + f(w(-.062)) + ' V' + f(w(.062)) + ' M' + f(w(.345)) + ' ' + f(w(-.062)) + ' V' + f(w(.062)) + '" stroke="#8a9098" stroke-width="1.4"/>';
  s += '<rect x="' + f(w(.75)) + '" y="' + f(w(-.105)) + '" width="' + f(w(.09)) + '" height="' + f(w(.026)) + '" rx="' + f(w(.01)) + '" fill="#2a2d33" stroke="' + INK + '" stroke-width="1.2"/><rect x="' + f(w(.77)) + '" y="' + f(w(-.11)) + '" width="' + f(w(.035)) + '" height="' + f(w(.02)) + '" rx="2" fill="#6a7078"/>';
  s += '<rect x="' + f(w(.93)) + '" y="' + f(w(-.102)) + '" width="' + f(w(.07)) + '" height="' + f(w(.204)) + '" fill="url(#khmet)" stroke="' + INK + '" stroke-width="1.4"/>';
  s += '<ellipse cx="' + f(w(1)) + '" cy="0" rx="' + f(w(.02)) + '" ry="' + f(w(.098)) + '" fill="' + (o.on ? "#fffbe6" : "url(#lnLens)") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.on) s += '<ellipse cx="' + f(w(1)) + '" cy="0" rx="' + f(w(.04)) + '" ry="' + f(w(.13)) + '" fill="url(#lnSpot)" opacity=".9"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', s);
}
/* beam from the lens (x, y, dir ang) to a floor at fy: the cone, and the lit patch (ellipse) with its brightness by spread */
function beam(x, y, ang, half, fy, o) {
  o = o || {}; var a1 = (ang - half) * RAD, a2 = (ang + half) * RAD;
  var p1 = [x + (fy - y) / Math.sin(a1) * Math.cos(a1), fy], p2 = [x + (fy - y) / Math.sin(a2) * Math.cos(a2), fy];
  var cxp = (p1[0] + p2[0]) / 2, rx = Math.abs(p2[0] - p1[0]) / 2, ry = Math.max(8, rx * (o.squash || .22)), bright = o.bright == null ? 1 : o.bright;
  return { cone: '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(p1[0]) + ' ' + f(fy) + ' L' + f(p2[0]) + ' ' + f(fy) + ' Z" fill="url(#lnBeam)" opacity="' + f(.55 * bright) + '"/>',
    spot: '<ellipse cx="' + f(cxp) + '" cy="' + f(fy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#lnSpot)" opacity="' + f(bright) + '"/>', cx: cxp, rx: rx }; }

/* the spinning top «نحلة» from the photo: lacquered pear-shaped wood, broad yellow bands with red pin-stripes, a knob on
   top, a steel pin at the tip; spinning streaks; leaning by tilt (deg) about the tip */
function spinTop(x, y, s, tilt, o) {
  o = o || {}; var t = now(), sp = t * 9, out = "";
  var prof = [[0, 0], [.025, -.06], [.03, -.13], [.16, -.26], [.3, -.4], [.42, -.55], [.46, -.66], [.43, -.78], [.33, -.9], [.18, -.98], [.09, -1.02], [.08, -1.1], [.06, -1.17], [0, -1.19]];
  var right = prof.map(function (p) { return [p[0] * s, p[1] * s]; }), left = prof.slice().reverse().map(function (p) { return [-p[0] * s, p[1] * s]; });
  var pts = right.concat(left.slice(1, -1));
  out += '<ellipse cx="0" cy="' + f(4) + '" rx="' + f(s * .34) + '" ry="' + f(s * .05) + '" fill="#2a2016" opacity=".16"/>';
  out += '<path d="M' + f(-.03 * s) + ' ' + f(-.13 * s) + ' L' + f(-.012 * s) + ' 0 L' + f(.012 * s) + ' 0 L' + f(.03 * s) + ' ' + f(-.13 * s) + ' Z" fill="url(#khmet)" stroke="' + INK + '" stroke-width="1.2"/>';
  var body = pts.filter(function (p) { return p[1] <= -.12 * s; });
  out += Z.solid(body, "#b42a26", 2.2);
  var bands = "";
  [[-.3, -.42, "#e9b93c"], [-.55, -.7, "#e9b93c"], [-.84, -.93, "#e9b93c"]].forEach(function (b) { bands += '<rect x="' + f(-.6 * s) + '" y="' + f(b[1] * s) + '" width="' + f(1.2 * s) + '" height="' + f((b[0] - b[1]) * s) + '" fill="' + b[2] + '"/>'; });
  [-.36, -.48, -.62, -.75, -.88].forEach(function (yy, i) { bands += '<path d="M' + f(-.6 * s) + ' ' + f(yy * s) + ' H' + f(.6 * s) + '" stroke="#8e1c18" stroke-width="' + f(s * .008 + .6) + '"/>'; });
  // painted flecks that travel round as it spins
  for (var i = 0; i < 10; i++) { var th = i / 10 * 6.283 + sp, c = Math.cos(th); if (c < 0) continue; var yy = -.5 - .1 * (i % 3); var hw = .45 * s; bands += '<path d="M' + f(Math.sin(th) * hw * .9 - s * .03 * c) + ' ' + f(yy * s) + ' l' + f(s * .06 * c) + ' 0" stroke="#fff3c4" stroke-width="' + f(s * .012 + 1) + '" stroke-linecap="round" opacity="' + f(.7 * c) + '"/>'; }
  out += Z.clipTo(body, bands + '<path d="' + CR(body, true) + '" fill="url(#khv)"/>' + '<path d="' + CR([[-.3 * s, -.42 * s], [-.36 * s, -.62 * s], [-.3 * s, -.82 * s], [-.16 * s, -.95 * s]], false) + '" stroke="#fff" stroke-width="' + f(s * .05) + '" fill="none" opacity=".4" stroke-linecap="round" filter="url(#khsoft)"/>');
  out += '<path d="' + CR(body, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // motion streaks round the widest part
  if (o.spin !== false) for (i = 0; i < 3; i++) { var yy2 = (-.5 - i * .12) * s; out += '<path d="M' + f(-.62 * s) + ' ' + f(yy2 + 6) + ' Q0 ' + f(yy2 + .14 * s) + ' ' + f(.62 * s) + ' ' + f(yy2 + 6) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity="' + f(.5 - i * .12) + '" stroke-dasharray="' + f(14 + 6 * i) + ' 9" stroke-dashoffset="' + f(-t * 60) + '"/>'; }
  if (o.axis) out += '<path d="M0 ' + f(.25 * s) + ' L0 ' + f(-1.55 * s) + '" stroke="' + ORANGE + '" stroke-width="2.6" stroke-dasharray="9 6"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(tilt || 0) + ')', out);
}

/* the orbit seen a little from above, the Sun in the middle, the Earth in June (left) and December (right): the axis
   leans the same way in both */
function orbit(o) {
  o = o || {}; var cx = 320, cy = o.cy || 380, rx = o.rx || 255, ry = o.ry || 78, s = "", t = now();
  var e = function (a) { return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 7" opacity=".7"/>';
  [[.35, 1], [Math.PI + .35, -1]].forEach(function (q) { var p = e(q[0]), p2 = e(q[0] + .12); s += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + ORANGE + '" stroke-width="3" marker-end="url(#lnArr)"/>'; });
  s += Z.sunDisc(cx, cy, o.sunR || 62);
  var er = o.er || 54, tilt = 23.44;
  s += Z.earth(cx - rx, cy, er, { lon: 20, tilt: tilt, pitch: 10, sunCam: [1, 0, .2], axis: 1.45, grid: true });
  s += Z.earth(cx + rx, cy, er, { lon: 20, tilt: tilt, pitch: 10, sunCam: [-1, 0, .2], axis: 1.45, grid: true });
  return s;
}

/* the southern sky over Cairo as you see it, facing south (east on the left, west on the right): the Sun's real path on
   21 June (high, long) and today (low, short), computed for 30.04° N; the city on the horizon, a man on a roof looking up */
function skyDome(o) {
  o = o || {}; var hy = o.hy || 560, s = "", t = now(), phi = 30.04 * RAD;
  function XY(alt, az) { return [320 + (az - 180) / 125 * 300, hy - alt / 90 * 470 * (1 - .12 * Math.pow((az - 180) / 125, 2))]; }
  function path(dec) { var d = dec * RAD, pts = []; for (var H = -180; H <= 180; H += 1.5) { var h = H * RAD, U = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(h); if (U < 0) continue;
    var E = -Math.cos(d) * Math.sin(h), N = Math.cos(phi) * Math.sin(d) - Math.sin(phi) * Math.cos(d) * Math.cos(h), az = (Math.atan2(E, N) / RAD + 360) % 360; pts.push(XY(Math.asin(U) / RAD, az)); } return pts; }
  s += '<rect width="640" height="' + hy + '" fill="url(#lnDay)"/>';
  for (var a = 30; a <= 60; a += 30) { var q = XY(a, 180); s += '<path d="M0 ' + f(q[1]) + ' H640" stroke="#fff" stroke-width="1" opacity=".5" stroke-dasharray="3 6"/>'; }
  var jun = path(23.44), dec = path(-23.44);
  s += '<path d="' + CR(jun, false) + '" fill="none" stroke="#e7a23a" stroke-width="3" stroke-dasharray="10 7" opacity=".8"/>';
  s += '<path d="' + CR(dec, false) + '" fill="none" stroke="#fff" stroke-width="10" opacity=".6"/><path d="' + CR(dec, false) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
  var d = -23.44 * RAD; for (var H2 = -75; H2 <= 75; H2 += 15) { var h2 = H2 * RAD, U2 = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(h2); if (U2 < .02) continue;
    var E2 = -Math.cos(d) * Math.sin(h2), N2 = Math.cos(phi) * Math.sin(d) - Math.sin(phi) * Math.cos(d) * Math.cos(h2), p = XY(Math.asin(U2) / RAD, (Math.atan2(E2, N2) / RAD + 360) % 360);
    s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="5" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>'; }
  var k = (o.k == null ? .5 + .45 * Math.sin(t * .4) : o.k), sp = dec[Math.round(k * (dec.length - 1))];
  s += Z.sunDisc(sp[0], sp[1], 26);
  var r0 = dec[0], r1 = dec[dec.length - 1], j0 = jun[0];
  // the city on the horizon: blocks with windows, minarets, a dome, the satellite dishes of the roofs
  var sk = ""; for (var b2 = 0; b2 < 30; b2++) { var bx = b2 * 22 + rnd(b2) * 8, bh = 12 + rnd(b2 + 4) * 34; sk += '<rect x="' + f(bx) + '" y="' + f(hy - bh) + '" width="' + f(16 + rnd(b2 + 2) * 12) + '" height="' + f(bh + 4) + '" fill="#bfae8c" stroke="#8a7a60" stroke-width=".8"/>';
    for (var wy = hy - bh + 5; wy < hy - 4; wy += 8) sk += '<rect x="' + f(bx + 4) + '" y="' + f(wy) + '" width="3" height="4" fill="#8a7a60" opacity=".6"/><rect x="' + f(bx + 10) + '" y="' + f(wy) + '" width="3" height="4" fill="#8a7a60" opacity=".6"/>'; }
  [[118, 92], [300, 110], [470, 96]].forEach(function (m) { sk += '<path d="M' + (m[0] - 5) + ' ' + hy + ' V' + (hy - m[1]) + ' l5 -14 l5 14 V' + hy + ' Z" fill="#b0a080" stroke="#7a6a50" stroke-width="1.2"/><rect x="' + (m[0] - 7) + '" y="' + (hy - m[1] * .66) + '" width="14" height="5" fill="#b0a080" stroke="#7a6a50"/>'; });
  sk += '<path d="M360 ' + hy + ' V' + (hy - 30) + ' a32 30 0 0 1 64 0 V' + hy + ' Z" fill="#b0a080" stroke="#7a6a50" stroke-width="1.2"/>';
  s += sk + '<rect y="' + hy + '" width="640" height="' + (786 - hy) + '" fill="#cbb791" stroke="' + INK + '" stroke-width="2"/>';
  // the roof in front: parapet, a satellite dish, the man looking up at the Sun (side view, winter sweater)
  s += '<rect x="0" y="' + (hy + 70) + '" width="640" height="' + (786 - hy - 70) + '" fill="#b9a27a" stroke="' + INK + '" stroke-width="2"/><rect x="0" y="' + (hy + 58) + '" width="640" height="14" fill="#d8c59c" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<g transform="translate(560 ' + (hy + 60) + ')"><path d="M-6 0 L0 -40 L6 0 Z" fill="#8a8a8a" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="-4" cy="-52" rx="34" ry="26" transform="rotate(-25 -4 -52)" fill="#e6e6e2" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="-4" cy="-52" rx="34" ry="26" transform="rotate(-25 -4 -52)" fill="url(#khv)"/><path d="M-4 -52 L18 -70" stroke="' + INK + '" stroke-width="2"/><circle cx="18" cy="-70" r="4" fill="#555" stroke="' + INK + '"/></g>';
  s += PERSON.side({ x: 130, y: hy + 70 - 208 * .5, s: .5, dir: 1, outfit: { base: "home", colors: { shirt: "#7a4a3a", shirtD: "#5a3428", pants: "#3a4152", pantsD: "#2a3040" } }, head: { tilt: -24 }, breath: .5 }).svg;
  s += '<circle cx="' + f(r0[0]) + '" cy="' + f(r0[1]) + '" r="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="' + f(r1[0]) + '" cy="' + f(r1[1]) + '" r="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.8"/>';
  s += halo(r0[0] + 8, r0[1] - 18, "بتطلع " + ar("6:47") + " ص", 22, INK, 900) + halo(r1[0] - 8, r1[1] - 18, "بتغيب " + ar("4:59") + " م", 22, INK, 900);
  var jt = jun[Math.round(jun.length / 2)]; s += halo(jt[0], jt[1] - 16, "في يونيو", 22, "#b07a20", 900);
  var dt = dec[Math.round(dec.length / 2)]; s += halo(dt[0], dt[1] - 40, "النهارده", 24, ORANGE, 900);
  [["شرق", 90], ["جنوب", 180], ["غرب", 270]].forEach(function (q) { var p = XY(0, q[1]); s += halo(p[0], hy + 30, q[0], 20, "#5a4a30", 800); });
  return s;
}
// ── charts (flat) ──
function dayDial(x, y, r) {
  var c = solar(355), a0 = c.rise / 1440 * 360 + 180, a1 = c.set / 1440 * 360 + 180, s = '<g data-flat="1">';
  function pt(a, rr) { return [x + Math.sin(a * RAD) * rr, y - Math.cos(a * RAD) * rr]; }
  var A = pt(a0, r), B = pt(a1, r);
  s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#1b2547" stroke="' + INK + '" stroke-width="3"/>';
  s += '<path d="M' + x + ' ' + y + ' L' + f(A[0]) + ' ' + f(A[1]) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(B[0]) + ' ' + f(B[1]) + ' Z" fill="#f2c45a" stroke="' + INK + '" stroke-width="2"/>';
  s += Z.stars(x - r * .7, y + r * .05, r * 1.4, r * .6, 26, 77);
  for (var h = 0; h < 24; h++) { var a = h / 24 * 360 + 180, p1 = pt(a, r * .9), p2 = pt(a, r); s += '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + (h > 6 && h < 17 ? INK : "#cfd6ec") + '" stroke-width="' + (h % 6 ? 1.4 : 3) + '"/>'; }
  [[0, "١٢ بالليل"], [12, "الضهر"], [6, "٦ ص"], [18, "٦ م"]].forEach(function (q) { var p = pt(q[0] / 24 * 360 + 180, r + 30); s += halo(p[0], p[1] + 8, q[1], 20, INK, 800); });
  s += Z.sunDisc(x, y - r * .5, 26) + Z.moonDisc(x, y + r * .52, 18, .87);
  s += T(x, y - r * .12, "نهار " + ar("10:12"), 28, "#3b2a08", 900) + T(x, y + r * .26, "ليل " + ar("13:48"), 30, "#fff3c4", 900);
  return s + '</g>';
}
function chartFrame(x0, y0, w, h, inner) { return '<g data-flat="1"><rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#f6f0e0" stroke="' + INK + '" stroke-width="2"/>' + inner + '</g>'; }
// noon height of the Sun over Cairo, June → June, the bottom on 21 December
function noonChart(o) {
  o = o || {}; var x0 = 60, y0 = 150, w = 530, h = 430, s = "", pts = [], doyOf = function (i) { return (172 + i) % 365 + 1; };
  var Y = function (alt) { return y0 + h - (alt - 30) / 60 * h; };
  for (var i = 0; i <= 365; i += 3) pts.push([x0 + i / 365 * w, Y(solar(doyOf(i)).alt)]);
  for (var a = 40; a <= 80; a += 20) s += '<path d="M' + x0 + ' ' + f(Y(a)) + ' H' + (x0 + w) + '" stroke="#d8ccb0" stroke-width="1.2"/>' + T(x0 - 8, Y(a) + 7, ar(a) + "°", 18, "#6a5a40", 700, "end");
  s += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
  var mx = x0 + (355 - 172) / 365 * w, my = Y(solar(355).alt);
  s += '<path d="M' + f(mx) + ' ' + y0 + ' V' + (y0 + h) + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 5"/>';
  [["يونيو", 0], ["سبتمبر", 92], ["ديسمبر", 183], ["مارس", 273], ["يونيو", 365]].forEach(function (q) { s += T(x0 + q[1] / 365 * w, y0 + h + 30, q[0], 19, INK, 700); });
  s += T(mx + 58, my - 18, ar("36.5") + "°", 26, ORANGE, 900);
  var inner = chartFrame(x0, y0, w, h, s);
  inner += Z.sunDisc(mx, my, 20);
  return inner;
}
function gainBars() {
  var D = [["٢٢ ديسمبر", 2], ["١ يناير", 24], ["١٥ يناير", 56], ["١ فبراير", 85], ["١ مارس", 107], ["٢٠ مارس", 110]], x0 = 70, y0 = 170, w = 510, h = 400, s = "";
  D.forEach(function (d, i) { var bw = 58, bx = x0 + 20 + i * 82, bh = Math.max(4, d[1] / 120 * h), by = y0 + h - bh;
    s += '<rect x="' + bx + '" y="' + f(by) + '" width="' + bw + '" height="' + f(bh) + '" fill="#f2c45a" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="' + bx + '" y="' + f(by) + '" width="' + (bw * .3) + '" height="' + f(bh) + '" fill="#fff" opacity=".35"/>';
    var lab = d[1] < 60 ? "+" + ar(d[1]) + " ث" : "+" + ar(Math.floor(d[1] / 60) + ":" + ("0" + d[1] % 60).slice(-2)); s += T(bx + bw / 2, by - 12, lab, 21, ORANGE, 900);
    s += G('rotate(-35 ' + (bx + bw / 2) + ' ' + (y0 + h + 22) + ')', T(bx + bw / 2, y0 + h + 30, d[0], 18, INK, 700)); });
  return chartFrame(x0, y0, w, h, s) + halo(320, 135, "النهار بيزيد كل يوم قد إيه", 26, INK, 900);
}
// sunset and sunrise times in Cairo, 20 Nov → 25 Jan: the earliest sunset and the latest sunrise are not on the 21st
function sunTimes() {
  var s = "", x0 = 60, w = 530, d0 = 324, n = 67, X = function (i) { return x0 + i / n * w; };
  function panel(y0, h, key, lo, hi, col, title, best) {
    var pts = [], bi = 0, bv = best === "min" ? 1e9 : -1e9, o = "";
    for (var i = 0; i <= n; i++) { var dd = (d0 + i - 1) % 365 + 1, v = solar(dd)[key]; pts.push([X(i), y0 + h - (v - lo) / (hi - lo) * h]); if (best === "min" ? v < bv : v > bv) { bv = v; bi = i; } }
    o += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" fill="none" stroke="' + col + '" stroke-width="4"/>';
    var sx = X(355 - d0); o += '<path d="M' + f(sx) + ' ' + y0 + ' V' + (y0 + h) + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 5"/>';
    o += '<circle cx="' + f(pts[bi][0]) + '" cy="' + f(pts[bi][1]) + '" r="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>';
    var hm = Math.floor(bv / 60) % 12 || 12, mm = Math.round(bv % 60);
    return chartFrame(x0, y0, w, h, o) + halo(pts[bi][0], pts[bi][1] + (best === "min" ? -18 : 36), ar(hm + ":" + ("0" + mm).slice(-2)), 22, col, 900) + halo(x0 + w - 6, y0 - 12, title, 22, INK, 900, "end"); }
  s += panel(110, 210, "set", 1008, 1050, ORANGE, "أبدر غروب: ٤ ديسمبر", "min") + panel(420, 210, "rise", 380, 420, BLUE, "أتأخر شروق: ١٠ يناير", "max");
  [["٢٠ نوفمبر", 0], ["٢١ ديسمبر", 31], ["٢٥ يناير", 67]].forEach(function (q) { s += T(X(q[1]), 668, q[0], 19, INK, 700); });
  return s;
}
// the orbit seen from above, flattened on purpose: closest in early January, farthest in early July
function periOrbit() {
  var cx = 320, cy = 400, a = 250, b = 200, c = 60, s = "";   // eccentricity exaggerated for the eye
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 7"/>';
  s += Z.sunDisc(cx - c, cy, 46);
  s += Z.earth(cx - a, cy, 30, { lon: 20, tilt: 0, pitch: 60, sunCam: [1, 0, .1], lights: 0 }) + Z.earth(cx + a, cy, 30, { lon: 20, tilt: 0, pitch: 60, sunCam: [-1, 0, .1], lights: 0 });
  s += '<path d="M' + (cx - c - 52) + ' ' + (cy + 58) + ' H' + (cx - a + 34) + '" stroke="' + ORANGE + '" stroke-width="2.4"/>' + halo((cx - c + cx - a) / 2, cy + 96, "١٤٧ مليون كم", 22, ORANGE, 900);
  s += '<path d="M' + (cx - c + 52) + ' ' + (cy + 58) + ' H' + (cx + a - 34) + '" stroke="' + BLUE + '" stroke-width="2.4"/>' + halo((cx - c + cx + a) / 2, cy + 96, "١٥٢ مليون كم", 22, BLUE, 900);
  s += halo(cx - a, cy - 50, "يناير: الأقرب", 22, ORANGE, 900) + halo(cx + a - 10, cy - 50, "يوليو: الأبعد", 22, BLUE, 900);
  return s;
}
/* a man on a Sydney beach on Christmas Day: T-shirt, a Santa hat, the summer Sun */
function santaBeach(x0, y0, w, h) {
  var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + (h * .55) + '" fill="#9ccbe6"/>' + '<rect x="' + x0 + '" y="' + (y0 + h * .55) + '" width="' + w + '" height="' + (h * .14) + '" fill="#3f86b0"/>' +
    '<rect x="' + x0 + '" y="' + (y0 + h * .69) + '" width="' + w + '" height="' + (h * .31) + '" fill="#e8d29a"/>';
  for (var i = 0; i < 6; i++) s += '<path d="M' + (x0 + i * w / 6) + ' ' + (y0 + h * .6 + (i % 2) * 6) + ' q' + (w / 24) + ' -5 ' + (w / 12) + ' 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>';
  s += Z.sunDisc(x0 + w * .82, y0 + h * .18, h * .1);
  var hip = y0 + h * .86, ps = h / 520, P = PERSON.front({ x: x0 + w * .38, y: hip, s: ps, outfit: { base: "casual", colors: { shirt: "#e05a4a", shirtD: "#b8443a", pants: "#2f6c8c", pantsD: "#22526c" } }, face: { mouth: "grin" }, arms: [{ rel: [-60, -120], hand: "open" }, null], breath: .5 });
  s += P.svg;
  var hd = P.joints.head, hs = ps * 30;
  s += '<path d="M' + f(hd[0] - hs * 1.1) + ' ' + f(hd[1] - hs * .9) + ' Q' + f(hd[0] - hs * .2) + ' ' + f(hd[1] - hs * 3.4) + ' ' + f(hd[0] + hs * 1.9) + ' ' + f(hd[1] - hs * 1.6) + ' Q' + f(hd[0] + hs * .8) + ' ' + f(hd[1] - hs * 1.9) + ' ' + f(hd[0] + hs * 1.1) + ' ' + f(hd[1] - hs * .9) + ' Z" fill="#c8202a" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="' + f(hd[0] - hs * 1.25) + '" y="' + f(hd[1] - hs * 1.05) + '" width="' + f(hs * 2.5) + '" height="' + f(hs * .5) + '" rx="' + f(hs * .25) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(hd[0] + hs * 1.95) + '" cy="' + f(hd[1] - hs * 1.5) + '" r="' + f(hs * .32) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.4"/>';
  return s;
}
Object.assign(LN, { solar: solar, wallClock: wallClock, flashlight: flashlight, beam: beam, spinTop: spinTop, orbit: orbit, skyDome: skyDome, dayDial: dayDial, noonChart: noonChart, gainBars: gainBars, sunTimes: sunTimes, periOrbit: periOrbit, santaBeach: santaBeach, T: T, halo: halo, ar: ar });
LN.DEFS += '<defs><marker id="lnArr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="' + ORANGE + '"/></marker></defs>';
})();
