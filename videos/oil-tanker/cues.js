// Sound cues from the line timings: node cues.js → cues.json. Sound effects only, no music.
// Recorded sounds (sfx/px-*.mp3) are Pixabay sound effects (Pixabay Content License) from the sketch kit
// (videos/_templates/sketch/sfx): ocean waves, a ding, rushing water, a swipe, a wind gust.
global.window = {}; eval(require('fs').readFileSync(__dirname + '/timing.js', 'utf8'));
// The offsets below were written on the first, slower voice (line starts OLD); each cue is moved into its line at the same share of it.
const OLD = [0.0, 5.44, 11.3, 16.05, 20.58, 27.83, 33.16, 38.04, 44.45, 50.05, 53.88, 58.39, 62.31, 67.99, 73.52, 76.66, 84.86, 88.64, 93.58, 98.08, 102.27, 108.3, 111.16, 114.93, 117.52, 120.33];
const T = window.TIMING.lines, N = i => i >= T.length ? window.TIMING.duration : T[i].start, L = i => OLD[i], D = i => L(i + 1) - L(i), c = [];
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +t.toFixed(2), fx, gain }, dur ? { dur } : {}));
const rec = (t, file, gain, from, dur, duck) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: 'sfx/px-' + file + '.mp3', gain: +(gain * 1.2).toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}));
for (let i = 1; i < T.length; i++) if (i !== 15) a(L(i) - 0.08, 'whoosh', 0.3);
// the sea under the whole ship part (quiet), not under the bio line or the map
for (const [i, j] of [[0, 14], [15, 18], [22, 25]]) for (let t0 = L(i); t0 < L(j) - 0.5; t0 += 19.5) rec(t0, 'ocean-waves', 0.12, 1, Math.min(20, L(j) - 0.2 - t0), 0.6);
// 0 barrels stacked on the boat
for (let k = 0; k < 6; k++) a(L(0) + 0.3 + k * 0.35, 'clank', 0.22); a(L(0) + 2.6, 'pop', 0.6);
// 1 the price pill, more barrels pile on, the boat sinks
a(L(1) + 0.6, 'pop', 0.6); for (let k = 0; k < 6; k++) a(L(1) + 2.5 + k * 0.3, 'clank', 0.2); a(L(1) + 3.2, 'pop', 0.6); a(L(1) + 3.4, 'creak', 0.3);
// 2 barrels thrown off, oil pours in
a(L(2) + 0.2, 'whoosh', 0.35); for (let k = 0; k < 4; k++) a(L(2) + 0.5 + k * 0.25, 'splash', 0.25); a(L(2) + 1.4, 'fill', 0.3, 1.8); a(L(2) + 2.2, 'pop', 0.6); rec(L(2) + 2.8, 'ding', 0.3, 0, 1.1, 1.0);
// 3 soaking, a spark, fire
a(L(3) + 0.3, 'drip', 0.3); a(L(3) + 0.8, 'pop', 0.6); a(L(3) + 1.9, 'spark', 0.45); a(L(3) + 2.2, 'boom', 0.35); a(L(3) + 2.3, 'sizzle', 0.35, 1.6);
// 4 steel: the hull grows, the length arrow, two million
a(L(4) + 0.3, 'charge', 0.3, 1.8); for (let k = 0; k < 5; k++) a(L(4) + 0.4 + k * 0.35, 'clank', 0.25); a(L(4) + 2.6, 'whoosh', 0.3); a(L(4) + 2.8, 'pop', 0.6); a(L(4) + 3.6, 'pop', 0.6); rec(L(4) + 3.8, 'ding', 0.3, 0, 1.1, 1.0);
// 5 sloshing, tipping
a(L(5) + 0.2, 'slosh', 0.4, 2.6); a(L(5) + 1.2, 'creak', 0.35); a(L(5) + 2.4, 'pop', 0.6); a(L(5) + 2.8, 'thud', 0.4);
// 6 bulkheads drop, hammering
for (let k = 0; k < 4; k++) a(L(6) + 0.5 + k * 0.32, 'thud', 0.35); for (let k = 0; k < 4; k++) a(L(6) + 1.0 + k * 0.4, 'clank', 0.25); a(L(6) + 1.6, 'pop', 0.6); a(L(6) + 2.8, 'chime', 0.4);
// 7 the wave lifts the middle, the deck cracks
a(L(7) + 0.2, 'waves', 0.35, 2.4); a(L(7) + 1.4, 'creak', 0.45); a(L(7) + 2.4, 'creak', 0.4); a(L(7) + 2.6, 'snip', 0.3); a(L(7) + 2.8, 'pop', 0.6);
// 8 welding the ribs
a(L(8) + 0.3, 'spark', 0.25); a(L(8) + 0.3, 'sizzle', 0.22, 3.4); for (let k = 0; k < 6; k++) a(L(8) + 0.6 + k * 0.55, 'spark', 0.18); a(L(8) + 1.0, 'pop', 0.6); a(L(8) + 4.4, 'chime', 0.35);
// 9 the oil pumped out, she rises, the propeller thrashes in the air
a(L(9) + 0.2, 'fill', 0.25, 1.2); a(L(9) + 0.8, 'creak', 0.3); a(L(9) + 1.6, 'spin', 0.35, 1.8); a(L(9) + 1.8, 'spray', 0.3, 1.4); a(L(9) + 2.0, 'pop', 0.6);
// 10 sea water into the ballast tanks
rec(L(10) + 0.6, 'water-rush', 0.3, 1, 2.4, 1.2); a(L(10) + 1.0, 'fill', 0.3, 2.0); a(L(10) + 2.8, 'pop', 0.6); rec(L(10) + 3.2, 'ding', 0.3, 0, 1.1, 1.0);
// 11 the rock, tearing steel, oil out
a(L(11) + 0.3, 'bump', 0.4); a(L(11) + 1.3, 'thud', 0.5); a(L(11) + 1.35, 'creak', 0.5); a(L(11) + 1.6, 'pop', 0.6); a(L(11) + 1.8, 'drip', 0.3); a(L(11) + 2.2, 'pop', 0.6);
// 12 the inner hull slides in, the man walks into the gap
a(L(12) + 0.2, 'servo', 0.3); a(L(12) + 1.4, 'clank', 0.4); a(L(12) + 2.0, 'pop', 0.6); a(L(12) + 3.0, 'pop', 0.6); a(L(12) + 3.6, 'chime', 0.4);
// 13 vapour, then a spark: the bomb
a(L(13) + 0.4, 'steam', 0.2, 2.6); a(L(13) + 1.0, 'pop', 0.6); a(L(13) + 3.6, 'spark', 0.5); a(L(13) + 3.4, 'pop', 0.6); a(L(13) + 3.7, 'boom', 0.3);
// 14 the bio line: swipe in, taps on the link
rec(L(14) + 0.1, 'swipe', 0.4, 0, 0.8, 1.0); a(L(14) + 0.6, 'pop', 0.6); for (let k = 0; k < 3; k++) a(L(14) + 1.2 + k * 1.25, 'tick', 0.35);
// 15 back: the boiler, the gas main, the gauge
a(L(15) - 0.08, 'wipe', 0.35); a(L(15) + 0.5, 'hum', 0.15, 4.0); a(L(15) + 0.6, 'steam', 0.25, 2.2); for (let k = 0; k < 4; k++) a(L(15) + 0.8 + k * 0.5, 'clank', 0.2); a(L(15) + 3.4, 'pop', 0.6); a(L(15) + 3.6, 'beep', 0.25); a(L(15) + 5.2, 'pop', 0.6); a(L(15) + 5.4, 'chime', 0.4);
// 16 arrival: the pump labours
a(L(16) + 0.2, 'bell', 0.25); a(L(16) + 0.6, 'motor', 0.25, 2.2); a(L(16) + 1.4, 'pop', 0.6); a(L(16) + 1.8, 'drip', 0.35); a(L(16) + 2.2, 'thud', 0.3);
// 17 steam coils, pumps, flow
a(L(17) + 0.3, 'steam', 0.3, 2.0); a(L(17) + 0.8, 'pop', 0.6); a(L(17) + 2.2, 'motor', 0.3, 2.4); a(L(17) + 2.4, 'pop', 0.6); a(L(17) + 2.6, 'fill', 0.25, 2.0); a(L(17) + 3.2, 'chime', 0.35);
// 18–21 the map
a(L(18) + 0.3, 'paper', 0.3); a(L(18) + 1.6, 'pop', 0.6);
a(L(19) + 0.4, 'whoosh', 0.3); a(L(19) + 0.5, 'pop', 0.6); a(L(19) + 1.4, 'pop', 0.6); a(L(19) + 2.0, 'thud', 0.4);
a(L(20) + 0.4, 'fill', 0.3, 1.2); for (let k = 0; k < 8; k++) a(L(20) + 1.2 + k * 0.38, 'tick', 0.2); a(L(20) + 4.4, 'pop', 0.6); rec(L(20) + 4.6, 'ding', 0.3, 0, 1.1, 1.0);
a(L(21) + 0.2, 'bell', 0.2); a(L(21) + 0.4, 'pop', 0.5); a(L(21) + 2.4, 'fill', 0.3, 0.6); a(L(21) + 2.5, 'chime', 0.4);
// 22 rudder, big propeller, the house lowered in
a(L(22) + 0.6, 'servo', 0.3); a(L(22) + 0.7, 'pop', 0.6); a(L(22) + 1.2, 'spin', 0.3, 1.0); a(L(22) + 1.3, 'pop', 0.6); a(L(22) + 2.4, 'thud', 0.45); a(L(22) + 2.4, 'pop', 0.6);
// 23 payoff
a(L(23) + 0.3, 'bell', 0.35); a(L(23) + 0.4, 'chime', 0.5); for (let k = 0; k < 6; k++) a(L(23) + 0.3 + k * 0.25, 'pop', 0.35);
a(L(24) + 0.4, 'pop', 0.7); a(L(24) + 0.5, 'chime', 0.5);
for (const q of c) { let i = 0; while (i < T.length - 1 && OLD[i + 1] <= q.t) i++; const r = (N(i + 1) - N(i)) / (OLD[i + 1] - OLD[i]); q.t = +(N(i) + (q.t - OLD[i]) * r).toFixed(2); if (q.dur) q.dur = +(q.dur * r).toFixed(2); }
require('fs').writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues');
