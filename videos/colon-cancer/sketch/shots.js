// ── «سرطان القولون» — shots. Drawings in draw.js (CC.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move — dead still on one drawing, then an eased fly in onto the part being talked about.
// Life comes from the drawings: the polyp breathes and grows, bacteria drift, fibre sways, the DNA turns, steam rises.
var WIDE = [320, 393, 1];
var MANC = { shirt: "#c9a77c" };
function man(x, y, s, face, o) { o = o || {}; return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: "casual", breath: .5 + .5 * Math.sin(window.__t * 1.6), face: face || {}, head: { tilt: 2 * Math.sin(window.__t * .9) } }, o)).svg; }
function woman(x, y, s, face) { return PERSON.front({ x: x, y: y, s: s, outfit: "woman", breath: .5 + .5 * Math.sin(window.__t * 1.6 + 1), face: face || {}, head: { tilt: -2 * Math.sin(window.__t * .8) } }).svg; }
function face(x, y, sz, fc, k, fem) {   // a face in a framed box (iconBox look), breathing and blinking
  var bl = Math.sin(window.__t * 2.3) > .96 ? .05 : (fc.eyes || 1);
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(window.__t * 1.6)], sz / 80, 3 * Math.sin(window.__t * 1.1), { face: Object.assign({}, fc, { eyes: bl }), _of: fem ? { hair: "long", fem: true } : {} }, PERSON.colors) + '</g>', k);
}
function belly(cx, cy, sc, o, k) {   // the see-through window on his belly with the colon inside
  k = k == null ? 1 : k; if (k <= 0) return "";
  return G("", '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(150 * sc) + '" ry="' + f(165 * sc) + '" fill="#cfe0e4" opacity=".9" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    G('translate(' + cx + ' ' + cy + ') scale(' + sc + ') translate(-265 -205)', CC.colon(o)), k);
}
function pp(t) { return 1 + .06 * Math.sin(t * 3); }   // the polyp's slow pulse
var WX = 70, WY = 470, WW = 440, POLY = [WX + WW * .45 + 46 * .45, WY - 70 * .45];   // the wall block and where its polyp sits
function wallS(o) { return CC.wall(WX, WY, WW, o); }
function pencil(k) { return iconBox(150, 150, 190, G('rotate(35) translate(-10 30)', solid([[-14, -120], [14, -120], [14, 10], [0, 44], [-14, 10]], "#e9b949", 2) + '<path d="M-14 10 L0 44 L14 10 Z" fill="#e8cfa4" stroke="#2a2016" stroke-width="2"/><path d="M-4 33 L0 44 L4 33 Z" fill="#2a2016"/><rect x="-14" y="-138" width="28" height="18" fill="#c0b49c" stroke="#2a2016" stroke-width="2"/>'), k); }
function cal(x, y, txt, k, col) { return iconBox(x, y, 150, '<rect x="-48" y="-40" width="96" height="84" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-48" y="-40" width="96" height="22" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.4"/>' +
  '<path d="M-28 -50 V-32 M28 -50 V-32" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + N(txt, 0, 26, txt.length > 4 ? 26 : 34, INK), k); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function steam(x, y, t, n, k) { var s = ""; for (var i = 0; i < (n || 4); i++) { var u = (t * .5 + i / (n || 4)) % 1, xx = x - 50 + i * 32; s += '<path d="M' + f(xx) + ' ' + f(y - u * 90) + ' q10 -12 0 -24 t0 -24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f((k == null ? 1 : k) * .8 * Math.sin(Math.PI * u)) + '"/>'; } return s; }
function pot(x, y, t, inner) {   // a steel pot on the boil with the broccoli in it
  return '<ellipse cx="' + x + '" cy="' + (y + 150) + '" rx="190" ry="20" fill="#2a2016" opacity=".15"/>' + solid([[x - 170, y], [x + 170, y], [x + 160, y + 140], [x - 160, y + 140]], "#b9bec4", 2.4, "volSoft") +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="170" ry="34" fill="#7fa0b3" stroke="' + INK + '" stroke-width="2.4"/>' + inner +
    '<path d="M' + (x - 170) + ' ' + y + ' A170 34 0 0 0 ' + (x + 170) + ' ' + y + '" stroke="' + INK + '" stroke-width="2.4" fill="#b9bec4"/>' + R(x - 205, y + 20, 36, 16, "#55585f", 2, 6) + R(x + 169, y + 20, 36, 16, "#55585f", 2, 6) +
    (function () { var b = ""; for (var i = 0; i < 9; i++) { var u = (t * .9 + i / 9) % 1; b += '<circle cx="' + f(x - 140 + hash(i * 3) * 280) + '" cy="' + f(y + 4 - u * 16) + '" r="' + f(4 + 3 * hash(i)) + '" fill="#d8e6ee" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - u) + '"/>'; } return b; })() + steam(x, y - 30, t, 5);
}
function molecule(x, y, s, col, t) {   // a small ring molecule (sulforaphane drawn as a chain with S=O and N=C=S, simplified)
  var r = 16 * s, q = "", pts = []; for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2 + Math.PI / 6 + .05 * Math.sin(t * 1.5); pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  q += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="' + f(3 * s) + '"/>';
  q += '<path d="M' + f(pts[0][0]) + ' ' + f(pts[0][1]) + ' l' + f(22 * s) + ' ' + f(-12 * s) + ' l' + f(22 * s) + ' ' + f(12 * s) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(3 * s) + '"/>' + C(pts[0][0] + 44 * s, pts[0][1], 7 * s, col || "#e9b949", 1.6) + C(pts[3][0] - 20 * s, pts[3][1] + 4 * s, 7 * s, BLUE, 1.6);
  return q;
}
function enzymeBlob(x, y, s, k, t) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var b = CC.blob(x, y, 28 * s, 12, .12, 9); b[3] = [x + 26 * s * Math.cos(.4 * Math.sin(t * 4)), y - 6 * s]; return G("", solid(b, "#8fb0c8", 1.8), k); }
function cigPack(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-50, -70], [50, -70], [50, 70], [-50, 70]], "#f4efe4", 2.2, "volSoft") + R(-50, -70, 100, 40, "#a8302f", 2) + R(-34, -96, 14, 30, "#e7c28c", 1.6) + R(-34, -104, 14, 10, "#f4efe4", 1.4) + R(-12, -100, 14, 34, "#e7c28c", 1.6) + R(-12, -108, 14, 10, "#f4efe4", 1.4)); }
function rat(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-40, 10], [-30, -12], [0, -20], [26, -14], [42, -2], [50, 6], [30, 16], [-20, 18]], "#b9b4ac", 2) + C(30, -16, 7, "#e6b9ae", 1.5) + C(40, -2, 2.4, INK, 0) + C(52, 6, 3, "#d98f8f", 1) + '<path d="M-40 10 q-30 6 -46 -14" stroke="#d98f8f" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<path d="M50 6 l14 -4 M50 8 l14 4" stroke="' + INK + '" stroke-width="1"/>'); }
function scaleK(x, y, val, k) {   // a kitchen scale with the sandwich on it
  return solid([[x - 110, y], [x + 110, y], [x + 96, y + 70], [x - 96, y + 70]], "#e8e4dc", 2.2, "volSoft") + '<rect x="' + (x - 46) + '" y="' + (y + 18) + '" width="92" height="38" rx="5" fill="#2f3b36" stroke="' + INK + '" stroke-width="2"/>' +
    N(val, x, y + 48, 26, "#9fe0b0") + '<ellipse cx="' + x + '" cy="' + y + '" rx="120" ry="16" fill="#cfd3d6" stroke="' + INK + '" stroke-width="2"/>';
}
function sandwich(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-110, 10], [-100, -6], [100, -6], [110, 10], [100, 26], [-100, 26]], "#d9a35e", 2) + CC.luncheon(-30, -10, 74, 2).replace(/^/, "") +
  '<path d="M-104 -10 Q-80 -22 -60 -10 Q-40 -22 -20 -10 Q0 -22 20 -10 Q40 -22 60 -10 Q80 -22 104 -10" stroke="#7aa14a" stroke-width="7" fill="none" stroke-linecap="round"/>' + solid([[-110, -16], [-96, -54], [0, -66], [96, -54], [110, -16]], "#e3b36e", 2) + '<path d="M-70 -48 l8 -3 M-20 -56 l8 -3 M40 -52 l8 -3" stroke="#f6e5c2" stroke-width="3" stroke-linecap="round"/>'); }
