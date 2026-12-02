// ── «يوم ما التجمع غرق» — drawings in the «اسكتش» hand. Real footage from this morning (2 Dec 2026) is laid over the render
// by ../compose.py from ../clips.json: the page draws the dark frame, the «فيديو حقيقي» tag and the credit around each hole.
// The car is the side-view sedan of «لو عربيتك وقعت في المية» (videos/car-water), drawn to real size: 540 units ≈ 4.5 m,
// so 1 cm ≈ 1.2 units. Ground at world y 560: 15 cm (the kerb) at 542, 30 cm (half the tyre) at 524, 60 cm (over the tyre) at 488.
// People: the shared person kit (videos/_templates/people/person.js).
var BODY = "#d8ccae", GLASS = "#cfdde3", WATER = "#5f8aa3", MUDW = "#7f8c88", SEAT = "#8a8173", ASPH = "#6a665e", ROCK = "#c9b58c", ROCK_D = "#a8925f";
var CAR_P = "M0 -42 L0 -80 Q4 -97 30 -101 L150 -114 L226 -170 Q240 -175 262 -175 L378 -173 L452 -124 L520 -119 Q540 -117 540 -96 L540 -44 L470 -42 A46 46 0 0 0 378 -42 L146 -42 A46 46 0 0 0 54 -42 Z";
var CABIN = "M150 -46 L156 -116 L230 -166 L374 -166 L442 -124 L442 -46 Z";
var WIN_F = "M164 -120 L232 -162 L296 -162 L296 -120 Z", WIN_R = "M306 -120 L306 -162 L372 -162 L436 -124 L436 -120 Z";
var GY = 560, CM = 1.2;
function lvl(cm) { return GY - cm * CM; }
function eout(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
function D(n) { return LN[n].end - LN[n].start; }
function cs(n, c) { return (LN[n].end - LN[n].start) * ((window.CHUNKS[n] || [])[c] || 0); }   // chunk start within its line (s)

function wheel(x, t, spin) { var a = (spin || 0) * t * 200, s = C(x, -38, 38, "#3a352e", 2.4) + C(x, -38, 24, "#a9a59c", 2) + C(x, -38, 7, INK, 0);
  for (var i = 0; i < 5; i++) { var b = (a + i * 72) * Math.PI / 180; s += '<path d="M' + f(x + Math.cos(b) * 8) + ' ' + f(-38 + Math.sin(b) * 8) + ' L' + f(x + Math.cos(b) * 21) + ' ' + f(-38 + Math.sin(b) * 21) + '" stroke="' + INK + '" stroke-width="3"/>'; } return s; }
// the car from the side. o: {x (centre), gy (ground under the wheels), pitch, t, spin, hl: part to light ("intake"|"engine"|"tyre"), suv}
function car(o) {
  var t = o.t || 0, g = "", sx = o.suv ? 1.06 : 1, sy = o.suv ? 1.22 : 1;
  g += '<ellipse cx="270" cy="2" rx="250" ry="7" fill="' + INK + '" opacity="' + (o.wet ? 0 : .14) + '"/>';
  g += G("translate(0 0) scale(1 " + sy + ")", P(CAR_P, o.col || BODY, 2.6) + '<path d="' + CAR_P + '" fill="url(#hatch)" opacity=".3"/>' + P(CABIN, "#efe6d2", 1.6) +
    P("M212 -66 L276 -66 L280 -52 L214 -50 Z", SEAT, 1.4) + P("M272 -66 L292 -146 Q300 -150 304 -142 L292 -58 Z", SEAT, 1.4) + P("M350 -64 L420 -64 L424 -50 L352 -48 Z", SEAT, 1.4) + P("M414 -64 L428 -140 Q436 -144 440 -136 L432 -56 Z", SEAT, 1.4) +
    '<ellipse cx="194" cy="-104" rx="6" ry="22" transform="rotate(-24 194 -104)" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
    P(WIN_F, GLASS, 2.2, ' fill-opacity=".55"') + P(WIN_R, GLASS, 2.2, ' fill-opacity=".55"') + R(296, -164, 10, 120, o.col || BODY, 2) +
    '<path d="M156 -118 L152 -48 M296 -118 L296 -46 M444 -122 L440 -60" stroke="' + INK + '" stroke-width="1.8" fill="none"/>' + R(254, -100, 22, 6, INK, 0, 3) + R(398, -100, 22, 6, INK, 0, 3) +
    P("M4 -86 L24 -94 L26 -84 L6 -80 Z", "#f4efe3", 1.4) + R(528, -110, 12, 16, ORANGE, 1.4));
  // the engine bay cut open (front, left): block, piston, the air intake low behind the bumper
  if (o.bay) {
    var k = clamp(o.bay); g += G("", P("M14 -50 L14 -92 L140 -108 L146 -50 Z", "#efe6d2", 1.6) + R(52, -96, 70, 42, "#9a9284", 2, 3) + R(62, -88, 16, 26, "#cfc6b4", 1.6) + R(90, -88, 16, 26, "#cfc6b4", 1.6) +
      P("M30 -60 Q22 -60 22 -70 L22 -86 L52 -86", "none", 5) + C(30, -58, 7, o.hl === "intake" ? ORANGE : "#5e5648", 2), k);
  }
  g += wheel(100, t, o.spin) + wheel(424, t, o.spin);
  if (o.hl === "tyre") g += C(100, -38, 41, "none", 0) + '<circle cx="100" cy="-38" r="42" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="424" cy="-38" r="42" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
  return G("translate(" + f(o.x) + " " + f(o.gy - 90 + 90) + ") rotate(" + f(o.pitch || 0) + " 0 -60) translate(" + f(-270 * sx) + " 0) scale(" + sx + " 1)", g);
}
// the street from the side: asphalt, a kerb (15 cm) on the left and right, the ground cut below
function street(x0, x1) {
  return R(-400, GY, 1440, 400, "#d9cba8", 2.4) + '<rect x="-400" y="' + GY + '" width="1440" height="400" fill="url(#hatch)" opacity=".5"/>' + R(-400, GY, 1440, 12, ASPH, 2) +
    R(-400, GY - 18, 130 + (x0 || 0), 18, "#c8bea9", 2) + R(560 + (x1 || 0), GY - 18, 600, 18, "#c8bea9", 2);
}
// flood water at world y, seen from the side at eye level, running to the right at speed v (px/s)
function flood(y, t, v, op, bot) {
  v = v == null ? 30 : v; var top = "M-400 " + f(y); for (var x = -400; x <= 1040; x += 12) top += " L" + x + " " + f(y + 3.5 * Math.sin((x - t * v) * .045));
  return '<path d="' + top + ' L1040 ' + (bot || 1400) + ' L-400 ' + (bot || 1400) + ' Z" fill="' + MUDW + '" opacity="' + (op || .6) + '"/><path d="' + top + '" stroke="#e8eef0" stroke-width="3" fill="none"/>';
}
function current(y, t, n, v) { var s = ""; for (var i = 0; i < n; i++) { var x = ((t * (v || 120) + i * 1440 / n) % 1440) - 400; s += '<path d="M' + f(x) + ' ' + f(y + i % 2 * 26) + ' h46 l-12 -8 M' + f(x + 46) + ' ' + f(y + i % 2 * 26) + ' l-12 8" stroke="#fff" stroke-width="3" fill="none" opacity=".75"/>'; } return s; }
// a measuring staff standing in the street: 0 … 70 cm, the marks that matter in colour
function staff(x, k, on) {
  if (k <= 0) return ""; var s = R(x - 9, lvl(72), 18, 72 * CM, "#f4efe3", 1.8);
  for (var c = 0; c <= 70; c += 5) s += '<path d="M' + (x - 9) + ' ' + f(lvl(c)) + ' h' + (c % 10 ? 7 : 12) + '" stroke="' + INK + '" stroke-width="1.4"/>';
  [[15, OLIVE], [30, ORANGE], [60, "#9b2f22"]].forEach(function (m) { if (!on || on.indexOf(m[0]) >= 0) s += '<path d="M' + (x - 9) + ' ' + f(lvl(m[0])) + ' h18" stroke="' + m[1] + '" stroke-width="3.4"/>' + T(m[0] + " سم", x + 18, lvl(m[0]) + 6, 15, m[1], 800, "start"); });
  return appear(k, s);
}
// a real photo in a white mat with tape; the image is ../media/<file>
function photo(file, x, y, w, h, rot, k, cap) {
  k = clamp(k); if (k <= 0) return "";
  return G('translate(' + f(x) + ' ' + f(y + (1 - eout(k)) * 18) + ') rotate(' + f(rot) + ')',
    R(-w / 2 - 10, -h / 2 - 10, w + 20, h + 46, "#f7f2e6", 1.8) + '<image href="../media/' + file + '" x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"/>' +
    R(-w / 2, -h / 2, w, h, "none", 1.4) + R(-36, -h / 2 - 22, 72, 22, "#e9d9a6", 0, 0, ' opacity=".85" transform="rotate(-4)"') +
    T(cap || "صورة حقيقية", 0, h / 2 + 26, 17, "#3a3428", 800), k);
}
// the frame a real clip plays in (compose.py fills the dark hole). VREC: the hole in panel units (camera still at 320, 393, 1)
var VREC = [36, 40, 568, 610];
function clipFrame(tag, credit, k, t) {
  k = clamp(k == null ? 1 : k); var x = VREC[0], y = VREC[1], w = VREC[2], h = VREC[3];
  return G("", R(x - 12, y - 12, w + 24, h + 24, "#f7f2e6", 2) + R(x, y, w, h, "#1b1d22", 0) + T(tag, 320, y + h + 52, 24, INK, 800) + T(credit, 320, y + h + 86, 17, "#7a705f", 600), k);
}
// a slab of ground cut open: rock layers, sand on top, the surface at y
function rockCut(y, x0, x1) {
  var s = R(x0, y, x1 - x0, 500, ROCK, 2.4) + '<rect x="' + x0 + '" y="' + y + '" width="' + (x1 - x0) + '" height="500" fill="url(#hatch)" opacity=".55"/>';
  for (var i = 0; i < 4; i++) { var yy = y + 46 + i * 52, d = "M" + x0 + " " + yy; for (var x = x0; x <= x1; x += 40) d += " L" + x + " " + f(yy + 6 * Math.sin(x * .03 + i)); s += '<path d="' + d + '" stroke="' + ROCK_D + '" stroke-width="2" fill="none"/>'; }
  for (var j = 0; j < 14; j++) s += '<path d="M' + f(x0 + hash(j) * (x1 - x0)) + ' ' + f(y + 30 + hash(j + 9) * 220) + ' l14 -6 l10 10 l-16 6 Z" fill="' + ROCK_D + '" stroke="' + INK + '" stroke-width="1.2"/>';
  return s;
}
function rain(t, n, x0, x1, y0, y1, k) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 1.3 + hash(i)) % 1, x = x0 + hash(i + 3) * (x1 - x0) - p * 30, y = y0 + p * (y1 - y0); s += '<path d="M' + f(x) + ' ' + f(y) + ' l-6 18" stroke="' + BLUE + '" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>'; } return k == null ? s : G("", s, k); }
function lampPost(x, y, h, zap, t) {
  var s = R(x - 5, y - h, 10, h, "#7c7468", 2) + P("M" + x + " " + (y - h) + " q40 -10 60 10", "none", 5) + R(x + 52, y - h + 6, 26, 10, "#f4efe3", 1.8);
  if (zap) { var j = Math.sin(t * 30) > 0 ? 1 : .55; s += G("", '<path d="M' + (x + 4) + ' ' + (y - 40) + ' l26 -14 l-10 16 l28 -12" stroke="#e2b93b" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M' + (x - 4) + ' ' + (y - 30) + ' l-24 -10 l8 14 l-26 -8" stroke="#e2b93b" stroke-width="5" fill="none" stroke-linejoin="round"/>', zap * j); }
  return s;
}
// a person standing (front), worried or calm, with the shared kit
function stander(x, floorY, s, t, o) {
  o = o || {}; var P0 = PERSON.front({ x: x, y: floorY - 208 * s, s: s, legs: "stand", outfit: o.outfit || "casual", breath: (Math.sin(t * 1.7) + 1) / 2, head: { tilt: 3 * Math.sin(t * .8), turn: o.turn || 0 },
    arms: o.arms || [{ rel: [-6, 150], bend: -1, hand: "relaxed" }, { rel: [6, 150], bend: 1, hand: "relaxed" }],
    face: { eyes: (t % 3.7) < .12 ? .1 : (o.eyes || 1), brows: o.brows || "neutral", mouth: o.mouth || "neutral", look: o.look || [0, 0] } });
  return P0.svg;
}
function walker(x, floorY, s, t, o) {
  o = o || {}; var w = Object.assign({ x: x, y: 0, s: s, dir: o.dir || 1, outfit: o.outfit || "casual", breath: (Math.sin(t * 1.6) + 1) / 2, face: { eyes: 1, brows: o.brows || "worried", mouth: o.mouth || "neutral" } }, PERSON.walkPose(t * 5, 1));
  w.y = PERSON.sideHipY(w, floorY); return PERSON.side(w).svg;
}
function stopwatch(x, y, r, k) {
  var a = -Math.PI / 2 + k * Math.PI * 2, s = C(x, y, r, "#f4efe3", 3) + R(x - 8, y - r - 14, 16, 12, INK, 0) + C(x, y, 4, INK, 0);
  for (var i = 0; i < 12; i++) { var b = i * Math.PI / 6; s += '<path d="M' + f(x + Math.cos(b) * r * .82) + ' ' + f(y + Math.sin(b) * r * .82) + ' L' + f(x + Math.cos(b) * r * .94) + ' ' + f(y + Math.sin(b) * r * .94) + '" stroke="' + INK + '" stroke-width="2"/>'; }
  return s + '<path d="M' + x + ' ' + y + ' L' + f(x + Math.cos(a) * r * .78) + ' ' + f(y + Math.sin(a) * r * .78) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>';
}
function uturn(x, y, k, col) { return draw("M" + x + " " + y + " h-120 a50 50 0 0 1 0 -100 h80", k, col || ORANGE, 7) + (k > .95 ? P("M" + (x - 34) + " " + (y - 116) + " l26 16 l-26 16", col || ORANGE, 0) : ""); }
function key(x, y, s) { return G("translate(" + x + " " + y + ") scale(" + s + ")", C(0, 0, 26, "#cfc6b4", 2.4) + C(0, 0, 9, PAPER, 2) + R(24, -7, 70, 14, "#cfc6b4", 2.2) + R(70, 7, 8, 12, "#cfc6b4", 2) + R(54, 7, 8, 10, "#cfc6b4", 2)); }
function sink(x, y, s, lv) { return G("translate(" + x + " " + y + ") scale(" + s + ")", P("M-70 -40 L70 -40 L56 40 L-56 40 Z", "#f4efe3", 2.4) + G("", '<clipPath id="sk"><path d="M-70 -40 L70 -40 L56 40 L-56 40 Z"/></clipPath><rect clip-path="url(#sk)" x="-80" y="' + f(40 - 80 * lv) + '" width="160" height="80" fill="' + WATER + '" opacity=".7"/>') + R(-6, -70, 12, 30, "#a9a59c", 2) + P("M-6 -70 h40 v12", "none", 6) + cross(0, 46, .5, 1)); }
function steps4(x, y, cur, sc) {
  var names = ["الحزام", "الشباك", "العيال", "اطلع"], s = "";
  names.forEach(function (n, i) { var cx = x + (1.5 - i) * 120 * sc, c = i === cur, lit = i < cur;
    s += G("translate(" + f(cx) + " " + y + ") scale(" + sc * (c ? 1.12 : 1) + ")", '<rect x="-52" y="-46" width="104" height="92" rx="10" fill="' + (c ? ORANGE : lit ? "#f4ecdb" : PAPER) + '" stroke="' + INK + '" stroke-width="2.4"/>' + N(String(i + 1), 0, -4, 34, c ? "#fff" : INK) + T(n, 0, 32, 21, c ? "#fff" : INK, 800)); });
  return s;
}
function pill(x, y, k) { k = pop(k); if (k <= 0) return ""; return G("translate(" + x + " " + y + ") scale(" + f(k) + ")", R(-150, -34, 300, 68, "#f3c53a", 2.6, 34) + T("اللينك في البايو ↑", 0, 11, 30, INK, 800)); }
var IMGS = ["microbus-push.jpg", "cars-submerged.jpg", "parking-night.jpg", "office-flood.jpg"];
IMGS.forEach(function (n) { var im = new Image(); im.src = "../media/" + n; });   // warm the cache so the first frame of a photo isn't blank

