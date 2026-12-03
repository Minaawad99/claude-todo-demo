/* «تعمل ناقلة بترول إزاي؟» in the «لو» look (videos/_reference/law), on the shared kit (videos/_templates/law/kit.js).
   Three sets: (1) the tanker cut open along its length, growing line by line from a wooden boat with barrels;
   (2) a close-up of the midship section for the double hull; (3) a 2.5D board of northern Egypt for the SUMED route.
   Shapes from real photos (refs/SOURCES.md): the VLCC AbQaiq (green topsides, red bottom, white house aft, manifold
   cranes amidships) and a VLCC in dry dock (bulbous bow, flat bottom). World units are the 1080×1920 frame at zoom 1. */
(function () {
  var K = window.LAW, clamp = K.clamp, ease = K.ease, lerp = K.lerp, hash = K.hash, f = K.f, R = K.R, P = K.P, F = K.F, C = K.C, T = K.T, INK = K.INK;
  var OLD = [0.0, 5.44, 11.3, 16.05, 20.58, 27.83, 33.16, 38.04, 44.45, 50.05, 53.88, 58.39, 62.31, 67.99, 73.52, 76.66, 84.86, 88.64, 93.58, 98.08, 102.27, 108.3, 111.16, 114.93, 117.52, 121.83];   // line starts of the first voice (120.3 s, + the kit's 1.5 s tail)
  var pill = K.pill, xmark = K.xmark, vmark = K.vmark, ring = K.ring, shot = function (line, c0, c1, draw) {   // every shot was timed on the first, slower voice: stretch its clock to the line's new length
    K.shot(line, c0, c1, function (u, d, t) { var r = (OLD[line + 1] - OLD[line]) / Math.max(0.3, K.L(line + 1) - K.L(line)); return draw(u * r, d * r, t); }); }, has = K.has;
  var SAILOR = { base: "worker", top: "tshirt", over: null, hat: "hardhat", feet: "boots",
    colors: { shirt: "#e2702a", shirtD: "#b8561c", pants: "#e2702a", pantsD: "#b8561c", hat: "#f4f2ec", hatD: "#cfcac0" } };
  // the kit's act() with the sailor's coveralls and a default scale for the ship
  function act(u, Ks, t, s0) {
    var i = 0; while (i < Ks.length - 1 && Ks[i + 1][0] <= u) i++;
    var a = Ks[i][1], b = i + 1 < Ks.length ? Ks[i + 1][1] : a, ua = Ks[i][0], ub = i + 1 < Ks.length ? Ks[i + 1][0] : ua + 1;
    var kp = b.jump ? (u >= ub ? 1 : 0) : ease((u - ua) / Math.max(0.01, ub - ua)), x = lerp(a.x, b.x == null ? a.x : b.x, kp), y = lerp(a.y, b.y == null ? a.y : b.y, kp);
    var moving = Math.abs((b.x == null ? a.x : b.x) - a.x) > 4 && !a.p, ph = x / (150 * (a.s || s0 || 0.6));
    var pa = moving ? K.pose("walk", ph) : K.pose(a.p || "stand", u * (a.rate || 1.2)), pb = b.p ? K.pose(b.p, u * (b.rate || 1.2)) : pa;
    var bk = clamp((u - (ub - 0.45)) / 0.45), pz = K.mixPose(pa, pb, ease(bk));
    if (!moving && (a.p || "stand") === "stand") pz = K.mixPose(pz, { lean: Math.sin(t * 1.6) * 2, head: Math.sin(t * 1.1) * 3 }, 0.5);
    var fc = (kp > 0.5 && b.f ? b.f : a.f) || 1;
    if (moving) fc = (b.x > a.x) ? 1 : -1;
    return K.man({ x: x, y: y, f: fc, pose: pz, mood: u > ub - 0.3 && b.mood ? b.mood : a.mood, t: t, s: a.s || (s0 === 0.6 ? 0.78 : s0) || 0.78, outfit: SAILOR });
  }

  // ───────────────────────── set 1: the ship, cut open along its length ─────────────────────────
  var WL = 1000;                                  // the sea surface (world)
  var X0 = 0, X1 = 1800, DK = 830, KL = 1300, H = KL - DK, PT = 16;
  var TX0 = 600, TX1 = 1580, NT = 5, TW = (TX1 - TX0) / NT, DB = 40, MID = 1090;
  var TOP = DK + PT, BOT = KL - PT;
  function hullD(a, b, d, k) { var h = k - d;
    return "M" + f(a) + " " + f(d) + " L" + f(b) + " " + f(d - 0.07 * h) + " L" + f(b - 0.2 * h) + " " + f(k - 0.35 * h) + " Q" + f(b + 0.03 * h) + " " + f(k - 0.25 * h) + " " + f(b - 0.1 * h) + " " + f(k - 0.06 * h) +
      " Q" + f(b - 0.2 * h) + " " + f(k) + " " + f(b - 0.4 * h) + " " + f(k) + " L" + f(a + 0.5 * h) + " " + f(k) + " Q" + f(a + 0.15 * h) + " " + f(k) + " " + f(a + 0.1 * h) + " " + f(k - 0.4 * h) + " Z"; }
  var HULL = hullD(X0, X1, DK, KL), INNER = hullD(X0 + PT, X1 - PT * 2, DK + PT, KL - PT);
  var DEFS = '<defs><clipPath id="hc"><path d="' + HULL + '"/></clipPath><clipPath id="ic"><path d="' + INNER + '"/></clipPath>' +
    '<clipPath id="halfL"><rect x="-900" y="-900" width="' + (MID + 900) + '" height="3000"/></clipPath><clipPath id="halfR"><rect x="' + MID + '" y="-900" width="3000" height="3000"/></clipPath>' +
    '<clipPath id="tanks"><rect x="' + TX0 + '" y="' + TOP + '" width="' + (TX1 - TX0) + '" height="' + (BOT - TOP) + '"/></clipPath></defs>';

  function skyFar(t) {   // a sky wide enough for the whole ship, the sun glow, drifting clouds, a faded far shore with a port
    var s = R(-2400, -3200, 7200, 4200, "url(#sky)", { sw: 0 }) + C(1900, -200, 700 + 20 * Math.sin(t * 0.7), "url(#sun)");
    for (var c = 0; c < 12; c++) { var cx = ((c * 520 + t * 14) % 6000) - 2200, cy = -1400 + hash(c + 20) * 1500, sc = 1.2 + hash(c + 30) * 1.2;
      s += '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(sc) + ')" opacity=".95"><path d="M-90 30 C-110 30 -110 0 -86 -2 C-84 -30 -40 -40 -24 -18 C-10 -44 40 -40 44 -10 C70 -14 84 6 74 24 C80 30 70 38 60 36 Z" fill="#fff" stroke="#c9d6e2" stroke-width="3"/></g>'; }
    s += R(-2400, WL - 70, 7200, 70, "#d9cfb0", { sw: 0, op: 0.6 });
    for (var b = 0; b < 40; b++) { var bx = -2300 + b * 180, bh = 50 + hash(b + 70) * 140; s += R(bx, WL - 60 - bh, 120, bh, "#d9cfc0", { sw: 0, op: 0.6 }); }
    for (var k = 0; k < 6; k++) { var kx = -1800 + k * 1100; s += P("M" + kx + " " + (WL - 60) + " v-260 l120 0 M" + (kx + 20) + " " + (WL - 320) + " l80 80", "#c9bfae", 8, ' opacity=".7"'); }
    return s;
  }
  function seaBack(t) {
    var s = R(-2400, WL, 7200, 2400, "url(#sea)", { sw: 0 }), SB = 1760;
    for (var r = 0; r < 6; r++) s += F("M" + f(-600 + r * 700 + Math.sin(t * 0.3 + r) * 30) + " " + WL + " l140 0 l-300 " + (SB - WL) + " l-90 0 Z", "#ffffff", { sw: 0, op: 0.04 });
    for (var k = 0; k < 9; k++) { var fx = ((k * 610 + t * (40 + hash(k) * 50)) % 5200) - 2000, fy = 1350 + hash(k + 2) * 230; s += F("M" + f(fx) + " " + f(fy) + " q30 -18 60 0 q-30 18 -60 0 Z M" + f(fx) + " " + f(fy) + " l-22 -12 l0 24 Z", "#f2a63a", { sw: 2, op: 0.8 }); }
    s += F("M-2400 " + SB + " Q-1200 " + (SB - 40) + " 0 " + SB + " T2400 " + SB + " T4800 " + SB + " L4800 3400 L-2400 3400 Z", "#d9c08a", { sw: 3 });
    for (var i = 0; i < 60; i++) { var x = -2300 + hash(i + 50) * 7000, y = SB + 30 + hash(i + 51) * 250; s += C(x, y, 8 + hash(i + 52) * 22, hash(i) > 0.5 ? "#b89a62" : "#8a7a64", { st: INK, sw: 2 }); }
    for (var w = 0; w < 24; w++) { var wx = -2200 + w * 300 + hash(w) * 120, wh = 80 + hash(w + 9) * 140; s += P("M" + f(wx) + " " + (SB + 10) + " q" + f(20 + 10 * Math.sin(t * 1.5 + w)) + " " + f(-wh / 2) + " 0 " + f(-wh), "#3f8a4a", 9); }
    return s;
  }
  function seaFront(t, scroll) {
    var s = R(-2400, WL, 7200, 640, "#1d5f8c", { sw: 0, op: 0.3 });
    for (var r = 0; r < 4; r++) for (var i = 0; i < 44; i++) { var x = -2200 + i * 170 + (r % 2) * 85 + Math.sin(t + r) * 12 - ((scroll || 0) % 170), y = WL + 30 + r * r * 30;
      s += P("M" + f(x) + " " + f(y) + " q16 -9 32 0", "#bfe3f7", 3 + r * 0.5, ' opacity="' + f(0.5 - r * 0.06) + '"'); }
    return s + P("M-2400 " + WL + " H4800", "#dff2fc", 6, ' opacity=".85"');
  }
  function barrel(x, y, s) { var w = 62 * s, h = 92 * s;
    return '<g filter="url(#sh)">' + R(x - w / 2, y - h, w, h, "url(#barrel)", { rx: 6 }) + P("M" + f(x - w / 2) + " " + f(y - h * 0.33) + " h" + f(w) + " M" + f(x - w / 2) + " " + f(y - h * 0.66) + " h" + f(w), "#0f2c4c", 4 * s) + R(x - w / 2 - 3, y - h - 4, w + 6, 9, "#163d68", { rx: 4, sw: 2.4 }) + '</g>'; }

  // the wooden boat of lines 0–3 (deck BD, x 950…1450)
  var BD = 900, BK = 1060;
  function boat(t, o) {
    var s = "", wood = o.soak ? "url(#woodDark)" : "url(#wood)";
    var path = "M940 " + (BD - 14) + " Q1200 " + (BD + 4) + " 1460 " + (BD - 24) + " L1430 960 Q1390 " + BK + " 1260 " + BK + " L1140 " + BK + " Q1000 " + BK + " 970 960 Z";
    s += F(path, wood, { fl: "sh" });
    if (o.open) {   // cut open: the hull itself holds the oil
      var ip = "M962 " + (BD - 4) + " Q1200 " + (BD + 12) + " 1440 " + (BD - 12) + " L1414 958 Q1378 " + (BK - 16) + " 1258 " + (BK - 16) + " L1142 " + (BK - 16) + " Q1012 " + (BK - 16) + " 986 958 Z";
      s += F(ip, "#d6c2a0", { sw: 2 }) + '<clipPath id="bc"><path d="' + ip + '"/></clipPath>';
      var lv = clamp(o.oil || 0), oy = lerp(BK - 16, BD + 10, lv);
      if (lv > 0) s += '<g clip-path="url(#bc)">' + R(940, oy, 520, 300, "url(#oil)", { sw: 0 }) + P("M940 " + f(oy) + " H1460", "#7a5a2a", 4, ' opacity=".7"') + '</g>';
    } else for (var k = 1; k < 4; k++) s += P("M" + (975 + k * 6) + " " + (BD + k * 38) + " Q1200 " + (BD + 12 + k * 38) + " " + (1430 - k * 8) + " " + (BD - 10 + k * 36), "#6a4020", 3);
    if (o.soak) for (var j = 0; j < 7; j++) s += C(1000 + hash(j) * 400, BD + 30 + hash(j + 4) * 110, 18 + hash(j + 2) * 22, "#2a1608", { op: 0.55 * clamp(o.soak) });
    s += R(930, BD - 26, 540, 14, o.soak ? "#3a2210" : "#8a5a30", { rx: 6 });
    return s;
  }
  function barrels(n, fly, t) {   // n barrels stacked on the deck; fly 0…1 throws them off
    var s = "", pos = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6 - r; c++) pos.push([1010 + c * 56 + r * 28, BD - 26 - r * 74]);
    for (var i = 0; i < Math.min(n, pos.length); i++) { var p = pos[i], k = clamp(fly * 1.6 - hash(i) * 0.6), dx = k * (300 + hash(i + 3) * 500) * (hash(i + 7) > 0.5 ? 1 : -1), dy = -k * 400 + k * k * 900;
      if (k >= 1) continue; s += '<g transform="rotate(' + f(k * 200 * (hash(i) - 0.5)) + ' ' + f(p[0] + dx) + ' ' + f(p[1] + dy - 36) + ')">' + barrel(p[0] + dx, p[1] + dy, 0.78) + '</g>'; }
    return s;
  }
  function flames(x, y, w, k, t) { if (k <= 0) return ""; var s = "";
    for (var i = 0; i < 9; i++) { var fx = x + (i / 8 - 0.5) * w, h = (90 + 60 * Math.sin(t * 9 + i * 1.7)) * k * (0.6 + hash(i) * 0.6);
      s += F("M" + f(fx - 34) + " " + f(y) + " Q" + f(fx - 20) + " " + f(y - h * 0.6) + " " + f(fx + 6 * Math.sin(t * 7 + i)) + " " + f(y - h) + " Q" + f(fx + 24) + " " + f(y - h * 0.5) + " " + f(fx + 34) + " " + f(y) + " Z", "url(#fire)", { sw: 0 }); }
    return s + C(x, y - 60, w * 0.7 * k, "url(#hot)"); }

  // the steel tanker. o: oil level, slope, slosh, bulk (0…1 drop), ribs (0…1), ballast (0…1 fill), tanksB (show ballast tanks),
  // dbl (double bottom), vapor, inert, inertPipe (0…1), coils (0…1 glow), pump (0…1 speed), house (0…1), rudder, bigProp, crack, leak
  function ship(t, o) {
    var s = DEFS;
    // rudder and propeller, behind the stern
    var pr = o.bigProp ? lerp(40, 66, clamp(o.bigProp)) : 40, px = 34, py = KL - 110;
    if (o.rudder) { var rk = ease(clamp(o.rudder)); s += '<g transform="translate(' + f((1 - rk) * -120) + ' 0)" opacity="' + f(rk) + '">' + F("M-50 " + (KL - 200) + " L-6 " + (KL - 206) + " L-6 " + (KL - 50) + " L-58 " + (KL - 54) + " Z", "url(#hullR)") + '</g>'; }
    s += P("M" + px + " " + py + " L120 " + py, "#5e666e", 12);
    for (var b = 0; b < 4; b++) { var a = t * (o.spin || 3) + b * Math.PI / 2; s += F("M" + px + " " + py + " Q" + f(px + Math.cos(a + 0.5) * pr * 0.7) + " " + f(py + Math.sin(a + 0.5) * pr * 0.7) + " " + f(px + Math.cos(a) * pr * 0.25 * 1) + " " + f(py + Math.sin(a) * pr) + " Z", "#d8b452", { sw: 2.4 }); }
    s += C(px, py, 10, "#a98a3a", { st: INK, sw: 2.4 });
    // the hull: green topsides, red antifouling below the loaded waterline
    s += '<g filter="url(#sh)"><path d="' + HULL + '" fill="url(#hullG)" stroke="' + INK + '" stroke-width="4"/></g>';
    s += '<g clip-path="url(#hc)">' + R(-100, WL - 4, 2700, 400, "url(#hullR)", { sw: 0 }) + P("M-100 " + (WL - 4) + " H2600", INK, 3) + '</g>';
    // inside, cut open
    s += '<path d="' + INNER + '" fill="url(#cut)" stroke="' + INK + '" stroke-width="3"/>';
    s += '<g clip-path="url(#ic)">';
    // engine room aft: boiler and engine; pump room
    s += R(250, KL - 230, 110, 200, "#b9473a", { rx: 10 }) + T("غلاية", 305, KL - 120, 28, "#fff", { stroke: INK }) + R(380, KL - 170, 120, 140, "#5e666e", { rx: 8 }) + C(440, KL - 100, 30, "#3a3f46", { st: INK, sw: 3 });
    s += P("M305 " + (KL - 230) + " V" + (DK - 2), "#6a737c", 18);
    s += R(TX0 - PT - 6, TOP, 10, BOT - TOP, "url(#steel)", { sw: 2 });
    var pa = t * 6 * (o.pump || 0); s += C(552, KL - 70, 34, "url(#steel)", { st: INK, sw: 3 }) + P("M" + f(552 + Math.cos(pa) * 26) + " " + f(KL - 70 + Math.sin(pa) * 26) + " L" + f(552 - Math.cos(pa) * 26) + " " + f(KL - 70 - Math.sin(pa) * 26) + " M" + f(552 + Math.sin(pa) * 26) + " " + f(KL - 70 - Math.cos(pa) * 26) + " L" + f(552 - Math.sin(pa) * 26) + " " + f(KL - 70 + Math.cos(pa) * 26), INK, 5);
    s += P("M552 " + (KL - 104) + " V" + (DK - 30), "#6a737c", 12);
    // ballast tanks: aft peak and fore peak, filled with sea water
    if (o.tanksB) { var bl = clamp(o.ballast == null ? 0 : o.ballast);
      s += R(30, 880, 190, 460, "#b9c4cc", { sw: 3 }) + R(TX1 + 6, 860, 240, 460, "#b9c4cc", { sw: 3 });
      if (bl > 0) s += R(30, lerp(KL, 880, bl), 190, 460, "url(#ballast)", { sw: 0, op: 0.9 }) + R(TX1 + 6, lerp(KL, 860, bl), 240, 460, "url(#ballast)", { sw: 0, op: 0.9 }); }
    // the cargo space
    var bot = o.dbl ? BOT - DB : BOT, lv = clamp(o.oil == null ? 0.9 : o.oil);
    function tank(x0, x1, slope, wob) {
      var cx = (x0 + x1) / 2, oy = lerp(bot, TOP + 10, lv), y0 = oy + slope * (x0 - cx), y1 = oy + slope * (x1 - cx), r = "";
      var ull = Math.min(y0, y1);
      if (o.vapor) for (var v = 0; v < 6; v++) { var p = (t * 0.4 + hash(v + x0) ) % 1, vx = x0 + 30 + hash(v * 3 + x0) * (x1 - x0 - 60), vy = lerp(ull - 6, TOP + 14, p);
        r += C(vx + Math.sin(t * 2 + v) * 10, vy, 16 + p * 10, "#c9d65a", { op: 0.55 * (1 - p) * clamp(o.vapor) }); }
      if (o.vapor) r += R(x0, TOP, x1 - x0, ull - TOP, "#d8e05a", { sw: 0, op: 0.18 * clamp(o.vapor) });
      if (o.inert) r += R(x0, TOP, x1 - x0, ull - TOP, "#8a9098", { sw: 0, op: 0.55 * clamp(o.inert) });
      if (lv > 0) { var d = "M" + f(x0) + " " + f(y0); for (var q = 1; q <= 12; q++) { var xx = lerp(x0, x1, q / 12); d += " L" + f(xx) + " " + f(lerp(y0, y1, q / 12) + Math.sin(t * 3 + xx / 40) * (wob || 4)); }
        r += '<path d="' + d + " L" + f(x1) + " " + f(bot) + " L" + f(x0) + " " + f(bot) + ' Z" fill="url(#oil)"/>' + P(d, "#8a6a32", 4, ' opacity=".8"'); }
      return r;
    }
    s += '<g clip-path="url(#tanks)">';
    var nb = o.bulk ? NT : 1;
    if (o.bulk && o.bulk < 1) nb = 1;
    if (nb === 1) s += tank(TX0, TX1, o.slope || 0, o.slosh || 4);
    else for (var i = 0; i < NT; i++) s += tank(TX0 + i * TW, TX0 + (i + 1) * TW, (o.slope || 0) * 0.25, 3);
    // heating coils on the tank bottoms
    if (o.coils != null) { var g = clamp(o.coils), d2 = "";
      for (var x = TX0 + 20; x < TX1 - 20; x += 40) d2 += (x === TX0 + 20 ? "M" : "L") + x + " " + (bot - 14) + " L" + (x + 20) + " " + (bot - 30) + " ";
      s += P(d2, "#4a1a10", 9) + P(d2, g > 0.05 ? "rgb(" + Math.round(lerp(150, 255, g)) + "," + Math.round(lerp(150, 90, g)) + ",60)" : "#9aa2ab", 5);
      if (g > 0.3) for (var w = 0; w < 10; w++) { var pw = (t * 0.6 + hash(w)) % 1; s += C(TX0 + 60 + hash(w + 5) * (TX1 - TX0 - 120), lerp(bot - 30, bot - 120, pw), 8, "#ffffff", { op: 0.35 * (1 - pw) * g }); } }
    s += '</g>';
    // ribs: longitudinals on the side shell, drawn from aft to fore
    if (o.ribs) { var rk2 = clamp(o.ribs), xe = lerp(TX0, TX1, rk2);
      for (var j = 1; j < 6; j++) { var yy = lerp(TOP, bot, j / 6); s += P("M" + TX0 + " " + f(yy) + " L" + f(xe) + " " + f(yy), "#6a737c", 7, ' opacity=".9"'); }
      for (var x2 = TX0 + 78; x2 < xe; x2 += 78) s += P("M" + x2 + " " + TOP + " V" + f(bot), "#6a737c", 4, ' opacity=".6"'); }
    // bulkheads dropping in
    if (o.bulk) { var bk = ease(clamp(o.bulk));
      for (var i2 = 1; i2 < NT; i2++) { var bx = TX0 + i2 * TW, dly = clamp(bk * 1.6 - i2 * 0.15);
        s += R(bx - 8, TOP - (1 - ease(dly)) * 700, 16, bot - TOP, "url(#steel)", { sw: 2.4, op: dly > 0 ? 1 : 0 }); } }
    // the double bottom
    if (o.dbl) { s += R(TX0, BOT - DB, TX1 - TX0, DB, "#cfc8b8", { sw: 0 }) + P("M" + TX0 + " " + (BOT - DB) + " H" + TX1, "url(#steelV)", 10);
      for (var x3 = TX0 + 40; x3 < TX1; x3 += 60) s += P("M" + x3 + " " + (BOT - DB) + " V" + BOT, "#8a9098", 4); }
    s += '</g>';
    // deck: plate, rail, the manifold amidships with its two hose cranes
    s += P("M" + X0 + " " + DK + " L" + X1 + " " + f(DK - 0.07 * H), INK, 8) + P("M" + X0 + " " + DK + " L" + X1 + " " + f(DK - 0.07 * H), "#9aa3ab", 5);
    for (var r2 = 0; r2 < 34; r2++) { var rx = 120 + r2 * 48; s += P("M" + rx + " " + f(DK - 0.07 * H * rx / X1 - 2) + " v-16", "#e8ecef", 3); }
    s += P("M120 " + (DK - 18) + " L" + (X1 - 40) + " " + f(DK - 0.07 * H - 18), "#e8ecef", 3);
    s += P("M" + (MID - 40) + " " + DK + " V" + (DK - 70) + " L" + (MID + 30) + " " + (DK - 100), "#f4f2ec", 8) + P("M" + (MID + 60) + " " + DK + " V" + (DK - 60) + " L" + (MID + 120) + " " + (DK - 90), "#f4f2ec", 8);
    // the inert-gas main from the boiler along the deck, with a drop into every tank
    if (o.inertPipe) { var ip = clamp(o.inertPipe), xe2 = lerp(305, TX1 - 60, ip);
      s += P("M305 " + (DK - 40) + " L" + f(xe2) + " " + (DK - 40), INK, 16) + P("M305 " + (DK - 40) + " L" + f(xe2) + " " + (DK - 40), "#9aa2ab", 10);
      for (var i3 = 0; i3 < NT; i3++) { var dx3 = TX0 + i3 * TW + TW / 2; if (dx3 < xe2) s += P("M" + f(dx3) + " " + (DK - 40) + " V" + (DK + 30), "#9aa2ab", 8); }
      if (o.gasFlow) for (var g2 = 0; g2 < 10; g2++) { var gp = (t * 0.5 + g2 / 10) % 1; if (lerp(305, xe2, gp) < xe2) s += C(lerp(305, xe2, gp), DK - 40, 6, "#e8ecef", { op: 0.8 }); } }
    // a small stack until the house arrives
    s += R(282, DK - 110, 46, 110, "#e8ecef") + R(282, DK - 124, 46, 16, "#2a2522", { sw: 2 });
    if (o.smoke) for (var sm = 0; sm < 5; sm++) { var sp = (t * 0.5 + sm / 5) % 1; s += C(305 + sp * 60, DK - 130 - sp * 160, 18 + sp * 30, "#7a7f86", { op: 0.5 * (1 - sp) }); }
    // the accommodation house and bridge, lowered in aft
    if (o.house) { var hk = ease(clamp(o.house)), hy = (1 - hk) * -900;
      s += '<g transform="translate(0 ' + f(hy) + ')" filter="url(#sh)">' + R(70, DK - 300, 330, 300, "url(#white)") + R(46, DK - 340, 380, 46, "url(#white)") + R(46, DK - 328, 380, 18, "#2f4f6a", { sw: 2 }) +
        R(250, DK - 440, 90, 100, "url(#white)") + R(250, DK - 456, 90, 20, INK, { sw: 2 });
      for (var hr = 0; hr < 4; hr++) for (var hc = 0; hc < 8; hc++) s += R(92 + hc * 36, DK - 280 + hr * 66, 20, 26, "#2f4f6a", { sw: 1.6 });
      s += P("M190 " + (DK - 340) + " v-90 M168 " + (DK - 400) + " h44", "#e8ecef", 5) + '</g>'; }
    // forecastle mast
    s += P("M" + (X1 - 70) + " " + f(DK - 30) + " v-70", "#f4f2ec", 6);
    return s;
  }
  // the whole ship placed in the world: rise (up), roll angle, hogging bend; the man is drawn inside so he moves with it
  function shipAt(t, o, manSvg) {
    var dy = -(o.rise || 0) + 6 * Math.sin(t * 1.4), inner = ship(t, o) + (manSvg || "");
    if (o.hog) { var a = o.hog;
      return '<g transform="translate(0 ' + f(dy) + ')"><g clip-path="url(#halfL)"><g transform="rotate(' + f(-a) + ' ' + MID + ' ' + KL + ')">' + inner + '</g></g><g clip-path="url(#halfR)"><g transform="rotate(' + f(a) + ' ' + MID + ' ' + KL + ')">' + ship(t, o) + '</g></g></g>'; }
    return '<g transform="translate(0 ' + f(dy) + ') rotate(' + f(o.rot || 0) + ' 900 ' + WL + ')">' + inner + '</g>';
  }
  function world(t, o, manSvg, extra) { return skyFar(t) + seaBack(t) + (o.shore ? shore(t, o) : "") + shipAt(t, o, manSvg) + (extra || "") + seaFront(t, o.scroll); }
  // the terminal behind the ship for lines 16–17: two shore tanks and the hose from the manifold
  function shore(t, o) {
    var s = R(-2000, WL - 60, 6600, 60, "#cdbf9a", { sw: 0, op: 0.9 });
    s += '<g filter="url(#sh)">' + R(1240, WL - 420, 300, 360, "url(#white)") + F("M1240 " + (WL - 420) + " Q1390 " + (WL - 480) + " 1540 " + (WL - 420) + " Z", "#d9dde2") + R(1580, WL - 360, 220, 300, "url(#white)") + '</g>';
    s += P("M1260 " + (WL - 300) + " H1520", "#c7321f", 8);
    return s;
  }
  function hose(t, flow) {
    var d = "M" + (MID + 120) + " " + (DK - 90) + " Q" + (MID + 160) + " " + (DK - 300) + " 1300 " + (WL - 380);
    var s = P(d, INK, 22) + P(d, "#2a2522", 15);
    if (flow > 0) s += P(d, "#5a3a1a", 9, ' stroke-dasharray="20 18" stroke-dashoffset="' + f(-t * 120 * flow) + '"');
    return s;
  }

  // ───────────────────────── set 2: the midship section close-up (double hull) ─────────────────────────
  function section(t, o, manSvg) {
    var s = R(-800, -900, 2700, 3000, "#1f5f8a", { sw: 0 }), ox = 820, ix = 520, by = 1500, iby = 1260, k = ease(clamp(o.inner == null ? 1 : o.inner));
    s += R(ox, -900, 1200, 3000, "url(#sea)", { sw: 0 });
    for (var r = 0; r < 5; r++) s += F("M" + f(ox + 60 + r * 70 + Math.sin(t + r) * 10) + " -900 l60 0 l-120 2600 l-40 0 Z", "#ffffff", { sw: 0, op: 0.05 });
    s += R(-800, by, 2700, 1200, "url(#sea)", { sw: 0 });
    var rk = clamp(o.rock || 0), ry = lerp(400, 0, ease(rk));
    s += '<g transform="translate(0 ' + f(ry) + ')">' + F("M" + (ox - 230) + " 2100 Q" + (ox - 140) + " 1560 " + (ox + 30) + " 1520 Q" + (ox + 210) + " 1600 " + (ox + 270) + " 2100 Z", "#6a6258", { fl: "sh" }) + P("M" + (ox - 40) + " 1620 l40 60 M" + (ox + 90) + " 1640 l-30 70", "#4a443c", 4) + '</g>';
    s += R(-800, -900, ix + 800, iby + 900, "url(#oil)", { sw: 0 });
    for (var w = 0; w < 6; w++) s += P("M" + (-200 + w * 120) + " " + f(380 + Math.sin(t + w) * 6) + " q30 -10 60 0", "#7a5a2a", 4, ' opacity=".6"');
    s += R(ix, -900, ox - ix, by + 900, "#c9c2b2", { sw: 0 }) + R(-800, iby, ox + 800, by - iby, "#c9c2b2", { sw: 0 });
    for (var y = -400; y < iby; y += 330) s += R(ix, y, ox - ix, 26, "url(#steelV)", { sw: 2.4 }) + C(ix + 50, y + 120, 34, "#a39c8c", { st: INK, sw: 2.4 });
    for (var x = -400; x < ix; x += 260) s += R(x, iby, 24, by - iby, "url(#steel)", { sw: 2.4 });
    s += C(ox - 70, 600, 90, "url(#bulb)", { op: 0.7 }) + R(ox - 84, 590, 28, 18, "#ffe8a0", { rx: 6, sw: 2 });
    // the inner hull slides in from above
    s += '<g transform="translate(0 ' + f((1 - k) * -1800) + ')">' + F("M" + ix + " -900 L" + ix + " " + iby + " L-800 " + iby + " L-800 " + (iby + 28) + " L" + (ix + 28) + " " + (iby + 28) + " L" + (ix + 28) + " -900 Z", "url(#steel)", { fl: "sh" }) + '</g>';
    if (k < 1) s += R(-800, -900, ix + 828, iby + 928, "url(#oil)", { sw: 0, op: 1 - k });
    s += F("M" + ox + " -900 L" + ox + " " + (by - 200) + " Q" + ox + " " + by + " " + (ox - 200) + " " + by + " L-800 " + by + " L-800 " + (by + 32) + " L" + (ox - 200) + " " + (by + 32) + " Q" + (ox + 32) + " " + (by + 32) + " " + (ox + 32) + " " + (by - 200) + " L" + (ox + 32) + " -900 Z", "url(#hullR)", { fl: "sh" });
    if (o.dent) s += F("M" + (ox - 40) + " " + (by - 40) + " l40 -20 l20 40 l-30 30 Z", "#3a3f46", { sw: 3 });
    return s + (manSvg || "");
  }

  // ───────────────────────── set 3: the SUMED board ─────────────────────────
  function X(lon) { return 40 + (lon - 29.3) * 255; }
  function Y(lat) { return 560 + (31.9 - lat) * 300; }
  function poly(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(X(p[0])) + " " + f(Y(p[1])); }).join(" ") + " Z"; }
  function line(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(X(p[0])) + " " + f(Y(p[1])); }).join(" "); }
  function along(pts, p) { var n = pts.length - 1, seg = Math.min(n - 1, Math.floor(clamp(p) * n)), q = clamp(p) * n - seg, a = pts[seg], b = pts[seg + 1]; return [X(lerp(a[0], b[0], q)), Y(lerp(a[1], b[1], q))]; }
  function miniTanker(x, y, s, fill, ang) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + s + ')" filter="url(#sh)">' + F("M-60 0 L60 -2 Q74 6 60 16 L-56 16 Z", "url(#hullG)", { sw: 2.4 }) + R(-58, -26, 22, 26, "url(#white)", { sw: 2 }) + R(-30, 2, 84 * clamp(fill), 8, "#2a1a0a", { sw: 0 }) + '</g>'; }
  var ROUTE = [[32.35, 29.6], [31.9, 29.75], [31.35, 29.85], [30.8, 30.3], [30.2, 30.75], [29.68, 31.04]];
  var CANAL = [[32.56, 29.95], [32.55, 30.25], [32.35, 30.5], [32.27, 30.6], [32.33, 30.9], [32.31, 31.27]];
  var VOY = [[32.42, 29.5], [32.56, 29.95], [32.55, 30.25], [32.35, 30.5], [32.27, 30.6], [32.33, 30.9], [32.31, 31.3], [31.6, 31.62], [30.6, 31.6], [29.9, 31.36], [29.6, 31.2]];
  function board(t, o) {
    var s = R(-800, -900, 2700, 3000, "#2a6f9f", { sw: 0 });
    for (var r = 0; r < 30; r++) s += P("M" + f(-200 + hash(r) * 1500) + " " + f(200 + hash(r + 3) * 1700) + " q16 -9 32 0", "#bfe3f7", 3, ' opacity=".35"');
    s += R(20, 520, 1040, 1040, "#b8945a", { rx: 20, fl: "sh" }) + R(20, 500, 1040, 1040, "url(#land)", { rx: 20 });
    s += '<clipPath id="board"><rect x="20" y="500" width="1040" height="1040" rx="20"/></clipPath><g clip-path="url(#board)">';
    s += F(poly([[29.0, 32.5], [33.6, 32.5], [33.6, 31.1], [33.0, 31.12], [32.3, 31.27], [31.8, 31.52], [31.3, 31.58], [30.9, 31.6], [30.4, 31.47], [30.0, 31.3], [29.9, 31.2], [29.65, 31.05], [29.3, 30.92], [29.0, 30.85]]), "url(#sea)", { sw: 3 });
    s += F(poly([[32.55, 29.96], [32.62, 29.94], [32.75, 29.6], [32.95, 29.2], [33.3, 28.7], [33.6, 28.7], [33.6, 27.5], [32.2, 27.5], [32.35, 29.2], [32.33, 29.6], [32.42, 29.8]]), "url(#sea)", { sw: 3 });
    s += P(line(CANAL), "#2a6f9f", 12) + P(line(CANAL), "#5fb0e6", 6);
    s += P(line([[31.25, 29.3], [31.23, 30.05], [31.15, 30.2]]) + " " + line([[31.15, 30.2], [30.8, 30.7], [30.45, 31.1], [30.4, 31.45]]) + " " + line([[31.15, 30.2], [31.35, 30.8], [31.6, 31.2], [31.8, 31.52]]), "#5fb0e6", 6);
    if (o.pipe) { var pk = clamp(o.pipe), n = ROUTE.length - 1, pts = []; for (var q = 0; q <= 40; q++) { var pp = along(ROUTE, q / 40 * pk); pts.push(pp); }
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + f(p[0]) + " " + f(p[1]); }).join(" ");
      s += P(d, INK, 20) + P(d, "url(#pipeH)", 13);
      if (o.flow) for (var i = 0; i < 8; i++) { var fp = ((t * 0.3 + i / 8) % 1) * pk, c = along(ROUTE, fp); s += C(c[0], c[1], 7, "#2a1a0a"); } }
    s += '</g>';
    function dot(lon, lat, name, dx, dy, col) { return C(X(lon), Y(lat), 12, col || "#d8352a", { st: "#fff", sw: 4 }) + T(name, X(lon) + (dx || 0), Y(lat) + (dy || 0), 30, "#fff", { stroke: INK }); }
    s += dot(31.24, 30.05, "القاهرة", 0, -26, "#555") + dot(29.68, 31.04, "سيدي كرير", 70, 54) + dot(32.35, 29.6, "العين السخنة", -130, 10);
    s += T("قناة السويس", X(32.6) - 10, Y(30.75), 28, "#fff", { stroke: INK }) + T("البحر المتوسط", X(30.6), Y(31.75), 34, "#e8f6ff", { stroke: "#1d4f7a" });
    return s;
  }
  // the canal cut in a magnifier: a loaded tanker sits deeper than the canal allows
  function canalCut(x, y, k, t) { if (k <= 0) return ""; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(K.pop(k)) + ')">';
    s += '<clipPath id="mag"><circle cx="0" cy="0" r="190"/></clipPath>' + C(0, 0, 196, "#fff", { st: INK, sw: 6 }) + '<g clip-path="url(#mag)">' + R(-200, -200, 400, 400, "#a9cde6", { sw: 0 });
    s += F("M-200 -10 L-120 -10 L-60 90 L60 90 L120 -10 L200 -10 L200 200 L-200 200 Z", "#d6b67c") + F("M-120 -10 L120 -10 L60 90 L-60 90 Z", "#5fb0e6", { op: 0.8 });
    s += '<g transform="translate(0 ' + f(Math.sin(t * 2) * 3) + ')">' + F("M-110 -60 L110 -60 L100 120 L-100 120 Z", "url(#hullG)", { sw: 3 }) + R(-100, -10, 200, 130, "url(#hullR)", { sw: 2 }) + '</g>';
    s += P("M-60 90 L60 90", "#d8352a", 8) + '</g>' + '</g>';
    return s; }

  // the bio line: the episode blurred behind, a hand tapping the link
  function bioHand(u, t) {
    var tap = Math.max(0, Math.sin(u * 5)), w = [560 + 40 * Math.sin(u * 0.8), 1060 + tap * 18];
    var s = R(120, 720, 840, 420, "#ffffff", { rx: 36, fl: "sh" }) + C(240, 840, 70, "#d8402c", { st: INK, sw: 3 }) + T("؟", 240, 866, 70, "#fff");
    s += R(340, 800, 420, 26, "#2a2522", { rx: 13, sw: 0 }) + R(340, 850, 300, 20, "#9aa2ab", { rx: 10, sw: 0 }) + R(200, 960, 680, 56, "#e8f2ff", { rx: 28, st: "#2f6ea8", sw: 4 }) + T("اللينك", 540, 1000, 34, "#2f6ea8");
    if (tap > 0.85) s += C(w[0] - 4, 990, 40 + 30 * (1 - tap), "none", { st: "#2f6ea8", sw: 5, op: 0.6 });
    var arm = "M" + f(w[0] + 30) + " " + f(w[1] + 60) + " L860 1700";
    s += P(arm, INK, 98) + P(arm, "url(#skin)", 90);
    s += P("M" + f(lerp(w[0] + 30, 860, 0.55)) + " " + f(lerp(w[1] + 60, 1700, 0.55)) + " L860 1700", INK, 128) + P("M" + f(lerp(w[0] + 30, 860, 0.55)) + " " + f(lerp(w[1] + 60, 1700, 0.55)) + " L860 1700", "#e2702a", 120);
    s += '<g filter="url(#sh)">' + window.PERSON.hand([w[0] + 30, w[1] + 60], Math.atan2(w[1] - 1700, w[0] - 860) , "point", 1, 4.2) + '</g>';
    return s;
  }

  // ───────────────────────── the build, line by line ─────────────────────────
  K.steps([[2, { open: 1 }], [4, { steel: 1 }], [7, { bulk: 1 }], [9, { ribs: 1 }], [11, { tanksB: 1 }], [13, { dbl: 1 }], [16, { inertPipe: 1, inert: 1 }], [18, { coils: 0 }], [23, { house: 1, rudder: 1, bigProp: 1 }]]);
  function S(t, extra) { return Object.assign({ oil: 0.9 }, has(), extra || {}); }
  var D = DK;   // the man's deck

  // 0 — if you take a wooden boat and stack barrels of oil on it, you have an oil tanker
  shot(0, [1200, 900, 1.55], [1200, 930, 1.4], function (u, d, t) {
    var bob = Math.sin(t * 1.3) * 5, s = skyFar(t) + seaBack(t) + '<g transform="translate(0 ' + f(bob) + ')">' + boat(t, {}) + barrels(Math.floor(clamp(u / 2.2) * 9) + 1, 0, t);
    s += act(u, [[0, { x: 1400, y: BD - 24, f: -1, p: "point", mood: "happy" }], [2.6, { x: 1400, y: BD - 24, f: -1, p: "thumbs", mood: "proud" }]], t, 0.6) + '</g>';
    return s + seaFront(t) + pill("ناقلة بترول؟", 1180, 640, u, 2.4, { col: "#ffd23a" });
  });
  // 1 — but a barrel holds only 159 litres, and the world needs millions
  shot(1, [1200, 900, 1.4], [1200, 860, 1.2], function (u, d, t) {
    var n = 9 + Math.floor(clamp((u - 2.4) / 2.0) * 9), sink = clamp((u - 2.4) / 2.2) * 50, bob = Math.sin(t * 1.3) * 5 + sink;
    var s = skyFar(t) + seaBack(t) + '<g transform="translate(0 ' + f(bob) + ')">' + boat(t, {}) + barrels(n, 0, t);
    s += act(u, [[0, { x: 1400, y: BD - 24, f: -1, p: "point", mood: "n" }], [2.6, { x: 1400, y: BD - 24, f: -1, p: "worry", mood: "worry" }]], t, 0.6) + '</g>';
    return s + seaFront(t) + pill("مية تسعة وخمسين لتر بس", 1150, 640, u, 0.6, { col: "#ffd23a", sz: 34 }) + pill("محتاج ملايين!", 1150, 520, u, 3.2, { bg: "#c7321f" });
  });
  // 2 — so you drop the barrels and make the ship's body itself the tank
  shot(2, [1200, 920, 1.25], [1200, 940, 1.5], function (u, d, t) {
    var bob = Math.sin(t * 1.3) * 5, s = skyFar(t) + seaBack(t) + '<g transform="translate(0 ' + f(bob) + ')">' + boat(t, { open: u > 1.2, oil: clamp((u - 1.4) / 1.8) }) + barrels(18, clamp(u / 1.4), t);
    s += act(u, [[0, { x: 1400, y: BD - 24, f: -1, p: "push", mood: "n" }], [2.8, { x: 1400, y: BD - 24, f: -1, p: "thumbs", mood: "happy" }]], t, 0.6) + '</g>';
    return s + seaFront(t) + pill("الجسم نفسه = التانك", 1200, 700, u, 2.2, { col: "#7fe08a", sz: 36 }) + ring(1200, 990, 120, u, 2.0, t);
  });
  // 3 — but wood soaks up oil, and the first spark sets the whole boat on fire
  shot(3, [1200, 940, 1.5], [1210, 900, 1.6], function (u, d, t) {
    var bob = Math.sin(t * 1.3) * 5, fire = clamp((u - 2.2) / 0.8), s = skyFar(t) + seaBack(t) + '<g transform="translate(0 ' + f(bob) + ')">' + boat(t, { open: 1, oil: 1, soak: clamp(u / 1.6) });
    if (u > 1.9 && u < 2.3) s += C(1150, BD - 40, 30, "#ffe46a", { op: 0.9 }) + P("M1130 " + (BD - 60) + " l40 40 M1170 " + (BD - 60) + " l-40 40", "#fff", 5);
    s += flames(1180, BD - 10, 420, fire, t);
    s += act(u, [[0, { x: 1400, y: BD - 24, f: -1, p: "stand", mood: "worry" }], [2.3, { x: 1400, y: BD - 24, f: -1, p: "shock", mood: "shock" }], [3.2, { x: 1430, y: BD - 24, f: -1, p: "cover", mood: "shock" }]], t, 0.6) + '</g>';
    return s + seaFront(t) + xmark(1060, 700, u, 2.6, 0.8) + pill("بيشرب البترول", 1200, 640, u, 0.8, { bg: "#c7321f", sz: 34 });
  });
  // the whole-ship camera, and the magnifier under the ship that zooms on the part this line is about
  var CW = [900, 1350, 0.56], CW2 = [900, 1340, 0.59], MGX = 900, MGY = 1860, MGR = 520;
  function mag(t, inner, fx, fy, m, k) {
    k = clamp(k == null ? 1 : k); if (k <= 0) return "";
    var sc = K.pop(k), dx = fx - MGX, dy = fy - MGY, dl = Math.hypot(dx, dy) || 1, ex = MGX + dx / dl * MGR * sc, ey = MGY + dy / dl * MGR * sc, rr = MGR / m;
    var s = P("M" + f(ex) + " " + f(ey) + " L" + f(fx - dx / dl * rr) + " " + f(fy - dy / dl * rr), "#fff", 8, ' opacity="' + f(k) + '"') + C(fx, fy, rr, "none", { st: "#fff", sw: 7, op: k });
    s += '<g transform="translate(' + MGX + ' ' + MGY + ') scale(' + f(sc) + ') translate(' + (-MGX) + ' ' + (-MGY) + ')">';
    s += '<clipPath id="mgc"><circle cx="' + MGX + '" cy="' + MGY + '" r="' + MGR + '"/></clipPath><g filter="url(#sh)">' + C(MGX, MGY, MGR + 10, "#fff", { st: INK, sw: 5 }) + '</g>';
    s += '<g clip-path="url(#mgc)"><g transform="translate(' + MGX + ' ' + MGY + ') scale(' + f(m) + ') translate(' + f(-fx) + ' ' + f(-fy) + ')">' + inner + '</g></g>';
    return s + C(MGX, MGY, MGR, "none", { st: INK, sw: 6 }) + C(MGX, MGY, MGR + 8, "none", { st: "#fff", sw: 10 }) + '</g>';
  }
  function magPill(text, u, u0, o) { o = o || {}; return pill(text, MGX, MGY - MGR - 40, u, u0, Object.assign({ sz: 54 }, o)); }

  // 4 — so you build it all of steel, 330 metres long, carrying two million barrels
  shot(4, [1200, 960, 1.3], CW, function (u, d, t) {
    var g = ease(clamp((u - 0.3) / 2.0)), sx = lerp(0.28, 1, g), sy = lerp(0.34, 1, g), tx = lerp(300, 0, g);
    var s = skyFar(t) + seaBack(t);
    if (g < 0.4) s += '<g opacity="' + f(1 - g / 0.4) + '">' + boat(t, { open: 1, oil: 1, soak: 1 }) + '</g>';
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "cheer", mood: "happy" }], [3.5, { x: 1000, y: D, f: 1, p: "thumbs", mood: "proud" }]], t, 0.6);
    s += '<g transform="translate(' + f(tx) + ' 0) translate(900 ' + WL + ') scale(' + f(sx) + ' ' + f(sy) + ') translate(-900 ' + (-WL) + ')" opacity="' + f(clamp(g * 3)) + '">' + shipAt(t, S(t, { oil: g }), g > 0.9 ? m : "") + '</g>';
    s += seaFront(t);
    var k2 = clamp((u - 2.6) / 0.6);
    s += K.arrowH(900, 560, -40, "#ffd23a", 14, k2) + K.arrowH(900, 560, 1840, "#ffd23a", 14, k2);
    return s + pill("تلتمية وتلاتين متر", 900, 470, u, 2.8, { col: "#ffd23a", sz: 78 }) + pill("مليونين برميل", 900, 1640, u, 3.6, { col: "#7fe08a", sz: 76, down: false });
  });
  // 5 — but oil sloshing in one big tank tips the ship until it capsizes
  shot(5, CW, CW2, function (u, d, t) {
    var k = clamp((u - 0.05) / 2.6), rot = Math.sin(t * 2.2) * 5 * k, sl = -rot * 0.05 - Math.sin(t * 2.2 - 0.6) * 0.12 * k;
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "stand", mood: "n" }], [1.6, { x: 1000, y: D, f: 1, p: "shock", mood: "shock" }]], t, 0.6);
    var w = world(t, S(t, { rot: rot, slope: sl, slosh: 14 * k }), m);
    return w + mag(t, w, 1000, 1010, 1.9, u / 0.4) + magPill("هتتقلب!", u, 2.4, { bg: "#c7321f" }) + xmark(1500, 640, u, 2.8, 1.4);
  });
  // 6 — so you divide it with steel walls into small tanks, each closed on itself
  shot(6, CW2, CW, function (u, d, t) {
    var m = act(u, [[0, { x: 960, y: D, f: 1, p: "hammer", mood: "n" }], [2.8, { x: 960, y: D, f: 1, p: "thumbs", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { bulk: clamp((u - 0.3) / 2.0), slope: 0.02 * Math.sin(t * 2) }), m);
    return w + mag(t, w, TX0 + TW * 2, 1040, 1.8, u / 0.4) + magPill("تانكات", u, 1.6, { col: "#ffd23a" }) + ring(TX0 + TW * 2, 1060, 160, u, 1.4, t);
  });
  // 7 — but the ship is so long that waves lift its middle and drop its ends: it can snap in two
  shot(7, [900, 1380, 0.53], [900, 1330, 0.6], function (u, d, t) {
    var k = ease(clamp((u - 0.15) / 2.6)), hog = (3.2 + 0.6 * Math.sin(t * 2.4)) * k;
    var m = act(u, [[0, { x: 860, y: D, f: 1, mood: "n" }], [1.4, { x: 1000, y: D, f: 1, p: "stand", mood: "n" }], [2.4, { x: 1000, y: D, f: 1, p: "shock", mood: "shock" }]], t, 0.6);
    var wave = F("M-600 " + WL + " Q" + (MID - 500) + " " + WL + " " + MID + " " + f(WL - 180 * k * (1 + 0.2 * Math.sin(t * 3))) + " Q" + (MID + 500) + " " + WL + " 2600 " + WL + " L2600 1500 L-600 1500 Z", "#2a6f9f", { sw: 0 });
    var w = skyFar(t) + seaBack(t) + wave + shipAt(t, S(t, { hog: hog, rise: (60 + 14 * Math.sin(t * 3)) * k }), m) + seaFront(t);
    if (k > 0.7) w += P("M" + (MID - 10) + " " + (DK - 60) + " l20 30 l-24 26 l18 30", "#d8352a", 10);
    var s = w + K.arrowV(MID, 1560, 1340, "#ffd23a", 14, k) + K.arrowV(120, 640, 880, "#d8352a", 14, k) + K.arrowV(1700, 640, 880, "#d8352a", 14, k);
    return s + mag(t, w, MID, DK - 20, 2.0, (u - 1.6) / 0.4) + magPill("هتتكسر نصين!", u, 2.8, { bg: "#c7321f" });
  });
  // 8 — so you weld steel ribs along it inside, bracing it like a spine
  shot(8, CW, CW2, function (u, d, t) {
    var rk = clamp((u - 0.2) / 3.4), xe = lerp(TX0, TX1, rk);
    var m = act(u, [[0, { x: TX0 + 40, y: D, f: 1, p: "crouch", mood: "n" }], [3.6, { x: xe - 20, y: D, f: 1, p: "crouch", mood: "n" }], [4.4, { x: xe - 20, y: D, f: 1, p: "thumbs", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { ribs: rk }), m);
    if (rk < 1) for (var k = 0; k < 8; k++) { var p = (t * 3 + hash(k)) % 1; w += C(xe + Math.cos(k) * p * 60, 1000 - p * 80 + Math.sin(k * 2) * 30, 6, "#ffe46a", { op: 1 - p }); }
    return w + mag(t, w, Math.min(xe, TX1 - 120), 1030, 2.0, u / 0.4) + magPill("ضلوع حديد", u, 1.0, { col: "#ffd23a" }) + pill("زي العمود الفقري", 900, 2420, u, 2.6, { col: "#7fe08a", sz: 46, down: false });
  });
  // 9 — but coming back empty she rides so high that the propeller comes out of the water
  shot(9, CW, CW2, function (u, d, t) {
    var dr = clamp((u - 0.2) / 1.4), rise = 260 * ease(clamp((u - 0.6) / 1.4));
    var m = act(u, [[0, { x: 520, y: D, f: -1, p: "stand", mood: "n" }], [2.2, { x: 520, y: D, f: -1, p: "worry", mood: "worry" }]], t, 0.6);
    var w = world(t, S(t, { oil: 0.9 * (1 - dr), rise: rise, spin: 9 }), m);
    if (rise > 220) for (var k = 0; k < 14; k++) { var p = (t * 1.5 + hash(k)) % 1; w += C(34 + Math.cos(k * 2.3) * p * 160, KL - 110 - rise - p * 60 + p * p * 160, 7, "#dff2fc", { op: 1 - p }); }
    return w + mag(t, w, 120, KL - 110 - rise * ease(clamp((u - 0.6) / 1.4)) * 0 - rise + 0, 2.2, u / 0.4) + magPill("الرفّاص برّه المية!", u, 2.0, { bg: "#c7321f", sz: 46 });
  });
  // 10 — so you build separate tanks you fill with sea water on the way back: the ballast
  shot(10, CW2, CW, function (u, d, t) {
    var bl = clamp((u - 0.8) / 2.4), rise = 260 * (1 - bl * 0.75);
    var m = act(u, [[0, { x: 520, y: D, f: 1, p: "reach", mood: "n" }], [3.0, { x: 520, y: D, f: 1, p: "thumbs", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { oil: 0, rise: rise, tanksB: 1, ballast: bl, spin: 6 }), m);
    w += K.arrowV(120, 1380, 1160, "#5fb0e6", 14, clamp(u - 0.6)) + K.arrowV(1700, 1380, 1160, "#5fb0e6", 14, clamp(u - 0.6));
    return w + mag(t, w, 160, 1060 - rise, 1.9, (u - 0.6) / 0.4) + magPill("الصابورة", u, 2.8, { col: "#9fd6ff" });
  });
  // 11 — but if she hits a rock, the steel tears open and the oil floods the sea
  shot(11, CW, CW2, function (u, d, t) {
    var rk = ease(clamp((u - 0.3) / 1.2)), leak = clamp((u - 1.6) / 2.0);
    var m = act(u, [[0, { x: 1200, y: D, f: 1, p: "stand", mood: "n" }], [1.6, { x: 1200, y: D, f: 1, p: "shock", mood: "shock" }]], t, 0.6);
    var rock = F("M1100 1760 Q1180 " + f(lerp(1760, 1230, rk)) + " 1280 " + f(lerp(1760, 1210, rk)) + " Q1380 " + f(lerp(1760, 1250, rk)) + " 1460 1760 Z", "#6a6258", { fl: "sh" });
    var ex = "";
    if (rk > 0.9) ex += F("M1230 " + (KL - 6) + " l30 -40 l24 30 l30 -44 l20 54 Z", "#120c06", { sw: 3 });
    for (var k = 0; k < 18; k++) { var p = (t * 0.25 + hash(k)) % 1 * leak; if (p <= 0) continue; ex += C(1280 + (hash(k + 3) - 0.5) * 700 * p, KL + 40 + p * 160 - hash(k) * 300 * p, 30 + p * 70, "#120c06", { op: 0.6 * (1 - p * 0.5) }); }
    var w = world(t, S(t, {}), m, rock + ex);
    return w + mag(t, w, 1270, KL - 20, 2.0, (u - 0.2) / 0.4) + magPill("البترول في البحر!", u, 2.2, { bg: "#c7321f", sz: 48 });
  });
  // 12 — so you build a second hull inside the first, about two metres apart: the double hull
  shot(12, [640, 900, 1.0], [640, 820, 1.05], function (u, d, t) {
    var k = clamp((u - 0.2) / 1.4);
    var m = act(u, [[0, { x: 960, y: 1260, f: -1, p: "stand", mood: "n", s: 1 }], [2.2, { x: 690, y: 1260, f: -1, p: "reach", mood: "n", s: 1 }], [3.6, { x: 690, y: 1260, f: -1, p: "thumbs", mood: "happy", s: 1 }]], t, 1);
    var s = section(t, { inner: k, rock: 1, dent: 1 }, m);
    var k2 = clamp((u - 1.8) / 0.5);
    s += K.arrowH(670, 300, 548, "#ffd23a", 6, k2) + K.arrowH(670, 300, 816, "#ffd23a", 6, k2) + pill("مترين", 670, 240, u, 2.0, { col: "#ffd23a", sz: 44 });
    return s + pill("بترول", 200, 700, u, 0.8, { sz: 40, down: false }) + pill("الهيكل المزدوج", 560, 1440, u, 3.0, { col: "#7fe08a", sz: 44, down: false }) + vmark(300, 1060, u, 3.6, 0.8);
  });
  // 13 — but there's a bigger danger: vapour sits above the oil, and with air it's a bomb waiting for a spark
  shot(13, CW, CW2, function (u, d, t) {
    var v = clamp((u - 0.4) / 1.6), spark = u > 3.6 && u < 4.4;
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "stand", mood: "n" }], [2.4, { x: 1000, y: D, f: 1, p: "worry", mood: "worry" }], [3.8, { x: 1020, y: D, f: 1, p: "cover", mood: "shock" }]], t, 0.6);
    var w = world(t, S(t, { oil: 0.72, vapor: v }), m);
    if (spark) w += C(900, DK + 60, 60 + 30 * Math.sin(t * 40), "#ffe46a", { op: 0.8 }) + C(900, DK + 60, 200, "url(#hot)");
    return w + mag(t, w, 900, DK + 70, 2.2, u / 0.4) + magPill("بخار", u, 1.0, { col: "#d8e05a" }) + pill("قنبلة!", 900, 520, u, 3.4, { bg: "#c7321f", sz: 90 });
  });
  // 14 — the bio line: blur the episode, a hand taps the link
  shot(14, [540, 960, 1.0], [540, 960, 1.02], function (u, d, t) {
    var bk = clamp(u / 0.4), s = '<g transform="translate(540 960) scale(0.56) translate(-900 -1350)"><g filter="url(#blur8)">' + world(t, S(t, { oil: 0.72, vapor: 1 }), "") + '</g></g>';
    s += R(-200, -200, 1500, 2400, "#0a1424", { sw: 0, op: 0.35 * bk });
    var k = ease(clamp((u - 0.3) / 0.5));
    s += '<g transform="translate(0 ' + f((1 - k) * 800) + ')">' + bioHand(u, t) + '</g>';
    var pk = clamp((u - 0.6) / 0.4);
    return s + '<g transform="translate(540 560) scale(' + f(K.pop(pk)) + ')" filter="url(#sh)">' + R(-250, -50, 500, 100, "#ffd23a", { rx: 50, st: INK, sw: 4 }) + T("اللينك في البايو ↑", 0, 18, 46, "#1a1a1a") + '</g>';
  });
  // 15 — back to the bomb: you pump the boiler's cleaned smoke over the oil, oxygen under 5 %: the inert gas
  shot(15, CW2, CW, function (u, d, t) {
    var ip = clamp((u - 0.6) / 2.2), g = clamp((u - 2.6) / 2.4);
    var m = act(u, [[0, { x: 420, y: D, f: 1, p: "reach", mood: "n" }], [1.4, { x: 420, y: D, f: 1 }], [3.4, { x: 900, y: D, f: 1, p: "point", mood: "n" }], [5.6, { x: 900, y: D, f: 1, p: "thumbs", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { oil: 0.72, vapor: 1 - g, inert: g, inertPipe: ip, gasFlow: ip > 0.2, smoke: 1 }), m);
    var fx = lerp(330, TX0 + TW * 1.5, clamp((u - 0.6) / 2.6));
    return w + mag(t, w, fx, DK - 10, 2.0, u / 0.4) + magPill("أكسجين أقل من ٥٪", u, 3.4, { col: "#7fe08a", sz: 48 }) + pill("الغاز الخامل", 900, 2420, u, 5.2, { col: "#ffd23a", sz: 56, down: false });
  });
  // 16 — but when you arrive, heavy oil is thick and won't move
  shot(16, CW, CW2, function (u, d, t) {
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "push", mood: "n" }], [2.2, { x: 1000, y: D, f: 1, p: "worry", mood: "worry" }]], t, 0.6);
    var w = world(t, S(t, { oil: 0.72, shore: 1, pump: 0.15 }), m, hose(t, 0.08));
    var dr = (t * 0.3) % 1; w += C(1300, WL - 380 + dr * 40, 10, "#2a1a0a", { op: 1 - dr });
    return w + mag(t, w, 560, KL - 120, 2.0, u / 0.4) + magPill("تخين!", u, 1.4, { bg: "#c7321f" }) + xmark(560, KL - 260, u, 2.2, 0.7);
  });
  // 17 — so you run steam pipes along the tank bottoms to heat it, and giant pumps pull it ashore
  shot(17, CW2, CW, function (u, d, t) {
    var c = clamp((u - 0.3) / 1.6), pm = clamp((u - 2.2) / 1.0), lv = 0.72 - 0.3 * clamp((u - 2.6) / 2.4);
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "reach", mood: "n" }], [3.2, { x: 1000, y: D, f: 1, p: "thumbs", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { oil: lv, shore: 1, coils: c, pump: pm }), m, hose(t, pm));
    var fx = u < 2.2 ? TX0 + 160 : 560, fy = u < 2.2 ? KL - 80 : KL - 110;
    return w + mag(t, w, fx, fy, 2.0, u / 0.4) + magPill(u < 2.2 ? "مواسير بخار" : "طلمبات", u, 0.8, { col: u < 2.2 ? "#ff9a6a" : "#ffd23a" });
  });
  // 18 — the odd thing: many think a giant tanker goes through the Suez Canal full, no problem
  shot(18, [560, 1000, 1.0], [600, 900, 1.15], function (u, d, t) {
    var p = 0.12 * clamp(u / 4), pos = along(VOY, p);
    var s = board(t, {}) + miniTanker(pos[0], pos[1], 1.2, 1, -70);
    s += act(u, [[0, { x: 250, y: 1530, f: 1, p: "stand", mood: "happy", s: 1 }], [2.0, { x: 250, y: 1530, f: 1, p: "point", mood: "happy", s: 1 }]], t, 1);
    return s + pill("بتعدّي وهي مليانة؟", 760, 1300, u, 1.6, { sz: 44 });
  });
  // 19 — really, full she sits deeper in the water than the canal can take
  shot(19, [600, 960, 1.05], [620, 900, 1.1], function (u, d, t) {
    var pos = along(VOY, 0.12), s = board(t, {}) + miniTanker(pos[0], pos[1], 1.2, 1, -70);
    s += canalCut(760, 820, clamp((u - 0.4) / 0.5), t);
    s += act(u, [[0, { x: 250, y: 1530, f: 1, p: "point", mood: "n", s: 1 }], [2.2, { x: 250, y: 1530, f: 1, p: "shock", mood: "shock", s: 1 }]], t, 1);
    return s + xmark(900, 960, u, 2.0, 0.8) + pill("غاطسة زيادة", 760, 600, u, 1.4, { bg: "#c7321f", sz: 44 });
  });
  // 20 — so she unloads part at Ain Sukhna; it crosses Egypt in a pipeline to Sidi Kerir: the SUMED line
  shot(20, [620, 1000, 1.05], [560, 960, 0.98], function (u, d, t) {
    var pk = clamp((u - 1.2) / 3.0), fill = 1 - 0.5 * clamp((u - 0.4) / 1.2), pos = along(VOY, 0.04);
    var s = board(t, { pipe: pk, flow: pk > 0.1 }) + miniTanker(pos[0], pos[1], 1.2, fill, -70);
    s += act(u, [[0, { x: 250, y: 1530, f: 1, p: "point", mood: "n", s: 1 }], [4.6, { x: 250, y: 1530, f: 1, p: "thumbs", mood: "happy", s: 1 }]], t, 1);
    return s + pill("خط سوميد", X(30.95), Y(30.05) + 40, u, 4.4, { col: "#ffd23a", sz: 50 }) + ring(X(32.35), Y(29.6), 50, u, 0.4, t);
  });
  // 21 — and she goes through the canal light, and fills up again at Sidi Kerir
  shot(21, [560, 960, 0.98], [520, 980, 1.0], function (u, d, t) {
    var p = 0.04 + 0.96 * ease(clamp(u / 2.3)), pos = along(VOY, p), nx = along(VOY, Math.min(1, p + 0.02)), ang = Math.atan2(nx[1] - pos[1], nx[0] - pos[0]) * 180 / Math.PI;
    var fill = p > 0.97 ? lerp(0.5, 1, clamp((u - 2.3) / 0.4)) : 0.5;
    var s = board(t, { pipe: 1, flow: 1 }) + miniTanker(pos[0], pos[1], 1.1, fill, ang > 90 || ang < -90 ? ang + 180 : ang);
    s += act(u, [[0, { x: 250, y: 1530, f: 1, p: "point", mood: "happy", s: 1 }], [2.4, { x: 250, y: 1530, f: 1, p: "cheer", mood: "happy", s: 1 }]], t, 1);
    return s + pill("خفيفة", 900, 1100, u, 0.4, { col: "#9fd6ff", sz: 40 }) + vmark(X(29.6), Y(31.2) - 90, u, 2.5, 0.7);
  });
  // 22 — what's left: a rudder, a big propeller, and the bridge right at the back
  shot(22, CW, CW2, function (u, d, t) {
    var m = act(u, [[0, { x: 560, y: D, f: -1, p: "pointUp", mood: "n" }], [2.6, { x: 560, y: D, f: -1, p: "cheer", mood: "happy" }]], t, 0.6);
    var w = world(t, S(t, { rudder: clamp((u - 0.4) / 0.7), bigProp: clamp((u - 1.0) / 0.7), house: clamp((u - 1.6) / 1.0), spin: 4, smoke: 1 }), m);
    var fx = u < 1.6 ? 20 : 240, fy = u < 1.6 ? KL - 120 : DK - 220;
    return w + mag(t, w, fx, fy, 1.7, u / 0.4) + magPill(u < 1.0 ? "دفّة" : u < 1.6 ? "رفّاص كبير" : "كوبري القيادة", u, 0.5, { col: "#ffd23a" });
  });
  // 23 — congratulations, you built an oil tanker yourself
  shot(23, CW2, [900, 1250, 0.53], function (u, d, t) {
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "cheer", mood: "happy" }], [1.6, { x: 1000, y: D, f: 1, p: "thumbs", mood: "proud" }]], t, 0.6);
    var s = world(t, S(t, { smoke: 1, spin: 4, scroll: t * 120 }), m);
    for (var k = 0; k < 8; k++) { var p = (t * 0.7 + k / 8) % 1; s += C(1800 + p * 80, WL - 10 + (hash(k) - 0.5) * 30, 12 + p * 20, "#ffffff", { op: 0.8 * (1 - p) }); }
    return s + K.confetti(t, 0, 1800, 200, 1300) + pill("مبروك!", 900, 420, u, 0.4, { col: "#7fe08a", sz: 110 });
  });
  // 24 — outro
  shot(24, [900, 1250, 0.53], [900, 1260, 0.56], function (u, d, t) {
    var m = act(u, [[0, { x: 1000, y: D, f: 1, p: "wave", mood: "happy" }]], t, 0.6);
    var s = world(t, S(t, { smoke: 1, spin: 4, scroll: t * 120 }), m);
    return s + pill("قولولنا!", 900, 420, u, 0.4, { col: "#ffd23a", sz: 110 });
  });
  window.__tanker = { world: world, S: S, act: act, D: D, WL: WL };
})();
