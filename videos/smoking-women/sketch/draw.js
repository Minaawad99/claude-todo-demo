/* «السيجارة والست» — the episode's own drawings, in the locked «البروتين» hand (videos/_templates/DRAWING.md): solid fills
   with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real
   shapes traced from the pictures in refs/SOURCES.md (outlines in traces.js), every inner part drawn, living things moving.
   Builds on the shared helpers of KH (videos/keratin-hair/sketch/draw.js + draw2.js: CR, solid, vol, lock, smoke…).
   Each drawing works in its own units and is placed with (x, y, s). */
var SW = (function () {
var K = KH, f = K.f, rnd = K.rnd, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, place = K.place, G = K.G, CR = K.CR, clipTo = K.clipTo, hatchBand = function (pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#khh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; };
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", RED = "#c3203a";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
var UID = 0; function uid(p) { return p + (++UID); }
function circ(cx, cy, r, fill, sw, ex) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function boxPts(x, y, w, h, r) { r = r || 0; return [[x + r, y], [x + w - r, y], [x + w, y + r], [x + w, y + h - r], [x + w - r, y + h], [x + r, y + h], [x, y + h - r], [x, y + r]]; }
function shadow(cx, cy, rx, ry, op) { return ell(cx, cy, rx, ry, '#2a2016', 0, ' opacity="' + (op || .18) + '" filter="url(#khsoft)"'); }
function T(arr, s, dx, dy) { return arr.map(function (p) { return [p[0] * s + (dx || 0), p[1] * s + (dy || 0)]; }); }

var DEFS3 = '<defs>' +
  '<linearGradient id="swHair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a160c"/><stop offset=".45" stop-color="#7a4a26"/><stop offset="1" stop-color="#3a2010"/></linearGradient>' +
  '<linearGradient id="swPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#f4f2ee"/><stop offset=".75" stop-color="#d9d5cc"/><stop offset="1" stop-color="#b9b3a7"/></linearGradient>' +
  '<linearGradient id="swCork" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c27a"/><stop offset=".4" stop-color="#d99a48"/><stop offset=".8" stop-color="#b8742c"/><stop offset="1" stop-color="#8f5620"/></linearGradient>' +
  '<radialGradient id="swEmber" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3a0"/><stop offset=".35" stop-color="#ffb02e"/><stop offset=".7" stop-color="#e2461b"/><stop offset="1" stop-color="#7a1608"/></radialGradient>' +
  '<radialGradient id="swGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset=".5" stop-color="#ff7a2a" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="swAsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6d3cd"/><stop offset=".5" stop-color="#9c9890"/><stop offset="1" stop-color="#5e5a54"/></linearGradient>' +
  '<linearGradient id="swChrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d747a"/><stop offset=".2" stop-color="#e9edf0"/><stop offset=".45" stop-color="#a7afb5"/><stop offset=".7" stop-color="#f6f8f9"/><stop offset="1" stop-color="#5d6469"/></linearGradient>' +
  '<linearGradient id="swPlastic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a0f22" stop-opacity=".95"/><stop offset=".22" stop-color="#e0405c" stop-opacity=".78"/><stop offset=".5" stop-color="#c3203a" stop-opacity=".7"/><stop offset=".85" stop-color="#8e1228" stop-opacity=".9"/><stop offset="1" stop-color="#5a0a18"/></linearGradient>' +
  '<linearGradient id="swFluid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8b2a8" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#e8b2a8" stop-opacity=".2"/></linearGradient>' +
  '<radialGradient id="swFlameO" cx=".5" cy=".75" r=".6"><stop offset="0" stop-color="#fff6c4"/><stop offset=".45" stop-color="#ffc23a"/><stop offset=".8" stop-color="#ff7a1c" stop-opacity=".85"/><stop offset="1" stop-color="#e8451a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="swFlameB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd2ff"/><stop offset="1" stop-color="#2f6ed8" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="swPack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f5f0"/><stop offset=".6" stop-color="#e8e4da"/><stop offset="1" stop-color="#c9c3b6"/></linearGradient>' +
  '<linearGradient id="swFoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f1e6"/><stop offset=".3" stop-color="#b9b4a7"/><stop offset=".55" stop-color="#fbfaf5"/><stop offset=".8" stop-color="#a49f92"/><stop offset="1" stop-color="#e6e2d6"/></linearGradient>' +
  '<radialGradient id="swHeart" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#f0a08c"/><stop offset=".45" stop-color="#d7604f"/><stop offset=".85" stop-color="#a8352c"/><stop offset="1" stop-color="#7c2019"/></radialGradient>' +
  '<linearGradient id="swAorta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f1f1f"/><stop offset=".35" stop-color="#e0473c"/><stop offset=".6" stop-color="#ff8070"/><stop offset="1" stop-color="#9c2424"/></linearGradient>' +
  '<linearGradient id="swVein" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e3f7a"/><stop offset=".4" stop-color="#3f74c4"/><stop offset=".65" stop-color="#7fa8e6"/><stop offset="1" stop-color="#22488a"/></linearGradient>' +
  '<radialGradient id="swRBC" cx=".4" cy=".38" r=".65"><stop offset="0" stop-color="#ff7d6e"/><stop offset=".6" stop-color="#d23a33"/><stop offset="1" stop-color="#8a1a18"/></radialGradient>' +
  '<radialGradient id="swRBCd" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a82420"/><stop offset="1" stop-color="#d84a40" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="swDopa" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7c2"/><stop offset=".45" stop-color="#ffd54a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb800" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="swWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f0" stop-opacity=".75"/><stop offset="1" stop-color="#6fa6c8" stop-opacity=".85"/></linearGradient>' +
  '<linearGradient id="swGlassX" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".12" stop-color="#fff" stop-opacity=".65"/><stop offset=".22" stop-color="#fff" stop-opacity=".1"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/><stop offset=".93" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>' +
  '<linearGradient id="swTea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5541c"/><stop offset="1" stop-color="#5c2208"/></linearGradient>' +
  '<linearGradient id="swGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6420"/><stop offset=".3" stop-color="#e8c46a"/><stop offset=".55" stop-color="#fff1b8"/><stop offset=".8" stop-color="#c89a3a"/><stop offset="1" stop-color="#7a561a"/></linearGradient>' +
  '<linearGradient id="swBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3a14"/><stop offset=".25" stop-color="#c58a3a"/><stop offset=".5" stop-color="#f2cf86"/><stop offset=".75" stop-color="#a86e28"/><stop offset="1" stop-color="#4a2e10"/></linearGradient>' +
  '<linearGradient id="swBaseGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d1a24"/><stop offset=".3" stop-color="#2a4a5e"/><stop offset=".55" stop-color="#4f7d96"/><stop offset=".8" stop-color="#1d3646"/><stop offset="1" stop-color="#0a141c"/></linearGradient>' +
  '<radialGradient id="swCoal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#ff7a24"/><stop offset="1" stop-color="#8a1e08"/></radialGradient>' +
  '<radialGradient id="swOvary" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffe7dc"/><stop offset=".6" stop-color="#f2b9a6"/><stop offset="1" stop-color="#c98670"/></radialGradient>' +
  '<radialGradient id="swFoll" cx=".4" cy=".38" r=".6"><stop offset="0" stop-color="#fffdf2"/><stop offset=".7" stop-color="#f7e9c8"/><stop offset="1" stop-color="#d9b98a"/></radialGradient>' +
  '<linearGradient id="swUterus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6b0a4"/><stop offset=".5" stop-color="#e2877a"/><stop offset="1" stop-color="#b85a50"/></linearGradient>' +
  '<linearGradient id="swBone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3dc"/><stop offset=".55" stop-color="#ead9ae"/><stop offset="1" stop-color="#c4a873"/></linearGradient>' +
  '<radialGradient id="swLung" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffd0c4"/><stop offset=".55" stop-color="#f09a8c"/><stop offset="1" stop-color="#c0635a"/></radialGradient>' +
  '<radialGradient id="swLungD" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#8a6a62"/><stop offset=".55" stop-color="#5a4440"/><stop offset="1" stop-color="#2e2422"/></radialGradient>' +
  '<radialGradient id="swBrain" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f8cfc2"/><stop offset=".6" stop-color="#e3a596"/><stop offset="1" stop-color="#b87264"/></radialGradient>' +
  '<linearGradient id="swDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3d6"/><stop offset="1" stop-color="#f1c9b8"/></linearGradient>' +
  '<linearGradient id="swFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e08a"/><stop offset="1" stop-color="#e2b84a"/></linearGradient>' +
  '<linearGradient id="swPatch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6efe4"/><stop offset=".6" stop-color="#e6dccb"/><stop offset="1" stop-color="#c9bba3"/></linearGradient>' +
  '<linearGradient id="swSeat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6f9a"/><stop offset="1" stop-color="#1f3f5e"/></linearGradient>' +
  '</defs>';

// ════════ A CIGARETTE (after the close-up photo img/cig.jpg): cork-pattern tipping paper over the filter with its speckles and
//  the thin gold ring, white paper with the seam and laid lines, the burning end: a black char ring, a glowing ember that
//  breathes, grey ash with cracks; o.L length, o.w width, o.burn (0..1 how much is smoked), o.lit, o.ash. Local: the filter
//  end at 0,0, the tip toward +x. ══
function cigarette(x, y, s, rot, o) {
  o = o || {}; var L = o.L || 300, w = o.w || 22, r = w / 2, t = now(), burn = o.burn || 0, Lt = L * (1 - burn * .6), fl = L * .3, out = "", id = uid("swcg");
  // drop shadow
  out += '<path d="M6 ' + (r + 6) + ' L' + f(Lt + 4) + ' ' + (r + 6) + '" stroke="#2a2016" stroke-width="' + f(w * .6) + '" opacity=".14" stroke-linecap="round" filter="url(#khsoft)"/>';
  // paper body
  out += rect(fl - 2, -r, Lt - fl + 2, w, "url(#swPaper)", 0);
  for (var i = 0; i < Math.floor((Lt - fl) / 7); i++) out += '<path d="M' + f(fl + 4 + i * 7) + ' ' + f(-r + 1) + ' V' + f(r - 1) + '" stroke="#c9c3b6" stroke-width=".6" opacity=".45"/>';   // laid lines
  out += '<path d="M' + f(fl) + ' ' + f(-r * .35) + ' H' + f(Lt) + '" stroke="#e2ded4" stroke-width="1.2" opacity=".9"/>' + '<path d="M' + f(fl) + ' ' + f(-r * .55) + ' H' + f(Lt) + '" stroke="#fff" stroke-width="2" opacity=".9"/>';   // seam + shine
  // the cork tipping paper with speckles
  out += '<clipPath id="' + id + '"><rect x="0" y="' + (-r) + '" width="' + fl + '" height="' + w + '"/></clipPath>' + rect(0, -r, fl, w, "url(#swCork)", 0) +
    '<g clip-path="url(#' + id + ')">';
  for (i = 0; i < Math.floor(fl * w / 26); i++) { var sx = rnd(i * 3.1 + 1) * fl, sy = -r + rnd(i * 7.3 + 2) * w; out += ell(sx, sy, 1.2 + rnd(i) * 2.4, .8 + rnd(i * 2) * 1.2, i % 3 ? "#9b5a1e" : "#fbe2b0", 0, ' opacity="' + f(.45 + rnd(i * 5) * .4) + '" transform="rotate(' + f(rnd(i * 9) * 180) + ' ' + f(sx) + ' ' + f(sy) + ')"'); }
  out += '</g>' + '<path d="M2 ' + f(-r * .55) + ' H' + f(fl - 2) + '" stroke="#fff" stroke-width="2.2" opacity=".45"/>';
  out += rect(fl - 5, -r, 3.2, w, "url(#swGold)", 0) + '<path d="M' + f(fl - 9) + ' ' + f(-r) + ' V' + r + '" stroke="#e7c27a" stroke-width="1" opacity=".8"/>';
  // the filter's open end: a cream disc of fibres
  out += ell(0, 0, r * .3, r, "#f4ecd6", 1.6) + ell(0, 0, r * .18, r * .7, "#e9dcbc", 0);
  // the outline
  out += '<path d="M0 ' + (-r) + ' H' + f(Lt) + ' M0 ' + r + ' H' + f(Lt) + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.lit !== false) {
    var ash = o.ash == null ? 26 : o.ash, br = .75 + .25 * Math.sin(t * 2.6) + (o.puff ? .3 : 0);
    // char ring, ember, ash
    out += rect(Lt - 6, -r, 8, w, "#3a2418", 0) + '<path d="M' + f(Lt - 8) + ' ' + f(-r) + ' q3 ' + f(w / 2) + ' 0 ' + w + '" stroke="#5a3a22" stroke-width="2" fill="none"/>';
    out += ell(Lt + 4, 0, 26 * br, 22 * br, "url(#swGlow)", 0);
    out += '<path d="M' + f(Lt - 2) + ' ' + f(-r) + ' Q' + f(Lt + 12) + ' ' + f(-r * .7) + ' ' + f(Lt + 12) + ' 0 Q' + f(Lt + 12) + ' ' + f(r * .7) + ' ' + f(Lt - 2) + ' ' + r + ' Z" fill="url(#swEmber)" opacity="' + f(.75 + .25 * br) + '"/>';
    if (ash > 0) { var ap = [[Lt + 6, -r + 1], [Lt + ash * .5, -r - 1], [Lt + ash, -r + 2], [Lt + ash + 4, 0], [Lt + ash, r - 2], [Lt + ash * .5, r + 1], [Lt + 6, r - 1]];
      out += solid(ap, "url(#swAsh)", 1.6, 'khs');
      for (i = 0; i < 6; i++) out += '<path d="M' + f(Lt + 8 + i * ash / 6) + ' ' + f(-r + 2 + rnd(i) * 4) + ' l' + f(2 - rnd(i * 3) * 4) + ' ' + f(6 + rnd(i * 2) * 6) + '" stroke="#4a4640" stroke-width="1" opacity=".6"/>';
      out += ell(Lt + 10, 0, ash * .25, r * .5, "#ff7a2a", 0, ' opacity="' + f(.35 * br) + '" filter="url(#khSm2)"'); }
  }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out);
}
function tipOf(x, y, s, rot, o) { o = o || {}; var L = (o.L || 300) * (1 - (o.burn || 0) * .6) + (o.ash == null ? 26 : o.ash), a = (rot || 0) * Math.PI / 180; return [x + Math.cos(a) * L * s, y + Math.sin(a) * L * s]; }

// ════════ A CLEAR LIGHTER (the cheap disposable kind sold at every kiosk): the tinted see-through body with the butane level and
//  its fill tube, the chrome hood with two rows of vents, the knurled spark wheel, the red thumb lever, the flint, the
//  flame (blue root, yellow core, orange tongue) that flickers. Local: the base at 0,0, up is -y; height 190. ══
function lighter(x, y, s, rot, o) {
  o = o || {}; var t = now(), out = "", W = 56, H = 150, id = uid("swl");
  var body = [[-W / 2 + 6, 0], [W / 2 - 6, 0], [W / 2, -8], [W / 2, -H + 6], [W / 2 - 4, -H], [-W / 2 + 4, -H], [-W / 2, -H + 6], [-W / 2, -8]];
  out += shadow(4, 4, W * .7, 8, .2);
  out += '<path d="' + CR(body, true, .3) + '" fill="url(#swPlastic)"/>';
  // fluid inside, its meniscus moving a little, the fill tube, bubbles
  var lv = -H * .55 + Math.sin(t * 1.5) * 2;
  out += clipTo(body, '<rect x="' + (-W / 2) + '" y="' + f(lv) + '" width="' + W + '" height="' + f(-lv) + '" fill="url(#swFluid)"/><path d="M' + (-W / 2) + ' ' + f(lv) + ' Q0 ' + f(lv + 4) + ' ' + (W / 2) + ' ' + f(lv) + '" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>' +
    '<rect x="-3" y="' + (-H + 2) + '" width="6" height="' + (H - 10) + '" fill="#f6d6da" opacity=".6" stroke="#7a0f22" stroke-width=".8"/>' +
    [0, 1, 2].map(function (i) { var by = -10 - ((t * 18 + i * 22) % (-lv - 10)); return circ(-12 + i * 10, by, 2.2, "#fff", 0, ' opacity=".6"'); }).join('') +
    '<rect x="' + (-W / 2 + 6) + '" y="' + (-H + 4) + '" width="7" height="' + (H - 12) + '" fill="#fff" opacity=".35"/>');
  out += '<path d="' + CR(body, true, .3) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // the chrome hood
  var hood = [[-W / 2 + 2, -H], [W / 2 - 2, -H], [W / 2 - 2, -H - 34], [W / 2 - 10, -H - 40], [-W / 2 + 6, -H - 40], [-W / 2 + 2, -H - 34]];
  out += solid(hood, "url(#swChrome)", 2);
  for (var row = 0; row < 2; row++) for (var i = 0; i < 5; i++) out += ell(-18 + i * 9 + row * 4, -H - 12 - row * 12, 2.6, 3.4, "#2a2016", 0, ' opacity=".85"');
  // the spark wheel and flint, the thumb lever (fork) below it
  out += rect(-W / 2 - 4, -H - 52, 26, 18, "#8d969d", 1.8, 8) + ''; for (i = 0; i < 9; i++) out += '<path d="M' + f(-W / 2 - 2 + i * 2.8) + ' ' + (-H - 51) + ' v16" stroke="#3a3f44" stroke-width="1"/>';
  out += rect(-W / 2 - 4, -H - 52, 26, 5, "#fff", 0, 2, ' opacity=".45"');
  out += solid([[-4, -H - 38], [18, -H - 38], [24, -H - 46], [22, -H - 56], [2, -H - 54], [-6, -H - 46]], "#c3203a", 1.8);
  // the gas nozzle
  out += rect(14, -H - 50, 8, 12, "#b9c0c5", 1.4, 2);
  if (o.flame !== false) {
    var fx = 18, fy = -H - 52, k = 1 + .08 * Math.sin(t * 13) + .06 * Math.sin(t * 7.3), sw = Math.sin(t * 5) * 4;
    out += ell(fx, fy - 40 * k, 30, 52 * k, "url(#swGlow)", 0);
    out += '<path d="M' + (fx - 13) + ' ' + fy + ' C' + (fx - 20) + ' ' + f(fy - 30) + ' ' + f(fx - 6 + sw) + ' ' + f(fy - 62 * k) + ' ' + f(fx + sw * 1.6) + ' ' + f(fy - 88 * k) + ' C' + f(fx + 8 + sw) + ' ' + f(fy - 60 * k) + ' ' + (fx + 20) + ' ' + f(fy - 30) + ' ' + (fx + 13) + ' ' + fy + ' Z" fill="url(#swFlameO)"/>';
    out += '<path d="M' + (fx - 7) + ' ' + fy + ' C' + (fx - 10) + ' ' + f(fy - 18) + ' ' + f(fx - 2 + sw * .5) + ' ' + f(fy - 36 * k) + ' ' + f(fx + sw * .8) + ' ' + f(fy - 50 * k) + ' C' + f(fx + 4) + ' ' + f(fy - 34 * k) + ' ' + (fx + 10) + ' ' + f(fy - 18) + ' ' + (fx + 7) + ' ' + fy + ' Z" fill="#fffbe0" opacity=".9"/>';
    out += ell(fx, fy - 6, 10, 9, "url(#swFlameB)", 0);
  }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out);
}

