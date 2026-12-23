// «ليه رجلك بتتلوي تاني؟» sound cues.  node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/ankle-sprain-mix.wav
// Sound effects only, no music (the user's fixed rule). The kit: videos/_templates/sketch/sfx/. The three pain sounds are the
// user's own picks from Pixabay, trimmed in sfx/ (credits in refs/SOURCES.md): px-pain-cry (the moment of the twist),
// px-pain-groan (he grips his ankle), px-pain-grunt (the second twist).
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/CHUNKS = (.*?);\n/)[1]);
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, c = [];
const P = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];                                    // where caption chunk j of line i starts
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, file, gain, from, dur, duck, alt, altGain) => where(file)
  ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(file), gain: +gain.toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}))
  : alt && a(t, alt, altGain == null ? gain : altGain, dur);
const lab = t => a(t, 'tick', 0.2);
const swipe = t => rec(t - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35);
const ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// n fibres snapping between t0 and t1, faster toward the end
const tear = (t0, t1, n, g) => { for (let i = 0; i < n; i++) a(t0 + (t1 - t0) * Math.pow((i + .5) / n, .85) + (rnd(i) - .5) * .03, 'fiber', g * (.5 + .6 * rnd(i * 3))); };

// ── the hook: the same clock as shots.js ──
const HH = L(1) - 1.25, hk = h => h < 2 ? h : 2 + (h - 2) / 2.25 * Math.max(.6, HH + .3 - 2), HF = T[2].start + (T[2].end - T[2].start) * .3;
a(0.80, 'thud', 1.5); a(0.86, 'scrape', 1.1); a(1.02, 'snip', 0.25); a(1.2, 'snip', 0.18);              // the sole lands and scrapes off the kerb, crumbs fall
rec(1.5, 'pain-cry', 1.5, 0, 0.92, false);                                                              // his cry at the bottom of the twist, in the tail of the line so the narrator doesn't cover it
a(1.2, 'whoosh', 0.8, 0.9);                                                                              // the camera goes in
tear(hk(2.0), hk(3.5), 24, 3.0); a(hk(3.55), 'fiber', 6); a(hk(3.57), 'snip', 1.2); a(hk(3.6), 'thud', 2.4); a(hk(2.9), 'drip', 1.1); a(hk(3.3), 'drip', 1);   // the ligament tears, blood
a(HH - 0.05, 'whoosh', 0.5, 0.6); rec(HH + 0.12, 'pain-groan', 0.95, 0, 1.1, 0.25);                       // back out: he grips his ankle and groans
a(L(1), 'heart', 1.6); a(L(1) + 0.8, 'heart', 1.5);                                                       // it throbs and swells
lab(L(2) + 0.1); for (let k = 0; k < 5; k++) a(L(2) + 0.25 + k * (HF - L(2) - 0.35) / 5, 'tick', 0.16);   // the calendar crosses the days
a(HF + 0.25, 'thud', 0.8); a(HF + 0.3, 'scrape', 0.7); rec(HF + 0.42, 'pain-grunt', 1.0, 0, 0.3, 0.2);   // it twists again

// ── fixed parts ──
const PROMISE = 3, SUMMARY = 27, ASK = 28;
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);
for (let i = PROMISE + 1; i < SUMMARY; i++) if (i !== 13 && i !== 14) swipe(L(i));
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);

