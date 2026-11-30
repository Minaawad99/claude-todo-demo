# باقة الحزمتين على Gumroad

- **المنتج:** https://meana8.gumroad.com/l/video-kits-bundle (ID `CDvVTn-KSSX_ROF-2ixCsA==`، نوع bundle)، بـ **$69.99**
  بدل $85.98. اتعملت واتنشرت يوم 30 نوفمبر 2026.
- **جواها:** حزمة الأنيميشن والاسكتش (`ai-video-kit`، $29.99 لوحدها) + «ابنيها بنفسك» (`ibniha-binafsak`، $55.99 لوحدها).
  أي تحديث لملفات أي حزمة بيوصل لوحده للي اشتروا الباقة.
- **الصفحة:** `landing-src.html` → `python3 make_landing.py` → `landing.html` (الصورتين جوه الصفحة). الاتجاه من اليمين
  للشمال متحط في CSS الـbody وفي `<div dir="rtl">`، لأن Gumroad بيشيل `dir` بتاع `<html>`. الأسعار في الكلام مكتوبة
  «29.99 دولار» مش «$29.99» عشان العلامة متتقلبش جوه الجملة العربي.
- **الغلاف والصورة المصغّرة:** `cover.html` (1280×720) → `cover.jpg` و`thumb.jpg`.

## لو الأسعار اتغيّرت

غيّر السعر على Gumroad (`gumroad products update <id> --price …`)، وبعدين غيّر الأرقام المكتوبة في الصفحات التلاتة
(`../landing.html`، `../ibniha-binafsak/landing-src.html`، `landing-src.html` هنا) و`cover.html`، واعمل الصفحات من جديد
وانشرها (`gumroad products page publish <id> <landing.html>`).
