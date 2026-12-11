# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | Cursor (prior analysis); Copilot SDK in VS Code (implementation) |
| Assistant model | Grok 4.7 (prior analysis); not displayed (Copilot SDK session) |
| Starting point | week-08 |
| Baseline commit | fcae86c |
| Language (ts or js) | js |
| Vitest version | 5.1.0 |
| Where I ran the tests | Windows PowerShell, Node 24.18.0, inside `sis-04/app` |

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

## 4. Feature extension

### 4.1 Implementation

`src/rooms.js` contains five fictional rooms with their own capacity, equipment, blocked status
and bookings. `filterRooms` requires enough seats and every selected equipment item. Blocked
rooms remain visible in the matching list with a blocked label; `checkRoom` still returns false
for them. When no room matches, the page disables room checking and displays an explanation.
Changing filters or the selected room refreshes the room details and availability result.

### 4.2 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Projector selected; matching rooms have the requested equipment. |
| `evidence/filter-empty.png` | Forty-five attendees produce no matching room and a clear empty-state explanation. |
| `evidence/switch-a.png` | A-101 is checked from 11:00 to 12:00 and is available. |
| `evidence/switch-b.png` | B-214 uses the same times as switch-a and is unavailable due to its own booking. |
| `evidence/narrow.png` | The room finder page at narrow portrait phone width. |

## 5. Refactoring

### 5.1 Module responsibilities

| Module | Responsibility |
| --- | --- |
| `src/rooms.js` | Owns the fictional room catalog, including each room's bookings. |
| `src/booking.js` | Keeps `canBook` Boolean AC1-AC5 rules and adds `checkRoom` for a selected catalog entry. |
| `src/filter.js` | Implements the capacity and all-selected-equipment criteria without UI responsibilities. |
| `src/availability.js` | Parses and formats times and creates explanatory messages from the booking result. |
| `src/app.js` | Connects form inputs to the modules and renders room, empty, booking and result states. |
| `src/booking.test.js`, `src/catalog.test.js` | Exercise the baseline rules and new catalog/filter behavior against a fixed test catalog. |

### 5.2 Design decisions

| Decision | Alternative not taken | Why |
| --- | --- | --- |
| Keep blocked rooms in the results, visibly marked as blocked. | Hide blocked rooms from the results. | Hiding them would conceal valid catalog entries; a visible label explains why a listed room cannot be booked. |
| Store each room's bookings in that room record and pass the selected id to `checkRoom`. | Keep one separate booking list keyed by room id. | A separate list requires repeated id filtering and can accidentally check another room's bookings; room ownership keeps F5 direct. |

### 5.3 Duplicated logic removed

| Before | Change |
| --- | --- |
| `app.js` `bookingsFor()` and `availability.js` separately selected bookings by `roomId` from `SAMPLE_BOOKINGS`. | Bookings now live on their room in `rooms.js`; `checkRoom` passes only that room's bookings to `canBook`. |
| `app.js` `clockNow()` manually padded hours and minutes while `availability.js` already formatted minutes in `clockText()`. | `app.js` now calls the shared `nowClock()` formatter in `availability.js`. |

## 6. Automated tests

### 6.1 Test plan

| IDs | What is verified | Expected result from the requirement |
| --- | --- | --- |
| AC1 | Invalid, reversed, past and out-of-day time ranges. | Rejected. |
| AC2 | Maximum booking duration. | 120 minutes accepted; more than 120 rejected. |
| AC3 | Blocked room booking. | Rejected. |
| AC4 | Existing-booking overlap boundaries. | Touching accepted; overlapping rejected. |
| AC5 | Booking data after an availability check. | Input bookings remain unchanged. |
| F1 | Capacity filter. | Rooms with capacity >= attendees remain. |
| F2 | Multiple equipment filters. | A room must contain all requested equipment. |
| F3 | Blocked room availability. | A blocked room is never available. |
| F4 | No filter matches. | The filter returns an empty list and the UI explains how to adjust filters. |
| F5 | Selected room changes. | The result uses the selected room's own bookings. |
| B1 | Exactly 120 minutes. | `canBook` returns `true`. |
| B2 | 121 minutes. | `canBook` returns `false`. |
| B3 | Request touches a booking. | `canBook` returns `true`. |
| B4 | Request overlaps a booking. | `canBook` returns `false`. |
| B5 | Capacity equals attendees. | The room is included. |
| B6 | Capacity is one below attendees. | The room is excluded. |
| INT | Filter a fixed test catalog, then check a returned room. | `checkRoom` uses the filtered chosen room's bookings. |

