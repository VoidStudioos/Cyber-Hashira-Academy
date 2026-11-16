/* ==========================================================================
   CYBER HASHIRA ACADEMY — Examinations & Evaluations View
   Timed assessment runner, randomized questions, 80% passing gate & review
   Adheres to Specification 10
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { EXAMS_DATA, getExamById } from '../../content/examinations/examsData.js';
import { ExamEngine } from '../engines/examEngine.js';
import { toast } from '../components/toast.js';

let activeTimerInterval = null;

export async function renderExamsView(params = {}) {
  const currentId = params.id;
  const isFa = i18n.getLocale() === 'fa';

  if (currentId) {
    const exam = getExamById(currentId);
    if (!exam) {
      return `
        <div class="card callout-danger" style="margin: 2rem;">
          <h3>آزمون مورد نظر یافت نشد.</h3>
          <a href="#/exams" class="btn btn-primary" style="margin-top: 1rem;">بازگشت به آزمون‌ها</a>
        </div>
      `;
    }

    const session = ExamEngine.startExamSession(currentId);

    // Setup interactive timer and submit
    setTimeout(() => {
      let remainingSeconds = session.timeLimitMinutes * 60;
      const timerEl = document.getElementById('exam-countdown-timer');

      if (activeTimerInterval) clearInterval(activeTimerInterval);
      activeTimerInterval = setInterval(() => {
        remainingSeconds--;
        if (remainingSeconds <= 0) {
          clearInterval(activeTimerInterval);
          toast.warning('زمان قانونی آزمون به پایان رسید! ثبت خودکار پاسخ‌ها...');
          document.getElementById('finish-exam-btn')?.click();
          return;
        }

        const mins = Math.floor(remainingSeconds / 60);
        const secs = remainingSeconds % 60;
        if (timerEl) {
          timerEl.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
      }, 1000);

      // Question radio selections
      const userAnswers = {};
      document.querySelectorAll('.exam-option-input').forEach(input => {
        input.addEventListener('change', (e) => {
          const qId = e.target.name;
          const optIdx = parseInt(e.target.value, 10);
          userAnswers[qId] = optIdx;
        });
      });

      // Submit exam
      const finishBtn = document.getElementById('finish-exam-btn');
      if (finishBtn) {
        finishBtn.addEventListener('click', async () => {
          if (activeTimerInterval) clearInterval(activeTimerInterval);
          const result = await ExamEngine.gradeExam(currentId, userAnswers);

          // Render review screen in place
          const container = document.getElementById('exam-active-container');
          if (container) {
            container.innerHTML = `
              <div class="card" style="margin-bottom: 2rem; border-color: ${result.passed ? 'var(--accent-emerald)' : 'var(--color-danger)'};">
                <div style="text-align: center; padding: 1.5rem;">
                  <div style="font-size: 3rem; margin-bottom: 0.5rem;">${result.passed ? '🎉' : '❌'}</div>
                  <h2 style="color: ${result.passed ? 'var(--accent-emerald)' : 'var(--color-danger)'}; margin-bottom: 0.5rem;">
                    ${result.passed ? 'قبولی در آزمون صلاحیت رسمی' : 'عدم احراز حد نصاب قبولی'}
                  </h2>
                  <p style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.5rem;">
                    نمره کسب‌شده: <strong>${i18n.formatPercent(result.score)}</strong> (حداقل قبولی: ${exam.passingScore}٪)
                  </p>
                  <p style="font-size: 0.85rem; color: var(--text-muted);">
                    تعداد پاسخ‌های صحیح: ${i18n.formatNumber(result.correctCount)} از ${i18n.formatNumber(result.totalQuestions)}
                  </p>
                </div>
              </div>

              <!-- Question by Question Review -->
              <h3 style="margin-bottom: 1rem; color: var(--text-primary);">مرور تشریحی سوالات و پاسخ‌ها:</h3>
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${result.questionsBreakdown.map((q, idx) => `
                  <div class="card" style="border-inline-start: 4px solid ${q.isCorrect ? 'var(--accent-emerald)' : 'var(--color-danger)'};">
                    <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">
                      سوال ${i18n.formatNumber(idx + 1)}: ${exam.questions.find(item => item.id === q.questionId)?.questionFa}
                    </div>
                    <div style="font-size: 0.85rem; color: ${q.isCorrect ? 'var(--accent-emerald)' : 'var(--color-danger)'}; margin-bottom: 0.35rem;">
                      وضعیت: ${q.isCorrect ? '✓ پاسخ صحیح' : '✕ پاسخ نادرست'}
                    </div>
                    <div class="callout callout-info" style="font-size: 0.82rem; margin-top: 0.5rem;">
                      <strong>تحلیل استاندارد:</strong> ${q.explanationFa}
                    </div>
                  </div>
                `).join('')}
              </div>

              <div style="margin-top: 2rem; text-align: center;">
                <a href="#/exams" class="btn btn-primary">بازگشت به مرکز آزمون‌ها</a>
              </div>
            `;
          }
        });
      }
    }, 100);

    return `
      <div class="view-header">
        <div class="view-title-group">
          <h1>${isFa ? exam.titleFa : exam.titleEn}</h1>
          <div class="view-subtitle">آزمون رسمی احراز صلاحیت سطح ${i18n.formatNumber(exam.rank)}</div>
        </div>
        <div class="view-actions">
          <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--bg-card); padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--accent-cyan);">
            <span style="font-size: 1.1rem;">⏳</span>
            <span id="exam-countdown-timer" class="font-mono text-cyan" style="font-size: 1.15rem; font-weight: 800;">
              ${String(exam.timeLimitMinutes).padStart(2, '0')}:00
            </span>
          </div>
        </div>
      </div>

      <div id="exam-active-container">
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          ${session.questions.map((q, qIdx) => `
            <div class="card" style="padding: 1.5rem;">
              <div style="font-size: 1.05rem; font-weight: 700; color: var(--text-primary); margin-bottom: 1rem;">
                <span class="text-cyan">${i18n.formatNumber(qIdx + 1)}.</span> ${q.questionFa}
              </div>
              <div style="display: flex; flex-direction: column; gap: 0.65rem;">
                ${q.options.map((opt, optIdx) => `
                  <label class="kc-option-item" style="cursor: pointer; display: flex; align-items: center; gap: 0.75rem;">
                    <input type="radio" name="${q.id}" value="${optIdx}" class="exam-option-input" />
                    <span style="font-size: 0.9rem;">${opt}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top: 2rem; display: flex; justify-content: flex-end;">
          <button id="finish-exam-btn" class="btn btn-primary btn-lg">
            پایان آزمون و مشاهده کارنامه
          </button>
        </div>
      </div>
    `;
  }

  // Exams list
  const history = await Promise.all(EXAMS_DATA.map(e => ExamEngine.getExamHistory(e.id)));

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.examinations')}</h1>
        <div class="view-subtitle">آزمون‌های احراز صلاحیت رسمی — حداقل نمره ارتقاء به رتبه بعد: ۸۰٪</div>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${EXAMS_DATA.map((exam, i) => {
        const attempts = history[i] || [];
        const bestAttempt = attempts.sort((a, b) => b.score - a.score)[0];
        const isPassed = bestAttempt && bestAttempt.passed;

        return `
          <div class="card card-interactive" onclick="window.location.hash = '#/exam/${exam.id}'">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
                  <span class="badge badge-cyan">سطح ${i18n.formatNumber(exam.rank)}</span>
                  <span class="badge badge-muted">${i18n.formatNumber(exam.timeLimitMinutes)} دقیقه</span>
                  <span class="badge badge-warning">حداقل نمره: ${exam.passingScore}٪</span>
                </div>
                <h3 style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.25rem;">
                  ${isFa ? exam.titleFa : exam.titleEn}
                </h3>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
                  ${isFa ? exam.descriptionFa : exam.descriptionEn}
                </p>
              </div>

              <div style="text-align: end;">
                <span class="badge ${isPassed ? 'badge-emerald' : 'badge-muted'}" style="margin-bottom: 0.5rem; display: inline-block;">
                  ${isPassed ? `قبول شد (${bestAttempt.score}٪)` : 'ثبت‌نشده'}
                </span>
                <div>
                  <button class="btn btn-outline btn-sm">شروع آزمون</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
