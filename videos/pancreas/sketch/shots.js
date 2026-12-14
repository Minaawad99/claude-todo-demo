// ── «البنكرياس» — shots. Drawings in draw.js (PN.*, traced from real pictures, see ../refs/SOURCES.md; review sheet
// ../review-drawings.png approved by the user), people from the shared person kit, the link hook from the shared hook.js.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
var Z = PN;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function big(txt, x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', N(txt, 0, 0, sz || 110, col || ORANGE)); }
var MUTE = "#6d6a64", PURP = "#7d3d6c";
// recurring pieces
function panc(o) { return Z.pancreas(320, 380, .95, o); }
function body(t, o) { return Z.organs(320, 380, .82, o); }
function door(o) { return Z.cellDoor(320, 420, .9, o); }
function isl(o) { return Z.islet(320, 393, 1.2, o); }
function inset(cx, cy, r, inner, k) { if (k <= 0) return ""; var id = "in" + Math.round(cx) + Math.round(cy);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }

// 2 · «العضو ده هو البنكرياس… قاعد ورا المعدة، وطوله حوالي شبر»
shot(2, camPath([320, 393, 1], [[1.2, 1.8, [380, 420, 1.15]]]), function (u, d, t) { var g = at(u, .2, .8);
  return pp() + body(t, { stomach: 1, glow: g, dimOthers: .3 * g }) + label(470, 455, 470, 660, "البنكرياس", ORANGE, at(u, .4, .5), 26); });
shot([2, 1], still(380, 420, 1.15), function (u, d, t) { var k = at(u, .1, 1);
  return pp() + body(t, { stomach: 1 - .65 * k, glow: 1, dimOthers: .3 }) + label(470, 455, 470, 660, "البنكرياس", ORANGE, 1, 26) + label(560, 300, 470, 170, "المعدة", MUTE, at(u, .3, .5), 24); });
shot([2, 2], still(320, 393, 1), function (u, d, t) { var m = at(u, .3, 1);
  return pp() + Z.pancreas(320, 340, .95, { glow: .4 }) + '<path d="M140 560 H' + f(140 + 460 * m) + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M140 546 V574" stroke="' + INK + '" stroke-width="2.4"/>' + (m > .98 ? '<path d="M600 546 V574" stroke="' + INK + '" stroke-width="2.4"/>' : '') +
    chip("15 سم ≈ شبر", 370, 615, ORANGE, at(u, 1.2, .3), 24); }, { tr: "in" });
// 3 · «طب بيعمل إيه؟ شغلانتين»
shot(3, still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .3 }) + q(320, 690, at(u, .1, .3)); });
shot([3, 1], still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .3 }) + chip("1 عصارة", 190, 650, OLIVE, at(u, 0, .3), 26) + chip("2 إنسولين", 450, 650, ORANGE, at(u, .35, .3), 26); });
// 4 · the juice: the duct opens, juice runs to the duodenum; the acini; a litre and a half a day
shot(4, camPath([320, 393, 1], [[.9, 1.8, [330, 380, 1.35]]]), function (u, d, t) { return pp() + panc({ duct: at(u, .1, .5) > .5, flow: 1 }) + label(400, 300, 470, 130, "القناة", OLIVE, at(u, .4, .5), 24); }, { tr: "in" });
shot([4, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.acini(320, 400, 1.1, { flow: 1 }) + label(150, 410, 220, 110, "خلايا العصارة", PURP, at(u, .2, .5), 24) + label(320, 640, 470, 720, "العصارة", ORANGE, at(u, .6, .5), 24); }, { tr: "in" });
shot([4, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.6);
  return pp() + Z.pancreas(200, 250, .45, { duct: 1, flow: 1 }) + Z.bottle(440, 440, .95, { fill: .05 + .9 * k, label: "1.5 لتر" }) + chip("كل يوم", 180, 520, OLIVE, at(u, .4, .3), 24) + Z.line([[280, 262], [370, 330]], ORANGE, 3, ' stroke-dasharray="7 6"'); }, { tr: "out" });
