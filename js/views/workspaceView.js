/* ==========================================================================
   CYBER HASHIRA ACADEMY — Personal Workspace & Knowledge Retention View
   Notes, Spaced-Repetition Flashcards & Authorized Target Tracking
   Adheres to Specification 25
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { toast } from '../components/toast.js';

export async function renderWorkspaceView() {
  const notes = (await db.getAll(STORES.NOTES)) || [];
  const flashcards = (await db.getAll(STORES.FLASHCARDS)) || [];

  setTimeout(() => {
    // Save Note
    const saveNoteBtn = document.getElementById('save-new-note-btn');
    const noteTitle = document.getElementById('new-note-title');
    const noteBody = document.getElementById('new-note-body');

    if (saveNoteBtn && noteTitle && noteBody) {
      saveNoteBtn.addEventListener('click', async () => {
        const title = noteTitle.value.trim();
        const content = noteBody.value.trim();
        if (!title || !content) {
          toast.warning('عنوان و متن یادداشت نمی‌تواند خالی باشد.');
          return;
        }

        await db.put(STORES.NOTES, {
          id: `note_${Date.now()}`,
          title,
          content,
          updatedAt: new Date().toISOString()
        });

        noteTitle.value = '';
        noteBody.value = '';
        toast.success('یادداشت جدید با موفقیت ذخیره شد.');
        window.dispatchEvent(new CustomEvent('app-re-render'));
      });
    }

    // Add Flashcard
    const addCardBtn = document.getElementById('add-flashcard-btn');
    const cardQ = document.getElementById('card-q-input');
    const cardA = document.getElementById('card-a-input');

    if (addCardBtn && cardQ && cardA) {
      addCardBtn.addEventListener('click', async () => {
        const question = cardQ.value.trim();
        const answer = cardA.value.trim();
        if (!question || !answer) {
          toast.warning('صورت سوال و پاسخ فلش‌کارت الزامی است.');
          return;
        }

        await db.put(STORES.FLASHCARDS, {
          id: `fc_${Date.now()}`,
          question,
          answer,
          box: 1, // Leitner box 1
          nextReview: new Date().toISOString()
        });

        cardQ.value = '';
        cardA.value = '';
        toast.success('فلش‌کارت جدید به جعبه یادگیری لایتنر افزوده شد.');
        window.dispatchEvent(new CustomEvent('app-re-render'));
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.workspace')}</h1>
        <div class="view-subtitle">میز کار شخصی، یادداشت‌های فنی و جعبه لایتنر مرور فاصله‌دار (Spaced Repetition)</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
      <!-- Notes Section -->
      <div>
        <div class="card" style="margin-bottom: 1.5rem;">
          <div class="card-header">
            <h3 class="card-title">ثبت یادداشت فنی و تحقیقاتی جدید</h3>
          </div>
          <div class="card-body">
            <div class="form-group">
              <input type="text" id="new-note-title" class="form-control" placeholder="عنوان یادداشت..." />
            </div>
            <div class="form-group">
              <textarea id="new-note-body" class="form-control" rows="4" placeholder="متن یادداشت، شواهد یا چک‌لیست..."></textarea>
            </div>
            <button id="save-new-note-btn" class="btn btn-primary">
              ذخیره یادداشت
            </button>
          </div>
        </div>

        <!-- Notes List -->
        <h3 style="font-size: 1.1rem; margin-bottom: 0.75rem; color: var(--text-primary);">یادداشت‌های من (${notes.length})</h3>
        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${notes.length === 0 ? `
            <div class="card" style="text-align: center; color: var(--text-muted); padding: 2rem;">
              هنوز یادداشتی ثبت نکرده‌اید.
            </div>
          ` : notes.map(n => `
            <div class="card" style="padding: 1rem;">
              <h4 style="font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.35rem;">${n.title}</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0; white-space: pre-line;">${n.content}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Flashcards Section (Knowledge Retention) -->
      <div>
        <div class="card" style="margin-bottom: 1.5rem;">
          <div class="card-header">
            <h3 class="card-title">افزودن فلش‌کارت مرور هوشمند (Spaced Repetition)</h3>
          </div>
          <div class="card-body">
            <div class="form-group">
              <input type="text" id="card-q-input" class="form-control" placeholder="پرسش یا مفهوم کلیدی..." />
            </div>
            <div class="form-group">
              <input type="text" id="card-a-input" class="form-control" placeholder="پاسخ کوتاه یا تعریف..." />
            </div>
            <button id="add-flashcard-btn" class="btn btn-cyan">
              + افزودن به جعبه لایتنر
            </button>
          </div>
        </div>

        <!-- Flashcards Deck -->
        <h3 style="font-size: 1.1rem; margin-bottom: 0.75rem; color: var(--text-primary);">فلش‌کارت‌های فعال (${flashcards.length})</h3>
        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${flashcards.length === 0 ? `
            <div class="card" style="text-align: center; color: var(--text-muted); padding: 2rem;">
              هیچ فلش‌کارتی در جعبه لایتنر ثبت نشده است.
            </div>
          ` : flashcards.map(fc => `
            <div class="card" style="padding: 1rem; border-inline-start: 4px solid var(--accent-cyan);">
              <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 0.25rem;">❓ ${fc.question}</div>
              <div style="font-size: 0.85rem; color: var(--accent-emerald);">💡 ${fc.answer}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
