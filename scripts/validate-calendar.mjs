import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(relativePath) {
  const absolutePath = path.join(rootDir, relativePath);
  if (!fs.existsSync(absolutePath)) {
    fail(`Missing file: ${relativePath}`);
    return "";
  }
  return fs.readFileSync(absolutePath, "utf8");
}

function run(relativePath, context) {
  const source = read(relativePath);
  if (!source) return;
  try {
    vm.runInContext(source, context, { filename: relativePath });
  } catch (error) {
    fail(`${relativePath} did not execute: ${error.message}`);
  }
}

const sandbox = { console, Date, Math, URL };
sandbox.window = sandbox;
const context = vm.createContext(sandbox);

run("assets/astronomy.browser.js", context);
run("data/common.js", context);
run("data/month-manifest.js", context);

const manifest = context.window.AMC_MONTH_MANIFEST;
if (!Array.isArray(manifest) || !manifest.length) {
  fail("Month manifest is empty or invalid.");
}

const manifestIds = new Set();
for (const entry of manifest || []) {
  if (!entry?.id || !/^\d{4}-\d{2}$/.test(entry.id)) fail(`Invalid manifest id: ${entry?.id}`);
  if (manifestIds.has(entry.id)) fail(`Duplicate manifest id: ${entry.id}`);
  manifestIds.add(entry.id);
  if (!entry?.path) fail(`Manifest entry ${entry?.id} has no path.`);
  else run(entry.path, context);
}

if ((manifest || []).filter(entry => entry.default).length !== 1) {
  fail("The month manifest must contain exactly one default month.");
}

