/* node oraclecheck.mjs batch-885.mjs [batch-895.mjs ...]
 * Runs the normal compiler/mutant checks and compares every generated answer
 * against the independently authored oracleOutputs carried by each batch.
 * This never emits or rewrites the application bank.
 */
import assert from "node:assert/strict";
import { generate } from "./generate.mjs";

const files = process.argv.slice(2);
if (!files.length) {
  console.error("usage: node oraclecheck.mjs <batch.mjs> [...]");
  process.exit(1);
}
let count = 0, cases = 0;
for (const file of files) {
  const problems = (await import("./" + file)).default;
  for (const p of problems) {
    assert.ok(Array.isArray(p.oracleOutputs), p.judge + ": independent oracle outputs required");
    assert.equal(p.oracleOutputs.length, p.testInputs.length, p.judge + ": oracle/test count mismatch");
    assert.ok(p.sampleInputs.length >= 2, p.judge + ": at least two samples required");
  }
  for (const p of generate(problems)) {
    p.tests.forEach((test, i) => {
      assert.equal(test.expected_output, p.oracleOutputs[i], `${p.judge}: oracle disagrees on test ${i + 1}\n${test.stdin}`);
      cases++;
    });
    count++;
  }
}
console.log(`Independent oracles agree: ${count} problems, ${cases} hidden tests.`);
