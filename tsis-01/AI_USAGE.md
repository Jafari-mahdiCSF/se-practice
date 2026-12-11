# AI Usage Disclosure — TSIS #01

AI use is required by the course. The author remains responsible for the accuracy, testing and
integrity of every claim and line of code. The exact first Lovable prompt/output record is in
`ai-evidence.md` Exchange 1; the read-only Copilot review is recorded in Exchange 2, and the
planning, testing, debugging and refactoring sessions are Exchanges 3–6. Two commitments are still
outstanding and are declared as such in `submission.yml`: the author's own translation review and
the user test with a classmate.

| Tool / platform | Exact model / plan | Used for | Files or work affected |
| --- | --- | --- | --- |
| Lovable | Free plan/free tokens, confirmed by the author; exact model not displayed | Generated the initial portfolio source | Initial source snapshot preserved at commit `249d91a`; original prompt and output record in `ai-evidence.md` |
| Copilot SDK in VS Code | Exact model not displayed | Requirements/design assistance, static-host migration, translation drafts, contact form, tests, documentation and read-only review | `report.md`, `site/`, `ai-evidence.md`, this disclosure |
| Bun package manager | Not an AI model | Installed existing declared dependencies and fixed two transitive audit advisories within allowed ranges | `site/bun.lock` |

## Author confirmation

- **I used only free plans and free tokens; I bought no subscription, host or domain:** yes — Lovable free plan, Cloudflare Pages free plan, no paid tier anywhere.
- **Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes — the biography, skills, education and links come from the content module I supplied; the unbuilt JobMatch idea is labelled as a concept.
- **No student ID, home address, phone number, grades or documents are published:** yes — the checker's W3 scan finds no student ID or phone number in `site/`.
- **I have permission for every photo or detail about another person on the site:** yes — the page contains no other person's photo or detail.
- **I reviewed every translation myself; automated translation only assisted:** no — the English, Russian and Kazakh strings were drafted by the assistant; the author's own three-language review has not been completed, which is why §6.2 and `submission.yml` say so instead of claiming a review that did not happen.
- **I verified every important finding of the AI review before acting on it:** yes — §8.4 records which findings were accepted, which were corrected and which were rejected, with the file each one pointed at.
- **The requirements, privacy decisions, design decisions, test verdicts and reflection are my own judgement:** yes — §2, §3.3, §4.4, §7 and §10 are written from my own decisions, not copied from the assistant.
- **Every prompt/response is genuine and every test result in the report was observed:** yes — Exchanges 1–6 in `ai-evidence.md` record the prompts I sent and the responses I received, and every test row in §7.2 and every number in §7.3 comes from a run whose output is quoted or logged.
- **No credentials of any kind are anywhere in `tsis-01/`:** yes — `tests/check_tsis.py` W2 passes on the final tree; `site/node_modules/` and every `.env` file are absent.

**Anything I accepted from AI without fully understanding it:** the generated shadcn/ui component
tree under `site/src/components/ui/` and the `@lovable.dev/vite-tanstack-config` build wrapper were
accepted as generated code and are not something I could rewrite line by line; I read and can
explain every file that the report or the tests actually depend on (`src/components/portfolio/`,
`src/content/`, `contactValidation.ts`, `index.html`, `vite.config.ts`).

**Signed:** Mahdi Jafari
**Date:** 2026-12-11
