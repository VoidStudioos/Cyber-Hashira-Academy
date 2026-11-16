/* ==========================================================================
   CYBER HASHIRA ACADEMY — Unified Lesson Catalog
   ========================================================================== */

import { NOVICE_LESSONS } from './rank1_novice.js';
import { APPRENTICE_LESSONS } from './rank2_apprentice.js';
import { PRACTITIONER_LESSONS } from './rank3_practitioner.js';
import { ADVANCED_LESSONS } from './rank4_advanced.js';
import { EXPERT_LESSONS } from './rank5_expert.js';
import { ELITE_LESSONS } from './rank6_elite.js';

export const ALL_LESSONS = [
  ...NOVICE_LESSONS,
  ...APPRENTICE_LESSONS,
  ...PRACTITIONER_LESSONS,
  ...ADVANCED_LESSONS,
  ...EXPERT_LESSONS,
  ...ELITE_LESSONS
];

export function getLessonById(id) {
  return ALL_LESSONS.find(l => l.id === id) || null;
}

export function getLessonsByRank(rankNumber) {
  return ALL_LESSONS.filter(l => l.rank === rankNumber);
}

export function getLessonsByModule(moduleId) {
  return ALL_LESSONS.filter(l => l.moduleId === moduleId);
}
