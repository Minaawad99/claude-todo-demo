# People: how every person is drawn, in every skill

**The user's fixed rule (after the person demo, November 2026):** every person in every «إيه الحكاية؟» video is drawn with
this kit, in every skill: «اسكتش» (sketch), the cartoon `animation` skill, `story-2d`, «لو» (`law`), and any skill made later.
No other way of drawing people: no stick figures, no ball heads, no faceless flat salmon figures, no joints drawn as
circles or pins, no dots marking joints.

The reference is the 30-second demo `videos/person-demo/` (rendered as «الشخصية-الجديدة-تجربة-3»). The look comes from the
channel's Gemini cover `brand/eh-elhekaya/naps-gemini-art.jpg`: a clear face, joints in the right place, five-finger hands.

## Load it

```html
<script src="../_templates/people/person.js"></script>   <!-- path from the episode's page; it needs nothing else -->
```

It is self-contained (its own helpers) and exposes `window.PERSON`:

| call | what it draws |
|---|---|
| `PERSON.front(o)` | the person from the front or three-quarter: sitting, standing, reaching, pointing, the hand on the forehead |
| `PERSON.side(o)` | the same person in profile: walking, bending, lying down (`rot: -90` = flat on his back) |
| `PERSON.walkPose(phase, amp)` | a walking cycle for `side()`: legs and arms for one phase (radians) |
| `PERSON.sideHipY(o, floorY)` | the hip height that puts the lower foot exactly on the floor (no sinking, no floating) |
| `PERSON.mix(a, b, k)` | tween two `front()` poses |
| `PERSON.sofaFront(cx, floorY, w, s)` | a sofa at the same scale |
| `PERSON.hand(...)`, `PERSON.head(...)` | a hand or a head alone, for close-ups |
| `PERSON.handTap(tip, ang, s, o)` | a big close-up hand pointing and tapping (back of the hand, knuckles, creases, tendons, nails, sleeve cuff), fingertip on `tip` (added for «مكبس الرموش») |
| `PERSON.handHold(rect, s, o)` | a hand holding a phone `{x0,y0,x1,y1}`: returns `{back, front}`, draw back, the phone, then front |
| `PERSON.baby(o)` | an infant on its back seen from above (arms up by the head, frog legs, footed sleepsuit, sleeping face; `hat`, `flush`, `sweat`, `face.eyes`), added for «البطانية على الوش» |
| `PERSON.outfits` | the outfit presets (see «Clothes follow the topic») |
| `PERSON.colors`, `PERSON.setInk(c)` | the palette (skin, hair, shirt, trousers, socks) and the outline colour, to match the skill's look |

The same names are also plain globals (`person`, `personSide`, `walkPose`…) where the name is free. The story kit has
its own `person()`, so in `story-2d` always call `PERSON.front` / `PERSON.side`. The option lists are at the top of
`person.js`; `videos/person-demo/index.html` shows every pose used so far.

## The rules it keeps (keep them when you pose it)

