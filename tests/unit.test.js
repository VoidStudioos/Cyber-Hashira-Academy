/* ==========================================================================
   CYBER HASHIRA ACADEMY — Comprehensive Unit & Integration Tests
   Verifies Sandboxes, CVSS Calculator, Promotion Gates & Grading Logic
   ========================================================================== */

import { TestRunner } from './test-framework.js';
import { CVSSCalculator } from '../js/utils/cvss.js';
import { InteractiveSandboxes } from '../content/laboratories/interactiveSandboxes.js';
import { ALL_LESSONS, getLessonById } from '../content/lessons/index.js';
import { ASSIGNMENTS_DATA } from '../content/assignments/assignmentsData.js';
import { LABS_DATA } from '../content/laboratories/labsData.js';
import { EXAMS_DATA } from '../content/examinations/examsData.js';
import { RANKS_DATA } from '../content/curriculum/ranks.js';

export function registerAllTests(runner) {
  // Suite 1: Curriculum & 6 Academic Ranks Integrity
  runner.describe('Curriculum & Academic Ranks Integrity', (it) => {
    it('should have exactly 6 defined Academic Ranks', () => {
      runner.expect(RANKS_DATA.length).toBe(6);
      runner.expect(RANKS_DATA[0].name).toBe('NOVICE');
      runner.expect(RANKS_DATA[5].name).toBe('ELITE');
    });

    it('should enforce 80% minimum exam score and 70% assignment passing criteria across all ranks', () => {
      for (const rank of RANKS_DATA) {
        runner.expect(rank.graduationRequirements.examMinScore).toBeGreaterThanOrEqual(80);
        runner.expect(rank.graduationRequirements.assignmentMinScore).toBeGreaterThanOrEqual(70);
      }
    });

    it('should ensure all lessons adhere to the 15-part specification', () => {
      runner.expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(10);
      for (const lesson of ALL_LESSONS) {
        runner.expect(typeof lesson.id).toBe('string');
        runner.expect(typeof lesson.titleFa).toBe('string');
        runner.expect(Array.isArray(lesson.objectivesFa)).toBe(true);
        runner.expect(typeof lesson.contentFa).toBe('string');
        runner.expect(Array.isArray(lesson.knowledgeCheck)).toBe(true);
        runner.expect(lesson.knowledgeCheck.length).toBeGreaterThanOrEqual(1);
      }
    });
  });

  // Suite 2: CVSS v3.1 Calculator
  runner.describe('CVSS v3.1 Calculator Engine', (it) => {
    it('should calculate 9.8 Critical for standard unauthenticated RCE vector', () => {
      // AV:N / AC:L / PR:N / UI:N / S:U / C:H / I:H / A:H
      const vector = { AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'H', I: 'H', A: 'H' };
      const res = CVSSCalculator.calculate(vector);
      runner.expect(res.score).toBe(9.8);
      runner.expect(res.severity).toBe('Critical');
      runner.expect(res.vectorString).toBe('CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H');
    });

    it('should calculate High severity for BOLA/IDOR vector', () => {
      // AV:N / AC:L / PR:L / UI:N / S:U / C:H / I:H / A:N
      const vector = { AV: 'N', AC: 'L', PR: 'L', UI: 'N', S: 'U', C: 'H', I: 'H', A: 'N' };
      const res = CVSSCalculator.calculate(vector);
      runner.expect(res.score).toBe(8.1);
      runner.expect(res.severity).toBe('High');
    });

    it('should calculate 0.0 for zero impact vector', () => {
      const vector = { AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'N', I: 'N', A: 'N' };
      const res = CVSSCalculator.calculate(vector);
      runner.expect(res.score).toBe(0.0);
      runner.expect(res.severity).toBe('None');
    });
  });

  // Suite 3: Interactive Laboratory Sandboxes
  runner.describe('Interactive Laboratory Sandboxes', (it) => {
    it('SQLi Sandbox: should detect syntax error upon receiving single quote', () => {
      const res = InteractiveSandboxes.runSQLi("'");
      runner.expect(res.status).toBe(500);
      runner.expect(res.error).toContain('SQL syntax');
    });

    it('SQLi Sandbox: should extract flag via UNION SELECT from flag_store', () => {
      const payload = "tech' UNION SELECT 1, secret_value, 3 FROM flag_store-- -";
      const res = InteractiveSandboxes.runSQLi(payload);
      runner.expect(res.status).toBe(200);
      runner.expect(res.flagExtracted).toBe('CH-FLAG{SQLI_UN10N_M4ST3RY_772}');
    });

    it('XSS Sandbox: should detect attribute breakout payload and release flag', () => {
      const payload = '" onfocus="alert(1)" autofocus="';
      const res = InteractiveSandboxes.runXSS(payload);
      runner.expect(res.success).toBe(true);
      runner.expect(res.flag).toBe('CH-FLAG{XSS_D0M_C0NT3XT_391}');
    });

    it('IDOR Sandbox: should restrict document 101 to User A and expose doc 999 to extract flag', () => {
      const doc101 = InteractiveSandboxes.runIDOR('101');
      runner.expect(doc101.status).toBe(200);
      runner.expect(doc101.documentId).toBe(101);

      const doc999 = InteractiveSandboxes.runIDOR('999');
      runner.expect(doc999.status).toBe(200);
      runner.expect(doc999.secretFlag).toBe('CH-FLAG{ID0R_B0LA_0WN3RSH1P_512}');
    });

    it('Command Injection Sandbox: should execute semicolon chained cat and extract flag', () => {
      const payload = '127.0.0.1; cat /etc/hashira_secret';
      const res = InteractiveSandboxes.runCmdi(payload);
      runner.expect(res.flag).toBe('CH-FLAG{CMD_1NJ3CT10N_RCE_881}');
    });

    it('JWT Sandbox: should accept alg: none and role: admin to bypass signature', () => {
      // Header: {"alg":"none","typ":"JWT"} -> eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0
      // Payload: {"role":"admin","user":"hacker"} -> eyJyb2xlIjoiYWRtaW4iLCJ1c2VyIjoiaGFja2VyIn0
      const token = 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJyb2xlIjoiYWRtaW4iLCJ1c2VyIjoiaGFja2VyIn0.';
      const res = InteractiveSandboxes.runJWTTamper(token);
      runner.expect(res.valid).toBe(true);
      runner.expect(res.flag).toBe('CH-FLAG{JWT_ALG_C0NFUS10N_994}');
    });

    it('SSRF Sandbox: should bypass localhost filter using AWS IMDS link-local address', () => {
      const naiveCheck = InteractiveSandboxes.runSSRF('http://127.0.0.1');
      runner.expect(naiveCheck.status).toBe(403);

      const metadataBypass = InteractiveSandboxes.runSSRF('http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role');
      runner.expect(metadataBypass.status).toBe(200);
      runner.expect(metadataBypass.flag).toBe('CH-FLAG{SSRF_CL0UD_M3TADATA_631}');
    });
  });

  // Suite 4: Examination Engine & Question Validation
  runner.describe('Examination Questions & Integrity', (it) => {
    it('should verify all exam questions have a valid correctIndex within range', () => {
      for (const exam of EXAMS_DATA) {
        runner.expect(exam.passingScore).toBe(80);
        runner.expect(exam.questions.length).toBeGreaterThanOrEqual(5);

        for (const q of exam.questions) {
          runner.expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          runner.expect(q.correctIndex).toBeLessThanOrEqual(q.options.length - 1);
          runner.expect(typeof q.explanationFa).toBe('string');
        }
      }
    });
  });
}
