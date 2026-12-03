/* «بشرتك والدورة» — the episode's drawings, in a hand-drawn Rough.js line (videos/lib/rough.min.js) on the «اسكتش» paper.
   Real shapes after real anatomy and photos (refs/SOURCES.md):
   - the skin block and the face's pilosebaceous unit after «Skin layers» (Madhero88, CC BY-SA 3.0) and the NIH
     «Hair follicle» diagram (public domain): epidermis with its wavy base, dermis, fat lobules, a thin vellus hair and a
     big lobulated sebaceous gland that empties into the follicle canal, which opens as the pore;
   - the comedone and the inflamed papule after the «Comedo» diagram on Commons;
   - the hormone curves after «Hormones estradiol, progesterone, LH and FSH during menstrual cycle» (Commons; average data);
   - the products after real bottles, jars, tubes and hydrocolloid patches (no brand).
   Rough shapes are cached by key with a fixed seed, so a still drawing never boils; things that grow or move are cached
   shapes moved with transforms, or plain SVG on top. */
var CY = (function () {
  var RG = rough.generator(), CACHE = {}, SEED = 7;
  function svgOf(dr) {
    return RG.toPaths(dr).map(function (p) {
      return '<path d="' + p.d + '" stroke="' + (p.stroke || "none") + '" stroke-width="' + (p.strokeWidth || 0) + '" fill="' + (p.fill || "none") + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }).join("");
  }
  function opt(o) {
    o = o || {};
    return { seed: o.seed || SEED, roughness: o.r == null ? 1.45 : o.r, bowing: o.bow == null ? 1 : o.bow, stroke: o.stroke || INK,
             strokeWidth: o.sw == null ? 2 : o.sw, fill: o.fill, fillStyle: o.fs || "solid", fillWeight: o.fw || 1.2,
             hachureGap: o.gap || 7, hachureAngle: o.ang == null ? -41 : o.ang, disableMultiStroke: !!o.single, preserveVertices: true };
  }
  function key(kind, a, o) { return kind + JSON.stringify(a) + JSON.stringify(o || {}); }
  function cached(kind, a, o, make) { var k = key(kind, a, o); if (!(k in CACHE)) CACHE[k] = svgOf(make()); return CACHE[k]; }
  // the primitives (all cached)
  function path(d, o) { return cached("p", d, o, function () { return RG.path(d, opt(o)); }); }
  function poly(pts, o) { return cached("g", pts, o, function () { return RG.polygon(pts, opt(o)); }); }
  function curve(pts, o) { return cached("c", pts, o, function () { return RG.curve(pts, opt(o)); }); }
  function line(x1, y1, x2, y2, o) { return cached("l", [x1, y1, x2, y2], o, function () { return RG.line(x1, y1, x2, y2, opt(o)); }); }
  function ell(x, y, w, h, o) { return cached("e", [x, y, w, h], o, function () { return RG.ellipse(x, y, w, h, opt(o)); }); }
  function rect(x, y, w, h, o) { return cached("r", [x, y, w, h], o, function () { return RG.rectangle(x, y, w, h, opt(o)); }); }
  function arc(x, y, w, h, a0, a1, closed, o) { return cached("a", [x, y, w, h, a0, a1, closed], o, function () { return RG.arc(x, y, w, h, a0, a1, closed, opt(o)); }); }
  function closedCurve(pts) { // a smooth closed path through points (Catmull-Rom), for blobs
    var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
    }
    return d + " Z";
  }
  function at_(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (s != null && s !== 1 ? ' scale(' + f(s) + ')' : "") + (rot ? ' rotate(' + f(rot) + ')' : "") + '">' + inner + '</g>'; }

  // ── colours (muted, the «اسكتش» palette) ──
  var C = { epi: "#e8b9a6", epiTop: "#f1cdbd", epiD: "#c98f7d", derm: "#f3d3c6", dermD: "#e2b2a2", fat: "#efdfae", fatD: "#d9c486",
            seb: "#e9cf7a", sebD: "#b99a3f", oil: "#e7c35a", hair: "#3b2519", red: "#c4473d", vessel: "#b84a42", vein: "#4a6f8a",
            water: "#7fa7c4", coll: "#c98b78", pus: "#f6edcf", est: "#4a6f8a", pro: "#5e653a", andr: "#bd552f", rose: "#b8546c" };

  // ── the skin block: a cut-open slab of facial skin with one pilosebaceous unit in the middle ──
  // x0,y0: top-left of the front face; w: width. o: {dry, water, oil, swell, plug, inflame, gland, flakes, coll, sebum}
  // dry 0..1: a thin cracked top layer with lifting flakes, less water; water 0..1: blue droplets in the dermis (plump);
  // gland 0.7..1.5: gland size; oil 0..1: sebum filling the duct and pooling at the pore; swell 0..1: the dermis puffs,
  // the pore funnel opens wider; plug 0..1: a dark keratin plug in the canal; inflame 0..1: a red raised bump with pus.
  function skin(x0, y0, w, o) {
    o = o || {};
    var t = window.__t || 0, H = 430, epi = 40, dermH = 250, D = 70, s = "";
    var sw = (o.swell || 0), dry = o.dry || 0, gl = o.gland || 1, oil = o.oil || 0, plug = o.plug || 0, inf = o.inflame || 0;
    var top = y0, cx = x0 + w * .5;
    // the top face (isometric depth D up and to the right) with the surface folds
    s += poly([[x0, top], [x0 + D, top - D * .55], [x0 + w + D, top - D * .55], [x0 + w, top]], { fill: dry > .5 ? "#ecc9b7" : C.epiTop, sw: 2.2, seed: 11 });
    for (var i = 0; i < 6; i++) { var yy = top - D * .55 * (i + .5) / 6; s += path("M" + f(x0 + D * (i + .5) / 6 + 20) + " " + f(yy) + " q60 -6 120 2 t130 -3 t140 4", { sw: 1, stroke: C.epiD, r: 1.4, seed: 20 + i }); }
    // the side face
    s += poly([[x0 + w, top], [x0 + w + D, top - D * .55], [x0 + w + D, top + H - D * .55], [x0 + w, top + H]], { fill: C.dermD, sw: 2.2, seed: 12 });
    s += path("M" + f(x0 + w) + " " + f(top + epi) + " L" + f(x0 + w + D) + " " + f(top + epi - D * .55), { sw: 1.4, seed: 13 });
    s += poly([[x0 + w, top + epi + dermH], [x0 + w + D, top + epi + dermH - D * .55], [x0 + w + D, top + H - D * .55], [x0 + w, top + H]], { fill: C.fatD, sw: 1.6, seed: 14 });
    // front face: fat, dermis, epidermis
    s += rect(x0, top + epi + dermH, w, H - epi - dermH, { fill: C.fat, sw: 2.2, seed: 15 });
    for (var j = 0; j < 9; j++) { var fx = x0 + 34 + j * (w - 60) / 8, fy = top + epi + dermH + 40 + (j % 2) * 50; s += ell(fx, fy, 56 + (j % 3) * 8, 44, { fill: "#f5e8bf", sw: 1.3, stroke: C.fatD, seed: 30 + j }); }
    s += rect(x0, top + epi, w, dermH, { fill: C.derm, sw: 2.2, seed: 16 });
    // dermis life: vessels (an artery loop and a vein) and collagen fibres
    s += curve([[x0 + 6, top + epi + dermH - 30], [x0 + w * .25, top + epi + dermH - 44], [x0 + w * .5, top + epi + dermH - 28], [x0 + w * .75, top + epi + dermH - 46], [x0 + w - 6, top + epi + dermH - 32]], { stroke: C.vessel, sw: 3.2, seed: 41 });
    s += curve([[x0 + 6, top + epi + dermH - 14], [x0 + w * .3, top + epi + dermH - 24], [x0 + w * .6, top + epi + dermH - 10], [x0 + w - 6, top + epi + dermH - 20]], { stroke: C.vein, sw: 3.2, seed: 42 });
    var coll = o.coll == null ? .5 : o.coll;
    for (var c2 = 0; c2 < 7; c2++) { var cy2 = top + epi + 40 + c2 * 24, xa = x0 + 14 + (c2 % 2) * 30;
      s += G("", path("M" + f(xa) + " " + f(cy2) + " q50 -10 100 0 t100 0 t100 0 t100 0", { stroke: C.coll, sw: 1.4 + coll * 1.6, r: 1.5, seed: 50 + c2, single: true }), .25 + .6 * coll); }
    // water held in the dermis
    if (o.water) for (var q = 0; q < 14; q++) { var qx = x0 + 30 + hash(q + 3) * (w - 60), qy = top + epi + 30 + hash(q + 40) * (dermH - 90), ph = Math.sin(t * 1.6 + q);
      if (Math.abs(qx - cx) < 90) continue;
      s += G("translate(" + f(qx) + " " + f(qy) + ") scale(" + f(o.water * (1 + .05 * ph)) + ")", '<path d="M0 -11 C6 -3 8 2 8 5 A8 8 0 0 1 -8 5 C-8 2 -6 -3 0 -11 Z" fill="' + C.water + '" stroke="' + INK + '" stroke-width="1.3"/>'); }
    // the epidermis: wavy base (dermal papillae), cells; swells a little up when the skin puffs
    var base = "M" + f(x0) + " " + f(top + epi);
    for (var k = 0; k < 10; k++) { var xA = x0 + k * w / 10; base += " Q" + f(xA + w / 40) + " " + f(top + epi + 14) + " " + f(xA + w / 20) + " " + f(top + epi) + " Q" + f(xA + 3 * w / 40) + " " + f(top + epi - 10) + " " + f(xA + w / 10) + " " + f(top + epi); }
    var back = "";
    for (var k2 = 10; k2 > 0; k2--) { var xB = x0 + k2 * w / 10; back += " Q" + f(xB - w / 40) + " " + f(top + epi - 10) + " " + f(xB - w / 20) + " " + f(top + epi) + " Q" + f(xB - 3 * w / 40) + " " + f(top + epi + 14) + " " + f(xB - w / 10) + " " + f(top + epi); }
    s += path("M" + f(x0) + " " + f(top) + " L" + f(x0 + w) + " " + f(top) + " L" + f(x0 + w) + " " + f(top + epi) + back + " Z", { fill: C.epi, sw: 2, seed: 17 });
    s += path(base, { sw: 1.6, stroke: C.epiD, seed: 18 });
    for (var m = 0; m < 26; m++) { var mx = x0 + 10 + m * (w - 20) / 25; s += ell(mx, top + 14 + (m % 2) * 9, 15, 8, { stroke: C.epiD, sw: .9, seed: 60 + m, single: true }); }
    // dryness: the top layer cracks and lifts in flakes
    if (dry > 0) {
      for (var d1 = 0; d1 < 8; d1++) { var dx = x0 + 30 + d1 * (w - 60) / 7; if (Math.abs(dx - cx) < 40) continue;
        s += G("", path("M" + f(dx) + " " + f(top) + " l6 10 l-4 8 l7 9", { sw: 1.5, stroke: INK, seed: 80 + d1, single: true }), dry);
        var lift = dry * (6 + 4 * Math.sin(t * 1.3 + d1));
        s += G("translate(" + f(dx + 18) + " " + f(top - lift) + ") rotate(" + f(-8 - 8 * dry) + ")", poly([[-14, 0], [12, -2], [16, 3], [-10, 5]], { fill: "#f6e3d6", sw: 1.3, seed: 90 + d1 }), dry); }
    }
    // the pilosebaceous unit: canal from the pore down to the hair bulb, the gland on its side
    var pw = 9 + 16 * sw + 6 * oil, canTop = top, canBot = top + 200;
    var canal = "M" + f(cx - pw) + " " + f(canTop - 2) + " C" + f(cx - pw * .4) + " " + f(canTop + 26) + " " + f(cx - 9) + " " + f(canTop + 50) + " " + f(cx - 9) + " " + f(canTop + 90) +
                " L" + f(cx - 11) + " " + f(canBot) + " Q" + f(cx) + " " + f(canBot + 22) + " " + f(cx + 11) + " " + f(canBot) + " L" + f(cx + 9) + " " + f(canTop + 90) +
                " C" + f(cx + 9) + " " + f(canTop + 50) + " " + f(cx + pw * .4) + " " + f(canTop + 26) + " " + f(cx + pw) + " " + f(canTop - 2) + " Z";
    s += path(canal, { fill: "#d99a89", sw: 2, seed: 19 });
    // the gland: lobules on a short duct, after the textbook shape; grows with gl
    var gx = cx - 30, gy = top + 120;
    s += path("M" + f(cx - 9) + " " + f(top + 96) + " Q" + f(cx - 22) + " " + f(top + 100) + " " + f(gx) + " " + f(top + 108), { sw: 6, stroke: C.sebD, seed: 21 });
    var lob = [[-34, 0], [-22, 26], [-46, 30], [-60, 8], [-40, -18], [-14, -12]];
    var lobes = lob.map(function (p, ii) { var r = (ii % 2 ? 24 : 28) * gl; return at_(gx + p[0] * gl, gy + p[1] * gl, 1, ell(0, 0, r * 2, r * 1.7, { fill: C.seb, sw: 1.8, seed: 100 + ii, stroke: INK })); }).join("");
    s += lobes;
    for (var cc = 0; cc < 14; cc++) { var cxx = gx + (-60 + hash(cc) * 56) * gl, cyy = gy + (-14 + hash(cc + 9) * 42) * gl; s += '<circle cx="' + f(cxx) + '" cy="' + f(cyy) + '" r="' + f(2.2 * gl) + '" fill="' + C.sebD + '" opacity=".7"/>'; }
    if (o.glandHi) s += '<ellipse cx="' + f(gx - 26 * gl) + '" cy="' + f(gy + 8 * gl) + '" rx="' + f(62 * gl) + '" ry="' + f(52 * gl) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6" opacity="' + f(o.glandHi) + '"/>';
    // the hair: thin vellus hair from the bulb up through the pore
    s += path("M" + f(cx + 1) + " " + f(canBot + 6) + " C" + f(cx) + " " + f(top + 120) + " " + f(cx + 2) + " " + f(top + 20) + " " + f(cx + 10) + " " + f(top - 54), { sw: 2.6, stroke: C.hair, seed: 22, single: true });
    s += ell(cx, canBot + 6, 18, 14, { fill: "#6b4a38", sw: 1.6, seed: 23 });
    // sebum: fills the duct and canal from the gland up to the pore, a drop on the surface; it creeps up over time
    if (oil > 0) {
      var lvl = canTop + 110 - 110 * oil;
      s += '<clipPath id="oc' + (++CLIPN) + '"><path d="' + canal + '"/></clipPath><g clip-path="url(#oc' + CLIPN + ')"><rect x="' + f(cx - 40) + '" y="' + f(lvl) + '" width="80" height="' + f(canTop + 120 - lvl) + '" fill="' + C.oil + '" opacity=".9"/></g>';
      var flow = (t * .7) % 1;
      for (var b = 0; b < 3; b++) { var fu = (flow + b / 3) % 1; s += '<circle cx="' + f(lerp(gx, cx - 2, fu)) + '" cy="' + f(lerp(top + 108, top + 96, fu) - fu * 60 * oil) + '" r="3.2" fill="' + C.oil + '" stroke="' + C.sebD + '" stroke-width="1"/>'; }
      if (oil > .75) { var dr = (oil - .75) * 4; s += '<ellipse cx="' + f(cx) + '" cy="' + f(top - 5 * dr) + '" rx="' + f(16 * dr + 2 * Math.sin(t * 2)) + '" ry="' + f(7 * dr) + '" fill="' + C.oil + '" stroke="' + C.sebD + '" stroke-width="1.4"/>';
        for (var sh = 0; sh < 5; sh++) { var shx = x0 + 60 + sh * (w - 120) / 4; if (Math.abs(shx - cx) < 50) continue; s += '<ellipse cx="' + f(shx) + '" cy="' + f(top - 3) + '" rx="' + f(14 * dr) + '" ry="' + f(4 * dr) + '" fill="#fff6d8" opacity="' + f(.8 * dr) + '"/>'; } }
    }
    // swelling: the puffed skin presses on the funnel (arrows), so the pore looks wider
    if (sw > 0) { s += G("", arrow(cx - 70, top + 30, cx - pw - 8, top + 20, ORANGE, 3, 1) + arrow(cx + 70, top + 30, cx + pw + 8, top + 20, ORANGE, 3, 1), sw);
      s += G("", '<ellipse cx="' + f(cx + D * .1) + '" cy="' + f(top - 3) + '" rx="' + f(pw + 4) + '" ry="' + f(5 + 3 * sw) + '" fill="#a8594e" stroke="' + INK + '" stroke-width="1.6"/>', 1); }
    // the plug (comedone): dead cells and sebum harden at the top of the canal
    if (plug > 0) s += G("", path("M" + f(cx - pw * .9) + " " + f(top - 1) + " C" + f(cx - pw * .5) + " " + f(top + 30) + " " + f(cx - 9) + " " + f(top + 50) + " " + f(cx - 8) + " " + f(top + 70) + " L" + f(cx + 8) + " " + f(top + 70) + " C" + f(cx + 9) + " " + f(top + 50) + " " + f(cx + pw * .5) + " " + f(top + 30) + " " + f(cx + pw * .9) + " " + f(top - 1) + " Z", { fill: "#6a5442", fs: "solid", sw: 1.8, seed: 24 }) +
      '<ellipse cx="' + f(cx) + '" cy="' + f(top - 1) + '" rx="' + f(pw * .8) + '" ry="4" fill="#2f241c"/>', plug);
    // inflammation: the plugged canal swells into a red bump with pus, redness spreads around it
    if (inf > 0) {
      s += G("", '<ellipse cx="' + f(cx) + '" cy="' + f(top + 80) + '" rx="' + f(110 * inf) + '" ry="' + f(80 * inf) + '" fill="' + C.red + '" opacity=".22"/>' +
        ell(cx, top + 80, 120 * inf, 140 * inf, { fill: "#d9776b", sw: 2, seed: 25 }) + ell(cx, top + 66, 56 * inf, 70 * inf, { fill: C.pus, sw: 1.6, seed: 26 }) +
        path("M" + f(cx - 90 * inf) + " " + f(top) + " Q" + f(cx) + " " + f(top - 60 * inf) + " " + f(cx + 90 * inf) + " " + f(top), { fill: "#e3897b", sw: 2.2, seed: 27 }) +
        '<ellipse cx="' + f(cx) + '" cy="' + f(top - 30 * inf) + '" rx="' + f(16 * inf) + '" ry="' + f(10 * inf) + '" fill="' + C.pus + '" stroke="' + INK + '" stroke-width="1.4"/>', Math.min(1, inf * 1.4));
      for (var bb = 0; bb < 5; bb++) { var ba = t * .9 + bb * 1.3; s += '<circle cx="' + f(cx + Math.cos(ba) * 26 * inf) + '" cy="' + f(top + 80 + Math.sin(ba) * 40 * inf) + '" r="2.6" fill="' + C.red + '" opacity="' + f(.6 * inf) + '"/>'; }
    }
    return s;
  }

  // ── the 4-week wheel: four quarters, the active one lifts out and takes its colour; a marker turns to day d (1..28) ──
  var WK = [{ n: "الأسبوع 1", sub: "الدورة", col: "#b8546c" }, { n: "الأسبوع 2", sub: "منوّر", col: "#d19a3c" }, { n: "الأسبوع 3", sub: "دهني", col: "#5e653a" }, { n: "الأسبوع 4", sub: "حبوب", col: "#7a5a8c" }];
  function wheel(cx, cy, r, act, o) {
    o = o || {}; var s = ellOf(cx, cy, r * 2 + 18, "#fbf8f1", 2, 140);
    for (var i = 0; i < 4; i++) {
      var a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + Math.PI / 2, on = act == null || act === i, k = ((o.k && o.k[i]) || 0) + (act === i ? .45 + .45 * Math.sin((window.__t || 0) * 2.6) : 0), mid = (a0 + a1) / 2, ox = Math.cos(mid) * 10 * k, oy = Math.sin(mid) * 10 * k;
      s += at_(ox, oy, 1, arc(cx, cy, r * 2, r * 2, a0 + .02, a1 - .02, true, { fill: on ? WK[i].col : "#d8cfbd", sw: 2, seed: 150 + i }));
      var lx = cx + ox + Math.cos(mid) * r * .6, ly = cy + oy + Math.sin(mid) * r * .6;
      s += T(String(i + 1), lx, ly + r * .07, r * .3, on ? "#fbf8f1" : "#8c8273", 800);
      if (o.labels) s += T(WK[i].sub, lx, ly + r * .25, r * .13, on ? "#fbf8f1" : "#8c8273", 800);
    }
    s += ellOf(cx, cy, r * .62, "#fbf8f1", 2, 160) + T("28", cx, cy + r * .02, r * .2, INK, 800) + T("يوم", cx, cy + r * .17, r * .11, INK, 700);
    if (o.day != null) { var a = -Math.PI / 2 + (o.day - .5) / 28 * Math.PI * 2; s += '<path d="M' + f(cx + Math.cos(a) * (r + 6)) + ' ' + f(cy + Math.sin(a) * (r + 6)) + ' l' + f(Math.cos(a + .35) * 18) + ' ' + f(Math.sin(a + .35) * 18) + ' l' + f(Math.cos(a - .35) * 18 - Math.cos(a + .35) * 18) + ' ' + f(Math.sin(a - .35) * 18 - Math.sin(a + .35) * 18) + ' Z" fill="' + INK + '"/>'; }
    return s;
  }
  function ellOf(x, y, d, fill, sw, seed) { return ell(x, y, d, d, { fill: fill, sw: sw, seed: seed }); }

  // ── the hormone graph: average curves over 28 days (after the Commons chart), relative units 0..1 ──
  function est(d) { return .12 + .78 * Math.exp(-Math.pow((d - 12.5) / 2.6, 2)) + .38 * Math.exp(-Math.pow((d - 21.5) / 3.6, 2)) - .06 * Math.max(0, 1 - Math.abs(d - 15) / 1.5); }
  function pro(d) { return .04 + .92 * Math.exp(-Math.pow((d - 21.5) / 3.4, 2)) * (d > 14 ? 1 : Math.exp(-Math.pow((14 - d) / 1.2, 2))); }
  function andr(d) { return .3 + .08 * Math.exp(-Math.pow((d - 13.5) / 2.5, 2)); }
  // x0,y0: bottom-left of the plot; w,h: size. o: {upto: day drawn up to (1..28), show: {e,p,a}, hi: [d0,d1], ratio: bool}
  function graph(x0, y0, w, h, o) {
    o = o || {}; var s = "", up = o.upto == null ? 28 : o.upto, sh = o.show || { e: 1, p: 1 };
    s += line(x0, y0, x0 + w, y0, { sw: 2.2, seed: 170 }) + line(x0, y0, x0, y0 - h, { sw: 2.2, seed: 171 });
    for (var wk = 1; wk < 4; wk++) s += line(x0 + w * wk / 4, y0, x0 + w * wk / 4, y0 - h, { sw: 1, stroke: "#b8ab92", seed: 172 + wk, single: true });
    for (var wk2 = 0; wk2 < 4; wk2++) s += T(String(wk2 + 1), x0 + w * (wk2 + .5) / 4, y0 + 24, 17, "#6d6a64", 800);
    if (o.hi) s += '<rect x="' + f(x0 + w * (o.hi[0] - 1) / 28) + '" y="' + f(y0 - h) + '" width="' + f(w * (o.hi[1] - o.hi[0]) / 28) + '" height="' + f(h) + '" fill="' + ORANGE + '" opacity=".13"/>';
    function crv(fn, col, sd) { var pts = []; for (var d = 1; d <= 28.001; d += .75) pts.push([x0 + w * (d - 1) / 27, y0 - h * fn(d)]);
      var full = curve(pts, { stroke: col, sw: 4.2, seed: sd, single: true }), id = "gc" + (++CLIPN);
      return '<clipPath id="' + id + '"><rect x="' + f(x0 - 5) + '" y="' + f(y0 - h - 30) + '" width="' + f(w * (up - 1) / 27 + 5) + '" height="' + f(h + 40) + '"/></clipPath><g clip-path="url(#' + id + ')">' + full + '</g>'; }
    if (sh.e) s += G("", crv(est, C.est, 181), sh.e);
    if (sh.p) s += G("", crv(pro, C.pro, 182), sh.p);
    if (sh.a) s += G("", crv(andr, C.andr, 183), sh.a);
    var rr = o.hi || [1, 28], dd = rr[0] + (rr[1] - rr[0]) * (((window.__t || 0) * .35) % 1);
    if (dd <= up) [[est, sh.e, C.est], [pro, sh.p, C.pro], [andr, sh.a, C.andr]].forEach(function (q) { if (q[1] > .5) s += '<circle cx="' + f(x0 + w * (dd - 1) / 27) + '" cy="' + f(y0 - h * q[0](dd)) + '" r="9" fill="' + q[2] + '" stroke="' + INK + '" stroke-width="2.2"/>'; });
    return s;
  }
  function gy(fn, d, y0, h) { return y0 - h * fn(d); }

  // ── products: real shapes, no brand ──
  function pumpBottle(x, y, s, col, txt) {   // a cleanser pump bottle, base at (x,y)
    return at_(x, y, s, rect(-34, -150, 68, 150, { fill: "#f7f3ec", sw: 2.2, seed: 200 }) + rect(-34, -110, 68, 54, { fill: col, sw: 1.6, seed: 201 }) +
      rect(-14, -168, 28, 18, { fill: "#d9d2c5", sw: 2, seed: 202 }) + rect(-6, -196, 12, 28, { fill: "#d9d2c5", sw: 2, seed: 203 }) + path("M-6 -194 h-30 v8 h30", { fill: "#d9d2c5", sw: 2, seed: 204 }) +
      (txt ? T(txt, 0, -76, 15, "#fbf8f1", 800) : ""));
  }
  function jar(x, y, s, col, txt) {   // a cream jar, base at (x,y)
    return at_(x, y, s, rect(-58, -70, 116, 70, { fill: "#f7f3ec", sw: 2.2, seed: 210 }) + rect(-62, -100, 124, 32, { fill: col, sw: 2.2, seed: 211 }) + (txt ? T(txt, 0, -28, 15, INK, 800) : ""));
  }
  function tube(x, y, s, col, txt, rot) {   // a squeeze tube standing on its cap, base at (x,y)
    return at_(x, y, s, rect(-16, -28, 32, 28, { fill: "#d9d2c5", sw: 2, seed: 220 }) + path("M-30 -28 L-30 -150 L30 -150 L30 -28 Z", { fill: "#f7f3ec", sw: 2.2, seed: 221 }) +
      path("M-30 -150 h60 v-10 h-60 Z", { fill: "#e6dfd2", sw: 2, seed: 222 }) + rect(-30, -116, 60, 46, { fill: col, sw: 1.4, seed: 223 }) + (txt ? T(txt, 0, -86, 14, "#fbf8f1", 800) : ""), rot);
  }
  function dropper(x, y, s, col) {   // a serum bottle with a dropper
    return at_(x, y, s, rect(-24, -80, 48, 80, { fill: col, sw: 2.2, seed: 230 }) + rect(-12, -100, 24, 20, { fill: "#2f2a28", sw: 2, seed: 231 }) + ell(0, -112, 22, 26, { fill: "#2f2a28", sw: 2, seed: 232 }));
  }
  function patch(x, y, s, k) {   // a round hydrocolloid pimple patch (clear, slightly frosted)
    return at_(x, y, s * (k == null ? 1 : k), ell(0, 0, 40, 40, { fill: "#f3ead6", sw: 1.4, stroke: "#a99a7d", seed: 240 }) + '<ellipse cx="-6" cy="-7" rx="7" ry="4" fill="#fffaf0" opacity=".8"/>');
  }
  function plant(x, y, s, wilt) {   // a pot plant; wilt 0 healthy .. 1 drooping, dry, brown leaves
    var g = path("M-40 0 L-30 -60 L30 -60 L40 0 Z", { fill: "#b8714d", sw: 2.2, seed: 250 }) + rect(-46, -72, 92, 14, { fill: "#a9623f", sw: 2, seed: 251 });
    var bend = 70 * wilt;
    g += path("M0 -72 Q" + f(bend * .3) + " -140 " + f(bend) + " " + f(-190 + bend * 1.3), { sw: 3, stroke: "#5e653a", seed: 252, single: true });
    for (var i = 0; i < 4; i++) { var u = .35 + i * .18, px = bend * u * u, py = -72 - 118 * u + bend * 1.3 * u * u, sd = i % 2 ? 1 : -1, ang = sd * (40 + 70 * wilt);
      g += at_(px, py, 1, ell(sd * 18, 0, 40, 16, { fill: wilt > .5 ? "#b29a5a" : "#7c8a46", sw: 1.6, seed: 253 + i }), ang); }
    if (wilt > .5) g += path("M-60 4 h120", { sw: 2, stroke: "#c9b48a", seed: 258 }) + path("M-20 -8 l-8 -6 M16 -6 l8 -7", { sw: 1.4, seed: 259 });
    return at_(x, y, s, g);
  }
  function thermo(x, y, s, k) {   // a clinical thermometer with its mercury at k
    return at_(x, y, s, rect(-12, -200, 24, 200, { fill: "#fbf8f1", sw: 2, seed: 260 }) + ell(0, 14, 40, 40, { fill: C.red, sw: 2, seed: 261 }) +
      '<rect x="-5" y="' + f(-190 * k) + '" width="10" height="' + f(190 * k + 8) + '" fill="' + C.red + '"/>' + [0, 1, 2].map(function (i) { var u = (((window.__t || 0) * .6) + i / 3) % 1; return '<path d="M' + f(-60 + i * 60) + ' ' + f(-40 - u * 150) + ' q10 -12 0 -24 t0 -24" stroke="' + C.red + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(1 - u) + '"/>'; }).join("") + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M12 ' + f(-30 - i * 30) + ' h10" stroke="' + INK + '" stroke-width="1.6"/>'; }).join(""));
  }
  function camera(x, y, s, flash) {
    return at_(x, y, s, rect(-60, -40, 120, 80, { fill: "#4a4540", sw: 2.2, seed: 270 }) + rect(-30, -54, 40, 16, { fill: "#4a4540", sw: 2, seed: 271 }) + ell(4, 0, 54, 54, { fill: "#2a2522", sw: 2, seed: 272 }) + ell(4, 0, 30, 30, { fill: BLUE, sw: 1.6, seed: 273 }) +
      (flash ? '<g opacity="' + f(flash) + '">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return '<path d="M' + f(40 + Math.cos(a) * 22) + ' ' + f(-46 + Math.sin(a) * 22) + ' L' + f(40 + Math.cos(a) * 40) + ' ' + f(-46 + Math.sin(a) * 40) + '" stroke="#e9b949" stroke-width="5" stroke-linecap="round"/>'; }).join("") + '<circle cx="40" cy="-46" r="12" fill="#fff3c4"/></g>' : ""));
  }
  function scrub(x, y, s) {   // an exfoliating scrub jar with grains
    return jar(x, y, s, "#c9a27a", "مقشّر") + [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle cx="' + f(x + (-40 + i * 16) * s) + '" cy="' + f(y - 112 * s - (i % 2) * 6) + '" r="' + f(3.4 * s) + '" fill="#8a6a4a"/>'; }).join("");
  }

  // ── the woman's portrait, from the shared person kit (front, zoomed on the head and shoulders) ──
  var WOMAN = { base: "womanCasual", hair: "long", fem: true };
  var WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
  // o: {s, face, glow, dull, oily, spots (0..1 how many of the jaw/chin spots), red, arms, look}
  function portrait(cx, cy, o) {
    o = o || {}; var t = window.__t || 0, s = o.s || 6.2, br = .5 + .5 * Math.sin(t * 1.5);
    var blink = (Math.sin(t * 2.3 + 1) > .985) ? .05 : 1;
    var fc = Object.assign({ eyes: blink }, o.face || {}); if (blink < 1) fc.eyes = .05;
    var P = PERSON.front({ x: 0, y: 0, s: s, outfit: WOMAN, legs: "stand", breath: br, face: fc, head: { tilt: (o.tilt || 0) + 3.5 * Math.sin(t * .9) }, lean: 1.6 * Math.sin(t * .7), arms: o.arms, colors: Object.assign({}, WCOL, o.colors || {}) });
    var hc = P.joints.head, g = P.svg, hs = s;   // head local units scale with s
    var L = function (u, v) { return [hc[0] + u * hs, hc[1] + v * hs]; };
    var ov = "";
    if (o.dull) { ov += '<ellipse cx="' + f(hc[0]) + '" cy="' + f(hc[1] + 2 * hs) + '" rx="' + f(19 * hs) + '" ry="' + f(27 * hs) + '" fill="#9d9285" opacity="' + f(.28 * o.dull) + '"/>';
      for (var i = 0; i < 9; i++) { var p = L(-12 + hash(i) * 24, -4 + hash(i + 5) * 26); ov += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' l' + f(3 * hs * .3) + ' ' + f(-2 * hs * .3) + ' l' + f(2 * hs * .3) + ' ' + f(3 * hs * .3) + '" stroke="#fff6ee" stroke-width="' + f(hs * .35) + '" fill="none" opacity="' + f(.8 * o.dull) + '"/>'; } }
    if (o.glow) { var gk = o.glow * (.85 + .15 * br);
      [[-9, 4, 5, 3], [9, 4, 5, 3], [0, -15, 7, 2.6], [0, 6, 1.4, 4], [0, 22, 3.6, 1.6]].forEach(function (q) { var p = L(q[0], q[1]); ov += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(q[2] * hs) + '" ry="' + f(q[3] * hs) + '" fill="#fff8ea" opacity="' + f(.6 * gk) + '"/>'; });
      for (var sp = 0; sp < 4; sp++) { var a = t * 1.2 + sp * 1.6, p2 = L(Math.cos(a) * 24, -8 + Math.sin(a * 1.3) * 22), r2 = (2 + 1.2 * Math.sin(t * 3 + sp)) * hs * .45;
        ov += '<path d="M' + f(p2[0]) + ' ' + f(p2[1] - r2 * 2) + ' L' + f(p2[0] + r2 * .5) + ' ' + f(p2[1] - r2 * .5) + ' L' + f(p2[0] + r2 * 2) + ' ' + f(p2[1]) + ' L' + f(p2[0] + r2 * .5) + ' ' + f(p2[1] + r2 * .5) + ' L' + f(p2[0]) + ' ' + f(p2[1] + r2 * 2) + ' L' + f(p2[0] - r2 * .5) + ' ' + f(p2[1] + r2 * .5) + ' L' + f(p2[0] - r2 * 2) + ' ' + f(p2[1]) + ' L' + f(p2[0] - r2 * .5) + ' ' + f(p2[1] - r2 * .5) + ' Z" fill="#e9b949" opacity="' + f(gk) + '"/>'; } }
    if (o.oily) { [[0, -16, 6, 2], [0, 5, 1.6, 3.4], [-8, 6, 3, 1.6], [8, 6, 3, 1.6], [0, 22, 3, 1.2]].forEach(function (q) { var p = L(q[0], q[1]); ov += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(q[2] * hs) + '" ry="' + f(q[3] * hs) + '" fill="#fff1c0" opacity="' + f(.75 * o.oily) + '"/>'; });
      for (var pp = 0; pp < 10; pp++) { var p3 = L(-10 + hash(pp + 20) * 20, 2 + hash(pp + 30) * 10); ov += '<circle cx="' + f(p3[0]) + '" cy="' + f(p3[1]) + '" r="' + f(hs * .35) + '" fill="#a8594e" opacity="' + f(.7 * o.oily) + '"/>'; } }
    if (o.spots) {   // hormonal breakouts: chin and jawline (both sides), red papules, a few with a white head
      var SP = [[0, 22.5, 1], [-4, 23, .8], [4.5, 21.5, .9], [-11.5, 17, 1], [11.8, 16.5, .9], [-14.5, 12, .8], [14.8, 11.5, .8], [-8, 21, .7], [8.5, 20.5, .8], [2, 19, .6]];
      SP.forEach(function (q, i) { var k = clamp(o.spots * SP.length - i); if (k <= 0) return; var p = L(q[0], q[1]), r = q[2] * hs * .9 * pop(k);
        ov += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * 1.9) + '" fill="' + C.red + '" opacity=".22"/><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r) + '" fill="#cf5e52" stroke="#8e2f28" stroke-width="' + f(hs * .18) + '"/>' +
          (i % 3 === 0 ? '<circle cx="' + f(p[0] - r * .15) + '" cy="' + f(p[1] - r * .2) + '" r="' + f(r * .42) + '" fill="' + C.pus + '"/>' : ""); });
    }
    if (o.patches) { [[0, 22.5], [-11.5, 17], [11.8, 16.5]].forEach(function (q, i) { var k = clamp(o.patches * 3 - i); if (k <= 0) return; var p = L(q[0], q[1]); ov += patch(p[0], p[1], hs * .11, pop(k)); }); }
    if (o.zones) { var zk = o.zones; ov += '<path d="M' + f(L(-17, 6)[0]) + ' ' + f(L(-17, 6)[1]) + ' Q' + f(L(-15, 22)[0]) + ' ' + f(L(-15, 22)[1]) + ' ' + f(L(0, 28)[0]) + ' ' + f(L(0, 28)[1]) + ' Q' + f(L(15, 22)[0]) + ' ' + f(L(15, 22)[1]) + ' ' + f(L(17, 6)[0]) + ' ' + f(L(17, 6)[1]) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(hs * .5) + '" stroke-dasharray="' + f(hs * 1.6) + ' ' + f(hs * 1.1) + '" stroke-linecap="round" opacity="' + f(zk) + '"/>'; }
    return { svg: '<g transform="translate(' + f(cx - hc[0]) + ' ' + f(cy - hc[1]) + ')">' + g + ov + '</g>', head: [cx, cy], hs: hs, joints: P.joints, off: [cx - hc[0], cy - hc[1]] };
  }
  // a mirror frame around the portrait (the hook)
  function mirror(cx, cy, w, h) { return ell(cx, cy, w + 26, h + 26, { fill: "#c9a27a", sw: 2.4, seed: 280 }) + ell(cx, cy, w, h, { fill: "#dfe8ea", sw: 2, seed: 281 }); }
  function mirrorClip(cx, cy, w, h, inner) { var id = "mc" + (++CLIPN), gx = cx - w + ((((window.__t || 0) * .45) % 1) * w * 2.4); return '<clipPath id="' + id + '"><ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(w / 2) + '" ry="' + f(h / 2) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '<path d="M' + f(gx) + ' ' + f(cy - h) + ' l70 0 l-160 ' + f(h * 2) + ' l-70 0 Z" fill="#ffffff" opacity=".28"/></g>'; }

  return { C: C, WK: WK, rough: { path: path, poly: poly, curve: curve, line: line, ell: ell, rect: rect, arc: arc, closedCurve: closedCurve },
           skin: skin, wheel: wheel, graph: graph, est: est, pro: pro, andr: andr, gy: gy, pumpBottle: pumpBottle, jar: jar, tube: tube, dropper: dropper,
           patch: patch, plant: plant, thermo: thermo, camera: camera, scrub: scrub, portrait: portrait, mirror: mirror, mirrorClip: mirrorClip, at: at_ };
})();
