// ── «إيزيكير» — client explainer for pharmacists (Huda Yhya, Isilac). «اسكتش» look on the shared template.
// The mother-and-baby pictures are Gemini images the user makes (img/crying.jpg, img/feeding.jpg, img/calm.jpg; listed in
// img/manifest.js). Until one arrives, a framed placeholder stands in its place. The can and the logo are cut from the
// client's brochure (refs/ISICARE.pdf → img/can.png, img/logo.png). Every number is from the brochure.

function S(x) { return startOf(x); }
function K(x, dur) { return ease((window.__t - S(x)) / (dur || 0.45)); }        // 0→1 from a line / chunk start
function IMG(href, x, y, w, h, ex) { return '<image href="' + href + '" x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" preserveAspectRatio="' + (ex || "xMidYMid meet") + '"/>'; }
// camera that holds still and flies (≈1.6 s, eased) to each new framing at absolute times: [[time, [cx, cy, z]], …]
function cams(list) {
  return function () {
    var t = window.__t, i = 0; while (i < list.length - 1 && list[i + 1][0] <= t) i++;
    if (i === 0) return list[0][1];
    var a = list[i - 1][1], b = list[i][1], k = ease((t - list[i][0]) / 1.6);
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)];
  };
}
// a Gemini picture in an ink frame with an offset shadow; a hatched placeholder until the file is in img/manifest.js
function photo(key, x, y, w, h, note, push, fy) {
  var id = "ph" + (++CLIPN), z = push || 1, cx = x + w / 2, cy = y + h / 2;
  var s = '<rect x="' + f(x + 9) + '" y="' + f(y + 9) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + INK + '" opacity=".18"/>';
  s += '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath>';
  if (window.IMGS && window.IMGS[key]) s += '<g clip-path="url(#' + id + ')"><g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + (function () { var ar = (window.IMGAR || {})[key], ih = ar ? w * ar : h; if (!ar || ih < h) return IMG("../img/" + window.IMGS[key], x, y, w, h, "xMidYMid slice"); return IMG("../img/" + window.IMGS[key], x, y - (ih - h) * (fy == null ? .5 : fy), w, ih, "none"); })() + '</g></g>';
  else s += R(x, y, w, h, "#e6dcc4", 0) + hatch("M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z") + T("صورة جيميناي", cx, cy - 10, 30, MUTE, 800) + T(note || "", cx, cy + 34, 22, MUTE, 600);
  return s + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
}
function chip(text, x, y, k, col, w) {   // a ✓ line in a paper chip
  k = clamp(k); if (k <= 0) return ""; w = w || 420;
  return appear(k, R(x - w / 2, y - 30, w, 60, "#f4ecdb", 2) + check(x + w / 2 - 34, y, .7, at(k, .2, .6), col || OLIVE) + T(text, x + w / 2 - 70, y + 10, 27, INK, 800, "start"));
}

