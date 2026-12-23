/* «هوا سام» (cairo-smog) — the city. Cairo's roofs after real photos (refs/SOURCES.md): red-brick and concrete-frame blocks, ochre
   plaster blocks with shutters, balconies with washing, AC units, roofs full of satellite dishes (all facing the same way, as in
   life), water tanks, aerials, a pigeon loft, a Mamluk minaret and dome, the Cairo Tower with its lattice, the pyramids in the haze.
   Uses KH's helpers (keratin-hair/sketch/draw.js + draw2.js, the locked look). Static parts are cached; smoke and lights move. */
var SM = (function () {
var K = KH, f = K.f, line = K.line, solid = K.solid, vol = K.vol, CR = K.CR, G = K.G, place = K.place, rnd = K.rnd, INK = "#2a2016";
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function hx(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, k) { a = hx(a); b = hx(b); return "#" + a.map(function (v, i) { return ("0" + Math.round(lerp(v, b[i], clamp(k))).toString(16)).slice(-2); }).join(""); }
function dark(c, k) { return mix(c, "#1a130c", k); }
function lite(c, k) { return mix(c, "#fff6df", k); }
function S(seed) { var i = seed * 131; return function (a, b) { i++; var r = rnd(i); return a == null ? r : a + (b - a) * r; }; }
function P(p, fill, sw, ex) { return '<path d="M' + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L") + 'Z" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"' : "") + (ex || "") + "/>"; }
function R(x, y, w, h, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + "/>"; }
function E(x, y, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + "/>"; }
function L(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + " " + f(y1) + "L" + f(x2) + " " + f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (ex || "") + "/>"; }
var DEFS = '<defs>' +
  '<linearGradient id="smFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a130c" stop-opacity=".34"/></linearGradient>' +
  '<linearGradient id="smSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a130c" stop-opacity=".05"/><stop offset="1" stop-color="#1a130c" stop-opacity=".45"/></linearGradient>' +
  '<linearGradient id="smCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a130c" stop-opacity=".25"/><stop offset=".28" stop-color="#fff" stop-opacity=".4"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a130c" stop-opacity=".62"/></linearGradient>' +
  '<pattern id="smBrick" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H12M0 4H12M3 0V4M9 4V8" stroke="#4a1f12" stroke-width=".7" opacity=".55"/></pattern>' +
  '<radialGradient id="smPuffB" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#8f7a5c" stop-opacity=".95"/><stop offset=".5" stop-color="#8f7a5c" stop-opacity=".5"/><stop offset="1" stop-color="#8f7a5c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smPuffD" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#4a4238" stop-opacity=".9"/><stop offset=".55" stop-color="#4a4238" stop-opacity=".42"/><stop offset="1" stop-color="#4a4238" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smPuffL" cx=".45" cy=".4" r=".5"><stop offset="0" stop-color="#e6d2a4" stop-opacity=".9"/><stop offset=".5" stop-color="#d8c092" stop-opacity=".5"/><stop offset="1" stop-color="#d8c092" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smPuffW" cx=".45" cy=".4" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#eef1f2" stop-opacity=".5"/><stop offset="1" stop-color="#eef1f2" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smPuffO" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e89a4a" stop-opacity=".7"/><stop offset="1" stop-color="#e89a4a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".9"/><stop offset=".35" stop-color="#ffc46a" stop-opacity=".35"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smMoon" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe9"/><stop offset=".6" stop-color="#efe3bd"/><stop offset="1" stop-color="#b9a87c"/></radialGradient>' +
  '<linearGradient id="smNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1730"/><stop offset=".25" stop-color="#26304f"/><stop offset=".42" stop-color="#5d5262"/><stop offset=".55" stop-color="#a0714f"/><stop offset=".68" stop-color="#8a6a4c"/><stop offset="1" stop-color="#4d3f34"/></linearGradient>' +
  '<linearGradient id="smNoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c2a0"/><stop offset=".16" stop-color="#efd8b6"/><stop offset=".36" stop-color="#ecd0a6"/><stop offset=".47" stop-color="#ddbd90"/><stop offset=".7" stop-color="#c9a87c"/><stop offset="1" stop-color="#a98a63"/></linearGradient><linearGradient id="smVeilL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6cba4" stop-opacity="0"/><stop offset=".6" stop-color="#e3c69c" stop-opacity=".85"/><stop offset="1" stop-color="#dcbc90" stop-opacity="0"/></linearGradient><linearGradient id="smVeilN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a52" stop-opacity="0"/><stop offset=".6" stop-color="#93704f" stop-opacity=".75"/><stop offset="1" stop-color="#6d5545" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="smClear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8de"/><stop offset=".6" stop-color="#c9e2ee"/><stop offset="1" stop-color="#f0e8d2"/></linearGradient>' +
  "</defs>";
// ── the colour of a thing at a time of day and a distance: o.nk night, o.hz haze ──
function tone(o) { return function (c) { return mix(mix(c, "#1b2340", (o.nk || 0)), o.hazeCol || "#b89c70", o.hz || 0); }; }
var PAL = { brick: ["#b5553a", "#a84a33", "#c06a48"], ochre: ["#d9b26a", "#e2c184", "#cfa35c", "#e8cf9a"], grey: ["#b3a186", "#a08f76", "#c2b196"] },
    SHUT = ["#3f7a63", "#6a4a2e", "#3c6f8e", "#7d8a5a", "#8a5a35"], CLO = ["#c8434a", "#3f6ea8", "#f1ece0", "#e0b23c", "#5a8f6a", "#8a4a7a", "#efe9da"];

// a satellite dish: a deep bowl on its pole, the feed arm in front; every dish in Cairo looks the same way (Nilesat)
function dish(x, y, s, T) { return place(x, y, s,
  L(0, 0, 0, -13, T("#5b5750"), 2.2) + L(-6, 1, 6, 1, T("#5b5750"), 2) + L(0, -8, 5, 0, T("#5b5750"), 1.2) +
  '<g transform="translate(0 -17) rotate(-28)">' + E(1.6, .6, 6.6, 11, T("#7d766a"), 1) + E(0, 0, 6.2, 10.6, T("#ded8c8"), 1.1) + '<path d="M-3 -8 C1 -5 2.5 4 -1 9.4 C-7 7 -7.4 -6 -3 -8Z" fill="#fff" opacity=".45"/><path d="M4 -7.6 C6 -2 5.6 5 2.4 9.4 C1 5 2 -4 4 -7.6Z" fill="#1a130c" opacity=".3"/>' +
  L(1, 9, -11, 1.5, T("#4a463f"), 1.2) + L(0, -9, -11, 1.5, T("#4a463f"), .7) + R(-13.4, -.4, 4.4, 3.4, T("#8a8478"), .8) + "</g>"); }
function tank(x, y, s, T, col) { col = T(col || "#e9e4d6"); var o = L(-8, 0, -8, -7, T("#4a463f"), 1.8) + L(8, 0, 8, -7, T("#4a463f"), 1.8) + L(-9, -6, 9, -6, T("#4a463f"), 2.2) + L(-8, 0, 8, -6, T("#4a463f"), 1);
  o += '<path d="M-10 -7 V-26 C-10 -30 -6 -31 0 -31 C6 -31 10 -30 10 -26 V-7 C6 -4.6 -6 -4.6 -10 -7Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M-10 -7 V-26 C-10 -30 -6 -31 0 -31 C6 -31 10 -30 10 -26 V-7 C6 -4.6 -6 -4.6 -10 -7Z" fill="url(#smCyl)"/>';
  [-11, -15, -19, -23].forEach(function (yy) { o += '<path d="M-10 ' + yy + " C-6 " + (yy + 2.2) + " 6 " + (yy + 2.2) + " 10 " + yy + '" stroke="' + INK + '" stroke-width=".7" fill="none" opacity=".5"/>'; });
  o += E(0, -31, 3.4, 1.4, dark(col, .3), .9) + L(10, -10, 14, -10, T("#4a463f"), 1.1) + L(14, -10, 14, 0, T("#4a463f"), 1.1); return place(x, y, s, o); }
function aerial(x, y, s, T) { var o = L(0, 0, 0, -34, T("#4a463f"), 1.3) + L(-11, -31, 11, -27, T("#4a463f"), 1); for (var i = 0; i < 6; i++) { var u = -10 + i * 4; o += L(u, -31 + (u + 11) * .18 - 5 + i * .4, u, -31 + (u + 11) * .18 + 5 - i * .4, T("#4a463f"), .8); } return place(x, y, s, o); }
function acUnit(x, y, s, T) { return place(x, y, s, R(0, 0, 15, 10.5, T("#dcd6c6"), 1) + E(5.6, 5.2, 4, 4, T("#6d675c"), .8) + L(5.6, 1.6, 5.6, 8.8, T("#cfc9ba"), .7) + L(2, 5.2, 9.2, 5.2, T("#cfc9ba"), .7) + L(11.4, 2.4, 13.6, 2.4, T("#6d675c"), .8) + L(11.4, 4.6, 13.6, 4.6, T("#6d675c"), .8) + L(11.4, 6.8, 13.6, 6.8, T("#6d675c"), .8) + L(1, 10.5, 1, 13, T("#4a463f"), 1.2) + L(14, 10.5, 14, 13, T("#4a463f"), 1.2) + '<path d="M13 13 C14 20 12 26 13 34" stroke="#1a130c" stroke-width="1.4" opacity=".28" fill="none"/>'); }
// washing on a line: shirts, trousers, sheets, each with its fold and pegs
function washing(x0, y0, x1, y1, n, r, T, s) { var o = '<path d="M' + f(x0) + " " + f(y0) + "Q" + f((x0 + x1) / 2) + " " + f((y0 + y1) / 2 + 4 * s) + " " + f(x1) + " " + f(y1) + '" stroke="' + T("#3a352c") + '" stroke-width="' + f(.8 * s) + '" fill="none"/>';
  for (var i = 0; i < n; i++) { var u = (i + .5) / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + 4 * s * 2 * u * (1 - u), c = T(CLO[Math.floor(r() * 7)]), k = r(), w = (x1 - x0) / n * .82, h = (9 + r() * 7) * s;
    var d = k < .4 ? "M" + f(x - w / 2) + " " + f(y) + "L" + f(x + w / 2) + " " + f(y + .6) + "L" + f(x + w * .62) + " " + f(y + h * .42) + "L" + f(x + w * .34) + " " + f(y + h * .4) + "L" + f(x + w * .36) + " " + f(y + h) + "L" + f(x - w * .36) + " " + f(y + h * .97) + "L" + f(x - w * .34) + " " + f(y + h * .4) + "L" + f(x - w * .62) + " " + f(y + h * .42) + "Z"
      : k < .7 ? "M" + f(x - w * .4) + " " + f(y) + "L" + f(x + w * .4) + " " + f(y) + "L" + f(x + w * .44) + " " + f(y + h * 1.25) + "L" + f(x + w * .06) + " " + f(y + h * 1.25) + "L" + f(x) + " " + f(y + h * .4) + "L" + f(x - w * .06) + " " + f(y + h * 1.25) + "L" + f(x - w * .44) + " " + f(y + h * 1.25) + "Z"
      : "M" + f(x - w / 2) + " " + f(y) + "L" + f(x + w / 2) + " " + f(y) + "L" + f(x + w * .47) + " " + f(y + h * 1.3) + "Q" + f(x) + " " + f(y + h * 1.42) + " " + f(x - w * .47) + " " + f(y + h * 1.28) + "Z";
    o += '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + f(.75 * s) + '" stroke-linejoin="round"/>' + L(x + w * .15, y + 1.5 * s, x + w * .2, y + h * .85, "#1a130c", f(1.1 * s), ' opacity=".22"') + L(x - w * .2, y + 1.5 * s, x - w * .22, y + h * .7, "#fff", f(1 * s), ' opacity=".4"'); }
  return o; }

// ── ONE CAIRO BLOCK: front face, shaded side face, the roof seen from above and what lives on it.
//    (x, y) bottom-left of the front, w × h the front. o: seed, kind "brick" | "ochre" | "grey", s detail size, dx/dy the depth, nk, hz, det 0..2 ──
function block(x, y, w, h, o) {
  var r = S(o.seed), T = tone(o), s = o.s || 1, kind = o.kind || ["brick", "ochre", "grey"][Math.floor(r() * 3)], base = o.col || PAL[kind][Math.floor(r() * PAL[kind].length)], det = o.det == null ? 2 : o.det,
      dx = o.dx == null ? w * .28 : o.dx, dy = o.dy == null ? w * .13 : o.dy, sw = f(1.5 * Math.min(1, s * 1.1)), out = "", top = y - h, lights = [];
  var col = T(base), sd = T(dark(base, .42)), roofC = T("#c9b48c");
  // side face, courses and streaks
  out += P([[x + w, top], [x + w + dx, top - dy], [x + w + dx, y - dy], [x + w, y]], sd, sw);
  if (det > 0) { var nf = Math.max(3, Math.round(h / (9 * s))); for (var i = 1; i < nf; i++) out += L(x + w, top + h * i / nf, x + w + dx, top + h * i / nf - dy, "#1a130c", f(.6 * s), ' opacity=".28"');
    for (i = 0; i < 4; i++) { var u = r(.1, .9), sx = x + w + dx * u, sy = top - dy * u; out += L(sx, sy, sx + r(-1, 1), sy + h * r(.2, .7), "#1a130c", f(r(1, 3) * s), ' opacity=".13"'); } }
  out += P([[x + w, top], [x + w + dx, top - dy], [x + w + dx, y - dy], [x + w, y]], "url(#smSide)", 0);
  // front face
  out += R(x, top, w, h, col, sw); if (kind === "brick" && det > 0) out += '<g transform="translate(' + f(x) + " " + f(top) + ") scale(" + f(s * .9) + ')">' + R(0, 0, w / s / .9, h / s / .9, "url(#smBrick)", 0) + "</g>";
  // floors and bays
  var fh = (o.fh || 25) * s, bw = (o.bw || 24) * s, nF = Math.max(1, Math.floor(h / fh)), nB = Math.max(1, Math.round(w / bw)), FH = h / nF, BW = w / nB, frame = T("#cbbd9f"), shC = T(SHUT[Math.floor(r() * 5)]);
  for (var b = 0; b < nB; b++) { var balc = r() < (kind === "ochre" ? .5 : .3), bx = x + b * BW;
    for (var fl = 0; fl < nF; fl++) { var by = top + fl * FH, ww = BW * r(.4, .52), wh = FH * .5, wx = bx + (BW - ww) / 2, wy = by + FH * .24, lit = o.nk && r() < (o.lit == null ? .34 : o.lit), glass = lit ? mix("#ffd277", o.hazeCol || "#b89c70", (o.hz || 0) * .6) : T(r() < .5 ? "#2c3440" : "#3b3a38");
      if (lit) lights.push([wx + ww / 2, wy + wh / 2, ww]);
      if (balc && det > 0) { // a balcony: the dark opening, a slab with its shade, the railing, sometimes washing
        out += R(bx + BW * .08, wy - FH * .06, BW * .84, wh + FH * .28, T(dark(base, .55)), 0) + R(wx, wy, ww, wh + FH * .2, glass, f(.8 * s)) + L(wx + ww / 2, wy, wx + ww / 2, wy + wh + FH * .2, INK, f(.7 * s));
        var ry = by + FH * .66, rh = FH * .26; out += R(bx + BW * .03, ry, BW * .94, rh, T(lite(base, .16)), f(.9 * s));
        if (r() < .55) { for (var q = 1; q < 7; q++) out += L(bx + BW * (.03 + .94 * q / 7), ry + rh * .12, bx + BW * (.03 + .94 * q / 7), ry + rh * .88, INK, f(.8 * s), ' opacity=".6"'); } else out += L(bx + BW * .08, ry + rh * .3, bx + BW * .92, ry + rh * .3, "#fff", f(.9 * s), ' opacity=".4"');
        out += R(bx + BW * .03, ry + rh, BW * .94, FH * .09, "#1a130c", 0, ' opacity=".38"');
        if (det > 1 && r() < .5) out += washing(bx + BW * .06, ry - FH * .02, bx + BW * .94, ry - FH * .02, 4, r, T, s * .62);
      } else {
        out += R(wx - 1 * s, wy - 1 * s, ww + 2 * s, wh + 2 * s, T(lite(base, .35)), f(.7 * s)) + R(wx, wy, ww, wh, glass, f(.8 * s)) + L(wx + ww / 2, wy, wx + ww / 2, wy + wh, INK, f(.7 * s)) + (det > 0 ? L(wx, wy + wh * .34, wx + ww, wy + wh * .34, INK, f(.5 * s)) : "");
        if (!lit && det > 0) out += P([[wx + ww * .12, wy + 1], [wx + ww * .36, wy + 1], [wx + ww * .14, wy + wh * .8], [wx + 1, wy + wh * .8]], "#fff", 0, ' opacity=".22"');
        if (det > 0 && kind !== "brick" && r() < .62) { [-1, 1].forEach(function (sg) { var px = sg < 0 ? wx - ww * .46 : wx + ww + 0, pw = ww * .44; out += R(px, wy - .5 * s, pw, wh + 1 * s, shC, f(.8 * s)); if (det > 1) for (var z = 1; z < 6; z++) out += L(px + 1 * s, wy + wh * z / 6, px + pw - 1 * s, wy + wh * z / 6, INK, f(.5 * s), ' opacity=".5"'); }); }
        out += R(wx - 2 * s, wy + wh + 1 * s, ww + 4 * s, 2 * s, T(lite(base, .3)), f(.5 * s)) + (det > 0 ? L(wx + ww * .2, wy + wh + 3 * s, wx + ww * .2, wy + wh + FH * .3, "#1a130c", f(1.4 * s), ' opacity=".18"') : "");
        if (det > 1 && r() < .3) out += acUnit(wx + ww * .1, wy + wh + 2.4 * s, s * .62, T);
      } } }
  if (kind === "brick") { for (b = 0; b <= nB; b++) out += R(x + b * BW - 1.9 * s, top, 3.8 * s, h, frame, f(.7 * s)); for (fl = 0; fl <= nF; fl++) out += R(x, top + fl * FH - 1.7 * s, w, 3.4 * s, frame, f(.7 * s)); }
  out += R(x, top, w, h, "url(#smFace)", 0) + R(x, top, w, h, "none", sw);
  // roof, parapet and what stands on it
  out += P([[x, top], [x + dx, top - dy], [x + w + dx, top - dy], [x + w, top]], roofC, sw) + P([[x + w * .06, top - dy * .12], [x + dx + w * .04, top - dy * .84], [x + w * .95 + dx, top - dy * .84], [x + w * .94, top - dy * .12]], T(dark("#c9b48c", .2)), f(.7 * s)) +
    P([[x + w * .06, top - dy * .12], [x + dx * .55 + w * .06, top - dy * .55], [x + w * .5, top - dy * .4], [x + w * .5, top - dy * .12]], "#1a130c", 0, ' opacity=".14"');
  if (o.roof !== false && det > 0) { var N = Math.max(2, Math.round(w / (26 * s))) + (o.more || 0), items = [];
    for (i = 0; i < N; i++) items.push([r(.06, .94), r(.1, .9), r(), r(.85, 1.25)]); items.sort(function (a, b) { return b[1] - a[1]; });
    if (r() < .75 || o.room) { var rx = x + w * r(.1, .55) + dx * .5, rw = Math.min(w * .32, 44 * s), rh2 = 20 * s, ryb = top - dy * .5; out += P([[rx + rw, ryb - rh2], [rx + rw + rw * .3, ryb - rh2 - rw * .12], [rx + rw + rw * .3, ryb - rw * .12], [rx + rw, ryb]], sd, f(.9 * s)) + R(rx, ryb - rh2, rw, rh2, T(lite(base, .1)), f(.9 * s)) + R(rx, ryb - rh2, rw, rh2, "url(#smFace)", 0) + P([[rx, ryb - rh2], [rx + rw * .3, ryb - rh2 - rw * .12], [rx + rw * 1.3, ryb - rh2 - rw * .12], [rx + rw, ryb - rh2]], roofC, f(.9 * s)) + R(rx + rw * .3, ryb - rh2 * .78, rw * .26, rh2 * .78, T("#5a3d26"), f(.7 * s)) + dish(rx + rw * .8, ryb - rh2 - rw * .06, s * .75, T); }
    items.forEach(function (it) { var ix = x + w * it[0] + dx * it[1], iy = top - dy * it[1]; out += it[2] < .55 ? dish(ix, iy, s * .82 * it[3], T) : it[2] < .78 ? tank(ix, iy, s * .82 * it[3], T, it[3] > 1.05 ? "#e9e4d6" : "#3f7fae") : aerial(ix, iy, s * .9 * it[3], T); });
    if (det > 1 && r() < .8) out += L(x + w * .08 + dx * .2, top - dy * .2, x + w * .08 + dx * .2, top - dy * .2 - 17 * s, T("#5a3d26"), f(1.6 * s)) + L(x + w * .72 + dx * .2, top - dy * .2, x + w * .72 + dx * .2, top - dy * .2 - 17 * s, T("#5a3d26"), f(1.6 * s)) + washing(x + w * .08 + dx * .2, top - dy * .2 - 16 * s, x + w * .72 + dx * .2, top - dy * .2 - 16 * s, Math.max(3, Math.round(w / (15 * s))), r, T, s * .8); }
  return { svg: out, lights: lights };
}

// ── THE CAIRO TOWER, from the real one's proportions: a round shaft wrapped in a lattice of diamonds (two families of helices),
//    a crown of lotus points, a collar with two rows of windows, three tiers and the mast. (x, y) the foot, H the height ──
function tower(x, y, H, o) { o = o || {}; var T = tone(o), W = 66, out = "", c = T("#cfa77a"), cd = T(dark("#cfa77a", .5)), yT = -850, id = "smtw" + Math.round(x);
  out += R(-W, yT, 2 * W, -yT, T("#3a2a1c"), 3);                                                         // the dark inside the lattice
  out += R(-W * .3, yT, W * .5, -yT, T("#7a5c3e"), 0) + R(-W * .3, yT, W * .5, -yT, "url(#smCyl)", 0);   // the lift shaft seen through it
  var lat = "", hi = ""; for (var fam = -1; fam <= 1; fam += 2) for (var i = 0; i < 16; i++) { var d = "", pen = false, d2 = "";
    for (var k = 0; k <= 120; k++) { var yy = yT * k / 120, th = i / 16 * 2 * Math.PI + fam * k / 120 * 15, cs = Math.cos(th); if (cs < -.02) { pen = false; continue; } var xx = Math.sin(th) * W; d += (pen ? "L" : "M") + f(xx) + " " + f(yy); pen = true; }
    lat += '<path d="' + d + '" stroke="' + INK + '" stroke-width="12.5" fill="none"/>'; hi += '<path d="' + d + '" stroke="' + (fam > 0 ? c : T(lite("#cfa77a", .22))) + '" stroke-width="8.6" fill="none"/>'; }
  out += lat + hi + R(-W, yT, 2 * W, -yT, "url(#smCyl)", 3);
  // crown of points
  var cr = "", n = 9; for (i = 0; i < n; i++) { var a0 = -90 + i * 180 / n, a1 = a0 + 180 / n, x0 = Math.sin(a0 * Math.PI / 180), x1 = Math.sin(a1 * Math.PI / 180), xm = Math.sin((a0 + a1) / 2 * Math.PI / 180); cr += P([[x0 * W, yT + 8], [xm * W * 1.2, yT - 48], [x1 * W, yT + 8]], T(lite("#cfa77a", .12)), 3) + P([[xm * W * 1.05, yT + 2], [xm * W * 1.2, yT - 46], [x1 * W, yT + 6]], "#1a130c", 0, ' opacity=".28"'); }
  // collar, window rows, tiers, mast
  out += R(-57, -980, 114, 130, T("#d9b487"), 3); [[-968, 40], [-922, 34]].forEach(function (b) { out += R(-59, b[0] - 5, 118, b[1] + 10, T("#e4c59c"), 2.4) + R(-57, b[0], 114, b[1], T(o.nk ? "#ffd277" : "#3a4652"), 2); for (var q = 0; q <= 10; q++) { var qx = Math.sin((-90 + q * 18) * Math.PI / 180) * 57; out += L(qx, b[0], qx, b[0] + b[1], T("#e4c59c"), 3) + L(qx + 2, b[0], qx + 2, b[0] + b[1], INK, 1); } out += L(-57, b[0] + b[1] / 2, 57, b[0] + b[1] / 2, T("#e4c59c"), 2); });
  out += R(-59, -980, 118, 130, "url(#smCyl)", 0) + cr;
  out += P([[-54, -980], [-46, -998], [46, -998], [54, -980]], T("#d9b487"), 3) + R(-40, -1010, 80, 14, T("#e4c59c"), 2.6) + P([[-27, -1010], [-27, -1040], [-22, -1050], [22, -1050], [27, -1040], [27, -1010]], T("#d9b487"), 2.8) + P([[-54, -980], [-46, -998], [-40, -1010], [-27, -1050], [27, -1050], [40, -1010], [54, -980]], "url(#smCyl)", 0) +
    P([[-13, -1050], [-6, -1090], [-4.5, -1290], [4.5, -1290], [6, -1090], [13, -1050]], T("#a8764e"), 2.6) + P([[1, -1050], [2, -1290], [4.5, -1290], [6, -1090], [13, -1050]], "#1a130c", 0, ' opacity=".35"') + R(-14, -1300, 28, 8, T("#6a4a33"), 2.4) + L(0, -1300, 0, -1312, T("#6a4a33"), 3);
  if (o.nk) out += '<circle cx="0" cy="-1314" r="' + f(16 + 6 * Math.sin(now() * 3)) + '" fill="#ff5a3a" opacity=".5"/><circle cx="0" cy="-1314" r="6" fill="#ff7a5a"/>';
  return place(x, y, H / 1312, out); }

// ── a Mamluk minaret (square base, octagon with niches, two stalactite balconies, the bulb and crescent) and a ribbed dome ──
function minaret(x, y, s, o) { var T = tone(o), c = T("#d3b481"), out = "", hl = T(lite("#d3b481", .3));
  function sec(w, y0, y1, w2) { w2 = w2 || w; return P([[-w, y0], [-w2, y1], [w2, y1], [w, y0]], c, 1.4) + P([[-w, y0], [-w2, y1], [w2, y1], [w, y0]], "url(#smCyl)", 0); }
  function balcony(yy, w) { var q = ""; for (var i = 0; i < 3; i++) { q += P([[-w + i * -2 + 5, yy + 9 - i * 3], [-w + i * -2 + 3, yy + 6 - i * 3], [w + i * 2 - 3, yy + 6 - i * 3], [w + i * 2 - 5, yy + 9 - i * 3]], T(dark("#d3b481", .2 + i * .06)), .9); for (var j = -4; j <= 4; j++) q += L(j * w / 5, yy + 9 - i * 3, j * w / 5 + 1, yy + 6 - i * 3, INK, .6); }
    q += R(-w - 4, yy - 8, 2 * w + 8, 8, hl, 1.1); for (j = -5; j <= 5; j++) q += L(j * (w + 3) / 5.4, yy - 7, j * (w + 3) / 5.4, yy - 1, INK, .8); return q + L(-w - 5, yy - 8, w + 5, yy - 8, INK, 1.6); }
  out += sec(17, 0, -66) + P([[-6, -8], [-6, -34], [0, -42], [6, -34], [6, -8]], T("#5a3d26"), 1.1) + L(-17, -52, 17, -52, INK, .8) + L(-17, -56, 17, -56, INK, .8) + sec(15, -66, -128, 13);
  [-8, 0, 8].forEach(function (nx) { out += P([[nx - 2.6, -78], [nx - 2.6, -104], [nx, -110], [nx + 2.6, -104], [nx + 2.6, -78]], T("#7a5a38"), .9); }); out += balcony(-134, 14) + sec(10.5, -142, -196, 9);
  for (var i = 0; i < 8; i++) out += L(-10 + i * .2, -150 - i * 6, 10 - i * .2, -146 - i * 6, INK, .6, ' opacity=".55"'); out += balcony(-200, 10);
  [-6, -2, 2, 6].forEach(function (cx) { out += L(cx, -208, cx, -230, c, 2.6) + L(cx + 1, -208, cx + 1, -230, INK, .7); }); out += R(-9, -234, 18, 5, hl, 1.1) + '<path d="M-5 -234 C-5 -240 -9 -243 -8 -251 C-7 -258 -2 -260 0 -268 C2 -260 7 -258 8 -251 C9 -243 5 -240 5 -234Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M-5 -234 C-5 -240 -9 -243 -8 -251 C-7 -258 -2 -260 0 -268 C2 -260 7 -258 8 -251 C9 -243 5 -240 5 -234Z" fill="url(#smCyl)"/>' + L(0, -268, 0, -278, T("#8a6a2a"), 1.6) + '<path d="M-3.4 -285 A4 4 0 1 0 3.4 -285 A3.2 3.2 0 1 1 -3.4 -285Z" fill="' + T("#d9a93a") + '" stroke="' + INK + '" stroke-width=".8"/>';
  return place(x, y, s, out); }
function dome(x, y, s, o) { var T = tone(o), c = T("#cdae7c"), d = "M-34 0 C-38 -26 -24 -48 0 -62 C24 -48 38 -26 34 0Z", out = R(-36, 0, 72, 24, c, 1.5) + R(-36, 0, 72, 24, "url(#smCyl)", 0); for (var j = -3; j <= 3; j++) out += P([[j * 10 - 3, 21], [j * 10 - 3, 9], [j * 10, 4], [j * 10 + 3, 9], [j * 10 + 3, 21]], T("#4a3826"), .9);
  out += '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>'; for (j = -5; j <= 5; j++) out += '<path d="M' + j * 6.6 + " 0 C" + j * 7.4 + " -26 " + j * 4.6 + " -46 0 -62" + '" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".55"/><path d="M' + (j * 6.6 - 2) + " 0 C" + (j * 7.4 - 2) + " -26 " + (j * 4.6 - 1.4) + " -46 0 -62" + '" stroke="#fff" stroke-width=".9" fill="none" opacity=".25"/>';
  out += '<path d="' + d + '" fill="url(#smCyl)"/>' + L(0, -62, 0, -72, T("#8a6a2a"), 1.8) + '<path d="M-3.6 -79 A4.2 4.2 0 1 0 3.6 -79 A3.4 3.4 0 1 1 -3.6 -79Z" fill="' + T("#d9a93a") + '" stroke="' + INK + '" stroke-width=".8"/>'; return place(x, y, s, out); }
function palm(x, y, s, o) { var T = tone(o), out = '<path d="M-3 0 C-2 -20 -4 -40 -1 -60 L3 -60 C2 -40 5 -20 5 0Z" fill="' + T("#8a6a48") + '" stroke="' + INK + '" stroke-width="1.2"/>'; for (var i = 0; i < 9; i++) out += L(-3, -4 - i * 6, 4, -6 - i * 6, INK, .8, ' opacity=".6"'); var sw = Math.sin(now() * .9) * 2;
  for (i = 0; i < 15; i++) { var a = (-200 + i * 220 / 14) * Math.PI / 180, L0 = 26 + rnd(i + 3) * 10, ex = Math.cos(a) * L0 + sw, ey = -62 + Math.sin(a) * L0 * .75 + 8, mx = Math.cos(a) * L0 * .55, my = -62 + Math.sin(a) * L0 * .8 - 8, g = T(i % 2 ? "#4f7a3c" : "#3a5f2e"); out += '<path d="M1 -61 Q' + f(mx) + " " + f(my) + " " + f(ex) + " " + f(ey) + '" stroke="' + INK + '" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M1 -61 Q' + f(mx) + " " + f(my) + " " + f(ex) + " " + f(ey) + '" stroke="' + g + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    for (var q = 2; q < 8; q++) { var u = q / 8, px = (1 - u) * (1 - u) + 2 * u * (1 - u) * mx + u * u * ex, py = -61 * (1 - u) * (1 - u) + 2 * u * (1 - u) * my + u * u * ey; out += L(px, py, px + (ex > 0 ? 2 : -2), py + 6 - u * 2, g, 1.1); } } return place(x, y, s, out); }
// a pigeon loft (ghiyya): the wooden tower on stilts that stands over Cairo's roofs
function loft(x, y, s, o) { var T = tone(o), out = ""; [[-20, -14], [20, 14], [-7, -5], [7, 5]].forEach(function (p) { out += L(p[0], 0, p[1], -58, INK, 4.4) + L(p[0], 0, p[1], -58, T("#8a5a35"), 2.8); }); for (var i = 0; i < 4; i++) out += L(-19 + i, -8 - i * 13, 17 - i, -20 - i * 13, T("#6a4428"), 1.8) + L(18 - i, -8 - i * 13, -17 + i, -20 - i * 13, T("#6a4428"), 1.8);
  out += P([[18, -60], [27, -66], [27, -106], [18, -102]], T("#6a4428"), 1.4) + R(-18, -102, 36, 42, T("#a8713f"), 1.6); for (i = 1; i < 7; i++) out += L(-18 + i * 5.2, -102, -18 + i * 5.2, -60, INK, .7, ' opacity=".6"'); for (i = 0; i < 6; i++) { var cx = -11 + (i % 3) * 11, cy = i < 3 ? -88 : -72; out += '<path d="M' + (cx - 3.4) + " " + (cy + 5) + "V" + (cy - 1) + " A3.4 3.4 0 0 1 " + (cx + 3.4) + " " + (cy - 1) + "V" + (cy + 5) + 'Z" fill="' + T("#2a1a10") + '" stroke="' + INK + '" stroke-width=".8"/>'; } out += R(-18, -102, 36, 42, "url(#smFace)", 0);
  out += P([[-22, -102], [-13, -110], [31, -110], [22, -102]], T("#c0553a"), 1.4) + R(-22, -60, 46, 3.4, T("#6a4428"), 1.1) + L(0, -110, 0, -126, T("#4a463f"), 1.4) + P([[0, -126], [15, -122], [0, -117]], T("#c8434a"), .9); return place(x, y, s, out); }
// pigeons wheeling, wings beating
function pigeons(x, y, s, n, col) { var t = now(), out = ""; for (var i = 0; i < n; i++) { var a = t * .7 + i * .33, px = x + Math.cos(a) * (60 + rnd(i) * 26) * s + rnd(i * 3) * 30, py = y + Math.sin(a) * (17 + rnd(i * 5) * 12) * s, w = Math.sin(t * 13 + i * 1.7) * 5, k = s * (.55 + rnd(i * 7) * .3), d = Math.sin(a) > 0 ? -1 : 1; out += '<path transform="translate(' + f(px) + " " + f(py) + ") scale(" + f(k * d) + " " + f(k) + ')" d="M-8 1 C-5 -1 -3 -2 0 -2 C2 -6 0 ' + f(-9 - w) + " -5 " + f(-11 - w) + " C2 " + f(-10 - w * .8) + " 5 -6 5 -2.4 C7 -3 9 -3 11 -1 C9 0 7 1.4 4 2 C1 4 -4 4 -8 1Z" + '" fill="' + (i % 3 ? col : "#f4efe2") + '" stroke="' + INK + '" stroke-width="1"/>'; } return out; }
// the pyramids as they stand seen from Cairo (photos 09-cairo-smog-a, b): Menkaure small on the left, Khafre with what is left of its smooth casing at the tip,
//  Khufu in front of it with its blunt top; the courses of stone, the ragged edges, the small queens' pyramids at the foot
function pyramids(x, y, s, o) { var T = tone(o), out = "", c = "#cfa873", cd = "#a27b4e";
  function one(px, h, w, blunt, k) { var a = [], b = [], n = Math.round(h / 5), i, u, q = ""; for (i = 0; i <= n; i++) { u = blunt + (1 - blunt) * i / n; a.push([px - w * u - rnd(i * k) * 1.6, -h + h * i / n]); b.push([px + w * u + rnd(i * k + 5) * 1.6, -h + h * i / n]); }
    var ax = function (u) { return px + w * .3 * u; }; q += P([[px - w * blunt, -h]].concat([[px + w * blunt, -h]], b, a.slice().reverse()), T(c), 1.7) + P([[ax(blunt), -h]].concat([[px + w * blunt, -h]], b, [[ax(1), 0]]), T(cd), 0);
    for (i = 1; i < n; i++) { u = blunt + (1 - blunt) * i / n; q += L(px - w * u, -h + h * i / n, ax(u), -h + h * i / n + rnd(i * 3) * .8, INK, .55, ' opacity="' + f(.2 + rnd(i * k) * .25) + '"') + L(ax(u), -h + h * i / n + rnd(i * 3) * .8, px + w * u, -h + h * i / n, INK, .55, ' opacity="' + f(.25 + rnd(i * k + 2) * .25) + '"'); }
    for (i = 0; i < n * 5; i++) { u = rnd(i * k + 9); var v = (rnd(i * k + 3) * 2 - 1) * u * .92; q += L(px + w * v, -h * (1 - u) - 1, px + w * v, -h * (1 - u) + 2.6, INK, .5, ' opacity=".28"'); } return q; }
  out += one(-128, 74, 76, .02, 3) + one(-6, 142, 139, .012, 5) + P([[-6, -142], [-6 - 29, -112], [-6 - 33, -109], [-6 - 20, -111], [-6 - 10, -107], [2, -110], [11, -106], [20, -110], [26, -112]], T("#ead5a8"), 1.1) + P([[-6, -142], [2, -110], [11, -106], [20, -110], [26, -112]], T("#bd9c6c"), 0) + one(46, 131, 133, .045, 7);
  [[-196, 17, 18], [-176, 13, 14], [-161, 11, 11]].forEach(function (q, i) { out += one(q[0], q[1], q[2], .05, 11 + i); });
  out += '<path d="M-330 6 Q-240 -8 -150 0 H200 Q330 -6 460 4 V26 H-330Z" fill="' + T("#c79f6a") + '"/><path d="M-330 6 Q-240 -8 -150 0 H200 Q330 -6 460 4" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".5"/>'; return place(x, y, s, out); }
// the far carpet of low houses that fades into the haze: one row drawn as a few long paths
function carpet(seed, y, s, o) { var T = tone(o), r = S(seed), x = -20, a = "", b = "", w1 = "", w2 = "", ed = "", li = []; while (x < 660) { var w = r(9, 25) * s, h = r(8, 30) * s, tp = y - h, d = 3.4 * s; a += "M" + f(x) + " " + y + "V" + f(tp) + "h" + f(w) + "V" + y + "Z"; b += "M" + f(x + w) + " " + y + "V" + f(tp) + "l" + f(d) + " " + f(-d * .5) + "V" + y + "Z"; ed += "M" + f(x) + " " + f(tp) + "h" + f(w) + "M" + f(x) + " " + y + "V" + f(tp) + "M" + f(x + w) + " " + f(tp) + "V" + y;
    for (var wy = tp + 3.4 * s; wy < y - 2; wy += 4.4 * s) for (var wx = x + 1.8 * s; wx < x + w - 2.4 * s; wx += 4 * s) { var q = "M" + f(wx) + " " + f(wy) + "h" + f(1.8 * s) + "v" + f(2.2 * s) + "h" + f(-1.8 * s) + "Z"; if (r() < .22) { w2 += q; } else if (r() < .8) w1 += q; }
    if (r() < .6) a += "M" + f(x + w * .3) + " " + f(tp) + "v" + f(-3 * s) + "h" + f(4 * s) + "v" + f(3 * s) + "Z"; if (r() < .45) ed += "M" + f(x + w * .7) + " " + f(tp) + "v" + f(-r(3, 8) * s); x += w + r(-1, 3) * s; }
  return { svg: '<path d="' + a + '" fill="' + T(seed % 2 ? "#b48d68" : "#c2a27a") + '"/><path d="' + b + '" fill="' + T("#6f5641") + '"/><path d="' + w1 + '" fill="' + T("#5b4a3c") + '"/><path d="' + w2 + '" fill="' + (o.nk ? "#ffcf7a" : T("#e4d3b0")) + '"/><path d="' + ed + '" stroke="' + T("#3a2c20") + '" stroke-width="' + f(.8 * s) + '" fill="none" opacity=".8"/>', lights: li }; }
// a belt of palms along the Nile gardens, small, in two paths
function palmBelt(seed, y, x0, x1, n, s, o) { var T = tone(o), r = S(seed), tk = "", fr = ""; for (var i = 0; i < n; i++) { var x = r(x0, x1), h = r(16, 30) * s, l = r(-2, 2) * s; tk += "M" + f(x) + " " + f(y + r(0, 4)) + "Q" + f(x) + " " + f(y - h * .5) + " " + f(x + l) + " " + f(y - h); for (var k = 0; k < 9; k++) { var a = -2.95 + k * .37 + r(-.1, .1), R0 = r(7, 11) * s; fr += "M" + f(x + l) + " " + f(y - h) + "Q" + f(x + l + Math.cos(a) * R0 * .7) + " " + f(y - h + Math.sin(a) * R0 * .9 - 2 * s) + " " + f(x + l + Math.cos(a) * R0) + " " + f(y - h + Math.sin(a) * R0 * .5 + 4 * s); } }
  return '<path d="' + tk + '" stroke="' + T("#5a4432") + '" stroke-width="' + f(1.7 * s) + '" fill="none"/><path d="' + fr + '" stroke="' + INK + '" stroke-width="' + f(2.5 * s) + '" fill="none" stroke-linecap="round" opacity=".7"/><path d="' + fr + '" stroke="' + T("#55713c") + '" stroke-width="' + f(1.5 * s) + '" fill="none" stroke-linecap="round"/>'; }
// a lattice radio mast (the one that stands over the roofs in photo b)
function mast(x, y, h, o) { var T = tone(o), n = 13, d = "", i, w = function (u) { return lerp(h * .062, h * .012, u); }; for (i = 0; i < n; i++) { var u = i / n, v = (i + 1) / n; d += "M" + f(-w(u)) + " " + f(-h * u) + "L" + f(w(v)) + " " + f(-h * v) + "M" + f(w(u)) + " " + f(-h * u) + "L" + f(-w(v)) + " " + f(-h * v) + "M" + f(-w(v)) + " " + f(-h * v) + "H" + f(w(v)); } d += "M" + f(-w(0)) + " 0L" + f(-w(1)) + " " + -h + "M" + f(w(0)) + " 0L" + f(w(1)) + " " + -h + "M0 " + -h + "v" + f(-h * .14) + "M" + f(-h * .05) + " " + f(-h * .9) + "H" + f(h * .05) + "M" + f(-h * .05) + " " + f(-h * .95) + "v" + f(h * .1) + "M" + f(h * .05) + " " + f(-h * .95) + "v" + f(h * .1);
  return place(x, y, 1, '<path d="' + d + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="' + d + '" stroke="' + T("#b5553a") + '" stroke-width="1.1" fill="none"/>' + (o.nk ? E(0, -h * 1.14, 2.2 + Math.sin(now() * 4), 2.2 + Math.sin(now() * 4), "#ff5a3a", 0) : "")); }
// a flyover across the roofs with the traffic on it: microbuses and taxis, each with its own puff
function flyover(y, o, nt) { var T = tone(o), g = "", i, t = now(); for (i = 0; i < 8; i++) g += R(20 + i * 92, y, 13, 120, T("#a59c8c"), 1.6) + R(12 + i * 92, y - 2, 29, 8, T("#b9b0a0"), 1.6) + R(28 + i * 92, y, 5, 120, "#1a130c", 0, ' opacity=".2"');
  g += R(-60, y - 14, 780, 14, T("#b9b0a0"), 1.8) + R(-60, y - 5, 780, 5, "#1a130c", 0, ' opacity=".28"') + R(-60, y - 22, 780, 8, T("#cfc6b4"), 1.5); for (i = 0; i < 52; i++) g += L(-50 + i * 15, y - 22, -50 + i * 15, y - 14, INK, .8, ' opacity=".5"'); return g; }

// ── SMOKE in soft puffs: n puffs between (x0..x1, y0..y1), radius r0..r1, kind B brown, D dark, L pale, W white, O orange; they drift and swell ──
function puffs(seed, n, x0, x1, y0, y1, r0, r1, kind, op, fl) { var t = now(), r = S(seed), out = ""; for (var i = 0; i < n; i++) { var u = r(), v = r(), rr = r(r0, r1), sp = r(.4, 1), ph = r(0, 6), W = x1 - x0 + 2 * r1, px = x0 - r1 + ((u * W + t * sp * 9) % W), py = lerp(y0, y1, v) + Math.sin(t * .5 * sp + ph) * 5; rr *= 1 + .06 * Math.sin(t * .8 + ph); out += E(px, py, rr * 1.35, rr * (fl || .62), "url(#smPuff" + kind + ")", 0, ' opacity="' + f(op * r(.6, 1) * 10) / 10 + '"'); } return out; }
var CACHE = {}; function cache(k, fn) { return CACHE[k] || (CACHE[k] = fn()); }

// a row of blocks from x0 to x1 standing on y
function row(seed, x0, x1, y, w0, w1, h0, h1, o) { var r = S(seed), x = x0, out = "", li = []; for (var i = 0; x < x1; i++) { var w = r(w0, w1), h = r(h0, h1), b = block(x, y + r(-4, 4), w, h, Object.assign({ seed: seed * 17 + i }, o)); out += b.svg; li = li.concat(b.lights); x += w * r(1.02, 1.3); } return { svg: out, lights: li }; }
function glows(li, k) { var t = now(), o = ""; li.forEach(function (p, i) { if (i % 2) return; o += E(p[0], p[1], p[2] * 1.7, p[2] * 1.7, "url(#smGlow)", 0, ' opacity="' + f((k || .7) * (.85 + .15 * Math.sin(t * 2 + i)) * 10) / 10 + '"'); }); return o; }

// ════════ THE HOOK SCENE: Cairo's roofs with the smoke lying between the layers. o.time "night" (the lights on, the moon) | "noon" (the white haze that is
//  not fog) | "clear"; o.smog 0..1.4 how thick. 640 × 786 ════════
function cairo(o) { o = o || {}; var tm = o.time || "night", nt = tm === "night", sm = o.smog == null ? 1 : o.smog, t = now(), out = R(-60, -60, 760, 906, "url(#" + (nt ? "smNight" : tm === "clear" ? "smClear" : "smNoon") + ")", 0), hz = nt ? "#7d6450" : tm === "clear" ? "#d5dcd6" : "#d2b48c", kz = tm === "clear" ? .35 : 1;
  function lay(name, nk, h, fn) { var L0 = cache(tm + name, function () { return fn({ nk: nt ? nk : 0, hz: h * kz, hazeCol: hz }); }); return L0; }
  if (nt) { for (var i = 0; i < 46; i++) out += E(rnd(i * 3) * 640, rnd(i * 7) * 210, .7 + rnd(i) * 1.1, .7 + rnd(i) * 1.1, "#fff", 0, ' opacity="' + f(3 + 4 * Math.abs(Math.sin(t * 1.3 + i))) / 10 + '"');
    out += E(508, 104, 92, 92, "url(#smGlow)", 0, ' opacity=".7"') + E(508, 104, 37, 37, "url(#smMoon)", 1.6); [[497, 94, 8], [519, 113, 10], [512, 87, 4.5], [499, 118, 5], [526, 97, 4]].forEach(function (c) { out += E(c[0], c[1], c[2], c[2] * .85, "#a8986c", 0, ' opacity=".45"') + E(c[0] + 1, c[1] + 1, c[2] * .8, c[2] * .66, "#cdbd8e", 0, ' opacity=".6"'); }); }
  else out += E(492, 112, 140, 140, "url(#smGlow)", 0) + E(492, 112, 36, 36, tm === "clear" ? "#fff3c4" : "#fbf0cf", 0, ' opacity=".95"');
  var kB = nt ? "N" : tm === "clear" ? "W" : "L", kS = nt ? "B" : tm === "clear" ? "W" : "L", bk = function (seed, y, h, r0, r1, n, op, k) { return sm > 0 ? SM.bank(seed, 0, 640, y, h, r0, r1, n, k || kB, Math.min(1, op * sm)) : ""; };
  out += puffs(5, 9, 0, 640, 190, 290, 60, 110, kS, .5 * sm, .34);
  var vl = function (y, h, op) { return R(-60, y, 760, h, "url(#" + (nt ? "smVeilN" : "smVeilL") + ")", 0, ' opacity="' + f(op * Math.min(1, sm) * kz * 100) / 100 + '"'); };
  var a = lay("far", .5, .46, function (q) { return { svg: pyramids(206, 318, 1.06, q), lights: [] }; }); out += a.svg + vl(236, 104, .75);
  [[51, 332, .5, .6], [52, 343, .62, .52], [55, 355, .74, .45], [53, 369, .88, .38], [54, 386, 1.05, .3]].forEach(function (c, i) { out += lay("cp" + i, .52, c[3], function (q) { return carpet(c[0], c[1], c[2], q); }).svg + (i % 2 ? vl(c[1] - 30, 44, .5) : ""); });
  out += bk(111, 330, 14, 14, 30, 16, .34, kS);
  a = lay("r1", .55, .46, function (q) { return row(3, -20, 660, 428, 28, 52, 30, 76, Object.assign({ s: .36, det: 0, lit: .3, dx: 9, dy: 5 }, q)); }); out += a.svg + (nt ? glows(a.lights, .5) : "");
  out += tower(452, 480, 344, { nk: nt ? .26 : 0, hz: .14 * kz, hazeCol: hz });
  out += lay("pb", .5, .3, function (q) { return { svg: palmBelt(5, 438, -10, 650, 46, .95, q), lights: [] }; }).svg + bk(121, 408, 24, 26, 50, 20, .7);
  a = lay("r2", .5, .28, function (q) { return row(8, -30, 670, 506, 48, 84, 50, 112, Object.assign({ s: .52, det: 1, lit: .36 }, q)); }); out += a.svg + (nt ? glows(a.lights, .6) : "");
  out += mast(356, 520, 122, { nk: nt ? .4 : 0, hz: .22 * kz, hazeCol: hz }) + bk(131, 478, 34, 30, 54, 20, .72) + puffs(33, 8, 0, 640, 470, 510, 40, 80, nt ? "O" : "L", .45 * sm, .4);
  a = lay("r2b", .46, .2, function (q) { return row(27, -30, 670, 566, 58, 92, 40, 80, Object.assign({ s: .62, det: 1, lit: .4 }, q)); }); out += a.svg + (nt ? glows(a.lights, .6) : "");
  a = lay("r3", .42, .13, function (q) { var b = row(14, -40, 236, 634, 80, 112, 86, 140, Object.assign({ s: .74, det: 2, lit: .4 }, q)), c = row(15, 392, 680, 638, 84, 120, 80, 136, Object.assign({ s: .74, det: 2, lit: .4 }, q)), d = row(19, 236, 372, 672, 60, 76, 34, 58, Object.assign({ s: .74, det: 2, lit: .5 }, q)); return { svg: b.svg + c.svg + dome(334, 618, 1.05, q) + minaret(272, 648, .95, q) + palm(392, 650, 1, q) + d.svg, lights: b.lights.concat(c.lights, d.lights) }; }); out += a.svg + (nt ? glows(a.lights, .7) : "");
  out += bk(141, 640, 34, 28, 50, 14, .6) + puffs(43, 7, 0, 640, 600, 660, 40, 80, nt ? "O" : "L", .45 * sm, .4);
  out += lay("fo", .4, .06, function (q) { return { svg: flyover(688, q), lights: [] }; }).svg;
  if (SM.microbus && o.cars !== false) { [[.18, "t"], [.445, "t"], [.565, "m"], [.98, "m"]].forEach(function (c, i) { var u = (c[0] - t * .035 + 2) % 1, cx = u * 860 - 130; out += SM.billow(200 + i, [[cx + (c[1] === "m" ? 108 : 78), 671], [cx + 134, 662], [cx + 170, 644]], 4, 13, 9, "D", { sp: .2, op: .8 }) + '<g' + (nt ? ' style="filter:brightness(.62)"' : "") + ">" + (c[1] === "m" ? SM.microbus(cx, 676, .22, { stripe: i ? "#b5553a" : "#2f6fa8" }) : SM.sedan(cx, 676, .22, { taxi: 1 })) + "</g>" + (nt ? G("translate(" + f(cx + 2) + " 664)", '<path d="M0 0 L-70 -9 V14Z" fill="#ffe9ae" opacity=".45"/>') + E(cx + 2, 664, 9, 9, "url(#smGlow)", 0) : ""); }); }
  out += R(-60, 666, 760, 8, nt ? "#6d675c" : "#c9c0ae", 1.4);
  a = lay("r4", .32, .03, function (q) { var bl = [block(-46, 850, 196, 178, Object.assign({ seed: 71, kind: "brick", s: 1.25, lit: .4, more: 3, dx: 46, dy: 30, room: 1 }, q)), block(420, 856, 200, 206, Object.assign({ seed: 88, kind: "ochre", s: 1.25, lit: .45, more: 3, dx: 48, dy: 32 }, q)), block(204, 870, 196, 140, Object.assign({ seed: 95, kind: "grey", s: 1.25, lit: .45, more: 2, dx: 40, dy: 28, room: 1 }, q))]; return { svg: bl.map(function (b) { return b.svg; }).join("") + loft(226, 716, 1.15, q), lights: bl[0].lights.concat(bl[1].lights, bl[2].lights) }; }); out += a.svg + (nt ? glows(a.lights, .75) : "");
  out += pigeons(300, 500, 1, 9, nt ? "#5d6370" : "#7a7f88") + bk(151, 770, 30, 26, 46, 14, .5);
  return out; }
return { DEFS: DEFS, cairo: cairo, block: block, tower: tower, minaret: minaret, dome: dome, palm: palm, loft: loft, pigeons: pigeons, pyramids: pyramids, puffs: puffs, row: row, glows: glows, dish: dish, tank: tank, tone: tone, mix: mix, dark: dark, lite: lite, S: S, P: P, R: R, E: E, L: L, now: now, lerp: lerp, clamp: clamp, cache: cache, INK: INK };
})();
