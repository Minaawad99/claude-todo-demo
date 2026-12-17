// ── «البروتين بيعمل إيه في شعرك؟» — shots. Drawings in draw.js + draw2.js (KH.*, traced from real photos, ../refs/SOURCES.md).
// The locked «البروتين» look (videos/_templates/DRAWING.md). Camera: dead still on a drawing, then an eased ~1.8 s fly onto
// the part being talked about and back. Life: smoke curls, gas drifts, hair sways, drops fall, the iron shimmers.
var Z = KH, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", PINKL = "#b25a5f", BROWN = "#7a5233", GAS = "#6d6a64", GOLD = "#c9a24a", DARK = "#2a2016";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var W1 = { base: "woman", colors: { shirt: "#26262b", shirtD: "#141417", hair: "#3b2416", hairL: "#7a5238" } };
var W2 = { base: "womanCasual", colors: { shirt: "#2c2c31", shirtD: "#18181c", pants: "#2a2d36", pantsD: "#1c1e24", hair: "#5b3a24", hairL: "#9a6c48" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
// faces and people from the shared kit
function face(cx, cy, s, fc, of) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: of || W1, face: fc, breath: .4 }).svg; }
function tears(cx, cy, s) { var t = window.__t || 0, out = ""; [-1, 1].forEach(function (sd, i) { var ex = cx + sd * 11 * s, ey = cy + 4 * s, k = (t * .5 + i * .4) % 1;
  out += '<path d="M' + ex + ' ' + ey + ' q' + (sd * 4) + ' ' + (3 * s) + ' ' + (sd * 2) + ' ' + (6 * s + k * 40) + '" stroke="#bfe0f2" stroke-width="' + (1.4 * s) + '" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M' + (ex + sd * 2) + ' ' + (ey + 6 * s + k * 40) + ' c-6 10 -6 18 0 20 c6 -2 6 -10 0 -20 z" fill="#d8eefa" stroke="#4a6f8a" stroke-width="1.4"/>'; }); return out; }
// the glossy straight hair from behind (hook line 1, and the shine in line 17)
function glossy(sp) { var t = window.__t || 0, sw = 6 * Math.sin(t * 1.3);
  var head = [[220, 150], [232, 90], [272, 52], [320, 42], [368, 52], [408, 90], [420, 150], [412, 200], [370, 232], [320, 244], [270, 232], [228, 200]];
  var sh = [[60, 800], [90, 650], [200, 600], [440, 600], [550, 650], [580, 800]];
  return '<path d="' + Z.CR(sh, true) + '" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.2"/>' + Z.vol(sh, 'khs') +
    Z.lock([[262, 120], [222, 300], [196 + sw * .5, 560], [190 + sw, 820]], 110, 170, 150, { seed: 21, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[378, 120], [418, 300], [444 + sw * .5, 560], [450 + sw, 820]], 110, 170, 150, { seed: 22, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[320, 140], [320, 420], [320 + sw * .4, 830]], 200, 250, 260, { seed: 23, shine: [.12, .32], ragged: .02, sheen: .3 }) +
    Z.solid(head, "#3b2416", 2.2) + Z.clipTo(head, Z.lock([[320, 40], [320, 140], [320, 260]], 160, 240, 120, { seed: 24, shine: [.25, .6], ragged: 0, sheen: .4 })) +
    (sp ? [[170, 250], [470, 420], [200, 560], [420, 180]].map(function (p, i) { var k = .6 + .4 * Math.sin(t * 3 + i);
      return '<path d="M' + p[0] + ' ' + (p[1] - 18 * k) + ' L' + (p[0] + 5) + ' ' + (p[1] - 5) + ' L' + (p[0] + 18 * k) + ' ' + p[1] + ' L' + (p[0] + 5) + ' ' + (p[1] + 5) + ' L' + p[0] + ' ' + (p[1] + 18 * k) + ' L' + (p[0] - 5) + ' ' + (p[1] + 5) + ' L' + (p[0] - 18 * k) + ' ' + p[1] + ' L' + (p[0] - 5) + ' ' + (p[1] - 5) + ' Z" fill="#fff8e6" stroke="#c9a24a" stroke-width="1.2"/>'; }).join('') : "");
}
function smokeFace() { return face(320, 290, 5.2, { eyes: .3, brows: "worried", mouth: "frown", look: [0, .1] }) + tears(320, 290, 5.2) +
  Z.G('translate(20 740) rotate(-12)', Z.flatIron(0, 0, .9, { hot: 1 })) + Z.smoke([[60, 700], [130, 690], [500, 640], [560, 630]], 560, { n: 10, drift: 10, op: .55 }) + Z.smoke([[250, 660], [380, 650]], 170, { n: 4, drift: 0, op: .45 }); }
