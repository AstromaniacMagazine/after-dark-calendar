// Audited 2026-12-16. See 2027-audit.json for source records and prediction limits.
(() => {
  "use strict";
  const shared = window.AMC_SHARED;
  const data = {
  "id": "2027-10",
  "MONTH": {
    "year": 2027,
    "monthIndex": 9,
    "days": 31
  },
  "exactMoon": {
    "7": "First Quarter 11:47 UTC",
    "15": "Hunter's Moon (Full Moon) 13:47 UTC",
    "22": "Last Quarter 17:29 UTC",
    "29": "New Moon 13:36 UTC"
  },
  "eventData": {
    "4": [
      {
        "type": "sky",
        "title": "Moon near Antares",
        "copy": "Antares passes 0.2° south of the Moon around 17:01 UTC. A tight approach to the crescent. Check local altitude and the exact limb position before setting up.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "6": [
      {
        "type": "meteor",
        "title": "October Camelopardalids meteor shower peak",
        "copy": "Predicted maximum near 11:00 UTC. A faint northern shower. Watch during local darkness on adjacent nights.",
        "fact": "Ideal zenithal hourly rate around 5. Actual counts depend on sky conditions and radiant altitude.",
        "sourceIds": [
          "imo2027"
        ],
        "mediaKey": "meteor"
      }
    ],
    "7": [
      {
        "type": "moon",
        "title": "First Quarter",
        "copy": "First Quarter occurs at 11:47 UTC. The evening terminator offers strong relief for lunar imaging.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      }
    ],
    "9": [
      {
        "type": "meteor",
        "title": "Draconids meteor shower peak",
        "copy": "Predicted maximum near 07:00 UTC. Waxing gibbous moonlight interferes; no storm is promised. Ideal zenithal hourly rate about 5; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "imo2027"
        ],
        "mediaKey": "meteor"
      }
    ],
    "15": [
      {
        "type": "moon",
        "title": "Hunter's Moon (Full Moon)",
        "copy": "Full Moon occurs at 13:47 UTC. Bright moonlight limits faint deep-sky work. Traditional names vary between cultures.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027",
          "fullMoonNames"
        ],
        "mediaKey": null
      }
    ],
    "18": [
      {
        "type": "opposition",
        "title": "Saturn at Opposition",
        "copy": "Around 00:00 UTC, Saturn is opposite the Sun in Earth's sky. A favourable annual observing geometry; altitude and visibility still depend on latitude, horizon and weather.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      },
      {
        "type": "sky",
        "title": "Moon near the Pleiades",
        "copy": "The Pleiades pass 0.6° south of the Moon around 10:48 UTC. Keep exposures short to control glare from the waning gibbous Moon.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "pleiades"
      }
    ],
    "22": [
      {
        "type": "moon",
        "title": "Last Quarter",
        "copy": "Last Quarter occurs at 17:29 UTC. Evenings become darker; the Moon rises later at night.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "usnoPhases2027"
        ],
        "mediaKey": null
      },
      {
        "type": "meteor",
        "title": "Orionids meteor shower peak",
        "copy": "Predicted maximum around this UTC date. Waning gibbous moonlight interferes. Ideal zenithal hourly rate about 20; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
        "fact": "Times and dates are UTC; local visibility depends on your location.",
        "sourceIds": [
          "imo2027"
        ],
        "mediaKey": "meteor"
      }
    ],
    "26": [
      {
        "type": "sky",
        "title": "Jupiter near the Moon",
        "copy": "Jupiter passes 4.9° north of the Moon around 09:33 UTC. Leave extra space in the frame for the Moon’s motion.",
        "fact": "Geocentric prediction. Visibility and timing vary by location.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ],
    "29": [
      {
        "type": "moon",
        "title": "New Moon",
        "copy": "New Moon occurs at 13:36 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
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
        "title": "Moon near Venus",
        "copy": "Venus passes 4.4° north of the Moon around 07:57 UTC. Try a wide twilight composition once the Sun is below the horizon.",
        "fact": "Earth-centred prediction. Local separation, timing and visibility vary.",
        "sourceIds": [
          "almanac2027"
        ],
        "mediaKey": "planets"
      }
    ]
  },
  "monthIntel": [
    {
      "day": 9,
      "title": "Draconids meteor shower peak",
      "text": "Predicted maximum near 07:00 UTC. Waxing gibbous moonlight interferes; no storm is promised. Ideal zenithal hourly rate about 5; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
      "imageKey": "meteor"
    },
    {
      "day": 22,
      "title": "Orionids meteor shower peak",
      "text": "Predicted maximum around this UTC date. Waning gibbous moonlight interferes. Ideal zenithal hourly rate about 20; actual observed counts are usually lower. Observe around the peak on adjacent nights; timing is a prediction.",
      "imageKey": "meteor"
    },
    {
      "day": 18,
      "title": "Saturn at Opposition",
      "text": "Around 00:00 UTC, Saturn is opposite the Sun in Earth's sky. A favourable annual observing geometry; altitude and visibility still depend on latitude, horizon and weather.",
      "imageKey": "planets"
    },
    {
      "day": 29,
      "title": "New Moon",
      "text": "New Moon occurs at 13:36 UTC. A useful lunar-darkness window for faint deep-sky imaging.",
      "imageKey": "milkyWay"
    }
  ]
};
  data.sources = { ...shared.sources, ...{
  "usnoPhases2027": {
    "label": "US Naval Observatory 2027 Moon phases",
    "url": "https://aa.usno.navy.mil/api/moon/phases/year?year=2027",
    "note": "Primary phase instants in Universal Time, checked 16 December 2026. Local dates may differ."
  },
  "almanac2027": {
    "label": "Fred Espenak: 2027 Sky Event Almanac (GMT)",
    "url": "https://astropixels.com/almanac/almanac21/almanac2027gmt.html",
    "note": "Planetary and lunar alignments are global predictions. USNO supplies the primary phases and seasons. Checked 16 December 2026."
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
