// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var P = EJ.SGPT, O = C.ORANGE, B = C.BLUE, G = C.OLIVE;
function S(x, y, s, o) { return { svg: Z.sagittal(x, y, s, o), at: function (n) { return [x + P[n][0] * s, y + P[n][1] * s]; } }; }
function SL(sg, n, lx, ly, t, col) { var p = sg.at(n); return lab(p[0], p[1], lx, ly, t, col); }
function lens(cx, cy, r, inner, id) { return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="4"/><g clip-path="url(#' + id + ')"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#eee5d0"/>' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3"/>'; }

// 1 hook: the whole system in median section, every part named, a stopwatch running
var s1 = S(330, 400, .74, { sperm: .6, nerve: 1 });
panel("القذف عندك… بيخلص في كام ثانية", s1.svg + Z.stopwatch(548, 610, .62, { k: .42, label: "٣ ث" }) +
  SL(s1, "bladder", 300, 70, "المثانة", B) + SL(s1, "prostate", 470, 250, "البروستاتا", O) + SL(s1, "sv", 560, 150, "الحويصلة المنوية", G) +
  SL(s1, "vas", 110, 170, "القناة الناقلة", G) + SL(s1, "testis", 130, 760, "الخصية", B) + SL(s1, "epi", 330, 760, "البربخ", G) +
  SL(s1, "ur", 120, 470, "مجرى البول", B) + SL(s1, "pubis", 90, 300, "عضمة العانة", "#6d6a64") + SL(s1, "rectum", 560, 330, "المستقيم", "#6d6a64") +
  SL(s1, "bulbo", 470, 500, "عضلة الدفع", O) + SL(s1, "nerve", 470, 40, "العصب", O));
// 2 "know why?": the man in profile, a lens on his pelvis showing the cut
var man = PERSON.side({ x: 250, y: 470, s: 1.45, dir: -1, outfit: "casual", face: { brows: "raised", mouth: "neutral" }, head: { tilt: -4 } });
panel("عارف ليه؟", (man.svg || man) + '<path d="M262 486 L420 470" stroke="#2a2016" stroke-width="2.5"/>' + lens(470, 470, 150, Z.sagittal(470, 470, .34, { nerve: 1 }), "ln2") +
  '<text x="520" y="170" text-anchor="middle" style="font:900 150px \'Noto Serif\';fill:#bd552f">؟</text>');
// 3 two stages, one is not yours
panel("مرحلتين… وواحدة مش في إيدك", lens(180, 250, 150, Z.glandsBack(180, 250, .42, { sv: 1, pr: 1 }), "ln3a") + chip(180, 440, "١  الإطلاق", B) +
  lens(460, 560, 150, Z.perineum(460, 560, .45, { squeeze: 1 }), "ln3b") + chip(460, 745, "٢  الدفع", O) +
  '<g transform="translate(470 160)"><rect x="-120" y="-40" width="240" height="80" rx="12" fill="#2a2016"/><text x="0" y="14" text-anchor="middle" style="font:900 34px \'Noto Sans Arabic\';fill:#fbf8f1">مش في إيدك</text></g>');
// 4 the signal from the lower back
panel("أعصاب في أسفل ضهرك", Z.spine(250, 400, .95, { signal: 1 }) + lab(330, 170, 500, 90, "النخاع الشوكي", B) + lab(410, 210, 520, 300, "الإشارة", O) + chip(150, 60, "T12 – L2", "#6d6a64"));
// 5 sperm stored behind the testis, up the long tube
panel("متخزنة ورا الخصية… أنبوبتين طوال", Z.testisCut(250, 450, 1.05, { flow: 1 }) + lab(220, 400, 110, 140, "الخصية", B) + lab(470, 520, 560, 640, "البربخ", G) + lab(560, 260, 520, 90, "القناة الناقلة", O) +
  lens(150, 690, 80, Z.sperm(150, 690, 1.6, 0, 3), "ln5") + '<path d="M610 120 V420" stroke="#bd552f" stroke-width="3"/><path d="M600 120 H620 M600 420 H620" stroke="#bd552f" stroke-width="3"/>' + chip(560, 460, "٣٠ سم", O));
// 6 seminal vesicles: two thirds, sugar = fuel
panel("الحويصلات المنوية… تلتين الكمية", Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + lab(430, 400, 545, 520, "الحويصلة", G) + lab(210, 400, 100, 520, "الحويصلة", G) + lab(320, 220, 320, 90, "المثانة", B) + chip(530, 120, "⅔ سكر", O));
// 7 prostate adds the rest
panel("والبروستاتا بتضيف معظم الباقي", Z.glandsBack(320, 330, 1.0, { pr: 1 }) + lab(370, 560, 520, 680, "البروستاتا", O));
// 8 bladder neck clamps shut
panel("عضلة عند رقبة المثانة بتتقفل", Z.neckCut(320, 380, .95, { close: 1 }) + lab(380, 474, 540, 560, "عضلة رقبة المثانة", O) + lab(320, 200, 320, 70, "المثانة", B) + lab(450, 620, 520, 740, "البروستاتا", G));
// 9 point of no return
var s9 = S(250, 250, 1.5, { pool: 1, neck: 1, sv: .4, pr: .4 });
panel("عدّيت نقطة اللاعودة", s9.svg + '<g transform="translate(470 650)"><rect x="-150" y="-40" width="300" height="80" rx="12" fill="#bd552f"/><text x="0" y="13" text-anchor="middle" style="font:900 32px \'Noto Sans Arabic\';fill:#fbf8f1">نقطة اللاعودة</text></g>' + lab(s9.at("prostate")[0] - 8, s9.at("prostate")[1] + 30, 470, 560, "السايل اتجمع هنا", "#6d6a64"));
// 10 link in bio
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.sagittal(250, 250, 1.5, { pool: 1, neck: 1 }), 2.0, { phase: "in" }));
// 11 expulsion: perineum muscles pulsing
panel("عضلات في قاعدة العضو بتنقبض", Z.perineum(320, 390, .95, { squeeze: 1 }) + lab(320, 300, 520, 150, "العضلة البصلية", O) + lab(180, 300, 100, 140, "العضلة الوركية", G) + lab(320, 590, 500, 700, "فتحة الشرج", "#6d6a64") + chip(140, 720, "دفعة كل ٠.٨ ث", O));
// 12 the push in the cut
var s12 = S(330, 380, .74, { push: 1, neck: 1 });
panel("دفعة كل تمانية من عشرة من الثانية", s12.svg + SL(s12, "bulbo", 470, 600, "عضلة الدفع", O) + SL(s12, "ur", 130, 470, "مجرى البول", B));
// 13 toothpaste
panel("زي ما بتعصر أنبوبة معجون سنان", Z.toothpaste(270, 430, .85, { sq: .8, open: 1, ribbon: .8 }) + PERSON.handTap([270, 395], 1.57, 1.0, { sleeve: "#c9a77c" }));
// 14 myth: what's in it
panel("أقل من ٥٪… والباقي من الغدد", Z.cylinder(220, 420, 1.0, { k: 1 }) + chip(470, 340, "٦٥٪ الحويصلات", G) + chip(470, 520, "٣٠٪ البروستاتا", O) + chip(470, 610, "أقل من ٥٪ حيوانات منوية", B));
// 15 reflex in the spinal cord
panel("رد فعل بيديره النخاع الشوكي لوحده", Z.cordCut(300, 400, .82, { arc: 1 }) + chip(320, 120, "رد فعل… مش قرار", O) + lab(270, 340, 120, 600, "النخاع الشوكي", B));
// 16 pelvic floor training
panel("تمارين قاع الحوض… أكتر من ٨٠٪", Z.pelvicFloor(320, 360, 1.0, { lift: 1 }) + chip(320, 650, "٨٢٪ اتحسنوا في ١٢ أسبوع", G) + lab(320, 260, 320, 90, "عضلات قاع الحوض", O));
// 17 retrograde
panel("السايل بيرجع جوه المثانة", Z.neckCut(250, 330, .8, { retro: 1 }) + Z.pills(520, 560, .9) + Z.meter(520, 330, .8, 240) + chip(250, 720, "السكر وأدوية البروستاتا", O));
