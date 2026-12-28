# «المس صوابعك»: fact sources

Topic from a reel the user sent (a finger-tap test). Script written from scratch; nothing copied from it.

| Line in the script | Source |
|---|---|
| Doctors use the test; touches in ten seconds; the pace rises to about 35 and then falls slowly | Signori 2017, https://pmc.ncbi.nlm.nih.gov/articles/PMC5646860/ (255 healthy adults, thumb to the four fingers for 60 s with the right hand; fastest pace 3.03 ± 0.61 a second). The «20 to 40 in ten seconds» is worked out from that and is approximate |
| About a fiftieth of a second from the cortex to the hand muscles | https://pmc.ncbi.nlm.nih.gov/articles/PMC6558095/ (20 to 22 ms) |
| The cerebellum keeps the rhythm; uneven tapping when it is ill | https://pubmed.ncbi.nlm.nih.gov/23084982/ |
| The writing hand is faster | https://pmc.ncbi.nlm.nih.gov/articles/PMC4458362/ (about 10 %) |
| Practice makes the sequence faster and its area in the cortex larger | Karni, https://www.ncbi.nlm.nih.gov/pmc/articles/PMC33809/ (only the search summary was read, the page asked for a captcha) |
| The part deep in the brain (basal ganglia) sets the size and speed of the movement | Turner and Desmurget 2010, https://pubmed.ncbi.nlm.nih.gov/20850966/ ; Brücke 2012 (pallidal activity rises with movement size and speed in people). Read as search summaries |
| One hand much slower: look at the road down from the brain | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5361720/ (tapping is a sensitive sign of an upper motor neuron lesion), https://www.ncbi.nlm.nih.gov/books/NBK537305/ . Read as search summaries. Tapping also needs the cerebellum and joint sense, so the line says «look at», not «means» |
| Movement that keeps getting smaller and slower is a sign of Parkinson's | https://pmc.ncbi.nlm.nih.gov/articles/PMC10578277 , https://pmc.ncbi.nlm.nih.gov/articles/PMC9883391/ (the sequence effect). Read as search summaries |

## Pictures the drawings were traced or drawn from

Reference only: never shown in the video, never saved in the repo. M = `https://img.magnific.com/free-photo/<name>.jpg` (MP = `premium-photo`), P = `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg`.

| Drawing | Photo |
|---|---|
| The palm of the 3D hand (creases, folds, colour) | P 8058729, checked against P 8058739, P 1257770 |
| How the four touches look (shape of the bent finger and thumb) | M `hand-man-making-ok-sign_1368-8438`, M `hand-making-gesture-ok_1232-1411`, M `ok-gesture-woman-hand_628469-461`, M `hand-with-excellent-gesture_1149-929`, M `horizontal-hand-counting-fingers-four_628469-469` |
| Stopwatch | P 1078057, M `close-up-metallic-timer_1194-647` |
| Tabla and the drummer's hands | MP `musicians-play-arabic-instruments_379858-6098` (traced), M `young-person-playing-latin-percussion-instrument_23-2148289144` |
| Volume knob | M `volume-control-knob-hi-fi-amplifier_1232-3570` |
| Writing hand and pen | P 7504771 (traced) |
| Older hand | P 7544833 (traced) |
| Ambulance | P 4164378 (shape), P 29584885 (livery, lights) |
| Doctor with a patient's hand | M `front-view-physiotherapist-doing-fingers-exercises-with-woman_23-2148784668` |
| Brain cut down the middle, cerebellum | Gray's Anatomy (1918), plate 720 (traced) |
| Brain cut across, deep nuclei | Gray, plate 744 (traced) |
| The road from the cortex to the cord, where it crosses | Gray, plate 764, checked with 690 and 767 |
| Brain from the side, bones, tendons, forearm muscles | Gray, plates 726, 219, 414, 415 (drawn for `fingers`) |

Gray's plates: public domain, Wikimedia Commons (`GrayNNN.png`).

## Real movements that were measured

Only measured, never shown; the clips are not in the repo.

| Movement | Clip | Used as |
|---|---|---|
| Thumb touching the index, middle, ring and little finger (39 clips: signs NINE, EIGHT, SEVEN, SIX) | Hugging Face `simplyyousef/American-Sign-Language-Dataset` (MIT) | the joint angles and the closing time (0.10 to 0.25 s): `tools/touch_measure.py`, `tools/touch_fit.js` → `sketch/touch_poses.js`, `sketch/tap_motion.js` (`TAPS`) |
| Thumb and index opening and closing | Magnific clip `8122a778-24c1-5c84-a9e9-2ce5482e575b` | how far the fingers part |
| A drummer on a tabla | Magnific clip `928e77f9-7390-40ed-ad8e-48d9972b8900` (slowed down) | the strike: a slow lift, a quick fall, about 46° (`tools/drum_measure.py`, `tools/drum_cycle.py` → `DRUM`). The speed is ours, because the clip is in slow motion |
| A doctor presenting to his side | Magnific footage 4320825 | `docShow` in the person kit: «الدكاترة بيختبروا بيها مخك», «الدكتور بيبص على إيه» |
| One hand taking hold of the other, hanging arm | clip `holdElbow` of the person kit | «إيد ضعفت فجأة» |
| A hand on its way up to the face, both hands rubbing (worry), raising a hand, rubbing the arms from cold | clips `foreheadHand` (first second), `worryHands`, `raiseHand`, `rubArmsCold` of the person kit | «تعبان», «الرقم القليل», «رقمك كام», «سقعان» |

The pace of the touches (3 a second) is the measured pace of the study above. The reel's own hand is an animation, so it was not measured.

## Sounds

The shared kit `videos/_templates/sketch/sfx/` (Pixabay; credits in its `SOURCES.md`): page flips, paper, pencil, ding. Everything else (the taps, the drum, the siren, the heartbeat) is synthesized by `videos/audio/sfx.py`. No music.
