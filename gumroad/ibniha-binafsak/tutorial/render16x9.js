// Render the 16:9 tutorial page to MP4: node render16x9.js <page.html> <audio.wav> <out.mp4>   (env FPS, default 60; TAIL default 2.5)
const { chromium } = require('playwright'); const { spawn } = require('child_process');
const [, , html, audio, out] = process.argv; const FPS = +(process.env.FPS || 60), TAIL = +(process.env.TAIL || 2.5);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 3 });
  await p.goto('file://' + html); await p.waitForTimeout(3000);
  const end = (await p.evaluate(() => window.VIDEO_END)) + TAIL, N = Math.ceil(end * FPS);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', audio,
    '-map', '0:v', '-map', '1:a', '-t', String(N / FPS), '-vf', `fade=t=out:st=${end - 0.6}:d=0.6`,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-af', `apad,afade=t=out:st=${end - 0.8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false`, '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await p.evaluate(t => renderAt(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 600 === 0) console.log('frame', i, '/', N); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', N); await b.close();
})();