function lifeBar(x, y, w, base, extra, k, lab) {   // a lifespan bar: base years in grey, then extra years growing in green
  var s = '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + f(w * base) + '" height="40" rx="6" fill="' + MUTE + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + f(x + w * base) + '" y="' + y + '" width="' + f(w * extra * clamp(k)) + '" height="40" fill="#6f9a4e" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + T(lab, x, y - 14, 22, INK, 800, "start");
}
function dots7(i, k) {   // the 7-things progress: seven circles, the current one orange
  var s = ""; for (var j = 0; j < 7; j++) { var x = 130 + j * 64, on = j === i, done = j < i; s += '<circle cx="' + x + '" cy="40" r="' + (on ? 22 : 16) + '" fill="' + (on ? ORANGE : done ? OLIVE : PAPER) + '" stroke="' + INK + '" stroke-width="2"/>' + N(String(j + 1), x, 40 + (on ? 9 : 7), on ? 24 : 18, on || done ? "#fbf8f1" : INK); }
  return G("", s, k);
}

// ── 4 · «الزائدة دي اسمها بوليب، بتبدأ مليمتر واحد، قد سن القلم الرصاص.»
shot(4, holdFly(WIDE, [POLY[0], POLY[1] + 60, 1.8], 2.0), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, at(u, .5, .5), 26);
});
shot([4, 1], still(POLY[0], POLY[1] + 60, 1.8), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, 1, 26) + numBox("1 mm", POLY[0] - 110, POLY[1] - 70, at(u, .1, .3), 22);
});
shot([4, 2], still(POLY[0], POLY[1] + 60, 1.8), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, 1, 26) + G('translate(' + (POLY[0] - 95) + ' ' + (POLY[1] - 95) + ') scale(.55) translate(-150 -150)', pencil(at(u, .1, .35)));
});
// ── 5 · it grows over the years to a blueberry, and you feel nothing
shot(5, still(POLY[0], POLY[1] - 30, 1.5), function (u, d, t) {
  var g = .6 + 2.4 * at(u, .2, d + 1.4); return paper() + wallS({ polyp: g * (g > 2 ? 1 : pp(t)), bact: .25 }) + cal(130, 140, String(1 + Math.round(9 * at(u, .2, d + 1.4))), at(u, 0, .3)) + G("", T("سنين", 130, 240, 22, INK, 800), at(u, .1, .3));
});
shot([5, 1], still(POLY[0], POLY[1] - 30, 1.5), function (u, d, t) {
  return paper() + wallS({ polyp: 3, bact: .25 }) + iconBox(POLY[0] + 120, 240, 120, CC.blueberry(0, 0, 32, 3), at(u, 0, .3)) + label(POLY[0] + 22, POLY[1] - 75, POLY[0] - 60, 250, "قد التوتة", BLUE, at(u, .3, .5), 22);
});
shot([5, 2], fly([POLY[0], POLY[1] - 30, 1.5], WIDE, 1.5), function (u, d, t) {
  return paper() + wallS({ polyp: 3, bact: .25 }) + face(130, 140, 180, { mouth: "smile", brows: "neutral" }, at(u, .2, .3)) + chip("ولا عرض", 500, 140, MUTE, at(u, .8, .3));
});
// ── 6 · born 1990 → twice the risk of born 1950
shot(6, holdFly([320, 430, 1], [320, 400, 1.08], 2.2), function (u, d, t) {
  return paper() + cal(220, 170, "1950", at(u, 0, .3), MUTE) + cal(440, 170, "1990", at(u, .3, .3), ORANGE) + CC.bars(160, 640, [1, 2], [MUTE, ORANGE], ["1950", "1990"], at(u, .5, 1.4), 2, 120).replace(/<text[^>]*>(1950|1990)<\/text>/g, "") +
    G("", N("×2", 445, 330, 54, ORANGE), at(u, 1.8, .3));
});
// ── 7 · «طب الأبحاث بتقول إيه يوقفه؟ سبع حاجات.» — the seven foods appear in a grid
var GRID7 = [[130, 190], [320, 190], [510, 190], [130, 410], [320, 410], [510, 410], [320, 620]];
function seven(k, t) {
  var items = [
    function () { return CC.broccoli(0, 60, .62); }, function () { return CC.bowl(0, 0, 150, CC.heap(0, 8, 120, 20, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1, i); }, 2)); },
    function () { return CC.capsule(0, 0, .85, -15); }, function () { return CC.brazilNut(0, 0, 150, -10); }, function () { return CC.bowl(0, 0, 150, CC.berries(0, 0, 130, true), "#9fb7c3", "#c9d6dc"); },
    function () { return CC.sausage(0, 0, 130, -8) + cross(0, 0, 1.1, 1); }, function () { return CC.edamame(-10, 0, 140, -12) + CC.edamame(20, 30, 130, 8); }];
  var s = ""; for (var i = 0; i < 7; i++) { var kk = pop(clamp(k * 8 - i)); if (kk <= 0) continue; s += G('translate(' + GRID7[i][0] + ' ' + GRID7[i][1] + ') scale(' + f(kk) + ')', '<circle r="86" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>' + items[i]() + G("", callout(String(i + 1), -66, -66, 1, 17), 1)); }
  return s;
}
shot(7, still(320, 400, 1), function (u, d, t) { return paper() + G("", T("؟", 320, 420, 200, ORANGE, 800), 1 - at(u, .9, .3)) + seven(at(u, .9, d + 1.2), t); });
shot([7, 2], holdFly([320, 400, 1], [320, 410, 1.05], .2, 1.6), function (u, d, t) { return paper() + seven(1, t) + bigNum("7", "", 320, 780, at(u, 0, .3), ORANGE, 80); });
// ── 8 · one: broccoli — its enzyme switches on a compound called sulforaphane
hud(8, 22, function (u, t) {
  var i = 0, starts = [8, 11, 13, 14, 16, 17, 21]; for (var j = 0; j < 7; j++) if (t >= LN[starts[j]].start) i = j; return dots7(i, 1);
});
shot(8, still(300, 430, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CC.broccoli(300, 720, 2.1)) + label(300, 420, 470, 250, "البروكلي", OLIVE, at(u, .4, .5), 26); });
shot([8, 1], holdFly([300, 430, 1], [220, 330, 1.6], .1, 1.6), function (u, d, t) {
  return paper() + CC.broccoli(300, 720, 2.1) + inset(220, 330, 110, enzymeBlob(-30, 0, 1.3, at(u, .9, .4), t) + T("إنزيم", -30, 70, 22, BLUE, 800), at(u, 1.3, .35));
});
shot([8, 2], still(220, 330, 1.6), function (u, d, t) {
  var k = at(u, .1, .8); return paper() + CC.broccoli(300, 720, 2.1) + inset(220, 330, 110, enzymeBlob(-40 + 10 * k, 0, 1.3, 1, t) + G("", molecule(40, -4, 1.1, ORANGE, t), k) + T("سلفورافان", 20, 72, 21, BLUE, 800), 1) +
    arrow(150, 330, 200, 330, BLUE, 3, at(u, 0, .4));
});
// ── 9 · studied for switching off genes that help tumours grow
shot(9, holdFly(WIDE, [300, 380, 1.15], 1.4), function (u, d, t) {
  var off = at(u, 1.1, .5), sw = '<rect x="470" y="160" width="80" height="120" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="490" y="' + f(lerp(180, 222, off)) + '" width="40" height="40" rx="6" fill="' + (off > .5 ? MUTE : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>';
  var tumor = ""; for (var i = 0; i < 9; i++) { var a = i * 2.4, r = 30 + 18 * hash(i), g = 1 - .45 * off; tumor += solid(CC.blob(220 + Math.cos(a) * r * 1.4, 620 + Math.sin(a) * r, 22 * g, 9, .1, i), "#c8443a", 1.6); }
  return paper() + CC.dna(60, 380, 520, t, 0, 0) + '<rect x="250" y="340" width="120" height="80" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7"/>' + T("جين", 310, 330, 22, ORANGE, 800) + sw +
    G("", tumor, 1 - .5 * off) + label(240, 600, 420, 690, "الورم", ORANGE, at(u, .4, .5), 22);
});
// ── 10 · cooking kills the enzyme; a pinch of mustard seed brings it back
shot(10, still(320, 420, 1), function (u, d, t) {
  return paper() + pot(320, 420, t, CC.broccoli(300, 470, 1.1)) + enzymeBlob(470, 220, 1.3, 1 - at(u, .8, .5), t) + cross(470, 220, 1.2, at(u, .9, .5)) + T("إنزيم", 470, 290, 22, BLUE, 800);
});
shot([10, 1], still(320, 420, 1), function (u, d, t) {
  var seeds = "", fall = at(u, .2, 1.4); for (var i = 0; i < 26; i++) { var y0 = 150 + hash(i * 9) * 40, y1 = 470 + hash(i * 4) * 70; seeds += CC.mustardSeed(250 + hash(i * 3) * 160, lerp(y0, y1, clamp(fall * 1.3 - hash(i) * .3)), 6); }
  return paper() + CC.bowl(320, 520, 360, CC.broccoli(330, 600, .95) + CC.broccoli(240, 590, .8), "#e8e2d4", "#d9d3c4") + seeds +
    G('translate(470 150) rotate(' + f(-40 + 10 * Math.sin(t * 6)) + ')', solid([[-40, -20], [30, -26], [40, 0], [30, 26], [-40, 20]], "#c99a2e", 2) + T("مستردة", 0, 8, 18, "#fbf8f1", 800));
});
shot([10, 2], still(320, 420, 1), function (u, d, t) {
  var seeds = ""; for (var i = 0; i < 26; i++) seeds += CC.mustardSeed(250 + hash(i * 3) * 160, 470 + hash(i * 4) * 70, 6);
  return paper() + CC.bowl(320, 520, 360, CC.broccoli(330, 600, .95) + CC.broccoli(240, 590, .8), "#e8e2d4", "#d9d3c4") + seeds + enzymeBlob(470, 220, 1.3, at(u, 0, .4), t) + check(540, 220, 1.1, at(u, .4, .4), "#4f8a5a") + T("إنزيم", 470, 290, 22, BLUE, 800);
});
// ── 11 · two: fava beans and lentils — their fibre feeds the good bacteria that guard the colon lining
shot(11, still(320, 380, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), CC.bowl(180, 360, 250, CC.heap(180, 372, 210, 34, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.4, i); }, 2))) +
    appear(at(u, .5, .4), CC.bowl(460, 360, 250, CC.heap(460, 372, 210, 90, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.3, i); }, 5))) +
    label(180, 350, 120, 210, "فول", OLIVE, at(u, .4, .5), 24) + label(460, 350, 520, 210, "عدس", ORANGE, at(u, .9, .5), 24);
});
shot([11, 1], fly([320, 380, 1], [300, 470, 1.35], 1.6), function (u, d, t) {
  return paper() + G("", CC.bowl(180, 160, 220, CC.heap(180, 172, 180, 26, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.3, i); }, 2)) + CC.bowl(460, 160, 220, CC.heap(460, 172, 180, 60, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.2, i); }, 5)), 1 - at(u, .3, .6)) +
    wallS({ bact: at(u, .3, .8), fiber: at(u, .6, 1.4), butyrate: at(u, 1.8, 1), seed: 3 }) + label(130, 440, 150, 330, "ألياف", "#6f8a3c", at(u, 1.6, .5), 22) + label(250, 452, 330, 300, "بكتيريا", "#4f8a5a", at(u, 2.0, .5), 22);
});
shot([11, 2], still(300, 470, 1.35), function (u, d, t) {
  return paper() + wallS({ bact: 1, fiber: 1, butyrate: 1, seed: 3 }) + label(130, 440, 150, 330, "ألياف", "#6f8a3c", 1, 22) + label(250, 452, 330, 300, "بكتيريا", "#4f8a5a", 1, 22) + label(90, 500, 160, 650, "بطانة القولون", OLIVE, at(u, .2, .5), 22);
});
// ── 12 · every extra 10 g of fibre a day cuts the risk about 10%
shot(12, still(320, 400, 1), function (u, d, t) {
  var g = Math.round(10 * at(u, .3, 1.2));
  return paper() + scaleK(220, 520, g + " g", 1) + CC.bowl(220, 470, 180, CC.heap(220, 480, 150, 50, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.1, i); }, 5)) +
    CC.bars(400, 620, [1, .9], [ORANGE, "#6f9a4e"], ["", ""], 1, 1, 70).replace(/<text[^>]*><\/text>/g, "") + T("الخطر", 470, 660, 22, INK, 800);
});
shot([12, 2], still(320, 400, 1), function (u, d, t) {
  return paper() + scaleK(220, 520, "10 g", 1) + CC.bowl(220, 470, 180, CC.heap(220, 480, 150, 50, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.1, i); }, 5)) +
    CC.bars(400, 620, [1, .9], [ORANGE, "#6f9a4e"], ["", ""], 1, 1, 70).replace(/<text[^>]*><\/text>/g, "") + T("الخطر", 470, 660, 22, INK, 800) + numBox("−10%", 470, 240, at(u, 0, .3), 32) + arrow(470, 270, 520, 360, "#4f8a5a", 4, at(u, .2, .4));
});
// ── 13 · three: a probiotic with several strains; a review of trials linked it to fewer polyps
shot(13, holdFly([320, 380, 1], [320, 360, 1.15], 1.2), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.capsule(320, 330, 2.2, -12)) + label(420, 320, 500, 520, "أنواع بكتيريا", "#4f8a5a", at(u, 1.2, .5), 22); });
shot([13, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .3, 1.4), P2 = [WX + WW * .2 + 46 * .3, WY - 70 * .3], P3 = [WX + WW * .78 + 46 * .6, WY - 70 * .6];
  return paper() + wallS({ bact: 1, polyp: 1.5 * pp(t), seed: 7 }) + G("", CC.polyp(P2[0], P2[1], 1.3) + CC.polyp(P3[0], P3[1], 1.6), 1 - k) + CC.capsule(470, 170, .9, -12) +
    label(POLY[0], POLY[1] - 14, 200, 230, "زوايد أقل", ORANGE, at(u, 1.4, .5), 22);
});
// ── 14 · four: one Brazil nut a day — its selenium helps fix DNA copying errors
shot(14, still(320, 360, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.brazilNut(320, 330, 380, -10 + 2 * Math.sin(t))) + label(300, 330, 140, 520, "بندق برازيلي", OLIVE, at(u, .6, .5), 24) + chip("1 في اليوم", 470, 180, OLIVE, at(u, 1.0, .3)); });
shot([14, 1], fly([320, 360, 1], [320, 430, 1], 1.6), function (u, d, t) {
  var dots = ""; for (var i = 0; i < 8; i++) { var k = clamp(at(u, .4, 1.6) * 1.4 - i * .06); dots += G("", tag("Se", lerp(330, 120 + i * 60, k), lerp(320, 520 + 20 * Math.sin(t * 2 + i), k), 1, 16, BLUE), k > 0 ? 1 : 0); }
  return paper() + CC.brazilNut(320, 330, 380, -10) + G("", CC.dna(60, 580, 520, t, 1, 0), at(u, .6, .5)) + dots + T("سيلينيوم", 500, 230, 24, BLUE, 800);
});
shot([14, 2], still(320, 520, 1.25), function (u, d, t) {
  var fx = at(u, .9, .4); return paper() + CC.brazilNut(320, 330, 380, -10) + CC.dna(60, 580, 520, t, 1, fx) + label(373 + 0, 560, 470, 430, fx > .5 ? "اتصلّحت" : "غلطة", fx > .5 ? "#4f8a5a" : ORANGE, at(u, .1, .4), 22) + tag("Se", 330, 660, 1, 18, BLUE);
});
// ── 15 · stop at two: selenium builds up in the body
shot(15, still(320, 400, 1), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 2; i++) s += CC.brazilNut(200, 250 + i * 70, 200, -8); s += check(200, 420, 1.2, at(u, .3, .4), "#4f8a5a") + T("2", 200, 160, 40, OLIVE, 800);
  var n = Math.round(lerp(2, 8, at(u, .8, 1.6))); for (var j = 0; j < n; j++) s += CC.brazilNut(460 + (j % 2) * 40 - 20, 220 + j * 38, 150, -8 + j * 7);
  return s + (u > 2.0 ? cross(460, 400, 1.6, at(u, 2.0, .4)) : "");
});
shot([15, 1], still(320, 400, 1), function (u, d, t) {
  var lv = at(u, .1, d + .5); return paper() + iconBox(320, 400, 300, '<path d="M-60 -110 H60 V-90 Q90 -80 90 -40 V110 H-90 V-40 Q-90 -80 -60 -90 Z" fill="#e9eef0" stroke="' + INK + '" stroke-width="2.4" opacity=".9"/>' +
    '<rect x="-88" y="' + f(108 - 200 * lv) + '" width="176" height="' + f(200 * lv) + '" fill="' + BLUE + '" opacity=".7"/>' + T("Se", 0, 20, 40, "#fbf8f1", 800) + '<path d="M88 ' + f(108 - 200 * .8) + ' h20" stroke="' + ORANGE + '" stroke-width="4"/>', 1) + chip("بيتراكم", 320, 640, ORANGE, at(u, .3, .3));
});
// ── 16 · five: frozen berries — feed good gut bacteria, calm inflammation
shot(16, still(320, 400, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.bowl(320, 420, 420, CC.berries(320, 420, 380, true), "#9fb7c3", "#c9d6dc")) + label(240, 380, 140, 220, "توت", "#8e2433", at(u, .5, .5), 24) + chip("مجمّد", 470, 200, BLUE, at(u, .8, .3)); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return paper() + wallS({ bact: .4 + .6 * at(u, .2, 1.4), inflame: .8, seed: 5 }) + iconBox(520, 140, 150, CC.berries(0, 20, 120, false), 1) + label(250, 452, 330, 300, "بكتيريا كويسة", "#4f8a5a", at(u, .6, .5), 22); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return paper() + wallS({ bact: 1, inflame: .8 * (1 - at(u, .1, 1.4)), seed: 5 }) + iconBox(520, 140, 150, CC.berries(0, 20, 120, false), 1) + label(110, 500, 160, 660, "الالتهاب بيهدى", ORANGE, at(u, .3, .5), 22); });
// ── 17 · six: cut processed meat and alcohol — luncheon, sausage, pastrami are Group 1 carcinogens
shot(17, holdFly([320, 400, 1], [320, 420, 1.08], 1.5), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), CC.luncheon(170, 260, 110, 4)) + appear(at(u, .3, .4), CC.sausage(440, 400, 270, -8 + Math.sin(t))) + appear(at(u, .6, .4), CC.pastrami(220, 600, 190)) +
    G('translate(500 600)', solid([[-24, -90], [24, -90], [24, -40], [40, -10], [40, 90], [-40, 90], [-40, -10], [-24, -40]], "#5e7d4a", 2.2, "volSoft") + R(-30, 10, 60, 50, "#e9dcc0", 1.6), at(u, .9, .4));
});
shot([17, 1], still(320, 420, 1.08), function (u, d, t) {
  return paper() + CC.luncheon(170, 260, 110, 4) + CC.sausage(440, 400, 270, -8 + Math.sin(t)) + CC.pastrami(220, 600, 190) +
    label(170, 260, 90, 140, "لانشون", ORANGE, at(u, .1, .4), 22) + label(440, 400, 540, 300, "سجق", ORANGE, at(u, .5, .4), 22) + label(220, 600, 120, 720, "بسطرمة", ORANGE, at(u, .9, .4), 22);
});
shot([17, 2], still(320, 420, 1.08), function (u, d, t) {
  return paper() + dim(.5, CC.luncheon(170, 260, 110, 4) + CC.sausage(440, 400, 270, -8) + CC.pastrami(220, 600, 190)) + tag("مسرطن – المجموعة 1", 320, 430, at(u, .1, .3), 30, ORANGE) + T("منظمة الصحة العالمية", 320, 490, 18, INK, 700);
});
// ── 18 · every 50 g a day, about one luncheon sandwich, raises the risk 18%
shot(18, still(320, 420, 1), function (u, d, t) { return paper() + scaleK(320, 520, Math.round(50 * at(u, .2, 1.2)) + " g", 1) + sandwich(320, 480, at(u, 0, .4) * 1.1); });
shot([18, 1], still(320, 420, 1), function (u, d, t) { return paper() + scaleK(320, 520, "50 g", 1) + sandwich(320, 480, 1.1) + label(300, 440, 460, 280, "سندوتش لانشون", ORANGE, at(u, .1, .5), 22); });
shot([18, 2], holdFly([320, 420, 1], [320, 380, 1.1], .4, 1.6), function (u, d, t) { return paper() + scaleK(320, 520, "50 g", 1) + sandwich(320, 480, 1.1) + numBox("+18%", 320, 230, at(u, 0, .3), 44) + arrow(420, 260, 470, 170, ORANGE, 5, at(u, .3, .4)); });
// ── 19 · myth: as dangerous as cigarettes? No.
shot(19, still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "o", brows: "raised", eyes: 1.2 }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + G("", T("=", 320, 290, 70, INK, 800), at(u, .9, .3)); });
shot([19, 1], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "frown", brows: "worried" }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + T("=", 320, 290, 70, INK, 800) + chip("نفس الخطر؟", 320, 140, INK, at(u, .1, .3)); });
shot([19, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "neutral", brows: "raised" }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + T("=", 320, 290, 70, INK, 800) + cross(320, 280, 1.6, at(u, 0, .4)); });
// ── 20 · it means the evidence is certain, not that the risk is the same size
shot(20, still(320, 400, 1), function (u, d, t) {
  var k = at(u, .2, 1); return paper() + T("الدليل", 320, 150, 28, BLUE, 800) + CC.sausage(130, 220, 120, -8) + cigPack(130, 330, .5) +
    '<g data-flat="1"><rect x="210" y="200" width="' + f(330 * k) + '" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="310" width="' + f(330 * k) + '" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/></g>' + (k > .9 ? T("أكيد", 470, 280, 22, BLUE, 800) : "");
});
shot([20, 1], still(320, 400, 1), function (u, d, t) {
  var k = at(u, .2, 1.2); return paper() + T("الدليل", 320, 150, 28, BLUE, 800) + CC.sausage(130, 220, 120, -8) + cigPack(130, 330, .5) +
    '<g data-flat="1"><rect x="210" y="200" width="330" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="310" width="330" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/></g>' +
    T("حجم الخطر", 320, 470, 28, ORANGE, 800) + CC.sausage(130, 540, 120, -8) + cigPack(130, 650, .5) +
    '<g data-flat="1"><rect x="210" y="520" width="' + f(40 * k) + '" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="630" width="' + f(330 * k) + '" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/></g>';
});
// ── 21 · seven: edamame — rat studies gave soy a bad name, studies in people tie it to a healthier colon
shot(21, still(320, 400, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.edamame(250, 300, 260, -14 + Math.sin(t)) + CC.edamame(390, 420, 240, 10) + CC.edamame(260, 560, 250, -4)) + label(300, 300, 470, 170, "إدامامي", OLIVE, at(u, .6, .5), 24) + chip("فول صويا أخضر", 320, 700, OLIVE, at(u, 1.1, .3)); });
shot([21, 1], still(320, 400, 1), function (u, d, t) { return paper() + dim(.6, CC.edamame(250, 300, 260, -14) + CC.edamame(390, 420, 240, 10) + CC.edamame(260, 560, 250, -4)) + iconBox(320, 360, 260, rat(0, 10, 2 + .03 * Math.sin(t * 5)), at(u, 0, .3)) + chip("سمعة وحشة", 320, 560, MUTE, at(u, .6, .3)); });
shot([21, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 680, 1.35, { mouth: "smile" }) + CC.edamame(150, 260, 160, -14) + CC.edamame(500, 260, 150, 12) + iconBox(540, 470, 120, rat(0, 10, .9), 1).replace(/<g/, '<g opacity=".5"') + cross(540, 470, .9, 1); });
shot([21, 3], holdFly([320, 420, 1], [320, 470, 1.15], .3, 1.4), function (u, d, t) { return paper() + man(320, 680, 1.35, { mouth: "smile" }) + belly(320, 590, .52, {}, 1) + check(450, 420, 1.3, at(u, .3, .5), "#4f8a5a") + CC.edamame(150, 260, 160, -14); });
// ── 22 · bottom line: lots of fibre, good bacteria, less processed meat
var REC = [[150, 300], [320, 520], [490, 300]];
shot(22, still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800); });
shot([22, 1], still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800) + CC.capsule(470, 330, 1.05, -12) + T("بكتيريا كويسة", 470, 460, 26, BLUE, 800); });
shot([22, 2], still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800) + CC.capsule(470, 330, 1.05, -12) + T("بكتيريا كويسة", 470, 460, 26, BLUE, 800) +
  CC.sausage(320, 600, 200, -6 + Math.sin(t)) + arrow(450, 560, 450, 660, ORANGE, 5, at(u, .2, .4)) + T("مصنعة أقل", 320, 700, 26, ORANGE, 800); });
