// «منورين يا رجالة» sound cues (kit and rules: videos/_templates/sketch/cues.js). Sound effects only, no music.
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/reply-mix.wav
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, c = [];
const KIT = '../_templates/sketch/sfx/', has = n => fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3');
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain: +(gain * 1.4).toFixed(3) }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, n, gain, from, dur, duck, alt, altGain) => has(n) ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: KIT + 'px-' + n + '.mp3', gain, from: from || 0, dur }, duck != null ? { duck } : {})) : alt && a(t, alt, altGain, dur);
const swipe = t => rec(t - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2), paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35), write = t => rec(t, 'pencil-scribble', 0.32, 0.75, 0.45, 1.0, 'snip', 0.2), ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);
// at(i, c) = when chunk c of line i is said: the same measured times as AT in sketch/episode.py
const AT = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (\[.*?\]);\n/s)[1]);
const at = (i, k) => T[i].start + (T[i].end - T[i].start) * (AT[i][k] || 0);

// 0 the party: confetti pops, the lights ring; «but tell me…»: the camera flies to him and the lights go down
a(.02, 'chime', .3); for (let k = 0; k < 6; k++) a(.08 + k * .11, 'pop', .16 + .03 * (k % 2)); a(.55, 'thud', .16); a(at(0, 1) - .3, 'whoosh', .24); a(at(0, 1) + .1, 'thud', .3);
// 1 no blood came; what will you do?
swipe(L(1)); scribble(at(1, 1) - .02); a(at(1, 2) - .06, 'pop', .4);
// 2 he crosses his arms, then lets them go; five drops, five without
swipe(L(2)); a(L(2) + .02, 'thud', .34); a(at(2, 1) - .2, 'whoosh', .2); a(at(2, 2) - .05, 'whoosh', .2); for (let k = 0; k < 5; k++) { a(at(2, 2) + .42 + k * .07, 'drip', .24); a(at(2, 3) + .02 + k * .07, 'tick', .2); } a(at(2, 3) - .04, 'pop', .3); ding(at(2, 3) + .4);
// 3 the two frames; the chain snaps
swipe(L(3)); a(L(3) + .12, 'pop', .24); a(L(3) + .33, 'pop', .24); a(L(3) + .25, 'clank', .14, .4); a(at(3, 1) + .1, 'clank', .62, .7); a(at(3, 1) + .12, 'thud', .3); a(at(3, 1) + .46, 'pop', .34);
// 4 the paper from Dar al-Ifta
paper(L(4)); write(at(4, 1) - .02); write(at(4, 2)); scribble(at(4, 2) + .45);
// 5 her fear: a slow heartbeat; the camera pulls out, the bubble with three dots; 6 what he says
swipe(L(5)); [.3, .52, 1.15, 1.37].forEach(d => a(L(5) + d, 'thud', .26)); a(at(5, 2) - .28, 'whoosh', .2); a(at(5, 2) + .3, 'pop', .34); [.62, .82, 1.02].forEach(d => a(at(5, 2) + d, 'tick', .14));
a(L(6) - .06, 'pop', .3); a(at(6, 1) - .02, 'tick', .2); ding(at(6, 2) - .02);
// 7 the frame, and back to the room thirty years later
swipe(L(7)); a(L(7) + .5, 'whoosh', .2); a(at(7, 1) + .02, 'chime', .26);
// 8 the girl becomes a bride; he who comes in; the empty bubble and its blinking line
swipe(L(8)); a(at(8, 1) - .55, 'whoosh', .2); a(at(8, 1) - .4, 'chime', .3); for (let k = 0; k < 4; k++) a(at(8, 1) - .25 + k * .1, 'pop', .15); a(at(8, 2) - .4, 'whoosh', .16); a(at(8, 2) + .04, 'pop', .38);
for (let t = Math.ceil((L(8) + 2.7) * 1.7) / 1.7; t < window.TIMING.duration - .25; t += 1 / 1.7) a(t, 'tick', .22);

fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1)); console.log(c.length + ' cues');
