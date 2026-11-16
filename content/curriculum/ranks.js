/* ==========================================================================
   CYBER HASHIRA ACADEMY — Six Academic Ranks & Curriculum Definition
   Defines the strict 6-tier hierarchy, entry requirements & graduation gates
   ========================================================================== */

export const RANKS_DATA = [
  {
    id: 1,
    key: 'novice',
    name: 'NOVICE',
    nameFa: 'سطح ۱: تازه کار (Novice)',
    badgeClass: 'rank-badge-novice',
    color: '#38bdf8',
    icon: '🌱',
    entryRequirements: {
      minRank: 0,
      descriptionFa: 'بدون پیش‌نیاز قبلی - شروع یادگیری از مبانی پایه کامپیوتر و لینوکس',
      descriptionEn: 'No prerequisites - Starting with computer fundamentals & Linux'
    },
    graduationRequirements: {
      examMinScore: 80,
      assignmentMinScore: 70,
      requiredLabsCount: 2,
      requiredAssignmentsCount: 2,
      descriptionFa: 'کسب حداقل ۸۰٪ در آزمون جامع مبانی + قبولی در تمام تکالیف و آزمایشگاه‌های رتبه ۱'
    },
    modules: [
      {
        id: 'mod_net_foundations',
        titleFa: 'مبانی شبکه‌های کامپیوتری و پروتکل‌های وب',
        titleEn: 'Computer Networking & Web Protocols',
        descriptionFa: 'مدل OSI، پشته TCP/IP، مکانیزم تفکیک دامنه DNS و تحلیل پکت‌های HTTP/HTTPS',
        lessons: ['lesson_tcp_ip_model', 'lesson_dns_resolution', 'lesson_http_internals']
      },
      {
        id: 'mod_os_linux_git',
        titleFa: 'سیستم‌عامل لینوکس و کنترل نسخه گیت',
        titleEn: 'Linux Administration & Git CLI',
        descriptionFa: 'مدیریت مجوزهای لینوکس، فرآیندها، ابزارهای خط فرمان و اتوماسیون با گیت',
        lessons: ['lesson_linux_permissions', 'lesson_bash_scripting', 'lesson_git_workflows']
      },
      {
        id: 'mod_web_basics_python',
        titleFa: 'مبانی ساختار وب و برنامه‌نویسی پایتون امنیتی',
        titleEn: 'Web Front-End Foundations & Security Python',
        descriptionFa: 'درک ساختار HTML، مدل DOM، مفسر جاوااسکریپت و اسکریپت‌نویسی شبکه با پایتون',
        lessons: ['lesson_html_dom_model', 'lesson_javascript_execution', 'lesson_python_sockets']
      }
    ]
  },
  {
    id: 2,
    key: 'apprentice',
    name: 'APPRENTICE',
    nameFa: 'سطح ۲: کارآموز (Apprentice)',
    badgeClass: 'rank-badge-apprentice',
    color: '#10b981',
    icon: '⚡',
    entryRequirements: {
      minRank: 1,
      descriptionFa: 'تکمیل و فارغ‌التحصیلی از سطح ۱ (Novice) با آزمون تاییدشده',
      descriptionEn: 'Completion and graduation from Rank 1 (Novice)'
    },
    graduationRequirements: {
      examMinScore: 80,
      assignmentMinScore: 70,
      requiredLabsCount: 2,
      requiredAssignmentsCount: 2,
      descriptionFa: 'پاس کردن آزمون معماری وب و دفاع موفق از آزمایشگاه‌های احراز هویت'
    },
    modules: [
      {
        id: 'mod_web_architecture',
        titleFa: 'معماری مدرن وب و زیرساخت‌ها',
        titleEn: 'Modern Web Architecture & Infrastructure',
        descriptionFa: 'سرویس‌دهنده‌های وب، پروکسی‌های معکوس، CDNها، CORS، SOP و CSP',
        lessons: ['lesson_client_server_proxies', 'lesson_browser_same_origin', 'lesson_csp_headers']
      },
      {
        id: 'mod_auth_sessions',
        titleFa: 'احراز هویت، نشست‌ها و مدیریت دسترسی پایه',
        titleEn: 'Authentication, Sessions & Cookies',
        descriptionFa: 'کوکی‌های نشست، پرچم‌های Secure/HttpOnly/SameSite، هدرهای Authorization و پایگاه‌داده',
        lessons: ['lesson_session_cookies', 'lesson_database_sql_models', 'lesson_rest_api_auth']
      }
    ]
  },
  {
    id: 3,
    key: 'practitioner',
    name: 'PRACTITIONER',
    nameFa: 'سطح ۳: متخصص اجرایی (Practitioner)',
    badgeClass: 'rank-badge-practitioner',
    color: '#eab308',
    icon: '⚔️',
    entryRequirements: {
      minRank: 2,
      descriptionFa: 'تسلط تاییدشده بر معماری وب، احراز هویت و پایگاه‌های داده',
      descriptionEn: 'Verified mastery of Web Architecture & Authentication'
    },
    graduationRequirements: {
      examMinScore: 80,
      assignmentMinScore: 70,
      requiredLabsCount: 3,
      requiredAssignmentsCount: 3,
      descriptionFa: 'موفقیت کامل در آزمایشگاه‌های تزریق SQL، XSS و آسیب‌پذیری‌های کنترل دسترسی IDOR'
    },
    modules: [
      {
        id: 'mod_injection_vulns',
        titleFa: 'آسیب‌پذیری‌های تزریق و پایگاه‌داده (Injection & SQLi)',
        titleEn: 'SQL Injection & Data Extraction',
        descriptionFa: 'مکانیسم تزریق در پایگاه‌داده، انواع In-band، Blind، Time-based و راه‌های دفاعی پارامتریک',
        lessons: ['lesson_sqli_inband_union', 'lesson_sqli_blind_boolean', 'lesson_sqli_remediation']
      },
      {
        id: 'mod_client_side_attacks',
        titleFa: 'حملات سمت کاربر (XSS, CSRF, Clickjacking)',
        titleEn: 'Client-Side Vulnerabilities: XSS & CSRF',
        descriptionFa: 'تحلیل دقیق Reflected XSS، Stored XSS، DOM-based XSS و مکانیزم‌های دفاعی Contextual Encoding',
        lessons: ['lesson_xss_reflected_stored', 'lesson_xss_dom_sinks', 'lesson_csrf_defense_tokens']
      },
      {
        id: 'mod_broken_access_control',
        titleFa: 'شکست در کنترل دسترسی و افشای داده (IDOR & BOLA)',
        titleEn: 'Broken Access Control & IDOR',
        descriptionFa: 'عدم اعتبارسنجی سطح شیء، پیمایش مسیر (Path Traversal) و بارگذاری ناامن فایل',
        lessons: ['lesson_idor_bola_internals', 'lesson_file_upload_bypasses', 'lesson_path_traversal']
      }
    ]
  },
  {
    id: 4,
    key: 'advanced',
    name: 'ADVANCED',
    nameFa: 'سطح ۴: پیشرفته (Advanced)',
    badgeClass: 'rank-badge-advanced',
    color: '#f97316',
    icon: '🔥',
    entryRequirements: {
      minRank: 3,
      descriptionFa: 'تسلط کامل بر OWASP Top 10 و ارائه گزارش‌های معتبر آزمایشگاه‌های عملی',
      descriptionEn: 'Verified mastery of OWASP Top 10 and practical lab validation'
    },
    graduationRequirements: {
      examMinScore: 80,
      assignmentMinScore: 70,
      requiredLabsCount: 3,
      requiredAssignmentsCount: 2,
      descriptionFa: 'کسب حداقل ۸۰٪ در آزمون تخصصی آسیب‌پذیری‌های پیچیده سرور و وب‌توکن‌ها'
    },
    modules: [
      {
        id: 'mod_advanced_server_side',
        titleFa: 'آسیب‌پذیری‌های پیشرفته سمت سرور (SSRF, XXE, SSTI)',
        titleEn: 'Advanced Server-Side Exploits: SSRF, XXE, SSTI',
        descriptionFa: 'تحلیل عمیق جعل درخواست سمت سرور (SSRF)، پردازش ناامن موجودیت XML و تزریق قالب سرور',
        lessons: ['lesson_ssrf_cloud_metadata', 'lesson_xxe_entity_injection', 'lesson_ssti_template_engines']
      },
      {
        id: 'mod_modern_auth_tokens',
        titleFa: 'امنیت توکن‌های نوین و پروتکل‌ها (JWT, OAuth 2.0, GraphQL)',
        titleEn: 'Modern Token Security: JWT, OAuth & GraphQL',
        descriptionFa: 'سوءاستفاده‌های الگوریتم JWT، نشت کلید عمومی/خصوصی، فلوهای ناامن OAuth و امنیت گراف‌کیوال',
        lessons: ['lesson_jwt_algorithm_confusion', 'lesson_oauth2_state_redirects', 'lesson_graphql_introspection']
      }
    ]
  },
  {
    id: 5,
    key: 'expert',
    name: 'EXPERT',
    nameFa: 'سطح ۵: خبره (Expert)',
    badgeClass: 'rank-badge-expert',
    color: '#ef4444',
    icon: '💎',
    entryRequirements: {
      minRank: 4,
      descriptionFa: 'تسلط بر حملات پیشرفته و گذراندن موفق آزمون آسیب‌پذیری‌های پیچیده',
      descriptionEn: 'Verified completion of Advanced Rank 4'
    },
    graduationRequirements: {
      examMinScore: 80,
      assignmentMinScore: 70,
      requiredLabsCount: 2,
      requiredAssignmentsCount: 2,
      descriptionFa: 'ارزیابی عملی سورس‌کد پروژه و کشف آسیب‌پذیری‌های نامحسوس در ممیزی کد'
    },
    modules: [
      {
        id: 'mod_protocol_desync',
        titleFa: 'عدم انطباق پروتکل و مسموم‌سازی کش (HTTP Smuggling & Cache Poisoning)',
        titleEn: 'HTTP Request Smuggling & Web Cache Attacks',
        descriptionFa: 'اختلاف تفسیری TE.CL و CL.TE بین Front-end و Back-end، مسموم‌سازی کلید کش وب',
        lessons: ['lesson_http_request_smuggling', 'lesson_web_cache_poisoning']
      },
      {
        id: 'mod_source_code_audit',
        titleFa: 'بازبینی و ممیزی عمیق سورس کد (Static Code Analysis)',
        titleEn: 'Deep Source Code Review & Vulnerability Hunting',
        descriptionFa: 'ردیابی جریان داده (Taint Analysis)، کشف منابع خطرناک (Sources) و نقاط مصرف (Sinks)',
        lessons: ['lesson_source_code_auditing_method', 'lesson_prototype_pollution']
      }
    ]
  },
  {
    id: 6,
    key: 'elite',
    name: 'ELITE',
    nameFa: 'سطح ۶: نخبه امنیتی (Elite)',
    badgeClass: 'rank-badge-elite',
    color: '#ec4899',
    icon: '👑',
    entryRequirements: {
      minRank: 5,
      descriptionFa: 'کسب رتبه خبره، بازبینی سورس‌کد و قبولی در تمام چالش‌های تحلیلی',
      descriptionEn: 'Verified Expert certification and code audit defense'
    },
    graduationRequirements: {
      examMinScore: 85,
      assignmentMinScore: 80,
      requiredLabsCount: 2,
      requiredAssignmentsCount: 1,
      descriptionFa: 'ارائه پروژه نهایی جامع (Capstone)، زنجیره‌سازی آسیب‌پذیری‌ها و ارزیابی آمادگی شغلی'
    },
    modules: [
      {
        id: 'mod_exploit_chains_capstone',
        titleFa: 'زنجیره‌سازی آسیب‌پذیری‌ها و پروژه نهایی جامع (Capstone Assessment)',
        titleEn: 'Exploit Chaining & Professional Capstone Assessment',
        descriptionFa: 'ترکیب آسیب‌پذیری‌های سطح پایین برای نفوذ کامل به زیرساخت و نگارش گزارش استاندارد تجاری',
        lessons: ['lesson_exploit_chaining_method', 'lesson_capstone_professional_report']
      }
    ]
  }
];
