/* ==========================================================================
   CYBER HASHIRA ACADEMY — Bug Bounty Professional Track Dataset
   20 Structured Methodology Modules & Simulated Target Program
   Adheres to Specification 14
   ========================================================================== */

export const BUG_BOUNTY_MODULES = [
  { id: 1, titleFa: '۱. درک اکوسیستم برنامه‌های باگ بانتی', titleEn: '1. Understanding Bug Bounty Programs', descFa: 'تفاوت‌های برنامه‌های عمومی (Public)، خصوصی (Private) و VDP و پلتفرم‌های HackerOne, Bugcrowd, Intigriti' },
  { id: 2, titleFa: '۲. انتخاب هوشمندانه برنامه هدف', titleEn: '2. Smart Program Selection Strategy', descFa: 'تحلیل عمر برنامه، نرخ پاسخ‌دهی (Response Rate)، زمان پرداخت و حجم دارایی‌ها' },
  { id: 3, titleFa: '۳. تفسیر محدوده مجاز (Scope Interpretation)', titleEn: '3. Scope Interpretation & Rules of Engagement', descFa: 'تمایز دقیق In-Scope در برابر Out-of-Scope و سیاست‌های ایمن (Safe Harbor)' },
  { id: 4, titleFa: '۴. قوانین و محدودیت‌های تست', titleEn: '4. Testing Restrictions & Rate Limits', descFa: 'ممنوعیت‌های انکار سرویس (DoS)، حملات فیزیکی، مهندسی اجتماعی و اسپم' },
  { id: 5, titleFa: '۵. شناسایی غیرفعال (Passive Reconnaissance)', titleEn: '5. Passive Reconnaissance & OSINT', descFa: 'استخراج داده از Certificate Transparency، موتورهای جستجوی Shodan و Censys' },
  { id: 6, titleFa: '۶. شناسایی فعال مجاز (Authorized Active Recon)', titleEn: '6. Authorized Active Reconnaissance', descFa: 'تفکیک DNS، پایش پورت‌ها و کشف سرویس‌ها با رعایت سقف نرخ درخواست' },
  { id: 7, titleFa: '۷. کشف و نگاشت دارایی‌ها (Asset Discovery)', titleEn: '7. Asset Discovery & ASN Enumeration', descFa: 'پایش رنج‌های IP سازمانی (BGP/ASN) و شناسایی زیرساخت‌های فراموش‌شده' },
  { id: 8, titleFa: '۸. تحلیل عمیق زیردامنه‌ها', titleEn: '8. Subdomain Enumeration & Takeover Analysis', descFa: 'تکنیک‌های DNS Brute-force، بررسی رکوردهای CNAME معلق و Dangling DNS' },
  { id: 9, titleFa: '۹. انگشت‌نگاری فناوری‌ها (Tech Fingerprinting)', titleEn: '9. Technology Fingerprinting & WAF Detection', descFa: 'تحلیل هدرهای سرور، فریم‌ورک‌های وب و سیستم‌های WAF با wafw00f و httpx' },
  { id: 10, titleFa: '۱۰. کشف اندپوینت‌ها و مسیرها', titleEn: '10. Endpoint & Content Discovery', descFa: 'خزش هوشمند صفحات، فازینگ هدفمند دایرکتوری‌ها با ffuf و دیکشنری‌های معتبر' },
  { id: 11, titleFa: '۱۱. تحلیل فایل‌های جاوااسکریپت', titleEn: '11. JavaScript Analysis & Secret Hunting', descFa: 'آنپک کردن باندهای Webpack، استخراج مسیرهای API و کلیدهای محرمانه نشت‌یافته' },
  { id: 12, titleFa: '۱۲. شناسایی و کاتالوگ APIها', titleEn: '12. API Discovery & Documentation Parsing', descFa: 'کشف مستندات Swagger / OpenAPI، فایل‌های GraphQL Schema و نسخه‌های قدیمی API' },
  { id: 13, titleFa: '۱۳. ارزیابی مکانیزم‌های احراز هویت', titleEn: '13. Authentication & SSO Testing', descFa: 'بررسی ضعف‌های بازیابی رمز عبور، قفل شدن حساب، MFA Bypass و فلوهای OAuth' },
  { id: 14, titleFa: '۱۴. ارزیابی کنترل دسترسی و مجوزها', titleEn: '14. Authorization & Permission Matrix Testing', descFa: 'تست سازمان‌یافته IDOR / BOLA، ارتقاء سطح دسترسی عمودی و افقی' },
  { id: 15, titleFa: '۱۵. تست دستی آسیب‌پذیری‌های وب', titleEn: '15. Manual Vulnerability Testing', descFa: 'آزمودن متغیرها برای SQLi، XSS، SSRF، SSTI و آسیب‌پذیری‌های منطق کسب‌وکار' },
  { id: 16, titleFa: '۱۶. اثبات و اعتبارسنجی ایمپکت (Impact Validation)', titleEn: '16. Impact Validation & Demonstration', descFa: 'تبدیل شواهد فنی به سناریوهای ملموس خطر تجاری بدون ایجاد اختلال عملیاتی' },
  { id: 17, titleFa: '۱۷. حذف مثبت‌های کاذب (False-Positive Elimination)', titleEn: '17. False-Positive Elimination', descFa: 'تفکیک پاسخ‌های خطای پیش‌فرض از نفوذ واقعی پیش از ارسال گزارش' },
  { id: 18, titleFa: '۱۸. نگارش گزارش استاندارد و حرفه‌ای', titleEn: '18. Professional Vulnerability Reporting', descFa: 'تدوین عنوان جذاب، خلاصه اجرایی، مراحل بازتولید گام‌به‌گام و راهکار پچ' },
  { id: 19, titleFa: '۱۹. اجتناب از گزارش‌های تکراری (Duplicate Avoidance)', titleEn: '19. Duplicate Avoidance & Novel Vectors', descFa: 'یافتن مسیرهای پیچیده، آسیب‌پذیری‌های زنجیره‌ای و دارایی‌های تازه منتشرشده' },
  { id: 20, titleFa: '۲۰. افشای مسئولانه و آداب تریاژ (Responsible Disclosure)', titleEn: '20. Responsible Disclosure & Triage Etiquette', descFa: 'تعامل حرفه‌ای با تیم‌های تریاژ، پاسخ به سوالات و رعایت مهلت انتشار ۹۰ روزه' }
];

