var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#4f8a7a", BROWN: "#7a5233", GAS: "#6d6a64" };
function BA(key) { return Z.brainAt(320, 400, .42, key); }
panel("لو قلت لنفسك «دي آخر مرة»…", Z.bedroom({ night: 0, pose: "put" }));
panel("وبعد يومين… ماسك الموبايل بالليل تاني", Z.bedroom({ night: 1 }));
panel("وإنت أصلاً مش مبسوط", Z.faceGlow());
panel("طب إيه اللي بيحصل في مخك؟", Z.brainLens());
panel("الدوبامين في مركز المكافأة", Z.brainSag(320, 380, .42, { path: 1, glow: 1, flow: 1 }) +
  (function () { var n = Z.brainAt(320, 380, .42, "NAC"), v = Z.brainAt(320, 380, .42, "VTA"); return lab(n[0], n[1], 150, 690, "مركز المكافأة", "#bd552f") + lab(v[0], v[1], 470, 700, "الدوبامين", "#bd552f"); })() +
  iconBox(420, 20, 200, 180, Z.koshary(100, 100, .6)) + Z.halo(520, 230, "لما تاكل وإنت جعان", 20, "#2a2016"));
panel("كل ضغطة بتجيبلك حاجة جديدة", Z.phoneFeed(300, 380, 1.05));
panel("زي بوفيه مفتوح… ماحدش بيقولك كفاية", Z.buffet() + chip(320, 740, "ماحدش بيقولك كفاية", "#c3203a"));
panel("المستقبلات… عادي", Z.synapse(320, 400, .95, { flood: .2 }) + chip(320, 740, "المستقبلات", "#5e653a"));
panel("بيقلّل المستقبلات عشان يحمي نفسه", Z.synapse(320, 400, .95, { flood: 1, rec: 4, lost: 3 }) + chip(320, 740, "مستقبلات أقل", "#c3203a"));
panel("وقت أطول وحاجة أقوى… لنفس الإحساس", Z.timeStronger());
panel("الفنجان مابقاش بيصحّيه", Z.coffeeMan());
panel("ولو عايز تعمل فيديوهات زي دي…", LINKHOOK.frame(Z.brainSag(320, 400, .42, { path: 1, glow: 1 }), 2.6, { phase: "in" }));
panel("نرجع للمخ… طب الضرر فين؟", Z.brainSag(320, 400, .42, { dull: 1 }) + chip(320, 740, "الضرر فين؟", "#2a2016"));
panel("المذاكرة والشغل والناس… باهتة", Z.dullLife());
panel("الزرار اللي بتدوس عليه مع أي زهق", Z.redButton());
panel("الندم يضايقك… فترجع تاني", Z.guiltLoop());
panel("مشاكل في العلاقة الحقيقية", Z.ringsScreen());
panel("بتعمي؟ بتوقّع الشعر؟ عقم؟… لأ", Z.myths());
panel("اعرف بتيجيلك إمتى", Z.triggers());
panel("الموبايل برة الأوضة… وفلتر", Z.doorFilter());
panel("قوم: دش، مشي، تمرين، مكالمة", Z.moveOut());
panel("الرغبة زي الموجة", Z.waveUrge());
panel("ولو وقعت… ابدأ تاني على طول", Z.streak());
panel("كلّم دكتور نفسي", Z.doctor());
panel("الدوبامين مادة «عايز» مش «مبسوط»", Z.wantLike());
