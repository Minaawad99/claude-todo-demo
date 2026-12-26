# How every drawing is made, in every skill

**The user's fixed rule (December 2026, after «مكبس الرموش» `videos/lash-curler/`):** every video, in every skill, is drawn
this way without being asked:
- «اسكتش إيه الحكاية» (`sketch`);
- «القصة 2D» (`story-2d`);
- «ابنيها بنفسك» / «لو» (`law`);
- `animation`;
- any skill made later.

The user's words: «ترسم الحاجات بشكل واضح وبتفاصيل بالظبط من الصور الحقيقية وتخلّي الرسم أفضل حاجة من حيث الجودة والتظليل».
Each skill keeps its own style (cream sketch paper, cel-shaded film, 2.5D vector), but the method below is the same in all of them.

**The locked reference (the user's rule after «البروتين», December 17 2026: «ثبتلي طريقة واسلوب الرسومات دي… اشتغل بيها على
اي سيشن»):** `videos/keratin-hair/review-drawings.jpg`, drawn by `videos/keratin-hair/sketch/draw.js` + `draw2.js` +
`panels.js`. Open that sheet before drawing anything, in every skill and every session, and reach the same level; the
section «The «البروتين» look» below says what makes it.

**The second locked reference (the user's rule after «هوا سام», December 23 2026: «عايز اثبت طريقة الرسم وطريقة الرسم من صور
وفيدوهات حقيقية لكل السيشنات»):** `videos/cairo-smog/review-drawings.jpg`: a whole city, vehicles, smoke, the inside of the
body and people. Its shapes come from real photos and its people move from real videos; from now on things move from real
videos too. Follow «From real photos and videos, step by step» below in every skill and every session.

Earlier examples of the same method are «مكبس الرموش»
(`videos/lash-curler/sketch/draw.js`, `review-drawings.png`), «الولادة» (`videos/birth-sample/sketch/draw.js`) and «الليزر»
(`videos/laser-hair/sketch/draw.js`).

## The method (every object, body part, machine, animal, place and person)

1. **Real pictures first, for every thing in the script.**
   - Get two real photos of each thing (Wikimedia Commons direct file URLs, Magnific `stock_search`, Pexels), plus a
     labelled diagram or cross-section when the video shows the inside (a hair shaft, an eyelid, an engine).
   - Look at the matching reference video too (`videos/_reference/README.md`).
   - Save the pictures in `<slug>/img/`, which is gitignored, and list every source in `<slug>/refs/SOURCES.md`.
   - If a host blocks you, try the next source. Never draw from memory alone.
2. **Trace the real outline.**
   - Run `python3 videos/_templates/sketch/tools/trace.py IMG --box … --color … --n 60 --out part.json --grid grid.png`, or read
     points off a `--grid` close-up.
   - Draw a smooth curve through the traced points (`CRd` / `CR`, `solid(pts, fill)`), so the real proportions are kept.
   - Never use a box, circle, tube or pill standing in for a real shape. (The phone in «مكبس الرموش» first came out as a
     pill and had to be redrawn as a real rounded rectangle with its rim, buttons and camera island.)
3. **Draw every real inner detail you can see in the photo.** List the details from the picture before drawing:
   - **The eye:** iris fibres, limbal ring, pupil and its catch-light, caruncle, waterline, the upper and lower lash rows,
     the lid crease and its shade, and brow hairs at their real angle.
   - **The curler:** steel frame, hinge rivets, pink pad on its holder, and the rod.
   - **The iron:** soleplate rim, water tank, buttons, cord, and steam.
   - **Hair, fibre, scales:** draw each one, hundreds of them with seeded random length, width, bend and shade
     (`rnd(i)`), not a few strokes.
   - **Cross-sections:** each layer, stepped back at the cut so every layer shows.
4. **Shade everything so it looks solid.** Nothing is left flat.
   - Gradient volume: light at the top-left, dark at the bottom-right (`vol()` / `solid()`).
   - The «solid» edge filter on every filled shape (the sketch template's `autoShade()` catches any you forget).
   - A hatched band on the shade side.
   - A soft cast shadow under objects.
   - A shine on glass, metal and wet parts.
   - Soft blurred highlights and shade on skin.
   - Edges that fade into the paper instead of a hard cut-off (e.g. the face field in `eyeSide`).
   - Only a flat chart or diagram stays flat (`data-flat`).
5. **Sharp and readable at 1080×1920.**
   - Ink outlines 2–3 px at final size.
   - Details big enough to read on a phone.
   - Labels with a paper halo.
   - Close-ups that fill the frame. A close-up hand is drawn with the kit's `PERSON.handTap` / `PERSON.handHold` (knuckles,
     creases, tendons, nails), never a mitten.