// ── line by line, on what moves ──
lab(P(4, 1) + .1); lab(P(4, 1) + .35); lab(P(4, 1) + .6);                                                // the names of the bones
a(L(5), 'whoosh', 0.25, 0.8); lab(P(5, 1)); lab(P(5, 2) + .1); lab(P(5, 2) + .4);                         // fly in on the ligaments
a(L(6), 'whoosh', 0.25, 0.8); lab(P(6, 1) + .15); lab(P(6, 2) + .1);
a(L(7) + .5, 'thud', 0.7); a(L(7) + .55, 'scrape', 0.6); a(L(7) + .85, 'whoosh', 0.35, 0.8);              // it rolls again, the camera goes in
a(L(8) + .1, 'creak', 0.3, 0.9); a(P(8, 1), 'thud', 0.8); a(P(8, 2), 'creak', 0.45, 1.2);                 // turning in, the weight lands, strain
a(L(9) + .1, 'creak', 0.5, 1.2); tear(P(9, 1), P(9, 2), 7, 2.4); tear(P(9, 2) + .05, L(10) - .1, 11, 2.4); // the rope, then the ligament
for (let v = 0; L(10) + v + .43 < P(11, 2); v += 1.7) { a(L(10) + v + .43, 'thud', 0.8); a(L(10) + v + .47, 'scrape', 0.6); }   // real speed
ding(P(11, 1) + .45); a(P(11, 2) + .35, 'snip', 0.25); a(P(11, 2) + .1, 'pop', 0.3); a(P(11, 2) + .45, 'pop', 0.25);
lab(L(12) + .15); a(L(12) + .1, 'creak', 0.2, 0.8); a(P(12, 1) + .3, 'charge', 0.22, 1.2); a(P(12, 1) + 1.0, 'pop', 0.3); a(P(12, 2) + .3, 'bump', 0.4);
a(L(13) + .1, 'whoosh', 0.25); a(L(13) + .9, 'pop', 0.3); for (let k = 2.2; L(13) + k < L(14) - .1; k += 1.1) a(L(13) + k, 'pop', 0.35);   // link hook: blur, phone, taps
a(L(14) + .1, 'whoosh', 0.2); a(P(14, 1) + .1, 'heart', 0.8); a(P(14, 1) + .9, 'heart', 0.75);
lab(L(15) + .3); a(P(15, 1) + .3, 'fiber', 2.2); a(P(15, 1) + .45, 'fiber', 1.8); a(P(15, 1) + .7, 'drip', 0.35); a(P(15, 2) + .1, 'drip', 0.35); a(P(15, 2) + .6, 'drip', 0.3); lab(P(15, 3) + .2);
paper(P(16, 1)); a(P(16, 1) + .3, 'pop', 0.25);                                                           // the film
[.6, 1.8, 2.6, 3.8].forEach(q => { const t = L(17) + q * (P(17, 2) - L(17)) / 4.35; a(t, 'thud', 0.5); a(t + .04, 'tick', 0.22); });   // his four limping steps, counted
a(P(17, 2) + .7, 'bump', 0.25); rec(P(17, 3) + .3, 'pain-grunt', 0.55, 0, 0.3, 0.5); paper(P(17, 4)); a(P(17, 4) + .25, 'pop', 0.4);
a(L(18) + .2, 'whoosh', 0.22, 0.8); lab(P(18, 2) + .05); scribble(P(18, 3)); a(P(18, 5) + .15, 'fiber', 2.6); a(P(18, 5) + .3, 'pop', 0.35);
a(L(19) + .3, 'pop', 0.3); scribble(L(20) + .2); paper(P(20, 2)); for (let k = 0; k < 4; k++) a(P(20, 2) + .15 + k * .13, 'tick', 0.16);
paper(P(20, 3)); for (let k = 0; k < 5; k++) a(P(20, 3) + .15 + k * .15, 'tick', 0.16); paper(P(20, 4)); ding(P(20, 4) + .7); a(P(20, 5) + .1, 'pop', 0.3); a(P(20, 5) + .5, 'pop', 0.35);
a(L(21) + .25, 'thud', 0.7); a(L(21) + .3, 'scrape', 0.6); a(L(21) + .55, 'pop', 0.3);
lab(L(22) + .3); lab(L(22) + .7); a(P(22, 1) + .1, 'zap', 0.25); a(P(22, 1) + .5, 'zap', 0.2); a(P(22, 2) + .1, 'pop', 0.3);
a(P(23, 1), 'whoosh', 0.2, 0.8); a(P(23, 1) + .3, 'beep', 0.25); a(P(23, 2) + .2, 'charge', 0.2, 1.4); a(P(23, 3) + .1, 'bump', 0.4);
scribble(L(24) + .7); a(P(24, 1), 'whoosh', 0.18, 0.6); a(P(24, 2), 'pop', 0.3); lab(P(24, 3) + .05); paper(P(24, 4)); scribble(P(24, 5) + .1); ding(P(24, 5) + .35);
a(L(25) + .25, 'thud', 0.5); [1, 2, 3].forEach(j => paper(P(25, j)));
a(L(26) + .1, 'pop', 0.3); a(P(26, 1) + .6, 'bump', 0.2); lab(P(26, 2) + .3); lab(P(26, 3) + .1); scribble(P(26, 4) + .4); a(P(26, 5) + .2, 'creak', 0.35, 0.9); a(P(26, 5) + .8, 'thud', 0.5);

fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues; recorded: ' + ['pain-cry', 'pain-groan', 'pain-grunt', 'swipe', 'paper', 'pencil-scribble', 'ding'].filter(where).join(', '));
