# تمبلت «اسكتش» المشترك

ده التمبلت اللي أي حلقة «إيه الحكاية؟» بأسلوب **اسكتش** بتبدأ منه. حلقة المرجع بتاعته «المد والجزر» (`videos/tides/`). اتعمل من دليل الأسلوب
`videos/_reference/tabizzay/STYLE.md`، اللي طالع من تحليل 20 فيديو مرجع. وفيه حلقة تجريبية شغالة هي `videos/sketch-demo/`:
بتوري كل مرحلة وكل أداة، فانسخ منها.

## الملفات

| الملف | وظيفته |
|---|---|
| `template.html` | الصفحة: الكانفاس 360×640 (بيطلع 1080×1920 بـ `SCALE=3`)، والكارت، واللوحة، والخط الفاصل، والكلام المكتوب، وكارت البداية، والفاصل، وكارت الملخص، وكارت الدعوة |
| `engine.js` | المحرك المشترك: بيحسب كل مرحلة من `TIMING`، وبيشغّل الكلام المكتوب كلمة كلمة وحتة حتة، وبيرسم حلقة الساعة وإطار الكروت |
| `_helpers.js` | أدوات الرسم والحركة اللي الحلقة بتستعملها في `shots.js` |
| `build.py` | بيتنسخ جنب حلقتك، وبيطلّع `scenes.js` و`index.html` |
| `cues.js` | أصوات البداية لحلقتك: الأصوات الثابتة جاهزة في أماكنها. **من غير مزيكا** إلا لو صاحب القناة طلبها للفيديو ده (`sfx.py --music`) |
| `sfx/` | **مكتبة أصوات اسكتش** (10 أصوات + المزيكا، حوالي 11 ميجا). `cues.js` بيلاقيهم هنا لوحده، فمش محتاج تنسخ حاجة |

## حلقة جديدة في 5 خطوات

```bash
mkdir -p videos/<الحلقة>/sketch
cp videos/_templates/sketch/build.py videos/<الحلقة>/sketch/
cp videos/_templates/sketch/cues.js videos/<الحلقة>/
cp videos/tides/sketch/{episode.py,shots.js} videos/<الحلقة>/sketch/   # وبعدين امسح محتواهم واكتب حلقتك
```

1. **`script.txt` و`timing.js`** في فولدر الحلقة. بيتعملوا بنفس طريقة الـ PLAYBOOK: الصوت، وبعدين `align_asr.py`، وبعدين `map_timing.py`.
2. **`episode.py`** فيه:
   - `CFG`: العنوان، والتصنيف، وكارت الملخص. العلامة المائية «إيه الحكاية؟ | @eh.elhekaya99» بتتحط لوحدها في كل فيديو (`../watermark.py`).
   - `K`: الكلمات المهمة وألوانها:
     - `o` برتقالي؛
     - `b` أزرق؛
     - `g` زيتوني؛
     - `u` خط تحتها؛
     - `gr` رمادي.
   - `CAPTEXT`: لو الكلام المكتوب مختلف عن المنطوق، زي الأرقام بالأرقام.
   - `SPLIT`: لو عايز تقسّم الجملة بنفسك.
3. **`shots.js`**: لكل لقطة `shot(بداية, كاميرا, رسمة, {tr})`. والحاجات اللي بتفضل ثابتة فوق اللوحة بـ `hud(من, لحد, رسمة)`. وكمان `SCENE.intro` و`SCENE.bumper` و`SCENE.outro`.
4. **`python3 build.py`** بيطبعلك كل مرحلة بدأت عند أنهي سطر، وأي كلمة مهمة مش لاقيها.
5. **المراجعة قبل الريندر:**
   - `node tools/strip.js <index.html> out.png 6 <أوقات…>` بيطلّعلك فريمات كتير في صورة واحدة.
   - `node tools/stills.js <index.html> 0 <المدة>` بيطلّع أي لحظة واقفة أكتر من نص ثانية، بنفس مقياس `qa.py`، فتصلّحها قبل ريندر بياخد 20 دقيقة.
6. **الصوت:** `cues.js` فيه الأصوات الثابتة لكل حلقة جاهزة، وإنت بتزوّد صوت أو اتنين لكل سطر. وبعدين `node cues.js` و`audio/sfx.py`.
7. **الريندر:** `TAIL=3 node render.js <index.html> mix.wav out.mp4`، وبعدين الـ limiter و`qa.py`.

## المراحل (بتتحسب لوحدها من السكريبت)

