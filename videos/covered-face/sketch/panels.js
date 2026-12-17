// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function night(inner, red) { return Z.room() + inner + '<rect width="640" height="786" fill="url(#cfvig)"/>' + (red ? '<rect width="640" height="786" fill="url(#cfred)"/>' : ''); }
// 1 hook: a man asleep at 3 am with the duvet over his face and head
panel("خلي بالك… لو بتنام وإنت مغطي وشك وراسك", night(Z.bed(120, 640, 1.18, { cover: "all", breath: .6 }).svg, true));
// 2 the cut-away: his own breath trapped round his face
panel("مش من البرد… من نَفَسك إنت", night(Z.bed(70, 560, 2.5, { cover: "all", cut: 1, co2: .75, heat: .6 }).svg) + lab(340, 390, 440, 110, "ثاني أكسيد الكربون", C.ORANGE));
// 3 a baby in a cot with the blanket over its head
panel("وخصوصاً لو اللي نايم كده طفل صغير", '<rect width="640" height="786" fill="#2a3450"/>' + Z.cot(320, 400, 1.3, { blanket: "head" }).svg + '<rect width="640" height="786" fill="url(#cfvig)"/>');
// 4 room air vs breath: a hundred times the CO2
panel("فيه ثاني أكسيد كربون أكتر… بحوالي مية مرة", Z.jars(320, 380, 1.15) + chip(320, 60, "الكربون", C.INK) + Z.co2(420, 60, 1.2, 0));
// 5 the duvet traps it, you breathe it back
var B5 = Z.bed(70, 560, 2.5, { cover: "all", cut: 1, co2: .5 });
panel("البطانية بتحبسه… فترجع تتنفسه تاني", night(B5.svg + Z.arrow([[300, 470], [400, 420], [420, 360], [340, 340], [280, 430]], C.ORANGE, 6, 22)) + chip(470, 120, "نفس طالع", C.ORANGE) + chip(200, 120, "بيرجع تاني", C.RED));
// 6 the gauges
panel("الأكسجين بيقل، والكربون بيزيد، والجو بيسخن", Z.gauges(330, 420, 1.15, { k: .85 }));
// 7 the paper bag
panel("زي ما تنفخ في كيس… وترجع تتنفس منه", Z.bagMan(250, 900, 1.7, { k: .7 }).svg);
// 8 the brain's CO2 sensor
panel("المخ فيه حساس بيحس بالكربون", Z.brain(330, 420, 1.35) + lab(326, 478, 520, 640, "الحساس", C.ORANGE) + lab(230, 290, 110, 110, "المخ", C.OLIVE));
// 9 he turns and pushes the duvet off in his sleep
panel("فيخليك تتقلب أو تزق الغطا وإنت نايم", night(Z.bed(120, 640, 1.18, { cover: "push", face: { eyes: 0 } }).svg + Z.arrow([[420, 330], [340, 420], [270, 520]], "#9fd0ec", 6, 22) + Z.o2(440, 300, 1.3) + Z.o2(380, 360, 1.2) + Z.o2(470, 380, 1.1)));
// 10 link in bio
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#7f97a6" });
panel("دوس على اللينك اللي في البايو", '<g filter="url(#cfblur)" opacity=".8">' + night(Z.bed(120, 640, 1.18, { cover: "all" }).svg) + '</g><rect width="640" height="786" fill="#2a2016" opacity=".15"/>' +
  HH.back + Z.phone(320, 390, 1.15, { tap: .45 }) + HH.front + PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#7f97a6" }));
// 11 the baby can't push the blanket away, and its sensor is still immature
panel("الرضيع مش بيعرف يزق البطانية… وحساسه لسه مكملش", '<rect width="640" height="786" fill="#2a3450"/>' + Z.cot(250, 420, 1.2, { blanket: "head" }).svg +
  iconBox(420, 40, 200, 230, Z.brain(110, 120, .45, { alarm: .05 })) + chip(520, 300, "لسه مكملش", C.ORANGE));
// 12 the others at risk
panel("منوم، شرب، القلب والصدر، الشخير", iconBox(30, 40, 280, 330, Z.pills(130, 170, 1.4)) + iconBox(330, 40, 280, 330, Z.drink(120, 170, 1.4)) +
  iconBox(30, 400, 280, 330, Z.heartLungs(140, 170, 1.25)) + iconBox(330, 400, 280, 330, Z.snorer(130, 200, 1.0)));
// 13 the headache morning
panel("ممكن تصحى مصدع ومرهق", Z.headache(320, 560, 1.0) + '<rect x="440" y="40" width="160" height="70" rx="10" fill="#2a2a2e" stroke="#2a2016" stroke-width="2"/><text x="520" y="90" text-anchor="middle" font-family="Noto Sans" font-weight="700" font-size="40" fill="#ff7a5c">7:00</text>');
// 14 the fix: face out, socks and a light beanie
panel("سيب مناخيرك وبقك برة… والبس شراب وطاقية", night(Z.bed(120, 640, 1.18, { cover: "chest", hat: true, face: { eyes: 0 } }).svg) + iconBox(420, 360, 190, 170, Z.socks(95, 90, .75)) + chip(515, 560, "شراب", C.OLIVE) + chip(150, 330, "طاقية خفيفة", C.OLIVE));
// 15 the safe cot
var K15 = Z.cot(300, 410, 1.2, { blanket: "chest" });
panel("على ضهره، رجليه في آخر السرير، الغطا لحد صدره", '<rect width="640" height="786" fill="#e6dcc6"/>' + K15.svg + lab(300, 240, 520, 90, "على ضهره", C.GREEN) + lab(K15.joints.feet[1][0], K15.joints.feet[1][1], 540, 720, "رجليه في الآخر", C.GREEN) +
  lab(150, K15.joints.chest[1] + 10, 120, 600, "لحد صدره", C.GREEN) + lab(300, 160, 110, 60, "من غير مخدات", C.GREEN));
// 16 the myth: wrapped up too warm
panel("لأ، السخونية أخطر عليه من البرد", '<rect width="640" height="786" fill="#e6dcc6"/>' + Z.cot(320, 420, 1.2, { wrap: true, baby: { hat: true, flush: 1, sweat: true } }).svg + chip(320, 60, "متلفف زيادة", C.RED));
// 17 the odd fact: about 1 in 4
var odd = ""; for (var q = 0; q < 4; q++) odd += Z.cot(84 + q * 157, 300, .44, { blanket: q === 2 ? "head" : "chest" }).svg + (q === 2 ? '<rect x="' + (84 + q * 157 - 78) + '" y="190" width="156" height="220" rx="10" fill="none" stroke="#b8382b" stroke-width="6"/>' : '');
panel("حوالي واحد من كل أربعة… راسه متغطية", '<rect width="640" height="786" fill="#e6dcc6"/>' + odd + '<text x="320" y="590" text-anchor="middle" font-family="Noto Sans Arabic" font-weight="900" font-size="120" fill="#b8382b">١ من ٤</text>' + chip(320, 680, "دراسات على أطفال ماتوا وهم نايمين", C.INK));
