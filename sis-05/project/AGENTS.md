# Agent instructions

## Purpose

Tiny Task Tracker is a local command-line app for adding, listing, and completing tasks saved as JSON.

## Architecture

- `task_tracker.py` contains JSON storage helpers, task operations, argument parsing, and CLI dispatch.
- `tests/test_task_tracker.py` tests task operations and persistence with temporary files.
- `README.md` documents setup and use.

## Setup

Use Python 3.11 or newer. The project has no third-party runtime or development dependencies.
Run commands from this directory.

## Safe commands

- Tests: `python -m unittest discover -s tests -v`
- Run: `python task_tracker.py list`
- Syntax check: `python -m compileall -q task_tracker.py tests`
- No linter, type checker, or build system is configured; do not claim those checks ran.

## Coding conventions

Use the Python standard library, four-space indentation, descriptive snake_case names, and small
functions. Keep task behavior testable without invoking the CLI. Use UTF-8 for text files.

## Test expectations

Add or update focused `unittest` cases for behavior changes. Run the full test command above after
each code change and report failures instead of hiding them.

## Forbidden actions

- Never add or commit secrets, credentials, tokens, passwords, or real personal data.
- Never deploy or publish to a production environment.
- Never run destructive commands, including recursive deletion, force pushes, or hard resets.
- Never change dependencies without explaining the need and obtaining human review.

Review every diff and get human approval before accepting or merging agent-generated changes.
