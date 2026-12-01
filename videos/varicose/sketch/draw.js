/* «الدوالي» — the episode's own drawings (sketch style). Self-contained SVG builders, used by shots.js and review.html.
   Drawn after real references (../refs/SOURCES.md): the NIH/NHLBI «Varicose veins» plate (healthy vein with its valve vs
   a varicose vein with a leaky valve, stretched thin wall and bulging skin; where they show on the leg), the clinical photo
   «Varicose ASV» (Commons), and standard leg anatomy (great saphenous vein in front of the medial malleolus, up the inner
   calf, behind the inner knee, up the inner thigh to the groin; deep veins between the calf muscles and the tibia).
   Panel units: 640 × 786. */
var VZ = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#e8b49a", SKIND = "#cf9478", SKINL = "#f1cdb9", VEIN = "#56709e", VEIND = "#3c5482", VEINL = "#a9bbd8", WALL = "#c3cfe3",
    POOL = "#46467e", MUS = "#c46a5c", MUSD = "#9e4d43", MUSL = "#dc8f80", FAT = "#ece2bd", FATL = "#d8cb9c", BONE = "#f3ecd9", BONED = "#d9ccaa",
    ART = "#b8463a", TISSUE = "#f4dcc8";
function f(n) { return (+n).toFixed(1); }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function txt(s, x, y, size, col, anchor, wt) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (wt || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }
function tag(x, y, s, col, side, dy) {   // leader-line label: dot, line, word in a chip
  col = col || INK; side = side || 1; dy = dy == null ? -34 : dy; var tx = x + side * 60, ty = y + dy, w = s.length * 12.5 + 24;
  return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + col + '"/>' + line([[x, y], [tx, ty]], col, 1.6) +
    '<rect x="' + f(side > 0 ? tx : tx - w) + '" y="' + f(ty - 17) + '" width="' + f(w) + '" height="33" rx="7" fill="' + col + '"/>' +
    txt(s, side > 0 ? tx + w / 2 : tx - w / 2, ty + 7, 19, "#fbf8f1");
}
function arrowUp(x, y, L, col, w) { col = col || "#fbf8f1"; w = w || 14; return '<path d="M' + f(x - w * .45) + ' ' + f(y) + ' L' + f(x - w * .45) + ' ' + f(y - L + w) + ' L' + f(x - w) + ' ' + f(y - L + w) + ' L' + f(x) + ' ' + f(y - L) + ' L' + f(x + w) + ' ' + f(y - L + w) + ' L' + f(x + w * .45) + ' ' + f(y - L + w) + ' L' + f(x + w * .45) + ' ' + f(y) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>'; }
function arrowDown(x, y, L, col, w) { return '<g transform="rotate(180 ' + f(x) + ' ' + f(y - L / 2) + ')">' + arrowUp(x, y, L, col, w) + '</g>'; }
function cross(x, y, r, col) { col = col || ORANGE; return line([[x - r, y - r], [x + r, y + r]], col, 7) + line([[x + r, y - r], [x - r, y + r]], col, 7); }
function check(x, y, r, col) { col = col || "#4f8a7a"; return line([[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .8]], col, 7); }
function iconBox(x, y, w, h, inner, cap) {   // the analogy thumbnail in a corner, framed
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><rect width="' + w + '" height="' + h + '" fill="#f7f1e2" stroke="' + INK + '" stroke-width="2.4"/>' + inner + (cap ? txt(cap, w / 2, h - 12, 18, INK) : "") + '</g>';
}
// a soft path that wanders: base points + a sideways wiggle (amp, waves per 100 px)
function along(pts, n) { var out = []; for (var i = 0; i < pts.length - 1; i++) for (var j = 0; j < n; j++) { var t = j / n; out.push([lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]); } out.push(pts[pts.length - 1]); return out; }
function wiggle(pts, amp, freq, seed) { return pts.map(function (p, i) { if (i === 0 || i === pts.length - 1) return p; var a = amp * Math.sin(i * freq + (seed || 0)) * (.7 + .6 * rnd(i + (seed || 0))); return [p[0] + a, p[1] + amp * .25 * Math.cos(i * freq * 1.3)]; }); }
// a vein seen through the skin: dark rim, blue body, a pale highlight; w = width
function veinStroke(pts, w, o) {
  o = o || {}; var g = "";
  g += line(pts, o.rim || VEIND, w + 3.5, o.op ? ' opacity="' + o.op + '"' : "") + line(pts, o.col || VEIN, w, o.op ? ' opacity="' + o.op + '"' : "");
  if (w > 6) g += line(pts.map(function (p) { return [p[0] - w * .22, p[1] - w * .1]; }), VEINL, Math.max(1.5, w * .22), ' opacity="' + (o.op ? o.op * .9 : .9) + '"');
  return g;
}

/* ── the leg, inner (medial) side of the right leg, standing: groin at (x, y), down to the sole (~735 units), toes to the left.
   After the NIH plate's leg and real photos: the inner thigh, the knee's inner bump (medial condyle), the calf's inner bulge
   in its upper third, the narrow ankle with the inner ankle bone (medial malleolus), heel, arch and big toe.
   o.vein: "normal" | "varicose" | "closed" (after treatment); o.deep: the deep veins faintly through; o.stocking: 0..1;
   o.cath: 0..1 a laser fiber pulled through the saphenous vein (EVLA); o.op: vein opacity */
var LEG_F = [[-70, 0], [-80, 60], [-80, 140], [-76, 220], [-70, 290], [-76, 318], [-78, 348], [-70, 378], [-58, 405], [-52, 460], [-46, 540], [-42, 610], [-41, 645], [-50, 668], [-80, 690], [-122, 706], [-156, 714], [-170, 722], [-168, 732], [-120, 736], [-60, 737], [0, 736], [26, 730], [36, 712], [34, 690], [24, 662], [20, 630], [22, 590], [34, 530], [56, 470], [72, 424], [74, 392], [62, 356], [56, 330], [60, 300], [68, 240], [74, 160], [76, 80], [70, 20], [62, 0]];
// the great saphenous vein: in front of the inner ankle bone, up the inner calf, behind the inner knee, up the inner thigh, into the groin
var GSV = [[-34, 662], [-26, 615], [-15, 560], [-3, 500], [10, 440], [22, 392], [30, 348], [26, 300], [16, 240], [4, 170], [-10, 100], [-26, 40], [-38, 6]];
var LEGN = 0;
function legMedial(x, y, s, o) {
  o = o || {}; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">', t = now();
  g += shape(LEG_F, SKIN, 2.6);
  // shading: the back of the thigh and calf, under the heel; the inner knee's bump; the inner ankle bone; the arch
  g += '<path d="' + P([[62, 0], [70, 20], [76, 80], [74, 160], [68, 240], [60, 300], [56, 330], [62, 356], [74, 392], [72, 424], [56, 470], [34, 530], [22, 590], [20, 630], [24, 662], [34, 690], [36, 712], [26, 730], [0, 736], [8, 700], [6, 640], [6, 590], [20, 520], [40, 450], [50, 400], [36, 340], [44, 260], [52, 160], [50, 60], [44, 0]]) + ' Z" fill="' + SKIND + '" opacity=".33"/>';
  g += line([[-58, 300], [-40, 316], [-10, 322], [20, 314], [40, 296]], SKIND, 2, ' opacity=".8"') + line([[-64, 352], [-50, 372], [-30, 382]], SKIND, 1.8);   // the knee's inner bump, the kneecap's lower edge
  g += '<ellipse cx="-8" cy="664" rx="15" ry="13" fill="' + SKIND + '" opacity=".55"/>' + line([[-18, 652], [-6, 648], [6, 654]], INK, 1.2, ' opacity=".45"');   // inner ankle bone
  g += line([[-20, 736], [-50, 726], [-96, 726], [-120, 734]], SKIND, 2) + line([[-150, 712], [-146, 722]], INK, 1.2, ' opacity=".5"') + '<path d="M-170 722 q 2 -10 12 -10 q 4 6 0 12 z" fill="#f4d7c9" stroke="' + INK + '" stroke-width="1.2"/>';   // arch, toe crease, big toenail
  g += line([[44, 420], [30, 470], [14, 540]], SKIND, 1.8, ' opacity=".8"');
  g += line([[-76, 150], [-70, 152]], SKIND, 1.2) + line([[-44, 718], [-40, 712]], SKIND, 1.2) + line([[-36, 700], [-30, 694]], SKIND, 1.2) + line([[14, 728], [26, 716]], SKIND, 1.4);   // small creases: front of the ankle, the heel
  for (var hp = 0; hp < 18; hp++) { var hy = 420 + hp * 13, hx = -48 + (hy - 420) * .02 + 4 + rnd(hp) * 3; g += line([[hx, hy], [hx - 4, hy + 4]], "#b98a70", .9, ' opacity=".6"'); }   // fine hairs on the shin edge   // the calf's inner edge (gastrocnemius' inner head)
  if (o.deep) g += line(along([[-6, 700], [0, 560], [10, 430], [16, 340], [6, 200], [-14, 40], [-20, 0]], 1), "#7d8fb0", 7, ' opacity=".35" stroke-dasharray="10 9"');
  // the vein (kept inside the leg's outline)
  var cid = 'lc' + (LEGN++); g += '<clipPath id="' + cid + '"><path d="' + P(LEG_F) + ' Z"/></clipPath><g clip-path="url(#' + cid + ')">';
  var vein = along(GSV, 6), op = o.op == null ? 1 : o.op;
  if (o.vein === "varicose") {
    var tw = vein.map(function (p, i) { var calf = clamp((p[1] - 360) / 60) * clamp((640 - p[1]) / 60), th = clamp((p[1] - 120) / 80) * clamp((300 - p[1]) / 60) * .45; var a = (calf + th) * 13 * Math.sin(i * .9); return [p[0] + a, p[1]]; });
    g += veinStroke(vein.filter(function (p) { return p[1] < 360 && p[1] > 300 || p[1] > 640; }).length ? along(GSV, 6) : vein, 5, { op: .45 });
    g += veinStroke(tw, 11, { op: op });
    // tributaries twisting off the calf (as on the NIH plate and the photo)
    [[[12, 450], [44, 470], [30, 500], [58, 528], [40, 560]], [[-8, 520], [-36, 540], [-20, 566], [-40, 594]], [[22, 400], [52, 410], [46, 436]]].forEach(function (b, k) { g += veinStroke(wiggle(along(b, 3), 2.5, 1.4, k), 6, { op: op }); });
    // the knots: lumps raised under the skin, with a skin highlight
    tw.forEach(function (p, i) { if (i % 4 === 1 && p[1] > 390 && p[1] < 620) { var r = 7 + 2.5 * rnd(i) + .8 * Math.sin(t * 2 + i); g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r) + '" ry="' + f(r * 1.25) + '" fill="' + VEIN + '" stroke="' + VEIND + '" stroke-width="2" opacity="' + op + '"/><path d="M' + f(p[0] - r * .5) + ' ' + f(p[1] - r * .6) + ' q ' + f(r * .4) + ' ' + f(-r * .4) + ' ' + f(r * .9) + ' 0" stroke="' + SKINL + '" stroke-width="2" fill="none" opacity="' + op + '"/>'; } });
    g += '<ellipse cx="-6" cy="640" rx="34" ry="44" fill="#a0694c" opacity=".22"/><ellipse cx="2" cy="660" rx="20" ry="22" fill="#8a5a40" opacity=".18"/>';   // brownish staining low on the inner ankle
    // fine spider veins near the ankle
    for (var sp = 0; sp < 5; sp++) { var sx = -30 + sp * 9, sy = 600 + rnd(sp) * 30; g += line([[sx, sy], [sx + 6, sy + 8], [sx + 2, sy + 16]], "#8a6aa8", 1.3, ' opacity=".7"'); }
  } else if (o.vein === "closed") {
    g += line(vein, "#b9a7a0", 5, ' stroke-dasharray="3 7" opacity=".9"');
  } else if (o.vein !== "none") {
    g += veinStroke(vein, 6, { op: .55 * op });
    if (o.valveTicks) GSV.slice(1, -1).forEach(function (p, i) { if (i % 2 === 0) g += line([[p[0] - 7, p[1] + 6], [p[0], p[1] - 2], [p[0] + 7, p[1] + 6]], "#fbf8f1", 2, ' opacity=".9"'); });
  }
  g += '</g>';
  if (o.cath != null) {   // EVLA: entry near the knee, the fiber runs up inside the vein; the stretch below the glowing tip is shut
    var k = clamp(o.cath), entry = [24, 420], up = along(GSV.slice(4), 6).filter(function (p) { return p[1] <= 420; }), tipI = Math.round(lerp(up.length - 4, 2, k));
    var path = [entry].concat(up.slice(0).reverse()).reverse();   // groin → entry
    var tipP = up[Math.max(0, Math.min(up.length - 1, up.length - 1 - tipI))];
    var below = up.filter(function (p) { return p[1] >= tipP[1]; });
    g += line(below, "#b9a7a0", 9, ' opacity=".95"') + line(below, "#e4d6cc", 4);
    g += line([[90, 470], entry].concat(below.slice().reverse()), "#2f3238", 3.2);   // the fiber in its sheath
    var pr = [-40, 150];   // the ultrasound probe held on the inner thigh, its beam fanning over the vein
    g += '<path d="M' + f(pr[0] - 4) + ' ' + f(pr[1] - 30) + ' L' + f(pr[0] + 60) + ' ' + f(pr[1] - 70) + ' L' + f(pr[0] + 60) + ' ' + f(pr[1] + 10) + ' Z" fill="#cfe6f0" opacity=".45"/>';
    g += '<g transform="rotate(-15 ' + pr[0] + ' ' + pr[1] + ')"><rect x="' + (pr[0] - 70) + '" y="' + (pr[1] - 20) + '" width="64" height="26" rx="8" fill="#e9e6de" stroke="' + INK + '" stroke-width="2"/><rect x="' + (pr[0] - 10) + '" y="' + (pr[1] - 24) + '" width="10" height="34" rx="3" fill="#5b5f66" stroke="' + INK + '" stroke-width="1.6"/></g>' + line([[pr[0] - 70, pr[1] - 8], [pr[0] - 110, pr[1] - 30], [pr[0] - 140, pr[1] - 80]], "#5b5f66", 4);
    g += '<circle cx="' + f(tipP[0]) + '" cy="' + f(tipP[1]) + '" r="' + f(16 + 3 * Math.sin(t * 6)) + '" fill="' + ORANGE + '" opacity=".35"/><circle cx="' + f(tipP[0]) + '" cy="' + f(tipP[1]) + '" r="6" fill="#f6c27a" stroke="' + ORANGE + '" stroke-width="2"/>';
  }
  if (o.stocking) {   // a medical compression stocking from the toes to below the knee, a band at the top
    var k2 = clamp(o.stocking), topY = lerp(736, 382, k2);
    g += '<clipPath id="stk"><rect x="-200" y="' + f(topY) + '" width="400" height="400"/></clipPath><g clip-path="url(#stk)">' + shape(LEG_F, "#e2c9a6", 2.6) +
      '<path d="' + P([[34, 690], [24, 662], [20, 630], [22, 590], [34, 530], [56, 470], [72, 424], [74, 392], [50, 400], [40, 450], [20, 520], [6, 590], [6, 640], [8, 700]]) + ' Z" fill="#c8ab84" opacity=".5"/>';
    for (var r2 = 400; r2 < 736; r2 += 9) g += line([[-90, r2], [90, r2]], "#cdb28d", 1, ' opacity=".7"');
    for (var c2 = -60; c2 < 60; c2 += 12) g += line([[c2, 400], [c2 + 6, 560], [c2 * .6, 700]], "#d6bd98", 1, ' opacity=".8"');
    g += '<path d="' + P([[6, 690], [30, 680], [36, 712], [26, 730], [4, 734]]) + ' Z" fill="#c2a27a" opacity=".7"/>' + line([[-150, 712], [-140, 736]], "#a88c66", 2);
    g += '</g>' + (k2 > .96 ? '<path d="M-58 382 L74 386 L74 404 L-56 402 Z" fill="#c8ab84" stroke="' + INK + '" stroke-width="2"/>' + (function () { var z = ""; for (var q = -50; q < 70; q += 8) z += line([[q, 386], [q + 4, 402]], "#a88c66", 1); return z; })() : "");
  }
  return g + '</g>';
}

