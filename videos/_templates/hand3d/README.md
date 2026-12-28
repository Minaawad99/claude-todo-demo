# hand3d: a real 3D right hand for close-ups

A rigged hand and forearm (MakeHuman, CC0) with the skin of the user's own Gemini cover picture. Use it when a hand itself is the subject and the
camera should move round it. People still come from the person kit.

- `hand3d_data.js` mesh, bones, skin weights (made by `build_hand.py` from MakeHuman's `base.obj`, `default.mhskel`, `default_weights.mhw`)
- `hand3d_tex.js` skin, glowing ring finger, creases, wood, glowing cracks (made by `rest.js` then `make_skin.py`)
- `hand3d.js` `HAND3D.make()` → `pose({ middle: [knuckle, middle joint, end joint], … , thumbUp, spread, arm })` in degrees, `joint(finger, 0..3)`
- A scene that uses it: `videos/fingers/sketch/table3d.js` (board, lamp, shadow, dark outline, fingers kept on the wood) and `hookState()` in its `shots.js`

Load order in `episode.py` `libs`: `../../lib/three.min.js`, `hand3d_data.js`, `hand3d_tex.js`, `hand3d.js`, then the scene. The scene draws into one
`<canvas>` under the card's SVG layer; arrows, labels and sparks stay in the SVG. Each frame depends only on `t`. A frame takes about .6 s at 1080 px.
Open one with a real movement: `MO.land`, `MO.fold`, `MO.tap` in `videos/fingers/sketch/hand_motion.js`.
