/* ==========================================================================
   CYBER HASHIRA ACADEMY — Mandatory Assignments Catalog
   Strict, evidence-based practical assignments adhering to Specification 7
   ========================================================================== */

export const ASSIGNMENTS_DATA = [
  {
    id: 'asgn_net_analysis_pcap',
    rank: 1,
    moduleId: 'mod_net_foundations',
    titleFa: 'تحلیل امنیتی پکت‌های شبکه و استخراج پرچم‌های TCP',
    titleEn: 'Network Packet Analysis & TCP Handshake Verification',
    difficulty: 'Novice',
    estimatedMinutes: 60,
    prerequisites: ['lesson_tcp_ip_model'],
    instructionsFa: `
یک فایل پکت پی‌کپ فرضی یا ترافیک اتصال مرورگر خود به سرور HTTP را مانیتور کنید.
۱. شماره ترتیب اولیه (ISN) ارسال شده توسط کلاینت را استخراج کنید.
۲. نحوه محاسبه مقدار Acknowledgment Number در بسته پاسخ سرور را اثبات فرمایید.
۳. در یک بند توضیح دهید چگونه یک اسکنر پورت می‌تواند بدون برقراری کامل اتصال (SYN Stealth Scan)، وضعیت باز یا بسته بودن پورت را کشف کند.
    `,
    instructionsEn: `
Analyze a network packet capture or local traffic stream:
1. Extract the Initial Sequence Number (ISN) sent by client.
2. Demonstrate how the server computes the Acknowledgment Number in response.
3. Detail how a TCP SYN Stealth scan (half-open) determines port status without completing the 3-way handshake.
    `,
    requiredTools: ['Wireshark', 'tcpdump', 'curl'],
    expectedDeliverablesFa: 'یک گزارش مختصر به همراه کدهای هگزادسیمال پرچم‌های TCP و فرمول محاسبه ACK',
    expectedDeliverablesEn: 'A structured technical markdown report with TCP flag hex values and mathematical verification.',
    submissionFormat: 'markdown',
    passingScore: 70,
    rubric: [
      { criterionFa: 'تشریح دقیق مکانیزم ISN و ACK', points: 40 },
      { criterionFa: 'تحلیل پرچم‌های SYN-ACK و RST در اسکن پورت', points: 30 },
      { criterionFa: 'دقت فنی و عدم ادعای بدون مدرک', points: 30 }
    ],
    defaultCodeTemplate: `# گزارش تحلیل پکت TCP و دست‌تکانی سه‌مرحله‌ای
نام دانشجو: 
تاریخ: 

### ۱. استخراج مقادیر ISN و ACK:
- Client Seq (X): 
- Server Ack (X + 1): 

### ۲. تحلیل اسکن SYN Stealth (Half-Open):
[پاسخ خود را در این قسمت درج نمایید...]
`
  },
  {
    id: 'asgn_cors_audit_report',
    rank: 2,
    moduleId: 'mod_web_architecture',
    titleFa: 'ممیزی امنیتی پیکربندی هدرهای CORS و نگارش اکسپلویت PoC',
    titleEn: 'CORS Security Audit & Functional PoC Development',
    difficulty: 'Intermediate',
    estimatedMinutes: 75,
    prerequisites: ['lesson_browser_same_origin'],
    instructionsFa: `
یک اندپوینت با پیکربندی ناامن CORS فرض کنید که هدر Origin ورودی را بدون فیلتر منعکس کرده و هدر \`Access-Control-Allow-Credentials: true\` را بازمی‌گرداند.
۱. یک کد جاوااسکریپت کامل با استفاده از fetch یا XMLHttpRequest بنویسید که داده‌های حساب کاربر لاگین‌شده را بخواند.
۲. روش انتقال این داده‌های مسروقه به سرور مهاجم (Exfiltration) را در کد پیاده‌سازی کنید.
۳. نحوه اصلاح پیکربندی سرور با تعریف لیست سفید معتبر در کدهای NGINX یا Node.js را ارائه نمایید.
    `,
    instructionsEn: `
Given an insecure CORS endpoint reflecting arbitrary Origin headers with Access-Control-Allow-Credentials: true:
1. Develop a working JavaScript PoC using fetch or XHR to read authenticated user state.
2. Include data exfiltration logic to a listener endpoint.
3. Provide the corrected server-side configuration using strict origin whitelisting in NGINX or Node.js.
    `,
    requiredTools: ['Browser DevTools', 'VS Code / Text Editor'],
    expectedDeliverablesFa: 'اسکریپت PoC اجرایی و کد پیکربندی امن سرور به همراه تحلیل ریسک',
    expectedDeliverablesEn: 'Functional JS PoC script and hardened backend server configuration.',
    submissionFormat: 'code_and_text',
    passingScore: 70,
    rubric: [
      { criterionFa: 'صحت عملکرد اسکریپت PoC با credentials: include', points: 40 },
      { criterionFa: 'روش انتقال امن داده‌های مسروقه به شنودگر', points: 30 },
      { criterionFa: 'کیفیت و استحکام کد پچ دفاعی سرور', points: 30 }
    ],
    defaultCodeTemplate: `// CORS Vulnerability PoC
// Target: https://victim-api.local/profile

function exploitCORS() {
  // درج کد اکسپلویت کلاینت...
}
`
  },
  {
    id: 'asgn_sqli_schema_dump',
    rank: 3,
    moduleId: 'mod_injection_vulns',
    titleFa: 'استخراج داده‌های ساختاری دیتابیس با تزریق SQL و ارائه راهکار اصلاحی',
    titleEn: 'SQL Injection Schema Exfiltration & Remediation Patch',
    difficulty: 'Intermediate',
    estimatedMinutes: 90,
    prerequisites: ['lesson_sqli_inband_union'],
    instructionsFa: `
با استفاده از تکنیک UNION SELECT در یک فرم جستجوی آسیب‌پذیر:
۱. پی‌لودهای گام‌به‌گام برای کشف تعداد ستون‌ها و ستون دارای نوع داده متنی را ثبت کنید.
۲. کوئری استخراج نام جداول از دیتابیس information_schema را مستند فرمایید.
۳. نمونه کد اصلاح‌شده پایتون/جنگو یا PHP PDO را با استفاده از Prepared Statement ارائه داده و توضیح دهید چرا کاراکترهای کوتیشن دیگر نمی‌توانند ساختار کوئری را بشکنند.
    `,
    instructionsEn: `
Using UNION SELECT methodology on a vulnerable input:
1. Document the exact step-by-step payloads to determine column count and string reflection slot.
2. Formulate the extraction payload against information_schema.tables.
3. Supply a secure, parameterized Prepared Statement code replacement and explain why single quotes cannot break query execution.
    `,
    requiredTools: ['SQLi Sandbox', 'Burp Suite / Browser'],
    expectedDeliverablesFa: 'توالی پی‌لودهای تاییدشده و قطعه کد پچ امنیتی',
    expectedDeliverablesEn: 'Verified payload sequence and secure parameterized code diff.',
    submissionFormat: 'markdown',
    passingScore: 70,
    rubric: [
      { criterionFa: 'صحت گام‌های متدولوژی ORDER BY و UNION', points: 35 },
      { criterionFa: 'دقت در استخراج کاتالوگ دیتابیس', points: 35 },
      { criterionFa: 'صحت کدگذاری Prepared Statement در دفاع', points: 30 }
    ],
    defaultCodeTemplate: `# گزارش ممیزی آسیب‌پذیری تزریق SQL (SQLi Audit)

### ۱. توالی پی‌لودهای اعتبارسنجی شده:
\`\`\`sql
-- پی‌لود گام ۱:
-- پی‌لود گام ۲:
\`\`\`

### ۲. کد اصلاح‌شده امن (Prepared Statement):
\`\`\`python
# درج کد پچ امنیتی...
\`\`\`
`
  },
  {
    id: 'asgn_jwt_tamper_defense',
    rank: 4,
    moduleId: 'mod_modern_auth_tokens',
    titleFa: 'جعل امضای JWT با تکنیک Algorithm Confusion و تدوین پچ امنیتی',
    titleEn: 'JWT Signature Forgery via Algorithm Confusion & Security Hardening',
    difficulty: 'Advanced',
    estimatedMinutes: 90,
    prerequisites: ['lesson_jwt_algorithm_confusion'],
    instructionsFa: `
تحلیل کنید که چرا تغییر الگوریتم از RS256 به HS256 منجر به دور زدن کامل اعتبارسنجی می‌شود.
۱. یک اسکریپت پایتون بنویسید که با کلید عمومی سرور (Public Key) یک توکن جعل شده با امضای معتبر HS256 بسازد.
۲. کد میدل‌ور (Middleware) امنیتی در سمت بک‌اند برای الزام تطابق الگوریتم با کلید را توسعه دهید.
    `,
    instructionsEn: `
Analyze the vulnerability mechanics of RS256 to HS256 algorithm confusion.
1. Write a Python script to forge a valid HS256 signature using the known public key.
2. Develop the corresponding secure backend verification middleware enforcing strict algorithm allow-lists.
    `,
    requiredTools: ['Python 3', 'PyJWT / Cryptography'],
    expectedDeliverablesFa: 'کد اسکریپت تولید توکن جعلی و کد اصلاحی میدل‌ور سرور',
    expectedDeliverablesEn: 'Python script for forgery PoC and hardened verification middleware source.',
    submissionFormat: 'code_and_text',
    passingScore: 70,
    rubric: [
      { criterionFa: 'صحت منطق جعل با کلید عمومی به عنوان کلید متقارن', points: 40 },
      { criterionFa: 'کد میدل‌ور ضد جعل با لیست سفید صریح', points: 40 },
      { criterionFa: 'تحلیل دقیق تفاوت‌های رمزنگاری متقارن و نامتقارن', points: 20 }
    ],
    defaultCodeTemplate: `# اسکریپت PoC جعل توکن JWT
import jwt

# درج کد تولید توکن جعلی...
`
  },
  {
    id: 'asgn_smuggling_remediation',
    rank: 5,
    moduleId: 'mod_protocol_desync',
    titleFa: 'تحلیل نقض همگام‌سازی HTTP Smuggling و معماری امنیتی معکوس',
    titleEn: 'HTTP Request Smuggling Root Cause Analysis & Architecture Hardening',
    difficulty: 'Expert',
    estimatedMinutes: 100,
    prerequisites: ['lesson_http_request_smuggling'],
    instructionsFa: `
تفاوت اساسی حمله CL.TE و TE.CL را تشریح کرده و نشان دهید چگونه یک مهاجم می‌تواند درخواست یک کاربر دیگر را در صف TCP مسموم کند.
سپس فایل کانفیگ NGINX یا HAProxy را برای رد هرگونه درخواست دارای هدرهای دوگانه تدوین نمایید.
    `,
    instructionsEn: `
Contrast CL.TE and TE.CL desync mechanisms and illustrate queue poisoning against downstream users. Provide hardened NGINX or HAProxy configurations rejecting ambiguous dual-length requests.
    `,
    requiredTools: ['Burp Suite', 'NGINX / HAProxy configuration'],
    expectedDeliverablesFa: 'گزارش متدولوژی حمله و کانفیگ سرور مقاوم در برابر Desync',
    expectedDeliverablesEn: 'Technical methodology review and hardened proxy configuration snippet.',
    submissionFormat: 'markdown',
    passingScore: 75,
    rubric: [
      { criterionFa: 'تحلیل ساختاری تداخل صف سوکت TCP', points: 50 },
      { criterionFa: 'صحت پیکربندی امنیتی پراکسی معکوس', points: 50 }
    ],
    defaultCodeTemplate: `# گزارش فنی HTTP Request Smuggling
`
  },
  {
    id: 'asgn_elite_capstone_audit',
    rank: 6,
    moduleId: 'mod_exploit_chains_capstone',
    titleFa: 'پروژه جامع نهایی (Capstone): ارزیابی تست نفوذ همه‌جانبه و ارائه گزارش تجاری',
    titleEn: 'Comprehensive Capstone Pentest Assessment & Executive Vulnerability Report',
    difficulty: 'Elite',
    estimatedMinutes: 180,
    prerequisites: ['lesson_exploit_chaining_method'],
    instructionsFa: `
یک سناریوی کامل نفوذ تجاری را شبیه‌سازی کنید:
۱. کشف یک آسیب‌پذیری شناسایی یا دسترسی سطح پایین (Low Severity).
۲. زنجیره‌سازی آن با یک آسیب‌پذیری کنترل دسترسی (IDOR) یا منطق تجاری (Business Logic).
۳. نگارش یک گزارش رسمی و استاندارد حرفه‌ای شامل: خلاصه مدیریتی (Executive Summary)، ماتریس ریسک بر اساس CVSS v3.1، مراحل بازتولید گام‌به‌گام (Reproduction Steps) و راهکار اصلاحی برای تیم توسعه.
    `,
    instructionsEn: `
Execute and document an end-to-end exploit chain capstone:
1. Discover an initial reconnaissance or low-severity entry point.
2. Chain with broken access control or business logic flaw into critical impact.
3. Write an enterprise-grade report with Executive Summary, CVSS v3.1 vector calculation, clear reproduction steps, and architectural remediation.
    `,
    requiredTools: ['Vulnerability Report Builder', 'Burp Suite', 'Full Academy Toolset'],
    expectedDeliverablesFa: 'گزارش کامل در قالب استاندارد بین‌المللی PTES با ارزیابی دقیق ریسک',
    expectedDeliverablesEn: 'Complete professional pentest deliverable conforming to PTES standards.',
    submissionFormat: 'markdown',
    passingScore: 80,
    rubric: [
      { criterionFa: 'اصالت و کارایی فنی زنجیره آسیب‌پذیری‌ها', points: 40 },
      { criterionFa: 'کیفیت ادبی و حرفه‌ای گزارش مدیریتی و فنی', points: 30 },
      { criterionFa: 'محاسبه دقیق امتیاز CVSS v3.1 و واقع‌گرایی سناریو', points: 30 }
    ],
    defaultCodeTemplate: `# گزارش ارزیابی امنیتی جامع (Comprehensive Security Assessment Report)
## ۱. خلاصه مدیریتی (Executive Summary)
## ۲. زنجیره آسیب‌پذیری‌های کشف‌شده (Exploit Chain Architecture)
## ۳. محاسبه بردار ریسک CVSS v3.1
## ۴. راهکارهای اصلاحی ساختاری (Strategic Remediation)
`
  }
];

export function getAssignmentById(id) {
  return ASSIGNMENTS_DATA.find(a => a.id === id) || null;
}

export function getAssignmentsByRank(rankNumber) {
  return ASSIGNMENTS_DATA.filter(a => a.rank === rankNumber);
}
