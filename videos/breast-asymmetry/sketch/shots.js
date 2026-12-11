// ── «ليه ناحية من الصدر أكبر من التانية؟» — shots. Drawings in draw.js (BA.*, traced from real pictures, see ../refs/SOURCES.md),
// people from the shared person kit (all women clothed; the doctor is a woman). Camera: the «طب إزاي؟» move — dead still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the drawing: the section
// breathes, the trees sway, fluid drops bob, the women breathe and blink.
var Z = BA, BC = Z.C, ROSE = "#b8545c", MUSD = "#9c3a30", FATC = "#a8761c", MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t, s) { var p = ((t + (s || 0)) % 3.9) / 3.9; return p > .955 ? 1 - Math.sin((p - .955) / .045 * Math.PI) : 1; }
function dash(x1, y1, x2, y2, k) { return G("", '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 8" opacity=".7"/>', clamp(k == null ? 1 : k)); }
function woman(t, o) { var b = { x: 320, y: 470, s: 1.25, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.4) }; for (var k in o) b[k] = o[k];
  b.face = Object.assign({ eyes: blinkAt(t, b.x * .01) }, o.face || {}); return PERSON.front(b).svg; }
// the breast section at panel scale; S places it, P maps a local point of the section to the panel
var SG = [30, 40, .62];
function sag(o, at3) { var a = at3 || SG; return Z.place(a[0], a[1], a[2], Z.sagittal(o || {})); }
function PT(x, y, at3) { var a = at3 || SG; return [a[0] + x * a[2], a[1] + y * a[2]]; }
function lb(pt, lx, ly, txt, col, k, sz) { return label(pt[0], pt[1], lx, ly, txt, col, k, sz || 24); }
var NIP = [52, 575], GLD = [380, 520], FATP = [150, 820], PECP = [620, 450], RIBP = [742, 372], DUCTP = [200, 560], LOBP = [360, 440];
// the mirror: a woman in front of a tall oval mirror, her reflection inside
function mirrorScene(t, o) { o = o || {};
  var me = { x: 190, y: 480, s: 1.2, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: o.brows || "raised", mouth: o.mouth || "o", look: [.7, .1], eyes: blinkAt(t) }, head: { turn: .45, tilt: 4 },
    arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { rel: [40, 100], bend: -1, hand: "relaxed" }] };
  var body = PERSON.front(me).svg;
  return '<ellipse cx="490" cy="740" rx="150" ry="14" fill="' + INK + '" opacity=".15"/><rect x="372" y="96" width="236" height="600" rx="110" fill="#cfdde3"/>' +
    '<clipPath id="mir1"><rect x="372" y="96" width="236" height="600" rx="110"/></clipPath><g clip-path="url(#mir1)" opacity=".8"><g transform="translate(680 60) scale(-1 .9)">' + body + '</g>' +
    '<path d="M400 120 L470 120 L380 300 Z" fill="#fff" opacity=".35"/><path d="M520 140 L560 140 L430 420 L410 420 Z" fill="#fff" opacity=".25"/></g>' +
    '<rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="#7a5a3a" stroke-width="16"/><rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="' + INK + '" stroke-width="2.4"/><rect x="356" y="80" width="268" height="632" rx="126" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + body; }
function lineT(i) { return LN[i].start; }

