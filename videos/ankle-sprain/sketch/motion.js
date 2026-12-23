// node motion.js strip out.png t1 t2 …   |   node motion.js frames DIR fps from to   (one process per stretch, run several at once)
const { chromium } = require('playwright'), fs = require('fs');
(async () => { const [, , mode, out, ...a] = process.argv, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 786 }, deviceScaleFactor: mode === 'strip' ? 1 : 1.35 }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + __dirname + '/motion-test.html'); await p.waitForTimeout(300);
  if (mode === 'strip') { const im = []; for (const t of a) { await p.evaluate(t => draw(t), +t); im.push((await p.screenshot()).toString('base64')); }
    const n = Math.min(6, im.length); await p.setViewportSize({ width: n * 400, height: Math.ceil(im.length / n) * 492 }); await p.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(' + n + ',400px)">' + im.map((x, i) => '<div style="position:relative"><img width=398 src="data:image/png;base64,' + x + '"><b style="position:absolute;left:6px;top:4px;color:#c00;font:20px sans-serif;background:#fff">' + a[i] + '</b></div>').join('')); await p.screenshot({ path: out }); }
  else { const fps = +a[0], s0 = +a[1], s1 = +a[2]; for (let i = s0; i < s1; i++) { await p.evaluate(t => draw(t), i / fps); await p.screenshot({ path: out + '/' + String(i).padStart(5, '0') + '.jpg', type: 'jpeg', quality: 92 }); } }
  await b.close(); })();
