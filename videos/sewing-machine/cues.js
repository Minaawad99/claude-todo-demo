// Sound cues from the line timings: node cues.js → cues.json. Sound effects only, no music.
// Recorded sounds (sfx/px-*.mp3) are Pixabay sound effects (Pixabay Content License) from the sketch kit: a ding, a swipe, a wind gust.
// The machine's own sound follows the needle: one tick-and-clink per stitch at the rate scene.js uses; the fast lines get a motor.
global.window = {}; eval(require('fs').readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, D = i => L(i + 1) - L(i), c = [];
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +t.toFixed(2), fx, gain }, dur ? { dur } : {}));
const rec = (t, file, gain, from, dur, duck) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: 'sfx/px-' + file + '.mp3', gain: +(gain * 1.2).toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}));
const stitch = (t0, t1, r, g) => { for (let t = t0; t < t1; t += 1 / r) { a(t, 'tick', g); a(t + 0.5 / r, 'clink', g * 0.35); } };
for (let i = 1; i < T.length; i++) a(L(i) - 0.08, 'whoosh', 0.28);
// 0–1 hand sewing: a pop for each pill, a soft snip of thread
a(L(0) + 1.0, 'snip', 0.3); a(L(0) + 2.6, 'snip', 0.3); a(D(0) - 2.4 + L(0), 'pop', 0.6);
for (let k = 0; k < 6; k++) a(L(1) + 0.6 + k * 0.3, 'pop', 0.35); a(L(1) + 2.2, 'pop', 0.6); a(L(1) + 2.3, 'thud', 0.25);
// 2 the machine lands, the wheel turns
a(L(2) + 1.2, 'thud', 0.45); a(L(2) + 1.25, 'clank', 0.3); stitch(L(2) + 2.0, L(3), 0.8, 0.3); a(L(2) + 2.4, 'pop', 0.6); a(L(2) + 3.0, 'pop', 0.6);
// 3 the eye at the top: fails
stitch(L(3) + 0.2, L(3) + 2.0, 0.7, 0.3); a(L(3) + 0.5, 'pop', 0.5); a(L(3) + 2.0, 'beep', 0.3); a(L(3) + 2.0, 'pop', 0.6);
// 4 the eye moves to the tip, a loop
a(L(4) + 0.4, 'servo', 0.25); stitch(L(4) + 1.4, L(5), 0.6, 0.3); a(L(4) + 1.2, 'pop', 0.5); rec(L(4) + D(4) - 2.2, 'ding', 0.25, 0, 1.0, 1.0);
// 5 the chain-stitch hook
stitch(L(5), L(6), 0.6, 0.3); a(L(5) + 2.0, 'pop', 0.5); a(L(5) + D(5) - 2.0, 'chime', 0.35);
// 6 pull the thread: it unravels
rec(L(6) + 0.4, 'swipe', 0.35, 0, 1.4, 1.0); a(L(6) + 2.2, 'beep', 0.3); a(L(6) + 2.6, 'pop', 0.6);
// 7 the bobbin slides in
a(L(7) + 0.3, 'whoosh', 0.3); a(L(7) + 1.5, 'clink', 0.4); a(L(7) + 1.8, 'pop', 0.6); a(L(7) + 2.4, 'pop', 0.5);
// 8 the rotary hook spins
stitch(L(8) + 0.2, L(9), 0.5, 0.3); a(L(8) + 0.4, 'spin', 0.2, 1.4); a(L(8) + 0.8, 'pop', 0.5); a(L(8) + D(8) - 2.6, 'chime', 0.4);
// 9 same hole: the knot grows
stitch(L(9), L(10), 0.9, 0.3); a(L(9) + 1.6, 'beep', 0.3); a(L(9) + 1.8, 'pop', 0.6);
// 10 feed dogs and presser foot
stitch(L(10), L(11), 0.8, 0.3); a(L(10) + 0.9, 'pop', 0.5); a(L(10) + 3.0, 'clank', 0.25); a(L(10) + 3.0, 'pop', 0.5); rec(L(10) + D(10) - 1.0, 'ding', 0.25, 0, 1.0, 1.0);
// 11 loose thread, knots
stitch(L(11), L(12), 0.9, 0.3); a(L(11) + 1.8, 'beep', 0.3); a(L(11) + 2.0, 'pop', 0.6);
// 12 tension discs and the take-up lever
stitch(L(12), L(13), 0.8, 0.3); a(L(12) + 0.6, 'pop', 0.5); a(L(12) + 2.6, 'pop', 0.5); a(L(12) + 2.6, 'servo', 0.2); a(L(12) + D(12) - 1.2, 'chime', 0.35);
// 13 who turns the wheel?
a(L(13) + 1.6, 'beep', 0.3); a(L(13) + 1.8, 'pop', 0.6);
// 14 the bio line
a(L(14) + 0.2, 'pop', 0.6); for (let k = 0; k < 4; k++) a(L(14) + 0.35 + k * 0.63, 'tick', 0.3);
// 15 treadle, then the motor
stitch(L(15), L(15) + 2.6, 1.1, 0.3); a(L(15) + 0.4, 'creak', 0.2, 1.6); a(L(15) + 0.8, 'pop', 0.6); a(L(15) + 2.6, 'motor', 0.3, D(15) - 2.6); a(L(15) + 2.9, 'pop', 0.6);
// 16 "slow?"
stitch(L(16), L(17), 1.6, 0.22); a(L(16) + 0.9, 'pop', 0.6);
// 17 five thousand five hundred a minute
a(L(17) + 0.2, 'spool', 0.3, 1.4); a(L(17) + 1.2, 'motor', 0.35, D(17) - 1.2); for (let k = 0; k < 12; k++) a(L(17) + 0.4 + k * 0.2, 'tick', 0.2); a(L(17) + D(17) - 2.2, 'pop', 0.6);
// 18 the needle heats up
a(L(18), 'motor', 0.3, D(18)); a(L(18) + 0.8, 'sizzle', 0.3, 2.0); a(L(18) + 1.4, 'pop', 0.5); a(L(18) + 2.2, 'beep', 0.3);
// 19 the air jet cools it
a(L(19), 'motor', 0.25, D(19)); rec(L(19) + 0.3, 'wind-gust', 0.3, 0, 2.0, 1.0); a(L(19) + 0.6, 'pop', 0.5); a(L(19) + 2.4, 'chime', 0.4);
// 20 knife, zipper foot, clear cover
a(L(20) + 0.4, 'snip', 0.4); a(L(20) + 0.45, 'pop', 0.5); a(L(20) + 1.9, 'clink', 0.35); a(L(20) + 1.95, 'pop', 0.5); a(L(20) + 3.3, 'pop', 0.5);
// 21 congratulations, 22 outro
a(L(21) + 0.4, 'chime', 0.5); for (let k = 0; k < 6; k++) a(L(21) + 0.3 + k * 0.25, 'pop', 0.35);
a(L(22) + 0.4, 'pop', 0.7); a(L(22) + 0.5, 'chime', 0.5);
require('fs').writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues');
