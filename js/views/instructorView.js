/* ==========================================================================
   CYBER HASHIRA ACADEMY — Instructor & Admin Workbench View
   Grading queue, audit logs & administrative overrides (Specification 21)
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { AssignmentEngine } from '../engines/assignmentEngine.js';
import { PromotionEngine } from '../engines/promotionEngine.js';
import { AuditService } from '../services/auditService.js';
import { toast } from '../components/toast.js';

export async function renderInstructorView() {
  const submissions = await db.getAll(STORES.ASSIGNMENTS);
  const auditLogs = await AuditService.getLogs(15);
  const pendingSubmissions = submissions.filter(s => s.status === 'underReview' || s.status === 'submitted');

  setTimeout(() => {
    // Quick Grading Buttons
    document.querySelectorAll('.instructor-grade-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const asgnId = btn.getAttribute('data-asgn-id');
        const scoreInput = document.getElementById(`grade-score-${asgnId}`);
        const feedbackInput = document.getElementById(`grade-feedback-${asgnId}`);

        const score = parseInt(scoreInput?.value || '85', 10);
        const feedback = feedbackInput?.value.trim() || 'ارزیابی انجام شد و معیارهای فنی تایید گردید.';

        await AssignmentEngine.evaluateSubmission(asgnId, {
          score,
          feedback,
          reviewer: 'Chief Instructor'
        });

        toast.success(`تکلیف ${asgnId} با نمره ${score}٪ ثبت شد.`);
        window.dispatchEvent(new CustomEvent('app-re-render'));
      });
    });

    // Rank Override Button
    const overrideBtn = document.getElementById('override-rank-btn');
    if (overrideBtn) {
      overrideBtn.addEventListener('click', async () => {
        const rankSelect = document.getElementById('override-rank-select');
        const reasonInput = document.getElementById('override-reason-input');

        const targetRank = parseInt(rankSelect.value, 10);
        const reason = reasonInput.value.trim();

        try {
          await PromotionEngine.instructorOverrideRank(targetRank, reason);
          window.dispatchEvent(new CustomEvent('app-re-render'));
        } catch (e) {
          toast.error(e.message);
        }
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.instructor')}</h1>
        <div class="view-subtitle">میز کار مربی ارشد و مدیریت سامانه — ارزیابی تکالیف، کنترل ارتقاء و بررسی لاگ‌های امنیتی</div>
      </div>
    </div>

    <!-- Submissions Pending Review -->
    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <h3 class="card-title">صف تکالیف در انتظار ارزیابی (${pendingSubmissions.length})</h3>
        <span class="badge ${pendingSubmissions.length > 0 ? 'badge-warning' : 'badge-emerald'}">
          ${pendingSubmissions.length > 0 ? 'نیازمند بررسی' : 'صف خالی'}
        </span>
      </div>
      <div class="card-body">
        ${pendingSubmissions.length === 0 ? `
          <div style="text-align: center; color: var(--text-muted); padding: 1.5rem;">
            هیچ تکلیف جدیدی در انتظار نمره‌دهی نیست.
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${pendingSubmissions.map(sub => `
              <div class="card" style="background: var(--bg-secondary); padding: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                  <strong>شناسه تکلیف: <code class="font-mono text-cyan">${sub.id}</code></strong>
                  <span class="badge badge-warning">${sub.status}</span>
                </div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
                  ارسال شده در: ${new Date(sub.submittedAt || Date.now()).toLocaleString()}
                </div>
                <div style="display: flex; gap: 0.75rem; align-items: center;">
                  <input type="number" id="grade-score-${sub.id}" class="form-control" 
                         value="85" min="0" max="100" style="width: 90px;" placeholder="نمره (۰-۱۰۰)" />
                  <input type="text" id="grade-feedback-${sub.id}" class="form-control" 
                         value="گزارش با دقت نگارش شده است و مراحل بازتولید اثبات گردید." placeholder="بازخورد ارزیابی..." />
                  <button class="btn btn-primary instructor-grade-btn" data-asgn-id="${sub.id}" style="white-space: nowrap;">
                    ثبت نمره و تایید
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>

    <!-- Instructor Manual Rank Override -->
    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <h3 class="card-title">تغییر دستی سطح تحصیلی دانشجو (Administrative Override)</h3>
        <span class="badge badge-danger">دارای سوابق ممیزی (Audit Trail)</span>
      </div>
      <div class="card-body">
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
          طبق بند ۲۱ سند معماری، هرگونه تغییر دستی رتبه تنها با ثبت دلیل مستند، نام مدرس و در قالب لاگ امنیتی غیرقابل دستکاری امکان‌پذیر است.
        </p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <select id="override-rank-select" class="form-control" style="width: 200px;">
            <option value="1">Rank 1: NOVICE</option>
            <option value="2">Rank 2: APPRENTICE</option>
            <option value="3">Rank 3: PRACTITIONER</option>
            <option value="4">Rank 4: ADVANCED</option>
            <option value="5">Rank 5: EXPERT</option>
            <option value="6">Rank 6: ELITE</option>
          </select>
          <input type="text" id="override-reason-input" class="form-control" 
                 placeholder="دلیل و توجیه مستند تغییر رتبه (اجباری)..." style="flex: 1; min-width: 250px;" />
          <button id="override-rank-btn" class="btn btn-warning" style="white-space: nowrap;">
            اعمال تغییر سطح
          </button>
        </div>
      </div>
    </div>

    <!-- Real Audit Logs -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">گزارش‌های ممیزی امنیتی و رخدادها (Audit Logs)</h3>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>زمان</th>
                <th>نوع رویداد</th>
                <th>عامل</th>
                <th>جزئیات</th>
              </tr>
            </thead>
            <tbody>
              ${auditLogs.map(log => `
                <tr>
                  <td style="font-size: 0.78rem;">${new Date(log.timestamp).toLocaleString()}</td>
                  <td><span class="badge badge-cyan">${log.action}</span></td>
                  <td>${log.actor}</td>
                  <td style="font-size: 0.8rem; font-family: var(--font-code); color: var(--text-secondary);">
                    ${typeof log.details === 'object' ? JSON.stringify(log.details) : log.details}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
