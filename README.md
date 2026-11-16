# CYBER HASHIRA ACADEMY
## Professional Web Security & Bug Bounty Learning Management System (LMS)

> **"READING IS NOT MASTERY"**  
> Knowledge in cybersecurity must be demonstrated through verified evidence, code reviews, hands-on laboratories, and proctored examinations.

---

## 🌟 Executive Overview
**Cyber Hashira Academy** is a comprehensive, local-first, interactive learning platform designed to train aspiring security professionals into:
1. **Professional Web Security Engineers**
2. **Application Security (AppSec) Engineers**
3. **Web Penetration Testers**
4. **Capable API Security Testers**
5. **Professional Bug Bounty Hunters**
6. **Security Researchers & Source Code Auditors**

The platform is designed with zero fabricated metrics: every score, progress bar, skill level, and certificate is derived exclusively from real student interactions, test executions, and database submissions.

---

## 🛡️ Key Architectural Features

- **Local-First & Resilient Architecture:** Pure vanilla HTML5, CSS3, and modern JavaScript ES Modules. Runs directly in any modern browser without requiring node build steps or an external database.
- **Persistent Structured Data:** Utilizes `IndexedDB` (`CyberHashiraDB` v1) with versioned stores for users, progress, skills, assignments, labs, exams, evidence vault, and audit logs. Small UI preferences use `LocalStorage`.
- **True Bilingualism (i18n):** Default **Persian (فارسی - RTL)** and full **English (LTR)** switching with instant typography and layout recalculation.
- **6 Enforced Academic Ranks:**
  1. **Novice:** Networking (TCP/IP, DNS, HTTP/HTTPS), Linux, Git, Python fundamentals.
  2. **Apprentice:** Web Architecture, Browser Security (SOP/CORS/CSP), Cookies & Sessions, REST APIs.
  3. **Practitioner:** OWASP Top 10, SQL Injection, XSS, CSRF, IDOR/BOLA, Path Traversal.
  4. **Advanced:** SSRF, XXE, SSTI, JWT security, OAuth 2.0, GraphQL security.
  5. **Expert:** Request Smuggling (CL.TE/TE.CL), Cache Poisoning, Prototype Pollution, Deep Source Code Review.
  6. **Elite:** Exploit Chaining, Comprehensive Capstone Assessment, Career Readiness Defense.
- **Strict Promotion Engine:**
  - Theory Exam Minimum: **80%**
  - Practical Assignment Minimum: **70%**
  - Required Practical Labs: **100% Completed with Verified Flags**
  - Instructor Overrides recorded with mandatory justification in an immutable audit log.
- **Independent 25-Skill Competency Matrix:** Tracks 25 individual skills with dynamic score calculation, weakness identification, and tailored remedial recommendations.
- **Interactive Laboratory Sandboxes:** Built-in safe simulators for SQLi (UNION extraction), XSS (attribute breakout), IDOR (tenant isolation bypass), Command Injection, JWT tamper (alg: none), and SSRF (cloud metadata).
- **Professional Tool Academy:** In-depth workflows and interactive command builder for 18 core tools (Burp Suite, Nmap, ffuf, httpx, Nuclei, Subfinder, sqlmap, Wireshark, Semgrep, Postman, etc.).
- **Bug Bounty Professional Track:** 20-module structured methodology + simulated target program with interactive Scope Analyzer.
- **API Security Specialization:** OWASP API Top 10 + interactive HTTP repeater console for request tampering.
- **Source Code Review Arena:** Side-by-side vulnerable vs hardened code reviews in Python, Node.js, and PHP with regression tests.
- **AI Security Mentor:** Provider-agnostic adapter supporting local offline heuristic intelligence or Google Gemini API with 3-tier progressive hints.
- **Professional Report Builder:** CVSS v3.1 calculator, HackerOne & Bugcrowd templates, JSON & Markdown export, and print/PDF formatting.
- **Evidence Vault:** Stores captured flags, request logs, and proof-of-concept artifacts.
- **Verifiable Academic Certificates:** SHA-256 cryptographic hash and unique credential ID generation issued strictly upon completing 100% of rank graduation requirements.

---

## 🚀 Quick Start Guide

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge) supporting ES Modules and IndexedDB.
- Optional: Python or Node.js to serve files over HTTP.

### Launching the Application Locally

#### Option 1: Python HTTP Server (Recommended)
```bash
# In the project root directory:
python -m http.server 3000
```
Open your browser and navigate to: `http://localhost:3000`

#### Option 2: Node.js / NPX Serve
```bash
npx serve -s . -l 3000
```
Navigate to: `http://localhost:3000`

#### Option 3: VS Code / IDE Live Server
Right-click `index.html` and choose **"Open with Live Server"**.

---

## 🧪 Running Automated Tests

Run the CLI automated test runner via Node.js:
```bash
npm test
# or
node tests/node-runner.js
```

Or open `tests/test-runner.html` directly in your browser to run graphical tests.

---

## 📁 Project Directory Structure

