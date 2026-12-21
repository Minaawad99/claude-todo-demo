/* «أطول ليلة في السنة» — the episode's own drawings, in the «اسكتش» hand at the «البروتين» level.
   Real sources (refs/SOURCES.md): the Earth is rendered from NASA Blue Marble (painted: smoothed + quantized) with NASA
   city lights on the night side, lit by the real Sun direction (subsolar point) with the true 23.44° tilt; Cairo Tower is
   traced from a photo (shaft 50 px wide, lotus crown, head decks, mast); the flashlight, the spinning top (نحلة) and the
   Sun (limb darkening, granulation, sunspots) from photos. Self-contained helpers copied from keratin-hair/sketch/draw.js. */
var LN = (function () {
var DEFS = '<defs><pattern id="khh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="khhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="khv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="khs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="khin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="khmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="khmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="khpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="khcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="khiris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="khscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="khskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="khfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="khlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="khglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="khsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="khfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="khsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="khblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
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
function clipTo(pts, inner) { var id = "khc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "khc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#khh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'khv') + ')" stroke="none"/>' + (id === 'khin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#khsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GOLD = "#e8b23a", NAVY = "#14203f";
var RAD = Math.PI / 180;
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

/* ───────────── the Earth, rendered from the real NASA maps ─────────────
   earth(cx, cy, r, o): o.tilt (deg, axis leaning in the picture, + = north pole to the right), o.pitch (deg, + = north pole
   toward us), o.lon (central longitude), o.sub [lat, lon] (subsolar point) or o.sunCam [x, y, z] (sun direction, camera
   frame: x right, y up, z toward us), o.lights (city lights on the night side, default 1), o.hatch (sketch hatching on the
   night side, default 1), o.axis (draw the axis), o.grid (equator + tropics), o.dots [[lat, lon, label, col]], o.px (pixel
   density, default 2). */
var TEX = null, ECACHE = {}, EORDER = [], PEND = [], KEEP = {};
// a data URL → a short blob: URL, pre-decoded (renderAt waits on PEND, so no frame shows a half-loaded picture)
function blobURL(du) { var b = atob(du.split(",")[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  var u = URL.createObjectURL(new Blob([a], { type: du.slice(5, du.indexOf(";")) })), im = new Image(); im.src = u; KEEP[u] = im; PEND.push(im.decode().catch(function () {})); return u; }
function settle() { var p = PEND.splice(0); return p.length ? Promise.all(p).then(function () { return new Promise(function (r) { requestAnimationFrame(function () { r(); }); }); }) : null; }
function loadTex(cb) {
  if (TEX) return cb && cb();
  var src = window.LN_TEX, out = {}, left = 2;
  ["day", "lights"].forEach(function (k) {
    var im = new Image(); im.onload = function () {
      var c = document.createElement("canvas"); c.width = im.width; c.height = im.height; var g = c.getContext("2d"); g.drawImage(im, 0, 0);
      out[k] = { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data };
      if (--left === 0) { TEX = out; if (window.LN_TEX.sun && !/^blob:/.test(window.LN_TEX.sun)) window.LN_TEX.sun = blobURL(window.LN_TEX.sun); cb && cb(); } };
    im.src = src[k]; });
}
function frameOf(o) {
  var a = (o.tilt || 0) * RAD, b = (o.pitch || 0) * RAD;
  var N = [Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b), Math.sin(b)];
  var E0 = [-N[2] * N[0], -N[2] * N[1], 1 - N[2] * N[2]], m = Math.hypot(E0[0], E0[1], E0[2]); E0 = [E0[0] / m, E0[1] / m, E0[2] / m];
  var Ea = [N[1] * E0[2] - N[2] * E0[1], N[2] * E0[0] - N[0] * E0[2], N[0] * E0[1] - N[1] * E0[0]];
  return { N: N, E0: E0, Ea: Ea, lc: o.lon || 0 };
}
function onSphere(F, lat, lon) { var p = lat * RAD, l = (lon - F.lc) * RAD, c = Math.cos(p);
  return [0, 1, 2].map(function (i) { return c * Math.cos(l) * F.E0[i] + c * Math.sin(l) * F.Ea[i] + Math.sin(p) * F.N[i]; }); }
function sunVec(o, F) { if (o.sunCam) { var s = o.sunCam, m = Math.hypot(s[0], s[1], s[2]); return [s[0] / m, s[1] / m, s[2] / m]; } return onSphere(F, o.sub[0], o.sub[1]); }
function earthURL(o) {
  var key = JSON.stringify([o.r, o.tilt, o.pitch, o.lon, o.sub, o.sunCam, o.lights, o.hatch, o.px, o.flat]);
  if (ECACHE[key]) return ECACHE[key]; if (!TEX) return "";
  var px = o.px || 2, R = Math.round(o.r * px), S = 2 * R + 2, F = frameOf(o), L = sunVec(o, F);
  var c = document.createElement("canvas"); c.width = S; c.height = S; var g = c.getContext("2d"), img = g.createImageData(S, S), D = img.data;
  var day = TEX.day, lit = TEX.lights, lightsOn = o.lights == null ? 1 : o.lights, hatchOn = o.hatch == null ? 1 : o.hatch;
  var H = [L[0], L[1], L[2] + 1], hm = Math.hypot(H[0], H[1], H[2]); H = [H[0] / hm, H[1] / hm, H[2] / hm];
  for (var py = 0; py < S; py++) for (var qx = 0; qx < S; qx++) {
    var x = (qx + .5 - R - 1) / R, y = (R + 1 - py - .5) / R, rr = x * x + y * y; if (rr > 1.0 + 2 / R) continue;
    var edge = clamp((1 + 1.2 / R - rr) * R / 2.4); if (rr > 1) rr = 1; var z = Math.sqrt(1 - rr);
    var sN = x * F.N[0] + y * F.N[1] + z * F.N[2], sE = x * F.E0[0] + y * F.E0[1] + z * F.E0[2], sA = x * F.Ea[0] + y * F.Ea[1] + z * F.Ea[2];
    var lat = Math.asin(Math.max(-1, Math.min(1, sN))) / RAD, lon = F.lc + Math.atan2(sA, sE) / RAD;
    var u = ((lon + 180) / 360) % 1; if (u < 0) u += 1; var v = (90 - lat) / 180;
    var ti = (Math.min(day.h - 1, Math.floor(v * day.h)) * day.w + Math.floor(u * day.w)) * 4;
    var cr = day.d[ti], cg = day.d[ti + 1], cb = day.d[ti + 2];
    var mu = x * L[0] + y * L[1] + z * L[2], k = clamp((mu + .07) / .14); k = k * k * (3 - 2 * k);
    var dl = o.flat ? 1 : .34 + .78 * Math.pow(Math.max(mu, 0), .6);
    var dr = cr * dl, dg = cg * dl, db = cb * dl;
    var ocean = cb > cr + 18 && cb > cg;
    if (ocean && !o.flat) { var sp = Math.pow(Math.max(0, x * H[0] + y * H[1] + z * H[2]), 120) * .16 * k; dr += 230 * sp; dg += 240 * sp; db += 250 * sp; }
    var li = lightsOn ? lit.d[(Math.min(lit.h - 1, Math.floor(v * lit.h)) * lit.w + Math.floor(u * lit.w)) * 4] / 255 : 0;
    var nr = cr * .1 + 10 + 255 * li * 1.15, ng = cg * .1 + 16 + 205 * li * 1.15, nb = cb * .16 + 40 + 120 * li;
    if (hatchOn && ((qx + py) % Math.max(5, Math.round(3 * px)) === 0)) { nr *= .55; ng *= .55; nb *= .6; }
    var tw = Math.exp(-Math.pow(mu / .07, 2)) * .45;
    var R2 = dr * k + nr * (1 - k) + 255 * tw * .6, G2 = dg * k + ng * (1 - k) + 140 * tw * .6, B2 = db * k + nb * (1 - k) + 70 * tw * .4;
    var at = Math.pow(1 - z, 2.2) * .55;  // atmosphere at the limb, blue on the day side, deep blue at night
    R2 = R2 * (1 - at) + (k * 165 + 30) * at; G2 = G2 * (1 - at) + (k * 205 + 45) * at; B2 = B2 * (1 - at) + (k * 240 + 95) * at;
    var j = (py * S + qx) * 4; D[j] = R2; D[j + 1] = G2; D[j + 2] = B2; D[j + 3] = 255 * edge;
  }
  g.putImageData(img, 0, 0);
  var u = blobURL(c.toDataURL("image/png")); EORDER.push(key);
  if (EORDER.length > 40) { var old = EORDER.shift(); URL.revokeObjectURL(ECACHE[old]); delete KEEP[ECACHE[old]]; delete ECACHE[old]; }
  return (ECACHE[key] = u);
}
function earthProj(cx, cy, r, o) { var F = frameOf(o); return function (lat, lon) { var P = onSphere(F, lat, lon); return [cx + r * P[0], cy - r * P[1], P[2]]; }; }
function latCircle(cx, cy, r, o, lat, col, w, dash) {
  var pr = earthProj(cx, cy, r, o), d = "", pen = false;
  for (var l = -180; l <= 180; l += 3) { var p = pr(lat, l); if (p[2] > 0.02) { d += (pen ? " L" : " M") + f(p[0]) + " " + f(p[1]); pen = true; } else pen = false; }
  return d ? '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 1.6) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>' : "";
}
function earth(cx, cy, r, o) {
  o = o || {}; o.r = r; var url = earthURL(o), s = "", F = frameOf(o), L = sunVec(o, F);
  // glow of the lit atmosphere, offset toward the Sun
  s += '<circle cx="' + f(cx + L[0] * r * .04) + '" cy="' + f(cy - L[1] * r * .04) + '" r="' + f(r * 1.07) + '" fill="url(#lnAtm)"/>';
  s += '<image href="' + url + '" x="' + f(cx - r - 1 / (o.px || 2)) + '" y="' + f(cy - r - 1 / (o.px || 2)) + '" width="' + f(2 * r + 2 / (o.px || 2)) + '" height="' + f(2 * r + 2 / (o.px || 2)) + '"/>';
  if (o.grid) s += latCircle(cx, cy, r, o, 0, "#f4ecd8", 1.6, "6 5") + latCircle(cx, cy, r, o, 23.44, "#f2c46a", 1.4, "3 5") + latCircle(cx, cy, r, o, -23.44, "#f2c46a", 1.4, "3 5");
  s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(Math.max(1.6, r * .018)) + '"/>';
  if (o.axis) { var n = F.N, e = o.axis === true ? 1.32 : o.axis, x1 = cx + n[0] * r * e, y1 = cy - n[1] * r * e, x2 = cx - n[0] * r * e, y2 = cy + n[1] * r * e;
    s += '<path d="M' + f(x2) + ' ' + f(y2) + ' L' + f(x1) + ' ' + f(y1) + '" stroke="#fff" stroke-width="6" opacity=".55"/><path d="M' + f(x2) + ' ' + f(y2) + ' L' + f(x1) + ' ' + f(y1) + '" stroke="' + INK + '" stroke-width="2.6" stroke-dasharray="10 6"/>' +
      '<circle cx="' + f(x1) + '" cy="' + f(y1) + '" r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  (o.dots || []).forEach(function (d) { var p = earthProj(cx, cy, r, o)(d[0], d[1]); if (p[2] < .05) return; var k = .6 + .4 * Math.sin(now() * 4);
    s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(9 + 5 * k) + '" fill="none" stroke="' + (d[3] || GOLD) + '" stroke-width="2.4" opacity="' + f(1 - k * .5) + '"/><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="5.5" fill="' + (d[3] || GOLD) + '" stroke="' + INK + '" stroke-width="1.8"/>'; });
  return s;
}

/* ───────────── the Sun, from a full-disc photo: limb darkening, granulation, sunspot groups, corona ───────────── */
function sunDisc(x, y, r, o) {
  o = o || {}; var t = now(), s = "";
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.9) + '" fill="url(#lnCorona)"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#lnSun)" stroke="#8a3a12" stroke-width="' + f(Math.max(1.4, r * .02)) + '"/>';
  var g = ""; for (var i = 0; i < Math.min(420, r * 4); i++) { var a = rnd(i) * 6.283, rr = Math.sqrt(rnd(i + 99)) * r * .95, cx2 = x + Math.cos(a) * rr, cy2 = y + Math.sin(a) * rr, sz = r * (.025 + .03 * rnd(i + 7)) * (1 - .5 * rr / r);
    g += '<circle cx="' + f(cx2) + '" cy="' + f(cy2) + '" r="' + f(sz) + '" fill="' + (rnd(i + 3) > .5 ? "#fff3c4" : "#c8561c") + '" opacity="' + f(.18 + .12 * Math.sin(t * 2 + i)) + '"/>'; }
  s += g;
  // sunspot groups, as in the photo: a band north and south of the equator, umbra inside penumbra
  [[-.42, -.28, .07], [-.33, -.24, .045], [-.25, -.3, .03], [.18, .22, .06], [.27, .27, .035], [.46, -.12, .04], [-.05, .34, .03]].forEach(function (p, i) {
    var sx = x + p[0] * r, sy = y + p[1] * r, sr = p[2] * r, fs = Math.sqrt(1 - Math.min(.95, p[0] * p[0] + p[1] * p[1]));
    s += '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(sr * fs) + '" ry="' + f(sr) + '" fill="#8e3d12" opacity=".75" transform="rotate(' + f(Math.atan2(p[1], p[0]) / RAD) + ' ' + f(sx) + ' ' + f(sy) + ')"/>' +
      '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(sr * fs * .5) + '" ry="' + f(sr * .5) + '" fill="#3a1606" transform="rotate(' + f(Math.atan2(p[1], p[0]) / RAD) + ' ' + f(sx) + ' ' + f(sy) + ')"/>'; });
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#lnLimb)"/>';
  return s;
}

/* ───────────── the Moon, waxing gibbous (21 Dec 2026, about 87 % lit, full on the 24th): maria where they sit on the near side ───────────── */
function moonDisc(x, y, r, lit) {
  lit = lit == null ? .87 : lit; var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 2.6) + '" fill="url(#lnMoonGlow)"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#e9e6dc"/>';
  var M = [ // [cx, cy, rx, ry, rot] in units of r: Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nectaris, Nubium, Procellarum, Frigoris, Vaporum, Humorum
    [-.3, -.38, .26, .2, -10], [.18, -.33, .16, .15, 0], [.32, -.05, .2, .17, 20], [.68, -.22, .11, .09, 0], [.55, .22, .14, .2, 10], [.36, .3, .08, .09, 0],
    [-.18, .3, .16, .11, 0], [-.58, -.08, .26, .4, 10], [-.05, -.68, .34, .07, 0], [-.02, -.2, .1, .07, 0], [-.48, .42, .09, .08, 0]];
  M.forEach(function (m, i) { s += '<ellipse cx="' + f(x + m[0] * r) + '" cy="' + f(y + m[1] * r) + '" rx="' + f(m[2] * r) + '" ry="' + f(m[3] * r) + '" transform="rotate(' + m[4] + ' ' + f(x + m[0] * r) + ' ' + f(y + m[1] * r) + ')" fill="#a9a8a2" opacity=".78" filter="url(#khsoft)"/>'; });
  // Tycho and its rays, Copernicus
  s += '<circle cx="' + f(x - .12 * r) + '" cy="' + f(y + .68 * r) + '" r="' + f(.05 * r) + '" fill="#fbfaf4"/><circle cx="' + f(x - .32 * r) + '" cy="' + f(y - .05 * r) + '" r="' + f(.04 * r) + '" fill="#f6f4ec"/>';
  for (var k = 0; k < 9; k++) { var a = k / 9 * 6.283 + .3; s += '<path d="M' + f(x - .12 * r) + ' ' + f(y + .68 * r) + ' l' + f(Math.cos(a) * r * .45) + ' ' + f(Math.sin(a) * r * .45) + '" stroke="#fff" stroke-width="' + f(r * .02) + '" opacity=".35"/>'; }
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#lnMoonVol)"/>';
  // the dark limb on the left (waxing: lit from the right)
  var tx = (2 * lit - 1) * r;  // terminator ellipse half-width (lit > .5: bulges left)
  s += '<path d="M' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(x) + ' ' + f(y + r) + ' A' + f(Math.abs(tx)) + ' ' + f(r) + ' 0 0 ' + (tx > 0 ? 1 : 0) + ' ' + f(x) + ' ' + f(y - r) + ' Z" fill="#141a33" opacity=".9"/>';
  return s + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="#c9c4b4" stroke-width="1" opacity=".6"/>';
}
function stars(x0, y0, w, h, n, seed, o) { o = o || {}; var t = now(), s = ""; for (var i = 0; i < n; i++) { var sx = x0 + rnd(seed + i) * w, sy = y0 + Math.pow(rnd(seed + i + 500), 1.4) * h, b = rnd(seed + i + 900), tw = .55 + .45 * Math.sin(t * (1.5 + b * 2) + i);
  s += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(.6 + b * 1.6) + '" fill="#fff8e6" opacity="' + f((o.op || .9) * (.35 + .65 * b) * tw) + '"/>'; if (b > .93) s += '<path d="M' + f(sx - 6) + ' ' + f(sy) + ' H' + f(sx + 6) + ' M' + f(sx) + ' ' + f(sy - 6) + ' V' + f(sy + 6) + '" stroke="#fff8e6" stroke-width=".8" opacity="' + f(.6 * tw) + '"/>'; }
  return s; }

/* ───────────── Cairo Tower at night, traced from the photo (img/cairo_tower.jpg, units = photo px, 0 at the mast tip) ─────────────
   mast 0→95 (2→6 wide), cap 95→107, head decks 107→160 (45 wide), lotus crown 160→183 (flares to 63), lattice shaft 183→ (50→52 wide). */
function cairoTower(cx, top, s, o) {
  o = o || {}; var t = now(), Y = function (v) { return top + v * s; }, W = function (v) { return v * s; }, out = "", i;
  var bot = o.bottom || 520, sh0 = 183;
  // glow round the lit shaft
  out += '<ellipse cx="' + f(cx) + '" cy="' + f(Y(330)) + '" rx="' + f(W(70)) + '" ry="' + f(W(260)) + '" fill="url(#lnTowerGlow)"/>';
  // shaft body: a cylinder, dark inside the lattice, shaded round
  var sx0 = W(25), sx1 = W(26.5), body = [[cx - sx0, Y(sh0)], [cx + sx0, Y(sh0)], [cx + sx1, Y(bot)], [cx - sx1, Y(bot)]];
  out += '<path d="M' + body.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#lnShaft)" stroke="' + INK + '" stroke-width="2"/>';
  // the lattice: two families of helices on the cylinder; front half bright, fading toward the edges (seen from the front)
  var n = 14, lat = "", dots = "";
  for (var fam = -1; fam <= 1; fam += 2) for (var k = 0; k < n; k++) {
    var pen = false, d = "";
    for (var yy = sh0; yy <= bot; yy += 2) { var hw = lerp(25, 26.5, (yy - sh0) / (bot - sh0)), th = k / n * 6.283 + fam * (yy - sh0) * .0262;
      var c = Math.cos(th), xx = cx + W(hw) * Math.sin(th); if (c > -.05) { d += (pen ? " L" : " M") + f(xx) + " " + f(Y(yy)); pen = true; } else pen = false; }
    lat += '<path d="' + d + '" fill="none" stroke="#f6d77e" stroke-width="' + f(W(2.6)) + '" stroke-linecap="round"/>';
  }
  out += clipD('M' + body.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z', '<g filter="url(#lnGlowF)">' + lat + '</g>' + lat.replace(/#f6d77e/g, "#fff1c2").replace(/stroke-width="[\d.]+"/g, 'stroke-width="' + f(W(1)) + '"') +
    // lights at the nodes (green-gold LEDs, as in the photo), twinkling
    (function () { var s2 = ""; for (var yy = sh0 + 10; yy < bot; yy += 18.8) for (var k2 = 0; k2 < n; k2++) { var th = (k2 + ((Math.round((yy - sh0) / 18.8)) % 2) * .5) / n * 6.283, c = Math.cos(th); if (c < .15) continue;
      s2 += '<circle cx="' + f(cx + W(25.5) * Math.sin(th)) + '" cy="' + f(Y(yy)) + '" r="' + f(W(1.6) * (.6 + .4 * c)) + '" fill="#e9ffb0" opacity="' + f(c * (.6 + .4 * Math.sin(t * 3 + yy + k2))) + '"/>'; } return s2; })() +
    '<rect x="' + f(cx - W(27)) + '" y="' + f(Y(sh0)) + '" width="' + f(W(54)) + '" height="' + f(Y(bot) - Y(sh0)) + '" fill="url(#lnCyl)"/>');
  // lotus crown: a ring of pointed petals flaring out at the top of the shaft
  var petals = "", np = 9;
  for (i = 0; i < np; i++) { var th = (i + .5) / np * 3.1416 - 1.5708, c = Math.cos(th); var xa = cx + W(25) * Math.sin(th - .17), xb = cx + W(25) * Math.sin(th + .17), xt = cx + W(31.5) * Math.sin(th);
    petals += '<path d="M' + f(xa) + ' ' + f(Y(186)) + ' Q' + f(lerp(xa, xt, .5) - W(1)) + ' ' + f(Y(172)) + ' ' + f(xt) + ' ' + f(Y(161)) + ' Q' + f(lerp(xb, xt, .5) + W(1)) + ' ' + f(Y(172)) + ' ' + f(xb) + ' ' + f(Y(186)) + '" fill="none" stroke="#f6d77e" stroke-width="' + f(W(2.4)) + '" opacity="' + f(.45 + .55 * c) + '" stroke-linejoin="round"/>'; }
  out += '<path d="M' + f(cx - W(25)) + ' ' + f(Y(186)) + ' Q' + f(cx - W(31)) + ' ' + f(Y(170)) + ' ' + f(cx - W(30)) + ' ' + f(Y(161)) + ' L' + f(cx + W(30)) + ' ' + f(Y(161)) + ' Q' + f(cx + W(31)) + ' ' + f(Y(170)) + ' ' + f(cx + W(25)) + ' ' + f(Y(186)) + ' Z" fill="#262c1e" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<g filter="url(#lnGlowF)">' + petals + '</g>' + petals.replace(/#f6d77e/g, "#fff3c8").replace(/stroke-width="[\d.]+"/g, 'stroke-width="' + f(W(.9)) + '"');
  // head: stacked decks with lit windows (warm), dark rails between, the restaurant ring
  var head = [[107, 113, 20, "#3a3326"], [113, 123, 22.5, "win"], [123, 127, 23.5, "#2a271f"], [127, 138, 22.5, "win"], [138, 142, 23.5, "#2a271f"], [142, 152, 22.5, "win"], [152, 161, 21, "#30301f"]];
  head.forEach(function (h) { var x0 = cx - W(h[2]), w = W(2 * h[2]), y0 = Y(h[0]), hh = Y(h[1]) - Y(h[0]);
    if (h[3] === "win") { out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(hh) + '" fill="#3b2f1a" stroke="' + INK + '" stroke-width="1.2"/>';
      for (var q = 0; q < 16; q++) { var th = (q + .5) / 16 * 3.1416 - 1.5708, c = Math.cos(th), wx = cx + W(h[2] - 1) * Math.sin(th), ww = W(2.2 * h[2] / 16 * 3.1416 / 2) * c * .8;
        out += '<rect x="' + f(wx - ww / 2) + '" y="' + f(y0 + hh * .18) + '" width="' + f(ww) + '" height="' + f(hh * .64) + '" fill="' + (rnd(q + h[0]) > .2 ? "#ffd77a" : "#8a6a35") + '" opacity="' + f(.5 + .5 * c) + '"/>'; }
      out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(hh) + '" fill="url(#lnCyl)"/>';
    } else out += '<rect x="' + f(x0 - W(1)) + '" y="' + f(y0) + '" width="' + f(w + W(2)) + '" height="' + f(hh) + '" fill="' + h[3] + '" stroke="' + INK + '" stroke-width="1.2"/><rect x="' + f(x0 - W(1)) + '" y="' + f(y0) + '" width="' + f(w + W(2)) + '" height="' + f(hh) + '" fill="url(#lnCyl)"/>'; });
  out += '<ellipse cx="' + f(cx) + '" cy="' + f(Y(118)) + '" rx="' + f(W(30)) + '" ry="' + f(W(8)) + '" fill="url(#lnHeadGlow)"/>';
  // cap and mast with its tiers and the red aircraft light
  out += '<path d="M' + f(cx - W(19)) + ' ' + f(Y(107)) + ' Q' + f(cx - W(14)) + ' ' + f(Y(95)) + ' ' + f(cx) + ' ' + f(Y(94)) + ' Q' + f(cx + W(14)) + ' ' + f(Y(95)) + ' ' + f(cx + W(19)) + ' ' + f(Y(107)) + ' Z" fill="#5a4a2a" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<path d="M' + f(cx - W(4)) + ' ' + f(Y(95)) + ' L' + f(cx - W(1.3)) + ' ' + f(Y(4)) + ' L' + f(cx + W(1.3)) + ' ' + f(Y(4)) + ' L' + f(cx + W(4)) + ' ' + f(Y(95)) + ' Z" fill="#6b5a36" stroke="' + INK + '" stroke-width="1.4"/>';
  [30, 55, 78].forEach(function (yy) { out += '<rect x="' + f(cx - W(3.2)) + '" y="' + f(Y(yy)) + '" width="' + f(W(6.4)) + '" height="' + f(W(2.5)) + '" fill="#d9b25a" stroke="' + INK + '" stroke-width=".8"/>'; });
  var blink = Math.sin(t * 3.2) > 0 ? 1 : .25;
  out += '<circle cx="' + f(cx) + '" cy="' + f(Y(3)) + '" r="' + f(W(7)) + '" fill="url(#lnRed)" opacity="' + blink + '"/><circle cx="' + f(cx) + '" cy="' + f(Y(3)) + '" r="' + f(W(1.8)) + '" fill="#ff5a4a"/>';
  return out;
}

/* a date palm, the Nile-bank kind in the photo: ringed, slightly bending trunk, a crown of arching fronds with leaflets */
function palm(x, base, h, lean, seed, o) {
  o = o || {}; var t = now(), sway = Math.sin(t * .9 + seed) * 2, top = [x + lean + sway * .3, base - h], s = "", col = o.col || "#141a14", rim = o.rim || "#5a5a3a";
  var tr = [[x - 5, base], [x - 4.2 + lean * .3, base - h * .4], [top[0] - 3, top[1] + 4], [top[0] + 3, top[1] + 4], [x + 4.2 + lean * .3, base - h * .4], [x + 5, base]];
  s += '<path d="' + CR(tr, true, .5) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1"/>';
  for (var r = 6; r < h - 6; r += 5) { var k = r / h; s += '<path d="M' + f(lerp(x - 4.5, top[0] - 3, k)) + ' ' + f(base - r) + ' l' + f(lerp(9, 6, k)) + ' -1.5" stroke="' + rim + '" stroke-width=".8" opacity=".5"/>'; }
  for (var i = 0; i < 13; i++) { var a = -3.1416 + i / 12 * 3.1416 + (rnd(seed + i) - .5) * .25, L = h * (.32 + .12 * rnd(seed + i + 5)), droop = .9 + .4 * Math.abs(Math.cos(a));
    var p0 = top, p1 = [top[0] + Math.cos(a) * L * .5, top[1] + Math.sin(a) * L * .5 - L * .12], p2 = [top[0] + Math.cos(a) * L + sway, top[1] + Math.sin(a) * L * .4 + L * .25 * droop];
    s += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' Q' + f(p1[0]) + ' ' + f(p1[1]) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + col + '" stroke-width="2.2" fill="none"/>';
    for (var j = 1; j < 9; j++) { var u = j / 9, bx = (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], by = (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1], ll = L * .16 * (1 - u * .6);
      s += '<path d="M' + f(bx) + ' ' + f(by) + ' l' + f(-ll * .35) + ' ' + f(ll) + ' M' + f(bx) + ' ' + f(by) + ' l' + f(ll * .35) + ' ' + f(ll) + '" stroke="' + col + '" stroke-width="1.4"/>'; } }
  s += '<circle cx="' + f(top[0]) + '" cy="' + f(top[1] + 3) + '" r="4" fill="' + col + '"/>';
  return s;
}
function canopy(x0, x1, y, h, seed, col) { var pts = [[x0, y + 40]], n = Math.round((x1 - x0) / 22);
  for (var i = 0; i <= n; i++) { var xx = lerp(x0, x1, i / n), hh = h * (.55 + .45 * rnd(seed + i)); pts.push([xx, y - hh]); }
  pts.push([x1, y + 40]); return '<path d="' + CR(pts, true, .9) + '" fill="' + (col || "#121812") + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
/* a lit Nile cruise boat (the party boats of the photo): low hull, cabin with windows, canopy, strings of coloured LEDs */
function nileBoat(x, y, s) { var t = now(), o = "", C = ["#ff4fa3", "#4fe0ff", "#ffe04f", "#7cff6a", "#b06aff"];
  o += '<path d="M' + f(x - 120 * s) + ' ' + f(y) + ' L' + f(x + 110 * s) + ' ' + f(y) + ' Q' + f(x + 135 * s) + ' ' + f(y - 2 * s) + ' ' + f(x + 128 * s) + ' ' + f(y - 18 * s) + ' L' + f(x - 124 * s) + ' ' + f(y - 18 * s) + ' Z" fill="#1d2238" stroke="' + INK + '" stroke-width="1.4"/>';
  o += '<rect x="' + f(x - 105 * s) + '" y="' + f(y - 44 * s) + '" width="' + f(200 * s) + '" height="' + f(26 * s) + '" fill="#2a2440" stroke="' + INK + '" stroke-width="1.2"/>';
  for (var i = 0; i < 14; i++) o += '<rect x="' + f(x - 100 * s + i * 14 * s) + '" y="' + f(y - 39 * s) + '" width="' + f(9 * s) + '" height="' + f(14 * s) + '" fill="' + (rnd(i + 40) > .3 ? "#ffcf7a" : "#c06aff") + '" opacity=".9"/>';
  o += '<path d="M' + f(x - 112 * s) + ' ' + f(y - 44 * s) + ' L' + f(x + 102 * s) + ' ' + f(y - 44 * s) + ' L' + f(x + 92 * s) + ' ' + f(y - 58 * s) + ' L' + f(x - 104 * s) + ' ' + f(y - 58 * s) + ' Z" fill="#3a2a4a" stroke="' + INK + '" stroke-width="1.2"/>';
  for (i = 0; i < 34; i++) { var xx = x - 118 * s + i * 7 * s, on = .5 + .5 * Math.sin(t * 5 + i * .7); o += '<circle cx="' + f(xx) + '" cy="' + f(y - 18 * s) + '" r="' + f(1.8 * s) + '" fill="' + C[i % 5] + '" opacity="' + f(.4 + .6 * on) + '"/>'; if (i < 30) o += '<circle cx="' + f(xx + 4 * s) + '" cy="' + f(y - 58 * s) + '" r="' + f(1.6 * s) + '" fill="' + C[(i + 2) % 5] + '" opacity="' + f(.4 + .6 * on) + '"/>'; }
  return o; }
/* reflections on the Nile: broken horizontal dashes under each light, drifting */
function reflect(x, y0, y1, w, col, seed) { var t = now(), o = ""; for (var yy = y0, i = 0; yy < y1; yy += 4 + i * .08, i++) { var k = 1 - (yy - y0) / (y1 - y0), ww = w * (.4 + .9 * rnd(seed + i)) * (.6 + .4 * k), dx = Math.sin(t * 1.6 + yy * .15 + seed) * 4;
  o += '<path d="M' + f(x - ww / 2 + dx) + ' ' + f(yy) + ' h' + f(ww) + '" stroke="' + col + '" stroke-width="' + f(1.4 + 1.2 * rnd(seed + i + 3)) + '" opacity="' + f(.25 + .6 * k * rnd(seed + i + 9)) + '" stroke-linecap="round"/>'; } return o; }

/* the hook picture: Cairo tonight, the Nile, the tower, the moon */
function cairoNight(o) {
  o = o || {}; var W = 640, H = 786, s = "", t = now();
  s += '<rect width="' + W + '" height="' + H + '" fill="url(#lnNightSky)"/>' + stars(0, 0, W, 470, 110, 11) + moonDisc(500, 150, 46, .87);
  s += '<rect y="430" width="' + W + '" height="200" fill="url(#lnCityGlow)"/>';
  // far bank: Zamalek / Garden City blocks with lit windows
  for (var i = 0; i < 16; i++) { var bx = i * 42 - 10 + rnd(i) * 10, bw = 30 + rnd(i + 3) * 26, bh = 40 + rnd(i + 6) * 90; if (bx > 140 && bx < 320) bh *= .5;
    s += '<rect x="' + f(bx) + '" y="' + f(600 - bh) + '" width="' + f(bw) + '" height="' + f(bh) + '" fill="#1b2038" stroke="' + INK + '" stroke-width="1"/>';
    for (var wy = 600 - bh + 6; wy < 590; wy += 9) for (var wx = bx + 4; wx < bx + bw - 5; wx += 7) if (rnd(wx * 3 + wy) > .55) s += '<rect x="' + f(wx) + '" y="' + f(wy) + '" width="3.6" height="4.6" fill="' + (rnd(wx + wy) > .3 ? "#ffd590" : "#bfe2ff") + '" opacity=".85"/>'; }
  s += cairoTower(o.tx || 230, 62, 1.22, { bottom: 470 });
  s += canopy(-20, 660, 605, 56, 3, "#0f150f");
  [[60, 600, 120, 6, 1], [110, 604, 96, -4, 2], [330, 602, 132, 8, 3], [380, 606, 104, -6, 4], [560, 600, 124, 5, 5], [610, 606, 92, -3, 6]].forEach(function (p) { s += palm(p[0], p[1], p[2], p[3], p[4] * 17); });
  s += canopy(-20, 660, 628, 26, 9, "#0b100b");
  // the corniche: lamp posts with sodium glow
  for (i = 0; i < 9; i++) { var lx = 20 + i * 76; s += '<path d="M' + lx + ' 640 V612" stroke="#2a2a2a" stroke-width="2"/><circle cx="' + lx + '" cy="610" r="12" fill="url(#lnLamp)"/><circle cx="' + lx + '" cy="610" r="2.6" fill="#ffe6a8"/>'; }
  s += '<rect y="640" width="' + W + '" height="8" fill="#22232a" stroke="' + INK + '" stroke-width="1"/>';
  // the Nile with the reflections
  s += '<rect y="648" width="' + W + '" height="' + (H - 648) + '" fill="url(#lnNile)"/>';
  s += reflect(o.tx || 230, 652, 786, 26, "#f6d77e", 1) + reflect(500, 652, 740, 22, "#e9e6dc", 2);
  for (i = 0; i < 9; i++) s += reflect(20 + i * 76, 650, 720, 10, "#ffcf7a", 10 + i);
  var bx2 = 420 + Math.sin(t * .2) * 6; s += nileBoat(bx2, 700, .75) + reflect(bx2, 704, 786, 120, "#ff4fa3", 30) + reflect(bx2 + 30, 706, 786, 60, "#4fe0ff", 31) + reflect(bx2 - 50, 706, 786, 50, "#ffe04f", 32);
  return s;
}

var DEFS_LN = '<defs>' +
  '<radialGradient id="lnAtm" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#9fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnCorona" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="#ffcf6a" stop-opacity=".75"/><stop offset=".62" stop-color="#ffb347" stop-opacity=".3"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnSun" cx=".46" cy=".44" r=".6"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#ffc24a"/><stop offset=".8" stop-color="#f08a24"/><stop offset="1" stop-color="#c85a14"/></radialGradient>' +
  '<radialGradient id="lnLimb" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#7a2a08" stop-opacity="0"/><stop offset="1" stop-color="#7a2a08" stop-opacity=".45"/></radialGradient>' +
  '<radialGradient id="lnMoonGlow" cx=".5" cy=".5" r=".5"><stop offset=".3" stop-color="#e8ecff" stop-opacity=".35"/><stop offset="1" stop-color="#e8ecff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnMoonVol" cx=".62" cy=".42" r=".6"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>' +
  '<linearGradient id="lnNightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1e"/><stop offset=".45" stop-color="#121c40"/><stop offset=".75" stop-color="#2a2f55"/><stop offset="1" stop-color="#3b3350"/></linearGradient>' +
  '<linearGradient id="lnCityGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e08a4a" stop-opacity="0"/><stop offset="1" stop-color="#e08a4a" stop-opacity=".35"/></linearGradient>' +
  '<linearGradient id="lnNile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a33"/><stop offset="1" stop-color="#070a18"/></linearGradient>' +
  '<radialGradient id="lnTowerGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd76a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnHeadGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnRed" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff4a3a" stop-opacity=".9"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lnLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="lnShaft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#141a12"/><stop offset=".4" stop-color="#3a4628"/><stop offset=".6" stop-color="#2c361e"/><stop offset="1" stop-color="#0e120c"/></linearGradient>' +
  '<linearGradient id="lnCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>' +
  '<filter id="lnGlowF" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<linearGradient id="lnBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cc" stop-opacity=".85"/><stop offset="1" stop-color="#fff6cc" stop-opacity=".15"/></linearGradient>' +
  '<radialGradient id="lnSpot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity="1"/><stop offset=".7" stop-color="#ffe27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="lnAlu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5e66"/><stop offset=".25" stop-color="#9aa0a8"/><stop offset=".45" stop-color="#2a2d33"/><stop offset=".8" stop-color="#16181c"/><stop offset="1" stop-color="#3a3d44"/></linearGradient>' +
  '<radialGradient id="lnLens" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6f2ff"/><stop offset="1" stop-color="#9fb4c8"/></radialGradient>' +
  '<linearGradient id="lnDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3df"/><stop offset="1" stop-color="#f2e2bf"/></linearGradient>' +
  '<linearGradient id="lnDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26335e"/><stop offset=".6" stop-color="#b9708a"/><stop offset="1" stop-color="#f3b26a"/></linearGradient>' +
  '</defs>';
return { DEFS: DEFS + DEFS_LN, loadTex: loadTex, settle: settle, earth: earth, earthProj: earthProj, sunDisc: sunDisc, moonDisc: moonDisc, stars: stars, cairoTower: cairoTower, palm: palm, canopy: canopy,
  nileBoat: nileBoat, reflect: reflect, cairoNight: cairoNight, CR: CR, solid: solid, shape: shape, line: line, vol: vol, G: G, place: place, clipTo: clipTo, clipD: clipD, hatchBand: hatchBand, f: f, rnd: rnd, lerp: lerp, clamp: clamp, ease: ease, now: now,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GOLD: GOLD, NAVY: NAVY } };
})();
