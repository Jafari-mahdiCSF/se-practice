# AI Usage Disclosure — SIS #04

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Date | Used for | Which files it touched |
| --- | --- | --- | --- | --- |
| Cursor | Grok 4.7 | Previous SIS #04 analysis; exact date not recorded here | Analysis, context and plan as recorded in report.md §§2–3 | `sis-04/report.md` |
| Copilot SDK in VS Code | Not displayed | 2026-12-10 | Feature implementation, refactoring, tests and verification | `sis-04/app/`, `sis-04/diagrams/`, `sis-04/report.md` |

<!-- Delete rows you did not use the assistant for; add rows for anything else. The optional
     extension (an existing skill or a read-only MCP server) goes here too, with its permissions. -->

**The assistant wrote, or helped write, tests in `app/`:** yes

The assistant added `src/catalog.test.js`. Its fixed test catalog and expected values come from the
capacity/equipment rules, blocked-room rule, chosen-room booking rule, 120/121-minute boundaries,
touching/overlap rules and INT requirement in the assignment. The expectations are explicit values
from those requirements, not values read back from the implementation.

**Every run pasted in report.md was produced by my code on my machine (or Codespace), unedited:** yes

**Every number in report.md section 7 was measured the way its row says:** yes

**I shared no credentials, keys or private data with any tool:** no

**Everything I submitted, I can explain and defend in class — including filterRooms, checkRoom and
why each module exists:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the line. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
