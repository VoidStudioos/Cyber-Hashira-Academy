/* ==========================================================================
   CYBER HASHIRA ACADEMY — Practical Laboratories Catalog
   Comprehensive lab specifications with multi-tier hints & validation rules
   ========================================================================== */

export const LABS_DATA = [
  {
    id: 'lab_sqli_union_sandbox',
    rank: 1,
    nameFa: 'آزمایشگاه ۱: استخراج داده‌های پنهان با تزریق UNION SQL',
    nameEn: 'Lab 1: Hidden Data Extraction via UNION SQL Injection',
    difficulty: 'Novice',
    category: 'Injection',
    sandboxType: 'sqli',
    objectivesFa: [
      'کشف پارامتر آسیب‌پذیر در کاتالوگ فروشگاه آزمایشی',
      'تعیین تعداد ستون‌ها با تزریق ORDER BY',
      'استخراج فلگ رسمی از جدول محرمانه flag_store'
    ],
    objectivesEn: [
      'Locate vulnerable input parameter in demo catalog',
      'Determine column count using ORDER BY payload',
      'Extract official flag from hidden table flag_store'
    ],
    prerequisites: ['lesson_sqli_inband_union'],
    environment: 'Built-in Interactive In-Memory SQL Engine',
    requiredTools: ['Academy SQLi Sandbox', 'HTTP Repeater'],
    startingConditionsFa: 'سرویس جستجوی محصولات در آدرس /api/catalog با پارامتر category در دسترس است.',
    startingConditionsEn: 'Product search endpoint active at /api/catalog?category=tech.',
    instructionsFa: `
۱. در پنل شبیه‌ساز، پارامتر category را تست کنید.
۲. با ارسال کوتیشن تک (') وضعیت بروز خطا در دیتابیس را بررسی کنید.
۳. تعداد ستون‌های کوئری اصلی را بیابید (کوئری دارای ۳ ستون است).
۴. با دستور UNION SELECT، محتوای جدول flag_store را در ستون متنی نمایش داده و فلگ CH-FLAG{...} را ثبت نمایید.
    `,
    instructionsEn: `
1. Test category parameter with single quote (').
2. Identify syntax error indicating SQL concatenation.
3. Determine column count (3 columns).
4. Perform UNION SELECT to read from flag_store table and obtain flag.
    `,
    expectedResult: 'CH-FLAG{SQLI_UN10N_M4ST3RY_772}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'هنگام اضافه کردن عملگر UNION، تعداد ستون‌های انتخاب‌شده در هر دو کوئری باید دقیقا برابر باشد.',
        textEn: 'When using UNION, the number of columns in both queries must match exactly.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی و پارامتریک',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'برای تعیین تعداد ستون‌ها از پی‌لود \`\' ORDER BY 1--\` شروع کنید و عدد را افزایش دهید تا خطا رخ دهد.',
        textEn: 'Use `\' ORDER BY 1--` and increment until an error occurs to find the column limit.'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای دقیق متدولوژی',
        titleEn: 'Level 3: Specific Methodology',
        textFa: 'جدول ۳ ستون دارد. ستون دوم خروجی متنی را نمایش می‌دهد: \`\' UNION SELECT 1, secret_value, 3 FROM flag_store-- -\`',
        textEn: 'Query has 3 columns. Column 2 reflects strings: `\' UNION SELECT 1, secret_value, 3 FROM flag_store-- -`'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی و تحلیل امنیتی',
        titleEn: 'Level 4: Full Solution & Security Analysis',
        textFa: 'پی‌لود کامل: \`tech\' UNION SELECT 1, secret_value, 3 FROM flag_store-- -\` باعث درج مقدار فلگ در کارت محصولات می‌شود.',
        textEn: 'Final payload: `tech\' UNION SELECT 1, secret_value, 3 FROM flag_store-- -` reflects the secret flag directly.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{SQLI_UN10N_M4ST3RY_772}'
    },
    remediationFa: 'تبدیل کوئری به فرمت Prepared Statement با استفاده از متغیرهای مقید (Parameterized Query).'
  },
  {
    id: 'lab_xss_reflected_sandbox',
    rank: 1,
    nameFa: 'آزمایشگاه ۲: شکستن کانتکست صفت HTML و اجرای XSS بازتابی',
    nameEn: 'Lab 2: Breaking Attribute Context & Reflected XSS Execution',
    difficulty: 'Novice',
    category: 'Client-Side',
    sandboxType: 'xss',
    objectivesFa: [
      'شناسایی بازتاب ورودی کاربر درون مقدار صفت input value="[INPUT]"',
      'بستن صفت با کوتیشن و تزریق Event Handler مناسب',
      'اجرای بدون تخریب و استخراج فلگ تایید'
    ],
    objectivesEn: [
      'Identify user input reflection inside HTML attribute value="[INPUT]"',
      'Break out of attribute quotes and inject an event handler',
      'Execute non-destructive PoC and extract completion flag'
    ],
    prerequisites: ['lesson_xss_reflected_stored'],
    environment: 'Built-in Safe Browser DOM Sandbox',
    requiredTools: ['Academy XSS Sandbox'],
    startingConditionsFa: 'فرم جستجو ورودی کاربر را در تگ <input value="..."> بازتاب می‌دهد.',
    startingConditionsEn: 'Search box echoes query into an <input value="..."> attribute.',
    instructionsFa: `
۱. در باکس ورودی مقدار " autofocus onfocus="alert(1) یا "><svg onload=alert(1)> را آزمایش کنید.
۲. مشاهده کنید چگونه کاراکتر کوتیشن کانتکست مقدار صفت را می‌بندد.
۳. پس از اجرای موفقیت‌آمیز رویداد در محیط ایزوله، فلگ رسمی نمایش داده خواهد شد.
    `,
    instructionsEn: `
1. Test closing the attribute using: " autofocus onfocus=... or "><script>...
2. Observe attribute breakout in the DOM inspector.
3. Upon safe event trigger, retrieve the official flag.
    `,
    expectedResult: 'CH-FLAG{XSS_D0M_C0NT3XT_391}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'ورودی درون یک صفت HTML محبوس است؛ تا زمانی که کوتیشن بسته نشود، تگ جدید ساخته نمی‌شود.',
        textEn: 'Input is trapped inside an attribute. Close the attribute quotes first.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'از کاراکتر " برای بستن value استفاده کنید، سپس یک رویداد خودکار نظیر autofocus onfocus=... اضافه نمایید.',
        textEn: 'Use " to close value, then append autofocus onfocus=...'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای دقیق متدولوژی',
        titleEn: 'Level 3: Specific Methodology',
        textFa: 'پی‌لود پیشنهادی: \`" onfocus="triggerLabXSS()" autofocus="true\`',
        textEn: 'Working payload: `" onfocus="triggerLabXSS()" autofocus="true`'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی',
        titleEn: 'Level 4: Full Solution',
        textFa: 'تزریق \`"><script>triggerLabXSS()</script>\` یا \`" autofocus onfocus="triggerLabXSS()\` فلگ را آزاد می‌کند.',
        textEn: 'Inject `"><script>triggerLabXSS()</script>` to trigger flag verification.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{XSS_D0M_C0NT3XT_391}'
    },
    remediationFa: 'اعمال HTML Attribute Encoding روی تمامی ورودی‌های بازتابی در صفت‌ها با استفاده از کتابخانه‌های استاندارد.'
  },
  {
    id: 'lab_idor_api_sandbox',
    rank: 2,
    nameFa: 'آزمایشگاه ۳: تغییر شناسه و دستکاری اشیاء در API (IDOR / BOLA)',
    nameEn: 'Lab 3: Broken Object-Level Authorization in REST API (BOLA/IDOR)',
    difficulty: 'Intermediate',
    category: 'Authorization',
    sandboxType: 'idor',
    objectivesFa: [
      'بررسی درخواست‌های HTTP کلاینت در مانیتورینگ شبکه',
      'کشف اندپوینت بارگذاری اسناد بر اساس شناسه عددی',
      'تغییر شناسه به سند محرمانه مدیر سیستم (Doc #999) و دریافت فلگ'
    ],
    objectivesEn: [
      'Inspect HTTP requests in the simulated API console',
      'Discover resource endpoint taking numeric document ID',
      'Tamper document ID to access Admin document #999 and capture flag'
    ],
    prerequisites: ['lesson_idor_bola_internals'],
    environment: 'Simulated REST API Endpoint with JWT Sessions',
    requiredTools: ['HTTP Repeater', 'Browser DevTools'],
    startingConditionsFa: 'شما با حساب کاربری User A (شناسه 101) لاگین کرده‌اید و سند شماره 101 متعلق به شماست.',
    startingConditionsEn: 'Logged in as User A (ID: 101), owning document 101.',
    instructionsFa: `
۱. به تب HTTP Repeater بروید و درخواست دریافت سند جاری را مشاهده کنید: GET /api/v1/documents/101
۲. مقدار شناسه را به 999 تغییر دهید و دکمه Send Request را بزنید.
۳. در پاسخ دریافتی، فیلد secretFlag را استخراج نمایید.
    `,
    instructionsEn: `
1. In HTTP Repeater inspect GET /api/v1/documents/101.
2. Tamper the path parameter to /api/v1/documents/999 and send.
3. Extract the secretFlag from response JSON.
    `,
    expectedResult: 'CH-FLAG{ID0R_B0LA_0WN3RSH1P_512}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'شناسه‌های عددی متوالی در URL نشان‌دهنده احتمال بالای ارجاع مستقیم به اشیاء بدون کنترل مالکیت هستند.',
        textEn: 'Sequential numeric IDs in REST endpoints often lack ownership validation.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'هدف شما سند شماره 999 متعلق به مدیر کل شرکت است.',
        textEn: 'Target document ID is 999 (Executive confidential file).'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای متدولوژی',
        titleEn: 'Level 3: Methodology',
        textFa: 'آدرس درخواست را در ریپیتر به \`/api/v1/documents/999\` تغییر دهید.',
        textEn: 'Change request URI to `/api/v1/documents/999`.'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی',
        titleEn: 'Level 4: Full Solution',
        textFa: 'با ارسال درخواست GET به سند 999، داده‌های محرمانه به همراه فلگ CH-FLAG{ID0R_B0LA_0WN3RSH1P_512} برمی‌گردد.',
        textEn: 'Sending GET /api/v1/documents/999 returns CH-FLAG{ID0R_B0LA_0WN3RSH1P_512}.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{ID0R_B0LA_0WN3RSH1P_512}'
    },
    remediationFa: 'اعتبارسنجی همزمان مالکیت سند با شناسه کاربر لاگین‌شده در سطح کوئری پایگاه داده (WHERE id=? AND owner=?).'
  },
  {
    id: 'lab_cmdi_terminal_sandbox',
    rank: 2,
    nameFa: 'آزمایشگاه ۴: تزریق دستورات سیستم‌عامل (Command Injection)',
    nameEn: 'Lab 4: Operating System Command Injection & Shell Metacharacters',
    difficulty: 'Intermediate',
    category: 'Injection',
    sandboxType: 'cmdi',
    objectivesFa: [
      'شناسایی ابزار تست پینگ شبکه در پنل مدیریت سرور',
      'استفاده از متاکاراکترهای شل (; و | و &&) برای شکستن دستور اولیه',
      'خواندن فایل محرمانه /etc/hashira_secret و دریافت فلگ'
    ],
    objectivesEn: [
      'Audit network ping diagnostics tool on server panel',
      'Leverage shell metacharacters (; | &&) to break out of command line',
      'Read /etc/hashira_secret file to capture flag'
    ],
    prerequisites: ['lesson_bash_scripting'],
    environment: 'Simulated POSIX Shell Terminal Execution Sandbox',
    requiredTools: ['Terminal Mockup', 'Command Generator'],
    startingConditionsFa: 'پنل تشخیصی شبکه دستور ping -c 1 [IP] را اجرا می‌کند.',
    startingConditionsEn: 'Diagnostics tool executes ping -c 1 [IP].',
    instructionsFa: `
۱. در باکس ورودی آدرس IP، مقدار 127.0.0.1; cat /etc/hashira_secret یا 127.0.0.1 | cat /etc/hashira_secret را ارسال نمایید.
۲. خروجی ترمینال را بررسی نموده و فلگ کشف‌شده را وارد فرم ارزیابی نمایید.
    `,
    instructionsEn: `
1. In the target input field, enter: 127.0.0.1; cat /etc/hashira_secret
2. Inspect the terminal output for the secret flag.
    `,
    expectedResult: 'CH-FLAG{CMD_1NJ3CT10N_RCE_881}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'مفسرهای شل لینوکس کاراکترهای سمی‌کالن (;) و پایپ (|) را به عنوان جداکننده دستورات مستقل تفسیر می‌کنند.',
        textEn: 'Shell interpreters treat ; and | as command separators.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'فایل حاوی فلگ در مسیر \`/etc/hashira_secret\` قرار دارد.',
        textEn: 'Flag file is stored at `/etc/hashira_secret`.'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای دقیق متدولوژی',
        titleEn: 'Level 3: Specific Methodology',
        textFa: 'پی‌لود \`127.0.0.1; cat /etc/hashira_secret\` را در فرم پینگ وارد کنید.',
        textEn: 'Enter `127.0.0.1; cat /etc/hashira_secret` into ping input.'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی',
        titleEn: 'Level 4: Full Solution',
        textFa: 'با درج \`127.0.0.1; cat /etc/hashira_secret\`، دستور cat اجرا شده و فلگ CH-FLAG{CMD_1NJ3CT10N_RCE_881} نمایش داده می‌شود.',
        textEn: 'Submitting `127.0.0.1; cat /etc/hashira_secret` executes cat and outputs CH-FLAG{CMD_1NJ3CT10N_RCE_881}.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{CMD_1NJ3CT10N_RCE_881}'
    },
    remediationFa: 'عدم استفاده از توابع شل خام (system, exec) و استفاده از APIهای امن آرگومانی مستقیم نظیر subprocess.run([cmd, arg], shell=False).'
  },
  {
    id: 'lab_jwt_tamper_sandbox',
    rank: 3,
    nameFa: 'آزمایشگاه ۵: تغییر الگوریتم و جعل توکن JWT',
    nameEn: 'Lab 5: JWT Signature Bypass & Privilege Escalation',
    difficulty: 'Advanced',
    category: 'Authentication',
    sandboxType: 'jwt',
    objectivesFa: [
      'کالبدشکافی توکن احراز هویت دریافتی در هدر Authorization',
      'تغییر ادعای role از user به admin در پی‌لود',
      'تغییر الگوریتم هدر به none یا امضا با کلید عمومی در متد HS256 و دریافت فلگ'
    ],
    objectivesEn: [
      'Decode session token in Authorization header',
      'Elevate claim role from user to admin',
      'Bypass signature using none algorithm or known public key HMAC to retrieve flag'
    ],
    prerequisites: ['lesson_jwt_algorithm_confusion'],
    environment: 'Simulated JWT Verification Engine',
    requiredTools: ['Academy JWT Inspector', 'Base64 Decoder'],
    startingConditionsFa: 'توکن کاربر جاری صادر شده با نقش "user": eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    startingConditionsEn: 'Active session token issued with role: "user".',
    instructionsFa: `
۱. در پنل ویرایشگر توکن، بخش پی‌لود را باز کرده و فیلد "role": "admin" را جایگزین کنید.
۲. در بخش هدر، الگوریتم "alg": "none" را قرار داده یا بخش امضا را خالی بگذارید.
۳. توکن اصلاح‌شده را به اندپوینت /api/v1/admin/vault ارسال کرده و فلگ را دریافت کنید.
    `,
    instructionsEn: `
1. In JWT editor, change payload claim to "role": "admin".
2. In header set "alg": "none" and strip signature.
3. Submit forged token to /api/v1/admin/vault to extract flag.
    `,
    expectedResult: 'CH-FLAG{JWT_ALG_C0NFUS10N_994}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'اگر سرور الگوریتم none را رد نکند، هر توکنی بدون نیاز به امضا معتبر تلقی خواهد شد.',
        textEn: 'If server accepts none algorithm, unsigned tokens are treated as valid.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'هدر باید به صورت {"alg":"none","typ":"JWT"} باشد و پی‌لود شامل {"role":"admin"}. بخش امضا بعد از نقطه دوم باید خالی باشد.',
        textEn: 'Set header {"alg":"none","typ":"JWT"}, payload {"role":"admin"}, with empty signature after final dot.'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای متدولوژی',
        titleEn: 'Level 3: Methodology',
        textFa: 'توکن دستکاری‌شده به صورت: \`eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJyZXZpZXciOiJ0cnVlIiwicm9sZSI6ImFkbWluIn0.\` ساخته می‌شود.',
        textEn: 'Payload structure: `eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJyZXZpZXciOiJ0cnVlIiwicm9sZSI6ImFkbWluIn0.`'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی',
        titleEn: 'Level 4: Full Solution',
        textFa: 'با ارسال توکن جعل شده با alg: none، پنل ادمین فلگ CH-FLAG{JWT_ALG_C0NFUS10N_994} را برمی‌گرداند.',
        textEn: 'Submitting none-algorithm token unlocks admin vault and CH-FLAG{JWT_ALG_C0NFUS10N_994}.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{JWT_ALG_C0NFUS10N_994}'
    },
    remediationFa: 'غیرفعال‌سازی قطعی الگوریتم none و الزام اعتبارسنجی امضا با الگوریتم ثابت در کتابخانه JWT.'
  },
  {
    id: 'lab_ssrf_metadata_sandbox',
    rank: 3,
    nameFa: 'آزمایشگاه ۶: دور زدن فیلترهای SSRF و نفوذ به سرویس متادیتای کلود',
    nameEn: 'Lab 6: SSRF IP Filter Bypass & Cloud Metadata Exploitation',
    difficulty: 'Advanced',
    category: 'Server-Side',
    sandboxType: 'ssrf',
    objectivesFa: [
      'شناسایی قابلیت واکشی تصویر پروفایل از آدرس خارجی (Fetch URL)',
      'دور زدن فیلتر آدرس‌های لوکال هاست با تبدیل آدرس به دسیمال یا استفاده از دامنه متادیتای 169.254.169.254',
      'استخراج کلیدهای مخفی متادیتا و فلگ امنیتی'
    ],
    objectivesEn: [
      'Identify external image fetch feature vulnerable to SSRF',
      'Bypass local IP blacklist using decimal encoding or 169.254.169.254 link-local address',
      'Extract IAM cloud metadata and retrieve completion flag'
    ],
    prerequisites: ['lesson_ssrf_cloud_metadata'],
    environment: 'Simulated Cloud Instance Webhook/Avatar Fetcher',
    requiredTools: ['HTTP Repeater', 'IP Converter'],
    startingConditionsFa: 'سرویس واکشی در آدرس /api/v1/fetch-avatar?url=... فعال است و آدرس 127.0.0.1 فیلتر شده است.',
    startingConditionsEn: 'Avatar fetch endpoint /api/v1/fetch-avatar?url=... active with naive 127.0.0.1 filter.',
    instructionsFa: `
۱. آدرس http://169.254.169.254/latest/meta-data/security-credentials یا فرمت دسیمال 127.0.0.1 (http://2130706433) را ارسال کنید.
۲. متادیتای بازگشتی از ماشین کلود را بخوانید و فلگ مخفی را استخراج نمایید.
    `,
    instructionsEn: `
1. Target link-local metadata at http://169.254.169.254/latest/meta-data/security-credentials or decimal notation.
2. Read reflected cloud metadata response and capture flag.
    `,
    expectedResult: 'CH-FLAG{SSRF_CL0UD_M3TADATA_631}',
    hints: [
      {
        level: 1,
        titleFa: 'سطح ۱: راهنمای مفهومی',
        titleEn: 'Level 1: Conceptual Guidance',
        textFa: 'سرویس‌های ابری نظیر AWS متادیتا را روی آدرس Link-Local به نشانی 169.254.169.254 در دسترس قرار می‌دهند.',
        textEn: 'Cloud providers host instance metadata on link-local IP 169.254.169.254.'
      },
      {
        level: 2,
        titleFa: 'سطح ۲: سرنخ فنی',
        titleEn: 'Level 2: Technical Clue',
        textFa: 'مسیر دقیق متادیتا در شبیه‌ساز: \`http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role\` است.',
        textEn: 'Exact metadata endpoint: `http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role`.'
      },
      {
        level: 3,
        titleFa: 'سطح ۳: راهنمای متدولوژی',
        titleEn: 'Level 3: Methodology',
        textFa: 'این آدرس را در فیلد URL فرم آزمایشگاه قرار داده و دکمه Fetch را کلیک نمایید.',
        textEn: 'Supply this target URL into the fetch input field.'
      },
      {
        level: 4,
        titleFa: 'سطح ۴: راهکار نهایی',
        titleEn: 'Level 4: Full Solution',
        textFa: 'واکشی این آدرس کلیدهای محرمانه و فلگ CH-FLAG{SSRF_CL0UD_M3TADATA_631} را برمی‌گرداند.',
        textEn: 'Fetching the metadata endpoint yields IAM keys and CH-FLAG{SSRF_CL0UD_M3TADATA_631}.'
      }
    ],
    validationRule: {
      type: 'exact_flag',
      flag: 'CH-FLAG{SSRF_CL0UD_M3TADATA_631}'
    },
    remediationFa: 'پیکربندی فایروال خروجی (Egress Filtering) برای مسدودسازی رنج‌های خصوصی و الزامی ساختن IMDSv2 با توکن تایید.'
  }
];

export function getLabById(id) {
  return LABS_DATA.find(l => l.id === id) || null;
}

export function getLabsByRank(rankNumber) {
  return LABS_DATA.filter(l => l.rank === rankNumber);
}
