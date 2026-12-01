# Release handoff

Updated: 2026-12-01
Target: After Dark Calendar 1.12
Working branch: `main`; 1.12 release branch was `codex/version-1-12` (`650b349`). PR #32 merged as `fc25d438b7eff1411940232616172fe497efe313`.

## Scope

Clean the Tonight target cards of visible image-credit text using suitable imagery and compact source records; improve first load and month-transition smoothness; give the Squarespace Code Block a contrasting shade for each theme; recheck astronomy data, recommendations, SEO and device performance; publish to GitHub Pages and the magazine page.

## External state and carry-over

- GitHub Pages and the live Squarespace page both serve 1.12. Direct HTTP confirmed Pages `data-version="1.12"` and the live Squarespace script key `squarespace-inline.js?v=1.12-20261201a`; a public browser check showed the rendered 1.12 calendar. The Squarespace Code Block retained its container and noscript fallback.
- The 1.11 release is merged in PR #31 (`2b96167`); its data, browser, forecast, astronomy and snapshot checks were recorded in the previous handoff and README.
- Untracked `AfterDarkCalendar.NINA/` and `social-posters/` are unrelated; leave them untouched.

## Progress

- Reviewed target-card credit markup, image mapping, month loading and theme styling. NASA's media guidance says NASA material is generally not subject to US copyright but some site material is third-party. Existing Creative Commons target imagery retains its required source and licence information in a compact Sources disclosure; those images are not attribution-free.
- Implemented 1.12 target-card cleanup with selected-day image credits and licences in a compact Sources disclosure; subtle theme-specific embed backgrounds; adjacent-month idle prefetch and a six-month location-calculation cache; Web Animations month entry respecting reduced motion; and a first-reveal gate so Squarespace CSS is ready before the calendar fades in. Removed the stale November preload from the standalone page. Version metadata and cache key are `1.12-20261201a`.
- `node scripts/validate-calendar.mjs` passed (20 months, 610 days). `node scripts/test-release.mjs` passed (14 months, 320–768 px responsive widths, no page errors, image sources for all displayed targets, four theme checks). `node scripts/test-polish.mjs` passed desktop overlay, forecast, event-copy, recommendation, mobile layout and privacy controls. Mobile touch test passed (612 ms local ready time, swipes, carousel, date navigation). Four 3840 px 1.12 snapshots are saved in `.release-snapshots/` and the dark theme was visually inspected. Local privacy audit found no cookies, failed images or page errors. Astronomy reference checks matched USNO rise/set times and JPL Moon position; forecast regression passed. Direct 1 December source review confirmed December 2026 and January–February 2027 phases against USNO, the December solstice against USNO, December/January shower dates against IMO, and 2027 eclipse dates against NASA. Both post-merge GitHub workflows (Pages deployment and Calendar integrity) passed.
- Live host consent audit on 1 December detected Google AdSense, Google Tag Manager, Facebook and Pinterest requests before any cookie choice and after “Decline all”. The calendar's own local audit passed, but this wider Squarespace integration behavior prevents a claim of full site-level legal compliance; jurisdiction-specific legal review is outside these technical checks.

## Remaining issue

Investigate the magazine site's Squarespace analytics, advertising and social integrations and their consent gating. Do not represent the technical audit as a legal certification. No calendar-code or publication step remains for 1.12.

Publication state: 1.12 published and verified on GitHub Pages and Squarespace on 1 December 2026.