// ── 23 · the oddest: start at 20 → up to 13 more years; even at 80 → 3.5 more
shot(23, still(320, 400, 1), function (u, d, t) { return paper() + man(160, 640, 1.0, { mouth: "smile" }) + face(470, 200, 180, { mouth: "smile", brows: "raised" }, at(u, .2, .3)); });
shot([23, 1], still(320, 400, 1), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "smile" }) + lifeBar(250, 300, 360, .6, 0, 0, "من سن 20") + numBox("20", 210, 170, 1, 28); });
shot([23, 2], still(320, 400, 1), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "grin" }) + lifeBar(250, 300, 360, .6, .3, at(u, .1, 1.4), "من سن 20") + numBox("+13", 520, 240, at(u, 1.2, .3), 30); });
shot([23, 3], holdFly([320, 400, 1], [380, 450, 1.1], .2, 1.6), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "smile" }) + lifeBar(250, 300, 360, .6, .3, 1, "من سن 20") + numBox("+13", 520, 240, 1, 30) +
  lifeBar(250, 500, 360, .82, .08, at(u, .3, 1.2), "من سن 80") + numBox("+3.5", 560, 440, at(u, 1.3, .3), 26); });
// ── 24 · don't skip the colonoscopy: polyps are removed before they become cancer
shot(24, still(330, 400, 1), function (u, d, t) { var k = at(u, .2, 1.4); return paper() + CC.lumen(330, 380, 420, t) + G('translate(330 400) scale(1.6) translate(-330 -400)', CC.polyp(380, 430, 3)) + CC.scopeTip(lerp(80, 250, k), lerp(640, 520, k), 1.5, -20) + label(150, 620, 120, 720, "منظار", "#fbf8f1", at(u, .9, .5), 24); });
shot([24, 1], still(330, 400, 1), function (u, d, t) { var k = at(u, .2, 1.4); return paper() + CC.lumen(330, 380, 420, t) + G("", G('translate(330 400) scale(1.6) translate(-330 -400)', CC.polyp(380, 430, 3)), 1 - at(u, 1.0, .5)) + CC.scopeTip(250, 520, 1.5, -20, k) + (u > 1.2 ? check(460, 300, 1.4, at(u, 1.2, .4), "#fbf8f1") : ""); });
shot([24, 2], holdFly([330, 400, 1], [330, 400, .85], .2, 1.6), function (u, d, t) { return paper() + CC.lumen(330, 380, 420, t) + CC.scopeTip(250, 520, 1.5, -20, 1) + tag("اتشالت", 460, 300, at(u, 0, .3), 28, "#4f8a5a"); });

