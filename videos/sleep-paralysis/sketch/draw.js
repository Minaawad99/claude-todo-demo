/* «الجاثوم» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light top-left,
   shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes from reference
   pictures (refs/SOURCES.md): the brain's outline traced from a labelled sagittal diagram (refs/brain.json), the head
   section after a sagittal head diagram, a sleeping man and bed after a bedroom photo, the bare foot after foot photos,
   the breaker panel after a photo of a DIN-rail switchboard. People are the shared person kit.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var SP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GOLD = "#e0a83a";
var SKIN = "#e0a98a", SKIND = "#c07f62", SKINL = "#efc3a8", NAIL = "#f2d3c4", NAILD = "#d9ab98",
    NIGHT = "#2c3a4f", NIGHTL = "#47597a", SHEET = "#dfe3e6", SHEETD = "#aeb6bd", BLANK = "#8aa2b8", BLANKD = "#617a92", BLANKL = "#b4c6d6",
    WOOD = "#9a7350", WOODD = "#6f4f33", WOODL = "#c39a70", PILL = "#f1ede4", PILLD = "#cfc8b8",
    CORT = "#e6b8a2", CORTD = "#c48b74", WHITE = "#f3e2d0", CEREB = "#d9a48c", STEM = "#d39b85", CORD = "#e2b9a3", BONE = "#efe4cc", BONED = "#cdbb98",
    STEEL = "#c9cfd4", STEELD = "#8d969d", PLAST = "#f2f1ec", PLASTD = "#c9c7bd", LUNG = "#e59a93", LUNGD = "#c06f69", DIA = "#b9574b";
var DEFS = '<defs><pattern id="sph" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="spv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="sps" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="spglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd76a" stop-opacity=".95"/><stop offset=".5" stop-color="#f0b43c" stop-opacity=".45"/><stop offset="1" stop-color="#f0b43c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spfear" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a4a" stop-opacity=".95"/><stop offset=".55" stop-color="#bd552f" stop-opacity=".45"/><stop offset="1" stop-color="#bd552f" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="spmoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fdf3cf" stop-opacity=".9"/><stop offset="1" stop-color="#fdf3cf" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="spnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26324a"/><stop offset="1" stop-color="#3b4a63"/></linearGradient>' +
  '<linearGradient id="spwin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a2438"/><stop offset="1" stop-color="#34456a"/></linearGradient>' +
  '<linearGradient id="spbeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe0f2" stop-opacity=".32"/><stop offset="1" stop-color="#cfe0f2" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="spmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<filter id="spsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="spsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="spfog" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="spblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(t, seed, amp, sp) { return amp * (Math.sin(t * sp + seed) * .6 + Math.sin(t * sp * 1.7 + seed * 2.3) * .4); }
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
function clipTo(pts, inner) { var id = "spc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#sph)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'spv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#spsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function rect(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function rectPts(x, y, w, h, r) { r = r || 0; return [[x + r, y], [x + w - r, y], [x + w, y + r], [x + w, y + h - r], [x + w - r, y + h], [x + r, y + h], [x, y + h - r], [x, y + r]]; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + text + '</text>'; }
function Tl(text, x, y, sz, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + sz + 'px \'Noto Serif\';fill:' + (col || INK) + ';direction:ltr">' + text + '</text>'; }

// ── the bedroom at night (side cut): wall in a night wash, the window with moonlight, curtains, the floor, a corner ──
// local box 0..640 × 0..786; floor at y 640. o.dark 0..1, o.corner: draw the room's far corner on the right
function room(o) {
  o = o || {}; var t = now(), out = "";
  out += '<rect x="-400" y="-400" width="1440" height="1586" fill="url(#spnight)"/>';
  // wall panel seams, a faint plaster texture
  for (var i = 0; i < 9; i++) out += '<path d="M' + (i * 80 - 20) + ' 0 V640" stroke="#20293c" stroke-width="1" opacity=".35"/>';
  // the window: frame, four panes, the moon, the curtains with folds
  out += rect(70, 90, 180, 220, "url(#spwin)", 3) + '<path d="M160 90 V310 M70 200 H250" stroke="' + INK + '" stroke-width="4"/>';
  out += '<circle cx="205" cy="140" r="34" fill="url(#spmoon)"/><circle cx="205" cy="140" r="15" fill="#fbf1c9"/><circle cx="199" cy="137" r="3" fill="#e8dcad"/><circle cx="210" cy="146" r="2.2" fill="#e8dcad"/>';
  for (i = 0; i < 6; i++) out += '<circle cx="' + f(90 + rnd(i) * 140) + '" cy="' + f(100 + rnd(i + 9) * 90) + '" r="' + f(.8 + rnd(i + 3)) + '" fill="#e8eefc" opacity="' + f(.4 + .5 * Math.abs(Math.sin(t * 1.3 + i))) + '"/>';
  out += rect(60, 82, 200, 10, WOODL, 2.2);
  var cl = [[46, 86], [100, 86], [96, 220], [104, 380], [92, 392], [74, 386], [56, 394], [40, 388]], cr = [[220, 86], [274, 86], [280, 388], [264, 394], [246, 386], [228, 392], [216, 380], [224, 220]];
  out += solid(cl, "#6c5a7c", 2.2, "sps") + solid(cr, "#6c5a7c", 2.2, "sps");
  [60, 74, 88].forEach(function (x) { out += line([[x, 92], [x + 2, 240], [x, 384]], "#4b3d58", 1.6); });
  [232, 246, 260].forEach(function (x) { out += line([[x, 92], [x - 2, 240], [x + 2, 384]], "#4b3d58", 1.6); });
  // moonlight falling across the room
  out += '<path d="M90 110 L250 110 L560 640 L240 640 Z" fill="url(#spbeam)"/>';
  if (o.corner) out += '<path d="M590 0 V640" stroke="#1b2333" stroke-width="3"/><rect x="590" y="0" width="200" height="640" fill="#1f2839" opacity=".6"/>';
  // floor boards
  out += '<rect x="-400" y="640" width="1440" height="546" fill="#5a4a3c" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 4; i++) out += '<path d="M-400 ' + (660 + i * 34) + ' H1040" stroke="#45382d" stroke-width="1.5"/>';
  return out;
}

// ── the bed in profile (side view), after a bedroom photo: headboard with its panel, mattress with piping, the pillow,
// the frame and legs. Local: head end at x 0, mattress top at y 0, length 420. Returns {back, front}: back is drawn
// before the sleeper, front (the blanket) after it.
function bed(o) {
  o = o || {}; var back = "", L = 500;
  // headboard: two posts with round caps and a panel between them
  back += solid(rectPts(-30, -170, 16, 240, 3), WOOD, 2.4) + solid(rectPts(10, -170, 16, 240, 3), WOOD, 2.4) + '<circle cx="-22" cy="-176" r="10" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2.2"/><circle cx="18" cy="-176" r="10" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  back += solid(rectPts(-14, -150, 24, 150, 2), WOODL, 2) + line([[-2, -140], [-2, -10]], WOODD, 1.4);
  back += solid(rectPts(L - 14, -60, 18, 130, 3), WOOD, 2.4) + '<circle cx="' + (L - 5) + '" cy="-66" r="9" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  back += solid(rectPts(20, 22, L - 30, 26, 3), WOODD, 2.2) + rect(36, 48, 14, 22, WOODD, 2) + rect(L - 40, 48, 14, 22, WOODD, 2);
  back += solid([[24, -6], [L - 12, -6], [L - 8, 4], [L - 10, 22], [26, 22], [22, 8]], SHEET, 2.2, "sps") + line([[28, 14], [L - 14, 14]], SHEETD, 1.4);
  // the pillow: soft, puffed, with its seam and a dent under the head
  back += solid([[26, -8], [30, -46], [80, -58], [136, -50], [146, -18], [130, -2], [70, 2]], PILL, 2.2, "sps") + line([[36, -34], [80, -46], [132, -36]], PILLD, 1.3);
  return { back: back, blanket: function (bodyTop, lift) {   // the blanket from the chest to the feet, lying on the body
    var p = [[196, bodyTop - lift], [270, bodyTop - 4 - lift * .6], [380, bodyTop + 10], [440, bodyTop - 6], [L - 10, bodyTop + 6], [L - 4, 30], [190, 30]];
    return solid(p, BLANK, 2.4, "sps") + clipTo(p, hatchBand([[190, 28], [L, 28]], 14, .7) + line([[250, bodyTop + 16], [300, 20]], BLANKD, 1.6) + line([[350, bodyTop + 22], [400, 22]], BLANKD, 1.6) + line([[200, bodyTop + 8 - lift], [470, bodyTop + 6]], BLANKL, 2) +
      line([[192, bodyTop + 4 - lift], [270, bodyTop + 2 - lift * .6], [380, bodyTop + 16]], "#eef2f4", 9));   // the sheet's turned-down edge
  } };
}

// ── the sleeper: the shared person kit flat on his back (side view, rot -90) in the bed, pyjamas, head on the pillow.
// o.eyes 0..1.25, o.brows, o.mouth, o.breath (0..1), o.strain 0..1 (trying to move: tiny tremble), o.chest (pressed 0..1)
function sleeper(x, y, s, o) {
  o = o || {}; var t = now(), b = bed(), out = "";
  var br = o.breath == null ? (Math.sin(t * 1.6) + 1) / 2 : o.breath, tr = (o.strain || 0) * Math.sin(t * 38) * .8, wk = o.wake;
  var pose = { x: 262, y: -37 + tr * .3, s: 1, dir: 1, rot: -90, breath: br * (1 - .7 * (o.chest || 0)),
    outfit: { top: "sweater", feet: "socks", colors: { shirt: "#8fa7bf", shirtD: "#6c86a0", pants: "#7f95ab", pantsD: "#5f7690" } },
    head: { tilt: (o.tilt || 0) + tr },
    legs: [{ hip: 0, knee: 4, ankle: -10 }, { hip: 2, knee: 6, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 14 }],
    face: { eyes: o.eyes == null ? 0 : o.eyes, brows: o.brows || "neutral", mouth: o.mouth || "neutral", look: o.look || [0, 0] } };
  var P = PERSON.side(pose), body = P.svg + b.blanket(-62, br * 3);
  if (wk != null) {   // waking from the toe: grey body, the colour climbing from the feet (x ≈ 480) to the head (x ≈ 40)
    var fx = lerp(520, -40, ease(wk)), id = "wv" + (++CID);
    body = '<g style="filter:grayscale(.9) brightness(.85)">' + body + '</g><clipPath id="' + id + '"><rect x="' + f(fx) + '" y="-300" width="800" height="500"/></clipPath><g clip-path="url(#' + id + ')">' + body + '</g>' +
      (wk < .98 ? '<ellipse cx="' + f(fx) + '" cy="-40" rx="16" ry="70" fill="url(#spglow)"/>' : '');
  }
  out += b.back + body;
  return { svg: place(x, y, s, out), head: [x + s * P.joints.head[0], y + s * P.joints.head[1]], chest: [x + s * 190, y - s * 64], P: P };
}

// ── the shadow figure the brain draws in the corner: a real-proportion person (the kit) turned into a soft, dark
// silhouette with a hood, fading at the feet. o.k 0..1 how solid it is.
function shadowMan(x, y, s, o) {
  o = o || {}; var t = now(), k = o.k == null ? 1 : o.k;
  var P = PERSON.front({ x: 0, y: 0, s: 1, legs: "stand", vol: false, breath: (Math.sin(t * .9) + 1) / 2, head: { tilt: 4 }, face: { eyes: 0 },
    arms: [{ rel: [-10, 150], hand: "relaxed", bend: 1 }, { rel: [10, 150], hand: "relaxed", bend: -1 }] });
  var sil = '<g style="filter:brightness(0)">' + P.svg + '</g>';
  var hx = P.joints.head[0], hy = P.joints.head[1];
  var hood = '<path d="M' + f(hx - 36) + ' ' + f(hy + 30) + ' C' + f(hx - 44) + ' ' + f(hy - 20) + ' ' + f(hx - 24) + ' ' + f(hy - 52) + ' ' + f(hx) + ' ' + f(hy - 54) + ' C' + f(hx + 24) + ' ' + f(hy - 52) + ' ' + f(hx + 44) + ' ' + f(hy - 20) + ' ' + f(hx + 36) + ' ' + f(hy + 30) + ' Z" fill="#000"/>';
  return place(x, y, s, '<g opacity="' + f(.85 * k) + '"><g filter="url(#spfog)">' + sil + hood + '</g><g opacity=".9">' + sil + hood + '</g>' +
    '<circle cx="' + f(hx - 10) + '" cy="' + f(hy - 4) + '" r="3.2" fill="#c8d4e6" opacity="' + f(.35 + .3 * Math.sin(t * 2)) + '"/><circle cx="' + f(hx + 10) + '" cy="' + f(hy - 4) + '" r="3.2" fill="#c8d4e6" opacity="' + f(.35 + .3 * Math.sin(t * 2)) + '"/></g>' +
    '<ellipse cx="0" cy="6" rx="70" ry="10" fill="#000" opacity="' + f(.25 * k) + '" filter="url(#spsoft)"/>');
}

// ── the weight on the chest: a dark, heavy press with arrows down (for «حاجة تقيلة قاعدة على صدرك»)
function chestWeight(x, y, s, k) {
  var t = now(), p = 4 * Math.sin(t * 2.2);
  var blob = [[-60, 0], [-52, -40], [-20, -70], [20, -72], [54, -44], [62, 0], [30, 8], [-30, 8]];
  return place(x, y, s, '<g opacity="' + f(k) + '"><g filter="url(#spfog)"><path d="' + CR(blob, true) + '" fill="#141b28"/></g>' + '<path d="' + CR(blob, true) + '" fill="#1b2232" opacity=".75"/>' +
    [-34, 0, 34].map(function (dx) { return '<path d="M' + dx + ' ' + f(-130 + p) + ' V' + f(-88 + p) + '" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/><path d="M' + (dx - 11) + ' ' + f(-96 + p) + ' L' + dx + ' ' + f(-80 + p) + ' L' + (dx + 11) + ' ' + f(-96 + p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }).join("") + '</g>');
}

// ── the head in sagittal section, facing right, with the brain traced from the diagram (refs/brain.json): cortex with
// its folds, corpus callosum, thalamus, the amygdala, cerebellum with its leaves, the brainstem (pons, medulla) and the
// spinal cord going down the neck between the vertebrae. Local: brain box 0..400 × 0..300, face to the right.
// o.stem 0..1 (the pons sends the «off» signal: pulses down the cord), o.fear 0..1 (amygdala glows), o.awake 0..1
// (cortex lit), o.dream 0..1 (a dream cloud inside), o.eyes 0..1 (the eye in the face open/closed)
var BRAIN = [[221.3,0],[207.5,6.5],[191.6,5.6],[176.4,8.5],[162.7,14.4],[149.3,16.3],[136.5,22.6],[124,30.6],[110.7,37.3],[99.4,45.4],[89.5,57.4],[76.7,65.6],[66.7,75.5],[57.8,87],[50.7,99.4],[44.5,110.4],[40.2,124.4],[41.9,139.3],[45.2,154.4],[54,166.9],[63.5,177.6],[74.6,186.2],[88.3,186],[101.6,190.1],[114.4,197.6],[125.5,208.6],[139.5,212.3],[154.2,213.6],[168.1,214.6],[182,211.3],[196.6,211.1],[208.6,222.4],[220.1,234.3],[229,250.4],[239.7,263.7],[251,271.9],[259.9,264.3],[255,250],[249.6,239.4],[248.3,230],[262.1,231.2],[275.9,234.2],[289.9,229.6],[303.4,221.4],[314.4,211],[327.7,201.5],[340,192.4],[350.2,181.3],[357.6,167.4],[367,156.3],[373.7,141.3],[372.8,126.4],[370.6,111.5],[366.1,97.2],[361.5,82.2],[352.9,70],[340.7,61.8],[329.9,51.8],[319.9,39],[305.7,35.5],[292.7,31.5],[278.3,24.8],[265.2,15.5],[250.4,10],[235.6,8.5]];
function headCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i;
  // mirror the traced brain so the face is on the right (the diagram faces left)
  var B = BRAIN.map(function (p) { return [400 - p[0], p[1]]; });
  // head and neck outline, around the brain (after the sagittal head diagram): crown, forehead, nose, lips, chin, throat
  var H = [[200, -38], [120, -26], [52, 14], [6, 80], [-8, 160], [6, 236], [40, 290], [70, 330], [86, 420], [84, 520], [300, 520], [296, 440], [314, 392], [356, 384], [384, 370], [392, 344], [404, 330], [398, 316], [410, 304], [404, 290], [416, 276], [446, 266], [430, 232], [420, 196], [424, 150], [418, 90], [380, 24], [300, -24]];
  out += solid(H, SKIN, 2.6);
  out += clipTo(H, hatchBand([[60, 440], [70, 330], [30, 250]], 24, .6));
  // skull (bone ring) and the brain
  var SK = B.map(function (p) { var cx = 200, cy = 120, dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; return [p[0] + dx / d * 16, p[1] + dy / d * 16]; });
  out += shape(SK.slice(0, 58), BONE, 2.2) + vol(SK.slice(0, 58), "sps");
  out += solid(B, CORT, 2.4);
  // gyri: folds of the cortex, inner ring
  for (i = 0; i < 22; i++) {
    var a = -Math.PI * .05 - i / 22 * Math.PI * 1.12, r1 = 112 + 18 * rnd(i), cx = 200, cy = 118, px = cx + Math.cos(a) * 160, py = cy + Math.sin(a) * 100;
    out += line([[cx + Math.cos(a) * 150, cy + Math.sin(a) * 92], [px + Math.cos(a + 1.6) * 10 * (rnd(i + 4) - .5), py * .5 + (cy + Math.sin(a) * 60) * .5], [cx + Math.cos(a + .08) * 112, cy + Math.sin(a + .08) * 62]], CORTD, 1.8);
  }
  // corpus callosum (the white arch), thalamus, hypothalamus
  out += solid([[110, 118], [150, 92], [210, 84], [270, 96], [296, 120], [280, 128], [250, 110], [205, 104], [160, 110], [126, 128]], WHITE, 2);
  out += solid([[190, 128], [218, 120], [238, 136], [228, 156], [200, 158], [186, 144]], "#d9938a", 1.8);
  // the amygdala (fear centre), deep in the temporal lobe
  var fear = o.fear || 0, am = [290, 176];
  if (fear > 0) out += '<circle cx="' + am[0] + '" cy="' + am[1] + '" r="' + f(44 + 6 * Math.sin(t * 5)) + '" fill="url(#spfear)" opacity="' + f(fear) + '"/>';
  out += solid([[am[0] - 12, am[1] - 6], [am[0] + 2, am[1] - 14], [am[0] + 14, am[1] - 4], [am[0] + 10, am[1] + 10], [am[0] - 6, am[1] + 10]], fear > .2 ? ORANGE : "#cf8f7a", 1.8);
  // cerebellum: rounded, with its tree of leaves
  var CB = [[110, 196], [80, 200], [56, 222], [62, 250], [96, 266], [140, 262], [168, 244], [166, 220], [140, 204]];
  out += solid(CB, CEREB, 2.2);
  for (i = 0; i < 7; i++) out += line([[148 - i * 2, 214 + i * 6], [110 - i * 4, 218 + i * 5], [74 + i * 2, 226 + i * 4]], "#b17a64", 1.3);
  out += line([[160, 230], [120, 236], [84, 240]], "#f1d3c2", 3);
  // brainstem: midbrain, pons (bulge), medulla, then the spinal cord down the neck
  var BS = [[206, 160], [236, 160], [244, 196], [262, 214], [262, 246], [246, 268], [236, 300], [232, 330], [204, 330], [206, 300], [196, 262], [188, 226], [194, 190]];
  out += solid(BS, STEM, 2.2);
  var pons = [[200, 208], [228, 198], [258, 214], [258, 244], [232, 256], [200, 246]];
  var stem = o.stem || 0;
  if (stem > 0) out += '<circle cx="230" cy="228" r="' + f(42 + 5 * Math.sin(t * 6)) + '" fill="url(#spglow)" opacity="' + f(stem) + '"/>';
  out += solid(pons, stem > .2 ? GOLD : "#d58f7a", 1.8);
  // vertebrae and the cord in the neck
  for (i = 0; i < 5; i++) { var vy = 336 + i * 38; out += solid(rectPts(226, vy, 50, 28, 6), BONE, 1.8) + solid(rectPts(160, vy + 4, 26, 22, 5), BONE, 1.6); }
  out += solid([[204, 330], [232, 330], [230, 520], [206, 520]], CORD, 2);
  // the «off» pulses running down the cord
  if (stem > 0) for (i = 0; i < 4; i++) { var py2 = 250 + ((t * 120 + i * 70) % 280); out += '<circle cx="218" cy="' + f(py2) + '" r="7" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.5" opacity="' + f(stem * (1 - (py2 - 250) / 300)) + '"/>'; }
  // the awake cortex: a warm light over the whole cortex
  if (o.awake) out += clipTo(B, '<rect x="0" y="0" width="420" height="320" fill="#ffd76a" opacity="' + f(.35 * o.awake * (.8 + .2 * Math.sin(t * 4))) + '"/>');
  // dream cloud inside
  if (o.dream) out += clipTo(B, '<g opacity="' + f(o.dream) + '">' + [[160, 60], [210, 50], [250, 66], [230, 90], [180, 92]].map(function (p, j) { return '<circle cx="' + f(p[0] + alive(t, j, 3, 1.2)) + '" cy="' + f(p[1]) + '" r="' + (20 + j % 2 * 6) + '" fill="#cdd9ea" opacity=".7"/>'; }).join("") + '</g>');
  // the eye in the face (open or closed), the ear
  var ex = 392, ey = 196, eo = o.eyes == null ? 1 : o.eyes;
  out += '<path d="M' + (ex - 14) + ' ' + ey + ' Q' + ex + ' ' + f(ey - 10 * eo) + ' ' + (ex + 10) + ' ' + (ey + 2) + '" fill="' + (eo > .1 ? "#fbf8f1" : "none") + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (eo > .1) out += '<circle cx="' + (ex + 2) + '" cy="' + f(ey - 2 * eo) + '" r="' + f(3.6 * eo) + '" fill="#3a2a20"/>';
  else out += line([[ex - 12, ey + 1], [ex, ey + 5], [ex + 10, ey + 2]], INK, 2.2);
  return place(x, y, s, out);
}

// ── the breaker panel (after a photo of a DIN-rail switchboard): steel enclosure, the rail, five breakers with their
// levers, label windows and screws, the main switch. o.off 0..1 = the main lever goes down, o.room: the little room it
// powers (a bulb on or off)
function breaker(x, y, s, o) {
  o = o || {}; var t = now(), out = "", off = o.off || 0, i;
  out += solid(rectPts(-170, -150, 340, 300, 14), "#d6dadd", 3) + rect(-150, -130, 300, 260, "#eceeee", 2, 8);
  out += rect(-150, -36, 300, 18, "url(#spmet)", 2) + rect(-150, 64, 300, 14, "url(#spmet)", 1.6);
  for (i = 0; i < 5; i++) {
    var bx = -132 + i * 52, main = i === 0, k = main ? off : (o.offAll ? off : 0);
    out += solid(rectPts(bx, -96, 44, 150, 5), PLAST, 2) + rect(bx + 6, -88, 32, 18, "#dfe6ec", 1.4, 2) + '<circle cx="' + (bx + 22) + '" cy="40" r="5" fill="#b9bcbf" stroke="' + INK + '" stroke-width="1.4"/><path d="M' + (bx + 18) + ' 40 h8" stroke="' + INK + '" stroke-width="1.4"/>';
    out += rect(bx + 10, -56, 24, 62, "#3b3f45", 1.6, 4);
    var ly = lerp(-50, -18, k);
    out += solid(rectPts(bx + 12, ly, 20, 22, 3), main ? (k > .5 ? "#8e9499" : ORANGE) : "#5d636a", 1.6);
    out += T(main ? (k > .5 ? "OFF" : "ON") : "", bx + 22, -74, 11, main ? (k > .5 ? "#6d6a64" : ORANGE) : INK, 800);
  }
  return place(x, y, s, out);
}
function bulb(x, y, s, on) {
  var t = now(), out = "";
  if (on > 0) out += '<circle cx="0" cy="-14" r="' + f(56 + 4 * Math.sin(t * 3)) + '" fill="url(#spglow)" opacity="' + f(on) + '"/>';
  out += solid([[-14, 18], [-15, 6], [-26, -6], [-26, -24], [-14, -38], [14, -38], [26, -24], [26, -6], [15, 6], [14, 18]], on > .5 ? "#f6d77a" : "#e9e4d8", 2.4, "sps");
  out += line([[-6, 6], [-4, -12], [0, -6], [4, -12], [6, 6]], on > .5 ? ORANGE : "#9a948a", 1.6);
  out += rect(-13, 18, 26, 16, "url(#spmet)", 2, 2) + '<path d="M-13 24 h26 M-13 29 h26" stroke="' + INK + '" stroke-width="1.2"/>';
  return place(x, y, s, out);
}

// ── the bare foot, inner (medial) side, pointing up as he lies on his back, after foot photos: heel resting on the
// sheet, the arch, the ball, the big toe with its nail and knuckle crease, the smaller toes behind, the ankle bone and
// the tendon of the big toe. Local: heel at (0, 0), toes up to y -250. o.toe -1..1: the big toe bends (+ toward the
// shin), o.arc: motion arcs around it, o.glow: the nerve lights from the toe up
function foot(x, y, s, o) {
  o = o || {}; var t = now(), out = "", cu = o.toe || 0;   // cu 0..1: the big toe curls (foreshortens toward its base)
  // the top of a bare LEFT foot, toes up (as he lies on his back, seen from the end of the bed), after foot photos:
  // big toe on the right, the four smaller toes fanning left, nails, knuckle creases, the tendons running to the ankle,
  // the ankle bones. Local: ankle at y 0, toe tips near y -250.
  var BODY = [[-40, 20], [-44, -40], [-50, -100], [-58, -150], [-60, -176], [-44, -186], [-22, -196], [0, -202], [24, -206], [62, -204], [66, -170], [62, -110], [54, -50], [46, 20]];
  var toes = [[-50, -174, 26, 17, -14], [-30, -186, 32, 19, -8], [-9, -194, 36, 20, -3], [13, -198, 40, 21, 2]];
  function toeSvg(cx, by, L, w, ang, big, k) {
    var Lk = L * (1 - .45 * (k || 0)), p = [[-w / 2, 6], [-w / 2 - 1, -Lk * .55], [-w * .42, -Lk * .86], [0, -Lk - 2], [w * .42, -Lk * .86], [w / 2 + 1, -Lk * .55], [w / 2, 6]];
    var nl = big ? .56 : .42, nw = w * (big ? .62 : .55), ny = -Lk * .9;
    var g = solid(p, SKIN, 2.2) + shape([[-nw / 2, ny + Lk * nl * .55], [-nw / 2, ny + 4], [0, ny - 1], [nw / 2, ny + 4], [nw / 2, ny + Lk * nl * .55], [0, ny + Lk * nl * .62]], NAIL, 1.5) +
      line([[-nw * .3, ny + 6], [0, ny + 3], [nw * .3, ny + 6]], "#fff", 1.4, ' opacity=".7"') + line([[-w * .32, -Lk * .38], [0, -Lk * .34], [w * .32, -Lk * .38]], SKIND, 1.4);
    if (big) g += line([[-w * .3, -Lk * .18], [w * .3, -Lk * .18]], SKIND, 1.1);
    return G('translate(' + f(cx) + ' ' + f(by) + ') rotate(' + f(ang) + ')', g);
  }
  toes.forEach(function (q) { out += toeSvg(q[0], q[1], q[2], q[3], q[4], false, 0); });
  out += solid(BODY, SKIN, 2.4) + clipTo(BODY, hatchBand([[-52, -170], [-50, -80], [-42, 20]], 18, .7) + '<ellipse cx="14" cy="-110" rx="34" ry="70" fill="' + SKINL + '" opacity=".55" filter="url(#spsoft)"/>');
  // tendons to the toes, the veins, the ankle bones
  [[-48, -168], [-28, -180], [-8, -186], [14, -190]].forEach(function (p) { out += line([p, [p[0] * .6 + 4, -110], [6, -30]], SKIND, 1.3, ' opacity=".7"'); });
  out += line([[40, -186], [34, -120], [16, -40], [10, 10]], SKIND, 2.2) + line([[-30, -60], [-6, -90], [24, -80]], "#8fa3c4", 1.6, ' opacity=".6"');
  out += '<ellipse cx="54" cy="-6" rx="12" ry="14" fill="' + SKINL + '" stroke="' + SKIND + '" stroke-width="1.6"/><ellipse cx="-42" cy="6" rx="10" ry="12" fill="' + SKINL + '" stroke="' + SKIND + '" stroke-width="1.6"/>';
  if (o.glow) out += '<circle cx="42" cy="-220" r="' + f(44 + 6 * Math.sin(t * 6)) + '" fill="url(#spglow)" opacity="' + f(o.glow) + '"/>';
  out += toeSvg(42, -196, 48, 34, 4, true, cu);
  if (o.arc) { var k = o.arc; out += '<path d="M78 -236 A46 46 0 0 0 30 -276" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round" opacity="' + f(k) + '"/><path d="M90 -250 L78 -232 L62 -242" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(k) + '"/>'; }
  // the pyjama hem over the ankle
  out += solid([[-56, 60], [-52, 12], [58, 12], [62, 60], [64, 140], [-58, 140]], "#7f95ab", 2.4, "sps") + line([[-52, 26], [58, 26]], "#5f7690", 1.6);
  return place(x, y, s, out);
}

// ── the body waking up from the toe: the kit lying flat, with a warm wave climbing from the foot to the head.
// k 0..1 how far the wave has climbed. Returns svg
function wakeWave(x, y, s, k, o) {
  o = o || {}; var t = now();
  var P = PERSON.side({ x: 0, y: 0, s: 1, dir: 1, rot: -90, breath: (Math.sin(t * 1.6) + 1) / 2, outfit: { top: "sweater", feet: "socks", colors: { shirt: "#8fa7bf", shirtD: "#6c86a0", pants: "#7f95ab", pantsD: "#5f7690" } },
    legs: [{ hip: 0, knee: 4, ankle: -10 }, { hip: 2, knee: 6, ankle: -8 }], arms: [{ sh: -4, el: 20, hand: k > .9 ? "open" : "relaxed" }, { sh: 4, el: 14 }],
    face: { eyes: k > .95 ? 1 : 0, brows: k > .95 ? "raised" : "neutral", mouth: k > .95 ? "o" : "neutral" } });
  var grey = '<g style="filter:grayscale(.85) brightness(.9)">' + P.svg + '</g>';
  // the wave front: from the feet (x ≈ +400) to the head (x ≈ -40)
  var fx = lerp(420, -80, ease(k)), id = "wv" + (++CID);
  var out = grey + '<clipPath id="' + id + '"><rect x="' + f(fx) + '" y="-200" width="700" height="400"/></clipPath><g clip-path="url(#' + id + ')">' + P.svg + '</g>';
  out += '<rect x="' + f(fx - 10) + '" y="-90" width="20" height="130" fill="url(#spglow)" opacity="' + f(k < .98 ? .9 : 0) + '"/>';
  return place(x, y, s, out);
}

// ── the chest in a front cut: rib cage, the two lungs breathing, and the diaphragm dome under them, which keeps
// moving in sleep paralysis. o.k breathing phase; o.mark: highlight the diaphragm
function chest(x, y, s, o) {
  o = o || {}; var t = now(), br = (Math.sin(t * 1.8) + 1) / 2, out = "", i;
  var TR = [[-150, -170], [-60, -200], [60, -200], [150, -170], [170, -40], [160, 140], [-160, 140], [-170, -40]];
  out += solid(TR, SKIN, 2.6) + clipTo(TR, hatchBand([[160, -160], [168, 130]], 26, .6));
  var sc = 1 + .05 * br;
  var LL = [[-24, -150], [-60, -140], [-110, -80], [-128, 10], [-120, 60], [-40, 44], [-22, -40]];
  var RL = LL.map(function (p) { return [-p[0], p[1]]; });
  var lungs = solid(LL, LUNG, 2.2) + solid(RL, LUNG, 2.2) + line([[-30, -60], [-70, -20], [-100, 20]], LUNGD, 1.6) + line([[30, -60], [70, -20], [100, 20]], LUNGD, 1.6);
  out += G('translate(0 -40) scale(' + f(sc) + ' ' + f(sc) + ') translate(0 40)', lungs);
  out += solid([[-12, -190], [12, -190], [10, -110], [-10, -110]], "#e7d7c6", 1.8);   // the windpipe
  // ribs (both sides) and the breastbone
  for (i = 0; i < 7; i++) { var ry = -150 + i * 30; out += line([[-12, ry], [-80, ry - 8 + i * 2], [-140, ry + 20 + i * 4]], BONE, 7) + line([[-12, ry], [-80, ry - 8 + i * 2], [-140, ry + 20 + i * 4]], BONED, 1.4) + line([[12, ry], [80, ry - 8 + i * 2], [140, ry + 20 + i * 4]], BONE, 7) + line([[12, ry], [80, ry - 8 + i * 2], [140, ry + 20 + i * 4]], BONED, 1.4); }
  out += solid([[-12, -160], [12, -160], [10, 40], [-10, 40]], BONE, 1.8);
  // the diaphragm: a dome that drops as he breathes in
  var dy = 14 * br, D = [[-150, 90], [-120, 54 + dy], [-60, 30 + dy], [0, 40 + dy], [60, 30 + dy], [120, 54 + dy], [150, 90], [150, 104], [-150, 104]];
  if (o.mark) out += '<path d="' + CR(D, true) + '" fill="url(#spglow)" opacity="' + f(o.mark) + '" transform="translate(0 -6) scale(1 1.1)"/>';
  out += solid(D, DIA, 2.4) + line([[-140, 80], [-60, 44 + dy], [0, 52 + dy], [60, 44 + dy], [140, 80]], "#8e3a31", 1.6);
  return place(x, y, s, out);
}

// ── the dream: the kit running, inside a thought cloud
function dreamRun(x, y, s, o) {
  var t = now(), wp = PERSON.walkPose(t * 9, 1.5);
  var P = PERSON.side(Object.assign({ x: 0, y: -120, s: .6, dir: 1, lean: 12, outfit: { top: "sweater", feet: "socks", colors: { shirt: "#8fa7bf", shirtD: "#6c86a0", pants: "#7f95ab", pantsD: "#5f7690" } }, face: { eyes: 1, mouth: "open", brows: "raised" } }, wp));
  var cloud = [[-150, -20], [-160, -100], [-110, -170], [-30, -196], [60, -186], [140, -140], [160, -60], [120, 0], [0, 16]];
  return place(x, y, s, solid(cloud, "#f4f1ea", 2.6, "sps") + clipTo(cloud, P.svg + line([[-140, -6], [150, -6]], INK, 2)) + '<circle cx="-110" cy="40" r="12" fill="#f4f1ea" stroke="' + INK + '" stroke-width="2"/><circle cx="-136" cy="72" r="7" fill="#f4f1ea" stroke="' + INK + '" stroke-width="2"/>');
}

// ── the causes as small drawings: a clock at 3:00, a phone glowing at night, a worried forehead, sleeping on the back
function clock(x, y, s, o) {
  var t = now(), out = solid([[-60, 0], [-52, -38], [0, -62], [52, -38], [60, 0], [52, 38], [0, 62], [-52, 38]], "#f6f1e5", 3, "sps");
  out = '<circle cx="0" cy="0" r="62" fill="#f6f1e5" stroke="' + INK + '" stroke-width="3.5"/><circle cx="0" cy="0" r="62" fill="url(#spv)"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; out += '<path d="M' + f(Math.sin(a) * 50) + ' ' + f(-Math.cos(a) * 50) + ' L' + f(Math.sin(a) * 56) + ' ' + f(-Math.cos(a) * 56) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 1.6 : 3) + '"/>'; }
  var hm = (o && o.h != null ? o.h : 3), ha = hm / 12 * Math.PI * 2, ma = (t * .3) % (Math.PI * 2);
  out += '<path d="M0 0 L' + f(Math.sin(ha) * 30) + ' ' + f(-Math.cos(ha) * 30) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L' + f(Math.sin(ma) * 44) + ' ' + f(-Math.cos(ma) * 44) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>';
  out += '<path d="M-54 -50 L-36 -66 M54 -50 L36 -66" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  return place(x, y, s, out);
}
function phoneNight(x, y, s) {
  var t = now(), out = '<circle cx="0" cy="0" r="80" fill="#bcd2ec" opacity=".35" filter="url(#spfog)"/>';
  out += solid(rectPts(-36, -70, 72, 140, 12), "#22262e", 2.6) + '<rect x="-30" y="-62" width="60" height="124" rx="7" fill="#dce8f6"/>';
  for (var i = 0; i < 5; i++) out += '<rect x="-22" y="' + (-50 + i * 22) + '" width="' + (30 + rnd(i) * 14) + '" height="8" rx="3" fill="#8aa6c8" opacity="' + f(.6 + .3 * Math.sin(t * 2 + i)) + '"/>';
  return place(x, y, s, out);
}
function worry(x, y, s) {
  var t = now(), base = { x: 0, y: 0, s: 1, legs: "stand", head: { tilt: 6 }, face: { eyes: .7, brows: "worried", mouth: "frown" } };
  var hd = PERSON.front(Object.assign({ arms: [{ rel: [-10, 150] }, { rel: [10, 150] }] }, base)).joints.head;
  var P = PERSON.front(Object.assign({ arms: [{ rel: [-10, 150], hand: "relaxed", bend: 1 }, { to: [hd[0] + 22, hd[1] - 14], bend: 1, hand: "flat", front: true, rot: -168, palm: true }] }, base));
  var sw = [0, 1, 2].map(function (j) { var p = (t * .6 + j / 3) % 1; return '<path d="M' + f(hd[0] - 40 + j * 14) + ' ' + f(hd[1] - 40 + p * 40) + ' q4 8 0 12 q-4 -4 0 -12 Z" fill="' + BLUE + '" opacity="' + f(Math.sin(p * Math.PI)) + '"/>'; }).join("");
  return place(x, y, s, P.svg + sw);
}

// ── «Mare»: an old-tale night spirit crouched on a sleeper's chest (our own drawing, for the odd fact): a small dark
// hunched body with long ears, knees up, the sleeper flat under it in the bed
function mare(x, y, s, k) {
  var t = now(), out = "", br = (Math.sin(t * 1.2) + 1) / 2;
  var body = [[-30, 0], [-36, -40], [-24, -76], [0, -90], [22, -80], [34, -44], [30, 0]];
  out += solid(body, "#2f2a35", 2.4) + solid([[-16, -84], [-24, -108], [-8, -92]], "#2f2a35", 2) + solid([[14, -86], [24, -108], [6, -94]], "#2f2a35", 2) +
    solid([[-30, -40], [-6, -26], [24, -30], [34, -18], [0, -12], [-30, -20]], "#3b3542", 2) + line([[-6, -58], [0, -54], [8, -58]], "#c9b38a", 1.6);
  out += '<circle cx="-8" cy="-70" r="3.5" fill="#f0c66a"/><circle cx="8" cy="-70" r="3.5" fill="#f0c66a"/>';
  out += solid([[-34, -6], [-44, -30], [-26, -36], [-20, -6]], "#3b3542", 2) + solid([[34, -6], [44, -30], [26, -36], [20, -6]], "#3b3542", 2);
  return place(x, y - 4 * br, s, '<g opacity="' + f(k == null ? 1 : k) + '">' + out + '</g>');
}

return { DEFS: DEFS, room: room, bed: bed, sleeper: sleeper, shadowMan: shadowMan, chestWeight: chestWeight, headCut: headCut, breaker: breaker, bulb: bulb,
  foot: foot, wakeWave: wakeWave, chest: chest, dreamRun: dreamRun, clock: clock, phoneNight: phoneNight, worry: worry, mare: mare,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GOLD: GOLD }, solid: solid, line: line, place: place, T: T, Tl: Tl, CR: CR, clipTo: clipTo };
})();
