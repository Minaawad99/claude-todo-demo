# منتج «ابنيها بنفسك» على Gumroad

- **السعر:** $55.99 (كان $27.99؛ اتضاعف يوم 30 نوفمبر 2026 للسوق الخليجي)
- **المنتج على Gumroad:** https://meana8.gumroad.com/l/ibniha-binafsak (ID `If4Mcf2qFM6PUz74yRQ7wQ==`؛ اتعمل مسودة بالأداة يوم 29 نوفمبر 2026، والملفات التلاتة وصفحة البيع عليه)
- **الأداة:** `go install github.com/antiwork/gumroad-cli/cmd/gumroad@latest` (GitHub بيرفض التنزيل المباشر من البيئة السحابية، وسيرفر Go شغال)، وبعدها `gumroad auth login`
- **المحتوى:** سكيل `ibniha-binafsak` (طريقة «لو» كاملة من غير إشارة للريبو الخاص ولا لفيديوهات المرجع)، وكيت المشهد
  (`kit.js` و`poses.html`)، وكيت الشخص، وأدوات الصوت والتوقيت والرندر وqa.py والغلاف، وفيديو بداية `_starter`
  (العمارة بالشمس، بصوته). الملف اللي المشتري بيقراه الأول هو `START-HERE.md`.
- **مش جوه الحزمة عن قصد:** الـ14 فيديو المرجع (مش بتوعنا)، وكل أصوات Pixabay (رخصتها بتمنع إعادة توزيعها لوحدها)، والمزيكا.

## بناء الـzip

```
python3 gumroad/ibniha-binafsak/build.py <out_dir>     # → <out_dir>/ibniha-binafsak.zip (حوالي 4.4 MB)
```

السكريبت بياخد آخر نسخة من الكيتات والأدوات من الريبو، وبيضيف ملفات `pkg/`، وبيحط «اسم قناتك» مكان «إيه الحكاية؟»،
وبيوقف لو صوت مسجّل دخل الحزمة. الـzip نفسه ما يتحطّش في git.

تجربة بعد البناء (اتعملت قبل أول رفع ونجحت): فك الضغط في فولدر جديد، وفي `videos/_starter/law` شغّل `python3 build.py`،
وفحص NaN (الأمر في SKILL.md §7)، و`node cues.js` + `sfx.py`، و`tools/cover.js`، و`tools/fsheet.js`، ورندر قصير
(`FPS=6 SCALE=1`) + `qa.py` → PASS.

## صفحة البيع

`landing-src.html` بشكل فيديوهات «ابنيها بنفسك» (سما وشمس، أرض مقطوعة، كلام أبيض بحدود سودا، علامات ✗ و✓)، و
`python3 make_landing.py` بيطلّع `landing.html` والصور جواه (Gumroad بيمنع الصور الخارجية).

## النشر (محتاج `gumroad.com` و`api.gumroad.com` في المواقع المسموحة + تسجيل دخول)

1. اعمل منتج جديد على Gumroad باسم «ابنيها بنفسك»، بسعر $27.99، وارفع عليه `ibniha-binafsak.zip`.
2. `gumroad products page preview <id> ./gumroad/ibniha-binafsak/landing.html --json --no-input --non-interactive`،
   راجع النتيجة، وبعدها `publish` (نفس خطوات `../README.md`).

## الدليل PDF وفيديو الشرح

- **الدليل** `guide/guide.html` (9 صفحات A4) → `node guide/pdf.js $PWD/guide/guide.html <out>/ibniha-binafsak-guide.pdf`.
  الصور في `guide/img/` (لقطات من فيديو البداية والغلاف).
- **فيديو الشرح** `tutorial/` (16:9، 1920×1080، 60fps، حوالي 1:44، صوت Gemini Puck + مؤثرات، من غير مزيكا):
  `script.txt` و`style.txt` و`voice.wav` و`timing.js` و`index.html` و`cues.js`.
  اللقطات المتحركة جوه الموبايل في `tutorial/assets/` (مش في git): اعملها بـ`tutorial/frames.js` من نسخة الحزمة
  المتفكوكة، وانسخ `guide/img/*.jpg` جنبها. بعدها:
  `node cues.js && python3 ../../../videos/audio/sfx.py voice.wav cues.json <mix.wav>`،
  و`node render16x9.js $PWD/index.html <mix.wav> <out.mp4>`، و`python3 ../../../videos/qa.py <out.mp4>`.
