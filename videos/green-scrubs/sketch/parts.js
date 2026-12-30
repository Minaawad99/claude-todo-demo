// colours, poses and small pieces shared by the review sheet, the motion test and the episode (needs Z = GS)
var C2 = { RED: "#c3203a", GREEN: "#2f7f6e", TEAL: "#1f8f80", BROWN: "#7a5233", BLUE: "#4a6f8a", INK: "#2a2016", GOLD: "#9a7a1a" };
var GRN = "surgeon", WHT = "surgeonWhite";
var UP = [{ rel: [-58, 4], bend: -1, hand: "open", rot: -98, palm: true }, { rel: [58, 4], bend: 1, hand: "open", rot: -82, palm: true }];
var CLASP = [{ rel: [38, 88], bend: 1, hand: "relaxed", rot: 24 }, { rel: [-36, 92], bend: -1, hand: "relaxed", rot: 156 }];
function man(x, headY, s, o) { return PERSON.front(Object.assign({ x: x, y: headY + 166 * s, s: s, outfit: GRN, face: { mask: "surgical" }, breath: .4 }, o)); }
// a raised arm: the gown's cloth carries on from the shoulder into the sleeve
function capped(p, s, col) { var q = p.joints.sh[0]; return p.svg + '<ellipse cx="' + (q[0] + 5 * s) + '" cy="' + (q[1] + 2 * s) + '" rx="' + 11 * s + '" ry="' + 9 * s + '" fill="' + col + '"/>' + Z.line([[q[0] - 6 * s, q[1] - 2 * s], [q[0] + 2 * s, q[1] + 6 * s], [q[0] + 12 * s, q[1] + 9 * s]], "#c3beb0", 1.4 * s); }
function circ(id, cx, cy, r, inner, bg) { return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (bg || "#eee5d0") + '"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>'; }
function word(x, y, t, size, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:800 ' + size + 'px \'Noto Sans Arabic\';fill:' + col + '">' + t + '</text>'; }
function beam(x0, w0, y0, x1, w1, y1) { return Z.poly([[x0 - w0, y0], [x0 + w0, y0], [x1 + w1, y1], [x1 - w1, y1]], "url(#gsBeam)", 0, ' filter="url(#gsB4)"'); }

