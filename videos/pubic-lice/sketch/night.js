/* Copied from the other account's «البطانية على الوش» (videos/covered-face/sketch/draw.js, branch claude/epic-meitner-39w88g): the night
   bedroom, the nightstand and the bed with a sleeper, used for the hook and the night-itch scene of «قمل العانة». */
/* «البطانية على الوش» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side.
   Shapes after real references (refs/SOURCES.md): a sleeper under a quilted duvet, a cot to safe-sleep guidance, the brain
   in midline section with the brainstem's CO2 sensors, CO2 and O2 molecules, a paper bag. People with the shared kit
   (videos/_templates/people/person.js: PERSON.side, PERSON.front, PERSON.baby, handTap, handHold).
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var CF = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8382b", GREEN = "#4f7a4a";
var DUV = "#8ea3bd", DUVD = "#62779a", DUVL = "#bccadb", SHEET = "#efe9de", SHEETD = "#cfc6b6", PIL = "#f5f1e8", PILD = "#d6cfc0",
    WOOD = "#8a5a3a", WOODD = "#5f3c25", WOODL = "#b07c55", WALL = "#2f3b55", WALLD = "#202a3f", MOON = "#f1ead2", CO2C = "#3b3633", OXC = "#c8503c",
    BAG = "#c9a46e", BAGD = "#9c7a49", BAGL = "#e3c896", COT = "#e9dcc3", COTD = "#c2ad89", MAT = "#f3f0ea", BRAIN = "#e8b6aa", BRAIND = "#c98b80", STEM = "#d9a08f";
var DEFS = '<defs><pattern id="cfh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="cfhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="cfv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="cfs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="cfin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="cffade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<filter id="cfsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="cfsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="cfblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
var DEFS2 = '<defs><linearGradient id="cfwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4867"/><stop offset="1" stop-color="#1d2538"/></linearGradient>' +
  '<radialGradient id="cfbeam" cx=".85" cy=".1" r="1"><stop offset="0" stop-color="#e8eef8" stop-opacity=".5"/><stop offset=".6" stop-color="#e8eef8" stop-opacity=".1"/><stop offset="1" stop-color="#e8eef8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfmoon" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#fff8dc"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfwarm" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#e98a55" stop-opacity=".5"/><stop offset="1" stop-color="#7a3a22" stop-opacity=".1"/></radialGradient>' +
  '<radialGradient id="cfvig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05070c" stop-opacity=".6"/></radialGradient>' +
  '<radialGradient id="cfred" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#b8382b" stop-opacity="0"/><stop offset="1" stop-color="#b8382b" stop-opacity=".45"/></radialGradient>' +
  '<linearGradient id="cfglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<linearGradient id="cfwood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e4529"/><stop offset=".4" stop-color="#9a6844"/><stop offset="1" stop-color="#6a4227"/></linearGradient>' +
  '<linearGradient id="cfflr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3626"/><stop offset="1" stop-color="#2c2018"/></linearGradient>' +
  '<radialGradient id="cfhot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb070" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a3a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="cfcool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bfe0f2" stop-opacity=".55"/><stop offset="1" stop-color="#bfe0f2" stop-opacity="0"/></radialGradient>' +
  '<filter id="cfglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
  '</defs>';
DEFS = DEFS + DEFS2;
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
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "cfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "cfc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#cfh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'cfv') + ')" stroke="none"/>' + (id === 'cfin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#cfsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// a point along a Catmull-Rom polyline (approx: linear between samples)
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function alongDir(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function sample(pts, n) { var d = CR(pts, false), out = []; // sample a smooth curve by re-evaluating the bezier segments
  var segs = d.split(" C").slice(1).map(function (s) { return s.trim().split(" ").map(Number); }), p = pts[0], i, j;
  out.push([p[0], p[1]]);
  for (i = 0; i < segs.length; i++) { var s = segs[i]; for (j = 1; j <= n; j++) { var t = j / n, mt = 1 - t; out.push([mt * mt * mt * p[0] + 3 * mt * mt * t * s[0] + 3 * mt * t * t * s[2] + t * t * t * s[4], mt * mt * mt * p[1] + 3 * mt * mt * t * s[1] + 3 * mt * t * t * s[3] + t * t * t * s[5]]); } p = [s[4], s[5]]; }
  return out; }


// ── small parts ──
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function box(pts, fill, sw, id) { var d = poly(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'cfs') + ')"/><path d="' + d + '" fill="#000" filter="url(#cfsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function txt(x, y, t, size, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + t + '</text>'; }
function arrow(pts, col, w, head) { var a = pts[pts.length - 2], b = pts[pts.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), h = head || w * 3.2;
  return line(pts, col, w) + '<path d="M' + f(b[0] + Math.cos(an) * h * .5) + ' ' + f(b[1] + Math.sin(an) * h * .5) + ' L' + f(b[0] + Math.cos(an + 2.5) * h) + ' ' + f(b[1] + Math.sin(an + 2.5) * h) + ' L' + f(b[0] + Math.cos(an - 2.5) * h) + ' ' + f(b[1] + Math.sin(an - 2.5) * h) + ' Z" fill="' + col + '"/>'; }
// a CO2 molecule (dark carbon between two red oxygens) and an O2 molecule (two red oxygens), little balls with volume
function co2(x, y, s, rot) { return place(x, y, s || 1, '<circle cx="-11" cy="0" r="7.5" fill="' + OXC + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="11" cy="0" r="7.5" fill="' + OXC + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="0" cy="0" r="8.5" fill="' + CO2C + '" stroke="' + INK + '" stroke-width="1.4"/>' +
  '<circle cx="-13" cy="-2.5" r="2.4" fill="#fff" opacity=".55"/><circle cx="9" cy="-2.5" r="2.4" fill="#fff" opacity=".55"/><circle cx="-2.5" cy="-3" r="2.6" fill="#fff" opacity=".35"/>', rot); }
function o2(x, y, s, rot) { return place(x, y, s || 1, '<circle cx="-6" cy="0" r="7.5" fill="#e0e8ef" stroke="' + INK + '" stroke-width="1.4"/><circle cx="6" cy="0" r="7.5" fill="#e0e8ef" stroke="' + INK + '" stroke-width="1.4"/><circle cx="-8" cy="-2.5" r="2.4" fill="#fff" opacity=".8"/><circle cx="4" cy="-2.5" r="2.4" fill="#fff" opacity=".8"/>', rot); }
function puff(x, y, r, col, op) { var p = []; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, rr = r * (.82 + rnd(i * 7 + x) * .3); p.push([x + Math.cos(a) * rr * 1.25, y + Math.sin(a) * rr * .8]); } return '<path d="' + CR(p, true) + '" fill="' + col + '" opacity="' + (op || .35) + '"/>'; }

// ════════ THE NIGHT BEDROOM (panel-sized, 640×786): a dark blue wall, a window with the moon and a curtain, moonlight
//  falling across, a wooden floor, a nightstand with a clock at 3:07 and a glass of water. o.red: a red warning edge ══
function room(o) { o = o || {}; var out = "";
  out += '<rect x="0" y="0" width="640" height="786" fill="url(#cfwall)"/>';
  // wallpaper stripes, very faint
  for (var i = 0; i < 20; i++) out += '<path d="M' + (i * 34 + 10) + ' 0 V560" stroke="#fff" stroke-width="10" opacity=".025"/>';
  // the window, top right: frame, four panes, night sky, moon, stars, a tree branch outside
  var sky = '<rect x="380" y="60" width="210" height="230" fill="#18213a"/><circle cx="530" cy="120" r="56" fill="url(#cfmoon)" opacity=".5"/><circle cx="530" cy="120" r="28" fill="' + MOON + '"/><circle cx="540" cy="114" r="5" fill="#ddd3b4"/><circle cx="522" cy="130" r="4" fill="#ddd3b4"/><circle cx="534" cy="134" r="2.5" fill="#ddd3b4"/>';
  [[410, 90], [450, 150], [400, 210], [570, 220], [470, 80], [500, 250]].forEach(function (q, k) { sky += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (1.2 + rnd(k) * 1.4) + '" fill="#fff" opacity=".8"/>'; });
  sky += line([[380, 270], [430, 238], [470, 236], [520, 210]], "#0c111f", 6) + line([[430, 238], [450, 212], [446, 196]], "#0c111f", 3.5) + line([[470, 236], [490, 254]], "#0c111f", 3);
  out += sky + '<rect x="372" y="52" width="226" height="246" fill="none" stroke="' + WOODD + '" stroke-width="14"/><path d="M485 60 V290 M380 175 H590" stroke="' + WOODD + '" stroke-width="8"/>' +
    '<rect x="364" y="44" width="242" height="262" fill="none" stroke="' + INK + '" stroke-width="2.4"/><rect x="379" y="59" width="212" height="232" fill="none" stroke="' + INK + '" stroke-width="1.6"/><rect x="356" y="298" width="258" height="16" rx="3" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2"/>';
  // the curtain on the left of the window, heavy folds
  var cur = [[330, 30], [372, 30], [380, 140], [376, 300], [392, 420], [340, 430], [322, 300], [326, 150]];
  out += solid(cur, "#6b4a5e", 2) + [[338, 40, 330, 420], [352, 40, 352, 425], [365, 40, 380, 418]].map(function (q) { return line([[q[0], q[1]], [q[0] + 4, 200], [q[2], q[3]]], "#4a3040", 2.4, ' opacity=".8"'); }).join("") + '<rect x="310" y="22" width="310" height="12" rx="6" fill="' + WOODD + '" stroke="' + INK + '" stroke-width="2"/>';
  // moonlight falling from the window across the wall and the bed
  out += '<path d="M380 60 L598 60 L640 300 L640 786 L120 786 L60 560 Z" fill="url(#cfbeam)" opacity=".55"/>';
  // the floor: boards in perspective
  out += '<rect x="0" y="560" width="640" height="226" fill="url(#cflr)"/>'.replace('cflr', 'cfflr');
  for (i = 0; i < 9; i++) out += '<path d="M' + (i * 90 - 120) + ' 786 L' + (i * 70 - 20) + ' 560" stroke="#20160f" stroke-width="2" opacity=".7"/>';
  out += '<path d="M0 560 H640" stroke="' + INK + '" stroke-width="2.4"/><rect x="0" y="548" width="640" height="14" fill="#3a2a1e" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.stand !== false) out += nightstand(70, 560, 1, o);
  return out; }
function nightstand(x, y, s, o) { o = o || {}; var out = "";
  out += box([[-60, -150], [60, -150], [60, 0], [-60, 0]], WOOD, 2.2) + '<rect x="-68" y="-162" width="136" height="16" rx="3" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="-48" y="-130" width="96" height="48" rx="3" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="0" cy="-106" r="4.5" fill="#d6b36a" stroke="' + INK + '" stroke-width="1.2"/>' +
    '<rect x="-48" y="-70" width="96" height="48" rx="3" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="0" cy="-46" r="4.5" fill="#d6b36a" stroke="' + INK + '" stroke-width="1.2"/>';
  // the digital clock 3:07, glowing red digits
  out += box([[-50, -212], [10, -212], [14, -162], [-54, -162]], "#2a2a2e", 2) + '<rect x="-44" y="-206" width="50" height="34" rx="3" fill="#0f0f12"/>' +
    '<text x="-19" y="-180" text-anchor="middle" style="font:700 24px \'Noto Sans\';fill:#ff5a3c" filter="url(#cfsoft)">3:07</text><text x="-19" y="-180" text-anchor="middle" style="font:700 24px \'Noto Sans\';fill:#ff7a5c">3:07</text>';
  // a glass of water
  out += '<path d="M24 -208 L54 -208 L50 -164 L28 -164 Z" fill="#cfe3ef" opacity=".55" stroke="' + INK + '" stroke-width="1.8"/><path d="M26 -190 L52 -190 L50 -164 L28 -164 Z" fill="#8fc0e0" opacity=".6"/><path d="M30 -204 L32 -168" stroke="#fff" stroke-width="2" opacity=".7"/>';
  return place(x, y, s, out); }

// ════════ THE BED FROM THE SIDE with the sleeper (after photos of a man asleep under a quilted duvet): headboard, pillow,
//  mattress and sheet, the duvet with sewn channels, soft folds and a heavy hem hanging over the side. Local units: the
//  mattress top runs from (0,0) to (560,0), the head on the left.
//  o.cover: "all" (face and head under the duvet) | "chest" (duvet to the chest, face out) | "push" (an arm pushing it down)
//  o.cut 0..1: a cut-away window in the duvet over the face (shows the face, the trapped breath) · o.co2 0..1 how much CO2
//  has built up inside · o.heat 0..1 warm glow under the duvet · o.breath 0..1 · o.hat (beanie) · o.face {eyes,...}
//  o.toes: the socked feet poke out at the end (for the solution) · o.who: an outfit (default home) ══
var SLEEP = { hx: 236, hy: -26, s: .94 };
function sleeper(o) {
  var of = o.who || "home"; if (o.hat) of = { base: typeof of === "string" ? of : "home", hat: "beanie", colors: { hat: "#7a8f6a", hatD: "#5d7050" } };
  var push = o.cover === "push";
  return PERSON.side({ x: SLEEP.hx, y: SLEEP.hy, s: SLEEP.s, dir: 1, rot: -90, breath: o.breath == null ? .5 : o.breath, outfit: of, face: o.face || { eyes: 0 },
    legs: [{ hip: 0, knee: 4, ankle: -10 }, { hip: 2, knee: 6, ankle: -8 }],
    arms: push ? [{ sh: -4, el: 135, wrist: 55 }, { sh: 4, el: 18 }] : [{ sh: -4, el: 22, wrist: 8 }, { sh: 2, el: 18 }] });
}
function duvetTop(cover, k) {   // the duvet's upper contour, foot end to head end
  k = k || 0;
  var feet = [[590, 46], [578, 4], [560, -26], [520, -60], [470, -78], [436, -70], [400, -55], [350, -58], [300, -56], [250, -58 - k * 3]];
  if (cover === "all") return feet.concat([[205, -64 - k * 4], [160, -70 - k * 5], [128, -64 - k * 3], [112, -70], [100, -82], [84, -76], [62, -80], [40, -72], [20, -54], [6, -30]]);
  if (cover === "push") return feet.concat([[205, -62 - k * 4], [176, -60], [158, -50]]);
  return feet.concat([[205, -64 - k * 4], [168, -70 - k * 5], [146, -64]]);
}
function bed(x, y, s, o) { o = o || {}; var out = "", t = now(), br = o.breath == null ? .5 + .5 * Math.sin(t * 1.6) : o.breath, cover = o.cover || "all", cut = o.cut || 0;
  // headboard and posts
  out += box([[-46, -230], [-6, -230], [-6, 120], [-46, 120]], 'url(#cfwood)', 2.2) + '<rect x="-54" y="-244" width="56" height="18" rx="5" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) out += '<circle cx="-26" cy="' + (-196 + i * 46) + '" r="4" fill="' + WOODD + '" stroke="' + INK + '" stroke-width="1"/>';
  out += box([[562, -40], [594, -40], [594, 120], [562, 120]], 'url(#cfwood)', 2.2) + '<rect x="556" y="-52" width="44" height="14" rx="4" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2"/>';
  // mattress and sheet
  out += box([[-6, -4], [562, -4], [562, 62], [-6, 62]], SHEET, 2.2) + line([[0, 50], [586, 50]], SHEETD, 2) + box([[-6, 62], [562, 62], [562, 92], [-6, 92]], WOODD, 2);
  for (i = 0; i < 8; i++) out += line([[20 + i * 72, 54], [40 + i * 72, 58]], SHEETD, 1.4, ' opacity=".7"');
  // the pillow: soft, a dent where the head lies, a seam and two folds
  var PL = [[4, -6], [8, -40], [40, -56], [110, -58], [160, -48], [168, -18], [160, -4], [80, 0]];
  out += solid(PL, PIL, 2.2) + line([[20, -44], [60, -30], [70, -10]], PILD, 2, ' opacity=".8"') + line([[140, -46], [128, -24]], PILD, 1.8, ' opacity=".8"') + hatchBand([[16, -8], [80, -4], [156, -8]], 8, .5);
  // the sleeper, his breath warming the space under the duvet
  var P = sleeper(o), hd = P.joints.head;
  var top = duvetTop(cover, br), hem = [[4, 44], [100, 50], [200, 46], [300, 52], [400, 47], [500, 52], [590, 46]];
  var DV = top.concat(cover === "all" ? [[4, 44]] : [[150, 44]]).concat(hem.slice().reverse().filter(function (p) { return cover === "all" || p[0] > 150; }));
  if (cover !== "all") DV = top.concat([[150, 30], [160, 48]]).concat(hem.slice(2).reverse());
  var inside = '<path d="' + CR(DV, true, .7) + '" fill="#5a3a2a"/>' + (o.heat ? '<ellipse cx="120" cy="-34" rx="140" ry="70" fill="url(#cfwarm)" opacity="' + f(o.heat) + '"/>' : "");
  out += clipTo(DV, inside);
  out += P.svg;
  // the duvet body, masked where the cut-away window opens
  var dv = solid(DV, DUV, 2.4) ;
  // sewn channels across the duvet (squares of quilting following the body), folds, hatching on the lower half
  var ch = "";
  for (i = 0; i < 9; i++) { var cx = 40 + i * 62; if (cover !== "all" && cx < 165) continue; ch += line([[cx, -80], [cx + 6, -20], [cx + 2, 46]], DUVD, 1.6, ' stroke-dasharray="5 4" opacity=".75"'); }
  ch += line([[0, -8], [150, -14], [300, -10], [450, -16], [590, -8]], DUVD, 1.6, ' stroke-dasharray="5 4" opacity=".75"');
  [[[200, -40], [230, 0], [220, 40]], [[330, -40], [350, 10], [346, 44]], [[470, -60], [500, -10], [490, 40]], [[90, -50], [110, -10], [104, 40]]].forEach(function (q) { if (cover !== "all" && q[0][0] < 165) return; ch += line(q, DUVD, 3, ' opacity=".6"') + line(q.map(function (p) { return [p[0] - 5, p[1]]; }), DUVL, 2, ' opacity=".5"'); });
  if (cover === "all") [[[100, -78], [70, -40], [40, 0]], [[100, -78], [124, -40], [140, 4]], [[86, -72], [60, -50], [30, -36]], [[112, -66], [150, -50], [180, -48]], [[100, -78], [100, -30], [96, 20]]].forEach(function (q, k) { ch += line(q, DUVD, k < 2 ? 3.4 : 2.2, ' opacity=".65"') + line(q.map(function (p) { return [p[0] - 4, p[1] + 1]; }), DUVL, 1.8, ' opacity=".55"'); });
  ch += hatchBand([[20, 34], [200, 30], [400, 34], [580, 30]], 24, .7) + line(top.slice(1, -1).map(function (p) { return [p[0], p[1] + 9]; }), DUVL, 4, ' opacity=".55"');
  dv += clipTo(DV, ch);
  // the hem: a thick rolled edge hanging below the mattress top
  dv += line(hem, DUVD, 4) ;
  if (cover !== "all") dv += solid([[146, -66], [176, -72], [184, -34], [166, 40], [150, 42], [154, -20]], DUVL, 2) + line([[160, -60], [168, -20], [158, 34]], DUV, 2, ' opacity=".8"');   // the folded-back top edge
  if (cut > 0) { var cw = { cx: hd[0] + 30, cy: -44, rx: 118 * cut, ry: 60 * cut }, mid = "cfm" + (++CID);
    dv = '<mask id="' + mid + '"><rect x="-100" y="-300" width="800" height="500" fill="#fff"/><ellipse cx="' + cw.cx + '" cy="' + cw.cy + '" rx="' + f(cw.rx) + '" ry="' + f(cw.ry) + '" fill="#000"/></mask><g mask="url(#' + mid + ')">' + dv + '</g>';
    dv += '<ellipse cx="' + cw.cx + '" cy="' + cw.cy + '" rx="' + f(cw.rx) + '" ry="' + f(cw.ry) + '" fill="none" stroke="#f4eee0" stroke-width="7"/><ellipse cx="' + cw.cx + '" cy="' + cw.cy + '" rx="' + f(cw.rx + 4) + '" ry="' + f(cw.ry + 4) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="' + cw.cx + '" cy="' + cw.cy + '" rx="' + f(cw.rx - 4) + '" ry="' + f(cw.ry - 4) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="3 3"/>';
    // the trapped breath: a warm cloud of CO2 round the face, fewer O2
    var cl = "", n = Math.round(4 + (o.co2 == null ? .6 : o.co2) * 16);
    cl += puff(hd[0] + 24, hd[1] - 10, 34, "#d9b48a", .35) + puff(hd[0] + 60, hd[1] - 6, 30, "#d9b48a", .25);
    for (i = 0; i < n; i++) { var a = -2.6 + rnd(i * 3.3) * 3.6, rr = 46 + rnd(i * 5.1) * 60; cl += co2(cw.cx + Math.cos(a) * rr * 1.1, cw.cy + Math.sin(a) * rr * .45, .62, rnd(i) * 180 + t * 20); }
    for (i = 0; i < Math.max(1, 6 - n / 4); i++) cl += o2(cw.cx - 70 + i * 32, cw.cy - 34 + (i % 2) * 50, .6, i * 40);
    dv += '<clipPath id="' + mid + 'c"><ellipse cx="' + cw.cx + '" cy="' + cw.cy + '" rx="' + f(cw.rx - 6) + '" ry="' + f(cw.ry - 6) + '"/></clipPath><g clip-path="url(#' + mid + 'c)">' + cl + '</g>';
  }
  out += dv;
  if (o.toes) out += '';
  return { svg: place(x, y, s, out), head: [x + hd[0] * s, y + hd[1] * s], mouth: P.joints.mouth ? [x + P.joints.mouth[0] * s, y + P.joints.mouth[1] * s] : null };
}

// ════════ THE COT FROM ABOVE (after safe-sleep guidance photos): a wooden cot, rails and slats seen from above, a firm
//  mattress with a fitted sheet, the baby on its back. Local units: the cot's inside is 268 × 408, centre (0,0), head end up.
//  o.blanket: "none" | "chest" (tucked, no higher than the chest, arms out) | "head" (pulled over the face and head)
//  o.feet: true puts the baby's feet at the foot of the cot · o.clutter: pillow, bumper, a soft toy (unsafe) ·
//  o.wrap: thick quilt + hat (overheating) · o.baby: options for PERSON.baby ══
function cot(x, y, s, o) { o = o || {}; var out = "", t = now(), i, bs = o.bs || 1.05;
  // the frame: four rails, posts at the corners, slats along the long sides seen from above
  out += box([[-162, -232], [162, -232], [162, 232], [-162, 232]], WOODL, 2.4) + box([[-136, -206], [136, -206], [136, 206], [-136, 206]], WOODD, 2);
  out += box([[-134, -204], [134, -204], [134, 204], [-134, 204]], o.wrap ? "#efe2cc" : MAT, 2, 'cfin');
  for (i = 0; i < 14; i++) { var sy = -196 + i * 30; out += '<rect x="-158" y="' + sy + '" width="20" height="10" rx="3" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="1"/><rect x="138" y="' + sy + '" width="20" height="10" rx="3" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="1"/>'; }
  [[-162, -232], [162, -232], [-162, 232], [162, 232]].forEach(function (q) { out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="16" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (q[0] - 4) + '" cy="' + (q[1] - 4) + '" r="5" fill="#fff" opacity=".35"/>'; });
  // the fitted sheet's tucked corners
  [[-134, -204, 1, 1], [134, -204, -1, 1], [-134, 204, 1, -1], [134, 204, -1, -1]].forEach(function (q) { out += line([[q[0] + q[2] * 2, q[1] + q[3] * 30], [q[0] + q[2] * 26, q[1] + q[3] * 4]], SHEETD, 2, ' opacity=".8"'); });
  if (o.clutter) {   // a pillow at the head, a padded bumper round the sides, a soft toy
    out += solid([[-90, -196], [90, -196], [100, -150], [-100, -150]], PIL, 2) + line([[-60, -186], [-40, -160]], PILD, 2) + line([[50, -190], [60, -160]], PILD, 2);
    out += '<rect x="-134" y="-204" width="268" height="408" fill="none" stroke="#d9a7b4" stroke-width="22" opacity=".95"/><rect x="-134" y="-204" width="268" height="408" fill="none" stroke="' + INK + '" stroke-width="1.6"/><rect x="-123" y="-193" width="246" height="386" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    for (i = 0; i < 10; i++) out += line([[-134, -160 + i * 36], [-112, -160 + i * 36]], "#b98593", 2) + line([[112, -160 + i * 36], [134, -160 + i * 36]], "#b98593", 2);
    out += teddy(80, 150, .8, 25);
  }
  var by = o.feet === false ? -10 : 196 - 120 * bs, B = PERSON.baby(Object.assign({ x: 0, y: by, s: bs, breath: .5 + .5 * Math.sin(t * 2.4) }, o.baby || {}));
  out += B.svg;
  var J = B.joints;
  if (o.blanket === "chest") {   // tucked in under the mattress at the sides and foot, the top edge folded back across the chest
    var tY = J.chest[1] + 4, bl = [[-132, tY + 6], [132, tY + 6], [132, 202], [-132, 202]];
    out += box(bl, "#e9c9a5", 2.2) + '<rect x="-132" y="' + f(tY) + '" width="264" height="26" fill="#f4e3cc" stroke="' + INK + '" stroke-width="2"/>';
    for (i = 0; i < 8; i++) out += line([[-120 + i * 34, tY + 40], [-112 + i * 34, 196]], "#d4a87e", 1.4, ' stroke-dasharray="4 4" opacity=".8"');
    out += line([[-60, tY + 40], [-40, J.hips[1]], [-30, 196]], "#c99a70", 3, ' opacity=".7"') + line([[60, tY + 40], [40, J.hips[1]], [30, 196]], "#c99a70", 3, ' opacity=".7"') + hatchBand([[90, tY + 40], [110, 196]], 30, .5);
  }
  if (o.blanket === "head") {   // the same kind of blanket pulled up over the face: the baby's shape shows through, bumps at the head, hands, knees and feet
    var hy = J.head[1], hx = J.head[0], b2 = bs, BLc = "#c7b2d6", BLd = "#9c86b2", BLl = "#e3d6ec";
    var cv = [[-132, hy - 56 * b2], [-70, hy - 62 * b2], [-30, hy - 50 * b2], [0, hy - 58 * b2], [36, hy - 48 * b2], [80, hy - 64 * b2], [132, hy - 54 * b2], [132, 202], [-132, 202]];
    var bk = solid(cv, BLc, 2.4), dots = "";
    for (i = 0; i < 70; i++) { var dx = -124 + (i % 9) * 31 + (Math.floor(i / 9) % 2) * 15, dy = hy - 40 * b2 + Math.floor(i / 9) * 34; dots += '<circle cx="' + f(dx) + '" cy="' + f(dy) + '" r="3.2" fill="' + BLl + '" opacity=".9"/>'; }
    var bumps = [[hx, hy, 34, 38], [J.head[0] - 56 * b2, hy - 4 * b2, 14, 14], [J.head[0] + 56 * b2, hy - 4 * b2, 14, 14], [0, J.chest[1] + 20, 40, 52], [-46 * b2, J.hips[1] + 28 * b2, 20, 18], [46 * b2, J.hips[1] + 28 * b2, 20, 18], [J.feet[0][0], J.feet[0][1], 16, 13], [J.feet[1][0], J.feet[1][1], 16, 13]];
    bumps.forEach(function (q) { dots += '<ellipse cx="' + f(q[0] + 4) + '" cy="' + f(q[1] + 5) + '" rx="' + f(q[2] * b2 + 4) + '" ry="' + f(q[3] * b2 + 4) + '" fill="' + BLd + '" opacity=".55" filter="url(#cfsoft)"/><ellipse cx="' + f(q[0] - 3) + '" cy="' + f(q[1] - 4) + '" rx="' + f(q[2] * b2) + '" ry="' + f(q[3] * b2) + '" fill="' + BLl + '" opacity=".55" filter="url(#cfsoft)"/>'; });
    [[[hx - 26 * b2, hy + 30 * b2], [-70, hy + 110], [-110, 196]], [[hx + 26 * b2, hy + 30 * b2], [70, hy + 110], [110, 196]], [[hx - 36 * b2, hy], [-100, hy - 20], [-128, hy - 30]], [[hx + 36 * b2, hy], [100, hy - 20], [128, hy - 30]], [[0, J.chest[1] + 70], [0, 196]]].forEach(function (q) { dots += line(q, BLd, 3, ' opacity=".8"') + line(q.map(function (p) { return [p[0] - 4, p[1]]; }), BLl, 2, ' opacity=".8"'); });
    dots += '<ellipse cx="' + f(hx) + '" cy="' + f(hy) + '" rx="' + f(36 * b2) + '" ry="' + f(40 * b2) + '" fill="none" stroke="' + BLd + '" stroke-width="2" opacity=".7"/>';
    out += bk + clipTo(cv, dots);
  }
  if (o.wrap) {   // a thick quilt wound round, a second blanket on top, a heavy hat (in o.baby), heat rising
    var wy = J.chest[1] - 14;
    out += solid([[-120, wy], [-60, wy - 14], [0, wy - 8], [60, wy - 14], [120, wy], [128, 120], [100, 196], [-100, 196], [-128, 120]], "#c86a5a", 2.4) +
      solid([[-110, wy + 50], [110, wy + 40], [120, 190], [-120, 190]], "#e6a24c", 2.2);
    for (i = 0; i < 6; i++) out += line([[-100 + i * 40, wy + 60], [-96 + i * 40, 186]], "#b77c2c", 1.6, ' stroke-dasharray="5 4"');
    for (i = 0; i < 9; i++) { var hx = -110 + i * 28, ph = t * 3 + i; out += line([[hx, wy - 30], [hx + 8 * Math.sin(ph), wy - 60], [hx - 6 * Math.sin(ph + 1), wy - 90]], "#e2552e", 3, ' opacity=".55"'); }
  }
  return { svg: place(x, y, s, out), joints: { head: [x + J.head[0] * s, y + J.head[1] * s], chest: [x + J.chest[0] * s, y + J.chest[1] * s], feet: J.feet.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }) } };
}
function teddy(x, y, s, rot) { var c = "#b9875a", d = "#8e6238", g = "";
  [[-26, -40], [26, -40]].forEach(function (q) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" fill="' + d + '"/>'; });
  [[-30, 18], [30, 18], [-20, 52], [20, 52]].forEach(function (q) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="13" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; });
  g += '<ellipse cx="0" cy="24" rx="28" ry="34" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="28" rx="16" ry="20" fill="#d6aa7c"/><circle cx="0" cy="-22" r="28" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<ellipse cx="0" cy="-12" rx="12" ry="9" fill="#d6aa7c"/><circle cx="0" cy="-15" r="3.6" fill="' + INK + '"/><circle cx="-10" cy="-28" r="3" fill="' + INK + '"/><circle cx="10" cy="-28" r="3" fill="' + INK + '"/>';
  return place(x, y, s, g + '<ellipse cx="0" cy="0" rx="40" ry="70" fill="url(#cfs)"/>', rot); }

// ════════ TWO JARS OF AIR: room air (0.04% CO2) and the air you breathe out (about 4%): a hundred times more ══
function jars(x, y, s, o) { o = o || {}; var out = "", t = now(), i;
  function jar(cx, n, lab, pct, col) { var g = "", J = [[cx - 90, -150], [cx + 90, -150], [cx + 96, -120], [cx + 96, 150], [cx + 80, 170], [cx - 80, 170], [cx - 96, 150], [cx - 96, -120]];
    g += shape(J, "#dcebf2", 2.4, ' fill-opacity=".55"') + '<rect x="' + (cx - 98) + '" y="-176" width="196" height="30" rx="6" fill="' + WOODL + '" stroke="' + INK + '" stroke-width="2.2"/>';
    var mol = ""; for (var k = 0; k < 26; k++) mol += o2(cx - 70 + rnd(k * 3 + cx) * 140, -120 + rnd(k * 7 + cx) * 270, .9, rnd(k) * 180);
    for (k = 0; k < n; k++) mol += co2(cx - 66 + rnd(k * 11 + cx * 2) * 132, -116 + rnd(k * 13 + cx) * 262, .95, rnd(k * 2) * 180 + t * 15);
    g += clipTo(J, mol) + line([[cx - 76, -110], [cx - 76, 140]], "#fff", 6, ' opacity=".55"') + line([[cx + 70, -100], [cx + 74, 130]], "#7c99a8", 4, ' opacity=".4"');
    g += '<rect x="' + (cx - 70) + '" y="196" width="140" height="44" rx="10" fill="' + col + '"/>' + txt(cx, 226, pct, 26, "#fbf8f1", 800) + txt(cx, 286, lab, 26, INK, 800);
    return g; }
  out += jar(-130, 1, "هوا الأوضة", "0.04%", BLUE) + jar(130, 34, "النفس اللي طالع", "4%", ORANGE);
  out += '<circle cx="0" cy="-10" r="38" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.4"/>' + txt(0, 2, "×100", 26, "#fff", 800);
  return place(x, y, s, out); }

// ════════ THREE GAUGES under the duvet: oxygen falling, CO2 rising, heat rising (o.k 0..1 how far the night has gone) ══
function gauges(x, y, s, o) { o = o || {}; var k = o.k == null ? .8 : o.k, out = "";
  function bar(cx, lab, lvl, col, up) { var g = '<rect x="' + (cx - 34) + '" y="-180" width="68" height="300" rx="16" fill="#f4eee0" stroke="' + INK + '" stroke-width="2.4"/>';
    var h = 280 * lvl; g += '<rect x="' + (cx - 24) + '" y="' + f(110 - h) + '" width="48" height="' + f(h) + '" rx="10" fill="' + col + '"/><rect x="' + (cx - 24) + '" y="' + f(110 - h) + '" width="14" height="' + f(h) + '" rx="6" fill="#fff" opacity=".3"/>';
    for (var i = 0; i < 6; i++) g += line([[cx + 34, -150 + i * 50], [cx + 22, -150 + i * 50]], INK, 1.6);
    g += arrow(up ? [[cx, -200], [cx, -250]] : [[cx, -250], [cx, -200]], up ? RED : BLUE, 7, 22) + txt(cx, 168, lab, 26, INK, 800);
    return g; }
  out += bar(-180, "أكسجين", 1 - .65 * k, "#6fa8c8", false) + bar(0, "كربون", .2 + .7 * k, "#4a4440", true);
  // the third: a thermometer
  var g = '<rect x="146" y="-180" width="68" height="260" rx="34" fill="#f4eee0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="180" cy="100" r="44" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.4"/><circle cx="168" cy="88" r="12" fill="#fff" opacity=".35"/>';
  var hh = 220 * (.3 + .6 * k); g += '<rect x="168" y="' + f(70 - hh) + '" width="24" height="' + f(hh + 20) + '" rx="12" fill="' + RED + '"/>';
  for (var i = 0; i < 6; i++) g += line([[214, -150 + i * 40], [202, -150 + i * 40]], INK, 1.6);
  out += g + arrow([[180, -200], [180, -250]], RED, 7, 22) + txt(180, 176, "حرارة", 26, INK, 800);
  return place(x, y, s, out); }

// ════════ THE PAPER BAG: a man blowing into a brown paper bag and breathing it back (after a photo of the old
//  hyperventilation trick); creases, the folded rim, the bag puffing in and out with each breath (o.k 0..1) ══
function bagMan(x, y, s, o) { o = o || {}; var t = now(), k = o.k == null ? .5 + .5 * Math.sin(t * 2) : o.k, out = "";
  // in profile, facing right: both hands hold the bag's neck round the nose and mouth (side view so the arms read clearly)
  var base = { x: 0, y: 0, s: 1.6, dir: 1, outfit: "casual", face: { eyes: .35, brows: "worried", tired: true }, head: { tilt: 6 } };
  var P = PERSON.side(Object.assign({}, base, { arms: [{ sh: 50, el: 138, hand: "relaxed" }, { sh: 46, el: 142, hand: "relaxed" }] }));
  out += P.svg;
  var hd = P.joints.head, mx = hd[0] + 30 * 1.6, my = hd[1] + 22 * 1.6;   // the bag's opening, round the nose and mouth
  var w = 30 + k * 6, L = 70 + k * 10;
  // the sack in profile: the folded rim at the face, the body swelling forward and down as he breathes out, gussets, creases
  var BG = [[mx - 6, my - 26], [mx + 18, my - 30], [mx + 40 + w * .5, my - 18], [mx + 30 + L, my + 4], [mx + 26 + L, my + 30 + w * .5], [mx + 10, my + 44], [mx - 8, my + 30]];
  out += solid(BG, BAG, 2.4) + '<path d="' + poly([[mx - 12, my - 30], [mx + 6, my - 34], [mx + 10, my + 46], [mx - 10, my + 34]]) + '" fill="' + BAGL + '" stroke="' + INK + '" stroke-width="2"/>';
  out += line([[mx + 30, my - 18], [mx + 20 + L, my + 4]], BAGD, 2.2) + line([[mx + 24, my + 36], [mx + 18 + L, my + 26]], BAGD, 2.2) + line([[mx + 40, my - 6], [mx + 60, my + 14], [mx + 80, my + 6]], BAGD, 1.6, ' opacity=".8"') + hatchBand([[mx + 30, my + 26], [mx + 14 + L, my + 22]], 12, .6);
  // the near hand back over the bag's neck
  var e = P.joints.elbow, wr = P.joints.wrist;
  out += PERSON.hand(wr, Math.atan2(wr[1] - e[1], wr[0] - e[0]), "relaxed", 1, 1.6);
  // the cycle: breath out into the bag, the same air back in
  out += arrow([[mx + 40, my - 70], [mx + 110, my - 60], [mx + 140, my - 10]], ORANGE, 5, 18) + arrow([[mx + 130, my + 80], [mx + 70, my + 100], [mx + 20, my + 70]], BLUE, 5, 18);
  return { svg: place(x, y, s, out), mouth: [x + mx * s, y + my * s] }; }

// ════════ THE BRAIN IN MIDLINE SECTION inside a head in profile (after an anatomy diagram): cerebrum with its folds, the
//  corpus callosum, cerebellum, and the brainstem (midbrain, pons, medulla) where the CO2 sensors sit; o.alarm 0..1 the
//  sensor lights and sends a signal down to "wake / move" ══
function brain(x, y, s, o) { o = o || {}; var t = now(), al = o.alarm == null ? .6 + .4 * Math.sin(t * 6) : o.alarm, out = "", i;
  // the head in profile, facing right: skull line, face, ear, neck
  var HD = [[-150, -40], [-140, -140], [-80, -210], [10, -226], [100, -196], [150, -130], [168, -70], [176, -40], [200, -10], [186, 10], [190, 30], [178, 44], [184, 60], [170, 80], [160, 120], [120, 140], [60, 150], [50, 260], [-80, 260], [-90, 140], [-140, 60]];
  out += solid(HD, "#e9b598", 2.4) + line([[176, -40], [200, -10], [186, 10]], INK, 2) + '<path d="M150 -60 Q160 -68 170 -62" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  out += '<path d="M-80 0 Q-60 -20 -46 6 Q-50 34 -74 30" fill="#d99f82" stroke="' + INK + '" stroke-width="2"/>';
  // the skull cut: a bone rim, the brain inside
  var SK = [[-130, -40], [-122, -130], [-70, -192], [10, -206], [92, -178], [134, -120], [146, -60], [120, -30], [40, -10], [-20, 0], [-60, 30], [-110, 20]];
  out += shape(SK, "#f2e8d8", 4);
  var BR = [[-118, -50], [-110, -128], [-64, -180], [10, -192], [86, -166], [124, -114], [132, -66], [104, -42], [40, -30], [-10, -24], [-60, -16], [-100, -20]];
  out += solid(BR, BRAIN, 2.2);
  var gy = ""; for (i = 0; i < 26; i++) { var a = rnd(i * 4) * 6.28, cx = -10 + Math.cos(a) * (40 + rnd(i) * 80), cy = -100 + Math.sin(a) * (40 + rnd(i * 2) * 50);
    gy += line([[cx - 18, cy], [cx - 6, cy - 10 + rnd(i * 3) * 8], [cx + 8, cy + 4], [cx + 18, cy - 6]], BRAIND, 2.2, ' opacity=".8"'); }
  out += clipTo(BR, gy) + line([[-70, -80], [0, -110], [60, -92], [90, -70]], "#f6e3dc", 10) + line([[-70, -80], [0, -110], [60, -92], [90, -70]], BRAIND, 2);
  // cerebellum: rounded, fine parallel folds
  var CB = [[-110, -24], [-60, -14], [-30, 0], [-40, 24], [-90, 30], [-118, 6]];
  out += solid(CB, "#dfa293", 2) + clipTo(CB, [0, 1, 2, 3, 4, 5].map(function (j) { return line([[-120, -20 + j * 9], [-40, -6 + j * 9]], BRAIND, 1.6); }).join(""));
  // brainstem down to the spinal cord
  var BS = [[-20, -40], [14, -40], [20, -10], [12, 30], [8, 90], [-10, 90], [-14, 30], [-24, -6]];
  out += solid(BS, STEM, 2.2) + line([[-18, -10], [16, -10]], BRAIND, 1.6) + line([[-14, 24], [12, 24]], BRAIND, 1.6);
  // the sensor in the medulla: a glowing spot, waves sent up
  out += '<circle cx="-2" cy="44" r="' + f(22 + al * 10) + '" fill="' + ORANGE + '" opacity="' + f(.25 + al * .3) + '" filter="url(#cfglow)"/><circle cx="-2" cy="44" r="11" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 3; i++) out += '<path d="M' + (28 + i * 14) + ' ' + (30 - i * 4) + ' a 30 30 0 0 1 0 28" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity="' + f(.9 - i * .25) + '"/>';
  // CO2 arriving in the blood: a vessel along the stem with molecules
  out += line([[-60, 240], [-40, 160], [-30, 100], [-22, 60]], "#b8382b", 10, ' opacity=".55"') + co2(-52, 190, .7, 40) + co2(-36, 130, .7, 120);
  return place(x, y, s, out); }

// ════════ RISK ICONS: sleeping pills, a drink, heart and lungs, snoring with breathing stops ══
function pills(x, y, s) { var g = solid([[-34, -40], [34, -40], [38, 70], [-38, 70]], "#e6a24c", 2.2) + '<rect x="-40" y="-70" width="80" height="34" rx="6" fill="#f4f2ec" stroke="' + INK + '" stroke-width="2.2"/>' +
  '<rect x="-30" y="-4" width="60" height="44" rx="4" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.4"/>' + txt(0, 26, "منوم", 18, INK, 800);
  [[70, 50], [96, 64], [62, 80]].forEach(function (q, k) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="16" ry="9" transform="rotate(' + (k * 40) + ' ' + q[0] + ' ' + q[1] + ')" fill="#f4f2ec" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + (q[0] - 12) + ' ' + q[1] + ' H' + (q[0] + 12) + '" stroke="' + INK + '" stroke-width="1" transform="rotate(' + (k * 40) + ' ' + q[0] + ' ' + q[1] + ')"/>'; });
  return place(x, y, s, g); }
function drink(x, y, s) { var g = solid([[-22, -90], [22, -90], [22, -40], [40, -10], [40, 90], [-40, 90], [-40, -10], [-22, -40]], "#5b7a3a", 2.2) + '<rect x="-24" y="-110" width="48" height="22" rx="4" fill="#d9a72e" stroke="' + INK + '" stroke-width="2"/>' +
  '<rect x="-32" y="10" width="64" height="44" rx="4" fill="#f1e6c8" stroke="' + INK + '" stroke-width="1.4"/>' + line([[-28, -20], [-30, 80]], "#fff", 6, ' opacity=".35"');
  g += '<path d="M60 0 L110 0 L104 90 L66 90 Z" fill="#e3b24a" opacity=".8" stroke="' + INK + '" stroke-width="2"/><path d="M60 0 L110 0 L108 18 L62 18 Z" fill="#fbf3dc" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, g); }
function heartLungs(x, y, s) { var g = "";
  [-1, 1].forEach(function (sd) { var L = [[sd * 14, -70], [sd * 50, -76], [sd * 78, -30], [sd * 84, 40], [sd * 66, 80], [sd * 24, 76], [sd * 14, 10]]; g += solid(L, "#e7a3a0", 2.2) + [0, 1, 2].map(function (k) { return line([[sd * 14, -40 + k * 10], [sd * (40 + k * 8), -10 + k * 20], [sd * (50 + k * 6), 40 + k * 8]], "#c46e6a", 1.8); }).join(""); });
  g += line([[0, -110], [0, -70]], "#e9d6c3", 14) + line([[0, -110], [0, -70]], INK, 2, ' opacity=".4"');
  g += solid([[0, -4], [20, -24], [44, -14], [44, 14], [0, 58], [-44, 14], [-44, -14], [-20, -24]], RED, 2.4);
  g += line([[-70, 110], [-40, 110], [-30, 90], [-16, 130], [0, 80], [12, 110], [70, 110]], RED, 3);
  return place(x, y, s, g); }
function snorer(x, y, s) { var P = PERSON.side({ x: 0, y: 0, s: .8, dir: 1, rot: -90, face: { eyes: 0, mouth: "open" }, legs: [{ hip: 0, knee: 4, ankle: -10 }, { hip: 2, knee: 6, ankle: -8 }], arms: [{ sh: -4, el: 22 }, { sh: 2, el: 18 }] });
  var g = '<rect x="-180" y="20" width="380" height="30" rx="8" fill="' + SHEET + '" stroke="' + INK + '" stroke-width="2"/><path d="M-180 18 Q-150 -16 -100 -10 L-100 20 Z" fill="' + PIL + '" stroke="' + INK + '" stroke-width="2"/>' + P.svg;
  var hd = P.joints.head; g += txt(hd[0] + 40, hd[1] - 50, "Zzz", 30, INK, 800).replace("Noto Sans Arabic", "Noto Serif");
  g += '<rect x="' + (hd[0] + 80) + '" y="' + (hd[1] - 110) + '" width="96" height="44" rx="10" fill="' + RED + '"/>' + txt(hd[0] + 128, hd[1] - 80, "نفس وقف", 18, "#fff", 800);
  return place(x, y, s, g); }

// ════════ THE HEADACHE MORNING: a man sitting on the bed's edge, a hand to his forehead, eyes heavy, throbbing marks ══
function headache(x, y, s, o) { o = o || {}; var t = now(), out = "";
  var base = { x: 0, y: 0, s: 1.3, legs: "sit", outfit: "home", face: { eyes: .3, brows: "worried", tired: true, mouth: "frown" } };
  var h0 = PERSON.front(base).joints.head;
  var P = PERSON.front(Object.assign({}, base, { arms: [{ rel: [14, 96], hand: "relaxed", bend: 1 }, { to: [h0[0] + 30, h0[1] - 10], hand: "flat", bend: 1 }] }));
  // the bed's edge he sits on: the mattress, the rumpled duvet behind him
  out += box([[-300, 4], [300, 4], [300, 120], [-300, 120]], SHEET, 2.2) + box([[-300, 120], [300, 120], [300, 150], [-300, 150]], WOODD, 2) + solid([[-300, -40], [-200, -60], [-120, -20], [120, -30], [220, -70], [300, -50], [300, 30], [-300, 30]], DUV, 2.2);
  out += P.svg; var hd = P.joints.head;
  for (var i = 0; i < 3; i++) { var r = 60 + i * 16 + 6 * Math.sin(t * 6); out += '<path d="M' + f(hd[0] + r * .9) + ' ' + f(hd[1] - r * .7) + ' l10 -14 l-6 0 l10 -14" stroke="' + RED + '" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + (.9 - i * .25) + '"/>'; }
  out += '<path d="M' + f(hd[0] - 70) + ' ' + f(hd[1] - 70) + ' l-12 -12 M' + f(hd[0] - 80) + ' ' + f(hd[1] - 40) + ' l-16 -4" stroke="' + RED + '" stroke-width="3.4" stroke-linecap="round"/>';
  return place(x, y, s, out); }
function phone(x, y, s, o) { o = o || {}; var t = now(), k = o.tap || 0, out = "";
  out += '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#cfglass)" stroke="' + INK + '" stroke-width="3"/><rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#cfv)"/>';
  out += '<rect x="-131" y="-150" width="5" height="40" rx="2" fill="#3a3f4a"/><rect x="126" y="-170" width="5" height="70" rx="2" fill="#3a3f4a"/>';
  out += '<rect x="-114" y="-236" width="228" height="472" rx="26" fill="#fbf8f1"/>';
  out += '<rect x="-34" y="-226" width="68" height="18" rx="9" fill="#151820"/>';
  out += '<text x="96" y="-180" text-anchor="end" style="font:700 12px \'Noto Sans\';fill:#2a2016">9:41</text>';
  out += '<circle cx="62" cy="-130" r="36" fill="#f6efe0" stroke="' + ORANGE + '" stroke-width="3"/><text x="62" y="-128" text-anchor="middle" style="font:800 16px \'Noto Sans Arabic\';fill:#2a2016">إيه</text><text x="62" y="-110" text-anchor="middle" style="font:800 12px \'Noto Sans Arabic\';fill:#bd552f">الحكاية؟</text>';
  [["٢٤٠", "فيديو"], ["١٢٠ك", "متابع"]].forEach(function (q, i) { out += '<text x="' + (-20 - i * 60) + '" y="-134" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">' + q[0] + '</text><text x="' + (-20 - i * 60) + '" y="-114" text-anchor="middle" style="font:600 12px \'Noto Sans Arabic\';fill:#6d6a64">' + q[1] + '</text>'; });
  out += '<text x="96" y="-70" text-anchor="end" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">إيه الحكاية؟</text>';
  out += '<rect x="-60" y="-56" width="156" height="7" rx="3" fill="#d8d1c2"/><rect x="-20" y="-42" width="116" height="7" rx="3" fill="#d8d1c2"/>';
  var glow = .5 + .5 * Math.sin(t * 5);
  out += '<rect x="-98" y="-24" width="196" height="44" rx="22" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="-98" y="-24" width="196" height="44" rx="22" fill="none" stroke="#8fc0e0" stroke-width="' + f(4 + glow * 5) + '" opacity="' + f(.3 + .4 * glow) + '"/>' +
         '<text x="8" y="5" text-anchor="middle" style="font:800 17px \'Noto Sans Arabic\';fill:#fff">اللينك في البايو</text><path d="M-74 -6 a6 6 0 0 1 8 -8 l6 6 a6 6 0 0 1 -8 8 M-62 6 a6 6 0 0 1 -8 8 l-6 -6 a6 6 0 0 1 8 -8" stroke="#fff" stroke-width="2.4" fill="none"/>';
  var thumbs = ["#d9c9a8", "#c9b48d", "#e0cfae"]; for (var i = 0; i < 6; i++) { var tx = -106 + (i % 3) * 72, ty = 40 + Math.floor(i / 3) * 98; out += '<rect x="' + tx + '" y="' + ty + '" width="68" height="94" fill="' + thumbs[i % 3] + '" stroke="' + INK + '" stroke-width="1"/><path d="M' + (tx + 28) + ' ' + (ty + 38) + ' l14 9 l-14 9 z" fill="#fff" opacity=".8"/>'; }
  if (k > 0) { out += '<circle cx="0" cy="-2" r="' + f(14 + k * 50) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - k) + '"/><circle cx="0" cy="-2" r="14" fill="' + BLUE + '" opacity=".35"/>'; }
  return place(x, y, s, out); }



// a pair of wool socks (for the solution: warm feet instead of a buried head)
function socks(x, y, s) { var g = "";
  [[-40, 0, -8], [40, 10, 8]].forEach(function (q) { var S = [[-26, -90], [26, -90], [28, 20], [70, 50], [74, 80], [40, 92], [-10, 70], [-28, 30]];
    var inner = solid(S, "#9c4f3c", 2.2) + '<rect x="-28" y="-96" width="56" height="30" rx="6" fill="#b8654e" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) inner += line([[-22 + i * 9, -92], [-22 + i * 9, -70]], "#7d3a2b", 1.6);
    inner += line([[-26, -20], [26, -20]], "#f1e6c8", 6) + line([[-27, 0], [27, 0]], "#f1e6c8", 6) + '<path d="M46 56 Q70 60 72 80" stroke="#f1e6c8" stroke-width="10" fill="none" opacity=".9"/>';
    g += place(q[0], q[1], 1, inner, q[2]); });
  return place(x, y, s, g); }
return { socks: socks, box: box, poly: poly, cot: cot, teddy: teddy, jars: jars, gauges: gauges, bagMan: bagMan, brain: brain, pills: pills, drink: drink, heartLungs: heartLungs, snorer: snorer, headache: headache, phone: phone, DEFS: DEFS, room: room, nightstand: nightstand, bed: bed, co2: co2, o2: o2, puff: puff, arrow: arrow, txt: txt,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, hatchBand: hatchBand,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED, GREEN: GREEN, DUV: DUV } };
})();
