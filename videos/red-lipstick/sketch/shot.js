// node shot.js out.png "&only=1,2" cols [t] — screenshots the review sheet and prints page errors
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: +(process.env.K || .6) });
  p.on('pageerror', e => console.log("ERR", e.stack.slice(0,500))); p.on('console', m => m.type() === 'error' && !/ERR_/.test(m.text()) && console.log('LOG', m.text().slice(0, 300)));
  await p.goto('file://' + __dirname + '/review.html?cols=' + (process.argv[4] || 6) + (process.argv[3] || '') + (process.argv[5] ? '&t=' + process.argv[5] : '')); await p.waitForTimeout(1200);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
