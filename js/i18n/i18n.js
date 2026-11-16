/* ==========================================================================
   CYBER HASHIRA ACADEMY — i18n Internationalization Engine
   Supports Persian (RTL) & English (LTR), event broadcasting, nested keys
   ========================================================================== */

import { fa } from './fa.js';
import { en } from './en.js';

class I18nManager {
  constructor() {
    this.dictionaries = { fa, en };
    // Default language is Persian as specified in prompt
    this.currentLocale = localStorage.getItem('cha_language') || 'fa';
    this.listeners = new Set();
  }

  init() {
    this.applyLocaleToDocument();
  }

  getLocale() {
    return this.currentLocale;
  }

  setLocale(locale) {
    if (!this.dictionaries[locale]) return;
    this.currentLocale = locale;
    localStorage.setItem('cha_language', locale);
    this.applyLocaleToDocument();
    this.notify();
  }

  applyLocaleToDocument() {
    const isRtl = this.currentLocale === 'fa';
    document.documentElement.setAttribute('lang', this.currentLocale);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  }

  t(path, replacements = {}) {
    const dict = this.dictionaries[this.currentLocale] || this.dictionaries.fa;
    const parts = path.split('.');
    let val = dict;

    for (const part of parts) {
      if (val && typeof val === 'object' && part in val) {
        val = val[part];
      } else {
        // Fallback to English, then return path
        val = this.resolveFallback(path);
        break;
      }
    }

    if (typeof val === 'string') {
      for (const [k, v] of Object.entries(replacements)) {
        val = val.replace(new RegExp(`{${k}}`, 'g'), v);
      }
      return val;
    }

    return val || path;
  }

  resolveFallback(path) {
    const fallbackDict = this.dictionaries.en;
    const parts = path.split('.');
    let val = fallbackDict;
    for (const part of parts) {
      if (val && typeof val === 'object' && part in val) {
        val = val[part];
      } else {
        return path;
      }
    }
    return val || path;
  }

  formatNumber(num) {
    if (this.currentLocale === 'fa') {
      const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
      return String(num).replace(/\d/g, (d) => persianDigits[Number(d)]);
    }
    return String(num);
  }

  formatPercent(num) {
    const formatted = this.formatNumber(Math.round(num));
    return this.currentLocale === 'fa' ? `٪${formatted}` : `${formatted}%`;
  }

  formatDuration(hours) {
    const val = this.formatNumber(hours);
    return `${val} ${this.t('dashboard.hours')}`;
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    for (const cb of this.listeners) {
      cb(this.currentLocale);
    }
  }
}

export const i18n = new I18nManager();
