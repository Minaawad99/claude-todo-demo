/* «البيبي اللي بيسهر بالليل» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes
   from reference photos (refs/SOURCES.md):
     · the newborn in profile, lying on his back (a real newborn photo: big round skull, flat nose, full cheeks, short
       neck, a fist by the chin, legs drawn up like a frog), in a footed sleeper, asleep / awake / crying / kicking;
     · the cot in side view (a real white cot: two posts, a top and a bottom rail, 13 round slats, the mattress behind);
     · the room: a window with curtains (day sky with the sun, night sky with the moon), a wall clock, a bedside lamp;
     · the head in sagittal section (a real medial-brain diagram: cerebrum with its folds, corpus callosum, thalamus,
       hypothalamus, pituitary, brainstem, cerebellum) with the eye, the optic nerve to the chiasm, the body clock (SCN)
       just above it and the pineal gland that makes melatonin;
     · the day/night dial, breast milk by day and by night, the sleep diary of a newborn and of a 3-month-old.
   People (the mother, the guests) are the shared person kit. Each drawing works in local units and is placed with (x, y, s). */
var BN = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#f1c6ab", SKIND = "#d9a184", SKINL = "#f9dccb", LIP = "#d88a83", HAIR = "#5a4230",
    SUIT = "#dfe8ef", SUITD = "#b5c6d3", SUITL = "#f6f9fb", WOOD = "#f3f1ec", WOODD = "#cfc9bd", MATT = "#e9eef2",
    WALL = "#efe6d3", WALLD = "#d9cdb4", FLOOR = "#cdb28c", FLOORD = "#a98d68", SKYD = "#bfd9e8", SKYN = "#2f3c58", SKYN2 = "#46557a",
    CURT = "#c98f72", CURTD = "#a46c52", BRAIN = "#f0b2a6", BRAIND = "#d78d80", BRAINL = "#f8cfc6", CC = "#f6dcd2",
    THAL = "#d9a3b0", STEM = "#e8a06a", STEMD = "#c47b47", CEREB = "#f3c4bb", SKULL = "#efe6d6", SKULLD = "#cdbfa6",
    SCN = ORANGE, PINEAL = "#7c8f4e", MEL = "#5b7fa0", MILK = "#fbf6e9", MILKD = "#e9dcbf";
var DEFS = '<defs><pattern id="bnh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".3"/></pattern>' +
  '<radialGradient id="bnv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".4"/></radialGradient>' +
  '<radialGradient id="bns" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="bnin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="bnday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc0de"/><stop offset="1" stop-color="#d9ecf4"/></linearGradient>' +
  '<linearGradient id="bnnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2740"/><stop offset="1" stop-color="#3b4a6e"/></linearGradient>' +
  '<radialGradient id="bnsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#f6cf5c"/><stop offset="1" stop-color="#e09a35"/></radialGradient>' +
  '<radialGradient id="bnglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bnscn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb37f" stop-opacity=".9"/><stop offset="1" stop-color="#bd552f" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bnray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="bnfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8bf9a"/><stop offset="1" stop-color="#b99a72"/></linearGradient>' +
  '<linearGradient id="bnglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>' +
  '<filter id="bnsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/>' +
  '<feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="bnsoft"><feGaussianBlur stdDeviation="4"/></filter><filter id="bnsoft2"><feGaussianBlur stdDeviation="12"/></filter>' +
  '<filter id="bnblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function alive(t, seed, amp, sp) { return amp * (Math.sin(t * (sp || 1.3) + seed * 2.1) * .6 + Math.sin(t * (sp || 1.3) * .53 + seed * 5.3) * .4); }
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
function clipTo(pts, inner) { var id = "bnc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "bnc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bnh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'bnv') + ')" stroke="none"/>' + (id === 'bnin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#bnsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || '') + '/>'; }
function Rs(x, y, w, h, fill, sw, rx) { return R(x, y, w, h, fill, 0, rx) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="url(#bns)"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="#000" filter="url(#bnsol)"/>' + R(x, y, w, h, "none", sw, rx); }
function C(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || '') + '/>'; }
function Cs(x, y, r, fill, sw) { return C(x, y, r, fill, 0) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#bnv)"/>' + C(x, y, r, "none", sw); }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function T(x, y, txt, sz, col, wt, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:' + (wt || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + txt + '</text>'; }
// a tapered limb from a centre line (points) and half-widths (one per point) → closed outline
function limb(c, w) { var L = [], Rr = [];
  for (var i = 0; i < c.length; i++) { var a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]);
    L.push([c[i][0] - Math.sin(an) * w[i], c[i][1] + Math.cos(an) * w[i]]); Rr.push([c[i][0] + Math.sin(an) * w[i], c[i][1] - Math.cos(an) * w[i]]); }
  return L.concat(Rr.reverse()); }
function rotP(p, o, a) { var c = Math.cos(a), s = Math.sin(a), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; }

