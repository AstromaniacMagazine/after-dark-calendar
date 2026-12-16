# Release handoff
2026-12-16 • Version 1.2.1 • Released from codex/version-1-2-1 (785f8c8) via PR #34 into main (a6d0970).
1.2 was deployed via PR #33 and verified on the live magazine page with two targets. The host HTML retained 1.12-20261201a. Automatic approval review hit a usage limit during the editor check.
Scope for 1.2.1 includes a local searchable deep-sky catalogue, four matching suggestions, compact mobile-safe picker and chart buttons, short months, Today, data and performance checks, publication and verification. Forecast simplification is a proposal only.
Preserve unrelated apps/, mobile workflow, AfterDarkCalendar.NINA/ and social-posters/.

## Progress
- Added the on-demand OpenNGC search dataset (12,951 rows, 110 Messier numbers), pinned rebuild script, CC BY-SA 4.0 attribution and catalogue validation. Search supports common names, Messier, NGC and IC identifiers. The chart menu opens with the four Tonight suggestions, includes removal controls and shares the two-target limit with the card buttons. The Moon is always tracked. Planets use time-dependent positions.
- Anchored the picker to its chart, isolated its touch and keyboard events and deferred forecast redraw while open. Tightened the calendar row and forecast fit for short months, clamped expanded panels to the grid and changed cross-month Today to clear overlays. Preserved the existing forecast metrics pending editorial choice.
- Verified 20 months / 610 days and refreshed USNO comparisons of the 54 Moon phases and seven seasons/apsides for December 2026 and 2027. The astronomy suite includes 5,406 target-altitude comparisons. Forecast, Today, mobile navigation, release, layout and highlight image tests passed. Cross-origin inline tests passed with simulated keyboard resize and a delayed forecast. Browser tests use virtual viewports.
- The first Firefox mobile run lost the picker during a month transition. Rerun passed. Guarded carousel settling while a picker is open.

## Publication and final verification

- All 16 chart scenarios passed in Chrome, Edge, Firefox and WebKit at 320, 390, 768 and 1440 CSS pixels. All four 3840 × 2630 full-page snapshots were byte-checked in the sibling Snapshots folder. Standalone privacy audit passed with no location calls before selection, no cookies, broken images or page errors. This does not certify host-wide consent behavior.
- GitHub Calendar integrity 49916147477 and Pages deployment 49916146347 succeeded. Verified the public scripts, CSS, index and 12,951-row catalogue against local copies. An initial GitHub error on the JSON request cleared on retry. The published assets passed cross-origin embed testing at 390 and 1440 px.
- The live magazine page displayed version 1.2.1 with a self-referencing canonical URL. Tested London coordinates, matched the four suggestions, searched Messier 104, added Andromeda from Tonight and confirmed the two-target chart and disabled additional buttons.
- Release complete. The Squarespace editor requested sign-in. Optional cache refresh for clients retaining the older loader: in the existing Code Block change only 1.12-20261201a to 1.2.1-20261216b and save. The unmodified host URL already served the verified new calendar.
- Local Git reports a pre-existing packed-refs.lock during maintenance. The release commit and remote merge were verified. Unrelated app files are untouched.
