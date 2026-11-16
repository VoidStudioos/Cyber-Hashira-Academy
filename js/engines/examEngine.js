/* ==========================================================================
   CYBER HASHIRA ACADEMY — Examination Engine
   Timed tests, randomized question banks, strict 80% passing gate & review
   ========================================================================== */

import { db } from '../database/db.js';
import { STORES } from '../database/stores.js';
import { getExamById } from '../../content/examinations/examsData.js';
import { SkillService } from '../services/skillService.js';
import { AuditService } from '../services/auditService.js';

export class ExamEngine {
  /**
   * Start a randomized exam session
   */
  static startExamSession(examId) {
    const examDef = getExamById(examId);
    if (!examDef) throw new Error('Exam definition not found');

    // Shuffle questions to prevent cheating
    const shuffledQuestions = [...examDef.questions].sort(() => Math.random() - 0.5);

    return {
      examId,
      titleFa: examDef.titleFa,
      titleEn: examDef.titleEn,
      rank: examDef.rank,
      timeLimitMinutes: examDef.timeLimitMinutes,
      passingScore: examDef.passingScore || 80,
      questions: shuffledQuestions,
      startedAt: Date.now()
    };
  }

  /**
   * Grade student's submitted answers
   */
  static async gradeExam(examId, userAnswers = {}) {
    const examDef = getExamById(examId);
    if (!examDef) throw new Error('Exam definition not found');

    let correctCount = 0;
    const questionsBreakdown = [];
    const failedQuestions = [];

    for (const q of examDef.questions) {
      const selectedOptionIndex = userAnswers[q.id];
      const isCorrect = selectedOptionIndex === q.correctIndex;

      if (isCorrect) {
        correctCount++;
      } else {
        failedQuestions.push({
          questionId: q.id,
          questionFa: q.questionFa,
          questionEn: q.questionEn,
          selected: selectedOptionIndex,
          correct: q.correctIndex,
          explanationFa: q.explanationFa
        });
      }

      questionsBreakdown.push({
        questionId: q.id,
        isCorrect,
        selectedOptionIndex,
        correctIndex: q.correctIndex,
        explanationFa: q.explanationFa
      });
    }

    const totalQuestions = examDef.questions.length;
    const calculatedScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const passingThreshold = examDef.passingScore || 80;
    const passed = calculatedScore >= passingThreshold;

    const examResult = {
      id: `attempt_${examId}_${Date.now()}`,
      examId,
      rank: examDef.rank,
      score: calculatedScore,
      passed,
      correctCount,
      totalQuestions,
      failedQuestions,
      questionsBreakdown,
      completedAt: new Date().toISOString()
    };

    // Save to IndexedDB
    await db.put(STORES.EXAMS, examResult);

    // Update Skills if passed
    if (passed) {
      await SkillService.recordSkillProgress('owasp_methodology', { scoreDelta: 20 });
      await SkillService.recordSkillProgress('vulnerability_research', { scoreDelta: 15 });
    }

    await AuditService.log('EXAM_COMPLETED', {
      examId,
      score: calculatedScore,
      passed
    });

    return examResult;
  }

  /**
   * Get all past attempts for a specific exam
   */
  static async getExamHistory(examId) {
    const allAttempts = await db.getAll(STORES.EXAMS);
    return allAttempts.filter(a => a.examId === examId);
  }
}
