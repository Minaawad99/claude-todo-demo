/* «إدمان الإباحية» — the scenes of the second half, each after real photos (refs/SOURCES.md): the meters (a dial, a hi-fi
   knob), the tired man and his cups, the life that turns dull (a desk, a laptop, friends at a café), the red buzzer and the
   hand that presses it, the loop of guilt, the wedding rings in their box against the phone, the three myths (an eye, a hair
   brush with fallen hair, a pacifier), the magnifier on the night, the bedroom door with the phone charging outside and the
   filter screen, the walk with the shower, sneakers, dumbbell and a call, the breaking wave and the urge curve, the streak
   calendar, the psychiatrist's room, and «عايز» against «مبسوط». Same hand as draw.js. Added to PA. */
(function () {
var Z = PA, f = Z.f, rnd = Z.rnd, line = Z.line, shape = Z.shape, solid = Z.solid, solidP = Z.solidP, volP = Z.volP, rectS = Z.rectS, vol = Z.vol, place = Z.place, G = Z.G, CR = Z.CR,
    clipTo = Z.clipTo, clipD = Z.clipD, hatchBand = Z.hatchBand, alive = Z.alive, lerp = Z.lerp, clamp = Z.clamp, poly = Z.poly, dopa = Z.dopa, arrowHead = Z.arrowHead, ease = Z.ease;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", RED = "#c3203a", GREEN = "#4f8a3a", PAPER = "#eee5d0";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
var MAN = Z.MAN, SLEEVE = "#5d6b78";
Z.DEFS += '<defs>' +
  '<filter id="paGrey" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="saturate" values=".08"/><feComponentTransfer><feFuncR type="linear" slope=".82" intercept=".12"/><feFuncG type="linear" slope=".82" intercept=".12"/><feFuncB type="linear" slope=".82" intercept=".12"/></feComponentTransfer></filter>' +
  '<linearGradient id="paBlackG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5f68"/><stop offset=".35" stop-color="#23262c"/><stop offset="1" stop-color="#0d0e11"/></linearGradient>' +
  '<radialGradient id="paDome" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#ff9a8a"/><stop offset=".3" stop-color="#e8321f"/><stop offset=".8" stop-color="#9e140b"/><stop offset="1" stop-color="#6a0a05"/></radialGradient>' +
  '<radialGradient id="paIris" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3a2410"/><stop offset=".35" stop-color="#b8782c"/><stop offset=".7" stop-color="#7a4a1c"/><stop offset="1" stop-color="#2e1a08"/></radialGradient>' +
  '<radialGradient id="paEyeW" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fbf7f2"/><stop offset=".75" stop-color="#e9dcd2"/><stop offset="1" stop-color="#c9aea0"/></radialGradient>' +
  '<linearGradient id="paChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".22" stop-color="#b9c3cb"/><stop offset=".45" stop-color="#4f5a63"/><stop offset=".6" stop-color="#e9eef1"/><stop offset=".85" stop-color="#8b969f"/><stop offset="1" stop-color="#d6dde2"/></linearGradient>' +
  '<linearGradient id="paDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2a18"/><stop offset=".3" stop-color="#6e4326"/><stop offset=".7" stop-color="#5c361e"/><stop offset="1" stop-color="#3a2012"/></linearGradient>' +
  '<linearGradient id="paSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#f4e9cf"/></linearGradient>' +
  '<linearGradient id="paVelvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0303a"/><stop offset=".6" stop-color="#8a1620"/><stop offset="1" stop-color="#5a0c14"/></linearGradient>' +
  '<radialGradient id="paCold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".75"/><stop offset="1" stop-color="#bfe3ff" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="paRubber" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f949a"/><stop offset=".5" stop-color="#5d6268"/><stop offset="1" stop-color="#3a3e43"/></linearGradient>' +
  '</defs>';
function arc(r, a0, a1) { var la = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return 'M' + f(Math.cos(a0) * r) + ' ' + f(Math.sin(a0) * r) + ' A' + r + ' ' + r + ' 0 ' + la + ' 1 ' + f(Math.cos(a1) * r) + ' ' + f(Math.sin(a1) * r); }
function txt(x, y, s, size, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" direction="rtl" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + col + '">' + s + '</text>'; }
function halo(x, y, s, size, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" direction="rtl" style="font:800 ' + size + 'px \'Noto Sans Arabic\';fill:none;stroke:#fbf8f1;stroke-width:7;stroke-linejoin:round">' + s + '</text>' + txt(x, y, s, size, col); }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#000" opacity="' + (op || .22) + '" filter="url(#paB5)"/>'; }
function cross(x, y, r, w) { return '<path d="M' + f(x - r) + ' ' + f(y - r) + ' L' + f(x + r) + ' ' + f(y + r) + ' M' + f(x + r) + ' ' + f(y - r) + ' L' + f(x - r) + ' ' + f(y + r) + '" stroke="' + RED + '" stroke-width="' + (w || 12) + '" stroke-linecap="round" opacity=".9"/>'; }
function check(x, y, r, w, col) { return '<path d="M' + f(x - r) + ' ' + f(y) + ' L' + f(x - r * .25) + ' ' + f(y + r * .7) + ' L' + f(x + r) + ' ' + f(y - r * .8) + '" stroke="' + (col || GREEN) + '" stroke-width="' + (w || 10) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function stamp(x, y, s, word, rot) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || -12) + ') scale(' + s + ')', '<rect x="-74" y="-28" width="148" height="56" rx="8" fill="#fbf8f1" fill-opacity=".85" stroke="' + RED + '" stroke-width="5"/><rect x="-66" y="-20" width="132" height="40" rx="5" fill="none" stroke="' + RED + '" stroke-width="1.6"/>' + txt(0, 11, word, 30, RED)); }

// ── a dial meter (after analogue panel gauges): dark housing, cream face, coloured zones, ticks, the needle with its shadow ──
function gauge(x, y, s, val, label, o) { o = o || {}; var out = "", i, t = now(), v = clamp(val + alive(t, 3, .015, 3));
  out += shadow(8, 40, 150, 20, .2);
  var body = []; for (i = 0; i <= 30; i++) { var a = Math.PI + i / 30 * Math.PI; body.push([Math.cos(a) * 146, Math.sin(a) * 146]); } body.push([146, 34]); body.push([-146, 34]);
  out += solidP(body, "url(#paBlackG)", 2.4);
  var face = []; for (i = 0; i <= 30; i++) { var b = Math.PI + i / 30 * Math.PI; face.push([Math.cos(b) * 128, Math.sin(b) * 128]); } face.push([128, 18]); face.push([-128, 18]);
  out += solidP(face, "#fbf8f1", 1.6, 'pas');
  [[0, .5, "#6aa84f"], [.5, .75, "#e9b81c"], [.75, 1, "#d33a2a"]].forEach(function (z) { out += '<path d="' + arc(104, Math.PI + z[0] * Math.PI, Math.PI + z[1] * Math.PI) + '" stroke="' + z[2] + '" stroke-width="18" fill="none"/>'; });
  out += '<path d="' + arc(113, Math.PI, 2 * Math.PI) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/><path d="' + arc(95, Math.PI, 2 * Math.PI) + '" stroke="' + INK + '" stroke-width="1" fill="none"/>';
  for (i = 0; i <= 20; i++) { var c = Math.PI + i / 20 * Math.PI, r0 = i % 5 ? 88 : 80; out += '<path d="M' + f(Math.cos(c) * r0) + ' ' + f(Math.sin(c) * r0) + ' L' + f(Math.cos(c) * 95) + ' ' + f(Math.sin(c) * 95) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1 : 2.4) + '"/>'; }
  var na = Math.PI + v * Math.PI, nx = Math.cos(na), ny = Math.sin(na), px = -ny, py = nx;
  out += '<path d="M' + f(px * 7 + 4) + ' ' + f(py * 7 + 6) + ' L' + f(nx * 112 + 4) + ' ' + f(ny * 112 + 6) + ' L' + f(-px * 7 + 4) + ' ' + f(-py * 7 + 6) + ' Z" fill="#000" opacity=".25" filter="url(#paB2)"/>';
  out += '<path d="M' + f(px * 7) + ' ' + f(py * 7) + ' L' + f(nx * 112) + ' ' + f(ny * 112) + ' L' + f(-px * 7) + ' ' + f(-py * 7) + ' Z" fill="' + (o.col || RED) + '" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<circle r="16" fill="url(#paBlackG)" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-4" cy="-4" r="5" fill="#fff" opacity=".5"/>';
  out += '<path d="M-110 -40 A118 118 0 0 1 -40 -110" stroke="#fff" stroke-width="8" fill="none" opacity=".35"/>';
  if (label) out += txt(0, 82, label, 34, o.lcol || INK);
  return place(x, y, s, out); }

