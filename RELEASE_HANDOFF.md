# Release handoff

Updated 2026-12-16 · Target 1.2 · Branch `codex/version-1-2` from `0d034cf`.

## State
- Confirmed main, GitHub Pages and the live Squarespace block still serve release 1.12 (key `1.12-20261201a`). Release 1.2 has not yet been published.
- Inspected chart, target catalogue, mobile conventions and release tooling. Leave the unrelated untracked apps/, mobile workflow, AfterDarkCalendar.NINA/ and social-posters/ untouched.
- A previous host consent audit raised concerns about site-wide tracking. Calendar tests cannot certify host compliance.

## Progress
- Added the dual-target selector, local time axis, J2000 rotation, holiday artwork and metadata. New key 1.2-20261216a. Added 47 events across all 2027 months plus December 2026 additions. Compared 54 phases and seven seasons/apsides with live USNO records. Verified eclipse catalogue and IMO dates, corrected the Quadrantid peak. First calendar validation and reference astronomy checks passed.

- All 16 comparison scenarios passed in Chrome, Edge, Firefox and WebKit at 320, 390, 768 and 1440 CSS pixels. Emulated viewports and touch, not a physical-device lab. Confirmed target order, two-target cap, search, colours, unchecking, below-horizon logic, month persistence and holiday dates. Validated 5,406 altitude samples above 10° against independent precession and spherical calculations within 0.12°. DST, USNO rise/set, JPL lunar position and polar cases passed.
- Passed mobile interaction suite (475 ms local ready), release checks (14 months, 320–768 px, inline loader), layout/forecast controls, Today navigation, 20-month data integrity and image audits. First-visit standalone audit had no cookies, failed images, location requests or script errors. Data validation now rejects non-string target names and mismatched shower times. Fixed the Pollux entry surfaced by snapshot inspection and the Perseid audit range encoding. Added whole-file PNG checks for streamed drives.

## Remaining
Finish checking the four revised snapshots and final test run, commit, push and merge, verify deployment, then update the inline key and check the live Squarespace calendar.
