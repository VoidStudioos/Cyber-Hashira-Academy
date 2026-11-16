/* ==========================================================================
   CYBER HASHIRA ACADEMY — User & Authentication Service
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES, DEFAULT_USER } from '../database/stores.js';
import { state } from '../state.js';

export class AuthService {
  static async getCurrentUser() {
    const user = await db.get(STORES.USERS, DEFAULT_USER.id);
    return user || DEFAULT_USER;
  }

  static async updateUserProfile(updatedFields) {
    const current = await this.getCurrentUser();
    const updated = {
      ...current,
      ...updatedFields,
      lastActive: new Date().toISOString()
    };
    await db.put(STORES.USERS, updated);
    state.currentUser = updated;
    state.emit('userUpdate', updated);
    return updated;
  }

  static async switchRole(newRole) {
    state.setRole(newRole);
    await this.updateUserProfile({ role: newRole });
  }
}
