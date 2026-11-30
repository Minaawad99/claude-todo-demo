  // ══ «إستونيا» (helpers shared with Salem Express) (14 December 1991): the pieces this story adds on top of the Salam 98 kit above ══
  //    The ship is drawn from the real photograph of her as the Fred Scamaroni (Marseille, 1966, photos/scamaroni-1966.jpg):
  //    a long white hull with a dark boot-topping, a raked bow with the big bow visor that lifts up for the car deck, a
  //    three-deck superstructure forward with the bridge, long passenger decks aft with a row of lifeboats, twin black-topped
  //    funnels aft. The map uses the real coastlines (Natural Earth through lib/geo.min.js); the wreck position is the one
  //    printed in the January 1992 dive video (26°39′01″N 34°03′48″E). People: the shared person kit.
  function blink(t, e, seed) { return ((t + (seed || 0)) * 1000) % 3900 < 130 ? .05 : e; }
  var WY = 380, SHIPW = "#f2efe6", SHIPD = "#cfc9ba", BOOT2 = "#2a2e36", FUN = "#1c1e24", WIN2 = "#ffd98a";
  function salem(o) {
    var t = o.t || 0, g = "", lit = o.lit, id = "sx" + (++CLIPN);
    if (o.smoke) for (var i = 0; i < 6; i++) { var p = (t * .22 + i / 6) % 1; g += '<circle cx="' + f(372 + p * 140) + '" cy="' + f(-214 - p * 34 + 5 * Math.sin(t + i)) + '" r="' + f(6 + 14 * p) + '" fill="#5f5a54" opacity="' + f2(.4 * (1 - p)) + '"/>'; }
    g += '<path d="M150 -160 V-226 M138 -212 h24 M142 -198 h16" stroke="' + INK + '" stroke-width="2.2"/>';   // the mast over the bridge
    [[340, -206], [392, -204]].forEach(function (q) { g += P("M" + q[0] + " -96 L" + (q[0] + 4) + " " + q[1] + " L" + (q[0] + 30) + " " + q[1] + " L" + (q[0] + 34) + " -96 Z", SHIPW, { w: 2 }) + P("M" + (q[0] + 4) + " " + q[1] + " L" + (q[0] + 30) + " " + q[1] + " L" + (q[0] + 31) + " " + (q[1] + 30) + " L" + (q[0] + 3) + " " + (q[1] + 30) + " Z", FUN, { w: 1.6 }); });
    // superstructure forward: three decks and the bridge; aft: the long passenger deck with the lifeboats
    g += R(70, -100, 210, 38, SHIPW, { w: 2 }) + R(84, -134, 176, 34, SHIPW, { w: 2 }) + R(102, -160, 100, 26, SHIPW, { w: 2 });
    for (var x = 82; x < 272; x += 15) g += R(x, -90, 8, 10, lit ? WIN2 : "#3a4656", { w: .8 });
    for (var x2 = 96; x2 < 252; x2 += 16) g += R(x2, -125, 8, 10, lit ? WIN2 : "#3a4656", { w: .8 });
    for (var x3 = 110; x3 < 196; x3 += 13) g += R(x3, -154, 9, 10, lit ? "#ffe8b0" : "#2a3442", { w: .8 });
    g += R(280, -96, 222, 34, SHIPW, { w: 2 });
    for (var x4 = 292; x4 < 496; x4 += 15) g += R(x4, -86, 8, 9, lit ? WIN2 : "#3a4656", { w: .8 });
    for (var b = 0; b < 5; b++) g += P("M" + (292 + b * 42) + " -104 Q" + (310 + b * 42) + " -114 " + (328 + b * 42) + " -104 L" + (324 + b * 42) + " -98 L" + (296 + b * 42) + " -98 Z", "#f4f1ea", { w: 1.4 }) + R(306 + b * 42, -110, 6, 3, "#e0662f", { s: 0 });
    // the hull: white, a dark boot-topping at the waterline, a row of portholes, the name at the bow
    var hull = "M14 -62 L522 -62 L524 -20 Q520 2 500 4 L48 4 Q30 2 22 -10 Z";
    g += P(hull, SHIPW, { w: 2.4 }) + '<clipPath id="' + id + '"><path d="' + hull + '"/></clipPath><g clip-path="url(#' + id + ')">' + R(0, -10, 540, 20, BOOT2, { s: 0 }) + R(0, -36, 540, 26, "#000", { s: 0, op: .08 }) + '</g>';
    for (var x5 = 70; x5 < 510; x5 += 13) g += Ci(x5, -26, 2.2, lit ? WIN2 : "#2a3442", { w: .6 });
    g += '<path d="M14 -62 H522" stroke="' + INK + '" stroke-width="3"/>';
    if (!o.noname) g += G("", txt("SALEM EXPRESS", 120, -42, 11, "#1c2a4a", { font: "Noto Serif", wt: 700, ls: .5 }));
    if (o.hole) g += P("M34 -12 L46 -24 L58 -14 L52 -4 L40 -2 Z", "#0a0e14", { w: 1.4 });
    // the bow visor: hinged at its top aft corner (60, -62); o.visor = degrees it is lifted
    var vis = P("M14 -62 L62 -62 L62 -12 L24 -12 Q16 -30 14 -62 Z", SHIPW, { w: 2.2 }) + R(14, -14, 48, 6, BOOT2, { s: 0, op: .9 });
    g += G("rotate(" + f(-(o.visor || 0)) + " 62 -62)", vis);
    if (o.lights !== false && lit) g += Ci(150, -226, 2.6, "#ff5a4a", { s: 0, op: .6 + .4 * Math.sin(t * 3) }) + Ci(520, -64, 2.4, "#ffffff", { s: 0 });
    return G("translate(" + f(o.x) + " " + f(o.y) + ") rotate(" + f(o.rot || 0) + ") scale(" + f2((o.s || 1) * (o.dir || 1)) + " " + f2(o.s || 1) + ")", g);
  }
  function shipAt(x, y, s, t, o) { return salem(Object.assign({ x: x - 268 * s, y: y + 1.4 * Math.sin(t * 1.3), s: s, t: t, rot: 1.2 * Math.sin(t * .9) }, o || {})); }
  function rain(t, n, op) { var s = ""; for (var i = 0; i < n; i++) { var x = ((hash(i) * 520 + t * 120) % 520) - 80, y = ((hash(i * 7) * 760 + t * 520) % 760) - 60; s += '<path d="M' + f(x) + ' ' + f(y) + ' l-6 16" stroke="#b8c8dc" stroke-width="1" opacity="' + f2(op || .35) + '"/>'; } return s; }
  function waves(t, wy, h) { var s = ""; for (var k = 0; k < 4; k++) { var d = "M-220 " + f(wy + k * 30); for (var x = -220; x <= 580; x += 12) d += " L" + x + " " + f(wy + k * 30 + (h || 8) * Math.sin(x * .03 + t * (1.4 + k * .3) + k)); s += '<path d="' + d + ' L580 900 L-220 900 Z" fill="' + ["#16284a", "#11213e", "#0c1a32", "#081428"][k] + '" stroke="#5a86b8" stroke-width="1" opacity=".95"/>'; } return s; }
  function stormNight(t, wy) { return sky("skyStar") + cloudBank(t, 80, 10, 6, "#1a2236", .9, 1.4) + cloudBank(t, 150, -8, 5, "#232c44", .8, 1.2) + (Math.sin(t * 1.7) > .97 ? R(-220, -220, 800, 1300, "#cfe0ff", { s: 0, op: .25 }) : ""); }
  // a reef just under the surface: coral heads and the white break of the waves on them
  function reef(x, y, s, t) { var g = ""; for (var i = 0; i < 9; i++) { var rx = (hash(i * 3) - .5) * 160, ry = hash(i * 5) * 20; g += P("M" + f(rx - 20) + " " + f(ry + 20) + " Q" + f(rx - 14) + " " + f(ry - 8) + " " + f(rx) + " " + f(ry - 12) + " Q" + f(rx + 14) + " " + f(ry - 8) + " " + f(rx + 20) + " " + f(ry + 20) + " Z", ["#8a7a5a", "#a08a62", "#7a6a4e"][i % 3], { w: 1.2 }); }
    for (var j = 0; j < 7; j++) { var p = (t * .5 + j / 7) % 1; g += '<path d="M' + f(-80 + j * 26) + ' ' + f(-4 + p * 6) + ' q8 -6 16 0" stroke="#fff" stroke-width="2" fill="none" opacity="' + f2(.8 * (1 - p)) + '"/>'; }
    return G("translate(" + f(x) + " " + f(y) + ") scale(" + f2(s) + ")", g); }
  // people: pilgrims in white galabeyas, women in black with headscarves, all from the person kit
  var PILG = [{ outfit: "galabeya", colors: { hair: "#2a2018", skin: "#c98f66" } }, { outfit: "galabeya", colors: { hair: "#d8d4cc", skin: "#b98058" } }, { outfit: { base: "galabeya", hat: "hijab", colors: { coat: "#2a2a34", coatD: "#1a1a22", shirt: "#2a2a34", shirtD: "#1a1a22", hat: "#3a3a4a", hatD: "#22222c" } }, colors: { skin: "#d9a57a" } }, { outfit: "galabeya", colors: { hair: "#3a2a20", skin: "#a8724c", shirt: "#d8d0bc", coat: "#d8d0bc" } }, { outfit: { base: "galabeya", hat: "hijab", colors: { coat: "#3a2e3a", coatD: "#241c24", shirt: "#3a2e3a", shirtD: "#241c24", hat: "#5a4a5a", hatD: "#3a2e3a" } }, colors: { skin: "#c98f66" } }];
  function pil(i, o) { var b = PILG[i % PILG.length], p = Object.assign({ legs: "stand" }, b, o); p.colors = Object.assign({}, b.colors, o.colors || {}); return PERSON.front(p).svg; }
  function pilWalk(i, x, floor, s, ph, dir, o) { var b = PILG[i % PILG.length], p = Object.assign({ x: x, s: s, dir: dir || 1, lean: 3, outfit: b.outfit, colors: Object.assign({}, b.colors), head: { tilt: 2 * Math.sin(ph * 2) }, face: { eyes: 1, mouth: "smile" } }, PERSON.walkPose(ph, 1), o || {}); p.y = PERSON.sideHipY(p, floor); return PERSON.side(p).svg; }
  function bag(x, y, s, col) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + f2(s) + ")", R(-16, -20, 32, 20, col || "#7a4a2a", { w: 1.4 }) + P("M-8 -20 Q0 -30 8 -20", "none", { w: 1.6 })); }
  function swimmerN(x, y, s, t, i, o) {   // a person in the night sea up to the chest
    o = o || {}; var b = PILG[i % PILG.length], p = Object.assign({}, b, { x: x, y: y + 60 * s, s: s, legs: "stand", breath: (Math.sin(t * 6 + i) + 1) / 2, head: { tilt: 6 * Math.sin(t * 2.4 + i) }, face: { eyes: 1.1, brows: "worried", mouth: i % 2 ? "open" : "o" }, arms: (function () { var w = 8 * Math.sin(t * 2.2 + i), v = 6 * Math.cos(t * 1.8 + i * 2);   // straight arms out of the water: calling for help, reaching
      var P3 = [[[-40 + w, -118], [42 - w, -116]], [[-34 + w, -122], [96, -70 + v]], [[-96, -66 + v], [36 - w, -120]], [[-88 + w, -84], [88 - w, -84]]][i % 4];
      return [{ rel: P3[0], hand: "open", bend: 1, straight: true, palm: true }, { rel: P3[1], hand: "open", bend: -1, straight: true, palm: true }]; })() }); p.colors = Object.assign({}, b.colors);
    var wl = y + 60 * s - 136 * s, cid = "sn" + (++CLIPN);
    return '<clipPath id="' + cid + '"><rect x="' + f(x - 300 * s) + '" y="' + f(wl - 600 * s) + '" width="' + f(600 * s) + '" height="' + f(600 * s) + '"/></clipPath><g clip-path="url(#' + cid + ')">' + PERSON.front(p).svg + '</g><ellipse cx="' + f(x) + '" cy="' + f(wl) + '" rx="' + f(60 * s) + '" ry="' + f(9 * s) + '" fill="none" stroke="#8ab0d8" stroke-width="' + f(2.4 * s) + '" opacity=".7"/>';
  }
  // ── the map: the Red Sea between Jeddah and Safaga, real coastlines ──
  var JED = [39.17, 21.49], SAF = [33.94, 26.74], DUB = [35.69, 27.35], WRK = [34.0633, 26.6503];
  var ROUTE = [[39.10, 21.52], [38.6, 22.1], [37.7, 23.3], [36.7, 24.6], [35.6, 25.7], [34.6, 26.35], [34.2, 26.58], WRK];
  var MG = {};
  function mapAt(key, cx, cy, sc, lon, lat) { return MG[key] || (MG[key] = GEO.globe(cx, cy, sc, lon, lat)); }
  function wideMap() { return mapAt("w", 180, 270, 2600, 36.5, 24.2); }
  function zoomMap() { return mapAt("z", 180, 280, 52000, 34.08, 26.66); }
  function seaChart(t, g, o) {
    o = o || {}; var s = R(-300, -300, 960, 1300, "#12406a", { s: 0 });
    for (var i = 0; i < 16; i++) s += '<path d="M' + f(-60 + ((i * 97 + t * 6) % 480)) + ' ' + (40 + i * 36) + ' q6 -4 12 0 t12 0" stroke="#4a86b8" stroke-width="1.2" fill="none" opacity=".55"/>';
    s += '<path d="' + g.land + '" fill="#d8bf8a" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    return s;
  }
  function routeD(g, pts, k) { var P2 = pts.map(function (p) { return g.project(p); }), n = (P2.length - 1) * clamp(k), i = Math.floor(n), fr = n - i, d = "M" + f(P2[0][0]) + " " + f(P2[0][1]); for (var j = 1; j <= i; j++) d += " L" + f(P2[j][0]) + " " + f(P2[j][1]); var end = i < P2.length - 1 ? [lerp(P2[i][0], P2[i + 1][0], fr), lerp(P2[i][1], P2[i + 1][1], fr)] : P2[P2.length - 1]; if (i < P2.length - 1) d += " L" + f(end[0]) + " " + f(end[1]); return { d: d, end: end }; }
  function routeLine(g, pts, k, col, o) { o = o || {}; var r = routeD(g, pts, k); return '<path d="' + r.d + '" stroke="' + INK + '" stroke-width="' + ((o.w || 4) + 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/><path d="' + r.d + '" stroke="' + col + '" stroke-width="' + (o.w || 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>' + (o.ship ? miniShip2(r.end, o.t || 0) : ""); }
  function miniShip2(p, t) { return salem({ x: p[0] - 268 * .07, y: p[1] + 4, s: .07, t: t }) + '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(12 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6"/>'; }
  function cityPin(g, ll, name, dx, dy, k) { var p = g.project(ll); return pin(p, name, dx, dy, k); }
  function countryLabel(g, ll, name, k) { var p = g.project(ll); return txt(name, p[0], p[1], 18, "#5a4422", { op: clamp(k), wt: 900 }); }
  function wide(t, o) { o = o || {}; var g = wideMap(), s = seaChart(t, g); s += countryLabel(g, [31.6, 25.4], "مصر", 1) + countryLabel(g, [40.6, 24.6], "السعودية", 1) + G("translate(0 0)", txt("البحر الأحمر", g.project([37.4, 22.6])[0], g.project([37.4, 22.6])[1], 13, "#bfe0ff", { op: .8 })); s += cityPin(g, JED, "جدة", 0, 22, 1) + cityPin(g, SAF, "سفاجا", -6, -14, 1) + (o.duba ? cityPin(g, DUB, "ضبا", 10, -12, 1) : ""); return { g: g, s: s }; }
  function zoomed(t) { var g = zoomMap(), s = seaChart(t, g); var w = g.project(WRK), sf = g.project(SAF); s += pin(sf, "سفاجا", -24, 6, 1); var reefs = [[34.075, 26.635], [34.09, 26.66], [34.05, 26.66], [34.11, 26.62], [34.04, 26.63]]; reefs.forEach(function (r, i) { var p = g.project(r); s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(22 + hash(i) * 14) + '" ry="' + f(10 + hash(i + 2) * 6) + '" fill="#4ab0b0" stroke="#e8f4f0" stroke-width="1.6" stroke-dasharray="3 3" opacity=".85"/>'; }); return { g: g, s: s, w: w }; }
  var NORMAL = [[34.35, 26.35], [34.25, 26.52], [34.16, 26.62], [34.13, 26.70], [34.02, 26.75], SAF], SHORT = [[34.35, 26.35], [34.2, 26.5], [34.1, 26.6], WRK];
  function recS(t, y, src) { var b = ""; y = y || 70; for (var i = 0; i < 24; i++) { var h = 4 + 20 * Math.abs(Math.sin(t * (5 + hash(i) * 6) + i)); b += '<rect x="' + (72 + i * 9) + '" y="' + f(y + 30 - h / 2) + '" width="5" height="' + f(h) + '" fill="' + ORANGE + '"/>'; }
    return '<rect x="40" y="' + (y - 18) + '" width="280" height="66" rx="8" fill="#0b0f18" opacity=".82"/><circle cx="300" cy="' + (y - 1) + '" r="5" fill="#e23a2a" opacity="' + (Math.sin(t * 6) > 0 ? 1 : .3) + '"/>' + txt(src, 288, y + 4, 12, "#fff", { a: "start" }) + b; }
  var SURV = "شهادة حقيقية · محمود عبد العزيز، من الناجين";
  // under the sea: the blue water column, light from above, the wreck on its starboard side, fish, a diver
  function underSea(t) { return R(-220, -220, 800, 1300, "url(#deepSea)", { s: 0 }) + rays(t, 200, -60, 1.6, 6, 600, .14) + dust(t, 50, "#bfe2ff", .5, 7) + R(-220, 470, 800, 400, "#c8b48a", { w: 1.6 }) + P("M-220 470 Q0 450 180 468 T580 462 L580 480 L-220 480 Z", "#a8946a", { s: 0 }); }
  function wreckSide(x, y, s, t) { var g = salem({ x: -270, y: 0, s: 1, t: t, rot: -5, visor: 8, noname: 0 }); for (var i = 0; i < 26; i++) { var cx = -250 + hash(i * 3) * 500, cy = -hash(i * 7) * 150 - 10; g += Ci(cx, cy, 3 + hash(i) * 8, ["#c86a4a", "#e8a04a", "#8ac07a", "#b84a7a"][i % 4], { w: .8, op: .9 }); } g += R(-320, -260, 640, 280, "#0e4a72", { s: 0, op: .45 }) + P("M-320 0 Q0 -20 320 4 L320 60 L-320 60 Z", "#c8b48a", { w: 1.4 }); return G("translate(" + f(x) + " " + f(y) + ") scale(" + f2(s) + ")", g); }
  function fish(t, n, y0) { var s = ""; for (var i = 0; i < n; i++) { var x = ((hash(i) * 600 + t * (14 + hash(i + 3) * 20)) % 600) - 120, y = y0 + hash(i * 5) * 200 + 6 * Math.sin(t * 2 + i); s += G("translate(" + f(x) + " " + f(y) + ")", P("M0 0 Q8 -5 16 0 Q8 5 0 0 Z M0 0 L-6 -4 L-6 4 Z", i % 2 ? "#f2c230" : "#e8eef2", { w: .8 })); } return s; }
  function diver(x, y, s, t) { var o = { x: x, y: y, s: s, rot: -80, dir: 1, outfit: { base: "casual", colors: { shirt: "#1a1c22", shirtD: "#0e1014", pants: "#1a1c22", pantsD: "#0e1014", shoes: "#2a6ab0" } }, colors: { hair: "#1a1c22", skin: "#d9a57a" }, legs: [{ hip: 10 + 14 * Math.sin(t * 3), knee: 10 }, { hip: -10 - 14 * Math.sin(t * 3), knee: 10 }], arms: [{ sh: 70, el: 10, hand: "open" }, { sh: 60, el: 20, hand: "open" }], face: { eyes: 1 } }; return PERSON.side(o).svg + G("translate(" + f(x) + " " + f(y) + ") rotate(-80) scale(" + f2(s) + ")", R(-60, -190, 26, 90, "#c8c8d0", { w: 1.6 })) + (function () { var b = ""; for (var i = 0; i < 6; i++) { var p = (t * .8 + i / 6) % 1; b += Ci(x + 50 * s + Math.sin(t + i) * 4, y - 40 * s - p * 140, 2 + p * 4, "none", { w: 1, op: 1 - p }).replace('stroke="' + INK + '"', 'stroke="#dff2ff"'); } return b; })(); }

