/* «إدمان الإباحية» — the hook drawings (over-detailed on purpose, the user's rule «الهوك تكون تفاصيلها زيادة عن اللزوم»),
   rebuilt from real photos of a man in bed at night lit only by his phone (img/bed-night-*.jpg, refs/SOURCES.md):
   the Cairo window (curtains with their folds and rings, the moon, the city and a minaret), the tufted headboard, the
   pillows and the quilted duvet with their creases, the nightstand with its lamp, digital clock, glass of water, book and
   charger, the wall calendar with the crossed-out days, and the man from the shared person kit, face lit from below.
   Then the close-up of his face in the phone's light. Added to PA. */
(function () {
var Z = PA, solidP = PA.solidP, volP = PA.volP, rectS = PA.rectS, f = Z.f, rnd = Z.rnd, line = Z.line, shape = Z.shape, solid = Z.solid, vol = Z.vol, place = Z.place, G = Z.G, CR = Z.CR, clipTo = Z.clipTo, hatchBand = Z.hatchBand, alive = Z.alive, lerp = Z.lerp, clamp = Z.clamp;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", RED = "#c3203a";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
var MAN = { base: "casual", colors: { shirt: "#5d6b78", shirtD: "#46525e", pants: "#3a3d46", pantsD: "#2a2d34" } };
var DEFS2 = '<defs>' +
  '<linearGradient id="paSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a2e"/><stop offset=".7" stop-color="#1f3250"/><stop offset="1" stop-color="#3b4a63"/></linearGradient>' +
  '<linearGradient id="paSkyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a45"/><stop offset=".75" stop-color="#4e5a7a"/><stop offset="1" stop-color="#b9876a"/></linearGradient>' +
  '<radialGradient id="paPhoneL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e4f1ff" stop-opacity=".95"/><stop offset=".35" stop-color="#9fc6ef" stop-opacity=".45"/><stop offset="1" stop-color="#6f9fd6" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="paLampL" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a6" stop-opacity=".9"/><stop offset=".4" stop-color="#ffc56b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="paMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff9e2" stop-opacity=".9"/><stop offset=".3" stop-color="#e9e3c8" stop-opacity=".35"/><stop offset="1" stop-color="#c9d4e6" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="paNightM" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#777"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="paWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6a44"/><stop offset=".5" stop-color="#7a5233"/><stop offset="1" stop-color="#5a3a22"/></linearGradient>' +
  '<linearGradient id="paCurt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7e8f86"/><stop offset=".5" stop-color="#9aaa9f"/><stop offset="1" stop-color="#6e7f77"/></linearGradient>' +
  '<linearGradient id="paHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d96a3"/><stop offset="1" stop-color="#6b7480"/></linearGradient>' +
  '<linearGradient id="paShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe3c8"/><stop offset=".5" stop-color="#f8f0dc"/><stop offset="1" stop-color="#d9c9a6"/></linearGradient>' +
  '<linearGradient id="paPhoneB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3f4a"/><stop offset=".5" stop-color="#1e2129"/><stop offset="1" stop-color="#2d313b"/></linearGradient>' +
  '<linearGradient id="paGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".2" stop-color="#e8f2f6" stop-opacity=".15"/><stop offset=".8" stop-color="#cfe2ea" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>' +
  '<filter id="paB1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
  '<filter id="paB20" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>' +
  '</defs>';
Z.DEFS += DEFS2;

// ── the window: frame with mullions, the night city (buildings with lit windows, a minaret), moon and stars; curtains ──
function windowNight(x, y, w, h, o) {
  o = o || {}; var t = now(), out = "", i, eve = !o.night;
  var sky = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="url(#' + (eve ? 'paSkyE' : 'paSky') + ')"/>';
  for (i = 0; i < 26; i++) { var sx = rnd(i * 2.3) * w, sy = rnd(i * 4.7) * h * .55, tw = .5 + .5 * Math.sin(t * 2 + i); sky += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(.8 + rnd(i) * 1.1) + '" fill="#fff" opacity="' + f((eve ? .3 : .8) * tw) + '"/>'; }
  var mx = w * .72, my = h * .2; sky += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="46" fill="url(#paMoon)"/><path d="M' + f(mx - 2) + ' ' + f(my - 16) + ' a16 16 0 1 0 14 24 a13 13 0 1 1 -14 -24 z" fill="#fbf3d6" stroke="#c9bf96" stroke-width="1"/>';
  // the city: three rows of blocks, each with windows (some lit), water tanks and dishes on the roofs; a minaret
  var rows = [[.56, "#2b3a52", .5], [.66, "#1f2c40", .75], [.78, "#141d2c", 1]];
  rows.forEach(function (rw, ri) { var bx = -10, k = 0; while (bx < w) { var bw = 28 + rnd(ri * 50 + k) * 40, bh = h * (1 - rw[0]) + rnd(ri * 70 + k * 3) * 50 - 20, by = h - bh;
      sky += '<rect x="' + f(bx) + '" y="' + f(by) + '" width="' + f(bw) + '" height="' + f(bh + 4) + '" fill="' + rw[1] + '" stroke="' + INK + '" stroke-width=".8"/>';
      if (rnd(k * 9 + ri) > .5) sky += '<rect x="' + f(bx + bw * .2) + '" y="' + f(by - 8) + '" width="10" height="8" fill="' + rw[1] + '" stroke="' + INK + '" stroke-width=".7"/>';
      if (rnd(k * 5 + ri) > .7) sky += '<path d="M' + f(bx + bw * .7) + ' ' + f(by) + ' l0 -7 m-5 -2 a6 4 0 0 0 10 0" stroke="#5a6478" stroke-width="1.2" fill="none"/>';
      for (var wy = by + 8; wy < h - 6; wy += 11) for (var wx = bx + 5; wx < bx + bw - 6; wx += 9) { var lit = rnd(wx * .37 + wy * .91 + ri) > (eve ? .55 : .8);
        sky += '<rect x="' + f(wx) + '" y="' + f(wy) + '" width="4.5" height="6" fill="' + (lit ? (rnd(wx + wy) > .5 ? "#ffd27a" : "#cfe3ff") : "#0f1622") + '" opacity="' + (lit ? .9 : .6) + '"/>'; }
      bx += bw + 2; k++; } });
  var mn = w * .28; sky += '<path d="M' + f(mn - 7) + ' ' + f(h) + ' L' + f(mn - 6) + ' ' + f(h * .38) + ' L' + f(mn - 10) + ' ' + f(h * .36) + ' L' + f(mn + 10) + ' ' + f(h * .36) + ' L' + f(mn + 6) + ' ' + f(h * .38) + ' L' + f(mn + 7) + ' ' + f(h) + ' Z" fill="#1a2436" stroke="' + INK + '" stroke-width="1"/>' +
    '<path d="M' + f(mn - 5) + ' ' + f(h * .36) + ' L' + f(mn - 4) + ' ' + f(h * .24) + ' L' + f(mn - 7) + ' ' + f(h * .23) + ' L' + f(mn + 7) + ' ' + f(h * .23) + ' L' + f(mn + 4) + ' ' + f(h * .24) + ' L' + f(mn + 5) + ' ' + f(h * .36) + ' Z" fill="#1a2436" stroke="' + INK + '" stroke-width="1"/>' +
    '<path d="M' + f(mn - 4) + ' ' + f(h * .23) + ' Q' + f(mn) + ' ' + f(h * .12) + ' ' + f(mn + 4) + ' ' + f(h * .23) + '" fill="#1a2436" stroke="' + INK + '" stroke-width="1"/><circle cx="' + f(mn) + '" cy="' + f(h * .3) + '" r="1.6" fill="#7dffa8"/><circle cx="' + f(mn) + '" cy="' + f(h * .45) + '" r="1.6" fill="#7dffa8"/>' +
    '<path d="M' + f(mn) + ' ' + f(h * .12) + ' v-8 m-3 -3 a3.5 3.5 0 1 0 5 4" stroke="#c9a24a" stroke-width="1.2" fill="none"/>';
  out += clipTo([[0, 0], [w, 0], [w, h], [0, h]], sky);
  // glass reflections, the frame and mullions, sill
  out += '<path d="M10 ' + f(h * .7) + ' L' + f(w * .35) + ' 8 L' + f(w * .45) + ' 8 L18 ' + f(h * .85) + ' Z" fill="#fff" opacity=".06"/>';
  var fr = eve ? "#e8e1d2" : "#9aa0a8";
  out += '<rect x="-8" y="-8" width="' + (w + 16) + '" height="' + (h + 16) + '" fill="none" stroke="' + fr + '" stroke-width="14"/><rect x="-15" y="-15" width="' + (w + 30) + '" height="' + (h + 30) + '" fill="none" stroke="' + INK + '" stroke-width="2"/><rect x="-1" y="-1" width="' + (w + 2) + '" height="' + (h + 2) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="' + f(w / 2 - 5) + '" y="0" width="10" height="' + h + '" fill="' + fr + '" stroke="' + INK + '" stroke-width="1.6"/><rect x="0" y="' + f(h * .42 - 4) + '" width="' + w + '" height="8" fill="' + fr + '" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<circle cx="' + f(w / 2 + 2) + '" cy="' + f(h * .55) + '" r="3" fill="#c9cfd4" stroke="' + INK + '"/>';
  out += solid([[-26, h + 10], [w + 26, h + 10], [w + 30, h + 24], [-30, h + 24]], fr, 1.8);
  return place(x, y, 1, out);
}
// a curtain panel hanging from rings: vertical folds (light crest, dark trough, hatched), a wavy hem
function curtain(x0, x1, y0, y1, side, o) { var t = now(), out = "", n = 6, w = x1 - x0, i, sway = alive(t, side * 3, 2.5, .8);
  var top = [], bot = []; for (i = 0; i <= n * 2; i++) { var u = i / (n * 2); top.push([x0 + u * w, y0]); bot.push([x0 + u * w + sway * u + (side > 0 ? 1 - u : u) * 6, y1 + 5 * Math.sin(i * 1.6)]); }
  var P = top.concat(bot.reverse()); out += shape(P, "url(#paCurt)", 0) + vol(P, 'pas');
  for (i = 0; i < n; i++) { var cx = x0 + (i + .5) / n * w;
    out += '<path d="M' + f(cx - w / n * .3) + ' ' + y0 + ' L' + f(cx - w / n * .2 + sway) + ' ' + y1 + '" stroke="#55645d" stroke-width="' + f(w / n * .28) + '" opacity=".5" filter="url(#paB1)"/>' +
      '<path d="M' + f(cx + w / n * .25) + ' ' + y0 + ' L' + f(cx + w / n * .28 + sway) + ' ' + y1 + '" stroke="#cbd6cd" stroke-width="' + f(w / n * .12) + '" opacity=".45" filter="url(#paB1)"/>' +
      line([[cx - w / n * .45, y0 + 4], [cx - w / n * .4 + sway * .5, (y0 + y1) / 2], [cx - w / n * .38 + sway, y1 - 6]], INK, 1, ' opacity=".55"'); }
  out += '<path d="' + CR(P, true) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  for (i = 0; i <= n; i++) out += '<circle cx="' + f(x0 + i / n * w) + '" cy="' + (y0 - 4) + '" r="5.5" fill="none" stroke="#b9a06a" stroke-width="2.4"/>';
  return out; }

// ── the wall calendar: spiral, a photo of the pyramids, the month grid, days crossed in red, one circled «آخر مرة» ──
function calendar(x, y, s, o) { o = o || {}; var out = "", i;
  out += '<rect x="4" y="6" width="150" height="196" fill="#000" opacity=".25" filter="url(#paB2)"/>' + rectS(0, 0, 150, 196, "#f7f3ea", 1.8, 'pas');
  var ph = '<rect x="8" y="16" width="134" height="62" fill="#e9c98f"/><path d="M8 58 L40 30 L70 58 Z" fill="#cfa25f" stroke="' + INK + '" stroke-width="1"/><path d="M40 30 L70 58 L52 58 Z" fill="#a97b40"/><path d="M60 58 L84 38 L108 58 Z" fill="#cfa25f" stroke="' + INK + '" stroke-width="1"/><path d="M84 38 L108 58 L95 58 Z" fill="#a97b40"/><rect x="8" y="58" width="134" height="20" fill="#d8b678"/><circle cx="120" cy="28" r="7" fill="#fff4d0"/>';
  out += ph + '<rect x="8" y="16" width="134" height="62" fill="none" stroke="' + INK + '" stroke-width="1.2"/>';
  for (i = 0; i < 9; i++) out += '<path d="M' + (14 + i * 15) + ' 8 a4 6 0 1 1 0 -0.1" fill="none" stroke="#8a8f96" stroke-width="1.8"/><circle cx="' + (14 + i * 15) + '" cy="9" r="1.6" fill="' + INK + '"/>';
  out += '<text x="75" y="93" text-anchor="middle" style="font:800 11px \'Noto Sans Arabic\';fill:' + INK + '">ديسمبر</text>';
  var today = o.today || 20, mark = o.mark || 18;
  for (i = 0; i < 35; i++) { var c = i % 7, r = Math.floor(i / 7), cx = 14 + c * 20.3, cy = 104 + r * 19, d = i - 2 + 1;
    out += '<rect x="' + f(cx - 9) + '" y="' + f(cy - 8) + '" width="18.5" height="17" fill="none" stroke="#c9bfae" stroke-width=".7"/>';
    if (d < 1 || d > 31) continue;
    out += '<text x="' + f(cx) + '" y="' + f(cy + 4) + '" text-anchor="middle" style="font:700 8.5px \'Noto Sans\';fill:#5a5046">' + d + '</text>';
    if (d < today && d !== mark && d > 3) out += '<path d="M' + f(cx - 7) + ' ' + f(cy - 6) + ' L' + f(cx + 7) + ' ' + f(cy + 7) + ' M' + f(cx + 7) + ' ' + f(cy - 6) + ' L' + f(cx - 7) + ' ' + f(cy + 7) + '" stroke="' + RED + '" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>';
    if (d === mark) out += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="11" ry="10" fill="none" stroke="' + RED + '" stroke-width="2"/><path d="M' + f(cx + 8) + ' ' + f(cy - 8) + ' q14 -16 30 -22" stroke="' + RED + '" stroke-width="1.4" fill="none"/>';
    if (d === today) out += '<rect x="' + f(cx - 9) + '" y="' + f(cy - 8) + '" width="18.5" height="17" fill="' + ORANGE + '" opacity=".25"/>'; }
  if (o.note !== false) out += '<text x="' + 130 + '" y="' + 96 + '" text-anchor="middle" transform="rotate(-8 130 96)" style="font:800 12px \'Noto Sans Arabic\';fill:' + RED + '">آخر مرة!</text>';
  out += '<path d="M75 -14 L75 -2" stroke="' + INK + '" stroke-width="1.4"/><circle cx="75" cy="-15" r="3" fill="#8a8f96" stroke="' + INK + '"/>';
  return place(x, y, s, out); }

// ── the digital alarm clock (seven segments) ──
function seg7(ch, x, y, h, col) { var S = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg" }[ch] || "", w = h * .5, out = "", t = h * .13;
  var P = { a: [[x, y], [x + w, y]], b: [[x + w, y], [x + w, y + h / 2]], c: [[x + w, y + h / 2], [x + w, y + h]], d: [[x, y + h], [x + w, y + h]], e: [[x, y + h / 2], [x, y + h]], f: [[x, y], [x, y + h / 2]], g: [[x, y + h / 2], [x + w, y + h / 2]] };
  "abcdefg".split("").forEach(function (k) { var on = S.indexOf(k) >= 0, p = P[k]; out += '<path d="M' + f(p[0][0]) + ' ' + f(p[0][1]) + ' L' + f(p[1][0]) + ' ' + f(p[1][1]) + '" stroke="' + (on ? col : "#3a1414") + '" stroke-width="' + f(t) + '" stroke-linecap="round" opacity="' + (on ? 1 : .35) + '"/>'; });
  return out; }
function alarmClock(x, y, s, time, o) { var out = "", t = now(), blink = Math.floor(t * 2) % 2;
  out += '<ellipse cx="44" cy="44" rx="48" ry="5" fill="#000" opacity=".3" filter="url(#paB2)"/>' + solid([[0, 6], [8, 0], [80, 0], [88, 6], [90, 40], [84, 46], [4, 46], [-2, 40]], "#2a2d33", 1.8, 'pav');
  out += '<rect x="9" y="8" width="70" height="30" rx="3" fill="#120808" stroke="' + INK + '" stroke-width="1.2"/><rect x="9" y="8" width="70" height="30" rx="3" fill="#ff3b2f" opacity=".08"/>';
  var hh = time.split(":"), col = "#ff4a3a", cx = 15; out += seg7(hh[0].length > 1 ? hh[0][0] : "", cx, 13, 20, col) + seg7(hh[0].slice(-1), cx + 14, 13, 20, col);
  out += (blink ? '' : '<circle cx="' + (cx + 30) + '" cy="19" r="1.6" fill="' + col + '"/><circle cx="' + (cx + 30) + '" cy="29" r="1.6" fill="' + col + '"/>') + seg7(hh[1][0], cx + 36, 13, 20, col) + seg7(hh[1][1], cx + 50, 13, 20, col);
  out += '<circle cx="44" cy="23" r="40" fill="#ff3b2f" opacity=".08" filter="url(#paB5)"/><rect x="30" y="-4" width="28" height="5" rx="2" fill="#4a4d55" stroke="' + INK + '" stroke-width="1"/><path d="M12 10 L30 10" stroke="#fff" stroke-width="1" opacity=".25"/>';
  return place(x, y, s, out); }
// a glass of water: traced tumbler, the water line, refraction, a shine
function glassWater(x, y, s) { var out = "", P = [[0, 0], [40, 0], [36, 70], [4, 70]];
  out += '<ellipse cx="20" cy="72" rx="24" ry="4" fill="#000" opacity=".28" filter="url(#paB2)"/>';
  out += '<path d="M3 26 L37 26 L35.5 68 L4.5 68 Z" fill="#a9c9d8" opacity=".6"/><ellipse cx="20" cy="26" rx="17" ry="3" fill="#d7ebf3" stroke="#7a9cad" stroke-width="1"/>';
  out += '<path d="' + CR(P, true, .2) + '" fill="url(#paGlass)" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="20" cy="0" rx="20" ry="3.5" fill="none" stroke="' + INK + '" stroke-width="1.4"/>';
  out += '<path d="M7 6 L9 62" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="4" y="64" width="32" height="6" fill="#cfe2ea" opacity=".6"/>';
  return place(x, y, s, out); }
// the bedside lamp: turned base, the pleated drum shade; on gives a warm glow
function lamp(x, y, s, on) { var out = "";
  if (on) out += '<circle cx="40" cy="20" r="150" fill="url(#paLampL)"/>';
  out += '<ellipse cx="40" cy="132" rx="34" ry="6" fill="#000" opacity=".3" filter="url(#paB2)"/>';
  out += solid([[18, 130], [22, 118], [30, 112], [34, 86], [28, 70], [34, 56], [46, 56], [52, 70], [46, 86], [50, 112], [58, 118], [62, 130]], "#c9b48a", 1.8);
  out += '<path d="M30 112 L50 112" stroke="' + INK + '" stroke-width="1.2"/><path d="M32 78 Q40 82 48 78" stroke="#fff" stroke-width="1.5" opacity=".5" fill="none"/><path d="M40 56 L40 40" stroke="#b0a58a" stroke-width="3"/>';
  var sh = [[6, 44], [16, -10], [64, -10], [74, 44]]; out += shape(sh, on ? "#fff3d6" : "url(#paShade)", 0) + vol(sh, 'pas');
  for (var i = 0; i < 9; i++) out += line([[18 + i * 5.5, -8], [9 + i * 8, 42]], on ? "#f0d8a6" : "#cdbb92", 1.1);
  out += '<path d="' + CR(sh, true, 0) + '" fill="none" stroke="' + INK + '" stroke-width="2"/><ellipse cx="40" cy="44" rx="34" ry="5" fill="' + (on ? "#ffe4a0" : "#bfae88") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (on) out += '<ellipse cx="40" cy="50" rx="30" ry="12" fill="#ffe2a6" opacity=".7" filter="url(#paB5)"/>';
  return place(x, y, s, out); }
// a closed book lying on the nightstand (pages, spine, cover)
function book(x, y, s, col) { return place(x, y, s, solid([[0, 10], [70, 0], [96, 8], [26, 20]], col || "#7a2e2e", 1.6) + solid([[0, 10], [26, 20], [26, 28], [0, 18]], "#5e2222", 1.4) + solid([[26, 20], [96, 8], [96, 16], [26, 28]], "#f2ead8", 1.4) +
  line([[30, 22.5], [94, 11.5]], "#c9bfa8", .8) + line([[30, 25], [94, 14]], "#c9bfa8", .8)); }
// the phone from the back: case, camera island with three lenses and flash, the screen's light spilling round its edges
function phoneBack(x, y, s, rot, glow) { var out = "";
  if (glow) out += '<ellipse cx="0" cy="0" rx="70" ry="95" fill="#bfe0ff" opacity=".45" filter="url(#paB10)"/>';
  out += '<rect x="-30" y="-58" width="60" height="116" rx="11" fill="url(#paPhoneB)" stroke="' + INK + '" stroke-width="2"/><rect x="-30" y="-58" width="60" height="116" rx="11" fill="url(#pav)"/>';
  out += '<rect x="-24" y="-52" width="26" height="28" rx="7" fill="#2b2f38" stroke="#0c0d10" stroke-width="1.2"/>';
  [[-17, -45], [-17, -31], [-5, -38]].forEach(function (c) { out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="5" fill="#101218" stroke="#5a606c" stroke-width="1.4"/><circle cx="' + (c[0] - 1.5) + '" cy="' + (c[1] - 1.5) + '" r="1.4" fill="#8fb3d9" opacity=".8"/>'; });
  out += '<circle cx="-5" cy="-48" r="2" fill="#f4eccf"/><path d="M-22 -10 C-18 20 -10 40 -6 54" stroke="#fff" stroke-width="2" opacity=".12" fill="none"/><path d="M-6 6 l4 -6 l4 6 l-4 6 z" fill="#555a64" opacity=".7"/>';
  out += '<rect x="30" y="-30" width="3" height="16" rx="1" fill="#4a4f5a" stroke="' + INK + '" stroke-width=".8"/>';
  if (glow) out += '<rect x="-33" y="-61" width="66" height="122" rx="13" fill="none" stroke="#d8ecff" stroke-width="2.5" opacity=".8" filter="url(#paB1)"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out); }
// fingers wrapped round the phone's back (seen from the front), for a hand at each side
function gripFingers(x, y, s, side, rot) { var out = "", c = side < 0 ? 1 : -1;
  for (var i = 0; i < 4; i++) { var fy = -24 + i * 15, L = 14 - Math.abs(i - 1.4) * 2.4;
    out += '<path d="M' + (c * 34) + ' ' + (fy - 5) + ' L' + (c * (34 - L)) + ' ' + (fy - 5) + ' Q' + (c * (34 - L - 7)) + ' ' + fy + ' ' + (c * (34 - L)) + ' ' + (fy + 6) + ' L' + (c * 34) + ' ' + (fy + 6) + ' Z" fill="#e0a98a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M' + (c * (34 - L + 1)) + ' ' + (fy - 3) + ' Q' + (c * (34 - L - 4)) + ' ' + (fy + .5) + ' ' + (c * (34 - L + 1)) + ' ' + (fy + 4) + '" stroke="#f3d6c4" stroke-width="2.4" fill="none"/>' +
      '<path d="M' + (c * (34 - L * .3)) + ' ' + (fy - 4) + ' l0 9" stroke="#c07f62" stroke-width="1" opacity=".7"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', out); }

// ── the bedroom, full panel 640×786. o.night 1 (dark, only the phone's light) | 0 (evening, lamp on); o.pose "phone" | "put";
//    o.time "2:47"; o.face; o.mark / o.today (calendar) ──
function bedroom(o) {
  o = o || {}; var t = now(), out = "", i, night = o.night == null ? 1 : o.night;
  // wall with a faint damask wallpaper and a skirting of shadow
  out += '<rect x="0" y="0" width="640" height="786" fill="' + (night ? "#8f8a80" : "#d8c7a8") + '"/>';
  for (i = 0; i < 12; i++) for (var j = 0; j < 14; j++) { var wx = i * 58 + (j % 2) * 29, wy = j * 58; out += '<path d="M' + wx + ' ' + (wy - 10) + ' q8 10 0 20 q-8 -10 0 -20 M' + (wx - 10) + ' ' + wy + ' q10 -8 20 0 q-10 8 -20 0" stroke="' + (night ? "#77726a" : "#c4b18e") + '" stroke-width="1" fill="none" opacity=".6"/>'; }
  out += '<rect x="0" y="0" width="640" height="786" fill="url(#pav)" opacity=".5"/>';
  // the window with curtains
  out += windowNight(46, 70, 196, 250, { night: night });
  out += curtain(14, 92, 50, 360, -1) + curtain(208, 270, 50, 360, 1) + '<rect x="4" y="40" width="290" height="7" rx="3" fill="#b9a06a" stroke="' + INK + '" stroke-width="1.6"/><circle cx="6" cy="43" r="6" fill="#b9a06a" stroke="' + INK + '" stroke-width="1.4"/><circle cx="292" cy="43" r="6" fill="#b9a06a" stroke="' + INK + '" stroke-width="1.4"/>';
  // the calendar on the right wall, a framed picture above the bed
  out += calendar(452, 96, 1, { mark: o.mark || 18, today: o.today || 20, note: true });
  out += rectS(318, 96, 100, 80, "#5a3a22", 1.8) + '<rect x="326" y="104" width="84" height="64" fill="#cbd8c4" stroke="' + INK + '" stroke-width="1.2"/><path d="M326 150 Q350 128 372 146 T410 138 L410 168 L326 168 Z" fill="#7f9a6a"/><circle cx="392" cy="120" r="7" fill="#f4e3a8"/>';
  // a split air-conditioner high on the wall: louvres, the vent, its little display
  out += solidP([[300, 8], [470, 8], [474, 50], [296, 50]], "#eef0ee", 1.8, 'pas') + rectS(306, 40, 158, 8, "#d4d8d6", 1.2) + line([[310, 46], [460, 46]], "#9aa2a6", 1);
  for (i = 0; i < 6; i++) out += line([[312, 16 + i * 4], [440, 16 + i * 4]], "#cfd4d2", .8);
  out += '<rect x="444" y="16" width="16" height="9" rx="2" fill="#1a2a3a" stroke="' + INK + '" stroke-width=".8"/><text x="452" y="23.5" text-anchor="middle" style="font:700 6px Noto Sans;fill:#8fd0ff">' + (night ? "24" : "22") + '</text><circle cx="452" cy="31" r="1.6" fill="' + (night ? "#5fd0ff" : "#7dff9a") + '"/>';
  out += line([[472, 30], [560, 30], [632, 34], [640, 36]], "#e9e9e6", 3) + line([[472, 33], [560, 33], [632, 37], [640, 39]], INK, .7, ' opacity=".5"');
  // the headboard: upholstered, tufted (diamond buttons with creases), wooden frame
  var HB = [[70, 300], [90, 286], [550, 286], [570, 300], [570, 560], [70, 560]];
  out += '<path d="' + PA.poly(HB) + '" fill="url(#paHead)"/>';
  var hb = ""; for (i = 0; i < 9; i++) for (var r = 0; r < 4; r++) { var bx = 98 + i * 56 + (r % 2) * 28, by = 318 + r * 52;
    hb += '<path d="M' + bx + ' ' + by + ' L' + (bx + 28) + ' ' + (by + 26) + ' M' + bx + ' ' + by + ' L' + (bx - 28) + ' ' + (by + 26) + '" stroke="#5c6470" stroke-width="2" opacity=".7"/>' +
      '<ellipse cx="' + (bx + 14) + '" cy="' + (by + 10) + '" rx="12" ry="8" fill="#a4adb9" opacity=".35"/><circle cx="' + bx + '" cy="' + by + '" r="3.6" fill="#4d5560" stroke="' + INK + '" stroke-width="1"/>'; }
  out += PA.clipD(PA.poly(HB), hb) + volP(HB, 'pas') + '<path d="' + PA.poly(HB) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="M66 296 L92 280 L548 280 L574 296" stroke="url(#paWood)" stroke-width="9" fill="none"/><path d="M66 296 L92 280 L548 280 L574 296" stroke="' + INK + '" stroke-width="1.6" fill="none" transform="translate(0 -5)"/>';
  // pillows (two, slept on, creased) behind him
  function pillow(P, c) { var s2 = solid(P, c, 2, 'pas'); var cx = (P[0][0] + P[2][0]) / 2, cy = (P[0][1] + P[3][1]) / 2;
    return s2 + line([[cx - 50, cy - 10], [cx - 10, cy], [cx + 30, cy - 14]], "#b9b0a2", 1.4) + line([[cx - 30, cy + 22], [cx + 4, cy + 14]], "#b9b0a2", 1.2) + line([[P[0][0] + 10, P[0][1] + 8], [P[0][0] + 26, P[0][1] + 22]], "#b9b0a2", 1.2) + hatchBand([[P[3][0] + 10, P[3][1] - 8], [P[2][0] - 10, P[2][1] - 8]], 12, .5); }
  out += pillow([[96, 420], [290, 410], [306, 520], [100, 540]], "#e9e4da") + pillow([[350, 408], [544, 418], [540, 536], [336, 522]], "#e4dfd4");
  // the nightstand (left, front), its top things
  var NS = [[-10, 572], [190, 572], [190, 800], [-10, 800]];
  out += solidP([[-14, 556], [196, 556], [202, 572], [-14, 572]], "#8a5d3a", 1.8) + solidP(NS, "url(#paWood)", 2, 'pas');
  for (i = 0; i < 9; i++) out += line([[-10, 590 + i * 22 + rnd(i) * 6], [80, 588 + i * 22], [190, 593 + i * 22 + rnd(i * 3) * 5]], "#5a3a22", 1, ' opacity=".5"');
  out += rectS(10, 598, 166, 74, "#86593a", 1.6) + '<ellipse cx="93" cy="634" rx="11" ry="6.5" fill="#c9a24a" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="91" cy="632" rx="3" ry="2" fill="#fff" opacity=".6"/>' + rectS(10, 690, 166, 110, "#86593a", 1.6);
  if (o.pose === "put") out += G('translate(120 552)', '<path d="M-38 0 L30 -6 L44 2 L-24 8 Z" fill="url(#paPhoneB)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M-24 8 L44 2 L44 6 L-24 12 Z" fill="#14161b" stroke="' + INK + '" stroke-width="1.4"/>');
  out += lamp(-8, 410, 1, !night) + book(62, 540, .9) + alarmClock(70, 506, .78, o.time || (night ? "2:47" : "11:00")) + glassWater(150, 496, .74);
  // the charger cable from the nightstand to the phone (coiled)
  var ph = o.pose === "put" ? null : [320, 548];
  if (ph) { var cb = [[176, 560], [180, 600], [210, 640], [250, 640], [280, 620], [300, 600], [ph[0] - 4, ph[1] + 60]]; out += line(cb, INK, 4.4) + line(cb, "#f2f2f2", 2.6); }
  // the man, sitting up against the pillows
  var face = o.face || (o.pose === "put" ? { eyes: .9, look: [-.8, .2], brows: "angry", mouth: "neutral" } : { eyes: .55, look: [0, .9], brows: "worried", mouth: "frown", tired: true });
  var arms = o.pose === "put" ? [{ to: [176, 556], bend: 1, hand: "flat" }, { to: [372, 612], bend: -1, hand: "relaxed" }] : [{ to: [292, 572], bend: 1, hand: "relaxed" }, { to: [350, 572], bend: -1, hand: "relaxed" }];
  var man = PERSON.front({ x: 322, y: 706, s: 1.9, legs: "sit", outfit: MAN, arms: arms, face: face, head: o.pose === "put" ? { turn: -.35, tilt: -4 } : { nod: .3, tilt: 3 }, breath: .3 + .2 * Math.sin(t * 1.6), slump: o.pose === "put" ? .1 : .4 });
  out += man.svg;
  // the duvet over his lap and legs: quilted, deep folds, a hem
  var DV = [[96, 650], [180, 636], [260, 644], [330, 634], [410, 646], [500, 634], [600, 652], [660, 680], [660, 800], [90, 800]];
  var dv = shape(DV, "#d9dfe6", 0) + vol(DV, 'pav');
  for (i = 0; i < 12; i++) dv += line([[100 + i * 50, 640], [120 + i * 52, 720], [96 + i * 56, 800]], "#a9b3bf", 1, ' stroke-dasharray="5 4" opacity=".8"');
  for (i = 0; i < 5; i++) dv += line([[90, 676 + i * 28], [360, 668 + i * 30 + (i % 2) * 8], [660, 690 + i * 26]], "#a9b3bf", 1, ' stroke-dasharray="5 4" opacity=".8"');
  [[200, 650, 160, 790], [300, 640, 330, 790], [430, 646, 470, 792], [540, 650, 600, 780]].forEach(function (q, k) { dv += '<path d="M' + q[0] + ' ' + q[1] + ' Q' + (q[0] - 30 + k * 10) + ' ' + ((q[1] + q[3]) / 2) + ' ' + q[2] + ' ' + q[3] + '" stroke="#7d8996" stroke-width="14" opacity=".35" filter="url(#paB5)" fill="none"/>' +
    '<path d="M' + (q[0] + 10) + ' ' + q[1] + ' Q' + (q[0] - 18 + k * 10) + ' ' + ((q[1] + q[3]) / 2) + ' ' + (q[2] + 12) + ' ' + q[3] + '" stroke="#fff" stroke-width="6" opacity=".45" filter="url(#paB2)" fill="none"/>' + line([[q[0], q[1] + 4], [q[0] - 20 + k * 10, (q[1] + q[3]) / 2], [q[2], q[3]]], INK, 1.3, ' opacity=".6"'); });
  dv += hatchBand([[96, 780], [400, 790], [660, 780]], 40, .5);
  out += clipTo(DV, dv) + '<path d="' + CR(DV.slice(0, 8), false) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + line([[102, 662], [190, 650], [262, 657], [330, 648]], "#fff", 2.4, ' opacity=".7"');
  // the phone in his hands
  var J = man.joints;
  if (o.pose !== "put") { var pc = [(J.wr[0][0] + J.wr[1][0]) / 2, (J.wr[0][1] + J.wr[1][1]) / 2 - 22];
    out += phoneBack(pc[0], pc[1], .9, -6, night) + gripFingers(pc[0], pc[1], .9, -1, -6) + gripFingers(pc[0], pc[1], .9, 1, -6);
    o._phone = pc; }
  // the light: night = everything dark blue, the phone's cold glow on his face, hands and the duvet; evening = warm lamp
  if (night) { var pc2 = o._phone || [320, 540], hd = J.head;
    out += '<rect x="0" y="0" width="640" height="786" fill="#1d2a44" opacity=".62" style="mix-blend-mode:multiply"/>';
    out += '<ellipse cx="' + f(pc2[0]) + '" cy="' + f(pc2[1] - 40) + '" rx="150" ry="190" fill="url(#paPhoneL)" opacity=".62" style="mix-blend-mode:screen"/>';
    out += '<ellipse cx="' + f(hd[0]) + '" cy="' + f(hd[1] + 24) + '" rx="62" ry="70" fill="#cfe6ff" opacity=".22" style="mix-blend-mode:screen" filter="url(#paB10)"/>';
    out += '<ellipse cx="' + f(pc2[0]) + '" cy="690" rx="190" ry="60" fill="#bcd7f5" opacity=".28" style="mix-blend-mode:screen" filter="url(#paB10)"/>';
    }
  else { out += '<rect x="0" y="0" width="640" height="786" fill="#5a3a1a" opacity=".18" style="mix-blend-mode:multiply"/><circle cx="42" cy="440" r="260" fill="url(#paLampL)" opacity=".55" style="mix-blend-mode:screen"/>'; }
  o._joints = J;
  return out;
}

// ── his face close: three-quarter, lit cold blue from below by the screen; tired eyes, the screen's reflection in them ──
function faceGlow(o) {
  o = o || {}; var t = now(), out = "", s = o.s || 5.2, cx = 320, cy = 330, hip = cy + 166 * s;
  out += '<rect x="0" y="0" width="640" height="786" fill="#4a5260"/>';
  for (var i = 0; i < 7; i++) for (var r = 0; r < 9; r++) { var bx = 20 + i * 110 + (r % 2) * 55, by = 30 + r * 92; out += '<path d="M' + bx + ' ' + by + ' L' + (bx + 55) + ' ' + (by + 46) + ' M' + bx + ' ' + by + ' L' + (bx - 55) + ' ' + (by + 46) + '" stroke="#353c48" stroke-width="3"/><circle cx="' + bx + '" cy="' + by + '" r="6" fill="#2d333d"/>'; }
  out += '<path d="M-20 560 Q120 470 260 520 L250 800 L-20 800 Z" fill="#cfcac0"/><path d="M660 540 Q520 470 380 520 L390 800 L660 800 Z" fill="#cbc6bc"/>';
  out += PERSON.front({ x: cx, y: hip, s: s, outfit: MAN, face: o.face || { eyes: .5, look: [0, .95], brows: "worried", mouth: "frown", tired: true, stubble: true }, head: { nod: .15 }, breath: .3 + .2 * Math.sin(t * 1.5) }).svg;
  out += '<rect x="0" y="0" width="640" height="786" fill="#14203a" opacity=".55" style="mix-blend-mode:multiply"/>';
  out += '<ellipse cx="320" cy="560" rx="260" ry="330" fill="url(#paPhoneL)" opacity=".9" style="mix-blend-mode:screen"/>';
  // the phone's top edge rising into frame, its glow
  out += phoneBack(330, 850, 3.6, -5, true) + gripFingers(330, 850, 3.6, -1, -5) + gripFingers(330, 850, 3.6, 1, -5);
  // dark circles under the eyes
  [-1, 1].forEach(function (sd) { out += '<ellipse cx="' + f(cx + sd * 13.5 * s / 1.2) + '" cy="' + f(cy + 6 * s / 1.2) + '" rx="' + f(8 * s / 1.2) + '" ry="' + f(3 * s / 1.2) + '" fill="#5a3c5a" opacity=".16" filter="url(#paB2)"/>'; });
  return out;
}

Z.bedroom = bedroom; Z.faceGlow = faceGlow; Z.calendar = calendar; Z.alarmClock = alarmClock; Z.glassWater = glassWater; Z.lamp = lamp; Z.book = book; Z.phoneBack = phoneBack; Z.windowNight = windowNight; Z.curtain = curtain; Z.MAN = MAN;
})();
