# Release handoff

## Version 1.3 shipped 28 December 2026

The release branch codex/version-1-3 started at 83692b8. Commit fa69abaa819ddc7abaccf220f22fcc09ba850d40 merged to main via [PR #35](https://github.com/AstromaniacMagazine/after-dark-calendar/pull/35) as 40adea6420ca85bfec356cffb64ec0fd8a3f7a7a. [Calendar integrity](https://github.com/AstromaniacMagazine/after-dark-calendar/actions/runs/52362246529) and [Pages deployment](https://github.com/AstromaniacMagazine/after-dark-calendar/actions/runs/52362244046) passed.

- The date-linked forecast shows one night, four periods, 16 hourly cloud readings, seven metrics and a °C/°F switch. It follows the observing time zone and invalidates old data on location changes.
- My Events stores personal entries on this origin in this browser. The dialog supports adding, changing and deleting entries. The legend and privacy details explain this feature.
- Expanded on-demand target search uses OpenNGC and AstroNexus catalogues, selected aliases and manual J2000 RA hours and declination degrees. See data/OPENGNC.md for attribution and scope.
- Updated highlights, recommendation mix, card alignment, structured metadata and inline loader. Added twelve events in January–April 2027 and removed a duplicate February Mars–Regulus entry. Only exact UTC dates now receive exact phase labels.

## Checks

- 610 days across 20 months validated. Compared 49 phases and six seasonal/apsis records with USNO for 2027. See data/2027-audit.json. Astronomy tests included USNO, JPL, polar and DST cases and 5,474 independent altitude comparisons.
- All 110 Messier numbers, 226,031 unique designations and 97 additional lookup files validated. Coverage of individual nebula catalogues and informal aliases is partial.
- Chrome, Edge, Firefox and WebKit passed forecast, two-way year boundary navigation, unit and period switching, saved-event reload/edit/delete and target lookup at 320, 390, 768 and 1440 px. Browser emulation only. Mobile swipe, keyboard, Today, privacy, inline, layout and release checks passed. First visit to the standalone calendar set no cookies and made no location request. This check does not cover magazine-wide consent or third-party licence terms.
- Four 3840 × 2630 PNGs saved as ../Snapshots/ADC_{LIGHT,DARK,RED,TEAL}_1.3.png.
- Verified the public GitHub Pages calendar and https://www.astromaniacmagazine.com/after-dark-calendar with fresh Chrome sessions. The magazine page showed build 1.3-20261228a at 1440 and 390 px. Each returned HTTP 200 weather for London then Paris, selected a second date and cloud period, displayed My Events and resolved PGC 143 with no page exceptions. Ready times from these individual magazine checks were 2.57 s and 2.08 s. Hosted inline search and simulated keyboard tests passed.
- The existing Squarespace key 1.2.1-20261216b and optional new key 1.3-20261228a returned the same 1.3 loader. Published JS, CSS, February and a PGC group matched local files after normalising line endings and UTF-8 BOM.

No outstanding 1.3 release steps. No Squarespace edit required. For optional cache invalidation, change only the loader query value to 1.3-20261228a. The mobile project, prototype workflow, NINA and posters are unrelated and were left untouched.

## 1.3.1 · 29 December 2026
Branch codex/version-1-3-1 from d22ba6a. Added forecast refresh, synced graph and windows, prominent Today return, header units, 11 readings and risk-aware icons and colours. Added My Events removal and editing controls, aligned target facts, larger article images, 118,014 HYG stars and optional remote Stellarium identifier lookups.
Validated 610 days, forecast ratings, 5,474 altitude comparisons, Today, gestures, Chrome and Firefox year-boundary interaction, four theme captures. Local real-weather checks on 1440 and 390 px passed Today return, both delete controls, equal fact boxes and Sirius, HD 209458, Sh2-129, vdB 152, LDN 1235 lookups.
Pending GitHub checks, merge, Pages and magazine verification. No app, workflow or poster changes. Keep the existing embed container. New key 1.3.1-20261228b.
