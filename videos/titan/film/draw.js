/* «الغواصة تايتن» — the episode's drawing module (story-2d look: cinematic, cel-shaded, dark ink, every part shaded).
   Every thing is traced from the real pictures in ../img (sources in ../refs/SOURCES.md):
     titan()        the Titan sub, side view: titanium front dome with the acrylic viewport and its bolt ring, the interface
                    ring, the white fairing, four black thrusters, the landing frame with skids, the pipe ballast and the lights
                    (titan-sub.jpg, titan-schematic.png); o.cut opens the fairing to show the carbon tube and the five inside
    titanicBow()   the Titanic's bow on the seabed, rails converging to the prow, rusticles, the bulwark (titanic-bow.jpg)
    polarPrince()  the support ship: red hull, white superstructure, yellow crane, radar dome (polar-prince.jpg)
    controller()   the Logitech F710 game pad (controller.jpg)
    tailCone()     the tail cone as the ROV found it (titan-seafloor.jpg); dome() the titanium end cap (endcap.jpg)
   All coordinates are the story frame (360×640). TT.DEFS holds the gradients and filters. */
(function () {
  var INK = "#121419";
  function f(n) { return (+n).toFixed(1); }
  function f2(n) { return (+n).toFixed(3); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + (op != null ? ' opacity="' + f2(op) + '"' : '') + '>' + inner + '</g>'; }
  function P(d, fill, o) { o = o || {}; return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (o.s === 0 ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 1.6) + '" stroke-linejoin="round" stroke-linecap="round"') + (o.op != null ? ' opacity="' + f2(o.op) + '"' : '') + (o.x || '') + '/>'; }
  function C(x, y, r, fill, o) { o = o || {}; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (o.s === 0 ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 1.4) + '"') + (o.op != null ? ' opacity="' + f2(o.op) + '"' : '') + (o.x || '') + '/>'; }
  function E(x, y, rx, ry, fill, o) { o = o || {}; return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (o.s === 0 ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 1.4) + '"') + (o.op != null ? ' opacity="' + f2(o.op) + '"' : '') + (o.x || '') + '/>'; }
  function R(x, y, w, h, fill, o) { o = o || {}; return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + ' fill="' + fill + '"' + (o.s === 0 ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 1.4) + '"') + (o.op != null ? ' opacity="' + f2(o.op) + '"' : '') + '/>'; }
  function T(s, x, y, sz, col, o) { o = o || {}; return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" style="font:' + (o.wt || 800) + ' ' + sz + 'px ' + (o.font || "'Noto Sans Arabic'") + ';fill:' + col + (o.ltr ? ';direction:ltr' : '') + '"' + (o.op != null ? ' opacity="' + f2(o.op) + '"' : '') + (o.st ? ' stroke="' + o.st + '" stroke-width="' + (o.sw || 3) + '" paint-order="stroke"' : '') + '>' + s + '</text>'; }
  var CL = 0; function uid(p) { return (p || "tt") + (++CL); }

  var DEFS = '<defs>' +
    '<linearGradient id="ttSkyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d5c"/><stop offset=".55" stop-color="#8a9bb0"/><stop offset="1" stop-color="#d9c9a8"/></linearGradient>' +
    '<linearGradient id="ttSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5f7d"/><stop offset=".5" stop-color="#1a3a55"/><stop offset="1" stop-color="#0b1a2b"/></linearGradient>' +
    '<linearGradient id="ttDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a40"/><stop offset=".6" stop-color="#061624"/><stop offset="1" stop-color="#02080f"/></linearGradient>' +
    '<linearGradient id="ttBed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5d5f"/><stop offset="1" stop-color="#1a2426"/></linearGradient>' +
    '<linearGradient id="ttTi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe3e6"/><stop offset=".35" stop-color="#9aa3ab"/><stop offset=".7" stop-color="#5c656e"/><stop offset="1" stop-color="#2e353c"/></linearGradient>' +
    '<radialGradient id="ttDome" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e6eaec"/><stop offset=".35" stop-color="#a8b0b7"/><stop offset=".75" stop-color="#5a636c"/><stop offset="1" stop-color="#262c32"/></radialGradient>' +
    '<linearGradient id="ttWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e9edf0"/><stop offset=".8" stop-color="#b3bcc4"/><stop offset="1" stop-color="#7d8892"/></linearGradient>' +
    '<linearGradient id="ttBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f66"/><stop offset=".5" stop-color="#25282d"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>' +
    '<radialGradient id="ttGlass" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".45" stop-color="#3c7fa8"/><stop offset="1" stop-color="#0d2233"/></radialGradient>' +
    '<linearGradient id="ttCarbon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f57"/><stop offset=".5" stop-color="#1e2126"/><stop offset="1" stop-color="#0a0b0d"/></linearGradient>' +
    '<pattern id="ttWeave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#16181c"/><rect width="3" height="3" fill="#3a3e45"/><rect x="3" y="3" width="3" height="3" fill="#2a2d33"/></pattern>' +
    '<linearGradient id="ttRust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2793c"/><stop offset=".5" stop-color="#8e4421"/><stop offset="1" stop-color="#4a2210"/></linearGradient>' +
    '<linearGradient id="ttHullOld" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2f33"/><stop offset=".5" stop-color="#4c4a44"/><stop offset="1" stop-color="#1c1f22"/></linearGradient>' +
    '<linearGradient id="ttRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2473b"/><stop offset=".6" stop-color="#b52a22"/><stop offset="1" stop-color="#6e1610"/></linearGradient>' +
    '<linearGradient id="ttYel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6d34a"/><stop offset=".6" stop-color="#e0b524"/><stop offset="1" stop-color="#9c7a10"/></linearGradient>' +
    '<linearGradient id="ttSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f4f6"/><stop offset=".5" stop-color="#c3c8ce"/><stop offset="1" stop-color="#7d848c"/></linearGradient>' +
    '<radialGradient id="ttBeam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".75"/><stop offset=".5" stop-color="#cfe6f4" stop-opacity=".22"/><stop offset="1" stop-color="#cfe6f4" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="ttGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="ttVig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>' +
    '<filter id="ttSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
    '<filter id="ttSoft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>' +
    '<filter id="ttSolid" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feOffset dx="-1.6" dy="-1.6" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="#000" flood-opacity=".38"/><feComposite in2="edge" operator="in" result="sh"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge></filter>' +
    '<filter id="ttGrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .07 0"/></filter>' +
    '</defs>';

  // ── water ──
  function snow(t, n, seed, op) { var s = ""; for (var i = 0; i < n; i++) { var x = (hash(i + seed) * 420 - 30 + Math.sin(t * .4 + i) * 6), y = ((hash(i * 7 + seed) * 700 + t * (4 + hash(i) * 7)) % 700) - 30, r = .5 + hash(i + 3) * 1.4; s += C(x, y, r, "#d8e8f2", { s: 0, op: (op || .6) * (.3 + .7 * hash(i + 9)) }); } return s; }
  function deep(t, o) { o = o || {}; return R(-60, -60, 480, 760, "url(#ttDeep)", { s: 0 }) + snow(t, o.n || 90, 11, o.op); }
  function seabed(t, y, o) { o = o || {}; var d = "M-60 " + y; for (var x = -60; x <= 420; x += 20) d += " L" + x + " " + f(y + 6 * Math.sin(x * .03) + 4 * hash(x)); d += " L420 760 L-60 760 Z";
    var s = P(d, "url(#ttBed)", { w: 1.6 }); for (var i = 0; i < 70; i++) { var px = hash(i * 3) * 440 - 40, py = y + 10 + hash(i * 5) * (760 - y); s += E(px, py, 2 + hash(i) * 6, .8 + hash(i + 2) * 1.6, "#2a3638", { s: 0, op: .6 }); }
    for (var k = 0; k < 18; k++) { var rx = hash(k + 40) * 420 - 30, ry = y + 20 + hash(k + 50) * 120; s += P("M" + f(rx) + " " + f(ry) + " q4 -6 9 -1 q5 -3 8 2 q-2 5 -9 4 q-6 2 -8 -5Z", "#3f4c4e", { w: .8, op: .9 }); }
    if (o.lit) s += E(o.lit[0], o.lit[1], 150, 50, "url(#ttGlow)", { s: 0, op: .35 });
    return s; }
  function surface(t, wy, o) { o = o || {}; var s = R(-60, -60, 480, wy + 60, o.sky || "url(#ttSkyDawn)", { s: 0 }) + R(-60, wy, 480, 760 - wy, "url(#ttSea)", { s: 0 });
    for (var i = 0; i < 30; i++) { var x = ((hash(i) * 520 + t * (10 + hash(i + 1) * 14)) % 520) - 80, y = wy + 6 + hash(i + 7) * 150; s += P("M" + f(x) + " " + f(y) + " q8 -4 16 0 t16 0", "none", { s: "#d9ecf5", w: 1.2, op: .35 + .25 * Math.sin(t * 2 + i) }); }
    var top = "M-60 " + wy; for (var x2 = -60; x2 <= 420; x2 += 8) top += " L" + x2 + " " + f(wy + 2.6 * Math.sin((x2 - t * 40) * .06)); s += P(top, "none", { s: "#e8f4fa", w: 1.6 });
    return s; }
  function rays(t, x, y, n, len, op) { var s = ""; for (var i = 0; i < n; i++) { var a = (i - n / 2) * .12 + Math.sin(t * .3 + i) * .02 + Math.PI / 2, w = 14 + hash(i) * 26; s += G('translate(' + f(x + (i - n / 2) * 30) + ' ' + f(y) + ') rotate(' + f(a * 57.3) + ')', '<rect x="0" y="' + f(-w / 2) + '" width="' + len + '" height="' + f(w) + '" fill="#cfe6f4" opacity="' + f2(op * (.5 + .5 * hash(i + 3))) + '" filter="url(#ttSoft)"/>'); } return s; }
  function beam(x, y, ang, len, w, op) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', '<path d="M0 -3 L' + len + ' ' + f(-w) + ' L' + len + ' ' + f(w) + ' L0 3Z" fill="url(#ttBeam)" opacity="' + f2(op == null ? 1 : op) + '"/>'); }

  // ── the Titan, side view. Local units: 1 m = 40 (6.7 m long → 268). Origin: centre of the carbon tube's axis.
  //    The front titanium dome (with the viewport) is on the left, the tail on the right, as in the real photo.
  //    o: {cut (0..1 fairing opened), people, lights (0..1), crack (0..1), crush (0..1 the hull folding in), t}
  function titan(x, y, s, o) {
    o = o || {}; var t = o.t || 0, g = "", id = uid("ti");
    var crush = o.crush || 0, sq = 1 - .55 * crush;
    // lights' beams first (behind)
    if (o.lights) g += beam(-150, 18, 172, 260, 70, o.lights) + beam(-148, -30, 188, 240, 60, o.lights * .8);
    // landing frame: two A legs, skids, cross bar, the pipe ballast hung under
    var legC = "#3a3f46";
    g += P("M-92 34 L-104 92 M-82 34 L-70 92 M52 34 L40 92 M62 34 L74 92", "none", { s: INK, w: 5.4 }) + P("M-92 34 L-104 92 M-82 34 L-70 92 M52 34 L40 92 M62 34 L74 92", "none", { s: legC, w: 3.2 });
    g += R(-128, 90, 220, 7, "url(#ttBlack)", { rx: 3.5, w: 1.4 }) + P("M-128 93.5 q-8 0 -10 -6", "none", { w: 2.4 });
    for (var p = 0; p < 4; p++) g += R(-76 + p * 34, 64, 26, 12, "url(#ttBlack)", { rx: 5, w: 1.1 }) + P("M" + (-71 + p * 34) + " 66 v8 M" + (-55 + p * 34) + " 66 v8", "none", { s: "#6a7078", w: .8 });   // the construction-pipe ballast
    g += P("M-80 60 H86", "none", { s: legC, w: 3 });
    // tail fairing (white) — traced: top runs nearly flat from the dome ring, then curves down to a blunt tail
    var fair = "M-118 -52 C-60 -64 40 -66 96 -58 C130 -52 152 -34 156 -6 C158 16 140 34 100 40 L-118 40 Z";
    var tube = "M-108 -42 H84 A42 42 0 0 1 84 42 H-108 Z";
    g += '<clipPath id="' + id + '"><path d="' + fair + '"/></clipPath>';
    g += P(fair, "url(#ttWhite)", { w: 2.2, x: ' filter="url(#ttSolid)"' });
    // seams, access panels and the gloss band on the fairing
    g += G('', P("M-60 -62 V40 M10 -64 V40 M80 -60 V40", "none", { s: "#8d97a0", w: .9 }) + P("M-110 -36 C-40 -48 60 -50 120 -40", "none", { s: "#fff", w: 4, op: .7 }) + P("M-110 24 H120", "none", { s: "#7d8892", w: 1, op: .8 }) + R(-30, -20, 40, 26, "none", { s: "#8d97a0", w: .8, rx: 3 }) + R(30, -22, 26, 18, "none", { s: "#8d97a0", w: .8, rx: 3 }), 1);
    // the opened fairing: the carbon tube with its weave, the titanium rings, and the people
    if (o.cut) {
      var c = '<g clip-path="url(#' + id + ')"><g opacity="' + f2(o.cut) + '">' + R(-120, -70, 280, 120, "#0b0e12", { s: 0 }) + P(tube, "url(#ttCarbon)", { w: 1.8 }) + P(tube, "url(#ttWeave)", { s: 0, op: .55 }) +
        R(-108, -36, 186, 72, "#2b2216", { w: 1.2, rx: 4 }) + R(-108, -36, 186, 72, "url(#ttGlow)", { s: 0, op: .35 }) + P("M-108 26 H78", "none", { s: "#6a5a40", w: 2 });
      if (o.people) c += o.people;
      c += P(tube, "none", { w: 2.4 }) + R(-114, -46, 10, 92, "url(#ttTi)", { w: 1.4 }) + R(78, -46, 10, 92, "url(#ttTi)", { w: 1.4 });
      for (var b = 0; b < 7; b++) c += C(-109, -38 + b * 12.6, 1.6, "#d9dde0", { w: .6 }) + C(83, -38 + b * 12.6, 1.6, "#d9dde0", { w: .6 });
      g += c + '</g></g>';
    }
    // four thrusters: two on top (vertical), two at the tail sides (horizontal), black ducts with a prop inside
    function thr(tx, ty, rot) { var spin = (t * 900) % 360; return G('translate(' + tx + ' ' + ty + ') rotate(' + rot + ')', R(-11, -9, 22, 18, "url(#ttBlack)", { rx: 4, w: 1.4 }) + E(-11, 0, 3, 9, "#0b0c0e", { w: 1 }) + G('rotate(' + f(spin) + ' -11 0)', P("M-11 -7 L-11 7", "none", { s: "#6a7078", w: 1.4 })) + P("M-6 -9 v18 M4 -9 v18", "none", { s: "#4a4f56", w: .8 }) + P("M0 9 v6 M-4 15 h8", "none", { w: 1.6 })); }
    g += thr(20, -70, 0) + thr(70, -66, 0) + thr(150, -22, -90) + thr(146, 22, -90);
    // the tail cone's dark band and the stern light
    g += P("M128 -44 C146 -34 156 -18 156 -6 C158 16 146 30 126 38 C136 18 138 -22 128 -44Z", "url(#ttBlack)", { w: 1.6 });
    g += C(150, -6, 3, "#ff5a3a", { w: 1 }) + (o.lights ? C(150, -6, 8, "url(#ttGlow)", { s: 0, op: .6 * Math.abs(Math.sin(t * 3)) }) : '');
    // the interface ring between dome and tube, with its bolt row
    g += R(-126, -58, 14, 116, "url(#ttTi)", { w: 1.8, rx: 2 }); for (var k = 0; k < 11; k++) g += C(-119, -52 + k * 10.4, 1.7, "#eef1f3", { w: .7 });
    // the front titanium dome: a hemisphere seen from the side, with its flange, the viewport and its retaining ring
    g += P("M-126 -58 C-170 -58 -192 -30 -192 0 C-192 30 -170 58 -126 58 Z", "url(#ttDome)", { w: 2.2, x: ' filter="url(#ttSolid)"' });
    g += P("M-130 -54 C-160 -50 -178 -28 -182 -8", "none", { s: "#fff", w: 3, op: .55 });
    g += E(-188, 0, 9, 24, "url(#ttTi)", { w: 1.6 }) + E(-191, 0, 5.4, 17, "url(#ttGlass)", { w: 1.2 }) + P("M-193 -11 q-2 6 -1 12", "none", { s: "#e8f6ff", w: 1.4, op: .9 });
    for (var v = 0; v < 8; v++) { var a = v / 8 * 6.283; g += C(-188 + Math.cos(a) * 1.2, Math.sin(a) * 20.5, 1, "#eef1f3", { w: .5 }); }
    // the two lamps on the frame's front and the sonar/camera pod
    g += R(-150, 10, 12, 14, "url(#ttBlack)", { rx: 3, w: 1.2 }) + C(-150, 17, 4.4, o.lights ? "#fff6d8" : "#5a6068", { w: 1 }) + R(-148, -38, 12, 12, "url(#ttBlack)", { rx: 3, w: 1.2 }) + C(-148, -32, 3.8, o.lights ? "#fff6d8" : "#5a6068", { w: 1 });
    if (o.lights) g += C(-150, 17, 12, "url(#ttGlow)", { s: 0, op: o.lights }) + C(-148, -32, 10, "url(#ttGlow)", { s: 0, op: o.lights * .8 });
    // cracks along the carbon (the delamination) for the implosion beat
    if (o.crack) { var cr = ""; for (var q = 0; q < 9; q++) { var cx = -100 + q * 22, cy = -40 + hash(q) * 80; cr += P("M" + f(cx) + " " + f(cy) + " l" + f(6 + hash(q + 1) * 8) + " " + f(-6 + hash(q + 2) * 12) + " l" + f(5 + hash(q + 3) * 7) + " " + f(-4 + hash(q + 4) * 8), "none", { s: "#ffefc0", w: 1.6, op: o.crack }); } g += cr; }
    // the name on the fairing, as painted on the real sub
    g += T("OceanGate", 40, 16, 13, "#2b3a4a", { font: "'Noto Serif'", wt: 700, ltr: 1, op: .8 }) + T("TITAN", 40, 30, 9, "#2b3a4a", { font: "'Noto Serif'", wt: 700, ltr: 1, op: .7 });
    return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s * sq) + ')', g, o.op);
  }

  // ── the Titanic's bow on the seabed (traced from the 2004 NOAA photo): the prow leans forward, the two rails and the
  //    bulwark converge to the stem, rusticles hang from every edge, the forecastle deck with its winch housings ──
  function titanicBow(x, y, s, t, o) {
    o = o || {}; var g = "";
    var hull = "M-170 120 L-170 -10 C-80 -30 40 -60 150 -150 L162 -138 C150 -60 120 40 60 140 Z";
    g += P(hull, "url(#ttHullOld)", { w: 2.4, x: ' filter="url(#ttSolid)"' });
    // hull plates and their rivet rows
    for (var i = 0; i < 9; i++) { var px = -150 + i * 30; g += P("M" + px + " " + f(-8 - i * 12) + " L" + f(px + 6) + " " + f(118 - i * 6), "none", { s: "#1a1d20", w: .9 }); for (var r = 0; r < 9; r++) g += C(px + 2 + r * .6, -2 - i * 12 + r * 13, .7, "#6a5a44", { s: 0 }); }
    // forecastle deck seen from above-front
    g += P("M-170 -10 C-80 -30 40 -60 150 -150 L120 -150 C30 -78 -80 -52 -170 -40 Z", "#3d3a33", { w: 1.6 });
    for (var d = 0; d < 14; d++) g += P("M" + f(-160 + d * 22) + " " + f(-40 + d * -7.5) + " l8 30", "none", { s: "#2a2824", w: .8 });
    // the two rails and the bulwark, converging to the prow (the famous railing)
    g += P("M-170 -46 C-80 -60 40 -92 140 -172", "none", { s: INK, w: 3.6 }) + P("M-170 -46 C-80 -60 40 -92 140 -172", "none", { s: "#9a6a48", w: 1.8 });
    g += P("M-170 -58 C-80 -74 40 -108 136 -186", "none", { s: INK, w: 3.2 }) + P("M-170 -58 C-80 -74 40 -108 136 -186", "none", { s: "#8a5c3c", w: 1.6 });
    for (var st = 0; st < 16; st++) { var k = st / 15, ax = lerp(-170, 140, k), ay = -46 - 126 * Math.pow(k, 1.6) - 14 * k; g += P("M" + f(ax) + " " + f(ay) + " l-2 -13", "none", { s: "#6a4630", w: 1.4 }); }
    // the anchor crane's post and winch housings on deck
    g += R(20, -120, 12, 40, "url(#ttRust)", { w: 1.4 }) + E(-40, -66, 18, 8, "url(#ttRust)", { w: 1.4 }) + E(-90, -56, 14, 6, "url(#ttRust)", { w: 1.2 }) + E(60, -100, 12, 5, "url(#ttRust)", { w: 1.2 });
    // two rows of portholes along the hull, each with its rim and a dark glass
    for (var ph = 0; ph < 12; ph++) { var kk2 = ph / 11, phx = lerp(-150, 110, kk2), phy = lerp(-14, -100, Math.pow(kk2, 1.4)) + 26; g += C(phx, phy, 4.2, "#0c0d0f", { s: "#8a6a4a", w: 1.6 }) + C(phx, phy + 30, 3.6, "#0c0d0f", { s: "#8a6a4a", w: 1.4 }) + P("M" + f(phx - 3) + " " + f(phy + 4) + " q3 " + f(8 + hash(ph) * 10) + " 6 0Z", "#c96a2c", { w: .5 }); }
    // light catching the upper edge of each plate
    for (var pl = 0; pl < 8; pl++) g += P("M" + f(-160 + pl * 34) + " " + f(-12 - pl * 13) + " l30 -10", "none", { s: "#8a8478", w: 1.2, op: .7 });
    // sea anemones and a deep-sea crab living on the wreck
    for (var an = 0; an < 9; an++) { var axx = -140 + hash(an + 60) * 260, ayy = -6 - hash(an + 61) * 40 + (axx + 140) * -.25; g += C(axx, ayy, 2.4, "#f2e6d8", { w: .6 }) + P("M" + f(axx - 3) + " " + f(ayy - 2) + " l-2 -4 M" + f(axx) + " " + f(ayy - 3) + " v-5 M" + f(axx + 3) + " " + f(ayy - 2) + " l2 -4", "none", { s: "#f2e6d8", w: .7 }); }
    g += G('translate(-30 70)', E(0, 0, 7, 4.5, "#d86a3a", { w: 1 }) + P("M-6 2 l-6 4 M-6 -1 l-7 0 M6 2 l6 4 M6 -1 l7 0 M-3 -4 l-3 -5 M3 -4 l3 -5", "none", { s: "#d86a3a", w: 1.2 }));
    // rusticles: hanging orange icicles from every edge, seeded
    var ru = ""; for (var q = 0; q < 120; q++) { var kk = hash(q * 3), ex = lerp(-170, 150, kk), ey = lerp(-46, -170, Math.pow(kk, 1.5)) + 4, len = 8 + hash(q + 5) * 26, w = 1.5 + hash(q + 7) * 3; ru += P("M" + f(ex - w) + " " + f(ey) + " Q" + f(ex) + " " + f(ey + len * 1.1) + " " + f(ex + w) + " " + f(ey) + "Z", q % 3 ? "#c96a2c" : "#e08a44", { w: .6 }); }
    for (var q2 = 0; q2 < 40; q2++) { var hx = -160 + hash(q2 + 90) * 300, hy = -20 + hash(q2 + 95) * 130; ru += P("M" + f(hx) + " " + f(hy) + " q3 " + f(8 + hash(q2) * 14) + " 6 0Z", "#b85e26", { w: .5, op: .85 }); }
    g += ru;
    // the stem (prow edge) and the anchor hawse hole
    g += P("M150 -150 C150 -60 120 40 60 140", "none", { s: "#c97a3c", w: 2.2 }) + E(96, -60, 10, 7, "#0c0d0f", { w: 1.4 }) + P("M86 -60 q10 18 22 8", "none", { s: "#c96a2c", w: 1.6 });
    // silt bank in front, a sea pen and a crab on the deck (the life the ROVs saw)
    g += P("M-200 150 Q-40 110 100 130 T300 140 L300 260 L-200 260Z", "#2a3436", { w: 1.6 });
    g += P("M-60 -48 l0 -16 M-64 -60 q4 -6 8 0", "none", { s: "#e8e4d6", w: 1.2 });
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g, o.op);
  }

  // ── the support ship Polar Prince (traced from the 2023 Lunenburg photo): red hull with a white boot line, white
  //    superstructure with two rows of windows, the yellow crane and A-frame, the mast with its white radar dome ──
  function polarPrince(x, y, s, t, o) {
    o = o || {}; var g = "";
    g += P("M-160 0 L-150 -36 L150 -36 L178 -52 L170 -20 L150 10 L-150 10 Z", "url(#ttRed)", { w: 2.2, x: ' filter="url(#ttSolid)"' }) + P("M-156 -12 H164", "none", { s: "#f4f4f0", w: 3 });
    for (var i = 0; i < 16; i++) g += C(-130 + i * 16, -24, 2.2, "#f2d8a0", { w: .8 });
    g += R(10, -96, 120, 60, "url(#ttWhite)", { w: 1.8 }) + R(28, -130, 84, 34, "url(#ttWhite)", { w: 1.6 }) + R(40, -146, 60, 16, "url(#ttWhite)", { w: 1.4 });
    for (var r = 0; r < 2; r++) for (var w = 0; w < 9; w++) g += R(18 + w * 12.6, -88 + r * 22, 8, 10, o.lit ? "#ffd98a" : "#3a4a5a", { w: .7 });
    for (var w2 = 0; w2 < 6; w2++) g += R(34 + w2 * 12.6, -124, 9, 10, o.lit ? "#ffd98a" : "#3a4a5a", { w: .7 });
    g += P("M70 -146 V-200 M58 -186 H82 M62 -176 H78", "none", { w: 2.2 }) + C(70, -206, 8, "#f4f4f0", { w: 1.4 });
    g += P("M-110 -36 L-120 -150 L-104 -150 L-92 -36", "url(#ttYel)", { w: 1.6 }) + P("M-112 -140 L-40 -96 L-46 -86 L-114 -126", "url(#ttYel)", { w: 1.4 }) + P("M-44 -90 V-50", "none", { w: 1.2 });
    g += P("M-150 -36 L-160 -96 L-150 -96 L-140 -36 M-136 -96 L-126 -36", "url(#ttYel)", { w: 1.4 });
    if (o.lars) g += G('translate(-150 -36) scale(.32)', titan(0, -40, 1, { t: t }) + R(-200, 30, 400, 14, "url(#ttBlack)", { w: 1.4 }));
    g += P("M-170 12 Q0 22 190 6", "none", { s: "#e8f4fa", w: 1.6, op: .7 });
    return G('translate(' + f(x) + ' ' + f(y + 1.5 * Math.sin(t * 1.1)) + ') rotate(' + f(.8 * Math.sin(t * .8)) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')', g, o.op);
  }

  // ── the LARS platform with Titan on it, half-sunk at the surface ──
  function lars(x, y, s, t, o) { o = o || {}; var g = R(-210, 40, 420, 16, "url(#ttBlack)", { w: 1.6 }) + R(-210, 56, 30, 30, "#e2b23a", { w: 1.4 }) + R(180, 56, 30, 30, "#e2b23a", { w: 1.4 }) + P("M-200 40 V-10 M200 40 V-10 M-200 -10 H200", "none", { s: "#e2b23a", w: 4 }) + P("M-200 40 V-10 M200 40 V-10 M-200 -10 H200", "none", { w: 1 }); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g + titan(0, -24, 1, { t: t })); }

  // ── the Logitech F710 pad (traced from the photo): silver body, black grips, two black sticks, d-pad, X A B Y in
  //    blue green red orange, the logo disc, mode and vibration buttons ──
  function controller(x, y, s, o) {
    o = o || {}; var g = "", st = o.stick || [0, 0];
    var body = "M-120 -40 C-150 -40 -168 -10 -172 30 C-176 76 -164 110 -140 112 C-118 114 -104 84 -88 58 L88 58 C104 84 118 114 140 112 C164 110 176 76 172 30 C168 -10 150 -40 120 -40 C80 -50 -80 -50 -120 -40Z";
    g += E(0, 118, 170, 12, "#000", { s: 0, op: .25, x: ' filter="url(#ttSoft2)"' });
    g += P(body, "url(#ttSilver)", { w: 2.4, x: ' filter="url(#ttSolid)"' });
    g += P("M-172 30 C-176 76 -164 110 -140 112 C-118 114 -104 84 -96 64 C-130 70 -158 54 -172 30Z", "url(#ttBlack)", { w: 1.6 }) + P("M172 30 C176 76 164 110 140 112 C118 114 104 84 96 64 C130 70 158 54 172 30Z", "url(#ttBlack)", { w: 1.6 });
    g += P("M-110 -34 C-60 -42 60 -42 110 -34", "none", { s: "#fff", w: 3, op: .8 });
    // d-pad
    g += P("M-128 -6 h12 v-12 h12 v12 h12 v12 h-12 v12 h-12 v-12 h-12Z", "url(#ttBlack)", { w: 1.2 }) + C(-110, 0, 22, "none", { s: "#9aa1a8", w: 1 });
    // sticks with their rings and textured tops
    function stick(cx, cy, d) { return C(cx, cy, 24, "#2a2d32", { w: 1.6 }) + C(cx + d[0] * 6, cy + d[1] * 6, 16, "url(#ttBlack)", { w: 1.4 }) + C(cx + d[0] * 6, cy + d[1] * 6, 11, "none", { s: "#5a5f66", w: 1 }) + C(cx + d[0] * 6 - 4, cy + d[1] * 6 - 5, 3, "#8a9098", { s: 0, op: .7 }); }
    g += stick(-50, 30, st) + stick(50, 30, [0, 0]);
    // face buttons
    [[110, -18, "#3b6fd8", "X"], [130, 2, "#e8862a", "Y"], [110, 22, "#3fae4a", "A"], [90, 2, "#d23a2e", "B"]].forEach(function (b) { g += C(b[0], b[1], 9, b[2], { w: 1.2 }) + C(b[0] - 3, b[1] - 3, 2.5, "#fff", { s: 0, op: .6 }); });
    // logo disc and the small buttons
    g += C(0, -8, 13, "#e9ecef", { w: 1.2 }) + T("logi", 0, -4, 8, "#333", { font: "'Noto Serif'", wt: 700, ltr: 1 }) + R(-34, -20, 14, 6, "url(#ttBlack)", { rx: 3, w: .8 }) + R(20, -20, 14, 6, "url(#ttBlack)", { rx: 3, w: .8 }) + C(-24, 2, 3, "#1a1c20", { w: .6 }) + C(24, 2, 3, "#1a1c20", { w: .6 });
    return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(s) + ')', g);
  }

  // ── the tail cone on the seabed as the ROV filmed it (titan-seafloor.jpg): white cone torn open, black inner frame ──
  function tailCone(x, y, s, t) { var g = E(0, 70, 90, 14, "#000", { s: 0, op: .35, x: ' filter="url(#ttSoft2)"' });
    g += P("M-40 60 C-60 0 -50 -80 0 -110 C50 -80 60 0 40 60 Z", "url(#ttWhite)", { w: 2.2, x: ' filter="url(#ttSolid)"' }) + P("M-26 60 C-30 10 -20 -30 0 -40 C20 -30 30 10 26 60 Z", "#0a0c0f", { w: 1.6 });
    g += P("M-18 60 L-10 0 L10 0 L18 60 M-14 30 H14", "none", { s: "#4a4f56", w: 2.4 }) + P("M-40 30 l-12 -6 M42 20 l14 -8 M0 -110 l-6 -14", "none", { w: 1.6 }) + P("M-30 -60 C-10 -76 10 -76 30 -60", "none", { s: "#fff", w: 3, op: .6 });
    g += P("M30 50 l30 14 l-8 8 l-26 -12Z M-34 48 l-24 18 l6 6 l22 -16Z", "#d8dde2", { w: 1.2 });
    return G('translate(' + f(x) + ' ' + f(y) + ') rotate(-8) scale(' + f(s) + ')', g); }
  // the titanium end cap (endcap.jpg): a dish with a flange and the bolt ring, torn fibres hanging from the rim
  function dome(x, y, s, o) { o = o || {}; var g = E(0, 34, 80, 12, "#000", { s: 0, op: .3, x: ' filter="url(#ttSoft2)"' }) + P("M-70 0 C-70 50 70 50 70 0 Z", "url(#ttDome)", { w: 2.2 }) + E(0, 0, 70, 16, "url(#ttTi)", { w: 2 }) + E(0, 0, 56, 11, "#1a1d21", { w: 1.4 });
    for (var b = 0; b < 18; b++) { var a = b / 18 * 6.283; g += C(Math.cos(a) * 63, Math.sin(a) * 13.5, 1.8, "#eef1f3", { w: .6 }); }
    if (o.fibres) for (var i = 0; i < 26; i++) { var a2 = Math.PI + i / 26 * Math.PI, fx = Math.cos(a2) * 56, fy = Math.sin(a2) * 11; g += P("M" + f(fx) + " " + f(fy) + " q" + f(-4 + hash(i) * 8) + " " + f(8 + hash(i + 1) * 10) + " " + f(-6 + hash(i + 2) * 12) + " " + f(16 + hash(i + 3) * 14), "none", { s: "#2a2d32", w: 1.4 }); }
    return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(s) + ')', g); }

  // ── the hull close-up for the implosion: carbon layers seen edge-on, peeling apart, water pressure arrows ──
  function layers(x, y, s, k, t) {
    // the hull wall seen edge-on: nine thick carbon plies with their weave, glued in layers; under the load they open,
    // the glue turns to powder, fibres fray at the gaps and white cracks run through; water pressure pushes from above
    var g = "", n = 7, th = 14, y0 = -60;
    g += R(-170, -150, 340, 90, "#0d2a40", { s: 0, op: .6 });
    for (var a = 0; a < 7; a++) { var ax = -150 + a * 50, ay = -138 + 6 * Math.sin(t * 4 + a); g += P("M" + ax + " " + f(ay) + " V" + f(ay + 34), "none", { s: "#9fd0f4", w: 5 }) + P("M" + (ax - 9) + " " + f(ay + 26) + " L" + ax + " " + f(ay + 44) + " L" + (ax + 9) + " " + f(ay + 26) + "Z", "#9fd0f4", { w: 1 }); }
    for (var i = 0; i < n; i++) {
      var gap = k * (i - (n - 1) / 2) * 7 * (.6 + hash(i)), top = y0 + i * th + gap, wav = k * 6 * Math.sin(i * 1.7 + t * 2);
      var d = "M-160 " + f(top) + " C-60 " + f(top + wav) + " 60 " + f(top - wav) + " 160 " + f(top) + " L160 " + f(top + th - 2) + " C60 " + f(top + th - 2 - wav) + " -60 " + f(top + th - 2 + wav) + " -160 " + f(top + th - 2) + " Z";
      g += P(d, "url(#ttCarbon)", { w: 1.4 }) + P(d, "url(#ttWeave)", { s: 0, op: .7 }) + P("M-160 " + f(top + 2) + " C-60 " + f(top + 2 + wav) + " 60 " + f(top + 2 - wav) + " 160 " + f(top + 2), "none", { s: "#8a9099", w: 1, op: .7 });
      if (k > .2 && i < n - 1) for (var q = 0; q < 10; q++) { var fx = -150 + hash(i * 13 + q) * 300, fy = top + th - 2; g += P("M" + f(fx) + " " + f(fy) + " q" + f(-3 + hash(q + i) * 6) + " " + f(3 + gap * .4) + " " + f(-2 + hash(q + 2) * 4) + " " + f(6 + gap * .7), "none", { s: "#4a4f57", w: .9, op: k }); g += C(fx + 4, fy + 3, .9, "#d8d4c6", { s: 0, op: k * .8 }); }
    }
    if (k > .3) for (var c = 0; c < 7; c++) { var cx = -140 + hash(c + 20) * 280, cy = y0 + 4; var d2 = "M" + f(cx) + " " + f(cy); for (var j = 0; j < 6; j++) { cx += -8 + hash(c * 7 + j) * 16; cy += 12 + hash(c + j) * 6; d2 += " L" + f(cx) + " " + f(cy); } g += P(d2, "none", { s: "#ffefc0", w: 2, op: k }) + P(d2, "none", { s: "#fff6d8", w: 6, op: k * .25, x: ' filter="url(#ttSoft2)"' }); }
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g); }

  // ── a laptop / screen showing the text link: the message bubbles and the ping trace ──
  function screen(x, y, s, t, o) { o = o || {}; var g = R(-150, -100, 300, 200, "#1b2028", { rx: 10, w: 2.2 }) + R(-138, -88, 276, 176, "#0e1a22", { rx: 4, w: 1 });
    g += T("TITAN · TEXT LINK", 0, -70, 11, "#7fb3d0", { font: "'Noto Serif'", wt: 700, ltr: 1 });
    (o.msgs || []).forEach(function (m, i) { var yy = -50 + i * 34, w = m[0].length * 8 + 26; g += R(-120, yy, w, 24, m[1] || "#2a5a3a", { rx: 10, w: .8 }) + T(m[0], -120 + w / 2, yy + 16, 12, "#e8f6ea", { font: "'Noto Serif'", wt: 700, ltr: 1 }); });
    var d = "M-130 70"; for (var px = -130; px <= 130; px += 3) { var on = !o.dead || px < -10; d += " L" + px + " " + f(70 - (on ? (Math.abs(((px + 130 + t * 40) % 40) - 20) < 2 ? 18 : 1.5 * Math.sin(px * .5)) : 0)); } g += P(d, "none", { s: o.dead ? "#e2553a" : "#6ed88a", w: 1.6 });
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g); }

  // ── the CP-140 Aurora / P-3 Orion (four turboprops, the MAD tail boom) over the sea, sonobuoys dropping ──
  function aurora(x, y, s, t) { var g = P("M-150 0 C-150 -12 -120 -16 -80 -16 L120 -14 C140 -14 152 -8 156 0 C150 8 130 10 110 10 L-100 12 C-130 12 -150 8 -150 0Z", "url(#ttSilver)", { w: 1.8 }) + P("M156 0 L196 -2 L196 2 Z", "#4a4f56", { w: 1 });
    g += P("M-20 -4 L-60 -80 L-40 -82 L30 -4Z M-20 6 L-50 70 L-30 72 L30 8Z", "url(#ttSilver)", { w: 1.6 }) + P("M110 -12 L140 -60 L152 -60 L140 -10Z", "url(#ttSilver)", { w: 1.4 });
    [[-42, -52], [-30, -26], [-36, 44], [-26, 24]].forEach(function (e) { g += R(e[0] - 10, e[1] - 5, 24, 10, "#e9ecef", { rx: 4, w: 1 }) + E(e[0] - 12, e[1], 2, 12 * Math.abs(Math.cos(t * 40 + e[0])), "#4a4f56", { s: 0, op: .7 }); });
    for (var w = 0; w < 8; w++) g += C(-120 + w * 12, -6, 2, "#2a3a4a", { s: 0 });
    g += P("M-150 0 q-2 -8 8 -10", "none", { s: "#2a3a4a", w: 1.4 });
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g); }

  // ── a Rubik's cube in 3/4 view, every sticker shaded (rubik.jpg); turn: 0..1 a layer half turned ──
  function rubik(x, y, s, o) { o = o || {}; var cols = o.cols || [["#f2c230", "#f2c230", "#e0662f", "#f2c230", "#e0662f", "#f2c230", "#2a6ed8", "#f2c230", "#f2c230"], ["#2a6ed8", "#2a6ed8", "#3fae4a", "#2a6ed8", "#2a6ed8", "#e23a2a", "#2a6ed8", "#f4f4f0", "#2a6ed8"], ["#f2c230", "#e23a2a", "#f2c230", "#f2c230", "#f2c230", "#3fae4a", "#e0662f", "#f2c230", "#f2c230"]], g = "";
    function face(ox, oy, ux, uy, vx, vy, cs, shade) { var s2 = ""; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var p0 = [ox + ux * i + vx * j, oy + uy * i + vy * j]; var d = "M" + f(p0[0] + ux * .08 + vx * .08) + " " + f(p0[1] + uy * .08 + vy * .08) + " l" + f(ux * .84) + " " + f(uy * .84) + " l" + f(vx * .84) + " " + f(vy * .84) + " l" + f(-ux * .84) + " " + f(-uy * .84) + "Z"; s2 += P(d, cs[i * 3 + j], { w: .8 }) + P(d, "#000", { s: 0, op: shade }); } return s2; }
    g += P("M0 -40 L40 -20 L40 30 L0 50 L-40 30 L-40 -20Z", "#111", { w: 2 });
    g += face(0, -40, 13.3, 6.7, -13.3, 6.7, cols[0], 0) + face(-40, -20, 13.3, 6.7, 0, 16.7, cols[1], .18) + face(0, 0, 13.3, -6.7, 0, 16.7, cols[2], .32);
    g += P("M-34 -18 L-6 -32", "none", { s: "#fff", w: 1.6, op: .6 });
    return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(s) + ')', g); }

  // ── the Coast Guard podium with its mic cluster ──
  function podium(x, y, s) { var g = P("M-70 0 L70 0 L60 150 L-60 150Z", "#2a3a5a", { w: 2 }) + P("M-70 0 L70 0 L66 14 L-66 14Z", "#3a4a6a", { w: 1.4 }) + C(0, 70, 30, "#e9ecef", { w: 1.6 }) + C(0, 70, 22, "#2a3a5a", { w: 1 }) + P("M-12 70 h24 M0 58 v24", "none", { s: "#e2b23a", w: 3 });
    for (var m = 0; m < 6; m++) { var a = -40 + m * 16; g += P("M" + a + " 0 L" + f(a * .4) + " -46", "none", { w: 2.2 }) + E(a * .4, -50, 6, 8, ["#1a1a1a", "#c23a2a", "#2a5aa8", "#1a1a1a", "#e2b23a", "#1a1a1a"][m], { w: 1 }); }
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g); }

  // ── the Boeing email: a strain chart with the red line at 4,000 m and the skull ──
  function email(x, y, s) { var g = R(-150, -110, 300, 220, "#f6f4ee", { rx: 6, w: 2 }) + R(-150, -110, 300, 26, "#d8dde2", { rx: 6, w: 1.4 }) + T("From: Boeing engineer · March 2018", -138, -92, 10, "#333", { font: "'Noto Serif'", wt: 700, a: "start", ltr: 1 });
    g += P("M-120 70 H130 M-120 70 V-70", "none", { w: 1.6 }) + P("M-120 66 C-40 50 20 20 70 -30 L90 -60", "none", { s: "#2a5aa8", w: 2.4 }) + P("M70 -76 V70", "none", { s: "#e23a2a", w: 2.4, x: ' stroke-dasharray="6 4"' }) + T("4,000 m", 70, 88, 12, "#e23a2a", { font: "'Noto Serif'", wt: 700, ltr: 1 });
    g += G('translate(100 -50) scale(.9)', P("M-12 -6 C-12 -20 12 -20 12 -6 C12 2 8 4 8 8 H-8 C-8 4 -12 2 -12 -6Z", "#f4f4f0", { w: 1.6 }) + C(-5, -7, 3.4, "#111", { s: 0 }) + C(5, -7, 3.4, "#111", { s: 0 }) + P("M-4 8 v4 M0 8 v4 M4 8 v4 M-16 14 L16 22 M16 14 L-16 22", "none", { w: 1.6 }));
    return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g); }

  window.TT = { DEFS: DEFS, INK: INK, f: f, G: G, P: P, C: C, E: E, R: R, T: T, hash: hash, clamp: clamp, lerp: lerp,
    deep: deep, seabed: seabed, surface: surface, snow: snow, rays: rays, beam: beam, titan: titan, titanicBow: titanicBow, polarPrince: polarPrince, lars: lars,
    controller: controller, tailCone: tailCone, dome: dome, layers: layers, screen: screen, aurora: aurora, rubik: rubik, podium: podium, email: email };
})();