6. **Alive, and moving as it really moves.** Anything living moves a little: lashes sway, the eye blinks, a body breathes,
   steam rises, drops fall. Every movement that matters is measured from a real video, for people and for things alike (see
   «From real photos and videos, step by step»).
7. **One drawing module per episode** (`<slug>/sketch/draw.js`, `film/…`, `law/scene.js`).
   - One function per thing, with options for its states, e.g. `eyeSide({curl, wet, tear, clamp, coat})`,
     `cuticle({damage})`, `keratin({bend, broken, water, reform})`.
   - The shots then only place and animate the drawings.
8. **People: always the shared person kit** (`videos/_templates/people/person.js`), dressed for the topic.
9. **Show the drawings before the shots.**
   - Build a review page with one panel for each key moment of the script (`videos/lash-curler/sketch/review.html` +
     `panels.js`).
   - Screenshot it and send it to the user.
   - Redraw what they name.
   - Write the shots and render only after they approve («تمام الرسومات»).

## The «البروتين» look (locked, `videos/keratin-hair/`)

What the user approved and wants in every video:
- **The hook frames are over-detailed on purpose** («الهوك تكون تفاصيلها زيادة عن اللزوم عشان تشد»): rebuild a real photo of the
  moment almost one to one. In «البروتين» panel 1 is the salon photo from behind: the cape with its ribbed collar, the
  top section twisted into a bun of three rope wraps with twist ridges and fly-aways, a real claw clip (two curved jaws,
  hinge, long teeth), a red duck-bill clip with its spring, the pink wide-plate iron with its LCD «230°» and buttons, smoke,
  a red tail comb in a black-gloved hand, the stylist's hand on the iron. Then a face close-up that acts (tears, squint).
- **Hair is drawn strand by strand**, hundreds of seeded strands over a dark base (`lock()` in `keratin-hair/sketch/draw2.js`),
  with a soft feathered sheen band (a vertical gradient clipped to the lock), never a box of light and never
  strand highlights that all start and stop on one line (jitter each one).
