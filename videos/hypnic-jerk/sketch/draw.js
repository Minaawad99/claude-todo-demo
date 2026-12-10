/* «نفضة النوم» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes
   from reference pictures (refs/SOURCES.md):
   - the brain in median sagittal section, every part placed from Gray's Anatomy fig. 720 (cerebrum with its gyri and
     sulci, corpus callosum, septum, thalamus, hypothalamus with the pituitary, midbrain, pons, medulla, cerebellum with its
     folia and arbor vitae, spinal cord);
   - the leg muscles from Gray 434 / 437 / 439 (quadriceps, hamstrings, gastrocnemius, soleus, tibialis, Achilles tendon,
     the sciatic nerve and its branches);
   - the diaphragm and ribs from Gray 391 / 1218; the heart in front view (atria, ventricles, aorta, pulmonary trunk,
     coronary vessels); a neuron;
   - the bed, tea glass, coffee cup and chair from stock photos (bed: Freepik «Individual bed with a pillow»; tea: «Glass
     of tea on white surface»; coffee: «Cup of hot turkish coffee with water»).
   People come from the shared kit (videos/_templates/people/person.js). Each drawing works in local units and is placed
   with (x, y, s). Self-contained: own defs and helpers. */
var HJ = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64", YEL = "#e2b23a";
var BR = "#dcaab0", BRD = "#b97f88", BRL = "#f0cfd2", WM = "#f5ece2", WMD = "#dccbb8", GM = "#b9a7a2", STEM = "#e8d6c8", STEMD = "#c7ad98",
    CBL = "#c99aa1", CBLD = "#a5737c", MUS = "#c4685a", MUSD = "#9a473c", MUSL = "#e08f7f", TEN = "#efe6d4", TEND = "#cdbd9e",
    NERVE = "#f0c94e", NERVED = "#c79e2a", SKIN = "#e0a98a", SKIND = "#c07f62", BONE = "#efe6d0", BONED = "#cbbd9c",
    WOOD = "#a8743f", WOODD = "#7a4f28", WOODL = "#c99560", SHEET = "#f6f3ec", SHEETD = "#d9d3c6", BLANK = "#8fa9c4", BLANKD = "#6a87a6",
    PILLOW = "#fbf8f1", PILLOWD = "#ddd6c8", UPH = "#d9cdb8", UPHD = "#b8aa92", HEART = "#c0504a", HEARTD = "#8e3430", FAT = "#ecd28a";
