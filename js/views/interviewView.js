/* ==========================================================================
   CYBER HASHIRA ACADEMY — Technical Interview Practice Simulator View
   Adheres to Specification 17
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { INTERVIEW_QUESTIONS } from '../../content/careers/careersData.js';
import { toast } from '../components/toast.js';

export async function renderInterviewView() {
  const isFa = i18n.getLocale() === 'fa';
  let activeQuestion = INTERVIEW_QUESTIONS[0];

  setTimeout(() => {
    const evalBtn = document.getElementById('eval-interview-answer-btn');
    const answerTextarea = document.getElementById('interview-answer-textarea');
    const feedbackEl = document.getElementById('interview-feedback-box');

    if (evalBtn && answerTextarea) {
      evalBtn.addEventListener('click', () => {
        const text = answerTextarea.value.trim();
        if (text.length < 20) {
          toast.warning('لطفا پاسخ فنی کامل‌تری ثبت نمایید.');
          return;
        }

        feedbackEl.style.display = 'block';
        toast.success('پاسخ شما با موفقیت ارزیابی شد.');
      });
    }

    document.querySelectorAll('.interview-q-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-q-id');
        const q = INTERVIEW_QUESTIONS.find(item => item.id === qId);
        if (q) {
          activeQuestion = q;
          renderActiveQuestion(q);
          document.querySelectorAll('.interview-q-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });
  }, 100);

  function renderActiveQuestion(q) {
    const titleEl = document.getElementById('active-q-title');
    const pointsList = document.getElementById('active-q-expected-points');
    const feedbackBox = document.getElementById('interview-feedback-box');
    const textarea = document.getElementById('interview-answer-textarea');

    if (titleEl) titleEl.innerText = isFa ? q.questionFa : q.questionEn;
    if (textarea) textarea.value = '';
    if (feedbackBox) feedbackBox.style.display = 'none';

    if (pointsList) {
      pointsList.innerHTML = q.expectedPointsFa.map(p => `<li>${p}</li>`).join('');
    }
  }

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.interview')}</h1>
        <div class="view-subtitle">شبیه‌ساز مصاحبه‌های فنی شرکت‌های مطرح در حوزه‌های AppSec و Penetration Testing</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 280px 1fr; gap: 1.5rem;">
      <div class="card" style="padding: 1rem; height: fit-content;">
        <h4 style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.75rem;">
          بانک سوالات مصاحبه
        </h4>
        <div style="display: flex; flex-direction: column; gap: 0.35rem;">
          ${INTERVIEW_QUESTIONS.map((q, idx) => `
            <button class="nav-item-link interview-q-btn ${idx === 0 ? 'active' : ''}" 
                    data-q-id="${q.id}" style="width: 100%; border: none; text-align: start; cursor: pointer;">
              <span class="nav-icon">🎙️</span>
              <span class="nav-label" style="font-size: 0.8rem;">سوال ${i18n.formatNumber(idx + 1)} (${q.roleId})</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="badge badge-cyan">موقعیت شغلی مرتبط</span>
          <span class="badge badge-emerald">ارزیابی فنی استاندارد</span>
        </div>
        <div class="card-body">
          <h2 id="active-q-title" style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.25rem;">
            ${isFa ? activeQuestion.questionFa : activeQuestion.questionEn}
          </h2>

          <div class="form-group">
            <label class="form-label">پاسخ فنی و استدلال شما (Speech / Text Simulation):</label>
            <textarea id="interview-answer-textarea" class="form-control" rows="5" 
                      placeholder="پاسخ خود را همانند حضور در جلسه مصاحبه واقعی با لحن فنی بنویسید..."></textarea>
          </div>

          <button id="eval-interview-answer-btn" class="btn btn-primary" style="margin-bottom: 1.5rem;">
            تحلیل و تطبیق پاسخ با استانداردهای مصاحبه
          </button>

          <!-- Feedback & Expected Points -->
          <div id="interview-feedback-box" class="callout callout-info" style="display: none;">
            <h4 style="color: var(--accent-cyan); margin-bottom: 0.5rem;">نکات کلیدی مورد انتظار مصاحبه‌کننده:</h4>
            <ul id="active-q-expected-points" style="padding-inline-start: 1.25rem; font-size: 0.88rem; line-height: 1.7;">
              ${activeQuestion.expectedPointsFa.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}
