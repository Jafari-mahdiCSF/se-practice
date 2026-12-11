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
      const results = Array.from({ length: testCase.repetitions }, () => run(input));

      assert.ok(results.length > 0);
      for (const result of results) {
        for (const [key, expected] of Object.entries(testCase.expected.each)) {
          assert.equal(result[key], expected, `${key} mismatch in repeated ${testCase.id}`);
        }
      }
      assert.equal(input.registered, testCase.expected.registeredAfterChecks);
      return;
    }

    const actual = run(testCase.input);
    for (const [key, expected] of Object.entries(testCase.expected)) {
      assert.equal(actual[key], expected, `${key} mismatch in ${testCase.id}`);
    }
  });
}

test("malformed null input is reported instead of throwing", () => {
  assert.equal(validateSeatRequest(null).result.status, "INVALID_INPUT");
});

test("T2 singular request uses the same clear seat wording", () => {
  assert.equal(
    run({ capacity: 1, registered: 0, requested: 1 }).message,
    "Accepted: 1 seat. Remaining after request: 0."
  );
});
