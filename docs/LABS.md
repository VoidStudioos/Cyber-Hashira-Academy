# Cyber Hashira Academy — Practical Laboratory System

## 1. Laboratory Engine Overview
Practical laboratories provide a safe, isolated environment where students execute real security payloads against simulated vulnerable systems and extract proof-of-concept flags.

## 2. Supported Built-in Sandboxes
1. **SQL Injection Sandbox:** In-memory query evaluation supporting UNION SELECT, ORDER BY, syntax errors, and schema dumping against `flag_store`.
2. **XSS Sandbox:** Safe DOM isolation simulating HTML attribute breakout and event handler execution.
3. **IDOR / BOLA Sandbox:** REST API simulator testing multi-tenant access control and object ID mutation.
4. **Command Injection Terminal:** POSIX shell simulator evaluating metacharacters (`;`, `|`, `&&`) and file access.
5. **JWT Tampering Sandbox:** JSON Web Token engine evaluating `none` algorithm confusion and privilege escalation.
6. **SSRF Metadata Simulator:** Cloud instance metadata fetcher evaluating Link-Local and decimal IP filter bypasses.

## 3. External Laboratory Integration
The platform provides step-by-step connection guides for:
- **PortSwigger Web Security Academy**
- **OWASP Juice Shop** (Docker container `bkimminich/juice-shop`)
- **DVWA** (Damn Vulnerable Web Application)
- **OWASP WebGoat**
- **Custom Local Docker Containers** via the Local Agent bridge.
