(() => {
  "use strict";

  const synodicMonth = 29.530588853;
  const knownNewMoon = Date.UTC(2026, 6, 14, 9, 43);

  function event(type, title, copy, fact, sourceIds, mediaAsset) {
    return { type, title, copy, fact, sourceIds, media: mediaAsset || null };
  }

  function nasaImage(src, link) {
    return { src, link };
  }

  function localAsset(file) {
    const script = typeof document !== "undefined" ? document.currentScript : null;
    return script?.src ? new URL(`../assets/${file}`, script.src).href : `assets/${file}`;
  }

  function buildMoonData(year, monthIndex, days) {
    const moonData = {};
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(Date.UTC(year, monthIndex, day, 12));
      const age = moonAge(date);
      moonData[day] = {
        frame: moonFrame(year, monthIndex, day),
        phase: moonIllumination(date, age),
        age,
        distance: moonDistance(date, age)
      };
    }
    return moonData;
  }

  function moonFrame(year, monthIndex, day) {
    const start = Date.UTC(year, 0, 1, 12);
    const sample = Date.UTC(year, monthIndex, day, 12);
    return 13 + Math.round((sample - start) / 86400000) * 24;
  }

  function moonAge(date) {
    try {
      const angle = window.Astronomy?.MoonPhase?.(date);
      if (Number.isFinite(angle)) return (((angle % 360) + 360) % 360) / 360 * synodicMonth;
    } catch {}
    const elapsed = (date.getTime() - knownNewMoon) / 86400000;
    return ((elapsed % synodicMonth) + synodicMonth) % synodicMonth;
  }

  function moonIllumination(date, age) {
    try {
      const info = window.Astronomy?.Illumination?.(window.Astronomy.Body.Moon, date);
      if (Number.isFinite(info?.phase_fraction)) return info.phase_fraction * 100;
    } catch {}
    return 50 * (1 - Math.cos((age / synodicMonth) * Math.PI * 2));
  }

  function moonDistance(date, age) {
    try {
      const astronomy = window.Astronomy;
      const vector = astronomy?.GeoVector?.(astronomy.Body.Moon, date, false);
      const au = typeof vector?.Length === "function"
        ? vector.Length()
        : Math.hypot(vector?.x || 0, vector?.y || 0, vector?.z || 0);
      if (Number.isFinite(au) && Number.isFinite(astronomy?.KM_PER_AU)) return Math.round(au * astronomy.KM_PER_AU);
    } catch {}
    return Math.round(384400 + 22000 * Math.sin((age / synodicMonth) * Math.PI * 2));
  }

  function phasePath(age) {
    const angle = age / synodicMonth * Math.PI * 2;
    const waxing = angle < Math.PI;
    const x = Math.abs(Math.cos(angle)) * 48;
    const crescent = Math.cos(angle) >= 0;
    const side = waxing ? 1 : 0;
    return `M50 2 A48 48 0 0 ${side} 50 98 A${Math.max(.01, x)} 48 0 0 ${crescent ? 1-side : side} 50 2 Z`;
  }

  function phaseDiagram(age) {
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>Illustrative lunar phase</title><circle cx="50" cy="50" r="48" fill="#1b2028"/><path d="${phasePath(age)}" fill="#e0dfda"/></svg>`);
  }

  const sources = {
    nasaMediaUsage: {
      label: "NASA image use guidance",
      url: "https://www.nasa.gov/nasa-brand-center/images-and-media/",
      note: "NASA-origin imagery is generally not subject to US copyright; individual source pages and third-party credits still govern specific images. Target image sources and licences are linked under Sources and logs."
    },
    nasaSvs: {
      label: "NASA SVS 2026 Moon Phase and Libration",
      url: "https://svs.gsfc.nasa.gov/5587/",
      note: "NASA's 2026 lunar visualisation is a phase reference; calendar thumbnails use a locally hosted NASA LRO near-side image with the illuminated fraction calculated by Astronomy Engine. The illustration does not reproduce daily libration."
    },
    nasaMoonTexture: {
      label: "NASA LRO lunar near-side image",
      url: "https://science.nasa.gov/resource/lunar-near-side/",
      note: "Lunar surface image: NASA/Goddard Space Flight Center/Arizona State University. Hosted with the calendar so phase thumbnails do not depend on third-party frame requests."
    },
    astronomyEngine: {
      label: "Astronomy Engine",
      url: "https://github.com/cosinekitty/astronomy",
      note: "Moon phase, distance, altitude, azimuth, rise/set and twilight use Astronomy Engine. Moon position is sampled at 21:00 local time, with azimuth from true north and standard atmospheric refraction. Rise/set uses each actual local civil day, including DST changes; horizon, terrain and unusual weather can affect observations. Cross-checked against USNO rise/set and JPL Horizons position references."
    },
    openMeteo: {
      label: "Open-Meteo Forecast API",
      url: "https://open-meteo.com/en/docs",
      note: "The local 7-night forecast uses Open-Meteo hourly cloud cover, humidity, temperature, dew point, precipitation probability, wind speed and gusts, visibility, CAPE, WMO weather codes and location timezone. Transparency and seeing are planning estimates derived from these inputs, not dedicated astronomy forecast models. Overall uses Poor (<45), Average (45–63), Fair (64–77), Good (78–89), Excellent (90+), with additional cloud, precipitation, fog and wind limits. Each dash, graph selection and Overall tile uses one four-hour interval. Cloud is the mean of instantaneous hourly samples. Gusts and precipitation probability use the highest hourly value for the four hours ending within the window. Incomplete intervals have no rating."
    },
    openMeteoGeo: {
      label: "Open-Meteo Geocoding API",
      url: "https://open-meteo.com/en/docs/geocoding-api",
      note: "Manual place-name search uses Open-Meteo geocoding for coordinates and timezone, then the calendar recalculates local astronomical timing and weather."
    },
    fullMoonNames: {
      label: "The Old Farmer's Almanac Full Moon names",
      url: "https://www.almanac.com/full-moon-names",
      note: "Popular traditional Full Moon names are included for familiarity; names have varied cultural origins and are not formal astronomical terms."
    },
    bigDataCloud: {
      label: "BigDataCloud Reverse Geocoding",
      url: "https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api",
      note: "Browser current-location names use BigDataCloud's free reverse geocoding endpoint; coordinates still come directly from the browser geolocation permission flow."
    },
    targetSizes: {
      label: "NASA Messier catalogue and LCO angular-size guide",
      url: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/",
      note: "Target-card apparent sizes use catalogue angular dimensions for Messier/deep-sky objects and standard angular-size ranges for the Moon and planets; variable objects are labelled variable."
    },
    simbad: {
      label: "SIMBAD Astronomical Database",
      url: "https://simbad.cds.unistra.fr/simbad/",
      note: "Deep-sky target coordinates and catalogue identities are cross-checked against the SIMBAD database operated by CDS, Strasbourg."
    },
    nasaImages: {
      label: "NASA Hubble and science image library",
      url: "https://science.nasa.gov/asset/hubble/noao-image-of-the-horsehead-nebula/",
      note: "The standard optical Horsehead Nebula thumbnail is credited to Travis Rector (NOAO); other NASA/JPL/Hubble target images are labelled by subject."
    },
    esoImages: {
      label: "ESO Double Cluster image",
      url: "https://www.eso.org/public/images/b02/",
      note: "The Double Cluster in Perseus image is credited to ESO/S. Brunier."
    },
    astromaniacReviews: {
      label: "Astromaniac Magazine reviews",
      url: "https://www.astromaniacmagazine.com/reviews",
      note: "Article and review indexes, Artemis II and Webb mission features reviewed in November 2026; all 35 catalogue links rechecked 11 November 2026. Two contextual links per night keep recommendations focused; no live scraping or extra runtime requests."
    },
    astromaniacArticles: {
      label: "Astromaniac Magazine articles",
      url: "https://www.astromaniacmagazine.com/articles",
      note: "Article recommendations are selected from Astromaniac Magazine's current articles index and matched to the night's Moon, sky and launch context."
    }
  };

  const articleData = {
    satelliteTrails: {"title":"How a Million More Satellites Could Change the Night Sky","url":"https://www.astromaniacmagazine.com/articles/a-million-new-spacex-satellites-will-destroy-the-night-sky-for-everyone-on-earth","image":"https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/988e7f9e-9754-47cb-81ae-9052d20ff83f/Stefano+Pellegrini.jpg?format=500w","kind":"Article"},
    plannerGuide: {"title":"After Dark Calendar: An All-in-One Astrophotography Planner","url":"https://www.astromaniacmagazine.com/articles/after-dark-calendar-an-all-in-one-astrophotography-planner","image":"https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/79484bdd-08ca-43dd-aad0-8e408175da81/Poster_00000.jpg?format=500w","kind":"Article"},
    panelV5Review: {"title":"WandererCover V5 Basic Motorised Flat Panel","url":"https://www.astromaniacmagazine.com/reviews/wanderercover-v5-basic-motorised-flat-panel-lightweight-and-affordable-with-compromises","image":"https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/c4ce0d15-4542-4414-b22a-ee801706bd1b/WandererCover+V5+Basic+Review+-+Astromaniac+Magazine+1.jpg?format=500w","kind":"Review"},
    miniRotatorReview: {"title":"WandererRotator Mini V2","url":"https://www.astromaniacmagazine.com/reviews/wandererrotator-mini-v2","image":"https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1745157537901-XR0N5N0B3EGYQC7XUNMM/WandererRotator+Mini+V2+Review+by+Astromaniac+Magazine+1.jpg?format=500w","kind":"Review"},
    am5Review: {"title":"ZWO AM5N Harmonic Equatorial Mount","url":"https://www.astromaniacmagazine.com/reviews/zwo-am5n","image":"https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1729295327770-4FWAL7FX2Z2FD8O5OAMO/ZWO+AM5N.jpg?format=500w","kind":"Review"},

    stargazingAutumn: {
      title: "Get Into Stargazing This Autumn – A Beginner’s Guide",
      url: "https://www.astromaniacmagazine.com/articles/get-into-stargazing-this-autumn-a-beginners-guide",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6af0ad1c90e8f318141a0c09/1794157852264/unsplash-image-yBgC-qVCxMg.jpg?format=750w",
      kind: "Guide"
    },
    seestarS30PlusReview: {
      title: "Seestar S30 Plus Review: Has ZWO Found the Sweet Spot?",
      url: "https://www.astromaniacmagazine.com/reviews/seestar-s30-plus-review-has-zwo-found-the-sweet-spot-of-smart-telescopes",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/671029297d44974c85141aa0/6af205ee17768a3f41b7a823/1794350605642/Seestar+S30+Plus+Review+by+Astromaniac+Magazine.jpg?format=750w",
      kind: "Review"
    },
    apolloSolarReview: {
      title: "Player One Apollo 428M MAX Pro: A Cooled Solar Camera",
      url: "https://www.astromaniacmagazine.com/reviews/player-one-apollo-428m-max-pro-camera-a-cooled-solar-camera-with-a-mission",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6af0ed8d804d0c65c28c3e01/1794174349724/PlayerOne+Apollo+428M+MAX+Pro+Review+-+Astromaniac+Magazine.jpg?format=750w",
      kind: "Review"
    },
    "pixInsight": {"title": "PixInsight Through the Years: How the Astrophotography Landscape Is Changing", "url": "https://www.astromaniacmagazine.com/articles/pixinsight-through-the-years-how-the-astrophotography-landscape-is-changing", "image": "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6ac28688c5665f2e714f205a/1791133320521/PixInsight+Article+Poster.jpg?format=750w", "kind": "Article"},
    "remoteHosting": {"title": "Remote Telescope Hosting: Why Astrophotographers Are Moving to Darker Skies", "url": "https://www.astromaniacmagazine.com/articles/remote-telescope-hosting-why-astrophotographers-are-moving-to-darker-skies", "image": "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6aa2df946099b129b01bbe62/1789058964502/Remote+Hosting+Observatories+-+Astromaniac+Magazine.jpg?format=750w", "kind": "Article"},
    "wandererBoxReview": {"title": "WandererBox PLUS V3: A 150g Powerhouse", "url": "https://www.astromaniacmagazine.com/reviews/wandererbox-plus-v3-a-power-house-in-a-150g-box", "image": "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6a974662c90e0742ca2cbf8e/1788298850793/Wanderer+Vixen+Dovetail+Bracket+Kit+For+WandererBox+-+Astromaniac+Magazine.jpg?format=750w", "kind": "Review"},
    deepSky: {
      title: "Astrophotography Anywhere: Best Deep-Sky Targets for Light-Polluted and Dark-Sky Locations",
      url: "https://www.astromaniacmagazine.com/articles/astrophotography-anywhere-best-deep-sky-targets-for-light-polluted-and-dark-sky-locations",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/67cdb38f2b2e3d32a212902d/1741534096005/Astromaniac+Magazine_light-pollution-bortle-class.jpeg?format=750w",
      kind: "Article"
    },
    moon: {
      title: "Supermoon: How An Illusion Makes The Full Moon Appear Bigger Than It Really Is",
      url: "https://www.astromaniacmagazine.com/articles/supermoon-how-an-illusion-makes-the-full-moon-appear-bigger-than-it-really-is",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/695c22f72e97d326b10fb19b/1767645945673/unsplash-image-ve_uN9V8xqU.jpg?format=750w",
      kind: "Article"
    },
    solarEclipse2026: {
      title: "The 2026 Solar Eclipse: A Complete Guide to Seeing, Understanding and Photographing It",
      url: "https://www.astromaniacmagazine.com/articles/the-2026-solar-eclipse-a-complete-guide-to-seeing-understanding-and-photographing-it",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6a760d78ee0be16754810be8/1786121592847/unsplash-image-rjEoFD8l1vo.jpg?format=750w",
      kind: "Article"
    },
    launch: {
      title: "What's Gone Wrong Between Nasa And Elon Musk's SpaceX?",
      url: "https://www.astromaniacmagazine.com/articles/whats-gone-wrong-between-nasa-and-elon-musks-spacex",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6932cf67dc074a59f9ad6b17/1764937575242/file-20251102-56-e4dr6q.jpg?format=750w",
      kind: "Article"
    },
    numbers: {
      title: "The Big Seven: Why Numbers Matter in Astrophotography",
      url: "https://www.astromaniacmagazine.com/articles/why-numbers-matter-in-astrophotography",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/67111efb41ec1c4994ea1b3f/6863d7553631d3567ba056c0/1769689545951/unsplash-image--h8Od9ze-0o.jpg?format=750w",
      kind: "Article"
    },
    telescope: {
      title: "A New Generation of Telescopes Will Probe The Unknown Unknowns",
      url: "https://www.astromaniacmagazine.com/articles/new-generation-of-telescopes",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6728c6e99ebd4e6e30e98fed/1730725615439/The+Rubin+Observatory.jpeg?format=750w",
      kind: "Article"
    },
    planetary: {
      title: "A Real Treat for Skywatchers: Rare Planetary Parade",
      url: "https://www.astromaniacmagazine.com/articles/rare-planetary-parade",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/67bf4450e47c4e7a2363bac1/1740588112827/Astromaniac+Magazine_planets+alignment.jpg?format=750w",
      kind: "Article"
    },
    lightPollution: {
      title: "Light Pollution Has Cut Humanity's Ancient Connection With The Stars",
      url: "https://www.astromaniacmagazine.com/articles/light-pollution",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/68fde30033288c43fc363513/1761469184940/unsplash-image-m_MdXo-axyg.jpg?format=750w",
      kind: "Article"
    },
    accessories: {
      title: "14 Underrated Astrophotography Accessories That Will Transform Your Workflow",
      url: "https://www.astromaniacmagazine.com/articles/14-underrated-astrophotography-accessories-that-will-transform-your-workflow",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/697b5133508dce356f001036/1769689395970/14+Underrated+Astrophotography+Accessories+That+Will+Transform+Your+Workflow.jpg?format=750w",
      kind: "Article"
    },
    sqmReview: {
      title: "Measure Sky Quality to Tackle Light Pollution",
      url: "https://www.astromaniacmagazine.com/reviews/unihedron-sky-quality-meter-lu",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/69cae3ad9ca09f06a1530400/1774904243635/Sky+Quality+Meter+by+Unihedron+Astromaniac+Magazine+Review+3.jpg?format=750w",
      kind: "Review"
    },
    zwoReview: {
      title: "ZWO AM5N Harmonic Equatorial Mount: A New Era Begins!",
      url: "https://www.astromaniacmagazine.com/reviews/zwo-am5n",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6795069bb508a23893983874/1737819803394/ZWO+AM5N.jpg?format=750w",
      kind: "Review"
    },
    artemis: {
      title: "Artemis II Mission Report",
      url: "https://www.astromaniacmagazine.com/artemis-ii-mission-report",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/69f5d439ea3120577a2c7a59/1790608785392/Artemis+II+Affiche+V2.jpg?format=750w",
      kind: "Mission Report"
    },
    jamesWebb: {
      title: "James Webb: Inside the Mission",
      url: "https://www.astromaniacmagazine.com/james-webb-space-telescope-inside-the-mission",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6a21a0959d129d02efd4a563/1780588693283/NASA%E2%80%99s+Webb+Delivers+Deepest+Infrared+Image+of+Universe+Yet.jpg?format=750w",
      kind: "Mission Guide"
    },
    darkStars: {
      title: "When Darkness Shines: How Dark Stars Could Illuminate The Early Universe",
      url: "https://www.astromaniacmagazine.com/articles/when-darkness-shines-how-dark-stars-could-illuminate-the-early-universe",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6a21a49af2f64d69b394e4f8/1780589722203/NASA%E2%80%99s+Webb+Delivers+Deepest+Infrared+Image+of+Universe+Yet.jpg?format=750w",
      kind: "Article"
    },
    lunarLife: {
      title: "The Unseen Challenges Of Life On The Moon",
      url: "https://www.astromaniacmagazine.com/articles/the-unseen-challenges-of-life-on-the-moon",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/69d58a8a41aa4877850635b0/1775602318842/NASA+Earthrise.jpg?format=750w",
      kind: "Article"
    },
    marsLife: {
      title: "Molecules Found In Martian Rock Hint At Ancient Life",
      url: "https://www.astromaniacmagazine.com/articles/molecules-found-in-martian-rock-hint-at-ancient-life",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/69c06f742b5c1a4793c5a9be/1774219124136/Molecules+found+in+Martian+rock+hint+at+ancient+life+%E2%80%93+new+study.jpg?format=750w",
      kind: "Article"
    },
    spaceDebris: {
      title: "Space Debris: Will It Take A Catastrophe For Nations To Take The Issue Seriously?",
      url: "https://www.astromaniacmagazine.com/articles/space-debris-will-it-take-a-catastrophe-for-nations-to-take-the-issue-seriously",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6945881d78a9133f02890892/1766164509760/Space+debris.jpg?format=750w",
      kind: "Article"
    },
    earthLike: {
      title: "Our Quest To Find A Truly Earth-like Planet In Deep Space",
      url: "https://www.astromaniacmagazine.com/articles/our-quest-to-find-a-truly-earth-like-planet-in-deep-space",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6901f490b715376eb1ae5163/1761735824711/unsplash-image-2ZzOkyyShIc.jpg?format=750w",
      kind: "Article"
    },
    planetNine: {
      title: "The Hunt For Planet Nine",
      url: "https://www.astromaniacmagazine.com/articles/the-hunt-for-planet-nine-why-there-could-still-be-something-massive-at-the-edge-of-the-solarnbspsystem",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/689b6a2e04a17d214f5744e8/1755015726825/Planet_nine_artistic_plain.png?format=750w",
      kind: "Article"
    },
    rubin: {
      title: "Could The First Images From The Vera Rubin Telescope Change How We View Space For Good?",
      url: "https://www.astromaniacmagazine.com/articles/could-the-first-images-from-the-vera-rubin-telescope-change-how-we-view-space-for-good",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/689a002d2352f55305f9fae7/1754923053949/The+Lagoon+Nebula+-+Astromaniac+Magazine.jpg?format=750w",
      kind: "Article"
    },
    earliestGalaxies: {
      title: "The Earliest Galaxies Formed Amazingly Fast",
      url: "https://www.astromaniacmagazine.com/articles/the-earliest-galaxies-formed-amazingly-fast",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/67329fdca137590340b1bcb5/1731370972851/IC+2163+and+NGC+2207+galaxies.jpg?format=750w",
      kind: "Article"
    },
    lunarClock: {
      title: "Humans Have An Internal Lunar Clock – But Light Pollution Is Disrupting It",
      url: "https://www.astromaniacmagazine.com/articles/humans-have-an-internal-lunar-clock-but-light-pollution-is-disrupting-it",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1761469923471-BKN13XDPSQ214ZLEZQ42/unsplash-image-b1zSvNTakfQ.jpg?format=750w",
      kind: "Article"
    },
    darkEnergy: {
      title: "The Death of Dark Energy Is A False Alarm – The Universe Is Still Accelerating",
      url: "https://www.astromaniacmagazine.com/articles/the-death-of-dark-energy-is-a-false-alarm-the-universe-is-still-accelerating",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/437c55bc-fdc0-49ab-87bd-ea41ef0b6d70/55455270035_6f263b870a_k.jpg?format=750w",
      kind: "Article"
    },
    wormholes: {
      title: "Wormholes May Not Exist – What They Reveal About Time and the Universe",
      url: "https://www.astromaniacmagazine.com/articles/wormholes-may-not-exist-weve-found-they-reveal-something-deeper-about-time-and-the-universe",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1770575899713-NPRVP19L1754XXK606JG/Wormholes+may+not+exist.jpg?format=750w",
      kind: "Article"
    },
    asi6200Review: {
      title: "ZWO ASI6200MC Pro: The Full-Frame Promise In Astrophotography",
      url: "https://www.astromaniacmagazine.com/reviews/zwo-asi6200mc-pro",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/807dd1bd-d4dd-4e3d-8c84-6d9549430fbb/Astromaniac+Magazine+review+-+ZWO+ASI6200MC+Pro.jpg?format=750w",
      kind: "Review"
    },
    seestarS50ProReview: {
      title: "Seestar S50 Pro Smart Telescope: Let’s Get Serious.",
      url: "https://www.astromaniacmagazine.com/reviews/seestar-s50-pro-smart-telescope-review",
      image: "https://static1.squarespace.com/static/6707b4b3f2000e3c80442056/t/6a901d9e40bc2c3e1eb1ac20/1787829662772/Seestar+S50+Pro+Review+by+Astromaniac+Magazine.jpg?format=750w",
      kind: "Review"
    },
    atr2600Review: {
      title: "ToupTek ATR2600C: A Serious Challenger to APS-C DSO Cameras",
      url: "https://www.astromaniacmagazine.com/reviews/touptek-atr2600c-astronomy-cooled-camera",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1775051213494-M1V62KD5LYFQJDR1JKGO/ToupTek+ATR2600C+-+Astromaniac+Magazine+Review+1.jpg?format=750w",
      kind: "Review"
    },
    falconReview: {
      title: "Falcon Rotator v2: Meticulously Crafted Camera Rotator",
      url: "https://www.astromaniacmagazine.com/reviews/pegasus-astro-falcon-rotator-v2",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/ac0352c5-f20a-4aaa-9aa9-d0872373f472/Falcon+Rotator+v2+Review+by+Astromaniac+Magazine.jpg?format=750w",
      kind: "Review"
    },
    flatPanelReview: {
      title: "WandererCover V4-EC: Automating a Crucial Part of Astrophotography",
      url: "https://www.astromaniacmagazine.com/reviews/wanderercover-v4-ec-motorised-flat-panel",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/66aa67ec-b983-41c1-a150-60b836020f85/WandererCover+V4-EC+Review+-+Astromaniac+Magazine+2.jpg?format=750w",
      kind: "Review"
    },
    powerReview: {
      title: "SV241 Pro Astro Power Controller: Budget-Friendly and Built To Compete",
      url: "https://www.astromaniacmagazine.com/reviews/astro-power-controller-sv241-pro-svbony",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/98eb2616-1397-412e-abb2-e8c12349f989/12_20250901175456_2630.jpg?format=750w",
      kind: "Review"
    },
    monitorReview: {
      title: "BenQ 27-inch 5K IPS Monitor for Astrophotography",
      url: "https://www.astromaniacmagazine.com/reviews/benq-27-5k-ips-monitor-the-search-for-the-ideal-astrophotography-display",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/9c223112-c03e-42aa-884b-852fe7ce3b8d/Benq+PD2730S+monitor+review+for+astrophotography+-+Astromaniac+Magazine+1.jpg?format=750w",
      kind: "Review"
    },
    askar80Review: {
      title: "Askar 80ED: Astonishingly Light and Budget-Friendly",
      url: "https://www.astromaniacmagazine.com/reviews/askar80ed",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/588d0e8c-efa5-4692-b966-30e2f175a051/Askar+80ED+Review+by+Astromaniac+Magazine+1.jpg?format=750w",
      kind: "Review"
    },
    sqa55Review: {
      title: "Askar SQA55: A Portable Powerhouse for Deep-Sky Astrophotography",
      url: "https://www.astromaniacmagazine.com/reviews/askar-sqa55",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/1744487612362-TNCJZHYOR90KQSU6X2B4/Askar+SQA55+Review+by+Astromaniac+Magazine.jpg?format=750w",
      kind: "Review"
    },
    askar103Review: {
      title: "Askar 103APO Refractor Telescope: A Leap Forward?",
      url: "https://www.astromaniacmagazine.com/reviews/askar103apo",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/c0251c0e-c224-4096-91fb-e0a070181934/Askar+103APO+Field+Correctors+Optional.jpg?format=750w",
      kind: "Review"
    },
    ts130Review: {
      title: "TS-Optics Photoline 130mm: Big Optics, Full-Frame Ready",
      url: "https://www.astromaniacmagazine.com/reviews/ts-optics130apo",
      image: "https://images.squarespace-cdn.com/content/v1/6707b4b3f2000e3c80442056/a0644de6-409e-474d-8397-d0af87800e41/TS-Optics+130mm+Telescope.png?format=750w",
      kind: "Review"
    }
  };

  const media = {
    milkyWay: nasaImage("https://images-assets.nasa.gov/image/PIA13974/PIA13974~medium.jpg", "https://images.nasa.gov/details/PIA13974"),
    lagoon: nasaImage("https://assets.science.nasa.gov/content/dam/science/missions/hubble/nebulae/emission/Hubble_M8_ACS_1_flat_FINAL.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg", "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-8/"),
    trifid: nasaImage("https://assets.science.nasa.gov/dynamicimage/assets/science/missions/hubble/releases/2026/04/STScI-01KM5VPG2R1WX1SY7ASDJ9JEV5.jpg?w=900", "https://science.nasa.gov/asset/hubble/trifid-nebula-wide-field-camera-3-image/"),
    comet: nasaImage("https://assets.science.nasa.gov/content/dam/science/psd/solar/2023/07/hartley2_main.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg", "https://science.nasa.gov/solar-system/comets/"),
    pleiades: nasaImage("https://assets.science.nasa.gov/dynamicimage/assets/science/missions/hubble/releases/2000/12/STScI-01EVT9S49SBSG3HS70G8GW5PRJ.tif?w=900", "https://science.nasa.gov/asset/hubble/ghostly-reflections-in-the-pleiades/"),
    saturn: nasaImage(localAsset("highlight-saturn-nasa.jpg"), "https://images.nasa.gov/details/PIA06193"),
    meteor: nasaImage("https://images-assets.nasa.gov/image/NHQ202508030001/NHQ202508030001~medium.jpg", "https://images.nasa.gov/details/NHQ202508030001"),
    cluster: nasaImage("https://assets.science.nasa.gov/dynamicimage/assets/science/missions/hubble/releases/2000/12/STScI-01EVT9S49SBSG3HS70G8GW5PRJ.tif?w=900", "https://science.nasa.gov/asset/hubble/ghostly-reflections-in-the-pleiades/"),
    planets: nasaImage(localAsset("highlight-planets-nasa.jpg"), "https://science.nasa.gov/resource/our-solar-system/"),
    uranus: nasaImage(localAsset("highlight-uranus-nasa.jpg"), "https://science.nasa.gov/resource/uranus-as-seen-by-nasas-voyager-2/"),
    venus: nasaImage("https://images-assets.nasa.gov/image/PIA00104/PIA00104~medium.jpg", "https://images.nasa.gov/details/PIA00104"),
    sun: nasaImage(localAsset("highlight-sun-nasa.jpg"), "https://science.nasa.gov/photojournal/image-of-sun-from-nasas-solar-dynamics-observatory/"),
    eclipse: nasaImage(localAsset("highlight-eclipse-nasa.png"), "https://science.nasa.gov/image-article/centers-and-facilities/goddard/2024-total-solar-eclipse-prediction-vs-reality/")
  };

  window.AMC_SHARED = {
    articleData,
    localAsset,
    phaseDiagram,
    phasePath,
    buildMoonData,
    event,
    media,
    nasaImage,
    sources
  };
})();