// 4 · «طب الصدر من جوه شكله إيه؟» — the section appears, a question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", sag(), at(u, 0, .5)) + q(560, 690, at(u, .4, .3)); }, { tr: "fade" });
// 5 · like a small tree: ducts are the branches, lobules the leaves
shot([5, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 650, 1.25 * (0.7 + .3 * at(u, 0, 1)), Z.tree({ grow: .6 + .4 * at(u, 0, 1.2) })) + chip("شجرة صغيرة", 320, 720, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([5, 1], fly(W, [400, 420, 1.0], 1.8), function (u, d, t) { var k = at(u, 0, 1);
  return pp() + Z.place(lerp(320, 155, k), 650, lerp(1.25, .92, k), Z.tree()) + G("", Z.place(480, 650, .9, Z.ductTree({ grow: .4 + .6 * at(u, .3, 1.2) })), at(u, .2, .6)) +
    '<path d="M320 120 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6" opacity="' + f(k) + '"/>' + label(480, 540, 450, 130, "فروع = قنوات اللبن", ORANGE, at(u, 1.2, .5), 22).replace("",""); });
shot([5, 2], still(400, 420, 1.0), function (u, d, t) {
  return pp() + Z.place(155, 650, .92, Z.tree()) + Z.place(480, 650, .9, Z.ductTree()) + '<path d="M320 120 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6"/>' +
    label(480, 540, 450, 130, "فروع = قنوات اللبن", ORANGE, 1, 22) + label(420, 330, 430, 64, "ورق = فصوص", ROSE, at(u, .3, .5), 22) + chip("شجرة", 155, 720, OLIVE, 1) + chip("الصدر من جوه", 480, 720, ROSE, at(u, .5, .3)); });
// 6 · all of it wrapped in soft fat: the section, then a magnified circle on a lobule in its fat
shot([6, 0], fly(W, [200, 520, 1.5], 1.8), function (u, d, t) { return pp() + sag() + lb(PT(FATP[0], FATP[1]), 110, 700, "دهون", FATC, at(u, .9, .5)); }, { tr: "fade" });
shot([6, 1], fly([200, 520, 1.5], W, 1.6), function (u, d, t) { var k = at(u, .1, .7), fat = "";
  for (var i = 0; i < 40; i++) { var x = 120 + (i % 7) * 70 + (Math.floor(i / 7) % 2) * 35, y = 220 + Math.floor(i / 7) * 75 + 3 * Math.sin(t * 1.3 + i); fat += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="32" fill="url(#bafat)" stroke="#b8761c" stroke-width="2"/><ellipse cx="' + (x - 12) + '" cy="' + (y - 12) + '" rx="8" ry="5" fill="#fff" opacity=".7"/>'; }
  return pp() + sag() + G('translate(330 430) scale(' + f(pop(k)) + ') translate(-330 -430)', '<circle cx="330" cy="430" r="210" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="s6"><circle cx="330" cy="430" r="207"/></clipPath><g clip-path="url(#s6)"><rect x="100" y="200" width="460" height="460" fill="#f2c14e"/>' + fat + Z.place(330, 430, 1.1, Z.lobule()) + '</g>') +
    label(330, 380, 330, 160, "فص صغير", ROSE, at(u, .8, .5), 22) + label(190, 560, 120, 700, "دهون طرية", FATC, at(u, 1.1, .5), 22); }, { tr: "fade" });
// 7 · why aren't the two trees the same?
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .85, lob: .8 })) + Z.place(470, 660, .8, Z.ductTree({ grow: 1 })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + q(320, 260, at(u, .2, .3)); }, { tr: "fade" });
// 8 · each grows on its own, from puberty
shot([8, 0], still(W[0], W[1], W[2]), function (u, d, t) { var g = at(u, 0, 1.6); return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .2 + .5 * g, lob: .2 + .5 * g })) + Z.place(470, 660, .8, Z.ductTree({ grow: .2 + .75 * g, lob: .2 + .7 * g })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + chip("لوحدها", 320, 120, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { var g = at(u, 0, 1.2); return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .7, lob: .7 })) + Z.place(470, 660, .8, Z.ductTree({ grow: .95, lob: .9 })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + chip("من أول البلوغ", 320, 120, BLUE, at(u, 0, .3)); });
// 9 · estrogen says "grow"… but each side hears it differently
function e2trees(gL, gR) { return Z.place(170, 660, .8, Z.ductTree({ grow: gL, lob: gL })) + Z.place(470, 660, .8, Z.ductTree({ grow: gR, lob: gR })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1); }
shot([9, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e2trees(.6, .7) + G('translate(320 160) scale(' + f(pop(at(u, .1, .5))) + ') rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("إستروجين", 320, 70, ROSE, at(u, .3, .3)); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1);
  return pp() + e2trees(.6 + .1 * k, .7 + .3 * k) + G('translate(320 160) rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("إستروجين", 320, 70, ROSE, 1) + Z.arrow(270, 230, lerp(270, 190, k), lerp(230, 330, k), ROSE, 5) + Z.arrow(370, 230, lerp(370, 450, k), lerp(230, 330, k), ROSE, 5); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e2trees(.7, 1) + G('translate(320 160) rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("أقل", 170, 400, MUTE, at(u, .1, .3)) + chip("أكتر", 470, 330, ORANGE, at(u, .3, .3)); });
// 10 · like twins eating the same food… one grows taller
function twins(t, k) { return woman(t, { x: 190, y: 500, s: 1.08, outfit: { base: "womanCasual", colors: { shirt: "#a9c3dc", shirtD: "#7f9bb6" } }, face: { mouth: "smile" }, arms: [{ rel: [-20, 110], bend: 1, hand: "relaxed" }, { rel: [34, 60], bend: -1, hand: "open", palm: true }] }) +
  woman(t, { x: 450, y: 500 - 30 * k, s: 1.08 + .12 * k, face: { mouth: k > .5 ? "grin" : "smile" }, arms: [{ rel: [-34, 60], bend: 1, hand: "open", palm: true }, { rel: [20, 110], bend: -1, hand: "relaxed" }] }) +
  Z.bowl(232, 436, .7) + Z.bowl(408, 436 - 14 * k, .7); }
shot([10, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t, 0) + chip("توأم", 320, 120, OLIVE, at(u, .2, .3)) + chip("نفس الأكل", 320, 760, OLIVE, at(u, .8, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1); return pp() + twins(t, k) + dash(80, 284, 600, 284, 1) + dash(80, 284 - 54 * k, 600, 284 - 54 * k, k) + chip("أطول", 560, 200, ORANGE, at(u, .9, .3)); });
// 11 · one side builds more lobules, or stores more fat, or just grows faster
var SL = [-4, 120, .36], SR = [316, 120, .36];
function divider() { return '<path d="M320 100 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6"/>'; }
shot([11, 0], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ lob: 1 + .5 * k }, SR) + divider() + chip("فصوص أكتر", 470, 560, ROSE, at(u, .6, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ fat: 1 + .6 * k, grow: 1 + .06 * k }, SR) + divider() + chip("دهون أكتر", 470, 560, FATC, at(u, .5, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ grow: 1 + .14 * k }, SR) + divider() + chip("أسرع", 470, 560, ORANGE, at(u, .4, .3)) + Z.arrow(400, 650, 400 + 120 * k, 650, ORANGE, 5); });
// 12 · but that's not the whole story… (the cliffhanger before the link line)
shot(12, fly(W, [320, 393, 1.3], 1.4), function (u, d, t) { return pp() + sag() + q(540, 660, at(u, .1, .3), 160); }, { tr: "fade" });
// 13 · the link-in-bio hook (shared): the section blurs, a phone comes up, a finger taps the link
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(sag(), u, { phase: "in", sleeve: "#e9d6c3" }); });
// 14 · back to the breast: the phone drops, the blur clears — what else makes a difference?
shot([14, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(sag(), u, { phase: "out", sleeve: "#e9d6c3" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag() + q(560, 690, at(u, .1, .3)); });
// 15 · the ribs and the muscle underneath aren't perfectly even… so one side sticks out more
shot([15, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 430, 1.05, Z.ribcage({ pec: at(u, .4, .1) > .5 })) + chip("الضلوع والعضلة", 320, 70, INK, at(u, .1, .3)) + label(170, 470, 130, 700, "الضلوع", OLIVE, at(u, .3, .5), 22) + label(470, 230, 520, 700, "العضلة", MUSD, at(u, .7, .5), 22); }, { tr: "fade" });
shot([15, 1], fly(W, [400, 330, 1.4], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + Z.place(320, 430, 1.05, Z.ribcage({ tilt: .07 * k, pec: true })) + chip("مش متساويين", 470, 120, ORANGE, at(u, .6, .3)); });
shot([15, 2], fly([400, 330, 1.4], W, 1.6), function (u, d, t) { return pp() + Z.place(320, 430, 1.05, Z.ribcage({ tilt: .07, pec: true })) + Z.arrow(500, 330, 500 + 90 * at(u, .2, .6), 330, ORANGE, 6) + chip("بارزة أكتر", 540, 290, ORANGE, at(u, .5, .3)); });
// 16 · breastfeeding: if the baby prefers one side, that side grows
shot([16, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag() + chip("الرضاعة", 140, 90, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([16, 1], fly(W, [266, 387, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1.5); return pp() + sag({ milk: k, lob: 1 + .3 * k }) + lb(PT(LOBP[0], LOBP[1]), 260, 160, "لبن", BLUE, at(u, 1.0, .5)); });
shot([16, 2], fly([266, 387, 1.5], W, 1.6), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({ milk: .1 }, SL) + sag({ milk: 1, grow: 1 + .1 * k, lob: 1.3 }, [310, 110, .38]) + divider() + chip("رضاعة أقل", 165, 560, MUTE, at(u, .3, .3)) + chip("رضاعة أكتر", 470, 560, BLUE, at(u, .5, .3)); });
// 17 · even within one month, hormones fill the breast with fluid… the gap grows and shrinks with the cycle
function cal(k, day) { var hl = []; for (var i = 1; i <= day; i++) hl.push(i); return Z.place(470, 600, .6, Z.calendar({ title: "الشهر", hl: hl })); }
shot([17, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [20, 20, .48]) + G("", cal(1, Math.min(28, 1 + Math.floor(u * 9))), at(u, 0, .4)); }, { tr: "fade" });
shot([17, 1], fly(W, [230, 300, 1.5], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + sag({ fluid: k }, [20, 20, .48]) + cal(1, 28) + label(220, 250, 400, 110, "مية", BLUE, at(u, 1.0, .5), 24); });
shot([17, 2], fly([230, 300, 1.5], W, 1.6), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 2.4); return pp() + sag({ fluid: k, grow: 1 + .04 * k }, [20, 20, .48]) + cal(1, 28) + chip(k > .5 ? "يزيد" : "يقل", 470, 380, BLUE, 1); });
// 18 · many think the difference means a problem… no — a small difference is normal
shot([18, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("ناس كتير فاكرة", 320, 90, INK, at(u, .1, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("مشكلة؟", 520, 260, ORANGE, at(u, 0, .3), 28); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("مشكلة؟", 520, 260, MUTE, 1, 28) + cross(520, 260, 1, at(u, 0, .4)) + chip("طبيعي", 520, 360, OLIVE, at(u, .5, .3), 28) + check(430, 360, .6, at(u, .7, .5), OLIVE); });
// 19 · so when should I worry?
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "raised", mouth: "o", look: [.3, -.3] }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { to: [352, 340], bend: -1, hand: "relaxed" }] }) + q(520, 300, at(u, .1, .3)); }, { tr: "fade" });
// 20 · the four signs, one box per chunk
var BX = 290;
function sign(i, k) { var boxes = [[20, 20], [330, 20], [20, 350], [330, 350]], b = boxes[i], inner;
  if (i === 0) inner = Z.place(4, 90, .15, Z.sagittal({})) + Z.place(140, 70, .15, Z.sagittal({ grow: 1.22 })) + Z.arrow(150, 60, 250, 60, ORANGE, 6);
  else if (i === 1) inner = Z.place(-10, -110, .5, Z.sagittal({ lump: 1 }));
  else if (i === 2) inner = Z.place(145, 145, 1.1, Z.peel());
  else inner = Z.place(60, -380, .9, Z.sagittal({})) + '<circle cx="112" cy="138" r="78" fill="none" stroke="' + INK + '" stroke-width="7"/><path d="M168 194 L230 256" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/>';
  var names = ["تغيير مفاجئ", "كتلة جديدة", "زي قشر البرتقان", "الحلمة اتغيرت"];
  var id = "sg" + i, box = '<clipPath id="' + id + '"><rect width="' + BX + '" height="' + BX + '"/></clipPath><rect width="' + BX + '" height="' + BX + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + BX + '" height="' + BX + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return G('translate(' + (b[0] + BX / 2) + ' ' + (b[1] + BX / 2) + ') scale(' + f(pop(k)) + ') translate(' + (-BX / 2) + ' ' + (-BX / 2) + ')', box + chip(names[i], BX / 2, BX - 10, ORANGE, 1)); }