// the scalp section, the keratin chains, the iron on a lock
function scalp(o) { return Z.scalpCut(40, 60, 1, o || { dead: 1 }); }
function ironLock(temp) { return Z.lock([[320, -20], [320, 400], [320, 820]], 160, 200, 170, { seed: 5, shine: [.6, .8], ragged: .03, sheen: .3 }) +
  Z.G('translate(70 420) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1, temp: temp || "230°" })) + Z.smoke([[160, 370], [260, 360], [360, 360], [450, 370]], 360, { n: 10, drift: 20 }); }
function gasIron(n) { return Z.lock([[320, 500], [320, 650], [320, 820]], 160, 190, 140, { seed: 9, ragged: .03 }) + Z.G('translate(70 560) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1 })) + Z.gas(110, 90, 420, 400, n || 14, { s: .5 }); }
function twoWomen(u) {
  var cl = PERSON.front({ x: 210, y: 900, s: 2.1, outfit: W1, breath: .5, face: { eyes: .35, brows: "worried", mouth: "frown" }, head: { turn: .2 }, arms: [{ rel: [10, 140], hand: "relaxed" }, { rel: [-10, 140], hand: "relaxed" }] });
  var st = PERSON.front({ x: 470, y: 800, s: 1.9, outfit: W2, breath: .5, face: { eyes: .4, brows: "worried", mouth: "frown" }, head: { turn: -.5 }, arms: [{ to: [330, 470], hand: "fist" }, { rel: [0, 150], hand: "relaxed" }] });
  return { svg: st.svg + cl.svg + Z.G('translate(318 470) rotate(-70)', Z.flatIron(-40, 0, .42, { hot: 1 })) + Z.gas(150, 150, 380, 300, 12, { s: .34, haze: .75 }), h1: cl.joints.head, h2: st.joints.head };
}
function cream() { return Z.bowl(220, 560, 1) + Z.bottle(500, 470, .9); }

// 4 · the rule: the hair outside your head is dead, and no cream feeds it
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp(); }, { tr: "in" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp() + label(320, 380, 520, 430, "فروة الراس", PINKL, at(u, .1, .5), 24) + label(170, 520, 130, 720, "حيّة: البصيلة", RED, at(u, .5, .5), 24); });
shot([4, 2], fly(W, [330, 230, 1.6], 1.8), function (u, d, t) { return pp() + scalp() + label(330, 150, 470, 110, "ميّتة", GAS, at(u, 1.1, .5), 26); });
shot([4, 3], fly([330, 230, 1.6], W, 1.8), function (u, d, t) { return pp() + scalp() + label(330, 150, 470, 110, "ميّتة", GAS, 1, 26) + G('translate(470 560) scale(.55)', Z.bowl(0, 0, 1), at(u, .9, .4)) + cross(470, 540, 1.1, at(u, 1.3, .5)); });
// 5 · «طب الشعرة معمولة من إيه؟»
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(40, 330, 1, { L: 560, R: 30, wave: .06 }) + q(470, 640, at(u, .2, .3)); }, { tr: "fade" });
// 6 · chains of a protein called keratin, twisted like a rope
function hairIn() { return Z.lashCut(290, 230, 1.18); }
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hairIn() + label(150, 200, 130, 90, "القشور", OLIVE, at(u, .2, .5), 24); }, { tr: "fade" });
shot([6, 1], fly(W, [420, 260, 1.6], 1.8), function (u, d, t) { return pp() + hairIn() + label(150, 200, 130, 90, "القشور", OLIVE, 1, 24) + label(400, 230, 470, 90, "الكيراتين", ORANGE, at(u, 1.0, .5), 24); });
shot([6, 2], fly([420, 260, 1.6], W, 1.8), function (u, d, t) { return pp() + hairIn() + label(400, 230, 470, 90, "الكيراتين", ORANGE, 1, 24) + ring(320, 560, 170, Z.rope(320, 560, 1.4, 420), at(u, .6, .5), "r6") + G("", Z.line([[430, 260], [360, 400]], INK, 1.6), at(u, .6, .5)) + chip("زي الحبل", 320, 760, OLIVE, at(u, 1.2, .3)); });
// 7 · bonds hold the chains together… they decide straight or curly
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + label(232, 262, 130, 110, "رابطة قوية", "#9a7a1a", at(u, .3, .5), 22) + label(150, 302, 520, 110, "روابط ضعيفة", BLUE, at(u, .7, .5), 22); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + label(232, 262, 130, 110, "رابطة قوية", "#9a7a1a", 1, 22) + label(150, 302, 520, 110, "روابط ضعيفة", BLUE, 1, 22) + G("", Z.strand(60, 600, .5, { wave: 0, L: 480 }) + Z.strand(360, 600, .5, { wave: .9, L: 480 }), at(u, .2, .5)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + Z.strand(60, 600, .5, { wave: 0, L: 480 }) + Z.strand(360, 600, .5, { wave: .9, L: 480 }) + chip("ناعم", 180, 700, DARK, at(u, .1, .3)) + chip("كيرلي", 480, 700, DARK, at(u, .4, .3)); });
// 8 · outside the rope, small scales overlap like roof tiles
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cuticle(320, 330, .78); }, { tr: "fade" });
shot([8, 1], fly(W, [360, 320, 1.7], 1.8), function (u, d, t) { return pp() + Z.cuticle(320, 330, .78) + label(330, 330, 470, 210, "القشور", OLIVE, at(u, 1.0, .5), 24); });
shot([8, 2], fly([360, 320, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.cuticle(320, 200, .78) + ring(320, 560, 175, '<rect x="100" y="380" width="440" height="360" fill="#bfe0f2"/>' + Z.roof(120, 400, 1), at(u, .5, .5), "r8") + chip("قرميد السقف", 320, 760, ORANGE, at(u, 1.1, .3)); });
// 9 · «طب السشوار بيفرد الشعر إزاي؟»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .9, { wave: .7, L: 600, R: 24 }) + Z.blowDryer(330, 640, .72, -90, { air: 1 }) + q(520, 240, at(u, .3, .3)); }, { tr: "fade" });
// 10 · heat breaks the weak bonds… but with humidity they close again and it frizzes
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + Z.blowDryer(350, 600, .72, -90, { air: 1 }) + Z.strand(10, 640, .5, { wave: .7 * (1 - k) + .1, L: 520, R: 26 }) + ring(250, 230, 160, Z.keratin(250, 230, .8, { broken: .8 * k }), 1, "r10") + chip("الروابط الضعيفة اتفكّت", 250, 420, BLUE, at(u, 1.2, .3)); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var dr = [[120, 380], [260, 330], [430, 360], [540, 430], [90, 650], [330, 690], [520, 650]].map(function (p, i) { return Z.drop(p[0], p[1] + 10 * Math.sin(t * 2 + i), 11, "#8fc4e6"); }).join('');
  return pp() + Z.strand(40, 520, .95, { wave: .1 + .8 * at(u, .2, 1.2), L: 600, R: 20, frizz: .3 * at(u, .5, 1) }) + G("", dr, at(u, 0, .4)); }, { tr: "fade" });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var dr = [[120, 380], [260, 330], [430, 360], [540, 430], [90, 650], [330, 690], [520, 650]].map(function (p, i) { return Z.drop(p[0], p[1] + 10 * Math.sin(t * 2 + i), 11, "#8fc4e6"); }).join('');
  return pp() + Z.strand(40, 520, .95, { wave: .9, L: 600, R: 20, frizz: .3 }) + dr + ring(320, 180, 140, Z.keratin(320, 180, .7, { broken: .6 * (1 - at(u, .2, 1)), water: 1 }), 1, "r10b") + chip("رطوبة", 320, 350, BLUE, at(u, .1, .3)); });