// 5 · «والتانية أهم: بيطلع الإنسولين» — islets appear, fly into one under the microscope
shot(5, still(320, 393, 1), function (u, d, t) { return pp() + panc({ islets: at(u, .1, .8) }) + chip("جزر صغيرة", 320, 650, ORANGE, at(u, .6, .3), 24); });
shot([5, 1], camPath([320, 393, .9], [[.0, 1.8, [320, 393, 1.05]]]), function (u, d, t) { return pp() + isl({ beta: at(u, .3, .8) }) + label(330, 370, 450, 700, "خلايا بيتا", ORANGE, at(u, .8, .5), 26); }, { tr: "in" });
// 6 · «طب الإنسولين ده إيه؟» — insulin leaves the beta cells
shot(6, still(320, 393, 1.05), function (u, d, t) { var s = "";
  for (var i = 0; i < 5; i++) { var p = ((t * .35 + i / 5) % 1); s += Z.insulin(330 + Math.cos(i * 1.3) * p * 260, 393 + Math.sin(i * 1.3) * p * 260, 18, t * 40 + i * 70); }
  return pp() + isl({ beta: 1 }) + s + q(520, 220, at(u, .3, .3), 120); });
// 7 · sugar in the blood… insulin the key… lets it into the cell
shot(7, still(320, 393, 1), function (u, d, t) { return pp() + Z.plate(320, 300, 1.3) + Z.line([[320, 370], [320, 470]], ORANGE, 4) + '<path d="M306 466 L320 490 L334 466 Z" fill="' + ORANGE + '"/>' + chip("بتاكل", 320, 560, OLIVE, at(u, .1, .3), 26); });
shot([7, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: at(u, 0, 1) * .6 }) + label(250, 360, 160, 140, "سكر", BLUE, at(u, .4, .5), 26) + label(400, 420, 500, 650, "كرات دم حمرا", MUTE, at(u, .8, .5), 22); }, { tr: "fade" });
shot([7, 2], camPath([320, 393, 1], [[.6, 1.8, [230, 330, 1.35]]]), function (u, d, t) { return pp() + door({ dock: at(u, .1, 1.2), sugar: .6 }) + label(194, 296, 100, 110, "الإنسولين", ORANGE, at(u, .9, .5), 24) + inset(520, 130, 80, Z.key(520, 130, .55, -20), at(u, .3, .3)); }, { tr: "fade" });
shot([7, 3], fly([230, 330, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return pp() + door({ dock: 1, open: at(u, .2, .8), sugar: .6 }) + label(419, 400, 520, 120, "الباب اتفتح", OLIVE, at(u, .8, .5), 24) + label(350, 600, 480, 720, "السكر جوه الخلية", BLUE, at(u, 1.4, .5), 22); });
// 8 · like a delivery: nobody opens the door, the food stays outside
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.doorScene(320, 470, .95, {}); }, { tr: "fade" });
shot([8, 1], camPath([320, 393, 1], [[.1, 1.8, [250, 330, 1.3]]]), function (u, d, t) { return pp() + Z.doorScene(320, 470, .95, { wait: 1 }) + cross(200, 260, 1.1, at(u, .9, .5)); });
shot([8, 2], fly([250, 330, 1.3], [320, 393, 1], 1.8), function (u, d, t) { return pp() + door({ dock: 0, open: 0, sugar: 1 }) + chip("السكر برة", 320, 120, ORANGE, at(u, .8, .3), 26); }, { tr: "fade" });
// 9 · the link hook: blur, phone, tap
function doorBg(t) { return door({ dock: 1, open: 1, sugar: .6 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(doorBg(t), u, { phase: "in" }); });
// 10 · back to the pancreas. «طب بيتعب إزاي؟»
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(panc({ glow: .2 }), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + panc({ glow: .2 }) + q(320, 690, at(u, .1, .3)); });
// 11 · every time you eat, even a biscuit, the pancreas releases insulin
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.plate(320, 393, 1.6) + chip("وجبة", 320, 560, OLIVE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.biscuit(320, 393, 1.6 + .05 * at(u, 0, d), { bite: at(u, .3, .2) > .5 }) + chip("بسكوتة", 320, 600, ORANGE, at(u, .2, .3), 26); });
shot([11, 2], still(320, 393, 1.05), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var p = ((t * .4 + i / 6) % 1); s += Z.insulin(330 + Math.cos(i) * p * 280, 393 + Math.sin(i) * p * 280, 18, t * 40 + i * 60); }
  return pp() + isl({ beta: 1 }) + s + chip("إنسولين", 320, 90, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
// 12 · eating every little while, sugar and starch: the clock runs, snacks pile up, the line climbs
function snackClock(t, u) { var h = 8 + (u * 3) % 12; return Z.clock(320, 190, .95, Math.floor(h), (h % 1) * 60); }
shot(12, still(320, 393, 1), function (u, d, t) { var s = ""; for (var i = 0; i < 5; i++) s += G("", Z.biscuit(110 + i * 105, 520 + (i % 2) * 70, .5), at(u, .2 + i * .3, .3));
  return pp() + snackClock(t, u) + s; }, { tr: "fade" });
shot([12, 1], still(320, 393, 1), function (u, d, t) { return pp() + snackClock(t, u + 2) + Z.insulinChart(60, 400, 520, 280, "snack", at(u, 0, d + .4)) + T("الإنسولين", 120, 390, 22, ORANGE, 800); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { return pp() + snackClock(t, u + 4) + Z.insulinChart(60, 400, 520, 280, "snack", 1) + T("الإنسولين", 120, 390, 22, ORANGE, 800) + chip("سكر ونشويات", 430, 330, BLUE, at(u, .2, .3), 22); });
// 13 · insulin stays high; the cells get fed up and stop listening
shot(13, still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 200, 520, 380, "snack", 1) + chip("عالي طول اليوم", 320, 660, ORANGE, at(u, .1, .3), 26); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return pp() + door({ resist: at(u, 0, .8), sugar: 1 }) + label(194, 296, 120, 700, "مستقبل زهقان", MUTE, at(u, .6, .5), 22); }, { tr: "fade" });
shot([13, 2], camPath([320, 393, 1], [[.0, 1.8, [230, 330, 1.4]]]), function (u, d, t) { return pp() + door({ resist: 1, sugar: 1 }) + cross(194, 260, .9, at(u, 1.2, .5)); });
// 14 · the pancreas pushes more and more… like a pump motor that never cools
shot(14, fly([320, 393, 1.05], [320, 393, 1.3], 1.8), function (u, d, t) { var s = ""; for (var i = 0; i < 10; i++) { var p = ((t * .7 + i / 10) % 1); s += Z.insulin(330 + Math.cos(i * 2.1) * p * 300, 393 + Math.sin(i * 2.1) * p * 300, 18, t * 60 + i * 40); }
  return pp() + isl({ beta: 1 }) + s + chip("أكتر… وأكتر", 320, 90, ORANGE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.pump(320, 420, 1.05, { hot: at(u, .1, 1.2) }); }, { tr: "fade" });
shot([14, 2], camPath([320, 393, 1], [[.1, 1.8, [260, 380, 1.3]]]), function (u, d, t) { return pp() + Z.pump(320, 420, 1.05, { hot: 1 }) + chip("سخن", 320, 640, ORANGE, at(u, .5, .3), 26); });
// 15 · until it wears out, sugar rises: type 2 diabetes
shot(15, still(320, 393, 1), function (u, d, t) { return pp() + panc({ tired: at(u, .1, 1.2), islets: .6 }); }, { tr: "fade" });
shot([15, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: .4 + .6 * at(u, .1, 1.2) }) + chip("السكر عالي", 320, 120, ORANGE, at(u, .4, .3), 26); }, { tr: "fade" });
shot([15, 2], camPath([320, 393, 1], [[.2, 1.8, [320, 393, .8]]]), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: 1 }) + tag("السكر من النوع التاني", 320, 690, at(u, .2, .3), 30, ORANGE); });
// 16 · high sugar slowly damages the arteries… the clot risk doubles
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: 1, sticky: at(u, .1, 1) }) + label(420, 270, 500, 110, "السكر لازق في الجدار", ORANGE, at(u, .6, .5), 22); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: at(u, .1, 1.4), sticky: 1 }) + label(320, 300, 420, 110, "ترسيب", "#b38a1e", at(u, 1, .5), 24); }, { tr: "fade" });
shot([16, 2], still(320, 400, .9), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: 1, sticky: 1, clot: at(u, .1, 1.2) }); }, { tr: "in" });
shot([16, 3], fly([320, 400, .9], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: 1, clot: 1, sticky: 1 }) + label(380, 420, 520, 650, "جلطة", ORANGE, at(u, .1, .5), 26) + big("×2", 150, 700, at(u, .6, 1), 90); });
// 17 · silently, for years: the man with the see-through belly and the hourglass
shot(17, still(320, 393, 1), function (u, d, t) { var M = Z.man(260, 760, 1.6, { xray: at(u, .1, .6), glow: 1, dimOthers: .2, face: { mouth: "smile" } }); return pp() + M.svg + Z.hourglass(540, 560, .5, { k: (u * .2) % 1 }); }, { tr: "fade" });
shot([17, 1], camPath([320, 393, 1], [[.0, 1.8, [520, 540, 1.6]]]), function (u, d, t) { var M = Z.man(260, 760, 1.6, { xray: 1, glow: 1, dimOthers: .2, face: { mouth: "smile" } });
  return pp() + M.svg + Z.hourglass(540, 560, .5, { k: .3 + (u * .25) % .7, fast: 1 }) + chip("سنين", 540, 380, ORANGE, at(u, 1, .3), 22); });
