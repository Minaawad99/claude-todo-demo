# نقل «إيه الحكاية؟» لحساب Claude تاني

الملف ده بيشرح إزاي تشغّل الريبو ده بكل إعداداته (الرسم، الصوت، الرندر، السكيلز) من حساب Claude جديد.

## ١) اللي بيتنقل لوحده مع الريبو (متعملش فيه حاجة)

| الحاجة | مكانها |
|---|---|
| كل القواعد الثابتة (الأسلوب، الترجمة الإنجليزي، مفيش مزيكا، الغلاف، لينك البايو) | `CLAUDE.md` |
| كل السكيلز: sketch, law, story-2d, animation, hyperframes, remotion, graphify… | `.claude/skills/` |
| قوالب الرسم وطقم الأشخاص والأصوات والرندر والترجمة | `videos/_templates/` |
| الفيديوهات المرجعية وفهرسها | `videos/_reference/` |
| قالب الغلاف والبراند | `brand/eh-elhekaya/` |
| كل الحلقات اللي اتعملت قبل كده | `videos/<slug>/` |

## ٢) وصّل الحساب الجديد بـ GitHub

اختار طريقة واحدة:

- **نفس حساب GitHub:** من claude.ai ← Settings ← Connectors ← GitHub، وصّل نفس الحساب `Minaawad99`.
- **حساب GitHub تاني:** على GitHub ادخل على الريبو ← Settings ← Collaborators ← Add people. اعمل كده للريبوهين دول:
  - `Minaawad99/claude-todo-demo` (الشغل كله)
  - `Minaawad99/claude-media` (الميديا الكبيرة والفيديوهات المرجعية)

وبعد كده ثبّت Claude GitHub App على الريبوهين: https://github.com/apps/claude/installations/select_target

> لازم يكون الشغل كله **مدموج على main**، لأن السيشن الجديدة بتفتح الفرع الأساسي.

## ٣) اعمل البيئة (Environment)

من Claude Code ← Environments ← New environment:

- **الاسم:** `videos`
- **Repository:** `Minaawad99/claude-todo-demo`
- **Network:** Limited، وفعّل *Allow package managers* و *Allow MCP servers*
- **Allowed hosts** (انسخهم زي ما هم):

```
api.supabase.com
zjzgbpvwjsijthvvgvck.supabase.co
commons.wikimedia.org
upload.wikimedia.org
huggingface.co
us.aws.cdn.hf.co
generativelanguage.googleapis.com
speech.platform.bing.com
images.pexels.com
www.pexels.com
cdn.pixabay.com
pixabay.com
www.canva.com
export-download.canva.com
document-export.canva.com
media.canva.com
en.wikipedia.org
images-api.nasa.gov
images-assets.nasa.gov
cdn.jsdelivr.net
www.youtube.com
downloadscdn5.magnific.com
img.magnific.com
pikaso.cdnpk.net
r.jina.ai
mcp.exa.ai
x.com
meana8.gumroad.com
gumroad.com
api.gumroad.com
```

## ٤) مفتاح Gemini (صوت الراوي)

المفتاح مش في الريبو (ومينفعش يتحط فيه). ضيفه في البيئة كـ **Network secret**:

- **Host:** `generativelanguage.googleapis.com`
- **Header:** `x-goog-api-key`
- **القيمة:** مفتاحك من Google AI Studio (لو مش معاك نسخة اعمل مفتاح جديد)

> متلزقش المفتاح في الشات ولا في أي ملف. حطه في خانة الـ secret بس.

## ٥) الكونكتورز

من claude.ai ← Settings ← Connectors، وصّل اللي بتستخدمه:

- Higgsfield
- Magnific
- Google Drive

## ٦) سكيلز الحساب (برّه الريبو)

سكيلز LinkedIn (`anthropic-skills:linkedin-*`) متشالة على الحساب مش هنا عن قصد. لو محتاجها ضيفها يدوي في الحساب الجديد.

## ٧) جرّب

افتح سيشن جديدة على الريبو بالبيئة `videos` واكتب:

```
اقرا MIGRATION.md واتأكد إن كل حاجة شغالة
```

Claude هيعمل التشيك اللي تحت، وبعد كده جرّب طلب حقيقي زي «اعمل فيديو اسكتش عن…».

---

## تشيك لـ Claude (لما يتطلب منك تتأكد من النقل)

اعمل الخطوات دي وقول للمستخدم بالمصري إيه اللي نجح وإيه اللي ناقص وهو يصلّحه إزاي (رقم الخطوة فوق):

1. `CLAUDE.md` اتقرا، والسكيلز اللي في `.claude/skills/` ظاهرة في قايمة السكيلز.
2. `git fetch origin main` شغال، وتقدر توصل لـ `Minaawad99/claude-media` (بـ `add_repo`).
3. `get_environment`: الهوستات اللي في خطوة ٣ موجودة كلها، وفيه network secret على `generativelanguage.googleapis.com`.
4. طلب صغير لـ `generativelanguage.googleapis.com` بيرجع رد سليم، مش 401/403.
5. الكونكتورز Higgsfield و Magnific و Google Drive موجودين في الأدوات.
6. Chromium و Playwright شغالين، و `ffmpeg` و `python3` موجودين.
7. متعدلش البيئة ولا تضيف حاجة من غير ما المستخدم يوافق.
