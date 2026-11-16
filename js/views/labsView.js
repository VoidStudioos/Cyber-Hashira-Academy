/* ==========================================================================
   CYBER HASHIRA ACADEMY — Practical Laboratory Engine View
   Interactive vulnerability sandboxes, HTTP repeater, multi-tier hints & flags
   Adheres to Specification 8
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { LABS_DATA, getLabById } from '../../content/laboratories/labsData.js';
import { LabEngine } from '../engines/labEngine.js';
import { toast } from '../components/toast.js';

export async function renderLabsView(params = {}) {
  const currentId = params.id;
  const isFa = i18n.getLocale() === 'fa';

  if (currentId) {
    const lab = getLabById(currentId);
    if (!lab) {
      return `
        <div class="card callout-danger" style="margin: 2rem;">
          <h3>آزمایشگاه مورد نظر یافت نشد.</h3>
          <a href="#/labs" class="btn btn-primary" style="margin-top: 1rem;">بازگشت به فهرست آزمایشگاه‌ها</a>
        </div>
      `;
    }

    const labStatus = (await LabEngine.getLabStatus(currentId)) || {};
    const isPassed = labStatus.status === 'passed';

    setTimeout(() => {
      // Sandbox Execution
      const executeBtn = document.getElementById('run-sandbox-payload-btn');
      const payloadInput = document.getElementById('sandbox-payload-input');
      const responseConsole = document.getElementById('sandbox-response-view');

      if (executeBtn && payloadInput) {
        executeBtn.addEventListener('click', () => {
          const res = LabEngine.runSandboxExecution(lab.sandboxType, payloadInput.value);
          if (responseConsole) {
            responseConsole.innerText = typeof res === 'object' ? JSON.stringify(res, null, 2) : String(res);
          }
          if (res && res.flag) {
            toast.info(`فلگ کشف شد: ${res.flag}`);
            const flagInp = document.getElementById('flag-submission-input');
            if (flagInp) flagInp.value = res.flag;
          }
        });
      }

      // Flag Submission
      const flagBtn = document.getElementById('submit-flag-btn');
      const flagInput = document.getElementById('flag-submission-input');
      const notesInput = document.getElementById('evidence-notes-input');

      if (flagBtn && flagInput) {
        flagBtn.addEventListener('click', async () => {
          const result = await LabEngine.submitFlag(currentId, flagInput.value, notesInput?.value || '');
          if (result.success) {
            setTimeout(() => { window.location.hash = '#/labs'; }, 1000);
          }
        });
      }

      // Multi-tier hints toggling
      document.querySelectorAll('.hint-tier-header').forEach(h => {
        h.addEventListener('click', () => {
          const body = h.nextElementSibling;
          if (body) {
            body.style.display = body.style.display === 'none' ? 'block' : 'none';
          }
        });
      });
    }, 100);

    return `
      <div class="view-header">
        <div class="view-title-group">
          <h1>${isFa ? lab.nameFa : lab.nameEn}</h1>
          <div class="view-subtitle">دسته: ${lab.category} | محیط: ${lab.environment}</div>
        </div>
        <div class="view-actions">
          <a href="#/labs" class="btn btn-outline btn-sm">بازگشت به آزمایشگاه‌ها</a>
        </div>
      </div>

      <div class="lab-workspace-grid">
        <!-- Sidebar Info & Multi-tier Hints -->
        <div class="lab-sidebar-info">
          <div class="lab-objective-box">
            <strong>${i18n.t('labs.objective')}</strong>
            <p style="margin-top: 0.35rem; margin-bottom: 0;">${isFa ? lab.instructionsFa : lab.instructionsEn}</p>
          </div>

          <!-- Multi-tier Hints -->
          <div>
            <h4 style="font-size: 0.9rem; margin-bottom: 0.75rem; color: var(--accent-emerald);">
              💡 ${i18n.t('labs.hintsTitle')}
            </h4>
            <div class="hints-accordion-container">
              ${lab.hints.map(h => `
                <div class="hint-tier-card">
                  <div class="hint-tier-header">
                    <span>${isFa ? h.titleFa : h.titleEn}</span>
                    <span style="font-size: 0.75rem;">▼</span>
                  </div>
                  <div class="hint-tier-body" style="display: none;">
                    ${isFa ? h.textFa : h.textEn}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Solution Explanation -->
          <div style="font-size: 0.8rem; color: var(--text-muted); border-top: 1px solid var(--border-subtle); padding-top: 0.75rem;">
            <strong>راهکار اصلاحی پچ:</strong> ${lab.remediationFa}
          </div>
        </div>

        <!-- Interactive Sandbox Panel -->
        <div class="lab-sandbox-panel">
          <div class="sandbox-header-bar">
            <div class="sandbox-title-badge">
              <span class="sandbox-status-indicator"></span>
              <span>کنسول اجرایی شبیه‌ساز ایزوله (${lab.sandboxType.toUpperCase()})</span>
            </div>
            <span class="badge ${isPassed ? 'badge-emerald' : 'badge-cyan'}">
              ${isPassed ? '✓ تایید شده' : 'آماده اجرا'}
            </span>
          </div>

          <div style="padding: 1.25rem; background: var(--bg-secondary); border-bottom: 1px solid var(--border-subtle);">
            <label class="form-label font-mono" style="font-size: 0.82rem;">PAYLOAD / PARAMETER INPUT:</label>
            <div style="display: flex; gap: 0.75rem;">
              <input type="text" id="sandbox-payload-input" class="form-control font-mono" 
                     placeholder="پی‌لود یا متغیر تست نفوذ را وارد کنید..." style="direction: ltr;" />
              <button id="run-sandbox-payload-btn" class="btn btn-primary" style="white-space: nowrap;">
                ⚡ تست و اجرا
              </button>
            </div>
          </div>

          <!-- Sandbox Live Response View -->
          <div style="padding: 1.25rem; background: #07090e; flex: 1; min-height: 220px; overflow-y: auto;">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-code); margin-bottom: 0.5rem;">
              SIMULATED SERVER RESPONSE CONSOLE:
            </div>
            <pre id="sandbox-response-view" style="background: transparent; border: none; padding: 0; color: #34d399; font-size: 0.85rem;">[+] Sandbox initialized. Ready for parameter testing.</pre>
          </div>

          <!-- Flag Submission Section -->
          <div class="flag-submission-section">
            <label class="form-label" style="font-weight: 700; color: var(--text-primary); margin: 0;">
              ارسال فلگ کشف‌شده جهت اعتبارسنجی (Evidence Verification):
            </label>
            <div class="flag-input-group">
              <input type="text" id="flag-submission-input" class="form-control flag-input" 
                     placeholder="${i18n.t('labs.flagPlaceholder')}" 
                     value="${labStatus.submittedFlag || ''}"
                     ${isPassed ? 'disabled' : ''} />
              <button id="submit-flag-btn" class="btn btn-emerald" ${isPassed ? 'disabled' : ''}>
                ${isPassed ? '✓ قبولی ثبت شد' : i18n.t('actions.submitFlag')}
              </button>
            </div>
            <input type="text" id="evidence-notes-input" class="form-control" 
                   placeholder="یادداشت و متدولوژی اثبات (اختیاری)..." style="font-size: 0.8rem;" />
          </div>
        </div>
      </div>
    `;
  }

  // Labs catalog list
  const statuses = await Promise.all(LABS_DATA.map(l => LabEngine.getLabStatus(l.id)));

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.laboratories')}</h1>
        <div class="view-subtitle">محیط‌های عملی تعاملی — قبولی مشروط به اجرای واقعی تست و ثبت فلگ معتبر است</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 1.25rem;">
      ${LABS_DATA.map((lab, i) => {
        const isPassed = statuses[i]?.status === 'passed';
        return `
          <div class="card card-interactive" onclick="window.location.hash = '#/lab/${lab.id}'">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
              <div>
                <span class="badge badge-cyan" style="margin-bottom: 0.35rem;">سطح ${i18n.formatNumber(lab.rank)}</span>
                <h3 style="font-size: 1.05rem; color: var(--text-primary); margin-bottom: 0.25rem;">
                  ${isFa ? lab.nameFa : lab.nameEn}
                </h3>
                <span style="font-size: 0.75rem; color: var(--text-muted);">دسته‌بندی: ${lab.category}</span>
              </div>
              <span class="badge ${isPassed ? 'badge-emerald' : 'badge-muted'}">
                ${isPassed ? '✓ پاس شده' : 'انجام نشده'}
              </span>
            </div>

            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
              ${lab.objectivesFa[0]}
            </p>

            <div class="card-footer" style="padding-top: 0.75rem;">
              <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-code);">
                محیط: ${lab.sandboxType.toUpperCase()} Sandbox
              </span>
              <button class="btn btn-outline btn-sm">ورود به آزمایشگاه</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
