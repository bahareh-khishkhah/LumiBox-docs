# راهنمای فارسی راه‌اندازی وب‌سایت LumiBox
نسخهٔ ۱.۰.۰-rc.5 – فقط پیش‌نمایش خصوصی.

## مرحله اول: مشاهده روی مک
1. ZIP سایت را جدا از پکیج MATLAB استخراج کنید. این فایل‌ها نباید به ZIP اصلی RC5 اضافه شوند، چون manifest آن تغییر می‌کند.
2. Terminal را باز کنید، دستور cd را بنویسید و پوشهٔ استخراج‌شده را در Terminal بکشید؛ Enter بزنید.
3. در Terminal اجرا کنید:
```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-docs.txt
python -m mkdocs build --strict
python tools/check_site.py
python -m mkdocs serve
```
4. آدرس http://127.0.0.1:8000/ را در مرورگر باز کنید. با Ctrl+C سرور متوقف می‌شود. اگر فقط HTML از پیش ساخته‌شده را می‌خواهید: `python3 -m http.server 8000 --directory site`.

## مرحله دوم: قبل از هر انتشار عمومی
- مجوز کد و مستندات جدید، تصاویر شبیه‌سازی، CSV، راهنمای PDF و شکل‌های اندازه‌گیری را از صاحبان حقوق تأیید کنید. مجوز PATBox را به کد جدید تعمیم ندهید. CC BY 4.0 دادهٔ خام به معنی مجوز همهٔ شکل‌های ساخته‌شده نیست.
- نتیجهٔ آزمون MATLAB RC5 را ثبت و صفحهٔ اعتبارسنجی را فقط بر اساس شواهد واقعی به‌روز کنید.
- نویسندگان نرم‌افزار، نسخه، حقوق و نشانی انتشار را نهایی کنید. هیچ DOI یا URL فرضی وارد نکنید.
- منبع سایت حاوی محتوای خصوصی است. حتی با مخزن private، Pages ممکن است برای عموم دیده شود. قبل از پاکسازی یا اخذ مجوز، مخزن را public نکنید.
- فایل review/SOURCES.md را بررسی کنید و هر مورد بدون اجازه را حذف یا با محتوای مجاز جایگزین کنید.

## مرحله سوم: ایجاد Repository (پس از بررسی)
در github.com/new یک مخزن جدا مثل LumiBox-docs بسازید. در ابتدا Private و بدون انتشار Pages. با Git محلی از پوشهٔ سایت:
```bash
git init -b main
git add .
git commit -m "Add LumiBox RC5 documentation preview"
git remote add origin https://github.com/YOUR_USERNAME/LumiBox-docs.git
git push -u origin main
```
YOUR_USERNAME را عوض کنید. فایل‌های اصلی RC5 یا مقاله را در این مخزن قرار ندهید. پوشه site با gitignore حذف می‌شود؛ Actions آن را می‌سازد. در صورت استفاده از آپلود دستی GitHub، پوشه‌های پنهان .github و فایل .gitignore را فراموش نکنید. از آپلود کل آرشیو خصوصی پرهیز کنید.

## مرحله چهارم: انتشار فقط پس از تأیید صریح
1. بعد از احراز حقوق، سایت و متن اعلام وضعیت را به وضعیت واقعی انتشار تغییر دهید و مجدداً build بگیرید.
2. در Settings → Pages → Build and deployment، Source را روی GitHub Actions قرار دهید (در صورت پشتیبانی پلن و مخزن).
3. در Settings → Secrets and variables → Actions → Variables، با تأیید صاحبان حقوق متغیر LUMIBOX_PUBLICATION_APPROVED را با مقدار YES بسازید.
4. در Actions، workflow «Validate and publish LumiBox documentation» را انتخاب کنید؛ Run workflow روی main، گزینه publish را فعال کنید و اجرا کنید. بدون هر دو تأیید، deploy انجام نمی‌شود.
5. برای انتشارهای بعدی همین تأیید دستی را تکرار کنید. push و pull request فقط build و آزمون انجام می‌دهند. می‌توانید حفاظت environment با نام github-pages را نیز تنظیم کنید.
6. پس از موفقیت، آدرس واقعی در Settings → Pages یا خروجی Deploy نمایش داده می‌شود. برای مخزن پیشنهادی معمولاً https://YOUR_USERNAME.github.io/LumiBox-docs/ است؛ این صرفاً الگو است.

اگر انتشار با خطا مواجه شد، جزئیات job را در Actions بخوانید. ابتدا build محلی، سطح دسترسی Pages و وضعیت Environment را بررسی کنید. نام‌ها و آدرس‌ها را فقط پس از مشاهدهٔ نتیجهٔ واقعی به‌روز کنید.

مستند رسمی: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
و https://squidfunk.github.io/mkdocs-material/publishing-your-site/

**هیچ اقدامی برای انتشار یا تغییر حساب GitHub شما از طرف این پروژه انجام نشده است.**

## نسخه تعاملی جدید
در این نسخه علاوه بر تصاویر، ۳۲ آرایه عددی مشتق‌شده از فایل‌های MAT خصوصی Cascade وجود دارد. قبل از آپلود مخزن عمومی یا GitHub Pages باید مجوز انتشار این آرایه‌ها نیز مشخص شود. صفحه Interactive در نسخه محلی شامل مقایسه مقاطع، نمایش سه‌بعدی و نمودار خطا، محاسبات آموزشی و ابزار ارجاع موقت است. هیچ‌یک MATLAB را در مرورگر اجرا نمی‌کند.