var DEFS = '<defs><pattern id="hjh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="hjhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="hjv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="hjs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="hjin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="hjglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6c35a" stop-opacity=".95"/><stop offset=".5" stop-color="#f0a040" stop-opacity=".45"/><stop offset="1" stop-color="#f0a040" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="hjglowb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9cc3e0" stop-opacity=".9"/><stop offset=".5" stop-color="#6f9cc0" stop-opacity=".4"/><stop offset="1" stop-color="#6f9cc0" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="hjwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99560"/><stop offset=".5" stop-color="#a8743f"/><stop offset="1" stop-color="#7a4f28"/></linearGradient>' +
  '<linearGradient id="hjglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".18" stop-color="#fff" stop-opacity=".75"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset=".82" stop-color="#fff" stop-opacity="0"/><stop offset=".92" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="hjtea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8641e"/><stop offset="1" stop-color="#7a2e0c"/></linearGradient>' +
  '<linearGradient id="hjcer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf9f4"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".75" stop-color="#ddd8ce"/><stop offset="1" stop-color="#b9b2a5"/></linearGradient>' +
  '<filter id="hjsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="hjsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="hjblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  if (pts.sq) { var q = pts.sq, r = q[4], x = q[0], y = q[1], w = q[2], h = q[3]; return "M" + f(x + r) + " " + f(y) + " H" + f(x + w - r) + " Q" + f(x + w) + " " + f(y) + " " + f(x + w) + " " + f(y + r) + " V" + f(y + h - r) + " Q" + f(x + w) + " " + f(y + h) + " " + f(x + w - r) + " " + f(y + h) + " H" + f(x + r) + " Q" + f(x) + " " + f(y + h) + " " + f(x) + " " + f(y + h - r) + " V" + f(y + r) + " Q" + f(x) + " " + f(y) + " " + f(x + r) + " " + f(y) + " Z"; }
  if (pts.poly) return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (closed ? " Z" : "");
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
function clipTo(pts, inner) { var id = "hjc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#hjh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'hjv') + ')" stroke="none"/>' + (id === 'hjin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#hjsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function R(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function rect(x, y, w, h, r) { r = r || 0; var a = [[x + r, y], [x + w - r, y], [x + w, y + r], [x + w, y + h - r], [x + w - r, y + h], [x + r, y + h], [x, y + h - r], [x, y + r]]; a.sq = [x, y, w, h, r]; return a; }
function poly(a) { a.poly = true; return a; }
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function T(x, y, txt, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + txt + '</text>'; }
function motion(x, y, a, n, len, col) { var s = ""; for (var i = 0; i < n; i++) { var aa = a + (i - (n - 1) / 2) * .32, r0 = 10, r1 = r0 + len * (i % 2 ? .75 : 1); s += '<path d="M' + f(x + Math.cos(aa) * r0) + ' ' + f(y + Math.sin(aa) * r0) + ' L' + f(x + Math.cos(aa) * r1) + ' ' + f(y + Math.sin(aa) * r1) + '" stroke="' + (col || INK) + '" stroke-width="3.2" stroke-linecap="round"/>'; } return s; }

/* ───────────── the bed, from the side (stock photo «Individual bed with a pillow»: wooden frame, upholstered headboard
   in a wooden surround, thick white mattress with piping and a side seam, a slatted base, short legs) ───────────── */
function bedBack(x0, fl, L, s) {   // headboard at x0, length L, floor fl; returns the mattress top y
  var legH = 26 * s, baseH = 34 * s, matH = 58 * s, top = fl - legH - baseH - matH, g = "";
  // headboard: wooden surround with an upholstered panel, buttons in the panel
  var hb = rect(x0 - 26 * s, top - 150 * s, 30 * s, 150 * s + matH + baseH + legH, 6 * s);
  g += solid(hb, WOOD, 2.2) + line([[x0 - 18 * s, top - 140 * s], [x0 - 18 * s, fl - 6 * s]], WOODL, 2, ' opacity=".6"');
  for (var i = 0; i < 5; i++) g += line([[x0 - 22 * s + i * 5 * s, top - 140 * s + rnd(i) * 30 * s], [x0 - 22 * s + i * 5 * s + 2, fl - 40 * s - rnd(i + 3) * 40 * s]], WOODD, 1, ' opacity=".35"');
  var panel = rect(x0 + 4 * s, top - 128 * s, 14 * s, 128 * s + 6 * s, 5 * s);
  g += solid(panel, UPH, 1.8);
  for (var j = 0; j < 4; j++) g += '<circle cx="' + f(x0 + 11 * s) + '" cy="' + f(top - 110 * s + j * 30 * s) + '" r="' + f(2.6 * s) + '" fill="' + UPHD + '" stroke="' + INK + '" stroke-width="1"/>';
  // base: wooden side rail with grain, slats peeking, legs
  var rail = rect(x0, fl - legH - baseH, L, baseH, 4 * s);
  g += solid(rail, WOOD, 2.2);
  for (var k = 0; k < 7; k++) { var yy = fl - legH - baseH + 6 * s + k * 4 * s; g += line([[x0 + 8 * s, yy + rnd(k) * 2], [x0 + L * .4, yy - 1 + rnd(k + 9) * 3], [x0 + L - 10 * s, yy + rnd(k + 4) * 2]], WOODD, 1, ' opacity=".35"'); }
  g += line([[x0 + 4 * s, fl - legH - baseH + 3 * s], [x0 + L - 4 * s, fl - legH - baseH + 3 * s]], WOODL, 2, ' opacity=".8"');
  [x0 + 14 * s, x0 + L - 34 * s].forEach(function (lx) { g += solid(poly([[lx, fl - legH], [lx + 20 * s, fl - legH], [lx + 17 * s, fl], [lx + 3 * s, fl]]), WOODD, 2); });
  g += '<ellipse cx="' + f(x0 + L / 2) + '" cy="' + f(fl + 4 * s) + '" rx="' + f(L * .55) + '" ry="' + f(7 * s) + '" fill="#2a2016" opacity=".16"/>';
  // mattress: white, rounded corners, piping on top and bottom edges, a side seam with tufts, soft bulge
  var mt = [[x0 + 2 * s, top + 8 * s], [x0 + 10 * s, top], [x0 + L - 10 * s, top], [x0 + L, top + 8 * s], [x0 + L + 2 * s, top + matH * .5], [x0 + L, top + matH - 6 * s], [x0 + L - 8 * s, top + matH], [x0 + 8 * s, top + matH], [x0 + 2 * s, top + matH - 6 * s]];
  g += solid(mt, SHEET, 2.2, "hjs");
  g += line([[x0 + 10 * s, top + 4 * s], [x0 + L - 10 * s, top + 4 * s]], SHEETD, 2.2) + line([[x0 + 10 * s, top + matH - 5 * s], [x0 + L - 10 * s, top + matH - 5 * s]], SHEETD, 2.2);
  for (var q = 0; q < 9; q++) { var qx = x0 + 30 * s + q * (L - 60 * s) / 8; g += '<path d="M' + f(qx - 6 * s) + ' ' + f(top + matH * .5) + ' q' + f(6 * s) + ' ' + f(5 * s) + ' ' + f(12 * s) + ' 0" stroke="' + SHEETD + '" stroke-width="1.6" fill="none"/><circle cx="' + f(qx) + '" cy="' + f(top + matH * .5 + 1.5 * s) + '" r="' + f(1.8 * s) + '" fill="' + SHEETD + '"/>'; }
  g += hatchBand([[x0 + 14 * s, top + matH - 10 * s], [x0 + L - 14 * s, top + matH - 10 * s]], 8 * s, .5);
  return { svg: g, top: top };
}
function pillow(cx, top, s, squash) {   // a puffy pillow in side view, a seam line and the corner ears, dented by the head
  squash = squash || 0;
  var w = 96 * s, h = (34 - 6 * squash) * s, pts = [[cx - w / 2, top - 4 * s], [cx - w / 2 + 6 * s, top - h + 4 * s], [cx - w * .2, top - h - 2 * s], [cx, top - h + 6 * s * squash], [cx + w * .22, top - h - 2 * s], [cx + w / 2 - 6 * s, top - h + 4 * s], [cx + w / 2 + 2 * s, top - 4 * s], [cx + w * .2, top + 1 * s], [cx - w * .2, top + 1 * s]];
  return solid(pts, PILLOW, 2, "hjs") + line([[cx - w / 2 + 6 * s, top - h * .5], [cx - w * .1, top - h * .62], [cx + w / 2 - 6 * s, top - h * .5]], PILLOWD, 1.4) +
    line([[cx - w * .3, top - h * .2], [cx - w * .1, top - h * .3]], PILLOWD, 1.2) + line([[cx + w * .12, top - h * .25], [cx + w * .3, top - h * .18]], PILLOWD, 1.2);
}
/* the sleeper on his back in bed, head on the pillow to the left. o.k: 0 awake-ish .. 1 drifting off (eyes close, breath
   slows); o.jerk 0..1: the hypnic jerk (both legs kick up, the near arm flings, eyes snap open, the blanket jumps) */
function bedScene(cx, fl, s, o) {
  o = o || {}; var t = now(), J = o.jerk || 0, k = o.k == null ? 1 : o.k, L = 470 * s, x0 = cx - L / 2;
  var B = bedBack(x0, fl, L, s), top = B.top, g = B.svg;
  var hipX = x0 + 228 * s, hipY = top - 27 * s - J * 10 * s, br = (Math.sin(t * (1.6 - .5 * k)) + 1) / 2;
  var eyes = J > .15 ? 1.3 : lerp(.55, 0, k);
  var P = PERSON.side({ x: hipX, y: hipY, s: s * .86, dir: 1, rot: -90 - J * 6, outfit: { base: "home", colors: { shirt: "#7f9bb6", shirtD: "#5f7b96", pants: "#5b6472", pantsD: "#434b57" } }, breath: br,
    head: { tilt: J * -10 }, legs: [{ hip: 4 + J * 22, knee: 6 + J * 26, ankle: -8 - J * 14 }, { hip: 2 + J * 14, knee: 4 + J * 18, ankle: -6 - J * 10 }],
    arms: [{ sh: lerp(6, 80, J), el: lerp(10, 22, J), wrist: lerp(4, 0, J), hand: J > .3 ? "open" : "relaxed" }, { sh: 4 + J * 44, el: 8 + J * 26, hand: J > .3 ? "open" : "relaxed" }],
    face: { eyes: eyes, brows: J > .15 ? "raised" : "neutral", mouth: J > .15 ? "o" : "neutral", look: [0, -.3] } });
  var hd = P.joints.head, kn = P.joints.knee, an = P.joints.ankle;
  g += pillow(hd[0] - 4 * s, top + 2 * s, s, 1 - J * .4);
  g += P.svg;
  // the blanket over him from the chest down: follows the knees and feet, folds at the hips, hangs down over the side
  var chestX = hipX - 92 * s, toe = P.joints.toe, bp = [[chestX, top - 50 * s - J * 8 * s], [hipX - 40 * s, top - 52 * s - J * 8 * s], [hipX + 10 * s, top - 48 * s - J * 6 * s], [lerp(hipX, kn[0], .55), lerp(top - 50 * s, kn[1], .7) - 36 * s], [kn[0] - 6 * s, kn[1] - 22 * s], [kn[0] + 30 * s, kn[1] - 18 * s], [an[0] - 10 * s, an[1] - 24 * s], [toe[0] - 16 * s, toe[1] - 6 * s], [toe[0] + 4 * s, toe[1] - 12 * s], [toe[0] + 24 * s, toe[1] - 2 * s], [x0 + L + 2 * s, top - 4 * s], [x0 + L + 4 * s, top + 44 * s], [x0 + L - 40 * s, top + 52 * s], [chestX + 40 * s, top + 50 * s], [chestX - 4 * s, top + 30 * s]];
  g += solid(bp, BLANK, 2.2, "hjs");
  g += line([[chestX + 2 * s, top - 46 * s], [chestX + 6 * s, top + 20 * s]], BLANKD, 2) + line([[chestX - 2 * s, top - 50 * s - J * 8 * s], [hipX - 40 * s, top - 47 * s - J * 8 * s]], "#d7e2ee", 6, ' opacity=".9"');
  g += line([[hipX - 10 * s, top - 20 * s], [kn[0] - 20 * s, kn[1] + 6 * s]], BLANKD, 1.6) + line([[kn[0] + 20 * s, kn[1] + 4 * s], [an[0] - 10 * s, an[1] + 2 * s]], BLANKD, 1.6) +
    line([[hipX + 30 * s, top + 30 * s], [hipX + 60 * s, top + 10 * s], [hipX + 90 * s, top + 34 * s]], BLANKD, 1.4) + line([[x0 + L - 30 * s, top + 20 * s], [x0 + L - 20 * s, top + 56 * s]], BLANKD, 1.4);
  g += hatchBand([[chestX + 30 * s, top + 42 * s], [x0 + L - 30 * s, top + 44 * s]], 10 * s, .45);
  if (J > .1) g += motion(P.joints.wrist[0], P.joints.wrist[1], -1.9, 3, 26 * s) + motion(an[0] + 30 * s, an[1] - 20 * s, -1.2, 3, 26 * s) + motion(hd[0] - 20 * s, hd[1] - 30 * s, -2.4, 3, 20 * s);
  return { svg: g, head: hd, knee: kn, ankle: an, top: top, wrist: P.joints.wrist };
}

/* ───────────── the brain in median sagittal section, placed from Gray's Anatomy fig. 720 (image units, ~520 wide) ─────────────
   o.hi: names of parts to light up ("switch" = hypothalamus sleep switch, "stem" = brainstem waking network, "cortex",
   "motor" = the motor strip on top, "visual" = the dreaming visual cortex at the back); o.signal 0..1 runs a pulse down the
   brainstem into the cord; o.awake 0..1 lights a patch that stays awake; o.labels true adds the Latin-free Arabic names */
var BRN = {
  cer: [[72, 196], [76, 158], [92, 128], [116, 104], [150, 84], [190, 71], [232, 62], [276, 59], [322, 61], [366, 67], [410, 79], [454, 97], [494, 124], [528, 162], [558, 212], [578, 268], [587, 326], [584, 372], [568, 396], [536, 403], [500, 404], [462, 402], [420, 398], [372, 394], [330, 393], [292, 395], [258, 393], [226, 386], [196, 374], [172, 358], [152, 346], [122, 343], [94, 330], [78, 300], [71, 250]],
  cc: [[138, 250], [144, 228], [160, 210], [190, 197], [230, 187], [272, 184], [314, 190], [352, 205], [382, 226], [398, 250], [396, 268], [380, 276], [362, 268], [334, 252], [300, 240], [262, 232], [224, 230], [192, 236], [176, 250], [186, 262], [196, 272], [182, 278], [160, 276], [144, 266]],
  thal: [[226, 252], [254, 242], [288, 246], [314, 258], [322, 278], [306, 294], [276, 298], [246, 292], [226, 276]],
  hyp: [[214, 288], [236, 286], [256, 296], [262, 314], [250, 330], [230, 334], [214, 320], [208, 302]],
  pit: [[222, 340], [232, 336], [238, 348], [234, 362], [222, 366], [214, 356], [216, 344]],
  stem: [[270, 288], [300, 282], [330, 286], [346, 300], [348, 330], [346, 360], [340, 392], [336, 420], [330, 448], [326, 492], [294, 492], [288, 450], [278, 420], [258, 408], [246, 386], [242, 358], [248, 326], [256, 304]],
  pons: [[252, 318], [280, 308], [312, 312], [336, 326], [342, 360], [334, 392], [306, 410], [274, 408], [250, 390], [242, 356]],
  cbl: [[346, 300], [380, 284], [420, 288], [460, 302], [492, 328], [508, 366], [506, 404], [490, 434], [460, 456], [420, 466], [380, 460], [354, 444], [340, 418], [338, 380], [340, 338]]
};
function brain(cx, cy, s, o) {
  o = o || {}; var t = now(), hi = o.hi || [], g = "";
  function on(n) { return hi.indexOf(n) >= 0; }
  // the cerebrum: base, then gyri as lighter folds between dark sulci, offset inward from the outline, clipped
  var cer = BRN.cer, cxm = 330, cym = 250, sul = "";
  for (var r = 0; r < 10; r++) {
    var sc = 1 - (r + .5) * .066, pts = [];
    for (var i = 0; i < 90; i++) { var p = along(cer.concat([cer[0]]), i / 89), w = Math.sin(i * (1.3 + r * .21) + r * 2) * 6 + Math.sin(i * .37 + r) * 4; pts.push([cxm + (p[0] - cxm) * sc + w, cym + (p[1] - cym) * sc * .97 + w * .6]); }
    for (var sgm = 0; sgm < 13; sgm++) { var a0 = Math.floor(sgm * 7 + rnd(r * 13 + sgm) * 3), a1 = Math.min(89, a0 + 3 + Math.floor(rnd(r * 7 + sgm) * 5)); if (a1 - a0 < 3) continue; var seg = pts.slice(a0, a1);
      sul += line(seg.map(function (q) { return [q[0] + 2, q[1] + 2]; }), BRL, 3.2, ' opacity=".8"') + line(seg, BRD, 2.4) + line(seg, INK, 1.1, ' opacity=".55"'); }
  }
  // the medial named sulci: cingulate (around the callosum), central, parieto-occipital, calcarine
  var cing = BRN.cc.slice(0, 11).map(function (q) { return [cxm + (q[0] - cxm) * 1.16, 250 + (q[1] - 250) * 1.6 - 4]; });
  sul += line(cing, INK, 2.2) + line(cing.map(function (q) { return [q[0], q[1] + 3]; }), BRL, 2, ' opacity=".8"');
  sul += line([[318, 62], [326, 90], [320, 120], [330, 150]], INK, 2.2) + line([[468, 108], [452, 150], [446, 200], [430, 236]], INK, 2.2) + line([[548, 322], [500, 314], [456, 300], [428, 270]], INK, 2.2);
  var cerFill = solid(cer, BR, 2.6);
  g += cerFill + clipTo(cer, sul + '<path d="' + CR(cer, true) + '" fill="url(#hjhf)" opacity=".5"/>');
  g += hatchBand([[500, 392], [556, 380], [580, 330]], 14, .6) + hatchBand([[160, 350], [230, 384], [300, 392]], 12, .5);
  // corpus callosum: white matter with fibres fanning, the septum and fornix under it
  g += solid(BRN.cc, WM, 2.2, "hjs");
  for (var fb = 0; fb < 26; fb++) { var u = fb / 25, pa = along(BRN.cc.slice(0, 11), u), pb = along(BRN.cc.slice(11, 22).reverse(), u); g += line([pa, [lerp(pa[0], pb[0], .5), lerp(pa[1], pb[1], .5) - 1], pb], WMD, 1, ' opacity=".8"'); }
  g += solid([[196, 262], [230, 238], [270, 236], [262, 250], [230, 260], [206, 272]], "#e3d3cf", 1.6) + line([[230, 262], [262, 252], [300, 248], [330, 256], [356, 270]], WMD, 4) + line([[230, 262], [262, 252], [300, 248], [330, 256], [356, 270]], INK, 1.2);
  // thalamus (grey matter), third ventricle edge
  g += solid(BRN.thal, GM, 2, "hjs") + line([[240, 270], [270, 262], [300, 270]], "#8f7f7a", 1.4);
  // midbrain, pons (transverse fibres), medulla (vertical), spinal cord
  g += solid(BRN.stem, STEM, 2.2);
  g += clipTo(BRN.stem, (function () { var s2 = ""; for (var v = 0; v < 14; v++) s2 += line([[288 + v * 3.5, 400], [292 + v * 3, 440], [296 + v * 2.4, 492]], STEMD, 1, ' opacity=".8"'); return s2; })());
  g += solid(BRN.pons, "#efe2d4", 2, "hjs");
  for (var pl = 0; pl < 12; pl++) { var yy = 318 + pl * 7.6; g += line([[250 + Math.abs(pl - 6) * 1.6, yy], [292, yy - 3], [334 - Math.abs(pl - 6) * 1.4, yy + 1]], STEMD, 1.1); }
  g += line([[300, 288], [302, 300], [296, 312]], "#8f7f7a", 1.4) + '<circle cx="288" cy="296" r="5" fill="' + ORANGE + '" opacity=".5"/>';
  // hypothalamus, optic chiasm, pituitary on its stalk
  g += solid(BRN.hyp, "#d8b7b0", 1.8, "hjs") + line([[226, 334], [228, 338]], INK, 2) + solid(BRN.pit, "#cf9c8e", 1.8);
  g += solid([[196, 330], [214, 326], [218, 336], [200, 340]], "#efe0d0", 1.4);
  // cerebellum: folia as fine concentric lines, the white arbor vitae branching from the core
  g += solid(BRN.cbl, CBL, 2.4);
  var fol = "";
  for (var fr = 0; fr < 9; fr++) { var scl = 1 - fr * .1, pp = BRN.cbl.map(function (q, i) { return [418 + (q[0] - 418) * scl + Math.sin(i * 3 + fr) * 2, 378 + (q[1] - 378) * scl + Math.cos(i * 2 + fr) * 2]; }); fol += '<path d="' + CR(pp, true) + '" stroke="' + CBLD + '" stroke-width="1.3" fill="none"/>'; }
  var tree = "", core = [402, 372];
  for (var br = 0; br < 9; br++) { var ang = -2.6 + br * .62, L1 = 34 + rnd(br) * 10, m = [core[0] + Math.cos(ang) * L1, core[1] + Math.sin(ang) * L1], e = [core[0] + Math.cos(ang) * (L1 + 34), core[1] + Math.sin(ang) * (L1 + 34)];
    tree += line([core, m, e], "#fbf6ee", 4.2) + line([m, [m[0] + Math.cos(ang + .55) * 22, m[1] + Math.sin(ang + .55) * 22]], "#fbf6ee", 2.6) + line([m, [m[0] + Math.cos(ang - .5) * 20, m[1] + Math.sin(ang - .5) * 20]], "#fbf6ee", 2.4); }
  g += clipTo(BRN.cbl, fol + tree + '<ellipse cx="402" cy="372" rx="14" ry="9" fill="#fbf6ee"/>') + vol(BRN.cbl, "hjs");
  g += hatchBand([[420, 462], [470, 450], [500, 420]], 10, .55);
  // highlights for what the narrator is talking about
  var pulse = .65 + .35 * Math.sin(t * 4);
  if (on("switch")) g += '<circle cx="238" cy="306" r="' + f(36 + 4 * pulse) + '" fill="url(#hjglowb)"/>';
  if (on("stem")) g += '<ellipse cx="300" cy="340" rx="' + f(34 + 4 * pulse) + '" ry="' + f(62 + 4 * pulse) + '" fill="url(#hjglow)"/>';
  if (on("motor")) g += '<ellipse cx="330" cy="92" rx="' + f(56 + 5 * pulse) + '" ry="34" fill="url(#hjglow)"/>';
  if (on("visual")) g += '<ellipse cx="540" cy="310" rx="' + f(46 + 4 * pulse) + '" ry="70" fill="url(#hjglowb)"/>';
  if (o.awake) g += '<ellipse cx="300" cy="330" rx="' + f(50 * o.awake) + '" ry="' + f(80 * o.awake) + '" fill="url(#hjglow)" opacity="' + f(o.awake * pulse) + '"/>';
  if (o.signal != null) { var sp = [[330, 100], [328, 170], [310, 250], [300, 300], [306, 360], [308, 420], [310, 492], [310, 560]]; g += line(sp, ORANGE, 3, ' stroke-dasharray="6 6" opacity=".7"');
    for (var pq = 0; pq < 3; pq++) { var pt = along(sp, clamp(o.signal - pq * .08)); g += '<circle cx="' + f(pt[0]) + '" cy="' + f(pt[1]) + '" r="' + (7 - pq * 1.6) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + (1 - pq * .25) + '"/>'; } }
  // the spinal cord going on below the medulla
  g += solid([[294, 488], [326, 488], [325, 520], [324, 560], [310, 566], [296, 560], [295, 520]], STEM, 2) + line([[310, 492], [310, 558]], STEMD, 1.4);
  return place(cx, cy, s, '<g transform="translate(-330 -270)">' + g + '</g>');
}
// a brain point (image units of fig. 720) to panel coordinates, for labels
function brainPt(cx, cy, s, p) { return [cx + (p[0] - 330) * s, cy + (p[1] - 270) * s]; }

/* ───────────── a real wall rocker switch (three-quarter view): plate with screws, the rocker, two words ───────────── */
function rocker(cx, cy, s, k) {   // k 0 = «صاحي» pressed, 1 = «نايم» pressed
  var g = "", w = 120 * s, h = 170 * s;
  g += '<rect x="' + f(cx - w / 2 + 6 * s) + '" y="' + f(cy - h / 2 + 8 * s) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(14 * s) + '" fill="#2a2016" opacity=".18"/>';
  g += solid(rect(cx - w / 2, cy - h / 2, w, h, 14 * s), "#f4f1ea", 2.2, "hjs");
  [cy - h / 2 + 16 * s, cy + h / 2 - 16 * s].forEach(function (yy) { g += '<circle cx="' + f(cx) + '" cy="' + f(yy) + '" r="' + f(6 * s) + '" fill="#d9d4c8" stroke="' + INK + '" stroke-width="1.4"/><path d="M' + f(cx - 4 * s) + ' ' + f(yy) + ' h' + f(8 * s) + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
  var rw = 64 * s, rh = 100 * s, tilt = lerp(-1, 1, ease(k));
  g += solid(rect(cx - rw / 2 - 6 * s, cy - rh / 2 - 6 * s, rw + 12 * s, rh + 12 * s, 8 * s), "#d6d0c3", 1.6);
  // the rocker: the pressed half sits lower (darker), the other half stands out (lighter, with a shade under its edge)
  var topCol = tilt > 0 ? "#fbfaf6" : "#c9c1b2", botCol = tilt > 0 ? "#c9c1b2" : "#fbfaf6";
  g += solid(rect(cx - rw / 2, cy - rh / 2, rw, rh / 2, 6 * s), topCol, 1.8) + solid(rect(cx - rw / 2, cy, rw, rh / 2, 6 * s), botCol, 1.8);
  g += line([[cx - rw / 2, cy], [cx + rw / 2, cy]], INK, 2) + hatchBand([[cx - rw / 2 + 4 * s, cy + (tilt > 0 ? 6 : -6) * s], [cx + rw / 2 - 4 * s, cy + (tilt > 0 ? 6 : -6) * s]], 6 * s, .6);
  g += T(cx, cy - rh / 4 + 7 * s, "صاحي", 17 * s, tilt <= 0 ? ORANGE : GREY) + T(cx, cy + rh / 4 + 7 * s, "نايم", 17 * s, tilt > 0 ? BLUE : GREY);
  return g;
}

/* ───────────── the leg from the side with the skin cut open (Gray 434/437/439): muscles, tendons, the sciatic nerve ─────────────
   lying flat, hip on the left. o.tense 0..1: the muscles shorten and bulge, fibres darken, the foot pulls; o.signal 0..1
   pulses running down the nerve; o.relax: grey-blue tint, soft wavy fibres */
function legCut(cx, cy, s, o) {
  o = o || {}; var t = now(), ten = o.tense || 0, g = "", b = ten * 7;
  function S(p) { return [cx + p[0] * s, cy + p[1] * s]; }
  function Pm(a) { return a.map(S); }
  // the skin outline, lying on the back, hip on the left, toes up (side view of a real leg: full thigh tapering to the knee,
  // the shin bone straight under the front skin, the calf bulging behind, the slim ankle, heel, sole, arch and toes)
  var skin = Pm([[-270, -64], [-190, -66], [-110, -58], [-50, -46], [-10, -40], [14, -42], [60, -40], [140, -34], [210, -28], [234, -32], [246, -62], [258, -92], [268, -104], [280, -104], [288, -94], [292, -64], [298, -30], [300, 2], [292, 22], [270, 30], [246, 26], [218, 22], [180, 32], [130, 52 + b], [80, 60 + b], [36, 48], [6, 40], [-30, 42], [-90, 56 + b], [-170, 66 + b], [-270, 66]]);
  g += solid(skin, "#f2d6c6", 2.4, "hjs");
  // the cut window: muscles show inside, the skin edge is a pale rim
  var win = Pm([[-262, -56], [-190, -58], [-110, -50], [-50, -38], [-10, -32], [14, -34], [60, -32], [140, -26], [206, -20], [216, 14], [180, 24], [130, 44 + b], [80, 52 + b], [36, 40], [6, 32], [-30, 34], [-90, 48 + b], [-170, 58 + b], [-262, 58]]);
  var mus = "";
  // thigh: quadriceps on the front (top) with rectus femoris and vastus lateralis, hamstrings at the back (bottom)
  var quad = Pm([[-270, -70], [-190, -72], [-110, -64], [-50, -50], [-16, -40], [-20, -22], [-80, -10 - b * .4], [-170, -6], [-270, -4]]);
  var ham = Pm([[-270, -4], [-170, -6], [-80, -10], [-20, -22], [4, -8], [8, 40], [-30, 40], [-90, 54 + b], [-170, 64 + b], [-270, 64]]);
  mus += solid(quad, MUS, 2) + solid(ham, "#b85a4d", 2);
  mus += line(Pm([[-268, -40], [-180, -42 - b * .5], [-100, -36], [-40, -32]]), MUSD, 2) + line(Pm([[-268, 30], [-170, 32 + b * .5], [-80, 28], [-14, 14]]), MUSD, 2);
  // the knee: the kneecap and its tendon on the front, the end of the femur, the top of the tibia
  mus += solid(Pm([[-24, -46], [-2, -50], [14, -40], [10, -24], [-14, -22]]), BONE, 1.8, "hjs") + line(Pm([[10, -36], [40, -32]]), TEN, 6) + line(Pm([[10, -36], [40, -32]]), INK, 1.2, ' opacity=".5"');
  mus += solid(Pm([[-50, -18], [-10, -22], [6, -12], [2, 8], [-20, 12], [-50, 6]]), BONE, 1.6, "hjs");
  // lower leg: tibialis anterior along the shin, the tibia's front edge, the two heads of the calf (gastrocnemius) over the soleus,
  // the Achilles tendon running down to the heel
  mus += solid(Pm([[14, -36], [60, -36], [140, -30], [206, -24], [214, -12], [140, -12], [60, -14], [16, -16]]), "#c77565", 1.8);
  mus += solid(Pm([[40, -12], [120, -10], [200, -10], [210, 0], [150, 2], [60, 0], [36, -2]]), BONE, 1.4);
  mus += solid(Pm([[60, 2], [150, 4], [214, 2], [200, 22], [140, 30], [80, 30]]), "#a9554a", 1.6);
  var gas = Pm([[8, 0], [50, 2], [110, 10], [160, 22 + b * .6], [196, 22], [150, 42 + b * 1.3], [96, 52 + b * 1.5], [40, 42], [8, 34]]);
  mus += solid(gas, MUS, 2) + line(Pm([[14, 18], [70, 26 + b * .6], [140, 30 + b * .6]]), MUSD, 1.6);
  mus += solid(Pm([[180, 18], [212, 8], [226, 14], [196, 26]]), TEN, 1.4, "hjs");
  function fibres(a, bb, n, col, cp) { var sF = ""; for (var k = 0; k < n; k++) { var u = (k + .5) / n, p0 = [lerp(a[0][0], a[1][0], u), lerp(a[0][1], a[1][1], u)], p1 = [lerp(bb[0][0], bb[1][0], u), lerp(bb[0][1], bb[1][1], u)], mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + (1 - ten) * 4 * Math.sin(k * 2 + t * 2)];
      sF += line(Pm([p0, mid, p1]), col, 1.2, ' opacity="' + f(.4 + ten * .5) + '"'); } return clipTo(cp, sF); }
  mus += fibres([[-268, -66], [-268, -8]], [[-20, -44], [-20, -26]], 10, MUSD, quad) + fibres([[-268, 0], [-268, 60]], [[0, -14], [0, 34]], 10, MUSD, ham) + fibres([[10, 4], [10, 32]], [[196, 22], [196, 24]], 8, MUSD, gas);
  // the sciatic nerve between the hamstrings, splitting above the knee: the tibial branch into the calf, the peroneal round to the shin
  var nv = [[-280, 22], [-200, 22], [-120, 18], [-50, 10], [-14, 6]], tib = [[-14, 6], [50, 16], [130, 22], [200, 14]], per = [[-14, 6], [20, -6], [80, -20], [160, -22]];
  [nv, tib, per].forEach(function (p, i) { mus += line(Pm(p), INK, i ? 6 : 8.5) + line(Pm(p), NERVE, i ? 3.6 : 5.4); });
  for (var br = 0; br < 5; br++) { var bp = along(nv, .2 + br * .15); mus += line(Pm([bp, [bp[0] + 14, bp[1] + (br % 2 ? 22 : -22)]]), NERVED, 1.6); }
  g += clipTo(win, mus) + '<path d="' + CR(win, true) + '" fill="none" stroke="#f8e6da" stroke-width="5"/><path d="' + CR(win, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="7 5"/>';
  // the foot: toes, a nail, the arch line and the ankle bone bump
  g += line(Pm([[262, -98], [272, -108]]), INK, 1.4) + '<path d="' + CR(Pm([[266, -100], [274, -104], [278, -98]]), false) + '" stroke="' + INK + '" stroke-width="1.4" fill="#fbe4da"/>' +
    line(Pm([[292, -40], [282, -10], [286, 14]]), SKIND, 1.6) + '<ellipse cx="' + f(S([252, 4])[0]) + '" cy="' + f(S([252, 4])[1]) + '" rx="' + f(8 * s) + '" ry="' + f(6 * s) + '" fill="none" stroke="' + SKIND + '" stroke-width="1.6"/>';
  if (o.signal != null) [nv.concat(tib.slice(1)), nv.concat(per.slice(1))].forEach(function (p, j) { for (var q = 0; q < 2; q++) { var pt = S(along(p, clamp(o.signal - q * .1 - j * .03))); g += '<circle cx="' + f(pt[0]) + '" cy="' + f(pt[1]) + '" r="' + f((7 - q * 2) * s) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.3"/>'; } });
  if (o.relax) g += '<path d="' + CR(skin, true) + '" fill="' + BLUE + '" opacity="' + f(o.relax * .1) + '"/>';
  if (ten > .2) g += motion(S([-120, -76])[0], S([-120, -76])[1], -1.57, 3, 22 * s * ten) + motion(S([100, 70])[0], S([100, 70])[1], 1.57, 3, 22 * s * ten) + motion(S([290, -112])[0], S([290, -112])[1], -.8, 3, 20 * s * ten);
  return g;
}
/* a muscle-tone trace (EMG): busy while awake, falling flat as sleep comes, one tall spike at the jerk. Kept flat (a chart). */
function emg(x, y, w, h, k, jerkAt) {
  var t = now(), pts = [], n = 120, g = '<g data-flat="1">' + R(x, y - h / 2 - 10, w, h + 20, "#fbf8f1", 1.8, 8);
  for (var i = 0; i <= n; i++) { var u = i / n, amp = (u < .55 ? 1 : lerp(1, .08, clamp((u - .55) / .2))) * h * .38 * (u <= k ? 1 : 0);
    var v = amp * Math.sin(i * 2.7 + t * 9) * (rnd(i) * .8 + .4); if (jerkAt != null && Math.abs(u - jerkAt) < .02 && u <= k) v = -h * .5 * (1 - Math.abs(u - jerkAt) / .02);
    pts.push([x + 8 + u * (w - 16), y + v]); }
  g += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" stroke="' + ORANGE + '" stroke-width="2.2" fill="none"/>';
  return g + '</g>';
}

/* ───────────── the sleep staircase (as in «القيلولة»): steps going down to the right, a man on the first step ───────────── */
function stairs(x0, y0, s, o) {
  o = o || {}; var g = "", step = 120 * s, rise = 70 * s, names = ["صاحي", "نوم خفيف", "أعمق", "نوم عميق"], cols = ["#d9c69a", "#c9b98c", "#b7a87e", "#a49673"];
  for (var i = 0; i < 4; i++) { var x = x0 + i * step, y = y0 + i * rise; var p = rect(x, y, step, y0 + 4 * rise + 40 * s - y, 4);
    g += solid(p, cols[i], 2.2) + line([[x + 4, y + 4], [x + step - 4, y + 4]], "#fff", 3, ' opacity=".5"') + hatchBand([[x + step - 8, y + 12], [x + step - 8, y0 + 4 * rise + 30 * s]], 10 * s, .45);
    g += T(x + step / 2, y + 34 * s, names[i], 20 * s, i === 0 ? ORANGE : INK); }
  return g;
}

/* ───────────── a wooden dining chair in profile (back rails, seat, legs with stretchers, grain) and a man on it ───────────── */
function chair(x, fl, s, tip) {   // x = front leg foot, tip: rotation in deg about the back legs (the chair slides/tips back)
  var g = "", sh = 104 * s, bk = 210 * s, d = 92 * s;
  var back = solid(poly([[d - 10 * s, fl], [d, fl], [d + 10 * s, fl - bk], [d, fl - bk - 4 * s], [d - 6 * s, fl - sh]]), WOOD, 2);
  var front = solid(poly([[0, fl], [9 * s, fl], [9 * s, fl - sh + 6 * s], [0, fl - sh + 6 * s]]), WOOD, 2);
  var seat = solid(poly([[-8 * s, fl - sh - 6 * s], [d + 6 * s, fl - sh - 6 * s], [d + 6 * s, fl - sh + 8 * s], [-8 * s, fl - sh + 8 * s]]), WOODL, 2) + line([[-4 * s, fl - sh - 2 * s], [d, fl - sh - 2 * s]], WOODD, 1, ' opacity=".5"');
  var str = line([[4 * s, fl - 30 * s], [d - 4 * s, fl - 30 * s]], INK, 6) + line([[4 * s, fl - 30 * s], [d - 4 * s, fl - 30 * s]], WOOD, 3.6);
  var rails = ""; [.45, .65, .85].forEach(function (u) { rails += line([[d - 4 * s, fl - sh - (bk - sh) * u], [d + 6 * s, fl - sh - (bk - sh) * u]], INK, 8) + line([[d - 4 * s, fl - sh - (bk - sh) * u], [d + 6 * s, fl - sh - (bk - sh) * u]], WOODL, 5); });
  g = str + front + back + rails + seat;
  return G('translate(' + f(x) + ' 0) rotate(' + f(tip || 0) + ' ' + f(d) + ' ' + f(fl) + ')', g);
}

/* ───────────── a tea glass (stock photo: tulip glass on a saucer) and a coffee cup with saucer ───────────── */
function teaGlass(cx, by, s) {
  var t = now(), g = "", gl = [[-24, 0], [-28, -22], [-20, -46], [-22, -70], [-30, -92], [30, -92], [22, -70], [20, -46], [28, -22], [24, 0]].map(function (p) { return [cx + p[0] * s, by + p[1] * s]; });
  g += '<ellipse cx="' + f(cx) + '" cy="' + f(by + 4 * s) + '" rx="' + f(52 * s) + '" ry="' + f(11 * s) + '" fill="#d9d4c8" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + f(cx) + '" cy="' + f(by + 1 * s) + '" rx="' + f(36 * s) + '" ry="' + f(6 * s) + '" fill="none" stroke="#b9b2a5" stroke-width="1.4"/>';
  var tea = gl.slice(0, 4).concat([[cx - 23 * s, by - 76 * s], [cx + 23 * s, by - 76 * s]]).concat(gl.slice(6));
  g += shape(tea, "url(#hjtea)", 0) + '<path d="' + CR(gl, false) + '" fill="url(#hjglass)" stroke="' + INK + '" stroke-width="2"/>' + '<ellipse cx="' + f(cx) + '" cy="' + f(by - 92 * s) + '" rx="' + f(30 * s) + '" ry="' + f(5 * s) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<ellipse cx="' + f(cx) + '" cy="' + f(by - 76 * s) + '" rx="' + f(23 * s) + '" ry="' + f(3.5 * s) + '" fill="#d98a3a" stroke="#7a2e0c" stroke-width="1"/>';
  for (var i = 0; i < 2; i++) { var p = (t * .4 + i * .5) % 1; g += line([[cx - 8 * s + i * 14 * s, by - 100 * s - p * 40 * s], [cx - 2 * s + i * 14 * s, by - 112 * s - p * 40 * s], [cx - 10 * s + i * 14 * s, by - 126 * s - p * 40 * s]], GREY, 2, ' opacity="' + f(Math.sin(p * Math.PI) * .7) + '"'); }
  return g;
}
function coffeeCup(cx, by, s) {
  var t = now(), g = '<ellipse cx="' + f(cx) + '" cy="' + f(by + 2 * s) + '" rx="' + f(60 * s) + '" ry="' + f(12 * s) + '" fill="url(#hjcer)" stroke="' + INK + '" stroke-width="2"/>';
  var cup = [[-34, -6], [-38, -54], [38, -54], [34, -6], [20, 0], [-20, 0]].map(function (p) { return [cx + p[0] * s, by + p[1] * s]; });
  g += '<path d="M' + f(cx + 34 * s) + ' ' + f(by - 44 * s) + ' c' + f(26 * s) + ' ' + f(-4 * s) + ' ' + f(26 * s) + ' ' + f(30 * s) + ' ' + f(-2 * s) + ' ' + f(28 * s) + '" stroke="' + INK + '" stroke-width="' + f(11 * s) + '" fill="none"/><path d="M' + f(cx + 34 * s) + ' ' + f(by - 44 * s) + ' c' + f(26 * s) + ' ' + f(-4 * s) + ' ' + f(26 * s) + ' ' + f(30 * s) + ' ' + f(-2 * s) + ' ' + f(28 * s) + '" stroke="#f4f1ea" stroke-width="' + f(6 * s) + '" fill="none"/>';
  g += shape(cup, "url(#hjcer)", 2.2) + line([[cx - 30 * s, by - 40 * s], [cx - 4 * s, by - 34 * s], [cx + 24 * s, by - 40 * s]], "#cfc8ba", 1.4) + line([[cx - 30 * s, by - 26 * s], [cx - 4 * s, by - 20 * s], [cx + 24 * s, by - 26 * s]], "#cfc8ba", 1.4);
  g += '<ellipse cx="' + f(cx) + '" cy="' + f(by - 54 * s) + '" rx="' + f(38 * s) + '" ry="' + f(7 * s) + '" fill="#5a3418" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="' + f(cx - 4 * s) + '" cy="' + f(by - 55 * s) + '" rx="' + f(26 * s) + '" ry="' + f(4 * s) + '" fill="#b07a4a" opacity=".85"/>';
  for (var i = 0; i < 3; i++) { var p = (t * .4 + i / 3) % 1; g += line([[cx - 14 * s + i * 14 * s, by - 64 * s - p * 40 * s], [cx - 8 * s + i * 14 * s, by - 76 * s - p * 40 * s], [cx - 16 * s + i * 14 * s, by - 90 * s - p * 40 * s]], GREY, 2, ' opacity="' + f(Math.sin(p * Math.PI) * .7) + '"'); }
  return g;
}
// a phone lying on the night table with its screen on, the clock showing a late hour (the «سهر»)
function nightPhone(cx, cy, s, time) {
  var g = solid(rect(cx - 40 * s, cy - 76 * s, 80 * s, 152 * s, 12 * s), "#1c1f26", 2.2);
  g += R(cx - 34 * s, cy - 68 * s, 68 * s, 136 * s, "#3d5f86", 0, 8 * s) + '<rect x="' + f(cx - 34 * s) + '" y="' + f(cy - 68 * s) + '" width="' + f(68 * s) + '" height="' + f(136 * s) + '" rx="' + f(8 * s) + '" fill="url(#hjglass)" opacity=".5"/>';
  g += '<text x="' + f(cx) + '" y="' + f(cy - 22 * s) + '" text-anchor="middle" style="font:700 ' + f(26 * s) + 'px \'Noto Serif\';fill:#fbf8f1">' + (time || "2:47") + '</text>';
  g += R(cx - 26 * s, cy - 2 * s, 52 * s, 16 * s, "#fbf8f1", 0, 5 * s) + R(cx - 26 * s, cy + 22 * s, 40 * s, 16 * s, "#fbf8f1", 0, 5 * s) + '<rect x="' + f(cx - 12 * s) + '" y="' + f(cy - 66 * s) + '" width="' + f(24 * s) + '" height="' + f(6 * s) + '" rx="3" fill="#111"/>';
  return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(110 * s) + '" fill="url(#hjglowb)" opacity=".7"/>' + g;
}
// a dumbbell (the hard workout before bed)
function dumbbell(cx, cy, s, rot) {
  var g = solid(rect(-60, -5, 120, 10, 4), "#9aa3a9", 1.8);
  [-1, 1].forEach(function (d) { g += solid(rect(d * 44 - 9, -34, 18, 68, 5), "#3a3f46", 2) + solid(rect(d * 62 - 7, -26, 14, 52, 5), "#4b5159", 2); });
  return place(cx, cy, s, g, rot || 0);
}

/* ───────────── the heart (front view: atria, ventricles, aorta arch, pulmonary trunk, coronary vessels on fat) ───────────── */
function heart(cx, cy, s, beat) {
  var b = 1 + .05 * (beat || 0), g = "";
  g += solid([[-12, -70], [-12, -112], [4, -128], [36, -128], [52, -112], [46, -100], [32, -110], [18, -104], [16, -72]], HEART, 2) + solid([[46, -112], [60, -126], [70, -118], [56, -104]], HEART, 1.6);
  g += solid([[18, -64], [26, -98], [52, -104], [62, -92], [44, -70]], "#4f7fa6", 2);
  var body = [[-50, -66], [-14, -78], [28, -70], [60, -56], [70, -20], [56, 26], [24, 66], [2, 82], [-14, 64], [-44, 22], [-62, -20]];
  g += solid(body, HEART, 2.4) + solid([[-62, -50], [-38, -78], [-20, -66], [-34, -36], [-58, -24]], "#a84440", 2);
  g += line([[-10, -70], [0, -30], [10, 10], [4, 60]], FAT, 6) + line([[-10, -70], [0, -30], [10, 10], [4, 60]], "#7a2e2e", 2.4) + line([[30, -66], [52, -40], [60, 0]], FAT, 5) + line([[30, -66], [52, -40], [60, 0]], "#4f7fa6", 2);
  g += line([[0, -30], [-24, -10], [-36, 20]], "#7a2e2e", 1.6) + line([[10, 10], [30, 24], [40, 40]], "#7a2e2e", 1.4) + hatchBand([[56, -10], [44, 34], [14, 66]], 12, .55);
  return place(cx, cy, s * b, g);
}
// a nerve cell: body with nucleus, dendrites, the axon with myelin beads and end terminals
function neuron(cx, cy, s) {
  var g = "", t = now();
  for (var i = 0; i < 7; i++) { var a = i * .9 + .3, L = 50 + rnd(i) * 20, m = [Math.cos(a) * L * .6, Math.sin(a) * L * .6], e = [Math.cos(a + .2) * L, Math.sin(a + .2) * L]; g += line([[0, 0], m, e], INK, 7) + line([[0, 0], m, e], "#d9a76a", 4) + line([m, [m[0] + Math.cos(a - .6) * 22, m[1] + Math.sin(a - .6) * 22]], "#d9a76a", 2.4); }
  var ax = [[20, 10], [70, 30], [130, 40], [190, 36]];
  g += line(ax, INK, 7) + line(ax, "#d9a76a", 4);
  for (var j = 0; j < 4; j++) { var p = along(ax, .2 + j * .2); g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="13" ry="7" fill="#f4ecdc" stroke="' + INK + '" stroke-width="1.6"/>'; }
  g += solid([[-24, -14], [-6, -28], [18, -20], [26, 4], [10, 24], [-16, 20], [-28, 4]], "#e0b47a", 2) + '<circle cx="0" cy="-2" r="9" fill="#8a5a8a" stroke="' + INK + '" stroke-width="1.4"/>';
  return place(cx, cy, s, g);
}

/* ───────────── the chest from the front (Gray 1218 / 391): ribs, the lungs, the domed diaphragm. o.k 0..1: the diaphragm
   twitches down and flat (a hiccup), with the «هِك» ───────────── */
function chestCut(cx, cy, s, k) {
  var g = "", d = (k || 0) * 34;
  var torso = [[-150, -190], [-60, -214], [0, -218], [60, -214], [150, -190], [176, -40], [168, 150], [-168, 150], [-176, -40]];
  g += shape(torso, "#f1d3c2", 2.4, ' opacity=".55"');
  // the diaphragm: a double dome (right side a little higher), the pale central tendon on top, muscle fibres fanning to the ribs
  function dome(y0) { return [[-166, 110], [-150, 40 + d], [-110, -2 + d], [-60, 2 + d * 1.1], [-20, 18 + d * 1.2], [20, 18 + d * 1.2], [60, 6 + d * 1.1], [110, 4 + d], [150, 44 + d], [166, 110], [166, 124], [-166, 124]]; }
  var lungL = [[-24, -178], [-72, -166], [-122, -116], [-146, -30], [-150, 36 + d], [-110, 2 + d], [-60, 8 + d * 1.1], [-34, 6 + d], [-26, -60]], lungR = [[24, -178], [72, -166], [122, -116], [146, -30], [150, 40 + d], [110, 8 + d], [60, 12 + d * 1.1], [36, 8 + d], [26, -60]];
  g += solid(lungL, "#e7a3a0", 2) + solid(lungR, "#e7a3a0", 2);
  for (var i = 0; i < 8; i++) { var y = -150 + i * 20; g += line([[-116 + i * 2, y], [-70, y + 8], [-40, y + 2]], "#cf7f7c", 1.2) + line([[116 - i * 2, y], [70, y + 8], [40, y + 2]], "#cf7f7c", 1.2); }
  g += line([[0, -200], [0, -120]], INK, 12) + line([[0, -200], [0, -120]], "#f4ecdc", 8) + line([[0, -120], [-34, -90], [0, -120], [34, -90]], "#f4ecdc", 5);   // windpipe and the two bronchi
  g += solid([[-30, -56], [10, -76], [48, -54], [56, 4 + d * .8], [24, 20 + d], [-22, 6 + d * .8]], HEART, 2);
  var dia = dome();
  g += solid(dia, MUS, 2.6);
  g += solid([[-80, 8 + d], [-40, 12 + d * 1.1], [0, 22 + d * 1.2], [40, 12 + d * 1.1], [80, 10 + d], [50, 30 + d], [0, 36 + d], [-50, 30 + d]], TEN, 1.6, "hjs");
  for (var j = 0; j < 16; j++) { var x = -156 + j * 20.8; g += line([[x, 118], [x * .86, 70 + d], [x * .6, 30 + d]], MUSD, 1.3, ' opacity=".75"'); }
  // ribs: thin bony arcs from the sternum round the sides, with cartilage near the front; the sternum a narrow plate
  for (var r = 0; r < 7; r++) { var yy = -176 + r * 30; [1, -1].forEach(function (sd) { var rb = [[sd * 10, yy], [sd * 60, yy - 8 + r * 2], [sd * 128, yy + 8 + r * 4], [sd * 162, yy + 40 + r * 4]];
      g += line(rb, INK, 7) + line(rb, BONE, 4) + line([rb[0], rb[1]], "#e9dcc0", 2.4); }); }
  g += solid([[-8, -204], [8, -204], [7, -40], [0, -28], [-7, -40]], BONE, 2) + line([[0, -196], [0, -50]], BONED, 1.2);
  if (k > .2) g += motion(0, 60 + d, 1.57, 3, 30 * k);
  return place(cx, cy, s, g);
}
/* ───────────── the curb in a dream: paving, the kerb stone, the road, a man walking off the edge ───────────── */
function curb(x0, fl, s, w) {
  var g = "", drop = 40 * s;
  g += solid(poly([[x0, fl], [x0 + w * .55, fl], [x0 + w * .55 + 6 * s, fl + 6 * s], [x0 + w * .55 + 6 * s, fl + drop], [x0 + w * .55 + 6 * s, fl + 120 * s], [x0, fl + 120 * s]]), "#c9c1b0", 2.2);
  for (var i = 0; i < 6; i++) g += line([[x0 + i * w * .1, fl + 2], [x0 + i * w * .1, fl + 22 * s]], "#9e9584", 1.6);
  g += line([[x0, fl + 22 * s], [x0 + w * .55, fl + 22 * s]], "#9e9584", 1.6);
  g += solid(poly([[x0 + w * .55 - 20 * s, fl], [x0 + w * .55 + 6 * s, fl], [x0 + w * .55 + 6 * s, fl + drop + 20 * s], [x0 + w * .55 - 20 * s, fl + drop + 20 * s]]), "#e6e0d2", 2) + R(x0 + w * .55 - 20 * s, fl + 4 * s, 26 * s, 12 * s, "#f2c230", 0) + R(x0 + w * .55 - 20 * s, fl + 26 * s, 26 * s, 12 * s, "#2a2016", 0);
  g += solid(poly([[x0 + w * .55 + 6 * s, fl + drop], [x0 + w, fl + drop], [x0 + w, fl + 120 * s], [x0 + w * .55 + 6 * s, fl + 120 * s]]), "#5b5d62", 2.2) + line([[x0 + w * .7, fl + drop + 30 * s], [x0 + w * .85, fl + drop + 30 * s]], "#f4f1ea", 5);
  return g;
}

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY }, bedScene: bedScene, brain: brain, brainPt: brainPt, rocker: rocker,
  legCut: legCut, emg: emg, stairs: stairs, chair: chair, teaGlass: teaGlass, coffeeCup: coffeeCup, nightPhone: nightPhone, dumbbell: dumbbell,
  heart: heart, neuron: neuron, chestCut: chestCut, curb: curb, motion: motion, line: line, solid: solid, place: place, T: T, G: G };
})();
