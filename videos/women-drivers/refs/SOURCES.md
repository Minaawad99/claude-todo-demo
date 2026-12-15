# «الستات والسواقة» — sources

## Facts (checked before writing the script)
- Male vs female crash deaths in the US, 2024; speeding (20% / 12%) and BAC ≥ 0.08 (34% / 24%) among drivers in fatal
  crashes: IIHS Fatality Facts 2024, «Males and females» (iihs.org/research-areas/fatality-statistics/detail/males-and-females),
  read through pages that quote it (the IIHS site itself was not reachable from the build machine).
- Unbelted occupants killed: the topic video says 53% of men and 40% of women; another summary gives 52% / 42%. The
  script says only «أكتر من نص الرجالة».
- Fatal crashes per mile, men about 1.5× women: 1990 NPTS analysis (University of Michigan) and later per-VMT studies.
- Belted women 73% greater odds of serious injury in frontal crashes: Forman et al., Traffic Injury Prevention 2019
  (University of Virginia Center for Applied Biomechanics).
- Crash-test dummies: the standard frontal-test driver is the 50th-percentile male Hybrid III; the 5th-percentile female
  dummy is a scaled-down version of it and is usually placed in the passenger seat (NHTSA NCAP frontal test).
- The topic video the user sent («Women are terrible drivers. Right?») was watched for the subject and the hook idea only;
  no drawing or line was copied.

## Reference photos the drawings were traced from (img/, not committed; Freepik / Magnific stock previews)
- Sedan, side view, isolated (grey sedan): the body outline (`trace/sedan.json`, 100 points), greenhouse, door cuts,
  handles, mirror, lamps, alloy wheels.
- Woman at the wheel, side and rear views; hands on the wheel: the seated pose, the hands at the rim, the belt's path.
- Steering wheels (front view render, an old three-spoke wheel), instrument clusters (speedometer, rev counter): the
  cluster and the wheel rim.
- Seat-belt buckle close-ups (receiver with the red button, a hand bringing the latch plate): `buckle()`.
- Crash-test dummy renders and a lab photo of a dummy being wired: `dummy()` (targets, neck discs, rib jacket, joints).
- Crashed cars (side view with deployed airbag, a crushed front, an interior after the crash): the crush and the airbag.

## Drawings
`sketch/draw.js` (module `WD`), review page `sketch/review.html` + `sketch/panels.js`, sheet `review-drawings.jpg`.
People: the shared person kit (`videos/_templates/people/person.js`); the link-in-bio panel: `videos/_templates/link-hook/hook.js`.

## Sound recordings (sent by the user from Pixabay)

| file | use | slice |
|---|---|---|
| `sfx/px-tyre-screech.mp3` | the late hard braking before both crashes (plan view) | 0.05–1.28 s |
| `sfx/px-car-crash.mp3` | the impact in both crashes | 0–1.69 s (impact at 0) |
