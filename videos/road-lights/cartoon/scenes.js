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

  // ── «لغة الأنوار على الطريق» — new pieces for this episode (real shapes: see ../refs/SOURCES.md) ──
  // Every vehicle is drawn in metres and scaled by s (pixels per metre), so cars, trucks and people keep real sizes:
  //   sedan (Hyundai Elantra HD, the most common family car on Egyptian roads): 4.5 × 1.78 × 1.48 m, wheelbase 2.65 m
  //   microbus (Toyota HiAce H200): 4.84 × 1.88 × 2.28 m · tractor (Mercedes-Benz Actros cab-over) 3.9 m tall,
  //   semi-trailer 13.6 × 2.55 × 4.0 m with a tarp, rear lamp clusters at about 1 m, red/white underride bar.
  var INK = "#141518", NIGHT = "#0b1324";
  function hx(c) { c = c.replace("#", ""); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mixc(a, b, k) { var A = hx(a), B = hx(b); return "#" + A.map(function (v, i) { var x = Math.round(lerp(v, B[i], k)); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function dk(c, k) { return mixc(c, "#000000", k); }
  function lt(c, k) { return mixc(c, "#ffffff", k); }
  function P(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(p[0]) + " " + f(p[1]); }).join(" ") + " Z"; }
  function G2(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + Math.max(0, op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
  // light: a soft glow (screen blend) and a hot core
  function glow(x, y, r, col, op) { if (op <= 0.01) return ""; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#gl-' + col + ')" opacity="' + clamp(op).toFixed(3) + '" style="mix-blend-mode:screen"/>'; }
  function flare(x, y, r, op) {   // high-beam glare: bloom, a horizontal streak and star rays
    if (op <= 0.01) return ""; var s = glow(x, y, r * 2.4, "w", op * 0.75) + glow(x, y, r, "w", op);
    s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * 3.2) + '" ry="' + f(r * 0.09) + '" fill="#fffbe8" opacity="' + (op * 0.7).toFixed(3) + '" filter="url(#soft2)" style="mix-blend-mode:screen"/>';
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 6 + 0.26; s += '<path d="M' + f(x - Math.cos(a) * r * 1.5) + ' ' + f(y - Math.sin(a) * r * 1.5) + ' L' + f(x + Math.cos(a) * r * 1.5) + ' ' + f(y + Math.sin(a) * r * 1.5) + '" stroke="#fffbe8" stroke-width="' + f(Math.max(0.6, r * 0.03)) + '" opacity="' + (op * 0.45).toFixed(3) + '" style="mix-blend-mode:screen"/>'; }
    return s + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.16) + '" fill="#ffffff" opacity="' + clamp(op * 1.2).toFixed(3) + '"/>';
  }
  // timing of lights
  function blink(t, ph) { return ((t * 1.5 + (ph || 0)) % 1) < 0.52; }            // a real indicator: about 90 flashes a minute
  function flashes(u, list, len) { len = len || 0.22; for (var i = 0; i < list.length; i++) if (u >= list[i] && u < list[i] + len) return 1; return 0; }
  function fade(u, a, b) { return clamp((u - a) / (b - a)); }

  // ── the night desert and the road in perspective (camera behind or inside our car, driving on the right) ──
  // world: X metres to the right of our lane's centre, Z metres ahead, camera ch metres high; horizon at y = HZ
  var HZ = 150, FOC = 560, LANE = 3.6;
  function pr(X, Z, ch) { Z = Math.max(Z, 0.5); return [320 + X * FOC / Z, HZ + (ch || 1.5) * FOC / Z, FOC / Z]; }
  function nightSky(t, o) {
    o = o || {}; var s = '<rect x="-400" y="-300" width="1440" height="' + (o.h || HZ + 300) + '" fill="url(#skyN)"/>';
    for (var i = 0; i < 70; i++) { var tw = 0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + hash(i) * 1.8) + i)); s += '<circle cx="' + f(-300 + hash(i) * 1240) + '" cy="' + f(-200 + hash(i + 9) * (HZ + 120)) + '" r="' + f(0.5 + hash(i + 4) * 1.1) + '" fill="#fff" opacity="' + (tw * 0.8).toFixed(2) + '"/>'; }
    if (!o.noMoon) s += '<circle cx="' + (o.mx || 500) + '" cy="' + (o.my || 30) + '" r="40" fill="#dfe6f5" opacity=".14" filter="url(#soft)"/><circle cx="' + (o.mx || 500) + '" cy="' + (o.my || 30) + '" r="13" fill="#eef1f7"/><circle cx="' + ((o.mx || 500) + 5) + '" cy="' + ((o.my || 30) - 3) + '" r="12" fill="#121c33"/>';
    return s;
  }
  function dunes(y, shift) {   // low desert ridges against the sky
    var s = "", cols = ["#1b2235", "#151a28", "#10141e"];
    for (var k = 0; k < 3; k++) { var d = "M-400 " + (y + 4), base = y - 22 + k * 9; for (var x = -400; x <= 1040; x += 20) d += " L" + x + " " + f(base - (Math.sin((x + shift * (k + 1) * 0.3) * 0.011 + k * 2) * 9 + Math.sin((x + shift * (k + 1) * 0.3) * 0.031 + k) * 4) * (1 - k * 0.25)); s += '<path d="' + d + ' L1040 ' + (y + 4) + ' Z" fill="' + cols[k] + '"/>'; }
    return s;
  }
  // o: {ch, speed (m/s), lit: 0..1 our low beam on the road, high: 0..1, oncoming: [Z...] (cars in the other lane drawn by the caller), bright}
  function road3d(t, o) {
    o = o || {}; var ch = o.ch || 1.5, s = nightSky(t, o) + dunes(HZ, t * (o.speed || 25) * 2);
    s += '<rect x="-400" y="' + HZ + '" width="1440" height="600" fill="url(#sandN)"/>';
    for (var i = 0; i < 40; i++) { var z = 6 + hash(i) * 140, X = (hash(i + 3) > 0.5 ? 1 : -1) * (9 + hash(i + 7) * 40), zz = ((z - t * (o.speed || 25)) % 150 + 150) % 150 + 4, p = pr(X, zz, ch); s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(p[2] * 0.6) + '" ry="' + f(p[2] * 0.15) + '" fill="#2a2a2c" opacity=".55"/>'; }
    var L0 = pr(-LANE * 1.5, 1.2, ch), R0 = pr(LANE / 2, 1.2, ch), Lf = pr(-LANE * 1.5, 400, ch), Rf = pr(LANE / 2, 400, ch);
    s += '<path d="' + P([[L0[0] - 600, L0[1] + 200], [Lf[0], Lf[1]], [Rf[0], Rf[1]], [R0[0] + 600, R0[1] + 200]]) + '" fill="url(#asphN)"/>';
    // edge lines (solid) and the centre line (dashed, running toward us)
    [[-LANE * 1.5 + 0.2], [LANE / 2 - 0.2]].forEach(function (e) { var a = pr(e[0], 1.2, ch), b = pr(e[0], 400, ch), a2 = pr(e[0] + 0.15, 1.2, ch), b2 = pr(e[0] + 0.15, 400, ch); s += '<path d="' + P([a, b, b2, a2]) + '" fill="#cfd3d8" opacity=".55"/>'; });
    var off = (t * (o.speed || 25)) % 12;
    for (var zd = 2 - off + 12; zd < 260; zd += 12) { var z0 = Math.max(1.2, zd), z1 = zd + 4.5; if (z1 < 1.3) continue; var a = pr(-LANE / 2 - 0.07, z0, ch), b = pr(-LANE / 2 - 0.07, z1, ch), c = pr(-LANE / 2 + 0.07, z1, ch), d = pr(-LANE / 2 + 0.07, z0, ch); s += '<path d="' + P([a, b, c, d]) + '" fill="#e9ecef" opacity=".8"/>'; }
    // delineator posts with reflectors on both sides (they glint when a beam reaches them)
    var offp = (t * (o.speed || 25)) % 25;
    for (var zp = 25 - offp; zp < 260; zp += 25) { if (zp < 1.5) continue; [[-LANE * 1.5 - 0.8, "#ffffff"], [LANE / 2 + 0.8, "#ffb03a"]].forEach(function (q) { var g = pr(q[0], zp, ch), h = g[2] * 1.0; s += '<rect x="' + f(g[0] - g[2] * 0.05) + '" y="' + f(g[1] - h) + '" width="' + f(Math.max(0.8, g[2] * 0.1)) + '" height="' + f(h) + '" fill="#d9d4c8" opacity=".75"/><rect x="' + f(g[0] - g[2] * 0.05) + '" y="' + f(g[1] - h) + '" width="' + f(Math.max(0.8, g[2] * 0.1)) + '" height="' + f(h * 0.18) + '" fill="' + q[1] + '"/>'; var lit = (o.lit || 0) * (zp < (o.high ? 110 : 45) ? 1 : 0.15); if (lit > 0.1) s += glow(g[0], g[1] - h * 0.9, Math.max(2, g[2] * 0.35), q[1] === "#ffffff" ? "w" : "a", lit * 0.8); }); }
    return s;
  }
  // our own beams on the road ahead (chase or windscreen view): low beam reaches ~45 m, high beam ~110 m
  function beams3d(o, ch) {
    var s = "", hi = o.high || 0, lo = o.lit == null ? 1 : o.lit; if (lo <= 0 && hi <= 0) return "";
    var near = o.near || 3, xl = o.x || 0, far = lerp(45, 120, hi), spread = lerp(0.8, 0.45, hi);
    var a = pr(xl - 0.9, near, ch), b = pr(xl + 0.9, near, ch), c = pr(xl + 2.4 + 2 * spread, far, ch), d = pr(xl - 2.6 - 2 * spread + hi * 1, far, ch);
    s += '<path d="' + P([a, d, c, b]) + '" fill="url(#beamUp)" opacity="' + clamp(lo * 0.75 + hi * 0.35).toFixed(3) + '" style="mix-blend-mode:screen"/>';
    if (hi > 0) { var e = pr(xl, far * 1.4, ch); s += glow(e[0], e[1] - 10, 120 * hi, "w", hi * 0.35); }
    return s;
  }

  // ── cars ───────────────────────────────────────────────
  // sedan from behind, after the Elantra (MD) rear photo: big rear glass, short boot lid with a lip, long tail lamps split
  // across body and lid just under the glass, the plate in the middle of the lid, a deep bumper with small reflectors low at
  // the corners. o: {col, brake, L, R (indicator lit), tail, hazard}
  function carRear(x, y, s, o) {
    o = o || {}; var col = o.col || "#7d8794", g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.022));
    if (o.hazard) { o.L = o.R = o.hazard; }
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.05 * s) + '" ry="' + f(0.1 * s) + '" fill="#000" opacity=".6"/>';
    [-1, 1].forEach(function (sd) { var a = m(sd * 0.86, 0.3), b = m(sd * 0.6, 0); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.04 * s) + '" fill="#0b0b0d"/>'; });
    // lower body + bumper (widest around the lamps, tucking in at the bottom)
    var body = "M" + m(-0.8, 0.16).map(f).join(" ") + " C" + m(-0.9, 0.2).map(f).join(" ") + " " + m(-0.92, 0.45).map(f).join(" ") + " " + m(-0.9, 0.62).map(f).join(" ") + " L" + m(-0.88, 0.94).map(f).join(" ") + " C" + m(-0.8, 1.0).map(f).join(" ") + " " + m(-0.7, 1.02).map(f).join(" ") + " " + m(-0.6, 1.03).map(f).join(" ") + " L" + m(0.6, 1.03).map(f).join(" ") + " C" + m(0.7, 1.02).map(f).join(" ") + " " + m(0.8, 1.0).map(f).join(" ") + " " + m(0.88, 0.94).map(f).join(" ") + " L" + m(0.9, 0.62).map(f).join(" ") + " C" + m(0.92, 0.45).map(f).join(" ") + " " + m(0.9, 0.2).map(f).join(" ") + " " + m(0.8, 0.16).map(f).join(" ") + " Z";
    g += '<path d="' + body + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="M' + m(-0.9, 0.56).map(f).join(" ") + ' C' + m(-0.4, 0.53).map(f).join(" ") + ' ' + m(0.4, 0.53).map(f).join(" ") + ' ' + m(0.9, 0.56).map(f).join(" ") + ' L' + m(0.82, 0.16).map(f).join(" ") + ' L' + m(-0.82, 0.16).map(f).join(" ") + ' Z" fill="' + dk(col, 0.28) + '"/>';
    g += '<path d="M' + m(-0.86, 0.36).map(f).join(" ") + ' C' + m(-0.3, 0.33).map(f).join(" ") + ' ' + m(0.3, 0.33).map(f).join(" ") + ' ' + m(0.86, 0.36).map(f).join(" ") + '" stroke="' + lt(col, 0.2) + '" stroke-width="' + f(s * 0.012) + '" fill="none" opacity=".5"/>';
    // cabin: roof, C-pillars and the big rear glass (with the high brake lamp at its top)
    g += '<path d="M' + m(-0.74, 1.02).map(f).join(" ") + ' C' + m(-0.66, 1.2).map(f).join(" ") + ' ' + m(-0.56, 1.4).map(f).join(" ") + ' ' + m(-0.42, 1.45).map(f).join(" ") + ' L' + m(0.42, 1.45).map(f).join(" ") + ' C' + m(0.56, 1.4).map(f).join(" ") + ' ' + m(0.66, 1.2).map(f).join(" ") + ' ' + m(0.74, 1.02).map(f).join(" ") + ' Z" fill="' + lt(col, 0.06) + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="M' + m(-0.64, 1.08).map(f).join(" ") + ' C' + m(-0.58, 1.22).map(f).join(" ") + ' ' + m(-0.5, 1.37).map(f).join(" ") + ' ' + m(-0.38, 1.4).map(f).join(" ") + ' L' + m(0.38, 1.4).map(f).join(" ") + ' C' + m(0.5, 1.37).map(f).join(" ") + ' ' + m(0.58, 1.22).map(f).join(" ") + ' ' + m(0.64, 1.08).map(f).join(" ") + ' Z" fill="url(#glassN)"/>';
    g += '<path d="' + P([m(-0.36, 1.37), m(-0.12, 1.37), m(-0.44, 1.12), m(-0.56, 1.12)]) + '" fill="#fff" opacity=".07"/>';
    var hb = m(-0.12, 1.42); g += '<rect x="' + f(hb[0]) + '" y="' + f(hb[1]) + '" width="' + f(0.24 * s) + '" height="' + f(0.025 * s) + '" fill="' + (o.brake ? "#ff3b30" : "#4a1414") + '"/>' + (o.brake ? glow(x, hb[1], s * 0.3, "r", 0.9) : "");
    // the boot lid with its lip, the badge and the plate recess
    g += '<path d="M' + m(-0.66, 1.04).map(f).join(" ") + ' L' + m(0.66, 1.04).map(f).join(" ") + '" stroke="' + lt(col, 0.35) + '" stroke-width="' + f(s * 0.02) + '"/>';
    g += '<path d="M' + m(-0.5, 0.58).map(f).join(" ") + ' L' + m(-0.55, 0.84).map(f).join(" ") + ' L' + m(0.55, 0.84).map(f).join(" ") + ' L' + m(0.5, 0.58).map(f).join(" ") + '" stroke="' + dk(col, 0.45) + '" stroke-width="' + f(s * 0.01) + '" fill="none"/>';
    var bd = m(0, 0.9); g += '<ellipse cx="' + f(bd[0]) + '" cy="' + f(bd[1]) + '" rx="' + f(0.07 * s) + '" ry="' + f(0.035 * s) + '" fill="none" stroke="#c9ced4" stroke-width="' + f(Math.max(0.5, s * 0.01)) + '"/>';
    // tail lamps: long wedges from the corner inward, split by the lid gap; the amber indicator is the inner-lower band
    [-1, 1].forEach(function (sd) {
      var on = o.tail === false ? 0 : 1, br = o.brake ? 1 : 0, ind = sd < 0 ? o.L : o.R;
      var lamp = P([m(sd * 0.9, 0.64), m(sd * 0.89, 0.93), m(sd * 0.6, 0.95), m(sd * 0.44, 0.92), m(sd * 0.44, 0.84), m(sd * 0.6, 0.78)]);
      g += '<path d="' + lamp + '" fill="' + (br ? "#ff3b30" : on ? "#b81c1c" : "#4a1212") + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
      g += '<path d="' + P([m(sd * 0.88, 0.7), m(sd * 0.88, 0.78), m(sd * 0.6, 0.83), m(sd * 0.47, 0.86), m(sd * 0.47, 0.84), m(sd * 0.6, 0.79)]) + '" fill="' + (ind ? "#ffb21e" : "#6a3a12") + '"/>';
      g += '<path d="M' + m(sd * 0.55, 0.95).map(f).join(" ") + ' L' + m(sd * 0.55, 0.79).map(f).join(" ") + '" stroke="' + INK + '" stroke-width="' + f(s * 0.01) + '"/>';
      g += '<path d="M' + m(sd * 0.86, 0.9).map(f).join(" ") + ' L' + m(sd * 0.6, 0.92).map(f).join(" ") + '" stroke="#ff9a8a" stroke-width="' + f(s * 0.012) + '" opacity=".6"/>';
      var c = m(sd * 0.72, 0.86); if (on) g += glow(c[0], c[1], s * (br ? 0.75 : 0.4), "r", br ? 1 : 0.75);
      if (ind) { var c2 = m(sd * 0.7, 0.79); g += glow(c2[0], c2[1], s * 0.6, "a", 1); }
      var rf = m(sd * 0.8, 0.22); g += '<rect x="' + f(Math.min(rf[0], rf[0] - sd * 0.16 * s)) + '" y="' + f(rf[1]) + '" width="' + f(0.16 * s) + '" height="' + f(0.03 * s) + '" fill="#8a1c1c"/>';
    });
    // Egyptian private plate: white with the light-blue band «مصر EGYPT» along the top
    var pl = m(-0.21, 0.74); g += '<rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.42 * s) + '" height="' + f(0.15 * s) + '" fill="#e9ecef" stroke="' + INK + '" stroke-width="' + f(Math.max(0.5, s * 0.01)) + '"/><rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.42 * s) + '" height="' + f(0.045 * s) + '" fill="#5aa7d8"/>';
    if (s > 70) g += '<text x="' + f(x) + '" y="' + f(pl[1] + 0.13 * s) + '" text-anchor="middle" style="font:800 ' + f(0.075 * s) + 'px Noto Sans Arabic;fill:#1c1c1c">ط س ق ٤٥٢</text>';
    return g;
  }
  // microbus (Toyota HiAce high roof, the Egyptian «ميكروباص») from behind, after the HiAce rear photo: tall box, big
  // rear window, vertical lamp stacks on the corners (amber over red), the plate low in the middle, coloured stripes
  function busRear(x, y, s, o) {
    o = o || {}; var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.022)), col = "#ecebe6";
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.1 * s) + '" ry="' + f(0.1 * s) + '" fill="#000" opacity=".6"/>';
    [-1, 1].forEach(function (sd) { var a = m(sd * 0.88, 0.34), b = m(sd * 0.6, 0); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.04 * s) + '" fill="#0b0b0d"/>'; });
    g += '<path d="M' + m(-0.94, 0.3).map(f).join(" ") + ' L' + m(-0.95, 2.0).map(f).join(" ") + ' C' + m(-0.94, 2.22).map(f).join(" ") + ' ' + m(-0.8, 2.3).map(f).join(" ") + ' ' + m(-0.6, 2.3).map(f).join(" ") + ' L' + m(0.6, 2.3).map(f).join(" ") + ' C' + m(0.8, 2.3).map(f).join(" ") + ' ' + m(0.94, 2.22).map(f).join(" ") + ' ' + m(0.95, 2.0).map(f).join(" ") + ' L' + m(0.94, 0.3).map(f).join(" ") + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="' + P([m(-0.8, 1.35), m(-0.78, 1.95), m(0.78, 1.95), m(0.8, 1.35)]) + '" fill="url(#glassN)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="' + P([m(-0.95, 0.3), m(-0.95, 0.45), m(0.95, 0.45), m(0.95, 0.3)]) + '" fill="#d3d1ca" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="M' + m(-0.94, 0.62).map(f).join(" ") + ' C' + m(-0.6, 0.85).map(f).join(" ") + ' ' + m(-0.4, 0.62).map(f).join(" ") + ' ' + m(-0.2, 0.7).map(f).join(" ") + '" stroke="#6a3aa8" stroke-width="' + f(s * 0.06) + '" fill="none"/><path d="M' + m(0.94, 0.6).map(f).join(" ") + ' C' + m(0.6, 0.85).map(f).join(" ") + ' ' + m(0.45, 0.6).map(f).join(" ") + ' ' + m(0.3, 0.72).map(f).join(" ") + '" stroke="#c8326a" stroke-width="' + f(s * 0.05) + '" fill="none"/>';
    [-1, 1].forEach(function (sd) {
      var ind = sd < 0 ? o.L : o.R, a = m(sd * 0.94, 1.12), b = m(sd * 0.8, 0.98), c = m(sd * 0.8, 0.72);
      g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(0.14 * s) + '" height="' + f(0.14 * s) + '" fill="' + (ind ? "#ffb21e" : "#8a5a1c") + '" stroke="' + INK + '" stroke-width="' + sw + '"/>';
      g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(b[1]) + '" width="' + f(0.14 * s) + '" height="' + f(c[1] - b[1]) + '" fill="' + (o.brake ? "#ff3b30" : "#b81c1c") + '" stroke="' + INK + '" stroke-width="' + sw + '"/>';
      g += glow(m(sd * 0.87, 0.85)[0], m(0, 0.85)[1], s * 0.4, "r", o.brake ? 1 : 0.7) + (ind ? glow(m(sd * 0.87, 1.05)[0], m(0, 1.05)[1], s * 0.6, "a", 1) : "");
    });
    var pl = m(-0.22, 0.72); g += '<rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.44 * s) + '" height="' + f(0.17 * s) + '" fill="#e9ecef" stroke="' + INK + '" stroke-width="' + sw + '"/><rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.44 * s) + '" height="' + f(0.05 * s) + '" fill="#d0463a"/>';
    return g;
  }
  // sedan from the front (oncoming). o: {col, low (0..1), high (0..1), L, R, hazard, driver: {mood}}
  function carFront(x, y, s, o) {
    o = o || {}; var col = o.col || "#d9dde2", g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; };
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.1 * s) + '" ry="' + f(0.12 * s) + '" fill="#000" opacity=".55"/>';
    g += '<rect x="' + f(x - 0.86 * s) + '" y="' + f(y - 0.34 * s) + '" width="' + f(0.24 * s) + '" height="' + f(0.34 * s) + '" rx="' + f(0.05 * s) + '" fill="#0d0d0f"/><rect x="' + f(x + 0.62 * s) + '" y="' + f(y - 0.34 * s) + '" width="' + f(0.24 * s) + '" height="' + f(0.34 * s) + '" rx="' + f(0.05 * s) + '" fill="#0d0d0f"/>';
    var sw = f(Math.max(0.8, s * 0.025));
    g += '<path d="' + P([m(-0.86, 0.22), m(-0.9, 0.5), m(-0.88, 0.8), m(-0.72, 0.92), m(0.72, 0.92), m(0.88, 0.8), m(0.9, 0.5), m(0.86, 0.22)]) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="' + P([m(-0.86, 0.22), m(-0.88, 0.4), m(0.88, 0.4), m(0.86, 0.22)]) + '" fill="' + dk(col, 0.45) + '"/>';
    g += '<path d="' + P([m(-0.3, 0.44), m(-0.36, 0.62), m(0.36, 0.62), m(0.3, 0.44)]) + '" fill="#1d1f24" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var gi = 0; gi < 3; gi++) g += '<path d="M' + f(m(-0.32, 0.49 + gi * 0.045)[0]) + ' ' + f(m(0, 0.49 + gi * 0.045)[1]) + ' H' + f(m(0.32, 0)[0]) + '" stroke="#3d4148" stroke-width="' + f(s * 0.012) + '"/>';
    // windscreen + roof; the driver shows through the glass
    g += '<path d="' + P([m(-0.72, 0.92), m(-0.56, 1.34), m(-0.46, 1.46), m(0.46, 1.46), m(0.56, 1.34), m(0.72, 0.92)]) + '" fill="' + lt(col, 0.05) + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="' + P([m(-0.66, 0.95), m(-0.53, 1.33), m(0.53, 1.33), m(0.66, 0.95)]) + '" fill="url(#glassN)"/>';
    if (s > 40) { var hc = m(-0.3, 1.14); g += '<ellipse cx="' + f(hc[0]) + '" cy="' + f(hc[1]) + '" rx="' + f(0.1 * s) + '" ry="' + f(0.12 * s) + '" fill="#26272c"/><path d="' + P([m(-0.5, 0.95), m(-0.46, 1.04), m(-0.14, 1.04), m(-0.1, 0.95)]) + '" fill="#26272c"/>'; }
    g += '<path d="' + P([m(-0.44, 1.3), m(-0.2, 1.3), m(-0.5, 1.0)]) + '" fill="#fff" opacity=".07"/>';
    // headlamps (swept-back, as on the Elantra HD) + amber side indicators
    [-1, 1].forEach(function (sd) {
      var lamp = P([m(sd * 0.88, 0.62), m(sd * 0.84, 0.78), m(sd * 0.46, 0.74), m(sd * 0.42, 0.64)]);
      var on = Math.max(o.low == null ? 1 : o.low, o.high || 0);
      g += '<path d="' + lamp + '" fill="' + (on > 0.1 ? "#fff8dc" : "#9aa1aa") + '" stroke="' + INK + '" stroke-width="' + sw + '"/>';
      var ind = sd < 0 ? (o.L || o.hazard) : (o.R || o.hazard), ip = m(sd * 0.82, 0.64);
      g += '<rect x="' + f(ip[0] - 0.05 * s) + '" y="' + f(ip[1] - 0.035 * s) + '" width="' + f(0.1 * s) + '" height="' + f(0.05 * s) + '" fill="' + (ind ? "#ffb21e" : "#8a5a1c") + '"/>';
      if (ind) g += glow(ip[0], ip[1], s * 0.45, "a", 1);
    });
    var lo = o.low == null ? 1 : o.low, hi = o.high || 0;
    [-1, 1].forEach(function (sd) { var c = m(sd * 0.64, 0.7); g += glow(c[0], c[1], s * 0.5, "w", lo * 0.85) + flare(c[0], c[1], Math.min(85, s * (0.6 + 1.6 * hi)), hi); });
    return g;
  }
  // sedan in profile, facing right (Elantra HD: long sloping windscreen, short boot). o: {col, low, high, brake, wheel (phase), driver: person opts or null}
  function carSide(x, y, s, o, t) {
    o = o || {}; var col = o.col || "#7d8794", g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.025));
    var lo = o.low == null ? 1 : o.low, hi = o.high || 0;
    if (lo > 0 || hi > 0) {   // the beam: low dips to the road ~ 5 car lengths ahead, high stays level and goes far
      var hl = m(2.2, 0.68), L = (o.beamLen || 12) * s;
      g += '<path d="M' + f(hl[0]) + ' ' + f(hl[1] - 0.05 * s) + ' L' + f(hl[0] + L * (0.55 + hi * 0.8)) + ' ' + f(hl[1] - 0.7 * s * hi - 0.05 * s) + ' L' + f(hl[0] + L * (0.55 + hi * 0.8)) + ' ' + f(y + 0.02 * s) + ' L' + f(hl[0] + 0.2 * s) + ' ' + f(hl[1] + 0.12 * s) + ' Z" fill="url(#beamR)" opacity="' + clamp(lo * 0.7 + hi * 0.4).toFixed(3) + '" style="mix-blend-mode:screen"/>';
    }
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(2.4 * s) + '" ry="' + f(0.1 * s) + '" fill="#000" opacity=".5"/>';
    var body = "M" + m(-2.25, 0.3).map(f).join(" ") + " L" + m(-2.3, 0.62).map(f).join(" ") + " L" + m(-2.18, 0.86).map(f).join(" ") + " L" + m(-1.75, 0.92).map(f).join(" ") + " C" + m(-1.4, 1.2).map(f).join(" ") + " " + m(-1.1, 1.46).map(f).join(" ") + " " + m(-0.6, 1.47).map(f).join(" ") + " L" + m(0.3, 1.46).map(f).join(" ") + " C" + m(0.7, 1.4).map(f).join(" ") + " " + m(1.1, 1.05).map(f).join(" ") + " " + m(1.35, 0.96).map(f).join(" ") + " L" + m(2.1, 0.84).map(f).join(" ") + " L" + m(2.27, 0.62).map(f).join(" ") + " L" + m(2.25, 0.3).map(f).join(" ") + " Z";
    g += '<path d="' + body + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="M' + m(-2.2, 0.62).map(f).join(" ") + ' L' + m(2.22, 0.66).map(f).join(" ") + ' L' + m(2.25, 0.3).map(f).join(" ") + ' L' + m(-2.25, 0.3).map(f).join(" ") + ' Z" fill="' + dk(col, 0.3) + '" opacity=".8"/>';
    g += '<path d="M' + m(-2.15, 0.74).map(f).join(" ") + ' L' + m(2.15, 0.78).map(f).join(" ") + '" stroke="' + lt(col, 0.3) + '" stroke-width="' + f(s * 0.02) + '" opacity=".6"/>';
    // side windows (dark) with the B-pillar; a driver can show through the front one
    g += '<path d="M' + m(-1.55, 0.98).map(f).join(" ") + ' C' + m(-1.3, 1.22).map(f).join(" ") + ' ' + m(-1.05, 1.38).map(f).join(" ") + ' ' + m(-0.6, 1.38).map(f).join(" ") + ' L' + m(0.25, 1.37).map(f).join(" ") + ' C' + m(0.6, 1.32).map(f).join(" ") + ' ' + m(0.9, 1.08).map(f).join(" ") + ' ' + m(1.12, 0.98).map(f).join(" ") + ' Z" fill="url(#glassN)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    if (o.face) g += o.face(m(0.25, 1.12), s);
    g += '<path d="M' + m(-0.25, 0.98).map(f).join(" ") + ' L' + m(-0.2, 1.38).map(f).join(" ") + '" stroke="' + INK + '" stroke-width="' + f(s * 0.07) + '"/>';
    g += '<path d="M' + m(-1.0, 0.95).map(f).join(" ") + ' L' + m(-1.0, 0.35).map(f).join(" ") + ' M' + m(0.5, 0.95).map(f).join(" ") + ' L' + m(0.5, 0.35).map(f).join(" ") + '" stroke="' + dk(col, 0.45) + '" stroke-width="' + f(s * 0.015) + '"/>';
    // lamps: head lamp at the front corner, tail lamp at the back
    var hp = m(2.12, 0.7), tp = m(-2.22, 0.74);
    g += '<path d="M' + m(1.95, 0.8).map(f).join(" ") + ' L' + m(2.2, 0.78).map(f).join(" ") + ' L' + m(2.25, 0.64).map(f).join(" ") + ' L' + m(2.0, 0.68).map(f).join(" ") + ' Z" fill="#fff8dc" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="M' + m(-2.28, 0.84).map(f).join(" ") + ' L' + m(-2.0, 0.86).map(f).join(" ") + ' L' + m(-2.02, 0.7).map(f).join(" ") + ' L' + m(-2.29, 0.68).map(f).join(" ") + ' Z" fill="' + (o.brake ? "#ff3b30" : "#c01d1d") + '" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += glow(tp[0], tp[1], s * (o.brake ? 0.6 : 0.3), "r", o.brake ? 1 : 0.6) + glow(hp[0], hp[1], s * 0.5, "w", lo * 0.8) + flare(hp[0] + 0.1 * s, hp[1], s * (0.5 + hi), hi * 0.8);
    if (o.hazard) { var ap = m(1.6, 0.74), bp = m(-1.9, 0.76); g += glow(ap[0], ap[1], s * 0.4, "a", 1) + glow(bp[0], bp[1], s * 0.4, "a", 1); }
    // wheels with turning spokes
    [-1.32, 1.33].forEach(function (wx) { var c = m(wx, 0.31), r = 0.31 * s, ph = o.wheel || 0; g += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r * 1.12) + '" fill="#0d0d0f"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r) + '" fill="#18191c"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r * 0.6) + '" fill="#8d939b"/>'; for (var k = 0; k < 5; k++) { var a = ph + k * 1.2566; g += '<path d="M' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(c[0] + Math.cos(a) * r * 0.56) + ' ' + f(c[1] + Math.sin(a) * r * 0.56) + '" stroke="#4b5056" stroke-width="' + f(r * 0.14) + '"/>'; } g += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r * 0.14) + '" fill="#3a3d42"/>'; });
    return g;
  }
  // microbus (Toyota HiAce high roof) from the front: flat face, raked windscreen, rectangular lamps either side of a
  // slatted grille, black bumper, a red band on the roof edge as Egyptian microbuses carry. o: {low, high}
  function busFront(x, y, s, o) {
    o = o || {}; var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.022)), col = "#ecebe6";
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.1 * s) + '" ry="' + f(0.1 * s) + '" fill="#000" opacity=".6"/>';
    [-1, 1].forEach(function (sd) { var a = m(sd * 0.88, 0.34), b = m(sd * 0.6, 0); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.04 * s) + '" fill="#0b0b0d"/>'; });
    g += '<path d="M' + m(-0.94, 0.3).map(f).join(" ") + ' L' + m(-0.95, 1.2).map(f).join(" ") + ' L' + m(-0.88, 2.05).map(f).join(" ") + ' C' + m(-0.84, 2.26).map(f).join(" ") + ' ' + m(-0.7, 2.3).map(f).join(" ") + ' ' + m(-0.55, 2.3).map(f).join(" ") + ' L' + m(0.55, 2.3).map(f).join(" ") + ' C' + m(0.7, 2.3).map(f).join(" ") + ' ' + m(0.84, 2.26).map(f).join(" ") + ' ' + m(0.88, 2.05).map(f).join(" ") + ' L' + m(0.95, 1.2).map(f).join(" ") + ' L' + m(0.94, 0.3).map(f).join(" ") + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="' + P([m(-0.86, 2.08), m(-0.84, 2.18), m(0.84, 2.18), m(0.86, 2.08)]) + '" fill="#c8323a"/>';
    g += '<path d="' + P([m(-0.86, 1.18), m(-0.78, 1.98), m(0.78, 1.98), m(0.86, 1.18)]) + '" fill="url(#glassN)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="M' + m(-0.3, 1.22).map(f).join(" ") + ' L' + m(-0.02, 1.26).map(f).join(" ") + ' M' + m(0.05, 1.22).map(f).join(" ") + ' L' + m(0.36, 1.26).map(f).join(" ") + '" stroke="#111" stroke-width="' + f(s * 0.025) + '" stroke-linecap="round"/>';
    g += '<rect x="' + f(x - 0.42 * s) + '" y="' + f(y - 1.0 * s) + '" width="' + f(0.84 * s) + '" height="' + f(0.22 * s) + '" fill="#2a2c30" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var k = 1; k < 4; k++) g += '<path d="M' + f(x - 0.4 * s) + ' ' + f(y - (1.0 - k * 0.055) * s) + ' H' + f(x + 0.4 * s) + '" stroke="#55585e" stroke-width="' + f(s * 0.012) + '"/>';
    g += '<path d="' + P([m(-0.95, 0.3), m(-0.95, 0.56), m(0.95, 0.56), m(0.95, 0.3)]) + '" fill="#3a3c40" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    var lo = o.low == null ? 1 : o.low, hi = o.high || 0;
    [-1, 1].forEach(function (sd) { var a = m(sd * 0.9, 1.02), b = m(sd * 0.48, 0.78); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.02 * s) + '" fill="#fff8dc" stroke="' + INK + '" stroke-width="' + sw + '"/><rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(b[1] + 0.02 * s) + '" width="' + f(0.14 * s) + '" height="' + f(0.08 * s) + '" fill="#e0a030"/>'; var c = m(sd * 0.69, 0.9); g += glow(c[0], c[1], s * 0.55, "w", lo * 0.85) + flare(c[0], c[1], Math.min(140, s * (0.5 + 1.2 * hi)), hi); });
    return g;
  }
  // the Actros tractor from the front (for the mirror): flat cab face, wide windscreen with a sun visor, slatted grille, lamps in the bumper corners
  function truckFront(x, y, s, o) {
    o = o || {}; var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.022)), col = "#e9e6df";
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.4 * s) + '" ry="' + f(0.1 * s) + '" fill="#000" opacity=".6"/>';
    [-1, 1].forEach(function (sd) { var a = m(sd * 1.2, 0.55), b = m(sd * 0.85, 0); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.05 * s) + '" fill="#0b0b0d"/>'; });
    g += '<path d="M' + m(-1.25, 0.7).map(f).join(" ") + ' L' + m(-1.25, 3.7).map(f).join(" ") + ' C' + m(-1.22, 3.9).map(f).join(" ") + ' ' + m(-1.0, 3.92).map(f).join(" ") + ' ' + m(-0.8, 3.92).map(f).join(" ") + ' L' + m(0.8, 3.92).map(f).join(" ") + ' C' + m(1.0, 3.92).map(f).join(" ") + ' ' + m(1.22, 3.9).map(f).join(" ") + ' ' + m(1.25, 3.7).map(f).join(" ") + ' L' + m(1.25, 0.7).map(f).join(" ") + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="' + P([m(-1.15, 2.2), m(-1.12, 3.1), m(1.12, 3.1), m(1.15, 2.2)]) + '" fill="url(#glassN)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="' + P([m(-1.2, 3.1), m(-1.22, 3.3), m(1.22, 3.3), m(1.2, 3.1)]) + '" fill="#2b2d31"/>';
    g += '<path d="' + P([m(-0.75, 1.25), m(-0.8, 2.05), m(0.8, 2.05), m(0.75, 1.25)]) + '" fill="#3a3d42" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var k = 1; k < 6; k++) g += '<path d="M' + f(x - 0.76 * s) + ' ' + f(y - (1.25 + k * 0.13) * s) + ' H' + f(x + 0.76 * s) + '" stroke="#8a8f96" stroke-width="' + f(s * 0.03) + '"/>';
    g += '<circle cx="' + f(x) + '" cy="' + f(y - 1.65 * s) + '" r="' + f(0.13 * s) + '" fill="none" stroke="#d9dde2" stroke-width="' + f(s * 0.03) + '"/>';
    g += '<path d="' + P([m(-1.25, 0.6), m(-1.25, 1.15), m(1.25, 1.15), m(1.25, 0.6)]) + '" fill="#4a4d52" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    var lo = o.low == null ? 1 : o.low, hi = o.high || 0;
    [-1, 1].forEach(function (sd) { var a = m(sd * 1.18, 1.08), b = m(sd * 0.78, 0.82); g += '<rect x="' + f(Math.min(a[0], b[0])) + '" y="' + f(a[1]) + '" width="' + f(Math.abs(a[0] - b[0])) + '" height="' + f(b[1] - a[1]) + '" rx="' + f(0.03 * s) + '" fill="#fff8dc" stroke="' + INK + '" stroke-width="' + sw + '"/>'; var c = m(sd * 0.98, 0.95); g += glow(c[0], c[1], s * 0.6, "w", lo * 0.85) + flare(c[0], c[1], Math.min(140, s * (0.5 + 1.2 * hi)), hi); });
    return g;
  }
  // ── the truck: Mercedes-Benz Actros tractor + a tarp-covered semi-trailer ──
  // rear view of the trailer. o: {L, R (indicator lit), tail, hazard}
  function truckRear(x, y, s, o) {
    o = o || {}; var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.025));
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.6 * s) + '" ry="' + f(0.14 * s) + '" fill="#000" opacity=".6"/>';
    [-1, 1].forEach(function (sd) { g += '<rect x="' + f(x + (sd < 0 ? -1.22 : 0.62) * s) + '" y="' + f(y - 1.05 * s) + '" width="' + f(0.6 * s) + '" height="' + f(1.05 * s) + '" rx="' + f(0.06 * s) + '" fill="#0d0d0f"/>'; });
    // mud flaps
    [-1, 1].forEach(function (sd) { g += '<rect x="' + f(x + (sd < 0 ? -1.2 : 0.66) * s) + '" y="' + f(y - 0.72 * s) + '" width="' + f(0.54 * s) + '" height="' + f(0.6 * s) + '" fill="#1d1e21" stroke="' + INK + '" stroke-width="' + sw + '"/>'; });
    // the box: steel frame, rear doors, then the green tarp over the top as on Egyptian trailers
    g += '<rect x="' + f(x - 1.27 * s) + '" y="' + f(y - 1.35 * s) + '" width="' + f(2.54 * s) + '" height="' + f(0.22 * s) + '" fill="#2b2d31" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="' + P([m(-1.27, 1.35), m(-1.27, 2.7), m(1.27, 2.7), m(1.27, 1.35)]) + '" fill="#8d6a3e" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var k = 1; k < 6; k++) g += '<path d="M' + f(m(-1.27, 1.35 + k * 0.225)[0]) + ' ' + f(m(0, 1.35 + k * 0.225)[1]) + ' H' + f(m(1.27, 0)[0]) + '" stroke="#6a4e2c" stroke-width="' + f(s * 0.02) + '"/>';
    g += '<path d="M' + f(x) + ' ' + f(y - 1.35 * s) + ' V' + f(y - 2.7 * s) + '" stroke="' + INK + '" stroke-width="' + f(s * 0.03) + '"/>';
    [-0.65, -0.3, 0.3, 0.65].forEach(function (bx) { g += '<path d="M' + f(x + bx * s) + ' ' + f(y - 1.38 * s) + ' V' + f(y - 2.66 * s) + '" stroke="#b9bfc6" stroke-width="' + f(s * 0.035) + '"/>'; });
    g += '<path d="M' + f(x - 1.3 * s) + ' ' + f(y - 2.7 * s) + ' C' + f(x - 1.3 * s) + ' ' + f(y - 3.9 * s) + ' ' + f(x + 1.3 * s) + ' ' + f(y - 3.9 * s) + ' ' + f(x + 1.3 * s) + ' ' + f(y - 2.7 * s) + ' Z" fill="#2f5a3e" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<path d="' + P([m(-1.3, 2.7), m(-1.32, 3.55), m(1.32, 3.55), m(1.3, 2.7)]) + '" fill="#356646" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var r = 0; r < 4; r++) g += '<path d="M' + f(x + (-1.0 + r * 0.66) * s) + ' ' + f(y - 2.7 * s) + ' L' + f(x + (-0.75 + r * 0.5) * s) + ' ' + f(y - 3.6 * s) + '" stroke="#d9c79a" stroke-width="' + f(s * 0.02) + '" opacity=".7"/>';
    // red/white contour tape and the underride bar
    g += '<rect x="' + f(x - 1.27 * s) + '" y="' + f(y - 1.4 * s) + '" width="' + f(2.54 * s) + '" height="' + f(0.05 * s) + '" fill="url(#tape)"/>';
    g += '<rect x="' + f(x - 1.15 * s) + '" y="' + f(y - 0.62 * s) + '" width="' + f(2.3 * s) + '" height="' + f(0.14 * s) + '" fill="url(#tape)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    // lamp clusters at about 1 m: amber indicator (outer), red tail/stop, white reverse
    [-1, 1].forEach(function (sd) {
      var ind = sd < 0 ? (o.L || o.hazard) : (o.R || o.hazard), x0 = sd < 0 ? -1.22 : 0.62;
      g += '<rect x="' + f(x + x0 * s) + '" y="' + f(y - 1.1 * s) + '" width="' + f(0.6 * s) + '" height="' + f(0.2 * s) + '" rx="' + f(0.03 * s) + '" fill="#1d1e21" stroke="' + INK + '" stroke-width="' + sw + '"/>';
      var cells = sd < 0 ? ["a", "r", "w"] : ["w", "r", "a"];
      cells.forEach(function (c, i) {
        var cx = x + (x0 + 0.1 + i * 0.2) * s, cy = y - 1.0 * s, lit = c === "a" ? ind : c === "r" ? (o.tail !== false) : false;
        g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(0.075 * s) + '" fill="' + (c === "a" ? (lit ? "#ffb21e" : "#7a4a14") : c === "r" ? (lit ? "#e0302a" : "#5a1414") : "#cfd3d8") + '"/>';
        if (lit) g += glow(cx, cy, s * (c === "a" ? 0.7 : 0.3), c, c === "a" ? 1 : 0.7);
      });
    });
    var pl = m(-0.26, 0.86); g += '<rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.52 * s) + '" height="' + f(0.22 * s) + '" fill="#e9ecef" stroke="' + INK + '" stroke-width="' + sw + '"/><rect x="' + f(pl[0]) + '" y="' + f(pl[1]) + '" width="' + f(0.52 * s) + '" height="' + f(0.06 * s) + '" fill="#e0b13a"/>';
    return g;
  }
  // side view, facing right: tractor at the front, trailer behind. o: {L, R, wheel, driver(face fn), low}
  function truckSide(x, y, s, o, t) {
    o = o || {}; var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, sw = f(Math.max(0.8, s * 0.03));
    var lo = o.low == null ? 1 : o.low;
    if (lo > 0) { var hl = m(8.1, 0.75), L = (o.beamLen || 12) * s; g += '<path d="M' + f(hl[0]) + ' ' + f(hl[1]) + ' L' + f(hl[0] + L) + ' ' + f(hl[1] + 0.1 * s) + ' L' + f(hl[0] + L) + ' ' + f(y) + ' L' + f(hl[0] + 0.3 * s) + ' ' + f(hl[1] + 0.2 * s) + ' Z" fill="url(#beamR)" opacity="' + (lo * 0.7).toFixed(3) + '" style="mix-blend-mode:screen"/>'; }
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(8.4 * s) + '" ry="' + f(0.12 * s) + '" fill="#000" opacity=".55"/>';
    // trailer: chassis, tarp-covered load from x -8 to +5.6
    g += '<rect x="' + f(m(-8, 0)[0]) + '" y="' + f(y - 1.4 * s) + '" width="' + f(13.6 * s) + '" height="' + f(0.24 * s) + '" fill="#2b2d31" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    g += '<rect x="' + f(m(-8, 0)[0]) + '" y="' + f(y - 2.7 * s) + '" width="' + f(13.6 * s) + '" height="' + f(1.3 * s) + '" fill="#8d6a3e" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var k = 1; k < 12; k++) g += '<path d="M' + f(m(-8 + k * 1.13, 0)[0]) + ' ' + f(y - 2.7 * s) + ' V' + f(y - 1.4 * s) + '" stroke="#6a4e2c" stroke-width="' + f(s * 0.04) + '"/>';
    g += '<path d="M' + m(-8.05, 2.7).map(f).join(" ") + ' L' + m(-8.05, 3.5).map(f).join(" ") + ' C' + m(-7.8, 4.0).map(f).join(" ") + ' ' + m(5.3, 4.0).map(f).join(" ") + ' ' + m(5.65, 3.5).map(f).join(" ") + ' L' + m(5.65, 2.7).map(f).join(" ") + ' Z" fill="#356646" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    for (var r = 0; r < 10; r++) g += '<path d="M' + f(m(-7.4 + r * 1.4, 0)[0]) + ' ' + f(y - 3.85 * s) + ' L' + f(m(-7.2 + r * 1.4, 0)[0]) + ' ' + f(y - 2.7 * s) + '" stroke="#d9c79a" stroke-width="' + f(s * 0.035) + '" opacity=".7"/>';
    g += '<rect x="' + f(m(-8, 0)[0]) + '" y="' + f(y - 1.2 * s) + '" width="' + f(13.6 * s) + '" height="' + f(0.06 * s) + '" fill="url(#tape)"/>';
    // tractor (cab-over, flat front) from x 5.8 to 8.2
    g += '<rect x="' + f(m(4.6, 0)[0]) + '" y="' + f(y - 1.25 * s) + '" width="' + f(3.6 * s) + '" height="' + f(0.3 * s) + '" fill="#2b2d31"/>';
    var cab = P([m(5.9, 1.0), m(5.9, 3.75), m(6.1, 3.92), m(7.95, 3.92), m(8.15, 3.6), m(8.2, 1.0)]);
    g += '<path d="' + cab + '" fill="#e9e6df" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += '<path d="' + P([m(7.1, 2.25), m(7.1, 3.3), m(8.08, 3.3), m(8.12, 2.25)]) + '" fill="url(#glassN)" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    if (o.face) g += o.face(m(7.55, 2.8), s);
    g += '<path d="M' + m(6.2, 1.3).map(f).join(" ") + ' L' + m(6.2, 3.5).map(f).join(" ") + ' M' + m(7.0, 1.3).map(f).join(" ") + ' L' + m(7.0, 2.1).map(f).join(" ") + '" stroke="#b9b5ac" stroke-width="' + f(s * 0.03) + '"/>';
    g += '<path d="' + P([m(8.0, 1.0), m(8.0, 1.6), m(8.24, 1.6), m(8.24, 1.0)]) + '" fill="#3a3d42"/>';
    g += '<rect x="' + f(m(8.12, 0)[0]) + '" y="' + f(y - 0.85 * s) + '" width="' + f(0.14 * s) + '" height="' + f(0.22 * s) + '" fill="#fff8dc"/>' + glow(m(8.2, 0)[0], y - 0.75 * s, s * 0.5, "w", lo * 0.8);
    // side indicator repeater on the cab and the rear lamp at the back of the trailer
    var ind = o.L || o.R; if (ind) g += glow(m(6.0, 0)[0], y - 1.2 * s, s * 0.45, "a", 1) + glow(m(-8.0, 0)[0], y - 1.0 * s, s * 0.6, "a", 1);
    g += '<rect x="' + f(m(-8.1, 0)[0]) + '" y="' + f(y - 1.1 * s) + '" width="' + f(0.14 * s) + '" height="' + f(0.2 * s) + '" fill="#e0302a"/>' + glow(m(-8.05, 0)[0], y - 1.0 * s, s * 0.3, "r", 0.6);
    // wheels: tractor front + drive axle, trailer tri-axle
    [7.3, 4.9, -4.6, -5.95, -7.3].forEach(function (wx) { var c = m(wx, 0.52), rr = 0.52 * s, ph = o.wheel || 0; g += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(rr) + '" fill="#121316"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(rr * 0.55) + '" fill="#6a7078"/>'; for (var q = 0; q < 6; q++) { var a = ph + q * 1.047; g += '<circle cx="' + f(c[0] + Math.cos(a) * rr * 0.34) + '" cy="' + f(c[1] + Math.sin(a) * rr * 0.34) + '" r="' + f(rr * 0.06) + '" fill="#2b2d31"/>'; } });
    return g;
  }
  // the camel standing in the road (side view, from photos of dromedaries): long legs, one hump, a long neck curving up
  function camel(x, y, s, t, lit) {
    var g = "", m = function (X, Y) { return [x + X * s, y - Y * s]; }, col = mixc("#4a3a28", "#c79a62", lit), d = dk(col, 0.3), sw = f(Math.max(0.8, s * 0.03));
    var leg = function (x0, ph) { var k = Math.sin(t * 1.2 + ph) * 0.03; return '<path d="M' + m(x0, 1.15).map(f).join(" ") + ' L' + m(x0 + k, 0.62).map(f).join(" ") + ' L' + m(x0 - 0.02, 0.05).map(f).join(" ") + '" stroke="' + d + '" stroke-width="' + f(s * 0.13) + '" stroke-linecap="round" fill="none"/>'; };
    g += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1.0 * s) + '" ry="' + f(0.08 * s) + '" fill="#000" opacity=".45"/>';
    g += leg(-0.55, 0) + leg(0.55, 1);
    var hb = Math.sin(t * 0.9) * 0.02;
    g += '<path d="M' + m(-0.85, 1.25).map(f).join(" ") + ' C' + m(-0.9, 1.75).map(f).join(" ") + ' ' + m(-0.3, 2.25 + hb).map(f).join(" ") + ' ' + m(0.05, 2.15 + hb).map(f).join(" ") + ' C' + m(0.45, 2.1).map(f).join(" ") + ' ' + m(0.75, 1.75).map(f).join(" ") + ' ' + m(0.85, 1.55).map(f).join(" ") + ' C' + m(1.15, 1.7).map(f).join(" ") + ' ' + m(1.3, 2.0).map(f).join(" ") + ' ' + m(1.42, 2.15).map(f).join(" ") + ' L' + m(1.72, 2.05).map(f).join(" ") + ' L' + m(1.68, 1.92).map(f).join(" ") + ' L' + m(1.45, 1.9).map(f).join(" ") + ' C' + m(1.3, 1.6).map(f).join(" ") + ' ' + m(1.0, 1.2).map(f).join(" ") + ' ' + m(0.7, 1.08).map(f).join(" ") + ' L' + m(-0.7, 1.08).map(f).join(" ") + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    g += leg(-0.45, 2) + leg(0.65, 3);
    var e = m(1.55, 2.02); g += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(s * 0.035) + '" fill="#111"/>' + glow(e[0], e[1], s * 0.08, "w", lit * 0.9);
    g += '<path d="M' + m(1.42, 2.15).map(f).join(" ") + ' l' + f(-0.05 * s) + ' ' + f(-0.1 * s) + '" stroke="' + INK + '" stroke-width="' + sw + '"/><path d="M' + m(-0.85, 1.4).map(f).join(" ") + ' q' + f(-0.12 * s) + ' ' + f(0.3 * s) + ' ' + f(-0.06 * s) + ' ' + f(0.55 * s) + '" stroke="' + d + '" stroke-width="' + f(s * 0.04) + '" fill="none"/>';
    return g;
  }
  function cone(x, y, s) { var m = function (X, Y) { return [x + X * s, y - Y * s]; }; return '<path d="' + P([m(-0.2, 0), m(-0.06, 0.7), m(0.06, 0.7), m(0.2, 0)]) + '" fill="#e8642a" stroke="' + INK + '" stroke-width="' + f(Math.max(0.6, s * 0.02)) + '"/><path d="' + P([m(-0.15, 0.22), m(-0.11, 0.36), m(0.11, 0.36), m(0.15, 0.22)]) + '" fill="#f1f1ec"/><rect x="' + f(x - 0.26 * s) + '" y="' + f(y - 0.04 * s) + '" width="' + f(0.52 * s) + '" height="' + f(0.05 * s) + '" fill="#2b2d31"/>'; }
  function warnTri(x, y, s) { return '<path d="' + P([[x - 0.25 * s, y], [x, y - 0.45 * s], [x + 0.25 * s, y]]) + '" fill="none" stroke="#e0302a" stroke-width="' + f(s * 0.07) + '" stroke-linejoin="round"/>' + glow(x, y - 0.18 * s, s * 0.4, "r", 0.6); }

  // ── people (the shared person kit) ─────────────────────
  var DRIVER = { top: "shirt", feet: "shoes", colors: { shirt: "#5e7ea0", shirtD: "#45627f", pants: "#2f3440", pantsD: "#23272f" } };
  var DRIVER2 = { top: "tshirt", feet: "shoes", colors: { shirt: "#b2564a", shirtD: "#8c3f35", pants: "#39404a", pantsD: "#2a2f37", hair: "#1e1915" } };
  // the driver behind the wheel, seen from the front through the windscreen (close-up). o: {mood, glare 0..1, shade (hand over the eyes), point (at himself), look, outfit}
  function moodFace(mood, t) {
    var F = { n: { eyes: 1, brows: "neutral", mouth: "neutral" }, happy: { eyes: 1, brows: "raised", mouth: "smile" }, grin: { eyes: 1, brows: "raised", mouth: "grin" }, shock: { eyes: 1.25, brows: "raised", mouth: "o" },
      worry: { eyes: 0.9, brows: "worried", mouth: "frown" }, squint: { eyes: 0.12, brows: "angry", mouth: "frown" }, curious: { eyes: 1, brows: "raised", mouth: "neutral" }, think: { eyes: 0.9, brows: "worried", mouth: "neutral" } }[mood || "n"];
    var fc = Object.assign({}, F); if (fc.eyes > 0.3 && (t * 1000) % 3400 < 120) fc.eyes = 0.05; return fc;
  }
  function driverIn(t, cx, cy, sc, o) {   // a person seated, chest up, hands on a wheel at (cx, cy + 70*sc)
    o = o || {}; var hipY = cy + 150 * sc, wy = cy + 62 * sc, arms;
    var head = { tilt: 2 * Math.sin(t * 0.9) + (o.tilt || 0), turn: o.turn || 0, nod: 0 };
    var hx0 = cx, hy0 = cy - 30 * sc;
    if (o.shade) arms = [{ to: [cx - 46 * sc, wy], hand: "fist", bend: 1 }, { to: [hx0 + 6 * sc, hy0 - 6 * sc], bend: -1, hand: "flat", front: true, rot: 178, palm: false }];
    else if (o.point) arms = [{ to: [cx - 46 * sc, wy], hand: "fist", bend: 1 }, { to: [cx + 4 * sc, cy + 40 * sc], bend: -1, hand: "point", front: true, rot: 200 }];
    else if (o.wave) arms = [{ to: [cx - 46 * sc, wy], hand: "fist", bend: 1 }, { to: [cx + 70 * sc, cy - 40 * sc + Math.sin(t * 9) * 6 * sc], straight: false, bend: -1, hand: "open", front: true, palm: true }];
    else arms = [{ to: [cx - 46 * sc, wy], hand: "fist", bend: 1 }, { to: [cx + 46 * sc, wy], hand: "fist", bend: -1 }];
    var p = PERSON.front({ x: cx, y: hipY, s: sc, legs: "sit", breath: (Math.sin(t * 1.7) + 1) / 2, head: head, face: Object.assign(moodFace(o.mood, t), o.look ? { look: o.look } : {}), arms: arms, outfit: o.outfit || DRIVER });
    return p.svg;
  }
  function wheel(cx, cy, sc, t) { var r = 58 * sc, a = Math.sin(t * 0.7) * 0.05; return '<g transform="rotate(' + f(a * 57) + ' ' + f(cx) + ' ' + f(cy) + ')"><ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(r) + '" ry="' + f(r * 0.42) + '" fill="none" stroke="#1a1b1e" stroke-width="' + f(9 * sc) + '"/><path d="M' + f(cx - r) + ' ' + f(cy) + ' L' + f(cx + r) + ' ' + f(cy) + ' M' + f(cx) + ' ' + f(cy) + ' L' + f(cx) + ' ' + f(cy + r * 0.42) + '" stroke="#1a1b1e" stroke-width="' + f(6 * sc) + '"/><ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(16 * sc) + '" ry="' + f(8 * sc) + '" fill="#2b2d31"/></g>'; }
  // close-up from outside the front of a car: bonnet at the bottom, the windscreen, the driver behind the wheel. o: {col, mood, glare, shade, point, dash (cluster glow), outfit, hazard, low}
  var CLIPQ = 0;
  function cabin(t, o) {
    o = o || {}; var col = o.col || "#7d8794", s = "", id = "cab" + (++CLIPQ), bob = Math.sin(t * 2.3) * 1.5;
    s += '<g transform="translate(0 ' + f(bob) + ')">';
    // car body around the glass
    s += '<path d="M-20 400 L-20 120 C40 70 600 70 660 120 L660 400 Z" fill="' + dk(col, 0.25) + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<clipPath id="' + id + '"><path d="M70 300 L150 82 C260 66 380 66 490 82 L570 300 Z"/></clipPath>';
    s += '<g clip-path="url(#' + id + ')"><rect x="0" y="40" width="640" height="300" fill="#141a26"/>';
    s += '<path d="M90 200 C200 170 440 170 550 200 L560 300 L80 300 Z" fill="#20242c"/>';   // seats and the back of the cabin
    s += '<rect x="170" y="70" width="100" height="240" rx="30" fill="#24272e"/>';
    s += driverIn(t, 300, 188, 0.92, o);
    s += wheel(300, 262, 1.0, t);
    s += '<rect x="60" y="270" width="520" height="60" fill="#1b1d22"/>';   // dashboard top
    s += glow(300, 300, 120, "b", 0.35);   // the cluster lights the face from below
    if (o.glare) s += '<rect x="0" y="40" width="640" height="300" fill="#fffbe8" opacity="' + (o.glare * 0.42).toFixed(3) + '" style="mix-blend-mode:screen"/>';
    s += '<path d="M150 82 C260 66 380 66 490 82 L470 150 C380 120 260 120 170 150 Z" fill="#fff" opacity=".05"/>';
    var sw0 = (t * 0.55) % 1; s += '<path d="M' + f(lerp(-120, 760, sw0)) + ' 40 l60 0 l-110 300 l-60 0 Z" fill="#ffe9b8" opacity=".10" filter="url(#soft)"/>';   // passing road lights sweep over the glass
    s += glow(lerp(700, -60, (t * 0.8) % 1), 120, 40, "a", 0.25) + '</g>';
    s += '<path d="M70 300 L150 82 C260 66 380 66 490 82 L570 300" fill="none" stroke="' + INK + '" stroke-width="7"/>';
    s += '<path d="M150 82 L70 300 M490 82 L570 300" stroke="' + dk(col, 0.5) + '" stroke-width="14"/>';
    // bonnet with a highlight line, wipers, the lamps at the corners
    s += '<path d="M-20 300 C100 292 540 292 660 300 L660 400 L-20 400 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M120 330 C260 318 380 318 520 330" stroke="' + lt(col, 0.35) + '" stroke-width="3" fill="none" opacity=".6"/>';
    s += '<path d="M170 300 L310 290 M350 300 L490 290" stroke="#111" stroke-width="5" stroke-linecap="round"/>';
    s += '</g>';
    if (o.glare) s += flare(470, 110, 40 + 50 * o.glare, o.glare);
    return s;
  }
  // the instrument cluster and the light stalk, close up. o: {low: 0..1, high, L, R, hazard, hand (0..1 twist), speed (km/h)}
  function cluster(t, o) {
    o = o || {}; var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#0d0f13"/>';
    s += '<path d="M40 60 C120 20 520 20 600 60 L620 320 L20 320 Z" fill="#17191e" stroke="#000" stroke-width="3"/>';
    function dial(cx, cy, r, v, lab, max) {
      var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#0a0b0e" stroke="#3a3d42" stroke-width="4"/>';
      for (var k = 0; k <= 12; k++) { var a = (-225 + k * 22.5) * Math.PI / 180; g += '<path d="M' + f(cx + Math.cos(a) * r * 0.82) + ' ' + f(cy + Math.sin(a) * r * 0.82) + ' L' + f(cx + Math.cos(a) * r * 0.94) + ' ' + f(cy + Math.sin(a) * r * 0.94) + '" stroke="#e9f2ff" stroke-width="' + (k % 2 ? 1.5 : 3) + '"/>'; if (k % 2 === 0 && max) g += '<text x="' + f(cx + Math.cos(a) * r * 0.66) + '" y="' + f(cy + Math.sin(a) * r * 0.66 + 5) + '" text-anchor="middle" style="font:700 13px Noto Sans;fill:#cfe0f5">' + Math.round(k / 12 * max) + '</text>'; }
      var a1 = (-225 + 270 * clamp(v)) * Math.PI / 180;
      g += '<path d="M' + cx + ' ' + cy + ' L' + f(cx + Math.cos(a1) * r * 0.86) + ' ' + f(cy + Math.sin(a1) * r * 0.86) + '" stroke="#ff4d2e" stroke-width="4" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#2b2d31"/>';
      return g + '<text x="' + cx + '" y="' + (cy + r * 0.5) + '" text-anchor="middle" style="font:700 12px Noto Sans;fill:#8fa7c4">' + lab + '</text>' + glow(cx, cy, r * 1.2, "b", 0.25);
    }
    s += dial(190, 170, 95, (o.speed || 100) / 220 + Math.sin(t * 3) * 0.004, "km/h", 220) + dial(450, 170, 95, 0.32 + Math.sin(t * 2) * 0.01, "x1000 rpm", 8);
    // tell-tales: indicator arrows (green), low beam (green), high beam (blue)
    function icon(x, y, kind, on, colr) {
      var c = on ? colr : "#26292f", g = "";
      if (kind === "low") g = '<path d="M' + (x + 2) + ' ' + (y - 11) + ' C' + (x - 12) + ' ' + (y - 11) + ' ' + (x - 12) + ' ' + (y + 11) + ' ' + (x + 2) + ' ' + (y + 11) + ' Z" fill="' + c + '"/>' + [-8, -2, 4, 10].map(function (d) { return '<path d="M' + (x + 6) + ' ' + (y + d - 2) + ' L' + (x + 20) + ' ' + (y + d + 3) + '" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>'; }).join("");
      if (kind === "high") g = '<path d="M' + (x + 2) + ' ' + (y - 11) + ' C' + (x - 12) + ' ' + (y - 11) + ' ' + (x - 12) + ' ' + (y + 11) + ' ' + (x + 2) + ' ' + (y + 11) + ' Z" fill="' + c + '"/>' + [-8, -2, 4, 10].map(function (d) { return '<path d="M' + (x + 6) + ' ' + (y + d - 1) + ' H' + (x + 21) + '" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>'; }).join("");
      if (kind === "L" || kind === "R") { var sg = kind === "L" ? -1 : 1; g = '<path d="M' + (x + sg * 14) + ' ' + y + ' L' + (x + sg * 2) + ' ' + (y - 11) + ' L' + (x + sg * 2) + ' ' + (y - 5) + ' L' + (x - sg * 12) + ' ' + (y - 5) + ' L' + (x - sg * 12) + ' ' + (y + 5) + ' L' + (x + sg * 2) + ' ' + (y + 5) + ' L' + (x + sg * 2) + ' ' + (y + 11) + ' Z" fill="' + c + '"/>'; }
      return g + (on ? glow(x, y, 22, colr === "#3b7bff" ? "b" : "g", 0.8) : "");
    }
    s += '<g transform="translate(320 150) scale(1.3) translate(-320 -150)">' + icon(256, 52, "L", o.L || o.hazard, "#37d67a") + icon(384, 52, "R", o.R || o.hazard, "#37d67a") + icon(292, 245, "low", o.low > 0.5, "#37d67a") + icon(350, 245, "high", o.high > 0.5, "#3b7bff") + '</g>';
    if (o.hazard != null) { s += '<g transform="translate(320 110)"><rect x="-22" y="-16" width="44" height="32" rx="6" fill="#2b2d31" stroke="#000" stroke-width="2"/><path d="M-12 9 L0 -11 L12 9 Z" fill="none" stroke="' + (o.hazard ? "#ff3b30" : "#7a2a26") + '" stroke-width="3.4" stroke-linejoin="round"/>' + (o.hazard ? glow(0, 0, 26, "r", 0.7) : "") + '</g>'; }
    // the light stalk on the left of the column, with a hand that twists it
    if (o.hand != null) {
      var a = lerp(0, -28, clamp(o.hand));
      s += '<g transform="translate(70 250) rotate(' + f(a * 0.3) + ')"><rect x="-10" y="-12" width="150" height="24" rx="12" fill="#2b2d31" stroke="#000" stroke-width="2"/><g transform="translate(14 0) scale(1 ' + f(Math.cos(a * Math.PI / 90)) + ')"><rect x="-14" y="-16" width="36" height="32" rx="8" fill="#3a3d42" stroke="#000" stroke-width="2"/><path d="M-8 -6 h22 M-8 2 h22" stroke="#cfd3d8" stroke-width="2"/></g></g>';
      s += handSvg([76, 262], -150 + a * 0.4, "fist", 2.0);
    }
    return s;
  }
  // the inside mirror at the top of the windscreen, showing what is behind. content = svg drawn into the mirror's 640×360 world
  function mirror(t, content, o) {
    o = o || {}; var id = "mir" + (++CLIPQ), s = "";
    s += '<clipPath id="' + id + '"><rect x="150" y="70" width="340" height="140" rx="38"/></clipPath>';
    s += '<g clip-path="url(#' + id + ')"><g transform="translate(150 45) scale(.53)">' + content + '</g><rect x="150" y="70" width="340" height="140" fill="#9fb4d0" opacity=".06"/></g>';
    s += '<rect x="150" y="70" width="340" height="140" rx="38" fill="none" stroke="#1b1d22" stroke-width="12"/><rect x="146" y="66" width="348" height="148" rx="42" fill="none" stroke="#000" stroke-width="2"/><rect x="306" y="20" width="28" height="48" fill="#1b1d22"/>';
    return s;
  }
  // a big timer badge for the glare seconds
  function handSvg(w, deg, kind, sc) { var r = PERSON.hand(w, deg * Math.PI / 180, kind, 1, sc, PERSON.colors); return typeof r === "string" ? r : (r && r.svg) || ""; }
  function secBadge(x, y, n, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + f(pop(k)) + ')"><circle r="34" fill="#111" stroke="#f2c230" stroke-width="5"/><text y="14" text-anchor="middle" style="font:900 40px Noto Sans Arabic;fill:#fff">' + n + '</text></g>'; }
  function qmarks(x, y, t, n) { var s = ""; for (var i = 0; i < (n || 3); i++) { var yy = y - ((t * 30 + i * 25) % 60), op = Math.sin(Math.PI * ((t * 30 + i * 25) % 60) / 60); s += '<text x="' + f(x + (i - 1) * 26) + '" y="' + f(yy) + '" text-anchor="middle" style="font:900 30px Noto Sans Arabic;fill:#f2c230" opacity="' + op.toFixed(2) + '">؟</text>'; } return s; }
  function check(x, y, k, ok) { k = pop(k); if (k <= 0) return ""; return '<g transform="translate(' + x + ' ' + y + ') scale(' + f(k) + ')"><circle r="26" fill="' + (ok ? "#2f9e55" : "#d23b2f") + '" stroke="#111" stroke-width="3"/>' + (ok ? '<path d="M-12 1 L-3 10 L13 -9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>') + '</g>'; }

  // ── shots ──────────────────────────────────────────────
  var SH = [];
  function shot(line, cam, draw) { SH.push({ a: L(line), cam: cam, draw: draw }); }
  function at(t) { var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++; return i; }
  var CH = 1.6;
  // a car in our lane ahead or in the other lane, by world position
  function rearAt(X, Z, o) { var p = pr(X, Z, CH); return carRear(p[0], p[1], p[2], o); }
  function frontAt(X, Z, o) { var p = pr(X, Z, CH); return carFront(p[0], p[1], p[2], o); }
  function truckAt(X, Z, o) { var p = pr(X, Z, CH); return truckRear(p[0], p[1], p[2], o); }

  // 0 — hook: the desert road at night, cars talking with lights far ahead
  shot(0, function (u, d) { return [320, 170, lerp(1.0, 1.18, u / d)]; }, function (u, d, t) {
    var s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1 }, CH);
    s += truckAt(0.2, 42 - u * 0.8, { R: blink(t) }) + frontAt(-LANE, lerp(90, 30, u / d), { low: 1, high: flashes(u % 2.2, [0.4, 0.9]) });
    s += rearAt(0.2, 20, { col: "#9aa3ad", hazard: 0, L: blink(t, 0.3), R: blink(t, 0.3) });
    s += carRear(320, 368, 150, { col: "#3e5f86" });
    return s + tag("لغة من غير كلام", 470, 60, u, 0.6, 3, 21);
  });
  // 1 — three sentences in that language: an oncoming flash, the truck's right signal, hazards after you pass
  shot(1, function (u, d) { var k = Math.floor(u / (d / 3)); return [[200, 180, 1.3], [320, 170, 1.25], [430, 190, 1.3]][Math.min(k, 2)].map(function (v, i) { return i === 2 ? v + u * 0.01 : v; }); }, function (u, d, t) {
    var k = Math.min(2, Math.floor(u / (d / 3))), v = u - k * d / 3, s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1 }, CH);
    if (k === 0) s += frontAt(-LANE, lerp(22, 11, v / (d / 3)), { low: 1, high: flashes(v, [0.3, 0.8]) }) + tag("فلاشة", 120, 110, v, 0.3, -3, 20);
    if (k === 1) s += truckAt(0, 13, { R: blink(t) }) + tag("إشارة يمين", 450, 90, v, 0.3, 3, 20);
    if (k === 2) s += rearAt(0, 9, { col: "#c9ccd1", L: blink(t), R: blink(t) }) + tag("فلاشر", 470, 110, v, 0.3, 3, 20);
    return s;
  });
  // 2 — the puzzle: the driver in his car, puzzled
  shot(2, function (u, d) { return [320, 190, lerp(1.0, 1.12, u / d)]; }, function (u, d, t) {
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#0d1220"/>' + cabin(t, { col: "#3e5f86", mood: u > 1.6 ? "think" : "curious", look: [0.3, -0.2] });
    return s + qmarks(420, 110, t, 3) + tag("معناه إيه؟", 140, 70, u, 0.8, -3, 22);
  });
  // 3 — «إيه الحكاية؟»
  shot(3, function (u, d) { return [320, 180, lerp(1.25, 1.05, ease(u / d))]; }, function (u, d, t) {
    var s = road3d(t, { speed: 20, lit: 1 }) + beams3d({ lit: 1 }, CH) + frontAt(-LANE, 34, { low: 1, high: flashes(u, [0.5, 1.0]) }) + truckAt(0, 24, { R: blink(t) });
    return s + tag("إيه الحكاية؟", 320, 80, u, 0.2, -2, 30, "#f2c230");
  });
  // 4 — no rule book: drivers agreed on it over the years
  shot(4, function (u, d) { return [320, 180, lerp(1.0, 1.08, u / d)]; }, function (u, d, t) {
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#0f1626"/>';
    // the traffic rule book, closed, with a red cross over it
    s += G2('translate(170 190) rotate(-6)', '<rect x="-80" y="-100" width="160" height="200" rx="8" fill="#2d5c9a" stroke="#000" stroke-width="3"/><rect x="-80" y="-100" width="18" height="200" fill="#1f4370"/><text x="10" y="-40" text-anchor="middle" style="font:900 22px Noto Sans Arabic;fill:#f2efe6">قانون</text><text x="10" y="-10" text-anchor="middle" style="font:900 22px Noto Sans Arabic;fill:#f2efe6">المرور</text><path d="M-40 40 L-10 10 L20 40 Z" fill="none" stroke="#f2c230" stroke-width="4"/>');
    s += check(230, 250, fade(u, 0.8, 1.6), false);
    // two cars side by side "talking": light bubbles between them
    s += G2('', carFront(470, 300, 58, { col: "#c9ccd1", low: 1, high: flashes(u % 1.6, [0.2]) }) + carFront(570, 290, 55, { col: "#8f2618", low: 1, L: blink(t), hazard: 0 }));
    for (var i = 0; i < 3; i++) { var k = ((t * 0.7 + i / 3) % 1); s += '<circle cx="' + f(lerp(470, 570, k)) + '" cy="' + f(200 - Math.sin(k * Math.PI) * 50) + '" r="6" fill="#ffb21e" opacity="' + (Math.sin(k * Math.PI)).toFixed(2) + '"/>'; }
    return s + tag("مش مكتوبة", 170, 60, u, 0.4, -3, 21) + tag("اتفاق بين السواقين", 500, 80, u, 1.8, 3, 19);
  });
  // 5 — first sentence comes from the front: an oncoming car flashes its high beam twice (seen through our windscreen)
  shot(5, function (u, d) { return [320, 170, lerp(1.0, 1.1, u / d)]; }, function (u, d, t) {
    var Z = lerp(60, 13, u / d), fl = flashes(u, [1.2, 1.75], 0.28);
    var s = road3d(t, { speed: 24, lit: 1, high: 0 }) + beams3d({ lit: 1 }, CH) + frontAt(-LANE, Z, { low: 1, high: fl });
    s += '<path d="M-400 -300 H1040 V660 H-400 Z M30 300 L110 36 C240 18 400 18 530 36 L610 300 Z" fill="#0b0c0f" fill-rule="evenodd"/><path d="M-400 300 H1040 V660 H-400 Z" fill="#121418"/>' + glow(320, 320, 160, "b", 0.25);
    if (u > 1.2) s += tag("فلاشة.. فلاشتين", 470, 80, u, 1.3, 3, 20);
    return s;
  });
  // 6 — «careful, something ahead»: an accident, a checkpoint, a camel in the road (revealed by our beams)
  shot(6, function (u, d) { return [320, 175, 1.1 + u * 0.01]; }, function (u, d, t) {
    var k = Math.min(2, Math.floor(u / (d / 3))), v = u - k * d / 3, Z = lerp(17, 9, v / (d / 3)), s = road3d(t, { speed: 12, lit: 1 }) + beams3d({ lit: 1 }, CH), p = pr(0, Z, CH), q = pr(-1.2, Z, CH);
    if (k === 0) { s += rearAt(-0.6, Z + 3, { col: "#8f2618", L: blink(t), R: blink(t), brake: 0 }); var p2 = pr(0.6, Z, CH); s += G2('rotate(-24 ' + f(p2[0]) + ' ' + f(p2[1]) + ')', carFront(p2[0], p2[1], p2[2], { col: "#c9ccd1", low: 0.3, L: blink(t), R: blink(t) })); var tp = pr(0.4, Z - 8, CH); s += warnTri(tp[0], tp[1], tp[2]); s += tag("حادثة", 470, 80, v, 0.3, 3, 22, "#f2a0a0"); }
    if (k === 1) { for (var c = -1; c <= 1; c++) { var cp = pr(c * 1.1 - 0.4, Z - 2 + Math.abs(c), CH); s += cone(cp[0], cp[1], cp[2]); } var bp = pr(2.5, Z + 4, CH), on = blink(t * 2); s += '<rect x="' + f(bp[0] - bp[2] * 0.9) + '" y="' + f(bp[1] - bp[2] * 1.5) + '" width="' + f(bp[2] * 1.8) + '" height="' + f(bp[2] * 1.2) + '" rx="' + f(bp[2] * 0.1) + '" fill="#26324a" stroke="#000"/>' + glow(bp[0] - bp[2] * 0.4, bp[1] - bp[2] * 1.6, bp[2] * 1.4, on ? "b" : "r", 1) + glow(bp[0] + bp[2] * 0.4, bp[1] - bp[2] * 1.6, bp[2] * 1.4, on ? "r" : "b", 1); s += tag("كمين", 470, 80, v, 0.3, 3, 22, "#bfe0ff"); }
    if (k === 2) { var ca = pr(-0.5, Z, CH); s += camel(ca[0] - ca[2] * 0.4, ca[1], ca[2], t, 0.9); s += tag("جمل في نص الطريق!", 450, 80, v, 0.3, 3, 20); }
    return s;
  });
  // 7 — slow down: the needle drops and our brake lights come on
  shot(7, function (u, d) { return [320, 190, lerp(1.0, 1.15, u / d)]; }, function (u, d, t) {
    var sp = lerp(100, 60, fade(u, 0.2, 1.2)), s = road3d(t, { speed: lerp(28, 16, fade(u, 0.2, 1.2)), lit: 1 }) + beams3d({ lit: 1 }, CH) + carRear(320, 360, 150, { col: "#3e5f86", brake: u > 0.2 });
    s += gauge(560, 80, 40, sp / 180, "") + '<text x="560" y="140" text-anchor="middle" style="font:800 16px Noto Sans;fill:#fff">' + Math.round(sp) + ' km/h</text>';
    return s + tag("هدّي", 140, 80, u, 0.2, -3, 26);
  });
  // 8 — but if the road ahead is empty, the problem is with you
  shot(8, function (u, d) { return [320, lerp(190, 170, u / d), lerp(1.0, 1.15, u / d)]; }, function (u, d, t) {
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#0d1220"/>' + cabin(t, { col: "#3e5f86", mood: u < 1.4 ? "curious" : "shock", point: u > 1.6, look: u < 1.4 ? [-0.6, 0] : [0, 0.3] });
    return s + tag("الطريق فاضي!", 140, 70, u, 0.4, -3, 20) + tag("المشكلة عندك", 480, 70, u, 1.8, 3, 21, "#f2a0a0");
  });
  // 9 — your high beam is on and you blind the oncoming driver (side view: two cars, one beam reaching the other's face)
  shot(9, function (u, d) { return [320, 200, lerp(1.0, 1.06, u / d)]; }, function (u, d, t) {
    var s = nightSky(t, { mx: 560, my: 40, h: 600 }) + dunes(250, t * 30) + '<rect x="-400" y="250" width="1440" height="400" fill="#141518"/><rect x="-400" y="252" width="1440" height="3" fill="#cfd3d8" opacity=".4"/>';
    for (var i = -2; i < 12; i++) s += '<rect x="' + f(((i * 90 - t * 160) % 1260 + 1260) % 1260 - 400) + '" y="298" width="46" height="4" fill="#e9ecef" opacity=".6"/>';
    var xo = lerp(700, 470, fade(u, 0, d * 0.8));
    s += carSide(130, 340, 42, { col: "#3e5f86", low: 1, high: 1, beamLen: 9, wheel: -t * 9 }, t);
    s += G2('translate(' + f(xo * 2) + ' 0) scale(-1 1)', carSide(xo, 280, 34, { col: "#c9ccd1", low: 1, wheel: t * 9 }, t));
    s += glow(xo - 34 * 0.3, 280 - 34 * 1.1, 46, "w", 0.8);
    return s + tag("نور عالي", 190, 200, u, 0.5, -3, 21, "#f2c230") + tag("بيعمي اللي قصادك", 470, 120, u, 1.5, 3, 18);
  });
  // 10 — the dazzled driver: up to five seconds to see again
  shot(10, function (u, d) { return [320, 185, lerp(1.05, 1.15, u / d)]; }, function (u, d, t) {
    var gl = u < 0.6 ? fade(u, 0, 0.3) : 1 - fade(u, 0.6, d - 0.2) * 0.85, n = Math.min(5, 1 + Math.floor(fade(u, 0.7, d - 0.1) * 5));
    var s = '<rect x="-400" y="-300" width="1440" height="960" fill="#0d1220"/>' + cabin(t, { col: "#c9ccd1", mood: "squint", shade: u > 0.4, glare: gl, outfit: DRIVER2 });
    return s + (u > 0.7 ? secBadge(560, 80, n, fade(u, 0.7, 1.0)) : "") + tag("لحد ٥ ثواني", 130, 70, u, 1.0, -3, 22, "#f2c230");
  });
  // 11 — at 100 km/h, 5 s = about 140 metres driven blind (side view with a ruler)
  shot(11, function (u, d) { return [320, 200, 1.0]; }, function (u, d, t) {
    var k = fade(u, 0.6, d - 0.6), s = nightSky(t, { mx: 90, my: 40, h: 600 }) + dunes(240, t * 30) + '<rect x="-400" y="240" width="1440" height="400" fill="#141518"/>';
    for (var i = -2; i < 14; i++) s += '<rect x="' + f(((i * 90 - t * 200) % 1260 + 1260) % 1260 - 400) + '" y="290" width="46" height="4" fill="#e9ecef" opacity=".6"/>';
    var cx = lerp(60, 540, k);
    s += '<path d="M60 330 H540" stroke="#f2c230" stroke-width="3" stroke-dasharray="6 6"/>' + '<path d="M60 318 V342 M540 318 V342" stroke="#f2c230" stroke-width="3"/>';
    for (var q = 0; q <= 7; q++) s += '<text x="' + (60 + q * 480 / 7) + '" y="360" text-anchor="middle" style="font:700 12px Noto Sans;fill:#cfd3d8">' + q * 20 + '</text>';
    s += '<path d="M60 330 H' + f(cx) + '" stroke="#f2c230" stroke-width="6"/>';
    s += carSide(cx, 300, 34, { col: "#c9ccd1", low: 1, wheel: t * 14 }, t);
    s += '<g transform="translate(' + f(cx) + ' 222) scale(1.5)"><ellipse rx="22" ry="12" fill="#fff" stroke="#111" stroke-width="2"/><path d="M-22 0 Q0 16 22 0" fill="#e0a98a" stroke="#111" stroke-width="2"/><path d="M-14 6 l-4 6 M0 9 v7 M14 6 l4 6" stroke="#111" stroke-width="2"/></g>';
    s += gauge(560, 80, 36, 100 / 180, "") + '<text x="560" y="134" text-anchor="middle" style="font:800 15px Noto Sans;fill:#fff">100 km/h</text>';
    return s + tag("١٤٠ متر وهو مش شايف!", 300, 90, u, Math.max(0.8, d - 2.2), -2, 22, "#f2a0a0");
  });
  // 12 — or your lights are off: look at the cluster; a hand twists the stalk and the green lamp comes on
  shot(12, function (u, d) { return [320, 180, lerp(1.0, 1.1, u / d)]; }, function (u, d, t) {
    var tw = fade(u, d * 0.55, d * 0.55 + 0.4);
    var s = cluster(t, { low: tw, high: 0, hand: tw, speed: 80 });
    if (u < d * 0.55) s += '<circle cx="283" cy="274" r="' + f(36 + Math.sin(t * 6) * 4) + '" fill="none" stroke="#f2c230" stroke-width="3"/>';
    return s + tag("بص على التابلوه", 470, 330, u, 0.6, 3, 20) + (tw > 0.5 ? tag("نورك ولّع", 500, 50, u, d * 0.55 + 0.4, -3, 20, "#a6e6b5") : tag("مطفي؟", 500, 50, u, 1.2, -3, 22, "#f2a0a0"));
  });
  // 13 — the second sentence comes from behind: a microbus glued to you, flashing (in the inside mirror)
  shot(13, function (u, d) { return [320, 150, lerp(1.0, 1.2, u / d)]; }, function (u, d, t) {
    var s = road3d(t, { speed: 24, lit: 1, noMoon: 1 }) + beams3d({ lit: 1 }, CH);
    s += '<path d="M-400 -300 H1040 V660 H-400 Z M30 320 L110 36 C240 18 400 18 530 36 L610 320 Z" fill="#0b0c0f" fill-rule="evenodd"/>';
    var fl = flashes(u % 1.4, [0.2, 0.62], 0.2), inner = road3d(t + 3, { speed: -24, lit: 0, noMoon: 1 }) + busFront(320, 345, 95, { low: 1, high: fl });
    s += mirror(t, inner);
    return s + tag("من ورا", 140, 250, u, 0.5, -3, 22) + tag("لازق فيك!", 500, 250, u, 1.4, 3, 20, "#f2a0a0");
  });
  // 14 — «I'm in a hurry, make way»: we move right with the indicator, the microbus passes on the left
  shot(14, function (u, d) { return [320, 175, 1.08]; }, function (u, d, t) {
    var mv = fade(u, 0.5, 1.6), s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1, x: lerp(0, 1.4, mv) }, CH);
    var bz = lerp(3, 18, fade(u, 1.4, d)), bp = pr(-LANE * 0.6, bz, CH);
    s += busRear(bp[0], bp[1], bp[2], {});
    s += carRear(lerp(320, 410, mv), 360, 150, { col: "#3e5f86", R: u < 2.2 && blink(t) });
    return s + tag("وسّعلي", 140, 80, u, 0.4, -3, 24) + tag("لو سمحت", 480, 80, u, 1.2, 3, 19);
  });
  // 15 — hazards while moving on the highway: a jam or an accident ahead, slow down
  shot(15, function (u, d) { return [320, 175, lerp(1.0, 1.15, u / d)]; }, function (u, d, t) {
    var on = blink(t), s = road3d(t, { speed: 8, lit: 1 }) + beams3d({ lit: 1 }, CH);
    [[0.3, 34], [-0.2, 24], [0.1, 16], [-0.3, 9]].forEach(function (c, i) { s += rearAt(c[0], c[1] - u * 1.5, { col: ["#9aa3ad", "#2f6f4f", "#e8e6e0", "#8f2618"][i], L: on, R: on, brake: 1 }); });
    return s + tag("فلاشر وهي ماشية", 160, 70, u, 0.4, -3, 20) + tag("زحمة قدام.. هدّي", 470, 290, u, 1.8, 3, 20, "#f2a0a0");
  });
  // 16 — the most famous conversation on the road: the truck
  shot(16, function (u, d) { return [320, lerp(150, 175, u / d), lerp(1.25, 1.0, ease(u / d))]; }, function (u, d, t) {
    var s = road3d(t, { speed: 18, lit: 1 }) + beams3d({ lit: 1 }, CH) + truckAt(0, 14, { R: 0 }) + carRear(330, 368, 120, { col: "#3e5f86" });
    return s + tag("حوار التريلا", 320, 70, u, 0.4, -2, 26, "#f2c230");
  });
  // 17 — the bio line: the episode blurs behind, a hand taps the link
  shot(17, function (u, d) { return [320, 180, 1.0]; }, function (u, d, t) {
    var s = '<g filter="url(#blurBg)">' + road3d(t, { speed: 18, lit: 1 }) + truckAt(0, 14, {}) + carRear(330, 368, 120, { col: "#3e5f86" }) + '</g><rect x="-400" y="-300" width="1440" height="960" fill="#000" opacity=".35"/>';
    var tap = fade(u, 1.2, 1.5) - fade(u, 1.6, 1.9);
    s += '<g transform="translate(320 150)"><rect x="-150" y="-30" width="300" height="60" rx="30" fill="#f2c230" stroke="#111" stroke-width="3"/><text x="0" y="10" text-anchor="middle" style="font:900 24px Noto Sans Arabic;fill:#111">اللينك في البايو ↑</text></g>';
    if (u > 1.4) for (var r = 0; r < 2; r++) { var k = ((u - 1.4) * 0.9 + r * 0.5) % 1; s += '<circle cx="330" cy="160" r="' + f(10 + k * 40) + '" fill="none" stroke="#fff" stroke-width="3" opacity="' + f(1 - k) + '"/>'; }
    s += handSvg([360 - tap * 20, 250 - tap * 60], -110, "point", 2.1);
    return s;
  });
  // 18 — back to the truck: you are behind it and can't see past it; the driver up in the cab sees the whole road
  shot(18, function (u, d) { return [lerp(260, 380, ease(u / d)), 200, 1.0]; }, function (u, d, t) {
    var s = nightSky(t, { mx: 90, my: 40, h: 600 }) + dunes(240, t * 20) + '<rect x="-400" y="240" width="1440" height="400" fill="#141518"/>';
    for (var i = -2; i < 14; i++) s += '<rect x="' + f(((i * 90 - t * 120) % 1260 + 1260) % 1260 - 400) + '" y="300" width="46" height="4" fill="#e9ecef" opacity=".6"/>';
    s += truckSide(260, 310, 22, { wheel: t * 7, face: function (p, sc) { return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(sc * 0.22) + '" fill="#e0a98a" stroke="#111" stroke-width="1.5"/><path d="M' + f(p[0] - sc * 0.22) + ' ' + f(p[1] - sc * 0.08) + ' a' + f(sc * 0.22) + ' ' + f(sc * 0.22) + ' 0 0 1 ' + f(sc * 0.44) + ' 0" fill="#2f2620"/><circle cx="' + f(p[0] + sc * 0.1) + '" cy="' + f(p[1]) + '" r="' + f(sc * 0.03) + '" fill="#111"/>'; } }, t);
    s += carSide(40, 312, 18, { col: "#3e5f86", low: 1, wheel: t * 9 }, t);
    var ex = 260 + 7.55 * 22, ey = 310 - 2.8 * 22; s += '<path d="M' + f(ex) + ' ' + f(ey) + ' L' + f(ex + 260) + ' ' + f(ey + 30) + '" stroke="#f2c230" stroke-width="3" stroke-dasharray="8 7" opacity="' + fade(u, 1.0, 1.6).toFixed(2) + '"/>';
    s += '<path d="M60 272 L' + f(260 - 8 * 22) + ' 260" stroke="#f2a0a0" stroke-width="3" stroke-dasharray="8 7" opacity="' + fade(u, 0.3, 0.8).toFixed(2) + '"/>' + check(110, 230, fade(u, 0.6, 0.9), false);
    return s + tag("إنت مش شايف", 110, 170, u, 0.4, -3, 19, "#f2a0a0") + tag("هو شايف كله", 520, 160, u, 1.4, 3, 19, "#a6e6b5");
  });
  // 19 — right indicator: the road is clear, overtake
  shot(19, function (u, d) { return [320, 175, 1.06]; }, function (u, d, t) {
    var ov = fade(u, 1.4, d), s = road3d(t, { speed: 20, lit: 1 }) + beams3d({ lit: 1, x: lerp(0, -LANE, ease(ov)) }, CH);
    s += truckAt(0, lerp(14, 8, ov), { R: blink(t) }) + carRear(lerp(330, 150, ease(ov)), 368, 120, { col: "#3e5f86", L: ov > 0 && ov < 0.9 && blink(t, 0.2) });
    return s + check(530, 200, fade(u, 0.5, 0.8), true) + tag("يمين = عدّي", 500, 80, u, 0.4, 3, 24, "#a6e6b5");
  });
  // 20 — left indicator: wait, a car is coming the other way
  shot(20, function (u, d) { return [320, 175, 1.06]; }, function (u, d, t) {
    var s = road3d(t, { speed: 20, lit: 1 }) + beams3d({ lit: 1 }, CH);
    var oz = lerp(160, 20, fade(u, 0.6, d)); s += frontAt(-LANE, oz, { low: 1 });
    s += truckAt(0, 14, { L: blink(t) }) + carRear(330, 368, 120, { col: "#3e5f86", brake: u > 0.6 });
    return s + check(110, 200, fade(u, 0.5, 0.8), false) + tag("شمال = استنى", 140, 80, u, 0.4, -3, 24, "#f2a0a0");
  });
  // 21 — it's advice, not a guarantee: check with your own eyes before pulling out (look past the truck)
  shot(21, function (u, d) { return [320, 175, lerp(1.0, 1.1, u / d)]; }, function (u, d, t) {
    var peek = fade(u, 0.6, 1.6) - fade(u, d - 0.8, d - 0.2), s = road3d(t, { speed: 20, lit: 1 }) + beams3d({ lit: 1, x: lerp(0, -1.2, peek) }, CH);
    s += truckAt(lerp(0, 0.8, peek), 14, { R: blink(t) }) + frontAt(-LANE, 90, { low: 1 }) + carRear(lerp(330, 290, peek), 368, 120, { col: "#3e5f86" });
    s += '<g transform="translate(560 90)"><ellipse rx="32" ry="18" fill="#fff" stroke="#111" stroke-width="3"/><circle r="11" cx="' + f(-6 + 8 * Math.sin(t * 2)) + '" fill="#3a2a1e"/><circle r="4" cx="' + f(-6 + 8 * Math.sin(t * 2)) + '" fill="#000"/></g>';
    return s + tag("نصيحة مش ضمان", 160, 70, u, 0.4, -3, 21, "#f2c230") + tag("اتأكد بعينك", 500, 160, u, 1.6, 3, 19);
  });
  // 22 — overtaking and a car in front flashes hard: get back into your lane now
  shot(22, function (u, d) { return [320, 175, 1.08]; }, function (u, d, t) {
    var back = fade(u, 1.4, 2.4), xl = lerp(-LANE, 0, ease(back)), s = road3d(t, { speed: 24, lit: 1 }) + beams3d({ lit: 1, x: xl }, CH);
    s += truckAt(0 - xl * 0.0, lerp(10, 16, back), {}) + frontAt(-LANE - xl * 0.0, lerp(70, 26, fade(u, 0, d)), { low: 1, high: flashes(u % 0.5, [0.05], 0.22) });
    s += carRear(lerp(150, 330, ease(back)), 368, 120, { col: "#3e5f86", R: back > 0 && back < 1 && blink(t), brake: back > 0 && back < 1 });
    return s + tag("ارجع حارتك!", 470, 80, u, 0.6, 3, 26, "#f2a0a0");
  });
  // 23 — after a safe pass: hazards for two seconds = thank you; the truck behind answers with a short flash = you're welcome
  shot(23, function (u, d) { return [320, lerp(190, 175, u / d), 1.05]; }, function (u, d, t) {
    var hz = u > 0.6 && u < 3.0 && blink(t), s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1 }, CH);
    s += carRear(320, 330, 110, { col: "#3e5f86", L: hz, R: hz });
    // the truck behind, seen in our mirror, flashes once
    var inner = road3d(t + 2, { speed: -22, lit: 0, noMoon: 1 }), fl = flashes(u, [d * 0.62], 0.35);
    inner += truckFront(320, 345, 70, { low: 1, high: fl });
    s += '<g transform="translate(0 -40)">' + mirror(t, inner) + '</g>';
    return s + tag("شكراً", 140, 300, u, 0.8, -3, 24, "#f2c230") + tag("العفو", 500, 300, u, d * 0.62 + 0.1, 3, 24, "#a6e6b5");
  });
  // 24 — payoff: from today you understand every word; the driver smiles, the road keeps talking
  shot(24, function (u, d) { return [320, 185, lerp(1.0, 1.1, u / d)]; }, function (u, d, t) {
    if (u < d * 0.45) { var s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1 }, CH) + frontAt(-LANE, 36, { low: 1, high: flashes(u % 1.5, [0.2, 0.6]) }) + truckAt(0, 24, { R: blink(t) }) + rearAt(0.3, 12, { col: "#9aa3ad", L: blink(t, 0.3), R: blink(t, 0.3) }); return s + tag("كل نور ليه معنى", 320, 70, u, 0.3, -2, 22); }
    return '<rect x="-400" y="-300" width="1440" height="960" fill="#0d1220"/>' + cabin(t, { col: "#3e5f86", mood: "grin", wave: u > d * 0.6 }) + tag("فاهم كل كلمة", 470, 70, u, d * 0.5, 3, 22, "#a6e6b5");
  });
  // 25 — outro
  shot(25, function (u, d) { return [lerp(300, 340, clamp(u / d)), 170, 1.0]; }, function (u, d, t) {
    var s = road3d(t, { speed: 22, lit: 1 }) + beams3d({ lit: 1 }, CH) + frontAt(-LANE, lerp(120, 30, u / d), { low: 1, high: flashes(u, [0.8, 1.2]) }) + carRear(320, 368, 140, { col: "#3e5f86", L: blink(t), R: blink(t) });
    return s + tag("قولولنا!", 470, 80, u, 0.4, 3, 26);
  });

  window.__parts = { road3d: road3d, beams3d: beams3d, carRear: carRear, carFront: carFront, carSide: carSide, truckRear: truckRear, truckSide: truckSide, busFront: busFront, camel: camel, cabin: cabin, flare: flare, glow: glow, pr: pr, tag: tag, nightSky: nightSky, dunes: dunes, blink: blink };
  window.__panel = function (svg, t) {
    CLIPQ = 0; var i = at(t), sh = SH[i], next = i + 1 < SH.length ? SH[i + 1].a : L(LN.length), u = t - sh.a, d = Math.max(0.5, next - sh.a);
    var c = sh.cam(u, d), cx = c[0] + 10 * Math.sin(t * 1.2), cy = c[1] + 7 * Math.cos(t * 1.2), z = c[2] * (1 + 0.025 * Math.sin(t * 1.1));
    svg.innerHTML = '<g transform="translate(320 180) rotate(' + f(0.7 * Math.sin(t * 0.83)) + ') scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + sh.draw(u, d, t) + '</g><rect width="640" height="360" filter="url(#grain)"/>';
    return i;
  };
})();
