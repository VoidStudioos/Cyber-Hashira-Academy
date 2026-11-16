/* ==========================================================================
   CYBER HASHIRA ACADEMY — Adaptive Learning & Remediation Engine
   Diagnoses weak concepts from failed assessments and generates remedial plans
   ========================================================================== */

import { SkillService } from '../services/skillService.js';
import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';

export class AdaptiveEngine {
  /**
   * Generate an adaptive diagnostic and study recommendation
   */
  static async getAdaptiveDiagnostic() {
    const weakSkills = await SkillService.getWeakSkills();
    const allExams = await db.getAll(STORES.EXAMS);
    const recentFailedAttempts = allExams.filter(e => !e.passed);

    const weakConceptAreas = [];

    // Analyze weak skills
    for (const skill of weakSkills) {
      weakConceptAreas.push({
        id: skill.id,
        nameFa: skill.nameFa,
        nameEn: skill.name,
        currentScore: skill.score,
        targetScore: 70,
        type: 'skill_deficiency',
        recommendationFa: `مطالعه مجدد درسنامه‌ها و اجرای آزمایشگاه عملی مرتبط با ${skill.nameFa}`,
        route: `/skills`
      });
    }

    // Analyze failed questions in exams
    const failedQuestionsPool = [];
    for (const attempt of recentFailedAttempts) {
      if (attempt.failedQuestions && Array.isArray(attempt.failedQuestions)) {
        failedQuestionsPool.push(...attempt.failedQuestions);
      }
    }

    return {
      weakSkillsCount: weakSkills.length,
      weakConceptAreas: weakConceptAreas.slice(0, 5),
      failedQuestionsCount: failedQuestionsPool.length,
      remedialAction: weakConceptAreas.length > 0
        ? weakConceptAreas[0]
        : {
            titleFa: 'تمام شاخص‌ها در وضعیت مطلوب قرار دارند',
            route: '/curriculum'
          }
    };
  }
}
