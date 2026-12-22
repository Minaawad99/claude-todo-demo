// node motionshot.js OUTDIR t0 t1 step  → one PNG per frame of motion.html (run several at once for speed)
const { chromium } = require('playwright'), [, , out, a, b, st, fmt] = process.argv;
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1420 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + __dirname + '/motion.html'); await p.evaluate(() => document.fonts.ready);
  for (let i = 0; ; i++) { const t = +a + i * +st; if (t >= +b - 1e-6) break; await p.evaluate(t => frame(t), t); await p.screenshot({ path: `${out}/${String(Math.round(t * 1000)).padStart(6, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  await br.close(); })();
