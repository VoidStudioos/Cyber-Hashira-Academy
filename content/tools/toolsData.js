/* ==========================================================================
   CYBER HASHIRA ACADEMY — Professional Tool Academy Dataset
   Comprehensive guide and interactive command generator for 18 core security tools
   ========================================================================== */

export const TOOLS_DATA = [
  {
    id: 'burpsuite',
    name: 'Burp Suite',
    category: 'Proxy & Interception',
    descriptionFa: 'استاندارد پیشرو جهانی برای ممیزی، شنود و تست نفوذ دستی وب‌اپلیکیشن‌ها',
    descriptionEn: 'The leading platform for manual web application testing, interception, and vulnerability analysis',
    os: 'Linux / Windows / macOS',
    installCmd: 'Download from PortSwigger official website (Community/Pro)',
    officialUrl: 'https://portswigger.net/burp',
    basicUsage: 'تنظیم پروکسی مرورگر روی 127.0.0.1:8080 و نصب گواهینامه ریشه PortSwigger CA',
    workflowsFa: 'شنود ترافیک (Proxy) -> ارسال به Repeater برای دستکاری هدرها -> استفاده از Intruder برای تست پایداری -> اسکنر آسیب‌پذیری',
    workflowsEn: 'Intercept (Proxy) -> Send to Repeater for payload tampering -> Intruder for fuzzing -> Vulnerability Scanner',
    commonFlags: [
      { flag: 'Repeater (Ctrl+R)', desc: 'ارسال درخواست انتخاب‌شده به ماژول ریپیتر جهت تغییر مکرر پارامترها' },
      { flag: 'Intruder (Ctrl+I)', desc: 'ماژول اتوماسیون تزریق و فازینگ هوشمند اندپوینت‌ها' },
      { flag: 'Target Site Map', desc: 'نقشه کامل دامنه‌ها، مسیرها و فایل‌های مشاهده‌شده در طول نشست' }
    ],
    sampleOutput: `HTTP/1.1 200 OK\nServer: nginx/1.24.0\nContent-Type: application/json\nConnection: close\n\n{"status": "authenticated", "role": "admin"}`
  },
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'Network Scanner',
    descriptionFa: 'شناسایی میزبان‌ها، اسکن پورت‌ها و تشخیص سیستم‌عامل و نسخه‌های سرویس',
    descriptionEn: 'Network exploration tool and security / port scanner',
    os: 'Linux / Windows / macOS',
    installCmd: 'sudo apt install nmap',
    officialUrl: 'https://nmap.org',
    basicUsage: 'nmap -sV -sC -p- <TARGET_IP>',
    workflowsFa: 'اسکن سریع پورت‌های باز با -F -> اسکن کامل با بررسی سرویس (-sV) و اسکریپت‌های NSE (-sC)',
    workflowsEn: 'Fast scan (-F) -> Full port scan (-p-) -> Service & Version detection (-sV) -> Default NSE scripts (-sC)',
    commonFlags: [
      { flag: '-sS', desc: 'اسکن مخفی TCP SYN (Half-Open) بدون برقراری کامل اتصال' },
      { flag: '-sV', desc: 'بررسی نسخه‌های دقیق سرویس‌های در حال اجرا روی پورت‌های باز' },
      { flag: '-sC', desc: 'اجرای مجموعه اسکریپت‌های پیش‌فرض امنیتی Nmap Scripting Engine' },
      { flag: '-oN <file>', desc: 'ذخیره خروجی اسکن در قالب استاندارد متنی' }
    ],
    sampleOutput: `Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.local (192.168.1.50)\nPORT     STATE SERVICE VERSION\n22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp   open  http    nginx 1.18.0\n443/tcp  open  ssl/http nginx 1.18.0\nNmap done: 1 IP address (1 host up) scanned in 12.45 seconds`
  },
  {
    id: 'ffuf',
    name: 'ffuf',
    category: 'Fuzzing & Discovery',
    descriptionFa: 'ابزار بسیار سریع فازینگ وب با زبان Go برای کشف دایرکتوری‌ها، فایل‌ها و پارامترها',
    descriptionEn: 'Fast web fuzzer written in Go for directory, parameter, and vhost discovery',
    os: 'Linux / Windows / macOS',
    installCmd: 'go install github.com/ffuf/ffuf/v2@latest',
    officialUrl: 'https://github.com/ffuf/ffuf',
    basicUsage: 'ffuf -u https://target.com/FUZZ -w /path/to/wordlist.txt',
    workflowsFa: 'کشف دایرکتوری‌ها -> کشف پسوندهای حساس (.bak, .old, .env) -> کشف پارامترهای پنهان با -u target.com?FUZZ=test',
    workflowsEn: 'Directory brute-force -> Hidden file extension fuzzing (.env, .git) -> Parameter discovery',
    commonFlags: [
      { flag: '-w <wordlist>', desc: 'مشخص کردن مسیر فایل لیست کلمات' },
      { flag: '-mc 200,301', desc: 'فیلتر پاسخ‌ها صرفا بر اساس کدهای وضعیت مشخص' },
      { flag: '-fs <size>', desc: 'حذف پاسخ‌های دارای اندازه بایت یکسان (فیلتر نتایج False-Positive)' },
      { flag: '-t <threads>', desc: 'تعداد تردها و درخواست‌های همزمان (پیش‌فرض: 40)' }
    ],
    sampleOutput: `:: Method           : GET\n:: URL              : https://target.com/FUZZ\n:: Wordlist         : /opt/seclists/Discovery/Web-Content/common.txt\n\nadmin                   [Status: 301, Size: 178, Words: 8, Lines: 7]\napi                     [Status: 200, Size: 2450, Words: 320, Lines: 85]\nrobots.txt              [Status: 200, Size: 84, Words: 7, Lines: 4]`
  },
  {
    id: 'httpx',
    name: 'httpx',
    category: 'HTTP Probe',
    descriptionFa: 'بررسی وضعیت فعال بودن سرورهای وب، استخراج عنوان صفحه و فناوری‌ها با سرعت بالا',
    descriptionEn: 'Fast and multi-purpose HTTP toolkit allowing running multiple probes',
    os: 'Linux / Windows / macOS',
    installCmd: 'go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest',
    officialUrl: 'https://github.com/projectdiscovery/httpx',
    basicUsage: 'cat subdomains.txt | httpx -title -tech-detect -status-code',
    workflowsFa: 'دریافت خروجی ابزارهای Recon -> پایش وضعیت HTTP/HTTPS -> استخراج Status Code و Title',
    workflowsEn: 'Pipe subdomains from Subfinder -> probe live web servers -> extract titles & technology stack',
    commonFlags: [
      { flag: '-title', desc: 'استخراج عنوان تگ <title> صفحات' },
      { flag: '-tech-detect', desc: 'شناسایی فریم‌ورک‌ها و تکنولوژی‌های وب (Wappalyzer signatures)' },
      { flag: '-status-code', desc: 'نمایش کد وضعیت پاسخ سرور' }
    ],
    sampleOutput: `https://api.target.com [200] [FastAPI v0.95.0] [API Documentation]\nhttps://vpn.target.com [403] [Pulse Secure]\nhttps://target.com [200] [React, Nginx] [Enterprise Homepage]`
  },
  {
    id: 'nuclei',
    name: 'Nuclei',
    category: 'Vulnerability Scanner',
    descriptionFa: 'اسکنر آسیب‌پذیری مدرن و جامعه‌محور بر پایه تمپلیت‌های استاندارد YAML',
    descriptionEn: 'Fast and customizable vulnerability scanner based on simple YAML based DSL',
    os: 'Linux / Windows / macOS',
    installCmd: 'go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest',
    officialUrl: 'https://github.com/projectdiscovery/nuclei',
    basicUsage: 'nuclei -u https://target.com -t cves/ -severity critical,high',
    workflowsFa: 'اسکن سریع با تمپلیت‌های کشف اطلاعات -> اعتبارسنجی آسیب‌پذیری‌های CVE با درجه Critical و High',
    workflowsEn: 'Target URL input -> Run community templates for known CVEs & misconfigurations -> Output verified alerts',
    commonFlags: [
      { flag: '-t <templates>', desc: 'مسیر یا دسته‌بندی قالب‌های مورد نظر' },
      { flag: '-severity', desc: 'فیلتر بر اساس شدت آسیب‌پذیری (critical, high, medium, low, info)' },
      { flag: '-rate-limit', desc: 'محدودسازی نرخ درخواست‌ها جهت اجتناب از مسدودسازی WAF' }
    ],
    sampleOutput: `[CVE-2023-XXXX] [http] [critical] https://api.target.com/actuator/env [Git Secret Exposed]\n[cors-misconfig] [http] [medium] https://target.com/api/user [CORS Origin Reflection with Credentials]`
  },
  {
    id: 'subfinder',
    name: 'Subfinder',
    category: 'Passive Recon',
    descriptionFa: 'ابزار کشف غیرفعال (Passive) زیردامنه‌ها بدون ارسال مستقیم پکت به هدف',
    descriptionEn: 'Fast passive subdomain discovery tool that enumerates subdomains using public sources',
    os: 'Linux / Windows / macOS',
    installCmd: 'go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest',
    officialUrl: 'https://github.com/projectdiscovery/subfinder',
    basicUsage: 'subfinder -d target.com -o subdomains.txt',
    workflowsFa: 'کشف زیردامنه‌ها از Certificate Transparency و Shodan -> ارسال خروجی به httpx برای فیلتر دامنه‌های زنده',
    workflowsEn: 'Query dozens of passive sources (VirusTotal, Shodan, Censys, CT Logs) -> Save clean host list',
    commonFlags: [
      { flag: '-d <domain>', desc: 'نام دامنه اصلی هدف' },
      { flag: '-all', desc: 'استفاده از تمامی منابع و سرویس‌های فعال' },
      { flag: '-silent', desc: 'ارائه خروجی تمیز برای ارسال از طریق پایپ‌لاین به ابزارهای دیگر' }
    ],
    sampleOutput: `api.target.com\nauth.target.com\ndev-stage.target.com\nmail.target.com\nvpn.target.com`
  },
  {
    id: 'sqlmap',
    name: 'sqlmap',
    category: 'Database Audit',
    descriptionFa: 'ابزار پیشرفته اتوماسیون کشف و بهره‌برداری از آسیب‌پذیری‌های تزریق به پایگاه داده (SQLi)',
    descriptionEn: 'Automatic SQL injection and database takeover tool',
    os: 'Linux / Windows / macOS',
    installCmd: 'sudo apt install sqlmap (or clone from GitHub)',
    officialUrl: 'https://sqlmap.org',
    basicUsage: 'sqlmap -u "https://target.com/item.php?id=1" --batch --dbs',
    workflowsFa: 'شناسایی دیتابیس -> استخراج نام دیتابیس‌ها (--dbs) -> استخراج جداول (--tables) -> استخراج ستون‌ها و داده‌ها',
    workflowsEn: 'Identify DBMS -> Enumerate databases (--dbs) -> Enumerate tables (-D db --tables) -> Dump columns',
    commonFlags: [
      { flag: '--dbs', desc: 'استخراج نام تمامی پایگاه‌های داده در دسترس' },
      { flag: '--batch', desc: 'اجرای خودکار بدون توقف برای سوالات تعاملی کاربر' },
      { flag: '--risk 3 --level 5', desc: 'حداکثر سطح تست و ارزیابی پی‌لودهای پیچیده' }
    ],
    sampleOutput: `[INFO] testing 'AND boolean-based blind - WHERE or HAVING clause'\n[INFO] GET parameter 'id' is vulnerable. DBMS: PostgreSQL\navailable databases [3]:\n[*] information_schema\n[*] public\n[*] secret_app_db`
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'Traffic Analysis',
    descriptionFa: 'تحلیل‌گر پیشگام بسته‌های شبکه در سطح عمیق برای مهندسی معکوس پروتکل‌ها و مانیتورینگ',
    descriptionEn: 'World foremost network protocol analyzer for deep inspection',
    os: 'Linux / Windows / macOS',
    installCmd: 'sudo apt install wireshark',
    officialUrl: 'https://www.wireshark.org',
    basicUsage: 'wireshark -i eth0 -k',
    workflowsFa: 'ضبط پکت‌ها -> اعمال فیلتر نمایشی (Display Filter) -> دنبال کردن جریان TCP (Follow Stream)',
    workflowsEn: 'Capture live packets -> Apply display filters -> Follow TCP stream to inspect raw payload',
    commonFlags: [
      { flag: 'http', desc: 'فیلتر تمامی بسته‌های مربوط به پروتکل ناامن HTTP' },
      { flag: 'tcp.flags.syn==1', desc: 'فیلتر پکت‌های درخواست آغاز اتصال TCP' },
      { flag: 'ip.addr == X.X.X.X', desc: 'فیلتر تمامی بسته‌های ورودی یا خروجی از یک آدرس IP مشخص' }
    ],
    sampleOutput: `No.   Time      Source        Destination   Protocol  Length  Info\n1     0.000000  192.168.1.10  93.184.216.34 TCP       74      54321 → 80 [SYN] Seq=0\n2     0.021004  93.184.216.34 192.168.1.10  TCP       74      80 → 54321 [SYN, ACK] Seq=0 Ack=1`
  },
  {
    id: 'semgrep',
    name: 'Semgrep',
    category: 'Source Code Audit',
    descriptionFa: 'موتور سریع تحلیل ایستای سورس کد (SAST) برای کشف باگ‌های امنیتی و الگوهای ناامن',
    descriptionEn: 'Fast, lightweight static analysis engine for finding bugs and enforcing code standards',
    os: 'Linux / macOS / Windows',
    installCmd: 'pip install semgrep',
    officialUrl: 'https://semgrep.dev',
    basicUsage: 'semgrep --config p/security-audit .',
    workflowsFa: 'اسکن کامل کد مخزن -> بررسی نتایج با Ruleهای استاندارد OWASP -> اعتبارسنجی دستی False-Positives',
    workflowsEn: 'Scan repository -> Apply OWASP top 10 rulesets -> Filter true positive taint sinks',
    commonFlags: [
      { flag: '--config p/default', desc: 'استفاده از مجموعه قوانین پیش‌فرض امنیتی Semgrep' },
      { flag: '--json', desc: 'ارائه خروجی ساختاریافته در قالب JSON برای یکپارچه‌سازی CI/CD' }
    ],
    sampleOutput: `rule: python.django.security.injection.sql.raw-sql-format\nmessage: Detected formatted string in raw SQL query. Use parameterized query instead.\npath: src/views.py:42\n  42 | cursor.execute(f"SELECT * FROM users WHERE name = '{name}'")`
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'API Testing',
    descriptionFa: 'پلتفرم جامع برای توسعه، مستندسازی و تست دستی امنیت اندپوینت‌های REST و GraphQL',
    descriptionEn: 'Comprehensive platform for building and testing REST and GraphQL APIs',
    os: 'Linux / Windows / macOS',
    installCmd: 'Download from postman.com',
    officialUrl: 'https://www.postman.com',
    basicUsage: 'ایجاد مجموعه درخواست‌ها (Collection) و تست هدرهای احراز هویت و توکن‌های Bearer',
    workflowsFa: 'ایمپورت مستندات OpenAPI / Swagger -> تست متدهای مختلف HTTP -> تست BOLA با تغییر شناسه‌ها در محیط‌های مجزا',
    workflowsEn: 'Import Swagger docs -> Configure auth environment variables -> Send mutated API requests',
    commonFlags: [
      { flag: 'Pre-request Script', desc: 'اسکریپت‌های قبل از ارسال درخواست برای محاسبه هش، توکن یا امضا' },
      { flag: 'Environment Variables', desc: 'مدیریت پویا متغیرهای محیطی نظیر {{base_url}} و {{token}}' }
    ],
    sampleOutput: `Status: 200 OK | Time: 120ms | Size: 1.4 KB\n{\n  "data": { "userId": "101", "balance": 45000 }\n}`
  },
  { id: 'zap', name: 'OWASP ZAP', category: 'Web Scanner', descriptionFa: 'اسکنر خودکار و پروکسی متن‌باز بنیاد OWASP برای ممیزی اپلیکیشن‌های وب', descriptionEn: 'Open-source web app security scanner', os: 'Cross-platform', officialUrl: 'https://www.zaproxy.org' },
  { id: 'amass', name: 'OWASP Amass', category: 'Reconnaissance', descriptionFa: 'ترسیم عمیق سطح حمله شبکه و نگاشت دارایی‌های سازمانی از طریق OSINT', descriptionEn: 'In-depth attack surface mapping and asset discovery', os: 'Cross-platform', officialUrl: 'https://github.com/owasp-amass/amass' },
  { id: 'katana', name: 'Katana', category: 'Crawler', descriptionFa: 'خزنده‌ وب مدرن نسل جدید با پشتیبانی از رندر کامل جاوااسکریپت و بدون سردرگمی', descriptionEn: 'Next-generation web crawler with headless browser support', os: 'Cross-platform', officialUrl: 'https://github.com/projectdiscovery/katana' },
  { id: 'gau', name: 'gau (GetAllUrls)', category: 'URL Discovery', descriptionFa: 'استخراج سریع تمامی آدرس‌های آرشیو شده یک دامنه از Wayback Machine، AlienVault و CommonCrawl', descriptionEn: 'Fetch known URLs from Wayback Machine, AlienVault, Common Crawl', os: 'Cross-platform', officialUrl: 'https://github.com/lc/gau' },
  { id: 'waybackurls', name: 'waybackurls', category: 'Reconnaissance', descriptionFa: 'واکشی تاریخچه تمام URLهای ثبت‌شده در وب از سال‌های گذشته', descriptionEn: 'Fetch all URLs that the Wayback Machine knows about for a domain', os: 'Cross-platform', officialUrl: 'https://github.com/tomnomnom/waybackurls' },
  { id: 'dalfox', name: 'Dalfox', category: 'XSS Scanner', descriptionFa: 'اسکنر و تحلیل‌گر تخصصی برای اعتبارسنجی هوشمند آسیب‌پذیری‌های XSS و تحلیل سینک‌های DOM', descriptionEn: 'Parameter analysis and XSS scanner engine', os: 'Cross-platform', officialUrl: 'https://github.com/hahwul/dalfox' },
  { id: 'testssl', name: 'testssl.sh', category: 'TLS / SSL Audit', descriptionFa: 'اسکریپت خط فرمان برای ارزیابی جامع رمزنگاری TLS/SSL و آسیب‌پذیری‌های پروتکل (Heartbleed, POODLE)', descriptionEn: 'Testing TLS/SSL encryption and vulnerabilities', os: 'Linux / Unix', officialUrl: 'https://testssl.sh' },
  { id: 'docker', name: 'Docker', category: 'Lab Isolation', descriptionFa: 'جداسازی و اجرای امن محیط‌های آسیب‌پذیر محلی (Juice Shop, DVWA) در کانتینرهای ایزوله', descriptionEn: 'Container platform for hosting isolated vulnerable lab environments', os: 'Cross-platform', officialUrl: 'https://www.docker.com' }
];

export function getToolById(id) {
  return TOOLS_DATA.find(t => t.id === id) || null;
}
