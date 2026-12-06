# Week 12 — Lab report

**Name:** Withheld; Week 12 instructions prohibit real personal data.<br>
**Group:** Withheld; Week 12 instructions prohibit real personal data.<br>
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
| Low-code builder | Google Sheets (planned; free personal plan, account sign-in still needed before the build). |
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

Command: `npm ci`, then `npx vitest run` (both run on the frozen baseline; `npm ci` added 35 packages
and reported 0 vulnerabilities).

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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | Validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | Validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | Validation error · `past_time` | | | | |
| T7 | 13:00, 60 min | Available · `available` | | | | |
| T8 | After T1–T7 | Bookings remain exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
