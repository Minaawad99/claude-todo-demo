---
name: law
description: >
  Make an «إيه الحكاية؟» build-along explainer in the user's «لو» style, end to end, matching the 14 reference videos the
  user sent (videos/_reference/law/, series «ابنيها بنفسك!»): a full-screen 9:16 "2.5D" vector drawing of one cut-open scene
  that grows part by part, one big caption word at a time, a real-proportion man (the shared person kit, videos/_templates/people/person.js) who acts out and reacts to every step,
  and the script shape «لو… يبقى عندك…» → «بس المشكلة إن…» → «عشان كده…» → «وده اسمه…» → «والغريب إن…» → «ومبروك عليك،
  عملت … بنفسك» in casual Cairo Egyptian Arabic. Covers topic choice, script, Gemini voice, alignment, the scene on the
  shared kit, joint-correct acting, checks, sound effects (no music), 1080×1920 render, qa.py, the reel cover and the
  TikTok / Instagram+Facebook / YouTube Shorts titles. Use when the user says "لو", "بأسلوب لو", "بطريقة لو",
  "اعملها بنفسك", "زي فيديو القبو", "زي فيديو الطاقة الشمسية", "build-along" or "law style".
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

# «إيه الحكاية؟» — the «لو» style (build it yourself, step by step)

Talk to the user in Egyptian Arabic. This file is complete on its own: a new session can make a «لو» video from it alone.

