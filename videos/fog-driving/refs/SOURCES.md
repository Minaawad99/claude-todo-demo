# «الشبورة»: where each fact comes from (checked December 29 2026)

The pages themselves can't be opened from the session (network rules); the facts were read in search results that quote them.

| Line | Fact | Source |
|---|---|---|
| 1, 2, 9, 11 | High beams come back off the droplets as glare; low beams light the road and hit fewer droplets in the line of sight | weather.gov/safety/fog-driving; clickorlando.com 2025-02-12; Egyptian traffic department (elwatannews.com 8187325) |
| 3 | December 23 2026, microbus crash near the Khatatba toll station in fog: 12 injured in the later report, 16 in the first ones; no deaths reported | masrawy.com 3098196, cairo24.com 2552787, elbalad.news 7229158 |
| 5, 6 | Radiation fog: a clear, calm night, the ground cools, the air touching it reaches its dew point; goes away under the sun | weather.gov/safety/fog-radiation; about.metservice.com; WMO cloud atlas (visibility under 1 km) |
| 14 | About 80 m to stop from 100 km/h: UK Highway Code gives 73 m at 96 km/h and 96 m at 112 km/h; its formula gives 77–78 m at 100 | Highway Code rule 126; brake.org.uk |
| 15 | Drive so that you can stop inside the distance you can see | Highway Code rule 126; weather.gov/safety/fog-driving |
| 17 | The rear lights ahead give a false sense of security | Highway Code rule 235 |
| 19 | Don't stop on a road covered in fog for any reason | Egyptian traffic department (gate.ahram.org.eg 5338895 and 6038735, elwatannews.com 8187976) |
| 20 | Low beam, about 30 km/h in dense fog, double the gap, middle lane, follow the lines on the ground | same |
| 21 | No visibility at all: stop in a safe place away from the road, go on when it clears | same; weather.gov/safety/fog-driving |
| 23 | Driving simulator, 12 drivers trained to a target speed: 85.1 km/h in clear view, 70.9 in severe real fog, 101.3 when contrast dropped evenly «as happens with a fogged up windshield» | Pretto 2012, eLife 00031 |
| 24 | Defog: defrost with the A/C on, warm air, recirculation off | chevrolet.com, AAA, consumerreports.org |

Left out on purpose: hazard lights while moving. The Egyptian traffic department says to turn them on; the UK code allows them only on fast roads to warn of a hazard ahead.

## Drawings: what each one was traced or copied from (looked at only; no photo is kept in the repo or shown)

Magnific stock numbers unless another source is named.

| Panel | Drawing | Real pictures |
|---|---|---|
| 1, 13, 14, 22, 24 | the driver's view: roof, visors, mirror, wipers, dash, gauges, vents, wheel, hands | 764664-20740, 169016-22978, 169016-51762 |
| 1, 13, 18, 20 | the road in fog: visibility, lines, cat's eyes, posts, fog bands | 431724-16451, 604451-4114, 604451-4136 |
| 1, 4 | articulated lorry, head-on | 169016-69925, 169016-71268 |
| 17, 19 | articulated lorry from the side | 909686-1260, 169016-73143, 169016-73168 |
| 13, 18, 23 | SUV from behind | 23-2148258068 |
| 2 | light stalk, vents, trim, the fingers | frames of the clip `stalk` (below) |
| 24 | climate panel and the pressing finger | frames of the clip `acpanel` (below); the hand is the one traced for `videos/washer-mold/` |
| 5, 6, 9, 12, 15–17, 19–21 | saloon and microbus from the side | traced for «هوا سام», see `videos/cairo-smog/refs/SOURCES.md`; here with full shading |
| 5 | Egyptian ambulance | traced for «حقنة البرد», see `videos/cold-injection/refs/SOURCES.md` |
| 21 | petrol station at sunrise | 259348-4795, 1045533-803, 280388-6233 |
| 23 | driving simulator | 627829-1209 |

## Movements: measured from real videos (measured only, never shown)

| Panel | Movement | Real clip | How it was used |
|---|---|---|---|
| 4 | a man brings both hands up over his eyes | Magnific stock video of an older man covering his eyes | wrists, elbows and hand angles in face widths from his eyes, 15 a second (`SH` in `sketch/hook.js`); the whole clip is `shieldEyes` in the shared clips |
| 11 | raising a torch in the dark | Magnific stock video of a man with a torch | clip `raiseTorch` |
| 23 | driving, seen in profile | Magnific stock video of a man at the wheel | clip `driveSide` (the far arm holds the wheel; the near arm copies it) |
| for the shots | peering through the windshield | Magnific stock video of a man driving, from the front | clip `driveFront` |
| 2 | pushing the light stalk | clip `stalk`, a hand on a light stalk | the knob's height every .2 s: still for 1 s, up in .4 s, then holds (`FD.push` in `sketch/close.js`) |
| 18 | tail lights fading into fog | clip `away`, a car driving off into fog | the red area falls from 2177 to 12 pixels in 3.5 s |

The speed of the road lines is worked out from the car's speed in km/h; the clips did not show it clearly enough to measure.

## Voice

The user's own recording from Google AI Studio (Gemini voice Puck, December 29 2026) of `script-tashkeel.txt` with `style.txt`: `voice-raw.wav`. Pauses cut to 0.2 s at most and the quiet opening levelled (within ±2.6 dB) in `voice.wav`; the speed is untouched. Word times come from `videos/tools/align_words.py`.

## Sounds

No music. Three real recordings, sent by the user (December 30 2026) with this source table; all marked CC0 1.0 there, no credit needed:

| File | Original | Author | Where |
|---|---|---|---|
| `sfx/px-truck-horn.mp3` | Truck Horn Medium Length | MisticalSounds2.o | freesound.org/people/MisticalSounds2.o/sounds/652996 |
| `sfx/px-tire-screech.mp3` | Tires Squeaking | RutgerMuller | freesound.org/s/104026 |
| `sfx/px-car-crash.mp3` (`-low` and `-high` are the same clip at another pitch) | Crash | CogFireStudios | freesound.org/people/CogFireStudios/sounds/420356 |

The other recorded clips are the shared kit's and earlier episodes' (`_templates/sketch/sfx/SOURCES.md`, `choking/refs/SOURCES.md`): heartbeat, siren, exhale, wind gust, rushing water, ding, paper, swipe, pencil, clock. The rest is synthesized in `videos/audio/sfx.py`, which also keeps stand-ins for the three above (`horn`, `screech`, `crash`).