// ── a hi-fi volume knob (after aluminium amplifier knobs): the scale 0–10 printed round it, the knurled rim, the brushed cap,
//    the white index line. val 0..1 ──
function knob(x, y, s, val) { var out = "", i, a = (-225 + val * 270) * Math.PI / 180;
  out += '<rect x="-120" y="-120" width="240" height="240" rx="18" fill="#1e2026" stroke="' + INK + '" stroke-width="2"/><rect x="-120" y="-120" width="240" height="240" rx="18" fill="url(#pav)" opacity=".5"/>';
  for (i = 0; i <= 10; i++) { var b = (-225 + i * 27) * Math.PI / 180, on = i / 10 <= val + .001; out += '<path d="M' + f(Math.cos(b) * 86) + ' ' + f(Math.sin(b) * 86) + ' L' + f(Math.cos(b) * 98) + ' ' + f(Math.sin(b) * 98) + '" stroke="' + (on ? "#ffb35a" : "#6b6f78") + '" stroke-width="3"/>' + '<text x="' + f(Math.cos(b) * 108) + '" y="' + f(Math.sin(b) * 108 + 4) + '" text-anchor="middle" style="font:700 11px Noto Sans;fill:' + (on ? "#ffcf8a" : "#8a8e96") + '">' + i + '</text>'; }
  out += '<circle cx="5" cy="8" r="74" fill="#000" opacity=".5" filter="url(#paB5)"/><circle r="74" fill="url(#paSteelX)" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 72; i++) { var c = i / 72 * 6.283; out += '<path d="M' + f(Math.cos(c) * 66) + ' ' + f(Math.sin(c) * 66) + ' L' + f(Math.cos(c) * 73) + ' ' + f(Math.sin(c) * 73) + '" stroke="' + (i % 2 ? "#5b636a" : "#e6eaec") + '" stroke-width="2"/>'; }
  out += '<circle r="62" fill="url(#paSteel)" stroke="' + INK + '" stroke-width="1.4"/>';
  for (i = 0; i < 14; i++) out += '<circle r="' + (8 + i * 4) + '" fill="none" stroke="#fff" stroke-width=".6" opacity=".25"/>';
  out += '<path d="M' + f(Math.cos(a) * 20) + ' ' + f(Math.sin(a) * 20) + ' L' + f(Math.cos(a) * 58) + ' ' + f(Math.sin(a) * 58) + '" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M' + f(Math.cos(a) * 20) + ' ' + f(Math.sin(a) * 20) + ' L' + f(Math.cos(a) * 58) + ' ' + f(Math.sin(a) * 58) + '" stroke="' + INK + '" stroke-width="1" stroke-linecap="round" fill="none" opacity=".5"/>';
  out += '<path d="M-48 -30 A56 56 0 0 1 -18 -54" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>';
  return place(x, y, s, out); }

// «وقت أطول وحاجة أقوى… عشان نفس الإحساس»: then and now, side by side
function timeStronger() { var out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  out += line([[320, 60], [320, 760]], "#c9bfae", 2, ' stroke-dasharray="8 8"');
  out += halo(165, 48, "زمان", 34, BLUE) + halo(475, 48, "دلوقتي", 34, RED);
  out += Z.clockArc(165, 170, .8, 10, BLUE) + Z.clockArc(475, 170, 1.05, 95, RED);
  out += txt(165, 262, "١٠ دقايق", 22, BLUE) + txt(475, 280, "ساعة ونص", 22, RED);
  out += knob(165, 420, .62, .3) + knob(475, 420, .78, 1);
  out += txt(165, 520, "عادي", 22, BLUE) + txt(475, 538, "أقوى", 22, RED);
  out += gauge(165, 690, .62, .45, "") + gauge(475, 690, .62, .45, "");
  out += '<rect x="235" y="720" width="170" height="44" rx="10" fill="' + INK + '"/>' + txt(320, 750, "نفس الإحساس", 22, "#fbf8f1");
  out += arrowHead([300, 170], 0, 14, ORANGE) + line([[220, 170], [296, 170]], ORANGE, 4) + arrowHead([300, 420], 0, 14, ORANGE) + line([[230, 420], [296, 420]], ORANGE, 4);
  return out; }

// the tired man at the kitchen table: his cups pile up, the full one does nothing any more
function coffeeMan() { var t = now(), out = "", i;
  out += '<rect width="640" height="786" fill="#e8e0cc"/>';
  for (i = 0; i < 16; i++) for (var j = 0; j < 11; j++) out += '<rect x="' + (j * 64 - (i % 2) * 32) + '" y="' + (i * 34) + '" width="62" height="32" rx="3" fill="#f3efe4" stroke="#cfc6b2" stroke-width="1.2"/>';
  out += '<rect width="640" height="560" fill="url(#pav)" opacity=".35"/>';
  out += Z.clockArc(520, 110, .62, 7 * 60 % 60 + 2);
  var P = PERSON.front({ x: 320, y: 668, s: 1.75, legs: "sit", outfit: MAN, slump: .6, breath: (Math.sin(t * 1.4) + 1) / 2,
    arms: [{ to: [230, 600], bend: 1, hand: "relaxed" }, { to: [420, 596], bend: -1, hand: "relaxed" }],
    face: { eyes: .22, brows: "worried", mouth: "yawn", tired: true, stubble: true }, head: { tilt: -9, nod: .25 } });
  out += P.svg;
  // the table: a wooden top in perspective and its front edge
  out += solidP([[-10, 590], [650, 590], [650, 640], [-10, 640]], "#a8784a", 2, 'pas') + solidP([[-10, 640], [650, 640], [650, 800], [-10, 800]], "#7a5233", 2);
  for (i = 0; i < 9; i++) out += line([[-10, 598 + i * 5], [650, 600 + i * 5 + Math.sin(i) * 2]], "#8a5e36", .8, ' opacity=".5"');
  out += Z.coffeeCup(70, 540, .5, { empty: true }) + Z.coffeeCup(140, 560, .42, { empty: true }) + Z.coffeeCup(560, 548, .46, { empty: true }) + Z.coffeeCup(610, 572, .38, { empty: true }) + Z.coffeeCup(470, 560, .55);
  for (i = 0; i < 3; i++) { var k = (t * .4 + i / 3) % 1; out += txt(400 + i * 26 + k * 20, 330 - i * 30 - k * 40, "z", 26 + i * 8, "#4a6f8a", 800) .replace('<text', '<text opacity="' + f(1 - k) + '"'); }
  out += halo(150, 470, "مابقاش بيصحّيه", 26, RED);
  return out; }

// ── the dull life: a desk with an open book, a laptop at work, friends at a café; all of it greyed ──
function studyDesk() { var out = '<rect width="300" height="340" fill="#d9cdb3"/>';
  out += solidP([[0, 190], [300, 190], [300, 340], [0, 340]], "#a8784a", 1.6, 'pas');
  for (var i = 0; i < 8; i++) out += line([[0, 200 + i * 17], [300, 196 + i * 17]], "#8a5e36", 1, ' opacity=".5"');
  out += shadow(150, 300, 130, 16);
  out += solidP([[30, 236], [148, 220], [150, 304], [24, 316]], "#fbf8f1", 1.6, 'pas') + solidP([[150, 220], [268, 236], [274, 316], [150, 304]], "#f6f1e6", 1.6, 'pas');
  out += line([[150, 220], [150, 304]], INK, 2) + '<path d="M146 222 L154 222 L154 304 L146 304 Z" fill="#000" opacity=".12"/>';
  for (i = 0; i < 6; i++) { out += line([[40, 244 + i * 10], [138, 232 + i * 10]], "#6d6a64", 1.4) + line([[162, 232 + i * 10], [258, 246 + i * 10]], "#6d6a64", 1.4); }
  out += solidP([[176, 280], [250, 258], [256, 266], [182, 288]], "#ffe066", 1, 'pas');
  out += solid([[40, 322], [230, 270], [236, 280], [46, 332]], "#e9b81c", 1.4) + '<path d="M230 270 L252 266 L236 280 Z" fill="#e8c9a0" stroke="' + INK + '" stroke-width="1.2"/>';
  out += rectS(200, 120, 80, 18, "#4a6f8a", 1.4) + rectS(196, 138, 90, 20, "#7a2e2e", 1.4) + rectS(204, 158, 78, 32, "#5e653a", 1.4);
  out += Z.lamp(30, 50, .8, false);
  return out; }
