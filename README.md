# Cyber Hashira Academy

[نسخه فارسی (Persian README)](README.fa.md)

A local-first, bilingual (Persian RTL / English LTR) Web Security and Bug Bounty Learning Management System (LMS) built with vanilla HTML5, CSS3, and JavaScript ES Modules.

## What It Does

Cyber Hashira Academy provides a structured, offline-capable training environment for web security, application security (AppSec), API security, and bug bounty methodology. Progress, skill scores, lab flags, exam results, and certificates are stored locally in `IndexedDB` (`CyberHashiraDB`) with no external backend required.

## Install and Run

### Download Release (Non-Developers)

1. Download the latest archive from [GitHub Releases](https://github.com/VoidStudioos/Cyber-Hashira-Academy/releases).
2. Extract it to a local folder.
3. Serve the folder over HTTP (required for ES Modules) using one of the options below.

### Run Locally

Requires any modern browser (Chrome, Firefox, Edge, Safari) and optionally Python or Node.js:

```bash
# Option 1: Python
python -m http.server 3000

# Option 2: Node.js
npx serve -s . -l 3000
```

Then open `http://localhost:3000` in your browser.

### Run Tests

```bash
npm test
# or
node tests/node-runner.js
```

You can also open `tests/test-runner.html` in a browser.

## Implemented Features

- **Local-First Storage:** `IndexedDB` stores for users, progress, skills, assignments, labs, exams, evidence vault, and audit logs, with JSON backup/restore.
- **Bilingual Interface:** Default Persian (RTL) with instant English (LTR) switching.
- **6 Academic Ranks:** Novice, Apprentice, Practitioner, Advanced, Expert, and Elite with a strict promotion engine (80% theory exam minimum, 70% practical assignment minimum, 100% required labs completed).
- **25-Skill Competency Matrix:** Dynamic skill tracking with weakness identification and recommendations.
- **Interactive Lab Sandboxes:** Client-side simulators for SQLi, XSS, IDOR, Command Injection, JWT tampering, and SSRF.
- **Tool Academy & Bug Bounty Track:** Command builders for 18 security tools, a 20-module bug bounty curriculum, and an interactive Scope Analyzer.
- **API Security & Code Review Arena:** OWASP API Top 10 exercises with an HTTP repeater console, plus side-by-side vulnerable vs. hardened code reviews in Python, Node.js, and PHP.
- **AI Security Mentor:** Local offline heuristic mentor with optional Google Gemini API integration.
- **Report Builder & Evidence Vault:** CVSS v3.1 calculator, HackerOne/Bugcrowd templates, Markdown/JSON export, and SHA-256 hashed completion certificates.

## Usage

1. Launch the local server and open `http://localhost:3000`.
2. Switch between Persian and English from the header as needed.
3. Follow the curriculum by rank, complete lessons, capture flags in the interactive labs, and pass rank exams to unlock promotion.
4. Export progress backups or vulnerability reports directly from the UI.

## Contributing

1. Fork the repository and create a branch for your changes.
2. Run `npm test` to verify unit tests pass.
3. Open a pull request describing your additions or fixes.

## License

MIT — see [LICENSE](LICENSE).
