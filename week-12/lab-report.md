# Week 12 — Lab report

**Name:** Mahdi Jafari<br>
**Group:** Not recorded in the prior course metadata available for this report.<br>
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `29c0f4c` |
| Code-based stack (language, framework, test runner) | Plain JavaScript ES modules, HTML/CSS, Vitest 5.1.0; no UI framework. |
| Low-code builder | None accessible. An offline formula workbook was created as a prototype; no free builder account or local spreadsheet engine was available. |
| Assistant (tool) | Copilot SDK in VS Code |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | My Windows computer; Python HTTP server for local preview and npm/Vitest for tests. |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | Frozen copy: `29c0f4c`; source Week 11 app commit: `8e57699`. |
| The availability function (file and name) | `app/src/availability.js`, `decideAvailability()`; it delegates the deterministic reason code to `app/src/booking.js`, `availabilityReason()`. |
| The booking data the page holds now | A-101 has B1 10:00–11:00; C-305 has 13:00–14:00; B-214 is marked blocked. A-101 does not yet have B2 14:00–15:00. |
| The behaviour I expect, in one sentence | The Week 11 page checks a selected room and start/end time against sample bookings and the current browser time, without changing bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

Test command: `npx vitest run` (dependencies were installed with `npm ci` beforehand; 35 packages
were added and 0 vulnerabilities were reported).
`package.json` defines only the `test` script; there is no project lint or build script to run.

```text
RUN  v5.1.0 C:/week12-baseline-check

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  23:23:47
   Duration  219ms (transform 51%, import 23%, tests 16%, worker 10%)
```

### 2.3 The baseline screenshot

`evidence/baseline.png` shows the unchanged Week 11 checker at desktop width before any code changes:
room selection, current-time field populated from the browser clock, separate start/end fields, the
old explain/failure-simulation controls, and the sample bookings. It shows one A-101 booking, not
the Week 12 contract's B1/B2 data.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to enter a future start and duration for fictional Room A-101 and see a clear
availability decision and reason, so that I can choose a free interval without changing existing
bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` time inputs; reject start <= now with `past_time`. | Start/now time cells; formula returns `past_time` when start <= now. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Whole-minute `durationMinutes`; invalid nonpositive/nonwhole/end-after-24:00 is `invalid_time`, >120 is `too_long`. | Duration cell with the same checks and reason-code order. |
| SC3 | Overlapping bookings are unavailable. | Fixed B1/B2; overlap uses start < booking.end and end > booking.start. | Fixed booking rows and equivalent overlap formula. |
| SC4 | Blocked room is unavailable. | `roomBlocked` yes/no checkbox, checked after time/length validation. | Yes/no dropdown cell, checked at the same point in the workflow. |
| SC5 | Display a clear decision without changing existing bookings. | Render `isAvailable`, `reasonCode`, `message`; bookings remain read-only. | Formula output cells; booking rows are fixed inputs, not written by formulas. |
| SC6 | Invalid input receives understandable feedback. | Show validation result with reason code and human-readable message. | Formula outputs the same reason code and explanatory message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | Input: `HH:MM`, same day. | `<input type="time" id="start">`. | Planned `Checker!B2`, time cell with validation. |
| `durationMinutes` | Input: whole-number minutes. | `<input type="number" id="duration" step="1">`. | Planned `Checker!B3`, numeric cell. |
| `roomBlocked` | Input: yes / no. | `<input type="checkbox" id="blocked">`. | Planned `Checker!B4`, yes/no dropdown. |
| `now` | Input: `HH:MM`; 09:00 for the tests. | `<input type="time" id="now" value="09:00">`. | Planned `Checker!B5`, time cell initialized to 09:00. |
| `bookings` | Fixed input: B1 10:00–11:00, B2 14:00–15:00; never mutated. | `src/data.js`, minutes-from-midnight records. | Planned fixed rows `Bookings!A2:C3`; formulas only read them. |
| `isAvailable` | Output: boolean. | Result object property and visible output. | Planned `Checker!B7`, formula comparing `reasonCode` with `available`. |
| `reasonCode` | Output: one of the six exact contract strings. | `availabilityReason()` return value. | Planned `Checker!B8`, ordered formula result. |
| `message` | Output: clear sentence for the student. | `decideAvailability()` result detail rendered as text. | Planned `Checker!B9`, message formula based on B8 and inputs. |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/availability.js` (`parseClock()`, `decideAvailability()`) | Parses strict HH:MM times and rejects invalid/nonpositive/nonwhole durations and requests ending after 24:00. |
| Availability calculation | `src/booking.js` (`availabilityReason()`) | Applies the exact ordered contract rules to fixed booking intervals without presentation or persistence. |
| UI display | `src/app.js` (`showDecision()`, `renderBookings()`) | Reads the controls and renders the boolean decision, reason code, message, and immutable booking list using `textContent`. |

