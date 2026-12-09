// «فرد الشعر» — the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function cross(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#bd552f" stroke-width="11" stroke-linecap="round"/>'; }
function inset(cx, cy, r, inner, id) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// 1 hook: after the keratin, smooth silky hair, the stylist's iron still on a lock
panel("…طلعتي من الكوافير شعرك ناعم زي الحرير", H.woman(320, 300, 4.3, { mood: "happy", iron: 1, ix: -7, iy: 9.5 }));
// 2 eyes watering, a smell that chokes: steam with formaldehyde from the hot iron
panel("عينك كانت بتدمع، وفيه ريحة بتخنق", H.woman(320, 300, 4.3, { mood: "teary", vapor: 1, vx: 4.5, iron: 1, ix: 7, iy: 10 }));
// 3 the smell isn't the keratin
panel("الريحة دي مش من الكيراتين", H.bottle(320, 470, 1.05, { vapor: 1, mol: 1 }) + chip(470, 150, "الريحة دي؟", "#6d6a64"));
// 4 hair made of keratin, a braided rope
panel("الكيراتين… زي حبل مجدول", Z.lashCut(290, 290, 1.1) + inset(330, 590, 140, Z.rope(330, 590, 1.0, 320), "i4") + Z.line([[400, 330], [420, 456]], "#2a2016", 1.6) +
  lab(150, 230, 160, 110, "القشرة", C.OLIVE) + lab(395, 240, 420, 120, "الكيراتين", C.ORANGE));
// 5 weak bonds and strong bridges
panel("روابط ضعيفة، وروابط قوية زي الكباري", H.chains(320, 400, 1.05) + lab(236, 437, 170, 610, "رابطة ضعيفة", C.BLUE) + lab(230, 363, 190, 190, "رابطة قوية", "#b08a12"));
// 6 the strong bonds decide curly or straight
panel("…بتقرر شعرك كيرلي ولا ناعم", H.lock(170, 90, 1, { curl: 1, len: 600, n: 46 }) + H.lock(470, 90, 1, { curl: 0, len: 600, n: 46, shine: .8 }) +
  chip(170, 740, "كيرلي", C.ORANGE) + chip(470, 740, "ناعم", C.BLUE));
// 7 the iron opens the weak bonds only: above the iron the lock is straight, below still curly
panel("المكواة بتفك الروابط الضعيفة بس", H.lock(250, 20, 1, { split: .5, top: 0, bottom: 1, len: 740, n: 50, shine: .8 }) + H.ironFace(260, 380, .55, { hot: 1, steam: 1 }) +
  inset(500, 640, 120, H.chains(500, 640, .55, { hOpen: .9 }), "i7") + chip(500, 492, "اتفكت", C.BLUE));
// 8 water and humidity: the lock curls back
panel("…لحد أول مية أو رطوبة", H.lock(220, 40, 1, { curl: .75, len: 640, n: 46, wet: 1 }) + inset(470, 560, 140, H.chains(470, 560, .62, { hOpen: .7, water: 1, wave: .5 }), "i8") + chip(470, 390, "رطوبة", C.BLUE));
// 9 formaldehyde
panel("الفورمالديهايد", H.formaldehyde(320, 420, 1.55) + chip(320, 120, "فورمالديهايد", C.ORANGE));
// 10 with the iron's heat it makes new bonds that hold the hair straight
panel("…بتعمل روابط جديدة تمسك الشعرة مفرودة", H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { xlink: 1, hOpen: .6 }) + lab(250, 470, 170, 660, "رابطة جديدة", C.ORANGE));
// 11 like starch keeps a collar standing
panel("زي النشا اللي بيخلي ياقة القميص واقفة", H.collar(290, 450, .92));
// 12 the heat turns it into vapour that burns the eyes and throat
panel("…بيحرق عينك وزورك", H.woman(320, 300, 4.3, { mood: "teary", vapor: 1, vx: 3 }) + lab(286, 300, 110, 150, "العين", C.ORANGE) + lab(320, 410, 530, 560, "الزور", C.ORANGE));
// 13 the link-in-bio hook
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#d79b8e" });
panel("دوسي على اللينك اللي في البايو", '<g filter="url(#lcblur)" opacity=".75">' + H.lock(320, 40, 1, { curl: 0, len: 700, shine: 1 }) + '</g><rect width="640" height="786" fill="#2a2016" opacity=".12"/>' +
  HH.back + Z.phone(320, 390, 1.15, { tap: .45 }) + HH.front + PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#d79b8e" }));
// 14 the chemical relaxer
panel("طب والفرد الكيميائي؟", H.jar(300, 450, 1.15));
// 15 it breaks the strong bonds themselves
panel("بيكسر الروابط القوية نفسها", H.chains(320, 400, 1.05, { ssBroken: 1 }) + lab(230, 363, 180, 190, "اتكسرت", C.ORANGE));
// 16 weaker and breaks easily, new growth curly from the root
panel("…والجديد بيطلع كيرلي من تحت", H.scalp(320, 520, 1, { newCurl: 1, weak: 1 }) + lab(290, 450, 120, 300, "جديد: كيرلي", "#4f8a7a") + lab(460, 210, 520, 120, "مفرود وضعيف", C.ORANGE));
// 17 the study: uterine cancer risk
panel("…خطر سرطان الرحم عندهم أكتر من الضعف", H.uterus(320, 250, .62, { risk: 1 }) + H.riskChart(320, 720, .9));
// 18 "formaldehyde-free" — no: heated, it releases it
panel("«من غير فورمالديهايد»… لأ", H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد", vapor: 1, mol: 1 }) + H.ironSide(380, 720, .3, { open: 6, hot: 1 }) + chip(470, 110, "لأ", C.ORANGE));
// 19 kidney injury cases
panel("…حالات أذى في الكلى", H.kidney(360, 400, 1.15, { hurt: 1 }) + lab(400, 300, 520, 140, "الكلى", C.ORANGE));
// 20 the ends of shoulder-length hair are about two years old
panel("…طرف شعرك عمره حوالي سنتين", H.hairAge(400, 250, 4.2));
