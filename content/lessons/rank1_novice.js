/* ==========================================================================
   CYBER HASHIRA ACADEMY — Rank 1: Novice Lessons
   In-depth, technically rigorous lessons adhering to the 15-point LMS standard
   ========================================================================== */

export const NOVICE_LESSONS = [
  {
    id: 'lesson_tcp_ip_model',
    rank: 1,
    moduleId: 'mod_net_foundations',
    titleFa: 'پروتکل TCP/IP و مدل لایه‌ای ارتباطات شبکه',
    titleEn: 'The TCP/IP Protocol Suite & Network Layer Architecture',
    estimatedMinutes: 45,
    prerequisites: ['مبانی کار با سیستم‌عامل (Basic OS Literacy)'],
    objectivesFa: [
      'درک تمایز میان مدل ۴ لایه‌ای TCP/IP و مدل ۷ لایه‌ای OSI',
      'تحلیل دقیق فرآیند دست‌تکانی سه‌مرحله‌ای (TCP 3-Way Handshake) و پرچم‌های SYN، ACK، FIN، RST',
      'بررسی ساختار هدر IP و پکت‌های شبکه در مانیتورینگ امنیتی'
    ],
    objectivesEn: [
      'Understand the distinction between the 4-layer TCP/IP model and the 7-layer OSI model',
      'Analyze the TCP 3-Way Handshake mechanism and flags (SYN, ACK, FIN, RST)',
      'Inspect IP header structures and network packet encapsulation for security analysis'
    ],
    terminology: [
      { term: 'Encapsulation', defFa: 'فرآیند بسته‌بندی داده‌ها در لایه‌های مختلف با افزودن هدرها و تریلرهای مربوطه' },
      { term: 'SYN Flood', defFa: 'حمله انکار سرویس مبتنی بر ارسال انبوه پکت‌های SYN بدون تکمیل فرآیند ۳-مرحله‌ای' },
      { term: 'MSS (Maximum Segment Size)', defFa: 'حداکثر حجم داده‌ای که در یک سگمنت TCP بدون تکه‌تکه شدن منتقل می‌شود' }
    ],
    contentFa: `
### ۱. ساختار لایه‌ای پروتکل TCP/IP
اینترنت و تمامی شبکه‌های تحت وب مدرن بر پایه پشته پروتکل TCP/IP کار می‌کنند. برخلاف مدل مفهومی ۷ لایه‌ای OSI، مدل کاربردی TCP/IP از ۴ لایه اصلی تشکیل شده است:
1. **لایه کاربرد (Application Layer):** پروتکل‌های سطح بالا نظیر HTTP، HTTPS، DNS، SSH، SMTP.
2. **لایه انتقال (Transport Layer):** ایجاد ارتباط انتها به انتها (End-to-End) بین پردازه‌ها با پروتکل‌های TCP (اتصال‌گرا و قابل اعتماد) یا UDP (بدون اتصال و پرسرعت).
3. **لایه اینترنت (Internet Layer):** مسیریابی بسته‌ها در شبکه با استفاده از آدرس‌های IP (IPv4 و IPv6) و پروتکل‌های کمکی مثل ICMP و ARP.
4. **لایه دسترسی شبکه (Network Access / Link Layer):** انتقال فیزیکی فریم‌ها روی کابل‌های اترنت یا امواج وای‌فای با استفاده از آدرس‌های MAC.

### ۲. مکانیزم دست‌تکانی سه‌مرحله‌ای (TCP 3-Way Handshake)
پیش از آنکه کلاینت بتواند حتی یک بایت درخواست HTTP ارسال کند، باید یک سوکت ارتباطی پایدار از طریق Handshake شکل گیرد:
- **مرحله ۱ (SYN):** کلاینت پکت با پرچم \`SYN=1\` و شماره ترتیب تصادفی اولیه (ISN) ارسال می‌کند: \`Seq = X\`.
- **مرحله ۲ (SYN-ACK):** سرور دریافت درخواست را تایید کرده (\`Ack = X + 1\`) و شماره ترتیب اولیه خود را اعلام می‌دارد: \`Seq = Y, SYN=1, ACK=1\`.
- **مرحله ۳ (ACK):** کلاینت تایید نهایی را ارسال می‌کند (\`Ack = Y + 1, Seq = X + 1\`). اتصال اکنون در وضعیت **ESTABLISHED** قرار دارد.
    `,
    diagram: `
Client                               Server
  |                                    |
  | ------------ [SYN, Seq=X] -------> | (State: SYN_RCVD)
  |                                    |
  | <---- [SYN-ACK, Ack=X+1, Seq=Y] -- |
  |                                    |
  | ------- [ACK, Ack=Y+1, Seq=X+1] -> | (State: ESTABLISHED)
    `,
    codeSnippet: `
# بررسی دست‌تکانی و پرچم‌های پکت با پایتون و Scapy
from scapy.all import IP, TCP, sr1

target_ip = "192.168.1.100"
target_port = 80

# ایجاد پکت SYN سفارشی
syn_packet = IP(dst=target_ip)/TCP(dport=target_port, flags="S", seq=1000)
response = sr1(syn_packet, timeout=2, verbose=0)

if response and response.haslayer(TCP):
    tcp_layer = response.getlayer(TCP)
    if tcp_layer.flags == 0x12: # SYN + ACK (0x02 | 0x10)
        print(f"[+] پورت {target_port} باز است (SYN-ACK دریافت شد)")
    elif tcp_layer.flags == 0x14: # RST + ACK
        print(f"[-] پورت {target_port} بسته است (RST دریافت شد)")
    `,
    securityScenario: `
**سناریوی واقعی حمله:** یک مهاجم با بهره‌گیری از ضعف در صف ذخیره اتصالات نیمه‌باز (Backlog Queue)، اقدام به ارسال مداوم پکت‌های SYN با آدرس‌های فرستنده جعلی (Spoofed IP) می‌نماید. سیستم‌عامل قربانی منابع حافظه را برای حفظ وضعیت SYN_RCVD نگه می‌دارد تا سرور دچار اختلال کامل شود (SYN Flood Attack).
**روش کشف و مهار:** فعال‌سازی مکانیزم **SYN Cookies** در هسته لینوکس (\`net.ipv4.tcp_syncookies = 1\`) مانع از تخصیص حافظه در جدول تا زمان دریافت پاسخ معتبر ACK می‌شود.
    `,
    commonMistakes: [
      'تصور اینکه پکت‌های UDP دارای تضمین تحویل یا شماره ترتیب هستند.',
      'اشتباه گرفتن آدرس MAC (لایه ۲) با آدرس IP (لایه ۳) در مسیریابی اینترنتی.',
      'عدم بررسی پرچم RST هنگام اسکن پورت‌ها و فرض اینکه پورت حتما فیلتر شده است.'
    ],
    defensiveRecommendations: [
      'پیکربندی فایروال‌های پیشرفته (Stateful Firewalls) جهت قطع پکت‌های خارج از وضعیت اتصال.',
      'محدودسازی نرخ اتصالات جدید TCP با ماژول iptables یا nftables.',
      'پایش ترافیک با Wireshark یا Zeek جهت شناسایی پکت‌های ناهنجار با پرچم‌های غیرمعمول نظیر Xmas Scan (FIN+PSH+URG).'
    ],
    knowledgeCheck: [
      {
        question: 'در مرحله دوم دست‌تکانی سه‌مرحله‌ای TCP، کدام پرچم‌ها فعال (Set) هستند؟',
        options: [
          'تنها پرچم SYN',
          'پرچم‌های SYN و ACK',
          'پرچم‌های ACK و RST',
          'پرچم FIN'
        ],
        correctIndex: 1,
        explanation: 'در پاسخ به درخواست SYN کلاینت، سرور هر دو پرچم SYN (برای شروع شماره‌گذاری خود) و ACK (برای تایید پکت دریافتی) را به صورت همزمان ارسال می‌کند.'
      },
      {
        question: 'کدام مکانیزم هسته سیستم‌عامل مانع از تحلیل حافظه در حملات SYN Flood می‌شود؟',
        options: [
          'DNSSEC',
          'SYN Cookies',
          'Path MTU Discovery',
          'ARP Spoofing'
        ],
        correctIndex: 1,
        explanation: 'تکنیک SYN Cookies با کدگذاری مشخصات نشست درون شماره ترتیب اولیه (ISN)، نیاز به تخصیص حافظه در حالت نیمه‌باز را برطرف می‌کند.'
      }
    ],
    practicalExercises: [
      'یک ترمینال لینوکس باز کرده و با دستور `ss -tna` وضعیت اتصالات TCP جاری سیستم خود را مشاهده کنید.',
      'ابزار Wireshark یا tcpdump را اجرا کرده و با فرمان `curl -I http://example.com` جریان ۳-way handshake را به طور زنده ضبط و فیلتر کنید (`tcp.flags.syn == 1`).'
    ],
    references: [
      { title: 'RFC 793 - Transmission Control Protocol Specification', url: 'https://datatracker.ietf.org/doc/html/rfc793' },
      { title: 'Wireshark User Guide - TCP Analysis Flags', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' }
    ],
    completionCriteria: 'مطالعه کامل متن، پاسخ صحیح به آزمون‌های سریع و اجرای مانیتورینگ زنده دست‌تکانی در ترمینال.'
  },
  {
    id: 'lesson_http_internals',
    rank: 1,
    moduleId: 'mod_net_foundations',
    titleFa: 'آناتومی پروتکل HTTP و هدرهای امنیتی',
    titleEn: 'HTTP Protocol Internals & Request/Response Anatomy',
    estimatedMinutes: 50,
    prerequisites: ['lesson_tcp_ip_model'],
    objectivesFa: [
      'کالبدشکافی متدهای HTTP (GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD)',
      'تحلیل کد وضعیت‌های پروتکل (2xx, 3xx, 4xx, 5xx) و پیامدهای امنیتی آنها',
      'درک نقش هدرهای بحرانی نظیر Host, User-Agent, Content-Type, Content-Length'
    ],
    objectivesEn: [
      'Examine standard HTTP methods and their idempotency and safety characteristics',
      'Analyze HTTP response status codes and security implications',
      'Understand essential request and response headers (Host, Content-Type, Transfer-Encoding)'
    ],
    terminology: [
      { term: 'Idempotence (هموتوانی)', defFa: 'خاصیتی در متدهای HTTP که تکرار اجرای یک متد تاثیری افزون بر اجرای نخست بر وضعیت سرور ندارد (مانند GET, PUT, DELETE)' },
      { term: 'CRLF (\\r\\n)', defFa: 'کاراکترهای Carriage Return و Line Feed که جداکننده خطوط هدر در پروتکل متنی HTTP/1.1 هستند' }
    ],
    contentFa: `
### ۱. ساختار درخواست پروتکل HTTP/1.1
پروتکل HTTP یک پروتکل متن-محور بر پایه معماری درخواست/پاسخ (Request/Response) است. هر درخواست خام شامل سه بخش کلیدی است:
1. **Request Line:** شامل متد HTTP، مسیر منبع (Path) و نسخه پروتکل (مثال: \`GET /api/v1/profile HTTP/1.1\`).
2. **Request Headers:** مجموعه‌ای از جفت‌های کلید:مقدار که متادیتا، تنظیمات کلاینت و فرمت داده را توصیف می‌کنند.
3. **Empty Line (CRLF):** یک خط خالی دو بایتی (\`\\r\\n\`) که هدرها را از بدنه درخواست جدا می‌سازد.
4. **Message Body:** داده‌های ارسالی کلاینت در متدهایی چون POST یا PUT.
    `,
    diagram: `
+-------------------------------------------------+
| METHOD /path HTTP/1.1                           | <- Request Line
| Host: target.com                                | <- Header 1
| Content-Type: application/json                  | <- Header 2
| Content-Length: 26                              | <- Header 3
+-------------------------------------------------+
| \\r\\n (Empty Line separator)                     |
+-------------------------------------------------+
| {"username": "hashira"}                         | <- Body
+-------------------------------------------------+
    `,
    codeSnippet: `
# نمونه درخواست خام HTTP با اتصال سوکت مستقیم در پایتون
import socket

host = "httpbin.org"
port = 80

raw_request = (
    "GET /get HTTP/1.1\\r\\n"
    f"Host: {host}\\r\\n"
    "User-Agent: CyberHashira-Auditor/1.0\\r\\n"
    "Connection: close\\r\\n"
    "\\r\\n"
)

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.connect((host, port))
s.sendall(raw_request.encode('utf-8'))

response = b""
while True:
    data = s.recv(4096)
    if not data:
        break
    response += data

s.close()
print(response.decode('utf-8', errors='ignore')[:300])
    `,
    securityScenario: `
**سناریوی آسیب‌پذیری تزریق هدر (CRLF Injection):** اگر برنامه‌ای ورودی کاربر را بدون پالایش مستقیما در هدر پاسخ قرار دهد (مثلا در هدر ریدایرکت \`Location\`)، مهاجم با درج کاراکترهای \`%0d%0a\` می‌تواند هدرهای جعلی اضافه کرده یا با دو بار درج آن، کل بدنه پاسخ را دستکاری نماید (HTTP Response Splitting).
    `,
    commonMistakes: [
      'اعتماد کورکورانه به مقدار هدر Host در تولید لینک‌های ریست پسورد.',
      'تصور اینکه متد POST همواره امن‌تر از GET است صرفا به این دلیل که پارامترها در URL ظاهر نمی‌شوند.',
      'عدم تطابق مقدار هدر Content-Length با اندازه واقعی بایت‌های ارسالی که منجر به بروز خطاهای Desynchronization می‌شود.'
    ],
    defensiveRecommendations: [
      'حذف تمامی کاراکترهای \\r و \\n از هرگونه ورودی کاربر پیش از تزریق به هدرهای پاسخ HTTP.',
      'استفاده از سرورهای وب مدرن با اعتبارسنجی سفت‌وسخت هدر RFC (Strict Parsing).',
      'پیکربندی صحیح هدرهای امنیتی مدرن شامل X-Content-Type-Options: nosniff.'
    ],
    knowledgeCheck: [
      {
        question: 'کدام کاراکترها در پروتکل HTTP/1.1 برای جداسازی بخش هدرها از بدنه (Body) الزامی هستند؟',
        options: [
          'یک کاراکتر اسپیس ساده',
          'یک جفت CRLF (\\r\\n\\r\\n)',
          'تگ بسته </head>',
          'کاراکتر سمی‌کالن (;)'
        ],
        correctIndex: 1,
        explanation: 'در پروتکل استاندارد HTTP/1.1، خط خالی جداکننده شامل توالی دو بایتی \\r\\n (CRLF) بلافاصله پس از آخرین هدر است.'
      }
    ],
    practicalExercises: [
      'با دستور `nc -v httpbin.org 80` یا ابزار ncat متصل شوید و یک درخواست خام HTTP را تایپ و ارسال کنید.'
    ],
    references: [
      { title: 'RFC 9112 - HTTP/1.1', url: 'https://datatracker.ietf.org/doc/html/rfc9112' },
      { title: 'OWASP Web Security Testing Guide - HTTP Protocol Testing', url: 'https://owasp.org/www-project-web-security-testing-guide/' }
    ],
    completionCriteria: 'درک کامل ساختار هدرها و پاسخ به سوالات ارزیابی.'
  }
];
