/* ==========================================================================
   CYBER HASHIRA ACADEMY — Official Resource Hub View
   Curated directory of external security resources & official documentation
   Adheres to Specification 24
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { RESOURCES_DATA } from '../../content/resources/resourcesData.js';

export async function renderResourcesView() {
  const isFa = i18n.getLocale() === 'fa';

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.resources')}</h1>
        <div class="view-subtitle">مرکز منابع رسمی، پلتفرم‌های آزمایشگاهی و مستندات استاندارد بین‌المللی</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 1.25rem;">
      ${RESOURCES_DATA.map(res => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
              <span class="badge badge-cyan">${res.category}</span>
              <span class="badge badge-muted">${res.difficulty}</span>
            </div>
            <h3 style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.5rem;">
              ${res.title}
            </h3>
            <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 1rem;">
              ${isFa ? res.descFa : res.descEn}
            </p>
          </div>
          <div class="card-footer" style="padding-top: 0.5rem;">
            <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm w-100">
              مشاهده منبع رسمی ↗
            </a>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
