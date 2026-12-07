// Puts the Blender frames on our graph paper and draws the Arabic + English leader-line labels,
// each label fading in on its beat and following its part.  node compose_anim.js <render_dir> <out_dir>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [, , RD, OD] = process.argv; fs.mkdirSync(OD, { recursive: true });
const an = JSON.parse(fs.readFileSync(path.join(RD, 'anchors.json')));
// [anchor, from frame, text x, text y, side ('r' text right of the line start, 'l' left), arabic, english, line start [x,y] or null]
const LABELS = [
  ['front_shell', 50, 690, 1500, 'r', 'الغطا <k>البلاستيك</k>', 'Plastic <b>shell</b>', [800, 1500]],
  ['coil', 92, 700, 250, 'r', 'سلك <k>نحاس</k> ملفوف<br><small>الودن والبُق</small>', '<b>Copper coil</b>: the ear and the mouth', null],
  ['pcb', 130, 40, 1700, 'l', 'البوردة = <k>العقل</k>', 'Circuit <b>board</b>: the brain', null],
  ['led', 160, 40, 330, 'l', 'لمبة <k>الإنذار</k>', '<b>Alarm</b> light', null],
  ['buzzer', 168, 760, 110, 'r', '<k>سمّاعة</k>', '<b>Speaker</b>', null],
];
const files = fs.readdirSync(path.join(RD, 'frames')).filter(f => f.endsWith('.png')).sort();
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@700;800&family=Noto+Sans:wght@600;800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;background:#eee5d0}
.l{position:absolute;font:800 46px/1.25 "Noto Sans Arabic";color:#2a2016;direction:rtl;
 text-shadow:0 0 6px #eee5d0,0 0 6px #eee5d0,0 0 12px #eee5d0}
.l.r{text-align:left;width:max-content;max-width:360px}.l.l{text-align:right;width:400px}
.l small{font-size:33px;font-weight:700;opacity:.8}.l k{color:#bd552f}
.l .en{display:block;direction:ltr;font:600 27px/1.3 "Noto Sans";color:#4a6f8a;margin-top:4px}.l .en b{font-weight:800;color:#bd552f}
.l.r .en{text-align:left}.l.l .en{text-align:right}</style></head><body>
<svg id="s" width="1080" height="1920" style="position:absolute;inset:0"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern></defs>
<rect width="1080" height="1920" fill="url(#g)"/><image id="im" width="1080" height="1920"/><g id="lines"></g></svg>
${LABELS.map(([, , x, y, s, ar, en], i) => `<div class="l ${s}" id="t${i}" style="left:${x}px;top:${y}px;opacity:0">${ar}<span class="en">${en}</span></div>`).join('')}
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  for (const f of files) {
    const n = parseInt(f), A = an[n];
    const img = 'data:image/png;base64,' + fs.readFileSync(path.join(RD, 'frames', f)).toString('base64');
    const state = LABELS.map(([k, from, x, y, s, , , st]) => {
      const o = Math.max(0, Math.min(1, (n - from) / 8));
      let [tx, ty] = st || [s === 'r' ? x - 12 : x + 412, y + 30];
      return { o, tx, ty, ax: A[k][0], ay: A[k][1] };
    });
    await p.evaluate(({ img, state }) => {
      document.getElementById('im').setAttribute('href', img);
      document.getElementById('lines').innerHTML = state.map(({ o, tx, ty, ax, ay }) => o <= 0 ? '' :
        `<g opacity="${o}"><path d="M${tx} ${ty} L${ax} ${ay}" stroke="#eee5d0" stroke-width="7"/><path d="M${tx} ${ty} L${ax} ${ay}" stroke="#2a2016" stroke-width="2.6"/><circle cx="${ax}" cy="${ay}" r="8" fill="#bd552f" stroke="#eee5d0" stroke-width="3"/></g>`).join('');
      state.forEach(({ o }, i) => { document.getElementById('t' + i).style.opacity = o; });
    }, { img, state });
    await p.waitForFunction(() => document.getElementById('im').getBBox().width > 0);
    await p.screenshot({ path: path.join(OD, f) });
  }
  await b.close();
})();
