/* ==========================================================================
   CYBER HASHIRA ACADEMY — Lightweight Automated Test Framework
   ========================================================================== */

export class TestRunner {
  constructor() {
    this.suites = [];
    this.results = { passed: 0, failed: 0, total: 0 };
  }

  describe(suiteName, fn) {
    this.suites.push({ name: suiteName, fn });
  }

  expect(actual) {
    return {
      toBe: (expected) => {
        if (actual !== expected) {
          throw new Error(`Expected "${expected}" but received "${actual}"`);
        }
      },
      toEqual: (expected) => {
        const actStr = JSON.stringify(actual);
        const expStr = JSON.stringify(expected);
        if (actStr !== expStr) {
          throw new Error(`Expected ${expStr} but received ${actStr}`);
        }
      },
      toBeGreaterThanOrEqual: (expected) => {
        if (actual < expected) {
          throw new Error(`Expected ${actual} to be >= ${expected}`);
        }
      },
      toBeLessThanOrEqual: (expected) => {
        if (actual > expected) {
          throw new Error(`Expected ${actual} to be <= ${expected}`);
        }
      },
      toBeTruthy: () => {
        if (!actual) {
          throw new Error(`Expected truthy value but received ${actual}`);
        }
      },
      toBeFalsy: () => {
        if (actual) {
          throw new Error(`Expected falsy value but received ${actual}`);
        }
      },
      toContain: (item) => {
        if (typeof actual === 'string' && !actual.includes(item)) {
          throw new Error(`Expected "${actual}" to contain "${item}"`);
        } else if (Array.isArray(actual) && !actual.includes(item)) {
          throw new Error(`Expected array to contain ${item}`);
        }
      }
    };
  }

  async run() {
    this.results = { passed: 0, failed: 0, total: 0, details: [] };

    for (const suite of this.suites) {
      const suiteResult = { name: suite.name, tests: [] };
      
      const it = async (testName, testFn) => {
        this.results.total++;
        try {
          await testFn();
          this.results.passed++;
          suiteResult.tests.push({ name: testName, status: 'PASSED' });
        } catch (err) {
          this.results.failed++;
          suiteResult.tests.push({ name: testName, status: 'FAILED', error: err.message });
        }
      };

      await suite.fn(it);
      this.results.details.push(suiteResult);
    }

    return this.results;
  }
}
