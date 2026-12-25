# «صوابعك مش بتسمع كلامك»: fact sources

Topic from a reel the user sent (finger-split challenge). Script written from scratch; nothing copied from it.

| Line in the script | Source |
|---|---|
| No muscles in the fingers; long flexors and extensors sit in the forearm and pull by tendons | https://www.ncbi.nlm.nih.gov/books/NBK539723 , https://www.ncbi.nlm.nih.gov/books/NBK546607/ |
| Seven interossei: four dorsal spread, three palmar close (standard count; the first palmar one is often tiny) | https://en.wikipedia.org/wiki/Dorsal_interossei_of_the_hand , https://radiopaedia.org/articles/palmar-interossei-muscles-hand |
| All seven supplied by the ulnar nerve | https://www.ncbi.nlm.nih.gov/books/NBK536922/ |
| Finger areas in the motor cortex overlap | https://pmc.ncbi.nlm.nih.gov/articles/PMC6872002 , https://pubmed.ncbi.nlm.nih.gov/7792606 |
| The brain quiets the neighbouring muscles while one finger moves (surround inhibition) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4158822 |
| Trained pianists move single fingers more independently | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6704118/ |
| Middle finger folded, ring finger won't lift (most people); bands between the extensor tendons | https://en.wikipedia.org/wiki/Juncturae_tendinum , https://scienceinsights.org/why-cant-i-lift-my-ring-finger-without-my-pinky/ |

## Pictures the drawings were traced or drawn from

Reference only: never shown in the video. Free photos on Magnific / Freepik (`https://img.magnific.com/free-photo/<name>.jpg`).

| Drawing | Photo |
|---|---|
| Hook hand (palm, fingers in a ٧) | `woman-hand-with-funny-fingers_628469-495` |
| Back of the hand | `young-hand-reaching-out-white-background_191095-100157` |
| Pointing hand (switch) | `hand-pointing-upwards-with-index-finger_191095-100162` |
| Hand on the piano, keys | `hands-man-playing-musical-keys-colored-background-flat-lay_169016-26284` |
| Hand holding the mug | `hand-holding-mug_23-2148775802` |
| Brake lever | `close-up-bike-brake-handle_23-2148232066` |
| Brake caliper | `close-up-bike-part-with-blurry-background_23-2148932606` |
| Wall switches | `light-switch-block-white-wall-modern-apartment-light-control_169016-69630` |
| Bones, muscles, tendons, nerve, brain | Gray's Anatomy (1918) plates 219, 220, 414, 415, 417, 418, 424, 428, 429, 726, 817, public domain, Wikimedia Commons |

## Real movements that were measured

Stock previews on Magnific, only measured (the clips are not in the repo).

| Movement | Clip id | Used as |
|---|---|---|
| A real hand opening its fingers (index, ring and little against the middle finger) | `5e0a13b1-c277-4864-92ee-baa263249c7f` | `sketch/hand_motion.js` |
| A man takes hold of his forearm and looks at it | `4aba7030-2f65-5337-afe8-df65f8a11514` | clip `holdElbow` in the person kit |
| A man raises one hand beside his shoulder, the fist opens | `82d647f2-b214-4082-9c6d-60da78c99fc7` | clip `raiseHand` in the person kit (hook, line 2) |
| A man taps one finger after the other on a wooden table | `03d8ae32-1f97-4b5c-a3b7-3827e2814a79` | `MO.tap` (piano key, the ring finger trying to lift) |
| One slow finger lift and tap | `00da9f94-5524-5488-b93c-5a2808269e1d` | `MO.lift` (the finger on the light switch) |
| Fingers squeeze a bicycle's brake lever and let go | `0b81e791-12b4-5176-ada5-def10fc6182f` | `MO.squeeze` (lever, caliper, the forearm muscles) |
| A finger presses a wall switch | `d682d4d6-bc8a-59c0-805b-a63dfc9b1e2e`, `d485c696-7169-51de-8806-7f34308b14c3` | the length of the press only |
| A hand comes down onto a wooden table | `dc560e6c-58ae-570b-9a61-6312efee1426` (seconds 2.7–3.3) | `MO.land` (the hook) |
| A hand closes its fingers on a wooden table, three times | `54adecee-929f-5770-8dac-0d0a635596a2` | `MO.fold`, the middle finger's joints, played 2.7 times slower (the hook) |

## The 3D hand (the hook)

- Shape, bones and skin weights: MakeHuman base mesh and default rig, CC0 1.0 (`makehumancommunity/makehuman`, `makehuman/data`), right hand and forearm cut out and smoothed by `videos/_templates/hand3d/build_hand.py`.
- Skin, glowing finger, cracks and wood: the user's own Gemini picture (`brand/eh-elhekaya/fingers-gemini-art.jpg`), laid on the mesh by `videos/_templates/hand3d/make_skin.py`.
