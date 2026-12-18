/* «النفس الطويل والأنيميا» — the episode's own drawings, added to KH (draw.js + draw2.js are the «البروتين» helpers, copied).
   Real shapes from the pictures in refs/SOURCES.md: the living room and the woman's pose from a photo of a woman with a hand on
   her chest; red cells from SEM-style photos (biconcave discs, rim and dimple); the iron-deficiency smear (small, pale cells
   with a wide pale centre); lungs after the Wikimedia «Lungs diagram detailed» (trachea rings, bronchial tree, three right
   lobes, two left lobes and the cardiac notch); the scooter and its delivery box traced from delivery photos; the fingertip
   pulse oximeter from close-up photos (clip, hinge, OLED digits, pulse bar); the iron tablet blister from a real pack.
   Same hand as «البروتين»: solid fills with volume, the «solid» rim filter, ink outline, hatching on the shade side. */
(function () {
var K = KH, f = K.f, rnd = K.rnd, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, place = K.place, G = K.G, CR = K.CR, clipTo = K.clipTo;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", RED = "#c3203a";
var BLOOD = "#c8323a", BLOODD = "#8e1b22", BLOODL = "#ee7a72";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
var UID = 0; function uid(p) { return p + "ia" + (++UID); }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#khh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + (sw === 0 ? 'none' : INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || '') + '/>'; }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + (sw === 0 ? 'none' : INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || '') + '/>'; }
function rr(x, y, w, h, r) { return [[x + r, y], [x + w - r, y], [x + w, y + r], [x + w, y + h - r], [x + w - r, y + h], [x + r, y + h], [x, y + h - r], [x, y + r]]; }
function txt(x, y, s, size, col, w, anchor, fam) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" style="font:' + (w || 800) + ' ' + size + 'px ' + (fam || "'Noto Sans Arabic'") + ';fill:' + col + '">' + s + '</text>'; }

var DEFS3 = '<defs>' +
  '<radialGradient id="iaRbc" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#ee6a62"/><stop offset=".55" stop-color="#c8323a"/><stop offset="1" stop-color="#7e141b"/></radialGradient>' +
  '<radialGradient id="iaRbcIn" cx=".55" cy=".6" r=".6"><stop offset="0" stop-color="#a51e26"/><stop offset=".7" stop-color="#c8323a"/><stop offset="1" stop-color="#e46a64"/></radialGradient>' +
  '<radialGradient id="iaPale" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#f3b3aa"/><stop offset=".55" stop-color="#df8a84"/><stop offset="1" stop-color="#b65a58"/></radialGradient>' +
  '<radialGradient id="iaPaleIn" cx=".55" cy=".6" r=".6"><stop offset="0" stop-color="#fbe9e2"/><stop offset=".7" stop-color="#f5d2c9"/><stop offset="1" stop-color="#e9a59d"/></radialGradient>' +
  '<radialGradient id="iaBall" cx=".36" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient>' +
  '<linearGradient id="iaWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcc4"/><stop offset="1" stop-color="#d9c8a8"/></linearGradient>' +
  '<linearGradient id="iaFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98d5e"/><stop offset="1" stop-color="#8f6640"/></linearGradient>' +
  '<linearGradient id="iaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eaf3f6"/></linearGradient>' +
  '<linearGradient id="iaTea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0582a"/><stop offset="1" stop-color="#6e2410"/></linearGradient>' +
  '<linearGradient id="iaGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>' +
  '<linearGradient id="iaLung" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3b4ac"/><stop offset=".6" stop-color="#e08d86"/><stop offset="1" stop-color="#b8605c"/></linearGradient>' +
  '<linearGradient id="iaAir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9d4a4"/><stop offset=".5" stop-color="#dcebc9"/><stop offset="1" stop-color="#93b37c"/></linearGradient>' +
  '<linearGradient id="iaWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eceef0"/><stop offset="1" stop-color="#b9bec4"/></linearGradient>' +
  '<linearGradient id="iaGrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b9299"/><stop offset="1" stop-color="#4c5258"/></linearGradient>' +
  '<linearGradient id="iaBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f29a54"/><stop offset=".6" stop-color="#e06a22"/><stop offset="1" stop-color="#a94812"/></linearGradient>' +
  '<linearGradient id="iaHeart" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2675c"/><stop offset=".6" stop-color="#b8372f"/><stop offset="1" stop-color="#7d1d18"/></linearGradient>' +
  '<linearGradient id="iaFoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".4" stop-color="#d9dee3"/><stop offset=".6" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b8c0c7"/></linearGradient>' +
  '<radialGradient id="iaGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="iaBreath" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".6" stop-color="#f4f8fb" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '</defs>';

/* ---------- the hook room ---------- */
// a round wall clock with real ticks and numerals; the second hand sweeps with time
function clock(x, y, r, o) { o = o || {}; var t = now(), out = "";
  out += ell(x + 4, y + 6, r + 4, r + 4, "#000", 0, ' opacity=".14"');
  out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 6) + '" fill="#3a2a20" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#fbf6ea" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 0; i < 60; i++) { var a = i / 60 * Math.PI * 2, L = i % 5 ? r * .08 : r * .16, w = i % 5 ? .8 : 2;
    out += line([[x + Math.sin(a) * (r - 3), y - Math.cos(a) * (r - 3)], [x + Math.sin(a) * (r - 3 - L), y - Math.cos(a) * (r - 3 - L)]], INK, w); }
  ["12", "3", "6", "9"].forEach(function (n, i) { var a = i * Math.PI / 2; out += txt(x + Math.sin(a) * r * .66, y - Math.cos(a) * r * .66 + r * .1, n, f(r * .26), INK, 700, 'middle', "'Noto Serif'"); });
  var hh = (o.h == null ? 4.2 : o.h), mm = (o.m == null ? 10 : o.m) + t * (o.fast ? 6 : .1), ss = t * 6;
  function hand(a, L, w, col) { return line([[x - Math.sin(a) * L * .15, y + Math.cos(a) * L * .15], [x + Math.sin(a) * L, y - Math.cos(a) * L]], col || INK, w); }
  out += hand((hh + mm / 60) / 12 * Math.PI * 2, r * .5, 4.4) + hand(mm / 60 * Math.PI * 2, r * .76, 3) + hand(ss / 60 * Math.PI * 2, r * .84, 1.3, RED);
  out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="3.4" fill="' + RED + '" stroke="' + INK + '"/>';
  out += '<path d="M' + f(x - r * .7) + ' ' + f(y - r * .5) + ' A' + f(r * .9) + ' ' + f(r * .9) + ' 0 0 1 ' + f(x + r * .2) + ' ' + f(y - r * .86) + '" stroke="#fff" stroke-width="4" opacity=".7" fill="none"/>';
  return out; }

