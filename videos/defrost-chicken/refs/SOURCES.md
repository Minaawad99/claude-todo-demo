# Sources — «الفرخة اللي على الرخامة»

- Idea: a defrost-simulation short the user sent (English, Food Standards Agency figures). Script and drawings are ours; the
  simulation numbers (−18 °C chicken on a 20 °C counter; outside passes 8 °C ≈ 12:00; last ice ≈ 15:55; ~21 h in a 4 °C fridge)
  are that video's and are drawn as such in `CK.sim` / `CK.simF`.
- Danger zone 8–63 °C: UK Food Standards Agency (US agencies use 5–60 °C / 40–140 °F).
- Doubling about every 20 minutes in good conditions; cold-water thawing with the water changed every 30 minutes (USDA FSIS);
  heat-stable toxins (Staphylococcus aureus, Bacillus cereus); don't wash raw chicken, splashing spreads bacteria (FSA).
- Shape of a whole raw chicken: Openverse photos «Trussed chicken» / «trussed chicken @ home» (CC) and Wikimedia Commons
  «Whole raw chicken - Japan Dec 22 2019.jpeg»; contact sheet `ref-raw-chicken.jpg`.
- Kitchen drawn in the hand of «طب إزاي؟» v19 (tiled wall, counter, cabinets).
- Voice: Gemini TTS, Puck, `gemini-3.8-flash-tts`, temperature 1 (`style.txt`); pauses capped at 0.2 s.
- Sound: the «اسكتش» kit (`videos/_templates/sketch/sfx/`: Paper Flipping, Paper Slide Short, Pencil on Paper Scribble 2,
  Minimal Ding, Clock Ticking Down, Above Rushing Water, all Pixabay) plus `audio/sfx.py` synthesized effects. No music.