- **Real tools traced from photos**, each with every real part (the iron's arms, plate edge, chrome band, LCD, swivel cord;
  the dryer's outline traced with `trace.py`, its grille, switch and cord).
- **Real objects for comparisons** (the roof tiles for the cuticle overlap, upper rows over lower rows; fabric with
  stitches; a lab jar), each shaded.
- **Science close-ups** in shaded circles (keratin coils and their bonds, the H2C=O molecule as ball and stick, cuticle
  scales on a shaded fibre, a skin cut with each layer).
- **People only from the person kit**, big in the frame, labels pinned to `joints` (head, chest), never guessed offsets.
- Leader-line labels and coloured chips in Arabic, one caption line under a rule, the cream graph-paper card.
- Make the sheet with `review.html` + `panels.js` + `shot.js` (copy them from `videos/keratin-hair/sketch/`) and send it
  before any shot or render.

## From real photos and videos, step by step (locked, «هوا سام» `videos/cairo-smog/`)

**A. Photos, for what things look like**
1. Go through the script and list everything that will be drawn, one row each: the thing, the angle the shot needs, the
   parts that must show.
2. Find **two real photos of each** (one for the outline at the right angle, one for the details), of the exact thing:
   the Toyota HiAce that Cairo drives and not any van, the London bus of 1952 and not a later model. Check the model, the
   year and the place before using a photo. For the inside of the body, a labelled diagram and a microscope picture.
3. **What cannot be found or opened from the session, ask the user for:** a numbered list, two photos per number, each with
   the angle and what must be visible, in one message they can pass on. They bring the photos; never fill the gap from memory.
4. A photo shot at an angle is straightened first (a car: from its two wheels), then traced.
5. Write the drawing in the photo's own pixels, then place and scale it (`videos/cairo-smog/sketch/traced.js`): the
   proportions stay true. Sample the colours from the photo too (the haze, the plaster, the paint).
6. Shapes too many to draw by hand are **grown inside the real outline** by a small script, e.g. the airway tree and the
   capillary nets in `videos/cairo-smog/sketch/anatomy.py`.
7. A crowd of things keeps its real order: which one stands in front, how they overlap, what sits on the roofs, how the far
   ones fade in the haze (`city.js`).
8. **Smoke, dust, steam and fog:** `sketch/tools/smoke.py`, made after photos of real plumes, in layers (`cu`, `billow`,
   `bank` in `videos/cairo-smog/sketch/things.js`). Never circles or ellipses.

**B. Videos, for how things move**
1. **People:** the clips in `people/mocap/clips.js`, or a real video measured with the tools there («Real movements» in
   `people/README.md`).
2. **Things, animals, water, cloth, machines:** find a real video of that movement, look at it as a strip
   (`ffmpeg -ss T0 -t LEN -i clip.mp4 -vf "fps=8,scale=240:-1,tile=8x3" -frames:v 1 strip.png`) and read off the path, the
   order of the parts, the seconds one cycle takes, and where it speeds up and slows down. Write those numbers beside the
   function that moves the drawing.
3. Put the contact right by hand: fingers on the handle, feet on the ground, wheels on the road.

**B2. After every body movement: zoom inside (the user's rule, December 26 2026).**

Whenever a body moves on screen (in the hook, or anywhere in the video), the very next shot goes **inside** and shows what that
movement does there, without being asked. In every video, every style, every skill.
1. The movement plays first, from a real video. Then the camera flies into the exact place that moved and the inside opens
   from that point, with no cut (`dive()` at the end of `videos/mental-load/sketch/panels.js`).
2. Show the parts that really do that movement: the muscle that shortens and swells, the tendon it pulls, the joint and bone
   that turn, the nerve signal arriving, the vessel, the lung, the heart, the brain area. Trace them from an anatomy atlas
   (Gray's plates are public domain), never from a stock picture alone: many have invented tendons.
3. Show the **effect** on each part, moving in step with the body: tension in warm red, load on the discs, blood, signal.
   Keep a small window of the person doing the movement in the corner, so the link is clear.
4. Two to four labels, the dot on the part itself, and one short line of narration that says what happens.
5. Only what is true: say which muscles work and how; no invented damage or disease.
The set to copy: `ML.arm`, `ML.back`, `ML.headIn`, `ML.brain` in `videos/mental-load/sketch/body.js`.

**C. Sources.** Photos and videos are only looked at and measured: never shown, never saved in the repo (real footage in a
story, and the small «الصورة الحقيقية» box when the user asks for one, follow their own rules). Write each one in
`<slug>/refs/SOURCES.md`, one table for drawings and one for movements. When the licence asks for a credit (CC BY), it goes
in the captions.

**D. Approval.** Send the user the review sheet (one panel for each key line of the script) and the short motion test
(`videos/cairo-smog/sketch/motion.js`), fix what they name, and start the render only after they say the drawings are fine.

**Pitfalls already met:**
- `o.x || default` treats 0 as missing: an opacity or size option of 0 needs `o.x == null ? default : o.x` (an overlay
  lock with `baseOp: 0` came out as an opaque box over the hair).
- Highlights on a lock that all start and end at the same height read as rectangles: jitter them per strand.
- `PERSON.front`: `joints.head` is 166 units above the hip at s=1; place faces and labels from `joints`, not by hand.
- A horizontal gradient on a shape with zero height renders black: use a plain colour there.
- Mirror a bend's sign when a part faces the other way (lashes on the lid cut first bent the wrong way).
- Check a label runs inside the frame at the zoom the camera uses.

## The link-in-bio hook (every video, every skill)

Also fixed by the user: every video carries the line
«ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.»
in the middle of the script, after the first big explanation and before the problem/turn. Use the feminine form when the
script speaks to a woman: «ولو عايزة تعملي فيديوهات زي دي… دوسي على اللينك اللي في البايو.» The next line goes back to the
topic: «نرجع لـ…» or, in a story, the story simply carries on.

How it is staged:
1. The explanation blurs and dims.
2. A phone rises in a hand, showing the channel's profile.
3. A finger taps «اللينك في البايو», with a ripple on each tap.
4. On the next line the phone drops away, the blur clears and the drawing carries on.

All of this is one shared call: `videos/_templates/link-hook/hook.js` (read its header; demo `link-hook/demo.html`).
In `en.txt` the line is «And if you want to make videos like this… tap the *link in the bio*.»
