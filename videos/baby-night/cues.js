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
const CH = (i, k) => { const l = T[i]; return l.start + (l.end - l.start) * (k || 0); };   // a caption chunk's start (rough: by share of the line)
// the user's Pixabay recordings (sfx/px-*.mp3, credited in refs/SOURCES.md); three different cries so no cry repeats
const R = (t, f, g, from, d) => rec(t, f, g, from, d, 1.0);
R(L(0), 'night-ambience', 0.05, 2, L(SUMMARY) - L(0));          // a quiet night room under the whole story (crickets, very low)
R(L(0) + 0.15, 'baby-cry-a', 0.34, 0, 2.4);                     // 0 · the cry at 3 a.m.
R(L(0) + 1.2, 'heartbeat', 0.3, 0, 1.6);                        //     her heart, frozen
R(L(1) + 0.3, 'bed-creak', 0.4, 29.3, 1.2);                     // 1 · the bed creaks
a(L(3) + 0.6, 'pop', 0.3);                                      // 3 · the rule chip
lab(4, 0.4); ding(CH(4, .75) + 0.3);                            // 4 · the night draws, the 50-minute bracket
a(CH(5, .6), 'pop', 0.3);                                       // 5 · «النوم النشط»
a(L(6) + 0.2, 'pop', 0.3);                                      // 6 · the question mark
lab(7, 0.4); a(CH(7, .2), 'chime', 0.18);                       // 7 · the brain lights up
R(CH(7, .5), 'baby-cry-c', 0.22, 24.4, 1.1);                    //     a grunt in his sleep
R(CH(7, .7), 'baby-cry-c', 0.24, 13.5, 1.4);                    //     a cry with his eyes shut
a(L(8) + 0.2, 'paper', 0.3);                                    // 8 · the analogy
a(L(9) + 0.2, 'pop', 0.3); a(CH(9, .4), 'ping', 0.25);          // 9 · ?, the stopwatch appears
rec(L(10) + 0.1, 'clock-ticking', 0.28, 0, L(12) - L(10) - 0.3, 1.0, 'tick', 0.1);   // 10-11 · counting to 30
ding(L(12) - 0.4);                                              // 30
R(L(12) + 0.15, 'monitor-static', 0.14, 0.2, 1.2);              // 12 · the monitor crackles on
lab(12, CH(12, .5) - L(12) + 1.6);
a(L(13) + 0.2, 'pop', 0.3); a(CH(13, .4), 'chime', 0.25);       // 13 · the ear, «السر كله»
a(L(14) + 0.3, 'pop', 0.4);                                     // 14 · the bio pill
R(CH(15, .25), 'baby-cry-c', 0.22, 3.0, 1.0);                   // 15 · a sound…
R(CH(15, .55), 'baby-cry-c', 0.11, 6.2, 0.7);                   //      …a softer one after a pause
a(CH(16, .5), 'whoosh', 0.18);                                  // 16 · the car slows (no recording yet)
R(L(17) + 0.2, 'baby-breathing', 0.22, 1.1, 2.6); scribble(L(17) + 0.3);   // 17 · he breathes on, ✓ leave him
R(L(18) + 0.4, 'baby-cry-b', 0.12, 2.0, 3.0);                   // 18-19 · the cry builds
R(CH(19, .3), 'baby-cry-b', 0.24, 9.5, 2.2);
R(CH(19, .75), 'baby-cry-b', 0.3, 19.0, 1.8); a(CH(19, .75) + 0.3, 'pop', 0.35);   // «قومي له»
a(CH(20, .4), 'pop', 0.25);                                     // 20 · + a little more
R(L(21) + 0.3, 'baby-cry-c', 0.2, 6.0, 1.1); a(CH(21, .4), 'pop', 0.3); scribble(CH(21, .85));   // 21 · «آه» → «صحي!» … ✗
R(L(22) + 0.1, 'door-open', 0.38, 0.7, 2.0);                    // 22 · the door creaks open
R(L(22) + 1.4, 'baby-cry-b', 0.3, 30.0, 1.8); scribble(CH(22, .4) + 0.4);   //      he wakes
a(CH(23, .5) + 1.4, 'chime', 0.2);                              // 23 · «ثباتك»
R(CH(23, .85), 'baby-breathing', 0.2, 6.5, 2.4);                //      he settles
R(L(24) + 0.2, 'baby-cry-c', 0.3, 36.5, 2.6);                   // 24 · the sudden loud cry, the fever
R(CH(24, .5), 'thermometer-beep', 0.16, 0, 0.18); R(CH(24, .5) + 0.3, 'thermometer-beep', 0.16, 0, 0.18);
a(CH(24, .75), 'pop', 0.4);                                     //      «متستنيش!»
[.2, .4, .7].forEach(k => a(CH(25, k), 'pop', 0.3));            // 25 · the three steps
ding(L(26) + 2.2); ding(CH(26, .7) + 1.4);                      // 26 · 50%, 25%
R(L(27) + 0.3, 'baby-coo', 0.2, 1.0, 2.6); a(CH(27, .3), 'pop', 0.3);   // 27 · awake for real: he babbles, ?

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