// ── the newborn in profile, on his back, head to the left; local units: back of the body on y = 0, length about 230
//    (a newborn is about 50 cm: head a quarter of the length, big round skull, face small and low, short neck)
//    o: {eyes 0..1, mouth "closed" | "o" | "cry", kick 0..1, arm "chin" | "up", breath, t}
function babySide(o) {
  o = o || {}; var t = o.t != null ? o.t : now(), eyes = o.eyes == null ? 0 : o.eyes, kick = o.kick || 0, mouth = o.mouth || "closed";
  var br = Math.sin(t * 2.6) * (o.breath == null ? 1 : o.breath), g = "";
  var k1 = Math.sin(t * 6.2) * kick, k2 = Math.sin(t * 6.2 + 2.2) * kick;
  // far leg (behind), then far arm
  function leg(k, off, far) {   // newborn legs: short, chubby, drawn up (frog pose); thigh ~8 cm, shank ~8 cm
    var hip = [148 + off, -20], knee = rotP([170 + off, -54], hip, k * .35), ank = rotP([196 + off, -30], hip, k * .55);
    var mid1 = rotP([158 + off, -40], hip, k * .35), mid2 = rotP([184 + off, -44], hip, k * .45);
    var c = [hip, mid1, knee, mid2, ank], w = [21, 19, 16, 13, 10];
    var p = limb(c, w);
    var foot = [[ank[0] - 6, ank[1] - 9], [ank[0] + 10, ank[1] - 15], [ank[0] + 20, ank[1] - 9], [ank[0] + 18, ank[1] + 5], [ank[0] - 2, ank[1] + 9]];
    var col = far ? SUITD : SUIT;
    return solid(p, col, 2) + solid(foot, col, 2) + line([[ank[0] + 3, ank[1] - 11], [ank[0] + 5, ank[1] + 6]], INK, 1.1, ' opacity=".45"') +
      (far ? '' : hatchBand([mid1, knee, mid2, ank].map(function (q) { return [q[0] + 5, q[1] + 7]; }), 7, .6) + line([[knee[0] - 5, knee[1] + 9], [knee[0] + 5, knee[1] + 11]], INK, 1.2, ' opacity=".5"'));
  }
  g += leg(k2, -10, true);
  var armUp = o.arm === "up";
  function arm(far) {
    var sh = [80, -30], el = armUp ? [94, -70] : [96, -48], wr = armUp ? [80 + Math.sin(t * 5) * 6 * kick, -94] : [70, -58];
    if (far) { el = [el[0] + 8, el[1] - 4]; wr = [wr[0] + 12, wr[1] - 2]; }
    var p = armUp ? limb([sh, [90, -40], el, [(el[0] + wr[0]) / 2, (el[1] + wr[1]) / 2], wr], [13, 12, 10, 9, 8]) : limb([sh, [90, -36], [97, -44], [94, -53], [84, -58], wr], [12, 11, 9, 8.5, 8, 7.5]);
    var fist = [[wr[0] - 6, wr[1] - 4], [wr[0] - 2, wr[1] - 9], [wr[0] + 6, wr[1] - 8], [wr[0] + 8, wr[1]], [wr[0] + 3, wr[1] + 6], [wr[0] - 5, wr[1] + 4]];
    var s = solid(p, far ? SUITD : SUIT, 2) + (far ? '' : line([[el[0] - 6, el[1] + 2], [el[0] + 2, el[1] + 6]], INK, 1.1, ' opacity=".5"'));
    s += solid(fist, SKIN, 1.6) + [0, 1, 2].map(function (i) { return line([[wr[0] - 3 + i * 3.5, wr[1] - 7 + i * .5], [wr[0] - 2 + i * 3.5, wr[1] - 3 + i * .5]], SKIND, .9); }).join("") +
      line([[wr[0] - 5, wr[1]], [wr[0] - 1, wr[1] + 2]], SKIND, 1);
    return s;
  }
  g += arm(true);
  // trunk in the sleeper: back on the mattress, the round newborn belly rises with each breath
  var bel = -44 - br * 3;
  var trunk = [[62, -6], [60, -30], [74, -40], [100, bel + 2], [125, bel], [146, bel + 6], [160, -26], [158, -8], [140, 0], [100, 0]];
  g += solid(trunk, SUIT, 2.2) + clipTo(trunk, hatchBand([[70, -4], [110, 2], [160, -6]], 14, .55)) +
    line([[88, -18], [110, -22], [130, -18]], SUITD, 1.4) + line([[132, bel + 8], [140, -16]], SUITD, 1.3);
  // snaps down the front
  [[100, bel + 4], [116, bel + 2], [132, bel + 4]].forEach(function (q) { g += C(q[0], q[1] + 2, 2.2, SUITL, 1); });
  // the head: big round skull (back of the head on the mattress), the face turned up, chin tucked, ear in the middle
  // the head: newborn skull ~12 cm deep (occiput on the mattress, face up), crown to chin ~13 cm; the face small and low
  var head = [[12, -2], [2, -18], [3, -35], [11, -47], [22, -55], [32, -58.5], [39, -58.5], [42, -60.5], [45.5, -61], [48, -59.5], [49.5, -57.5], [52, -57.5], [54, -56.5], [55.5, -55.5], [58, -53], [61, -49], [63.5, -44], [65, -37], [60, -28], [54, -14], [42, -3], [26, 0]];
  g += solid(head, SKIN, 2.2) + clipTo(head, '<ellipse cx="40" cy="-10" rx="26" ry="13" fill="' + SKIND + '" opacity=".35" filter="url(#bnsoft)"/>' + hatchBand([[18, -2], [44, -2], [60, -24]], 9, .45) +
    '<ellipse cx="24" cy="-44" rx="16" ry="9" fill="#fff" opacity=".35" filter="url(#bnsoft)"/>');
  // hair: soft fine newborn hair over the crown and the back of the head
  g += clipTo(head, '<path d="M-4 -4 C-6 -40 14 -56 30 -60 C20 -52 14 -40 16 -20 C18 -10 24 -4 30 2 Z" fill="' + HAIR + '" opacity=".18" filter="url(#bnsoft)"/>');
  for (var i = 0; i < 34; i++) { var a = Math.PI * (.62 + i * .021), r0 = 27.5, cx0 = 32, cy0 = -28, L = 3 + rnd(i) * 3;
    g += line([[cx0 + Math.cos(a) * r0, cy0 + Math.sin(a) * r0], [cx0 + Math.cos(a) * (r0 - L) + 1.5, cy0 + Math.sin(a) * (r0 - L) + 1.5]], HAIR, .7, ' opacity=".5"'); }
  // the face, turned a little toward us (three-quarter): the nose and chin on the outline, the near eye, the mouth and the
  // full cheek inside it, the far eye just showing by the bridge of the nose
  g += '<ellipse cx="46.6" cy="-57.4" rx="2.1" ry="1.3" fill="#a66a54"/>' + line([[42.5, -60.5], [45.5, -61.5], [48.5, -59.5]], "#fff", 1, ' opacity=".6"') + line([[44, -56], [47, -54.5]], SKIND, 1.1);
  if (mouth === "closed") g += line([[48.5, -51.5], [51, -50.6], [53.5, -51.4]], INK, 1.4) + line([[49, -49.8], [51, -48.6], [53, -49.6]], LIP, 2);
  else { var mo = mouth === "cry" ? 5.5 + Math.abs(Math.sin(t * 7)) * 2 : 3.2; g += shape([[47.5, -52], [51, -53], [54.5, -52], [53.5, -52 + mo], [51, -51 + mo], [48, -52 + mo * .8]], "#8a3a36", 1.4) + line([[49, -52 + mo * .6], [53, -52 + mo * .6]], "#d98080", 1.6); }
  g += line([[53, -46], [57, -44]], SKIND, 1.2) + '<ellipse cx="41" cy="-41" rx="10" ry="7" fill="#ec9c8c" opacity=".55" filter="url(#bnsoft)"/>' + '<ellipse cx="42" cy="-45" rx="6" ry="3.5" fill="#fff" opacity=".35" filter="url(#bnsoft)"/>';
  var EX = 1, EY = 6;   // the near eye sits a little inside the profile
  if (eyes < .3) { g += line([[29 + EX, -50.5 + EY], [34 + EX, -54.2 + EY], [40 + EX, -52.5 + EY]], INK, 2.1) + [0, 1, 2, 3].map(function (i) { return line([[30.5 + EX + i * 2.6, -51.8 + EY - (i == 1 || i == 2 ? 1 : 0)], [31 + EX + i * 2.6, -49.3 + EY - (i == 1 || i == 2 ? 1 : 0)]], INK, 1); }).join("") + line([[29.5 + EX, -48 + EY], [34 + EX, -47 + EY], [38.5 + EX, -48.5 + EY]], SKIND, 1, ' opacity=".7"') + line([[42.5, -57.5], [44.5, -58.5]], INK, 1.5);
    if (mouth === "cry") g += line([[29 + EX, -55 + EY], [34 + EX, -58 + EY], [39 + EX, -57 + EY]], INK, 1.3); }
  else { g += shape([[29 + EX, -51.5 + EY], [34.5 + EX, -56 + EY], [40.5 + EX, -53 + EY], [34.5 + EX, -49.5 + EY]], "#fbf7f2", 1.5) + C(35.2 + EX, -52.8 + EY, 2.6, "#3a2a20", 0) + C(36 + EX, -53.7 + EY, .9, "#fff", 0) + line([[29 + EX, -54.5 + EY], [34.5 + EX, -58.5 + EY], [40.5 + EX, -55.5 + EY]], INK, 1.1, ' opacity=".55"') + C(43.6, -58, 1.4, "#3a2a20", 0); }
  g += line([[28 + EX, -57 + EY], [33.5 + EX, -60 + EY], [39.5 + EX, -59.5 + EY]], HAIR, 1.5, ' opacity=".45"');
  // the ear (rim, fold and bowl), the neck crease and the sleeper collar
  var ear = [[22, -31], [20, -26], [21, -20], [25.5, -17.5], [29, -21], [29, -28], [26, -32]];
  g += solid(ear, SKIN, 1.6) + line([[23.5, -28], [23, -23], [25.5, -20]], SKIND, 1.2) + C(25.5, -24, 2, SKIND, 0, ' opacity=".7"');
  g += line([[60, -42], [66, -40]], SKIND, 1.4) + line([[62, -44], [70, -38], [72, -28], [70, -12]], INK, 1.6);
  g += arm(false) + leg(k1, 0, false);
  if (mouth === "cry") g += [0, 1, 2].map(function (i) { var p = (t * .9 + i / 3) % 1; return G("", line([[58 + p * 26, -64 - p * 24 - i * 7], [63 + p * 30, -68 - p * 26 - i * 7]], ORANGE, 2.4), Math.sin(p * Math.PI)); }).join("");
  return place(o.x || 0, o.y || 0, o.s || 1, g, o.rot);
}

