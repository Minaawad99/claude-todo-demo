// ── «بوابات السوبر ماركت» — the 2D shots. The six Blender shots (gate and sticker teardowns, the strip, the gates from
// above, the checkout pad, the missed pad) are laid over the panel by ../assemble.py; here those stretches are plain paper.
// The 2D drawings follow the same real objects as the Blender models (refs/): an acousto-magnetic pedestal (dark frame,
// two windows, base housing, red alarm cap), the AM label (hollow case, loose metal strip, bias magnet under it), a steel
// tuning fork, and people from the shared kit.

var STEEL = "#3b4048", STEEL_L = "#5a616c", COIL = "#c8743a", REDL = "#d8453a", CASE = "#f2efe6";

// a ring that runs out from (x,y): radius r, fading as it grows
function ring(x, y, r, col, w, op) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 3) + '" opacity="' + clamp(op).toFixed(3) + '"/>'; }
function arcs(x, y, t, col, n, rmax, dir, speed) {   // sound / field arcs running out (dir 1) or coming in (dir -1), on the right side
  var s = ""; for (var i = 0; i < n; i++) { var k = ((t * (speed || .9) + i / n) % 1), r = dir < 0 ? rmax * (1 - k) + 10 : 10 + rmax * k, op = dir < 0 ? k : 1 - k;
    s += '<path d="M' + f(x + r * Math.cos(-.7)) + ' ' + f(y + r * Math.sin(-.7)) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r * Math.cos(.7)) + ' ' + f(y + r * Math.sin(.7)) + '" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linecap="round" opacity="' + (op * .95).toFixed(3) + '"/>'; }
  return s;
}

// an acousto-magnetic pedestal seen from the front: dark frame with two windows, base housing, red alarm cap.
// o.coil 0..1 copper coil glow, o.col its colour, o.led 0..1 the alarm cap lit
function gate2d(cx, fy, H, o) {
  o = o || {}; var W = H * .34, x0 = cx - W / 2, top = fy - H, pb = fy - H * .1, r = W * .22;
  var rr = function (x, y, w, h, q) { return "M" + f(x + q) + " " + f(y) + " H" + f(x + w - q) + " Q" + f(x + w) + " " + f(y) + " " + f(x + w) + " " + f(y + q) + " V" + f(y + h - q) + " Q" + f(x + w) + " " + f(y + h) + " " + f(x + w - q) + " " + f(y + h) + " H" + f(x + q) + " Q" + f(x) + " " + f(y + h) + " " + f(x) + " " + f(y + h - q) + " V" + f(y + q) + " Q" + f(x) + " " + f(y) + " " + f(x + q) + " " + f(y) + " Z"; };
  var ww = W * .62, wx = cx - ww / 2, h1 = (pb - top) * .4, w1y = top + (pb - top) * .08, w2y = w1y + h1 + (pb - top) * .07, h2 = pb - (pb - top) * .07 - w2y;
  var d = rr(x0, top, W, pb - top, r) + " " + rr(wx, w1y, ww, h1, ww * .18) + " " + rr(wx, w2y, ww, h2, ww * .18);
  var s = '<ellipse cx="' + f(cx) + '" cy="' + f(fy + 2) + '" rx="' + f(W * .9) + '" ry="' + f(W * .12) + '" fill="' + INK + '" opacity=".14"/>';
  // base housing with vents
  s += R(cx - W * .42, pb - 4, W * .84, fy - pb + 4, "#30343b", 2, 4) + '<rect x="' + f(cx - W * .42) + '" y="' + f(pb - 4) + '" width="' + f(W * .84) + '" height="' + f(fy - pb + 4) + '" fill="url(#volSoft)"/>';
  for (var v = 0; v < 5; v++) s += '<path d="M' + f(cx - W * .25 + v * W * .12) + ' ' + f(pb + 6) + ' v' + f(fy - pb - 14) + '" stroke="#1d2025" stroke-width="2.4"/>';
  // the frame
  s += '<path d="' + d + '" fill="' + STEEL + '" fill-rule="evenodd"/><path d="' + d + '" fill="url(#volSoft)" fill-rule="evenodd"/><path d="' + d + '" fill="#000" fill-rule="evenodd" filter="url(#solid)"/>';
  // a light edge down the left side (the shine on the moulded plastic)
  s += '<path d="M' + f(x0 + W * .07) + ' ' + f(top + r) + ' V' + f(pb - r) + '" stroke="' + STEEL_L + '" stroke-width="' + f(W * .05) + '" stroke-linecap="round" opacity=".8"/>';
  // the copper coil inside the frame, glowing when it fires or listens
  if (o.coil > 0) { var cd = rr(x0 + W * .09, top + W * .09, W * .82, pb - top - W * .18, r * .7), col = o.col || COIL;
    s += '<path d="' + cd + '" fill="none" stroke="' + col + '" stroke-width="' + f(W * .09) + '" filter="url(#soft)" opacity="' + (o.coil * .8).toFixed(3) + '"/>' +
         '<path d="' + cd + '" fill="none" stroke="' + col + '" stroke-width="3.4" opacity="' + Math.min(1, .35 + o.coil).toFixed(3) + '"/>'; }
  s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the alarm cap on top
  var led = o.led || 0, lc = led > 0 ? REDL : "#7a3330";
  s += '<path d="' + rr(x0 + W * .08, top - H * .035, W * .84, H * .05, H * .02) + '" fill="' + lc + '" stroke="' + INK + '" stroke-width="2"/>';
  if (led > 0) s += '<ellipse cx="' + f(cx) + '" cy="' + f(top - H * .01) + '" rx="' + f(W * .7) + '" ry="' + f(H * .06) + '" fill="' + REDL + '" filter="url(#soft)" opacity="' + (led * .7).toFixed(3) + '"/>';
  return s;
}

