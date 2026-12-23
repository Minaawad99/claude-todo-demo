// node shot.js out.png "&only=1,2&t=1.3" cols scale
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: +(process.argv[5] || 1) });
  p.on('pageerror', e => console.log('PAGEERROR', e.message.slice(0, 500))); p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text().slice(0, 300)); });
  const q = process.argv[3] || ''; await p.goto('file://' + __dirname + '/review.html?cols=' + (process.argv[4] || 6) + q); await p.waitForFunction('window.READY', null, { timeout: 30000 }); await p.waitForTimeout(250);
  await p.evaluate(() => document.fonts.ready); await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