// ── the cot in side view (real white cot: posts, top and bottom rail, 13 round slats, the mattress behind), local units
//    0,0 = the left post at the top rail; width 445, the floor at y = 350. back() goes behind the baby, front() over him.
function cotBack() {
  var g = R(14, 96, 418, 18, MATT, 1.8, 4) + '<rect x="14" y="96" width="418" height="18" rx="4" fill="url(#bns)"/>' +   // mattress top
    R(14, 26, 418, 70, "#f6f2e9", 0) + '<rect x="14" y="26" width="418" height="70" fill="url(#bnh)" opacity=".18"/>' +   // the far side, in shade
    R(14, 108, 418, 160, "#e8eef3", 1.6) + '<rect x="14" y="108" width="418" height="160" fill="url(#bns)"/>';   // mattress body
  return g;
}
function cotFront(o) {
  o = o || {}; var g = "", n = 13, x0 = 30, x1 = 415;
  for (var i = 0; i < n; i++) { var x = x0 + (x1 - x0) * i / (n - 1); g += Rs(x - 5, 14, 10, 258, WOOD, 1.6, 5) + line([[x - 2, 20], [x - 2, 266]], "#fff", 1.5, ' opacity=".8"'); }
  g += Rs(-4, 0, 454, 16, WOOD, 2, 6) + Rs(8, 266, 430, 16, WOOD, 2, 4);          // top rail, bottom rail
  g += Rs(-6, -6, 22, 356, WOOD, 2, 6) + Rs(430, -6, 22, 356, WOOD, 2, 6);         // the two posts down to the floor
  g += '<ellipse cx="222" cy="356" rx="250" ry="9" fill="#2a2016" opacity=".16" filter="url(#bnsoft)"/>';
  if (o.blanket) g += solid([[300, -4], [380, -8], [404, 40], [398, 150], [360, 220], [330, 170], [318, 60]], "#efe2cc", 1.8) + [[330, 30], [360, 60], [350, 120], [378, 100], [372, 160]].map(function (q) { return C(q[0], q[1], 3, "#c9a27a", 0); }).join("");
  return g;
}
// the baby lying in the cot: back of the cot, the baby on the mattress, then the slats in front (he shows between them)
function cot(x, y, s, bo, co) { bo = bo || {}; return place(x, y, s, cotBack() + babySide(Object.assign({ x: 120, y: 98, s: .95 }, bo)) + cotFront(co)); }

