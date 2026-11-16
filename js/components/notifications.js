/* ==========================================================================
   CYBER HASHIRA ACADEMY — Notifications Component
   ========================================================================== */

import { i18n } from '../i18n/i18n.js';

export class NotificationsComponent {
  static notifications = [
    {
      id: 'notif_welcome',
      title: 'خوش‌آمد به آکادمی سایبر هاشیرا',
      body: 'یادگیری مبتنی بر شواهد واقعی آغاز شد. آزمون تعیین سطح یا درس اول را آغاز کنید.',
      time: 'هم‌اکنون',
      read: false,
      type: 'info'
    }
  ];

  static add(notification) {
    this.notifications.unshift({
      id: `notif_${Date.now()}`,
      time: 'لحظاتی پیش',
      read: false,
      ...notification
    });
  }

  static getUnreadCount() {
    return this.notifications.filter(n => !n.read).length;
  }

  static markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
  }
}
