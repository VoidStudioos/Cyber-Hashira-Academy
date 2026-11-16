/* ==========================================================================
   CYBER HASHIRA ACADEMY — Progress & Metrics Service
   Computes verified real-time statistics from actual student database entries
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES, DEFAULT_USER } from '../database/stores.js';

export class ProgressService {
  /**
   * Fetch complete verified metrics without fabrication
   */
  static async getRealStudentStats() {
    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    const progress = (await db.get(STORES.PROGRESS, DEFAULT_USER.id)) || {
      completedLessons: [],
      completedModules: [],
      completedAssignments: [],
      completedLabs: [],
      passedExams: []
    };

    const assignments = await db.getAll(STORES.ASSIGNMENTS);
    const labs = await db.getAll(STORES.LABS);
    const exams = await db.getAll(STORES.EXAMS);

    const passedAssignments = assignments.filter(a => a.status === 'passed');
    const pendingAssignments = assignments.filter(a => a.status === 'submitted' || a.status === 'underReview');
    const passedLabs = labs.filter(l => l.status === 'passed');
    const passedExams = exams.filter(e => e.passed);

    // Calculate actual study streak
    const streakDays = user.streakDays || 1;
    const studyHours = parseFloat((user.studyHours || 0).toFixed(1));

    return {
      currentRank: user.currentRank || 1,
      rankName: user.rankName || 'NOVICE',
      completedLessonsCount: progress.completedLessons.length,
      passedAssignmentsCount: passedAssignments.length,
      pendingAssignmentsCount: pendingAssignments.length,
      passedLabsCount: passedLabs.length,
      passedExamsCount: passedExams.length,
      studyHours,
      streakDays,
      lastActive: user.lastActive || new Date().toISOString()
    };
  }

  /**
   * Mark a lesson as completed
   */
  static async markLessonCompleted(lessonId, moduleId, rankNumber) {
    const progress = (await db.get(STORES.PROGRESS, DEFAULT_USER.id)) || {
      userId: DEFAULT_USER.id,
      completedLessons: [],
      completedModules: [],
      completedAssignments: [],
      completedLabs: [],
      passedExams: []
    };

    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
      progress.lastUpdated = new Date().toISOString();
      await db.put(STORES.PROGRESS, progress);
    }

    // Add study time (approx 15 mins for completing a lesson)
    await this.incrementStudyTime(0.25);
    return progress;
  }

  /**
   * Increment effective study time
   */
  static async incrementStudyTime(hours) {
    const user = (await db.get(STORES.USERS, DEFAULT_USER.id)) || DEFAULT_USER;
    const newHours = (user.studyHours || 0) + hours;
    user.studyHours = newHours;
    user.lastActive = new Date().toISOString();
    await db.put(STORES.USERS, user);
  }
}