// 18 · in Egypt, about 1 in 5 adults has diabetes
shot(18, still(320, 393, 1), function (u, d, t) { return pp() + Z.egypt(330, 360, .9) ; }, { tr: "fade" });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, .6, .5); return pp() + G("", Z.egypt(330, 250, .5), 1) + G("", Z.crowd(320, 540, 1, k > .5 ? 2 : -1), at(u, 0, .4)) + big("1 / 5", 320, 772, at(u, .9, .4), 54); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.egypt(330, 250, .5) + Z.crowd(320, 540, 1, 2, { dim: 1 }) + big("1 / 5", 320, 772, 1, 54) + chip("عنده سكر", 330, 330, ORANGE, at(u, .1, .3), 24); });
// 19 · the myth: not only sweets — no — a paunch and long sitting
function sweets() { return Z.biscuit(200, 330, .9) + Z.biscuit(420, 300, .7, { bite: 1 }) + Z.biscuit(330, 470, .8); }
shot(19, still(320, 393, 1), function (u, d, t) { return pp() + sweets() + chip("حلويات", 320, 640, MUTE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return pp() + sweets() + chip("حلويات", 320, 640, MUTE, 1, 26) + cross(320, 400, 2.4, at(u, 0, .5)); });
shot([19, 3], camPath([320, 393, 1], [[.4, 1.8, [320, 520, 1.35]]]), function (u, d, t) { return pp() + Z.couch(320, 700, 1.25, { belly: 1 }) + Z.clock(520, 140, .55, 11 + Math.floor(u * 2), (u * 120) % 60) + label(320, 545, 150, 430, "الكرش", ORANGE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([19, 4], fly([320, 520, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.couch(320, 700, 1.25, { belly: 1 }) + Z.clock(520, 140, .55, 3, 10) + chip("قعدة طويلة", 470, 280, ORANGE, at(u, .3, .3), 24); });
// 20 · «طب تريّحه إزاي؟»
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .35 }) + q(320, 690, at(u, .1, .3)); }, { tr: "fade" });
// 21 · meals at fixed times, 3–4 hours apart, no snacks between
shot(21, still(320, 393, 1), function (u, d, t) { var h = [8, 14, 20][Math.min(2, Math.floor(u / .6))];
  return pp() + Z.clock(320, 190, 1.0, h, 0) + Z.plate(160, 480, .8) + G("", Z.plate(480, 480, .8), at(u, .6, .3)) + G("", Z.plate(320, 620, .8), at(u, 1.2, .3)); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 260, 520, 330, "meals", at(u, 0, d + .3)) + chip("3–4 ساعات", 320, 660, OLIVE, at(u, .5, .3), 26); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 260, 520, 330, "meals", 1) + Z.biscuit(500, 160, .55) + cross(500, 160, 1.2, at(u, .1, .5)) + chip("من غير تسالي", 280, 660, ORANGE, at(u, .3, .3), 26); });