### 6.2 Commands run

```text
npx vitest run
npm run build
python tests/check_sis.py
```

### 6.3 Final Vitest run

```text
 RUN  v5.1.0 C:/Users/mahdi/OneDrive/Desktop/se-practice-remote-check/sis-04/app

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  12:46:13
   Duration  235ms (transform 55%, import 24%, worker 11%, tests 10%)
```

## 7. Quality evaluation

| Measure | Original | Final | How obtained |
| --- | --- | --- | --- |
| Automated tests passed / total | 19/19 | 31/31 | `Tests` lines from the baseline output in §1.1 and the final run in §6.3. |
| Duplicated logic locations removed | Two duplicated patterns: booking selection and clock formatting. | Both patterns removed, as listed in §5.3. | Compared the baseline and final `app.js`, `availability.js`, `data.js`, `rooms.js`, and `booking.js` implementations. |
| Code structure | Five source/test files in `app/src`. | Seven source/test files in `app/src`, with separate rooms, booking, filtering, availability, UI and test responsibilities. | `git ls-tree -r --name-only fcae86c sis-04/app/src` for the baseline and the final `git ls-files sis-04/app/src` list. |
| Remaining limitation | Three rooms with bookings held in a separate in-memory list. | Fictional static data only; there are no live room updates or persistent bookings. | Inspected the baseline `data.js` and final `rooms.js`; this is also required by the no-API/no-database scope. |

## 8. AI evidence appendix

### 8.1 Prior analysis and plan

