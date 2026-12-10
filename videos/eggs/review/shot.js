const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1670, height: 1400 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CERR', m.text()); });
  await p.goto('file://' + __dirname + '/sheet.html'); await p.waitForTimeout(2500);
  await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close(); })();
