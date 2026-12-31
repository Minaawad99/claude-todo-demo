# متحور كورونا الجديد: sources

Checked on December 31 2026. WHO, CDC and the Egyptian news sites are blocked from the session, so their lines were read through the search tool (quotes from the pages), not on the pages themselves. The PubMed abstracts were read directly.

| Line | Fact | Source |
|---|---|---|
| 1, 8, 9 | PJ.2.1 (nickname «بيريجوف»), under monitoring since November 19 2026, share of sequences growing; 24 amino acid differences in the spike from its parent MC.10.1.7; stronger ACE2 binding than contemporary variants | WHO initial risk evaluation, November 19 2026: who.int/publications/m/item/risk-evaluation-for-sars-cov-2-variant-under-monitoring--pj.2.1 |
| 5 | Not detected in Egypt | Health minister, December 28–30 2026: elwatannews.com/news/details/8426638 ; checked again on December 31 2026, still none: egypttelegraph.com/news/309889, cairomubasher.com/291069 |
| 5 | No evidence of greater severity (data still limited); added global risk low, with low confidence | same WHO evaluation |
| 10 | Neutralized in the lab by sera from people who had LP.8.1 and XFG adapted vaccines | same WHO evaluation |
| 3, 14 | Flu and COVID-19 cannot be told apart by symptoms alone, a test is needed | cdc.gov/flu/about/flu-vs-covid19.html ; emro.who.int/health-topics/influenza/covid-19-and-influenza.html |
| 13 | Share of the ministry's samples (about 30 sites): rhinovirus 27.7 %, influenza 27.5 %, RSV 18.6 %, metapneumovirus 8.2 %, enteroviruses 4.1 %, COVID-19 2.3 %. A share of samples, not of the population | elwatannews.com/news/details/8426641 ; alwafd.news/6035568 |
| 19 | Loss of smell with Omicron about 3.7 % worldwide | PubMed 36766771 (Cells 2023) |
| 20 | People can spread it before symptoms start | CDC, same page |
| 23 | Danger signs | Health minister: maspero.eg (December 30 2026) ; cdc.gov/covid/signs-symptoms |
| 25 | The four common coronaviruses cause 15–30 % of common colds in adults | PMC7204879 |
| 26 | OC43 and the cattle coronavirus: common ancestor around 1890 (molecular clock, so an estimate) | PubMed 15650185 (J Virol 2005) |