**Tool and model:** Cursor, Grok 4.7 (recorded in the previous SIS #04 analysis; exact date not recorded).

**Date:** Not recorded in the existing analysis.

**Purpose:** Identify baseline maintainability risks and plan safe, incremental changes.

**Problems found:** The separate booking list and duplicate booking selection could make F5 use the wrong room's data.

**Changes made:** Kept the plan incremental, then placed bookings on each room and added a `checkRoom` adapter.

**Verified by:** Re-read the baseline files and verified the final selected-room tests in `catalog.test.js`.

Prompt as sent (the complete context message is preserved in §2.2):

```text
Please give me: (1) maintainability risks in this code, each with a file or function and the evidence you
see, and (2) a plan of small steps to reach the new requirements without breaking AC1-AC6. Plan only - no
code yet, and do not rewrite App: I will apply one change at a time and run the suite after each.
```

Output used:

```text
The risk table identified split room/booking data, duplicated booking checks and a page-level UI with no
filter function. The numbered plan was to attach bookings to catalog rooms, test filters and the selected
room's check, then separate the UI and remove duplicated clock and booking-selection logic.
```

### 8.2 Feature implementation and verification

**Tool and model:** Copilot SDK in VS Code; model not displayed.

**Date:** 2026-12-10.

**Purpose:** Complete the room catalog, filtering, selected-room availability, refactoring and tests.

**Problems found:** The existing page still imported the old three-room data and had no capacity/equipment inputs; the SIS checker confirmed the UI and feature tests were missing.

**Changes made:** Added a responsive filter UI, modular room/filter/booking logic, a fixed test catalog, 12 new tests, diagrams and five browser screenshots.

**Verified by:** `npx vitest run` reported 31/31; `npm run build` succeeded; browser checks showed A-101 available and B-214 unavailable for the same interval.

Prompt as sent:

```text
i need to finish this sis 4 please help me with it. complete parts of its not and give me the pr line to give to teacher
please the folder is in code base see if its correct .:
```

Output used:

```text
The implementation adds five rooms, all-selected-equipment filtering and a selected-room availability
check. The fixed-catalog tests cover F1-F5, B1-B6 and INT; all 31 tests passed, and the production build
completed successfully.
```

### 8.3 Declaration details cross-check

**Tool and model:** Copilot SDK in VS Code; model not displayed.

**Date:** 2026-12-10.

**Purpose:** Use the student's request to look up existing declaration details rather than guess identity or group information.

**Problems found:** The reply asked to consult prior files for the group, while the exchange and reflection fields were left blank.

**Changes made:** Used the SIS #08 record for the name, student ID, GitHub login, group and prior Cursor/Grok disclosure; did not invent the student's reflection.

**Verified by:** `Week_08/week-08/submission.yml`, `Week_08/week-08/lab-report.md` and `Week_08/week-08/AI_USAGE.md`.

Prompt as sent:

```text
The app and tests are working, but I need your own details to finish the declaration/report without inventing anything.
Please provide the required identity fields, confirm the prior assistant/model already written in the report, and paste
the required reflection and any actual AI exchange records you have. If you do not have prior exchanges, say so and I
will leave those incomplete rather than fabricate them. If you do not have prior exchanges, say so and I will leave those incomplete rather than fabricate them.
```

Output used:

```text
I found the student's previous submission record in Week_08, including group CSCI-2208 and the prior
Cursor/Grok 4.7 disclosure. The response left reflection and extra exchange records empty, so they remain
unclaimed instead of being fabricated.
```

## 9. Checker results

`python tests/check_sis.py` (run after removing generated `node_modules/`):

```text
SIS #04 - the room catalog, the refactoring, the tests, the report

PASS   A1   project in app/: package.json, src/booking with canBook                     app/src/booking.js, canBook
PASS   A2   src/rooms: ROOMS with 4+ rooms, every field                                 5 rooms, every field
PASS   A3   src/filter: filterRooms reads capacity and equipment                        filterRooms reads capacity and equipment
PASS   A4   checkRoom in src/booking reuses canBook with the chosen room                checkRoom reuses canBook
PASS   A5   the UI imports the rules and holds no room data or rule of its own          UI in 2 file(s), rules imported
PASS   A6   canBook still enforces AC1-AC5                                              AC1-AC5 rules in place
PASS   A7   clean and in scope: no node_modules, .env, network, storage, login          clean, nothing out of scope
PASS   A8   app/README.md: setup, run and test commands                                 app/README.md
PASS   S1   test files import vitest and the real modules                               2 test file(s)
PASS   S2   nothing mocked, skipped, focused or table-driven                            every test runs
PASS   S3   10 tests or more                                                            31 tests
PASS   S4   regression tests AC1-AC5                                                    AC1-AC5 each have a test
PASS   S5   feature tests F1-F5 on filterRooms / checkRoom                              F1-F5 each have a test
PASS   S6   boundary tests B1-B6                                                        B1-B6 each have a test
PASS   S7   an INT integration or UI behaviour test                                     integration test present
PASS   D1   diagrams/before.puml and after.puml are PlantUML                            two PlantUML diagrams
PASS   D2   after.puml names rooms, booking, filter and the UI, and differs             the four parts are named
PASS   E1   evidence: filter-match and filter-empty                                     evidence/filter-match.png, evidence/filter-empty.png
PASS   E2   evidence: switch-a and switch-b                                             evidence/switch-a.png, evidence/switch-b.png
PASS   E3   evidence: narrow (portrait), five distinct screenshots                      evidence/narrow.png, 469x1825
PASS   R1   report 1.1: the baseline run                                                19 passed (19)
PASS   R2   report 6.3: the final run, all passing, same tests                          31 passed (31)
PASS   R3   report 7: tests passed / total match the two runs                           19/19 -> 31/31, as the runs show
PASS   L1   report 1: assistant, model, starting point, baseline commit                 setup recorded, starting from week-08
PASS   L2   report 2: repository map and the context as sent                            map and context recorded
PASS   L3   report 3.1: three or more risks, each with a file or function               4 risks, each located
PASS   L4   report 3.2-3.3: a plan of 6 steps, a suggestion rejected  plan of 6 steps, a suggestion rejected
PASS   L5   report 4.2: what each screenshot shows                                      all five screenshots described
PASS   L6   report 5: responsibilities, two design decisions, duplication               6 modules, 2 decisions, 2 duplicate(s) removed
PASS   L7   report 6.1-6.2: the test plan and the commands                              every required ID planned, commands recorded
PASS   L8   report 7: the quality table, with how each measure was obtained             four measures, each with how it was obtained
PASS   L9   report 8: three or more AI exchanges, every field                           3 complete exchanges
FAIL   L10  report 10: reflection of 200-300 words                                      section 10 has 25 words, the brief asks for 200-300
------------------------------------------------------------------------------
SUMMARY pass=32 fail=1 error=0   (33 checks)
```

The only remaining checker failure is L10: the required 200–300 word reflection must be written
by the student. I have not supplied or fabricated it.

## 10. Reflection

Pending: the student must provide a personal 200–300-word reflection answering the five questions in
README.md §11. It has not been drafted by AI.
