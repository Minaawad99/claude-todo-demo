# CPR («إنعاش القلب»): sources

Topic idea: a 36 s pixel-art video the user sent (heart cut-away, V-fib, compressions, blood to the brain, shock, restart). It has no
narration. Topic only: no drawing is copied.

| Script line | Fact | Source |
|---|---|---|
| 18, 19 | 5–6 cm deep, 100–120 a minute, full recoil | [Heartsaver summary, 2025 guidelines](https://www.vumc.org/resuscitation-program/sites/default/files/public_files/BLS/Heartsaver/Heartsaver-CPR-AED-Summary-High-Quality-CPR%20Components-2025-Guidelines.pdf), [UC Davis summary](https://health.ucdavis.edu/cppn/documents/classes/cpr/Summary-of-CPR.pdf), [Resuscitation Council UK 2025](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines) |
| 20 | the best compressions give 25–30 % of normal output | [JEMS](https://www.jems.com/patient-care/cardiac-resuscitation/cpr-hard44-fast-and-don-t-stop/) (trade press, an estimate) |
| 21 | rib fractures are common in real arrests (pooled 55 %); start anyway | [meta-analysis](https://link.springer.com/article/10.1007/s00068-023-02421-7), [ILCOR](https://costr.ilcor.org/document/unintentional-injury-by-laypersons-chest-compressions-to-patients-who-are-not-in-cardiac-arrest-fa-7670-tf-sr) |
| 23, 24 | a shock does not jump-start the heart, it stops all activity for a moment; not used on a flat line | [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK499899/) |
| 27 | Resusci Anne's face: death mask of an unknown woman, "reputedly" drowned in the Seine | [Wikipedia](https://en.wikipedia.org/wiki/Resusci_Anne), [Laerdal](https://laerdal.com/docid/6681880/The-Girl-from-the-River-Seine) |
| 8 | brain injury sets in at about 4–6 minutes (sources differ; some say over 5) | [ProTrainings / Healthline](https://www.healthline.com/health/agonal-breathing), same figure as `videos/choking/` |
| 16 | gasping is a reflex, not breathing: start compressions | [University of Arizona](https://heart.arizona.edu/node/527) |
| 25 | children and drowning need breaths too; compressions only if you can't give them | [AHA/AAP 2024](https://newsroom.heart.org/news/updated-guidance-reaffirms-cpr-with-breaths-essential-for-cardiac-arrest-following-drowning) |

## Drawings → the real pictures they were traced from

Looked at and measured only; none is shown or saved here. Numbers are Freepik / Magnific stock ids.

| Drawing (`sketch/`) | From |
|---|---|
| The heart cut open: outline, chambers, valves, chords, muscle fibres (`body.js`, `OUT RA RV LV LA AO`) | 430360128, 428380531 (illustrations of a cut heart) |
| The chest cut along the middle: breastbone, great vessels, windpipe, spine (`T(...)`) | drawn first from a stock illustration marked AI-generated, then **checked on a real midline chest CT**: [Fig 1, PLOS ONE 2023, chest compression depth](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0279056). The order and shapes matched; the heart, arch and diaphragm sat about 2.6 cm too high against the breastbone and were moved down (`SLIDE` in `body.js`, `Q.sh` in `draw.js`; the CT is taken on a held breath, so they were moved less than its full difference) |
| The head cut in half: brain, corpus callosum, cerebellum, stem, spine of the neck (`D(...)`) | 43869049 (illustration) |
| The lying man's face | a real older man lying down, footage 2295086 |
| The two locked hands and forearms (`things.js` `hands`) | a real rescuer, footage 2747125 (closest frame), plus a photo of locked hands on a manikin |
| Ribs, cartilage, breastbone (`ribs`) | 49549165 |
| One rib snapped, knitting, healed (`ribHeal`) | real human ribs, [Fig 15, PLOS ONE 2019](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0216483) |
| The mask of «L'Inconnue de la Seine» (`mask`) | a real photo of the mask, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:L%27inconnue_de_la_Seine_(masque_mortuaire).jpg) |
| The original Resusci Anne: face, sewn hairline, blond hair, tracksuit (`anne`) | a real one, [Helsinki University Museum](https://blogs.helsinki.fi/hum-object-of-the-month/?p=216) |
| A plain training head (`manikin`, not used in the episode) | 31012719 |
| The sponge in a hand (`sponge`, `spongeHand`) | 13737421 |
| The green defibrillator and its pads (`aed`, `pad`) | a real one in use beside a manikin |
| The Seine by the Pont Neuf at dusk: arches, piers, lamps (`seine.js`) | 425683259 (traced), checked with 31556346 and 31556309 |
| The stopwatch: chrome case, ring, two side buttons | 434586635, 959031 |
| The heart monitor | 16974844 |
| Glasses, slipper | 30212698, 21041534; 411866731, 1189803 |
| The room: sofa, lamp, tea glass, spilled tea (`scene.js`) | 3963068, 952056, 5138804, 14626716, 32120529 |

Drawn without a picture of its own yet: the slippers, glasses, spoon, rug pattern, stopwatch and heart monitor.

## Movements → the real videos

| Movement | From |
|---|---|
| Chest compressions, from the front (`cprFront`): 105 a minute, 0.57 s each; the curve of one push is the mean of 8 (`CP.press`) | Magnific footage 2776605 |
| Shaking his shoulders and calling him (`shakeHim`): hands on the shoulder and arm, rocking | Magnific footage 1440797 (from 1.4 s; the lying man was masked out before tracking) |
| Phone at the ear, lowered, the other hand taps the speaker (`callSpeaker`) | Magnific footage 887149 (12.6–16.6 s) |
| The same from the side (`cprSide`) | Magnific footage 2777652 |

The filmed depth is shallower than it should be, so the drawing goes down 5.5 cm, inside the 5–6 cm of the guidelines.
The breath and the defibrillator are shown from inside and close up (no acted person), so nothing else had to be measured.