0. **Shaded and solid** (the user's rule after «الولادة»): `front()` and `side()` put one volume filter over the whole
   figure, light from the top-left and shade on the bottom-right edge of every limb, the head and the trunk, so the
   body reads round. It is on by default; `vol: 0.6` softens it, `vol: false` turns it off (only for tiny figures).

1. **Real proportions** (Drillis & Contini, H = 400 units at s = 1):
   - heights: hip joint 0.52H, shoulder joint 0.818H, chin 0.87H;
   - segment lengths: thigh 0.245H, shank 0.246H, upper arm 0.186H, forearm 0.146H, hand 0.108H;
   - widths: shoulder joints 0.22H apart, hip joints 0.10H apart;
   - head: 0.13H tall.

   With the arms hanging, the wrist is at the top of the thigh and the fingertips at mid-thigh. Furniture is to the same
   scale: sofa seat 0.26H, arms 0.37H, back 0.49H; table 0.43H.
2. **Joints hidden inside one flowing outline**: an arm is one shape from the shoulder through the elbow to the cuff, and
   a leg one shape from the hip through the knee to the hem. They thicken at the shoulder, forearm, thigh and calf, and
   the cloth folds inside the bend. Never a circle at a joint.
3. **A reaching arm is a straight line** (`straight: true`): a stretch overhead or a reach to a shelf goes from the
   shoulder to the fingertips with no elbow sticking out. Elbows bend only forward and up; knees bend only backward.
4. **Hands with five fingers**:
   - each finger has three joints, tapers to the tip, and has a nail;
   - the thumb grows out of the palm's heel;
   - poses: `open`, `relaxed`, `flat`, `fist`, `point`, `thumb`;
   - a curled finger shortens toward the viewer, as a real fist does; it does not coil;
   - a hand lands on the real spot: the forehead with the elbow out to the side, the thigh, the belly.
5. **A face that acts, drawn close to a real one** (the user's rule after the orthodontics ad, Dec 2026: "more detail, closer
   to life"):
   - eyes: an almond shape with the inner corner low, the lid's shadow on the white, an iris with a dark rim, two catchlights,
     a lid crease, the lower lid, a tear duct; a smile pushes the lower lid up;
   - brows: a tapered mass (thick inside, an arch, a thin tail), `neutral`, `raised`, `worried`, `angry`;
   - nose: the bridge's shade, a lit tip, both wings and nostrils in a dark skin tone (never heavy ink);
   - mouth: philtrum, lips with a cupid's bow and a fuller lower lip, smile folds; `neutral`, `smile`, `grin` (upper teeth one
     by one), `open`, `o`, `frown`, `yawn`, `pain` (clenched teeth; with `eyes: 0, brows: "worried"`); `face.braces: true` or a colour puts brackets and a wire on a grin;
     `face.stubble: true` darkens the beard area; `laugh` (eyes squeezed shut, the mouth wide open with teeth and tongue; pass
     `eyes: 0`) and `talk` with `face.jaw: 0…1` (a speaking mouth, driven by the voice);
   - `face.beard`, `face.moustache` and `face.glasses` (`true` or a frame colour) work on any man or woman;
   - ears with rim, inner fold and bowl; a man's short hair is fuller on top, swept from a side parting, faded at the sides,
     with thin sideburns; a man's jaw is wider and squarer;
   - the neck is 0.065H wide, with its muscles, an Adam's apple on a man and the chin's shadow; in profile it leans forward
     from the shoulders, with the jaw's angle under the ear;
   - tired eyes, blinks; a three-quarter `turn` and a profile head in `side()`.
   - Sleeves start on the shoulder's slope and round over the deltoid (front and side views), so no square sleeve end ever
     sticks up above the shoulder. In front view the top line slopes down from the neck to the shoulder point and the sleeve
     cap sits under it, so a T-shirt never looks padded; the shoulder rises with the arm when the arm is raised.

   The face shows every reaction: shock, relief, dizziness, sleepiness. `face.nose: {w, l}` widens or lengthens the nose, so two
   people don't share one face.
6. **The right view for the action**:
   - front or three-quarter for sitting, standing, reaching and reacting;
   - side view for walking, bending and lying down. Lying on a bed or sofa is flat on the back
     (`PERSON.side({... rot: -90})`), head on the pillow, not propped up;
   - walking uses `walkPose` and `sideHipY`. The leg on the floor stays straight, the other bends just after it leaves
     the floor, and the arms swing against the legs.
6b. **The seat turns with the thigh** (the user's fix after «رفع الرجلين», Dec 2026): in `side()` a woman's seat follows the
   near thigh when the hip bends (sitting, legs raised, lying with the legs up the wall), so it never hangs below the hip like a
   bag or a tail. Never draw a seat or hip bulge fixed to the trunk.
7. **Alive in every frame**: breathing (`breath`), a small head sway, blinks. He is never frozen through a line.

## Clothes follow the topic (the user's rule)

The body, face, hands and proportions never change; **the clothes change with every topic**. Before drawing, decide who
each person is in that story and dress them for it: a doctor in a lab coat, a site worker in a hi-vis vest and hard hat,
a pilot in a uniform and cap, a cook in an apron, someone at home in a sweater and socks.

```js
PERSON.front({ ..., outfit: "doctor" })                                    // a preset
PERSON.side({ ..., outfit: { base: "worker", colors: { vest: "#e2c12a" } } })   // a preset with changes
PERSON.front({ ..., outfit: { top: "shirt", tie: true, over: "labcoat", hat: null, feet: "shoes", colors: {...} } })
```

- **Presets** (`PERSON.outfits`): `home` (sweater, socks; the default), `casual` (T-shirt, shoes), `office` (shirt and tie),
  `doctor` (shirt, tie, lab coat), `worker` (T-shirt, hi-vis vest, hard hat, boots), `pilot` (white shirt, tie, epaulettes,
  pilot's cap), `chef` (shirt, apron, cap), `scrubs` (a dentist's or nurse's scrubs: V neck, short sleeves, chest
  pocket, scrub trousers; added for a dental clinic ad), `suit` (a two-button jacket with notched lapels, a pocket square and a
  tie, or `bow: true` for a bow tie; weddings, offices; added for «الرصاصة اللي بتفضل جواك»), `robe` and `womanRobe` (a terry
  bathrobe with a shawl collar and a tied belt, bare shins, slippers; added for «الدش المولع»), `egypt` (an ancient Egyptian: a
  pleated kilt over a linen tunic and a beaded broad collar, front view). See them all, front and side: `videos/person-demo/outfits.html`.
- **A woman** (added for «الليزر», approved by the user): `woman` (rose sweater, jeans) and `womanCasual` (T-shirt). The
  same joints; `hair: "long"` (wavy hair over the shoulders, a side parting, a fringe) and `fem: true` (lashes, tinted lips,
  blush, softer shoulders, a waist, the bust, wider hips and seat, front and side), which work with any outfit, e.g.
  `{ base: "doctor", hair: "long", fem: true }`. Demo: `videos/person-demo/woman.html`. Keep it modest and clothed.
- **A baby** (added for «جزمة البيبي»): `age: "baby", outfit: "baby"`, front and side: baby proportions (big head, short
  chubby limbs), its own face with fine hair, bare feet with toes; `face.mouth: "cry"` and `face.tears: true` make it cry. In side view
  `legs: [{ ..., noFoot: 1 }]` leaves the foot out when a shoe is drawn over it.
- **A woman in a hijab** (added for a nutrition clinic's videos): `hair: "hijab"` with `fem: true` works with any outfit: the
  scarf frames the face (a band over the forehead and down the cheeks, under the chin, a fold where it turns), covers the ears,
  and falls over the neck and shoulders to the chest, front and side. Colours `hijab`, `hijabD`, `hijabL`. Presets `doctorHijab`
  (white lab coat over a shirt, dusty-blue scarf) and `womanHijab` (sweater, beige scarf).
- **London, 1952** (added for «هوا سام»): `londoner` (overcoat, tie, bowler) and `bobby` (policeman's dark coat and helmet).
- **A mask** (front view): `face: { mask: "n95" }` (a moulded cup, nose clip, two straps) or `"surgical"` (pleats, ear loops); it turns with the head. `PERSON.mask(kind)` draws it alone (head units, face centre 0,0), for a mask still in the hands.
- **A bride and a groom** (added for «غشاء البكارة», `videos/hymen/`): `groom` (buttoned dark suit, notched lapels, bow tie, a flower and a
  pocket square) and `bride` (long-sleeved lace dress with a full skirt, white hijab, a crown and a sheer veil), front and side.
- **Ages** (added for «منورين يا رجالة», `videos/hymen-reply/`), with any outfit, front view: `age: "old"` (grey receding hair,
  forehead lines, crow's feet, folds; lighter on a woman) and `age: "child"` (a bigger head, big eyes, a small nose, a narrow body;
  draw it at .62 to .9 of the adult's `s`). Pass the same `age` to `frontHipY`.
- **A family** (same episode): `father` (navy suit, burgundy tie, a flower), `friendSuit` (grey suit, bow tie), `friendShirt` (white
  shirt, bow tie, braces), `grandpa` (knitted waistcoat over a shirt), `grandma` (hijab, long cardigan), `girl` (tulle party dress, a
  sash, a hair bow).
- **Two people who touch:** draw the one behind first, then the other, then a small clipped window of the first one's hand on top, so
  a hand really lies on an arm. An arm round a shoulder goes down behind the back, and only the fingers come round the far arm
  (scenes 5 and 7 in `videos/hymen-reply/sketch/shots.js`: `win`, `disc`, `grip`).
- **The parts:**
  - `top`: `sweater`, `tshirt` (bare forearms), `shirt` (collar, buttons, pocket, cuffs);
  - `closed: true` with `over: "labcoat"`: the coat buttoned to a stand collar, down to the knee, two rows of silver buttons (a greatcoat; front view), as in `bobby`;
  - `over`: `suit`, `labcoat`, `suit` (a buttoned jacket), `vest`, `apron`, `xray` (a lead X-ray apron, teal; colours `xray`, `xrayD`),
    `knit` (a waistcoat), `cardigan`, `suspenders`;
  - `bow` (bow tie), `steth: true` (a stethoscope round the neck), `gown` (full skirt), `lace`, `veil`, `dress` (a child's tulle dress, its length);
  - `tie`, `epaulettes`, `vneck` and `pocket` (scrubs);
  - `hat`: `hardhat`, `cap`, `pilot`, `bowler`, `bobby` (a London policeman's helmet), `helmet` (a cyclist's), `crown`, `bow` (a hair bow), `beanie` (a light knitted one);
  - `feet`: `socks`, `shoes`, `boots`;
  - `colors` for any of them (shirt, pants, tie, vest, coat, hat, shoes…).
- **The time and place:** clothes match the setting too. Period clothes in a story, the right uniform for the job, the
  weather, the country.
- **A missing outfit:** a firefighter, police, a nurse, a galabeya, a woman's dress, a child, a diver. Add it to
  `person.js` as a new part or preset, front and side, and add it to `outfits.html`. Never draw a different body for it.

## Cartoon figures (`toon`)

When a video asks for people that look more like a cartoon (asked for as «كارتوني أكتر… شخصيات أصغر»), use the same kit
in its cartoon mode, never another way of drawing people:

- `toon: true` on one figure, or `window.PERSON_TOON = true` before `person.js` loads its first figure to turn every figure
  on the page into a cartoon (`toon: false` keeps one real).
- The head grows 1.6 times from the chin, the legs are 0.78 as long, the trunk 0.9 and the arms 0.86. Widths, hands and
  feet keep their size, so the body reads chunkier. Change a part with `toon: {head: 1.8, leg: .7}`; a number sets the head alone.
- The face is a cartoon face: big oval eyes with a dark iris and two catchlights, thick rounded brows, a button nose, a
  plain mouth line or an open grin with a band of teeth (with `braces`), pink cheeks. The outline round the whole figure is
  thick, and the shading has hard edges (cel shading). Front and side view both have it.
- Three looks, picked with `style`: `toon: {style: "line"}` (the default: a thick ink outline round the figure,
  hard-edged shading), `{style: "flat"}` (flat vector: faint body lines, one hard shadow tone, solid dark dot eyes, a
  half-circle nose) and `{style: "soft"}` (a soft 3D cartoon: no outline, deep soft shading with a rim of light, the big
  white eyes). The face keeps a dark line in every look.
- `{style: "simple"}`: the plain flat cartoon (a round head under a bowl of hair, happy arc eyes, pink cheeks, a rounded
  sweater, straight legs, round hands, no lines on the body), from a sample a client sent. Same pose API (`legs`, `arms`
  with `to` / `rel` / `hand`, `walkPose`, `legs: "sit"`, `face`, `head`, `lean`, `breath`), front and side. Clothes come
  from the outfit like the real figure (scrubs with `hat: "surgical"` for a dentist, `doctor` gets a lab coat and a
  stethoscope, `worker`, `pilot`, `chef`, `office`, `woman`); `age: "child"` draws a child. Hands: relaxed, open, wave,
  point, thumb. With the mouth on `smile` or `grin` and no `eyes` given, the eyes are happy arcs; give `eyes` for dots
  that look and blink. Simple figures carry `data-flat`, so the sketch template's `autoShade()` leaves them flat as drawn.
  The side view also returns `joints.mouth` (it turns with `head.tilt`), for a tool, a spoon or a mirror to aim at.
  The simple figures are shorter than the real ones: a scene built round the real height (a dental chair, a counter) may
  need its furniture a little lower, or the figures placed further apart, so the big heads don't overlap.
- `o.y` is still the hip point. Stand a front figure on a floor with `PERSON.frontHipY(o, floorY)`, and a side figure
  with `PERSON.sideHipY(o, floorY)`. Cartoon figures are shorter, so frame them smaller: the whole body in the shot,
  not a head and chest filling it.

## Faces seen close (`portrait.js`): the user's fixed rule for every video, every skill (December 30 2026)

Approved on «الروج الأحمر» after the first close-up face, built from a general template, came out ugly and frightening. Open
`videos/red-lipstick/review-face.jpg` first: that is the level.

**When:** any face big enough to read its eyes or lips. Whole bodies, and heads small in the picture, stay with `PERSON`.

```html
<script src="../_templates/people/skin-tile.js"></script>
<script src="../_templates/people/closeup.js"></script>
<script src="../_templates/people/portrait/woman-data.js"></script>
<script src="../_templates/people/portrait.js"></script>   <!-- and CLOSEUP.DEFS once in the page's svg -->
```

`PORTRAIT.woman({t, red: 1, hair: "black", brows: "raised", wide: 1})` returns the head as svg text, the mouth 400 wide with its middle at 0,0; the
other options are at the top of the file. Something held to the lips and painted by a measured stroke: `videos/red-lipstick/sketch/woman.js`.

**What makes it look right, for any new face too:**
1. **Measured, not made up.** The places of the eyes, nose and lips and the light on the skin are the mean of eleven real women's faces
   (`portrait/measure.py`). The mean looks natural and is nobody in particular. Never trace one real person's face.
2. **Shade models the face, not lines.** About eighteen tone regions, softly blurred. Lines only at the jaw, lids, nostril wings and lips; no wrinkles, no pores you can count.
3. **Calm eyes.** The upper lid covers the top of the iris, the lower one touches it; lashes short; both highlights on the same side; brown, not yellow.
4. **Lips of a real size** (about 0.47 as tall as wide), fine creases, one wet highlight. Teeth in one shaded row.
5. **Hair strand by strand** in locks from the parting, with a sheen, and dark hair behind the neck so no paper shows through.
6. **She is alive:** pass `t` and she blinks; lips move from measured clips.

**A man, a child, an older person:** find at least eight front-view photos (eyes open, mouth closed), run `measure.py` without `--use` to see each photo's turn, smile and
blink, then with `--use` and `--check`, look at `mean.png`, and save the result as `portrait/<who>-data.js` with a drawing function beside `woman()`. The
photos stay out of the repo; list their numbers in the episode's `refs/SOURCES.md`.

## In each skill

- **sketch («اسكتش»):** load it next to the sketch helpers. The cream paper, ink and accent colours stay. People in close-ups
  for actions and reactions; a body cut (the throat, the lungs) still uses the real anatomy from a reference picture,
  drawn inside or beside this person.
- **animation (cartoon panel):** humans are this person, not ball-head characters. Mascots (an oil drop, a phone) may stay.
- **story-2d:**
  - call `PERSON.front` / `PERSON.side`, with `PERSON.setInk("#121419")`;
  - give each character period clothes through `colors`;
  - the cel shadow, the light and the grain of the frame go over them.

  For a character the kit can't dress yet (a long dress, a uniform, a child), add that option to `person.js` instead of
  drawing a different body.
- **law («لو»):** the reacting man is this person: `front()` for the «بس…» and «عشان كده…» reactions, `side()` when he
  walks, digs or climbs. The 2.5D scene stays around him.
- **A new skill:** load `person.js` and follow these rules from the first episode.

When a pose is missing, add it to `person.js` (and to the demo) so every skill gets it. Don't draw a person any other way.

## Real movements (`mocap/`): the user's fixed rule for every video, every skill (December 22 2026)

Every gesture a person acts (reach, pick up, eat, drink, sit down, stand up, open, push, carry, fall, point…) is taken from a
real person filmed doing it, never guessed. Before drawing the scene:

1. **Look in `mocap/clips.js`** for a clip that already has the movement (list below). If it is there, use it.
2. **If not, find a real video of it**: stock video previews (`stock_search`, video, footage, one person, whole body, still
   camera, front view or side view), the user's reference videos, or a recording the user makes. The video is only measured:
   it is never shown and never saved in the repo.
3. `bash mocap/setup.sh ENVDIR` once per machine (seconds), then
   `ENVDIR/bin/python -I mocap/extract.py clip.mp4 OUTDIR t0 t1` reads the 33 joints in 3D. **Look at `OUTDIR/clip_check.png`**:
   the skeleton must sit on the body, or take another clip.
4. `ENVDIR/bin/python mocap/retarget.py OUTDIR/clip.json name front|side|side3d t0 t1 mocap/clips.js` adds it to the shared clips (commit
   it, so every later episode has it). Options after the file name: `legs lean` (front view: both legs and the trunk's real tilt, when
   the feet are in the picture), `bend=img` or `bend=world` (front view, someone who **bends or drops the head**: from the picture, better
   when the trunk folds toward the camera, or from the 3D joints; the clip then carries the bend (`trunk`), `head.drop`, the legs and the
   hands measured from the hips, and `pose()` returns them), `pedal` (side view, on a bicycle: the crank's angle from the two thighs),
   `sg=0.2` (more smoothing for a slow movement). View `side3d` gives a side clip from a person filmed from the front. A clip that is
   measured again replaces its old line in `clips.js`; a new clip never takes a name that is already there.
5. In the scene: `MOCAP.pose("eatSofa", t, ["relaxed", "relaxed"])` gives `{lean, head, arms}` for `PERSON.front()`, and
   `{lean, arms}` for `PERSON.side()` with a side clip (plus `legs` or `crank` when the clip has them). For a balance or a sway that must
   last longer than its clip, `MOCAP.pose(name, MOCAP.sway(name, t))` goes there and back and slows into each turn. The sketch, animation, law and story-2d builds load it already; any other page adds
   `mocap/mocap.js` and `mocap/clips.js` after `person.js`.
6. Correct the contact by hand (finger tips on the mouth, on the handle, in the bag), blend in and out over about .4 s, and
   show the user a short motion test before the full render.

Clips carry arms, trunk and head. Side clips measured from now on carry both legs too (`run`), and so do front clips made with `legs` or
`bend` (`balanceBeam`, `babySteps`, `oneLeg`, `holdThigh`): `pose()` then returns `legs` (keep the planted foot still by moving the hips).
Other legs come from `walkPose` and the `legs` presets. **Walking is measured too:** `MOCAP.walk("walk", strides, {amp, hands})` gives legs, arms
and lean for `PERSON.side()`, and `MOCAP.travel("walk", strides, {amp})` × scale is how far he has moved, so the planted foot never slides.
`mocap/walkcycle.py` makes such a cycle from a clip of someone walking in profile. A knee lifted above the hip, or `legs.over: 0 | 1`, is
drawn in front of the trunk. In front view a lifted leg takes the hips' cloth with it and its foot points along the shin. Lying down has no clip yet.

| Clip | View | Movement | Length |
|---|---|---|---|
| `putShoe` | side | crouched, both hands forward and down, putting a shoe on a child's foot (from «جزمة البيبي») | 3.6 s |
| `babySteps` | front | a baby's wobbly steps, legs included (made with `--legs`; use with `age: "baby"`) | 2.8 s |
| `eatSofa` | front | seated, hand from the lap up to the mouth and back | 3.8 s |
| `reachFridge` | side | walks up and reaches forward at chest height | 1.7 s |
| `cough` | front | stands, a hand to the chest, the other to the mouth, bends into the cough | 4.2 s |
| `maskOn` | front | lifts a mask to the face and hooks both loops behind the ears | 5.6 s |
| `openCurtain` | front (filmed from behind, mirrored) | both arms high and wide, parts the curtains, arms come down | 3.6 s |
| `run` | side | a full run, arms and legs both measured (put the hip with `sideHipY`) | 3.0 s |
| `coughFist` | front | one fist up to the mouth, coughs into it, arm comes down | 2.6 s |
| `oneLeg` | front | lifts a knee, holds it with both hands and balances on the other leg (with legs) | 6.4 s |
| `walk` | side | one real stride, averaged over six (Magnific footage 4288128), both legs, arms and trunk, looping | 1.4 s |
| `legHit` | front | struck in the leg: the hands fly down, the trunk folds, the knee gives (Magnific footage 1681746; the feet are cropped, so take the legs from elsewhere) | 3.6 s |
| `holdThigh` | front | bent over, both hands round the right thigh, then slowly straightening (with legs; Magnific footage 4581372). Played backwards he bends and grabs it: `GK.man()` in `videos/gunshot/sketch/draw2.js` | 6.0 s |
| `shrugDoc` | front | a shrug with both palms open to the sides: "I can't tell" | 5.1 s |
| `crossNo` | front | both forearms raised and crossed in an X: "no, not allowed" | 4.9 s |
| `fingerNo` | front | one raised finger wagging "no" | 5.4 s |
| `shockChest` | front | hears a surprise and puts the hand on his chest (from about 5.4 s) | 9.5 s |
| `bellyHand` | front | both hands press the belly in pain (1 to 4 s; later one hand moves to the waist) | 6.2 s |
| `bellyBend` | front | holds the belly and bends forward with the cramp | 7.8 s |
| `balanceBeam` | front | balancing on one leg on a beam, the other leg lifted to the side: trunk, arms and both legs (`legs`) | 2.3 s |
| `rideBike` | side | pedalling steadily with the hands on the bars: the trunk, and the crank's angle (`crank`, 0 = near thigh at its highest) that the feet follow (`Z.rider` in `videos/hymen/sketch/draw3.js`) | 12.0 s |
| `handHeart` | front | the hand rises and rests on the heart (from about .8 s, then holds) | 3.2 s |
| `worryHands` | front | both hands rub each other at the waist, nervous | 7.6 s |
| `laughClasp` | front | hands clasped low, the head goes back laughing (1.4 to 1.9 s) | 2.8 s |
| `comfortHer` | front | a seated husband: one arm round his wife, the other hand on her arm | 5.4 s |
| `scaldShock` | front | gasps, elbows fly up, both hands grip the head (shock, scalded, panic) | 3.7 s |
| `frightRecoil` | front | standing, jumps with fright, hands to the face | 1.9 s |
| `washHair` | front | both hands rubbing in the hair (shampoo, scratching the scalp) | 2.4 s |
| `rubArmsCold` | front | arms crossed, hands rubbing the sleeves to warm up | 7 s |
| `scratchForearm` | front | one hand scratches the other arm near the elbow | 1.8 s |
| `crampFold` | front | both arms close round the belly, she folds forward with the pain and comes back up | 7.4 s |
| `rubBelly` | front | both hands rub the lower belly in slow circles | 7.4 s |
| `holdBottle` | front | holds a hot-water bottle on the lower belly, swaying | 5.4 s |
| `backPain` | front | one hand on the belly, the other goes to the lower back (give that arm `behind: true`) | 6.6 s |
| `crampSofa` | front | seated, hands on the belly, rocks and bends with the cramp | 7.4 s |
| `coughFistSeated` | front | seated, a cough into the right fist, head turned, trunk leaning. On the front view pin the wrist on the mouth with `front: true` (see `cough()` in `videos/quit-smoking/sketch/panels.js`) | 6.4 s |
| `smokeSide` | side | a cigarette held at the lips, lowered, then up again. Filmed from the front, the side angles come from its depth (`side3d`); only the first arm is measured well. Pin the cigarette on the lips (`smoker()` in `videos/quit-smoking/sketch/shots.js`) | 6.8 s |
| `foreheadHand` | front | standing, the hand rises to the forehead and rests there, head tilting (headache, worry). Pin the fingertips (`forehead()`, same file) | 5.5 s |
| `complain` | front | standing, an open hand raised in protest, then dropped | 2 s |
| `coughChest` | front | standing, a cough into the fist, then the hand rests on the chest | 3.4 s |
| `deepBreath` | front | standing, both hands rise from the belly to the chest and go down with a deep breath | 6.5 s |
| `shrug` | front | standing, opens both arms out ("where did it go?"), holds, lowers them | 4.8 s |
| `dizzyHead` | front | raises one hand to the forehead, head tilts, sways (set the fingertips on the forehead by hand) | 7.2 s |
| `waveSmoke` | front | waves smoke away in front of the face, head turns away (viewer-left arm) | 5.0 s |
| `coverNose` | front | seated, a hand comes up over the nose and mouth (viewer-right arm) | 4.0 s |
| `coughFistBend` | front | coughs into the fist, the trunk bends (viewer-left arm) | 5.9 s |
| `smokeCig` | front | a cigarette hand between chest and mouth (viewer-left arm; elbows were out of frame, so estimated) | 6.4 s |
| `openCurtainSide` | side | reaches out and pushes a curtain or window open | 2.5 s |
| `washArm` | front | standing, scrubs his chest, neck and arms in the shower (measured from a stock clip) | 3.8 s |
| `holdElbow` | front | arms down, then one hand takes hold of the other forearm and he looks at it | 3.6 s |
| `raiseHand` | front | one hand comes up beside the shoulder, the fist opens into a flat palm, the head tilts toward it | 3.5 s |

Some examples named in this file live in an episode that is still on its own branch, not on `main`: `quit-smoking`
(`claude/inspiring-hypatia-fkgpq9`), `gunshot` (`claude/youthful-hawking-h9z9d9`), `hymen` and `hymen-reply` (`claude/eloquent-gates-9mhve9`),
`incense` (`claude/adoring-goodall-3p58su`), `hot-shower` (`claude/quirky-bohr-8v2i5s`). Open one with
`git fetch origin <branch>` and `git show FETCH_HEAD:videos/<slug>/…`.

`mocap.js` keeps every wrist inside what a real wrist does (the landmarks of a hand that points at the camera give any angle), lets
a hanging hand follow its arm, and smooths the series, so a hand never snaps round.
The head tilts on the neck, not about its own middle, and a scarf or long hair stays on the shoulders. A measured tilt is kept to 12
degrees at most, because more reads as a broken neck on a drawn head. A clip whose head still moves too much takes `"head": 0…1` in its
line of `clips.js`: it calms the tilt and the turn together (`shrugDoc` has .45, after the user said the doctor turned her head wrongly
and too much).
An arm that must cover the face or a scarf (`crossNo` in a hijab) takes `front: true` in its `arms` entry, while it is raised.

Hands on the head: `arms: MOCAP.onHead(o, pose, w, [dx, dy])` puts each wrist where it really was beside the head, so it touches the
kit's head too (`w` 0..1 blends it in). `split: true` in `front()` gives the arms back apart (`.arms`), to draw hair or foam between
the body and the hands. Clips placed on scenes: `videos/hot-shower/sketch/motion.js` (test page `motion.html`, frames with `motionshot.js`).

Options for close shots: `fineHair: true` draws long hair strand by strand with a soft sheen; `loose: true` in the outfit gives a roomy top;
`arms[i].behind: true` puts that arm behind the trunk (a hand on the lower back).

Hand-to-mouth contact for the smoke and cough clips: `Z.act()` and `Z.FX` in `videos/incense/sketch/draw2.js`.

In `front()` an arm takes `elRel: [dx, dy]` (from the shoulder) or `elTo: [x, y]`: the elbow is then given, and the arm may be
shorter than its full length because it points toward the viewer. For a person bent toward us: `trunk` (below 1, the trunk looks
shorter), `head.drop` (0..1), and arms given from the hips with `hip: [dx, dy]` / `elHip: [dx, dy]`. `overLegs: function (joints)` returns SVG laid
on the trousers but under the jacket and the hands (a stain, a bandage).
