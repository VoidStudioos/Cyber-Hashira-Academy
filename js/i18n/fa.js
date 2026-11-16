/* ==========================================================================
   CYBER HASHIRA ACADEMY — Persian (فارسی) Language Dictionary
   ========================================================================== */

export const fa = {
  // Brand & General
  appName: 'آکادمی سایبر هاشیرا',
  tagline: 'محیط یادگیری تخصصی امنیت وب و باگ بانتی',
  motto: 'خواندن به معنای تسلط نیست',
  
  // Navigation & Sections
  nav: {
    dashboard: 'داشبورد دانشجو',
    curriculum: 'برنامه آموزشی و سطوح',
    skills: 'ماتریس مهارت‌های مستقل',
    assignments: 'تکالیف اجباری',
    laboratories: 'آزمایشگاه‌های عملی',
    examinations: 'آزمون‌ها و ارزشیابی',
    tools: 'آکادمی ابزارهای تخصصی',
    bugBounty: 'مسیر تخصصی باگ بانتی',
    apiSecurity: 'تخصص امنیت API',
    codeReview: 'آکادمی بررسی سورس کد',
    aiMentor: 'منتور هوشمند (AI)',
    reportBuilder: 'گزارش‌ساز آسیب‌پذیری',
    career: 'آمادگی شغلی و مسیر حرفه‌ای',
    interview: 'شبیه‌ساز مصاحبه فنی',
    vault: 'صندوقچه شواهد (Vault)',
    workspace: 'میز کار و یادداشت‌ها',
    resources: 'مرکز منابع رسمی',
    instructor: 'پنل مدرس و مدیریت',
    settings: 'تنظیمات سامانه',
    search: 'جستجوی سراسری...',
    logout: 'خروج از حساب'
  },

  // Roles
  roles: {
    student: 'دانشجو',
    instructor: 'مدرس ارشد',
    admin: 'مدیر کل سامانه'
  },

  // Six Academic Ranks
  ranks: {
    novice: {
      name: 'تازه کار (Novice)',
      badge: 'سطح ۱',
      description: 'مبانی شبکه‌های کامپیوتری، لینوکس، وب مقدماتی، پایتون و گیت'
    },
    apprentice: {
      name: 'کارآموز (Apprentice)',
      badge: 'سطح ۲',
      description: 'معماری وب، کوکی‌ها و نشست‌ها، احراز هویت، پایگاه داده و REST APIs'
    },
    practitioner: {
      name: 'متخصص اجرایی (Practitioner)',
      badge: 'سطح ۳',
      description: 'آسیب‌پذیری‌های OWASP Top 10، تزریق SQL، XSS، CSRF و متدولوژی تست نفوذ'
    },
    advanced: {
      name: 'پیشرفته (Advanced)',
      badge: 'سطح ۴',
      description: 'آسیب‌پذیری‌های پیچیده SSRF، XXE، SSTI، منطق کسب‌وکار، Race Conditions و امنیت توکن‌ها'
    },
    expert: {
      name: 'خبره (Expert)',
      badge: 'سطح ۵',
      description: 'تست دستی پیشرفته، بازبینی سورس کد، تحقیقات آسیب‌پذیری، Request Smuggling و گزارش‌نویسی حرفه‌ای'
    },
    elite: {
      name: 'نخبه امنیتی (Elite)',
      badge: 'سطح ۶',
      description: 'زنجیره‌های آسیب‌پذیری پیچیده، ممیزی کدهای مقیاس بزرگ، ارزیابی نهایی و آمادگی کامل بازار کار'
    }
  },

  // Dashboard Stats & Metrics
  dashboard: {
    currentRank: 'سطح تحصیلی فعلی',
    overallProgress: 'پیشرفت کل دوره',
    studyTime: 'مدت زمان مطالعه مفید',
    streak: 'توالی یادگیری روزانه',
    streakDays: 'روز متوالی',
    pendingAssignments: 'تکالیف در انتظار',
    passedLabs: 'آزمایشگاه‌های تاییدشده',
    examsTaken: 'آزمون‌های گذرانده‌شده',
    weakSkills: 'مهارت‌های نیازمند تقویت',
    nextAction: 'گام بعدی پیشنهادی',
    careerReadiness: 'شاخص آمادگی شغلی',
    quickStart: 'شروع یادگیری ماژول فعلی',
    recentActivity: 'گزارش آخرین فعالیت‌های عملی',
    hours: 'ساعت',
    noFakeNotice: 'تمامی ارقام و شاخص‌ها بر اساس شواهد و آزمون‌های واقعی شما محاسبه می‌شوند.'
  },

  // Statuses
  status: {
    locked: 'قفل شده',
    available: 'آماده شروع',
    inProgress: 'در حال انجام',
    submitted: 'ارسال شده',
    underReview: 'در دست ارزیابی مدرس',
    passed: 'قبول شده',
    failed: 'مردود',
    requiresRevision: 'نیازمند بازنگری',
    completed: 'تکمیل شد',
    notAttempted: 'آغاز نشده'
  },

  // Buttons & Actions
  actions: {
    start: 'شروع',
    continue: 'ادامه',
    submit: 'ارسال برای ارزیابی',
    saveDraft: 'ذخیره پیش‌نویس',
    review: 'مشاهده بازخورد',
    retry: 'تلاش مجدد',
    cancel: 'انصراف',
    close: 'بستن',
    exportJson: 'خروجی داده (JSON)',
    importJson: 'بازیابی داده (JSON)',
    takeExam: 'ورود به آزمون رسمی',
    startLab: 'راه‌اندازی محیط آزمایشگاه',
    submitFlag: 'ارسال فلگ / شواهد',
    copyCode: 'کپی کد',
    copied: 'کپی شد!',
    downloadPdf: 'دانلود فرمت چاپی / PDF',
    switchRole: 'تغییر نقش کاربری',
    filter: 'فیلتر کردن',
    all: 'همه موارد',
    search: 'جستجو'
  },

  // Promotions & Gates
  gates: {
    title: 'شرایط ارتقاء به سطح بعد',
    examRequirement: 'حداقل نمره آزمون تئوری: ۸۰٪',
    assignmentRequirement: 'حداقل نمره تکالیف عملی: ۷۰٪',
    labRequirement: 'تکمیل ۱۰۰٪ آزمایشگاه‌های اجباری',
    projectRequirement: 'تایید نهایی پروژه توسط مدرس',
    lockedMessage: 'این بخش قفل است. ابتدا پیش‌نیازهای اجباری سطح قبل را تکمیل نمایید.'
  },

  // Labs & Tools
  labs: {
    terminal: 'کنسول شبیه‌سازی تست',
    repeater: 'ریپیتر درخواست‌های HTTP',
    objective: 'هدف آزمایشگاه:',
    prerequisites: 'پیش‌نیازها:',
    hintsTitle: 'سامانه راهنماهای مرحله‌ای (AI Hint System)',
    hint1: 'سطح ۱: راهنمایی مفهومی',
    hint2: 'سطح ۲: سرنخ فنی و پارامتریک',
    hint3: 'سطح ۳: راهنمای دقیق متدولوژی',
    hintFull: 'سطح ۴: راهکار نهایی و تحلیل فنی',
    flagPlaceholder: 'فلگ کشف‌شده (CH-FLAG{...}) یا شواهد تایید را وارد کنید...',
    verifiedSuccess: 'شواهد ارسالی با موفقیت تایید شد و آزمایشگاه پاس گردید!',
    invalidFlag: 'فلگ یا شواهد نامعتبر است. مجددا تلاش کنید.'
  },

  // Common UI
  ui: {
    notifications: 'اعلان‌ها',
    markAllRead: 'علامت‌گذاری همه به عنوان خوانده‌شده',
    noNotifications: 'هیچ اعلان جدیدی وجود ندارد',
    language: 'زبان سامانه',
    theme: 'پوسته ظاهری',
    searchModalTitle: 'جستجوی دروس، ابزارها و آسیب‌پذیری‌ها',
    searchPlaceholder: 'عبارت مورد نظر خود را بنویسید (فارسی یا انگلیسی)...',
    noResults: 'موردی یافت نشد',
    confirmAction: 'آیا از انجام این عملیات اطمینان دارید؟',
    persian: 'فارسی',
    english: 'English'
  }
};
