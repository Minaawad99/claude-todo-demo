# «سواد الركبة» — sources

## Reference pictures the drawings were traced from (img/, not committed; Freepik/Magnific stock previews)
- Woman's legs, one crossed over the other, on tiptoe: «Perfect female legs, isolated on white background» → traced with
  `trace.py --bg` into `legs.json` (both legs, kneecap, shin, calf, ankle, heel, toes).
- Kneeling on a floor in shorts: «woman rubbing wooden floor» (and «Smiling woman kneeling on tiled floor near bucket») →
  the kneeling leg in `kneel()`.
- Natural loofah: «An overhead view of natural loofah; herbal soap and essential oil bottle against white background».
- Skin in section: «Anatomical structure of human skin layers with cross section and labelled parts» and «Scientific
  medical infographic of human skin layers» (horny, granular, spiny and basal layers, melanocytes, dermal papillae),
  plus standard histology (melanin caps over keratinocyte nuclei, about one melanocyte per ten basal cells).
- The topic video the user sent (an English «why are your knees darker» short) was watched for the subject only; no
  drawing or line copied.

## Drawings
`sketch/draw.js` (module `DK`), review page `sketch/review.html` + `sketch/panels.js`, sheet `review-drawings.png`.
People: the shared person kit (the woman at the desk, the woman with the dark neck, the woman doctor, the hand on the phone).

## Sound
Sound effects only, no music. Page flips, paper, pencil scribble and ding from the shared «اسكتش» kit
(`_templates/sketch/sfx/`, Pixabay clips, credits there); wipes for the loofah, thuds, drips, pops and ticks are synthesized by
`audio/sfx.py`. Cues in `cues.js`.