function laptopDesk() { var out = '<rect width="300" height="340" fill="#cfd6d9"/>';
  out += solidP([[0, 230], [300, 230], [300, 340], [0, 340]], "#8c8f93", 1.6, 'pas');
  out += shadow(150, 300, 120, 14);
  var scr = [[60, 70], [250, 60], [256, 220], [56, 230]];
  out += solidP(scr, "#1d2128", 2) + solidP([[68, 80], [242, 71], [247, 210], [64, 218]], "#f4f6f8", 1);
  out += '<rect x="76" y="86" width="160" height="14" fill="#2f6f4f" transform="skewY(-3)"/>';
  for (var r = 0; r < 7; r++) for (var c = 0; c < 6; c++) out += '<rect x="' + (78 + c * 26) + '" y="' + (106 + r * 14 - c * 1.3) + '" width="24" height="12" fill="' + (r % 2 ? "#e6ebef" : "#fff") + '" stroke="#b8c2ca" stroke-width=".6"/>';
  out += solidP([[56, 230], [256, 220], [292, 290], [22, 304]], "#c9ced3", 2, 'pas');
  for (r = 0; r < 4; r++) for (c = 0; c < 12; c++) { var u = c / 12, v = r / 4, x0 = lerp(lerp(70, 258, u), lerp(46, 274, u), v), y0 = lerp(lerp(234, 226, u), lerp(256, 248, u), v); out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(13 + v * 2) + '" height="4.6" rx="1" fill="#41464d"/>'; }
  out += solidP([[124, 272], [186, 270], [190, 292], [120, 294]], "#b4bac0", 1);
  out += Z.coffeeCup(40, 280, .3);
  return out; }
