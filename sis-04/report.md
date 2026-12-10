# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | Cursor |
| Assistant model | Grok 4.7 |
| Starting point | week-08 |
| Baseline commit | fcae86c |
| Language (ts or js) | js |
| Vitest version | 5.1.0 |
| Where I ran the tests | Windows 11, Git Bash, Node 24.18.0, inside `sis-04/app` |

### 1.1 Baseline run

The starting point is my Practice #08 `app/`, brought in unchanged with
`git checkout week-08 -- week-08/app` and `git mv week-08/app sis-04/app`. This is the real output of
`npx vitest run` before any edit:

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/sis-04/app

 ✓ src/booking.test.js (19 tests) 6ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  17:36:12
   Duration  206ms (transform 54%, import 25%, tests 11%, worker 10%)
```

## 2. Context for the assistant

### 2.1 Repository map

```text
sis-04/app/index.html        the page shell: room select, three time inputs, check button, result box, bookings list
sis-04/app/src/app.js        wiring only: reads the form, calls availability.js, renders what comes back
sis-04/app/src/availability.js  parses HH:MM, formats minutes, builds the Available/Unavailable message
sis-04/app/src/booking.js    canBook({ start, end, now, blocked, bookings }) - the AC1-AC5 rules, 10 lines
sis-04/app/src/booking.test.js  19 Vitest tests (T01-T14, X1, X2, BUG-A, BUG-B, AC5)
sis-04/app/src/data.js       ROOMS (3 rooms, no capacity or equipment) and SAMPLE_BOOKINGS (roomId, start, end)
sis-04/app/styles.css        the visual layer, one media query at 700px
sis-04/app/package.json      type module, vitest only; no dev server script yet
```

### 2.2 The context message as sent

```text
Map of the project (all paths under sis-04/app):
- index.html: the page shell. One room <select id="room">, three <input type="time"> fields (now, start, end), a "Check availability" button, a result box and a bookings list.
- src/app.js: wiring only. currentRoom(), bookingsFor(roomId), clockNow(), readRequest(), renderRooms(), renderBookings(), showDecision(decision).
- src/availability.js: parseClock(text), clockText(minutes), decideAvailability(request) - it builds the Available/Unavailable message and repeats the rule checks.
- src/booking.js: canBook({ start, end, now, blocked, bookings }) - the single rule function, 10 lines, unchanged since Practice #07.
- src/data.js: ROOMS = [{ id, name, blocked, note }] with 3 rooms, and SAMPLE_BOOKINGS = [{ roomId, start, end }].
- src/booking.test.js: 19 tests, all green at the baseline commit.

Requirements that must stay true (AC1-AC6):
AC1 Reject start >= end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

New requirements (F1-F5): a catalog of at least four fictional rooms, each with id, name, capacity,
equipment list, blocked status and its own bookings.
F1 Capacity filter: capacity >= requested attendees.
F2 Equipment filter: the room must have ALL selected equipment, not some.
F3 A blocked room is never reported available.
F4 A clear empty state when no rooms match.
F5 Changing the selected room refreshes the result, and the check uses that room's bookings.

Constraints: no login, no payments, no live APIs, no database, no browser storage. Fictional data only.
The fixed layout is src/rooms.js with ROOMS, src/filter.js with filterRooms(rooms, { attendees, equipment }),
src/booking.js with canBook unchanged plus checkRoom(rooms, roomId, { start, end, now }), and the UI imports
those and holds no rule of its own.

Please give me: (1) maintainability risks in this code, each with a file or function and the evidence you
see, and (2) a plan of small steps to reach the new requirements without breaking AC1-AC6. Plan only - no
code yet, and do not rewrite App: I will apply one change at a time and run the suite after each.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | A room's bookings live in a second list keyed by `roomId`, so availability data and room data can disagree | `src/data.js` + `src/app.js` `bookingsFor()` | `data.js` holds `ROOMS` (id, name, blocked, note) and `SAMPLE_BOOKINGS` (`roomId`, start, end) separately; `app.js` re-filters by `booking.roomId === roomId` on every render, and `availability.js` filters `request.bookings` by `room.id` a second time. Adding capacity and equipment to a room means a new field in one structure and a matching id in another, which is exactly how F5 ("the check uses THAT room's bookings") breaks | High |
| 2 | The booking rules exist twice: `canBook` enforces them, and `decideAvailability` re-checks them only to choose a message | `src/availability.js` `decideAvailability()` | The function repeats `end - start > MAX_BOOKING_MINUTES` (line with `MAX_BOOKING_MINUTES = 120`) and its own overlap loop `start < booking.end && end > booking.start` after `canBook` has already returned false. Two copies of AC2/AC4 means a future change to either rule can silently disagree with the other | High |
| 3 | The page owns room selection, the whole form and the rendering in one 136-line file, so a filter has nowhere to live | `src/app.js` (whole file) | `renderRooms()` writes `<option>` elements straight from `ROOMS` once at load, and there is no function that takes a criteria object. F1/F2/F4 need a list that can shrink and an empty branch; adding them in place would put capacity and equipment comparisons inside the page, which A5 forbids | High |
| 4 | Clock formatting is duplicated and the UI has no dev-server or build script | `src/app.js` `clockNow()`; `src/availability.js` `clockText()`; `app/package.json` | `clockNow()` builds `HH:MM` by hand with `padStart` while `clockText()` already does the same job in `availability.js`; `package.json` has only `"test": "vitest run"`, so the screenshots in §4.2 cannot be taken with `npm run dev` until a Vite script and dependency are added | Medium |

### 3.2 Improvement plan — before editing

1. Add Vite and the `dev`/`build`/`preview` scripts, start the page, and take a screenshot of the week-08
   UI as it is, so the before/after diagrams describe something I have seen.
2. Create `src/rooms.js` with the `Room` shape (`id`, `name`, `capacity`, `equipment`, `blocked`,
   `bookings`) and five fictional rooms whose bookings are attached to the room, then point the existing
   page at it and re-run the suite (19/19 must stay green).
3. Write the F1/F2/B5/B6 tests against a fixed catalog inside the test file, watch them fail, then add
   `src/filter.js` with `filterRooms`.
4. Write the F3/F5/INT tests, watch them fail, then add `checkRoom` to `src/booking.js` and stop passing
   `SAMPLE_BOOKINGS` from the page.
5. Replace the single room `<select>` with the filter form, the matched-room list and the empty state;
   re-run the check when the room changes (F5) and keep the bookings panel reading the chosen room.
6. Remove the duplicated clock and booking-filter code, draw `before.puml` and `after.puml`, and run the
   full suite after every move.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| Let `canBook` return a result object such as `{ ok, reason }` so the page can print the cause, and have `checkRoom` pass the reason to the UI | Rejected | `canBook` is fixed by §7 as the Boolean function from Practice #07/#08, and B1-B4 assert `toBe(true)` / `toBe(false)` on it; changing its return type would break four boundary tests and the AC1-AC5 regression titles. The reason text stays in `src/availability.js`, which calls `checkRoom` and explains the answer without owning a rule. |
