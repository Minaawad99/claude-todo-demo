# «إدمان الإباحية» — reference pictures

Every drawing was traced or measured from real pictures first (the channel's rule). The originals sit in `img/`
(gitignored); these are their titles in the Freepik / Magnific stock catalogue (free previews, used only to look at and trace).

| drawing | reference pictures |
|---|---|
| the brain, midsagittal cut (`brainSag`, outline and sulci traced with `tools/brain_extract.py`) | Human Brain Sagittal Section Anatomy Isolated · Human Brain Sagittal Section A Detailed Anatomical View · Realistic brain anatomy scheme |
| the bedroom at night, the man with the phone (`bedroom`, `faceGlow`) | Young man lying in bed at night scrolling · Man sitting under blanket using smartphone at night · Adult suffering from social media addiction · Man finding it difficult to sleep |
| the synapse (`synapse`) | Neuroscience brain synapse flat infographics · Neurotransmitter Diagram Vector Illustration · Synapse Neuron Communication Design |
| the buffet (`buffet`, `chafing`) | Buffet heated trays · Open food containers · Catering buffet setup with stainless steel chafing dishes |
| the Turkish coffee cup (`coffeeCup`) | Plate and cup, Turkish coffee set, side view · White Turkish coffee cup on a saucer · Cup of hot turkish coffee with water and turkish delight |
| the breaking wave (`wave`) | Large Turquoise Wave Breaking · Sea landscape with big wave · Wave crest |
| the red buzzer and the pressing hand (`buzzer`, `redButton`) | Red buzzer on white table · Side view hand pressing buzzer |
| the wedding bands (`band`, `ringBox`) | Close-up golden engagement rings · Golden wedding rings lie on transparent table |
| the bedroom door (`door`) | Close-up of a wooden door in the hallway in the style of minimalism |
| the psychiatrist's room (`doctor`) | Man sitting in the psychologist's office and talking about problems · Full shot of patient and psychologist |
| the sneaker (`sneaker`) | One white sneaker shoe isolated on white |
| the hair brush with fallen hair (`hairBrush`) | Black comb (paddle brush with coloured bristles) |
| the eye (`eye`) | Close-up of beautiful little girl brown eye |
| the hand shower (`showerHead`) | Interior shower head without water · Shower head with hot water |
| the hex dumbbell (`dumbbell`) | Gray dumbbell on a white background |
| the pacifier (`pacifier`) | baby's dummy isolated |
| the man on the edge of the bed (`guiltLoop`) | Depressed man sitting full shot |

People are all drawn with the shared person kit (`videos/_templates/people/person.js`); the hand on the forehead is the
kit's own pose from `videos/person-demo/`.

## Sound (effects only, no music)

From the shared «اسكتش» kit (`videos/_templates/sketch/sfx/`, Pixabay clips the channel picked): «Paper Flipping»
(koiroylers 351981) on every shot change, «Paper Slide Short» (oxidvideos 478835), «Pencil on Paper Scribble 2» (68772)
for the ✗ and ✓, «Minimal Ding SFX» (virtual_vibes 383725) on «عايز», «Clock Ticking Down» (Dragon Studio 376897) for the
longer time and the hour of scrolling, «Ocean Waves» (Dragon Studio 376898) under the wave. Everything else (whoosh, pop,
tick, chime, notify, clink, fizz, drop, bump, thud, servo, wipe) is synthesized by `videos/audio/sfx.py`.
