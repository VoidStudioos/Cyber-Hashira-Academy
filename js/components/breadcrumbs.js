/* ==========================================================================
   CYBER HASHIRA ACADEMY — Dynamic Breadcrumb Navigation
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { state } from '../state.js';

export class BreadcrumbsComponent {
  static render(containerSelector = '#breadcrumb-viewport') {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const route = state.activeRoute;
    const params = state.routeParams || {};

    const routeTitles = {
      '/dashboard': 'nav.dashboard',
      '/curriculum': 'nav.curriculum',
      '/lesson': 'nav.curriculum',
      '/skills': 'nav.skills',
      '/assignments': 'nav.assignments',
      '/assignment': 'nav.assignments',
      '/labs': 'nav.laboratories',
      '/lab': 'nav.laboratories',
      '/exams': 'nav.examinations',
      '/exam': 'nav.examinations',
      '/tools': 'nav.tools',
      '/bug-bounty': 'nav.bugBounty',
      '/api-security': 'nav.apiSecurity',
      '/code-review': 'nav.codeReview',
      '/ai-mentor': 'nav.aiMentor',
      '/report-builder': 'nav.reportBuilder',
      '/career': 'nav.career',
      '/interview': 'nav.interview',
      '/vault': 'nav.vault',
      '/workspace': 'nav.workspace',
      '/resources': 'nav.resources',
      '/instructor': 'nav.instructor',
      '/profile': 'roles.student',
      '/settings': 'nav.settings'
    };

    const mainKey = Object.keys(routeTitles).find(k => route.startsWith(k)) || '/dashboard';
    const mainTitle = i18n.t(routeTitles[mainKey]);

    let detailHtml = '';
    if (params.id) {
      detailHtml = `
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-current font-mono text-cyan">${params.id}</span>
      `;
    }

    container.innerHTML = `
      <a href="#/dashboard" class="breadcrumb-item">${i18n.t('appName')}</a>
      <span class="breadcrumb-separator">/</span>
      <span class="${params.id ? 'breadcrumb-item' : 'breadcrumb-current'}">${mainTitle}</span>
      ${detailHtml}
    `;
  }
}
