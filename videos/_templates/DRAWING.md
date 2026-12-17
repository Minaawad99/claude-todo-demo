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
section «The «البروتين» look» below says what makes it. Earlier examples of the same method are «مكبس الرموش»
(`videos/lash-curler/sketch/draw.js`, `review-drawings.png`), «الولادة» (`videos/birth-sample/sketch/draw.js`) and «الليزر»
(`videos/laser-hair/sketch/draw.js`).

## The method (every object, body part, machine, animal, place and person)

1. **Real pictures first, for every thing in the script.**
   - Get one or two real photos of each thing (Wikimedia Commons direct file URLs, Magnific `stock_search`, Pexels), plus a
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
6. **Alive.** Anything living moves a little: lashes sway, the eye blinks, a body breathes, steam rises, drops fall.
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
