/* ==========================================================================
   CYBER HASHIRA ACADEMY — Strict Academic Promotion & Gatekeeping Engine
   Enforces exact criteria: Exam >= 80%, Assignments >= 70%, 100% Labs passed
   Prevents superficial bypassing ("Reading Is Not Mastery")
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES, DEFAULT_USER } from '../database/stores.js';
import { RANKS_DATA } from '../../content/curriculum/ranks.js';
import { getAssignmentsByRank } from '../../content/assignments/assignmentsData.js';
import { getLabsByRank } from '../../content/laboratories/labsData.js';
import { getExamsByRank } from '../../content/examinations/examsData.js';
import { AuditService } from '../services/auditService.js';
import { toast } from '../components/toast.js';

export class PromotionEngine {
  /**
   * Evaluate if a student qualifies to graduate to the next academic rank
   */
  static async evaluateRankGraduation(rankNumber) {
    const rankDef = RANKS_DATA.find(r => r.id === rankNumber);
    if (!rankDef) return { eligible: false, reasons: ['Rank definition not found'] };

    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    const assignments = await db.getAll(STORES.ASSIGNMENTS);
    const labs = await db.getAll(STORES.LABS);
    const exams = await db.getAll(STORES.EXAMS);

    const requiredAssignments = getAssignmentsByRank(rankNumber);
    const requiredLabs = getLabsByRank(rankNumber);
    const requiredExams = getExamsByRank(rankNumber);

    const reasons = [];
    const passedBreakdown = {
      examsPassed: true,
      assignmentsPassed: true,
      labsPassed: true
    };

    // 1. Check Examinations: Must have taken and passed with >= 80%
    for (const reqExam of requiredExams) {
      const attempt = exams.find(e => e.examId === reqExam.id && e.passed && e.score >= rankDef.graduationRequirements.examMinScore);
      if (!attempt) {
        passedBreakdown.examsPassed = false;
        reasons.push(`آزمون ${reqExam.titleFa} با حداقل نمره ${rankDef.graduationRequirements.examMinScore}٪ پاس نشده است.`);
      }
    }

    // 2. Check Assignments: Must be submitted and graded >= 70%
    for (const reqAsgn of requiredAssignments) {
      const submission = assignments.find(a => a.id === reqAsgn.id && a.status === 'passed' && (a.score || 0) >= rankDef.graduationRequirements.assignmentMinScore);
      if (!submission) {
        passedBreakdown.assignmentsPassed = false;
        reasons.push(`تکلیف اجباری ${reqAsgn.titleFa} پاس نشده است (حداقل نمره قبولی ${rankDef.graduationRequirements.assignmentMinScore}٪).`);
      }
    }

    // 3. Check Laboratories: 100% of required labs must be passed
    for (const reqLab of requiredLabs) {
      const labResult = labs.find(l => l.id === reqLab.id && l.status === 'passed');
      if (!labResult) {
        passedBreakdown.labsPassed = false;
        reasons.push(`آزمایشگاه عملی ${reqLab.nameFa} هنوز با ارسال شواهد یا فلگ تایید نشده است.`);
      }
    }

    const eligible = reasons.length === 0;

    return {
      rankNumber,
      rankName: rankDef.name,
      eligible,
      reasons,
      passedBreakdown
    };
  }

  /**
   * Execute actual promotion to next rank if all criteria are satisfied
   */
  static async executePromotion(targetRank) {
    const currentRank = targetRank - 1;
    const evalResult = await this.evaluateRankGraduation(currentRank);

    if (!evalResult.eligible) {
      toast.error(`امکان ارتقاء وجود ندارد:\n${evalResult.reasons.join('\n')}`);
      return false;
    }

    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    const nextRankDef = RANKS_DATA.find(r => r.id === targetRank);
    if (!nextRankDef) return false;

    user.currentRank = targetRank;
    user.rankName = nextRankDef.name;
    user.lastActive = new Date().toISOString();
    await db.put(STORES.USERS, user);

    const progress = (await db.get(STORES.PROGRESS, DEFAULT_USER.id)) || {};
    progress.highestUnlockedRank = Math.max(progress.highestUnlockedRank || 1, targetRank);
    await db.put(STORES.PROGRESS, progress);

    await AuditService.log('ACADEMIC_PROMOTION', {
      fromRank: currentRank,
      toRank: targetRank,
      verifiedAt: new Date().toISOString()
    }, 'system_promotion_engine');

    toast.success(`تبریک! شما رسما به سطح ${nextRankDef.nameFa} ارتقاء یافتید.`);
    return true;
  }

  /**
   * Check if a specific module or lesson is locked
   */
  static async isRankUnlocked(rankNumber) {
    if (rankNumber <= 1) return true; // Rank 1 is always unlocked for beginners
    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    return (user.currentRank || 1) >= rankNumber;
  }

  /**
   * Instructor manual override with recorded reason and audit trail
   */
  static async instructorOverrideRank(targetRank, instructorReason, instructorName = 'Chief Instructor') {
    if (!instructorReason || instructorReason.trim().length < 5) {
      throw new Error('درج دلیل مستند و مستدل جهت تغییر دستی رتبه الزامی است.');
    }

    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    const oldRank = user.currentRank || 1;
    const rankDef = RANKS_DATA.find(r => r.id === targetRank);

    user.currentRank = targetRank;
    user.rankName = rankDef ? rankDef.name : `RANK_${targetRank}`;
    await db.put(STORES.USERS, user);

    await AuditService.log('INSTRUCTOR_RANK_OVERRIDE', {
      instructor: instructorName,
      oldRank,
      newRank: targetRank,
      justification: instructorReason
    }, 'instructor');

    toast.warning(`سطح دانشجو توسط مدرس به ${user.rankName} تغییر یافت.`);
    return true;
  }
}
