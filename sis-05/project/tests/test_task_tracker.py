import json
import tempfile
import unittest
from pathlib import Path

from task_tracker import add_task, complete_task, load_tasks, save_tasks


class TaskTrackerTests(unittest.TestCase):
    def test_R1_rejects_empty_or_whitespace_title_without_mutating_tasks(self):
        for title in ("", "   "):
            with self.subTest(title=repr(title)):
                tasks = []
                with self.assertRaises(ValueError):
                    add_task(tasks, title)
                self.assertEqual(tasks, [])

    def test_add_and_complete_task(self):
        tasks = []
        added = add_task(tasks, "Write report")

        self.assertEqual(added, {"id": 1, "title": "Write report", "done": False})
        completed = complete_task(tasks, 1)
        self.assertTrue(completed["done"])

    def test_save_and_load_tasks(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "tasks.json"
            save_tasks(path, [{"id": 1, "title": "Write report", "done": False}])
            self.assertEqual(load_tasks(path), [{"id": 1, "title": "Write report", "done": False}])


if __name__ == "__main__":
    unittest.main()
