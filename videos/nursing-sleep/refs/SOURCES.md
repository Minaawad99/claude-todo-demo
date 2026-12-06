# «ليه النونو بينام وهو بيرضع؟» — sources

## The topic
The user sent a Facebook reel on the same question (a presenter's talking-head video). We took only the question; the
script, the explanation and the drawings are our own.

## Facts (checked)
- **CCK after breastfeeding:** Uvnäs-Moberg, Marchini & Winberg (1993), *Arch Dis Child* 68:46–48: plasma CCK in 58
  four-day-old breastfed infants rises right after a feed, again at 30–60 min; the authors link it to post-feed
  sleepiness (from animal data: CCK sedation via the vagus nerve). https://oa.mg/work/10.1136/adc.68.1_spec_no.46
- **Melatonin in night milk:** Qin et al. (2019), *Sci Rep* 9:17932 (98 mothers, peak around 03:00);
  night/day ratio about 5 (median 7.3 vs 1.5 pg/mL, Cohen Engler et al. 2012, *Eur J Pediatr* 171:729). Hence «أقل بخمس
  مرات», not «مافيهوش». https://www.nature.com/articles/s41598-019-54530-2 · https://pubmed.ncbi.nlm.nih.gov/22205210/
- **Tryptophan rhythm in milk and infant sleep:** Cubero et al. (2005), *Neuro Endocrinol Lett* 26:657.
  https://pubmed.ncbi.nlm.nih.gov/16380706/
- **Sucking calms and reduces crying:** non-nutritive sucking reduces crying in newborns (Cochrane reviews on
  non-nutritive sucking for procedural pain); written as «بتهدّيه وبتقلّل عياطه», not as a heart-rate claim.
- **The mother gets sleepy:** oxytocin and prolactin released during a feed are calming (Uvnäs-Moberg's work on
  oxytocin; prolactin and sleep).

## Drawings
- Womb cut-open after «طب إزاي؟» v17 (videos/_reference/tabizzay/sheets/v17.jpg): red hatched wall, pale fluid, green
  placenta, striped cord, fetus head down at term.
- Head-and-body cut after v04 (brain cut in a profile head) with textbook infant anatomy: gullet, stomach on the left
  under the ribs, coiled small intestine, the vagus nerve from the gut to the brainstem.
- People: the shared person kit; the swaddled newborn `PERSON.baby` was added to the kit for this episode (a head a
  quarter of the body, eyes at mid-head, a striped hospital blanket).

## The mother nursing and the baby close-up (art/)
After the user's note that the person-kit mother and baby looked far from real, both are drawings made from a realistic
reference (Magnific image generation, sepia hand-drawn illustration, modest pose, the user's own account):
- `art/n-*.png`: one nursing drawing in five states (baby awake / asleep / crying, mother drowsy / yawning). Only the faces
  differ, so `shots.js` cross-fades them inside soft face masks; breathing, sway, the suck and blinks are animated on top.
- `art/b-*.png`: the baby close-up, awake / drowsy / asleep.
- `art/cutout.py` makes the white background transparent so the graph paper shows only around the figure.
The woman in bed (line 8) stays the shared person kit.

## The baby cut open (lines 14–15)
Rebuilt on real anatomy after the user asked for it: the front-view sepia baby (`art/c-awake.png`, `art/c-sleep.png`, the
sleeping face colour-matched and cross-faded in a face mask) with the digestive tract from a real anatomy vector —
Freepik «Gastrointestinal tract anatomy for education» (free licence, by brgfx), kept path by path in `art/gi-tract.js`:
liver, gallbladder, gullet, stomach, duodenum, pancreas, small and large intestine. The bowel loops each move on their own
phase, the stomach fills with milk inside its real outline, CCK appears on the duodenum and gut wall, the vagus nerve runs
from the gut beside the gullet to the brainstem, and the brain is Freepik «Human Brain Vector Illustration» (preview image,
`art/brain-side.png`) in a round inset.
