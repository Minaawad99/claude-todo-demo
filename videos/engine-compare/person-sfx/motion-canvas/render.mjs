// Motion Canvas renders from a button in its editor, so on a server we open the editor in headless
// Chromium and press RENDER. Needs `npx vite --port 9000` running. Output: output/project.mp4
import {createRequire} from 'node:module';
import {existsSync, statSync} from 'node:fs';
const {chromium} = createRequire(import.meta.url)('playwright');

const out = new URL('./output/project.mp4', import.meta.url).pathname;
const before = existsSync(out) ? statSync(out).mtimeMs : 0;
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 1600, height: 1000}});
const mode = process.argv[2] || 'img';
await page.goto('http://localhost:9000/?mode=' + mode);
await page.locator('button', {hasText: /^render$/i}).first().click({timeout: 30000});
const t0 = Date.now();
// the editor shows the button again (not "ABORT") once the file is written
await page.waitForFunction(() => !/abort/i.test(document.body.innerText), null, {timeout: 600000, polling: 500});
await page.waitForTimeout(1500);
await browser.close();
if (!existsSync(out) || statSync(out).mtimeMs === before) throw new Error('no new output/project.mp4');
console.log(`rendered ${out} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