// polygon helpers with sharp corners (boxes, packs, frames): fill, the volume gradient, the «solid» rim filter, the outline
function pd(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function psolid(pts, fill, sw, id) { var d = pd(pts); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'khs') + ')"/><path d="' + d + '" fill="#000" filter="url(#khsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
// ════════ A PACK OF 20 (after img/pack.jpg): the white flip-top box, its lid hinged back, the silver foil torn open, the
//  filters of the cigarettes standing in two rows, the warning panel with the picture on the front. o.n cigarettes left,
//  o.open. Local: the front's bottom-left at 0,0, front 150 × 220, side 40 deep. ══
function pack(x, y, s, o) {
  o = o || {}; var out = "", n = o.n == null ? 20 : o.n, Wd = 150, H = 220, dx = 30, dy = -22, op = o.open !== false, top = op ? -H + 34 : -H;
  out += shadow(Wd * .6, 4, Wd * .8, 12, .22);
  if (op) {
    // the lid flipped back (its inside lighter), behind the cigarettes
    out += psolid([[0 + 4, -H], [Wd + dx, -H + dy], [Wd + dx + 6, -H + dy - 70], [10, -H - 72]], "#e9e4d8", 2);
    out += line([[12, -H - 60], [Wd + dx, -H + dy - 58]], "#c9c3b6", 2);
    // the cigarettes standing in the pack (filters up), back row then front row, a few gone
    for (var row = 0; row < 2; row++) for (var i = 0; i < 7; i++) { var idx = row * 7 + i; if (idx >= n) continue;
      var cx = 14 + i * 20 + (1 - row) * dx * .5, cy = -H + 6 - (1 - row) * 10 - (idx % 4 === 1 ? 26 : 0) + (rnd(idx) - .5) * 6;
      out += rect(cx - 9, cy, 18, 46, "url(#swCork)", 1.5) + ell(cx, cy, 9, 3.6, "#f4ecd6", 1.4) + ell(cx, cy, 5, 2, "#e6d8b6", 0);
      for (var k = 0; k < 6; k++) out += circ(cx - 6 + rnd(idx * 9 + k) * 12, cy + 7 + rnd(idx * 7 + k) * 34, 1.1, "#9b5a1e", 0, ' opacity=".6"');
      out += rect(cx - 9, cy + 38, 18, 3, "url(#swGold)", 0); }
    // the torn silver foil round them
    out += '<path d="M0 ' + (top + 4) + ' L' + Wd + ' ' + (top + 4) + ' L' + (Wd + dx) + ' ' + (top + dy) + ' L' + (Wd + dx - 6) + ' ' + (top + dy - 18) + ' L' + (Wd * .78) + ' ' + (top - 8) + ' L' + (Wd * .6) + ' ' + (top - 16) + ' L' + (Wd * .38) + ' ' + (top - 4) + ' L' + (Wd * .16) + ' ' + (top - 18) + ' L2 ' + (top - 6) + ' Z" fill="url(#swFoil)" stroke="' + INK + '" stroke-width="1.5"/>';
    for (i = 0; i < 8; i++) out += line([[Wd * i / 8 + 6, top + 2], [Wd * i / 8 + 10, top - 8 - rnd(i) * 6]], "#8d887c", 1, ' opacity=".6"');
  }
  // the side and the front
  out += psolid([[Wd, 0], [Wd + dx, dy], [Wd + dx, top + dy], [Wd, top]], "#d4cdbd", 2);
  out += psolid([[0, 0], [Wd, 0], [Wd, top], [0, top]], "url(#swPack)", 2.2);
  if (op) out += psolid([[0, top], [Wd, top], [Wd, top + 18], [0, top + 18]], "#f6f3ec", 1.6);   // the inner collar's edge
  // the warning: a black panel with a picture of sick lungs, the words above
  out += rect(12, -122, Wd - 24, 104, "#1d1b19", 0, 4) + rect(18, -116, Wd - 36, 92, "#4a3f3a", 0, 2);
  out += '<path d="M' + (Wd / 2 - 4) + ' -102 q-30 6 -32 44 q4 22 26 16 z" fill="#3a2e2a" stroke="#7a6a64" stroke-width="1.4"/><path d="M' + (Wd / 2 + 4) + ' -102 q30 6 32 44 q-4 22 -26 16 z" fill="#2e2422" stroke="#7a6a64" stroke-width="1.4"/><path d="M' + (Wd / 2) + ' -112 v20" stroke="#8a7a74" stroke-width="5"/>';
  for (i = 0; i < 9; i++) out += circ(Wd / 2 - 24 + rnd(i * 3) * 48, -80 + rnd(i * 5) * 30, 1.6 + rnd(i) * 2, "#111", 0, ' opacity=".7"');
  out += rect(12, -164, Wd - 24, 34, "#bd552f", 0, 3) + '<text x="' + (Wd / 2) + '" y="-140" text-anchor="middle" style="font:800 17px \'Noto Sans Arabic\';fill:#fff">التدخين يقتل</text>';
  out += line([[6, -8], [6, top + 6]], "#fff", 4, ' opacity=".5"');
  return place(x, y, s, out);
}

// ════════ THE HOOK (after img/woman-light.jpg): a woman lighting a cigarette, close up: her face from the person kit (eyes
//  half closed on the flame), the cigarette in her lips, the clear lighter in her hand, the flame on the tip, the ember
//  catching, smoke curling up over the face, her hair strand by strand; the pack on the table below. o.light 0..1 ══
function hookScene(o) {
  o = o || {}; var t = now(), out = "", s = 5.2, cx = 300, cy = 300, lit = o.light == null ? 1 : o.light;
  var W = { base: "womanCasual", colors: { shirt: "#24303d", shirtD: "#141c26", hair: "#2a1a12", hairL: "#6a4430", lip: "#b14a55" } };
  var P = PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: W, face: { eyes: o.eyes == null ? .42 : o.eyes, mouth: "neutral", look: [.35, .7], brows: o.brows || "neutral" }, head: { turn: .25, tilt: -4 }, breath: .4 });
  var hd = P.joints.head, mx = hd[0] + 15, my = hd[1] + 78;
  // a café wall behind, out of focus
  out += '<rect x="0" y="0" width="640" height="786" fill="#e6dcc6"/>' + [[90, 120, 70], [560, 200, 90], [520, 620, 80], [60, 560, 60]].map(function (b, i) { return circ(b[0], b[1], b[2], i % 2 ? "#f3d9a4" : "#d9c7a6", 0, ' opacity=".55" filter="url(#khblur)"'); }).join('');
  out += P.svg;
  // strand-by-strand hair over the kit's hair, both sides of the face, with a sheen
  out += K.lock([[hd[0] - 70, hd[1] - 130], [hd[0] - 135, hd[1] + 40], [hd[0] - 150, hd[1] + 300], [hd[0] - 160, hd[1] + 470]], 60, 110, 130, { seed: 31, shine: [.12, .3], ragged: .04, sheen: .35, waves: 3, wave: .25 });
  out += K.lock([[hd[0] + 80, hd[1] - 120], [hd[0] + 140, hd[1] + 40], [hd[0] + 150, hd[1] + 300], [hd[0] + 165, hd[1] + 470]], 60, 110, 130, { seed: 32, shine: [.12, .3], ragged: .04, sheen: .35, waves: 3, wave: .25 });
  // the cigarette in the lips, then the lighter and its hand
  var rot = 22, L = 230, tip = tipOf(mx + 4, my, 1, rot, { L: L, ash: lit > .6 ? 6 : 0 });
  out += cigarette(mx + 4, my, 1, rot, { L: L, w: 18, lit: lit > .2, ash: lit > .6 ? 6 : 0, puff: 1 });
  out += line([[mx - 6, my - 2], [mx + 8, my + 1]], "#8c3a44", 3);   // the lips close on the filter
  var ls = 1.15, lx = tip[0] - 18 * ls + 4, ly = tip[1] + 196 * ls;
  var hh = PERSON.handHold({ x0: lx - 30 * ls, y0: ly - 132 * ls, x1: lx + 30 * ls, y1: ly + 2 }, .95, { sleeve: "#24303d", colors: { skin: "#e0a98a", skinD: "#c07f62" } });
  // the flame's warm light on her chin, cheek and hand
  out += circ(tip[0] - 20, tip[1] - 10, 150, "url(#swGlow)", 0, ' opacity="' + f(.55 * lit) + '" style="mix-blend-mode:screen"');
  out += hh.back + lighter(lx, ly, ls, 0, { flame: lit > .05 }) + hh.front;
  // red polish on the visible nails, a small gold hoop at the ear
  out += '<path d="M' + f(hd[0] + 92) + ' ' + f(hd[1] + 40) + ' a9 12 0 1 0 1 0" stroke="url(#swGold)" stroke-width="3.5" fill="none"/>';
  // red nail polish on the thumb and fingertips
  out += smokeUp([[tip[0], tip[1] - 10]], 300, { n: 5, op: .55 * lit, drift: -60 });
  out += smokeUp([[mx + 60, my - 40], [mx - 40, my - 60]], 260, { n: 4, op: .3, drift: 40 });
  return { svg: out, mouth: [mx, my], tip: tip, head: hd };
}
// smoke that rises in soft grey-white ribbons from points (wider and fainter as it climbs)
function smokeUp(src, H, o) {
  o = o || {}; var t = now(), out = "", n = o.n || 5;
  for (var i = 0; i < n; i++) { var p = src[i % src.length], ph = t * (.6 + rnd(i) * .4) + i * 1.9, h = H * (.6 + rnd(i * 3) * .4), pts = [];
    for (var k = 0; k <= 10; k++) { var u = k / 10; pts.push([p[0] + Math.sin(u * 6 + ph) * (6 + u * 40) + u * (o.drift || 0), p[1] - u * h]); }
    out += '<path d="' + CR(pts, false) + '" stroke="#f7f5f1" stroke-width="' + f(10 + rnd(i) * 12) + '" fill="none" stroke-linecap="round" opacity="' + f((o.op || .5) * (.6 + rnd(i * 7) * .4)) + '" filter="url(#khSm)"/>' +
      '<path d="' + CR(pts, false) + '" stroke="#bdb8ae" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="' + f((o.op || .5) * .8) + '" filter="url(#khSm1)"/>'; }
  return out;
}

