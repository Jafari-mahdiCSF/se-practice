# SIS #06 — Report

**Name:** Mahdi Jafari
**Group:** not provided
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
| Low-code platform and plan | Google Sheets, personal free account; a private spreadsheet using formulas. |
| Assistant (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Windows (version not displayed); integrated Chromium browser (version not displayed); VS Code; Node.js v24.18.0; Python 3.13.14. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

Volunteer organizers for small, fictional workshops use this checker before they confirm a group request. They need a consistent answer about whether a requested number of seats fits the event's stated capacity and current registration count. Manually subtracting counts is simple, but inconsistent or mistyped values can produce a misleading answer, especially when a request exactly fills the remaining seats.

The single feature evaluates one request using three inputs: event capacity, seats already registered, and seats requested. It validates each value, determines whether the request fits, and reports the resulting seat count or a clear rejection reason. The same rules are implemented in a JavaScript page and a Google Sheets formula sheet.

This is a decision aid only. It does not create, confirm, or reserve a booking, decrement registered seats, identify attendees, or persist requests. Repeating the same inputs must therefore return the same answer. The fictional event data is intentionally small and contains no real people or records. Inputs must use whole numbers; capacity is 1–40, the registered count is 0 through capacity, and a request is 1–4 seats. Inconsistent event data is treated as an operational failure rather than silently corrected.

In scope are validation, the fit calculation, readable success/rejection/error feedback, and repeatability for one event at a time. Out of scope are accounts, personal data, payments, databases, concurrency, actual booking, waitlists, external APIs, public sharing, and production deployment. The code version uses no third-party packages, and the spreadsheet remains private to its owner.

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

The working UI screenshot will be `evidence/code-demo.png`; it will show the final implementation's accepted request and remaining-seat feedback after the two confirmed issues are fixed.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked for one small, dependency-free code implementation of the user-approved seat-request contract, with validation, decision logic and output separated. | Keeps the code version aligned with §2 and makes its modules independently reviewable. |
| 2 | decision | I approved the 1–40 capacity, 0–capacity registered count, 1–4 request limits and the stateless “check, do not reserve” behavior. | These are the feature rules used for both implementations and all eight cases. |
| 3 | edit | Pending review and verification of the initial test failures. | I will record the two fixes after reproducing and retesting them. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | capacity=12, registered=5, requested=3 | ACCEPTED; remainingAfter=4 | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T2 | boundary | capacity=1, registered=0, requested=1 | ACCEPTED; remainingAfter=0 | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T3 | boundary | capacity=10, registered=6, requested=4 | ACCEPTED; remainingAfter=0 | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T4 | boundary | capacity=10, registered=7, requested=4 | REJECTED; only 3 seats remain | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T5 | invalid | capacity=10, registered=0, requested=0 | INVALID_INPUT; ask for 1–4 whole seats | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T6 | invalid | capacity=10, registered=0, requested=1.5 | INVALID_INPUT; ask for 1–4 whole seats | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T7 | repeated | Run T3 twice with identical inputs; do not reserve seats | Both ACCEPTED with remainingAfter=0; registered stays 6 | Pending implementation | NOT RUN | Not built yet | NOT RUN |
| T8 | error | capacity=10, registered=11, requested=1 | INVALID_EVENT_DATA; corrective guidance | Pending implementation | NOT RUN | Not built yet | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
