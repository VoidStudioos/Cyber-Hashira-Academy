/* ==========================================================================
   CYBER HASHIRA ACADEMY — CVSS v3.1 Base Score Calculator
   Industry-standard scoring implementation for vulnerability severity
   ========================================================================== */

export class CVSSCalculator {
  static METRICS = {
    AV: { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }, // Attack Vector
    AC: { L: 0.77, H: 0.44 },                   // Attack Complexity
    PR: {                                       // Privileges Required (Scope Unchanged / Changed)
      U: { N: 0.85, L: 0.62, H: 0.27 },
      C: { N: 0.85, L: 0.68, H: 0.5 }
    },
    UI: { N: 0.85, R: 0.62 },                   // User Interaction
    S: { U: 'Unchanged', C: 'Changed' },        // Scope
    C: { H: 0.56, L: 0.22, N: 0 },              // Confidentiality
    I: { H: 0.56, L: 0.22, N: 0 },              // Integrity
    A: { H: 0.56, L: 0.22, N: 0 }               // Availability
  };

  /**
   * Calculate CVSS v3.1 base score from metric vector components
   */
  static calculate(vector = { AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'H', I: 'H', A: 'H' }) {
    const isScopeChanged = vector.S === 'C';
    
    // Impact Sub-score (ISS)
    const iss = 1 - ((1 - this.METRICS.C[vector.C]) * (1 - this.METRICS.I[vector.I]) * (1 - this.METRICS.A[vector.A]));
    
    let impact = 0;
    if (isScopeChanged) {
      impact = 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
    } else {
      impact = 6.42 * iss;
    }

    // Exploitability
    const prVal = isScopeChanged ? this.METRICS.PR.C[vector.PR] : this.METRICS.PR.U[vector.PR];
    const exploitability = 8.22 * this.METRICS.AV[vector.AV] * this.METRICS.AC[vector.AC] * prVal * this.METRICS.UI[vector.UI];

    let baseScore = 0;
    if (impact <= 0) {
      baseScore = 0;
    } else if (isScopeChanged) {
      baseScore = Math.min(10, Math.ceil((impact + exploitability) * 1.08 * 10) / 10);
    } else {
      baseScore = Math.min(10, Math.ceil((impact + exploitability) * 10) / 10);
    }

    baseScore = parseFloat(baseScore.toFixed(1));

    let severity = 'None';
    if (baseScore >= 9.0) severity = 'Critical';
    else if (baseScore >= 7.0) severity = 'High';
    else if (baseScore >= 4.0) severity = 'Medium';
    else if (baseScore >= 0.1) severity = 'Low';

    const vectorString = `CVSS:3.1/AV:${vector.AV}/AC:${vector.AC}/PR:${vector.PR}/UI:${vector.UI}/S:${vector.S}/C:${vector.C}/I:${vector.I}/A:${vector.A}`;

    return {
      score: baseScore,
      severity,
      vectorString
    };
  }
}