// ── icons, all in the reference hand: ink outline, flat muted fill ──
function pacifier(x, y, s, col) {
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')',
    '<circle cx="0" cy="-30" r="11" fill="none" stroke="' + INK + '" stroke-width="3.5"/>' +
    '<path d="M-26 -12 Q0 -24 26 -12 Q30 -2 22 2 Q0 -6 -22 2 Q-30 -2 -26 -12 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-8 0 Q-12 26 0 30 Q12 26 8 0 Z" fill="#e9d9b4" stroke="' + INK + '" stroke-width="2.4"/>');
}
function bottle(x, y, s, rot, bubbles, t) {
  var b = "";
  if (bubbles) for (var i = 0; i < 6; i++) { var ph = (t * .6 + i / 6) % 1; b += '<circle cx="' + f(-18 + (i % 3) * 18 + Math.sin(ph * 6 + i) * 4) + '" cy="' + f(60 - ph * 110) + '" r="' + f(4 + (i % 2) * 3) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(1 - ph * .7) + '"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')',
    '<path d="M-10 -118 Q0 -140 10 -118 L12 -100 H-12 Z" fill="#d9a888" stroke="' + INK + '" stroke-width="2.4"/>' +
    R(-24, -100, 48, 20, BLUE, 2.4, 4) +
    '<path d="M-36 -80 H36 V80 Q36 96 20 96 H-20 Q-36 96 -36 80 Z" fill="#f6f1e4" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<path d="M-34 -20 H34 V80 Q34 94 20 94 H-20 Q-34 94 -34 80 Z" fill="#f2e9cf"/>' + b +
    [-50, -25, 0, 25, 50].map(function (yy) { return '<path d="M20 ' + yy + ' H34" stroke="' + INK + '" stroke-width="1.6"/>'; }).join(""));
}
function milkDrop(x, y, s) {
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="M0 -70 Q44 -8 40 20 Q34 62 0 62 Q-34 62 -40 20 Q-44 -8 0 -70 Z" fill="#f6f1e4" stroke="' + INK + '" stroke-width="3"/><path d="M-18 14 Q-16 36 2 42" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".5"/>');
}
// stomach + small intestine, front view (simplified from an anatomy plate): calm = 0 (irritated, gas) … 1 (calm)
function gut(x, y, s, t, calm, gas) {
  var hot = calm == null ? 0 : 1 - calm, col = "#d99a86", s0 = "";
  s0 += '<path d="M-20 -150 Q-24 -110 -60 -96 Q-120 -70 -110 -10 Q-100 40 -30 30 Q40 20 70 -30 Q96 -80 60 -110 Q30 -130 10 -150 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/>';   // stomach
  s0 += '<path d="M-20 -150 L-24 -190 M10 -150 L12 -190" stroke="' + INK + '" stroke-width="3"/>';
  s0 += '<path d="M-140 50 Q-150 30 -110 26 H110 Q150 30 140 60 L140 170 Q140 196 110 196 H-110 Q-140 196 -140 170 Z" fill="#c98a72" stroke="' + INK + '" stroke-width="3"/>';   // large intestine frame
  s0 += '<path d="M-104 60 H104 V162 H-104 Z" fill="#e3b49b" stroke="' + INK + '" stroke-width="2.4"/>';   // small intestine coils inside it
  for (var i = 0; i < 3; i++) s0 += '<path d="M-96 ' + (78 + i * 32) + ' q24 -18 48 0 t48 0 t48 0 t48 0" stroke="' + INK + '" stroke-width="2.2" fill="none" opacity=".7"/>';
  s0 += '<path d="M-60 -60 Q-40 -20 0 -20" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".4"/>';
  if (gas) for (var j = 0; j < 7; j++) { var ph = (t * .45 + j / 7) % 1, r = (6 + (j % 3) * 5) * (1 - .6 * (1 - hot)); s0 += '<circle cx="' + f(-90 + j * 30 + Math.sin(ph * 7 + j) * 6) + '" cy="' + f(150 - ph * 180) + '" r="' + f(r) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.6" opacity="' + f((1 - ph * .6) * (.25 + .75 * hot)) + '"/>'; }
  if (hot > .3) for (var z = 0; z < 3; z++) s0 += '<path d="M' + (120 + z * 8) + ' ' + (-80 + z * 46) + ' l18 -8 l-8 16 l18 -6" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" opacity="' + f(hot * (.6 + .4 * Math.sin(t * 5 + z))) + '"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', s0);
}
function crib(x, y, s, t, k) {
  var bars = ""; for (var i = 0; i < 9; i++) bars += '<path d="M' + (-110 + i * 27.5) + ' -40 V60" stroke="' + INK + '" stroke-width="3"/>';
  var noise = ""; for (var j = 0; j < 4; j++) { var a = -2.4 + j * 0.55, r = 135 + 8 * Math.sin(t * 4 + j); noise += '<path d="M' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r * .8 - 10) + ' l14 -10 l-4 16 l14 -10" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" opacity="' + f(k) + '"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', R(-124, -50, 248, 16, WOOD, 2.6, 4) + R(-124, 56, 248, 16, WOOD, 2.6, 4) + bars + R(-120, 20, 240, 36, "#e9e1cc", 2.4) + R(-132, -70, 16, 160, WOOD_D, 2.6) + R(116, -70, 16, 160, WOOD_D, 2.6) + noise);
}
function ring(cx, cy, r, k, col, big, sub) {
  var circ = 2 * Math.PI * r;
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#d6cbb2" stroke-width="30"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="30" stroke-dasharray="' + f(circ * k) + ' ' + f(circ) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 16) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 16) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
    N(big, cx, cy + 22, 76, col) + (sub ? T(sub, cx, cy + 62, 24, INK, 700) : "");
}
function eye(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="M-80 0 Q0 -62 80 0 Q0 62 -80 0 Z" fill="#fbf7ec" stroke="' + INK + '" stroke-width="3.4"/>' + C(0, 0, 30, BLUE, 3) + C(0, 0, 13, INK, 0) + C(9, -9, 6, "#fff", 0)); }
function brain(x, y, s) {
  var p = "M-80 20 Q-100 -40 -50 -62 Q-20 -92 20 -76 Q70 -86 86 -40 Q104 0 76 30 Q60 60 20 50 Q-10 66 -40 52 Q-76 56 -80 20 Z";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="' + p + '" fill="#e8b9b0" stroke="' + INK + '" stroke-width="3.4"/>' +
    '<path d="M-50 -40 Q-30 -10 -56 14 M-10 -70 Q0 -30 -24 0 Q-10 26 -30 44 M30 -66 Q14 -30 40 -6 Q20 20 36 44 M70 -30 Q50 -6 66 22 M0 -6 Q24 4 10 30" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' +
    '<path d="M10 50 Q14 74 4 92" stroke="' + INK + '" stroke-width="10" fill="none"/>');
}
function growth(x, y, s, k) {
  var bars = ""; [40, 70, 105, 145].forEach(function (h, i) { var hh = h * clamp(k * 1.3 - i * .1); bars += R(-90 + i * 50, 80 - hh, 36, hh, i === 3 ? OLIVE : "#a7ad6c", 2.4); });
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="M-110 -90 V80 H110" stroke="' + INK + '" stroke-width="3" fill="none"/>' + bars + arrow(-80, 40, 90, -80, ORANGE, 5, k));
}
function shield(x, y, s, k) {
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<path d="M0 -90 Q50 -70 84 -74 Q90 30 0 96 Q-90 30 -84 -74 Q-50 -70 0 -90 Z" fill="#9fb7c3" stroke="' + INK + '" stroke-width="3.4"/>' +
    '<path d="M0 -70 Q36 -56 64 -58 Q68 22 0 74 Z" fill="' + BLUE + '" opacity=".55"/>' + draw("M-30 4 L-8 28 L36 -24", k, "#fff", 9));
}
function plate(x, y, s, t, k) {   // a plate: one big piece that a knife cuts into small cubes (k 0→1)
  var cubes = "";
  if (k < .5) cubes = R(-70, -46, 140, 70, "#c9874f", 3, 14);
  else for (var i = 0; i < 8; i++) { var cx = -78 + (i % 4) * 46 + (i % 4 - 1.5) * 10 * clamp(k * 2 - 1), cy = -40 + Math.floor(i / 4) * 40 + (Math.floor(i / 4) - .5) * 12 * clamp(k * 2 - 1); cubes += R(cx, cy, 30, 28, "#c9874f", 2.4, 5); }
  var kx = lerp(-80, 80, clamp(k * 2)), knife = k < .55 ? G('translate(' + f(kx) + ' -60) rotate(12)', R(-6, -120, 12, 80, WOOD_D, 2.4, 3) + '<path d="M-7 -40 H7 L10 40 Q0 60 -10 40 Z" fill="#dfe3e3" stroke="' + INK + '" stroke-width="2.4"/>') : "";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<ellipse cx="0" cy="0" rx="190" ry="96" fill="#f6f1e4" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="0" rx="140" ry="64" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' + cubes + knife);
}
// the whey protein: a chain of amino acids (beads) that is cut into short peptides
var GROUPS = [2, 4, 2, 3, 5, 2, 3, 2, 4], NB = 27;
function chain(x, y, t, cut, mark) {
  var s = "", g = 0, gi = 0, n = 0;
  var pts = []; for (var i = 0; i < NB; i++) pts.push([x - 270 + i * 20.5, y + 46 * Math.sin(i * .62) + 10 * Math.sin(t * 1.6 + i * .5)]);
  var offs = [], start = 0;
  GROUPS.forEach(function (len, j) { var dx = (j - (GROUPS.length - 1) / 2) * 16 * cut, dy = (j % 2 ? 1 : -1) * 34 * cut; for (var q = 0; q < len; q++) offs.push([dx, dy, j]); });
  for (i = 0; i < NB; i++) { var p = pts[i], o = offs[i]; p = [p[0] + o[0], p[1] + o[1]]; pts[i] = p; }
  for (i = 0; i < NB - 1; i++) { var same = offs[i][2] === offs[i + 1][2]; if (same || cut < .05) s += '<path d="M' + f(pts[i][0]) + ' ' + f(pts[i][1]) + ' L' + f(pts[i + 1][0]) + ' ' + f(pts[i + 1][1]) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  for (i = 0; i < NB; i++) { var len = GROUPS[offs[i][2]], small = len <= 2, col = mark && small ? ORANGE : mark ? "#9fb7c3" : BLUE; s += C(pts[i][0], pts[i][1], 13, col, 2.4); }
  return s;
}


// ── the hero product shot (Huda asked for the Isicare part to grab the eye like the brand's splash ad): sky, sun rays,
// a milk splash, a glossy floor with the can's reflection, a shine sweeping over the can, sparkles. img/hero.jpg (a Gemini
// splash background with no product) replaces the drawn sky and splash when it is listed in img/manifest.js.
var CAN_AR = 424 / 298;
function star4(x, y, r, op) { return '<path d="M' + f(x) + ' ' + f(y - r) + ' Q' + f(x + r * .18) + ' ' + f(y - r * .18) + ' ' + f(x + r) + ' ' + f(y) + ' Q' + f(x + r * .18) + ' ' + f(y + r * .18) + ' ' + f(x) + ' ' + f(y + r) + ' Q' + f(x - r * .18) + ' ' + f(y + r * .18) + ' ' + f(x - r) + ' ' + f(y) + ' Q' + f(x - r * .18) + ' ' + f(y - r * .18) + ' ' + f(x) + ' ' + f(y - r) + ' Z" fill="#fff" opacity="' + f(op) + '"/>'; }
function hero(x, y, w, h, cx, base, cw, u, t) {
  var id = "hr" + (++CLIPN), ch = cw * CAN_AR, top = base - ch, hz = y + h * .74, s = "", k = ease(u / .7), burst = clamp(u / 1.1);
  s += '<defs><linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa9d6"/><stop offset=".7" stop-color="#bfe2f2"/><stop offset="1" stop-color="#eaf6fb"/></linearGradient>' +
       '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb3cc"/><stop offset="1" stop-color="#1f4258"/></linearGradient>' +
       '<linearGradient id="' + id + 'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
       '<mask id="' + id + 'm"><rect x="' + f(cx - cw) + '" y="' + f(base) + '" width="' + f(cw * 2) + '" height="' + f(ch) + '" fill="url(#' + id + 'r)"/></mask>' +
       '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
       '<clipPath id="' + id + 'c"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath></defs><g clip-path="url(#' + id + 'c)">';
  var custom = window.IMGS && window.IMGS.hero;
  if (custom) s += IMG("../img/" + window.IMGS.hero, x, y, w, h, "xMidYMid slice");
  else {
    s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#' + id + 's)"/>';
    s += '<rect x="' + f(x) + '" y="' + f(hz) + '" width="' + f(w) + '" height="' + f(y + h - hz) + '" fill="url(#' + id + 'f)"/><path d="M' + f(x) + ' ' + f(hz) + ' H' + f(x + w) + '" stroke="#fff" stroke-width="2" opacity=".6"/>';
  }
  // sun rays from the top left, turning slowly
  for (var i = 0; i < 7; i++) { var a = .25 + i * .2 + .03 * Math.sin(t * .7 + i), L = w * 1.6; s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(a - .04) * L) + ' ' + f(y + Math.sin(a - .04) * L) + ' L' + f(x + Math.cos(a + .04) * L) + ' ' + f(y + Math.sin(a + .04) * L) + ' Z" fill="#fff" opacity="' + f(.10 + .05 * Math.sin(t * 1.3 + i)) + '"/>'; }
  s += '<circle cx="' + f(x + 10) + '" cy="' + f(y + 10) + '" r="' + f(w * .12) + '" fill="#fff8e0" opacity=".55" filter="url(#soft)"/>';
  if (!custom) {   // the milk crown behind the can
    var cr = ""; [[-1.25, 1.1], [-.85, 1.55], [-.4, 1.85], [0, 2.0], [.4, 1.8], [.85, 1.5], [1.25, 1.05]].forEach(function (q, j) {
      var bx = cx + q[0] * cw * .42, tipx = cx + q[0] * cw * .95, tipy = top + ch * .35 - q[1] * cw * .55 * burst - 6 * Math.sin(t * 2 + j);
      cr += '<path d="M' + f(bx - cw * .16) + ' ' + f(top + ch * .45) + ' Q' + f(bx) + ' ' + f(top) + ' ' + f(tipx) + ' ' + f(tipy) + ' Q' + f(bx + cw * .08) + ' ' + f(top + ch * .1) + ' ' + f(bx + cw * .16) + ' ' + f(top + ch * .45) + ' Z" fill="#fffdf5"/>' + C(tipx, tipy, cw * .035, "#fffdf5", 0); });
    s += G("", cr, .97);
  }
  // flying drops on parabolas
  for (var j = 0; j < 16; j++) { var ph = (t * .35 + hash(j)) % 1, dir = (j % 2 ? 1 : -1) * (.3 + hash(j + 9) * .9), vx = dir * cw * 1.3, vy = -cw * (1.2 + hash(j + 3)), px = cx + vx * ph, py = top + ch * .2 + vy * ph + cw * 2.2 * ph * ph, r = cw * (.018 + .03 * hash(j + 5));
    s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(r) + '" fill="#fffdf5" stroke="#d9e6ec" stroke-width="1" opacity="' + f(burst * (1 - ph * .5)) + '"/>'; }
  // floor shine, reflection, the can (rises a little as it lands), the shine sweep
  var lift = (1 - k) * 40, sc = .9 + .1 * k;
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(base + 4) + '" rx="' + f(cw * .62) + '" ry="' + f(cw * .07) + '" fill="#0d2230" opacity=".35"/>';
  s += G('translate(' + f(cx) + ' ' + f(base) + ') scale(' + f(sc) + ' ' + f(-sc) + ') translate(' + f(-cx) + ' ' + f(-base) + ')', IMG("../img/can.png", cx - cw / 2, base - ch, cw, ch), .0001 + 1).replace('<g', '<g mask="url(#' + id + 'm)" opacity=".8"');
  s += G('translate(' + f(cx) + ' ' + f(base - lift) + ') scale(' + f(sc) + ') translate(' + f(-cx) + ' ' + f(-base) + ')', IMG("../img/can.png", cx - cw / 2, base - ch, cw, ch) +
       '<clipPath id="' + id + 'k"><rect x="' + f(cx - cw * .46) + '" y="' + f(top + ch * .04) + '" width="' + f(cw * .92) + '" height="' + f(ch * .92) + '" rx="' + f(cw * .05) + '"/></clipPath>' +
       '<g clip-path="url(#' + id + 'k)"><rect x="' + f(cx - cw * 1.5 + ((u * .45) % 1.6) * cw * 2.4) + '" y="' + f(top - 20) + '" width="' + f(cw * .35) + '" height="' + f(ch + 40) + '" fill="url(#' + id + 'w)" transform="skewX(-18)"/></g>');
  for (var q = 0; q < 6; q++) { var tw = Math.max(0, Math.sin(t * 2.2 + q * 1.7)); s += star4(cx + (hash(q + 20) - .5) * cw * 1.8, top + hash(q + 30) * ch * .9, cw * (.04 + .05 * tw), tw * .9); }
  return s + '</g>';
}