// 22 · an early dinner, the stomach empty 12 hours at night
shot(22, still(320, 393, 1), function (u, d, t) { return pp() + Z.clock(320, 230, 1.15, 7, 0) + Z.plate(320, 560, 1.0) + chip("عشا بدري", 320, 690, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([22, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.5), h = 8 + 12 * k; return pp() + Z.moon(140, 140, .8) + Z.clock(330, 400, 1.6, Math.floor(h) % 12, (h % 1) * 60, { arc: [8, 8 + 11.99 * k], arcCol: BLUE }); });
shot([22, 2], camPath([320, 393, 1], [[.1, 1.8, [330, 400, 1.2]]]), function (u, d, t) { return pp() + Z.moon(140, 140, .8) + Z.clock(330, 400, 1.6, 8, 0, { arc: [8, 7.99], arcCol: BLUE }) + big("12", 330, 700, at(u, .3, .5), 80, BLUE) + T("ساعة", 420, 700, 30, BLUE, 800); });
// 23 · walk 10 minutes after eating: the muscles pull the sugar in
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + Z.walker(320, 720, 1.55, {}) + chip("10 دقايق", 470, 160, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([23, 1], camPath([320, 393, 1], [[.0, 1.8, [300, 520, 1.5]]]), function (u, d, t) { return pp() + Z.walker(320, 720, 1.55, { muscle: at(u, .4, .6) }) + label(300, 520, 470, 360, "العضلة بتسحب السكر", OLIVE, at(u, 1.2, .5), 22); });
shot([23, 2], fly([300, 520, 1.5], [320, 393, 1], 1.8), function (u, d, t) { return pp() + panc({ glow: .25 }) + check(320, 650, 1.2, at(u, .8, .6), OLIVE) + chip("مرتاح", 450, 650, OLIVE, at(u, 1.1, .3), 24); }, { tr: "fade" });
// 24 · the recap: four ticks over the resting pancreas
var TIPS = [["مواعيد ثابتة", OLIVE], ["تسالي أقل", ORANGE], ["ليل من غير أكل", BLUE], ["رجلين بتتحرك", OLIVE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k < i || (k === i)) s += chip(TIPS[k][0], 350, 470 + k * 70, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 24) + check(170, 470 + k * 70, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(24, still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 230, .7, { glow: .3 }); }, { tr: "fade" });
for (var ti = 0; ti < 4; ti++) (function (i) { shot([24, i + 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 230, .7, { glow: .3 }) + tips(i, u); }); })(ti);
// 25 · the oddest: the part that makes insulin is under 2 % of the pancreas
shot(25, still(320, 393, 1), function (u, d, t) { return pp() + panc({ islets: .3 }); }, { tr: "fade" });
shot([25, 1], camPath([320, 393, 1], [[.0, 1.8, [320, 380, 1.15]]]), function (u, d, t) { return pp() + panc({ islets: at(u, .1, 1) }) + chip("جزر الإنسولين", 320, 120, ORANGE, at(u, .8, .3), 24); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 300, .9, { islets: 1 }) + big("2%", 320, 660, at(u, .1, .5), 150); }, { tr: "out" });
shot([25, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 300, .9, { islets: 1 }) + big("2%", 320, 660, 1, 150) + chip("بس!", 500, 560, OLIVE, at(u, .1, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook: the man stares at his older self in the mirror; his belly opens on a glowing pancreas; the sand runs twice as fast
  var l0 = LN[0], u = t - l0.start, x = clamp(u / 1.2), s = Z.DEFS;
  var M2 = Z.man(462, 650, 1.5, { old: 1, head: { turn: -.25 } });
  var M1 = Z.man(175, 700, 1.95, { xray: x, glow: x, dimOthers: .15, head: { turn: .3 }, face: { look: [.8, 0], brows: "raised", mouth: u > 1 ? "o" : "neutral" } });
  s += Z.mirror(462, 320, 262, 600, M2.svg) + M1.svg + Z.hourglass(555, 560, .34, { k: (t * .35) % 1, fast: 1 });
  if (x > .3) s += label(175, 585, 150, 250, "البنكرياس", ORANGE, clamp((u - .6) / .5), 30);
  s += G('translate(555 410) scale(' + f(pop(clamp((u - 1.2) / .5))) + ')', '<rect x="-34" y="-24" width="68" height="44" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + N("×2", 0, 12, 30, "#fbf8f1"));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pancreas(90, 110, .26, { glow: .5 + .5 * Math.sin(t * 3) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pancreas(110, 150, .3, { duct: 1, flow: 1 }) + Z.insulin(250, 140, 26, t * 30) + Z.cellDoor(380, 150, .28, { dock: 1, open: 1, sugar: .4 }) + Z.artery(530, 150, .2, { plaque: 1, clot: 1 }) +
    callout("1", 50, 50, ease(u / .3)) + callout("2", 250, 60, ease(u / .3 - .5)) + callout("3", 380, 40, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
