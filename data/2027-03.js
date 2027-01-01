// Audited 2026-12-28. See 2027-audit.json for source records and prediction limits.
(() => {
  "use strict";
  const shared = window.AMC_SHARED;
  const data = {
  "id": "2027-03",
  "MONTH": {
    "year": 2027,
    "monthIndex": 2,
    "days": 31
  },
  "exactMoon": {
    "8": "New Moon 09:29 UTC",
    "15": "First Quarter 16:25 UTC",
    "22": "Worm Moon (Full Moon) 10:44 UTC",
    "30": "Last Quarter 00:54 UTC"
  },
  "eventData": {
    "3": [
      {
        "type": "moon",
        "title": "Moon at apogee",
        "copy": "The Moon reaches about 405,221 km from Earth’s centre at 05:41 UTC. Keep the same focal length for a size comparison with the Moon on 19 March.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": null
      }
    ],
    "4": [
      {
        "type": "sky",
        "title": "Moon near Venus",
        "copy": "Venus passes 2.1° north of the Moon around 18:59 UTC. Try a twilight landscape with the waning crescent and Venus. Wait for both to clear your horizon.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "6": [
      {
        "type": "sky",
        "title": "Moon near Mercury",
        "copy": "Mercury passes 1.2° north of the thin waning crescent around 05:28 UTC. Check your eastern horizon and local dawn before planning a photograph.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "8": [
      {
        "type": "moon",
        "title": "New Moon",
        "copy": "New Moon occurs at 09:29 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "13": [
      {
        "type": "sky",
        "title": "Moon near the Pleiades",
        "copy": "The Pleiades pass 1.1° south of the Moon around 21:43 UTC. A telephoto frame can show the cluster beside the waxing Moon. Bracket exposures for the stars.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "pleiades"
      }
    ],
    "15": [
      {
        "type": "moon",
        "title": "First Quarter",
        "copy": "First Quarter occurs at 16:25 UTC. The evening terminator offers strong relief for lunar imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "17": [
      {
        "type": "sky",
        "title": "Mercury at greatest western elongation",
        "copy": "Around 07:00 UTC, the planet reaches its greatest angular separation from the Sun for this apparition. Look in the morning twilight; visibility depends on latitude and horizon.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      },
      {
        "type": "sky",
        "title": "Moon near Pollux",
        "copy": "Pollux passes 4.5° north of the Moon at about 17:40 UTC. Include Castor for a wider portrait of Gemini.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "19": [
      {
        "type": "sky",
        "title": "Moon near Jupiter",
        "copy": "Jupiter passes 0.9° north of the Moon around 10:05 UTC. Mars is nearby too. A wider field can include both planets and the Moon.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      },
      {
        "type": "moon",
        "title": "Moon at perigee",
        "copy": "At 04:31 UTC the Moon is about 366,440 km from Earth’s centre. Compare the lunar disc with your 3 March image at the same scale.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": null
      },
      {
        "type": "sky",
        "title": "Mars near the Moon",
        "copy": "Mars passes 4.3° north of the waxing Moon around 18:33 UTC. Frame the pair together and expose separately for the lunar surface.",
        "fact": "Geocentric prediction. Visibility and timing vary by location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "20": [
      {
        "type": "sky",
        "title": "March equinox",
        "copy": "At 20:25 UTC: March equinox. Seasons are opposite in the Northern and Southern Hemispheres.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoSeasons2027"
        ],
        "mediaKey": "sun"
      }
    ],
    "22": [
      {
        "type": "moon",
        "title": "Worm Moon (Full Moon)",
        "copy": "Full Moon occurs at 10:44 UTC. Bright moonlight limits faint deep-sky work. Traditional names vary between cultures.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027",
          "fullMoonNames"
        ],
        "mediaKey": null
      }
    ],
    "24": [
      {
        "type": "sky",
        "title": "Moon near Spica",
        "copy": "Spica passes 2.8° north of the Moon around 03:12 UTC. Bracket exposures to preserve the lunar disc and the star.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "27": [
      {
        "type": "sky",
        "title": "Moon near Antares",
        "copy": "Antares passes 0.3° north of the Moon around 14:36 UTC. The apparent separation depends strongly on your location.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "30": [
      {
        "type": "moon",
        "title": "Last Quarter",
        "copy": "Last Quarter occurs at 00:54 UTC. Evenings become darker; the Moon rises later at night.",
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
        "title": "Mars near Jupiter",
        "copy": "Mars passes 4.3° north of Jupiter around 06:00 UTC. Use a field wider than five degrees to frame both planets.",
        "fact": "Global alignment time. Check local darkness and altitude.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ]
  },
  "monthIntel": [
    {
      "day": 8,
      "title": "New Moon",
      "text": "New Moon occurs at 09:29 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
      "imageKey": "milkyWay"
    },
    {
      "day": 17,
      "title": "Mercury at greatest western elongation",
      "text": "Around 07:00 UTC, the planet reaches its greatest angular separation from the Sun for this apparition. Look in the morning twilight; visibility depends on latitude and horizon.",
      "imageKey": "planets"
    },
    {
      "day": 20,
      "title": "March equinox",
      "text": "At 20:25 UTC: March equinox. Seasons are opposite in the Northern and Southern Hemispheres.",
      "imageKey": "sun"
    },
    {
      "day": 13,
      "title": "Moon near the Pleiades",
      "text": "The Pleiades pass 1.1° south of the Moon around 21:43 UTC. A telephoto frame can show the cluster beside the waxing Moon. Bracket exposures for the stars.",
      "imageKey": "pleiades"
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
    "note": "Planetary and lunar alignments are global predictions. USNO supplies the primary phases and seasons. Checked 28 December 2026."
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
