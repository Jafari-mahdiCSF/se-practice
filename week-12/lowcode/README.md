# Low-code availability prototype

The user confirmed that no free low-code builder account is accessible for this submission, and
there is no local spreadsheet engine available to run workbook formulas. I did not sign in, request
credentials, or claim a platform run.

`availability-prototype.xlsx` is an offline, importable spreadsheet prototype with:

- Checker inputs for start, whole-minute duration, room-blocked yes/no, and current time.
- Fixed read-only B1/B2 booking rows.
- Spreadsheet formulas for the ordered reason-code rules, boolean result, and message.
- A T1-T8 sheet containing the fixed cases and formulas for T1-T7.

This file was generated as a portability aid; it is **not an export from a free builder** and its
formulas were not evaluated by Excel, Google Sheets, or LibreOffice. T1-T8 are therefore `NOT RUN`
for the low-code side. The workbook is not represented as a verified second implementation. No
low-code screenshot or account-specific security review is available.

To complete a real builder run later, import this workbook into a free spreadsheet builder, inspect
the formulas and validation, recalculate T1-T8, and capture the resulting builder screenshots.
