var M = MS, G = Z.G, O = "#bd552f", B = "#4a6f8a", OL = "#5e653a", INKC = "#2a2016", RD = "#a3262a";
// a curved arrow through points, white-edged so it reads on any ground
function arr(P, col, w, dash) { var a = P[P.length - 2], b = P[P.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), s = (w || 7) * 2.6, d = Z.CR(P), H = [[b[0] + Math.cos(an) * s, b[1] + Math.sin(an) * s], [b[0] + Math.cos(an + 2.2) * s, b[1] + Math.sin(an + 2.2) * s], [b[0] + Math.cos(an - 2.2) * s, b[1] + Math.sin(an - 2.2) * s]].map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
  return '<path d="' + d + '" stroke="#fff" stroke-width="' + ((w || 7) + 6) + '" fill="none" stroke-linecap="round"/><path d="M' + H + ' Z" fill="' + col + '" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + (w || 7) + '" fill="none" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/><path d="M' + H + ' Z" fill="' + col + '"/>'; }
function cross(x, y, r) { var d = 'M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r); return '<path d="' + d + '" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="' + d + '" stroke="#c0261f" stroke-width="15" stroke-linecap="round"/>'; }
function wandAt(x, y, a, s) { return G('translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')', M.wand()); }
var FULL = { x0: -400, x1: 1500, y0: -600, y1: 1500 };
function eye(x, y, s, o) { return M.eyeAt(x, y, s, Object.assign({}, FULL, o)); }

var P = KO, WHITE = "#fbf6e8";
function tilt(x, y, a, s, g) { return G('translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')', g); }
function check(x, y, r) { var d = 'M' + (x - r) + ' ' + y + ' L' + (x - r * .25) + ' ' + (y + r * .75) + ' L' + (x + r) + ' ' + (y - r * .8); return '<path d="' + d + '" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="#3f7a3a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
function alarm(x, y, r, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#koAlarm)" opacity="' + (o || .9) + '"/>'; }
function table(y) { return '<path d="M-10 ' + y + ' H650 V800 H-10 Z" fill="#8f6238" stroke="#2a2016" stroke-width="2.4"/>' + Array.from({ length: 14 }, function (_, i) { return Z.line([[-10, y + 14 + i * 14], [240, y + 8 + i * 14 + M.rnd(i) * 6], [650, y + 10 + i * 14]], i % 2 ? "#6d4424" : "#b98a55", 2 + M.rnd(i) * 2, ' opacity=".6"'); }).join(""); }
