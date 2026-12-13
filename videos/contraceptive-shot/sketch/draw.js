/* «حقن منع الحمل» — the episode's own drawings, in the «اسكتش» hand locked after «الولادة» and «مكبس الرموش»: solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side,
   every shape traced from a real picture (refs/SOURCES.md, points in refs/trace/):
     uterus, tubes, ovaries ......... a labelled anatomy diagram of the female reproductive system (front section)
     brain in sagittal section ...... a hypothalamus / pituitary diagram (gyri, corpus callosum, ventricle, thalamus,
                                      hypothalamus, stalk, pituitary, brainstem, cerebellum with its arbor vitae)
     arm and syringe ................ a photo of an injection in the upper arm, a photo of a 5 ml syringe and a vial
     skin / fat / muscle block ...... an intramuscular-injection diagram (epidermis, dermis, fat lobules, muscle)
     split AC, glass with ice ....... photos of a wall-mounted split unit and of a tumbler with ice
     mother and baby ................ a photo of a mother breastfeeding (the person kit draws the mother)
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var CS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8434d";
var MYO = "#eba7a2", MYOD = "#cf827d", MYOL = "#f6cdc8", ENDO = "#c4505a", ENDOD = "#9c3540", ENDOL = "#e07b80",
    TUBE = "#c9545d", TUBED = "#9c3a43", OVARY = "#f2e3da", OVARYD = "#d9c2b4", FOL = "#fbf3ea",
    BRAIN = "#efaaa6", BRAIND = "#cf827f", BRAINL = "#f8cfcb", THAL = "#c98d97", VENT = "#9fbcd0", HYPO = "#3fa58f", PIT = "#6fc2dd",
    STEM = "#f0a24a", STEMD = "#d4801f", CEREB = "#f3c4c0", SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f7d9c5",
    FAT = "#f4d27a", FATD = "#d9ae4a", MUS = "#c7685a", MUSD = "#a44c40", MUSL = "#de8b7c", DERM = "#f2b9a6",
    RBC = "#c8424a", RBCD = "#962a32", HORM = "#e08a3a", ESTR = "#8a63a8", MILKY = "#f7f5ef", OIL = "#f0d98a";
var DEFS = '<defs><pattern id="csh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="csv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="css" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="csin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="csglassx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".12" stop-color="#fff" stop-opacity=".75"/><stop offset=".22" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#9fb2bd" stop-opacity=".15"/><stop offset=".92" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#7d8f99" stop-opacity=".35"/></linearGradient>' +
  '<linearGradient id="csmet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969d"/><stop offset=".3" stop-color="#eef0f1"/><stop offset=".55" stop-color="#b9c0c5"/><stop offset=".8" stop-color="#e3e6e8"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="csmety" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".4" stop-color="#d5dadd"/><stop offset=".6" stop-color="#8f989f"/><stop offset="1" stop-color="#e3e6e8"/></linearGradient>' +
  '<linearGradient id="csbarrel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#eef2f4" stop-opacity=".55"/><stop offset=".7" stop-color="#c9d3d9" stop-opacity=".45"/><stop offset="1" stop-color="#8fa0aa" stop-opacity=".6"/></linearGradient>' +
  '<linearGradient id="csacbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1f2f0"/><stop offset="1" stop-color="#cfd3d2"/></linearGradient>' +
  '<radialGradient id="csskin" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#f8dccb"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d49d7f"/></radialGradient>' +
  '<filter id="cssol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="cssoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="csglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="csblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
var CID = 0;
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + (closed ? " Z" : ""); }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function clipTo(pts, inner) { var id = "csc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "csc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#csh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'csv') + ')" stroke="none"/>' + (id === 'csin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#cssol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function PD(pts) { return "M" + pts.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; }
function solidP(pts, fill, sw, id) { var d = PD(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'csv') + ')"/><path d="' + d + '" fill="#000" filter="url(#cssol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function shapeP(pts, fill, sw) { return '<path d="' + PD(pts) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ellPts(cx, cy, rx, ry, n, wob, seed) { var p = []; n = n || 24; for (var i = 0; i < n; i++) { var a = i / n * 6.2832, w = 1 + (wob || 0) * (rnd(i + (seed || 0)) - .5); p.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); } return p; }
function mirror(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }); }
function scaleAbout(pts, cx, cy, k) { return pts.map(function (p) { return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }); }
// a thick tube along a centre line with a width per point (outline, fill, a light lumen line)
function tubeOutline(c, w) { var L = [], R = []; for (var i = 0; i < c.length; i++) { var a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  L.push([c[i][0] + nx * w[i] / 2, c[i][1] + ny * w[i] / 2]); R.push([c[i][0] - nx * w[i] / 2, c[i][1] - ny * w[i] / 2]); } return L.concat(R.reverse()); }

// ── labels: dot on the part, leader line, the name in a dark chip with a paper halo (as the birth video) ──
function label(px, py, lx, ly, txt, col, size) { var fs = size || 21, w = txt.length * fs * .62 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2;
  return '<path d="M' + f(px) + ' ' + f(py) + ' L' + f(ax) + ' ' + f(ly) + '" stroke="#fbf8f1" stroke-width="5" opacity=".8"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ax) + ' ' + f(ly) + '" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="4.5" fill="' + INK + '" stroke="#fff" stroke-width="1.5"/>' +
    '<rect x="' + f(lx - w / 2 - 3) + '" y="' + f(ly - fs * .9 - 3) + '" width="' + f(w + 6) + '" height="' + f(fs * 1.75 + 6) + '" rx="9" fill="#fbf8f1" opacity=".85"/><rect x="' + f(lx - w / 2) + '" y="' + f(ly - fs * .9) + '" width="' + f(w) + '" height="' + f(fs * 1.75) + '" rx="7" fill="' + (col || INK) + '"/><text x="' + f(lx) + '" y="' + f(ly + fs * .32) + '" text-anchor="middle" style="font:800 ' + fs + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function chip(x, y, txt, col, size) { var fs = size || 22, w = txt.length * fs * .62 + 30; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - fs) + '" width="' + f(w) + '" height="' + f(fs * 1.8) + '" rx="8" fill="' + (col || INK) + '" stroke="#fbf8f1" stroke-width="2"/><text x="' + f(x) + '" y="' + f(y + fs * .3) + '" text-anchor="middle" style="font:800 ' + fs + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function cross(x, y, r, col) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#fbf8f1" stroke-width="' + (r * .5 + 4) + '" stroke-linecap="round"/><path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="' + (col || "#c0392b") + '" stroke-width="' + (r * .5) + '" stroke-linecap="round"/>'; }
function check(x, y, r, col) { var d = 'M' + (x - r) + ' ' + y + ' L' + (x - r * .3) + ' ' + (y + r * .7) + ' L' + (x + r) + ' ' + (y - r * .8); return '<path d="' + d + '" stroke="#fbf8f1" stroke-width="' + (r * .5 + 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || OLIVE) + '" stroke-width="' + (r * .5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function arrow(pts, col, w, dash) { var n = pts.length, a = pts[n - 2], b = pts[n - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (w || 4) * 3.2;
  return line(pts, col, w || 4, dash ? ' stroke-dasharray="' + dash + '"' : '') + '<path d="M' + f(b[0] + Math.cos(ang) * h * .6) + ' ' + f(b[1] + Math.sin(ang) * h * .6) + ' L' + f(b[0] + Math.cos(ang + 2.5) * h) + ' ' + f(b[1] + Math.sin(ang + 2.5) * h) + ' L' + f(b[0] + Math.cos(ang - 2.5) * h) + ' ' + f(b[1] + Math.sin(ang - 2.5) * h) + ' Z" fill="' + col + '"/>'; }
function drop(x, y, r, col) { var p = [[x, y - r * 1.9], [x + r * .75, y - r * .3], [x + r, y + r * .35], [x, y + r], [x - r, y + r * .35], [x - r * .75, y - r * .3]];
  return solid(p, col || RED, 1.6) + '<ellipse cx="' + f(x - r * .35) + '" cy="' + f(y - r * .1) + '" rx="' + f(r * .18) + '" ry="' + f(r * .35) + '" fill="#fff" opacity=".6"/>'; }

// ── the egg (oocyte): zona pellucida, corona radiata cells, nucleus ──
function egg(x, y, r) { var out = "", i;
  for (i = 0; i < 22; i++) { var a = i / 22 * 6.283, rr = r * 1.32; out += '<circle cx="' + f(x + Math.cos(a) * rr) + '" cy="' + f(y + Math.sin(a) * rr) + '" r="' + f(r * .2) + '" fill="#f6e2a8" stroke="' + INK + '" stroke-width=".9"/>'; }
  out += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.08) + '" fill="#fdf6e3" stroke="' + INK + '" stroke-width="1.4"/>' + solid(ellPts(x, y, r * .86, r * .86, 20), "#f3d08a", 1.2, 'css');
  out += '<circle cx="' + f(x + r * .2) + '" cy="' + f(y - r * .1) + '" r="' + f(r * .26) + '" fill="#b57a3c" stroke="' + INK + '" stroke-width="1"/>';
  return out; }
// ── a sperm: oval head with acrosome cap, midpiece, a long waving tail ──
function sperm(x, y, ang, s, ph) { var out = "", pts = []; for (var i = 0; i <= 14; i++) { var u = i / 14; pts.push([-10 - u * 62, Math.sin(u * 7 + (ph || 0)) * 6 * u]); }
  out += line(pts, INK, 2.2) + line([[-8, 0], [-16, 0]], INK, 3.4);
  out += '<ellipse cx="0" cy="0" rx="9" ry="6" fill="#f4f1e8" stroke="' + INK + '" stroke-width="1.5"/><path d="M2 -5.5 A8 6 0 0 1 2 5.5" fill="#cfe0ea" stroke="none"/>';
  return place(x, y, s || 1, out, ang); }
// ── a steroid molecule: three hexagons and a pentagon (progestin orange, estrogen purple) ──
function steroid(x, y, s, col, rot) { var out = "", r = 9, h = r * Math.sqrt(3) / 2;
  function hex(cx, cy) { var p = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + Math.PI / 6; p.push(f(cx + Math.cos(a) * r) + " " + f(cy + Math.sin(a) * r)); } return '<path d="M' + p.join(" L") + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>'; }
  out += hex(-2 * h, 0) + hex(0, 0) + hex(h, -r * 1.5);
  var p5 = []; for (var i = 0; i < 5; i++) { var a = i * 2 * Math.PI / 5 - Math.PI / 10; p5.push(f(h * 2.75 + Math.cos(a) * r * .9) + " " + f(-r * 1.5 + Math.sin(a) * r * .9)); }
  out += '<path d="M' + p5.join(" L") + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><circle cx="' + f(h * 3.5) + '" cy="' + f(-r * 2.6) + '" r="2.6" fill="' + INK + '"/><circle cx="' + f(-3 * h) + '" cy="' + f(r * .9) + '" r="2.6" fill="#c0392b"/>';
  return place(x, y, s || 1, '<g opacity=".95">' + out + '</g>', rot || 0); }

// ═══ the uterus, tubes and ovaries, front section (traced from the anatomy diagram, centred on the uterine cavity) ═══
//   o.lining: endometrium thickness 0.25 (thin) .. 1 (normal) · o.mucus 0..1 (thick plug in the cervical canal) · o.sperm
//   o.egg 0..1: an egg leaves the right ovary and travels the tube · o.ovaryRing: highlight the ovaries · o.sleep: no follicle growing
//   o.pool: a (false) pool of old blood inside, for the myth · local units: x ±250, y -140 .. 215
var UT = [[-84, -65], [-40, -77], [0, -75], [40, -77], [84, -65], [83, -20], [80, 40], [64, 82], [52, 104], [51, 140], [47, 212], [-47, 212], [-51, 140], [-52, 104], [-64, 82], [-80, 40], [-83, -20]];
var TUBEC = [[-80, -63], [-100, -80], [-121, -108], [-156, -118], [-191, -125], [-222, -114], [-243, -90], [-247, -52], [-237, -8], [-228, 8]], TUBEW = [10, 11, 12, 14, 17, 20, 22, 22, 21, 18];
function uterus(o) { o = o || {}; var t = now(), out = "", i, k = o.lining == null ? 1 : o.lining;
  // ligaments behind (pale bands from the ovaries to the uterus)
  [1, -1].forEach(function (sd) { out += line([[sd * 172, -2], [sd * 128, -6], [sd * 84, -14]], INK, 15) + line([[sd * 172, -2], [sd * 128, -6], [sd * 84, -14]], "#efe2d6", 11) + line([[sd * 170, -6], [sd * 90, -18]], "#fff", 2, ' opacity=".6"'); });
  // the tubes: isthmus thin by the uterus, ampulla wide, the fimbriae fanning over the ovary
  [1, -1].forEach(function (sd) { var c = sd > 0 ? TUBEC : mirror(TUBEC), O = tubeOutline(c, TUBEW);
    out += solid(O, TUBE, 2, 'css') + line(c.slice(1), TUBED, 3.2, ' opacity=".7"') + line(c.slice(2, 8).map(function (p) { return [p[0] + sd * -2, p[1] - 4]; }), ENDOL, 1.6, ' opacity=".8"') + hatchBand(c.slice(3, 9).map(function (p) { return [p[0] - sd * 6, p[1] + 5]; }), 6, .5);
    var e = c[c.length - 1]; for (i = 0; i < 6; i++) { var a = (100 + i * 20) * Math.PI / 180, L = 16 + rnd(i * 3 + (sd > 0 ? 0 : 9)) * 9, sw = Math.sin(t * 1.4 + i) * 2;
      out += line([[e[0], e[1]], [e[0] + sd * Math.cos(a) * L * .6 + sw, e[1] + Math.sin(a) * L * .55], [e[0] + sd * Math.cos(a) * L + sw, e[1] + Math.sin(a) * L]], INK, 6.4) + line([[e[0], e[1]], [e[0] + sd * Math.cos(a) * L * .6 + sw, e[1] + Math.sin(a) * L * .55], [e[0] + sd * Math.cos(a) * L + sw, e[1] + Math.sin(a) * L]], TUBE, 3.8); } });
  // the ovaries: an almond with a lumpy surface, follicles at different stages, a scar (corpus albicans)
  [1, -1].forEach(function (sd) { var cx = sd * 178, cy = 2, P = ellPts(cx, cy, 36, 27, 30, .12, sd > 0 ? 3 : 7);
    if (o.ovaryRing) out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="58" ry="48" fill="' + ORANGE + '" opacity="' + f(.18 + .1 * Math.sin(t * 3)) + '" filter="url(#csglow)"/>';
    out += solid(P, OVARY, 2.2, 'csv');
    var fol = [[-14, -8, 6], [6, 10, 5], [16, -10, 4], [-4, 12, 3.5], [-20, 8, 3]]; fol.forEach(function (q, j) { out += '<circle cx="' + f(cx + q[0] * sd) + '" cy="' + f(cy + q[1]) + '" r="' + q[2] + '" fill="' + FOL + '" stroke="' + OVARYD + '" stroke-width="1.4"/>'; });
    if (!o.sleep && sd > 0) { out += '<circle cx="' + f(cx + 6) + '" cy="' + f(cy - 4) + '" r="12" fill="#fff8e8" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(cx + 10) + '" cy="' + f(cy - 7) + '" r="4" fill="#f3d08a" stroke="' + INK + '" stroke-width="1"/>'; }
    out += '<path d="M' + f(cx - 12 * sd) + ' ' + f(cy + 16) + ' q6 -4 12 0" stroke="' + OVARYD + '" stroke-width="2" fill="none"/>' + hatchBand([[cx + 26 * sd, cy - 12], [cx + 30 * sd, cy + 8], [cx + 12 * sd, cy + 24]], 7, .45);
  });
  // the uterus: muscle wall (myometrium) with its fibres, then the lining (endometrium) round the cavity
  out += solid(UT, MYO, 2.6, 'csv');
  var fib = ""; for (i = 0; i < 9; i++) { var yy = -60 + i * 16; fib += line([[-82, yy + 6], [-40, yy - 4], [0, yy + 2], [40, yy - 4], [82, yy + 6]], MYOD, 1.4, ' opacity=".45"'); }
  out += clipTo(UT, fib + '<path d="M-60 -60 Q-70 30 -40 100" stroke="#fff" stroke-width="6" fill="none" opacity=".35"/>');
  var CAV = [[-58, -44], [-30, -50], [0, -48], [30, -50], [58, -44], [36, -6], [12, 40], [5, 58], [-5, 58], [-12, 40], [-36, -6]];
  var LIN = scaleAbout(CAV, 0, -12, 1 + .32 * k).map(function (p) { return [p[0], p[1] + (p[1] > 30 ? 6 * k : 0)]; });
  out += solid(LIN, ENDO, 1.8, 'css');
  // the lining's glands and spiral arteries (shown when thick)
  var gl = ""; for (i = 0; i < 14; i++) { var gx = -58 + i * 9, gy = -46 + Math.abs(gx) * .02; gl += line([[gx, gy - 6 * k], [gx + 2, gy + 4], [gx - 1, gy + 12 * k]], ENDOD, 1.3, ' opacity="' + f(.3 + .5 * k) + '"'); }
  out += clipTo(LIN, gl);
  out += shape(CAV, "#f4b8b6", 1.6) + vol(CAV, 'csin');
  if (o.pool) out += solid([[-26, -20], [0, -26], [26, -20], [14, 8], [0, 20], [-14, 8]], "#7a1f28", 1.6);
  // the cervical canal with its folds (plicae palmatae), then the vagina with its rugae
  var can = [[0, 58]]; for (i = 1; i <= 9; i++) can.push([(i % 2 ? 5 : -5), 58 + i * 10]); out += line(can, ENDOD, 7) + line(can, "#f4b8b6", 3);
  if (o.mucus) { var mu = ""; for (i = 0; i < 16; i++) { var mx = -8 + rnd(i) * 16, my = 64 + rnd(i + 30) * 86; mu += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="' + f(4 + rnd(i + 9) * 4) + '" fill="#e8f1f5" stroke="' + BLUE + '" stroke-width="1" opacity="' + f(o.mucus) + '"/>'; }
    for (i = 0; i < 10; i++) mu += line([[-9, 66 + i * 9], [9, 70 + i * 9 + (i % 2 ? 4 : -4)]], BLUE, 1, ' opacity="' + f(.6 * o.mucus) + '"');
    out += solid([[-13, 60], [13, 60], [14, 150], [-14, 150]], "#dcebf2", 1.4, 'css').replace(/fill="#dcebf2"/, 'fill="#dcebf2" opacity="' + f(o.mucus) + '"') + mu; }
  out += shape([[-34, 150], [34, 150], [30, 212], [-30, 212]], "#f0a3a3", 1.4); var rg = ""; for (i = 0; i < 6; i++) rg += line([[-28, 158 + i * 9], [0, 162 + i * 9], [28, 158 + i * 9]], ENDOD, 1.5, ' opacity=".5"'); out += rg;
  out += hatchBand([[70, -40], [72, 30], [52, 92]], 10, .45);
  if (o.sperm) { for (i = 0; i < 5; i++) out += sperm(-12 + i * 6, 198 - i * 3 - (o.mucus ? 0 : i * 26), -90 + (i - 2) * 9, .5, t * 9 + i); }
  if (o.egg) { var tt = clamp(o.egg), c = TUBEC.slice().reverse(), n = c.length - 1, u = tt * n, j = Math.min(n - 1, Math.floor(u)), kk = u - j, ex = lerp(c[j][0], c[j + 1][0], kk), ey = lerp(c[j][1], c[j + 1][1], kk);
    if (tt < .05) { ex = 190; ey = -6; } out += egg(ex, ey, 7); }
  return out; }
function uterusAt(x, y, s, o) { return place(x, y, s, uterus(o)); }

// ═══ the brain in sagittal section (traced from the hypothalamus/pituitary diagram); local = image − (300, 250) ═══
//   o.hl: glow on the hypothalamus and pituitary · o.signal 0..1: the hormone signal leaves the pituitary · o.stop: the signal is shut off
var CEREBRUM = [[187, 20], [162, 32], [137, 45], [113, 62], [92, 85], [79, 110], [72, 139], [74, 169], [84, 196], [100, 220], [121, 242], [150, 258], [172, 288], [200, 320], [235, 350], [270, 366], [300, 372], [320, 340], [372, 345], [420, 330], [480, 322], [552, 316], [559, 279], [559, 217], [552, 165], [537, 134], [520, 110], [500, 87], [478, 67], [454, 50], [428, 36], [401, 25], [374, 19], [343, 17], [312, 17], [280, 17], [249, 18], [218, 19]].map(function (p) { return [p[0] - 300, p[1] - 250]; });
var CBLM = [[372, 345], [420, 333], [480, 327], [540, 330], [557, 347], [546, 377], [516, 397], [462, 405], [420, 399], [386, 381], [366, 362]].map(function (p) { return [p[0] - 300, p[1] - 250]; });
var STEMP = [[318, 236], [346, 236], [358, 270], [362, 310], [358, 345], [352, 378], [348, 420], [347, 500], [346, 585], [327, 598], [307, 585], [306, 500], [304, 420], [292, 380], [283, 355], [285, 330], [298, 300], [306, 266]].map(function (p) { return [p[0] - 300, p[1] - 250]; });
var THALP = [[235, 192], [262, 170], [312, 160], [370, 176], [402, 206], [396, 250], [372, 290], [350, 300], [330, 252], [285, 238], [248, 232]].map(function (p) { return [p[0] - 300, p[1] - 250]; });
var CCO = [[193, 190], [204, 140], [240, 112], [300, 101], [372, 107], [424, 133], [444, 172], [436, 204], [414, 214]].map(function (p) { return [p[0] - 300, p[1] - 250]; });
function brain(o) { o = o || {}; var t = now(), out = "", i;
  out += solid(CEREBRUM, BRAIN, 2.6, 'csv');
  // gyri and sulci: curving folds packed inside the cortex (seeded, so every frame is the same)
  var gy = "", E = CEREBRUM, ne = E.length; for (i = 0; i < ne; i++) { var p = E[i], q = E[(i + 1) % ne], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    if (my > 80 && mx > 60) continue; var dx = 20 - mx, dy = -90 - my, dd = Math.hypot(dx, dy) || 1, Ls = 26 + rnd(i * 3) * 26, w = (rnd(i * 7) - .5) * 14;
    var S = [[mx, my], [mx + dx / dd * Ls * .5 - dy / dd * w, my + dy / dd * Ls * .5 + dx / dd * w], [mx + dx / dd * Ls, my + dy / dd * Ls]];
    gy += line(S, BRAIND, 3.4) + line(S.map(function (r) { return [r[0] + 3, r[1] - 3]; }), BRAINL, 2, ' opacity=".8"'); }
  for (i = 0; i < 18; i++) { var a = rnd(i * 5) * 6.283, cx = -120 + rnd(i * 7 + 1) * 250, cy = -220 + rnd(i * 11 + 2) * 200, L = 22 + rnd(i * 3) * 30, b = (rnd(i * 13) - .5) * 30;
    var P = [[cx - Math.cos(a) * L, cy - Math.sin(a) * L], [cx + b * Math.sin(a), cy - b * Math.cos(a)], [cx + Math.cos(a) * L, cy + Math.sin(a) * L]];
    gy += line(P, BRAIND, 3.2) + line(P.map(function (p) { return [p[0] - 2, p[1] - 3]; }), BRAINL, 2.2, ' opacity=".8"'); }
  out += clipTo(CEREBRUM, gy + '<ellipse cx="0" cy="-60" rx="150" ry="95" fill="' + BRAIN + '"/>');
  // the inner part (white matter around the deep structures), then the deep structures
  out += solid([[-112, -80], [-70, -140], [0, -158], [80, -150], [140, -100], [150, -30], [110, 40], [60, 70], [0, 40], [-60, 10], [-105, -20]], "#f4bdb8", 1.4, 'css');
  out += solid(THALP, THAL, 1.8, 'css');
  var CCI = scaleAbout(CCO, 10, -80, .82).reverse(); out += solid(CCO.concat(CCI), "#f9d8d3", 1.8, 'css');
  out += solid(ellPts(10, -68, 58, 27, 24), VENT, 1.8, 'css') + '<ellipse cx="-4" cy="-78" rx="20" ry="7" fill="#fff" opacity=".45"/>';
  out += solid(STEMP, STEM, 2, 'csv') + line([[0, 60], [-4, 110], [4, 170], [10, 280]], STEMD, 2, ' opacity=".6"') + hatchBand([[52, 30], [55, 110], [48, 200]], 9, .4);
  out += solid(CBLM, CEREB, 2.2, 'csv');
  var arb = ""; for (i = 0; i < 7; i++) { var a = -2.4 + i * .5; arb += line([[96, 120], [96 + Math.cos(a) * 30, 120 + Math.sin(a) * 26], [96 + Math.cos(a) * 62, 120 + Math.sin(a) * 50]], "#fff", 5) + line([[96 + Math.cos(a) * 30, 120 + Math.sin(a) * 26], [96 + Math.cos(a + .25) * 50, 120 + Math.sin(a + .25) * 42]], "#fff", 3); }
  var fol = ""; for (i = 0; i < 9; i++) fol += line([[80, 82 + i * 7], [160, 80 + i * 8], [250, 96 + i * 7]], "#d99894", 1.4, ' opacity=".7"');
  out += clipTo(CBLM, fol + arb);
  // hypothalamus, the stalk and the pituitary under it
  var HY = [[-50, -18], [-38, -28], [-18, -28], [-10, -14], [-18, 2], [-38, 6]];
  if (o.hl) out += '<circle cx="-45" cy="20" r="' + f(46 + 4 * Math.sin(t * 4)) + '" fill="' + ORANGE + '" opacity=".28" filter="url(#csglow)"/>';
  out += solid(HY, HYPO, 1.8, 'css') + line([[-36, 2], [-50, 30], [-56, 42]], INK, 8.4) + line([[-36, 2], [-50, 30], [-56, 42]], PIT, 5.6);
  out += solid(ellPts(-62, 50, 15, 11, 18), PIT, 2, 'csv') + '<ellipse cx="-66" cy="46" rx="5" ry="3" fill="#fff" opacity=".7"/>';
  if (o.signal) { var k = clamp(o.signal); for (i = 0; i < 6; i++) { var u = ((t * .6 + i / 6) % 1) * k, yy = 62 + u * 200; out += '<circle cx="' + f(-62 + Math.sin(u * 9) * 6) + '" cy="' + f(yy) + '" r="5" fill="' + (o.stop ? "#b9b2a3" : PIT) + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(o.stop ? .5 : 1) + '"/>'; } }
  return out; }

// ═══ the syringe (traced from a 5 ml syringe photo): needle tip at (0, 0) pointing right; o.liquid colour, o.fill 0..1, o.push 0..1 ═══
function syringe(o) { o = o || {}; var out = "", i, push = o.push || 0, L = 210, plX = -40 - L + L * (1 - (o.fill == null ? .7 : o.fill)) + push * 60;
  out += line([[-60, 0], [0, 0]], "#9aa3a9", 3.4) + line([[-60, -1], [-2, -1]], "#fff", 1, ' opacity=".8"');   // the needle
  out += solid([[-96, -10], [-62, -8], [-56, -5], [-56, 5], [-62, 8], [-96, 10]], o.hub || "#c48bc4", 1.8, 'css');   // the hub
  out += solid([[-110, -13], [-96, -13], [-96, 13], [-110, 13]], "#eef2f4", 1.6, 'css');
  // the barrel: clear plastic with the liquid, graduations and numbers, the black rubber stopper
  var BX0 = -40 - L - 70, BX1 = -110;
  out += '<rect x="' + (BX0) + '" y="-22" width="' + (BX1 - BX0) + '" height="44" rx="4" fill="#f2f5f7" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="' + f(plX + 14) + '" y="-20" width="' + f(BX1 - plX - 14) + '" height="40" fill="' + (o.liquid || MILKY) + '" opacity=".92"/>';
  if (o.liquid === MILKY || !o.liquid) out += '<rect x="' + f(plX + 14) + '" y="8" width="' + f(BX1 - plX - 14) + '" height="12" fill="#e4e0d4" opacity=".7"/>';
  out += '<rect x="' + f(plX) + '" y="-21" width="16" height="42" rx="3" fill="#2b2b2e" stroke="' + INK + '" stroke-width="1.4"/><rect x="' + f(plX + 4) + '" y="-21" width="2.5" height="42" fill="#5a5a60"/>';
  for (i = 0; i <= 20; i++) { var gx = BX1 - 10 - i * 9; if (gx < BX0 + 8) break; out += line([[gx, -22], [gx, i % 5 ? -15 : -10]], INK, 1.3); if (i % 5 === 0 && i) out += '<text x="' + gx + '" y="-1" text-anchor="middle" transform="rotate(90 ' + gx + ' -4)" style="font:700 9px \'Noto Sans\';fill:#2a2016">' + (i / 5) + '</text>'; }
  out += '<rect x="' + (BX0) + '" y="-22" width="' + (BX1 - BX0) + '" height="44" rx="4" fill="url(#csbarrel)"/><rect x="' + (BX0 + 6) + '" y="-17" width="' + (BX1 - BX0 - 14) + '" height="4" rx="2" fill="#fff" opacity=".8"/>';
  out += '<rect x="' + (BX0 - 6) + '" y="-34" width="10" height="68" rx="3" fill="#eef2f4" stroke="' + INK + '" stroke-width="1.8"/>';   // the finger flange
  // the plunger rod (cross section ribs) and its thumb press
  out += '<rect x="' + f(plX - 120) + '" y="-9" width="' + f(BX0 - plX + 120 + (plX - BX0)) + '" height="18" fill="#e9edf0" stroke="' + INK + '" stroke-width="1.6"/>' + line([[plX - 118, 0], [plX, 0]], "#b9c3ca", 3);
  out += '<rect x="' + f(plX - 130) + '" y="-26" width="10" height="52" rx="3" fill="#eef2f4" stroke="' + INK + '" stroke-width="1.8"/>';
  return out; }
function syringeAt(x, y, s, rot, o) { return place(x, y, s, syringe(o), rot); }

// ═══ the vial (traced from a vial photo): flip cap, aluminium crimp, neck, shoulders, body, label; o.liquid, o.settled 0..1 ═══
function vial(o) { o = o || {}; var out = "", liq = o.liquid || MILKY;
  out += '<ellipse cx="0" cy="190" rx="78" ry="12" fill="#2a2016" opacity=".16" filter="url(#cssoft)"/>';
  var BODY = [[-58, 0], [-50, -30], [-26, -52], [-26, -76], [26, -76], [26, -52], [50, -30], [58, 0], [58, 178], [52, 188], [-52, 188], [-58, 178]];
  out += shape(BODY, "#d9e6ec", 2.4);
  var LQ = [[-56, 10], [56, 10], [56, 178], [50, 186], [-50, 186], [-56, 178]]; out += shapeP(LQ, liq, 0) + line([[-56, 10], [56, 10]], "#b8b2a2", 2.4);
  if (o.settled) out += shape([[-56, 186 - 70 * o.settled], [56, 186 - 70 * o.settled], [56, 178], [50, 186], [-50, 186], [-56, 178]], "#e3ded0", 0) + line([[-56, 186 - 70 * o.settled], [56, 186 - 70 * o.settled]], "#cfc8b6", 2);
  out += '<path d="' + CR(LQ, true) + '" fill="url(#csin)"/>' + line([[-56, 10], [56, 10]], INK, 1.4, ' opacity=".5"');
  out += '<rect x="-58" y="70" width="116" height="78" fill="#fbfaf6" stroke="' + INK + '" stroke-width="1.6"/>' + '<rect x="-58" y="70" width="116" height="16" fill="' + (o.band || ORANGE) + '"/>';
  if (o.text) out += '<text x="0" y="122" text-anchor="middle" style="font:800 22px \'Noto Sans Arabic\';fill:#2a2016">' + o.text + '</text>';
  out += '<path d="' + CR(BODY, true) + '" fill="url(#csglassx)"/>' + line([[-44, -24], [-46, 60]], "#fff", 5, ' opacity=".85"') + line([[44, 0], [46, 170]], "#fff", 2, ' opacity=".6"');
  out += '<rect x="-31" y="-104" width="62" height="30" rx="4" fill="url(#csmet)" stroke="' + INK + '" stroke-width="2"/>' + line([[-31, -86], [31, -86]], "#7f888f", 1.4);
  out += '<rect x="-34" y="-122" width="68" height="20" rx="5" fill="' + (o.cap || "#e0a33a") + '" stroke="' + INK + '" stroke-width="2"/><rect x="-28" y="-119" width="40" height="5" rx="2" fill="#fff" opacity=".5"/>';
  return out; }
function vialAt(x, y, s, o) { return place(x, y, s, vial(o)); }

// ═══ the woman's bare upper arm getting the shot, traced from a photo of a deltoid injection (img/arm-inject2.jpg,
//   local = (image − (382, 185)) × 2.4 + (−28, −60)): a coloured short-sleeve t-shirt, the bare arm below its hem, the shot
//   going into the side of the shoulder muscle at IP. o.depot: a small bleb under the skin · o.ins 0..1 the needle in
var ARM = [[12, -186], [56, -212], [112, -204], [124, -120], [126, -24], [118, 80], [102, 176], [84, 262], [64, 362], [48, 460], [42, 520], [-98, 520], [-90, 460], [-76, 330], [-62, 222], [-50, 122], [-43, 62], [-46, 0], [-43, -60], [-34, -106], [-14, -150]];
var IP = [-43, -60], SHIRT = "#3f9a9a", SHIRTD = "#2a7474", SHIRTL = "#7cc4c0";
function armShot(o) { o = o || {}; var t = now(), out = "", b = Math.sin(t * 1.7) * 1.2, i;
  // the torso in the t-shirt, behind the arm: shoulder line rising to the neck, the crew neck's ribbed band, a fold from the armpit
  var TOR = [[30, -214], [130, -240], [230, -262], [300, -300], [330, -250], [350, -120], [350, 120], [330, 340], [300, 560], [0, 560], [40, 400], [80, 280], [104, 150], [118, 40], [126, -100]];
  out += '<g transform="translate(0 ' + f(b) + ')">' + solid(TOR, SHIRT, 2.4, 'csv');
  out += '<path d="' + CR([[230, -262], [262, -226], [300, -214], [340, -226]], false) + '" stroke="' + INK + '" stroke-width="14" fill="none" stroke-linecap="round"/><path d="' + CR([[230, -262], [262, -226], [300, -214], [340, -226]], false) + '" stroke="' + SHIRTL + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  for (i = 0; i < 9; i++) { var cu = i / 8, cx = 232 + cu * 106, cy = -258 + Math.sin(cu * 3.14) * 40 + cu * 30; out += line([[cx - 1, cy - 4], [cx + 1, cy + 4]], SHIRTD, 1.2); }
  out += line([[128, 70], [190, 20], [250, -30]], SHIRTD, 2.6, ' opacity=".8"') + line([[124, 130], [200, 110], [280, 60]], SHIRTD, 2.2, ' opacity=".6"') + line([[140, -200], [200, -150], [250, -150]], SHIRTD, 2, ' opacity=".5"');
  out += '<path d="' + CR([[118, -180], [124, 0], [100, 220], [60, 420]], false) + '" stroke="#12302f" stroke-width="26" fill="none" opacity=".25" filter="url(#cssoft)"/>';
  // her long dark hair falling over the back of the shoulder, strands catching the light, swaying a little
  var hs = Math.sin(t * 1.3) * 4, HR = [[150, -420], [250, -420], [262, -300], [256, -170], [240, -40], [238 + hs, 30], [216 + hs, 66], [190 + hs, 60], [176, 0], [160, -150], [146, -280]];
  out += '<path d="' + CR(HR, true) + '" transform="translate(8 10)" fill="#12302f" opacity=".3" filter="url(#cssoft)"/>' + solid(HR, "#4a2e22", 2.4, 'css');
  for (i = 0; i < 7; i++) out += line([[160 + i * 13, -400], [168 + i * 12, -250], [176 + i * 9 + hs * .5, -100], [192 + i * 5 + hs, 30 - Math.abs(i - 3) * 8]], i % 2 ? "#6e4632" : "#2e1a12", 1.8, ' opacity=".8"');
  out += line([[176, -380], [186, -240], [196, -120]], "#a7745a", 3, ' opacity=".55"') + '</g>';
  // the bare arm: warm skin, shaded on the side away from the light, the deltoid's round cap and its V, the biceps, the triceps edge
  out += '<path d="' + CR(ARM, true) + '" transform="translate(10 12)" fill="#2a2016" opacity=".14" filter="url(#cssoft)"/>';
  out += solid(ARM, SKIN, 2.6, 'csv');
  out += clipTo(ARM, '<path d="' + CR([[-60, -200], [-70, 100], [-100, 520]], false) + '" stroke="' + SKINL + '" stroke-width="60" fill="none" opacity=".7" filter="url(#cssoft)"/><path d="' + CR([[124, -200], [118, 0], [96, 220], [56, 420], [30, 520]], false) + '" stroke="#b77a5c" stroke-width="44" fill="none" opacity=".35" filter="url(#cssoft)"/>' +
    '<path d="' + CR([[-30, -120], [-40, 40], [-62, 240], [-80, 480]], false) + '" stroke="#fff" stroke-width="18" fill="none" opacity=".22" filter="url(#cssoft)"/>' +
    '<ellipse cx="18" cy="-60" rx="52" ry="78" fill="#fff" opacity=".16" filter="url(#cssoft)"/>');
  out += line([[-44, 40], [-14, 70], [26, 88]], SKIND, 2.2, ' opacity=".7"') + line([[104, -30], [70, 30], [26, 88]], SKIND, 2, ' opacity=".5"');
  out += line([[90, 150], [64, 250], [40, 350]], SKIND, 2, ' opacity=".45"') + line([[-58, 180], [-72, 280]], SKIND, 1.8, ' opacity=".35"');
  for (i = 0; i < 10; i++) out += '<circle cx="' + f(-30 + rnd(i) * 110) + '" cy="' + f(120 + rnd(i + 9) * 240) + '" r="1.1" fill="' + SKIND + '" opacity=".5"/>';
  // the alcohol swab's cool sheen, the bleb of the medicine, the entry point (a dimple and a bead of red once the needle is in)
  out += '<ellipse cx="' + f(IP[0] + 26) + '" cy="-60" rx="30" ry="22" fill="#fff" opacity=".14"/>';
  if (o.depot) out += '<ellipse cx="' + f(IP[0] + 30) + '" cy="-58" rx="' + f(12 + 8 * o.depot) + '" ry="' + f(9 + 5 * o.depot) + '" fill="#fff" opacity=".5" filter="url(#cssoft)"/>';
  if (o.ins) out += '<path d="M' + f(IP[0] + 2) + ' ' + f(IP[1] - 9) + ' Q' + f(IP[0] + 10) + ' ' + f(IP[1]) + ' ' + f(IP[0] + 2) + ' ' + f(IP[1] + 9) + '" stroke="#b77a5c" stroke-width="2.4" fill="none" opacity="' + f(.8 * o.ins) + '"/>';
  else out += '<circle cx="' + f(IP[0] + 4) + '" cy="' + IP[1] + '" r="2.6" fill="#c9806a"/>';
  // the short sleeve: it covers the shoulder cap and stops above the muscle; a turned hem with its stitching, a little
  // darkness inside the opening, and its soft shadow on the skin
  out += '<g transform="translate(0 ' + f(b * .6) + ')">';
  out += '<path d="' + CR([[-24, -116], [30, -96], [90, -84], [130, -80]], false) + '" stroke="#7a4a36" stroke-width="16" fill="none" opacity=".3" filter="url(#cssoft)"/>';
  var SL = [[150, -238], [90, -232], [40, -222], [4, -200], [-22, -168], [-38, -132], [-42, -112], [-10, -104], [30, -96], [80, -88], [132, -82], [140, -140]];
  out += solid(SL, SHIRT, 2.6, 'csv');
  out += '<path d="M-42 -112 Q-36 -104 -22 -103 L-18 -110 Z" fill="#12302f" opacity=".7"/>';
  out += line([[-39, -128], [0, -120], [40, -112], [90, -104], [134, -98]], SHIRTD, 2.4) + line([[-28, -122], [40, -106], [134, -92]], "#fff", 1.4, ' opacity=".25"');
  for (i = 0; i < 12; i++) { var su = i / 11, sx = -24 + su * 152, sy = -124 + su * 28 - Math.sin(su * 3.14) * 4; out += line([[sx, sy], [sx + 7, sy + 1.5]], SHIRTL, 1.4); }
  out += line([[20, -200], [40, -160], [52, -128]], SHIRTD, 2, ' opacity=".6"') + line([[90, -220], [96, -170], [92, -130]], SHIRTD, 1.8, ' opacity=".5"') + line([[-6, -176], [10, -150]], SHIRTL, 3, ' opacity=".5"');
  out += '</g>';
  return out; }
// draws inner (panel coordinates) only outside the arm placed at (X, Y, s): the needle vanishes into the skin
var OAN = 0;
function outsideArm(X, Y, s, inner) { var id = "csoa" + (++OAN), pts = ARM.map(function (p) { return [X + p[0] * s, Y + p[1] * s]; });
  return '<clipPath id="' + id + '"><path clip-rule="evenodd" d="M-3000 -3000 H4000 V4000 H-3000 Z ' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }

// ═══ the skin–fat–muscle block (traced from the intramuscular-injection diagram): o.needle, o.depot 0..1, o.release 0..1 ═══
//   local: x −230..230, y −150..170; epidermis on top, the dermis, fat lobules, the muscle with fascicles and a capillary
function muscleBlock(o) { o = o || {}; var t = now(), out = "", i, W = 230;
  var top = -150, ep = -140, de = -112, fa = -60, mu = 170;
  // front face of the block
  out += shapeP([[-W, top], [W, top], [W, ep], [-W, ep]], "#e6a28f", 2) + shapeP([[-W, ep], [W, ep], [W, de], [-W, de]], DERM, 1.6);
  for (i = 0; i < 14; i++) out += line([[-W + 10 + i * 33, ep + 4], [-W + 22 + i * 33, ep + 12], [-W + 14 + i * 33, de - 6]], "#d98f80", 1.4, ' opacity=".6"');
  var fat = shapeP([[-W, de], [W, de], [W, fa], [-W, fa]], FAT, 1.6); for (i = 0; i < 18; i++) { var fx = -W + 14 + (i % 9) * 52 + (Math.floor(i / 9) % 2) * 24, fy = de + 14 + Math.floor(i / 9) * 24; fat += solid(ellPts(fx, fy, 24, 12, 16, .2, i), "#f7dd93", 1.2, 'css'); }
  out += clipD(PD([[-W, de], [W, de], [W, fa], [-W, fa]]), fat) + shapeP([[-W, de], [W, de], [W, fa], [-W, fa]], "none", 1.6) + shapeP([[-W, fa], [W, fa], [W, mu], [-W, mu]], MUS, 2);
  // muscle fascicles: long bundles with striations and their sheaths
  var mf = ""; for (i = 0; i < 7; i++) { var yy = fa + 14 + i * 32; mf += solidP([[-W, yy - 14], [W, yy - 14], [W, yy + 14], [-W, yy + 14]], i % 2 ? MUS : MUSL, 1.2, 'css'); for (var j = 0; j < 40; j++) mf += line([[-W + j * 12, yy - 10], [-W + j * 12 + 3, yy + 10]], MUSD, .9, ' opacity=".45"'); }
  out += clipTo([[-W, fa], [W, fa], [W, mu], [-W, mu]], mf);
  // a capillary running through the muscle, red cells in it, moving
  var cap = [[-W, 80], [-120, 70], [0, 86], [120, 72], [W, 82]]; out += line(cap, INK, 22) + line(cap, "#d85a60", 18) + line(cap.map(function (p) { return [p[0], p[1] - 4]; }), "#f09090", 4, ' opacity=".6"');
  for (i = 0; i < 9; i++) { var u = ((t * .12 + i / 9) % 1), cx = -W + u * 2 * W; out += '<ellipse cx="' + f(cx) + '" cy="' + f(78 + Math.sin(u * 6) * 6) + '" rx="6" ry="4" fill="' + RBC + '" stroke="' + RBCD + '" stroke-width="1"/>'; }
  // the top face, in perspective, with skin pores and fine hair
  out += shapeP([[-W, fa], [W, fa], [W, mu], [-W, mu]], "none", 2.4);
  out += solidP([[-W, top], [-W + 40, top - 34], [W + 40, top - 34], [W, top]], "#efc0a6", 2, 'css'); for (i = 0; i < 12; i++) out += '<circle cx="' + f(-W + 30 + i * 38) + '" cy="' + f(top - 16 + (i % 2) * 8) + '" r="1.6" fill="' + SKIND + '"/>';
  out += solidP([[W, top], [W + 40, top - 34], [W + 40, mu - 34], [W, mu]], "#a9584c", 2, 'css');
  var sd = ""; [[top, ep, "#d98f80"], [ep, de, "#e0a090"], [de, fa, FATD], [fa, mu, MUSD]].forEach(function (q) { sd += shapeP([[W, q[0]], [W + 40, q[0] - 34], [W + 40, q[1] - 34], [W, q[1]]], q[2], 1.2); }); out += sd + hatchBand([[W + 20, top - 10], [W + 20, mu - 24]], 24, .4);
  // the depot: a cloud of tiny white crystals in the muscle, then dissolving into the capillary
  if (o.depot) { var dk = clamp(o.depot), rel = o.release || 0, dp = "";
    for (i = 0; i < 90; i++) { var a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 50)) * 46 * dk * (1 - rel * .5), x = -10 + Math.cos(a) * r * 1.3, y = 20 + Math.sin(a) * r * .8;
      if (rnd(i + 99) < rel * .7) continue;
      var sz = 2 + rnd(i + 7) * 3.5; dp += '<path d="M' + f(x - sz) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - sz) + ' L' + f(x + sz) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y + sz) + 'Z" fill="#fff" stroke="#9aa8b2" stroke-width=".8"/>'; }
    out += '<ellipse cx="-10" cy="20" rx="' + f(66 * dk) + '" ry="' + f(42 * dk) + '" fill="#fff" opacity=".25" filter="url(#cssoft)"/>' + dp;
    if (rel) for (i = 0; i < 12; i++) { var u2 = ((t * .35 + i / 12) % 1), px = -10 + (rnd(i + 3) - .5) * 60, py = 20 + u2 * 60; out += '<circle cx="' + f(px + (rnd(i) - .5) * 20 * u2) + '" cy="' + f(py) + '" r="3" fill="' + HORM + '" stroke="' + INK + '" stroke-width=".8" opacity="' + f(1 - u2 * .4) + '"/>'; } }
  if (o.needle === "sc") { out += line([[-120, -260], [-10, -80]], INK, 5) + line([[-120, -260], [-10, -80]], "#c4cbd0", 3); }
  else if (o.needle) { var inj = o.inject || 0, lc = o.liquid || MILKY;
    // the liquid leaving the bevel: a plume of drops pushed out into the gaps between the muscle bundles, spreading as it goes
    if (inj > 0) { for (i = 0; i < 26; i++) { var age = ((t * .9 + rnd(i + 300)) % 1), a2 = -1.2 + rnd(i + 310) * 5.5, rr = (8 + age * 70) * Math.min(1, inj * 1.6), px2 = -10 + Math.cos(a2) * rr * 1.5, py2 = 14 + Math.sin(a2) * rr * .75 + age * 10;
        out += '<circle cx="' + f(px2) + '" cy="' + f(py2) + '" r="' + f(3 + 3 * (1 - age)) + '" fill="' + lc + '" stroke="#8a8c90" stroke-width=".8" opacity="' + f((1 - age) * .95) + '"/>'; }
      out += '<path d="M-10 6 Q' + f(-10 - 12 * inj) + ' ' + f(20 + 10 * inj) + ' -10 ' + f(26 + 18 * inj) + ' Q' + f(-10 + 12 * inj) + ' ' + f(20 + 10 * inj) + ' -10 6Z" fill="' + lc + '" stroke="#8a8c90" stroke-width="1"/>'; }
    // the steel needle with its bevelled tip, the hub, and the bottom of the clear barrel with the liquid and the stopper coming down
    out += '<path d="M-15 -420 L-5 -420 L-5 0 L-15 14 Z" fill="#c4cbd0" stroke="' + INK + '" stroke-width="1.6"/>' + line([[-11, -418], [-11, 4]], "#fff", 1.2, ' opacity=".8"');
    out += solid([[-24, -470], [4, -470], [-2, -420], [-18, -420]], "#c48bc4", 1.8, 'css');
    var top2 = -700 + 150 * (o.push || 0);
    out += '<rect x="-46" y="-720" width="72" height="250" rx="5" fill="#f2f5f7" stroke="' + INK + '" stroke-width="2"/><rect x="-44" y="' + f(top2 + 20) + '" width="68" height="' + f(-472 - top2 - 20) + '" fill="' + lc + '" opacity=".92"/>';
    out += '<rect x="-44" y="' + f(top2) + '" width="68" height="22" rx="3" fill="#2b2b2e"/><rect x="-46" y="-720" width="72" height="250" rx="5" fill="url(#csbarrel)"/>';
    for (i = 0; i < 9; i++) out += line([[18, -490 - i * 22], [26, -490 - i * 22]], INK, 1.3); }
  return out; }

// ═══ the blood vessel cut open lengthwise: wall layers, red cells, the hormone molecules (o.n, o.col, o.n2 purple) ═══
function vessel(o) { o = o || {}; var t = now(), out = "", i, W = 250;
  out += solid([[-W, -78], [W, -78], [W, -56], [-W, -56]], "#d9827c", 1.8, 'css') + solid([[-W, 56], [W, 56], [W, 78], [-W, 78]], "#d9827c", 1.8, 'css');
  out += shape([[-W, -56], [W, -56], [W, 56], [-W, 56]], "#f6d1c8", 1.4) + line([[-W, -52], [W, -52]], "#fff", 2, ' opacity=".7"');
  for (i = 0; i < 14; i++) { var u = ((t * .07 + rnd(i)) % 1), x = -W + 20 + u * (2 * W - 40), y = -36 + rnd(i + 7) * 72, a = rnd(i + 3) * 70 - 35;
    out += place(x, y, 1, '<ellipse cx="0" cy="0" rx="17" ry="11" fill="' + RBC + '" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="0" cy="0" rx="8" ry="4.5" fill="' + RBCD + '" opacity=".6"/><ellipse cx="-5" cy="-5" rx="6" ry="2" fill="#fff" opacity=".35"/>', a); }
  for (i = 0; i < (o.n || 0); i++) { var u2 = ((t * .09 + rnd(i + 40)) % 1); out += steroid(-W + 30 + u2 * (2 * W - 60), -30 + rnd(i + 60) * 60, .8, o.col || HORM, rnd(i) * 360); }
  for (i = 0; i < (o.n2 || 0); i++) { var u3 = ((t * .09 + rnd(i + 140)) % 1); out += steroid(-W + 30 + u3 * (2 * W - 60), -30 + rnd(i + 160) * 60, .8, ESTR, rnd(i + 5) * 360); }
  return out; }

// ═══ the split AC (traced from a wall-mounted unit photo): o.on 0..1 (cold air flowing), o.temp ═══
function acUnit(o) { o = o || {}; var t = now(), out = "", i, on = o.on == null ? 1 : o.on;
  var B = [[-232, -48], [-226, -60], [-214, -64], [214, -64], [226, -60], [232, -48], [234, 30], [230, 44], [220, 50], [-220, 50], [-230, 44], [-234, 30]];
  out += '<rect x="-226" y="-50" width="460" height="110" rx="20" fill="#2a2016" opacity=".12" filter="url(#cssoft)" transform="translate(8 10)"/>';
  out += solidP(B, "url(#csacbody)", 2.4, 'css') + line([[-224, -46], [224, -46]], "#c9cdcc", 1.6) + line([[-216, -20], [216, -20]], "#e2e5e4", 1.4) + line([[-226, 22], [226, 22]], INK, 1.6);
  for (i = 0; i < 46; i++) out += line([[-200 + i * 8.8, 30], [-198 + i * 8.8, 42]], "#7c8483", 2);   // the outlet grille
  out += solidP([[-210, 46], [210, 46], [204, 58 + 10 * on], [-204, 58 + 10 * on]], "#e7e9e8", 1.8, 'css');   // the flap opens when it runs
  out += '<rect x="150" y="-10" width="58" height="24" rx="5" fill="#1d2430" stroke="' + INK + '" stroke-width="1.4"/><text x="179" y="8" text-anchor="middle" style="font:700 16px \'Noto Sans\';fill:' + (on > .5 ? "#7fd3ff" : "#4a5566") + '">' + (o.temp || "24°") + '</text>';
  out += '<circle cx="140" cy="2" r="3.5" fill="' + (on > .5 ? "#6fe08a" : "#e05a4a") + '"/>' + line([[-200, -52], [180, -52]], "#fff", 3, ' opacity=".8"');
  if (on > .02) for (i = 0; i < 7; i++) { var u = ((t * .5 + i / 7) % 1), x = -170 + i * 55, y = 70 + u * 120; out += line([[x, y], [x - 8, y + 16], [x, y + 32], [x - 8, y + 48]], BLUE, 3.2, ' opacity="' + f((1 - u) * on) + '"'); }
  return out; }

// ═══ a tumbler with water and one ice cube (traced from the photo): o.melt 0..1 ═══
function glassIce(o) { o = o || {}; var t = now(), out = "", m = clamp(o.melt || 0), i;
  var GL = [[-92, -150], [92, -150], [80, 140], [74, 150], [-74, 150], [-80, 140]];
  out += '<ellipse cx="0" cy="158" rx="104" ry="14" fill="#2a2016" opacity=".16" filter="url(#cssoft)"/>';
  out += shapeP(GL, "#f1f5f7", 2.4);
  var wl = -60; out += shapeP([[-87, wl], [87, wl], [80, 138], [74, 146], [-74, 146], [-80, 138]], "#cfe6f0", 0) + line([[-87, wl], [87, wl]], "#8fb7c9", 2);
  // the cube: rounded, its three faces lit differently, a frosted core, tiny trapped bubbles; it shrinks and rounds as it melts
  var s = 1 - m * .45, cx = 0, cy = wl + 6 + Math.sin(t * 1.4) * 2, R = 54 * s;
  var top = [[cx - R, cy - R * .55], [cx, cy - R * .95], [cx + R, cy - R * .55], [cx, cy - R * .15]], fr = [[cx - R, cy - R * .55], [cx, cy - R * .15], [cx, cy + R * .85], [cx - R, cy + R * .45]], rt = [[cx, cy - R * .15], [cx + R, cy - R * .55], [cx + R, cy + R * .45], [cx, cy + R * .85]];
  out += shapeP(fr, "#e3f1f6", 1.8) + shapeP(rt, "#c3dde8", 1.8) + shapeP(top, "#f8fcfd", 1.8) + line([[cx - R * .8, cy - R * .5], [cx - R * .1, cy - R * .8]], "#fff", 3, ' opacity=".9"');
  out += '<ellipse cx="' + f(cx - R * .1) + '" cy="' + f(cy + R * .1) + '" rx="' + f(R * .45) + '" ry="' + f(R * .4) + '" fill="#fff" opacity=".55" filter="url(#cssoft)"/>';
  for (i = 0; i < 8; i++) out += '<circle cx="' + f(cx + (rnd(i) - .5) * R * 1.2) + '" cy="' + f(cy + (rnd(i + 9) - .3) * R) + '" r="' + f(1.5 + rnd(i + 3) * 2) + '" fill="#fff" stroke="#9ec3d3" stroke-width=".8"/>';
  // melt water streaming down from the cube (a slightly clearer layer), drops on the outside of the glass
  for (i = 0; i < 4; i++) { var u = ((t * .4 + i / 4) % 1); out += line([[cx - 20 + i * 14, cy + R * .7 + u * 60], [cx - 22 + i * 14, cy + R * .7 + u * 60 + 14]], "#9ec3d3", 2.4, ' opacity="' + f(1 - u) + '"'); }
  for (i = 0; i < 9; i++) out += '<ellipse cx="' + f(-70 + rnd(i) * 140) + '" cy="' + f(-10 + rnd(i + 4) * 130) + '" rx="2.6" ry="3.6" fill="#fff" stroke="#9ec3d3" stroke-width=".8" opacity=".9"/>';
  out += '<path d="' + PD(GL) + '" fill="url(#csglassx)"/>' + '<path d="' + PD([[-80, 128], [80, 128], [74, 150], [-74, 150]]) + '" fill="#dfe9ee" stroke="' + INK + '" stroke-width="1.6" opacity=".9"/>' + line([[-76, -136], [-66, 128]], "#fff", 6, ' opacity=".75"') + '<ellipse cx="0" cy="-150" rx="92" ry="10" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  return out; }

// ═══ a baby swaddled (proportions from the breastfeeding photo): big head, closed eyes, cheek, tiny hand; o.suck ═══
function baby(o) { o = o || {}; var t = now(), out = "", sk = PERSON.colors ? "#f0c2a5" : SKIN;
  out += solid([[-70, -10], [-40, -42], [20, -46], [72, -26], [84, 6], [60, 34], [0, 44], [-56, 30]], "#f3e1c8", 2.2, 'csv') + line([[-50, 10], [0, 22], [60, 8]], "#d9c09c", 2) + line([[-30, -30], [10, -6], [40, 30]], "#d9c09c", 2, ' opacity=".7"');
  var H = ellPts(-62, -28, 34, 31, 26); out += solid(H, sk, 2.2, 'csv');
  out += line([[-86, -52], [-70, -58], [-52, -54]], "#6b4a33", 2.4, ' opacity=".7"');   // wisps of hair
  out += line([[-74, -26], [-66, -24]], INK, 1.8) + line([[-56, -24], [-48, -26]], INK, 1.8);   // closed eyes
  out += '<ellipse cx="-74" cy="-14" rx="7" ry="4.5" fill="#e79a8c" opacity=".55"/><ellipse cx="-48" cy="-14" rx="7" ry="4.5" fill="#e79a8c" opacity=".55"/>';
  out += '<path d="M-64 -6 q3 ' + f(2 + (o.suck ? Math.sin(t * 6) * 1.5 : 0)) + ' 6 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-62 -18 q2 2 4 0" stroke="#c98a72" stroke-width="1.4" fill="none"/>';
  out += solid([[-20, -4], [-8, -14], [4, -8], [2, 4], [-12, 6]], sk, 1.6, 'css');
  return out; }

// ═══ a small subcutaneous injector (a pre-filled bubble reservoir with a short needle, as the self-injected version) ═══
function bubbleInjector(o) { o = o || {}; var out = "", sq = o.squeeze || 0, i;
  // the needle shield port (a short pale-blue collar) and the needle at x 0 → 46 (tip), the blister reservoir behind it
  out += line([[0, 0], [46, 0]], "#9aa3a9", 3) + line([[0, -1], [44, -1]], "#fff", 1, ' opacity=".8"');
  out += solidP([[-34, -11], [0, -7], [0, 7], [-34, 11]], "#bfe0f0", 1.8, 'css') + line([[-30, -7], [-4, -4]], "#fff", 2, ' opacity=".7"');
  out += solidP([[-40, -15], [-34, -15], [-34, 15], [-40, 15]], "#9cc9df", 1.6, 'css');
  var RV = [[-42, 0], [-58, -28 + sq * 12], [-96, -36 + sq * 14], [-134, -30 + sq * 12], [-150, 0], [-134, 30 - sq * 12], [-96, 36 - sq * 14], [-58, 28 - sq * 12]];
  out += shape(RV, "#eef4f7", 2.4) + shape(scaleAbout(RV, -96, 0, .84), MILKY, 0) + '<path d="' + CR(scaleAbout(RV, -96, 0, .84), true) + '" fill="url(#csin)"/>';
  out += '<path d="' + CR(RV, true) + '" fill="url(#csglassx)"/>' + line([[-126, -20], [-96, -28], [-66, -22]], "#fff", 4, ' opacity=".85"');
  out += solidP([[-156, -40], [-150, -40], [-150, 40], [-156, 40]], "#e7ecef", 1.6, 'css');   // the flat flange
  return out; }
// ═══ a plain calendar strip (flat chart): o.n months, o.marks [[i, kind]] kind "drop" | "spot" | "none" | "shot" ═══
function months(o) { o = o || {}; var out = '<g data-flat="1">', n = o.n || 12, w = o.w || 42;
  for (var i = 0; i < n; i++) { var x = i * (w + 4), m = (o.marks || [])[i] || "none";
    out += '<rect x="' + x + '" y="0" width="' + w + '" height="' + (w + 8) + '" rx="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + x + '" y="0" width="' + w + '" height="9" rx="3" fill="' + (o.head || "#c9b99a") + '"/>';
    if (m === "drop") out += drop(x + w / 2, 33, 7, RED);
    if (m === "spot") { out += '<circle cx="' + (x + w / 2 - 6) + '" cy="30" r="3" fill="' + RED + '"/><circle cx="' + (x + w / 2 + 5) + '" cy="38" r="2.4" fill="' + RED + '"/>'; }
    if (m === "shot") out += place(x + w / 2, 33, .12, syringe({ fill: .7 }), -45);
  } return out + '</g>'; }

// ═══ the female pelvis cut down the middle, seen from her left (belly to the left, back to the right) — traced from a
//   sagittal-section anatomy picture (refs/SOURCES.md): skin and fat, the belly muscle, the pubic bone, the bladder and
//   urethra, the uterus tipped forward over the bladder with its lining, the cervix, the vagina, the rectum, a loop of bowel,
//   the lumbar spine and sacrum, the ovary and tube above. Local units = the picture's 700 × 900 px.
//   o.lining 0.25 (thin) .. 1 · o.bleed 0..1 a period: lining sheds and blood runs down · o.egg 0..1 an egg leaves the ovary
//   o.sleep no follicle ripening · o.mucus 0..1 the thick plug in the cervix · o.sperm · o.pool (the myth) · o.hl "uterus"|"ovary"|"cervix"
var PSKIN = [[40, 96], [26, 230], [24, 380], [46, 520], [78, 640], [92, 730], [84, 808], [560, 808], [610, 770], [662, 690], [690, 560], [688, 420], [655, 280], [622, 176], [596, 96]];
var PCAV = [[96, 112], [318, 112], [326, 182], [362, 262], [410, 330], [452, 360], [492, 392], [518, 470], [522, 560], [490, 610], [432, 648], [352, 652], [286, 632], [238, 606], [196, 566], [164, 504], [124, 456], [98, 380], [86, 250]];
var PUT = [[248, 388], [258, 356], [298, 338], [350, 342], [396, 364], [428, 398], [442, 440], [436, 476], [414, 488], [394, 474], [376, 444], [340, 424], [298, 416], [264, 410]];
var PBLAD = [[186, 474], [238, 444], [298, 444], [344, 462], [356, 502], [334, 560], [292, 600], [262, 610], [228, 584], [198, 532]];
var PREC = [[462, 372], [500, 388], [530, 442], [542, 520], [524, 600], [494, 662], [462, 694], [440, 684], [430, 604], [440, 522], [446, 444]];
var PSP = [[395, 118], [412, 186], [442, 254], [480, 322], [508, 392], [528, 462], [542, 532], [548, 594]];
function pelvisSide(o) { o = o || {}; var t = now(), out = "", i, k = o.lining == null ? 1 : o.lining, br = 1 + .006 * Math.sin(t * 1.3);
  // body: skin, the fat under it (thick at the back), the cut surface on top
  out += solid(PSKIN, SKIN, 2.4, 'csv');
  var FATI = [[62, 100], [50, 230], [50, 380], [70, 510], [102, 624], [120, 720], [120, 786], [540, 786], [586, 752], [632, 680], [656, 560], [652, 424], [622, 290], [592, 190], [570, 100]];
  out += shape(FATI, FAT, 1.4); var lob = ""; for (i = 0; i < 70; i++) { var a = rnd(i * 3) * 6.283, rr = .9 + rnd(i * 5) * .08, px = 350 + Math.cos(a) * 300 * rr, py = 450 + Math.sin(a) * 350 * rr;
    lob += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(7 + rnd(i) * 8) + '" fill="#f9e3a8" stroke="' + FATD + '" stroke-width="1" opacity=".8"/>'; }
  out += clipTo(FATI, lob);
  // the belly muscle (rectus) down the front to the pubic bone, the muscle of the buttock behind
  out += line([[84, 104], [74, 250], [86, 390], [124, 470], [168, 512]], INK, 22) + line([[84, 104], [74, 250], [86, 390], [124, 470], [168, 512]], MUS, 18) + line([[80, 110], [70, 250], [82, 380]], MUSL, 4, ' opacity=".7"');
  out += shape([[560, 520], [604, 560], [620, 650], [590, 740], [540, 770], [520, 700], [540, 620]], MUS, 1.6) + vol([[560, 520], [604, 560], [620, 650], [590, 740], [540, 770], [520, 700], [540, 620]]);
  // the inside of the belly (the pelvic cavity), shaded
  out += shape(PCAV, "#e2a497", 1.8) + vol(PCAV, 'csin') + hatchBand([[300, 120], [340, 200], [400, 300], [470, 360]], 30, .35);
  // the back muscles behind the spine
  var BM = [[414, 100], [566, 100], [600, 196], [620, 320], [626, 450], [612, 560], [584, 640], [552, 650], [556, 560], [548, 470], [526, 400], [482, 330], [426, 250], [400, 170]];
  out += solid(BM, "#c77a6a", 1.6, 'css') + clipTo(BM, [0, 1, 2, 3, 4, 5, 6].map(function (j) { return line([[430 + j * 22, 110], [470 + j * 20, 300], [530 + j * 10, 520]], "#a85e50", 2, ' opacity=".6"'); }).join(""));
  // spine: five lumbar vertebrae (bodies with their discs) curving back into the sacrum and coccyx; the canal and cord behind
  var SPC = [[330, 100], [342, 166], [370, 232], [412, 296], [466, 352], [508, 414], [532, 484], [542, 554], [544, 610]], SW = [64, 66, 68, 70, 68, 58, 46, 34, 24];
  function nrm(i) { var a = SPC[Math.max(0, i - 1)], b = SPC[Math.min(SPC.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [dy / L, -dx / L]; }
  var back = SPC.map(function (p, i) { var n = nrm(i); return [p[0] + n[0] * SW[i], p[1] + n[1] * SW[i]]; });
  for (i = 0; i < 4; i++) { var p0 = SPC[i], p1 = SPC[i + 1], q0 = back[i], q1 = back[i + 1], g0 = .1, g1 = .9;
    var bd = [[lerp(p0[0], p1[0], g0), lerp(p0[1], p1[1], g0)], [lerp(p0[0], p1[0], g1), lerp(p0[1], p1[1], g1)], [lerp(q0[0], q1[0], g1), lerp(q0[1], q1[1], g1)], [lerp(q0[0], q1[0], g0), lerp(q0[1], q1[1], g0)]];
    out += solidP(bd, "#f3e6cc", 1.8) + clipD(PD(bd), dotsIn(bd, i) + '<path d="' + PD(bd) + '" fill="none" stroke="#d9c39a" stroke-width="6" opacity=".7"/>');
    var dA = [lerp(p0[0], p1[0], g1), lerp(p0[1], p1[1], g1)], dB = [lerp(q0[0], q1[0], g1), lerp(q0[1], q1[1], g1)], dC = [lerp(q0[0], q1[0], 1.1), lerp(q0[1], q1[1], 1.1)], dD = [lerp(p0[0], p1[0], 1.1), lerp(p0[1], p1[1], 1.1)];
    out += solidP([dA, dB, dC, dD], "#b9cbd8", 1.4, 'css'); }
  var sac = SPC.slice(4).concat(back.slice(4).reverse()); out += solid(sac, "#efdcba", 2, 'csv') + clipTo(sac, [5, 6, 7].map(function (i) { return line([SPC[i], back[i]], "#c9a97a", 2.4); }).join("") + dotsIn([SPC[5], SPC[7], back[7], back[5]], 9));
  out += solid([[544, 610], [556, 630], [560, 656], [548, 668], [534, 650], [532, 624]], "#efdcba", 1.6, 'css');
  var cord2 = back.map(function (q, i) { var n = nrm(i); return [q[0] + n[0] * 14, q[1] + n[1] * 14]; });
  out += line(cord2.slice(0, 7), INK, 16) + line(cord2.slice(0, 7), "#f4e7b9", 12) + line(cord2.slice(0, 7), "#e2cf8f", 2.4);
  for (i = 0; i < 4; i++) { var n2 = nrm(i), c = [(cord2[i][0] + cord2[i + 1][0]) / 2 + n2[0] * 12, (cord2[i][1] + cord2[i + 1][1]) / 2 + n2[1] * 12];
    out += solidP([[c[0] - 10, c[1] - 10], [c[0] + n2[0] * 40 - 8, c[1] + n2[1] * 40 - 6], [c[0] + n2[0] * 40 + 8, c[1] + n2[1] * 40 + 10], [c[0] + 10, c[1] + 12]], "#f3e6cc", 1.4, 'css'); }
  // pubic bone (the symphysis with its disc)
  out += '<g transform="rotate(-22 168 548)">' + solid(ellPts(168, 548, 32, 56, 22), "#efe2c4", 2, 'csv') + '<ellipse cx="168" cy="548" rx="10" ry="40" fill="#cfdde2" stroke="' + INK + '" stroke-width="1.2"/></g>';
  // bladder and urethra
  out += solid(PBLAD, "#f2c9a6", 1.8, 'csv') + clipTo(PBLAD, line([[214, 500], [270, 476], [330, 488]], "#d39c7e", 2.4) + line([[220, 540], [280, 520], [338, 530]], "#d39c7e", 2.4) + hatchBand([[340, 480], [330, 560], [280, 604]], 16, .5)) +
    line([[262, 604], [252, 660], [244, 720]], INK, 11) + line([[262, 604], [252, 660], [244, 720]], "#f2c9a6", 7);
  // rectum (muscle folds inside), the vagina in front of it, a loop of bowel above
  var RC = [[438, 350], [470, 384], [494, 440], [506, 510], [500, 580], [484, 640], [474, 700]], RW = [26, 30, 34, 36, 34, 26, 14], RO = tubeOutline(RC, RW);
  out += solid(RO, MUS, 1.8, 'csv') + clipTo(RO, RC.slice(1).map(function (p, j) { return line([[p[0] - 30, p[1] - 6], [p[0], p[1] + 4], [p[0] + 30, p[1] - 6]], MUSD, 2.4); }).join("")) + line(RC.slice(1, 6), "#a8594d", 12) + line(RC.slice(1, 6), "#8f4a40", 3);
  var VL = [[404, 472], [384, 526], [360, 604], [334, 690]], VR = [[440, 474], [422, 534], [398, 612], [374, 694]], VAG = VL.concat(VR.slice().reverse());
  out += solid(VAG, "#e99a95", 1.8, 'css') + line([[422, 480], [400, 560], [372, 640], [354, 690]], "#c86f6b", 2.4) + [0, 1, 2, 3, 4, 5].map(function (j) { var y = 500 + j * 32, x = 412 - j * 12; return line([[x - 10, y], [x + 4, y + 4], [x + 18, y]], "#c86f6b", 1.4); }).join("");
  out += solid(ellPts(426, 318, 30, 28, 20), "#d98880", 1.8, 'csv') + '<circle cx="426" cy="318" r="18" fill="#8a6a3a" stroke="' + INK + '" stroke-width="1.4"/>';
  // the tube and ovary above the uterus (seen beyond it)
  var tube = [[300, 344], [268, 300], [248, 262], [262, 236], [300, 238], [326, 262], [332, 290]];
  out += line(tube, INK, 16) + line(tube, TUBE, 12) + line(tube, TUBED, 3, ' opacity=".6"');
  for (i = 0; i < 6; i++) { var a2 = (40 + i * 22) * Math.PI / 180, sw = 2 * Math.sin(t * 1.4 + i); out += line([[332, 290], [332 + Math.cos(a2) * 18 + sw, 290 + Math.sin(a2) * 18]], INK, 6) + line([[332, 290], [332 + Math.cos(a2) * 18 + sw, 290 + Math.sin(a2) * 18]], TUBE, 3.4); }
  if (o.hl === "ovary") out += '<ellipse cx="282" cy="298" rx="58" ry="44" fill="' + ORANGE + '" opacity="' + f(.2 + .1 * Math.sin(t * 3)) + '" filter="url(#csglow)"/>';
  var OV = ellPts(282, 298, 38, 25, 26, .1, 4); out += solid(OV, OVARY, 2, 'csv');
  [[-16, -6, 6], [4, 8, 5], [18, -8, 4], [-4, -12, 3.5]].forEach(function (q) { out += '<circle cx="' + (282 + q[0]) + '" cy="' + (298 + q[1]) + '" r="' + q[2] + '" fill="' + FOL + '" stroke="' + OVARYD + '" stroke-width="1.2"/>'; });
  if (!o.sleep) out += '<circle cx="296" cy="292" r="11" fill="#fff8e8" stroke="' + INK + '" stroke-width="1.4"/><circle cx="299" cy="289" r="4" fill="#f3d08a"/>';
  if (o.egg) { var e = clamp(o.egg), ep = e < .5 ? [lerp(300, 332, e * 2), lerp(290, 290, e * 2)] : [lerp(332, 300, (e - .5) * 2) - 30 * Math.sin((e - .5) * 3), lerp(290, 344, (e - .5) * 2) - 40 * Math.sin((e - .5) * 3)]; out += egg(ep[0], ep[1], 8); }
  // the uterus: muscle wall with its fibres, the lining round the cavity (thick or thin), the cervix with its canal
  var UTB = scaleAbout(PUT, 340, 410, br);
  out += solid(UTB, o.hl === "uterus" ? "#f0b07a" : MYO, 2.4, 'csv') + clipTo(UTB, [0, 1, 2, 3, 4, 5].map(function (j) { return line([[250, 372 + j * 10], [320, 360 + j * 12], [400, 390 + j * 12]], MYOD, 1.3, ' opacity=".5"'); }).join("") + '<path d="M262 380 Q300 346 350 350" stroke="#fff" stroke-width="5" fill="none" opacity=".4"/>');
  var slit = [[276, 382], [320, 380], [362, 396], [396, 428], [416, 470]];
  var lin = 4 + 10 * k; out += line(slit.slice(0, 4), ENDOD, lin + 3) + line(slit.slice(0, 4), ENDO, lin) + line(slit.slice(0, 4), ENDOL, Math.max(1, lin - 7), ' opacity=".7"');
  out += line(slit.slice(0, 4), "#f4b8b6", 2.2);
  if (o.pool) out += solid([[296, 372], [330, 366], [360, 380], [350, 396], [312, 396]], "#7a1f28", 1.4);
  if (o.hl === "cervix") out += '<circle cx="420" cy="470" r="' + f(30 + 4 * Math.sin(t * 4)) + '" fill="' + ORANGE + '" opacity=".25"/>';
  out += line(slit.slice(3), INK, 7) + line(slit.slice(3), "#f4b8b6", 4);
  if (o.mucus) { var mk = clamp(o.mucus); out += line(slit.slice(3), "#dcebf2", 6, ' opacity="' + f(mk) + '"'); for (i = 0; i < 6; i++) out += '<circle cx="' + f(lerp(398, 416, i / 5) + (i % 2 ? 2 : -2)) + '" cy="' + f(lerp(432, 470, i / 5)) + '" r="' + f(3 + (i % 3)) + '" fill="#eef6f9" stroke="' + BLUE + '" stroke-width="1" opacity="' + f(mk) + '"/>'; }
  if (o.bleed) { var bk = clamp(o.bleed); out += line(slit.slice(0, 4), "#8e1d28", lin * .7, ' opacity="' + f(bk) + '"');
    for (i = 0; i < 4; i++) { var u = ((t * .45 + i / 4) % 1), dp = [lerp(416, 350, u), lerp(470, 680, u)]; out += G("", drop(dp[0], dp[1], 6, "#9e1f2b"), bk * (u < .9 ? 1 : (1 - u) * 10)); } }
  if (o.sperm) for (i = 0; i < 4; i++) { var u2 = ((t * .3 + i / 4) % 1) * (o.mucus ? .55 : 1); out += sperm(lerp(352, 418, u2) + i * 4, lerp(690, 478, u2), -72, .45, t * 9 + i); }
  return out; }
function dotsIn(b, s) { var c = [(b[0][0] + b[2][0]) / 2, (b[0][1] + b[2][1]) / 2], g = ""; for (var j = 0; j < 7; j++) g += '<circle cx="' + f(c[0] + (rnd(j + s * 9) - .5) * 30) + '" cy="' + f(c[1] + (rnd(j * 3 + s) - .5) * 30) + '" r="' + f(1.5 + rnd(j) * 2) + '" fill="#c9a97a" opacity=".6"/>'; return g; }

// ═══ a wall calendar (traced from a photo of a spiral-bound wall calendar): hanger hole, twin-wire binding, the month
//   name band, 5 × 7 day grid; o.title, o.head colour, o.marks {day: "drop"|"spot"|"shot"|"egg"|"x"} (day 1..31),
//   o.flip 0..1 the page curling up and over; o.under the page underneath shows through while flipping. Local: −150..150 × −40..300
function calendar(o) { o = o || {}; var out = "", i, fl = clamp(o.flip || 0);
  out += '<circle cx="0" cy="-30" r="6" fill="none" stroke="' + INK + '" stroke-width="2"/>' + line([[0, -24], [-60, 6]], "#8d969d", 2) + line([[0, -24], [60, 6]], "#8d969d", 2);
  function page(title, marks, head) { var s = solidP([[-150, 4], [150, 4], [150, 300], [-150, 300]], "#fbf8f1", 2.2, 'css') + '<rect x="-150" y="4" width="300" height="56" fill="' + (head || "#c96a4a") + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<text x="0" y="44" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#fbf8f1">' + (title || "") + '</text>';
    for (var d = 0; d < 35; d++) { var cx = 125 - (d % 7) * 41.5, cy = 84 + Math.floor(d / 7) * 44, day = d + 1; if (day > 30) break;
      s += '<rect x="' + f(cx - 18) + '" y="' + f(cy - 14) + '" width="36" height="38" fill="#f3eee2" stroke="#d6cbb4" stroke-width="1"/><text x="' + f(cx + 12) + '" y="' + f(cy) + '" text-anchor="end" style="font:700 11px \'Noto Sans\';fill:#6d6a64">' + day + '</text>';
      var m = marks && marks[day]; if (!m) continue;
      if (m === "drop") s += drop(cx, cy + 12, 7, RED); else if (m === "spot") s += '<circle cx="' + f(cx - 4) + '" cy="' + f(cy + 10) + '" r="3" fill="' + RED + '"/><circle cx="' + f(cx + 5) + '" cy="' + f(cy + 16) + '" r="2.2" fill="' + RED + '"/>';
      else if (m === "shot") s += place(cx + 6, cy + 10, .14, syringe({ fill: .7 }), -45) + '<circle cx="' + f(cx) + '" cy="' + f(cy + 6) + '" r="19" fill="none" stroke="' + ORANGE + '" stroke-width="2.6"/>';
      else if (m === "egg") s += egg(cx, cy + 10, 7); else if (m === "x") s += '<path d="M' + f(cx - 10) + ' ' + f(cy) + ' l20 20 M' + f(cx + 10) + ' ' + f(cy) + ' l-20 20" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>'; }
    return s; }
  out += page(o.underTitle || o.title, o.underMarks || {}, o.head);
  if (fl > 0 && fl < 1) { var h = 296 * (1 - fl), bow = 30 * Math.sin(fl * Math.PI);   // the old page lifts from the bottom and rolls up over the rings
    out += '<path d="M-150 ' + f(4 + h) + ' Q0 ' + f(4 + h + bow) + ' 150 ' + f(4 + h) + '" fill="none" stroke="#2a2016" stroke-width="6" opacity=".15" filter="url(#cssoft)"/>' +
      clipD('M-152 0 H152 V' + f(4 + h) + ' Q0 ' + f(4 + h + bow) + ' -152 ' + f(4 + h) + ' Z', page(o.title, o.marks || {}, o.head)) +
      '<path d="M-150 ' + f(4 + h) + ' Q0 ' + f(4 + h + bow) + ' 150 ' + f(4 + h) + ' Q0 ' + f(4 + h - 50 * Math.sin(fl * Math.PI)) + ' -150 ' + f(4 + h) + ' Z" fill="#e6dcc6" stroke="' + INK + '" stroke-width="1.6"/>'; }
  else if (fl === 0) out += page(o.title, o.marks || {}, o.head);
  for (i = 0; i < 14; i++) { var x = -130 + i * 20; out += '<path d="M' + x + ' 10 q0 -14 6 -14 q6 0 6 14" fill="none" stroke="#6f777d" stroke-width="2.4"/>'; }
  return out; }

return { DEFS: DEFS, uterus: uterus, uterusAt: uterusAt, brain: brain, syringe: syringe, syringeAt: syringeAt, vial: vial, vialAt: vialAt,
  armShot: armShot, outsideArm: outsideArm, ARM_IP: IP, muscleBlock: muscleBlock, vessel: vessel, acUnit: acUnit, glassIce: glassIce, baby: baby, bubbleInjector: bubbleInjector,
  months: months, pelvisSide: pelvisSide, calendar: calendar, egg: egg, sperm: sperm, steroid: steroid, drop: drop, label: label, chip: chip, cross: cross, check: check, arrow: arrow,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, f: f, rnd: rnd, ellPts: ellPts,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, RED: RED, HORM: HORM, ESTR: ESTR, MILKY: MILKY, OIL: OIL, SKIN: SKIN } };
})();
