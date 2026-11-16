/* ==========================================================================
   CYBER HASHIRA ACADEMY — Independent Skill Matrix View
   Tracks 25 distinct competencies independently (Adheres to Specification 5)
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { SkillService } from '../services/skillService.js';

export async function renderSkillsView() {
  const allSkills = await SkillService.getAllSkills();
  const weakSkills = await SkillService.getWeakSkills();
  const isFa = i18n.getLocale() === 'fa';

  const categories = [
    { key: 'all', titleFa: 'تمام مهارت‌ها', titleEn: 'All Skills' },
    { key: 'foundations', titleFa: 'مبانی و شبکه', titleEn: 'Foundations' },
    { key: 'architecture', titleFa: 'معماری و دیتابیس', titleEn: 'Architecture' },
    { key: 'security', titleFa: 'آسیب‌پذیری‌ها و کنترل دسترسی', titleEn: 'Security' },
    { key: 'methodology', titleFa: 'متدولوژی و شناسایی', titleEn: 'Methodology' },
    { key: 'tools', titleFa: 'ابزارهای تست', titleEn: 'Tools' },
    { key: 'research', titleFa: 'تحقیقات و سورس کد', titleEn: 'Research' }
  ];

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.skills')}</h1>
        <div class="view-subtitle">۲۵ مهارت مستقل امنیتی — پیشرفت در یک مهارت به معنای ارتقای خودکار مهارت دیگر نیست</div>
      </div>
    </div>

    <!-- Weak Skills Alert if any -->
    ${weakSkills.length > 0 ? `
      <div class="callout callout-warning" style="margin-bottom: 1.5rem;">
        <span style="font-size: 1.2rem;">⚠️</span>
        <div>
          <strong>مهارت‌های نیازمند تقویت:</strong> ${i18n.formatNumber(weakSkills.length)} مهارت کمتر از حد نصاب هستند.
          توصیه می‌شود بر اساس ماتریس زیر اقدامات پیشنهادی را دنبال نمایید.
        </div>
      </div>
    ` : ''}

    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <h3 class="card-title">ماتریس ۲۵ مهارت تخصصی و تاییدشده</h3>
        <span class="badge badge-emerald">ارزیابی بر پایه شواهد</span>
      </div>
      <div class="card-body">
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.25rem;">
          ${allSkills.map(s => {
            const rec = SkillService.getRecommendedActivity(s);
            const isWeak = s.score < 50;
            return `
              <div class="card" style="background: var(--bg-secondary); border-color: ${isWeak ? 'rgba(245, 158, 11, 0.4)' : 'var(--border-subtle)'};">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
                  <div>
                    <h4 style="font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.2rem;">
                      ${isFa ? s.nameFa : s.name}
                    </h4>
                    <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">
                      دسته: ${s.category}
                    </span>
                  </div>
                  <span class="badge ${s.level >= s.requiredLevel ? 'badge-emerald' : 'badge-warning'}">
                    سطح ${i18n.formatNumber(s.level)} / ${i18n.formatNumber(s.requiredLevel)}
                  </span>
                </div>

                <div style="margin-bottom: 0.75rem;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.25rem;">
                    <span style="color: var(--text-muted);">نمره ارزیابی تاییدشده:</span>
                    <strong class="text-cyan">${i18n.formatPercent(s.score)}</strong>
                  </div>
                  <div class="progress-container">
                    <div class="progress-bar-fill" style="width: ${s.score}%;"></div>
                  </div>
                </div>

                <div style="font-size: 0.78rem; padding: 0.5rem 0.75rem; background: var(--bg-tertiary); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
                  <span style="color: var(--text-muted);">اقدام پیشنهادی:</span>
                  <a href="#${rec.targetRoute}" style="display: block; color: var(--accent-emerald); font-weight: 600; margin-top: 0.2rem;">
                    → ${isFa ? rec.titleFa : rec.titleEn}
                  </a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}
