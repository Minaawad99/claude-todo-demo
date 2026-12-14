/* «البنكرياس» — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with volume
   (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes traced
   from reference pictures (refs/SOURCES.md):
     - pancreas + duodenum + vessels + ducts: traced from Gray's Anatomy fig. 1100 (head in the duodenal C, neck over the
       superior mesenteric vessels, body, tail; main and accessory ducts; bile duct; splenic artery along the top);
     - the organs in the belly: traced from Blausen 0428 (liver lobes, gallbladder, stomach, duodenum, pancreas behind);
     - acini, islet of Langerhans (H&E look), insulin receptor + GLUT4 door, artery wall with plaque and clot: textbook
       histology/anatomy drawn in our own hand.
   Each drawing has its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. Module PN. */
var PN = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64";
var PANC = "#f0c48c", PANCD = "#cf9459", PANCL = "#fbe2b8", DUO = "#eaa596", DUOD = "#c77866", DUOL = "#f6c9bd", MUC = "#c25a55",
    LIV = "#9c3f45", LIVD = "#6e2329", LIVL = "#c0646a", GB = "#7f8a3a", GBD = "#56601f", STO = "#f2b6b0", STOD = "#d58981",
    SPL = "#7c3550", ART = "#c8413b", ARTD = "#8e2421", VEIN = "#4b6aa8", VEIND = "#2f4677", BILE = "#7d9a3c",
    SKIN = "#e0a98a", SKIND = "#c07f62", WOOD = "#9a6a3c", WOODD = "#6b4524", WOODL = "#c99666", SAND = "#e2b96d", SANDD = "#b98b3e",
    GLASS = "#dfe9ee", RBC = "#c43a36", RBCD = "#8d1f1d", GLU = "#f2f0e6", ISL = "#f3d6e6", ISLD = "#c98fb3", ACI = "#b4669a", ACID = "#7d3d6c";
var DEFS = '<defs><pattern id="pnh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="pnhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="pnv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="pns" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".25"/></radialGradient>' +
  '<radialGradient id="pnin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="pnglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".9"/><stop offset=".55" stop-color="#ff7a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="pnbelly" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#7a3a33" stop-opacity=".55"/><stop offset=".8" stop-color="#5a2420" stop-opacity=".75"/><stop offset="1" stop-color="#5a2420" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="pnglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".18" stop-color="#fff" stop-opacity=".75"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".82" stop-color="#9fb3bd" stop-opacity=".18"/><stop offset="1" stop-color="#5d7480" stop-opacity=".45"/></linearGradient>' +
  '<linearGradient id="pnwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a774"/><stop offset=".45" stop-color="#9a6a3c"/><stop offset="1" stop-color="#5e3b1d"/></linearGradient>' +
  '<linearGradient id="pnwoodx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4524"/><stop offset=".3" stop-color="#d9a774"/><stop offset=".55" stop-color="#9a6a3c"/><stop offset="1" stop-color="#4e3018"/></linearGradient>' +
  '<linearGradient id="pnmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="pnmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f888f"/><stop offset=".25" stop-color="#eef0f1"/><stop offset=".5" stop-color="#aab2b8"/><stop offset=".8" stop-color="#d9dee1"/><stop offset="1" stop-color="#6f787f"/></linearGradient>' +
  '<linearGradient id="pnmirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f1f4"/><stop offset=".5" stop-color="#c9d8de"/><stop offset="1" stop-color="#a9bcc4"/></linearGradient>' +
  '<linearGradient id="pnpump" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0d8"/><stop offset=".35" stop-color="#3f78b0"/><stop offset=".7" stop-color="#244f7c"/><stop offset="1" stop-color="#3b6c9c"/></linearGradient>' +
  '<linearGradient id="pnhot" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".0"/><stop offset=".5" stop-color="#ff5a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></linearGradient>' +
  '<filter id="pnsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="pnsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="pnsoft8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="pnblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
// sample a Catmull-Rom curve into many points (closed or open)
function samp(pts, closed, per) {
  var n = pts.length, out = [], per = per || 8, m = closed ? n : n - 1;
  for (var i = 0; i < m; i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    for (var j = 0; j < per; j++) { var t = j / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(function (k) { return .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3); })); }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
