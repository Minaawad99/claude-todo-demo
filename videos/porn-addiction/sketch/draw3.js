/* «إدمان الإباحية» — the objects, each after real photos (refs/SOURCES.md): a bowl of koshary, the phone's screen with a
   feed of new (blurred) tiles in a hand, a hotel buffet of chafing dishes, a Turkish coffee cup on its saucer, clocks,
   a desk, a laptop, a café table, a red push button, wedding rings, the myths (an eye, a comb, a pacifier), a bedroom
   door, a breaking sea wave, a wall calendar, an armchair. Same hand as draw.js. Added to PA. */
(function () {
var Z = PA, f = Z.f, rnd = Z.rnd, line = Z.line, shape = Z.shape, solid = Z.solid, solidP = Z.solidP, volP = Z.volP, rectS = Z.rectS, vol = Z.vol, place = Z.place, G = Z.G, CR = Z.CR,
    clipTo = Z.clipTo, clipD = Z.clipD, hatchBand = Z.hatchBand, alive = Z.alive, lerp = Z.lerp, clamp = Z.clamp, poly = Z.poly, dopa = Z.dopa, arrowHead = Z.arrowHead;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", RED = "#c3203a";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
Z.DEFS += '<defs>' +
  '<linearGradient id="paSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".3" stop-color="#c9d0d5"/><stop offset=".55" stop-color="#7f8a92"/><stop offset=".75" stop-color="#d9dee1"/><stop offset="1" stop-color="#9aa4ab"/></linearGradient>' +
  '<linearGradient id="paSteelX" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c969d"/><stop offset=".25" stop-color="#eef1f3"/><stop offset=".5" stop-color="#a7b0b6"/><stop offset=".8" stop-color="#e4e8ea"/><stop offset="1" stop-color="#7d878e"/></linearGradient>' +
  '<radialGradient id="paPorc" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef0f2"/><stop offset="1" stop-color="#bfc5cb"/></radialGradient>' +
  '<radialGradient id="paCoffee" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#c9925a"/><stop offset=".7" stop-color="#9a6234"/><stop offset="1" stop-color="#5a3518"/></radialGradient>' +
  '<linearGradient id="paGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".3" stop-color="#e2b84a"/><stop offset=".6" stop-color="#a87a1e"/><stop offset=".85" stop-color="#f0cd6a"/><stop offset="1" stop-color="#8a6214"/></linearGradient>' +
  '<linearGradient id="paRedB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".45" stop-color="#d62a1e"/><stop offset="1" stop-color="#7e120c"/></linearGradient>' +
  '<linearGradient id="paYel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#e9b81c"/><stop offset="1" stop-color="#b38810"/></linearGradient>' +
  '<linearGradient id="paSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4c9"/><stop offset=".5" stop-color="#3f8f9c"/><stop offset="1" stop-color="#1f5a6e"/></linearGradient>' +
  '<linearGradient id="paSeaFace" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e7484"/><stop offset=".6" stop-color="#5fb3b8"/><stop offset="1" stop-color="#bfe6e2"/></linearGradient>' +
  '<linearGradient id="paScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2230"/><stop offset="1" stop-color="#11141c"/></linearGradient>' +
  '</defs>';

// ── a bowl of koshary (after photos of the Cairo dish): the metal bowl, rice, lentils, macaroni and vermicelli,
//    chickpeas, crispy fried onions, the red tomato sauce poured over, steam ──
function koshary(x, y, s) { var t = now(), out = "", i;
  out += '<ellipse cx="0" cy="96" rx="150" ry="16" fill="#000" opacity=".22" filter="url(#paB5)"/>';
  var B = [[-140, 0], [140, 0], [118, 70], [80, 94], [-80, 94], [-118, 70]];
  out += shape(B, "url(#paSteelX)", 0) + vol(B, 'pas') + '<path d="' + CR(B, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + line([[-120, 20], [-104, 66]], "#fff", 3, ' opacity=".6"');
  var top = ""; top += '<ellipse cx="0" cy="0" rx="138" ry="34" fill="#efe2c2"/>';
  top += '<path d="M-130 4 Q-60 -40 10 -36 Q90 -34 130 2 Q60 30 -10 30 Q-90 28 -130 4 Z" fill="#c9a06a"/>';
  for (i = 0; i < 160; i++) { var a = rnd(i) * 6.28, r = Math.sqrt(rnd(i * 3.1)), px = Math.cos(a) * r * 128, py = Math.sin(a) * r * 30; top += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="3" ry="1.4" fill="' + (i % 3 ? "#f6ecd2" : "#7a4a2a") + '" transform="rotate(' + f(rnd(i * 7) * 180) + ' ' + f(px) + ' ' + f(py) + ')"/>'; }
  for (i = 0; i < 26; i++) { var a2 = rnd(i * 5) * 6.28, r2 = Math.sqrt(rnd(i * 9)) * .9, mx = Math.cos(a2) * r2 * 120, my = Math.sin(a2) * r2 * 26; top += G('translate(' + f(mx) + ' ' + f(my) + ') rotate(' + f(rnd(i) * 180) + ')', '<rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill="#f0d79a" stroke="#a88540" stroke-width=".9"/><ellipse cx="8" cy="0" rx="1.6" ry="3" fill="#a88540"/>'); }
  for (i = 0; i < 14; i++) { var a3 = rnd(i * 13) * 6.28, r3 = Math.sqrt(rnd(i * 17)) * .85; top += '<circle cx="' + f(Math.cos(a3) * r3 * 115) + '" cy="' + f(Math.sin(a3) * r3 * 24) + '" r="5.5" fill="#e6c98e" stroke="#9a7a3e" stroke-width="1"/><circle cx="' + f(Math.cos(a3) * r3 * 115 - 1.6) + '" cy="' + f(Math.sin(a3) * r3 * 24 - 1.6) + '" r="1.6" fill="#fff" opacity=".7"/>'; }
  top += '<path d="M-70 -8 Q-30 -26 20 -18 Q70 -12 80 6 Q30 22 -20 16 Q-70 12 -70 -8 Z" fill="#b5321e" opacity=".92"/><path d="M-40 -6 Q0 -16 40 -8" stroke="#ff8a6a" stroke-width="3" opacity=".6" fill="none"/>';
  for (i = 0; i < 40; i++) { var a4 = rnd(i * 23) * 6.28, r4 = Math.sqrt(rnd(i * 29)) * .6; var ox = Math.cos(a4) * r4 * 110, oy = Math.sin(a4) * r4 * 22 - 4; top += '<path d="M' + f(ox) + ' ' + f(oy) + ' q5 -5 10 0 q5 5 10 0" stroke="' + (i % 2 ? "#6a3410" : "#9a5a24") + '" stroke-width="2.4" fill="none" stroke-linecap="round" transform="rotate(' + f(rnd(i) * 180) + ' ' + f(ox) + ' ' + f(oy) + ')"/>'; }
  out += clipD('M-138 0 a138 34 0 1 0 276 0 a138 34 0 1 0 -276 0', top) + '<ellipse cx="0" cy="0" rx="140" ry="35" fill="none" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="0" cy="0" rx="146" ry="38" fill="none" stroke="#c9d0d5" stroke-width="4"/>';
  for (i = 0; i < 3; i++) { var sx = -50 + i * 50, k = (t * .35 + i * .33) % 1; out += '<path d="M' + f(sx) + ' ' + f(-30 - k * 60) + ' q-12 -20 0 -40 q12 -20 0 -40" stroke="#fff" stroke-width="5" fill="none" opacity="' + f(.5 * (1 - k)) + '" filter="url(#paB2)"/>'; }
  return place(x, y, s, out); }

// ── the phone from the front in a hand (shared kit's handHold): a feed of tiles; the content is blurred on purpose
//    (only shapes and colour); a thumb swipes and every new tile pops dopamine. o.k: scroll position ──
function phoneFeed(x, y, s, o) { o = o || {}; var t = now(), out = "", k = o.k == null ? t * .6 : o.k, i;
  var R = { x0: -128, y0: -250, x1: 128, y1: 250 }, H = PERSON.handHold(R, 1.05, { sleeve: "#5d6b78" });
  var scr = '<rect x="-114" y="-236" width="228" height="472" rx="26" fill="url(#paScreen)"/>';
  var cols = ["#c98a8a", "#8aa6c9", "#c9b28a", "#9ac98a", "#b28ac9", "#c9a08a", "#8ac9c0"];
  for (i = -2; i < 6; i++) { var ty = -200 + i * 150 - (k % 1) * 150, c = cols[((i + Math.floor(k)) % 7 + 7) % 7], id = "pft" + i;
    scr += '<g><rect x="-104" y="' + f(ty) + '" width="208" height="136" rx="14" fill="' + c + '"/><g filter="url(#paB5)"><ellipse cx="' + f(-30 + rnd(i + Math.floor(k)) * 60) + '" cy="' + f(ty + 64) + '" rx="56" ry="40" fill="#f3e0cf" opacity=".7"/><ellipse cx="' + f(40 - rnd(i * 3 + Math.floor(k)) * 50) + '" cy="' + f(ty + 40) + '" rx="40" ry="26" fill="#fff" opacity=".35"/></g>' +
      '<path d="M-104 ' + f(ty + 100) + ' h208 v22 a14 14 0 0 1 -14 14 h-180 a14 14 0 0 1 -14 -14 Z" fill="#000" opacity=".35"/><rect x="-92" y="' + f(ty + 110) + '" width="90" height="7" rx="3" fill="#fff" opacity=".6"/>' +
      '<circle cx="0" cy="' + f(ty + 64) + '" r="18" fill="#000" opacity=".3"/><path d="M-6 ' + f(ty + 54) + ' l16 10 l-16 10 z" fill="#fff" opacity=".85"/></g>'; }
  scr += '<rect x="-114" y="-236" width="228" height="40" fill="#11141c" opacity=".85"/><rect x="-36" y="-228" width="72" height="20" rx="10" fill="#000"/><text x="-92" y="-212" style="font:700 12px Noto Sans;fill:#fff">2:47</text><rect x="70" y="-221" width="22" height="10" rx="2" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="72" y="-219" width="5" height="6" fill="#ff5a4a"/>';
  out += H.back + '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="#1b1e26" stroke="' + INK + '" stroke-width="3"/>' + clipD('M-114 -210 h228 v420 a26 26 0 0 1 -26 26 h-176 a26 26 0 0 1 -26 -26 Z M-114 -236 h228 v30 h-228 z', scr) + '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#pav)" opacity=".6"/>' + H.front;
  // the swiping thumb's arrow and the sparks of the new tile
  var sw = (t * .6) % 1; out += '<path d="M150 ' + f(140 - sw * 160) + ' l0 -70" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round" opacity="' + f(1 - sw) + '"/>' + arrowHead([150, 66 - sw * 160], -1.57, 14, ORANGE);
  for (i = 0; i < 9; i++) { var a = i / 9 * 6.28 + t, rr = 150 + 30 * ((t * .8 + i * .2) % 1); out += dopa(Math.cos(a) * rr * .9, -30 + Math.sin(a) * rr * 1.25, 8, .9 * (1 - ((t * .8 + i * .2) % 1))); }
  return place(x, y, s, out); }

// ── a chafing dish (after hotel buffet photos): stainless pan in its frame, roll-top lid swung open, the burner's blue flame,
//    the food inside, steam. food: "rice" | "meat" | "pasta" | "salad" ──
function chafing(x, y, s, food) { var t = now(), out = "", i;
  out += '<ellipse cx="0" cy="60" rx="120" ry="12" fill="#000" opacity=".25" filter="url(#paB5)"/>';
  out += solidP([[-100, 54], [-90, 6], [90, 6], [100, 54], [92, 54], [84, 14], [-84, 14], [-92, 54]], "url(#paSteelX)", 1.8);
  out += '<path d="M-16 46 q16 -26 32 0 z" fill="#5fa8ff" opacity=".8"/><path d="M-8 46 q8 -14 16 0 z" fill="#bfe0ff"/><rect x="-20" y="46" width="40" height="10" rx="3" fill="#3a3f48" stroke="' + INK + '" stroke-width="1.2"/>';
  var pan = [[-104, -6], [104, -6], [96, 18], [-96, 18]]; out += solidP(pan, "url(#paSteel)", 2);
  var fd = '<ellipse cx="0" cy="-6" rx="98" ry="16" fill="' + ({ rice: "#f3e4bf", meat: "#8a4a2a", pasta: "#f0c76a", salad: "#7fae5a" })[food || "rice"] + '"/>';
  for (i = 0; i < 70; i++) { var px = (rnd(i * 3 + (food || "r").length) - .5) * 186, py = -6 + (rnd(i * 7) - .5) * 26;
    if (food === "meat") fd += '<rect x="' + f(px - 6) + '" y="' + f(py - 5) + '" width="12" height="10" rx="3" fill="' + (i % 2 ? "#6a3418" : "#a8582e") + '" stroke="#3a1a0a" stroke-width=".8"/>';
    else if (food === "pasta") fd += '<path d="M' + f(px) + ' ' + f(py) + ' q4 -5 8 0 q4 5 8 0" stroke="#c99a3a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    else if (food === "salad") fd += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="7" ry="4" fill="' + ["#5f9a3a", "#d84a3a", "#f2e6a6", "#9ac96a"][i % 4] + '" stroke="#3a5a22" stroke-width=".6"/>';
    else fd += '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="3" ry="1.3" fill="#fffaf0" stroke="#d9c79a" stroke-width=".4"/>'; }
  out += clipD('M-98 -6 a98 16 0 1 0 196 0 a98 16 0 1 0 -196 0', fd) + '<ellipse cx="0" cy="-6" rx="104" ry="19" fill="none" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="-6" rx="108" ry="21" fill="none" stroke="#dfe4e7" stroke-width="3"/>';
  // the roll-top lid, open behind (a half dome seen from the front), its handle
  out += '<path d="M-104 -14 Q-100 -110 0 -116 Q100 -110 104 -14 Q60 -34 0 -36 Q-60 -34 -104 -14 Z" fill="url(#paSteel)" stroke="' + INK + '" stroke-width="2"/><path d="M-80 -30 Q-74 -94 0 -100" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/><path d="M40 -98 Q80 -86 92 -40" stroke="#6f7a82" stroke-width="4" fill="none" opacity=".5"/>' +
    '<path d="M-24 -116 q24 -20 48 0" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-24 -116 q24 -20 48 0" stroke="#d7dde1" stroke-width="4" fill="none" stroke-linecap="round"/>';
  // a serving spoon resting in the food
  out += line([[30, -10], [70, -56], [86, -74]], INK, 6) + line([[30, -10], [70, -56], [86, -74]], "#c9d0d5", 3.4) + '<ellipse cx="26" cy="-6" rx="16" ry="8" fill="url(#paSteel)" stroke="' + INK + '" stroke-width="1.6"/>';
  for (i = 0; i < 2; i++) { var k = (t * .3 + i * .5) % 1; out += '<path d="M' + (-40 + i * 50) + ' ' + f(-30 - k * 70) + ' q-10 -16 0 -32 q10 -16 0 -32" stroke="#fff" stroke-width="5" fill="none" opacity="' + f(.6 * (1 - k)) + '" filter="url(#paB2)"/>'; }
  return place(x, y, s, out); }
function plateStack(x, y, s, n) { var out = ""; for (var i = 0; i < (n || 9); i++) out += '<ellipse cx="0" cy="' + (-i * 7) + '" rx="60" ry="13" fill="url(#paPorc)" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="0" cy="' + (-i * 7 - 2) + '" rx="34" ry="6" fill="none" stroke="#c9cfd4" stroke-width="1"/>';
  return place(x, y, s, out); }
// the buffet: a long table in a white cloth with its pleated skirt, chafing dishes going away in perspective, plates
function buffet(o) { o = o || {}; var out = "", i;
  out += '<rect x="0" y="0" width="640" height="786" fill="#e9dcc2"/><rect x="0" y="0" width="640" height="330" fill="#d8c7a6"/>';
  out += '<rect x="0" y="200" width="640" height="130" fill="#8a5e36"/>'; for (i = 0; i < 9; i++) out += rectS(8 + i * 72, 212, 60, 104, "#9a6c42", 1.4);
  out += rectS(40, 30, 560, 150, "#b38810", 2.4) + '<rect x="54" y="44" width="532" height="122" fill="#cfd8d6"/><rect x="54" y="44" width="532" height="122" fill="url(#pav)" opacity=".6"/><path d="M90 44 L150 166 M200 44 L250 166 M420 44 L470 166" stroke="#fff" stroke-width="10" opacity=".35"/>';
  for (i = 0; i < 4; i++) { var sx = 30 + i * 193; out += '<circle cx="' + sx + '" cy="205" r="46" fill="#ffd88a" opacity=".45" filter="url(#paB10)"/>' + solidP([[sx - 16, 186], [sx + 16, 186], [sx + 10, 216], [sx - 10, 216]], "#f6e2b0", 1.6, 'pas') + rectS(sx - 3, 216, 6, 16, "#b38810", 1); }
  var T = [[-20, 420], [660, 330], [660, 420], [-20, 600]]; out += solidP(T, "#fbf8f1", 2, 'pas');
  var SK = [[-20, 600], [660, 420], [660, 560], [-20, 790]]; out += solidP(SK, "#f0ebe0", 2, 'pas');
  for (i = 0; i < 16; i++) { var u = i / 15, xx = lerp(-20, 660, u), y0 = lerp(600, 420, u), y1 = lerp(790, 560, u); out += line([[xx, y0], [xx + 6, y1]], "#c9c1b0", 1.6 + (1 - u) * 2); }
  var D = [[510, 330, .5, "salad"], [400, 366, .66, "pasta"], [250, 414, .86, "meat"], [84, 478, 1.08, "rice"]];
  D.forEach(function (d) { out += chafing(d[0], d[1], d[2], d[3]); });
  out += plateStack(560, 470, .9, 10) + '<ellipse cx="80" cy="640" rx="44" ry="10" fill="url(#paPorc)" stroke="' + INK + '" stroke-width="1.4"/>';
  // a sign on a little stand: «مفتوح»
  out += G('translate(560 290)', '<path d="M-6 60 L0 20 L6 60" stroke="' + INK + '" stroke-width="2" fill="#b9a06a"/>' + rectS(-80, -14, 160, 40, "#2a2016", 1.6) + '<text x="0" y="13" text-anchor="middle" style="font:800 18px Noto Sans Arabic;fill:#ffe2a6">مفتوح ٢٤ ساعة</text>');
  return out; }

// ── a Turkish coffee cup on its saucer (traced from the photos): porcelain with a blue patterned band, the crema with
//    bubbles, the handle; o.empty: grounds and a dried ring ──
function coffeeCup(x, y, s, o) { o = o || {}; var t = now(), out = "", i;
  out += '<ellipse cx="0" cy="62" rx="118" ry="20" fill="#000" opacity=".22" filter="url(#paB5)"/>';
  out += '<ellipse cx="0" cy="52" rx="112" ry="24" fill="url(#paPorc)" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="48" rx="80" ry="14" fill="#e3e7ea" stroke="#b9c1c7" stroke-width="1.2"/>';
  for (i = 0; i < 24; i++) { var a = i / 24 * 6.28; out += '<circle cx="' + f(Math.cos(a) * 96) + '" cy="' + f(52 + Math.sin(a) * 19) + '" r="2.2" fill="#3c5aa0" opacity=".8"/>'; }
  var CUP = [[-56, -60], [56, -60], [52, 10], [40, 40], [-40, 40], [-52, 10]];
  out += '<path d="M54 -40 C104 -46 104 14 46 12" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M54 -40 C98 -44 98 10 46 12" stroke="#f4f5f6" stroke-width="6.5" fill="none" stroke-linecap="round"/>';
  out += shape(CUP, "url(#paPorc)", 0) + vol(CUP, 'pas');
  var band = '<rect x="-60" y="-36" width="120" height="36" fill="#f6f7f8"/>'; for (i = 0; i < 6; i++) { var bx = -50 + i * 20; band += '<path d="M' + bx + ' -18 q10 -16 20 0 q-10 16 -20 0" fill="#3c5aa0" stroke="#24386a" stroke-width=".8"/><circle cx="' + (bx + 10) + '" cy="-18" r="3" fill="#c83a3a"/>'; }
  band += line([[-60, -36], [60, -36]], "#24386a", 2) + line([[-60, 0], [60, 0]], "#24386a", 2);
  out += clipTo(CUP, band) + '<path d="' + CR(CUP, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + line([[-44, -50], [-40, 20]], "#fff", 4, ' opacity=".7"');
  out += '<ellipse cx="0" cy="-60" rx="56" ry="12" fill="#f8f9fa" stroke="' + INK + '" stroke-width="2"/>';
  if (o.empty) out += '<ellipse cx="0" cy="-58" rx="48" ry="9" fill="#5a3518"/><ellipse cx="0" cy="-60" rx="49" ry="9.6" fill="none" stroke="#8a5a2e" stroke-width="2"/>';
  else { out += '<ellipse cx="0" cy="-58" rx="49" ry="9.5" fill="url(#paCoffee)"/>'; for (i = 0; i < 18; i++) out += '<circle cx="' + f((rnd(i) - .5) * 80) + '" cy="' + f(-58 + (rnd(i * 3) - .5) * 12) + '" r="' + f(1 + rnd(i * 5) * 2) + '" fill="#e7c39a" opacity=".8"/>';
    for (i = 0; i < 2; i++) { var k = (t * .3 + i * .5) % 1; out += '<path d="M' + (-14 + i * 24) + ' ' + f(-74 - k * 60) + ' q-10 -16 0 -32 q10 -16 0 -32" stroke="#fff" stroke-width="5" fill="none" opacity="' + f(.6 * (1 - k)) + '" filter="url(#paB2)"/>'; } }
  return place(x, y, s, out); }

// ── an analogue wall clock with a filled arc for the time spent (o.min minutes from 12) ──
function clockArc(x, y, s, min, col) { var t = now(), out = "", i, a = min / 60 * 6.283;
  out += '<circle cx="4" cy="6" r="78" fill="#000" opacity=".2" filter="url(#paB5)"/><circle cx="0" cy="0" r="78" fill="url(#paSteelX)" stroke="' + INK + '" stroke-width="2.2"/><circle cx="0" cy="0" r="66" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>';
  var turns = Math.floor(min / 60), rem = min % 60; for (var q = 0; q < turns; q++) out += '<circle cx="0" cy="0" r="' + (56 - q * 8) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="7" opacity=".5"/>';
  if (rem > 0) { var aa = rem / 60 * 6.283, r = 56 - turns * 8; out += '<path d="M0 0 L0 ' + (-r) + ' A' + r + ' ' + r + ' 0 ' + (aa > Math.PI ? 1 : 0) + ' 1 ' + f(Math.sin(aa) * r) + ' ' + f(-Math.cos(aa) * r) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>'; }
  for (i = 0; i < 60; i++) { var b = i / 60 * 6.283, r1 = i % 5 ? 61 : 56; out += '<path d="M' + f(Math.sin(b) * r1) + ' ' + f(-Math.cos(b) * r1) + ' L' + f(Math.sin(b) * 65) + ' ' + f(-Math.cos(b) * 65) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? .8 : 2) + '"/>'; }
  out += line([[0, 0], [Math.sin(a / 12 + 1) * 34, -Math.cos(a / 12 + 1) * 34]], INK, 4) + line([[0, 0], [Math.sin(a) * 52, -Math.cos(a) * 52]], INK, 2.6) + '<circle r="4" fill="' + ORANGE + '" stroke="' + INK + '"/><path d="M-60 -30 A68 68 0 0 1 -20 -62" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>';
  return place(x, y, s, out); }

Z.koshary = koshary; Z.phoneFeed = phoneFeed; Z.chafing = chafing; Z.buffet = buffet; Z.plateStack = plateStack; Z.coffeeCup = coffeeCup; Z.clockArc = clockArc;
})();
