/* ==========================================================================
   CYBER HASHIRA ACADEMY — Main Application Bootstrap
   Integrates Database, State, Router, i18n, Views and Components
   ========================================================================== */

import { db } from './database/db.js';
import { state } from './state.js';
import { i18n } from './i18n/i18n.js';
import { router } from './router.js';

// Components
import { HeaderComponent } from './components/header.js';
import { SidebarComponent } from './components/sidebar.js';
import { BreadcrumbsComponent } from './components/breadcrumbs.js';
import { SearchModalComponent } from './components/searchModal.js';

// Views
import { renderDashboardView } from './views/dashboardView.js';
import { renderCurriculumView } from './views/curriculumView.js';
import { renderLessonView } from './views/lessonView.js';
import { renderSkillsView } from './views/skillsView.js';
import { renderAssignmentsView } from './views/assignmentsView.js';
import { renderLabsView } from './views/labsView.js';
import { renderExamsView } from './views/examsView.js';
import { renderToolsView } from './views/toolsView.js';
import { renderBugBountyView } from './views/bugBountyView.js';
import { renderApiSecurityView } from './views/apiSecurityView.js';
import { renderCodeReviewView } from './views/codeReviewView.js';
import { renderAiMentorView } from './views/aiMentorView.js';
import { renderReportBuilderView } from './views/reportBuilderView.js';
import { renderCareerView } from './views/careerView.js';
import { renderInterviewView } from './views/interviewView.js';
import { renderVaultView } from './views/vaultView.js';
import { renderWorkspaceView } from './views/workspaceView.js';
import { renderResourcesView } from './views/resourcesView.js';
import { renderInstructorView } from './views/instructorView.js';
import { renderProfileView } from './views/profileView.js';
import { renderSettingsView } from './views/settingsView.js';

// Content for search index
import { ALL_LESSONS } from '../content/lessons/index.js';
import { TOOLS_DATA } from '../content/tools/toolsData.js';
import { RESOURCES_DATA } from '../content/resources/resourcesData.js';
import { GLOSSARY_DATA } from '../content/glossary/glossaryData.js';

class CyberHashiraApp {
  static async start() {
    try {
      // 1. Initialize IndexedDB
      await db.init();

      // 2. Initialize State
      await state.init();

      // 3. Initialize i18n
      i18n.init();

      // 4. Build Global Search Index
      this.buildSearchIndex();

      // 5. Register Routes
      this.registerRoutes();

      // 6. Mount Shell Components
      this.renderShell();

      // 7. Subscribe to State Changes & Re-renders
      window.addEventListener('app-re-render', () => {
        this.renderShell();
        router.handleRoute();
      });

      state.on('routeChange', () => {
        BreadcrumbsComponent.render();
        SidebarComponent.render();
      });

      // 8. Start Router
      router.init('#view-viewport');

      console.log('⚡ CYBER HASHIRA ACADEMY: Local-first LMS initialized successfully.');
    } catch (err) {
      console.error('Fatal initialization error in Cyber Hashira Academy:', err);
      const viewport = document.getElementById('view-viewport');
      if (viewport) {
        viewport.innerHTML = `
          <div class="card callout-danger" style="margin: 2rem;">
            <h2>خطای آغاز به کار برنامه (Initialization Error)</h2>
            <p>${err.message}</p>
          </div>
        `;
      }
    }
  }

  static renderShell() {
    HeaderComponent.render('#header-viewport');
    SidebarComponent.render('#sidebar-viewport');
    BreadcrumbsComponent.render('#breadcrumb-viewport');
  }

  static registerRoutes() {
    router.register('/dashboard', () => renderDashboardView());
    router.register('/curriculum', () => renderCurriculumView());
    router.register('/lesson/:id', (p) => renderLessonView(p));
    router.register('/skills', () => renderSkillsView());
    router.register('/assignments', () => renderAssignmentsView());
    router.register('/assignment/:id', (p) => renderAssignmentsView(p));
    router.register('/labs', () => renderLabsView());
    router.register('/lab/:id', (p) => renderLabsView(p));
    router.register('/exams', () => renderExamsView());
    router.register('/exam/:id', (p) => renderExamsView(p));
    router.register('/tools', () => renderToolsView());
    router.register('/bug-bounty', () => renderBugBountyView());
    router.register('/api-security', () => renderApiSecurityView());
    router.register('/code-review', () => renderCodeReviewView());
    router.register('/ai-mentor', () => renderAiMentorView());
    router.register('/report-builder', () => renderReportBuilderView());
    router.register('/career', () => renderCareerView());
    router.register('/interview', () => renderInterviewView());
    router.register('/vault', () => renderVaultView());
    router.register('/workspace', () => renderWorkspaceView());
    router.register('/resources', () => renderResourcesView());
    router.register('/instructor', () => renderInstructorView());
    router.register('/profile', () => renderProfileView());
    router.register('/settings', () => renderSettingsView());
  }

  static buildSearchIndex() {
    const searchItems = [];

    // Lessons
    ALL_LESSONS.forEach(l => {
      searchItems.push({
        title: `${l.titleFa} (${l.titleEn})`,
        snippet: `درسنامه آموزشی سطح ${l.rank} - ماژول ${l.moduleId}`,
        category: 'درسنامه',
        route: `/lesson/${l.id}`,
        tags: [l.id, l.moduleId, 'lesson']
      });
    });

    // Tools
    TOOLS_DATA.forEach(t => {
      searchItems.push({
        title: `${t.name} - ${t.category}`,
        snippet: t.descriptionFa,
        category: 'ابزار تست',
        route: `/tools`,
        tags: [t.id, t.name, 'tool']
      });
    });

    // Glossary
    GLOSSARY_DATA.forEach(g => {
      searchItems.push({
        title: `${g.term} - ${g.termFa}`,
        snippet: g.defFa,
        category: 'واژه‌نامه',
        route: `/curriculum`,
        tags: [g.term, 'glossary']
      });
    });

    // Resources
    RESOURCES_DATA.forEach(r => {
      searchItems.push({
        title: r.title,
        snippet: r.descFa,
        category: 'منبع رسمی',
        route: `/resources`,
        tags: ['resource', r.category]
      });
    });

    SearchModalComponent.registerIndex(searchItems);
  }
}

// Bootstrap on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => CyberHashiraApp.start());
} else {
  CyberHashiraApp.start();
}
