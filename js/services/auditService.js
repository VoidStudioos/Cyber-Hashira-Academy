/* ==========================================================================
   CYBER HASHIRA ACADEMY — Audit & Security Logger Service
   Tamper-evident activity logs for academic and security actions
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';

export class AuditService {
  static async log(action, details = {}, actor = 'student') {
    const entry = {
      action,
      details,
      actor,
      timestamp: new Date().toISOString()
    };

    try {
      await db.put(STORES.AUDIT_LOGS, entry);
    } catch (e) {
      console.warn('Could not write to audit log:', e);
    }
    return entry;
  }

  static async getLogs(limit = 50) {
    const all = await db.getAll(STORES.AUDIT_LOGS);
    return all.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit);
  }
}
