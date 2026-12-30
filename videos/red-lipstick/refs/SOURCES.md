# Sources for «الروج الأحمر» (red-lipstick)

Idea: instagram.com/reel/Dhg542IMImd (carmine in red lipstick; only its caption was read, the video host is blocked here).
Hook shape: «ليفة الاستحمام» (`videos/loofah/`, branch claude/inspiring-newton-56hq17).

| Script line | Fact | Source |
|---|---|---|
| 14 | Fake "Lady Danger" lipstick, Plymouth (UK) 2017: lead 3702 mg/kg, limit 10 (370 times) | tradingstandards.uk, "Suspended sentence for fake lipstick seller"; ibtimes.co.uk 1642064 (read as search extracts, the pages are blocked here) |
| 2, 6-9 | Cochineal on Opuntia, waxy white cover, carminic acid; dried, ground, boiled, alum | en.wikipedia.org Cochineal, Carmine |
| 3, 10, 12 | Allergy, including anaphylaxis; must be named on US labels (carmine, CI 75470, E120) | FDA final rule 2009, Federal Register E8-31253; pubmed 9404569 |
| 15 | Lead is an impurity of colour ingredients | FDA, "Limiting Lead in Lipstick" and its supporting document (media 99741): lead comes in as an impurity of mineral ingredients and colour additives |
| 2, 16 | Lipstick is partly swallowed (24 mg a day is applied on average; the study assumes all is swallowed) | Liu 2013, PMC3672908 |
| 16-17 | Stored in bone; kidney, brain; released in pregnancy and reaches the fetus | WHO, "Lead poisoning and health" |
| 18 | The gold test is a hoax: metals leave a dark streak on plain paper too | snopes.com/toxins/lipstick.asp |
| 20 | 400 lipsticks on the US market: highest 7.19 ppm, recommended limit 10 | FDA; pubmed 23193690 |
| 9, 22 | About 70,000 insects for one pound (0.45 kg) of dye; used in yogurt, candy, juices | Wikipedia Cochineal, Carmine |

On screen only: CI 75470 and E120 next to «كارمين». The dye is extracted and strained: never draw whole insects inside the lipstick.

## Drawings

Photos are only measured, never shown or committed (`img/` is ignored by git).

| Drawing | File in `img/` | Photo |
|---|---|---|
| الروج والعلبة الدهبي | tube1–5 | Freepik 3533828, 4209779, 436228342, 423985638 (traced), 21768119 |
| الشفايف والإيد ماسكة الروج | lip1–6 | Freepik 5699267, 17017031, 431828179, 28497814 (hand and tube traced), 17017001, 5535579 |
| الحشرة ومستعمرتها | coch0, coch5, w_close | Wikimedia Commons: Dactylopius_coccus_(Barlovento)_04_ies.jpg (38 insects placed as in the photo), Cochineal_drawing.jpg, Cochineal_(6505719409).jpg |
| التين الشوكي | cac1–2, w_opuntia, w_pads | Freepik 1631764, 2579837; Wikimedia Commons: Cochineal_on_opuntia.jpg, Cochineal_infected_pads.jpg |
| الحشرات الناشفة وحلة الصبغة | w_shop20, 22, 25 | Wikimedia Commons: GutierrezWorkshopTeotitlan020.jpg, 022, 025 |
| الهون | mort1–2 | Freepik 12729436, 436616038 (traced) |
| الكلى | kid1–2 | Freepik 422703358 (traced), 410077027 |
| العضم | bone1–2 | Freepik 430826769 (traced), 430208669 |
| المخ |  | traced for «البنات والسجاير», reused |
| الجنين والرحم |  | `videos/birth-sample/sketch/draw.js` (its own sources there), reused |
| الزبادي والحلويات | yog1–2, jel1–2 | Freepik 5811390, 8223609, 1526361, 136731734 |
| فرشة الروج | stall1–2 | Freepik 18748983, 9680038 |

Redrawn from the six photos the user sent on 30 December 2026 (`sketch/real.js`, outlines in `sketch/real-data.js`). Their licences are not confirmed: they are only measured, never shown in the video and never committed.

| Panel | File in `img/` | What was measured |
|---|---|---|
| 9 الحشرة مفعوصة في الكف | u09-crushed | hand outline, the stain and where it is thick, place and size of 14 insects |
| 13 كوم البودرة | u13-powder | outline of the heap, its lumps, the bright broken face |
| 4 ضهر العلبة | u04-label | shape and angle of the carton, density of the print (colours and wording are our own) |
| 15 الشفة الوارمة | u15-lips | outline of both lips and the gap, put on our woman's face |
| 19 الزلطة في الرز | u19-rice | outline of the stone, place, size and angle of 49 grains |
| 24 الدبلة على الروج | u24-ring | both hands, the three swatches, the ring |

The woman seen close (panels 1, 2, 3, 15, 25; `sketch/woman.js`, `sketch/woman-data.js`) is the **mean of eleven real faces**, nobody in particular: 478 face points and the light on the skin were measured on Freepik photos 24916465, 25747073, 23676265, 1190620, 1289064, 10860061, 21078025, 1025993, 25745581, 6562951 and 13086042, averaged and made symmetrical, then drawn as outlines and tone regions. The hair falls as in 1190620 and 1025993. No photo is shown or committed.

## Movements

| Movement | Real video | Use |
|---|---|---|
| حركة الروج على الشفايف والإيد | Freepik video 1733650, 2.2–11.4 s | measured point by point (`sketch/moves.js`) |
| الخضّة والإيد على الصدر | `shockChest` in the shared kit | see `videos/_templates/people/README.md` |
| الإيد بالأكل للبق | `eatSofa` in the shared kit | see `videos/_templates/people/README.md` |
| الطحن في الهون | Freepik video 544863, 1.8–5.8 s | the pestle's path, tracked frame by frame (`REAL.grind`) |
| تقليب الحلة | Freepik video 1561723, 1–7.9 s | the spoon's path and lean tracked at two heights; how deep its foot sits read by eye (`REAL.stir`) |
| حك الدبلة على الروج | Freepik video 3482651, 3.6–5.3 s | a hand rubbing a lipstick on the back of the other hand (`REAL.rub`); the gold ring itself was not filmed |

The bite in panel 20 plays `eatSofa`, with the wrist carried on the last few centimetres so the strawberry meets the lips. The crush (9) and the swelling (15) are not from films: no clip of either was found.

## Sounds
Kit clips: `videos/_templates/sketch/sfx/SOURCES.md`. From «لو حد شرق قدامك»: px-swallow (Swallow then Breath, 437698), px-pour (Water Pouring Into Glass, greatnessdon 630898), px-heartbeat (Heartbeat Sound, Dragon Studio 372448), all Pixabay. The rest is synthesized by `videos/audio/sfx.py`. No music.
