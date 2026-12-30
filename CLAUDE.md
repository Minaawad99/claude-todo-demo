# إيه الحكاية؟ — project notes for Claude

- Talk to the user in Egyptian Arabic.
- **Clients and agreements live in the private repo `Minaawad99/claude-media`, folder `clients/`** (start with its
  `README.md`; `prices.md` has the fixed prices). Whenever the user talks about a client, a price quote, or someone who
  messaged asking for a video, the kit or the course: attach that repo (`add_repo` with push access), read the
  client's file first, and update it there when something new is agreed. Never copy client names or prices into this
  repo: it is public.
- **People in every video, in every skill (sketch, animation, story-2d, law, and any skill made later): always the shared
  person kit** `videos/_templates/people/person.js`, following its `README.md` (demo `videos/person-demo/`). It gives real
  proportions, joints hidden in flowing limbs, straight reaching arms, five-finger hands and a face that acts; front view
  and side view (walking, lying flat). No other way of drawing people. **The clothes change with every topic** (doctor's lab
  coat, worker's vest and hard hat, pilot's uniform, period clothes in a story): pick an `outfit` preset or build one, and add
  any missing outfit to the kit; the body, face and hands stay the same.
- **Every face seen close, in every video, every skill and every session, is drawn like the woman of «الروج الأحمر», without being
  asked** (the user's rule, December 30 2026: «ثبّت القاعدة بتاعة الرسم، لوحة الشخصيات دي، لكل الفيديوهات»; locked look
  `videos/red-lipstick/review-face.jpg`): use the shared `videos/_templates/people/portrait.js` (`PORTRAIT.woman`: hair colour, brows,
  wide eyes, blink, look, lips that talk, lipstick). A face it doesn't have yet (a man, a child, an older person) is measured from
  at least eight real photos with `videos/_templates/people/portrait/measure.py` and added there; never a face made up from a template, never one real
  person's own face. Whole bodies stay with the person kit. Details: «Faces seen close» in `videos/_templates/people/README.md`.
- **People move from real videos, in every video, every skill and every session, without being asked** (the user's rule,
  December 22 2026): every acted gesture is measured from a real person filmed doing it and played on the person kit, never
  guessed. Use a clip already in `videos/_templates/people/mocap/clips.js`, or find a real video of the movement, measure it
  with the tools there and add it. Steps: «Real movements» in `videos/_templates/people/README.md`. The real video is only
  measured, never shown. Show the user a short motion test before the full render.
