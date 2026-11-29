# موقع مركز الشام للصيانة

React + TypeScript + Tailwind CSS + Lucide Icons — RTL بالكامل، Mobile First.

## التشغيل
```bash
npm install
npm run dev      # للتطوير
npm run build    # البناء → dist/index.html (ملف واحد)
```

## أين أعدّل المحتوى؟ — `src/config/site.ts`
| الإعداد | الوصف |
|---|---|
| `BUSINESS_NAME`, `BUSINESS_PHONE`, `WHATSAPP_NUMBER`, `BUSINESS_ADDRESS` | بيانات النشاط (تنعكس على الهيدر والأزرار والفوتر ورسائل واتساب) |
| `BUSINESS_HOURS` | مواعيد العمل (للعرض + حالة «مفتوح الآن» بتوقيت القاهرة) |
| `GOOGLE_MAPS_URL`, `MAPS_QUERY` | رابط الخرائط، ونص البحث للخريطة المضمّنة والاتجاهات |
| `FACEBOOK_PAGE_URL`, `FACEBOOK_MESSENGER_URL`, `INSTAGRAM_URL` | التواصل الاجتماعي — القيمة الفارغة `""` تُخفي الزر |
| `SERVICES` | الخدمات: العنوان، الوصف، الصورة، التفاصيل، **ونوع الجهاز** الذي يُختار تلقائياً في النموذج |
| `GALLERY_IMAGES` | صور المعرض |
| `REVIEWS` | آراء العملاء — أضف مراجعات حقيقية فقط مع رابط المصدر |
| `FAQS` | الأسئلة الشائعة وإجاباتها |

## الشعار
ضع ملف الشعار الأصلي في **`src/assets/logo.png`** (أو `.jpg` / `.webp` / `.svg`) وسيحل تلقائياً محل الشعار المؤقت في الهيدر والفوتر.
- يُعرض بـ `object-fit: contain` دون قص أو تشويه، ويصغر تلقائياً على الهاتف (44px) ويكبر على الكمبيوتر (56px).
- عند وجود ملف الشعار يُخفى الاسم النصي بجواره (لأن الشعار يحمل الاسم).
- خلفية الهيدر: `bg-deep-950` في `src/components/Header.tsx` — غيّرها لتطابق لون خلفية الشعار إن اختلف.

## النشر وSEO (مهم)
1. غيّر قيمة `VITE_SITE_URL` في ملف **`.env`** إلى نطاق الموقع الفعلي (تُستخدم في canonical وOpen Graph وبيانات LocalBusiness).
2. عدّل النطاق في `public/robots.txt` و `public/sitemap.xml` (مكتوب فيهما `alsham-maintenance.example` كقيمة مؤقتة).
3. بيانات LocalBusiness / FAQ تُحدَّث تلقائياً من الإعدادات (`SeoHead.tsx`)، وتوجد نسخة ثابتة في `index.html` للزواحف التي لا تشغّل JavaScript — حدّثها إن تغيّرت البيانات الأساسية.
4. صورة المشاركة: `public/og-image.jpg` (1200×630).

## نظام الحجز عبر واتساب
- `src/lib/booking.ts` يبني الرسالة العربية ويتحقق من الحقول، و `src/lib/contact.ts` يفتح واتساب:
  - **الهاتف:** `https://wa.me/201147331661?text=…` (يفتح التطبيق).
  - **الكمبيوتر:** `https://web.whatsapp.com/send?phone=…&text=…` (WhatsApp Web).
  - الترميز بـ `encodeURIComponent` لجميع البيانات (العربية، الأسطر، `&` و`?`).
- إرسال الرسالة ليس تأكيداً للموعد — وهذا مذكور للعميل في النموذج وبعد الإرسال.
