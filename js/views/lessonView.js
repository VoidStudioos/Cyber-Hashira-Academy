/* ==========================================================================
   CYBER HASHIRA ACADEMY — 15-Part Rigorous Lesson Reader View
   Adheres to Specification 6 with interactive knowledge checks & progress commit
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { getLessonById } from '../../content/lessons/index.js';
import { ProgressService } from '../services/progressService.js';
import { toast } from '../components/toast.js';

export async function renderLessonView(params = {}) {
  const lessonId = params.id;
  const lesson = getLessonById(lessonId);

  if (!lesson) {
    return `
      <div class="card callout-danger" style="margin: 2rem;">
        <h3>درسنامه مورد نظر یافت نشد.</h3>
        <a href="#/curriculum" class="btn btn-primary" style="margin-top: 1rem;">بازگشت به برنامه آموزشی</a>
      </div>
    `;
  }

  const isFa = i18n.getLocale() === 'fa';
  const title = isFa ? lesson.titleFa : lesson.titleEn;
  const objectives = isFa ? lesson.objectivesFa : lesson.objectivesEn;

  // Setup DOM event after render
  setTimeout(() => {
    // Setup Knowledge Check Buttons
    document.querySelectorAll('.kc-option-item').forEach(item => {
      item.addEventListener('click', () => {
        const parent = item.closest('.knowledge-check-card');
        const correct = item.getAttribute('data-correct') === 'true';
        const feedbackEl = parent.querySelector('.kc-feedback');
        
        parent.querySelectorAll('.kc-option-item').forEach(opt => {
          opt.classList.remove('correct', 'incorrect');
          if (opt.getAttribute('data-correct') === 'true') {
            opt.classList.add('correct');
          }
        });

        if (!correct) {
          item.classList.add('incorrect');
        }

        if (feedbackEl) {
          feedbackEl.style.display = 'block';
        }
      });
    });

    // Setup Copy Code Buttons
    document.querySelectorAll('.code-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const codeText = btn.closest('.code-block-wrapper').querySelector('code').innerText;
        navigator.clipboard.writeText(codeText).then(() => {
          btn.innerText = i18n.t('actions.copied');
          setTimeout(() => btn.innerText = i18n.t('actions.copyCode'), 2000);
        });
      });
    });

    // Mark as completed button
    const completeBtn = document.getElementById('complete-lesson-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', async () => {
        await ProgressService.markLessonCompleted(lesson.id, lesson.moduleId, lesson.rank);
        toast.success('درس با موفقیت مطالعه و در سوابق تحصیلی شما ثبت شد.');
        completeBtn.disabled = true;
        completeBtn.innerHTML = '✓ تکمیل شده';
      });
    }
  }, 100);

  return `
    <div class="lesson-layout">
      <!-- Table of Contents Sidebar -->
      <aside class="lesson-sidebar-toc">
        <div class="toc-title">فهرست بخش‌های درسنامه</div>
        <ul class="toc-list">
          <li class="toc-item"><a href="#sec-objectives">۱. اهداف یادگیری</a></li>
          <li class="toc-item"><a href="#sec-terminology">۲. اصطلاحات فنی</a></li>
          <li class="toc-item"><a href="#sec-content">۳. تحلیل مفهومی و عمیق</a></li>
          <li class="toc-item"><a href="#sec-diagram">۴. دیاگرام ساختاری</a></li>
          <li class="toc-item"><a href="#sec-code">۵. نمونه کد و پی‌لود</a></li>
          <li class="toc-item"><a href="#sec-scenario">۶. سناریوی حمله واقعی</a></li>
          <li class="toc-item"><a href="#sec-defense">۷. راهکارهای تدافعی</a></li>
          <li class="toc-item"><a href="#sec-kc">۸. آزمون سریع مفهومی</a></li>
          <li class="toc-item"><a href="#sec-exercises">۹. تمرین‌های کاربردی</a></li>
          <li class="toc-item"><a href="#sec-refs">۱۰. مراجع رسمی و استاندارد</a></li>
        </ul>
      </aside>

      <!-- Main Lesson Article -->
      <article class="lesson-article">
        <div class="lesson-meta-bar">
          <span class="badge badge-emerald">سطح تحصیلی ${i18n.formatNumber(lesson.rank)}</span>
          <span class="badge badge-cyan">زمان مطالعه: ${i18n.formatNumber(lesson.estimatedMinutes)} دقیقه</span>
          <span class="badge badge-muted">ماژول: ${lesson.moduleId}</span>
        </div>

        <h1 style="font-size: 1.85rem; margin-bottom: 1.5rem; color: var(--text-primary);">${title}</h1>

        <!-- 1. Learning Objectives -->
        <section id="sec-objectives" style="margin-bottom: 2rem;">
          <h2>۱. اهداف یادگیری تخصصی (Learning Objectives)</h2>
          <ul>
            ${objectives.map(o => `<li>${o}</li>`).join('')}
          </ul>
        </section>

        <!-- 2. Technical Terminology -->
        <section id="sec-terminology" style="margin-bottom: 2rem;">
          <h2>۲. واژه‌نامه و اصطلاحات کلیدی (Terminology)</h2>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${(lesson.terminology || []).map(t => `
              <div style="background: var(--bg-tertiary); padding: 0.85rem 1rem; border-radius: var(--radius-md); border-inline-start: 3px solid var(--accent-cyan);">
                <strong class="font-mono text-cyan">${t.term}:</strong> ${t.defFa}
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 3. Detailed Explanation -->
        <section id="sec-content" style="margin-bottom: 2rem;">
          <h2>۳. کالبدشکافی عمیق فنی (Technical Breakdown)</h2>
          <div style="line-height: 1.85;">
            ${lesson.contentFa.replace(/\n\n/g, '<p></p>')}
          </div>
        </section>

        <!-- 4. Architecture Diagram -->
        ${lesson.diagram ? `
          <section id="sec-diagram" style="margin-bottom: 2rem;">
            <h2>۴. دیاگرام ساختاری جریان داده (Sequence Diagram)</h2>
            <pre><code>${lesson.diagram.trim()}</code></pre>
          </section>
        ` : ''}

        <!-- 5. Code Examples -->
        ${lesson.codeSnippet ? `
          <section id="sec-code" style="margin-bottom: 2rem;">
            <h2>۵. نمونه کد اجرایی و تحلیل پی‌لود (Code Analysis)</h2>
            <div class="code-block-wrapper">
              <div class="code-block-header">
                <span>اسکریپت و پی‌لود فنی</span>
                <button class="code-copy-btn">${i18n.t('actions.copyCode')}</button>
              </div>
              <pre><code>${lesson.codeSnippet.trim()}</code></pre>
            </div>
          </section>
        ` : ''}

        <!-- 6. Realistic Security Scenario -->
        ${lesson.securityScenario ? `
          <section id="sec-scenario" class="security-scenario-card">
            <div class="security-scenario-header">
              <span>⚠️</span>
              <span>۶. سناریوی واقعی در دنیای نفوذ (Real-World Attack Scenario)</span>
            </div>
            <div style="font-size: 0.95rem; line-height: 1.8;">
              ${lesson.securityScenario.trim()}
            </div>
          </section>
        ` : ''}

        <!-- 7. Common Mistakes & Defensive Recommendations -->
        <section id="sec-defense" class="defensive-guidance-card">
          <div class="defensive-guidance-header">
            <span>🛡️</span>
            <span>۷. رهنمودهای دفاعی و اشتباهات رایج (Defensive Engineering)</span>
          </div>
          <h4 style="margin-top: 0.5rem; color: var(--color-warning);">اشتباهات رایج توسعه‌دهندگان:</h4>
          <ul>
            ${(lesson.commonMistakes || []).map(m => `<li>${m}</li>`).join('')}
          </ul>
          <h4 style="margin-top: 1rem; color: var(--accent-emerald);">توصیه‌های تدافعی استاندارد:</h4>
          <ul>
            ${(lesson.defensiveRecommendations || []).map(r => `<li>${r}</li>`).join('')}
          </ul>
        </section>

        <!-- 8. Knowledge-Check Questions -->
        <section id="sec-kc">
          <h2>۸. آزمون سریع مفهومی (Knowledge Check)</h2>
          ${(lesson.knowledgeCheck || []).map((kc, idx) => `
            <div class="knowledge-check-card">
              <div class="knowledge-check-title">
                <span>❓</span>
                <span>سوال ${i18n.formatNumber(idx + 1)}: ${kc.question}</span>
              </div>
              <div class="kc-options">
                ${kc.options.map((opt, oIdx) => `
                  <div class="kc-option-item" data-correct="${oIdx === kc.correctIndex}">
                    <span style="font-weight: 700;">${String.fromCharCode(65 + oIdx)}.</span>
                    <span>${opt}</span>
                  </div>
                `).join('')}
              </div>
              <div class="kc-feedback callout callout-info" style="display: none; margin-top: 1rem;">
                <strong>تحلیل پاسخ:</strong> ${kc.explanation}
              </div>
            </div>
          `).join('')}
        </section>

        <!-- 9. Practical Exercises -->
        <section id="sec-exercises" style="margin-top: 2rem;">
          <h2>۹. تمرین‌های عملی الزامی (Hands-on Exercises)</h2>
          <ul>
            ${(lesson.practicalExercises || []).map(e => `<li>${e}</li>`).join('')}
          </ul>
        </section>

        <!-- 10. Official References -->
        <section id="sec-refs" style="margin-top: 2rem;">
          <h2>۱۰. مراجع رسمی و استانداردها (Official References)</h2>
          <ul>
            ${(lesson.references || []).map(ref => `
              <li><a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.title} ↗</a></li>
            `).join('')}
          </ul>
        </section>

        <!-- 11. Completion Action Footer -->
        <div class="lesson-navigation-footer">
          <a href="#/curriculum" class="btn btn-outline">بازگشت به برنامه</a>
          <button id="complete-lesson-btn" class="btn btn-primary">
            ✓ تایید مطالعه کامل و ثبت در سوابق
          </button>
        </div>
      </article>
    </div>
  `;
}
