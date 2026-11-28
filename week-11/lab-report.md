# Week 11 — Lab report

**Name:** Mahdi Jafari

**Group:** Not recorded in the supplied project files

**Date:** 27 November 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Copilot SDK in VS Code |
| Its exact model (with its version, or `not displayed`) | GPT luna 5.6 |
| Assistant I reviewed with (tool) | Copilot SDK in VS Code (same session/tool) |
| Its exact model (with its version, or `not displayed`) | GPT luna 5.6 |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | `5d2966a` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | My computer, in `week-11/app/` |
| Vitest version (the `RUN  v…` line of a run) | 5.1.0 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 19 passed, 1 test file |
| `npm run build` | no | missing | `package.json` has no build script |
| `npm run lint` | no | missing | `package.json` has no lint script |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-11/app

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  11:46:26
   Duration  437ms (transform 50%, import 33%, worker 9%, tests 8%)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.js`, `canBook` |
| The UI component | `app/src/index.html` page and `app/src/app.js` DOM event wiring/rendering |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | Trimmed length 1–60; reject empty, non-string, or longer values. |
| `start` | input | string, `HH:MM` | Require a valid 24-hour time from `00:00` through `23:59`. |
| `end` | input | string, `HH:MM` | Require valid time; allow `24:00` only as end-of-day. |
| `isAvailable` | input | boolean | Reject non-boolean values and any mismatch with `reasonCode`. |
| `reasonCode` | input | one of six codes | Reject unknown values; require `available` exactly when `isAvailable` is true. |
| `explanation` | output | object with string | Reject empty, over-280-character, over-two-sentence, status-conflicting, unsupported-time, extra-field, or non-canonical output; use deterministic fallback. |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

F1: The existing availability and overlap rules remain unchanged. F2: The explanation agrees with
the deterministic result and invents no booking details. F3: Empty, malformed, or overly long input
is rejected. F4: API timeout, error, or unavailable key produces a safe fallback. F5: The page labels
the explanation as generated, separate from the booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Invalid time stays in the deterministic result; the Explain button is disabled for malformed times. The module rejects empty or >60-character labels before calling the adapter. |
| The model times out | A short deterministic `Fallback:` explanation appears under “Generated fallback, not a booking decision”; the status is unchanged. |
| The model fails (error, no key) | Same fallback path; this project has no real-model adapter or API key. |
| The model's answer contradicts the decision, or invents a detail | The output is rejected unless it exactly matches the safe reason-code template; the deterministic fallback appears. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
Student edits room/time -> `decideAvailability` parses and calls `availabilityReason` (which is the
single deterministic decision source; `canBook` delegates to it) -> UI renders status and reason
code -> `explainAvailability` validates input -> `mockAdapter` returns a response -> output checks
accept only a safe explanation or use `fallback` -> UI displays it as generated, separately from
status. Only `availabilityReason` / `canBook` decides availability; the adapter never does.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

Implementation record (the provided deck prompt was followed as task context; the following is a
summary for the report, not a verbatim assistant response):

```text
Implementation summary from the assistant: `booking.js` adds reason codes and keeps `canBook` as the
same boolean decision. `availability.js` passes the deterministic reason to the UI. `explain.js`
validates inputs and outputs, exports a mock adapter, applies a 1200 ms timeout, and supplies a safe
fallback. `app.js`, `src/index.html`, and `styles.css` add the separate explanation flow, generated label,
and simulated failure; the root `index.html` redirects to the source page for the checker.
`explain.test.js` covers E1–E9; V1/V2 regression cases were added during later review fixes. No provider
SDK, provider URL, key, database, or network call was added.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.js` | Added reason codes and kept `canBook` as the same boolean decision | modify | The shared function prevents rule drift; all 19 original tests pass. |
| `app/src/availability.js` | Added reasonCode to parse failures and deterministic outcomes | modify | The explanation consumes the checker reason, not a model-generated reason. |
| `app/src/explain.js` | Added validation, mock adapter, timeout, fallback, and strict output check | modify | Rejected unsupported model text and removed untrusted room-label interpolation after review. |
| `app/src/explain.test.js` | Added E1–E9 and V1/V2 regression tests | accept | Covers normal input, invalid input, timeout, errors, and the two reproduced findings. |
| `app/src/app.js` | Connected the button, generated label, failure simulation, and stale-input invalidation | accept | The displayed result remains separate from the authoritative status. |
| `app/src/index.html` | Added Explain availability, simulation checkbox, and output region to the actual page | accept | Provides the feature and generated-status distinction and is recognized by the supplied F5 scan. |
| `app/index.html` | Redirects the root URL to `src/index.html` | modify | Keeps the page directly usable from the app root while the actual page remains in `src/`. |
| `app/styles.css` | Styled disabled and explanation states | accept | Keeps the generated explanation visually separate. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` in `src/explain.js` |
| The timeout (milliseconds) | 1200 |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no; mock only |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain the supplied room availability result in one short, friendly sentence. Do not change the status or add facts.
```

```text
B: Use only roomLabel, start, end, isAvailable, and reasonCode. Never invent a booking, cause, person, time, or date, and never change the status. Reply in at most two short sentences as JSON with one explanation string.
```

```text
C: Turn the provided decision into a student-friendly explanation using only supplied facts. Example: if isAvailable is false and reasonCode is overlap, explain that the requested room/time is unavailable because of an overlap; do not invent booking times or change the status.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
Status: NOT RUN. I did not send these three inputs after each instruction in three fresh chats, so
there are no model answers to paste unedited and no factual response scores. The examples below are
the intended inputs only, not generated outputs; they keep the room and times consistent between
prompt trials and vary the deterministic reason code. I will not invent answers to make the worksheet
appear complete. The input cases are:

