// ── «عضة البطارية» — shots. Drawings in draw.js (BB.*, traced from real photos, see ../refs/SOURCES.md; approved on the
// review sheet ../review-drawings.jpg), hands and people from the shared person kit. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the drawing:
// electrons run round the wire, bubbles crowd the rod and drift off, the beam arcs, the man breathes, the flame flickers.
var Z = BB, BC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function pt(c, x, y) { var a = (c[3] || 0) * Math.PI / 180; return [c[0] + (x * Math.cos(a) - y * Math.sin(a)) * c[2], c[1] + (x * Math.sin(a) + y * Math.cos(a)) * c[2]]; }
function lab(c, x, y, lx, ly, txt, col, k, sz) { var p = pt(c, x, y); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
function zoomRing(a, b, k) { return G("", Z.line([a, b], MUTE, 2, ' stroke-dasharray="6 5"'), k); }

// ── the episode's compositions (panel units 640 × 786) ──
// the remote held up in one hand, the other hand's finger pressing power again and again; the TV small at the top left
var RH = { x0: 232, y0: 190, x1: 408, y1: 700 }, HH = PERSON.handHold(RH, 1.05, { sleeve: "#8d9256" });
function handRemote(t, o) {
  o = o || {}; var c = (t % .8) / .8, dn = c < .3 ? Math.sin(c / .3 * Math.PI) : 0, off = (1 - dn) * 18, a = -2.25;
  return Z.place(110, 120, .36, Z.tv({ on: o.on || 0 })) + HH.back + Z.place(320, 452, 1.0, Z.remote({ press: dn > .5 ? "power" : null, led: o.led ? o.led * dn : 0, ir: o.ir || 0 })) + HH.front +
    PERSON.handTap([322 - Math.cos(a) * off, 250 - Math.sin(a) * off], a, .9, { sleeve: "#8d9256" });
}
// the back of the remote open, the door aside, a finger pushing the cell out from its − end (lift 0..1)
function backOut(t, lift) {
  var C0 = [250, 420, 1.15], lx = -27 + lift * 120, ly = 126 - lift * 210, la = (-90 + lift * 60) * Math.PI / 180, sc = .5 + lift * .08;
  var tip = pt(C0, lx - 150 * sc * Math.cos(la), ly - 150 * sc * Math.sin(la));
  return Z.place(C0[0], C0[1], C0[2], Z.remoteBack({ lift: lift, oxide: .4 })) + Z.place(530, 600, .85, Z.remoteDoor(), 14) +
    (lift > .05 ? PERSON.handTap([tip[0] - 4, tip[1] + 6], -1.0, .75, { sleeve: "#8d9256" }) : "");
}
var BITE = [320, 380, .9];
function bite(t, o) { o = o || {}; return Z.place(BITE[0], BITE[1], BITE[2], Z.mouthBite(o)); }
// the cell cut down its length, the wire round to the remote's board
var SEC = [200, 400, 1.04];
function section(o) { return Z.place(SEC[0], SEC[1], SEC[2], Z.cellSection(o)); }
// the cell opened in steps
var LAY = [330, 400, .9, -9];
function layers(pk) { return Z.place(LAY[0], LAY[1], LAY[2], Z.cellLayers({ peel: pk }), LAY[3]); }
// the gas cylinder with its hose to the burner
function gasScene(o) { return Z.place(210, 430, .98, Z.butane({ window: o.window || 0, open: o.open || 0 })) + Z.place(500, 420, .72, Z.burner({ on: o.flame || 0 })); }
// the rod's surface, magnified
var ZB = [320, 380, 1.45];
function zoomBig(o) { return Z.place(ZB[0], ZB[1], ZB[2], Z.rodZoom(o)); }
var MET = [320, 380, .92];
function metro(o) { return Z.place(MET[0], MET[1], MET[2], Z.metroDoor(o)); }
var CON = [330, 400, 1.0];
function contacts(o) { return Z.place(CON[0], CON[1], CON[2], Z.contacts(o)); }
// a cell lying on the table, bobbing a little
function cellBob(t, x, y, s, rot, o) { return Z.place(x, y + 5 * Math.sin(t * 1.6), s, Z.aa(o || {}), (rot || 0) + 1.5 * Math.sin(t * 1.1)); }

// 4 · «طب البطارية بتجيب الكهربا منين أصلاً؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 320, 420, 1.55, -14) + q(320, 250, at(u, .3, .3)); });
shot([4, 1], fly(W, [330, 410, 1.25], 1.8), function (u, d, t) { return pp() + cellBob(t, 320, 420, 1.55, -14) + q(320, 250, 1) + chip("كهربا؟", 470, 640, BLUE, at(u, .2, .3)); });
// 5 · zinc case, carbon rod in the middle, black paste round it — the cell opens step by step
shot(5, still(330, 400, 1), function (u, d, t) { return pp() + layers(0) + chip("بطارية عادية", 320, 640, INK, at(u, .2, .3)); });
shot([5, 1], still(330, 400, 1), function (u, d, t) { return pp() + layers(.25 * at(u, 0, .8)) + lab(LAY, -20, -72, 160, 150, "غلاف الزنك", MUTE, at(u, .6, .5)); });
shot([5, 2], fly([330, 400, 1], [450, 360, 1.45], 1.8), function (u, d, t) {
  return pp() + layers(.25 + .75 * at(u, 0, 1.2)) + lab(LAY, 250, 12, 470, 520, "عمود الكربون", ORANGE, at(u, 1.1, .5));
}, { tr: "in" });
shot([5, 3], fly([450, 360, 1.45], [330, 400, 1], 1.8), function (u, d, t) {
  return pp() + layers(1) + lab(LAY, -20, -72, 160, 150, "غلاف الزنك", MUTE, 1) + lab(LAY, 250, 12, 470, 520, "عمود الكربون", ORANGE, 1) + lab(LAY, 140, 60, 300, 640, "العجينة السودا", INK, at(u, .5, .5)) + lab(LAY, 68, -66, 260, 110, "ورق فاصل", OLIVE, at(u, 1.0, .5), 21);
});
// 6 · press the key: the zinc gives off electrons, they run round the remote and back to the rod
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + handRemote(t, { led: 1 }); });
shot([6, 1], fly(W, [140, 470, 1.7], 1.8), function (u, d, t) { return pp() + section({ flow: at(u, 0, 1), ions: 1 }) + label(121, 504, 60, 640, "الزنك", MUTE, at(u, 1.2, .5), 22); }, { tr: "in" });
shot([6, 2], fly([140, 470, 1.7], [380, 420, 1.5], 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + label(410, 380, 520, 300, "الريموت", OLIVE, at(u, 1.0, .5), 24) + chip("إلكترونات", 470, 620, ELEC_COL(), at(u, .3, .3)); });
shot([6, 3], fly([380, 420, 1.5], [230, 180, 1.4], 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + label(200, 140, 90, 130, "العمود", ORANGE, at(u, 1.0, .5), 24); });
function ELEC_COL() { return BC.ELEC; }
// 7 · the battery doesn't hold ready-made power… it makes it on the spot
shot(7, fly([230, 180, 1.4], W, 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + chip("مش كهربا جاهزة", 470, 690, MUTE, at(u, .6, .3), 20); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 4);
  return pp() + '<rect x="106" y="140" width="26" height="550" rx="10" fill="' + ORANGE + '" opacity="' + f(.12 + .1 * gl) + '"/><rect x="268" y="140" width="26" height="550" rx="10" fill="' + ORANGE + '" opacity="' + f(.12 + .1 * gl) + '"/>' +
    section({ flow: 1, speed: 1.3 }) + chip("بتتعمل ساعتها", 470, 690, OLIVE, at(u, .1, .3), 20) + check(590, 690, .5, at(u, .4, .5), OLIVE);
});
// 8 · like the gas cylinder: gas inside, the flame only when you open it
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gasScene({}); });
shot([8, 1], fly(W, [230, 440, 1.3], 1.8), function (u, d, t) { return pp() + gasScene({ window: at(u, 0, .8) }) + label(200, 520, 70, 700, "غاز جوه", BLUE, at(u, .9, .5), 24); });
shot([8, 2], fly([230, 440, 1.3], [480, 400, 1.6], 1.8), function (u, d, t) { return pp() + gasScene({ window: 1 }) + cross(500, 380, .8, at(u, 1.0, .6)); });
shot([8, 3], still(480, 400, 1.6), function (u, d, t) { var k = at(u, .1, .5); return pp() + gasScene({ window: 1, open: k, flame: at(u, .4, .6) }) + chip("لما تفتح", 500, 500, ORANGE, at(u, .7, .3)); });
// 9 · the link in the bio: the explanation blurs, the phone comes up, the finger taps
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + gasScene({ window: 1, open: 1, flame: 1 }), u, { phase: "in" }); });
// 10 · back to the battery: why does it die with stuff still inside?
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + section({ flow: 1 }), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, speed: 1 - .7 * at(u, 0, 1.2) }) + q(470, 250, at(u, .3, .3), 130); });
shot([10, 2], fly(W, [170, 470, 1.6], 1.8), function (u, d, t) { return pp() + section({ flow: 1, speed: .3 }) + label(150, 470, 70, 640, "لسه فيها مواد", INK, at(u, 1.0, .5), 22); });
// 11 · the reaction leaves gas bubbles and leftovers round the rod
shot(11, fly([170, 470, 1.6], W, 1.8), function (u, d, t) { return pp() + section({ flow: 1, gas: .5 * at(u, 0, 1.6) }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, gas: .5 + .5 * at(u, 0, 1) }) + label(222, 520, 310, 590, "فقاقيع غاز", BLUE, at(u, .5, .5), 24) + label(186, 300, 300, 230, "بواقي", MUTE, at(u, .9, .5), 24); });
shot([11, 2], fly(W, [200, 400, 1.9], 1.8), function (u, d, t) { return pp() + section({ flow: 1, gas: 1 }) + label(222, 520, 310, 590, "فقاقيع غاز", BLUE, 1, 24) + label(186, 300, 300, 230, "بواقي", MUTE, 1, 24); });
// 12 · they coat it like a layer, the reaction slows, the remote stops
shot(12, still(ZB[0], ZB[1], 1), function (u, d, t) { return pp() + zoomBig({ clear: 0 }) + label(272, 380, 120, 700, "طبقة", MUTE, at(u, .5, .5), 26); }, { tr: "in" });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, gas: 1, speed: .25 }) + chip("بيبطّأ", 470, 690, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: 0, mood: "frown" }) + cross(150, 200, .9, at(u, .2, .6)); });
// 13 · like a metro door: the people getting off block it, the man outside can't get in
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + metro({ clear: 0 }); });
shot([13, 1], fly(W, [320, 300, 1.5], 1.8), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("نازلين", 320, 140, MUTE, at(u, .8, .3)); });
shot([13, 2], still(320, 300, 1.5), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("سادّين الباب", 320, 140, ORANGE, at(u, .1, .3)); });
shot([13, 3], fly([320, 300, 1.5], [470, 400, 1.45], 1.8), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("سادّين الباب", 320, 140, ORANGE, 1); });
shot([13, 4], still(470, 400, 1.45), function (u, d, t) { return pp() + metro({ clear: 0 }) + cross(478, 330, .7, at(u, .2, .6)); });
// 14 · this is called polarization
shot(14, holdFly([ZB[0], ZB[1], 1], [300, 380, 1.25], .4, 1.8), function (u, d, t) { return pp() + zoomBig({ clear: 0 }) + chip("الاستقطاب", 320, 720, ORANGE, at(u, .2, .3), 28); }, { tr: "fade" });
// 15 · «طب العضة عملت إيه؟» — nothing
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1 }) + q(560, 640, at(u, .3, .3), 120); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1 }) + cross(320, 380, 2.2, at(u, 0, .6)) + chip("ولا حاجة", 320, 700, ORANGE, at(u, .4, .3), 26); });
// 16 · taking it out of the remote… the battery rested
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + backOut(t, .9 * at(u, .1, 1.4)); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + backOut(t, .9); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.place(320, 300, .9, Z.stopwatch({ k: .05 + .2 * at(u, 0, d) })) + '<rect x="40" y="610" width="560" height="14" rx="4" fill="#b9a07a" stroke="' + INK + '" stroke-width="2"/>' + cellBob(t, 320, 568, .9, 0) + chip("بترتاح", 320, 700, OLIVE, at(u, .3, .3), 24);
});
// 17 · the gas escapes, fresh paste reaches the rod… the crowd clears
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ gas: 1, rest: .5 * at(u, 0, 1.6) }); });
shot([17, 1], fly(W, [210, 420, 1.6], 1.8), function (u, d, t) { return pp() + section({ gas: 1, rest: .5 + .5 * at(u, 0, 1.4) }) + label(250, 460, 470, 640, "عجينة جديدة", OLIVE, at(u, 1.0, .5), 22); });
shot([17, 2], still(ZB[0], ZB[1], 1), function (u, d, t) { return pp() + zoomBig({ clear: at(u, 0, 1.6) }); }, { tr: "in" });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + metro({ clear: at(u, .1, 2.2) }) + chip("الزحمة خفّت", 320, 140, OLIVE, at(u, 1.2, .3)); }, { tr: "out" });
// 18 · taking it out and back wiped the dirt off its ends
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + contacts({ wipe: 0 }) + label(150, 400, 190, 600, "وسخ وصدا", MUTE, at(u, .4, .5), 24); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + contacts({ wipe: at(u, 0, 1.6) }) + chip("اتمسحت", 320, 640, OLIVE, at(u, 1.3, .3)); });
shot([18, 2], fly(W, [240, 400, 1.7], 1.8), function (u, d, t) { return pp() + contacts({ wipe: 1 }) + chip("اتمسحت", 320, 640, OLIVE, 1); });
// 19 · the remote isn't greedy: a tiny bit of power is enough… so it works again
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + handRemote(t, { led: 1, ir: .7 }) + chip("مش طماع", 500, 120, OLIVE, at(u, .3, .3)); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, speed: .45 }) + chip("شوية صغيرين", 470, 690, ORANGE, at(u, .2, .3), 20); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: at(u, .1, .5), ir: 1, mood: "grin", press: "power" }); });
// 20 · try it: two minutes without biting
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.25, Z.stopwatch({ k: .67 * at(u, 0, 3.5) })) + cellBob(t, 320, 640, 1.0, 0); });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.25, Z.stopwatch({ k: .2 + .47 * at(u, 0, d) })) + cellBob(t, 320, 640, 1.0, 0) + chip("دقيقتين", 320, 740, ORANGE, at(u, .1, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + inset(320, 360, 230, Z.place(-20, 20, .78, Z.mouthBite({ bite: 1 })), at(u, 0, .5)) + cross(320, 360, 2.4, at(u, .4, .6)) + chip("من غير عض", 320, 720, ORANGE, at(u, .3, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: at(u, .2, .5), ir: 1, mood: "grin", press: "power" }); });
// 21 · the myth: biting charges the battery. No… and biting itself is dangerous
function bolt(x, y, s, k) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * pop(k)) + ')', '<path d="M8 -40 L-18 6 L0 6 L-8 40 L20 -8 L2 -8 Z" fill="#e2b23a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: .6 }); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + bolt(550, 80, 1.2, at(u, .1, 1)) + chip("بتشحن؟", 420, 70, MUTE, at(u, .3, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + bolt(550, 80, 1.2, 1) + cross(550, 80, 1.0, at(u, 0, .5)); });
shot([21, 3], fly(W, [330, 380, 1.7], 1.8), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + chip("خطر", 330, 480, "#c0392b", at(u, .9, .3), 28); });
// 22 · a leak, or teeth that break the case: the fluid inside is caustic, the family of drain cleaner
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: at(u, 0, 1.6) }); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: 1, dent: at(u, 0, .8) }) + label(290, 270, 200, 120, "الغلاف اتجرح", ORANGE, at(u, .7, .5), 22); });
shot([22, 2], fly(W, [420, 300, 1.5], 1.8), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: 1, dent: 1 }) + chip("كاوي", 460, 420, "#c0392b", at(u, .9, .3), 26); });
shot([22, 3], fly([420, 300, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + cellBob(t, lerp(300, 200, k), lerp(330, 300, k), lerp(1.5, 1.3, k), lerp(-12, -20, k), { leak: 1, dent: 1 }) + Z.place(lerp(780, 470, at(u, .3, 1.2)), 520, .95, Z.drainer({})); });
shot([22, 4], fly(W, [470, 520, 1.5], 1.8), function (u, d, t) { return pp() + cellBob(t, 200, 300, 1.3, -20, { leak: 1, dent: 1 }) + Z.place(470, 520, .95, Z.drainer({})) + chip("تسليك البلاعات", 470, 760, INK, at(u, .9, .3), 20); });
// 23 · the published case: an 11-month-old, a leaked battery's fluid, a burnt oesophagus
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 390 + 4 * Math.sin(t * 1.2), 1.4, Z.caseCard({}), -3); });
shot([23, 1], fly(W, [320, 430, 1.4], 1.8), function (u, d, t) { return pp() + Z.place(320, 390 + 4 * Math.sin(t * 1.2), 1.4, Z.caseCard({}), -3); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(230, 410, 1.0, Z.throat({ drop: 1 })) + label(226, 160, 400, 120, "المريء", ORANGE, at(u, .4, .5), 24); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(230, 410, 1.0, Z.throat({ burn: at(u, 0, 1.2), drop: 1 })) + label(226, 160, 400, 120, "المريء", ORANGE, 1, 24); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.place(230, 410, 1.0, Z.throat({ burn: 1, drop: 1 })) + inset(490, 260, 120, Z.place(0, 0, .8, Z.burnZoom({})), at(u, .1, .6)) + zoomRing([222, 330], [380, 280], at(u, .3, .4)) + chip("حرق", 490, 420, "#c0392b", at(u, .6, .3), 26);
});
// 24 · bottom line: take it out, a minute, put it back… if it dies again, replace it
function frame4(i, k, inner, cap, col) { var x = 40 + (i % 2) * 290, y = 60 + Math.floor(i / 2) * 330, kk = pop(k); if (kk <= 0) return "";
  return G('translate(' + f(x + 135) + ' ' + f(y + 140) + ') scale(' + f(kk) + ') translate(' + f(-x - 135) + ' ' + f(-y - 140) + ')',
    '<rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10" fill="#f6f0e1" stroke="' + INK + '" stroke-width="2.4"/>' + '<clipPath id="f4' + i + '"><rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10"/></clipPath><g clip-path="url(#f4' + i + ')">' + inner + '</g>' +
    chip(cap, x + 135, y + 300, col, 1, 20) + '<circle cx="' + (x + 24) + '" cy="' + (y + 26) + '" r="16" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(String(i + 1), x + 24, y + 33, 20, "#fff", 900)); }
function slot(i, k) { var x = 40 + (i % 2) * 290, y = 60 + Math.floor(i / 2) * 330; return G("", '<rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10" fill="none" stroke="' + MUTE + '" stroke-width="2" stroke-dasharray="8 7"/>' + T(String(i + 1), x + 135, y + 160, 60, "#cfc3a8", 900), clamp(k)); }
function recap(t, n, ku) {
  var s = ""; for (var i = n; i < 4; i++) s += slot(i, 1);
  if (n >= 1) s += frame4(0, n === 1 ? ku : 1, Z.place(175, 210, .45, Z.remoteBack({ lift: .6 + .1 * Math.sin(t * 2) })), "شيلها", OLIVE);
  if (n >= 2) s += frame4(1, n === 2 ? ku : 1, Z.place(465, 195, .62, Z.stopwatch({ k: (t * .1) % 1 })), "دقيقة", BLUE);
  if (n >= 3) s += frame4(2, n === 3 ? ku : 1, Z.place(175, 540, .45, Z.remoteBack({ lift: 0 })) + check(250, 430, .7, 1, OLIVE), "رجّعها", OLIVE);
  if (n >= 4) s += frame4(3, n === 4 ? ku : 1, Z.place(465, 520, .62, Z.aa({}), -20 + 3 * Math.sin(t * 2)) + T("جديدة", 465, 600, 24, ORANGE, 800), "غيّرها", ORANGE);
  return s;
}
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + slot(0, at(u, 0, .4)) + slot(1, at(u, .1, .4)) + slot(2, at(u, .2, .4)) + slot(3, at(u, .3, .4)) + chip("من الآخر", 320, 380, INK, at(u, .4, .3), 30); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 1, at(u, 0, .4)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 2, at(u, 0, .4)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 3, at(u, 0, .4)); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 3, 1) + chip("فصلت تاني؟", 465, 530, MUTE, at(u, .1, .3)); });
shot([24, 5], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 4, at(u, 0, .4)); });
// 25 · the oddest: a toy's "dead" battery runs a remote for months
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 320, 400, 1.5, -8) + chip("خلصت؟", 320, 640, MUTE, at(u, .4, .3), 26); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.2, Z.toyCar({})) + cellBob(t, 320, 600, .8, 0) + chip("خلصت في اللعبة", 320, 700, MUTE, at(u, .2, .3)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, 1.2), x = lerp(200, 360, k);
  return pp() + Z.place(320, 200, .9, Z.toyCar({})) + cellBob(t, x, 520, .8, 0) + Z.place(530, 540, .55, Z.remote({ ir: at(u, 1.1, .3), led: at(u, 1.1, .3) })) + chip("شهور", 320, 720, OLIVE, at(u, 1.3, .3), 28);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
