# CYBER HASHIRA ACADEMY — Architecture & Roadmap

## 1. System Vision & Philosophy
**Cyber Hashira Academy** is a local-first, evidence-based, professional Web Security & Bug Bounty Learning Management System (LMS).
Core principle: **"READING IS NOT MASTERY"**.
Every level, grade, skill point, and certificate must reflect real verified student performance across hands-on labs, code reviews, assignments, and rigorous examinations.

---

## 2. Technology Stack & Key Decisions
- **Frontend Core**: Vanilla HTML5, CSS3 with Custom Properties (variables), JavaScript (ES Modules). Zero unnecessary heavyweight dependencies.
- **Data Layer**:
  - `IndexedDB` (`CyberHashiraDB_v1`) for all structured entities: profiles, curriculum progress, submissions, lab results, exam logs, evidence vault, notes, flashcards, audit trails.
  - `LocalStorage` for lightweight preferences: current language (`fa` / `en`), theme, sidebar collapsed state, active session token.
- **Internationalization (i18n)**:
  - Default: Persian (`fa`, RTL direction).
  - Secondary: English (`en`, LTR direction).
  - Dynamic switching of `dir`, typography, layout alignments, dates, and numerals.
- **Design System**:
  - Dark charcoal (`#0a0d14`, `#0f1422`, `#141a2e`) & deep navy base.
  - Cyber Emerald (`#10b981`) and Electric Cyan (`#06b6d4`) accents.
  - Warning/Critique Accents: Ruby red (`#f43f5e`), Amber (`#f59e0b`), Purple (`#8b5cf6`).
  - Typography: Vazirmatn / Sahel / Segoe UI for Persian; Inter / JetBrains Mono for Code & English.

---

## 3. Core Engine Architecture
1. **Curriculum Engine**: Manages Learning Path → 6 Academic Ranks → Modules → Chapters → Lessons → Exercises.
2. **Promotion Engine**: Enforces strict gatekeeping (Exam ≥ 80%, Assignments ≥ 70%, 100% Labs completed, Project approval).
3. **Skill Matrix Engine**: Computes 25+ independent practical competencies with continuous decay/readiness algorithms.
4. **Assignment Engine**: Draft saving, markdown submissions, code reviews, status lifecycles, and instructor grading workflows.
5. **Practical Laboratory Engine**:
   - Built-in interactive vulnerability simulators (SQLi, XSS, IDOR, JWT Tamper, SSRF, Command Injection).
   - External lab integration manager (PortSwigger, Juice Shop, DVWA, Docker Agent) with flag and evidence verification.
6. **Examination Engine**: Timed tests, randomized question banks, scenario & code analysis, no early leaks, detailed review.
7. **AI Mentor & Adaptive Learning**:
   - Offline heuristic rule-based AI security mentor with deep vulnerability intelligence.
   - Provider-agnostic adapter for Gemini API (or other LLMs) with 3-tier progressive hints.
8. **Professional Hubs**:
   - Tool Academy (18 security tools with command generator & output simulator).
   - Bug Bounty Track (20-stage methodology, CVSS 3.1 calculator, HackerOne/Bugcrowd report builder).
   - API Security Specialization (OWASP API Top 10 & interactive HTTP tampering console).
   - Source Code Review Arena (Interactive auditing in Python, Node.js, PHP).
   - Career Readiness & Interview Simulator.
9. **Cyber Hashira Toolkit & Local Agent Integration**:
   - Safe bridge interface for native tool execution with explicit user authorization and audit logs.

---

## 4. Phase Execution Plan
- **Phase 1**: Project foundation, CSS themes, responsive layout, i18n system, IndexedDB layer, state store, router, dashboard.
- **Phase 2**: Six academic ranks, 25-skill matrix, curriculum structure, comprehensive bilingual lesson reader, progress tracker.
- **Phase 3**: Assignment submission & grading system, examination engine, promotion gatekeeper.
- **Phase 4**: Interactive practical labs, sandbox simulators, evidence vault, flag verification.
- **Phase 5**: AI Mentor engine, 3-tier hints, adaptive learning recommendations.
- **Phase 6**: Bug Bounty track, API security hub, Code Review arena, professional report generator, career readiness radar.
- **Phase 7**: Cyber Hashira toolkit client, local agent bridge, instructor/admin management workbench.
- **Phase 8**: Automated unit/integration test runner, full documentation suite, backup/restore verification.