// ── the room wall with a window (curtains open k = 0..1), day or night sky, a floor line; w × h canvas
function windowBox(x, y, w, h, o) {
  o = o || {}; var night = !!o.night, open = o.open == null ? 1 : o.open, t = now(), g = "";
  g += Rs(x - 14, y - 14, w + 28, h + 28, "#f4efe4", 2, 4);
  g += R(x, y, w, h, night ? "url(#bnnight)" : "url(#bnday)", 2);
  if (night) { for (var i = 0; i < 14; i++) { var sx = x + 10 + rnd(i) * (w - 20), sy = y + 8 + rnd(i + 40) * (h * .6); g += C(sx, sy, 1.2 + rnd(i + 9) * 1.4, "#fff8dc", 0, ' opacity="' + f(.5 + .5 * Math.sin(t * 2 + i)) + '"'); }
    var mx = x + w * .68, my = y + h * .3, mr = Math.min(w, h) * .13;
    g += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="' + f(mr * 2.2) + '" fill="url(#bnglow)" opacity=".35"/>' + C(mx, my, mr, "#f6ecc4", 1.6) + C(mx + mr * .45, my - mr * .2, mr * .92, night ? SKYN : "#fff", 0) + C(mx - mr * .35, my + mr * .3, mr * .12, "#d9c98e", 0); }
  else { var sx2 = x + w * .7, sy2 = y + h * .3, sr = Math.min(w, h) * .12;
    for (var j = 0; j < 12; j++) { var a = j / 12 * Math.PI * 2 + t * .3; g += line([[sx2 + Math.cos(a) * sr * 1.3, sy2 + Math.sin(a) * sr * 1.3], [sx2 + Math.cos(a) * sr * 1.8, sy2 + Math.sin(a) * sr * 1.8]], "#e9b44c", 2.4); }
    g += Cs(sx2, sy2, sr, "url(#bnsun)", 1.6) + shape([[x + 10, y + h * .55], [x + 40, y + h * .45], [x + 70, y + h * .5], [x + 66, y + h * .6], [x + 14, y + h * .62]], "#fff", 1.2); }
  g += line([[x + w / 2, y], [x + w / 2, y + h]], INK, 3) + line([[x, y + h * .5], [x + w, y + h * .5]], INK, 3) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#bnglass)"/>';
  g += Rs(x - 22, y + h + 8, w + 44, 12, "#f4efe4", 2, 3);   // sill
  // curtains: two folded panels from a rod; open = pulled to the sides
  var cw = lerp(w * .55, w * .14, open);
  g += line([[x - 40, y - 26], [x + w + 40, y - 26]], "#8a6a4a", 5);
  [[x - 34, 1], [x + w + 34, -1]].forEach(function (q) { var x0 = q[0], d = q[1], wd = cw + 22, sw = Math.sin(t * 1.1) * 2;
    var pts = [[x0, y - 26], [x0 + d * wd, y - 26], [x0 + d * (wd + 4) + sw, y + h + 30], [x0 - d * 4, y + h + 30]];
    var dd = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z";
    g += '<path d="' + dd + '" fill="' + CURT + '"/><path d="' + dd + '" fill="url(#bns)"/>' +
      [.2, .4, .6, .8].map(function (k) { return line([[x0 + d * wd * k, y - 22], [x0 + d * (wd + 4) * k + sw * k, y + h + 26]], CURTD, 2) + line([[x0 + d * wd * k + 4 * d, y - 22], [x0 + d * (wd + 4) * k + 4 * d + sw * k, y + h + 26]], "#e2b399", 1.2, ' opacity=".7"'); }).join("") +
      '<path d="' + dd + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'; });
  if (!night && open > .5) g += '<path d="M' + f(x + 10) + ' ' + f(y + h) + ' L' + f(x + w - 10) + ' ' + f(y + h) + ' L' + f(x + w + 260) + ' ' + f(y + h + 520) + ' L' + f(x - 60) + ' ' + f(y + h + 520) + ' Z" fill="url(#bnray)" opacity="' + f(.55 * open) + '"/>';
  return g;
}
function room(o) {   // the wall and floor of the baby's room, 640 × 786; o.night darkens it, o.dim = lamp only
  o = o || {}; var g = R(-10, -10, 660, 640, WALL, 0) + R(-10, 610, 660, 200, "url(#bnfloor)", 2);
  for (var i = 0; i < 8; i++) g += line([[-10 + i * 96, 612], [-60 + i * 110, 800]], FLOORD, 1.2, ' opacity=".5"');
  g += R(-10, 596, 660, 16, "#f4efe4", 2);   // skirting
  return g;
}
function nightShade(op) { return '<rect x="-20" y="-20" width="700" height="840" fill="#141a2c" opacity="' + f(op == null ? .55 : op) + '"/>'; }
function lamp(x, y, s, on) {   // a bedside lamp: a fabric shade on a turned wooden stem and a round foot; on = warm glow
  var g = "";
  if (on) g += '<circle cx="0" cy="-60" r="' + f(on * 230) + '" fill="url(#bnglow)" opacity="' + f(.85 * Math.min(1, on)) + '"/>';
  g += solid([[-34, -34], [34, -34], [22, -86], [-22, -86]], on ? "#f6dca0" : "#e7d6b5", 2) + line([[-30, -40], [30, -40]], "#c9a874", 1.4);
  g += solid([[-4, -34], [4, -34], [6, -8], [10, 0], [-10, 0], [-6, -8]], "#b98a5a", 1.6) + solid([[-28, 0], [28, 0], [24, 10], [-24, 10]], "#9b6f45", 1.8);
  return place(x, y, s, g);
}
function wallClock(x, y, r, h, m, o) {   // a round wall clock: rim, face, 60 ticks, 12 numerals as bars, hands and centre cap
  o = o || {}; var g = '<ellipse cx="' + f(x + 4) + '" cy="' + f(y + 6) + '" rx="' + f(r) + '" ry="' + f(r) + '" fill="#2a2016" opacity=".18" filter="url(#bnsoft)"/>' + Cs(x, y, r, "#6b5a48", 2.2) + Cs(x, y, r * .86, "#fbf8f0", 1.6);
  for (var i = 0; i < 60; i++) { var a = i / 60 * Math.PI * 2, L = i % 5 ? .06 : .14; g += line([[x + Math.sin(a) * r * .8, y - Math.cos(a) * r * .8], [x + Math.sin(a) * r * (.8 - L), y - Math.cos(a) * r * (.8 - L)]], INK, i % 5 ? 1 : 2.4); }
  var ha = (h % 12 + m / 60) / 12 * Math.PI * 2, ma = m / 60 * Math.PI * 2;
  if (o.spin) { ha += now() * 2.2; ma += now() * 5.3; }
  g += line([[x, y], [x + Math.sin(ha) * r * .45, y - Math.cos(ha) * r * .45]], INK, 4.5) + line([[x, y], [x + Math.sin(ma) * r * .68, y - Math.cos(ma) * r * .68]], INK, 3) + C(x, y, r * .07, o.col || ORANGE, 1.4);
  return g;
}

// ── the day/night dial (the body clock as a clock face): top half day sky with the sun, bottom half night with the moon.
//    o.set 0..1: 0 = not set (both halves the same grey, the hand wanders), 1 = set (sky colours, the hand on the time)
function dial(x, y, r, o) {
  o = o || {}; var set = o.set == null ? 1 : o.set, t = now(), g = "";
  var day = set > .5 ? "url(#bnday)" : "#bfb9ad", night = set > .5 ? "url(#bnnight)" : "#a7a196";
  g += '<ellipse cx="' + f(x + 5) + '" cy="' + f(y + 8) + '" rx="' + f(r) + '" ry="' + f(r) + '" fill="#2a2016" opacity=".2" filter="url(#bnsoft)"/>';
  g += Cs(x, y, r * 1.1, "#f4efe4", 2.4);
  g += '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + day + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + night + '" stroke="' + INK + '" stroke-width="2"/>';
  var sk = set > .5 ? 1 : .35;
  g += G("", Cs(x, y - r * .5, r * .17, "url(#bnsun)", 1.6) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i / 8 * Math.PI * 2; return line([[x + Math.cos(a) * r * .23, y - r * .5 + Math.sin(a) * r * .23], [x + Math.cos(a) * r * .31, y - r * .5 + Math.sin(a) * r * .31]], "#e9b44c", 2.4); }).join(""), sk);
  g += G("", C(x, y + r * .5, r * .15, "#f6ecc4", 1.6) + C(x + r * .07, y + r * .47, r * .14, set > .5 ? "#2c3756" : "#a7a196", 0), sk);
  if (set > .5) for (var i = 0; i < 7; i++) g += C(x - r * .6 + rnd(i) * r * 1.2, y + r * .2 + rnd(i + 7) * r * .6, 1.4, "#fff8dc", 0);
  for (var k = 0; k < 24; k++) { var a = k / 24 * Math.PI * 2; g += line([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * r * 1.07, y + Math.sin(a) * r * 1.07]], INK, k % 6 ? 1 : 2.4); }
  var ang = set > .5 ? (o.ang == null ? -2.2 : o.ang) : t * 2.4 + Math.sin(t * 3.1) * 1.4;
  g += line([[x, y], [x + Math.cos(ang) * r * .86, y + Math.sin(ang) * r * .86]], ORANGE, 5) + C(x, y, r * .07, INK, 0);
  if (set < .5) g += '<text x="' + f(x + r * .9) + '" y="' + f(y - r * .9) + '" style="font:800 ' + f(r * .5) + 'px \'Noto Serif\';fill:' + ORANGE + '">?</text>';
  return g;
}

