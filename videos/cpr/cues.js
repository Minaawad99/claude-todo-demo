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
// «إيديك مكان القلب» — one-off clips from «لو حد شرق قدامك»: px-heartbeat, px-siren, px-dial, px-exhale
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, k) => T[i].start + (T[i].end - T[i].start) * CH[i][k || 0];           // when caption chunk k of line i starts
const PER = .571, push = (t0, t1, g) => { for (let n = Math.ceil(t0 / PER - .4); (n + .4) * PER < t1; n++) a((n + .4) * PER, 'bump', g || .2); };   // one soft thump per measured push, on the frame where the chest is lowest
const beat = (t, d, g) => rec(t, 'heartbeat', g || .3, 0, d, 1.0, 'bump', .2), drip = (t, n) => { for (let k = 0; k < n; k++) a(t + k * .13, 'drip', .2); };
push(L(0), L(3), .24); a(L(1) - 1.15, 'whoosh', .26, 1.4); a(L(2) - .1, 'whoosh', .2, 1.5); a(L(2) + 1.1, 'ping', .2);   // the pushes; the dive into the chest; up to the brain
a(L(4) + .15, 'whoosh', .2); beat(L(5) + .1, D(5) - .1, .32); a(L(5) + .15, 'spark', .2); a(S(5, 2), 'zap', .12);   // the regular beat and its spark
a(L(6) + .1, 'zap', .24); a(L(6) + .7, 'zap', .18); a(S(6, 1), 'sizzle', .2, 1.6); a(S(6, 2) + .1, 'plunk', .24);         // the storm; no blood
rec(L(7), 'clock-ticking', .3, 0, D(7), 1.0, 'tick', .2); a(S(7, 1) + .2, 'hum', .12, 1.4);
push(L(8), L(9), .2); a(L(8) + .1, 'whoosh', .18); lab(9, .15); a(S(9, 1) + .1, 'tick', .2); a(S(9, 1) + .75, 'tick', .2);
a(L(10) + .4, 'squeeze', .3); a(S(10, 1) + .85, 'squeeze', .3); push(S(10, 2), L(11), .22); a(S(10, 2) + .3, 'slosh', .2, 1.2);   // squeezed, out it goes
a(L(11) + .4, 'whoosh', .18); a(S(11, 1) + .3, 'fill', .22, 1.4); a(S(11, 2) + .2, 'fill', .24, 1.2);                     // it springs back and fills
a(L(12) + .1, 'plunk', .2); a(S(12, 1), 'squeeze', .34); drip(S(12, 1) + .2, 4); a(S(12, 2), 'fill', .28, .8);            // the sponge
a(L(13) + .1, 'whoosh', .22); a(L(13) + 1.4, 'pop', .3); a(L(14) + .1, 'whoosh', .18);                                       // the link hook, and back
[.1, .45, .8].forEach(k => a(L(15) + k, 'wipe', .16, .3)); a(S(15, 1) + .1, 'hum', .14, 1.2); rec(S(15, 2) + .2, 'exhale', .22, .2, .7, 1.0, 'breath', .2); rec(S(15, 3) + .1, 'dial', .26, 1, 1.5, 1.0, 'beep', .2); a(S(15, 4) + .1, 'pop', .3);   // shaken; silence; the gasp; the call; the speaker
a(L(16) + .4, 'pop', .2); a(S(16, 1) + .3, 'tick', .22); a(S(16, 2) + .05, 'tick', .22);
push(L(17), L(19), .24); a(S(17, 1) + .05, 'whoosh', .16); ding(S(17, 2) + .15);
a(L(19) + .2, 'slosh', .16, 1.4); ding(S(19, 1) + .3); push(S(19, 2), L(20), .2); a(S(19, 2) + .3, 'chime', .16);
a(L(20) + .1, 'snip', .3); a(S(20, 1) + .3, 'pop', .2); a(S(20, 1) + .85, 'pop', .2); a(S(20, 1) + 1.4, 'pop', .2); push(S(20, 2), L(21), .22); rec(S(20, 2) + .1, 'siren', .16, 1, L(21) - S(20, 2) + .3, 1.0, null);
a(L(21) + .3, 'clank', .16); a(S(21, 1), 'whoosh', .18); a(S(21, 2) + .05, 'notify', .24);
a(L(22) + .1, 'hum', .14, 1.6); a(S(22, 1) + .1, 'zap', .24); a(S(22, 1) + .55, 'zap', .18); scribble(S(22, 2));
a(L(23) + .05, 'sizzle', .16, .8); a(L(23) + .9, 'charge', .16, .4); a(L(23) + 1.02, 'zap', .34); beat(S(23, 1) + .4, L(24) - S(23, 1) - .4, .32);   // the storm, the shock, the beat again
a(S(24, 1) + .1, 'intake', .22); push(S(24, 2), L(25), .24); a(S(24, 3), 'pop', .2);
a(S(25, 1), 'pop', .24); a(S(25, 2), 'pop', .24); rec(S(25, 2) + .1, 'dial', .2, 1, .9, 1.0, 'beep', .16); a(S(25, 3), 'pop', .24); a(S(25, 4), 'pop', .24); push(S(25, 4), L(26), .26); rec(S(25, 4) + .1, 'siren', .14, 6, 1.6, 1.0, null);
a(L(26) + .3, 'tick', .2); a(S(26, 1), 'whoosh', .18); a(S(26, 1) + 1.2, 'tick', .2); rec(S(26, 2), 'water-rush', .16, 3, L(27) - S(26, 2) + .4, 1.0, 'waves', .16); a(S(26, 3) + .1, 'pop', .18);   // the doll, the mask, the river

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
