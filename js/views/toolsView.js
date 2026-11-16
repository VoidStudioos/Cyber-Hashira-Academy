/* ==========================================================================
   CYBER HASHIRA ACADEMY — Professional Tool Academy View
   Interactive command generator, flag cheat sheets & output simulations
   Adheres to Specification 13
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { TOOLS_DATA, getToolById } from '../../content/tools/toolsData.js';

export async function renderToolsView(params = {}) {
  const isFa = i18n.getLocale() === 'fa';
  let activeTool = TOOLS_DATA[0];

  setTimeout(() => {
    // Tool selection list
    document.querySelectorAll('.tool-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const toolId = btn.getAttribute('data-tool-id');
        const tool = getToolById(toolId);
        if (tool) {
          renderSelectedTool(tool);
          document.querySelectorAll('.tool-select-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });

    // Command generator interactive updates
    const targetInput = document.getElementById('cmd-gen-target-input');
    const flagCheckboxes = document.querySelectorAll('.cmd-flag-checkbox');
    const previewEl = document.getElementById('generated-cmd-preview');

    function updateGeneratedCmd() {
      if (!targetInput || !previewEl) return;
      const target = targetInput.value.trim() || 'TARGET_DOMAIN';
      const flags = Array.from(flagCheckboxes).filter(c => c.checked).map(c => c.value).join(' ');
      previewEl.innerText = `${activeTool.id} ${flags} ${target}`.replace(/\s+/g, ' ');
    }

    if (targetInput) targetInput.addEventListener('input', updateGeneratedCmd);
    flagCheckboxes.forEach(cb => cb.addEventListener('change', updateGeneratedCmd));
  }, 100);

  function renderSelectedTool(tool) {
    activeTool = tool;
    const detailContainer = document.getElementById('tool-detail-pane');
    if (!detailContainer) return;

    detailContainer.innerHTML = `
      <div class="card" style="margin-bottom: 1.5rem;">
        <div class="card-header">
          <div>
            <span class="badge badge-cyan" style="margin-bottom: 0.25rem;">${tool.category}</span>
            <h2 style="font-size: 1.4rem; color: var(--text-primary); margin: 0;">${tool.name}</h2>
          </div>
          <a href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            مستندات رسمی ↗
          </a>
        </div>
        <div class="card-body">
          <p style="font-size: 0.95rem; color: var(--text-primary); margin-bottom: 1rem;">
            ${isFa ? tool.descriptionFa : tool.descriptionEn}
          </p>
          <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
            <strong>سیستم‌عامل‌های تحت پشتیبانی:</strong> ${tool.os}
          </div>
          <div class="callout callout-info" style="font-size: 0.85rem;">
            <strong>دستور نصب استاندارد:</strong> <code class="font-mono">${tool.installCmd || 'Check official site'}</code>
          </div>
        </div>
      </div>

      <!-- Professional Workflows -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <div class="card-header">
          <h3 class="card-title">گردش کار حرفه‌ای (Professional Workflow)</h3>
        </div>
        <div class="card-body font-mono text-cyan" style="font-size: 0.85rem; background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md);">
          ${isFa ? tool.workflowsFa : tool.workflowsEn}
        </div>
      </div>

      <!-- Interactive Command Generator -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <div class="card-header">
          <h3 class="card-title">مولد دستور و پرچم‌ها (Interactive Command Builder)</h3>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">آدرس یا دامنه هدف (Target):</label>
            <input type="text" id="cmd-gen-target-input" class="form-control font-mono" 
                   value="https://target.local" style="direction: ltr;" />
          </div>

          <div style="margin-bottom: 1rem;">
            <label class="form-label">انتخاب فلگ‌های استاندارد:</label>
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              ${(tool.commonFlags || []).map(f => `
                <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; cursor: pointer;">
                  <input type="checkbox" value="${f.flag}" class="cmd-flag-checkbox" />
                  <code class="font-mono text-cyan">${f.flag}</code>
                  <span style="color: var(--text-muted);">${f.desc}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="form-label">دستور تولید شده نهایی:</label>
            <pre><code id="generated-cmd-preview">${tool.basicUsage}</code></pre>
          </div>
        </div>
      </div>

      <!-- Simulated Terminal Output -->
      ${tool.sampleOutput ? `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">شبیه‌سازی خروجی ترمینال (Terminal Output Interpretation)</h3>
          </div>
          <div class="card-body">
            <pre style="background: #07090e; color: #34d399; font-size: 0.82rem;"><code>${tool.sampleOutput}</code></pre>
          </div>
        </div>
      ` : ''}
    `;
  }

  return `
    <div class="view-header">
      <div class="view-title-group">
        <h1>${i18n.t('nav.tools')}</h1>
        <div class="view-subtitle">راهنمای ۱۸ ابزار استاندارد و مرجع تست نفوذ و مهندسی معکوس وب</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 280px 1fr; gap: 1.5rem;">
      <!-- Tools Sidebar Selector -->
      <div class="card" style="padding: 1rem; height: fit-content;">
        <h4 style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.75rem;">
          ابزارهای ممیزی و تست
        </h4>
        <div style="display: flex; flex-direction: column; gap: 0.35rem;">
          ${TOOLS_DATA.map((t, idx) => `
            <button class="nav-item-link tool-select-btn ${idx === 0 ? 'active' : ''}" 
                    data-tool-id="${t.id}" style="width: 100%; border: none; text-align: start; cursor: pointer;">
              <span class="nav-icon">🛠️</span>
              <span class="nav-label">${t.name}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Tool Detail Pane -->
      <div id="tool-detail-pane">
        <!-- Will be populated by JS -->
      </div>
    </div>
  `;
}
