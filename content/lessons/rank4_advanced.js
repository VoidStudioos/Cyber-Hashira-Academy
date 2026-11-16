/* ==========================================================================
   CYBER HASHIRA ACADEMY — Rank 4: Advanced Lessons
   SSRF, XXE, SSTI, JWT Vulnerabilities, OAuth 2.0 & Modern API Attacks
   ========================================================================== */

export const ADVANCED_LESSONS = [
  {
    id: 'lesson_ssrf_cloud_metadata',
    rank: 4,
    moduleId: 'mod_advanced_server_side',
    titleFa: 'جعل درخواست سمت سرور (SSRF) و نفوذ به متادیتای کلود',
    titleEn: 'Server-Side Request Forgery (SSRF) & Cloud Metadata Exploitation',
    estimatedMinutes: 60,
    prerequisites: ['lesson_http_internals', 'lesson_rest_api_auth'],
    objectivesFa: [
      'کالبدشکافی رخداد SSRF (وادار ساختن سرور به ارسال درخواست به شبکه‌های داخلی غیرقابل دسترس خارجی)',
      'تحلیل سرویس‌های متادیتا در AWS (169.254.169.254)، GCP و Azure و استخراج توکن‌های موقت IAM',
      'تکنیک‌های دور زدن فیلترهای آدرس IP (DNS Rebinding, Hex/Octal IP encoding, IPv6 mapping)',
      'معماری دفاعی با رویکرد Zero Trust و کنترل در سطح فایروال خروجی (Egress Filtering)'
    ],
    objectivesEn: [
      'Understand SSRF root cause: forcing the backend server to originate requests to internal zones',
      'Exploit Cloud Instance Metadata Services (AWS, GCP, Azure) to pivot and extract IAM role keys',
      'Bypass weak URL/IP filters via DNS Rebinding, Octal/Decimal notation, and IPv4-mapped IPv6',
      'Architect resilient defenses: Strict Whitelisting, Egress Firewalls, and IMDSv2 enforcement'
    ],
    terminology: [
      { term: 'IMDS (Instance Metadata Service)', defFa: 'سرویس داخلی ارائه‌دهندگان ابری در آدرس 169.254.169.254 که اطلاعات پیکربندی و کلیدهای موقت سرور را نگهداری می‌کند' },
      { term: 'DNS Rebinding', defFa: 'تکنیک تغییر پویای رکورد IP یک دامنه پس از اعتبارسنجی اولیه، به منظور هدایت درخواست دوم سرور به آدرس داخلی 127.0.0.1' }
    ],
    contentFa: `
### ۱. تعریف و اهمیت جعل درخواست سمت سرور (SSRF)
در حمله SSRF، مهاجم با سوءاستفاده از قابلیت‌هایی نظیر دریافت تصویر از وب‌سایت دیگر، دانلود وب‌هوک یا واکشی پیش‌نمایش لینک، سرور بک‌اند را وادار می‌کند تا درخواستی را به آدرسی ارسال کند که از اینترنت عمومی قابل دسترسی نیست. این عمل سرور را به یک پروکسی ناخواسته برای نفوذگر بدل می‌سازد.

### ۲. استخراج متادیتای کلود (AWS IMDSv1)
در ماشین‌های ابری (EC2 در AWS):
\`\`\`http
GET /latest/meta-data/iam/security-credentials/ HTTP/1.1
Host: 169.254.169.254
\`\`\`
پاسخ سرور نام Role متصل به ماشین را برمی‌گرداند. با درخواست بعدی، کلیدهای محرمانه شامل \`AccessKeyId\`، \`SecretAccessKey\` و \`Token\` به مهاجم تسلیم می‌شود که امکان دسترسی مستقیم به کنسول AWS سازمان را فراهم می‌آورد!
    `,
    diagram: `
Attacker Browser                 Vulnerable Server             Cloud Metadata / Internal API
       |                                 |                                    |
       | - Fetch: 169.254.169.254/iam -> |                                    |
       |                                 | --- HTTP GET 169.254.169.254 ----> |
       |                                 |                                    |
       |                                 | <-- 200 OK + AWS Secret IAM Keys - |
       | <-- Reflected IAM Credentials - |                                    |
    `,
    codeSnippet: `
# نمونه آسیب‌پذیر پایتون
import requests

def fetch_external_avatar(user_url):
    # خطر شدید: بدون اعتبارسنجی مقصد، سرور مستقیم درخواست می‌زند
    resp = requests.get(user_url, timeout=5)
    return resp.content

# تکنیک دور زدن فیلترهای ضعیف آدرس 127.0.0.1:
# نماد اعشاری: http://2130706433
# نماد هگزا:    http://0x7f000001
# نگاشت IPv6:    http://[::ffff:127.0.0.1]
# دامنه‌های سفارشی: http://127.0.0.1.nip.io
    `,
    securityScenario: `
**واقعه امنیتی واقعی Capital One:** در این نقض عظیم امنیتی، مهاجم از طریق یک آسیب‌پذیری SSRF در WAF سرور توانست به سرویس متادیتای EC2 در AWS دسترسی پیدا کرده و کلیدهای موقت IAM را استخراج نماید. در ادامه، با این کلیدها بیش از ۱۰۰ میلیون پرونده مشتریان و شماره‌های تامین اجتماعی از باکت‌های S3 دانلود شد.
    `,
    commonMistakes: [
      'فیلتر کردن صرف عبارات \`localhost\` یا \`127.0.0.1\` که به سادگی با ریدایرکت‌های HTTP یا دامنه‌های nip.io دور زده می‌شوند.',
      'اعتبارسنجی آدرس IP با DNS و سپس اجرای درخواست مجدد با Requests (مستعد آسیب‌پذیری بحرانی Time-of-Check to Time-of-Use و DNS Rebinding).',
      'فعال گذاشتن نسخه ۱ متادیتای AWS (IMDSv1) به جای الزام استفاده از توکن جلسه‌ای IMDSv2.'
    ],
    defensiveRecommendations: [
      'اجبار به استفاده از IMDSv2 در تمامی زیرساخت‌های ابری AWS که نیازمند هدر PUT \`X-aws-ec2-metadata-token\` است.',
      'مسدودسازی کامل ترافیک خروجی به آدرس‌های Link-Local (169.254.0.0/16) و شبکه‌های خصوصی RFC 1918 در سطح فایروال سیستم‌عامل.',
      'استفاده از لیست سفید صریح (Strict Host Whitelist) و غیرفعال‌سازی ریدایرکت‌های خودکار HTTP.'
    ],
    knowledgeCheck: [
      {
        question: 'چرا IMDSv2 در AWS مانع از اکسپلویت‌های معمول SSRF می‌شود؟',
        options: [
          'چون آدرس 169.254.169.254 را به کلی حذف کرده است',
          'چون نیازمند ارسال یک درخواست اولیه با متد PUT برای دریافت Session Token محلی است که اغلب متدهای آسیب‌پذیر SSRF قادر به تولید آن نیستند',
          'چون پروتکل HTTP را با پکت‌های UDP جایگزین کرده است',
          'چون دسترسی به اکانت AWS را غیرفعال می‌کند'
        ],
        correctIndex: 1,
        explanation: 'در IMDSv2، دریافت متادیتا مشروط به داشتن هدر اختصاصی توکنی است که تنها از طریق درخواست محلی PUT صادر می‌گردد.'
      }
    ],
    practicalExercises: [
      'شبیه‌سازی سناریوی SSRF در آزمایشگاه تعاملی و واکشی اطلاعات پیکربندی سرویس داخلی.'
    ],
    references: [
      { title: 'AWS Documentation - Transitioning to IMDSv2', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html' },
      { title: 'OWASP Server-Side Request Forgery Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html' }
    ],
    completionCriteria: 'تسلط بر سازوکار IMDS و روش‌های دفاعی عمیق.'
  },
  {
    id: 'lesson_jwt_algorithm_confusion',
    rank: 4,
    moduleId: 'mod_modern_auth_tokens',
    titleFa: 'آسیب‌پذیری‌های وب‌توکن‌های JSON (JWT): سردرگمی الگوریتم و جعل امضا',
    titleEn: 'JSON Web Token (JWT) Security: Algorithm Confusion & Signature Forgery',
    estimatedMinutes: 55,
    prerequisites: ['lesson_session_cookies'],
    objectivesFa: [
      'کالبدشکافی ۳ بخش JWT: هدر، پی‌لود و امضا (Base64URL)',
      'تحلیل حمله سردرگمی الگوریتم (RS256 به HS256 با استفاده از کلید عمومی سرور)',
      'آسیب‌پذیری الگوریتم none و نشت یا حدس کلیدهای متقارن با هش‌کت',
      'پیاده‌سازی اعتبارسنجی سخت‌گیرانه الگوریتم در کتابخانه‌های توکن'
    ],
    objectivesEn: [
      'Dissect JWT RFC 7519 structure: Header, Claims Payload, and Signature',
      'Analyze Algorithm Confusion: Forcing RS256 asymmetric to HS256 symmetric using public keys',
      'Identify None-algorithm flaws and dictionary brute-forcing of weak HMAC secrets',
      'Enforce strict algorithm whitelisting and verification in token verification middlewares'
    ],
    terminology: [
      { term: 'Algorithm Confusion', defFa: 'تغییر فیلد "alg" در هدر توکن از الگوریتم نامتقارن (RS256) به متقارن (HS256) به طوری که سرور کلید عمومی خود را به عنوان کلید محرمانه HMAC به کار ببرد' },
      { term: 'JWK / JKUS', defFa: 'هدرهای استانداردی در JWT که می‌توانند آدرس یا کلید عمومی را به طور مستقیم به سرور تزریق کنند' }
    ],
    contentFa: `
### ۱. ساختار وب‌توکن JSON (RFC 7519)
یک توکن JWT از سه بخش کدگذاری‌شده با Base64URL تشکیل شده است که با علامت نقطه (\`.\`) از هم جدا می‌شوند:
\`\`\`
[HEADER].[PAYLOAD].[SIGNATURE]
\`\`\`
- **Header:** الگوریتم و نوع توکن: \`{"alg": "RS256", "typ": "JWT"}\`
- **Payload:** ادعاها (Claims) مانند شناسه کاربر، انقضا و دسترسی: \`{"sub": "123", "role": "admin"}\`
- **Signature:** هش رمزنگاری‌شده بخش هدر و پی‌لود که اصالت داده را تضمین می‌کند.

### ۲. حمله سردرگمی الگوریتم (Algorithm Confusion)
در الگوریتم RS256 سرور دارای دو کلید است:
- کلید خصوصی (Private Key) برای امضا
- کلید عمومی (Public Key) که برای تایید امضا در دسترس همگان قرار دارد.

اگر کتابخانه بررسی توکن در سرور به مقدار \`alg\` ارسالی در هدر اعتماد کند، مهاجم هدر را به \`"alg": "HS256"\` تغییر می‌دهد. اکنون سرور تصور می‌کند باید از الگوریتم متقارن HMAC استفاده کند و کلید عمومی شناخته‌شده را به عنوان Secret متقارن برای تایید امضا به کار می‌گیرد! مهاجم با داشتن همان کلید عمومی، می‌تواند هر ادعایی (مثلا \`"role": "admin"\`) را جعل و با امضای معتبر ارسال کند.
    `,
    diagram: `
Legitimate Token Creation:
Header (RS256) + Payload ---- [Signed with Private Key] ---> Signature

Algorithm Confusion Attack:
1. Attacker obtains Server's known Public Key
2. Attacker alters token: Header {"alg": "HS256"}, Payload {"role": "admin"}
3. Attacker signs with Public Key as symmetric HMAC-SHA256 secret!
4. Flawed Server validates token using its Public Key via HMAC -> VALID!
    `,
    codeSnippet: `
# نمونه آسیب‌پذیر پایتون با کتابخانه قدیمی PyJWT
# کد ناامن:
decoded = jwt.decode(token, verify=False) # فاجعه امنیتی!

# کد امن: مشخص کردن صریح الگوریتم‌های مجاز
try:
    payload = jwt.decode(
        token,
        public_key,
        algorithms=['RS256'], # پذیرش انحصاری RS256
        options={'require': ['exp', 'iss', 'aud']}
    )
except jwt.InvalidTokenError:
    return "Invalid token", 401
    `,
    securityScenario: `
**سناریوی واقعی تست نفوذ:** در تست یک سامانه تک‌ورودی سازمانی (SSO)، توکن صادرشده دارای هدر \`{"alg":"HS256"}\` بود و کلید محرمانه آن کلمه ساده \`secret123\` بود. کارشناس امنیتی با اجرای ابزار Hashcat توانست در عرض ۲ ثانیه کلید متقارن را کشف کرده و برای هر کاربر دلخواه در سیستم، توکن مدیر ارشد جعل نماید.
    `,
    commonMistakes: [
      'استفاده از jwt.decode() بدون اعتبارسنجی امضا یا با تنظیم الگوریتم none.',
      'اعتماد به فیلد \`jku\` در هدر توکن و دانلود کلید اعتبارسنجی از هر URL دلخواه بدون بررسی دامنه‌های مجاز.',
      'قراردادن اطلاعات حساس و محرمانه بدون رمزنگاری (JWE) در پی‌لود توکن (پی‌لود JWT صرفا Base64 است و رمزنگاری‌شده نیست).'
    ],
    defensiveRecommendations: [
      'همواره لیست سفید صریح از الگوریتم‌های مورد انتظار نظیر RS256 به تابع اعتبارسنجی پاس دهید.',
      'مسدودسازی کامل الگوریتم \`none\` در تمامی کتابخانه‌های پردازش توکن.',
      'در صورت استفاده از HMAC، انتخاب کلیدهای با آنتروپی بالا (حداقل ۲۵۶ بیت تصادفی واقعی).'
    ],
    knowledgeCheck: [
      {
        question: 'در حمله Algorithm Confusion، چرا سرور امضای جعلی مهاجم را معتبر تشخیص می‌دهد؟',
        options: [
          'چون مهاجم توانسته کلید خصوصی سرور را هک کند',
          'چون سرور فریب خورده و کلید عمومی خود را به عنوان کلید محرمانه HMAC به کار می‌برد',
          'چون امضای دیجیتال کلا بررسی نمی‌شود',
          'چون الگوریتم Base64 شکسته شده است'
        ],
        correctIndex: 1,
        explanation: 'با تغییر الگوریتم به HS256، سرور به جای تایید کلید عمومی در الگوریتم نامتقارن، آن کلید عمومی را به عنوان Secret متقارن در معادله HMAC قرار می‌دهد.'
      }
    ],
    practicalExercises: [
      'اجرای آزمایشگاه تعاملی تامپر توکن JWT در سامانه و دستکاری ادعاهای کاربر به سطح admin.'
    ],
    references: [
      { title: 'RFC 7519 - JSON Web Token (JWT)', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
      { title: 'PortSwigger Web Security Academy - JWT Attacks', url: 'https://portswigger.net/web-security/jwt' }
    ],
    completionCriteria: 'آشنایی عمیق با ساختار توکن و قبولی در آزمون مفهومی.'
  }
];
