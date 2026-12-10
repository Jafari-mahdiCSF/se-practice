# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | code implementation, tests, documentation and Sheets formula setup | `code/`, `tests/`, `report.md`, `lowcode/README.md`; private Google Sheet |
| Copilot SDK in VS Code, read-only `code-review` agent | not displayed | read-only code review (Task 5) | none — "do not modify files" |
| Copilot SDK in VS Code browser tools | not displayed | entered fictional cases/formulas and captured actual UI evidence | private Google Sheet and `evidence/` screenshots |

**The low-code platform's built-in AI:** not used.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no — AI drafted some criteria and
threat-model wording, as well as the next-improvement suggestion. I supplied the low-code
selection and rationale, release decision and reflection.

**Every output in report.md was pasted from a real run, unedited:** no — §5 observations are transcribed summaries; exact snippets from focused Node runs and the read-only agent response are included where shown.

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes — no such data is used as app/test input; the author's name appears in the report header.

The public `submission.yml` omits the student's personal ID; the shape validator's D3 failure is disclosed in `report.md` §11.3.

**Anything I accepted from the AI without fully understanding it:**
The next-improvement suggestion in `report.md` §10 was drafted by the assistant; the student should replace it if it is not their own priority.

Signed: pending student sign-off
Date: 2026-12-10