// a lobulated outline: the smooth outline pushed out in small rounded bumps, as the pancreas's lobules look at its edge
function lobed(pts, amp, every, seed) {
  var s = samp(pts, true, 10), n = s.length, out = [], acc = 0, i;
  for (i = 0; i < n; i++) { var a = s[(i - 1 + n) % n], b = s[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    acc += Math.hypot(s[i][0] - a[0], s[i][1] - a[1]);
    var ph = acc / every, bump = Math.pow(Math.abs(Math.sin(ph * Math.PI)), .55) * amp * (.6 + .8 * rnd(Math.floor(ph) + (seed || 0)));
    out.push([s[i][0] + dy / d * bump, s[i][1] - dx / d * bump]); }
  return out;
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
var CID = 0;
function clipTo(pts, inner, raw) { var id = "pnc" + (++CID); return '<clipPath id="' + id + '"><path d="' + (raw ? poly(pts) : CR(pts, true)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "pnc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#pnh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'pnv') + ')" stroke="none"/>' + (id === 'pnin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#pnsol)"/>'); }
function vol(pts, id) { return volD(CR(pts, true), id); }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solid(pts, fill, sw, id) { return solidD(CR(pts, true), fill, sw, id); }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function C(cx, cy, r, fill, sw, ex) { return E(cx, cy, r, r, fill, sw, ex); }
// offset a centreline into a tube outline of width w (array or number): returns the closed outline [left..., right reversed]
function tubeOut(c, w) { var L = [], R = [], n = c.length;
  for (var i = 0; i < n; i++) { var a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ww = (typeof w === "number" ? w : w[i]) / 2;
    L.push([c[i][0] - dy / d * ww, c[i][1] + dx / d * ww]); R.push([c[i][0] + dy / d * ww, c[i][1] - dx / d * ww]); }
  return { L: L, R: R, all: L.concat(R.slice().reverse()) }; }
// a vessel: a shaded tube with a highlight line and an ink edge
function vessel(c, w, col, colD, ex) { var t = tubeOut(samp(c, false, 6), w), out = "";
  out += '<path d="' + poly(t.all) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"' + (ex || '') + '/>';
  out += line(t.R.map(function (p, i) { return [lerp(p[0], t.L[i][0], .22), lerp(p[1], t.L[i][1], .22)]; }), colD, w * .28, ' opacity=".55"');
  out += line(t.L.map(function (p, i) { return [lerp(p[0], t.R[i][0], .25), lerp(p[1], t.R[i][1], .25)]; }), "#fff", w * .16, ' opacity=".5"');
  return out; }

// ════════ 1. THE PANCREAS WITH THE DUODENUM (front view, traced from Gray's fig. 1100; image px, centred on 330,245) ══════
// o.glow 0..1 (orange halo), o.duct (cut the body open along the main duct), o.flow 0..1 (juice running to the duodenum),
// o.islets 0..1 (pale islets show), o.tired 0..1 (greyed, cracked, hot), o.vessels (default true), o.bile (default true)
var PAN = [[205, 140], [235, 126], [275, 118], [315, 119], [350, 132], [380, 155], [405, 170], [440, 177], [490, 173], [530, 161], [562, 150], [586, 156], [597, 173], [592, 196], [575, 216], [540, 240], [495, 259], [455, 268], [420, 269], [385, 262], [355, 251], [325, 245], [297, 242], [272, 247], [256, 266], [246, 296], [230, 326], [204, 346], [170, 350], [142, 334], [122, 302], [112, 264], [114, 226], [124, 192], [142, 163], [170, 146]];
var DUC = [[588, 178], [545, 198], [495, 213], [445, 220], [400, 214], [360, 200], [320, 192], [282, 198], [246, 216], [210, 240], [175, 256], [140, 262], [118, 262]];
var DUOC = [[178, 96], [138, 112], [104, 146], [84, 196], [80, 250], [90, 302], [114, 348], [154, 383], [206, 402], [258, 398], [298, 377], [324, 345], [336, 306]];
function pancreas(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, tired = o.tired || 0, glow = o.glow || 0, isl = o.islets || 0;
  var breathe = 1 + Math.sin(t * 1.3) * .006;
  // the glow behind it
  if (glow > 0) out += '<path d="' + CR(PAN, true) + '" fill="#ff8a33" opacity="' + f(.55 * glow * (.8 + .2 * Math.sin(t * 3))) + '" stroke="#ff8a33" stroke-width="44" filter="url(#pnsoft8)"/>';
  // ─ the duodenum: a C-shaped tube with its circular folds, cut open at both ends
  var dw = DUOC.map(function (p, i) { return i < 2 ? 58 : 48; }), dc = samp(DUOC, false, 6), dt = tubeOut(dc, dc.map(function (p, i) { return i < 10 ? 60 - i * 1.1 : 48; }));
  out += '<path d="' + poly(dt.all) + '" fill="' + DUO + '"/>' + volD(poly(dt.all), 'pns');
  var folds = "";
  for (i = 2; i < dc.length - 2; i += 2) { var l = dt.L[i], r = dt.R[i], mx = (l[0] + r[0]) / 2, my = (l[1] + r[1]) / 2, a = dc[i + 1], b = dc[i - 1], dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy) || 1;
    folds += '<path d="M' + f(l[0]) + ' ' + f(l[1]) + ' Q' + f(mx + dx / d * 9) + ' ' + f(my + dy / d * 9) + ' ' + f(r[0]) + ' ' + f(r[1]) + '" stroke="' + DUOD + '" stroke-width="1.5" fill="none" opacity=".75"/>';
    folds += '<path d="M' + f(lerp(l[0], r[0], .15)) + ' ' + f(lerp(l[1], r[1], .15)) + ' Q' + f(mx + dx / d * 6 - 2) + ' ' + f(my + dy / d * 6 - 2) + ' ' + f(lerp(r[0], l[0], .15)) + ' ' + f(lerp(r[1], l[1], .15)) + '" stroke="#fff" stroke-width="1.2" fill="none" opacity=".45"/>'; }
  out += clipD(poly(dt.all), folds + hatchBand(dt.R, 14, .7));
  out += '<path d="' + poly(dt.all) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  // cut ends: the pylorus (top) and the duodeno-jejunal end (right), lumen with mucosa folds
  function cutEnd(p, q, w) { var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3, r = w / 2;
    var e = '<g transform="translate(' + f(mx) + ' ' + f(my) + ') rotate(' + f(a) + ')">' + E(0, 0, r, r * .42, DUOL, 2) + E(0, 1, r * .72, r * .26, MUC, 0);
    for (var k = 0; k < 7; k++) { var aa = k / 7 * 6.28; e += line([[Math.cos(aa) * r * .2, Math.sin(aa) * r * .08], [Math.cos(aa) * r * .68, Math.sin(aa) * r * .24]], "#8e3530", 1.2, ' opacity=".7"'); }
    return e + E(0, 1, r * .72, r * .26, 'url(#pnin)', 0) + '</g>'; }
  out += cutEnd(dt.L[0], dt.R[0], 60) + cutEnd(dt.L[dt.L.length - 1], dt.R[dt.R.length - 1], 48);
  // ─ vessels: superior mesenteric vein (blue) and artery (red) under the neck, the portal vein and hepatic artery above
  if (o.vessels !== false) {
    out += vessel([[262, 230], [262, 290], [258, 350], [252, 420]], 20, VEIN, VEIND) + vessel([[284, 236], [286, 300], [288, 360], [292, 420]], 13, ART, ARTD);
    out += vessel([[236, 150], [228, 110], [222, 70], [220, 40]], 24, VEIN, VEIND) + vessel([[262, 140], [270, 104], [266, 70], [262, 40]], 10, ART, ARTD);
  }
  // ─ the pancreas: lobulated edge, solid volume, lobules, the shade band
  var PL = lobed(PAN.map(function (p) { return [330 + (p[0] - 330) * breathe, 245 + (p[1] - 245) * breathe]; }), 3.2, 15, 5);
  var col = tired > 0 ? mix(PANC, "#b8a48a", tired) : PANC;
  out += '<path d="' + CR(PL, true, .5) + '" fill="' + col + '"/>';
  var lob = "";
  for (i = 0; i < 330; i++) { var px = 112 + rnd(i * 3.3) * 486, py = 118 + rnd(i * 7.1) * 232, rx = 7 + rnd(i) * 8, ry = 5 + rnd(i * 2) * 6, ang = rnd(i * 5) * 180;
    var shade = rnd(i * 9); lob += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(' + f(ang) + ' ' + f(px) + ' ' + f(py) + ')" fill="' + (shade < .3 ? PANCL : shade > .8 ? PANCD : col) + '" stroke="' + PANCD + '" stroke-width=".9" opacity="' + f(.5 + rnd(i * 4) * .4) + '"/>'; }
  for (i = 0; i < 260; i++) { var qx = 112 + rnd(i * 13.3) * 486, qy = 118 + rnd(i * 17.1) * 232; lob += C(qx, qy, .9 + rnd(i) * .8, "#9c6a3a", 0, ' opacity=".35"'); }
  lob += volD(CR(PL, true, .5), 'pnv') + hatchBand([[140, 330], [210, 350], [260, 300], [300, 250], [380, 268], [460, 276], [540, 248], [592, 205]], 16, .75);
  // islets: pale round islands among the lobules
  if (isl > 0) for (i = 0; i < 46; i++) { var ix = 125 + rnd(i * 31.7) * 460, iy = 135 + rnd(i * 23.3) * 200; var ins = insideAprox(ix, iy);
    if (!ins) continue; var ir = 3.2 + rnd(i * 3) * 3.8; lob += C(ix, iy, ir + 3 * isl, "#fff", 0, ' opacity="' + f(.35 * isl) + '"') + C(ix, iy, ir, ISL, 1.2, ' opacity="' + f(isl) + '"'); }
  if (tired > 0) { lob += '<path d="' + CR(PL, true, .5) + '" fill="#6b5c4c" opacity="' + f(.25 * tired) + '"/>';
    var cr = [[[300, 150], [318, 172], [310, 190], [330, 214]], [[430, 190], [446, 205], [440, 228]], [[520, 175], [510, 196], [528, 214]], [[180, 220], [196, 246], [186, 272], [204, 290]]];
    cr.forEach(function (c) { lob += line(c, "#5a2f1a", 2.2 * tired) + line(c.map(function (p) { return [p[0] + 2, p[1] + 1]; }), "#fff", 1 * tired, ' opacity=".5"'); }); }
  out += clipD(CR(PL, true, .5), lob);
  // the main duct, cut open along the body: a groove with the duct and its herringbone side branches; juice running
  if (o.duct) { var dd = samp(DUC, false, 6), gt = tubeOut(dd, 22), g = "";
    g += '<path d="' + poly(gt.all) + '" fill="#f7dcc0" stroke="' + PANCD + '" stroke-width="1.4"/>';
    for (i = 1; i < dd.length - 1; i += 3) { var a1 = dd[i - 1], b1 = dd[i + 1], ddx = b1[0] - a1[0], ddy = b1[1] - a1[1], dl = Math.hypot(ddx, ddy) || 1;
      [1, -1].forEach(function (sg) { g += line([dd[i], [dd[i][0] - ddy / dl * 26 * sg + ddx / dl * 10, dd[i][1] + ddx / dl * 26 * sg + ddy / dl * 10]], "#e4b98c", 3) + line([dd[i], [dd[i][0] - ddy / dl * 26 * sg + ddx / dl * 10, dd[i][1] + ddx / dl * 26 * sg + ddy / dl * 10]], INK, .8, ' opacity=".6"'); }); }
    g += line(dd, "#f3e7c6", 8) + line(dd, INK, 1, ' opacity=".0"');
    var dtb = tubeOut(dd, 8); g += line(dtb.L, INK, 1.2) + line(dtb.R, INK, 1.2);
    if (o.flow) for (i = 0; i < 16; i++) { var u = ((i / 16) + t * .18) % 1, p = dd[Math.floor(u * (dd.length - 1))]; g += C(p[0], p[1], 2.6, ORANGE, 0, ' opacity="' + f(o.flow * (.4 + .6 * Math.sin(u * 3.14))) + '"'); }
    out += clipD(CR(PL, true, .5), g); }
  // bile duct (green) coming down behind the head to the duodenum's wall, joining the main duct at the papilla
  if (o.bile !== false) out += line([[206, 40], [204, 90], [196, 150], [176, 210], [150, 250], [122, 262]], BILE, 7, ' stroke-dasharray="' + (o.duct ? "0" : "10 6") + '" opacity=".85"') + C(118, 263, 5, "#7a2c28", 1.5);
  // splenic artery: tortuous along the top border
  if (o.vessels !== false) { var sa = []; for (i = 0; i <= 26; i++) { var u2 = i / 26; sa.push([290 + u2 * 300, 128 + u2 * 30 + Math.sin(u2 * 20) * 6 + (u2 > .3 ? 22 * Math.sin((u2 - .3) * 1.3) : 0)]); }
    out += line(sa, INK, 7.5) + line(sa, ART, 5) + line(sa.map(function (p) { return [p[0] - 1, p[1] - 1.2]; }), "#f19a92", 1.4, ' opacity=".8"'); }
  out += '<path d="' + CR(PL, true, .5) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  if (tired > 0) for (i = 0; i < 4; i++) { var hx = 260 + i * 90, hy = 110 - ((t * 30 + i * 20) % 60); out += line([[hx, hy + 40], [hx - 6, hy + 25], [hx + 5, hy + 12], [hx - 3, hy]], "#c9b8a0", 2.2, ' opacity="' + f(tired * .7) + '"'); }
  return place(x, y, s, '<g transform="translate(-330 -245)">' + out + '</g>');
}
function insideAprox(x, y) { // a cheap test used only to drop islets outside the outline
  var inside = false, P = PAN; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var xi = P[i][0], yi = P[i][1], xj = P[j][0], yj = P[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside; } return inside; }
function mix(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); var r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp(A >> 8 & 255, B >> 8 & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }

// ════════ 2. THE ORGANS IN THE BELLY (front, traced from Blausen 0428; image px, centred on 370,440) ══════════════════════
// liver (two lobes, ligament), gallbladder, stomach (o.stomach opacity: 1 solid, .3 see-through, 0 gone), duodenum, pancreas
// behind the stomach (o.glow), spleen at the tail, oesophagus; o.dimOthers 0..1 greys all but the pancreas
var LIVER = [[158, 140], [132, 152], [106, 167], [80, 184], [57, 205], [40, 230], [28, 258], [20, 288], [16, 319], [15, 350], [14, 383], [18, 413], [21, 445], [27, 475], [34, 505], [45, 534], [61, 558], [81, 551], [95, 527], [118, 512], [146, 512], [160, 495], [163, 465], [170, 435], [184, 411], [205, 398], [235, 400], [262, 404], [292, 420], [320, 430], [345, 410], [358, 395], [380, 398], [415, 403], [445, 394], [473, 384], [501, 371], [526, 353], [550, 332], [576, 312], [599, 296], [604, 263], [598, 231], [570, 221], [539, 217], [506, 218], [474, 220], [442, 220], [411, 216], [380, 212], [359, 200], [333, 188], [304, 176], [277, 163], [250, 150], [224, 140], [191, 137]];
var STOM = [[390, 200], [432, 206], [480, 206], [540, 203], [600, 208], [650, 222], [690, 252], [712, 298], [716, 350], [705, 395], [680, 427], [640, 452], [590, 472], [540, 487], [490, 502], [440, 516], [390, 528], [340, 536], [300, 530], [270, 515], [252, 492], [252, 468], [272, 452], [300, 444], [330, 436], [355, 420], [372, 396], [384, 356], [388, 300], [386, 250]];
var BPAN = [[300, 505], [340, 478], [420, 458], [520, 432], [600, 412], [630, 422], [630, 458], [585, 482], [490, 510], [400, 538], [392, 580], [388, 640], [362, 672], [310, 682], [252, 666], [225, 622], [228, 570], [256, 533]];
var BDUO = [[248, 470], [200, 520], [172, 580], [170, 645], [196, 702], [250, 735], [318, 740], [380, 712], [420, 668], [440, 625], [470, 605]];
function organs(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, dim = o.dimOthers || 0, sto = o.stomach == null ? 1 : o.stomach, glow = o.glow || 0;
  function D(c) { return dim ? mix(c, "#b9ab98", dim * .75) : c; }
  // spleen (behind, at the tail), oesophagus
  out += solid([[640, 380], [690, 360], [728, 380], [736, 430], [716, 480], [680, 500], [650, 470], [655, 430]], D(SPL), 2);
  var oe = tubeOut(samp([[410, 0], [410, 90], [412, 160], [415, 215]], false, 5), 44); out += solidD(poly(oe.all), D(STO), 2, 'pns');
  for (i = 0; i < 9; i++) out += line([[392, 20 + i * 22], [410, 26 + i * 22], [430, 20 + i * 22]], D(STOD), 1.2, ' opacity=".6"');
  // the duodenum C (under the stomach) and the pancreas behind the stomach
  var dc = samp(BDUO, false, 6), dt = tubeOut(dc, 62); out += solidD(poly(dt.all), D(DUO), 2, 'pns');
  for (i = 3; i < dc.length - 1; i += 3) out += line([dt.L[i], [(dt.L[i][0] + dt.R[i][0]) / 2 + 4, (dt.L[i][1] + dt.R[i][1]) / 2 + 4], dt.R[i]], D(DUOD), 1.3, ' opacity=".6"');
  var BP = lobed(BPAN, 3.5, 16, 2);
  if (glow > 0) out += '<path d="' + CR(BP, true, .5) + '" fill="#ff8a33" stroke="#ff8a33" stroke-width="50" opacity="' + f(.6 * glow * (.8 + .2 * Math.sin(t * 3))) + '" filter="url(#pnsoft8)"/>';
  var pl = ""; for (i = 0; i < 160; i++) { var px = 225 + rnd(i * 3.7) * 410, py = 415 + rnd(i * 5.3) * 270; pl += E(px, py, 8 + rnd(i) * 7, 5 + rnd(i * 2) * 5, rnd(i * 7) < .4 ? PANCL : PANC, 0, ' stroke="' + PANCD + '" stroke-width=".9" opacity=".7"'); }
  out += '<path d="' + CR(BP, true, .5) + '" fill="' + PANC + '"/>' + clipD(CR(BP, true, .5), pl + volD(CR(BP, true, .5), 'pnv') + hatchBand([[240, 640], [300, 680], [370, 660], [395, 560], [480, 515], [600, 470]], 14, .7)) + '<path d="' + CR(BP, true, .5) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the stomach over it: rugae folds, shine, see-through when asked
  if (sto > 0) { var sg = solid(STOM, D(STO), 2.2, 'pns');
    sg += clipTo(STOM, [[470, 260, 690, 300], [460, 320, 680, 370], [430, 380, 640, 420], [400, 430, 560, 470], [330, 470, 480, 500]].map(function (r, k) { return line([[r[0], r[1]], [(r[0] + r[2]) / 2, r[1] + 18 + rnd(k) * 10], [r[2], r[3]]], D(STOD), 1.6, ' opacity=".7"'); }).join("") +
      E(640, 290, 34, 14, "#fff", 0, ' opacity=".45" filter="url(#pnsoft)"') + hatchBand([[300, 525], [420, 520], [560, 480], [680, 425], [712, 360]], 16, .7));
    out += G(null, sg, sto); }
  // the liver: two lobes with the falciform ligament, the gallbladder under it
  out += solid(LIVER, D(LIV), 2.6, 'pnv');
  out += clipTo(LIVER, line([[330, 190], [345, 260], [352, 330], [356, 400]], D(LIVD), 3, ' opacity=".8"') + line([[334, 190], [350, 260], [357, 330]], "#e08a8e", 1.4, ' opacity=".6"') +
    E(200, 280, 60, 24, "#fff", 0, ' opacity=".18" filter="url(#pnsoft)"') + E(470, 260, 40, 12, "#fff", 0, ' opacity=".2" filter="url(#pnsoft)"') +
    hatchBand([[30, 470], [60, 540], [140, 500], [240, 405], [400, 400], [560, 330]], 18, .8));
  out += solid([[224, 456], [205, 466], [181, 473], [172, 490], [176, 510], [194, 518], [206, 500], [216, 478], [231, 458]], D(GB), 2) + line([[226, 452], [262, 440], [280, 452], [290, 470], [292, 500]], BILE, 6, ' opacity=".8"');
  return place(x, y, s, '<g transform="translate(-370 -440)">' + out + '</g>');
}

// ════════ 3. THE MAN WITH THE SEE-THROUGH BELLY (person kit) ═══════════════════════════════════════════════════════════
// o.old 0..1 (grey hair, tired worried face, a slump, lines on the brow) · o.xray 0..1 (the belly window opens) · o.glow ·
// o.outfit, o.face, o.arms passed to the kit · o.dimOthers
function man(x, y, s, o) {
  o = o || {}; var t = now(), old = o.old || 0;
  var colors = old ? { hair: mix("#2f2620", "#d9d6cf", old), hairL: mix("#4d3f34", "#f2f0ea", old) } : {};
  var P = PERSON.front({ x: x, y: y, s: s, outfit: o.outfit || "casual", colors: colors, breath: .5 + .5 * Math.sin(t * 1.6), slump: old * .35,
    face: o.face || (old ? { brows: "worried", mouth: "frown", tired: true, eyes: .75 } : { mouth: "neutral", eyes: 1 }), arms: o.arms, head: o.head });
  var out = P.svg;
  if (old) { var hc = P.joints.head, k = s; for (var i = 0; i < 3; i++) out += line([[hc[0] - 14 * k, hc[1] - (17 - i * 4) * k], [hc[0], hc[1] - (18.5 - i * 4) * k], [hc[0] + 14 * k, hc[1] - (17 - i * 4) * k]], "#a5684e", 1.1 * k, ' opacity="' + f(.7 * old) + '"');
    out += line([[hc[0] - 22 * k, hc[1] + 1 * k], [hc[0] - 18 * k, hc[1] + 6 * k]], "#a5684e", 1 * k, ' opacity="' + f(.6 * old) + '"') + line([[hc[0] + 22 * k, hc[1] + 1 * k], [hc[0] + 18 * k, hc[1] + 6 * k]], "#a5684e", 1 * k, ' opacity="' + f(.6 * old) + '"'); }
  var xr = o.xray || 0;
  if (xr > 0) { // the window over the upper belly: dark inside of the body, lower ribs, then the organs
    var cx = x, cy = y - 62 * s, w = 36 * s, h = 40 * s, win = [[cx - w, cy - h * .7], [cx - w * .4, cy - h * 1.05], [cx + w * .4, cy - h * 1.05], [cx + w, cy - h * .7], [cx + w * 1.02, cy + h * .4], [cx + w * .6, cy + h * 1.02], [cx - w * .6, cy + h * 1.02], [cx - w * 1.02, cy + h * .4]];
    var inner = '<rect x="' + f(cx - 2 * w) + '" y="' + f(cy - 2 * h) + '" width="' + f(4 * w) + '" height="' + f(4 * h) + '" fill="#5a2420"/>' + '<rect x="' + f(cx - 2 * w) + '" y="' + f(cy - 2 * h) + '" width="' + f(4 * w) + '" height="' + f(4 * h) + '" fill="url(#pnbelly)"/>';
    inner += organs(cx + 1 * s, cy + 4 * s, s * .102, { glow: o.glow, dimOthers: o.dimOthers, stomach: o.stomach });
    for (var r = 0; r < 4; r++) { var ry = cy - h * 1.05 + r * 9 * s; [-1, 1].forEach(function (sg) { var rib = [[cx + sg * 4 * s, ry - 2 * s], [cx + sg * 20 * s, ry + 3 * s], [cx + sg * 36 * s, ry + 12 * s + r * 2 * s]]; inner += line(rib, "#f1e6d6", 3.2 * s, ' opacity=".5"') + line(rib, INK, .9, ' opacity=".3"'); }); }
    out += G(null, clipTo(win, inner) + '<path d="' + CR(win, true) + '" fill="none" stroke="#fff" stroke-width="' + f(5 * s) + '" opacity=".55"/><path d="' + CR(win, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="7 5"/>', xr);
  }
  return { svg: out, joints: P.joints };
}
// a wall mirror with a turned wooden frame; inner = what it shows (already placed in world coords), clipped to the glass
function mirror(x, y, w, h, inner) {
  var out = '<rect x="' + f(x - w / 2 - 16) + '" y="' + f(y - h / 2 - 16) + '" width="' + f(w + 32) + '" height="' + f(h + 32) + '" rx="22" fill="url(#pnwoodx)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<rect x="' + f(x - w / 2 - 6) + '" y="' + f(y - h / 2 - 6) + '" width="' + f(w + 12) + '" height="' + f(h + 12) + '" rx="14" fill="none" stroke="#5e3b1d" stroke-width="3"/>';
  for (var i = 0; i < 18; i++) out += line([[x - w / 2 - 12 + rnd(i) * (w + 24), y - h / 2 - 12], [x - w / 2 - 8 + rnd(i) * (w + 24), y - h / 2 - 4]], "#5e3b1d", .8, ' opacity=".4"');
  var id = "pnc" + (++CID);
  out += '<clipPath id="' + id + '"><rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#pnmirror)"/>' + inner +
    '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#cfe0e6" opacity=".22"/>' +
    '<path d="M' + f(x - w / 2) + ' ' + f(y - h * .1) + ' L' + f(x - w * .1) + ' ' + f(y - h / 2) + ' L' + f(x + w * .05) + ' ' + f(y - h / 2) + ' L' + f(x - w / 2) + ' ' + f(y + h * .08) + ' Z" fill="#fff" opacity=".28"/>' +
    '<path d="M' + f(x - w / 2) + ' ' + f(y + h * .16) + ' L' + f(x + w * .14) + ' ' + f(y - h / 2) + ' L' + f(x + w * .2) + ' ' + f(y - h / 2) + ' L' + f(x - w / 2) + ' ' + f(y + h * .24) + ' Z" fill="#fff" opacity=".2"/></g>';
  out += '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  return out;
}

// ════════ 4. THE HOURGLASS (a real one: turned wooden caps, three spindles, blown glass bulbs, sand) ════════════════════
// o.k 0..1 how much sand has run · o.fast (a quicker, thicker stream, orange sand) · o.label
function hourglass(x, y, s, o) {
  o = o || {}; var t = now(), k = clamp(o.k == null ? .45 : o.k), out = "", sand = o.fast ? "#e58b45" : SAND, sandD = o.fast ? "#b65a22" : SANDD;
  var bulb = [[-6, -8], [-40, -40], [-62, -90], [-66, -140], [-58, -170], [58, -170], [66, -140], [62, -90], [40, -40], [6, -8], [6, 8], [40, 40], [62, 90], [66, 140], [58, 170], [-58, 170], [-66, 140], [-62, 90], [-40, 40], [-6, 8]];
  out += E(0, 214, 110, 14, "#2a2016", 0, ' opacity=".25" filter="url(#pnsoft)"');
  // back spindle
  out += spindle(0, -22, .9);
  // sand: top cone shrinks, bottom pile grows, stream between
  var top = 1 - k, hT = 120 * top, hB = 120 * k;
  out += clipTo(bulb, '<path d="M-70 ' + f(-10 - hT) + ' Q0 ' + f(-10 - hT - 8) + ' 70 ' + f(-10 - hT) + ' L70 -8 L-70 -8 Z" fill="' + sand + '"/>' +
    '<path d="M-70 170 L-70 ' + f(170 - hB * .55) + ' Q0 ' + f(170 - hB * 1.35) + ' 70 ' + f(170 - hB * .55) + ' L70 170 Z" fill="' + sand + '"/>' +
    '<path d="M-70 170 L-70 ' + f(170 - hB * .55) + ' Q0 ' + f(170 - hB * 1.35) + ' 70 ' + f(170 - hB * .55) + ' L70 170 Z" fill="url(#pnh)" opacity=".5"/>' +
    (k < 1 ? '<rect x="' + (o.fast ? -3 : -1.5) + '" y="-12" width="' + (o.fast ? 6 : 3) + '" height="' + f(182 - hB * 1.1) + '" fill="' + sand + '"/>' : '') +
    (function () { var g = ""; for (var i = 0; i < 18; i++) g += C((rnd(i) - .5) * 100, 160 - rnd(i * 3) * hB * .7, 1.2, sandD, 0, ' opacity=".7"'); for (i = 0; i < 6; i++) { var yy = ((t * (o.fast ? 260 : 120) + i * 30) % 180) - 8; if (yy < 170 - hB * 1.2) g += C(0, yy, o.fast ? 2.4 : 1.6, sandD, 0); } return g; })());
  // glass: highlights, edge, waist ring
  out += '<path d="' + CR(bulb, true, .9) + '" fill="url(#pnglass)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += line([[-44, -150], [-52, -110], [-44, -60]], "#fff", 5, ' opacity=".75"') + line([[-44, 60], [-52, 110], [-44, 150]], "#fff", 5, ' opacity=".75"') + line([[50, -140], [54, -100]], "#fff", 2.5, ' opacity=".5"');
  out += '<rect x="-12" y="-6" width="24" height="12" rx="4" fill="url(#pnmet)" stroke="' + INK + '" stroke-width="1.5"/>';
  // front spindles and the caps
  out += spindle(-84, 0, 1) + spindle(84, 0, 1);
  [-1, 1].forEach(function (sg) { var cy = sg * 190; out += '<rect x="-104" y="' + f(cy - 14) + '" width="208" height="28" rx="6" fill="url(#pnwood)" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<rect x="-112" y="' + f(cy + (sg < 0 ? -26 : 14)) + '" width="224" height="12" rx="5" fill="url(#pnwood)" stroke="' + INK + '" stroke-width="2"/>' + line([[-96, cy - 4], [96, cy - 4]], "#f0c99a", 1.4, ' opacity=".6"') +
    line([[-96, cy + 6], [96, cy + 6]], WOODD, 1, ' opacity=".5"'); });
  return place(x, y, s, out);
}
function spindle(x, dx, k) { var p = [[-7, -176], [-10, -150], [-6, -120], [-11, -80], [-7, -40], [-11, 0], [-7, 40], [-11, 80], [-6, 120], [-10, 150], [-7, 176]].map(function (q) { return [x + q[0] * k + dx * 0, q[1]]; });
  var all = p.concat(p.slice().reverse().map(function (q) { return [2 * x - q[0], q[1]]; }));
  return '<path d="' + CR(all, true, .7) + '" fill="url(#pnwoodx)" stroke="' + INK + '" stroke-width="1.8"/>'; }
// ════════ 5. ACINI: the grape-like clusters that make the juice (cut open: wedge cells round a lumen, purple base with the
// nucleus, enzyme granules at the tip), branching ducts; o.flow 0..1 drops running down the ducts to the main duct ════════
function acini(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, j;
  var tree = [[[0, 260], [0, 150], [-10, 60]], [[0, 150], [-90, 90], [-150, 20]], [[0, 150], [100, 80], [160, 0]], [[-10, 60], [-40, -40], [-60, -130]], [[-10, 60], [60, -30], [90, -120]], [[-90, 90], [-190, 120]], [[100, 80], [200, 120]]];
  var ends = [[-150, 20], [160, 0], [-60, -130], [90, -120], [-190, 120], [200, 120], [-100, -20], [20, -170], [-210, -30], [230, 30]];
  tree.push([[-40, -40], [-100, -20]], [[60, -30], [20, -170]], [[-150, 20], [-210, -30]], [[160, 0], [230, 30]]);
  tree.forEach(function (b, k) { out += vessel(b, k === 0 ? 26 : 16, "#f5e6c8", "#d9b98a"); });
  if (o.flow) tree.forEach(function (b, k) { var sp = samp(b, false, 8); for (j = 0; j < 3; j++) { var u = ((j / 3) + t * .35 + k * .17) % 1, p = sp[Math.min(sp.length - 1, Math.floor((1 - u) * (sp.length - 1)))]; out += C(p[0], p[1], 3.2, ORANGE, 0, ' opacity="' + f(o.flow * .9) + '"'); } });
  ends.forEach(function (e, k) {
    var R = 46 + rnd(k) * 10, cut = k % 3 !== 1, a0 = rnd(k * 7) * 6.28, g = "";
    var ol = []; for (i = 0; i < 14; i++) { var a = i / 14 * 6.28, rr = R * (1 + .07 * Math.sin(a * 5 + k)); ol.push([e[0] + Math.cos(a) * rr, e[1] + Math.sin(a) * rr]); }
    if (!cut) { out += solid(ol, ACI, 2, 'pnv') + clipTo(ol, (function () { var h = ""; for (i = 0; i < 9; i++) { var a = a0 + i / 9 * 6.28; h += C(e[0] + Math.cos(a) * R * .55, e[1] + Math.sin(a) * R * .55, R * .38, "#c47aa9", 1, ' opacity=".6"'); } return h + vol(ol, 'pnv'); })()); return; }
    g += shape(ol, "#d79ac0", 2.2);
    var n = 9, lum = R * .22;
    for (i = 0; i < n; i++) { var a1 = a0 + i / n * 6.28, a2 = a0 + (i + 1) / n * 6.28, am = (a1 + a2) / 2;
      var cell = [[e[0] + Math.cos(a1 + .04) * lum, e[1] + Math.sin(a1 + .04) * lum], [e[0] + Math.cos(a1 + .02) * R * .96, e[1] + Math.sin(a1 + .02) * R * .96], [e[0] + Math.cos(am) * R * 1.0, e[1] + Math.sin(am) * R * 1.0], [e[0] + Math.cos(a2 - .02) * R * .96, e[1] + Math.sin(a2 - .02) * R * .96], [e[0] + Math.cos(a2 - .04) * lum, e[1] + Math.sin(a2 - .04) * lum]];
      g += '<path d="' + CR(cell, true, .4) + '" fill="#b05c93" stroke="' + ACID + '" stroke-width="1.1"/>';
      g += '<path d="' + CR([cell[0], [e[0] + Math.cos(a1 + .05) * R * .55, e[1] + Math.sin(a1 + .05) * R * .55], [e[0] + Math.cos(am) * R * .58, e[1] + Math.sin(am) * R * .58], [e[0] + Math.cos(a2 - .05) * R * .55, e[1] + Math.sin(a2 - .05) * R * .55], cell[4]], true, .4) + '" fill="#f2c7d6" opacity=".85"/>';
      for (j = 0; j < 7; j++) { var rr2 = lum + 3 + rnd(i * 9 + j + k) * R * .3, aa = a1 + .15 + rnd(i * 5 + j * 3 + k) * (a2 - a1 - .3); g += C(e[0] + Math.cos(aa) * rr2, e[1] + Math.sin(aa) * rr2, 1.8 + rnd(j) * 1.2, "#e8823f", 0, ' stroke="#9c4a1c" stroke-width=".5"'); }
      g += E(e[0] + Math.cos(am) * R * .76, e[1] + Math.sin(am) * R * .76, R * .12, R * .09, "#4a1f45", 0, ' transform="rotate(' + f(am * 57.3) + ' ' + f(e[0] + Math.cos(am) * R * .76) + ' ' + f(e[1] + Math.sin(am) * R * .76) + ')"') +
        C(e[0] + Math.cos(am) * R * .76 - 1, e[1] + Math.sin(am) * R * .76 - 1, 1.2, "#c58fc2", 0); }
    g += C(e[0], e[1], lum, "#fff4dc", 1.4) + (o.flow ? C(e[0], e[1], lum * .5 * (1 + .25 * Math.sin(t * 4 + k)), ORANGE, 0, ' opacity=".8"') : "");
    out += g + vol(ol, 'pns');
  });
  return place(x, y, s, out);
}

// ════════ 6. A 1.5-LITRE BOTTLE (a real PET water bottle: ridged cap, neck ring, ribbed shoulder, label, grip waist,
// five-foot petaloid base); o.fill 0..1 how full, o.col the liquid colour, o.label the text on it ═════════════════════════
function bottle(x, y, s, o) {
  o = o || {}; var t = now(), out = "", fill = o.fill == null ? 1 : o.fill, liq = o.col || "#f3dca0";
  var B = [[-26, -250], [-26, -232], [-30, -228], [-30, -214], [-34, -205], [-62, -160], [-80, -110], [-84, -60], [-84, 10], [-76, 40], [-84, 70], [-84, 190], [-80, 225], [-62, 248], [-40, 240], [-20, 252], [0, 244], [20, 252], [40, 240], [62, 248], [80, 225], [84, 190], [84, 70], [76, 40], [84, 10], [84, -60], [80, -110], [62, -160], [34, -205], [30, -214], [30, -228], [26, -232], [26, -250]];
  out += E(0, 256, 100, 12, INK, 0, ' opacity=".2" filter="url(#pnsoft)"');
  var top = lerp(250, -200, fill), sl = Math.sin(t * 1.5) * 3;
  out += clipTo(B, '<path d="M-90 ' + f(top + sl) + ' Q0 ' + f(top - sl) + ' 90 ' + f(top + sl) + ' L90 260 L-90 260 Z" fill="' + liq + '" opacity=".8"/>' + line([[-90, top + sl], [0, top - sl], [90, top + sl]], "#fff", 2, ' opacity=".7"') +
    (function () { var b = ""; for (var i = 0; i < 9; i++) { var yy = 240 - ((t * 40 + i * 50) % (240 - top)); b += C(-50 + rnd(i) * 100, yy, 2 + rnd(i * 3) * 2, "#fff", 0, ' opacity=".55"'); } return b; })());
  out += '<path d="' + CR(B, true, .6) + '" fill="url(#pnglass)" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 4; i++) out += line([[-70 + i * 4, -130 + i * 16], [0, -122 + i * 16], [70 - i * 4, -130 + i * 16]], "#7e98a6", 1.3, ' opacity=".6"');
  out += line([[-80, 40], [0, 48], [80, 40]], "#5d7480", 2, ' opacity=".6"') + line([[-84, 70], [0, 76], [84, 70]], "#5d7480", 1.4, ' opacity=".5"');
  for (i = 0; i < 4; i++) out += line([[-84, 150 + i * 12], [0, 156 + i * 12], [84, 150 + i * 12]], "#7e98a6", 1, ' opacity=".5"');
  out += '<rect x="-84" y="-40" width="168" height="66" fill="' + (o.labelCol || BLUE) + '" stroke="' + INK + '" stroke-width="1.8"/><rect x="-84" y="-40" width="168" height="66" fill="url(#pnglass)" opacity=".6"/>' +
    '<text x="0" y="6" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#fbf8f1">' + (o.label || "١٫٥ لتر") + '</text>';
  out += line([[-58, -170], [-74, -110], [-76, -50]], "#fff", 7, ' opacity=".6"') + line([[-70, 90], [-72, 200]], "#fff", 6, ' opacity=".55"');
  out += '<rect x="-36" y="-214" width="72" height="9" rx="3" fill="#dfe6ea" stroke="' + INK + '" stroke-width="1.5"/>';
  out += '<rect x="-30" y="-262" width="60" height="34" rx="4" fill="#3d77b5" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i < 13; i++) out += line([[-26 + i * 4.3, -258], [-26 + i * 4.3, -232]], "#24507e", 1.2, ' opacity=".8"');
  out += '<rect x="-30" y="-262" width="60" height="34" rx="4" fill="url(#pnv)"/>';
  return place(x, y, s, out);
}

// ════════ 7. THE ISLET OF LANGERHANS under the microscope (H&E look): a pale island of cells in a sea of purple acini,
// capillaries with red cells; o.beta 0..1 lights the beta cells and their insulin granules; o.tired 0..1 fewer, greyer β ══
function islet(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, R = 230, beta = o.beta || 0, tired = o.tired || 0;
  var bg = '<rect x="-260" y="-260" width="520" height="520" fill="#e9b9d3"/>';
  for (i = 0; i < 46; i++) { var ax = -250 + rnd(i * 3.1) * 500, ay = -250 + rnd(i * 5.7) * 500; if (Math.hypot(ax, ay) < 120) continue;
    var r = 34 + rnd(i) * 12, k = 9; bg += C(ax, ay, r, "#c784b0", 1, ' stroke="#9b4f86" opacity=".9"');
    for (var j = 0; j < k; j++) { var a = j / k * 6.28 + rnd(i * 9); bg += line([[ax + Math.cos(a) * r * .25, ay + Math.sin(a) * r * .25], [ax + Math.cos(a) * r, ay + Math.sin(a) * r]], "#9b4f86", .8, ' opacity=".6"') + E(ax + Math.cos(a + .3) * r * .75, ay + Math.sin(a + .3) * r * .75, 4.5, 3.5, "#4a1d52", 0, ' opacity=".85"'); }
    for (j = 0; j < 10; j++) bg += C(ax + (rnd(i * 7 + j) - .5) * r, ay + (rnd(i * 11 + j) - .5) * r, 1.3, "#e27aa2", 0, ' opacity=".8"'); bg += C(ax, ay, 4, "#f4dbe7", 0); }
  // the islet: irregular pale oval, polygon cells with round nuclei, capillaries winding through
  var IS = []; for (i = 0; i < 18; i++) { var a2 = i / 18 * 6.28; IS.push([Math.cos(a2) * 128 * (1 + .1 * Math.sin(a2 * 3)), Math.sin(a2) * 108 * (1 + .1 * Math.cos(a2 * 2))]); }
  var isl = '<path d="' + CR(IS, true) + '" fill="#f5dde8"/>';
  var cap = [[[-140, -40], [-60, -10], [0, 20], [70, 0], [150, 30]], [[-30, -120], [-10, -40], [10, 40], [-20, 120]]];
  var cells = ""; for (i = 0; i < 70; i++) { var cx = (rnd(i * 2.3) - .5) * 240, cy = (rnd(i * 4.1) - .5) * 200; if (Math.hypot(cx / 128, cy / 108) > .95) continue;
    var isB = rnd(i * 13) < .68, on = isB && beta > 0 && rnd(i * 17) > tired * .7, cr = 12 + rnd(i) * 4;
    var poly6 = []; for (var q = 0; q < 6; q++) { var aa = q / 6 * 6.28 + rnd(i); poly6.push([cx + Math.cos(aa) * cr * (.85 + .3 * rnd(i * q)), cy + Math.sin(aa) * cr * (.85 + .3 * rnd(i + q))]); }
    cells += '<path d="' + poly(poly6) + '" fill="' + (on ? mix("#f9d3a6", "#cdbfb6", tired) : "#f2d3e1") + '" stroke="#c99ab3" stroke-width="1"/>';
    cells += C(cx, cy, 4.2, isB ? "#6b3b6e" : "#4a2a55", 0);
    if (on) for (var g = 0; g < 6; g++) cells += C(cx + (rnd(i * 7 + g) - .5) * cr * 1.1, cy + (rnd(i * 5 + g * 2) - .5) * cr * 1.1, 1.6, ORANGE, 0, ' opacity="' + f(beta * (.6 + .4 * Math.sin(t * 3 + i))) + '"'); }
  isl += clipTo(IS, cells + cap.map(function (c) { var v = vessel(c, 20, "#f4c4c4", "#d88d8d"), sp = samp(c, false, 6); for (i = 0; i < 9; i++) { var u = ((i / 9) + t * .12) % 1, p = sp[Math.floor(u * (sp.length - 1))]; v += E(p[0], p[1], 6, 4.5, RBC, 0, ' stroke="' + RBCD + '" stroke-width="1"') + E(p[0], p[1], 2.5, 1.6, RBCD, 0, ' opacity=".5"'); } return v; }).join(""));
  isl += '<path d="' + CR(IS, true) + '" fill="none" stroke="#a46890" stroke-width="2.2"/>';
  if (beta > 0) isl += '<path d="' + CR(IS, true) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(4 + 2 * Math.sin(t * 3)) + '" opacity="' + f(beta * .7) + '" filter="url(#pnsoft)"/>';
  var view = bg + isl + '<circle r="' + R + '" fill="url(#pnin)"/>';
  out += C(0, 0, R + 18, "#3a3430", 3) + C(0, 0, R + 10, "#5d5650", 0) + clipD('M' + (-R) + ' 0 A' + R + ' ' + R + ' 0 1 0 ' + R + ' 0 A' + R + ' ' + R + ' 0 1 0 ' + (-R) + ' 0 Z', view) + C(0, 0, R, "none", 2.4);
  out += '<path d="M' + f(-R * .7) + ' ' + f(-R * .55) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(R * .1) + ' ' + f(-R * .9) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".25"/>';
  return place(x, y, s, out);
}

// ════════ 8. THE CELL'S DOOR: the cell membrane (bilayer), the insulin receptor (a V across the membrane), insulin docking,
// the GLUT4 channel opening, glucose (hexagon rings) going in. o.dock 0..1, o.open 0..1, o.resist 0..1, o.sugar 0..1 ══════
function hexa(x, y, r, col, rot) { var p = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.28 + (rot || 0); p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  return '<path d="' + poly(p) + '" fill="' + (col || GLU) + '" stroke="' + INK + '" stroke-width="1.6"/>' + C(x - r * .45, y - r * .45, r * .22, "#e04a3a", 0) + C(x + r * .5, y + r * .1, r * .16, "#e04a3a", 0); }
function insulin(x, y, r, a) { // two chains joined by bridges: a little orange ribbon blob (the "key")
  var A = [], B = []; for (var i = 0; i <= 8; i++) { A.push([-r + i * r / 4, Math.sin(i * 1.4) * r * .22 - r * .3]); B.push([-r * .8 + i * r / 4.4, Math.sin(i * 1.2 + 1) * r * .25 + r * .3]); }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || 0) + ')', E(0, 0, r * 1.25, r * .9, "#ffb27a", 0, ' opacity=".35" filter="url(#pnsoft)"') + line(A, INK, r * .42) + line(A, ORANGE, r * .3) + line(B, INK, r * .42) + line(B, "#e3742f", r * .3) +
    line([[-r * .2, -r * .25], [-r * .15, r * .25]], "#f3d36b", 2.4) + line([[r * .45, -r * .2], [r * .5, r * .3]], "#f3d36b", 2.4)); }
function cellDoor(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, dock = o.dock || 0, open = o.open || 0, res = o.resist || 0, sug = o.sugar == null ? .5 : o.sugar;
  out += '<rect x="-330" y="-420" width="660" height="390" fill="#f4d7cf" opacity=".55"/><rect x="-330" y="30" width="660" height="420" fill="#efe3c4" opacity=".75"/>';
  // the bilayer: two rows of heads with wavy tails, with a gap where the proteins sit
  for (i = 0; i < 44; i++) { var hx = -320 + i * 15; if (Math.abs(hx + 140) < 42 || Math.abs(hx - 110) < 46) continue;
    [-1, 1].forEach(function (sg) { var hy = sg * 26; out += line([[hx - 3, hy - sg * 6], [hx - 5, hy - sg * 14], [hx - 2, hy - sg * 22]], "#b38b5a", 1.4) + line([[hx + 3, hy - sg * 6], [hx + 1, hy - sg * 14], [hx + 4, hy - sg * 22]], "#b38b5a", 1.4) + C(hx, hy, 6.4, "#e9b062", 1.2) + C(hx - 1.8, hy - 1.8, 2, "#fff", 0, ' opacity=".6"'); }); }
  // the insulin receptor: two alpha arms outside (a V), beta stems through the membrane, kinase knobs inside
  var rx = -140, rc = res > 0 ? mix("#6f8fbf", "#a9a49c", res) : "#6f8fbf";
  [-1, 1].forEach(function (sg) { out += solid([[rx + sg * 6, -30], [rx + sg * 16, -80], [rx + sg * 40, -130], [rx + sg * 52, -150], [rx + sg * 38, -160], [rx + sg * 22, -128], [rx + sg * 2, -84]], rc, 2, 'pnv');
    out += solid([[rx + sg * 4, 40], [rx + sg * 14, 40], [rx + sg * 14, -36], [rx + sg * 4, -36]], "#55719d", 1.8, 'pnv') + solid([[rx + sg * 4, 40], [rx + sg * 30, 52], [rx + sg * 34, 84], [rx + sg * 12, 96], [rx + sg * 2, 70]], mix("#8fb0d8", "#a9a49c", res), 1.8, 'pnv'); });
  if (dock > 0 && !res) out += insulin(rx, lerp(-260, -138, dock), 22, lerp(30, 0, dock)) + (dock > .95 ? C(rx + 24, 90, 8 + 3 * Math.sin(t * 6), "#ffd36b", 0, ' opacity=".9" filter="url(#pnsoft)"') + line([[rx + 30, 90], [40, 70], [95, 50]], ORANGE, 2.4, ' stroke-dasharray="5 5" stroke-dashoffset="' + f(-t * 30) + '"') : "");
  if (res > 0) for (i = 0; i < 6; i++) { var ix = rx - 120 + i * 50 + Math.sin(t * 2 + i) * 8, iy = -220 - (i % 2) * 70 + Math.cos(t * 2.4 + i) * 10; out += insulin(ix, iy, 18, i * 40 + t * 30); }
  // GLUT4: a barrel of helices; the gate opens
  var gx = 110, w = lerp(4, 22, open);
  [-1, 1].forEach(function (sg) { for (var h = 0; h < 3; h++) { var cx = gx + sg * (w + 10 + h * 14); out += solid([[cx - 8, -46], [cx + 8, -46], [cx + 8, 46], [cx - 8, 46]], h === 1 ? "#7fae6a" : "#96c27f", 1.6, 'pnv') + line([[cx - 7, -30], [cx + 7, -24], [cx - 7, -10], [cx + 7, -4], [cx - 7, 10], [cx + 7, 16], [cx - 7, 30]], "#4f7a3d", 1.1, ' opacity=".8"'); } });
  out += '<path d="M' + f(gx - w) + ' -46 L' + f(gx + w) + ' -46 L' + f(gx + w) + ' 46 L' + f(gx - w) + ' 46 Z" fill="#fff6dc" opacity="' + f(open) + '"/>';
  // glucose outside, some going through when open, some inside
  var nOut = Math.round(4 + sug * 16);
  for (i = 0; i < nOut; i++) { var gxx = -300 + rnd(i * 3.3) * 600, gyy = -380 + rnd(i * 5.1) * 300 + Math.sin(t * 1.4 + i) * 6; out += hexa(gxx, gyy, 13, GLU, rnd(i) + t * .3); }
  if (open > .3) for (i = 0; i < 3; i++) { var u = ((t * .45 + i / 3) % 1); out += hexa(gx, lerp(-110, 150, u), 12, "#fff7d8", u * 3); }
  if (open > .3) for (i = 0; i < 6; i++) out += hexa(-60 + rnd(i * 9) * 340, 140 + rnd(i * 7) * 200, 12, "#fff7d8", i);
  if (res > 0) out += hexa(gx, -80, 12, GLU, 0) + hexa(gx - 22, -100, 12, GLU, .5) + hexa(gx + 24, -96, 12, GLU, 1);
  return place(x, y, s, out);
}
// a real door key (brass, a bow with a hole, a shoulder, a cut blade)
function key(x, y, s, rot) {
  var out = '<path d="M-90 -28 A30 30 0 1 0 -90 28 A30 30 0 1 0 -90 -28 Z M-90 -10 A10 10 0 1 1 -90 10 A10 10 0 1 1 -90 -10 Z" fill="#d6a83d" fill-rule="evenodd" stroke="' + INK + '" stroke-width="2"/>';
  out += solid([[-62, -9], [70, -9], [76, -4], [76, 4], [60, 4], [56, 12], [48, 4], [40, 14], [32, 4], [24, 12], [16, 4], [-62, 9]], "#e0b54a", 2, 'pnv') + solid([[-66, -14], [-56, -14], [-56, 14], [-66, 14]], "#c99a30", 1.6);
  out += line([[-110, -18], [-100, -24]], "#fff", 3, ' opacity=".7"') + line([[-50, -5], [60, -5]], "#fff6c8", 1.6, ' opacity=".7"');
  return place(x, y, s, out, rot);
}

// ════════ 9. THE DELIVERY AT THE DOOR: an apartment door (panels, frame, lever handle, peephole, number), a courier from the
// person kit in a jacket and cap with the food bag; o.open 0..1 (the door opens a crack, light comes out), o.wait (he waits)
function doorScene(x, y, s, o) {
  o = o || {}; var t = now(), out = "", op = o.open || 0;
  out += '<rect x="-330" y="-480" width="660" height="560" fill="#e6dccb"/><rect x="-330" y="80" width="660" height="200" fill="#bfae94"/>';
  for (var i = 0; i < 8; i++) out += line([[-330 + i * 90, 80], [-360 + i * 110, 280]], "#a8957a", 1.4, ' opacity=".6"');
  out += line([[-330, 80], [330, 80]], INK, 2);
  // frame and door (left part of the frame)
  out += '<rect x="-290" y="-430" width="290" height="512" fill="url(#pnwoodx)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<rect x="-270" y="-410" width="250" height="490" fill="#3a2a1e"/>';
  if (op > 0) out += '<rect x="-270" y="-410" width="' + f(250 * op * .4) + '" height="490" fill="#ffe9b0"/>' + '<path d="M-270 80 L' + f(-270 + 250 * op * .4) + ' 80 L' + f(-200 + 250 * op) + ' 260 L-300 260 Z" fill="#ffe9b0" opacity=".45"/>';
  var dw = 250 * (1 - op * .4), dx = -270 + 250 * op * .4;
  out += '<rect x="' + f(dx) + '" y="-410" width="' + f(dw) + '" height="490" fill="url(#pnwood)" stroke="' + INK + '" stroke-width="2.2"/>';
  [[-380, -150], [-120, 50]].forEach(function (p) { [0, 1].forEach(function (c) { var px = dx + 22 + c * (dw - 44) / 2 + c * 4, pw = (dw - 52) / 2; out += '<rect x="' + f(px) + '" y="' + p[0] + '" width="' + f(pw) + '" height="' + (p[1] - p[0]) + '" rx="4" fill="#9a6a3c" stroke="' + WOODD + '" stroke-width="2"/><rect x="' + f(px + 8) + '" y="' + (p[0] + 8) + '" width="' + f(pw - 16) + '" height="' + (p[1] - p[0] - 16) + '" rx="3" fill="url(#pnwood)" stroke="' + INK + '" stroke-width="1.2"/>'; }); });
  for (i = 0; i < 16; i++) out += line([[dx + 10 + rnd(i) * (dw - 20), -400], [dx + 14 + rnd(i) * (dw - 20), 70]], WOODD, .7, ' opacity=".35"');
  var hx = dx + dw - 36; out += '<rect x="' + f(hx - 8) + '" y="-150" width="16" height="60" rx="6" fill="url(#pnmetx)" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + f(hx - 50) + '" y="-138" width="52" height="12" rx="6" fill="url(#pnmet)" stroke="' + INK + '" stroke-width="1.6"/>' + C(hx, -106, 4, "#333", 0);
  out += C(dx + dw / 2, -300, 9, "url(#pnmet)", 1.6) + C(dx + dw / 2, -300, 4, "#1a1a1a", 0) + '<rect x="' + f(dx + dw / 2 - 26) + '" y="-360" width="52" height="30" rx="4" fill="url(#pnmet)" stroke="' + INK + '" stroke-width="1.4"/><text x="' + f(dx + dw / 2) + '" y="-338" text-anchor="middle" style="font:800 20px \'Noto Serif\';fill:#2a2016">٧</text>';
  out += '<rect x="-10" y="-210" width="22" height="34" rx="3" fill="#f3efe6" stroke="' + INK + '" stroke-width="1.4"/>' + C(1, -193, 6, "#d0c8b8", 1.2);
  // the courier: jacket, cap, the bag in his hand
  var P = PERSON.front({ x: 150, y: -80, s: 1.08, outfit: { top: "shirt", hat: "cap", feet: "shoes", colors: { shirt: "#d2543a", shirtD: "#a53a26", pants: "#3a4354", pantsD: "#283040", hat: "#d2543a" } },
    breath: .5 + .5 * Math.sin(t * 1.6), head: { turn: -.35, tilt: o.wait ? -4 : 0 }, face: o.wait ? { brows: "worried", mouth: "frown", look: [-.6, 0] } : { mouth: "smile", look: [-.6, 0] },
    arms: [{ to: [2, -196], bend: -1, hand: "point", straight: true }, { to: [208, -62], bend: 1, hand: "fist" }] });
  var bag = [[166, -56], [246, -56], [252, 64], [160, 64]];
  out += P.svg + solid(bag, "#c9a36b", 2, 'pnv') + '<path d="M190 -56 Q208 -84 226 -56" stroke="' + INK + '" stroke-width="4" fill="none"/>' + line([[166, -26], [248, -26]], "#a07c46", 1.4) +
    '<circle cx="206" cy="14" r="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M196 12 Q206 0 216 12 L214 22 L198 22 Z" fill="#fbf8f1"/>' + hatchBand([[246, -46], [250, 58]], 10, .6);
  return place(x, y, s, out);
}
// ════════ 10. SMALL REAL THINGS: a tea biscuit (scalloped Marie-type, docking holes, embossed ring), a wall clock ═══════
function biscuit(x, y, s, o) { o = o || {}; var out = "", i, P = [];
  for (i = 0; i < 48; i++) { var a = i / 48 * 6.28, r = 100 + (i % 2 ? -4 : 3); P.push([Math.cos(a) * r, Math.sin(a) * r * .92]); }
  out += E(6, 14, 104, 92, INK, 0, ' opacity=".22" filter="url(#pnsoft)"') + solid(P, "#e2b56d", 2.2, 'pnv');
  out += E(0, 0, 80, 73, "none", 0, ' stroke="#b98440" stroke-width="3"') + E(0, 0, 76, 69, "none", 0, ' stroke="#f4d394" stroke-width="1.4"');
  for (i = 0; i < 12; i++) { var a2 = i / 12 * 6.28; out += C(Math.cos(a2) * 62, Math.sin(a2) * 57, 3.2, "#9c6a2c", 0) + C(Math.cos(a2) * 62 - 1, Math.sin(a2) * 57 - 1, 1.2, "#f6d9a0", 0); }
  for (i = 0; i < 5; i++) out += C(-30 + i * 15, 0, 3, "#9c6a2c", 0);
  for (i = 0; i < 70; i++) out += C((rnd(i) - .5) * 170, (rnd(i * 3) - .5) * 150, 1, "#a8763a", 0, ' opacity=".5"');
  if (o.bite) out += '<path d="M60 -80 Q40 -60 58 -40 Q42 -20 70 -6 Q60 20 100 10 L120 -100 Z" fill="' + PAPER + '"/>' + line([[60, -80], [40, -60], [58, -40], [42, -20], [70, -6], [60, 20], [100, 10]], INK, 2);
  return place(x, y, s, out); }
function clock(x, y, s, h, m, o) { o = o || {}; var out = "", i;
  out += C(4, 8, 120, INK, 0, ' opacity=".2" filter="url(#pnsoft)"') + C(0, 0, 120, "url(#pnmetx)", 2.4) + C(0, 0, 106, "#fbf8f1", 2) + C(0, 0, 106, "url(#pnin)", 0);
  for (i = 0; i < 60; i++) { var a = i / 60 * 6.28, r1 = i % 5 ? 98 : 90; out += line([[Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(a) * 102, Math.sin(a) * 102]], INK, i % 5 ? 1 : 3); }
  var AR = ["١٢", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠", "١١"];
  for (i = 0; i < 12; i++) { var a3 = i / 12 * 6.28 - 1.5708; out += '<text x="' + f(Math.cos(a3) * 74) + '" y="' + f(Math.sin(a3) * 74 + 9) + '" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">' + AR[i] + '</text>'; }
  if (o.arc) { var a0 = (o.arc[0] / 12) * 6.28 - 1.5708, a1 = (o.arc[1] / 12) * 6.28 - 1.5708; out += '<path d="M0 0 L' + f(Math.cos(a0) * 104) + ' ' + f(Math.sin(a0) * 104) + ' A104 104 0 ' + ((o.arc[1] - o.arc[0] + 12) % 12 > 6 ? 1 : 0) + ' 1 ' + f(Math.cos(a1) * 104) + ' ' + f(Math.sin(a1) * 104) + ' Z" fill="' + (o.arcCol || BLUE) + '" opacity=".25"/>'; }
  var ha = ((h % 12) + m / 60) / 12 * 6.28 - 1.5708, ma = m / 60 * 6.28 - 1.5708;
  out += line([[-Math.cos(ha) * 12, -Math.sin(ha) * 12], [Math.cos(ha) * 54, Math.sin(ha) * 54]], INK, 7) + line([[-Math.cos(ma) * 16, -Math.sin(ma) * 16], [Math.cos(ma) * 84, Math.sin(ma) * 84]], INK, 4.4) + C(0, 0, 7, ORANGE, 1.6);
  out += '<path d="M-80 -60 A100 100 0 0 1 -20 -100" stroke="#fff" stroke-width="8" fill="none" opacity=".5"/>';
  return place(x, y, s, out); }
// insulin through the day (a flat chart): mode "snack" (a spike every hour or two, never back down) or "meals" (3 spikes)
function insulinChart(x, y, w, h, mode, k) { k = k == null ? 1 : k; var pts = [], i, n = 160, base = mode === "snack" ? .42 : .12;
  var meals = mode === "snack" ? [.05, .13, .22, .3, .38, .46, .55, .62, .7, .78, .86, .93] : [.12, .45, .78];
  for (i = 0; i <= n; i++) { var u = i / n, v = base; meals.forEach(function (m) { var d = u - m; if (d > 0) v += (mode === "snack" ? .45 : .75) * Math.exp(-d * 28) * (1 - Math.exp(-d * 90)); }); pts.push([x + u * w, y + h - Math.min(1, v) * h]); }
  var cut = Math.max(2, Math.round(n * k)), sh = pts.slice(0, cut);
  var g = '<g data-flat="1"><path d="M' + x + ' ' + (y + h) + ' L' + (x + w) + ' ' + (y + h) + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + x + ' ' + y + ' L' + x + ' ' + (y + h) + '" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M' + x + ' ' + f(y + h - .28 * h) + ' L' + (x + w) + ' ' + f(y + h - .28 * h) + '" stroke="' + GREY + '" stroke-width="1.4" stroke-dasharray="6 5"/>';
  g += '<path d="M' + x + ' ' + (y + h) + ' L' + sh.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' L' + f(sh[sh.length - 1][0]) + ' ' + (y + h) + ' Z" fill="' + (mode === "snack" ? ORANGE : OLIVE) + '" opacity=".18"/>';
  g += '<path d="M' + sh.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" stroke="' + (mode === "snack" ? ORANGE : OLIVE) + '" stroke-width="4" fill="none" stroke-linejoin="round"/></g>';
  return g; }

// ════════ 11. THE HOUSE WATER PUMP («موتور المية»): finned motor body, fan cover with grille, terminal box and cable, the
// brass pump head with its inlet and outlet, the base with bolts. o.hot 0..1 (red glow, heat shimmer, it shakes) ═══════
function pump(x, y, s, o) {
  o = o || {}; var t = now(), hot = o.hot || 0, sh = hot * Math.sin(t * 50) * 1.5, out = "", i;
  out += E(0, 120, 230, 18, INK, 0, ' opacity=".22" filter="url(#pnsoft)"');
  out += solid([[-210, 96], [190, 96], [200, 120], [-220, 120]], "#3b4048", 2) + [-170, 150].map(function (bx) { return E(bx, 104, 10, 5, "url(#pnmet)", 1.4); }).join("");
  var body = '';
  body += solid([[-60, 70], [-40, 96], [40, 96], [60, 70]], "#2f5d8c", 2);
  // fan cover (back, left) with grille
  body += solid([[-250, -60], [-220, -86], [-170, -92], [-170, 74], [-220, 70], [-250, 46]], "#2b5482", 2.2, 'pnv');
  for (i = 0; i < 7; i++) body += line([[-244 + i * 11, -60 + i * 3], [-244 + i * 11, 46 - i * 2]], "#132a44", 3);
  // motor body with cooling fins
  body += '<rect x="-175" y="-96" width="230" height="174" rx="20" fill="url(#pnpump)" stroke="' + INK + '" stroke-width="2.4"/>';
  for (i = 0; i < 11; i++) { var fy = -82 + i * 15; body += '<rect x="-170" y="' + fy + '" width="220" height="6" rx="3" fill="#5f97c8" stroke="#1f4166" stroke-width="1"/>'; }
  body += '<rect x="-175" y="-96" width="230" height="174" rx="20" fill="url(#pnv)" opacity=".7"/>';
  // terminal box and cable, name plate
  body += solid([[-110, -96], [-110, -134], [-20, -134], [-20, -96]], "#2f5d8c", 2, 'pnv') + '<rect x="-96" y="-126" width="62" height="20" rx="3" fill="url(#pnmet)" stroke="' + INK + '" stroke-width="1.2"/>' +
    line([[-20, -118], [30, -126], [70, -150], [140, -150], [200, -160]], INK, 9) + line([[-20, -118], [30, -126], [70, -150], [140, -150], [200, -160]], "#3a3a3a", 6);
  body += '<rect x="-140" y="-30" width="70" height="40" rx="3" fill="url(#pnmet)" stroke="' + INK + '" stroke-width="1.4"/>' + [0, 1, 2].map(function (k) { return line([[-132, -20 + k * 10], [-80, -20 + k * 10]], "#555", 1); }).join("");
  // pump head (brass/cast iron volute) at the front, with the inlet (eye) and outlet up
  body += solid([[55, -90], [120, -108], [176, -80], [190, -20], [176, 50], [120, 80], [55, 70]], "#9a9fa3", 2.4, 'pnv');
  body += C(130, -12, 40, "url(#pnmet)", 2.2) + C(130, -12, 26, "#2c2c2c", 2) + C(130, -12, 26, "url(#pnin)", 0);
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.28; body += line([[130 + Math.cos(a) * 28, -12 + Math.sin(a) * 28], [130 + Math.cos(a) * 38, -12 + Math.sin(a) * 38]], "#6f767b", 1.4); }
  body += solid([[100, -108], [100, -150], [150, -150], [150, -100]], "#c9a24c", 2, 'pnv');
  for (i = 0; i < 5; i++) body += line([[100, -144 + i * 8], [150, -146 + i * 8]], "#8c6c22", 1.3);
  body += solid([[176, -34], [228, -34], [228, 10], [176, 10]], "#c9a24c", 2, 'pnv');
  for (i = 0; i < 5; i++) body += line([[186 + i * 8, -34], [188 + i * 8, 10]], "#8c6c22", 1.3);
  [[65, -80], [65, 60], [165, -86], [175, 40]].forEach(function (b) { body += C(b[0], b[1], 6, "url(#pnmet)", 1.4) + line([[b[0] - 3, b[1]], [b[0] + 3, b[1]]], INK, 1); });
  if (hot > 0) { body += '<rect x="-175" y="-96" width="230" height="174" rx="20" fill="#ff4a1a" opacity="' + f(.35 * hot * (.8 + .2 * Math.sin(t * 6))) + '"/>';
    body += E(-60, -10, 150, 110, "#ff6a2a", 0, ' opacity="' + f(.35 * hot) + '" filter="url(#pnsoft8)"'); }
  out += G('translate(' + f(sh) + ' 0)', body);
  if (hot > 0) for (i = 0; i < 6; i++) { var hx = -160 + i * 42, hy = -150 - ((t * 60 + i * 25) % 90); out += line([[hx, hy + 50], [hx - 8, hy + 34], [hx + 6, hy + 18], [hx - 4, hy]], "#e07a3a", 2.6, ' opacity="' + f(hot * .75 * (1 - ((t * 60 + i * 25) % 90) / 90)) + '"'); }
  return place(x, y, s, out);
}

// ════════ 12. BLOOD IN A VESSEL (long cut): wall layers, red cells (biconcave, some edge-on), glucose rings; o.sugar 0..1,
// o.sticky 0..1 (glucose stuck to the wall, the wall roughened) ═══════════════════════════════════════════════════════════
function rbc(x, y, r, a) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')', E(0, 0, r, r * .82, RBC, 0, ' stroke="' + RBCD + '" stroke-width="1.4"') + E(0, 0, r * .48, r * .38, RBCD, 0, ' opacity=".55"') + E(-r * .35, -r * .35, r * .25, r * .14, "#f08a80", 0, ' opacity=".7"')); }
function bloodVessel(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, sug = o.sugar || 0, st = o.sticky || 0;
  out += '<rect x="-340" y="-150" width="680" height="300" fill="#7a1e1c"/>';
  out += '<rect x="-340" y="-150" width="680" height="300" fill="url(#pnin)"/>';
  for (i = 0; i < 26; i++) { var u = ((rnd(i) + t * .08) % 1), rx = -360 + u * 720, ry = -110 + rnd(i * 3) * 220; out += rbc(rx, ry, 18 + rnd(i * 5) * 5, rnd(i * 7) * 180); }
  var ng = Math.round(sug * 30);
  for (i = 0; i < ng; i++) { var u2 = ((rnd(i * 11) + t * .1) % 1); out += hexa(-360 + u2 * 720, -100 + rnd(i * 13) * 200, 11, GLU, t + i); }
  [-1, 1].forEach(function (sg) { var wall = [], j; for (j = 0; j <= 20; j++) wall.push([-340 + j * 34, sg * (150 + (st ? Math.sin(j * 1.7) * 6 * st : 0))]);
    out += '<path d="M-340 ' + sg * 230 + ' L' + wall.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' L340 ' + sg * 230 + ' Z" fill="#d9776b" stroke="' + INK + '" stroke-width="2"/>';
    out += '<path d="M-340 ' + sg * 230 + ' L-340 ' + sg * 190 + ' L340 ' + sg * 190 + ' L340 ' + sg * 230 + ' Z" fill="#e7a090"/>' + line([[-340, sg * 190], [340, sg * 190]], INK, 1.4) + line(wall.map(function (p) { return [p[0], p[1] + sg * 10]; }), "#f2c3b5", 6, ' opacity=".8"');
    for (j = 0; j < 22; j++) out += line([[-330 + j * 31, sg * 165], [-310 + j * 31, sg * 178]], "#a94b40", 1.6, ' opacity=".6"');
    if (st) for (j = 0; j < 14; j++) out += hexa(-320 + j * 48 + rnd(j * sg) * 10, sg * 140, 9, "#e9a24a", j); });
  return place(x, y, s, out);
}

// ════════ 13. THE ARTERY AND THE CLOT (long cut): adventitia, muscular media, intima; a plaque (yellow fatty core with
// cholesterol crystals under a fibrous cap); a clot (fibrin threads with trapped red cells and platelets). o.plaque 0..1,
// o.clot 0..1, o.flow (red cells moving) ════════════════════════════════════════════════════════════════════════════
function artery(x, y, s, o) {
  o = o || {}; var t = now(), out = "", i, pl = o.plaque || 0, cl = o.clot || 0;
  var lum = 120 - pl * 40;
  out += '<rect x="-340" y="-130" width="680" height="260" fill="#8a2421"/>';
  var stop = cl > .6 ? 0 : 1;
  for (i = 0; i < 22; i++) { var u = ((rnd(i) + t * .12 * stop) % 1), rx = -360 + u * 720, ry = -90 + rnd(i * 3) * 180; if (cl > .2 && rx > -40 && rx < 120) continue; out += rbc(rx, ry, 18, rnd(i * 7) * 180); }
  [-1, 1].forEach(function (sg) {
    out += '<path d="M-340 ' + sg * 250 + ' L-340 ' + sg * 205 + ' L340 ' + sg * 205 + ' L340 ' + sg * 250 + ' Z" fill="#f0d2b4" stroke="' + INK + '" stroke-width="2"/>';
    for (i = 0; i < 18; i++) out += line([[-330 + i * 38, sg * 215], [-300 + i * 38, sg * 240]], "#c8a888", 1.2, ' opacity=".7"');
    out += '<path d="M-340 ' + sg * 205 + ' L-340 ' + sg * 150 + ' L340 ' + sg * 150 + ' L340 ' + sg * 205 + ' Z" fill="#c9645a" stroke="' + INK + '" stroke-width="1.6"/>';
    for (i = 0; i < 40; i++) out += E(-330 + i * 17, sg * 178, 9, 3, "#a94b40", 0, ' opacity=".7" transform="rotate(' + (sg * 8) + ' ' + (-330 + i * 17) + ' ' + (sg * 178) + ')"');
    out += '<path d="M-340 ' + sg * 150 + ' L-340 ' + sg * 130 + ' L340 ' + sg * 130 + ' L340 ' + sg * 150 + ' Z" fill="#efb4a6" stroke="' + INK + '" stroke-width="1.4"/>';
  });
  if (pl > 0) { var P = [[-160, -130], [-120, -130 + 70 * pl], [-40, -130 + 110 * pl], [40, -130 + 116 * pl], [120, -130 + 80 * pl], [170, -130]];
    out += shape(P.concat([[170, -150], [-160, -150]]), "#f6f0d8", 2.2) + shape(P.map(function (p) { return [p[0], -130 + (p[1] + 130) * .72]; }).concat([[170, -136], [-160, -136]]), "#f0c84a", 1.6);
    for (i = 0; i < 10; i++) { var cx = -110 + i * 24, cy = -126 + rnd(i) * 50 * pl; out += '<rect x="' + f(cx) + '" y="' + f(cy) + '" width="14" height="5" fill="#fffbe8" stroke="#c7a238" stroke-width=".8" transform="rotate(' + f(rnd(i * 3) * 90 - 45) + ' ' + f(cx) + ' ' + f(cy) + ')"/>'; }
    for (i = 0; i < 18; i++) out += C(-120 + rnd(i * 5) * 240, -128 + rnd(i * 9) * 40 * pl, 3 + rnd(i) * 3, "#f8e38a", 0, ' opacity=".9"');
    out += line(P, "#f7efe0", 6, ' opacity=".9"') + line(P, INK, 2.2); }
  if (cl > 0) { var cg = "", cxx = 40, cyy = -10 + (1 - cl) * 40, R = 30 + 90 * cl;
    for (i = 0; i < 40; i++) { var a1 = rnd(i) * 6.28, a2 = a1 + 1 + rnd(i * 3) * 2; cg += line([[cxx + Math.cos(a1) * R, cyy + Math.sin(a1) * R * .9], [cxx + Math.cos((a1 + a2) / 2) * R * .3, cyy + Math.sin((a1 + a2) / 2) * R * .3], [cxx + Math.cos(a2) * R, cyy + Math.sin(a2) * R * .9]], "#f3e6c8", 1.6, ' opacity=".85"'); }
    for (i = 0; i < 18; i++) cg += rbc(cxx + (rnd(i * 7) - .5) * R * 1.5, cyy + (rnd(i * 9) - .5) * R * 1.4, 15, rnd(i) * 180);
    for (i = 0; i < 24; i++) cg += C(cxx + (rnd(i * 17) - .5) * R * 1.6, cyy + (rnd(i * 19) - .5) * R * 1.5, 4, "#d9b7e0", 0, ' stroke="#8b5a96" stroke-width="1"');
    out += G(null, cg, Math.min(1, cl * 1.5)); }
  if (o.sticky) for (i = 0; i < 16; i++) out += hexa(-320 + i * 42, (i % 2 ? 1 : -1) * 126, 9, "#e9a24a", i);
  return place(x, y, s, out);
}

// ════════ 14. EGYPT (outline from real coordinates: the Mediterranean coast, Sinai, the Red Sea, the 22°N line, the Nile and
// Lake Nasser, Cairo) and the row of five people ══════════════════════════════════════════════════════════════════════════
var EGY = [[25.15, 31.57], [27.25, 31.35], [28.95, 30.83], [29.9, 31.2], [30.4, 31.47], [31.1, 31.6], [31.8, 31.5], [32.3, 31.27], [33.1, 31.15], [33.8, 31.13], [34.22, 31.3], [34.9, 29.5], [34.65, 28.97], [34.52, 28.5], [34.33, 27.9], [34.25, 27.73], [33.6, 28.24], [33.1, 29.0], [32.7, 29.6], [32.55, 29.97], [32.35, 29.6], [32.65, 29.1], [33.08, 28.35], [33.83, 27.25], [33.94, 26.75], [34.28, 26.1], [34.9, 25.07], [35.48, 23.95], [35.8, 23.9], [35.6, 23.2], [36.6, 22.2], [36.9, 22.0], [31.4, 22.0], [25.0, 22.0], [25.0, 29.25], [24.9, 30.2], [25.15, 31.57]];
var NILE = [[31.4, 22.0], [31.9, 22.6], [32.5, 23.3], [32.9, 24.1], [32.9, 24.6], [32.6, 25.4], [32.7, 25.7], [32.9, 26.1], [32.2, 26.2], [31.7, 26.6], [31.4, 27.3], [30.9, 28.1], [30.8, 28.7], [31.1, 29.4], [31.25, 30.05]];
function egypt(x, y, s, o) { o = o || {}; var out = "", k = 60, cl = Math.cos(27 * Math.PI / 180);
  function P(ll) { return [(ll[0] - 30.5) * k * cl, -(ll[1] - 27) * k]; }
  var pts = EGY.map(P);
  out += '<path d="' + poly(pts) + '" fill="#e7cf98"/>' + vol(pts.slice(0, -1), 'pns').replace(CR(pts.slice(0, -1), true), poly(pts)) ;
  out += clipTo(pts, hatchBand([P([25, 23]), P([30, 22.2]), P([36, 22.2])], 30, .6), true);
  out += '<path d="' + poly(pts) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  out += line(NILE.map(P), "#4a86b8", 5) + line([P([31.25, 30.05]), P([30.4, 31.47])], "#4a86b8", 3.5) + line([P([31.25, 30.05]), P([31.8, 31.5])], "#4a86b8", 3.5);
  out += '<path d="' + CR([P([31.25, 30.05]), P([30.3, 31.3]), P([31.0, 31.55]), P([31.85, 31.4])], true) + '" fill="#8fb36a" opacity=".55"/>';
  out += shape([P([31.4, 22.05]), P([31.9, 22.5]), P([32.6, 23.1]), P([32.95, 23.9]), P([32.7, 23.6]), P([32.2, 23.0]), P([31.6, 22.4])], "#4a86b8", 1.2);
  var c = P([31.25, 30.05]); out += C(c[0], c[1], 7, ORANGE, 2) + '<text x="' + f(c[0] + 14) + '" y="' + f(c[1] + 6) + '" style="font:800 20px \'Noto Sans Arabic\';fill:#2a2016">القاهرة</text>';
  return place(x, y, s, out); }
function crowd(x, y, s, hi, o) { o = o || {}; var t = now(), out = "", OUT = ["casual", "office", "woman", "worker", "womanCasual"], i;
  for (i = 0; i < 5; i++) { var px = x + (i - 2) * 112 * s, on = i === hi;
    var P = PERSON.front({ x: px, y: y, s: s * .62, outfit: OUT[i], breath: .5 + .5 * Math.sin(t * 1.6 + i), head: { tilt: on ? -6 : 0 }, face: on ? { brows: "worried", mouth: "frown", tired: true } : { mouth: "smile" },
      arms: on ? [{ rel: [-4, 72], bend: 1, hand: "relaxed" }, { to: [px + 8 * s, y - 120 * s], bend: 1, hand: "flat" }] : undefined });
    if (on) out += E(px, y + 120 * s, 70 * s, 14 * s, ORANGE, 0, ' opacity=".35" filter="url(#pnsoft)"');
    out += G(null, P.svg, on || !o.dim ? 1 : .55); }
  return out; }

// ════════ 15. A WALK AFTER THE MEAL: a man walking (side view, person kit) with his thigh muscle shown, glucose going in ══
function walker(x, y, s, o) { o = o || {}; var t = now(), ph = t * 4.2, out = "";
  var pose = PERSON.walkPose(ph, 1), opt = { x: x, s: s, outfit: "casual", legs: pose.legs, arms: pose.arms, face: { mouth: "smile" } };
  opt.y = PERSON.sideHipY(opt, y); var P = PERSON.side(opt); out += P.svg;
  if (o.muscle) { var h = [opt.x, opt.y], kn = P.joints.knee, mx = (h[0] + kn[0]) / 2, my = (h[1] + kn[1]) / 2, a = Math.atan2(kn[1] - h[1], kn[0] - h[0]) * 57.3, L = Math.hypot(kn[0] - h[0], kn[1] - h[1]);
    var m = '<g transform="translate(' + f(mx) + ' ' + f(my) + ') rotate(' + f(a) + ')">' + E(0, 0, L * .5, 15 * s, "#c8544a", 1.8) + (function () { var g = ""; for (var i = 0; i < 9; i++) g += line([[-L * .46, -12 * s + i * 3 * s], [0, -14 * s + i * 3.4 * s], [L * .46, -12 * s + i * 3 * s]], "#9c3a32", 1, ' opacity=".7"'); return g; })() + E(0, 0, L * .5, 15 * s, "url(#pnv)", 0) + '</g>';
    out += G(null, m, o.muscle);
    for (var i = 0; i < 5; i++) { var u = ((t * .6 + i / 5) % 1); out += hexa(lerp(mx + 90 * s, mx, u), lerp(my - 40 * s + i * 10 * s, my, u), 7 * s, "#fff7d8", u * 4); } }
  return out; }

// ════════ 16. PLATES AND THE NIGHT: a plate of food (rim, foul beans, bread, salad), a crescent moon with craters ═══════
function plate(x, y, s, o) { o = o || {}; var out = E(4, 10, 120, 46, INK, 0, ' opacity=".2" filter="url(#pnsoft)"') + E(0, 0, 120, 46, "#fbfaf5", 2.2) + E(0, -2, 88, 32, "#f0ede4", 1.2) + E(0, -2, 88, 32, "url(#pnin)", 0);
  out += E(-26, -6, 42, 18, "#a5683a", 1.4) + (function () { var g = ""; for (var i = 0; i < 14; i++) g += E(-50 + rnd(i) * 48, -16 + rnd(i * 3) * 18, 5, 3.4, "#7a4524", 0, ' stroke="#4e2a12" stroke-width=".6"'); return g; })() + E(-28, -8, 10, 4, "#e2c44a", 0, ' opacity=".9"');
  out += solid([[20, -24], [70, -30], [86, -14], [70, 2], [24, 4], [12, -10]], "#e4b671", 1.6, 'pnv') + line([[26, -16], [74, -20]], "#b98440", 1, ' opacity=".7"');
  out += C(34, 10, 8, "#d9443a", 1.2) + C(48, 14, 7, "#6aa04a", 1.2) + C(20, 14, 6, "#6aa04a", 1.2);
  return place(x, y, s, out); }
function moon(x, y, s) { var t = now(), out = C(0, 0, 70, "#f6edc8", 0, ' opacity=".3" filter="url(#pnsoft8)"');
  out += '<path d="M0 -60 A60 60 0 1 0 0 60 A46 60 0 1 1 0 -60 Z" fill="#f3e3a3" stroke="' + INK + '" stroke-width="2"/>';
  out += clipD("M0 -60 A60 60 0 1 0 0 60 A46 60 0 1 1 0 -60 Z", C(-30, -20, 8, "#e0cc84", 0) + C(-40, 18, 10, "#e0cc84", 0) + C(-14, 34, 6, "#e0cc84", 0) + '<path d="M0 -60 A60 60 0 1 0 0 60 A46 60 0 1 1 0 -60 Z" fill="url(#pnv)"/>');
  for (var i = 0; i < 5; i++) { var a = rnd(i) * 6.28, r = 90 + rnd(i * 3) * 40; out += C(Math.cos(a) * r, Math.sin(a) * r, 2 + Math.sin(t * 2 + i), "#f3e3a3", 0); }
  return place(x, y, s, out); }
// a man on a sofa for a long sit (the kit's sofa), a paunch over the belt, the phone in his hand
function couch(x, y, s, o) { o = o || {}; var t = now(), out = PERSON.sofaFront(x, y, 320 * s, s);
  var opt = { x: x, y: y - 120 * s, s: s, outfit: "home", legs: "sit", breath: .5 + .5 * Math.sin(t * 1.4), face: { mouth: "neutral", look: [0, .6], eyes: .8 }, head: { nod: .25 },
    arms: [{ to: [x - 16 * s, y - 182 * s], bend: 1, hand: "relaxed" }, { to: [x + 16 * s, y - 184 * s], bend: -1, hand: "relaxed" }] };
  var P = PERSON.front(opt); out += P.svg;
  if (o.belly) { var by = opt.y - 6 * s, bk = o.belly, sc = PERSON.colors.shirt || "#7fa0c8";
    out += solid([[x - 40 * s, by - 18 * s], [x + 40 * s, by - 18 * s], [x + (44 + 10 * bk) * s, by + 4 * s], [x + 34 * s, by + 22 * s], [x - 34 * s, by + 22 * s], [x - (44 + 10 * bk) * s, by + 4 * s]], sc, 1.8, 'pnv') + line([[x - 30 * s, by + 8 * s], [x, by + 13 * s], [x + 30 * s, by + 8 * s]], PERSON.colors.shirtD || '#5a7aa0', 1.6 * s) + line([[x - 36 * s, by - 6 * s], [x - 20 * s, by - 2 * s]], PERSON.colors.shirtD || '#5a7aa0', 1.2 * s); }
  out += '<rect x="' + f(x - 12 * s) + '" y="' + f(y - 200 * s) + '" width="' + f(26 * s) + '" height="' + f(44 * s) + '" rx="' + f(4 * s) + '" fill="#1b1e26" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + f(x - 9 * s) + '" y="' + f(y - 196 * s) + '" width="' + f(20 * s) + '" height="' + f(36 * s) + '" rx="' + f(2 * s) + '" fill="#9fd1f0" opacity=".8"/>';
  return out; }

// ══ EXPORT ══
return { DEFS: DEFS, pancreas: pancreas, organs: organs, man: man, mirror: mirror, hourglass: hourglass, acini: acini, bottle: bottle, islet: islet, cellDoor: cellDoor, insulin: insulin, hexa: hexa, key: key, doorScene: doorScene,
  biscuit: biscuit, clock: clock, insulinChart: insulinChart, pump: pump, bloodVessel: bloodVessel, rbc: rbc, artery: artery, egypt: egypt, crowd: crowd, walker: walker, plate: plate, moon: moon, couch: couch, vessel: vessel,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, E: E, C: C, mix: mix, lobed: lobed, samp: samp,
  C_: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY } };
})();
