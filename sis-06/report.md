# SIS #06 — Report

**Name:** Mahdi Jafari
**Group:** CSCI-2208 (from the previous Week 10 checkpoint)
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Workshop Seat Request Checker — checks whether a fictional event can accommodate a requested number of seats. |
| The feature (one line) | Validate and evaluate a seat-capacity request without changing or reserving event seats. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML and CSS; Node.js built-in test runner. |
| Low-code platform and plan | Google Sheets, personal free account; a formula spreadsheet. I did not publish a link, but its access list was not verified. |
| Assistant (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Windows (version not displayed); integrated Chromium browser (version not displayed); VS Code; Node.js v24.18.0; Python 3.13.14. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

Volunteer organizers for small, fictional workshops use this checker before they confirm a group request. They need a consistent answer about whether a requested number of seats fits the event's stated capacity and current registration count. Manually subtracting counts is simple, but inconsistent or mistyped values can produce a misleading answer, especially when a request exactly fills the remaining seats.

The single feature evaluates one request using three inputs: event capacity, seats already registered, and seats requested. It validates each value, determines whether the request fits, and reports the resulting seat count or a clear rejection reason. The same rules are implemented in a JavaScript page and a Google Sheets formula sheet.

This is a decision aid only. It does not create, confirm, or reserve a booking, decrement registered seats, identify attendees, or persist requests. Repeating the same inputs must therefore return the same answer. The fictional event data is intentionally small and contains no real people or records. Inputs must use whole numbers; capacity is 1–40, the registered count is 0 through capacity, and a request is 1–4 seats. Inconsistent event data is treated as an operational failure rather than silently corrected.

In scope are validation, the fit calculation, readable success/rejection/error feedback, and repeatability for one event at a time. Out of scope are accounts, personal data, payments, databases, concurrency, actual booking, waitlists, external APIs, public sharing, and production deployment. The code version uses no third-party packages; spreadsheet access was not verified.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request that fits is accepted and reports remaining seats after the request. | normal | Run T1 and compare status and remaining count. |
| AC2 | A request larger than the available seats is rejected and reports the available count. | normal | Run T4; verify registered seats are not changed. |
| AC3 | Minimum capacity/request and an exact-capacity request are evaluated inclusively. | normal | Run T2 and T3. |
| AC4 | Zero, fractional, missing, or non-numeric request values are rejected with input guidance. | invalid input | Run T5 and T6; inspect message and status. |
| AC5 | Repeating the same check returns the same result and leaves registered seats unchanged. | normal | Run T7 twice and compare outputs and inputs. |
| AC6 | Registered seats greater than capacity produce an explicit event-data failure, not a misleading availability answer. | failure | Run T8; verify failure status and corrective message. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `capacity`: whole number 1–40; `registered`: whole number 0–capacity; `requested`: whole number 1–4. Empty/text values are invalid. |
| Outputs | Status `ACCEPTED`, `REJECTED`, `INVALID_INPUT`, or `INVALID_EVENT_DATA`; a user-facing message; remaining seats on valid event data. |
| Rules | Validate numeric whole-number inputs and ranges first. Compute `remaining = capacity - registered`. Accept iff `requested <= remaining`; otherwise reject. The check is stateless and does not change `registered`. |
| Error feedback | Invalid request: “Choose a whole number from 1 to 4 seats.” Invalid event data: “Registered seats exceed capacity; ask the organizer to correct the event data.” Non-numeric input: request numeric values. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | capacity=12, registered=5, requested=3 | ACCEPTED; 4 seats remain after the request. |
| 2 | capacity=1, registered=0, requested=1 | ACCEPTED; 0 seats remain after the request. |
| 3 | capacity=10, registered=11, requested=1 | INVALID_EVENT_DATA; show corrective guidance, do not report availability. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/src/validation.js: validateSeatRequest` | Checks required numeric values and their allowed ranges; reports invalid input or inconsistent event data. |
| Core logic | `code/src/logic.js: evaluateSeatRequest` | Compares the request with remaining seats and returns a deterministic result without mutating input. |
| User-facing output | `code/index.html`, `code/src/output.js`, `code/style.css` | Collects three values and displays feedback through a polite live region. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
From sis-06/: node --test tests/seat-checker.test.js
From sis-06/code/: python -m http.server 8000
Open http://localhost:8000/
```

### 3.3 Demonstration

`evidence/code-demo.png` shows the working page accepting an exact-fit request (capacity 10,
registered 6, requested 4), reporting zero seats remaining, and leaving the registered count at 6.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked for one small, dependency-free code implementation of the user-approved seat-request contract, with validation, decision logic and output separated. | Keeps the code version aligned with §2 and makes its modules independently reviewable. |
| 2 | decision | I approved the 1–40 capacity, 0–capacity registered count, 1–4 request limits and the stateless “check, do not reserve” behavior. | These are the feature rules used for both implementations and all eight cases. |
| 3 | edit | Changed the fit comparison to accept equality, added whole-number and null-input validation, made T7 use its repetition count, and aligned singular wording for a one-seat request in both versions. | The initial tests exposed equality and fractional-input defects. A later screenshot comparison also caught inconsistent “seat/seats” wording for T2; I fixed and retested both implementations. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | Free personal Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | none captured; attempted CSV export, but the browser did not transfer a file. See `lowcode/README.md`. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns C–E hold capacity, registered seats, and requested seats for each row, using fictional test data. |
| Rules | Column F validates numbers and ranges, detects registered > capacity, then accepts iff requested <= capacity - registered. |
| Outputs | Column F gives the status; column G evaluates the matching user-facing message and remaining count. |
| Sample data | Rows 2–10 contain T1–T8; T7 uses two independent rows with the same inputs. |
| Expressions | `F2` and `G2` formulas are filled down. `F2` checks numeric/integer inputs and limits, invalid event data, then the inclusive fit rule. `G2` formats status-specific feedback. See `evidence/lowcode-rules.png` and `evidence/lowcode-output-rule.png`. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The free spreadsheet is row-based, not a standalone booking form, and has no persistent booking state. | One row per check; the feature contract does not reserve seats. T7 uses two independent rows and leaves the input count unchanged. |
| Formula cells can be edited by document editors; the actual access list was not verified. | Did not publish a link or intentionally add editors; verify access settings before sharing. |

### 4.4 Incomplete, mocked or simulated

No behavior is mocked or simulated. The formula results are live spreadsheet calculations. The
low-code version does not persist reservations or expose a standalone user form; both are outside
this feature's contract.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | capacity=12, registered=5, requested=3 | ACCEPTED; remainingAfter=4 | ACCEPTED; “Accepted: 3 seats. Remaining after request: 4.” | PASS | ACCEPTED; “Accepted: 3 seats. Remaining after request: 4.” | PASS |
| T2 | boundary | capacity=1, registered=0, requested=1 | ACCEPTED; remainingAfter=0 | ACCEPTED; “Accepted: 1 seat. Remaining after request: 0.” | PASS | ACCEPTED; “Accepted: 1 seat. Remaining after request: 0.” | PASS |
| T3 | boundary | capacity=10, registered=6, requested=4 | ACCEPTED; remainingAfter=0 | ACCEPTED; “Accepted: 4 seats. Remaining after request: 0.” | PASS | ACCEPTED; “Accepted: 4 seats. Remaining after request: 0.” | PASS |
| T4 | boundary | capacity=10, registered=7, requested=4 | REJECTED; only 3 seats remain | REJECTED; “Rejected: only 3 seats remain.” | PASS | REJECTED; “Rejected: only 3 seats remain.” | PASS |
| T5 | invalid | capacity=10, registered=0, requested=0 | INVALID_INPUT; ask for 1–4 whole seats | INVALID_INPUT; numeric whole-number guidance for 1–4 seats. | PASS | INVALID_INPUT; same whole-number guidance. | PASS |
| T6 | invalid | capacity=10, registered=0, requested=1.5 | INVALID_INPUT; ask for 1–4 whole seats | INVALID_INPUT; numeric whole-number guidance for 1–4 seats. | PASS | INVALID_INPUT; same whole-number guidance. | PASS |
| T7 | repeated | Run T3 twice with identical inputs; do not reserve seats | Both ACCEPTED with remainingAfter=0; registered stays 6 | Both calls returned ACCEPTED, remainingAfter=0; registered input remained 6. | PASS | Two independent rows returned ACCEPTED, remainingAfter=0; registered input stayed 6. | PASS |

Both implementations passed all eight shared cases (8/8 each). The code suite also includes a
null-input regression test and the T2 singular-wording check; the final total is 10/10.
| T8 | error | capacity=10, registered=11, requested=1 | INVALID_EVENT_DATA; corrective guidance | INVALID_EVENT_DATA; “Registered seats exceed capacity; ask the organizer to correct the event data.” | PASS | INVALID_EVENT_DATA; same corrective guidance. | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

I used the read-only `code-review` agent and supplied the code implementation plus the
prewritten test file. The prompt prohibited edits and required evidence and uncertainty. The
agent returned text only; a subsequent worktree check showed no changes to `code/` caused by the
review. I independently checked every finding, and made any fixes in my own edits.

What you sent, exactly:

```text
Review the code-based implementation in sis-06/code and the prewritten cases in sis-06/tests/seat-checker.test.js without modifying files. Cover correctness, security, maintainability, testing, and failure handling. Report at least five candidate findings with file/symbol evidence, impact, verification path, and uncertainty. Do not edit files or claim tests you did not run. Return concise findings only.
```

The answer, pasted unedited:

```text
## Issue: Exact-fit requests are rejected
**File:** `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\code\src\logic.js:4`
**Severity:** High
**Problem:** `requested < remaining` rejects a request that exactly fills the remaining capacity, contrary to cases T2, T3, and T7.
**Evidence:** `node --test sis-06/tests/seat-checker.test.js` fails T2, T3, and T7 with `REJECTED` instead of `ACCEPTED`.
**Suggested fix:** Accept requests when `requested` is equal to `remaining`.
**Uncertainty:** None.

## Issue: Fractional seat counts pass validation
**File:** `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\code\src\validation.js:15-20`
**Severity:** High
**Problem:** Range checks do not require integers, so fractional capacity, registered seats, or requests are accepted and can produce fractional seat counts.
**Evidence:** T6 fails in the test run; direct checks also show `{capacity: 10, registered: 0, requested: 1.5}` is accepted and reports 8.5 remaining.
**Suggested fix:** Reject values that are not integers before returning `ok: true`.
**Uncertainty:** None; the case contract requires integers.

## Issue: Null input crashes the validator
**File:** `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\code\src\validation.js:9-10`
**Severity:** Medium
**Problem:** Accessing fields on `null` throws instead of returning an invalid-input result, leaving malformed calls unhandled.
**Evidence:** Calling `validateSeatRequest(null)` throws `TypeError`.
**Suggested fix:** Guard the raw argument before reading its fields.
**Uncertainty:** The current form caller always supplies an object, so this affects other or future callers.

## Issue: Tests do not exercise the browser submission and rendering path
**File:** `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\tests\seat-checker.test.js:4-11`
**Severity:** Medium
**Problem:** Tests invoke validation and decision logic directly but never exercise `app.js` or `renderResult`; broken form wiring or missing user-visible output could go undetected.
**Evidence:** The suite imports only `logic.js` and `validation.js`; no test submits the form or checks the rendered result.
**Suggested fix:** Add an integration test that submits the form and checks the result status and message.
**Uncertainty:** This is a coverage gap, not evidence that the current UI path is broken.

## Issue: Repetition metadata is ignored by the repeated-case test
**File:** `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\tests\seat-checker.test.js:16-24`
**Severity:** Medium
**Problem:** The test always performs two checks instead of using the case’s `repetitions` value, so changing that prewritten case will not change what gets tested.
**Evidence:** `cases.json` defines `repetitions`; the test never reads it.
**Suggested fix:** Drive the repeated calls from `testCase.repetitions`.
**Uncertainty:** The current value is two, so this does not change today’s test result.

Follow-up response (same review, pasted unedited):

**Security:** I inspected the input-to-output path in `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\code\src\app.js`, `validation.js`, and `output.js`. User input is converted to numbers before use, and results are assigned with `textContent`; I found no security issue. **Uncertainty:** This assessment covers the reviewed static implementation, not a deployed environment.

**Maintainability:** One test-maintenance concern remains: `C:\Users\mahdi\OneDrive\Desktop\se-practice-remote-check\sis-06\tests\seat-checker.test.js:16-24` always runs exactly two checks, despite `cases.json` providing a `repetitions` field. **Impact/uncertainty:** The current value is two, so this causes no current failure; a future change to that field would not affect the test.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Exact-fit requests are rejected by a strict less-than comparison. | correctness | Initial full Node test run; inspected `code/src/logic.js` and T2/T3/T7. | confirmed | Initial run had 4 passes and 4 failures; T2, T3 and T7 expected ACCEPTED but got REJECTED. |
| 2 | Fractional seat counts pass range-only validation. | correctness | Initial full Node run and inspected `code/src/validation.js`; T6 supplied 1.5. | confirmed | T6 failed before the fix; integer validation now rejects fractional values. |
| 3 | `null` input throws instead of returning invalid input. | failure handling | Independently called `validateSeatRequest(null)` before the guard was added. | confirmed | Reproduced a `TypeError` in `code/src/validation.js`; `tests/seat-checker.test.js` now verifies `INVALID_INPUT`. |
| 4 | The automated suite does not cover browser form wiring/rendering. | testing | Inspected imports in `tests/seat-checker.test.js`; manually checked the browser UI. | confirmed | T3 exercises only logic and validation; the screenshot/manual browser check is not an automated integration test. |
| 5 | The repeated test ignored its `repetitions` metadata. | maintainability | Compared `tests/seat-checker.test.js` with `tests/cases.json`. | confirmed | `tests/seat-checker.test.js` originally hard-coded two calls. It now uses `testCase.repetitions`; T7 still runs twice. |
| 6 | T2 wording differed between the code UI and the spreadsheet (`seat` versus `seats`). | correctness | Compared actual code and spreadsheet T2 output. | confirmed | Independent parity check after AI review: T2 now matches in `code/src/logic.js` and `tests/seat-checker.test.js`; formula output is shown in `evidence/lowcode-demo.png`. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

Changed the fit comparison from strict less-than to less-than-or-equal so a request that exactly
uses the remaining seats is accepted, as required by T2, T3 and T7.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/src/logic.js b/sis-06/code/src/logic.js
index 674fc43..81b5ed1 100644
--- a/sis-06/code/src/logic.js
+++ b/sis-06/code/src/logic.js
@@ -1,7 +1,7 @@
 export function evaluateSeatRequest({ capacity, registered, requested }) {
   const remaining = capacity - registered;

-  if (requested < remaining) {
+  if (requested <= remaining) {
     const remainingAfter = remaining - requested;
     return {
       status: "ACCEPTED",
```

The re-test (the real output, or the T-cases run again and their results):

```text
✔ T2 boundary seat request (1.1716ms)
✔ T3 boundary seat request (0.1331ms)
✔ T7 repeated seat request (0.2373ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 90.6593
```

### 6.4 The second fix

**Finding:** #2 (and the related #3 and #5)

**What I changed, and why:**

Reject malformed or non-integer values before calculation; make repeated tests data-driven and
guard `null` input so invalid data produces a clear result instead of a crash.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/src/validation.js b/sis-06/code/src/validation.js
index a30d8c2..43301ee 100644
--- a/sis-06/code/src/validation.js
+++ b/sis-06/code/src/validation.js
@@ -7,13 +7,17 @@ const invalidInput = () => ({
 });

 export function validateSeatRequest(raw) {
+  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
+    return invalidInput();
+  }
+
   const values = [raw.capacity, raw.registered, raw.requested];
   if (values.some((value) => value === undefined || String(value).trim() === "")) {
     return invalidInput();
   }

   const [capacity, registered, requested] = values.map(Number);
-  if (values.some((value, index) => !Number.isFinite([capacity, registered, requested][index]))) {
+  if (![capacity, registered, requested].every(Number.isSafeInteger)) {
     return invalidInput();
   }
```

The related test diff uses `testCase.repetitions` to make the repeated test data-driven and adds
the null-input regression case (see commit `f961954`).
```diff
-const first = run(input);
-const second = run(input);
+const results = Array.from({ length: testCase.repetitions }, () => run(input));
```

The re-test (the real output, or the T-cases run again and their results):

```text
✔ T6 invalid seat request (1.1754ms)
✔ malformed null input is reported instead of throwing (0.16ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 90.6617
✔ T1 normal seat request (1.091ms)
✔ T2 boundary seat request (0.1325ms)
✔ T3 boundary seat request (0.0952ms)
✔ T4 boundary seat request (0.1493ms)
✔ T5 invalid seat request (0.128ms)
✔ T6 invalid seat request (0.1058ms)
✔ T7 repeated seat request (0.1983ms)
✔ T8 error seat request (0.0952ms)
✔ malformed null input is reported instead of throwing (0.1436ms)
✔ T2 singular request uses the same clear seat wording (0.2231ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 95.5571
```

#### Post-review cross-version parity correction

The spreadsheet screenshot exposed the T2 singular/plural mismatch (#6), which was not an AI
finding. I changed the code message and the `G2:G10` spreadsheet formula to use “seat” for one
and “seats” otherwise. The new code regression test passes in the 10/10 final suite; the
spreadsheet screenshot shows matching T2 wording.

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Correct evaluation of fictional capacity/registration data and clear output. The app holds no accounts, real attendee data, payments, or secrets. |
| Trust boundaries | User-entered form values cross into browser JavaScript; spreadsheet values and formulas are editable by document editors. The local app is served from the developer's machine. |
| Attack surfaces | Three form fields, DOM feedback, spreadsheet input/formula cells, and spreadsheet sharing permissions. |
| Likely misuse | Fractional, missing, out-of-range, or huge inputs; malformed event data; attempted HTML injection; accidental formula edits or public sharing. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Inspected `code/src/validation.js` and `code/src/output.js`; whole-number/range guards and `textContent`. | ok | Manual source review; `Number.isSafeInteger`, `textContent`; Node suite 10/10. |
| Injection or XSS | Submitted an HTML injection string through the local app, plus a 10,000-digit string and negative capacity. | ok | Each probe returned invalid-input feedback; no dialog/script execution. The only tested target was this local app. |
| Permissions | Checked the static app's capabilities and the review agent mode. | ok | No service APIs, credentials, deployments or privileged operations; code-review agent is read-only. |
| Public sharing | Attempted to inspect the sharing dialog, but it did not open; I did not publish a link or intentionally add editors. | n/a | The spreadsheet access list is unverified; see `lowcode/README.md`. Screenshots contain fictional test data only. |
| Secrets | Inspected app files and the SIS checker secret scan. | ok | No credentials or real personal/payment data in `sis-06/`; no `.env` or third-party dependency files in `code/`. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static application security testing examines source without running the app. | Manually reviewed the small JavaScript/HTML source, especially validation, form handling and DOM output. No automated SAST tool was run. | No unsafe HTML sink or dynamic evaluation found; output uses `textContent`. This is a manual review, not a scanner result. |
| DAST | Dynamic application security testing probes a running app from its exposed interfaces. | Tested only the local page with an HTML injection string, a 10,000-digit string and negative capacity. | All returned invalid-input feedback; no script dialog executed. Limited manual probes, not a full scanner. |
| SCA | Software composition analysis inventories dependencies and checks third-party components. | Inspected `code/`; it has no package manifest or third-party runtime dependency, only browser modules and Node built-ins in tests. No automated SCA tool was run. | No third-party packages to scan; this does not assess the browser, Python runtime or Google Sheets service. |

### 7.4 Agent tool permissions and prompt-injection exposure

The main Copilot assistant could read and edit workspace files, run local commands and tests, and
interact with the spreadsheet through the browser; it was not given deployment or
production access. The separate code-review agent was read-only and could inspect the source and
test suite. Form text is handled locally and is not sent to a model. No user-controlled app input
is used as an AI instruction. Repository text was treated as data to inspect, not as permission
to change the review scope or run external actions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not tracked | Not tracked |
| Implementation | Not tracked | Not tracked |
| Debugging | Not tracked | Not tracked |
| Testing | Not tracked | Not tracked |
| Total elapsed (measured) | 70 | 45 |

I measured 70 total minutes for the code-based version and 45 total minutes for the low-code
version. I did not record the setup, implementation, debugging and testing breakdown, so those
phase values remain untracked rather than being inferred from commit timestamps.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 shared cases pass; 10/10 total Node tests pass. | 8/8 shared cases pass using live formulas. | §5 results; Node output 10 pass, 0 fail; spreadsheet screenshot shows T1–T8 and two T7 rows. |
| Customization | Direct edits to separate JavaScript modules; arbitrary behavior can be tested. | Cell formulas are easy to adjust but constrained to a row-based sheet. | `code/src/validation.js`, `logic.js`, `output.js`; `lowcode/README.md`. |
| Maintainability | Named modules, tests-first cases and Git history support review and regression checks. | Formulas and sample data are in a Google Sheet with unverified sharing; no exported copy was captured. | Test file and commits; low-code screenshots/README; export limitation disclosed. |
| Security controls | Input is validated and output uses `textContent`; no external API or credentials. | Sharing state is unverified; formula cells may be changed by an editor. | §7 inspection and manual probes; see disclosed spreadsheet access limitation. |
| Portability / versioning | Plain HTML/JS files, no third-party dependencies, and versioned by Git. | Tied to Google Sheets; formula setup is documented but no export file is present. | Code files/README and `lowcode/README.md`. |
| Cost | Free local runtime and built-in Node test runner. | Free personal Google account/Sheets usage; no paid plan. | `code/README.md`; platform plan recorded in §4.1. |

### 8.3 My selection

**Selected:** low-code

I selected Google Sheets for the seat-request checker because it provides a simple way to store
and manage seat information using rows, columns, and built-in formulas. It makes it easy to
calculate the number of accepted seats and the remaining seats after each request. Compared with
the JavaScript implementation, Google Sheets requires less setup and allows changes to be made
directly to the data. It is also useful for quickly checking results and identifying incorrect
values. However, JavaScript offers more flexibility for custom validation, error handling, and
user interactions. Google Sheets was suitable for this feature because its built-in spreadsheet
functions can handle the basic calculations without requiring a complete application interface.
The sheet evaluates each fictional case independently; it does not reserve seats or mutate
booking data.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | The initial code version rejected exact-fit requests and accepted fractional values; `null` also threw. A later comparison found T2's singular wording differed between the code and sheet. |
| Fixes | Inclusive `<=` fit check; integer/null guards; T7 now uses its repetitions field; both versions now use “seat” for one and “seats” otherwise. |
| Remaining limitations | No automated browser integration test; no automated SAST/SCA tool; no low-code export file was captured; app and formula sheet are not deployed or independently reviewed by a classmate. |
| Residual security risks | Formula cells may be changed by an editor; spreadsheet sharing state is unverified; manual DAST covered only three inputs; no production security posture or external dependencies were assessed. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Ready is not allowed while a code-based case in section 5 is FAIL. -->

I decided that the application is ready with conditions because the implemented functionality has been tested, and most of the expected results were achieved. However, some limitations and potential security risks still need attention. The testing results helped identify areas that require further improvement, particularly input validation, error handling, and reliability. Before considering the application fully ready for production, additional testing and security checks should be completed. My decision is based on the actual test results rather than assumptions about the implementation.

---

## 10. Reflection

During this assignment, AI was useful for understanding the requirements, generating implementation ideas, identifying possible bugs, and reviewing the code for security and maintainability. It also helped me understand the differences between traditional coding and low-code development. However, not every AI suggestion was suitable. Some suggestions needed adjustments because they did not fully match the original feature requirements or the limitations of the low-code platform. I did not accept every generated solution automatically. I independently checked the application by running it, testing different inputs, checking validation errors, and comparing the results of both implementations using the same test cases. I also reviewed the suggested code changes before accepting them to make sure they did not introduce new problems. This assignment helped me understand that AI can significantly speed up software development, but it cannot replace independent testing and human judgment. In future projects, I will focus more on verifying AI-generated code, documenting decisions, and identifying security issues earlier in development.

**Next improvement:**

Suggested next improvement (AI-assisted): add an automated browser integration test for form submission and user-visible feedback, then repeat security checks with suitable automated tools.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, 2026-12-10 |
| Exact model | not displayed |
| Prompt (summary) | Asked for a small JavaScript app implementing the approved seat-request contract, with validation, pure decision logic and UI output separated. |
| Output I used | The initial modular implementation and Node tests; I also used the assistant to create the matching spreadsheet formula layout. |
| Problems I found in it | Initial tests exposed exact-fit rejection and fractional input acceptance; a direct null-input check also threw. Later screenshot comparison found a singular/plural mismatch between versions. |
| Changes I made | Fixed inclusive fit logic, integer/null validation, repetition-driven testing, and matching one-seat wording in code and Sheets. |
| Verification sources | Commits `791bc90` and `f961954`; focused test runs 3/3 and 2/2; final Node run 10/10; actual browser and spreadsheet screenshots. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, read-only `code-review` agent, 2026-12-10 |
| Exact model | not displayed |
| Prompt (summary) | Exact prompt is recorded in §6.1; it requested correctness, security, maintainability, testing and failure-handling findings without edits. |
| Output I used | Five candidate findings with file/test evidence; follow-up explicitly reported no static security issue and repeated the test-maintenance concern. |
| Problems I found in it | The first response did not explicitly assess security/maintainability; I requested a read-only follow-up. All findings were independently checked. |
| Changes I made | Corrected the confirmed logic/validation defects and test metadata handling; added null and singular-wording regression checks. |
| Verification sources | Pre-fix 4-pass/4-fail run; `git show` diffs; focused retests; final `node --test` 10/10; source inspection and screenshots. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L13 | Total elapsed times were measured, but per-phase minutes were not tracked; I will not infer phase values from commit timestamps. |

`python tests/validate_submission.py` also reports D3 because `student_id` is intentionally blank
in this public repository; I will not publish that personal identifier here.
