/* ==========================================================================
   CYBER HASHIRA ACADEMY — AI Security Mentor View
   Interactive chat, 3-tier hints, code analysis & provider adapter
   Adheres to Specification 11
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { AiProvider } from '../../integrations/ai/aiProvider.js';
import { toast } from '../components/toast.js';

export async function renderAiMentorView() {
  const activeConfig = await AiProvider.getActiveConfig();

  setTimeout(() => {
    const sendBtn = document.getElementById('ai-send-msg-btn');
    const inputEl = document.getElementById('ai-chat-input');
    const messagesContainer = document.getElementById('ai-chat-messages');

    async function sendPrompt(promptText) {
      if (!promptText.trim()) return;

      // Append student message
      const studentMsg = document.createElement('div');
      studentMsg.style.cssText = 'align-self: flex-start; max-width: 80%; background: var(--bg-tertiary); padding: 0.85rem 1.15rem; border-radius: var(--radius-md); border: 1px solid var(--border-medium); margin-bottom: 0.75rem;';
      studentMsg.innerHTML = `<strong style="color: var(--accent-cyan); display:block; margin-bottom: 0.25rem;">شما:</strong> ${promptText}`;
      messagesContainer.appendChild(studentMsg);
      inputEl.value = '';
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // Loading indicator
      const loadingMsg = document.createElement('div');
      loadingMsg.style.cssText = 'align-self: flex-end; max-width: 80%; background: var(--bg-secondary); padding: 0.85rem 1.15rem; border-radius: var(--radius-md); border: 1px solid var(--accent-emerald); margin-bottom: 0.75rem;';
      loadingMsg.innerHTML = `<span class="text-emerald">در حال تحلیل هوشمند و فرمول‌بندی راهکار... ⏳</span>`;
      messagesContainer.appendChild(loadingMsg);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      try {
        const response = await AiProvider.query(promptText);
        loadingMsg.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
            <strong style="color: var(--accent-emerald);">منتور سایبر هاشیرا:</strong>
            <span class="badge badge-emerald" style="font-size: 0.65rem;">${response.provider}</span>
          </div>
          <div style="font-size: 0.9rem; line-height: 1.8; color: var(--text-primary); white-space: pre-wrap;">
            ${response.text}
          </div>
        `;
      } catch (err) {
        loadingMsg.innerHTML = `<span class="text-danger">خطا در دریافت پاسخ منتور: ${err.message}</span>`;
      }
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    if (sendBtn && inputEl) {
      sendBtn.addEventListener('click', () => sendPrompt(inputEl.value));
      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendPrompt(inputEl.value);
        }
      });
    }

    // Quick Prompts
    document.querySelectorAll('.ai-quick-prompt').forEach(btn => {
      btn.addEventListener('click', () => {
        sendPrompt(btn.getAttribute('data-prompt'));
      });
    });

    // Save Provider Config
    const saveCfgBtn = document.getElementById('save-ai-config-btn');
    if (saveCfgBtn) {
      saveCfgBtn.addEventListener('click', async () => {
        const provider = document.getElementById('ai-provider-select').value;
        const apiKey = document.getElementById('ai-api-key-input').value.trim();
        const model = document.getElementById('ai-model-input').value.trim();
        await AiProvider.saveConfig({ provider, apiKey, model });
        toast.success('تنظیمات موتور هوش مصنوعی با موفقیت به‌روزرسانی شد.');
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.aiMentor')}</h1>
        <div class="view-subtitle">دستیار هوشمند تخصصی امنیت، ممیزی کد و تحلیل شواهد آسیب‌پذیری</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 320px; gap: 1.5rem;">
      <!-- Chat Interface -->
      <div class="card" style="display: flex; flex-direction: column; height: 650px;">
        <div class="card-header" style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.75rem;">
          <div class="card-title">
            <span>🤖</span>
            <span>جلسه تعاملی با منتور هوشمند</span>
          </div>
          <span class="badge badge-emerald">آنلاین / مستقل</span>
        </div>

        <!-- Chat Messages Container -->
        <div id="ai-chat-messages" style="flex: 1; padding: 1.25rem; overflow-y: auto; display: flex; flex-direction: column;">
          <div style="align-self: flex-end; max-width: 80%; background: var(--bg-secondary); padding: 0.85rem 1.15rem; border-radius: var(--radius-md); border: 1px solid rgba(16, 185, 129, 0.3); margin-bottom: 0.75rem;">
            <strong style="color: var(--accent-emerald); display: block; margin-bottom: 0.25rem;">منتور سایبر هاشیرا:</strong>
            <p style="font-size: 0.9rem; margin: 0; color: var(--text-primary); line-height: 1.7;">
              درود! من منتور تخصصی امنیت وب و باگ بانتی آکادمی سایبر هاشیرا هستم.
              می‌توانید درباره مفاهیم آسیب‌پذیری‌ها، ممیزی قطعه کدها، ساختار توکن‌ها یا راهنمایی در آزمایشگاه‌ها سوال بپرسید.
            </p>
          </div>
        </div>

        <!-- Quick Prompt Suggestions -->
        <div style="padding: 0.5rem 1.25rem; background: var(--bg-tertiary); border-top: 1px solid var(--border-subtle); display: flex; gap: 0.5rem; overflow-x: auto;">
          <button class="btn btn-outline btn-sm ai-quick-prompt" data-prompt="تفاوت کلیدی بین IDOR و BFLA را همراه با مثال تشریح کن.">
            IDOR vs BFLA
          </button>
          <button class="btn btn-outline btn-sm ai-quick-prompt" data-prompt="چرا Prepared Statements در دیتابیس مانع قطعی SQL Injection می‌شود؟">
            چرا Prepared Statement؟
          </button>
          <button class="btn btn-outline btn-sm ai-quick-prompt" data-prompt="روش‌های دور زدن فیلترهای لوکال‌هاست در سناریوی SSRF چیست؟">
            تکنیک‌های SSRF Bypass
          </button>
        </div>

        <!-- Chat Input Bar -->
        <div style="padding: 1rem 1.25rem; background: var(--bg-secondary); border-top: 1px solid var(--border-subtle); display: flex; gap: 0.75rem;">
          <input type="text" id="ai-chat-input" class="form-control" 
                 placeholder="پرسش امنیتی، مفهوم، یا تحلیل کد مورد نظر خود را بنویسید..." autocomplete="off" />
          <button id="ai-send-msg-btn" class="btn btn-primary" style="white-space: nowrap;">
            ارسال پیام ↵
          </button>
        </div>
      </div>

      <!-- Settings & Hints Helper -->
      <div>
        <div class="card" style="margin-bottom: 1.5rem;">
          <div class="card-header">
            <h3 class="card-title">تنظیمات موتور هوش مصنوعی</h3>
          </div>
          <div class="card-body">
            <div class="form-group">
              <label class="form-label">انتخاب ارائه‌دهنده (Provider):</label>
              <select id="ai-provider-select" class="form-control">
                <option value="local" ${activeConfig.provider === 'local' ? 'selected' : ''}>Local Engine (آفلاین پیش‌فرض)</option>
                <option value="gemini" ${activeConfig.provider === 'gemini' ? 'selected' : ''}>Google Gemini API</option>
                <option value="openai" ${activeConfig.provider === 'openai' ? 'selected' : ''}>OpenAI Compatible</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">کلید API (در صورت انتخاب سرویس خارجی):</label>
              <input type="password" id="ai-api-key-input" class="form-control font-mono" 
                     value="${activeConfig.apiKey || ''}" placeholder="AIzaSy..." />
            </div>

            <div class="form-group">
              <label class="form-label">مدل انتخابی:</label>
              <input type="text" id="ai-model-input" class="form-control font-mono" 
                     value="${activeConfig.model || 'gemini-2.5-flash'}" />
            </div>

            <button id="save-ai-config-btn" class="btn btn-outline btn-sm w-100">
              ذخیره پیکربندی
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">اصول رفتار آموزشی منتور</h3>
          </div>
          <div class="card-body" style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.7;">
            <p>• راهنمایی‌ها به صورت مرحله‌ای (۳-Tier Hints) ارائه می‌شوند تا توانایی تحقیق شما پرورش یابد.</p>
            <p>• سیستم از تولید نتایج غیرواقعی پرهیز کرده و ادعای بدون مدرک نخواهد کرد.</p>
            <p>• نظرات منتور مکمل ارزیابی مدرس است و جایگزین تایید نهایی آزمون‌ها نمی‌شود.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}
