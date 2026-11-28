/*
  Perch: the café list.
  Only cafés the owner has tried. Nothing researched, nothing guessed.

  One café:
  {
    id: "short-id",
    name: "Café name",
    area: "Clerkenwell",
    address: "12 Example Street, EC1R 4QE",
    lat: 51.52, lng: -0.11,              // placed from the address she gives
    facade: "facades/short-id",          // facades/short-id-day.webp + facades/short-id-night.webp
    hours: {                              // 24h, [] = closed that day
      mon: [["08:00", "17:00"]], tue: [...], wed: [...], thu: [...],
      fri: [...], sat: [...], sun: []
    },
    laptop: {
      default: true,                      // laptops OK whenever open, unless a rule says otherwise
      rules: [                            // later rules win
        { days: ["sat", "sun"], allowed: false },
        { days: ["sat"], from: "08:00", to: "12:00", allowed: true }
      ]
    },                                    // laptop: { unknown: true } = rule still to check (shown grey, "To check")
    wifi: "Good", sockets: "A few", noise: "Calm", coffee: "Great flat white",  // all optional
    note: "Own words about the place",                                         // optional
    visited: "2026-11-25"
  }

  Entries with example: true only show while the list has no real café.
*/
window.PERCH = {
  updated: "2026-11-28",
  cafes: [
    {
      id: "starbucks-salusbury",
      name: "Starbucks",
      area: "Queen's Park",
      address: "89 Salusbury Road, NW6 6NH",
      lat: 51.5358636, lng: -0.2051713,
      facade: "facades/starbucks-salusbury-corner",
      hours: {
        mon: [["06:00", "20:00"]], tue: [["06:00", "20:00"]], wed: [["06:00", "20:00"]],
        thu: [["06:00", "20:00"]], fri: [["06:00", "20:00"]],
        sat: [["06:30", "20:00"]], sun: [["06:30", "20:00"]]
      },
      laptop: { default: true }
    },
    {
      id: "kayu-cafe",
      name: "KAYU Café",
      area: "Mayfair",
      address: "19 Brook's Mews, W1K 4DZ",
      lat: 51.512153, lng: -0.147321,
      facade: "facades/kayu-cafe",
      hours: {
        mon: [["07:00", "22:00"]], tue: [["07:00", "22:00"]], wed: [["07:00", "22:00"]],
        thu: [["07:00", "22:00"]], fri: [["07:00", "22:00"]],
        sat: [["07:00", "22:00"]], sun: [["07:00", "22:00"]]
      },
      laptop: { default: true }
    },
    {
      id: "tempo",
      name: "Tempo",
      area: "Queen's Park",
      address: "57-59 Lonsdale Road, NW6 6RA",
      lat: 51.5363674, lng: -0.2051907,
      facade: "facades/tempo",
      hours: {
        mon: [["07:00", "22:00"]], tue: [["07:00", "22:00"]], wed: [["07:00", "22:00"]],
        thu: [["07:00", "22:00"]], fri: [["07:00", "22:00"]],
        sat: [["07:00", "22:00"]], sun: [["07:00", "22:00"]]
      },
      laptop: { default: true },
      note: "Café and bar of Tempo Golf Club"
    },
    {
      id: "stillroom-chelsea",
      name: "Stillroom",
      area: "Chelsea",
      address: "55 Old Church Street, SW3 5BS",
      lat: 51.4848231, lng: -0.1727009,
      facade: "facades/stillroom-chelsea",
      hours: {
        mon: [["07:30", "17:00"]], tue: [["07:30", "17:00"]], wed: [["07:30", "17:00"]],
        thu: [["07:30", "17:00"]], fri: [["07:30", "17:00"]],
        sat: [["07:30", "17:00"]], sun: [["07:30", "17:00"]]
      },
      laptop: {
        default: true,
        rules: [
          { days: ["sat", "sun"], allowed: false },
          { days: ["mon", "tue", "wed", "thu", "fri"], from: "11:00", to: "15:00", allowed: false }
        ]
      }
    },
    {
      id: "watchhouse-tower-bridge",
      name: "WatchHouse",
      area: "Tower Bridge",
      address: "37 Shad Thames, SE1 2NJ",
      lat: 51.5036514, lng: -0.0744180,
      facade: "facades/watchhouse-tower-bridge",
      hours: {
        mon: [["07:00", "18:00"]], tue: [["07:00", "18:00"]], wed: [["07:00", "18:00"]],
        thu: [["07:00", "18:00"]], fri: [["07:00", "18:00"]],
        sat: [["07:30", "18:00"]], sun: [["07:30", "18:00"]]
      },
      laptop: { unknown: true }
    },
    {
      id: "gails-queens-park",
      name: "GAIL's",
      area: "Queen's Park",
      address: "75 Salusbury Road, NW6 6NH",
      lat: 51.53545, lng: -0.2049944,
      facade: "facades/gails-queens-park",
      tried: false,
      hours: {"mon": [["06:00", "19:00"]], "tue": [["06:00", "19:00"]], "wed": [["06:00", "19:00"]], "thu": [["06:00", "19:00"]], "fri": [["06:00", "19:00"]], "sat": [["06:30", "19:00"]], "sun": [["06:30", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Yes: 'Complimentary wifi' (stated on gails.com/pages/queens-park); Google attribute 'Free Wi-Fi'"
    },
    {
      id: "bob-s-cafe",
      name: "Bob's Café",
      area: "Queen's Park",
      address: "77 Salusbury Road, NW6 6NH",
      lat: 51.5355142, lng: -0.2050005,
      facade: "facades/bob-s-cafe",
      tried: false,
      hours: {"mon": [["08:00", "22:00"]], "tue": [["08:00", "22:00"]], "wed": [["08:00", "22:00"]], "thu": [["08:00", "22:00"]], "fri": [["08:00", "22:00"]], "sat": [["09:00", "22:00"]], "sun": [["09:00", "21:30"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'; same 2023 review says wifi is very good"
    },
    {
      id: "joe-the-juice",
      name: "Joe & The Juice",
      area: "Queen's Park",
      address: "68 Salusbury Road, NW6 6NU",
      lat: 51.5364731, lng: -0.2061287,
      facade: "facades/joe-the-juice",
      tried: false,
      hours: {"mon": [["07:00", "20:30"]], "tue": [["07:00", "20:30"]], "wed": [["07:00", "20:30"]], "thu": [["07:00", "20:30"]], "fri": [["07:00", "20:30"]], "sat": [["07:00", "20:30"]], "sun": [["07:00", "20:30"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'; two reviews (~late 2025) say it was not working"
    },
    {
      id: "cafe-jack-s",
      name: "Cafe Jack's",
      area: "Queen's Park",
      address: "101 Salusbury Road, NW6 6NH",
      lat: 51.5362481, lng: -0.205544,
      facade: "facades/cafe-jack-s",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "22:00"]], "fri": [["08:00", "22:00"]], "sat": [["08:00", "22:00"]], "sun": [["09:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'"
    },
    {
      id: "don-t-tell-dad",
      name: "Don't Tell Dad",
      area: "Queen's Park",
      address: "10-14 Lonsdale Road, NW6 6RD",
      lat: 51.5373519, lng: -0.203387,
      facade: "facades/don-t-tell-dad",
      tried: false,
      hours: {"mon": [["08:00", "16:00"]], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:00", "16:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "the-park-cafe",
      name: "The Park Cafe",
      area: "Queen's Park",
      address: "25 Kingswood Avenue (inside Queen's Park), NW6 6LL",
      lat: 51.535948, lng: -0.2110469,
      facade: "facades/the-park-cafe",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "17:00"]], "sat": [["08:00", "17:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "i-am-a-coffeeholic",
      name: "I AM A COFFEEHOLIC",
      area: "Queen's Park",
      address: "354 Kilburn Lane, W9 3EF",
      lat: 51.5328183, lng: -0.2039131,
      facade: "facades/i-am-a-coffeeholic",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "cafe-noir",
      name: "Cafe Noir",
      area: "Queen's Park",
      address: "314 Kilburn Lane, W9 3EF",
      lat: 51.5328473, lng: -0.2057328,
      facade: "facades/cafe-noir",
      tried: false,
      hours: {"mon": [["08:00", "20:00"]], "tue": [["08:00", "20:00"]], "wed": [["08:00", "20:00"]], "thu": [["08:00", "20:00"]], "fri": [["08:00", "20:00"]], "sat": [["08:00", "20:00"]], "sun": [["08:00", "20:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "nile-cafe",
      name: "Nile Cafe",
      area: "Queen's Park",
      address: "189 Saltram Crescent, W9 3JU",
      lat: 51.5322581, lng: -0.2024232,
      facade: "facades/nile-cafe",
      tried: false,
      hours: {"mon": [["07:00", "17:00"]], "tue": [["07:00", "17:00"]], "wed": [["07:00", "17:00"]], "thu": [["07:00", "17:00"]], "fri": [["07:00", "17:00"]], "sat": [["07:00", "17:00"]], "sun": [["07:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "dark-light-coffee",
      name: "Dark & Light Coffee",
      area: "Queen's Park",
      address: "22 College Parade, Salusbury Road, NW6 6RN",
      lat: 51.5398372, lng: -0.2085548,
      facade: "facades/dark-light-coffee",
      tried: false,
      hours: {"mon": [["07:30", "16:00"]], "tue": [["07:30", "16:00"]], "wed": [["07:30", "16:00"]], "thu": [["07:30", "16:00"]], "fri": [["07:30", "16:00"]], "sat": [["09:00", "16:00"]], "sun": [["09:00", "16:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'; one review (~late 2025) says the wifi has regular issues"
    },
    {
      id: "kayan-speciality-coffee",
      name: "Kayan Speciality Coffee",
      area: "Queen's Park",
      address: "17 College Parade, Salusbury Road, NW6 6RN",
      lat: 51.5401343, lng: -0.2087212,
      facade: "facades/kayan-speciality-coffee",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["09:00", "18:00"]], "sun": [["09:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "an-other-cup-cafe",
      name: "An Other Cup Café",
      area: "Queen's Park",
      address: "The Maqam Centre, Wrentham Avenue, NW10 3HJ",
      lat: 51.5375046, lng: -0.216153,
      facade: "facades/an-other-cup-cafe",
      tried: false,
      hours: {"mon": [["09:00", "17:00"]], "tue": [["09:00", "17:00"]], "wed": [["09:00", "17:00"]], "thu": [["09:00", "17:00"]], "fri": [["09:00", "17:00"]], "sat": [["09:00", "17:00"]], "sun": [["09:00", "15:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'"
    },
    {
      id: "wildcard",
      name: "Wildcard",
      area: "Kensal Rise",
      address: "30 Chamberlayne Road, NW10 3JD",
      lat: 51.5308724, lng: -0.2169273,
      facade: "facades/wildcard",
      tried: false,
      hours: {"mon": [["07:00", "15:00"]], "tue": [["07:00", "15:00"]], "wed": [["07:00", "15:00"]], "thu": [["07:00", "15:00"]], "fri": [["07:00", "15:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:00", "16:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'",
      sockets: "Reported none: Google review (~2023) 'doesn't have an electrical socket to plug my laptop'"
    },
    {
      id: "almada-bakery",
      name: "Almada Bakery",
      area: "Kensal Rise",
      address: "28 Chamberlayne Road, NW10 3JD",
      lat: 51.5308461, lng: -0.216814,
      facade: "facades/almada-bakery",
      tried: false,
      hours: {"mon": [], "tue": [], "wed": [["07:30", "16:00"]], "thu": [["07:30", "16:00"]], "fri": [["07:30", "16:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:00", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'"
    },
    {
      id: "vera-s",
      name: "Vera's",
      area: "Kensal Rise",
      address: "68 Chamberlayne Road, NW10 3JJ",
      lat: 51.5322976, lng: -0.2179908,
      facade: "facades/vera-s",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "20:30"]], "fri": [["08:00", "20:30"]], "sat": [["08:00", "20:30"]], "sun": [["09:30", "15:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "taste-of-chamberlayne",
      name: "Taste of Chamberlayne",
      area: "Kensal Rise",
      address: "63 Chamberlayne Road, NW10 3ND",
      lat: 51.5334032, lng: -0.2183341,
      facade: "facades/taste-of-chamberlayne",
      tried: false,
      hours: {"mon": [["08:00", "18:00"]], "tue": [["08:00", "18:00"]], "wed": [["08:00", "18:00"]], "thu": [["08:00", "18:00"]], "fri": [["08:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"default": true, "level": "reported"},
      sockets: "Reported few: Google review (~late 2025) 'not many plug sockets'"
    },
    {
      id: "mineiro-cafe",
      name: "Mineiro Café",
      area: "Kensal Rise",
      address: "49 Chamberlayne Road, NW10 3ND",
      lat: 51.5330904, lng: -0.2180963,
      facade: "facades/mineiro-cafe",
      tried: false,
      hours: {"mon": [["07:00", "22:00"]], "tue": [["07:00", "22:00"]], "wed": [["07:00", "22:00"]], "thu": [["07:00", "22:00"]], "fri": [["07:00", "22:00"]], "sat": [["07:00", "22:00"]], "sun": [["08:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "ex-cafe",
      name: "ēX cafe",
      area: "Kensal Rise",
      address: "Moberly Sports Centre, 25 Chamberlayne Road, NW10 3NB",
      lat: 51.5307928, lng: -0.2163291,
      facade: "facades/ex-cafe",
      tried: false,
      hours: {"mon": [["14:00", "20:00"]], "tue": [["10:00", "20:00"]], "wed": [["10:00", "20:00"]], "thu": [["10:00", "20:00"]], "fri": [["10:00", "20:00"]], "sat": [["08:30", "18:00"]], "sun": [["08:30", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "gails-kensal-rise",
      name: "GAIL's",
      area: "Kensal Rise",
      address: "Unicorn House, 1-3 Station Terrace, NW10 5RQ",
      lat: 51.5342578, lng: -0.2193195,
      facade: "facades/gails-kensal-rise",
      tried: false,
      hours: {"mon": [["06:30", "19:00"]], "tue": [["06:30", "19:00"]], "wed": [["06:30", "19:00"]], "thu": [["06:30", "19:00"]], "fri": [["06:30", "19:00"]], "sat": [["07:00", "18:30"]], "sun": [["07:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Yes: 'Free wifi' (stated on gails.com/pages/kensal-rise); Google attribute 'Free Wi-Fi'"
    },
    {
      id: "cable-co",
      name: "Cable Co",
      area: "Kensal Rise",
      address: "Bridge House, Chamberlayne Road, NW10 3NR",
      lat: 51.5348417, lng: -0.2194528,
      facade: "facades/cable-co",
      tried: false,
      hours: {"mon": [["07:00", "16:00"]], "tue": [["07:00", "16:00"]], "wed": [["07:00", "16:00"]], "thu": [["07:00", "16:00"]], "fri": [["07:00", "16:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:30", "16:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'"
    },
    {
      id: "ciullo-s",
      name: "Ciullo's",
      area: "Kensal Rise",
      address: "3 Station Terrace, NW10 5RU",
      lat: 51.534209, lng: -0.2197419,
      facade: "facades/ciullo-s",
      tried: false,
      hours: {"mon": [["07:30", "21:00"]], "tue": [["07:30", "21:00"]], "wed": [["07:30", "21:00"]], "thu": [["07:30", "23:00"]], "fri": [["07:30", "23:00"]], "sat": [["08:00", "23:00"]], "sun": [["09:00", "20:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "arthur-s-cafe",
      name: "Arthur's Café",
      area: "Kensal Rise",
      address: "5/6 Keslake Mansions, Station Terrace, NW10 5RU",
      lat: 51.5341708, lng: -0.2195364,
      facade: "facades/arthur-s-cafe",
      tried: false,
      hours: {"mon": [["06:00", "18:00"]], "tue": [["06:00", "18:00"]], "wed": [["06:00", "18:00"]], "thu": [["06:00", "18:00"]], "fri": [["06:00", "18:00"]], "sat": [["06:00", "18:00"]], "sun": [["06:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "station-cafe-london",
      name: "Station Café",
      area: "Kensal Rise",
      address: "17 Station Terrace, NW10 5RX",
      lat: 51.5339896, lng: -0.2194113,
      facade: "facades/station-cafe-london",
      tried: false,
      hours: {"mon": [["07:00", "16:00"]], "tue": [["07:00", "16:00"]], "wed": [["07:00", "16:00"]], "thu": [["07:00", "16:00"]], "fri": [["07:00", "16:00"]], "sat": [["07:00", "16:00"]], "sun": [["08:00", "15:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "zin",
      name: "Zin",
      area: "Kensal Rise",
      address: "20 Station Terrace, NW10 5RX",
      lat: 51.533834, lng: -0.219407,
      facade: "facades/zin",
      tried: false,
      hours: {"mon": [["08:00", "16:30"]], "tue": [["08:00", "16:30"]], "wed": [["08:00", "16:30"]], "thu": [["08:00", "16:30"]], "fri": [["08:00", "16:30"]], "sat": [["08:00", "16:30"]], "sun": [["08:00", "16:30"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Reported: Google attribute 'Free Wi-Fi'"
    }
  ]
};
