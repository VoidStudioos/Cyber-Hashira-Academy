/* ==========================================================================
   CYBER HASHIRA ACADEMY — Career Readiness & Technical Interview Dataset
   Tracks real qualification readiness for 5 core cybersecurity professions
   Adheres to Specification 17
   ========================================================================== */

export const CAREER_ROLES = [
  {
    id: 'role_web_sec_eng',
    titleFa: 'مهندس امنیت وب (Web Security Engineer)',
    titleEn: 'Web Security Engineer',
    descriptionFa: 'طراحی، ممیزی و پیاده‌سازی مکانیزم‌های دفاعی لایه وب، فایروال‌های WAF و سیاست‌های امنیتی مرورگر',
    requiredSkills: {
      networking: 60,
      http: 75,
      browser_same_origin: 80,
      owasp_methodology: 75,
      secure_coding: 70
    },
    averageSalary: '$115,000 - $160,000 / yr'
  },
  {
    id: 'role_appsec_eng',
    titleFa: 'مهندس امنیت کاربردی (Application Security Engineer)',
    titleEn: 'Application Security Engineer',
    descriptionFa: 'ادغام امنیت در چرخه توسعه چابک (DevSecOps)، بازبینی سورس‌کد و آموزش برنامه‌نویسی امن به تیم‌ها',
    requiredSkills: {
      source_code_review: 75,
      secure_coding: 80,
      authentication: 80,
      authorization: 85,
      api_sec: 75
    },
    averageSalary: '$125,000 - $175,000 / yr'
  },
  {
    id: 'role_web_pentester',
    titleFa: 'ارزیاب و تستر نفوذ وب (Web Penetration Tester)',
    titleEn: 'Web Penetration Tester',
    descriptionFa: 'اجرای تست‌های نفوذ سیاه، خاکستری و سفید، زنجیره‌سازی آسیب‌پذیری‌ها و نگارش گزارش‌های فنی PTES',
    requiredSkills: {
      burp_suite: 85,
      manual_testing: 85,
      vulnerability_research: 75,
      technical_reporting: 80,
      database_sec: 70
    },
    averageSalary: '$110,000 - $155,000 / yr'
  },
  {
    id: 'role_api_sec_tester',
    titleFa: 'متخصص تست امنیت API (API Security Tester)',
    titleEn: 'API Security Engineer',
    descriptionFa: 'ممیزی معماری‌های میکروسرویس، ارزیابی REST، GraphQL، توکن‌های JWT و کشف آسیب‌پذیری‌های BOLA',
    requiredSkills: {
      api_sec: 85,
      authorization: 85,
      authentication: 80,
      jwt: 80,
      manual_testing: 75
    },
    averageSalary: '$120,000 - $165,000 / yr'
  },
  {
    id: 'role_bug_bounty_pro',
    titleFa: 'پژوهشگر حرفه‌ای باگ بانتی (Professional Bug Hunter)',
    titleEn: 'Professional Bug Bounty Hunter',
    descriptionFa: 'شناسایی و گزارش آسیب‌پذیری‌های روز-صفر، تسلط بر متدولوژی‌های Recon و کشف آسیب‌پذیری‌های با ایمپکت بحرانی',
    requiredSkills: {
      reconnaissance: 85,
      bug_bounty_methodology: 85,
      vulnerability_research: 80,
      technical_reporting: 80,
      manual_testing: 85
    },
    averageSalary: 'Performance / Bounty Based'
  }
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 'int_q1',
    roleId: 'role_appsec_eng',
    questionFa: 'چگونه بین دو آسیب‌پذیری IDOR و Missing Functional Level Access Control (BFLA) در یک جلسه مصاحبه تفکیک قائل می‌شوید؟',
    questionEn: 'How do you distinguish between IDOR (BOLA) and Broken Function Level Authorization (BFLA)?',
    expectedPointsFa: [
      'در IDOR/BOLA، کاربر به متدی دسترسی دارد اما شناسه شیء (Resource ID) متعلق به فرد دیگری را دستکاری می‌کند (کنترل دسترسی افقی).',
      'در BFLA، کاربر به طور کامل به یک تابع یا اندپوینت مدیریتی که فراتر از نقش سازمانی اوست دسترسی پیدا می‌کند (کنترل دسترسی عمودی).'
    ],
    rubricMax: 10
  },
  {
    id: 'int_q2',
    roleId: 'role_web_sec_eng',
    questionFa: 'اگر یک تیم توسعه ادعا کند استفاده از هدر SameSite=Lax خطرات CSRF را به کلی از بین می‌برد، چه نکاتی را گوشزد می‌کنید؟',
    questionEn: 'If a dev team claims SameSite=Lax completely eliminates CSRF, what caveats do you point out?',
    expectedPointsFa: [
      'هدر Lax مانع درخواست‌های متد GET در ناوبری سطح بالا (Top-level navigation) نمی‌شود؛ بنابراین اگر اکشن حساسی با متد GET پیاده‌سازی شده باشد، همچنان آسیب‌پذیر است.',
      'مرورگرهای قدیمی‌تر ممکن است از SameSite پشتیبانی نکنند.',
      'اگر یک آسیب‌پذیری XSS در همان دامنه وجود داشته باشد، SameSite هیچ محافظتی ارائه نمی‌دهد.'
    ],
    rubricMax: 10
  },
  {
    id: 'int_q3',
    roleId: 'role_web_pentester',
    questionFa: 'مراحل سیستماتیک شما برای آزمودن یک پارامتر مشکوک به SSRF چیست تا مانع از ایجاد تداخل در شبکه هدف شوید؟',
    questionEn: 'What is your systematic methodology to test for SSRF safely without disrupting internal target infrastructure?',
    expectedPointsFa: [
      'استفاده از شنودگرهای امن اختصاصی نظیر Burp Collaborator یا سرور تحت کنترل شخصی با لاگ‌گیری DNS و HTTP (Out-of-Band OAST).',
      'عدم اقدام به اسکن پورت‌های داخلی تا زمان تایید قطعی تعامل بیرونی.',
      'تست مقادیر لوکال هاست (127.0.0.1) و متادیتای کلود با رعایت احتیاط و مستندسازی شواهد بازگشتی.'
    ],
    rubricMax: 10
  }
];
