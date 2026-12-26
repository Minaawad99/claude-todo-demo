/* The drawings of «فيلر الشفايف»: every shape read off the real pictures in ../refs/SOURCES.md, every movement off the real films (moves.js).
   Built on the close-up kit (videos/_templates/people/closeup.js). */
var LF = (function () {
var C = CLOSEUP, f = C.f, CR = C.CR, PL = C.PL, tap = C.tap, part = C.part, path = C.path, clip = C.clip, spot = C.spot, Air = C.Air, rnd = C.rnd, lerp = C.lerp, clamp = C.clamp, ease = C.ease, soft = C.soft, T = C.TONE, INK = C.INK;
var DEFS = "<defs>" +
  '<linearGradient id="lfSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7883"/><stop offset=".22" stop-color="#f8fbfd"/><stop offset=".42" stop-color="#b9c4cd"/><stop offset=".7" stop-color="#5f6b76"/><stop offset="1" stop-color="#39434c"/></linearGradient>' +
  '<linearGradient id="lfGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f99a6" stop-opacity=".95"/><stop offset=".07" stop-color="#e9f6fa" stop-opacity=".9"/><stop offset=".16" stop-color="#fff" stop-opacity=".95"/><stop offset=".26" stop-color="#d5ebf2" stop-opacity=".55"/><stop offset=".74" stop-color="#bcd9e3" stop-opacity=".5"/><stop offset=".9" stop-color="#8fb0be" stop-opacity=".85"/><stop offset="1" stop-color="#5a7683" stop-opacity=".95"/></linearGradient>' +
  '<linearGradient id="lfGelT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2fafd"/><stop offset=".3" stop-color="#aee9f2"/><stop offset=".75" stop-color="#74cfe0"/><stop offset="1" stop-color="#3fa7c0"/></linearGradient>' +
  '<linearGradient id="lfRub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1d20"/><stop offset=".2" stop-color="#7b8289"/><stop offset=".36" stop-color="#3a3e43"/><stop offset="1" stop-color="#0c0d0f"/></linearGradient>' +
  '<linearGradient id="lfPla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8dd"/><stop offset=".2" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6ecef"/><stop offset="1" stop-color="#9fadb6"/></linearGradient>' +
  '<linearGradient id="lfHub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4bd"/><stop offset=".18" stop-color="#fdffff"/><stop offset=".45" stop-color="#dcebf0"/><stop offset=".8" stop-color="#a9c2cc"/><stop offset="1" stop-color="#6d8894"/></linearGradient>' +
  "</defs>";
// ── the 1 ml filler syringe ── finger flange at 0,0, needle toward -x, 8 units to a millimetre. push 0..1: plunger in; hide: how much of the needle is already inside
function syringe(o) {
  o = o || {}; var q = o.lw || 1, push = (o.push || 0) * 68, xs = -196 - push, tip = -706, hide = Math.max(0, o.hide || 0), i, s = "", W = 2.4 * q;
  // needle
  if (tip + hide < -590) { var x0 = tip + hide; s += hide < 1 ? path("M-586 -2.2L" + (tip + 14) + " -2.2L" + tip + " 2.2L-586 2.2Z", "url(#lfSteel)", INK, .9 * q) + path("M" + (tip + 13) + " -1.6L" + (tip + 2) + " 1.8L" + (tip + 15) + " .6Z", "#28323a") : path("M-586 -2.2H" + f(x0) + "V2.2H-586Z", "url(#lfSteel)", INK, .9 * q); }
  // clear hub and the ribbed collar
  s += path("M-596 -7C-592 -9 -588 -9.5 -584 -10L-540 -18C-530 -20 -520 -24 -508 -25L-508 25C-520 24 -530 20 -540 18L-584 10C-588 9.5 -592 9 -596 7Z", "url(#lfHub)", INK, W) + path("M-590 -2.6H-520V2.6H-590Z", "#8fdcea", "#4d8fa1", .8 * q, .9) + path("M-574 -9.6L-512 -20", null, "#fff", 3.4 * q, .95) + path("M-560 12L-514 19", null, "#5e7b88", 2.4 * q, .5) + path("M-548 -16.6V16.6M-532 -20V20", null, "#7f9aa6", 1.3 * q, .7);
  s += part([[-508, -34], [-500, -37], [-440, -37], [-432, -33], [-432, 33], [-440, 37], [-500, 37], [-508, 34]], { fill: "url(#lfHub)", dark: "#3c5561", light: "#fff", rim: 7, dk: .5, sw: W });
  for (i = 0; i < 9; i++) s += path("M" + (-500 + i * 7.6) + " -34V34", null, "#54707c", 1.5 * q, .5) + path("M" + (-497.6 + i * 7.6) + " -33V20", null, "#fff", 1.5 * q, .75);
  var A = s; s = "";
  // glass barrel with the gel, the black stopper and the printed scale
  s += path("M-432 -29H-6V29H-432C-436 20 -436 -20 -432 -29Z", "#e8f4f7", null, 0, .82) + path("M-428 -22.5H" + f(xs) + "V22.5H-428C-431 16 -431 -16 -428 -22.5Z", "url(#lfGelT)") + path("M" + f(-424) + " -13H" + f(xs - 6), null, "#fff", 5 * q, .85) + path("M-420 14H" + f(xs - 8), null, "#2f8fa8", 3.4 * q, .4);
  for (i = 0; i < 9; i++) { var bx = lerp(-418, xs - 10, rnd(i + 3)), by = lerp(-8, 16, rnd(i + 30)), br = 1.2 + 2 * rnd(i + 8); s += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(br) + '" fill="#e9fcff" stroke="#3d9db4" stroke-width=".7" opacity=".85"/><circle cx="' + f(bx - br * .3) + '" cy="' + f(by - br * .3) + '" r="' + f(br * .35) + '" fill="#fff"/>'; }
  s += path("M" + f(xs + 40) + " -15H-6V15H" + f(xs + 40) + "Z", "url(#lfPla)", "#7d8b95", 1.2 * q) + path("M" + f(xs + 44) + " -4H-8M" + f(xs + 44) + " 5H-8", null, "#9aa8b1", 1.6 * q, .8);
  s += path("M" + f(xs) + " -22.5C" + f(xs - 9) + " -14 " + f(xs - 9) + " 14 " + f(xs) + " 22.5H" + f(xs + 9) + "L" + f(xs + 12) + " 19H" + f(xs + 16) + "L" + f(xs + 19) + " 22.5H" + f(xs + 26) + "L" + f(xs + 29) + " 19H" + f(xs + 33) + "L" + f(xs + 36) + " 22.5H" + f(xs + 42) + "V-22.5H" + f(xs + 36) + "L" + f(xs + 33) + " -19H" + f(xs + 29) + "L" + f(xs + 26) + " -22.5H" + f(xs + 19) + "L" + f(xs + 16) + " -19H" + f(xs + 12) + "L" + f(xs + 9) + " -22.5Z", "url(#lfRub)", "#0b0c0d", 1.2 * q);
  s += path("M-432 -29H-6V29H-432C-436 20 -436 -20 -432 -29Z", "url(#lfGlass)", null, 0, .62) + path("M-426 -20.5H-10", null, "#fff", 4 * q, .9) + path("M-420 24H-12", null, "#fff", 1.8 * q, .8);
  var mk = "", mk2 = ""; for (i = 0; i <= 40; i++) { var mx = -412 + i * 8.6; if (i % 4 === 0) mk2 += "M" + f(mx) + " -29V-9"; else mk += "M" + f(mx) + " -29V" + (i % 2 ? -21 : -17); } s += path(mk, null, "#1d3340", 1.2 * q, .85) + path(mk2, null, "#1d3340", 1.9 * q, .95);
  if (o.nums !== false) for (i = 1; i <= 5; i++) s += '<text x="' + f(-412 + i * 68.8) + '" y="8" font-family="Arial,sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="#1d3340">' + (i * 2 / 10).toFixed(1) + "</text>";
  s += path("M-432 -29H-6V29H-432C-436 20 -436 -20 -432 -29Z", null, INK, W);
  var B = s; s = "";
  // flange, rod and thumb rest
  var rx = 175 - push; s += path("M10 -13H" + f(rx - 26) + "C" + f(rx - 14) + " -16 " + f(rx - 10) + " -26 " + f(rx - 8) + " -44L" + f(rx - 8) + " 44C" + f(rx - 10) + " 26 " + f(rx - 14) + " 16 " + f(rx - 26) + " 13H10Z", "url(#lfPla)", INK, W) + path("M14 -4.5H" + f(rx - 22) + "M14 4.5H" + f(rx - 22), null, "#8c9aa4", 1.8 * q, .7) + path("M14 -9.5H" + f(rx - 26), null, "#fff", 3 * q, .95);
  s += part([[rx - 9, -68], [rx - 4, -73], [rx + 5, -73], [rx + 10, -66], [rx + 11, 0], [rx + 10, 66], [rx + 5, 73], [rx - 4, 73], [rx - 9, 68]], { fill: "#eef3f5", dark: "#5d6d78", light: "#fff", rim: 7, sw: W });
  s += part([[-12, -108], [-7, -115], [5, -115], [11, -108], [13, -40], [15, 0], [13, 40], [11, 108], [5, 115], [-7, 115], [-12, 108], [-13, 34], [-13, -34]], { fill: "#eef3f5", dark: "#5d6d78", light: "#fff", rim: 8, sw: W }); for (i = -4; i <= 4; i++) if (i) s += path("M-7 " + i * 24 + "H7", null, "#93a2ac", 1.8 * q, .65);
  return { needle: A, barrel: B, tail: s };
}
// the hand holding the syringe, its needle going in at x,y (face units), turned by rot degrees; depth in mm; away: pulled back along the needle, in syringe units (8 to a mm)
function injecting(o) {
  o = o || {}; var rot = o.rot == null ? 27 : o.rot, hide = Math.max(0, (o.depth || 0) * 8), y = syringe({ push: o.push, hide: hide, lw: o.lw }), h = C.handSyringe({ push: o.push, lw: o.lw, glove: o.glove }), k = o.k || 1;
  return '<g transform="translate(' + f(o.x) + " " + f(o.y) + ") rotate(" + f(rot) + ") scale(" + k + ") translate(" + f(706 - hide + (o.away || 0)) + ' 0)">' + h.under + y.needle + y.barrel + h.mid + y.tail + h.over + "</g>";
}
// ── the hook: lower face, one gloved hand on the chin, the other pushing the filler in ── face units
function hook(o) {
  o = o || {}; var P = o.plump == null ? .3 : o.plump, E = { x: 98, y: -58 - 30 * P }, d = o.depth == null ? 6 : o.depth, inn = clamp(d / 1.2), q = o.lw || 1, up = o.bulge == null ? 0 : o.bulge;
  var fc = C.face({ plump: P, talk: o.talk, t: o.t, lw: q, bump: { x: 40, w: 66, up: up }, prick: inn > .02 ? { x: E.x, y: E.y - up * .45, a: inn } : null, pale: up ? { x: 34, y: E.y + 14 - up * .6, a: clamp(up / 9) } : null, neck: o.neck, eyes: o.eyes, hair: o.hair });
  // shade of the hand and syringe on the skin
  var a = 27 * Math.PI / 180, sx = Math.cos(a), sy = Math.sin(a), shd = clip(CR([[-452, -620], [-452, -420], [-446, -300], [-432, -190], [-414, -92], [-394, -40], [-352, 34], [-302, 92], [-246, 150], [-190, 206], [-120, 256], [-60, 281], [-6, 288], [52, 282], [112, 258], [186, 210], [250, 152], [304, 92], [350, 30], [388, -44], [410, -96], [428, -190], [442, -300], [448, -420], [448, -620]]) + "Z",
    soft([[E.x + 60, E.y + 70], [E.x + 200, E.y + 150], [E.x + 330, E.y + 220]], T.deep, 74, .6) + soft([[E.x + 10, E.y - 38], [E.x + 170, E.y + 0], [E.x + 380, E.y + 40]], T.deep, 110, .55) + soft([[-420, 60], [-330, 150], [-196, 262]], T.deep, 70, .7));
  return fc.svg + shd + C.handChin({ lw: q }) + injecting({ x: E.x, y: E.y - up * .45, rot: 27, depth: d, push: o.push, lw: q, away: o.away });
}
return { DEFS: DEFS, syringe: syringe, injecting: injecting, hook: hook, C: C };
})();