// ── the head in sagittal section, face to the left (traced from a real medial-brain diagram, 920 × 1000 px → local units ×0.5)
//    o: {light 0..1 (a ray into the eye), night 0..1 (pineal makes melatonin dots), scn 0..1 glow, baby: a newborn's head shape, set}
function headCut(o) {
  o = o || {}; var t = now(), g = "", L = o.light || 0, N = o.night || 0;
  var S = .5, P = function (pts) { return pts.map(function (p) { return [p[0] * S, p[1] * S]; }); };
  // skin of the head and face (profile to the left): forehead, brow ridge, eye, nose, lips, chin, under the jaw, neck
  var skin = o.baby ?
    P([[60, 420], [70, 260], [150, 110], [300, 10], [470, -20], [650, 0], [820, 90], [930, 260], [960, 440], [930, 600], [860, 700], [760, 760], [640, 790], [600, 900], [600, 1060], [360, 1060], [380, 900], [300, 880], [220, 860], [160, 820], [120, 760], [90, 700], [40, 640], [10, 590], [40, 560], [50, 500]]) :
    P([[40, 380], [60, 230], [150, 100], [300, 20], [460, -10], [640, 10], [800, 80], [910, 220], [950, 400], [930, 560], [870, 680], [780, 760], [660, 780], [610, 860], [600, 1060], [380, 1060], [380, 900], [300, 860], [210, 860], [150, 830], [140, 780], [110, 740], [120, 700], [90, 680], [70, 640], [80, 610], [30, 560], [10, 530], [50, 500], [40, 440]]);
  g += solid(skin, "#eec1a3", 2.4) + clipTo(skin, hatchBand(P([[940, 420], [900, 620], [800, 740]]), 26, .5));
  // skull bone and the brain cavity
  var skull = P([[100, 380], [110, 240], [190, 120], [320, 50], [470, 25], [640, 40], [790, 110], [880, 230], [915, 400], [890, 540], [830, 640], [740, 700], [620, 700], [560, 720], [500, 720], [420, 640], [330, 600], [250, 540], [170, 470]]);
  g += shape(skull, SKULL, 2) + clipTo(skull, '<path d="' + CR(P([[100, 380], [110, 240], [190, 120], [320, 50], [470, 25], [640, 40], [790, 110], [880, 230], [915, 400], [890, 540]]), false) + '" stroke="' + SKULLD + '" stroke-width="10" fill="none" stroke-dasharray="3 5"/>');
  // cerebrum outline (traced) with folds
  var cer = P([[125, 225], [150, 160], [220, 100], [320, 55], [440, 30], [570, 40], [700, 80], [800, 140], [870, 230], [895, 350], [890, 450], [860, 520], [780, 520], [700, 470], [620, 430], [560, 470], [520, 560], [470, 590], [390, 585], [320, 540], [270, 470], [255, 410], [200, 380], [150, 350], [125, 300]]);
  g += solid(cer, BRAIN, 2.2, 'bns');
  var folds = [[[200, 140], [230, 230], [210, 320]], [[290, 90], [320, 200], [300, 290]], [[380, 60], [400, 170], [380, 250]], [[480, 45], [490, 150], [470, 200]], [[580, 55], [580, 150], [600, 190]], [[680, 95], [670, 190], [700, 240]], [[770, 150], [740, 250], [790, 320]], [[840, 260], [800, 340], [850, 420]], [[160, 260], [190, 330]], [[330, 480], [400, 520], [470, 540]], [[700, 330], [760, 400], [820, 470]]];
  g += clipTo(cer, folds.map(function (fl) { return line(P(fl), BRAIND, 2.2); }).join("") + folds.map(function (fl) { return line(P(fl).map(function (p) { return [p[0] + 4, p[1] + 2]; }), BRAINL, 1.6, ' opacity=".8"'); }).join(""));
  // corpus callosum arch, the ventricle, thalamus
  var cc = P([[300, 300], [330, 230], [420, 185], [560, 178], [680, 215], [740, 300], [720, 345], [660, 320], [640, 260], [560, 225], [440, 230], [380, 270], [360, 330]]);
  g += solid(cc, CC, 1.8);
  g += solid(P([[400, 300], [430, 255], [520, 245], [600, 270], [640, 320], [600, 380], [520, 420], [440, 400]]), THAL, 1.8);
  g += shape(P([[460, 280], [520, 265], [580, 290], [560, 330], [500, 335]]), "#9fb6cc", 1.4) + '<path d="' + CR(P([[460, 280], [520, 265], [580, 290], [560, 330], [500, 335]]), true) + '" fill="url(#bnv)"/>';
  // cerebellum with its leaf-like folds, brainstem down to the spinal cord
  var cbl = P([[600, 520], [680, 470], [790, 480], [870, 540], [880, 620], [820, 670], [720, 680], [640, 640], [600, 580]]);
  g += solid(cbl, CEREB, 2, 'bns') + clipTo(cbl, [0, 1, 2, 3, 4, 5].map(function (i) { var a = -1.2 + i * .45; return line(P([[650, 580], [650 + Math.cos(a) * 120, 580 + Math.sin(a) * 90], [650 + Math.cos(a) * 220, 580 + Math.sin(a) * 120]]), "#d79b90", 1.6); }).join(""));
  var stem = P([[500, 400], [560, 410], [590, 470], [580, 560], [565, 640], [560, 760], [555, 1060], [505, 1060], [500, 760], [480, 640], [470, 560], [480, 470]]);
  g += solid(stem, STEM, 2) + line(P([[520, 430], [510, 540], [520, 650]]), STEMD, 2);
  // hypothalamus and pituitary under the thalamus
  g += solid(P([[420, 380], [470, 360], [490, 400], [460, 440], [420, 430]]), "#e6a3a6", 1.6);
  g += solid(P([[395, 445], [410, 470], [400, 500], [375, 498], [372, 470]]), "#f0c0a8", 1.6) + line(P([[420, 430], [400, 450]]), INK, 2);
  // the eye at the front, the optic nerve back to the chiasm
  var eye = P([[60, 440], [110, 405], [165, 420], [175, 455], [150, 485], [95, 485]]);
  g += Cs(115 * S, 445 * S, 36 * S, "#fbf7f2", 1.8) + C(78 * S, 445 * S, 13 * S, "#6b4a2e", 1.2) + C(72 * S, 445 * S, 5 * S, "#1d140e", 0) + '<path d="M' + f(70 * S) + ' ' + f(423 * S) + ' A' + f(36 * S) + ' ' + f(36 * S) + ' 0 0 0 ' + f(70 * S) + ' ' + f(467 * S) + '" fill="none" stroke="#c96" stroke-width="2"/>';
  g += line(P([[150, 450], [220, 448], [300, 440], [370, 430]]), "#e6d9a6", 7) + line(P([[150, 450], [220, 448], [300, 440], [370, 430]]), INK, 1.2, ' stroke-dasharray="1 0" opacity=".0"') +
    '<path d="' + CR(P([[150, 446], [220, 443], [300, 434], [370, 424]]), false) + '" stroke="' + INK + '" stroke-width="1.2" fill="none"/><path d="' + CR(P([[150, 456], [220, 455], [300, 447], [370, 437]]), false) + '" stroke="' + INK + '" stroke-width="1.2" fill="none"/>' +
    '<ellipse cx="' + f(380 * S) + '" cy="' + f(428 * S) + '" rx="' + f(16 * S) + '" ry="' + f(9 * S) + '" fill="#e6d9a6" stroke="' + INK + '" stroke-width="1.4"/>';
  // the body clock (SCN): a small nucleus right above the chiasm
  var scx = 405 * S, scy = 402 * S, glow = o.scn == null ? .4 : o.scn;
  g += '<circle cx="' + f(scx) + '" cy="' + f(scy) + '" r="' + f(26 + 6 * Math.sin(t * 3)) + '" fill="url(#bnscn)" opacity="' + f(glow) + '"/>' + Cs(scx, scy, 7, SCN, 1.6);
  // the pineal gland behind the thalamus (a small pine-cone)
  var pnx = 640 * S, pny = 370 * S;
  g += solid([[pnx - 8, pny - 4], [pnx, pny - 9], [pnx + 10, pny - 3], [pnx + 9, pny + 6], [pnx - 2, pny + 8]], PINEAL, 1.6);
  // the path from the clock to the pineal (dashed), light into the eye, melatonin leaving into the blood
  if (o.path) g += '<path d="' + CR([[scx, scy], [scx + 40, scy - 40], [pnx - 30, pny - 40], [pnx, pny]], false) + '" stroke="' + ORANGE + '" stroke-width="2.4" fill="none" stroke-dasharray="6 5" stroke-dashoffset="' + f(-t * 30) + '"/>';
  if (L > 0) { g += '<path d="M' + f(-260) + ' ' + f(150) + ' L' + f(40 * S) + ' ' + f(430 * S) + ' L' + f(40 * S) + ' ' + f(460 * S) + ' L' + f(-260) + ' ' + f(300) + ' Z" fill="#ffe7a0" opacity="' + f(.6 * L) + '"/>';
    for (var i = 0; i < 6; i++) { var p = ((t * .7 + i / 6) % 1); g += C(lerp(-240, 150 * S, p), lerp(225, 450 * S, p) + Math.sin(i * 3) * 8 * (1 - p), 3, "#f6cf5c", 0, ' opacity="' + f(L * Math.sin(p * Math.PI)) + '"');
      var q = ((t * .7 + i / 6) % 1); g += C(lerp(150 * S, scx, q), lerp(450 * S, scy, q), 2.6, "#f6cf5c", 0, ' opacity="' + f(L * Math.sin(q * Math.PI)) + '"'); } }
  if (N > 0) for (var j = 0; j < 14; j++) { var u = ((t * .35 + j / 14) % 1), a = j * 2.4; g += mel(pnx + Math.cos(a) * u * 90, pny + 10 + u * 120 + Math.sin(a) * u * 30, 4.5, N * Math.sin(u * Math.PI)); }
  if (N > 0 && o.dim !== false) g = g;   // (night tint is applied by the panel)
  return place(o.x || 0, o.y || 0, o.s || 1, g);
}
// a melatonin speck: a small blue hexagon with a tail (the molecule's indole ring), drawn as a dot at small sizes
function mel(x, y, r, op) { var pts = []; for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2 + Math.PI / 6; pts.push(f(x + Math.cos(a) * r) + " " + f(y + Math.sin(a) * r)); }
  return '<g opacity="' + f(op == null ? 1 : clamp(op)) + '"><path d="M' + pts.join(" L") + ' Z" fill="' + MEL + '" stroke="' + INK + '" stroke-width="1"/><path d="M' + f(x + r) + ' ' + f(y) + ' l' + f(r * .9) + ' ' + f(-r * .5) + '" stroke="' + MEL + '" stroke-width="1.6"/></g>'; }