for (const entry of manifest || []) {
  const data = context.window.AMC_MONTH_DATA?.[entry.id];
  if (!data) {
    fail(`No registered data for ${entry.id}.`);
    continue;
  }

  const month = data.MONTH || data.month;
  if (!month) {
    fail(`${entry.id} has no MONTH metadata.`);
    continue;
  }

  const expectedDays = new Date(Date.UTC(month.year, month.monthIndex + 1, 0)).getUTCDate();
  if (month.days !== expectedDays) fail(`${entry.id} declares ${month.days} days; expected ${expectedDays}.`);
  if (`${month.year}-${String(month.monthIndex + 1).padStart(2, "0")}` !== entry.id) fail(`${entry.id} MONTH metadata does not match its id.`);

  const sources = data.sources || {};
  for (const [sourceId, source] of Object.entries(sources)) {
    try {
      const url = new URL(source.url);
      if (url.protocol !== "https:") fail(`${entry.id} source ${sourceId} is not HTTPS.`);
    } catch {
      fail(`${entry.id} source ${sourceId} has an invalid URL.`);
    }
  }

  for (let day = 1; day <= month.days; day += 1) {
    const moon = data.moonData?.[day];
    if (!moon) {
      fail(`${entry.id} is missing Moon data for day ${day}.`);
      continue;
    }
    if (!Number.isFinite(moon.phase) || moon.phase < 0 || moon.phase > 100) fail(`${entry.id} day ${day} has an invalid Moon phase.`);
    if (!Number.isFinite(moon.age) || moon.age < 0 || moon.age >= 29.54) fail(`${entry.id} day ${day} has an invalid Moon age.`);
    if (!Number.isInteger(moon.frame) || moon.frame < 1) fail(`${entry.id} day ${day} has an invalid NASA frame.`);
  }

  for (const [day, targets] of Object.entries(data.targetData || {})) {
    if (!Array.isArray(targets) || targets.some(name => typeof name !== "string" || !name.trim())) {
      fail("Invalid target name on " + entry.id + "-" + day);
    }
  }

  for (const [dayText, events] of Object.entries(data.eventData || {})) {
    const day = Number(dayText);
    if (!Number.isInteger(day) || day < 1 || day > month.days) fail(`${entry.id} has events on invalid day ${dayText}.`);
    if (!Array.isArray(events)) {
      fail(`${entry.id} day ${dayText} events are not an array.`);
      continue;
    }
    for (const event of events) {
      if (!event?.type || !event?.title || !event?.copy) fail(`${entry.id} day ${dayText} contains an incomplete event.`);
      for (const sourceId of event?.sourceIds || []) {
        if (!sources[sourceId]) fail(`${entry.id} day ${dayText} references unknown source ${sourceId}.`);
      }
    }
  }

  for (const [dayText, label] of Object.entries(data.exactMoon || {})) {
    if (!/\bFull Moon\b/i.test(label)) continue;
    if (/^Full Moon(?:\s|$)/i.test(label) || !/^[^(]+\s\(Full Moon\)/i.test(label)) {
      fail(`${entry.id} day ${dayText} Full Moon label must include a popular traditional name in "Name (Full Moon)" form.`);
    }
    const moonEvents = data.eventData?.[dayText] || [];
    if (!moonEvents.some(event => event.type === "moon" && /\(Full Moon\)/i.test(event.title || ""))) {
      fail(`${entry.id} day ${dayText} must include the traditional Full Moon name in its Moon event title.`);
    }
  }
}

function eventTitles(monthId, day) {
  return (context.window.AMC_MONTH_DATA?.[monthId]?.eventData?.[day] || []).map(event => event.title);
}

const july = context.window.AMC_MONTH_DATA?.["2026-07"];
if (july) {
  const expectedPhases = {
    7: "Last Quarter 19:29 UTC",
    14: "New Moon 09:43 UTC",
    21: "First Quarter 11:05 UTC",
    29: "Buck Moon (Full Moon) 14:36 UTC"
  };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (july.exactMoon?.[day] !== label) fail(`2026-07 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-07", 10).includes("SpaceX Starlink 17-48")) fail("Starlink 17-48 must be listed on 2026-07-10.");
  if (eventTitles("2026-07", 11).includes("SpaceX Starlink 17-48")) fail("Starlink 17-48 is incorrectly listed on 2026-07-11.");
  if (!eventTitles("2026-07", 31).includes("Southern Delta Aquariids peak")) fail("The Southern Delta Aquariids maximum must be listed on 2026-07-31.");
  if (eventTitles("2026-07", 30).some(title => /Aquariid|Capricornid/i.test(title))) fail("July meteor maxima are incorrectly listed on 2026-07-30.");
}

const august = context.window.AMC_MONTH_DATA?.["2026-08"];
if (august) {
  const expectedPhases = {
    6: "Last Quarter 02:21 UTC",
    12: "New Moon 17:37 UTC",
    20: "First Quarter 02:46 UTC",
    28: "Sturgeon Moon (Full Moon) 04:18 UTC"
  };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (august.exactMoon?.[day] !== label) fail(`2026-08 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-08", 17).includes("Kappa Cygnid meteor shower")) fail("The Kappa Cygnid maximum must be listed on 2026-08-17.");
  if (eventTitles("2026-08", 18).includes("Kappa Cygnid meteor shower")) fail("The Kappa Cygnid maximum is incorrectly listed on 2026-08-18.");
  if (!eventTitles("2026-08", 30).includes("Nancy Grace Roman Space Telescope launch")) fail("The current NASA Roman launch target must be listed on 2026-08-30.");
  const romanLaunch = (august.eventData?.[30] || []).find(event => event.title === "Nancy Grace Roman Space Telescope launch");
  if (!/11:26 UTC/.test(romanLaunch?.copy || "")) fail("The NASA Roman launch entry must use the current 11:26 UTC target time.");
  if (!eventTitles("2026-08", 15).includes("Venus at greatest eastern elongation")) fail("Venus greatest eastern elongation must be listed on 2026-08-15.");
  const eclipseGuide = august.articleData?.solarEclipse2026;
  if (eclipseGuide?.url !== "https://www.astromaniacmagazine.com/articles/the-2026-solar-eclipse-a-complete-guide-to-seeing-understanding-and-photographing-it") {
    fail("The August calendar must include the 2026 solar-eclipse guide article.");
  }
}

const september = context.window.AMC_MONTH_DATA?.["2026-09"];
if (september) {
  const expectedPhases = { 4: "Last Quarter", 11: "New Moon", 18: "First Quarter", 26: "Harvest Moon (Full Moon)" };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (september.exactMoon?.[day] !== label) fail(`2026-09 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-09", 23).includes("September equinox")) fail("The September equinox must be listed on 2026-09-23 UTC.");
  if (!eventTitles("2026-09", 26).includes("Neptune at opposition")) fail("Neptune opposition must be listed on 2026-09-26 UTC.");
  if (!eventTitles("2026-09", 27).includes("Mercury at aphelion")) fail("Mercury aphelion must be listed on 2026-09-27.");
}

const october = context.window.AMC_MONTH_DATA?.["2026-10"];
if (october) {
  const expectedPhases = { 3: "Last Quarter", 10: "New Moon", 18: "First Quarter", 26: "Hunter's Moon (Full Moon)" };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (october.exactMoon?.[day] !== label) fail(`2026-10 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-10", 12).includes("Mercury at greatest eastern elongation")) fail("Mercury greatest eastern elongation must be listed on 2026-10-12 UTC.");
  if (eventTitles("2026-10", 11).includes("Mercury at greatest eastern elongation")) fail("Mercury greatest eastern elongation is incorrectly listed on 2026-10-11.");
  const orionids = (october.eventData?.[21] || []).find(event => /Orionid/i.test(event.title));
  if (!/waxing Moon/i.test(orionids?.copy || "")) fail("The 2026 Orionids entry must explain the waxing-Moon conditions.");
}

const november = context.window.AMC_MONTH_DATA?.["2026-11"];
if (november) {
  const expectedPhases = { 1: "Last Quarter", 9: "New Moon", 17: "First Quarter", 24: "Beaver Moon (Full Moon)" };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (!november.exactMoon?.[day]?.startsWith(label)) fail(`2026-11 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-11", 17).includes("Leonid meteor shower peak")) fail("The Leonid maximum must be listed on 2026-11-17.");
  if (!eventTitles("2026-11", 25).includes("Uranus at opposition")) fail("Uranus opposition must be listed on 2026-11-25.");
}

const december = context.window.AMC_MONTH_DATA?.["2026-12"];
if (december) {
  const expectedPhases = { 1: "Last Quarter", 9: "New Moon", 17: "First Quarter", 24: "Cold Moon (Full Moon)", 30: "Last Quarter" };
  for (const [day, label] of Object.entries(expectedPhases)) {
    if (!december.exactMoon?.[day]?.startsWith(label)) fail(`2026-12 day ${day} Moon phase should be "${label}".`);
  }
  if (!eventTitles("2026-12", 14).includes("Geminid meteor shower peak")) fail("The Geminid maximum must be listed on 2026-12-14.");
  if (!eventTitles("2026-12", 13).includes("Geminids observing night")) fail("The 13–14 December observing window must be listed on 2026-12-13.");
  if (!eventTitles("2026-12", 21).includes("December solstice")) fail("The December solstice must be listed on 2026-12-21.");
}

if (!eventTitles("2027-01", 23).includes("Comet Encke after sunset")) fail("The January Encke observing window is missing.");
if (!eventTitles("2027-01", 24).includes("Moon near Jupiter and Regulus")) fail("The 2027-01-24 Moon-Jupiter pairing is missing.");
if (!eventTitles("2027-02", 14).includes("Moon near the Pleiades")) fail("The 2027-02-14 Moon-Pleiades pairing is missing.");
if (!eventTitles("2027-02", 22).includes("Mars near Regulus")) fail("The 2027-02-22 Mars-Regulus pairing is missing.");
for (const key of ["stargazingAutumn", "seestarS30PlusReview", "apolloSolarReview"]) {
  const article = context.window.AMC_SHARED?.articleData?.[key];
  if (!article || !article.title || !article.image || !article.url?.startsWith("https://www.astromaniacmagazine.com/")) fail(`Missing or invalid related reading: ${key}.`);
}

// UTC dates from Fred Espenak's primary 2026 almanac, audited 2026-09-15.
for (const [expectedDay, title] of [
  [5, "Moon and Mars"],
  [12, "Moon and Venus"],
  [24, "Venus at inferior conjunction"],
  [28, "Moon near the Pleiades"]
]) {
  const days = Object.entries(october?.eventData || {})
    .filter(([, events]) => events.some(event => event.title === title))
    .map(([day]) => Number(day));
  if (days.length !== 1 || days[0] !== expectedDay) {
    fail(`${title} must appear once on 2026-10-${expectedDay} UTC; found days ${days.join(", ")}.`);
  }
}

const html = read("index.html");
for (const match of html.matchAll(/(?:src|href)="((?:assets|data)\/[^"?#]+)[^\"]*"/g)) {
  if (!fs.existsSync(path.join(rootDir, match[1]))) fail(`index.html references missing local asset ${match[1]}.`);
}

const structuredData = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
if (!structuredData) fail("index.html has no JSON-LD structured data.");
else {
  try {
    JSON.parse(structuredData);
  } catch (error) {
    fail(`JSON-LD is invalid: ${error.message}`);
  }
}

const declaredVersion = html.match(/data-version="([^"]+)"/)?.[1];
if (!declaredVersion) fail("index.html does not declare a calendar data-version.");
else {
  const versionMentions = [...html.matchAll(/(?:Current version(?::| )|softwareVersion"\s*:\s*")([^"<]+)/g)].map(match => match[1].trim());
  if (!html.includes(`aria-label="Current version ${declaredVersion}"`)) fail(`The version badge does not match ${declaredVersion}.`);
  if (!html.includes(`<h3>Current version: ${declaredVersion}</h3>`)) fail(`The version panel does not match ${declaredVersion}.`);
  if (!html.includes(`"softwareVersion": "${declaredVersion}"`)) fail(`Structured data does not match ${declaredVersion}.`);
  if (versionMentions.some(version => !version.startsWith(declaredVersion))) fail(`A current-version value does not match ${declaredVersion}.`);
}
if (!new RegExp(`data-asset-version="${declaredVersion.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-\\d{8}[a-z]?"`).test(html)) fail("The dynamic month cache-busting version is missing or inconsistent.");
const metaDescription = html.match(/<meta name="description" content="([^"]+)">/)?.[1] || "";
if (metaDescription.length < 120 || metaDescription.length > 400) fail(`Meta description should be 120-400 characters; found ${metaDescription.length}.`);
if (/3-night/i.test(metaDescription)) fail("Meta description still claims a 3-night forecast.");
const preloadedMonthPath = html.match(/<script[^>]+src="(data\/\d{4}-\d{2}\.js)(?:\?[^\"]*)?"/i)?.[1];
const defaultMonth = manifest.find(entry => entry.path === preloadedMonthPath);
if (preloadedMonthPath && !defaultMonth) fail("index.html preloads an unsupported calendar month.");
if (!preloadedMonthPath && (!html.includes("data/month-manifest.js") || !read("assets/after-dark-calendar.js").includes("await showMonth(defaultMonthId())"))) {
  fail("index.html must load the supported current month dynamically.");
}
if (!html.includes('<link rel="canonical" href="https://www.astromaniacmagazine.com/after-dark-calendar">')) fail("index.html canonical URL is missing or incorrect.");
if (!html.includes("assets/after-dark-calendar-social.png")) fail("index.html does not reference the social-sharing image.");
if (!fs.existsSync(path.join(rootDir, "assets", "after-dark-calendar-social.png"))) fail("The social-sharing image is missing.");
const versionEntries = html.match(/<ul class="amc-version-list">([\s\S]*?)<\/ul>/)?.[1].match(/<li>/g)?.length || 0;
if (versionEntries !== 3) fail(`The current-version panel must contain exactly three release entries; found ${versionEntries}.`);
const calendarScript = read("assets/after-dark-calendar.js");
try {
  const imageMapText = calendarScript.split("const wikimediaThumbnails = {")[1]?.split("\n};")[0];
  const imageMap = JSON.parse(`{${imageMapText}}`);
  for (const [, name] of calendarScript.matchAll(/wikimediaImage\("([^"]+)"/g)) {
    const image = imageMap[name];
    if (!image?.src || !image?.sourceUrl || !image?.credit || !image?.license) fail(`Target image lacks source, credit or licence: ${name}`);
  }
} catch (error) {
  fail(`Could not validate target-image attribution: ${error.message}`);
}
const calendarCss = read("assets/after-dark-calendar.css");
const inlineLoader = read("assets/squarespace-inline.js");
const squarespaceInstall = read("SQUARESPACE_EMBED.md");
if (!calendarScript.includes('scroll-snap') && !calendarCss.includes("scroll-snap-type: x mandatory")) fail("The mobile day carousel is missing mandatory scroll snapping.");
if (!calendarScript.includes("activateMobileDay")) fail("The mobile day activation controller is missing.");
if (!html.includes("Sources and logs")) fail("The sources section title has not been updated.");
if (!html.includes('id="amc-back-to-top"')) fail("The mobile back-to-top control is missing.");
if (calendarScript.includes('amc-expanded-observing-title">Observing conditions')) fail("The redundant expanded observing summary is still rendered.");
if (calendarScript.includes("Moon brightness")) fail("Target cards still show Moon brightness instead of constellation.");
if (!calendarScript.includes("targetConstellation") || !calendarScript.includes("<em>Constellation</em>")) fail("Target-card constellation calculation is missing.");
if (calendarScript.includes("data-now-time")) fail("The Moon chart still uses the old time-only NOW label.");
if (!calendarScript.includes("data-now-detail") || !calendarScript.includes("dateLabel") || !calendarScript.includes("altitude")) fail("The Moon chart NOW marker is missing time, date or altitude context.");
if (calendarScript.includes('chartMarker(rise') || calendarScript.includes('chartMarker(set')) fail("Rise/set markers are still added to the Moon chart.");
if (!calendarScript.includes("Outside the 7-day forecast window")) fail("Days beyond the weather horizon do not explain forecast availability.");
if (!calendarCss.includes("grid-template-columns: repeat(3, minmax(0, 1fr))")) fail("Sources and logs are not arranged in three compact columns.");
if (!calendarCss.includes(".amc-version-panel h3") || !calendarCss.includes("color: var(--accent)")) fail("The current-version heading is not theme adaptive.");
if (!read("data/common.js").includes("seestar-s50-pro-smart-telescope-review")) fail("The Seestar S50 Pro review is missing from related articles.");
if (!inlineLoader.includes('id="amc-after-dark-calendar"') || !inlineLoader.includes(`data-version="${declaredVersion}"`)) fail("The Squarespace inline loader is missing or has the wrong version.");
if (!inlineLoader.includes(`const build = "${declaredVersion}-`)) fail("The Squarespace inline loader cache key does not match the calendar version.");
if (!squarespaceInstall.includes("adc-inline-calendar") || !squarespaceInstall.includes("assets/squarespace-inline.js")) fail("The current Squarespace installation does not use the inline loader.");
const currentInstall = squarespaceInstall.split("## Legacy iframe installation")[0];
if (/<iframe\b/i.test(currentInstall)) fail("The current Squarespace installation still contains an iframe.");

const catalogue = JSON.parse(read("data/openngc.json"));
const identities = new Set();
const messierIds = new Set();
for (const [id, ra, dec, m] of catalogue) {
  if (!id || identities.has(id) || !Number.isFinite(ra) || ra < 0 || ra >= 24 || !Number.isFinite(dec) || Math.abs(dec)>90) fail("Invalid catalogue entry " + id);
  identities.add(id);
  if (m) {
    if (!Number.isInteger(m) || m < 1 || m > 110 || messierIds.has(m)) fail("Invalid Messier number " + m);
    messierIds.add(m);
  }
}
if (catalogue.length < 12900 || messierIds.size !== 110) fail("Incomplete chart catalogue.");
const audit2027 = JSON.parse(read("data/2027-audit.json"));
for (const season of audit2027.seasons) {
  const data = context.window.AMC_MONTH_DATA[`2027-${String(season.month).padStart(2, "0")}`];
  const event = data?.eventData[season.day]?.find(event => /equinox|solstice|Earth at (Perihelion|Aphelion)/i.test(event.title));
  if (!event?.copy.includes(`${season.time} UTC`)) fail(`2027 ${season.phenom} differs from USNO on month ${season.month}`);
}
for (const [day, time] of [[1, "06:08"], [30, "18:59"]]) {
  if (!december.eventData[day]?.some(event => event.type === "moon" && event.copy.includes(`${time} UTC`))) fail(`December ${day} last-quarter event must retain its own USNO time.`);
}
for (let month = 1; month <= 12; month++) {
  const id = `2027-${String(month).padStart(2, "0")}`;
  const data = context.window.AMC_MONTH_DATA?.[id];
  if (!manifestIds.has(id) || !data) { fail(`Missing 2027 month: ${id}`); continue; }
  for (const phase of audit2027.phases.filter(item => item.month === month)) {
    if (!data.exactMoon[phase.day]?.endsWith(`${phase.time} UTC`)) fail(`${id} phase time differs from USNO on ${phase.day}`);
    const target = { "New Moon": 0, "First Quarter": 90, "Full Moon": 180, "Last Quarter": 270 }[phase.phase];
    const angle = context.Astronomy.MoonPhase(new Date(`${id}-${String(phase.day).padStart(2, "0")}T${phase.time}:00Z`));
    const error = Math.abs(((angle-target+540)%360)-180);
    if (error > .05) fail(`${id} phase does not independently agree with Astronomy Engine: ${error} degrees`);
  }
  if (data.monthIntel.length !== 4) fail(`${id} must have four highlights.`);
  for (const [, day, name, time] of audit2027.meteorPredictions.filter(item => item[0] === month)) {
    if (!data.eventData[day]?.some(event => event.type === "meteor" && event.title.startsWith(name) && (!time || event.copy.includes(time)))) fail(`${id} missing or mistimed IMO shower ${name}`);
  }
}
const futureEvents = Object.values(context.window.AMC_MONTH_DATA).filter(data => data.MONTH.year === 2027).flatMap(data => Object.values(data.eventData).flat());
if (futureEvents.filter(event => event.type === "eclipse").length !== 5) fail("2027 must contain five catalogued eclipses, including the marginal July graze.");

if (failures.length) {
  console.error(`Calendar validation failed (${failures.length} issue${failures.length === 1 ? "" : "s"}):`);
  failures.forEach(message => console.error(`- ${message}`));
  process.exitCode = 1;
} else {
  console.log(`Calendar validation passed: ${manifest.length} months, ${manifest.reduce((sum, entry) => sum + context.window.AMC_MONTH_DATA[entry.id].MONTH.days, 0)} calendar days, sources and structured data checked.`);
}
