/* «أطول ليلة في السنة» — the space cards (the user's note on the first sheet: the cards with the Earth and the Sun are set
   in space, not on sketch paper, and drawn with more detail): a deep-space background with the Milky Way, the real Sun
   (NASA SDO, AIA 304 Å, with its prominences at the limb), soft sunlight, the real-map Earth with its atmosphere, and the
   orbit in perspective with the Earth at the four seasons, every one lit from where the Sun really is. */
(function () {
var Z = LN, f = Z.f, rnd = Z.rnd, lerp = Z.lerp, clamp = Z.clamp, now = Z.now, RAD = Math.PI / 180, ORANGE = "#bd552f";
var T = Z.T, halo = Z.halo;
function hs(x, y, txt, sz, col) { return T(x, y, txt, sz, "#050814", 900, "middle", ' stroke="#050814" stroke-width="7" stroke-linejoin="round" opacity=".85"') + T(x, y, txt, sz, col || "#f4ecd8", 900); }

/* deep space: a dark gradient, the Milky Way as a soft band of dust and crowded faint stars with a dark lane, then the
   brighter stars in real colours (blue-white, white, yellow, orange), a few with diffraction spikes; they twinkle */
function space(W, H, seed, o) {
  o = o || {}; var t = now(), s = '<rect width="' + W + '" height="' + H + '" fill="url(#spBg)"/>', ang = o.ang == null ? -32 : o.ang, cx = W / 2, cy = H * (o.band == null ? .45 : o.band);
  s += '<g transform="rotate(' + ang + ' ' + cx + ' ' + cy + ')">' +
    '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (W * 1.1) + '" ry="' + (H * .16) + '" fill="url(#spMW)"/>' +
    '<ellipse cx="' + (cx + 40) + '" cy="' + (cy - 6) + '" rx="' + (W * .8) + '" ry="' + (H * .07) + '" fill="url(#spMW2)"/>';
  for (var i = 0; i < 26; i++) s += '<ellipse cx="' + f(cx - W * .9 + rnd(seed + i) * W * 1.8) + '" cy="' + f(cy + (rnd(seed + i + 40) - .5) * H * .14) + '" rx="' + f(30 + rnd(seed + i + 3) * 70) + '" ry="' + f(10 + rnd(seed + i + 4) * 22) + '" fill="#cdb8ff" opacity="' + f(.05 + .07 * rnd(seed + i + 5)) + '" filter="url(#spBlur)"/>';
  s += '<path d="M' + f(cx - W) + ' ' + f(cy + 4) + ' C' + f(cx - W * .4) + ' ' + f(cy - 14) + ' ' + f(cx + W * .2) + ' ' + f(cy + 20) + ' ' + f(cx + W) + ' ' + f(cy - 2) + '" stroke="#05060f" stroke-width="' + f(H * .025) + '" opacity=".55" fill="none" filter="url(#spBlur)"/>';
  for (i = 0; i < 700; i++) { var u = rnd(seed + i * 3), v = rnd(seed + i * 3 + 1), g = (v + rnd(seed + i * 3 + 2) + rnd(seed + i * 5 + 7) - 1.5) * .13;
    s += '<circle cx="' + f(cx - W * .95 + u * W * 1.9) + '" cy="' + f(cy + g * H) + '" r="' + f(.35 + .6 * rnd(seed + i + 11)) + '" fill="#fff" opacity="' + f(.25 + .55 * rnd(seed + i + 13)) + '"/>'; }
  s += '</g>';
  var cols = ["#cfe0ff", "#ffffff", "#fff4d6", "#ffd9a8", "#aac8ff"];
  for (i = 0; i < (o.n || 260); i++) { var x = rnd(seed + 900 + i) * W, y = rnd(seed + 1900 + i) * H, b = Math.pow(rnd(seed + 2900 + i), 3), tw = .6 + .4 * Math.sin(t * (1 + 2 * rnd(i)) + i);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(.5 + 2.1 * b) + '" fill="' + cols[i % 5] + '" opacity="' + f((.35 + .65 * b) * tw) + '"/>';
    if (b > .55) s += '<path d="M' + f(x - 9 * b) + ' ' + f(y) + ' H' + f(x + 9 * b) + ' M' + f(x) + ' ' + f(y - 9 * b) + ' V' + f(y + 9 * b) + '" stroke="' + cols[i % 5] + '" stroke-width=".9" opacity="' + f(.7 * tw) + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 * b) + '" fill="url(#spStar)" opacity="' + f(tw) + '"/>'; }
  return s;
}
/* the real Sun (NASA SDO): the photo disc with its prominences and corona, blended on black, a wide glow, turning slowly */
function realSun(x, y, r, o) {
  o = o || {}; var t = now(), F = window.LN_TEX.sunFrac, w = 2 * r / F, rot = (o.rot == null ? t * 1.2 : o.rot);
  var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 3.2) + '" fill="url(#spGlow)" opacity="' + f(.85 + .08 * Math.sin(t * 1.3)) + '"/>';
  s += '<g style="mix-blend-mode:screen"><image href="' + window.LN_TEX.sun + '" x="' + f(x - w / 2) + '" y="' + f(y - w / 2) + '" width="' + f(w) + '" height="' + f(w) + '" transform="rotate(' + f(rot) + ' ' + f(x) + ' ' + f(y) + ')"/></g>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#spSunCore)" opacity=".55" style="mix-blend-mode:screen"/>';
  return s;
}
/* soft sunlight streaming from (x0, y0) toward the right, as wide translucent beams with drifting motes */
function sunlight(x0, y0, x1, h, o) {
  o = o || {}; var t = now(), s = '<ellipse cx="' + f(x0 - 60) + '" cy="' + f(y0) + '" rx="' + f((x1 - x0) * 1.05) + '" ry="' + f(h * .62) + '" fill="url(#spBeamR)" opacity="' + (o.op || .9) + '"/>';
  for (var k = 0; k < 6; k++) { var a0 = (-26 + k * 10.5 + 3 * Math.sin(t * .3 + k)) * RAD, w = (2.2 + 1.5 * rnd(k + 3)) * RAD, L = (x1 - x0) * 1.1;
    s += '<path d="M' + f(x0 - 80) + ' ' + f(y0) + ' L' + f(x0 - 80 + L * Math.cos(a0 - w)) + ' ' + f(y0 + L * Math.sin(a0 - w)) + ' L' + f(x0 - 80 + L * Math.cos(a0 + w)) + ' ' + f(y0 + L * Math.sin(a0 + w)) + ' Z" fill="url(#spBeam)" opacity="' + f(.22 + .12 * Math.sin(t * .7 + k * 1.3)) + '" filter="url(#spBlur)"/>'; }
  for (var i = 0; i < 40; i++) { var kk = ((t * .08 + rnd(i)) % 1), x = lerp(x0, x1, kk), y = y0 + (rnd(i + 50) - .5) * h * lerp(.5, 1, kk);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(.8 + rnd(i + 9) * 1.4) + '" fill="#ffe7b0" opacity="' + f(.45 * Math.sin(kk * 3.14)) + '"/>'; }
  return s;
}
/* the Earth seen in space: the real-map render with a stronger atmosphere rim; o as LN.earth */
function earthSpace(cx, cy, r, o) {
  o = o || {}; var s = '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 1.09) + '" fill="url(#spAtm)"/>';
  return s + Z.earth(cx, cy, r, o).replace(/stroke="#2a2016" stroke-width="([\d.]+)"\/>/, 'stroke="#0a1a3a" stroke-width="1.4"/>');
}
function angleMark(cx, cy, r, deg, col) { var a = deg * RAD; col = col || "#f4ecd8";
  return '<path d="M' + cx + ' ' + f(cy - r * 1.5) + ' V' + f(cy + r * 1.5) + '" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="5 7" opacity=".7"/>' +
    '<path d="M' + cx + ' ' + f(cy - r * 1.18) + ' A' + f(r * 1.18) + ' ' + f(r * 1.18) + ' 0 0 1 ' + f(cx + r * 1.18 * Math.sin(a)) + ' ' + f(cy - r * 1.18 * Math.cos(a)) + '" fill="none" stroke="#f2b544" stroke-width="3.5"/>'; }

/* a season card: the Sun at the left edge, light streaming right, the Earth leaning (tilt + = north away from the Sun) */
function seasonCard(o) {
  o = o || {}; var s = space(640, 786, o.seed || 5), ey = o.ey || 390, er = o.er || 200;
  s += realSun(-150, ey, 235) + sunlight(70, ey, 640, 520);
  s += earthSpace(o.ex || 385, ey, er, { lon: o.lon || 25, tilt: o.tilt, pitch: o.pitch || 0, sunCam: [-1, 0, .22], axis: 1.36, grid: o.grid, dots: o.dots });
  if (o.angle) s += angleMark(o.ex || 385, ey, er, o.tilt);
  return s;
}

/* the orbit in perspective (seen 18° from above): the Sun in the middle, the Earth at the four seasons, each lit from the
   Sun and leaning the same way in space (23.44° toward the December side... north toward the Sun in June) */
function orbitSpace(o) {
  o = o || {}; var cx = 320, cy = o.cy || 400, R = o.R || 248, e = (o.el || 30) * RAD, eps = 23.44 * RAD, s = space(640, 786, 21, { band: .3 }), t = now();
  function scr(a) { return [cx + R * Math.cos(a), cy + R * Math.sin(a) * Math.sin(e)]; }
  function cam(v) { return [v[0], v[1] * Math.cos(e) - v[2] * Math.sin(e), v[1] * Math.sin(e) + v[2] * Math.cos(e)]; }
  var back = "", front = "";
  for (var a = 0; a < 360; a += 2) { var p = scr(a * RAD), q = scr((a + 2) * RAD), seg = '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + '"/>'; if (Math.sin((a + 1) * RAD) < 0) back += seg; else front += seg; }
  var orbitBack = '<g stroke="#8fb4ff" stroke-width="2" opacity=".35" stroke-dasharray="6 6">' + back + '</g>', orbitFront = '<g stroke="#bcd3ff" stroke-width="2.6" opacity=".8">' + front + '</g>';
  s += orbitBack;
  var Nc = cam([Math.sin(eps), Math.cos(eps), 0]), tilt = Math.atan2(Nc[0], Nc[1]) / RAD, pitch = Math.asin(Nc[2]) / RAD;
  var E = [[Math.PI * 1.5, "مارس", 3], [Math.PI, "يونيو", 6], [0, "ديسمبر", 12], [Math.PI * .5, "سبتمبر", 9]];
  function earthAt(q) { var a = q[0], p = scr(a), depth = Math.sin(a), r = (o.er || 54) * (1 + .2 * depth), sv = cam([-Math.cos(a), 0, -Math.sin(a)]);
    var big = q[1] === "يونيو" || q[1] === "ديسمبر";
    return earthSpace(p[0], p[1], r, { lon: 20, tilt: tilt, pitch: pitch, sunCam: sv, axis: 1.5, grid: big, px: 2 }) + hs(p[0], q[1] === "مارس" ? p[1] - r - 34 : p[1] + r + 38, q[1], big ? 26 : 21, big ? (q[1] === "يونيو" ? "#ffd36a" : "#9cc8ff") : "#d8d2c4"); }
  s += earthAt(E[0]);                          // March, behind the Sun
  s += realSun(cx, cy, o.sunR || 68);
  s += orbitFront + earthAt(E[1]) + earthAt(E[2]) + earthAt(E[3]);
  // direction of travel on the near side
  var p1 = scr(.95), p2 = scr(.7); s += '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="#f2b544" stroke-width="4" marker-end="url(#spArr)"/>';
  return s;
}

/* the orbit from above, flattened for the eye: the Sun at one focus, the Earth closest in early January (147.1 million km)
   and farthest in early July (152.1 million km), the months round the path */
function periSpace() {
  var cx = 320, cy = 410, a = 262, b = 236, c = 64, s = space(640, 786, 33, { band: .62, ang: -18 }), t = now();
  var M = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="none" stroke="#bcd3ff" stroke-width="2.4" opacity=".75"/>';
  for (var i = 0; i < 12; i++) { var th = Math.PI + (i + .05) / 12 * 6.283, x = cx + a * Math.cos(th), y = cy - b * Math.sin(th);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="3.5" fill="#bcd3ff"/>'; if (i !== 0 && i !== 6) s += hs(cx + (a + 36) * Math.cos(th), cy - (b + 26) * Math.sin(th) + 7, M[i], 17, "#c9d6ee"); }
  var sx = cx - c; s += realSun(sx, cy, 58);
  var jx = cx - a, jy = cy, ux = cx + a;
  s += earthSpace(jx, jy, 36, { lon: 25, pitch: 62, tilt: 0, sunCam: [1, 0, 0], lights: 1, px: 3 }) + earthSpace(ux, cy, 30, { lon: 25, pitch: 62, tilt: 0, sunCam: [-1, 0, 0], lights: 1, px: 3 });
  function meas(x1, x2, y, col, txt) { return '<path d="M' + f(x1) + ' ' + y + ' H' + f(x2) + ' M' + f(x1) + ' ' + (y - 8) + ' V' + (y + 8) + ' M' + f(x2) + ' ' + (y - 8) + ' V' + (y + 8) + '" stroke="' + col + '" stroke-width="2.6"/>' + hs((x1 + x2) / 2, y + 32, txt, 23, col); }
  s += meas(jx + 42, sx - 66, cy, "#ffb15a", "١٤٧ مليون كم") + meas(sx + 66, ux - 36, cy, "#9cc8ff", "١٥٢ مليون كم");
  s += hs(jx + 14, jy - 52, "يناير: الأقرب", 24, "#ffb15a") + hs(ux - 20, cy - 48, "يوليو: الأبعد", 24, "#9cc8ff");
  return s;
}

LN.DEFS += '<defs>' +
  '<radialGradient id="spBg" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#0c1230"/><stop offset=".6" stop-color="#060a1c"/><stop offset="1" stop-color="#020309"/></radialGradient>' +
  '<radialGradient id="spMW" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8f86c8" stop-opacity=".28"/><stop offset=".55" stop-color="#5b5a9a" stop-opacity=".12"/><stop offset="1" stop-color="#3a3a6a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spMW2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f1d9b8" stop-opacity=".16"/><stop offset="1" stop-color="#f1d9b8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spStar" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spGlow" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#ffb040" stop-opacity=".55"/><stop offset=".5" stop-color="#ff7a20" stop-opacity=".16"/><stop offset="1" stop-color="#ff5a10" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spSunCore" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".6" stop-color="#ffcf6a" stop-opacity=".2"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spBeamR" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".32"/><stop offset=".45" stop-color="#ffb860" stop-opacity=".1"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="spBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>' +
  '<radialGradient id="spAtm" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#6fb0ff" stop-opacity=".7"/><stop offset=".93" stop-color="#4a8cff" stop-opacity=".25"/><stop offset="1" stop-color="#4a8cff" stop-opacity="0"/></radialGradient>' +
  '<filter id="spBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<marker id="spArr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f2b544"/></marker>' +
  '</defs>';
Object.assign(LN, { space: space, realSun: realSun, sunlight: sunlight, earthSpace: earthSpace, seasonCard: seasonCard, orbitSpace: orbitSpace, periSpace: periSpace, hs: hs });
window.LNK = LN;
})();