/* ── a vein cut open lengthwise, after the NIH plate: wall, the blue blood inside, valves as two thin leaflets growing from
   the wall and pointing up. cx = centre, y0 top, h height, w lumen width. valves [{y, state: open | closed | leaky}];
   o.bulge: 0..1 the wall stretched out below a leaky valve; o.flow: "up" | "back"; o.skin: the skin edge on the right */
function veinCut(cx, y0, h, w, o) {
  o = o || {}; var t = now(), g = "", B = o.bulge || 0, n = 40;
  var half = function (y) { var r = w / 2; (o.valves || []).forEach(function (v) { var d = (y - v.y) / 34; r += 9 * Math.exp(-d * d); }); if (B) { var c = o.bulgeY || (y0 + h * .62), d2 = (y - c) / (h * .2); r += B * w * .75 * Math.exp(-d2 * d2); } return r; };
  var L = [], R = [], Li = [], Ri = [], wall = 12 - 5 * B;
  for (var i = 0; i <= n; i++) { var y = y0 + h * i / n, r = half(y), sway = B ? B * 10 * Math.sin(i * .5) : 0; L.push([cx - r - wall + sway * .3, y]); R.push([cx + r + wall + sway, y]); Li.push([cx - r + sway * .3, y]); Ri.push([cx + r + sway, y]); }
  if (o.skin) {   // the skin and the fat beside it; over a bulge the skin bulges too («Haut wölbt sich»)
    var sk = []; for (var j = 0; j <= n; j++) { var yy = y0 + h * j / n; sk.push([Math.max(cx + w / 2 + 44, R[j][0] + 22), yy]); }
    var off = function (d) { return sk.map(function (p) { return [p[0] + d, p[1]]; }); }, band = function (a1, a2, col) { return '<path d="' + P(a1) + ' L' + P(a2.slice().reverse()).slice(1) + ' Z" fill="' + col + '"/>'; };
    var fatL = off(-10), derm = off(70), epi = off(96), surf = off(108);
    g += band(fatL, derm, FAT);
    for (var fc = 0; fc < 14; fc++) { var fy = y0 + 30 + fc * h / 14, fxp = sk[Math.min(n, Math.round(fc * n / 14))][0]; g += '<circle cx="' + f(fxp + 18 + (fc % 2) * 22) + '" cy="' + f(fy) + '" r="' + f(12 + rnd(fc) * 5) + '" fill="#f4ecd0" stroke="' + FATL + '" stroke-width="1.6"/>'; }
    g += band(derm, epi, "#efc4b4") + band(epi, surf, "#d9907d") + line(derm, "#e2ad9c", 2) + line(epi, "#c27a68", 1.6) + line(surf, INK, 2.6) + line(fatL, FATL, 2);
  }
  g += '<path d="' + P(L) + ' L' + P(R.slice().reverse()).slice(1) + ' Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="' + P(Li) + ' L' + P(Ri.slice().reverse()).slice(1) + ' Z" fill="' + (B ? mix(VEIN, POOL, B * .6) : VEIN) + '"/>';
  g += line(Li, VEIND, 2) + line(Ri, VEIND, 2);
  if (o.flow === "none") o.flowSkip = true;
  // the wall's layers: a thin shiny lining inside, fibres outside
  g += line(Li.map(function (p) { return [p[0] - 3.5, p[1]]; }), "#e8eef7", 1.6) + line(Ri.map(function (p) { return [p[0] + 3.5, p[1]]; }), "#e8eef7", 1.6);
  for (var fb = 0; fb < n; fb += 2) { g += line([[L[fb][0] + 2, L[fb][1]], [L[fb][0] + 6, L[fb][1] + 8]], "#9fb0cc", 1.1) + line([[R[fb][0] - 2, R[fb][1]], [R[fb][0] - 6, R[fb][1] + 8]], "#9fb0cc", 1.1); }
  // the blood: red cells (discs with a pale dip) carried up the middle, or sliding back down and swirling under a bad valve
  var cells = o.flowSkip ? 10 : 22;
  for (var k = 0; k < cells; k++) {
    var sp = o.flowSkip ? 0 : (o.flow === "back" ? .18 : .32), u = ((t * sp + rnd(k + 3)) % 1), yc = o.flow === "back" ? lerp(y0 + 10, y0 + h - 10, u) : lerp(y0 + h - 10, y0 + 10, u);
    var hr = half(yc), xc = cx + (rnd(k) - .5) * 1.5 * hr + (o.flow === "back" ? hr * .35 * Math.sin(u * 14 + k) : 0), ang = (rnd(k + 7) - .5) * 120 + (o.flow === "back" ? u * 300 : 0);
    if (o.flowSkip && (k % 2)) yc = (o.valves && o.valves[0] ? o.valves[0].y : y0) + 40 + rnd(k) * 60;
    g += '<g transform="translate(' + f(xc) + ' ' + f(yc) + ') rotate(' + f(ang) + ')"><ellipse rx="10" ry="6" fill="#9c3f52" stroke="#5e1f30" stroke-width="1.3"/><ellipse rx="4.5" ry="2.4" fill="#c86e7c"/></g>';
  }
  if (!o.flowSkip) for (var ar = 0; ar < 3; ar++) { var ua = ((t * .3 + ar / 3) % 1), ya = o.flow === "back" ? lerp(y0 + 60, y0 + h - 60, ua) : lerp(y0 + h - 60, y0 + 60, ua); g += o.flow === "back" ? '<path d="M' + f(cx - 10) + ' ' + f(ya - 8) + ' L' + f(cx) + ' ' + f(ya + 6) + ' L' + f(cx + 10) + ' ' + f(ya - 8) + '" stroke="#fbf8f1" stroke-width="4" fill="none" opacity=".85"/>' : '<path d="M' + f(cx - 10) + ' ' + f(ya + 8) + ' L' + f(cx) + ' ' + f(ya - 6) + ' L' + f(cx + 10) + ' ' + f(ya + 8) + '" stroke="#fbf8f1" stroke-width="4" fill="none" opacity=".85"/>'; }
  // the valves: two leaflets, each from the wall up and in; open = against the wall, closed = tips meet, leaky = a gap
  (o.valves || []).forEach(function (v) {
    var r = half(v.y), st = v.state || "open", reach = st === "closed" ? r - 1 : st === "leaky" ? r * .5 : r * .3, lift = st === "closed" ? 30 : 56, fl = st === "leaky" ? 6 * Math.sin(t * 3) : 0;
    [-1, 1].forEach(function (sd) {
      var base = [cx + sd * r, v.y + 34], tip = [cx + sd * (r - reach), v.y - lift + fl * sd], mid = [cx + sd * (r - reach * .45), v.y + 4];
      g += '<path d="M' + f(base[0]) + ' ' + f(base[1]) + ' Q' + f(mid[0]) + ' ' + f(mid[1] + 6) + ' ' + f(tip[0]) + ' ' + f(tip[1]) + ' Q' + f(mid[0] + sd * 12) + ' ' + f(mid[1] - 6) + ' ' + f(base[0]) + ' ' + f(base[1] - 26) + ' Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
      if (st === "closed") g += '<path d="M' + f(base[0] - sd * 2) + ' ' + f(base[1] - 14) + ' Q' + f(mid[0]) + ' ' + f(mid[1] - 2) + ' ' + f(tip[0]) + ' ' + f(tip[1] + 4) + '" stroke="' + POOL + '" stroke-width="5" fill="none" opacity=".55"/>';   // blood held in the pocket
    });
  });
  return g;
}
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); }).join(""); }

