// Review sheet: the episode's drawings on the real paper, one panel per drawing (render with tools/frame.js-like shot).
var out = "", t = 1.3; window.__t = t;
function panel(i, cap, inner) {
  var x = 20 + (i % 3) * 660, y = 20 + Math.floor(i / 3) * 880, id = "c" + i;
  out += '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="640" height="786"/></clipPath><rect width="640" height="840" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
    '<g clip-path="url(#' + id + ')">' + paper() + inner + '</g><path d="M40 786 H600" stroke="#2a2016" stroke-width="1.5"/>' +
    '<text x="320" y="822" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">' + cap + '</text></g>';
}
function man(x, y, s, face, arms) {
  return PERSON.front({ x: x, y: y, s: s, outfit: "casual", breath: .5, face: face || {}, arms: arms, head: { tilt: 2 } }).svg;
}
function belly(cx, cy, sc, o) {   // the see-through window on his belly with the colon inside
  return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (150 * sc) + '" ry="' + (165 * sc) + '" fill="#cfe0e4" opacity=".88" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    G('translate(' + cx + ' ' + cy + ') scale(' + sc + ') translate(-265 -205)', CC.colon(o));
}
// 1 hook: the man and his colon, one polyp
panel(0, "سرطان القولون بيبدأ بزائدة صغيرة", man(320, 560, 1.45, { mouth: "smile" }) + belly(320, 498, .52, { polyp: { u: .78, r: 6 } }) + label(372, 500, 520, 330, "القولون", OLIVE, 1, 24));
// 2 the wall, a 1 mm polyp, the pencil tip beside it
panel(1, "بتبدأ مليمتر واحد", CC.wall(60, 360, 440, { polyp: .5 }) + label(300, 330, 420, 180, "بوليب", ORANGE, 1, 26) +
  iconBox(150, 150, 190, G('rotate(35) translate(-10 30)', solid([[-14, -120], [14, -120], [14, 10], [0, 44], [-14, 10]], "#e9b949", 2) + '<path d="M-14 10 L0 44 L14 10 Z" fill="#e8cfa4" stroke="#2a2016" stroke-width="2"/><path d="M-4 33 L0 44 L4 33 Z" fill="#2a2016"/><rect x="-14" y="-138" width="28" height="18" fill="#c0b49c" stroke="#2a2016" stroke-width="2"/>'), 1));
// 3 the polyp grown on a stalk, size of a blueberry
panel(2, "تكبر قد حباية التوت", CC.wall(60, 420, 440, { polyp: 3 }) + label(300, 300, 470, 150, "بوليب", ORANGE, 1, 26) + iconBox(130, 150, 170, CC.blueberry(0, 0, 44, 3), 1));
// 4 broccoli and the mustard seeds
var seeds = ""; for (var i = 0; i < 40; i++) seeds += CC.mustardSeed(430 + hash(i * 3) * 150, 620 + hash(i * 7) * 60, 6);
panel(3, "البروكلي وبذر المستردة", CC.broccoli(240, 640, 1.9) + seeds + label(500, 640, 520, 720, "بذر مستردة", "#a5822a", 1, 22));
// 5 fava beans and lentils, the fiber feeding bacteria
panel(4, "الفول والعدس", CC.bowl(180, 300, 240, CC.heap(180, 310, 190, 34, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.35, i); }, 2)) +
  CC.bowl(460, 300, 240, CC.heap(460, 310, 200, 90, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.3, i); }, 5)) +
  CC.wall(70, 620, 440, { bact: 1, fiber: 1, butyrate: 1 }) + label(150, 615, 90, 470, "بكتيريا", "#4f8a5a", 1, 22));
// 6 probiotic capsule
panel(5, "بروبيوتيك", CC.capsule(320, 330, 2.2, -12) + CC.wall(70, 650, 440, { bact: .8, polyp: 1.4 }));
// 7 Brazil nut and DNA
panel(6, "بندق برازيلي والسيلينيوم", CC.brazilNut(300, 230, 330, -10) + tag("Se", 520, 150, 1, 30, BLUE) + CC.dna(60, 540, 520, t, 1, 0) + label(373, 520, 470, 420, "غلطة", ORANGE, 1, 22));
// 8 frozen berries
panel(7, "التوت المجمّد", CC.bowl(320, 400, 400, CC.berries(320, 400, 360, true), "#9fb7c3", "#c9d6dc") + CC.wall(70, 700, 440, { bact: .7, inflame: .6 }));
// 9 processed meats
panel(8, "اللانشون والسجق والبسطرمة", CC.luncheon(170, 260, 110, 4) + CC.sausage(430, 420, 260, -8) + CC.pastrami(220, 600, 190) + tag("مسرطن 1", 470, 640, 1, 28, ORANGE));
// 10 edamame
panel(9, "الإدامامي", CC.edamame(250, 300, 260, -14) + CC.edamame(380, 420, 240, 10) + CC.edamame(260, 560, 250, -4));
// 11 the scope in the colon
panel(10, "منظار القولون", CC.lumen(330, 380, 420, t) + G('translate(330 400) scale(1.6) translate(-330 -400)', CC.polyp(380, 430, 3)) + CC.scopeTip(250, 520, 1.5, -20, .3));
// 12 bar chart 1950 / 1990
panel(11, "1950 و 1990", CC.bars(160, 600, [1, 2], [MUTE, ORANGE], ["1950", "1990"], 1, 2, 120));
document.getElementById("s").innerHTML = out;
autoShade(document.getElementById("s"));
