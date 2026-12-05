/* «الأشخاص المرسومين» — the traced-people method: a person drawn by an image model (Magnific) in one pose, traced into
   flat-colour vector layers (rig.py) and cut into moving parts (head, a forearm, a hand) that turn about their joints.
   RIG.draw(R, t, o) → svg string of rig R (the JSON rig.py writes) at time t (s).
     o.x, o.y: where the feet stand (bottom centre) · o.h: height in px of the whole drawing (default R.h)
     o.flip: mirror · o.motion: overrides of R.motion (see below) · o.over: {part: svg in the drawing's own coordinates}
     o.lids: false turns blinking off · o.still: true draws the rest pose.
   R.motion (in the rig's .cfg.json, copied into the rig): per part {amp (deg), period (s), lift (deg, an eased raise at
   the start: the part starts lift degrees away and comes to rest in .9 s), shake (deg at 7 Hz)}, plus
     breath (scale, default .005), sway (deg about the feet), jolt (a shock: a fast pop and tremble at the start),
     blink: [times in s] (default every 2.6 s). */
(function () {
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function layers(P) { return P.layers.map(function (l) { return '<path d="' + l[1] + '" fill="' + l[0] + '"/>'; }).join(""); }
  function draw(R, t, o) {
    o = o || {}; var M = Object.assign({}, R.motion || {}, o.motion || {}), st = o.still, s = (o.h || R.h) / R.h;
    var parts = Object.keys(R.parts).filter(function (k) { return k !== "base"; }).sort(function (a, b) { return (R.parts[a].z || 1) - (R.parts[b].z || 1); });
    function ang(k) {
      var m = M[k] || (k === "head" ? { amp: 2, period: 2.8 } : { amp: 1, period: 3.1 }), a = 0;
      if (st) return 0;
      a += (m.amp || 0) * Math.sin(t * 2 * Math.PI / (m.period || 3) + (m.phase || 0));
      if (m.lift) a += m.lift * (1 - ease(t / (m.liftT || .9)));
      if (m.shake) a += m.shake * Math.sin(t * 2 * Math.PI * 7) * ease((t - (m.liftT || .9)) / .3);
      if (m.nod) m.nod.forEach(function (n) { a += n[2] * (ease((t - n[0]) / .45) - ease((t - n[1]) / .45)); });   // [from, to, deg]
      return a;
    }
    var blinkT = M.blink || [2.3, 4.9, 7.5, 10.1, 12.7], blink = !st && o.lids !== false && R.eyes && blinkT.some(function (b) { return Math.abs(t - b) < .07; });
    var lids = blink ? R.eyes.map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + (M.lidR || 24) + '" ry="' + ((M.lidR || 24) * .55) + '" fill="' + R.skin + '"/><path d="M' + (e[0] - 22) + ' ' + (e[1] + 4) + ' Q' + e[0] + ' ' + (e[1] + 12) + ' ' + (e[0] + 22) + ' ' + (e[1] + 4) + '" stroke="#210a03" stroke-width="4" fill="none" stroke-linecap="round"/>'; }).join("") : "";
    var over = Object.assign({}, R.over || {}, o.over || {}), body = "";
    var under = parts.filter(function (k) { return (R.parts[k].z || 1) < 2 && k !== "head"; });
    under.forEach(function (k) { var p = R.parts[k].pivot; body += '<g transform="rotate(' + ang(k).toFixed(2) + ' ' + p[0] + ' ' + p[1] + ')">' + layers(R.parts[k]) + (over[k] || "") + '</g>'; });
    body += layers(R.parts.base) + (over.base || "");
    if (!R.parts.head && lids) body += lids;
    parts.filter(function (k) { return under.indexOf(k) < 0; }).forEach(function (k) {
      var p = R.parts[k].pivot; body += '<g transform="rotate(' + ang(k).toFixed(2) + ' ' + p[0] + ' ' + p[1] + ')">' + layers(R.parts[k]) + (k === "head" ? lids : "") + (over[k] || "") + '</g>'; });
    // the whole figure: breathing, sway about the feet, a shock jolt
    var br = st ? 1 : 1 + (M.breath == null ? .005 : M.breath) * Math.sin(t * 2 * Math.PI / 3.2), sw = st ? 0 : (M.sway || 0) * Math.sin(t * 2 * Math.PI / 4), jx = 0, js = 1;
    if (M.jolt && !st) { js = 1 + .05 * Math.exp(-t * 6) * Math.cos(t * 30); jx = 2.2 * Math.sin(t * 2 * Math.PI * 9) * Math.exp(-t * .6); }
    var fy = R.feet || R.h;
    return '<g transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ') translate(' + (-R.w / 2 + jx) + ' ' + (-fy) + ')">' +
      '<g transform="rotate(' + sw.toFixed(2) + ' ' + R.w / 2 + ' ' + fy + ') translate(' + R.w / 2 + ' ' + fy + ') scale(' + js + ' ' + (br * js) + ') translate(' + (-R.w / 2) + ' ' + (-fy) + ')">' + body + '</g></g>';
  }
  window.RIG = { draw: draw };
})();
