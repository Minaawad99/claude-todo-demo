/* «إزاي الغواصة بتنزل وتطلع؟» — cartoon panels in the reference look, redrawn every frame (shared helpers from the helicopter episode).
   Every panel keeps three layers moving at once: the camera (slow push / pan, never parked), the subject
   (rotor always turning, the helicopter bobbing, the pilot blinking and reacting) and the background
   (clouds, birds, traffic, flickering windows, stars), with parallax between the layers.
   World units: the panel is 640×360. */
(function () {
  var LN = window.TIMING.lines;
  function L(i) { return i >= LN.length ? window.TIMING.duration + 1.5 : LN[i].start; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function pop(u) { if (u <= 0) return 0; if (u < 0.22) return 1.15 * ease(u / 0.22); if (u < 0.36) return lerp(1.15, 1, (u - 0.22) / 0.14); return 1; }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function f(n) { return (+n).toFixed(1); }

  // ── backgrounds ─────────────────────────────────────────
  function sky(kind) { return '<rect x="-400" y="-300" width="1440" height="960" fill="url(#sky-' + kind + ')"/>'; }
  function sun(x, y, r, col) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.8) + '" fill="' + col + '" opacity=".45" filter="url(#soft)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>'; }
  function moon(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#f2efe0" opacity=".22" filter="url(#soft)"/><circle cx="' + x + '" cy="' + y + '" r="20" fill="#f4f1e4"/><circle cx="' + (x + 8) + '" cy="' + (y - 6) + '" r="18" fill="#1a2c4c"/>'; }
  function clouds(t, speed, y, n, op, sc) {
    var s = "", W = 1100; sc = sc || 1;
    for (var i = 0; i < n; i++) {
      var x = ((hash(i + y) * W + t * speed) % W) - 230, yy = y + hash(i * 3 + y) * 40, w = (60 + hash(i * 7) * 70) * sc;
      s += '<g filter="url(#soft)" fill="#fff" opacity="' + op + '"><ellipse cx="' + f(x) + '" cy="' + f(yy) + '" rx="' + f(w) + '" ry="' + f(w * 0.22) + '"/><ellipse cx="' + f(x + w * 0.3) + '" cy="' + f(yy - w * 0.12) + '" rx="' + f(w * 0.5) + '" ry="' + f(w * 0.28) + '"/></g>';
    }
    return s;
  }
  function stars(t) { var s = ""; for (var i = 0; i < 60; i++) { var tw = 0.35 + 0.6 * Math.abs(Math.sin(t * (0.8 + hash(i) * 2) + i)); s += '<circle cx="' + f(-200 + hash(i) * 1040) + '" cy="' + f(-120 + hash(i + 9) * 300) + '" r="' + f(0.6 + hash(i + 4) * 1.2) + '" fill="#fff" opacity="' + tw.toFixed(2) + '"/>'; } return s; }
  function birds(t, y0, sp) { var s = ""; for (var i = 0; i < 4; i++) { var x = ((t * sp + i * 90 + hash(i) * 60) % 1000) - 200, y = y0 + i * 9 + Math.sin(t * 2 + i) * 4, w = Math.sin(t * 9 + i * 2) * 4; s += '<path d="M' + f(x - 7) + ' ' + f(y - w) + ' Q' + f(x - 3) + ' ' + f(y - 2) + ' ' + f(x) + ' ' + f(y) + ' Q' + f(x + 3) + ' ' + f(y - 2) + ' ' + f(x + 7) + ' ' + f(y - w) + '" stroke="#3a3530" stroke-width="1.4" fill="none"/>'; } return s; }
  // a skyline strip; windows blink on and off over time
  function city(t, y, h, col, win, seed, night) {
    var s = '<path d="M-400 ' + (y + 400) + ' V' + y, x = -400, rects = "";
    while (x < 1040) { var w = 30 + hash(x + seed) * 50, hh = h * (0.4 + hash(x * 1.7 + seed) * 0.6); s += " V" + f(y - hh) + " H" + f(x + w) + " V" + y;
      if (win) for (var wy = y - hh + 8; wy < y - 6; wy += 13) for (var wx = x + 6; wx < x + w - 8; wx += 12) { var k = Math.floor(wx * 3 + wy * 7 + seed), on = hash(k + Math.floor(t * 0.7 + hash(k) * 5)) > (night ? 0.45 : 0.75); if (on) rects += '<rect x="' + f(wx) + '" y="' + f(wy) + '" width="5" height="7" fill="' + win + '" opacity="' + (night ? 0.85 : 0.6) + '"/>'; }
      x += w; }
    return s + " H1040 V" + (y + 400) + ' Z" fill="' + col + '"/>' + rects;
  }
  function grass(t, y, col1, col2) {
    var s = '<rect x="-400" y="' + y + '" width="1440" height="400" fill="url(#' + col1 + ')"/>';
    for (var i = 0; i < 90; i++) { var x = -300 + i * 13 + hash(i) * 8, sw = Math.sin(t * 2.2 + i * 0.7) * 3, yy = y + 6 + hash(i + 2) * 60; s += '<path d="M' + f(x) + ' ' + f(yy) + ' q' + f(sw) + ' -6 ' + f(sw * 1.6) + ' -10" stroke="' + col2 + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>'; }
    return s;
  }
  function cars(t, y, sp) { var s = ""; for (var i = 0; i < 5; i++) { var x = ((t * sp * (i % 2 ? 1 : -0.8) + i * 230) % 1300 + 1300) % 1300 - 330; s += '<g transform="translate(' + f(x) + ' ' + y + ')"><rect x="-14" y="-8" width="28" height="9" rx="3" fill="' + ["#2f6f9f", "#e2b035", "#8f2618", "#f4f1e8", "#4f8f5a"][i] + '" stroke="#1c1c1c"/><rect x="-8" y="-13" width="15" height="6" rx="2" fill="#cfe1ec" stroke="#1c1c1c"/><circle cx="-8" cy="2" r="3" fill="#1c1c1c"/><circle cx="8" cy="2" r="3" fill="#1c1c1c"/></g>'; } return s; }

  // ── the pilot ───────────────────────────────────────────
  function eyes(mood, t, r) {
    var blink = ((t * 0.55 + 0.3) % 1) < 0.05, k = r / 13, s = "";
    if (blink && mood !== "dizzy" && mood !== "shock") return '<path d="M' + f(-6 * k) + ' 0 h' + f(4 * k) + ' M' + f(2 * k) + ' 0 h' + f(4 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.8 * k) + '" stroke-linecap="round"/>';
    if (mood === "happy") return '<path d="M' + f(-7 * k) + ' ' + f(1 * k) + ' q' + f(3 * k) + ' ' + f(-5 * k) + ' ' + f(6 * k) + ' 0 M' + f(1 * k) + ' ' + f(1 * k) + ' q' + f(3 * k) + ' ' + f(-5 * k) + ' ' + f(6 * k) + ' 0" stroke="#1c1c1c" stroke-width="' + f(1.8 * k) + '" fill="none" stroke-linecap="round"/><path d="M' + f(-4 * k) + ' ' + f(6 * k) + ' q' + f(4 * k) + ' ' + f(4 * k) + ' ' + f(8 * k) + ' 0" stroke="#1c1c1c" stroke-width="' + f(1.6 * k) + '" fill="none"/>';
    if (mood === "shock") return '<circle cx="' + f(-4 * k) + '" cy="' + f(-1 * k) + '" r="' + f(2.6 * k) + '" fill="#fff" stroke="#1c1c1c" stroke-width="' + f(1.4 * k) + '"/><circle cx="' + f(4 * k) + '" cy="' + f(-1 * k) + '" r="' + f(2.6 * k) + '" fill="#fff" stroke="#1c1c1c" stroke-width="' + f(1.4 * k) + '"/><ellipse cx="0" cy="' + f(7 * k) + '" rx="' + f(2.4 * k) + '" ry="' + f(3.2 * k) + '" fill="#1c1c1c"/>';
    if (mood === "dizzy") { for (var e = -1; e <= 1; e += 2) { var p = "M" + f(e * 4 * k) + " " + f(-1 * k); for (var a = 0; a < 12; a++) { var ang = a * 0.9 + t * 8 * e, rr = a * 0.28 * k; p += " L" + f(e * 4 * k + Math.cos(ang) * rr) + " " + f(-1 * k + Math.sin(ang) * rr); } s += '<path d="' + p + '" stroke="#1c1c1c" stroke-width="' + f(1.1 * k) + '" fill="none"/>'; } return s + '<path d="M' + f(-4 * k) + ' ' + f(7 * k) + ' q' + f(2 * k) + ' ' + f(-2 * k) + ' ' + f(4 * k) + ' 0 q' + f(2 * k) + ' ' + f(2 * k) + ' ' + f(4 * k) + ' 0" stroke="#1c1c1c" stroke-width="' + f(1.4 * k) + '" fill="none"/>'; }
    if (mood === "curious") return '<path d="M' + f(-4 * k) + ' ' + f(-3 * k) + ' v' + f(5 * k) + ' M' + f(4 * k) + ' ' + f(-4 * k) + ' v' + f(6 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.8 * k) + '" stroke-linecap="round"/><path d="M' + f(1 * k) + ' ' + f(-9 * k) + ' l' + f(6 * k) + ' ' + f(-2 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.4 * k) + '" stroke-linecap="round"/>';
    if (mood === "worry") return '<path d="M' + f(-4 * k) + ' ' + f(-2 * k) + ' v' + f(4 * k) + ' M' + f(4 * k) + ' ' + f(-2 * k) + ' v' + f(4 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.8 * k) + '" stroke-linecap="round"/><path d="M' + f(-7 * k) + ' ' + f(-7 * k) + ' l' + f(5 * k) + ' ' + f(2 * k) + ' M' + f(7 * k) + ' ' + f(-7 * k) + ' l' + f(-5 * k) + ' ' + f(2 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.3 * k) + '" stroke-linecap="round"/><path d="M' + f(-4 * k) + ' ' + f(8 * k) + ' q' + f(4 * k) + ' ' + f(-3 * k) + ' ' + f(8 * k) + ' 0" stroke="#1c1c1c" stroke-width="' + f(1.4 * k) + '" fill="none"/>';
    return '<path d="M' + f(-4 * k) + ' ' + f(-3 * k) + ' v' + f(5 * k) + ' M' + f(4 * k) + ' ' + f(-3 * k) + ' v' + f(5 * k) + '" stroke="#1c1c1c" stroke-width="' + f(1.8 * k) + '" stroke-linecap="round"/>';
  }
  function head(x, y, r, mood, t, look) { return '<g transform="translate(' + f(x + (look || 0) * r * 0.12) + ' ' + f(y) + ')"><circle r="' + r + '" fill="#fbfbf7" stroke="#1c1c1c" stroke-width="' + f(r / 8) + '"/><circle cx="' + f(-r * 0.35) + '" cy="' + f(-r * 0.4) + '" r="' + f(r * 0.25) + '" fill="#fff" opacity=".8"/><g transform="translate(' + f((look || 0) * r * 0.2) + ' 0)">' + eyes(mood, t, r) + '</g></g>'; }
  // the pilot up close in the cockpit, hand on a lever: lever = {kind:"collective"|"cyclic", v:-1..1}
  function pilotBig(x, y, t, mood, lever, look) {
    var s = '<g transform="translate(' + x + ' ' + f(y + Math.sin(t * 3.1) * 2.5) + ') rotate(' + f(Math.sin(t * 1.7) * 1.5) + ')">';
    s += '<path d="M-70 150 C-74 60 -46 34 0 34 C46 34 74 60 70 150 Z" fill="#3f6f8f" stroke="#1c1c1c" stroke-width="3"/><path d="M-18 36 L0 64 L18 36" fill="#2f5873" stroke="#1c1c1c" stroke-width="2"/>';
    s += '<path d="M-40 -60 C-40 -96 40 -96 40 -60" fill="none" stroke="#2b2b2b" stroke-width="9"/><rect x="-52" y="-64" width="16" height="28" rx="6" fill="#2b2b2b"/><rect x="36" y="-64" width="16" height="28" rx="6" fill="#2b2b2b"/>';
    s += head(0, -40, 44, mood, t, look);
    if (lever) {
      var v = lever.v, lx, ly, hx, hy;
      if (lever.kind === "collective") { lx = -100; ly = 140; hx = lx - 18 - 30 * v * 0; hy = ly - 70 - 26 * v; s += '<path d="M' + lx + ' ' + ly + ' L' + (lx - 18) + ' ' + f(hy) + '" stroke="#2a2a2a" stroke-width="9" stroke-linecap="round"/><rect x="' + (lx - 30) + '" y="' + f(hy - 10) + '" width="26" height="16" rx="5" fill="#1c1c1c"/>'; hx = lx - 18; }
      else { lx = 0; ly = 150; hx = lx + 50 * v; hy = 70; s += '<path d="M' + lx + ' ' + ly + ' L' + f(hx) + ' ' + hy + '" stroke="#2a2a2a" stroke-width="9" stroke-linecap="round"/><rect x="' + f(hx - 9) + '" y="' + (hy - 22) + '" width="18" height="26" rx="6" fill="#1c1c1c"/>'; }
      var sx = lever.kind === "collective" ? -54 : 40, sy = 56;
      s += '<path d="M' + sx + ' ' + sy + ' Q' + f((sx + hx) / 2 - 20) + ' ' + f((sy + hy) / 2 + 26) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="#3f6f8f" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="' + f(hx) + '" cy="' + f(hy) + '" r="11" fill="#fbfbf7" stroke="#1c1c1c" stroke-width="2.4"/>';
    }
    return s + '</g>';
  }

  // ── the helicopter ──────────────────────────────────────
  // side view; ph = rotor phase, o: {tilt, mood, smoke, warn, s, noTail, pitchy}
  function heli(x, y, t, ph, o) {
    o = o || {}; var sc = o.s || 1, tilt = o.tilt || 0, s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(tilt) + ') scale(' + sc + ')">';
    s += '<use href="#heliBody"/>';
    s += '<g transform="translate(-36 -14) scale(.62)">' + '<path d="M-14 34 C-16 18 -8 12 0 12 C8 12 16 18 14 34 Z" fill="#3f6f8f" stroke="#1c1c1c" stroke-width="1.4"/>' + head(0, 0, 13, o.mood || "n", t, o.look) + '</g>';
    s += '<use href="#heliGlass"/>';
    // tail rotor (seen face-on, spinning fast)
    if (!o.noTail) { var ta = ph * 4.3; s += '<circle cx="160" cy="-10" r="12" fill="#2a2a2a" opacity=".12"/><path d="M' + f(160 + Math.cos(ta) * 12) + ' ' + f(-10 + Math.sin(ta) * 12) + ' L' + f(160 - Math.cos(ta) * 12) + ' ' + f(-10 - Math.sin(ta) * 12) + '" stroke="#1c1c1c" stroke-width="2.6" stroke-linecap="round"/><circle cx="160" cy="-10" r="2.4" fill="#1c1c1c"/>'; }
    // main rotor seen from the side: blades sweep, their length foreshortens with the phase
    var R = 150, c1 = Math.cos(ph), s1 = Math.sin(ph);
    s += '<ellipse cx="0" cy="-66" rx="' + R + '" ry="9" fill="#2a2a2a" opacity=".13"/>';
    s += '<path d="M' + f(-R * c1) + ' ' + f(-66 - 7 * s1) + ' L' + f(R * c1) + ' ' + f(-66 + 7 * s1) + '" stroke="#1c1c1c" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M' + f(-R * s1) + ' ' + f(-66 + 7 * c1) + ' L' + f(R * s1) + ' ' + f(-66 - 7 * c1) + '" stroke="#1c1c1c" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>';
    s += '<rect x="-5" y="-70" width="10" height="7" rx="2" fill="#1c1c1c"/>';
    if (o.warn) s += '<circle cx="-2" cy="-60" r="7" fill="#ff3b2f" filter="url(#glow)" opacity="' + (Math.sin(t * 10) > 0 ? 1 : 0.2) + '"/><circle cx="-2" cy="-60" r="2.6" fill="#ff8a7e"/>';
    s += '</g>';
    if (o.smoke) for (var k = 0; k < 6; k++) { var u = ((t * 0.5 + k / 6) % 1); s += '<circle cx="' + f(x + 20 * sc + u * 90 * sc) + '" cy="' + f(y - 50 * sc - u * 110 * sc) + '" r="' + f((10 + u * 26) * sc) + '" fill="#6b6f78" opacity="' + f(0.65 * (1 - u)) + '" filter="url(#soft)"/>'; }
    return s;
  }
  // top-down view: ang = body heading (deg), ph = rotor phase
  function heliTop(x, y, t, ang, ph, o) {
    o = o || {}; var sc = o.s || 1, s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + sc + ')">';
    s += '<ellipse cx="4" cy="8" rx="64" ry="34" fill="#1c1c1c" opacity=".15" filter="url(#soft2)"/>';
    s += '<path d="M40 -6 L160 -3 L160 3 L40 6 Z" fill="url(#gHeliBody)" stroke="#1c1c1c" stroke-width="1.6"/><path d="M150 -20 L170 -20 L170 20 L150 20 Z" fill="url(#gHeliBody)" stroke="#1c1c1c" stroke-width="1.4"/>';
    s += '<ellipse cx="0" cy="0" rx="62" ry="32" fill="url(#gHeliBody)" stroke="#1c1c1c" stroke-width="1.8"/><path d="M-60 0 C-60 -22 -40 -30 -22 -30 L-22 30 C-40 30 -60 22 -60 0 Z" fill="url(#gGlass)" stroke="#1c1c1c" stroke-width="1.4"/>';
    if (!o.noTail) { var ta = ph * 4.3; s += '<path d="M160 ' + f(-14 * Math.cos(ta)) + ' L160 ' + f(14 * Math.cos(ta)) + '" stroke="#1c1c1c" stroke-width="3" stroke-linecap="round"/><path d="M170 -3 L176 0 L170 3" fill="#1c1c1c"/>'; }
    s += '<circle r="140" fill="#2a2a2a" opacity=".1"/><circle r="140" fill="none" stroke="#1c1c1c" stroke-width=".8" opacity=".25" stroke-dasharray="4 6"/>';
    for (var b = 0; b < 2; b++) { var a = ph + b * Math.PI; s += '<path d="M0 0 L' + f(Math.cos(a) * 140) + ' ' + f(Math.sin(a) * 140) + '" stroke="#1c1c1c" stroke-width="6" stroke-linecap="round"/>'; for (var g = 1; g < 4; g++) { var ga = a - g * 0.09; s += '<path d="M0 0 L' + f(Math.cos(ga) * 140) + ' ' + f(Math.sin(ga) * 140) + '" stroke="#1c1c1c" stroke-width="5" opacity="' + (0.2 - g * 0.05) + '" stroke-linecap="round"/>'; } }
    s += '<circle r="9" fill="#3a3d42" stroke="#1c1c1c" stroke-width="1.4"/></g>';
    return s;
  }

  // ── explainer marks ─────────────────────────────────────
  function arrow(x1, y1, x2, y2, col, w, p) {
    p = clamp(p == null ? 1 : p); if (p <= 0) return "";
    var xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), a = Math.atan2(ye - y1, xe - x1), h = w * 2.6;
    var hd = 'M' + f(xe + Math.cos(a) * h * 0.4) + ' ' + f(ye + Math.sin(a) * h * 0.4) + ' L' + f(xe - Math.cos(a - 0.5) * h) + ' ' + f(ye - Math.sin(a - 0.5) * h) + ' L' + f(xe - Math.cos(a + 0.5) * h) + ' ' + f(ye - Math.sin(a + 0.5) * h) + ' Z';
    return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(xe - Math.cos(a) * h * 0.5) + ' ' + f(ye - Math.sin(a) * h * 0.5) + '" stroke="#1c1c1c" stroke-width="' + (w + 3) + '" stroke-linecap="round"/><path d="' + hd + '" fill="#1c1c1c" stroke="#1c1c1c" stroke-width="3" stroke-linejoin="round"/>' +
           '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(xe - Math.cos(a) * h * 0.5) + ' ' + f(ye - Math.sin(a) * h * 0.5) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + hd + '" fill="' + col + '"/>';
  }
  function curl(cx, cy, r, a0, a1, col, w, p) {   // curved arrow along a circle
    p = clamp(p == null ? 1 : p); if (p <= 0) return ""; var a = lerp(a0, a1, p), d = "M" + f(cx + Math.cos(a0) * r) + " " + f(cy + Math.sin(a0) * r * 0.45);
    for (var i = 1; i <= 24; i++) { var aa = lerp(a0, a, i / 24); d += " L" + f(cx + Math.cos(aa) * r) + " " + f(cy + Math.sin(aa) * r * 0.45); }
    var ex = cx + Math.cos(a) * r, ey = cy + Math.sin(a) * r * 0.45, ta = Math.atan2(Math.cos(a) * r * 0.45 * Math.sign(a1 - a0), -Math.sin(a) * r * Math.sign(a1 - a0)), h = w * 2.4;
    var hd = 'M' + f(ex + Math.cos(ta) * h * 0.6) + ' ' + f(ey + Math.sin(ta) * h * 0.6) + ' L' + f(ex - Math.cos(ta - 0.55) * h) + ' ' + f(ey - Math.sin(ta - 0.55) * h) + ' L' + f(ex - Math.cos(ta + 0.55) * h) + ' ' + f(ey - Math.sin(ta + 0.55) * h) + ' Z';
    return '<path d="' + d + '" stroke="#1c1c1c" stroke-width="' + (w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="' + hd + '" fill="' + col + '" stroke="#1c1c1c" stroke-width="2"/>';
  }
  // brush-swash label that pops in at time u0 of the shot
  function tag(text, x, y, u, u0, rot, size, col) {
    var k = pop((u - u0) / 1.2); if (k <= 0) return ""; size = size || 23; var w = text.length * size * 0.52 + 40;
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || -3) + ') scale(' + k.toFixed(3) + ')"><use href="#swash" fill="' + (col || "#e8c48e") + '" transform="translate(' + f(-w / 2) + ' ' + f(-size * 1.05) + ') scale(' + f(w / 220) + ' ' + f(size * 0.072) + ')"/><text x="0" y="' + f(size * 0.35) + '" text-anchor="middle" class="tag" style="font-size:' + size + 'px">' + text + '</text></g>';
  }
  function airflow(t, x0, x1, y, n, col, sp, wav) { var s = ""; for (var i = 0; i < n; i++) { var u = ((t * sp + i / n) % 1), x = lerp(x0, x1, u), yy = y + (i % 3 - 1) * 14 + Math.sin(u * 6 + i) * (wav || 0); s += '<path d="M' + f(x) + ' ' + f(yy) + ' h' + f(40) + '" stroke="' + (col || "#fff") + '" stroke-width="2.4" stroke-linecap="round" opacity="' + f(Math.sin(Math.PI * u) * 0.9) + '"/>'; } return s; }
  function downwash(t, cx, y0, y1, n, col, sp, up) { var s = ""; for (var i = 0; i < n; i++) { var u = ((t * sp + i / n) % 1); if (up) u = 1 - u; var x = cx + (i / (n - 1) - 0.5) * 240 * (1 + u * 0.3), y = lerp(y0, y1, u); s += '<path d="M' + f(x) + ' ' + f(y) + ' v' + (up ? -18 : 18) + '" stroke="' + (col || "#5d93ad") + '" stroke-width="3" stroke-linecap="round" opacity="' + f(Math.sin(Math.PI * u) * 0.9) + '"/>'; } return s; }
  function airfoil(x, y, sc, ang, col) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(-ang) + ') scale(' + sc + ')"><path d="M-60 0 C-60 -12 -40 -18 -10 -16 C20 -14 50 -6 64 0 C50 3 20 6 -10 7 C-40 8 -60 6 -60 0 Z" fill="' + (col || "#c23a26") + '" stroke="#1c1c1c" stroke-width="2"/><path d="M-50 -8 C-30 -14 0 -13 30 -8" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/></g>'; }
  function gauge(x, y, r, v, label) { var a = -2.4 + 4.8 * clamp(v); return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#1c1c1c" stroke="#555" stroke-width="2"/><circle r="' + (r - 4) + '" fill="#2b2f34"/><path d="M0 0 L' + f(Math.sin(a) * (r - 8)) + ' ' + f(-Math.cos(a) * (r - 8)) + '" stroke="#f2c230" stroke-width="2.4" stroke-linecap="round"/><circle r="2.6" fill="#f2c230"/>' + (label ? '<text y="' + (r + 14) + '" text-anchor="middle" style="font:700 11px Noto Sans Arabic;fill:#e9e4d8">' + label + '</text>' : "") + '</g>'; }
  function cockpit(t) {   // the inside of the cockpit: dash, gauges, a windscreen with a moving sky
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#2a2f36"/>';
    s += '<path d="M-60 -40 C120 -110 520 -110 700 -40 L700 160 L-60 160 Z" fill="url(#sky-day)"/>' + clouds(t, 60, 10, 4, 0.9) + '<path d="M-60 160 V120 C140 90 500 90 700 120 V160 Z" fill="#8fb069"/>';
    s += '<path d="M-60 -40 C120 -110 520 -110 700 -40" stroke="#1c1c1c" stroke-width="14" fill="none"/><path d="M320 -100 V160" stroke="#1c1c1c" stroke-width="10"/>';
    s += '<path d="M-100 160 H740 V400 H-100 Z" fill="#3a3f46"/><path d="M-100 160 H740" stroke="#1c1c1c" stroke-width="4"/>';
    s += gauge(120, 210, 24, 0.5 + 0.08 * Math.sin(t * 1.3), "") + gauge(190, 214, 20, 0.62, "") + gauge(450, 214, 20, 0.3 + 0.2 * Math.sin(t * 0.8), "") + gauge(520, 210, 24, 0.72 + 0.03 * Math.sin(t * 5), "");
    for (var i = 0; i < 6; i++) s += '<circle cx="' + (260 + i * 22) + '" cy="196" r="4" fill="' + (hash(i + Math.floor(t * 2)) > 0.5 ? "#5bbf6a" : "#2b2f34") + '"/>';
    return s;
  }


  // ═════════ «الفار والبرطمان» — one shot per script line, drawings from draw.js (MJ) and the person kit ═════════
  var INK = "#2a1a10", M = window.MJ, SH = [];
  function shot(line, cam, draw) { SH.push({ a: L(line), cam: cam, draw: draw }); }
  function at(t) { var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++; return i; }
  function E(u, a, d) { return ease((u - a) / d); }
  var JX = 320, JY = 314, JW = 112, JH = 232, JTOP = JY - JH;

  // yellow leader-line label with a halo (Arabic name on the drawing)
  function lab(px, py, lx, ly, txt, u, u0) {
    var k = pop((u - (u0 || 0)) / 1.0); if (k <= 0) return ""; var w = txt.length * 10 + 22;
    return '<g opacity="' + f(Math.min(1, k)) + '"><path d="M' + f(px) + ' ' + f(py) + ' L' + f(lx) + ' ' + f(ly) + '" stroke="#fff8e6" stroke-width="4" opacity=".6"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(lx) + ' ' + f(ly) + '" stroke="#2a1a10" stroke-width="1.5"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="3.5" fill="#ffcf4a" stroke="#2a1a10" stroke-width="1.2"/>' +
      '<g transform="translate(' + f(lx) + ' ' + f(ly) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="-15" width="' + w + '" height="28" rx="8" fill="#ffcf4a" stroke="#2a1a10" stroke-width="1.5"/><text x="0" y="5" text-anchor="middle" class="tag" style="font-size:15px">' + txt + '</text></g></g>';
  }
  // a label in screen space (not zoomed): drawn after the camera group
  var OVER = "";
  function chip(x, y, txt, u, u0, col) { var k = pop((u - u0) / 1.0); if (k <= 0) return; var w = txt.length * 14 + 40;
    OVER += '<g transform="translate(' + f(x + 2 * Math.cos(window.__t * 1.7 + y)) + ' ' + f(y + 4 * Math.sin(window.__t * 2.2 + x)) + ') rotate(' + f(-3 + 2 * Math.sin(window.__t * 1.3 + x)) + ') scale(' + f(k) + ')"><use href="#swash" fill="' + (col || "#ffcf4a") + '" transform="translate(' + f(-w / 2) + ' -28) scale(' + f(w / 220) + ' 1.25)"/><text x="0" y="6" text-anchor="middle" class="tag" style="font-size:26px">' + txt + '</text></g>'; }

  function falling(x, y, t, n) { var s = ""; for (var i = 0; i < (n || 9); i++) { var p = (t * .7 + i / 9) % 1, side = i % 2 ? 1 : -1; s += M.kernel(x + side * (JW * .26 + p * 24 + i * 2), y + p * p * 230, i * 40 + t * 200, .5); } return s; }
  function jarScene(t, level, inside, o) {
    o = o || {}; var s = M.room(t, { table: JY, coneW: 170, dim: o.dim });
    var J = M.jar({ x: JX, y: JY, w: JW, h: JH, level: level, t: t, light: true, fullTop: level > 1, inside: inside });
    s += J.svg + M.spill(JX - 150, JX - 70, JY + 4, 2, 9) + M.spill(JX + 70, JX + 120, JY + 6, 5, 6) + (o.lid ? M.lid(JX + 150, JY + 10, 1.1) : "") + M.dust(t, JX, JY, 30);
    if (o.dim) s += '<rect x="-400" y="-400" width="1440" height="1200" fill="#000" opacity="' + f(o.dim) + '"/>';
    return s;
  }
  // the living room for the «وانت؟» half: warm lamp, panelled wall, a night window, the floor
  function livingRoom(t) {
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#3a2c22"/><rect x="-400" y="-300" width="1440" height="600" fill="#4a382b"/>';
    for (var i = -10; i < 26; i++) s += '<rect x="' + (i * 42) + '" y="-300" width="2" height="600" fill="#3d2e23" opacity=".6"/>';
    s += '<rect x="-400" y="300" width="1440" height="360" fill="#2a1d14"/><path d="M-400 300 H1040" stroke="#5a4230" stroke-width="3"/>';
    s += '<ellipse cx="230" cy="100" rx="220" ry="150" fill="#ffb867" opacity="' + f(.14 + .06 * Math.sin(t * 2.3)) + '" filter="url(#mjsoft)"/>';
    s += '<rect x="470" y="40" width="110" height="90" fill="#1a2738" stroke="#2a1a10" stroke-width="3"/><path d="M525 40 V130 M470 85 H580" stroke="#2a1a10" stroke-width="3"/><circle cx="555" cy="62" r="9" fill="#f4efd8" opacity=".8"/>';
    for (i = 0; i < 6; i++) s += '<circle cx="' + f(480 + hash(i) * 90) + '" cy="' + f(48 + hash(i * 3) * 70) + '" r=".9" fill="#fff" opacity="' + f(.3 + .6 * Math.abs(Math.sin(t * 2 + i))) + '"/>';
    // a floor lamp
    s += '<path d="M90 300 V120" stroke="#2a1a10" stroke-width="4"/><path d="M60 120 L120 120 L108 80 L72 80 Z" fill="#e9c98a" stroke="#2a1a10" stroke-width="2"/><ellipse cx="90" cy="300" rx="20" ry="4" fill="#1a0f08"/><ellipse cx="90" cy="125" rx="40" ry="10" fill="#ffd98a" opacity=".35" filter="url(#mjsoft)"/>';
    return s;
  }
  // the man on the sofa with the phone (home clothes, tired, scrolling)
  function manSofa(cx, t, o) {
    o = o || {}; var S = .62, FL = 340, sofa = PERSON.sofaFront(cx, FL, 300, S), SY = FL - 114 * S, sc = Math.sin(t * 1.6);
    var P0 = { x: cx, y: SY, s: S, legs: "sit", slump: o.slump == null ? .55 : o.slump, outfit: "home", breath: (sc + 1) / 2,
      head: { tilt: o.tilt == null ? 8 : o.tilt, turn: o.turn == null ? .2 : o.turn, nod: .15 }, face: Object.assign({ eyes: .55, brows: "neutral", mouth: "neutral", tired: true, look: [0, .6] }, o.face || {}) };
    var phone = o.phone !== false;
    P0.arms = [phone ? { to: [cx - 6 * S, SY - 56 * S], hand: "fist", bend: 1, front: true } : { to: [cx - 40 * S, SY + 2 * S], hand: "relaxed", bend: 1, rot: 70 }, { to: [cx + 40 * S, SY + 2 * S], hand: "relaxed", bend: -1, rot: 110 }];
    return sofa + PERSON.front(P0).svg + (phone ? M.phoneSmall(cx - 4 * S, SY - 82 * S, .9, 1, t) : "");
  }
  function manStand(cx, t, o) {
    o = o || {}; var S = .62, FL = 340, P0 = { x: cx, s: S, legs: "stand", outfit: "home", breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: -3, turn: .1 }, face: Object.assign({ eyes: 1, brows: "raised", mouth: "smile" }, o.face || {}) };
    P0.y = PERSON.frontHipY(P0, FL);
    P0.arms = o.arms ? o.arms(P0.y, S) : [{ to: [cx - 50 * S, P0.y + 14 * S], hand: "relaxed", bend: 1 }, { to: [cx + 50 * S, P0.y + 14 * S], hand: "relaxed", bend: -1 }];
    return PERSON.front(P0).svg;
  }

  // 0 — hook: the jar full to the brim under the spotlight, the lid lying on the table, push in to the mouse eating
  shot(0, function (u, d) { var k = E(u, 1.9, d - 2.0); return [lerp(JX + 10, JX - 6, k), lerp(JY - 150, JTOP - 30, k), lerp(1.05, 4.6, k)]; }, function (u, d, t) {
    var s = jarScene(t, 1.2, function (sy, J) { return M.mouse({ pose: "sit", x: JX - 6, y: J.top - 12, s: .95, dir: 1, chew: 1, grain: 1, t: t }); }, { lid: 1 });
    s += falling(JX, JTOP - 4, t, 9);
    if (u < 1.9) s += M.G("", lab(JX + 150, JY + 8, JX + 220, JY - 60, "الغطا", u, .8) + lab(JX - 40, JY - 150, JX - 180, JY - 190, "مليان لحد بُقّه", u, .2), 1 - clamp((u - 1.6) / .3));
    return s;
  });
  // 1 — eats, sleeps, wakes and eats again; the opening right above its head
  shot(1, function (u, d) { return [JX, JTOP - 10, lerp(4.2, 3.4, u / d)]; }, function (u, d, t) {
    var lv = lerp(1.12, 1.0, u / d), ph = u < 2 ? "eat" : u < 4.2 ? "sleep" : "eat";
    var s = jarScene(t, lv, function (sy, J) { var y = J.top - 12 - (lv - 1) * 90;
      return ph === "sleep" ? M.mouse({ pose: "sleep", x: JX + 2, y: y + 2, s: .95, dir: 1, t: t }) : M.mouse({ pose: "sit", x: JX - 6, y: y, s: .95, dir: 1, chew: 1, grain: 1, t: t, eyes: u > 4.2 && u < 4.6 ? .3 : 1 }); }, {});
    chip(120, 60, "ياكل", u, .2); chip(320, 60, "ينام", u, 2.0, "#bfe0ff"); chip(520, 60, "ياكل تاني", u, 4.2);
    return s + lab(JX + 44, JTOP + 1, JX + 70, JTOP - 30, "الفتحة", u, 4.8);
  });
  // 2 — the more it eats, the lower the grain goes, and the mouse goes down with it
  shot(2, function (u, d) { var k = E(u, 0, d); return [JX, lerp(JTOP, JY - JH * .5, k), lerp(3.0, 2.0, k)]; }, function (u, d, t) {
    var k = clamp(u / d), lv = lerp(.97, .55, k);
    var s = jarScene(t, lv, function (sy) { return M.mouse({ pose: "sit", x: JX - 4, y: sy + 3, s: .95, dir: 1, chew: 1, grain: 1, t: t }); });
    // a dashed mark where the grain used to be
    s += '<path d="M' + (JX - JW / 2 + 4) + ' ' + (JTOP + 30) + ' H' + (JX + JW / 2 - 4) + '" stroke="#ffcf4a" stroke-width="1.6" stroke-dasharray="5 4" opacity="' + f(clamp(u - .5)) + '"/>';
    s += M.G("", '<path d="M' + (JX + JW / 2 + 16) + ' ' + (JTOP + 34) + ' V' + f(lerp(JTOP + 40, JY - 8 - (JH - 16) * lv, 1)) + '" stroke="#ffcf4a" stroke-width="3" marker-end="none"/><path d="M' + (JX + JW / 2 + 10) + ' ' + f(JY - 8 - (JH - 16) * lv - 8) + ' l6 10 l6 -10 Z" fill="#ffcf4a"/>', clamp(u - .8));
    return s;
  });
  // 3 — it doesn't notice: every day just like the one before (a day counter ticks, the light goes day/night)
  shot(3, function (u, d) { return [JX, JY - JH * .4, lerp(2.0, 2.3, u / d)]; }, function (u, d, t) {
    var lv = lerp(.55, .32, clamp(u / d)), day = 1 + Math.floor(u * 9);
    var s = jarScene(t, lv, function (sy) { return M.mouse({ pose: (u * 1.3) % 2 < 1 ? "sit" : "sleep", x: JX - 4, y: sy + 3, s: .95, dir: 1, chew: 1, grain: 1, t: t }); }, { dim: .25 + .2 * Math.sin(u * 6) });
    chip(320, 52, "يوم " + day, u, .1, "#e8dcc4");
    return s;
  });
  // 4 — one day it looks up: the camera climbs from the mouse to the opening, far away
  shot(4, function (u, d) { var k = E(u, .6, d - 1); return [JX + 70 * u / d, lerp(JY - 30, JTOP + 40, k) - 25 * clamp((u - 2) / (d - 2)), lerp(2.6, 1.15, k) + .3 * clamp((u - 2) / (d - 2))]; }, function (u, d, t) {
    var s = jarScene(t, .1, function (sy) { return M.mouse({ pose: u < .5 ? "sit" : "up", x: JX - 4, y: sy + 3, s: 1, dir: u < .5 ? 1 : -1, t: t, look: [0, -1], eyes: u > 1.5 ? 1.15 : 1 }); });
    s += lab(JX, JTOP + 2, JX + 170, JTOP + 24, "الفتحة", u, 1.6);
    // the distance: a ruler line from the mouse's head to the rim
    var kk = E(u, 1.8, .8); if (kk > 0) s += '<path d="M' + (JX + JW / 2 + 14) + ' ' + f(JY - 60) + ' V' + f(lerp(JY - 60, JTOP + 6, kk)) + '" stroke="#ffcf4a" stroke-width="2.2" stroke-dasharray="6 4"/><path d="M' + (JX + JW / 2 + 8) + ' ' + f(JTOP + 6) + ' h12 M' + (JX + JW / 2 + 8) + ' ' + f(JY - 60) + ' h12" stroke="#ffcf4a" stroke-width="2.2" opacity="' + f(kk) + '"/>';
    chip(470, 300, "بعيدة أوي!", u, 2.2, "#f2a0a0");
    return s;
  });
  // 5 — it jumps once, twice, ten times… and can't reach
  shot(5, function (u, d) { return [JX, JY - 110, 1.6 + .04 * u]; }, function (u, d, t) {
    var per = .62, n = Math.floor(u / per), p = (u % per) / per, h = n < 3 ? 26 + n * 12 : 54 + (n % 2) * 8, lift = Math.sin(p * Math.PI) * h;
    var s = jarScene(t, .1, function (sy) { return M.mouse({ pose: lift > 4 ? "jump" : "up", x: JX - 4 + (n % 2 ? 6 : -6), y: sy + 3, lift: lift, stretch: clamp(lift / 30), s: 1, dir: -1, t: t, look: [0, -1], rot: lift > 4 ? -4 : 0 }); });
    chip(110, 80, "مرة", u, .1); chip(110, 140, "اتنين", u, .7); chip(110, 200, "عشرة…", u, 1.4, "#f2a0a0");
    if (u > 2.4) chip(520, 300, "ومش طايلها", u, 2.4, "#f2a0a0");
    return s;
  });
  // 6 — nobody locked it in. It just got too comfortable. (wide, quiet, the light fades)
  shot(6, function (u, d) { return [JX + 50 * u / d, JY - 120 + 20 * u / d, lerp(1.6, 1.0, u / d)]; }, function (u, d, t) {
    var s = jarScene(t, .1, function (sy) { return M.mouse({ pose: "sit", x: JX - 4, y: sy + 3, s: 1, dir: 1, t: t, eyes: .6 }); }, { lid: 1, dim: .05 + .12 * clamp(u / d) });
    chip(240, 60, "محدش حبسه", u, .2, "#e8dcc4"); chip(450, 300, "ارتاح زيادة", u, 1.3, "#f2a0a0");
    return s;
  });
  // 7 — the link-in-bio hook over the quiet jar
  function scene6(t) { return jarScene(t, .1, function (sy) { return M.mouse({ pose: "sit", x: JX - 4, y: sy + 3, s: 1, dir: 1, t: t, eyes: .6 }); }, { lid: 1, dim: .35 }); }
  shot(7, function () { return [320, 180, 1]; }, function (u, d, t) { return { raw: LINKHOOK.frame('<g transform="translate(320 180) scale(1) translate(' + f(-JX) + ' ' + f(-(JY - 120)) + ')">' + scene6(t) + '</g>', u, { w: 640, h: 360, dark: true }) }; });
  // 8 — and you? the hook clears onto a man on the sofa, phone in hand
  function room8(t) { return livingRoom(t) + manSofa(230, t); }
  shot(8, function () { return [320, 180, 1]; }, function (u, d, t) {
    var sc = '<g transform="translate(320 180) scale(' + f(1.2 + .12 * u) + ') translate(' + f(-250 - 12 * u) + ' -230)">' + room8(t) + '</g>';
    chip(470, 70, "طب وانت؟", u, .9, "#ffcf4a");
    return { raw: u < 1 ? LINKHOOK.frame(sc, u, { phase: "out", w: 640, h: 360, dark: true }) : sc };
  });
  // 9 — «from tomorrow» notes stick up one by one
  shot(9, function (u, d) { return [lerp(270, 390, u / d), lerp(200, 175, u / d), lerp(1.2, 1.0, u / d) + .06 * Math.sin(u * 1.9)]; }, function (u, d, t) {
    var s = livingRoom(t) + manSofa(230, t, { turn: .2 + .25 * Math.sin(u * 1.6), face: { eyes: .5, mouth: "neutral", brows: "neutral", tired: true, look: [.4 * Math.sin(u * 1.6), .6] } });
    var N = [[470, 190, -6, ["من بكرة", "هتمرّن"], .2], [575, 230, 7, ["من بكرة", "هذاكر"], 1.9], [430, 285, 4, ["من بكرة", "هبطّل الموبايل"], 3.6]];
    N.forEach(function (n, i) { var k = pop((u - n[4]) / .9); if (k > 0) s += '<g transform="translate(' + n[0] + ' ' + n[1] + ') scale(' + f(k) + ') translate(' + (-n[0]) + ' ' + (-n[1]) + ')">' + M.note(n[0], n[1], n[2], n[3], t, i === 2 ? { w: 112 } : {}) + '</g>'; });
    return s;
  });
  // 10 — a day… a week… a month: three calendars, their pages tearing
  shot(10, function (u, d) { return [380, 170, lerp(1.05, 1.15, u / d)]; }, function (u, d, t) {
    var s = livingRoom(t) + manSofa(170, t, { slump: .75, face: { eyes: .35, mouth: "neutral", brows: "neutral", tired: true, look: [0, .6] } });
    [["يوم", "١", .0], ["أسبوع", "٧", .55], ["شهر", "٣٠", 1.1]].forEach(function (c, i) { var k = pop((u - c[2]) / .8); if (k <= 0) return; var x = 340 + i * 100;
      s += '<g transform="translate(' + x + ' 150) scale(' + f(k) + ') translate(' + (-x) + ' -150)">' + M.calendar(x, 150, 1, c[0], c[1], clamp((u - c[2] - .35) / .5), t) + '</g>'; });
    return s;
  });
  // 11 — not because you can't: because you got used to comfort (he sinks deeper, yawns)
  shot(11, function (u, d) { return [250, 210, lerp(1.4, 1.7, u / d)]; }, function (u, d, t) {
    var s = livingRoom(t) + manSofa(250, t, { slump: .9, tilt: -6, phone: u < 1.2, face: u < 1.2 ? { eyes: .5 } : { eyes: .15, mouth: "yawn", brows: "raised" } });
    chip(140, 70, "قادر ✔", u, .1, "#bfe6b0"); chip(470, 70, "اتعوّد على الراحة", u, 1.2, "#f2a0a0");
    return s;
  });
  // 12 — comfort isn't wrong… it's wrong when it's the jar you live in: a giant glass jar comes down over him
  shot(12, function (u, d) { return [lerp(240, 280, u / d), lerp(210, 180, u / d), lerp(1.25, .95, u / d)]; }, function (u, d, t) {
    var drop = E(u, .5, 1.3), s = livingRoom(t) + manSofa(250, t, { slump: .7, face: { eyes: drop > .9 ? 1.15 : .5, brows: drop > .9 ? "worried" : "neutral", mouth: drop > .9 ? "o" : "neutral" } });
    var J = M.jar({ x: 250, y: 348 - (1 - drop) * 420, w: 330, h: 380, level: 0, t: t });
    s += J.svg.replace(/<ellipse[^>]*opacity=".55"[^>]*\/>/, "");
    if (drop > .98 && u < 2.3) s += '<path d="M60 345 l-20 -6 M440 345 l20 -6 M250 352 v10" stroke="#ffcf4a" stroke-width="3" stroke-linecap="round" opacity="' + f(1 - (u - 1.9) / .4) + '"/>';
    chip(470, 60, "البرطمان بتاعك", u, 2.0, "#f2a0a0");
    return s;
  });
  // 13 — you don't have to change your whole life at once: back to the mouse, one small book drops in
  shot(13, function (u, d) { return [JX, JY - 90, lerp(1.6, 1.9, u / d)]; }, function (u, d, t) {
    var s = jarScene(t, .1, function (sy) { var k = E(u, .6, .6); return M.G('translate(0 ' + f((1 - k) * -230) + ')', M.steps(JX - JW / 2 + 2, sy + 2, 1, 1, t)) + M.mouse({ pose: k > .9 ? "up" : "sit", x: JX + 28, y: sy + 3, s: 1, dir: -1, t: t, look: [-1, 0], eyes: k > .9 ? 1.15 : 1 }); });
    chip(320, 60, "خطوة واحدة بس", u, 1.0);
    return s;
  });
  // 14 — start with one small step today: ten minutes, a page, one exercise (books stack, the mouse climbs)
  shot(14, function (u, d) { var k = clamp(u / d); return [JX, lerp(JY - 90, JY - 140, k), 1.75]; }, function (u, d, t) {
    var n = 1 + Math.min(5, Math.floor(u * 1.3)), kk = 1;
    var s = jarScene(t, .1, function (sy) { var tp = M.stepTop(JX - JW / 2 + 2, sy + 2, n - 1), hop = Math.abs(Math.sin(u * 4)) * 3;
      return M.steps(JX - JW / 2 + 2, sy + 2, n, kk, t) + M.mouse({ pose: "side", x: tp[0] + 4, y: tp[1] + 1 - hop, s: .9, dir: (n % 8) < 4 ? -1 : 1, t: t }); });
    chip(110, 80, "١٠ دقايق", u, 1.4); chip(110, 140, "صفحة", u, 2.4); chip(110, 200, "تمرين واحد", u, 3.3);
    return s;
  });
  // 15 — tomorrow one more step… until you reach the opening again (the mouse climbs out into the light)
  shot(15, function (u, d) { var k = E(u, 0, d); return [JX, lerp(JY - 140, JTOP + 20, k), lerp(1.75, 2.2, k)]; }, function (u, d, t) {
    var n = Math.min(16, 6 + Math.floor(u * 3.2));
    var s = jarScene(t, .1, function (sy, J) { var tp = M.stepTop(JX - JW / 2 + 2, sy + 2, n - 1), out = n >= 16 && u > 3.2;
      return M.steps(JX - JW / 2 + 2, sy + 2, n, 1, t) + (out ? M.mouse({ pose: "up", x: JX + 4, y: J.top + 2, s: 1, dir: -1, t: t, look: [0, -1] }) : M.mouse({ pose: "side", x: tp[0] + 4, y: Math.max(J.top + 10, tp[1] + 1), s: .9, dir: (n % 8) < 4 ? -1 : 1, t: t })); });
    if (u > 3.2) s += '<ellipse cx="' + JX + '" cy="' + (JTOP - 20) + '" rx="90" ry="50" fill="#fff1c8" opacity="' + f(.25 * clamp(u - 3.2)) + '" filter="url(#mjsoft)"/>';
    chip(500, 300, "وصل!", u, 3.4, "#bfe6b0");
    return s;
  });
  // 16 — tell us in the comments: the man gets up, a book under his arm, a comment bubble
  shot(16, function (u, d) { return [300, 190, lerp(1.05, 1.15, u / d)]; }, function (u, d, t) {
    var s = livingRoom(t) + PERSON.sofaFront(230, 340, 300, .62) + manStand(250, t, { arms: function (y, S) { return [{ to: [250 - 46 * S, y - 40 * S], hand: "fist", bend: 1, front: true }, { to: [250 + 100 * S + 8 * Math.sin(t * 6) * S, y - 160 * S], hand: "open", bend: -1, front: true }]; } });
    s += M.mouse({ pose: "sit", x: 520, y: 300, s: 1.2, dir: 1, t: t, chew: 1, grain: 1 });
    var k = pop((u - .5) / 1); if (k > 0) s += '<g transform="translate(470 110) scale(' + f(k) + ')"><path d="M-110 -40 h220 a14 14 0 0 1 14 14 v52 a14 14 0 0 1 -14 14 h-170 l-24 20 l4 -20 h-30 a14 14 0 0 1 -14 -14 v-52 a14 14 0 0 1 14 -14 Z" fill="#fff8e6" stroke="#2a1a10" stroke-width="2.2"/><text x="0" y="-6" text-anchor="middle" class="tag" style="font-size:18px">إيه الخطوة الصغيرة</text><text x="0" y="20" text-anchor="middle" class="tag" style="font-size:18px;fill:#bd552f">اللي هتبدأها النهارده؟</text></g>';
    return s;
  });

  window.__parts = { mouse: M.mouse, jar: M.jar, room: M.room, jarScene: jarScene, manSofa: manSofa, livingRoom: livingRoom, lid: M.lid };
  window.__panel = function (svg, t) {
    var i = at(t), sh = SH[i], next = i + 1 < SH.length ? SH[i + 1].a : L(LN.length), u = t - sh.a, d = Math.max(0.5, next - sh.a);
    OVER = ""; window.__t = t;
    var c = sh.cam(u, d), z = c[2] * (1 + 0.035 * Math.sin(t * 1.1)), cx = c[0] + 16 * Math.sin(t * 1.2) / z, cy = c[1] + 11 * Math.cos(t * 1.2) / z;   // a slow circle that never rests
    var r = sh.draw(u, d, t), body = r && r.raw ? '<g transform="translate(320 180) rotate(' + f(1.2 * Math.sin(t * 0.9)) + ') scale(' + f(1.05 + 0.04 * Math.sin(t * 1.3)) + ') translate(' + f(-320 + 9 * Math.sin(t * 1.1)) + ' ' + f(-180 + 7 * Math.cos(t * 1.4)) + ')">' + r.raw + '</g>' : '<g transform="translate(320 180) rotate(' + f(0.6 * Math.sin(t * 0.83)) + ') scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + r + '</g>';
    svg.innerHTML = body + OVER + '<rect width="640" height="360" filter="url(#grain)"/>';
    return i;
  };
})();
