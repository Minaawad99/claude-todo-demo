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
// e.g. lab(5, 0.4); ding(L(6) + 1.6); scribble(L(9) + 1.2); sea(L(0), L(PROMISE) - L(0) + 0.6, 0.45);
// real recordings when the user sends them (sfx/px-baby-cry.mp3, px-baby-suck.mp3, px-baby-coo.mp3); synthesized stand-ins until then
const cry = (t, d, g, from) => rec(t, 'baby-cry', g || 0.5, from == null ? 6.06 : from, d, 0.6, 'cry', 0.35);   // the user's recording: steady crying 6.06–9.1 s, 14.07–16.0 s
const suck = (t, d, g) => rec(t, 'baby-suck', g || 0.45, 1.1, Math.min(d, 5.9), 0.8, 'suck', (g || 0.45) * 0.7);   // nursing gulps about once a second from 1.2 s
const coo = (t, g) => rec(t, 'baby-coo', g || 0.4, 1.15, 2.2, 0.8, null);   // a soft newborn sigh, 1.2–3.4 s
const beat = (t, d, g) => a(t, 'heartbeat', g || 0.5, d);
// hook: feeding, he drifts off, off the breast he cries
suck(L(0) + 0.2, D(0) + 0.3); suck(L(1), 1.0, 0.3); coo(L(1) + D(1) - 0.6, 0.3); cry(L(2) + 0.6, D(2) + 0.4);
// 4–5: nine months in the womb, dark, warm, squeezed, your heartbeat all the time
lab(4, 0.8); ding(L(4) + 1.3); beat(L(5) + 0.2, D(5) + 0.4, 0.55);
// 6–7: back in your arms: warmth, smell, the heartbeat by his ear
suck(L(6) + 0.3, D(6), 0.35); lab(7, 0.5); lab(7, 1.4); beat(L(7) + 1.6, D(7) - 1.4, 0.6);
// 8: your own bed vs a strange one
paper(L(8) + 0.3); paper(L(8) + 1.2); scribble(L(8) + 0.7); rec(L(8) + 1.6, 'clock-ticking', 0.25, 0, 1.4, 1.0, 'tick', 0.15);
// 9–12: the sucking: steady, calms, cuts the crying, like rocking a cradle, hard work
suck(L(9) + 0.2, D(9), 0.4); suck(L(10), D(10), 0.45); a(L(10) + 1.6, 'pop', 0.25); a(L(10) + D(10) - 1.0, 'pop', 0.25);
a(L(11) + 0.3, 'creak', 0.18, 1.6); suck(L(11) + 1.2, D(11) - 1.0, 0.35);
suck(L(12), 1.6, 0.4); a(L(12) + 1.4, 'beep', 0.22); a(L(12) + D(12) - 1.2, 'pop', 0.25);
// 13–15: the milk: down the gullet, into the stomach, the gut releases CCK, up the vagus nerve, sleep
a(L(13) + 0.1, 'drop', 0.35); a(L(14) + 0.6, 'gulp', 0.4); a(L(14) + 1.1, 'gulp', 0.35); a(L(14) + 1.7, 'gurgle', 0.35); lab(14, 0.9); lab(14, 2.2);
for (let k = 0; k < 4; k++) a(L(14) + D(14) - 1.6 + k * 0.18, 'pop', 0.18); ding(L(14) + D(14) - 0.6);
a(L(15) + 0.3, 'signal', 0.35); a(L(15) + 1.4, 'chime', 0.25); coo(L(15) + D(15) - 0.9, 0.3);
// 16: tryptophan in the milk
a(L(16) + 0.2, 'drop', 0.3); for (let k = 0; k < 3; k++) a(L(16) + 1.6 + k * 0.4, 'pop', 0.2); lab(16, 2.6);
// 17: it all comes together: hug, steady motion, sleep hormone
for (let k = 0; k < 3; k++) paper(L(17) + 1.4 + k * 0.9); suck(L(17), D(17), 0.25);
// 18: you get sleepy too: oxytocin, prolactin
a(L(18) + 1.6, 'pop', 0.25); a(L(18) + 2.6, 'pop', 0.25); a(L(18) + D(18) - 1.2, 'chime', 0.2);
// 19–21: asleep ≠ full; tired before full; hungry soon after, that's normal
paper(L(19) + 0.6); scribble(L(19) + D(19) - 0.7); a(L(20) + 0.6, 'beep', 0.2); paper(L(20) + 1.6);
rec(L(21) + 0.2, 'clock-ticking', 0.22, 0, 1.2, 1.0, 'tick', 0.15); cry(L(21) + 1.3, 1.3, 0.35, 14.07); scribble(L(21) + D(21) - 0.8);
// 22: the three reasons
for (let k = 0; k < 3; k++) a(L(22) + 0.6 + k * 1.4, 'pop', 0.3);
// 23: night milk vs day milk, ×5
a(L(23) + 0.4, 'bell', 0.2); a(L(23) + 1.6, 'bell', 0.2, null); for (let k = 0; k < 4; k++) a(L(23) + 3.0 + k * 0.2, 'tick', 0.15); ding(L(23) + D(23) - 1.6);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