// 11 · so the treatment must lock them in the new shape
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + Z.strand(60, 640, .5, { wave: .05, L: 520 }); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + Z.strand(60, 640, .5, { wave: .05, L: 520 }) + chip("لازم تتقفل", 320, 130, ORANGE, at(u, .1, .3)) + bang(500, 520, at(u, .4, .4)); });
// 12 · «طب بيقفلها إزاي؟ هنا بقى السر…»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + q(320, 690, at(u, .1, .3), 220); });
shot([12, 1], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + q(320, 690, 1, 220); });
// 13 · link in bio
function cliff() { return Z.keratin(320, 330, 1.1, { broken: .8 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); });
// 14 · back to keratin: most creams contain formaldehyde, or something that releases it when hot
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + label(490, 470, 420, 260, "كريم البروتين", BROWN, at(u, .3, .5), 22); }, { tr: "fade" });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + G('translate(' + f(Math.sin(t) * 6) + ' ' + f(Math.cos(t * .8) * 6) + ')', Z.molecule(250, 230, 2.2, -10), at(u, 0, .5)) + label(250, 230, 120, 90, "كربون", "#3d3f46", at(u, .4, .4), 22) + label(355, 230, 500, 100, "أكسجين", RED, at(u, .6, .4), 22) + chip("فورمالدهيد", 250, 380, RED, at(u, .8, .3)); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + Z.molecule(250, 230, 2.2, -10) + chip("فورمالدهيد", 250, 380, RED, 1) + G("", Z.gas(380, 220, 220, 220, 5, { s: .4 }), at(u, .2, .6)) + chip("لما تسخن", 500, 160, ORANGE, at(u, .5, .3)); });
// 15 · the iron heats the hair to 230 °C, so formaldehyde ties the chains while straight
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironLock(); }, { tr: "fade" });
shot([15, 1], fly(W, [480, 400, 1.8], 1.8), function (u, d, t) { return pp() + ironLock() + chip("230 درجة", 480, 300, RED, at(u, 1.0, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratinFix(320, 330, 1.1, { fix: at(u, .1, 1.6) }); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratinFix(320, 330, 1.1, { fix: 1 }) + label(320 - 200 * 1.1 + 12, 330 - 35 * 1.1, 150, 120, "غُرزة", ORANGE, at(u, .1, .5), 24) + chip("اتقفلت على الشكل المفرود", 320, 620, DARK, at(u, .4, .3)); });
// 16 · like stitches holding the fabric while it's ironed
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.fabric(60, 220, 1) + label(206, 371, 150, 640, "غرز", ORANGE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([16, 1], fly(W, [260, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.fabric(60, 220, 1) + label(206, 371, 150, 640, "غرز", ORANGE, 1, 24) + chip("مكويّة… والغرز ماسكاها", 300, 150, DARK, at(u, .6, .3)); });
// 17 · the keratin in the cream: only a coat over the scales, so hair shines
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coatCut(320, 360, .76); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coatCut(320, 360, .76) + label(320, 280, 460, 140, "طبقة كيراتين", GOLD, at(u, .1, .5), 24) + label(200, 400, 170, 620, "القشور زي ما هي", BROWN, at(u, .5, .5), 22); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glossy(1) + chip("بتلمع", 470, 120, GOLD, at(u, .2, .3)); }, { tr: "fade" });
// 18 · «طب والدخان؟»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironLock() + q(520, 680, at(u, .1, .3)); }, { tr: "fade" });
// 19 · heat sends it into the air… into your eyes, nose and chest, yours and your stylist's
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gasIron() + chip("غاز", 320, 70, GAS, at(u, .2, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + smokeFace() + chip("عين", 140, 300, BLUE, at(u, .1, .3)) + chip("مناخير", 500, 380, BLUE, at(u, .35, .3)) + chip("صدر", 320, 660, BLUE, at(u, .6, .3)); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { var P = twoWomen(u); return pp() + P.svg + chip("والكوافيرة", P.h2[0] + 40, P.h2[1] - 90, DARK, at(u, .2, .3)); }, { tr: "fade" });
// 20 · classed as a carcinogen with a lot of exposure
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 300) scale(' + f(pop(at(u, .1, 1))) + ') translate(-320 -300)', Z.hazard(320, 300, 1.3)) + Z.molecule(320, 560, 1.6, 0); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hazard(320, 300, 1.3) + Z.molecule(320, 560, 1.6, 0) + chip("مسرطن مع التعرّض الكتير", 320, 700, RED, at(u, .1, .3)); });
// 21 · "formaldehyde-free" means safe… no, many release it as soon as the iron touches them
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }); }, { tr: "fade" });
shot([21, 1], fly(W, [320, 400, 1.5], 1.8), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }) + check(450, 250, .8, at(u, .3, .5), GREEN); });
shot([21, 2], fly([320, 400, 1.5], W, 1.8), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }) + cross(320, 400, 2.4, at(u, .1, .5)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(200, 300, 1, { free: 1 }) + '<path d="M120 380 L280 520 M280 380 L120 520" stroke="' + RED + '" stroke-width="14" stroke-linecap="round" opacity=".85"/>' + Z.G('translate(330 640) rotate(-90)', Z.flatIron(0, 0, .55, { hot: 1 })) + G("", Z.gas(360, 120, 240, 360, 8, { s: .45 }), at(u, .2, .6)); }, { tr: "fade" });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(200, 300, 1, { free: 1 }) + '<path d="M120 380 L280 520 M280 380 L120 520" stroke="' + RED + '" stroke-width="14" stroke-linecap="round" opacity=".85"/>' + Z.G('translate(330 640) rotate(-90)', Z.flatIron(0, 0, .55, { hot: 1 })) + Z.gas(360, 120, 240, 360, 8, { s: .45 }) + chip("بيطلّعه مع السخونية", 470, 560, RED, at(u, .1, .3)); });
// 22 · a few months later the cream washes out and new hair grows natural
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var dr = ""; for (var i = 0; i < 8; i++) { var p = (t * .7 + i / 8) % 1; dr += Z.drop(140 + i * 50, 60 + p * 400, 9, "#8fc4e6"); }
  return pp() + Z.scalpCut(40, 120, 1, { regrow: 0 }) + G("", dr, at(u, .1, .4)) + chip("الغسيل", 470, 80, BLUE, at(u, .4, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpCut(40, 120, 1, { regrow: .35 * at(u, 0, d) }); });
