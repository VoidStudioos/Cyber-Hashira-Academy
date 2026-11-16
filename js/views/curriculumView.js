/* ==========================================================================
   CYBER HASHIRA ACADEMY — Curriculum & Ranks View
   Enforces progressive 6-tier ranks hierarchy with entry & graduation gates
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { RANKS_DATA } from '../../content/curriculum/ranks.js';
import { getLessonsByRank } from '../../content/lessons/index.js';
import { PromotionEngine } from '../engines/promotionEngine.js';
import { state } from '../state.js';

export async function renderCurriculumView() {
  const user = state.getUser();
  const currentRank = user.currentRank || 1;

  const ranksHtml = await Promise.all(RANKS_DATA.map(async (rank) => {
    const isUnlocked = await PromotionEngine.isRankUnlocked(rank.id);
    const isCurrent = rank.id === currentRank;
    const lessons = getLessonsByRank(rank.id);

    return `
      <div class="rank-section ${isUnlocked ? '' : 'locked'}" style="margin-bottom: 2rem;">
        <div class="rank-header">
          <div class="rank-title-group">
            <span style="font-size: 1.8rem;">${rank.icon}</span>
            <div>
              <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                <span class="badge ${rank.badgeClass}">${rank.name}</span>
                ${isCurrent ? '<span class="badge badge-emerald">سطح جاری شما</span>' : ''}
                ${!isUnlocked ? '<span class="badge badge-danger">🔒 قفل است</span>' : ''}
              </div>
              <h3 style="color: var(--text-primary); font-size: 1.25rem;">${i18n.getLocale() === 'fa' ? rank.nameFa : rank.name}</h3>
            </div>
          </div>
          <div style="text-align: end;">
            <span style="font-size: 0.8rem; color: var(--text-muted);">${i18n.formatNumber(lessons.length)} درسنامه تخصصی</span>
          </div>
        </div>

        <div style="padding: 1.25rem 1.75rem; background: var(--bg-tertiary); border-bottom: 1px solid var(--border-subtle); font-size: 0.85rem; color: var(--text-secondary);">
          <div style="margin-bottom: 0.35rem;"><strong>شرایط ورود:</strong> ${i18n.getLocale() === 'fa' ? rank.entryRequirements.descriptionFa : rank.entryRequirements.descriptionEn}</div>
          <div><strong>شرایط فارغ‌التحصیلی:</strong> آزمون حداقل ${i18n.formatPercent(rank.graduationRequirements.examMinScore)} | تکالیف حداقل ${i18n.formatPercent(rank.graduationRequirements.assignmentMinScore)} | تکمیل تمام آزمایشگاه‌ها</div>
        </div>

        <div class="module-list">
          ${rank.modules.map(mod => `
            <div style="margin-bottom: 1rem;">
              <h4 style="font-size: 0.95rem; color: var(--accent-cyan); margin-bottom: 0.5rem;">
                📁 ${i18n.getLocale() === 'fa' ? mod.titleFa : mod.titleEn}
              </h4>
              <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.75rem;">
                ${i18n.getLocale() === 'fa' ? mod.descriptionFa : mod.descriptionEn}
              </p>
              <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                ${mod.lessons.map(lessonId => {
                  const lesson = lessons.find(l => l.id === lessonId);
                  if (!lesson) return '';
                  return `
                    <div class="module-item-card ${isUnlocked ? '' : 'locked'}">
                      <div>
                        <div style="font-weight: 600; color: var(--text-primary); font-size: 0.9rem;">
                          📖 ${i18n.getLocale() === 'fa' ? lesson.titleFa : lesson.titleEn}
                        </div>
                        <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">
                          مدت تخمینی: ${i18n.formatNumber(lesson.estimatedMinutes)} دقیقه
                        </div>
                      </div>
                      <div>
                        ${isUnlocked
                          ? `<a href="#/lesson/${lesson.id}" class="btn btn-outline btn-sm">مشاهده درسنامه</a>`
                          : `<span class="badge badge-muted">قفل پیش‌نیاز</span>`}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }));

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.curriculum')}</h1>
        <div class="view-subtitle">ساختار ۶ سطحی یادگیری گام‌به‌گام از سطح مقدماتی (Novice) تا نخبه امنیتی (Elite)</div>
      </div>
    </div>
    <div class="curriculum-container">
      ${ranksHtml.join('')}
    </div>
  `;
}
