// ── «تكيّس المبايض… مش ذنبها» — shots. Drawings in draw.js (PC.*, traced from real pictures, ../refs/SOURCES.md); people from
// the shared person kit, posed from real photos (the table, sitting up in bed, the sofa, the counter, walking, the doctor).
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out.
var Z = PC, P = PERSON;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkE(t, seed, open) { var p = ((t + (seed || 0)) % 3.9) / 3.9, b = p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; return (open == null ? 1 : open) * (1 - b); }
function br(t, seed) { return (Math.sin(t * 1.6 + (seed || 0)) + 1) / 2; }
function box(x, y, w, h, inner, k, cap) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + Math.round(x) + "_" + Math.round(y);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + (cap ? T(cap, w / 2, -10, 18, INK, 800) : "")); }
function uparrow(x, y, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return G("", Z.line([[x, y + 40], [x, y + 6]], col, 5) + '<path d="M' + (x - 12) + ' ' + (y + 14) + ' L' + x + ' ' + (y - 6) + ' L' + (x + 12) + ' ' + (y + 14) + ' Z" fill="' + col + '"/>', k); }

// ── the people scenes (poses from real photos) ──
function dinner(t, o) { o = o || {}; var fl = 760, s = 1.05, top = fl - 172 * s, hy = fl - 118 * s, mx = 190, wx = 450, b = Math.sin(t * 2.2);
  var m = P.front({ x: mx, y: hy, s: s, legs: "sit", outfit: "casual", breath: br(t), head: { turn: .15, nod: .15 + .05 * b }, face: { mouth: "smile", look: [.2, .4], eyes: blinkE(t, 0) },
    arms: [{ to: [mx - 30, top - 6 - 6 * Math.max(0, b)], hand: "fist", bend: 1, rot: 20 }, { to: [mx + 34, top - 4], hand: "relaxed", bend: -1, rot: 160 }] });
  var gh = P.front({ x: wx, y: hy, s: s, legs: "sit", outfit: { base: "woman" } }).joints.head, sad = o.sad == null ? 1 : o.sad;
  var w = P.front({ x: wx, y: hy, s: s, legs: "sit", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: -.15, tilt: 6, nod: .2 }, face: { brows: sad > .5 ? "worried" : "neutral", mouth: sad > .5 ? "frown" : "neutral", look: [-.2, .6], eyes: blinkE(t, 1.3, .8) },
    arms: [{ to: [gh[0] - 6, gh[1] + 52], hand: "fist", bend: 1, rot: -80, front: true }, { to: [wx + 36, top - 4], hand: "relaxed", bend: -1, rot: 160 }] });
  return Z.chair(mx, fl, s) + Z.chair(wx, fl, s) + m.svg + w.svg + Z.tableFront(70, fl, 500, s) + Z.plate(mx, top + 14, 1.15, 1) + Z.plate(wx, top + 14, 1.15, 1);
}
function bedTired(t, o) { o = o || {}; var fl = 740, s = 1.1, cx = 300, hy = fl - 150 * s;
  var ob = { x: cx, y: hy, s: s, legs: "sit", slump: .45, outfit: { base: "woman", colors: { shirt: "#a9c3dc", shirtD: "#7f9bb6" } }, breath: br(t), head: { tilt: 8 + 2 * Math.sin(t * .9), turn: .2, nod: .1 }, face: { eyes: blinkE(t, 0, .3), brows: "worried", mouth: o.yawn && (t % 4) < 1.4 ? "yawn" : "frown", tired: true } };
  var gh = P.front(ob).joints.head; ob.arms = [{ to: [cx - 40 * s, hy + 6 * s], hand: "relaxed", bend: 1, rot: 70 }, { to: [gh[0] + 23 * s, gh[1] - 13 * s], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  var p = P.front(ob), g = "";
  g += Z.solid(Z.rectP(70, fl - 430 * s, 460, 250 * s, 18), "#c9a98a", 2.2, "pcs") + [1, 2, 3].map(function (i) { return Z.line([[90, fl - 430 * s + i * 60 * s], [510, fl - 430 * s + i * 60 * s]], "#a88a6c", 2); }).join("");
  g += Z.solid(Z.ell(190, fl - 205 * s, 90, 40, 20, -8, .06, 2), "#f6f2ea", 2, "pcs") + Z.solid(Z.ell(410, fl - 205 * s, 90, 40, 20, 8, .06, 3), "#f6f2ea", 2, "pcs");
  var bl = Z.solid([[40, fl - 160 * s], [170, fl - 175 * s], [300, fl - 165 * s], [440, fl - 178 * s], [560, fl - 160 * s], [575, fl - 20], [25, fl - 20]], "#f3efe6", 2.4, "pcs") + Z.line([[200, fl - 150 * s], [260, fl - 60]], "#d9d1c0", 2) + Z.line([[380, fl - 150 * s], [420, fl - 70]], "#d9d1c0", 2);
  return g + p.svg + bl + '<rect x="540" y="' + (fl - 175) + '" width="100" height="175" fill="#8a6040" stroke="#2a2016" stroke-width="2"/>' + Z.clock(590, fl - 218, 1.3, 8, 0);
}
function sofa(t, hold) { var fl = 740, s = 1.0, y = fl - 114 * s, wx = 395, mx = 255, h = clamp(hold || 0);
  var wo = { x: wx, y: y, s: s, legs: "sit", slump: .5, outfit: { base: "woman" }, breath: br(t, 2), head: { tilt: 8, turn: -.25, nod: .2 - .1 * h }, face: { eyes: blinkE(t, 2, .55), brows: "worried", mouth: h > .8 ? "neutral" : "frown", look: [-.2 - .4 * h, .6 - .4 * h] } };
  var gh = P.front(wo).joints.head; wo.arms = [{ to: [wx - 24, y + 10], hand: "relaxed", bend: 1, rot: 20 }, { to: [gh[0] + 23, gh[1] - 13], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  var tg = [lerp(mx + 34, wx - 30, h), lerp(y + 6, y + 4, h)];
  var man = P.front({ x: mx, y: y, s: s, legs: "sit", outfit: "casual", breath: br(t), head: { tilt: 8, turn: .45 }, face: { brows: "worried", mouth: "smile", look: [.8, .3], eyes: blinkE(t, .7) },
    arms: [{ to: [mx - 34, y + 6], hand: "relaxed", bend: 1, rot: 80 }, { to: tg, hand: "relaxed", bend: -1, front: true, rot: lerp(100, 10, h) }] });
  return P.sofaFront(320, fl, 470, s) + P.front(wo).svg + man.svg;
}
function cook(t) { var fl = 760, s = 1.0, top = fl - 190 * s, hy = fl - 208 * s, c = Math.max(0, Math.sin(t * 6)) * 10;
  var m = P.front({ x: 210, y: hy, s: s, legs: "stand", outfit: { base: "casual" }, breath: br(t), head: { turn: .2, nod: .25 }, face: { mouth: "smile", look: [.1, .7], eyes: blinkE(t, .3) }, arms: [{ to: [180, top - 4], hand: "fist", bend: 1, rot: 10 }, { to: [242, top - 6 - c], hand: "fist", bend: -1, rot: 170 }] });
  var w = P.front({ x: 430, y: hy, s: s, legs: "stand", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: -.3, nod: .1, tilt: 3 * Math.sin(t) }, face: { mouth: "smile", look: [-.6, .3], eyes: blinkE(t, 1.7) }, arms: [{ to: [398, top - 6], hand: "relaxed", bend: 1, rot: 20 }, { to: [462, top - 6], hand: "relaxed", bend: -1, rot: 160 }] });
  var knife = Z.line([[246, top - 8 - c], [262, top - 20 - c]], "#3a2a20", 6) + Z.line([[262, top - 20 - c], [300, top - 12 - c]], "#d5dadd", 6);
  return m.svg + knife + w.svg + Z.counter(60, fl, 520, s);
}
// walking: a gait cycle from real side-view photos (heel strike with a straight front leg, toe-off with a soft knee, the swing
// knee bending most mid-swing, the arms swinging against the legs)
function gaitLeg(p) { p = ((p % 6.283) + 6.283) % 6.283; if (p < Math.PI) { var k = p / Math.PI; return { hip: lerp(18, -15, k), knee: 3 + 10 * k * k, ankle: lerp(-10, 22, k * k) }; }
  var u = (p - Math.PI) / Math.PI; return { hip: lerp(-15, 18, ease(u)), knee: 14 + 46 * Math.sin(u * Math.PI) * (1 - .3 * u), ankle: lerp(22, -10, u) }; }
function gait(ph) { var a = gaitLeg(ph), b = gaitLeg(ph + Math.PI); return { legs: [a, b], arms: [{ sh: -.85 * a.hip, el: 12 + .3 * Math.max(0, -a.hip), hand: "relaxed" }, { sh: -.85 * b.hip, el: 12 + .3 * Math.max(0, -b.hip), hand: "relaxed" }] }; }
function walkers(t, u) { var fl = 720, ph = t * 3.4, dx = 30 * u;
  function wk(x, out, g, face) { var o = Object.assign({ x: x, s: 1, dir: 1, lean: 2, outfit: out, breath: .5, head: { tilt: -2 }, face: face }, g); o.y = P.sideHipY(o, fl); return P.side(o).svg; }
  var trees = ""; for (var i = 0; i < 5; i++) { var tx = ((i * 190 - t * 40) % 950 + 950) % 950 - 120; trees += Z.solid(Z.ell(tx, fl - 250, 60, 70, 18, 0, .2, i), "#8f9a62", 2, "pcs") + '<rect x="' + (tx - 8) + '" y="' + (fl - 190) + '" width="16" height="190" fill="#8a6040" stroke="#2a2016" stroke-width="2"/>'; }
  var tiles = ""; for (var j = 0; j < 9; j++) { var px = ((j * 90 - t * 40) % 810 + 810) % 810 - 80; tiles += Z.line([[px, fl + 4], [px - 30, fl + 90]], "#bfb294", 2); }
  return trees + '<rect x="-20" y="' + (fl + 2) + '" width="680" height="120" fill="#d8cdb3"/>' + tiles + Z.line([[-20, fl + 2], [660, fl + 2]], INK, 2) +
    wk(230 + dx, { base: "woman" }, gait(ph + 2.2), { mouth: "smile", eyes: blinkE(t, .4) }) + wk(400 + dx, { base: "home", colors: { shirt: "#c9a77c", shirtD: "#a5845c", pants: "#4b5a6e", pantsD: "#38445a" }, feet: "shoes" }, gait(ph), { mouth: "smile", eyes: blinkE(t, 1.1) });
}
function doctor(t) { var fl = 760, s = .95, y = fl - 114 * s, dx = 500, pt = Math.sin(t * 1.5) * 6;
  var doc = P.front({ x: dx, y: fl - 208 * s, s: s, legs: "stand", outfit: { base: "doctor", tie: false, hair: "long", fem: true }, breath: br(t), head: { turn: -.35 }, face: { mouth: "smile", look: [-.6, -.2], eyes: blinkE(t, .5) }, arms: [{ to: [360 + pt, fl - 470 + pt], hand: "point", straight: true, front: true }, { to: [dx + 46 * s, fl - 200 * s], hand: "relaxed", bend: 1, rot: 95 }] });
  var w = P.front({ x: 150, y: y, s: s, legs: "sit", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: .3 }, face: { look: [.6, -.3], eyes: blinkE(t, 1.4) }, arms: [{ to: [130, y + 8], hand: "relaxed", bend: 1, rot: 60 }, { to: [172, y + 8], hand: "relaxed", bend: -1, rot: 120 }] }),
      m = P.front({ x: 300, y: y, s: s, legs: "sit", outfit: "casual", breath: br(t, 2), head: { turn: .4 }, face: { look: [.6, -.4], eyes: blinkE(t, 2.2) }, arms: [{ to: [268, y + 8], hand: "relaxed", bend: 1, rot: 60 }, { to: [330, y + 8], hand: "relaxed", bend: -1, rot: 120 }] });
  return Z.screen(320, 170, .95, Z.usFan(320, 160, .9, t)) + Z.chair(150, fl, s) + Z.chair(300, fl, s) + Z.chairFront(150, fl, s) + Z.chairFront(300, fl, s) + w.svg + m.svg + doc.svg;
}
// her face close up: acne, chin hair, the thinning hair in an inset
var FS = 4.4;
function faceClose(t, o) { o = o || {}; var s = FS, p = P.front({ x: 320, y: 300 + 166 * s, s: s, outfit: { base: "woman" }, legs: "stand", breath: br(t), head: { tilt: 2 * Math.sin(t * .8) }, face: { brows: "worried", mouth: o.mouth || "frown", look: [0, .3], eyes: blinkE(t, 0, o.eyes || 1) } }), h = p.joints.head, u = s, g = p.svg;
  var ac = clamp(o.acne || 0), ch = clamp(o.chin || 0);
  [[-.42, .1], [-.35, .28], [-.5, .3], [.4, .14], [.33, .3], [.48, .25], [-.2, .52], [.18, .5], [.02, .62]].forEach(function (q2, i) { if (i / 9 > ac) return; var x = h[0] + q2[0] * 37 * u, y = h[1] + q2[1] * 52 * u; g += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 + 4 * Z.rnd(i)) + '" fill="#d0675c" opacity=".85"/><circle cx="' + f(x - 2) + '" cy="' + f(y - 2) + '" r="2.4" fill="#f7d8c4"/>'; });
  for (var i = 0; i < 22; i++) { if (i / 22 > ch) break; var x = h[0] + (-.25 + .5 * Z.rnd(i + 30)) * 37 * u, y = h[1] + (.44 + .08 * Z.rnd(i + 40)) * 52 * u; g += Z.line([[x, y], [x + 4 - 8 * Z.rnd(i), y + 10], [x + 6 - 12 * Z.rnd(i + 2), y + 20]], "#2f2219", 2.8); }
  return { svg: g, h: h };
}
function scalp(k, t) { var sc = '<rect width="190" height="170" fill="#f0cdb5"/>'; for (var j = 0; j < 40; j++) { var hx = 20 + 150 * Z.rnd(j + 60), thin = hx > 60 && hx < 130; if (thin && j % 3) continue; var sw = 3 * Math.sin(t * 1.2 + j);
  sc += Z.line([[hx, 160], [hx + 6 - 12 * Z.rnd(j) + sw * .5, 90], [hx + 10 - 20 * Z.rnd(j + 1) + sw, 20]], "#3b2519", thin ? 1.2 : 3); } return box(18, 70, 190, 170, sc, k, "شعر الراس بيخف"); }
function necklace(t) { var g = "", n = 13; for (var i = 0; i < n; i++) { var u = i / (n - 1), x = 20 + 150 * u, y = 40 + 70 * Math.sin(u * Math.PI) + 2 * Math.sin(t * 1.5 + i); g += Z.solid(Z.ell(x, y, 9, 9, 14), "#f4f1ea", 1.6, "pcs") + '<circle cx="' + f(x - 3) + '" cy="' + f(y - 3) + '" r="2.4" fill="#fff"/>'; }
  return Z.line([[20, 40], [95, 112], [170, 40]], "#b8a98a", 1.4) + g; }
function tenWomen(t, k) { var g = ""; for (var i = 0; i < 10; i++) { var x = 70 + (i % 5) * 125, y = 360 + Math.floor(i / 5) * 290, hi = i === 7;
  var p = P.front({ x: x, y: y, s: .42, legs: "stand", outfit: hi ? { base: "woman", colors: { shirt: "#bd552f", shirtD: "#93401f" } } : { base: "woman", colors: { shirt: "#cfc4ae", shirtD: "#a99d86", pants: "#9a9587", pantsD: "#7f7a6d" } }, breath: br(t, i), face: { eyes: blinkE(t, i), mouth: hi ? "neutral" : "smile" } });
  g += (hi ? '<circle cx="' + x + '" cy="' + (y - 40) + '" r="' + f(95 * pop(k)) + '" fill="#f2b23a" opacity=".22"/>' : "") + G("", p.svg, hi ? 1 : .8); } return g; }

// ── shots ──
var UT = [320, 300, .98], OVC = [330, 400, 1.55];
function uterus(t, o) { return Z.uterusFront(UT[0], UT[1], UT[2], o); }
// 4 · «اسمها تكيّس المبايض» — the uterus, tubes and ovaries; fly to the ovary; one woman in ten
shot(4, still(320, 393, 1), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + label(552, 382, 520, 560, "المبيض", ORANGE, at(u, .3, .5), 26) + label(88, 382, 130, 560, "المبيض", ORANGE, at(u, .6, .5), 26) + label(320, 420, 320, 690, "الرحم", OLIVE, at(u, 1.0, .5), 24); }, { tr: "fade" });
shot([4, 1], fly([320, 393, 1], [552, 382, 1.9], 1.8), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + label(552, 382, 520, 470, "المبيض", ORANGE, 1, 22); });
shot([4, 2], still(320, 393, 1), function (u, d, t) { return pp() + tenWomen(t, at(u, .3, .6)) + chip("1 من كل 10", 320, 80, ORANGE, at(u, .2, .4), 26); }, { tr: "out" });
// 5 · «طب إيه اللي بيحصل جوه؟» — into the ovary
shot(5, fly([552, 382, 1.2], [552, 382, 2.4], 1.6), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + q(150, 220, at(u, .3, .3)); }, { tr: "in" });
// 6 · a healthy month: one follicle grows, ripens and leaves
shot(6, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(OVC[0], OVC[1], OVC[2], { dom: .25 }) + label(330, 270, 420, 130, "المبيض من جوه", OLIVE, at(u, .3, .5), 24); }, { tr: "in" });
shot([6, 1], camPath([320, 393, 1], [[.2, 1.8, [250, 410, 1.5]]]), function (u, d, t) { return pp() + Z.ovaryCut(OVC[0], OVC[1], OVC[2], { dom: .25 + .7 * at(u, 0, d) }) + label(220, 410, 150, 640, "بويضة بتكبر", ORANGE, at(u, .6, .5), 24); });
shot([6, 2], fly([250, 410, 1.5], [320, 393, 1], 1.8), function (u, d, t) { var k = at(u, .2, d); return pp() + Z.ovaryCut(370, 430, 1.3, { dom: 1, ovulate: k }) + label(205, 318, 170, 150, "البويضة خرجت", ORANGE, at(u, d - .4, .4), 24); });
// 7 · but here the hormones get mixed up: many start, all stop halfway
shot(7, still(320, 393, 1), function (u, d, t) { var k = at(u, .2, 1.6); return pp() + Z.ovaryCut(320, 400, lerp(1.55, 1.3, k), { pcos: k, stop: .2 }) + chip("الهرمونات", 320, 110, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([7, 1], still(320, 400, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: .2 + .8 * at(u, 0, d) }); });
shot([7, 2], fly([320, 400, 1], [200, 340, 1.6], 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + label(180, 330, 150, 160, "وقفت في نص الطريق", ORANGE, at(u, .8, .5), 22); });
// 8 · lined up in the ovary… like a string of pearls (and how it looks on a scan)
shot(8, fly([200, 340, 1.6], [320, 400, 1], 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + box(430, 600, 190, 160, Z.usFan(95, 60, 1, t), at(u, 1.2, .5), "شكلها في السونار"); });
shot([8, 1], still(320, 400, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + box(430, 600, 190, 160, Z.usFan(95, 60, 1, t), 1, "شكلها في السونار") + box(22, 600, 190, 160, necklace(t), at(u, .1, .5), "عقد لولي"); });
// 9 · the ovary makes too many male hormones
shot(9, camPath([320, 393, 1], [[.6, 1.8, [320, 330, 1.25]]]), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: at(u, .1, 1) }) + G("", Z.testo(300, 170, 1.5, 0), at(u, .6, .6)) + chip("هرمونات ذكورة", 320, 300, ORANGE, at(u, 1.0, .4)); }, { tr: "fade" });
shot([9, 1], still(320, 330, 1.25), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: 1 }) + Z.testo(300, 170, 1.5, 0) + chip("تستوستيرون", 320, 300, ORANGE, 1) + uparrow(500, 140, ORANGE, at(u, .1, .4)) + uparrow(540, 160, ORANGE, at(u, .3, .4)); });
// 10 · «طب والوزن ماله؟» — back at the table
shot(10, still(320, 430, 1.05), function (u, d, t) { return pp() + dinner(t) + q(540, 260, at(u, .2, .3)); }, { tr: "out" });
// 11 · insulin resistance: insulin knocks on the cell's door, and nobody answers
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: at(u, .1, .8), open: at(u, 1.0, .8) }) + chip("الطبيعي: الباب يفتح", 320, 680, OLIVE, at(u, .5, .4), 20) + label(210, 270, 120, 120, "الإنسولين", ORANGE, at(u, .4, .5), 22) + label(420, 410, 520, 120, "باب السكر", OLIVE, at(u, .8, .5), 22); }, { tr: "in" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("مقاومة الإنسولين", 320, 680, BLUE, at(u, .1, .4), 22); });
shot([11, 2], fly([320, 393, 1], [420, 360, 1.5], 1.8), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("الباب مقفول", 420, 470, ORANGE, at(u, .6, .4), 20) + cross(420, 380, .8, at(u, 1.0, .5)); });
// 12 · so the body pumps more insulin… it stores fat and raises male hormones
shot(12, fly([420, 360, 1.5], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("إنسولين أكتر", 320, 110, ORANGE, at(u, .4, .4)); });
shot([12, 1], camPath([320, 393, 1], [[.3, 1.8, [320, 360, 1.3]]]), function (u, d, t) { return pp() + Z.fatCells(320, 360, 1, { fill: .5 + .45 * at(u, 0, d) }) + label(320, 360, 450, 690, "خلية دهون بتتملي", ORANGE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([12, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: 1 }) + Z.testo(300, 170, 1.5, 0) + uparrow(500, 140, ORANGE, at(u, .1, .4)) + chip("هرمونات ذكورة أكتر", 320, 300, ORANGE, at(u, .2, .4), 20); }, { tr: "fade" });
// 13 · the cliffhanger: this is where what you see every day begins
shot(13, holdFly([320, 393, 1], [450, 300, 1.6], .6, 1.8), function (u, d, t) { return pp() + dinner(t); }, { tr: "out" });
// 14–15 · the link-in-bio hook over the table scene, then back
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(dinner(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(dinner(t), u, { phase: "out" }); });
// 16 · «طب ليه بتصحى تعبانة؟» — sugar up and down, energy crashes like a phone
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + bedTired(t) + Z.battery(520, 130, .75, lerp(.4, .12, at(u, .2, 1))) + q(130, 220, at(u, .2, .3)); }, { tr: "fade" });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.sugarChart(40, 150, 560, 320, at(u, 0, d)) + T("السكر في الدم", 60, 136, 22, ORANGE, 800, "start"); }, { tr: "fade" });
shot([16, 2], fly([320, 393, 1], [520, 420, 1.5], 1.8), function (u, d, t) { return pp() + Z.sugarChart(40, 150, 560, 320, 1) + T("السكر في الدم", 60, 136, 22, ORANGE, 800, "start") + chip("هبوط", 520, 520, BLUE, at(u, 1.0, .4)); });
shot([16, 3], still(320, 393, 1), function (u, d, t) { var lv = lerp(.9, .12, at(u, .3, d - .6)); return pp() + Z.battery(320, 380, 1.6, lv) + chip("طاقتها", 320, 620, ORANGE, at(u, .1, .4)); }, { tr: "fade" });
// 17 · acne, chin hair, hair loss
shot(17, still(320, 393, 1), function (u, d, t) { var F = faceClose(t, { acne: at(u, .2, 1.4) }); return pp() + F.svg + label(F.h[0] + .48 * 37 * FS, F.h[1] + .25 * 52 * FS, 560, 430, "حبوب", ORANGE, at(u, 1.0, .5), 24); }, { tr: "fade" });
shot([17, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 480, 1.4]]]), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: at(u, .4, 1) }); return pp() + F.svg + label(F.h[0] - .1 * 37 * FS, F.h[1] + .5 * 52 * FS, 200, 600, "شعر في الدقن", OLIVE, at(u, 1.2, .5), 22); });
shot([17, 2], fly([320, 480, 1.4], [320, 393, 1], 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1 }); return pp() + F.svg + scalp(at(u, 1.9, .5), t); });
// 18 · never joke about it… it hurts her more than you think
shot(18, still(320, 393, 1), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1, eyes: .7 }); return pp() + F.svg + chip("ههههه", 520, 120, MUTE, at(u, .1, .3), 26) + cross(520, 120, 1, at(u, .5, .5)); });
shot([18, 1], holdFly([320, 393, 1], [320, 330, 1.5], .2, 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1, eyes: .45 }), tr = at(u, .6, 1.2), tx = F.h[0] - .2 * 37 * FS, ty = F.h[1] + .02 * 52 * FS + 60 * tr;
  return pp() + F.svg + G("", '<path d="M' + f(tx) + ' ' + f(ty - 14) + ' Q' + f(tx + 9) + ' ' + f(ty) + ' ' + f(tx) + ' ' + f(ty + 6) + ' Q' + f(tx - 9) + ' ' + f(ty) + ' ' + f(tx) + ' ' + f(ty - 14) + ' Z" fill="#cfe2e8" stroke="' + BLUE + '" stroke-width="1.6"/>', clamp(tr * 4)); });
