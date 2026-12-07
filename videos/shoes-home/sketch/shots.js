// ── «أوعى تدخل البيت بجزمتك» — shots. Drawings in draw.js (JZ.*), people from the shared person kit (the man, the toddler).
// Camera: the «طب إزاي؟» move — still on one drawing while parts appear, then an eased ~1.8 s fly onto the part being talked
// about, and back out. Calm life only on what is talked about: germs drift, flagella wave, the toddler crawls, the man walks.
var W = [320, 393, 1], GERMC = "#55783a";
var FLOOR = 640;
function door(o) { return JZ.entrance(Object.assign({ door: 250, floorY: FLOOR }, o || {})); }
function chunkT(l, c) { var L = LN[l]; return L.start + (L.end - L.start) * window.CHUNKS[l][c]; }
function Q(txt, x, y, k, sz) { return G("", T(txt, x, y, sz || 130, ORANGE, 800), clamp(k)); }
function box(x, y, s, inner, k, cap) { return iconBox(x, y, s, inner + (cap ? T(cap, 0, s / 2 - 12, 17, INK, 800) : ""), k); }
function germBurst(x, y, k, t) { return JZ.specks(x - 60, y - 40, 120, 80, 22, 9, k, t); }
// the man walking in through the door: walk phase from time, x moves with the step length
function manIn(x0, u, speed, o) { var ph = u * 5.4 * (speed || 1); return JZ.walker(x0 + u * 62 * (speed || 1), FLOOR - 20, ph, 1, o).svg; }
// the grid of soles from the study: n soles, the ones in `hit` (indexes) lit
function soleGrid(n, cols, x0, y0, dx, dy, s, hit, k, kHit) {
  var g = ""; for (var i = 0; i < n; i++) { var c = i % cols, r = Math.floor(i / cols), on = hit && hit.indexOf(i) >= 0;
    g += G("", JZ.soleBottom(x0 + c * dx, y0 + r * dy, s, on ? { col: mixC(kHit || 0) } : {}) + (on && kHit ? JZ.bug(x0 + c * dx + 150 * s, y0 + r * dy + 90 * s, .6, -20, "rod", null, kHit) : ""), clamp(k * 3 - i * .08)); }
  return g;
}
function mixC(k) { return k > .5 ? ORANGE : "#d9a24a"; }

