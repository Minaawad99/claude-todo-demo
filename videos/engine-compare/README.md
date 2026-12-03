# مقارنة: HyperFrames و Remotion و Motion Canvas (و Rough.js)

نفس المشهد (١٢ ثانية، 1080×1920، 30fps، ألوان الاسكتش): الهوك «لو شلت التقويم… إيه اللي يمنع سنانك ترجع مكانها؟»،
وبعدين قطاع في السنة والعضم: السلك بيشدّ، والعضم بيتشال قدام السنة وبيتبني وراها، وفي الآخر «1 مم في الشهر».

| الملف | فيه إيه |
|---|---|
| `out/hyperframes.mp4` | نسخة HyperFrames |
| `out/remotion.mp4` | نسخة Remotion |
| `out/motion-canvas.mp4` | نسخة Motion Canvas |
| `out/compare-side-by-side.mp4` | التلاتة جنب بعض |
| `out/hyperframes-with-rough.mp4` | نسخة HyperFrames ومعاها مشهد Rough.js (٤ ثواني من 12 لـ 16) |

## المعاينة

```bash
# HyperFrames
cd videos/engine-compare/hyperframes && npx hyperframes preview

# Remotion (الاستوديو في المتصفح)
cd videos/engine-compare/remotion && npx remotion studio src/index.ts

# Motion Canvas (المحرر في المتصفح على http://localhost:9000)
cd videos/engine-compare/motion-canvas && npx vite --port 9000
```

## الرندر

```bash
cd videos/engine-compare/hyperframes && npx hyperframes render -o ../out/hyperframes.mp4
cd videos/engine-compare/remotion && npx remotion render src/index.ts Braces ../out/remotion.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd videos/engine-compare/motion-canvas && node render.mjs   # المحرر لازم يكون شغال؛ بيدوس RENDER بـ Playwright
```

`node_modules` في `remotion/` و`motion-canvas/` لينك للتركيب المشترك في `/home/user/engines/`.
