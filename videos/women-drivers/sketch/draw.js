/* «الستات والسواقة» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light
   top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes traced from
   reference photos (refs/SOURCES.md):
     sedan()    side view traced from a real sedan photo (trace/sedan.json): body, greenhouse, door cuts, handles, mirror,
                LED head and tail lamps, alloy wheels with brake disc and caliper; options for a cut-open door that shows the
                driver (shared person kit) on her seat, a crushed front after a frontal crash, the airbag, motion.
     cluster()  the driver's view of the instrument binnacle (chrome hood, speedometer 0–240 with ticks and red zone, needle
                with its glow, rev counter, the wheel rim in the foreground), after real cluster photos.
     wheelFront() a three-spoke steering wheel from the front (leather rim with stitching, airbag pad, spoke buttons).
     buckle()   seat-belt buckle and latch plate from close-up photos (receiver, red release button, the steel tongue
                with its slot, the woven webbing).
     bottle(), glass()  a brown long-neck bottle and a glass, for «شاربين».
     dummy()    Hybrid III style crash-test dummy, front view (moulded head and face, the neck's rubber discs, the rib
                jacket, the joint bolts, the yellow-black targets), male 50th or the small female 5th = the same body scaled.
     stairs(), tray(), road(), barrier(), the people chart.
   Every drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var WD = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64", YEL = "#e2b23a";
var C = { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY, YEL: YEL };
var DEFS = '<defs><pattern id="wdh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="wdhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<pattern id="wdweave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0 L5 5 M5 0 L0 5" stroke="#000" stroke-width=".7" opacity=".28"/></pattern>' +
  '<pattern id="wdasph" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".9" fill="#2a2016" opacity=".35"/><circle cx="10" cy="9" r=".7" fill="#fff" opacity=".25"/><circle cx="7" cy="12" r=".6" fill="#2a2016" opacity=".3"/></pattern>' +
  '<radialGradient id="wdv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="wds" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="wdin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  // car paint: a sky light along the shoulder, the dark band under the character line, the warm ground bounce low down
  '<linearGradient id="wdpaint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".42" stop-color="#fff" stop-opacity=".5"/><stop offset=".47" stop-color="#000" stop-opacity=".12"/><stop offset=".78" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#2a2016" stop-opacity=".45"/></linearGradient>' +
  '<linearGradient id="wdglass" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#5d6b78"/><stop offset=".6" stop-color="#2d3640"/><stop offset="1" stop-color="#1c232b"/></linearGradient>' +
  '<linearGradient id="wdglassT" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#cfe0ea" stop-opacity=".0"/><stop offset=".45" stop-color="#e8f2f7" stop-opacity=".55"/><stop offset=".55" stop-color="#e8f2f7" stop-opacity=".0"/><stop offset=".7" stop-color="#e8f2f7" stop-opacity=".28"/><stop offset=".76" stop-color="#e8f2f7" stop-opacity="0"/></linearGradient>' +
  '<radialGradient id="wdtire" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#3a3a3e"/><stop offset=".86" stop-color="#26262a"/><stop offset="1" stop-color="#141416"/></radialGradient>' +
  '<radialGradient id="wdrim" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".55" stop-color="#b9c0c5"/><stop offset="1" stop-color="#6f777d"/></radialGradient>' +
  '<radialGradient id="wddisc" cx=".5" cy=".5" r=".5"><stop offset=".3" stop-color="#8d9399"/><stop offset=".85" stop-color="#5f656b"/><stop offset="1" stop-color="#3c4146"/></radialGradient>' +
  '<linearGradient id="wdchrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="wdled" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef6fb"/><stop offset="1" stop-color="#9fb2bf"/></linearGradient>' +
  '<linearGradient id="wdtail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1414"/><stop offset=".5" stop-color="#d33a2c"/><stop offset="1" stop-color="#8e1b17"/></linearGradient>' +
  '<radialGradient id="wddial" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#2c3138"/><stop offset=".85" stop-color="#15181d"/><stop offset="1" stop-color="#0b0d10"/></radialGradient>' +
  '<radialGradient id="wdglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6a3a" stop-opacity=".75"/><stop offset="1" stop-color="#ff6a3a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="wdleather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4d54"/><stop offset=".5" stop-color="#26282d"/><stop offset="1" stop-color="#121316"/></linearGradient>' +
  '<linearGradient id="wdplastic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b4e55"/><stop offset="1" stop-color="#1b1c20"/></linearGradient>' +
  '<linearGradient id="wdsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="wdbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d1d08"/><stop offset=".22" stop-color="#8a4a17"/><stop offset=".32" stop-color="#c47a35"/><stop offset=".5" stop-color="#6b3410"/><stop offset="1" stop-color="#2a1205"/></linearGradient>' +
  '<linearGradient id="wdbeer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b84a"/><stop offset="1" stop-color="#c47a1c"/></linearGradient>' +
  '<linearGradient id="wddummy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2e1bb"/><stop offset=".55" stop-color="#d9c095"/><stop offset="1" stop-color="#a98d60"/></linearGradient>' +
  '<linearGradient id="wdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ddc6"/><stop offset="1" stop-color="#f3ecd9"/></linearGradient>' +
  '<filter id="wdsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/>' +
  '<feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="wdsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="wdsoft6"><feGaussianBlur stdDeviation="6"/></filter>' +
  '<filter id="wdblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "wdc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "wdc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#wdh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'wdv') + ')" stroke="none"/>' + (id === 'wdin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#wdsol)"/>'); }
function vol(pts, id) { return volD(CR(pts, true), id); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function ell(x, y, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function txt(x, y, s, size, col, w, anchor, fam) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + size + 'px ' + (fam || "'Noto Sans Arabic'") + ';fill:' + (col || INK) + '">' + s + '</text>'; }
function alive(t, seed, amp, sp) { return Math.sin(t * (sp || 1.3) + seed * 2.1) * amp + Math.sin(t * (sp || 1.3) * 1.7 + seed) * amp * .4; }

// ─────────────────────────────────────────── the sedan, side view ───────────────────────────────────────────
// Traced from a real sedan photo (img/sedan-gray.jpg via tools/trace.py, 100 points). Local units = photo pixels moved so
// (0, 0) is the ground under the middle of the car; it faces right (+x is the nose). Length ≈ 500, roof at y ≈ −166.
var OX = 314, OY = 251;
var BODY = [[254, 85], [242, 86], [230, 87], [218, 89], [206, 90], [194, 93], [183, 96], [172, 99], [161, 103], [150, 107], [139, 112], [129, 116], [118, 121], [106, 123], [95, 125], [82, 124], [78, 132], [75, 144], [76, 156], [72, 166], [68, 178], [66, 189], [66, 202], [65, 213], [71, 222], [83, 224], [94, 226], [106, 228], [118, 229], [132, 229], [210, 229], [232, 229], [300, 229], [418, 229], [431, 229], [509, 228], [521, 227], [534, 226], [546, 225], [558, 223], [563, 217], [559, 207], [558, 195], [556, 183], [554, 171], [549, 161], [540, 154], [529, 148], [518, 144], [507, 141], [496, 139], [484, 136], [473, 133], [461, 132], [449, 130], [438, 127], [428, 121], [417, 116], [407, 111], [396, 107], [385, 102], [374, 98], [363, 94], [352, 91], [340, 89], [329, 87], [316, 86], [304, 85], [292, 85], [279, 85], [267, 85]].map(function (p) { return [p[0] - OX, p[1] - OY]; });
function L(pts) { return pts.map(function (p) { return [p[0] - OX, p[1] - OY]; }); }
// the side glass (daylight opening), read off the photo's grid: quarter glass, rear door, B-pillar, front door
var DLO = L([[180, 123], [190, 106], [220, 97.5], [250, 94], [300, 91.5], [340, 93], [380, 100], [410, 112.5], [433, 128], [430, 135], [300, 134], [186, 131]]);
var WR = [-144, -36, 35], WF = [158, -40, 34];   // wheels: centre and tyre radius (rear, front)
// the cut-open front door (for the driver's legs and seat): from the belt line down to the sill, B-pillar to the A-pillar
var CUT = L([[306, 93], [340, 94], [380, 101], [410, 113], [432, 129], [436, 150], [440, 176], [436, 206], [420, 222], [306, 222], [302, 180], [304, 130]]);

function wheel(cx, cy, r, rot, o) {
  o = o || {}; var out = "", i, k;
  out += circ(cx, cy, r, "url(#wdtire)", 2.2);
  // sidewall: a lighter ring with the bead line, small lettering ticks
  out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .86) + '" fill="none" stroke="#4a4a50" stroke-width="' + f(r * .1) + '"/>';
  for (i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2 + rot * .3; out += line([[cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9], [cx + Math.cos(a) * r * .95, cy + Math.sin(a) * r * .95]], "#5a5a60", 1); }
  // tread blocks on the visible edge
  for (i = 0; i < 36; i++) { var b = i / 36 * Math.PI * 2 + rot; out += line([[cx + Math.cos(b) * r * .97, cy + Math.sin(b) * r * .97], [cx + Math.cos(b) * (r - .5), cy + Math.sin(b) * (r - .5)]], "#0d0d0f", 1.6); }
  var rr = r * .72;
  // brake disc behind the spokes, with its drilled holes and the caliper (red) at the top rear
  out += circ(cx, cy, rr * .92, "url(#wddisc)", 1.2);
  for (i = 0; i < 18; i++) { var c = i / 18 * Math.PI * 2; out += '<circle cx="' + f(cx + Math.cos(c) * rr * .7) + '" cy="' + f(cy + Math.sin(c) * rr * .7) + '" r="1" fill="#2a2e33"/>'; }
  out += '<path d="M' + f(cx - rr * .82) + ' ' + f(cy - rr * .45) + ' A' + f(rr * .92) + ' ' + f(rr * .92) + ' 0 0 1 ' + f(cx - rr * .2) + ' ' + f(cy - rr * .9) + ' L' + f(cx - rr * .28) + ' ' + f(cy - rr * .62) + ' A' + f(rr * .66) + ' ' + f(rr * .66) + ' 0 0 0 ' + f(cx - rr * .58) + ' ' + f(cy - rr * .32) + ' Z" fill="#b5342a" stroke="' + INK + '" stroke-width="1.2"/>';
  // the alloy rim: outer lip, ten twisted spokes in five pairs (as in the photo), centre cap with five nuts
  out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(rr) + '" fill="none" stroke="url(#wdrim)" stroke-width="' + f(rr * .14) + '"/>';
  out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(rr * 1.07) + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(rr * .93) + '" fill="none" stroke="' + INK + '" stroke-width="1"/>';
  for (i = 0; i < 10; i++) {
    var a0 = rot + i / 10 * Math.PI * 2, tw = .32, w0 = .07, w1 = .11;
    var p = [[cx + Math.cos(a0 - w0) * rr * .26, cy + Math.sin(a0 - w0) * rr * .26], [cx + Math.cos(a0 + tw * .5 - w1) * rr * .62, cy + Math.sin(a0 + tw * .5 - w1) * rr * .62], [cx + Math.cos(a0 + tw - w1) * rr * .93, cy + Math.sin(a0 + tw - w1) * rr * .93],
      [cx + Math.cos(a0 + tw + w1) * rr * .93, cy + Math.sin(a0 + tw + w1) * rr * .93], [cx + Math.cos(a0 + tw * .5 + w1) * rr * .62, cy + Math.sin(a0 + tw * .5 + w1) * rr * .62], [cx + Math.cos(a0 + w0) * rr * .26, cy + Math.sin(a0 + w0) * rr * .26]];
    var lit = Math.cos(a0 + 2.3) > 0;
    out += '<path d="' + poly(p) + '" fill="' + (lit ? "#e4e8ea" : "#a5adb3") + '" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/>';
    out += line([p[1], p[2]], i % 2 ? "#5d656b" : "#fff", .9, ' opacity=".7"');
  }
  out += circ(cx, cy, rr * .3, "url(#wdrim)", 1.3);
  for (k = 0; k < 5; k++) { var n = rot + k / 5 * Math.PI * 2; out += circ(cx + Math.cos(n) * rr * .18, cy + Math.sin(n) * rr * .18, rr * .045, "#5f666c", .7); }
  out += circ(cx, cy, rr * .1, "#30353a", .9) + '<circle cx="' + f(cx - rr * .04) + '" cy="' + f(cy - rr * .04) + '" r="' + f(rr * .03) + '" fill="#fff" opacity=".7"/>';
  return out;
}

// o: {col, colD, cut (show the driver through a cut-open door), driver: "woman" | "man" | "dummy" | null, face, belt,
//     crush 0..1 (front crushed by a frontal hit), airbag 0..1, rot (wheel turn, radians), speed 0..1 (motion lines),
//     brake (brake lights on), glass (0..1 how see-through the side glass is)}
function sedan(x, y, s, o) {
  o = o || {}; var t = now(), out = "", col = o.col || "#9aa3ab", colD = o.colD || "#5f676f", cr = clamp(o.crush || 0), glassK = o.glass == null ? .55 : o.glass;
  // the crush: everything ahead of the A-pillar base is pushed back and folded (bonnet buckles up, the nose shortens)
  function C(p) { if (!cr || p[0] < 90) return p; var u = clamp((p[0] - 90) / 160), dx = -cr * 58 * Math.pow(u, 1.2), dy = 0;
    if (p[1] < -80 && p[0] > 120) dy = -cr * 16 * Math.sin(clamp((p[0] - 120) / 120) * Math.PI);   // the bonnet folds up
    return [p[0] + dx + (u > .6 ? (rnd(p[0] * 3.1) - .5) * 9 * cr : 0), p[1] + dy + (u > .6 ? (rnd(p[1] * 1.7) - .5) * 7 * cr : 0)]; }
  var body = BODY.map(C), wf = cr ? [WF[0] - cr * 14, WF[1], WF[2]] : WF, rot = o.rot || 0;
  // the wheels roll with the road under the car, without slipping: angle = distance / radius (o.roll overrides the road's speed)
  var roll = o.roll != null ? o.roll : (o.speed ? ROADV : 0); if (roll) rot += now() * roll / (WR[2] * s);
  // soft cast shadow on the road
  out += '<ellipse cx="0" cy="2" rx="270" ry="10" fill="#2a2016" opacity=".22" filter="url(#wdsoft)"/>';
  // motion lines behind
  if (o.speed) { for (var m = 0; m < 6; m++) { var my = -150 + m * 26 + (m % 2) * 7, ml = 60 + rnd(m) * 80, sh = ((t * 260 + m * 47) % 120); out += line([[-260 - sh, my], [-260 - sh - ml * o.speed, my]], INK, 2.2, ' opacity="' + f(.55 * o.speed) + '"'); } }
  // body paint, with the paint gradient, rim filter and hatching on the lower body
  out += '<path d="' + CR(body, true, .7) + '" fill="' + col + '"/>';
  out += clipD(CR(body, true, .7), '<rect x="-260" y="-170" width="520" height="175" fill="url(#wdpaint)"/>' + hatchBand([[-230, -28], [0, -24], [240, -30]], 22, .7) +
    // the shoulder's long highlight and the character line
    line([[-232, -98], [-120, -102], [40, -100], [200, -86], [236, -78]], "#fff", 3, ' opacity=".55"') + line([[-236, -92], [-110, -96], [60, -92], [216, -76]], INK, 1.3, ' opacity=".55"') +
    line([[-150, -52], [0, -46], [150, -46]], "#fff", 2, ' opacity=".35"') + line([[50, -46], [125, -46]], INK, 1, ' opacity=".4"'));
  out += '<path d="' + CR(body, true, .7) + '" fill="#000" filter="url(#wdsol)" opacity=".8"/>';
  // wheel wells (dark), cut into the body around each wheel
  [WR, wf].forEach(function (w) { out += clipD(CR(body, true, .7), '<circle cx="' + f(w[0]) + '" cy="' + f(w[1]) + '" r="' + f(w[2] + 6) + '" fill="#1c1d20"/><circle cx="' + f(w[0]) + '" cy="' + f(w[1]) + '" r="' + f(w[2] + 6) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'); });
  // the side glass: the inside of the car seen through it
  var dlo = DLO.map(C), inner = "";
  inner += '<rect x="-150" y="-175" width="300" height="60" fill="url(#wdglass)"/>';
  // the far-side window seen across the cabin, lighter
  inner += '<path d="' + CR(L([[200, 110], [230, 101], [300, 97], [370, 103], [415, 122], [300, 128]]), true) + '" fill="#8fa0ad" opacity=".5"/>';
  // rear seat backrest + head rest, front head rest
  inner += solid(L([[205, 134], [210, 112], [222, 106], [240, 108], [246, 134]]), "#3a3d43", 1.2, "wds") + solid(L([[214, 110], [216, 100], [232, 98], [238, 108]]), "#45484f", 1.2, "wds");
  out += clipD(CR(dlo, true, .8), inner + (o.driver && !o.cut ? driverIn(o, t, true) : "") + (o.airbag ? airbag(o.airbag) : ""));
  // tinted glass sheen over the inside, the reflection streaks, the chrome belt trim
  out += clipD(CR(dlo, true, .8), '<path d="' + CR(dlo, true, .8) + '" fill="#9fb3c2" opacity="' + f(.35 * (1 - glassK) + .08) + '"/><rect x="-150" y="-175" width="300" height="60" fill="url(#wdglassT)"/>' +
    (cr > .5 ? cracks(80, -128, cr) : ""));
  out += '<path d="' + CR(dlo, true, .8) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  out += line(L([[188, 131.5], [300, 134.5], [430, 135.5]]).map(C), "url(#wdchrome)", 2.6) + line(L([[188, 133], [430, 137]]).map(C), INK, .9);
  // pillars: C (between quarter glass and rear door), B (black, between the doors)
  out += '<path d="' + poly(L([[215, 99], [221, 98], [222, 133], [216, 133]])) + '" fill="#1d1f23" stroke="' + INK + '" stroke-width="1"/>';
  out += '<path d="' + poly(L([[294, 92], [304, 92], [306, 135], [296, 135]])) + '" fill="#17191c" stroke="' + INK + '" stroke-width="1.2"/>';
  // door shut lines, handles with their key cap, the fuel flap, the sill
  out += line(L([[305, 137], [303, 180], [300, 226]]), INK, 1.5) + line(L([[183, 131], [196, 160], [210, 186], [214, 205]]), INK, 1.5);
  out += line(L([[435, 137], [440, 175], [438, 206]]).map(C), INK, 1.5);
  out += line(L([[214, 207], [300, 210], [440, 208]]).map(C), INK, 1.1, ' opacity=".6"');
  [[200, 141, 26], [322, 151, 28]].forEach(function (h) { var hx = h[0] - OX, hy = h[1] - OY; out += '<path d="M' + f(hx - h[2] / 2) + ' ' + f(hy) + ' Q' + f(hx) + ' ' + f(hy - 4) + ' ' + f(hx + h[2] / 2) + ' ' + f(hy) + ' Q' + f(hx) + ' ' + f(hy + 4) + ' ' + f(hx - h[2] / 2) + ' ' + f(hy) + ' Z" fill="url(#wdchrome)" stroke="' + INK + '" stroke-width="1.2"/>' + ell(hx - h[2] / 2 + 3, hy, 2, 2.5, "#c7cdd1", .8) + '<path d="M' + f(hx - h[2] / 2) + ' ' + f(hy + 3) + ' Q' + f(hx) + ' ' + f(hy + 8) + ' ' + f(hx + h[2] / 2) + ' ' + f(hy + 3) + '" fill="none" stroke="#000" stroke-width="2" opacity=".18"/>'; });
  out += '<path d="' + CR(L([[124, 146], [136, 146], [137, 158], [124, 158]]), true, .4) + '" fill="none" stroke="' + INK + '" stroke-width="1"/>';
  out += '<path d="' + CR([[-246, -26], [0, -20], [246, -26]], false) + '" fill="none" stroke="#2c2f33" stroke-width="6" opacity=".75"/>';
  // the cut-open door: the door skin is cut away along a sketch edge, showing the cabin, the seat, the driver's legs
  if (o.cut) out += cutAway(o, t, C);
  // the wing mirror (body-coloured cap, black base, the glass)
  if (!o.cut) out += solid(L([[378, 124], [393, 120], [405, 124], [406, 133], [396, 140], [383, 139], [376, 133]]).map(C), col, 1.6, "wdv") + '<path d="' + poly(L([[392, 139], [402, 139], [404, 146], [394, 148]]).map(C)) + '" fill="#1c1d20" stroke="' + INK + '" stroke-width="1"/>';
  // tail lamp: a red wedge with its LED bars and the clear reverse strip
  out += solid(L([[77, 141], [100, 137], [124, 140], [118, 147], [96, 152], [80, 156]]), "url(#wdtail)", 1.6, "wds");
  for (var b = 0; b < 3; b++) out += line(L([[84 + b * 5, 147 + b], [116 - b * 2, 142 + b]]), o.brake ? "#ffd9c7" : "#ff8a72", 1.2, ' opacity=".8"');
  if (o.brake) out += '<ellipse cx="' + f(100 - OX) + '" cy="' + f(146 - OY) + '" rx="34" ry="16" fill="url(#wdglow)"/>';
  // head lamp: the projector, the LED eyebrow, the chrome surround (smashed when crushed)
  var hl = L([[505, 155], [528, 152], [552, 160], [552, 170], [530, 168], [508, 162]]).map(C);
  out += solid(hl, cr > .3 ? "#7d8a92" : "url(#wdled)", 1.6, "wds") + line([hl[0], hl[1], hl[2]], "#fff", 1.4) + circ(lerp(hl[1][0], hl[4][0], .5) + 6, lerp(hl[1][1], hl[4][1], .5), 4.5, "#dfe8ee", 1.1);
  if (cr > .3) out += line([hl[0], [hl[1][0] + 4, hl[1][1] + 8], hl[3]], INK, 1) + line([[hl[1][0], hl[1][1]], [hl[4][0] + 3, hl[4][1] - 2]], INK, .9);
  // front bumper: the lower grille with its mesh and the fog-lamp, the splitter
  var gr = L([[540, 188], [560, 190], [560, 212], [546, 215], [538, 202]]).map(C);
  out += solid(gr, "#25272b", 1.4, "wds") + clipD(CR(gr, true), '<rect x="200" y="-70" width="70" height="40" fill="url(#wdweave)"/>');
  out += line(L([[470, 225], [520, 226], [562, 219]]).map(C), "#1c1d20", 3);
  // rear bumper: the diffuser and reflector
  out += solid(L([[68, 200], [92, 202], [100, 214], [72, 216]]), "#2b2d31", 1.2, "wds") + rect(78 - OX, 206 - OY, 12, 3, "#c0392b", .6);
  // the wheels last, over the wells
  out += wheel(WR[0], WR[1], WR[2], rot) + wheel(wf[0], wf[1], wf[2], rot);
  if (cr) out += crushDetail(cr);
  // outline of the whole body
  out += '<path d="' + CR(body, true, .7) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  return place(x, y, s, out, o.tilt) ;
}
// the driver, sitting at the wheel, seen through the side window (and through the cut door when o.cut)
function driverIn(o, t, onlyTop) {
  var out = "", who = o.driver, br = (Math.sin(t * 1.6) + 1) / 2;
  // front seat: backrest leaning back, head rest
  out += solid(L([[318, 196], [320, 124], [326, 112], [340, 114], [346, 130], [344, 196]]), "#34373d", 1.4, "wds");
  out += solid(L([[320, 114], [322, 99], [336, 97], [340, 112]]), "#40434a", 1.2, "wds");
  for (var i = 0; i < 5; i++) out += line(L([[324, 132 + i * 12], [342, 134 + i * 12]]), "#000", 1, ' opacity=".35"');
  // the dashboard under the windscreen and the steering wheel seen edge-on: the rim's ellipse, the column into the dash
  var dash = solid(L([[408, 132], [436, 126], [448, 140], [442, 170], [424, 172], [414, 152]]), "#2a2c31", 1.4, "wds");
  var sw = '<g transform="translate(' + f(404 - OX) + ' ' + f(138 - OY) + ') rotate(-20)"><path d="M2 2 L26 8" stroke="' + INK + '" stroke-width="6"/><path d="M2 2 L26 8" stroke="#4a4d54" stroke-width="3"/><ellipse cx="0" cy="0" rx="5" ry="20" fill="none" stroke="' + INK + '" stroke-width="6"/><ellipse cx="0" cy="0" rx="5" ry="20" fill="none" stroke="#3d4047" stroke-width="3.4"/></g>';
  var P;
  if (who === "dummy") P = dummySide(L([[344, 188]])[0], .48, t);
  else {
    var oo = { x: 344 - OX, y: 188 - OY + br * .4, s: .48, dir: 1, lean: -6, breath: br, outfit: who === "man" ? { base: "office", colors: { shirt: "#e8eef3", shirtD: "#bccbd6", pants: "#3b3f4a", pantsD: "#2a2d36" } } : { base: "woman", colors: { shirt: "#c9707a", shirtD: "#a3545e" } },
      legs: [{ hip: 84, knee: 42, ankle: -14 }, { hip: 80, knee: 46, ankle: -12 }], arms: [{ sh: 86, el: 14, hand: "fist" }, { sh: 80, el: 18, hand: "fist" }],
      head: { tilt: (o.headTilt || 0) + alive(t, 2, 1.5, .8) }, face: Object.assign({ mouth: "neutral", eyes: 1 }, o.face || {}) };
    P = PERSON.side(oo).svg;
  }
  // the belt: shoulder strap from the B-pillar over the chest to the hip, lap belt
  var bp = L([[330, 112], [344, 132], [356, 156], [364, 184]]), belt = o.belt === false ? "" : line(bp, "#1e2024", 4) + line(bp, "url(#wdweave)", 4) + line(L([[338, 186], [366, 186]]), "#1e2024", 4) + rect(360 - OX, 181 - OY, 9, 9, "#9a9b9f", 1);
  out += P + dash + sw + belt;
  return out;
}
function airbag(k) { var cx = 400 - OX, cy = 125 - OY, r = 6 + 22 * clamp(k); return '<g opacity=".97">' + shape([[cx - r, cy], [cx - r * .6, cy - r * .9], [cx + r * .2, cy - r], [cx + r * .8, cy - r * .5], [cx + r * .9, cy + r * .3], [cx + r * .2, cy + r * .9], [cx - r * .7, cy + r * .7]], "#f1efe8", 1.4) + vol([[cx - r, cy], [cx - r * .6, cy - r * .9], [cx + r * .2, cy - r], [cx + r * .8, cy - r * .5], [cx + r * .9, cy + r * .3], [cx + r * .2, cy + r * .9], [cx - r * .7, cy + r * .7]], "wds") + line([[cx - r * .4, cy - r * .3], [cx + r * .3, cy + r * .2]], "#b9b4a8", 1) + line([[cx - r * .2, cy + r * .4], [cx + r * .5, cy - r * .4]], "#b9b4a8", 1) + '</g>'; }
function cracks(cx, cy, k) { var out = ""; for (var i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2 + .3, r1 = 6 + rnd(i) * 10, r2 = 22 + rnd(i + 5) * 26; out += line([[cx, cy], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a + .15) * r2, cy + Math.sin(a + .15) * r2]], "#fff", 1.1, ' opacity="' + f(.8 * k) + '"'); } return out; }
function crushDetail(k) {
  // the bonnet folded into a ridge, the wing creased, the bumper hanging, small bits flying
  var out = line([[140, -108 - k * 10], [170, -118 - k * 16], [196, -104 - k * 8]], INK, 1.6) + line([[150, -96], [176, -108 - k * 10], [204, -92]], "#fff", 1.4, ' opacity=".6"');
  out += line([[176, -80], [190, -66], [184, -52], [198, -42]], INK, 1.4) + line([[150, -86], [166, -70], [160, -58]], INK, 1.2);
  out += '<path d="M' + f(206 - k * 40) + ' -30 L' + f(226 - k * 40) + ' -22 L' + f(222 - k * 40) + ' -6 L' + f(204 - k * 40) + ' -12 Z" fill="#2b2d31" stroke="' + INK + '" stroke-width="1.2"/>';
  for (var i = 0; i < 7; i++) { var a = -1.2 + i * .35, d = 30 + rnd(i) * 30; out += '<path d="M' + f(240 - k * 50 + Math.cos(a) * d) + ' ' + f(-80 + Math.sin(a) * d) + ' l4 -3 l3 5 l-5 2 Z" fill="' + (i % 2 ? "#cfdde6" : "#9aa3ab") + '" stroke="' + INK + '" stroke-width=".8"/>'; }
  return out;
}
function cutAway(o, t, Cf) {
  var cut = CUT, out = "";
  // the cabin behind the cut: dark door card far side, the floor, the pedals, the seat cushion, the driver
  var inside = '<rect x="-20" y="-170" width="150" height="170" fill="#2b2e33"/>' + '<rect x="-20" y="-120" width="150" height="120" fill="url(#wdin)"/>' +
    // the far-side window across the cabin (light), its frame and the far door's card with its handle and speaker
    '<path d="' + CR(L([[306, 100], [350, 98], [392, 104], [424, 124], [428, 140], [306, 140]]), true, .6) + '" fill="#c9d6de"/><path d="' + CR(L([[306, 100], [350, 98], [392, 104], [424, 124], [428, 140], [306, 140]]), true, .6) + '" fill="url(#wdglassT)"/>' +
    line(L([[306, 141], [430, 141]]), "#1c1d20", 3) + ell(400 - OX, 186 - OY, 9, 9, "#1f2125", 1.2) + ell(400 - OX, 186 - OY, 5, 5, "url(#wdweave)", .6) + line(L([[360, 160], [388, 158]]), "url(#wdchrome)", 2.4) +
    solid(L([[316, 210], [320, 188], [372, 184], [380, 198], [372, 212]]), "#3a3d43", 1.4, "wds") +   // seat cushion
    solid(L([[404, 206], [430, 196], [438, 214], [404, 220]]), "#202226", 1.2) +                          // the foot well
    rect(418 - OX, 196 - OY, 4, 18, "#8d969d", .9) + rect(412 - OX, 210 - OY, 12, 4, "#5f666c", .9);       // the pedal
  inside += driverIn(o, t, false) + (o.airbag ? airbag(o.airbag) : "");
  out += clipD(CR(cut, true, .6), inside);
  // the cut edge: the door's thickness (outer skin, foam, inner card) drawn as a band along the cut, then a ragged ink line
  var edge = cut.map(function (p, i) { return [p[0] + (rnd(i * 7) - .5) * 2.4, p[1] + (rnd(i * 3) - .5) * 2.4]; });
  out += '<path d="' + CR(edge, true, .6) + '" fill="none" stroke="' + (o.col || "#9aa3ab") + '" stroke-width="7"/><path d="' + CR(edge, true, .6) + '" fill="none" stroke="#d8cdb6" stroke-width="3"/>';
  out += '<path d="' + CR(edge, true, .6) + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="7 2 3 2"/>';
  return out;
}
// a crash-test dummy seated (side view), for the car scene: the dummy() parts in profile
function dummySide(hp, s, t) {
  var x = hp[0], y = hp[1], k = s / .45, out = "";
  function P(pts) { return pts.map(function (p) { return [x + p[0] * k, y + p[1] * k]; }); }
  out += solid(P([[-14, -2], [-8, -70], [6, -74], [14, -66], [10, -2]]), "url(#wddummy)", 1.4);                 // torso
  out += solid(P([[0, -74], [4, -84], [10, -84], [10, -74]]), "#8d969d", 1.1);                                     // neck
  out += solid(P([[-6, -88], [-2, -104], [12, -106], [22, -98], [22, -88], [16, -82], [2, -82]]), "url(#wddummy)", 1.4); // head
  out += target(x + 8 * k, y - 95 * k, 4 * k) + target(x - 2 * k, y - 40 * k, 4 * k);
  out += solid(P([[0, -4], [48, -10], [52, 2], [0, 8]]), "url(#wddummy)", 1.4) + solid(P([[44, -6], [56, 34], [48, 36], [38, 0]]), "url(#wddummy)", 1.4); // thigh, shin
  out += solid(P([[2, -62], [34, -46], [62, -42], [62, -36], [32, -38], [0, -52]]), "url(#wddummy)", 1.3);    // arm to the wheel
  return out;
}
function target(cx, cy, r) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#f2c230" stroke="' + INK + '" stroke-width="1"/><path d="M' + f(cx) + ' ' + f(cy) + ' L' + f(cx + r) + ' ' + f(cy) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx) + ' ' + f(cy + r) + ' Z M' + f(cx) + ' ' + f(cy) + ' L' + f(cx - r) + ' ' + f(cy) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx) + ' ' + f(cy - r) + ' Z" fill="#1d1d1d"/>'; }

// ─────────────────────────────────────────── the road ───────────────────────────────────────────
// a road in side view at eye level: asphalt band with grain, lane dashes running by (speed px/s), kerb, verge
var ROADV = 0;
function road(y, w, o) {
  o = o || {}; var t = now(), out = "", sp = o.speed == null ? 0 : o.speed, off = (t * sp) % 80;
  ROADV = sp;   // the road's speed (panel units/s): a moving car drawn after it rolls its wheels to match
  out += rect(-20, y, w + 40, 70, "#5b5a58", 0) + '<rect x="-20" y="' + y + '" width="' + (w + 40) + '" height="70" fill="url(#wdasph)"/>' + '<rect x="-20" y="' + y + '" width="' + (w + 40) + '" height="70" fill="url(#wdv)" opacity=".5"/>';
  for (var i = -1; i < w / 80 + 2; i++) out += rect(i * 80 - off, y + 30, 44, 6, "#f4efe2", .8);
  out += line([[-20, y], [w + 20, y]], INK, 2.4) + rect(-20, y + 66, w + 40, 10, "#b8ad94", 1.4) + hatchBand([[-20, y + 70], [w + 20, y + 70]], 8, .6);
  return out;
}

// ─────────────────────────────────────────── the instrument cluster (driver's view) ───────────────────────────────────────────
// After real cluster photos (img/speedo.jpg, img/speedo2.jpg): a chrome-ringed hood, the speedometer with major ticks every
// 20 km/h, minor every 10, numbers, the red zone, the needle on its hub with a glow; the rev counter's edge; the rim of the
// wheel crossing the bottom. o.speed km/h (0..240), o.warn: red glow on the speed.
function cluster(cx, cy, s, o) {
  o = o || {}; var t = now(), out = "", v = o.speed == null ? 60 : o.speed, R = 150, i;
  // hood and the dashboard
  out += solid([[-300, 40], [-270, -150], [-160, -205], [0, -222], [160, -205], [270, -150], [300, 40], [200, 120], [-200, 120]], "url(#wdplastic)", 2.4, "wds");
  out += line([[-276, -146], [-160, -198], [0, -214], [160, -198], [276, -146]], "url(#wdchrome)", 5) + line([[-276, -146], [-160, -198], [0, -214], [160, -198], [276, -146]], INK, 1, ' opacity=".5"');
  // the rev counter at the right edge (cut by the hood) and the fuel gauge left
  [[215, 20, 95], [-215, 20, 95]].forEach(function (g, j) { out += circ(g[0], g[1], g[2], "url(#wddial)", 2) + '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="' + g[2] + '" fill="none" stroke="url(#wdchrome)" stroke-width="5"/>';
    for (var q = 0; q <= 8; q++) { var a = Math.PI * (.75 + q / 8 * 1.5); out += line([[g[0] + Math.cos(a) * g[2] * .82, g[1] + Math.sin(a) * g[2] * .82], [g[0] + Math.cos(a) * g[2] * .94, g[1] + Math.sin(a) * g[2] * .94]], "#dfe6ea", 2); }
    var na = Math.PI * (.75 + (j ? .62 : .38) * 1.5 + alive(t, j, .01, 2)); out += line([[g[0], g[1]], [g[0] + Math.cos(na) * g[2] * .8, g[1] + Math.sin(na) * g[2] * .8]], "#ff5a2a", 3) + circ(g[0], g[1], 9, "#2b2e33", 1.2); });
  // the speedometer: black dial, chrome ring, ticks, numbers, the red zone from 180
  out += circ(0, 0, R + 14, "#202226", 2.4) + '<circle cx="0" cy="0" r="' + (R + 7) + '" fill="none" stroke="url(#wdchrome)" stroke-width="9"/>' + circ(0, 0, R, "url(#wddial)", 2);
  var A0 = Math.PI * .75, AS = Math.PI * 1.5;
  function ang(k) { return A0 + AS * k / 240; }
  out += '<path d="M' + f(Math.cos(ang(180)) * R * .9) + ' ' + f(Math.sin(ang(180)) * R * .9) + ' A' + R * .9 + ' ' + R * .9 + ' 0 0 1 ' + f(Math.cos(ang(240)) * R * .9) + ' ' + f(Math.sin(ang(240)) * R * .9) + '" stroke="#d6402c" stroke-width="10" fill="none"/>';
  for (i = 0; i <= 240; i += 10) { var a = ang(i), big = i % 20 === 0; out += line([[Math.cos(a) * R * (big ? .78 : .84), Math.sin(a) * R * (big ? .78 : .84)], [Math.cos(a) * R * .95, Math.sin(a) * R * .95]], i >= 180 ? "#ff8b73" : "#eef3f6", big ? 3 : 1.5);
    if (big && i % 40 === 0) out += txt(Math.cos(a) * R * .62, Math.sin(a) * R * .62 + 8, i, 22, "#eef3f6", 700, "middle", "'Noto Sans'"); }
  out += txt(0, 52, "km/h", 15, "#9fb0bb", 600, "middle", "'Noto Sans'");
  // digital readout, with the speed
  out += rect(-38, 70, 76, 34, "#0e1013", 1.2, 5) + txt(0, 96, Math.round(v), 26, v > 120 ? "#ff6a3a" : "#e8f0f4", 800, "middle", "'Noto Sans'");
  // the needle
  var na = ang(v + alive(t, 3, 1.2, 4));
  if (o.warn) out += '<circle cx="' + f(Math.cos(na) * R * .7) + '" cy="' + f(Math.sin(na) * R * .7) + '" r="60" fill="url(#wdglow)" opacity="' + f(.6 + .4 * Math.sin(t * 6)) + '"/>';
  out += '<path d="M' + f(Math.cos(na + Math.PI) * 22) + ' ' + f(Math.sin(na + Math.PI) * 22) + ' L' + f(Math.cos(na + .03) * R * .92) + ' ' + f(Math.sin(na + .03) * R * .92) + ' L' + f(Math.cos(na - .03) * R * .92) + ' ' + f(Math.sin(na - .03) * R * .92) + ' Z" fill="#ff5a2a" stroke="' + INK + '" stroke-width="1"/>';
  out += circ(0, 0, 20, "#2b2e33", 2) + '<circle cx="-5" cy="-6" r="6" fill="#fff" opacity=".25"/>';
  // glass glare across the dial
  out += '<path d="M' + (-R) + ' ' + (-R * .3) + ' Q0 ' + (-R * 1.1) + ' ' + R + ' ' + (-R * .45) + ' L' + R + ' ' + (-R * .7) + ' Q0 ' + (-R * 1.3) + ' ' + (-R) + ' ' + (-R * .55) + ' Z" fill="#fff" opacity=".08"/>';
  // the steering-wheel rim crossing the bottom, leather with stitching
  out += '<path d="M-330 300 Q0 120 330 300" fill="none" stroke="' + INK + '" stroke-width="58" stroke-linecap="round"/><path d="M-330 300 Q0 120 330 300" fill="none" stroke="url(#wdleather)" stroke-width="52" stroke-linecap="round"/>';
  out += '<path d="M-330 280 Q0 100 330 280" fill="none" stroke="#c9ccd1" stroke-width="1.4" stroke-dasharray="5 4" opacity=".8"/><path d="M-320 296 Q0 116 320 296" fill="none" stroke="#fff" stroke-width="3" opacity=".12"/>';
  return place(cx, cy, s, out);
}

// ─────────────────────────────────────────── steering wheel, front view ───────────────────────────────────────────
// after img/wheel-front.jpg: thick leather rim (thumb grips at 9 and 3), two horizontal spokes with the button pads, a lower
// spoke, the airbag pad (rounded trapezoid) with its emblem. o.turn degrees, o.hands: draw two hands gripping at 10 and 2.
function wheelFront(cx, cy, s, o) {
  o = o || {}; var out = "", R = 160, r = 132;
  out += '<g transform="rotate(' + f(o.turn || 0) + ')">';
  out += '<circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="' + (R - r + 6) + '"/><circle r="' + ((R + r) / 2) + '" fill="none" stroke="url(#wdleather)" stroke-width="' + (R - r) + '"/>';
  out += '<circle r="' + (R - 4) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".12"/><circle r="' + ((R + r) / 2) + '" fill="none" stroke="#c9ccd1" stroke-width="1.2" stroke-dasharray="4 4" opacity=".6"/>';
  // spokes: silver-trimmed, button pads
  [-1, 1].forEach(function (d) { out += solid([[d * 60, -30], [d * 136, -22], [d * 138, 22], [d * 70, 34], [d * 56, 10]], "#33363c", 2, "wds") + line([[d * 66, -26], [d * 134, -18]], "url(#wdchrome)", 3);
    for (var b = 0; b < 4; b++) out += rect(d * (84 + (b % 2) * 22) - 8, -12 + Math.floor(b / 2) * 16, 16, 11, "#55585f", 1, 3); });
  out += solid([[-34, 40], [34, 40], [42, 132], [-42, 132]], "#30333a", 2, "wds") + line([[-30, 50], [-36, 124]], "url(#wdchrome)", 2.5) + line([[30, 50], [36, 124]], "url(#wdchrome)", 2.5);
  // the airbag pad
  out += solid([[-74, -58], [74, -58], [88, -30], [80, 46], [0, 60], [-80, 46], [-88, -30]], "#26282d", 2.4, "wdv") + line([[-60, -46], [60, -46]], "#fff", 1.4, ' opacity=".2"');
  out += ell(0, -4, 22, 14, "none", 2, ' stroke="#9aa3a9"') + txt(0, 36, "AIRBAG", 10, "#8d969d", 700, "middle", "'Noto Sans'");
  out += '</g>';
  return place(cx, cy, s, out);
}

// ─────────────────────────────────────────── the seat-belt buckle ───────────────────────────────────────────
// after close-up photos (img/buckle.jpg, img/buckle-lady.jpg): the receiver (black moulded plastic, the slot, the red
// release button with «PRESS»), the latch plate (a steel tongue with its rectangular hole under a grey plastic cover with
// the webbing loop), the woven strap with its edge stitching. k: 0 the tongue held away, 1 clicked in.
function buckle(cx, cy, s, o) {
  o = o || {}; var k = clamp(o.k == null ? 1 : o.k), out = "", t = now(), i;
  // the receiver's stalk: a short woven strap coming up out of the seat, with its sewn edges
  out += solidD(poly([[-34, 300], [34, 300], [30, 140], [-30, 140]]), "#2a2c30", 2) + '<path d="' + poly([[-34, 300], [34, 300], [30, 140], [-30, 140]]) + '" fill="url(#wdweave)"/>';
  out += line([[-26, 294], [-23, 146]], "#8d8f94", 1.2, ' stroke-dasharray="4 3"') + line([[26, 294], [23, 146]], "#8d8f94", 1.2, ' stroke-dasharray="4 3"');
  // the seat cushion it comes out of (fabric, with a seam)
  out += solid([[-320, 300], [-200, 270], [-60, 286], [60, 286], [200, 270], [320, 300], [320, 420], [-320, 420]], "#3d4046", 2.4, "wds") + line([[-300, 330], [-60, 318], [60, 318], [300, 330]], "#8d8f94", 1.2, ' stroke-dasharray="5 4"');
  // the receiver: moulded black body, wider at the top, grip ribs on the sides, the slot, the red release button
  var rb = [[-74, -20], [74, -20], [80, 4], [74, 120], [50, 160], [-50, 160], [-74, 120], [-80, 4]];
  out += solid(rb, "url(#wdplastic)", 2.6, "wdv");
  for (i = 0; i < 6; i++) out += line([[-70, 20 + i * 16], [-60, 20 + i * 16]], "#000", 2, ' opacity=".5"') + line([[60, 20 + i * 16], [70, 20 + i * 16]], "#000", 2, ' opacity=".5"');
  out += rect(-52, -14, 104, 14, "#0b0c0e", 1.6, 5) + rect(-42, -10, 84, 4, "#3a3d43", 0, 2);   // the slot
  out += solidD('M-40 30 H40 Q46 30 46 36 V96 Q46 104 38 104 H-38 Q-46 104 -46 96 V36 Q-46 30 -40 30 Z', "#c8322a", 2, "wdv") + txt(0, 74, "PRESS", 17, "#fbe9e4", 800, "middle", "'Noto Sans'");
  out += line([[-64, 6], [-66, 120]], "#fff", 2.4, ' opacity=".2"') + line([[-36, 36], [36, 36]], "#fff", 2, ' opacity=".35"');
  // the latch plate: a steel tongue (with its rectangular window) under a grey plastic cover; the webbing runs through
  // the cover's slot and up to the shoulder. k moves it from away (0) to clicked in (1)
  var dy = lerp(-230, -60, k), dx = lerp(-40, 0, k), rot = lerp(-18, 0, k);
  var lp = '';
  lp += solidD(poly([[-34, -6], [34, -6], [30, 58], [22, 70], [-22, 70], [-30, 58]]), "url(#wdsteel)", 2) + rect(-16, 22, 32, 18, "#3c4146", 1.4, 3) + line([[-26, 0], [-24, 54]], "#fff", 2, ' opacity=".6"');
  lp += solidD('M-60 -118 Q-60 -132 -46 -132 H46 Q60 -132 60 -118 V-14 Q60 0 46 0 H-46 Q-60 0 -60 -14 Z', "#a4a6ab", 2.4, "wdv") + rect(-44, -116, 88, 20, "#55585e", 1.4, 8);
  lp += line([[-50, -20], [50, -20]], "#000", 1.2, ' opacity=".3"') + line([[-52, -124], [-52, -10]], "#fff", 2, ' opacity=".45"');
  // webbing: folds through the slot and goes up-left, woven, with its folded edge
  lp += solidD(poly([[-42, -110], [42, -110], [-30, -330], [-120, -330]]), "#25272b", 2) + '<path d="' + poly([[-42, -110], [42, -110], [-30, -330], [-120, -330]]) + '" fill="url(#wdweave)"/>' + line([[-36, -114], [-112, -326]], "#8d8f94", 1.2, ' stroke-dasharray="4 3"') + line([[36, -114], [-38, -326]], "#8d8f94", 1.2, ' stroke-dasharray="4 3"');
  out += G('translate(' + f(dx) + ' ' + f(dy) + ') rotate(' + f(rot) + ')', lp);
  if (k > .97) out += '<g opacity="' + f(clamp(Math.sin(t * 3) * .5 + .5)) + '">' + line([[96, -40], [130, -62]], ORANGE, 4) + line([[100, -14], [140, -14]], ORANGE, 4) + line([[96, 12], [130, 34]], ORANGE, 4) + '</g>';
  return place(cx, cy, s, out);
}

// ─────────────────────────────────────────── bottle and glass ───────────────────────────────────────────
// a long-neck brown bottle (cap with its crimp, neck label, body label, shoulder, the glass's highlight and dark core)
function bottle(cx, cy, s, rot) {
  var pts = [[-9, -160], [9, -160], [10, -120], [14, -86], [34, -54], [40, -20], [40, 120], [34, 130], [-34, 130], [-40, 120], [-40, -20], [-34, -54], [-14, -86], [-10, -120]], out = "";
  out += '<ellipse cx="0" cy="134" rx="46" ry="7" fill="#2a2016" opacity=".25" filter="url(#wdsoft)"/>';
  out += solid(pts, "url(#wdbottle)", 2.4, "wds");
  out += rect(-12, -172, 24, 14, "#c9ccd1", 1.6, 2);
  for (var i = 0; i < 6; i++) out += line([[-12 + i * 4.8, -172], [-12 + i * 4.8, -158]], "#7f868c", 1);
  out += solid([[-14, -112], [14, -112], [15, -96], [-15, -96]], "#e9dcc0", 1.4) + solid([[-40, 0], [40, 0], [40, 80], [-40, 80]], "#efe4cb", 1.8, "wds");
  out += txt(0, 46, "BEER", 18, "#8a2f1b", 800, "middle", "'Noto Serif'") + line([[-30, 56], [30, 56]], "#8a2f1b", 1.2);
  out += line([[-26, -40], [-28, 120]], "#fff", 4, ' opacity=".35"') + line([[-4, -150], [-5, -100]], "#fff", 2, ' opacity=".35"');
  return place(cx, cy, s, out, rot);
}
function glass(cx, cy, s, fill) {
  var out = "", t = now(), lv = .7 + alive(t, 4, .01, 3);
  var g = [[-44, -100], [44, -100], [36, 96], [-36, 96]];
  out += '<ellipse cx="0" cy="102" rx="44" ry="7" fill="#2a2016" opacity=".22" filter="url(#wdsoft)"/>';
  out += clipD(poly(g), '<rect x="-50" y="' + f(96 - 196 * lv) + '" width="100" height="200" fill="url(#wdbeer)"/><rect x="-50" y="' + f(96 - 196 * lv - 16) + '" width="100" height="18" fill="#fbf6ea"/>' +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { var by = 90 - ((t * 40 + i * 30) % (196 * lv - 20)); return '<circle cx="' + f(-24 + i * 8) + '" cy="' + f(by) + '" r="1.6" fill="#fff" opacity=".7"/>'; }).join(""));
  out += '<path d="' + poly(g) + '" fill="#dff0f6" opacity=".18"/><path d="' + poly(g) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + ell(0, -100, 44, 6, "none", 1.6) + line([[-34, -86], [-28, 84]], "#fff", 4, ' opacity=".5"');
  return place(cx, cy, s, out);
}

// ─────────────────────────────────────────── crash-test dummy, front view ───────────────────────────────────────────
// after the dummy photos (img/dummy-*.jpg) and the published Hybrid III layout: a moulded head (brow, nose ridge, the
// chin), the neck (rubber discs between aluminium plates, the nodding joint), the rib jacket with its zip, the shoulder
// clevises, segmented arms with elbow bolts, moulded hands, the pelvis with the lumbar block, thighs with the knee
// sliders, shins and moulded feet; yellow-black targets on the head, the shoulder, the hip and the knee.
// s = 1 is the 50th-percentile man (≈ 400 units tall standing); the 5th-percentile woman is the same body ×0.81 (o.small).
function dummy(cx, cy, s, o) {
  o = o || {}; var t = now(), out = "", k = o.small ? .81 : 1, br = alive(t, o.small ? 3 : 1, 1.2, 1.1), skin = "url(#wddummy)", jnt = "#8d969d";
  function M(pts) { return pts.map(function (p) { return [p[0], p[1]]; }); }
  // shadow
  out += '<ellipse cx="0" cy="4" rx="78" ry="8" fill="#2a2016" opacity=".22" filter="url(#wdsoft)"/>';
  // legs (one each side): thigh, knee slider, shin, foot
  [-1, 1].forEach(function (d) {
    out += solid([[d * 8, -210], [d * 46, -210], [d * 42, -120], [d * 14, -116]], skin, 2);
    out += solid([[d * 12, -122], [d * 44, -124], [d * 44, -96], [d * 12, -94]], "#c9b48a", 2) + circ(d * 28, -110, 6, jnt, 1.4) + target(d * 28, -110, 5);
    out += solid([[d * 14, -96], [d * 42, -96], [d * 38, -18], [d * 18, -18]], skin, 2) + hatchBand([[d * 36, -92], [d * 34, -22]], 8, .6);
    out += solid([[d * 12, -20], [d * 44, -20], [d * 62, -6], [d * 62, 2], [d * 10, 2]], "#a99272", 2);
  });
  // pelvis with the hip joints and the abdomen insert
  out += solid([[-50, -232], [50, -232], [52, -200], [0, -192], [-52, -200]], skin, 2) + [-1, 1].map(function (d) { return circ(d * 30, -212, 7, jnt, 1.4) + target(d * 44, -224, 5); }).join("");
  out += solid([[-38, -268], [38, -268], [42, -234], [-42, -234]], "#b9a57c", 1.8, "wds") + line([[-30, -252], [30, -252]], INK, 1, ' opacity=".4"');
  // the rib jacket (breathes a hair), its zip, the sternum plate
  var ch = [[-62, -356], [-26, -372], [26, -372], [62, -356], [58, -300], [46, -268], [-46, -268], [-58, -300]].map(function (p) { return [p[0] * (1 + br * .006), p[1]]; });
  out += solid(ch, skin, 2.2) + line([[0, -368], [0, -272]], INK, 1.4) + line([[2, -368], [2, -272]], "#fff", 1, ' opacity=".4"');
  for (var z = 0; z < 12; z++) out += line([[-4, -362 + z * 8], [4, -362 + z * 8]], INK, .8, ' opacity=".55"');
  out += [0, 1, 2].map(function (i) { return line([[-50, -340 + i * 22], [-8, -334 + i * 22]], INK, .9, ' opacity=".35"') + line([[8, -334 + i * 22], [50, -340 + i * 22]], INK, .9, ' opacity=".35"'); }).join("");
  out += target(-40, -318, 6) + rect(-16, -326, 32, 22, "#c9b48a", 1.2, 3);
  // arms: shoulder clevis, upper arm, elbow bolt, forearm, moulded hand
  [-1, 1].forEach(function (d) {
    out += circ(d * 66, -352, 12, jnt, 1.8) + target(d * 66, -352, 7);
    out += solid([[d * 56, -346], [d * 80, -344], [d * 82, -272], [d * 62, -270]], skin, 2) + circ(d * 72, -266, 8, jnt, 1.6);
    out += solid([[d * 62, -262], [d * 82, -262], [d * 80, -196], [d * 66, -196]], skin, 2) + hatchBand([[d * 78, -258], [d * 78, -200]], 6, .6);
    out += solid([[d * 62, -198], [d * 82, -198], [d * 86, -170], [d * 80, -150], [d * 70, -148], [d * 62, -170]], "#d3bd92", 1.8);
    for (var fg = 0; fg < 3; fg++) out += line([[d * (66 + fg * 5), -168], [d * (66 + fg * 5), -152]], INK, .8, ' opacity=".5"');
  });
  // the neck: aluminium end plates, three black rubber discs, the cable
  out += rect(-12, -376, 24, 6, jnt, 1.2) + [0, 1, 2].map(function (i) { return rect(-14, -394 + i * 6, 28, 5, "#25272b", 1) + rect(-12, -397 + i * 6, 24, 2, jnt, .5); }).join("") + rect(-11, -402, 22, 6, jnt, 1.2);
  // the head: moulded skull, brow ridge, nose, mouth line, chin; targets on the forehead's side and the top
  var hd = [[-26, -406], [-34, -432], [-32, -462], [-18, -476], [0, -480], [18, -476], [32, -462], [34, -432], [26, -406], [12, -398], [-12, -398]];
  out += solid(hd, skin, 2.4);
  out += line([[-22, -446], [-6, -448]], INK, 1.4, ' opacity=".6"') + line([[6, -448], [22, -446]], INK, 1.4, ' opacity=".6"') + ell(-13, -440, 6, 3, "#c9b48a", 1) + ell(13, -440, 6, 3, "#c9b48a", 1);
  out += line([[0, -446], [-3, -428], [3, -426]], INK, 1.4, ' opacity=".7"') + line([[-9, -416], [9, -416]], INK, 1.4, ' opacity=".7"') + line([[-14, -404], [0, -400], [14, -404]], INK, 1, ' opacity=".4"');
  out += target(26, -456, 7) + target(0, -472, 5);
  return place(cx, cy, s * k, out);
}

// ─────────────────────────────────────────── stairs and the tray (the analogy) ───────────────────────────────────────────
// stone stairs going down to the right in side view, each step with its nosing and the shade under it
function stairs(x, y, n, sw, sh) {
  var out = "", pts = [[x, y]];
  for (var i = 0; i < n; i++) { pts.push([x + i * sw, y + (i + 1) * sh]); pts.push([x + (i + 1) * sw, y + (i + 1) * sh]); }
  pts.push([x + n * sw, y + n * sh + 200]); pts.push([x - 40, y + n * sh + 200]); pts.push([x - 40, y]);
  out += '<path d="' + poly(pts) + '" fill="#cbbd9e" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + '<path d="' + poly(pts) + '" fill="url(#wdv)" opacity=".6"/>';
  for (i = 0; i < n; i++) { var sx = x + i * sw, sy = y + (i + 1) * sh; out += line([[sx, sy], [sx + sw, sy]], "#fff", 2.4, ' opacity=".5"') + hatchBand([[sx + 3, sy + 8], [sx + 3, sy + sh + 4]], 6, .6); }
  return out;
}
// a tray seen from the side with three glasses of juice; tilt in degrees; spill 0..1 drops flying off the front
function tray(cx, cy, s, tilt, spill) {
  var t = now(), out = "";
  out += solid([[-70, 0], [70, 0], [74, 6], [-74, 6]], "#b07a44", 1.6) + line([[-70, 1], [70, 1]], "#e0b07c", 1.2);
  [-40, 0, 40].forEach(function (gx, i) { var w = alive(t, i, 2.5, 7) * (spill ? 1 : .3);
    out += G('rotate(' + f(w) + ' ' + gx + ' 0)', clipTo([[gx - 13, -40], [gx + 13, -40], [gx + 10, 0], [gx - 10, 0]], '<rect x="' + (gx - 15) + '" y="' + f(-30 + w) + '" width="30" height="40" fill="#f0a23a"/>') + shape([[gx - 13, -40], [gx + 13, -40], [gx + 10, 0], [gx - 10, 0]], "none", 1.6) + line([[gx - 9, -36], [gx - 7, -4]], "#fff", 2, ' opacity=".55"')); });
  if (spill) for (var d = 0; d < 5; d++) { var u = ((t * .9 + d * .2) % 1); out += '<path d="M' + f(52 + u * 50 + d * 4) + ' ' + f(-40 + u * u * 120 - d * 3) + ' q4 -6 6 0 q-1 6 -6 5 q-4 -1 0 -5 Z" fill="#f0a23a" stroke="' + INK + '" stroke-width=".8" opacity="' + f(spill * (1 - u)) + '"/>'; }
  return place(cx, cy, s, out, tilt);
}

// ─────────────────────────────────────────── the crash barrier ───────────────────────────────────────────
// a frontal-crash test block in side view: the concrete mass with its stencil, the aluminium honeycomb face
function barrier(x, y, h) {
  var out = solidD(poly([[x, y - h], [x + 120, y - h], [x + 120, y], [x, y]]), "#b3ab9b", 2.4, "wdv") + hatchBand([[x + 110, y - h + 10], [x + 110, y - 10]], 14, .7);
  for (var c = 0; c < 6; c++) out += line([[x + 8 + rnd(c) * 100, y - h + 8 + rnd(c + 9) * (h - 20)], [x + 14 + rnd(c) * 100, y - h + 14 + rnd(c + 9) * (h - 20)]], INK, 1, ' opacity=".4"');
  out += solidD(poly([[x - 26, y - h * .75], [x, y - h * .75], [x, y - 20], [x - 26, y - 20]]), "#cfd5d9", 2);
  for (var i = 0; i < 10; i++) for (var j = 0; j < 3; j++) out += '<path d="M' + f(x - 22 + j * 8) + ' ' + f(y - h * .75 + 6 + i * 11) + ' l4 -3 l4 3 l0 5 l-4 3 l-4 -3 Z" fill="none" stroke="#7f888f" stroke-width=".8"/>';
  for (var k = 0; k < 4; k++) out += rect(x + 20, y - h + 30 + k * 34, 80, 16, k % 2 ? "#f2c230" : "#1d1d1d", 1);
  return out;
}

// ─────────────────────────────────────────── the people chart ───────────────────────────────────────────
// ten people standing in a row (the shared person kit, small): n of them men, the rest women; the men can light up
function people(x, y, w, n, o) {
  o = o || {}; var t = now(), out = "", gap = w / 10, s = o.s || .3;
  for (var i = 0; i < 10; i++) { var man = i < n, br = (Math.sin(t * 1.5 + i) + 1) / 2;
    var oo = { x: x + gap * (i + .5), s: s, breath: br, outfit: man ? { base: "casual", colors: { shirt: o.lit ? "#d27a55" : "#8c97a3", shirtD: o.lit ? "#a85a3a" : "#6c7783" } } : { base: "womanCasual", colors: { shirt: "#c3b6a6", shirtD: "#a29584" } }, face: { mouth: o.sad && man ? "frown" : "neutral", eyes: 1 } };
    oo.y = PERSON.frontHipY(oo, y); out += PERSON.front(oo).svg; }
  return out;
}

return { DEFS: DEFS, C: C, sedan: sedan, wheel: wheel, road: road, cluster: cluster, wheelFront: wheelFront, buckle: buckle, bottle: bottle, glass: glass, dummy: dummy, target: target,
  stairs: stairs, tray: tray, barrier: barrier, people: people, place: place, line: line, shape: shape, solid: solid, clipTo: clipTo, txt: txt, rect: rect, circ: circ, G: G, CR: CR, rnd: rnd, alive: alive, hatchBand: hatchBand };
})();
