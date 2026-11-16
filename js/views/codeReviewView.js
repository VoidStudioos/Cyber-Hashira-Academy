/* ==========================================================================
   CYBER HASHIRA ACADEMY — Source Code Review Academy View
   Interactive side-by-side code auditing & regression verification
   Adheres to Specification 16
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { CODE_REVIEW_CHALLENGES, getCodeReviewChallenge } from '../../content/codeReview/codeReviewData.js';

export async function renderCodeReviewView(params = {}) {
  const isFa = i18n.getLocale() === 'fa';
  let activeChallenge = CODE_REVIEW_CHALLENGES[0];

  setTimeout(() => {
    document.querySelectorAll('.cr-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cr-id');
        const ch = getCodeReviewChallenge(id);
        if (ch) {
          activeChallenge = ch;
          renderChallenge(ch);
          document.querySelectorAll('.cr-select-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });
  }, 100);

  function renderChallenge(ch) {
    const pane = document.getElementById('cr-detail-pane');
    if (!pane) return;

    pane.innerHTML = `
      <div class="card" style="margin-bottom: 1.5rem;">
        <div class="card-header">
          <div>
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.25rem;">
              <span class="badge badge-cyan">${ch.language}</span>
              <span class="badge badge-muted">${ch.framework}</span>
              <span class="badge badge-warning">${ch.difficulty}</span>
            </div>
            <h2 style="font-size: 1.25rem; color: var(--text-primary); margin: 0;">
              ${isFa ? ch.titleFa : ch.titleEn}
            </h2>
          </div>
        </div>
        <div class="card-body">
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">
            ${ch.explanationFa}
          </p>
          <div class="callout callout-danger" style="font-size: 0.85rem; margin-bottom: 0.75rem;">
            <strong>تحلیل ریسک و پیامد امنیتی:</strong> ${ch.riskAnalysisFa}
          </div>
          <div style="font-size: 0.82rem; color: var(--text-muted);">
            <strong>پیش‌شرط‌های رخداد حمله:</strong> ${ch.preconditionsFa}
          </div>
        </div>
      </div>

      <!-- Side-by-Side Diff View -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
        <div>
          <div style="padding: 0.5rem 1rem; background: rgba(244, 63, 94, 0.15); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: var(--radius-md) var(--radius-md) 0 0; font-weight: 700; color: #fb7185; font-size: 0.85rem;">
            ✕ کدهای آسیب‌پذیر (Vulnerable Implementation)
          </div>
          <pre style="border-radius: 0 0 var(--radius-md) var(--radius-md);"><code style="color: #fb7185;">${ch.vulnerableCode.trim()}</code></pre>
        </div>

        <div>
          <div style="padding: 0.5rem 1rem; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: var(--radius-md) var(--radius-md) 0 0; font-weight: 700; color: #34d399; font-size: 0.85rem;">
            ✓ کدهای اصلاح‌شده و مقاوم (Hardened Patch)
          </div>
          <pre style="border-radius: 0 0 var(--radius-md) var(--radius-md);"><code style="color: #34d399;">${ch.correctedCode.trim()}</code></pre>
        </div>
      </div>

      <!-- Verification & Regression Test -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">تست رگرسیون و اعتبارسنجی پچ (Regression Test)</h3>
        </div>
        <div class="card-body">
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
            ${ch.verificationFa}
          </p>
          <pre><code style="color: #38bdf8;">${ch.regressionTest.trim()}</code></pre>
        </div>
      </div>
    `;
  }

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.codeReview')}</h1>
        <div class="view-subtitle">آکادمی ممیزی سورس‌کد — کشف و اصلاح ریشه‌ای آسیب‌پذیری‌ها در پایتون، نود، جنگو و فلسک</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 280px 1fr; gap: 1.5rem;">
      <div class="card" style="padding: 1rem; height: fit-content;">
        <h4 style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.75rem;">
          چالش‌های ممیزی کد
        </h4>
        <div style="display: flex; flex-direction: column; gap: 0.35rem;">
          ${CODE_REVIEW_CHALLENGES.map((ch, idx) => `
            <button class="nav-item-link cr-select-btn ${idx === 0 ? 'active' : ''}" 
                    data-cr-id="${ch.id}" style="width: 100%; border: none; text-align: start; cursor: pointer;">
              <span class="nav-icon">🔍</span>
              <span class="nav-label" style="font-size: 0.82rem;">${isFa ? ch.titleFa : ch.titleEn}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div id="cr-detail-pane">
        <!-- Loaded by JS -->
      </div>
    </div>
  `;
}
