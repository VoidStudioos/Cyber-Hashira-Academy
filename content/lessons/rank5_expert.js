/* ==========================================================================
   CYBER HASHIRA ACADEMY — Rank 5: Expert Lessons
   HTTP Request Smuggling, Web Cache Poisoning, Prototype Pollution & Source Audits
   ========================================================================== */

export const EXPERT_LESSONS = [
  {
    id: 'lesson_http_request_smuggling',
    rank: 5,
    moduleId: 'mod_protocol_desync',
    titleFa: 'قاچاق درخواست‌های HTTP (Request Smuggling): عدم انطباق CL.TE و TE.CL',
    titleEn: 'HTTP Request Smuggling: CL.TE & TE.CL Desynchronization Attacks',
    estimatedMinutes: 65,
    prerequisites: ['lesson_http_internals'],
    objectivesFa: [
      'درک علل ریشه‌ای عدم همگام‌سازی (Desync) میان لایه سرور معکوس (Front-end) و سرور بک‌اند',
      'تحلیل تفاوت پردازش هدرهای Content-Length و Transfer-Encoding: chunked',
      'بررسی سناریوهای CL.TE و TE.CL و تزریق پیشوند درخواست به صف نشست کاربران دیگر',
      'آشنایی با راهکارهای دفاعی شامل ارتقاء به HTTP/2 انتها-به-انتها و نرمال‌سازی هدرها'
    ],
    objectivesEn: [
      'Master the fundamental desynchronization mechanisms between front-end and back-end HTTP parsers',
      'Dissect header ambiguities between Content-Length (CL) and Transfer-Encoding: chunked (TE)',
      'Analyze and exploit CL.TE and TE.CL pipelines to poison subsequent users requests',
      'Implement defensive architectures: End-to-end HTTP/2 and strict RFC compliance parsing'
    ],
    terminology: [
      { term: 'Chunked Transfer Encoding', defFa: 'قابلیتی در HTTP/1.1 برای ارسال بدنه پیام در قالب قطعاتی با ذکر اندازه هگزادسیمال هر قطعه' },
      { term: 'Request Desync', defFa: 'عدم تطابق مرزهای شروع و پایان پیام بین پروکسی جلو و سرور اصلی در یک اتصال TCP مشترک' }
    ],
    contentFa: `
### ۱. ریشه آسیب‌پذیری HTTP Request Smuggling
در معماری‌های مدرن وب، درخواست‌های کاربران از یک پروکسی فرانت‌اند (نظیر Cloudflare، NGINX یا HAProxy) عبور کرده و روی یک اتصال TCP پایدار با قابلیت استفاده مجدد (Keep-Alive Connection Reuse) به سرور بک‌اند ارسال می‌شوند.
مشکل زمانی شکل می‌گیرد که مشخصات استاندارد دو هدر مختلف را برای تعیین اندازه بدنه پیام مجاز می‌داند:
- \`Content-Length\` (طول بایت‌ها به صورت عدد دهدهی)
- \`Transfer-Encoding: chunked\` (ارسال قطعه‌ای تا رسیدن به اندازه 0)

اگر فرانت‌اند و بک‌اند در اولویت‌بندی این دو هدر اختلاف نظر داشته باشند، مرز پیام‌ها مخدوش شده و بخشی از داده‌های درخواست اول، به عنوان سرآغاز درخواست بعدی کاربران دیگر در صف تفسیر می‌شود!
    `,
    diagram: `
Frontend treats Content-Length: 13
[POST / HTTP/1.1 \\r\\n CL: 13 \\r\\n TE: chunked \\r\\n\\r\\n 0 \\r\\n\\r\\n GPOST /bad]
   |
   | (Frontend passes entire packet as single request)
   v
Backend treats Transfer-Encoding: chunked (stops reading at 0\\r\\n\\r\\n)
[POST / HTTP/1.1 ...] -> Handled as Request 1
[GPOST /bad ...]      -> Leftover in TCP buffer, prepended to next user's request!
    `,
    codeSnippet: `
# نمونه درخواست CL.TE Smuggling
POST / HTTP/1.1
Host: vulnerable-target.com
Content-Length: 6
Transfer-Encoding: chunked

0

G
# سرور بک‌اند پس از صفر متوقف می‌شود. حرف "G" در بافر سوکت می‌ماند.
# درخواست کاربر بعدی:
# GET /home HTTP/1.1 -> تبدیل می‌شود به: GGET /home HTTP/1.1 (خطای 405 یا دستکاری رفتار)
    `,
    securityScenario: `
**آسیب‌پذیری بحرانی ثبت‌شده در باگ بانتی PayPal:** جیمز کتل (مبدع روش‌های نوین Smuggling) توانست با ارسال درخواست‌های مبهم TE.CL، درخواست‌های سایر کاربران لاگین‌شده را منحرف ساخته و توکن‌های احراز هویت سشن آنها را در هدر یک درخواست POST به سرور خود هدایت کند (Critical Bounty: $20,000+).
    `,
    commonMistakes: [
      'تصور اینکه استفاده از HTTPS مانع از این حمله می‌شود؛ در حالی که حمله در لایه ۷ پروتکل HTTP پس از بازگشایی لایه TLS رخ می‌دهد.',
      'تلاش برای مسدودسازی حمله با فیلترهای regex سطحی به جای اصلاح پایه‌ای پارسر HTTP.'
    ],
    defensiveRecommendations: [
      'استفاده از پروتکل HTTP/2 برای کل مسیر ترافیک، از جمله ارتباط میان Front-end و Back-end.',
      'غیرفعال کردن بازاستفاده از اتصالات سوکت TCP (Connection Reuse) به سمت سرور بک‌اند در صورت امکان.',
      'پیکربندی سرور به گونه‌ای که هر درخواستی با داشتن هر دو هدر Content-Length و Transfer-Encoding فورا با خطای 400 رد شود.'
    ],
    knowledgeCheck: [
      {
        question: 'در سناریوی CL.TE Smuggling، کدام سرور از هدر Content-Length تبعیت می‌کند؟',
        options: [
          'سرور بک‌اند (Back-end)',
          'سرور فرانت‌اند (Front-end)',
          'مرورگر کاربر نهایی',
          'هیچ‌کدام'
        ],
        correctIndex: 1,
        explanation: 'در سناریوی CL.TE، سرور فرانت‌اند طول پیام را با هدر Content-Length اندازه می‌گیرد و سرور بک‌اند با Transfer-Encoding قطعات را می‌خواند.'
      }
    ],
    practicalExercises: [
      'تحلیل هدرهای درخواست در ابزار Burp Suite با افزونه HTTP Request Smuggler در محیط‌های مجاز آزمایشگاهی.'
    ],
    references: [
      { title: 'PortSwigger Research - HTTP Desync Attacks', url: 'https://portswigger.net/research/http-desync-attacks-request-smuggling-reborn' }
    ],
    completionCriteria: 'تسلط عمیق بر مکانیسم تداخل هدرها و تمهیدات دفاعی HTTP/2.'
  },
  {
    id: 'lesson_prototype_pollution',
    rank: 5,
    moduleId: 'mod_source_code_audit',
    titleFa: 'آلودگی پروتوتایپ در جاوااسکریپت (Prototype Pollution): از کلاینت تا RCE سمت سرور',
    titleEn: 'JavaScript Prototype Pollution: Client-Side Gadgets to Server-Side RCE',
    estimatedMinutes: 60,
    prerequisites: ['lesson_javascript_execution'],
    objectivesFa: [
      'تحلیل وراثت پروتوتایپی جاوااسکریپت و خصوصیت `__proto__` در شیء `Object.prototype`',
      'شناسایی توابع ناامن ادغام بازگشتی (Recursive Merge, Clone, Deep Extend)',
      'زنجیره‌سازی با گجت‌های اجرایی در Node.js (مانند child_process) برای دستیابی به RCE',
      'تثبیت و دفاع با `Object.freeze`، `Map` و آبجکت‌های فاقد پروتوتایپ (`Object.create(null)`)'
    ],
    objectivesEn: [
      'Understand prototypal inheritance and mutation of Object.prototype via __proto__ and constructor',
      'Audit vulnerable object merge, clone and property path utilities (e.g. lodash, merge-deep)',
      'Construct exploit gadgets in Node.js runtime environments leading to remote code execution',
      'Defend with Object.freeze(Object.prototype), native Map primitives, and Object.create(null)'
    ],
    terminology: [
      { term: 'Prototype Chain', defFa: 'زنجیره وراثت خصوصیات در زبان جاوااسکریپت که تا آبجکت ریشه (Object.prototype) ادامه دارد' },
      { term: 'Exploit Gadget', defFa: 'قطعه کدی موجود در برنامه که در صورت کنترل یک ویژگی شیء، رفتار خطرناکی نظیر فراخوانی دستور سیستمی انجام می‌دهد' }
    ],
    contentFa: `
### ۱. مفهوم وراثت پروتوتایپ در جاوااسکریپت
تمامی اشیاء در زبان جاوااسکریپت به طور پیش‌فرض خصوصیات و متدهای خود را از یک پروتوتایپ پایه به ارث می‌برند. دسترسی به این پروتوتایپ معمولا از طریق کلید ویژه \`__proto__\` امکان‌پذیر است:
\`\`\`javascript
const user = {};
console.log(user.__proto__ === Object.prototype); // true
\`\`\`
اگر یک تابع در برنامه ویژگی‌های یک شیء را بدون فیلتر کردن کلیدهای خاص کپی یا ادغام کند، مهاجم می‌تواند با ارسال کلید \`__proto__\` یا \`constructor.prototype\`، به طور مستقیم به \`Object.prototype\` دسترسی پیدا کرده و ویژگی جدیدی به تمام اشیاء کل برنامه در حافظه تزریق نماید!
    `,
    diagram: `
Attacker Input JSON:
{"__proto__": {"isAdmin": true}}
     |
     v
Vulnerable merge({}, input)
     |
     v
[Object.prototype.isAdmin is set to true!]
     |
     v
Normal user object: const regularUser = {};
regularUser.isAdmin === true !! (Privilege Escalation across entire runtime)
    `,
    codeSnippet: `
// تابع ناامن ادغام بازگشتی (Recursive Merge Vulnerability)
function badMerge(target, source) {
  for (let key in source) {
    if (typeof source[key] === 'object' && source[key] !== null) {
      if (!target[key]) target[key] = {};
      badMerge(target[key], source[key]); // ناامن: کلید __proto__ فیلتر نشده است!
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// راهکار دفاعی و امن:
function safeMerge(target, source) {
  for (let key of Object.keys(source)) {
    // مسدودسازی قطعی کلیدهای خطرناک پروتوتایپ
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue;
    }
    if (typeof source[key] === 'object' && source[key] !== null) {
      if (!target[key]) target[key] = {};
      safeMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
    `,
    securityScenario: `
**آسیب‌پذیری کشف‌شده در کتابخانه Lodash (CVE-2019-10744):** توابع merge و defaultsDeep اجازه آلودگی پروتوتایپ را می‌دادند. در سامانه‌های متکی به Node.js، محققان امنیتی توانستند با تعریف خصوصیات زیست‌محیطی نظیر \`NODE_OPTIONS\` در \`Object.prototype\`، هنگام فراخوانی \`child_process.fork\` کد مخرب خود را در سیستم‌عامل اجرا نمایند (Remote Code Execution / Severity: Critical).
    `,
    commonMistakes: [
      'تصور اینکه فریز کردن یک آبجکت معمولی مانع از آلودگی سایر اشیاء می‌شود؛ تنها فریز کردن \`Object.prototype\` کل برنامه را محافظت می‌کند.',
      'استفاده از اشیاء ساده (Object) به عنوان نگاشت کلید-مقدار (Dictionary) برای ورودی‌های نامعتبر به جای استفاده از ساختار استاندارد \`Map\`.'
    ],
    defensiveRecommendations: [
      'اجرای \`Object.freeze(Object.prototype)\` در ابتدای لود شدن برنامه در محیط‌های Node.js.',
      'ایجاد اشیاء بدون پروتوتایپ برای داده‌های کاربر با دستور \`Object.create(null)\`.',
      'استفاده از \`Map\` برای ذخیره داده‌های ورودی داینامیک.'
    ],
    knowledgeCheck: [
      {
        question: 'کدام دستور جاوااسکریپت آبجکتی کاملا فاقد پروتوتایپ پایه تولید می‌کند که در برابر Prototype Pollution مصون است؟',
        options: [
          'Object.create(null)',
          'new Object()',
          '{}',
          'Object.assign({})'
        ],
        correctIndex: 0,
        explanation: 'دستور Object.create(null) شیئی بدون زنجیره وراثت (__proto__ = undefined) تولید می‌کند.'
      }
    ],
    practicalExercises: [
      'ممیزی یک ماژول ساده در بخش Source Code Review سامانه و شناسایی گجت آلودگی پروتوتایپ.'
    ],
    references: [
      { title: 'PortSwigger Web Security Academy - Prototype Pollution', url: 'https://portswigger.net/web-security/prototype-pollution' }
    ],
    completionCriteria: 'درک مفهوم وراثت پروتوتایپ و دفاع در سطح زبان.'
  }
];
