# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | GPT luna 5.6 | Implemented the deterministic reason code, mock adapter, timeout, fallback, UI, and tests (Task 3). | `week-11/app/src/booking.js`, `availability.js`, `explain.js`, `explain.test.js`, `app.js`, `src/index.html`, root `index.html`, `styles.css` |
| Copilot SDK in VS Code | GPT luna 5.6 | The three fresh-chat prompt comparison (Task 4) was not run. | none |
| Copilot SDK in VS Code | GPT luna 5.6 | Read-only review of the diff, README, AGENTS.md, tests, and criteria (Task 6). | none during review |
| Copilot SDK in VS Code | GPT luna 5.6 | Implemented the V1 and V2 fixes and regression tests (Task 7). | `week-11/app/src/explain.js`, `week-11/app/src/explain.test.js` |
| Copilot SDK in VS Code | GPT luna 5.6 | Drafted a reflection for the student to review and rewrite in their own voice. | `week-11/lab-report.md` §10 |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no — the student still needs to inspect and confirm the file decisions.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The Task 6 review made no edits, and `git status` showed no change afterwards:** yes — no file-edit
action was used during review; the assistant had code-editing tools available in the broader session.

**I labelled every finding in §7.3 after verifying it myself:** yes — findings V1 and V2 were reproduced with tests before fixes; V3 was checked against the existing tests and rule.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** no — the student must verify this personally before signing.

**Anything I accepted from the AI without fully understanding it:**
The student has not yet confirmed personal understanding of every changed file; read `explain.js`
and the browser event wiring before submission.

Signed: unsigned — student signature required
Date: not signed
