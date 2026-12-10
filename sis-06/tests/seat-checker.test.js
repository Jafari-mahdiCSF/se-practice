import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { evaluateSeatRequest } from "../code/src/logic.js";
import { validateSeatRequest } from "../code/src/validation.js";

const { cases } = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url), "utf8"));

function run(input) {
  const checked = validateSeatRequest(input);
  return checked.ok ? evaluateSeatRequest(checked.value) : checked.result;
}

for (const testCase of cases) {
  test(`${testCase.id} ${testCase.category} seat request`, () => {
    if (testCase.category === "repeated") {
      const input = { ...testCase.input };
      const first = run(input);
      const second = run(input);

      assert.deepEqual(first, second);
      assert.equal(first.status, testCase.expected.each.status);
      assert.equal(first.remainingAfter, testCase.expected.each.remainingAfter);
      assert.equal(input.registered, testCase.expected.registeredAfterChecks);
      return;
    }

    const actual = run(testCase.input);
    for (const [key, expected] of Object.entries(testCase.expected)) {
      assert.equal(actual[key], expected, `${key} mismatch in ${testCase.id}`);
    }
  });
}