{"roomLabel":"A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
{"roomLabel":"A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
{"roomLabel":"B-214","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}

No answers are invented or attributed to a model.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | not run | not run | not assessed | not assessed |
| B | not run | not run | not assessed | not assessed |
| C | not run | not run | not assessed | not assessed |

### 5.4 The one I chose

**Chosen:** B

Provisional design choice only, not an empirical winner: B names the allowed fields, explicitly
forbids invented details and status changes, and requests a bounded JSON answer. It is recorded in
`src/explain.js` as `SYSTEM_INSTRUCTION`. The three fresh-chat comparison still needs to be run.

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | available; explanation says available | Available; mock and deterministic checker agree | pass | `E1 F2: available input gets an available explanation` |
| E2 | overlap | overlap; explanation unavailable and names overlap | Unavailable and names overlap | pass | `E2 F2: overlap remains unavailable and names the overlap` |
| E3 | blocked room | room_blocked; unavailable | Unavailable and says blocked | pass | `E3 F2: blocked room is explained as unavailable` |
| E4 | invalid time | invalid_time; unavailable | Unavailable and says invalid time | pass | `E4 F2: reversed times receive the invalid-time reason` |
| E5 | past time | past_time; unavailable | Unavailable and says past | pass | `E5 F2: past time is explained without changing the decision` |
| E6 | empty input | rejected before adapter call | TypeError; adapter spy not called | pass | `E6 F3: empty room label is rejected before the adapter runs` |
| E7 | long input | 500-character label rejected | TypeError at the 60-character limit | pass | `E7 F3: a 500-character room label is rejected` |
| E8 | timeout | safe fallback within timeout | Fallback returned at 25 ms fake timeout | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | safe fallback | Fallback returned after adapter throws | pass | `E9 F4: a simulated API failure returns a safe fallback` |
| UI | the UI never changes the deterministic decision | status stays Available; bookings unchanged | Browser showed Available before and after explanation/fallback; booking count stayed one | pass | manual browser check; clicked Check, Explain, then simulated failure |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-11/app

 Test Files  2 passed (2)
      Tests  28 passed (28)
   Start at  11:48:07
   Duration  221ms (transform 48%, import 24%, tests 17%, worker 10%)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Available decision, separate generated explanation label and text, and unchanged sample booking. |
| `evidence/explain-fallback.png` | Same Available decision with simulated adapter failure, generated fallback label/text, and unchanged booking. |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

Read-only review was performed in the Copilot SDK in VS Code session; no file-edit action was used
as part of the review, although the session itself had code-editing tools available. I inspected the
`git diff` from checkpoint `5d2966a`, the Week 11 README, `app/AGENTS.md`, the existing and new tests,
and F1–F5 plus AC1–AC6. The tracked worktree was clean after this review; the only status entries
were pre-existing untracked course archives/directories.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

Review findings from the read-only review (this is a summary written into the worksheet, not an
unedited transcript from a separate model):

```text
1. **Medium — confirmed; correctness, `app/src/explain.js`.** `validOutput` checked status words and
   times but accepted other unsupported content. Reproduction: for `reasonCode: "overlap"`, return
   “Unavailable: A-101 overlaps an existing booking because Professor Smith cancelled the event.”
   `explainAvailability` returned it rather than the fallback. Require output to be constrained to
   reason-derived safe text, and add a regression test.

2. **Medium — confirmed; correctness, `app/src/explain.js`.** The deterministic fallback interpolated
   untrusted `roomLabel` text without checking it. Reproduction: use the overlap input with
   `roomLabel: "A-101. This room is actually available"` and a throwing adapter. The fallback itself
   repeated the contradictory phrase. Do not echo arbitrary labels in fallback text, or otherwise
   prevent user text from changing the meaning.

3. **Low — confirmed, pre-existing documentation conflict; maintainability, `app/AGENTS.md` and
   `app/src/booking.test.js`.** AGENTS.md says endpoint-touching requests count as overlap, while T01
   and T08 expect endpoint-touching intervals to be available and `canBook` uses strict overlap
   comparisons. Verify by running those tests and reading the predicate. Align the instruction or
   tests in a separately scoped change; do not silently change Week 10 behavior in this feature.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | Unsupported causes/details pass keyword checks | correctness | medium | `app/src/explain.js` | Reproduced with the adapter response; the V1 test failed before the fix and passed after strict template validation. | confirmed | both |
| V2 | Untrusted roomLabel can make fallback contradict status | correctness | medium | `app/src/explain.js` | Reproduced with a throwing adapter and adversarial label; V2 test failed before the fix and passed after removing label interpolation. | confirmed | both |
| V3 | AGENTS endpoint rule conflicts with tests | maintainability | low | `app/AGENTS.md`, `app/src/booking.test.js` | Read AC4 against T01/T08 and ran the unchanged booking suite; this predates the feature. | confirmed | both |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

By hand I checked that `canBook` delegates to the same ordered predicate, all 19 original tests
remain, no API key/provider URL/SDK was added, output uses `textContent`, and a failed adapter leaves
the decision and booking data untouched. `npm run lint` is missing, so no linter ran. A linter might
spot syntax/style issues but would not identify V1's unsupported claim, V2's misleading fallback, or
the AGENTS/test contract conflict.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** Keyword checks alone accepted fabricated causes despite the overlap status;
only a safe reason-derived explanation may be shown.

**What I rejected from the assistant's proposal, and why:** I rejected keeping the permissive
keyword-only acceptance. It cannot verify the extra factual claim.

The diff (`git diff`):

```diff
@@
   if (times.some((time) => time !== input.start && time !== input.end)) {
     return false;
   }
-  return true;
+  return explanation === explanationFor(input);
 }
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** A fallback must remain truthful even when the adapter fails; arbitrary
room-label text could otherwise contradict the deterministic unavailable status.

**What I rejected from the assistant's proposal, and why:** I rejected echoing `roomLabel` in
fallback templates. Restricting the contract's allowed label characters was unnecessary.

The diff (`git diff`):

```diff
@@
 function explanationFor(input) {
-  const room = input.roomLabel.trim();
   const { start, end, reasonCode } = input;
@@
-    return "Unavailable: " + room + " overlaps an existing booking during the requested window, " +
+    return "Unavailable: the requested room overlaps an existing booking during the requested window, " +
       start + " to " + end + ".";
 }
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-11/app

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  11:59:43
   Duration  224ms (transform 50%, import 24%, tests 15%, worker 10%)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

The feature is ready to demonstrate with the mock and simulated failure. The prompt comparison and
the student's own reflection/sign-off remain to be completed before submission.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L6 | The three candidate instructions were not run in three fresh chats; no comparison scores or model answers are claimed. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->

**AI-assisted draft — review and rewrite in your own voice before submission:**

The assistant helped implement the feature around the existing deterministic checker rather than
letting a model make booking decisions. It added reason codes, a mock adapter, timeout handling,
fallback text, and tests while preserving the original 19 booking tests. E1 confirmed that an
available slot stays available, and E8 exercised the timeout fallback. Review finding V1 exposed
that unsupported details could pass the first output check; V2 showed that untrusted room text
could make fallback wording misleading. Both were reproduced before focused fixes, and the final
Vitest run passed 30 tests. I have not run the required three fresh-chat prompt comparison, so I
left its results unclaimed. I still need to review this draft, explain the code myself, and complete
the prompt trials before treating the worksheet as fully finished.
