# Your Perfume — Landing Page (عطور رجالية)

صفحة هبوط عربية (RTL) بوضع داكن/فاتح، الطلب فيها عن طريق واتساب.

## هيكل المشروع

```
perfume-landing/
├── index.html              ← هيكل الصفحة
└── assets/
    ├── css/style.css       ← التصميم (الألوان في أول الملف)
    ├── js/config.js        ← ⭐ كل البيانات اللي هتعدّل فيها
    ├── js/main.js          ← بيبني الصفحة من config.js
    └── img/                ← (اختياري) حط صور المنتجات هنا
```

## التعديل (من config.js فقط)

| عايز تغيّر | عدّل في |
|---|---|
| اسم البراند | `brand.name` |
| رقم الواتساب | `whatsapp.number` (بالصيغة الدولية بدون + : `201094317601`) |
| نص رسالة الواتساب | `whatsapp.greeting` |
| المنتجات والأسعار | `products` |
| العروض | `offers` |
| الآراء / الأسئلة | `reviews` / `faq` |
| التواصل والسوشيال | `contact` / `social` (البريد والعنوان مخفيين حالياً لأنهم فاضيين) |

### صور المنتجات
الصفحة بتدوّر تلقائيًا على صورة لكل عطر داخل `assets/img/` باسم الـ id + `.webp`:

```
assets/img/dior-sauvage.webp
assets/img/bleu-de-chanel.webp
assets/img/ysl-y.webp
assets/img/acqua-di-gio.webp
assets/img/le-male-elixir.webp
assets/img/azzaro-the-most-wanted.webp
assets/img/valentino-uomo-intense.webp
assets/img/stronger-with-you-intensely.webp
assets/img/versace-dylan-blue.webp
assets/img/davidoff-cool-water.webp
```

- كفاية تحط الصورة بنفس الاسم، من غير ما تعدّل أي كود.
- لو الصورة مش موجودة بتظهر زجاجة مرسومة مؤقتة.
- لتغيير الصيغة (مثلاً jpg أو png) عدّل `images.ext` في config.js، أو حط مسار مخصص في `image` للمنتج.
- الأفضل صور PNG/WebP بخلفية شفافة (من غير خلفية بيضاء) عشان تتماشى مع الوضع الداكن والفاتح، بمقاس حوالي 720×720 وأقل من 150KB.
- استخدم صور تصويرك أنت أو صور مرخّصة/مصرّح بها من الموردين، لأن صور البراندات الرسمية محمية بحقوق النشر.

### إضافة منتج جديد
انسخ أي عنصر داخل `products` وغيّر القيم، وخلي `id` فريد.

## الألوان والخطوط
في أول `assets/css/style.css`:
- `[data-theme="dark"]` للوضع الداكن، و `[data-theme="light"]` للفاتح.
- اللون الذهبي: `--gold`.

## الرسالة التلقائية على واتساب
زرار كل منتج بيفتح الرابط:
`https://wa.me/<الرقم>?text=<الرسالة>` والرسالة فيها اسم العطر وحجمه وسعره.

## النشر
مفيش build ولا اعتماد على أي مكتبة. ارفع المجلد كما هو على أي استضافة
(Netlify / Vercel / GitHub Pages / استضافة عادية).
الخطوط (Tajawal و Amiri) بتتحمّل من Google Fonts.

## قبل التسليم النهائي
- [ ] غيّر الآراء التجريبية بآراء عملاء حقيقيين.
- [ ] عدّل الإيميل والعنوان ومواعيد العمل وروابط السوشيال.
- [ ] راجع الأسعار والعروض وسياسة الاستبدال في الأسئلة الشائعة.
- [ ] استبدل الزجاجات المرسومة بصور المنتجات الحقيقية.