// ════════ THE HEART (traced from img/heart.jpg, in its pixels: SWT.heart, inner parts read off the --grid close-up): the
//  ventricles with their muscle fibres and gloss, the interventricular groove, the right atrium and the left atrial
//  appendage with their wrinkled walls, the aorta arching with its three branches, the pulmonary trunk crossing in front,
//  the superior and inferior venae cavae, the pulmonary veins, the coronary arteries and veins branching over the surface;
//  o.beat (0..1, else it beats by itself), o.fast (a racing beat), o.sick (narrowed coronaries). Placed at its centre. ══
function cyl(a, b, w, fill, cap) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2;
  var P = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]];
  return psolid(P, fill, 2.2) + '<path d="M' + f(a[0] + nx * .5) + ' ' + f(a[1] + ny * .5) + ' L' + f(b[0] + nx * .5) + ' ' + f(b[1] + ny * .5) + '" stroke="#fff" stroke-width="' + f(w * .14) + '" opacity=".45" stroke-linecap="round"/>' +
    '<ellipse cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" rx="' + f(w / 2) + '" ry="' + f(w * .22) + '" transform="rotate(' + f(Math.atan2(dy, dx) * 180 / Math.PI + 90) + ' ' + f(b[0]) + ' ' + f(b[1]) + ')" fill="' + (cap || "#5a1010") + '" stroke="' + INK + '" stroke-width="2"/>'; }
