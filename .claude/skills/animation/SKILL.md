---
name: animation
description: |
  Make an «إيه الحكاية؟» explainer video in the "animation" (cartoon-panel) style, end to end: script, voice
  settings, reference research, 25–29 animated shots, sound effects, 1080×1920 60fps render, QA, full-bleed reel cover and
  TikTok/Facebook/YouTube Shorts titles. This is the default for every new video (built like the Suez Canal tunnel video). Use when the user says "بطريقة الانيميشن", "بالانيميشن", "الأسلوب الكارتون",
  "animation style", or asks for a new «إيه الحكاية؟» video without naming another style.
---

**The look of «الولادة» (`videos/birth/`) is locked for every video in this skill too (the user's rule):** drawings as solid and
clear as there (real traced shapes, every part shaded so it looks solid: gradient volume plus the «solid» edge filter, thick ink lines, inner detail; nothing left flat), Arabic names on
the drawings with a halo so they read, and the Arabic caption with the English line from `en.txt` under it. See the list
«Locked after الولادة» in `.claude/skills/sketch/SKILL.md` and `videos/birth/stills/sheet1–3.png`; draw it in this skill's own style.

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

# «إيه الحكاية؟» — the animation (cartoon-panel) style

**Reference before every drawing (the user's rule for every skill):** before you draw any object, body part, machine, place or scene, look it up in `videos/_reference/README.md` (a subject index of the 34 reference videos and of our own episodes), open the frames that show it and see how it was cut open, labelled and framed. Then draw it in this skill's own style. Never copy a drawing.

**This is the channel's fixed way of making every new video** (the user's decision): the cartoon panel, built like the
Suez Canal tunnel video. The reference build is `videos/tbm-tunnel/cartoon/` («مين حفر نفق القناة؟», 29 shots, 1:56) and
its cover `brand/eh-elhekaya/cover-tbm-tunnel-tiktok.html`. Start every new video from a copy of them. Older builds in the
same style: `videos/gps-traffic/cartoon/`, `videos/lcd-tv/cartoon/`, `videos/offshore-oil/cartoon/`, `videos/elevator/cartoon/`,
`videos/submarine/cartoon/`.

Use another style only when the user names it (the other styles: `.claude/skills/sketch/` «اسكتش» (the «طب إزاي؟»-style paper sketches, reference episode «المد والجزر») and `.claude/skills/law/` «لو», the build-along style of the nuclear shelter video). Remotion 3D (`remotion/src/lightning/`, `remotion/src/rainbow/`) renders on
the CPU here (no GPU) and takes about 40 minutes a video against about 15 for the cartoon panel, so never pick it on your own.

Talk to the user in Egyptian Arabic. Work in this order, end to end; the voice is generated here (section 2).

**Ask before every new topic (the user's rule, to save usage limit):** when the user names a new video, ask in one short
question whether to run it in quick mode or with the full checks. Quick mode is the default the user asked for:
- no motion check (`tools/motion.js`) and no fix-and-retry loops for stills;
- no contact sheets, frames or other screenshots looked at during the build (no image review);
- still run the NaN/error check (text only) and `qa.py` on the final video (numbers only, don't open its sheet); if QA fails,
  tell the user and ask before re-rendering.

## 1. Script → `videos/<slug>/script.txt`

- 25–29 lines, one sentence per line, about 230–280 words → 1:40–2:00 of voice (the tunnel video: 29 lines, 274 words, 1:56).
- Casual Cairo Egyptian Arabic, warm and curious. Check spelling carefully (e.g. «آلاف الأطنان», «أسطوانات», «المية»).
- Fixed shape:
  - line 0: a hook about something the viewer sees or uses every day;
  - lines 1–2: the puzzle as questions;
  - line 3: exactly «إيه الحكاية؟ هشرحهالك في دقيقة.» (in a فصحى video: «ما الحكاية؟ سأشرحها لك في دقيقة.», see section 2);
  - lines 4–22: the explanation, one idea per line, with real numbers and one surprising fact or story;
  - line 23: the payoff that ties back to the hook;
  - line 24: exactly «قولولنا، عايزين تعرفوا حكاية إيه المرة الجاية؟».
- Write numbers as words when the voice must say them («تسعة وتسعين», «ألفين وعشرين»); English terms stay
  Latin (GPS, LCD, 4K).
- Verify every fact. Tell the user which facts are surprising and that they were checked.
- Run the script through the `humanizer` skill before showing it (the user asks for this every time), keeping lines 3 and 24
  word for word. Give the script in one copy-ready code block.
- Commit the script, then give the user the voice settings below (the Style text in its own code block).

**The channel watermark (fixed for every video, the user's rule):** «إيه الحكاية؟ | @eh.elhekaya99», small, just above the caption,
drifting slowly right and left. `build.py` adds it through `videos/_templates/watermark.py`; check in the test frames that it is
there, readable, and never over a face, a logo or a caption (move `top` in `watermark.apply()` if it is).

**English subtitles under the Arabic → `videos/<slug>/en.txt` (fixed for every video, the user's rule, look «A»).**
Right after the script, write one English line for each script line, in the same order: natural, simple English that
says what the line says (not word for word), *stars* round the key words (they take the colour of the Arabic key words),
`|` between caption chunks (not needed here: the whole line shows). The build reads it through `videos/_templates/en_subs.py` and shows it under the Arabic
under the caption line in light slate blue (yellow key words), set by `videos/monorail/cartoon/` (copy its `build.py` and `template.html`). A build without `en.txt` prints a warning: never render a video without it. Check a frame of every kind of card.

## 2. Voice (generated here with the Gemini TTS API: the user's choice)

**Generate it yourself; don't ask the user to record it.** The Gemini API key is added by the environment's network secret
(header `x-goog-api-key` for `generativelanguage.googleapis.com`), so never read, print or store it. Write the Style text
below into `videos/<slug>/style.txt`, then:

```
python3 ../tools/tts.py script.txt style.txt voice-raw.wav --voice Puck --model gemini-3.8-flash-tts
```

- Voice **Puck**, model **gemini-3.8-flash-tts** (the user compared it with 2.5 Flash and chose it), **temperature 1**,
  the full Style text sent before the script (as AI Studio does). The Pro TTS model needs billing on the user's project.
- `--lines 0-3` makes a short sample if the user wants to hear the voice first. A 429 means the free daily quota ran out:
  tell the user; don't retry in a loop.
- If the API key is missing (HTTP 401/403), fall back to the user recording it in Google AI Studio with the same settings.

The settings the user uses in AI Studio (and the fallback):

- Single-speaker, **Temperature 1**, download **WAV**.
- Style text (fill in the topic and 2–3 key words):

```
Speak in casual Egyptian Arabic (Cairo dialect), like a friendly YouTuber revealing a surprising secret about <topic>. Warm, confident and curious, with real amazement on the surprising facts and numbers. Natural, relaxed conversational speed, not rushed. Take a short natural breath between sentences, and don't stop at commas. Read "<LATIN TERMS>" as English letters. Emphasize key words like <word>, <word>, <word>. Make the opening line intriguing and the question "إيه الحكاية؟" playful. Never use Modern Standard Arabic pronunciation; pronounce ق as a glottal stop like Cairenes.
```

For a video in Modern Standard Arabic (فصحى, to reach the wider Arab world; first used for `videos/sheikh-jaber-bridge/`),
use the same voice settings with this style text, line 3 «ما الحكاية؟ سأشرحها لك في دقيقة.» and the last line
«أخبرونا، ما الحكاية التي تريدون أن تعرفوها في المرة القادمة؟» (the brand «إيه الحكاية؟» stays on screen):

```
Speak in clear, warm Modern Standard Arabic (فصحى) with correct classical pronunciation, like a friendly documentary YouTuber revealing a surprising secret about <topic>. Warm, confident and curious, with real amazement on the surprising facts and numbers. Lively, brisk conversational pace, a little faster than a documentary narrator, never stiff. Take a short natural breath between sentences, and don't stop at commas. Make the opening line a gripping hook, almost a whisper of disbelief. Emphasize key words like <word>, <word>, <word>. Make the question "ما الحكاية؟" playful. Pronounce ق as a true qaf and keep the case endings light and natural.
```

- Natural speed only. Never speed the voice up with atempo (the user rejected fast narration). If the voice is too long,
  shorten the script and generate it again. فصحى is read slower: aim for about 260–280 words.
- **Check every take before using it.** At temperature 1 the model sometimes adds sentences that are not in the script
  (the bridge video got 20 s of invented text). Run `align_asr.py` on the take and compare each line's heard text with
  the script; a line that heard far more words than it has is invented text, so throw the take away and generate again.
- AI Studio delivers 24 kHz audio. `audio/sfx.py` resamples it to 48 kHz with soxr; never with linear interpolation, which
  mirrors the top octave into 12–24 kHz and makes the narrator sound "re-recorded" (the user heard it).

## 3. Reference research (real shapes, so drawings are realistic)

- Look at real photos of the main objects before drawing (devices, vehicles, machines, apps, satellites…).
- Wikimedia Commons API, with an identifying User-Agent that includes the repo URL, **one request at a time with
  long sleeps**; download thumbnails from `upload.wikimedia.org/wikipedia/commons/thumb/.../960px-...`
  (`thumb.wikimedia.org` is blocked).

```
UA="EhElhekayaRefBot/1.0 (https://github.com/minaawad99/claude-todo-demo) curl/8"
curl -s -A "$UA" "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=<query>&prop=imageinfo&iiprop=url&iiurlwidth=960"
```

- Put downloads in their own scratchpad folder; build a contact sheet and view it; note in
  `videos/<slug>/refs/SOURCES.md` what each drawing took from which photo (visual reference only, never reused).
- If Commons answers 429 / "too many requests", stop, wait, try once later. If it stays blocked, say so plainly
  and draw from known real shapes. Other hosts must be on the environment's Allowed domains list (suggest
  `images.nasa.gov`, `images-api.nasa.gov`, `www.gps.gov` when relevant). YouTube is for looking only, never downloading.

## 4. Audio pipeline (in `videos/<slug>/`)

```
cp <upload>.wav voice-raw.wav
M=<scratchpad>/asr/sherpa-onnx-whisper-small        # k2-fsa/sherpa-onnx GitHub releases: sherpa-onnx-whisper-small.tar.bz2
python3 ../audio/tighten.py voice-raw.wav voice.wav --max 0.3
python3 ../align_asr.py voice-raw.wav script.txt raw-timing.json --model $M --gap 0.08 --db -34
python3 ../map_timing.py voice-raw.wav raw-timing.json voice.wav timing.js --max 0.3 --tempo 1.0
```

Read the heard-text column line by line. If a number or word sounds wrong (e.g. «30» for «ستين»), tell the user
which second to listen to.

## 5. The look (fixed)

The page is 360×640 CSS px, rendered at 1080×1920:

- a black frame;
- the title in **Noto Sans Arabic 900** (white, 28px), a yellow sub-title under it in Noto 800 (18px). Never Aref Ruqaa:
  the user asked for Noto in the video title and on every cover;
- **one 16:9 animated panel** (SVG viewBox 640×360) at top 196px;
- under the panel, captions in Noto Sans Arabic 20px that reveal word by word with the voice; keywords are yellow (`K` in `build.py`);
- the «إيه الحكاية؟» brand at the bottom.

Drawing language (`_helpers.js`):

- **Characters:** the page copied from `videos/tbm-tunnel/cartoon/` already loads `../../_templates/people/person.js` before
  `scenes.js`; draw every person with `PERSON.front` / `PERSON.side`, never with an older figure function from the copied
  episode. **People: the shared person kit, always** (the user's fixed rule for every skill): every human is drawn with `videos/_templates/people/person.js` (read `videos/_templates/people/README.md`; demo `videos/person-demo/`). Use `PERSON.front()` for the front or three-quarter view and `PERSON.side()` for walking and for lying flat (`rot: -90`). It keeps real proportions (fingertips at mid-thigh), flowing limbs with the joints hidden in one outline, straight reaching arms, five-finger hands with nails, and a face that acts. Add a missing pose or costume to the kit; never draw a person another way. Set its moods with the face options (happy, shock, dizzy, worry…). A mascot (oil drop, pixel, phone) may stay a cartoon. The old ball-head characters are retired. **Clothes follow the topic:** dress every person for who they are in this video with `outfit` (presets `home`, `casual`, `office`, `doctor`, `worker`, `pilot`, `chef`, or your own parts and colours; see `videos/person-demo/outfits.html`). Add a missing outfit to the kit, front and side.
- **Labels:** brush-swash tags that pop in.
- **Backgrounds:** sky, clouds, city, grass, plus film grain. Objects use gradients so they read as 3D.
- **Realistic objects:** each is a function drawn from the real shape in the reference photos (layout, colours, parts).
- **Openings:** open on the real thing the viewer knows (e.g. the actual app on a phone in a hand, the TV in a living room), then pull back into the explanation.

## 6. Build (copy `videos/monorail/cartoon/` → `videos/<slug>/cartoon/`)

`videos/monorail/cartoon/` is the tunnel build with the Noto title and the long-caption rule already in `template.html`
(captions over 72 characters drop to 17px); start from it.

- `template.html`: set the `<title>`, `.title` and `.sub`; add any gradients the new objects need.
- `shots.js`: new drawing pieces at the top, then exactly one `shot(line, cam(u, d), draw(u, d, t))` per script line.
  - `u` is the time into the shot, `d` its length and `t` absolute time;
  - `cam` returns `[x, y, zoom]` in the 640×360 world;
  - keep `window.__panel` as it is: a circular drift that never stops, plus a small tilt;
  - export the parts the cover needs on `window.__parts`.
- `build.py`: set `K` (keywords per line). Run `python3 build.py` → `scenes.js` + `index.html`.
- Long script lines (more than 13 words) get a 17px caption so they don't wrap into the brand mark (see `template.html` in `videos/bridge-water/cartoon/`).
- Check with a contact sheet: `node ../../tools/sheet.js $PWD/index.html <prefix> 2.0`, then look at it and fix
  cut-off tags, overlaps, empty or black areas, and unreadable parts.

### Motion rule

No scene may ever stand still. Every shot needs something moving the whole time: cars, waves, blinking lights,
pulsing circles, dashes running, the camera creeping.

- Pre-check with `node ../../tools/motion.js $PWD/index.html 0 <duration>` and aim for ≤ 0.3 s still. It is more
  lenient than qa.py, so dark or small scenes need extra motion.

## 7. Sound effects

- `videos/<slug>/cues.js`: a whoosh before every line, then effects matched to the action. Available effects are
  listed in `audio/sfx.py` (`fx_*`): pop, chime, ping, beep, notify, tick, whoosh, wipe, thud, clank, idle, hum,
  waves, splash, zap, spark, servo, motor, gear and more.
- `node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/<slug>-mix.wav`
- When the topic has a signature real sound (a sonic boom, a train horn…), use a real recording instead of the synthesized one:
  put the clip in `videos/<slug>/sfx/` and cue it with `{"t": …, "file": "sfx/clip.wav", "gain": …}`. Sources: public-domain
  US government video/audio on Wikimedia Commons or NASA (images-api.nasa.gov), or Pixabay sound effects
  (`pixabay.com`, `cdn.pixabay.com` must be in Allowed domains). Credit the clip in `refs/SOURCES.md`.
- **Before asking the user for sounds, always check the library first.** The user has already sent many Pixabay clips for
  earlier episodes; they sit in `videos/*/sfx/px-*.mp3` (gitignored, so only in this container). List them with
  `ls videos/*/sfx/px-*.mp3`, copy what fits into the new episode's `sfx/`, and check each clip's length and silences
  (`ffprobe` + `silencedetect`) to pick `from`/`dur`. Only then send the user a short table of what is still missing, with
  Pixabay search terms and where each sound goes, and say which existing clips you reused.
- Pixabay blocks automated downloads with a bot check; never try to get around it. The user downloads and sends the files.
- If only the sound changed, skip the 20-minute render: remux the new mix onto the rendered mp4 with the same audio chain
  as `render.js` (apad, fade, loudnorm, limiter) and run qa.py again.

**Sound without asking: sound effects only (the user's fixed rule, for every video in every skill).** Without the user's
permission you may add only sound effects (swipes, ticks, dings, whooshes, and effects you synthesize such as a buzz).
Never add background music of any kind (a kit track, a synthesized bed, a generated or licensed track) unless the user
asks for it for that video; asking once does not carry over to the next video. `videos/audio/sfx.py` leaves all music
out unless run with `--music`, so pass that flag only when the user asked.

## 8. Render and QA (from `videos/`; run it in the background, it takes about 20 minutes)

```
TAIL=1.5 node render.js $PWD/<slug>/cartoon/index.html <mix.wav> <scratchpad>/<slug>-cartoon.mp4
ffmpeg -y -i <mp4> -c:v copy -af "alimiter=limit=0.6:level=false:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 <fixed.mp4>
python3 qa.py <fixed.mp4>
```

The limiter remux keeps the audio peak under -0.5 dBFS. If qa.py still reports a true peak above -0.5 dBTP (loud recorded engine/jet beds clip into square waves that overshoot
after AAC), remux the mix onto the rendered video with an oversampled limiter instead of re-rendering:
`-af "apad,afade=t=out:st=<end-0.8>:d=0.8,volume=-3dB,loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.6:level=false:attack=1:release=60,aresample=48000"`. QA must say PASS:

- no still stretch over 0.75 s;
- frozen total within budget;
- loudness around -14 LUFS.

If it fails, fix the named seconds and render again. Send the mp4 with SendUserFile, then commit and push the
code. Keep mix.wav and the mp4 in the scratchpad, not in the repo.

## 9. Cover and titles (when the user asks)

**Cover text, in every skill and on any picture (the user's fixed rule after the birth cover):** the text layout and fonts of `brand/eh-elhekaya/cover-text-template.html` (copy it; its comment lists every size and place): a dark pill «إيه الحكاية؟», the headline on one line in Lalezar, white with the key words yellow, one yellow Lalezar line under it, the picture right under that, a big Lalezar line near the bottom and a white rounded box with the punch line, dark bands top and bottom. Headline and subject inside y 120–805 (Instagram grid and TikTok picker both show it). This replaces any other cover-text font or position given below; the picture itself still follows this skill.

- **Cover:** copy `brand/eh-elhekaya/cover-container-ship-tiktok.html` (the tunnel cover's layout with the title already in
  Noto) to `cover-<slug>-tiktok.html`. **Every cover's title and sub-title are in Noto Sans Arabic, never Aref Ruqaa** (the user's
  fixed choice). It is **full bleed**, 540×960
  (1080×1920 at 2x):
  - **the tunnel-cover palette (that cover brought about 800 thousand views, so keep to it):** dark colours leaning to
    black at the top and the bottom: a dark slate or night sky under the top fade, deep water or dark ground going almost
    black at the bottom, and one warm yellow glow behind the main object so it pops. The main object keeps the pose that
    tells the story best (the birds cover: the godwit from the side, in mid-flight); the user does not want it turned
    face-on just to copy the tunnel cover. Tags with the key numbers, a shocked hard-hat worker for scale when it fits.
    See `cover-tbm-tunnel-tiktok.html` and `cover-birds-tiktok.html`.
  - the picture fills the whole frame (`<svg id="art" viewBox="0 0 540 960">`), composed from the video's `window.__parts`
    (load `timing.js` and `cartoon/scenes.js`), with the main object big in the middle, a hard-hat person from the person kit for scale and
    one or two brush tags with the key numbers, plus film grain;
  - dark fades top (`fadeT`, 0–300) and bottom (`fadeB`, 680–960) so the text reads;
  - text: «إيه الحكاية؟» small (Noto 15px, #d9d4c8, top 132), the hook in **Noto Sans Arabic 900, 42px** white (top 154), a
    yellow Noto 800 24px sub-title (top 214) (the user asked for Noto on the cover title, not Ruqaa; load weight 900), and the punch line at top 722 in Noto 34px with the number in yellow and a smaller grey second line;
  - everything that matters stays inside the 3:4 profile-grid crop (y 120–840) and away from TikTok's right-hand buttons
    (text box `left: 24px; right: 64px`).
  Shoot it with `node videos/tools/cover.js $PWD/<html> $PWD/brand/eh-elhekaya/tiktok-cover-<slug>-1080x1920.png`, look at
  it, fix, commit, send.
- **Titles** (run them through the `humanizer` skill too, each in its own code block): TikTok gets 3 hook titles to choose
  from, plus a short description with hashtags (#إيه_الحكاية first). Instagram and Facebook
  share one caption: 200–400 characters in all, no emojis, no request for a like or a share, a real question at the end and
  5 hashtags at most, never a separate Facebook description (the user's rule, see `CLAUDE.md`). YouTube Shorts gets one title ending in
  #shorts and a two-line description.
