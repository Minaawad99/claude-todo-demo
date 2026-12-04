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
//   snore / quack   sleepy-love/sfx: «male snoring» (audiopapkin 297875), «duck quack» (freesound_community 40345)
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
// chunk start times (the shots start on caption chunks), from the built page
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);                   // the camera flies in or out
const pop = (t, g) => a(t, 'pop', g || 0.3);
const alarm = (t, g) => a(t, 'beep', g || 0.1);             // the alarm (soft, under the voice)
const snore = (t, g, from) => rec(t, 'snore', g || 0.4, from == null ? 4.45 : from, 4.2, 1.0, 'snore', 0.22);   // «male snoring» (audiopapkin 297875): one full breath
const quack = (t, g) => rec(t, 'quack', g || 0.35, 0.27, 0.26, 1.0, 'quack', 0.22);   // «duck quack» (freesound_community 40345): one quack
// 0–2 · hook: the desk and its alarm; the sofa, his eyes close, her bubble
alarm(L(0) + 0.5); alarm(L(0) + 1.6); a(L(1) + 0.1, 'whoosh', 0.1, 1.0); pop(C(1, 1) + 0.6, 0.25); pop(L(2) + 0.6, 0.35);
// 4 · the rule
pop(L(4) + 0.3, 0.3); paper(L(4) + 0.9);
// 5 · the brain: «أمان»
pop(L(5) + 0.4, 0.25); ding(C(5, 1) + 0.3);
// 6 · the alarm inside: siren, the fly in, the gauge climbs, the fear centre named
alarm(L(6) + 0.3, 0.12); fly(C(6, 1)); a(C(6, 1) + 0.3, 'fill', 0.06, 1.4); fly(C(6, 2)); lab(6, C(6, 3) - L(6) + 0.2);
// 7 · why awake: the desk and the «؟»
pop(L(7) + 0.4, 0.3);
// 8 · work, traffic, money: one icon per word
paper(C(8, 0) + 0.1); pop(C(8, 1) + 0.1, 0.3); pop(C(8, 2) + 0.1, 0.3); ding(C(8, 4) + 0.2);
// 9 · the guard at the gate; «ممنوع» crossed
a(L(9) + 0.4, 'clank', 0.12); fly(C(9, 1)); scribble(C(9, 1) + 0.6);
// 10 · beside his wife
pop(L(10) + 0.4, 0.25);
// 11 · touch, hug, voice → oxytocin: a soft chime, the fly into the brain, the hormone named
a(L(11) + 0.2, 'bell', 0.12); a(C(11, 1) + 0.1, 'bell', 0.12); fly(C(11, 3)); a(C(11, 4) + 0.2, 'chime', 0.22); lab(11, C(11, 4) - L(11) + 0.4);
// 12 · the fear centre calms; out; the gauge falls
fly(L(12)); fly(C(12, 2)); a(C(12, 2) + 0.3, 'whoosh', 0.07, 1.2);
// 13 · «المكان ده أمان»; the guard sits down and lays the rifle down
pop(L(13) + 0.3, 0.3); a(C(13, 2) + 0.2, 'thud', 0.18); a(C(13, 2) + 0.6, 'clank', 0.1);
// 14 · the study: the bed from above, the tag, the fly in, the two sleep graphs draw in
paper(L(14) + 0.3); fly(C(14, 2)); a(C(14, 3) + 0.1, 'whoosh', 0.08, 1.0); for (let k = 0; k < 4; k++) a(C(14, 3) + 0.5 + k * 0.2, 'tick', 0.14); ding(C(14, 4) + 0.3);
// 15 · one condition: the tag, the room dims
pop(L(15) + 0.3, 0.35); a(C(15, 1) + 0.1, 'whoosh', 0.08, 1.0);
// 16 · the bio moment: blur, phone, the hand taps the link
a(L(16) + 0.1, 'whoosh', 0.1, 1.0); a(L(16) + 0.9, 'notify', 0.2); pop(C(16, 2) + 0.3, 0.35);
// 17 · back to the condition
paper(L(17) + 0.1);
// 18 · watched: the big eye, the clipboard, the alarm stays on
pop(L(18) + 0.3, 0.3); paper(C(18, 1) + 0.2); alarm(C(18, 2) + 0.2, 0.12);
// 19 · the myth, crossed
pop(L(19) + 0.5, 0.3); scribble(C(19, 3) + 0.3);
// 20 · the only place: the bed, fly in, the shield
fly(C(20, 2)); a(C(20, 2) + 1.0, 'chime', 0.22);
// 21 · everywhere + loud snoring → apnoea: the snore, the airway closes, the doctor
pop(L(21) + 0.4, 0.25); snore(C(21, 2) + 0.1); pop(C(21, 3) + 0.2, 0.3); lab(21, C(21, 4) - L(21) + 0.2); pop(C(21, 5) + 0.2, 0.3);
// 22 · recap: numbered steps
fly(L(22)); for (let j = 1; j < 4; j++) pop(C(22, j) + 0.1, 0.3);
// 23–24 · the ducks: a quack, the fly to the edge duck, half its brain lights up; back out, both eyes shut
quack(L(23) + 0.4); quack(L(23) + 0.75, 0.18); fly(C(23, 2)); lab(23, C(23, 3) - L(23) + 0.3); pop(C(23, 4) + 0.2, 0.3); fly(L(24)); quack(L(24) + 1.2, 0.14);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
