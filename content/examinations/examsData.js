/* ==========================================================================
   CYBER HASHIRA ACADEMY — Official Examination Question Banks & Engines
   Timed assessments, randomized order, code analysis & scenario evaluations
   Minimum passing score: 80% (Mandated by Specification 9 & 10)
   ========================================================================== */

export const EXAMS_DATA = [
  {
    id: 'exam_rank1_novice_qual',
    rank: 1,
    titleFa: 'آزمون رسمی احراز صلاحیت سطح ۱: مبانی شبکه و وب (Novice Qualification)',
    titleEn: 'Rank 1 Official Qualification Exam: Networking & Web Basics',
    timeLimitMinutes: 20,
    passingScore: 80,
    descriptionFa: 'سنجش جامع دانش فنی در خصوص پشته پروتکل TCP/IP، هدرهای HTTP، سیستم‌عامل لینوکس و مبانی وب',
    descriptionEn: 'Rigorous assessment on TCP/IP stack, HTTP headers, Linux administration and web fundamentals',
    questions: [
      {
        id: 'q1_1',
        type: 'multiple_choice',
        questionFa: 'در پروتکل TCP، هنگامی که کلاینت بسته اولیه SYN را ارسال می‌کند و سرور پاسخ RST را برمی‌گرداند، این رفتار بیانگر چیست؟',
        questionEn: 'In TCP protocol, if the client sends a SYN packet and receives a RST from the target port, what does this indicate?',
        options: [
          'پورت باز است و منتظر بسته ACK می‌باشد',
          'پورت بسته است و هیچ پردازه‌ای روی آن در حال گوش دادن نیست',
          'پکت توسط فایروال به صورت خاموش دراپ (Drop) شده است',
          'ارتباط لایه TLS با موفقیت برقرار شده است'
        ],
        correctIndex: 1,
        explanationFa: 'هنگامی که سوکت در سیستم‌عامل مقصد باز نباشد، هسته لینوکس یا ویندوز پکت با پرچم RST-ACK ارسال کرده و اتصال را فورا ریست می‌کند.'
      },
      {
        id: 'q1_2',
        type: 'scenario_analysis',
        questionFa: 'یک مهندس امنیت هدر زیر را در پاسخ سرور مشاهده می‌کند:\n`Location: /home.php?user=admin%0d%0aSet-Cookie: session=hacked`\nکدام آسیب‌پذیری رخ داده است؟',
        questionEn: 'A security engineer discovers: Location: /home.php?user=admin%0d%0aSet-Cookie: session=hacked. Which flaw is present?',
        options: [
          'تزریق دستورات سیستم‌عامل (Command Injection)',
          'تزریق هدر پروتکل HTTP (CRLF Injection / HTTP Response Splitting)',
          'آلودگی پروتوتایپ (Prototype Pollution)',
          'شکست در الگوریتم هش SHA-256'
        ],
        correctIndex: 1,
        explanationFa: 'کاراکترهای %0d%0a معرف کدهای اسکی \\r\\n (CRLF) هستند که به مهاجم اجازه افزودن هدر جدید نظیر Set-Cookie به پاسخ را داده‌اند.'
      },
      {
        id: 'q1_3',
        type: 'code_analysis',
        questionFa: 'در خط فرمان لینوکس، اجرای دستور `chmod 750 script.sh` چه دسترسی‌هایی به ترتیب برای مالک (Owner)، گروه (Group) و دیگران (Others) ایجاد می‌کند؟',
        questionEn: 'In Linux CLI, what permissions does `chmod 750 script.sh` assign to Owner, Group, and Others?',
        options: [
          'مالک rwx، گروه r-x، دیگران هیچ (---)',
          'مالک r-x، گروه rw-، دیگران rwx',
          'مالک rwx، گروه rwx، دیگران r-x',
          'مالک rw-، گروه r--، دیگران r--'
        ],
        correctIndex: 0,
        explanationFa: 'عدد 7 = rwx (4+2+1)، عدد 5 = r-x (4+0+1) و عدد 0 = بدون هیچ دسترسی (---) می‌باشد.'
      },
      {
        id: 'q1_4',
        type: 'multiple_choice',
        questionFa: 'کدام متد HTTP ذاتا هموتوان (Idempotent) بوده اما امن (Safe) نیست؟',
        questionEn: 'Which HTTP method is inherently idempotent but NOT safe?',
        options: [
          'GET',
          'DELETE',
          'POST',
          'CONNECT'
        ],
        correctIndex: 1,
        explanationFa: 'متد DELETE وضعیت منبع را تغییر می‌دهد (Unsafe)، اما تکرار اجرای آن برای یک شناسه خاص وضعیت سرور را تغییر مضاعف نمی‌دهد (Idempotent).'
      },
      {
        id: 'q1_5',
        type: 'true_false',
        questionFa: 'در پروتکل DNS، رکوردهای A برای نگاشت نام دامنه به آدرس IPv6 به کار می‌روند.',
        questionEn: 'In DNS protocol, A records map domain names to IPv6 addresses.',
        options: [
          'درست (True)',
          'نادرست (False)'
        ],
        correctIndex: 1,
        explanationFa: 'رکوردهای A برای IPv4 هستند؛ برای IPv6 از رکوردهای AAAA (چهارگانه A) استفاده می‌شود.'
      }
    ]
  },
  {
    id: 'exam_rank2_apprentice_qual',
    rank: 2,
    titleFa: 'آزمون رسمی احراز صلاحیت سطح ۲: معماری وب و احراز هویت (Apprentice Qualification)',
    titleEn: 'Rank 2 Official Qualification Exam: Web Architecture & Sessions',
    timeLimitMinutes: 25,
    passingScore: 80,
    descriptionFa: 'ارزیابی تخصصی سیاست مبدا یکسان (SOP)، کوکی‌ها، پرچم‌های امنیتی و معماری REST APIs',
    descriptionEn: 'Rigorous assessment on Same-Origin Policy, cookies, security flags, and REST APIs',
    questions: [
      {
        id: 'q2_1',
        type: 'multiple_choice',
        questionFa: 'کدام پیکربندی هدرهای CORS به مهاجم خارجی در دامنه evil.com اجازه خواندن پاسخ‌های احراز هویت‌شده کاربر را می‌دهد؟',
        questionEn: 'Which CORS configuration allows an external attacker at evil.com to read authenticated responses?',
        options: [
          'Access-Control-Allow-Origin: * به همراه Access-Control-Allow-Credentials: false',
          'Access-Control-Allow-Origin: https://evil.com به همراه Access-Control-Allow-Credentials: true',
          'Access-Control-Allow-Methods: GET, POST',
          'Access-Control-Max-Age: 86400'
        ],
        correctIndex: 1,
        explanationFa: 'انعکاس صریح دامنه مهاجم در هدر Allow-Origin توأم با Allow-Credentials: true مرزهای SOP مرورگر را خنثی ساخته و اجازه سرقت اطلاعات را صادر می‌کند.'
      },
      {
        id: 'q2_2',
        type: 'multiple_choice',
        questionFa: 'اگر یک کوکی با پرچم `SameSite=Strict` تنظیم شده باشد، رفتار مرورگر هنگام کلیک کاربر روی یک لینک در سایت خارجی به سمت سایت مقصد چگونه است؟',
        questionEn: 'If a cookie is configured with `SameSite=Strict`, how does the browser handle a top-level link click from an external site?',
        options: [
          'کوکی ارسال می‌شود چون درخواست با متد GET است',
          'کوکی تحت هیچ شرایطی در ناوبری بین سایتی ارسال نخواهد شد',
          'تنها در صورت تایید پیام پاپ‌آپ ارسال می‌شود',
          'فقط در کانال‌های HTTP بدون رمزنگاری ارسال می‌شود'
        ],
        correctIndex: 1,
        explanationFa: 'در حالت Strict، کوکی در هیچ درخواست بین‌سایتی حتی در ناوبری ساده سطح بالا (Top-level Navigation GET) ارسال نمی‌شود.'
      },
      {
        id: 'q2_3',
        type: 'scenario_analysis',
        questionFa: 'یک برنامه پس از لاگین موفق کاربر، شناسه Session ID جدیدی تولید نکرده و همان شناسه تولیدشده در صفحه لاگین اولیه را ادامه می‌دهد. این آسیب‌پذیری چه نام دارد؟',
        questionEn: 'An application fails to issue a new Session ID upon authentication, continuing with the pre-auth session. What is this flaw?',
        options: [
          'Session Fixation',
          'Cross-Site Request Forgery (CSRF)',
          'SQL Injection',
          'Remote File Inclusion'
        ],
        correctIndex: 0,
        explanationFa: 'این آسیب‌پذیری تثبیت نشست (Session Fixation) نام دارد و به مهاجم اجازه می‌دهد شناسه‌ای از پیش تعیین‌شده را به قربانی تحمیل کند.'
      },
      {
        id: 'q2_4',
        type: 'code_analysis',
        questionFa: 'در هدر CSP زیر:\n`default-src \'self\'; script-src \'self\' \'unsafe-inline\';`\nآسیب‌پذیری اصلی چیست؟',
        questionEn: 'In the CSP header: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; what is the primary risk?',
        options: [
          'سایت قادر به بارگذاری تصاویر نخواهد بود',
          'مجوز \'unsafe-inline\' محافظت در برابر حملات XSS را به شدت تضعیف کرده و اجرای اسکریپت‌های درون‌صفحه‌ای را مجاز می‌سازد',
          'تمام اتصالات HTTPS مسدود می‌شوند',
          'کوکی‌های HttpOnly غیرفعال می‌شوند'
        ],
        correctIndex: 1,
        explanationFa: 'کلیدواژه unsafe-inline به اسکریپت‌های درون تگ‌های HTML اجازه اجرا داده و کارایی اصلی CSP در مهار XSS را از بین می‌برد.'
      },
      {
        id: 'q2_5',
        type: 'true_false',
        questionFa: 'پرچم HttpOnly روی یک کوکی مانع از ارسال آن کوکی در حملات جعل درخواست بین سایتی (CSRF) می‌شود.',
        questionEn: 'The HttpOnly cookie flag prevents the cookie from being transmitted in CSRF attacks.',
        options: [
          'درست (True)',
          'نادرست (False)'
        ],
        correctIndex: 1,
        explanationFa: 'نادرست است. پرچم HttpOnly فقط دسترسی کدهای جاوااسکریپت به کوکی را مسدود می‌کند. در حملات CSRF مرورگر کوکی را به صورت خودکار در درخواست ارسال می‌کند؛ دفاع در برابر CSRF نیازمند SameSite یا Anti-CSRF Token است.'
      }
    ]
  },
  {
    id: 'exam_rank3_practitioner_qual',
    rank: 3,
    titleFa: 'آزمون رسمی احراز صلاحیت سطح ۳: OWASP Top 10 و تست نفوذ وب (Practitioner Qualification)',
    titleEn: 'Rank 3 Official Qualification Exam: OWASP Top 10 & AppSec',
    timeLimitMinutes: 30,
    passingScore: 80,
    descriptionFa: 'سنجش عمیق تزریق SQL، انواع XSS، آسیب‌پذیری‌های کنترل دسترسی IDOR و متدولوژی تست',
    descriptionEn: 'In-depth assessment on SQL Injection, XSS mechanics, IDOR / BOLA and testing methodologies',
    questions: [
      {
        id: 'q3_1',
        type: 'code_analysis',
        questionFa: 'کد زیر در پایتون نوشته شده است:\n`cursor.execute("SELECT * FROM items WHERE name = \'%s\'" % item_name)`\nآیا این کد در برابر SQL Injection ایمن است؟',
        questionEn: 'Python code: cursor.execute("SELECT * FROM items WHERE name = \'%s\'" % item_name). Is this safe from SQLi?',
        options: [
          'بله، چون از تابع execute دیتابیس استفاده شده است',
          'خیر، چون از عملگر قالب‌بندی رشته پایتون (%) پیش از ارسال به دیتابیس استفاده شده و پارامتریزه واقعی نیست',
          'بله، چون مقادیر رشته‌ای در کوتیشن قرار گرفته‌اند',
          'تنها در صورتی ایمن است که دیتابیس PostgreSQL باشد'
        ],
        correctIndex: 1,
        explanationFa: 'استفاده از عملگر % پایتون باعث الحاق رشته‌ای در حافظه برنامه می‌شود. پارامتریزه واقعی نیازمند ارسال مقادیر به عنوان تاپل در آرگومان دوم است: execute(query, (item_name,))'
      },
      {
        id: 'q3_2',
        type: 'multiple_choice',
        questionFa: 'کدام مورد تفاوت اصلی میان Reflected XSS و DOM-based XSS را بیان می‌کند؟',
        questionEn: 'What is the primary difference between Reflected XSS and DOM-based XSS?',
        options: [
          'در Reflected XSS پی‌لود مخرب در پاسخ دریافتی از سرور وجود دارد، در حالی که در DOM XSS پی‌لود تماما در کلاینت توسط اسکریپت از Source به Sink منتقل می‌شود',
          'DOM XSS تنها در مرورگر فایرفاکس اجرا می‌شود',
          'Reflected XSS نیاز به جاوااسکریپت ندارد',
          'هیچ تفاوتی ندارند و نام‌های مستعار یکدیگرند'
        ],
        correctIndex: 0,
        explanationFa: 'در DOM-based XSS، پاسخ خام سرور ممکن است فاقد هرگونه کد مخرب باشد و پردازش ناامن ورودی در کدهای جاوااسکریپت کلاینت (DOM Sink) رخ می‌دهد.'
      },
      {
        id: 'q3_3',
        type: 'scenario_analysis',
        questionFa: 'در یک تست نفوذ وب، کاربر A می‌تواند با تغییر شناسه در درخواست `DELETE /api/v1/photos/402` تصویر کاربر B را حذف نماید، در حالی که احراز هویت کاملا برقرار است. این نقص امنیتی چه نام دارد؟',
        questionEn: 'User A can delete User B\'s photo via DELETE /api/v1/photos/402 despite proper authentication. What is this flaw?',
        options: [
          'Broken Object Level Authorization (BOLA / IDOR)',
          'SQL Injection',
          'Cross-Site Scripting (XSS)',
          'Server-Side Request Forgery (SSRF)'
        ],
        correctIndex: 0,
        explanationFa: 'عدم بررسی مالکیت شیء در سطح کنترل دسترسی (BOLA/IDOR) به کاربر اجازه می‌دهد اشیاء متعلق به دیگران را دستکاری کند.'
      },
      {
        id: 'q3_4',
        type: 'multiple_choice',
        questionFa: 'برای دفاع قطعی در برابر تزریق SQL، کدام رویکرد استاندارد طلایی (Gold Standard) محسوب می‌شود؟',
        questionEn: 'Which approach is considered the gold standard for absolute defense against SQL Injection?',
        options: [
          'فیلتر کردن کلمات کلیدی نظیر SELECT و UNION',
          'استفاده از Prepared Statements با پارامترهای مقید (Parameterized Queries)',
          'تبدیل کاراکترهای تک کوتیشن به دابل کوتیشن',
          'استفاده از پروتکل HTTPS'
        ],
        correctIndex: 1,
        explanationFa: 'کوئری‌های پارامتریزه ساختار گرامری را پیش از دریافت داده کامپایل می‌کنند و ورودی کاربر نمی‌تواند منطق کوئری را تغییر دهد.'
      },
      {
        id: 'q3_5',
        type: 'multiple_choice',
        questionFa: 'در حمله Blind SQL Injection مبتنی بر زمان (Time-Based)، پژوهشگر چگونه از درستی حدس کاراکتر اطمینان می‌یابد؟',
        questionEn: 'In Time-Based Blind SQLi, how does the researcher confirm a correct character guess?',
        options: [
          'بررسی زمان تاخیر پاسخ سرور (مثلا با توابع pg_sleep یا SLEEP)',
          'مشاهده پیام خطای ۵۰۰',
          'بررسی اندازه بایت‌های HTML بازگشتی',
          'استفاده از گواهینامه معتبر SSL'
        ],
        correctIndex: 0,
        explanationFa: 'در Time-based Blind، در صورت صحیح بودن شرط، سرور فراخوانی تاخیر زمانی انجام می‌دهد و تست‌کننده با اندازه‌گیری زمان پاسخ نتیجه را کشف می‌کند.'
      }
    ]
  }
];

export function getExamById(id) {
  return EXAMS_DATA.find(e => e.id === id) || null;
}

export function getExamsByRank(rankNumber) {
  return EXAMS_DATA.filter(e => e.rank === rankNumber);
}