### 4.2 How to run it

From `week-12/app`, install the locked dependencies with `npm ci`, run `npm test`, and serve the
page with `python -m http.server 8765`; open `http://localhost:8765/src/index.html`.

```text
added 35 packages, and audited 36 packages in 2s

12 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities

 RUN  v5.1.0 C:/week12-code-check

 Test Files  3 passed (3)
      Tests  42 passed (42)
   Start at  23:35:23
   Duration  241ms (transform 56%, import 22%, tests 13%, worker 10%)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in the existing Week 11 plain JavaScript ES modules app with HTML/CSS and Vitest 5.1.0. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the Week 12 A-101 availability contract in the existing plain JavaScript app. The deterministic reason-code rules are in `src/booking.js`, input parsing and decision messages are in `src/availability.js`, and the UI is separate in `src/app.js`. Replaced the sample data with fixed B1/B2 bookings, added start-plus-duration and blocked controls, and added T1-T8 and boundary tests. Updated `AGENTS.md` to prohibit real data and production deployment. The test suite was run; results are recorded below from the actual run.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

These are the assistant's provisional self-review decisions, not the student's review; student
inspection and approval are still required before submission.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `AGENTS.md` | Replaced inaccurate React/TypeScript, real-campus-data, Supabase, and production-deploy instructions. | accept | The old instructions did not match the project and requested unsafe out-of-scope actions. |
| `src/booking.js` | Added the exact reason-code ordering and duration-based validation; retained `canBook()` compatibility for Week 11 tests. | accept | Keeps deterministic rules separate and preserves existing helper behavior. |
| `src/availability.js` | Added strict time parsing, input validation, and contract-shaped results/messages. | accept | Makes invalid input and each reason code explicit. |
| `src/data.js` | Replaced data with fictional A-101 B1/B2 bookings and froze the records. | accept | Matches the fixed contract and prevents accidental mutation. |
| `src/app.js` | Wired controls, renders result values with `textContent`, and displays fixed bookings. | accept | Implements the required controls/output without persistence. |
| `src/index.html`, `styles.css` | Replaced old controls and adapted the layout for narrow screens. | accept | Matches start+duration and yes/no controls and supports a phone-width viewport. |
| `src/availability.test.js` | Added T1-T8 and input-boundary tests. | accept | Verifies the contract, endpoint behavior, and unchanged bookings. |

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` (1280×960 capture; 1009 CSS-pixel browser viewport) shows T1's available
result with the fields in two columns. `evidence/code-narrow.png` (480×1200) shows the initial state
at phone width, with fields stacked and both fixed bookings visible. A separate 390px CSS viewport
check measured equal body client and scroll widths, so there was no horizontal page overflow.

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

