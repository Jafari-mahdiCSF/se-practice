# AI Usage Disclosure — SIS #05

AI use is disclosed under course policy Level D. The project, tests, report, and this disclosure
were created with Copilot assistance. The student must independently review the changes and rewrite
the reflection before representing the work as personally approved.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | GPT luna 5.6 | Read-only risk review; no files were changed during that review. | none during the review |
| Copilot SDK in VS Code | GPT luna 5.6 | Agent guidance, pattern decision, test-first mitigations. | `project/AGENTS.md`, `project/task_tracker.py`, `project/tests/test_task_tracker.py` |
| Copilot SDK in VS Code | GPT luna 5.6 | Report, output transcription, declaration, and disclosure. | `report.md`, `submission.yml`, `AI_USAGE.md` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no — file-edit tools were available, but the assistant used read-only tools
during review; the status at `6584f4d` was unchanged.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:**
yes — the assistant opened the cited code and ran the stated reproductions/tests. The student has
not yet independently repeated these checks.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — the assistant
reviewed the diffs; the student still needs to review and approve them.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
the assistant opened it explicitly; it was not auto-loaded and was not pasted by the student.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — the assistant drafted them from the inspected files and runs. The reflection
is explicitly marked in report.md §10 as AI-written and not an unaided student reflection.

**Every output in report.md was pasted from a real run, unedited:** yes — the terminal output text
is copied from the recorded tool results; explanatory command labels are identified separately.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no — the
submission metadata contains the required student's name, ID, group, and GitHub username copied
from prior course submissions with authorization. Project fixtures contain no real personal data,
credentials, or confidential data.

**Anything I accepted from the AI without fully understanding it:**
The student has not yet personally confirmed every implementation detail, risk score, or release
decision. The student should review the diffs, rerun the tests, and rewrite the reflection before
submission.

Signed: Mahdi Jafari
Date: 2026-12-06
