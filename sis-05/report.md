# SIS #05 — Report

**Name:** Mahdi Jafari<br>
**Group:** MON 4PM<br>
**Date:** 2026-12-06

The project is original work created for this SIS with disclosed AI assistance. No Week 10 or Week 11
project files were copied. The reflection in §10 is an AI-written draft, not the student's unaided
reflection; it is disclosed rather than represented as independently written.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Tiny Task Tracker — a local Python CLI that adds, lists, and completes tasks stored in JSON. |
| Language and stack | Python 3.11+, standard library only, `unittest`. |
| Where it comes from (my own / Smart Campus / other: say what) | Own new project for SIS 05; no Week 10/11 files copied. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `fa93ba3` |
| Assistant (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | GPT luna 5.6 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My Windows computer, PowerShell, Python 3.13.14. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/task_tracker.py`: `main()` parses CLI commands and dispatches add/list/done operations. |
| Modules | `project/task_tracker.py`: task operations, JSON persistence, argument parsing, CLI output. |
| Dependencies (and where they are declared) | No third-party dependencies; Python standard library imports are in `project/task_tracker.py`. |
| Tests | `project/tests/test_task_tracker.py`: task operation and persistence tests. |
| Build / run scripts | No build script. Run from `project/` with `python task_tracker.py add "Write report"`, `python task_tracker.py list`, or `python task_tracker.py done 1`. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest discover -s tests -v` | test | yes | pass | Baseline: 2 tests passed; the output is below. |
| `python -m ruff check .` | lint | no | missing | No Ruff configuration or dependency is present; not run. |
| `python -m build` | build | no | missing | There is no package/build configuration; not run. |
| `python task_tracker.py list` | run | yes | not run | Not run at baseline; the final add/list/done smoke run is in §8.3. |

### 2.3 Baseline output

The real output of the baseline test run:

```text
test_add_and_complete_task (test_task_tracker.TaskTrackerTests.test_add_and_complete_task) ... ok
test_save_and_load_tasks (test_task_tracker.TaskTrackerTests.test_save_and_load_tasks) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.012s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Empty and whitespace-only titles were accepted and stored as tasks. | Baseline `project/task_tracker.py:24-26` accepted `title` without validation; the `test_R1_...` test failed before the fix (§8.1). | fact |
| 2 | Invalid JSON was converted to an empty task list; the next add/save could overwrite the existing damaged file. | Baseline `project/task_tracker.py:15-16`; the `test_R2_...` test reproduced the missing error and overwrite before the fix (§8.2). | fact |
| 3 | New IDs used `len(tasks) + 1`, which duplicates an existing ID when valid stored data has a gap. | Baseline `project/task_tracker.py:26`; reproduction with IDs `[1, 3]` printed `[1, 3, 3]`. | fact |
| 4 | No configured lint, type-check, or CI command gives an agent a repeatable static/automated gate. | The baseline project had no linter/build manifest, and `git ls-tree -r --name-only origin/main .github` returned no paths. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A user can add, list, and complete a task from a clean working directory. | Final CLI smoke sequence in §8.3. |
| AC2 | Empty or whitespace-only titles are rejected without changing the task list. | `test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks`. |
| AC3 | Invalid JSON is reported as an error and is not replaced with an empty task list. | `test_R2_preserves_corrupt_file_instead_of_loading_empty_state`. |
| AC4 | Valid task data round-trips through JSON persistence and completion works. | `test_save_and_load_tasks` and `test_add_and_complete_task`. |
| AC5 | The app stays standard-library-only and does not add real credentials or user data to its fixture. | Review `project/` and its import list; no dependency manifest or external service is used. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created for this project. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No; I opened and supplied the file contents to the assistant for the project tasks. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`project/task_tracker.py`, `main()` (baseline lines 51–69) combines command dispatch, storage path
selection, persistence calls, and terminal output. Adding another command would extend this
conditional and mix more CLI work into the same function.

### 4.2 The pattern I evaluated

I evaluated the **Adapter** pattern for persistence. An adapter could wrap the filesystem and let
the app switch storage backends, but the project has one local JSON file and no second backend or
external persistence API.

### 4.3 My decision, before and after

**Decision:** not warranted

Before: `main()` dispatches the three commands and calls the JSON helper functions. After: the
structure is unchanged; I added no abstraction because an adapter would add another type and
indirection without a current second implementation to adapt. The maintainability concern remains
small and bounded by this single-file project.

### 4.4 The acceptance criteria still hold

The real output of the same baseline test command after this decision:

```text
test_add_and_complete_task (test_task_tracker.TaskTrackerTests.test_add_and_complete_task) ... ok
test_save_and_load_tasks (test_task_tracker.TaskTrackerTests.test_save_and_load_tasks) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.005s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The assistant was explicitly limited to reading the baseline source, tests, and agent instructions.
No edit/create/delete tools were used during this review. `git status --short --branch` before and
after was unchanged at commit `6584f4d`; the only listed files were the already-untracked SIS
templates, not project changes.

What you sent, exactly (the assignment prompt and explicit read-only safeguard):

```text
Make sure the assistant cannot modify files. Do not modify files. Have an AI propose risks read-only, verify and score them, fix two, and make a release decision you can defend. Do not invent test results.
```

The answer, pasted unedited:

```text
Potential findings:
1. project/task_tracker.py: add_task accepts empty or whitespace-only titles, so unusable tasks can be stored.
2. project/task_tracker.py: load_tasks returns [] on JSONDecodeError; a later add/save can overwrite the damaged file.
3. project/task_tracker.py: add_task uses len(tasks) + 1, which can duplicate IDs when stored IDs have gaps.
4. project/task_tracker.py: save_tasks writes directly to the destination; interruption during write could leave truncated data.
5. Security possibility: a caller may be able to select an arbitrary storage path and traverse outside the project.
6. Agent-operations possibility: there may be no CI, lint, or type-check gate.
7. Dependency possibility: a dependency may be unpinned.
8. Security possibility: a saved title with terminal control characters may affect terminal output when listed.
These are candidates, not verified claims. Inspect the paths and reproduce behavior before assigning status or scores. No tests were run for this review.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | F1: Empty/whitespace titles are accepted. | correctness | Opened baseline `project/task_tracker.py`; ran the new R1 regression test before the fix. | confirmed | Baseline `add_task` stored the supplied title; the test reported `ValueError not raised` for both cases. |
| 2 | F2: Invalid JSON is treated as an empty list and can then be overwritten. | correctness | Opened baseline `load_tasks`; ran R2 test before the fix. | confirmed | Before fix, `load_tasks` returned `[]`; the subsequent test add/save overwrote the original `{`. |
| 3 | F3: A gap in saved IDs can cause a duplicate ID. | correctness | Opened `add_task`; ran a short Python reproduction with IDs 1 and 3. | confirmed | Output was `[1, 3, 3]`. |
| 4 | F4: A process interruption during direct `write_text` may leave a truncated file. | maintainability | Opened `save_tasks`; no interruption was induced. | plausible | The method writes directly rather than atomically; the failure outcome was not reproduced. |
| 5 | F5: A CLI caller can select an arbitrary path and traverse directories. | security | Opened parser and `main()`. | unsupported | The path is fixed to `Path("tasks.json")`; there is no path argument. |
| 6 | F6: The project has no CI, lint, or type-check gate. | agent operations | Inspected project files and checked tracked `.github` paths. | confirmed | No linter/type checker/build system or CI workflow exists; `AGENTS.md` says so. |
| 7 | F7: Third-party dependencies may be unpinned. | dependency | Inspected imports and project files. | unsupported | There are no third-party dependencies to pin. |
| 8 | F8: A saved title with terminal control characters may affect terminal output. | security | Opened the task-list print statement; did not inject control characters. | plausible | Titles are printed directly; terminal impact was not reproduced. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No title validation → blank task is stored → task list contains an unusable entry. | `project/task_tracker.py` | Baseline `add_task` stored the value; R1 test failed before fix. | confirmed | 3 | 2 | 6 | Reject non-string/blank titles and strip surrounding whitespace. | Student | R1 regression test and full suite. |
| R2 | correctness | JSON decode error is swallowed → app treats damaged data as empty → next save can destroy the recoverable file. | `project/task_tracker.py` | Baseline returned `[]`; R2 test observed overwrite before fix. | confirmed | 3 | 3 | 9 | Raise `TaskDataError` and stop before a save. | Student | R2 regression test asserts an error and unchanged file contents. |
| R3 | correctness | IDs are assigned from list length → sparse valid IDs collide → completing an ID may target the wrong task. | `project/task_tracker.py` | Reproduction with IDs `[1, 3]` produced `[1, 3, 3]`. | confirmed | 2 | 2 | 4 | Assign `max(existing IDs) + 1` or validate IDs before use. | Student | Add a sparse-ID regression test if this feature is next changed. |
| R4 | correctness | `write_text` truncates in place → process stops mid-write → task file may be incomplete. | `project/task_tracker.py` | Direct write is visible in `save_tasks`; interruption was not reproduced. | plausible | 1 | 3 | 3 | Write a temporary sibling file and replace atomically. | Student | Fault-injection test around write/replace before adopting a change. |
| R5 | agent operations | No configured lint/type/CI gate → an agent can introduce issues without automated static/push feedback. | `missing: lint, type-check, and CI checks` | `AGENTS.md` records no such commands; no tracked `.github` workflow. | confirmed | 2 | 2 | 4 | Add a pinned static check and CI after reviewing the dependency/tooling change. | Student | Verify the command locally and on each push. |
| R6 | security | Saved title contains terminal control characters → list output is interpreted by a terminal → a user may be misled by manipulated display. | `project/task_tracker.py` | `main()` prints stored titles directly; control-character impact was not reproduced. | plausible | 1 | 2 | 2 | Escape or remove terminal control characters before printing. | Student | Add a terminal-output test before adopting a sanitizer. |

Likelihood: 1 unlikely, 2 possible, 3 likely. Impact: 1 minor, 2 moderate, 3 serious.

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — score 9. Invalid JSON was silently discarded as an empty list, and the R2 test
   reproduced the overwrite path before the fix; potential loss of all recoverable task data is
   serious.
2. **R1** — score 6. Every empty/whitespace title was accepted before the fix; this is likely from
   CLI input and makes tasks unusable, with moderate impact.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/tests/test_task_tracker.py`; `python -m unittest discover -s tests -v` runs four final tests. |
| 1b | Lint or type check | no | `project/AGENTS.md` states no linter or type checker is configured. |
| 1c | Build or run from a clean copy | yes | CLI add/list/done smoke-tested from a fresh temporary working directory; §8.3. |
| 1d | Pinned dependencies | yes | No third-party dependencies; only the Python standard library is used. |
| 2a | README accurate | yes | README test command and CLI examples match the project; CLI smoke run passed. |
| 2b | Reproducible setup | yes | Python 3.11+ and no package install are required; commands are documented. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` has all seven topics, existing safe commands, and all four forbidden actions. |
| 3a | CI | no | No tracked `.github` workflow or other CI configuration. |
| 3b | Logging an agent can read | yes | CLI prints operation results; Python errors include exception type/message and traceback. |
| 3c | Security safeguards | yes | No external service or dependencies; title validation and JSON parse failure checks are present. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` requires human review and approval before accepting or merging agent-generated changes. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

- **1b:** configure and run a lint or type-check command. Level 1 needs 4/4 rows; the current 3/4
  is only 75%, below the 80% threshold.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

`add_task` now rejects non-string, empty, and whitespace-only titles before mutating the list, and
stores a trimmed title. I kept the change in the existing function; I rejected adding a separate
validation framework because one invariant does not need another abstraction.

The test that fails before the fix:

```text
test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) ... 
  test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) (title="''") ... FAIL
  test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) (title="'   '") ... FAIL
test_add_and_complete_task (test_task_tracker.TaskTrackerTests.test_add_and_complete_task) ... ok
test_save_and_load_tasks (test_task_tracker.TaskTrackerTests.test_save_and_load_tasks) ... ok

======================================================================
FAIL: test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) (title="''")
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\mahdi\OneDrive\Desktop\se-practice-sis05\sis-05\project\tests\test_task_tracker.py", line 14, in test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) (title="'   '")
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\mahdi\OneDrive\Desktop\se-practice-sis05\sis-05\project\tests\test_task_tracker.py", line 14, in test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 3 tests in 0.009s

FAILED (failures=2)
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/task_tracker.py b/sis-05/project/task_tracker.py
@@
-    task = {"id": len(tasks) + 1, "title": title, "done": False}
+    if not isinstance(title, str) or not title.strip():
+        raise ValueError("Task title must not be empty")
+    task = {"id": len(tasks) + 1, "title": title.strip(), "done": False}
diff --git a/sis-05/project/tests/test_task_tracker.py b/sis-05/project/tests/test_task_tracker.py
@@
+    def test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks(self):
+        for title in ("", "   "):
+            with self.subTest(title=repr(title)):
+                tasks = []
+                with self.assertRaises(ValueError):
+                    add_task(tasks, title)
+                self.assertEqual(tasks, [])
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

`load_tasks` now raises `TaskDataError` (a `ValueError`) on invalid JSON instead of returning an empty
list. The CLI stops before saving, preserving the original file. I did not add automatic recovery
or overwrite the file with a default; that would repeat the data-loss failure.

The test that fails before the fix:

```text
test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) ... ok
test_R2_preserves_corrupt_file_instead_of_loading_empty_state (test_task_tracker.TaskTrackerTests.test_R2_preserves_corrupt_file_instead_of_loading_empty_state) ... FAIL
test_add_and_complete_task (test_task_tracker.TaskTrackerTests.test_add_and_complete_task) ... ok
test_save_and_load_tasks (test_task_tracker.TaskTrackerTests.test_save_and_load_tasks) ... ok

======================================================================
FAIL: test_R2_preserves_corrupt_file_instead_of_loading_empty_state (test_task_tracker.TaskTrackerTests.test_R2_preserves_corrupt_file_instead_of_loading_empty_state)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\mahdi\OneDrive\Desktop\se-practice-sis05\sis-05\project\tests\test_task_tracker.py", line 16, in test_R2_preserves_corrupt_file_instead_of_loading_empty_state
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 4 tests in 0.007s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/task_tracker.py b/sis-05/project/task_tracker.py
@@
+class TaskDataError(ValueError):
+    """Raised when the persisted task data cannot be read safely."""
@@
-    except json.JSONDecodeError:
-        return []
+    except json.JSONDecodeError as error:
+        raise TaskDataError("Invalid task data in %s" % path) from error
diff --git a/sis-05/project/tests/test_task_tracker.py b/sis-05/project/tests/test_task_tracker.py
@@
+    def test_R2_preserves_corrupt_file_instead_of_loading_empty_state(self):
+        with tempfile.TemporaryDirectory() as directory:
+            path = Path(directory) / "tasks.json"
+            original = "{"
+            path.write_text(original, encoding="utf-8")
+            with self.assertRaises(ValueError):
+                tasks = load_tasks(path)
+                add_task(tasks, "Recovery task")
+                save_tasks(path, tasks)
+            self.assertEqual(path.read_text(encoding="utf-8"), original)
```

### 8.3 The final checks

The real output of the final test run and other checks:

```text
> python -m unittest discover -s tests -v
test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks (test_task_tracker.TaskTrackerTests.test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks) ... ok
test_R2_preserves_corrupt_file_instead_of_loading_empty_state (test_task_tracker.TaskTrackerTests.test_R2_preserves_corrupt_file_instead_of_loading_empty_state) ... ok
test_add_and_complete_task (test_task_tracker.TaskTrackerTests.test_add_and_complete_task) ... ok
test_save_and_load_tasks (test_task_tracker.TaskTrackerTests.test_save_and_load_tasks) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.008s

OK

> python -m compileall -q task_tracker.py tests
[exit code 0; no output]

> CLI smoke sequence from a new temporary working directory:
python task_tracker.py add "Submit project"
python task_tracker.py list
python task_tracker.py done 1
python task_tracker.py list
Added task 1: Submit project
[ ] 1: Submit project
Completed task 1
[x] 1: Submit project
[
  {
    "id": 1,
    "title": "Submit project",
    "done": true
  }
]
```

Tests and checks I did not run, and why:

No linter, type checker, package build, coverage tool, or CI run was performed: none is configured in
the project, and the repository has no CI workflow. I did not add tooling because that would change
the dependency/toolchain scope and needs a separately reviewed decision.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | R1 rejects both empty and whitespace titles; final four-test suite passes. |
| R2 | 3 | 3 | 9 | 1 | 3 | 3 | R2 raises before save and confirms the corrupt file remains byte-for-byte unchanged. |

**Remaining limitations and trade-offs:**

R3 duplicate IDs, R4 non-atomic writes, and R6 terminal control characters remain unfixed. Valid
JSON with the wrong top-level shape is not schema-validated. An invalid file now produces a Python
exception/traceback rather than a polished CLI message. The project still has no lint/type/CI gate,
so the release is conditional.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add support for deleting a task without reusing an existing ID. |
| Isolation (branch or worktree) | A new branch or separate Git worktree from the reviewed `sis-05` commit; never work directly on `main`. |
| Allowed files | `sis-05/project/task_tracker.py`, `sis-05/project/tests/test_task_tracker.py`, and a narrowly scoped README update. |
| Commands | `python -m unittest discover -s tests -v`; `python -m compileall -q task_tracker.py tests`; a manual CLI smoke run in a temporary directory. |
| Time limit | 20 minutes; stop and report if tests or scope are unclear. |
| Prohibited operations | No secrets or real user data; no production deployment; no destructive command or force push; no dependency changes without human review; no unrelated file edits. |
| Required artifacts | Reviewed diff, change summary, test log, syntax-check result, CLI result, and residual-risk note. |
| Human approval, failure and rollback | Human reviews the complete diff and outputs before accepting or merging. On failure, agent reports the failure and leaves its branch untouched; human decides whether to amend or abandon it. Never merge automatically. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The final four-test `unittest` suite passes, the syntax check exits successfully, and add/list/done
work from a clean temporary directory. R2 fell from 9 to 3 because corrupt JSON now stops before a
save; R1 fell from 6 to 2 because blank titles are rejected. R3 (duplicate IDs) and R4 (interrupted
in-place writes) remain, and the audit is Level 0: a lint/type check is missing, so Level 1 reaches
only 3/4 rows. This is suitable for a local demonstration only, not an unconditional release.
The owner must add and verify a static check, assess atomic writes and ID allocation, and review the
changes before any wider use. No production deployment is authorized.

---

## 10. AI reflection

**Disclosure:** this 200–300-word reflection was generated by the assistant from the recorded
conversation, code, diffs, and command outputs. The assignment asks for the student's own words
without the assistant; this is not that unaided reflection and must not be passed off as one.

Copilot SDK in VS Code, using the model name supplied for this submission, GPT luna 5.6, received
the SIS instructions, the new task-tracker source and tests, the agent guide, the requested
read-only review, and the results of the test and smoke commands. The review's most useful
suggestion was that invalid JSON could be mistaken for an empty list and overwritten on the next
save. The before-fix R2 test confirmed that exact failure, so the implementation now raises an
error and preserves the original bytes. A weaker suggestion was that task IDs could collide. It
was not assumed true: a small reproduction with stored IDs 1 and 3 printed 1, 3, 3, confirming the
case, but that risk was left outside the two required mitigations.

The recorded tests changed the risk scores and the release recommendation: R1 and R2 dropped after
their focused regression tests passed, while the missing lint/type check kept readiness at Level 0
and release at CONDITIONAL. A terminal-output concern remained plausible because control characters
were not injected. The AGENTS.md file made safe commands, project boundaries, and human
approval explicit, but it did not create an actual static-analysis or CI gate. The next improvement
should be a reviewed lint/type-check tool and CI workflow, followed by tests for sparse IDs and
atomic file replacement. A student must rewrite this reflection in their own words after personally
reviewing the work; this disclosure is intentional.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code; 2026-12-06 |
| Exact model | GPT luna 5.6 |
| Prompt (summary) | Read-only risk review requested by the SIS brief; the exact assignment instruction is quoted in §5.1. |
| Output I used | Candidate findings F1–F7 in §5.1; especially blank-title acceptance and silent invalid-JSON fallback. |
| Problems I found in it | The arbitrary-path claim contradicted the fixed `tasks.json` path; the dependency-pinning claim did not apply because there are no third-party dependencies. |
| Changes I made | Verified candidates against files and tests; classified unsupported claims; mitigated R1 and R2. |
| How I verified it | Read-only status was unchanged; inspected source; R1 and R2 failed before their code changes and passed afterward. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code; 2026-12-06 |
| Exact model | GPT luna 5.6 |
| Prompt (summary) | Evaluate one design pattern for the located CLI/persistence coupling, and decide whether it reduces change cost. |
| Output I used | Adapter could isolate persistence, but one local JSON backend and existing storage helper functions do not justify another abstraction. |
| Problems I found in it | An adapter would not by itself separate CLI dispatch from output; applying it now would add indirection without a second backend. |
| Changes I made | No pattern refactor; documented the bounded maintainability issue and the reason for not adding a pattern. |
| How I verified it | Re-ran the two baseline tests after the decision; both passed. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code; 2026-12-06 |
| Exact model | GPT luna 5.6 |
| Prompt (summary) | Implement two minimal, test-first mitigations for the confirmed top risks, without inventing test results. |
| Output I used | Reject blank titles; raise on invalid JSON instead of silently returning an empty list. |
| Problems I found in it | A wider CLI redesign and automatic recovery were unnecessary; automatic recovery could overwrite the damaged file again. |
| Changes I made | Added risk-named regression tests and the small validation/error changes; committed each mitigation separately. |
| How I verified it | Captured each failing pre-fix run, reviewed each diff, then ran the final suite (4 passed), syntax check, and clean-directory CLI smoke. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The final `check_sis.py` run is recorded in `submission.yml`; no FAIL or ERROR is being hidden. |
