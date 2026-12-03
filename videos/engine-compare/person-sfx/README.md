# الـ person kit والمؤثرات الصوتية في Remotion و Motion Canvas

مشهد واحد ١٢ ثانية (`shared/scene.js`) بيستخدم `videos/_templates/people/person.js` زي ما هو: دكتور بيشاور على سنة،
بيتفاجئ، بيعمل لايك، وبعدين بيمشي من الجنب، ومعاه مؤثرات من كيت الاسكتش (من غير موسيقى).

- `out/remotion.mp4`، `out/motion-canvas.mp4`، `out/compare-side-by-side.mp4`
- Remotion: كل مؤثر `<Audio>` لوحده في `<Sequence>`.
- Motion Canvas: بياخد ملف صوت واحد للمشروع، فالمؤثرات بتتجمع الأول: `cd motion-canvas && node mix-sfx.cjs`.

المعاينة:
```bash
cd person-sfx/remotion && npx remotion studio src/index.ts
cd person-sfx/motion-canvas && npx vite --port 9000      # ثم http://localhost:9000/?mode=img  (أو ?mode=svg)
```
الرندر: `npx remotion render src/index.ts PersonSfx ../out/remotion.mp4 --browser-executable=…` و `node render.mjs img`.
