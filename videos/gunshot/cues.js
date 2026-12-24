// «ليه الدكتور بيسيب الرصاصة جواك؟» sound cues.  node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/gunshot-mix.wav
// Sound effects only, no music (the user's fixed rule). The kit: videos/_templates/sketch/sfx/. The three pain sounds are the user's
// own picks from the ankle episode, used again here at their request (credits in refs/SOURCES.md).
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


// ── the hook: the same clock as shots.js (HOOK.T: H 1.15, HIT2 3.0, OUT 8.1) ──
const E0 = T[0].end, S1 = L(1), VH = E0 * .47, VC = E0 + .3, VM = S1 - 1.55, hk = h => VC + (h - 3) / 5.1 * (VM - VC);   // h = the hook's own second inside the leg
const F1 = S1 + (T[1].end - S1) * .39, F2 = S1 + (T[1].end - S1) * .74;
a(VH - .2, 'whoosh', 0.7, 0.3); a(VH, 'thud', 2.0); a(VH + .02, 'snip', 0.6); rec(VH + .1, 'pain-grunt', 1.1, 0, 0.3, false);   // the hit
a(VH + .55, 'whoosh', 0.5, 0.7);                                                                          // the camera goes in on the leg
a(VC, 'thud', 2.4); a(VC + .02, 'snip', 1.0); rec(VC + .06, 'pain-cry', 1.4, 0, 0.92, false);             // it goes through the cloth, he cries out
tear(hk(3.6), hk(5.6), 30, 7); a(hk(3.6), 'creak', 1.6, 1.0); a(hk(4.0), 'thud', 5); a(hk(4.05), 'squeeze', 0.9, 0.7); a(hk(5.0), 'slosh', 1.0, 0.7); a(hk(5.7), 'bump', 2.5);                        // fibres snap, the muscle is blown open, it stops by the bone
[6.0, 6.5, 7.0, 7.6].forEach(h => a(hk(h), 'drip', 2.4)); a(hk(6.1), 'heart', 5); a(hk(7.4), 'heart', 5); a(hk(6.3), 'slosh', 0.9, 1.1);   // blood collects round it
a(VM - .05, 'whoosh', 0.5, 0.6); rec(VM + .12, 'pain-groan', 1.1, 0, 1.1, false);                          // back out: he grips his thigh and groans
paper(S1 - .1); a(S1 + .35, 'wipe', 0.35); a(S1 + .95, 'wipe', 0.3);                                       // the wound is wiped
a(F1, 'whoosh', 0.3, 0.6); a(F1 + .45, 'ping', 0.35); a(F2, 'whoosh', 0.25, 0.6); a(F2 + .2, 'pop', 0.35);   // the film, «روّح!»
scribble(L(2) + (T[2].end - L(2)) * .45);

// ── fixed parts ──
const PROMISE = 3, SUMMARY = 23, ASK = 24;
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);
for (let i = PROMISE + 1; i < SUMMARY; i++) if (i !== 10 && i !== 11) swipe(L(i));
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);

