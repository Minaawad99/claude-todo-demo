/* «حساس النبض في السماعة» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Real shapes after the references in ../refs/SOURCES.md: the AirPods Pro 3 bud (rounded head, black mesh, short stem,
   silicone ear tip, the sensor window on the inner face), the outer ear cut the way the Commons ear diagram cuts it
   (auricle, concha bowl, the ear canal running in, skin over cartilage), and the skin of the canal with its capillary
   loops rising from an arteriole. One heartbeat clock (AP.beat) drives the heart, the vessels, the light and the wave.
   Panel units: 640 × 786. */
if (typeof document !== 'undefined' && !document.getElementById('apFont')) { var _l = document.createElement('link'); _l.id = 'apFont'; _l.rel = 'stylesheet'; _l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@700;800&display=swap'; document.head.appendChild(_l); }   // Latin UI font for the phone screen
var AP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var WHITE = "#f6f3ec", WSH = "#dcd6ca", WSH2 = "#c9c2b4", MESH = "#2e2c2a", TIP = "#e4e0d8", TIPD = "#c9c4ba";
var EPI = "#d9907d", EPID = "#c27a68", DER = "#efc4b4", DERD = "#e2ad9c", CART = "#f1e8cf", CARTD = "#d9cba6", BLOOD = "#b8463a", BLOODL = "#d9645a", IR = "#c0392b";
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function lerp(a, b, k) { return a + (b - a) * k; }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function P(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]) + (close ? " Z" : ""); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function txt(s, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + s + '</text>'; }
function num(s, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans;fill:' + (col || INK) + ';direction:ltr">' + s + '</text>'; }

// ── the heartbeat: 72 beats a minute. vol(ph) = the extra blood in the ear's vessels over one beat (a real PPG pulse:
//    a fast upstroke, a peak, the dicrotic notch, a slow run-off) ──
var BPM = 72;
function vol(ph) { ph = ((ph % 1) + 1) % 1; if (ph < .14) { var a = ph / .14; return a * a * (3 - 2 * a); } var d = Math.exp(-(ph - .14) * 4.2); return d * (1 - .1 * Math.exp(-Math.pow((ph - .38) / .04, 2))) + .1 * Math.exp(-Math.pow((ph - .45) / .07, 2)) * d; }
function beat(t, bpm) { return vol((t == null ? now() : t) * (bpm || BPM) / 60); }

// ── the AirPods Pro 3 bud in profile, ear tip pointing left (dir -1 flips). (x, y) = the centre of the head; s = scale.
//    o.glow 0..1 lights the sensor window (infrared, drawn as a dark red glow); o.ghost: lighter, to sit behind a cut ──
function bud(x, y, s, o) {
  o = o || {}; var dir = o.dir || 1, g = "";
  // stem: a rounded bar going down and a little back, with its black pressure-sensor groove and the bottom mic grille
  g += shape([[8, 20], [34, 14], [50, 60], [56, 120], [56, 150], [48, 158], [34, 156], [28, 128], [22, 70], [4, 40]], WHITE, 2.4);
  g += line([[44, 64], [49, 118], [50, 146]], WSH, 5) + line([[30, 74], [36, 112]], INK, 1.4, ' opacity=".55"');
  g += '<rect x="38" y="148" width="12" height="5" rx="2.5" fill="' + MESH + '" transform="rotate(-6 44 150)"/>';
  // head: the rounded body, its shade underneath, the black mesh vent on top
  g += shape([[-34, -10], [-26, -38], [0, -52], [32, -50], [56, -32], [62, -4], [52, 24], [26, 38], [-6, 36], [-28, 22]], WHITE, 2.4);
  g += '<path d="' + P([[52, 22], [26, 34], [-6, 32], [-26, 18], [-14, 26], [10, 32], [38, 28]], true) + '" fill="' + WSH + '"/>';
  g += '<path d="' + P([[50, -36], [58, -12], [54, 10], [60, -6]], true) + '" fill="' + WSH + '" opacity=".8"/>';
  g += '<ellipse cx="18" cy="-38" rx="16" ry="6" fill="' + MESH + '" transform="rotate(-8 18 -38)"/>' + '<ellipse cx="18" cy="-39" rx="11" ry="3" fill="#4a4744" transform="rotate(-8 18 -39)"/>';
  // the nozzle and the silicone ear tip (a soft dome with a lip)
  g += shape([[-30, -16], [-46, -14], [-50, 2], [-44, 12], [-28, 12]], WSH, 2);
  g += shape([[-44, -26], [-62, -24], [-76, -12], [-80, 4], [-74, 18], [-58, 26], [-42, 24], [-38, 0]], TIP, 2.2) + line([[-60, -20], [-70, -6], [-70, 10], [-60, 20]], TIPD, 2);
  // the heart-rate sensor window on the inner face (lower left of the head, where it rests on the skin): two lenses
  var sx = -14, sy = 30, gk = o.glow || 0;
  if (gk > 0) g += '<ellipse cx="' + f(sx) + '" cy="' + f(sy + 14) + '" rx="' + f(18 + 12 * gk) + '" ry="' + f(12 + 10 * gk) + '" fill="' + IR + '" opacity="' + f(.35 * gk) + '"/>';
  g += '<rect x="' + f(sx - 14) + '" y="' + f(sy - 5) + '" width="28" height="11" rx="5.5" fill="#26241f" stroke="' + INK + '" stroke-width="1.5" transform="rotate(14 ' + f(sx) + ' ' + f(sy) + ')"/>';
  g += '<circle cx="' + f(sx - 6) + '" cy="' + f(sy - 1.5) + '" r="3.2" fill="' + (gk > 0 ? mix("#8a6a3a", "#ff8a6a", gk) : "#8a6a3a") + '" stroke="#c9a96a" stroke-width="1"/><circle cx="' + f(sx + 6) + '" cy="' + f(sy + 1.5) + '" r="3.2" fill="#3a3530" stroke="#c9a96a" stroke-width="1"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * dir) + ' ' + f(s) + ')"' + (o.ghost ? ' opacity=".55"' : "") + '>' + g + '</g>';
}
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), cl(k))).toString(16)).slice(-2); }).join(""); }
// the sensor window seen from the face of the bud (for close-ups): two gold-ringed lenses on a black pill
function sensorFace(x, y, s, gk) {
  var g = '<rect x="-44" y="-20" width="88" height="40" rx="20" fill="#26241f" stroke="' + INK + '" stroke-width="2.4"/>';
  [[-20, 0], [20, 0]].forEach(function (q, i) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12" fill="#c9a24a" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="7.5" fill="' + (i === 0 && gk > 0 ? mix("#3a3530", "#ff7a5a", gk) : "#3a3530") + '"/>'; });
  if (gk > 0) g = '<circle cx="-20" cy="0" r="' + f(16 + 16 * gk) + '" fill="' + IR + '" opacity="' + f(.3 * gk) + '"/>' + g;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ── the outer ear cut open (coronal cut, after the Commons ear diagram): the auricle at the left, the concha bowl, the
//    ear canal running in to the right; skin (pink) over cartilage (pale, with cells). The bud sits in the bowl, its tip
//    in the canal, the sensor resting on the canal floor. o.gap lifts the bud off the skin (bad fit); o.glow lights it;
//    o.cut: hide the bud. Returns svg and the sensor point. ──
function earCut(o) {
  o = o || {}; var g = "", t = now();
  // the head behind: a flat beige mass (cartilage and bone), the canal is a channel through it
  var upper = [[230, 120], [640, 120], [640, 316], [470, 322], [360, 312], [300, 300], [262, 290], [236, 250]];
  var lower = [[226, 444], [250, 418], [300, 400], [380, 392], [470, 396], [640, 402], [640, 786], [236, 786]];
  g += shape(upper, CART, 2.2) + shape(lower, CART, 2.2);
  for (var i = 0; i < 46; i++) { var cx = 260 + rnd(i) * 370, cy = i % 2 ? 140 + rnd(i + 9) * 150 : 430 + rnd(i + 9) * 330; if ((i % 2 && cy < 300) || (!(i % 2))) g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(3 + rnd(i + 3) * 3) + '" fill="none" stroke="' + CARTD + '" stroke-width="1.4"/>'; }
  // the skin lining the canal: a pink band along each wall, with tiny vessels
  var uw = [[244, 262], [266, 290], [300, 300], [360, 312], [470, 322], [640, 316]], lw = [[640, 402], [470, 396], [380, 392], [300, 400], [250, 418], [228, 442]];
  g += '<path d="' + P(uw.concat([[640, 292], [470, 298], [362, 288], [304, 278], [278, 268], [258, 244]]), true) + '" fill="' + DER + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="' + P(lw.concat([[236, 466], [262, 442], [304, 426], [380, 418], [470, 420], [640, 426]]), true) + '" fill="' + DER + '" stroke="' + INK + '" stroke-width="1.6"/>';
  var bk = beat(t) * (o.cold ? .35 : 1);
  g += line([[300, 412], [380, 407], [470, 410], [636, 415]], BLOOD, 3 + 2.5 * bk * (o.vessels || 1)) + line([[300, 289], [362, 300], [470, 309], [636, 304]], BLOOD, 2 + 1.5 * bk * (o.vessels || 1));
  // the canal air: paper colour, darker toward the eardrum at the right edge
  g += '<path d="M600 316 L640 316 L640 402 L600 400 Z" fill="#d9ccb2"/>' + line([[612, 320], [608, 360], [614, 398]], "#8a9a6a", 4);
  // the auricle: helix rim, antihelix and the concha bowl wall, lobule at the bottom
  var aur = [[236, 250], [226, 180], [190, 110], [140, 76], [92, 80], [66, 120], [60, 190], [74, 260], [96, 320], [104, 380], [92, 450], [80, 530], [92, 610], [128, 660], [170, 664], [196, 630], [204, 570], [212, 510], [226, 450], [230, 444], [212, 458], [176, 462], [150, 430], [146, 380], [160, 322], [196, 286], [232, 266]];
  g += shape(aur, "#e8b49a", 2.4);
  g += line([[208, 210], [176, 140], [130, 108], [96, 120], [86, 180], [100, 250], [120, 300]], "#cf9478", 3) + line([[118, 300], [124, 380], [116, 460], [110, 540], [130, 610]], "#cf9478", 3);
  g += '<path d="' + P([[232, 270], [196, 290], [164, 326], [152, 380], [156, 430], [180, 458], [214, 456]], false) + '" stroke="#b97a62" stroke-width="5" fill="none"/>';   // the bowl's shadowed inner wall
  // the cartilage inside the auricle (a thin pale core) and its skin
  g += line([[200, 200], [160, 130], [110, 110], [84, 170], [96, 260], [128, 330], [130, 420], [112, 520], [116, 600]], CART, 6, ' opacity=".9"');
  var BS = 1.55, bx = 214, by = 352 - (o.gap || 0), sp = [bx + 14 * BS, by + 30 * BS];
  if (!o.cut) g += bud(bx, by, BS, { dir: -1, glow: o.glow || 0 });
  if (o.glow > 0 && !o.cut) {   // the infrared light into the skin: dark-red dashed rays (we can't see it, so it is drawn faint and dashed)
    for (var r = 0; r < 4; r++) { var a = -0.5 + r * .35, L = 30 + 26 * ((t * 3 + r * .3) % 1); g += line([[sp[0] + r * 4, sp[1] + 8], [sp[0] + r * 4 + Math.sin(a) * L, sp[1] + 8 + Math.cos(a) * L]], IR, 2.6, ' stroke-dasharray="4 5" opacity="' + f(.8 * o.glow) + '"'); }
  }
  return { svg: g, sensor: sp };
}

// ── the skin under the sensor, zoomed in: the bud's black sensor housing on top with its light (LED) and the light
//    detector (photodiode); below it the epidermis, the dermis with capillary loops rising from a red arteriole and back
//    down to a blue-ish venule, then the cartilage. o.blood (0..1 extra blood, defaults to the heartbeat), o.light 0..1:
//    photons going in; some are drunk by the blood (vanish in a vessel), the rest come back up to the detector.
//    o.meter: the detector's bar (returned light). o.cold: thinner vessels, less blood. ──
function skin(x0, y0, w, o) {
  o = o || {}; var g = "", t = now(), E = 34, D = 300, C = 150, bl = o.blood == null ? beat(t) : o.blood;
  var amp = o.cold ? .35 : 1, B = bl * amp;
  // cartilage
  g += '<rect x="' + x0 + '" y="' + f(y0 + E + D) + '" width="' + w + '" height="' + C + '" fill="' + CART + '"/>';
  for (var i = 0; i < 20; i++) g += '<circle cx="' + f(x0 + 20 + rnd(i + 3) * (w - 40)) + '" cy="' + f(y0 + E + D + 24 + rnd(i + 30) * (C - 40)) + '" r="' + f(4 + rnd(i) * 4) + '" fill="none" stroke="' + CARTD + '" stroke-width="1.6"/>';
  // dermis
  g += '<rect x="' + x0 + '" y="' + f(y0 + E) + '" width="' + w + '" height="' + D + '" fill="' + DER + '"/>';
  // the arteriole (feeding) and the venule (draining) along the bottom of the dermis
  var ay = y0 + E + D - 46, vy = y0 + E + D - 18, aw = (o.cold ? 9 : 14) + 7 * B, vw = (o.cold ? 10 : 14) + 3 * B;
  g += line([[x0, ay], [x0 + w, ay]], INK, aw + 3) + line([[x0, ay], [x0 + w, ay]], mix(BLOODL, BLOOD, B), aw);
  g += line([[x0, vy], [x0 + w, vy]], INK, vw + 3) + line([[x0, vy], [x0 + w, vy]], "#8e4a5a", vw);
  // red cells running along the arteriole (calm life on what is spoken about)
  for (var c = 0; c < 9; c++) { var cx = x0 + ((t * 60 * (o.cold ? .5 : 1) + c * w / 9) % w); g += '<ellipse cx="' + f(cx) + '" cy="' + f(ay) + '" rx="5" ry="3.4" fill="#e27b6e" stroke="#8a2e24" stroke-width="1"/>'; }
  // capillary loops: hairpins rising into the papillae just under the epidermis
  var n = o.loops || 7, lw = (o.cold ? 6 : 8) + 9 * B;
  for (var k = 0; k < n; k++) {
    var lx = x0 + (k + .5) * w / n, top = y0 + E + 18, bot = ay;
    var pts = [[lx - 14, bot], [lx - 12, top + 70], [lx - 8, top + 10], [lx, top], [lx + 8, top + 10], [lx + 12, top + 70], [lx + 14, vy]];
    g += line(pts, INK, lw + 3) + line(pts, mix(BLOODL, BLOOD, B), lw);
    // cells moving up the loop
    for (var q = 0; q < 2; q++) { var u = ((t * .7 * (o.cold ? .5 : 1) + q * .5 + k * .13) % 1), idx = u * (pts.length - 1), a = Math.floor(idx), b = Math.min(pts.length - 1, a + 1), fr = idx - a; g += '<circle cx="' + f(lerp(pts[a][0], pts[b][0], fr)) + '" cy="' + f(lerp(pts[a][1], pts[b][1], fr)) + '" r="' + f(2.4 + 1.5 * B) + '" fill="#f0a49a"/>'; }
  }
  // epidermis with its wavy base over the papillae
  var ep = [[x0, y0]]; for (var e = 0; e <= 2 * n; e++) ep.push([x0 + e * w / (2 * n), y0 + E + (e % 2 ? -4 : 10)]); ep.push([x0 + w, y0]);
  g += '<path d="' + P(ep, true) + '" fill="' + EPI + '"/>' + line(ep.slice(1, -1), EPID, 2);
  g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + (E + D + C) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the sensor housing on the skin: the LED (left window) and the detector (right window)
  var hx = x0 + w / 2, LX = hx - 90, DX = hx + 90, hy = y0 - 4;
  if (!o.noSensor) {
    g += shape([[hx - 200, hy], [hx - 200, hy - 46], [hx - 170, hy - 70], [hx + 170, hy - 70], [hx + 200, hy - 46], [hx + 200, hy]], WHITE, 2.4) + '<rect x="' + f(hx - 150) + '" y="' + f(hy - 34) + '" width="300" height="34" rx="6" fill="#26241f" stroke="' + INK + '" stroke-width="2"/>';
    var gl = o.light || 0;
    [LX, DX].forEach(function (X, i) { g += '<rect x="' + f(X - 26) + '" y="' + f(hy - 30) + '" width="52" height="28" rx="4" fill="#c9a24a" stroke="' + INK + '" stroke-width="1.4"/><rect x="' + f(X - 17) + '" y="' + f(hy - 24) + '" width="34" height="18" rx="3" fill="' + (i === 0 && gl > 0 ? mix("#3a3530", "#ff7a5a", gl * (.6 + .4 * Math.abs(Math.sin(t * 9)))) : "#3a3530") + '"/>'; });
    if (o.labels) g += tagL(LX, hy - 36, -1, "الضوء", ORANGE) + tagL(DX, hy - 36, 1, "عين الحساس", OLIVE);
    // photons: dark-red dots on short dashed paths, in from the LED, scattering, either drunk by a vessel or back to the detector
    if (gl > 0) {
      var N = 16, back = 0;
      for (var p = 0; p < N; p++) {
        var u2 = (t * .55 + p / N) % 1, absorbed = rnd(p + 17) < .25 + .5 * B, depth = 80 + rnd(p) * 170, xm = lerp(LX, DX, .25 + rnd(p + 5) * .5) + (rnd(p + 8) - .5) * 80;
        var pin = [LX + (rnd(p + 2) - .5) * 30, y0 + 2], pmid = [xm, y0 + depth], pout = [DX + (rnd(p + 4) - .5) * 30, y0 + 2], pp, op = gl;
        if (u2 < .5) { var k2 = u2 / .5; pp = [lerp(pin[0], pmid[0], k2), lerp(pin[1], pmid[1], k2)]; }
        else if (absorbed) { pp = pmid; op = gl * cl(1 - (u2 - .5) / .15); }
        else { var k3 = (u2 - .5) / .5; pp = [lerp(pmid[0], pout[0], k3), lerp(pmid[1], pout[1], k3)]; back++; }
        if (op > .02) g += '<circle cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" r="5" fill="' + IR + '" stroke="#fbe2d8" stroke-width="1.4" opacity="' + f(op) + '"/>';
        if (u2 >= .5 && absorbed && op > .02) g += '<circle cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" r="' + f(5 + 14 * (u2 - .5) / .15) + '" fill="none" stroke="' + IR + '" stroke-width="1.5" opacity="' + f(op * .7) + '"/>';
      }
      g += line([[LX, y0 + 2], [lerp(LX, DX, .5), y0 + 150], [DX, y0 + 2]], IR, 2, ' stroke-dasharray="3 8" opacity="' + f(.45 * gl) + '"');
    }
    if (o.meter) {   // the detector's reading: a bar on the housing, high when the light comes back
      var rv = 1 - .55 * B, mx = x0 + w - 24, my = hy - 250;
      g += '<rect x="' + f(mx - 16) + '" y="' + f(my) + '" width="32" height="120" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(mx - 10) + '" y="' + f(my + 6 + 108 * (1 - rv)) + '" width="20" height="' + f(108 * rv) + '" rx="3" fill="' + IR + '"/>';
    }
  }
  return { svg: g, top: y0, loops: y0 + E + 18, art: ay, bottom: y0 + E + D + C, LX: LX, DX: DX };
}
function tagL(x, y, side, s, col) { var tx = x + side * 50, ty = y - 40, w = s.length * 13 + 24; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="3.5" fill="' + col + '"/>' + line([[x, y], [tx, ty]], col, 1.6) + '<rect x="' + f(side > 0 ? tx : tx - w) + '" y="' + f(ty - 17) + '" width="' + w + '" height="32" rx="7" fill="' + col + '"/>' + txt(s, side > 0 ? tx + w / 2 : tx - w / 2, ty + 6, 19, "#fbf8f1"); }

// ── the light that comes back, as a trace scrolling left (the PPG wave). k: how much is drawn; o.amp; o.bpm; o.dots:
//    a dot on each peak; o.flat: the trace dies (dashes) ──
function trace(x, y, w, h, t, o) {
  o = o || {}; var amp = o.amp == null ? 1 : o.amp, bpm = o.bpm || BPM, k = o.k == null ? 1 : o.k, pts = [], sec = o.sec || 3.2, peaks = "";
  var t0 = t - sec;
  for (var i = 0; i <= 160 * k; i++) { var u = i / 160, tt = t0 + u * sec, v = 1 - vol(tt * bpm / 60) * amp; if (o.noise) v += (rnd(Math.floor(tt * 30)) - .5) * o.noise; pts.push([x + u * w, y + h * .1 + v * h * .8]); }
  if (o.dots) { var first = Math.ceil(t0 * bpm / 60); for (var b = first; b / bpm * 60 < t - .05; b++) { var tb = b / bpm * 60 + .14 * 60 / bpm, ub = (tb - t0) / sec; if (ub > 0 && ub < k) peaks += '<circle cx="' + f(x + ub * w) + '" cy="' + f(y + h * .1 + (1 - amp) * h * .8) + '" r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.2"/>'; } }
  var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L");
  return '<path d="' + d + '" stroke="#f6d9cd" stroke-width="8" fill="none" stroke-linejoin="round" opacity=".7"/><path d="' + d + '" stroke="' + IR + '" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' + peaks;
}
// a graph card: axis, a label, the trace
function graph(x, y, w, h, t, o) {
  o = o || {}; var g = '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + w + '" height="' + h + '" rx="10" fill="#f6efdf" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 1; i < 6; i++) g += line([[x + i * w / 6, y + 8], [x + i * w / 6, y + h - 8]], "#d8ccb2", 1);
  g += trace(x + 14, y + 10, w - 28, h - 20, t, o);
  return g;
}

// ── a heart, after the real organ (front view): the ventricles' body tilted left, the right atrium, the aorta's arch
//    and the pulmonary trunk; it squeezes on each beat ──
function heart(x, y, s, o) {
  o = o || {}; var b = o.still ? 0 : beat(), sq = 1 - .07 * b, g = "";
  g += shape([[-8, -70], [-10, -100], [-2, -118], [18, -124], [40, -120], [52, -104], [48, -90], [38, -100], [24, -106], [12, -100], [12, -70]], "#c65a4a", 2.2);   // aortic arch
  g += line([[4, -112], [0, -134]], INK, 9) + line([[4, -112], [0, -134]], "#c65a4a", 6) + line([[24, -122], [26, -142]], INK, 9) + line([[24, -122], [26, -142]], "#c65a4a", 6);
  g += shape([[16, -64], [26, -92], [44, -98], [58, -92], [52, -80], [38, -78], [32, -60]], "#5f7f97", 2);   // pulmonary trunk
  g += shape([[-60, -40], [-62, -64], [-44, -76], [-24, -70], [-20, -50]], "#a8473c", 2);   // right atrium
  g += shape([[-46, -46], [-10, -66], [30, -66], [62, -48], [70, -12], [56, 30], [28, 68], [4, 92], [-14, 70], [-40, 30], [-56, -6]], "#c65a4a", 2.6);   // ventricles
  g += line([[18, -60], [8, -20], [0, 30], [4, 84]], "#9b3a30", 2.4) + line([[40, -44], [44, 0], [34, 40]], "#9b3a30", 1.6) + line([[-30, -30], [-36, 10]], "#9b3a30", 1.6);   // coronary vessels and the septum line
  g += '<path d="' + P([[-40, 20], [-22, 56], [2, 80], [-10, 52], [-30, 20]], true) + '" fill="#9b3a30" opacity=".35"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * sq) + ')">' + g + '</g>';
}

// ── a phone with the workout screen: the heart rate, or dashes when the reading drops ──
function phone(x, y, s, o) {
  o = o || {}; var b = beat(), g = "";
  g += '<rect x="-70" y="-140" width="140" height="280" rx="22" fill="#2c2b2e" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-132" width="124" height="264" rx="16" fill="#151517"/><rect x="-20" y="-126" width="40" height="11" rx="5.5" fill="#000"/>';
  g += '<text x="-50" y="-82" style="font:700 13px Noto Sans;fill:#9a9aa0">Outdoor Run</text>';
  g += '<text x="-50" y="-50" style="font:800 28px Noto Sans;fill:#f2f2f2;direction:ltr">' + (o.km || "2.14") + '<tspan style="font:700 13px Noto Sans"> KM</tspan></text>';
  var hr = o.dashes ? "– –" : (o.bpm || "152");
  g += '<text x="-50" y="2" style="font:800 30px Noto Sans;fill:#f2f2f2;direction:ltr">' + hr + '</text>';
  g += '<g transform="translate(' + (o.dashes ? 4 : 32) + ' -8) scale(' + f(o.dashes ? 1 : 1 + .25 * b) + ')"><path d="M0 6 C-12 -2 -10 -12 -4 -12 C-1 -12 0 -9 0 -8 C0 -9 1 -12 4 -12 C10 -12 12 -2 0 6 Z" fill="' + (o.dashes ? "#5a5a60" : "#ff4b4b") + '"/></g>';
  g += '<text x="-50" y="22" style="font:700 12px Noto Sans;fill:#9a9aa0">BPM</text>';
  g += '<text x="-50" y="76" style="font:800 22px Noto Sans;fill:#c8f04a;direction:ltr">' + (o.time || "12:40") + '</text>';
  g += '<circle cx="-26" cy="108" r="14" fill="#3a3a3e"/><circle cx="26" cy="108" r="14" fill="#c8f04a"/><rect x="-31" y="102" width="4" height="12" fill="#f2f2f2"/><rect x="-24" y="102" width="4" height="12" fill="#f2f2f2"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ── the runner in profile (the shared person kit), running to the right, a bud in his ear. ph = stride phase ──
function runner(x, floorY, s, t, o) {
  o = o || {}; var ph = t * 7.2, sw = Math.sin(ph);
  function leg(p) { var a = Math.sin(p), k = Math.max(0, Math.sin(p + 1.9)); return { hip: 34 * a + 6, knee: 18 + 82 * k * k, ankle: a > 0 ? -12 * a : 18 * -a }; }
  var pose = { legs: [leg(ph), leg(ph + Math.PI)], arms: [{ sh: -32 * sw, el: 92, hand: "fist" }, { sh: 32 * sw, el: 92, hand: "fist" }] };
  var base = { s: s, dir: 1, lean: 9, outfit: { base: "casual", colors: { shirt: "#5e653a", shirtD: "#4a5030", pants: "#2f3440", pantsD: "#22262f" } }, legs: pose.legs, arms: pose.arms, breath: .5 + .5 * Math.sin(t * 3), face: { mouth: o.mouth || "neutral", eyes: Math.sin(t * 2.3) > .97 ? .05 : 1 } };
  var bob = Math.abs(Math.cos(ph)) * 6 * s;
  var y = PERSON.sideHipY(base, floorY) - bob, p = PERSON.side(Object.assign({}, base, { x: x, y: y }));
  var hc = p.joints.head, hs = s, ex = hc[0] + 1 * hs, ey = hc[1] + 6 * hs;   // the ear in the kit's side head sits at about (0, +3) from the head centre
  var b = o.noBud ? "" : bud(ex - 1 * hs, ey - 2 * hs, .16 * s, { dir: -1 });
  return { svg: p.svg + b, head: hc, ear: [ex, ey], hand: p.joints.wrist };
}

// ── small things for the corner boxes ──
function eye(k, crossed) {   // a human eye (lids, iris), k = open
  var h = 30 * k; return '<path d="M-48 0 Q0 ' + f(-h) + ' 48 0 Q0 ' + f(h) + ' -48 0 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + (k > .3 ? '<circle r="' + f(15 * k) + '" fill="#6b4a2e" stroke="' + INK + '" stroke-width="1.5"/><circle r="' + f(7 * k) + '" fill="#1a120c"/><circle cx="4" cy="-4" r="2.5" fill="#fff"/>' : "");
}
function watchBack(s) {   // Apple Watch from behind: the round sensor dome with its lenses, the band ends
  var g = '<rect x="-30" y="-92" width="60" height="40" rx="8" fill="#3b3d42" stroke="' + INK + '" stroke-width="2"/><rect x="-30" y="52" width="60" height="40" rx="8" fill="#3b3d42" stroke="' + INK + '" stroke-width="2"/>';
  g += '<rect x="-52" y="-60" width="104" height="120" rx="30" fill="#55575d" stroke="' + INK + '" stroke-width="2.4"/><rect x="52" y="-22" width="8" height="26" rx="3" fill="#55575d" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<circle r="40" fill="#2a2b2f" stroke="' + INK + '" stroke-width="2"/>';
  [[0, -18], [0, 18], [-18, 0], [18, 0]].forEach(function (q) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6.5" fill="#4fa36a" stroke="#1a1a1a" stroke-width="1.2"/>'; });
  g += '<circle r="5" fill="#cfd3d6"/>';
  return '<g transform="scale(' + (s || 1) + ')">' + g + '</g>';
}
function earTip(x, y, r, sel, lab) {   // a silicone ear tip seen from the side; sel highlights it
  var g = '<path d="' + P([[x - r, y + r * .5], [x - r * .95, y - r * .2], [x - r * .6, y - r * .75], [x, y - r * .9], [x + r * .6, y - r * .75], [x + r * .95, y - r * .2], [x + r, y + r * .5]], true) + '" fill="' + TIP + '" stroke="' + (sel ? ORANGE : INK) + '" stroke-width="' + (sel ? 3.4 : 2.2) + '"/>';
  g += '<rect x="' + f(x - r * .38) + '" y="' + f(y + r * .5) + '" width="' + f(r * .76) + '" height="' + f(r * .5) + '" fill="' + TIPD + '" stroke="' + INK + '" stroke-width="1.6"/>' + line([[x - r * .7, y - r * .1], [x, y - r * .55], [x + r * .7, y - r * .1]], TIPD, 2);
  return g + (lab ? num(lab, x, y + r + 34, 26, sel ? ORANGE : INK) : "");
}
function mic(x, y, s) {   // a microphone (the thing the myth says listens)
  var g = '<rect x="-22" y="-70" width="44" height="80" rx="22" fill="#cfcac0" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = -52; i < 0; i += 10) g += line([[-18, i], [18, i]], "#8a857b", 1.6);
  g += '<path d="M-36 -10 Q-36 34 0 34 Q36 34 36 -10" fill="none" stroke="' + INK + '" stroke-width="3.4"/>' + line([[0, 34], [0, 62]], INK, 3.4) + line([[-24, 62], [24, 62]], INK, 4);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}
function snow(x, y, r, rot) {   // a snowflake
  var g = ""; for (var i = 0; i < 6; i++) { var a = rot + i * Math.PI / 3, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r; g += line([[x, y], [ex, ey]], BLUE, 3); var m = [x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6]; g += line([[m[0] + Math.cos(a + .7) * r * .3, m[1] + Math.sin(a + .7) * r * .3], m, [m[0] + Math.cos(a - .7) * r * .3, m[1] + Math.sin(a - .7) * r * .3]], BLUE, 2.4); }
  return g;
}
function finger(x, y, s, glow) {   // a finger seen from the side resting on a phone's flashlight; glow 0..1 lights it red from inside
  var g = "";
  g += '<rect x="-150" y="40" width="300" height="34" rx="12" fill="#2c2b2e" stroke="' + INK + '" stroke-width="2.4"/>';   // the phone lying flat, back up
  g += '<rect x="-108" y="28" width="66" height="18" rx="6" fill="#3d3c40" stroke="' + INK + '" stroke-width="2"/><circle cx="-60" cy="36" r="6" fill="' + (glow > 0 ? "#fff6c8" : "#bbb") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  var fp = [[-210, -6], [-140, -12], [-90, -10], [-60, -2], [-42, 12], [-46, 28], [-70, 32], [-130, 30], [-210, 34]];
  g += shape(fp, "#e8b49a", 2.4);
  if (glow > 0) g += '<path d="' + P([[-110, -6], [-80, -6], [-52, 6], [-48, 24], [-72, 30], [-110, 28]], true) + '" fill="#e0402e" opacity="' + f(.75 * glow) + '"/><ellipse cx="-70" cy="12" rx="' + f(30 + 10 * glow) + '" ry="22" fill="#ff7a4a" opacity="' + f(.35 * glow) + '"/>';
  g += '<path d="' + P([[-76, -6], [-56, 0], [-46, 12], [-56, 10], [-74, 4]], true) + '" fill="#f4d7c9" stroke="' + INK + '" stroke-width="1.4"/>';   // the nail
  g += line([[-150, -10], [-148, 30]], "#cf9478", 1.6) + line([[-120, -8], [-118, 28]], "#cf9478", 1.4);   // knuckle creases
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}

return { beat: beat, vol: vol, BPM: BPM, bud: bud, sensorFace: sensorFace, earCut: earCut, skin: skin, trace: trace, graph: graph, heart: heart, phone: phone, runner: runner,
  eye: eye, watchBack: watchBack, earTip: earTip, mic: mic, snow: snow, finger: finger, tagL: tagL, line: line, shape: shape, mix: mix,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, IR: IR, WHITE: WHITE } };
})();
