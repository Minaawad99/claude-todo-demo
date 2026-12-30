# لبس الجرّاحين الأخضر — sources

Topic from https://www.instagram.com/reel/Dhfxj5HIm3L/ (@clinecahealth). Watched in full (49 s; its words read off the
burned-in captions). At the user's request the hook, lines 1-8, is that reel's hook put into Egyptian Arabic: surgeon in green,
«ghosts», red ghost with a white dot on black for about 12 s with a 3-2-1, then a white screen with only a dot (about 6 s). Draw
our own surgeon and our own ghost; never reuse its pictures. The pages below were read as search summaries, not opened.

- Afterimage of red is blue-green, red cones adapted: snexplores.org/article/vision-eyes-see-color-afterimages; the exact
  mechanism (cones or ganglion cells) is still debated: Zaidi 2012 (PMC3562597), Witzel 2025 (Communications Psychology).
- Afterimages on white, hidden on green (Bressan); looking at green keeps eyes sensitive to reds (Werner):
  livescience.com/32450-why-do-doctors-wear-green-or-blue-scrubs-.html
- Sherman, "The Green Operating Room at St. Luke's Hospital", Cal State J Med 1914; floor and wainscot in spinach green, glare
  from white: doi.org/10.1177/0310057X261449830, cmaj.ca/content/181/6-7/402. 1914 is the paper's year, not the painting's. He
  painted the ROOM; one source says his team wore black, so never say he introduced green clothes.
- Hospitals also had practical reasons (laundry, blood stains): scienceline.org/?p=1209. So the script says «من أسباب».
- Dark, blood-stained frock coats, the dirtier the more esteemed: rcseng.ac.uk «frock coats to scrubs».

Link-in-bio test (after second 60): this is planned as episode 1 of 3.

Voice: recorded by the user in Google AI Studio (Puck) from `style.txt`, one whole take, December 30 2026. Pauses capped at
0.2 s; lines 5-7 were timed by hand in `raw-timing.json`.

## Drawings (`sketch/`): photos looked at and measured only, never shown and never saved here

| Drawing | Real pictures it was measured from |
|---|---|
| Surgeon: gown, cap, mask, gloves; the green theatre | Freepik/Magnific photos 116317-6510 (green gown and theatre), 1170-2202 (cap), 23-2147642802 (gloves) |
| Round theatre lamp; tilted lamp | Freepik 289284-16862; 1073257-4500 |
| Monitor, drip stand, drapes, theatre layout | Freepik 1170-2254; Commons, heart operation, Ion Chibzii (CC BY-SA 2.0) |
| Operating field (simplified on purpose) | Commons, coronary bypass photo (public domain) |
| Eye cut; cone cells | Freepik 1284-25743; 206049-9127 and 206049-9176 (labelled plates) |
| Loudspeaker; ear | Freepik 392895-555734 and 1311569-1389; 53876-30580 and 114963-20410 |
| Steam steriliser | Freepik 665346-50595 (door open), 665346-47016, 798657-10305 |
| Old white theatre: table, enamel lamp, white tiles | Freepik 664057-1675 (Riga medicine museum); tile grid from Commons «First open heart surgery room» (CC0); white gowns from Eakins, «The Agnew Clinic», 1889 |
| Spinach leaf; paint brush | Freepik 1680461-64; 58702-29729 |
| Frock coat, wood hall | Eakins, «The Gross Clinic», 1875, and «The Agnew Clinic»; a 1904 fashion plate (Commons) |

- No photo of a white American theatre of about 1910 could be opened from the session (Commons was rate-limited), so panel 15 is put
  together from the museum and painting above. No portrait of Harry Sherman was found: he is drawn masked, not as a likeness.
- The afterimage colour in panels 2, 4, 12 and 19 is an illustration. In the video the screen of line 6 is plain white with the dot only.

## Movements (`sketch/acts.js`): real people filmed, only measured, never shown and never saved here

| Scene | Measured from |
|---|---|
| Surgeon with his gloved hands up | Magnific footage 5972980, 10.9 to 13.7 s → `surgeonHandsUp` |
| He jumps when the ghosts come | clip `frightRecoil` (already in the kit) |
| He sews: the stitch hand goes up with the thread, about every six seconds | Magnific footage 1471186, both wrists' path from the shoulders, five a second (`SR`, `SL`) |
| The glare: his hand goes up over his eyes | clip `foreheadHand`, the fingers set on the brow by hand |
| Sherman paints the wall | Magnific footage 1271447, .1 to 3.1 s → `paintWall` |
| The old surgeon straightens his coat | Magnific footage 2963963, 1.9 to 5.2 s → `holdLapels`, the hands raised to the lapels |
| Goodbye | Magnific footage 4917610, .3 to 5.8 s → `waveHello` |

Not measured from a video: the ghosts' floating, the steam, the tired cone, and the team standing still (breath, blinks). The ghosts on the gowns
jump together because an afterimage moves with the eye. Motion test: `node motion.js OUT.mp4` in `sketch/` (stills: `node motion.js s.jpg "1,2.5"`).

## Sound
Effects only, no music. The recordings are the shared «اسكتش» kit (Pixabay titles in `videos/_templates/sketch/sfx/SOURCES.md`): page flip,
paper, pencil, ding, clock, low drone, wind. The rest (heart monitor, heartbeat, brush, steam, drips…) is made by `videos/audio/sfx.py`.
The narrator is the user's own recording (`voice-raw.wav`).