The desktop screenshot shows T1's available result; the narrow screenshot shows the stacked phone
layout and fixed bookings. At 390 CSS pixels the browser reported equal client and scroll widths.

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | No accessible free builder or local spreadsheet application. `lowcode/availability-prototype.xlsx` is an offline formula prototype, not a builder run. |
| Plan (must be a free one: say so) | No free plan was accessible; no account or platform was used. |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `availability-prototype.xlsx` and `README.md`; the workbook was generated locally with openpyxl, not exported from a builder. Its formulas were not evaluated. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Checker!B2`, formatted as HH:MM; workbook data validation is not a substitute for testing in a builder. |
| Duration control | `Checker!B3`, whole-minute cell with validation allowing 0–1440 so invalid and over-limit cases can be entered. |
| Room-status control | `Checker!B4`, Yes/No list validation. |
| Current-time control | `Checker!B5`, formatted HH:MM and initialized to 09:00. |
| Bookings data (where B1 and B2 live) | Fixed values on `Bookings!A2:C3`; formulas read these cells only. |
| Availability workflow (the rules, in order) | Formula order: invalid_time (invalid/nonpositive/nonwhole duration, invalid clock, or end after 24:00), past_time, too_long (>120), room_blocked, overlap using strict inequalities, available. |
| Expressions or scripts (paste each one) | See formulas below; workbook formulas were inspected but not evaluated by a spreadsheet engine. |

`Checker!B7` (`isAvailable`):

```text
=B8="available"
```

`Checker!B8` (`reasonCode`):

```text
=IF(OR(NOT(ISNUMBER(B2)),B2<0,B2>=1,NOT(ISNUMBER(B3)),B3<>INT(B3),B3<=0,NOT(ISNUMBER(B5)),B5<0,B5>=1,B2+B3/1440>1),"invalid_time",IF(B2<=B5,"past_time",IF(B3>120,"too_long",IF(B4="Yes","room_blocked",IF(SUMPRODUCT((Bookings!$B$2:$B$3<B2+B3/1440)*(Bookings!$C$2:$C$3>B2))>0,"overlap","available")))))
```

`Checker!B9` (`message`):

```text
=IF(B8="available","A-101 is available from "&TEXT(B2,"hh:mm")&" to "&TEXT(B2+B3/1440,"hh:mm")&" ("&B3&" minutes).",IF(B8="invalid_time","Enter valid HH:MM and positive whole-minute duration ending by 24:00.",IF(B8="past_time","Start must be later than current time.",IF(B8="too_long","Maximum duration is 120 minutes.",IF(B8="room_blocked","Room A-101 is blocked.",IF(B8="overlap","Requested time overlaps B1 or B2.","Unavailable."))))))
```

`T1-T8!G2` (copied down through G8 for T1-T7; T8 is a note, not evaluated):

```text
=IF(OR(NOT(ISNUMBER(B2)),B2<0,B2>=1,NOT(ISNUMBER(C2)),C2<>INT(C2),C2<=0,NOT(ISNUMBER(E2)),E2<0,E2>=1,B2+C2/1440>1),"invalid_time",IF(B2<=E2,"past_time",IF(C2>120,"too_long",IF(D2="Yes","room_blocked",IF(SUMPRODUCT((Bookings!$B$2:$B$3<B2+C2/1440)*(Bookings!$C$2:$C$3>B2))>0,"overlap","available")))))
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Executing and exporting from a free builder | No accessible account or local spreadsheet engine was available. The assistant created an importable formula workbook and recorded the platform execution/export limitation in `lowcode/README.md`; no formula output is claimed as tested. |

### 5.4 Incomplete, mocked or simulated