// 4 · «طب الجزمة دي شايلة إيه أصلاً؟» — the street shoe, big, a question mark
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + JZ.shoeSide(30, 300, 1.95, { dirt: .5 }) + Q("؟", 560, 200, at(u, .3, .4)); });
// 5 · everywhere you walked today: the sidewalk, the public toilet, the park, the street's water — each one feeds the sole
var V5 = [[150, 130], [490, 130], [150, 370], [490, 370]];
function vign(i, t) {
  if (i === 0) return JZ.tiles(-70, 70, 20, 30, {}).replace(new RegExp(JZ.TILE, "g"), JZ.PAVE) + JZ.dustCloud(0, -10, .6, t);
  if (i === 1) return JZ.wcSign(0, -30, .9) + JZ.puddle(0, 30, 50, t) + JZ.specks(-40, 10, 80, 30, 10, 4, 1, t);
  if (i === 2) return JZ.grass(-70, 70, 30, t) + JZ.specks(-50, 0, 100, 30, 8, 7, 1, t);
  return JZ.puddle(0, 20, 64, t) + JZ.specks(-50, 6, 100, 22, 9, 12, 1, t);
}
var CAP5 = ["الرصيف", "حمام عمومي", "الجنينة", "مية الشارع"];
shot(5, still(320, 393, 1), function (u, d, t) {
  var L = LN[5], s = paper() + JZ.shoeSide(110, 540, 1.4, { dirt: .3 + .7 * at(u, 0, d) });
  for (var i = 0; i < 4; i++) { var ti = chunkT(5, Math.min(i + 1, 4)) - L.start - .3, k = at(u, ti, .4);
    s += box(V5[i][0], V5[i][1], 190, vign(i, t), k, CAP5[i]) + arrow(V5[i][0] + (i % 2 ? -40 : 40), V5[i][1] + 100, 320 + (i % 2 ? 40 : -40), 610, ORANGE, 3, at(u, ti + .3, .5)); }
  return s;
});
// 6 · University of Arizona: the soles of 26 shoes, worn 3 months
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, null, at(u, .2, 2.4)) + tag("جامعة أريزونا", 320, 110, at(u, 0, .3), 26, BLUE);
});
shot([6, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, null, 1) + tag("جامعة أريزونا", 320, 110, 1, 26, BLUE) + JZ.calendar(540, 720, 1.1, "3 شهور");
});
// 7 · on the outside of each shoe, on average, about 420,000 bacteria — the sole big, a magnifier inset, the count
var SB = [20, 250, 2.0];
function bigSole(o) { return JZ.soleBottom(SB[0], SB[1], SB[2], o); }
shot(7, holdFly(W, [320, 360, 1.25], 1.0, 1.8), function (u, d, t) { return paper() + bigSole({ mud: .4, germs: at(u, .4, 1.4) }); });
shot([7, 3], still(320, 360, 1.25), function (u, d, t) {
  var bugs = ""; for (var i = 0; i < 9; i++) bugs += JZ.bug(-80 + (i % 3) * 80 + 10 * Math.sin(t + i), -60 + Math.floor(i / 3) * 60 + 6 * Math.cos(t * 1.2 + i), 1.15, -30 + i * 23, "rod", t + i);
  return paper() + bigSole({ mud: .4, germs: 1 }) + inset(470, 210, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f3efe2"/>' + bugs, at(u, 0, .4)) +
    label(300, 300, 470, 330, "", INK, at(u, 0, .4)) + numBox(count(420000, at(u, .2, 1.4)), 230, 560, at(u, .1, .3), 44, true);
});
// 8 · one shoe in four carried E. coli, the bacteria from the gut
var HIT8 = [1, 5, 9, 13, 17, 21, 24];
shot(8, still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, at(u, .3, 1)) + tag("1 من كل 4", 320, 110, at(u, .2, .3), 26, ORANGE);
});
shot([8, 1], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(0, 6, 4.2, -12, "rod", t);
  return paper() + dim(1, soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, at(u, 0, .4)) +
    label(380, 420, 520, 680, "إي كولاي", ORANGE, at(u, .4, .5), 30);
});
shot([8, 3], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(0, 6, 4.2, -12, "rod", t);
  return paper() + dim(1, soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, 1) +
    label(380, 420, 520, 680, "إي كولاي", ORANGE, 1, 30) + tag("من الأمعاء", 200, 700, at(u, .1, .3), 24, OLIVE);
});
// 9 · why does it stay stuck? — the sole with mud, a question
shot(9, still(320, 360, 1.25), function (u, d, t) { return paper() + bigSole({ mud: 1, germs: .8 }) + Q("؟", 540, 170, at(u, .2, .4), 110); });
// 10 · look at the sole: grooves and pockets, holding mud and moisture; bacteria live in there — the cut through the tread
shot(10, still(320, 360, 1.25), function (u, d, t) { return paper() + bigSole({ mud: 1, germs: .8, hl: at(u, .3, .6) }) + draw("M40 380 L620 380", at(u, .8, .8), ORANGE, 3, ' stroke-dasharray="10 8"'); });
var TC = [320, 400, 1];
shot([10, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: at(u, .2, .6), water: 0, germs: 0 }) + label(152, 452, 110, 600, "حزوز", OLIVE, at(u, .3, .5), 28);
});
shot([10, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: at(u, .2, .4), germs: 0 }) + label(152, 452, 110, 600, "حزوز", OLIVE, 1, 28) +
    label(264, 420, 200, 200, "طين", "#7a5a3c", at(u, .2, .5), 28) + label(382, 390, 500, 200, "رطوبة", BLUE, at(u, .6, .5), 28);
});
shot([10, 3], holdFly(W, [320, 420, 1.7], .2, 1.8), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1 }) + label(258, 402, 210, 300, "بكتيريا", GERMC, at(u, 1.6, .5), 22);
});
// 11 · how does it get into the house? — the man walks in through the door
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + door() + manIn(20, u, 1) + Q("؟", 540, 220, at(u, .3, .4), 110); });
// 12 · every step prints what's on the sole onto the tiles, like a stamp
shot(12, still(320, 393, 1), function (u, d, t) {
  var pr = [[360, at(u, .3, .3)], [470, at(u, 1.3, .3)], [580, at(u, 2.3, .3)]];
  return paper() + door({ prints: pr }) + manIn(150, u, 1);
});
shot([12, 1], still(320, 393, 1), function (u, d, t) {
  var cyc = (u * .8) % 1, press = cyc < .5 ? ease(cyc * 2) : 1 - ease((cyc - .5) * 2);
  return paper() + JZ.treadCut(60, 380, 520, { mud: 1, germs: 1, film: 1, floor: true, press: press, print: at(u, .5, .4) });
});
shot([12, 3], still(320, 393, 1), function (u, d, t) {
  var cyc = (u * .8) % 1, press = cyc < .5 ? ease(cyc * 2) : 1 - ease((cyc - .5) * 2);
  var stamp = solid([[-30, -50], [30, -50], [30, -10], [-30, -10]], "#a9784d", 2) + solid([[-12, -80], [12, -80], [12, -50], [-12, -50]], "#7c5434", 2) + solid([[-40, -10], [40, -10], [40, 4], [-40, 4]], "#4a443e", 2) + '<rect x="-36" y="16" width="72" height="14" fill="' + ORANGE + '" opacity=".7"/>';
  return paper() + JZ.treadCut(60, 380, 520, { mud: 1, germs: 1, film: 1, floor: true, press: press, print: 1 }) + box(520, 150, 170, stamp, at(u, 0, .3), "ختم");
});
// 13 · the same test: 90 to 99% of the bacteria move to clean tiles
function tileSq(x, y, k, t) { var s = JZ.solidL([[x - 120, y - 120], [x + 120, y - 120], [x + 120, y + 120], [x - 120, y + 120]], JZ.TILE, 2.4) + '<path d="M' + (x - 110) + ' ' + y + ' H' + (x + 110) + ' M' + x + ' ' + (y - 110) + ' V' + (y + 110) + '" stroke="#bfb39b" stroke-width="2"/>'; return s + (k > 0 ? G("", G("translate(" + x + " " + (y + 10) + ") scale(2.4) translate(" + (-x) + " " + (-y - 10) + ")", JZ.footPrint(x, y + 10, k, 3, t)).replace(/translate/g, "translate"), k) + G("", JZ.specks(x - 90, y - 60, 180, 140, 60, 21, 1, t), k) : ""); }
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + tileSq(170, 330, 0, t) + tileSq(470, 330, at(u, .6, 1.2), t) + T("قبل", 170, 480, 26, INK, 800) + T("بعد خطوة", 470, 480, 26, INK, 800) + arrow(300, 330, 340, 330, ORANGE, 4, at(u, .2, .4)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + tileSq(170, 330, 0, t) + tileSq(470, 330, 1, t) + T("قبل", 170, 480, 26, INK, 800) + T("بعد خطوة", 470, 480, 26, INK, 800) + arrow(300, 330, 340, 330, ORANGE, 4, 1) + bigNum("90–99%", "من البكتيريا بتتنقل", 320, 620, at(u, 0, .5), ORANGE, 70); });
// 14 · not just bacteria: street dust, pesticides, asphalt residue — each lands beside the shoe
shot(14, still(320, 393, 1), function (u, d, t) {
  var L = LN[14], s = paper() + JZ.shoeSide(90, 470, 1.55, { dirt: .8, germs: .6 });
  s += G("", JZ.dustCloud(150, 250, 1.4, t), at(u, chunkT(14, 1) - L.start - .2, .4)) + G("", JZ.sprayBottle(330, 250, 1), at(u, chunkT(14, 2) - L.start - .2, .4)) + G("", JZ.asphalt(510, 270, 1.3), at(u, chunkT(14, 3) - L.start - .2, .4));
  s += label(150, 280, 110, 150, "تراب", INK, at(u, chunkT(14, 1) - L.start, .5), 24) + label(560, 280, 560, 150, "أسفلت", INK, at(u, chunkT(14, 3) - L.start, .5), 24);
  return s;
});
// 15 · who gets hurt the most? — the toddler on the floor inside, prints all round
var PR = [[340, 1], [440, 1], [540, 1]];
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(480 + 8 * Math.sin(t), FLOOR - 20, { crawl: .6 }).svg + Q("؟", 120, 260, at(u, .3, .4), 110); });
// 16 · the toddler crawls on the floor, plays on it, then puts the hand in the mouth
var KZ = [470, 560, 1.7];
shot(16, holdFly(W, KZ, .3, 1.8), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(400 + 14 * u, FLOOR - 20, {}).svg; });
shot([16, 2], still(KZ[0], KZ[1], KZ[2]), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(430, FLOOR - 20, { crawl: .3 }).svg + JZ.specks(470, 560, 90, 50, 20, 3, 1, t); });
shot([16, 3], still(KZ[0], KZ[1], KZ[2]), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(460, FLOOR - 20, { sit: 1 }).svg + JZ.specks(470, 560, 60, 40, 14, 3, 1, t); });
// 17 · you too: sitting on the floor, walking barefoot, eating something that fell
var DAD = { base: "home", colors: { socks: "#e0a98a" } };
shot(17, still(320, 393, 1), function (u, d, t) {
  var q = { x: 360, y: FLOOR - 44, s: .82, dir: -1, outfit: DAD, legs: [{ hip: -80, knee: 0, ankle: 0 }, { hip: -76, knee: 30, ankle: 0 }], arms: [{ sh: 20, el: -30, hand: "flat" }, { sh: -40, el: -60, hand: "relaxed" }], breath: .5 + .5 * Math.sin(t * 1.7), face: { eyes: Math.sin(t * 2.1) > .96 ? .05 : 1 } };
  return paper() + door({ prints: PR }) + PERSON.side(q).svg;
});
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.walker(200 + u * 50, FLOOR - 20, u * 5, 1, { outfit: DAD }).svg; });
shot([17, 3], holdFly(W, [460, 590, 2.2], .1, 1.6), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.bread(470, 616, 1.4) + JZ.specks(420, 580, 100, 40, 18, 8, 1, t); });
// 18 · many think wiping the shoe on the doormat is enough. No.
shot(18, still(300, 520, 1.7), function (u, d, t) {
  var wx = 40 * Math.sin(t * 5);
  return paper() + door() + JZ.shoeSide(150 + wx, 547, .34, { dirt: 1, germs: .6, dir: -1 }) + tag("كفاية؟", 200, 440, at(u, 1.2, .3), 22, INK);
});
shot([18, 2], still(300, 520, 1.7), function (u, d, t) { return paper() + door() + JZ.shoeSide(150, 547, .34, { dirt: 1, germs: .6, dir: -1 }) + tag("كفاية؟", 200, 440, 1, 22, INK) + cross(200, 440, .9, at(u, .1, .4)); });
// 19 · the doormat takes the big dirt, but the bacteria stay in the grooves
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1, left: at(u, .3, 1) }); });
shot([19, 2], holdFly(W, [320, 420, 1.7], .1, 1.6), function (u, d, t) { return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1, left: 1 }) + label(330, 410, 470, 230, "فاضلة", ORANGE, at(u, 1.2, .5), 30); });
// 20 · the fix: shoes off at the door, the house its own slippers
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + door() + JZ.shoeRack(140, FLOOR - 40, .9) + JZ.shoeSide(70, FLOOR - 150, .25, { dirt: .5 }) + JZ.shoeSide(140, FLOOR - 150, .25, { dirt: .5 }) + JZ.shoeSide(70, FLOOR - 98, .25, {}) +
    G("", JZ.walker(360 + 30 * u, FLOOR - 20, u * 4, .8, { outfit: DAD }).svg, at(u, .2, .5)) + check(160, 420, 1, at(u, 1.6, .5), OLIVE);
});
shot([20, 2], holdFly(W, [440, 590, 2.0], .1, 1.6), function (u, d, t) { return paper() + door() + JZ.slipper(400, 598, .9, BLUE) + JZ.slipper(520, 598, .9, BLUE) + tag("شبشب البيت", 460, 470, at(u, 1.2, .3), 22, BLUE); });
// 21 · street shoes: wash them now and then with soap and water — washing takes off most of it
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + JZ.basin(320, 520, 1.6, t) + JZ.shoeSide(160, 300 + 10 * Math.sin(t * 2), .9, { dirt: 1 - at(u, .5, d + 2), germs: 1 - at(u, .5, d + 2) }); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + JZ.basin(320, 520, 1.6, t) + JZ.shoeSide(160, 300 + 10 * Math.sin(t * 2), .9, { dirt: .1, germs: .08 }) + check(540, 200, 1.1, at(u, .2, .5), OLIVE); });
// 22 · bottom line: street → sole, sole → floor, the fix at the door (numbered)
function recap(u, t, n) {
  var s = paper();
  s += G("", JZ.shoeSide(30, 90, 1.0, { dirt: 1, germs: .5 }) + callout("1", 40, 80, 1, 20), clamp(n));
  s += G("", JZ.treadCut(250, 460, 340, { mud: 1, germs: 1, film: 1, floor: true, press: 1, print: 1 }) + callout("2", 230, 300, 1, 20), clamp(n - 1));
  s += G("", JZ.shoeRack(160, 740, .8) + JZ.shoeSide(80, 640, .22, {}) + JZ.shoeSide(150, 640, .22, {}) + JZ.slipper(420, 730, .8, BLUE) + callout("3", 40, 620, 1, 20) + check(570, 650, 1, 1, OLIVE), clamp(n - 2));
  return s;
}
shot([22, 1], still(320, 393, 1), function (u, d, t) { return recap(u, t, at(u, 0, .5)); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { return recap(u, t, 1 + at(u, 0, .5)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return recap(u, t, 2 + at(u, 0, .5)); });
// 23 · in Houston, C. diff (severe diarrhoea) on nearly half the soles tested
var HIT23 = [0, 2, 4, 7, 9];
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + soleGrid(10, 2, 120, 140, 230, 110, .7, null, at(u, 0, 1.2)) + tag("هيوستن", 320, 90, at(u, .1, .3), 26, BLUE); });
shot([23, 1], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(-10, 0, 4.4, -14, "spore", t);
  return paper() + dim(1, soleGrid(10, 2, 120, 140, 230, 110, .7, null, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, at(u, 0, .4)) + label(400, 390, 540, 680, "سي ديفيسيل", ORANGE, at(u, .4, .5), 28) + label(370, 400, 160, 690, "جرثومة", "#8a7a3a", at(u, 1.2, .5), 24);
});
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + soleGrid(10, 2, 120, 140, 230, 110, .7, HIT23, 1, at(u, .2, 1)) + tag("حوالي 45%", 320, 90, at(u, .6, .3), 26, ORANGE); });
// 24 · its spores survive alcohol, and live on floors for months
shot(24, still(320, 393, 1), function (u, d, t) {
  var sp = ""; for (var i = 0; i < 5; i++) sp += JZ.bug(380 + (i % 3) * 70, 260 + Math.floor(i / 3) * 70 + 6 * Math.sin(t + i), 1.6, -20 + i * 30, "spore", t + i);
  return paper() + JZ.sanitizer(180, 360, 1.6) + sp + G("", '<path d="M270 300 Q320 280 350 290" stroke="#9cc6dc" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>', at(u, .1, .4)) + check(480, 330, 1.2, 0) + cross(470, 300, 1.4, at(u, .9, .5));
});
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var sp = ""; for (var i = 0; i < 5; i++) sp += JZ.bug(380 + (i % 3) * 70, 260 + Math.floor(i / 3) * 70 + 6 * Math.sin(t + i), 1.6, -20 + i * 30, "spore", t + i);
  return paper() + JZ.sanitizer(180, 360, 1.6) + sp + cross(470, 300, 1.4, 1) + JZ.calendar(460, 620, 1.5, "شهور");
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the art box is 608 × 660: the panel's door scene scaled to fit, toddler inside
  var u = t - LN[li].start, g = "";
  var pr = li >= 2 ? [[340, ease((t - LN[2].start) / .5)], [440, ease((t - LN[2].start - .5) / .5)], [540, ease((t - LN[2].start - 1) / .5)]] : [];
  g += door({ prints: pr });
  if (li >= 1) g += G("", JZ.toddler(470 + 6 * Math.sin(t), FLOOR - 20, { crawl: .5 }).svg, ease((t - LN[1].start) / .4));
  var mx = li === 0 ? 40 + Math.min(u, 2.2) * 40 : 140;
  g += JZ.walker(mx, FLOOR - 20, li === 0 ? Math.min(u, 2.2) * 3.4 : 7.5, li === 0 ? 1 : .2, { face: { brows: "neutral", eyes: 1 } }).svg;
  if (li === 0) g += cross(130, 220, 1.3, ease((u - .8) / .5));
  if (li >= 1) g += JZ.specks(mx + 40, FLOOR - 40, 80, 30, 14, 5, 1, t);
  return '<g transform="translate(-16 -110) scale(1)">' + paper() + g + '</g>';
};
SCENE.bumper = function (u, t) { return JZ.shoeSide(14, 80, .5, { dirt: .6, germs: .5 + .5 * Math.sin(t * 2) }); };
SCENE.outro = function (svg, u, t) {
  return G("", JZ.shoeSide(10, 60, .55, { dirt: 1, germs: 1 }) + callout("1", 40, 60, ease(u / .3)), 1) +
    G("", JZ.treadCut(220, 150, 180, { mud: 1, germs: 1, floor: true, press: 1, print: 1 }).replace(/x="/g, 'x="') + callout("2", 230, 70, ease(u / .3 - .5)), 1) +
    G("", JZ.shoeRack(510, 250, .5) + JZ.slipper(510, 180, .5, BLUE) + callout("3", 450, 70, ease(u / .3 - 1)), 1);
};