function signs(n, u) { var s = ""; for (var i = 0; i < n; i++) s += sign(i, i === n - 1 ? at(u, 0, .4) : 1); return s; }
shot([20, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(1, u); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(2, u); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(3, u) + Z.place(560, 720, .26, Z.orange()); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(4, u) + Z.place(560, 720, .26, Z.orange()) + chip("أي علامة منهم", 320, 740, INK, at(u, .6, .3)); });
// 21 · then go to the (woman) doctor right away
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect x="330" y="110" width="280" height="330" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + sag({}, [345, 125, .3]) +
  PERSON.front({ x: 210, y: 480, s: 1.25, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.4), face: { mouth: "smile", look: [.6, -.1], eyes: blinkAt(t) }, head: { turn: .3 },
    arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { to: [lerp(300, 372, at(u, .1, .6)), lerp(380, 300, at(u, .1, .6))], bend: -1, hand: "point" }] }).svg + chip("الدكتورة", 470, 520, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 22 · bottom line: a small, long-standing difference… your body; check yourself every month
var TIPS = [["فرق بسيط وثابت", OLIVE], ["ده جسمك", BLUE], ["اكشفي كل شهر", ROSE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 560 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(170, 560 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot([22, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + divider(); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + tips(0, u); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + tips(1, u); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 230, y: 490, s: 1.2, outfit: "woman", face: { look: [-.2, .5] }, head: { nod: .2 }, arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { to: [214, 360], bend: -1, hand: "flat" }] }) +
  Z.place(500, 230, .5, Z.calendar({ title: "كل شهر", hl: [1] })) + chip("يوم ثابت كل شهر", 500, 400, ROSE, at(u, .3, .3)); }, { tr: "fade" });
// 23 · the odd part: the left side is usually the bigger one
shot([23, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + dash(320, 150, 320, 760, at(u, 0, .5)) + chip("اليمين", 130, 220, BLUE, at(u, .3, .3)) + label(372, 300, 520, 220, "الشمال", ROSE, at(u, .6, .5), 24); }, { tr: "fade" });
shot([23, 1], fly(W, [380, 320, 1.4], 1.8), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + dash(320, 150, 320, 760) + chip("اليمين", 130, 220, BLUE, 1) + label(372, 300, 520, 220, "الشمال", ROSE, 1, 24) + chip("غالباً أكبر", 520, 290, ORANGE, at(u, .3, .3)); });
// 24 · because your body was never made to be a mirror image
shot([24, 0], fly([380, 320, 1.4], W, 1.6), function (u, d, t) { return pp() + mirrorScene(t, { mouth: "smile", brows: "neutral" }); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mirrorScene(t, { mouth: "smile", brows: "neutral" }) + chip("مش صورة في مراية", 320, 60, ORANGE, at(u, .2, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-10 -50) scale(.97)', mirrorScene(t));
  else if (li === 1) s += G('translate(-10 -50) scale(.97)', mirrorScene(t, { brows: "worried", mouth: "o" })) + chip("ناحية أكبر", 420, 60, ORANGE, at(t - LN[1].start, .1, .3), 26);
  else { var u = t - LN[2].start, cols = [["#e9d6c3", "#c9b29c"], ["#a9c3dc", "#7f9bb6"], ["#d79b8e", "#b57a6e"], ["#c8d6a8", "#a6b585"], ["#e7c66d", "#c4a24a"]];
    for (var i = 0; i < 5; i++) { var k = at(u, i * .18, .4); if (k <= 0) continue;
      s += G("", PERSON.front({ x: 70 + i * 117, y: 380, s: .72, outfit: { base: "womanCasual", colors: { shirt: cols[i][0], shirtD: cols[i][1] } }, breath: .5 + .5 * Math.sin(t * 1.4 + i), face: { mouth: "smile", eyes: blinkAt(t, i) } }).svg, k); }
    s += chip("كل ست تقريباً", 304, 70, INK, at(u, .9, .3), 28); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.place(30, 88, .14, Z.sagittal({})); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 20, .24, Z.sagittal({})) + Z.place(220, 10, .25, Z.sagittal({ grow: 1.06, fat: 1.3 })) + Z.place(510, 190, .38, Z.ribcage({ tilt: .06, pec: true })) +
    callout("1", 95, 120, ease(u / .3)) + callout("2", 270, 230, ease(u / .3 - .5)) + callout("3", 380, 120, ease(u / .3 - 1)) + callout("4", 560, 200, ease(u / .3 - 1.5));
};
