/* «ضرس العقل» — the episode's own drawings (sketch style). Self-contained SVG builders, used by shots.js and review.html.
   The lower jaw is cut open from the side the way the impacted-wisdom-tooth diagrams show it (refs/SOURCES.md): the gum on
   top, the cut bone with its spongy inside, the molars with crown, neck, two roots and the pulp, the ramus rising at the back.
   Panel units: 640 × 786. The back of the mouth is on the left (the ramus), the front on the right. */
var WT = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var BONE = "#e6d0a2", BONED = "#cdb27c", BONEL = "#f1e2bf", GUM = "#dc8f88", GUMD = "#c27069", ENAMEL = "#f7f3ea", ROOT = "#ece0c4",
    PULP = "#e3a196", SAC = "#efe0c4", NERVE = "#e2b34a", RED = "#c8453c", DECAY = "#6b4a2e";
function f(n) { return (+n).toFixed(1); }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
var CL = 0;
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function PZ(pts) { var n = pts.length, d = "", m = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, s = m(pts[n - 1], pts[0]); d = "M" + f(s[0]) + " " + f(s[1]); for (var i = 0; i < n; i++) { var q = m(pts[i], pts[(i + 1) % n]); d += " Q" + f(pts[i][0]) + " " + f(pts[i][1]) + " " + f(q[0]) + " " + f(q[1]); } return d + " Z"; }   // closed smooth
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { if (ex && ex.indexOf(' stroke="') >= 0) return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + ex + '/>'; return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(pts, fill, sw, ex) { if (ex && ex.indexOf(' stroke="') >= 0) return '<path d="' + PZ(pts) + '" fill="' + fill + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + ex + '/>'; return '<path d="' + PZ(pts) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function T(t, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + col + '">' + t + '</text>'; }

// ── one lower molar, seen from the cheek side and cut open: origin = top centre of the crown, y down, width w.
// o.crown 0..1 how much of the crown has formed (from the cusp tips down), o.root 0..1 root length, o.single: a premolar
// (one root, one cusp), o.pulp (default true), o.decay 0..1 a cavity on the back face, o.xray: x-ray colours.
function molar(w, o) {
  o = o || {}; var cr = o.crown == null ? 1 : o.crown, rt = o.root == null ? 1 : o.root, g = "", id = "mc" + (++CL);
  var hw = w / 2, H = 64, R = 118 * rt;
  var en = o.xray ? "#f4f6f6" : ENAMEL, ro = o.xray ? "#d9dcdc" : ROOT, ink = o.xray ? "#9aa0a6" : INK;
  var crown = o.single
    ? [[-hw * .78, H - 4], [-hw, H * .55], [-hw * .92, H * .22], [-hw * .55, 4], [-hw * .1, -6], [hw * .2, -3], [hw * .6, 6], [hw * .94, H * .25], [hw, H * .55], [hw * .78, H - 4]]
    : [[-hw * .8, H - 4], [-hw * 1.0, H * .55], [-hw * .98, H * .22], [-hw * .84, 6], [-hw * .55, -6], [-hw * .3, 2], [-hw * .05, 8], [hw * .2, 0], [hw * .5, -6], [hw * .82, 5], [hw * .98, H * .22], [hw * 1.0, H * .55], [hw * .8, H - 4]];
  // roots: two (mesial on the right, distal on the left), curving a little to the back; one for a premolar
  var roots = "";
  if (R > 2) {
    if (o.single) roots = shape([[-hw * .78, H - 8], [-hw * .62, H + R * .5], [-hw * .3, H + R * .94], [-hw * .05, H + R], [hw * .2, H + R * .92], [hw * .55, H + R * .5], [hw * .78, H - 8]], ro, 2, ' stroke="' + ink + '"');
    else {
      roots += shape([[-hw * .82, H - 8], [-hw * .86, H + R * .45], [-hw * .9, H + R * .85], [-hw * .72, H + R], [-hw * .5, H + R * .9], [-hw * .3, H + R * .5], [-hw * .12, H + 14], [hw * .12, H + 14], [hw * .26, H + R * .5], [hw * .42, H + R * .92], [hw * .64, H + R * 1.02], [hw * .82, H + R * .86], [hw * .84, H + R * .45], [hw * .82, H - 8]], ro, 2, ' stroke="' + ink + '"');
    }
  }
  g += roots;
  // crown (clipped from the top down while it forms)
  var cy = -10 + (H + 14) * cr, inner = blob(crown, en, 2.2, ' stroke="' + ink + '"');
  // the pulp: chamber in the crown with two horns, canals down the roots
  if (o.pulp !== false && cr > .7) {
    var pp = o.single ? [[-hw * .1, H + R * .8], [-hw * .22, H * .62], [-hw * .15, H * .38], [0, H * .34], [hw * .15, H * .38], [hw * .22, H * .62], [hw * .1, H + R * .8]]
      : [[-hw * .66, H + R * .85], [-hw * .6, H + 8], [-hw * .48, H * .62], [-hw * .4, H * .36], [-hw * .25, H * .5], [0, H * .52], [hw * .25, H * .5], [hw * .4, H * .36], [hw * .48, H * .62], [hw * .56, H + 8], [hw * .6, H + R * .85], [hw * .52, H + R * .85], [hw * .44, H + 16], [-hw * .5, H + 16], [-hw * .58, H + R * .85]];
    if (R < 20) pp = pp.map(function (p) { return [p[0], Math.min(p[1], H + 4)]; });
    inner += shape(pp, o.xray ? "#7c8288" : PULP, 1.4, ' stroke="' + (o.xray ? "#7c8288" : "#b56f63") + '"');
  }
  if (!o.xray) inner += line([[-hw * .74, H * .6], [-hw * .76, H * .3]], "#e4dccb", 3) + '<path d="' + P([[-hw * .9, H - 6], [-hw * .7, H - 10], [hw * .7, H - 10], [hw * .9, H - 6]]) + '" stroke="#d9ceb4" stroke-width="1.4" fill="none"/>';   // shine, the neck line
  if (o.decay) inner += blob([[-hw * .98, H * .42], [-hw * .7, H * .32], [-hw * .55, H * .52], [-hw * .72, H * .75], [-hw * .97, H * .72]], DECAY, 1.4, ' opacity="' + f(o.decay) + '"');
  g += cr < 1 ? '<clipPath id="' + id + '"><rect x="' + f(-w) + '" y="-30" width="' + f(2 * w) + '" height="' + f(cy + 30) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>' +
      line([[-hw * .95, cy], [hw * .95, cy]], o.xray ? "#9aa0a6" : "#cdbd9a", 1.4, ' stroke-dasharray="4 4"') : inner;
  return g;
}

// ── the lower jaw cut open from the side. x0,y0 = where the occlusal line meets the first molar's centre (local 380, 0).
// o.room: x of the ramus's front edge at the bone crest (160 roomy, 210 tight) · o.m1, o.m2, o.m3: {crown, root, rise 0 (deep
// in the bone) .. 1 (up in line), tilt deg (+ leans its crown forward onto the tooth in front), dx} or null (not there yet)
// o.pm: show the premolars · o.xray · o.inflame 0..1 the gum over the wisdom tooth swells · o.canal (default true)
// o.ghost: a dashed outline where the tooth would sit · o.sac: show the follicle around a forming tooth
function jaw(x0, y0, s, o) {
  o = o || {}; var g = "", room = o.room == null ? 120 : o.room, xr = o.xray;
  var bone = xr ? "#6a6f76" : BONE, boned = xr ? "#585d63" : BONED, crest = 78, bot = 330;
  var X = function (x) { return x; };
  // the bone: body + ramus rising at the back (left)
  var B = [[760, crest + 4], [520, crest], [room, crest - 2], [room - 14, 30], [room - 34, -60], [room - 58, -170], [room - 70, -260], [-300, -260], [-300, bot - 20], [room - 160, bot + 12], [room - 40, bot + 18], [300, bot + 12], [760, bot + 4]];
  g += shape(B, bone, 2.4, xr ? ' stroke="#3d4147"' : "");
  // cortical rim inside the cut and the spongy bone dots
  g += line([[760, bot - 12], [300, bot], [room - 40, bot + 6], [room - 160, bot]], boned, 6) + line([[room - 4, crest + 8], [room - 22, 20], [room - 44, -80], [room - 64, -200]], boned, 5);
  for (var i = 0; i < 90; i++) { var bx = room - 120 + rnd(i) * (760 - room + 120), by = crest + 30 + rnd(i + 99) * (bot - crest - 50); g += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(3 + rnd(i + 7) * 5) + '" ry="' + f(2 + rnd(i + 3) * 3) + '" fill="none" stroke="' + boned + '" stroke-width="1.4"/>'; }
  // the nerve canal (the inferior alveolar nerve) running along the bone under the roots
  if (o.canal !== false) { var cn = [[room - 120, -40], [room - 60, 150], [room, 238], [300, 262], [760, 262]]; g += line(cn, xr ? "#4f5359" : "#b99a63", 16) + line(cn, xr ? "#7a7f86" : "#f3e3bd", 11) + line(cn, xr ? "#9a9fa6" : NERVE, 3.4) + line(cn, xr ? "#c9cdd2" : "#c8453c", 7, ' stroke-dasharray="16 18" stroke-dashoffset="' + f(-now() * 70) + '" opacity=".9"'); }   // the nerve and its vessel: a calm pulse running along the canal
  // the teeth (premolars on the right, then M1, M2, M3 to the back)
  function put(x, y, w, t, inner, op) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(t || 0) + ')"' + (op != null ? ' opacity="' + op + '"' : '') + '>' + inner + '</g>'; }
  if (o.pm !== false) { g += put(556, 4, 64, 0, molar(64, { single: true, xray: xr })) + put(488, 2, 68, 0, molar(68, { single: true, xray: xr })); }
  var slot = { m1: [400, 104], m2: [298, 100], m3: [200, 94] };
  ["m1", "m2", "m3"].forEach(function (k) {
    var q = o[k] === undefined ? (k === "m3" ? null : {}) : o[k]; var sx = slot[k][0], w = slot[k][1];
    if (k === "m3" && o.ghost) g += put(sx, 2, w, 0, blob([[-w / 2, 58], [-w / 2, 12], [-w * .3, -6], [w * .3, -6], [w / 2, 12], [w / 2, 58]], "none", 2, ' stroke="' + ORANGE + '" stroke-dasharray="7 6"'));
    if (!q) return;
    var rise = q.rise == null ? 1 : q.rise, deep = k === "m3" ? 150 : 140, y = lerp(deep, 0, rise), x = sx + (q.dx || 0);
    if (o.sac && rise < .9) g += put(x, y + (q.crown || 1) * 30, w, q.tilt, '<ellipse cx="0" cy="0" rx="' + f(w * .66) + '" ry="' + f(52) + '" fill="' + (xr ? "#4b4f55" : SAC) + '" stroke="' + (xr ? "#3d4147" : "#b79e72") + '" stroke-width="1.6" stroke-dasharray="5 4"/>');
    g += put(x, y, w, q.tilt, molar(w, { crown: q.crown, root: q.root, decay: q.decay, xray: xr }), q.op);
  });
  // the gum: a pink band over the bone crest that hugs the necks of the teeth that are through, and covers the rest
  var gum = xr ? null : [[760, 38], [590, 40], [556, 56], [522, 38], [488, 56], [452, 38], [400, 58], [349, 38], [298, 58], [248, 38]];
  if (gum) {
    var m3 = o.m3, up = m3 && (m3.rise == null ? 1 : m3.rise) > .9 && !(m3.tilt > 20);
    gum = gum.concat(up ? [[200, 58], [152, 40]] : m3 && m3.half ? [[226, 60], [196, 54], [150, 36]] : [[200, 40], [150, 36]]);
    gum = gum.filter(function (p) { return p[0] > room + 12; }).concat([[room + 4, 40], [room - 8, 24], [room - 22, -20], [room - 26, -20], [room - 12, 30], [room - 4, crest + 10], [room + 30, crest + 16], [760, crest + 16]]);
    var sw = o.inflame || 0;
    g += shape(gum, GUM, 2.2);
    g += line([[750, 64], [600, 66], [420, 66], [240, 64], [room + 10, 60]], GUMD, 1.6, ' opacity=".6"');
    if (sw) { var bx2 = 196, by2 = 40; g += blob([[bx2 - 56, by2 + 16], [bx2 - 40, by2 - 14 * sw], [bx2 - 6, by2 - 24 * sw], [bx2 + 30, by2 - 12 * sw], [bx2 + 44, by2 + 18], [bx2, by2 + 30]], mix(GUM, RED, sw), 2.2);
      for (var p = 0; p < 3; p++) { var a = -2.3 + p * .7, r1 = 70 + 6 * Math.sin(now() * 6 + p), r2 = r1 + 30; g += line([[bx2 + Math.cos(a) * r1, by2 + Math.sin(a) * r1], [bx2 + Math.cos(a) * (r1 + 12) + 6, by2 + Math.sin(a) * (r1 + 12)], [bx2 + Math.cos(a) * r2, by2 + Math.sin(a) * r2]], ORANGE, 4, ' opacity="' + f(sw) + '"'); } }
  }
  return '<g transform="translate(' + f(x0 - 380 * s) + ' ' + f(y0) + ') scale(' + f(s) + ')">' + g + '</g>';
}
function mix(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); }).join(""); }

