// a short motion test of chosen panels: node motion.js out.mp4 1,14,15
const { chromium } = require('playwright'), fs = require('fs'), cp = require('child_process'), os = require('os'), path = require('path');
(async () => { const only = process.argv[3], b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2000, height: 920 } }), d = fs.mkdtempSync(path.join(os.tmpdir(), 'mo'));
  await p.goto('file://' + process.cwd() + '/review.html?cols=4&only=' + only); await p.waitForTimeout(1200); const src = fs.readFileSync('panels.js', 'utf8'), n = 78;
  for (let i = 0; i < n * 2; i++) { const t = (i < n ? i : 2 * n - 1 - i) / 30;
    await p.evaluate(([src, t]) => { window.__t = t; N = 0; out = ""; (0, eval)(src); s.innerHTML = Z.DEFS + out; }, [src, t]);
    await p.locator('#s').screenshot({ path: d + '/' + String(i).padStart(4, '0') + '.png' }); }
  await b.close(); cp.execSync(`ffmpeg -y -v error -framerate 30 -i ${d}/%04d.png -vf "pad=ceil(iw/2)*2:ceil(ih/2)*2" -pix_fmt yuv420p -crf 18 ${process.argv[2]}`); fs.rmSync(d, { recursive: true }); })();
