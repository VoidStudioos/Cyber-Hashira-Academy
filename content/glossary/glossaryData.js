/* ==========================================================================
   CYBER HASHIRA ACADEMY — Bilingual Cybersecurity Glossary Dataset
   ========================================================================== */

export const GLOSSARY_DATA = [
  { term: 'SOP', termFa: 'سیاست مبدا یکسان (Same-Origin Policy)', defFa: 'مکانیزم امنیتی بنیادین مرورگرها که اسکریپت‌های یک مبدا را از دسترسی به منابع مبدا دیگر منع می‌کند.' },
  { term: 'CORS', termFa: 'اشتراک منابع بین‌مبدایی (Cross-Origin Resource Sharing)', defFa: 'مکانیزم مبتنی بر هدرهای HTTP که به سرور اجازه می‌دهد محدودیت‌های SOP را برای مبداهای مشخص کاهش دهد.' },
  { term: 'CSP', termFa: 'سیاست امنیت محتوا (Content Security Policy)', defFa: 'هدر امنیتی لایه دفاعی عمیق برای تعیین منابع مجاز لود اسکریپت‌ها، استایل‌ها و فریم‌ها جهت خنثی‌سازی XSS.' },
  { term: 'IDOR', termFa: 'ارجاع مستقیم و ناامن به اشیاء (Insecure Direct Object Reference)', defFa: 'آسیب‌پذیری عدم اعتبارسنجی سطح دسترسی کاربر به اشیاء از طریق شناسه‌های ارسالی در درخواست.' },
  { term: 'BOLA', termFa: 'شکست در مجوزدهی سطح شیء (Broken Object Level Authorization)', defFa: 'عنوان استاندارد IDOR در فهرست ۱۰ آسیب‌پذیری برتر امنیت API سازمان OWASP.' },
  { term: 'SSRF', termFa: 'جعل درخواست سمت سرور (Server-Side Request Forgery)', defFa: 'آسیب‌پذیری وادار ساختن سرور وب به ارسال درخواست‌های ناخواسته به شبکه داخلی یا متادیتای کلود.' },
  { term: 'XXE', termFa: 'تزریق موجودیت خارجی XML (XML External Entity)', defFa: 'سوءاستفاده از پارسرهای ناامن XML برای خواندن فایل‌های سرور یا برقراری اتصالات شبکه خارجی.' },
  { term: 'SSTI', termFa: 'تزریق قالب سمت سرور (Server-Side Template Injection)', defFa: 'تزریق کدهای مخرب در موتورهای رندر قالب (Jinja2, Twig, Freemarker) که منجر به RCE می‌شود.' },
  { term: 'HTTP Request Smuggling', termFa: 'قاچاق درخواست‌های HTTP', defFa: 'تداخل در مرزبندی بسته‌های HTTP بین پروکسی فرانت‌اند و سرور بک‌اند با تکیه بر ابهامات TE و CL.' },
  { term: 'Prototype Pollution', termFa: 'آلودگی پروتوتایپ در جاوااسکریپت', defFa: 'دستکاری آبجکت پایه Object.prototype که تمام اشیاء در حال اجرای محیط را تحت تاثیر قرار می‌دهد.' },
  { term: 'CVSS', termFa: 'سامانه مشترک نمره‌دهی آسیب‌پذیری (Common Vulnerability Scoring System)', defFa: 'استاندارد باز ارزیابی و امتیازدهی شدت آسیب‌پذیری‌های امنیتی (از 0.0 تا 10.0).' },
  { term: 'RCE', termFa: 'اجرای کد از راه دور (Remote Code Execution)', defFa: 'بحرانی‌ترین نوع نقص امنیتی که به مهاجم اجازه اجرای دستورات دلخواه در سیستم‌عامل قربانی را می‌دهد.' }
];