/* ── the calf pump: the lower leg cut open from the side (knee at the top, heel at the bottom, front to the left): skin,
   the shin bone (tibia) in front, the calf muscles (gastrocnemius over soleus) behind, and the deep vein between them with
   two valves. k: 0 relaxed .. 1 squeezed (the muscle shortens and bulges, the vein is pressed thin, blood goes up) */
function calfPump(x, y, s, k) {
  var t = now(), g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">', b = k * 22;
  var out = [[-80, 0], [-84, 120], [-78, 260], [-66, 400], [-58, 520], [-56, 600], [40, 600], [60, 540], [86 + b * .3, 420], [118 + b, 260], [120 + b * .6, 150], [96, 40], [92, 0]];
  var inn = out.map(function (p, i) { return [p[0] + (p[0] < 0 ? 9 : -12), p[1] + (i === 0 || i === out.length - 1 ? 0 : 0)]; });
  g += shape(out, "#d9907d", 2.6) + '<path d="' + P(inn) + ' Z" fill="' + FAT + '"/>';   // skin, then the fat under it
  for (var fc = 0; fc < 16; fc++) { var fy = 40 + fc * 34, fx = 66 + 50 * Math.sin(fy / 190) + (fc % 2) * 6 + b * .5 * Math.sin(fy / 190); g += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(7 + rnd(fc) * 3) + '" fill="#f4ecd0" stroke="' + FATL + '" stroke-width="1.2"/>'; }
  // the shin bone (tibia) in front with its marrow line, the thin fibula behind it
  g += '<path d="' + P([[-62, 6], [-66, 130], [-60, 260], [-48, 400], [-42, 520], [-40, 596], [-20, 596], [-22, 520], [-30, 400], [-40, 260], [-44, 130], [-40, 6]]) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/>';
  g += line([[-52, 40], [-54, 200], [-44, 380], [-34, 560]], BONED, 2.5) + '<path d="' + P([[-30, 30], [-26, 200], [-14, 400], [-6, 560], [2, 560], [-6, 400], [-18, 200], [-22, 30]]) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6"/>';
  // the calf muscles: soleus (deep, flat) under gastrocnemius (the big belly that bulges when it works), fibres down to the Achilles tendon
  var sol = [[20, 60], [44, 80], [60 + b * .4, 200], [56 + b * .4, 360], [40, 470], [26, 500], [14, 400], [12, 220]];
  g += shape(sol, mix(MUSD, "#7e3a33", k * .4), 1.8);
  var gas = [[34, 8], [84, 40], [106 + b * .8, 150], [106 + b, 260], [78 + b * .4, 400], [46, 500], [30, 590], [20, 590], [28, 500], [52, 400], [62 + b * .6, 260], [58 + b * .5, 150], [44, 60]];
  g += shape(gas, mix(MUS, MUSD, k * .45), 2.2);
  for (var i = 0; i < 7; i++) g += line([[42 + i * 7, 26 + i * 5], [62 + i * 6 + b * .7, 170], [58 + i * 3 + b * .4, 330], [36 + i * 1.5, 500]], MUSL, 1.5, ' opacity=".75"');
  for (var i2 = 0; i2 < 3; i2++) g += line([[24 + i2 * 9, 90], [30 + i2 * 9 + b * .3, 260], [22 + i2 * 7, 440]], "#b45a4e", 1.3, ' opacity=".8"');
  g += '<path d="' + P([[24, 470], [40, 500], [30, 590], [14, 590], [16, 500]]) + ' Z" fill="#ecdcc0" stroke="' + INK + '" stroke-width="1.6"/>' + line([[22, 500], [22, 584]], "#d6c3a0", 1.2);   // the Achilles tendon
  // the deep vein between bone and muscle, pressed thin when the muscle squeezes; an artery beside it
  var vw = lerp(28, 12, k), vx = function (yy) { return 2 + 8 * Math.sin(yy / 160); };
  g += line([[vx(0) - 16, 0], [vx(300) - 18, 300], [vx(590) - 16, 590]], ART, 6) + line([[vx(0) - 16, 0], [vx(300) - 18, 300], [vx(590) - 16, 590]], "#d97a6c", 2);
  var Lv = [], Rv = []; for (var yy = 0; yy <= 590; yy += 20) { var ww = vw * (yy > 140 && yy < 440 ? 1 : 1.3); Lv.push([vx(yy) - ww / 2, yy]); Rv.push([vx(yy) + ww / 2, yy]); }
  g += '<path d="' + P(Lv) + ' L' + P(Rv.slice().reverse()).slice(1) + ' Z" fill="' + VEIN + '" stroke="' + VEIND + '" stroke-width="2"/>';
  // the superficial vein in the fat at the back, joined to the deep one by a perforator vein (its own valve)
  var sv = function (yy) { return 84 + 46 * Math.sin(yy / 190) + b * .55 * Math.sin(yy / 190); }, sp = [];
  for (var y2 = 10; y2 <= 590; y2 += 20) sp.push([sv(y2) + 8, y2]);
  g += line(sp, VEIND, 9) + line(sp, VEIN, 6);
  g += line([[sv(300) + 6, 300], [60 + b * .5, 320], [vx(330) + 8, 336]], VEIND, 8) + line([[sv(300) + 6, 300], [60 + b * .5, 320], [vx(330) + 8, 336]], VEIN, 5);
  // valves: the upper one open (blood goes through), the lower one shut (nothing falls back)
  [[120, 1], [480, 0]].forEach(function (q) { var yv = q[0], cx = vx(yv), r = vw * .62; [-1, 1].forEach(function (sd) { var tip = q[1] ? [cx + sd * (r - 4), yv - 24] : [cx + sd * 1, yv - 12]; g += line([[cx + sd * r, yv + 8], tip], WALL, 4.5) + line([[cx + sd * r, yv + 8], tip], INK, 1, ' opacity=".6"'); }); });
  // blood squeezed up: red cells running up the vein
  for (var j = 0; j < 9; j++) { var u = (t * (.2 + .5 * k) + j / 9) % 1, py = lerp(470, 20, u); g += '<ellipse cx="' + f(vx(py)) + '" cy="' + f(py) + '" rx="' + f(Math.min(7, vw * .3)) + '" ry="4" fill="#9c3f52" stroke="#5e1f30" stroke-width="1"/>'; }
  return g + '</g>';
}

