# «المراية والصورة» — sources

- Topic idea: Instagram reel DgLBKg1zBTi (brainsnack.science). Only its caption could be read; the video was not watched.
- Mirror image preferred: Amestoy, Bouvard & Cazalets 2010 (PMC3153757): 27 of 38 adults (71 %) chose their own mirror
  image, 29 of 38 (76 %) chose the friend's normal image. Same direction as Mita, Dermer & Knight 1977. The reel's
  "seven in ten women in 1977" was not found in a source, so the script does not say 1977 or women.
- Nose in a selfie: Ward et al. 2018, JAMA Facial Plast Surg (PMC5876805): at 12 in (30 cm) +30 % men, +29 % women
  against no perspective; at 5 ft (1.5 m) essentially no difference. A geometric model, not measured photos.
- A still flatters less than the same face moving: Post et al. 2012, «The Frozen Face Effect», Front. Psychol. 3:22.
- Geometry: the image is as far behind the mirror as you are in front (0.5 m → seen from 1 m), so the outline traced on the
  glass is half the size of the face at any distance (one eye closed, drawing at eye level).

## What the drawings and movements were made from

Looked at and measured only; none of these files is in the repo or in the video. Freepik / Magnific stock previews, by id.
The man's face is an average measured from eight people, so it is nobody's likeness.

| Drawing | Real picture |
|---|---|
| A man at the mirror (the hook), over his shoulder | 23-2149253013, 171337-19879, 259150-57868, 447912-115, 637285-7680, 590464-14446 |
| Selfies: the arm, the grip on the phone | 114579-14226, 8353-10101, 1262-5567, 474717-113860, 13339-394654, 1262-5384 |
| Counter, tap, basin, dispenser, cup, brushes, diffuser, soap, plant | 53876-134402, 1294317-36, 52683-95238, 726520-1837, 652240-7200, 305343-21062, 23-2150829697 |
| Steamed glass, drops and a finger drawing on it | 76080-136, 76080-117835, 265657-258, 1385-533, 290431-28771 |
| The face, hair, stubble, neck, T-shirt | 273609-54502, 273609-54464, 23-2149260883, 23-2148328594, 662251-600, 251136-54799, 23-2147646456, 251136-41021, 720013-29532, 251136-152023, 23-2149490504, 251136-54905 |
| The palm held out to the lens | 341052-1600 (traced), 140725-26918, 1459-27108, 279525-13929 |

| Movement | Real video (Magnific uuid) |
|---|---|
| Takes a selfie and looks at it (`selfieTake`) | e46e20bf-e53f-5294-9c0e-ec1090420eab |
| Fixes the hair (`fixHair`) | 662ea0c9-06d0-553c-b3c5-275d2655e240 |
| The face talking, smiling, calm, warm, shocked, looking (`face3d/data.js`) | 36e63ec2-6603-5d71-9458-00a3ded79e0f, ce5c07a3-4061-57e1-88a7-7ca89525ecfd, 01d6af57-0e77-5c7a-b6af-16960e86b3fe, 2953ddad-1a34-5a5b-9876-922ca82ebb72, 5e2794bd-a51c-4325-86ba-3b1ee3abc1ce, e46e20bf-e53f-5294-9c0e-ec1090420eab |
| Looked at, not used | f1a5f77b-f3be-5995-8278-faa09cf2a5b7, dd460093-c4ec-52d6-9a97-5a51c6903aa3, 012bdbae-d557-475b-b284-23c881ec4ea0, 218d4d66-7ec7-5ef5-a049-00c37a08e401, 7a83e0a5-a8b1-4bcd-bb53-08b24f3e5b0d |

In `fixHair` the wrist is set on the hair by hand; the trunk, head and elbow are the measured ones.

## Voice and sound

- Voice: Google AI Studio, `gemini-3.8-flash-tts`, Puck, made by the user from `script.txt` + `style.txt`; pauses capped at 0.2 s, never sped up.
- No music. Kit clips from Pixabay (`videos/_templates/sketch/sfx/`): Paper Flipping (koiroylers 351981), Paper Slide Short (oxidvideos 478835), Pencil on Paper Scribble 2 (68772), Minimal Ding SFX (virtual_vibes 383725), Clock Ticking Down (Dragon Studio 376897).
- Everything else (whoosh, pop, tick, shutter, drip, steam, scrape…) is synthesized by `videos/audio/sfx.py`.
