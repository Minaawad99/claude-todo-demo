// ── «ليه البنزين بيغلى في العالم كله؟» — shots. Drawings in draw.js (FP.*: traced from real photos, real Natural Earth maps,
// see ../refs/SOURCES.md). Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back out. The life is in the drawing: the sea's waves run, fire flickers, smoke rises, wheels turn.
var Z = FP, FC = Z.C;
// draw.js's gradients and filters once, in an svg that is never hidden (a url(#id) into a display:none svg paints nothing)
document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute">' + Z.DEFS + '</svg>');
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var MUTE = "#6d6a64", RED = FC.RED, GREEN = FC.GREEN;
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function up(x, y, s, k) { k = pop(k == null ? 1 : k); return k > 0 ? Z.upArrow(x, y, s * k) : ""; }
function pj(m, lon, lat) { return Z.proj(m, lon, lat); }
function mapAt(m, y, o, inner) { return '<g transform="translate(0 ' + y + ')">' + Z.mapView(m, o || {}) + (inner || "") + '</g>'; }
function mini(m, lon, lat, rot, s) { var p = pj(m, lon, lat); return Z.place(p[0], p[1], s || .075, Z.tanker(0, 0, 1, { calm: 1 }), rot || 0); }
function lbl(m, lon, lat, s, size, dx) { var p = pj(m, lon, lat); return Z.mapLabel(p[0] + (dx || 0), p[1], s, size); }
function sea(m, lon, lat, s, size, rot) { var p = pj(m, lon, lat); return Z.seaLabel(p[0], p[1], s, size, rot); }

// ── the maps, with what is drawn on each
var HZ = "hormuz", HZY = 132, HZO = { col: { IRN: "#e6d3a6", OMN: "#ecdcb6", ARE: "#efe2c2" }, grat: 1 };
var LANE = [[54.4, 26.25], [55.6, 26.42], [56.1, 26.58], [56.45, 26.55], [56.7, 26.2], [56.9, 25.75], [57.4, 25.3], [58.4, 24.95], [60.2, 24.7]];
function hormuz(t, o) { o = o || {}; var s = "", lk = o.lane == null ? 1 : o.lane;
  if (lk > 0) { var q = LANE.map(function (p) { return pj(HZ, p[0], p[1]); }); s += draw(Z.CR(q, false), lk, "#fbf8f1", 10) + draw(Z.CR(q, false), lk, ORANGE, 5, ' stroke-dasharray="12 7" stroke-dashoffset="' + f(-t * 30) + '"'); }
  if (o.ships) { var n = 4; for (var i = 0; i < n; i++) { var u = (t * .05 + i / n) % 1, q2 = LANE.map(function (p) { return pj(HZ, p[0], p[1]); });
      var k = u * (q2.length - 1), j = Math.min(q2.length - 2, Math.floor(k)), r = k - j, x = lerp(q2[j][0], q2[j + 1][0], r), y = lerp(q2[j][1], q2[j + 1][1], r), ang = Math.atan2(q2[j + 1][1] - q2[j][1], q2[j + 1][0] - q2[j][0]) * 57.3;
      s += Z.place(x, y, .075, Z.tanker(0, 0, 1, { calm: 1 }), ang); } }
  if (o.mine) { var mp = pj(HZ, 56.3, 26.38); s += Z.burst(mp[0], mp[1], .9, t); }
  s += lbl(HZ, 57.8, 27.5, "إيران", 30) + lbl(HZ, 56.15, 25.95, "عُمان", 20, -30) + lbl(HZ, 55.0, 24.6, "الإمارات", 24) + sea(HZ, 54.6, 26.9, "الخليج العربي", 20) + sea(HZ, 58.6, 24.4, "خليج عُمان", 20);
  return mapAt(HZ, HZY, HZO, s); }
var GF = "gulf", RT = pj(GF, 50.16, 26.64);
function gulf(t, k) { return mapAt(GF, 60, { col: { SAU: "#e6d3a6", IRN: "#ecdcb6" }, hi: ["SAU"], grat: 2 },
  (k > 0 ? Z.burst(RT[0], RT[1], 1.1 * pop(k), t) : "") + lbl(GF, 48.2, 24.2, "السعودية", 30) + lbl(GF, 52.5, 30.2, "إيران", 26) + sea(GF, 51.9, 27.4, "الخليج العربي", 20, -25)) +
  label(RT[0], RT[1] + 60, 200, 160, "رأس تنورة", RED, k, 26); }
