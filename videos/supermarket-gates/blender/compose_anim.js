// Puts the Blender frames on our graph paper and draws the Arabic + English leader-line labels,
// each label fading in on its beat and following its part.  node compose_anim.js <render_dir> <out_dir> <labels.json>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [, , RD, OD, LF] = process.argv; fs.mkdirSync(OD, { recursive: true });
const an = JSON.parse(fs.readFileSync(path.join(RD, 'anchors.json')));
// [anchor, from frame, text x, text y, side ('r' text right of the line start, 'l' left), arabic, english, line start [x,y] or null,
//  fade-out frame or null, card (true: on a paper card, for labels over a dark area)]
const LABELS = JSON.parse(fs.readFileSync(LF));   // see labels_*.json
const files = fs.readdirSync(path.join(RD, 'frames')).filter(f => f.endsWith('.png')).sort();
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@700;800&family=Noto+Sans:wght@600;800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;background:#eee5d0}
.l{position:absolute;font:800 46px/1.25 "Noto Sans Arabic";color:#2a2016;direction:rtl;
 text-shadow:0 0 6px #eee5d0,0 0 6px #eee5d0,0 0 12px #eee5d0}
.l.r{text-align:left;width:max-content;max-width:360px}.l.l{text-align:right;width:400px}
.l small{font-size:33px;font-weight:700;opacity:.8}.l k{color:#bd552f}
.l .en{display:block;direction:ltr;font:600 27px/1.3 "Noto Sans";color:#4a6f8a;margin-top:4px}.l .en b{font-weight:800;color:#bd552f}
.l.r .en{text-align:left}.l.l .en{text-align:right}.l.card{background:#eee5d0;border:3px solid #2a2016;border-radius:20px;padding:8px 18px;text-shadow:none}</style></head><body>
<svg id="s" width="1080" height="1920" style="position:absolute;inset:0"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern></defs>
<rect width="1080" height="1920" fill="url(#g)"/><image id="im" width="1080" height="1920"/><g id="lines"></g></svg>
${LABELS.map(([, , x, y, s, ar, en, , , card], i) => `<div class="l ${s}${card ? ' card' : ''}" id="t${i}" style="left:${x}px;top:${y}px;opacity:0">${ar}<span class="en">${en}</span></div>`).join('')}
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: process.env.PANEL ? { width: 990, height: 1215 } : { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  if (process.env.PANEL) await p.evaluate((PT) => { window.__PT = PT;   // PANEL=1: lay the shot into the sketch template's panel (990×1215 at 3×), grid matched to it
    const w = document.createElement('div'); w.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;transform:' + (window.__PT != null ? `translate(0px,${-window.__PT * 990 / 1080}px) scale(${990 / 1080})` : 'translate(90px,-112.5px) scale(.75)');
    [...document.body.children].forEach(c => w.appendChild(c));
    w.querySelectorAll('rect').forEach(r => { if ((r.getAttribute('fill') || '').includes('#g')) r.remove(); });
    document.body.style.cssText = 'margin:0;width:990px;height:1215px;position:relative;overflow:hidden;background:#eee5d0';
    document.body.innerHTML = '<svg width="990" height="1215" viewBox="0 0 640 785.45" style="position:absolute;inset:0"><defs><pattern id="pg" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0 H0 V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern></defs><rect width="640" height="786" fill="url(#pg)"/></svg>';
    document.body.appendChild(w);
    if (window.__PT == null) {   // contain mode: feather the render's left/right edges so the shadow floor melts into the paper
      const sv = w.querySelector('svg'), d = sv.querySelector('defs');
      d.insertAdjacentHTML('beforeend', '<linearGradient id="fg"><stop offset="0" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="fm" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fg)"/></mask>');
      sv.querySelector('#im').setAttribute('mask', 'url(#fm)');
    }
  }, process.env.PANEL_TOP ? +process.env.PANEL_TOP : null);

  for (const f of files) {
    const n = parseInt(f), A = an[n];
    const img = 'data:image/png;base64,' + fs.readFileSync(path.join(RD, 'frames', f)).toString('base64');
    const state = LABELS.map(([k, from, x, y, s, , , st, until]) => {
      const o = Math.max(0, Math.min(1, (n - from) / 8, until ? (until - n) / 8 : 1));   // optional fade-out frame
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
