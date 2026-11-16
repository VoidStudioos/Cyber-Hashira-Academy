/* ==========================================================================
   CYBER HASHIRA ACADEMY — Career Readiness View
   Real competency alignment for 5 security professions (Specification 17)
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { CAREER_ROLES } from '../../content/careers/careersData.js';
import { SkillService } from '../services/skillService.js';

export async function renderCareerView() {
  const isFa = i18n.getLocale() === 'fa';
  const allSkills = await SkillService.getAllSkills();

  // Calculate readiness % for each role
  const roleStats = CAREER_ROLES.map(role => {
    let requiredPoints = 0;
    let earnedPoints = 0;

    for (const [skillId, minReq] of Object.entries(role.requiredSkills)) {
      requiredPoints += minReq;
      const studentSkill = allSkills.find(s => s.id === skillId);
      const studentScore = studentSkill ? studentSkill.score : 0;
      earnedPoints += Math.min(minReq, studentScore);
    }

    const readinessPercent = requiredPoints > 0 ? Math.round((earnedPoints / requiredPoints) * 100) : 0;
    return {
      ...role,
      readinessPercent
    };
  });

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.career')}</h1>
        <div class="view-subtitle">شاخص آمادگی ورود به بازار کار بر پایه مهارت‌های تاییدشده و عملی</div>
      </div>
      <div class="view-actions">
        <a href="#/interview" class="btn btn-primary">
          💼 شبیه‌ساز مصاحبه فنی
        </a>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 1.5rem;">
      ${roleStats.map(role => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
              <h3 style="font-size: 1.15rem; color: var(--text-primary); margin: 0;">
                ${isFa ? role.titleFa : role.titleEn}
              </h3>
              <span class="badge ${role.readinessPercent >= 75 ? 'badge-emerald' : role.readinessPercent >= 40 ? 'badge-warning' : 'badge-muted'}">
                ${i18n.formatPercent(role.readinessPercent)} آماده
              </span>
            </div>

            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1.25rem; line-height: 1.6;">
              ${isFa ? role.descriptionFa : role.descriptionEn}
            </p>

            <div style="margin-bottom: 1.25rem;">
              <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">
                پیشرفت شایستگی‌های الزامی:
              </span>
              <div class="progress-container" style="margin-top: 0.35rem;">
                <div class="progress-bar-fill" style="width: ${role.readinessPercent}%;"></div>
              </div>
            </div>

            <div style="font-size: 0.8rem; background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
              <strong style="color: var(--accent-cyan); display: block; margin-bottom: 0.35rem;">مهارت‌های کلیدی مورد نیاز:</strong>
              <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                ${Object.entries(role.requiredSkills).map(([sId, minScore]) => `
                  <span class="badge badge-muted" style="font-size: 0.68rem;">${sId} (≥${minScore}٪)</span>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="card-footer" style="padding-top: 0.75rem;">
            <span style="font-size: 0.78rem; color: var(--text-muted);">میانگین درآمد جهانی: ${role.averageSalary}</span>
            <a href="#/curriculum" class="btn btn-outline btn-sm">تقویت مهارت‌ها</a>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
