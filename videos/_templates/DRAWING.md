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

The reference is `videos/lash-curler/sketch/draw.js` and its review sheet `videos/lash-curler/review-drawings.png`. Earlier
examples of the same method are «الولادة» (`videos/birth-sample/sketch/draw.js`) and «الليزر» (`videos/laser-hair/sketch/draw.js`).

## The method (every object, body part, machine, animal, place and person)

1. **Real pictures first, for every thing in the script.**
   - Get one or two real photos of each thing (Wikimedia Commons direct file URLs, Magnific `stock_search`, Pexels), plus a
     labelled diagram or cross-section when the video shows the inside (a hair shaft, an eyelid, an engine).
   - **Anything inside the body is drawn from real anatomy pictures** (a labelled anatomy diagram or cross-section, and a
     real photo of the outside), with every real part in it, clear and eye-catching at phone size (the user's rule again
     after «المسام», `videos/pores/`, for every skill and every drawing style: «تفاصيلها دقيقة ومرسومة بوضوح من صور حقيقية
     أو صور تشريح حقيقية وتكون واضحة وتشد»).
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

**Pitfalls already met:**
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
