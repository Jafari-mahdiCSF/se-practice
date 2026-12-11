# Workshop Seat Request Checker — code version

This is a static HTML/JavaScript implementation. Validation, the pure decision rule, and
user-facing output are in separate files under `src/`. It uses no third-party packages.

From `sis-06/`, run the automated cases:

```text
node --test tests/seat-checker.test.js
```

To run the UI, open a terminal in `sis-06/code/` and start Python's built-in static server:

```text
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Stop the server with Ctrl+C.