/* ── the thigh cut across (from above, front at the top, inner side to the left): skin, fat, the muscle groups, the femur;
   the femoral artery and the big femoral vein deep between the muscles; the great saphenous vein small in the fat */
function thighSection(cx, cy, R) {
  var t = now(), g = "";
  g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + R + '" ry="' + (R * .92) + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (R - 12) + '" ry="' + (R * .92 - 12) + '" fill="' + FAT + '" stroke="' + FATL + '" stroke-width="2"/>';
  var M = R - 40, groups = [[-.15, -.62, .62, .4, "front"], [.5, .1, .42, .55, "out"], [.02, .62, .6, .36, "back"], [-.55, .08, .38, .5, "in"]];
  g += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="' + M + '" ry="' + (M * .9) + '" fill="' + MUS + '" stroke="' + INK + '" stroke-width="2"/>';
  // the fascia lines between the muscle groups
  g += line([[cx - M * .2, cy - M * .9], [cx - M * .1, cy - M * .3], [cx - M * .5, cy - M * .1], [cx - M * .98, cy - M * .05]], MUSD, 2.2) + line([[cx - M * .1, cy - M * .3], [cx + M * .4, cy - M * .2], [cx + M * .96, cy - M * .3]], MUSD, 2.2) +
       line([[cx - M * .5, cy - M * .1], [cx - M * .3, cy + M * .4], [cx - M * .5, cy + M * .78]], MUSD, 2.2) + line([[cx - M * .3, cy + M * .4], [cx + M * .3, cy + M * .3], [cx + M * .8, cy + M * .5]], MUSD, 2.2);
  for (var i = 0; i < 26; i++) { var a = rnd(i) * 6.28, r = (.25 + .7 * rnd(i + 9)) * M; g += '<circle cx="' + f(cx + Math.cos(a) * r) + '" cy="' + f(cy + 4 + Math.sin(a) * r * .9) + '" r="1.6" fill="' + MUSD + '" opacity=".5"/>'; }
  g += '<circle cx="' + f(cx + M * .12) + '" cy="' + f(cy + 4) + '" r="' + f(M * .2) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(cx + M * .12) + '" cy="' + f(cy + 4) + '" r="' + f(M * .09) + '" fill="' + BONED + '"/>';
  g += '<circle cx="' + f(cx + M * .05) + '" cy="' + f(cy + M * .62) + '" r="' + f(M * .07) + '" fill="#e9cf6a" stroke="' + INK + '" stroke-width="1.6"/>';   // the sciatic nerve at the back
  g += '<path d="' + P([[cx - M * .95, cy - M * .04], [cx - M * .7, cy - M * .5], [cx - M * .2, cy - M * .88], [cx - M * .16, cy - M * .3], [cx - M * .5, cy - M * .1]]) + ' Z" fill="' + MUSL + '" opacity=".35"/>';
  // deep: femoral vein (big) and artery, inner-front, between the muscle groups
  var dv = [cx - M * .42, cy - M * .22], pulse = 1 + .05 * Math.sin(t * 6);
  g += '<circle cx="' + f(dv[0] + M * .2) + '" cy="' + f(dv[1] - M * .08) + '" r="' + f(M * .085 * pulse) + '" fill="' + ART + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<ellipse cx="' + f(dv[0]) + '" cy="' + f(dv[1]) + '" rx="' + f(M * .14) + '" ry="' + f(M * .12) + '" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2"/>';
  // superficial: the great saphenous vein, small, in the fat on the inner side
  var sv = [cx - R + 24, cy - R * .12];
  g += '<circle cx="' + f(sv[0]) + '" cy="' + f(sv[1]) + '" r="7" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="1.8"/>';
  return { svg: g, deep: dv, sup: sv, R: R };
}