// ── the hook card: the mother with the crying baby at the pharmacy counter ──
SCENE.intro = function (svg, t, li) {
  return photo("crying", 14, 6, 580, 648, "الأم والطفل بيعيط في الصيدلية", 1);
};

// ── panel shots ──
// 2–3: how many babies (brochure p.2: colic 20–33 %, constipation 3–28 %)
function statRow(y, word, col, from, to, k, kk, filled) {
  var s = tag(word, 320, y - 120, k, 34, col) + appear(kk, N(from + "–" + Math.round(lerp(from, to, ease(clamp(kk * 1.4)))) + "%", 320, y + 20, 96, col));
  for (var i = 0; i < 10; i++) { var on = i < filled && kk > (i + 1) / (filled + 1); s += appear(clamp(k * 3 - i * .2), pacifier(554 - i * 52, y + 110, .9, on ? col : "#d6cbb2")); }
  return s;
}
shot(2, cams([[S(2), [320, 270, 1.15]], [S(3), [320, 620, 1.15]]]), function (u, d, t) {
  return paper() + statRow(250, "مغص", ORANGE, 20, 33, K(2), K([2, 1], 1.4), 3) + statRow(600, "إمساك", OLIVE, 3, 28, K(3), K([3, 1], 1.4), 3);
});
// 4: breast or bottle, both
shot(4, still(320, 393, 1), function (u, d, t) {
  return paper() + photo("feeding", 40, 30, 560, 730, "رضاعة طبيعية وصناعية", 1 + .02 * u, .42) +
    tag("طبيعية ✓", 460, 712, K(4), 30, BLUE) + tag("صناعية ✓", 180, 712, K([4, 1]), 30, BLUE);
});
// 5–6: the four causes (brochure p.3), RTL order: top right first
var CARDS = [[470, 230, "عدم تحمّل الأكل", [5, 1]], [170, 230, "رضاعة مش مظبوطة", [5, 2]], [470, 570, "الجهاز الهضمي", [6, 1]], [170, 570, "عوامل نفسية", [6, 2]]];
function causeIcon(i, t) {
  var c = CARDS[i];
  if (i === 0) return milkDrop(c[0] - 30, c[1] - 30, 1) + G('translate(' + (c[0] + 60) + ' ' + (c[1] - 70) + ')', '<path d="M0 -30 L30 22 H-30 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("!", 0, 16, 34, "#fff", 900));
  if (i === 1) return bottle(c[0], c[1] - 20, .8, -62, true, t);
  if (i === 2) return gut(c[0], c[1] - 10, .6, t, .2, true);
  return crib(c[0], c[1] - 10, .85, t, .5 + .5 * Math.sin(t * 3));
}
shot(5, cams([[S(5), [320, 400, 1]], [S([5, 1]), [470, 250, 1.75]], [S([5, 2]), [170, 250, 1.75]], [S([6, 1]), [470, 590, 1.75]], [S([6, 2]), [170, 590, 1.75]], [S([6, 3]), [320, 400, 1]]]), function (u, d, t) {
  var s = paper();
  CARDS.forEach(function (c, i) {
    var k = K(5), on = K(c[3]);
    s += appear(k, R(c[0] - 140, c[1] - 160, 280, 320, "#f4ecdb", 2.4)) + callout(String(i + 1), c[0] + 112, c[1] - 132, k, 20);
    if (on > 0) s += appear(on, causeIcon(i, t) + T(c[2], c[0], c[1] + 132, 28, INK, 800));
  });
  return s;
});
// 7: Isicare, two changes: the hero shot
shot(7, still(320, 393, 1), function (u, d, t) {
  var k = K(7), k2 = K([7, 1]);
  return paper() + hero(0, 0, 640, 786, 320, 650, 300, u, t) + G("", '<rect x="130" y="18" width="380" height="122" rx="61" fill="#fff" opacity=".88"/>' + IMG("../img/logo.png", 150, 26, 340, 104), clamp(u / .5)) +
    callout("1", 560, 300, k2, 32) + tag("لاكتوز أقل", 540, 372, k2, 26, ORANGE) + callout("2", 80, 300, K([7, 1]) * at(u, 1.2, .4), 32) + tag("Whey", 92, 372, K([7, 1]) * at(u, 1.2, .4), 26, BLUE);
});
// 8: 44 % less lactose (brochure p.4–5)
shot(8, cams([[S(8), [320, 380, 1]], [S([8, 1]), [320, 380, 1.18]]]), function (u, d, t) {
  var k = K([8, 1], 1.4);
  return paper() + T("الأول", 320, 110, 40, INK, 800) + ring(320, 380, 170, .44 * k, ORANGE, Math.round(44 * k) + "%", "لاكتوز أقل") +
    arrow(560, 300, 560, 470, ORANGE, 7, K([8, 1], .8)) + T("أقل", 560, 520, 30, ORANGE, 800);
});
// 9: what that does in the gut
shot(9, cams([[S(9), [320, 300, 1.35]], [S([9, 1]), [320, 470, 1.05]]]), function (u, d, t) {
  var calm = K([9, 1], 2.2);
  return paper() + gut(320, 250, 1, t, calm, true) +
    chip("هضم أسهل للسكريات", 320, 520, K(9)) + chip("غازات وانتفاخ أقل", 320, 600, K([9, 1])) + chip("أيام مغص وإمساك أقل", 320, 680, K([9, 2]));
});
// 10: 100 % partially hydrolysed whey, no casein
shot(10, cams([[S(10), [320, 360, 1.05]], [S([10, 2]), [320, 470, 1.15]]]), function (u, d, t) {
  var k = K(10, 2.6);
  return paper() + T("التاني", 320, 90, 40, INK, 800) + ring(320, 320, 160, k, BLUE, Math.round(100 * k) + "%", "Whey متحلل جزئياً") +
    tag("كازين", 320, 640, K([10, 2]), 40, INK) + cross(320, 626, 1.3, K([10, 2], .8));
});
// 11–12: what «partially hydrolysed» means: the chain is cut into small peptides; 36 % are under 1250 dalton (brochure p.6)
shot(11, cams([[S(11), [320, 330, 1.25]], [S([11, 2]), [320, 330, 1.45]], [S([11, 4]), [320, 380, 1.1]], [S(12), [320, 450, 1.05]]]), function (u, d, t) {
  var cut = K([11, 2], 1.6), lab = K([11, 5]), m = K([12, 1]);
  var s = paper() + tag("متحلل جزئياً؟", 320, 110, K(11) * (1 - m), 34, BLUE) + chain(320, 300, t, cut, m > 0);
  if (cut > 0 && cut < 1) for (var i = 0; i < 4; i++) s += draw("M" + (150 + i * 110) + " 230 l20 140", cut * 2, ORANGE, 3, ' stroke-dasharray="6 6"');
  s += label(250, 330, 150, 470, "ببتيدات", OLIVE, lab, 32);
  s += numBox("36%", 180, 600, K(12), 54) + T("منها", 180, 670, 26, INK, 700);
  s += tag("أصغر من 1250 دالتون", 440, 610, K([12, 1]), 30, ORANGE) + T("أسهل في الهضم", 440, 680, 24, MUTE, 700).replace("<text", '<text opacity="' + f(K([12, 2])) + '"');
  return s;
});
// 13: like cutting food small for a child
shot(13, cams([[S(13), [320, 250, 1.35]], [S([13, 2]), [320, 560, 1.3]]]), function (u, d, t) {
  return paper() + plate(320, 260, 1, t, K(13, 2.2)) + T("حتت صغيرة", 320, 440, 30, OLIVE, 800) +
    appear(K([13, 2]), gut(220, 600, .62, t, 1, true)) + chip("أخف على معدته", 450, 560, K([13, 2]), BLUE, 300) + chip("أسهل في الهضم", 450, 650, K([13, 3]), BLUE, 300);
});
// 14: the calm baby: less allergy, colic, constipation, crying
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + photo("calm", 40, 30, 560, 570, "طفل هادي ومرتاح", 1 + .02 * u, .3) +
    chip("حساسية أقل", 320, 628, K(14)) + chip("مغص وإمساك أقل", 320, 692, K([14, 1])) + chip("عياط أقل", 320, 756, K([14, 2]));
});
// 15–16: DHA / ARA, minerals, immunity (brochure p.7–8)
shot(15, cams([[S(15), [320, 250, 1.3]], [S(16), [320, 580, 1.3]]]), function (u, d, t) {
  var s = paper();
  s += appear(K([15, 1]), eye(470, 220, 1) + tag("DHA", 470, 330, K([15, 1]), 30, BLUE)) + appear(K([15, 1]), brain(170, 220, 1) + tag("ARA", 170, 330, K([15, 1]), 30, BLUE));
  s += T("للنظر والمخ", 320, 410, 30, INK, 800, "middle").replace("<text", '<text opacity="' + f(K([15, 2])) + '"');
  s += appear(K(16), growth(470, 580, 1, K(16, 1.6)) + T("نمو سليم", 470, 720, 28, OLIVE, 800)) + appear(K([16, 1]), shield(170, 580, 1, K([16, 1], 1)) + T("مناعة", 170, 720, 28, BLUE, 800));
  return s;
});

// ── the product card: the can and the logo ──
SCENE.outro = function (svg, u, t) {
  return hero(0, 0, 608, 356, 150, 330, 170, u, t) + G("", IMG("../img/logo.png", 282, 100, 300, 92), clamp(u / .6)) +
    '<rect x="300" y="216" width="270" height="40" rx="20" fill="#fff" opacity=".85"/>' + T("للرضّع من 0 لـ 12 شهر", 435, 244, 22, "#1f4258", 800);
};
