// Audited 2026-12-31. See 2027-audit.json for source records and prediction limits.
(() => {
  "use strict";
  const shared = window.AMC_SHARED;
  const data = {
  "id": "2027-01",
  "MONTH": {
    "year": 2027,
    "monthIndex": 0,
    "days": 31
  },
  "exactMoon": {
    "7": "New Moon 20:24 UTC",
    "15": "First Quarter 20:34 UTC",
    "22": "Wolf Moon (Full Moon) 12:17 UTC",
    "29": "Last Quarter 10:55 UTC"
  },
  "eventData": {
    "1": [
      {
        "type": "sky",
        "title": "Spica near the Moon",
        "copy": "Spica passes 2.8° north of the Moon around 00:29 UTC. Use a short exposure to keep the bright lunar limb sharp.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "3": [
      {
        "type": "sky",
        "title": "Earth at Perihelion",
        "copy": "At 02:33 UTC, Earth reaches perihelion. This orbital distance marker does not cause Earth's seasons.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoSeasons2027"
        ],
        "mediaKey": "sun"
      },
      {
        "type": "sky",
        "title": "Venus at greatest western elongation",
        "copy": "Look for Venus near the crescent Moon before sunrise. It reaches greatest western elongation, about 47° from the Sun, around 19:00 UTC.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "almanac2027",
          "nasaJanuary2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "4": [
      {
        "type": "meteor",
        "title": "Quadrantids meteor shower peak",
        "copy": "Peak estimates span 03:30–05:45 UTC. Europe and northern Africa are well placed. Look before dawn under dark skies. The waning crescent should cause little interference.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "imo2027",
          "imoQuadrantids"
        ],
        "mediaKey": "meteor"
      },
      {
        "type": "sky",
        "title": "Moon near Antares",
        "copy": "Antares passes 0.3° north of the Moon around 16:34 UTC. Use a short exposure for the waning crescent and a longer frame for the orange supergiant.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "7": [
      {
        "type": "moon",
        "title": "New Moon",
        "copy": "New Moon occurs at 20:24 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      },
      {
        "type": "moon",
        "title": "Moon at apogee",
        "copy": "At 08:10 UTC the Moon is roughly 406,610 km from Earth’s centre. New Moon follows later today, so plan a dark-sky session instead of lunar imaging.",
        "fact": "UTC prediction. Check the local horizon and timing for your observing site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": null
      }
    ],
    "15": [
      {
        "type": "moon",
        "title": "First Quarter",
        "copy": "First Quarter occurs at 20:34 UTC. The evening terminator offers strong relief for lunar imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "18": [
      {
        "type": "sky",
        "title": "Moon near the Pleiades",
        "copy": "The Pleiades pass 1.1° south of the Moon around 08:46 UTC. Allow extra space around the cluster. Moonlight will hide most of its faint blue dust.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "pleiades"
      }
    ],
    "21": [
      {
        "type": "sky",
        "title": "Moon at perigee",
        "copy": "The Moon reaches a distance of about 357,285 km from Earth’s centre at 21:49 UTC, less than a day before full Moon. Try a matched focal-length comparison with a more distant full Moon.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      },
      {
        "type": "sky",
        "title": "Pollux beside the Moon",
        "copy": "Pollux passes 4.4° north of the Moon around 23:18 UTC. Try a field wider than 6° and bracket exposures to control the near-full Moon’s glare.",
        "fact": "UTC prediction. Check the local horizon and timing for your observing site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "22": [
      {
        "type": "moon",
        "title": "Wolf Moon (Full Moon)",
        "copy": "Full Moon occurs at 12:17 UTC. This is the closest full Moon of 2027. Look for the foreshortened craters Kircher and Schomberger near the southern limb.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027",
          "fullMoonNames",
          "nasaJanuary2027"
        ],
        "mediaKey": null
      }
    ],
    "23": [
      {
        "type": "sky",
        "title": "Comet Encke after sunset",
        "copy": "On 23–25 January, northern observers can try for 2P/Encke low in the west after sunset. Use a telescope and check its position for each evening.",
        "fact": "Brightness is uncertain. Wait until the Sun is below the horizon.",
        "sourceIds": [
          "nasaJanuary2027"
        ],
        "mediaKey": null
      }
    ],
    "24": [
      {
        "type": "sky",
        "title": "Moon near Jupiter and Regulus",
        "copy": "Jupiter passes about 1.5° north of the Moon at 00:24 UTC; Regulus is nearby later in the morning. The bright waning gibbous Moon favours a short-exposure or wide-field pairing over faint deep-sky work. Check local visibility.",
        "fact": "Apparent separation and local visibility vary by observing site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "28": [
      {
        "type": "sky",
        "title": "Moon near Spica",
        "copy": "Spica passes 2.9° north of the Moon around 07:55 UTC. Look for the blue-white star beside the waning Moon. A wide frame can include both.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "29": [
      {
        "type": "moon",
        "title": "Last Quarter",
        "copy": "Last Quarter occurs at 10:55 UTC. Evenings become darker; the Moon rises later at night.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "31": [
      {
        "type": "sky",
        "title": "Moon near Antares",
        "copy": "Antares passes about 0.4° north of the Moon at 22:48 UTC. Check local circumstances before planning this close pairing.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ]
  },
  "monthIntel": [
    {
      "day": 4,
      "title": "Quadrantids meteor shower peak",
      "text": "Peak estimates span 03:30–05:45 UTC. Europe and northern Africa are well placed. Look before dawn under dark skies. The waning crescent should cause little interference.",
      "imageKey": "meteor"
    },
    {
      "day": 7,
      "title": "New Moon",
      "text": "New Moon occurs at 20:24 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
      "imageKey": "milkyWay"
    },
    {
      "day": 18,
      "title": "Moon near the Pleiades",
      "text": "The Pleiades pass 1.1° south of the Moon around 08:46 UTC. Allow extra space around the cluster. Moonlight will hide most of its faint blue dust.",
      "imageKey": "pleiades"
    },
    {
      "day": 3,
      "title": "Venus at greatest western elongation",
      "text": "Look for Venus near the crescent Moon before sunrise.",
      "imageKey": "planets"
    }
  ]
};
  data.sources = { ...shared.sources, usnoSeasons2027: {"label": "US Naval Observatory 2027 seasons and apsides", "url": "https://aa.usno.navy.mil/api/seasons?year=2027", "note": "Exact UT season and Earth apsis times, checked 28 December 2026. Takes precedence over the older rounded almanac."}, ...{
  "usnoPhases2027": {
    "label": "US Naval Observatory 2027 Moon phases",
    "url": "https://aa.usno.navy.mil/api/moon/phases/year?year=2027",
    "note": "Primary phase instants in Universal Time, checked 28 December 2026. Local dates may differ."
  },
  "almanac2027": {
    "label": "Fred Espenak: 2027 Sky Event Almanac (GMT)",
    "url": "https://astropixels.com/almanac/almanac21/almanac2027gmt.html",
    "note": "Planetary and lunar alignments are global predictions. USNO supplies the primary phases and seasons. Checked 31 December 2026."
  },
  "nasaJanuary2027": {
    "label": "NASA January skywatching guide",
    "url": "https://science.nasa.gov/solar-system/skywatching/skywatching-tips/whats-up-january-2027-skywatching-tips-from-nasa/",
    "note": "Venus, the closest full Moon of 2027 and Comet Encke."
  },
  "imoQuadrantids": {
    "label": "IMO Quadrantids observing guide",
    "url": "https://www.imo.net/2026/12/viewing-the-2027-quadrantid-meteor-shower/",
    "note": "December update to the 2027 peak predictions."
  },
  "imo2027": {
    "label": "International Meteor Organization 2027 Meteor Shower Calendar",
    "url": "https://www.imo.net/files/meteor-shower/cal2027.pdf",
    "note": "2027 maxima and lunar conditions, including Table 5. Predictions can change. ZHR is an idealised rate, not a guaranteed visible count."
  },
  "nasaEclipses2027": {
    "label": "NASA eclipse catalogues: 2027",
    "url": "https://eclipse.gsfc.nasa.gov/OH/OH2027.html",
    "note": "Two solar and three catalogued penumbral lunar eclipses in 2027. The July graze is marginal and effectively unobservable; visibility is location dependent."
  },
  "phaseDiagrams": {
    "label": "Astronomy Engine lunar calculations",
    "url": "https://github.com/cosinekitty/astronomy",
    "note": "Moon thumbnails illustrate the calculated phase. Illumination, lunar distance and local positions are calculated with Astronomy Engine."
  }
} };
  data.articleData = shared.articleData;
  data.media = shared.media;
  data.moonData = shared.buildMoonData(data.MONTH.year, data.MONTH.monthIndex, data.MONTH.days);
  data.targetData = {};
  for (const events of Object.values(data.eventData)) for (const event of events) {
    event.media = shared.media[event.mediaKey] || null;
    delete event.mediaKey;
  }
  data.monthIntel = data.monthIntel.map(item => ({ day: item.day, title: item.title,
    text: item.text.split(". ")[0].replace(/\.$/, "") + ".", image: shared.media[item.imageKey].src, alt: item.title }));
  window.AMC_MONTH_DATA = window.AMC_MONTH_DATA || {};
  window.AMC_MONTH_DATA[data.id] = data;
})();