function cafeFriends() { var t = now(), out = '<rect width="600" height="300" fill="#e3cfa8"/>';
  out += '<path d="M0 230 L600 230 L600 300 L0 300 Z" fill="#b08a5a"/>';
  for (var i = 0; i < 5; i++) out += '<rect x="' + (20 + i * 120) + '" y="20" width="90" height="120" rx="6" fill="#f2e6c9" stroke="' + INK + '" stroke-width="1.4"/><path d="M' + (65 + i * 120) + ' 20 L' + (65 + i * 120) + ' 140 M' + (20 + i * 120) + ' 80 L' + (110 + i * 120) + ' 80" stroke="' + INK + '" stroke-width="1"/>';
  var a = PERSON.front({ x: 150, y: 250, s: .8, legs: "sit", outfit: { base: "casual", colors: { shirt: "#8a6a9a", shirtD: "#6a4a7a", pants: "#3a3d46", pantsD: "#2a2d34" } }, arms: [{ to: [120, 252], bend: 1 }, { to: [222, 236], bend: -1, hand: "relaxed" }], face: { mouth: "grin", eyes: .9 }, head: { turn: .45, tilt: 4 + alive(t, 1, 3, 2) } });
  var b = PERSON.front({ x: 450, y: 250, s: .8, legs: "sit", outfit: MAN, arms: [{ to: [378, 236], bend: 1, hand: "relaxed" }, { to: [480, 252], bend: -1 }], face: { mouth: "smile", eyes: 1 }, head: { turn: -.45, tilt: -4 } });
  out += a.svg + b.svg;
  out += solidP([[200, 232], [400, 232], [404, 246], [196, 246]], "#7a5233", 1.6) + solidP([[290, 246], [310, 246], [312, 300], [288, 300]], "#5a3a22", 1.4);
  [[250, 214], [350, 214]].forEach(function (p) { out += '<path d="M' + (p[0] - 9) + ' ' + (p[1] - 16) + ' L' + (p[0] + 9) + ' ' + (p[1] - 16) + ' L' + (p[0] + 7) + ' ' + (p[1] + 16) + ' L' + (p[0] - 7) + ' ' + (p[1] + 16) + ' Z" fill="#b5531f" opacity=".9" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + (p[0] - 6) + ' ' + (p[1] - 12) + ' L' + (p[0] - 5) + ' ' + (p[1] + 12) + '" stroke="#fff" stroke-width="2" opacity=".6"/>'; });
  return out; }
function dullLife() { var out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  out += G('', iconBoxG(14, 14, 300, 340, studyDesk()) + iconBoxG(326, 14, 300, 340, laptopDesk()) + iconBoxG(20, 380, 600, 300, cafeFriends()), 1).replace('<g>', '<g filter="url(#paGrey)">');
  out += halo(164, 344, "المذاكرة", 26, "#6d6a64") + halo(476, 344, "الشغل", 26, "#6d6a64") + halo(320, 670, "القعدة مع الناس", 26, "#6d6a64");
  out += '<rect x="210" y="712" width="220" height="52" rx="12" fill="' + INK + '"/>' + txt(320, 748, "بتبقى باهتة", 28, "#fbf8f1");
  return out; }
var IBN = 0;
function iconBoxG(x, y, w, h, inner) { var id = "pib" + (++IBN); return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>'; }

// ── the red buzzer (traced from the photo of a game-show buzzer): a black gloss cube, its rubber collar, the red dome with
//    its shine. press 0..1 pushes the dome down ──
function buzzer(x, y, s, press) { var out = "", p = (press || 0) * 14;
  out += shadow(30, 178, 200, 26, .3);
  var top = [[-130, 0], [-80, -58], [180, -58], [130, 0]], fr = [[-130, 0], [130, 0], [130, 170], [-130, 170]], sd = [[130, 0], [180, -58], [180, 112], [130, 170]];
  out += solidP(fr, "url(#paBlackG)", 2.2) + solidP(sd, "#121316", 2.2) + solidP(top, "#3c4048", 2.2, 'pas');
  out += line([[-122, 8], [-122, 160]], "#fff", 3, ' opacity=".25"') + line([[-122, 8], [120, 8]], "#fff", 2, ' opacity=".3"');
  out += '<ellipse cx="25" cy="-29" rx="112" ry="26" fill="#0c0d10" stroke="' + INK + '" stroke-width="2"/><ellipse cx="25" cy="-33" rx="98" ry="21" fill="#2a2c31" stroke="' + INK + '" stroke-width="1.4"/>';
  var dy = -33 + p, dome = 'M-73 ' + f(dy) + ' C-73 ' + f(dy - 92 + p) + ' 123 ' + f(dy - 92 + p) + ' 123 ' + f(dy) + ' A98 21 0 0 1 -73 ' + f(dy) + ' Z';
  out += '<path d="' + dome + '" fill="url(#paDome)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<path d="M-48 ' + f(dy - 20) + ' C-40 ' + f(dy - 60 + p) + ' 0 ' + f(dy - 70 + p) + ' 20 ' + f(dy - 68 + p) + '" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>';
  out += '<ellipse cx="25" cy="' + f(dy + 1) + '" rx="96" ry="18" fill="none" stroke="#5a0a05" stroke-width="2" opacity=".6"/>';
  return place(x, y, s, out); }
function redButton() { var t = now(), out = '<rect width="640" height="786" fill="' + PAPER + '"/>', i;
  out += solidP([[-10, 560], [650, 560], [650, 800], [-10, 800]], "#d9cdb3", 2, 'pas');
  var k = (t * .7) % 1, press = k < .25 ? Math.sin(k / .25 * Math.PI) : 0;
  out += buzzer(300, 520, 1.15, press);
  out += PERSON.handTap([336, 410 + press * 16], 2.2, .62, { sleeve: SLEEVE });
  var L = [["زهق", 110, 130], ["ضيقة", 100, 250], ["وحدة", 100, 370], ["قلق", 300, 120]];
  L.forEach(function (q, j) { out += line([[q[1] + 30, q[2] + 14], [lerp(q[1], 300, .5), lerp(q[2], 420, .55) - 30], [250, 440]], ORANGE, 3.4, ' stroke-dasharray="10 8" opacity=".85"') + '<rect x="' + (q[1] - 52) + '" y="' + (q[2] - 30) + '" width="104" height="48" rx="10" fill="' + INK + '"/>' + txt(q[1], q[2] + 4, q[0], 26, "#fbf8f1"); });
  out += halo(500, 640, "الزرار", 30, RED);
  return out; }

// ── the loop of guilt: the man on the edge of the bed, head in his hands, and the circle round him ──
function stormCloud(x, y, s) { var out = shape([[-60, 10], [-66, -14], [-44, -34], [-14, -36], [4, -54], [36, -50], [52, -30], [72, -24], [76, 4], [56, 18], [-44, 20]], "#7d8790", 2) + vol([[-60, 10], [-66, -14], [-44, -34], [-14, -36], [4, -54], [36, -50], [52, -30], [72, -24], [76, 4], [56, 18], [-44, 20]], 'pas');
  out += '<path d="M2 20 L-10 44 L4 44 L-8 70" stroke="#ffd34a" stroke-width="6" fill="none" stroke-linejoin="round"/>';
  for (var i = 0; i < 5; i++) out += line([[-40 + i * 22, 28], [-46 + i * 22, 46]], BLUE, 3);
  return place(x, y, s, out); }
function brokenHeart(x, y, s) { var H = [[0, 30], [-40, -4], [-50, -30], [-34, -50], [-12, -48], [0, -34], [12, -48], [34, -50], [50, -30], [40, -4]];
  var out = solid(H, "#d0453a", 2.2) + '<path d="M0 -34 L-8 -16 L6 -4 L-4 12 L0 30" stroke="#fbf8f1" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M0 -34 L-8 -16 L6 -4 L-4 12 L0 30" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  return place(x, y, s, out); }
function guiltLoop() { var t = now(), out = '<rect width="640" height="786" fill="#2c3142"/>', i;
  out += '<rect width="640" height="786" fill="url(#pav)" opacity=".4"/>';
  // the bed's edge and the floor
  out += solidP([[0, 560], [640, 560], [640, 786], [0, 786]], "#3b3530", 1.6) + solidP([[120, 470], [520, 470], [540, 560], [100, 560]], "#c9ccd4", 2, 'pas');
  var S = 1.2, base = { x: 320, y: 520, s: S, legs: "sit", outfit: MAN, slump: .7, breath: (Math.sin(t * 1.2) + 1) / 2, face: { eyes: .2, brows: "worried", mouth: "frown", tired: true, stubble: true }, head: { nod: .55, tilt: 6 + alive(t, 2, 2, 1) } };
  var J = PERSON.front(base).joints, h = J.head;   // the kit's «hand on the forehead, elbow out» (person-demo), the other hand on the thigh
  var P = PERSON.front(Object.assign({}, base, { arms: [{ to: [320 - 40 * S, 520 + 2 * S], hand: "relaxed", bend: 1, rot: 70 }, { to: [h[0] + 23 * S, h[1] - 13 * S], bend: 1, hand: "flat", front: true, rot: -168, palm: true }] }));
  out += P.svg;
  // the ring of arrows: ضيقة → الزرار → ندم → back
  var C = [320, 400], R = 250, N = [["ضيقة", -90], ["الزرار", 30], ["ندم", 150]];
  for (i = 0; i < 3; i++) { var a0 = (N[i][1] + 26) * Math.PI / 180, a1 = (N[i][1] + 94) * Math.PI / 180, pts = []; for (var k = 0; k <= 12; k++) { var a = lerp(a0, a1, k / 12); pts.push([C[0] + Math.cos(a) * R, C[1] + Math.sin(a) * R * .95]); }
    out += line(pts, ORANGE, 9, ' opacity=".95"') + arrowHead(pts[12], Math.atan2(pts[12][1] - pts[11][1], pts[12][0] - pts[11][0]), 22, ORANGE); }
  var spin = (t * .25) % 1, sa = (-90 + spin * 360) * Math.PI / 180; out += dopa(C[0] + Math.cos(sa) * R, C[1] + Math.sin(sa) * R * .95, 10, .9);
  N.forEach(function (n) { var a = n[1] * Math.PI / 180, x = C[0] + Math.cos(a) * R, y = C[1] + Math.sin(a) * R * .95;
    out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="66" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>';
    out += n[0] === "ضيقة" ? stormCloud(x, y - 10, .62) : n[0] === "الزرار" ? buzzer(x - 6, y - 4, .28, 0) : brokenHeart(x, y - 10, .8);
    out += '<rect x="' + f(x - 50) + '" y="' + f(y + 40) + '" width="100" height="40" rx="10" fill="' + INK + '"/>' + txt(x, y + 68, n[0], 24, "#fbf8f1"); });
  return out; }

// ── the gold wedding bands (traced from the photo of two grooved bands standing on edge) in a red velvet ring box ──
function band(x, y, s, rot) { var out = "";
  out += '<ellipse cx="9" cy="0" rx="34" ry="74" fill="none" stroke="' + INK + '" stroke-width="20"/><ellipse cx="9" cy="0" rx="34" ry="74" fill="none" stroke="#8a6214" stroke-width="16"/>';
  out += '<ellipse cx="0" cy="0" rx="34" ry="74" fill="none" stroke="' + INK + '" stroke-width="20"/><ellipse cx="0" cy="0" rx="34" ry="74" fill="none" stroke="url(#paGold)" stroke-width="16"/>';
  out += '<ellipse cx="0" cy="0" rx="29" ry="69" fill="none" stroke="#8a6214" stroke-width="1.4"/><ellipse cx="0" cy="0" rx="39" ry="79" fill="none" stroke="#8a6214" stroke-width="1.4"/>';
  out += '<path d="M-30 -40 A34 74 0 0 1 -6 -72" stroke="#fffbe0" stroke-width="5" fill="none" opacity=".9"/><path d="M30 30 A34 74 0 0 1 10 70" stroke="#fff1b8" stroke-width="3" fill="none" opacity=".7"/>';
  return place(x, y, s, out, rot); }
function ringBox(x, y, s) { var out = "";
  out += shadow(0, 96, 190, 22, .3);
  out += solidP([[-170, -150], [170, -150], [150, -20], [-150, -20]], "#5a0c14", 2.2);
  out += solidP([[-156, -140], [156, -140], [140, -30], [-140, -30]], "url(#paVelvet)", 1.4);
  out += '<path d="M-130 -110 Q0 -136 130 -110" stroke="#fff" stroke-width="4" fill="none" opacity=".25"/>';
  out += solidP([[-180, -10], [180, -10], [180, 90], [-180, 90]], "#6a0e18", 2.2) + solidP([[-180, -10], [180, -10], [160, -40], [-160, -40]], "#8a1620", 2);
  out += '<path d="M-150 -20 Q0 -44 150 -20 Q0 6 -150 -20 Z" fill="url(#paVelvet)" stroke="' + INK + '" stroke-width="1.6"/><path d="M-110 -22 Q0 -30 110 -22" stroke="#3a060c" stroke-width="5" fill="none"/>';
  out += band(-44, -80, .8, -8) + band(44, -80, .7, 8);
  out += line([[-176, 0], [176, 0]], "#d8a63a", 2);
  return place(x, y, s, out); }
function ringsScreen() { var t = now(), out = '<rect width="640" height="786" fill="#2a2f3c"/>';
  out += '<circle cx="470" cy="300" r="300" fill="url(#paCold)"/>';
  out += solidP([[-10, 600], [650, 600], [650, 800], [-10, 800]], "#4a3a30", 2);
  out += ringBox(190, 560, 1);
  out += G('rotate(8 470 330)', Z.phoneBack(470, 330, 3, 0, true) );
  out += '<rect x="372" y="150" width="196" height="380" rx="26" fill="#cfe9ff" opacity=".18" filter="url(#paB10)" transform="rotate(8 470 330)"/>';
  out += '<path d="M380 470 L230 520 L230 640 L420 560 Z" fill="#bfe3ff" opacity="' + f(.18 + .04 * Math.sin(t * 2)) + '" filter="url(#paB10)"/>';
  out += halo(180, 700, "العلاقة الحقيقية", 28, "#e9b81c".replace("#e9b81c", "#b38810")) + halo(470, 640, "الشاشة", 30, BLUE);
  out += '<rect x="130" y="40" width="380" height="54" rx="12" fill="#fbf8f1"/>' + txt(320, 77, "الجسم اتعود على الشاشة", 28, RED);
  return out; }

// ── the three myths, each after a photo: a human eye, a paddle hair brush with fallen hair, a baby's pacifier ──
function eye(x, y, s, o) { o = o || {}; var t = now(), out = "", i, bl = o.blink ? 1 : 0;
  out += '<path d="M-150 -60 Q0 -130 150 -60 L150 90 Q0 140 -150 90 Z" fill="#d9a483"/>' + '<path d="M-150 -60 Q0 -130 150 -60 L150 90 Q0 140 -150 90 Z" fill="url(#pav)" opacity=".5"/>';
  for (i = 0; i < 28; i++) out += line([[-120 + i * 8, -90 - Math.sin(i / 27 * Math.PI) * 18], [-110 + i * 8, -98 - Math.sin(i / 27 * Math.PI) * 22]], "#3a2416", 3.4);
  var E = [[-118, 6], [-80, -36], [-20, -56], [40, -50], [96, -22], [122, 8], [90, 34], [30, 50], [-40, 46], [-92, 30]];
  out += shape(E, "url(#paEyeW)", 0);
  out += clipTo(E, '<circle cx="8" cy="0" r="46" fill="url(#paIris)"/>' + (function () { var r = ""; for (var k = 0; k < 60; k++) { var a = k / 60 * 6.283; r += line([[8 + Math.cos(a) * 16, Math.sin(a) * 16], [8 + Math.cos(a) * 44, Math.sin(a) * 44]], k % 2 ? "#d79a4a" : "#5a3412", 1, ' opacity=".55"'); } return r; })() +
    '<circle cx="8" cy="0" r="46" fill="none" stroke="#2a1606" stroke-width="4"/><circle cx="8" cy="0" r="17" fill="#0a0604"/><circle cx="-6" cy="-14" r="8" fill="#fff" opacity=".9"/><circle cx="24" cy="12" r="3" fill="#fff" opacity=".7"/>' +
    '<path d="M-130 -40 Q0 -80 130 -40 L130 -10 Q0 -50 -130 -10 Z" fill="#000" opacity=".18"/>');
  out += '<path d="' + CR(E, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  out += '<path d="M-100 -30 Q-20 -84 104 -34" stroke="#8a5a3e" stroke-width="2" fill="none"/><path d="M-110 -18 Q-20 -76 110 -20" stroke="#b87a5a" stroke-width="1.4" fill="none" opacity=".6"/>';
  for (i = 0; i < 20; i++) { var u = i / 19, px = lerp(-100, 110, u), py = -36 - Math.sin(u * Math.PI) * 22, a = -1.9 + u * .9; out += line([[px, py], [px + Math.cos(a) * 12, py + Math.sin(a) * 18], [px + Math.cos(a) * 18 + 4, py + Math.sin(a) * 24]], "#1a0e06", 2); }
  for (i = 0; i < 12; i++) { var v = i / 11, qx = lerp(-80, 100, v), qy = 32 + Math.sin(v * Math.PI) * 14; out += line([[qx, qy], [qx + 2, qy + 9]], "#2a1606", 1.4); }
  out += '<path d="M-118 6 q-8 4 -4 10" stroke="#c46a6a" stroke-width="5" fill="none"/>';
  return place(x, y, s, out); }
var BRUSH = null;
function hairBrush(x, y, s) { var out = "", i, B = BRUSH || [[-120, -54], [-60, -60], [10, -44], [30, -10], [60, 6], [150, 30], [170, 50], [160, 62], [70, 50], [0, 34], [-80, 30], [-140, 16], [-150, -20]];
  out += shadow(10, 70, 170, 14);
  out += solid(B, "#2c2f35", 2.2, 'pas') + line([[-110, -40], [0, -30]], "#fff", 3, ' opacity=".25"') + '<ellipse cx="146" cy="42" rx="9" ry="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.4"/>';
  var cols = ["#f05a7e", "#ffd23f", "#3bceac", "#5a8dee", "#ff8c42", "#b56be0"];
  for (i = 0; i < 46; i++) { var u = rnd(i * 3), v = rnd(i * 7), px = -130 + u * 140, py = -40 + v * 56 - (px > -20 ? (px + 20) * .2 : 0), h = 28 + rnd(i) * 10, c = cols[i % 6];
    out += line([[px, py], [px - 2, py - h]], c, 3) + '<circle cx="' + f(px - 2) + '" cy="' + f(py - h) + '" r="3.6" fill="' + c + '" stroke="' + INK + '" stroke-width=".8"/>'; }
  for (i = 0; i < 9; i++) { var sx = -120 + i * 16, sy = -70 - rnd(i) * 20; out += '<path d="M' + f(sx) + ' ' + f(sy) + ' C' + f(sx + 40) + ' ' + f(sy - 30) + ' ' + f(sx + 70) + ' ' + f(sy + 40) + ' ' + f(sx + 120 + rnd(i * 5) * 40) + ' ' + f(sy + 10) + '" stroke="#3a2214" stroke-width="1.4" fill="none" opacity=".85"/>'; }
  return place(x, y, s, out); }
function pacifier(x, y, s) { var out = "";
  out += shadow(0, 104, 120, 14);
  out += '<ellipse cx="-30" cy="-36" rx="62" ry="58" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse cx="-30" cy="-36" rx="62" ry="58" fill="none" stroke="#f3a6c0" stroke-width="17"/><path d="M-80 -60 A62 58 0 0 1 -40 -92" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>';
  var S = [[-118, 10], [-96, -28], [-50, -40], [0, -20], [50, -40], [96, -28], [118, 10], [100, 52], [50, 66], [0, 50], [-50, 66], [-100, 52]];
  out += solid(S, "#fbf3f6", 2.4, 'pas') + '<ellipse cx="-62" cy="18" rx="22" ry="14" fill="#f3c9d6" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="62" cy="18" rx="22" ry="14" fill="#f3c9d6" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<ellipse cx="0" cy="16" rx="30" ry="26" fill="#f6b8cb" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M-14 30 C-30 70 -26 110 0 116 C26 110 30 70 14 30 Z" fill="#f4e9d8" fill-opacity=".85" stroke="' + INK + '" stroke-width="2"/><path d="M-8 44 C-16 76 -12 100 -2 106" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>';
  return place(x, y, s, out); }
function myths() { var out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  var B = [[14, "بتعمي؟", function () { return eye(100, 150, .62); }], [222, "بتوقّع الشعر؟", function () { return hairBrush(100, 160, .58); }], [430, "بتعمل عقم؟", function () { return pacifier(98, 140, .72); }]];
  B.forEach(function (b) { out += iconBoxG(b[0], 20, 196, 280, '<rect width="196" height="280" fill="#f6f1e6"/>' + b[2]()) + halo(b[0] + 98, 336, b[1], 26, INK) + stamp(b[0] + 98, 240, .8, "خرافة", -10); });
  out += '<rect x="20" y="380" width="600" height="380" rx="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>';
  out += check(70, 432, 26, 9) + txt(330, 446, "الضرر الحقيقي", 34, GREEN);
  out += buzzer(320, 600, .6, 0);
  var S = [[90, 520], [110, 640], [550, 520], [530, 650], [200, 720], [440, 720]];
  S.forEach(function (p, i) { out += stormCloud(p[0], p[1], .34) + line([[p[0], p[1]], [lerp(p[0], 330, .6), lerp(p[1], 560, .6)]], ORANGE, 2.6, ' stroke-dasharray="6 6"'); });
  out += halo(320, 690, "لما تبقى الحل الوحيد لأي ضيقة", 24, RED);
  return out; }

// ── «بتيجيلك إمتى؟»: the night bedroom under a magnifier ──
function triggers() { var out = Z.bedroom({ night: 1 }), C = [322, 420], R = 168;
  out += '<rect width="640" height="786" fill="#0b0f1c" opacity=".35"/>';
  out += clipD('M' + (C[0] - R) + ' ' + C[1] + ' a' + R + ' ' + R + ' 0 1 0 ' + (2 * R) + ' 0 a' + R + ' ' + R + ' 0 1 0 ' + (-2 * R) + ' 0', G('translate(' + C[0] + ' ' + C[1] + ') scale(1.6) translate(' + (-C[0]) + ' ' + (-C[1] + 40) + ')', Z.bedroom({ night: 1 })) + '<circle cx="' + (C[0] - 60) + '" cy="' + (C[1] - 80) + '" r="90" fill="#fff" opacity=".12"/>');
  var hx = C[0] + Math.cos(.8) * R, hy = C[1] + Math.sin(.8) * R;
  out += '<path d="M' + f(hx) + ' ' + f(hy) + ' L' + f(hx + 110) + ' ' + f(hy + 110) + '" stroke="' + INK + '" stroke-width="40" stroke-linecap="round"/><path d="M' + f(hx) + ' ' + f(hy) + ' L' + f(hx + 110) + ' ' + f(hy + 110) + '" stroke="#5a3a22" stroke-width="32" stroke-linecap="round"/><path d="M' + f(hx + 6) + ' ' + f(hy) + ' L' + f(hx + 104) + ' ' + f(hy + 98) + '" stroke="#8a5e36" stroke-width="8" stroke-linecap="round"/>';
  out += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + (R + 8) + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + (R + 8) + '" fill="none" stroke="url(#paSteel)" stroke-width="16"/>';
  [["لوحدك؟", 120, 120], ["بالليل؟", 320, 80], ["زهقان؟", 520, 120]].forEach(function (q) { out += '<rect x="' + (q[1] - 74) + '" y="' + (q[2] - 32) + '" width="148" height="54" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + txt(q[1], q[2] + 6, q[0], 28, RED); });
  return out; }

// ── the bedroom door at night (after the photo of a dark wood door with a glass slit and a steel lever), the phone charging
//    on the hall shelf outside it; the filter's block screen ──
function door(x, y, s, o) { o = o || {}; var out = "";
  out += solidP([[-20, -20], [290, -20], [290, 660], [-20, 660]], "#e9e4da", 2, 'pas');
  out += solidP([[0, 0], [270, 0], [270, 660], [0, 660]], "url(#paDoor)", 2.4);
  for (var i = 0; i < 14; i++) out += line([[10 + i * 18, 4], [8 + i * 18 + Math.sin(i) * 3, 656]], "#2a160a", 1, ' opacity=".35"');
  out += solidP([[118, 60], [152, 60], [152, 560], [118, 560]], "#2c3442", 1.6) + '<path d="M122 64 L148 64 L148 556 L122 556 Z" fill="#8fb0d8" opacity=".25"/><path d="M126 70 L132 70 L132 300 L126 300 Z" fill="#fff" opacity=".35"/>';
  out += rectS(214, 300, 18, 70, "#c9d0d5", 1.4) + solidP([[220, 322], [262, 316], [264, 328], [222, 334]], "url(#paSteel)", 1.6) + '<circle cx="223" cy="356" r="4" fill="' + INK + '"/>';
  out += '<path d="M0 652 L270 652 L270 660 L0 660 Z" fill="#ffcf8a" opacity="' + (o.light ? .6 : 0) + '"/>';
  return place(x, y, s, out); }
function filterScreen(x, y, s) { var out = "";
  out += '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="#1b1e26" stroke="' + INK + '" stroke-width="3"/><rect x="-114" y="-236" width="228" height="472" rx="26" fill="#f4f6f8"/>';
  out += '<rect x="-114" y="-236" width="228" height="56" fill="#e6ebef"/><rect x="-98" y="-222" width="196" height="28" rx="14" fill="#fff" stroke="#b8c2ca"/><circle cx="-80" cy="-208" r="5" fill="none" stroke="#6d6a64" stroke-width="2"/>';
  out += '<path d="M0 -150 L70 -122 L70 -60 C70 -10 36 20 0 36 C-36 20 -70 -10 -70 -60 L-70 -122 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/><path d="M0 -136 L56 -112 L56 -62 C56 -22 28 4 0 18 Z" fill="#fff" opacity=".2"/>';
  out += '<rect x="-24" y="-80" width="48" height="40" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><path d="M-14 -80 L-14 -96 A14 14 0 0 1 14 -96 L14 -80" stroke="#fbf8f1" stroke-width="7" fill="none"/><circle cx="0" cy="-62" r="5" fill="' + INK + '"/>';
  out += txt(0, 90, "الموقع ده", 26, INK) + txt(0, 126, "محجوب", 34, RED) + '<rect x="-80" y="160" width="160" height="40" rx="20" fill="' + BLUE + '"/>' + txt(0, 187, "رجوع", 20, "#fff");
  return place(x, y, s, out); }
function doorFilter() { var t = now(), out = '<rect width="640" height="786" fill="#3a3c44"/>';
  out += '<rect width="640" height="786" fill="url(#pav)" opacity=".4"/>';
  out += solidP([[-10, 690], [650, 690], [650, 800], [-10, 800]], "#5a4030", 2);
  for (var i = 0; i < 8; i++) out += line([[-10 + i * 90, 690], [-40 + i * 100, 800]], "#3a2818", 1.4);
  out += door(40, 120, .86, { light: 0 });
  out += '<text x="160" y="96" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#ffe2a6">أوضة النوم</text>';
  // the hall shelf, the phone lying on it charging, the cable to the wall socket
  out += solidP([[300, 580], [470, 580], [470, 596], [300, 596]], "#8a5e36", 1.8, 'pas') + line([[320, 596], [330, 690]], INK, 4) + line([[450, 596], [440, 690]], INK, 4);
  out += solidP([[336, 566], [420, 566], [428, 580], [328, 580]], "#16181e", 1.6) + '<path d="M340 568 L416 568 L422 578 L334 578 Z" fill="#3fbf6a" opacity="' + f(.5 + .3 * Math.sin(t * 3)) + '"/>';
  out += line([[428, 576], [452, 600], [470, 640], [484, 650]], "#f4f4f4", 3) + rectS(476, 636, 30, 36, "#f4f4f4", 1.6) + '<circle cx="486" cy="650" r="2" fill="' + INK + '"/><circle cx="496" cy="650" r="2" fill="' + INK + '"/>';
  out += halo(392, 660, "برة الأوضة", 26, ORANGE);
  out += iconBoxG(400, 40, 226, 440, '<rect width="226" height="440" fill="' + PAPER + '"/>' + filterScreen(113, 222, .78));
  out += '<rect x="410" y="490" width="206" height="44" rx="10" fill="' + INK + '"/>' + txt(513, 520, "وفلتر يقفلها", 24, "#fbf8f1");
  return out; }

// ── get up and move: a hand shower, a sneaker, a hex dumbbell, a call; the man walking out ──
function showerHead(x, y, s, on) { var t = now(), out = "", i;
  out += '<path d="M-150 120 L40 -20" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-150 120 L40 -20" stroke="url(#paChrome)" stroke-width="24" stroke-linecap="round"/><path d="M-140 106 L36 -24" stroke="#fff" stroke-width="5" opacity=".7"/>';
  out += G('rotate(-24 70 -40)', '<ellipse cx="70" cy="-40" rx="86" ry="54" fill="url(#paChrome)" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="80" cy="-36" rx="70" ry="42" fill="#8b949b" stroke="' + INK + '" stroke-width="1.6"/>' +
    (function () { var r = ""; for (var k = 0; k < 36; k++) { var a = k / 36 * 6.283 * 3, rr = 10 + (k % 12) * 4.6; r += '<circle cx="' + f(80 + Math.cos(a) * rr * 1.4) + '" cy="' + f(-36 + Math.sin(a) * rr) + '" r="3.4" fill="#3a3f45" stroke="#1a1d20" stroke-width=".6"/>'; } return r; })());
  if (on) for (i = 0; i < 26; i++) { var u = rnd(i), k = (t * 1.5 + rnd(i * 3)) % 1, px = 30 + u * 110 + k * 30, py = 0 + k * 170; out += line([[px, py], [px + 5, py + 18]], "#6fb7e0", 2.4, ' opacity="' + f(1 - k * .7) + '"'); }
  return place(x, y, s, out); }
function sneaker(x, y, s) { var out = shadow(0, 70, 170, 12);
  var U = [[-150, 30], [-150, -20], [-140, -60], [-116, -76], [-100, -60], [-80, -40], [-40, -56], [10, -80], [40, -60], [90, -30], [130, -8], [156, 14], [160, 34]];
  out += solid(U.concat([[150, 44], [-150, 44]]), "#f6f6f2", 2.2, 'pas');
  out += solid([[-152, 30], [160, 30], [166, 52], [150, 66], [-150, 66], [-160, 50]], "#fbfbf9", 2.2, 'pas') + line([[-150, 56], [156, 56]], "#c9c9c4", 1.4);
  out += solid([[-150, -20], [-140, -60], [-116, -76], [-100, -60], [-112, -30], [-130, -4]], "#2a2c31", 1.8);
  out += line([[-110, 0], [-60, -20], [20, -26], [80, -10], [140, 20]], "#b9b9b4", 1.2, ' stroke-dasharray="3 3"') + line([[-130, 24], [-20, 10], [60, 12], [150, 28]], "#b9b9b4", 1.2, ' stroke-dasharray="3 3"');
  for (var i = 0; i < 5; i++) { var px = -30 + i * 16, py = -60 + i * 9; out += '<circle cx="' + px + '" cy="' + py + '" r="3" fill="#d0d0ca" stroke="' + INK + '" stroke-width="1"/>' + line([[px - 6, py - 6], [px + 18, py + 6]], "#fff", 4) + line([[px - 6, py - 6], [px + 18, py + 6]], INK, .8, ' opacity=".5"'); }
  out += '<path d="M-20 -66 q-30 -30 -10 -40 q20 4 6 30" stroke="#fff" stroke-width="4" fill="none"/><path d="M-20 -66 q-30 -30 -10 -40 q20 4 6 30" stroke="' + INK + '" stroke-width="1" fill="none"/>';
  return place(x, y, s, out); }
function hexEnd(cx, cy, w, h, dark) { var P = [], i; for (i = 0; i < 6; i++) { var a = (i * 60 + 30) * Math.PI / 180; P.push([cx + Math.cos(a) * w, cy + Math.sin(a) * h]); } return solidP(P, dark ? "#4a4e54" : "url(#paRubber)", 2.2, 'pas'); }
function dumbbell(x, y, s) { var out = shadow(0, 92, 190, 14);
  out += hexEnd(110, 10, 66, 76, true) + hexEnd(96, 10, 66, 76) ;
  out += '<rect x="-60" y="-4" width="140" height="28" fill="url(#paChrome)" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 14; i++) out += line([[-50 + i * 9, -2], [-46 + i * 9, 22]], "#5a646c", 1, ' opacity=".6"');
  out += hexEnd(-96, 10, 80, 90, true) + hexEnd(-112, 10, 80, 90);
  out += '<path d="M-150 -40 L-130 -70" stroke="#fff" stroke-width="5" opacity=".35"/>';
  return place(x, y, s, out); }
function callPhone(x, y, s) { var t = now(), out = '<rect x="-80" y="-150" width="160" height="300" rx="24" fill="#1b1e26" stroke="' + INK + '" stroke-width="2.6"/><rect x="-70" y="-140" width="140" height="280" rx="18" fill="#2f5d4a"/>';
  out += '<circle cx="0" cy="-60" r="34" fill="#d9c7a8" stroke="' + INK + '" stroke-width="1.6"/><path d="M-34 -30 C-34 -50 34 -50 34 -30" fill="#d9c7a8"/>' + txt(0, 10, "صاحبك", 22, "#fff") + txt(0, 36, "بيتصل…", 16, "#cfe9d9", 700);
  out += '<circle cx="-36" cy="100" r="20" fill="#d33a2a"/><circle cx="36" cy="100" r="' + f(20 + 3 * Math.sin(t * 6)) + '" fill="#3fbf6a"/><path d="M28 94 q8 -8 16 0 l-4 8 q-4 -2 -8 0 z" fill="#fff"/>';
  return place(x, y, s, out); }
function moveOut() { var t = now(), out = '<rect width="640" height="786" fill="url(#paSky2)"/>';
  for (var i = 0; i < 6; i++) out += solidP([[i * 120 - 20, 520 - (i % 3) * 60], [i * 120 + 90, 520 - (i % 3) * 60], [i * 120 + 90, 640], [i * 120 - 20, 640]], ["#e7d6b8", "#d9c4a0", "#efe0c4"][i % 3], 1.4, 'pas');
  out += solidP([[-10, 640], [650, 640], [650, 800], [-10, 800]], "#c9c1b0", 2) + line([[-10, 690], [650, 690]], "#a89f8c", 2);
  out += '<path d="M540 640 L540 520" stroke="#6b4a2a" stroke-width="12"/><circle cx="540" cy="490" r="60" fill="#6f9a4a" stroke="' + INK + '" stroke-width="2"/><circle cx="520" cy="470" r="30" fill="#8ab35e" opacity=".8"/>';
  var ph = t * 5, o = Object.assign({ x: 0, s: .98, dir: 1, lean: 4, outfit: { base: "casual", colors: { shirt: "#c55a3a", shirtD: "#9a4028", pants: "#3a3d46", pantsD: "#2a2d34" } }, breath: (Math.sin(t * 2) + 1) / 2, face: { eyes: 1, mouth: "smile", brows: "neutral" } }, PERSON.walkPose(ph, 1));
  o.x = 250 + Math.sin(t * .3) * 4; o.y = PERSON.sideHipY(o, 700);
  out += PERSON.side(o).svg;
  var B = [["دش", showerHead(80, 70, .42, true)], ["مشي", sneaker(75, 80, .4)], ["تمرين", dumbbell(75, 80, .36)], ["مكالمة", callPhone(75, 75, .4)]];
  B.forEach(function (b, j) { var bx = 10 + j * 156; out += iconBoxG(bx, 14, 150, 170, '<rect width="150" height="170" fill="#fbf8f1"/>' + b[1]) + '<rect x="' + (bx + 25) + '" y="168" width="100" height="40" rx="10" fill="' + INK + '"/>' + txt(bx + 75, 196, b[0], 22, "#fbf8f1"); });
  out += halo(320, 252, "قوم… ماتقعدش مكانك", 30, GREEN);
  return out; }

// ── the urge is a wave (after photos of a breaking wave): the curl, the lip of foam, spray; the curve that rises and breaks ──
function wave(o) { var t = now(), out = '<rect width="640" height="420" fill="url(#paSky2)"/>', i, ph = t * .5;
  out += '<rect y="250" width="640" height="170" fill="url(#paSea)"/>';
  var F = [[-10, 300], [80, 280], [180, 220], [260, 150], [330, 110], [400, 100], [452, 116], [478, 150], [470, 186], [440, 196], [420, 180], [430, 160], [410, 150], [380, 170], [360, 230], [380, 300], [460, 340], [650, 340], [650, 420], [-10, 420]];
  out += shape(F, "url(#paSeaFace)", 2.2) + vol(F, 'pas');
  out += '<path d="M380 170 C350 220 360 280 420 320 C380 300 340 250 350 200 Z" fill="#1f5a6e" opacity=".7"/>';
  for (i = 0; i < 12; i++) out += line([[100 + i * 22, 290 - i * 10], [180 + i * 18, 250 - i * 12], [260 + i * 10, 230 - i * 8]], "#fff", 1.6, ' opacity=".45"');
  var foam = [[300, 120], [340, 96], [390, 84], [440, 92], [480, 120], [500, 156], [488, 186], [462, 196]];
  out += line(foam, "#fff", 16) + line(foam, "#e9f6f6", 8);
  for (i = 0; i < 30; i++) { var a = rnd(i) * 3.14 + 3.3, rr = 20 + rnd(i * 3) * 70, k = (ph + rnd(i * 5)) % 1; out += '<circle cx="' + f(440 + Math.cos(a) * rr * (1 + k * .4)) + '" cy="' + f(110 + Math.sin(a) * rr * .8 - k * 30) + '" r="' + f(2 + rnd(i * 7) * 4) + '" fill="#fff" opacity="' + f(.9 - k * .7) + '"/>'; }
  for (i = 0; i < 6; i++) out += '<path d="M' + (480 + i * 30) + ' ' + (330 + (i % 2) * 8) + ' q14 -8 28 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>';
  return out; }
function waveUrge() { var t = now(), out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  out += iconBoxG(14, 14, 612, 410, wave());
  var X0 = 70, X1 = 600, Y0 = 720, H = 230, pts = [], i;
  for (i = 0; i <= 60; i++) { var u = i / 60, v = u < .42 ? Math.pow(u / .42, 1.6) : Math.exp(-Math.pow((u - .42) / .26, 2)); pts.push([lerp(X0, X1, u), Y0 - v * H]); }
  out += line([[X0, Y0], [X1 + 10, Y0]], INK, 2.6) + arrowHead([X1 + 14, Y0], 0, 12) + line([[X0, Y0], [X0, Y0 - H - 30]], INK, 2.6) + arrowHead([X0, Y0 - H - 34], -1.57, 12);
  out += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' L' + X1 + ' ' + Y0 + ' L' + X0 + ' ' + Y0 + ' Z" fill="' + ORANGE + '" opacity=".15"/>' + line(pts, ORANGE, 6);
  var k = (t * .12) % 1, q = pts[Math.round(k * 60)]; out += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="12" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  out += txt(X0 + 4, Y0 - H - 44, "الرغبة", 22, ORANGE, 800, "start") + txt(X1 - 30, Y0 + 34, "الوقت", 22, INK, 800);
  out += halo(pts[25][0] - 20, pts[25][1] - 26, "بتعلى", 26, RED) + halo(pts[46][0] + 30, pts[46][1] - 30, "وبتنكسر لوحدها", 26, GREEN);
  return out; }

// ── the streak calendar: checks, one fall, start again right away; the receptors come back ──
function streakCal(x, y, s, o) { o = o || {}; var out = "", i, fall = o.fall || 11;
  out += '<rect x="6" y="8" width="420" height="440" fill="#000" opacity=".22" filter="url(#paB5)"/>' + rectS(0, 0, 420, 440, "#f7f3ea", 2, 'pas') + rectS(0, 0, 420, 70, "#4a6f8a", 2);
  for (i = 0; i < 12; i++) out += '<path d="M' + (24 + i * 34) + ' 10 a6 9 0 1 1 0 -0.1" fill="none" stroke="#8a8f96" stroke-width="2.6"/><circle cx="' + (24 + i * 34) + '" cy="11" r="2.4" fill="' + INK + '"/>';
  out += txt(210, 54, "يناير", 30, "#fbf8f1");
  for (i = 0; i < 28; i++) { var c = i % 7, r = Math.floor(i / 7), cx = 38 + c * 57, cy = 112 + r * 84, d = i + 1;
    out += '<rect x="' + (cx - 27) + '" y="' + (cy - 30) + '" width="54" height="78" fill="none" stroke="#c9bfae" stroke-width="1.2"/>' + '<text x="' + (cx - 20) + '" y="' + (cy - 12) + '" style="font:700 13px Noto Sans;fill:#6d6a64">' + d + '</text>';
    if (d < fall || (d > fall && d <= (o.upto || 20))) out += check(cx + 2, cy + 14, 16, 6);
    if (d === fall) out += cross(cx + 2, cy + 14, 16, 6);
    if (d === fall + 1) out += '<ellipse cx="' + (cx + 2) + '" cy="' + (cy + 12) + '" rx="26" ry="30" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'; }
  return place(x, y, s, out); }
function streak() { var t = now(), out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  out += streakCal(30, 30, 1.38, { fall: 11, upto: 20 });
  out += line([[300, 470], [240, 520], [150, 560]], ORANGE, 3) + '<rect x="40" y="540" width="200" height="50" rx="12" fill="' + ORANGE + '"/>' + txt(140, 574, "ابدأ تاني على طول", 22, "#fbf8f1");
  out += iconBoxG(300, 520, 320, 250, '<rect width="320" height="250" fill="#f6f1e6"/>' + Z.synapse(160, 70, .42, { rec: 7, flood: .15 }));
  out += halo(460, 760, "المخ بيتعافى", 26, GREEN);
  return out; }

// ── the psychiatrist's room (after photos of a therapy session): the doctor in a yellow armchair with his clipboard, the man
//    on the sofa leaning forward, the plant, the framed certificates, the window ──
function armchair(cx, fl, s, col) { var out = "", c = col || "#e0b23a", d = "#b8891e";
  out += shadow(cx, fl + 4, 130 * s, 12 * s);
  out += solid([[cx - 100 * s, fl - 120 * s], [cx - 90 * s, fl - 300 * s], [cx, fl - 320 * s], [cx + 90 * s, fl - 300 * s], [cx + 100 * s, fl - 120 * s]], c, 2.2, 'pas');
  out += solid([[cx - 92 * s, fl - 110 * s], [cx + 92 * s, fl - 110 * s], [cx + 96 * s, fl - 70 * s], [cx - 96 * s, fl - 70 * s]], c, 2);
  out += solid([[cx - 130 * s, fl - 60 * s], [cx - 124 * s, fl - 190 * s], [cx - 92 * s, fl - 200 * s], [cx - 86 * s, fl - 60 * s]], d, 2.2, 'pas') + solid([[cx + 130 * s, fl - 60 * s], [cx + 124 * s, fl - 190 * s], [cx + 92 * s, fl - 200 * s], [cx + 86 * s, fl - 60 * s]], d, 2.2, 'pas');
  out += solid([[cx - 130 * s, fl - 70 * s], [cx + 130 * s, fl - 70 * s], [cx + 130 * s, fl - 30 * s], [cx - 130 * s, fl - 30 * s]], d, 2);
  [-110, 110].forEach(function (k) { out += line([[cx + k * s, fl - 30 * s], [cx + k * 1.06 * s, fl]], "#5a3a22", 7 * s); });
  return out; }
function doctor() { var t = now(), out = '<rect width="640" height="786" fill="#e9e2d2"/>', i;
  out += '<rect x="360" y="60" width="230" height="250" fill="#cfe2ea" stroke="' + INK + '" stroke-width="3"/><path d="M475 60 L475 310 M360 185 L590 185" stroke="#fbf8f1" stroke-width="8"/><rect x="350" y="304" width="250" height="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  out += rectS(60, 80, 110, 80, "#5a3a22", 2) + rectS(70, 90, 90, 60, "#f7f3ea", 1) + line([[80, 106], [150, 106]], "#6d6a64", 2) + line([[86, 120], [144, 120]], "#6d6a64", 1.4) + '<circle cx="140" cy="136" r="8" fill="#c9a03a"/>';
  out += rectS(190, 100, 90, 70, "#5a3a22", 2) + rectS(198, 108, 74, 54, "#f7f3ea", 1) + line([[206, 122], [264, 122]], "#6d6a64", 2) + '<circle cx="256" cy="148" r="7" fill="#c9a03a"/>';
  out += solidP([[-10, 640], [650, 640], [650, 800], [-10, 800]], "#b9a07a", 2);
  out += solidP([[590, 640], [630, 640], [622, 560], [598, 560]], "#c97a4a", 1.8) + (function () { var r = ""; for (var k = 0; k < 9; k++) { var a = -2.6 + k * .26 + alive(t, k, .04, 1); r += shape([[610, 560], [610 + Math.cos(a) * 60, 560 + Math.sin(a) * 90], [614 + Math.cos(a + .1) * 90, 560 + Math.sin(a + .1) * 130]], k % 2 ? "#5f8a3a" : "#4f7a2f", 1.4); } return r; })();
  // the sofa on the left with the man leaning forward, elbows on his knees, hands together
  out += PERSON.sofaFront(170, 690, 300, 1);
  var J = PERSON.front({ x: 170, y: 600, s: 1.15, legs: "sit", outfit: MAN, lean: 6, slump: .5 }).joints, kn = J.knee;
  out += PERSON.front({ x: 170, y: 600, s: 1.15, legs: "sit", outfit: MAN, lean: 6, slump: .5, breath: (Math.sin(t * 1.3) + 1) / 2, arms: [{ to: [180, 596], bend: 1, hand: "relaxed" }, { to: [196, 600], bend: -1, hand: "relaxed" }], face: { eyes: .8, brows: "worried", mouth: "neutral", stubble: true }, head: { turn: .5, nod: .15 } }).svg;
  out += armchair(470, 690, 1, "#e0b23a");
  out += PERSON.front({ x: 470, y: 590, s: 1.1, legs: "sit", outfit: "doctor", breath: (Math.sin(t * 1.1 + 1) + 1) / 2, arms: [{ to: [430, 560], bend: 1, hand: "relaxed" }, { to: [500, 580], bend: -1, hand: "relaxed" }], face: { eyes: 1, mouth: "smile", brows: "neutral" }, head: { turn: -.5, tilt: -4 + alive(t, 2, 2, 1) } }).svg;
  out += G('rotate(-14 456 560)', rectS(420, 520, 74, 96, "#8a5e36", 1.8) + rectS(428, 532, 58, 78, "#fbf8f1", 1) + rectS(444, 514, 26, 12, "#c9d0d5", 1.2) + line([[436, 548], [478, 548]], "#6d6a64", 1.4) + line([[436, 562], [474, 562]], "#6d6a64", 1.4) + line([[436, 576], [470, 576]], "#6d6a64", 1.4));
  out += halo(320, 760, "ده مالوش أي عيب", 30, GREEN);
  return out; }

// ── «عايز» against «مبسوط»: the want dial in the red, the like dial low; an hour of scrolling ──
function wantLike() { var t = now(), out = '<rect width="640" height="786" fill="' + PAPER + '"/>';
  out += gauge(165, 200, .92, .95, "عايز", { lcol: RED }) + gauge(475, 200, .92, .2, "مبسوط", { col: BLUE, lcol: BLUE });
  out += '<rect x="282" y="140" width="76" height="60" rx="10" fill="' + INK + '"/>' + txt(320, 182, "≠", 40, "#fbf8f1", 800);
  out += Z.phoneFeed(250, 540, .55) + Z.clockArc(500, 520, 1, 60, ORANGE);
  out += '<rect x="400" y="630" width="200" height="50" rx="12" fill="' + INK + '"/>' + txt(500, 664, "ساعة تقلّب", 24, "#fbf8f1");
  out += halo(320, 330, "الدوبامين بيخليك عايز… مش مبسوط", 26, INK);
  return out; }

// the brain over the man at night: a lens with the brain inside, a leader to his head
function brainLens() { var t = now(), out = Z.bedroom({ night: 1 }), C = [440, 230], R = 170;
  out += line([[C[0] - 120, C[1] + 120], [350, 370]], "#fbf8f1", 4, ' stroke-dasharray="10 8"') + '<circle cx="350" cy="370" r="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  out += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + (R + 10) + '" fill="#000" opacity=".4" filter="url(#paB10)"/>';
  out += clipD('M' + (C[0] - R) + ' ' + C[1] + ' a' + R + ' ' + R + ' 0 1 0 ' + (2 * R) + ' 0 a' + R + ' ' + R + ' 0 1 0 ' + (-2 * R) + ' 0', '<rect x="' + (C[0] - R) + '" y="' + (C[1] - R) + '" width="' + (2 * R) + '" height="' + (2 * R) + '" fill="#f6f1e6"/>' + Z.brainSag(C[0], C[1] + 6, .21, { path: 1, glow: 1, flow: 1 }));
  out += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="10"/><circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + R + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
  out += '<rect x="40" y="690" width="560" height="60" rx="14" fill="#fbf8f1"/>' + txt(320, 731, "طب إيه اللي بيحصل في مخك؟", 30, INK);
  return out; }

Z.gauge = gauge; Z.knob = knob; Z.timeStronger = timeStronger; Z.coffeeMan = coffeeMan; Z.dullLife = dullLife; Z.buzzer = buzzer; Z.redButton = redButton;
Z.guiltLoop = guiltLoop; Z.ringsScreen = ringsScreen; Z.myths = myths; Z.eye = eye; Z.hairBrush = hairBrush; Z.pacifier = pacifier; Z.triggers = triggers;
Z.doorFilter = doorFilter; Z.moveOut = moveOut; Z.waveUrge = waveUrge; Z.streak = streak; Z.doctor = doctor; Z.wantLike = wantLike; Z.brainLens = brainLens;
Z.stormCloud = stormCloud; Z.iconBoxG = iconBoxG; Z.halo = halo; Z.stamp = stamp;
})();
