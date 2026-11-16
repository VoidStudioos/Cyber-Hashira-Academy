/* ==========================================================================
   CYBER HASHIRA ACADEMY — Professional Vulnerability Report Builder View
   Industry-standard reporting, CVSS 3.1 calculator, JSON/MD export & print layout
   Adheres to Specification 19
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { CVSSCalculator } from '../utils/cvss.js';
import { toast } from '../components/toast.js';

export async function renderReportBuilderView() {
  const isFa = i18n.getLocale() === 'fa';

  setTimeout(() => {
    // Dynamic CVSS Calculator
    const avSelect = document.getElementById('cvss-av');
    const acSelect = document.getElementById('cvss-ac');
    const prSelect = document.getElementById('cvss-pr');
    const uiSelect = document.getElementById('cvss-ui');
    const sSelect = document.getElementById('cvss-s');
    const cSelect = document.getElementById('cvss-c');
    const iSelect = document.getElementById('cvss-i');
    const aSelect = document.getElementById('cvss-a');

    const scoreDisplay = document.getElementById('cvss-calculated-score');
    const severityPill = document.getElementById('cvss-severity-pill');
    const vectorStringEl = document.getElementById('cvss-vector-string');

    function recalculateCVSS() {
      if (!avSelect) return;
      const vector = {
        AV: avSelect.value,
        AC: acSelect.value,
        PR: prSelect.value,
        UI: uiSelect.value,
        S: sSelect.value,
        C: cSelect.value,
        I: iSelect.value,
        A: aSelect.value
      };
      const res = CVSSCalculator.calculate(vector);
      scoreDisplay.innerText = res.score.toFixed(1);
      severityPill.innerText = res.severity;
      severityPill.className = `badge ${res.severity === 'Critical' ? 'badge-danger' : res.severity === 'High' ? 'badge-warning' : 'badge-emerald'}`;
      vectorStringEl.innerText = res.vectorString;
    }

    [avSelect, acSelect, prSelect, uiSelect, sSelect, cSelect, iSelect, aSelect].forEach(el => {
      if (el) el.addEventListener('change', recalculateCVSS);
    });

    // Export JSON
    const exportJsonBtn = document.getElementById('export-report-json-btn');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        const report = gatherFormData();
        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vulnerability-report-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('گزارش با فرمت JSON دانلود شد.');
      });
    }

    // Export Markdown
    const exportMdBtn = document.getElementById('export-report-md-btn');
    if (exportMdBtn) {
      exportMdBtn.addEventListener('click', () => {
        const r = gatherFormData();
        const md = `# Vulnerability Report: ${r.title}
**Target:** \`${r.target}\`  
**Endpoint:** \`${r.endpoint}\`  
**Severity:** **${r.severity}** (CVSS: **${r.score}**)  
**Vector:** \`${r.vectorString}\`  

---

## 1. Description & Vulnerability Summary
${r.description}

## 2. Attack Preconditions
${r.preconditions}

## 3. Step-by-Step Reproduction Steps
${r.reproductionSteps}

## 4. Proof of Concept (PoC) & Evidence
\`\`\`http
${r.poc}
\`\`\`

## 5. Business & Technical Impact
${r.impact}

## 6. Remediation & Strategic Fix
${r.remediation}

---
*Report generated via Cyber Hashira Academy Professional Security Hub*
`;
        const blob = new Blob([md], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report-${Date.now()}.md`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('گزارش با فرمت استاندارد Markdown صادر شد.');
      });
    }

    // Print Layout
    const printBtn = document.getElementById('print-report-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    function gatherFormData() {
      return {
        title: document.getElementById('rep-title')?.value || 'Untitled Vulnerability',
        target: document.getElementById('rep-target')?.value || '',
        endpoint: document.getElementById('rep-endpoint')?.value || '',
        category: document.getElementById('rep-category')?.value || '',
        score: scoreDisplay?.innerText || '0.0',
        severity: severityPill?.innerText || 'None',
        vectorString: vectorStringEl?.innerText || '',
        description: document.getElementById('rep-desc')?.value || '',
        preconditions: document.getElementById('rep-precond')?.value || '',
        reproductionSteps: document.getElementById('rep-steps')?.value || '',
        poc: document.getElementById('rep-poc')?.value || '',
        impact: document.getElementById('rep-impact')?.value || '',
        remediation: document.getElementById('rep-remed')?.value || ''
      };
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.reportBuilder')}</h1>
        <div class="view-subtitle">تدوین گزارش‌های استاندارد HackerOne، Bugcrowd و تست نفوذ همراه با محاسبه‌گر دقیق CVSS v3.1</div>
      </div>
      <div class="view-actions">
        <button id="export-report-json-btn" class="btn btn-outline btn-sm">خروجی JSON</button>
        <button id="export-report-md-btn" class="btn btn-outline btn-sm">خروجی Markdown</button>
        <button id="print-report-btn" class="btn btn-primary btn-sm">نسخه چاپی / PDF</button>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 340px; gap: 1.5rem;">
      <!-- Main Form -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">مشخصات اصلی گزارش فنی آسیب‌پذیری</h3>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">عنوان آسیب‌پذیری (Vulnerability Title):</label>
            <input type="text" id="rep-title" class="form-control" 
                   value="BOLA in Invoice Retrieval Endpoint allows unauthorized financial data access" />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label class="form-label">سامانه / دارایی هدف (Target):</label>
              <input type="text" id="rep-target" class="form-control font-mono" value="https://api.target.com" style="direction: ltr;" />
            </div>
            <div class="form-group">
              <label class="form-label">اندپوینت آسیب‌پذیر (Vulnerable Endpoint):</label>
              <input type="text" id="rep-endpoint" class="form-control font-mono" value="/api/v1/invoices/:id" style="direction: ltr;" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">دسته‌بندی (Vulnerability Category):</label>
            <select id="rep-category" class="form-control">
              <option value="Broken Access Control (IDOR / BOLA)">Broken Access Control (IDOR / BOLA)</option>
              <option value="SQL Injection (SQLi)">SQL Injection (SQLi)</option>
              <option value="Cross-Site Scripting (XSS)">Cross-Site Scripting (XSS)</option>
              <option value="Server-Side Request Forgery (SSRF)">Server-Side Request Forgery (SSRF)</option>
              <option value="Authentication Flaw / JWT Bypass">Authentication Flaw / JWT Bypass</option>
              <option value="Remote Code Execution (RCE)">Remote Code Execution (RCE)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">شرح فنی و ریشه آسیب‌پذیری (Technical Description):</label>
            <textarea id="rep-desc" class="form-control" rows="3">اندپوینت صورتحساب‌ها مالکیت شناسه درخواستی را با نشست کلاینت مطابقت نمی‌دهد و هر کاربر احراز هویت‌شده می‌تواند اسناد سایر کاربران را استخراج کند.</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">پیش‌شرط‌های حمله (Preconditions):</label>
            <input type="text" id="rep-precond" class="form-control" value="داشتن یک حساب کاربری عادی و معتبر در سامانه." />
          </div>

          <div class="form-group">
            <label class="form-label">مراحل گام‌به‌گام بازتولید (Reproduction Steps):</label>
            <textarea id="rep-steps" class="form-control font-mono" rows="4" style="direction: ltr;">1. Log into portal with User A credentials.
2. Intercept request GET /api/v1/invoices/101 in Burp Suite.
3. Mutate path parameter to /api/v1/invoices/999 (User B).
4. Observe 200 OK response containing User B confidential invoice.</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">کد PoC یا درخواست HTTP خام (Proof of Concept):</label>
            <textarea id="rep-poc" class="form-control font-mono" rows="4" style="direction: ltr;">GET /api/v1/invoices/999 HTTP/1.1
Host: api.target.com
Authorization: Bearer <Victim_Token_User_A>
Accept: application/json</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">تاثیرات تجاری و امنیتی (Impact):</label>
            <textarea id="rep-impact" class="form-control" rows="2">نقض حریم خصوصی کاربران، افشای اطلاعات مالی و نقض الزامات استانداردهای GDPR و PCI-DSS.</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">راهکار اصلاحی و پچ امنیتی (Remediation):</label>
            <textarea id="rep-remed" class="form-control" rows="2">اعمال شرط مالکیت در کوئری: WHERE id = :id AND owner_id = :current_user_id در لایه دسترسی به داده‌ها.</textarea>
          </div>
        </div>
      </div>

      <!-- CVSS 3.1 Interactive Calculator Sidebar -->
      <div>
        <div class="card" style="margin-bottom: 1.5rem;">
          <div class="card-header">
            <h3 class="card-title">محاسبه‌گر امتیاز CVSS v3.1</h3>
          </div>
          <div class="card-body">
            <div style="text-align: center; margin-bottom: 1.25rem;">
              <div id="cvss-calculated-score" style="font-size: 2.8rem; font-weight: 900; line-height: 1; color: var(--color-danger);">
                8.6
              </div>
              <div id="cvss-severity-pill" class="badge badge-danger" style="margin-top: 0.5rem; font-size: 0.85rem;">
                High
              </div>
              <div id="cvss-vector-string" class="font-mono" style="font-size: 0.68rem; color: var(--text-muted); margin-top: 0.5rem; word-break: break-all;">
                CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N
              </div>
            </div>

            <!-- Vector Selectors -->
            <div style="display: flex; flex-direction: column; gap: 0.65rem; font-size: 0.8rem;">
              <div>
                <label>بردار حمله (Attack Vector):</label>
                <select id="cvss-av" class="form-control" style="font-size: 0.78rem;">
                  <option value="N" selected>Network (N) - 0.85</option>
                  <option value="A">Adjacent (A) - 0.62</option>
                  <option value="L">Local (L) - 0.55</option>
                  <option value="P">Physical (P) - 0.20</option>
                </select>
              </div>

              <div>
                <label>پیچیدگی حمله (Attack Complexity):</label>
                <select id="cvss-ac" class="form-control" style="font-size: 0.78rem;">
                  <option value="L" selected>Low (L) - 0.77</option>
                  <option value="H">High (H) - 0.44</option>
                </select>
              </div>

              <div>
                <label>سطح دسترسی مورد نیاز (Privileges):</label>
                <select id="cvss-pr" class="form-control" style="font-size: 0.78rem;">
                  <option value="N">None (N) - 0.85</option>
                  <option value="L" selected>Low (L) - 0.62</option>
                  <option value="H">High (H) - 0.27</option>
                </select>
              </div>

              <div>
                <label>تعامل کاربر (User Interaction):</label>
                <select id="cvss-ui" class="form-control" style="font-size: 0.78rem;">
                  <option value="N" selected>None (N) - 0.85</option>
                  <option value="R">Required (R) - 0.62</option>
                </select>
              </div>

              <div>
                <label>محدوده (Scope):</label>
                <select id="cvss-s" class="form-control" style="font-size: 0.78rem;">
                  <option value="U" selected>Unchanged (U)</option>
                  <option value="C">Changed (C)</option>
                </select>
              </div>

              <div>
                <label>نقض محرمانگی (Confidentiality):</label>
                <select id="cvss-c" class="form-control" style="font-size: 0.78rem;">
                  <option value="H" selected>High (H)</option>
                  <option value="L">Low (L)</option>
                  <option value="N">None (N)</option>
                </select>
              </div>

              <div>
                <label>نقض یکپارچگی (Integrity):</label>
                <select id="cvss-i" class="form-control" style="font-size: 0.78rem;">
                  <option value="H" selected>High (H)</option>
                  <option value="L">Low (L)</option>
                  <option value="N">None (N)</option>
                </select>
              </div>

              <div>
                <label>نقض دسترس‌پذیری (Availability):</label>
                <select id="cvss-a" class="form-control" style="font-size: 0.78rem;">
                  <option value="N" selected>None (N)</option>
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