// 19 · her mood: anxiety and depression are far more common… patience beats advice
shot(19, still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + q(540, 230, at(u, .1, .3)); }, { tr: "fade" });
shot([19, 1], still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + chip("قلق", 190, 160, BLUE, at(u, .1, .4), 26) + chip("اكتئاب", 450, 160, BLUE, at(u, .5, .4), 26); });
shot([19, 2], holdFly([320, 430, 1.05], [330, 560, 1.5], 1.2, 1.8), function (u, d, t) { return pp() + sofa(t, at(u, .1, 1.0)) + chip("الصبر أنفع من النصيحة", 320, 110, OLIVE, at(u, .3, .4), 22); });
// 20 · the myth: PCOS means no children… no
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, at(u, .3, .4), 26); }, { tr: "fade" });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, 1, 26); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, 1, 26) + cross(320, 120, 1.3, at(u, 0, .4)) + chip("لأ", 320, 690, ORANGE, at(u, .1, .3), 40); });
// 21 · it may take longer… many conceive, especially with the right treatment… pressure only adds stress
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(330, 360, 1.15, { pcos: .35, dom: .3 + .3 * at(u, 0, d) }) + Z.clock(320, 680, 1.4, (t * 2) % 12, (t * 24) % 60) + chip("وقت أطول", 470, 680, MUTE, at(u, .3, .4)); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(330, 280, 1.15, { pcos: .35, dom: 1, ovulate: .6 + .3 * at(u, 0, d) }) + Z.pregTest(320, 620, 1.35, at(u, .6, .2) > .5 ? 2 : 1, -8) + label(300, 618, 140, 720, "خطين", ORANGE, at(u, .9, .5), 22); });
shot([21, 2], holdFly([320, 393, 1], [330, 300, 1.3], .3, 1.8), function (u, d, t) { return pp() + Z.ovaryCut(330, 280, 1.15, { pcos: .35, dom: 1, ovulate: .9 }) + Z.pregTest(320, 620, 1.35, 2, -8) + chip("مع العلاج الصح", 330, 110, OLIVE, at(u, .2, .4)); });
shot([21, 3], still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + chip("ضغط = توتر", 320, 130, ORANGE, at(u, .1, .4), 26); }, { tr: "fade" });
// 22 · so what do you do? eat together… walk together… go with her to the (woman) doctor
shot(22, still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + q(540, 230, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 1], camPath([320, 393, 1], [[.3, 1.8, [320, 520, 1.25]]]), function (u, d, t) { return pp() + cook(t) + chip("أكل متوازن", 320, 110, OLIVE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 2], still(320, 470, 1.1), function (u, d, t) { return pp() + walkers(t, u) + chip("مشي سوا", 320, 175, OLIVE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 3], holdFly([320, 393, 1], [320, 300, 1.2], .8, 1.8), function (u, d, t) { return pp() + doctor(t) + chip("الدكتورة", 120, 80, OLIVE, at(u, .3, .4)); }, { tr: "fade" });
// 23 · bottom line: hormones and insulin, not laziness… not her fault… she needs you beside her
var RECAP = [["هرمونات وإنسولين", BLUE], ["مش كسل", ORANGE], ["مش ذنبها", ORANGE], ["محتاجاك جنبها", OLIVE]];
function recap(n, u) { var s = ""; for (var i = 0; i < n; i++) s += chip(RECAP[i][0], 320, 150 + i * 58, RECAP[i][1], i === n - 1 ? at(u, .1, .4) : 1, 22); return s; }
shot(23, still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1); }, { tr: "fade" });
shot([23, 1], still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + recap(2, u); });
shot([23, 2], still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + recap(3, u); });
shot([23, 3], holdFly([320, 470, 1.05], [330, 560, 1.4], .5, 1.8), function (u, d, t) { return pp() + sofa(t, 1) + recap(4, u); });
// 24 · the oddest: the "cysts" are not cysts — they are eggs that stopped halfway
shot(24, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + q(540, 200, at(u, .1, .3)); }, { tr: "fade" });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cystVsFollicle(320, 380, 1.15) + chip("كيس حقيقي", 170, 180, MUTE, at(u, .1, .4)) + lab2(170, 420, 170, 640, "مية بس", BLUE, at(u, .5, .5)) + cross(170, 380, 1.1, at(u, 1.4, .5)); }, { tr: "fade" });
shot([24, 2], fly([320, 393, 1], [470, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.cystVsFollicle(320, 380, 1.15) + chip("كيس حقيقي", 170, 180, MUTE, 1) + cross(170, 380, 1.1, 1) + chip("بويضة وقفت", 470, 210, ORANGE, at(u, .4, .4)) + lab2(438, 420, 470, 560, "جواه بويضة", ORANGE, at(u, .9, .5)) + check(560, 300, .7, at(u, 1.4, .5), OLIVE); });
function lab2(px, py, lx, ly, txt, col, k) { return label(px, py, lx, ly, txt, col, k, 22); }

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -110) scale(1)', dinner(t)) + G('translate(-16 -110)', chip("نفس الطبق", 320, 330, OLIVE, 1, 22) + uparrow(540, 360, ORANGE, 1));
  else if (li === 1) s += G('translate(-16 -110)', bedTired(t, { yawn: true }) + Z.battery(520, 300, .75, .12));
  else s += G('translate(-16 -110)', bedTired(t) + chip("كسلانة؟", 470, 330, MUTE, 1, 26) + cross(470, 330, 1.1, clamp((t - LN[2].start - .6) / .4)));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.ovaryCut(90, 110, .3, { pcos: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.ovaryCut(130, 140, .5, { pcos: 1 }) + Z.testo(300, 150, .9, 0) + Z.cellWall(490, 170, .3, { knock: 1, resist: true }) +
    callout("1", 40, 50, ease(u / .3)) + callout("2", 270, 50, ease(u / .3 - .5)) + callout("3", 420, 50, ease(u / .3 - 1));
};
