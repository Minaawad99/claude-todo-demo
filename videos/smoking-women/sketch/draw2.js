/* «السيجارة والست» — the organs and the everyday things (added to SW). Real shapes from refs/SOURCES.md: the brain traced from
   the model photo (img/brain2.jpg) with its gyri, cerebellum and stem; the lungs, trachea and bronchial tree after the
   respiratory diagram (img/lungs2.jpg); the uterus, tubes and ovaries after the reproductive diagram (img/repro2.jpg); the
   upper femur after the osteoporosis hip (img/bone2.jpg); the hookah traced from img/hookah.jpg; the skin block after the
   young / aged skin diagrams; the pill pack after img/pills.jpg. Same hand as draw.js. */
(function () {
var K = KH, S = SW, f = K.f, rnd = K.rnd, line = K.line, solid = K.solid, vol = K.vol, place = K.place, G = K.G, CR = K.CR, clipTo = K.clipTo;
var psolid = S.psolid, circ = S.circ, ell = S.ell, rect = S.rect, shadow = S.shadow, cyl = S.cyl, vessel = S.vessel, now = S.now, lerp = S.lerp, clamp = S.clamp, uid = S.uid;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", RED = "#c3203a";
function hb(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#khh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function inside(P, x, y) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; } return c; }

// ════════ THE BRAIN, side view (outline traced from img/brain2.jpg, in its pixels): the cerebrum with gyri and sulci (the
//  folds meander, each with a lit ridge and a dark groove), the lateral (Sylvian) fissure, the temporal lobe below it, the
//  cerebellum with its fine parallel folia, the brainstem; o.glow: the reward centre deep inside lights up and dopamine
//  sparks spread (0..1); o.nic: nicotine dots arriving up the stem. Placed at its centre. ══
function brain(x, y, s, o) {
  o = o || {}; var t = now(), out = "", B = SWT.brain;
  out += shadow(320, 560, 220, 18, .18);
  // the brainstem and the cerebellum, behind the cerebrum
  out += psolid([[392, 440], [430, 440], [444, 520], [420, 552], [400, 550], [396, 500]], "#c9725e", 2.2) + line([[404, 450], [410, 540]], "#fff", 3, ' opacity=".35"');
  var CB = [[360, 400], [420, 372], [490, 378], [516, 404], [508, 440], [470, 462], [410, 462], [370, 440]];
  out += solid(CB, "#d99887", 2.4) + clipTo(CB, Array.apply(null, Array(16)).map(function (_, i) { var yy = 382 + i * 5.4; return line([[352, yy + 10], [420, yy - 4 + Math.sin(i) * 3], [520, yy + 8]], "#9a5244", 1.3, ' opacity=".75"'); }).join('') + hb([[520, 410], [470, 466]], 30, .5));
  // the cerebrum
  var CE = B.filter(function (p) { return !(p[0] > 360 && p[1] > 430); });
  out += solid(CE, "url(#swBrain)", 2.6);
  // gyri: seeded meandering sulci inside the cerebrum (dark groove with a lit ridge beside it)
  var g = "", n = 0;
  for (var i = 0; i < 110; i++) { var px = 70 + rnd(i * 2.3) * 500, py = 110 + rnd(i * 4.1 + 1) * 300; if (!inside(CE, px, py) || (py > 330 && px > 230 && px < 500 && py < 345)) continue;
    var pts = [[px, py]], a = rnd(i * 7) * 6.28, L = 4 + Math.floor(rnd(i * 5) * 4);
    for (var k = 0; k < L; k++) { a += (rnd(i * 13 + k) - .5) * 2.2; px += Math.cos(a) * 14; py += Math.sin(a) * 14; pts.push([px, py]); }
    g += line(pts, "#8e4638", 5.5, ' opacity=".85"') + line(pts.map(function (p) { return [p[0] - 5, p[1] - 5]; }), "#fff", 3.5, ' opacity=".4"') + line(pts.map(function (p) { return [p[0] + 4, p[1] + 5]; }), "#c27a68", 4, ' opacity=".5"'); n++; }
  // the Sylvian fissure and the temporal lobe's upper edge, the central sulcus
  g += line([[236, 350], [300, 318], [380, 298], [450, 296], [500, 312]], "#7e3a30", 5) + line([[240, 344], [304, 312], [384, 292], [452, 290]], "#fff", 2.4, ' opacity=".4"');
  g += line([[330, 106], [320, 160], [300, 220], [296, 280]], "#7e3a30", 4.2, ' opacity=".9"');
  g += hb([[560, 220], [540, 360], [470, 440], [300, 400]], 50, .45) + ell(250, 190, 120, 60, "#fff", 0, ' opacity=".25" filter="url(#khSm)"');
  out += clipTo(CE, g);
  out += '<path d="' + CR(CE, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  if (o.glow) { var k2 = .7 + .3 * Math.sin(t * 4);
    out += circ(300, 300, 120 * o.glow, "url(#swDopa)", 0, ' opacity="' + f(.9 * k2) + '"');
    for (i = 0; i < 18; i++) { var aa = i / 18 * 6.28 + t * .4, rr = (30 + ((t * 40 + i * 17) % 110)) * o.glow; out += circ(300 + Math.cos(aa) * rr, 300 + Math.sin(aa) * rr * .7, 4, "#ffd54a", 1, ' opacity="' + f(1 - rr / 140) + '"'); } }
  if (o.nic) for (i = 0; i < 6; i++) { var u = ((t * .5 + i / 6) % 1); out += circ(lerp(420, 300, u) + Math.sin(u * 6 + i) * 10, lerp(560, 300, u), 6, "#6d6a64", 1.4, ' opacity="' + f(Math.min(1, 3 * (1 - u))) + '"'); }
  return place(x, y, s, G('translate(-314 -330)', out));
}

// ════════ THE LUNGS (after img/lungs2.jpg, its pixels): two lungs with their lobes and fissures, the trachea with its
//  cartilage rings, the bronchi branching into a fine tree, alveolar texture, the dome of the diaphragm; o.breath (they
//  swell), o.dark (tar, 0..1), o.tumor (a mass in the upper right lobe), o.short (breath comes short and fast). ══
function lungs(x, y, s, o) {
  o = o || {}; var t = now(), rate = o.short ? 1.4 : .45, br = o.breath == null ? .5 + .5 * Math.sin(t * rate * 6.28) : o.breath, out = "";
  var LL = [[255, 325], [225, 335], [195, 365], [170, 405], [160, 450], [158, 500], [162, 540], [180, 575], [210, 575], [240, 568], [268, 560], [290, 548], [282, 520], [268, 470], [264, 430], [274, 400], [292, 380], [298, 345], [285, 330]];
  var RL = [[345, 330], [375, 330], [410, 350], [440, 380], [460, 420], [472, 470], [475, 520], [468, 575], [445, 568], [410, 560], [380, 548], [360, 530], [352, 500], [366, 470], [368, 430], [358, 400], [350, 370]];
  out += '<path d="M150 590 Q315 500 485 590 L485 610 L150 610 Z" fill="#e7a99a" stroke="' + INK + '" stroke-width="2"/>' + hb([[160, 600], [480, 600]], 14, .4);
  var sc = 1 + br * .035, dk = o.dark || 0;
  [LL, RL].forEach(function (P, j) { var cx = j ? 410 : 220;
    var inner = solid(P, dk > .5 ? "url(#swLungD)" : "url(#swLung)", 2.6) +
      clipTo(P, Array.apply(null, Array(120)).map(function (_, i) { var px = cx - 70 + rnd(i * 3 + j) * 140, py = 330 + rnd(i * 5 + j) * 250; return circ(px, py, 3 + rnd(i) * 3, dk > .5 ? "#2e2422" : "#e58a7c", 0, ' opacity=".5"'); }).join('') +
        (dk > 0 && dk <= .5 ? Array.apply(null, Array(40)).map(function (_, i) { return circ(cx - 60 + rnd(i * 7 + j) * 120, 340 + rnd(i * 9) * 230, 3 + rnd(i * 2) * 6, "#3a2e2a", 0, ' opacity="' + f(dk * 1.4) + '"'); }).join('') : '') +
        // fissures between the lobes
        line(j ? [[470, 400], [420, 450], [370, 470]] : [[175, 410], [230, 470], [270, 530]], INK, 1.8, ' opacity=".7"') + (j ? line([[474, 470], [420, 480], [372, 500]], INK, 1.6, ' opacity=".6"') : '') +
        hb(j ? [[470, 420], [470, 560], [400, 560]] : [[280, 400], [285, 540], [200, 575]], 26, .5) + ell(cx - 20, 400, 30, 50, "#fff", 0, ' opacity=".25" filter="url(#khSm)"'));
    out += G('translate(' + cx + ' 330) scale(' + f(sc) + ') translate(' + (-cx) + ' -330)', inner); });
  // trachea with cartilage rings, the bronchi and their tree
  out += psolid([[298, 262], [328, 262], [326, 392], [300, 392]], "#f0b4a8", 2.2);
  for (var i = 0; i < 12; i++) out += line([[299, 268 + i * 10], [313, 272 + i * 10], [327, 268 + i * 10]], "#c98074", 2.2);
  var tree = function (p, a, L, d, j) { if (d === 0) return ""; var q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L];
    return line([p, q], d > 3 ? "#d8857a" : "#a84a40", d * 1.6 + .8, d > 3 ? '' : ' opacity=".8"') + tree(q, a - .45 - rnd(d * 7 + j) * .2, L * .72, d - 1, j * 2 + 1) + tree(q, a + .45 + rnd(d * 5 + j) * .2, L * .72, d - 1, j * 2 + 2); };
  out += tree([313, 392], 2.3, 46, 5, 1) + tree([313, 392], .84, 46, 5, 2);
  if (o.tumor) { var tp = [[228, 390], [248, 378], [262, 392], [258, 414], [236, 420], [222, 406]]; out += solid(tp, "#e8d2a8", 2) + clipTo(tp, Array.apply(null, Array(12)).map(function (_, i) { return circ(222 + rnd(i * 3) * 40, 380 + rnd(i * 5) * 40, 4, "#c9a46a", 1, ''); }).join('')) + circ(242, 398, 34 + 4 * Math.sin(t * 3), "none", 0, ' stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5"'); }
  return place(x, y, s, G('translate(-315 -430)', out));
}

// ════════ THE UTERUS, TUBES AND OVARIES, front view in section (after img/repro2.jpg): the muscular wall with its fibres, the
//  lining (endometrium) round the triangular cavity, the cervix with its canal folds, the vagina's top, the two fallopian
//  tubes arching out to their fringed ends, the ovaries with follicles (each a fluid bubble with an egg inside) at all
//  sizes; o.damage (0..1): fewer, smaller, greyer follicles, a few eggs cracked; o.age (the reserve emptying). ══
function uterus(x, y, s, o) {
  o = o || {}; var t = now(), out = "", dm = o.damage || 0;
  // tubes
  [-1, 1].forEach(function (sd) { var cx = 315, P = [[cx + sd * 70, 120], [cx + sd * 130, 70], [cx + sd * 200, 60], [cx + sd * 250, 80], [cx + sd * 270, 110]];
    out += line(P, INK, 22) + line(P, "#f2b6a2", 18) + line(P.map(function (p) { return [p[0], p[1] - 4]; }), "#fff", 4, ' opacity=".45"');
    for (var i = 0; i < 7; i++) { var a = -1.2 + i * .42; out += line([[cx + sd * 270, 110], [cx + sd * (284 + Math.cos(a) * 26), 110 + Math.sin(a) * 30 + Math.sin(t * 2 + i) * 2]], INK, 8) + line([[cx + sd * 270, 110], [cx + sd * (284 + Math.cos(a) * 26), 110 + Math.sin(a) * 30 + Math.sin(t * 2 + i) * 2]], "#f2a48e", 5); }
    // the ovary, held by its ligament, follicles inside
    var ox = cx + sd * 215, oy = 150, OV = [[ox - 52, oy], [ox - 40, oy - 28], [ox, oy - 36], [ox + 42, oy - 26], [ox + 54, oy], [ox + 40, oy + 26], [ox, oy + 34], [ox - 42, oy + 26]];
    out += line([[cx + sd * 82, 160], [ox - sd * 40, oy + 6]], "#e9a08c", 7);
    var fol = "", N = Math.round(lerp(14, 4, dm));
    for (i = 0; i < N; i++) { var fx = ox - 36 + rnd(i * 3 + sd + 5) * 72, fy = oy - 22 + rnd(i * 7 + sd + 5) * 44, r = (4 + rnd(i * 11) * (i === 0 ? 12 : 7)) * lerp(1, .7, dm);
      fol += circ(fx, fy, r, dm > .5 ? "#d8d0c0" : "url(#swFoll)", 1.4) + circ(fx - r * .2, fy + r * .1, Math.max(1.4, r * .32), dm > .5 && i % 2 ? "#a89a88" : "#f2c46a", 1, '') + circ(fx - r * .35, fy - r * .35, r * .22, "#fff", 0, ' opacity=".8"');
      if (dm > .5 && i % 2) fol += line([[fx - r * .3, fy - r * .3], [fx + r * .2, fy + r * .3]], INK, 1.2); }
    out += solid(OV, dm > .5 ? "#d7b0a2" : "url(#swOvary)", 2.4) + clipTo(OV, fol + hb([[ox + 50, oy - 10], [ox + 20, oy + 34]], 18, .5)); });
  // the uterus body in section: the wall, the lining, the cavity
  var U = [[230, 110], [262, 74], [315, 64], [368, 74], [400, 110], [398, 170], [380, 230], [362, 280], [352, 330], [350, 380], [280, 380], [278, 330], [268, 280], [250, 230], [232, 170]];
  out += solid(U, "url(#swUterus)", 2.6);
  var wall = "";
  for (var i = 0; i < 14; i++) wall += line([[240 + i * 2, 120 + i * 12], [315, 90 + i * 16], [390 - i * 2, 120 + i * 12]], "#c0645a", 1.4, ' opacity=".45"');
  var EN = [[262, 112], [315, 96], [368, 112], [340, 190], [324, 250], [306, 250], [290, 190]];
  wall += solid(EN, "#c8423e", 2) + K.shape([[280, 120], [315, 110], [350, 120], [326, 186], [315, 236], [304, 186]], "#f6d7cf", 1.4);
  wall += psolid([[300, 250], [330, 250], [334, 380], [296, 380]], "#f4c8bd", 1.6);
  for (i = 0; i < 6; i++) wall += ell(315, 262 + i * 18, 9 - i * .6, 5, "#c0645a", 1.2);
  wall += hb([[396, 120], [382, 260], [352, 378]], 30, .5);
  out += clipTo(U, wall) + '<path d="' + CR(U, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  out += psolid([[270, 380], [360, 380], [380, 470], [250, 470]], "#e7a397", 2.2) + clipTo([[270, 380], [360, 380], [380, 470], [250, 470]], Array.apply(null, Array(8)).map(function (_, i) { return line([[262, 392 + i * 10], [315, 398 + i * 10], [368, 392 + i * 10]], "#c0645a", 1.3, ' opacity=".6"'); }).join(''));
  return place(x, y, s, G('translate(-315 -250)', out));
}

// ════════ THE UPPER FEMUR cut open (after img/bone2.jpg): the ball of the head in its socket, the neck at 130°, the greater
//  and lesser trochanters, the shaft with its hard outer shell (cortex) and the spongy bone inside (trabeculae); o.porous
//  (0..1) thins the shell, opens big holes, o.crack draws the neck fracture. Local units around the neck. ══
function femur(x, y, s, o) {
  o = o || {}; var out = "", pr = o.porous || 0, t = now();
  var F = [[-70, -150], [-30, -178], [16, -176], [48, -150], [56, -112], [80, -96], [120, -104], [146, -86], [150, -50], [128, -16], [108, 30], [100, 110], [100, 230], [40, 230], [40, 110], [32, 40], [8, 0], [-30, -40], [-70, -74], [-92, -112]];
  out += shadow(70, 238, 70, 10, .2) + solid(F, "url(#swBone)", 2.8);
  // the marrow / spongy core, clipped inside the shell (thinner shell when porous)
  var th = lerp(16, 6, pr), IN = [[-62, -142], [-28, -164], [12, -162], [38, -142], [46, -108], [80, -84], [116, -90], [134, -76], [136, -50], [116, -18], [96 - th, 30], [88 - th, 110], [88 - th, 230], [52 + th, 230], [52 + th, 110], [44 + th * .5, 40], [18, 4], [-22, -34], [-60, -70], [-80, -110]];
  var sp = '<rect x="-120" y="-200" width="300" height="440" fill="' + (pr > .5 ? "#e0b48c" : "#f3c9a4") + '"/>';
  for (var i = 0; i < 260; i++) { var px = -90 + rnd(i * 3.7) * 240, py = -180 + rnd(i * 5.3 + 2) * 420, r = lerp(2.2 + rnd(i) * 2.6, 4 + rnd(i) * 10, pr);
    if (pr > .5 && i % 3 === 0) continue; sp += ell(px, py, r, r * (.6 + rnd(i * 9) * .6), "#a5563a", 0, ' opacity=".85" transform="rotate(' + f(rnd(i * 11) * 180) + ' ' + f(px) + ' ' + f(py) + ')"'); }
  // trabecular lines along the stress paths (they arch from the head down the neck into the shaft)
  if (pr < .6) for (i = 0; i < 9; i++) sp += line([[-60 + i * 6, -150 + i * 6], [0 + i * 4, -60 + i * 4], [50 + i * 3, 40], [60 + i * 2, 120]], "#d89a6e", 2, ' opacity=".7"');
  out += clipTo(IN, sp + hb([[140, -70], [110, 40], [96, 220]], 30, .5)) + '<path d="' + CR(IN, true) + '" fill="none" stroke="#b89060" stroke-width="1.6"/>';
  out += '<path d="M-60 -150 Q-20 -176 30 -164" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round" filter="url(#khSm1)"/>';
  if (o.crack) out += '<path d="M-6 -64 L10 -76 L4 -88 L22 -100 L18 -112 L34 -124" stroke="' + INK + '" stroke-width="3.4" fill="none"/>' + '<path d="M-6 -64 L10 -76 L4 -88 L22 -100 L18 -112 L34 -124" stroke="' + RED + '" stroke-width="1.4" fill="none" opacity="' + f(.6 + .4 * Math.sin(t * 5)) + '"/>';
  return place(x, y, s, out);
}

// ════════ AN ARTERY cut along its length: the three wall layers (the outer coat, the thick muscle ring, the smooth lining),
//  the blood flowing (red cells tumbling); o.narrow (0..1): the muscle tightens and the channel pinches; o.plaque. Local:
//  from -L/2 to L/2 along x, radius R. ══
function artery(x, y, s, o) {
  o = o || {}; var t = now(), out = "", L = o.L || 520, R = o.R || 80, nw = o.narrow || 0, id = uid("swa");
  function wallY(u, r) { var pinch = nw * Math.exp(-Math.pow(u / (L * .18), 2)); return r * (1 - pinch * .55); }
  var top = [], bot = [], itop = [], ibot = [], N = 30;
  for (var i = 0; i <= N; i++) { var u = -L / 2 + i * L / N; top.push([u, -wallY(u, R)]); bot.push([u, wallY(u, R)]); itop.push([u, -wallY(u, R * .66) + (nw ? 0 : 0)]); ibot.push([u, wallY(u, R * .66)]); }
  var outer = top.concat(bot.slice().reverse()), lumen = itop.concat(ibot.slice().reverse());
  out += '<path d="' + CR(outer, true, .5) + '" fill="#d98a7a" stroke="' + INK + '" stroke-width="2.6"/>';
  var mid = top.map(function (p) { return [p[0], p[1] * .86]; }).concat(bot.map(function (p) { return [p[0], p[1] * .86]; }).reverse());
  out += '<path d="' + CR(mid, true, .5) + '" fill="#c2564a" stroke="' + INK + '" stroke-width="1.4"/>';
  for (i = 0; i < 40; i++) { var ux = -L / 2 + i * L / 40; out += line([[ux, -wallY(ux, R * .84)], [ux + 6, -wallY(ux, R * .7)]], "#8e2e26", 1.6, ' opacity=".6"') + line([[ux, wallY(ux, R * .84)], [ux + 6, wallY(ux, R * .7)]], "#8e2e26", 1.6, ' opacity=".6"'); }
  out += '<path d="' + CR(lumen, true, .5) + '" fill="#f2c4b4" stroke="#f9e6de" stroke-width="5"/>';
  out += '<path d="' + CR(lumen, true, .5) + '" fill="#a01c18" stroke="' + INK + '" stroke-width="1.6"/>';
  // red cells flowing (slower and bunched at a narrowing)
  var cells = "";
  for (i = 0; i < 26; i++) { var sp = 60 * (1 - nw * .4), ux2 = ((t * sp + i * 41) % L) - L / 2, ry = (rnd(i * 3) - .5) * 2 * wallY(ux2, R * .5), sc = .8 + rnd(i) * .4;
    cells += G('translate(' + f(ux2) + ' ' + f(ry) + ') rotate(' + f((t * 40 + i * 30) % 360) + ') scale(' + f(sc) + ')', ell(0, 0, 13, 9, "url(#swRBC)", 1.4) + ell(0, 0, 6, 4, "url(#swRBCd)", 0)); }
  out += clipTo(lumen, cells + hb([[-L / 2, R * .5], [L / 2, R * .5]], 18, .4));
  out += '<path d="M' + (-L / 2 + 10) + ' ' + f(-R + 8) + ' H' + (L / 2 - 10) + '" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/>';
  // cut ends
  out += ell(-L / 2, 0, 18, R, "#d98a7a", 2) + ell(-L / 2, 0, 14, R * .86, "#c2564a", 1.4) + ell(-L / 2, 0, 10, wallY(-L / 2, R * .66), "#7c1410", 1.4);
  return place(x, y, s, out);
}

// ════════ MOLECULES and a RED BLOOD CELL: O2 (two red balls), CO (a black carbon and a red oxygen), the cell a biconcave disc
//  in three-quarter view with its pale centre; rbc(o.o2 count, o.co count) places them on the cell's surface. ══
function ball(cx, cy, r, col) { return circ(cx, cy, r, col, 2) + circ(cx, cy, r, "url(#khBall)", 0); }
function o2(x, y, s, rot) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', ball(-11, 0, 14, "#d9342b") + ball(11, 0, 14, "#d9342b")); }
function co(x, y, s, rot) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', ball(-12, 0, 15, "#2e2b2a") + ball(12, 0, 14, "#d9342b")); }
function rbc(x, y, s, o) {
  o = o || {}; var t = now(), out = "", nO = o.o2 || 0, nC = o.co || 0;
  out += shadow(0, 70, 120, 14, .2);
  out += ell(0, 0, 130, 82, "url(#swRBC)", 2.8) + ell(0, 0, 130, 82, "#000", 0, ' filter="url(#khsol)"') + ell(6, 6, 70, 40, "url(#swRBCd)", 0) + '<ellipse cx="4" cy="4" rx="70" ry="40" fill="none" stroke="#7a1410" stroke-width="2" opacity=".5"/>' + ell(-40, -40, 40, 14, "#fff", 0, ' opacity=".35" filter="url(#khSm2)"');
  var spots = [[-96, -34], [-50, -66], [10, -76], [70, -62], [108, -24], [100, 34], [50, 66], [-20, 72], [-84, 46]];
  for (var i = 0; i < spots.length; i++) { var p = spots[i], bob = Math.sin(t * 2 + i) * 2;
    if (i < nC) out += co(p[0], p[1] + bob, .9, i * 40); else if (i < nC + nO) out += o2(p[0], p[1] + bob, .9, i * 40); }
  return place(x, y, s, out);
}

// ════════ A BUS SEAT, side view (the double seat of a city bus): the steel frame with its leg and rail, the blue cushion and
//  backrest with seams, the grab handle on top; o.who: a ball-and-stick molecule sitting on it (CO), another (O2) standing
//  and holding the ceiling strap. Local: floor at 0. ══
function busSeat(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  out += rect(-260, 0, 560, 14, "#8d969d", 2) + hb([[-260, 7], [300, 7]], 12, .4);
  out += rect(-150, -330, 400, 150, "#cfe3ef", 2.4, 10) + rect(-140, -320, 380, 130, "url(#swGlassX)", 0) + line([[-150, -255], [250, -255]], INK, 2);
  out += line([[-60, -110], [-60, 0]], "#8d969d", 10) + line([[-60, -110], [-60, 0]], "#e9ecee", 3);
  out += K.solid([[-140, -120], [40, -120], [52, -104], [40, -86], [-140, -86], [-150, -104]], "url(#swSeat)", 2.4);
  out += K.solid([[-150, -124], [-130, -300], [-100, -316], [-80, -300], [-110, -124]], "url(#swSeat)", 2.4) + line([[-122, -150], [-104, -290]], "#7ea6c8", 2, ' opacity=".6"');
  out += line([[-110, -300], [-96, -340], [-60, -344]], "#c9cfd4", 9) + line([[-110, -300], [-96, -340], [-60, -344]], "#fff", 3, ' opacity=".7"');
  out += line([[210, -460], [210, -380]], "#c9cfd4", 5) + '<path d="M196 -380 q14 -20 28 0 l-4 30 h-20 z" fill="#2b2c31" stroke="' + INK + '" stroke-width="2"/>';
  if (o.who !== false) { out += co(-50, -150 + Math.sin(t * 2) * 2, 2.2, 0) + '<text x="-50" y="-196" text-anchor="middle" style="font:800 22px \'Noto Sans\';fill:#2a2016">CO</text>';
    out += o2(210, -300 + Math.sin(t * 1.6) * 6, 2.2, 90) + line([[210, -350], [210, -330]], INK, 2) + '<text x="260" y="-300" style="font:800 22px \'Noto Sans\';fill:#2a2016">O₂</text>'; }
  return place(x, y, s, out);
}

// ════════ A SKIN BLOCK, cut on two faces (after the young / aged skin diagrams): the epidermis with its wavy base, the dermis
//  with collagen bundles (thick pink-violet ropes) and elastin (thin teal springs), fibroblast cells, small vessels, the
//  fat lobules below; o.damage (0..1): collagen bundles broken into short bits, elastin unravelled, the surface folds into
//  a wrinkle, vessels narrowed and fewer. Local: the front face 360 × 300 from 0,0. ══
function skinBlock(x, y, s, o) {
  o = o || {}; var t = now(), dm = o.damage || 0, out = "", W = 360, D = 70, wr = dm * 34;
  out += shadow(W / 2 + 30, 306, W * .6, 12, .2);
  var surf = []; for (var i = 0; i <= 24; i++) { var u = i / 24; surf.push([u * W, -wr * Math.exp(-Math.pow((u - .5) / .06, 2)) + Math.sin(u * 40) * 1.2]); }
  // the top surface (receding) and the side
  out += psolid([[0, 0], [D, -D * .6], [W + D, -D * .6], [W, 0]], "#f1c2a8", 2.2) + psolid([[W, 0], [W + D, -D * .6], [W + D, 300 - D * .6], [W, 300]], "#e9b597", 2.2);
  if (dm > 0) out += line([[W * .5 - 10, 0], [W * .5 + D - 10, -D * .6]], "#a06a52", 3 + dm * 3);
  var FR = surf.concat([[W, 300], [0, 300]]);
  var body = '<rect x="-10" y="-60" width="' + (W + 20) + '" height="380" fill="url(#swDerm)"/>';
  // epidermis band
  var base = []; for (i = 0; i <= 30; i++) { var u2 = i / 30; base.push([u2 * W, 46 + Math.sin(u2 * 22) * 9 * (1 - dm * .7)]); }
  body += '<path d="' + CR(surf.concat(base.slice().reverse()), true) + '" fill="#f6c7b0" stroke="#c98a72" stroke-width="1.4"/>' + line(surf.map(function (p) { return [p[0], p[1] + 8]; }), "#e9a890", 1.2, ' opacity=".7"');
  // fat lobules
  for (i = 0; i < 14; i++) body += ell(14 + i * 26, 262 + (i % 2) * 10, 16, 20, "url(#swFat)", 1.2);
  // collagen bundles and elastin
  for (i = 0; i < 9; i++) { var yy = 80 + i * 18, pts = []; for (var k = 0; k <= 12; k++) pts.push([k * W / 12, yy + Math.sin(k * 1.3 + i) * 8]);
    if (dm < .5) body += line(pts, "#7a3e72", 9) + line(pts, "#b76aa8", 6) + line(pts.map(function (p) { return [p[0], p[1] - 2]; }), "#e7b6dc", 1.6, ' opacity=".8"');
    else for (k = 0; k < 12; k += 2) { var a = pts[k], b = pts[k + 1]; body += line([a, [lerp(a[0], b[0], .6), lerp(a[1], b[1], .6) + 4]], "#7a3e72", 7) + line([a, [lerp(a[0], b[0], .6), lerp(a[1], b[1], .6) + 4]], "#b76aa8", 4.5); } }
  for (i = 0; i < 7; i++) { var ex = 30 + i * 50, sp2 = []; for (k = 0; k <= 16; k++) sp2.push([ex + Math.sin(k * 1.6) * (dm > .5 ? 14 : 6), 70 + k * 10]);
    body += line(dm > .5 ? sp2.slice(0, 7) : sp2, "#2f8a8a", 2.2); }
  for (i = 0; i < 10; i++) body += ell(20 + rnd(i * 3) * 320, 90 + rnd(i * 5) * 140, 7, 4, "#5a7ec8", 1.2) + circ(20 + rnd(i * 3) * 320, 90 + rnd(i * 5) * 140, 2, "#22305a", 0);
  body += line([[0, 230], [120, 218], [240, 236], [W, 222]], "#c43a30", dm > .5 ? 2.2 : 4.5) + line([[0, 240], [140, 230], [260, 246], [W, 234]], "#3f6fb8", dm > .5 ? 2 : 4);
  body += hb([[W - 10, 20], [W - 10, 290]], 30, .45);
  out += clipTo(FR, body) + '<path d="' + CR(FR, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  return place(x, y, s, out);
}

// ════════ LIPS close up with the smoker's lines (vertical creases round the mouth) ══
function lipsClose(x, y, s, o) {
  o = o || {}; var dm = o.damage || 0, out = "";
  out += ell(0, 0, 230, 150, "#e9b497", 0, ' filter="url(#khblur)"') + ell(0, 10, 210, 130, "#e7b092", 0);
  var UP = [[-150, 0], [-90, -40], [-30, -52], [0, -40], [30, -52], [90, -40], [150, 0], [60, 6], [0, 10], [-60, 6]], LO = [[-150, 0], [-60, 10], [0, 12], [60, 10], [150, 0], [90, 54], [0, 70], [-90, 54]];
  out += solid(UP, "#c46a6e", 2.4) + solid(LO, "#d07a7c", 2.4) + line([[-140, 2], [0, 12], [140, 2]], "#6e2a30", 3);
  out += ell(0, 40, 50, 12, "#fff", 0, ' opacity=".35" filter="url(#khSm2)"');
  for (var i = 0; i < 18; i++) { var u = -1 + i / 8.5, px = u * 150, top = i % 2 === 0; if (dm < .1) continue;
    out += line([[px, top ? -48 + Math.abs(u) * 30 : 60 - Math.abs(u) * 26], [px + rnd(i) * 6 - 3, top ? -48 + Math.abs(u) * 30 - 40 * dm : 60 - Math.abs(u) * 26 + 40 * dm]], "#8a4a3a", 2.8, ' opacity="' + f(dm) + '"'); }
  return place(x, y, s, out);
}

// ════════ A PILL PACK (after img/pills.jpg): a 28-day blister in its gold-foil card, four rows of seven, the pills domed in
//  their clear bubbles, a few pressed out; o.taken pills gone. Local: 300 × 170 centred. ══
function pills(x, y, s, o) {
  o = o || {}; var out = "", taken = o.taken == null ? 9 : o.taken;
  out += shadow(10, 96, 160, 12, .2) + S.psolid([[-150, -85], [150, -85], [150, 85], [-150, 85]], "url(#swGold)", 2.4);
  for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) { var i = r * 7 + c, px = -120 + c * 40, py = -54 + r * 36;
    out += ell(px, py, 15, 13, "#f3efe6", 1.4) + ell(px - 4, py - 4, 6, 4, "#fff", 0, ' opacity=".7"');
    if (i >= taken) out += circ(px, py, 9.5, r === 3 ? "#e8a2b4" : "#fbf7ef", 1.4) + circ(px - 3, py - 3, 3, "#fff", 0); else out += line([[px - 8, py - 6], [px + 7, py + 5]], "#8a6420", 1.4) + line([[px + 6, py - 7], [px - 5, py + 6]], "#8a6420", 1.4); }
  return place(x, y, s, out);
}

// ════════ A CLOT in a vein (lengthwise cut): the vein wall, the clot a dark red mass of fibrin threads with trapped cells,
//  the blood held back behind it; o.grow 0..1 ══
function clot(x, y, s, o) {
  o = o || {}; var t = now(), g = o.grow == null ? 1 : o.grow, out = artery(0, 0, 1, { L: 520, R: 70, narrow: 0 });
  var C = [[-40 * g, -44 * g], [10, -48 * g], [60 * g, -36 * g], [80 * g, 0], [60 * g, 38 * g], [0, 46 * g], [-50 * g, 36 * g], [-70 * g, 0]];
  var inner = ""; for (var i = 0; i < 18; i++) inner += line([[-70 + rnd(i) * 140, -46 + rnd(i * 2) * 92], [-70 + rnd(i * 3) * 140, -46 + rnd(i * 4) * 92]], "#f2d6a8", 1.4, ' opacity=".8"');
  for (i = 0; i < 12; i++) inner += ell(-60 + rnd(i * 5) * 120, -36 + rnd(i * 6) * 72, 9, 6, "#d23a33", 1);
  out += solid(C, "#6e1210", 2.4) + clipTo(C, inner);
  return place(x, y, s, out);
}

// ════════ SLIM AND REGULAR cigarettes side by side, the same three poisons streaming from both ══
function slimVsRegular(x, y, s) {
  var out = S.cigarette(-250, -50, 1, 0, { L: 470, w: 26, ash: 18 }) + S.cigarette(-250, 60, 1, 0, { L: 520, w: 15, ash: 12 });
  out += '<path d="M-210 100 q10 -16 20 0 q10 16 20 0" stroke="#c9a24a" stroke-width="2" fill="none"/>';
  return place(x, y, s, out);
}

// ════════ THE HOOKAH (outline traced from img/hookah.jpg, its pixels): the clay bowl with the foil and two glowing coals,
//  the windscreen, the tray, the stem with its turned wooden beads, the hose port and the hose with its wooden mouthpiece,
//  the glass base with the water inside and smoke bubbles rising; o.puff (bubbles). Placed at its centre. ══
function hookah(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  out += shadow(185, 604, 110, 14, .25);
  // the hose (behind the stem on the right), the mouthpiece
  var hose = [[176, 436], [230, 402], [300, 410], [330, 450], [318, 500], [290, 520]];
  out += line(hose, INK, 18) + line(hose, "#2b2c31", 14) + line(hose.map(function (p) { return [p[0] - 2, p[1] - 4]; }), "#6a6c74", 3, ' opacity=".7"');
  for (var i = 0; i < 18; i++) { var p = K.along ? null : null; }
  out += K.solid([[286, 512], [300, 526], [268, 586], [256, 580]], "url(#swBrass)", 2) + line([[270, 560], [282, 536]], "#fff", 2, ' opacity=".5"');
  // the glass base: dark tinted glass, the water and bubbles
  var BASE = [[160, 470], [210, 470], [214, 500], [250, 530], [270, 566], [262, 596], [230, 606], [140, 606], [108, 596], [100, 566], [120, 530], [156, 500]];
  out += K.solid(BASE, "url(#swBaseGlass)", 2.6);
  var wat = "", lv = 520 + Math.sin(t * 2) * 1.5;
  wat += '<rect x="90" y="' + f(lv) + '" width="200" height="100" fill="#6fa6c8" opacity=".55"/>' + line([[96, lv], [274, lv]], "#bfe6ff", 2, ' opacity=".8"');
  for (i = 0; i < 10; i++) { var bu = (t * .8 + i / 10) % 1; wat += circ(185 + Math.sin(i * 3 + t * 3) * 14, lerp(590, lv + 4, bu), 3 + rnd(i) * 4, "none", 0, ' stroke="#e6f6ff" stroke-width="1.6" opacity="' + f(o.puff === false ? 0 : 1 - bu * .6) + '"'); }
  wat += line([[185, 470], [185, 590]], "#c9cfd4", 5, ' opacity=".7"') + '<path d="M118 540 Q112 570 124 596" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>';
  out += clipTo(BASE, wat) + '<path d="' + CR(BASE, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // the hose port and the coupling
  out += psolid([[168, 410], [202, 410], [206, 470], [164, 470]], "#2b2c31", 2.2) + cyl([196, 434], [222, 416], 16, "#3a3b41", "#111");
  // the stem with turned wooden beads
  var beads = [[178, 6], [205, 12], [232, 9], [262, 11], [290, 9], [326, 13], [362, 10], [392, 13]];
  out += psolid([[176, 160], [194, 160], [194, 410], [176, 410]], "url(#swBrass)", 2);
  beads.forEach(function (b, j) { var bp = [[170, b[0] - b[1]], [200, b[0] - b[1]], [200 + b[1] * .6, b[0]], [200, b[0] + b[1]], [170, b[0] + b[1]], [170 - b[1] * .6, b[0]]]; out += K.solid(bp, "url(#swBrass)", 2) + line([[176, b[0] - b[1] + 3], [176, b[0] + b[1] - 3]], "#fff3d0", 2, ' opacity=".6"'); });
  out += rect(168, 296, 34, 8, "#e9ecee", 1.6) + rect(168, 168, 34, 8, "#e9ecee", 1.6);
  // the tray
  out += '<path d="M100 150 Q185 170 270 150 L262 140 Q185 156 108 140 Z" fill="url(#swBrass)" stroke="' + INK + '" stroke-width="2.2"/>' + ell(185, 142, 78, 10, "#2b2c31", 2);
  // the bowl, the foil, the coals, the windscreen
  out += K.solid([[160, 140], [176, 96], [170, 80], [200, 80], [194, 96], [210, 140]], "#2b2c31", 2.2) + line([[178, 136], [184, 98]], "#6a6c74", 3, ' opacity=".7"');
  out += psolid([[150, 58], [220, 58], [214, 84], [156, 84]], "#b85a3a", 2.2) + ell(185, 58, 36, 8, "#d8dde0", 2);
  for (i = 0; i < 10; i++) out += circ(160 + i * 5.6, 58 + Math.sin(i) * 3, 1.2, INK, 0);
  var gl = .7 + .3 * Math.sin(t * 3);
  out += circ(185, 40, 60, "url(#swGlow)", 0, ' opacity="' + f(gl) + '"') + psolid([[164, 54], [184, 50], [186, 40], [166, 42]], "url(#swCoal)", 1.8) + psolid([[188, 54], [208, 54], [206, 42], [188, 40]], "url(#swCoal)", 1.8);
  out += S.smokeUp([[185, 30]], 160, { n: 4, op: .5, drift: 20 });
  return place(x, y, s, G('translate(-185 -330)', out));
}

// ════════ FLAT CHARTS (kept flat): the nicotine level and the stress between cigarettes (a sawtooth), a craving wave ══
function nicChart(x, y, s, o) {
  o = o || {}; var t = now(), W = 520, H = 300, out = '<g data-flat="1">';
  out += rect(0, 0, W, H, "#f8f3e6", 2, 8) + line([[40, H - 40], [W - 20, H - 40]], INK, 2) + line([[40, 20], [40, H - 40]], INK, 2);
  var nic = [], str = [], N = 120, prog = o.k == null ? 1 : o.k;
  for (var i = 0; i <= N * prog; i++) { var u = i / N, c = (u * 3) % 1, lv = Math.exp(-c * 2.6); nic.push([40 + u * (W - 70), H - 50 - lv * (H - 110)]); str.push([40 + u * (W - 70), H - 50 - (1 - lv) * (H - 140) - 6]); }
  if (nic.length > 1) out += line(nic, BLUE, 4) + line(str, RED, 4, ' stroke-dasharray="10 6"');
  [0, 1, 2].forEach(function (k) { var px = 40 + k / 3 * (W - 70); if (k / 3 <= prog) out += S.cigarette(px - 16, 34, .2, 90, { L: 160, w: 24, ash: 0 }); });
  out += '</g>';
  return place(x, y, s, out);
}
function wave(x, y, s, o) {
  o = o || {}; var t = now(), W = 520, H = 240, out = '<g data-flat="1">', pts = [], k = o.k == null ? 1 : o.k;
  out += line([[20, H - 20], [W - 10, H - 20]], INK, 2);
  for (var i = 0; i <= 80 * k; i++) { var u = i / 80; pts.push([20 + u * (W - 40), H - 24 - Math.exp(-Math.pow((u - .35) / .16, 2)) * (H - 70)]); }
  if (pts.length > 1) out += '<path d="' + CR(pts.concat([[pts[pts.length - 1][0], H - 20], [20, H - 20]]), false) + '" fill="#bfe0f2" opacity=".7"/>' + line(pts, BLUE, 4.5);
  out += '</g>';
  return place(x, y, s, out);
}

// ════════ A WALL CALENDAR page with one day ringed in red ══
function calendar(x, y, s, o) {
  o = o || {}; var out = shadow(10, 210, 170, 12, .2) + psolid([[-160, -190], [160, -190], [160, 200], [-160, 200]], "#fbf8f1", 2.4);
  out += psolid([[-160, -190], [160, -190], [160, -110], [-160, -110]], RED, 2.4) + [-100, -40, 40, 100].map(function (cx) { return rect(cx - 6, -206, 12, 34, "#8d969d", 1.6, 5); }).join('');
  out += '<text x="0" y="-136" text-anchor="middle" style="font:800 34px \'Noto Sans Arabic\';fill:#fff">يناير</text>';
  for (var i = 0; i < 35; i++) { var c = i % 7, r = Math.floor(i / 7), px = -132 + c * 44, py = -76 + r * 56;
    out += '<text x="' + (px + 10) + '" y="' + (py + 20) + '" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:#2a2016;opacity:' + (i < 31 ? .85 : .2) + '">' + (i % 31 + 1) + '</text>'; }
  var k = o.ring == null ? 1 : o.ring, d = 15, cx2 = -132 + (d - 1) % 7 * 44 + 10, cy2 = -76 + Math.floor((d - 1) / 7) * 56 + 12;
  out += '<path d="M' + (cx2 - 26) + ' ' + cy2 + ' a26 24 0 1 1 3 10" stroke="' + RED + '" stroke-width="4" fill="none" stroke-dasharray="170" stroke-dashoffset="' + f(170 * (1 - k)) + '" stroke-linecap="round"/>';
  return place(x, y, s, out);
}

// ════════ AN EGYPTIAN TEA GLASS (estikana) on its saucer with the spoon, the tea glowing amber, steam ══
function teaGlass(x, y, s) {
  var t = now(), out = shadow(0, 8, 110, 12, .25) + ell(0, 0, 110, 20, "#f3efe6", 2.2) + ell(0, -4, 80, 12, "#e2ddd0", 1.2);
  var GL = [[-56, -4], [-64, -110], [-52, -170], [52, -170], [64, -110], [56, -4]];
  out += clipTo(GL, '<rect x="-80" y="-150" width="160" height="160" fill="url(#swTea)"/>' + ell(0, -150, 60, 7, "#d4783a", 0));
  out += '<path d="' + CR(GL, true, .3) + '" fill="url(#swGlassX)" stroke="' + INK + '" stroke-width="2.4"/>' + ell(0, -170, 52, 8, "none", 2);
  out += line([[30, -230], [-10, -60]], "#c9cfd4", 6) + line([[30, -230], [-10, -60]], "#fff", 2, ' opacity=".7"');
  out += S.smokeUp([[-20, -180], [20, -180]], 120, { n: 3, op: .4 });
  return place(x, y, s, out);
}
// ════════ A PLATE after a meal (a fork, crumbs) ══
function plate(x, y, s) {
  var out = shadow(0, 10, 150, 16, .2) + ell(0, 0, 150, 52, "#fbf8f1", 2.4) + ell(0, -2, 104, 34, "#efe9dc", 1.4) + ell(-30, -10, 22, 8, "#d9a85a", 0, ' opacity=".6"') + ell(30, 4, 14, 6, "#b8742c", 0, ' opacity=".5"');
  out += line([[60, -30], [140, -66]], "#c9cfd4", 7) + line([[60, -30], [140, -66]], "#fff", 2, ' opacity=".7"');
  return place(x, y, s, out);
}
// ════════ A GLASS OF WATER ══
function waterGlass(x, y, s) {
  var t = now(), GL = [[-50, 0], [-60, -200], [60, -200], [50, 0]], lv = -150 + Math.sin(t * 2) * 2;
  var out = shadow(0, 6, 70, 10, .22) + clipTo(GL, '<rect x="-70" y="' + f(lv) + '" width="140" height="160" fill="url(#swWater)"/>' + [0, 1, 2, 3].map(function (i) { return circ(-20 + i * 14, -20 - ((t * 30 + i * 30) % 120), 3, "none", 0, ' stroke="#fff" stroke-width="1.4"'); }).join(''));
  out += '<path d="' + S.pd(GL) + '" fill="url(#swGlassX)" stroke="' + INK + '" stroke-width="2.4"/>' + ell(0, -200, 60, 9, "none", 2) + ell(0, lv, 56, 7, "#d8eefa", 1.2);
  return place(x, y, s, out);
}
// ════════ A FOREARM with a nicotine patch (the square patch with rounded corners, its printed label, the edge lifting a
//  little), and a strip of nicotine gum beside it ══
function patchArm(x, y, s) {
  var out = "", ARM = [[-300, -96], [-120, -92], [80, -74], [240, -56], [300, -48], [300, 44], [240, 52], [80, 70], [-120, 90], [-300, 96]];
  out += S.psolid([[-330, -110], [-250, -108], [-250, 108], [-330, 110]], "#24303d", 2.4);
  out += shadow(0, 100, 300, 14, .2) + solid(ARM, "#e0a98a", 2.4) + clipTo(ARM, hb([[-300, 66], [300, 66]], 30, .4) + ell(-40, -40, 220, 20, "#fff", 0, ' opacity=".25" filter="url(#khSm)"') + line([[-200, 0], [-60, 10], [80, 4]], "#5a7ec8", 3, ' opacity=".35"'));
  out += S.psolid([[-80, -60], [80, -60], [90, -50], [90, 50], [80, 60], [-80, 60], [-90, 50], [-90, -50]], "url(#swPatch)", 2.2);
  out += '<text x="0" y="-8" text-anchor="middle" style="font:800 22px \'Noto Sans\';fill:#4a6f8a">NICOTINE</text><text x="0" y="22" text-anchor="middle" style="font:700 18px \'Noto Sans\';fill:#4a6f8a">21 mg / 24 h</text>';
  out += '<path d="M80 -60 L92 -70 L100 -52" fill="#efe6d6" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, out);
}
function gum(x, y, s) {
  var out = shadow(0, 60, 130, 10, .2) + S.psolid([[-130, -50], [130, -50], [130, 50], [-130, 50]], "url(#swFoil)", 2.2);
  for (var i = 0; i < 10; i++) { var px = -104 + (i % 5) * 52, py = -22 + Math.floor(i / 5) * 44; out += rect(px - 18, py - 13, 36, 26, i < 3 ? "#c9c3b6" : "#fbf7ef", 1.4, 8) + (i < 3 ? '' : rect(px - 12, py - 9, 12, 5, "#fff", 0, 2)); }
  return place(x, y, s, out);
}
// ════════ A CLOCK face (hands set to h hours) ══
function clock(x, y, s, h, o) {
  o = o || {}; var out = shadow(0, 150, 120, 12, .2) + circ(0, 0, 140, "#bd552f", 2.8) + circ(0, 0, 122, "#fbf8f1", 2) + circ(0, 0, 122, "url(#khs)", 0);
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283, r0 = i % 5 ? 112 : 102; out += line([[Math.sin(a) * r0, -Math.cos(a) * r0], [Math.sin(a) * 118, -Math.cos(a) * 118]], INK, i % 5 ? 1.4 : 3.4); }
  for (i = 1; i <= 12; i++) { var a2 = i / 12 * 6.283; out += '<text x="' + f(Math.sin(a2) * 86) + '" y="' + f(-Math.cos(a2) * 86 + 8) + '" text-anchor="middle" style="font:700 22px \'Noto Serif\';fill:#2a2016">' + i + '</text>'; }
  var ha = (h % 12) / 12 * 6.283, ma = (h % 1) * 6.283;
  if (o.sweep) out += '<path d="M0 0 L0 -122 A122 122 0 ' + (ha > Math.PI ? 1 : 0) + ' 1 ' + f(Math.sin(ha) * 122) + ' ' + f(-Math.cos(ha) * 122) + ' Z" fill="#bfe0f2" opacity=".55"/>';
  out += line([[0, 0], [Math.sin(ha) * 60, -Math.cos(ha) * 60]], INK, 7) + line([[0, 0], [Math.sin(ma) * 96, -Math.cos(ma) * 96]], INK, 4) + circ(0, 0, 8, RED, 2);
  return place(x, y, s, out);
}
// ════════ A STAIRCASE in side view (for the breathless woman) ══
function stairs(x, y, s, n) {
  var out = "", N = n || 7, pts = [[0, 0]];
  for (var i = 0; i < N; i++) { pts.push([i * 80, -i * 50 - 50]); pts.push([(i + 1) * 80, -i * 50 - 50]); }
  pts.push([N * 80, 40]); pts.push([0, 40]);
  out += S.psolid(pts, "#d8cbb0", 2.4) + Array.apply(null, Array(N)).map(function (_, i) { return line([[i * 80, -i * 50 - 50], [(i + 1) * 80, -i * 50 - 50]], "#fff", 3, ' opacity=".6"'); }).join('');
  out += line([[0, -120], [N * 80, -N * 50 - 120]], "#8d969d", 6) + Array.apply(null, Array(N)).map(function (_, i) { return line([[i * 80 + 40, -i * 50 - 50], [i * 80 + 40, -i * 50 - 50 - 92]], "#8d969d", 3); }).join('');
  return place(x, y, s, out);
}
// ════════ A HEART RISK BAR (flat chart): the bar shrinks to a level ══
function bar(x, y, s, k, col, lab) { var out = '<g data-flat="1">' + rect(0, -30, 400, 60, "#f8f3e6", 2, 10) + rect(4, -26, Math.max(0, 392 * k), 52, col || RED, 0, 8) + '</g>'; return place(x, y, s, out); }

Object.assign(SW, { brain: brain, lungs: lungs, uterus: uterus, femur: femur, artery: artery, o2: o2, co: co, rbc: rbc, busSeat: busSeat, skinBlock: skinBlock, lipsClose: lipsClose,
  pills: pills, clot: clot, slimVsRegular: slimVsRegular, hookah: hookah, nicChart: nicChart, wave: wave, calendar: calendar, teaGlass: teaGlass, plate: plate, waterGlass: waterGlass,
  patchArm: patchArm, gum: gum, clock: clock, stairs: stairs, bar: bar, ball: ball });
})();
