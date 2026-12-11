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

// ── this episode: one or two sounds per line, matched to what moves ──
const tick = (t) => rec(t, 'clock-ticking', 0.22, 0.5, 3.2, 1.0, 'tick', 0.15);
a(L(0) + 0.5, 'sizzle', 0.1, 1.0); a(L(1) + 0.4, 'paper', 0.25); a(L(1) + 1.6, 'clank', 0.25);         // hook: cigarette, calendar, cuffs
for (let k = 0; k < 4; k++) a(L(2) + 0.3 + k * 0.25, 'pop', 0.2);                                         // dots on the brain
a(L(4) + 0.6, 'thud', 0.35); lab(4, 2.2); lab(4, 3.6);                                                   // banned stamp, labels
lab(5, 0.5); lab(5, 1.4); a(L(6) + 0.6, 'clink', 0.3); lab(6, 2.4); a(L(6) + 4.0, 'clink', 0.3);          // key and lock
a(L(7) + 0.4, 'clink', 0.3); scribble(L(7) + 2.6);
a(L(8) + 0.5, 'clink', 0.3); a(L(8) + 1.4, 'creak', 0.3);                                                // the door opens
a(L(9) + 0.3, 'hum', 0.12, 3.0); ding(L(9) + 2.2);
a(L(10) + 0.3, 'drop', 0.25);
a(L(11), 'whoosh', 0.3); a(L(11) + 0.6, 'pop', 0.3); for (let t = 1.4; t < D(11) - 0.3; t += 1.1) a(L(11) + t, 'tick', 0.25);  // link hook
a(L(12), 'whoosh', 0.3);
for (let k = 0; k < 4; k++) a(L(13) + 0.6 + k * 0.6, 'tick', 0.16); ding(L(14) + 1.2);                    // tolerance
a(L(15) + 0.2, 'motor', 0.14, Math.min(3.5, D(15) - 0.3)); a(L(15) + 0.6, 'clank', 0.2);                  // the train
scribble(L(16) + 1.0); a(L(16) + 2.4, 'thud', 0.2);
for (let k = 0; k < 3; k++) a(L(17) + 0.8 + k * 0.4, 'pop', 0.3); ding(L(17) + 2.2);                      // 3 in 10
scribble(L(18) + 1.4);
tick(L(19) + 0.4); lab(19, 4.2);                                                                          // brain growing to 25
ding(L(20) + 1.0); for (let k = 0; k < 5; k++) a(L(20) + 1.8 + k * 0.2, 'tick', 0.16);
lab(21, 0.6); scribble(L(21) + 2.4);
paper(L(22) + 0.3); lab(22, 2.0);
a(L(23) + 0.6, 'thud', 0.45); a(L(23) + 1.8, 'clank', 0.25);                                              // gavel, cuffs
scribble(L(24) + 1.0); scribble(L(24) + 3.2);
for (let k = 0; k < 3; k++) a(L(25) + 0.5 + k * 0.5, 'ping', 0.18); ding(L(25) + 3.0);                     // helpline rings

// no music: sfx.py is never run with --music unless the user asks for music in this video
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: true, cues: c }, null, 1));
console.log(c.length + ' cues');