// ── the lower teeth from above (the U of the arch), front at the bottom. hi: which wisdom teeth glow (0..1); m3: 0 hides them
function arch(cx, cy, s, o) {
  o = o || {}; var g = "", hi = o.hi || 0, m3 = o.m3 == null ? 1 : o.m3;
  // gum horseshoe
  var outer = [], inner = [];
  for (var i = 0; i <= 24; i++) { var a = Math.PI * i / 24; outer.push([Math.cos(a) * 170, -Math.sin(a) * 0 + Math.sin(a) * 150 - (1 - Math.sin(a)) * 160 + 0]); }
  // build the U: two straight-ish sides joined by a round front
  function U(r, dy) { var pts = []; for (var i = 0; i <= 12; i++) pts.push([-r, -200 + i * 14]); for (var j = 0; j <= 20; j++) { var a = Math.PI * j / 20; pts.push([-r * Math.cos(a), -32 + r * .9 * Math.sin(a) + dy]); } for (var k = 12; k >= 0; k--) pts.push([r, -200 + k * 14]); return pts; }
  var O = U(150, 0), I = U(70, -30);
  g += '<path d="' + P(O) + ' L' + P(I.reverse()).slice(1) + ' Z" fill="' + GUM + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // teeth along the mid curve: incisors, canine, two premolars, three molars each side
  var W = [20, 22, 26, 30, 30, 46, 44, 42];   // tooth widths along the arch from the middle out
  [-1, 1].forEach(function (sd) {
    var dist = 0; var path = function (d) {   // walk along the mid line (radius 110): the front arc first, then straight back
      var arc = Math.PI * 110 / 2; if (d < arc) { var a = d / 110; return [sd * 110 * Math.sin(a), -32 + 99 * Math.cos(a), sd * a]; } return [sd * 110, -32 - (d - arc), sd * Math.PI / 2]; };
    for (var t = 0; t < 8; t++) {
      var w = W[t]; dist += w / 2 + 1.5; var p = path(dist); dist += w / 2 + 1.5;
      if (t === 7 && m3 <= 0) continue;
      var big = t >= 5, glow = t === 7 ? hi : 0, h = big ? 50 : t >= 3 ? 36 : 22;
      var inner = big ? blob([[-w / 2, -h / 2 + 6], [-w / 2 + 6, -h / 2], [0, -h / 2 + 4], [w / 2 - 6, -h / 2], [w / 2, -h / 2 + 6], [w / 2, h / 2 - 6], [w / 2 - 6, h / 2], [0, h / 2 - 3], [-w / 2 + 6, h / 2], [-w / 2, h / 2 - 6]], t === 7 ? mix(ENAMEL, "#f3c9a0", glow) : ENAMEL, 2) +
          line([[-w * .3, 0], [w * .3, 0]], "#cdbd9a", 1.6) + line([[0, -h * .3], [0, h * .3]], "#cdbd9a", 1.6)
        : blob([[-w / 2, -h / 2 + 4], [0, -h / 2], [w / 2, -h / 2 + 4], [w / 2, h / 2 - 4], [0, h / 2], [-w / 2, h / 2 - 4]], ENAMEL, 2);
      g += '<g transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + f(-p[2] * 180 / Math.PI) + ')"' + (t === 7 && m3 < 1 ? ' opacity="' + f(m3) + '"' : "") + '>' + inner + '</g>';
      if (glow > 0 && t === 7) g += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(36 + 3 * Math.sin(now() * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="8 6" opacity="' + f(glow) + '"/>';
    }
  });
  return '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ── a microbus (the white Toyota HiAce seen from its side, door open), seats full; the last man squeezed at the door.
// k: 0..1 the last man gets in (he slides from outside to the doorway, leaning)
function microbus(x0, y0, s, k, t) {
  var g = "", c = (window.PERSON && PERSON.colors) || {};
  var body = [[0, 210], [0, 40], [20, 10], [380, 0], [430, 8], [480, 50], [510, 120], [520, 210]];
  var bid = "mbb" + (++CL);
  g += shape(body, "#f2efe8", 2.6) + '<clipPath id="' + bid + '"><path d="' + P(body) + ' Z"/></clipPath><g clip-path="url(#' + bid + ')"><rect x="0" y="150" width="540" height="26" fill="#2f6f8f"/><path d="M0 150 H540 M0 176 H540" stroke="' + INK + '" stroke-width="1.6"/></g>' + shape(body, "none", 2.6);   // white body, the blue stripe
  // windows with the passengers' heads; the sliding door (open) near the back
  var heads = [[60, 72], [130, 70], [250, 70], [320, 72], [390, 70]], hues = ["#3b2519", "#1f1a16", "#4a3426", "#2a211b", "#3b2519"];
  g += shape([[440, 26], [478, 60], [500, 112], [440, 112]], "#bfd6df", 2);   // windscreen
  [[30, 28, 170, 112], [222, 28, 410, 112]].forEach(function (wr) { g += '<rect x="' + wr[0] + '" y="' + wr[1] + '" width="' + (wr[2] - wr[0]) + '" height="' + (wr[3] - wr[1]) + '" rx="8" fill="#cfe1e7" stroke="' + INK + '" stroke-width="2"/>'; });
  g += '<clipPath id="mbw' + (++CL) + '"><rect x="30" y="28" width="140" height="84" rx="8"/><rect x="222" y="28" width="188" height="84" rx="8"/></clipPath><g clip-path="url(#mbw' + CL + ')">';
  heads.forEach(function (h, i) { if (window.PERSON) g += PERSON.head([h[0], h[1] + 18 + 1.2 * Math.sin(t * 2 + i)], .78, 0, { face: { eyes: (Math.sin(t * 1.7 + i * 2) > .96 ? .1 : 1), mouth: i === 2 ? "neutral" : "neutral", look: [i < 2 ? .6 : .3, 0] }, head: { turn: .5 } }, Object.assign({}, c, { hair: hues[i] })) + '<path d="M' + (h[0] - 26) + ' 112 Q' + h[0] + ' 84 ' + (h[0] + 26) + ' 112 Z" fill="' + ["#8a6f55", "#4b5a6e", "#a5473b", "#5e653a", "#7f97a6"][i] + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  g += '</g>';
  // the open door: a dark gap between the windows, the slid door over the back window
  g += '<rect x="176" y="24" width="42" height="186" fill="#3a3530" stroke="' + INK + '" stroke-width="2"/>';
  // the last man: half in the doorway, bent and leaning, holding the roof edge
  var lx = lerp(250, 200, k);
  if (window.PERSON) g += '<g transform="rotate(' + f(-16 * k) + ' ' + f(lx) + ' 236)">' + PERSON.front({ x: lx, y: 118, s: .56, outfit: "casual", slump: .5, lean: -6, face: { mouth: "frown", brows: "worried", look: [.5, -.3] }, head: { tilt: 10, turn: .4 },
    arms: [{ to: [lx - 70, -4], straight: true, bend: -1, hand: "fist" }, { to: [lx + 34, 120], bend: 1, hand: "fist" }] }).svg + '</g>';
  // wheels, bumper, lights
  [[90, 210], [420, 210]].forEach(function (w) { g += '<circle cx="' + w[0] + '" cy="' + w[1] + '" r="40" fill="#2e2a27" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + w[0] + '" cy="' + w[1] + '" r="17" fill="#b9b4aa" stroke="' + INK + '" stroke-width="2"/>'; });
  g += '<rect x="496" y="180" width="30" height="18" rx="4" fill="#b9b4aa" stroke="' + INK + '" stroke-width="2"/><rect x="498" y="124" width="16" height="14" rx="3" fill="#f2d27a" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var e = 0; e < 4; e++) { var eu = (t * .5 + e / 4) % 1; g += '<circle cx="' + f(-6 - eu * 70) + '" cy="' + f(196 - eu * 26) + '" r="' + f(6 + eu * 16) + '" fill="#cfc8bb" stroke="#9a9384" stroke-width="1.4" opacity="' + f(.8 * (1 - eu)) + '"/>'; }   // exhaust
  g += line([[-30, 250], [560, 250]], INK, 2);
  return '<g transform="translate(' + f(x0) + ' ' + f(y0) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ── food: hard, raw food that needs chewing (a carrot, a hard loaf, meat on the bone) and soft food (a burger, a bowl)
function hardFood() {
  return blob([[-50, -10], [30, -26], [50, -18], [40, -4], [-46, 6]], "#e08a3c", 2) + line([[50, -18], [64, -32]], OLIVE, 4) + line([[52, -16], [70, -16]], OLIVE, 4) + line([[-20, -12], [-16, 0]], "#b56a2a", 1.6) + line([[6, -18], [10, -6]], "#b56a2a", 1.6) +
    blob([[-50, 20], [40, 16], [52, 34], [40, 50], [-46, 52], [-56, 36]], "#c58a4a", 2) + line([[-30, 24], [-22, 44]], "#8f5d2b", 2) + line([[-2, 22], [6, 44]], "#8f5d2b", 2) + line([[24, 20], [30, 42]], "#8f5d2b", 2);
}
function softFood() {
  return blob([[-56, -6], [-40, -36], [0, -44], [40, -36], [56, -6]], "#e0b066", 2) + line([[-30, -26], [-26, -28]], "#fff6dc", 3) + line([[0, -32], [4, -34]], "#fff6dc", 3) + line([[24, -24], [28, -26]], "#fff6dc", 3) +
    shape([[-60, -6], [60, -6], [56, 6], [-56, 6]], "#6aa04a", 2) + shape([[-58, 6], [58, 6], [54, 20], [-54, 20]], "#7a4a30", 2) + blob([[-56, 20], [56, 20], [52, 40], [-52, 40]], "#e0b066", 2);
}

// ── a toothbrush (brushing at the back): head at (0,0), bristles down, handle to the right
function brush(x, y, a, s) {
  var g = shape([[0, -8], [190, -16], [200, -8], [190, 2], [0, 8]], "#4a8fb0", 2) + shape([[-50, -12], [10, -12], [10, 6], [-50, 6]], "#f2efe8", 2);
  for (var i = 0; i < 8; i++) g += line([[-46 + i * 7, 6], [-46 + i * 7, 28]], "#9fc6d6", 3) + line([[-46 + i * 7, 6], [-46 + i * 7, 28]], INK, .6);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || 0) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}

return { molar: molar, jaw: jaw, arch: arch, microbus: microbus, hardFood: hardFood, softFood: softFood, brush: brush, line: line, shape: shape, blob: blob, mix: mix, T: T,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GUM: GUM, RED: RED, BONE: BONE } };
})();
