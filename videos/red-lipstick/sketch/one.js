// node one.js page.html out.png w h  — one screenshot of a page's #s, with its errors
const { chromium } = require('playwright');
(async () => { const [, , pg, out, w, h, sc] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +(sc || 1) });
  p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + require('path').resolve(pg.split('?')[0]) + (pg.includes('?') ? '?' + pg.split('?')[1] : '')); await p.waitForTimeout(500); await p.screenshot({ path: out }); await b.close(); })();
