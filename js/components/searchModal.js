/* ==========================================================================
   CYBER HASHIRA ACADEMY — Global Search Modal (Ctrl+K)
   Searches lessons, modules, tools, glossary, vulnerabilities & labs in FA/EN
   ========================================================================== */

import { modal } from './modal.js';
import { i18n } from '../i18n/i18n.js';
import { router } from '../router.js';

export class SearchModalComponent {
  static searchIndex = [];

  static registerIndex(items) {
    this.searchIndex = items;
  }

  static open() {
    const title = `
      <div style="display:flex; align-items:center; gap:0.5rem;">
        <span>🔍</span>
        <span>${i18n.t('ui.searchModalTitle')}</span>
      </div>
    `;

    const bodyHtml = `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <input type="text" id="global-search-input" class="form-control" 
               placeholder="${i18n.t('ui.searchPlaceholder')}" 
               autocomplete="off" autofocus />
        <div id="search-results-list" style="max-height: 380px; overflow-y: auto; display: flex; flex-direction: column; gap: 0.5rem;">
          <div style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 2rem 0;">
            ${i18n.t('ui.searchPlaceholder')}
          </div>
        </div>
      </div>
    `;

    modal.open({
      title,
      bodyHtml,
      onOpen: (overlay) => {
        const input = overlay.querySelector('#global-search-input');
        const resultsContainer = overlay.querySelector('#search-results-list');
        
        setTimeout(() => input.focus(), 50);

        input.addEventListener('input', (e) => {
          const query = e.target.value.trim().toLowerCase();
          if (!query) {
            resultsContainer.innerHTML = `
              <div style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 2rem 0;">
                ${i18n.t('ui.searchPlaceholder')}
              </div>
            `;
            return;
          }

          const matches = SearchModalComponent.performSearch(query);
          if (matches.length === 0) {
            resultsContainer.innerHTML = `
              <div style="color: var(--color-warning); font-size: 0.9rem; text-align: center; padding: 2rem 0;">
                ${i18n.t('ui.noResults')}
              </div>
            `;
            return;
          }

          resultsContainer.innerHTML = matches.map(item => `
            <div class="card card-interactive" style="padding: 0.75rem 1rem; margin-bottom: 0.25rem;" onclick="window.navigateToSearchResult('${item.route}')">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: 700; color: var(--text-primary); font-size: 0.92rem;">${item.title}</span>
                <span class="badge badge-emerald">${item.category}</span>
              </div>
              <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem;">${item.snippet}</div>
            </div>
          `).join('');
        });
      }
    });

    window.navigateToSearchResult = (route) => {
      modal.close();
      router.navigate(route);
    };
  }

  static performSearch(query) {
    return this.searchIndex.filter(item => {
      const matchTitle = (item.title || '').toLowerCase().includes(query);
      const matchDesc = (item.snippet || '').toLowerCase().includes(query);
      const matchTags = (item.tags || []).some(t => t.toLowerCase().includes(query));
      return matchTitle || matchDesc || matchTags;
    }).slice(0, 10);
  }
}