// ── line by line, on what moves ──
a(L(4) + .15, 'pop', 0.3); a(P(4, 1) - .3, 'whoosh', 0.45, 0.3); a(P(4, 1) - .04, 'thud', 1.5); a(P(4, 1), 'snip', 0.6);   // it reaches the leg
tear(P(4, 1) + .1, P(5, 1) - .1, 16, 1.7); a(P(5, 1) - .05, 'bump', 0.5);                                  // ploughs through
lab(P(5, 1) + .15); lab(P(5, 2) + .15); lab(P(5, 2) + .5); lab(P(5, 2) + .9);                             // names
lab(L(6) + .15); a(P(6, 1), 'squeeze', 0.35, 0.7); a(P(6, 1) + .05, 'thud', 1.2); a(P(6, 2) + .1, 'thud', 1.4); a(P(6, 2) + .12, 'whoosh', 0.35, 0.4); a(P(6, 3) + .35, 'plunk', 1.0);   // pushed out, back, the brick
a(L(7) + .15, 'pop', 0.3); a(P(7, 1), 'whoosh', 0.25, 0.8); a(P(7, 1) + .3, 'heart', 1.0);
a(L(8) + .1, 'drip', 0.9); a(L(8) + .45, 'drip', 0.8); a(P(8, 1) + .5, 'whoosh', 0.25, 0.9); a(P(8, 1) + .5, 'snip', 0.9); a(P(8, 1) + .75, 'heart', 1.4); a(P(8, 1) + 1.5, 'heart', 1.4); a(P(8, 2) + .4, 'heart', 1.2);   // the artery
rec(P(8, 3), 'clock-ticking', 0.55, 0, Math.min(1.6, L(9) - P(8, 3) - .05), 0.8, 'tick', 0.3); ding(P(8, 3) + .5);
a(L(9) + .15, 'pop', 0.35); paper(P(9, 1) + .3); a(P(9, 2) + .4, 'bump', 0.7); a(P(9, 3) + .1, 'squeeze', 0.3, 0.8); a(P(9, 3) + .3, 'creak', 0.3, 0.8); a(P(9, 4) + .08, 'pop', 0.35);
a(P(9, 5) + .1, 'bell', 0.3); a(P(9, 5) + .45, 'bell', 0.3); a(P(9, 5) + .1, 'idle', 0.3, 1.2);            // 123 rings, the ambulance pulls in
a(L(10) + .1, 'whoosh', 0.25); a(L(10) + .9, 'pop', 0.3); for (let k = 2.2; L(10) + k < L(11) - .1; k += 1.1) a(L(10) + k, 'pop', 0.35);   // link hook
a(L(11) + .1, 'whoosh', 0.2); swipe(P(11, 1)); swipe(P(11, 2)); a(P(11, 2) + .3, 'pop', 0.3);
a(L(12) + .15, 'snip', 0.6); a(L(12) + .7, 'clink', 0.3); a(P(12, 1) + .1, 'snip', 0.4); lab(P(12, 2) + .15); lab(P(12, 2) + .55); a(P(12, 3) + .05, 'snip', 0.9); a(P(12, 3) + .1, 'zap', 0.4); a(P(12, 3) + .5, 'zap', 0.3); a(P(12, 4) + .1, 'drip', 0.8); a(P(12, 4) + .5, 'drip', 0.7);
scribble(L(13) + .2); a(P(13, 1) + .1, 'charge', 0.2, 1.4); lab(P(13, 2) + .4);
a(L(14) + .05, 'pop', 0.4); a(P(14, 1) + .05, 'pop', 0.4); a(P(14, 1) + .35, 'zap', 0.35); a(P(14, 2) + .05, 'pop', 0.4); a(P(14, 2) + .4, 'heart', 0.9); a(P(14, 3) + .05, 'thud', 0.8);
a(P(15, 1) + .05, 'sizzle', 0.35, 1.2); a(P(15, 2) + .1, 'pop', 0.3); scribble(P(15, 3) + .05); a(P(15, 4) + .1, 'whoosh', 0.2, 0.6); [0, 1, 2, 3].forEach(k => a(P(15, 4) + .25 + k * .16, 'pop', 0.18)); lab(P(15, 4) + .85); a(P(15, 5) + .1, 'wipe', 0.35); lab(P(15, 5) + .6);
lab(L(16) + .15); a(P(16, 1), 'spray', 0.3, Math.max(.6, P(16, 2) - P(16, 1))); a(P(16, 1) + .3, 'drip', 0.4); paper(P(16, 2) + .15); lab(P(16, 2) + .65); paper(P(16, 3)); scribble(P(16, 3) + .38);
a(P(17, 1), 'whoosh', 0.22, 0.9); a(P(17, 1) + .15, 'pop', 0.3);
[0, 1, 2, 3, 4, 5].forEach(k => a(L(18) + .2 + k * .22, 'pop', 0.16)); lab(L(18) + .4); a(P(18, 1) + .3, 'bump', 0.4); for (let k = 0; k < 6; k++) a(P(18, 2) + .1 + k * (P(18, 4) - P(18, 2) - .2) / 6, 'fiber', 0.8); lab(P(18, 2) + .35); a(P(18, 4) + .05, 'pop', 0.35); a(P(18, 4) + .3, 'slosh', 0.25, 0.8);
a(L(19) + .7, 'drop', 0.4); lab(P(19, 1) + .15); lab(P(19, 1) + .6); a(P(19, 2) + .1, 'charge', 0.2, 1.6); lab(P(19, 3) + .15); a(P(19, 4) + .05, 'whoosh', 0.2, 0.7);
paper(L(20) + .1); for (let k = 0; k < 6; k++) a(L(20) + .35 + k * .14, 'tick', 0.16); a(P(20, 1) + .1, 'fill', 0.2, 1.0); ding(P(20, 1) + 1.0); a(P(20, 3) + .08, 'pop', 0.3); scribble(P(20, 3) + .42);
[1, 2, 3].forEach(j => paper(P(21, j)));
a(L(22) + .15, 'pop', 0.3); a(P(22, 1), 'whoosh', 0.45, 0.9); a(P(22, 2) + .3, 'whoosh', 0.3, 1.0); a(P(22, 3) + .1, 'ping', 0.25); a(P(22, 3) + .3, 'whoosh', 0.45, 1.1); ding(P(22, 3) + 1.15);
a(P(22, 4) + .15, 'whoosh', 0.5, 0.5); a(P(22, 4) + .57, 'thud', 2.0); a(P(22, 4) + .59, 'snip', 0.8); lab(P(22, 4) + .85);   // through the bone

fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues; recorded: ' + ['pain-cry', 'pain-groan', 'pain-grunt', 'swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking'].filter(where).join(', '));
