# Cyber Hashira Academy — Architecture & Technical Specifications

## 1. High-Level Architecture
Cyber Hashira Academy follows a modular, local-first reactive Single Page Application (SPA) architecture designed to run reliably without an external server dependency, while remaining fully decoupled and ready for a future Django / Node.js backend.

```
+---------------------------------------------------------------+
|                    Browser Presentation Layer                 |
|   (HTML5, CSS3 Custom Properties, Responsive Layout, i18n)     |
+---------------------------------------------------------------+
                               |
                               v
+---------------------------------------------------------------+
|                      Client-Side Router                       |
|           (HashRouter with parameterized route matching)      |
+---------------------------------------------------------------+
                               |
                               v
+---------------------------------------------------------------+
|                      Application Services                     |
|  - AuthService         - ProgressService   - SkillService     |
|  - PromotionEngine     - ExamEngine        - LabEngine        |
|  - AssignmentEngine    - AdaptiveEngine    - AuditService     |
+---------------------------------------------------------------+
                               |
                               v
+---------------------------------------------------------------+
|                       Storage Subsystem                       |
|  - IndexedDB (CyberHashiraDB v1): 11 Object Stores             |
|  - LocalStorage: Theme, active language, session tokens       |
|  - JSON Backup & Migration Layer                              |
+---------------------------------------------------------------+
```

## 2. Storage Schema (`CyberHashiraDB_v1`)
IndexedDB contains 11 versioned object stores:
- `users`: Student & Instructor profiles, active rank, study time, streak
- `curriculum_progress`: Completed lessons, modules, and unlocked ranks
- `skills`: 25 independent skills with scores, levels, and weaknesses
- `assignments`: Submissions, drafts, scores, rubrics, and reviewer feedback
- `labs`: Lab sessions, submitted flags, evidence notes, and pass timestamps
- `exams`: Exam attempts, scores, failed questions, and question breakdowns
- `evidence_vault`: Captured flags, PoCs, and request logs
- `workspace_notes`: Personal student notes and checklists
- `flashcards`: Spaced repetition cards (Leitner boxes)
- `audit_logs`: Tamper-evident administrative & security audit trail
- `settings`: AI configuration, API keys, and local agent endpoints

## 3. Localization (i18n) Architecture
- Default language is Persian (`fa`, RTL direction).
- English (`en`, LTR direction) is fully supported with complete dictionaries in `js/i18n/fa.js` and `js/i18n/en.js`.
- Switching language triggers dynamic updates of:
  - `document.documentElement.dir` (`rtl` vs `ltr`)
  - `document.documentElement.lang` (`fa` vs `en`)
  - Font families (`Vazirmatn` vs `Inter`)
  - Text alignment, tables, code blocks, and numerals.
