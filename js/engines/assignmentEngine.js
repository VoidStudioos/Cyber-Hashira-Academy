/* ==========================================================================
   CYBER HASHIRA ACADEMY — Mandatory Assignment Engine
   Handles draft saving, markdown/code submissions, AI pre-eval, and instructor reviews
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { getAssignmentById } from '../../content/assignments/assignmentsData.js';
import { SkillService } from '../services/skillService.js';
import { AuditService } from '../services/auditService.js';
import { toast } from '../components/toast.js';

export class AssignmentEngine {
  static async getSubmission(assignmentId) {
    return await db.get(STORES.ASSIGNMENTS, assignmentId);
  }

  static async saveDraft(assignmentId, content) {
    const existing = (await this.getSubmission(assignmentId)) || {
      id: assignmentId,
      status: 'inProgress',
      createdAt: new Date().toISOString()
    };

    const updated = {
      ...existing,
      content,
      status: 'inProgress',
      lastSaved: new Date().toISOString()
    };

    await db.put(STORES.ASSIGNMENTS, updated);
    toast.info('پیش‌نویس تکلیف با موفقیت ذخیره شد.');
    return updated;
  }

  static async submitAssignment(assignmentId, content, studentNotes = '') {
    const asgnDef = getAssignmentById(assignmentId);
    if (!asgnDef) throw new Error('Assignment definition not found');

    const submission = {
      id: assignmentId,
      content,
      studentNotes,
      status: 'underReview', // Ready for instructor or AI review
      submittedAt: new Date().toISOString()
    };

    await db.put(STORES.ASSIGNMENTS, submission);
    await AuditService.log('ASSIGNMENT_SUBMITTED', { assignmentId });
    toast.success('تکلیف با موفقیت ارسال شد و در صف ارزیابی قرار گرفت.');
    return submission;
  }

  /**
   * Instructor or AI-assisted Evaluation of the submission
   */
  static async evaluateSubmission(assignmentId, { score, feedback, reviewer = 'instructor' }) {
    const asgnDef = getAssignmentById(assignmentId);
    if (!asgnDef) throw new Error('Assignment definition not found');

    const passed = score >= asgnDef.passingScore;
    const status = passed ? 'passed' : 'requiresRevision';

    const existing = (await this.getSubmission(assignmentId)) || { id: assignmentId };
    const updated = {
      ...existing,
      score,
      feedback,
      reviewer,
      status,
      gradedAt: new Date().toISOString()
    };

    await db.put(STORES.ASSIGNMENTS, updated);

    // If passed, record progress into skills
    if (passed) {
      // Award skill points based on assignment difficulty
      const delta = asgnDef.difficulty === 'Elite' ? 25 : asgnDef.difficulty === 'Expert' ? 20 : 15;
      await SkillService.recordSkillProgress('technical_reporting', {
        scoreDelta: delta,
        passedAssignmentId: assignmentId
      });
      await SkillService.recordSkillProgress('manual_testing', {
        scoreDelta: delta,
        passedAssignmentId: assignmentId
      });
    }

    await AuditService.log('ASSIGNMENT_GRADED', {
      assignmentId,
      score,
      status,
      reviewer
    }, reviewer);

    return updated;
  }
}
