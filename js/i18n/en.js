/* ==========================================================================
   CYBER HASHIRA ACADEMY — English Language Dictionary
   ========================================================================== */

export const en = {
  // Brand & General
  appName: 'CYBER HASHIRA ACADEMY',
  tagline: 'Professional Web Security & Bug Bounty LMS',
  motto: 'READING IS NOT MASTERY',

  // Navigation & Sections
  nav: {
    dashboard: 'Student Dashboard',
    curriculum: 'Curriculum & Ranks',
    skills: 'Independent Skill Matrix',
    assignments: 'Mandatory Assignments',
    laboratories: 'Practical Labs',
    examinations: 'Exams & Evaluations',
    tools: 'Professional Tool Academy',
    bugBounty: 'Bug Bounty Track',
    apiSecurity: 'API Security Specialization',
    codeReview: 'Source Code Review',
    aiMentor: 'AI Security Mentor',
    reportBuilder: 'Vulnerability Report Builder',
    career: 'Career Readiness & Tracks',
    interview: 'Technical Interview Simulator',
    vault: 'Evidence Vault',
    workspace: 'Workspace & Notes',
    resources: 'Official Resource Hub',
    instructor: 'Instructor & Admin Panel',
    settings: 'System Settings',
    search: 'Global search...',
    logout: 'Logout'
  },

  // Roles
  roles: {
    student: 'Student',
    instructor: 'Senior Instructor',
    admin: 'System Administrator'
  },

  // Six Academic Ranks
  ranks: {
    novice: {
      name: 'Novice',
      badge: 'Rank 1',
      description: 'Networking fundamentals, Linux, Web basics, Python, and Git'
    },
    apprentice: {
      name: 'Apprentice',
      badge: 'Rank 2',
      description: 'Web architecture, Cookies & sessions, Authentication, Databases, and REST APIs'
    },
    practitioner: {
      name: 'Practitioner',
      badge: 'Rank 3',
      description: 'OWASP Top 10, SQL Injection, XSS, CSRF, and Penetration Testing methodology'
    },
    advanced: {
      name: 'Advanced',
      badge: 'Rank 4',
      description: 'Advanced SSRF, XXE, SSTI, Business logic flaws, Race conditions, and Token security'
    },
    expert: {
      name: 'Expert',
      badge: 'Rank 5',
      description: 'Advanced manual testing, Source code review, Vulnerability research, Request smuggling, and Reporting'
    },
    elite: {
      name: 'Elite',
      badge: 'Rank 6',
      description: 'Complex exploit chains, Large-scale code audits, Comprehensive capstone, and Career readiness'
    }
  },

  // Dashboard Stats & Metrics
  dashboard: {
    currentRank: 'Current Academic Rank',
    overallProgress: 'Overall Curriculum Progress',
    studyTime: 'Effective Study Time',
    streak: 'Daily Learning Streak',
    streakDays: 'Days Streak',
    pendingAssignments: 'Pending Assignments',
    passedLabs: 'Verified Passed Labs',
    examsTaken: 'Passed Examinations',
    weakSkills: 'Skills Requiring Remediation',
    nextAction: 'Recommended Next Action',
    careerReadiness: 'Career Readiness Index',
    quickStart: 'Resume Current Module',
    recentActivity: 'Verified Practical Activity Log',
    hours: 'Hours',
    noFakeNotice: 'All metrics and grades are calculated exclusively from verified student activities and exams.'
  },

  // Statuses
  status: {
    locked: 'Locked',
    available: 'Available',
    inProgress: 'In Progress',
    submitted: 'Submitted',
    underReview: 'Under Instructor Review',
    passed: 'Passed',
    failed: 'Failed',
    requiresRevision: 'Requires Revision',
    completed: 'Completed',
    notAttempted: 'Not Attempted'
  },

  // Buttons & Actions
  actions: {
    start: 'Start',
    continue: 'Continue',
    submit: 'Submit for Evaluation',
    saveDraft: 'Save Draft',
    review: 'View Feedback',
    retry: 'Retry Attempt',
    cancel: 'Cancel',
    close: 'Close',
    exportJson: 'Export Data (JSON)',
    importJson: 'Import Data (JSON)',
    takeExam: 'Take Official Exam',
    startLab: 'Launch Lab Sandbox',
    submitFlag: 'Submit Flag / Evidence',
    copyCode: 'Copy Code',
    copied: 'Copied!',
    downloadPdf: 'Download Printable / PDF',
    switchRole: 'Switch User Role',
    filter: 'Filter',
    all: 'All',
    search: 'Search'
  },

  // Promotions & Gates
  gates: {
    title: 'Promotion Requirements',
    examRequirement: 'Theory Exam Minimum: 80%',
    assignmentRequirement: 'Practical Assignments Minimum: 70%',
    labRequirement: '100% Mandatory Labs Completed',
    projectRequirement: 'Instructor Project Approval',
    lockedMessage: 'This module is locked. Complete all mandatory prerequisites of the preceding rank first.'
  },

  // Labs & Tools
  labs: {
    terminal: 'Interactive Testing Console',
    repeater: 'HTTP Request Repeater',
    objective: 'Laboratory Objective:',
    prerequisites: 'Prerequisites:',
    hintsTitle: 'Progressive AI Hint System',
    hint1: 'Level 1: Conceptual Guidance',
    hint2: 'Level 2: Technical Clue & Parameters',
    hint3: 'Level 3: Specific Methodology',
    hintFull: 'Level 4: Full Solution & Security Analysis',
    flagPlaceholder: 'Enter discovered flag (CH-FLAG{...}) or evidence payload...',
    verifiedSuccess: 'Evidence verified! Lab marked as PASSED.',
    invalidFlag: 'Invalid flag or proof of concept. Review the objective and try again.'
  },

  // Common UI
  ui: {
    notifications: 'Notifications',
    markAllRead: 'Mark all as read',
    noNotifications: 'No new notifications',
    language: 'Language',
    theme: 'Theme',
    searchModalTitle: 'Search Lessons, Tools, Vulnerabilities',
    searchPlaceholder: 'Search anything (Persian or English)...',
    noResults: 'No matches found',
    confirmAction: 'Are you sure you want to proceed?',
    persian: 'فارسی',
    english: 'English'
  }
};