| المرحلة | السطور | بيحصل فيها إيه |
|---|---|---|
| كارت البداية | من 0 لحد قبل الوعد | الإطار المزدوج وعلامات القص بيترسموا، والتصنيف بيظهر، والخطّاف بيظهر **كلمة كلمة مع الصوت**. كل سطر من الخطّاف بيبدّل اللي قبله، والرسمة من `SCENE.intro` |
| الفاصل | السطر اللي فيه «إيه الحكاية؟ … هشرح…» | دايرة جواها أيقونة الموضوع من `SCENE.bumper`، وحلقة برتقالي بتتملي زي ساعة إيقاف، وتحتها «إيه الحكاية؟» و«هشرحهالك في دقيقة.» |
| اللوحة | لحد قبل الملخص | اللقطات وتحتها الكلام المكتوب. الكلام **بيتقسم لحتت حوالي 5 كلمات**، عند ، و… و. و؟، وكل حتة بتظهر في وقتها جوه السطر |
| كارت الملخص | من «ودي كانت…» | السؤال، والرسمة المرقّمة، والشرح، والرقم الكبير، و3 نقط، و«معلومة زيادة». كل جزء بيظهر بعد اللي قبله |
| كارت الدعوة | سطر «قولولنا…» | «قولولنا… عايزين تعرفوا حكاية ___؟» بمؤشر بيرمش، مكان النقط |

لو المراحل اتحسبت غلط، تقدر تحدد أرقام السطور بنفسك في `CFG`: `intro_lines` و`promise` و`summary` و`cta`.

## الرسم الحقيقي (`_helpers.js` و`tools/trace.py`)

**Smoke:** `tools/smoke.py OUTDIR [KINDS]` makes billowing smoke pictures (black, brown, night, pale, steam, yellow) after real plumes, in a few seconds; draw them in layers with `<image>` (see `cu`, `billow` and `bank` in `videos/cairo-smog/sketch/things.js`). Never circles or ellipses for smoke.

القاعدة: كل رسمة أقرب حاجة للصورة الحقيقية، متظللة ومجسّمة، والحاجة الحية بتتحرك حركة خفيفة.

| الأداة | بتعمل إيه |
|---|---|
| `tools/trace.py IMG --box … --color … --n 60 --out p.json --grid g.png` | بتطلّع الحدود الخارجية للجزء من صورة حقيقية، وصورة مكبّرة بشبكة عشان تحط التفاصيل الداخلية |
| `CRd(pts, closed)` | منحنى ناعم بيعدّي على النقط المتتبعة |
| `solid(pts, fill, sw, kind)` | الجزء كامل: اللون والتجسيم والخط |
| `vol(pts, kind)` | طبقة التجسيم: `vol` للأجزاء المدوّرة، `volSoft` للكبيرة، `volIn` للتجويف |
| `shadeBand(pts, w)` + `clipPts(pts, inner)` | تهشير الضل على جنب الجزء |
| `alive(t, seed, amp, speed)` | قيمة صغيرة بتتنفس، للحركة الخفيفة للحاجة الحية |

المثال: `videos/birth-sample/sketch/draw.js`.

## أدوات الحركة (`_helpers.js`)

| الأداة | استعمالها |
|---|---|
| `shot(n أو [n, حتة], cam, draw, {tr})` | لقطة بتبدأ مع سطر أو مع حتة من السطر. `tr` نوعه: `"fade"`، أو `"in"` (الكاميرا تدخل في اللقطة القديمة)، أو `"out"` (تبدأ قريب وتبعد) |
| `push(x,y,z1,z2)`، `pan(x1,y1,x2,y2,z)` | حركة الكاميرا جوه اللقطة. وفوقها فيه حركة خفيفة طول الوقت، فالكاميرا عمرها ما تقف |
| `at(u, من, مدة)` | قيمة من 0 لـ 1 بتمشي مع الوقت، بتستعملها في كل حركة |
| `appear(k, …)` | الحاجة تظهر رمادي باهت الأول وبعدين تاخد لونها |
| `dim(k, …)` | الحاجة تبهت، عشان اللي بنتكلم عنه يبان أكتر |
| `sweep(x,y,w,h,k,dir, …)` | اللون يمشي على طول الجزء |
| `draw(d, k, …)` | خط بيترسم قدام عينك |
| `label(…)` | عنوان بخط موصّل: النقطة، وبعدين الخط يترسم، وبعدين الاسم |
| `cross`، `check` | ✗ و✓ بيتكتبوا |
| `count(to, k)`، `bigNum(…)`، `numBox(…)` | أرقام بتعدّ، ورقم Serif كبير وتحته وحدته، ورقم في مربع |
| `iconBox(…)` | مربع صغير فيه أيقونة التشبيه، في الركن اللي فوق |
| `inset(…)` | دايرة تكبير على تفصيلة |
| `arrow`، `wave`، `callout` | أسهم، وموجات ماشية، وأرقام في دواير ①② |
| `hud(من, لحد, draw)` | حاجات ثابتة فوق اللوحة طول جزء من الحلقة: قاعدة، أو حالة، أو قايمة ✓ |