var RU = "russia", REFS = [[32.02, 59.45, "كيريشي"], [44.2, 56.15, "كستوفو"], [39.7, 54.6, ""], [44.45, 48.65, "فولجوجراد"], [39.07, 44.1, ""]];
function russia(t, n) { var s = "", u = pj(RU, 33.5, 49.5);
  REFS.forEach(function (q, i) { var k = clamp(n - i); if (k <= 0) return; var p = pj(RU, q[0], q[1]);
    s += draw('M' + f(u[0]) + ' ' + f(u[1]) + ' Q' + f((u[0] + p[0]) / 2 - 40) + ' ' + f((u[1] + p[1]) / 2 - 40) + ' ' + f(p[0]) + ' ' + f(p[1]), k * 1.5, MUTE, 2, ' stroke-dasharray="6 5"');
    if (k > .65) s += Z.burst(p[0], p[1], .65 * pop((k - .65) / .35), t + i) + (q[2] ? Z.mapLabel(p[0] + 8, p[1] - 22, q[2], 17, INK) : ""); });
  return mapAt(RU, 70, { col: { RUS: "#e6d3a6", UKR: "#efe2c2" }, hi: ["RUS"], grat: 5 }, s + lbl(RU, 50, 58.5, "روسيا", 34) + lbl(RU, 31.5, 49, "أوكرانيا", 24) + sea(RU, 34.5, 43.6, "البحر الأسود", 17)); }
var EG = "egypt", PS = pj(EG, 32.31, 31.26), SZ = pj(EG, 32.55, 29.95), CAI = pj(EG, 31.24, 30.04), RS = [[37.3, 21.6], [36.1, 24.3], [34.6, 26.5], [33.6, 27.8], [32.7, 29.5]];
function egypt(t, o) { o = o || {}; var s = '<path d="M' + f(PS[0]) + ' ' + f(PS[1]) + ' L' + f(pj(EG, 32.33, 30.6)[0]) + ' ' + f(pj(EG, 32.33, 30.6)[1]) + ' L' + f(SZ[0]) + ' ' + f(SZ[1]) + '" stroke="#5f8fa8" stroke-width="3.2" fill="none"/>';
  if (o.ship != null) { var q = RS.map(function (p) { return pj(EG, p[0], p[1]); }), u = clamp(o.ship), kk = u * (q.length - 1), j = Math.min(q.length - 2, Math.floor(kk)), r = kk - j;
    s += draw(Z.CR(q, false), 1, ORANGE, 4, ' stroke-dasharray="10 6"') + Z.place(lerp(q[j][0], q[j + 1][0], r), lerp(q[j][1], q[j + 1][1], r), .1, Z.tanker(0, 0, 1, { calm: 1 }), Math.atan2(q[j + 1][1] - q[j][1], q[j + 1][0] - q[j][0]) * 57.3); }
  s += Z.dot(CAI[0], CAI[1], INK, 6) + Z.mapLabel(CAI[0] - 46, CAI[1] + 6, "القاهرة", 18, INK) + lbl(EG, 28.6, 26.5, "مصر", 40) + sea(EG, 28.5, 32.2, "البحر المتوسط", 20) + sea(EG, 35.6, 25.6, "البحر الأحمر", 19, 58);
  return mapAt(EG, 40, { col: { EGY: "#e8c48a" }, hi: ["EGY"], grat: 2, riverW: 2.6 }, s); }
// the globe: real countries, the routes out of Hormuz, the rising prices
var GH = Z.gproj(56.3, 26.5), DEST = [[8, 52], [120, 32], [140, 37], [31, 31], [-74, 40], [78, 22]];
function routes(k, t) { return DEST.map(function (q, i) { var e = Z.gproj(q[0], q[1]), mx = (GH[0] + e[0]) / 2, my = (GH[1] + e[1]) / 2 - 60, d = 'M' + f(GH[0]) + ' ' + f(GH[1]) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(e[0]) + ' ' + f(e[1]);
  return draw(d, clamp(k * 1.4 - i * .12), ORANGE, 3.5, ' stroke-dasharray="9 6" stroke-dashoffset="' + f(-t * 20) + '"'); }).join("") + Z.dot(GH[0], GH[1], RED, 8); }
