// «مية الشيشة» — the approved drawings of the review sheet (review-drawings.jpg) as scene functions for the video.
// Built from panels.js: same drawings; labels go through LAB / CHIP so each shot decides when every label comes in:
// LABS([k0, k1, …], fn) runs fn with the i-th LAB / CHIP call drawn at reveal k_i (0 hidden … 1 shown).
var Z = SHW, ZC = SHW.C, __K = [], __KI = 0;
function LABS(ks, fn) { __K = ks || []; __KI = 0; var s = fn(); __K = []; __KI = 0; return s; }
function nextK() { var k = __KI < __K.length ? __K[__KI] : 0; __KI++; return k; }
function LAB(px, py, lx, ly, txt, col) { var k = nextK(); if (k <= 0) return ""; var sz = 24, w = txt.length * sz * .5;
  if (lx >= px) lx = Math.min(lx, 626 - 7 - w); else lx = Math.max(lx, 14 + 7 + w);
  return label(px, py, lx, ly, txt, col, k, sz); }
function CHIP(x, y, txt, col, sz) { var k = pop(nextK()); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .55 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + (col || INK) + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var M1 = { base: "office", tie: false, colors: { shirt: "#dfe6ea", shirtD: "#b3c0c8", pants: "#3b3f4a", pantsD: "#2a2d36", shoes: "#3a2a20" } };   // the man at the cafe: open shirt, dark trousers
function man(o) { var base = { s: 1.3, legs: "sit", outfit: M1, breath: .5 }; for (var k in o) base[k] = o[k]; return PERSON.front(base); }
function mouthOf(j, s) { return [j.head[0] + 2 * s, j.head[1] + 16 * s]; }
function xMark(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#fff" stroke-width="' + (r * .5 + 4) + '" stroke-linecap="round" opacity=".8"/><path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c3203a" stroke-width="' + (r * .5) + '" stroke-linecap="round"/>'; }
function tickMark(x, y, r) { var d = 'M' + (x - r) + ' ' + y + ' L' + (x - r * .3) + ' ' + (y + r * .7) + ' L' + (x + r) + ' ' + (y - r * .8); return '<path d="' + d + '" stroke="#fff" stroke-width="' + (r * .5 + 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="' + d + '" stroke="#4f8a3a" stroke-width="' + (r * .5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function arrowP(pts, col, w) { var a = pts[pts.length - 2], b = pts[pts.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 16;
  return Z.line(pts, "#fff", (w || 4) + 4, ' opacity=".7"') + Z.line(pts, col, w || 4) + '<path d="M' + (b[0] - Math.cos(an - .45) * L) + ' ' + (b[1] - Math.sin(an - .45) * L) + ' L' + b[0] + ' ' + b[1] + ' L' + (b[0] - Math.cos(an + .45) * L) + ' ' + (b[1] - Math.sin(an + .45) * L) + '" stroke="' + col + '" stroke-width="' + (w || 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function bigText(x, y, txt, col, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:800 ' + (size || 40) + 'px \'Noto Sans Arabic\';fill:' + (col || "#2a2016") + ';paint-order:stroke;stroke:#eee5d0;stroke-width:8px">' + txt + '</text>'; }
function shishaAt(x, y, k, o) { var S = Z.shisha(o || {}); return { svg: Z.place(x, y, k, S.svg), at: function (p) { return [x + p[0] * k, y + p[1] * k]; }, P: S.pts }; }

// ── the cafe background (an Egyptian «قهوة»): plastered wall with a band of geometric tiles, a brass lantern, a floor of
//    patterned cement tiles in perspective ──
function cafe() { var out = '<rect x="0" y="0" width="640" height="470" fill="#e6d7b8"/>';
  for (var i = 0; i < 40; i++) out += '<circle cx="' + (Z.rnd(i) * 640) + '" cy="' + (Z.rnd(i * 3) * 300) + '" r="' + (2 + Z.rnd(i * 5) * 4) + '" fill="#d6c4a0" opacity=".6"/>';
  // tile dado: a band of square tiles with an eight-point star each
  out += '<rect x="0" y="330" width="640" height="140" fill="#f1ead8"/>';
  for (var tx = 0; tx < 10; tx++) for (var ty = 0; ty < 2; ty++) { var x0 = tx * 66, y0 = 334 + ty * 66, c = x0 + 33, cy = y0 + 33;
    out += '<rect x="' + x0 + '" y="' + y0 + '" width="64" height="64" fill="#f6f1e4" stroke="#b9a684" stroke-width="1.2"/>' +
      '<path d="M' + c + ' ' + (cy - 26) + ' L' + (c + 8) + ' ' + (cy - 8) + ' L' + (c + 26) + ' ' + cy + ' L' + (c + 8) + ' ' + (cy + 8) + ' L' + c + ' ' + (cy + 26) + ' L' + (c - 8) + ' ' + (cy + 8) + ' L' + (c - 26) + ' ' + cy + ' L' + (c - 8) + ' ' + (cy - 8) + ' Z" fill="#4a6f8a" opacity=".75"/>' +
      '<rect x="' + (c - 9) + '" y="' + (cy - 9) + '" width="18" height="18" transform="rotate(45 ' + c + ' ' + cy + ')" fill="#c9a24e"/>' +
      '<path d="M' + x0 + ' ' + y0 + ' l10 0 l-10 10 Z M' + (x0 + 64) + ' ' + y0 + ' l-10 0 l10 10 Z M' + x0 + ' ' + (y0 + 64) + ' l10 0 l-10 -10 Z M' + (x0 + 64) + ' ' + (y0 + 64) + ' l-10 0 l10 -10 Z" fill="#7a2e2e" opacity=".7"/>'; }
  out += '<path d="M0 332 H640" stroke="#2a2016" stroke-width="2"/><path d="M0 468 H640" stroke="#2a2016" stroke-width="2"/>';
  // floor: cement tiles in perspective
  out += '<rect x="0" y="470" width="640" height="316" fill="#cdb48a"/>';
  for (var k = -6; k < 14; k++) out += '<path d="M' + (320 + (k - 4) * 70) + ' 470 L' + (320 + (k - 4) * 150) + ' 786" stroke="#a88f62" stroke-width="1.5"/>';
  [500, 540, 600, 680, 786].forEach(function (y) { out += '<path d="M0 ' + y + ' H640" stroke="#a88f62" stroke-width="1.5"/>'; });
  out += '<rect x="0" y="470" width="640" height="316" fill="url(#shv)" opacity=".35"/>';
  // a mashrabiya window: dark wood frame with a pointed arch, the night outside, a lattice of turned wooden beads
  var mx = 300, my = 120, mw = 150, mh = 196, arch = [[mx, my + mh], [mx, my + 50], [mx + 10, my + 22], [mx + mw / 2, my], [mx + mw - 10, my + 22], [mx + mw, my + 50], [mx + mw, my + mh]];
  out += Z.solid([[mx - 14, my + mh + 14], [mx - 14, my + 46], [mx, my + 10], [mx + mw / 2, my - 14], [mx + mw, my + 10], [mx + mw + 14, my + 46], [mx + mw + 14, my + mh + 14]], "#6a3c1c", 2.2);
  var lat = '<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" fill="#1f2c44"/><circle cx="' + (mx + 110) + '" cy="' + (my + 50) + '" r="16" fill="#f3e6b8" opacity=".9"/>';
  for (var gx = mx + 8; gx < mx + mw; gx += 16) lat += '<path d="M' + gx + ' ' + my + ' V' + (my + mh) + '" stroke="#3b2210" stroke-width="5"/><path d="M' + (gx - 1) + ' ' + my + ' V' + (my + mh) + '" stroke="#9a5a2c" stroke-width="1.6"/>';
  for (var gy = my + 8; gy < my + mh; gy += 16) lat += '<path d="M' + mx + ' ' + gy + ' H' + (mx + mw) + '" stroke="#3b2210" stroke-width="5"/><path d="M' + mx + ' ' + (gy - 1) + ' H' + (mx + mw) + '" stroke="#9a5a2c" stroke-width="1.6"/>';
  for (var bx = mx + 8; bx < mx + mw; bx += 16) for (var by = my + 8; by < my + mh; by += 16) lat += '<circle cx="' + bx + '" cy="' + by + '" r="4.2" fill="#7a4a24" stroke="#2a2016" stroke-width="1"/><circle cx="' + (bx - 1.2) + '" cy="' + (by - 1.4) + '" r="1.4" fill="#d9a46a"/>';
  out += Z.clipTo(arch, lat) + '<path d="' + Z.CR(arch, false) + '" stroke="#2a2016" stroke-width="2" fill="none"/>' + Z.solid([[mx - 22, my + mh + 10], [mx + mw + 22, my + mh + 10], [mx + mw + 22, my + mh + 24], [mx - 22, my + mh + 24]], "#6a3c1c", 2);
  // brass lantern hanging from the ceiling
  out += Z.line([[560, 0], [560, 70]], "#2a2016", 2) + Z.solid([[540, 70], [580, 70], [592, 92], [528, 92]], "#c9a24e", 1.8) +
    '<path d="M532 92 L588 92 L580 160 L540 160 Z" fill="#f3d27a" stroke="#2a2016" stroke-width="2"/>' + '<path d="M548 92 L544 160 M560 92 V160 M572 92 L576 160" stroke="#8c6a26" stroke-width="2"/>' +
    Z.solid([[536, 160], [584, 160], [570, 178], [550, 178]], "#c9a24e", 1.8) + '<ellipse cx="560" cy="126" rx="70" ry="60" fill="url(#shglow)" opacity=".55"/>';
  return out; }

// 1 HOOK — the cafe at night: the man on the straw chair, the mouthpiece at his lips, a cloud of smoke; the shisha big in the
//   foreground with glowing coals on the foil, ash and the tongs on the tray, the turned brass stem, clear water bubbling;
//   a tea glass on a round table with a backgammon board
function hook1(o) { o = o || {}; var t = window.__t || 0, out = cafe();
  // table with tea and the backgammon board (behind, left)
  out += Z.table(118, 560, .62);
  out += '<g transform="translate(70 548) skewX(-18)">' + Z.solid([[0, 0], [86, 0], [86, 22], [0, 22]], "#7a4a24", 1.6) + '<rect x="4" y="3" width="78" height="15" fill="#e8d4a8" stroke="#2a2016" stroke-width="1"/>' + Array.apply(null, Array(6)).map(function (_, i) { return '<path d="M' + (6 + i * 13) + ' 3 l5 14 l5 -14" fill="' + (i % 2 ? '#7a2e2e' : '#2a2016') + '"/>'; }).join('') + '</g>';
  out += Z.teaGlass(150, 556, .55);
  // the chair and the man
  out += Z.chair(250, 700, 1);
  var s = 1.34, hip = 552, m0 = man({ x: 236, y: hip, s: s }), mo = mouthOf(m0.joints, s), hand = [m0.joints.knee[1][0] + 4, m0.joints.knee[1][1] - 10];
  var m = man({ x: 236, y: hip, s: s, head: { turn: .3, tilt: 6 }, face: { eyes: .35, mouth: "o", brows: "raised", look: [.6, -.5] },
    arms: [{ rel: [-6, 150], hand: "relaxed" }, { to: hand, hand: "fist", bend: -1 }] });
  out += m.svg;
  // the shisha in the foreground (right), big
  var sx = 500, sy = 780, sk = .7, SH1 = shishaAt(sx, sy, sk, { k: 1.15, yellow: o.yellow || 0, glow: 1 });
  var port = SH1.at(SH1.P.port);
  // the hose: from the port it loops down to the floor and up to the mouthpiece in his hand
  out += SH1.svg;
  out += Z.hose([port, [port[0] + 34, port[1] - 4], [port[0] + 44, port[1] + 100], [port[0] - 10, 752], [380, 770], [330, 740], [hand[0] + 40, hand[1] + 60], [hand[0] + 8, hand[1] + 14]], { w: 11 });
  out += Z.mouthpiece(hand[0] - 2, hand[1] - 4, -40, .55);
  // tongs on the tray
  var tr = SH1.at(SH1.P.tray);
  out += Z.line([[tr[0] - 70, tr[1] - 4], [tr[0] + 10, tr[1] - 14]], "#2a2016", 6) + Z.line([[tr[0] - 70, tr[1] - 4], [tr[0] + 10, tr[1] - 14]], "#b9c0c5", 3.4) + Z.line([[tr[0] - 70, tr[1] - 2], [tr[0] + 12, tr[1] - 6]], "#2a2016", 6) + Z.line([[tr[0] - 70, tr[1] - 2], [tr[0] + 12, tr[1] - 6]], "#b9c0c5", 3.4);
  // the exhaled cloud drifting up and right
  var mo2 = mouthOf(m.joints, s); out += Z.cloud(mo2[0] + 40, mo2[1] - 34, 30 + Math.sin(t) * 3, 1, .92) + Z.cloud(mo2[0] + 70, mo2[1] - 90, 46, 2, .8) + Z.cloud(mo2[0] + 60, mo2[1] - 170, 60, 4, .55);
  // the «safe from cigarettes» chip: a cigarette crossed out
  out += '<g transform="translate(70 70)">' + '<rect x="-10" y="-10" width="200" height="74" rx="12" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' + Z.cigarette(6, 26, .62, 0) + xMark(150, 26, 18) + '</g>';
  return out; }

// 2 HOOK — the glass base close-up after an hour: the water gone yellow, a brown tide-mark on the glass, flakes settled on the
//   bottom, the smoke going down the stem and bubbling out of its holes; the rubber grommet, the brass port body, the hose
//   port and the purge valve above the neck (from the studio photos); a magnifier on the specks; «السم اتحجز؟»
function hook2() { var out = "", k = 2.15, V = Z.vase({ k: k, yellow: .95, level: .56, bubbles: 10, big: true, stain: 1, stemSmoke: true }), top = V.top, g = "";
  // above the neck: grommet, base plate, port body (turned brass), hose port (right) and purge valve (left)
  var y = top;
  g += Z.lathe([[y + 10, 60], [y - 2, 66], [y - 14, 66], [y - 26, 60], [y - 36, 52]], "shrb");
  g += Z.lathe([[y - 36, 52], [y - 42, 86], [y - 56, 86], [y - 62, 56], [y - 70, 50]], "shbr");
  var py = y - 128;
  g += '<g transform="translate(46 ' + (py + 22) + ') rotate(-12)"><rect x="0" y="-17" width="150" height="34" rx="6" fill="url(#shbr)" stroke="#2a2016" stroke-width="2.2"/>' +
    '<path d="M18 -17 V17 M34 -17 V17 M120 -17 V17" stroke="#2a2016" stroke-width="1.4" opacity=".6"/><rect x="104" y="-24" width="60" height="48" rx="8" fill="url(#shrb)" stroke="#2a2016" stroke-width="2.2"/></g>';
  g += Z.hose([[46 + Math.cos(-.21) * 160, py + 22 + Math.sin(-.21) * 160], [250, py + 10], [300, py + 70], [340, py + 200]], { w: 30 });
  g += '<g transform="translate(-46 ' + (py + 10) + ') rotate(200)"><rect x="0" y="-12" width="70" height="24" rx="5" fill="url(#shbr)" stroke="#2a2016" stroke-width="2"/><path d="M14 -12 V12" stroke="#2a2016" stroke-width="1.2" opacity=".6"/></g>' + Z.ball(-46 - 76, py + 10 - 26, 15, "#c9a24e");
  g += Z.lathe([[y - 70, 50], [y - 86, 66], [y - 128, 76], [y - 170, 68], [y - 190, 46], [y - 206, 32], [y - 222, 40], [y - 236, 40], [y - 250, 30], [y - 320, 28]], "shbr");
  // condensation drops on the outside of the glass, under the water line
  var drops = ""; for (var i = 0; i < 26; i++) { var dx = (Z.rnd(i * 31) - .5) * 300, dy = V.water + 30 + Z.rnd(i * 37) * 330, r = 3 + Z.rnd(i * 41) * 5;
    drops += '<ellipse cx="' + dx + '" cy="' + dy + '" rx="' + r + '" ry="' + (r * 1.25) + '" fill="#fff" fill-opacity=".25" stroke="#5b6f70" stroke-width="1" stroke-opacity=".6"/><ellipse cx="' + (dx - r * .35) + '" cy="' + (dy - r * .45) + '" rx="' + (r * .3) + '" ry="' + (r * .2) + '" fill="#fff"/>'; }
  out += Z.place(320, 770, 1, V.svg + g + drops);
  // a magnifier over the yellow water: the specks big, a smear of tar, the lens glare
  var lens = '<circle r="78" fill="#e6c66a"/><circle r="78" fill="url(#shwaty)" opacity=".9"/>';
  for (var j = 0; j < 22; j++) { var a = Z.rnd(j * 3) * 6.28, rr = Z.rnd(j * 7) * 64; lens += '<path d="M' + (Math.cos(a) * rr) + ' ' + (Math.sin(a) * rr) + ' l' + (3 + Z.rnd(j) * 5) + ' ' + (-2 - Z.rnd(j * 2) * 3) + ' l' + (2 + Z.rnd(j * 5) * 4) + ' ' + (4 + Z.rnd(j * 9) * 3) + ' Z" fill="' + (j % 3 ? '#6e4a14' : '#3a2410') + '" opacity=".85"/>'; }
  lens += '<path d="M-30 30 q20 -14 44 -2 q14 8 26 -4" stroke="#5a3518" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>';
  lens += '<path d="M-52 -38 A64 64 0 0 1 -6 -64" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".75"/>';
  out += '<g transform="translate(486 560)">' + '<g transform="rotate(-40)"><rect x="-13" y="84" width="26" height="104" rx="10" fill="url(#shwd)" stroke="#2a2016" stroke-width="2.4"/><rect x="-16" y="76" width="32" height="16" rx="4" fill="url(#shbr)" stroke="#2a2016" stroke-width="2"/></g>' +
    Z.clipTo([[0, -78], [55, -55], [78, 0], [55, 55], [0, 78], [-55, 55], [-78, 0], [-55, -55]], lens) +
    '<circle r="80" fill="none" stroke="#2a2016" stroke-width="10"/><circle r="80" fill="none" stroke="#c9ced2" stroke-width="5"/><circle r="74" fill="none" stroke="#2a2016" stroke-width="1.5"/></g>';
  out += LAB(222, 770 + V.water + 60, 110, 330, "مية صفرا", "#a7802c") + LAB(320 - 90, 770 + V.water - 20, 110, 210, "طبقة بني", "#6e4a14") + CHIP(140, 110, "السم اتحجز؟", "#c3203a");
  return out; }

// 3 the smoke goes on to the chest: the man from the front, lungs drawn in his chest filling with grey particles
function chest() { var s = 3.3, hip = 150 + 166 * s, m = PERSON.front({ x: 320, y: hip, s: s, outfit: M1, breath: .6, face: { eyes: .8, brows: "worried", mouth: "o" }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] }), j = m.joints, out = m.svg;
  var shY = j.sh[0][1];
  // lungs at their real size in his chest (traced from a chest X-ray, see draw.js), seen through the cut-open chest
  out += Z.lungs(320, shY - 4, .39 * s, { smoke: 1, breath: 1, chest: true });
  var mo = mouthOf(j, s); out += Z.cloud(mo[0] + 110, mo[1] - 10, 42, 3, .85) + arrowP([[mo[0] + 70, mo[1] - 6], [mo[0] + 26, mo[1] + 2]], "#5d5a56", 4);
  out += LAB(320 + 60, shY + 80, 560, shY - 40, "صدرك", "#c3203a");
  return out; }

// 4 the bumper icon: the shisha in the stopwatch ring
function bumper() { var out = '<circle cx="320" cy="380" r="230" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/><circle cx="320" cy="380" r="246" fill="none" stroke="#bd552f" stroke-width="10" stroke-dasharray="1000 600"/>';
  var S = shishaAt(320, 580, .44, { k: 1.15 }); out += S.svg; var p = S.at(S.P.port); out += Z.hose([p, [p[0] + 30, p[1] + 10], [p[0] + 50, p[1] + 120], [p[0] + 10, 590]], { w: 8 });
  return out + bigText(320, 700, "إيه الحكاية؟", "#2a2016", 44); }

// 5 the whole shisha with its parts named
function parts() { var sx = 300, sy = 768, sk = .78, S = shishaAt(sx, sy, sk, { k: 1.15 }), P = S.P, out = "";
  var port = S.at(P.port);
  out += Z.hose([port, [port[0] + 50, port[1] - 6], [port[0] + 80, port[1] + 120], [port[0] + 60, 700], [port[0] + 30, 760]], { w: 13 }) + S.svg;
  var c = S.at(P.coal), b = S.at(P.bowl), tr = S.at(P.tray), st = S.at(P.stem), gl = S.at([44, -70]), ds = S.at([0, P.top + 70]);
  out += LAB(c[0] + 24, c[1], 520, c[1] - 30, "فحم", ZC.ORANGE) + LAB(b[0] + 34, b[1], 520, b[1] + 16, "الحجر", "#8a4426") + LAB(tr[0] - 70, tr[1] + 4, 100, tr[1] - 30, "الصينية", "#5d6870") +
    LAB(st[0] - 12, st[1], 110, st[1], "الجسم", "#8c6a26") + LAB(ds[0] - 8, ds[1], 110, ds[1] + 40, "الماسورة", "#5d6870") + LAB(gl[0], gl[1], 110, gl[1] + 40, "المية", ZC.BLUE) + LAB(port[0] + 78, port[1] + 120, 560, port[1] + 230, "اللي", "#33443a");
  return out; }

// 6 the bowl cut open: what the ma'assel is
// 7 the coal heats it until it gives smoke

// 8 the puff: the smoke goes down the stem into the water (an X-ray strip down the stem shows it travelling)
function puff() { var sx = 330, sy = 770, sk = .8, S = shishaAt(sx, sy, sk, { k: 1.15 }), P = S.P, t = window.__t || 0, out = "";
  var port = S.at(P.port); out += Z.hose([port, [port[0] + 50, port[1] - 6], [port[0] + 90, port[1] + 120], [port[0] + 70, 760]], { w: 13 }) + S.svg;
  var a = S.at([0, P.bowlTop[1] + 110]), b = S.at([0, P.tip]);
  out += '<rect x="' + (a[0] - 7) + '" y="' + a[1] + '" width="14" height="' + (b[1] - a[1]) + '" rx="7" fill="#2a2016" opacity=".7"/>';
  for (var i = 0; i < 9; i++) { var u = (t * .35 + i / 9) % 1, y = a[1] + (b[1] - a[1]) * u; out += '<circle cx="' + a[0] + '" cy="' + y + '" r="6" fill="#f4f2ee" stroke="#5d5a56" stroke-width="1.4"/>'; }
  out += arrowP([[a[0] + 40, a[1] + 40], [a[0] + 40, b[1] - 60]], ZC.ORANGE, 5);
  out += LAB(a[0] + 4, (a[1] + b[1]) / 2 - 80, 120, 300, "الدخان نازل", "#5d5a56") + LAB(b[0] + 6, b[1] - 6, 300, b[1] + 70, "بيغطس في المية", ZC.BLUE);
  return out; }

// 9 bubbles: the tip of the down-stem under water, big bubbles breaking off and rising
function bubbles() { var V = Z.vase({ k: 3.1, level: .62, bubbles: 10, big: true }); return Z.place(320, 980, 1, V.svg) + LAB(320, 980 + V.tip - 20, 120, 120, "فقاعات دخان", ZC.BLUE); }

// 10 the bubble cut open: water only touches its skin

// 11 the analogy: a closed bag pushed under the water in a sink — wet outside, dry inside

// 12 the link-in-bio hook over the bubble drawing

// 13 what the water does catch: a little of the heavy stuff dissolves and colours it — the same base at the start of the
//   session (clear) and after an hour (yellow, a tide-mark, flakes on the bottom)
function caught() { var A = Z.vase({ k: 1.25, yellow: 0, level: .56, bubbles: 4 }), B = Z.vase({ k: 1.25, yellow: .95, level: .56, bubbles: 4, stain: 1 }), out = "";
  out += Z.place(170, 700, 1, A.svg) + Z.place(470, 700, 1, B.svg);
  out += arrowP([[262, 470], [372, 470]], ZC.ORANGE, 5) + bigText(317, 440, "ساعة", ZC.ORANGE, 30);
  out += CHIP(170, 300, "أول القعدة", "#4a6f8a") + CHIP(470, 300, "آخرها", "#a7802c");
  out += LAB(522, 655, 470, 752, "حاجات تقيلة بتدوب", "#a7802c");
  for (var i = 0; i < 6; i++) out += '<circle cx="' + (430 + Z.rnd(i * 5) * 80) + '" cy="' + (560 + Z.rnd(i * 9) * 110) + '" r="' + (3 + Z.rnd(i) * 3) + '" fill="#6e4a14" opacity=".7"/>';
  return out; }

// 14 what passes: the bubble bursts at the surface and nicotine, tar and the cancer-causing PAH carry on up the hose
function passes() { var t = window.__t || 0, out = '<rect x="0" y="470" width="640" height="316" fill="url(#shwat)" opacity=".7"/><path d="M0 470 Q160 462 320 470 T640 470" stroke="#fff" stroke-width="3" fill="none"/>';
  for (var i = 0; i < 6; i++) out += Z.bubbleSvg(120 + i * 80, 720 - ((t * 40 + i * 50) % 220), 10 + Z.rnd(i) * 14);
  out += Z.bubbleSvg(320, 500, 60) + '<path d="M250 470 q70 -60 140 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 6"/>';
  out += Z.nicotine(170, 230, .9, -10) + Z.tarDrop(330, 300, 1.4) + Z.tarDrop(380, 220, 1) + Z.pah(440, 360, .8, 10);
  out += arrowP([[320, 440], [320, 380]], ZC.ORANGE, 5) + arrowP([[230, 430], [190, 300]], ZC.ORANGE, 4) + arrowP([[410, 430], [470, 410]], ZC.ORANGE, 4);
  out += LAB(170, 230, 120, 100, "نيكوتين", "#7a5aa8") + LAB(330, 300, 330, 100, "قطران", "#5a3518") + LAB(470, 330, 490, 100, "مواد مسرطنة", "#c3203a");
  return out; }

// 15 carbon monoxide from the charcoal goes straight through the water
function coPass() { var t = window.__t || 0, out = Z.place(320, 240, 1.4, Z.coals([[-70, 0, 1.6, 0], [10, -14, 1.8, 1], [84, 2, 1.5, 2]], 1));
  out += '<rect x="0" y="400" width="640" height="220" fill="url(#shwat)" opacity=".8"/><path d="M0 400 H640" stroke="#fff" stroke-width="3"/>';
  for (var i = 0; i < 7; i++) { var u = (t * .18 + i / 7) % 1, y = 290 + u * 480; out += Z.co(200 + (i % 3) * 110 + Math.sin(u * 6 + i) * 10, y, .9, 20 * Math.sin(i)); }
  out += LAB(420, 460, 500, 690, "مبيدوبش", ZC.BLUE) + CHIP(320, 120, "أول أكسيد الكربون", "#33353b");
  return out; }

// 16 the headache and dizziness after the session
function dizzy() { var t = window.__t || 0, s = 2.2, hip = 220 + 166 * s, m0 = PERSON.front({ x: 320, y: hip, s: s, outfit: M1 }), hd = m0.joints.head;
  var m = PERSON.front({ x: 320, y: hip, s: s, outfit: M1, breath: .5, lean: Math.sin(t * 1.5) * 3, head: { tilt: -8 + Math.sin(t * 1.5) * 4 }, face: { eyes: .3, brows: "worried", mouth: "frown", tired: true },
    arms: [{ to: [hd[0] - 4 * s, hd[1] - 20 * s], hand: "flat", bend: -1, rot: 20 }, { rel: [10, 150], hand: "relaxed" }] }), out = m.svg;
  for (var i = 0; i < 5; i++) { var a = t * 2 + i / 5 * Math.PI * 2; out += Z.co(hd[0] + Math.cos(a) * 150, hd[1] - 120 + Math.sin(a) * 30, .55, a * 40); }
  out += '<ellipse cx="' + hd[0] + '" cy="' + (hd[1] - 120) + '" rx="150" ry="30" fill="none" stroke="#5d5a56" stroke-width="2" stroke-dasharray="8 8"/>';
  out += LAB(hd[0] - 30, hd[1] - 30, 150, 300, "صداع", "#c3203a") + LAB(hd[0] + 150, hd[1] - 120, 500, 300, "دوخة", "#c3203a");
  return out; }

// 17 so what is the water for? it cools the smoke
function cool() { var t = window.__t || 0, out = "";
  out += Z.thermo(150, 560, 1.4, .9, "#c3203a") + Z.thermo(490, 560, 1.4, .3, "#4a6f8a");
  out += '<path d="M220 290 q40 -30 80 0 t80 0 t80 0" stroke="' + ZC.ORANGE + '" stroke-width="6" fill="none" opacity=".8"/>';
  out += Z.bubbleSvg(320, 380, 40) + arrowP([[230, 380], [270, 380]], ZC.ORANGE, 5) + arrowP([[370, 380], [410, 380]], ZC.BLUE, 5);
  out += CHIP(150, 120, "قبل المية: سخن", "#c3203a") + CHIP(490, 120, "بعدها: بارد", "#4a6f8a");
  out += Z.wisp([[150, 240]], 90, { n: 3, op: .6, w: 10 }) + Z.wisp([[490, 240]], 90, { n: 3, op: .6, w: 10 });
  return out; }

// 18 deeper and longer: the man draws a deep breath, the clock runs on
function deeper() { var t = window.__t || 0, s = 3.0, hip = 170 + 166 * s, m = PERSON.front({ x: 250, y: hip, s: s, outfit: M1, breath: 1, face: { eyes: .2, brows: "raised", mouth: "o" }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] }), j = m.joints, out = m.svg;
  out += Z.lungs(250, j.sh[0][1] - 4, .39 * s, { smoke: .7, breath: 1, chest: true });
  out += Z.clock(520, 220, 80, { min: 50 + (t * 8 % 10), hour: 11, sweep: .85 }) + CHIP(520, 340, "أعمق", "#bd552f") + CHIP(520, 400, "وأطول", "#bd552f");
  return out; }

// 19 «safer than cigarettes?» — no
function safer() { var out = Z.cigarette(70, 330, 1.1, -10) + shishaAt(470, 770, .62, { k: 1.15 }).svg;
  out += CHIP(320, 110, "أأمن؟", "#2a2016") + xMark(320, 200, 46); return out; }

// 20 five minutes against an hour
function times() { var out = Z.cigarette(40, 520, .9, -8, { burn: .5 }) + Z.clock(160, 260, 80, { min: 5, hour: 12, sweep: 5 / 60 }) + bigText(160, 410, "5 دقايق", "#2a2016", 34);
  out += shishaAt(470, 780, .5, { k: 1.15 }).svg + Z.clock(470, 180, 80, { min: 0, hour: 1, sweep: .999 }) + bigText(470, 310, "ساعة", "#bd552f", 40);
  return out; }

// 21 the recap: the water cools ✓, it does not clean ✗
function recap() { var out = Z.place(320, 760, 1, Z.vase({ k: 1.9, level: .55, bubbles: 6 }).svg);
  out += Z.thermo(110, 420, 1.0, .3, "#4a6f8a") + tickMark(110, 150, 30) + bigText(110, 520, "بتبرّد", "#4f8a3a", 32);
  out += Z.bubbleSvg(530, 330, 70) + Array.apply(null, Array(16)).map(function (_, i) { return '<circle cx="' + (530 + (Z.rnd(i * 3) - .5) * 90) + '" cy="' + (330 + (Z.rnd(i * 7) - .5) * 90) + '" r="' + (3 + Z.rnd(i) * 3) + '" fill="' + (i % 2 ? '#5a3518' : '#7a5aa8') + '"/>'; }).join('') + xMark(530, 150, 30) + bigText(530, 520, "مش بتنضّف", "#c3203a", 32);
  return out; }

// 22 the odd fact: one cigarette's smoke against an hour of shisha (100 to 200 times the volume)
function balloon(cx, cy, r, tie) { var t = window.__t || 0, out = "", P = [];
  for (var i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2; P.push([cx + Math.cos(a) * r * (1 + .02 * Math.sin(t * 2 + i)), cy + Math.sin(a) * r * 1.12 + (Math.sin(a) > .6 ? r * .1 : 0)]); }
  out += Z.line([[cx, cy + r * 1.2], [cx + 6, cy + r * 1.5], tie], "#2a2016", 1.6);
  out += Z.clipTo(P, '<rect x="' + (cx - r) + '" y="' + (cy - r * 1.2) + '" width="' + (2 * r) + '" height="' + (2.5 * r) + '" fill="#cfcac2"/>' + Z.cloud(cx, cy, r * .9, 7, .95) + Z.cloud(cx - r * .3, cy + r * .3, r * .6, 9, .8)) + Z.vol(P) + '<path d="' + Z.CR(P, true) + '" fill="none" stroke="#2a2016" stroke-width="2"/>';
  out += '<path d="M' + (cx - 6) + ' ' + (cy + r * 1.18) + ' l6 10 l6 -10 z" fill="#9a958d" stroke="#2a2016" stroke-width="1.4"/>' + '<ellipse cx="' + (cx - r * .4) + '" cy="' + (cy - r * .5) + '" rx="' + (r * .16) + '" ry="' + (r * .28) + '" transform="rotate(30 ' + (cx - r * .4) + ' ' + (cy - r * .5) + ')" fill="#fff" opacity=".7"/>';
  return out; }
function oddFact() { var out = "";
  // one cigarette and its little balloon of smoke (about half a litre)
  out += Z.cigarette(30, 690, .5, 0) + balloon(110, 560, 32, [100, 680]) + bigText(110, 760, "سيجارة", "#2a2016", 24);
  // an hour of shisha and its huge balloon (100–200 times the volume)
  var S = shishaAt(520, 770, .42, { k: 1.15 }), p = S.at(S.P.port);
  out += S.svg + Z.hose([p, [p[0] + 30, p[1] + 10], [p[0] + 40, p[1] + 80], [p[0] - 20, 760]], { w: 8 }) + balloon(370, 290, 175, [480, 560]) + bigText(520, 160, "ساعة شيشة", "#2a2016", 26);
  out += '<g transform="translate(130 140)"><rect x="-96" y="-44" width="192" height="80" rx="12" fill="#fbf8f1" stroke="#bd552f" stroke-width="3"/>' + bigText(0, 18, "100–200 ×", "#bd552f", 40) + '</g>';
  return out; }


// the drawings that were inline in panel() calls
function bowlA() { return Z.bowlCut(320, 520, 1.6, { glow: .6 }) + LAB(250, 400, 110, 640, "دخان", "#4a2614") + LAB(352, 368, 540, 640, "مولاس", "#a8561c") + LAB(380, 440, 540, 700, "جليسرين", "#b49a4a") + CHIP(320, 70, "المعسل", "#4a2614"); }
function bowlB() { return Z.bowlCut(320, 520, 1.6, { heat: 1, glow: 1 }) + LAB(400, 150, 540, 90, "فحم مولّع", ZC.ORANGE) + LAB(320, 560, 120, 700, "دخان", "#5d5a56"); }
function bubbleCutPic() { return Z.bubbleCut(320, 393, 1.5, { mark: true }) + LAB(320 + 170, 393 - 110, 520, 110, "هنا بس", ZC.BLUE) + LAB(320, 400, 140, 660, "اللي جوه زي ما هو", "#5d5a56"); }
function sinkPic() { return Z.sinkBag(320, 470, 1.0) + LAB(320 + 136, 470 + 40, 500, 690, "اتبل", ZC.BLUE) + LAB(330, 520, 250, 700, "جوه ناشف", "#7a5233"); }
