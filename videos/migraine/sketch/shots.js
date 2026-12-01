// ── «الصداع النصفي» — shots. The hook is the 3D clip (../hook/); this page opens on the bumper.
// Reference before drawing (videos/_reference/README.md): v04 (head in profile, skull cut open, the brain inside, tan brain
// with gyri, cerebellum, brainstem) and v20 (pain: «the brain itself feels nothing», a probe touching the brain; a nerve
// to the skin). People from the shared person kit. Camera: the «طب إزاي؟» move (hold dead still, fly ~1.8 s, hold).
var BONE = "#efe3c8", BRAIN = "#dca996", BRAIND = "#b97c68", NERVE = "#e6c766", NERVED = "#b8963a", RED = "#b8473a", REDL = "#d9776a",
    ICE = "#bcd8ea", ICED = "#7fa9c6", MEN = "#9aa86e";
var HEADPATH = "M250 40 C380 30 482 92 490 200 C496 282 470 332 452 380 L452 800 L250 800 L250 560 C250 522 232 492 202 472 C172 456 142 452 122 442 C102 432 96 406 110 392 C100 382 96 366 106 356 C94 350 92 336 102 326 C96 312 92 302 86 292 C60 287 50 270 70 255 C86 222 110 182 116 150 C122 110 162 52 250 40 Z";
var SKULL = "M124 236 C112 150 168 62 262 56 C372 50 470 112 474 214 C476 268 462 312 440 344";
// The brain is traced from Gray's Anatomy plate 720 (median sagittal section, Wikimedia Commons, public domain): landmark
// points in the plate's pixels (600×526, frontal pole at the left), mapped into the head with GM(): x' = 140 + 0.575·(x − 32),
// y' = 76 + 0.575·(y − 55). Smooth closed/open curves through them (Catmull-Rom → cubic Béziers).
function GM(p) { return [140 + .575 * (p[0] - 32), 76 + .575 * (p[1] - 55)]; }
function smooth(pts, closed) {
  var q = pts.map(GM), n = q.length, d = "M" + f(q[0][0]) + " " + f(q[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = q[(i - 1 + n) % n], p1 = q[i], p2 = q[(i + 1) % n], p3 = q[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
var CEREBRUM = smooth([[34, 250], [42, 190], [70, 140], [120, 100], [190, 70], [260, 56], [330, 54], [400, 66], [460, 90], [515, 125], [555, 170], [582, 225], [592, 280], [585, 322], [555, 332], [500, 314], [440, 302], [380, 298], [335, 292], [300, 300], [268, 326], [248, 362], [226, 384], [195, 380], [160, 362], [120, 340], [78, 320], [48, 292]], true);
var CALLOSUM = smooth([[150, 272], [140, 240], [162, 212], [212, 195], [282, 188], [352, 192], [410, 210], [442, 240], [432, 264], [410, 258], [388, 238], [340, 222], [280, 218], [216, 224], [182, 242], [174, 264], [186, 284], [166, 292]], true);
var STEM = smooth([[292, 290], [336, 292], [352, 330], [350, 382], [340, 424], [334, 474], [332, 528], [288, 528], [284, 474], [268, 432], [248, 402], [242, 362], [254, 324]], true);
var PONS = smooth([[256, 330], [300, 318], [344, 336], [342, 392], [300, 410], [252, 400], [244, 364]], true);
var CEREB = smooth([[350, 318], [400, 306], [470, 304], [530, 318], [572, 346], [588, 392], [578, 440], [545, 478], [490, 500], [430, 500], [386, 482], [358, 450], [348, 410], [346, 360]], true);
var ARBOR = [[[376, 420], [420, 380], [470, 360], [520, 350]], [[420, 380], [440, 330]], [[400, 405], [470, 410], [540, 405]], [[410, 430], [470, 455], [520, 470]], [[470, 360], [500, 330]], [[470, 410], [520, 430]]].map(function (q) { return smooth(q, false); });
var SULCI = [[[96, 282], [104, 220], [150, 168], [235, 140], [330, 136], [400, 142], [440, 150], [462, 112]],      // cingulate
  [[508, 104], [498, 170], [472, 248]], [[472, 248], [520, 266], [586, 292]],                                       // parieto-occipital, calcarine
  [[70, 190], [100, 160], [96, 124]], [[150, 90], [176, 124], [160, 150]], [[216, 70], [232, 104], [214, 128]], [[300, 58], [296, 96], [312, 118]],
  [[370, 64], [356, 100], [376, 124]], [[430, 84], [452, 116], [432, 140]], [[530, 150], [512, 186], [540, 214], [560, 240]], [[548, 290], [520, 280]],
  [[60, 240], [90, 250]], [[200, 300], [230, 330]], [[120, 300], [150, 320]], [[510, 210], [480, 210]]].map(function (q) { return smooth(q, false); });
var BRAINP = CEREBRUM;
// nerve and arteries placed to the traced brain: the trigeminal leaves the side of the pons (its ganglion just in front),
// V1 to the eye and forehead, V2 to the cheek, V3 to the jaw; the internal carotid climbs to the skull base beside the
// pituitary, the external one goes to the face; the spinal cord carries on down the back of the neck.
var GAN = GM([232, 352]);
var V1 = "M" + f(GAN[0]) + " " + f(GAN[1]) + " C230 252 190 236 162 228 C148 222 138 206 132 190", V2 = "M" + f(GAN[0]) + " " + f(GAN[1] + 4) + " C222 266 172 276 118 288", V3 = "M" + f(GAN[0] + 4) + " " + f(GAN[1] + 6) + " C250 300 220 372 152 424",
    VMEN = "M" + f(GAN[0] + 6) + " " + f(GAN[1] - 6) + " C266 236 270 214 274 196", TRUNK = "M" + f(GM([258, 350])[0]) + " " + f(GM([258, 350])[1]) + " L" + f(GAN[0]) + " " + f(GAN[1]);
var VES = ["M272 242 C268 204 258 172 238 132", "M266 200 C300 172 348 152 404 142", "M252 164 C232 150 206 146 182 156", "M244 140 C246 118 258 104 276 96"];
var CAR = "M300 800 L298 560", CARI = "M298 560 C304 500 304 440 296 390 C290 350 284 314 276 " + f(GM([240, 340])[1]), CARE = "M298 560 C280 522 256 488 234 458 C214 432 206 404 204 372";
var CORD = "M" + f(GM([310, 528])[0]) + " " + f(GM([310, 528])[1]) + " C312 400 330 470 344 560 L352 800";
var HC = [300, 410, 1], BR = [300, 200, 1.75], NV = [240, 262, 1.6], NK = [320, 600, 1.7];
function pulse(t, rate) { return Math.max(0, 1 - ((t * (rate || 1.25)) % 1) * 3); }        // a heartbeat about every 0.8 s
function life(t) { return Math.sin(t * 1.6); }
// calm life that the frozen-screen check can see: rings that widen slowly from the thing being talked about, a time cursor on a graph
function rings(x, y, t, col, rmax, n) { var r = ""; n = n || 2; for (var i = 0; i < n; i++) { var k = (t * .55 + i / n) % 1; r += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(12 + rmax * k) + '" fill="none" stroke="' + col + '" stroke-width="' + f(5 - 3 * k) + '" opacity="' + f(.75 * (1 - k)) + '"/>'; } return r; }
function cursor(t, x0, x1, y0, y1, col) { var x = x0 + (x1 - x0) * ((t * .3) % 1); return '<path d="M' + f(x) + ' ' + y0 + ' V' + y1 + '" stroke="' + (col || BLUE) + '" stroke-width="4" stroke-dasharray="10 8" opacity=".55"/>'; }
function tube(d, w, col, extra) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + '/>'; }
function flow(d, w, col, t, speed, op) { return G("", '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-dasharray="3 15" stroke-dashoffset="' + f(-t * (speed || 40)) + '"/>', op == null ? 1 : op); }
function star(x, y, r, col, k) { k = clamp(k); if (k <= 0) return ""; var d = ""; for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, rr = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + f(x + Math.cos(a) * rr * k) + " " + f(y + Math.sin(a) * rr * k); } return '<path d="' + d + 'Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 13 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-19" width="' + w + '" height="38" rx="8" fill="' + col + '"/>' + T(txt, 0, 8, 20, "#fbf8f1", 800)); }

// ── the head in profile (faces left), after the throat drawing of «لو حد شرق قدامك» and v04's cut-open head.
// o: cut (skull open, brain), men (meninges highlight 0..1), ves (vessels 0..1), wide (vessels widen 0..1), nerve (0..1),
//    br [k1,k2,k3] (face branches lit), sig (signals running, 0..1; slow 0..1), car (carotid 0..1), cold (0..1), pack (0..1),
//    pain (temple throb 0..1), eye ("open" | "closed"), probe (0..1), dimFace
function head(t, o) {
  o = o || {}; var s = P(HEADPATH, SKIN, 2.6) + '<path d="' + HEADPATH + '" fill="url(#hatch)" opacity=".16"/>';
  // ear, eye, brow, nostril, lips
  s += P("M352 238 C372 230 390 246 388 272 C386 294 376 312 360 316 C350 306 358 294 352 282 C344 270 342 248 352 238 Z", SKIN2, 2) + '<path d="M360 250 C374 256 376 278 366 294" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  var eo = o.eye === "open";
  s += eo ? '<path d="M118 222 Q138 206 158 220 Q140 232 118 222 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="132" cy="220" r="6" fill="#4a3426"/>' : '<path d="M118 222 Q138 232 158 220" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M112 200 Q138 ' + (o.brow ? 186 : 192) + ' 166 200" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><path d="M84 286 Q96 292 104 284" fill="none" stroke="' + INK + '" stroke-width="1.8"/><path d="M104 340 Q120 344 134 338" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  if (o.cut) {
    // skull band, meninges, brain with gyri, cerebellum, brainstem
    s += '<path d="' + SKULL + '" fill="none" stroke="' + INK + '" stroke-width="26" stroke-linecap="round"/><path d="' + SKULL + '" fill="none" stroke="' + BONE + '" stroke-width="21" stroke-linecap="round"/>';
    s += P("M140 250 C126 160 180 76 266 72 C366 66 458 124 460 214 C462 262 450 300 430 330 L300 330 Z", "#c9b48f", 0);
    var mk = clamp(o.men || 0);
    s += '<path d="' + CEREBRUM + '" fill="none" stroke="' + (mk > 0 ? OLIVE : "#a79c78") + '" stroke-width="' + f(8 + 6 * mk) + '"/>';
    s += tube(CORD, 14, BRAIN) + P(CEREB, "#c98f7e", 2) + ARBOR.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#f6e7dc" stroke-width="3.2" stroke-linecap="round"/>'; }).join("");
    for (var i = 0; i < 5; i++) s += '<path d="' + smooth([[362 + i * 4, 338 + i * 30], [440, 322 + i * 34], [520, 330 + i * 30], [570 - i * 6, 360 + i * 24]], false) + '" fill="none" stroke="' + BRAIND + '" stroke-width="1.3" opacity=".8"/>';
    s += P(STEM, BRAIN, 2) + P(PONS, "#e4b8a6", 1.8) + '<path d="' + smooth([[262, 340], [300, 330], [336, 344]], false) + '" fill="none" stroke="' + BRAIND + '" stroke-width="1.2"/><path d="' + smooth([[258, 372], [300, 364], [340, 372]], false) + '" fill="none" stroke="' + BRAIND + '" stroke-width="1.2"/>';
    s += P(CEREBRUM, BRAIN, 2.2);
    SULCI.forEach(function (d) { s += '<path d="' + d + '" fill="none" stroke="' + BRAIND + '" stroke-width="2.2" stroke-linecap="round"/>'; });
    s += P(CALLOSUM, "#f3e6d6", 2) + '<ellipse cx="' + f(GM([300, 262])[0]) + '" cy="' + f(GM([300, 262])[1]) + '" rx="' + f(48 * .575) + '" ry="' + f(24 * .575) + '" fill="#c98f7e" stroke="' + INK + '" stroke-width="1.6"/>';
    if (mk > 0) s += '<path d="' + BRAINP + '" fill="none" stroke="' + MEN + '" stroke-width="' + f(6 * mk) + '" opacity=".9"/>';
    // vessels on the meninges
    var vk = clamp(o.ves || 0), ww = 3 + 4 * clamp(o.wide || 0), pl = pulse(t) * (o.wide ? 1 : .6);
    if (vk > 0) VES.forEach(function (d, j) { s += G("", '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + f(ww + 3 + (2 * pl)) + '" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(vk * 1.4 - j * .15)) + '"/><path d="' + d + '" fill="none" stroke="' + RED + '" stroke-width="' + f(ww + (2 * pl)) + '" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(vk * 1.4 - j * .15)) + '"/>'); });
    if (o.inflame) VES.forEach(function (d) { s += G("", '<path d="' + d + '" fill="none" stroke="' + ORANGE + '" stroke-width="22" stroke-linecap="round" opacity=".22"/>', o.inflame); });
  }
  // the trigeminal nerve: trunk from the brainstem, the ganglion, three branches to the face, one up to the meninges
  var nk = clamp(o.nerve || 0);
  if (nk > 0) {
    var br = o.br || [1, 1, 1];
    s += G("", tube(TRUNK, 7, NERVE) + tube(VMEN, 4, NERVE) + [V1, V2, V3].map(function (d, j) { return tube(d, 5, br[j] > 0 ? NERVE : "#d9cfae", ' pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(nk * 1.3 - j * .1)) + '"'); }).join("") +
      '<ellipse cx="' + f(GAN[0]) + '" cy="' + f(GAN[1]) + '" rx="15" ry="10" fill="' + NERVE + '" stroke="' + INK + '" stroke-width="2"/>', 1);
    [V1, V2, V3].forEach(function (d, j) { if ((o.br || [0, 0, 0])[j] > 0 && o.glow) s += G("", '<path d="' + d + '" fill="none" stroke="' + ORANGE + '" stroke-width="11" stroke-linecap="round" opacity=".35"/>', o.br[j]); });
    if (o.sig) { var sp = 70 - 52 * clamp(o.slow || 0), col = o.slow ? (o.slow > .5 ? BLUE : ORANGE) : ORANGE, w = 6 - 2.5 * clamp(o.slow || 0);
      [V1, V2, V3, VMEN].forEach(function (d) { s += G("", '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-dasharray="2 22" stroke-dashoffset="' + f(t * sp) + '"/>', o.sig); }); }
  }
  // the carotid arteries in the neck: common, internal (to the brain), external (to the face)
  var ck = clamp(o.car || 0);
  if (ck > 0) {
    s += G("", tube(CAR + " " + CARI.replace("M324 562", "L324 562"), 9, RED) + tube(CARE, 7, RED), ck);
    if (o.cold) { var cd = CAR + " " + CARI.replace("M324 562", "L324 562"); s += G("", '<path d="' + cd + '" fill="none" stroke="' + BLUE + '" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - o.cold) + '"/><path d="' + CARE + '" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(o.cold * 1.2 - .2)) + '"/>', ck); }
    s += flow(CAR + " " + CARI.replace("M324 562", "L324 562"), 4, "#f4d6cf", t, 46, ck * .9) + flow(CARE, 3, "#f4d6cf", t, 40, ck * .9);
  }
  // the ice pack on the side of the neck, over the artery, wrapped in a towel
  if (o.pack) s += G("translate(0 " + f(40 * (1 - ease(o.pack))) + ")", pack(296, 612, 1, -4), clamp(o.pack * 2));
  // pain at the temple
  if (o.pain) { var pp = pulse(t); s += G("", '<circle cx="226" cy="196" r="' + f(26 + 30 * pp) + '" fill="' + ORANGE + '" opacity="' + f(.18 + .25 * pp) + '"/>' + star(226, 196, 24 + 8 * pp, ORANGE, 1), o.pain); }
  if (o.probe) { var py = lerp(-40, 84, ease(o.probe)); s += '<path d="M' + f(330 + (84 - py) * .2) + ' ' + f(py - 160) + ' L330 ' + f(py) + '" stroke="' + GREY + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(330 + (84 - py) * .2) + ' ' + f(py - 160) + ' L330 ' + f(py) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' + C(330, py, 4, INK, 0); }
  return s;
}
// the ice pack: a bag of ice wrapped in a striped towel, ice cubes peeking out at the top
function pack(x, y, sc, rot) {
  var s = '<rect x="-34" y="-64" width="68" height="128" rx="22" fill="#eef2f4" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-34 -40 H34 M-34 -32 H34 M-34 40 H34 M-34 48 H34" stroke="' + BLUE + '" stroke-width="3"/>';
  s += R(-26, -84, 18, 18, ICE, 2, 3) + R(-4, -88, 18, 18, ICE, 2, 3) + R(12, -80, 16, 16, ICE, 2, 3);
  return G("translate(" + f(x) + " " + f(y) + ") rotate(" + (rot || 0) + ") scale(" + sc + ")", s);
}
// the close-up: one vessel on the meninges with a nerve ending wrapped round it (lines 8–10)
// o: release (CGRP dots 0..1), wide (0..1), inflame (0..1), beat (show heartbeat bulges), hurt (nerve flashes on each beat)
function vessel(t, o) {
  o = o || {}; var s = "", wv = 50 + 36 * clamp(o.wide || 0), cy = 470;
  var bulge = function (x) { if (!o.beat) return 0; var ph = ((t * 1.25) % 1) * 900 - 120; return 18 * Math.exp(-Math.pow((x - ph) / 60, 2)); };
  var top = "M-40 " + f(cy - wv), bot = "M-40 " + f(cy + wv);
  for (var x = -40; x <= 680; x += 20) { top += " L" + x + " " + f(cy - wv - bulge(x)); bot += " L" + x + " " + f(cy + wv + bulge(x)); }
  if (o.inflame) s += G("", '<rect x="-60" y="' + f(cy - wv - 70) + '" width="760" height="' + f(2 * wv + 140) + '" fill="' + ORANGE + '" opacity=".18"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var xx = 40 + i * 95, yy = cy - wv - 36 + (i % 2) * (2 * wv + 72); return '<path d="M' + xx + ' ' + yy + ' q8 -12 0 -24 t0 -24" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity="' + f(.5 + .5 * Math.sin(t * 3 + i)) + '"/>'; }).join(""), o.inflame);
  s += '<path d="' + top + " L680 " + f(cy + wv) + bot.replace("M-40 " + f(cy + wv), "").split(" L").reverse().map(function (q, i) { return q ? " L" + q : ""; }).join("") + ' Z" fill="#e9b3a8"/>';
  s += '<rect x="-60" y="' + f(cy - wv * .62) + '" width="760" height="' + f(wv * 1.24) + '" fill="' + RED + '" opacity=".85"/>';
  for (var i = 0; i < 16; i++) { var bx = ((i * 53 + t * 170) % 760) - 60, by = cy + ((i * 37) % 50 - 25) * wv / 60; s += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="13" ry="8" fill="#d9605a" stroke="' + INK + '" stroke-width="1.4"/>'; }
  s += '<path d="' + top + '" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="' + bot + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // the nerve: comes down from above and branches into endings that touch the vessel wall
  var ny = cy - wv - 6, ends = [150, 260, 380, 490], fork = [320, 200];
  s += tube("M320 -20 C320 60 320 140 " + fork[0] + " " + fork[1], 14, NERVE) + '<path d="M320 -20 L320 200" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 34" stroke-dashoffset="' + f(-t * 60) + '"/>';
  ends.forEach(function (ex, j) {
    var d = "M" + fork[0] + " " + fork[1] + " C" + f(fork[0] + (ex - fork[0]) * .4) + " " + f(fork[1] + 40) + " " + f(ex) + " " + f(ny - 90) + " " + f(ex) + " " + f(ny - 4);
    s += tube(d, 6, NERVE) + '<circle cx="' + ex + '" cy="' + f(ny - 4) + '" r="9" fill="' + NERVE + '" stroke="' + INK + '" stroke-width="2"/>';
    if (o.hurt) { var ph = ((t * 1.25) % 1) * 900 - 120, near = Math.exp(-Math.pow((ex - ph) / 70, 2)); s += star(ex, ny - 14, 26, ORANGE, near * o.hurt); }
  });
  if (o.release) for (var k = 0; k < 28; k++) { var e = ends[k % 4], life = ((t * .45 + k * .137) % 1), dx = (hash(k) - .5) * 70, dy = 10 + life * (wv * .6 + 50);
    s += G("", '<circle cx="' + f(e + dx * life) + '" cy="' + f(ny - 6 + dy) + '" r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.2"/>', o.release * Math.sin(Math.PI * life)); }
  return s;
}
// the finger analogy (line 11): a cut fingertip, a feather touching it, a pain star
function finger(t, k) {
  var s = '<path d="M700 330 L250 330 C200 330 170 360 170 400 C170 440 200 470 250 470 L700 470 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M188 372 C196 346 220 340 246 344 L258 400 L246 452 C220 456 196 452 188 428 Z" fill="#f2d2c0" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M330 352 C360 344 372 400 360 446" fill="none" stroke="' + INK + '" stroke-width="1.6"/><path d="M450 350 C470 360 470 440 452 452" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<path d="M282 352 L300 448" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/><path d="M282 352 L300 448" stroke="' + INK + '" stroke-width="1.2" fill="none"/>' + '<circle cx="292" cy="400" r="40" fill="' + ORANGE + '" opacity=".2"/>';
  var fy = lerp(150, 318, ease(k)), sw = 6 * Math.sin(t * 2);
  s += G("translate(" + f(300 + sw) + " " + f(fy) + ") rotate(-28)", '<path d="M0 0 C-30 -40 -26 -120 0 -170 C26 -120 30 -40 0 0 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><path d="M0 10 L0 -160" stroke="' + INK + '" stroke-width="1.6"/>' +
    [-140, -110, -80, -50, -20].map(function (y) { return '<path d="M0 ' + y + ' L-18 ' + (y - 16) + ' M0 ' + y + ' L18 ' + (y - 16) + '" stroke="' + INK + '" stroke-width="1" />'; }).join(""));
  return s;
}
// a clock face with a sweeping wedge (minutes elapsed out of 60)
function clock(x, y, r, min) { var a = min / 60 * Math.PI * 2, ex = x + Math.sin(a) * r * .9, ey = y - Math.cos(a) * r * .9;
  return C(x, y, r, "#fbf8f1", 2.4) + (min > 0 ? '<path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r * .9) + ' A' + f(r * .9) + ' ' + f(r * .9) + ' 0 ' + (min > 30 ? 1 : 0) + ' 1 ' + f(ex) + ' ' + f(ey) + ' Z" fill="' + ICE + '" opacity=".8"/>' : "") +
    [0, 1, 2, 3].map(function (i) { var b = i * Math.PI / 2; return '<path d="M' + f(x + Math.sin(b) * r * .78) + ' ' + f(y - Math.cos(b) * r * .78) + ' L' + f(x + Math.sin(b) * r * .92) + ' ' + f(y - Math.cos(b) * r * .92) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }).join("") +
    '<path d="M' + x + ' ' + y + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + C(x, y, 4, INK, 0); }
// a pain meter: a vertical bar with a level
function meter(x, y, h, k) { return R(x - 16, y, 32, h, "#fbf8f1", 2.2, 6) + R(x - 12, y + 4 + (h - 8) * (1 - k), 24, (h - 8) * k, k > .5 ? ORANGE : "#e0a35e", 0, 4) + T("الوجع", x, y + h + 26, 16, INK, 800); }
// a sitting person in pain, a hand on the temple; or holding the ice to the side of the neck
function sufferer(x, fl, s, t, o) {
  o = o || {}; var y = fl - 114 * s, sw = Math.sin(t * 1.3), relief = o.relief || 0;
  var base = { x: x, y: y, s: s, legs: "sit", slump: .5 - .4 * relief, outfit: "casual", breath: (Math.sin(t * 1.7) + 1) / 2, head: { tilt: (o.ice ? 8 : 12) * (1 - relief) + 2 * sw, turn: .25, nod: .05 },
    face: { eyes: (t * 1000) % 3700 < 130 ? .05 : (o.ice ? .55 + .45 * relief : .3), brows: relief > .5 ? "neutral" : "worried", mouth: relief > .6 ? "smile" : relief > .3 ? "neutral" : "frown", tired: relief < .5 } };
  var gh = PERSON.front(base).joints.head;
  // arms checked on a pose sheet (joints bend the real way): in pain, the near hand flat on the temple, fingers up, elbow out;
  // with the ice, the far hand crosses the chest, elbow down, palm on the side of the neck holding the pack
  base.arms = o.ice ? [{ to: [gh[0] + 18 * s, gh[1] + 40 * s], bend: 1, hand: "flat", front: true, rot: -50 }, { to: [x + 40 * s, y + 2 * s], hand: "relaxed", bend: -1, rot: 110 }]
                    : [{ to: [x - 40 * s, y + 2 * s], hand: "relaxed", bend: 1, rot: 70 }, { to: [gh[0] + 22 * s, gh[1] - 4 * s], bend: 1, hand: "flat", front: true, rot: -95, palm: true }];
  var p = PERSON.front(base), hs = p.svg, q = p.joints.head;
  if (o.ice) { hs += pack(q[0] + 21 * s, q[1] + 38 * s, .2 * s, -20); for (var i = 0; i < 3; i++) { var cu = (t * .6 + i / 3) % 1; hs += G('', '<path d="M' + f(q[0] + (34 + i * 7) * s) + ' ' + f(q[1] + (30 - cu * 30) * s) + ' q6 -8 0 -16 t0 -16" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-linecap="round"/>', Math.sin(Math.PI * cu)); } }
  if (o.pain) hs += rings(q[0] - 24 * s, q[1] - 14 * s, t, ORANGE, 80 * s * o.pain);
  if (o.ice) hs += rings(q[0] + 21 * s, q[1] + 38 * s, t + .4, BLUE, 70 * s);
  if (o.pain) { var pp = pulse(t); hs += '<circle cx="' + f(q[0] - 24 * s) + '" cy="' + f(q[1] - 14 * s) + '" r="' + f((14 + 16 * pp) * s) + '" fill="' + ORANGE + '" opacity="' + f(.25 * pp * o.pain) + '"/>' + star(q[0] - 24 * s, q[1] - 14 * s, (12 + 8 * pp) * s, ORANGE, o.pain); }
  return PERSON.sofaFront ? PERSON.sofaFront(x, fl + 4, 270 * s, s) + hs : hs;
}
function floorLine(y) { return '<path d="M-200 ' + y + ' H840" stroke="' + INK + '" stroke-width="2.4"/>' + R(-200, y, 1040, 400, "#e3d7bd", 0) + '<rect x="-200" y="' + y + '" width="1040" height="400" fill="url(#hatch)" opacity=".3"/>'; }
function chocolate(x, y, sc) { var s = R(-70, -40, 140, 80, "#6b3f2a", 2.4, 6); for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) s += R(-62 + i * 32, -32 + j * 34, 28, 30, "#7d4b33", 1.4, 3); s += '<path d="M-70 -40 L-10 -40 L-30 40 L-70 40 Z" fill="#c9a24c" stroke="' + INK + '" stroke-width="2.4"/>' + T("شوكولا", -40, 6, 10, INK, 800); return G("translate(" + x + " " + y + ") scale(" + sc + ")", s); }
function pill(x, y, sc) { return G("translate(" + x + " " + y + ") rotate(-30) scale(" + sc + ")", '<rect x="-34" y="-14" width="68" height="28" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -14 V14" stroke="' + INK + '" stroke-width="2"/><rect x="-32" y="-12" width="32" height="24" rx="12" fill="' + ORANGE + '"/>'); }
// the neck cut across (inset): windpipe at the front (top), spine at the back, the two carotids just under the skin
function neckCut(t) { var pp = pulse(t);
  return '<ellipse cx="0" cy="0" rx="96" ry="84" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<ellipse cx="0" cy="44" rx="30" ry="24" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="0" cy="-52" r="20" fill="#e9e4d8" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="-52" r="11" fill="#c9d6dc" stroke="' + INK + '" stroke-width="1.4"/>' +
    [-1, 1].map(function (sd) { return '<circle cx="' + (sd * 58) + '" cy="-30" r="' + f(12 + 2.5 * pp) + '" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (sd * 76) + '" cy="-14" r="9" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }).join("") +
    T("قدّام", 0, -94 + 0, 14, INK, 800); }

// ═════ shots ═════
// 1 · before we explain, a small rule — the whole head, closed
shot(1, still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), head(t, { eye: (t * 1000) % 2600 < 140 ? "closed" : "open" })) + tag("قاعدة صغيرة", 470, 120, at(u, .6, .3), 22, ORANGE); });
// 2 · the brain feels no pain at all — open the skull; a surgeon's probe touches it and the patient is awake
shot(2, still(HC[0], HC[1], HC[2]), function (u, d, t) { var k = at(u, 0, .9); return paper() + G("", head(t, { eye: "open" }), 1 - k) + G("", head(t, { cut: 1, eye: "open" }), k) + label(300, 180, 470, 90, "المخ", OLIVE, at(u, .8, .5), 18); });
shot([2, 1], still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "open" }) + label(300, 180, 470, 90, "المخ", OLIVE, 1, 18) + chip("مبيحسّش بالوجع", 470, 150, ORANGE, at(u, .1, .3)); });
shot([2, 2], fly(HC, BR, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "open", probe: at(u, .6, 1.2) }); });
shot([2, 4], still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "open", probe: 1, brow: 1 }) + tag("صاحي", 168, 170, at(u, .1, .3), 16, OLIVE) + check(400, 120, .7, at(u, .5, .5), OLIVE); });
// 3 · so where does the pain come from?
shot(3, fly(BR, HC, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed" }) + G("", T("؟", 520, 230, 130, ORANGE, 800), at(u, .5, .3)); });
// 4 · from the membrane wrapping the brain, and the blood vessels running in it
shot(4, fly(HC, BR, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, men: at(u, .4, 1.2) }) + label(330, 92, 420, 60, "الغشا", OLIVE, at(u, 1.4, .5), 15); });
shot([4, 2], still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: at(u, 0, 1.2) }) + label(330, 92, 420, 60, "الغشا", OLIVE, 1, 15) + label(404, 156, 380, 300, "أوعية دموية", RED, at(u, .9, .5), 15); });
// 5 · round the vessels, a big nerve: the trigeminal
shot(5, fly(BR, NV, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: at(u, .3, 1.4) }); });
shot([5, 3], still(NV[0], NV[1], NV[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: 1 }) + label(255, 247, 380, 330, "العصب ثلاثي التوائم", NERVED, at(u, .1, .6), 13) + callout("3", 296, 214, at(u, .9, .3), 14); });
// 6 · the sense wire of your face and your whole head: the three branches light up in turn
shot(6, fly(NV, HC, 1.8), function (u, d, t) { var b = [at(u, .3, .4), at(u, .8, .4), at(u, 1.3, .4)]; return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: 1, br: b, glow: 1, sig: at(u, 1.6, .5) }) + callout("1", 150, 172, b[0], 14) + callout("2", 104, 282, b[1], 14) + callout("3", 140, 440, b[2], 14); });
// 7 · what happens in an attack? — him on the sofa, a hand on his temple
shot(7, still(320, 393, 1), function (u, d, t) { return paper() + floorLine(640) + sufferer(320, 640, 1.25, t, { pain: at(u, .3, .3) }); });
// 8 · the nerve gets excited and sprays a substance: CGRP — the close-up of one vessel with the nerve round it
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), vessel(t, { hurt: 0 })) + label(320, 120, 440, 70, "العصب", NERVED, at(u, .4, .5), 16) + label(470, 520, 520, 640, "وعاء دموي", RED, at(u, .6, .5), 16); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return paper() + vessel(t, { release: at(u, .1, .6) }) + label(320, 120, 440, 70, "العصب", NERVED, 1, 16); });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return paper() + vessel(t, { release: 1 }) + label(320, 120, 440, 70, "العصب", NERVED, 1, 16) + tag("CGRP", 150, 260, at(u, .1, .3), 22, ORANGE); });
// 9 · it widens the vessels and inflames around them
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + vessel(t, { release: 1, wide: at(u, .1, 1.4) }) + tag("CGRP", 150, 260, 1, 22, ORANGE) + arrow(600, 470, 600, 360, ORANGE, 4, at(u, .5, .5)) + arrow(600, 470, 600, 580, ORANGE, 4, at(u, .5, .5)); });
shot([9, 1], still(320, 393, 1), function (u, d, t) { return paper() + vessel(t, { release: 1, wide: 1, inflame: at(u, .1, .8) }) + tag("التهاب", 150, 260, at(u, .3, .3), 22, ORANGE); });
// 10 · the nerve turns oversensitive: an ordinary heartbeat feels like a blow
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + vessel(t, { release: .5, wide: 1, inflame: 1, beat: 1 }) + chip("حساس زيادة", 470, 120, ORANGE, at(u, .3, .3)); });
shot([10, 2], still(320, 393, 1), function (u, d, t) { var pp = pulse(t); return paper() + vessel(t, { release: .5, wide: 1, inflame: 1, beat: 1, hurt: 1 }) + chip("حساس زيادة", 470, 120, ORANGE, 1) + iconBox(110, 120, 130, '<g transform="scale(' + f(1 + .12 * pp) + ')"><path d="M0 34 C-40 6 -46 -16 -32 -30 C-18 -44 -2 -36 0 -22 C2 -36 18 -44 32 -30 C46 -16 40 6 0 34 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.4"/></g>', at(u, 0, .3)); });
shot([10, 3], still(320, 393, 1), function (u, d, t) { return paper() + floorLine(640) + sufferer(320, 640, 1.25, t, { pain: 1 }) + G("", T("خبطة!", 470, 150, 40, ORANGE, 800), pulse(t)); });
// 11 · like a cut finger: any light touch hurts
shot(11, still(320, 393, 1), function (u, d, t) { var k = at(u, .3, 1.2); return paper() + finger(t, k) + star(292, 330, 34 + 6 * pulse(t, 1.6), ORANGE, at(u, 1.5, .3)) + G("", T("لمسة خفيفة", 470, 600, 26, INK, 800), at(u, 1.2, .3)); });
// 12 · so what does the ice do?
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + pack(250, 420, 2.2 + .03 * life(t), -6) + G("", T("؟", 470, 300, 150, BLUE, 800), at(u, .3, .3)); });
// 13 · the two arteries in the front of your neck carry most of the blood to your head
shot(13, still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", car: at(u, .2, 1) }) + label(299, 700, 470, 720, "الشريان السباتي", RED, at(u, .8, .5), 15); });
shot([13, 2], still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", car: 1 }) + label(299, 700, 470, 720, "الشريان السباتي", RED, 1, 15) + arrow(520, 640, 520, 360, RED, 5, at(u, .1, .8)) + chip("معظم الدم", 520, 320, RED, at(u, .7, .3)); });
// 14 · and close to the skin: that's why you feel your pulse there — fly to the neck, the neck cut across
shot(14, fly(HC, NK, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", car: 1 }); });
shot([14, 1], still(NK[0], NK[1], NK[2]), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", car: 1 }) + inset(430, 500, 72, G("scale(.72)", neckCut(t)), at(u, 0, .4)) + label(388, 478, 330, 420, "تحت الجلد", OLIVE, at(u, .5, .5), 11); });
shot([14, 2], still(NK[0], NK[1], NK[2]), function (u, d, t) { var pp = pulse(t); return paper() + head(t, { cut: 1, eye: "closed", car: 1 }) + inset(430, 500, 72, G("scale(.72)", neckCut(t)), 1) + wave(150, 520, 240, 520, t, RED, 10 + 8 * pp, 40, at(u, .2, .5), 3) + T("نبضك", 195, 566, 18, RED, 800); });
// 15 · the idea: the blood cools a little on its way up
shot(15, fly(NK, HC, 1.8), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", car: 1, pack: at(u, .2, .6), cold: at(u, .9, 1.6) }); });
shot([15, 1], still(HC[0], HC[1], HC[2]), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + head(t, { cut: 1, eye: "closed", car: 1, pack: 1, cold: .9 + .1 * k }) + arrow(520, 640, 520, 360, BLUE, 5, at(u, .1, .8)) + chip("بيبرد شوية", 520, 320, BLUE, at(u, .6, .3)); });
// 16 · cold also slows the nerve signals, so the pain arrives weaker
shot(16, still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: 1, br: [1, 1, 1], sig: 1, car: 1, pack: 1, cold: 1 }) + chip("الإشارة", 140, 110, ORANGE, at(u, .2, .3)); });
shot([16, 1], still(HC[0], HC[1], HC[2]), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: 1, br: [1, 1, 1], sig: 1, slow: k, car: 1, pack: 1, cold: 1 }) + chip("أبطأ وأضعف", 140, 110, BLUE, at(u, .6, .3)); });
// 17 · in a trial, people put a frozen wrap on their neck at the start of an attack; the pain dropped after half an hour
var CLK = [520, 150];
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + floorLine(640) + sufferer(300, 640, 1.25, t, { pain: 1 }) + tag("تجربة", 520, 120, at(u, .1, .3), 20, INK); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + floorLine(640) + sufferer(300, 640, 1.25, t, { ice: 1, pain: 1 - at(u, .4, 1) * .3 }) + tag("تجربة", 520, 120, 1, 20, INK); });
shot([17, 4], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .6); return paper() + floorLine(640) + sufferer(300, 640, 1.25, t, { ice: 1, relief: k, pain: 1 - k }) + iconBox(CLK[0], CLK[1], 140, clock(0, 0, 50, 30 * k), at(u, 0, .3)) + meter(560, 300, 160, 1 - .6 * k) + G("", numBox("30", 520, 260, 1, 22), at(u, d - .6, .3)); });
// 18 · gently, no pressing, wrapped in a towel, 15–20 minutes at most
function towelBox(k) { return iconBox(160, 280, 220, rings(0, 0, window.__t, BLUE, 90) + pack(0, 0, 1.05, 0) + T("بهدوء", 0, 98, 18, OLIVE, 800), k); }
function pressBox(t, k) { var push = 12 * Math.sin(t * 4); return iconBox(480, 280, 220, '<path d="M-90 40 C-40 22 40 22 90 40 L90 70 L-90 70 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>' + pack(0, -8 + push * .3, .55, 90) + G("translate(0 " + f(push) + ")", PERSON.hand([0, -96], Math.PI / 2, "flat", 1, 1.5, PERSON.colors)) + T("ضغط", 0, 98, 18, ORANGE, 800), k); }
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + towelBox(at(u, 0, .3)) + check(250, 170, .8, at(u, .5, .5), OLIVE); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return paper() + towelBox(1) + check(250, 170, .8, 1, OLIVE) + pressBox(t, at(u, 0, .3)) + cross(560, 170, .8, at(u, .5, .5)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + towelBox(1) + check(250, 170, .8, 1, OLIVE) + pressBox(t, 1) + cross(560, 170, .8, 1) + label(150, 300, 120, 470, "فوطة", BLUE, at(u, .1, .5), 18); });
shot([18, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + 1); return paper() + clock(320, 400, 150, 20 * k) + bigNum("15–20", "دقيقة بالكتير", 320, 660, at(u, .2, .4), ORANGE, 52); });
// 19 · the earlier you catch the attack, the better the ice and the painkiller work — the pain curve over time
function cyAt(q, early) { return early && q > .25 ? 640 - 300 * (1 / (1 + Math.exp(-(.25 - .45) * 14))) * Math.max(.25, 1 - (q - .25) * 1.6) : 640 - 300 / (1 + Math.exp(-(q - .45) * 14)); }
function curve(k, early) { var d = "M60 640"; for (var x = 60; x <= 60 + 520 * k; x += 10) d += " L" + x + " " + f(cyAt((x - 60) / 520, early)); return d; }
function rider(t, early, col) { var q = (t * .22) % 1; return '<circle cx="' + f(60 + 520 * q) + '" cy="' + f(cyAt(q, early)) + '" r="9" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; }
function axes() { return cursor(window.__t, 70, 590, 270, 636) + '<path d="M60 260 V640 H600" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + T("الوجع", 70, 240, 16, INK, 800, "end") + T("الوقت", 590, 676, 16, INK, 800); }
shot(19, still(320, 450, 1), function (u, d, t) { return paper() + axes() + draw(curve(1, false), at(u, .1, 1.6), ORANGE, 5) + (u > 1.7 ? rider(t, false, ORANGE) : ""); });
shot([19, 1], still(320, 450, 1), function (u, d, t) { return paper() + axes() + G("", draw(curve(1, false), 1, ORANGE, 5), .35) + draw(curve(1, true), at(u, .5, 1.4), BLUE, 5) + (u > 1.9 ? rider(t, true, BLUE) : "") + chip("بدري", 190, 470, OLIVE, at(u, .1, .3)) + '<path d="M190 490 V600" stroke="' + OLIVE + '" stroke-width="2" stroke-dasharray="6 6"/>'; });
shot([19, 2], still(320, 450, 1), function (u, d, t) { return paper() + axes() + G("", draw(curve(1, false), 1, ORANGE, 5), .35) + draw(curve(1, true), 1, BLUE, 5) + chip("بدري", 190, 470, OLIVE, 1) + rider(t, true, BLUE) + pack(420, 190 + 4 * life(t), .7, -10) + pill(520, 200, 1.1) + check(330, 150, .8, at(u, .3, .5), OLIVE); });
// 20 · many think a migraine is just a bad headache. No.
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + floorLine(640) + sufferer(320, 640, 1.25, t, { pain: .6 }) + tag("مجرد صداع جامد", 320, 150, at(u, .2, .3), 26, INK) + cross(320, 150, 1.2, at(u, 1.6, .5)); });
// 21 · a disease of the nerves; it can start a whole day before the pain: yawning, a craving for sweets — a timeline
function timeline(k) { var wcur = cursor(window.__t, 120, 520, 470, 600, ORANGE); var wq = (window.__t * .35) % 1; return wcur + (k >= 1 ? '<circle cx="' + f(120 + 400 * wq) + '" cy="560" r="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>' : '') + '<path d="M40 560 H600" stroke="' + INK + '" stroke-width="3"/>' + [120, 520].map(function (x, i) { return '<path d="M' + x + ' 548 V572" stroke="' + INK + '" stroke-width="3"/>' + T(i ? "النوبة" : "قبلها بيوم", x, 610, 20, i ? ORANGE : INK, 800); }).join("") + G("", '<path d="M120 560 H520" stroke="' + ORANGE + '" stroke-width="6" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - k) + '"/>', 1); }
function face(x, y, sz, fc, k) { return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' + PERSON.head([0, sz * .1], sz / 80, 2 * Math.sin(window.__t * 1.1), { face: fc }, PERSON.colors) + '</g>', k); }
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + head(t, { cut: 1, eye: "closed", nerve: 1, br: [1, 1, 1], sig: 1 }) + chip("مرض في الأعصاب", 470, 110, OLIVE, at(u, .3, .3)); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + timeline(at(u, .2, d + 1)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { var y = Math.sin(t * 1.5) > 0; return paper() + timeline(1) + face(150, 360, 180, { mouth: y ? "yawn" : "neutral", eyes: y ? 0 : .7 }, at(u, 0, .3)) + T("تتاوب", 150, 480, 20, INK, 800) + star(520, 470, 22 + 6 * pulse(t), ORANGE, 1); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return paper() + timeline(1) + face(150, 360, 180, { mouth: "neutral", eyes: .7 }, 1) + T("تتاوب", 150, 480, 20, INK, 800) + iconBox(400, 330, 180, chocolate(0, 0, 1.05) + T("للحلو", 0, 78, 18, INK, 800), at(u, 0, .3)) + star(520, 470, 22 + 6 * pulse(t), ORANGE, 1); });
function siren(t) { var r = rings(320, 360, t, RED, 200, 3); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + t * 1.6; r += '<path d="M' + f(320 + Math.cos(a) * 170) + ' ' + f(360 + Math.sin(a) * 170) + ' L' + f(320 + Math.cos(a) * 205) + ' ' + f(360 + Math.sin(a) * 205) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round" opacity=".7"/>'; } return r; }
// 22 · the worst headache of your life, suddenly: not a migraine — go to the ER now
shot(22, still(320, 450, 1), function (u, d, t) { var k = at(u, .4, .5); return paper() + axes() + draw("M60 630 L300 630 L" + f(300 + 10 * k) + " " + f(630 - 360 * k) + " L600 " + f(630 - 360 * k), at(u, .1, 1.2), RED, 6) + G("", T("فجأة", 360, 220, 30, RED, 800), at(u, 1, .3)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { var b = Math.sin(t * 6) > 0; return paper() + siren(t) + iconBox(320, 360, 280, '<rect x="-90" y="-70" width="180" height="140" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 -50 H22 V-14 H58 V30 H22 V66 H-22 V30 H-58 V-14 H-22 Z" fill="' + (b ? RED : "#d9776a") + '" stroke="' + INK + '" stroke-width="2"/>', at(u, 0, .3)) + T("مش صداع نصفي", 320, 600, 28, INK, 800); });
shot([22, 4], still(320, 393, 1), function (u, d, t) { var b = Math.sin(t * 6) > 0; return paper() + siren(t) + iconBox(320, 360, 280, '<rect x="-90" y="-70" width="180" height="140" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 -50 H22 V-14 H58 V30 H22 V66 H-22 V30 H-58 V-14 H-22 Z" fill="' + (b ? RED : "#d9776a") + '" stroke="' + INK + '" stroke-width="2"/>', 1) + tag("الطوارئ فورًا", 320, 600, at(u, .1, .3), 30, RED); });
// 23 · bottom line: the nerve flares (1), the vessels widen (2), the ice on the neck calms them (3)
shot(23, still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, nerve: 1, br: [1, 1, 1], sig: 1 }) + rings(255, 247, t, ORANGE, 120) + callout("1", 255, 247, at(u, .2, .3), 18); });
shot([23, 2], still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, wide: 1, inflame: .6, nerve: 1, br: [1, 1, 1], sig: 1 }) + rings(380, 140, t, RED, 120) + callout("1", 255, 247, 1, 18) + callout("2", 404, 130, at(u, .1, .3), 18); });
shot([23, 3], still(HC[0], HC[1], HC[2]), function (u, d, t) { return paper() + head(t, { cut: 1, men: 1, ves: 1, wide: 1 - at(u, .6, 1.2), nerve: 1, br: [1, 1, 1], sig: 1, slow: at(u, .6, 1.2), car: 1, pack: at(u, 0, .5), cold: at(u, .3, 1.2) }) + rings(296, 612, t, BLUE, 130) + callout("1", 255, 247, 1, 18) + callout("2", 404, 130, 1, 18) + callout("3", 350, 640, at(u, .2, .3), 18); });
// 24 · the oddest: the chocolate you blame is probably innocent; the attack had started and made you want it
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + rings(320, 330, t, ORANGE, 220, 3) + chocolate(320, 330, 2.2 + .02 * life(t)); });
shot([24, 2], still(320, 393, 1), function (u, d, t) { return paper() + chocolate(180, 300, 1.3) + arrow(300, 300, 420, 300, ORANGE, 5, at(u, 0, .5)) + T("النوبة", 500, 312, 30, ORANGE, 800); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return paper() + chocolate(180, 300, 1.3) + arrow(300, 300, 420, 300, ORANGE, 5, 1) + T("النوبة", 500, 312, 30, ORANGE, 800) + cross(360, 300, 1, at(u, 0, .5)) + tag("بريئة", 180, 440, at(u, .4, .3), 26, OLIVE); });
shot([24, 4], still(320, 393, 1), function (u, d, t) { return paper() + T("النوبة", 500, 312, 30, ORANGE, 800) + chocolate(180, 300, 1.3) + arrow(420, 350, 300, 350, OLIVE, 5, at(u, .3, .6)) + tag("بريئة", 180, 440, 1, 26, OLIVE) + G("", T("بدأت الأول", 500, 352, 20, INK, 800), at(u, 0, .3)); });

// ── bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function () { return ""; };
SCENE.bumper = function (u, t) { return G("translate(22 22) scale(.3)", P(HEADPATH, SKIN, 6)) + G("translate(22 22) scale(.3)", '<circle cx="226" cy="196" r="' + f(30 + 26 * pulse(t)) + '" fill="' + ORANGE + '" opacity=".35"/>' + star(226, 196, 34, ORANGE, 1) + pack(296, 612, 1, -4)); };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(120 -12) scale(.36)">' + head(t, { cut: 1, men: 1, ves: 1, nerve: 1, br: [1, 1, 1], car: 1, pack: 1, cold: 1 }) + '</g>' +
    callout("1", 196, 82, ease(u / .3)) + callout("2", 272, 40, ease(u / .3 - .5)) + callout("3", 246, 250, ease(u / .3 - 1)) + callout("4", 258, 196, ease(u / .3 - 1.5));
};
