# Tiny Task Tracker

A small Python command-line task tracker that stores tasks in a local JSON file.

## Requirements

- Python 3.11 or newer
- No third-party dependencies

## Run

From this directory:

```powershell
python task_tracker.py add "Write report"
python task_tracker.py list
python task_tracker.py done 1
```

Tasks are stored in `tasks.json` in the current working directory. The file is created when a task
is added.

## Test

```powershell
python -m unittest discover -s tests -v
```
