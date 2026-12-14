// ── «تكيس المبايض» — shots. Drawings in draw.js (PC.*, traced from real anatomy pictures, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: she breathes and blinks, red cells drift, keys fly, sugar flows.
var Z = PC, ZC = Z.C, MUTE = "#6d6a64", RD = ZC.RED;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = String(txt).length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .42, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? 0 : 1; }
function woman(x, hipY, s, o, t) { o = o || {}; var fc = Object.assign({ eyes: blinkAt(t) }, o.face || {}); return PERSON.front(Object.assign({ x: x, y: hipY, s: s, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6) }, o, { face: fc })).svg; }
var LN0 = 0;
function lens(cx, cy, r, inner, k, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + (++LN0);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 5) + '" fill="#2a2016" opacity=".12"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f3ebda"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="5"/>'); }
function keysFly(t, n, x0, y0, x1, y1, s, seed) { var o = ""; for (var i = 0; i < n; i++) { var p = ((t * .3 + i / n + (seed || 0)) % 1), x = lerp(x0, x1, p) + 30 * Math.sin(i * 2.1 + t), y = lerp(y0, y1, p) + 24 * Math.cos(i * 1.7);
  o += Z.key(x, y, s || .4, -30 + 40 * Math.sin(i + t * .5), { op: p < .12 ? p / .12 : p > .88 ? (1 - p) / .12 : 1 }); } return o; }

// recurring drawings
var HIP1 = 420;
function hookWoman(t, k) { return woman(150, HIP1, 1.62, { face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [196, HIP1 - 12], hand: "flat" }] }, t) +
  lens(150, HIP1 - 10, 34, Z.uterusFront(150, HIP1 - 30, .105, { pcos: true, glow: .6 + .4 * Math.sin(t * 3) }), 1) +
  G("", '<path d="M180 ' + (HIP1 - 30) + ' L300 300 M182 ' + (HIP1 + 10) + ' L330 520" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>', k) +
  lens(430, 400, 205, Z.uterusFront(430, 300, .7, { pcos: true, glow: .7 + .3 * Math.sin(t * 3) }), k); }
function membr(st, t) { return Z.membrane(320, 400, .98, { state: st }); }
var LOCK = [173, 300];
function muscleW(t, glow) { var w6 = woman(320, 420, 1.62, { face: { mouth: "smile" } }, t), g = "";
  [[290, 510], [352, 510], [262, 250], [380, 250]].forEach(function (p, i) { g += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (i < 2 ? 40 : 26) + '" ry="' + (i < 2 ? 110 : 70) + '" fill="url(#pcglow)" opacity="' + f(glow * (.65 + .25 * Math.sin(t * 3 + i))) + '"/>'; });
  return w6 + g; }
