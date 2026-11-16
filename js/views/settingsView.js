/* ==========================================================================
   CYBER HASHIRA ACADEMY — System Settings & Data Management View
   Full backup download, JSON restore, database migration & preferences
   Adheres to Specification 23
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { BackupService } from '../database/backup.js';
import { db } from '../database/db.js';
import { STORES, DEFAULT_USER, INITIAL_SKILLS, INITIAL_PROGRESS } from '../database/stores.js';
import { toast } from '../components/toast.js';

export async function renderSettingsView() {
  const currentLang = i18n.getLocale();

  setTimeout(() => {
    // Download Backup
    const backupBtn = document.getElementById('backup-download-btn');
    if (backupBtn) {
      backupBtn.addEventListener('click', async () => {
        await BackupService.downloadBackupFile();
        toast.success('فایل پشتیبان کامل سیستم (JSON) با موفقیت دانلود شد.');
      });
    }

    // Restore Backup
    const restoreInput = document.getElementById('restore-file-input');
    if (restoreInput) {
      restoreInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (evt) => {
          try {
            const json = JSON.parse(evt.target.result);
            await BackupService.importAllData(json);
            toast.success('پایگاه داده با موفقیت از فایل پشتیبان بازیابی شد.');
            setTimeout(() => window.location.reload(), 1500);
          } catch (err) {
            toast.error(`خطا در بازگردانی فایل: ${err.message}`);
          }
        };
        reader.readAsText(file);
      });
    }

    // Language select
    const langSelect = document.getElementById('settings-lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        i18n.setLocale(e.target.value);
        window.location.reload();
      });
    }

    // Reset Progress
    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', async () => {
        if (confirm('هشدار: آیا از ریست کامل سوابق و بازگشت به تنظیمات کارخانه اطمینان دارید؟ تمام آزمون‌ها و فلگ‌ها پاک خواهند شد.')) {
          for (const s of Object.values(STORES)) {
            await db.clear(s);
          }
          await db.put(STORES.USERS, DEFAULT_USER);
          await db.put(STORES.PROGRESS, INITIAL_PROGRESS);
          for (const sk of INITIAL_SKILLS) {
            await db.put(STORES.SKILLS, sk);
          }
          toast.info('سامانه با موفقیت به وضعیت اولیه بازگردانده شد.');
          setTimeout(() => window.location.reload(), 1000);
        }
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.settings')}</h1>
        <div class="view-subtitle">مدیریت زبان، پشتیبان‌گیری، بازیابی و پیکربندی محلی سامانه</div>
      </div>
    </div>

    <!-- Language & Appearance -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="card-header">
        <h3 class="card-title">زبان و ظاهر سامانه (Language & Localization)</h3>
      </div>
      <div class="card-body">
        <div class="form-group" style="max-width: 320px;">
          <label class="form-label">${i18n.t('ui.language')}:</label>
          <select id="settings-lang-select" class="form-control">
            <option value="fa" ${currentLang === 'fa' ? 'selected' : ''}>فارسی (RTL) - Persian</option>
            <option value="en" ${currentLang === 'en' ? 'selected' : ''}>English (LTR)</option>
          </select>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
          تغییر زبان جهت چیدمان، جداول، فرم‌ها، فونت‌ها و متون را منطبق می‌سازد.
        </p>
      </div>
    </div>

    <!-- Backup & Restore -->
    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="card-header">
        <h3 class="card-title">پشتیبان‌گیری و بازیابی داده‌ها (Backup & Restore)</h3>
        <span class="badge badge-emerald">Local-First Storage</span>
      </div>
      <div class="card-body">
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          تمامی اطلاعات شما در مرورگر (IndexedDB) ذخیره می‌شود. جهت حفظ پیشرفت، سوابق و شواهد در سایر دستگاه‌ها، می‌توانید فایل پشتیبان ساختاریافته JSON دریافت کنید.
        </p>

        <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
          <button id="backup-download-btn" class="btn btn-primary">
            📥 خروجی کامل پایگاه داده (Export JSON)
          </button>

          <label class="btn btn-outline" style="cursor: pointer; margin: 0;">
            📤 بازیابی از فایل (Import JSON)
            <input type="file" id="restore-file-input" accept=".json" style="display: none;" />
          </label>
        </div>
      </div>
    </div>

    <!-- Factory Reset -->
    <div class="card callout-danger" style="background: var(--bg-card); border-color: rgba(244, 63, 94, 0.4);">
      <div class="card-header">
        <h3 class="card-title" style="color: var(--color-danger);">بازنشانی کامل سامانه (Reset All Progress)</h3>
      </div>
      <div class="card-body">
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
          این اقدام تمامی پیشرفت‌های ثبت‌شده، سوابق آزمون‌ها، فلگ‌های کشف‌شده و یادداشت‌ها را پاک کرده و سطح شما را به Novice بازمی‌گرداند.
        </p>
        <button id="reset-progress-btn" class="btn btn-danger btn-sm">
          ⚠️ ریست کارخانه و پاکسازی سوابق
        </button>
      </div>
    </div>
  `;
}
