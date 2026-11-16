/* ==========================================================================
   CYBER HASHIRA ACADEMY — Sidebar Navigation Component
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { state } from '../state.js';

export class SidebarComponent {
  static render(containerSelector = '#sidebar-viewport') {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const user = state.getUser();
    const activeRoute = state.activeRoute;
    const currentRank = user.currentRank || 1;

    const rankKeys = ['novice', 'apprentice', 'practitioner', 'advanced', 'expert', 'elite'];
    const rankKey = rankKeys[currentRank - 1] || 'novice';
    const rankName = i18n.t(`ranks.${rankKey}.name`);

    const navSections = [
      {
        titleFa: 'مسیر یادگیری اصلی',
        titleEn: 'Main Learning Track',
        items: [
          { route: '/dashboard', icon: '📊', label: 'nav.dashboard' },
          { route: '/curriculum', icon: '📚', label: 'nav.curriculum' },
          { route: '/skills', icon: '🎯', label: 'nav.skills' },
          { route: '/assignments', icon: '📝', label: 'nav.assignments' },
          { route: '/labs', icon: '🧪', label: 'nav.laboratories' },
          { route: '/exams', icon: '🎓', label: 'nav.examinations' }
        ]
      },
      {
        titleFa: 'آکادمی‌های تخصصی',
        titleEn: 'Specialized Hubs',
        items: [
          { route: '/tools', icon: '🛠️', label: 'nav.tools' },
          { route: '/bug-bounty', icon: '🎯', label: 'nav.bugBounty' },
          { route: '/api-security', icon: '🔌', label: 'nav.apiSecurity' },
          { route: '/code-review', icon: '🔍', label: 'nav.codeReview' },
          { route: '/ai-mentor', icon: '🤖', label: 'nav.aiMentor' }
        ]
      },
      {
        titleFa: 'تمرین و خروجی حرفه‌ای',
        titleEn: 'Professional Practice',
        items: [
          { route: '/report-builder', icon: '📄', label: 'nav.reportBuilder' },
          { route: '/career', icon: '🚀', label: 'nav.career' },
          { route: '/interview', icon: '💼', label: 'nav.interview' },
          { route: '/vault', icon: '🔐', label: 'nav.vault' }
        ]
      },
      {
        titleFa: 'میز کار و مدیریت',
        titleEn: 'Workspace & Management',
        items: [
          { route: '/workspace', icon: '📋', label: 'nav.workspace' },
          { route: '/resources', icon: '🌐', label: 'nav.resources' },
          { route: '/instructor', icon: '👨‍🏫', label: 'nav.instructor' },
          { route: '/settings', icon: '⚙️', label: 'nav.settings' }
        ]
      }
    ];

    const isRtl = i18n.getLocale() === 'fa';

    const sectionsHtml = navSections.map(section => `
      <div class="nav-section-title">${isRtl ? section.titleFa : section.titleEn}</div>
      ${section.items.map(item => {
        const isActive = activeRoute === item.route || activeRoute.startsWith(`${item.route}/`);
        return `
          <a href="#${item.route}" class="nav-item-link ${isActive ? 'active' : ''}">
            <span class="nav-icon">${item.icon}</span>
            <span class="nav-label">${i18n.t(item.label)}</span>
          </a>
        `;
      }).join('')}
    `).join('');

    container.innerHTML = `
      <div class="sidebar-header">
        <a href="#/dashboard" class="brand-wrapper">
          <div class="brand-logo-icon">CH</div>
          <div class="brand-text-block">
            <span class="brand-title">CYBER HASHIRA</span>
            <span class="brand-subtitle">Academy</span>
          </div>
        </a>
      </div>

      <!-- Student Rank Banner -->
      <div class="sidebar-user-rank">
        <div class="rank-shield-icon">🛡️</div>
        <div class="rank-details">
          <span class="rank-label">${i18n.t('dashboard.currentRank')}</span>
          <span class="rank-name">${rankName}</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <div class="sidebar-nav">
        ${sectionsHtml}
      </div>

      <!-- Footer Version -->
      <div class="sidebar-footer">
        <span style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-code);">v1.0.0-PRO</span>
        <span class="badge badge-emerald" style="font-size: 0.65rem;">LOCAL-FIRST</span>
      </div>
    `;

    // Close mobile sidebar upon clicking link
    container.querySelectorAll('.nav-item-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
          document.querySelector('.app-sidebar')?.classList.remove('sidebar-open');
        }
      });
    });
  }
}