// ── a bottle of expressed breast milk (a real feeding bottle: teat, collar ring, graduated body), day or night label
function milkBottle(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  g += '<ellipse cx="4" cy="6" rx="60" ry="10" fill="#2a2016" opacity=".18" filter="url(#bnsoft)"/>';
  var body = [[-46, 0], [-50, -40], [-44, -170], [-40, -200], [40, -200], [44, -170], [50, -40], [46, 0]];
  g += shape(body, "#f2f6f8", 2.2);
  var lev = -150;
  g += clipTo(body, R(-60, lev, 120, 160, o.night ? "#f3ead5" : MILK, 0) + '<path d="M-60 ' + lev + ' Q0 ' + f(lev - 6) + ' 60 ' + lev + '" stroke="' + MILKD + '" stroke-width="3" fill="none"/>' + '<rect x="-60" y="-210" width="120" height="220" fill="url(#bnglass)"/>' + hatchBand([[40, -190], [46, -10]], 14, .5));
  if (o.night) for (var i = 0; i < 14; i++) g += mel(-32 + rnd(i) * 64, lev + 18 + rnd(i + 20) * 120 + Math.sin(t * 1.5 + i) * 3, 5.5, .95);
  for (var k = 1; k < 6; k++) g += line([[-46, -k * 28], [-34, -k * 28]], INK, 1.4);
  g += solid([[-44, -200], [44, -200], [44, -232], [-44, -232]], o.night ? "#7d8fb3" : "#f0c86a", 2);
  g += solid([[-24, -232], [24, -232], [18, -262], [8, -290], [-8, -290], [-18, -262]], "#e9d3a6", 2);
  g += line([[-8, -286], [8, -286]], INK, 1.2);
  return place(x, y, s, g);
}

