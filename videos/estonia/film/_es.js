  // ══ «العبّارة إستونيا» (28 September 1994): the pieces this story adds on top of the Salem Express kit ══
  //    The ship is drawn from the real photographs the channel sent (photos/estonia-*.jpg): a white hull with a dark blue
  //    boot-topping, three dark-blue bands along the superstructure, "ESTLINE" in big blue letters on the side, a single
  //    white funnel aft with a black top, a row of orange-and-white lifeboats, the bridge forward, and the rounded bow visor
  //    with three blue stripes that lifts up off the bow. The map uses the real Baltic coastlines (Natural Earth); the wreck
  //    position (59°23′N 21°42′E, about 22 nm from Utö) is the one in the investigation reports. People: the person kit.
  function check(x, y, s, k) { k = clamp(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="M-14 0 L-4 10 L16 -12" stroke="#4ac06a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="50" stroke-dashoffset="' + f(50 * (1 - k)) + '"/>'); }
  var ESB = "#1f3f8a", ESW = "#f4f3ee";
  function estonia(o) {
    var t = o.t || 0, g = "", lit = o.lit, id = "es" + (++CLIPN);
    if (o.smoke) for (var i = 0; i < 6; i++) { var p = (t * .22 + i / 6) % 1; g += '<circle cx="' + f(130 + p * 140) + '" cy="' + f(-236 - p * 30 + 5 * Math.sin(t + i)) + '" r="' + f(6 + 14 * p) + '" fill="#5f5a54" opacity="' + f2(.4 * (1 - p)) + '"/>'; }
    // funnel aft (bow to the right, as in the photographs)
    g += P("M98 -150 L106 -226 L150 -226 L156 -150 Z", ESW, { w: 2 }) + P("M106 -226 L150 -226 L148 -206 L108 -206 Z", "#14161c", { w: 1.6 }) + Ci(128, -184, 9, "#f2c230", { w: 1.2 });
    // superstructure: three white decks with blue bands, the bridge forward, lifeboats
    g += R(40, -150, 400, 30, ESW, { w: 2 }) + R(40, -120, 420, 34, ESW, { w: 2 }) + R(30, -86, 450, 30, ESW, { w: 2 });
    g += R(40, -132, 400, 7, ESB, { s: 0 }) + R(40, -100, 420, 8, ESB, { s: 0 }) + R(30, -66, 450, 8, ESB, { s: 0 });
    for (var x = 48; x < 440; x += 11) g += R(x, -146, 6, 7, lit ? WIN2 : "#2a3442", { s: 0 }) + R(x, -114, 6, 8, lit ? WIN2 : "#2a3442", { s: 0 });
    for (var b = 0; b < 6; b++) g += P("M" + (170 + b * 38) + " -158 Q" + (186 + b * 38) + " -168 " + (202 + b * 38) + " -158 L" + (198 + b * 38) + " -150 L" + (174 + b * 38) + " -150 Z", "#f4f1ea", { w: 1.2 }) + R(178 + b * 38, -162, 14, 4, "#e0662f", { s: 0 });
    g += R(380, -186, 90, 36, ESW, { w: 2 }) + R(386, -176, 78, 12, lit ? "#ffe8b0" : "#1d2430", { w: 1 }) + '<path d="M430 -186 V-246 M418 -230 h24" stroke="' + INK + '" stroke-width="2"/>';
    // hull: white, the dark blue boot-topping, the name and the big ESTLINE on the side
    var hull = "M0 -56 L470 -56 L520 -54 Q540 -40 532 -18 L520 4 L20 4 Q4 0 2 -20 Z";
    g += P(hull, ESW, { w: 2.4 }) + '<clipPath id="' + id + '"><path d="' + hull + '"/></clipPath><g clip-path="url(#' + id + ')">' + R(-10, -12, 560, 20, "#18306a", { s: 0 }) + R(-10, -40, 560, 28, "#000", { s: 0, op: .07 }) + '</g>';
    g += '<path d="M0 -56 H470" stroke="' + INK + '" stroke-width="2.6"/>';
    for (var x2 = 30; x2 < 440; x2 += 12) g += Ci(x2, -46, 1.8, lit ? WIN2 : "#2a3442", { s: 0 });
    if (!o.noname) g += txt("ESTLINE", 210, -18, 26, ESB, { font: "Noto Serif", wt: 700, ls: 2 }) + txt("ESTONIA", 470, -32, 8, INK, { font: "Noto Serif", wt: 700 });
    // the bow visor: a rounded hood with three blue stripes, hinged at its top aft edge (470, -56); o.visor = degrees lifted, o.lost = gone
    if (!o.lost) { var vis = P("M470 -56 L520 -54 Q540 -40 532 -18 L522 0 L474 -2 Z", ESW, { w: 2.2 }) + '<path d="M482 -48 L522 -46 M480 -40 L528 -38 M478 -32 L530 -30" stroke="' + ESB + '" stroke-width="3"/>'; g += G("rotate(" + f(-(o.visor || 0)) + " 470 -56)", vis); }
    else g += P("M470 -56 L474 -2 L520 0 L520 -54 Z", "#0a0e14", { w: 1.6 }) + R(474, -50, 10, 46, "#5a5f6a", { w: 1.2 });   // the open bow, the ramp pulled down
    if (lit) g += Ci(430, -246, 2.6, "#ff5a4a", { s: 0, op: .6 + .4 * Math.sin(t * 3) }) + Ci(2, -58, 2.4, "#fff", { s: 0 });
    return G("translate(" + f(o.x) + " " + f(o.y) + ") rotate(" + f(o.rot || 0) + ") scale(" + f2((o.s || 1) * (o.dir || 1)) + " " + f2(o.s || 1) + ")", g);
  }
  function shipAt(x, y, s, t, o) { return estonia(Object.assign({ x: x - 268 * s, y: y + 1.4 * Math.sin(t * 1.3), s: s, t: t, rot: 1.2 * Math.sin(t * .9) }, o || {})); }
  function miniShip2(p, t) { return estonia({ x: p[0] - 268 * .07, y: p[1] + 4, s: .07, t: t, lit: 1 }) + '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(12 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6"/>'; }
  // passengers: tourists, workers, families in 1990s clothes
  var PILG = [{ outfit: "casual", colors: { shirt: "#7a3a34", shirtD: "#5a2a26", hair: "#c9a46a", skin: "#f0c8b0" } }, { outfit: "home", colors: { shirt: "#3f5a7a", shirtD: "#2f4560", hair: "#7a5a3a", skin: "#efc3a8" } }, { outfit: "casual", colors: { shirt: "#5a6a4a", shirtD: "#44523a", hair: "#e0c890", skin: "#f0c8b0" } }, { outfit: "home", colors: { shirt: "#9a8a6a", shirtD: "#7a6a50", hair: "#3a2a20", skin: "#e0a98a" } }, { outfit: "casual", colors: { shirt: "#4a4a58", shirtD: "#36364a", hair: "#a8743c", skin: "#efc3a8" } }];
  // the Baltic map: Tallinn, Stockholm, the Finnish islands (Utö), the wreck
  var TAL = [24.75, 59.44], STO = [18.07, 59.33], UTO = [21.37, 59.78], WRK = [21.70, 59.38], HEL = [24.94, 60.17];
  var ROUTE = [[24.7, 59.5], [23.9, 59.55], [23.0, 59.48], [22.2, 59.40], WRK], ROUTE2 = [WRK, [20.8, 59.45], [19.6, 59.5], [18.9, 59.4], STO];
  function wideMap() { return mapAt("wb", 180, 260, 3600, 21.5, 59.5); }
  function wide(t, o) { o = o || {}; var g = wideMap(), s = seaChart(t, g); s += countryLabel(g, [16.2, 60.3], "السويد", 1) + countryLabel(g, [25.6, 61.3], "فنلندا", 1) + countryLabel(g, [25.6, 58.7], "إستونيا", 1); var bp = g.project([20.6, 58.6]); s += txt("بحر البلطيق", bp[0], bp[1], 13, "#bfe0ff", { op: .8 }); s += cityPin(g, TAL, "تالين", 0, 22, 1) + cityPin(g, STO, "ستوكهولم", 0, 22, 1) + (o.uto ? cityPin(g, UTO, "أوتو", 0, -12, 1) : ""); return { g: g, s: s }; }
  var SURV = "شهادة حقيقية · واحد من الناجين";
  function radioBar(t) { return recS(t, 66, "تسجيل حقيقي · راديو العبّارة إستونيا"); }
  function stormSea(t, wy, k) { return stormNight(t, wy) + waves(t, wy, 9 + (k || 0) * 6) + rain(t, 90, .4); }
  // a cabin below decks: the bunk, the suitcase, the corridor tilting
  function cabinTilt(t, tl, inner) { var g = R(-220, -220, 800, 1300, "#2a2e36", { s: 0 }) + R(30, 200, 300, 260, "#3a3f4a", { w: 2 }) + R(50, 330, 200, 60, "#5a6a8a", { w: 1.6 }) + R(50, 322, 200, 12, "#e8e4d8", { w: 1 }) + R(270, 230, 40, 30, "#ffd98a", { w: 1.2, op: .8 }); return G("rotate(" + f(tl) + " 180 400)", g + (inner || "")) + R(-220, -220, 800, 1300, "#000", { s: 0, op: .3 }); }
  function liferaft(x, y, s, t) { return G("translate(" + f(x) + " " + f(y + 3 * Math.sin(t * 1.4)) + ") rotate(" + f(4 * Math.sin(t * 1.1)) + ") scale(" + f2(s) + ")", '<ellipse rx="60" ry="16" fill="#e8722a" stroke="' + INK + '" stroke-width="2"/>' + P("M-50 -6 Q0 -54 50 -6 Z", "#f08a3a", { w: 2 }) + R(-12, -22, 24, 16, "#2a1c14", { w: 1 })); }

  // ── the shots ──
  // 0 · the real Mayday on the radio; the ship in the storm at night, already listing
  shot(0, push([180, 330], [180, 336], 1.0, 1.08), function (u, d, t) { return stormSea(t, 400, .5) + shipAt(170, 410, .55, t, { lit: 1, rot: 10 + 1.5 * Math.sin(t * 1.2) }) + waves(t, 410, 10) + radioBar(t) + photoCard("estonia-sea.jpg", 180, 210, 260, 173, -2, (u - .4) / .5, "صورة حقيقية · العبّارة إستونيا"); });
  // 1 · it is real: the distress call from the Estonia, in the Baltic
  shot(1, push([180, 330], [180, 310], 1.05, 1.2), function (u, d, t) { return stormSea(t, 400, .3) + shipAt(lerp(240, 170, u / d), 410, .5, t, { lit: 1, rot: 4 * Math.sin(t) }) + radioBar(t) + dust(t, 30, "#cfe4ff", .4, 3); });
  // 2 · the night of 28 September 1994
  shot(2, push([180, 320], [190, 330], 1.0, 1.1), function (u, d, t) { return night(t, 400) + shipAt(lerp(260, 170, u / d), 400, .5, t, { lit: 1, smoke: 1 }) + seaFront(t, 401, .55) + label("28 سبتمبر 1994", 180, 170, u, .3, 30, "#fff") + label("بحر البلطيق", 180, 208, u, .8, 20, YEL); });
  // 3 · Tallinn to Stockholm, 989 people
  shot(3, push([180, 270], [180, 260], 1.0, 1.06), function (u, d, t) { var w = wide(t); return w.s + routeLine(w.g, ROUTE.concat(ROUTE2.slice(1)), clamp(u / d) * .5, YEL, { dash: "6 6", w: 3, ship: 1, t: t }) + bigNum("989", 180, 120, u, D(3) * .45, 52, "#fff") + label("إنسان", 180, 150, u, D(3) * .6, 18, YEL); });
  // 4 · in under an hour, at the bottom of the sea
  shot(4, push([180, 320], [180, 340], 1.0, 1.12), function (u, d, t) { return R(-220, -220, 800, 1300, "url(#deepSea)", { s: 0 }) + rays(t, 200, -60, 1.6, 6, 600, .12) + dust(t, 40, "#bfe2ff", .5, 7) + watch(180, 260, 70, t, { h: 1.85, sec: u * 6 * 15 }) + label("أقل من ساعة", 180, 400, u, .5, 26, YEL); });
  // 5 · remember Salem Express's bow door? the same door (the real photograph of the open visor)
  shot(5, push([180, 320], [180, 320], 1.0, 1.06), function (u, d, t) { return sky("skyMorning") + R(-220, 420, 800, 500, "url(#river)", { s: 0 }) + glints(t, 420, 30, "#e4eef6") + photoCard("estonia-visor-port.jpg", 180, 250, 280, 184, -2, (u - .2) / .5, "صورة حقيقية · باب إستونيا الكبير مفتوح") + label("نفس الباب", 180, 420, u, D(5) * .5, 26, YEL); });
  // 6 · how can one door sink a ship this size?
  shot(6, push([400, 330], [380, 330], 1.0, 1.3), function (u, d, t) { return sky("skyMorning") + R(-220, 400, 800, 500, "url(#river)", { s: 0 }) + estonia({ x: -40, y: 410, s: .78, t: t, visor: 30 + 4 * Math.sin(t) }) + label("؟", 380, 200, u, D(6) * .4, 60, YEL); });
  // 7 · why most of those asleep in the cabins never came out
  shot(7, push([170, 340], [190, 300], 1.0, 1.3), function (u, d, t) { var s = cabinTilt(t, 2.5 * Math.sin(t * 1.3), PERSON.side({ x: 150, y: 320, s: .42, rot: -90, outfit: "home", colors: { shirt: "#3f5a7a", hair: "#c9a46a", skin: "#f0c8b0" }, face: { eyes: 0 } }).svg); return s + dust(t, 60, "#cfe4ff", .45, 4) + rain(t, 40, .2); });
  // 8 · hour by hour, from Tallinn
  shot(8, push([180, 320], [180, 330], 1.0, 1.1), function (u, d, t) { var s = sky("skyDusk") + cloudBank(t, 140, 3, 4, "#f6b070", .5) + R(-220, 380, 800, 500, "url(#seaDawn)", { s: 0 }) + R(-220, 380, 800, 30, "#6a6a70", { w: 1.6 }); for (var c = 0; c < 3; c++) s += crane(-10 + c * 150, 380, .8, "#c86a2a", t); return s + shipAt(200, 420, .55, t, { lit: 1, smoke: 1 }) + label("تالين", 180, 150, u, .4, 34, "#fff"); });
  // 9 · built in Germany in 1980; the biggest ship of the Estonian fleet (the real photograph)
  shot(9, push([180, 340], [190, 340], 1.0, 1.06), function (u, d, t) { return sky("skyMorning") + R(-220, 420, 800, 500, "url(#river)", { s: 0 }) + glints(t, 420, 30, "#e4eef6") + shipAt(180, 440, .58, t, { smoke: 1 }) + photoCard("estonia-side-1.png", 180, 210, 280, 162, -2, (u - .3) / .5, "صورة حقيقية · إستونيا"); });
  // 10 · in the bow, the big door that lifts for the cars
  shot(10, push([330, 360], [340, 350], 1.9, 2.1), function (u, d, t) { var v = 50 * ease(clamp((u - .6) / 1.6)), s = sky("skyMorning") + R(-220, 400, 800, 500, "url(#river)", { s: 0 }) + estonia({ x: -170, y: 400, s: .95, t: t, visor: v }); return s + label("الباب الكبير", 330, 230, u, .8, 18, YEL); });
  // 11 · held by a few steel locks: remember them
  shot(11, push([340, 350], [340, 350], 2.6, 2.9), function (u, d, t) { var s = sky("skyMorning") + R(-220, 400, 800, 500, "url(#river)", { s: 0 }) + estonia({ x: -170, y: 400, s: .95, t: t }); [[318, 376], [345, 392], [330, 398]].forEach(function (q, i) { s += R(q[0] - 4, q[1] - 3, 8, 6, "#5a5f6a", { w: 1 }); for (var r = 0; r < 2; r++) { var p = (t * .8 + r / 2 + i * .3) % 1; s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(5 + p * 14) + '" fill="none" stroke="' + YEL + '" stroke-width="1.4" opacity="' + f2(1 - p) + '"/>'; } }); return s + label("الأقفال", 335, 300, u, .3, 16, YEL); });
  // 12 · 19:15, leaving Tallinn, a little late
  shot(12, push([180, 320], [180, 330], 1.0, 1.1), function (u, d, t) { return sky("skyDusk") + cloudBank(t, 150, 4, 4, "#f6b070", .5) + R(-220, 420, 800, 500, "url(#seaDawn)", { s: 0 }) + glints(t, 420, 30, "#f6d8b0") + shipAt(lerp(120, 240, u / d), 440, .55, t, { lit: 1, smoke: 1 }) + label("7:15 بالليل", 180, 160, u, .3, 30, "#fff"); });
  // 13 · tourists, workers, families… many asleep below
  shot(13, push([180, 330], [180, 320], 1.0, 1.08), function (u, d, t) { var s = R(-220, -220, 800, 1300, "#2a2420", { s: 0 }) + '<circle cx="180" cy="260" r="220" fill="url(#warm)" opacity=".25"/>' + R(-220, 420, 800, 300, "#5a3a2a", { w: 1.6 }); for (var i = 0; i < 5; i++) s += PERSON.front(Object.assign({}, PILG[i], { x: 30 + i * 75, y: 470 - (i % 2) * 14, s: .55, legs: "stand", colors: Object.assign({}, PILG[i].colors), breath: (Math.sin(t * 2 + i) + 1) / 2, head: { turn: (hash(i) - .5) * .8, tilt: 3 * Math.sin(t + i) }, face: { eyes: blink(t, 1, i), mouth: "smile" }, arms: [{ rel: [-22, 120], hand: "relaxed", bend: 1 }, { rel: [22, 120], hand: "relaxed", bend: -1 }] })).svg; return s + label("سياح · عمال · عائلات", 180, 150, u, .5, 20, "#fff"); });
  // 14 · a storm: strong wind, waves of four to six metres
  shot(14, push([180, 330], [180, 340], 1.1, 1.2), function (u, d, t) { return stormSea(t, 390, 1) + shipAt(180, 400, .55, t, { lit: 1, rot: 5 * Math.sin(t * 1.1) }) + waves(t, 398, 14) + label("موج 4–6 متر", 180, 160, u, .5, 24, YEL); });
  // 15 · the route from above
  shot(15, push([180, 260], [180, 260], 1.3, 1.0), function (u, d, t) { return wide(t).s; });
  // 16 · west from Tallinn, across the Baltic, toward Sweden
  shot(16, push([220, 270], [200, 260], 1.05, 1.1), function (u, d, t) { var w = wide(t); return w.s + routeLine(w.g, ROUTE, clamp(u / d) * .7, YEL, { w: 3, ship: 1, t: t }); });
  // 17 · after midnight, near the Finnish islands, the waves pounding the bow door
  shot(17, push([170, 250], [150, 240], 1.2, 1.5), function (u, d, t) { var w = wide(t, { uto: 1 }); return w.s + routeLine(w.g, ROUTE, .7 + clamp(u / d) * .3, YEL, { w: 3, ship: 1, t: t }) + label("جزر فنلندا", 120, 170, u, .5, 15, "#fff"); });
  // 18 · about 1:00, heavy metal bangs from the bow
  shot(18, push([320, 350], [330, 350], 1.7, 1.9), function (u, d, t) { var j = Math.sin(t * 3) > .9 ? 3 : 0; return stormNight(t, 380) + G("translate(" + j + " 0)", estonia({ x: -170, y: 400, s: .95, t: t, lit: 1, visor: Math.max(0, 3 * Math.sin(t * 3)) })) + waves(t, 396, 14) + rain(t, 90, .4) + label("1:00", 330, 200, u, .3, 30, "#fff") + (Math.sin(t * 3) > .9 ? label("طاخ!", 340, 250, 1, 0, 22, "#ff6a4a") : ""); });
  // 19 · a seaman went to look, saw nothing odd; the ship kept her speed
  shot(19, push([180, 330], [180, 320], 1.0, 1.1), function (u, d, t) { var s = R(-220, -220, 800, 1300, "#3a3f48", { s: 0 }) + R(-220, 440, 800, 300, "#5a5f6a", { w: 1.6 }); for (var c = 0; c < 5; c++) s += G("translate(" + (20 + c * 75) + " 440) scale(.9)", R(-26, -18, 52, 18, ["#8a3a2e", "#3a5a7a", "#c9b48a", "#5a6a4a", "#7a7a80"][c], { w: 1.4 }) + R(-16, -30, 32, 13, "#2a3442", { w: 1 }) + Ci(-16, 0, 6, "#1a1c20", {}) + Ci(16, 0, 6, "#1a1c20", {})); var o = Object.assign({ x: lerp(380, 120, clamp(u / d)), s: .6, dir: -1, outfit: { base: "worker", hat: null, colors: { vest: "#e0662f" } }, colors: { hair: "#c9a46a", skin: "#f0c8b0" }, face: { eyes: 1, look: [-1, 0] } }, PERSON.walkPose(u * 6, 1)); o.y = PERSON.sideHipY(o, 440); return s + PERSON.side(o).svg + rays(t, 380, 200, 3.0, 3, 300, .15); });
  // 20 · 1:15: the locks broke
  shot(20, push([340, 350], [340, 350], 2.4, 2.6), function (u, d, t) { var k = clamp((u - D(20) * .4) / .4); return stormNight(t, 380) + estonia({ x: -170, y: 400, s: .95, t: t, lit: 1, visor: 10 * k }) + waves(t, 396, 14) + rain(t, 90, .4) + (k > 0 && k < 1 ? R(-220, -220, 800, 1300, "#fff", { s: 0, op: .3 * (1 - k) }) : "") + label("1:15", 330, 250, u, .3, 26, "#fff") + label("اتكسرت", 330, 290, u, D(20) * .5, 20, "#ff6a4a"); });
  // 21 · the visor tore off, pulling the ramp open behind it
  shot(21, push([320, 360], [300, 360], 1.8, 1.6), function (u, d, t) { var k = clamp((u - .3) / 1.6), s = stormNight(t, 380); if (k < 1) s += estonia({ x: -170, y: 400, s: .95, t: t, lit: 1, visor: lerp(10, 70, k) }); else s += estonia({ x: -170, y: 400, s: .95, t: t, lit: 1, lost: 1 }); s += G("translate(" + f(lerp(330, 380, k)) + " " + f(lerp(360, 470, k * k)) + ") rotate(" + f(lerp(0, 60, k)) + ")", k >= 1 ? P("M-24 -20 Q0 -36 24 -20 L20 24 L-20 24 Z", ESW, { w: 2 }) + '<path d="M-16 -10 h32 M-18 0 h36 M-18 10 h36" stroke="' + ESB + '" stroke-width="3"/>' : ""); return s + waves(t, 396, 14) + rain(t, 90, .4); });
  // 22 · the water poured into the car deck, by the ton
  shot(22, push([180, 336], [180, 340], 1.5, 1.35), function (u, d, t) { return cutScene(t, .78, { water: lerp(.2, .7, clamp(u / d)), list: lerp(2, 10, clamp(u / d)), hlW: 1 }) + label("بالأطنان", 180, 160, u, D(22) * .5, 24, "#fff"); });
  // 23 · imagine: asleep in a cabin below, the bed tilting, the bags flying
  shot(23, push([170, 340], [195, 300], 1.0, 1.3), function (u, d, t) { var tl = lerp(0, 22, ease(clamp((u - .8) / 2.5))) + 4 * Math.sin(t * 1.7) * clamp((u - 2) / 1); return cabinTilt(t, tl, PERSON.front(Object.assign({}, PILG[1], { x: 150, y: 400, s: .7, legs: "sit", colors: Object.assign({}, PILG[1].colors), head: { tilt: -tl * .4 }, face: { eyes: 1.25, brows: "worried", mouth: "o" }, arms: [{ rel: [-110, 20], hand: "open", bend: 1, straight: true }, { rel: [110, 30], hand: "open", bend: -1, straight: true }] })).svg + G("translate(" + f(260 - 60 * clamp((u - 1.2) / 1)) + " " + f(330 + 40 * clamp((u - 1.2) / 1)) + ") rotate(" + f(30 * u) + ")", R(-20, -14, 40, 28, "#7a4a2a", { w: 1.4 }))) + dust(t, 60, "#cfe4ff", .45, 6) + rain(t, 30, .2); });
  // 24 · listing to starboard: twenty, thirty, forty degrees
  shot(24, push([180, 336], [180, 340], 1.3, 1.25), function (u, d, t) { var l = lerp(20, 40, clamp(u / d)); return cutScene(t, .78, { water: .9, list: l, hlW: 1, slide: .3 }) + label(Math.round(l) + "°", 180, 170, u, .2, 40, "#ff6a4a"); });
  // 25 · people climbing the tilted stairs on their hands
  shot(25, push([180, 330], [180, 320], 1.05, 1.15), function (u, d, t) { var s = R(-220, -220, 800, 1300, "#2a2e36", { s: 0 }); s += G("rotate(-28 180 360)", R(40, 200, 280, 300, "#4a505c", { w: 2 }) + (function () { var g = ""; for (var k = 0; k < 10; k++) g += R(60, 220 + k * 26, 240, 8, "#6a707c", { w: 1 }); return g; })()); for (var i = 0; i < 3; i++) s += PERSON.front(Object.assign({}, PILG[i + 2], { x: 110 + i * 70, y: 440 - i * 40, s: .45, legs: "stand", lean: -20, colors: Object.assign({}, PILG[i + 2].colors), head: { tilt: -10 }, face: { eyes: 1.2, brows: "worried", mouth: "open", look: [0, -1] }, arms: [{ rel: [-60, -100], hand: "open", bend: 1, straight: true }, { rel: [50, -110], hand: "open", bend: -1, straight: true }] })).svg; return s + R(-220, -220, 800, 1300, "#000", { s: 0, op: .35 }) + dust(t, 30, "#cfe4ff", .3, 5); });
  // 26 · on the radio, the crew calling for help
  shot(26, push([180, 330], [180, 330], 1.0, 1.08), function (u, d, t) { return stormSea(t, 400, .5) + shipAt(180, 410, .55, t, { lit: 1, rot: 24 + Math.sin(t) }) + waves(t, 410, 12) + radioBar(t); });
  // 27 · the real radio: "a bad list to the right, twenty, thirty degrees"
  shot(27, push([180, 330], [180, 340], 1.05, 1.15), function (u, d, t) { return stormSea(t, 400, .6) + shipAt(180, 410, .55, t, { lit: 1, rot: 28 + Math.sin(t) }) + waves(t, 410, 12) + radioBar(t) + label("20–30°", 180, 200, u, .6, 30, "#ff6a4a"); });
  // 28 · that's the real voice; seconds later, on the same radio:
  shot(28, push([180, 330], [180, 330], 1.0, 1.05), function (u, d, t) { return stormSea(t, 400, .6) + shipAt(180, 410, .55, t, { lit: Math.sin(t * 14) > -.2, rot: 32 + Math.sin(t) }) + waves(t, 410, 12) + radioBar(t); });
  // 29 · the real radio: "we have a blackout"
  shot(29, push([180, 330], [180, 330], 1.05, 1.1), function (u, d, t) { var k = clamp((u - .8) / .3); return stormSea(t, 400, .6) + shipAt(180, 410, .55, t, { lit: k < 1, rot: 34 + Math.sin(t) }) + waves(t, 410, 12) + R(-220, -220, 800, 1300, "#000", { s: 0, op: .5 * k }) + radioBar(t); });
  // 30 · and at that moment… (the cliffhanger frame)
  shot(30, push([180, 334], [180, 336], 1.3, 1.36), function (u, d, t) { return cutScene(t, .78, { water: 1, list: 48 + 1 * Math.sin(t * 1.3), hlW: 1, slide: .5 }) + R(-220, -220, 800, 1300, "#000", { s: 0, op: .35 }); });
  // 31 · the bio line: the same frame, still creeping, and the pill
  shot(31, push([180, 336], [180, 338], 1.36, 1.42), function (u, d, t) { return cutScene(t, .78, { water: 1, list: 48 + 1 * Math.sin(t * 1.3), hlW: 1, slide: .5 }) + R(-220, -220, 800, 1300, "#000", { s: 0, op: .35 }); }, { pill: 1 });
  // 32 · back to the ship
  shot(32, push([180, 330], [180, 330], 1.0, 1.05), function (u, d, t) { return stormSea(t, 400, .6) + shipAt(180, 410, .55, t, { rot: 50 + Math.sin(t) }) + waves(t, 410, 12); });
  // 33 · 1:50: she rolled over and vanished from the radar screens
  shot(33, push([180, 334], [180, 380], 1.2, 1.0), function (u, d, t) { var k = ease((u - D(33) * .2) / 2.0), k2 = clamp((u - D(33) * .2 - 1.4) / 2.4); return night(t, WY) + cutS(180 + 26 * k, WY + 20 * k + 250 * k2, .62, t, { water: 1, list: lerp(50, 120, k), hlW: 1, slide: .6 }) + seaFront(t, WY, .7) + rain(t, 70, .35) + label("1:50", 180, 150, u, .3, 30, "#fff"); });
  // 34 · less than an hour from the first bang to the bottom
  shot(34, push([180, 320], [180, 310], 1.0, 1.1), function (u, d, t) { return R(-220, -220, 800, 1300, "#0c1426", { s: 0 }) + dust(t, 40, "#9fc4e6", .4, 3) + watch(180, 270, 80, t, { h: 1.0 + clamp(u / d) * .85, sec: u * 6 * 20 }) + label("1:00 ← 1:50", 180, 420, u, .5, 24, YEL); });
  // 35 · those who got out: freezing water, waves as high as a house
  shot(35, push([180, 330], [180, 320], 1.05, 1.15), function (u, d, t) { var s = stormNight(t, 300) + waves(t, 310, 18); for (var i = 0; i < 4; i++) s += swimmerN(60 + i * 80, 400 + (i % 2) * 40, .28, t, i); return s + rain(t, 80, .4) + label("موج قد البيت", 180, 160, u, .5, 22, "#fff"); });
  // 36 · the life rafts overturned; people clinging to anything that floated
  shot(36, push([180, 340], [180, 330], 1.0, 1.08), function (u, d, t) { var s = stormNight(t, 300) + waves(t, 310, 14) + liferaft(120, 380, .9, t) + G("translate(260 420) rotate(170)", liferaft(0, 0, .8, t)); for (var i = 0; i < 3; i++) s += swimmerN(80 + i * 100, 440, .26, t, i + 1); return s + rain(t, 70, .35); }, { foot: "raft", cap: "فيديو حقيقي · صباح 28 سبتمبر 1994" });
  // 37 · the first ship came fifty minutes after the call, then the helicopters (real footage)
  shot(37, push([180, 380], [180, 370], 1.0, 1.06), function (u, d, t) { return sky("skyDawnT") + R(-220, 400, 800, 500, "url(#seaDawn)", { s: 0 }) + waves(t, 410, 10) + liferaft(200, 440, .7, t) + label("50 دقيقة", 180, 360, u, .5, 22, YEL); }, { foot: "heli", cap: "فيديو حقيقي · الإنقاذ بالهليكوبتر، 28 سبتمبر 1994" });
  // 38 · the survivor: "I knew they were dying… but it was as if they were falling asleep" (synced)
  shot(38, push([180, 330], [180, 330], 1.05, 1.1), function (u, d, t) { var s = stormNight(t, 330) + waves(t, 340, 10); for (var i = 0; i < 3; i++) s += swimmerN(80 + i * 100, 440, .26, t, i); return s + recS(t, 66, SURV); }, { foot: "sleep", fw: 250, fy: 128, rot: 0, sync: 1, cap: "فيديو حقيقي · ناجي في فيلم سويدي" });
  // 39 · his real voice, in a Swedish film made after the disaster
  shot(39, push([180, 330], [180, 320], 1.0, 1.06), function (u, d, t) { return sky("skyDawnT") + R(-220, 400, 800, 500, "url(#seaDawn)", { s: 0 }) + waves(t, 410, 8) + liferaft(180, 440, .7, t); }, { foot: "winch", cap: "فيديو حقيقي · الإنقاذ من فيلم سويدي" });
  // 40 · of 989, only 137 survived
  shot(40, push([180, 320], [180, 330], 1.0, 1.12), function (u, d, t) { return night(t, 380) + seaFront(t, 381, .5) + bigNum("137", 180, 210, u, .5, 70, "#fff") + label("نجيوا من 989", 180, 256, u, 1, 20, YEL); });
  // 41 · more than 850 never came out
  shot(41, push([180, 320], [180, 330], 1.0, 1.1), function (u, d, t) { return night(t, 380) + seaFront(t, 381, .5) + bigNum("+850", 180, 220, u, .5, 70, "#ff6a4a") + label("ماطلعوش", 180, 266, u, 1, 20, "#fff"); });
  // 42 · back to the map: she lies here, about 40 km from Utö, about 80 m down
  shot(42, push([180, 260], [150, 250], 1.0, 1.5), function (u, d, t) { var w = wide(t, { uto: 1 }), g = w.g, p = g.project(WRK), q = g.project(UTO); return w.s + routeLine(g, ROUTE, 1, YEL, { w: 3 }) + xmark(p[0], p[1], .7, 1) + '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + '" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>' + label("~40 كم", (p[0] + q[0]) / 2 + 26, (p[1] + q[1]) / 2, u, D(42) * .4, 14, "#fff") + label("~80 متر تحت المية", p[0], p[1] + 34, u, D(42) * .7, 14, YEL); });
  // 43 · the bow visor, found on the bottom more than 1.5 km from the ship (the real photograph of it being lifted)
  shot(43, push([180, 330], [180, 320], 1.0, 1.06), function (u, d, t) { return R(-220, -220, 800, 1300, "url(#deepSea)", { s: 0 }) + rays(t, 200, -60, 1.6, 6, 600, .12) + dust(t, 40, "#bfe2ff", .5, 7) + photoCard("visor-lift-night2.jpg", 180, 230, 280, 210, -2, (u - .2) / .5, "صورة حقيقية · طلّعوا الباب من القاع") + label("+1.5 كم من العبّارة", 180, 410, u, D(43) * .4, 18, YEL); });
  // 44 · the investigation: the locks were weaker than waves this strong (the visor today, real)
  shot(44, push([180, 320], [180, 310], 1.0, 1.08), function (u, d, t) { return R(-220, -220, 800, 1300, "#1a1c22", { s: 0 }) + dust(t, 30, "#cfe4ff", .3, 2) + photoCard("visor-hangar.jpg", 180, 240, 290, 175, -2, (u - .2) / .5, "صورة حقيقية · الباب في مخزن في السويد") + label("الأقفال كانت أضعف", 180, 400, u, D(44) * .4, 20, "#ff6a4a"); });
  // 45 · the governments left her where she is: a grave, diving forbidden
  shot(45, push([180, 330], [180, 340], 1.0, 1.08), function (u, d, t) { return underSea(t) + G("", cutS(170, 420, .5, t, { list: 90, water: 1, hlW: 1, slide: .6 })) + R(-220, 300, 800, 300, "#0e4a72", { s: 0, op: .35 }) + R(-220, 462, 800, 200, "#c8b48a", { w: 1.4 }) + fish(t, 8, 200) + label("مقبرة", 180, 200, u, D(45) * .5, 30, "#fff"); });
  // 46 · 2020: a documentary filmed a hole in her side; the case reopened; the door was the cause
  shot(46, push([180, 330], [180, 320], 1.0, 1.06), function (u, d, t) { return R(-220, -220, 800, 1300, "#0a0e16", { s: 0 }) + dust(t, 30, "#cfe4ff", .3, 2) + photoCard("wreck-lift-2023c.jpg", 180, 230, 290, 193, -2, (u - .2) / .5, "صورة حقيقية · قطعة من العبّارة بتطلع للتحقيق الجديد") + label("السبب: الباب", 180, 410, u, D(46) * .6, 22, YEL); });
  // 47 · ferry rules changed so a ship stays afloat even with water on the car deck
  shot(47, push([180, 336], [180, 340], 1.3, 1.25), function (u, d, t) { return cutScene(t, .78, { water: .5, list: 3 * Math.sin(t), hlW: 1 }) + check(180, 160, 1.4, (u - D(47) * .5) / .4); });
  // 48 · twelve years later, in the Red Sea, Al-Salam 98 sank the same way
  shot(48, push([180, 320], [180, 320], 1.0, 1.1), function (u, d, t) { return night(t, 400) + ferryN(lerp(250, 170, u / d), 400, .5, t) + seaFront(t, 401, .55) + label("عبّارة السلام 98 · 2006", 180, 180, u, .6, 20, YEL); });
  // 49 · the call to comment: dawn over the Baltic
  shot(49, push([160, 350], [200, 300], 1.0, 1.4), function (u, d, t) { return sky("skyDawnT") + R(-220, 400, 800, 500, "url(#seaDawn)", { s: 0 }) + glints(t, 400, 40, "#f6d8b0") + G("translate(200 430)", R(-3, -26, 6, 26, "#f2c230", { w: 1.2 }) + Ci(0, 0, 8, "#f2c230", { w: 1.2 })) + dust(t, 40, "#ffe2c0", .5, 3); });

