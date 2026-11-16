/* ==========================================================================
   CYBER HASHIRA ACADEMY — Main Student Dashboard View
   Real, calculated metrics from verified student activity (Zero fabricated data)
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { state } from '../state.js';
import { ProgressService } from '../services/progressService.js';
import { SkillService } from '../services/skillService.js';
import { AdaptiveEngine } from '../engines/adaptiveEngine.js';
import { RANKS_DATA } from '../../content/curriculum/ranks.js';
import { ALL_LESSONS } from '../../content/lessons/index.js';
import { ASSIGNMENTS_DATA } from '../../content/assignments/assignmentsData.js';
import { LABS_DATA } from '../../content/laboratories/labsData.js';
import { EXAMS_DATA } from '../../content/examinations/examsData.js';

export async function renderDashboardView() {
  const stats = await ProgressService.getRealStudentStats();
  const allSkills = await SkillService.getAllSkills();
  const adaptive = await AdaptiveEngine.getAdaptiveDiagnostic();

  const rankDef = RANKS_DATA.find(r => r.id === stats.currentRank) || RANKS_DATA[0];
  const rankKey = rankDef.key;
  const rankName = i18n.t(`ranks.${rankKey}.name`);

  // Calculate real curriculum percentage
  const totalItems = ALL_LESSONS.length + ASSIGNMENTS_DATA.length + LABS_DATA.length + EXAMS_DATA.length;
  const completedItems = stats.completedLessonsCount + stats.passedAssignmentsCount + stats.passedLabsCount + stats.passedExamsCount;
  const overallPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  // Top 5 skills for preview
  const previewSkills = allSkills.slice(0, 6);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.dashboard')}</h1>
        <div class="view-subtitle">${i18n.t('tagline')} — <span class="text-emerald font-bold">${i18n.t('motto')}</span></div>
      </div>
      <div class="view-actions">
        <a href="#/curriculum" class="btn btn-primary">
          <span>🚀</span>
          <span>${i18n.t('dashboard.quickStart')}</span>
        </a>
      </div>
    </div>

    <!-- Real-Data Verification Alert Banner -->
    <div class="callout callout-info" style="margin-bottom: 1.5rem;">
      <span style="font-size: 1.2rem;">🛡️</span>
      <div>
        <strong>${i18n.t('appName')}</strong>: ${i18n.t('dashboard.noFakeNotice')}
      </div>
    </div>

    <div class="dashboard-grid">
      <!-- Rank Hero Banner -->
      <div class="rank-hero-banner">
        <div class="rank-hero-left">
          <div class="rank-large-emblem">${rankDef.icon}</div>
          <div class="rank-hero-info">
            <span class="badge ${rankDef.badgeClass}" style="margin-bottom: 0.35rem;">${rankDef.name}</span>
            <h2>${rankName}</h2>
            <p>${i18n.t(`ranks.${rankKey}.description`)}</p>
          </div>
        </div>
        <div class="rank-hero-actions">
          <a href="#/curriculum" class="btn btn-cyan btn-sm">${i18n.t('actions.continue')}</a>
          <a href="#/exams" class="btn btn-outline btn-sm">${i18n.t('actions.takeExam')}</a>
        </div>
      </div>

      <!-- Metric Stat 1: Overall Progress -->
      <div class="stat-card col-span-3">
        <div class="stat-icon-wrapper stat-icon-emerald">📈</div>
        <div class="stat-info">
          <span class="stat-label">${i18n.t('dashboard.overallProgress')}</span>
          <span class="stat-value text-emerald">${i18n.formatPercent(overallPercent)}</span>
          <span class="stat-subtext">${i18n.formatNumber(completedItems)} از ${i18n.formatNumber(totalItems)} مرحله</span>
        </div>
      </div>

      <!-- Metric Stat 2: Study Time -->
      <div class="stat-card col-span-3">
        <div class="stat-icon-wrapper stat-icon-cyan">⏱️</div>
        <div class="stat-info">
          <span class="stat-label">${i18n.t('dashboard.studyTime')}</span>
          <span class="stat-value text-cyan">${i18n.formatNumber(stats.studyHours)} <small style="font-size: 0.9rem;">${i18n.t('dashboard.hours')}</small></span>
          <span class="stat-subtext">مطالعه موثر ثبت‌شده</span>
        </div>
      </div>

      <!-- Metric Stat 3: Passed Labs -->
      <div class="stat-card col-span-3">
        <div class="stat-icon-wrapper stat-icon-warning">🧪</div>
        <div class="stat-info">
          <span class="stat-label">${i18n.t('dashboard.passedLabs')}</span>
          <span class="stat-value text-warning">${i18n.formatNumber(stats.passedLabsCount)}</span>
          <span class="stat-subtext">با تایید فلگ و شواهد</span>
        </div>
      </div>

      <!-- Metric Stat 4: Learning Streak -->
      <div class="stat-card col-span-3">
        <div class="stat-icon-wrapper stat-icon-purple">🔥</div>
        <div class="stat-info">
          <span class="stat-label">${i18n.t('dashboard.streak')}</span>
          <span class="stat-value text-purple">${i18n.formatNumber(stats.streakDays)}</span>
          <span class="stat-subtext">${i18n.t('dashboard.streakDays')}</span>
        </div>
      </div>

      <!-- Skill Matrix Preview Widget -->
      <div class="card col-span-7 skills-radar-widget">
        <div class="card-header">
          <div class="card-title">
            <span>🎯</span>
            <span>${i18n.t('nav.skills')}</span>
          </div>
          <a href="#/skills" class="btn btn-outline btn-sm">${i18n.t('actions.all')}</a>
        </div>
        <div class="card-body">
          <div class="skill-list-compact">
            ${previewSkills.map(skill => `
              <div class="skill-row">
                <div class="skill-meta">
                  <span class="skill-name">${i18n.getLocale() === 'fa' ? skill.nameFa : skill.name}</span>
                  <span class="skill-score">سطح ${i18n.formatNumber(skill.level)} (${i18n.formatPercent(skill.score)})</span>
                </div>
                <div class="progress-container">
                  <div class="progress-bar-fill" style="width: ${skill.score}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Next Recommended Action Widget -->
      <div class="card col-span-5 action-recommendation-card">
        <div class="card-header">
          <div class="card-title">
            <span>💡</span>
            <span>${i18n.t('dashboard.nextAction')}</span>
          </div>
        </div>
        <div class="card-body">
          <div style="margin-bottom: 1.25rem;">
            <h4 class="recommendation-title text-cyan">${adaptive.remedialAction.nameFa || 'ماژول شبکه و تحلیل پکت‌ها'}</h4>
            <p class="recommendation-desc">${adaptive.remedialAction.recommendationFa || 'مطالعه پروتکل TCP/IP و انجام آزمایشگاه استخراج فلگ UNION SQL'}</p>
          </div>
          <a href="#${adaptive.remedialAction.route || '/curriculum'}" class="btn btn-primary w-100">
            ${i18n.t('actions.start')}
          </a>
        </div>

        <div class="card-footer" style="flex-direction: column; align-items: flex-start; gap: 0.5rem;">
          <span style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
            ${i18n.t('dashboard.weakSkills')} (${i18n.formatNumber(adaptive.weakSkillsCount)} مورد)
          </span>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">
            بر اساس نتایج آزمون‌ها و تمرینات، مهارت‌های فوق در اولویت ارزیابی قرار دارند.
          </div>
        </div>
      </div>
    </div>
  `;
}
