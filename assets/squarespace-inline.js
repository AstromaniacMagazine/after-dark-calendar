(() => {
  "use strict";

  const script = document.currentScript;
  const host = document.getElementById("adc-inline-calendar");
  if (!script || !host || host.dataset.amcLoaded === "true") return;

  const base = new URL("../", script.src).href;
  const build = "1.3.6-20270101a";
  host.dataset.amcLoaded = "true";
  host.classList.add("amc-inline-host");
  host.style.position = "relative";
  // Keep the loading frame dim when the user enabled theme memory.
  try {
    const theme = localStorage.getItem("amc-remember-theme") === "yes" && localStorage.getItem("amc-sky-calendar-theme");
    if (["dark","red","teal"].includes(theme)) {
      host.dataset.theme = theme;
      host.style.backgroundColor = {dark:"#090B0F",red:"#070101",teal:"#0A2022"}[theme];
    }
  } catch { /* Storage is optional. */ }
  const font = document.createElement("link");
  font.rel = "preload";
  font.as = "font";
  font.type = "font/woff2";
  font.crossOrigin = "anonymous";
  font.href = base + "assets/manrope-latin.woff2";
  document.head.appendChild(font);
  let calendarReady = false;
  let stylesheetReady = Boolean(document.querySelector("link[data-amc-calendar-styles]"));
  function showFallback() {
    host.innerHTML = '<p role="alert">After Dark Calendar could not load. <a href="https://astromaniacmagazine.github.io/after-dark-calendar/">Open the calendar directly</a>.</p>';
    host.style.opacity = "1";
  }
  const timeout = window.setTimeout(showFallback, 30000);
  const reveal = () => {
    if (!calendarReady || !stylesheetReady) return;
    window.clearTimeout(timeout);
    host.querySelector(".amc-start-mark")?.remove();
    host.querySelector(".amc-sky-calendar")?.style.removeProperty("visibility");
  };
  host.addEventListener("amc:ready", () => { calendarReady = true; reveal(); }, { once: true });

  if (!document.querySelector('script[data-amc-calendar-schema]')) {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.amcCalendarSchema = "calendar";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": "https://www.astromaniacmagazine.com/after-dark-calendar#calendar",
      name: "After Dark Calendar",
      url: "https://www.astromaniacmagazine.com/after-dark-calendar",
      applicationCategory: "AstronomyApplication",
      operatingSystem: "Any",
      "image": "https://astromaniacmagazine.github.io/after-dark-calendar/assets/after-dark-logo.png",
      "mainEntityOfPage": "https://www.astromaniacmagazine.com/after-dark-calendar",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "GBP"
      },
      softwareVersion: build.split("-")[0],
      isAccessibleForFree: true,
      inLanguage: "en-GB",
      publisher: { "@type": "Organization", name: "Astromaniac Magazine", url: "https://www.astromaniacmagazine.com/" },
      dateModified: "2027-01-01",
      featureList: ["Compare five observing locations", "Predictive search for Messier, NGC and IC objects", "Moon and two deep-sky target altitude curves", "Local astronomical darkness", "Hourly cloud charts and four observing windows per night", "Personal events saved in this browser", "Celestial events through 2027"],
      description: "Compare the Moon and up to two deep-sky targets on a local altitude chart. Plan astrophotography around moonlight, weather and celestial events through 2027."
    });
    document.head.appendChild(schema);
  }

  if (!document.querySelector("link[data-amc-calendar-styles]")) {
    const styles = document.createElement("link");
    styles.rel = "stylesheet";
    styles.href = `${base}assets/after-dark-calendar.css?v=${build}`;
    styles.dataset.amcCalendarStyles = "calendar";
    styles.onload = () => { stylesheetReady = true; reveal(); };
    styles.onerror = () => { window.clearTimeout(timeout); showFallback(); };
    document.head.appendChild(styles);
  }

  host.innerHTML = `
    <div class="amc-start-mark" role="status" style="position:absolute;inset:0 0 auto;height:min(55vh,420px);display:grid;place-items:center">
      <img src="${base}assets/after-dark-logo.png" alt="Loading After Dark Calendar" width="80" height="80" fetchpriority="high" style="width:80px;height:80px">
    </div>
    <section style="visibility:hidden" class="amc-sky-calendar" id="amc-after-dark-calendar" data-theme="${host.dataset.theme || "light"}" data-version="1.3.6" data-asset-version="${build}" data-asset-base="${base}" data-inline="true" aria-labelledby="amc-title">
      <div class="amc-print-brand" aria-hidden="true">
        <img class="amc-print-logo" src="${base}assets/after-dark-logo.png" alt="">
        <div><strong>After Dark Calendar</strong><span>by Astromaniac Magazine</span></div>
        <em data-month-label>Loading month…</em>
      </div>

      <div class="amc-place-bar">
        <div class="amc-place-strip" role="group" aria-label="Observing locations"></div>
        <button type="button" data-place-add aria-label="Add location" title="Add location (up to five)">+</button>
        <button type="button" data-tint-toggle aria-expanded="false" aria-controls="amc-accent" aria-label="Accent slider" title="Adjust background tint"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg></button>
        <button class="amc-button secondary amc-icon-button" type="button" id="amc-theme-toggle" aria-label="Switch calendar theme" title="Switch calendar theme"></button>
        <div class="amc-accent" id="amc-accent" inert><label for="amc-tint">Accent</label><input type="range" min="0" max="100" value="50" id="amc-tint"></div>
      </div>
      <header class="amc-top">
        <div class="amc-brand-lockup">
          <img class="amc-brand-logo" src="${base}assets/after-dark-logo.png" alt="" width="56" height="56" loading="eager" decoding="async">
          <h1 class="amc-title" id="amc-title"><span class="amc-title-line"><span>After Dark Calendar</span><small class="amc-version-badge" aria-label="Current version 1.3.6">1.3.6</small></span><span class="amc-byline">by Astromaniac Magazine</span></h1>
        </div>

        <div class="amc-month-strip">
          <button class="amc-button amc-today-button secondary" type="button" id="amc-today-button">Today</button>
          <nav class="amc-month-nav" aria-label="Calendar month">
            <button class="amc-month-button" type="button" data-month-prev aria-label="Previous loaded month" title="Previous loaded month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18 9 12l6-6"/></svg></button>
            <strong class="amc-month-label" data-month-label>Loading month…</strong>
            <button class="amc-month-button" type="button" data-month-next aria-label="Next loaded month" title="Next loaded month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
          </nav>
        </div>

        <div class="amc-actions">
          <div class="amc-location-controls">
            <button class="amc-button amc-location-button" type="button" id="amc-use-location" aria-label="Use current location" title="Use your device's current location"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><circle class="amc-location-dot" cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg><span class="amc-use-location-text">Use Current Location</span></button>
            <span class="amc-location-status" id="amc-location-label" aria-live="polite">Location not set</span>
          </div>

          <form class="amc-manual-location" id="amc-manual-location" aria-label="Set calendar location manually">
            <input class="amc-location-input" id="amc-location-input" type="search" autocomplete="off" inputmode="search" placeholder="City or lat/lon" aria-label="Enter your city or latitude and longitude" aria-controls="amc-location-results" aria-expanded="false">
            <button class="amc-button secondary" type="submit">Set</button>
            <div class="amc-location-results" id="amc-location-results" role="listbox" hidden></div>
          </form>
          <span class="amc-location-prompt" id="amc-location-prompt">Select the location icon or enter a city for local timing and forecast.</span>
        </div>
      </header>

      <section class="amc-intel-strip" aria-label="Monthly highlights">
        <div class="amc-intel-heading"><span>This month</span><b data-month-highlights>Highlights</b><svg aria-hidden="true" viewBox="0 0 104 15" fill="currentColor"><circle cx="7" cy="7.5" r="6" fill="none" stroke="currentColor"/><path d="M28 1.5a6 6 0 0 1 0 12a8 8 0 0 0 0-12M50 1.5a6 6 0 0 1 0 12ZM74 1.5a6 6 0 0 1 0 12a4 6 0 0 1 0-12"/><circle cx="97" cy="7.5" r="6"/></svg></div>
        <div class="amc-intel" id="amc-intel"></div>
      </section>

      <div class="amc-layout">
        <div class="amc-calendar-wrap">
          <div class="amc-legend" aria-label="Event colour legend">
            <span class="moon">Moon</span><span class="meteor">Meteor</span><span class="launch">Launch</span><span class="opposition">Opposition</span><span class="eclipse">Eclipse</span><span class="sky">Sky</span><span class="telescope">Telescope</span><span class="occultation">Occultation</span><span class="personal">My Events</span>
          </div>
          <div class="amc-weekdays" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          <nav class="amc-mobile-day-nav" id="amc-mobile-day-nav" aria-label="Mobile day navigation"><div class="amc-mobile-day-rail" id="amc-mobile-day-rail" role="listbox" aria-label="Swipe dates left or right"></div></nav>
          <div class="amc-grid" id="amc-grid" role="group" aria-label="Month day selector"></div>
        </div>
        <aside class="amc-detail" id="amc-detail" aria-live="polite" aria-label="Selected day details"></aside>
        <section class="amc-recommendations" id="amc-recommendations" aria-live="polite" aria-label="Night photography targets and related articles"></section>
      </div>

      <nav class="amc-bottom-day-nav" aria-label="Change day from below the calendar">
        <span aria-hidden="true">‹</span><span>Swipe left or right to change day</span><span aria-hidden="true">›</span>
        <button class="amc-button secondary" id="amc-bottom-today" type="button">Back to Today</button>
      </nav>

      <div class="amc-reference-row">
        <details class="amc-sources">
          <summary><span>Sources and logs</span><span class="amc-summary-actions"><a class="amc-manual-link" href="https://www.astromaniacmagazine.com/articles/after-dark-calendar-an-all-in-one-astrophotography-planner" target="_blank" rel="noopener noreferrer">User manual</a><a class="amc-feedback-link" href="https://www.astromaniacmagazine.com/contact" target="_blank" rel="noopener noreferrer">Suggestions or feedback?</a></span></summary>
          <ul class="amc-source-list" id="amc-source-list"></ul>
          <div class="amc-version-panel">
            <h3>Current version: 1.3.6</h3>
            <ul class="amc-version-list">
              <li><b>1.3.6:</b> Darker night themes, a warm-to-cool Light setting, shorter guidance and updated 2027 observing notes.</li>
              <li><b>1.3.5:</b> Plan targets and events by location, compare four-hour observing conditions and fine-tune the glass themes.</li>
              <li><b>1.3.4:</b> Compare five observing locations, tune the frosted background and see what limits each forecast window.</li>
            </ul>
            <section class="amc-privacy" aria-labelledby="amc-privacy-title">
              <h3 id="amc-privacy-title">Location and privacy</h3>
              <p>Tabs and chart selections last for this visit. Optionally remember five recent places for 30 days, or save your theme and accent.</p>
              <label><input type="checkbox" id="amc-remember-locations"> Remember my last five locations for 30 days</label>
              <label><input type="checkbox" id="amc-remember-theme"> Remember my theme and accent settings</label>
              <button type="button" class="amc-button secondary" id="amc-clear-locations">Clear remembered locations</button>
              <span id="amc-privacy-status" role="status"></span>
              <details class="amc-privacy-more"><summary>Location, My Events and external services</summary>
                <p>My Events saves titles, dates and notes on this site in this browser until you delete them or clear site data. Single-tab events also store coordinates rounded to 0.01° and a number to distinguish duplicate tabs. Reopen that location to manage them. Clearing location history leaves saved events in place. Anyone using the same browser profile can see them. Open My Events on the date to edit or delete. Avoid sensitive details. The calendar does not upload your entries.</p>
                <p>Device location needs browser permission. Coordinates go to Open-Meteo for weather; only device GPS coordinates go to BigDataCloud to name the place. Typed searches use Open-Meteo geocoding, while manually entered coordinates are not sent to BigDataCloud. Those services receive your IP address. The calendar host and external images also receive ordinary network requests. The magazine site manages its own cookies.</p>
                <p>Rise and set times assume a level horizon, sea-level observer and standard refraction; terrain and weather may change observed times. <a href="https://open-meteo.com/en/terms" target="_blank" rel="noopener noreferrer">Open-Meteo terms</a> · <a href="https://www.bigdatacloud.com/privacy-policy" target="_blank" rel="noopener noreferrer">BigDataCloud privacy</a> · <a href="https://www.astromaniacmagazine.com/privacy-policy" target="_blank" rel="noopener noreferrer">Magazine privacy policy</a>.</p>
              </details>
            </section>
            <p class="amc-catalogue-credit">Target search uses <a href="https://github.com/mattiaverga/OpenNGC" target="_blank" rel="noopener noreferrer">OpenNGC by Mattia Verga and contributors</a>. Adapted catalogue under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · <a href="https://github.com/AstromaniacMagazine/after-dark-calendar/blob/main/data/OPENGNC.md" target="_blank" rel="noopener noreferrer">Sources and changes</a>. Star identifiers from <a href="https://github.com/astronexus/HYG-Database" target="_blank" rel="noopener noreferrer">HYG 4.1</a> (CC BY-SA 4.0). Extended searches fetch the <a href="https://github.com/Stellarium/stellarium/tree/9ca023a97f344975e1faa96f91b20a4c18a7c02b/nebulae/default" target="_blank" rel="noopener noreferrer">Stellarium catalogue</a> from GitHub, which receives your IP address. Searches run in your browser. Additional positions from <a href="https://github.com/astronexus/HYG-Database/tree/main/misc" target="_blank" rel="noopener noreferrer">AstroNexus DSO</a>, adapted under <a href="https://creativecommons.org/licenses/by-sa/2.5/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.5</a>.</p>
            <section class="amc-about" aria-labelledby="amc-about-title">
              <h2 id="amc-about-title">2027 night-sky calendar and astrophotography planner</h2>
              <p>Explore deep-sky objects, Moon phases, meteor showers, eclipses and planetary events month by month. Find over 200,000 targets by name or catalogue ID, or plot your own J2000 coordinates. Compare up to five locations, each with its own Moon chart and two optional targets. Local curves run from 16:00 to 08:00 and assume a level horizon. Camera suggestions favour time above 20°, darkness and suitable moonlight. Event dates follow the stated UTC predictions and may fall on a different local day. The seven-night graph shows hourly cloud cover. The cloud tile averages four hours. Dashes and Overall rate that window including wind, visibility and precipitation. Even clear skies can be poor for imaging. Observatory Red reduces bright colours in the calendar. Dim the screen as well. Seeing and transparency are estimates.<br><b>Disclaimer and copyright:</b> Reviewed 1 January 2027. © 2027 Astromaniac Magazine. After Dark Calendar's original text, design and compiled content are protected by copyright; unauthorised copying, redistribution, adaptation or commercial reuse is prohibited except where permitted by law. Where limited use is legally permitted, give clear credit and link to this page. Third-party imagery and data remain subject to their owners' terms. Astronomy, weather and launch information can change, so verify critical plans with the cited sources. Dates three months or more ahead may be incomplete. We update them as new predictions become available.</p>
            </section>
          </div>
        </details>
      </div>
      <button class="amc-back-to-top" id="amc-back-to-top" type="button" aria-label="Back to top" title="Back to top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg></button>
    </section>`;

  const now = new Date();
  const initialMonth = now.getFullYear() === 2027
    ? `2027-${String(now.getMonth() + 1).padStart(2, "0")}`
    : now.getFullYear() === 2026 && now.getMonth() >= 4
      ? `2026-${String(now.getMonth() + 1).padStart(2, "0")}` : now.getFullYear() > 2027 ? "2027-12" : "2026-05";
  const sources = [
    "assets/astronomy.browser.js",
    "data/common.js",
    "data/month-manifest.js",
    `data/${initialMonth}.js`,
    "assets/after-dark-calendar.js"
  ];

  const load = source => new Promise((resolve, reject) => {
    const dependency = document.createElement("script");
    dependency.src = `${base}${source}?v=${build}`;
    dependency.async = false;
    dependency.onload = resolve;
    dependency.onerror = () => reject(new Error(`Could not load ${source}`));
    document.head.appendChild(dependency);
  });

  (async () => {
    try {
      await Promise.all(sources.map(load));
    } catch (error) {
      console.error("After Dark Calendar failed to initialise", error);
      window.clearTimeout(timeout);
      showFallback();
    }
  })();
})();
