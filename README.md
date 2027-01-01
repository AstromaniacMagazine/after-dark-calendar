# After Dark Calendar

This repository contains the production website files for **After Dark Calendar by Astromaniac Magazine**.

Version 1.3.6 is the current release. It follows the Version 1.0 data, astronomy, browser and mobile audit; see [the release audit](RELEASE_1_0_AUDIT.md) for the external-service licence caveat.

## Folder structure

- `index.html` - main web page
- `assets/` - CSS, JavaScript, images
- `data/` - month and shared data files
- `scripts/validate-calendar.mjs` - release-time source and data integrity checks
- `scripts/audit-host-consent.mjs` - clean-browser check of the magazine host's cookie choices and third-party requests
- `scripts/test-mobile-interactions.mjs` - real one-finger touch regression checks for native inline scrolling, date swiping, Today and location layout
- `assets/squarespace-inline.js` - production Squarespace loader that renders the calendar in the page for native mobile scrolling
- `SQUARESPACE_EMBED.md` - one-line production Code Block installation plus the retired iframe reference
- `*.zip`, `archive/`, `July 26/` - local archives (not required at runtime and excluded from Git)

## Release workflow

The working production copy lives at:

`G:\My Drive\After Dark Calendar\After Dark Codes`

For each version:

1. Create a release branch from the latest `origin/main`.
2. Edit the production files directly in this repository root.
3. Run `node scripts/validate-calendar.mjs`, `node scripts/test-mobile-interactions.mjs --modules <node_modules>` and complete responsive browser checks.
4. Save four standard high-resolution full-page release snapshots in `G:\My Drive\After Dark Calendar\Snapshots`:
   - `ADC_LIGHT_<VERSION>.png`
   - `ADC_DARK_<VERSION>.png`
   - `ADC_RED_<VERSION>.png`
   - `ADC_TEAL_<VERSION>.png`
   Use `scripts/capture-release-snapshots.mjs` to produce full-page, 2x-resolution PNG files and verify their PNG signatures and dimensions. Do not generate 3D, perspective or depth-of-field variants.
5. Review the diff, commit only the intended release files and push the branch.
6. Open a pull request to `main`, merge it, and verify the GitHub Pages build.
7. Confirm the embedded calendar at `https://www.astromaniacmagazine.com/after-dark-calendar` is serving the new version.
8. Keep the Squarespace Code Block on the inline installation in `SQUARESPACE_EMBED.md`; do not restore the retired iframe bridge.

## Notes

### Version 1.3.6 (1 January 2027)

Light balances warm and cool neutrals. Dark uses charcoal glass. Observatory Red tones down photographs, controls and graphs while preserving labels and line patterns. Recalibrated sliders start at 50% and keep new choices per theme during the visit, with optional storage across visits. Added space around the embed and refreshed observing notes for 2027.

### Version 1.3.5 (31 December 2026)