function earth(x, y, s, inner, o) { return Z.globe(x, y, s, Object.assign({ col: { EGY: "#e8c48a" } }, o || {})) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (inner || "") + '</g>'; }
function arrowsOn(k, t) { return DEST.map(function (q, i) { var e = Z.gproj(q[0], q[1]); return up(e[0], e[1] - 30, .32 + .03 * Math.sin(t * 3 + i), clamp(k * 1.5 - i * .15)); }).join(""); }
function warns(k, t) { return [[10, 50], [100, 15], [125, 35], [67, 30], [-5, 40]].map(function (q, i) { var e = Z.gproj(q[0], q[1]), kk = pop(clamp(k * 1.5 - i * .15)); if (kk <= 0) return "";
  return Z.place(e[0], e[1] - 26, kk * (1 + .06 * Math.sin(t * 4 + i)), '<path d="M0 -26 L24 16 L-24 16 Z" fill="#f2c34a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -12 V2" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="9" r="2.6" fill="' + INK + '"/>'); }).join(""); }
// a receipt (the home's bill): torn bottom edge, lines, the total ringed
function bill(x, y, s, k, t) { var e = ""; for (var i = 0; i <= 12; i++) e += (i ? " L" : "M") + f(-90 + i * 15) + " " + (i % 2 ? 128 : 118);
  var s2 = "";
  s2 += '<path d="M-90 -130 H90 V120 L75 130 L60 120 L45 130 L30 120 L15 130 L0 120 L-15 130 L-30 120 L-45 130 L-60 120 L-75 130 L-90 120 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>';
  s2 += T("فاتورة البيت", 0, -96, 22, INK, 800) + seg2(-70, -80, 70, -80);
  [["مواصلات", 0], ["خضار", 1], ["غاز", 2], ["عيش", 3]].forEach(function (r) { var yy = -50 + r[1] * 36; s2 += T(r[0], 64, yy, 18, INK, 700, "start") + '<rect x="-70" y="' + (yy - 12) + '" width="' + f(40 + 20 * clamp(k * 2 - r[1] * .3)) + '" height="6" fill="#cfc4ad"/>'; });
  s2 += seg2(-70, 82, 70, 82) + T("الإجمالي", 64, 106, 19, INK, 800, "start") + N("↑", -50, 108, 28, RED);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * pop(k)) + ') rotate(-3)', s2); }
function seg2(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' H' + x2 + '" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="4 3"/>'; }
// a comment bubble that types itself
function comment(x, y, k, t) { var full = "اكتبلي هنا…", n = Math.floor(clamp(k) * full.length), caret = Math.floor(t * 2.2) % 2 ? "" : "|";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(clamp(k * 3))) + ')', '<path d="M-200 -60 Q-200 -80 -180 -80 H180 Q200 -80 200 -60 V30 Q200 50 180 50 H-60 L-100 90 L-96 50 H-180 Q-200 50 -200 30 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<circle cx="150" cy="-16" r="26" fill="#e3d8c0" stroke="' + INK + '" stroke-width="1.6"/>' + T(full.slice(0, n) + caret, 110, -4, 28, INK, 700, "start") + T("التعليقات", 110, 34, 16, MUTE, 700, "start")); }