```
cyber-hashira-academy/
├── index.html                   # Master entry point
├── package.json                 # Project scripts & metadata
├── README.md                    # Primary documentation
│
├── css/
│   ├── base.css                 # Color tokens, typography, dark theme & scrollbars
│   ├── layout.css               # Header, sidebar, main workspace, breadcrumbs
│   ├── components.css           # Buttons, cards, badges, inputs, modals, toasts
│   ├── dashboard.css            # Metric cards, rank hero, radar widgets, streak
│   ├── learning.css             # Curriculum tree, 15-part lesson reader, code blocks
│   ├── labs.css                 # Sandboxes, HTTP repeater, multi-tier hints, flag boxes
│   └── responsive.css           # Mobile navigation drawers & breakpoint adjustments
│
├── js/
│   ├── app.js                   # Application bootstrap & event bus
│   ├── router.js                # Client-side hash router with dynamic parameters
│   ├── state.js                 # Central reactive state manager
│   ├── i18n/                    # Localization (Persian FA & English EN)
│   │   ├── fa.js
│   │   ├── en.js
│   │   └── i18n.js
│   ├── database/                # Local-First IndexedDB storage engine
│   │   ├── stores.js
│   │   ├── db.js
│   │   └── backup.js
│   ├── services/                # Business services
│   │   ├── auth.js
│   │   ├── progressService.js
│   │   ├── skillService.js
│   │   └── auditService.js
│   ├── engines/                 # Core LMS logic engines
│   │   ├── curriculumEngine.js
│   │   ├── promotionEngine.js
│   │   ├── assignmentEngine.js
│   │   ├── examEngine.js
│   │   ├── labEngine.js
│   │   └── adaptiveEngine.js
│   ├── components/              # Reusable UI components
│   │   ├── header.js
│   │   ├── sidebar.js
│   │   ├── modal.js
│   │   ├── notifications.js
│   │   ├── searchModal.js
│   │   ├── breadcrumbs.js
│   │   └── toast.js
│   ├── views/                   # Dynamic routed views
│   │   ├── dashboardView.js
│   │   ├── curriculumView.js
│   │   ├── lessonView.js
│   │   ├── skillsView.js
│   │   ├── assignmentsView.js
│   │   ├── labsView.js
│   │   ├── examsView.js
│   │   ├── toolsView.js
│   │   ├── bugBountyView.js
│   │   ├── apiSecurityView.js
│   │   ├── codeReviewView.js
│   │   ├── aiMentorView.js
│   │   ├── reportBuilderView.js
│   │   ├── careerView.js
│   │   ├── interviewView.js
│   │   ├── vaultView.js
│   │   ├── workspaceView.js
│   │   ├── resourcesView.js
│   │   ├── instructorView.js
│   │   ├── profileView.js
│   │   └── settingsView.js
│   └── utils/                   # Shared utility modules
│       ├── sanitize.js
│       ├── formatters.js
│       ├── cvss.js
│       └── crypto.js
│
├── content/                     # Educational knowledge base
│   ├── curriculum/ranks.js
│   ├── lessons/
│   │   ├── rank1_novice.js
│   │   ├── rank2_apprentice.js
│   │   ├── rank3_practitioner.js
│   │   ├── rank4_advanced.js
│   │   ├── rank5_expert.js
│   │   ├── rank6_elite.js
│   │   └── index.js
│   ├── assignments/assignmentsData.js
│   ├── laboratories/
│   │   ├── labsData.js
│   │   └── interactiveSandboxes.js
│   ├── examinations/examsData.js
│   ├── tools/toolsData.js
│   ├── bugBounty/bugBountyData.js
│   ├── codeReview/codeReviewData.js
│   ├── glossary/glossaryData.js
│   ├── resources/resourcesData.js
│   └── careers/careersData.js
│
├── integrations/
│   ├── ai/
│   │   ├── aiProvider.js
│   │   └── localAiEngine.js
│   ├── cyber-hashira/toolkitClient.js
│   └── local-agent/agentBridge.js
│
├── tests/
│   ├── test-framework.js
│   ├── unit.test.js
│   ├── node-runner.js
│   └── test-runner.html
│
└── docs/
    ├── ARCHITECTURE.md
    ├── CURRICULUM.md
    ├── ASSESSMENT.md
    ├── LABS.md
    ├── SECURITY.md
    └── DEPLOYMENT.md
```

---

## 🔒 Security & Privacy Commitments
1. **No External Secret Leaks:** Local-first architecture ensures passwords and tokens remain strictly inside the user's browser sandbox.
2. **Context-Aware DOM Sanitization:** Strict escaping and sanitization routines prevent Stored or DOM XSS within the LMS interface itself.
3. **Audit Trail Accountability:** All administrative rank overrides and certifications are timestamped and signed with immutable audit records.
4. **Authorized Testing Principle:** Strict Scope Analyzers remind researchers that testing must be restricted to explicitly authorized assets under documented rules of engagement.

---

## 📜 License
Cyber Hashira Academy is licensed under the MIT License.
Developed by the Cyber Hashira Security Engineering Team.
