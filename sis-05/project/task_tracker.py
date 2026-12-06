"""A small command-line task tracker backed by a local JSON file."""

import argparse
import json
from pathlib import Path


class TaskDataError(ValueError):
    """Raised when the persisted task data cannot be read safely."""


def load_tasks(path):
    """Load tasks, returning an empty list when no file exists."""
    path = Path(path)
    if not path.exists():
        return []
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise TaskDataError("Invalid task data in %s" % path) from error


def save_tasks(path, tasks):
    """Write all tasks to a JSON file."""
    Path(path).write_text(json.dumps(tasks, indent=2) + "\n", encoding="utf-8")


def add_task(tasks, title):
    """Append a task and return it."""
    if not isinstance(title, str) or not title.strip():
        raise ValueError("Task title must not be empty")
    task = {"id": len(tasks) + 1, "title": title.strip(), "done": False}
    tasks.append(task)
    return task


def complete_task(tasks, task_id):
    """Mark the task with task_id complete."""
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
            return task
    raise ValueError("No task with id %d" % task_id)


def build_parser():
    parser = argparse.ArgumentParser(description="Manage a local task list.")
    commands = parser.add_subparsers(dest="command", required=True)
    add = commands.add_parser("add", help="add a task")
    add.add_argument("title")
    commands.add_parser("list", help="list tasks")
    done = commands.add_parser("done", help="complete a task")
    done.add_argument("task_id", type=int)
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    path = Path("tasks.json")
    tasks = load_tasks(path)

    if args.command == "add":
        task = add_task(tasks, args.title)
        save_tasks(path, tasks)
        print("Added task %d: %s" % (task["id"], task["title"]))
    elif args.command == "list":
        for task in tasks:
            state = "x" if task["done"] else " "
            print("[%s] %d: %s" % (state, task["id"], task["title"]))
    elif args.command == "done":
        task = complete_task(tasks, args.task_id)
        save_tasks(path, tasks)
        print("Completed task %d" % task["id"])


if __name__ == "__main__":
    main()
