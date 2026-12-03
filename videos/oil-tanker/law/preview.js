/* Style preview for «ناقلة البترول» in the «لو» look: four stills drawn from real photos
   (AbQaiq VLCC profile, a VLCC in dry dock for the bulbous bow, the MARPOL double-hull section, the SUMED route). */
(function () {
  var K = window.LAW, f = K.f, R = K.R, P = K.P, F = K.F, C = K.C, T = K.T, INK = K.INK, hash = K.hash, lerp = K.lerp;
  var SEA = 1180;
  var sailor = { base: "worker", top: "tshirt", over: null, hat: "hardhat", feet: "boots",
    colors: { shirt: "#e2702a", shirtD: "#b8561c", pants: "#e2702a", pantsD: "#b8561c", hat: "#f4f2ec", hatD: "#cfcac0" } };
  function man(x, y, s, pose, mood, fc, t) { return K.man({ x: x, y: y, s: s, f: fc || 1, pose: K.pose(pose), mood: mood, t: t || 1, outfit: sailor }); }

  function sea(t, y0) {
    var s = R(-800, y0, 2700, 2000, "url(#sea)", { sw: 0 });
    for (var r = 0; r < 7; r++) for (var i = 0; i < 14; i++) { var x = -200 + i * 110 + (r % 2) * 55 + Math.sin(t + r) * 10, y = y0 + 30 + r * r * 22;
      s += P("M" + f(x) + " " + f(y) + " q14 -8 28 0", "#bfe3f7", 3 + r * 0.4, ' opacity="' + f(0.55 - r * 0.05) + '"'); }
    return s + P("M-800 " + y0 + " H1900", "#dff2fc", 5, ' opacity=".8"');
  }
  function water(y0, x0, x1) { return R(x0, y0, x1 - x0, 2000, "url(#sea)", { sw: 0, op: 0.55 }); }

  // ── 1. the wooden boat with barrels (line 0) ──
  function barrel(x, y, s) { s = s || 1; var w = 62 * s, h = 92 * s;
    return '<g filter="url(#sh)">' + R(x - w / 2, y - h, w, h, "url(#barrel)", { rx: 6 }) + P("M" + f(x - w / 2) + " " + f(y - h * 0.33) + " h" + f(w) + " M" + f(x - w / 2) + " " + f(y - h * 0.66) + " h" + f(w), "#0f2c4c", 4) + R(x - w / 2 - 3, y - h - 4, w + 6, 9, "#163d68", { rx: 4, sw: 2.4 }) + '</g>'; }
  function boat(t) {
    var y = SEA + 6 + Math.sin(t * 1.3) * 5, s = "";
    s += F("M120 " + f(y - 90) + " L960 " + f(y - 90) + " Q930 " + f(y + 40) + " 820 " + f(y + 70) + " L260 " + f(y + 70) + " Q150 " + f(y + 40) + " 120 " + f(y - 90) + " Z", "url(#wood)", { fl: "sh" });
    for (var k = 1; k < 4; k++) s += P("M" + (128 + k * 8) + " " + f(y - 90 + k * 38) + " Q540 " + f(y - 84 + k * 40) + " " + (952 - k * 10) + " " + f(y - 90 + k * 38), "#6a4020", 3);
    s += R(110, y - 102, 860, 16, "#8a5a30", { rx: 6 });
    var bx = [300, 372, 444, 516, 336, 408, 480];
    for (var i = 0; i < bx.length; i++) s += barrel(bx[i], i < 4 ? y - 102 : y - 196, 1);
    return s;
  }
  function f1(t) {
    var s = K.sky(t) + sea(t, SEA) + boat(t);
    s += man(720, SEA - 96 + Math.sin(t * 1.3) * 5, 0.9, "point", "happy", -1, t);
    s += K.pill("مية تسعة وخمسين لتر", 430, SEA - 360, 1, 0, { col: "#ffd23a", sz: 34 });
    return { cam: [540, SEA - 180, 1.45], svg: s, word: "براميل", k: 1 };
  }

  // ── 2. the steel VLCC, from the AbQaiq photo: green topsides, red-brown bottom, white house aft, manifold cranes amidships ──
  function tanker(t, x0, x1, wl) {
    var L = x1 - x0, fb = 96, dr = 62, s = "", dk = wl - fb;
    // underwater body (seen through the water): red antifouling, bulbous bow
    s += F("M" + f(x0 + 30) + " " + wl + " L" + f(x1 - 40) + " " + wl + " Q" + f(x1 - 10) + " " + f(wl + 20) + " " + f(x1 + 6) + " " + f(wl + 36) + " Q" + f(x1 + 14) + " " + f(wl + 58) + " " + f(x1 - 24) + " " + f(wl + dr) + " L" + f(x0 + 60) + " " + f(wl + dr) + " Q" + f(x0 + 14) + " " + f(wl + dr - 6) + " " + f(x0 + 18) + " " + wl + " Z", "url(#hullR)");
    // rudder and propeller
    s += R(x0 + 2, wl + 8, 14, 48, "#6e2a16", { sw: 2.4 }) + C(x0 + 34, wl + 34, 16, "#c9a24a", { st: INK, sw: 2.4 });
    s += water(wl, -800, 1900);
    // topsides
    s += F("M" + f(x0 + 18) + " " + wl + " L" + f(x0 + 8) + " " + f(dk) + " L" + f(x1 - 18) + " " + f(dk - 8) + " Q" + f(x1 + 4) + " " + f(dk + 20) + " " + f(x1 - 40) + " " + wl + " Z", "url(#hullG)", { fl: "sh" });
    s += P("M" + f(x0 + 16) + " " + f(wl - 6) + " L" + f(x1 - 38) + " " + f(wl - 6), "#b0502e", 8);
    // deck rail, pipes, manifold cranes, catwalk
    s += P("M" + f(x0 + 10) + " " + f(dk - 4) + " L" + f(x1 - 20) + " " + f(dk - 12), "#e8ecef", 4);
    for (var i = 0; i < 26; i++) { var px = x0 + 200 + i * (L - 260) / 26; s += P("M" + f(px) + " " + f(dk - 4) + " v-10", "#e8ecef", 3); }
    var mx = x0 + L * 0.52;
    s += P("M" + f(mx - 30) + " " + f(dk - 2) + " L" + f(mx - 30) + " " + f(dk - 40) + " L" + f(mx + 30) + " " + f(dk - 66), "#f4f2ec", 6) + P("M" + f(mx + 40) + " " + f(dk - 2) + " L" + f(mx + 40) + " " + f(dk - 36) + " L" + f(mx + 96) + " " + f(dk - 60), "#f4f2ec", 6);
    // forecastle and mast
    s += F("M" + f(x1 - 80) + " " + f(dk - 7) + " L" + f(x1 - 70) + " " + f(dk - 26) + " L" + f(x1 - 16) + " " + f(dk - 30) + " L" + f(x1 - 18) + " " + f(dk - 8) + " Z", "url(#hullG)", { sw: 2.4 }) + P("M" + f(x1 - 40) + " " + f(dk - 30) + " v-40", "#f4f2ec", 4);
    // accommodation block aft: white, stepped, bridge wings, funnel
    var ax = x0 + 40;
    s += '<g filter="url(#sh)">' + R(ax, dk - 150, 120, 150, "url(#white)") + R(ax - 14, dk - 170, 150, 24, "url(#white)") + R(ax + 26, dk - 214, 46, 52, "url(#white)") + R(ax + 26, dk - 222, 46, 14, "#2a2522", { sw: 2 }) + '</g>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) s += R(ax + 10 + c * 18, dk - 138 + r * 32, 10, 12, "#2f4f6a", { sw: 1.4 });
    s += R(ax - 10, dk - 164, 142, 12, "#2f4f6a", { sw: 1.6 }) + P("M" + f(ax + 80) + " " + f(dk - 170) + " v-60 M" + f(ax + 70) + " " + f(dk - 210) + " h24", "#e8ecef", 4);
    return s;
  }
  function quay(t) { return '<g filter="url(#sh)">' + R(-200, 1600, 1500, 400, "url(#quay)") + '</g>' + R(-200, 1600, 1500, 20, "#e8e4da", { sw: 2 }) + R(700, 1560, 60, 44, "#3a3f46", { rx: 10 }) + C(730, 1560, 30, "#3a3f46", { st: INK, sw: 3 }); }
  function f2(t) {
    var wl = 1240, s = K.sky(t) + sea(t, SEA) + tanker(t, 40, 1040, wl) + quay(t);
    // the length arrow and labels
    s += K.arrowH(540, 990, 60, "#ffd23a", 7, 1) + K.arrowH(540, 990, 1020, "#ffd23a", 7, 1);
    s += K.pill("تلتمية وتلاتين متر", 540, 930, 1, 0, { col: "#ffd23a", sz: 40 });
    s += K.pill("مليونين برميل", 640, 1110, 1, 0, { col: "#7fe08a", sz: 34 });
    s += man(380, 1610, 1.0, "point", "happy", 1, t);
    return { cam: [540, 1120, 1.0], svg: s, word: "حديد", k: 1 };
  }

  // ── 3. the double hull, midship section close-up: the outer shell, the 2 m gap (ballast space, webs), the inner hull, oil ──
  function f3(t) {
    var s = R(-800, -900, 2700, 3000, "#1f5f8a", { sw: 0 });
    var ox = 820, ix = 520, by = 1500, iby = 1260;     // outer side x, inner side x, outer bottom y, inner bottom y (2 m ≈ 270 units)
    // sea outside with light rays
    s += R(ox, -900, 1200, 3000, "url(#sea)", { sw: 0 });
    for (var k = 0; k < 5; k++) s += F("M" + f(ox + 60 + k * 70) + " -900 l60 0 l-120 2600 l-40 0 Z", "#ffffff", { sw: 0, op: 0.05 });
    s += R(-800, by, 2700, 1200, "url(#sea)", { sw: 0 });
    // rock on the sea bed
    s += F("M" + (ox - 200) + " 2050 Q" + (ox - 120) + " 1600 " + (ox + 40) + " 1560 Q" + (ox + 200) + " 1620 " + (ox + 260) + " 2050 Z", "#6a6258", { fl: "sh" }) + P("M" + (ox - 40) + " 1640 l40 60 M" + (ox + 90) + " 1660 l-30 70", "#4a443c", 4);
    // oil tank (inside the inner hull) with sheen
    s += R(-800, -900, ix + 800, iby + 900, "url(#oil)", { sw: 0 });
    for (var w = 0; w < 6; w++) s += P("M" + (-200 + w * 120) + " " + f(380 + Math.sin(t + w) * 6) + " q30 -10 60 0", "#7a5a2a", 4, ' opacity=".6"');
    s += R(-800, -900, ix + 800, 1280, "#d9d4c8", { sw: 0, op: 0.12 });
    // the gap: dry ballast space with web frames and a lamp
    s += R(ix, -900, ox - ix, by + 900, "#c9c2b2", { sw: 0 }) + R(-800, iby, ox + 800, by - iby, "#c9c2b2", { sw: 0 });
    for (var y = -400; y < iby; y += 330) s += R(ix, y, ox - ix, 26, "url(#steelV)", { sw: 2.4 }) + C(ix + 50, y + 120, 34, "#a39c8c", { st: INK, sw: 2.4 });
    for (var x = -400; x < ix; x += 260) s += R(x, iby, 24, by - iby, "url(#steel)", { sw: 2.4 });
    s += C(ox - 70, 600, 90, "url(#bulb)", { op: 0.7 }) + R(ox - 84, 590, 28, 18, "#ffe8a0", { rx: 6, sw: 2 });
    // steel plates: inner hull and outer shell with the bilge turn
    s += F("M" + ix + " -900 L" + ix + " " + iby + " L-800 " + iby + " L-800 " + (iby + 28) + " L" + (ix + 28) + " " + (iby + 28) + " L" + (ix + 28) + " -900 Z", "url(#steel)", { fl: "sh" });
    s += F("M" + ox + " -900 L" + ox + " " + (by - 200) + " Q" + ox + " " + by + " " + (ox - 200) + " " + by + " L-800 " + by + " L-800 " + (by + 32) + " L" + (ox - 200) + " " + (by + 32) + " Q" + (ox + 32) + " " + (by + 32) + " " + (ox + 32) + " " + (by - 200) + " L" + (ox + 32) + " -900 Z", "url(#hullR)", { fl: "sh" });
    // the 2 m dimension, and the man standing in the gap for scale (1.75 m)
    s += K.arrowH(670, 300, ix + 32, "#ffd23a", 6, 1) + K.arrowH(670, 300, ox - 4, "#ffd23a", 6, 1) + K.pill("مترين", 670, 240, 1, 0, { col: "#ffd23a", sz: 44 });
    s += man(690, iby, 1.0, "shock", "shock", 1, t);
    s += K.pill("بترول", 200, 700, 1, 0, { sz: 40, down: false }) + K.pill("هيكل داخلي", ix - 140, 1060, 1, 0, { sz: 30, col: "#7fe08a" }) + K.pill("هيكل خارجي", ox + 140, 1100, 1, 0, { sz: 30, col: "#7fe08a" });
    s += K.pill("صخرة!", ox + 170, 1400, 1, 0, { sz: 34, bg: "#c8322a" });
    return { cam: [600, 900, 1.0], svg: s, word: "مترين", k: 1 };
  }

  // ── 4. the SUMED route: Egypt's north drawn as a 2.5D board; the tanker unloads at Ain Sukhna, the pipe crosses to Sidi Kerir ──
  function X(lon) { return 40 + (lon - 29.3) * 255; }
  function Y(lat) { return 560 + (31.9 - lat) * 300; }
  function poly(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(X(p[0])) + " " + f(Y(p[1])); }).join(" ") + " Z"; }
  function line(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(X(p[0])) + " " + f(Y(p[1])); }).join(" "); }
  function miniTanker(x, y, s, fill) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')" filter="url(#sh)">' + F("M-60 0 L60 -2 Q74 6 60 16 L-56 16 Z", "url(#hullG)", { sw: 2.4 }) + R(-58, -26, 22, 26, "url(#white)", { sw: 2 }) + (fill != null ? R(-30, 2, 84 * fill, 8, "#2a1a0a", { sw: 0 }) : "") + '</g>'; }
  function f4(t) {
    var s = R(-800, -900, 2700, 3000, "#2a6f9f", { sw: 0 });
    // the board edge (2.5D slab)
    s += R(20, 520, 1040, 1040, "#b8945a", { rx: 20, fl: "sh" });
    s += R(20, 500, 1040, 1040, "url(#land)", { rx: 20 });
    s += '<clipPath id="board"><rect x="20" y="500" width="1040" height="1040" rx="20"/></clipPath><g clip-path="url(#board)">';
    // Mediterranean
    s += F(poly([[29.0, 32.5], [33.6, 32.5], [33.6, 31.1], [33.0, 31.12], [32.3, 31.27], [31.8, 31.52], [31.3, 31.58], [30.9, 31.6], [30.4, 31.47], [30.0, 31.3], [29.9, 31.2], [29.65, 31.05], [29.3, 30.92], [29.0, 30.85]]), "url(#sea)", { sw: 3 });
    // Gulf of Suez
    s += F(poly([[32.55, 29.96], [32.62, 29.94], [32.75, 29.6], [32.95, 29.2], [33.3, 28.7], [33.6, 28.7], [33.6, 27.5], [32.2, 27.5], [32.35, 29.2], [32.33, 29.6], [32.42, 29.8]]), "url(#sea)", { sw: 3 });
    // the canal and the Nile
    s += P(line([[32.56, 29.95], [32.55, 30.25], [32.35, 30.5], [32.27, 30.6], [32.33, 30.9], [32.31, 31.27]]), "#2a6f9f", 12) + P(line([[32.56, 29.95], [32.55, 30.25], [32.35, 30.5], [32.27, 30.6], [32.33, 30.9], [32.31, 31.27]]), "#5fb0e6", 6);
    s += P(line([[31.25, 29.3], [31.23, 30.05], [31.15, 30.2]]) + " " + line([[31.15, 30.2], [30.8, 30.7], [30.45, 31.1], [30.4, 31.45]]) + " " + line([[31.15, 30.2], [31.35, 30.8], [31.6, 31.2], [31.8, 31.52]]), "#5fb0e6", 6);
    // the SUMED pipe, drawn along its route (approximate)
    var route = [[32.35, 29.6], [31.9, 29.75], [31.35, 29.85], [30.8, 30.3], [30.2, 30.75], [29.68, 31.04]];
    s += P(line(route), INK, 20) + P(line(route), "url(#pipeH)", 13);
    for (var i = 0; i < 6; i++) { var p = (t * 0.35 + i / 6) % 1, n = route.length - 1, seg = Math.min(n - 1, Math.floor(p * n)), q = p * n - seg, a = route[seg], b = route[seg + 1];
      s += C(X(lerp(a[0], b[0], q)), Y(lerp(a[1], b[1], q)), 7, "#2a1a0a"); }
    s += '</g>';
    // places
    function dot(lon, lat, name, dx, dy, col) { return C(X(lon), Y(lat), 12, col || "#d8352a", { st: "#fff", sw: 4 }) + T(name, X(lon) + (dx || 0), Y(lat) + (dy || 0), 30, "#fff", { stroke: INK }); }
    s += dot(31.24, 30.05, "القاهرة", 0, -26, "#555") + dot(29.68, 31.04, "سيدي كرير", 70, 54) + dot(32.35, 29.6, "العين السخنة", -130, 10) + T("قناة السويس", X(32.6) - 20, Y(30.75), 28, "#fff", { stroke: INK });
    s += T("البحر المتوسط", X(30.6), Y(31.75), 34, "#e8f6ff", { stroke: "#1d4f7a" });
    // tankers: full one at Ain Sukhna, the light one in the canal, refilled at Sidi Kerir
    s += miniTanker(X(32.47), Y(29.45), 1.1, 0.5) + miniTanker(X(32.31), Y(30.95), 0.9, 0.3) + miniTanker(X(29.55), Y(31.2), 1.1, 1);
    s += K.pill("خط سوميد", X(30.95), Y(30.05) + 40, 1, 0, { col: "#ffd23a", sz: 40 });
    s += man(250, 1530, 1.0, "point", "happy", 1, t);
    return { cam: [540, 1180, 1.0], svg: s, word: "سوميد", k: 1 };
  }

  var FR = [f1, f2, f3, f4];
  window.showFrame = function (n, t) {
    var r = FR[n](t || 1.3), svg = document.getElementById("scene"), c = r.cam;
    svg.innerHTML = '<g transform="translate(540 960) scale(' + c[2] + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')">' + r.svg + '</g>';
    var w = document.getElementById("word"); w.textContent = r.word; w.className = "word" + (r.k ? " k" : "");
  };
})();
