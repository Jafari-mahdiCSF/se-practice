# Agent instructions

## Purpose

This is a fictional Smart Campus availability checker for Room A-101. It reports whether a proposed
time is available; it does not create, confirm, or persist bookings.

## Architecture

- `src/booking.js` contains the deterministic, presentation-independent availability rules.
- `src/availability.js` parses inputs, calls the rules, and creates the user-facing decision.
- `src/app.js` reads controls and renders results; `src/data.js` contains fixed fictional bookings.
- `src/index.html` and `styles.css` provide the interface.

## Setup

Use Node.js and npm. From this directory, run `npm ci` to install the locked development dependencies.
No account, connector, server-side service, or real campus data is required.

## Safe commands

- Tests: `npm test`
- Local preview: `python -m http.server 8765` from this directory, then open
  `http://localhost:8765/src/index.html`.
- Dependency inspection: `npm audit --omit=dev` (the app has no runtime dependencies).

Do not run a production deployment command. Preview only on localhost.

## Conventions

- Keep all data fictional and local.
- Keep booking rules deterministic and separate from DOM code.
- Use the exact reason codes and precedence in the Week 12 contract.
- Render user-facing values with safe text APIs such as `textContent`.
- Keep booking inputs unchanged; do not add persistence or network calls.
- Add focused Vitest cases for behavior changes and report observed results honestly.

## Tests

Run `npm test` after changing code. The suite includes the Week 11 helper tests and the Week 12
contract cases. Do not describe a test as passing unless it was run.

## Forbidden actions

- Never add, print, or commit secrets, credentials, tokens, or personal data.
- Never deploy to production or publish this project.
- Never run destructive commands or remove files outside the explicitly requested scope.
- Never add, remove, or upgrade dependencies without reviewing and documenting the change first.
