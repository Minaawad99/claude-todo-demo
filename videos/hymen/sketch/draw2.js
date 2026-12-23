/* «غشاء البكارة» — the anatomy: a side section of the pelvis traced from an anatomy textbook figure (OpenStax), the ring drawn on its
   own as a tissue model on a white lab dish, the wall in layers, the inside of the cheek. The section fades into the paper below the
   opening: nothing outside the body is drawn. */
(function () {
var Z = HY, f = Z.f, CR = Z.CR, polyD = Z.polyD, line = Z.line, shape = Z.shape, solid = Z.solid, solidD = Z.solidD, vol = Z.vol, volD = Z.volD, clipTo = Z.clipTo, clipD = Z.clipD, G = Z.G, rect = Z.rect, circ = Z.circ, ell = Z.ell, rep = Z.rep, sample = Z.sample, limb = Z.limb, arcPts = Z.arcPts, rnd = Z.rnd, lerp = Z.lerp, clamp = Z.clamp, now = Z.now, hatchBand = Z.hatchBand;
var INK = "#2a2016", SKIN = "#efc3a4", SKIND = "#d59d7d", FATC = "#eed08a", FATD = "#d6ae5c", MUS = "#c06a56", MUSD = "#94463a", WALL = "#cf5f49", WALLD = "#a23c2c", WALLL = "#e58a72",
    LIN = "#f0a592", BONE = "#f3e9d1", BONED = "#d3c090", SPONGE = "#c9b07a", DISC = "#cfdfe4", BLAD = "#eec08f", BLADD = "#c98d55", URINE = "#f4e08a", RECT = "#d59a80", RECTD = "#a96a51", BOWEL = "#eab09c", BOWELD = "#c47e69", BLOOD = "#a81f2b", BLOODD = "#6f1019", BLOODL = "#d8555a", RINGC = "#8d4fa0", RINGL = "#c693d3";
Z.DEFS = Z.DEFS.replace('</defs>',
  '<linearGradient id="hyfadeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset=".97" stop-color="#000"/></linearGradient><mask id="hyfade" maskUnits="userSpaceOnUse" x="150" y="20" width="620" height="640"><rect x="150" y="20" width="620" height="640" fill="url(#hyfadeg)" visibility="visible"/></mask>' +
  '<linearGradient id="hyfadeg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset=".95" stop-color="#000"/></linearGradient><mask id="hyfade2" maskUnits="userSpaceOnUse" x="150" y="30" width="620" height="610"><rect x="150" y="30" width="620" height="610" fill="url(#hyfadeg2)" visibility="visible"/></mask>' +
  '<radialGradient id="hymem" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbe0d8"/><stop offset=".48" stop-color="#f8d0c5"/><stop offset=".8" stop-color="#eeb0a4"/><stop offset="1" stop-color="#d98b80"/></radialGradient>' +
  '<radialGradient id="hydish" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1f3f2"/><stop offset="1" stop-color="#c9d2d3"/></radialGradient>' +
  '<radialGradient id="hydeep" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#cfd8d8"/><stop offset=".7" stop-color="#dfe5e4"/><stop offset="1" stop-color="#8f9c9d"/></radialGradient>' +
  '<radialGradient id="hybulge" cx=".42" cy=".36" r=".62"><stop offset="0" stop-color="#c65a63"/><stop offset=".5" stop-color="#8e2a37"/><stop offset="1" stop-color="#5a1421"/></radialGradient>' +
  '<linearGradient id="hybl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c121c"/><stop offset=".4" stop-color="#c43a42"/><stop offset="1" stop-color="#7c121c"/></linearGradient>' +
  '<pattern id="hysp" visibility="visible" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#d8c08a"/><circle cx="2.2" cy="2.4" r="1.5" fill="#6f4f28"/><circle cx="6.6" cy="1.8" r="1.1" fill="#7f5d32"/><circle cx="5" cy="5.6" r="1.7" fill="#6f4f28"/><circle cx="1.4" cy="7.2" r="1.1" fill="#7f5d32"/><circle cx="8" cy="7.4" r="1.3" fill="#6f4f28"/></pattern>' +
  '</defs>');

// ─────────────────────────── the side section (units of the textbook figure) ───────────────────────────
var FRONT = [[205, -40], [208, 20], [213, 70], [219, 110], [223, 147], [225, 205], [228, 251], [239, 301], [256, 347], [273, 381], [283, 408], [293, 435], [300, 458], [305, 481], [306, 504], [305, 520], [304, 558], [301, 640]],
    BACK = [[488, -60], [503, -20], [520, 20], [540, 58], [558, 108], [581, 151], [606, 189], [631, 230], [652, 274], [668, 324], [674, 378], [671, 420], [660, 470], [641, 508], [612, 539], [600, 564], [596, 605], [596, 640]];
function inset(pts, d) { return pts.map(function (p, i) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [p[0] + dy / l * d, p[1] - dx / l * d]; }); }
var CANAL = [[517, 412], [503, 431], [486, 450], [468, 468], [454, 485], [445, 503]];   // from the cervix down to the opening
function vertebra(q, sp) { return '<path d="' + CR(q, true, .55) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/>' + clipTo(q, '<path d="' + CR(q.map(function (p) { var c = q.reduce(function (s, v) { return [s[0] + v[0] / q.length, s[1] + v[1] / q.length]; }, [0, 0]); return [c[0] + (p[0] - c[0]) * .8, c[1] + (p[1] - c[1]) * .8]; }), true, .55) + '" fill="url(#hysp)"/>') + vol(q, "hys"); }
function sideCut(o) {   // o.blood 0..1 (the month's blood in the cavity and the canal), o.held 0..1 (it cannot leave: both swell), o.gate: the chained door at the mouth, o.ring: draw the ring in violet, o.closed: the ring without its opening, o.flow: drops leave
  o = o || {}; var t = now(), g = "", held = o.held || 0, br = Math.sin(t * 1.5) * .7, sw = held;
  var body = FRONT.concat(BACK.slice().reverse());
  // skin, fat, muscle of the belly wall and of the back
  g += '<path d="' + CR(body, true) + '" fill="' + SKIN + '"/>';
  var f1 = inset(FRONT, 5), b1 = inset(BACK, -5), f2 = inset(FRONT, 20), b2 = inset(BACK, -30), f3 = inset(FRONT, 31), b3 = inset(BACK, -47);
  g += '<path d="' + CR(f1.concat(b1.slice().reverse()), true) + '" fill="' + FATC + '"/>';
  // fat lobules
  g += clipTo(f1.concat(b1.slice().reverse()), rep(560, function (i) { var u = rnd(i * 3 + 1), side = i % 5 < 2, S = side ? FRONT : BACK, k = u * (S.length - 1.01), j = Math.floor(k), p = [lerp(S[j][0], S[j + 1][0], k - j), lerp(S[j][1], S[j + 1][1], k - j)], d = (side ? 1 : -1) * (8 + rnd(i * 5) * (side ? 11 : 22)), r = 2.4 + rnd(i * 7) * 2.8; return '<ellipse cx="' + f(p[0] + d) + '" cy="' + f(p[1]) + '" rx="' + f(r) + '" ry="' + f(r * .8) + '" fill="' + (i % 3 ? "#f5dc9c" : "#e6c274") + '" stroke="' + FATD + '" stroke-width=".7"/>'; }));
  g += '<path d="' + CR(f2.concat(b2.slice().reverse()), true) + '" fill="' + MUS + '"/>';
  g += clipTo(f2.concat(b2.slice().reverse()), rep(150, function (i) { var S = i % 2 ? f2 : b2, k = rnd(i * 9) * (S.length - 1.01), j = Math.floor(k), p = [lerp(S[j][0], S[j + 1][0], k - j), lerp(S[j][1], S[j + 1][1], k - j)], dx = (i % 2 ? 1 : -1) * rnd(i * 3) * 20; return line([[p[0] + dx, p[1] - 14], [p[0] + dx + 1, p[1]], [p[0] + dx + (i % 2 ? 4 : 3), p[1] + 14]], i % 3 ? MUSD : "#dd917c", .9, ' opacity=".6"'); }));
  // the inside of the pelvis
  var cav = f3.concat(b3.slice().reverse()); g += '<path d="' + CR(cav, true) + '" fill="#f3d9c6"/>' + clipTo(cav, '<path d="' + CR(f3, false) + '" stroke="#7a3a2c" stroke-width="14" fill="none" opacity=".22" filter="url(#hyb4)"/><path d="' + CR(b3, false) + '" stroke="#7a3a2c" stroke-width="18" fill="none" opacity=".24" filter="url(#hyb4)"/>');
  g += line(f3, INK, 1.2, ' opacity=".6"') + line(f2, INK, 1.1, ' opacity=".5"') + line(b2, INK, 1.1, ' opacity=".5"');
  // the spinal canal and the bones behind it, then sacrum and discs
  g += line([[478, 40], [492, 110], [508, 160], [545, 205], [585, 250], [612, 300], [626, 350], [628, 400]], "#b7a27a", 19) + line([[478, 40], [492, 110], [508, 160], [545, 205], [585, 250], [612, 300], [626, 350], [628, 400]], "#f3e3a8", 13) + line([[474, 40], [488, 110], [504, 160], [541, 206]], "#fff7da", 3, ' opacity=".8"');
  g += vertebra([[478, 108], [508, 104], [522, 112], [522, 130], [512, 140], [482, 138], [470, 126]]) + vertebra([[506, 156], [530, 160], [552, 184], [580, 208], [604, 236], [600, 244], [570, 224], [540, 200], [514, 178]]);
  g += vertebra([[367, 62], [424, 58], [432, 108], [374, 118]]) + '<path d="' + CR([[374, 122], [402, 113], [433, 112], [435, 122], [408, 130], [378, 138]], true) + '" fill="' + DISC + '" stroke="' + INK + '" stroke-width="1.8"/>' + line([[384, 129], [404, 122], [426, 118]], "#fff", 2.4, ' opacity=".9"');
  g += vertebra([[377, 139], [437, 124], [452, 166], [396, 206]]) + '<path d="' + CR([[398, 208], [424, 190], [454, 168], [458, 177], [436, 200], [408, 218]], true) + '" fill="' + DISC + '" stroke="' + INK + '" stroke-width="1.8"/>' + line([[408, 208], [430, 192], [450, 176]], "#fff", 2.4, ' opacity=".9"');
  g += vertebra([[415, 220], [458, 178], [502, 199], [490, 229]]) + vertebra([[495, 224], [507, 204], [549, 229], [541, 246]]) + vertebra([[546, 252], [560, 234], [594, 268], [586, 283]]) + vertebra([[585, 286], [598, 277], [617, 319], [603, 327]]) + vertebra([[605, 334], [619, 330], [623, 364], [609, 367]]) + vertebra([[609, 374], [622, 374], [619, 399], [608, 401]]) + vertebra([[602, 405], [615, 405], [610, 419], [601, 417]]);
  // small bowel loops behind the belly wall
  [[281, 178, 20, 25, -6], [288, 229, 20, 24, 4], [295, 280, 17, 27, 4], [312, 341, 21, 38, -24], [365, 314, 31, 39, -4]].forEach(function (b, j) {
    var P = rep(0, function () { return ""; }), o1 = [], i; for (i = 0; i < 14; i++) { var a = i / 14 * 6.283, w = 1 + .07 * Math.sin(a * 5 + j + t * .9); o1.push([Math.cos(a) * b[2] * w, Math.sin(a) * b[3] * w]); }
    var inn = o1.map(function (p) { return [p[0] * .62, p[1] * .64]; });
    g += G("translate(" + b[0] + " " + b[1] + ") rotate(" + b[4] + ")", solid(o1, BOWEL, 1.8) + '<path d="' + CR(inn, true) + '" fill="#f8dccb" stroke="' + BOWELD + '" stroke-width="1.4"/>' + volD(CR(inn, true), "hyin") + rep(16, function (i) { var a = i / 16 * 6.283; return line([[Math.cos(a) * b[2] * .62, Math.sin(a) * b[3] * .64], [Math.cos(a) * b[2] * .47, Math.sin(a) * b[3] * .5]], BOWELD, 1.5); }) + rep(10, function (i) { var a = i / 10 * 6.283 + .2; return line([[Math.cos(a) * b[2] * .93, Math.sin(a) * b[3] * .93], [Math.cos(a + .16) * b[2] * .78, Math.sin(a + .16) * b[3] * .8]], "#c8584c", .9, ' opacity=".7"'); })); });
  // rectum: from the sigmoid down behind the canal, folds inside
  var rc = [[584, 322], [582, 336], [579, 372], [567, 412], [543, 444], [518, 470], [503, 488], [506, 508], [518, 530], [526, 560], [532, 640]], rw = [3, 12, 20, 24, 25, 22, 16, 10, 8, 7, 7];
  var RS = sample(rc, 5, false), RW = RS.map(function (_, i) { var k = i / (RS.length - 1) * (rw.length - 1), j = Math.min(rw.length - 2, Math.floor(k)); return lerp(rw[j], rw[j + 1], k - j); });
  var ro = limb(RS, RW), ri = limb(RS, RW.map(function (w) { return Math.max(1.2, w - 9); }));
  g += '<path d="' + polyD(ro) + '" fill="' + RECT + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + volD(polyD(ro)) + '<path d="' + polyD(ri) + '" fill="#7d4434" stroke="' + RECTD + '" stroke-width="1.4"/>' + volD(polyD(ri), "hyin") + [[13, 1], [20, -1], [27, 1]].map(function (q) { var i = q[0], p = RS[i], n = RS[i + 1], dx = n[0] - p[0], dy = n[1] - p[1], l = Math.hypot(dx, dy), s = q[1]; return line([[p[0] - dy / l * s * (RW[i] - 8), p[1] + dx / l * s * (RW[i] - 8)], [p[0], p[1] + 2]], RECT, 5) + line([[p[0] - dy / l * s * (RW[i] - 8), p[1] + dx / l * s * (RW[i] - 8)], [p[0], p[1] + 2]], "#f2c3ae", 1.4, ' opacity=".7"'); }).join("");
  // bladder with a little urine, the urethra, the pubic bone in front
  var bo = [[343, 380], [352, 364], [379, 357], [406, 359], [437, 367], [460, 382], [477, 404], [481, 420], [475, 435], [456, 445], [435, 450], [418, 443], [402, 435], [383, 428], [362, 410], [348, 395]], bi = [[355, 385], [364, 373], [387, 369], [414, 372], [437, 383], [456, 399], [466, 412], [464, 424], [448, 428], [433, 434], [420, 430], [402, 421], [383, 415], [366, 401]];
  g += line([[434, 442], [431, 458], [426, 482], [419, 512]], INK, 15) + line([[434, 442], [431, 458], [426, 482], [419, 512]], BLAD, 12) + line([[434, 442], [431, 458], [426, 482], [419, 512]], "#8f5a30", 2.6);
  g += solid(bo, BLAD, 2) + clipTo(bo, rep(60, function (i) { var a = rnd(i * 3) * 6.283, k = .86 + rnd(i) * .12; return line([[412 + Math.cos(a) * 68 * k, 402 + Math.sin(a) * 44 * k], [412 + Math.cos(a + .14) * 66 * k, 402 + Math.sin(a + .14) * 43 * k]], BLADD, 1, ' opacity=".7"'); })) + '<path d="' + CR(bi, true) + '" fill="' + URINE + '" stroke="' + BLADD + '" stroke-width="1.6"/>' + volD(CR(bi, true), "hyin") + line([[366, 388], [388, 380], [414, 383], [436, 394]], "#fffbe0", 3, ' opacity=".8"');
  var pb = [[324, 416], [337, 408], [354, 410], [375, 424], [395, 447], [406, 466], [402, 474], [383, 473], [360, 464], [341, 447], [327, 430]]; g += solid(pb, BONE, 2) + clipTo(pb, '<path d="' + CR(pb.map(function (p) { return [365 + (p[0] - 365) * .74, 441 + (p[1] - 441) * .7]; }), true) + '" fill="url(#hysp)" stroke="' + BONED + '" stroke-width="1.4"/>') + line([[333, 417], [346, 413], [362, 419]], "#fff", 2, ' opacity=".8"');
  // the ovary with follicles, the tube's cut end
  g += solid([[519, 336], [520, 323], [533, 318], [549, 322], [556, 335], [551, 350], [543, 364], [540, 378], [534, 374], [530, 356]], "#d9e3cf", 1.8) + [[530, 334, 5], [541, 331, 4.2], [545, 342, 5.4], [534, 347, 3.8], [540, 356, 3]].map(function (c) { return circ(c[0], c[1], c[2], "#f3efc9", 1.1) + circ(c[0], c[1], c[2] * .4, "#d79b3e", 0); }).join("");
  // ── the canal: thick folded walls, a collapsed way inside, open at its lower end ──
  var CS = sample(CANAL, 7, false), N = CS.length - 1, hw = CS.map(function (_, i) { var u = i / N; return (5.2 + 2.2 * Math.sin(u * 3.1)) * (1 - .18 * u) + sw * 13 * Math.sin(Math.min(1, u * 1.18) * 2.95) + sw * 5 * u; });
  var wall = limb(CS, hw.map(function (h, i) { return h + 11.5 - 2 * sw; })), lum = limb(CS, hw);
  g += '<path d="' + CR(wall, true, .8) + '" fill="' + WALL + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + volD(CR(wall, true, .8)) + clipD(CR(wall, true, .8), rep(120, function (i) { var u = rnd(i * 3), k = Math.floor(u * N), p = CS[k], q = CS[Math.min(N, k + 1)], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, s = i % 2 ? 1 : -1, d = s * (hw[k] + 3 + rnd(i * 7) * 9); return line([[p[0] - dy / l * d, p[1] + dx / l * d], [p[0] - dy / l * d + dx / l * 9, p[1] + dx / l * d + dy / l * 9]], i % 3 ? WALLD : WALLL, 1, ' opacity=".65"'); }));
  // the way inside, its folds, and the blood
  var bk = o.blood || 0, LD = CR(lum, true, .8);
  g += '<path d="' + LD + '" fill="' + (bk > .02 ? "#7c1a22" : "#f6c4b4") + '" stroke="' + WALLD + '" stroke-width="1.4"/>' + volD(LD, "hyin");
  if (bk > .02) { var part = CS.slice(Math.max(0, Math.floor(N * (1 - bk)))), ph = hw.slice(Math.max(0, Math.floor(N * (1 - bk)))); if (o.flow) { part = CS; ph = hw.map(function (h) { return h * .62; }); }
    g += clipD(LD, '<path d="' + polyD(limb(part, ph.map(function (h) { return h * 1.02; }))) + '" fill="' + BLOOD + '"/>' + line(part.map(function (p) { return [p[0] - 3, p[1] - 2]; }), BLOODL, 2.6, ' opacity=".7"') + rep(9, function (i) { var u = (i / 9 + t * (o.flow ? .22 : .015)) % 1, p = CS[Math.floor(u * N)]; return circ(p[0] + (rnd(i) - .5) * 6, p[1], 1.6 + rnd(i * 3) * 1.6, "#e78a8c", 0, ' opacity=".6"'); })); }
  g += rep(9, function (i) { var k = 4 + i * 3.4, p = CS[Math.min(N, Math.floor(k))], q = CS[Math.min(N, Math.floor(k) + 1)], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, h = hw[Math.min(N, Math.floor(k))]; return [1, -1].map(function (s) { var a = [p[0] - dy / l * s * h, p[1] + dx / l * s * h]; return '<path d="M' + f(a[0] - dx / l * 3.4) + ' ' + f(a[1] - dy / l * 3.4) + ' q' + f(dy / l * s * 3.4 + dx / l * 3.4) + ' ' + f(-dx / l * s * 3.4 + dy / l * 3.4) + ' ' + f(dx / l * 6.8) + ' ' + f(dy / l * 6.8) + '" fill="' + WALLL + '" stroke="' + WALLD + '" stroke-width="1"/>'; }).join(""); });
  // ── the uterus over the canal's top: thick muscle, a slit of a cavity with its lining, the cervix's lips ──
  var ut = [[400, 305], [402, 289], [414, 280], [433, 278], [450, 285], [468, 303], [487, 328], [506, 347], [521, 360], [533, 374], [537, 387], [531, 399], [518, 404], [512, 413], [505, 420], [495, 418], [485, 408], [475, 399], [460, 381], [441, 362], [420, 343], [406, 324]].map(function (p) { var c = [455, 340], k = 1 + sw * .1 + br * .002; return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]; });
  g += '<path d="' + CR(ut, true) + '" fill="#000" opacity=".25" filter="url(#hyb4)" transform="translate(3 5)"/>' + solid(ut, "#d9705a", 2.3) + clipTo(ut, rep(150, function (i) { var u = rnd(i * 5), v = (rnd(i * 7) - .5) * 2, x = lerp(415, 520, u), y = lerp(296, 396, u), nx = -.69, ny = .72, d = v * 34, a = [x + nx * d, y + ny * d]; return line([a, [a[0] + 7, a[1] + 7 + v * 1.4], [a[0] + 13, a[1] + 14]], i % 3 ? "#b34a37" : "#f0a28d", 1, ' opacity=".55"'); }));
  var cv = sample([[434, 312], [454, 330], [477, 352], [497, 375], [517, 403]], 6, false), ch = cv.map(function (_, i) { var u = i / (cv.length - 1); return (4.2 * Math.sin(Math.min(1, u * 1.35 + .12) * 2.6) + 1.3) * (1 + sw * 1.9 * (1 - u * .6)); });
  g += '<path d="' + CR(limb(cv, ch.map(function (h) { return h + 3.6; })), true, .8) + '" fill="#f3a796" stroke="' + WALLD + '" stroke-width="1.3"/>' + '<path d="' + CR(limb(cv, ch), true, .8) + '" fill="' + (bk > .02 ? BLOOD : "#8d2f26") + '" stroke="#5a150f" stroke-width="1"/>' + (bk > .02 ? line(cv.map(function (p) { return [p[0] - 1, p[1] - 1.6]; }), BLOODL, 1.6, ' opacity=".8"') : "");
  // ── the ring at the mouth of the canal: in a side cut it is two short lips with a gap between them ──
  var m = CS[N], m0 = CS[N - 2], ddx = m[0] - m0[0], ddy = m[1] - m0[1], dl = Math.hypot(ddx, ddy), ux = ddx / dl, uy = ddy / dl, nx = -uy, ny = ux, hm = hw[N];
  function M(a, b) { return [m[0] + nx * a + ux * b, m[1] + ny * a + uy * b]; }   // a across the canal, b along it (out positive)
  if (o.ring || o.closed) {
    if (o.closed) { var mb = [M(hm + 5, -5), M(hm * .5, 2 + sw * 9), M(0, 4 + sw * 13), M(-hm * .5, 2 + sw * 9), M(-hm - 5, -5), M(-hm - 4, 2), M(-hm * .5, 8 + sw * 10), M(0, 10 + sw * 14), M(hm * .5, 8 + sw * 10), M(hm + 4, 2)]; g += solid(mb, RINGL, 2) + line([M(hm, 0), M(0, 7 + sw * 13.5), M(-hm, 0)], RINGC, 2); }
    else [1, -1].forEach(function (s) { var lip = [M(s * (hm + 11), -8), M(s * (hm + 2), -6.4), M(s * (hm - 3.6), -2), M(s * (hm - 4.2), 2.8), M(s * (hm + 1), 5.6), M(s * (hm + 11), 5.6)]; g += solid(lip, RINGL, 1.9) + line([M(s * (hm + 6), -3), M(s * (hm - 1.6), .2)], RINGC, 1.6); });
  }
  if (o.flow) rep(4, function (i) { var u = (t * .7 + i / 4) % 1, p = M(0, 8 + u * 46); g += G("translate(" + f(p[0]) + " " + f(p[1]) + ")", '<path d="M0 -7 C5 0 5 6 0 7 C-5 6 -5 0 0 -7 Z" fill="' + BLOOD + '" stroke="' + BLOODD + '" stroke-width="1"/><path d="M-2 2 q0 2 2 3" stroke="#f3a9aa" stroke-width="1.1" fill="none"/>', 1 - ZZ(u)); return ""; });
  // skin lines last
  g += line(FRONT, INK, 3) + line(BACK, INK, 3) + line(inset(FRONT, 3), "#fff", 1.6, ' opacity=".5"');
  g = '<g mask="url(#hyfade2)">' + g + '</g>';
  if (o.gate) g += G('', miniGate(M(0, 4), Math.atan2(ny, nx) * 180 / Math.PI, hm + 9));
  return g;
}
function ZZ(u) { return u < .7 ? 0 : (u - .7) / .3; }
function miniGate(p, ang, h) {   // the imagined locked door across the mouth of the canal: planks, iron straps, a chain and a padlock
  var w = h * 2 + 14, H = 25, g = "";
  g += rect(-w / 2, -H / 2, w, H, "#8a5a2e", 2, 2) + rep(6, function (i) { var x = -w / 2 + (i + 1) * w / 7; return line([[x, -H / 2 + 1], [x + .4, H / 2 - 1]], "#3c2410", 1.4) + line([[x + 1.3, -H / 2 + 1], [x + 1.6, H / 2 - 1]], "#c99a5e", .7); }) + rep(22, function (i) { var x = -w / 2 + rnd(i * 3) * w, y = -H / 2 + rnd(i * 7) * H * .6; return line([[x, y], [x + .5, y + 6]], i % 2 ? "#5a3718" : "#b98548", .6, ' opacity=".8"'); }) +
    [-7.5, 7.5].map(function (y) { return rect(-w / 2 - 2, y - 2.2, w + 4, 4.4, "#30343a", 1.2) + line([[-w / 2, y - 1], [w / 2, y - 1]], "#8b95a0", .8) + [-.4, -.13, .13, .4].map(function (k) { return circ(k * w, y, 1.5, "#99a3ad", .8); }).join(""); }).join("") + '<path d="M' + f(-w / 2) + ' ' + f(-H / 2) + ' h' + f(w) + ' v' + H + ' h' + f(-w) + ' Z" fill="#000" filter="url(#hysol2)"/>' +
    rep(9, function (i) { var u = i / 8, x = lerp(-w / 2 - 3, w / 2 + 3, u), y = Math.sin(u * 3.14) * 5 - 1; return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="3.6" ry="' + (i % 2 ? 1.5 : 2.7) + '" fill="none" stroke="#1b1e22" stroke-width="2.6"/><ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="3.6" ry="' + (i % 2 ? 1.5 : 2.7) + '" fill="none" stroke="#a5afb8" stroke-width="1.1"/>'; }) +
    '<path d="M-3.6 5 v-3.4 a3.6 3.6 0 0 1 7.2 0 v3.4" stroke="#1b1e22" stroke-width="2.6" fill="none"/>' + rect(-6, 4.4, 12, 10, "#d6a43a", 1.5, 2) + rect(-4.4, 6, 8.8, 1.6, "#fbe3a0", 0) + circ(0, 9.4, 1.5, "#2a1a08", 0) + rect(-.7, 9.6, 1.4, 3, "#2a1a08", 0);
  return G("translate(" + f(p[0]) + " " + f(p[1]) + ") rotate(" + f(ang > 90 ? ang - 180 : ang < -90 ? ang + 180 : ang) + ")", g);
}

// ─────────────────────────── the ring on its own: a soft tissue model on a white lab dish ───────────────────────────
// hole(a, kind): the inner edge as a distance from the centre, for an outer radius of 150
function holeR(a, kind, o) {
  var w = 1 + .016 * Math.sin(a * 3 + .7) + .012 * Math.sin(a * 5 + 2.1), r = 66 * w;
  if (kind === "crescent") { var up = Math.cos(a + Math.PI / 2); /* 1 at the top */ r = 62 + 68 * Math.pow(Math.max(0, (up + .55) / 1.55), 1.2); r *= 1 + .012 * Math.sin(a * 7); }
  if (kind === "scallop") { var lb = Math.abs(Math.sin(a * 4.5 + .35 * Math.sin(a * 2 + .5) + .3 * Math.sin(a) )); r = 93 - (25 + 5 * Math.sin(a * 3 + 1)) * Math.pow(lb, .62) + 2 * Math.sin(a * 2 + .4); }
  if (kind === "cleft" || kind === "cleftS") { var d = Math.atan2(Math.sin(a - .3), Math.cos(a - .3)); r += 40 * Math.exp(-d * d / .03); }          // a notch it was born with: smooth, rounded edges
  if (kind === "tear" || kind === "heal") { var d2 = Math.abs(Math.atan2(Math.sin(a - .3), Math.cos(a - .3))), k = kind === "heal" ? 1 - (o && o.heal != null ? o.heal : 1) : 1; if (d2 < .13) r += 44 * k * Math.pow(1 - d2 / .13, .8); }        // a fresh tear: a sharp V
  return r;
}
function ringModel(o) {   // o.kind: round | crescent | scallop | cleft | tear | heal | closed · o.stretch 0..1 (evenly wider) · o.pull: [x, y] scales · o.dish: false = without the dish · o.bulge 0..1 (closed, blood behind it)
  o = o || {}; var kind = o.kind || "round", t = now(), g = "", st = o.stretch || 0, sx = (o.pull || [1, 1])[0], sy = (o.pull || [1, 1])[1], R = 150, N = 96, i, breathe = 1 + Math.sin(t * 1.6) * .012, squash = o.flat || .9;
  function PT(a, r) { return [Math.cos(a) * r * sx, Math.sin(a) * r * sy * squash]; }
  var hoop = o.hoop !== false, HX = sx * lerp(1, 1.04, st), HY2 = sy * squash * lerp(1, 1.04, st);
  if (hoop) {   // a turned brass hoop on a small foot, screws round it: this is a teaching model, not a body
    g += (o.foot === false ? "" : ell(6, 214 * squash + 34, 122, 17, "#3a2a1c", 0, ' opacity=".34" filter="url(#hyb4)"') + solidD("M-15 " + f(166 * squash) + " L15 " + f(166 * squash) + " L20 " + f(212 * squash) + " L-20 " + f(212 * squash) + " Z", "url(#hybronze)", 2) + solidD("M-78 " + f(212 * squash + 22) + " C-78 " + f(212 * squash + 4) + " -34 " + f(212 * squash - 3) + " 0 " + f(212 * squash - 3) + " C34 " + f(212 * squash - 3) + " 78 " + f(212 * squash + 4) + " 78 " + f(212 * squash + 22) + " Z", "url(#hybronze)", 2.2) + line([[-60, 212 * squash + 10], [-20, 212 * squash + 2], [20, 212 * squash + 2]], "#fff3cf", 2.4, ' opacity=".7"')) +
      G("translate(8 12)", '<ellipse rx="' + f(166 * HX) + '" ry="' + f(166 * HY2) + '" fill="none" stroke="#3a2a1c" stroke-width="22" opacity=".28" filter="url(#hyb4)"/>');
  }
  var outer = [], inner = [], mid = [];
  for (i = 0; i < N; i++) { var a = i / N * 6.28318, hr = holeR(a, kind, o) * breathe; hr = lerp(hr, 121, st); outer.push(PT(a, (R + 2.5 * Math.sin(a * 7 + 1) + 1.6 * Math.sin(a * 13)) * lerp(1, 1.06, st))); inner.push(PT(a, Math.min(hr, R - 7))); mid.push(PT(a, lerp(R, hr, .2))); }
  var OD = CR(outer, true), ID = CR(inner, true), closed = kind === "closed";
  // shadow on the dish, also seen through the opening
  g += G("translate(8 12)", '<path d="' + OD + (closed ? "" : " " + ID) + '" fill-rule="evenodd" fill="#4a2f28" opacity=".2" filter="url(#hyb4)"/>');
  var DD = closed ? OD : OD + " " + ID;
  g += '<path d="' + DD + '" fill-rule="evenodd" fill="url(#hymem)" stroke="' + INK + '" stroke-width="2.6"/>';
  var cid = "hyrc" + Math.floor(1e6 * rnd(kind.length * 7 + st * 3 + sx * 11 + (o.id || 0) * 13)) + (o.id || 0);
  g += '<clipPath id="' + cid + '" clip-rule="evenodd"><path d="' + DD + '" clip-rule="evenodd"/></clipPath>';
  var inn = "";
  if (closed) { var bl = o.bulge == null ? 1 : o.bulge; inn += '<ellipse cx="0" cy="0" rx="118" ry="' + f(118 * squash) + '" fill="url(#hybulge)" opacity="' + f(.35 + bl * .6) + '" filter="url(#hyb4)"/>'; }
  // folds that run from the rim to the edge: dark valley, lit crest, each one a little different
  for (i = 0; i < 64; i++) { var a2 = (i + rnd(i) * .7) / 64 * 6.28318, h2 = closed ? 0 : lerp(holeR(a2, kind, o) * breathe, 122, st), r1 = R - 5 - rnd(i * 3) * 10, r2 = closed ? 62 + rnd(i * 5) * 40 : h2 + 3 + rnd(i * 5) * (r1 - h2) * .35, w2 = (rnd(i * 7) - .5) * .09, p1 = PT(a2, r1), p2 = PT(a2 + w2, (r1 + r2) / 2), p3 = PT(a2 + w2 * .4, r2); if (r1 - r2 < 6) continue;
    inn += line([p1, p2, p3], i % 2 ? "#c07066" : "#fff3ee", (i % 2 ? 1.3 : 2.6) + rnd(i * 9) * 1.6, ' opacity="' + f((i % 2 ? .46 : .7) * (1 - st * .45)) + '"'); }
  // fine vessels: branching threads
  for (i = 0; i < 9; i++) { var a3 = (i + .3 + rnd(i * 3) * .5) / 9 * 6.28318, h3 = closed ? 30 : lerp(holeR(a3, kind, o), 122, st), q1 = R - 4, q2 = lerp(q1, h3, .72), v = [PT(a3, q1), PT(a3 + .05, lerp(q1, q2, .35)), PT(a3 - .03, lerp(q1, q2, .7)), PT(a3 + .06, q2)]; if (q1 - h3 < 24) continue;
    inn += line(v, "#b8444a", 1.4, ' opacity=".5"') + line([v[1], PT(a3 + .13, lerp(q1, q2, .62)), PT(a3 + .17, lerp(q1, q2, .86))], "#b0303a", 1.05, ' opacity=".55"') + line([v[2], PT(a3 - .1, lerp(q1, q2, .88))], "#7a4a86", 1, ' opacity=".5"'); }
  // the thick rim where it is attached, and the shade under the rim
  inn += '<path d="' + CR(outer.map(function (p) { return [p[0] * .955, p[1] * .955]; }), true) + '" fill="none" stroke="#c97a70" stroke-width="15" opacity=".45"/><path d="' + CR(outer.map(function (p) { return [p[0] * .905, p[1] * .905]; }), true) + '" fill="none" stroke="#7c342f" stroke-width="7" opacity=".28" filter="url(#hyb2)"/>';
  // light from the top left, shade at the bottom right
  inn += '<path d="' + CR(arcPts(0, 0, 141, 176, 292, 22).map(function (p) { return [p[0] * sx, p[1] * sy * squash]; }), false) + '" stroke="#fff" stroke-width="8" fill="none" opacity=".5" stroke-linecap="round" filter="url(#hyb2)"/>' + '<path d="' + CR(arcPts(0, 0, 140, 2, 100, 20).map(function (p) { return [p[0] * sx, p[1] * sy * squash]; }), false) + '" stroke="#5a1f1c" stroke-width="20" fill="none" opacity=".26" stroke-linecap="round" filter="url(#hyb4)"/>';
  // wet highlights
  inn += rep(7, function (i) { var a4 = (194 + i * 15 + rnd(i) * 7) * Math.PI / 180, h4 = closed ? 60 : lerp(holeR(a4, kind, o), 122, st), r4 = lerp(R - 14, h4, .3 + rnd(i * 3) * .3), p = PT(a4, r4); return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(5 + rnd(i * 5) * 8) + '" ry="' + f(2 + rnd(i * 7) * 2) + '" fill="#fff" opacity=".7" transform="rotate(' + f(a4 * 57.3 + 90) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')"/>'; });
  g += '<g clip-path="url(#' + cid + ')">' + inn + '</g>';
  if (!closed) {   // the free edge: a soft rolled lip, thicker below, with its own light
    g += '<path d="' + ID + '" fill="none" stroke="#e3a196" stroke-width="10"/><path d="' + ID + '" fill="none" stroke="#f6cfc5" stroke-width="6.5" transform="translate(-1 -1.2)"/><path d="' + ID + '" fill="none" stroke="#fff" stroke-width="1.8" opacity=".8" transform="translate(-2 -2.4)"/><path d="' + ID + '" fill="none" stroke="' + INK + '" stroke-width="1.7"/>';
    g += '<path d="' + CR(inner.filter(function (_, i) { return i >= 52 && i <= 92; }).map(function (p) { return [p[0] * .95 + 2, p[1] * .95 + 5]; }), false) + '" stroke="#4a2f28" stroke-width="6" fill="none" opacity=".25" filter="url(#hyb2)"/>';
  } else { var bl2 = o.bulge == null ? 1 : o.bulge; g += '<ellipse cx="-34" cy="-36" rx="34" ry="19" fill="#fff" opacity="' + f(.3 + bl2 * .2) + '" transform="rotate(-32 -34 -36)" filter="url(#hyb4)"/><ellipse cx="-42" cy="-42" rx="15" ry="6" fill="#fff" opacity=".7" transform="rotate(-32 -42 -42)"/>'; }
  if (kind === "tear" || (kind === "heal" && (o.heal || 0) < .95)) {   // raw edges of a fresh tear, one small drop
    var hk = kind === "heal" ? 1 - (o.heal || 0) : 1, e = []; for (i = -8; i <= 8; i++) { var a5 = .3 + i * .0165; e.push(PT(a5, holeR(a5, kind, o) * breathe)); }
    g += line(e, "#8a1420", 5.5 * hk + .5, ' opacity="' + f(.95 * hk) + '"') + line(e, "#e4575c", 2.2 * hk + .2, ' opacity="' + f(.9 * hk) + '"') + rep(5, function (i) { var q = e[2 + i * 3]; return line([q, [q[0] + 6 + rnd(i) * 5, q[1] + (i - 2) * 2.4]], "#a01c28", 1.1, ' opacity="' + f(.7 * hk) + '"'); });
    if (hk > .5) { var dp = PT(.3, holeR(.24, kind, o) - 4); g += G("translate(" + f(dp[0] - 3) + " " + f(dp[1] + 16) + ")", '<path d="M0 -13 C9 0 10 10 0 13 C-10 10 -9 0 0 -13 Z" fill="' + BLOOD + '" stroke="' + BLOODD + '" stroke-width="1.6"/><path d="M-4 3 q0 5 4 6" stroke="#f6b4b6" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
  }
  if (hoop) {
    var EL = function (r, col, w, op, dx, dy) { return '<ellipse cx="' + (dx || 0) + '" cy="' + (dy || 0) + '" rx="' + f(r * HX) + '" ry="' + f(r * HY2) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; };
    g += EL(158, INK, 27) + EL(158, "#7a4f1f", 23) + EL(157, "#b98439", 15, 1, -1.4, -1.8) + EL(157, "#e2b763", 7.5, 1, -3, -3.8) + EL(157, "#fff0bf", 2.4, .95, -4, -5) + EL(147.6, "#4a2c0e", 2.2, .8) + EL(168, "#4a2c0e", 1.6, .6) +
      '<path d="' + CR(arcPts(0, 0, 158, 8, 96, 16).map(function (p) { return [p[0] * HX, p[1] * HY2]; }), false) + '" stroke="#2a1606" stroke-width="18" fill="none" opacity=".3" stroke-linecap="round" filter="url(#hyb2)"/>' +
      rep(8, function (i) { var a = (i * 45 + 22.5) * Math.PI / 180, x = Math.cos(a) * 158 * HX, y = Math.sin(a) * 158 * HY2; return circ(x + 1, y + 1.6, 7, "#2a1606", 0, ' opacity=".5"') + circ(x, y, 6.4, "#d9ab55", 1.5) + circ(x - 1.6, y - 1.8, 2.4, "#fff3cf", 0, ' opacity=".9"') + line([[x - 4 * Math.cos(a * 3), y - 4 * Math.sin(a * 3)], [x + 4 * Math.cos(a * 3), y + 4 * Math.sin(a * 3)]], "#3c2308", 1.6); });
  }
  if (kind === "heal" && (o.heal || 0) > .3) { var s1 = PT(.3, 60), s2 = PT(.3, 104); g += line([s1, [(s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2 - 2], s2], "#fbe3db", 2.4, ' opacity="' + f(.8 * (o.heal || 0)) + '"') + line([s1, [(s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2 + 1], s2], "#c9766c", 1, ' opacity="' + f(.6 * (o.heal || 0)) + '"'); }
  return g;
}

// ─────────────────────────── a block of the canal's wall: folds on top, the layers on the cut face, a small scratch ───────────────────────────
function wallBlock(o) {   // 560 × 470; o.scratch 0..1, o.dry: the left half without its film of moisture
  o = o || {}; var t = now(), g = "", i, W = 560, top = [];
  for (i = 0; i <= 40; i++) { var x = i / 40 * W, y = 92 + 15 * Math.sin(x * .058 + .4) + 7 * Math.sin(x * .021); top.push([x, y]); }
  var back = top.map(function (p) { return [p[0] * .93 + 92, p[1] - 80 + 5 * Math.sin(p[0] * .05)]; });
  function under(d, k) { return top.map(function (p) { return [p[0], lerp(p[1], 100, k || 0) + d]; }); }
  g += '<ellipse cx="300" cy="478" rx="300" ry="26" fill="#3a2a1c" opacity=".3" filter="url(#hyb9)"/>';
  // top face with ridges running back
  var tf = top.concat(back.slice().reverse()), TD = polyD(tf);
  g += '<path d="' + TD + '" fill="#e9978a" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + clipD(TD, top.map(function (p, i) { if (i % 1) return ""; var b = back[i], v = Math.cos(p[0] * .058 + .4); return line([p, [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2 + 2], b], v > 0 ? "#fbd3c8" : "#a94a43", v > 0 ? 8 * v + 1 : -9 * v + 1, ' opacity=".5"'); }).join("") + rep(60, function (i) { var u = rnd(i * 3), v = rnd(i * 5), k = Math.floor(u * 40), p = top[k], b = back[k]; return line([[lerp(p[0], b[0], v), lerp(p[1], b[1], v)], [lerp(p[0], b[0], v) + 10, lerp(p[1], b[1], v) + 2]], "#8a2f2c", .9, ' opacity=".5"'); }));
  // the right side face, in shade
  var sf = [[W, top[40][1]], [back[40][0], back[40][1]], [back[40][0], 398], [W, 462]]; g += '<path d="' + polyD(sf) + '" fill="#9a4a40" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="' + polyD([[W, 176], [back[40][0], 90], [back[40][0], 205], [W, 296]]) + '" fill="#c98678"/>' + '<path d="' + polyD([[W, 296], [back[40][0], 205], [back[40][0], 398], [W, 462]]) + '" fill="#83382f"/>' + rep(9, function (i) { return line([[W + 2, 312 + i * 16], [back[40][0] - 2, 220 + i * 19]], "#5e211b", 2, ' opacity=".6"'); }) + '<path d="' + polyD(sf) + '" fill="#2a1008" opacity=".25" stroke="' + INK + '" stroke-width="2.2"/>';
  // front face: 1 flat cells in layers, 2 loose tissue with vessels, 3 bundles of muscle, 4 the outer coat
  var e2 = under(74, .25), m1 = under(196, .7), a1 = under(318, .9), bt = [[W, 462], [0, 462]];
  var FF = top.concat(bt); g += '<path d="' + polyD(FF) + '" fill="#f2c3b5"/>';
  g += '<path d="' + polyD(top.concat(e2.slice().reverse())) + '" fill="#f4b3a6"/>';
  var cells = ""; for (var row = 0; row < 7; row++) { var ny = 9 + row * 10, cw = 34 - row * 3.4, ch = 6.6 + row * .9, n = Math.ceil(W / cw) + 1; for (i = 0; i < n; i++) { var cx = i * cw + (row % 2) * cw / 2 + (rnd(i + row * 31) - .5) * 5, k0 = clamp(cx / W) * 40, j0 = Math.min(39, Math.floor(k0)), ty = lerp(top[j0][1], top[j0 + 1][1], k0 - j0), by = lerp(ty, 100, .25 * ny / 74) + ny - 3; cells += '<ellipse cx="' + f(cx) + '" cy="' + f(by) + '" rx="' + f(cw * .5) + '" ry="' + f(ch * .56) + '" fill="' + ["#fbd6cb", "#f7c4b7", "#f3b4a6"][(i + row) % 3] + '" stroke="#b4574e" stroke-width=".9"/><ellipse cx="' + f(cx + 1) + '" cy="' + f(by) + '" rx="' + f(3.6 - row * .1) + '" ry="' + f(1.6 + row * .24) + '" fill="#8c3a56"/>'; } }
  g += clipD(polyD(top.concat(e2.slice().reverse())), cells);
  g += line(e2, "#8a2f38", 2.6) + clipD(polyD(e2.concat(m1.slice().reverse())), '<path d="' + polyD(e2.concat(m1.slice().reverse())) + '" fill="#f7d4c4"/>' + rep(130, function (i) { var x = rnd(i * 3) * W, y = 170 + rnd(i * 5) * 130, a = rnd(i * 7) * .9 - .45, l = 16 + rnd(i * 9) * 22; return line([[x, y], [x + l * .5, y + a * l * .4 + 3], [x + l, y + a * l]], i % 3 ? "#dc9c88" : "#fff0e6", 1.3, ' opacity=".75"'); }) +
    [[70, 222, 17, 10], [214, 250, 22, 13], [372, 226, 18, 11], [486, 262, 20, 12]].map(function (v, i) { return ell(v[0], v[1], v[2] + 4, v[3] + 4, i % 2 ? "#6f7fae" : "#d4585a", 1.6) + ell(v[0], v[1], v[2], v[3], i % 2 ? "#3f4d7c" : "#9c1d28", 1) + rep(5, function (j) { return ell(v[0] - v[2] * .6 + j * v[2] * .3, v[1] + Math.sin(j * 2 + t) * v[3] * .35, 4, 2.7, i % 2 ? "#7d8fc4" : "#e2676a", .6); }); }).join("") +
    [[70, 212, 92, 172], [214, 238, 262, 168], [372, 216, 340, 170], [486, 250, 520, 176]].map(function (v, i) { return line([[v[0], v[1]], [(v[0] + v[2]) / 2 + 10, (v[1] + v[3]) / 2], [v[2], v[3]], [v[2] + 14, v[3] + 5], [v[2] + 24, v[3] + 24]], i % 2 ? "#4e5f96" : "#b7303a", 3.2) + line([[(v[0] + v[2]) / 2 + 10, (v[1] + v[3]) / 2], [(v[0] + v[2]) / 2 - 12, v[3] + 8]], i % 2 ? "#4e5f96" : "#b7303a", 2); }).join(""));
  g += clipD(polyD(m1.concat(a1.slice().reverse())), '<path d="' + polyD(m1.concat(a1.slice().reverse())) + '" fill="#c4604e"/>' + rep(11, function (i) { var y = 300 + Math.floor(i / 1) * 12.5; return '<path d="' + CR(top.map(function (p, j) { return [p[0], y + 4 * Math.sin(p[0] * .03 + i)]; }), false) + '" stroke="' + (i % 2 ? "#dd8a75" : "#94392c") + '" stroke-width="' + (i % 2 ? 7 : 3) + '" fill="none"/>'; }) + rep(60, function (i) { var x = rnd(i * 3) * W, y = 300 + rnd(i * 5) * 120; return ell(x, y, 8, 2, "#6d2434", 0, ' opacity=".7"'); }));
  g += clipD(polyD(a1.concat(bt)), '<path d="' + polyD(a1.concat(bt)) + '" fill="#ecd3a2"/>' + rep(70, function (i) { return circ(rnd(i * 3) * W, 424 + rnd(i * 5) * 40, 6 + rnd(i * 7) * 5, i % 2 ? "#f6e3b6" : "#dfbd7c", 1); }));
  g += line(m1, INK, 1.4) + line(a1, INK, 1.4) + '<path d="' + polyD(FF) + '" fill="#000" filter="url(#hysol)"/><path d="' + polyD(FF) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  // moisture on the healthy side: a clear film with drops; the dry side: dull, with little cracks
  if (o.dry !== false) g += line(top.slice(23).map(function (p) { return [p[0], p[1] - 4]; }), "#bfe3ee", 8, ' opacity=".85"') + line(top.slice(23).map(function (p) { return [p[0], p[1] - 6]; }), "#fff", 2.6, ' opacity=".95"') + [[372, 50], [442, 68], [520, 44], [480, 28]].map(function (p) { return ell(p[0], p[1], 11, 6, "#d6eef5", 1.2, ' opacity=".9"') + ell(p[0] - 3, p[1] - 2, 4, 1.6, "#fff", 0); }).join("") + rep(16, function (i) { var k = Math.floor(rnd(i * 3 + 1) * 15), p = top[k], x = p[0], y = p[1]; return line([[x, y + 1], [x + 3, y + 7], [x - 1, y + 13]], "#7e2a28", 1.3); });
  // the scratch: a small V through the flat cells into the loose tissue; a little blood
  var sk = o.scratch == null ? 1 : o.scratch; if (sk > 0) { var X = 246, Y = lerp(top[17][1], top[18][1], .5), v = [[X - 19 * sk, Y - 3], [X - 7 * sk, Y + 34 * sk], [X + 1, Y + 80 * sk], [X + 6 * sk, Y + 36 * sk], [X + 17 * sk, Y - 4]];
    g += '<path d="' + CR(v, false) + ' Z" fill="#7a0f1b" stroke="#4c0810" stroke-width="2"/>' + line([v[0], v[1], v[2]], "#e06064", 3, ' opacity=".85"') + line([v[2], v[3], v[4]], "#3d060d", 2.4, ' opacity=".7"') + '<path d="' + CR([[X - 20 * sk, Y + 2], [X - 6, Y + 10 + Math.sin(t * 2)], [X + 8, Y + 9], [X + 20 * sk, Y], [X + 32 * sk, Y + 16], [X + 30 * sk, Y + 40 * sk], [X + 24 * sk, Y + 42 * sk], [X + 20 * sk, Y + 18], [X + 6, Y + 26], [X - 8, Y + 24]], true) + '" fill="' + BLOOD + '" stroke="' + BLOODD + '" stroke-width="1.6"/>' + line([[X - 10, Y + 14], [X + 4, Y + 15], [X + 16, Y + 8]], "#f0a0a3", 3, ' opacity=".8"'); }
  return g;
}

// ─────────────────────────── the inside of the cheek: teeth, gum, wet lining, a little bite that heals ───────────────────────────
function tooth(x, y, w, h, up, kind) {   // one molar or premolar seen from the cheek side
  var s = up ? 1 : -1, c = kind === "m" ? [[-w / 2, 0], [-w * .53, h * .4], [-w * .47, h * .82], [-w * .25, h], [-w * .06, h * .87], [w * .1, h * .99], [w * .3, h * .9], [w * .47, h * .8], [w * .53, h * .4], [w / 2, 0], [w * .2, -h * .09], [-w * .2, -h * .09]] : [[-w / 2, 0], [-w * .54, h * .45], [-w * .34, h * .86], [0, h * 1.02], [w * .34, h * .86], [w * .54, h * .45], [w / 2, 0], [0, -h * .1]];
  c = c.map(function (p) { return [x + p[0], y + p[1] * s]; });
  return solid(c, "#fbf6e6", 1.8) + clipTo(c, ell(x, y, w * .6, h * .22, "#e7cf98", 0, ' opacity=".75" filter="url(#hyb4)"') + (kind === "m" ? line([[x - w * .04, y + h * .9 * s], [x - w * .02, y + h * .5 * s], [x, y + h * .28 * s]], "#c9b48a", 1.8) : "") + line([[x - w * .32, y + h * .14 * s], [x - w * .36, y + h * .45 * s], [x - w * .27, y + h * .72 * s]], "#fff", 4.6, ' opacity=".95"') + line([[x + w * .4, y + h * .1 * s], [x + w * .42, y + h * .6 * s]], "#a8906a", 3, ' opacity=".45"'));
}
function cheek(o) {   // 520 × 460; o.heal 0..1; o.lens: a round frame of radius 228 at the centre (260, 230)
  o = o || {}; if (o.lens) { var id = "hyck" + Math.floor(1e5 * rnd(7 + (o.heal || 0) * 3)); return circ(266, 240, 232, "#3a2a1c", 0, ' opacity=".35" filter="url(#hyb4)"') + '<clipPath id="' + id + '"><circle cx="260" cy="230" r="228"/></clipPath><g clip-path="url(#' + id + ')">' + cheek({ heal: o.heal }) + '</g>' + circ(260, 230, 228, "none", 5) + circ(260, 230, 222, "none", 0, ' stroke="#fff" stroke-width="2" opacity=".6"'); }
  var t = now(), g = "", h = o.heal || 0, i;
  g += rect(0, 0, 520, 460, "#5d1b1e", 0) + '<rect x="0" y="0" width="520" height="460" fill="#d9756d"/>';
  // the lining: soft folds, vessels, shine
  g += rep(46, function (i) { var y = rnd(i * 3) * 460, x = rnd(i * 5) * 520; return line([[x - 60, y], [x, y + 8 * Math.sin(i)], [x + 70, y + 4]], i % 2 ? "#c2564f" : "#ef9f96", 6 + rnd(i) * 9, ' opacity=".32"'); }) + rep(14, function (i) { var x = rnd(i * 7) * 520, y = 60 + rnd(i * 9) * 340; return line([[x, y], [x + 14, y + 12], [x + 20, y + 30], [x + 36, y + 40]], "#a52b34", 1.6, ' opacity=".55"') + line([[x + 14, y + 12], [x + 32, y + 14]], "#a52b34", 1.1, ' opacity=".5"'); });
  // gums and the two rows of teeth
  var gu = [[-10, -10], [530, -10], [530, 96], [470, 108], [420, 94], [366, 110], [300, 94], [236, 110], [170, 95], [112, 108], [54, 94], [-10, 104]], gl = [[-10, 470], [530, 470], [530, 362], [470, 350], [420, 364], [366, 348], [300, 364], [236, 348], [170, 364], [112, 350], [54, 364], [-10, 354]];
  g += '<path d="' + CR(gu, true) + '" fill="#e58f8c" stroke="' + INK + '" stroke-width="2"/>' + vol(gu, "hys") + '<path d="' + CR(gl, true) + '" fill="#e58f8c" stroke="' + INK + '" stroke-width="2"/>' + vol(gl, "hys") + rep(60, function (i) { var u = i % 2; return circ(rnd(i * 3) * 520, u ? rnd(i * 5) * 80 : 380 + rnd(i * 5) * 70, 1.4, "#b85c5c", 0, ' opacity=".5"'); });
  [[42, 62, "p"], [112, 62, "p"], [200, 88, "m"], [298, 92, "m"], [396, 88, "m"], [484, 70, "m"]].forEach(function (q) { g += tooth(q[0], 96, q[1], 78, true, q[2]); });
  [[70, 62, "p"], [148, 82, "m"], [244, 92, "m"], [346, 90, "m"], [440, 82, "m"], [518, 62, "m"]].forEach(function (q) { g += tooth(q[0], 362, q[1], 76, false, q[2]); });
  // the bite line, and the sore: raw at first, then a pale pink patch, then nothing
  g += line([[0, 236], [120, 229], [260, 234], [400, 228], [520, 233]], "#f6bdb4", 9, ' opacity=".7"') + line([[0, 241], [120, 234], [260, 239], [400, 233], [520, 238]], "#a8403f", 2, ' opacity=".5"');
  var X = 270, Y = 232, k = 1 - h; if (k > .02) { var s = [[-46, 2], [-30, -13], [-8, -17], [18, -14], [42, -4], [48, 6], [28, 15], [2, 19], [-24, 14]].map(function (p) { return [X + p[0] * (.45 + .55 * k), Y + p[1] * (.4 + .6 * k)]; });
    g += '<path d="' + CR(s, true) + '" fill="#f3c9b8" stroke="#9c2b2e" stroke-width="2.4" opacity="' + f(.35 + k * .65) + '"/>' + '<path d="' + CR(s.map(function (p) { return [X + (p[0] - X) * .66, Y + (p[1] - Y) * .6]; }), true) + '" fill="#b3232f" opacity="' + f(k) + '"/>' + line([[X - 26 * k, Y + 1], [X - 6, Y - 5 * k], [X + 22 * k, Y + 2]], "#f07c7f", 3, ' opacity="' + f(k) + '"') + (k > .6 ? circ(X + 30, Y + 20, 5, BLOOD, 1.2) + circ(X + 28.6, Y + 18.6, 1.6, "#f6b4b6", 0) : ""); }
  g += [[90, 190, 40], [420, 270, 46], [300, 300, 26], [180, 268, 30]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="6" fill="#fff" opacity=".5" transform="rotate(-6 ' + q[0] + ' ' + q[1] + ')" filter="url(#hyb2)"/>'; }).join("");
  return g + '<rect x="0" y="0" width="520" height="460" fill="url(#hyin)"/>';
}
Object.assign(Z, { sideCut: sideCut, ringModel: ringModel, wallBlock: wallBlock, cheek: cheek, miniGate: miniGate, A: { WALL: WALL, WALLD: WALLD, WALLL: WALLL, RINGC: RINGC, RINGL: RINGL, SKIN: SKIN } });
})();
