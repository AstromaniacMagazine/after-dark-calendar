# Release handoff

Updated: 2026-11-29
Target: After Dark Calendar 1.11
Branch: `codex/version-1-11` (starting from `main`)

## Scope

Repair realistic Moon phase imagery across browsers and future months; mobile data-box clearance and Today transition; wider season- and Moon-aware target and reading recommendations; Good forecast icon; monthly highlight thumbnails; theme and Squarespace code-box backgrounds; astronomy/source audit; performance, SEO, cross-device checks; publish GitHub Pages and Squarespace.

## Findings

- 2026 Moon and some monthly highlight images use NASA SVS frame URLs that return HTTP 403 in this environment; 2027 uses a flat SVG fallback. NASA's 2027 SVS phase visualisation is now available, but its frame URLs also return 403 here.
- NASA's LRO lunar near-side JPEG is available through `assets.science.nasa.gov` and can be bundled locally as a single texture, with accurate phase masks rendered in inline SVG.
- Direct HTTP checks on 29 November confirm GitHub Pages and the Squarespace embed still serve 1.10 (`1.10-20261123a`). `origin/main` remains at `3680b8d`.
- User clarified Light `#E0E0DB` and Night `#2A2829`.

## Progress

- Implemented local NASA LRO Moon texture with phase-masked SVGs and on-demand rendering of distant mobile dates; bundled local NASA Sun, Saturn, eclipse, rocket launch, planets and Uranus imagery. Corrected a pre-existing Moon image incorrectly used as the planets illustration.
- Implemented mobile layout/Today motion, Moon-aware seasonal recommendations, broader article/review pools, Good forecast icon and theme/code-block backgrounds. Updated 1.11 metadata, release log and embed cache key to `1.11-20261129a`.
- Validator passed (20 months, 610 days), astronomy reference tests passed against USNO/JPL fixtures, forecast tests passed, and highlight image audit passed. Release browser test passed across 14 months and 320–768px widths with no page errors; December reading produced 15 editorial and 8 review URLs. Mobile touch assertions passed, including Today, 320/430px chart clearance and date/target swipes; representative startup was 437ms. Browser test harness printed success but lingered during teardown, so shell process was stopped after all assertions.
- Four final 3840×2912 theme snapshots were regenerated 29 November, with no page errors. Visual inspection of Light theme confirms detailed Moon phases and corrected Uranus thumbnail.
- Untracked `AfterDarkCalendar.NINA/` and `social-posters/` are unrelated and must remain untouched.

## Next steps

- Review/commit/push PR, merge, verify GitHub Pages build and live Squarespace embed. Finish any focused theme/SEO/privacy or post-deploy smoke checks warranted by the published state. If Squarespace editor access fails, do not claim website publication; provide exact remaining cache-key edit.