**Reference before every drawing (the user's rule for every skill):** before you draw any object, body part, machine, place or scene, look it up in `videos/_reference/README.md` (a subject index of the 34 reference videos and of our own episodes), open the frames that show it and see how it was cut open, labelled and framed. Then draw it in this skill's own style. Never copy a drawing.

**Worked examples to copy from (both pass qa.py):**
- `videos/solar-building/` «تنوّر عمارة بالشمس إزاي؟» — **the template to copy**: built on the shared kit.
- `videos/secret-basement/` «تعمل قبو سري إزاي؟» — the first one; its `law/scene.js` is where the kit came from.

**The user's fixed rules for this style (never break them):**
1. **Look like the reference videos** in `videos/_reference/law/`, all 14 opened before every topic (never ask the user for them again; never copy a drawing
   or a script line from them).
2. **Full-screen 9:16 "2.5D" drawing**, not a cartoon panel, not three.js, not a black frame with a title.
3. **A real-proportion man reacts to every step**: shocked on each «بس…», relieved on each «عشان كده…», going into the build
   and back out. **People: the shared person kit, always** (the user's fixed rule for every skill): every human is drawn with `videos/_templates/people/person.js` (read `videos/_templates/people/README.md`; demo `videos/person-demo/`). Use `PERSON.front()` for the front or three-quarter view and `PERSON.side()` for walking and for lying flat (`rot: -90`). It keeps real proportions (fingertips at mid-thigh), flowing limbs with the joints hidden in one outline, straight reaching arms, five-finger hands with nails, and a face that acts. Add a missing pose or costume to the kit; never draw a person another way. Use `front()` for the reactions and `side()` when he walks, digs or climbs. The kit's `man()` and `act()` in `kit.js` draw this same person: they turn the `POSES` angles into `PERSON.side()`
   (the kit's own walk cycle for walking, a face for every mood, the worker outfit when `vest`/`hat` is set, or pass
   `outfit`), and `kit.js` loads `person.js` by itself. So keyframed acting with `act()` is already the shared person;
   check every pose with `videos/_templates/law/poses.html?ep=<slug>` before rendering. `manOld()` is the retired figure, never use it.
   retired for drawing him: keep their timing and acting keys, and draw the body with the person kit. **Clothes follow the topic:** dress every person for who they are in this video with `outfit` (presets `home`, `casual`, `office`, `doctor`, `worker`, `pilot`, `chef`, or your own parts and colours; see `videos/person-demo/outfits.html`). Add a missing outfit to the kit, front and side.
4. **Joints and tools physically right** (section 6): he digs DOWN, leans forward to work, elbows and knees never bend the
   wrong way, nothing passes through walls.
5. **Sound effects only, no music of any kind** unless the user asks for music for that video (`videos/audio/sfx.py` leaves
   music out unless run with `--music`; never pass it on your own).
6. **Ask before every new topic** whether to run in quick mode or with the full checks (one short question). Full checks
   (the user's usual answer): pose sheet, a frame of every line, motion check, fix, then render. Quick: only the NaN
   check and qa.py.
7. **Don't re-render without the user's OK** once a video has been delivered; fix the code and say what changed.
8. Every video ends with the reel cover and the three platforms' titles, without being asked.

## 0. The reference videos (`videos/_reference/law/`)

14 videos (`videos/rNN.mp4`, 720×1280), a 16-frame sheet each (`sheets/rNN.jpg`), rough transcripts
(`transcripts/rNN.txt`) and `README.md` (what each builds, the measured look, the script shape). Before a new topic:
read the README, then **open all 14 sheets, every time** (the user's rule: the look comes from all 14, never from one
video or from our earlier episodes), and pull full-size frames with ffmpeg from the videos closest to the new topic, its
kind of place (roof, desert, street, inside a house, underground) and its main problem
(`ffmpeg -ss 30 -i videos/r09.mp4 -frames:v 1 /tmp/x.jpg`). Write in `refs/SOURCES.md` what the drawing takes from which
reference (e.g. "r13: the part lowered on a crane hook; r08: the cut-open tank with a label pill; r01: the close-up
cross-section of the valve"), so each episode borrows from several of the 14 and doesn't just repeat the kit's look of
the last episode (same sky, same palms, same light). The kit is the code to draw with, not the look to copy.

**If a reference video covers the same topic** (r02 = home solar, r09 = a hideout under the bed, r04 = a toilet, r13 = a
crane, r14 = drainage…), read its transcript first and make ours different on purpose: other steps, another order,
another «والغريب» fact. Note in `refs/SOURCES.md` what was avoided (see `videos/solar-building/refs/SOURCES.md`).

## 1. Topics that fit

Something the viewer could, in theory, build or set up, where each part exists to fix a problem: a basement, a solar
system, a well, a desert cooler, a fridge, a lift, a bridge, a safe, a bakery oven, a desalination plant, a house that
survives an earthquake. Start from the simplest version («لوح واحد ولمبة», «حفرة وسجادة»). If the topic is "how does X
work" with nothing to build, say so and suggest the animation or sketch style.

When the user asks for topic ideas, give a table: topic, then its hook line «لو …، يبقى عندك …» plus the first «بس…»; mark
the two you recommend and why (things Egyptians see every day, many problem → fix rounds).

## 2. Script → `videos/<slug>/script.txt`

- 23–26 lines, one sentence per line, 270–290 words → 1:45–1:55 of voice. Casual Cairo Egyptian Arabic, «إنت» throughout
  («بتحط», «بتركّب», «بتحفر»).
- Shape (from the reference transcripts, in our dialect):
  - line 0: «لو <the naive simple version>، يبقى عندك <the thing>.» (a statement, can be a question);
  - line 1: «بس المشكلة إن …» (why it fails);
  - then 6–9 rounds of **«بس …» → «عشان كده بت… …»**, each fix adding ONE visible part, many with a real number, and some
    naming the part: «…، وده اسمه منظّم الشحن» / «ودي اسمها طلمبة الرشح»;
  - one surprise pair near the end: «والغريب إن ناس كتير فاكرة إن …» → «والحقيقة إن …» with the number, then its fix;
  - one line of finishing touches: «وكده فاضل عليك …، و…، و…»;
  - the payoff: «ومبروك عليك، عملت <the thing> بنفسك.»;
  - last line, exactly: «قولولنا، عايزين تعرفوا حكاية إيه المرة الجاية؟».
- **The link-in-bio line in the middle** (the user's rule after «مكبس الرموش»; it replaces the old «no mid-video plug»):
  «ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.» after one of the middle «عشان كده» fixes. The next line
  carries on with the next «بس…». Stage it with `LINKHOOK.frame(scene, u, {w: 1080, h: 1920})`. No «إيه الحكاية؟ هشرحهالك في دقيقة.» line.
- Numbers the voice must say are written as words («خمسمية وات», «ستاشر في المية»).
- Verify every fact (WebSearch), write `refs/SOURCES.md` with links, and leave out what can't be confirmed (say so there).
  Tell the user which facts are surprising and that they were checked.
- Keep it natural (the `humanizer` skill's rules), keep the «بس / عشان كده» chain and the last line word for word.
  Show the script in one copy-ready code block and commit it.

**The channel watermark (fixed for every video, the user's rule):** «إيه الحكاية؟ | @eh.elhekaya99», small, just above the caption,
drifting slowly right and left. `build.py` adds it through `videos/_templates/watermark.py`; check in the test frames that it is
there, readable, and never over a face, a logo or a caption (move `top` in `watermark.apply()` if it is).

**English subtitles under the Arabic → `videos/<slug>/en.txt` (fixed for every video, the user's rule, look «A»).**
Right after the script, write one English line for each script line, in the same order: natural, simple English that
says what the line says (not word for word), *stars* round the key words (they take the colour of the Arabic key words),
`|` between caption chunks (not needed here). The build reads it through `videos/_templates/en_subs.py` and shows it under the Arabic
as the whole line in small light-blue type with the same dark stroke, under the one big Arabic word, for the length of the line (`videos/solar-building/law/`; its `en.txt` is the example). Keep each line short so it fits two rows. A build without `en.txt` prints a warning: never render a video without it. Check a frame of every kind of card.

## 3. Voice (generated here with Gemini TTS; the key comes from the environment, never read or print it)

`videos/<slug>/style.txt` (fill in the topic and the key words):

```
Speak in casual Egyptian Arabic (Cairo dialect), like a friendly YouTuber walking the viewer step by step through <building the thing>, each problem followed by its fix. Warm, confident and curious, with real amazement on the surprising facts and numbers, and a little suspense on each "بس" problem before the "عشان كده" fix. Natural, relaxed conversational speed, not rushed. Take a short natural breath between sentences, and don't stop at commas. Emphasize key words like <word>, <word>, <word>. Make the opening line intriguing and the final "ومبروك عليك" proud and playful. Never use Modern Standard Arabic pronunciation; pronounce ق as a glottal stop like Cairenes.
```

From `videos/<slug>/`:

```
python3 ../tools/tts.py script.txt style.txt voice-raw.wav --voice Puck --model gemini-3.8-flash-tts
M=<scratchpad>/asr/sherpa-onnx-whisper-small   # once: curl -L https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj
python3 ../audio/tighten.py voice-raw.wav voice.wav --max 0.3
python3 ../align_asr.py voice-raw.wav script.txt raw-timing.json --model $M --gap 0.08 --db -34
python3 ../map_timing.py voice-raw.wav raw-timing.json voice.wav timing.js --max 0.3 --tempo 1.0
```

- If `voice-raw.wav` is missing after tts.py, run it once more (it can fail silently). A 429 = daily quota: tell the user.
- Read the heard-text column: a line that heard far more words than it has means invented text → generate again. Natural
  speed only, never atempo. Too long → shorten the script.

## 4. The look (measured from the references; `videos/_reference/law/README.md`)

- **Full bleed 9:16**: one SVG `viewBox="0 0 1080 1920"` redrawn every frame; the page is 360×640 CSS px rendered ×3.
- **"2.5D" vector**: gradients, inner shading, soft drop shadow (`filter="url(#sh)"`), highlights on glass/metal, thin dark
  outlines (`INK #2a2522`). A sky with a big soft sun glow and drifting clouds, a faded far town and palms, the ground
  line with grass, the earth cut open below with a stony soil texture; buildings cut open to show inside.
- **One scene that grows**: the build is drawn once with every part as a switch; each «عشان كده» line brings its part in
  with motion (lowered, poured, slid, drawn along its path) and it stays in later lines.
- **Camera**: always moving inside the scene, `[cx, cy, zoom]` from → to per line with a slow drift and a 0.35 s
  cross-zoom from the last shot. Frame the action: the man and the new part fill the frame (roof shots ≈ zoom 1.5–1.9).
  The payoff pulls back to the whole build.
- **Caption: one word at a time**, white, Noto Sans Arabic 900 40 px CSS, 7 px dark stroke, soft shadow, low on the
  screen (`top: 536px`) so it never covers the man; keywords in yellow (`K` in `build.py`).
- **Labels**: dark rounded pills with a pointer (`pill()`), yellow/green text for fixes, a red pill for failures
  («هيقع عليك!», «محبوس!»); a red ✗ in a circle (`xmark`) on what fails, a green ✓ (`vmark`), a yellow pulsing ring
  (`ring`) on the new part. Night (`sky(t, true)`) for "no power at night"-type problems; confetti on the payoff.
- **Brand**: the small red «إيه الحكاية؟» badge top-left (in the template).
- Sizes are real: the man is ≈1.75 m against the build (a 3 m floor ≈ 230–280 units → man scale ≈ 0.56 next to a
  building; scale 1 inside a 460-unit-high basement).

## 5. Build: copy the template episode

```
mkdir -p videos/<slug>/law && cp videos/solar-building/law/{template.html,build.py,scene.js} videos/<slug>/law/
```

- `template.html`: the 9:16 page, gradients in `<defs>`, then `../timing.js`, `window.LAW_GY = <ground y>`, the kit
  `../../_templates/law/kit.js`, then `scene.js`. Set the `<title>`; add gradients the new objects need.
- `build.py`: set `K` (caption keywords). `python3 build.py` → `index.html` with word timings spread over each line.
- `scene.js` (the episode): draw the place as functions (`building()`, `flat()`, `panel()`…), a `scene(t, o, h)` that
  stacks `K.sky`, palms, `K.ground`, the place and the parts from `K.has(o)`; `K.steps([[line, {part: 1}], …])` turns a part
  on from the line AFTER the one that adds it (that line draws it arriving itself); then exactly one
  `K.shot(line, [cx, cy, z], [cx, cy, z], function (u, d, t) { … })` per script line (`u` time into the line, `d` its
  length, `t` absolute). Export what the cover needs (e.g. `window.__solar = { scene: scene }`).
- **The kit** (`videos/_templates/law/kit.js`, `window.LAW`): helpers `R P F C T clamp ease lerp hash pop`, `sky`, `palm`,
  `bush`, `ground`, the man (`man`, `POSES`, `pose`, `mixPose`, `act`), `pill`, `xmark`, `vmark`, `ring`, `confetti`,
  `arrowH`, `arrowV`, `shot`, `steps`, `has`, `setLine`. Improve the kit rather than copying code into an episode.

### Acting with `act(u, keys, t)`

`keys = [[u0, {x, y, f, p, mood, …}], [u1, {…}], …]`: position eases between keys, the pose blends over the last 0.45 s.
`y` is the floor his feet stand on; `hip: [x, y]` instead for sitting or climbing; `f` 1/−1 facing; `jump: 1` on a key =
cut to that position (moving to another room/floor); `s` scale; `shirt`/`vest`/`hat` for other people (visitor,
engineer). A key with a different `x` and no pose walks him there. Poses: `stand walk dig hammer caulk climb shock cover
cheer thumbs point pointUp worry cough push breathe shrug collar wave reach crouch sit sitDesk ear hush`; moods:
`n happy proud shock worry dizzy sick`.

Each line needs both: **«بس…» lines** end on a failure reaction (`shock`, `cover`, `worry`, `cough`, `collar`+`dizzy`),
**«عشان كده…» lines** show him doing the fix (`push`, `hammer`, `reach`, `caulk`, `crouch`) then a success reaction
(`thumbs`, `cheer`, `breathe`+`happy`). He is never frozen through a line.

## 6. Joints and actions must be physically right

- Angles are from straight down, + towards where he faces; `lean` + leans the torso FORWARD (working, digging,
  coughing, pushing, crouching, picking up = forward, head over the hands).
- An elbow only folds forward/up (forearm ≥ upper arm), a knee only folds backward (shin ≤ thigh); `man()` clamps both.
- A tool's working end points at what it works on: the shovel blade goes down into the ground in front of his feet (top
  hand at the chest, lower hand forward on the handle) with a push-down stroke and a lift-and-toss stroke; a hammer head
  hits the nail; a caulk nozzle touches the crack; a reaching hand ends on the book or the box.
- Feet on the floor he stands on (never floating or sunk), sitting on the seat, climbing on the rungs; no body part
  through a wall, floor, ceiling or furniture; people stay in frame.

## 7. Checks (full mode) — all before rendering

```
cd videos/<slug>/law && python3 build.py
node -e "global.window={};const fs=require('fs');eval(fs.readFileSync('../timing.js','utf8'));window.LAW_GY=<GY>;eval(fs.readFileSync('../../_templates/law/kit.js','utf8'));eval(fs.readFileSync('scene.js','utf8'));let n=0;const s={set innerHTML(v){if(/NaN|undefined/.test(v))n++}};for(let t=0;t<window.TIMING.duration;t+=0.2)window.__scene(s,t);console.log('bad frames',n)"
node ../../tools/fsheet.js $PWD/index.html <scratch>/sheet 2.2     # one frame per line; tile with ffmpeg and LOOK
# poses: open videos/_templates/law/poses.html?ep=<slug> in playwright at 2000×1650, screenshot, LOOK
node ../../tools/motion.js $PWD/index.html 0 <duration>             # aim ≤ 0.3 s still
```

Tile the sheet: `ffmpeg -framerate 1 -i sheet/%02d.png -vf "tile=8x3:padding=4" -frames:v 1 sheet.png`. Look for:
a man too big/small for the build, a man at the frame edge, labels cut off or over his face, empty graphs, parts drawn
before their line, overlaps (screens on batteries), wrong joints. Fix and look again (usually 2–3 rounds).

## 8. Sound effects (no music)

`videos/<slug>/cues.js` → `cues.json` (copy `videos/solar-building/cues.js`): a whoosh before every line, then effects
on the actions with `a(t, fx, gain, dur)`; synthesized `fx_*` in `videos/audio/sfx.py` (pop, chime, ping, beep, tick,
whoosh, wipe, thud, clank, creak, motor, hum, zap, spark, sizzle, charge, servo, boom, drip, fill, slosh, steam, spin,
bell, notify…). Recorded clips with `rec(t, file, gain, from, dur, duck)` from `videos/*/sfx/px-*.mp3` and the kit
`videos/_templates/sketch/sfx/` (ding, water-rush, wind-gust, clock-ticking, swipe, paper; the cough, exhale and heartbeat
clips sit in `videos/secret-basement/sfx/`). Never the `px-music-*` files. Missing real sounds: ask the user for Pixabay
clips (they download them; never get around the bot check).

```
node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratch>/<slug>-mix.wav
```

## 9. Render and QA (from `videos/`, in the background; ~40–60 min for this look)

```
TAIL=1.5 node render.js $PWD/<slug>/law/index.html <mix.wav> <scratch>/<slug>-raw.mp4
ffmpeg -y -i <raw.mp4> -c:v copy -af "alimiter=limit=0.6:level=false:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 <final.mp4>
python3 qa.py <final.mp4>     # must say PASS: no still > 0.75 s, frozen total in budget, ≈ −14 LUFS
```

A render loads `scene.js` once at the start: finish every edit before starting it (if you edit after, stop it and
restart). Send the mp4 with SendUserFile; keep mixes and mp4s in the scratchpad, never in git.

## 10. Cover and titles (always)

**Cover text, in every skill and on any picture (the user's fixed rule after the birth cover):** the text layout and fonts of `brand/eh-elhekaya/cover-text-template.html` (copy it; its comment lists every size and place): a dark pill «إيه الحكاية؟», the headline on one line in Lalezar, white with the key words yellow, one yellow Lalezar line under it, the picture right under that, a big Lalezar line near the bottom and a white rounded box with the punch line, dark bands top and bottom. Headline and subject inside y 120–805 (Instagram grid and TikTok picker both show it). This replaces any other cover-text font or position given below; the picture itself still follows this skill.

- **Cover** `brand/eh-elhekaya/cover-<slug>-tiktok.html` (copy `cover-solar-building-tiktok.html`): 540×960, the video's own
  scene (load timing.js, the kit, the episode's scene.js, `K.setLine(<last line>)`) zoomed on the finished build with the
  man reacting and one or two pills with the key numbers; dark fades top (0–330) and bottom (660–960); text in Noto Sans
  Arabic: «إيه الحكاية؟» 15 px at 132, the hook title 900 34–42 px at 154 (one line), a yellow 800 24 px sub-title at 214,
  the surprise punch line 800 34 px at 722 with the number in yellow (Arabic digits «١٦٪» so it reads right-to-left) and a
  grey 24 px second line. Keep all text inside y 120–840 and `left: 24px; right: 64px`.
  `node videos/tools/cover.js $PWD/<html> $PWD/brand/eh-elhekaya/tiktok-cover-<slug>-1080x1920.png`, look, fix, send.
- **Titles** in `videos/<slug>/titles.md` and in the reply, each in its own code block: TikTok 3 hook titles + a short
  description with hashtags (#إيه_الحكاية first); Instagram and Facebook share one caption: 200–400
  characters in all, no emojis, no request for a like or a share, a real question at the end and 5 hashtags at most, never a
  separate Facebook description (the user's rule, see `CLAUDE.md`); YouTube Shorts one title ending in #shorts + a two-line description.

## 11. Git

Commit and push each step on the session's branch (script + voice; scene + cues; cover + titles), never the mp4s or mixes.
