# «الرجل اللي بتتلوي» (ankle sprain) — sources

The topic video the user sent (a 25 s ankle-sprain animation) was watched for the subject only; no drawing or line copied.

## Facts in the script
- The anterior talofibular ligament (outer side, in front of the lateral malleolus) is the weakest and the most often
  injured: https://pmc.ncbi.nlm.nih.gov/articles/PMC7340720
- The inversion moment builds in about 50 ms, the peroneal muscles react in 60–90 ms (Fong 2009):
  https://pubmed.ncbi.nlm.nih.gov/19640309/
- Ottawa rules: X-ray when the person cannot take four steps, or the bone of the malleolus is tender. The full rule asks
  for four steps right after the injury and again in the emergency department:
  https://www.aafp.org/pubs/afp/issues/2004/1015/p1535.html
- Moving the toes does not rule out a break: https://www.upmc.com/healthbeat/orthopaedics/broken-ankle-faqs
- Even a complete tear usually heals without surgery: https://www.orthoinfo.org/diseases--conditions/sprained-ankle/
- Ligament healing takes at least 6 weeks to 3 months (Hubbard and Hicks-Little 2008):
  https://pmc.ncbi.nlm.nih.gov/articles/PMC2547872
- The peroneal reaction is slower after a sprain (meta-analysis):
  https://scholars.uky.edu/en/publications/peroneal-reaction-time-after-ankle-sprain-a-systematic-review-and/
- Mechanoreceptors in the ankle ligaments, and weaker proprioception after a sprain. That the torn receptors are the
  cause is debated, so the script says only that the sense weakens after the injury:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC164386
- Balance training lowers repeat sprains in people who had one: RR 0.64 (2015), https://pubmed.ncbi.nlm.nih.gov/24831756/
- The outer malleolus reaches lower than the inner one and blocks eversion: https://learnmuscles.com/?p=4476

## Pictures the drawings were traced from (looked at only, not in the repo)
- Outer side of the ankle, bones and ligaments: Gray's Anatomy plate 355 (public domain),
  https://commons.wikimedia.org/wiki/File:Gray355.png; plate 354 for the inner side.
- Magnific / Freepik stock: foot bones from the front (2352510), X-rays of an ankle from the front (43293961) and the side
  (68169842), canvas shoe from the front (6791941), a man on a kerb holding a swollen, bruised ankle (432931066), feet
  stepping off a painted kerb (430821209), ankle ligaments (429038049), brain model from the side (405493411), breaking
  ropes (18750598, 45046054), an old 16 kg kettlebell (36872288).
- The eye is our own drawing from `videos/lash-curler/`.

## Real movements (videos measured, never shown)
- Standing on one leg, front view: Magnific footage 7156145 («Young Man Stretching Knee to Chest in Studio») → `oneLeg` in
  `videos/_templates/people/mocap/clips.js`.
- The ankle rolling over: the joint-angle curves of a real sprain filmed in a televised tennis match (Fong et al. 2012, Am J
  Sports Med, case 2, figure 2, 50 frames a second), read off the figure point by point: 47° of inversion 0.08 s after the
  foot lands. https://www.klokeavskade.no/globalassets/publications/fong_2012_ajsm_kinematics-analysis-of-ankle-inversion-ligamentous-sprain-injuries-in-sports_5-cases-from-tennis.pdf
  The last two points are ours (the foot set down again; in the film it rolls a second time).
- The foot coming down on the kerb: Magnific footage 6585487 (a man going down concrete stairs, front view), the shoe and the
  shank tracked frame by frame with the camera's own movement taken out. Both sets are in `sketch/motion-data.js`.
- The man gripping his ankle on the kerb (`SC.hurt`): Magnific footage 6434375 («The Man Sits on a Bench, Gripping His Foot Near the
  Ankle With a Tense Expression»): the turn of the foot and the hands tracked by optical flow, the head and the shoulders by the
  pose tool, with the camera's drift taken out → `AKMOVE.HOLD`. The pose itself also follows the photo 432931066.
- The limp in «4 خطوات»: Magnific footage 4288128 («Serious male surgeon with a beard walking on a Green Screen»), legs, arms and trunk measured
  over six strides and averaged (`MOCAP` clip `walk`); the limp itself is timing on top of it (off the sore foot sooner, shorter steps).

## Sounds
- Pain sounds, sent by the user from Pixabay (Pixabay Content License), trimmed: `sfx/px-pain-cry.mp3` from «Man Pain Scream»
  (Universfield, 567203), the steady middle shortened; `sfx/px-pain-groan.mp3` from «Man Pain Scream 02» (Universfield, 567205), its
  falling end, lowered a little; `sfx/px-pain-grunt.mp3` from «Male Hurt Sound» (freesound_community, 95206). The fourth,
  «Ouchie» (freesound_community, 103395), was left out: it clips.
- Page flip, paper, pencil and ding: the shared kit `videos/_templates/sketch/sfx/`. Everything else (the landing, the scrape, the
  snapping fibres, the heartbeat…) is synthesized in `videos/audio/sfx.py`. No music.