/* small sketch icons for the causes */
function iconFamily(x, y, s) {   // three heads joined by a family-tree line
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + line([[-60, -10], [-60, 10], [60, 10], [60, -10]], INK, 2.4) + line([[0, 10], [0, 40]], INK, 2.4);
  if (typeof PERSON !== "undefined") {
    var C = PERSON.colors;
    g += PERSON.head([-60, -40], .9, 0, { face: { mouth: "smile" }, _of: { hair: "long", fem: true } }, Object.assign({}, C, { hair: "#7c7470", hairL: "#a49c96", lip: "#b8545c" }));
    g += PERSON.head([60, -40], .9, 0, { face: { mouth: "smile" } }, Object.assign({}, C, { hair: "#8a8580", hairL: "#aaa49e" }));
    g += PERSON.head([0, 72], .9, 0, { face: { mouth: "neutral", brows: "worried" }, _of: { hair: "long", fem: true } }, Object.assign({}, C, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" }));
  }
  return g + '</g>';
}
function iconClock(x, y, r) { var t = now(), a = t * .6; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + (function () { var s = ""; for (var i = 0; i < 12; i++) { var b = i * Math.PI / 6; s += line([[x + Math.cos(b) * r * .8, y + Math.sin(b) * r * .8], [x + Math.cos(b) * r * .92, y + Math.sin(b) * r * .92]], INK, 2); } return s; })() + line([[x, y], [x + Math.sin(a) * r * .7, y - Math.cos(a) * r * .7]], ORANGE, 3) + line([[x, y], [x + r * .45, y + r * .1]], INK, 3.5) + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>'; }
function iconScale(x, y, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - w * .25) + '" width="' + w + '" height="' + f(w * .62) + '" rx="12" fill="#e9e4da" stroke="' + INK + '" stroke-width="2.6"/><path d="M' + f(x - w * .28) + ' ' + f(y) + ' A ' + f(w * .28) + ' ' + f(w * .28) + ' 0 0 1 ' + f(x + w * .28) + ' ' + f(y) + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + line([[x, y], [x + w * .16, y - w * .18]], ORANGE, 3) + '<rect x="' + f(x - w * .4) + '" y="' + f(y + w * .12) + '" width="' + f(w * .3) + '" height="' + f(w * .18) + '" rx="5" fill="#cfc7b8"/><rect x="' + f(x + w * .1) + '" y="' + f(y + w * .12) + '" width="' + f(w * .3) + '" height="' + f(w * .18) + '" rx="5" fill="#cfc7b8"/>'; }
function iconHourglass(x, y, h) { var w = h * .55; return shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + 6, y], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - 6, y]], "#f7f1e2", 2.4) + shape([[x - w * .3, y + h * .3], [x + w * .3, y + h * .3], [x + w * .42, y + h * .47], [x - w * .42, y + h * .47]], "#d9b878", 1.4) + shape([[x - w * .25, y - h * .32], [x + w * .25, y - h * .32], [x + 3, y - 8], [x - 3, y - 8]], "#d9b878", 1.4) + line([[x - w * .65, y - h / 2], [x + w * .65, y - h / 2]], INK, 6) + line([[x - w * .65, y + h / 2], [x + w * .65, y + h / 2]], INK, 6); }
function iconPregnant(x, y, s) {   // a woman in profile, the belly round under a long top (outline drawing)
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">';
  g += shape([[-4, -150], [10, -150], [16, -128], [12, -108], [24, -96], [30, -70], [58, -50], [70, -18], [62, 14], [34, 30], [24, 60], [24, 120], [-14, 120], [-18, 60], [-22, 0], [-24, -60], [-18, -100], [-8, -110], [-12, -130]], "#d79b8e", 2.4);
  g += '<circle cx="2" cy="-140" r="22" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-20 -150 q 10 -26 34 -12 q -20 -4 -28 18 q -4 30 -8 46 q -8 -26 2 -52 z" fill="#3b2519"/>';
  g += line([[30, -40], [58, -24], [60, 4]], "#b57a6e", 1.6) + line([[-4, 120], [-4, 150]], INK, 6) + line([[16, 120], [16, 150]], INK, 6);
  return g + '</g>';
}
// a phone held up, its screen showing a profile bio with the link lit (the mid-video plug)
function phone(x, y, s, lit) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">';
  g += '<rect x="-46" y="-90" width="92" height="180" rx="14" fill="#23252b" stroke="' + INK + '" stroke-width="2.4"/><rect x="-40" y="-80" width="80" height="160" rx="8" fill="#fbf8f1"/>';
  g += '<circle cx="0" cy="-52" r="16" fill="#e6d2b8" stroke="' + INK + '" stroke-width="1.6"/>' + txt("إيه الحكاية؟", 0, -20, 11, INK) + line([[-28, -8], [28, -8]], "#cfc7b8", 4) + line([[-22, 2], [22, 2]], "#cfc7b8", 4);
  g += '<rect x="-34" y="14" width="68" height="22" rx="11" fill="' + (lit ? "#f2c230" : "#e9e4da") + '" stroke="' + INK + '" stroke-width="1.6"/>' + txt("🔗 اللينك", 0, 30, 11, INK);
  for (var i = 0; i < 6; i++) g += '<rect x="' + (-34 + (i % 3) * 24) + '" y="' + (44 + Math.floor(i / 3) * 18) + '" width="20" height="15" fill="#d9ccb0"/>';
  return g + '</g>';
}
function syringe(x, y, s, ang) {
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (ang || 0) + ') scale(' + s + ')">' + line([[0, 0], [0, 40]], "#8a8f98", 2) + '<rect x="-12" y="40" width="24" height="110" rx="4" fill="#eef3f6" stroke="' + INK + '" stroke-width="2"/><rect x="-10" y="70" width="20" height="78" fill="#d7e9c8" opacity=".8"/>' +
    [60, 80, 100, 120].map(function (q) { return line([[-12, q], [-4, q]], INK, 1.2); }).join("") + '<rect x="-20" y="150" width="40" height="8" rx="2" fill="#cfd4da" stroke="' + INK + '" stroke-width="1.6"/>' + line([[0, 158], [0, 200]], "#9aa0a8", 6) + '<rect x="-16" y="198" width="32" height="8" rx="2" fill="#cfd4da" stroke="' + INK + '" stroke-width="1.6"/></g>';
}
function pregnant(x, floorY, s) {   // a pregnant woman in profile from the shared kit, a hand under the belly
  if (typeof PERSON === "undefined") return "";
  var hipY = PERSON.sideHipY ? PERSON.sideHipY({ s: s }, floorY) : floorY - 208 * s;
  return PERSON.side({ x: x, y: hipY, s: s, dir: 1, outfit: { base: "woman", colors: { shirt: "#d79b8e", shirtD: "#b57a6e" } }, belly: 1, lean: -4,
    arms: [{ sh: -6, el: 62, hand: "flat" }, { sh: -4, el: 8, hand: "relaxed" }], face: { mouth: "smile" } }).svg;
}
return { legMedial: legMedial, syringe: syringe, pregnant: pregnant, veinCut: veinCut, calfPump: calfPump, thighSection: thighSection, iconFamily: iconFamily, iconClock: iconClock, iconScale: iconScale,
  iconHourglass: iconHourglass, iconPregnant: iconPregnant, phone: phone, tag: tag, txt: txt, line: line, shape: shape, arrowUp: arrowUp, arrowDown: arrowDown,
  cross: cross, check: check, iconBox: iconBox, veinStroke: veinStroke, along: along, wiggle: wiggle, mix: mix, GSV: GSV,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, SKIN: SKIN, SKIND: SKIND, VEIN: VEIN, VEIND: VEIND, VEINL: VEINL, POOL: POOL } };
})();
