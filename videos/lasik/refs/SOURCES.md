# «الليزك»: sources

Topic from the reel https://www.instagram.com/reel/Df-aiqLhrVC/ (Daily Wonder Dose, watched frame by frame, no sound). Topic only: the
script and the drawings are ours.

| Line in the script | Source |
|---|---|
| Awake, ring on the eye, vision dims, smell like burning hair, no stitches, laser 30–60 s | FDA https://www.fda.gov/medical-devices/lasik/what-should-i-expect-during-and-after-surgery , Mayo Clinic https://www.mayoclinic.org/tests-procedures/lasik-eye-surgery/about/pac-20384774 |
| The laser breaks bonds, it does not burn; the smell is the particles | WashU Ophthalmology https://ophthalmology.wustl.edu/does-the-laser-in-lasik-burn-the-eyes/ |
| Cornea bends most of the light; in short sight it focuses before the retina | University of Iowa https://webeye.ophth.uiowa.edu/eyeforum/tutorials/laser-vision-correction-tutorial/anatomy.htm |
| Flap about 0.11 mm (a sheet of paper is about 0.1), whole cornea about 0.54 mm | https://pmc.ncbi.nlm.nih.gov/articles/PMC3063710 and the thickness studies in the same search |
| About 12 microns per dioptre at a 6 mm zone (a hair is about 60–80) | EyeWiki https://eyewiki.org/Calculation_for_LASIK_Ablation |
| Tracker: 60–250 samples a second for video, up to 4,000 for radar | NASA Spinoff https://spinoff.nasa.gov/node/10319 ; the auto-stop is from the tracker patents |
| Sohag: 210 of 1,202 candidates had keratoconus (17.5 %) | https://staffsites.sohag-univ.edu.eg/stuff/home/posts/3160?p=advs ; a Nile Delta study of 8,124 found 1.12 % https://doaj.org/article/9f5629c974e346b393b0a0e83239767b |
| Keratoconus rules LASIK out (risk of ectasia); LASIK does not fix presbyopia | https://ncbi.nlm.nih.gov/books/NBK555970 , AAFP https://www.aafp.org/afp/2010/0101/p42.html |
| 27 November 1981, IBM, Srinivasan and the Thanksgiving turkey | IBM https://www.ibm.com/history/excimer-laser-surgery-lasik , https://research.ibm.com/blog/40-years-excimer-laser-surgery |

Read through search results, not page by page: re-open them when drawing.

## Drawings: what each one was measured from

The pictures were only looked at and measured; none is in the repo or in the video.

| Drawing (`sketch/`) | Real pictures |
|---|---|
| `LZ.eye` the open eye, speculum, lashes, brow, iris | three macro photos of brown eyes (Magnific stock); the speculum, spatula, flap and red light from stills of the user's reel; two surgery photos with a draped eye |
| `LZ.ring` suction ring | the reel's still of the ring and its port; PLOS ONE 10.1371/journal.pone.0046232, figure 1 (a ring on a pig eye) |
| `LZ.eye({bubbles})` bubble sheet from above | the reel's still of the half-finished bubble raster |
| `LZ.corneaCut` layers, flap, hinge, bed | a real cornea after LASIK under the microscope: PLOS ONE 10.1371/journal.pone.0063268, figures 1–3 |
| `LZ.eyeCut` the eye in half, `cone` keratoconus | three labelled eye sections; a side photo of a real cone-shaped cornea and a normal/keratoconus section |
| `LZ.topo` corneal maps | PLOS ONE 10.1371/journal.pone.0085994, figure 1 (keratoconus beside a normal bow-tie) |
| `LZ.machine`, `room()` | a photo of a LASIK theatre: glass-fronted excimer laser, eyepieces, surgeon at the head of the bed (Magnific stock), traced |
| `LZ.bottle` | three photos of an eye-drop bottle over an eye |
| `LZ.projector`, `LZ.book` | three photos of a small white projector; two of a hand opening a cover |
| `LZ.turkey` | three photos of a carved turkey, one traced on a grid |
| `LZ.hairScale` | the researched hair of `videos/keratin-hair` (`KH.cuticle`); hair 60 microns against 12 microns, drawn to scale |
| `LZ.bonds` | collagen's triple helix, a diagram and not a photo |
| `LZ.slice` | no photo: drawn from what the team wrote. IBM https://www.ibm.com/history/excimer-laser-surgery-lasik : cartilage from the turkey's leg; James Wynne in Healio https://www.healio.com/news/ophthalmology/20220330/discovery-of-excimer-laser-surgery-laid-foundation-for-prk-lasik : 193 nm left a clean cut, the green 532 nm did not cut, it left a burned, charred patch |
| microbus, smoke | `videos/cairo-smog/sketch` |

**Not found:** a photo of the 1981 IBM laser or its lab (so it is not drawn), and of the surgical sponge (only the reel's still).

## Movements, measured from real people

| Clip | Footage |
|---|---|
| `rubEyes` | Magnific footage 2827406 |
| `glassesOn` | Magnific footage 10749600 |

The surgeon and the patient hold still poses taken from the theatre photo, with breathing only.

## Sounds

Effects only, no music. Most are synthesized by `videos/audio/sfx.py` (the ultraviolet laser is a run of dry ticks, the suction ring an air intake, the bubbles a fizz). The recorded ones come from the shared kit `videos/_templates/sketch/sfx/` (Pixabay; its `SOURCES.md` lists them): swipe, paper, pencil scribble, ding, clock ticking.
