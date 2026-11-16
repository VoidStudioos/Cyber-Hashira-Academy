/* ==========================================================================
   CYBER HASHIRA ACADEMY — Node.js CLI Automated Test Runner
   ========================================================================== */

import { TestRunner } from './test-framework.js';
import { registerAllTests } from './unit.test.js';

async function main() {
  console.log('====================================================');
  console.log('   CYBER HASHIRA ACADEMY — AUTOMATED TEST RUNNER   ');
  console.log('====================================================\n');

  const runner = new TestRunner();
  registerAllTests(runner);

  const results = await runner.run();

  for (const suite of results.details) {
    console.log(`\n📁 Suite: ${suite.name}`);
    for (const test of suite.tests) {
      if (test.status === 'PASSED') {
        console.log(`   ✓ ${test.name}`);
      } else {
        console.log(`   ✕ ${test.name}`);
        console.log(`     Error: ${test.error}`);
      }
    }
  }

  console.log('\n----------------------------------------------------');
  console.log(`Results: ${results.passed} passed, ${results.failed} failed of ${results.total} total tests.`);
  console.log('----------------------------------------------------');

  if (results.failed > 0) {
    process.exit(1);
  } else {
    console.log('✨ ALL CRITICAL SPECIFICATION TESTS PASSED!\n');
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Test runner fatal error:', err);
  process.exit(1);
});
