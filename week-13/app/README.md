# Smart Campus Availability Checker

This is a fictional, local-only room availability checker. It does not create or
save bookings and does not connect to campus services.

## Setup

Install the locked development dependencies from this directory:

```text
npm ci
```

## Tests

Run the Vitest suite from this directory:

```text
npm test
```

To preview the interface locally, run `python -m http.server 8765` here and open
`http://localhost:8765/src/index.html`.