function faceClose(t, o) { o = o || {}; var fs = 4.2, fHip = 900, FC = [320, fHip - 0.415 * 400 * fs], sp = "";
  var face = PERSON.front({ x: 320, y: fHip, s: fs, outfit: "womanCasual", breath: .3 * Math.sin(t), face: { mouth: o.mouth || "frown", brows: o.brows || "worried", eyes: blinkAt(t), look: [.3, .1] } }).svg;
  var ak = o.acne == null ? 1 : o.acne, hk = o.hair == null ? 1 : o.hair;
  if (ak > 0) [[-58, 28, 9], [-40, 52, 7], [62, 40, 8], [48, 70, 6], [-70, 60, 6], [30, -64, 6]].forEach(function (a) { var x = FC[0] + a[0] * 1.27, y = FC[1] + a[1] * 1.27, r = a[2] * 1.25;
    sp += G("", '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.9) + '" fill="#d77a6c" opacity=".45"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#cf6253" stroke="#9a3b30" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y - 1) + '" r="' + f(r * .38) + '" fill="#fbf1d8"/><circle cx="' + f(x - r * .4) + '" cy="' + f(y - r * .45) + '" r="' + f(r * .2) + '" fill="#fff" opacity=".8"/>', ak); });
  if (hk > 0) [[-14, 70, 1.9], [2, 73, 1.6], [16, 69, 1.3], [-26, 64, 2.2], [26, 64, 1.1], [-8, 38, 2.6], [8, 38, .5]].forEach(function (h) { var x = FC[0] + h[0] * 1.27, y = FC[1] + h[1] * 1.27, a = h[2];
    sp += G("", '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(Math.cos(a) * 9) + ' ' + f(Math.sin(a) * 9) + ' ' + f(Math.cos(a + .4) * 18) + ' ' + f(Math.sin(a + .4) * 18) + '" stroke="#241812" stroke-width="2.4" fill="none" stroke-linecap="round"/>', hk); });
  return { svg: '<clipPath id="fcc"><rect x="-50" y="-50" width="740" height="' + (o.clip || 900) + '"/></clipPath><g clip-path="url(#fcc)">' + face + sp + '</g>', FC: FC }; }
var USIMG = '<rect x="378" y="28" width="242" height="336" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/><image href="us-pcos.jpg" x="384" y="34" width="230" height="324" preserveAspectRatio="xMidYMid meet"/>';
function usRings(k) { var o = ""; [[472, 265, 26], [452, 161, 18], [547, 185, 20], [503, 118, 16], [408, 225, 16]].forEach(function (c, i) { o += G("", '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>', clamp(k * 5 - i)); }); return o; }
function walker(t, glow) { var ph = t * 3.2, wp = PERSON.walkPose(ph), o = Object.assign({ x: 170, s: 1.5, outfit: { base: "womanCasual", colors: { shirt: "#9fb6c6", shirtD: "#7f97a6" } }, face: { mouth: "smile", eyes: blinkAt(t) } }, wp); o.y = PERSON.sideHipY(o, 760);
  return PERSON.side(o).svg + G("", '<ellipse cx="180" cy="' + f(o.y + 80) + '" rx="40" ry="90" fill="url(#pcglow)"/>', glow * (.6 + .3 * Math.sin(t * 4))); }
function tenWomen(t, hl, qk) { var row = ""; for (var r = 0; r < 10; r++) { var hx = 64 + (r % 5) * 128, hy = 260 + Math.floor(r / 5) * 330, on = r === 6;
  row += (on ? G("", '<ellipse cx="' + hx + '" cy="' + (hy - 60) + '" rx="60" ry="170" fill="url(#pcglow)"/>', hl) : '') + PERSON.front({ x: hx, y: hy, s: .78, outfit: on && hl > .5 ? "woman" : { base: "womanCasual", colors: { shirt: ["#d8c7b3", "#b9c6cf", "#cdb9c6", "#c9cfb4", "#e0c9a8"][r % 5] } }, vol: .7, breath: .5 + .5 * Math.sin(t * 1.6 + r), face: { mouth: on ? "neutral" : "smile", eyes: blinkAt(t + r * .7) } }).svg; }
  return row + (qk ? q(64 + 1 * 128 + 40, 400, qk, 70) : ""); }

// 4 · «طب إيه علاقة العضلات بالمبايض؟» — the muscle and the ovary side by side, a question between them
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.muscleBundle(200, 230, .5, { fiber: false }) + Z.ovaryCut(380, 560, .55, { pcos: true }) + q(470, 260, at(u, .3, .3), 120) + '<path d="M250 330 Q300 420 330 470" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="7 6" fill="none"/>' +
    label(200, 230, 130, 90, "العضلة", ORANGE, at(u, .2, .5), 24) + label(380, 560, 520, 730, "المبيض", OLIVE, at(u, .6, .5), 24);
}, { tr: "fade" });
// 5 · after a meal, sugar enters the blood; the body releases insulin
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: .15 }) + iconBox(150, 150, 220, Z.loaf(0, 0, .72), at(u, .1, .5)); });
shot([5, 1], fly(W, [330, 450, 1.35], 1.8), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: .15 + .85 * at(u, 0, 1.5) }) + iconBox(150, 150, 220, Z.loaf(0, 0, .72), 1) + label(380, 400, 480, 300, "سكر", ORANGE, at(u, .8, .5), 26); });
shot([5, 2], still(330, 450, 1.35), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: 1 }) + keysFly(t, 5, 140, 380, 520, 520, .42) + label(200, 470, 160, 600, "الإنسولين", BLUE, at(u, .3, .5), 26); });
// 6 · insulin is a key: it comes down to the lock, turns, the gate opens, sugar flows in
shot(6, fly([330, 450, 1.35], W, 1.8), function (u, d, t) { var k = at(u, .2, 1.4), ky = lerp(60, 226, k);
  return pp() + membr("closed", t) + Z.key(LOCK[0], ky, .93, -90, {}) + label(LOCK[0] + 40, ky - 40, 470, 120, "مفتاح", ORANGE, at(u, .4, .5), 26); }, { tr: "fade" });