Do not say: that it hides from the body (WHO: little extra antibody escape), that it is «نص الحالات في العالم» (WHO's own pages of December disagree), or any symptom that belongs to it alone.

## Drawings: what each one was traced or copied from (looked at only; no photo is kept in the repo or shown)

Magnific stock numbers unless another source is named. The viruses are built from measured atoms, not from an artist's picture: the real molecule from the Protein Data Bank (ebi.ac.uk/pdbe) is turned into a lit surface by `videos/_templates/sketch/tools/pdb/`, and `sketch/mol.py` puts its spikes on a round envelope like the ones in the electron microscope pictures.

| Panel | Drawing | Real source |
|---|---|---|
| 1, 6, 7, 9–12, 17, 32 | SARS-CoV-2 and its spike | atoms 6VYB (spike, one arm up); electron microscope pictures by NIAID on Commons: «Novel Coronavirus SARS-CoV-2», 49640655213, 49557550836 |
| 7, 8 | the lock on the cell (ACE2) | atoms 6M17 |
| 11 | the spike holding the lock | atoms 7DF4 |
| 12 | antibodies | atoms 1IGT |
| 15, 16 | flu, rhinovirus | atoms 1RUZ, 4RHV |
| 30, 31 | 229E, NL63, OC43, HKU1, and the short second spike on the last two | atoms 6U7H, 5SZS, 6OHW, 5I08, 5N11 |
| 1 | the globe | Natural Earth coastlines and borders |
| 5 | Egypt, the Nile, the delta | Natural Earth outline and borders |
| 7, 11 | cilia of the airway, the cell membrane | Commons «Bronchiolar epithelium 3 - SEM», «Bronchiolar area cilia cross-sections 2» |
| 2 | the man with a cold up close: tired lids, a nose pink from wiping, the tissue in the hand, the blanket | 141793-74166, 273609-42794, 273609-14985, 77249-2695. The proportions are the average of the first three faces (MediaPipe face landmarks), so it is nobody's portrait |
| 8, 9 | door cylinder and key | 1014317-2357, 1166198-25387; Commons «Pin tumbler with key» |
| 12, 15 | blood tube, sample tubes in a rack | 53876-167179 |
| 18 | the panelled door and its handle | 1284-82754, 1232-4382 |
| 19 | the inside of the nose, the swab and the gloved hand | the head cut of «حقنة البرد» (`videos/cold-injection/refs/SOURCES.md`); frames of the clip `swab1` (below) |
| 20 | the test cassette | 123827-20504, 23-2150184622, 360917-1100 |
| 25 | the heart | Commons «Heart anterior exterior view», Patrick J. Lynch, medical illustrator, CC BY 2.5 |
| 31 | the cow | 444642-73534 (outline and patches), 191971-34435, 1499468-415 |
| 4, 26 | lungs | `videos/cairo-smog/refs/SOURCES.md` |
| 25, 28 | glucose meter, Egyptian ambulance | `videos/cold-injection/refs/SOURCES.md` |

Not data, only pictures: the red spots and the flight lines on the globe are not a list of countries; the 24 marks on the spike in panel 10 show how many changes there are, not the exact place of each one; the test in panel 20 is a made-up kit with a made-up lot number and code; OC43 around 1890 is an estimate.

## Movements: measured from real videos (measured only, never shown)

Magnific stock videos; the number is the clip's id.

| Panel | Movement | Real clip | How it was used |
|---|---|---|---|
| 3 | blowing the nose with both hands | 1a4a6970 | clip `blowNose` |
| 4 | a doctor opening both arms: «I don't know» | 7708c745 | clip `docShrug` |
| 14 | a cough into the fist | already in the shared clips | clip `coughFist` |
| 16, 31 | an arm reaching out at chest height | already in the shared clips | the timing of `reachFridge`, ending on the chest and on the cow (`CV.reach`) |
| 18 | putting the ear to a door | 383f74f0 | the head's travel, 8.1 to 10 s (`CV.lean`) |
| 19 | the swab going into the nose | e923ead7 | which side the hand comes from and how fast the swab goes in (`CV.swabIn`) |
| 21 | smelling a cup | a2dd1a8b | clip `smellCup` |
| 23 | a man talking with his hands | already in the shared clips | clip `pharmacistTalk` |
| 26 | an older person short of breath | 5d380160 | clip `oldBreath` |
| 27 | pain in the chest; dizziness | 3c320cb6; 461db5da | clips `chestPain`, `dizzy` |
| for the shots | gasping, a hand to the chest | 82721e12 | clip `gaspChest` |


## Voice
The user's own recording from Google AI Studio (Gemini voice Puck, December 31 2026) of `script-tashkeel.txt` with `style.txt`: `voice-raw.wav`. Pauses cut to 0.2 s at most and the loudness evened out (within ±2.4 dB) in `voice.wav`; the speed is untouched. Checked line by line against `script.txt`: nothing added, nothing missing. Word times come from `videos/tools/align_words.py`.

## Sounds

No music. The recorded clips come from the shared kit and earlier episodes (`_templates/sketch/sfx/SOURCES.md`, `choking/refs/SOURCES.md`, `period/refs/SOURCES.md`): cough, heartbeat, exhale, siren, cow, squelch, drone, ding, paper, swipe, pencil. The rest is synthesized in `videos/audio/sfx.py`. Blowing the nose (4.4 s and 64.7 s) has no recording yet: two soft synthesized breaths stand in for it. A real one goes in `sfx/px-nose-blow.mp3` (about 1.2 s) and `cues.js` picks it up without a new render.