الألوان كلها مقاسة من الفيديوهات المرجع: `INK` و`PAPER` و`ORANGE` و`BLUE` و`OLIVE` و`SKIN` و`BEIGE` و`GREY` و`KHAKI` و`TAN`.

## رسومات جاهزة من حلقة المد والجزر

| الأداة | بترسم إيه |
|---|---|
| `globe(cx, cy, r, lon, lat, {dot})` | كرة أرضية **بالسواحل الحقيقية** (Natural Earth). المكتبة `lib/geo.min.js` بتتحمّل لوحدها. لو `lat` = 72 يبقى المنظر من فوق القطب الشمالي |
| `moon`، `sun` | القمر بفوهاته، والشمس بأشعة بتلف |
| `bulge(…)` | انتفاخ مية حوالين الأرض، وبيتنفس مع الوقت |
| `measure(…)` | خط قياس بعلامات في طرفيه، بيترسم ورقمه بيظهر تحته |
| `tag(…)` | كلمة عربي في إطار، زي «أعلى مد». أما `numBox` فللأرقام |
| ألوان الخامات | `SAND_*` و`STRATA` و`WET` و`WOOD*` و`SEA_*` و`OCEAN` و`LAND` و`MOONC` |

الشط من الجنب `beachSide()`، والقضيب اللي عليه 3 كور `track()`، والأرض من فوق القطب `polar()`: دول في `videos/tides/sketch/shots.js`. انسخهم لو الحلقة محتاجاهم.

**النسخة القديمة:** تمبلت «الرسم الهندسي» الأولاني اتنقل لـ `videos/_templates/diagram-v1/`، لأن حلقة `xray-diagram` لسه مبنية عليه.

## الناس في الحلقة

أي شخص في أي حلقة (وفي أي skill) بيترسم بأداة الأشخاص المشتركة `videos/_templates/people/person.js`. القواعد في
`videos/_templates/people/README.md`، والمثال في `videos/person-demo/`. فيها:
- نسب جسم حقيقية، والمفاصل مستخبية جوه خط واحد متصل للدراع والرجل.
- دراع مستقيم لما يتمد، وإيد بخمس صوابع وضوافر، ووش بتعبيرات.
- منظر من قدام ومنظر من الجنب، للمشي وللنوم فارد ضهره.

`fig()` القديمة بتاعة حلقة الشرقة مبقتش تُستعمل في الحلقات الجديدة.

## Shading on everything (the user's rule)

`autoShade(root)` runs on every panel frame: each filled closed shape over 22 units that has no shading yet gets a copy with the
«solid» edge filter (`template.html`): a soft shade inside its lower-right edge and a light inside its upper-left one. `vol()` and
`solid()` add the same filter themselves. Wrap a flat chart or diagram in `<g data-flat="1">` to keep it flat. Leader-line `label()`s
have a paper halo; `holdFly()` / `camPath()` give the «طب إزاي؟» hold-then-fly camera.

## Three things «غشاء البكارة» (`videos/hymen/`) taught us
- **Captions off the voice:** when the reader pauses in other places than the script's commas, put the measured times in
  `episode.py` as `AT = {line: {chunk: seconds}}` (see the top of `build.py`); check every chunk against the voice.
  `videos/tools/chunk_starts.py` finds the starts by listening and prints the whole `AT` line (made for «أضرار الفيلر», where the
  narrator joined many chunks); read its printed pairs and settle a doubtful one with `--try`.
- **An episode's own `<mask>` and `<pattern>`** need `visibility="visible"`: the hook card hides the panel, and a hidden
  pattern or mask paints nothing in the hook.
- **An end-card picture drawn straight on the paper** needs `#outro .art, #outro .art svg { background: none; overflow: visible; }`
  in the `outro` style, or two tan strips show beside it.
