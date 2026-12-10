# Week 13 — Lab report

**Name:** Mahdi Jafari
**Group:** not provided
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 2a9e251 |
| Stack (language, framework, test runner) | JavaScript ES modules, Node.js, Vitest 5.1.0 |
| Test command | `npm test` from `week-13/app/` |
| My GitHub username | Jafari-mahdiCSF |
| My reviewer's GitHub username (reviews my PR) | No partner available |
| The classmate whose PR I review (GitHub username) | No partner or classmate PR available |
| AI chat for Parts 7–8 (tool) | Copilot SDK in VS Code |
| Its exact model (with its version, or `not displayed`) | not displayed |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `coverage/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:1:.env    week-13/app/.env
week-13/app/.gitignore:3:node_modules/    week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-13/app

 Test Files  3 passed (3)
      Tests  42 passed (42)
   Start at  14:15:26
   Duration  318ms (transform 55ms, import 23ms, tests 13ms, worker 10ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | A 121-minute request returns `too_long`, but its message gives no next action. | Existing tests do not pin the 121-minute message or what the student should do next. |
| Expected behaviour | Keep `too_long` and the booking decision; name the entered 121 minutes, the 120-minute limit, and an action. | Add a C3 assertion for `too_long` and the 120-minute limit; keep C2 available at 120 minutes. |
| Acceptance criteria | AC2: 121 remains over the 120-minute maximum. AC6: feedback names the entered duration, limit, and next action. | C3 checks 121 returns `too_long` and names 120; C2 checks 120 minutes remains `available`. |
| Owner (assignee) | Jafari-mahdiCSF | Jafari-mahdiCSF |
| Labels | bug | enhancement |
| Status (board column or open / closed) | open | open |
| Linked to | Linked from #19 | Related to #18 |

### 3.2 The board

`evidence/issues.png` shows the repository's open issue list with both titles, their `bug`/`enhancement` labels, assignees, and open status. Both issues are linked in their descriptions.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `2a9e251` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| e8d3ba6 | Add C3 duration feedback regression test (#19) | #19 |
| 0ac9e22 | Explain the 120-minute limit for long requests (#18) | #18 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/availability.test.js` | Added C3 exact-message regression test and C2 limit-boundary test. | #19 |
| `src/availability.js` | Changed only the `too_long` message. | #18 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | Duration is 121 minutes; the maximum is 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Duration must be a positive whole number of minutes. | `invalid_time` — Duration must be a positive whole number of minutes. | PASS |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available from 11:30 to 13:30 (120 minutes). | `available` — Room A-101 is available from 11:30 to 13:30 (120 minutes). | PASS |
| C3 | 11:30, 121 min | `too_long` + new message | `too_long` — Duration is 121 minutes; the maximum is 120 minutes. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — This time overlaps B1 (10:00-11:00). | `overlap` — This time overlaps B1 (10:00-11:00). | PASS |
| C5 | 11:30, 60 min, blocked=yes | `room_blocked` | `room_blocked` — Room A-101 is marked blocked, so no time can be booked. | `room_blocked` — Room A-101 is marked blocked, so no time can be booked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available from 13:00 to 14:00 (60 minutes). | `available` — Room A-101 is available from 13:00 to 14:00 (60 minutes). | PASS |
| C7 | Run C1–C6, then inspect bookings | `unchanged` | `unchanged` — B1 10:00-11:00; B2 14:00-15:00. | `unchanged` — B1 10:00-11:00; B2 14:00-15:00. | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

`app/src/availability.test.js`, “C3: 121 minutes remains too_long and explains the limit”.

The test command and its **real** output on the branch:

```text
npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-13/app

 Test Files  3 passed (3)
      Tests  44 passed (44)
   Start at  14:21:18
   Duration  280ms (transform 40ms, import 30ms, tests 18ms, worker 11ms, environment 1ms)
```

Before the implementation commit, `npx vitest run src/availability.test.js -t "C3:"` failed on the old message, as expected; after the message change, the full suite shown above passed.

### 5.3 Before and after

`before.png` shows the old message for the same 11:30/121-minute request. `after.png` shows `too_long` unchanged and the new message naming 121, the 120-minute limit, and the next step. Both show the fixed bookings unchanged.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Jafari-mahdiCSF/se-practice/pull/20 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute limit for long requests |
| Issues linked | #18, #19 |

The description as it stands on GitHub, pasted:

```text
## Problem
Related to #18 (clearer 121-minute feedback) and #19 (regression test). A 121-minute request already returns too_long, but the prior message did not tell the student what to do next.

## Changed files
- week-13/app/src/availability.js — updated only the too_long message to name the entered duration, 120-minute limit, and next action.
- week-13/app/src/availability.test.js — added C3 exact-message regression coverage and C2 120-minute boundary coverage.

## Test evidence
- Baseline 2a9e251: npm test passed 42/42; C1-C7 observed invalid_time, available, too_long, overlap, room_blocked, available, unchanged.
- Feature branch: npm test passed 44/44; all C1-C7 reason codes stayed the same and only C3's message changed.
- The C3 test failed against the baseline message before the implementation, then passed after the fix.
- Before: ![C3 before](https://raw.githubusercontent.com/Jafari-mahdiCSF/se-practice/week-13/week-13/evidence/before.png)
- After: ![C3 after](https://raw.githubusercontent.com/Jafari-mahdiCSF/se-practice/week-13/week-13/evidence/after.png)

## Risks
The change is limited to presentation for too_long results; it does not change validation order, reason codes, booking decisions, or booking data. No classmate reviewer is available yet, so this PR is intentionally left open and unmerged pending genuine human review.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | No partner available; no review received. |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** not run — no classmate reviewer was available.

No review comments or approval exist. PR #20 remains open. Next step: find a course classmate, add them as a collaborator, and request a genuine review; no review was fabricated.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | None; no classmate PR was available. |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** not run — there was no classmate PR to review.

No comments were posted on another student's PR. The next step is to pair with a classmate and complete the reciprocal review.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Attached: evidence/fix.diff (the two-file PR diff).
```

