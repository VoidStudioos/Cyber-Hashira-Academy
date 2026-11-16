/* ==========================================================================
   CYBER HASHIRA ACADEMY — Central State Store
   Reactive store for active user, role, routes, notifications & state changes
   ========================================================================== */

import { db } from './database/db.js';
import { STORES, DEFAULT_USER } from './database/stores.js';
import { i18n } from './i18n/i18n.js';

class AppState {
  constructor() {
    this.currentUser = { ...DEFAULT_USER };
    this.currentRole = localStorage.getItem('cha_role') || 'student';
    this.theme = localStorage.getItem('cha_theme') || 'dark';
    this.sidebarCollapsed = localStorage.getItem('cha_sidebar_collapsed') === 'true';
    this.activeRoute = 'dashboard';
    this.routeParams = {};
    this.listeners = new Map();
  }

  async init() {
    try {
      const user = await db.get(STORES.USERS, DEFAULT_USER.id);
      if (user) {
        this.currentUser = user;
        // User's role from storage overrides if explicitly switched
        this.currentUser.role = this.currentRole;
      }
    } catch (e) {
      console.warn('Could not load user from DB, using default user state', e);
    }
  }

  getUser() {
    return this.currentUser;
  }

  getRole() {
    return this.currentRole;
  }

  setRole(role) {
    if (!['student', 'instructor', 'admin'].includes(role)) return;
    this.currentRole = role;
    this.currentUser.role = role;
    localStorage.setItem('cha_role', role);
    this.emit('roleChange', role);
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    localStorage.setItem('cha_sidebar_collapsed', String(this.sidebarCollapsed));
    this.emit('sidebarToggle', this.sidebarCollapsed);
  }

  setRoute(route, params = {}) {
    this.activeRoute = route;
    this.routeParams = params;
    this.emit('routeChange', { route, params });
  }

  // Event Subscription
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
    return () => this.listeners.get(event)?.delete(callback);
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      for (const cb of this.listeners.get(event)) {
        try {
          cb(data);
        } catch (err) {
          console.error(`Error in state event listener for "${event}":`, err);
        }
      }
    }
  }
}

export const state = new AppState();
