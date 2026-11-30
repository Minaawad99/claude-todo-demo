// «اسكتش» starter sound cues: copy to videos/<episode>/cues.js, fill in the per-line section, then
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/<episode>-mix.wav
// The kit (Pixabay clips the channel sent for «المد والجزر») is committed in videos/_templates/sketch/sfx/ and found from there;
// a one-off clip for one episode goes in <episode>/sfx/ (gitignored) and wins over the kit. The slices below are
// the clean parts measured with silencedetect. A missing clip falls back to its synthesized stand-in from audio/sfx.py.
//   swipe           «Paper Flipping» (koiroylers 351981)            one page flip 0.60–1.02 s   → every shot change
//   paper           «Paper Slide Short» (oxidvideos 478835)         0–0.5 s                     → a card or note laid down
//   pencil-scribble «Pencil on Paper Scribble 2» (68772)            0.75–1.5 s                  → ✗ and ✓ being written
//   ding            «Minimal Ding SFX» (virtual_vibes 383725)       0.1–1.5 s                   → a key number lands
//   clock-ticking   «Clock Ticking Down» (Dragon Studio 376897)     up to 8.6 s                 → time, clocks
//   space-drone     «Industrial Pulse Drone» (27456)                0.3–29.9 s, very low        → globes, space
//   ocean-waves     «Ocean Waves» (Dragon Studio 376898)            0.2–22 s                    → sea, beach
//   water-rush      «Above Rushing Water» (61158)                   from 3 s                    → water moving
//   wind-gust       «Wind Gust» (Dragon Studio 386158)              0.25–4.76 s                 → wind
// NO MUSIC: the user removed the background music for good (after «لو حد شرق قدامك»). Sound effects only; ask the user
// for any real recording a moment needs (Pixabay search terms) and put it in <episode>/sfx/px-<name>.mp3.
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, D = i => L(i + 1) - L(i), c = [];
// a clip lives in the episode's sfx/ (gitignored, one-off sounds) or in the shared «اسكتش» kit (committed)
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const has = n => !!where(n);
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, file, gain, from, dur, duck, alt, altGain) => has(file)
  ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(file), gain: +gain.toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}))
  : alt && a(t, alt, altGain == null ? gain : altGain, dur);
// the kit as one-liners
const lab = (i, dt) => a(L(i) + dt, 'tick', 0.2);                                                      // a label draws in
const swipe = i => rec(L(i) - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35);                  // ✗ / ✓
const ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);                                     // a number lands
const sea = (t, dur, g) => rec(t, 'ocean-waves', g || 0.35, 0.2, dur, 1.0, 'waves', 0.25);
const drone = (t, dur, from) => rec(t, 'space-drone', 0.12, from || 0.3, Math.min(29, dur), 1.2, 'hum', 0.1);

