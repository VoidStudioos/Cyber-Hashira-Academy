/* ==========================================================================
   CYBER HASHIRA ACADEMY — Rank 6: Elite Lessons
   Exploit Chaining Methodology, Large-Scale Audits & Professional Capstone
   ========================================================================== */

export const ELITE_LESSONS = [
  {
    id: 'lesson_exploit_chaining_method',
    rank: 6,
    moduleId: 'mod_exploit_chains_capstone',
    titleFa: 'متدولوژی زنجیره‌سازی آسیب‌پذیری‌ها: از باگ‌های جزئی تا تسخیر کامل حساب کاربری',
    titleEn: 'Exploit Chaining Methodology: Combining Low-Impact Flaws into Full Account Takeover',
    estimatedMinutes: 70,
    prerequisites: ['lesson_http_request_smuggling', 'lesson_jwt_algorithm_confusion'],
    objectivesFa: [
      'اصول تفکر سناریومحور در تبدیل آسیب‌پذیری‌های Informational و Low به Critical',
      'الگوی زنجیره‌ای: Open Redirect + CSRF در OAuth + سرقت توکن و Account Takeover',
      'الگوی زنجیره‌ای: Self-XSS + CSRF Profile + CORS Misconfiguration',
      'نگارش گزارش نهایی مبتنی بر استانداردهای بین‌المللی PTES و CVSS v3.1'
    ],
    objectivesEn: [
      'Master the mindset of exploit chaining: elevating informational findings to critical impacts',
      'Chain pattern A: Open Redirect + OAuth Flaw + State Manipulation = Pre-auth Account Takeover',
      'Chain pattern B: Self-XSS + CSRF Injection + CORS Misconfiguration = Session Hijacking',
      'Document complex exploit chains for executive stakeholders according to PTES standards'
    ],
    terminology: [
      { term: 'Exploit Chain', defFa: 'توالی هدفمند از چند آسیب‌پذیری مجزا که هر یک بستر اجرای مرحله بعدی را فراهم می‌سازد' },
      { term: 'Pre-Account Takeover', defFa: 'تسخیر حساب کاربری هدف پیش از آنکه کاربر حتی متوجه نفوذ یا تغییر شود' }
    ],
    contentFa: `
### ۱. فلسفه زنجیره‌سازی آسیب‌پذیری‌ها (Exploit Chaining)
در دنیای واقعی امنیت کاربردی، کمتر پیش می‌آید که یک سازمان بزرگ یک باگ RCE ساده بدون نیاز به احراز هویت در سامانه خود داشته باشد. پژوهشگران و ارزیابان امنیتی تراز اول، ارزش خود را با **زنجیره‌سازی (Chaining)** نشان می‌دهند:
یافتن ۳ یا ۴ باگ با شدت کم یا متوسط، و ترکیب آنها در یک فلو منطقی به گونه‌ای که نتیجه نهایی، مصالحه کامل یک سرویس یا تسخیر حساب کاربری مدیر ارشد باشد.

### ۲. بررسی موردی یک زنجیره کلاسیک در فلو OAuth
- **حلقه ۱: آسیب‌پذیری تغییر مسیر باز (Open Redirect):**
  وجود پارامتر ریدایرکت آزاد در \`https://target.com/logout?next=https://attacker.com\`
- **حلقه ۲: عدم اعتبارسنجی پارامتر State در فلو OAuth:**
  کاربر بدون پارامتر ضد جعل \`state\` به صفحه احراز هویت گوگل فرستاده می‌شود.
- **حلقه ۳: استخراج Authorization Code:**
  پژوهشگر با تزریق آدرس تغییر مسیر در فلو ورود، \`code\` اهداشده توسط سرویس OAuth را به سرور تحت کنترل خود منحرف ساخته و توکن کاربر را تسلیم می‌گیرد!
    `,
    diagram: `
[Vulnerability 1: Open Redirect]
           +
[Vulnerability 2: Weak OAuth Redirect URI validation]
           +
[Vulnerability 3: Lack of CSP / Referrer Policy]
           ||
           vv
[CRITICAL RESULT: Full One-Click Account Takeover without password!]
    `,
    codeSnippet: `
// نمونه سناریوی زنجیره اکسپلویت آماده‌سازی شده برای ارائه به تیم امنیتی
const EXPLOIT_CHAIN_PROOF = {
  step1: "Redirect victim through open redirect: /oauth/callback?url=https://attacker.site",
  step2: "Leak authorization code via Referer header or Location redirect",
  step3: "Exchange code for Bearer access token on backend",
  step4: "Access victim inbox and change primary credential"
};
console.log("Chain assembled with CVSS 9.3 (Critical)");
    `,
    securityScenario: `
**پروژه برنده در مسابقات باگ بانتی جهانی:** محققی توانست با ترکیب یک باگ کم‌اهمیت Path Traversal در یک آیکون سرویس‌دهنده و یک باگ فرمت‌دهی لاگ (Log Injection)، یک حمله XSS سمت سرور در داشبورد مدیر سیستم ایجاد کند و در نهایت با تسخیر کوکی ادمین، کل سرورهای ابری شرکت را تصاحب نماید ($25,000 Bounty).
    `,
    commonMistakes: [
      'گزارش جداگانه هر باگ با عنوان Low که منجر به بسته شدن آن بدون درک اثر کلی می‌شود.',
      'اجرای تست‌های مخرب غیرمجاز در محیط‌های زنده تجاری به جای استفاده از حساب‌های آزمایشی متعلق به خود پژوهشگر.'
    ],
    defensiveRecommendations: [
      'اجرای بازبینی‌های امنیتی کل‌نگر (Holistic Security Reviews) و مدل‌سازی تهدیدات (Threat Modeling).',
      'بستن تمامی باگ‌های سطح پایین نظیر Open Redirect که اغلب به عنوان پله اول زنجیره‌ها عمل می‌کنند.'
    ],
    knowledgeCheck: [
      {
        question: 'چرا گزارش زنجیره‌سازی آسیب‌پذیری‌ها (Exploit Chains) ارزش فنی و پاداش به مراتب بالاتری نسبت به گزارش باگ‌های منفرد دارد؟',
        options: [
          'چون گزارش طولانی‌تری نوشته می‌شود',
          'چون میزان خسارت واقعی کسب‌وکار (Real Business Impact) را به طور ملموس اثبات می‌کند',
          'چون از کدهای پایتون بیشتری استفاده شده است',
          'چون نیاز به ممیزی سورس‌کد ندارد'
        ],
        correctIndex: 1,
        explanation: 'زنجیره‌سازی اثبات می‌کند که باگ‌های به ظاهر کم‌اهمیت چگونه در کنار یکدیگر می‌توانند منجر به نقض امنیتی فاجعه‌بار برای کسب‌وکار شوند.'
      }
    ],
    practicalExercises: [
      'طراحی سناریوی زنجیره‌سازی در شبیه‌ساز باگ بانتی سامانه و ارسال به گزارش‌ساز رسمی.'
    ],
    references: [
      { title: 'OWASP Threat Modeling', url: 'https://owasp.org/www-community/Threat_Modeling' }
    ],
    completionCriteria: 'تدوین یک سناریوی جامع زنجیره‌ای و پاسخ به سوالات ارزیابی.'
  }
];