// Simulated Bug Bounty Target Program for hands-on practice
export const SIMULATED_BOUNTY_PROGRAM = {
  programName: 'Apex Cloud Logistics Bug Bounty Program',
  policyUrl: 'https://hackerone.com/apex-logistics-demo',
  rewardRange: '$250 — $10,000 USD',
  safeHarbor: 'Gold Standard (Full Protection for authorized testing)',
  scope: [
    { target: '*.apex-logistics.test', type: 'Wildcard Domain', inScope: true, eligibleForBounty: true },
    { target: 'api.apex-logistics.test/v1', type: 'REST API', inScope: true, eligibleForBounty: true },
    { target: 'mobile.apex-logistics.test', type: 'Android / iOS Backend', inScope: true, eligibleForBounty: true },
    { target: 'status.apex-logistics.test', type: 'Third-party SaaS', inScope: false, eligibleForBounty: false },
    { target: 'careers.apex-logistics.test', type: 'External Job Portal', inScope: false, eligibleForBounty: false }
  ],
  outOfScopeRulesFa: [
    'هرگونه حمله منع سرویس (DoS / DDoS) یا تست استرس شبکه اکیدا ممنوع است.',
    'مهندسی اجتماعی، فیشینگ علیه پرسنل شرکت یا مراجعین فیزیکی مجاز نیست.',
    'استفاده از اسکنرهای خودکار با نرخ بالای درخواست (> 5 req/sec) ممنوع است.',
    'دسترسی یا افشای داده‌های کاربران واقعی باید فورا متوقف و گزارش شود.'
  ]
};
