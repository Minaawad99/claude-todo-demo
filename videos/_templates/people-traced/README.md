# «الأشخاص المرسومين»: the traced-people method

The second way to draw people, beside the shared person kit (`videos/_templates/people/person.js`, «الأشخاص القديمة»).
**At the start of every new video, ask the user which of the two to use** (CLAUDE.md). Never mix the two in one video.

The person is drawn by an image model (Magnific, `images_generate`) in one pose, in a flat 2D vector style. `rig.py` traces
it into flat-colour vector layers and cuts it into moving parts (head, a forearm, a hand). `rig.js` (`RIG.draw`) draws the
rig in any frame with motion: the head tilts and nods, an arm lifts and gestures, the eyes blink, the body breathes,
sways and jolts. First made for «ليه ممنوع تغسلي المهبل من جوه؟» (`videos/douching/`).

**What it can do and what it can't:** small turns of parts about their joints and whole-body motion. It can't walk, sit
down or change pose inside one shot. Every new pose is a new image, so cut between poses (or cross-fade them, 0.25 s).

## Files

- `rig.py`: `python3 rig.py pose.png out.rig.json pose.cfg.json`. Traces the drawing and splits it into parts.
- `rig.js`: `RIG.draw(rig, t, {x, y, h, flip, motion, over, still, lids})`. Returns SVG with the feet at `(x, y)` and height `h`.
- `grid.py pose.png grid.png`: the drawing with a grid labelled in its own pixel coordinates. Read every polygon and point
  from this image.
- `check.py pose.png pose.cfg.json check.png`: draws the cfg's boxes, pivots, eyes and skin sample on the drawing.
  **Always look at it before tracing.** A box read off by 100 px cuts the hair or misses the hand.
- `cast/<character>/`: the ready characters. For each pose there is:
  - `<pose>.jpg`: the model's image;
  - `<pose>.png`: the same image ×2 with Lanczos, which is what gets traced;
  - `<pose>.cfg.json` and `<pose>.rig.json`;
  - `rigs.js` (one per character): loads them all as `CAST["<character>"]["<pose>"]`.

## Ready cast

| character | poses | look |
|---|---|---|
| `woman-casual` | `hook-test` (holds a test up and looks at it, worried) · `asks` (palm up, «طب…؟») · `shocked` (hands on cheeks) · `belly-pain` (hands on the lower belly, wincing) · `thumbs-up` (smiling) · `shy` (hand at the neck, awkward smile) | Egyptian woman, late 20s, long dark-brown hair, cream t-shirt, blue jeans, white sneakers |
| `doctor-f` | `explains` (smiling, palm open) | woman doctor, 40s, hair tied back, white lab coat, blue blouse, stethoscope |

Reuse a character when a video needs the same kind of person. Add poses to it with its first image as the reference.

## Making a new character or pose

1. **Base image.** Prompt (fill in the person and the clothes for the topic):
   «Full-body front view of [who], standing, facing the viewer, whole figure from head to shoes visible with space around
   them. [hair, clothes for the topic]. [pose and feeling]. Anatomically correct proportions, natural hands with five
   fingers. Flat 2D vector illustration, thin even dark-brown outlines, flat colours, no gradients, plain [background]
   background.»
   - Use `aspectRatio: 9:16` with count 2 and pick the better one.
   - **White clothes (a lab coat, a white shirt) need a coloured background**, for example «plain solid pale mint-green
     background (#cfe3d4)». White on off-white cannot be separated.
2. **More poses.** «The same [person] as in the reference image, same face, same hair, same clothes, same flat 2D vector
   illustration style and colours, plain off-white background. Full body, front view… New pose: …».
   - Pass the base image in `references` as `{type: "image", identifier}`.
   - One call per pose (count 1).
   - On the free plan there are 20 images a day. Count them before you start.
3. **Fetch it.** `creations_read` with `hq: "medium"` saves a 457×800 JPG under `tool-results/`. Copy it from there, because
   the CDN download is blocked by the proxy. Then make the ×2 PNG:
   `Image.open(src).resize((w*2, h*2), Image.LANCZOS).save(...)`.
4. **Configure.** Run `grid.py`, then write `<pose>.cfg.json`:
   ```json
   {"k": 13, "merge": 22, "island": 30, "gapBg": 1500,
    "skinAt": [x, y],
    "eyes": [[x, y], [x, y]],
    "parts": {
      "head": {"pivot": [neck x, neck y], "z": 2, "poly": [[...]]},
      "hand": {"pivot": [elbow or wrist], "z": 3, "fill": "all", "poly": [[...]]}},
    "motion": {
      "head": {"amp": 2, "period": 2.8, "nod": [[from, to, deg]]},
      "hand": {"amp": 4, "period": 1.3, "lift": -12, "shake": 0.5},
      "breath": 0.005, "sway": 0, "jolt": false, "blink": [2.3, 4.9]},
    "over": {"hand": "<svg drawn on top of the part, in the drawing's coordinates>"}}
   ```
   - `skinAt` is a skin pixel, on the neck. Blink lids are painted in its colour.
   - `eyes` are the eye centres. Leave them out, or set `blink: []`, when the eyes are closed or wide in shock.
   - **head**: a box over the whole head and the hair, cut straight across the neck. Hair hanging below the cut stays
     on the body.
   - **arm part**: a polygon round the forearm and hand, with the pivot at the elbow. `fill: "all"` paints the body
     behind it, so lifting the arm leaves no hole. To keep the skin out of that fill, use `skipIn` (a polygon) with
     `skip` (a list of skin colours), or `fillAt` (a pixel whose colour fills the `skipIn` zone).
   - **A thin prop the hand holds** (a test stick, a pen) goes into the arm part with `lightOnly` (a polygon), so the
     neck or shirt around it stays on the body.
   - Hands that touch the face (shock, a hand at the neck) cannot move apart from the head. Give that pose no parts and
     let it act with `jolt`, `sway` and `breath`.
   - `z` below 2 draws a part behind the body, for example an arm that hangs behind the hip.
5. **Check, trace, look.** Run `check.py` and look at it. Run `rig.py`. Then draw the pose at rest and at its strongest
   motion (`RIG.draw(rig, t)`), and look at the seams, the neckline and the elbow before using it.
6. **Store it.** Put the pose in `cast/<character>/` and rebuild that character's `rigs.js` (the loop at the end of this
   README).

## Using it in a sketch episode

- Load `../../_templates/people-traced/rig.js` and `cast/<character>/rigs.js` in the episode page. With the sketch
  template, add both to `build.py`'s script list.
- Draw with `RIG.draw(CAST["woman-casual"]["asks"], t - shotStart, {x: 320, y: 760, h: 700})`.
  - Start each shot's `t` at 0, so `lift` and `jolt` play when the pose comes in.
  - `flip: true` mirrors the person.
- The rig carries its own colours (a flat illustration with fine outlines). Everything else in the shot stays in the
  sketch style: the cream graph-paper card, the labels and the drawings.
- People are big and full-length in this method. For a crowd or tiny people far away, use the person kit, if the user
  chose it for that video, or a new image.

## Rebuild a character's rigs.js

```python
import json, glob, os
d = "videos/_templates/people-traced/cast/woman-casual/"; name = os.path.basename(d.rstrip("/"))
rigs = {os.path.basename(f)[:-9]: json.load(open(f)) for f in sorted(glob.glob(d + "*.rig.json"))}
open(d + "rigs.js", "w").write('(window.CAST = window.CAST || {})["%s"] = %s;\n' % (name, json.dumps(rigs, separators=(",", ":"))))
```