// ── the scenes ─────────────────────────────────────────────────────────────────────────────────────────────────────
var CAM = still(320, 393, 1);
function carScene(t, cm, o) {
  o = o || {}; var s = paper() + street() + car({ x: o.x || 320, gy: GY, t: t, pitch: o.pitch || 0, spin: o.spin, hl: o.hl, bay: o.bay, suv: o.suv });
  if (cm > 0) s += flood(lvl(cm), t, o.v == null ? 30 : o.v, .55, GY + 6);
  return s;
}

// line 4: Teseen street this morning — real clip (microbuses ploughing through)
shot(4, CAM, function (u, d, t) { return paper() + clipFrame("فيديو حقيقي · شارع التسعين · النهاردة", "المصدر: المنصة", at(u, 0, .3), t); });
// line 5: water past half a metre — a man standing in it up to above the knee; then the villas and garages (real clip)
shot([5, 0], fly([320, 420, 1.0], [320, 500, 1.25], 1.8), function (u, d, t) {
  var fl = 640, s = paper() + R(-400, fl, 1440, 200, "#d9cba8", 2.4) + stander(320, fl, 1.05, t, { brows: "worried", mouth: "o", outfit: "office", arms: [{ rel: [-40, 110], bend: -1, hand: "open" }, { rel: [40, 110], bend: 1, hand: "open" }] });
  s += flood(fl - 126 * at(u, .1, 1.2), t, 25, .62, fl + 4) + measure(520, fl, 520, fl - 126, at(u, .5, .5), "50 سم", 22);
  return s + tag("نص متر", 140, 300, at(u, .8, .4), 30, ORANGE);
});
shot([5, 1], CAM, function (u, d, t) { return paper() + clipFrame("فيديو حقيقي · مية داخلة فيلا", "المصدر: المصري اليوم", at(u, 0, .3), t); });
// line 6: the microbus pushed by its passengers (real photo); then 20 minutes became 100
shot([6, 0], CAM, function (u, d, t) { var z = 1 + .04 * clamp(u / 4); return paper() + G("translate(320 360) scale(" + f(z) + ") translate(-320 -360)", photo("microbus-push.jpg", 320, 340, 560, 316, -1.5, at(u, 0, .5), "صورة حقيقية · التجمع الخامس · صدى البلد")); });
shot([6, 2], CAM, function (u, d, t) {
  var k = at(u, .1, 1.6), m = Math.round(lerp(20, 100, k));
  return paper() + stopwatch(320, 330, 150, (m % 60) / 60) + N(m + "", 320, 590, 96, k > .98 ? ORANGE : INK) + T("دقيقة", 320, 640, 30, INK, 800) +
    G("", T("بدل 20", 150, 120, 30, "#7a705f", 800) + '<path d="M95 112 H205" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .2, .3));
});
// line 7: why New Cairo every winter? the plateau, from the side
shot(7, fly([320, 393, 1.0], [320, 430, 1.1], 1.8), function (u, d, t) {
  var s = paper() + rockCut(470, -400, 1040) + R(60, 380, 90, 90, "#e3d7bd", 2) + R(170, 350, 70, 120, "#e3d7bd", 2) + R(420, 390, 120, 80, "#e3d7bd", 2) + rain(t, 30, -100, 740, 40, 460);
  return s + N("؟", 320, 280, 130, ORANGE) + T("التجمع", 320, 120, 30, INK, 800);
});
// line 8: on a desert plateau, rock that doesn't drink the water
shot([8, 0], CAM, function (u, d, t) {
  return paper() + rockCut(430, -400, 1040) + rain(t, 30, -100, 740, 40, 420) + label(200, 470, 120, 610, "هضبة صحراوية", OLIVE, at(u, .3, .5), 22) + measure(560, 430, 560, 700, at(u, .4, .5), "صخر", 20);
});
shot([8, 1], CAM, function (u, d, t) {
  var s = paper() + rockCut(430, -400, 1040) + rain(t, 30, -100, 740, 40, 420) + flood(430 - 14 * at(u, 0, 1.2), t, 40, .55, 432);
  for (var i = 0; i < 3; i++) s += cross(170 + i * 150, 520, .9, at(u, .5 + i * .2, .3)) + arrow(170 + i * 150, 440, 170 + i * 150, 500, BLUE, 4, at(u, .1 + i * .2, .3));
  return s + tag("مبيشربش", 320, 650, at(u, .8, .4), 30, ORANGE);
});
// line 9: no rain drains; the water runs downhill and pools in the lowest spot
shot([9, 0], fly([320, 393, 1.0], [320, 420, 1.0], .1), function (u, d, t) {
  var road = "M-400 330 L80 360 L240 520 L400 520 L560 360 L1040 330 L1040 1200 L-400 1200 Z";
  var s = paper() + P(road, "#d9cba8", 2.4) + '<path d="' + road + '" fill="url(#hatch)" opacity=".45"/>' + '<path d="M-400 330 L80 360 L240 520 L400 520 L560 360 L1040 330" stroke="' + ASPH + '" stroke-width="10" fill="none"/>';
  s += G("translate(320 520)", R(-40, 0, 80, 40, "#9a9284", 2) + '<path d="M-30 6 v28 M-15 6 v28 M0 6 v28 M15 6 v28 M30 6 v28" stroke="' + INK + '" stroke-width="2"/>', 1) + cross(320, 540, 1.1, at(u, .3, .4));
  return s + T("مفيش بلاعة مطر", 320, 640, 28, ORANGE, 800);
});
shot([9, 2], CAM, function (u, d, t) {
  var road = "M-400 330 L80 360 L240 520 L400 520 L560 360 L1040 330 L1040 1200 L-400 1200 Z", lv = 520 - 110 * at(u, 0, 2.4);
  var s = paper() + P(road, "#d9cba8", 2.4) + '<path d="' + road + '" fill="url(#hatch)" opacity=".45"/>';
  s += '<clipPath id="pool"><path d="M80 360 L240 520 L400 520 L560 360 Z"/></clipPath><g clip-path="url(#pool)">' + R(0, lv, 640, 300, MUDW, 0, 0, ' opacity=".7"') + '<path d="M0 ' + f(lv) + ' H640" stroke="#e8eef0" stroke-width="3"/></g>';
  s += '<path d="M-400 330 L80 360 L240 520 L400 520 L560 360 L1040 330" stroke="' + ASPH + '" stroke-width="10" fill="none"/>' + rain(t, 26, -100, 740, 40, 330);
  s += wave(-60, 300, 190, 440, t, BLUE, 6, 40, at(u, 0, .5), 4) + wave(700, 300, 450, 440, t, BLUE, 6, 40, at(u, 0, .5), 4);
  return s + label(320, 480, 320, 650, "أوطى حتة", ORANGE, at(u, .6, .5), 24);
});
// line 10: like a sink with no drain
shot(10, CAM, function (u, d, t) { return paper() + sink(320, 400, 2.4, .3 + .5 * at(u, 0, 1)) + T("حوض مالوش بلاعة", 320, 640, 32, INK, 800); });
// line 11: if it happens again — look at how deep the water is (the staff next to the car)
shot([11, 0], CAM, function (u, d, t) { return carScene(t, 8, { v: 20 }) + stander(560, GY, .62, t, { brows: "worried", look: [-1, 0], turn: -.5 }); });
shot([11, 2], fly([320, 393, 1.0], [330, 450, 1.45], 1.8), function (u, d, t) { return carScene(t, 8, { v: 20 }) + staff(600, at(u, .2, .5)); });
// line 12: up to the kerb, 15 cm — you can cross, first gear, slowly, without stopping
shot([12, 0], CAM, function (u, d, t) { return carScene(t, 15, { v: 20 }) + staff(600, 1, [15]) + label(150, 545, 150, 380, "لحد الرصيف", OLIVE, at(u, .2, .5), 22); });
shot([12, 2], CAM, function (u, d, t) { var x = lerp(250, 380, clamp(u / 4)); return carScene(t, 15, { x: x, spin: .25, v: 20 }) + check(320, 180, 1.6, at(u, .3, .4), OLIVE); });
shot([12, 3], fly([320, 393, 1.0], [300, 330, 1.35], 1.8), function (u, d, t) {
  var x = lerp(380, 450, clamp(u / 4)); return carScene(t, 15, { x: x, spin: .25, v: 20 }) + iconBox(130, 150, 120, N("1", 0, 26, 80, OLIVE) + T("غيار", 0, 62, 22, INK, 800), at(u, .1, .3));
});
shot([12, 4], CAM, function (u, d, t) { var x = lerp(450, 520, clamp(u / 4)); return carScene(t, 15, { x: x, spin: .2, v: 20 }) + tag("بالراحة… ومتقفش", 320, 170, at(u, .1, .4), 30, OLIVE); });
// line 13: don't rush — the bow wave climbs back into the engine
shot([13, 0], CAM, function (u, d, t) {
  var x = lerp(160, 340, clamp(u / 2.5)), s = carScene(t, 15, { x: x, spin: 1.2, v: 20 }), b = x - 285, h = 46 * clamp(u / 1);
  return s + P("M" + f(b - 80) + " " + lvl(15) + " Q" + f(b - 30) + " " + f(lvl(15) - h) + " " + f(b + 10) + " " + f(lvl(15) - h * .5), WATER, 2.2, ' fill-opacity=".75"') + cross(320, 200, 1.4, at(u, .6, .3));
});
shot([13, 1], fly([320, 393, 1.0], [150, 470, 2.0], 1.8), function (u, d, t) {
  var s = carScene(t, 15, { x: 340, bay: 1, hl: "intake", v: 20 }), b = 55, h = 50;
  s += P("M" + (b - 60) + " " + lvl(15) + " Q" + (b - 20) + " " + (lvl(15) - h) + " " + (b + 20) + " " + (lvl(15) - h * .6), WATER, 2.2, ' fill-opacity=".75"');
  return s + arrow(40, 520, 92, 502, BLUE, 4, at(u, 1.6, .4)) + label(92, 500, 150, 600, "فتحة هوا الموتور", OLIVE, at(u, 2, .5), 18);
});
// line 14: half the tyre, 30 cm — turn back, don't go in
shot([14, 0], CAM, function (u, d, t) { return carScene(t, 30 * at(u, 0, 1.2), { hl: "tyre", v: 25 }) + staff(600, 1, [15, 30]); });
shot([14, 2], CAM, function (u, d, t) { return carScene(t, 30, { v: 25 }) + staff(600, 1, [30]) + uturn(400, 330, at(u, .1, .9)) + tag("ارجع", 320, 150, at(u, .2, .3), 48, ORANGE); });
// line 15: «30 cm can do something you can't imagine» — the real photo of the submerged cars
shot(15, CAM, function (u, d, t) { var z = 1 + .05 * clamp(u / 4); return paper() + G("translate(320 360) scale(" + f(z) + ") translate(-320 -360)", photo("cars-submerged.jpg", 320, 330, 570, 322, 1.2, at(u, 0, .5), "صورة حقيقية · التجمع الخامس · صدى البلد")) + N("؟", 560, 640, 110, ORANGE); });
// line 16: the bio line — the drawing blurs, a hand taps the link
shot(16, CAM, function (u, d, t) {
  var tap = (u % 1.1) < .18 ? 1 : 0, w = [340, 560 + 8 * tap];
  var s = paper() + '<g style="filter:blur(7px)">' + photo("cars-submerged.jpg", 320, 330, 570, 322, 1.2, 1, "") + '</g>' + R(-400, -400, 1440, 1600, PAPER, 0, 0, ' opacity=".35"');
  s += pill(320, 420, at(u, .1, .5)) + G("", PERSON.hand(w, -Math.PI / 2 - .25, "point", 1, 2.4), at(u, .3, .3));
  if (tap) s += '<circle cx="' + (w[0] - 8) + '" cy="' + (w[1] - 98) + '" r="26" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity=".7"/>';
  return s;
});
// line 17: back to 30 cm
shot(17, CAM, function (u, d, t) { return carScene(t, 30, { v: 25 }) + staff(600, 1, [30]); });
// line 18: cars start to float; the water reaches the air intake and the engine breaks inside
shot([18, 0], CAM, function (u, d, t) { var lift = 10 * at(u, 0, 1.2) + 2 * Math.sin(t * 1.4); return paper() + street() + car({ x: 320, gy: GY - lift, t: t, pitch: -1.5 * Math.sin(t * .9) }) + flood(lvl(30), t, 25, .55) + arrow(200, 560, 200, 480, BLUE, 5, at(u, .3, .4)) + arrow(440, 560, 440, 480, BLUE, 5, at(u, .4, .4)); });
shot([18, 1], fly([320, 393, 1.0], [140, 480, 2.1], 1.8), function (u, d, t) { return carScene(t, 30, { bay: 1, hl: "intake", v: 25 }); });
shot([18, 3], CAM, function (u, d, t) {
  var k = at(u, .2, .6), s = paper() + G("translate(320 380) scale(2.6)", R(-70, -60, 140, 110, "#9a9284", 2.4, 6) + R(-20, -40 + 18 * k, 40, 50, "#cfc6b4", 2) + R(-26, -44, 52, 8, "#5e5648", 0) + '<path d="M0 ' + f(10 + 18 * k) + ' L' + f(6 * k) + ' 60" stroke="' + INK + '" stroke-width="6"/>' +
    R(-20, -52, 40, 10, WATER, 1.5, 0, ' opacity=".8"'));
  return s + G("", '<path d="M300 520 l20 -24 l-6 22 l22 -18" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>', k) + T("المية مبتتضغطش", 320, 650, 28, ORANGE, 800);
});
// line 19: stalled in the water — don't crank it again
shot(19, CAM, function (u, d, t) { return paper() + key(260, 380, 2.2) + cross(330, 380, 2, at(u, .4, .4)) + T("ما تدوّرهاش تاني", 320, 600, 34, ORANGE, 800); });
// line 20: over the tyre, 60 cm, running water — it carries the car away (drawing, then the real current)
shot([20, 0], CAM, function (u, d, t) { return carScene(t, 60 * at(u, 0, 1.2), { v: 60 }) + staff(600, 1, [60]); });
shot([20, 2], CAM, function (u, d, t) { return carScene(t, 60, { v: 140 }) + current(500, t, 6, 160); });
shot([20, 3], CAM, function (u, d, t) { return paper() + clipFrame("فيديو حقيقي · مية جارية في التسعين", "المصدر: المنصة", at(u, 0, .3), t); });
// line 21: forget the car, get out, climb to high ground, stay away from lamp posts
shot([21, 0], CAM, function (u, d, t) { var dx = 260 * clamp(u / 4); return paper() + street() + car({ x: 320 + dx, gy: GY - 30, t: t, pitch: 4 + 2 * Math.sin(t) }) + flood(lvl(60), t, 140, .6) + current(510, t, 6, 160) + cross(320 + dx, 300, 1.3, at(u, .3, .3)); });
shot([21, 1], CAM, function (u, d, t) {
  var hill = "M-400 700 L200 700 L520 420 L1040 420 L1040 1200 L-400 1200 Z", k = clamp(u / 4), x = lerp(160, 470, k), fy = x < 200 ? 700 : x < 520 ? lerp(700, 420, (x - 200) / 320) : 420;
  return paper() + P(hill, "#d9cba8", 2.4) + '<path d="' + hill + '" fill="url(#hatch)" opacity=".45"/>' + flood(640, t, 60, .55) + walker(x, fy, .62, t, { dir: 1 }) + T("حتة عالية", 560, 380, 26, OLIVE, 800);
});
shot([21, 3], CAM, function (u, d, t) { return paper() + R(-400, 600, 1440, 300, "#d9cba8", 2.4) + flood(560, t, 30, .55) + lampPost(250, 600, 420, 1, t) + cross(250, 300, 1.8, at(u, .3, .4)) + stander(500, 600, .78, t, { brows: "worried", mouth: "o", turn: -.4 }); });
// line 22: water at the window and you're inside — belt, window, kids, out
shot([22, 0], CAM, function (u, d, t) { return carScene(t, 110, { v: 30 }) + T("المية عند الشباك", 320, 160, 30, BLUE, 800); });
shot([22, 1], CAM, function (u, d, t) { var cur = Math.min(3, Math.floor(u / .8)); return paper() + steps4(320, 380, cur, 1) + T("زي حلقة «لو عربيتك وقعت في المية»", 320, 560, 20, "#7a705f", 700); });
shot([22, 2], CAM, function (u, d, t) { var cur = Math.min(3, 2 + Math.floor(u / 1)); return paper() + steps4(320, 380, cur, 1) + T("زي حلقة «لو عربيتك وقعت في المية»", 320, 560, 20, "#7a705f", 700); });
// line 23: the parked car — at the first rain warning, take it up from the garage to a high street
shot([23, 0], CAM, function (u, d, t) { return paper() + photo("parking-night.jpg", 320, 330, 560, 320, -1, at(u, 0, .5), "صورة حقيقية · التجمع الخامس · إيجي إن"); });
shot([23, 1], CAM, function (u, d, t) { return paper() + G("translate(320 330)", R(-150, -110, 300, 190, "#f4efe3", 3, 12) + T("⚠", 0, -20, 80, ORANGE, 800) + T("تحذير: أمطار غزيرة", 0, 50, 28, INK, 800)) + rain(t, 24, -100, 740, 40, 700); });
shot([23, 2], CAM, function (u, d, t) {
  var k = clamp((u - .2) / 3), x = lerp(120, 470, k), y = k < .45 ? 640 : lerp(640, 380, (k - .45) / .55), p = k > .45 && k < 1 ? -18 : 0;
  var s = paper() + R(-400, 380, 1440, 600, "#d9cba8", 2.4) + '<rect x="-400" y="380" width="1440" height="600" fill="url(#hatch)" opacity=".45"/>' + R(-400, 380, 560, 300, "#c3b693", 2) + P("M160 640 L360 380 L420 380 L220 640 Z", "#bfb08c", 2);
  s += T("الجراج", 60, 470, 24, INK, 800) + flood(640 - 30 * at(u, 1, 2), t, 20, .5) + G("translate(" + f(x) + " " + f(y) + ") rotate(" + p + ") scale(.45)", car({ x: 0, gy: 0, t: t, spin: 1 }));
  return s + arrow(220, 600, 380, 400, OLIVE, 5, at(u, .3, .5)) + T("شارع عالي", 520, 340, 26, OLIVE, 800);
});
// line 24: the myth — a tall car doesn't float. No: 60 cm of running water lifts almost any car
shot([24, 0], CAM, function (u, d, t) { return paper() + street() + car({ x: 320, gy: GY, t: t, suv: 1, col: "#c8b98f" }) + T("العربية العالية", 320, 200, 30, INK, 800); });
shot([24, 2], CAM, function (u, d, t) { return paper() + street() + car({ x: 320, gy: GY, t: t, suv: 1, col: "#c8b98f" }) + cross(320, 360, 3, at(u, 0, .4)) + T("لأ.", 320, 200, 60, ORANGE, 800); });
shot([24, 3], CAM, function (u, d, t) { var lift = 22 * at(u, .2, 1.4) + 3 * Math.sin(t * 1.3), dx = 160 * clamp((u - 1) / 3); return paper() + street() + car({ x: 320 + dx, gy: GY - lift, t: t, suv: 1, col: "#c8b98f", pitch: 3 * Math.sin(t * .9) }) + flood(lvl(60), t, 140, .58) + current(510, t, 6, 160) + staff(80, 1, [60]); });
// line 25: the recap — three levels, each in its own little window
function mini(cx, cy, cm, t, v, k) {
  if (k <= 0) return ""; var id = "mn" + (++CLIPN), w = 190, h = 150;
  return G("", '<clipPath id="' + id + '"><rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    G("translate(" + cx + " " + cy + ") scale(.34) translate(-320 -500)", carScene(t, cm, { v: v })) + '</g>' + R(cx - w / 2, cy - h / 2, w, h, "none", 2.2), k);
}
shot(25, CAM, function (u, d, t) {
  var s = paper(), L = [[1, 15, "15 سم", "عدّي بالراحة", OLIVE, 20], [2, 30, "30 سم", "ارجع", ORANGE, 25], [3, 60, "60 سم", "انجى بنفسك", "#9b2f22", 90]];
  L.forEach(function (c, i) { var y = 150 + i * 205, k = at(u, cs(25, c[0]), .4);
    s += mini(200, y, c[1], t, c[5], k) + G("", T(c[2], 440, y - 8, 34, c[4], 800) + T(c[3], 440, y + 34, 28, c[4], 800), k) + (i ? "" : check(560, y, 1, k, OLIVE)); });
  return s;
});
// line 26: the odd fact — every 30 cm of water takes about 700 kg off the car's weight
shot(26, fly([320, 393, 1.0], [320, 420, 1.12], 1.8), function (u, d, t) {
  var k = at(u, .3, 2), lift = 16 * k + 2 * Math.sin(t * 1.3);
  return paper() + street() + car({ x: 320, gy: GY - lift, t: t }) + flood(lvl(30), t, 25, .5, GY + 6) + arrow(320, 590, 320, 470, BLUE, 7, at(u, .2, .5)) +
    bigNum(count(700, k), "كيلو", 320, 220, at(u, .2, .3), ORANGE, 84) + T("بتشيلهم المية مع كل 30 سم", 320, 300, 24, INK, 800);
});

// ── intro (hook card): the real clips play in the art box; the page draws the frame, the tag and the credit ─────
SCENE.intro = function (svg, t, li) {
  var x = 24, y = 14, w = 560, h = 566;
  var cred = ["المصدر: المنصة", "المصدر: المنصة", "المصدر: فيسبوك"][li] || "";
  return R(x - 10, y - 10, w + 20, h + 20, "#f7f2e6", 2) + R(x, y, w, h, "#1b1d22", 0) + T("فيديو حقيقي · النهاردة الصبح · " + cred, 304, y + h + 50, 22, INK, 800);
};
SCENE.bumper = function (u, t) { return G("translate(0 70) scale(.27) translate(-0 -300)", street() + car({ x: 320, gy: GY, t: t }) + flood(lvl(30), t, 30, .6)); };
SCENE.outro = function (svg, u, t) {
  var s = "";
  [[110, 15, OLIVE], [300, 30, ORANGE], [490, 60, "#9b2f22"]].forEach(function (c, i) {
    s += G("", '<g transform="translate(' + c[0] + ' 150) scale(.27) translate(-320 -420)">' + street() + car({ x: 320, gy: GY, t: t }) + flood(lvl(c[1]), t, 25, .55) + '</g>' + callout(String(i + 1), c[0] - 70, 50, ease(u / .3 - i * .5)), 1);
  });
  return s;
};
