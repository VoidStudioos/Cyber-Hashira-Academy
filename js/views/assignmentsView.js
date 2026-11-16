/* ==========================================================================
   CYBER HASHIRA ACADEMY — Mandatory Assignments View
   Adheres to Specification 7 with draft saving, markdown/code submissions & grading
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { ASSIGNMENTS_DATA, getAssignmentById } from '../../content/assignments/assignmentsData.js';
import { AssignmentEngine } from '../engines/assignmentEngine.js';
import { toast } from '../components/toast.js';

export async function renderAssignmentsView(params = {}) {
  const currentId = params.id;
  const isFa = i18n.getLocale() === 'fa';

  if (currentId) {
    const asgn = getAssignmentById(currentId);
    if (!asgn) {
      return `
        <div class="card callout-danger" style="margin: 2rem;">
          <h3>تکلیف مورد نظر یافت نشد.</h3>
          <a href="#/assignments" class="btn btn-primary" style="margin-top: 1rem;">بازگشت به فهرست تکالیف</a>
        </div>
      `;
    }

    const submission = (await AssignmentEngine.getSubmission(currentId)) || {};
    const content = submission.content || asgn.defaultCodeTemplate || '';
    const status = submission.status || 'available';

    setTimeout(() => {
      const draftBtn = document.getElementById('save-draft-btn');
      const submitBtn = document.getElementById('submit-assignment-btn');
      const editor = document.getElementById('assignment-editor-textarea');

      if (draftBtn) {
        draftBtn.addEventListener('click', async () => {
          await AssignmentEngine.saveDraft(currentId, editor.value);
        });
      }

      if (submitBtn) {
        submitBtn.addEventListener('click', async () => {
          if (!editor.value.trim() || editor.value.trim().length < 20) {
            toast.error('محتوای ارسال شده بسیار کوتاه است. لطفا گزارش کامل خود را درج فرمایید.');
            return;
          }
          await AssignmentEngine.submitAssignment(currentId, editor.value);
          window.location.hash = '#/assignments';
        });
      }
    }, 100);

    return `
      <div class="view-header">
        <div class="view-title-group">
          <h1>${isFa ? asgn.titleFa : asgn.titleEn}</h1>
          <div class="view-subtitle">سطح تحصیلی: ${asgn.difficulty} | حداقل نمره قبولی: ${i18n.formatPercent(asgn.passingScore)}</div>
        </div>
        <div class="view-actions">
          <a href="#/assignments" class="btn btn-outline btn-sm">بازگشت به فهرست</a>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 340px; gap: 1.5rem;">
        <!-- Left: Workspace & Editor -->
        <div>
          <div class="card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
              <h3 class="card-title">دستورالعمل و الزامات تکلیف</h3>
              <span class="badge ${status === 'passed' ? 'badge-emerald' : status === 'underReview' ? 'badge-warning' : 'badge-muted'}">
                ${i18n.t(`status.${status}`) || status}
              </span>
            </div>
            <div class="card-body" style="line-height: 1.8;">
              <div style="white-space: pre-line; margin-bottom: 1.25rem;">
                ${isFa ? asgn.instructionsFa : asgn.instructionsEn}
              </div>
              <div class="callout callout-info">
                <strong>خروجی مورد انتظار:</strong> ${isFa ? asgn.expectedDeliverablesFa : asgn.expectedDeliverablesEn}
              </div>
            </div>
          </div>

          <!-- Submission Feedback if reviewed -->
          ${submission.feedback ? `
            <div class="card callout-success" style="margin-bottom: 1.5rem;">
              <h4 style="margin-bottom: 0.5rem; color: var(--accent-emerald);">بازخورد ارزیابی مدرس (نمره: ${submission.score}٪):</h4>
              <p style="margin: 0; color: var(--text-primary);">${submission.feedback}</p>
            </div>
          ` : ''}

          <!-- Editor -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">ویرایشگر ارسال گزارش و کد (Markdown / Code)</h3>
            </div>
            <div class="card-body">
              <textarea id="assignment-editor-textarea" class="form-control" 
                        style="height: 380px; font-family: var(--font-code); font-size: 0.88rem; direction: ltr; text-align: left;"
                        ${status === 'passed' ? 'disabled' : ''}>${content}</textarea>
            </div>
            <div class="card-footer">
              <button id="save-draft-btn" class="btn btn-secondary" ${status === 'passed' ? 'disabled' : ''}>
                ${i18n.t('actions.saveDraft')}
              </button>
              <button id="submit-assignment-btn" class="btn btn-primary" ${status === 'passed' ? 'disabled' : ''}>
                ${i18n.t('actions.submit')}
              </button>
            </div>
          </div>
        </div>

        <!-- Right: Rubric & Meta -->
        <div>
          <div class="card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
              <h3 class="card-title">معیارهای ارزیابی (Rubric)</h3>
            </div>
            <div class="card-body">
              <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                ${asgn.rubric.map(r => `
                  <div style="display: flex; justify-content: space-between; font-size: 0.82rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-subtle);">
                    <span style="color: var(--text-secondary);">${r.criterionFa}</span>
                    <strong class="text-cyan">${r.points} امتیاز</strong>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">ابزارهای الزامی</h3>
            </div>
            <div class="card-body">
              <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                ${asgn.requiredTools.map(t => `<span class="badge badge-cyan">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Catalog list of all assignments
  const submissions = await Promise.all(ASSIGNMENTS_DATA.map(a => AssignmentEngine.getSubmission(a.id)));

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.assignments')}</h1>
        <div class="view-subtitle">تکالیف الزامی و عملی هر رتبه تحصیلی — حداقل نمره قبولی برای ارتقاء: ۷۰٪</div>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${ASSIGNMENTS_DATA.map((asgn, i) => {
        const sub = submissions[i] || {};
        const status = sub.status || 'available';
        return `
          <div class="card card-interactive" onclick="window.location.hash = '#/assignment/${asgn.id}'">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
                  <span class="badge badge-cyan">سطح ${i18n.formatNumber(asgn.rank)}</span>
                  <span class="badge ${asgn.difficulty === 'Elite' ? 'badge-danger' : 'badge-emerald'}">${asgn.difficulty}</span>
                </div>
                <h3 style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.25rem;">
                  ${isFa ? asgn.titleFa : asgn.titleEn}
                </h3>
                <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0;">
                  مدت تخمینی: ${i18n.formatNumber(asgn.estimatedMinutes)} دقیقه | ابزارها: ${asgn.requiredTools.join(', ')}
                </p>
              </div>

              <div style="text-align: end;">
                <span class="badge ${status === 'passed' ? 'badge-emerald' : status === 'underReview' ? 'badge-warning' : 'badge-muted'}" style="margin-bottom: 0.5rem; display: inline-block;">
                  ${i18n.t(`status.${status}`) || status}
                </span>
                <div>
                  <button class="btn btn-outline btn-sm">مشاهده و ارسال</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