function fitCard(s) { return G('translate(35 0) scale(.84)', s); }
SCENE.intro = function (svg, t, li) {
  // line 0, four beats on its words: the remote won't work · battery out · the bite · battery back in
  // line 1: it works — the man on the sofa, the TV on · line 2: not the teeth — something inside
  var s = Z.DEFS, L0 = LN[0], tx = L0.text || "";
  function beat(w) { var i = tx.indexOf(w); return L0.start + (L0.end - L0.start) * (i < 0 ? 0 : i / tx.length); }
  if (li === 0) {
    var b1 = beat("طلّعت"), b2 = beat("عضّيتها"), b3 = beat("ورجّعتها");
    if (t < b1) s += fitCard(Z.place(110, 120, 1, "") + handRemote(t, {}) + cross(110, 112, .9, ease((t - L0.start - .4) / .4)));
    else if (t < b2) s += fitCard(backOut(t, .8 * ease((t - b1) / .7)));
    else if (t < b3) s += fitCard(Z.place(320, 380, .92, Z.mouthBite({ bite: .3 + .7 * ease((t - b2) / .3), crunch: ease((t - b2 - .2) / .3) })));
    else s += fitCard(backOut(t, .8 * (1 - ease((t - b3) / .6))));
  } else if (li === 1) s += fitCard(Z.couch({ on: ease((t - LN[1].start) / .4), ir: 1, mood: "grin", press: "power" }));
  else {
    var u = t - LN[2].start;
    s += fitCard(Z.place(170, 250, .5, Z.mouthBite({ bite: 1 })) + cross(170, 250, 1.6, ease(u / .5)) + Z.place(470, 420, .78, Z.cellSection({ flow: ease((u - 1) / .6) })) + q(340, 330, ease((u - 1.2) / .3), 120));
  }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.place(90, 150, .4, Z.aa({ dent: 1, flat: true }), -30 + 6 * Math.sin(t * 2)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(150, 150, .38, Z.cellLayers({}), -9) + Z.place(380, 140, .5, Z.rodZoom({ clear: .3 + .3 * Math.sin(t * .8) })) + Z.place(530, 150, .3, Z.stopwatch({ k: (t * .1) % 1 })) +
    callout("1", 70, 70, ease(u / .3)) + callout("2", 250, 80, ease(u / .3 - .5)) + callout("3", 400, 250, ease(u / .3 - 1)) + callout("4", 560, 250, ease(u / .3 - 1.5));
};