// 4 · oil is one market: the globe and the routes out of the Gulf, then a barrel stops and the price rises everywhere
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 360, .95, routes(at(u, .1, 1.6), t)) + chip("سوق واحد", 320, 60, BLUE, at(u, .2, .3)); });
shot([4, 2], fly([320, 380, 1], [460, 560, 1.25], 1.8), function (u, d, t) { return pp() + earth(320, 360, .95, routes(1, t)) + Z.barrel(470, 640, .7) + cross(470, 640, 1.1, at(u, .4, .5)); });
shot([4, 4], fly([460, 560, 1.25], [320, 380, 1], 1.8), function (u, d, t) { return pp() + earth(320, 360, .95, routes(1, t) + arrowsOn(at(u, .2, 1.2), t)) + Z.barrel(470, 640, .7) + up(580, 600, .75, at(u, 0, .4)); });
// 5 · the Strait of Hormuz on the real coast; about a fifth of the world's oil
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { lane: 0 }) + chip("أول حاجة", 320, 64, INK, at(u, 0, .3)); });
shot([5, 1], fly(W, [380, 340, 1.5], 1.8), function (u, d, t) { var p = pj(HZ, 56.45, 26.5); return pp() + hormuz(t, { lane: at(u, .4, 1.4) }) + label(p[0], p[1] + HZY, 470, 600, "مضيق هرمز", ORANGE, at(u, 1.2, .5), 24); });
shot([5, 2], fly([380, 340, 1.5], W, 1.8), function (u, d, t) { return pp() + hormuz(t, { ships: 1 }) + chip("حوالي 20٪ من بترول العالم", 320, 64, ORANGE, at(u, .6, .3)); });
// 6 · since the war: tankers hit, mines exploding
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { ships: 1, mine: at(u, .8, .3) > 0 }) + chip("حرب إيران", 320, 64, RED, at(u, .1, .3)); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .3); return pp() + Z.tanker(320, 470, .98, { hit: k > 0, fire: u > .2, list: -1.5 * k }) + (u < 1.6 ? Z.splash(300, 470, .6 * pop(at(u, 0, .4)), t) : ""); }, { tr: "in" });
shot([6, 2], fly(W, [320, 430, 1.35], 1.8), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + label(300, 470, 150, 640, "لغم بحري", MUTE, at(u, .3, .5), 24); });
// 7 · insurance up, freight up, the barrel up before it arrives
shot(7, fly([320, 430, 1.35], W, 1.4), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + chip("التأمين ↑", 170, 690, RED, at(u, .6, .3)); });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + chip("التأمين ↑", 170, 690, RED, 1) + chip("الشحن ↑", 470, 690, RED, at(u, 0, .3)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.barrel(320, 450, 1.3 + .02 * Math.sin(t * 3), { label: "خام" }) + up(500, 380, 1.1, at(u, .2, .4)) + chip("قبل ما يوصل", 320, 120, ORANGE, at(u, .3, .3)); }, { tr: "in" });
// 8 · the refineries: the crude column cut open, the fractions drawn off
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.column(340, 420, .86) + chip("تاني حاجة", 140, 70, INK, at(u, 0, .3)); });
shot([8, 2], fly(W, [420, 330, 1.45], 1.8), function (u, d, t) { return pp() + Z.column(340, 420, .86); });
// 9 · Ras Tanura on the real Gulf coast, then the refinery burning
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gulf(t, at(u, .5, .4)); });
shot([9, 1], fly(W, [RT[0] + 40, RT[1] + 80, 1.6], 1.8), function (u, d, t) { return pp() + gulf(t, 1); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.refinery(330, 600, 1.0, { hit: 1 }) + chip("أكبر مصفاة في السعودية", 320, 90, RED, at(u, .1, .3)); }, { tr: "out" });
// 10 · Ukraine hits a Russian refinery about every three days; diesel becomes scarce
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, u * 2.2); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, 5) + chip("كل 3 أيام تقريبًا", 320, 40, ORANGE, at(u, 0, .3)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.column(340, 420, .86, { outs: [["غاز", "#9fb7c8"], ["بنزين", "#e9c45a"], ["كيروسين", "#d9a34a"], ["سولار", "#b9822f"], ["مازوت", "#5a4430"]] }) +
  '<rect x="440" y="' + f(420 + .86 * 160 - 40) + '" width="190" height="70" rx="10" fill="none" stroke="' + RED + '" stroke-width="4" opacity="' + f(.5 + .5 * Math.sin(t * 5)) + '"/>' + chip("عملة نادرة", 470, 720, RED, at(u, .2, .3)); }, { tr: "in" });
