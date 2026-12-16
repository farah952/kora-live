# عالمي سبورت — موقع ثابت (Static) لـ Cloudflare Pages

HTML / CSS / JavaScript خالص بلا أطر عمل ولا أمر بناء.

## الملفات
```
/
├─ index.html          الصفحة الرئيسية (جدول المباريات + المقالات)
├─ post.html           صفحة مباراة/مقال نموذجية
├─ 404.html            صفحة الخطأ (تستعملها Cloudflare Pages تلقائياً)
├─ robots.txt · sitemap.xml · _headers
└─ assets/
   ├─ css/style.css    كل تنسيقات القالب (أصنافه ومعرّفاته كما هي)
   ├─ js/main.js       الوضع الليلي، القائمة، التبويبات، حالة المباريات، تحميل الصور
   └─ img/             شعارات الفرق (crest-*.svg) وصور المقالات (post-*.svg) وغيرها — بدائل تجريبية
```

## تعديل المحتوى
- **المباريات:** انسخ كتلة `<div class="containerMatch">` وغيّر الأسماء والنتيجة وقيمتي `data-start` و`data-end`
  (صيغة ISO مع المنطقة الزمنية، مثل `2026-12-16T19:00:00+00:00`). حالة المباراة (مباشر/قريباً/انتهت) تُحسب تلقائياً.
- **المقالات:** كل `<article class="Item">` بطاقة في الرئيسية، وكل `<div class="item">` بطاقة في الأقسام.
- **الإعلانات:** أماكنها مُعلَّمة بتعليقات `Ad slot`.
- **النطاق:** استبدل `https://your-project.pages.dev` في كل الملفات بنطاقك:
  `grep -rl "your-project.pages.dev" . | xargs sed -i 's#https://your-project.pages.dev#https://example.com#g'`

## النشر على Cloudflare Pages عبر GitHub
1. أنشئ مستودعاً جديداً على GitHub وارفع محتويات هذا المجلد في جذره:
   ```
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/USER/REPO.git
   git push -u origin main
   ```
2. من لوحة Cloudflare: **Workers & Pages ← Create ← Pages ← Connect to Git** ثم اختر المستودع.
3. إعدادات البناء: **Framework preset = None** · **Build command = (فارغ)** · **Build output directory = `/`** (أو اتركه فارغاً).
4. اضغط **Save and Deploy**، وبعد دقائق يعمل الموقع على `https://اسم-المشروع.pages.dev`.
5. لنطاقك الخاص: **Custom domains ← Set up a domain**.
6. كل `git push` لاحق ينشر تلقائياً.