// ── opening card (hook lines 0–2), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; CLIPN = 0;
  var s = '<rect width="608" height="660" fill="none"/>';
  if (li === 0) { var k = clamp((t - .2) / .5); return s + man(304, 600, 1.55, { mouth: "smile" }) + belly(304, 508, .56, { polyp: { u: .78, r: 5 + 2 * Math.sin(t * 3) } }, k) + label(366, 520, 520, 380, "القولون", OLIVE, clamp((t - .8) / .5), 26); }
  if (li === 1) { var l = LN[1], g = .3 + 2.7 * clamp((t - l.start) / (l.end - l.start + .6)); return s + G('translate(-40 140)', CC.wall(60, 380, 440, { polyp: g, bact: .25 })) + cal(470, 110, "10", 1) + T("سنين", 470, 200, 22, INK, 800); }
  var l2 = LN[2], k2 = clamp((t - l2.start) / .5), k3 = clamp((t - l2.start - 2.6) / .5);
  return s + man(190, 610, 1.1, { mouth: "frown", brows: "worried" }) + woman(430, 610, 1.08, { mouth: "frown", brows: "worried" }) + numBox("#1", 190, 120, k2, 40) + numBox("#2", 430, 120, k3, 40) + G("", T("تحت الـ50", 304, 200, 26, ORANGE, 800), k2);
};
SCENE.bumper = function (u, t) { return G('translate(90 105) scale(.52) translate(-265 -205)', CC.colon({ polyp: { u: .78, r: 7 } })); };
SCENE.outro = function (svg, u, t) {
  window.__t = t; return G('translate(150 140) scale(.95) translate(-265 -205)', CC.colon({ polyp: { u: .78, r: 6 } })) + CC.broccoli(330, 250, .55) + G('translate(470 200)', CC.bowl(0, 0, 120, CC.heap(0, 6, 100, 16, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, .8, i); }, 2)), 1) +
    callout("1", 230, 70, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 470, 150, ease(u / .3 - 1));
};