The answer, unedited:

```text
Security reviewer:
- Low — app/src/availability.js:64. The new message includes a value derived from the user's duration input. Check that the value is validated and rendered as text rather than interpreted as markup; the diff adds no secrets or external calls.

Performance reviewer:
- Low — app/src/availability.js:64. The longer sentence is created only in the existing too_long result branch. Check that this adds no loops or repeated work; the visible change appears to be one short string construction.

Test reviewer:
- Low — app/src/availability.test.js:87. C3 asserts the entire chosen sentence, so harmless copy edits will fail the test. Keep the reason-code and C2 boundary assertions, and ensure the message still names the entered duration, 120-minute limit, and an action.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The interpolated duration might expose an input-injection risk. | app/src/availability.js:64 | low | unsupported | I checked digit-only parsing and the UI's textContent rendering; markup is not interpreted. |
| performance | A longer message string is constructed in the too_long branch. | app/src/availability.js:64 | low | confirmed | I compared the branch: it still returns once, with no new loop or repeated work. |
| tests | The exact-message assertion is brittle to copy-only edits. | app/src/availability.test.js:87 | low | confirmed | The test uses toBe on the full sentence; this intentionally pins our chosen wording. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files: app/src/availability.js and app/src/availability.test.js
Test command: npm test (run from app/).
```

The answer, unedited:

```text
For Issue #19, create an isolated branch from week-13 and inspect the availability implementation and its Vitest suite. Add a focused C3 regression test using only fictional Room A-101 data: an 11:30 request for 121 minutes must return too_long and name the 120-minute limit; retain coverage that 120 minutes is available. Run npm test from app/, make no changes outside the two listed files, and do not alter bookings or decision logic. Return the branch, a focused diff, the unedited test output, and a four-heading PR description. Stop for classmate approval; do not merge or deploy.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #19: pin the 121-minute too_long message and preserve C2 at 120 minutes. |
| Allowed files | `app/src/availability.js`; `app/src/availability.test.js` only. |
| Allowed commands | `git status --short`, `git diff --check`, and `npm test` from `app/`; push only its isolated feature branch to open a PR. |
| Runtime limit | 15 minutes; stop and report blockers rather than expanding scope. |
| Sandbox | Isolated branch from `week-13`, fictional A-101 data only, local workspace and tests only. |
| Forbidden | Secrets, keys, tokens, `.env`, production access, deployment, booking-data/rule changes, unrelated files, or direct merge/push to `main` or `week-13`. |
| Must return | Feature branch, focused diff, real test output, changed-file list, and a reviewable pull request URL and description. |
| Human approval | A classmate reviewer must approve after comments are answered; the author merges only if all five gates are yes. No reviewer is currently available. |
| Rollback | Leave the PR open or close it unmerged; revert the feature-branch commit and keep the week-13 baseline intact. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | Issues #18 and #19 are real, open, and referenced in PR #20. |
| Diff is focused; no secrets or unrelated changes | yes | fix.diff contains only the message change and its focused tests; no secrets were added. |
| Required tests pass and evidence is visible | yes | Feature suite is 44/44; C1–C7 pass; before/after and issue screenshots are committed. |
| Reviewer questions are answered | no | No classmate review or questions exist because I have no partner. |
| Human reviewer approves before merge | no | PR #20 has no requested reviewer and no approval; it remains open. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | Not applicable; no merge was made. |
| Blocker and next step (if NO MERGE) | I have no classmate reviewer, so gates 4 and 5 are no. Ask the instructor or class chat to pair me, add the reviewer as a collaborator, resolve comments, rerun tests, then reassess all gates. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 76bc77b week-13: store the PR diff as plain text
* 18906ba week-13: record baseline and task evidence
* 2a9e251 week-13: baseline with README and .gitignore
* 15126b7 Merge pull request #2 from Jafari-mahdiCSF/week-02
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #18, #19 |
| Branch | `fix/duration-feedback`, created from `week-13` |
| Commit IDs | e8d3ba6, 0ac9e22 |
| Pull request | #20 — https://github.com/Jafari-mahdiCSF/se-practice/pull/20 |
| Reviewer | None; no classmate partner is available. |
| Test result | Feature suite 44/44; C1–C7 all PASS; reason codes unchanged. |
| Final merge status | NO MERGE; PR #20 remains open pending human review. |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | I have no partner yet, so the reviewer's and reviewee's GitHub usernames are unavailable. |
| L7 | No classmate reviewed PR #20; it has no review comments or approval, so it remains open. |
| L8 | No classmate's PR URL or real comments/answers were available for a reciprocal review. |
| L13 | The required 80–150-word reflection must be written by the student; it is intentionally left for them. |

Checker note: A1 reports PASS because the baseline's existing T5 test places “over 120” near the 121/too_long assertion. That static match does not prove the new message assertion is on `week-13`; the C3 exact-message test is in the unmerged feature branch and in `evidence/fix.diff`.

`python tests/validate_submission.py` reports 13 PASS and 1 FAIL (D12): the classmate reviewer username and the reciprocal PR URL are unavailable because I have no partner. The reviewer's identity and review were not invented.

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- This reflection must be written by the student, in their own words, 80–150 words. It is intentionally not authored by the assistant. -->
