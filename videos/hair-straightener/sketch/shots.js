// ── «مكواة الشعر بتعمل إيه في شعرك؟» — shots. Drawings in draw.js (HS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit (the woman posed from a real photo of a woman straightening her hair). Camera: the
// «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out.
// The life is in the drawing: plates glow, steam curls up, water molecules jiggle, bubbles grow, she breathes.
var Z = HS, C = Z.C, LNID = 0;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function br(t) { return .5 + .5 * Math.sin(t * 1.6); }
function woman(o, iron) { o = o || {}; var r = PERSON.front(Object.assign({ x: 320, y: 880, s: 2.8, outfit: { base: "womanCasual", hairStyle: o.hs || "straight" }, legs: "stand",
  arms: [{ to: [222, 560], bend: -1, hand: "fist" }, { to: [425, 880], bend: 1, hand: "relaxed" }], face: { mouth: "smile", look: [-.35, .1] }, head: { tilt: 3 } }, o));
  return r.svg + (iron === false ? "" : rotI(Z.flatIron(222, 640, .38, { glow: 1, steam: o.steam }), -90, 222, 640)); }
function rotI(svg, a, x, y) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + svg + '</g>'; }
function lens(cx, cy, r, inner, fromX, fromY) { var id = "lns" + (++LNID); return (fromX != null ? Z.line([[fromX, fromY], [cx, cy]], "#2a2016", 1.6) : "") + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function boom(txt, x, y, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + (sz || 54) + 'px \'Noto Sans Arabic\';fill:' + (col || "#bd552f") + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:8px">' + txt + '</text>'; }

function grip(c, ax, S, n) {   // four fingers wrapped over a handle seen from the back of the hand: rounded segments across the axis, the
  // knuckle row, nails tucked under, the thumb along the far side (as in the photo's grip on the iron)
  var ca = Math.cos(ax), sa = Math.sin(ax), out = "", W = 6.2 * S, L = 15 * S, P = function (u, v) { return [c[0] + u * ca - v * sa, c[1] + u * sa + v * ca]; };
  var back = [P(-14 * S, -12 * S), P(14 * S, -12 * S), P(16 * S, 2 * S), P(-16 * S, 2 * S)];
  out += Z.solid(back, "#eec1a3", 2);
  for (var i = 0; i < 4; i++) { var u = (-1.5 + i) * W * 1.05, len = L * [.92, 1, .97, .82][i], seg = [P(u, -4 * S), P(u + .4 * S, len * .5), P(u - .3 * S, len)];
    out += Z.line(seg, "#2a2016", W + 2.6) + Z.line(seg, "#eec1a3", W) + Z.line([P(u - W * .25, len * .25), P(u - W * .25, len * .8)], "#fff", 1.4, ' opacity=".35"') +
      Z.line([P(u - W * .35, len * .55), P(u + W * .35, len * .55)], "#c48a6f", 1.2) + '<ellipse cx="' + P(u, len)[0].toFixed(1) + '" cy="' + P(u, len)[1].toFixed(1) + '" rx="' + (W * .38).toFixed(1) + '" ry="' + (W * .3).toFixed(1) + '" fill="#f3d2c4" stroke="#2a2016" stroke-width="1.1"/>'; }
  for (i = 0; i < 4; i++) { var k = P((-1.5 + i) * W * 1.05, -6 * S); out += '<circle cx="' + k[0].toFixed(1) + '" cy="' + k[1].toFixed(1) + '" r="' + (1.6 * S * .5).toFixed(1) + '" fill="#d39c7e" opacity=".7"/>'; }
  return out; }
function ironing(o) {
  o = o || {}; var S = 2.8, HX = 320, HY = 415, U = function (x, y) { return [HX + x * S, HY + y * S]; };
  var r = PERSON.front(Object.assign({ x: 320, y: 880, s: S, outfit: { base: "womanCasual", hairStyle: "straight" }, legs: "stand",
    arms: [{ to: [169, 591], bend: -1, hand: "fist" }, { to: [405, 605], bend: -1, hand: "fist" }],
    face: { mouth: "smile", look: [-.6, .15] }, head: { tilt: 4, turn: -.15 } }, o.p || {}));
  var J = r.joints, out = r.svg;
  // the iron: the handle in her right hand, slanting up and across so the plates clamp the lock beside her face
  var hw = J.wr[1], ha = Math.atan2(hw[1] - J.el[1][1], hw[0] - J.el[1][0]), hc = [hw[0] + Math.cos(ha) * 11 * S, hw[1] + Math.sin(ha) * 11 * S];
  var A = o.A || 26, hs = o.hs || .4, grp = 175 * hs, cx = hc[0] - Math.cos(A / 57.3) * grp, cy = hc[1] - Math.sin(A / 57.3) * grp;
  // the lock of hair: pulled out from the hair beside her jaw, through the iron's plates (clamped near the tip), down into
  // her left hand and falling a little below it — a band of fine strands, tapering at the end
  var hl = J.wr[0], la = Math.atan2(hl[1] - J.el[0][1], hl[0] - J.el[0][0]), hlc = [hl[0] + Math.cos(la) * 12 * S, hl[1] + Math.sin(la) * 12 * S];
  var tip = [cx - Math.cos(A / 57.3) * 230 * hs, cy - Math.sin(A / 57.3) * 230 * hs], lk = "";
  for (var i = 0; i < 9; i++) { var dx = (i - 4) * 1.6, ln = [[U(-31, 16)[0] + dx, U(-31, 16)[1]], [tip[0] + dx * .6, tip[1] + 6], [hlc[0] + dx * .5, hlc[1] - 6], [hlc[0] + dx * .9 - 2, hlc[1] + 60 + (i % 3) * 10]];
    lk += Z.line(ln, i % 3 ? "#3b2519" : "#7a5238", i % 3 ? 2.6 : 1.4); }
  out += Z.line([U(-31, 16), [tip[0], tip[1] + 6], [hlc[0], hlc[1] - 6], [hlc[0] - 2, hlc[1] + 56]], "#2a2016", 16) + Z.line([U(-31, 16), [tip[0], tip[1] + 6], [hlc[0], hlc[1] - 6], [hlc[0] - 2, hlc[1] + 56]], "#3b2519", 12) + lk;
  out += '<g transform="rotate(' + A + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')">' + Z.flatIron(cx, cy, hs, { glow: 1, steam: o.steam }) + '</g>';
  out += grip([hlc[0], hlc[1] - 8], -Math.PI / 2 + .25, S * .68);
  out += grip(hc, A / 57.3 + Math.PI / 2, S * .62);
  return '<g transform="translate(320 120) scale(' + (o.zoom || 1.3) + ') translate(-320 -340)">' + out + '</g>';
}
// the tress with the iron gliding down it: above the plates ironed straight, below still wavy
function glide(t, k, o) { o = o || {}; var y = lerp(o.y0 || 120, o.y1 || 560, k);
  return Z.tress(320, -20, 1.15, { cut: y + 20, frizz: 1, wet: o.wet }) + Z.flatIron(330, y, .72, { glow: 1, steam: 1 }); }
// a hair cut open, as a panel
function shaft(o, y, s) { return Z.hairCut(320, y || 393, s || 1.0, o); }

// 4 · part two: the lash curler, then the iron
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lens(320, 330, 230, Z.eyeFront(320, 360, 1.05, { curl: 1 }) + Z.curlerFront(320, 310, 1.05, { k: .55 + .25 * Math.sin(t * 2) })) + chip("الجزء 1: المكبس", 320, 640, MUTE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flatIron(320, 380, .9 * pop(at(u, 0, .5)) + .001, { glow: 1, steam: 1 }) + chip("الجزء 2: المكواة", 320, 600, ORANGE, at(u, .3, .3), 28); });
// 5 · keratin: the hair cut open, then the twisted rope inside
shot(5, still(300, 330, 1.15), function (u, d, t) { return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 160, 110, "القشرة", OLIVE, at(u, .2, .5), 24) + label(395, 240, 420, 120, "الكيراتين", ORANGE, at(u, .6, .5), 24) + label(545, 290, 560, 420, "النخاع", MUTE, at(u, 1.0, .5), 22); });
shot([5, 2], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = lens(330, 590, 137, G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)));
  return pp() + Z.lashCut(290, 290, 1.1) + G("", rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k) + label(250, 620, 170, 720, "حبل مجدول", ORANGE, at(u, 1.4, .5), 22);
});
// 6 · the strands hold each other with tiny bonds (wavy hair: the bundle sits bent)
shot(6, still(320, 393, 1.0), function (u, d, t) { return pp() + Z.keratin(320, 400, 1.0, { bend: .85 }) + chip("شعرة مموّجة", 320, 110, MUTE, at(u, 0, .3)); }, { tr: "in" });
shot([6, 1], fly([320, 393, 1.0], [260, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.keratin(320, 400, 1.0, { bend: .85 }) + chip("شعرة مموّجة", 320, 110, MUTE, 1) + label(250, 343, 180, 560, "روابط صغيرة", BLUE, at(u, .6, .5), 24); });
// 7 · «طب المكواة بتعمل إيه؟» — the iron opens, the plates heat
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flatIron(320, 420, .9, { open: .8 * at(u, .1, .8), glow: at(u, .6, .6), temp: Math.round(lerp(60, 200, at(u, .4, 1.2))) }) + q(320, 230, at(u, .5, .3)); });
// 8 · heat opens the bonds → the hair straightens → it cools and the bonds lock straight
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glide(t, at(u, 0, d + .4) * .45); }, { tr: "fade" });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { bend: .85 * (1 - at(u, .5, d)), broken: .8 * at(u, 0, .6) }) + chip("سخونية", 320, 120, ORANGE, at(u, 0, .3)) + label(232, 380, 330, 640, "رابطة اتفكت", MUTE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .8 }) + chip("بتبرد", 320, 120, BLUE, at(u, 0, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .8, reform: at(u, .1, .8) }) + chip("تتقفل مفرودة", 320, 120, BLUE, 1) + label(300, 414, 470, 640, "رابطة جديدة", ORANGE, at(u, .7, .5), 24); });
// 9 · exactly like ironing a shirt
shot(9, camPath(W, [[.4, 1.8, [430, 260, 1.5]]]), function (u, d, t) { return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, at(u, 1.6, .5), 24); }, { tr: "fade" });
// 10 · humidity: water opens the bonds, the frizz comes back
shot(10, still(320, 393, 1), function (u, d, t) { var k = at(u, .2, 1.4); return pp() + Z.keratin(320, 393, 1.0, { broken: .55 + .3 * k, bend: .8 * k, water: 1 }) + chip("رطوبة", 320, 120, BLUE, at(u, 0, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = ""; for (var i = 0; i < 8; i++) { var p = (t * .35 + i / 8) % 1; s += G("", Z.drop(70 + (i * 73) % 500, 60 + p * 300, 7, "#8fbfdc"), p > .8 ? (1 - p) * 5 : 1); }
  return pp() + woman({ hs: "frizz", breath: br(t), face: { mouth: "frown", brows: "worried", look: [.3, -.4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) + s + chip("بيتكشكش", 500, 640, ORANGE, at(u, .3, .3));
});
// 11 · the link-in-bio hook over the blurred iron; 12 · back to the iron
function ironScene(t) { return Z.flatIron(320, 420, .9, { glow: 1, steam: 1 }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ironScene(t), u, { phase: "in", sleeve: "#e9d6c3" }); }, { tr: "fade" });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ironScene(t), u, { phase: "out", sleeve: "#e9d6c3" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironScene(t) + q(320, 220, at(u, .1, .3)); });
// 13 · there is water inside the hair, even dry
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1 }) + label(250, 300, 140, 170, "مية", BLUE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([13, 1], fly(W, [230, 380, 1.6], 1.8), function (u, d, t) { return pp() + shaft({ water: 1 }) + label(250, 300, 140, 170, "مية", BLUE, 1, 26) + chip("حتى وهي ناشفة", 230, 520, MUTE, at(u, 1.2, .3), 20); });
// 14 · the iron 180–200 degrees… water boils at 100
var TY = function (v) { return 480 + .78 * (230 - v * 2.24); };
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(250, 480, .78, { t: 30 }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var v = lerp(30, 200, at(u, 0, d)); return pp() + Z.thermo(250, 480, .78, { t: v }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }) + label(310, TY(190), 470, 140, "المكواة: 180–200", ORANGE, at(u, d - .6, .4), 22); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(250, 480, .78, { t: 200 }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }) + label(310, TY(190), 470, 140, "المكواة: 180–200", ORANGE, 1, 22) +
  '<circle cx="250" cy="' + f(TY(100)) + '" r="' + f(16 + 4 * Math.sin(t * 4)) + '" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + label(275, TY(100), 470, 470, "المية بتغلي: 100", BLUE, at(u, .2, .4), 22); });
// 15 · the water inside boils into steam, trapped inside
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .4 * at(u, 0, d) }) + chip("بتغلي", 320, 150, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .4 + .3 * at(u, 0, d) }) + Z.steamPuff(320, 240, t, 4, .7) + chip("بخار", 320, 150, BLUE, at(u, 0, .3)); });
shot([15, 2], fly(W, [380, 390, 1.6], 1.8), function (u, d, t) { return pp() + shaft({ water: 1, boil: .7 }) + label(420, 390, 480, 600, "محبوس", ORANGE, at(u, 1.2, .5), 24); });
// 16 · bubbles puff the hair up from inside, like a popcorn kernel
shot(16, fly([380, 390, 1.6], W, 1.8), function (u, d, t) { return pp() + shaft({ water: 1, boil: .7 + .3 * at(u, 0, d + .5) }) + label(420, 390, 520, 600, "فقاعات", ORANGE, at(u, .4, .5), 24); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1 }, 200, .62) + Z.kernel(320, 560, 1.0, { cut: 1, heat: 1 }) + label(292, 552, 150, 700, "نقطة مية", BLUE, at(u, .3, .4), 22); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1 }, 200, .62) + Z.kernel(320, 560, 1.0, { pop: at(u, .3, .5) }) + boom("طَقّ!", 470, 420, 56 * pop(at(u, .5, .3)) + .1); });
// 17 · full of holes like a sponge… it snaps at the slightest pull
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hairEnd(320, 380, 1.05, { holes: at(u, .2, d) }) + chip("تحت الميكروسكوب", 320, 690, MUTE, at(u, 0, .3)); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 380, 1.4], 1.8), function (u, d, t) { return pp() + Z.hairEnd(320, 380, 1.05, { holes: 1 }) + label(380, 330, 520, 120, "زي الإسفنجة", OLIVE, at(u, .8, .5), 24); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, snap: at(u, .4, .6) }) + boom("طَق!", 330, 200, 60 * pop(at(u, .6, .3)) + .1); }, { tr: "fade" });
// 18 · much worse when the hair is still wet
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tress(320, -20, 1.1, { wet: 1, cut: -1 }) + chip("شعر مبلول", 150, 640, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { var k = at(u, 0, .6); return pp() + Z.tress(320, -20, 1.1, { wet: 1, cut: -1 }) + Z.flatIron(330, lerp(-120, 380, k), .72, { glow: 1, steam: 1 }) + Z.steamPuff(250, 330, t, 5, 1.2 * at(u, .5, .4)) + Z.steamPuff(400, 330, t + 1, 5, 1.2 * at(u, .5, .4)); });
// 19 · the scales crack: dull and frizzy
shot(19, still(300, 400, 1.15), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([19, 1], still(300, 400, 1.15), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .75 * at(u, .1, d) }) + chip("بتتشرخ", 300, 560, ORANGE, at(u, .3, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman({ hs: "damaged", breath: br(t), face: { mouth: "o", brows: "worried", look: [-.5, .4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false); }, { tr: "fade" });
// 20 · the myth: the sizzle is water boiling inside your hair
function sizzle(t, k) { return Z.tress(320, -20, 1.0, { wet: 1, cut: -1 }) + Z.flatIron(330, 380, .85, { glow: 1, steam: 1 }) + Z.steamPuff(200, 330, t, 6, 1.4) + Z.steamPuff(380, 330, t + 2.1, 6, 1.4); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74 * pop(at(u, .05, .3)) + .1); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74) + chip("شغالة كويس؟", 320, 640, MUTE, at(u, .1, .3), 26); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74) + cross(320, 640, 1.4, at(u, 0, .4)); });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .75 + .1 * Math.sin(t * 3) }) + Z.steamPuff(320, 240, t, 4, .8) + chip("المية بتغلي جوه شعرك", 320, 600, ORANGE, at(u, .1, .3), 24); }, { tr: "in" });
// 21 · «طب الشعر المحروق ده يتصلح؟»
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + q(320, 230, at(u, .2, .3)); }, { tr: "fade" });
// 22 · no… hair is dead, it can't repair itself: cut that part off
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + cross(320, 393, 1.6, at(u, 0, .4)); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + chip("الشعرة ميتة", 320, 620, MUTE, at(u, 0, .3), 26); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + chip("مبتصلحش نفسها", 320, 620, ORANGE, at(u, 0, .3), 26); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, .9), c = (u % .7) / .7;
  return pp() + Z.tress(250, -20, 1.0, { cut: 900 }) + G('translate(0 ' + f(k * 260) + ')', Z.tress(250, 470, .7, { dry: 1, ends: 1, frizz: 1, n: 30, L: 260 }), 1 - k) +
    Z.scissors(390, 470, .85, { open: k > 0 ? 0 : .35 * (c < .5 ? c * 2 : 2 - c * 2) }) + '<path d="M120 470 H560" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>' + label(300, 600, 470, 690, "الجزء المحروق", ORANGE, at(u, 0, .4) * (1 - k), 22); }, { tr: "fade" });