- **Every drawing, in every style and every skill, is as close to the real thing as possible, without being asked**
  (the user's fixed rule after «الولادة», `videos/birth-sample/`): find real images, trace the outline
  (`videos/_templates/sketch/tools/trace.py`), draw every real inner detail, shade every part so it looks solid
  (`vol()` / `solid()` in the template helpers; the person kit shades every man and woman itself), and keep living things
  moving a little (breathing, a turn, a kick, a sway). Never boxes, pipes or flat shapes standing in for real ones.
- **The drawings of «البروتين» (`videos/keratin-hair/review-drawings.jpg`) are the locked look for every drawing, in every
  skill and every session** (the user's rule, December 17 2026): open that sheet before drawing, rebuild the hook from a real
  photo with over-the-top detail, hair strand by strand with a soft sheen, real tools traced with every part, everything
  shaded. The details are in `videos/_templates/DRAWING.md` («The «البروتين» look»).
- **The way «هوا سام» was drawn is locked too, for every video, every skill and every session, without being asked** (the
  user's rule, December 23 2026; sheet `videos/cairo-smog/review-drawings.jpg`): what things look like comes from real photos
  (two of each thing, the exact model, year and place), how things move comes from real videos (people, and also smoke, water,
  animals, machines). Follow «From real photos and videos, step by step» in `videos/_templates/DRAWING.md`. What cannot be
  found from the session is asked for in a numbered list, never drawn from memory; the photos and videos are only measured,
  never shown; the review sheet and a motion test go to the user before the render.
- **Drawing method and the link-in-bio line, fixed for every video in every skill (the user's rule after «مكبس الرموش»,
  `videos/lash-curler/`), without being asked:**
  - Read `videos/_templates/DRAWING.md` before drawing.
  - Every thing is drawn from real pictures found first: trace the real outline, draw every inner detail, shade it all so
    it looks solid, keep it sharp at 1080×1920, and keep it alive.
  - Show the user a review sheet of the drawings before the render.
  - Every script has, in its middle, «ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.» (feminine when it
    speaks to a woman). It is staged with the shared `videos/_templates/link-hook/hook.js`: blur, a phone in a hand, a
    finger taps the link, then back to the explanation.
  - **Test, the next 3 «إيه الحكاية؟» episodes only (the user's decision, December 28 2026): the link-in-bio line comes after
    second 60, not in the middle.** For these three it wins over the line above and over «in the middle» in every `SKILL.md`;
    the words, the `hook.js` staging and the «نرجع لـ…» line after it stay the same. Client videos are not part of the test.
    - Place: the last gap before «يعني من الآخر…», usually right after «وناس كتير فاكرة… لأ.».
    - Once the voice is timed, check in `timing.js` that the line starts at 60.0 s or later; if not, move it one gap later.
    - Tell the user which of the three the episode is, and add its folder name here. **Done so far (1 of 3):** `red-lipstick` (the line starts at 70.2 s).
    - After the third, the old place applies again unless the user makes the new one the rule: ask, after comparing how many
      viewers are still watching at 30 and 60 seconds with the earlier episodes.
- **The reference videos are the model for how anything is drawn, in every style and every skill:** before drawing any
  object or scene, look it up in `videos/_reference/README.md` (subject index of the 20 «طب إزاي؟» videos, the 14 «لو»
  videos and our own episodes; the big media sits in the private repo `Minaawad99/claude-media`), look at how it was
  drawn there, then draw it in the skill's own style. Never copy a drawing or a script.
- **New videos are made in the «اسكتش» style unless the user names another:** `.claude/skills/sketch/SKILL.md`.
  **Locked for every sketch episode:** the drawing style of «لو حد شرق قدامك» (`videos/choking/`) with people from the
  shared person kit; **no background music** (narrator plus sound effects only, unless the user asks for music in that video); Claude makes the effects and asks the user
  for any real recording it needs; and every video ends with the reel cover and the TikTok, Instagram (shared to Facebook)
  and YouTube Shorts titles, without being asked.
- **The look of «الولادة» (`videos/birth/`) is locked for every new video, in every skill** (the user's rule): solid drawings
  traced from real pictures with `vol()` / `solid()` (gradient plus the «solid» edge filter, now in the sketch template),
  shading on every shape (the template's `autoShade()` shades any filled shape left flat; keep only charts flat with `data-flat`),
  Arabic leader-line labels with a paper halo, one Arabic caption chunk at a time with the English line from `en.txt`
  under it, and the «طب إزاي؟» hold-then-fly camera (`holdFly`, `camPath`). Look at `videos/birth/stills/sheet1–3.png`
  before drawing; the details are in the sketch skill's «Locked after الولادة» list.
- **Every reel cover, in every skill and on any picture, uses one text style** (the user's rule after the birth cover,
  `brand/eh-elhekaya/cover-birth-gemini-tiktok.html`): copy `brand/eh-elhekaya/cover-text-template.html` and change only
  the picture and the words. Dark pill «إيه الحكاية؟», the headline on one line in Lalezar (white, key words yellow), a yellow
  Lalezar line under it, the picture right under that, a big Lalezar line near the bottom and a white rounded box with the
  punch line. Headline and subject stay inside y 120–805 of 960 so both the Instagram grid and TikTok's cover picker show them.
  The reference episode is «المد والجزر» (`videos/tides/`), the shared template `videos/_templates/sketch/`
  (its README lists the drawing helpers), the sound kit `videos/_templates/sketch/sfx/`.
- **One caption for Instagram and Facebook together, for every video in every skill, without being asked** (the user's rule,
  December 23 2026; example `videos/ankle-sprain/titles.md`): the user's Instagram is linked to the Facebook page, so the reel
  and its caption go to both at once. Never write a separate Facebook description or tell the user to Edit the post there.
  The caption: 200–400 characters in all, hashtags and credit lines included (count them before sending); no emojis; never
  ask for a like, a share, a save, a tag or a vote, in the caption or in the pinned comment (Meta calls that engagement bait
  and shows the post to fewer people); end with one real question about the topic; 5 hashtags at most. The pinned comment is
  one short question of the same kind, different from the caption's. This wins over any older caption advice in a skill.
- **English subtitles under the Arabic, in every video and every skill, without being asked** (the user's rule, look «A»
  chosen from the samples): each episode has `videos/<slug>/en.txt`, one English line per script line with *key words*
  starred; every build (sketch template, `monorail/cartoon`, `solar-building/law`, `titanic/film`) shows it under the
  Arabic captions through `videos/_templates/en_subs.py`: slate blue Noto Sans on light cards, a lighter blue on dark ones,
  key words in the Arabic key colour.
- **The channel's watermark is on every video, in every style, every skill and every session, without being asked** (the
  user's rule, December 22 2026): «إيه الحكاية؟ | @eh.elhekaya99» (name on the right, a thin upright line, the Instagram handle
  on the left), small and half-transparent, just above the caption, drifting slowly right and left (one round trip in 38 s),
  from the first frame to the last. Videos made for clients carry it too, unless the client's file says otherwise. All builds
  add it through `videos/_templates/watermark.py` (sketch template, `monorail/cartoon`, `solar-building/law`, `titanic/film`);
  a new kind of build must call `watermark.apply()` as well, and an episode started from an older `build.py` takes the current
  one. Never over a face, a logo or a caption: move its `top`.
- **Sound without asking: sound effects only, in every video and every skill.** No background music of any kind
  unless the user asks for it for that video.
  `videos/audio/sfx.py` leaves music out unless run with `--music`; never pass it on your own.
- **The 20 reference videos the style comes from are in the repo**, so never ask the user to upload them again:
  `videos/_reference/tabizzay/`. Start with its `README.md` (an index of what each video draws), then open the
  matching `sheets/vNN.jpg`, or pull frames and motion strips from `videos/vNN.mp4` with ffmpeg. `STYLE.md` has the
  measured rules (narration, layout, colours, fonts, motion, sound). They are references to look at: draw in the
  same hand, with real shapes from reference photos, and never copy a drawing or a script.
- **Stories («اعملي قصة», «حكاية…») use `.claude/skills/story-2d/SKILL.md`, and every story opens on a real recording or
  real footage of the event, with more real clips inside it** (the user's rule after «عبّارة السلام 98», `videos/salam98/`):
  see its section 0a. Propose story topics only where such real material exists, and say what it is.
- Other styles only when named: `animation` (cartoon panel), `law` («لو»), the old `diagram-v1` build for the X-ray video.
- **Every «لو» video looks like the 14 reference videos the user sent (`videos/_reference/law/`, read its README; never ask
  for them again):** full-screen 9:16 "2.5D" vector drawings (gradients, shading, soft shadows, a cut-open scene that
  grows), one big word of caption at a time, and their script shape («لو… بس المشكلة… عشان كده… وده اسمه… ومبروك عليك»)
  in casual Egyptian Arabic. A man drawn with the shared person kit acts out and reacts to every step: shocked on each «بس…»
  failure, relieved on each «عشان كده…» fix, going down into the build and back up. The whole method is the `law` skill (`.claude/skills/law/SKILL.md`, run it with `/law`); copy `videos/solar-building/` and build on
  the shared kit `videos/_templates/law/kit.js`.
- **All the account's own skills live in `.claude/skills/` too** (graphify, hyperframes, hyperframes-cli,
  hyperframes-registry, media-use, reverse-any-video, style-sampling, agent-reach, grill-me), so any
  Claude account that opens this repo gets them. When the user types `/graphify`, use `.claude/skills/graphify/SKILL.md`
  before doing anything else. The LinkedIn skills were taken out of the repo on purpose (they cost tokens in every
  video session); they stay on the account itself (`anthropic-skills:linkedin-*`).
