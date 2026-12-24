# «الرصاصة اللي بتفضل جواك» (gunshot wound) — sources

The topic video the user sent (a 30 s pixel-art animation, no narration: a bullet into the thigh, the clot, the healing, the
scar) was watched for the subject only; no drawing copied.

## Facts in the script
- Retained bullets in the limbs are usually left; removal can do more harm (infection, nerve and vessel injury, bleeding).
  Reasons to take one out: inside a joint, pressing on a nerve, inside a vessel, later infection, pain or lead poisoning.
  Baum 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC9462949 · Riehl 2013: https://pmc.ncbi.nlm.nih.gov/articles/PMC3825878
  · Dienstknecht 2012: https://link.springer.com/doi/10.1007/s00068-011-0170-x
- Scar tissue closes the bullet off in muscle; lead dissolves in joint fluid: https://pmc.ncbi.nlm.nih.gov/articles/PMC5353372
- Permanent cavity (crushed track) and temporary cavity (tissue pushed aside, muscle rebounds). With a slow handgun bullet the
  two are about the same size, so the drawing keeps the stretch small: PMC9462949 and
  https://webpath.med.utah.edu/TUTORIAL/GUNS/GUNBLST.html
- A bullet is not sterile; it carries skin germs and clothing fibres in (Wolf's experiment): PMC9462949 and
  https://cdn.mdedge.com/files/s3fs-public/Document/September-2017/043010014_01.pdf
- Simple limb wounds are irrigated and left open: https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/musculoskeletal/gunshot-injuries-to-extremities/
- Death from bleeding in as little as five minutes; press with both hands on a clean cloth until help comes (American College
  of Surgeons, Stop the Bleed, read through search results only):
  https://www.facs.org/media-center/press-releases/2025/may-is-national-stop-the-bleed-month-learn-how-to-save-a-life-with-three-simple-actions/
- Ambulance in Egypt: 123 (gov.uk travel advice, Masrawy).
- Healing phases; a scar reaches about 80 % of the skin's strength and never 100 %: https://www.ncbi.nlm.nih.gov/books/NBK470443/ ;
  70–80 % after 3 months: https://www.amboss.com/us/knowledge/Wound_healing
- Bullets shot into the air fall at more than 200 ft/s (about 220 km/h), enough to go through the skull (CDC, MMWR 2004):
  https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5350a2.htm

## Pictures the drawings were made from (looked at and traced, never shown)
- Knee, front cut (bones, cartilage, menisci, cruciate and side ligaments) and the white band on the outer thigh: licensed stock
  previews (Magnific / Freepik library). Thigh muscles and the femoral artery: Gray's Anatomy (1918) plates 430 and 550, public domain.
- Pistol bullet, bruises, a swollen thigh, a street wedding with khayamiya hangings, an ambulance van from the side, X-ray films
  of the leg: licensed stock previews (same library).

## Movement (measured from real footage with videos/_templates/people/mocap, never shown)
- `legHit`: Magnific footage 1681746, seconds 5.0–8.6. `holdThigh`: Magnific footage 4581372, seconds 6.2–12.2.

## Kept true in the drawings
- The bullet enters above the knee, cuts the white band and the muscle's fibres and stops in the muscle beside the thigh bone; the
  knee's ligaments stay whole (a bullet in the joint would have to come out, line 15 of the script).
- The stretch round a pistol bullet is small. No weapon and no shooter is shown.

## Sound (effects only, no music)
- Pain sounds, the user's own picks from Pixabay (Pixabay Content License), trimmed for the ankle episode and used again here:
  `sfx/px-pain-cry.mp3` from «Man Pain Scream» (Universfield, 567203), `sfx/px-pain-groan.mp3` from «Man Pain Scream 02»
  (Universfield, 567205), `sfx/px-pain-grunt.mp3` from «Male Hurt Sound» (freesound_community, 95206).
- Page flips, paper, pencil, ding and clock ticking: the kit in `videos/_templates/sketch/sfx/` (credits in its `SOURCES.md`).
- Everything else (the hit, fibres snapping, heartbeat, drips, whooshes) is synthesized by `videos/audio/sfx.py`.
