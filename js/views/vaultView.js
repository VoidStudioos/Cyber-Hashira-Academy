/* ==========================================================================
   CYBER HASHIRA ACADEMY — Evidence Vault View
   Tamper-evident repository for captured PoCs, flags, and request evidence
   Adheres to Specification 17
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { modal } from '../components/modal.js';
import { toast } from '../components/toast.js';

export async function renderVaultView() {
  const evidenceList = await db.getAll(STORES.EVIDENCE);

  setTimeout(() => {
    const addBtn = document.getElementById('add-evidence-vault-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        modal.open({
          title: 'افزودن مدرک و شواهد جدید به صندوقچه',
          bodyHtml: `
            <div class="form-group">
              <label class="form-label">عنوان شواهد / آزمایشگاه:</label>
              <input type="text" id="ev-title-input" class="form-control" placeholder="مثال: PoC تزریق SQL در فرم ورود" />
            </div>
            <div class="form-group">
              <label class="form-label">دسته‌بندی:</label>
              <input type="text" id="ev-cat-input" class="form-control" placeholder="مثال: Injection / XSS" />
            </div>
            <div class="form-group">
              <label class="form-label">فلگ کشف‌شده یا Payload:</label>
              <input type="text" id="ev-flag-input" class="form-control font-mono" placeholder="CH-FLAG{...}" style="direction: ltr;" />
            </div>
            <div class="form-group">
              <label class="form-label">یادداشت فنی و توضیحات:</label>
              <textarea id="ev-notes-input" class="form-control" rows="3"></textarea>
            </div>
          `,
          footerHtml: `
            <button id="save-ev-modal-btn" class="btn btn-primary">ثبت در صندوقچه امن</button>
          `,
          onOpen: (overlay) => {
            overlay.querySelector('#save-ev-modal-btn').addEventListener('click', async () => {
              const title = overlay.querySelector('#ev-title-input').value.trim();
              const cat = overlay.querySelector('#ev-cat-input').value.trim();
              const flag = overlay.querySelector('#ev-flag-input').value.trim();
              const notes = overlay.querySelector('#ev-notes-input').value.trim();

              if (!title) {
                toast.error('درج عنوان الزامی است.');
                return;
              }

              await db.put(STORES.EVIDENCE, {
                id: `ev_manual_${Date.now()}`,
                title,
                category: cat || 'General',
                flag,
                notes,
                timestamp: new Date().toISOString()
              });

              modal.close();
              toast.success('مدرک جدید با موفقیت ذخیره شد.');
              window.dispatchEvent(new CustomEvent('app-re-render'));
            });
          }
        });
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.vault')}</h1>
        <div class="view-subtitle">صندوقچه امن ذخیره‌سازی فلگ‌ها، پکت‌های اثبات آسیب‌پذیری و شواهد آزمایشگاهی</div>
      </div>
      <div class="view-actions">
        <button id="add-evidence-vault-btn" class="btn btn-primary">
          + ثبت شواهد جدید
        </button>
      </div>
    </div>

    ${evidenceList.length === 0 ? `
      <div class="card" style="text-align: center; padding: 3rem;">
        <div style="font-size: 3rem; margin-bottom: 0.75rem;">🔐</div>
        <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">صندوقچه شواهد خالی است</h3>
        <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 1.5rem auto;">
          به محض تکمیل آزمایشگاه‌های عملی و کشف فلگ‌ها، شواهد و پی‌لودهای شما به صورت خودکار در این صندوقچه رمزنگاری‌شده محلی ذخیره می‌شوند.
        </p>
        <a href="#/labs" class="btn btn-outline">ورود به آزمایشگاه‌ها</a>
      </div>
    ` : `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 1.25rem;">
        ${evidenceList.map(ev => `
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
              <h3 style="font-size: 1.05rem; color: var(--text-primary); margin: 0;">${ev.title}</h3>
              <span class="badge badge-emerald">${ev.category || 'Evidence'}</span>
            </div>
            
            ${ev.flag ? `
              <div style="margin-bottom: 0.75rem;">
                <span style="font-size: 0.72rem; color: var(--text-muted);">فلگ رسمی:</span>
                <code class="font-mono text-cyan" style="display: block; margin-top: 0.2rem; word-break: break-all;">
                  ${ev.flag}
                </code>
              </div>
            ` : ''}

            ${ev.notes ? `
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 0.75rem;">
                ${ev.notes}
              </p>
            ` : ''}

            <div class="card-footer" style="padding-top: 0.5rem; font-size: 0.72rem; color: var(--text-muted);">
              <span>ثبت: ${new Date(ev.timestamp).toLocaleDateString()}</span>
              <span class="font-mono">${ev.id}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}
