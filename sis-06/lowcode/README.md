# Google Sheets low-code version

The “SIS 06 - Workshop Seat Request Checker” Google Sheet uses formulas in columns F
(status) and G (result), filled down over the same fictional cases. Input columns are C
(capacity), D (registered seats), and E (requested seats). The decision is inclusive: a request
equal to the remaining capacity is accepted. T7 is two separate formula rows to demonstrate a
repeated check without changing the registered-seat input.

Google Sheets offers CSV export, but no export file was captured: the integrated browser's
download handoff did not provide a file in the workspace after I tried the CSV export route. I
did not create a substitute and call it an export. The actual formula and results are visible in
`../evidence/lowcode-rules.png`, `../evidence/lowcode-output-rule.png`, and
`../evidence/lowcode-demo.png`. I did not publish a link or intentionally add editors, but I could
not verify the spreadsheet's access list; do not treat these screenshots as proof of privacy.

There is no custom script, API, database, booking mutation, or built-in AI. This spreadsheet is
row-oriented rather than a standalone form, so each request is evaluated in a separate row.
