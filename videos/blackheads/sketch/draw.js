/* «النقط السودا اللي على مناخيرك» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»:
   solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the
   shade side, real shapes traced from real pictures (refs/SOURCES.md):
   - the nose in profile: traced from the macro photo «Nose with Blackhead 2009» (dorsum, tip, ala, alar crease, nostril),
     with its real skin: hundreds of pores, the white sebum glints, the fine skin furrows, the fuzz on the rim;
   - the used pore strip: outline traced from the photo «UsedPoreStrip» (two wings, the bridge, the lobe over the tip),
     the plugs standing on it like the photo, densest across the middle and the right wing;
   - the skin block: layers and the sebaceous follicle after «Blausen 0811 SkinPores» and «Hair follicle-en»
     (horny layer, epidermis with rete ridges, dermis with collagen and capillary loops, fat lobules, the multilobed
     sebaceous gland with its cells, the duct, the canal, the vellus hair).
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var BH = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8433a";
var SKIN = "#eab69a", SKIND = "#cf8f73", SKINL = "#f6d3bd", SKINR = "#e2a08c",
    EPI = "#eab9a2", EPID = "#d39a82", HORN = "#f2dcbf", HORND = "#d8bb94", DERM = "#f3d3c8", DERMD = "#e2b3a6",
    FAT = "#f6e2a3", FATD = "#d9bd6b", SEB = "#f1cd6a", SEBD = "#c99c37", SEBL = "#fbe7a8", GL = "#f5e0a6", GLD = "#cfa95a",
    FIL = "#8c8476", FILD = "#5d564b", BLK = "#2a1c14", BLKM = "#5b3a24", ART = "#c0443a", VEN = "#5d78a8",
    STRIP = "#f3f0e8", STRIPD = "#cfc8b8", WAX = "#f3ead2", WAXD = "#d7c79f", CHROME = "#d9dee2";
var DEFS = '<defs><pattern id="bhh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="bhv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="bhs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="bhin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="bhnose" cx=".72" cy=".62" r=".75"><stop offset="0" stop-color="#f4c9ad"/><stop offset=".45" stop-color="#eab69a"/><stop offset="1" stop-color="#d49478"/></radialGradient>' +
  '<radialGradient id="bhred" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9584a" stop-opacity=".7"/><stop offset=".6" stop-color="#e07a66" stop-opacity=".35"/><stop offset="1" stop-color="#e07a66" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bhglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset=".5" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bhflame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffe08a"/><stop offset=".8" stop-color="#f29b38"/><stop offset="1" stop-color="#d0602a"/></radialGradient>' +
  '<linearGradient id="bhchrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969d"/><stop offset=".25" stop-color="#f4f6f7"/><stop offset=".45" stop-color="#b9c0c5"/><stop offset=".7" stop-color="#e8ebed"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="bhchromey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".4" stop-color="#b9c0c5"/><stop offset=".7" stop-color="#e8ebed"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="bhglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe2ea" stop-opacity=".75"/><stop offset=".15" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#e4eff3" stop-opacity=".25"/><stop offset=".8" stop-color="#d6e6ec" stop-opacity=".3"/><stop offset="1" stop-color="#a9c3ce" stop-opacity=".7"/></linearGradient>' +
  '<linearGradient id="bhwater" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb2cc" stop-opacity=".75"/><stop offset=".3" stop-color="#bfe0ee" stop-opacity=".6"/><stop offset="1" stop-color="#5f95b3" stop-opacity=".8"/></linearGradient>' +
  '<linearGradient id="bhwax" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6d6ae"/><stop offset=".3" stop-color="#fbf4df"/><stop offset=".75" stop-color="#ecdcb4"/><stop offset="1" stop-color="#c9b483"/></linearGradient>' +
  '<linearGradient id="bhbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9d4cf"/><stop offset=".25" stop-color="#eef7f4"/><stop offset=".55" stop-color="#cfe3df"/><stop offset="1" stop-color="#8fb0a9"/></linearGradient>' +
  '<linearGradient id="bhcap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3f44"/><stop offset=".3" stop-color="#8a9197"/><stop offset=".55" stop-color="#4b5157"/><stop offset="1" stop-color="#22272b"/></linearGradient>' +
  '<linearGradient id="bhapple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3d6"/><stop offset="1" stop-color="#ead7a0"/></linearGradient>' +
  '<linearGradient id="bhskinfade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>' +
  '<filter id="bhsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="bhsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter><filter id="bhsoft8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter><filter id="bhsoft16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>' +
  '<filter id="bhblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "bhc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "bhc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bhh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bhv') + ')" stroke="none"/>' + (id === 'bhin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#bhsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (ex || "") + '/>'; }
function circ(n, cx, cy, r, jit, seed) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + (rnd(seed + i) - .5) * (jit || 0)); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; }
function inPoly(p, poly) { var c = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function arrow(pts, col, w) { var n = pts.length, a = pts[n - 2], b = pts[n - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), h = w * 3.4;
  return line(pts, col, w) + '<path d="M' + f(b[0] + Math.cos(an) * h * .6) + ' ' + f(b[1] + Math.sin(an) * h * .6) + ' L' + f(b[0] + Math.cos(an + 2.5) * h) + ' ' + f(b[1] + Math.sin(an + 2.5) * h) + ' L' + f(b[0] + Math.cos(an - 2.5) * h) + ' ' + f(b[1] + Math.sin(an - 2.5) * h) + ' Z" fill="' + col + '"/>'; }

// ════════ 1. THE NOSE IN PROFILE, traced from the macro photo (local units: the photo's pixels ÷ 2 over the crop x 250–1000,
//  y 0–680). o.dots: "filament" (grey-brown tips in every pore, the hook's look), "clean" (just-stripped: open, empty
//  pores), "mix" (some come back); o.zone: [x0,y0,x1,y1] cleaned area; o.breathe (nostril flares a little with time) ══
var NP = [[512, -80], [526, -20], [540, 20], [560, 80], [592, 150], [630, 225], [665, 290], [700, 345], [728, 395], [745, 450], [750, 500], [742, 548], [722, 588], [692, 617], [655, 634], [612, 641], [578, 648], [560, 664], [552, 720], [548, 820]];
var ALA = [[214, 466], [197, 518], [204, 572], [236, 612], [286, 638], [346, 649], [410, 644], [470, 640]];
function noseSide(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, br = o.breathe == null ? 1 : o.breathe, fl = 1 + Math.sin(t * 1.6) * .012 * br, dots = o.dots || "filament";
  var SK = [[-300, -300], [512, -300]].concat(NP).concat([[548, 1000], [-300, 1000]]), SKD = "M-300 -300 L512 -300 L" + CR(NP, false).slice(1) + " L548 1000 L-300 1000 Z";
  // the face skin field, its edge the traced profile
  out += '<path d="' + SKD + '" fill="url(#bhnose)"/><path d="' + SKD + '" fill="url(#bhs)"/>';
  var skin = "";
  // the side of the nose turning away: shade along the nasofacial line, and the cheek beyond it
  skin += line([[150, -40], [170, 120], [190, 280], [200, 420], [214, 466]], "#b9765c", 60, ' opacity=".35" filter="url(#bhsoft16)"');
  skin += line([[40, -40], [70, 200], [110, 420], [150, 640]], "#c98468", 90, ' opacity=".25" filter="url(#bhsoft16)"');
  // the dorsum's light ridge just inside the profile, and the big highlight on the tip
  skin += line(NP.slice(1, 9).map(function (p) { return [p[0] - 46, p[1] + 6]; }), "#fff", 34, ' opacity=".22" filter="url(#bhsoft16)"');
  skin += ell(668, 470, 58, 46, "#fff", ' opacity=".32" filter="url(#bhsoft16)"') + ell(690, 455, 22, 16, "#fff", ' opacity=".45" filter="url(#bhsoft8)"');
  // the reddish tip and ala (as in the photo)
  skin += ell(640, 520, 110, 90, SKINR, ' opacity=".45" filter="url(#bhsoft16)"') + ell(330, 560, 120, 70, SKINR, ' opacity=".35" filter="url(#bhsoft16)"');
  // the ala: the lobe above the nostril, shade in the alar crease and under the lobe
  skin += '<path d="' + CR(ALA, false) + '" stroke="#8d4f3a" stroke-width="34" fill="none" opacity=".35" filter="url(#bhsoft8)" transform="translate(-10 4)"/>';
  skin += line([[214, 466], [262, 440], [340, 424], [430, 430], [505, 452], [565, 485]], "#b7735b", 26, ' opacity=".28" filter="url(#bhsoft8)"');
  skin += ell(340, 535, 110, 62, "#fff", ' opacity=".22" filter="url(#bhsoft16)"') + ell(300, 600, 80, 30, "#9a5540", ' opacity=".25" filter="url(#bhsoft8)"');
  skin += line([[214, 466], [262, 446], [340, 434], [430, 440], [505, 460]], "#9a5a46", 3, ' opacity=".45" filter="url(#bhsoft)"');
  // under the tip and the columella: the deep shade
  skin += line([[470, 650], [560, 662], [640, 645], [700, 615]], "#6a3426", 26, ' opacity=".35" filter="url(#bhsoft8)"');
  // the nostril (flares a little: alive)
  var NO = [[500, 612], [530, 594], [570, 589], [606, 599], [628, 619], [612, 631], [560, 635], [516, 630]].map(function (p) { return [560 + (p[0] - 560) * fl, 612 + (p[1] - 612) * fl]; });
  skin += shape(NO, "#4a1f17", 0) + clipTo(NO, ell(600, 628, 50, 20, "#2a0e0a") + ell(540, 604, 40, 10, "#8a4a3a", ' opacity=".6" filter="url(#bhsoft)"'));
  skin += line(NO.slice(0, 5), "#2a120c", 2.2) + line([[470, 640], [500, 622], [536, 600]], "#9a5a46", 3, ' opacity=".6"');
  // the alar crease line, drawn in ink like the photo's fold
  skin += line(ALA.slice(0, 7), INK, 3) + hatchBand(ALA.slice(0, 6).map(function (p) { return [p[0] - 8, p[1] + 2]; }), 10, .5) + line(ALA.slice(0, 5).map(function (p) { return [p[0] + 8, p[1] - 2]; }), "#fff", 2, ' opacity=".35"');
  // fine skin furrows: a net of short crossing lines
  for (i = 0; i < 520; i++) { var px = rnd(i * 3.3) * 760 - 20, py = rnd(i * 5.7) * 680; if (!inPoly([px, py], SK)) continue; var a = (i % 3) * 1.05 + rnd(i) * .4, L = 6 + rnd(i * 2) * 9;
    skin += '<path d="M' + f(px) + ' ' + f(py) + ' l' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="#a7654d" stroke-width=".7" opacity=".28"/>'; }
  // the pores: hundreds, densest on the tip and the ala, each a little pit (dark core, light lower lip); in each one the
  // plug's tip (grey-brown "filament") unless the strip cleaned that zone
  var Z = o.zone, n = o.count || 2200, back = o.back == null ? 1 : o.back;
  for (i = 0; i < n; i++) { var u = rnd(i * 1.7 + 3), v = rnd(i * 2.9 + 7), qx = -40 + u * 800, qy = -30 + v * 700;
    if (!inPoly([qx, qy], SK)) continue; if (qx > 470 && qy > 588 && qx < 640 && qy < 640) continue;
    var dens = .35 + .65 * clamp((qx - 230) / 420) * clamp((qy - 120) / 380) + (qy > 420 && qx > 200 && qx < 480 ? .45 : 0);
    if (rnd(i * 9.1) > dens) continue;
    var sz = (1.3 + rnd(i * 4.4) * 2.2) * (.7 + .6 * clamp((qy - 100) / 500)), cleaned = Z && qx > Z[0] && qx < Z[2] && qy > Z[1] && qy < Z[3], refill = cleaned ? back : 1;
    var rot = 70 + (qx - 400) * .05;
    skin += ell(qx, qy + sz * .5, sz * 1.25, sz * .95, "#fff", ' opacity=".35" transform="rotate(' + f(rot) + ' ' + f(qx) + ' ' + f(qy) + ')"');
    skin += ell(qx, qy, sz * 1.15, sz * .85, "#7c3f30", ' opacity=".55" transform="rotate(' + f(rot) + ' ' + f(qx) + ' ' + f(qy) + ')"');
    if (dots !== "clean" && rnd(i * 6.6) < refill) { var blk = rnd(i * 8.8) < .05; skin += ell(qx, qy - sz * .1, sz * .8, sz * .62, blk ? BLK : (rnd(i) < .5 ? FIL : "#9a8a72"), ' opacity="' + (blk ? .95 : .9) + '" transform="rotate(' + f(rot) + ' ' + f(qx) + ' ' + f(qy) + ')"') + (sz > 2 ? ell(qx - sz * .25, qy - sz * .35, sz * .25, sz * .18, "#fff", ' opacity=".5"') : ""); }
  }
  // the white sebum glints and flakes the photo shows all over the oily skin
  for (i = 0; i < 380; i++) { var gx = rnd(i * 7.3 + 1) * 780 - 30, gy = rnd(i * 3.9 + 2) * 700 - 30; if (!inPoly([gx, gy], SK)) continue; var gs = .7 + rnd(i * 5.5) * 1.6;
    if (rnd(i * 2.2) > .35 + .5 * clamp((gx - 250) / 400)) continue; skin += ell(gx, gy, gs * 1.4, gs, "#fff", ' opacity="' + f(.45 + rnd(i) * .45) + '"'); }
  // the oil sheen on the tip and the dorsum (wet look)
  skin += ell(700, 500, 26, 60, "#fff", ' opacity=".22" filter="url(#bhsoft8)" transform="rotate(-20 700 500)"') + ell(640, 300, 14, 70, "#fff", ' opacity=".18" filter="url(#bhsoft8)" transform="rotate(-38 640 300)"');
  // the fuzz on the profile: fine vellus hairs, lit against the paper
  var NPs = NP.slice(0, 15);
  for (i = 0; i < 120; i++) { var tt = rnd(i * 3.7), k = tt * (NPs.length - 1), j = Math.floor(k), r = k - j, A = NPs[j], B = NPs[Math.min(NPs.length - 1, j + 1)], hx = lerp(A[0], B[0], r), hy = lerp(A[1], B[1], r), an = Math.atan2(B[1] - A[1], B[0] - A[0]) - 1.2 + (rnd(i) - .5) * .7, hl = 5 + rnd(i * 2) * 8;
    out += '<path d="M' + f(hx - 2) + ' ' + f(hy) + ' q' + f(Math.cos(an) * hl * .5 + 1) + ' ' + f(Math.sin(an) * hl * .5) + ' ' + f(Math.cos(an) * hl) + ' ' + f(Math.sin(an) * hl) + '" stroke="#d6a58c" stroke-width=".8" fill="none" opacity=".8"/>'; }
  out += clipD(SKD, skin);
  out += '<path d="' + SKD + '" fill="#000" filter="url(#bhsol)" opacity=".8"/>';
  out += line(NP, INK, 2.6) + hatchBand(NP.slice(9, 15).map(function (p) { return [p[0] - 9, p[1] - 6]; }), 12, .5);
  return place(x, y, s, out);
}

// ════════ 2. THE PORE STRIP. stripFlat: the used strip seen from its sticky side, outline traced from the photo «UsedPoreStrip»
//  (left wing, the notch, the bridge, the right wing, the lobe that sat on the tip), the plugs standing on it in the photo's
//  pattern. o.plugs 0..1, o.tilt: the plugs lean as the strip is held ══
var STP = [[-330, -196], [-280, -186], [-170, -164], [-106, -148], [-94, -132], [-30, -128], [70, -144], [140, -164], [210, -180], [330, -196], [338, -80], [330, 36], [250, 36], [170, 48], [114, 70], [110, 130], [114, 190], [100, 218], [-70, 218], [-120, 180], [-190, 124], [-186, 70], [-250, 50], [-330, 24], [-338, -80]];
function plug(px, py, L, w, an, i, sh) { // one plug: a waxy pale column with its dark outer end stuck to the strip
  var ex = px + Math.cos(an) * L, ey = py + Math.sin(an) * L, nx = -Math.sin(an), ny = Math.cos(an), r = "";
  if (sh !== false) r += '<path d="M' + f(px) + ' ' + f(py) + ' L' + f(px + L * .8) + ' ' + f(py + L * .35) + '" stroke="#2a2016" stroke-width="' + f(w * 1.1) + '" opacity=".14" stroke-linecap="round"/>';
  var P = [[px + nx * w * .6, py + ny * w * .6], [ex + nx * w * .32, ey + ny * w * .32], [ex + Math.cos(an) * w * .3, ey + Math.sin(an) * w * .3], [ex - nx * w * .32, ey - ny * w * .32], [px - nx * w * .6, py - ny * w * .6]];
  var col = rnd(i * 3.3) < .55 ? "#6e6456" : "#4d4238", pale = rnd(i * 5.9) < .35;
  r += '<path d="M' + P.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + (pale ? "#d8c79a" : col) + '" stroke="#2a2016" stroke-width=".6"/>';
  if (!pale) r += '<path d="M' + f(px + Math.cos(an) * L * .45) + ' ' + f(py + Math.sin(an) * L * .45) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#b9a983" stroke-width="' + f(w * .45) + '" stroke-linecap="round" opacity=".85"/>';
  r += '<path d="M' + f(px + nx * w * .25 + Math.cos(an) * L * .3) + ' ' + f(py + ny * w * .25 + Math.sin(an) * L * .3) + ' L' + f(ex + nx * w * .1) + ' ' + f(ey + ny * w * .1) + '" stroke="#d9cdb0" stroke-width="' + f(w * .3) + '" opacity=".75" stroke-linecap="round"/>';
  r += ell(px, py, w * .8, w * .55, "#2a1d15", ' opacity=".8"');
  return r;
}
function stripFlat(x, y, s, o) {
  o = o || {}; var out = "", i, k = o.plugs == null ? 1 : o.plugs, tilt = o.tilt || 0;
  out += '<path d="' + CR(STP, true, .55) + '" fill="#2a2016" opacity=".2" filter="url(#bhsoft8)" transform="translate(14 18)"/>';
  var body = '<path d="' + CR(STP, true, .55) + '" fill="' + STRIP + '"/>' + '<path d="' + CR(STP, true, .55) + '" fill="url(#bhs)"/>';
  // the non-woven fibres of the strip
  for (i = 0; i < 900; i++) { var fx = rnd(i * 1.3) * 700 - 350, fy = rnd(i * 2.1) * 430 - 210, fa = rnd(i * 4.4) * 6.28, fl = 6 + rnd(i * 5.1) * 14;
    body += '<path d="M' + f(fx) + ' ' + f(fy) + ' q' + f(Math.cos(fa + .6) * fl * .5) + ' ' + f(Math.sin(fa + .6) * fl * .5) + ' ' + f(Math.cos(fa) * fl) + ' ' + f(Math.sin(fa) * fl) + '" stroke="' + (i % 2 ? "#c9c1ae" : "#fff") + '" stroke-width=".8" fill="none" opacity=".7"/>'; }
  // the faint brownish print of the skin oil on the sticky side, where the nose was
  body += ell(0, 20, 260, 90, "#c9a77a", ' opacity=".22" filter="url(#bhsoft16)"') + ell(30, 120, 70, 70, "#c9a77a", ' opacity=".25" filter="url(#bhsoft16)"');
  // the plugs: a band across the middle (the sides of the nose), thick on the lobe (the tip) and the right wing
  var pl = "";
  for (i = 0; i < 1100; i++) { var u = rnd(i * 2.7 + 5), v = rnd(i * 6.1 + 9), px = -320 + u * 640, py = -170 + v * 380;
    if (!inPoly([px, py], STP)) continue;
    var band = Math.exp(-Math.pow((py - (20 + px * .08)) / 70, 2)), lobe = (px > -110 && px < 110 && py > 60) ? .8 : 0, wing = px > 160 ? .25 : 0;
    if (rnd(i * 7.7) > (band * .95 + lobe + wing) * k) continue;
    var L = 7 + rnd(i * 3.1) * 13, w = 2 + rnd(i * 8.3) * 2.2, an = -1.95 + (rnd(i * 9.7) - .5) * 1.1 + tilt;
    pl += plug(px, py, L, w, an, i);
  }
  out += clipTo(STP, body + pl);
  out += '<path d="' + CR(STP, true, .55) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // a curl on the right wing's upper corner, lit
  out += line([[300, -194], [330, -190], [336, -150]], "#fff", 3, ' opacity=".7"');
  return place(x, y, s, out);
}
// the strip on the nose in profile, being peeled from the top: the part still stuck (printed side up) and the flap curling
// away, its sticky side to us with the plugs pulled out of the pores. o.peel 0..1
function stripOnNose(x, y, s, o) {
  o = o || {}; var k = o.peel == null ? .6 : o.peel, out = "", i;
  var STUCK = [[702, 348], [728, 395], [745, 450], [749, 478], [712, 472], [650, 478], [580, 488], [520, 486], [478, 470], [462, 446], [478, 418], [580, 380]];
  out += '<path d="' + CR(STUCK, true) + '" fill="#2a2016" opacity=".25" filter="url(#bhsoft)" transform="translate(4 6)"/>';
  out += shape(STUCK, STRIP, 0, ' opacity=".94"') + vol(STUCK, 'bhs') + '<path d="' + CR(STUCK, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  // the printed side: the fine perforation grid, and the skin's curve showing through as soft shade
  for (i = 0; i < 260; i++) { var px = 460 + (i % 26) * 11.5 + (Math.floor(i / 26) % 2) * 5, py = 360 + Math.floor(i / 26) * 13; if (inPoly([px, py], STUCK)) out += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="1.1" fill="#b9b09c" opacity=".9"/>'; }
  out += line([[480, 460], [580, 476], [700, 466]], "#c9a58f", 10, ' opacity=".35" filter="url(#bhsoft)"');
  // the flap: hinge on the stuck part's top edge, swung up and out; bilinear sheet with a curl
  var H1 = [702, 348], H2 = [478, 418], F1 = [lerp(700, 700, k), lerp(300, 110, k)], F2 = [lerp(478, 470, k), lerp(380, 150, k)];
  function S(u, v) { var a = [lerp(H1[0], F1[0], u), lerp(H1[1], F1[1], u)], b = [lerp(H2[0], F2[0], u), lerp(H2[1], F2[1], u)], c = Math.sin(u * Math.PI) * 26 * k - Math.sin(v * Math.PI) * 14 * k;
    return [lerp(a[0], b[0], v) - c * .3, lerp(a[1], b[1], v) - c]; }
  var FL;
  FL = []; for (i = 0; i <= 8; i++) FL.push(S(i / 8, 0)); for (i = 0; i <= 6; i++) FL.push(S(1, i / 6)); for (i = 8; i >= 0; i--) FL.push(S(i / 8, 1));
  out += '<path d="' + CR(FL, true, .6) + '" fill="#2a2016" opacity=".18" filter="url(#bhsoft8)" transform="translate(-10 30)"/>';
  var fb = '<path d="' + CR(FL, true, .6) + '" fill="' + STRIP + '"/><path d="' + CR(FL, true, .6) + '" fill="url(#bhv)"/>';
  for (i = 0; i < 360; i++) { var u = rnd(i * 1.9), v = rnd(i * 3.7), p = S(u, v), fa = rnd(i * 5.3) * 6.28; fb += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' l' + f(Math.cos(fa) * 9) + ' ' + f(Math.sin(fa) * 9) + '" stroke="#cbc3b0" stroke-width=".8" opacity=".7"/>'; }
  fb += ell(S(.4, .5)[0], S(.4, .5)[1], 120, 50, "#c9a77a", ' opacity=".2" filter="url(#bhsoft16)"');
  for (i = 0; i < 300; i++) { var u2 = rnd(i * 2.9 + 4), v2 = rnd(i * 6.7 + 1); if (rnd(i * 8.1) > .4 + .6 * (1 - Math.abs(v2 - .5) * 1.4)) continue; var q = S(u2, v2), sc = .7 + u2 * .5;
    fb += plug(q[0], q[1], (5 + rnd(i * 3.3) * 8) * sc, (1.8 + rnd(i * 4.7) * 1.8) * sc, -2.3 + (rnd(i) - .5) * .9 + u2 * .6, i); }
  out += clipTo(FL, fb) + '<path d="' + CR(FL, true, .6) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // the hinge fold, lit
  out += line([H1, S(.03, .5), H2], "#fff", 3, ' opacity=".6"');
  return { svg: place(x, y, s, out), corner: [x + s * F1[0], y + s * F1[1]], corner2: [x + s * F2[0], y + s * F2[1]] };
}

// ════════ 3. THE SKIN SURFACE UNDER A MAGNIFIER: the furrow net of real skin, pores at the crossings, each with its plug;
//  o.black: how many true blackheads (dark, wider) among the grey filaments ══
function poreMacro(x, y, r, o) {
  o = o || {}; var out = "", i, j, t = now(), id = "bhm" + (++CID);
  out += '<clipPath id="' + id + '"><circle cx="0" cy="0" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">';
  out += '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + SKIN + '"/>' + ell(-r * .3, -r * .35, r * .8, r * .6, "#fff", ' opacity=".25" filter="url(#bhsoft16)"') + ell(r * .4, r * .45, r * .9, r * .6, "#b06a52", ' opacity=".28" filter="url(#bhsoft16)"');
  // the furrow net: jittered grid, joined to its neighbours
  var N = 9, pts = [], st = 2 * r / (N - 1);
  for (i = 0; i < N + 1; i++) { pts[i] = []; for (j = 0; j < N + 1; j++) pts[i][j] = [-r + i * st + (rnd(i * 31 + j) - .5) * st * .7, -r + j * st + (rnd(i * 17 + j * 5) - .5) * st * .7]; }
  for (i = 0; i < N + 1; i++) for (j = 0; j < N + 1; j++) { var p = pts[i][j];
    [[1, 0], [0, 1], [1, 1]].forEach(function (d, k) { if (!pts[i + d[0]] || !pts[i + d[0]][j + d[1]]) return; if (k === 2 && rnd(i * 7 + j) < .5) return; var q = pts[i + d[0]][j + d[1]];
      out += line([p, [(p[0] + q[0]) / 2 + (rnd(i + j * 3) - .5) * 6, (p[1] + q[1]) / 2 + (rnd(i * 3 + j) - .5) * 6], q], "#a5604a", 2.2, ' opacity=".55"') + line([[p[0] + 1.5, p[1] + 1.5], [q[0] + 1.5, q[1] + 1.5]], "#fff", 1, ' opacity=".35"'); }); }
  // the tiny lit plateaus between furrows (oily shine)
  for (i = 0; i < 70; i++) out += ell(-r + rnd(i * 4.1) * 2 * r, -r + rnd(i * 2.3) * 2 * r, 3 + rnd(i) * 5, 2 + rnd(i * 2) * 3, "#fff", ' opacity=".35"');
  // the pores: at the crossings; a pit with a ring of shade, the plug inside, a gleam; some true blackheads
  var nb = o.black == null ? 2 : o.black, c = 0;
  for (i = 1; i < N; i++) for (j = 1; j < N; j++) { if (rnd(i * 13 + j * 7) < .25) continue; var q2 = pts[i][j], big = c++ % 11 === 4 && nb-- > 0, pr = big ? 15 : 8 + rnd(i * j) * 4;
    out += ell(q2[0] + 1, q2[1] + 2, pr + 4, pr * .85 + 4, "#8a4634", ' opacity=".45" filter="url(#bhsoft)"');
    out += ell(q2[0], q2[1], pr + 1.5, pr * .85 + 1.5, "#6b3326");
    if (big) out += ell(q2[0], q2[1] - 1, pr, pr * .85, BLK) + ell(q2[0] - 3, q2[1] - 3, pr * .7, pr * .55, "#4a3324", ' opacity=".8"') + '<path d="M' + f(q2[0] - pr * .7) + ' ' + f(q2[1]) + ' q' + f(pr * .7) + ' -' + f(pr * .5) + ' ' + f(pr * 1.4) + ' 0" stroke="#000" stroke-width="2" fill="none" opacity=".5"/>' + ell(q2[0] - pr * .35, q2[1] - pr * .4, pr * .3, pr * .2, "#fff", ' opacity=".8"');
    else { out += ell(q2[0], q2[1], pr, pr * .82, FIL) + ell(q2[0] - 1, q2[1] - 1.5, pr * .72, pr * .58, "#a89b84") + ell(q2[0] - 1.5, q2[1] - 2, pr * .4, pr * .3, "#cbbf9f", ' opacity=".8"') + ell(q2[0] - pr * .3, q2[1] - pr * .4, pr * .22, pr * .14, "#fff", ' opacity=".7"'); }
  }
  // fine vellus hairs coming out of a few pores
  for (i = 0; i < 6; i++) { var h = pts[1 + (i * 3) % 7][2 + (i * 5) % 6]; out += '<path d="M' + f(h[0]) + ' ' + f(h[1]) + ' q14 -10 ' + f(24 + rnd(i) * 10) + ' -26" stroke="#c99a7e" stroke-width="1.4" fill="none"/>'; }
  out += '</g>';
  // the magnifier: steel rim, lens edge light, handle
  out += '<circle r="' + (r + 9) + '" fill="none" stroke="url(#bhchrome)" stroke-width="18"/><circle r="' + (r + 18) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  out += '<path d="M' + f(-r * .7) + ' ' + f(-r * .45) + ' A' + r * .85 + ' ' + r * .85 + ' 0 0 1 ' + f(-r * .2) + ' ' + f(-r * .82) + '" stroke="#fff" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round"/>';
  if (o.handle !== false) { var hp = [[r * .72, r * .72], [r * .82, r * .82], [r * 1.42, r * 1.42], [r * 1.5, r * 1.36], [r * 1.36, r * 1.5]];
    out += '<g transform="rotate(0)">' + solid([[r * .7 + 10, r * .7 - 6], [r * 1.5 + 6, r * 1.5 - 12], [r * 1.5 - 12, r * 1.5 + 6], [r * .7 - 6, r * .7 + 10]], "#3b2d24", 2) + solid([[r * .74 + 5, r * .74 - 3], [r * .86 + 6, r * .86 - 8], [r * .86 - 8, r * .86 + 6], [r * .74 - 3, r * .74 + 5]], CHROME, 1.6) + '</g>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}

// ════════ 4. THE SKIN BLOCK, cut through one pore of the nose (after «Blausen 0811 SkinPores» and «Hair follicle-en»).
//  Local units: front face x 0..560, surface y 120, epidermis to ~190, dermis to 560, fat to 700; the top face goes back
//  (+60, -50). The pore's canal at x 280.
//  o.fill 0..1 sebum level · o.tip "filament" | "blackhead" | "none" · o.flow sebum drops rising (alive)
//  o.strip 0..1 the strip lifting the top of the plug · o.squeeze 0..1 two fingertips pressing · o.sal 0..1 salicylic acid
//  o.nia 0..1 niacinamide calming the gland · o.melanin 0..1 the pigment cells · o.nomuscle the myth callout · o.dim (glands
//  dim) ══
var CX = 280, SURF = 120;
function canalHW(yy, o) { var bl = o.tip === "blackhead" ? 1 : 0, sq = o.squeeze || 0, u = clamp((yy - SURF) / 150);
  var hw = lerp(22, 9, Math.pow(u, .7)) + bl * 26 * Math.pow(1 - clamp((yy - SURF) / 120), 1.2) + sq * 16 * Math.sin(clamp((yy - SURF) / 170) * Math.PI);
  if (yy > 270) hw = 9 + bl * 2; if (yy > 470) hw = 9 + 6 * Math.sin(clamp((yy - 470) / 60) * Math.PI); return hw; }
function lobe(cx, cy, r, seed, dim, k) { // one lobule of the sebaceous gland: basal rim, then cells swelling with oil to the centre
  var P = circ(14, cx, cy, r, .22, seed), out = "", inner = "";
  inner += '<path d="' + CR(P, true) + '" fill="' + GL + '"/>';
  for (var gx = cx - r; gx <= cx + r; gx += 11) for (var gy = cy - r; gy <= cy + r; gy += 10) { var ox = gx + ((Math.round((gy - cy) / 10)) % 2 ? 5.5 : 0), d = Math.hypot(ox - cx, gy - cy) / r; if (d > 1.05) continue;
    var cr = 4.4 + (1 - d) * 1.4; inner += '<path d="' + CR(circ(6, ox, gy, cr, .25, seed + gx * 3 + gy), true) + '" fill="' + (d > .78 ? "#e9b97a" : (d < .4 ? "#fff3cf" : "#f8e6b2")) + '" stroke="#c9a058" stroke-width=".6"/>' + '<circle cx="' + f(ox + .5) + '" cy="' + f(gy + .5) + '" r="' + (d > .78 ? 1.5 : 1) + '" fill="#8a5a2a" opacity="' + (d > .78 ? .8 : .45) + '"/>'; }
  inner += '<path d="' + CR(P, true) + '" fill="url(#bhv)" opacity=".7"/>';
  if (dim) inner += '<path d="' + CR(P, true) + '" fill="#e9d9c0" opacity="' + f(.5 * dim) + '"/>';
  out += clipTo(P, inner) + '<path d="' + CR(P, true) + '" fill="none" stroke="#a9773a" stroke-width="3.4" opacity=".8"/><path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  return out;
}
function molecule(x, y, s, kind, rot) { // salicylic acid (benzene ring, -OH, -COOH) or niacinamide (pyridine ring with N, -CONH2)
  var col = kind === "nia" ? "#3f6f9c" : ORANGE, out = "", R = 11, P = [];
  for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2 + Math.PI / 6; P.push([Math.cos(a) * R, Math.sin(a) * R]); }
  out += '<path d="M' + P.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#fff" fill-opacity=".85" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round"/>';
  out += '<circle r="5.5" fill="none" stroke="' + col + '" stroke-width="1.6"/>';
  if (kind === "nia") { out += '<text x="' + f(P[4][0]) + '" y="' + f(P[4][1] + 4) + '" text-anchor="middle" style="font:800 10px sans-serif;fill:' + col + '">N</text>';
    out += line([P[0], [P[0][0] + 10, P[0][1] + 6]], col, 2.2) + '<circle cx="' + f(P[0][0] + 13) + '" cy="' + f(P[0][1] + 8) + '" r="4" fill="' + col + '"/>' + line([[P[0][0] + 14, P[0][1] + 9], [P[0][0] + 22, P[0][1] + 2]], col, 2); }
  else { out += line([P[0], [P[0][0] + 11, P[0][1] + 3]], col, 2.2) + '<circle cx="' + f(P[0][0] + 14) + '" cy="' + f(P[0][1] + 4) + '" r="4.2" fill="' + col + '"/>' + '<circle cx="' + f(P[0][0] + 16) + '" cy="' + f(P[0][1] - 6) + '" r="3.4" fill="#e3473a"/>';
    out += line([P[1], [P[1][0] + 4, P[1][1] + 10]], col, 2.2) + '<circle cx="' + f(P[1][0] + 5) + '" cy="' + f(P[1][1] + 13) + '" r="3.6" fill="#e3473a"/>'; }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>';
}
function fingertip(x, y, s, rot, flip) { // a real fingertip seen from the side: pad, the nail plate and its free edge, the cuticle, creases
  var out = "", c = { skin: "#eab69a", d: "#c98a70" };
  var F = [[-30, -150], [-34, -60], [-32, -10], [-22, 16], [0, 26], [24, 18], [34, -6], [36, -60], [32, -150]];
  out += solid(F, c.skin, 2.2, 'bhv');
  out += shape([[8, -70], [26, -66], [36, -30], [34, -4], [26, 8], [18, 4], [12, -30]], "#f4d7cc", 1.6) + line([[12, -66], [16, -30], [22, 2]], "#fff", 2, ' opacity=".7"') + line([[10, -72], [28, -68]], c.d, 2);
  out += line([[-30, -110], [-10, -108]], c.d, 1.4, ' opacity=".7"') + line([[-31, -100], [-14, -98]], c.d, 1.2, ' opacity=".6"');
  out += ell(-6, 4, 18, 9, c.d, ' opacity=".35" filter="url(#bhsoft)"');
  for (var i = 0; i < 6; i++) out += line([[-24 + i * 3, -2 + i * 2.6], [-4 + i * 3, 10 + i * .8]], c.d, .9, ' opacity=".5"');
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s * (flip ? -1 : 1)) + ' ' + f(s) + ')">' + out + '</g>';
}
function skinCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, fill = o.fill == null ? 1 : o.fill, tip = o.tip || "filament", sq = o.squeeze || 0, mel = o.melanin || 0, sal = o.sal || 0, nia = o.nia || 0, st = o.strip || 0;
  var W = 560, DX = 60, DY = -50, EB = function (xx) { return 190 + 12 * Math.sin(xx / 24) + 6 * Math.sin(xx / 9); };
  // ── the top face going back: skin surface with furrows and other pores, then the right side face with its layers
  var TOP = [[0, SURF], [DX, SURF + DY], [W + DX, SURF + DY], [W, SURF]];
  var top = '<path d="M' + TOP.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#e7ac92"/>';
  for (i = 0; i < 60; i++) { var a = rnd(i * 3.1), b = rnd(i * 5.3), px = a * W + b * DX, py = SURF + b * DY; top += '<path d="M' + f(px) + ' ' + f(py) + ' l' + f(10 + rnd(i) * 16) + ' ' + f(-4 + rnd(i * 2) * 8) + '" stroke="#b9715a" stroke-width="1" opacity=".55"/>'; }
  [[90, .5], [430, .45], [190, .8], [500, .75]].forEach(function (q, k) { var px = q[0] + q[1] * DX, py = SURF + q[1] * DY; top += ell(px, py, 9, 3.6, "#7a3d2c") + ell(px, py - .8, 6, 2.2, tip === "blackhead" && k === 1 ? BLK : FIL); });
  out += top + '<path d="M' + TOP.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  var side = "", L = [[SURF, 128, HORND], [128, 192, "#c98f78"], [192, 560, "#dcae9f"], [560, 700, "#d9c07a"]];
  L.forEach(function (q) { side += '<path d="M' + W + ' ' + q[0] + ' L' + (W + DX) + ' ' + (q[0] + DY) + ' L' + (W + DX) + ' ' + (q[1] + DY) + ' L' + W + ' ' + q[1] + ' Z" fill="' + q[2] + '" stroke="' + INK + '" stroke-width="1.2"/>'; });
  side += '<path d="M' + W + ' ' + SURF + ' L' + (W + DX) + ' ' + (SURF + DY) + ' L' + (W + DX) + ' ' + (700 + DY) + ' L' + W + ' 700 Z" fill="url(#bhh)" opacity=".7"/>';
  for (i = 0; i < 8; i++) side += '<circle cx="' + f(W + 15 + rnd(i) * 40) + '" cy="' + f(600 - rnd(i) * 40 + i * 6 + DY * rnd(i)) + '" r="' + f(9 + rnd(i * 2) * 6) + '" fill="#f3dd94" stroke="' + FATD + '" stroke-width="1"/>';
  out += side;
  // ── the front face
  var FACE = [[0, SURF], [W, SURF], [W, 700], [0, 700]], fr = "";
  // fat: lobules of fat cells in septa
  fr += '<rect x="0" y="540" width="' + W + '" height="170" fill="#e6c77f"/>';
  for (i = 0; i < 70; i++) { var fx = (i % 12) * 50 + (Math.floor(i / 12) % 2) * 25 - 10 + rnd(i) * 10, fy = 575 + Math.floor(i / 12) * 34 + rnd(i * 3) * 8, fr2 = 22 + rnd(i * 5) * 8;
    fr += '<path d="' + CR(circ(9, fx, fy, fr2, .18, i * 7), true) + '" fill="' + FAT + '" stroke="' + FATD + '" stroke-width="1.6"/>' + ell(fx - fr2 * .3, fy - fr2 * .35, fr2 * .45, fr2 * .3, "#fff", ' opacity=".45"'); }
  // dermis: pink with collagen bundles (wavy fibres) and elastic fibres
  var ED = []; for (var ex = 0; ex <= W; ex += 8) ED.push([ex, EB(ex)]);
  var DERMP = ED.concat([[W, 556], [420, 548], [280, 560], [140, 548], [0, 556]]);
  fr += '<path d="' + CR(DERMP, true, .5) + '" fill="' + DERM + '"/>';
  var col = ""; for (i = 0; i < 190; i++) { var cx = rnd(i * 2.2) * W, cy = 215 + rnd(i * 3.4) * 330, ln = 30 + rnd(i * 5.6) * 50, ph = rnd(i) * 6;
    col += '<path d="M' + f(cx) + ' ' + f(cy) + ' q' + f(ln / 4) + ' ' + f(-6 - rnd(i) * 4) + ' ' + f(ln / 2) + ' 0 t' + f(ln / 2) + ' 0" stroke="' + (i % 4 ? "#e4a99a" : "#f8e6dc") + '" stroke-width="' + f(2 + rnd(i * 7) * 3) + '" fill="none" opacity=".8" stroke-linecap="round"/>'; }
  fr += col;
  // blood: an arteriole and a venule along the bottom of the dermis, capillary loops up into the papillae
  fr += line([[0, 520], [120, 512], [260, 526], [420, 514], [W, 522]], ART, 9) + line([[0, 520], [120, 512], [260, 526], [420, 514], [W, 522]], "#e98a7e", 3) +
        line([[0, 538], [140, 532], [300, 544], [440, 534], [W, 540]], VEN, 9) + line([[0, 538], [140, 532], [300, 544], [440, 534], [W, 540]], "#9fb3d6", 3);
  for (i = 0; i < 9; i++) { var vx = 30 + i * 62 + rnd(i) * 10; if (Math.abs(vx - CX) < 60) continue; var vtop = EB(vx) - 4;
    fr += line([[vx, 514], [vx - 6, 380], [vx - 3, vtop + 18], [vx + 2, vtop + 6], [vx + 8, vtop + 18], [vx + 10, 380], [vx + 6, 530]], ART, 2.2, ' opacity=".85"'); }
  // epidermis: living cells (cobbles), the basal row darker, the rete ridges; horny layer on top in thin flat sheets
  var EPIP = [[0, 128], [W, 128]].concat(ED.slice().reverse());
  var ep = '<path d="' + CR(EPIP, true, .5) + '" fill="' + EPI + '"/>';
  for (var yy = 134; yy < 212; yy += 9) for (var xx = 4 + (yy % 18 ? 4.5 : 0); xx < W; xx += 10) { if (yy > EB(xx) - 3) continue; var basal = yy > EB(xx) - 13;
    ep += ell(xx, yy, 4.6, yy < 150 ? 2.6 : 4, basal ? "#d69a80" : "#f0c8b2", ' stroke="#c98d75" stroke-width=".6"') + '<circle cx="' + f(xx) + '" cy="' + f(yy) + '" r="1.3" fill="#8a4a36" opacity="' + (basal ? .85 : .5) + '"/>'; }
  fr += clipTo(EPIP, ep);
  fr += '<path d="' + CR(ED, false, .5) + '" fill="none" stroke="#a9604a" stroke-width="2"/>';
  fr += '<rect x="0" y="' + SURF + '" width="' + W + '" height="9" fill="' + HORN + '"/>';
  for (i = 0; i < 4; i++) fr += line([[0, SURF + 2 + i * 2], [W, SURF + 2 + i * 2]], HORND, .8, ' opacity=".8"');
  for (i = 0; i < 9; i++) fr += line([[20 + i * 60, SURF - 1], [44 + i * 60, SURF - 3], [60 + i * 60, SURF + 1]], HORND, 1.4);
  // melanocytes in the basal row: dendritic cells handing pigment up
  if (mel) for (i = 0; i < 8; i++) { var mx = 30 + i * 70, my = EB(mx) - 6; if (Math.abs(mx - CX) < 40) continue;
    fr += G(null, '<path d="' + CR(circ(8, mx, my, 7, .3, i), true) + '" fill="#6b3a20" stroke="' + INK + '" stroke-width="1"/>' + [[-20, -22], [14, -26], [26, -10], [-28, -6]].map(function (d) { return line([[mx, my], [mx + d[0] * .6, my + d[1] * .6 + 2], [mx + d[0], my + d[1]]], "#6b3a20", 2.4); }).join("") +
      Array.apply(null, Array(14)).map(function (_, k) { return '<circle cx="' + f(mx - 30 + rnd(i * 20 + k) * 60) + '" cy="' + f(my - 4 - rnd(i * 30 + k) * 46) + '" r="1.6" fill="#4a2a14"/>'; }).join(""), mel); }
  // ── the pore: the canal lined by the epidermis folding in, then the follicle with its fine hair
  var LW = [], RW = [], LO = [], RO = [];
  for (var cy2 = SURF; cy2 <= 530; cy2 += 10) { var hw = canalHW(cy2, o); LW.push([CX - hw, cy2]); RW.push([CX + hw, cy2]); LO.push([CX - hw - 11, cy2]); RO.push([CX + hw + 11, cy2]); }
  var LINER = LO.concat(RO.slice().reverse()), LUMEN = LW.concat(RW.slice().reverse());
  // the sebaceous glands: big, many-lobed, either side, with ducts into the canal
  var lobes = [[-78, 330, 30], [-104, 372, 33], [-70, 404, 31], [-112, 422, 27], [-58, 448, 24], [-96, 460, 22], [80, 336, 29], [108, 376, 32], [70, 410, 30], [112, 428, 27], [64, 454, 22], [100, 466, 21]];
  var gk = 1 - .22 * nia, gl = "";
  lobes.forEach(function (q, k) { gl += lobe(CX + q[0] * (q[0] < 0 ? 1 : 1), 300 + (q[1] - 300) * gk, q[2] * gk, k * 13, nia * .6); });
  gl += solid([[CX - 50, 318], [CX - 14, 300], [CX - 12, 318], [CX - 46, 340]], "#f2d38a", 1.6) + solid([[CX + 50, 322], [CX + 14, 300], [CX + 12, 318], [CX + 46, 344]], "#f2d38a", 1.6);
  fr += '<path d="M' + f(CX - 150) + ' 300 Q' + f(CX) + ' 520 ' + f(CX + 150) + ' 300" fill="none"/>' + gl;
  if (nia) for (i = 0; i < 7; i++) { var na = i / 7 * Math.PI * 2 + t * .4; fr += molecule(CX + Math.cos(na) * 150, 400 + Math.sin(na) * 95, 1.1, "nia", na * 40); }
  // the liner and the hair follicle
  fr += '<path d="' + CR(LINER, true, .5) + '" fill="#e0a58c" stroke="' + INK + '" stroke-width="1.8"/>';
  for (i = 0; i < 40; i++) { var ly = SURF + 10 + i * 10, lh = canalHW(ly, o); fr += ell(CX - lh - 5.5, ly, 4, 3.6, "#efc0a8", ' stroke="#c98d75" stroke-width=".5"') + ell(CX + lh + 5.5, ly, 4, 3.6, "#efc0a8", ' stroke="#c98d75" stroke-width=".5"'); }
  fr += solid([[CX - 16, 470], [CX - 20, 505], [CX - 12, 532], [CX, 540], [CX + 12, 532], [CX + 20, 505], [CX + 16, 470]], "#d99a7c", 1.6) + ell(CX, 528, 7, 6, "#b8574a");
  // the lumen: empty dark where the sebum doesn't reach; sebum with dead-cell sheets; the plug tip at the top
  var lvl = lerp(470, SURF, fill), lu = '<path d="' + CR(LUMEN, true, .5) + '" fill="#4a2a1e"/>';
  lu += '<rect x="' + (CX - 80) + '" y="' + f(lvl) + '" width="160" height="' + f(480 - lvl) + '" fill="' + SEB + '"/>';
  lu += '<rect x="' + (CX - 80) + '" y="' + f(lvl) + '" width="160" height="' + f(480 - lvl) + '" fill="url(#bhs)"/>';
  for (i = 0; i < 26; i++) { var sy = lvl + 6 + i * 13; if (sy > 465) break; var sw = canalHW(sy, o); lu += line([[CX - sw + 2, sy], [CX - sw * .3, sy - 3], [CX + sw * .4, sy + 2], [CX + sw - 2, sy - 1]], "#fff8de", 2.2, ' opacity=".85"') + line([[CX - sw + 3, sy + 3], [CX + sw - 3, sy + 4]], SEBD, 1, ' opacity=".6"'); }
  if (sal) { lu += '<rect x="' + (CX - 80) + '" y="' + f(lvl) + '" width="160" height="' + f(260 * sal) + '" fill="#fff6dd" opacity=".55"/>'; for (i = 0; i < 12; i++) lu += '<circle cx="' + f(CX - 10 + rnd(i) * 20) + '" cy="' + f(lvl + 10 + rnd(i * 3) * 200 * sal) + '" r="' + f(2 + rnd(i * 2) * 3) + '" fill="#fff" stroke="' + SEBD + '" stroke-width=".8" opacity=".9"/>'; }
  if (o.flow) for (i = 0; i < 7; i++) { var ph2 = ((t * .35 + i / 7) % 1), dy2 = lerp(330, lvl + 20, ph2); lu += ell(CX + Math.sin(i * 2 + t) * 3, dy2, 5, 7, SEBL, ' stroke="' + SEBD + '" stroke-width="1"'); }
  // the tip of the plug
  if (tip === "filament" && fill > .9 && st < .05) lu += '<rect x="' + (CX - 40) + '" y="' + SURF + '" width="80" height="16" fill="' + FIL + '"/>' + '<rect x="' + (CX - 40) + '" y="' + (SURF + 16) + '" width="80" height="14" fill="#a8996f" opacity=".8"/>';
  if (tip === "blackhead") { lu += '<rect x="' + (CX - 80) + '" y="' + SURF + '" width="160" height="150" fill="' + BLKM + '"/>';
    for (i = 0; i < 70; i++) lu += '<circle cx="' + f(CX - 50 + rnd(i * 2) * 100) + '" cy="' + f(SURF + rnd(i * 3) * 140) + '" r="' + f(2 + rnd(i) * 4) + '" fill="' + (rnd(i * 5) < .5 ? "#3a2416" : "#7a5032") + '" opacity=".8"/>';
    lu += '<rect x="' + (CX - 80) + '" y="' + SURF + '" width="160" height="60" fill="' + BLK + '" opacity=".85"/><rect x="' + (CX - 80) + '" y="' + (SURF + 60) + '" width="160" height="90" fill="url(#bhskinfade)" opacity="0"/>'; }
  fr += clipTo(LUMEN, lu);
  var ab = "";
  // the hair: from the papilla up the canal and out
  ab += line([[CX + 2, SURF + 20], [CX + 2, SURF + 4], [CX + 14, SURF - 40], [CX + 36, SURF - 70]], "#5a3a28", 2.6);
  fr += line([[CX + 1, 528], [CX + 2, 400], [CX + 3, 250], [CX + 2, SURF + 4], [CX + 14, SURF - 40], [CX + 36, SURF - 70]], "#5a3a28", 2.6) + line([[CX + 2, 400], [CX + 3, 250]], "#c9a083", 1, ' opacity=".7"');
  // the blackhead's dome above the opening, and the oxidised top
  if (tip === "blackhead") { ab += solid([[CX - 46, SURF + 4], [CX - 40, SURF - 12], [CX - 14, SURF - 22], [CX + 16, SURF - 22], [CX + 42, SURF - 12], [CX + 48, SURF + 4]], BLK, 2); for (i = 0; i < 16; i++) ab += '<circle cx="' + f(CX - 36 + rnd(i * 7) * 72) + '" cy="' + f(SURF - 14 + rnd(i * 9) * 14) + '" r="' + f(1.5 + rnd(i) * 2) + '" fill="#5a3a24"/>';
    ab += ell(CX - 14, SURF - 14, 12, 4, "#fff", ' opacity=".55"'); if (mel) for (i = 0; i < 26; i++) fr += '<circle cx="' + f(CX - 40 + rnd(i * 3) * 80) + '" cy="' + f(SURF + rnd(i * 4) * 60) + '" r="2" fill="#1a0e08" opacity=".9"/>'; }
  // the strip: lifts the plug's top out, leaving the rest in the canal
  if (st) { var lift = 70 * st, top2 = SURF - lift;
    ab += solid([[-10, top2 - 26], [W + 10, top2 - 26], [W + 10, top2], [-10, top2]], STRIP, 2, 'bhs');
    for (i = 0; i < 80; i++) ab += line([[rnd(i) * W, top2 - 4 - rnd(i * 2) * 18], [rnd(i) * W + 10, top2 - 6 - rnd(i * 3) * 16]], "#cbc3b0", .8);
    ab += solid([[CX - 21, top2], [CX - 18, top2 + 34], [CX - 8, top2 + 42], [CX + 9, top2 + 41], [CX + 18, top2 + 34], [CX + 21, top2]], "#c7b888", 1.6) + '<rect x="' + (CX - 21) + '" y="' + f(top2) + '" width="42" height="12" fill="' + FIL + '"/>';
    ab += line([[CX + 2, top2 + 40], [CX + 2, top2 - 30]], "#5a3a28", 2.2); }
  // squeezing: the redness around, the fingertips pressing from above on both sides, sebum worm pushed out
  if (sq) { fr += ell(CX, 230, 190, 150, "url(#bhred)", ' opacity="' + f(sq) + '"');
    for (i = 0; i < 9; i++) { var rx = CX - 120 + i * 30; if (Math.abs(rx - CX) < 30) continue; fr += line([[rx, 200], [rx + 6, 240], [rx - 2, 270]], "#d34a3c", 1.6, ' opacity="' + f(.7 * sq) + '"'); }
    ab += '<path d="M' + f(CX - 10) + ' ' + SURF + ' C' + f(CX - 12) + ' ' + f(SURF - 40 * sq) + ' ' + f(CX + 40 * sq) + ' ' + f(SURF - 60 * sq) + ' ' + f(CX + 30 * sq) + ' ' + f(SURF - 90 * sq) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/>' +
          '<path d="M' + f(CX - 10) + ' ' + SURF + ' C' + f(CX - 12) + ' ' + f(SURF - 40 * sq) + ' ' + f(CX + 40 * sq) + ' ' + f(SURF - 60 * sq) + ' ' + f(CX + 30 * sq) + ' ' + f(SURF - 90 * sq) + '" stroke="#ead39a" stroke-width="16" fill="none" stroke-linecap="round"/>' + ell(CX + 30 * sq, SURF - 92 * sq, 7, 7, FIL); }
  // salicylic acid molecules on the surface and diving into the canal
  if (sal) for (i = 0; i < 10; i++) { var ph3 = ((t * .22 + i / 10) % 1), into = i < 5, mxp = into ? CX + Math.sin(i * 3 + t) * 8 : 40 + i * 100, myp = into ? lerp(SURF - 40, 330, ph3) : SURF - 30 - rnd(i) * 30; (myp < SURF ? 0 : 1) ? (fr += molecule(mxp, myp, .95, "sal", i * 50 + t * 30)) : (ab += molecule(mxp, myp, .95, "sal", i * 50 + t * 30)); }
  out += clipTo(FACE, fr);
  out += '<path d="M' + FACE.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<path d="M' + FACE.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#000" filter="url(#bhsol)" opacity=".5"/>' + ab;
  if (sq) out += fingertip(CX - 120 + 14 * sq, SURF - 30 + 6 * sq, 1.25, -16, false) + fingertip(CX + 120 - 14 * sq, SURF - 30 + 6 * sq, 1.25, 16, true) + arrow([[CX - 200, SURF - 120], [CX - 150, SURF - 50]], ORANGE, 4) + arrow([[CX + 200, SURF - 120], [CX + 150, SURF - 50]], ORANGE, 4);
  if (o.nomuscle) { out += '<circle cx="' + CX + '" cy="' + (SURF + 30) + '" r="52" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="8 6"/>' + line([[CX - 40, SURF - 10], [CX + 40, SURF + 70]], RED, 6) + line([[CX + 40, SURF - 10], [CX - 40, SURF + 70]], RED, 6); }
  return place(x, y, s, out);
}

// ════════ 5. THE ANALOGIES, each from a real object ══
// a pillar candle, lit: wax body with drips, the melt pool, the curled black wick, the flame (blue base, bright core,
// orange edge), the glow. o.cut: a cut-away of the wick showing the melted wax climbing it (arrows)
function candle(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, fw = 1 + Math.sin(t * 7) * .04 + Math.sin(t * 13) * .02;
  out += ell(0, 330, 150, 22, "#2a2016", ' opacity=".18" filter="url(#bhsoft8)"');
  out += ell(0, -230, 170, 170, "url(#bhglow)");
  var B = [[-110, -60], [-110, 300], [-80, 322], [0, 330], [80, 322], [110, 300], [110, -60]];
  out += '<path d="' + CR(B, false, .4) + ' Z" fill="url(#bhwax)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<path d="M-110 -60 L-110 300" stroke="url(#bhh)" stroke-width="0"/>' + hatchBand([[96, -40], [98, 120], [96, 300]], 18, .45);
  // drips down the side
  [[-70, 40], [-20, 90], [55, 60], [85, 20]].forEach(function (d, k) { out += solid([[d[0] - 9, -60], [d[0] - 8, -60 + d[1] * .6], [d[0] - 4, -60 + d[1]], [d[0] + 4, -60 + d[1] + 4], [d[0] + 8, -60 + d[1] * .7], [d[0] + 10, -60]], "#f7eccd", 1.4, 'bhs'); });
  // the top rim and the melt pool
  out += ell(0, -60, 110, 26, "#efe1bb", ' stroke="' + INK + '" stroke-width="2"') + ell(0, -56, 84, 17, "#f3d58f", ' stroke="#c9a85a" stroke-width="1.4"') + ell(-20, -60, 40, 6, "#fff", ' opacity=".6"');
  // the wick: black and curled at the end, glowing tip
  out += line([[0, -56], [1, -82], [4, -104], [10, -118]], "#1a120c", 6) + '<circle cx="11" cy="-120" r="4" fill="#ff8a3a"/>';
  // the flame
  var FLm = [[0, -70], [-26, -98], [-30, -140], [-18, -190], [2 * fw, -250 * fw], [20, -186], [30, -138], [26, -98]];
  out += '<path d="' + CR(FLm, true) + '" fill="url(#bhflame)" opacity=".95"/>' + ell(0, -92, 18, 14, "#5b8fd6", ' opacity=".7" filter="url(#bhsoft)"') + ell(0, -140, 10, 34, "#fffdf2", ' opacity=".85" filter="url(#bhsoft)"');
  if (o.cut) { out += '<circle cx="190" cy="40" r="96" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.6"/>';
    out += clipD('M286 40 A96 96 0 1 1 94 40 A96 96 0 1 1 286 40', '<rect x="94" y="-56" width="192" height="200" fill="#f3d58f"/>' + solid([[174, -60], [206, -60], [204, 150], [176, 150]], "#3a2a1e", 1.6) +
      Array.apply(null, Array(18)).map(function (_, k) { return line([[176 + (k % 2) * 28, -50 + k * 11], [206 - (k % 2) * 28, -42 + k * 11]], "#8a6a40", 3); }).join("") +
      [0, 1, 2].map(function (k) { var yy = 120 - ((t * 40 + k * 50) % 150); return ell(190, yy, 6, 9, "#ffe39a", ' stroke="#c99a37" stroke-width="1"'); }).join("") + arrow([[230, 110], [230, 0]], ORANGE, 4));
    out += line([[12, -60], [110, -8]], INK, 1.6); }
  return place(x, y, s, out);
}
// a kitchen tap (gooseneck, chrome) filling a glass; o.k: water level 0..1; the stream wobbles (alive)
function tapGlass(x, y, s, o) {
  o = o || {}; var t = now(), out = "", k = o.k == null ? .6 : o.k, i;
  // the tap: base on the counter, the riser, the gooseneck, the aerator, the lever
  out += '<rect x="-330" y="330" width="700" height="60" fill="#d9cdb6" stroke="' + INK + '" stroke-width="2"/>' + hatchBand([[-330, 386], [370, 386]], 8, .5);
  out += solid([[-250, 330], [-250, 300], [-200, 292], [-150, 300], [-150, 330]], "url(#bhchrome)", 2);
  out += '<path d="M-200 300 L-200 -60 C-200 -200 0 -200 10 -60 L10 -20" stroke="' + INK + '" stroke-width="46" fill="none" stroke-linecap="butt"/><path d="M-200 300 L-200 -60 C-200 -200 0 -200 10 -60 L10 -20" stroke="url(#bhchrome)" stroke-width="42" fill="none"/>';
  out += line([[-210, 280], [-210, -60], [-170, -150], [-90, -168]], "#fff", 5, ' opacity=".65"');
  out += solid([[-12, -24], [32, -24], [30, 4], [-10, 4]], "url(#bhchromey)", 2) + solid([[-180, 60], [-220, 40], [-300, 30], [-304, 44], [-220, 70], [-182, 84]], "url(#bhchromey)", 2);
  // the stream
  var wob = Math.sin(t * 9) * 1.5;
  out += '<path d="M-2 4 C' + f(-2 + wob) + ' 120 ' + f(4 - wob) + ' 200 2 ' + f(330 - 230 * k) + ' L18 ' + f(330 - 230 * k) + ' C' + f(16 + wob) + ' 200 ' + f(20 - wob) + ' 120 20 4 Z" fill="url(#bhwater)" stroke="#4f86a5" stroke-width="1.2"/>' + line([[4, 10], [6, 200]], "#fff", 2, ' opacity=".8"');
  // the glass: thick base, straight wall, the water inside with its meniscus, bubbles, refraction of the stream
  var G0 = [[-80, 100], [100, 100], [88, 326], [-68, 326]], wl = lerp(316, 120, k);
  out += ell(10, 330, 92, 12, "#2a2016", ' opacity=".2" filter="url(#bhsoft)"');
  out += '<path d="M-78 ' + f(wl) + ' L98 ' + f(wl) + ' L88 326 L-68 326 Z" fill="url(#bhwater)"/>' + ell(10, wl, 88, 9, "#cfe8f3", ' stroke="#4f86a5" stroke-width="1.4"');
  for (i = 0; i < 14; i++) { var by = wl + 10 + ((t * 60 + i * 37) % (316 - wl - 10)); out += '<circle cx="' + f(-50 + rnd(i) * 120) + '" cy="' + f(326 - (by - wl)) + '" r="' + f(1.5 + rnd(i * 2) * 3) + '" fill="#fff" opacity=".8"/>'; }
  out += '<path d="M' + G0.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#bhglass)" stroke="' + INK + '" stroke-width="2.2"/>' + ell(10, 100, 90, 10, "none", ' stroke="' + INK + '" stroke-width="2"') + '<path d="M-68 326 L88 326 L86 306 L-66 306 Z" fill="#cfe2ea" opacity=".6"/>';
  out += line([[-64, 120], [-56, 300]], "#fff", 6, ' opacity=".7"') + line([[78, 120], [70, 300]], "#fff", 2, ' opacity=".6"');
  if (o.loop) out += arrow([[150, 280], [200, 200], [170, 110], [120, 90]], ORANGE, 4) + arrow([[150, 120], [130, 200], [150, 270]], ORANGE, 4);
  return place(x, y, s, out);
}
// an apple cut in half (after a real cut apple): the red-green skin rim, the cream flesh, the core star with seeds and the
// vascular dots; o.brown 0..1 the cut face browning, edges first
function appleHalf(x, y, s, o) {
  o = o || {}; var out = "", i, b = o.brown || 0;
  var A = [[0, -150], [60, -166], [128, -128], [160, -40], [150, 70], [100, 150], [30, 170], [0, 156], [-30, 170], [-100, 150], [-150, 70], [-160, -40], [-128, -128], [-60, -166]];
  out += ell(0, 176, 150, 18, "#2a2016", ' opacity=".18" filter="url(#bhsoft8)"');
  out += solid(A, "#b8332a", 2.4);
  var IN = A.map(function (p) { return [p[0] * .93, p[1] * .93 + 4]; });
  var fl = '<path d="' + CR(IN, true) + '" fill="url(#bhapple)"/>';
  fl += line([[-40, -100], [0, -40], [40, -100]], "#e3cf90", 2) + line([[-40, 110], [0, 50], [40, 110]], "#e3cf90", 2);
  for (i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2; fl += '<circle cx="' + f(Math.cos(a) * 78) + '" cy="' + f(Math.sin(a) * 74 + 4) + '" r="2.6" fill="#c9b070"/>'; }
  // the core: a five-point star of seed chambers with the brown seeds
  var ST = []; for (i = 0; i < 10; i++) { var a2 = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 22 : 52; ST.push([Math.cos(a2) * rr, Math.sin(a2) * rr * .95 + 4]); }
  fl += shape(ST, "#efe2b3", 1.4);
  for (i = 0; i < 5; i++) { var a3 = i / 5 * Math.PI * 2 - Math.PI / 2; fl += '<g transform="translate(' + f(Math.cos(a3) * 34) + ' ' + f(Math.sin(a3) * 33 + 4) + ') rotate(' + f(a3 * 57.3 + 90) + ')">' + solid([[0, -14], [7, -4], [6, 8], [0, 12], [-6, 8], [-7, -4]], "#5a3418", 1.4) + ell(-2, -4, 2, 4, "#fff", ' opacity=".5"') + '</g>'; }
  // browning: patchy amber-brown from the rim inward
  if (b) { fl += '<path d="' + CR(IN, true) + '" fill="none" stroke="#9a6a32" stroke-width="' + f(60 * b) + '" opacity="' + f(.65 * b) + '" filter="url(#bhsoft8)"/>';
    for (i = 0; i < 40; i++) fl += ell(-130 + rnd(i * 3) * 260, -130 + rnd(i * 7) * 270, 10 + rnd(i) * 22, 8 + rnd(i * 2) * 14, "#a46d30", ' opacity="' + f(.35 * b) + '" filter="url(#bhsoft)"'); }
  fl += ell(-60, -70, 50, 30, "#fff", ' opacity=".35" filter="url(#bhsoft8)"');
  out += clipTo(IN, fl) + '<path d="' + CR(IN, true) + '" fill="none" stroke="#7a2a20" stroke-width="1.6"/>';
  // the stem and its little cavity
  out += line([[0, -150], [-4, -176], [6, -204]], "#5a3a20", 7) + ell(0, -150, 14, 5, "#7a2a20");
  return place(x, y, s, out);
}
// a cleanser / serum pump bottle (real proportions: the body, the shoulder, the ribbed collar, the pump head and nozzle), turned
// to its back label: the INCI list with salicylic acid and niacinamide marked. o.mark: 1 = salicylic, 2 = both
function bottle(x, y, s, o) {
  o = o || {}; var out = "", i;
  out += ell(0, 330, 120, 18, "#2a2016", ' opacity=".2" filter="url(#bhsoft8)"');
  var BD = [[-105, -150], [-108, 300], [-96, 326], [96, 326], [108, 300], [105, -150], [70, -196], [-70, -196]];
  out += '<path d="' + CR(BD, true, .35) + '" fill="url(#bhbottle)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += line([[-84, -140], [-86, 300]], "#fff", 8, ' opacity=".7"');
  // collar and pump
  out += solid([[-44, -196], [-44, -232], [44, -232], [44, -196]], "url(#bhcap)", 2);
  for (i = 0; i < 9; i++) out += line([[-40 + i * 10, -230], [-40 + i * 10, -198]], "#111", 1.2, ' opacity=".6"');
  out += solid([[-12, -232], [-12, -262], [12, -262], [12, -232]], "url(#bhchrome)", 1.6) + solid([[-36, -262], [-36, -290], [34, -290], [100, -286], [104, -276], [34, -268], [34, -262]], "url(#bhcap)", 2);
  // the label
  out += solid([[-88, -120], [88, -120], [88, 290], [-88, 290]], "#fbf8f0", 1.6, 'bhs');
  out += '<text x="0" y="-86" direction="ltr" text-anchor="middle" style="font:800 20px \'Noto Sans\';fill:#2a2016;letter-spacing:1px">INGREDIENTS</text>' + line([[-70, -74], [70, -74]], INK, 1.2);
  var ing = ["Aqua, Glycerin,", "Coco-Glucoside,", "Salicylic Acid,", "Niacinamide,", "Panthenol,", "Allantoin,", "Sodium Citrate,", "Citric Acid,", "Phenoxyethanol."];
  ing.forEach(function (w, k) { var yy = -48 + k * 30, hit = (w.indexOf("Salicylic") === 0 && o.mark) || (w.indexOf("Niacinamide") === 0 && o.mark === 2);
    if (hit) out += '<rect x="-80" y="' + (yy - 20) + '" width="160" height="27" rx="5" fill="' + (w.indexOf("Nia") === 0 ? "#9fc1de" : "#f2b48f") + '"/>';
    out += '<text x="-72" y="' + yy + '" direction="ltr" text-anchor="start" style="font:' + (hit ? 800 : 600) + ' 17px \'Noto Sans\';fill:#2a2016">' + w + '</text>'; });
  out += line([[-70, 236], [70, 236]], INK, 1) + '<text x="0" y="262" direction="ltr" text-anchor="middle" style="font:600 13px \'Noto Sans\';fill:#6d6a64">200 ml</text>';
  return place(x, y, s, out);
}
// a calendar page torn off (days later): binder rings, the red header, the day number
function drop(x, y, s, col, steam) { var out = solid([[0, -30], [14, -4], [16, 10], [8, 22], [-8, 22], [-16, 10], [-14, -4]], col, 2, 'bhv') + ell(-5, 4, 4, 7, "#fff", ' opacity=".7"');
  if (steam) for (var i = 0; i < 3; i++) out += line([[-14 + i * 14, -40], [-20 + i * 14, -56], [-12 + i * 14, -72], [-18 + i * 14, -88]], "#c9b6a6", 3, ' opacity=".8"');
  else out += solid([[26, -26], [50, -30], [54, -6], [30, -2]], "#e8f4fa", 1.6, 'bhv') + line([[30, -24], [46, -26]], "#fff", 2);
  return place(x, y, s, out); }
function calendar(x, y, s, day, label) {
  var out = solid([[-70, -60], [70, -60], [70, 80], [-70, 80]], "#fbf8f0", 2, 'bhs') + solid([[-70, -60], [70, -60], [70, -22], [-70, -22]], RED, 2);
  out += [-40, 0, 40].map(function (xx) { return '<rect x="' + (xx - 4) + '" y="-74" width="8" height="24" rx="4" fill="url(#bhchrome)" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("");
  out += '<text x="0" y="-33" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fff">' + (label || "يوم") + '</text><text x="0" y="56" text-anchor="middle" style="font:900 62px \'Noto Sans Arabic\';fill:#2a2016">' + day + '</text>';
  return place(x, y, s, out, -6);
}

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, PAPER: PAPER }, noseSide: noseSide, stripFlat: stripFlat, stripOnNose: stripOnNose,
  poreMacro: poreMacro, skinCut: skinCut, molecule: molecule, fingertip: fingertip, candle: candle, tapGlass: tapGlass, appleHalf: appleHalf, bottle: bottle,
  calendar: calendar, drop: drop, line: line, arrow: arrow, place: place, CX: CX, SURF: SURF };
})();
