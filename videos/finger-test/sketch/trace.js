/* Draws the photos traced by tools/photo_trace.py: solid base, soft light and shade bands, creases, ink outline.
   TRACE.draw(name, {x, y, s, rot, flip, pal: {skin: [...]}, inside: svg}) ; units are the traced photo's pixels. */
var TRACE = (function () {
  var N = 0, INK = "#2a2016", cr = HAND.cr;
  var PAL = { skin: ["#fce1c9", "#f8d6ba", "#f5ccab", "#f0c19d", "#eab58f", "#e3a981", "#d99c74", "#cc8c66", "#ba7957", "#a06347", "#84503a"],
    mug: ["#ffd98a", "#fbc75c", "#f5b63e", "#efa72c", "#e89a1f", "#df8d17", "#d58012", "#c6720f", "#b2620d", "#96500c", "#74400c"], shirt: ["#ffffff", "#f8f6f3", "#f0eeeb", "#e6e4e2", "#dbd9d8", "#cfcdcd", "#c1bfc1", "#b0aeb2", "#9d9ba1", "#87858c", "#6d6b73"] };
  function draw(name, o) { o = o || {}; var D = TRACE_DATA[name], s = "", sh = "", wp = o.warp, cr = wp ? function (c, z) { return HAND.cr(c.map(wp), z); } : HAND.cr, P = function (cs) { return cs.map(function (c) { return cr(c, true); }).join(""); };   // o.warp(point) moves a finger of the traced hand
    D.mats.forEach(function (m) { sh += P(m.out); });
    if (o.shadow !== 0) s += '<path d="' + sh + '" fill="#2a2016" opacity=".26" transform="translate(' + (o.sx || 14) + ' ' + (o.sy || 18) + ')" filter="url(#hdSh)"/>';
    D.mats.forEach(function (m) { if (o.only && o.only.indexOf(m.k) < 0) return; var id = "tr" + (++N), T = (o.pal && o.pal[m.k]) || PAL[m.k], d = P(m.out);
      s += '<clipPath id="' + id + '"><path d="' + d + '" clip-rule="evenodd"/></clipPath><path d="' + d + '" fill="' + T[0] + '" fill-rule="evenodd"/><g clip-path="url(#' + id + ')"><g filter="url(#hdBlur)">';
      m.tone.forEach(function (t, i) { if (t.length) s += '<path d="' + P(t) + '" fill="' + T[i + 1] + '" fill-rule="evenodd"/>'; });
      m.red.forEach(function (t) { if (t.length) s += '<path d="' + P(t) + '" fill="#e0604a" opacity=".12" fill-rule="evenodd"/>'; }); s += '</g>';
      if (m.redc) m.redc.forEach(function (t, i) { s += '<path d="' + P(t) + '" fill="#cf2f3f" opacity="' + (i ? .55 : .5) + '" fill-rule="evenodd"/>'; });
      m.lines.forEach(function (l) { var k = Math.min(1, (l[0] - 5) / 16); s += '<path d="' + cr(l[1]) + '" stroke="#6b3a28" stroke-width="' + (1.1 + 2.4 * k).toFixed(1) + '" opacity="' + (.35 + .5 * k).toFixed(2) + '" fill="none" stroke-linecap="round"/>'; });
      s += (o.inside && o.inside[m.k] || "") + '</g><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (o.sw || 3.6) + '" stroke-linejoin="round"/>'; });
    return '<g transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') rotate(' + (o.rot || 0) + ') scale(' + (o.flip ? -(o.s || 1) : (o.s || 1)) + ' ' + (o.s || 1) + ')">' + s + (o.after || "") + '</g>'; }
  return { draw: draw, PAL: PAL };
})();
