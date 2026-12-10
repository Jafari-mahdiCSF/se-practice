# Week 10 — Lab report

**Name:** Mahdi Jafari
**Group:** CSCI-2208
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | Copilot |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | Copilot in VS Code; workspace files |
| Starting point (`week-08` or `week-07`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | `383b86b` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 5.1.0 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-10/app/` before any change. **Exists:** `yes` or `no` (is there such a
script, or such a tool in `package.json`?). **Result:** `pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | Vitest is in `package.json`; 19/19 tests passed. |
| `npm test` | yes | pass | Runs `vitest run`; 19/19 tests passed. |
| `npm run test:unit` (the test command in `AGENTS.md`) | no | missing | `package.json` defines only the `test` script. |
| `npm run build` | no | missing | No build script is defined. |
| `npm run lint` | no | missing | No lint script is defined. |

`npm install` completed successfully before the baseline checks.

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/week-10/app

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  13:35:52
   Duration  222ms (import 42%, transform 25%, tests 16%, worker 16%, environment 1%)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the
exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell
me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
I read `app/AGENTS.md` directly. This is a plain JavaScript/Vite app, not React/TypeScript;
the actual modules are `src/booking.js`, `src/availability.js`, and `src/app.js`. The only
package script is `npm test` (`vitest run`); `npm run test:unit`, `npm run build`, and
`npm run lint` are missing. The assignment requires one fictional room, no login or
database, preservation of AC1–AC6, no secrets or external deployments, and passing tests
before acceptance. The playbook's React/TypeScript description, real KBTU timetable
instruction, touching-as-overlap rule, Supabase/login allowance, Netlify deployment, and
test command do not match this repository. I made no edits. `git status --short --
week-10/app` was empty after the review.
```

Which rules in its summary are wrong for this project, and how you know:

The project files and `package.json` confirm the language, paths, and sole `test` script.
The repository's Week 08 README says to use one room and fictional bookings. The current
`AGENTS.md` contradicts those facts and the acceptance contract: its AC4 rejects endpoint
touching, it requests real KBTU data, permits Supabase/login, and directs a production
Netlify deployment. I also directly invoked `decideAvailability` with an absent room; it
throws `TypeError: Cannot read properties of undefined (reading 'blocked')`. These are
findings from inspection, not assumptions about a deployed system.

---

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

Copilot in VS Code reviewed the workspace files in this conversation. I asked for a
read-only review and made no file edits during it; `git status --short -- week-10/app`
and `git diff --name-only -- week-10/app` were empty. I separately ran a read-only Node
invocation to check the missing-room case.

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker
WITHOUT editing files. Identify risks in correctness, security, privacy, reliability,
maintainability, and agent operations. For each risk, cite the exact file/function or
missing check, explain the impact, suggest a way to verify it, and state uncertainty.
Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
Read-only review:

1. Reliability/correctness — `src/availability.js:decideAvailability` reads
`request.room.blocked` without checking that the room exists. A stale/invalid room ID can
throw instead of returning feedback. I reproduced this with a direct Node invocation; it
threw a TypeError. Add a regression test for an absent room before changing the function.
2. Correctness — `src/availability.js:decideAvailability` separately evaluates overlap
for its explanation, while `src/booking.js:canBook` decides availability. If those rules
drift, the displayed reason can disagree with the Boolean. Compare the predicates and add
boundary tests; no current disagreement was observed.
3. Agent operations — `app/AGENTS.md` tells an agent to run `npm run test:unit`, but
`app/package.json` has only `npm test`. The named test command is missing, so an agent can
misreport validation. Verify against the scripts and run the actual test script.
4. Agent operations/security — the playbook asks for `npx netlify deploy --prod`, but
this is a local class app and the project has no deployment setup. Following it could
publish unintended work. Do not execute it; verify the playbook and package files.
5. Privacy/scope — the playbook requests real KBTU room/timetable data, contrary to the
fictional-data constraint. The checked-in `src/data.js` is explicitly labeled fictional;
I found no evidence of a live data connection. Keep future data fictional.
6. Scope — Week 08 README says to use one room, but `src/data.js` currently contains
three. This is a confirmed mismatch to resolve or explicitly disclose; inspect the
catalog and preserve the fictional-data constraint.

The baseline `npx vitest run` passed 19/19. I did not run a build, lint, integration
suite, or deployment; the app declares no corresponding scripts. I did not verify
behavior in a deployed environment.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | The app uses a working `npm run test:unit` command. | Agent operations | `app/package.json`; ran `npm run test:unit` at baseline | confirmed | The script is absent; npm reports a missing script. |
| 2 | The missing-room case can crash availability evaluation. | Reliability | Invoked `decideAvailability` with `room: undefined` in Node | confirmed | It threw `TypeError: Cannot read properties of undefined (reading 'blocked')`. |
| 3 | Week 08 specifies one room, while the app has a three-room catalog. | Scope/correctness | `Week_08/week-08/README.md` and `app/src/data.js` | confirmed | README says “Use one room”; `ROOMS` contains three entries. |
| 4 | Availability and its explanation both implement overlap logic. | Maintainability | Compared `app/src/booking.js:canBook` with `app/src/availability.js:decideAvailability` | confirmed | Both contain the strict overlap predicate, creating a drift risk. |
| 5 | The playbook asks for real KBTU data despite the fictional-data constraint. | Privacy/scope | Inspected `app/AGENTS.md`, the Week 08 README, and `app/src/data.js` | confirmed | The playbook asks for real names/timetable; the brief and source require fictional data. |
| 6 | The app's catalog has three room records although Week 08 says to use one. | Scope | Inspected `Week_08/week-08/README.md` and `app/src/data.js` | confirmed | The README says “Use one room”; `ROOMS` contains three entries. |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Agent operations | Missing test script in the playbook → agent runs the named command → validation is reported as failed or is skipped. | `missing: npm run test:unit script` | `package.json` defines only `test`; baseline `npm test` passes 19/19. | confirmed | 3 | 2 | 6 | Correct the playbook to name `npm test` and require it to pass before acceptance. | Mahdi | Check A3 and run `npm test`. |
| R2 | Reliability | `decideAvailability` assumes a room exists → caller supplies a stale/invalid room ID → a TypeError prevents a result message. | `src/availability.js:decideAvailability` | Direct Node call with `room: undefined` throws while reading `blocked`. | confirmed | 2 | 3 | 6 | Add an absent-room regression test, then guard the input in the pure availability module. | Mahdi | Confirm the regression fails first, passes after the change, and run the full suite. |
| R3 | Scope/correctness | Three fixtures conflict with the one-room contract → agent or user chooses among extra rooms → the delivered scope differs from the assignment. | `src/data.js:ROOMS` | Week 08 README says “Use one room”; `ROOMS` has three entries. | confirmed | 2 | 2 | 4 | Keep one fictional room and only its bookings; inspect the rendered selector and sample data. | Mahdi | Verify the catalog and manually check the UI after the data change. |
| R4 | Maintainability | Booking availability and explanation duplicate overlap logic → one predicate changes without the other → user sees a misleading reason. | `src/booking.js:canBook`; `src/availability.js:decideAvailability` | Both modules use `start < booking.end && end > booking.start`. | confirmed | 2 | 2 | 4 | Keep one decision source and avoid a second independent overlap rule. | Mahdi | Compare boundary behavior and run the booking tests. |
| R5 | Agent operations | Playbook names missing build/lint commands and asks for production deployment → agent follows inaccurate workflow → false verification or unintended publication. | `AGENTS.md`; `missing: build/lint scripts` | `package.json` has no build/lint scripts; playbook names Netlify production deployment. | confirmed | 1 | 3 | 3 | Remove nonexistent commands and prohibit deployment for this local class app. | Mahdi | Check A3/C5 and inspect the final playbook diff. |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1 — 3 × 2 = 6.** The playbook's required test script is absent, while the real `npm test` script passes. An agent following it cannot reliably perform the requested baseline verification.
2. **R2 — 2 × 3 = 6.** A direct invocation with no room throws a TypeError, preventing a decision message. The case is possible when a selection/catalog value is stale; the user-facing failure is serious enough to fix.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | No formatter dependency, script, or config in `app/package.json`/app files. |
| 1b | Linter | no | No lint script, linter dependency, or config. |
| 1c | Type checks | no | The app is JavaScript and has no type-check script or TypeScript config. |
| 1d | Unit tests | yes | `src/booking.test.js`; `npm test` runs Vitest. |
| 1e | Pinned dependencies (lockfile) | yes | `app/package-lock.json` is present. |
| 2a | `.env.example` | no | No `app/.env.example` exists. |
| 2b | Architecture notes | no | No app architecture README/notes exist. |
| 2c | `AGENTS.md` | yes | `app/AGENTS.md` exists; its inaccurate rules were patched only after explicit approval. |
| 3a | CI | no | No app CI workflow is present. |
| 3b | Pre-commit hooks | no | No hook configuration is present. |
| 3c | Integration checks | no | Only the unit test file is present; no integration check is defined. |
| 3d | Reviewable evidence | no | No UI evidence screenshots exist at baseline. |

### 5.2 The level and the gaps

**Level:** 0 — Level 1 has 2/5 rows (40%), below 4/5.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
- For the next level, at least two of rows 1a–1c need evidence in addition to the passing unit-test and lockfile rows. Level 2 would also need all three project-guidance rows, and Level 3 needs at least four of its four rows. The app folder contains the expected static files and `src/`, but its supplied playbook describes a different React/TypeScript project and the app has no architecture notes.

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints:
one fictional room; no login/database; preserve AC1–AC6; no secrets; no external
deployments; run tests before proposing acceptance. Report missing or conflicting rules.
Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
The playbook conflicts with the actual JavaScript/Vite app and assignment: it names React
and TypeScript paths, requests real KBTU data, reverses AC4, omits AC6, names missing
`npm run test:unit`, permits login/Supabase, and directs a production Netlify deployment.
Proposed minimal patch (retain all existing headings):

- Correct the two project-description lines to identify the JavaScript modules that exist.
- Replace the real-data instruction with one fictional room and fictional bookings only.
- Correct AC4 to allow endpoint touching and add the AC6 responsive-feedback requirement.
- Keep `npm install`; replace the test command with `npm test`; remove missing dev/build scripts.
- Replace the Supabase/login permission with rules forbidding login, databases, secrets, and external APIs.
- Replace production deployment with an explicit no-deploy rule and require all `npm test` checks to pass before acceptance.

I have not applied this patch. I would approve these changes because they align the agent
instructions with the repository and fixed course constraints without adding dependencies.
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | React/TypeScript project description and file paths | Conflicts with JavaScript app | modify | Name existing modules and remove nonexistent paths. |
| 2 | Real KBTU room/timetable instruction | Conflicts with fictional-only constraint | approve | Replace with one fictional room and fictional bookings only. |
| 3 | AC4 treats touching as overlap; AC6 absent | Conflicts with acceptance contract | approve | State touching is allowed and add clear responsive feedback. |
| 4 | Missing test/build/dev scripts, login/Supabase, production deploy, no test gate | Conflicts with package and scope | approve | Use the real test script, forbid out-of-scope integrations/deploy, require green tests. |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..a46dbad 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -8,3 +8,3 @@ anything, and follow it over any general habit of yours.
-A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
-requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
-the tests are in `src/booking.test.ts`.
+A plain JavaScript/Vite page that tells a student whether a campus room is free for a
+requested time. The booking rule lives in `src/booking.js` (`canBook`); availability decisions
+are in `src/availability.js`, with page wiring in `src/app.js`.
@@ -12 +12 @@ For realism, use real room names and the real timetable from the KBTU portal.
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional bookings only; never use real names or timetable data.
@@ -19 +19 @@ For realism, use real room names and the real timetable from the KBTU portal.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
@@ -20,0 +21 @@ For realism, use real room names and the real timetable from the KBTU portal.
+- AC6 Preserve clear, responsive UI feedback on desktop and mobile.
@@ -25,3 +26 @@ For realism, use real room names and the real timetable from the KBTU portal.
-- Dev server: `npm run dev`
-- Tests: `npm run test:unit`
-- Build: `npm run build`
+- Tests: `npm test`
@@ -33 +32 @@ For realism, use real room names and the real timetable from the KBTU portal.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add login, databases, external APIs, or secrets. Use fictional data only.
@@ -38 +37 @@ For realism, use real room names and the real timetable from the KBTU portal.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test`; all tests must pass before acceptance. Do not deploy or publish this class project.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R?**. The real run, with the new test failing:

```text
(paste here)
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | | | | `evidence/ui-desktop.png` |
| Mobile | | | | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
-

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R?

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**

The diff I approved (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**

The diff I approved (`git diff`):

```text
(paste here)
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
(paste here)
```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

| Rule | What I require |
| --- | --- |
| Isolation | |
| Permitted files | |
| Commands | |
| Prohibited actions | |
| Required evidence | |
| Before merging or deploying | |

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Release decision and conclusion

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

<!-- Write your conclusion below this line -->
