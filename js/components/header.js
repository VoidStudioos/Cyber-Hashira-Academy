/* ==========================================================================
   CYBER HASHIRA ACADEMY — Top Navigation Header
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';
import { state } from '../state.js';
import { SearchModalComponent } from './searchModal.js';
import { NotificationsComponent } from './notifications.js';
import { modal } from './modal.js';

export class HeaderComponent {
  static render(containerSelector = '#header-viewport') {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const unreadCount = NotificationsComponent.getUnreadCount();
    const currentLang = i18n.getLocale();
    const currentRole = state.getRole();
    const user = state.getUser();

    container.innerHTML = `
      <div class="header-left">
        <button id="sidebar-toggle-btn" class="btn-icon" aria-label="Toggle Menu" title="Toggle Navigation">
          ☰
        </button>
        <button id="header-search-trigger" class="header-search-btn">
          <span>🔍</span>
          <span>${i18n.t('nav.search')}</span>
          <span class="search-shortcut-key">Ctrl+K</span>
        </button>
      </div>

      <div class="header-right">
        <!-- Role Switcher Pill -->
        <div class="d-flex align-center gap-sm">
          <select id="role-switcher-select" class="form-control" style="padding: 0.3rem 0.6rem; font-size: 0.78rem; border-color: var(--border-medium); background: var(--bg-secondary);">
            <option value="student" ${currentRole === 'student' ? 'selected' : ''}>🎓 ${i18n.t('roles.student')}</option>
            <option value="instructor" ${currentRole === 'instructor' ? 'selected' : ''}>👨‍🏫 ${i18n.t('roles.instructor')}</option>
            <option value="admin" ${currentRole === 'admin' ? 'selected' : ''}>⚡ ${i18n.t('roles.admin')}</option>
          </select>
        </div>

        <!-- Language Switcher Button -->
        <button id="lang-switcher-btn" class="btn btn-outline btn-sm" title="${i18n.t('ui.language')}">
          🌐 <strong>${currentLang === 'fa' ? 'English' : 'فارسی'}</strong>
        </button>

        <!-- Notification Bell -->
        <button id="notif-btn" class="btn-icon" style="position: relative;" title="${i18n.t('ui.notifications')}">
          🔔
          ${unreadCount > 0 ? `<span style="position: absolute; top: -4px; inset-inline-end: -4px; background: var(--color-danger); color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 0.65rem; display: flex; align-items: center; justify-content: center; font-weight: 800;">${unreadCount}</span>` : ''}
        </button>

        <!-- User Profile Avatar -->
        <a href="#/profile" class="d-flex align-center gap-sm" style="text-decoration: none; padding: 0.35rem 0.65rem; background: var(--bg-tertiary); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan)); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.8rem; color: #000;">
            H
          </div>
          <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-primary); max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${user.username}</span>
        </a>
      </div>
    `;

    // Attach Event Listeners
    container.querySelector('#sidebar-toggle-btn').addEventListener('click', () => {
      const sidebar = document.querySelector('.app-sidebar');
      if (sidebar) sidebar.classList.toggle('sidebar-open');
    });

    container.querySelector('#header-search-trigger').addEventListener('click', () => {
      SearchModalComponent.open();
    });

    container.querySelector('#lang-switcher-btn').addEventListener('click', () => {
      const nextLang = currentLang === 'fa' ? 'en' : 'fa';
      i18n.setLocale(nextLang);
      HeaderComponent.render();
      window.dispatchEvent(new CustomEvent('app-re-render'));
    });

    container.querySelector('#role-switcher-select').addEventListener('change', (e) => {
      state.setRole(e.target.value);
      HeaderComponent.render();
      window.dispatchEvent(new CustomEvent('app-re-render'));
    });

    container.querySelector('#notif-btn').addEventListener('click', () => {
      HeaderComponent.openNotificationsModal();
    });

    // Global Ctrl+K / Cmd+K listener
    window.removeEventListener('keydown', HeaderComponent._searchHotkey);
    HeaderComponent._searchHotkey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        SearchModalComponent.open();
      }
    };
    window.addEventListener('keydown', HeaderComponent._searchHotkey);
  }

  static openNotificationsModal() {
    const list = NotificationsComponent.notifications;
    const itemsHtml = list.length === 0
      ? `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">${i18n.t('ui.noNotifications')}</div>`
      : list.map(n => `
          <div class="card" style="margin-bottom: 0.75rem; padding: 1rem; border-color: ${n.read ? 'var(--border-subtle)' : 'var(--accent-emerald)'}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.35rem;">
              <strong style="color: var(--text-primary); font-size: 0.9rem;">${n.title}</strong>
              <span style="font-size: 0.75rem; color: var(--text-muted);">${n.time}</span>
            </div>
            <p style="font-size: 0.85rem; margin: 0; color: var(--text-secondary);">${n.body}</p>
          </div>
        `).join('');

    modal.open({
      title: `🔔 ${i18n.t('ui.notifications')}`,
      bodyHtml: `
        <div style="display: flex; justify-content: flex-end; margin-bottom: 1rem;">
          <button id="mark-all-read-btn" class="btn btn-outline btn-sm">${i18n.t('ui.markAllRead')}</button>
        </div>
        <div>${itemsHtml}</div>
      `,
      onOpen: (overlay) => {
        const markBtn = overlay.querySelector('#mark-all-read-btn');
        if (markBtn) {
          markBtn.addEventListener('click', () => {
            NotificationsComponent.markAllAsRead();
            HeaderComponent.render();
            modal.close();
          });
        }
      }
    });
  }
}