// 23 · bottom line: dry first, a heat protectant, the lowest heat that works
var TIPS = [["١ نشفي الأول", BLUE], ["٢ واقي حرارة", OLIVE], ["٣ أقل درجة", ORANGE]];
function tips(i, u) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 460, 150 + k * 90, TIPS[k][1], k === i ? at(u, 0, .3) : 1, 24); return s; }
function kit(t, o) { o = o || {}; return Z.spray(170, 440, .95, { spray: o.spray || 0 }) + Z.flatIron(440, 640, .45, { temp: o.temp || 200, glow: .6 }); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t, { spray: 1 }) + tips(1, u); });
shot([23, 3], fly(W, [400, 560, 1.5], 1.8), function (u, d, t) { return pp() + kit(t, { temp: Math.round(lerp(200, 150, at(u, .3, 1.2))) }) + tips(2, u); });
shot([23, 4], fly([400, 560, 1.5], W, 1.8), function (u, d, t) { return pp() + kit(t, { temp: 150 }) + tips(2, 5) + check(170, 140, 1.2, at(u, .2, .5), OLIVE); });
// 24 · the oddest: hair soaks up water up to a third of its weight
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(320, 420, 1.0, { wet: 0 }) + chip("ناشف", 320, 160, MUTE, at(u, 0, .3)); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var w = at(u, .2, 1.4); return pp() + Z.scale(320, 420, 1.0, { wet: w }) + chip(w > .5 ? "مبلول" : "ناشف", 320, 160, w > .5 ? BLUE : MUTE, 1) + chip("+⅓ من وزنها", 320, 640, ORANGE, at(u, 1.4, .3), 26); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .5 + .3 * at(u, 0, d) }) + chip("مية أكتر", 320, 150, BLUE, at(u, 0, .3)); }, { tr: "fade" });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .8 + .2 * at(u, 0, d) }) + chip("فقاعات أكتر", 320, 150, ORANGE, at(u, 0, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she irons her hair. line 1: the iron glides down a tress, smooth and shiny behind it. line 2: dry split ends
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -60) scale(.95)', ironing({ steam: 1, p: { breath: br(t) } }));
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', glide(t, .2 + .35 * ((t * .25) % 1)));
  else s += G('translate(-16 -40) scale(.95)', woman({ hs: "damaged", breath: br(t), face: { mouth: "o", brows: "worried", look: [-.5, .4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) +
    lens(500, 230, 130, Z.tress(500, 70, .85, { dry: 1, ends: 1, frizz: 1, cut: -1 })));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.flatIron(90, 150, .2, { glow: 1, steam: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratin(120, 150, .38, { broken: .55, reform: 1 }) + Z.hairCut(400, 140, .5, { water: 1, boil: .85 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 300, 60, ease(u / .3 - .5)) + callout("3", 460, 60, ease(u / .3 - 1)) + callout("4", 540, 230, ease(u / .3 - 1.5));
};