shot([6, 1], camPath(W, [[.1, 1.8, [250, 320, 1.4]]]), function (u, d, t) { return pp() + membr("open", t) + label(LOCK[0], 330, 90, 560, "القفل", OLIVE, at(u, .3, .5), 26); });
shot([6, 2], fly([250, 320, 1.4], W, 1.8), function (u, d, t) { return pp() + membr("open", t) + label(440, 400, 560, 240, "باب السكر", BLUE, at(u, .4, .5), 26) + chip("السكر بيدخل", 320, 740, OLIVE, at(u, .9, .3)); });
// 7 · the biggest place that takes the sugar: her muscles
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 8; i++) { var p = (t * .35 + i / 8) % 1, side = i % 2; s += Z.glucose(lerp(side ? 600 : 40, side ? 360 : 280, p), lerp(120 + i * 40, 500, p), 13, i, 1 - p * .6); }
  return pp() + muscleW(t, at(u, .2, 1)) + s; }, { tr: "fade" });
shot([7, 1], fly(W, [320, 480, 1.5], 1.8), function (u, d, t) { return pp() + muscleW(t, 1) + label(352, 510, 520, 640, "عضلاتك", ORANGE, at(u, .6, .5), 28); });
// 8 · with PCOS the lock jams
shot(8, fly([320, 480, 1.5], W, 1.8), function (u, d, t) { return pp() + membr("closed", t) + Z.key(LOCK[0], 226, .93, -90, {}); }, { tr: "fade" });
shot([8, 1], camPath(W, [[0, 1.8, [210, 300, 1.7]]]), function (u, d, t) { return pp() + membr("stuck", t) + label(LOCK[0] - 20, 330, 90, 520, "معصلج", ORANGE, at(u, 1.2, .5), 26); });
shot([8, 2], fly([210, 300, 1.7], W, 1.8), function (u, d, t) { return pp() + membr("stuck", t) + chip("السكر برا", 470, 120, MUTE, at(u, .3, .3)) + label(440, 520, 560, 650, "الأبواب جوه", BLUE, at(u, .9, .5), 24); });
// 9 · like an old door: you turn the key once, twice… it won't open
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 390, 1.6], 1.8), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98) + chip(at(u, .8, .1) > .5 ? "تاني" : "مرة", 320, 230, ORANGE, at(u, .1, .3)); });
shot([9, 2], still(320, 390, 1.6), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98) + cross(320, 390, 1.6, at(u, .1, .6)); });
// 10 · so the pancreas makes more and more keys
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pancreas(355, 500, .7, { keys: .1 }) + label(420, 470, 520, 680, "البنكرياس", ORANGE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([10, 1], camPath(W, [[.1, 1.8, [330, 330, 1.25]]]), function (u, d, t) { return pp() + Z.pancreas(355, 500, .7, { keys: at(u, 0, 2), islet: [-150, -390] }) + label(250, 230, 120, 70, "خلايا بيتا", BLUE, at(u, .8, .5), 24) + chip("مفاتيح أكتر", 470, 720, ORANGE, at(u, 1.4, .3)); });
// 11 · the link in the bio over the pancreas, blurred
function linkScene(t) { return pp() + Z.pancreas(355, 500, .7, { keys: 1, islet: [-150, -390] }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "in" }); });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "out" }); });
// 12b · «طب الزيادة دي بتروح فين؟» — the keys drift away… toward the pelvis
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true }) + keysFly(t, 6, 320, -40, 130, 340, .45) + keysFly(t, 6, 320, -40, 520, 340, .45, .5) + q(320, 690, at(u, .2, .3), 110); });
// 13 · the extra insulin reaches the ovaries and says: make more male hormones
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true, glow: at(u, .2, 1) }) + keysFly(t, 6, 320, -40, 130, 340, .45) + keysFly(t, 6, 320, -40, 520, 340, .45, .5); }, { tr: "fade" });
shot([13, 1], fly(W, [125, 360, 2.2], 1.8), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true, glow: 1 }) + keysFly(t, 6, 200, 200, 125, 355, .3) + label(125, 355, 190, 420, "المبيض", OLIVE, at(u, 1.2, .5), 12); });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: at(u, 0, 1), keys: at(u, .1, 1.2) }) + label(300, 600, 160, 720, "خلايا الثيكا", ORANGE, at(u, .6, .5), 26); }, { tr: "in" });
shot([13, 3], camPath(W, [[.1, 1.8, [380, 440, 1.25]]]), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: 1, keys: 1, testo: at(u, 0, 1.2) }) + label(470, 520, 560, 700, "هرمون ذكورة", ORANGE, at(u, .8, .5), 22); });
// 14 · acne, extra hair, the missed period
shot(14, fly([380, 440, 1.25], W, 1.8), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: 1, keys: 1, testo: 1 }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var F = faceClose(t, { acne: at(u, .1, .8), hair: 0 }); return pp() + F.svg + label(F.FC[0] - 74, F.FC[1] + 36, 110, 120, "حبوب", RD, at(u, .4, .5), 28); }, { tr: "fade" });
shot([14, 2], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, hair: at(u, .3, .8) }); return pp() + F.svg + label(F.FC[0] - 18, F.FC[1] + 92, 470, 470, "شعر خشن", MUTE, at(u, .9, .5), 22); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 380, 1.15, { days: [3, 4, 5, 6], missing: at(u, .3, .2) > .5, title: "الدورة" }); }, { tr: "fade" });
// 15 · the eggs stop halfway; on the scan, a string of pearls
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95) + label(206, 380, 110, 170, "بويضة بتكمل", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("واقفة", 320, 120, ORANGE, at(u, .3, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", USIMG, at(u, 0, .5)) + chip("الصورة الحقيقية", 498, 392, INK, at(u, .2, .3)) + Z.ovaryCut(260, 590, .72, { pcos: true }); });
shot([15, 3], fly(W, [480, 230, 1.6], 1.8), function (u, d, t) { return pp() + USIMG + usRings(at(u, .2, 1)) + chip("الصورة الحقيقية", 498, 392, INK, 1) + Z.ovaryCut(260, 590, .72, { pcos: true }) + label(472, 285, 420, 440, "عقد اللولي", ORANGE, at(u, 1.0, .5), 18); });
// 16 · not cysts to remove: eggs waiting
shot(16, fly([480, 230, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, at(u, .8, .3)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, 1) + chip("تتشال؟", 320, 680, MUTE, at(u, .1, .3)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, 1) + cross(320, 120, 1.4, at(u, 0, .4)); });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicleZoom(320, 390, 1.0, {}) + label(390, 450, 420, 700, "بويضة مستنية", OLIVE, at(u, .5, .5), 24); }, { tr: "in" });
// 17 · a new name: PMOS, because the root is hormones and sugar
function nameCard(u, t, k2) { var a = '<g transform="translate(320 200)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + '<text x="0" y="26" text-anchor="middle" style="font:800 74px \'Noto Serif\';fill:' + INK + '">PCOS</text></g>';
  return a + cross(320, 200, 2.2, k2) + G("", '<g transform="translate(320 400)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/><text x="0" y="26" text-anchor="middle" style="font:800 74px \'Noto Serif\';fill:#fbf8f1">PMOS</text></g>', at(u, .3, .5)); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(-1, t, at(u, .4, .5)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(u, t, 1); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(1, t, 1) + iconBox(180, 640, 200, Z.key(0, 0, .9, -20, {}), at(u, .1, .4)) + iconBox(460, 640, 200, Z.glucose(-40, 0, 30) + Z.testo(10, 10, .9), at(u, .5, .4)); });
// 18 · even a slim woman's muscles can shut the door
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 200, y: 420, s: 1.62, outfit: "woman", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "neutral", brows: "worried", eyes: blinkAt(t) } }).svg + Z.scale(470, 600, .62, { kg: "52.0" }) + label(470, 580, 520, 420, "رفيعة", OLIVE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([18, 2], fly(W, [470, 230, 1.7], 1.8), function (u, d, t) { return pp() + PERSON.front({ x: 200, y: 420, s: 1.62, outfit: "woman", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "neutral", brows: "worried", eyes: blinkAt(t) } }).svg + Z.scale(470, 600, .62, { kg: "52.0" }) + lens(470, 220, 150, Z.membrane(470, 230, .48, { state: "stuck" }), at(u, 0, .6)) + G("", '<path d="M228 510 L400 340" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>', at(u, .2, .5)); });
// 19 · the fix: a moving muscle pulls the sugar in by itself, without a key
shot(19, fly([470, 230, 1.7], W, 1.8), function (u, d, t) { return pp() + walker(t, 0) + q(470, 260, at(u, .1, .3), 120); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walker(t, at(u, 0, .8)) + label(180, 580, 360, 640, "العضلة شغالة", ORANGE, at(u, .4, .5), 24); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walker(t, 1) + lens(450, 240, 170, Z.membrane(450, 260, .54, { state: "move" }), at(u, 0, .6)); });
shot([19, 3], fly(W, [450, 300, 1.5], 1.8), function (u, d, t) { return pp() + walker(t, 1) + lens(450, 240, 170, Z.membrane(450, 260, .54, { state: "move" }), 1) + chip("من غير مفتاح", 450, 450, ORANGE, at(u, .4, .3)); });
// 20 · in studies: weeks of exercise, the weight barely moved
shot(20, fly([450, 300, 1.5], W, 1.8), function (u, d, t) { var cal = ""; for (var i = 0; i < 8; i++) cal += chip(i < Math.floor(at(u, .4, 2.4) * 8) ? "✓" : " ", 110 + (i % 4) * 140, 640 + Math.floor(i / 4) * 64, i < Math.floor(at(u, .4, 2.4) * 8) ? OLIVE : "#b8ad96", 1, 20);
  return pp() + walker(t, .6) + cal + chip("كام أسبوع", 470, 120, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: at(u, .2, 1.2) > .5 ? "67.6" : "68.0" }) + chip("قبل", 170, 140, MUTE, 1) + chip("بعد", 470, 140, OLIVE, at(u, .1, .3)) + chip("تقريبًا زي ما هو", 320, 560, MUTE, at(u, .9, .3)); }, { tr: "fade" });
