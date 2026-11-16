/* ==========================================================================
   CYBER HASHIRA ACADEMY — Bug Bounty Professional Track View
   20 Structured methodology modules, scope analyzer & simulated program
   Adheres to Specification 14
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { BUG_BOUNTY_MODULES, SIMULATED_BOUNTY_PROGRAM } from '../../content/bugBounty/bugBountyData.js';

export async function renderBugBountyView() {
  const isFa = i18n.getLocale() === 'fa';
  const prog = SIMULATED_BOUNTY_PROGRAM;

  setTimeout(() => {
    const scopeCheckBtn = document.getElementById('check-target-scope-btn');
    const scopeInput = document.getElementById('scope-target-input');
    const scopeResultEl = document.getElementById('scope-check-result');

    if (scopeCheckBtn && scopeInput) {
      scopeCheckBtn.addEventListener('click', () => {
        const query = scopeInput.value.trim().toLowerCase();
        if (!query) return;

        const match = prog.scope.find(s => {
          if (s.target.startsWith('*.')) {
            const root = s.target.slice(2);
            return query.endsWith(root);
          }
          return query.includes(s.target);
        });

        if (match) {
          scopeResultEl.innerHTML = `
            <div class="callout ${match.inScope ? 'callout-success' : 'callout-danger'}" style="margin-top: 1rem;">
              <strong>نتیجه بررسی محدوده:</strong> دامنه <code>${query}</code> 
              ${match.inScope ? '✓ مجاز (IN-SCOPE) است و واجد دریافت پاداش می‌باشد.' : '✕ غیرمجاز (OUT-OF-SCOPE) است. انجام تست روی این دارایی تخلف محسوب می‌شود.'}
            </div>
          `;
        } else {
          scopeResultEl.innerHTML = `
            <div class="callout callout-warning" style="margin-top: 1rem;">
              <strong>نتیجه:</strong> دارایی وارد شده در سیاست رسمی قید نشده است و باید Out-of-Scope تلقی گردد.
            </div>
          `;
        }
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.bugBounty')}</h1>
        <div class="view-subtitle">مسیر حرفه‌ای ۲۰ مرحله‌ای شکار آسیب‌پذیری و شبیه‌ساز برنامه هدف</div>
      </div>
      <div class="view-actions">
        <a href="#/report-builder" class="btn btn-primary">
          📝 ایجاد گزارش باگ استاندارد
        </a>
      </div>
    </div>

    <!-- Simulated Target Program Brief -->
    <div class="card" style="margin-bottom: 2rem; border-color: rgba(6, 182, 212, 0.4);">
      <div class="card-header">
        <div>
          <span class="badge badge-emerald">برنامه تمرینی شبیه‌سازی‌شده</span>
          <h2 style="font-size: 1.3rem; color: var(--text-primary); margin: 0.25rem 0 0 0;">${prog.programName}</h2>
        </div>
        <span class="badge badge-cyan" style="font-size: 0.85rem;">سقف پاداش: ${prog.rewardRange}</span>
      </div>
      <div class="card-body">
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          سیاست امنیتی (Safe Harbor): <strong>${prog.safeHarbor}</strong> — تست‌کنندگان موظف به رعایت دقیق قوانین زیر هستند.
        </p>

        <!-- Interactive Scope Checker Tool -->
        <div style="background: var(--bg-tertiary); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
          <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--accent-cyan);">
            🔍 ارزیاب هوشمند محدوده مجاز (Scope Analyzer):
          </h4>
          <div style="display: flex; gap: 0.75rem;">
            <input type="text" id="scope-target-input" class="form-control font-mono" 
                   placeholder="مثال: app.apex-logistics.test یا status.apex-logistics.test" style="direction: ltr;" />
            <button id="check-target-scope-btn" class="btn btn-cyan" style="white-space: nowrap;">
              بررسی محدوده
            </button>
          </div>
          <div id="scope-check-result"></div>
        </div>

        <!-- Scope Table -->
        <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-primary);">جدول رسمی دامنه‌های مجاز و غیرمجاز:</h4>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>هدف (Target)</th>
                <th>نوع دارایی</th>
                <th>وضعیت محدوده</th>
                <th>پاداش</th>
              </tr>
            </thead>
            <tbody>
              ${prog.scope.map(s => `
                <tr>
                  <td class="font-mono text-cyan">${s.target}</td>
                  <td>${s.type}</td>
                  <td><span class="badge ${s.inScope ? 'badge-emerald' : 'badge-danger'}">${s.inScope ? 'In-Scope' : 'Out-of-Scope'}</span></td>
                  <td>${s.eligibleForBounty ? 'واجد پاداش' : 'بدون پاداش'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- 20-Stage Methodology -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">۲۰ ماژول متدولوژی حرفه‌ای شکار آسیب‌پذیری</h3>
      </div>
      <div class="card-body">
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem;">
          ${BUG_BOUNTY_MODULES.map(m => `
            <div class="card" style="background: var(--bg-secondary); padding: 1rem;">
              <h4 style="font-size: 0.92rem; color: var(--text-primary); margin-bottom: 0.35rem;">
                ${isFa ? m.titleFa : m.titleEn}
              </h4>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">
                ${m.descFa}
              </p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
