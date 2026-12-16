# Release handoff
2026-12-16 • 1.2.1 • codex/version-1-2-1 from 3e3e18d
1.2 was deployed via PR #33 and verified on the live magazine page with two targets. The host HTML retained 1.12-20261201a. Automatic approval review hit a usage limit during the editor check.
Scope for 1.2.1 includes a local searchable deep-sky catalogue, four matching suggestions, compact mobile-safe picker and chart buttons, short months, Today, data and performance checks, publication and verification. Forecast simplification is a proposal only.
Preserve unrelated apps/, mobile workflow, AfterDarkCalendar.NINA/ and social-posters/. No 1.2.1 deployment yet.

## Progress
- Added the on-demand OpenNGC search dataset (12,951 rows, 110 Messier numbers), pinned rebuild script, CC BY-SA 4.0 attribution and catalogue validation. Search supports common names, Messier, NGC and IC identifiers. The chart menu opens with the four Tonight suggestions, includes removal controls and shares the two-target limit with the card buttons. The Moon is always tracked. Planets use time-dependent positions.
- Anchored the picker to its chart, isolated its touch and keyboard events and deferred forecast redraw while open. Tightened the calendar row and forecast fit for short months, clamped expanded panels to the grid and changed cross-month Today to clear overlays. Preserved the existing forecast metrics pending editorial choice.
- Verified 20 months / 610 days and refreshed USNO comparisons of the 54 Moon phases and seven seasons/apsides for December 2026 and 2027. The astronomy suite includes 5,406 target-altitude comparisons. Forecast, Today, mobile navigation, release, layout and highlight image tests passed. Cross-origin inline tests passed with simulated keyboard resize and a delayed forecast. Browser tests use virtual viewports.
- The first Firefox mobile run lost the picker during a month transition. Rerun passed. Guarded carousel settling while a picker is open. Final checks in progress.

## Remaining
Finish the four-engine test matrix and verify theme captures. Publish the reviewed files through a GitHub PR, verify Pages including public catalogue CORS and the magazine page. Target Squarespace loader key 1.2.1-20261216b. Preserve the container and fallback.
