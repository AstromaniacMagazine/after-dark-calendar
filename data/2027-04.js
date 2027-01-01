// Audited 2026-12-28. See 2027-audit.json for source records and prediction limits.
(() => {
  "use strict";
  const shared = window.AMC_SHARED;
  const data = {
  "id": "2027-04",
  "MONTH": {
    "year": 2027,
    "monthIndex": 3,
    "days": 30
  },
  "exactMoon": {
    "6": "New Moon 23:51 UTC",
    "13": "First Quarter 22:56 UTC",
    "20": "Pink Moon (Full Moon) 22:27 UTC",
    "28": "Last Quarter 20:18 UTC"
  },
  "eventData": {
    "4": [
      {
        "type": "sky",
        "title": "Venus near the Moon",
        "copy": "Venus passes 3.3° south of the Moon at about 06:49 UTC. Look for the slender waning crescent before sunrise where both are visible.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "6": [
      {
        "type": "moon",
        "title": "New Moon",
        "copy": "New Moon occurs at 23:51 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "7": [
      {
        "type": "sky",
        "title": "Saturn at solar conjunction",
        "copy": "Saturn is in the Sun’s direction around 17:00 UTC and out of view. Leave it off tonight’s imaging list.",
        "fact": "Geocentric prediction. Visibility and timing vary by location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "10": [
      {
        "type": "sky",
        "title": "Moon near the Pleiades",
        "copy": "The Pleiades pass 0.9° south of the Moon around 03:25 UTC. Try to capture earthshine on the crescent alongside the brighter cluster members.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "pleiades"
      }
    ],
    "13": [
      {
        "type": "moon",
        "title": "First Quarter",
        "copy": "First Quarter occurs at 22:56 UTC. The evening terminator offers strong relief for lunar imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      },
      {
        "type": "sky",
        "title": "Pollux near the Moon",
        "copy": "Pollux passes 4.7° north of the first-quarter Moon at about 23:23 UTC. Allow room for Castor if framing the Gemini pair.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "14": [
      {
        "type": "moon",
        "title": "Moon at perigee",
        "copy": "The Moon comes within about 370,001 km of Earth’s centre at 00:41 UTC. The terminator is a good place to look for long crater shadows.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": null
      }
    ],
    "15": [
      {
        "type": "sky",
        "title": "Moon near Jupiter",
        "copy": "Jupiter passes 1.0° north of the Moon around 15:01 UTC. Check the geometry from your site before planning a tight composition with the waxing Moon.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "16": [
      {
        "type": "sky",
        "title": "Mars and Regulus near the Moon",
        "copy": "Mars passes 3.3° north of the Moon at 01:00 UTC. Regulus follows 1.6° north at 13:21 UTC. Check the changing geometry for your local night.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "20": [
      {
        "type": "moon",
        "title": "Pink Moon (Full Moon)",
        "copy": "Full Moon occurs at 22:27 UTC. Bright moonlight limits faint deep-sky work. Traditional names vary between cultures.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027",
          "fullMoonNames"
        ],
        "mediaKey": null
      },
      {
        "type": "sky",
        "title": "Spica near the Moon",
        "copy": "Spica passes 2.8° north of the Moon around 12:09 UTC. Try separate exposures for the bright lunar disc and the star.",
        "fact": "Geocentric prediction. Check the timing and visibility from your site.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "23": [
      {
        "type": "meteor",
        "title": "Lyrids meteor shower peak",
        "copy": "Predicted maximum near 01:40 UTC. Bright waning moonlight strongly reduces faint-meteor visibility. Ideal zenithal hourly rate about 18; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "imo2027"
        ],
        "mediaKey": "meteor"
      },
      {
        "type": "sky",
        "title": "Moon near Antares",
        "copy": "Antares passes 0.1° north of the Moon around 23:16 UTC. The star may disappear behind the Moon from some sites. Check a local occultation prediction.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "24": [
      {
        "type": "meteor",
        "title": "Pi Puppids meteor shower peak",
        "copy": "Predicted peak around this UTC date. This southern shower is variable. A bright waning Moon limits faint trails.",
        "fact": "Activity varies. No reliable hourly rate is predicted.",
        "sourceIds": [
          "imo2027"
        ],
        "mediaKey": "meteor"
      }
    ],
    "27": [
      {
        "type": "sky",
        "title": "Moon at apogee",
        "copy": "At 21:21 UTC the Moon is about 404,170 km from Earth’s centre. A long lens can bring out the shadows along the terminator near last quarter.",
        "fact": "Geocentric prediction. Check visibility and timing from your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "28": [
      {
        "type": "moon",
        "title": "Last Quarter",
        "copy": "Last Quarter occurs at 20:18 UTC. Evenings become darker; the Moon rises later at night.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ]
  },
  "monthIntel": [
    {
      "day": 23,
      "title": "Lyrids meteor shower peak",
      "text": "Predicted maximum near 01:40 UTC. Bright waning moonlight strongly reduces faint-meteor visibility. Ideal zenithal hourly rate about 18; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
      "imageKey": "meteor"
    },
    {
      "day": 6,
      "title": "New Moon",
      "text": "New Moon occurs at 23:51 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
      "imageKey": "milkyWay"
    },
    {
      "day": 10,
      "title": "Moon near the Pleiades",
      "text": "The Pleiades pass 0.9° south of the Moon around 03:25 UTC. Try to capture earthshine on the crescent alongside the brighter cluster members.",
      "imageKey": "pleiades"
    },
    {
      "day": 15,
      "title": "Moon near Jupiter",
      "text": "Jupiter passes 1.0° north of the Moon around 15:01 UTC. Check the geometry from your site before planning a tight composition with the waxing Moon.",
      "imageKey": "planets"
    }
  ]
};
  data.sources = { ...shared.sources, ...{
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
