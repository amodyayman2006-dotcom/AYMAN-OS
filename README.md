# AYMAN OS
بيئة تشغيل افتراضية في المتصفح. تصميم وتطوير Ayman Amoudi.

## التشغيل
يلزم Node.js 20 أو أحدث (يعمل على Intel Mac).
`npm install` ثم `npm run dev`. للبناء: `npm run build`، وللمعاينة: `npm run preview`.

## النشر على GitHub Pages
ارفع المشروع إلى فرع main، ثم من Settings > Pages اختر المصدر GitHub Actions.

## التثبيت
Chrome/Edge: زر التثبيت في شريط العنوان. iPhone/iPad: مشاركة ثم "إضافة إلى الشاشة الرئيسية".

## الاستخدام والبنية
- src/main.js: الإقلاع، الإعداد، سطح المكتب، مدير النوافذ (Alt+W يغلق النافذة العليا).
- src/apps.js: التطبيقات. التقنيات: JavaScript وCSS وVite وPWA.

## الحدود
التخزين في IndexedDB وحصته يحددها المتصفح. قفل الشاشة شكلي. ليس نظام تشغيل حقيقياً.
