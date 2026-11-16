/* ==========================================================================
   CYBER HASHIRA ACADEMY — Student Records & Verifiable Certificates View
   Cryptographic SHA-256 certificate generation & academic transcript
   Adheres to Specification 22
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { db } from '../database/db.js';
import { STORES, DEFAULT_USER } from '../database/stores.js';
import { CryptoUtil } from '../utils/crypto.js';
import { modal } from '../components/modal.js';
import { toast } from '../components/toast.js';

export async function renderProfileView() {
  const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
  const assignments = await db.getAll(STORES.ASSIGNMENTS);
  const labs = await db.getAll(STORES.LABS);
  const exams = await db.getAll(STORES.EXAMS);

  const passedLabs = labs.filter(l => l.status === 'passed');
  const passedExams = exams.filter(e => e.passed);
  const passedAssignments = assignments.filter(a => a.status === 'passed');

  setTimeout(() => {
    const certBtn = document.getElementById('generate-cert-btn');
    if (certBtn) {
      certBtn.addEventListener('click', async () => {
        // Only eligible if rank requirements are actually met
        if (passedLabs.length === 0 || passedExams.length === 0) {
          toast.warning('صدور گواهینامه منوط به قبولی واقعی در آزمون و اتمام آزمایشگاه‌هاست ("خواندن به معنای تسلط نیست").');
          return;
        }

        const dateStr = new Date().toISOString().split('T')[0];
        const credentialId = await CryptoUtil.generateCredentialId(user.id, user.currentRank, dateStr);
        const hash = await CryptoUtil.sha256(`${user.fullName}_RANK_${user.currentRank}_${credentialId}`);

        modal.open({
          title: '📜 گواهینامه شایستگی رسمی سایبر هاشیرا',
          bodyHtml: `
            <div style="text-align: center; padding: 2rem; border: 2px solid var(--accent-emerald); border-radius: var(--radius-lg); background: linear-gradient(145deg, #07090e, #111723);">
              <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🛡️</div>
              <h2 style="font-size: 1.5rem; color: var(--accent-emerald); margin-bottom: 0.25rem;">CYBER HASHIRA ACADEMY</h2>
              <div style="font-size: 0.8rem; color: var(--text-muted); letter-spacing: 1px; margin-bottom: 1.5rem;">CERTIFICATE OF PRACTICAL SECURITY COMPETENCY</div>

              <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.5rem;">بدین‌وسیله گواهی می‌شود که:</p>
              <h3 style="font-size: 1.4rem; color: var(--text-primary); margin-bottom: 1rem;">${user.fullName} (${user.username})</h3>
              
              <p style="font-size: 0.9rem; color: var(--text-secondary); max-width: 500px; margin: 0 auto 1.5rem auto; line-height: 1.7;">
                با گذراندن موفقیت‌آمیز آزمون‌های رسمی، انجام آزمایشگاه‌های عملی و ممیزی شواهد نفوذ، صلاحیت فنی سطح 
                <strong class="text-cyan">${user.rankName}</strong> را احراز نموده است.
              </p>

              <div style="background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: var(--radius-md); font-family: var(--font-code); font-size: 0.75rem; color: var(--text-muted); text-align: start; margin-bottom: 1rem;">
                <div>CREDENTIAL ID: <span class="text-emerald">${credentialId}</span></div>
                <div>VERIFICATION SHA-256: <span class="text-cyan">${hash}</span></div>
                <div>DATE OF ISSUANCE: ${dateStr}</div>
              </div>

              <div style="font-size: 0.72rem; color: var(--text-muted);">
                * این مدرک گواهینامه اعتبارسنجی مهارت داخلی آکادمی سایبر هاشیرا است و از مدارک آکادمیک دولتی متمایز می‌باشد.
              </div>
            </div>
          `,
          footerHtml: `
            <button class="btn btn-outline" onclick="window.print()">چاپ رسمی گواهینامه</button>
            <button class="btn btn-primary" onclick="document.getElementById('global-modal-close').click()">تایید</button>
          `
        });
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>کارنامه و سوابق تحصیلی دانشجو</h1>
        <div class="view-subtitle">پرونده رسمی فعالیت‌ها، نتایج آزمون‌ها و گواهینامه‌های قابل راستی‌آزمایی</div>
      </div>
      <div class="view-actions">
        <button id="generate-cert-btn" class="btn btn-primary">
          📜 صدور گواهینامه سطح جاری
        </button>
      </div>
    </div>

    <!-- Student Profile Card -->
    <div class="card" style="margin-bottom: 2rem;">
      <div style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
        <div style="width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan)); display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 900; color: #000;">
          H
        </div>
        <div>
          <h2 style="font-size: 1.4rem; color: var(--text-primary); margin-bottom: 0.25rem;">${user.fullName}</h2>
          <div style="display: flex; gap: 0.5rem; align-items: center; font-size: 0.85rem; color: var(--text-muted);">
            <span>نام کاربری: <strong>${user.username}</strong></span> •
            <span>نقش فعال: <strong class="text-emerald">${i18n.t(`roles.${user.role}`)}</strong></span> •
            <span>سطح تحصیلی: <strong class="text-cyan">${user.rankName} (سطح ${user.currentRank})</strong></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Academic Transcript -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">ریز نمرات و کارنامه فعالیت‌های عملی (Academic Transcript)</h3>
      </div>
      <div class="card-body">
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
          <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--accent-emerald);">${passedExams.length}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">آزمون‌های رسمی پاس‌شده</div>
          </div>
          <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--accent-cyan);">${passedLabs.length}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">آزمایشگاه‌های تاییدشده با فلگ</div>
          </div>
          <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--color-warning);">${passedAssignments.length}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">تکالیف ارزیابی و تاییدشده</div>
          </div>
        </div>

        <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-primary);">تاریخچه نتایج آزمون‌ها:</h4>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>شناسه آزمون</th>
                <th>نمره</th>
                <th>نتیجه</th>
                <th>تاریخ اتمام</th>
              </tr>
            </thead>
            <tbody>
              ${exams.length === 0 ? `
                <tr><td colspan="4" style="text-align: center; color: var(--text-muted);">هنوز در آزمونی شرکت نکرده‌اید.</td></tr>
              ` : exams.map(e => `
                <tr>
                  <td class="font-mono">${e.examId}</td>
                  <td><strong>${e.score}٪</strong></td>
                  <td><span class="badge ${e.passed ? 'badge-emerald' : 'badge-danger'}">${e.passed ? 'قبول' : 'مردود'}</span></td>
                  <td>${new Date(e.completedAt).toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