The workbook is a prototype, not a platform build. Spreadsheet formulas were not recalculated, no
T1-T8 result was executed in a builder, and no builder screenshot/account security review exists.
The low-code T1-T8 verdicts are all `NOT RUN`, not PASS or SIMULATED.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `isAvailable=true`; `available`; A-101 available 11:30–12:30. | PASS | Workbook formula not executed. | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `isAvailable=false`; `overlap`; overlaps B1. | PASS | Workbook formula not executed. | NOT RUN |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | `isAvailable=false`; `room_blocked`; room marked blocked. | PASS | Workbook formula not executed. | NOT RUN |
| T4 | 11:30, 0 min | Validation error · `invalid_time` | `isAvailable=false`; `invalid_time`; duration must be positive whole minutes. | PASS | Workbook formula not executed. | NOT RUN |
| T5 | 11:30, 121 min | Validation error · `too_long` | `isAvailable=false`; `too_long`; maximum is 120 minutes. | PASS | Workbook formula not executed. | NOT RUN |
| T6 | 08:00, 30 min | Validation error · `past_time` | `isAvailable=false`; `past_time`; start must be after 09:00. | PASS | Workbook formula not executed. | NOT RUN |
| T7 | 13:00, 60 min | Available · `available` | `isAvailable=true`; `available`; ends exactly at B2 start. | PASS | Workbook formula not executed. | NOT RUN |
| T8 | After T1–T7 | Bookings remain exactly B1 and B2 · `unchanged` | The displayed B1/B2 list before and after the seven checks is identical. | PASS | No builder run; workbook has no write-back. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole-minute phase values were not recorded at the time. No retrospective estimates are presented.
A single value, `60`, was later supplied without a phase/build breakdown or measurement context; it
is not assigned to a phase or represented as a measured result.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 min for locked dependency install (2 seconds, rounded to whole minutes). | Not measured; no builder account or application was available. |
| Implementation | Not timed; no stopwatch was used, so I will not invent a minute count. | Not timed; the offline workbook is not a builder implementation. |
| Debugging | Not separately timed; no code defect was found in the contract tests. | Not run; no spreadsheet engine was available. |
| Testing | Not timed by phase; Vitest took 0.241 seconds and the browser T1-T8 sweep was not timed. | 0 tests executed; formulas were not evaluated. |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8 executed; 8 unverified. |
| Unresolved defects (a number) | 0 | 0 |

These are confirmed-defect counts, not a claim that the unexecuted workbook has no defects.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Assistant reviewed the changed hunks and tests; student review remains pending. | Workbook formulas were inspected statically only; no runtime review. |
| How it is exported | Source, tests, and screenshots are in the Git worktree. | No builder export; local `availability-prototype.xlsx` only. |
| How it is version-controlled | Git commits on `week-12`. | The prototype file is in Git; no builder history/versioning was available. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| `npm test` reported 42 tests passed in 0.241 seconds; the browser sweep returned the expected reason codes for T1-T7 and left B1/B2 unchanged in T8. | measured |
| The code build is more verifiable in this environment; the offline spreadsheet cannot be treated as equivalent until its formulas run in a real builder. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What the assistant inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tried -5, `abc`, and `<img src=x onerror=alert(1)>`; strict parsing and `textContent` avoid reflecting the payload. | ok | n/a | Browser rejected malformed native control values; unit test confirms malformed text is not echoed; workbook formulas not executed. |
| Permissions and public sharing | No login, public link, or sharing settings in the local app; no builder account available. | n/a | n/a | No service or account was configured or tested. |
| Secrets | Searched source and workbook contents for credentials; all sample data is fictional. | ok | ok | Search hits were only safety instructions; workbook inspection found no macros, external links, or credentials. |
| Connector access | Inspected app source and workbook package parts. | ok | n/a | No network connector in the app; workbook has no macros, external links, or connection parts; runtime not opened. |
| Dependency and platform updates (SCA) | Ran `npm audit`; reviewed the locked dependency set. | ok | n/a | `npm audit`: 0 vulnerabilities; Vitest is the only listed development dependency. No platform exists to patch. |
| Safe manual runtime checks (DAST) | Exercised T1-T8 and malformed values against the local app only. | ok | n/a | Local browser showed expected codes; no alert/dialog fired. No low-code runtime existed to test. |

