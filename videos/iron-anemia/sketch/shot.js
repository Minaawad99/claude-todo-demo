const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: 1 });
  const q = process.argv[3] || ''; await p.goto('file://' + process.cwd() + '/' + (process.env.PAGE||'review.html') + '?cols=' + (process.argv[4] || 6) + q); await p.waitForTimeout(1500);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
