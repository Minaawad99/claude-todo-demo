/* «جسمك بعد الولادة» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes traced
   from reference photos (refs/SOURCES.md, refs/trace/*.json): the foot in profile from a studio photo, its bones from a
   lateral leg-and-foot diagram, the pump from a product photo, the larynx from an anatomy plate, the brain, the torso and
   the abdominal wall from medical illustrations, the newborn from a photo of a crying baby.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var PP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", SKINDD = "#b97f62", VEIN = "#8fa6c4", NAIL = "#f3cfc4",
    RED = "#c8262c", REDD = "#8e171c", REDL = "#ef5a55", BEIGE = "#e3c39a", BEIGED = "#b8946a",
    BONE = "#f1e8d2", BONED = "#cdbf9e", LIG = "#d8733f", MUS = "#c7685a", MUSD = "#a44c40", MUSL = "#e08f80", FAT = "#f2d98a", FATD = "#d4b862",
    PINK = "#e7a3a0", PINKD = "#cf7f7c", CART = "#e9eef2", CARTD = "#b9c6cf", BRAIN = "#e9a7a5", BRAIND = "#c27b7a", BRAINL = "#f6cfcb";
var DEFS = '<defs><pattern id="pph" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pphf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="ppv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pps" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="ppin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="ppskinV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8dccb"/><stop offset=".55" stop-color="#eec1a3"/><stop offset="1" stop-color="#cf9576"/></linearGradient>' +
  '<linearGradient id="ppred" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f0504a"/><stop offset=".55" stop-color="#cf2a2c"/><stop offset="1" stop-color="#8e171c"/></linearGradient>' +
  '<linearGradient id="ppredH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9e1a1f"/><stop offset=".45" stop-color="#e0393a"/><stop offset="1" stop-color="#8e171c"/></linearGradient>' +
  '<linearGradient id="ppins" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a27a"/><stop offset="1" stop-color="#e8cba4"/></linearGradient>' +
  '<linearGradient id="ppwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d77a"/><stop offset=".5" stop-color="#e6c25c"/><stop offset="1" stop-color="#c49a36"/></linearGradient>' +
  '<radialGradient id="ppglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd36b" stop-opacity=".95"/><stop offset=".5" stop-color="#f5a640" stop-opacity=".45"/><stop offset="1" stop-color="#f5a640" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="ppglowB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd4ff" stop-opacity=".9"/><stop offset=".55" stop-color="#5aa0d8" stop-opacity=".35"/><stop offset="1" stop-color="#5aa0d8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="ppshadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a2016" stop-opacity=".35"/><stop offset="1" stop-color="#2a2016" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="ppmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="ppglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="ppsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="ppsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="ppsoft6"><feGaussianBlur stdDeviation="6"/></filter>' +
  '<filter id="ppblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="ppxray" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(seed, amp, sp) { var t = now(); return Math.sin(t * (sp || 1.6) + seed * 2.3) * (amp || 1); }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "ppc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "ppc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pph)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'ppv') + ')" stroke="none"/>' + (id === 'ppin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#ppsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function circ(cx, cy, r, fill, sw, ex) { return ell(cx, cy, r, r, fill, sw, ex); }
function soft(cx, cy, rx, ry, col, op, rot) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + col + '" opacity="' + (op || .4) + '" filter="url(#ppsoft6)"' + (rot ? ' transform="rotate(' + rot + ' ' + f(cx) + ' ' + f(cy) + ')"' : '') + '/>'; }
function T(x, y, txt, sz, col, wt, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:' + (wt || 800) + ' ' + (sz || 22) + 'px \'Noto Sans Arabic\',\'Noto Sans\';fill:' + (col || INK) + '">' + txt + '</text>'; }
function castShadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#ppshadow)" opacity="' + (op || 1) + '"/>'; }
function drop(x, y, r, col) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]];
  return solid(p, col || "#bcd9ec", 1.6) + '<path d="M' + f(x - r * .35) + ' ' + f(y - r * .2) + ' q' + f(r * .1) + ' ' + f(r * .5) + ' ' + f(r * .4) + ' ' + f(r * .7) + '" stroke="#fff" stroke-width="' + f(r * .22) + '" fill="none" stroke-linecap="round" opacity=".8"/>'; }

/* ───────────── the foot in profile (medial side), traced from refs/trace/footarch.json (photo px) ─────────────
   o.flat 0..1: the arch drops and the foot gets longer (up to +1 cm); o.bones: show the skeleton (x-ray look) */
function footPts(fl) { var L = fl * 14, D = fl;   // L: extra length in px, D: arch drop
  return [[352, 0], [340, 100], [336, 200], [346, 300], [360, 360], [378, 410], [410, 452 + D * 4], [445, 487 + D * 5], [480 + L * .5, 516 + D * 5], [515 + L, 536 + D * 3], [543 + L, 543 + D * 2],
    [552 + L, 556], [546 + L, 572], [522 + L, 584], [490 + L * .8, 590], [455 + L * .6, 590], [425 + L * .4, 587], [400 + L * .3, 579 + D * 6], [378, 567 + D * 12], [355, 553 + D * 16], [330, 540 + D * 14],
    [300, 527 + D * 6], [265, 521], [235, 519], [212, 512], [196, 495], [192, 476], [200, 450], [214, 420], [222, 380], [226, 340], [224, 300], [222, 200], [206, 100], [198, 0]]; }
function bonesSvg(fl) { var L = fl * 14, D = fl, o = "", BF = '#f5efe0';   // the foot skeleton from the lateral diagram (img/foot-bones.png), re-placed in photo px
  var tib = [[262, 0], [318, 0], [322, 330], [334, 392], [316, 418], [276, 418], [262, 392], [258, 330]];
  var tal = [[262, 418], [325, 414], [352, 432], [372, 455 + D * 4], [350, 478 + D * 6], [300, 480 + D * 4], [262, 466], [250, 440]];
  var cal = [[214, 452], [262, 446], [300, 470], [338, 488 + D * 6], [352, 512 + D * 8], [330, 520 + D * 10], [270, 516], [228, 512], [208, 492], [204, 468]];
  var nav = [[370, 448 + D * 4], [398, 458 + D * 5], [404, 486 + D * 8], [384, 498 + D * 10], [362, 488 + D * 8], [358, 466 + D * 5]];
  var cun = [[398, 458 + D * 5], [430, 474 + D * 6], [436, 504 + D * 8], [412, 516 + D * 10], [402, 490 + D * 8]];
  o += solid(tib, BF, 2.2) + solid(cal, BF, 2.2) + solid(tal, BF, 2.2) + solid(nav, BF, 2) + solid(cun, BF, 2);
  // trabecular texture on the calcaneus and talus
  for (var i = 0; i < 26; i++) { var px = 220 + rnd(i) * 120, py = 460 + rnd(i + 9) * 50; o += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(1.2 + rnd(i + 3) * 1.6) + '" fill="none" stroke="' + BONED + '" stroke-width="1"/>'; }
  // five metatarsals fanning out, then the phalanges; the big-toe ray in front
  for (var m = 4; m >= 0; m--) { var y0 = 498 + D * 9 + m * 4, x0 = 432 + m * 2, x1 = 505 + L * .7 - m * 6, y1 = 548 + D * 2 + m * 7, w = m === 0 ? 11 : 8;
    var dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
    var mt = [[x0 + nx * w, y0 + ny * w], [lerp(x0, x1, .5) + nx * w * .7, lerp(y0, y1, .5) + ny * w * .7], [x1 + nx * w * 1.05, y1 + ny * w * 1.05], [x1 + dx / d * 6, y1 + dy / d * 6], [x1 - nx * w * 1.05, y1 - ny * w * 1.05], [lerp(x0, x1, .5) - nx * w * .7, lerp(y0, y1, .5) - ny * w * .7], [x0 - nx * w, y0 - ny * w]];
    o += G('', solid(mt, m === 0 ? BF : '#e9e1cc', m === 0 ? 2 : 1.4), m === 0 ? 1 : .8);
    var px0 = x1 + dx / d * 9, py0 = y1 + dy / d * 9, seg = m === 0 ? [24, 20] : [14, 10, 8];
    seg.forEach(function (sl, j) { var ux = .96, uy = .26 + j * .1, ww = (m === 0 ? 8.5 : 5.5) - j * 1, q = [[px0, py0 - ww], [px0 + ux * sl, py0 + uy * sl - ww * .9], [px0 + ux * sl + 2, py0 + uy * sl], [px0 + ux * sl, py0 + uy * sl + ww * .9], [px0, py0 + ww]];
      o += G('', solid(q, m === 0 ? BF : '#e9e1cc', m === 0 ? 1.8 : 1.2), m === 0 ? 1 : .8); px0 += ux * sl + 3; py0 += uy * sl + 1; }); }
  // sesamoids under the big-toe joint
  o += circ(500 + L * .7, 566 + D * 2, 5, BF, 1.4);
  return o; }
