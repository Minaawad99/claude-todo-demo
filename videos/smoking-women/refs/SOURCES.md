# «السيجارة» — sources

## Reference pictures (Magnific / Freepik stock previews, traced; originals in img/, gitignored)
- woman-light / woman-smoke / woman-close: woman lighting a cigarette (hook pose, hair, lighter hold)
- heart, heart2: human heart anatomy illustration (traced outline, aorta, coronaries)
- brain, brain2: human brain side view (outline, cerebellum, stem)
- lungs, lungs2: human lungs with bronchi (traced lobes)
- repro, repro2: female reproductive system (uterus, tubes, ovaries)
- bone, bone2: femur head, healthy vs osteoporosis
- artery, clot, blood: artery cross-section, blood clot, red blood cells
- hookah, hookah2: shisha (traced base, stem, tray, bowl)
- pack, cig, cigs-out: cigarette pack, cigarette, stubbed cigarettes
- pills, pills2: contraceptive pill blister
- skin-aged, skin-young: skin layers, collagen

## Facts
- BMJ 2018 (Hackshaw et al.): 1 cigarette/day ≈ 31% (CHD, women) of the excess risk of 20/day.
- CO binds haemoglobin ~200–250× more strongly than O2.
- CDC: smoking raises lung cancer risk ~25× in women.
- American Cancer Society: smokers have about 2× the risk of cervical cancer.
- FDA combined oral contraceptive boxed warning: smoking + age over 35, serious cardiovascular events.
- Menopause 1–2 years earlier in smokers.
- WHO: a 1-hour shisha session can mean 100–200× the smoke of one cigarette.
- WHO: 12 h after quitting, blood CO back to normal; 1 year, heart disease risk about half.

## Redraw after the review (real anatomy)

- **Skin block** (`SW.skinBlock`): traced in the pixels of a realistic skin cross-section from Magnific stock (`img/skinR1.jpg`),
  checked against `img/skinR2.jpg`, `img/skinR3.jpg` and the young/old skin comparison `img/skinYO.jpg`: epidermis and horny
  layer, papillae with capillary loops, collagen bundles and elastin, both vascular plexuses, nerves, Meissner and Pacinian
  corpuscles, sweat gland, two follicles with sebaceous gland and arrector muscle, fat lobules.
- **Lips** (`SW.lipsClose`): shape from landmarks read off `img/mouthW.jpg`; the lip texture is that photo's own high-pass
  relief inside the lips (`SWT.lipTex`). The smoker's mouth uses the real skin relief round an older woman's mouth from
  `img/lipsOld.jpg` (`SWT.wrinkleTex`), checked against `img/lipsSenior.jpg`, `img/lipsMature.jpg`, `img/lipsYoung.jpg`.
- **Brain sulci** (`SWT.sulci`): the real groove pattern of the brain model photo `img/brain2.jpg`, extracted by a
  black-hat filter and traced as polygons.
