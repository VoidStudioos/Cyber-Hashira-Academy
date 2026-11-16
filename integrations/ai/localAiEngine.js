/* ==========================================================================
   CYBER HASHIRA ACADEMY — Offline Cybersecurity AI Mentor Engine
   High-precision offline cybersecurity reasoning & 3-tier progressive hint engine
   ========================================================================== */

export class LocalAiMentorEngine {
  static knowledgeBase = [
    {
      keywords: ['sqli', 'sql', 'union', 'database', 'تزریق', 'دیتابیس', 'اس کیو ال'],
      conceptFa: 'تزریق SQL (SQL Injection) ناشی از الحاق مستقیم رشته‌های ورودی کاربر به کوئری پایگاه داده است.',
      techClueFa: 'ابتدا تعداد ستون‌ها را با `ORDER BY n` تعیین کنید و سپس با `UNION SELECT NULL,...` موقعیت ستون‌های رشته‌ای را بیابید.',
      remediationFa: 'تنها راهکار قطعی استفاده از Prepared Statements با پارامترهای مقید (Parameterized Queries) است.'
    },
    {
      keywords: ['xss', 'script', 'dom', 'alert', 'اسکریپت', 'کراس سایت'],
      conceptFa: 'آسیب‌پذیری XSS زمانی رخ می‌دهد که ورودی کنترل‌شده توسط کاربر بدون کدگذاری (Encoding) در ساختار HTML یا اجرای DOM قرار گیرد.',
      techClueFa: 'بررسی کنید ورودی در چه کانتکستی بازتاب می‌شود (بدنه، صفت تگ یا کدهای جاوااسکریپت). برای صفات، ابتدا کوتیشن را ببندید.',
      remediationFa: 'استفاده از Context-Aware Output Encoding، عدم استفاده از innerHTML و پیاده‌سازی Content-Security-Policy سخت‌گیرانه.'
    },
    {
      keywords: ['idor', 'bola', 'authorization', 'مجوز', 'کنترل دسترسی', 'مالکیت'],
      conceptFa: 'آسیب‌پذیری IDOR / BOLA ناشی از ارجاع مستقیم به شناسه اشیاء در پایگاه داده بدون اعتبارسنجی مالکیت کاربر درخواست‌دهنده است.',
      techClueFa: 'شناسه‌های عددی یا متوالی در آدرس API (نظیر /api/documents/101) را با دو حساب کاربری مجزا تست کنید.',
      remediationFa: 'بررسی صریح شرط مالکیت منبع در سطح کوئری دیتابیس (WHERE id=? AND owner=current_user).'
    },
    {
      keywords: ['ssrf', 'metadata', '169.254', 'متادیتا', 'جعل درخواست'],
      conceptFa: 'حمله SSRF سرور را وادار می‌کند تا به منابع شبکه داخلی یا سرویس متادیتای کلود درخواست بفرستد.',
      techClueFa: 'از آدرس 169.254.169.254 در AWS یا نگاشت‌های دسیمال نظیر 2130706433 برای دور زدن فیلترهای ضعیف استفاده نمایید.',
      remediationFa: 'مسدودسازی آدرس‌های Link-local در فایروال خروجی و الزام استفاده از IMDSv2 با توکن تایید.'
    },
    {
      keywords: ['jwt', 'token', 'algorithm', 'alg', 'none', 'توکن'],
      conceptFa: 'آسیب‌پذیری‌های JWT اغلب ناشی از پذیرش الگوریتم none یا سردرگمی الگوریتم (Algorithm Confusion) میان RS256 و HS256 است.',
      techClueFa: 'هدر توکن را دیکود کرده و فیلد "alg" را بررسی کنید. آیا سرور توکن بدون امضا را با الگوریتم none می‌پذیرد؟',
      remediationFa: 'غیرفعال‌سازی قطعی الگوریتم none و تنظیم لیست سفید صریح از الگوریتم‌های مجاز در کتابخانه تایید توکن.'
    }
  ];

  /**
   * Answer a student query using the cybersecurity knowledge base
   */
  static async askMentor(question) {
    const q = (question || '').toLowerCase();
    
    // Find matching topic
    const match = this.knowledgeBase.find(item => item.keywords.some(k => q.includes(k)));

    if (match) {
      return {
        concept: match.conceptFa,
        technicalAdvice: match.techClueFa,
        remediation: match.remediationFa,
        source: 'Local Cyber Security Knowledge Core'
      };
    }

    return {
      concept: 'پاسخ فنی تخصصی منتور:',
      technicalAdvice: 'برای بررسی عمیق این مبحث، توصیه می‌شود درسنامه مربوطه در بخش برنامه آموزشی (Curriculum) را مرور نموده و لاگ‌های ترافیک را در ریپیتر HTTP تحلیل کنید.',
      remediation: 'همواره اصل حداقل دسترسی و اعتبارسنجی ورودی در سمت سرور را رعایت نمایید.',
      source: 'Local Heuristic Mentor'
    };
  }

  /**
   * Code explanation assistant
   */
  static explainCode(codeSnippet) {
    const code = (codeSnippet || '').trim();
    if (code.includes('execute') && (code.includes('%') || code.includes('+') || code.includes('f"'))) {
      return {
        vulnerable: true,
        flaw: 'SQL Injection via String Concatenation',
        analysis: 'این کد از قالب‌بندی رشته یا عملگر جمع برای ساخت کوئری SQL استفاده می‌کند که شدیدا در برابر SQLi آسیب‌پذیر است.',
        fix: 'کوئری را با Prepared Statement و عملگر ? یا متغیرهای مقید بازنویسی نمایید.'
      };
    }

    if (code.includes('innerHTML') || code.includes('document.write')) {
      return {
        vulnerable: true,
        flaw: 'DOM-based XSS Risk',
        analysis: 'استفاده مستقیم از innerHTML با ورودی‌های کنترل‌نشده کاربر می‌تواند به اجرای اسکریپت مخرب در مرورگر منجر شود.',
        fix: 'از textContent استفاده نمایید یا خروجی را با DOMPurify پاکسازی کنید.'
      };
    }

    return {
      vulnerable: false,
      analysis: 'کد مورد بررسی فاقد الگوهای خطرساز شناخته‌شده اولیه در تحلیل ایستا است. آزمون‌های پویا و لاگ‌گیری را بررسی نمایید.'
    };
  }
}