function foot(x, y, s, o) { o = o || {}; var fl = o.flat || 0, P = footPts(fl), out = "", br = alive(1, .6, 1.2);
  var D = fl, L = fl * 14;
  out += castShadow(380 + L * .3, 596, 200, 12, .9);
  out += shape(P, SKIN, 0) + '<path d="' + CR(P, true) + '" fill="url(#ppskinV)" opacity=".75"/>';
  out += clipTo(P,
    // the shin's round shade on the back, the sole's darker skin, the arch's hollow shadow
    hatchBand([[214, 0], [210, 200], [214, 330], [206, 440], [200, 480]], 26, .55) +
    soft(232, 220, 22, 180, SKINDD, .35) + soft(330, 160, 14, 150, "#fff", .25) +
    soft(370 + L * .2, 572 + D * 10, 120, 16 - D * 5, SKINDD, .6 - D * .25) + line([[212, 512], [265, 521], [330, 540 + D * 14], [400 + L * .3, 579 + D * 6], [490 + L * .8, 590]], "#e7b49a", 9, ' opacity=".8"') +
    // the medial malleolus (ankle bone): a round lit bump with its shade underneath
    soft(296, 425, 24, 20, "#fff", .45) + soft(306, 444, 26, 10, SKINDD, .45) +
    // tendons: Achilles at the back, tibialis anterior and the big-toe extensor on top
    line([[236, 300], [230, 380], [222, 450]], SKIND, 3, ' opacity=".7"') + line([[340, 360], [372, 420], [408, 458 + D * 4]], SKIND, 3, ' opacity=".55"') + line([[410, 466 + D * 4], [460, 500 + D * 5], [512 + L, 536 + D * 3]], SKIND, 2.6, ' opacity=".6"') +
    // the veins over the instep (dorsal venous arch), soft blue
    line([[350, 440], [372, 470], [402, 490 + D * 4], [438, 503 + D * 5]], VEIN, 3.4, ' opacity=".55"') + line([[388, 480], [404, 470], [430, 474]], VEIN, 2.4, ' opacity=".5"') + line([[438, 503], [470, 520 + D * 4], [500, 530 + D * 3]], VEIN, 2.2, ' opacity=".45"') +
    // the heel pad and its crease, the creases at the big-toe joint
    soft(220, 488, 26, 22, "#fff", .25) + line([[204, 500], [218, 508], [238, 512]], SKIND, 1.6, ' opacity=".7"') +
    line([[478 + L * .6, 548 + D * 2], [482 + L * .6, 560 + D * 2], [480 + L * .6, 572 + D]], SKIND, 1.6) + line([[486 + L * .7, 550 + D * 2], [490 + L * .7, 562]], SKIND, 1.2, ' opacity=".6"') +
    (o.bones ? '' : '') +
    // skin pores
    (function () { var g = ""; for (var i = 0; i < 70; i++) { var px = 230 + rnd(i + 40) * 300, py = 20 + rnd(i + 80) * 520; g += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r=".9" fill="' + SKINDD + '" opacity=".35"/>'; } return g; })()
  );
  // the smaller toes peeking behind the big toe (tips, nails)
  [[522, 589, 10], [503, 591, 9], [484, 591, 8]].forEach(function (q, i) { var tx = q[0] + L * (.9 - i * .1), ty = q[1];
    out += solid([[tx - q[2] * 1.4, ty - 8], [tx, ty - q[2] * .9], [tx + q[2], ty - 2], [tx + 2, ty + 4], [tx - q[2] * 1.2, ty + 3]], SKIN, 1.5) +
      '<path d="M' + f(tx - 3) + ' ' + f(ty - q[2] * .55) + ' q' + f(q[2] * .7) + ' -1 ' + f(q[2] * .8) + ' ' + f(q[2] * .45) + '" stroke="' + SKIND + '" stroke-width="1.6" fill="' + NAIL + '"/>'; });
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  out += vol(P, 'pps');
  // the big toe: its nail with cuticle, lunula and shine
  var nx = 535 + L, ny = 549 + D * 2;
  out += '<path d="M' + f(nx - 10) + ' ' + f(ny - 1) + ' Q' + f(nx + 2) + ' ' + f(ny - 6) + ' ' + f(nx + 14) + ' ' + f(ny + 3) + ' Q' + f(nx + 9) + ' ' + f(ny + 8) + ' ' + f(nx - 8) + ' ' + f(ny + 6) + ' Z" fill="' + NAIL + '" stroke="' + SKINDD + '" stroke-width="1.6"/>' +
         '<path d="M' + f(nx - 8) + ' ' + f(ny + 1) + ' q4 -3 9 -2" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>';
  if (o.bones) out += G('', bonesSvg(fl), .92);
  if (o.lig) {   // the arch ligaments (plantar fascia + spring ligament), in orange, stretching when relaxin loosens them
    var st = o.lig, wob = alive(3, 1.5 * st, 3);
    out += line([[222, 512], [300, 530 + D * 10 + wob], [380, 548 + D * 14 + wob], [460, 562 + D * 6], [505 + L * .7, 568 + D * 2]], LIG, 7 - st * 2, ' opacity=".95"') +
           line([[222, 512], [300, 530 + D * 10 + wob], [380, 548 + D * 14 + wob], [460, 562 + D * 6], [505 + L * .7, 568 + D * 2]], "#f6b48a", 2, ' opacity=".9" stroke-dasharray="' + (st > .3 ? '6 5' : '0') + '"') +
           line([[338, 492 + D * 8], [372, 500 + D * 10], [400, 506 + D * 10]], LIG, 5, ' opacity=".9"');
  }
  return place(x, y, s, G('translate(-380 -400)', out)); }

/* ───────────── a classic pump (stiletto court shoe), side view, toe to the right; traced proportions from img/shoe-red-side.jpg ───────────── */
function pump(x, y, s, o) { o = o || {}; var out = "", col = o.col || "url(#ppred)";
  var body = [[24, 24], [50, 52], [90, 80], [140, 96], [190, 102], [212, 100], [252, 112], [300, 132], [338, 152], [356, 163], [346, 171], [300, 174], [240, 168], [170, 150], [100, 128], [44, 114], [14, 100], [5, 64], [10, 38]];
  var open = [[24, 24], [60, 34], [110, 52], [160, 70], [198, 86], [212, 100], [190, 102], [140, 96], [90, 80], [50, 52]];
  var heel = [[16, 104], [27, 150], [35, 200], [37, 236], [51, 236], [55, 196], [63, 152], [84, 124]];
  var sole = [[40, 116], [100, 131], [170, 153], [240, 171], [300, 176], [346, 172], [358, 164]];
  out += castShadow(190, 242, 200, 10, .85) + castShadow(310, 180, 70, 6, .5);
  out += solid(heel, "url(#ppredH)", 2.2) + '<path d="M37 236 H51 L52 245 H36 Z" fill="#2a2016"/>' + line([[30, 128], [40, 196], [43, 230]], "#ff8a80", 2.2, ' opacity=".7"') + hatchBand([[58, 150], [53, 200]], 6, .6);
  out += line(sole, "#5a1012", 8) + line(sole, "#2a2016", 1.4);
  out += solid(body, col, 2.4);
  // the lining of the far side and the insole, the brand stamp and the size
  out += solid(open, "url(#ppins)", 1.8, 'ppin') + clipTo(open, soft(120, 70, 70, 12, "#7a5a3c", .45) + T(124, 78, o.size || "", 13, "#5b3d22", 800) + line([[40, 34], [120, 60], [196, 90]], "#b38d66", 1.2, ' stroke-dasharray="2 3"'));
  // the near topline with its piping and stitching, the vamp seam, the counter seam at the heel
  out += line([[24, 24], [50, 52], [90, 80], [140, 96], [190, 102], [212, 100]], "#7e1318", 3.6) + line([[30, 36], [56, 62], [94, 88], [142, 104], [190, 110], [214, 108]], "#ffd1cc", 1.2, ' stroke-dasharray="3 4" opacity=".8"');
  out += line([[14, 44], [20, 80], [34, 108]], "#7e1318", 1.6, ' opacity=".7"');
  // shine on the toe box and the back, a crease at the vamp, the shade band along the sole
  out += '<path d="M236 118 Q290 132 336 156" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/><path d="M250 124 Q290 136 318 150" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>' +
         '<path d="M12 50 Q8 80 22 100" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".38"/>' + line([[214, 104], [224, 120], [232, 140]], "#7e1318", 1.4, ' opacity=".6"');
  out += hatchBand([[70, 122], [140, 144], [220, 162], [310, 168]], 12, .5);
  return place(x, y, s, G('translate(-180 -120)', out)); }

/* a wooden ruler with mm ticks; x,y = left end on top; w px for n cm */
function ruler(x, y, w, n, o) { o = o || {}; var out = "", u = w / n;
  out += '<rect x="' + f(x - 10) + '" y="' + f(y) + '" width="' + f(w + 20) + '" height="46" rx="4" fill="url(#ppwood)" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(x - 10) + '" y="' + f(y) + '" width="' + f(w + 20) + '" height="46" rx="4" fill="url(#ppv)"/>';
  for (var i = 0; i <= n * 10; i++) { var h = i % 10 === 0 ? 18 : i % 5 === 0 ? 12 : 7, tx = x + i * u / 10; out += '<path d="M' + f(tx) + ' ' + f(y) + ' v' + h + '" stroke="' + INK + '" stroke-width="' + (i % 10 ? .9 : 1.6) + '"/>';
    if (i % 10 === 0 && (o.every ? (i / 10) % o.every === 0 : true)) out += '<text x="' + f(tx) + '" y="' + f(y + 37) + '" text-anchor="middle" style="font:700 13px \'Noto Sans\';fill:' + INK + '">' + ((o.start || 0) + i / 10) + '</text>'; }
  return out; }

/* the footprint test: a wet footprint on paper, normal arch (narrow middle) vs dropped arch (wide) */
function footprint(x, y, s, o) { o = o || {}; var fl = o.flat || 0, out = "", col = o.col || "#7a5a46";
  var sole = [[0, -160], [30, -152], [48, -118], [52, -70], [44, -20], [40 - fl * 0, 30], [44, 80], [40, 120], [24, 148], [0, 156], [-24, 148], [-38, 118], [-36 + fl * 0, 80], [-28 + fl * 34 * -1 + 28 - fl * 0, 40], [-18 - fl * 26, 0], [-24 - fl * 22, -40], [-42, -80], [-46, -120], [-34, -150]];
  // build it as heel + ball, joined by the outer edge band whose width grows with the drop
  var w = 26 + fl * 36;
  var pts = [[4, 150], [28, 140], [40, 110], [42, 70], [46, 20], [52, -30], [56, -80], [50, -122], [30, -140], [6, -144], [-22, -138], [-44, -118], [-50, -86], [-44, -56], [52 - w - 18, -20], [52 - w - 10, 30], [52 - w - 8, 70], [-30, 104], [-30, 132], [-16, 148]];
  out += '<path d="' + CR(pts, true) + '" fill="' + col + '" opacity=".78" filter="url(#ppxray)"/>';
  // toes: five prints above the ball
  [[-36, -176, 15], [-10, -186, 11], [10, -184, 10], [28, -176, 9], [44, -164, 8]].forEach(function (q) { out += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] * .8 + '" ry="' + q[2] + '" fill="' + col + '" opacity=".78" filter="url(#ppxray)"/>'; });
  // the print's paper texture (droplets at the edge)
  for (var i = 0; i < 18; i++) out += '<circle cx="' + f(-50 + rnd(i) * 100) + '" cy="' + f(-150 + rnd(i + 5) * 300) + '" r="' + f(1 + rnd(i + 2) * 2) + '" fill="' + col + '" opacity=".5"/>';
  return place(x, y, s, out); }

/* ───────────── the newborn (from img/baby-cry.jpg): head, crying face, swaddle, fists ───────────── */
function baby(x, y, s, o) { o = o || {}; var out = "", cry = o.cry == null ? 1 : o.cry, b = alive(5, 1, 7) * cry, sw = o.wrap || "#f4efe4";
  // swaddle blanket with folds
  var wrap = [[-70, -10], [-40, -40], [10, -46], [58, -30], [80, 10], [74, 70], [40, 110], [-10, 118], [-56, 98], [-80, 50]];
  out += solid(wrap, sw, 2.2) + line([[-60, 0], [-10, 30], [60, 10]], "#d6cdb8", 3) + line([[-50, 60], [0, 70], [50, 56]], "#d6cdb8", 3) + hatchBand([[70, 0], [70, 60], [40, 104]], 18, .5);
  // fists up by the face (five fingers curled), shaking while she cries
  [[-62 + b, -8], [64 - b, -10]].forEach(function (p, i) { var sd = i ? 1 : -1;
    out += solid([[p[0] - 14, p[1] - 6], [p[0] - 4, p[1] - 16], [p[0] + 12, p[1] - 14], [p[0] + 16, p[1]], [p[0] + 8, p[1] + 12], [p[0] - 10, p[1] + 10]], SKIN, 1.8);
    for (var k = 0; k < 4; k++) out += line([[p[0] - 10 + k * 7, p[1] - 12 + Math.abs(k - 1.5) * 1.5], [p[0] - 8 + k * 7, p[1] - 4]], SKIND, 1.3);
    out += line([[p[0] + sd * 12, p[1] - 4], [p[0] + sd * 4, p[1] + 2]], SKIND, 1.6); });
  // the head: big cranium, soft spot shading, a few wisps of hair
  var head = [[0, -126], [30, -120], [52, -98], [60, -66], [54, -34], [36, -14], [10, -6], [-16, -8], [-42, -20], [-58, -48], [-58, -86], [-42, -112], [-20, -124]];
  out += solid(head, "#f3c3aa", 2.4);
  out += clipTo(head, soft(30, -40, 30, 18, "#e07f73", .35 + .25 * cry) + soft(-30, -44, 26, 16, "#e07f73", .3 + .25 * cry) + soft(-20, -104, 26, 14, "#fff", .5));
  for (var i = 0; i < 9; i++) out += line([[-30 + i * 6, -124 + Math.abs(i - 4) * .8], [-26 + i * 6 + rnd(i) * 8, -132 - rnd(i + 3) * 6]], "#b3825e", 1.2, ' opacity=".8"');
  // ear
  out += solid([[50, -74], [60, -80], [64, -64], [56, -52], [48, -58]], "#efb9a0", 1.6) + line([[54, -72], [58, -64], [53, -58]], SKIND, 1.2);
  if (cry > .3) {   // squeezed shut eyes, creased brows, the wide square crying mouth with the tongue, tears
    out += line([[-30, -72], [-20, -66], [-8, -70]], INK, 2.4) + line([[8, -70], [20, -66], [32, -72]], INK, 2.4);
    out += line([[-30, -80], [-18, -86], [-6, -82]], SKIND, 1.6) + line([[6, -82], [18, -86], [30, -80]], SKIND, 1.6) + line([[-6, -92], [0, -86], [6, -92]], SKIND, 1.4);
    out += line([[-34, -62], [-28, -56]], SKIND, 1.2) + line([[34, -62], [28, -56]], SKIND, 1.2);
    out += '<path d="M-4 -60 q4 6 8 0" stroke="' + SKINDD + '" stroke-width="2" fill="#e8a68c"/>';
    var mo = 12 + 4 * Math.abs(b);
    out += '<path d="M-18 -42 Q0 ' + f(-52) + ' 18 -42 Q14 ' + f(-42 + mo * 1.4) + ' 0 ' + f(-40 + mo * 1.6) + ' Q-14 ' + f(-42 + mo * 1.4) + ' -18 -42 Z" fill="#7a2b2b" stroke="' + INK + '" stroke-width="2"/>' +
           '<path d="M-10 ' + f(-36 + mo) + ' Q0 ' + f(-42 + mo) + ' 10 ' + f(-36 + mo) + ' Q0 ' + f(-30 + mo * 1.3) + ' -10 ' + f(-36 + mo) + ' Z" fill="#d86a6a"/>';
    out += line([[-24, -42], [-28, -34]], SKIND, 1.4) + line([[24, -42], [28, -34]], SKIND, 1.4);
    out += drop(-36, -50 + (now() * 30 % 20), 3.4) + drop(36, -50 + ((now() * 30 + 10) % 20), 3.4);
  } else {
    out += line([[-28, -70], [-18, -66], [-8, -70]], INK, 2.2) + line([[8, -70], [18, -66], [28, -70]], INK, 2.2) + '<path d="M-4 -58 q4 5 8 0" stroke="' + SKINDD + '" stroke-width="1.8" fill="none"/><path d="M-8 -44 q8 5 16 0" stroke="#b55" stroke-width="2.2" fill="none"/>';
  }
  return place(x, y, s, out); }

/* a chip/label in the review style */
function chip(x, y, txt, col, sz) { sz = sz || 22; var w = txt.length * sz * .62 + 30; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + (col || INK) + '" stroke="' + INK + '" stroke-width="1.6"/><text x="' + f(x) + '" y="' + f(y + sz * .28) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function lab(px, py, lx, ly, txt, col) { var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2;
  return '<path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
  '<rect x="' + (lx - w / 2) + '" y="' + (ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || "#2a2016") + '"/><text x="' + lx + '" y="' + (ly + 7) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function measure(x0, x1, y, txt, col) { col = col || ORANGE; return '<path d="M' + f(x0) + ' ' + f(y) + ' H' + f(x1) + '" stroke="' + col + '" stroke-width="2.4"/><path d="M' + f(x0) + ' ' + f(y - 10) + ' v20 M' + f(x1) + ' ' + f(y - 10) + ' v20" stroke="' + col + '" stroke-width="2.4"/>' +
  '<path d="M' + f(x0 + 10) + ' ' + f(y - 6) + ' L' + f(x0) + ' ' + f(y) + ' L' + f(x0 + 10) + ' ' + f(y + 6) + ' M' + f(x1 - 10) + ' ' + f(y - 6) + ' L' + f(x1) + ' ' + f(y) + ' L' + f(x1 - 10) + ' ' + f(y + 6) + '" stroke="' + col + '" stroke-width="2.4" fill="none"/>' + (txt ? T((x0 + x1) / 2, y - 12, txt, 22, col) : ''); }

/* ───────────── the larynx in a front (coronal) cut, after img/larynx.jpg: epiglottis, thyroid and cricoid cartilage,
   false and true vocal folds with the ventricle between them, the trachea's rings. o.thick 0..1: the true folds swell ───────────── */
function larynx(x, y, s, o) { o = o || {}; var th = o.thick || 0, out = "", vib = alive(2, 1.5, 22) * (o.vib || 0);
  var mucosa = [[-60, -250], [60, -250], [86, -150], [96, -40], [80, 60], [60, 120], [58, 260], [-58, 260], [-60, 120], [-80, 60], [-96, -40], [-86, -150]];
  // thyroid cartilage (the shield) on both sides, cricoid ring under it, hyoid above
  [-1, 1].forEach(function (sd) { var X = function (p) { return [p[0] * sd, p[1]]; };
    out += solid([[56, -200], [150, -214], [166, -120], [146, -10], [110, 52], [70, 50], [80, -60]].map(X), CART, 2.2) + line([[90, -180], [140, -150]].map(X), CARTD, 1.4);
    out += solid([[50, 60], [100, 56], [108, 126], [80, 156], [50, 150]].map(X), CART, 2);
    out += solid([[110, -230], [170, -246], [176, -222], [118, -206]].map(X), BONE, 1.8);
    out += hatchBand([[160, -180], [158, -100], [140, 0]].map(X), 14, .5); });
  out += solid(mucosa, "#e9a5a0", 2.4);
  // the airway: a pale channel; the ventricle pockets between the false and true folds
  var air = [[-30, -240], [30, -240], [44, -150], [36, -80], [56, -56], [26 - th * 8, -16], [8 - th * 6 + vib, 10], [40, 40], [40, 260], [-40, 260], [-40, 40], [-8 + th * 6 - vib, 10], [-26 + th * 8, -16], [-56, -56], [-36, -80], [-44, -150]];
  out += solid(air, "#f8e3dc", 2, 'ppin');
  // false folds (pink, soft) and true folds (pearly white over the vocalis muscle), thicker when o.thick
  [-1, 1].forEach(function (sd) { var X = function (p) { return [p[0] * sd, p[1]]; };
    out += solid([[88, -96], [40, -82], [34, -64], [56, -52], [90, -60]].map(X), "#de8f8a", 2);
    var tf = [[92, -36], [30 + th * 4, -20], [6 + th * 2 + vib * sd, 8], [30, 22 + th * 6], [92, 18]].map(X);
    out += solid(tf, MUS, 2.2) + solid([[52, -28], [26 + th * 4, -18], [8 + th * 2 + vib * sd, 8], [26, 16 + th * 4], [52, 14]].map(X), "#f6ece8", 1.6);
    for (var i = 0; i < 5; i++) out += line([[88 - i * 6, -28 + i * 2], [60, -18 + i * 7]].map(X), MUSD, 1.2, ' opacity=".7"');
    out += soft(72 * sd, -70, 10, 8, "#8a3a35", .5); });
  // the epiglottis leaf at the top, the trachea's C-rings at the bottom
  out += solid([[-30, -320], [0, -336], [30, -320], [26, -250], [0, -236], [-26, -250]], "#f4d68a", 2) + line([[0, -326], [0, -246]], "#d3b25c", 1.6);
  for (var r = 0; r < 4; r++) { var ry = 170 + r * 26; out += '<path d="M-58 ' + ry + ' Q0 ' + (ry - 10) + ' 58 ' + ry + ' L58 ' + (ry + 14) + ' Q0 ' + (ry + 4) + ' -58 ' + (ry + 14) + ' Z" fill="' + CART + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  return place(x, y, s, out); }
/* the vocal folds seen from above (laryngoscope view): two pearly bands in a V; o.thick swells them, o.open 0..1 */
function foldsTop(x, y, s, o) { o = o || {}; var th = o.thick || 0, op = o.open == null ? .25 : o.open, out = "", v = alive(4, 2, 30) * (o.vib || 0);
  out += circ(0, 0, 130, "#c7726b", 2.6) + '<circle r="130" fill="url(#ppin)"/>';
  out += solid([[-120, -40], [0, -126], [120, -40], [110, 60], [0, 118], [-110, 60]], "#d98a83", 1.6);
  // arytenoids at the back (bottom), the glottis (dark gap) between the folds
  var gap = 6 + op * 34 + v;
  out += '<path d="M0 -92 L' + f(gap) + ' 84 L' + f(-gap) + ' 84 Z" fill="#3a1414"/>';
  [-1, 1].forEach(function (sd) { var w = 14 + th * 12;
    var p = [[0, -92], [sd * (gap + w), 86], [sd * (gap + w * .2), 92], [sd * (gap * .5), 30], [sd * 2, -84]];
    out += solid(p, "#f7efe9", 2) + line([[sd * (3 + w * .3), -60], [sd * (gap + w * .5), 70]], "#d9b9b0", 1.4) + line([[sd * 4, -70], [sd * (gap * .7), 60]], "#fff", 2, ' opacity=".7"');
    out += solid([[sd * (gap + w + 6), 84], [sd * (gap + w + 30), 96], [sd * (gap + w + 22), 118], [sd * (gap + 6), 110]], "#e5a39b", 1.6); });
  out += '<path d="M-20 -100 Q0 -120 20 -100" stroke="#e7b0a8" stroke-width="10" fill="none"/>';
  return place(x, y, s, out); }
/* a sound wave strip; f = cycles, a = amplitude */
function wave(x0, y, w, cyc, a, col, ph) { var p = [], n = 120; for (var i = 0; i <= n; i++) { var u = i / n; p.push([x0 + u * w, y + Math.sin(u * cyc * Math.PI * 2 + (ph || 0)) * a]); }
  return '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + '" stroke="' + col + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>'; }

/* ───────────── a cut through the scalp: epidermis, dermis, fat; follicles with their bulbs and hairs.
   o.shed 0..1: the resting (telogen) club hairs rise and fall out together ───────────── */
function scalp(x, y, s, o) { o = o || {}; var sh = o.shed || 0, out = "", W = 560, t = now();
  out += '<rect x="' + (-W / 2) + '" y="0" width="' + W + '" height="40" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>';   // epidermis
  out += '<rect x="' + (-W / 2) + '" y="40" width="' + W + '" height="170" fill="#f2cdb8" stroke="' + INK + '" stroke-width="1.6"/>';   // dermis
  out += '<rect x="' + (-W / 2) + '" y="210" width="' + W + '" height="110" fill="' + FAT + '" stroke="' + INK + '" stroke-width="1.6"/>';  // fat
  for (var i = 0; i < 26; i++) out += circ(-W / 2 + 12 + (i % 13) * 43 + (i > 12 ? 20 : 0), 238 + (i > 12 ? 50 : 0) + rnd(i) * 10, 16 + rnd(i + 3) * 6, "#f6e3a4", 1.2);
  for (var j = 0; j < 40; j++) out += line([[-W / 2 + rnd(j) * W, 60 + rnd(j + 1) * 130], [-W / 2 + rnd(j) * W + 26, 66 + rnd(j + 1) * 130]], "#e0ab95", 1.4);  // collagen
  out += '<rect x="' + (-W / 2) + '" y="0" width="' + W + '" height="320" fill="url(#ppv)" opacity=".5"/>';
  out += '<rect x="' + (-W / 2) + '" y="0" width="' + W + '" height="12" fill="#e7b49a"/>';
  var fol = [-220, -150, -80, -10, 60, 130, 200];
  fol.forEach(function (fx, k) { var rest = k % 3 === 1 || k === 5, deep = rest ? 110 : 230;   // resting follicles are short, growing ones deep
    var up = rest ? sh * 150 : 0, fall = rest ? clamp(sh * 1.6 - .6) : 0;
    out += '<path d="M' + (fx - 14) + ' 6 L' + (fx - 16) + ' ' + deep + ' Q' + fx + ' ' + (deep + 26) + ' ' + (fx + 16) + ' ' + deep + ' L' + (fx + 14) + ' 6" fill="#f6dccb" stroke="' + INK + '" stroke-width="1.6"/>';
    out += soft(fx + 22, 70, 10, 8, "#f3e6b6", .9);   // sebaceous gland
    out += ell(fx + 20, 70, 10, 9, "#f7eac0", 1.2);
    out += line([[fx + 18, 120], [fx + 50, 60]], MUS, 3);  // arrector pili
    if (!rest) {   // anagen: the bulb (dark, cupping the papilla) and a long pigmented hair
      out += ell(fx, deep, 16, 18, "#6e4a33", 1.6) + ell(fx, deep + 6, 7, 8, "#e79c8c", 1.2);
      var hl = 180 + rnd(k) * 40, hp = [[fx, deep], [fx, 0]]; for (var q = 1; q <= 6; q++) hp.push([fx + Math.sin(q * 1.3 + k) * 10 + alive(k + q, 2, 1.2), -q * hl / 6]);
      out += line(hp, INK, 9.5) + line(hp, "#4a2f1f", 7) + line(hp.slice(2), "#8a6248", 1.6, ' opacity=".7"');
    } else {       // telogen: a club hair with a white bulb, pushed up and out
      var bot = deep - 20 - up, sd2 = k % 2 ? 1 : -1, dx = fall * 46 * sd2, rot = fall * 16 * sd2, cp = [[fx, bot]]; for (var q = 1; q <= 5; q++) cp.push([fx + Math.sin(q * 1.1 + k) * 9 + sd2 * q * 3, bot - q * 34]);
      out += G('translate(' + f(dx) + ' ' + f(-fall * 40) + ') rotate(' + f(rot) + ' ' + fx + ' ' + f(bot) + ')', line(cp, INK, 8.5) + line(cp, "#4a2f1f", 6) + ell(fx, bot + 6, 7, 9, "#fbf6ea", 1.6));
      out += ell(fx, deep + 10, 8, 6, "#e79c8c", 1.2);  // the papilla waiting below
    }
  });
  out += hatchBand([[-W / 2, 316], [W / 2, 316]], 10, .4);
  return place(x, y, s, out); }
/* a paddle hairbrush with a clump of shed hair caught in the bristles */
function brush(x, y, s, o) { o = o || {}; var out = "", n = o.hair == null ? 1 : o.hair;
  var head = [[-150, -70], [-60, -96], [40, -90], [104, -50], [110, 10], [60, 60], [-40, 76], [-130, 56], [-168, 0]];
  out += castShadow(40, 110, 260, 14);
  out += solid([[90, -30], [330, -8], [340, 14], [92, 30]], "url(#ppmet)", 2.2) + line([[110, -18], [320, 0]], "#fff", 3, ' opacity=".6"');
  out += solid(head, "#2c2c33", 2.6) + solid([[-130, -54], [-56, -76], [30, -72], [84, -40], [88, 6], [48, 42], [-36, 56], [-116, 40], [-146, -2]], "#4b4b55", 1.8);
  for (var i = 0; i < 70; i++) { var bx = -130 + (i % 10) * 22 + (Math.floor(i / 10) % 2) * 11, by = -60 + Math.floor(i / 10) * 16; if (bx > 80 - Math.abs(by) * .3) continue; out += circ(bx, by, 3, "#1a1a1f", 1) + circ(bx - 1, by - 1, 1, "#9a9aa8", 0); }
  for (var h = 0; h < 220 * n; h++) { var a0 = rnd(h) * 6.28, r0 = 20 + rnd(h + 7) * 80, cx = -40 + Math.cos(a0) * r0 * .9, cy = -6 + Math.sin(a0) * r0 * .5;
    out += '<path d="M' + f(cx) + ' ' + f(cy) + ' c' + f(60 + rnd(h + 1) * 90) + ' ' + f(-50 + rnd(h + 2) * 50) + ' ' + f(-40 + rnd(h + 6) * 120) + ' ' + f(30 + rnd(h + 8) * 90) + ' ' + f(rnd(h + 3) * 200 - 60) + ' ' + f(40 + rnd(h + 4) * 170) + '" stroke="' + ["#4a2f1f", "#6b4630", "#3a2418"][h % 3] + '" stroke-width="' + f(.9 + rnd(h + 5) * .8) + '" fill="none" opacity=".85"/>'; }
  return place(x, y, s, out); }

/* ───────────── the torso from the front (navel area), traced from img/diastasis2.jpg: under-bust to hips.
   o.top: crop-top colour; o.line 0..1 linea nigra; o.zip 0..1 zipper; o.striae 0..1; o.abs 0..1 show the rectus muscles; o.gap 0..1 diastasis ───────────── */
function torsoPts(b) { b = b || 0; var R = [[0, -230], [96, -228], [104, -160], [98, -100], [108, -30], [124 + b * 10, 40], [128 + b * 8, 110], [134, 170], [150, 230]];
  return R.concat(R.slice(1, -1).reverse().map(function (p) { return [-p[0], p[1]]; }).concat([[-150, 230]])).slice(0); }
function torso(x, y, s, o) { o = o || {}; var out = "", br = alive(6, 3, 1.4), b = (o.belly == null ? .6 : o.belly);
  var R = [[96, -230], [104, -160], [98, -100], [110 + b * 4, -30], [126 + b * 12, 40], [130 + b * 10, 110], [134, 170], [148, 232]];
  var P = R.concat(R.slice().reverse().map(function (p) { return [-p[0], p[1]]; }));
  P = P.map(function (p) { return [p[0] * (1 + br * .004), p[1]]; });
  out += shape(P, SKIN, 0) + '<path d="' + CR(P, true) + '" fill="url(#ppskinV)" opacity=".7"/>';
  var inner = soft(0, 50, 90, 110, "#fff", .25) + soft(110, 60, 26, 150, SKINDD, .5) + soft(-112, 40, 16, 140, SKINDD, .25) + soft(0, 180, 130, 22, SKINDD, .35);
  if (o.abs) {   // the two rectus abdominis columns with their tendinous intersections, the linea alba between, obliques at the sides
    var g = (o.gap || 0) * 34, A = o.abs;
    [-1, 1].forEach(function (sd) { var X = function (p) { return [p[0] * sd, p[1]]; };
      inner += G('', solid([[100, -180], [120, 0], [110, 150], [70, 220], [60, 60]].map(X), "#d58a7c", 1.4), A * .8);
      var segs = [[-200, -130], [-122, -46], [-38, 50], [58, 170]];
      segs.forEach(function (q, i) { var w0 = 54 - (i === 3 ? 10 : 0), pts = [[8 + g, q[0] + 4], [8 + g + w0, q[0]], [8 + g + w0 + 4, q[1] - 6], [8 + g + (i === 3 ? 18 : 0), q[1]]].map(X);
        inner += G('', solid(pts, MUS, 1.8) + (function () { var l = ""; for (var k = 0; k < 6; k++) l += line([[sd * (14 + g + k * 8), q[0] + 8], [sd * (14 + g + k * 8 + 2), q[1] - 8]], MUSD, 1.2, ' opacity=".7"'); return l; })(), A); }); });
    inner += G('', '<rect x="' + f(-8 - g) + '" y="-200" width="' + f(16 + 2 * g) + '" height="370" fill="#f6efe6" stroke="' + INK + '" stroke-width="1.2"/>' + (g > 4 ? soft(0, 20, g, 120, "#c79a86", .5) : ''), A);
  }
  if (o.striae) for (var i = 0; i < 16; i++) { var sx = (i % 2 ? 1 : -1) * (60 + rnd(i) * 56), sy = 20 + rnd(i + 4) * 150, ln = 30 + rnd(i + 8) * 40, an = (i % 2 ? 1 : -1) * (.5 + rnd(i + 2) * .4);
    inner += '<path d="M' + f(sx) + ' ' + f(sy) + ' q' + f(Math.cos(an) * ln * .4) + ' ' + f(ln * .5) + ' ' + f(Math.cos(an) * ln * .2) + ' ' + f(ln) + '" stroke="#b8706c" stroke-width="' + f(5 + rnd(i) * 4) + '" fill="none" stroke-linecap="round" opacity="' + f(o.striae * .75) + '"/>' +
      '<path d="M' + f(sx + 1) + ' ' + f(sy + 3) + ' q' + f(Math.cos(an) * ln * .4) + ' ' + f(ln * .5) + ' ' + f(Math.cos(an) * ln * .2) + ' ' + f(ln - 4) + '" stroke="#f3d3cd" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="' + f(o.striae) + '"/>'; }
  if (o.line) inner += '<path d="M0 -200 Q2 -80 0 40 Q-2 130 0 200" stroke="#7a5038" stroke-width="' + f(5 + o.line * 2) + '" fill="none" stroke-linecap="round" opacity="' + f(o.line * .75) + '" filter="url(#ppxray)"/>';
  out += clipTo(P, inner);
  // the navel: a soft dimple with its shadow
  out += ell(0, 40, 9, 13, "#c98e74", 1.6) + '<path d="M-6 34 q6 -6 12 0" stroke="' + SKINDD + '" stroke-width="2" fill="none"/>' + soft(4, 46, 6, 8, "#6b3d2a", .5);
  if (o.zip) {   // the joke: a zipper down the dark line
    var zl = o.zip * 360; out += '<rect x="-7" y="-200" width="14" height="' + f(zl) + '" fill="#c8a24a" stroke="' + INK + '" stroke-width="1.2"/>';
    for (var z = 0; z < zl / 9; z++) out += '<rect x="' + (z % 2 ? -9 : 1) + '" y="' + f(-198 + z * 9) + '" width="8" height="6" rx="1.5" fill="#e8c86a" stroke="#7a5a1a" stroke-width=".8"/>';
    out += solid([[-12, -200 + zl], [12, -200 + zl], [10, -170 + zl], [-10, -170 + zl]], "url(#ppmet)", 1.6) + solid([[-6, -170 + zl], [6, -170 + zl], [8, -132 + zl], [0, -124 + zl], [-8, -132 + zl]], "url(#ppmet)", 1.4) + circ(0, -136 + zl, 3, "#fff", 1);
  }
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // a crop top rolled up at the top, high-waist trousers at the bottom
  var topC = o.top || "#cbb3d6";
  out += solid([[-104, -300], [104, -300], [100, -196], [60, -186], [0, -182], [-60, -186], [-100, -196]], topC, 2.2) + line([[-98, -204], [0, -192], [98, -204]], "#a58fb4", 3) + line([[-60, -260], [-40, -200]], "#a58fb4", 2) + line([[40, -270], [62, -202]], "#a58fb4", 2);
  out += solid([[-150, 210], [0, 220], [150, 210], [160, 330], [-160, 330]], o.pants || "#5a6b80", 2.2) + line([[-148, 228], [0, 238], [148, 228]], "#435266", 3) + line([[0, 238], [0, 330]], "#435266", 2);
  return place(x, y, s, out); }

/* skin in section for stretch marks: epidermis over the dermis's collagen net; o.tear 0..1 the net stretches and tears */
function skinCut(x, y, s, o) { o = o || {}; var tr = o.tear || 0, out = "", W = 520, pull = tr * 40;
  out += '<rect x="' + (-W / 2) + '" y="-20" width="' + W + '" height="26" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M' + (-W / 2) + ' 6 Q-40 ' + f(6 + tr * 26) + ' 0 ' + f(6 + tr * 34) + ' Q40 ' + f(6 + tr * 26) + ' ' + (W / 2) + ' 6 V230 H' + (-W / 2) + ' Z" fill="#f2cdb8" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 0; i < 60; i++) { var cx = -W / 2 + 10 + rnd(i) * (W - 20), cy = 30 + rnd(i + 3) * 180, near = Math.abs(cx) < 40 + tr * 30, a = rnd(i + 5) * 3.14, l = 22 + rnd(i + 7) * 18;
    if (near && tr > .4) { // torn fibre ends curled back
      out += line([[cx, cy], [cx + (cx < 0 ? -1 : 1) * 10, cy + 6], [cx + (cx < 0 ? -1 : 1) * 14, cy + 1]], "#c6837a", 2.4); continue; }
    var dx = Math.cos(a) * l * (1 + tr * .6 * (Math.abs(cx) < 140 ? 1 : 0)), dy = Math.sin(a) * l * (1 - tr * .4);
    out += line([[cx - dx / 2, cy - dy / 2], [cx, cy + 3], [cx + dx / 2, cy + dy / 2]], "#d99a8a", 3) + line([[cx - dx / 2, cy - dy / 2 - 1], [cx + dx / 2, cy + dy / 2 - 1]], "#f6d3c6", 1, ' opacity=".8"'); }
  if (tr > .2) out += soft(0, 60, 30 + tr * 20, 40, "#b8706c", tr * .6) + '<path d="M-30 -10 Q0 ' + f(4 + tr * 10) + ' 30 -10" stroke="#b8706c" stroke-width="' + f(4 + tr * 6) + '" fill="none" opacity="' + f(tr) + '"/>';
  out += '<rect x="' + (-W / 2) + '" y="-20" width="' + W + '" height="250" fill="url(#ppv)" opacity=".45"/>';
  if (tr > 0) out += '<path d="M' + f(-W / 2 + 20) + ' 120 h-' + f(10 + pull) + ' m' + f(10 + pull) + ' 0 l-12 -8 m12 8 l-12 8 M' + f(W / 2 - 20) + ' 120 h' + f(10 + pull) + ' m-' + f(10 + pull) + ' 0 l12 -8 m-12 8 l12 8" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>';
  return place(x, y, s, out); }

/* ───────────── the uterus (front view, from img/repro.jpg and the obstetric size charts): fundus, body, cervix, tubes with
   fimbriae, ovaries, the thick muscle wall cut open. o.size 1 = full term (about a watermelon), 0 = six weeks after (a pear) ───────────── */
function uterus(x, y, s, o) { o = o || {}; var k = o.size == null ? 1 : o.size, out = "", sc = lerp(.32, 1, k), br = alive(7, .01, 2);
  var U = [[0, -200], [70, -192], [118, -150], [134, -80], [124, 0], [96, 70], [48, 120], [30, 170], [-30, 170], [-48, 120], [-96, 70], [-124, 0], [-134, -80], [-118, -150], [-70, -192]];
  var I = [[0, -164], [54, -156], [92, -120], [100, -66], [86, -6], [56, 50], [12, 100], [-12, 100], [-56, 50], [-86, -6], [-100, -66], [-92, -120], [-54, -156]];
  var g = "";
  [-1, 1].forEach(function (sd) { var X = function (p) { return [p[0] * sd, p[1]]; };   // tubes, fimbriae, ovaries, round ligament
    g += line([[110, -150], [170, -176], [230, -160], [262, -120]].map(X), "#e7a0a0", 14) + line([[110, -150], [170, -176], [230, -160], [262, -120]].map(X), INK, 1.4, ' opacity=".6"');
    for (var i = 0; i < 6; i++) g += line([[262, -120], [272 + i * 3, -106 + i * 6]].map(X), "#e08b8b", 4);
    g += G('', solid([[200, -110], [236, -104], [246, -80], [222, -66], [194, -80]].map(X), "#f1cfa9", 1.8) + circ(220 * sd, -88, 5, "#e9b98a", 1), 1);
  });
  g += solid(U, "#d87c76", 2.6);
  for (var m = 0; m < 22; m++) { var a = m / 22 * Math.PI * 2; g += line([[Math.cos(a) * 112, -60 + Math.sin(a) * 120], [Math.cos(a) * 96, -60 + Math.sin(a) * 104]], "#b65a55", 1.6, ' opacity=".7"'); }
  g += solid(I, "#f2b9b0", 2, 'ppin') + soft(-30, -110, 40, 26, "#fff", .4);
  g += solid([[-30, 110], [30, 110], [34, 172], [-34, 172]], "#cf726c", 2) + line([[0, 120], [0, 168]], "#7a2b2b", 3);
  g += hatchBand([[120, -110], [128, -20], [92, 70]], 20, .5);
  out += castShadow(0, 210, 160, 14, .6);
  out += G('scale(' + f(sc * (1 + br)) + ')', g);
  return place(x, y, s, out); }
/* a watermelon (striped rind, a cut showing red flesh and seeds) and a pear, both from photos */
function watermelon(x, y, s, o) { o = o || {}; var out = castShadow(0, 120, 170, 14);
  var P = [[0, -118], [96, -100], [156, -40], [164, 30], [120, 96], [0, 122], [-120, 96], [-164, 30], [-156, -40], [-96, -100]];
  out += solid(P, "#4f8a3a", 2.6) + clipTo(P, (function () { var g = ""; for (var i = -6; i <= 6; i++) g += '<path d="M' + (i * 26) + ' -130 q' + (14 + i * 3) + ' 60 ' + (i * 4) + ' 130 q' + (-10 - i * 3) + ' 60 ' + (i * 18) + ' 130" stroke="#245a1e" stroke-width="13" fill="none" opacity=".85"/>'; return g; })()) + vol(P);
  out += '<path d="M-60 -96 q-6 -14 4 -24" stroke="#6b4a2a" stroke-width="5" fill="none"/>';
  return place(x, y, s, out); }
function pear(x, y, s, o) { o = o || {}; var out = castShadow(0, 96, 60, 8);
  var P = [[0, -86], [18, -80], [24, -50], [44, -14], [62, 30], [56, 70], [26, 92], [-26, 92], [-56, 70], [-62, 30], [-44, -14], [-24, -50], [-18, -80]];
  out += solid(P, "#b9c44a", 2.4) + clipTo(P, soft(30, 50, 30, 30, "#d79a3a", .5) + (function () { var g = ""; for (var i = 0; i < 30; i++) g += '<circle cx="' + f(-50 + rnd(i) * 100) + '" cy="' + f(-60 + rnd(i + 3) * 150) + '" r="1.3" fill="#7a7a2a" opacity=".6"/>'; return g; })()) +
    '<path d="M2 -86 q4 -20 14 -28" stroke="#6b4a2a" stroke-width="5" fill="none" stroke-linecap="round"/>' + solid([[14, -112], [40, -126], [56, -114], [30, -104]], "#6c9a3a", 1.6) + line([[18, -110], [50, -116]], "#4a7a2a", 1.2);
  return place(x, y, s, out); }

/* ───────────── the female pelvis in a side (sagittal) cut, from img/repro.jpg and img/pelvicfloor.jpg: pubic bone, bladder,
   urethra, uterus, rectum, sacrum and the pelvic-floor sling. o.press 0..1: a sneeze pushes down; o.leak 0..1 ───────────── */
function pelvisCut(x, y, s, o) { o = o || {}; var pr = o.press || 0, lk = o.leak || 0, out = "", d = pr * 22;
  var body = [[-230, -260], [170, -260], [200, -120], [210, 40], [180, 160], [100, 240], [-40, 250], [-160, 210], [-220, 120], [-240, -40]];
  out += solid(body, "#f3d2bd", 2.4) + clipTo(body, soft(-120, -100, 120, 120, "#fff", .25) + hatchBand([[190, -200], [200, 40], [160, 180]], 30, .5));
  // sacrum + coccyx at the back (right), pubic bone in front (left)
  out += solid([[130, -240], [170, -200], [176, -110], [160, -20], [132, 50], [112, 80], [104, 40], [118, -40], [120, -150]], BONE, 2) + (function () { var g = ""; for (var i = 0; i < 5; i++) g += line([[124 + i * 2, -200 + i * 46], [166 - i * 4, -196 + i * 46]], BONED, 1.6); return g; })();
  out += solid([[-190, 40], [-150, 20], [-128, 60], [-150, 110], [-190, 100]], BONE, 2);
  // the pelvic floor: a muscular sling from the pubic bone to the coccyx, sagging when pressed
  var fl = [[-150, 110], [-90, 150 + d], [-10, 172 + d * 1.3], [70, 150 + d], [112, 84]];
  out += line(fl, MUSD, 26) + line(fl, MUS, 20) + (function () { var g = ""; for (var i = 0; i < 9; i++) { var u = i / 8, p = [lerp(-140, 104, u), 0]; p[1] = 120 + Math.sin(u * Math.PI) * (50 + d * 1.3); g += line([[p[0] - 6, p[1] - 8], [p[0] + 6, p[1] + 8]], "#8e3a32", 1.4); } return g; })();
  // rectum (right), uterus (middle, tilted forward), bladder (left, in front)
  out += solid([[60, -60], [100, -40], [106, 40], [86, 140 + d], [64, 150 + d], [56, 60], [50, -10]], "#c98a6a", 2) + line([[78, -30], [80, 120]], "#a76a4a", 1.6);
  out += solid([[-60, -150], [10, -190], [50, -150], [40, -70], [0, -30], [-30, -10], [-56, -40], [-70, -100]], "#d87c76", 2.2) + solid([[-40, -130], [10, -160], [30, -130], [20, -76], [-10, -50], [-40, -70]], "#f2b9b0", 1.6, 'ppin') + solid([[-34, -16], [-6, -30], [4, 20], [-20, 30]], "#cf726c", 1.8);
  var bl = [[-150, -40], [-100, -70 + d * .5], [-50, -40 + d * .5], [-40, 20 + d], [-80, 70 + d], [-130, 70 + d], [-160, 30]];
  out += solid(bl, "#f1d36e", 2.2) + soft(-110, -10, 30, 20, "#fff", .5);
  // urethra down to the floor, a drop escaping when the floor gives
  out += line([[-110, 70 + d], [-118, 110 + d], [-122, 150 + d * 1.2]], "#e7a0a0", 8) + line([[-110, 70 + d], [-118, 110 + d], [-122, 150 + d * 1.2]], INK, 1.4, ' opacity=".6"');
  if (lk > 0) out += drop(-124, 176 + d + lk * 40, 9 * lk, "#f4dd84");
  if (pr > 0) for (var a = 0; a < 3; a++) { var ax = -60 + a * 60, ay = -230 + pr * 30; out += '<path d="M' + ax + ' ' + f(ay) + ' v46 l-12 -12 m12 12 l12 -12" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(pr) + '"/>'; }
  return place(x, y, s, out); }

/* ───────────── the brain in profile, traced from img/brain-real.jpg (refs/trace/brain.json): gyri and sulci, the lateral
   sulcus, cerebellum with its folia, brainstem. o.glow 0..1 lights the areas that read the baby (prefrontal + amygdala) ───────────── */
var BRAINPTS = [[182, 42], [163, 46], [145, 50], [126, 54], [108, 61], [92, 70], [79, 84], [66, 95], [52, 109], [40, 122], [42, 140], [44, 160], [55, 175], [71, 184], [90, 184], [102, 196], [119, 204], [138, 204], [158, 203], [177, 201], [210, 220], [238, 218], [262, 201], [277, 189], [286, 173], [295, 157], [297, 138], [292, 119], [286, 102], [272, 88], [258, 75], [244, 63], [226, 57], [210, 47], [192, 42]];
function brain(x, y, s, o) { o = o || {}; var out = "", gl = o.glow || 0, t = now();
  var P = BRAINPTS.map(function (p) { return [(p[0] - 170) * 2.2, (p[1] - 130) * 2.2]; });
  var cb = [[120, 100], [180, 70], [250, 80], [272, 120], [240, 160], [170, 170], [118, 146]];   // cerebellum
  var stem = [[80, 120], [118, 120], [124, 200], [110, 260], [84, 262], [86, 190]];
  out += solid(stem, "#e6b5a6", 2) + solid(cb, "#d99a98", 2.2) + clipTo(cb, (function () { var g = ""; for (var i = 0; i < 9; i++) g += '<path d="M110 ' + (84 + i * 11) + ' Q190 ' + (64 + i * 12) + ' 280 ' + (90 + i * 9) + '" stroke="#b67372" stroke-width="1.6" fill="none"/>'; return g; })());
  out += shape(P, BRAIN, 0) + '<path d="' + CR(P, true) + '" fill="url(#ppv)"/>';
  var gy = "";   // gyri: wavy sulci over the whole surface, the central and lateral sulcus darker
  for (var r = 0; r < 14; r++) { var yy = -230 + r * 30, pts = []; for (var xx = -290; xx <= 290; xx += 18) pts.push([xx, yy + Math.sin(xx * .045 + r * 1.7) * 12 + Math.sin(xx * .11 + r) * 6]); gy += line(pts, BRAIND, 2.2, ' opacity=".8"'); }
  for (var c = 0; c < 16; c++) { var px = -260 + c * 34, py = -200 + rnd(c) * 300; gy += line([[px, py], [px + 10 + rnd(c + 2) * 10, py + 26], [px - 4, py + 50]], BRAIND, 2, ' opacity=".7"'); }
  gy += line([[-20, -250], [0, -160], [-14, -80], [10, 0]], "#9e5856", 3.4) + line([[-200, 60], [-120, 30], [-40, 40], [60, 20], [120, 40]], "#9e5856", 3.6);
  gy += soft(-120, -140, 120, 70, "#fff", .35) + hatchBand([[220, -60], [250, 40], [160, 120]], 26, .45);
  if (gl > 0) { var pu = .7 + .3 * Math.sin(t * 4); gy += '<ellipse cx="-210" cy="-60" rx="' + f(90 * pu) + '" ry="' + f(80 * pu) + '" fill="url(#ppglow)" opacity="' + f(gl) + '"/><ellipse cx="-40" cy="80" rx="' + f(56 * pu) + '" ry="' + f(46 * pu) + '" fill="url(#ppglow)" opacity="' + f(gl) + '"/>';
    for (var n = 0; n < 12; n++) { var a = n / 12 * 6.28 + t * .6; gy += line([[-210, -60], [-210 + Math.cos(a) * 80, -60 + Math.sin(a) * 60], [-40 + Math.cos(a + 1) * 30, 80 + Math.sin(a + 1) * 20]], "#ffcf5a", 1.8, ' opacity="' + f(gl * .8) + '"'); } }
  out += clipTo(P, gy);
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="' + CR(P, true) + '" fill="#000" filter="url(#ppsol)"/>';
  return place(x, y, s, out); }

/* ───────────── a phone (from a product photo: rounded slab, rim, side buttons, camera island) showing Settings with toggles ───────────── */
function phoneSettings(x, y, s, o) { o = o || {}; var k = o.on || 0, out = "";
  out += castShadow(10, 270, 140, 12);
  out += '<rect x="-132" y="-260" width="264" height="520" rx="40" fill="url(#ppglass)" stroke="' + INK + '" stroke-width="3"/><rect x="-132" y="-260" width="264" height="520" rx="40" fill="url(#ppv)"/>';
  out += '<rect x="-135" y="-160" width="5" height="44" rx="2" fill="#3a3f4a"/><rect x="130" y="-180" width="5" height="76" rx="2" fill="#3a3f4a"/>';
  out += '<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#f2f2f5"/><rect x="-34" y="-236" width="68" height="18" rx="9" fill="#151820"/>';
  out += T(96, -176, "الإعدادات", 26, INK, 800, "end");
  var rows = [["وضع الطيران", "✈", 1], ["الواي فاي", "", 0], ["الرغبة", "♥", 2], ["الصوت", "", 0]];
  rows.forEach(function (r, i) { var ry = -128 + i * 72, on = r[2] === 1 ? k : r[2] === 2 ? 1 - k : (i === 1 ? 1 : 1);
    out += '<rect x="-104" y="' + ry + '" width="208" height="58" rx="12" fill="#fff" stroke="#d8d8de" stroke-width="1.4"/>';
    out += T(86, ry + 37, r[0], 20, INK, 700, "end");
    if (r[1]) out += '<circle cx="54" cy="' + (ry + 29) + '" r="0"/>';
    var tx = -86, col = r[2] === 1 ? (on > .5 ? "#f39c2a" : "#c9c9d0") : (on > .5 ? "#34c759" : "#c9c9d0");
    out += '<rect x="' + tx + '" y="' + (ry + 15) + '" width="52" height="28" rx="14" fill="' + col + '"/><circle cx="' + f(tx + 14 + on * 24) + '" cy="' + (ry + 29) + '" r="12" fill="#fff" stroke="#bbb" stroke-width="1"/>';
    if (r[2] === 1 && k > .5) out += '<path d="M' + (-96) + ' ' + (-206) + ' l26 -4 l6 -10 l4 0 l-2 11 l12 -2 l3 -4 l3 0 l-1 6 l1 6 l-3 0 l-3 -4 l-12 -2 l2 11 l-4 0 l-6 -10 z" fill="#f39c2a" stroke="' + INK + '" stroke-width="1"/>';
    if (false) out += '<path d="M' + (tx + 64) + ' ' + (ry + 30) + ' l26 -4 l6 -10 l4 0 l-2 11 l12 -2 l3 -4 l3 0 l-1 6 l1 6 l-3 0 l-3 -4 l-12 -2 l2 11 l-4 0 l-6 -10 z" fill="#f39c2a" stroke="' + INK + '" stroke-width="1"/>';
    if (false) out += '<path d="M' + (tx + 80) + ' ' + (ry + 40) + ' c-14 -10 -18 -18 -10 -24 c5 -3 9 -1 10 3 c1 -4 5 -6 10 -3 c8 6 4 14 -10 24 z" fill="' + (k > .5 ? "#c9c9d0" : "#e0465a") + '" stroke="' + INK + '" stroke-width="1"/>';
  });
  return place(x, y, s, out); }

/* an airport departures board (split-flap rows) */
function board(x, y, s, o) { o = o || {}; var out = "", rows = o.rows || [];
  out += '<rect x="-250" y="-120" width="500" height="' + (60 + rows.length * 56) + '" rx="10" fill="#1c1f26" stroke="' + INK + '" stroke-width="3"/><rect x="-250" y="-120" width="500" height="' + (60 + rows.length * 56) + '" rx="10" fill="url(#ppv)" opacity=".5"/>';
  out += T(226, -80, o.title || "المغادرة ✈", 26, "#f7c948", 800, "end");
  rows.forEach(function (r, i) { var ry = -60 + i * 56; r.forEach(function (c, j) { var cx = [226, 40, -110][j], w = [170, 120, 120][j];
      out += '<rect x="' + (cx - w) + '" y="' + ry + '" width="' + w + '" height="44" rx="4" fill="#2c313b" stroke="#0e1014" stroke-width="1.4"/><path d="M' + (cx - w) + ' ' + (ry + 22) + ' h' + w + '" stroke="#0e1014" stroke-width="1.6"/>' + T(cx - w / 2, ry + 31, c.t, 20, c.c || "#f2f2f2", 800); }); });
  return place(x, y, s, out); }
/* a bouquet of roses in paper wrap, for the waiting husband */
function bouquet(x, y, s, rot) { var out = "";
  for (var i = 0; i < 7; i++) out += line([[0, 60], [-30 + i * 10, -20]], "#3f7a2e", 3);
  for (var r = 0; r < 7; r++) { var cx = -36 + (r % 4) * 24 + (r > 3 ? 12 : 0), cy = -40 - (r > 3 ? 22 : 0) + rnd(r) * 8; out += circ(cx, cy, 15, "#c8263a", 1.8) + '<path d="M' + (cx - 7) + ' ' + cy + ' q7 -9 14 0 q-7 8 -14 0 M' + (cx - 3) + ' ' + (cy - 4) + ' q4 5 6 0" stroke="#7a1020" stroke-width="1.4" fill="none"/>'; }
  for (var l = 0; l < 5; l++) out += solid([[-40 + l * 20, -14], [-54 + l * 22, -30], [-30 + l * 20, -24]], "#4f8a3a", 1.2);
  out += solid([[-50, -8], [50, -8], [20, 80], [-20, 80]], "#f4ead6", 2) + line([[-30, -6], [-4, 76]], "#d8c9a8", 1.6) + line([[30, -6], [6, 76]], "#d8c9a8", 1.6) + solid([[-18, 34], [18, 34], [16, 44], [-16, 44]], "#c8263a", 1.4);
  return place(x, y, s, out, rot); }

/* a wall calendar sheet: a month grid with a day count circled or crossed */
function calendar(x, y, s, o) { o = o || {}; var out = "";
  out += castShadow(6, 236, 200, 12);
  out += solid([[-190, -200], [190, -200], [190, 220], [-190, 220]], "#fbf7ee", 2.4) + '<rect x="-190" y="-200" width="380" height="70" fill="#bd552f" stroke="' + INK + '" stroke-width="2.4"/>' + T(0, -152, o.title || "", 32, "#fff");
  for (var r = 0; r < 2; r++) out += '<rect x="' + (-120 + r * 200) + '" y="-214" width="40" height="28" rx="6" fill="#9aa1a8" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 0; i < 42; i++) { var cx = -160 + (i % 7) * 53.3, cy = -110 + Math.floor(i / 7) * 52; out += '<rect x="' + f(cx - 2) + '" y="' + f(cy) + '" width="50" height="48" fill="none" stroke="#d8cdb6" stroke-width="1"/>' + (i < 40 ? T(cx + 38, cy + 18, String(i + 1), 13, "#6d6a64", 700) : '');
    if (i < (o.crossed || 0)) out += '<path d="M' + f(cx + 6) + ' ' + f(cy + 10) + ' l34 28 M' + f(cx + 40) + ' ' + f(cy + 10) + ' l-34 28" stroke="#bd552f" stroke-width="2.4" opacity=".75"/>'; }
  return place(x, y, s, out); }

/* fetal cells: small round cells with a nucleus, glowing (microchimerism) */
function cells(x, y, s, n, seed) { var out = "", t = now();
  for (var i = 0; i < n; i++) { var a = rnd(i + seed) * 6.28, r = rnd(i + seed + 9) * 70, cx = Math.cos(a) * r + alive(i, 3, 1), cy = Math.sin(a) * r * .8 + alive(i + 3, 3, 1.2);
    out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="16" fill="url(#ppglowB)"/>' + circ(cx, cy, 7, "#d8ecfb", 1.4) + circ(cx + 1, cy, 3, "#4a6f8a", 0); }
  return place(x, y, s, out); }

/* a bra front view for «one can end up bigger»: two cups of different size, straps, the centre gore, lace edge */
function bra(x, y, s, o) { o = o || {}; var big = o.big || 0, out = "", col = o.col || "#e9cdbd", colD = "#c9a691";
  [-1, 1].forEach(function (sd) { var sc = sd > 0 ? 1 + big * .22 : 1, X = function (p) { return [sd * (16 + p[0] * sc), p[1] * sc]; };
    var cup = [[0, 20], [10, -40], [60, -80], [110, -66], [128, -10], [112, 50], [60, 76], [10, 64]].map(X);
    out += solid(cup, col, 2.2) + line([[14, -30], [60, -60], [112, -40]].map(X), "#fff", 3, ' opacity=".7"') + line([[10, 56], [60, 70], [110, 46]].map(X), colD, 3) + line([[60, -80], [64, 70]].map(X), colD, 1.4, ' stroke-dasharray="3 4"');
    for (var l = 0; l < 7; l++) { var p = [[14 + l * 16, -38 - Math.sin(l / 6 * 3.14) * 40]].map(X)[0]; out += circ(p[0], p[1], 5, "#f6e6dc", 1); }
    out += line([[100, -70], [118, -150]].map(X), colD, 7) + line([[100, -70], [118, -150]].map(X), INK, 1, ' opacity=".6"');
    out += line([[124, 40], [210, 30]].map(X), colD, 12) + line([[124, 40], [210, 30]].map(X), INK, 1.2, ' opacity=".5"');
  });
  out += solid([[-16, 20], [16, 20], [12, 60], [-12, 60]], colD, 1.6) + '<path d="M-8 26 q8 -8 16 0 q-8 8 -16 0" fill="#f6e6dc" stroke="' + INK + '" stroke-width="1"/>';
  return place(x, y, s, out); }

/* the areola as a medical close-up (from the anatomy plate img/breast.jpg): the ring, Montgomery glands, the nipple; o.dark 0..1 */
function areola(x, y, s, o) { o = o || {}; var d = o.dark || 0, out = "", col = d > .5 ? "#7a4a36" : "#c98d78";
  out += '<circle r="150" fill="' + SKIN + '"/><circle r="150" fill="url(#ppv)" opacity=".5"/>';
  out += circ(0, 0, 74 + d * 10, lerp(0, 1, d) > .5 ? "#8a5440" : "#d9a08b", 2) + '<circle r="' + (74 + d * 10) + '" fill="' + col + '" opacity="' + f(.3 + d * .7) + '"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.28 + .2, r = 52 + rnd(i) * 18; out += circ(Math.cos(a) * r, Math.sin(a) * r, 4, d > .5 ? "#9a6650" : "#e2b09c", 1.2) + circ(Math.cos(a) * r - 1, Math.sin(a) * r - 1, 1.4, "#fff", 0, ' opacity=".6"'); }
  out += circ(0, 0, 26, d > .5 ? "#6a3a2a" : "#c98370", 2) + circ(-6, -6, 7, "#fff", 0, ' opacity=".35"') + '<circle r="150" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return place(x, y, s, out); }

return { DEFS: DEFS, foot: foot, pump: pump, ruler: ruler, footprint: footprint, baby: baby, larynx: larynx, foldsTop: foldsTop, wave: wave, scalp: scalp, brush: brush,
  torso: torso, skinCut: skinCut, uterus: uterus, watermelon: watermelon, pear: pear, pelvisCut: pelvisCut, brain: brain, phoneSettings: phoneSettings, board: board,
  bouquet: bouquet, calendar: calendar, cells: cells, bra: bra, areola: areola, chip: chip, lab: lab, measure: measure, T: T,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, soft: soft, drop: drop, circ: circ,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, RED: RED } };
})();
