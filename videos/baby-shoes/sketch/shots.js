// ── «أوعى تلبّس ابنك الرضيع جزمة!» — shots. Drawings in draw.js (BS.*, traced from real photos, ../refs/SOURCES.md).
// The locked «البروتين» look. Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
// Life: the baby kicks and steps (measured clips putShoe, babySteps), toes wiggle and grip, nerves pulse, arrows press.
var Z = BS, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", CART = "#3f7f9b", BRN = "#7a5233", GOLD = "#a8761c", DARK = "#2a2016", W = [320, 393, 1];
var DAD = { base: "casual", colors: { shirt: "#4f6f8c", shirtD: "#35506a", pants: "#7a6a52", pantsD: "#574a37" } }, KID = "baby";
function pp() { return paper() + Z.DEFS; }
function thin(svg, k) { return svg.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(2) + '"'; }); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800) + '</g>'); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800).replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="10" '), clamp(k == null ? 1 : k)); }
function popAt(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G('translate(' + x + ' ' + y + ') scale(' + k.toFixed(3) + ') translate(' + -x + ' ' + -y + ')', inner); }
function clipBox(id, y, h, inner) { return '<clipPath id="' + id + '"><rect x="-60" y="' + f(y) + '" width="760" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function wig(t, a) { return (a || .4) * Math.sin(t * 2.6); }

// ── scenes ──
// the father putting a shoe on the baby (his pose is measured from a real father doing it)
function hookScene(t) {
  var m = MOCAP.pose("putShoe", .4 + t % 2.6, ["relaxed", "relaxed"]), kick = 5 * Math.sin(t * 3);
  var kid = PERSON.side({ x: 474, y: 556, s: 1.72, dir: -1, age: "baby", outfit: KID, legs: [{ hip: 88, knee: 42 + kick, noFoot: 1 }, { hip: 74, knee: 66 - kick }], arms: [{ sh: 12, el: 26 }, { sh: 64 + kick, el: 26 }], face: { mouth: "o", brows: "raised" } });
  var fo = kid.joints.foot0, fx = 0, fy = 0; fo.forEach(function (p) { fx += p[0] / fo.length; fy += p[1] / fo.length; });
  var D = { x: 0, y: 612, s: 1.72, lean: m.lean, arms: m.arms, legs: [{ hip: 96, knee: 100 }, { hip: 24, knee: 112 }], outfit: DAD, face: { mouth: "smile", look: [.4, .4] }, head: { tilt: 8 } };
  D.x = fx - 30 - PERSON.side(D).joints.wrist[0]; var dad = PERSON.side(D);
  return Z.room() + Z.rug(300, 726, 300, 50) + Z.sofa(400, 566, 260, 170) + Z.teddy(596, 516, .78) + Z.blocks(500, 724, .75) + thin(kid.svg, .75) + thin(dad.svg, .8) + Z.shoeSide(fx + 1, fy + 24, .3, { dir: -1, rot: 25, noShadow: 1 });
}
function crooked(t) { return Z.footTop(300, 556, 1.62, { squeeze: 1, wig: wig(t) }); }
function flat(t, k) { return Z.footSide(320, 360, .98, { arch: lerp(.7, -.35, k), cut: 1 }); }
function prints(k) { return popAt(180, 600, k, Z.print(180, 648, .6, 0) + chip("فلات", 180, 494, RED)) + popAt(460, 600, k - .25, Z.print(460, 648, .6, 1) + chip("طبيعي", 460, 494, GREEN)); }
function shoes(t) { return Z.shoeSide(350, 470, 1.02, {}) + Z.shoeSide(290, 640, 1.18, {}); }
function cart(t) { return Z.footSide(310, 440, 1, { baby: 1, age: 0, cut: 1, toe: 3 + 3 * Math.sin(t * 2.4) }); }
function pressShoe(t, sq, ar) { var k = 7 * Math.sin(t * 4);
  return Z.shoeSide(320, 560, 1.42, { stiff: 1, cut: 1, inside: Z.G("translate(205 172) scale(.74)", Z.footSide(8, 0, 1, { baby: 1, age: 0, cut: 1, squeeze: sq, noShadow: 1 })) }) +
    G("", Z.arrow([600, 350 - k], [560, 420 - k], RED, 18) + Z.arrow([410, 270 - k], [390, 350 - k], RED, 18) + Z.arrow([632 + k, 520], [592 + k, 512], RED, 16) + Z.arrow([20 - k, 420], [62 - k, 440], RED, 18) + Z.arrow([440, 660 + k], [440, 584 + k], RED, 18), ar); }
function shoeTop(t, sq) { var S = [[150, 20], [98, 110], [84, 230], [96, 360], [110, 480], [160, 540], [230, 540], [276, 480], [292, 360], [312, 230], [292, 110], [236, 24], [192, 4]].map(function (p) { return [p[0], p[1] + 150]; }), k = 5 * Math.sin(t * 4);
  return G("translate(120 0)", Z.solid(S, "#8a5330", 3) + Z.solid(S.map(function (p) { return [198 + (p[0] - 198) * .84, 420 + (p[1] - 420) * .92]; }), "#d9b98c", 2) + Z.footTop(198, 460, .98, { squeeze: sq, wig: wig(t, .5) }) + G("", Z.arrow([50 - k, 250], [94 - k, 270], RED, 16) + Z.arrow([362 + k, 250], [316 + k, 272], RED, 16), sq)); }
function nail(t) { return Z.lens(320, 380, 230, Z.toe([320, 640], [320, 365], 142, 130, { hurt: 1, whole: 1 }) + Z.blob(420, 380, 70, 90, "bshot", .45 + .35 * Math.sin(t * 5))); }
function sizeUp(t) { return Z.footSide(330, 330, .74, { baby: 1, toe: 3 * Math.sin(t * 2.4) }) + Z.ruler(110, 338, 440, 12) + Z.shoeSide(326, 716, .98, {}); }
function soles(u, t) { return [[130, .62, "النهارده", BLUE], [310, .74, "بعد 6 شهور", GOLD], [510, .88, "بعد سنة", RED]].map(function (p, i) { var k = at(u, .1 + i * .55, .5); return popAt(p[0], 560, k, Z.footTop(p[0], 560 - 196 * p[1], p[1], { sole: 1, wig: wig(t + i, .3) }) + chip(p[2], p[0], 612, p[3], 1, 21)); }).join("") + Z.line([[30, 562], [610, 562]], INK, 2.4) + (u > 1.6 ? sweep(60, 60, 540, 150, at(u, 1.6, .7), "r", Z.arrow([80, 180], [560, 96], ORANGE, 16)) : ""); }
function outgrow(t, k) { return Z.shoeSide(320, 580, 1.38, { cut: 1, inside: Z.G("translate(" + f(190 + 14 * k) + " 172) scale(" + f(lerp(.6, .79, k)) + ")", Z.footSide(8, 0, 1, { baby: 1, squeeze: .8 * k, noShadow: 1 })) }); }
function crying(t) { var o = { x: 320, s: 2.3, age: "baby", outfit: KID, breath: Math.sin(t * 3), face: { eyes: .3, brows: "worried", mouth: "cry", tears: 1 }, head: { tilt: 3 * Math.sin(t * 2.2) }, arms: [{ rel: [-30 + 3 * Math.sin(t * 6), 62] }, { rel: [30 - 3 * Math.sin(t * 6), 62] }] }; o.y = PERSON.frontHipY(o, 690); var b = PERSON.front(o);
  return Z.shadow(320, 716, 190, 18) + thin(b.svg, .62) + b.joints.ankle.map(function (p, i) { var x = p[0] + (i ? 24 : -24); return Z.shoeSide(x, p[1] + 48, .34, { dir: i ? 1 : -1, noShadow: 1 }) + Z.blob(x, p[1] + 14, 80, 60, "bshot", .5 + .3 * Math.sin(t * 5)); }).join(""); }
function walking(t, x, face, shoes) { var m = MOCAP.pose("babySteps", t % 2.6, ["open", "open"]), o = Object.assign({}, m, { x: x, s: 2.3, age: "baby", outfit: KID, face: face || { mouth: "smile", brows: "raised" } }); o.y = PERSON.frontHipY(o, 716); var b = PERSON.front(o);
  return Z.shadow(x, 716, 170, 18) + thin(b.svg, .62) + (shoes ? b.joints.ankle.map(function (p, i) { return Z.shoeSide(p[0] + (i ? 20 : -20), p[1] + 46, .32, { dir: i ? 1 : -1, noShadow: 1 }); }).join("") : ""); }
function grip(t, mus) { var c = 5 + 6 * Math.sin(t * 3); return Z.rect(-60, 442, 760, 70, "url(#bswood)", 0, 2) + Z.footSide(320, 442, 1.05, { baby: 1, age: .1, cut: 1, muscle: mus, toe: c }); }
function pathDots(p, t, on) { var o = Z.line(p, INK, 9) + Z.line(p, on ? "#f2c84a" : "#b5b0a4", 6); if (on) for (var i = 0; i < 6; i++) { var u = (t * .4 + i / 6) % 1 * (p.length - 1), k = Math.min(p.length - 2, Math.floor(u)), r = u - k; o += '<circle cx="' + f(lerp(p[k][0], p[k + 1][0], r)) + '" cy="' + f(lerp(p[k][1], p[k + 1][1], r)) + '" r="9" fill="#fff3b8" stroke="#c98a12" stroke-width="2"/>'; } return o; }
function nerves(t, k) { return Z.footTop(190, 500, 1.12, { sole: 1, nerves: 1 }) + (k > 0 ? G("", pathDots([[230, 640], [380, 690], [520, 560], [548, 400], [506, 300]], t, 1), k) + popAt(460, 200, k, Z.brain(460, 200, 1.35 + .02 * Math.sin(t * 4))) : ""); }
function muted(t) { return Z.shoeSide(270, 610, 1.18, { stiff: 1, cut: 1, inside: Z.G("translate(200 172) scale(.68)", Z.footSide(0, 0, 1, { baby: 1, noShadow: 1 })) }) + pathDots([[470, 600], [560, 520], [560, 400], [500, 300]], t, 0) + dim(1, Z.brain(450, 200, 1.3)); }
function shirt(t) { var g = Z.rect(-60, -60, 760, 906, "#dfe8ee"), i; for (i = -2; i < 24; i++) g += Z.rect(i * 30, -60, 9, 906, "#a9c3d6"); g += Z.rect(-60, -60, 760, 906, "url(#bsfab)");
  g += '<path d="M0 -60 H640 V120 Q520 60 420 180 L330 60 L240 180 Q140 60 0 120 Z" fill="#cfdde6" stroke="#2a2016" stroke-width="2.4"/><path d="M330 60 L240 180 L150 40 Z M330 60 L420 180 L500 40 Z" fill="#eef4f7" stroke="#2a2016" stroke-width="2.4"/>' + Z.rect(292, 100, 76, 760, "#e8f0f4", 0, 2.2) + Z.line([[300, 110], [300, 850]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"') + Z.line([[360, 110], [360, 850]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"');
  [170, 330, 700].forEach(function (y) { g += Z.rect(327, y - 20, 6, 40, "#6d8494", 3) + '<circle cx="332" cy="' + (y + 3) + '" r="17" fill="#2a2016" opacity=".25"/><circle cx="330" cy="' + y + '" r="16" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/><circle cx="330" cy="' + y + '" r="11" fill="none" stroke="#b9ae98" stroke-width="2"/>' + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(function (p) { return '<circle cx="' + (330 + p[0]) + '" cy="' + (y + p[1]) + '" r="1.9" fill="#2a2016"/>'; }).join(""); }); return g; }
function gloves(t) { var w = 7 * Math.sin(t * 5), v = 5 * Math.sin(t * 3.3); return shirt(t) + Z.rect(327, 490, 6, 44, "#6d8494", 3) + '<g transform="translate(' + f(322 + w) + ' ' + f(512 + v) + ') rotate(' + f(20 + w * 2) + ')"><ellipse rx="10" ry="17" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/></g>' + Z.glove(306 + w, 512 + v, .95, 1) + Z.glove(362 - w * .6, 520 + v * .6, .95, -1); }
function chart(a, b, n) { var h1 = 2.8 * 48 * a, h2 = 8.6 * 48 * b;
  return '<g data-flat="1">' + chip("نسبة الفلات فوت", 320, 70, DARK) + Z.line([[70, 600], [570, 600]], INK, 3) + (h1 > 1 ? Z.rect(130, 600 - h1, 130, h1, TEAL, 0, 2.4) + N((2.8 * a).toFixed(1) + "%", 195, 585 - h1, 42, "#2f6355") : "") + (h2 > 1 ? Z.rect(380, 600 - h2, 130, h2, RED, 0, 2.4) + N((8.6 * b).toFixed(1) + "%", 445, 585 - h2, 42, RED) : "") + '</g>' +
    G("", Z.footTop(195, 676, .24, {}) + chip("حافيين", 195, 762, TEAL, 1, 21), a) + G("", Z.shoeSide(445, 706, .4, {}) + chip("بجزم", 445, 762, RED, 1, 21), b); }
function snow(t) { var s = ""; for (var i = 0; i < 22; i++) { var y = (hash(i) * 860 + t * (50 + 40 * hash(i + 50))) % 860 - 40, x = hash(i + 9) * 640 + 12 * Math.sin(t * 1.5 + i), r = 5 + 6 * hash(i + 30), a = ""; for (var j = 0; j < 3; j++) { var g = j * Math.PI / 3 + t * .4 + i; a += 'M' + f(x - r * Math.cos(g)) + ' ' + f(y - r * Math.sin(g)) + ' L' + f(x + r * Math.cos(g)) + ' ' + f(y + r * Math.sin(g)) + ' '; } s += '<path d="' + a + '" stroke="#5f93b8" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; } return s; }
function coldFoot(t) { return Z.footSide(310 + 2 * Math.sin(t * 30), 500, .95, { baby: 1, toe: 6 + 3 * Math.sin(t * 6) }) + snow(t); }
function sock(t) { return G('translate(320 480) rotate(' + f(1.2 * Math.sin(t * 1.8)) + ') translate(-320 -480)', Z.sock(320, 480, 1.36)); }
// a street: a rendered wall, the kerb and paving slabs in perspective with cracks and grit
function street() { var s = Z.rect(-60, -60, 760, 560, "#d8cbb2") + Z.rect(-60, -60, 760, 560, "url(#bsfab)"), i, j; s += Z.rect(-60, 430, 760, 70, "#a89a84", 0, 2.4) + Z.rect(-60, 430, 760, 12, "#c4b79f", 0, 1.4);
  s += Z.rect(60, 60, 190, 230, "#7a5233", 4, 2.6) + Z.rect(76, 76, 158, 198, "#9fc0d0", 0, 2) + Z.line([[155, 76], [155, 274]], "#7a5233", 8) + Z.line([[76, 170], [234, 170]], "#7a5233", 8) + '<path d="M84 160 L140 84 M168 262 L222 186" stroke="#fff" stroke-width="7" opacity=".45"/>' + Z.rect(46, 288, 218, 20, "#c9b997", 2, 2.2);
  s += Z.rect(-60, 500, 760, 360, "#bdb3a2", 0, 2.4); [500, 560, 640, 740].forEach(function (y, r) { s += Z.line([[-60, y], [700, y]], "#6e6555", 2.4) + Z.line([[-60, y + 3], [700, y + 3]], "#e0d8c8", 1.6); }); for (i = -5; i <= 5; i++) s += Z.line([[320 + i * 90, 500], [320 + i * 190, 860]], "#6e6555", 2.4);
  for (i = 0; i < 90; i++) { var y = 508 + hash(i) * 280; s += '<ellipse cx="' + f(hash(i + 100) * 640) + '" cy="' + f(y) + '" rx="' + f(1 + 2 * hash(i + 7)) + '" ry="1" fill="#5d5546" opacity=".45"/>'; }
  return s + '<path d="M90 590 L130 604 L122 622 L170 634 M500 660 L540 672 L560 700" stroke="#5d5546" stroke-width="1.8" fill="none"/>'; }
function bendy(t, k) { return Z.shoeSide(265, 450, 1.2, { bend: k, noShadow: 1 }) + PERSON.handTap([422, 314 + 30 * (1 - k)], -2.9, 1, { sleeve: "#4f6f8c" }); }
function gap(t, k) { return Z.shoeSide(310, 560, 1.42, { cut: 1, inside: Z.G("translate(190 174) scale(.62)", Z.footSide(0, 0, 1, { baby: 1, noShadow: 1, toe: 3 * Math.sin(t * 2.6) })) }) + (k > 0 ? G("", Z.line([[510, 340], [510, 490]], ORANGE, 3) + Z.line([[580, 340], [580, 510]], ORANGE, 3) + Z.line([[514, 356], [576, 356]], ORANGE, 4), k) : ""); }
function three(n, u, t) { var L = [[170, 200, 130, Z.footSide(165, 270, .4, { baby: 1, toe: 6 * Math.sin(t * 3) }), "البيت: حافي", GREEN], [470, 200, 130, Z.sock(470, 262, .56), "البرد: شراب", BLUE], [320, 540, 140, Z.shoeSide(320, 600, .58, {}), "الشارع بس: جزمة", ORANGE]], s = "";
  for (var i = 0; i < n; i++) { var p = L[i], k = i === n - 1 ? at(u, 0, .45) : 1; s += popAt(p[0], p[1], k, Z.lens(p[0], p[1], p[2], p[3]) + chip(p[4], p[0], p[1] + p[2] + 34, p[5], 1, 22)); } return s; }
function babyFlat(t) { return Z.footSide(300, 500, 1.05, { baby: 1, age: 0, cut: 1, toe: 3 * Math.sin(t * 2.4) }); }
function arching(k) { return Z.footSide(300, 440, 1.05, { baby: lerp(1, .1, k), age: .6 * k, cut: 1, arch: 1.05 * k }) + Z.print(320, 690, .5, k); }

// 4 · how can one tiny shoe do all that?
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shoes(t) + q(530, 200, at(u, .5, .4), 170); }, { tr: "fade" });
// 5 · at birth much of the foot is soft cartilage, like the ear
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.footSide(310, 440, 1, { baby: 1, toe: 4 * Math.sin(t * 3) }); }, { tr: "fade" });
shot([5, 1], fly(W, [320, 370, 1.14], 1.8), function (u, d, t) { var k = at(u, 0, .8); return pp() + Z.footSide(310, 440, 1, { baby: 1, toe: 3 + 3 * Math.sin(t * 2.4) }) + sweep(-40, -40, 720, 520, k, "r", cart(t)); });
shot([5, 2], still(320, 370, 1.14), function (u, d, t) { return pp() + cart(t) + label(300, 316, 400, 130, "غضروف طري", CART, at(u, .05, .5), 26); });
shot([5, 3], fly([320, 370, 1.14], W, 1.2), function (u, d, t) { return pp() + cart(t) + label(300, 316, 400, 130, "غضروف طري", CART, 1, 26) + popAt(440, 616, at(u, .3, .5), Z.lens(440, 616, 128, Z.ear(440, 618, .95 + .01 * Math.sin(t * 5)))) + chip("نفس الطراوة", 180, 640, CART, at(u, .5, .4)); });
// 6 · it turns to bone bit by bit, until about eighteen
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, d - .1) * .6; return pp() + Z.footSide(320, 470, lerp(.8, .95, k), { baby: 1 - k, age: k, cut: 1 }) + N(String(Math.round(18 * k)), 320, 640, 90, ORANGE) + T("سنة", 320, 690, 30, INK, 800); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .6 + .4 * at(u, 0, .9); return pp() + Z.footSide(320, 470, lerp(.8, .95, k), { baby: 1 - k, age: k, cut: 1 }) + N(String(Math.round(18 * k)), 320, 640, 90, ORANGE) + T("سنة", 320, 690, 30, INK, 800) + chip("عضم كامل", 320, 745, GOLD, at(u, .9, .3), 22); });
// 7 · a tight or stiff shoe keeps pressing
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pressShoe(t, .3 * at(u, .3, .8), 0); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pressShoe(t, .3 + .7 * at(u, .1, .8), at(u, 0, .3)) + chip("ضغط من كل ناحية", 440, 150, RED, at(u, .4, .3)); });
// 8 · toes squeezed, cannot spread, the nail pushed into the skin
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shoeTop(t, at(u, .2, .8)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 290, 1.6], 1.4), function (u, d, t) { return pp() + shoeTop(t, 1); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nail(t) + label(405, 350, 425, 90, "داخل في اللحم", RED, at(u, .2, .5), 26); }, { tr: "in" });
// 9 · link in bio, 10 · back, and «his size?»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { var o = t >= LN[10].start; return pp() + LINKHOOK.frame(nail(t), o ? t - LN[10].start : u * 1.4, { phase: o ? "out" : "in", sleeve: "#4f6f8c" }); });   // one shot for both lines: no doubled phone in a crossfade
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizeUp(t) + draw("M150 392 V412 H508 V392", at(u, .2, .6), ORANGE, 4) + chip("مقاسه بالظبط؟", 326, 418, ORANGE, at(u, .6, .3), 22); }, { tr: "fade" });
// 11 · two sizes a year: today's right shoe squeezes in a few months
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + soles(u, t); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + outgrow(t, 0) + chip("النهارده", 320, 700, GREEN, at(u, .2, .3)); }, { tr: "fade" });
shot([11, 2], fly(W, [390, 460, 1.25], 1.6), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + outgrow(t, k) + chip(k < .5 ? "النهارده" : "بعد كام شهر", 320, 700, k < .5 ? GREEN : RED, 1) + Z.blob(560, 520, 100, 80, "bshot", .8 * k * (.7 + .3 * Math.sin(t * 6))); });
// 12 · he cannot say it hurts
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crying(t) + q(110, 190, at(u, .5, .4), 110); }, { tr: "fade" });
// 13 · learning to walk, doesn't he need a shoe?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 290); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 290) + popAt(536, 680, at(u, 0, .4), Z.shoeSide(536, 716, .42, { stiff: 1 })) + q(546, 570, at(u, .3, .4), 100); });
// 14 · no! barefoot his toes grip and his muscles grow
shot(14, fly(W, [290, 620, 1.9], 1.5), function (u, d, t) { return pp() + walking(t, 290) + G("", Z.shoeSide(536, 716, .42, { stiff: 1 }), 1 - at(u, .2, .5)) + cross(536, 660, 1.6, at(u, 0, .4) * (1 - at(u, .9, .4))); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grip(t, 0) + label(560, 430, 440, 590, "صوابع ماسكة", GREEN, at(u, .2, .5), 26); }, { tr: "fade" });
shot([14, 2], fly(W, [325, 410, 1.12], 1.5), function (u, d, t) { return pp() + grip(t, at(u, 0, .4)) + label(330, 412, 280, 570, "عضلات بتشتغل", "#a4392f", at(u, .3, .5), 26); });
// 15 · the skin feels the floor, tells the brain, he learns to balance
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerves(t, 0) + label(200, 560, 400, 620, "نهايات أعصاب", GOLD, at(u, .4, .5), 26); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerves(t, at(u, 0, .5)) + chip("المخ", 460, 60, "#a4544c", at(u, .3, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 320) + check(540, 200, 1.7, at(u, .3, .5), GREEN); }, { tr: "fade" });
// 16 · a stiff shoe mutes it all, like buttoning a shirt with thick gloves
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + muted(t) + cross(560, 460, 1.3, at(u, .5, .5)) + q(450, 90, at(u, .9, .4), 80); }, { tr: "fade" });
shot([16, 1], still(320, 500, 1.35), function (u, d, t) { return pp() + gloves(t); }, { tr: "fade" });
shot([16, 2], fly([320, 500, 1.35], [320, 430, 1.05], 1.5), function (u, d, t) { return pp() + gloves(t); });
// 17 · and the flat feet?
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(t, at(u, 0, .6)) + q(320, 620, at(u, .1, .3), 190); }, { tr: "fade" });
// 18 · 2300 children: about three times more with shoes (an association; Rao & Joseph 1992)
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1); return pp() + bigNum(count(2300, k), "طفل", 320, 330, at(u, 0, .3), ORANGE, 130) + [0, 1, 2, 3, 4].map(function (i) { return Z.footTop(110 + i * 105, 600, .3, { wig: wig(t + i, .5) }); }).join(""); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chart(at(u, .1, .5), at(u, .5, 1)); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chart(1, 1) + chip("حوالي 3 مرات", 190, 250, ORANGE, at(u, .2, .4), 30) + draw("M270 290 Q330 330 372 300", at(u, .5, .5), ORANGE, 5); });
// 19 · if it is cold: loose cotton socks with a non-slip sole
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coldFoot(t); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sock(t) + label(220, 200, 430, 130, "قطن وواسع", TEAL, at(u, .2, .5), 26); }, { tr: "fade" });
shot([19, 2], fly(W, [325, 420, 1.14], 1.4), function (u, d, t) { return pp() + sock(t) + label(330, 474, 370, 600, "نقط بتمنع الزحلقة", ORANGE, at(u, .3, .5), 24); });
// 20 · outside: a shoe, soft sole, a finger's width
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return Z.DEFS + street() + walking(t, 320, { mouth: "o", brows: "raised" }); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return Z.DEFS + street() + walking(t, 320, { mouth: "smile", brows: "raised" }, 1); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bendy(t, .85 * at(u, .3, .8)) + chip("نعل طري", 320, 570, GREEN, at(u, 1, .3), 28); }, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gap(t, at(u, .5, .5)); }, { tr: "fade" });
shot([20, 4], fly(W, [500, 440, 1.6], 1.2), function (u, d, t) { return pp() + gap(t, 1) + chip("عرض صباع", 530, 305, ORANGE, at(u, .1, .3), 20); });
// 21 · bottom line
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 320); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(1, u, t); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(2, u, t); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(3, u, t); });
// 22 · nearly all babies are flat-footed; the arch shows at about six
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + [[170, .7], [320, .86], [480, .7]].map(function (p, i) { return Z.footTop(p[0], 430, p[1], { sole: 1, wig: wig(t * 1.3 + i * 1.4, .7) }); }).join(""); }, { tr: "fade" });
shot([22, 1], fly(W, [315, 440, 1.1], 1.6), function (u, d, t) { return pp() + babyFlat(t) + label(300, 482, 420, 620, "مخدة دهن", GOLD, at(u, .4, .5), 26); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + arching(at(u, .1, d)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + arching(1) + label(290, 405, 440, 560, "القوس", GREEN, at(u, 0, .4), 28) + chip("6 سنين", 120, 640, ORANGE, at(u, .3, .3), 28); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="' + PAPER + '"/>', u = t - LN[Math.max(0, Math.min(2, li))].start;
  function hk(k) { var z = lerp(.95, 1.9, k); return G('translate(304 330) scale(' + z.toFixed(4) + ') translate(' + f(-lerp(320, 330, k)) + ' ' + f(-lerp(436, 560, k)) + ')', hookScene(t)); }
  if (li <= 0) s += hk(0);
  else if (li === 1) { var x = at(u, .95, .4); s += (x < 1 ? hk(at(u, 0, 1.1)) : "") + (x > 0 ? G("", '<rect width="608" height="660" fill="' + PAPER + '"/>' + G('translate(4 -10) scale(.9)', crooked(t) + label(330, 214, 400, 60, "صوابع معووجة", BRN, at(u, 1.2, .4), 28) + label(254, 196, 190, 110, "ضفر غارز", RED, at(u, 2.1, .4), 28)), x) : ""); }
  else s += G('translate(12 -20) scale(.9)', flat(t, at(u, .1, .7)) + label(330, 362, 480, 440, "القوس نازل", RED, at(u, .5, .4), 26) + prints(at(u, .3, .6)));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.shoeSide(100, 140, .38, {}); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + clipBox("ou", 0, 280, Z.footSide(110, 230, .42, { baby: 1, toe: 5 * Math.sin(t * 3) })) + Z.sock(315, 225, .46) + Z.shoeSide(500, 232, .46, {}) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 440, 60, ease(u / .3 - 1));
};