function vessel(pts, col, w, hi) { return line(pts, INK, w + 2.6) + line(pts, col, w) + line(pts, hi || "#fff", Math.max(1, w * .28), ' opacity=".55"'); }
function heart(x, y, s, o) {
  o = o || {}; var t = now(), rate = o.fast ? 2.4 : 1.1, ph = (t * rate) % 1, beat = o.beat == null ? Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 5) : o.beat, sc = 1 + beat * .04, out = "";
  out += shadow(210, 615, 190, 22, .2);
  out += '<path d="' + CR(SWT.heart, true) + '" fill="#6e1a16" stroke="' + INK + '" stroke-width="3"/>';
  // pulmonary veins (red here) and the small caval branches, behind
  out += cyl([300, 196], [385, 192], 24, "url(#swAorta)") + cyl([300, 240], [395, 248], 26, "url(#swAorta)") + cyl([80, 176], [28, 172], 22, "url(#swAorta)") + cyl([80, 216], [28, 214], 22, "url(#swAorta)");
  out += cyl([95, 100], [45, 98], 20, "url(#swVein)", "#0d2a5a") + cyl([95, 136], [42, 134], 20, "url(#swVein)", "#0d2a5a");
  // superior vena cava, inferior vena cava, the descending aorta below
  out += psolid([[64, 30], [102, 26], [108, 120], [114, 214], [70, 222], [62, 120]], "url(#swVein)", 2.4) + ell(83, 28, 20, 8, "#0d2a5a", 2);
  out += psolid([[40, 412], [96, 410], [98, 550], [40, 552]], "url(#swVein)", 2.4) + ell(69, 551, 29, 7, "#0d2a5a", 2);
  out += psolid([[162, 540], [220, 540], [220, 616], [162, 616]], "url(#swAorta)", 2.4) + ell(191, 616, 29, 7, "#5a1010", 2);
  // the aorta: ascending, the arch, three branches on top
  out += cyl([182, 60], [182, 18], 30, "url(#swAorta)") + cyl([226, 58], [230, 14], 28, "url(#swAorta)") + cyl([258, 70], [270, 30], 26, "url(#swAorta)");
  out += K.solid([[132, 280], [116, 190], [122, 112], [150, 64], [196, 44], [246, 48], [282, 80], [296, 132], [292, 200], [266, 196], [264, 134], [240, 98], [200, 92], [174, 112], [166, 170], [176, 280]], "url(#swAorta)", 2.4, 'khs');
  out += '<path d="M138 250 Q126 150 170 80 Q210 58 250 64" stroke="#ffb0a0" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round" filter="url(#khSm1)"/>';
  // the ventricles (they beat)
  var V = [[48, 392], [62, 330], [120, 292], [250, 276], [332, 300], [384, 352], [392, 452], [372, 522], [332, 562], [280, 586], [240, 580], [170, 560], [110, 522], [70, 462]];
  var vin = K.solid(V, "url(#swHeart)", 2.6) + clipTo(V,
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return line([[70 + i * 30, 300 + i * 4], [100 + i * 30, 420], [80 + i * 34, 560]], "#9c3328", 1.2, ' opacity=".35"'); }).join('') +
    hatchBand([[390, 360], [380, 500], [300, 586], [200, 580]], 46, .55) +
    ell(170, 400, 70, 90, "#fff", 0, ' opacity=".22" filter="url(#khSm)"') + ell(330, 400, 36, 70, "#fff", 0, ' opacity=".2" filter="url(#khSm)"') +
    line([[255, 280], [252, 360], [240, 440], [214, 500], [176, 524]], "#7c2019", 5, ' opacity=".7"'));
  out += G('translate(220 430) scale(' + f(sc) + ') translate(-220 -430)', vin);
  // the pulmonary trunk crossing in front
  out += K.solid([[150, 284], [162, 222], [196, 176], [250, 138], [318, 116], [344, 118], [346, 152], [320, 156], [272, 172], [236, 202], [218, 250], [222, 286]], "url(#swVein)", 2.4, 'khs') + ell(342, 135, 9, 18, "#0d2a5a", 2);
  out += '<path d="M168 260 Q180 200 240 160 Q290 134 330 128" stroke="#a8d4ff" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round" filter="url(#khSm1)"/>';
  // the right atrium and the left atrial appendage: pink, wrinkled
  var RA = [[12, 330], [20, 252], [60, 206], [110, 196], [136, 222], [136, 282], [112, 340], [84, 400], [42, 402], [16, 372]];
  var LA = [[232, 222], [262, 176], [312, 170], [346, 200], [346, 262], [330, 296], [290, 302], [252, 284]];
  [RA, LA].forEach(function (P, j) { out += K.solid(P, j ? "#e9a0b2" : "#e48d9f", 2.4) + clipTo(P, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var px = P[0][0] + 20 + rnd(i * 3 + j) * 100, py = P[1][1] + 20 + rnd(i * 5 + j) * 140; return '<path d="M' + f(px) + ' ' + f(py) + ' q8 -6 16 0 q8 6 16 0" stroke="#b5607a" stroke-width="1.4" fill="none" opacity=".6"/>'; }).join('') + hatchBand([[P[3][0], P[3][1]], [P[6][0], P[6][1]]], 26, .4)); });
  // the coronary arteries (red) and cardiac veins (blue) over the surface
  var cn = o.sick ? 2.4 : 5.6;
  out += vessel([[132, 250], [100, 300], [70, 370], [66, 430], [92, 490], [128, 520]], "#d8352a", cn) + vessel([[70, 370], [110, 420], [140, 470]], "#d8352a", cn * .7);
  out += vessel([[254, 282], [258, 340], [250, 400], [234, 456], [206, 500], [170, 524]], "#d8352a", cn) + vessel([[256, 340], [222, 368], [214, 392]], "#d8352a", cn * .65) + vessel([[250, 400], [290, 440], [318, 476]], "#d8352a", cn * .65);
  out += vessel([[262, 290], [300, 300], [354, 300]], "#d8352a", cn * .8) + vessel([[300, 300], [292, 380], [312, 460]], "#d8352a", cn * .6);
  out += vessel([[100, 312], [118, 370], [128, 430]], "#3f7fd4", 4, "#bfe0ff") + vessel([[268, 300], [262, 380], [244, 450], [214, 520]], "#3f7fd4", 4.4, "#bfe0ff") + vessel([[272, 300], [350, 296]], "#3f7fd4", 4, "#bfe0ff") + vessel([[100, 470], [130, 500]], "#3f7fd4", 3, "#bfe0ff");
  if (o.sick) out += [[90, 330], [254, 350], [300, 330]].map(function (p) { return circ(p[0], p[1], 9, "#f2cf5a", 1.6); }).join('');
  out += '<path d="' + CR(SWT.heart, true) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  if (o.fast) out += [0, 1, 2].map(function (i) { var k = (ph + i / 3) % 1; return '<path d="M' + f(400 + k * 50) + ' ' + (360 + i * 40) + ' q14 12 0 26" stroke="' + ORANGE + '" stroke-width="4" fill="none" opacity="' + f(1 - k) + '"/><path d="M' + f(10 - k * 50) + ' ' + (420 + i * 40) + ' q-14 12 0 26" stroke="' + ORANGE + '" stroke-width="4" fill="none" opacity="' + f(1 - k) + '"/>'; }).join('');
  return place(x, y, s, G('translate(-200 -312)', out));
}

return { pd: pd, psolid: psolid, cyl: cyl, vessel: vessel, DEFS: DEFS3, cigarette: cigarette, tipOf: tipOf, lighter: lighter, pack: pack, hookScene: hookScene, smokeUp: smokeUp, heart: heart,
  circ: circ, ell: ell, rect: rect, boxPts: boxPts, shadow: shadow, T: T, uid: uid, now: now, lerp: lerp, clamp: clamp };
})();