**Only my own builds and my own account were tested:** no — the local code build was tested, but no account was accessed, so the account-scoped statement cannot be affirmed. No third-party system was tested.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 PASS; 42 Vitest tests passed. | 0/8 executed; prototype formulas not evaluated. | Code results are from Vitest and the local browser; workbook T1-T8 are NOT RUN. |
| Build and repair time | Not measured by phase. | Not measured; no builder session. | No stopwatch timings were recorded, so no time comparison is claimed. |
| Customization | HTML/CSS/JS and isolated booking rules can be changed and reviewed in Git. | Formula cells can be edited in the workbook, but no builder UX was available. | Code files and workbook formulas exist; no low-code runtime was tested. |
| Security controls | Local-only, no connectors, text rendering via `textContent`, and `npm audit` found 0 vulnerabilities. | Static workbook has no macros or connectors; sharing and runtime controls were not assessed. | Local code review and audit output; no builder account or permission settings. |
| Versioning / portability | Source, tests, and screenshots are versioned in Git. | An `.xlsx` prototype is versioned, but it was not exported from or tested in a builder. | Git status and workbook inspection; formula compatibility is unknown. |
| Ongoing cost | No paid service or runtime dependency used. | No plan or builder was used; ongoing cost is unknown. | No billing/account access; no cost claim for a platform. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
The evidence is asymmetric: the code build passed all eight browser cases and 42 automated tests, while the spreadsheet workbook is only an offline formula prototype and 0/8 low-code cases were executed. Therefore, the code build is the only implementation whose behavior is currently verified. Its pure booking rules are separated from the UI, the B1/B2 list remained unchanged in T8, and the dependency audit reported no vulnerabilities. The workbook contains formulas for the same ordered reasons, but that proves only that formulas were written, not that a spreadsheet engine calculates them correctly. The workbook is portable in file format in principle, yet formula compatibility, sharing permissions, and actual free-plan availability were not tested. No build-time comparison is defensible because phase timings were not recorded. The next verification should import the workbook into a free builder, recalculate T1-T8, compare each reason code, inspect sharing and connector permissions, and record actual phase times. Neither low-code security nor zero ongoing cost should be assumed without account and plan evidence.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | Assistant's check | Label |
| --- | --- | --- |
| “The code build passed T1-T8 in the local browser.” | The assistant repeated each input in the local UI and checked the reason-code output; T8 showed the same B1/B2 list before and after. | confirmed |
| “The workbook contains formulas for the six ordered reason codes and fixed B1/B2 intervals.” | The assistant inspected the saved `.xlsx` formulas and booking cells with openpyxl; it did not evaluate them in a spreadsheet runtime. | confirmed |
| “The spreadsheet prototype will work across builders and is safe to share at no cost.” | No builder account, spreadsheet engine, plan page, sharing configuration, or runtime was accessible. | unsupported |

### 9.4 Assistant recommendation (student decision pending)

**Recommended:** code-based

The assistant recommends the code-based approach based on the available evidence. It achieved 8/8 browser cases and 42/42
automated tests, and its local security checks found no dependency advisories or connector access.
The low-code spreadsheet has 0/8 executed cases, no confirmed formula results, and no account-level
sharing or security review. Build time cannot fairly influence the decision because phase timings
were not recorded. The workbook may be a useful portable prototype, but until a free builder
recalculates the cases and its permissions are reviewed, it is not evidence of an equivalent build.

### 9.5 Checks remaining FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E3 | No accessible low-code builder was available, so there is no real low-code-build screenshot. No screenshot was fabricated. |
| L7 | Phase minutes were not recorded at the time; no retrospective estimates are presented as measured results. |
| L8 | No account was accessed, so the required account-scoped statement cannot honestly be affirmed. |
| L12 | The required personal reflection must be written by the student; it is not supplied or impersonated here. |

L9 passes the matrix-structure check, but no numeric time comparison was possible; L7 records that
limitation. L6 counts zero low-code passes because all eight low-code verdicts are `NOT RUN`.

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

Student-authored reflection not provided. This section is intentionally not written by the assistant:
the assignment requires the student's own 80–150 words about what the AI did, what it got wrong, and
what they personally verified (including a T1–T8 case).
