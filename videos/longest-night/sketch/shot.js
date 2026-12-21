const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 4000, height: 3600 }, deviceScaleFactor: +(process.argv[5] || 1) });
  const q = process.argv[3] || ''; await p.goto('file://' + process.cwd() + '/review.html?cols=' + (process.argv[4] || 6) + q);
  await p.waitForFunction(() => window.__ready === 1, null, { timeout: 120000 }); await p.waitForTimeout(800);
  p.on('console', m => console.log(m.text()));
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