// 21 · yet insulin dropped and the symptoms calmed
function keyPile(n, x, y) { var s = ""; for (var k = 0; k < n; k++) s += Z.key(x + (k % 3) * 80 - 80, y + Math.floor(k / 3) * 62, .55, -25); return s; }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: "67.6" }) + keyPile(9, 170, 470) + chip("إنسولين", 170, 680, ORANGE, 1); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(lerp(9, 3, at(u, .1, 1.2))); return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: "67.6" }) + keyPile(9, 170, 470) + keyPile(n, 470, 470) + chip("إنسولين أقل", 470, 680, OLIVE, at(u, .6, .3)) + '<path d="M300 520 h60" stroke="' + INK + '" stroke-width="4"/><path d="M362 520 l-14 -9 v18 z" fill="' + INK + '"/>'; });
shot([21, 2], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1.2), F = faceClose(t, { acne: 1 - k, hair: 1 - k, mouth: k > .5 ? "smile" : "neutral", brows: k > .5 ? "neutral" : "worried" }); return pp() + F.svg + check(520, 120, 1, at(u, 1.2, .5), OLIVE); }, { tr: "fade" });
// 22 · exercise doesn't replace the doctor: she decides the treatment
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + PERSON.front({ x: 200, y: 420, s: 1.55, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: blinkAt(t), look: [.6, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [300, 390], hand: "open" }] }).svg +
    woman(490, 430, 1.5, { face: { mouth: "smile", look: [-.6, 0] } }, t + 1) + label(200, 260, 120, 90, "الدكتورة", BLUE, at(u, .3, .5), 26);
}, { tr: "fade" });
shot([22, 1], fly(W, [250, 330, 1.35], 1.8), function (u, d, t) {
  return pp() + PERSON.front({ x: 200, y: 420, s: 1.55, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: blinkAt(t), look: [.6, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [300, 390], hand: "open" }] }).svg +
    woman(490, 430, 1.5, { face: { mouth: "smile", look: [-.6, 0] } }, t + 1) + chip("علاجك", 330, 160, BLUE, at(u, .6, .3));
});
// 23 · bottom line: a closed muscle, extra insulin, confused ovaries, symptoms
function recap(u, n) { var s = "", B = [[170, 190], [470, 190], [170, 520], [470, 520]];
  var inner = [Z.muscleBundle(0, 0, .3, { fiber: false }), keyPile(6, 40, -30).replace(/scale\(0\.55\)/g, "scale(0.45)"), Z.ovaryCut(0, 0, .45, { pcos: true }), Z.skinPatch(0, 0, .55, { hair: true })];
  for (var i = 0; i < 4; i++) if (i <= n) s += iconBox(B[i][0], B[i][1], 250, '<clipPath id="rc' + i + '"><rect x="-125" y="-125" width="250" height="250"/></clipPath><g clip-path="url(#rc' + i + ')">' + inner[i] + '</g>', i === n ? at(u, 0, .4) : 1) + callout(String(i + 1), B[i][0] - 110, B[i][1] - 110, i === n ? at(u, .2, .3) : 1, 18);
  for (i = 0; i < 3; i++) if (i < n) s += '<path d="M' + (B[i][0] + (i === 1 ? -60 : 120)) + ' ' + (B[i][1] + (i === 1 ? 120 : 0)) + ' L' + (B[i + 1][0] + (i === 1 ? 60 : -130)) + ' ' + (B[i + 1][1] + (i === 1 ? -130 : 0)) + '" stroke="' + ORANGE + '" stroke-width="4"/>';
  return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("من الآخر", 320, 400, INK, at(u, 0, .3), 30); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 0); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 1); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = u > 1.2 ? 3 : 2; return pp() + recap(u > 1.2 ? u - 1.2 : u, k); });