Location tabs have independent chart selections. My Events defaults to all tabs. Choosing a single location saves its coordinates rounded to 0.01° and a duplicate-site number with the event in this browser. Reopen that site to see it again. Camera suggestions use the chart’s local night samples, target elevation, time above 20° and Moon exposure. The cloud graph shows hourly cloud percentages. The highlighted interval and observing dashes use the same four-hour rating as Overall. The [December IMO observing guide](https://www.imo.net/2026/12/viewing-the-2027-quadrantid-meteor-shower/) updates the Quadrantid window. [NASA’s eclipse tables](https://eclipse.gsfc.nasa.gov/OH/OH2027.html) give the February contact times. [AstroPixels](https://www.astropixels.com/almanac/almanac21/almanac2027gmt.html) supplies twelve additional March–June 2027 events.

### Version 1.3.4 (31 December 2026)

Five in-memory location tabs reuse fresh forecasts. Switching locations preserves the selected calendar date and targets. The optional theme preference stores an independent background tint per theme. Elevated glass surfaces support reduced motion. The forecast now explains limiting conditions and aligns hourly gust and precipitation intervals with the displayed local window. Test with node scripts/test-places.mjs PATH_TO_NODE_MODULES chrome while serving on port 4186.

### Version 1.3.3 (29 December 2026)

Logo-only startup, larger text, clearer event markers and observing notes, and updated search metadata.

### Version 1.3.2 (29 December 2026)

Major design overhaul across four themes. The new masthead carries the After Dark mark and an Orion star chart. Manrope is served locally under the [SIL Open Font License](assets/Manrope-OFL.txt). Monthly highlights pair images with dates. The chart legend supports direct target removal with a keyboard, mouse or touch. Weather timestamps, target search and personal event entry take up less space.

### Version 1.3.1 (29 December 2026)

Use either the cloud graph or the four time buttons to select a period. The weather panel shows average cloud, temperature, humidity, dew point and wind, peak hourly precipitation probability and gusts, and minimum visibility. A clear forecast can still have poor observing conditions due to wind, fog or precipitation risk. Refresh updates all seven nights. My Events now supports direct edit and removal. Target search includes HYG star IDs and on-demand extended nebula identifiers. See [catalogue notes](data/OPENGNC.md).

### Version 1.3 (28 December 2026)

The forecast follows the selected date through a seven-night window. Four local observing periods control the hourly cloud chart and ratings. Temperature units can be switched during the visit. My Events stores dates, titles and notes in this browser only. Edit or delete entries on the date where they were saved.

The [catalogue](data/OPENGNC.md) adds on-demand AstroNexus groups, aliases and manual J2000 decimal coordinates (RA hours, Dec degrees). January through April 2027 include twelve additional events. Inline asset key `1.3-20261228a`.

Run `node scripts/serve-static.mjs 4186`, then `node scripts/test-night.mjs PATH_TO_NODE_MODULES chrome` with Playwright installed. The same checks support firefox, webkit and msedge.

### Version 1.2.1 (16 December 2026)

The compact target picker and Tonight cards share one selection. Search loads the [adapted OpenNGC catalogue](data/OPENGNC.md) on demand. The Moon is always plotted, and planets use moving ephemerides. Cross-month Today returns to the current date with no desktop overlay. Short months keep recommendations against the calendar.

### Version 1.2 (16 December 2026)

Moon & Target Altitude compares the Moon with up to two of 36 deep-sky targets. The picker keeps selections in memory across nights. The 0–90° chart uses a sea-level observer, standard refraction, local clock labels and a shared elapsed-time axis. Approximate J2000 catalogue centres are rotated to equatorial coordinates of date before projection. A missing curve is labelled when the object stays below the horizon. Terrain, local obstructions and atmospheric variations are outside this model.

December 2026 and all twelve months of 2027 were reviewed against USNO, NASA, IMO and the Sky Event Almanac. The 2027 calendar gains 37 pairings and ten additional shower predictions. Alignment times are global estimates in UTC. Local lunar parallax and daylight can substantially change the view. The inline embed key was `1.2-20261216a`.

For comparison tests run `node scripts/serve-static.mjs 4186`, then `node scripts/test-chart.mjs --modules <node_modules> --engine chrome`. Other supported engines are msedge, firefox and webkit. Pass `--compare` to the release snapshot script to display M42 and M31.

### Version 1.12 (1 December 2026)

- Moved target-image credits and licence links out of the observing cards into a compact, date-aware Sources disclosure while retaining image provenance.
- Removed the stale hard-coded month preload, prefetches adjacent months on both desktop and mobile, caches location calculations for revisited months, and softens month changes with a reduced-motion-aware animation.
- Gives the Squarespace Code Block its own subtle contrasting shade in all four themes.

### Version 1.11 (29 November 2026)

- Bundled a NASA LRO near-side image and render Moon phases locally as detailed SVG masks, avoiding remote frame failures across browsers and future months.
- Bundled stable NASA event highlight images, improved mobile day clearance and Today animation, and broadened Moon-aware seasonal targets and related reading.
- Matched the Light and Night backgrounds to `#E0E0DB` and `#2A2829`, including the Squarespace Code Block, and refined the Good forecast icon.

### Version 1.10 (23 November 2026)

- Enabled date swipes over the lower mobile navigation hint and added clearance between the compact data boxes and Moon chart.
- Removed the mobile forecast panel for dates outside Open-Meteo's seven covered nights, allowing target and article recommendations to move up naturally.
- Added a user manual link, three newly verified magazine recommendations, and audited December through February event additions against USNO, NASA, IMO and the cited sky almanac.
- Passed the 20-month validator, astronomy and forecast regressions, touch and responsive browser checks, standalone privacy audit, and four high-resolution theme captures.

### Version 1.0 (15 November 2026)

- Rechecked 20 months and 610 dates against astronomy and source references; repaired target images and added visible image credits.
- Improved first-load layout stability and stopped sending manually entered coordinates to the device-GPS-only reverse-geocoding endpoint.
- Verified the magazine's Analytics and AdSense IDs against its signed-in Google accounts, and checked host-page consent behavior in a clean browser.
- Captured 3840-pixel-wide snapshots in all four themes and passed the release and mobile browser regressions.

### Beta0.9.9 (11 November 2026)

- Expanded the desktop seven-night forecast into available space beside six-row months without changing the calendar or recommendations positions.
- Tightened privacy controls and mobile day-card spacing, gave the mobile event guide more room, and added a lower swipe hint and Today control.
- Captured all four themes and rechecked astronomy data, article links, observing targets, privacy behavior, and responsive layout before release.

### Beta0.9.8b (8 November 2026)

- Repaired target imagery with direct Wikimedia thumbnails, image credits, and verified fallback sources.
- Improved Today navigation, weather colours, icon and legend sizing, and desktop privacy layout.
- Rechecked November–January events against USNO, IMO and NASA.

### Beta0.9.8 (29 October 2026)

The event summary now grows with its actual content and gives dates without listed events a short message, allowing the Moon chart to sit directly below it. Theme-specific heading and source-link colours improve contrast. The chart spans 0–85°, uses larger axis labels, and displays a stronger live Now line only when the current time falls within the selected 16:00–08:00 window. Sources and logs retain three release entries; privacy details are folded into a short disclosure. Very dark nights prioritise seasonal faint targets, including the Horsehead Nebula in November and December, while related articles and reviews rotate across years. The Horsehead and Double Cluster thumbnails use standard optical images with visible credits and source links.

Release checks cover all 20 months, astronomy reference cases, weather scoring, responsive layout, touch gestures, New Moon recommendations and privacy controls. The calendar avoids location and weather requests until a location is chosen or deliberately remembered. Target image requests use anonymous cross-origin mode and no referrer; a clean-browser check on the standalone page recorded no cookies or failed visible images before opt-in. The Squarespace host's own cookie configuration and its wider privacy policy require a separate site-level review; this repository alone cannot certify legal compliance.

### Beta0.9.7d (28 October 2026)

The right-side event panel uses a neutral heading instead of repeating the first event title, gives event headings and descriptions separate rows, and reserves enough space for the longer multi-event dates before the Moon chart. Mobile inline date gestures suspend scroll snapping while the finger moves, then settle on a day; the date rail uses swipe velocity to select a nearby date. Observing target cards use native horizontal touch scrolling. Responsive checks verify multi-event copy is fully visible, date and target swipes work, and vertical scrolling remains available.

### Beta0.9.7c (28 October 2026)

The desktop event summary now separates event headings from explanatory text while keeping the chart and forecast anchored. Forecast headers place the date and four icons on one row; each icon comes from the same four-hour interval as its colour bars. Unexpanded desktop date rows are shorter. Mobile shows the seven-night forecast before observing targets and related articles, uses two source columns, and offers an animated, keyboard-accessible location prompt for the Moon chart. Monthly highlight text is larger and clearer within the existing cards.

November and December 2026 phase times were rechecked against the live USNO API, the December solstice against USNO, and meteor predictions against the IMO 2026 calendar. All 49 stored 2027 lunar phases and six seasons/apsides matched the live USNO API. The IMO 2027 calendar additionally describes possible, unconfirmed Leonid enhancements on 17–20 November and possible Andromedid activity around 6 December; those are labelled as uncertain predictions in the relevant date entries. `data/2027-audit.json` records the recheck scope and source URLs. No specific launch dates were added without a reliable dated schedule.

`node scripts/test-polish.mjs --modules <node_modules> --output <snapshot-directory>` also checks four same-line weather icons, event heading/copy gaps, shorter date cards, mobile content order, location prompt focus, highlight size and two-column sources.

### Beta0.9.7b (27 October 2026)

Desktop expansions use a measured two-column overlay with a raised border and dimmed background dates. The grid keeps fixed rows, and selected-day summary content has a reserved scrollable area, so changing events does not move the chart or forecast. Mobile retains native date swiping and uses compact data cards.

Moon azimuth and altitude are explicitly labelled **21:00 local time**, rather than the former unlabelled midnight sample. Azimuth is clockwise from true north; the Moon-centre altitude includes standard refraction. Rise/set searches use the actual local midnight-to-midnight interval, including 23/25-hour DST days, and displayed times round to the nearest minute. Terrain and non-standard weather are outside the model. Checked reference cases in `scripts/fixtures/astronomy-reference.json` cover USNO Sun/Moon rise/set for London, Sydney, New York and a DST date, plus a JPL apparent topocentric Moon position. `node scripts/test-astronomy.mjs` verifies these without network access.

Location history and theme persistence are optional and off by default. A user can enable a five-place history on the location dropdown or in Sources and logs. Coordinates stored in that history and sent to weather/reverse-geocoding services are rounded to three decimals; astronomy uses the selected coordinates in memory. History expires after 30 days and expired records are removed on the next calendar visit. Clearing it stops persistence; the current location can continue in memory until the visit ends. Legacy automatic location/theme storage is removed unless the user opts into the new controls. No location API requests run before a location is selected or an explicitly remembered one is restored. Calendar API requests omit credentials and referrers, and the standalone page no longer requests Google Fonts.

The calendar privacy notice identifies Open-Meteo, BigDataCloud, external imagery and the magazine policy. Technical storage controls follow an opt-in approach consistent with the [ICO storage/access guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/). This repository does not control Squarespace's separate analytics/consent configuration or third-party processing policies; a whole-site legal compliance assessment must cover those too.

Additional browser checks: `node scripts/test-polish.mjs --modules <node_modules> --output <snapshot-directory>`. This measures overlay alignment and unchanged section positions, checks one-line dates without clipping, and exercises history opt-in, five-entry limits, selection, keyboard navigation, deletion, expiry, theme opt-out and denied browser storage.

### Beta0.9.7 (27 October 2026)

The calendar covers May 2026–December 2027. Month files remain lazy-loaded; there is no runtime article scraping or annual data bundle. `data/2027-audit.json` retains the checked USNO phase/season records, Espenak planetary almanac records and IMO 2027 meteor predictions. USNO takes precedence for lunar and seasonal instants; IMO takes precedence for shower maxima. Future launches are omitted unless a reliable dated schedule is available. Meteor maxima are predictions, ZHRs are idealised, and local visibility must be checked.

2027 Moon thumbnails are illustrative phase diagrams computed from Astronomy Engine, avoiding unavailable annual NASA frames. Two contextual related links are selected from the magazine's articles, reviews and mission features checked on 27 October 2026.

Forecast Overall ratings are Poor (<45), Average (45–63), Fair (64–77), Good (78–89) and Excellent (90+). Additional limits apply to cloud, precipitation, fog, visibility and wind; an incomplete interval is unavailable. A poor quarter limits the whole-night rating. Calendar blocks and forecast intervals share one rating/colour function. Seeing and transparency remain weather-derived planning estimates.

Release checks:

```text
node scripts/validate-calendar.mjs
node scripts/test-forecast.mjs
node scripts/test-mobile-interactions.mjs --modules <node_modules>
node scripts/test-release.mjs --modules <node_modules> --output <snapshot-directory>
```

The final browser suite checks all 14 newly added/refreshed months, expanded desktop borders, the inline 2027 loader, navigation across December/January and widths of 320, 390, 430, 600 and 768 pixels. It can save the three standard 2x desktop screenshots and a mobile screenshot.

- Do not copy `.git` or local archive folders into a release.
- ZIP archives and historical working folders are ignored to keep production commits clean.
- Month data must cite its sources and pass the validation script before release.
- Full Moon entries must include a popular traditional name in `Name (Full Moon)` form, cite the naming source, and retain the exact astronomical phase time when available.
- The public “Current version” panel must contain only the latest three release entries.
- Always review the exact staged diff before committing or merging.

## Version numbering

- Use a new tenth-level beta (`Beta0.6`, `Beta0.7`) for substantial features, data-model changes or meaningful performance and UX work.
- Use a letter suffix (`Beta0.6a`, `Beta0.6b`) for smaller follow-up fixes to the same release.
- Do not change the public version for routine source checks that produce no material user-facing change.
- The validator checks that the root data attribute, visible badge, version panel and structured data all identify the same release.