// the Egyptian tea glass (istikana) on its saucer, tea to the line, steam rising
function teaGlass(x, y, s, o) { o = o || {}; var t = now(), out = "";
  out += ell(0, 4, 44, 10, "#000", 0, ' opacity=".15"');
  out += ell(0, 0, 42, 10, "#f4efe6", 1.8) + ell(0, -2, 26, 6, "#e4dccd", 1);
  var gl = [[-20, -4], [-24, -40], [-27, -70], [27, -70], [24, -40], [20, -4]];
  var tea = [[-20, -5], [-23.6, -40], [-25.6, -60], [25.6, -60], [23.6, -40], [20, -5]];
  out += shape(tea, "url(#iaTea)", 0) + ell(0, -60, 25.6, 4.4, "#b24a1e", 1) + '<path d="' + CR(gl, false) + '" fill="url(#iaGlass)" stroke="' + INK + '" stroke-width="1.8"/>';
  out += ell(0, -70, 27, 5, "none", 1.6) + line([[-20, -40], [-23, -40]], "#fff", 1.4) + line([[-14, -12], [-17, -55]], "#fff", 3, ' opacity=".55"');
  out += line([[-22, -40], [22, -40]], "#fff", 1, ' opacity=".5"');
  if (o.spoon !== false) out += line([[8, -64], [34, -96]], "#a9b0b6", 3) + line([[8, -64], [34, -96]], "#eef1f3", 1);
  if (o.steam !== false) for (var i = 0; i < 3; i++) { var k = ((t * .35 + i / 3) % 1); out += G('', line([[-10 + i * 10, -76 - k * 10], [-16 + i * 10 + Math.sin(t * 2 + i) * 4, -96 - k * 30], [-6 + i * 10, -120 - k * 40]], "#fff", 3.2), (1 - k) * .8); }
  return place(x, y, s, out); }

// breath: soft puffs leaving the mouth (exhale) or a long drawn-in stream (inhale)
function breath(x, y, s, o) { o = o || {}; var t = now(), out = "", dir = o.dir || 1;
  for (var i = 0; i < 6; i++) { var k = ((t * .45 + i / 6) % 1), px = x + dir * (14 + k * 120) * s, py = y + (Math.sin(k * 5 + i) * 8 - k * 30) * s, r = (8 + k * 26) * s;
    out += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(r) + '" fill="url(#iaBreath)" opacity="' + f((1 - k) * .95) + '"/>'; }
  for (var j = 0; j < 3; j++) { var kk = ((t * .45 + j / 3) % 1); out += G('', line([[x + dir * 10 * s, y + (j - 1) * 6 * s], [x + dir * (50 + kk * 60) * s, y + ((j - 1) * 10 - kk * 16) * s], [x + dir * (90 + kk * 70) * s, y + ((j - 1) * 4 - kk * 34) * s]], "#9fb8c8", 2.2 * s, ' stroke-dasharray="10 8"'), (1 - kk) * .7); }
  return out; }

