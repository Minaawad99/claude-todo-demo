---
name: sketch
description: >
  Make an «إيه الحكاية؟» explainer video in the user's «اسكتش» style, end to end: script, voice, real-shape drawings, sound
  effects only (no background music unless the user asks for it for that video), 1080×1920 60 fps render that passes qa.py, then the reel cover and the TikTok / Instagram+Facebook /
  YouTube Shorts titles, every time. Cream graph-paper card, close-up technical drawings (real
  coastline globes, side cuts, isometric machines) with leader-line labels, one short caption chunk at a time under a rule,
  no hard cuts, a word-by-word hook card, a stopwatch bumper, a summary card and ask box. The reference episode is
  «المد والجزر» (videos/tides). Built on videos/_templates/sketch. Use when the user says "اسكتش", "بأسلوب الاسكتش",
  "زي فيديو المد والجزر", "بالرسم الهندسي", "زي طب إزاي" or "sketch style".
---

# «إيه الحكاية؟» — the «اسكتش» style

**Reference before every drawing (the user's rule for every skill):** before you draw any object, body part, machine, place or scene, look it up in `videos/_reference/README.md` (a subject index of the 34 reference videos and of our own episodes), open the frames that show it and see how it was cut open, labelled and framed. Then draw it in this skill's own style. Never copy a drawing.

**The user named this style «اسكتش»** and locked it after «المد والجزر». Use the same drawings, narration and sounds in
every episode.

**Locked by the user after «لو حد شرق قدامك» (`videos/choking/`), for every sketch episode from now on:**
1. **The drawing style of that episode.** People are drawn only with the shared person kit `videos/_templates/people/person.js`
   (section 3; the user's rule for every skill).
2. **No background music.** Not the music box, not any other bed. The sound is the narrator plus sound effects only.
   The one exception is the user asking for music in a specific video (section 5); it doesn't carry over to the next one.
3. **You make the sound effects** from the kit, the episode's own clips and `audio/sfx.py`'s synthesized ones. When a moment
   needs a real recording the kit doesn't have, ask the user for it by name with Pixabay search terms; they fetch it.
4. **Always finish with the reel cover and the titles** (section 7), without being asked: TikTok, Instagram (shared to the
   Facebook page) and YouTube Shorts. It copies the look, pacing and narration of the «طب إزاي؟» series: 20 reference videos, measured in
`videos/_reference/tabizzay/STYLE.md`, with contact sheets, motion strips and transcripts. We make it under our own name.

**People move from real videos, always (the user's rule, December 22 2026):** every acted gesture (reach, eat, sit, open, carry…) comes from a real person filmed doing it, measured and played on the person kit with `MOCAP.pose()`, never guessed. Take a clip from `videos/_templates/people/mocap/clips.js`, or find a real video, measure it and add it: the steps are in «Real movements», `videos/_templates/people/README.md`. Send a short motion test before the full render.

**Every face seen close is the portrait (the user's rule, December 30 2026, after «الروج الأحمر»: «ثبّت القاعدة بتاعة الرسم، لوحة الشخصيات دي، لكل الفيديوهات»):** a face big enough to read its eyes or lips is drawn with `PORTRAIT` (`videos/_templates/people/portrait.js`), locked look `videos/red-lipstick/review-face.jpg`; a face it doesn't have yet (a man, a child, an older person) is measured from at least eight real photos with `portrait/measure.py`, never invented. Whole bodies stay with the person kit. See «Faces seen close» in `videos/_templates/people/README.md`.

**The locked drawing look (the user's rule, December 17 2026):** the «البروتين» drawings, `videos/keratin-hair/review-drawings.jpg`, are the level every drawing in this skill must reach. Open that sheet and read «The «البروتين» look» in `videos/_templates/DRAWING.md` before drawing: the hook rebuilt from a real photo with over-the-top detail, hair strand by strand with a soft sheen (`lock()` in `videos/keratin-hair/sketch/draw2.js`), real tools traced with every part, real objects for comparisons, everything shaded, people from the person kit. Start the review sheet from `videos/keratin-hair/sketch/` (`review.html`, `panels.js`, `shot.js`), in this skill's own style.

**Drawn from real photos, moving from real videos (the user's rule, December 23 2026):** «هوا سام», `videos/cairo-smog/review-drawings.jpg`, is the second locked reference (a city, vehicles, smoke, the inside of the body, people). Follow «From real photos and videos, step by step» in `videos/_templates/DRAWING.md`: two real photos of each exact thing, movements of people and things measured from real videos, a numbered list to the user for what cannot be found, sources in `refs/SOURCES.md`, then the review sheet and a motion test before the render.

**Fixed for every video (the user's rule after «مكبس الرموش», `videos/lash-curler/`), read `videos/_templates/DRAWING.md` before drawing anything:**
1. **Drawing method:**
   - Draw every thing (object, body part, machine, place, person) from real pictures you find first.
   - Trace the real outline; never use stand-in boxes or tubes.
   - Draw every inner detail the photo shows.
   - Shade it all so it looks solid (gradient volume, edge filter, hatched shade band, cast shadow, shine), sharp at 1080×1920,
     and keep living things moving a little.
   - Keep one drawing module per episode, with states as options.
   - Send the user a review sheet of the key drawings and wait for their OK before the shots and the render.
   - Do all of this without being asked, in this skill's own style.
2. **The link-in-bio hook in the middle of every script:**
   - The line is «ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.» (feminine when the script speaks to a
     woman: «ولو عايزة تعملي… دوسي…»).
   - Place it after the first big explanation, and come back to the topic on the next line.
   - On screen: the drawing blurs, a hand raises a phone with the channel's profile, a finger taps «اللينك في البايو», then
     the blur clears. Use `LINKHOOK.frame()` from `videos/_templates/link-hook/hook.js`, with the canvas size `w`/`h`.
   - Add a whoosh in, a pop per tap and a whoosh out in `cues.js`.

**Locked by the user after «الولادة الطبيعية ولا القيصري؟» (`videos/birth/`), for every video from now on, in this skill and every
other («صبّت طريقة الرسم دي وطريقة الكتابة على الصور بالعربي والانجليزي»). Open `videos/birth/stills/sheet1–3.png` and
`videos/birth/sketch/shots.js` before drawing, and make the new episode look like them:**
1. **Solid, clear drawings.** Every part is traced from a real picture, filled, then given volume with `vol()` / `solid()`:
   the gradient plus the «solid» edge filter (template.html; a soft shade inside the lower-right edge and a light inside the
   upper-left one), which the template now lays on every `vol()` and `solid()` by itself. Thick ink outlines, inner detail
   drawn (fibres, folds, hatching on the shade side). Never a flat shape with no volume.
2. **Arabic labels on the drawings:** leader-line `label()` (dot on the part, line, name) in Noto Sans Arabic 700, 21–26 px,
   coloured like the caption key word, with the paper halo the template now draws round every label so it reads over the
   drawing; labels on the side with room so no name runs off the panel; `tag()` boxes for a hormone, a number or a warning.
3. **Captions under the rule:** one short Arabic chunk at a time (Noto Sans Arabic, key words in colour) and the English line
   under it from `en.txt` (slate blue Noto Sans, key words starred into the Arabic key colour), exactly as in the birth video.
4. **The camera:** still on the drawing, then the «طب إزاي؟» fly in onto the part being talked about (`holdFly`, `camPath`
   in the template). Any shot that would stand still more than ~2 s gets a fly, and the opening card shows its picture from
   frame one, so `qa.py --steady` passes the first time.
5. **Shading on everything, always (the user's rule: «أي صورة بترسمها تبان مجسمة»).** Shade each part by hand with
   `vol()` / `solid()` (the gradient: light top-left, dark bottom-right, a darker hatched band on the shade side) and the
   template's `autoShade()` puts the «solid» edge shading on every filled shape you forgot, in every frame, by itself (a clock
   face, a box, a ball, a tag). Only a flat chart or diagram is kept flat, by wrapping it in `<g data-flat="1">`. Look at the
   stills before rendering: if any part still reads flat, give it `vol()` and a shade band.
6. **Real pictures** only in two places: a small framed «الصورة الحقيقية» box beside the drawing, and, when the user asks
   for it, a vector picture with slight motion for a scene the sketch can't carry (the birth video's mother with the baby
   on her chest and the operating room).

**The reference episodes are `videos/tides/` (drawings) and `videos/laser-hair/` (the current pace: voice, short
cuts, steady frame, calm life, flies in and out).** The tides files: Start every new episode from a copy of these files:
- `script.txt` and `style.txt`;
- `sketch/episode.py` and `sketch/shots.js`;
- `cues.js` and `refs/SOURCES.md`.

The shared parts are in `videos/_templates/sketch/` (its README lists every helper). Talk to the user in Egyptian Arabic.

## 0. First question (every new topic)

Ask in one question: quick mode or full review (as in `.claude/skills/animation/SKILL.md`). For the tides episode the user
chose full review, because the drawings must look real. With full review you look at reference photos and frame strips,
and fix them.

## 1. Script → `videos/<slug>/script.txt`

**Length:** about 25–27 lines and 230–260 words (the faster «الليزر» pace: 238 words came out 1:25 after tightening).
Captions in short chunks: `"chunk": 3.5` in `CFG`, and `SPLIT` for any chunk over 4 words. Add `"snap": True` so a chunk after a comma or a full stop starts exactly where the narrator starts again (reads `voice.wav`; first used in `videos/gunshot/`).

**The fixed spine:**
1. **Hook:** a fact from the viewer's own life, then its contradiction, spoken to «you», over 2–3 lines. These lines are
   the hook card. Example: «لو قعدت على شط البحر من الصبح لحد بالليل… / هتلاقي المية بتعلى… / ومن غير ريح ولا موج.»
2. **Promise:** «إيه الحكاية؟ هشرحهالك في دقيقة.»
3. **Optional rule:** «قبل ما نشرح محتاجين نوضّح قاعدة صغيرة… خليك فاكرها.», with one law.
4. **The steps:** each opens with a «طب…؟» question, then the answer, then a home analogy «زي…».
   **In the middle, after the first full step:** the link-in-bio line (box at the top), then «نرجع لـ…» (reference: lines 13–14 of `videos/lash-curler/script.txt`).
5. **«ونتيجة لإيه»:** what else drives it, and what changes it.
6. **The myth:** «وناس كتير فاكرة إن… لأ.»
7. **The recap:** «يعني من الآخر…» in 3–4 short clauses.
8. **The odd fact:** «والأغرب…»
9. **Sign-off:** «ودي كانت حكاية …»
10. **Last line:** «قولولنا، عايزين تعرفوا حكاية إيه المرة الجاية؟»

**Wording:**
- Numbers are words in the script and digits in the caption, set with `CAPTEXT` in `episode.py`.
- Short phrases; the template splits each line into caption chunks of about 5 words.
- Check every fact. Tell the user which ones are surprising and that they were checked.
- Run the script through the `humanizer` skill. Keep the series devices above word for word.
- Give the script in one copy-ready code block, then commit it.

**The channel watermark (fixed for every video, the user's rule):** «إيه الحكاية؟ | @eh.elhekaya99», small, just above the caption,
drifting slowly right and left. `build.py` adds it through `videos/_templates/watermark.py`; check in the test frames that it is
there, readable, and never over a face, a logo or a caption (move `top` in `watermark.apply()` if it is).

**English subtitles under the Arabic → `videos/<slug>/en.txt` (fixed for every video, the user's rule, look «A»).**
Right after the script, write one English line for each script line, in the same order: natural, simple English that
says what the line says (not word for word), *stars* round the key words (they take the colour of the Arabic key words),
`|` between caption chunks where the Arabic line has a SPLIT. The build reads it through `videos/_templates/en_subs.py` and shows it under the Arabic
in every caption chunk, the hook card and the promise (slate blue Noto Sans, smaller). The summary card (`CFG["outro"]`) is hand-written: put `<span class="en">…</span>` under each Arabic point there too; the ask box already has its English. A build without `en.txt` prints a warning: never render a video without it. Check a frame of every kind of card.

## 2. Voice

**Settings:** Puck, model `gemini-3.8-flash-tts`, temperature 1:

```
python3 ../tools/tts.py script.txt style.txt voice-raw.wav --voice Puck --model gemini-3.8-flash-tts
```

**The voice style is the «طب إزاي؟» pace (the user's rule after «الليزر», `videos/laser-hair/style.txt`):** a young,
upbeat creator talking to a friend, quick and punchy, very short breaths between sentences, a lift on every «طب…؟».
Measured on the user's reference (the gastric-bypass «طب إزاي؟» video): about 157 words a minute, median pause 0.17 s;
the speed you feel comes from the tiny pauses and the short caption cards, not from talking faster. The style text, with
the topic and the person spoken to filled in (`style.txt`). No Arabic words in it: in «الصوابع» two takes read its list of key words
aloud in the middle of the script:

```
Speak in casual Egyptian Arabic (Cairo dialect), like a young, upbeat science creator explaining to a friend <topic>. Energetic and clear, friendly peer more than lecturer, with a quick, punchy rhythm of about 160 words per minute, and exactly that one speed from the first word to the last: no sentence is read faster or slower than the one before it, the line about the link in the bio included. Keep pauses between sentences very short, just a quick breath, so each sentence flows into the next; never stop at commas. Keep exactly the same voice, pitch, energy, pace and Cairo accent from the first word to the very last one: the last sentence sounds as bright and playful as the first, and the voice never drops, calms down or turns formal in the middle. Every question gets a quick upward lift, then the answer follows right away. Stress the key word of each sentence. Make the opening line intriguing and the short question after the hook playful. Never use Modern Standard Arabic pronunciation; the letter qaf in everyday words is a glottal stop, the way Cairenes say it. Read only the script below, word for word, and add nothing.
```

- **Who is spoken to:** when the topic's audience is mostly women (laser, beauty, pregnancy…), write the script in the
  feminine (عملتي، إنتي، محتاجة، بتستني، بشرتك) and add to the style «explaining to a female friend (he addresses her in
  the feminine: …)». The narrator stays the male Puck voice (the user's choice). Draw the person as the kit's woman
  (`outfit: "woman"` / `"womanCasual"`).
- **One speed from the first line to the last** (after «غشاء البكارة»: the user heard the narrator speed up in the middle).
  The style text had asked for the link line as «a quick friendly aside, a little lower and faster»; the reader sped up by
  30 % two lines before it and stayed fast for 34 seconds. Never ask for a faster or slower line anywhere in the style
  text; ask for a warmer tone instead. `map_timing.py` ends with the speed check (`videos/audio/pace.py`, about 1 s). On
  `PACE: FAIL` make another take and put in only the bad lines from it, cut in the pauses, with the level and the tone of
  the neighbouring lines compared, before anything is drawn on the voice.
- **Tightening:** `tighten.py --max 0.2` (not 0.3), then `map_timing.py … --max 0.2`. Never speed the voice up.
- **One voice from start to end, checked before anything is built on it** (the user heard it in «الصوابع»: the pitch fell from
  170 to about 120 Hz at second 24): `python3 ../tools/voice_check.py voice-raw.wav`. On DRIFT record two more takes and keep the
  steadiest; never render on a drifting voice.
- **Check the take** by transcribing it (Gemini `gemini-3.5-flash` with the audio inline works when the whisper models
  are missing) and compare it with the script line by line. A take can open with a minute of invented talk made from the
  style text and only then read the script: cut that part off, or make another take.

**When the free quota is gone** (HTTP 429, it resets about 10:00 Cairo time): don't retry. Give the user the script and
the style above in two code blocks for Google AI Studio. Settings: Single-speaker, Puck, Temperature 1, WAV.

**Timing.** The whisper-small model for `align_asr.py` comes from Hugging Face; GitHub releases often answer 504 here.

```
M=<scratchpad>/asr/sherpa-onnx-whisper-small   # small-encoder.int8.onnx, small-decoder.int8.onnx, small-tokens.txt from huggingface.co/csukuangfj/sherpa-onnx-whisper-small
python3 ../audio/tighten.py voice-raw.wav voice.wav --max 0.2
python3 ../align_asr.py voice-raw.wav script.txt raw-timing.json --model $M --gap 0.08 --db -34
python3 ../map_timing.py voice-raw.wav raw-timing.json voice.wav timing.js --max 0.2 --tempo 1.0
```

- **Check the whole take with the stronger model** to catch invented sentences and misread numbers:
  `~/.cache/hyperframes/whisper/whisper.cpp/build/bin/whisper-cli -m ~/.cache/hyperframes/whisper/models/ggml-large-v3-turbo.bin -l ar` (16 kHz mono).
- **Fix line boundaries by hand** in `raw-timing.json` where whisper-small drifts. Tides: line 23 started 0.7 s early.
- **Never speed the voice up.** Tightening the pauses is all.
- Tell the user any second that needs their ear (tides: «4 سنتي» heard as «4 سنة»).

## 3. Drawings: real shapes, the reference's hand

- **Research first.** Look at real photos of the objects (Wikimedia Commons, one request at a time, User-Agent with the
  repo URL). Look at the matching reference sheet in `videos/_reference/tabizzay/sheets/` as well. Note the sources in
  `refs/SOURCES.md`.
- **Globes use real coastlines.** `globe(cx, cy, r, lon, lat, {dot})` projects Natural Earth through `lib/geo.min.js`, which
  loads by default. It draws:
  - pale blue ocean, olive land and a graticule;
  - a hatched night side and a thin atmosphere ring.

  `lat ≈ 72` is the view from above the North Pole. Use it whenever the Earth turns.
- **Choose the view that shows the change** (the user's rule):
  - a level going up and down (sea, water in a tank, a fill) is drawn **from the side, at eye level**, as a cut through
    the ground. Not from above, where it doesn't show. Tides: `beachSide()` has the sand bed with layers, the sea climbing
    the slope, wet sand, a pier in profile, a tide staff and a boat aground or afloat;
  - machines, rooms and cities are **isometric or three-quarter**;
  - things with insides are **cut-aways**;
  - waves and graphs are **flat side views**.
- **The look.** All of it is in the template and the helpers.
  - **Colours:**
    - paper `#eee5d0` with a faint grid, ink `#2a2016`;
    - accents only on what is being said: orange `#bd552f` for action, heat or the key number; olive `#5e653a` for the
      named part; slate blue `#4a6f8a` for water, air or the term;
    - muted body colours.
  - **Lines and fills:** ink lines 1.5–2 px, fills with **volume** (below), hatching on the shade side, no cartoon faces.
  - **Framing:** close-ups that the panel edge crops.
  - **Marks:**
    - leader-line labels (`label`);
    - a framed analogy thumbnail in a corner (`iconBox`);
    - ✗ / ✓ (`cross`, `check`);
    - big serif numbers that count up (`count`, `bigNum`, `numBox`);
    - Arabic words in a box (`tag`);
    - dimension lines (`measure`).
- **People: the shared person kit, always** (the user's fixed rule after the person demo, for every skill). Load
  `videos/_templates/people/person.js` (the template's `build.py` always loads it) and read its `README.md`. `PERSON.front()` gives the front or three-quarter view,
  `PERSON.side()` the profile, for walking and for lying flat on the back with `rot: -90`.
  - **Real proportions:** the wrist sits at the top of the thigh and the fingertips at mid-thigh.
  - **Flowing limbs:** each limb is one outline with the joints hidden inside it, never circles. A reaching arm is
    straight (`straight: true`).
  - **Hands and face:** five-finger hands with nails, in the right pose. The face shows every reaction.
  - **Shaded and solid:** the kit shades every man and woman itself (light top-left, shade bottom-right on each limb,
    the head and the trunk), front and side. Leave it on; `vol: false` only for a tiny silhouette.
  - **Placing him:** put hands on the real spot (forehead, throat, belly). Furniture is to the same scale. Keep him
    breathing and blinking.
  - **Clothes follow the topic:** dress every person for who they are in this video with `outfit` (presets `home`,
    `casual`, `office`, `doctor`, `worker`, `pilot`, `chef`, or your own parts and colours; see
    `videos/person-demo/outfits.html`). Add a missing outfit to the kit, front and side.

  The old flat salmon `fig()` from `videos/choking/` is retired for new episodes. A body cut (throat, lungs) still uses
  the real anatomy from a reference picture (`throat()` in `videos/choking/sketch/shots.js`), placed in or beside this person.
- **Draw as close to the real thing as possible (the user's fixed rule after «الولادة», approved on the 20 s sample;
  don't wait to be told "more detail" again).** For every object, organ, machine or animal:
  1. **Find real images** of it (a real photo and a labelled diagram, e.g. Magnific `stock_search`), save them in the
     episode's `img/` (originals gitignored) and note them in `refs/SOURCES.md`.
  2. **Trace the outline** from the real image: `python3 ../../_templates/sketch/tools/trace.py IMG --box … --color …
     --n 60 --out part.json --grid grid.png`. Draw it with `CRd(pts, true)` / `solid(pts, fill)`: a smooth curve through the
     traced points, never boxes, circles or tubes standing in for a real shape.
  3. **Put in every real inner detail**, placed by reading the `--grid` close-up: e.g. a vertebra has its spongy body,
     the disc, the arch and spinous process; a uterus its muscle wall with fibres, lining and fluid; a placenta its lobes
     and vessels; a cord its jelly and three twisting vessels; a baby its curled real pose, a thigh, knee, foot with toes,
     a fist with fingers, a face with a closed eye, nose, lips, ear. Limbs taper and bulge like real ones, never pipes.
  4. **Give every part volume:** `solid()` or `vol(pts, "vol" | "volSoft" | "volIn")` (light from the top-left, shade
     on the bottom-right, from the template's gradients), plus `shadeBand()` hatching clipped (`clipPts`) to the shade
     side, and a shine on wet or glossy parts. Nothing flat.
  5. **Keep living things moving a little** (`alive(t, seed, amp, speed)`): a body or organ that breathes, a baby that
     turns and kicks, a cord that sways, specks drifting in a fluid. Never a frozen picture of something alive.
  6. **Check it beside the real image** (a preview page and a screenshot) before building the shots. The reference:
     `videos/birth-sample/sketch/draw.js` (`pregCut`, `spine`, `placenta`, `cord`, `baby`, `pelvis`).
- **Shots:** one `shot()` per idea, usually per line, sometimes per caption chunk (`[line, chunk]`).
  - Transitions: `tr: "fade"`, or `"in"` / `"out"` when the camera flies into a detail or pulls back. There are no hard cuts.
  - `hud(from, to, draw)` holds a dial, chip or checklist over several shots.

## 4. Motion (qa.py must PASS)

- **The frame never shakes (the user's rule after «الليزر», viewers said the left-right drift tired their eyes).** The template
  no longer drifts or sways. Never add a sine drift, sway or wobble to the camera or a card again.
  The bumper's push-in and sweeping stopwatch hand, the end-card and the card crossfades stay.
- **Camera = the «طب إزاي؟» move** (measured frame by frame in the gastric-bypass reference): one drawing stays on screen
  for several lines and the **frame holds dead still** (0.0 % zoom, 0 px pan) while parts appear, take colour and pulse;
  then the camera **flies** in one eased slow-fast-slow move of **about 1.8 s** onto the part being talked about
  (zoom ×1.2–2.4, with a pan toward it), holds still again, and later flies back out (×0.4–0.8). Moves alternate in / out
  about every 4–10 s; in between, the caption card and small details change every 1.5–3 s. Chips and labels (HUD) stay
  fixed on top while the camera moves. Use `fly([cx,cy,z], [cx,cy,z], 1.8)` and `still(cx,cy,z)` in `_helpers.js`;
  crossfade to a new drawing (`tr: "fade"`) only when the subject really changes.
- **Short cuts (same rule):** like the «طب إزاي؟» reference, change the shot every 1.5–3 s: split each line into 2–3 shots
  on its caption chunks (`[line, chunk]`), and keep caption chunks to 2–4 words. Tighten the voice to `--max 0.2`.
- **How much life (the user chose test A after «الليزر», measured against the «طب إزاي؟» reference):** calm, and only
  on what the narrator is talking about: light particles running down a beam, blood running in a vessel, heat running
  down a hair, a glow that breathes, hairs or leaves swaying a little, a blink. Never busy motion everywhere (test B,
  three times the reference's motion, was turned down: it tires the eye the same way the drift did). Measured on the
  same metric as qa.py: the reference is still 46 % of the time (median change 0.29, longest hold 4.6 s); test A was
  still 40 % (median 0.37, longest 1 s). Aim there.
- **qa.py and stills.js for a sketch episode:** `python3 qa.py out.mp4 --steady` (a still stretch may last up to 5 s, stills
  up to half the video) and `node tools/stills.js <index.html> 0 <duration> 5`. Fix any hold longer than 5 s; holds under
  that are the style. Without `--steady` the old drifting-camera rule (0.75 s) still applies to the other skills. The tides fixes, any of which works:
  - balls bob and arrows pulse;
  - globes turn about 1.6°/s, or 22°/s for the polar spin;
  - bulges breathe;
  - waves run at about 48–70 px/s;
  - a moving wave line goes over a static arrow.
- **Before every render** run `node tools/stills.js <abs index.html> 0 <duration> 5`. It uses qa.py's own metric over the
  full frame. Fix every hold over 5 s (the steady-frame limit). A failed 20-minute render costs far more.
- Check frames with `node tools/strip.js <abs index.html> out.png 6 <times…>` and look at them (full review).

## 5. Sound

**The kit is in the repo:** `videos/_templates/sketch/sfx/` (committed at the user's request, about 11 MB). `cues.js` finds
a clip in the episode's own `sfx/` first and then in the kit, so a new episode needs nothing copied. **You make the sound
effects.** Ask the user only for real recordings the kit doesn't have (a cough, a cork, a siren…): one table of the moment,
the sound and Pixabay search terms, sent once the picture is done and before the final mix. Their clips go in
`<episode>/sfx/` as `px-<name>.mp3` and are committed, so nobody asks for them again. Measure each clip's clean part with
`silencedetect`, slice it in `rec()`, and credit it in `refs/SOURCES.md`. Every clip still has a synthesized stand-in.
`videos/choking/cues.js` shows recordings timed to the drawing (one blow per beat, a breath per thrust).

| file | Pixabay title (the one the user picked) | slice | use |
|---|---|---|---|
| px-swipe | Paper Flipping (koiroylers 351981) | 0.60–1.02 s | every shot change |
| px-paper | Paper Slide Short (oxidvideos 478835) | 0–0.5 s | a card laid down, the ask box |
| px-pencil-scribble | Pencil on Paper Scribble 2 (68772) | 0.75–1.5 s | ✗ / ✓ |
| px-ding | Minimal Ding SFX (virtual_vibes 383725) | 0.1–1.5 s | a key number lands |
| px-clock-ticking | Clock Ticking Down (Dragon Studio 376897) | ≤ 8.6 s | time |
| px-space-drone | Industrial Pulse Drone (27456) | very low | globes, space |
| px-ocean-waves | Ocean Waves (Dragon Studio 376898) | 0.2–22 s | sea |
| px-water-rush | Above Rushing Water (61158) | from 3 s | water moving |
| px-wind-gust | Wind Gust (Dragon Studio 386158) | 0.25–4.76 s | wind |
| px-music-box (source) → px-music-soft | **Mysterious Music Box – The Midnight Hour** | whole | music, **only when the user asks** |

**Sound without asking: sound effects only (the user's fixed rule, for every video in every skill).** Without the user's
permission you may add only sound effects (swipes, ticks, dings, whooshes, and effects you synthesize such as a buzz).
Never add background music of any kind (a kit track, a synthesized bed, a generated or licensed track) unless the user
asks for it for that video; asking once does not carry over to the next video. `videos/audio/sfx.py` leaves all music
out unless run with `--music`, so pass that flag only when the user asked.
- `sfx.py` leaves all music out by default (it prints «music off»). Don't pass `--music`.
- Only when the user asks for music in a given video: run `sfx.py` with `--music`. `cues.js` then adds the kit's
  `px-music-soft.mp3` at gain 0.42 (about 22 dB under the narrator; 153 s long, no loop needed under about 2:30).
- Asking for music once does not carry over to the next video.

**Cues.** Start from `videos/_templates/sketch/cues.js`. It already places these:
- the hook chime;
- the bumper ticks;
- a flip for every shot change;
- the summary-card build;
- the ask box.

It holds no music unless `sfx.py` is run with `--music`.

Add one or two sounds per line matched to what moves (`lab`, `ding`, `scribble`, `paper`, `sea`, `drone`; see
`videos/tides/cues.js`), then:
`node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/<slug>-mix.wav`.

Credit every clip in `refs/SOURCES.md`.

## 6. Render and QA (in the background, about 20 minutes for a 106 s video)

```
TAIL=3 node render.js $PWD/<slug>/sketch/index.html <mix.wav> <scratchpad>/<slug>.mp4
ffmpeg -y -i <mp4> -c:v copy -af "volume=1.6dB,alimiter=limit=0.6:level=false:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 <fixed.mp4>
python3 qa.py <fixed.mp4> --steady
```

- **QA must say PASS** with `--steady`: no hold over 5 s, stills under half the video, loudness about -14/-15 LUFS.
- **Send the video** with SendUserFile under an Arabic name, e.g. `<الموضوع>-إيه-الحكاية.mp4`.
- **Code:** commit and push it. Keep the mp4 and the mix in the scratchpad.
- **A sound-only change** doesn't need a render: remux the new mix onto the video with the same audio chain.
- Without music the mix sits about 1.5 dB lower, hence `volume=1.6dB` before the limiter (choking: -15.3 LUFS, PASS).

## 7. Cover and titles (always, right after the video)

**Cover text, in every skill and on any picture (the user's fixed rule after the birth cover):** the text layout and fonts of `brand/eh-elhekaya/cover-text-template.html` (copy it; its comment lists every size and place): a dark pill «إيه الحكاية؟», the headline on one line in Lalezar, white with the key words yellow, one yellow Lalezar line under it, the picture right under that, a big Lalezar line near the bottom and a white rounded box with the punch line, dark bands top and bottom. Headline and subject inside y 120–805 (Instagram grid and TikTok picker both show it). This replaces any other cover-text font or position given below; the picture itself still follows this skill.

Send the cover and all the titles together with the finished video, in the same reply, without being asked and without
waiting for recorded sounds (the user confirmed this again after «لو عربيتك وقعت في المية»). Sounds can be swapped in
later by a remux; the cover and titles don't change.

**Cover.** Copy `brand/eh-elhekaya/cover-choking-tiktok.html` to `cover-<slug>-tiktok.html`. It loads the episode's
`timing.js` and `sketch/scenes.js` and draws with the episode's own helpers. The layout is full bleed, 540×960 (1080×1920
at 2x):
- **Background:** dark slate `#1b1d22` with a faint grid, and one warm yellow glow behind the main drawing.
- **The drawing:** the main drawing big in the middle, showing the move or the mechanism the video teaches.
- **Inset and tags:** one magnified inset circle on the key detail, ringed in orange, and one or two tags with the key
  numbers.
- **Fades:** dark at the top (0–300) and the bottom (680–960).
- **Text:** all Noto Sans Arabic.
  - «إيه الحكاية؟» 15px at the top (y 132);
  - the hook 900 40–42px in white (y 154);
  - a yellow 800 24px sub-title (y 210);
  - the punch line at y 722, 34px, with the number in yellow and a grey second line.
- **Safe area:** everything that matters stays inside y 120–840, which is also Instagram's 3:4 grid crop, and the text box
  is `left: 24px; right: 64px`.

Shoot it with `node videos/tools/cover.js <abs html> <abs brand/eh-elhekaya/tiktok-cover-<slug>-1080x1920.png>`. Look at it
and check that the inset doesn't hide a face or a hand. Then commit and send it.

**Titles** (Egyptian Arabic, run through the `humanizer` skill, each in its own code block):
- **TikTok:** 3 hook titles to choose from, then a description with the steps or the key fact and hashtags, `#إيه_الحكاية`
  first.
- **Instagram Reel, shared to the Facebook page: one caption for both** (the user's rule, see `CLAUDE.md`):
  - 200–400 characters in all, hashtags and credit lines included (count them): a short hook, the key steps or facts on
    their own lines, a real question about the topic at the end and 5 hashtags at most;
  - never a separate Facebook description, and nothing for the user to Edit there after publishing;
  - a short question to pin as a comment, different from the caption's;
  - in both: no emojis, and never a request for a like, a share, a save, a tag or a vote.
- **Closed captions, every video:** `python3 videos/tools/srt.py videos/<slug>` writes `captions-ar.srt` and `captions-en.srt` from the
  script, timing.js and en.txt; send them with the video. Facebook counts only uploaded captions (Edit → Captions → Upload), not the text
  burned into the picture; YouTube takes them under Subtitles.
- **YouTube Shorts:** one title ending in `#shorts` and a two-line description.

**Posting steps.** Remind the user briefly how to post:
- **TikTok:** title, then description and hashtags in the caption; cover from the image; no ads disclosure; turn on the AI
  label and high-quality upload.
- **Instagram:** Reel; cover from the camera roll (the 3:4 crop is safe); Share to Facebook, choosing the channel's page;
  AI label; highest quality.
- **Facebook:** don't upload it to the page again.

The older «الرسم الهندسي» build (`videos/_templates/diagram-v1/`, `videos/xray-diagram/`) stays only for the X-ray video.
