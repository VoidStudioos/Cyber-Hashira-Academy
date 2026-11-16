/* ==========================================================================
   CYBER HASHIRA ACADEMY — Database Store Definitions & Initial Schemas
   IndexedDB Version 1
   ========================================================================== */

export const DB_NAME = 'CyberHashiraDB';
export const DB_VERSION = 1;

export const STORES = {
  USERS: 'users',
  PROGRESS: 'curriculum_progress',
  SKILLS: 'skills',
  ASSIGNMENTS: 'assignments',
  LABS: 'labs',
  EXAMS: 'exams',
  EVIDENCE: 'evidence_vault',
  NOTES: 'workspace_notes',
  FLASHCARDS: 'flashcards',
  AUDIT_LOGS: 'audit_logs',
  SETTINGS: 'settings'
};

// Default Seed User (Local-First Student Profile)
export const DEFAULT_USER = {
  id: 'usr_default_student',
  username: 'HashiraStudent',
  fullName: 'کارآموز هاشیرا (Cyber Hashira Trainee)',
  email: 'student@cyberhashira.local',
  role: 'student', // 'student' | 'instructor' | 'admin'
  currentRank: 1, // 1 to 6
  rankName: 'NOVICE',
  studyHours: 0,
  streakDays: 1,
  lastActive: new Date().toISOString(),
  createdAt: new Date().toISOString()
};

// 25 Independent Skills list as mandated in Specification 5
export const INITIAL_SKILLS = [
  { id: 'networking', name: 'Networking', nameFa: 'شبکه‌های کامپیوتری', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'tcp_ip', name: 'TCP/IP', nameFa: 'پروتکل‌های TCP/IP', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'dns', name: 'DNS', nameFa: 'سامانه نام دامنه (DNS)', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'http', name: 'HTTP', nameFa: 'پروتکل وب (HTTP)', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'tls', name: 'TLS', nameFa: 'رمزنگاری و TLS/SSL', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'linux', name: 'Linux', nameFa: 'امنیت و سیستم‌عامل لینوکس', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'windows', name: 'Windows', nameFa: 'مبانی سیستم‌عامل ویندوز', level: 1, score: 0, requiredLevel: 4, category: 'foundations' },
  { id: 'python', name: 'Python', nameFa: 'برنامه‌نویسی پایتون امنیتی', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'javascript', name: 'JavaScript', nameFa: 'جاوااسکریپت و کلاینت وب', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'html_dom', name: 'HTML & DOM', nameFa: 'ساختار HTML و مدل DOM', level: 1, score: 0, requiredLevel: 5, category: 'foundations' },
  { id: 'web_arch', name: 'Web Architecture', nameFa: 'معماری و کامپوننت‌های وب', level: 1, score: 0, requiredLevel: 5, category: 'architecture' },
  { id: 'database_sec', name: 'Database Security', nameFa: 'امنیت دیتابیس و پایگاه‌داده', level: 1, score: 0, requiredLevel: 5, category: 'architecture' },
  { id: 'authentication', name: 'Authentication', nameFa: 'مکانیزم‌های احراز هویت', level: 1, score: 0, requiredLevel: 5, category: 'security' },
  { id: 'authorization', name: 'Authorization', nameFa: 'کنترل دسترسی و مجوزها', level: 1, score: 0, requiredLevel: 5, category: 'security' },
  { id: 'session_sec', name: 'Session Security', nameFa: 'امنیت سشن و کوکی‌ها', level: 1, score: 0, requiredLevel: 5, category: 'security' },
  { id: 'api_sec', name: 'API Security', nameFa: 'امنیت تخصصی APIها', level: 1, score: 0, requiredLevel: 5, category: 'security' },
  { id: 'owasp_methodology', name: 'OWASP Methodology', nameFa: 'متدولوژی‌های ارزیابی OWASP', level: 1, score: 0, requiredLevel: 5, category: 'methodology' },
  { id: 'burp_suite', name: 'Burp Suite', nameFa: 'کار با پراکسی Burp Suite', level: 1, score: 0, requiredLevel: 5, category: 'tools' },
  { id: 'reconnaissance', name: 'Reconnaissance', nameFa: 'شناسایی و گردآوری اطلاعات (Recon)', level: 1, score: 0, requiredLevel: 5, category: 'methodology' },
  { id: 'manual_testing', name: 'Manual Testing', nameFa: 'تست دستی و اعتبارسنجی منطق', level: 1, score: 0, requiredLevel: 5, category: 'methodology' },
  { id: 'vulnerability_research', name: 'Vulnerability Research', nameFa: 'تحقیقات پیشرفته آسیب‌پذیری', level: 1, score: 0, requiredLevel: 5, category: 'research' },
  { id: 'source_code_review', name: 'Source Code Review', nameFa: 'ممیزی و بازبینی سورس‌کد', level: 1, score: 0, requiredLevel: 5, category: 'research' },
  { id: 'secure_coding', name: 'Secure Coding', nameFa: 'برنامه‌نویسی و پچ امنیتی', level: 1, score: 0, requiredLevel: 5, category: 'defense' },
  { id: 'bug_bounty_methodology', name: 'Bug Bounty Methodology', nameFa: 'متدولوژی حرفه‌ای باگ بانتی', level: 1, score: 0, requiredLevel: 5, category: 'methodology' },
  { id: 'technical_reporting', name: 'Technical Reporting', nameFa: 'گزارش‌نویسی فنی و اثبات‌پذیری', level: 1, score: 0, requiredLevel: 5, category: 'professional' }
];

// Initial Progress tracking state
export const INITIAL_PROGRESS = {
  userId: 'usr_default_student',
  currentRank: 1,
  highestUnlockedRank: 1,
  completedLessons: [],
  completedModules: [],
  completedAssignments: [],
  completedLabs: [],
  passedExams: [],
  overallPercent: 0,
  lastUpdated: new Date().toISOString()
};
