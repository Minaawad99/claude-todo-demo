// «البروتين» sound cues (from the «اسكتش» starter): copy to videos/<episode>/cues.js, fill in the per-line section, then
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

// ── this episode: one or two sounds per line, matched to what moves ──
a(L(0) + 0.3, 'snip', 0.3); a(L(0) + 0.5, 'fizz', 0.25, 1.0); a(L(0) + 1.0, 'steam', 0.15, 1.6);   // hook: the lighter clicks, the flame, smoke
a(L(1) + 0.4, 'heartbeat', 0.3, 2.0); ding(L(1) + 2.2);                      // the heart; a third of the pack
paper(L(2) + 0.4); paper(L(2) + 1.2); paper(L(2) + 1.8);                     // skin, ovaries, bones
a(L(4) + 0.5, 'snip', 0.3); a(L(4) + 0.7, 'fizz', 0.3, 1.2); lab(4, 2.2);   // the lighter catches; the ember
a(L(5) + 0.2, 'tick', 0.2); lab(5, 1.0); a(L(5) + 2.4, 'chime', 0.22);       // 10 seconds, nicotine, dopamine glow
a(L(6) + 0.8, 'squeeze', 0.25, 1.2); a(L(6) + 2.2, 'heartbeat', 0.35, 2.0);   // the artery narrows; the heart races
a(L(7) + 0.2, 'steam', 0.22, 1.6); a(L(7) + 1.6, 'pop', 0.25); a(L(7) + 3.0, 'clink', 0.22); ding(L(7) + 4.6);   // gas, CO, binds, ×200
a(L(8) + 0.3, 'bump', 0.3); lab(8, 1.4);                                      // the seat taken
a(L(9) + 0.3, 'breath', 0.3, 1.6); a(L(9) + 2.6, 'pop', 0.2);                 // out of breath; teeth
a(L(10) + 0.1, 'whoosh', 0.25); a(L(10) + 1.4, 'pop', 0.35); a(L(10) + 1.8, 'pop', 0.3);   // link hook: blur, phone, tap
a(L(11) + 0.1, 'whoosh', 0.2); paper(L(11) + 1.0);                             // back
a(L(12) + 0.6, 'snip', 0.25); a(L(12) + 1.0, 'snip', 0.2); lab(12, 2.4);      // collagen breaks; wrinkle
lab(13, 0.4); a(L(13) + 1.6, 'fizz', 0.18, 1.0); paper(L(13) + 3.4);         // eggs fade; the calendar
a(L(14) + 1.6, 'crack', 0.3);                                                  // brittle bone cracks
a(L(15) + 0.2, 'bump', 0.35); ding(L(15) + 2.2); a(L(15) + 3.4, 'pop', 0.25);   // worst: ×25, ×2
a(L(16) + 0.4, 'clink', 0.2); ding(L(16) + 1.6); a(L(16) + 3.4, 'bump', 0.3);   // the pill, 35, the clot
scribble(L(17) + 2.0); paper(L(17) + 3.0);                                     // «لأ»
scribble(L(18) + 1.0); a(L(18) + 2.0, 'bubble', 0.3, 1.8); ding(L(18) + 3.6);   // «لأ», the shisha bubbles, 100
scribble(L(19) + 1.4); a(L(19) + 2.4, 'tick', 0.18);                          // «لأ», the chart
a(L(20) + 0.3, 'pop', 0.25);                                                    // how to quit?
paper(L(21) + 0.3); a(L(21) + 1.6, 'chime', 0.2);                             // the day; a friend
a(L(22) + 1.2, 'clink', 0.25); a(L(22) + 2.0, 'clink', 0.2); scribble(L(22) + 3.6);   // tea glass; replace it
a(L(23) + 0.3, 'waves', 0.2, 2.4); a(L(23) + 3.2, 'drip', 0.3);               // the wave; water
a(L(24) + 0.4, 'paper', 0.3); scribble(L(24) + 3.0);                           // the patch; ✓
paper(L(25) + 0.6); paper(L(25) + 1.6); paper(L(25) + 2.6);                    // recap
rec(L(26), 'clock-ticking', 0.25, 0, 2.6, 1.0, 'tick', 0.2); ding(L(26) + 4.4);   // 12 hours; back to normal
a(L(27) + 0.6, 'heartbeat', 0.3, 1.8); ding(L(27) + 2.2);                      // the heart; half

const MUSIC = null;   // no music in this video (the user's fixed rule)
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: true, cues: c }, null, 1));
console.log(c.length + ' cues');