// 11 · here the story reaches the part that matters most… Egypt
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t)); });
shot([11, 1], fly([320, 380, 1], [320 + Z.gproj(31, 27)[0] * .95, 380 + Z.gproj(31, 27)[1] * .95, 2.2], 1.8), function (u, d, t) { var e = Z.gproj(31, 27); return pp() + earth(320, 380, .95, routes(1, t) + Z.dot(e[0], e[1], ORANGE, 9 + Math.sin(t * 5))); });
// 12–13 · the link-in-bio hook over the Egypt map, then back
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + egypt(t), u, { phase: "in" }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + egypt(t), u, { phase: "out" }); });
// 14 · Egypt imports fuel in dollars; the budget counted on a cheaper barrel
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + egypt(t, { ship: .15 + u * .25 }) + chip("بتستورد", 470, 700, BLUE, at(u, 0, .3)); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + egypt(t, { ship: .5 + u * .2 }) + Z.dollars(300, 690, .8 * pop(at(u, 0, .4))); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .6, .5);
  return pp() + Z.barrel(200, 430, 1.0, { label: "متوقع" }) + Z.barrel(450, 430, 1.0 + .2 * k, { label: "الحقيقي" }) + up(560, 250, .8, k) + chip("الميزانية", 320, 120, INK, at(u, 0, .3)); }, { tr: "in" });
// 15 · the price up about 10%, diesel at 22.5 pounds
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.priceBoard(400, 150, 1.0, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) +
  Z.nozzle(300, 580, .9, { drip: 1 }) + G("", N("10%", 120, 230, 62, RED), pop(at(u, .2, .4))) + up(120, 340, .9, at(u, .3, .4)); });
shot([15, 1], fly(W, [380, 220, 1.6], 1.8), function (u, d, t) { return pp() + Z.priceBoard(400, 150, 1.0, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) +
  '<rect x="245" y="' + f(150 + 62) + '" width="160" height="78" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity="' + f(.5 + .5 * Math.sin(t * 5)) + '"/>' + Z.nozzle(300, 580, .9, { drip: 1 }); });
