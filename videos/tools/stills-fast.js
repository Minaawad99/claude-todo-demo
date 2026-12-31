// Fast check for long holds, same metric and threshold as qa.py --steady and stills.js (~1 minute for a 90 s video):
//   node stills-fast.js <abs index.html> <from s> <to s> [max still s = 5]
// It compares one pair of neighbouring frames (1/30 s apart) every 0.4 s. A hold longer than <max> makes every pair inside it
// still, so none can be missed; a run of still pairs that long is reported (it may still hide a short move: look at it
// with stills.js on that range only).
const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async () => {
  const [, , html, a, b, m] = process.argv, MAX = +(m || 5), STEP = 0.4, T = []; for (let t = +a; t < +b - 0.05; t += STEP) T.push(t);
  const br = await chromium.launch(), shots = new Array(T.length * 2); let n = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { const p = await br.newPage({ viewport: { width: 360, height: 640 } }); await p.goto('file://' + html); await p.waitForTimeout(1200);
    while (n < T.length) { const i = n++; for (let k = 0; k < 2; k++) { await p.evaluate(t => renderAt(t), T[i] + k / 30); shots[i * 2 + k] = await p.screenshot({ type: 'png' }); } } }));
  await br.close();
  const ff = spawn('ffmpeg', ['-v', 'error', '-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-vf', 'scale=135:240,format=gray', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-']), out = []; ff.stdout.on('data', d => out.push(d)); ff.stderr.on('data', d => process.stderr.write(d));
  const done = new Promise(r => ff.on('close', r)); for (const s of shots) if (!ff.stdin.write(s)) await new Promise(r => ff.stdin.once('drain', r)); ff.stdin.end(); await done;
  const g = Buffer.concat(out), F = 135 * 240; if (g.length !== F * shots.length) throw new Error('decoded ' + g.length / F + ' of ' + shots.length + ' frames');
  let run = 0, still = 0, bad = 0; const med = [];
  T.forEach((t, i) => { let s = 0; for (let k = 0; k < F; k++) s += Math.abs(g[i * 2 * F + k] - g[(i * 2 + 1) * F + k]); s /= F; med.push(s); const q = s < 0.25; if (q) { run++; still++; } if (!q || i === T.length - 1) { if ((run + 1) * STEP > MAX) { console.log('possible hold', (t - run * STEP).toFixed(1) + '–' + t.toFixed(1) + ' s'); bad++; } run = 0; } });
  console.log((bad ? bad + ' possible holds' : 'no hold') + ' over ' + MAX + ' s | still ' + Math.round(100 * still / T.length) + ' % of the time | median change ' + med.sort((x, y) => x - y)[T.length >> 1].toFixed(2));
})();
