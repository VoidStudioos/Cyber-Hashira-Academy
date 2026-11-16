# Cyber Hashira Academy — Security Architecture & Guidelines

## 1. Application Security Measures
- **Output Encoding:** All dynamic student content and notes are safely escaped via `escapeHtml()` to eliminate Stored XSS risks in the UI.
- **Role Isolation:** Built-in role boundaries (Student, Instructor, Admin) ensure only authorized roles can access manual grading and audit logs.
- **Audit Trails:** All critical operations (rank overrides, certificate issuances, tool requests) are recorded in the `audit_logs` store.
- **Safe Sandboxing:** Laboratory payload executions are sandboxed and simulated in memory; no arbitrary operating system commands are ever executed in the browser without explicit user authorization and local agent confirmation.

## 2. Responsible Testing Ethics
All practical exercises remind students:
- Testing is permitted only on explicitly authorized targets under a written scope policy.
- Uncontrolled testing of public non-consenting systems is strictly prohibited.