// 16–18 · Egypt planned ahead: the reserves for about six months, the goods on the shelf
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.silos(240, 420, .9), at(u, 0, .6)) + chip("بس…", 320, 90, GREEN, at(u, .1, .3)); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.silos(220, 360, .7) + G("", Z.storeTank(520, 360, .68, { label: "وقود" }), at(u, .2, .5)) + chip("بدري", 320, 70, GREEN, at(u, 0, .3)); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.silos(220, 360, .7) + Z.storeTank(520, 360, .68, { label: "وقود" }) + G("", Z.sack(130, 540, .85, "قمح", "#ead9b0"), at(u, 0, .4)) + G("", Z.sack(270, 540, .85, "سكر"), at(u, .3, .4)) + G("", Z.bottle(400, 540, .9), at(u, .6, .4)) + G("", Z.storeTank(530, 600, .35), at(u, .8, .4)); });
shot([17, 3], fly(W, [320, 600, 1.15], 1.8), function (u, d, t) { var n = Math.min(6, Math.floor(at(u, .2, d) * 6.99));
  return pp() + Z.silos(220, 360, .7) + Z.storeTank(520, 360, .68, { label: "وقود" }) + Z.months(320, 680, .78, Math.max(1, n)) + chip("حوالي 6 شهور", 320, 580, GREEN, at(u, .4, .3)); });
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("السعر ↑", 320, 110, RED, at(u, 0, .3)) + Z.sack(150, 450, 1.0, "قمح", "#ead9b0") + Z.sack(300, 450, 1.0, "سكر") + Z.bottle(430, 450, 1.05) + Z.sack(540, 450, .8, "رز", "#f1ead6") + '<path d="M60 548 H600" stroke="' + INK + '" stroke-width="10"/><path d="M60 548 H600" stroke="#c9a978" stroke-width="7"/>'; });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("السعر ↑", 320, 110, RED, 1) + Z.sack(150, 450, 1.0, "قمح", "#ead9b0") + Z.sack(300, 450, 1.0, "سكر") + Z.bottle(430, 450, 1.05) + Z.sack(540, 450, .8, "رز", "#f1ead6") + '<path d="M60 548 H600" stroke="' + INK + '" stroke-width="10"/><path d="M60 548 H600" stroke="#c9a978" stroke-width="7"/>' + check(320, 650, 1.3, at(u, .2, .5), GREEN) + chip("موجودة", 320, 720, GREEN, at(u, .4, .3)); });
// 19 · sadly it is the whole world: fuel up, so goods up
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t)); }, { tr: "out" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t) + arrowsOn(at(u, 0, 1.2), t)) + chip("الوقود ↑", 180, 720, RED, at(u, 0, .3)) + chip("السلع ↑", 460, 720, RED, at(u, .9, .3)); });
// 20 · even Russia: 50 litres per car
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, 0) + chip("روسيا", 320, 40, RED, at(u, 0, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var L = Math.min(50, 50 * at(u, .1, 2.2)); return pp() + Z.dispenser(240, 720, 1.25, { litres: L.toFixed(2), amount: (L * 25).toFixed(2) }) + chip("روسيا · ديسمبر 2026", 440, 100, MUTE, 1, 18); }, { tr: "in" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dispenser(240, 720, 1.25, { litres: "50.00", amount: "1250.00" }) + chip("روسيا · ديسمبر 2026", 440, 100, MUTE, 1, 18) + Z.place(470, 320, .95 * pop(at(u, 0, .4)), Z.sign(0, 0, 1, "50 لتر بس", "لكل عربية")); });
// 21–22 · other countries warn; a global problem, not only ours
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, warns(at(u, .1, 1.4), t)); });
shot(22, fly(W, [320, 380, .8], 1.8), function (u, d, t) { return pp() + earth(320, 380, .95, warns(1, t) + routes(1, t)) + chip("مشكلة عالمية", 320, 90, ORANGE, at(u, .2, .3), 26); });
// 23–24 · where can it lead? diesel runs the microbus and the trucks: fares and vegetables
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 420, .9) + q(320, 200, at(u, .1, .3), 120); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 420, .9) + chip("سولار", 140, 180, "#8a5a24", at(u, 0, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 300, .8) + chip("الأجرة ↑", 320, 470, RED, at(u, 0, .3)) + G("", Z.crate(250, 640, .9), at(u, .3, .4)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 300, .8) + chip("الأجرة ↑", 320, 470, RED, 1) + Z.crate(250, 640, .9) + up(500, 620, .85, at(u, 0, .4)) + chip("نقل الخضار ↑", 470, 750, RED, at(u, .2, .3), 20); });
// 25 · the faraway strait shows up on your home's bill
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { ships: 1 }); }, { tr: "out" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(-160 -120) scale(.6)', hormuz(t, { ships: 1 })) + bill(430, 520, 1.3, at(u, 0, .8), t) + draw("M200 260 Q330 300 360 400", at(u, .1, .6), ORANGE, 4, ' stroke-dasharray="10 6"'); });
// 26 · we hope peace returns to the whole world
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 350, 1.0, routes(1, t)) + Z.olive(330, 690, 1.25 * pop(at(u, .3, .6)), -8 + 2 * Math.sin(t * 1.2)); });
shot([26, 2], fly(W, [320, 450, .9], 1.8), function (u, d, t) { return pp() + earth(320, 350, 1.0, routes(1, t)) + Z.olive(330, 690, 1.25, -8 + 2 * Math.sin(t * 1.2)) + chip("بإذن الله", 320, 80, GREEN, at(u, .6, .3), 26); });
// 27 · and you? tell me in the comments
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.priceBoard(320, 130, .75, [["سولار", "22.50"], ["بنزين 92", "24.50"]], { title: "إنت حسّيت بإيه؟" }) + comment(320, 620, at(u, .8, 1.6), t); });

// ── opening card: the hook lines (0–3), drawn on the 608×660 card
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += Z.priceBoard(390, 110, .95, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) + Z.nozzle(260, 540, .82, { drip: 1 }) + Z.upArrow(110, 190, 1.0 + .05 * Math.sin(t * 4));
  else if (li === 1) s += Z.priceBoard(304, 120, .95, [["سولار", "22.50"], ["بنزين 92", "24.50"]], { title: "أسعار الوقود" }) + '<g opacity=".95">' + T("؟", 120, 520, 170, ORANGE, 800) + T("؟", 500, 470, 110, ORANGE, 800) + '</g>';
  else if (li === 2) s += Z.refinery(304, 560, .9, { hit: 1 }) + Z.tanker(304, 620, .5, { hit: 1, fire: 1 });
  else s += Z.globe(304, 330, .95, { col: { EGY: "#e8c48a" } }) + '<g transform="translate(304 330) scale(.95)">' + routes(1, t) + '</g>';
  return s;
};
