# «حقن منع الحمل» — sources

## Reference pictures the drawings were traced from (img/, not committed)
Freepik / Magnific stock previews (free licence), looked at and traced for shape only:
- Female reproductive system diagram (uterus, tubes, fimbriae, ovaries, cervix, vagina): «Scientific medical illustration of female reproductive system», «Female reproductive system and its main parts». Outline points: `trace/repro` read off the grid.
- Brain in sagittal section with hypothalamus and pituitary: «Brain hypothalamus and pituitary gland vector». Outline: `trace/brain.json`.
- Shot in the upper arm: «Close up shot of female doctor's hands makes vaccination… inject at upper arm», «Doctor with gloves administering vaccine to woman». Outline: `trace/arm.json`.
- Syringe and vial: «Blank white label on injection bottle glass vial with syringe», «Closeup shot of a syringe a vial on a white glossy surface». Outline: `trace/vial.json`.
- Skin / fat / muscle block: «Intramuscular Injection with explanation», «Subcutaneous Injection with explanation».
- Split AC: «Air conditioner mounted on a white wall». Glass with ice: «Glass with ice macro shot», «Close-up glass of water and ice».
- Mother and baby: «Smiling mother breastfeeding her baby daughter while being at home» (the mother is the shared person kit).
- Self-injection on the belly: «A lady is injecting insulin into her stomach»; the bubble injector follows the published description of the subcutaneous DMPA device (pre-filled bubble reservoir, short needle).
Wikimedia's image host is blocked from this environment, so Commons files were not used.

## Facts checked (WHO / product information)
- DMPA 150 mg IM every 3 months (12–13 weeks); progestin only; microcrystalline suspension (shake before use).
- Monthly combined injectable: estradiol valerate 5 mg + norethisterone enanthate 50 mg (or estradiol cypionate + MPA), every 30 days.
- DMPA: irregular bleeding at first, about half amenorrhoeic after one year; return of fertility about 10 months from the last shot on average.
- Combined injectables are not advised in the first 6 months of breastfeeding (estrogen); DMPA is.
- A subcutaneous 104 mg DMPA version can be self-injected in many countries.

## Drawings
`sketch/draw.js` (module `CS`), review page `sketch/review.html` + `sketch/panels.js`, sheet `review-drawings.jpg`.
- `pelvisSide()`: traced from a sagittal-view stock illustration of the female pelvis (Freepik preview, `img/sag2-…jpg`, kept out of git).
- `calendar()`: a wall calendar with spiral rings, drawn from ordinary wall-calendar photos.
- `armShot()` (v3): traced from a deltoid-injection photo (`img/arm-inject2.jpg`): a bare arm below a short sleeve, the needle
  entering the side of the shoulder; the lens view turns `muscleBlock()` so the skin faces the needle and shows the liquid
  leaving the bevel into the muscle.