shot([22, 2], fly(W, [240, 420, 1.5], 1.8), function (u, d, t) { return pp() + Z.scalpCut(40, 120, 1, { regrow: .35 }) + label(160, 340, 120, 150, "جديد على طبيعته", BROWN, at(u, 1.0, .5), 22) + label(330, 220, 470, 150, "المفرود", ORANGE, at(u, 1.3, .5), 22); });
// 23 · with every session and more heat: drier, and splits more easily
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, wave: .05 }) + Z.G('translate(70 520) rotate(-4)', Z.flatIron(0, 0, .8, { hot: 1 })) + chip("× جلسة ورا جلسة", 320, 130, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, dry: 1, frizz: .3 }) + label(200, 330, 160, 530, "ناشفة ومشرّخة", BROWN, at(u, .2, .5), 22); }, { tr: "fade" });
shot([23, 2], fly(W, [480, 340, 1.6], 1.8), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, dry: 1, frizz: .5, split: at(u, .2, 1) }) + label(520, 330, 500, 170, "طرف متقصّف", RED, at(u, 1.1, .5), 22); });
// 24 · bottom line: open space, away from the scalp, months between sessions
function tips(n, u) { var L = [["window", 160, 230, "مكان مفتوح", TEAL], ["gap", 480, 230, "بعيد عن فروة الراس", ORANGE], ["cal", 320, 540, "شهور بين الجلسات", RED]], s = "";
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .4) : 1, p = L[i]; s += G('translate(' + p[1] + ' ' + p[2] + ') scale(' + f(pop(k)) + ') translate(' + (-p[1]) + ' ' + (-p[2]) + ')', Z.tip(p[0], p[1], p[2], 1, p[3], p[4])); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glossy(0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(1, u); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(2, u); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(3, u); });
// 25 · the weirdest: formaldehyde dissolved in water is what labs preserve bodies in
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.molecule(320, 300, 2.4, 10 * Math.sin(t)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + G('translate(0 ' + f(260 * k) + ') scale(1)', Z.molecule(320, 200, 1.6 - .6 * k, 10 * Math.sin(t))) + beaker(t) + chip("مية", 320, 700, BLUE, at(u, .2, .3)); });
// a real glass lab beaker: pouring lip, thick rim, graduation marks, water with a meniscus, glass shine and a cast shadow
function beaker(t) { var b = [[170, 430], [150, 420], [168, 412], [472, 412], [478, 424], [470, 432], [470, 720], [462, 744], [440, 752], [200, 752], [178, 744], [170, 720]];
  var w = [[174, 520], [320, 512 + 3 * Math.sin(t * 2)], [466, 520], [466, 720], [458, 740], [440, 746], [200, 746], [182, 740], [174, 720]], s = "";
  s += '<ellipse cx="320" cy="760" rx="170" ry="16" fill="#000" opacity=".16" filter="url(#khSm)"/>';
  s += Z.solid(w, "#9fcbe6", 0) + Z.clipTo(w, '<rect x="170" y="500" width="40" height="260" fill="#fff" opacity=".25"/><rect x="420" y="500" width="50" height="260" fill="#2b5f80" opacity=".18"/>' + [0, 1, 2, 3, 4].map(function (i) { var y = (t * 30 + i * 50) % 220; return '<circle cx="' + (240 + i * 40) + '" cy="' + f(740 - y) + '" r="' + (3 + i % 2 * 2) + '" fill="#fff" opacity=".6"/>'; }).join(''));
  s += '<path d="M174 520 Q320 530 466 520" stroke="#2b5f80" stroke-width="2.4" fill="none"/>';
  s += '<path d="' + Z.CR(b, true) + '" fill="#e8f3f8" opacity=".25" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 6; i++) { var y = 700 - i * 45; s += Z.line([[400, y], [440, y]], INK, 1.6) + (i % 2 ? "" : T(String(100 + i * 100), 380, y + 5, 14, INK, 700)); }
  s += '<rect x="186" y="440" width="12" height="290" rx="6" fill="#fff" opacity=".55"/><rect x="206" y="450" width="5" height="250" rx="3" fill="#fff" opacity=".4"/><path d="M152 420 Q320 404 476 422" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
  return s; }
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.jar(320, 330, 1.25); }, { tr: "fade" });
shot([25, 3], fly(W, [320, 380, 1.4], 1.8), function (u, d, t) { return pp() + Z.jar(320, 330, 1.25) + Z.molecule(520, 120, 1, 20) + chip("فورمالين", 160, 120, ORANGE, at(u, .3, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -40) scale(.95)', Z.salonBack({ k: .3 + .06 * Math.sin(t * .8) }));
  else if (li === 1) s += G('translate(-16 -30) scale(.95)', glossy(1));
  else s += G('translate(-16 -60) scale(.95)', smokeFace() + chip("مش مية!", 500, 140, RED, 1));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.G('translate(20 130) rotate(-20)', Z.flatIron(0, 0, .26, { hot: 1 })) + Z.smoke([[60, 110], [110, 100]], 90, { n: 4, drift: 6 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratinFix(160, 140, .42, { fix: 1 }) + Z.molecule(330, 80, .9, 0) +
    Z.lock([[470, 120], [470, 200], [470, 290]], 70, 80, 60, { seed: 9 }) + Z.G('translate(380 160) rotate(-4)', Z.flatIron(0, 0, .3, { hot: 1 })) + Z.gas(400, 10, 160, 120, 6, { s: .22 }) +
    callout("1", 90, 150, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 430, 200, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