// ── the newborn's stomach in a cut-out of the torso (real size: a ball of about 2–3 cm, J-shaped)
function stomachInset(x, y, r, o) {
  var g = Cs(x, y, r, "#f8ece0", 2.6), id = "bnst" + (++CID);
  var st = [[-30, -40], [-6, -46], [10, -34], [12, -10], [30, 14], [24, 36], [0, 40], [-22, 26], [-30, 4], [-40, -20]];
  var sts = st.map(function (p) { return [x + p[0] * r / 70, y + p[1] * r / 70]; });
  g += '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + (r - 2) + '"/></clipPath><g clip-path="url(#' + id + ')">' + solid(sts, "#e89a8a", 2) +
    [[-20, -20, 8, 10], [-10, 0, 14, 14], [4, 18, 10, 8]].map(function (q) { return line([[x + q[0] * r / 70, y + q[1] * r / 70], [x + (q[0] + q[2]) * r / 70, y + (q[1] + q[3]) * r / 70]], "#c46e60", 1.6); }).join("") +
    line([[x - 30 * r / 70, y - 40 * r / 70], [x - 40 * r / 70, y - 80 * r / 70]], "#e89a8a", 7) + '</g>';
  return g;
}

// ── a sleep diary: one row per day, dark = asleep; a newborn's sleep is scattered round the clock, at 3 months it is
//    gathered into the night (the classic infant sleep-log charts). Flat chart, so it is kept flat (data-flat).
function sleepChart(x, y, w, h, o) {
  o = o || {}; var rows = o.rows || 10, g = '<g data-flat="1">', rh = h / rows;
  g += R(x, y, w, h, "#fbf8f0", 2);
  g += R(x, y, w * .5, h, "#dfe3ea", 0);   // the night half: 6 p.m. → 6 a.m.
  for (var r = 0; r < rows; r++) { var k = o.k == null ? r / (rows - 1) : o.k;
    for (var s = 0; s < 48; s++) { var hr = s / 2, night = hr < 12, p = rnd(r * 61 + s * 7), slp;
      var pNew = .62, pSet = night ? .93 : .32; slp = p < lerp(pNew, pSet, k);
      if (slp) g += '<rect x="' + f(x + s * w / 48) + '" y="' + f(y + r * rh + rh * .18) + '" width="' + f(w / 48 + .4) + '" height="' + f(rh * .64) + '" fill="' + BLUE + '"/>'; } }
  g += R(x, y, w, h, "none", 2);
  return g + '</g>';
}

// ── the mother cradling the baby (the shared person kit's woman; the baby on her forearms, her hand over him)
function momHold(o) {
  o = o || {}; var x = o.x, y = o.y, s = o.s || 1, t = now(), bs = (o.bs || .62) * s;
  var P = PERSON.front({ x: x, y: y, s: s, outfit: o.outfit || "woman", breath: (Math.sin(t * 1.6) + 1) / 2, lean: o.lean || 0,
    arms: [{ to: [x + 26 * s, y - 60 * s], bend: o.b1 == null ? 1 : o.b1, hand: "relaxed", rot: -20 }, { to: [x - 26 * s, y - 56 * s], bend: o.b2 == null ? -1 : o.b2, hand: "relaxed", rot: 200 }],
    head: { tilt: o.tilt == null ? 8 : o.tilt, turn: o.turn || .15, nod: o.nod == null ? .3 : o.nod }, face: o.face || { eyes: .45, look: [-.3, .8], mouth: "smile" } });
  var b = babySide({ x: x - 70 * s, y: y - 58 * s, s: bs, rot: -8, eyes: o.babyEyes || 0, mouth: o.babyMouth || "closed", kick: o.kick || 0, arm: o.babyArm });
  var hand = "";
  return P.svg + b + (o.bottle ? place(x - 30 * s, y - 120 * s, .3 * s, milkBottle(0, 0, 1, {}), -118) : hand);
}


// ── a disposable diaper seen from the front (real shape: wide back panel with side tabs, narrow crotch, elastic leg cuffs)
function diaper(x, y, s) {
  var g = '<ellipse cx="0" cy="70" rx="90" ry="10" fill="#2a2016" opacity=".15" filter="url(#bnsoft)"/>';
  var body = [[-80, -40], [80, -40], [78, 0], [50, 20], [34, 60], [-34, 60], [-50, 20], [-78, 0]];
  g += solid(body, "#f7f9fb", 2.2) + line([[-70, -30], [70, -30]], "#c9d6e0", 3) + line([[-46, 16], [-30, 52]], "#b8c9d6", 2.4) + line([[46, 16], [30, 52]], "#b8c9d6", 2.4);
  g += solid([[-80, -40], [-102, -36], [-104, -18], [-80, -16]], "#9cc3de", 1.8) + solid([[80, -40], [102, -36], [104, -18], [80, -16]], "#9cc3de", 1.8);
  g += '<path d="M-14 6 q6 -10 14 0 q8 -10 14 0" stroke="#8fb3cf" stroke-width="2.2" fill="none"/>' + C(-22, 24, 3, "#f2c66b", 0) + C(22, 24, 3, "#f2c66b", 0);
  return place(x, y, s, g);
}
// ── a front door (panels, knob, frame), open k = 0..1 (the leaf swings in, showing the dark hall)
function door(x, y, h, k) {
  var w = h * .45, g = R(x - 8, y - h - 8, w + 16, h + 8, "#e9dcc4", 2) + R(x, y - h, w, h, "#3a3328", 1.6);
  var ow = w * (1 - .7 * (k || 0));
  g += Rs(x, y - h, ow, h, "#b98a5a", 2, 2) + R(x + ow * .12, y - h * .9, ow * .76, h * .36, "none", 1.4) + R(x + ow * .12, y - h * .46, ow * .76, h * .38, "none", 1.4) + Cs(x + ow * .86, y - h * .5, 5, "#e3c46a", 1.4);
  return g;
}
// ── a ceiling lamp on a cord; dim 0..1 sets the glow (1 = full)
function ceilLamp(x, y, s, on) {
  var g = line([[0, -200], [0, -30]], INK, 2) + (on ? '<circle cx="0" cy="20" r="' + f(260 * on) + '" fill="url(#bnglow)" opacity="' + f(Math.min(1, on)) + '"/>' : '') +
    solid([[-46, 0], [46, 0], [20, -34], [-20, -34]], on > .5 ? "#f6dca0" : "#d9c7a4", 2) + '<ellipse cx="0" cy="6" rx="14" ry="8" fill="' + (on > .2 ? "#fff3c4" : "#cfc3ad") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  return place(x, y, s, g);
}
// ── a cardboard box, open, with a new wall clock standing in it (the hands not set yet)
function clockBox(x, y, s) {
  function poly(pts, fill) { var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#bns)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>'; }
  var g = '<ellipse cx="10" cy="128" rx="150" ry="12" fill="#2a2016" opacity=".18" filter="url(#bnsoft)"/>';
  g += poly([[-120, 0], [-60, -40], [160, -40], [120, 0]], "#9c7647") + poly([[-60, -40], [-30, -110], [180, -110], [160, -40]], "#d8b583");   // inside and the back flap
  g += wallClock(20, -60, 86, 10, 10, { spin: 1 });
  g += poly([[-120, 0], [120, 0], [120, 124], [-120, 124]], "#c9a26e") + poly([[120, 0], [160, -40], [160, 84], [120, 124]], "#a98252") + poly([[-120, 0], [-160, 50], [-40, 50], [0, 0]], "#d8b583") +
    line([[-100, 62], [100, 62]], "#a98252", 6, ' opacity=".6"') + R(-56, 70, 112, 38, "#f4efe4", 1.6, 4);
  return place(x, y, s, g);
}

return { DEFS: DEFS, diaper: diaper, door: door, ceilLamp: ceilLamp, clockBox: clockBox, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, MEL: MEL, SCN: SCN, PINEAL: PINEAL },
  babySide: babySide, cot: cot, cotBack: cotBack, cotFront: cotFront, windowBox: windowBox, room: room, nightShade: nightShade, lamp: lamp,
  wallClock: wallClock, dial: dial, headCut: headCut, mel: mel, milkBottle: milkBottle, stomachInset: stomachInset, sleepChart: sleepChart,
  momHold: momHold, place: place, line: line, shape: shape, solid: solid, R: R, Rs: Rs, Circ: Cs, T: T, G: G, CR: CR, now: now };
})();
