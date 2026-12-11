# BASMA DESIGN — هدايا رقمية فاخرة

موقع تعريفي + معرض تصميمات هدايا رقمية، مع لوحة إدارة كاملة.

## التشغيل السريع

```bash
npm install
npm run dev
```

افتح http://localhost:3000 — ولوحة الإدارة على http://localhost:3000/admin

> من غير `DATABASE_URL` الموقع بيشتغل في **وضع المعاينة** ببيانات افتراضية محفوظة في `.data/content.json`.
> كل حاجة بتظهر عادي وتعديلات لوحة الإدارة بتتحفظ محليًا — وده للمعاينة فقط، للإنتاج اربط PostgreSQL.

## ربط قاعدة البيانات (للإنتاج)

1. انسخ `.env.example` إلى `.env.local` وعدّل القيم:
   ```bash
   DATABASE_URL=postgresql://user:pass@host:5432/db
   ADMIN_PASSWORD=كلمة-سر-قوية
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```
2. أنشئ الجداول:
   ```bash
   npm run db:push
   ```
3. شغّل الموقع:
   ```bash
   npm run dev
   ```

الجداول والبيانات الافتراضية بتتزرع تلقائيًا أول مرة.

## لوحة الإدارة

- الرابط: `/admin`
- كلمة السر الافتراضية: `basma2026` — **غيّرها فورًا** عن طريق `ADMIN_PASSWORD`.
- تقدر منها تعدّل: التصميمات، كلمات السر، الصور، الأسعار، الباقات، رقم واتساب، وروابط السوشيال.

## الصور والوسائط

- صور معاينة التصميمات: `public/previews/*.svg` (بتتولّد بـ `npm run previews`)
- خلفية الهيرو: `public/images/hero.svg`
- بدّل أي صورة بملفك وحدّث المسار من لوحة الإدارة.

## أوامر مفيدة

```bash
npm run dev        # تشغيل التطوير
npm run build      # بناء للإنتاج
npm run start      # تشغيل نسخة الإنتاج
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run db:push    # تطبيق الـ schema على قاعدة البيانات
npm run previews   # إعادة توليد صور المعاينة
```

## النشر

الأسهل على Vercel: اربط الريبو، وضيف متغيرات البيئة (`DATABASE_URL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`)، ثم Deploy.
