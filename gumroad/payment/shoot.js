// node shoot.js → payment-methods.png (1080 px wide, height fits the card)
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 800 }, deviceScaleFactor: 2 });
  await p.goto('file://' + __dirname + '/payment.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 540, height: h });
  await p.screenshot({ path: __dirname + '/payment-methods.png' }); console.log('540x' + h + ' @2x'); await b.close(); })();
