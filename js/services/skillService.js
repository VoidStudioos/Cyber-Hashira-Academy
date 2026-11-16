/* ==========================================================================
   CYBER HASHIRA ACADEMY — Independent Skill Matrix Service
   Tracks 25 distinct competencies, assessments, weaknesses & recommendations
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES, INITIAL_SKILLS } from '../database/stores.js';

export class SkillService {
  static async getAllSkills() {
    let skills = await db.getAll(STORES.SKILLS);
    if (!skills || skills.length === 0) {
      for (const s of INITIAL_SKILLS) {
        await db.put(STORES.SKILLS, s);
      }
      skills = await db.getAll(STORES.SKILLS);
    }
    return skills;
  }

  static async getSkill(id) {
    return await db.get(STORES.SKILLS, id);
  }

  /**
   * Record a verified practical result or exam score for a specific skill
   */
  static async recordSkillProgress(skillId, { scoreDelta = 0, passedLabId = null, passedAssignmentId = null }) {
    const skill = await db.get(STORES.SKILLS, skillId);
    if (!skill) return null;

    const currentScore = skill.score || 0;
    const newScore = Math.min(100, Math.max(0, currentScore + scoreDelta));
    
    // Level calculation based on verified score:
    // 0-19: Lvl 1 (Novice), 20-39: Lvl 2 (Apprentice), 40-59: Lvl 3 (Practitioner)
    // 60-79: Lvl 4 (Advanced), 80-89: Lvl 5 (Expert), 90-100: Lvl 6 (Elite)
    let calculatedLevel = 1;
    if (newScore >= 90) calculatedLevel = 6;
    else if (newScore >= 80) calculatedLevel = 5;
    else if (newScore >= 60) calculatedLevel = 4;
    else if (newScore >= 40) calculatedLevel = 3;
    else if (newScore >= 20) calculatedLevel = 2;

    const completedLabs = skill.completedLabs || [];
    if (passedLabId && !completedLabs.includes(passedLabId)) {
      completedLabs.push(passedLabId);
    }

    const completedAssignments = skill.completedAssignments || [];
    if (passedAssignmentId && !completedAssignments.includes(passedAssignmentId)) {
      completedAssignments.push(passedAssignmentId);
    }

    const updatedSkill = {
      ...skill,
      score: newScore,
      level: calculatedLevel,
      completedLabs,
      completedAssignments,
      lastEvaluated: new Date().toISOString()
    };

    await db.put(STORES.SKILLS, updatedSkill);
    return updatedSkill;
  }

  /**
   * Identify weak skills (skills where score < 60 or level < requiredLevel)
   */
  static async getWeakSkills() {
    const allSkills = await this.getAllSkills();
    return allSkills.filter(s => s.score < 50 || s.level < s.requiredLevel);
  }

  /**
   * Get recommended next activity for a skill
   */
  static getRecommendedActivity(skill) {
    if (skill.score < 20) {
      return {
        action: 'study_lesson',
        titleFa: `مطالعه و تمرین مبانی ${skill.nameFa}`,
        titleEn: `Study and practice fundamentals of ${skill.name}`,
        targetRoute: `/curriculum`
      };
    } else if (skill.score < 50) {
      return {
        action: 'practice_lab',
        titleFa: `انجام آزمایشگاه عملی ${skill.nameFa}`,
        titleEn: `Execute practical hands-on lab for ${skill.name}`,
        targetRoute: `/labs`
      };
    } else {
      return {
        action: 'take_exam',
        titleFa: `شرکت در آزمون ارزیابی تخصصی ${skill.nameFa}`,
        titleEn: `Take specialized assessment for ${skill.name}`,
        targetRoute: `/exams`
      };
    }
  }
}