// the living room of the hook: window with curtains and city light, framed photo, clock, floor lamp, plant, side table with
// tea and phone, sofa with cushions and a knitted throw, rug with fringe; the woman sits, a hand flat on her chest, and draws a long breath
function room(o) { o = o || {}; var t = now(), out = "", s = o.s || 1.32, fl = 690, cx = o.cx || 300;
  out += rect(-10, -10, 660, fl + 10, "url(#iaWall)", 0);
  for (var i = 0; i < 22; i++) out += line([[i * 32, 0], [i * 32, fl - 80]], "#d6c3a0", 1, ' opacity=".55"');      // wallpaper stripes
  out += rect(-10, fl - 96, 660, 16, "#efe4cf", 1.6) + rect(-10, fl - 80, 660, 200, "url(#iaFloor)", 0);
  for (var b = 0; b < 8; b++) out += line([[-10, fl - 80 + b * 16], [660, fl - 80 + b * 16]], "#7a5433", 1, ' opacity=".5"');
  for (var b2 = 0; b2 < 30; b2++) out += line([[(b2 * 97 + (b2 % 3) * 40) % 660, fl - 80 + (b2 % 8) * 16], [(b2 * 97 + (b2 % 3) * 40) % 660, fl - 64 + (b2 % 8) * 16]], "#7a5433", 1, ' opacity=".55"');
  // window: frame, mullions, sky, buildings, curtains with folds and tie-backs
  var wx = 380, wy = 60, ww = 220, wh = 250;
  out += rect(wx - 10, wy - 10, ww + 20, wh + 20, "#f7f1e4", 2.2) + rect(wx, wy, ww, wh, "url(#iaSky)", 1.6);
  [[wx + 10, 70, 46], [wx + 60, 40, 60], [wx + 128, 90, 40], [wx + 170, 55, 50]].forEach(function (bd, i) { out += rect(bd[0], wy + wh - bd[1] * 1.7, bd[2], bd[1] * 1.7, i % 2 ? "#a9b5bf" : "#c3ccd3", 1.2);
    for (var r = 0; r < 6; r++) for (var c = 0; c < 3; c++) if ((r + c + i) % 3) out += rect(bd[0] + 6 + c * (bd[2] - 12) / 3, wy + wh - bd[1] * 1.7 + 8 + r * 16, 7, 9, "#eef3f5", 0); });
  out += rect(wx + ww / 2 - 4, wy, 8, wh, "#f7f1e4", 1.4) + rect(wx, wy + wh * .45, ww, 8, "#f7f1e4", 1.4) + rect(wx - 18, wy + wh + 8, ww + 36, 12, "#efe4cf", 1.8);
  [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? wx - 40 : wx + ww - 16, sw = Math.sin(t * 1.3 + sd) * 4;
    var cur = [[x0, wy - 24], [x0 + 56, wy - 24], [x0 + 52 + (sd < 0 ? 0 : -8), wy + 150], [x0 + 44 + sw, wy + wh + 40], [x0 + 6 + sw, wy + wh + 40], [x0 + (sd < 0 ? 8 : 18), wy + 150]];
    out += solid(cur, "#b8524a", 1.8); for (var k = 0; k < 4; k++) out += line([[x0 + 10 + k * 11, wy - 20], [x0 + 12 + k * 11 + (k % 2) * 3, wy + 150], [x0 + 10 + k * 10 + sw, wy + wh + 36]], "#8e342e", 1.6, ' opacity=".8"');
    out += ell(x0 + 28, wy + 152, 30, 7, "#d9a441", 1.4); });
  out += rect(wx - 60, wy - 32, ww + 120, 10, "#6a4a32", 1.8) + ell(wx - 62, wy - 27, 8, 8, "#c9a24a", 1.4) + ell(wx + ww + 62, wy - 27, 8, 8, "#c9a24a", 1.4);
  // framed photo and the clock
  out += rect(40, 100, 120, 92, "#7a5233", 2) + rect(50, 110, 100, 72, "#d9e6ec", 1.2) + '<path d="M50 182 L82 140 L104 162 L120 146 L150 182 Z" fill="#8aa37a" stroke="' + INK + '" stroke-width="1"/>' + ell(126, 128, 9, 9, "#f2d36b", 1);
  out += clock(250, 110, 46, { h: 4, m: 12, fast: o.live });
  // floor lamp
  out += line([[70, fl - 84], [70, 300]], "#3a3a40", 5) + ell(70, fl - 84, 30, 7, "#3a3a40", 1.6) + '<circle cx="70" cy="290" r="90" fill="url(#iaGlow)"/>' + solid([[30, 300], [110, 300], [94, 236], [46, 236]], "#f3e2b8", 2);
  // plant in a pot
  var pt = [[546, fl - 84], [598, fl - 84], [606, fl - 150], [538, fl - 150]]; out += solid(pt, "#c46a3c", 2) + rect(532, fl - 160, 80, 14, "#a8552c", 1.8);
  for (var lf = 0; lf < 9; lf++) { var a = -2.6 + lf * .26 + Math.sin(t * 1.1 + lf) * .03, L = 70 + (lf % 3) * 22, bx = 572, by = fl - 156, tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L;
    var leaf = [[bx, by], [lerp(bx, tx, .5) + Math.sin(a) * 14, lerp(by, ty, .5) - Math.cos(a) * 14], [tx, ty], [lerp(bx, tx, .5) - Math.sin(a) * 10, lerp(by, ty, .5) + Math.cos(a) * 10]];
    out += solid(leaf, lf % 2 ? "#5e8a4a" : "#6f9c56", 1.5) + line([[bx, by], [tx, ty]], "#3f6630", 1); }
  // rug with fringe and pattern
  var rug = [[60, fl - 30], [580, fl - 30], [620, fl + 40], [20, fl + 40]]; out += solid(rug, "#8e3b36", 2) + '<path d="' + CR([[100, fl - 20], [540, fl - 20], [575, fl + 30], [65, fl + 30]], true) + '" fill="none" stroke="#d9a441" stroke-width="3"/>';
  for (var fr = 0; fr < 40; fr++) out += line([[22 + fr * 15, fl + 40], [20 + fr * 15, fl + 52]], "#e8d8b8", 2);
  // the sofa (person kit's sofa) with cushions and a throw
  out += PERSON.sofaFront(cx, fl - 10, 470, s);
  var st = fl - 10 - 104 * s;
  [[cx - 170, st - 70, -10], [cx + 160, st - 66, 12]].forEach(function (c, i) { out += G('rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')', solid(rr(c[0] - 46, c[1] - 40, 92, 80, 18), i ? "#d9a441" : "#4f8a7a", 2) + line([[c[0] - 34, c[1] - 28], [c[0] + 34, c[1] + 28]], "#000", 1, ' opacity=".15"')); });
  // the woman: sitting, the right hand flat on her chest, the left on her thigh, eyes closed, a long breath
  var br = .5 + .5 * Math.sin(t * 1.6), hip = st + 2;
  var P = PERSON.front({ x: cx, y: hip, s: s, legs: "sit", breath: br, outfit: { base: "woman", colors: { shirt: "#d8b43a", shirtD: "#b08e22", pants: "#3e4656", pantsD: "#2b3240", hair: "#6b3a22", hairL: "#a8653a" } },
    arms: [{ to: [cx - 4 * s, hip - 90 * s - br * 3 * s], bend: -1, hand: "flat", rot: -60 }, { to: [cx + 56 * s, hip + 4 * s], bend: -1, hand: "relaxed" }],
    head: { tilt: -4 + br * 3, nod: .05 }, face: { eyes: o.eyes == null ? .12 : o.eyes, brows: "worried", mouth: br > .55 ? "o" : "neutral", look: [0, .3] } });
  out += P.svg;
  // side table: tea, phone
  out += solid([[470, st - 30], [600, st - 30], [596, st - 16], [474, st - 16]], "#7a5233", 2) + rect(486, st - 16, 8, fl - st - 70, "#6a452b", 1.6) + rect(576, st - 16, 8, fl - st - 70, "#6a452b", 1.6);
  out += teaGlass(510, st - 30, .8) + solid(rr(546, st - 40, 46, 10, 3), "#1d1e22", 1.4);
  // the breath leaving her lips (on the exhale)
  var hd = P.joints && P.joints.head ? P.joints.head : [cx, hip - 166 * s];
  out += G('', breath(hd[0] + 10 * s, hd[1] + 16 * s, 1.1, { dir: 1 }), o.live ? .55 + .45 * (1 - br) : (br < .6 ? 1 - br : 0));
  return { svg: out, P: P, head: hd }; }


/* ---------- the body: lungs, blood, haemoglobin ---------- */
// lungs traced from «Lungs diagram detailed» (image units, centre 255,400): trachea with C-rings, the carina, main bronchi,
// a branching bronchial tree, alveolar clusters at the tips, three right lobes and two left with the cardiac notch.
var LR = [[150,192],[195,200],[215,250],[232,300],[240,360],[245,420],[248,500],[230,545],[150,575],[90,600],[40,630],[15,610],[5,520],[20,420],[50,320],[90,250],[125,205]];
var LL = [[330,200],[370,215],[420,260],[460,330],[490,400],[505,480],[505,560],[495,635],[470,630],[420,600],[370,570],[340,545],[322,505],[342,488],[335,450],[292,400],[274,350],[285,270],[305,225]];
function tree(x, y, a, L, w, depth, seed, col, out) { if (depth <= 0 || L < 6) return; var x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L;
  out.push(line([[x, y], [x2, y2]], INK, w + 2) + line([[x, y], [x2, y2]], col, w));
  if (depth === 1) { for (var i = 0; i < 4; i++) out.push('<circle cx="' + f(x2 + (rnd(seed + i) - .5) * 14) + '" cy="' + f(y2 + (rnd(seed + i + 9) - .5) * 14) + '" r="' + f(3.4 + rnd(seed + i) * 2) + '" fill="#f6c9c0" stroke="#9c4f4a" stroke-width=".9"/>'); return; }
  var sp = .42 + rnd(seed) * .25; tree(x2, y2, a - sp, L * (.7 + rnd(seed + 1) * .12), w * .72, depth - 1, seed * 1.7 + 3, col, out); tree(x2, y2, a + sp, L * (.7 + rnd(seed + 2) * .12), w * .72, depth - 1, seed * 2.3 + 7, col, out); }
function lungs(x, y, s, o) { o = o || {}; var t = now(), br = o.breath == null ? .5 + .5 * Math.sin(t * 1.6) : o.breath, sc = 1 + br * .05, out = "";
  function P(pts) { return pts.map(function (p) { return [(p[0] - 255) * sc, (p[1] - 400) * sc]; }); }
  [LR, LL].forEach(function (L, i) { var pts = P(L); out += solid(pts, "url(#iaLung)", 2.4);
    out += clipTo(pts, (function () { var r = ""; for (var k = 0; k < 120; k++) r += '<circle cx="' + f((rnd(k + i * 300) * 260 - 130 + (i ? 130 : -130)) * sc) + '" cy="' + f((rnd(k * 3 + i) * 440 - 200) * sc) + '" r="' + f(4 + rnd(k) * 5) + '" fill="#fff" opacity=".13"/>'; return r; })() + hatchBand(i ? [[220, -160], [250, 40], [220, 220]] : [[-60, -170], [-10, 40], [-30, 200]], 30, .7)); });
  // fissures: right oblique + horizontal, left oblique
  out += line(P([[35, 380], [130, 410], [238, 420]]), "#8e4a46", 1.6) + line(P([[60, 330], [150, 360], [240, 380]]), "#8e4a46", 1.4) + line(P([[130, 570], [190, 470], [238, 420]]), "#8e4a46", 1.6) + line(P([[300, 300], [400, 420], [500, 470]]), "#8e4a46", 1.6) + line(P([[360, 560], [430, 500], [500, 470]]), "#8e4a46", 1.6);
  // bronchial trees
  var tr = []; var aw = o.air ? "#cfe3b8" : "#efe5cf";
  tree(-75 * sc, 10 * sc, -2.1, 70 * sc, 9, 5, 11, aw, tr); tree(-75 * sc, 10 * sc, 1.9, 80 * sc, 9, 5, 23, aw, tr); tree(-75 * sc, 10 * sc, 2.7, 60 * sc, 8, 4, 37, aw, tr);
  tree(85 * sc, -5 * sc, -1.1, 70 * sc, 9, 5, 51, aw, tr); tree(85 * sc, -5 * sc, .9, 85 * sc, 9, 5, 67, aw, tr); tree(85 * sc, -5 * sc, 1.5, 60 * sc, 8, 4, 83, aw, tr);
  var both = P(LR).concat([[0, 300], [0, -300]]); out += clipTo(P(LR), tr.join('')) + clipTo(P(LL), tr.join(''));
  // trachea with rings and main bronchi
  var trc = [[-24, -330], [24, -330], [26, -40], [90, -8], [86, 12], [8, -20], [-8, -20], [-80, 22], [-86, 2], [-26, -40]];
  out += solid(trc.map(function (p) { return [p[0] * sc, p[1]]; }), o.air ? "url(#iaAir)" : "#efe5cf", 2.2);
  for (var r = 0; r < 13; r++) { var yy = -320 + r * 22; out += '<path d="M' + f(-24 * sc) + ' ' + yy + ' Q0 ' + (yy + 8) + ' ' + f(24 * sc) + ' ' + yy + '" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".7"/>'; }
  // air particles drawn in on the inhale
  if (o.air) for (var a = 0; a < 18; a++) { var k = (t * .5 + a / 18) % 1, side = a % 2 ? 1 : -1, px, py; if (k < .6) { px = (rnd(a) - .5) * 24; py = -330 + k / .6 * 300; } else { var kk = (k - .6) / .4; px = side * (10 + kk * (70 + rnd(a) * 120)); py = -30 + kk * (rnd(a + 5) * 260 - 60); }
    out += '<circle cx="' + f(px * sc) + '" cy="' + f(py) + '" r="5" fill="#6fa7d6" stroke="' + INK + '" stroke-width="1" opacity="' + f(Math.min(1, (1 - k) * 3)) + '"/>'; }
  return place(x, y, s, out); }

// one red cell: a biconcave disc seen at an angle (tilt 0 = face on, 1 = edge on): thick rim, sunk pale-lit centre, rim gloss
function rbc(x, y, r, o) { o = o || {}; var tilt = o.tilt == null ? .35 : o.tilt, ry = r * (1 - tilt * .7), rot = o.rot || 0, pale = o.pale, out = "";
  out += ell(3, r * .25 + 3, r, ry, "#000", 0, ' opacity=".14"');
  out += ell(0, 0, r, ry, pale ? "url(#iaPale)" : "url(#iaRbc)", 1.8);
  var ir = pale ? .7 : .52; out += ell(r * .04, ry * .08, r * ir, ry * ir, pale ? "url(#iaPaleIn)" : "url(#iaRbcIn)", 0);
  out += '<ellipse cx="' + f(r * .04) + '" cy="' + f(ry * .08) + '" rx="' + f(r * ir) + '" ry="' + f(ry * ir) + '" fill="none" stroke="' + (pale ? "#c77a74" : "#8e1b22") + '" stroke-width="1.2" opacity=".6"/>';
  out += '<path d="M' + f(-r * .78) + ' ' + f(-ry * .3) + ' A' + f(r * .85) + ' ' + f(ry * .85) + ' 0 0 1 ' + f(r * .2) + ' ' + f(-ry * .86) + '" stroke="#fff" stroke-width="' + f(r * .09) + '" opacity=".55" fill="none" stroke-linecap="round"/>';
  if (o.o2) for (var i = 0; i < o.o2; i++) { var a = i / o.o2 * Math.PI * 2 + (o.spin || 0); out += o2(Math.cos(a) * r * .72, Math.sin(a) * ry * .72, r * .13); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')">' + out + '</g>'; }
// an oxygen molecule: two red balls, ball-and-stick
function o2(x, y, r, rot) { rot = rot || 25; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + rot + ')"><circle cx="' + f(-r * .8) + '" cy="0" r="' + f(r) + '" fill="#e8453a" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(-r * .8) + '" cy="0" r="' + f(r) + '" fill="url(#iaBall)"/><circle cx="' + f(r * .8) + '" cy="0" r="' + f(r) + '" fill="#e8453a" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(r * .8) + '" cy="0" r="' + f(r) + '" fill="url(#iaBall)"/></g>'; }

// a blood vessel cut open lengthwise, cells flowing left to right (n cells; small/pale for iron deficiency)
function vessel(x, y, w, h, o) { o = o || {}; var t = now(), out = "", n = o.n || 9, id = uid("v");
  out += rect(0, -h / 2 - 16, w, h + 32, "#d77f73", 2.4, 0) + rect(0, -h / 2 - 16, w, 10, "#e9a093", 0) + rect(0, h / 2 + 6, w, 10, "#b55c52", 0);
  out += rect(0, -h / 2, w, h, "#f1c3b5", 1.6) + rect(0, -h / 2, w, h, "url(#khin)", 0);
  for (var k = 0; k < 18; k++) out += line([[k * w / 18, -h / 2 - 14], [k * w / 18 + 14, -h / 2 - 4]], "#a24a40", 1, ' opacity=".5"');
  var cells = ""; for (var i = 0; i < n; i++) { var u = ((i / n + t * (o.speed || .08)) % 1), cx = -40 + u * (w + 80), cy = (rnd(i + 3) - .5) * h * .55, r = (o.r || h * .26) * (o.small ? .7 : 1) * (.9 + rnd(i) * .2);
    cells += rbc(cx, cy, r, { tilt: .2 + rnd(i + 1) * .6, rot: rnd(i + 2) * 60 - 30 + t * 20 * (i % 2 ? 1 : -1), pale: o.pale, o2: o.o2 ? (o.pale ? 1 : 4) : 0, spin: t }); }
  out += '<clipPath id="' + id + '"><rect x="0" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' + cells + '</g>';
  return place(x, y, 1, out); }

// alveolus: a grape-bunch of air sacs on its bronchiole, a capillary net wrapped over it, O2 dots crossing into the cells
function alveoli(x, y, s, o) { o = o || {}; var t = now(), out = "", br = .5 + .5 * Math.sin(t * 1.6);
  out += solid([[-16, -330], [16, -330], [14, -110], [-14, -110]], "url(#iaAir)", 2);
  var sacs = [[-70, -80], [0, -96], [70, -80], [-110, -10], [-38, -20], [38, -20], [110, -10], [-80, 60], [0, 50], [80, 60], [-30, 120], [40, 120]];
  sacs.forEach(function (c, i) { var r = 50 * (1 + br * .05); out += '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r) + '" fill="#f2b8ae" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(r) + '" fill="url(#khv)"/>' +
    '<path d="M' + f(c[0] - r * .8) + ' ' + f(c[1] + r * .1) + ' Q' + f(c[0]) + ' ' + f(c[1] + r * .5) + ' ' + f(c[0] + r * .85) + ' ' + f(c[1] - r * .1) + '" stroke="#c3203a" stroke-width="7" fill="none" opacity=".85" stroke-linecap="round"/>' +
    '<path d="M' + f(c[0] - r * .5) + ' ' + f(c[1] - r * .8) + ' Q' + f(c[0] - r * .1) + ' ' + f(c[1]) + ' ' + f(c[0] - r * .4) + ' ' + f(c[1] + r * .85) + '" stroke="#4a6f8a" stroke-width="6" fill="none" opacity=".8" stroke-linecap="round"/>'; });
  if (o.o2 !== false) for (var j = 0; j < 14; j++) { var k = (t * .4 + j / 14) % 1, c = sacs[j % sacs.length]; out += G('', o2(c[0] + (rnd(j) - .5) * 40, c[1] - 30 + k * 50, 6), 1 - k * .6); }
  return place(x, y, s, out); }

// haemoglobin: four globin chains (two alpha, two beta) as lumpy ribbon-coils, each holding a flat haem ring with an iron atom
// at its heart; O2 docks on the iron (o.o2: how many of the four hold one)
function hemoglobin(x, y, s, o) { o = o || {}; var t = now(), out = "", n = o.o2 == null ? 4 : o.o2;
  var Q = [[-70, -60, "#c86b8a", "α"], [70, -60, "#d9a441", "β"], [-70, 60, "#d9a441", "β"], [70, 60, "#c86b8a", "α"]];
  Q.forEach(function (q, i) { var pts = []; for (var k = 0; k < 14; k++) { var a = k / 14 * Math.PI * 2, rr2 = 72 + Math.sin(a * 3 + i) * 10 + rnd(i * 20 + k) * 8; pts.push([q[0] + Math.cos(a) * rr2, q[1] + Math.sin(a) * rr2 * .9]); }
    out += solid(pts, q[2], 2.2);
    for (var c = 0; c < 4; c++) { var a0 = c * 1.6 + i; out += '<path d="M' + f(q[0] + Math.cos(a0) * 40) + ' ' + f(q[1] + Math.sin(a0) * 40) + ' q 10 -14 20 0 t 20 0 t 20 0" stroke="#000" stroke-width="2" fill="none" opacity=".18" transform="rotate(' + f(a0 * 57) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')"/>'; } });
  Q.forEach(function (q, i) { var hx = q[0] * .72, hy = q[1] * .72;
    var hex = []; for (var k = 0; k < 8; k++) hex.push([hx + Math.cos(k / 8 * Math.PI * 2) * 26, hy + Math.sin(k / 8 * Math.PI * 2) * 12]);
    out += solid(hex, "#7d4b9a", 1.6) + ell(hx, hy, 16, 7, "#5c3277", 1);
    out += '<circle cx="' + f(hx) + '" cy="' + f(hy - 4) + '" r="11" fill="#b5651d" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(hx) + '" cy="' + f(hy - 4) + '" r="11" fill="url(#iaBall)"/>' + txt(hx, hy, "Fe", 9, "#fff", 800, 'middle', "'Noto Sans'");
    if (i < n) { var bob = Math.sin(t * 2 + i) * 3; out += o2(hx + (hx > 0 ? 8 : -8), hy - 30 + bob, 9, hx > 0 ? 70 : 110); } });
  return place(x, y, s, out); }

/* ---------- the delivery analogy ---------- */
// a delivery scooter in side view, traced from delivery photos: front apron and leg shield, step-through floor, seat, rear body
// panel with tail light, the rear rack with the insulated delivery box (lid seam, strap, logo), handlebar with mirror and
// headlight, front fork and mudguard, 10-inch wheels with tyre, rim and spokes (they turn), muffler, kick-stand. Rider optional.
function scooter(x, y, s, o) { o = o || {}; var t = now(), out = "", sp = o.speed == null ? 1 : o.speed, rot = (t * 360 * sp) % 360;
  function wheel(cx) { var r = 58, w = ""; w += ell(cx, 4 + r, r + 6, 8, "#000", 0, ' opacity=".18"') + '<circle cx="' + cx + '" cy="0" r="' + r + '" fill="#26272b" stroke="' + INK + '" stroke-width="2.4"/>';
    for (var k = 0; k < 24; k++) { var a = k / 24 * Math.PI * 2 + rot / 57; w += line([[cx + Math.cos(a) * (r - 2), Math.sin(a) * (r - 2)], [cx + Math.cos(a) * (r - 9), Math.sin(a) * (r - 9)]], "#4a4c52", 3); }
    w += '<circle cx="' + cx + '" cy="0" r="36" fill="url(#khmet)" stroke="' + INK + '" stroke-width="2"/>';
    for (var j = 0; j < 5; j++) { var b = j / 5 * Math.PI * 2 + rot / 57; w += line([[cx + Math.cos(b) * 10, Math.sin(b) * 10], [cx + Math.cos(b + .3) * 33, Math.sin(b + .3) * 33]], "#7f888f", 5) + line([[cx + Math.cos(b) * 10, Math.sin(b) * 10], [cx + Math.cos(b + .3) * 33, Math.sin(b + .3) * 33]], "#e9ecee", 1.6); }
    return w + '<circle cx="' + cx + '" cy="0" r="10" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + cx + '" cy="0" r="3" fill="' + INK + '"/>'; }
  if (sp > 0 && o.lines !== false) for (var i = 0; i < 6; i++) { var k = (t * 2 * sp + i / 6) % 1; out += G('', line([[-260 - k * 120, -120 + i * 26], [-200 - k * 120, -120 + i * 26]], "#8a7b66", 3), (1 - k) * .7); }
  out += wheel(-150) + wheel(150);
  // muffler and rear swing-arm
  out += solid([[-210, 10], [-60, 6], [-56, 26], [-206, 34]], "url(#khmet)", 1.8) + rect(-226, 8, 22, 22, "#8d969d", 1.4, 4);
  // body: rear panel, floorboard, front apron / leg shield
  var body = [[-250, -60], [-230, -110], [-120, -130], [-40, -118], [-10, -40], [60, -36], [90, -60], [110, -170], [124, -200], [150, -200], [160, -150], [170, -60], [176, -20], [120, -16], [100, 20], [-60, 20], [-110, -20], [-220, -20]];
  out += solid(body, o.color || "url(#iaWhite)", 2.4);
  out += line([[-240, -66], [-120, -76], [-46, -66]], "#9aa3a9", 1.6) + line([[110, -150], [134, -40]], "#9aa3a9", 1.6) + line([[-10, -40], [60, -36]], INK, 1.4);
  out += solid([[-252, -70], [-238, -92], [-226, -84], [-236, -60]], "#d6262e", 1.6);                                     // tail light
  out += '<path d="M-200 -18 Q-150 -90 -100 -18" fill="#2a2b30" stroke="' + INK + '" stroke-width="2"/><path d="M100 -16 Q150 -90 200 -16" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  out += solid([[110, -40], [150, -88], [196, -50], [186, -36], [150, -64], [120, -30]], "url(#iaWhite)", 1.8);             // front mudguard
  out += line([[150, -150], [150, 0]], INK, 9) + line([[150, -150], [150, 0]], "#9aa3a9", 5);                           // fork
  // seat
  out += solid([[-200, -126], [-160, -150], [-50, -152], [-20, -132], [-30, -118], [-190, -112]], "#2a2b30", 2) + line([[-180, -140], [-40, -140]], "#4a4c52", 1.4);
  // handlebar, grips, mirror, headlight
  out += line([[140, -200], [128, -250]], INK, 7) + line([[140, -200], [128, -250]], "#9aa3a9", 3) + solid([[96, -262], [176, -258], [178, -244], [96, -248]], "#2a2b30", 1.8);
  out += line([[150, -258], [170, -306]], INK, 2.6) + solid([[156, -322], [190, -316], [186, -298], [156, -302]], "url(#khmet)", 1.6);
  out += solid([[160, -230], [190, -226], [196, -206], [160, -204]], "#fff3c4", 1.8) + '<path d="M196 -216 L280 -240 L280 -190 Z" fill="#fff6c8" opacity=".35"/>';
  // rear rack and the insulated delivery box
  out += rect(-240, -142, 130, 10, "#4a4c52", 1.6);
  if (o.box !== false) { var bx = [[-262, -300], [-96, -300], [-92, -146], [-258, -146]];
    out += rect(-262, -300, 166, 154, o.boxColor || "url(#iaBox)", 2.4, 8) + rect(-262, -300, 166, 154, "url(#khv)", 0, 8) + rect(-270, -318, 182, 24, o.boxLid || "#f2a466", 2, 6) + rect(-262, -200, 166, 10, "#2a2b30", 1.4) + line([[-258, -230], [-94, -230]], "#7a3410", 1.6, ' opacity=".6"');
    out += rect(-200, -270, 52, 28, "#fff", 1.6, 6) + txt(-174, -250, o.label || "O₂", 18, "#2a2016", 900, 'middle', "'Noto Sans'") + rect(-252, -296, 10, 140, "#000", 0, 0, ' opacity=".18"');
    if (o.order) { var lift = Math.max(0, Math.sin(t * 2)) * 6; out += o2(-174, -340 - lift, 13); } }
  // rider (person kit, side view), leaning into the bars, with a helmet over the head
  if (o.rider) { var R = PERSON.side({ x: -70, y: -168, s: 1.08, dir: 1, lean: 22, breath: .4, outfit: { base: "casual", colors: { shirt: o.shirt || "#e06a22", shirtD: "#a94812", pants: "#2c3340", pantsD: "#1d222c" } },
      legs: [{ hip: 82, knee: 96, ankle: 0 }, { hip: 76, knee: 92, ankle: 0 }], arms: [{ sh: 66, el: 18, hand: "fist" }, { sh: 62, el: 20, hand: "fist" }], face: { eyes: 1, mouth: "smile" } });
    out += R.svg; var hd = R.joints && R.joints.head; if (hd) out += helmet(hd[0], hd[1], 1.08); }
  return place(x, y, s, out); }
function helmet(x, y, s) { var out = ""; var shell = [[-34, 6], [-30, -26], [-6, -44], [24, -40], [40, -18], [42, 6], [30, 14], [-26, 18]];
  out += solid(shell, "#d6262e", 2.2) + solid([[6, -20], [40, -18], [44, 4], [10, 4]], "#2b2f38", 1.6) + line([[10, -16], [36, -14]], "#fff", 2.4, ' opacity=".6"') + line([[-24, -30], [-4, -38]], "#fff", 4, ' opacity=".55"');
  return place(x, y, s, out); }

// the restaurant pass: a counter full of ready orders (bags with O₂ tags), a bell, the menu board; the delivery bay empty
function restaurant(x, y, s, o) { o = o || {}; var t = now(), out = "", n = o.bags == null ? 7 : o.bags;
  out += rect(-300, -360, 600, 300, "#f1e3c7", 2.2) + rect(-300, -380, 600, 40, "#7a2e2e", 2.2) + rect(-110, -330, 220, 40, "#7a2e2e", 1.8, 8) + txt(0, -302, "مطبخ الرئة", 24, "#fbf8f1", 900);
  for (var i = 0; i < 9; i++) out += rect(-300 + i * 66, -380, 33, 40, "#fbf8f1", 0, 0, ' opacity=".9"');
  out += rect(-250, -270, 180, 120, "#2d3a33", 2) + txt(-160, -238, "اليوم", 18, "#f3e9d2", 800) + line([[-230, -218], [-90, -218]], "#f3e9d2", 1.4, ' stroke-dasharray="6 6"') + line([[-230, -196], [-120, -196]], "#f3e9d2", 1.4, ' stroke-dasharray="6 6"') + line([[-230, -174], [-100, -174]], "#f3e9d2", 1.4, ' stroke-dasharray="6 6"');
  out += solid([[-320, -70], [320, -70], [330, -40], [-330, -40]], "#8a5a34", 2.2) + rect(-320, -40, 640, 160, "#a36a3e", 2.2) + rect(-320, -40, 640, 160, "url(#khin)", 0);
  for (var b = 0; b < n; b++) { var bx = -270 + b * 80, wob = Math.sin(t * 2 + b) * 1.5; var bag = [[bx - 26, -70], [bx + 26, -70], [bx + 22, -150], [bx - 22, -150]];
    out += solid(bag, "#d7b98a", 1.8) + '<path d="M' + (bx - 10) + ' -150 q10 -24 20 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + rect(bx - 15, -122 + wob, 30, 24, "#fff", 1.2, 4) + o2(bx, -110 + wob, 6); }
  out += '<circle cx="250" cy="-84" r="16" fill="#d9a441" stroke="' + INK + '" stroke-width="1.8"/><circle cx="250" cy="-84" r="16" fill="url(#iaBall)"/>' + rect(232, -72, 36, 6, "#6a452b", 1.4);
  if (o.bell) { var k = (t * 1.5) % 1; out += G('', '<circle cx="250" cy="-96" r="' + f(20 + k * 40) + '" fill="none" stroke="#c9a24a" stroke-width="2"/>', 1 - k); }
  return place(x, y, s, out); }

/* ---------- the heart: anatomical, front view, beating ---------- */
function heart(x, y, s, o) { o = o || {}; var t = now(), rate = o.rate || 1.2, ph = (t * rate) % 1, beat = ph < .15 ? Math.sin(ph / .15 * Math.PI) : 0, k = 1 - beat * .07, out = "";
  var H = [[-10, -90], [40, -110], [96, -90], [120, -30], [110, 40], [70, 110], [10, 160], [-10, 170], [-40, 120], [-90, 50], [-110, -20], [-90, -80], [-50, -100]];
  out += solid([[-40, -100], [-40, -190], [-10, -230], [50, -236], [90, -210], [96, -170], [70, -170], [56, -196], [20, -200], [0, -170], [10, -100]], "#c8463c", 2.2);       // aortic arch
  [[56, -206, 62, -262], [22, -204, 18, -268], [-10, -186, -24, -254]].forEach(function (b) { out += line([[b[0], b[1]], [b[2], b[3]]], INK, 22) + line([[b[0], b[1]], [b[2], b[3]]], "#c8463c", 17) + line([[b[0] - 4, b[1]], [b[2] - 4, b[3]]], "#fff", 3, ' opacity=".35"'); });                                                   // arch branches
  out += solid([[-100, -90], [-120, -230], [-80, -236], [-66, -100]], "#4a6f8a", 2.2);                                                                                             // superior vena cava
  out += solid([[20, -100], [40, -170], [130, -190], [140, -160], [70, -140], [60, -90]], "#5d8bb0", 2.2);                                                                          // pulmonary trunk
  out += place(0, 0, k, solid(H, "url(#iaHeart)", 2.6) + line([[-20, -80], [0, 20], [30, 150]], "#7d1d18", 3) + line([[-20, -80], [0, 20], [30, 150]], "#f2d36b", 1.4, ' opacity=".7"') +
    line([[40, -80], [80, -40], [100, 20]], "#7d1d18", 2.6) + line([[-60, -60], [-80, 0], [-60, 80]], "#4a6f8a", 2.2) + hatchBand([[60, 60], [20, 130], [-20, 150]], 22, .7) +
    '<path d="M-70 -60 Q-40 -90 0 -86" stroke="#fff" stroke-width="7" opacity=".4" fill="none" stroke-linecap="round"/>');
  if (beat > .05) for (var i = 0; i < 3; i++) out += '<path d="M' + (130 + i * 14) + ' ' + (-20 - i * 6) + ' q14 20 0 40" stroke="' + RED + '" stroke-width="3" fill="none" opacity="' + f(beat) + '"/>';
  return place(x, y, s, out); }

/* ---------- the oximeter on a fingertip, from close-up photos ---------- */
function oximeter(x, y, s, o) { o = o || {}; var t = now(), out = "", val = o.val || 98, pr = o.pr || 92, ph = (t * pr / 60) % 1;
  // the finger (index), nail showing at the far end
  var fin = [[-330, -30], [60, -36], [120, -32], [148, -14], [152, 10], [138, 30], [100, 36], [-330, 40]];
  out += solid(fin, "url(#khskin)", 2.2) + line([[-200, -40], [-196, 40]], "#c08a6a", 1.6, ' opacity=".7"') + line([[-80, -44], [-76, 44]], "#c08a6a", 1.6, ' opacity=".7"');
  out += solid([[96, -40], [140, -30], [150, -6], [140, 14], [100, 4]], "#f3cdbf", 1.6) + line([[104, -34], [140, -22]], "#fff", 2, ' opacity=".7"');
  // the clip: lower jaw, upper housing with the screen, hinge and spring at the back
  out += solid([[-120, 10], [80, 10], [96, 40], [90, 74], [-100, 74], [-130, 40]], "url(#iaWhite)", 2.4);
  out += solid([[-150, -128], [92, -128], [110, -100], [110, -30], [90, -16], [-130, -16], [-160, -40], [-162, -100]], "url(#iaWhite)", 2.6);
  out += solid([[-160, -60], [-196, -48], [-196, 30], [-150, 46]], "#cfd5da", 2) + '<circle cx="-176" cy="-8" r="10" fill="#9aa3a9" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var c = 0; c < 4; c++) out += line([[-186 + c * 5, -30], [-186 + c * 5, 20]], "#8d969d", 1.2);
  out += solid([[-110, -114], [70, -114], [76, -108], [76, -40], [70, -34], [-110, -34], [-116, -40], [-116, -108]], "#0f1116", 2);
  out += txt(-46, -54, String(val), 54, "#3fc6ff", 800, 'middle', "'Noto Sans'") + txt(-46, -100, "%SpO₂", 12, "#3fc6ff", 700, 'middle', "'Noto Sans'");
  out += txt(36, -66, String(pr), 28, "#f5e65b", 800, 'middle', "'Noto Sans'") + txt(36, -100, "PR bpm", 10, "#f5e65b", 700, 'middle', "'Noto Sans'");
  for (var b = 0; b < 6; b++) { var on = b < Math.round(6 * (ph < .3 ? 1 - ph / .3 : (ph - .3) / .7)); out += rect(60 - 2, -44 - b * 6 + 2, 10, 4, on ? "#3fc6ff" : "#1f2a33", 0); }
  out += '<circle cx="90" cy="-72" r="7" fill="#d9dee3" stroke="' + INK + '" stroke-width="1.4"/>' + line([[-140, -120], [60, -120]], "#fff", 3, ' opacity=".8"');
  // the red light shining through the fingertip
  out += '<ellipse cx="-20" cy="2" rx="60" ry="26" fill="#ff3b30" opacity="' + f(.18 + .12 * Math.sin(t * 6)) + '"/>';
  return place(x, y, s, out); }

/* ---------- the iron tablets: a blister strip traced from a real pack ---------- */
function blister(x, y, s, o) { o = o || {}; var out = "", rows = 5, gone = o.gone || 0;
  out += solid(rr(-110, -230, 220, 460, 22), "url(#iaFoil)", 2.4) + rect(-110, -230, 220, 46, "#2f8a7a", 0, 0, ' opacity=".9"') + txt(0, -198, "Ferrous 50mg", 18, "#fff", 800, 'middle', "'Noto Sans'");
  for (var r = 0; r < rows; r++) for (var c = 0; c < 2; c++) { var cx = -50 + c * 100, cy = -140 + r * 78, i = r * 2 + c;
    out += line([[-104, cy + 39], [104, cy + 39]], "#9aa3a9", 1.2, ' stroke-dasharray="4 4"');
    if (i < gone) { out += ell(cx, cy, 30, 30, "#e3e7ea", 1.6) + '<path d="M' + (cx - 20) + ' ' + (cy - 6) + ' l14 10 l10 -12 l14 14" stroke="#8d969d" stroke-width="1.6" fill="none"/>'; continue; }
    out += ell(cx, cy, 34, 34, "#eef1f3", 1.8) + ell(cx, cy, 34, 34, "url(#khv)", 0) + ell(cx, cy, 25, 25, "#c0473a", 1.6) + ell(cx, cy, 25, 25, "url(#iaBall)", 0) + line([[cx - 16, cy], [cx + 16, cy]], "#8e2a20", 1.4); }
  return place(x, y, s, out); }

// a storage jar for the iron reserve (ferritin): glass, lid, a fill level that rises (k 0..1), a scale on the side
function storeJar(x, y, s, o) { o = o || {}; var k = clamp(o.k == null ? .5 : o.k), out = "", H = 300, W = 200;
  var jar = [[-W / 2, -H / 2 + 30], [-W / 2 - 10, 0], [-W / 2, H / 2 - 20], [-W / 2 + 20, H / 2], [W / 2 - 20, H / 2], [W / 2, H / 2 - 20], [W / 2 + 10, 0], [W / 2, -H / 2 + 30]];
  var lvl = H / 2 - k * (H - 50); out += clipTo(jar, rect(-W, lvl, W * 2, H, "#9c3b26", 0) + (function () { var r = ""; for (var i = 0; i < 60; i++) { var py = lvl + 10 + rnd(i) * (H / 2 - lvl - 10); if (py < H / 2) r += '<circle cx="' + f(rnd(i + 7) * W - W / 2) + '" cy="' + f(py) + '" r="' + f(5 + rnd(i) * 5) + '" fill="#c0573a" stroke="#6e2410" stroke-width="1"/>'; } return r; })() + rect(-W, lvl - 4, W * 2, 8, "#d27a50", 0));
  out += '<path d="' + CR(jar, true) + '" fill="url(#iaGlass)" stroke="' + INK + '" stroke-width="2.6"/>' + line([[-W / 2 + 18, -H / 2 + 50], [-W / 2 + 12, H / 2 - 40]], "#fff", 6, ' opacity=".6"');
  out += solid(rr(-W / 2 - 6, -H / 2 - 6, W + 12, 40, 8), "#7a5233", 2.2) + line([[-W / 2, -H / 2 + 6], [W / 2, -H / 2 + 6]], "#5a3a22", 1.4);
  for (var m = 0; m <= 4; m++) { var yy = H / 2 - m / 4 * (H - 50); out += line([[W / 2 - 4, yy], [W / 2 - 22, yy]], INK, 2); }
  return place(x, y, s, out); }

/* ---------- the causes ---------- */
function calendar(x, y, s, o) { o = o || {}; var out = "", red = o.red || [3, 4, 5, 6, 7];
  out += solid(rr(-120, -110, 240, 230, 10), "#fbf8f1", 2.2) + rect(-120, -110, 240, 48, "#c3203a", 2.2) + txt(0, -78, o.title || "الشهر", 22, "#fff", 800);
  for (var r = 0; r < 2; r++) out += '<circle cx="' + (-60 + r * 120) + '" cy="-110" r="8" fill="#6d6a64" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var d = 0; d < 28; d++) { var cx = -100 + (d % 7) * 33, cy = -40 + Math.floor(d / 7) * 38, hot = red.indexOf(d + 1) >= 0;
    out += rect(cx - 13, cy - 14, 28, 28, hot ? "#f1b9b4" : "#f2ece0", 1, 4) + txt(cx + 1, cy + 6, String(d + 1), 13, hot ? "#c3203a" : INK, 800, 'middle', "'Noto Sans'"); if (hot) out += '<path d="M' + (cx + 8) + ' ' + (cy - 12) + ' c-5 7 -5 11 0 11 c5 0 5 -4 0 -11 z" fill="#c3203a"/>'; }
  return place(x, y, s, out); }
function plate(x, y, s, o) { o = o || {}; var out = "";
  out += ell(0, 10, 150, 40, "#000", 0, ' opacity=".15"') + ell(0, 0, 150, 40, "#f8f5ef", 2.2) + ell(0, -4, 104, 26, "#ece5d8", 1.4);
  for (var i = 0; i < 80; i++) out += ell(-60 + rnd(i) * 70, -14 + rnd(i + 3) * 20, 4, 2.4, "#fbf6e8", .6);            // rice grains
  out += ell(40, -8, 44, 16, "#e2a64a", 1.4);                                                                      // lentils
  for (var j = 0; j < 30; j++) out += ell(14 + rnd(j + 50) * 54, -16 + rnd(j + 60) * 16, 3, 2, "#c9862e", .5);
  if (o.noMeat !== false) out += place(110, -70, 1, '<circle r="30" fill="#fbf8f1" stroke="#c3203a" stroke-width="4"/>' + ell(0, 0, 18, 11, "#a8453a", 1.4) + line([[-20, 20], [20, -20]], "#c3203a", 5));
  return place(x, y, s, out); }

Object.assign(KH, { DEFS: KH.DEFS + DEFS3, ia: { scooter: scooter, helmet: helmet, restaurant: restaurant, heart: heart, oximeter: oximeter, blister: blister, storeJar: storeJar, calendar: calendar, plate: plate, lungs: lungs, rbc: rbc, o2: o2, vessel: vessel, alveoli: alveoli, hemoglobin: hemoglobin, clock: clock, teaGlass: teaGlass, breath: breath, room: room, ell: ell, rect: rect, rr: rr, txt: txt } });
})();
