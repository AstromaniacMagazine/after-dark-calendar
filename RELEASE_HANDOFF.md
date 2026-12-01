# Release handoff

Updated: 2026-12-01
Target: After Dark Calendar 1.12
Working branch: `codex/version-1-12`, based on `main` merge commit `2b96167` (1.11).

## Scope

Clean the Tonight target cards of visible image-credit text using suitable imagery and compact source records; improve first load and month-transition smoothness; give the Squarespace Code Block a contrasting shade for each theme; recheck astronomy data, recommendations, SEO and device performance; publish to GitHub Pages and the magazine page.

## External state and carry-over

- Direct HTTP checks on 1 December show GitHub Pages serves 1.11 (`1.11-20261129a`), while the live Squarespace page still loads `squarespace-inline.js?v=1.10-20261123a`. Do not claim that 1.11 or 1.12 is live on Squarespace until the embed key is updated and verified there.
- The 1.11 release is merged in PR #31 (`2b96167`); its data, browser, forecast, astronomy and snapshot checks were recorded in the previous handoff and README.
- Untracked `AfterDarkCalendar.NINA/` and `social-posters/` are unrelated; leave them untouched.

## Progress

- Reviewed target-card credit markup, image mapping, month loading and theme styling. NASA's current media guidance says NASA material is generally not subject to US copyright but some site material is third-party; image selection and source records need per-asset care.
- Implemented 1.12 target-card cleanup with selected-day image credits and licences in a compact Sources disclosure; subtle theme-specific embed backgrounds; adjacent-month idle prefetch and a six-month location-calculation cache; Web Animations month entry respecting reduced motion; and a first-reveal gate so Squarespace CSS is ready before the calendar fades in. Removed the stale November preload from the standalone page. Version metadata and cache key are `1.12-20261201a`.
- `node scripts/validate-calendar.mjs` passed (20 months, 610 days). `node scripts/test-release.mjs` passed (14 months, 320–768 px responsive widths, no page errors, image source and four theme checks). `node scripts/test-polish.mjs` passed desktop overlay, forecast, event-copy, recommendation, mobile layout and privacy controls. Mobile touch test passed (612 ms local ready time, swipes, carousel, date navigation). Four 3840 px 1.12 snapshots are saved in `.release-snapshots/` and the dark theme was visually inspected. Local privacy audit found no cookies, failed images or page errors. Astronomy reference checks matched USNO rise/set times and JPL Moon position; forecast regression passed. Direct 1 December source review confirmed December 2026 and January–February 2027 phases against USNO, the December solstice against USNO, December/January shower dates against IMO, and 2027 eclipse dates against NASA.

## Next steps

1. Finish final source/image audit and static checks; rerun release suite after its complete-image-source assertion change.
2. Commit/push PR, merge after checks, verify Pages deployment. Update the Squarespace embed cache key from the still-live 1.10 value to the 1.12 value in the Code Block, save, and verify the live page. Browser automation previously stopped because it could not verify the Windows browser URL; find a supported signed-in route or report the exact one-line manual edit if access remains unavailable.

Publication state: not published; 1.12 work in progress.