// a paper shopping bag with the razor box peeking out (hangs from a hand at hx,hy)
function bag(hx, hy, s) {
  s = s || 1; var w = 64 * s, h = 78 * s, x = hx - w / 2, y = hy + 16 * s;
  return R(x + w * .55, y - 16 * s, 22 * s, 30 * s, "#24324d", 1.6, 2) + R(x + w * .58, y - 4 * s, 18 * s, 4 * s, ORANGE, 0) +
    '<path d="M' + f(hx - 14 * s) + ' ' + f(y + 2) + ' Q' + f(hx) + ' ' + f(hy - 4 * s) + ' ' + f(hx + 14 * s) + ' ' + f(y + 2) + '" fill="none" stroke="#8a6a44" stroke-width="' + f(3 * s) + '"/>' +
    R(x, y, w, h, "#c9a77a", 2, 2) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#volSoft)"/>' +
    '<path d="M' + f(x + w * .7) + ' ' + f(y) + ' V' + f(y + h) + '" stroke="#a8875c" stroke-width="1.4"/>';
}

// the AM label in a side cut: hollow case, the loose metal strip in the cavity, the bias magnet under it.
// vib 0..1 how hard the strip rings, t time
function stickerCut(cx, cy, Wd, vib, t, mag) {
  var w = Wd, h = w * .16, x = cx - w / 2, y = cy - h / 2, s = "";
  // case body (white plastic) with the cavity
  s += R(x, y, w, h, CASE, 2.4, 10) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10" fill="url(#volSoft)"/>';
  var cx0 = x + w * .05, cw = w * .9, cy0 = y + h * .14, ch = h * .46;
  s += R(cx0, cy0, cw, ch, "#dcd7c9", 1.6, 4) + '<rect x="' + f(cx0) + '" y="' + f(cy0) + '" width="' + f(cw) + '" height="' + f(ch) + '" fill="url(#volIn)"/>';
  // the strip, loose in the cavity: it bows and rings
  var sy = cy0 + ch * .58, amp = vib * ch * .3, d = "";
  for (var i = 0; i <= 40; i++) { var u = i / 40, px = cx0 + cw * .04 + cw * .92 * u, py = sy + Math.sin(u * Math.PI) * amp * Math.sin(t * 38); d += (i ? " L" : "M") + f(px) + " " + f(py); }
  s += '<path d="' + d + '" stroke="#8d939a" stroke-width="' + f(ch * .2) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#d6dade" stroke-width="' + f(ch * .07) + '" fill="none" stroke-linecap="round" transform="translate(0 ' + f(-ch * .05) + ')"/>';
  // the bias magnet under the cavity
  var my = y + h * .7, mh = h * .16;
  s += R(cx0 + cw * .02, my, cw * .96, mh, mag == null ? "#5b5f58" : mag, 1.8, 2) + '<rect x="' + f(cx0 + cw * .02) + '" y="' + f(my) + '" width="' + f(cw * .96) + '" height="' + f(mh) + '" fill="url(#vol)"/>' +
       T("N", cx0 + cw * .06, my + mh * .82, mh * .8, "#fff", 800) + T("S", cx0 + cw * .94, my + mh * .82, mh * .8, "#fff", 800);
  return { svg: s, strip: [cx, sy], magnet: [cx, my + mh / 2], top: y, bottom: y + h, x0: cx0, x1: cx0 + cw, my: my + mh / 2 };
}

// a steel tuning fork: stem, the U and two long prongs that spread a little as they ring
function fork(cx, by, H, a, t) {
  var pw = H * .07, gap = H * .09, L = H * .6, sy = by - H * .3, s = "";
  var prong = function (sg) {   // sg -1 left, +1 right
    var x = cx + sg * (gap / 2 + pw / 2), off = sg * a * Math.sin(t * 46) * H * .025, pts = [];
    pts.push([x - pw / 2, sy], [x + pw / 2, sy], [x + pw / 2 + off, sy - L], [x - pw / 2 + off, sy - L]);
    return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#b8bec6" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="url(#vol)"/>' +
      '<path d="M' + f(x - pw * .2) + ' ' + f(sy - 6) + ' L' + f(x - pw * .2 + off) + ' ' + f(sy - L + 8) + '" stroke="#eef1f4" stroke-width="' + f(pw * .18) + '" stroke-linecap="round"/>';
  };
  // the U (bow)
  var uw = gap + pw * 2, ud = "M" + f(cx - uw / 2) + " " + f(sy) + " Q" + f(cx - uw / 2) + " " + f(sy + uw * .75) + " " + f(cx) + " " + f(sy + uw * .75) + " Q" + f(cx + uw / 2) + " " + f(sy + uw * .75) + " " + f(cx + uw / 2) + " " + f(sy) + " L" + f(cx + uw / 2 - pw) + " " + f(sy) + " Q" + f(cx + uw / 2 - pw) + " " + f(sy + uw * .42) + " " + f(cx) + " " + f(sy + uw * .42) + " Q" + f(cx - uw / 2 + pw) + " " + f(sy + uw * .42) + " " + f(cx - uw / 2 + pw) + " " + f(sy) + " Z";
  s += R(cx - pw * .38, sy + uw * .7, pw * .76, by - sy - uw * .7, "#9aa1aa", 2, 3) + '<rect x="' + f(cx - pw * .38) + '" y="' + f(sy + uw * .7) + '" width="' + f(pw * .76) + '" height="' + f(by - sy - uw * .7) + '" fill="url(#vol)"/>';
  s += C(cx, by, pw * .55, "#9aa1aa", 2);
  s += '<path d="' + ud + '" fill="#b8bec6" stroke="' + INK + '" stroke-width="2.2"/><path d="' + ud + '" fill="url(#vol)"/>';
  s += prong(-1) + prong(1);
  return { svg: s, tipL: [cx - gap / 2 - pw / 2, sy - L], tipR: [cx + gap / 2 + pw / 2, sy - L], hit: [cx + gap / 2 + pw, sy - L * .55] };
}
// a rubber mallet: wooden handle, dark rubber head; ang = swing angle (deg) about the grip at gx,gy
function mallet(gx, gy, len, ang) {
  return G('rotate(' + f(ang) + ' ' + f(gx) + ' ' + f(gy) + ')', R(gx - 5, gy - len, 10, len, "#b88a5a", 1.8, 4) + '<rect x="' + f(gx - 5) + '" y="' + f(gy - len) + '" width="10" height="' + f(len) + '" fill="url(#vol)"/>' +
    '<ellipse cx="' + f(gx) + '" cy="' + f(gy - len - 14) + '" rx="22" ry="26" fill="#3a2d2a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + f(gx) + '" cy="' + f(gy - len - 14) + '" rx="22" ry="26" fill="url(#vol)"/>');
}
// the checkout deactivator pad from above: dark plate, ribs, steel trim
function pad2d(cx, cy, w) {
  var s = R(cx - w / 2 - 8, cy - w / 2 - 8, w + 16, w + 16, "#b9bcc0", 2, 6) + R(cx - w / 2, cy - w / 2, w, w, "#23262b", 1.6, 3) + '<rect x="' + f(cx - w / 2) + '" y="' + f(cy - w / 2) + '" width="' + f(w) + '" height="' + f(w) + '" fill="url(#volSoft)"/>';
  for (var i = 1; i < 8; i++) s += '<path d="M' + f(cx - w * .4) + ' ' + f(cy - w / 2 + w * i / 8) + ' H' + f(cx + w * .4) + '" stroke="#454a52" stroke-width="2.4"/>';
  return s;
}
// the razor box from above with its sticker
function box2d(cx, cy, w) { var h = w * .52; return R(cx - w / 2, cy - h / 2, w, h, "#24324d", 2, 5) + '<rect x="' + f(cx - w / 2) + '" y="' + f(cy - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#volSoft)"/>' + R(cx - w / 2, cy + h * .22, w, h * .12, ORANGE, 0) + R(cx - w * .32, cy - h * .2, w * .64, h * .26, CASE, 1.6, 3) + R(cx - w * .26, cy - h * .13, w * .52, h * .1, "#c8ccd0", 1, 1); }
function ear(x, y, s) {   // a human ear in profile (outer rim, inner fold, canal)
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M-6 -30 C14 -36 26 -18 22 0 C19 14 10 18 8 28 C6 36 -6 38 -10 30 C-14 22 -6 16 -8 6 C-10 -4 -20 -22 -6 -30 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-6 -30 C14 -36 26 -18 22 0 C19 14 10 18 8 28 C6 36 -6 38 -10 30 C-14 22 -6 16 -8 6 C-10 -4 -20 -22 -6 -30 Z" fill="url(#vol)"/><path d="M-2 -20 C10 -22 14 -10 12 0 C10 8 2 10 2 18" fill="none" stroke="' + SKIN2 + '" stroke-width="3"/>' + C(2, 4, 4, "#8f5a44", 1.4));
}

function blank() { return paper(); }
// chunk start, in seconds into the line's own shot
function ck(line, c) { var l = LN[line], ch = window.CHUNKS[line]; return (l.end - l.start) * (ch[c] || 0); }

// ── panel shots ──
// lines 4–5: Blender shot 1 (gate teardown, first half)
shot(4, still(320, 393, 1), blank);

// line 6: the coil is the ear and the mouth: it shouts a pulse, goes quiet and listens. A trace of it below.
shot(6, holdFly([320, 393, 1], [320, 470, 1.15], 2.2, 1.8), function (u, d, t) {
  var P = 1.3, ph = (u % P) / P, fire = ph < .3, s = paper();
  var gx = 150, fy = 470, H = 330;
  var col = fire ? COIL : BLUE, glow = fire ? 1 - ph / .3 * .3 : .45 + .3 * Math.sin(t * 9);
  s += appear(at(u, 0, .4), gate2d(gx, fy, H, { coil: glow, col: col }));
  // pulse rings out while firing, small rings coming back while it listens
  var cy = fy - H * .5;
  if (fire) s += arcs(gx + 40, cy, ph * 2.6, ORANGE, 3, 300, 1, 1);
  else s += arcs(gx + 40, cy, (ph - .3) * 1.6, BLUE, 2, 150, -1, 1);
  s += appear(at(u, .3, .3), tag(fire ? "يزعق" : "يسكت ويسمع", 440, 160, 1, 30, fire ? ORANGE : BLUE));
  // the trace: pulse bursts (orange), then silence with the small ring heard in it (blue)
  var gx0 = 60, gw = 520, gy = 620, span = 3.9, tr = '<g data-flat="1">' + '<path d="M' + gx0 + ' ' + gy + ' H' + (gx0 + gw) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  var pts = "", prev = null;
  for (var x = 0; x <= gw; x += 2) { var tt = x / gw * span; if (tt > u) break; var q = (tt % P) / P, y;
    if (q < .3) y = Math.sin(tt * 90) * 46; else y = Math.sin(tt * 90) * 12 * Math.exp(-(q - .3) * 6);
    var c = q < .3 ? ORANGE : BLUE; if (prev !== c) { if (pts) tr += '<path d="' + pts + '" fill="none" stroke="' + prev + '" stroke-width="2.4"/>'; pts = ""; prev = c; }
    pts += (pts ? " L" : "M") + f(gx0 + x) + " " + f(gy + y); }
  if (pts) tr += '<path d="' + pts + '" fill="none" stroke="' + prev + '" stroke-width="2.4"/>';
  tr += R(gx0, gy - 96, 16, 16, ORANGE, 0) + T("نبضة", gx0 + 70, gy - 82, 20, ORANGE, 800) + R(gx0 + 150, gy - 96, 16, 16, BLUE, 0) + T("سكوت… وسمع", gx0 + 260, gy - 82, 20, BLUE, 800) + '</g>';
  s += appear(at(u, .2, .4), tr);
  return s;
});

// lines 7–8: Blender shot 1 (second half). Lines 9–14: Blender shots 2 and 3
shot(7, still(320, 393, 1), blank);

// line 15: the bias magnet under the strip tunes it to that one note
shot(15, holdFly([320, 393, 1], [320, 400, 1.12], 1.6, 1.8), function (u, d, t) {
  var s = paper(), K = stickerCut(320, 400, 470, .5 + .2 * Math.sin(t * 3), t);
  s += appear(at(u, 0, .4), K.svg);
  // field lines from the magnet's ends arching over the strip
  var fl = ""; [60, 95, 130].forEach(function (hh, i) { var d = "M" + f(K.x0 + 14) + " " + f(K.my) + " C" + f(K.x0 - 20 - i * 8) + " " + f(K.top - hh) + " " + f(K.x1 + 20 + i * 8) + " " + f(K.top - hh) + " " + f(K.x1 - 14) + " " + f(K.my);
    fl += draw(d, at(u, .5 + i * .15, .8), BLUE, 2.4, ' stroke-dasharray="8 7" stroke-dashoffset="' + f(-t * 30) + '" opacity=".85"'); });
  s += fl;
  s += label(K.x0 + 80, K.my, 200, 540, "مغناطيس صغير", OLIVE, at(u, .4, .6), 24) + label(K.x1 - 90, K.strip[1], 470, 610, "الشريط", INK, at(u, .8, .6), 24);
  s += appear(at(u, 1.4, .4), numBox("58,000", 320, 170, 1, 34)) + appear(at(u, 1.6, .4), T("مرة في الثانية، مظبوطة", 320, 222, 20, BLUE, 700));
  return s;
});

// line 16: walking through the gates with the bag
shot(16, still(320, 393, 1), function (u, d, t) {
  var s = paper(), fy = 640, x = 250 + u * 170, ph = u * Math.PI * 2 * 1.7;
  s += gate2d(360, fy - 30, 300, { coil: .3 + .2 * Math.sin(t * 9), col: COIL });
  var o = Object.assign({ x: x, s: .8, dir: 1, lean: 3, breath: (Math.sin(t * 2) + 1) / 2, face: { eyes: 1, mouth: "neutral" }, outfit: "casual" }, walkPose(ph, 1));
  o.y = sideHipY(o, fy); var P = PERSON.side(o);
  s += P.svg; var wr = P.joints.wrist; if (wr) s += bag(wr[0], wr[1], .9);
  s += gate2d(430, fy + 20, 310, { coil: .3 + .2 * Math.sin(t * 9), col: COIL });
  return s;
});

// lines 17–18: Blender shot 4
shot(17, still(320, 393, 1), blank);

// line 19: like a tuning fork: strike it once and it keeps ringing
shot(19, holdFly([320, 400, 1], [330, 320, 1.25], 1.2, 1.1), function (u, d, t) {
  var s = paper(), hit = .45, a = u < hit ? 0 : Math.exp(-(u - hit) * .25), F = fork(300, 690, 600, a, t);
  s += F.svg;
  var sw = u < hit ? lerp(-40, 0, ease(u / hit)) : -18 * ease((u - hit) / .5);
  s += mallet(520, 520, 150, sw - 40);
  if (u > hit) { s += arcs(F.tipR[0] + 20, F.tipR[1] + 40, u, ORANGE, 3, 200, 1, .8) + G("scale(-1 1) translate(-600 0)", arcs(600 - F.tipL[0] + 20, F.tipL[1] + 40, u + .3, ORANGE, 3, 200, 1, .8)); }
  s += label(F.hit[0], F.hit[1], 470, 300, "تخبطها مرة", ORANGE, at(u, hit, .5), 24);
  s += appear(at(u, 1.3, .4), tag("وتفضل ترن", 140, 600, 1, 30, ORANGE));
  return s;
});

// lines 20–25: Blender shots 4, 5 and 6
shot(20, still(320, 393, 1), blank);

// line 26: many think the gate checks the receipt. No.
shot(26, still(320, 393, 1), function (u, d, t) {
  var s = paper(), fy = 690, no = d - .75;
  s += gate2d(500, fy, 380, { coil: .25 });
  var P = PERSON.front({ x: 220, y: fy - 214, s: .82, legs: "stand", outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2,
    face: { mouth: u > no ? "o" : "smile", brows: u > no ? "raised" : "neutral", look: [.7, -.2] }, head: { turn: .35 },
    arms: [{ rel: [-10, 150], hand: "relaxed", bend: -1 }, { to: [330, fy - 330], hand: "relaxed", bend: 1, rot: -80 }] });
  s += P.svg;
  // the receipt in his raised hand
  var rx = 336, ry = fy - 372;
  s += G('rotate(-8 ' + rx + ' ' + ry + ')', R(rx - 26, ry - 70, 52, 96, "#fbf8f0", 1.8, 2) + (function () { var q = ""; for (var i = 0; i < 7; i++) q += '<path d="M' + (rx - 18) + ' ' + (ry - 56 + i * 11) + ' h' + (i % 3 ? 30 : 22) + '" stroke="#9a9384" stroke-width="2"/>'; return q; })() + '<path d="M' + (rx - 26) + ' ' + (ry + 26) + ' l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l4 4" fill="none" stroke="' + INK + '" stroke-width="1.6"/>');
  // the "look" the myth imagines: a dashed sight line from the gate to the receipt
  s += draw("M" + 470 + " " + (fy - 330) + " L" + (rx + 30) + " " + (ry - 20), at(u, .3, .8) * (u > no ? 0 : 1), MUTE, 2.4, ' stroke-dasharray="7 7"');
  s += appear(at(u, .6, .4) * (u > no ? 0 : 1), tag("الفاتورة؟", 470, 150, 1, 28, INK));
  s += cross(rx, ry - 20, 1.4, at(u, no, .45));
  return s;
});

// line 27: in short — four steps, one per caption chunk
shot(27, still(320, 393, 1), function (u, d, t) {
  var s = paper(), tiles = [[170, 230], [470, 230], [170, 560], [470, 560]], k0 = [.2, ck(27, 1) + .1, ck(27, 2) + .1, ck(27, 3) + .1];
  var names = ["نبضة", "شريط بيرن", "بوابة بتسمع", "الدفع بيسكّته"], cols = [ORANGE, BLUE, BLUE, ORANGE];
  tiles.forEach(function (p, i) {
    var k = at(u, k0[i], .45); if (k <= 0) return; var x = p[0], y = p[1], g = "";
    g += '<rect x="' + (x - 135) + '" y="' + (y - 145) + '" width="270" height="290" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
    if (i === 0) g += gate2d(x - 50, y + 100, 200, { coil: .7 + .3 * Math.sin(t * 10) }) + arcs(x - 20, y, t, ORANGE, 3, 110, 1, 1);
    if (i === 1) g += G('translate(' + x + ' ' + (y + 10) + ') scale(.42) translate(-320 -400)', stickerCut(320, 400, 540, .8, t).svg) + arcs(x + 40, y - 10, t, BLUE, 3, 90, 1, 1.2);
    if (i === 2) g += gate2d(x - 50, y + 100, 200, { coil: .6, col: BLUE }) + arcs(x - 20, y, t, BLUE, 3, 110, -1, 1);
    if (i === 3) g += pad2d(x, y + 15, 150) + box2d(x, y + 10, 120) + cross(x + 70, y - 70, .7, at(u, k0[i] + .5, .4));
    g += callout(String(i + 1), x - 112, y - 122, 1, 16) + T(names[i], x + 10, y + 128, 24, cols[i], 800);
    s += appear(k, g);
  });
  return s;
});

// line 28: the strip rings right beside you — about three times higher than your ears can hear
shot(28, holdFly([320, 393, 1], [320, 330, 1.12], ck(28, 2) + .2, 1.8), function (u, d, t) {
  var s = paper(), fy = 650;
  // a man walking in place on the panel floor, the bag ringing by his side, his ear hearing nothing
  var ph = t * Math.PI * 2 * 1.2, o = Object.assign({ x: 200, s: .72, dir: 1, lean: 3, breath: (Math.sin(t * 2) + 1) / 2, face: { eyes: 1, mouth: "neutral" }, outfit: "casual" }, walkPose(ph, .8));
  o.y = sideHipY(o, fy); var P = PERSON.side(o); s += appear(at(u, 0, .4), P.svg);
  var wr = P.joints.wrist; if (wr) { s += bag(wr[0], wr[1], .85); s += arcs(wr[0] + 30, wr[1] + 50, t, BLUE, 3, 120, 1, 1.4); }
  // the chart: what the ear hears (20 to 20,000 a second) and where the strip rings (58,000), on a log scale
  var x0 = 80, x1 = 570, y = 190, lg = function (v) { return x0 + (x1 - x0) * (Math.log10(v) - 1) / (5 - 1); };
  var c = '<g data-flat="1">' + draw("M" + x0 + " " + y + " H" + x1, at(u, .3, .6), INK, 2.2);
  [10, 100, 1000, 10000, 100000].forEach(function (v, i) { c += '<path d="M' + f(lg(v)) + ' ' + (y - 8) + ' v16" stroke="' + INK + '" stroke-width="1.6" opacity="' + at(u, .4 + i * .08, .3).toFixed(2) + '"/>'; });
  var kb = at(u, .8, .6);
  c += '<rect x="' + f(lg(20)) + '" y="' + (y - 26) + '" width="' + f((lg(20000) - lg(20)) * kb) + '" height="20" fill="' + OLIVE + '" opacity=".85"/>';
  c += appear(kb, T("اللي ودنك بتسمعه", (lg(20) + lg(20000)) / 2, y - 40, 22, OLIVE, 800) + N("20,000", lg(20000), y + 40, 22, INK));
  var km = at(u, ck(28, 2), .5);
  c += appear(km, '<path d="M' + f(lg(58000)) + ' ' + (y - 60) + ' V' + (y + 6) + '" stroke="' + ORANGE + '" stroke-width="4"/>' + C(lg(58000), y - 64, 8, ORANGE, 2) + T("الشريط: 58,000", lg(58000) + 20, y - 84, 22, ORANGE, 800, "start"));
  var ka = at(u, ck(28, 3), .6);
  c += arrow(lg(20000), y + 70, lg(20000) + (lg(58000) - lg(20000)) * ka, y + 70, ORANGE, 3, ka) + appear(ka, N("×3", (lg(20000) + lg(58000)) / 2, y + 108, 30, ORANGE));
  s += c + '</g>';
  var hy = fy - 400 * .72 * .91; s += label(203, hy, 300, hy - 40, "ودنك مش سامعاه", MUTE, at(u, 1.2, .6), 22);
  return s;
});

// ── the cards ──
SCENE.bumper = function (u, t) {
  var P = 1.1, ph = (u % P) / P;
  return gate2d(90, 205, 150, { coil: ph < .35 ? 1 : .4, col: ph < .35 ? COIL : BLUE }) + (ph < .35 ? arcs(110, 130, ph * 2.8, ORANGE, 2, 70, 1, 1) : arcs(110, 130, ph * 1.6, BLUE, 2, 50, -1, 1));
};
SCENE.outro = function (svg, u, t) {
  var s = gate2d(110, 262, 230, { coil: .5 + .3 * Math.sin(t * 8) }) + G('translate(300 150) scale(.38) translate(-320 -400)', stickerCut(320, 400, 540, .7, t).svg) + arcs(350, 130, t, BLUE, 2, 70, 1, 1.2) + pad2d(490, 160, 140) + box2d(490, 156, 110);
  return s + callout("1", 60, 40, ease(u / .3)) + callout("2", 230, 95, ease(u / .3 - .5)) + callout("3", 420, 70, ease(u / .3 - 1));
};
