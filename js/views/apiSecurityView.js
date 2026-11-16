/* ==========================================================================
   CYBER HASHIRA ACADEMY — API Security Specialization View
   OWASP API Top 10 & Interactive HTTP / GraphQL Request Tampering Console
   Adheres to Specification 15
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { toast } from '../components/toast.js';

export async function renderApiSecurityView() {
  const owaspApiTop10 = [
    { id: 'API1:2023', name: 'Broken Object Level Authorization (BOLA)', descFa: 'عدم بررسی مالکیت اشیاء در اندپوینت‌های حاوی شناسه‌های عددی یا رشته‌ای.' },
    { id: 'API2:2023', name: 'Broken Authentication', descFa: 'ضعف در مکانیزم‌های احراز هویت توکن، بازیابی رمز عبور یا عدم اعمال Rate Limiting.' },
    { id: 'API3:2023', name: 'Broken Object Property Level Authorization', descFa: 'افشای بیش از حد فیلدهای حساس شیء یا پذیرش فیلدهای دستکاری‌شده (Mass Assignment).' },
    { id: 'API4:2023', name: 'Unrestricted Resource Consumption', descFa: 'عدم محدودسازی تعداد یا اندازه درخواست‌ها که منجر به DoS یا هزینه‌های ابری می‌شود.' },
    { id: 'API5:2023', name: 'Broken Function Level Authorization (BFLA)', descFa: 'دسترسی کاربران عادی به اندپوینت‌ها و متدهای حساس مدیریتی.' },
    { id: 'API6:2023', name: 'Unrestricted Access to Sensitive Business Flows', descFa: 'سوءاستفاده ربات‌ها از رفتارهای منطقی مثل خرید بلیت یا ارسال انبوه پیامک.' },
    { id: 'API7:2023', name: 'Server Side Request Forgery (SSRF)', descFa: 'وادار ساختن API به دانلود یا ارسال درخواست به سرویس‌های داخلی محرمانه.' },
    { id: 'API8:2023', name: 'Security Misconfiguration', descFa: 'فعال بودن CORS بازتابی، پیام‌های خطای طولانی دیتابیس یا هدرهای نامناسب.' },
    { id: 'API9:2023', name: 'Improper Inventory Management', descFa: 'رها شدن نسخه‌های قدیمی API (نظیر /v1/ یا /beta/) بدون اعمال پچ‌های امنیتی جدید.' },
    { id: 'API10:2023', name: 'Unsafe Consumption of APIs', descFa: 'اعتماد کورکورانه به داده‌های بازگشتی از APIهای شخص ثالث بدون پالایش مجدد.' }
  ];

  setTimeout(() => {
    const sendBtn = document.getElementById('api-console-send-btn');
    const methodSelect = document.getElementById('api-console-method');
    const urlInput = document.getElementById('api-console-url');
    const headersInput = document.getElementById('api-console-headers');
    const bodyInput = document.getElementById('api-console-body');
    const respConsole = document.getElementById('api-console-response');
    const statusPill = document.getElementById('api-response-status-pill');

    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        const method = methodSelect.value;
        const url = urlInput.value.trim();
        const bodyText = bodyInput.value.trim();

        let mockResponse = {};
        let statusCode = 200;

        if (url.includes('/users/admin') || bodyText.includes('"role": "admin"')) {
          statusCode = 403;
          mockResponse = { error: 'Forbidden', message: 'User does not possess Administrator scope.' };
        } else if (url.includes('/documents/999')) {
          statusCode = 200;
          mockResponse = {
            id: 999,
            title: 'Q4 Financial Vault',
            owner: 'CEO',
            data: 'RESTRICTED_DATA_EXPOSED',
            flag: 'CH-FLAG{API_BOLA_TESTED_SUCCESSFULLY}'
          };
        } else {
          mockResponse = {
            status: 'ok',
            method,
            endpoint: url,
            timestamp: new Date().toISOString(),
            data: { message: 'Request processed by simulated API proxy.' }
          };
        }

        if (statusPill) {
          statusPill.innerText = `HTTP ${statusCode}`;
          statusPill.className = `badge ${statusCode === 200 ? 'badge-emerald' : 'badge-danger'}`;
        }

        if (respConsole) {
          respConsole.innerText = JSON.stringify(mockResponse, null, 2);
        }

        toast.info('درخواست با موفقیت ارسال و پاسخ دریافت شد.');
      });
    }
  }, 100);

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.apiSecurity')}</h1>
        <div class="view-subtitle">آکادمی امنیت تخصصی API — REST، GraphQL، توکن‌ها و آسیب‌پذیری‌های BOLA / BFLA</div>
      </div>
    </div>

    <!-- Interactive API Request Tampering Console -->
    <div class="card" style="margin-bottom: 2rem;">
      <div class="card-header">
        <h3 class="card-title">کنسول تعاملی ممیزی و تست API (Interactive API Console)</h3>
        <span id="api-response-status-pill" class="badge badge-muted">آماده ارسال</span>
      </div>
      <div class="card-body">
        <div style="display: flex; gap: 0.75rem; margin-bottom: 1rem;">
          <select id="api-console-method" class="form-control" style="width: 120px; font-weight: 700; color: var(--accent-cyan);">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
          <input type="text" id="api-console-url" class="form-control font-mono" 
                 value="/api/v1/documents/101" style="direction: ltr;" />
          <button id="api-console-send-btn" class="btn btn-primary" style="white-space: nowrap;">
            ارسال درخواست ⚡
          </button>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <label class="form-label font-mono" style="font-size: 0.8rem;">CUSTOM HEADERS:</label>
            <textarea id="api-console-headers" class="form-control font-mono" style="height: 110px; font-size: 0.82rem; direction: ltr;">Authorization: Bearer student_jwt_token_here&#10;Content-Type: application/json&#10;X-API-Version: 1.0</textarea>
          </div>
          <div>
            <label class="form-label font-mono" style="font-size: 0.8rem;">REQUEST BODY (JSON):</label>
            <textarea id="api-console-body" class="form-control font-mono" style="height: 110px; font-size: 0.82rem; direction: ltr;">{ "action": "read", "filter": "all" }</textarea>
          </div>
        </div>

        <div>
          <label class="form-label font-mono" style="font-size: 0.8rem;">SERVER RESPONSE VIEWER:</label>
          <pre style="background: #07090e; color: #34d399; font-size: 0.85rem; min-height: 140px;"><code id="api-console-response">// Response payload will appear here...</code></pre>
        </div>
      </div>
    </div>

    <!-- OWASP API Security Top 10 Grid -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">فهرست ۱۰ آسیب‌پذیری بحرانی API (OWASP API Security Top 10)</h3>
      </div>
      <div class="card-body">
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem;">
          ${owaspApiTop10.map(item => `
            <div class="card" style="background: var(--bg-secondary); padding: 1rem;">
              <span class="badge badge-cyan" style="margin-bottom: 0.35rem;">${item.id}</span>
              <h4 style="font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.35rem;">${item.name}</h4>
              <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0;">${item.descFa}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