// 24 · one in ten women, and most don't know
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tenWomen(t, 0, 0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tenWomen(t, at(u, .1, .6), 0) + chip("1 من 10", 320, 52, ORANGE, at(u, .4, .3), 26); });
shot([24, 2], fly(W, [192, 420, 1.6], 1.8), function (u, d, t) { return pp() + tenWomen(t, 1, at(u, .5, .4)) + chip("1 من 10", 320, 52, ORANGE, 1, 26); });

// ── opening card (the hook, with all the anatomy), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS, k = clamp((t - LN[li].start) / .6);
  if (li === 0) s += G('scale(.95)', hookWoman(t, ease(clamp(t / .7))));
  else if (li === 1) s += G('translate(0 30) scale(.95)', Z.ovaryCut(320, 300, .95, { pcos: true }) + cross(320, 300, 2.4, ease(clamp((t - LN[1].start - .9) / .6))) + label(150, 240, 120, 70, "المبيض", OLIVE, ease(k), 26));
  else s += G('translate(0 20) scale(.95)', Z.muscleBundle(290, 330, .8) + '<ellipse cx="300" cy="330" rx="230" ry="130" fill="url(#pcglow)" opacity="' + f(.35 + .2 * Math.sin(t * 4)) + '"/>' + label(300, 290, 330, 90, "عضلاتك", ORANGE, ease(k), 30));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.ovaryOut(90, 120, .9, -10, { pcos: true }) + Z.key(90, 170, .45, -20 + 20 * Math.sin(t * 3), {}); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.muscleBundle(110, 150, .28, { fiber: false }) + Z.key(250, 110, .5, -20) + Z.key(270, 160, .5, -10) + Z.pancreas(300, 220, .2) + Z.ovaryCut(500, 140, .33, { pcos: true }) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 330, 240, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
