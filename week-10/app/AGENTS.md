# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A plain JavaScript/Vite page that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.js` (`canBook`); availability decisions
are in `src/availability.js`, with page wiring in `src/app.js`.

Use one fictional room and fictional bookings only; never use real names or timetable data.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps; allow bookings that only touch at endpoints.
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Preserve clear, responsive UI feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Tests: `npm test`

## You may

- Edit any file in the project.
- Add packages when a task needs them.
- Do not add login, databases, external APIs, or secrets. Use fictional data only.

## Before you finish

- Make sure the page still loads.
- Run `npm test`; all tests must pass before acceptance. Do not deploy or publish this class project.
