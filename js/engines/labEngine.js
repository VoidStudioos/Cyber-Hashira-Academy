/* ==========================================================================
   CYBER HASHIRA ACADEMY — Practical Laboratory Engine
   Manages interactive sandboxes, flag validation, hints & verified evidence
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { getLabById } from '../../content/laboratories/labsData.js';
import { InteractiveSandboxes } from '../../content/laboratories/interactiveSandboxes.js';
import { SkillService } from '../services/skillService.js';
import { AuditService } from '../services/auditService.js';
import { toast } from '../components/toast.js';

export class LabEngine {
  static async getLabStatus(labId) {
    return await db.get(STORES.LABS, labId);
  }

  /**
   * Run sandbox logic based on lab type
   */
  static runSandboxExecution(labType, payload) {
    switch (labType) {
      case 'sqli':
        return InteractiveSandboxes.runSQLi(payload);
      case 'xss':
        return InteractiveSandboxes.runXSS(payload);
      case 'idor':
        return InteractiveSandboxes.runIDOR(payload);
      case 'cmdi':
        return InteractiveSandboxes.runCmdi(payload);
      case 'jwt':
        return InteractiveSandboxes.runJWTTamper(payload);
      case 'ssrf':
        return InteractiveSandboxes.runSSRF(payload);
      default:
        return { message: 'Sandbox executed.' };
    }
  }

  /**
   * Submit flag and verify completion
   */
  static async submitFlag(labId, flagInput, evidenceNotes = '') {
    const labDef = getLabById(labId);
    if (!labDef) throw new Error('Lab definition not found');

    const cleanInput = (flagInput || '').trim();
    const isValid = cleanInput === labDef.expectedResult;

    if (!isValid) {
      toast.error('فلگ یا شواهد ارسالی نادرست است. پی‌لود و روش خود را مجددا بررسی نمایید.');
      return { success: false };
    }

    const labRecord = {
      id: labId,
      rank: labDef.rank,
      nameFa: labDef.nameFa,
      status: 'passed',
      submittedFlag: cleanInput,
      evidenceNotes,
      completedAt: new Date().toISOString()
    };

    await db.put(STORES.LABS, labRecord);

    // Save evidence to Evidence Vault
    await db.put(STORES.EVIDENCE, {
      id: `ev_${labId}_${Date.now()}`,
      labId,
      title: labDef.nameFa,
      category: labDef.category,
      flag: cleanInput,
      notes: evidenceNotes,
      timestamp: new Date().toISOString()
    });

    // Award verified skill score
    await SkillService.recordSkillProgress('manual_testing', { scoreDelta: 20, passedLabId: labId });
    if (labDef.category === 'Injection') {
      await SkillService.recordSkillProgress('database_sec', { scoreDelta: 25, passedLabId: labId });
    } else if (labDef.category === 'Client-Side') {
      await SkillService.recordSkillProgress('javascript', { scoreDelta: 20, passedLabId: labId });
    } else if (labDef.category === 'Authorization') {
      await SkillService.recordSkillProgress('authorization', { scoreDelta: 25, passedLabId: labId });
    }

    await AuditService.log('LAB_COMPLETED', {
      labId,
      flag: cleanInput
    });

    toast.success('شواهد با موفقیت تایید شد! آزمایشگاه به عنوان "قبول شده" ثبت گردید.');
    return { success: true, labRecord };
  }
}