// ── fixed parts of every «اسكتش» episode (phase lines as build.py prints them) ──
const PROMISE = T.findIndex(l => l.text.includes('إيه الحكاية') && l.text.includes('هشرح'));
const SUMMARY = T.findIndex(l => l.text.startsWith('ودي كانت')), ASK = T.length - 1;
a(L(0) + 0.1, 'chime', 0.3);                                                                            // the hook card opens
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
for (let i = PROMISE + 1; i < SUMMARY; i++) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: one or two sounds per line, matched to what moves (see videos/tides/cues.js) ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);                   // the camera flies in or out
const pop = (t, g) => a(t, 'pop', g || 0.3);
const squish = (t, g) => a(t, 'slosh', g || 0.08, 0.9);       // the fat pushing up, soft
// 0–2 · hook card: the scale beeps, her thigh inset, the man, «weight» crossed out
a(L(0) + 0.5, 'beep', 0.12); pop(L(0) + 1.0, 0.3); pop(L(1) + 0.1, 0.3); pop(L(1) + 0.7, 0.25); paper(L(2) + 0.05); scribble(L(2) + 0.85);
// 4 · ten women pop in, nine get circled, 9/10 lands; then the man, «rarely»
for (let k = 0; k < 10; k++) pop(L(4) + k * 0.08, 0.16); for (let k = 0; k < 9; k++) a(L(4) + 1.0 + k * 0.07, 'tick', 0.12); ding(L(4) + 1.7); pop(C(4, 3) + 0.4, 0.3);
// 5 · she looks at her thigh, the inset, fly in
pop(L(5) + 0.35, 0.3); fly(C(5, 1));
// 6 · skin and fat named, the cords grow, one room lights
lab(6, 0.3); lab(6, C(6, 1) - L(6) + 0.2); a(C(6, 3) + 0.1, 'creak', 0.06, 1.2); ding(C(6, 4) + 0.15);
// 7 · fly to a cord, its top anchor, down to the muscle
fly(L(7)); lab(7, C(7, 1) - L(7) + 0.2); pop(C(7, 2) + 0.15, 0.25); fly(C(7, 3)); lab(7, C(7, 3) - L(7) + 1.1);
// 8 · the woman and the man, «the secret»
pop(L(8) + 0.1, 0.25); pop(C(8, 2) + 0.1, 0.3);
// 9 · «wait a second»: blur, the phone slides up, the hand taps the link
a(L(9) + 0.05, 'whoosh', 0.14, 0.8); paper(L(9) + 0.3); a(C(9, 3) + 0.4, 'notify', 0.35); pop(C(9, 3) + 0.35, 0.4); a(L(10) - 0.35, 'whoosh', 0.12, 0.8);
// 10 · upright cords drawn up, the fence icon
pop(C(10, 1) + 0.05, 0.25); for (let k = 0; k < 4; k++) a(C(10, 2) + 0.1 + k * 0.12, 'tick', 0.14); paper(C(10, 3) + 0.1);
// 11 · the pull arrows, the fat squeezing up, fly in
a(L(11) + 0.2, 'creak', 0.07, 1.0); squish(C(11, 2) + 0.1); fly(C(11, 3));
// 12 · the tufted sofa: the buttons pull, the cushions puff
paper(L(12) + 0.1); a(L(12) + 0.4, 'squeeze', 0.06, 1.0); fly(C(12, 1)); squish(C(12, 2) + 0.1, 0.07); fly(C(12, 3));
// 13–14 · the man: the net draws in, the net icon; fly in, more fat, the surface stays flat ✓
pop(L(13) + 0.05, 0.25); a(C(13, 1) + 0.1, 'creak', 0.06, 1.4); paper(C(13, 3) + 0.1); fly(L(14)); squish(C(14, 2) + 0.1, 0.06); scribble(C(14, 2) + 0.8);
// 15 · «what else?» — the estrogen molecule draws itself
pop(L(15) + 0.1, 0.3); a(C(15, 1) + 0.05, 'charge', 0.06, 1.0); ding(C(15, 1) + 0.7);
// 16 · molecules drift to the hips and thighs, which light up; labelled
a(C(16, 2) + 0.1, 'fizz', 0.06, 1.6); lab(16, C(16, 3) - L(16) + 0.1); lab(16, C(16, 3) - L(16) + 0.4);
// 17 · the cords stiffen, the blood slows
a(L(17) + 0.3, 'hum', 0.06, 1.5); lab(17, 0.3); lab(17, C(17, 1) - L(17) + 0.1);
// 18 · the two skins measured, «thinner»; fly in
pop(L(18) + 0.1, 0.25); a(C(18, 1) + 0.1, 'tick', 0.16); a(C(18, 1) + 0.4, 'tick', 0.16); pop(C(18, 1) + 0.7, 0.3); fly(C(18, 2));
// 19 · the thought «fat?», then «No.» ✗
pop(L(19) + 0.4, 0.3); scribble(C(19, 3));
// 20 · ✓ natural; the scale goes down, the bumps soften but stay
scribble(L(20) + 0.2); pop(C(20, 1) + 0.1, 0.25); a(C(20, 3) + 0.3, 'beep', 0.1); a(C(20, 3) + 0.4, 'fill', 0.05, 1.6); lab(20, C(20, 4) - L(20) + 0.2);
// 21 · recap 1-2-3
for (let j = 1; j < 4; j++) pop(C(21, j) + 0.02, 0.3);
// 22 · the man: the hormone gauge drops, the pills, the dimples on his thigh
a(L(22) + 0.8, 'fill', 0.05, 1.5); paper(C(22, 3) + 0.1); pop(C(22, 4) + 0.2, 0.3); ding(C(22, 4) + 0.5);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
