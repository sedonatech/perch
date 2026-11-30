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
      wifi: "Free"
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
      wifi: "Free, good"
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
      wifi: "Free, sometimes down"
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
      wifi: "Free"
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
      wifi: "Free, sometimes down"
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
      wifi: "Free"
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
      wifi: "Free",
      sockets: "None"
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
      wifi: "Free"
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
      sockets: "Few"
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
      wifi: "Free"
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
      wifi: "Free"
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
      wifi: "Free"
    },
    {
      id: "lisboa-patisserie",
      name: "Lisboa Patisserie",
      area: "Golborne Road",
      address: "57 Golborne Road, W10 5NR",
      lat: 51.5223632, lng: -0.2075096,
      facade: "facades/lisboa-patisserie",
      tried: false,
      hours: {"mon": [], "tue": [["07:00", "17:30"]], "wed": [["07:00", "17:30"]], "thu": [["07:00", "17:30"]], "fri": [["07:00", "17:30"]], "sat": [["07:00", "17:30"]], "sun": [["07:30", "17:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "cafe-o-porto",
      name: "Café O'Porto",
      area: "Golborne Road",
      address: "62A Golborne Road, W10 5PS",
      lat: 51.5222868, lng: -0.2082216,
      facade: "facades/cafe-o-porto",
      tried: false,
      hours: {"mon": [["07:30", "17:00"]], "tue": [["07:30", "17:00"]], "wed": [["07:30", "17:00"]], "thu": [["07:30", "17:00"]], "fri": [["07:30", "17:00"]], "sat": [["07:30", "17:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "golborne-deli",
      name: "Golborne Deli",
      area: "Golborne Road",
      address: "100-102 Golborne Road, W10 5PS",
      lat: 51.521507, lng: -0.209356,
      facade: "facades/golborne-deli",
      tried: false,
      hours: {"mon": [["07:30", "19:00"]], "tue": [["07:30", "19:00"]], "wed": [["07:30", "22:00"]], "thu": [["07:30", "22:00"]], "fri": [["07:30", "22:00"]], "sat": [["07:30", "22:00"]], "sun": [["09:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "flying-horse-coffee",
      name: "Flying Horse Coffee",
      area: "Golborne Road",
      address: "112 Golborne Road, W10 5PS",
      lat: 51.5212576, lng: -0.2096277,
      facade: "facades/flying-horse-coffee",
      tried: false,
      hours: {"mon": [["08:00", "16:30"]], "tue": [["08:00", "16:30"]], "wed": [["08:00", "16:30"]], "thu": [["08:00", "16:30"]], "fri": [["08:00", "16:30"]], "sat": [["09:00", "17:00"]], "sun": [["09:00", "16:30"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "trellick-lounge",
      name: "Trellick Lounge",
      area: "Golborne Road",
      address: "11 Golborne Road, W10 5NY",
      lat: 51.5236153, lng: -0.2061687,
      facade: "facades/trellick-lounge",
      tried: false,
      hours: {"mon": [["07:00", "20:30"]], "tue": [["07:00", "20:30"]], "wed": [["07:00", "20:30"]], "thu": [["07:00", "20:30"]], "fri": [["07:00", "20:00"]], "sat": [["07:00", "20:30"]], "sun": [["07:00", "20:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "lowry-baker",
      name: "Lowry & Baker",
      area: "Notting Hill",
      address: "339 Portobello Road, W10 5SA",
      lat: 51.5212515, lng: -0.2103206,
      facade: "facades/lowry-baker",
      tried: false,
      hours: {"mon": [["08:00", "16:30"]], "tue": [["08:00", "16:30"]], "wed": [["08:00", "16:30"]], "thu": [["08:00", "16:30"]], "fri": [["08:00", "16:30"]], "sat": [["08:00", "16:30"]], "sun": [["08:00", "16:30"]]},
      laptop: {"default": true, "level": "stated", "rules": [{"days": ["fri", "sat", "sun"], "allowed": false}]},
      sockets: "Yes"
    },
    {
      id: "345-portobello",
      name: "345 Portobello",
      area: "Notting Hill",
      address: "345 Portobello Road, W10 5SA",
      lat: 51.5213316, lng: -0.2105106,
      facade: "facades/345-portobello",
      tried: false,
      hours: {"mon": [], "tue": [["09:00", "17:00"]], "wed": [["09:00", "17:00"]], "thu": [["09:00", "17:00"]], "fri": [["09:00", "17:00"]], "sat": [["09:00", "17:00"]], "sun": []},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "layla-bakery",
      name: "Layla Bakery",
      area: "Notting Hill",
      address: "332 Portobello Road, W10 5SA",
      lat: 51.5216983, lng: -0.2105422,
      facade: "facades/layla-bakery",
      tried: false,
      hours: {"mon": [], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:00", "15:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "bluebelles-of-portobello",
      name: "Bluebelles of Portobello",
      area: "Notting Hill",
      address: "320 Portobello Road, W10 5RU",
      lat: 51.5213673, lng: -0.2099288,
      facade: "facades/bluebelles-of-portobello",
      tried: false,
      hours: {"mon": [["08:00", "15:45"]], "tue": [["08:00", "15:45"]], "wed": [["08:00", "15:45"]], "thu": [["08:00", "15:45"]], "fri": [["08:00", "15:45"]], "sat": [["08:30", "15:45"]], "sun": [["08:30", "15:45"]]},
      laptop: {"default": true, "level": "reported", "rules": [{"days": ["sat", "sun"], "allowed": false}]},
      wifi: "Yes",
      sockets: "Yes"
    },
    {
      id: "oporto-patisserie",
      name: "Oporto Patisserie",
      area: "Notting Hill",
      address: "280 Portobello Road, W10 5TE",
      lat: 51.5192525, lng: -0.2073211,
      facade: "facades/oporto-patisserie",
      tried: false,
      hours: {"mon": [], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "17:00"]], "sat": [["08:00", "17:00"]], "sun": [["09:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "coffee-11",
      name: "Coffee 11",
      area: "Notting Hill",
      address: "252 Portobello Road, W11 1LL",
      lat: 51.518047, lng: -0.2065105,
      facade: "facades/coffee-11",
      tried: false,
      hours: {"mon": [["08:00", "19:00"]], "tue": [["08:00", "19:00"]], "wed": [["08:00", "19:00"]], "thu": [["08:00", "19:00"]], "fri": [["08:00", "19:00"]], "sat": [["08:00", "19:00"]], "sun": [["08:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "lancaster-brew",
      name: "Lancaster Brew",
      area: "Notting Hill",
      address: "Unit 2, 253 Portobello Road, W11 1LR",
      lat: 51.5175684, lng: -0.2065663,
      facade: "facades/lancaster-brew",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "17:00"]], "sat": [["08:00", "17:00"]], "sun": [["09:00", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "starbucks-portobello",
      name: "Starbucks",
      area: "Notting Hill",
      address: "227 Portobello Road, W11 1LT",
      lat: 51.5168268, lng: -0.2059125,
      facade: "facades/starbucks-portobello",
      tried: false,
      hours: {"mon": [["07:30", "19:30"]], "tue": [["07:30", "19:30"]], "wed": [["07:30", "19:30"]], "thu": [["07:30", "19:30"]], "fri": [["07:30", "19:30"]], "sat": [["07:30", "19:30"]], "sun": [["07:30", "19:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "fabrique",
      name: "Fabrique",
      area: "Notting Hill",
      address: "212 Portobello Road, W11 1LA",
      lat: 51.5166945, lng: -0.2053689,
      facade: "facades/fabrique",
      tried: false,
      hours: {"mon": [["08:00", "18:00"]], "tue": [["08:00", "18:00"]], "wed": [["08:00", "18:00"]], "thu": [["08:00", "18:00"]], "fri": [["08:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "pepperon-cafe",
      name: "Pepperon Cafe",
      area: "Notting Hill",
      address: "72 Lancaster Road, W11 1QR",
      lat: 51.5177057, lng: -0.2061029,
      facade: "facades/pepperon-cafe",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "the-lighthouse-cafe",
      name: "The Lighthouse Café",
      area: "Notting Hill",
      address: "111-117 Lancaster Road, W11 1QT",
      lat: 51.5162467, lng: -0.2111733,
      facade: "facades/the-lighthouse-cafe",
      tried: false,
      hours: {"mon": [["10:00", "17:00"]], "tue": [["10:00", "17:00"]], "wed": [["10:00", "17:00"]], "thu": [["10:00", "17:00"]], "fri": [["10:00", "17:00"]], "sat": [["10:00", "17:00"]], "sun": [["11:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      note: "Café of the Museum of Brands."
    },
    {
      id: "pulp-steam",
      name: "Pulp & Steam",
      area: "Notting Hill",
      address: "112 Ladbroke Grove, W10 5NE",
      lat: 51.5170312, lng: -0.2095377,
      facade: "facades/pulp-steam",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["09:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "pret-ladbroke-grove",
      name: "Pret",
      area: "Notting Hill",
      address: "140 Ladbroke Grove, W10 5NE",
      lat: 51.5177835, lng: -0.210028,
      facade: "facades/pret-ladbroke-grove",
      tried: false,
      hours: {"mon": [["05:30", "18:00"]], "tue": [["05:30", "18:00"]], "wed": [["05:30", "18:00"]], "thu": [["05:30", "18:00"]], "fri": [["05:30", "18:00"]], "sat": [["06:30", "18:30"]], "sun": [["07:00", "17:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "artisan-eatery",
      name: "Artisan Eatery",
      area: "Notting Hill",
      address: "142 Ladbroke Grove, W10 5NE",
      lat: 51.5179845, lng: -0.2100978,
      facade: "facades/artisan-eatery",
      tried: false,
      hours: {"mon": [["08:00", "16:00"]], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [["08:00", "17:00"]], "sun": [["09:30", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "leafwild-cafe",
      name: "Leafwild Cafe",
      area: "Notting Hill",
      address: "156 Ladbroke Grove, W10 5NA",
      lat: 51.5185095, lng: -0.2104073,
      facade: "facades/leafwild-cafe",
      tried: false,
      hours: {"mon": [["07:00", "20:00"]], "tue": [["07:00", "20:00"]], "wed": [["07:00", "20:00"]], "thu": [["07:00", "20:00"]], "fri": [["07:00", "20:00"]], "sat": [["08:00", "20:00"]], "sun": [["08:00", "20:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Yes"
    },
    {
      id: "lucky-bean",
      name: "Lucky Bean",
      area: "Notting Hill",
      address: "Grand Union Studios, 332 Ladbroke Grove, W10 5AD",
      lat: 51.5256964, lng: -0.2145586,
      facade: "facades/lucky-bean",
      tried: false,
      hours: {"mon": [["08:00", "16:00"]], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [], "sun": []},
      laptop: {"unknown": true, "level": "unknown"},
      note: "Inside Grand Union Studios."
    },
    {
      id: "moi-et-toi",
      name: "Moi Et Toi",
      area: "Notting Hill",
      address: "16 All Saints Road, W11 1HH",
      lat: 51.5179641, lng: -0.2035312,
      facade: "facades/moi-et-toi",
      tried: false,
      hours: {"mon": [], "tue": [["11:00", "17:00"]], "wed": [["11:00", "17:00"]], "thu": [["09:00", "17:00"]], "fri": [["09:00", "17:00"]], "sat": [["09:00", "17:00"]], "sun": [["09:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "butter-bakery",
      name: "Butter Bakery",
      area: "Notting Hill",
      address: "219 Westbourne Park Road, W11 1EA",
      lat: 51.5176784, lng: -0.201369,
      facade: "facades/butter-bakery",
      tried: false,
      hours: {"mon": [["07:30", "17:00"]], "tue": [["07:30", "17:00"]], "wed": [["07:30", "17:00"]], "thu": [["07:30", "17:00"]], "fri": [["07:30", "17:00"]], "sat": [["07:30", "17:00"]], "sun": [["08:30", "16:00"]]},
      laptop: {"default": true, "level": "reported", "rules": [{"days": ["sat", "sun"], "allowed": false}]},
      wifi: "Yes"
    },
    {
      id: "blank-street-coffee-notting-hill-gate",
      name: "Blank Street Coffee",
      area: "Notting Hill Gate",
      address: "59 Notting Hill Gate, W11 3JS",
      lat: 51.5088781, lng: -0.1964132,
      facade: "facades/blank-street-coffee-notting-hill-gate",
      tried: false,
      hours: {"mon": [["06:30", "20:00"]], "tue": [["06:30", "20:00"]], "wed": [["06:30", "20:00"]], "thu": [["06:30", "20:00"]], "fri": [["06:30", "20:00"]], "sat": [["07:30", "20:00"]], "sun": [["07:30", "20:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "notting-hill-coffee-project",
      name: "Notting Hill Coffee Project",
      area: "Notting Hill Gate",
      address: "63 Notting Hill Gate, W11 3JS",
      lat: 51.5088473, lng: -0.1965789,
      facade: "facades/notting-hill-coffee-project",
      tried: false,
      hours: {"mon": [["07:00", "17:00"]], "tue": [["07:00", "17:00"]], "wed": [["07:00", "17:00"]], "thu": [["07:00", "17:00"]], "fri": [["07:00", "17:00"]], "sat": [["08:00", "17:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "mawi-cafe",
      name: "Mawi Cafe",
      area: "Notting Hill Gate",
      address: "24a Notting Hill Gate, W11 3JE",
      lat: 51.5096834, lng: -0.1939587,
      facade: "facades/mawi-cafe",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["07:00", "18:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Yes",
      sockets: "Yes",
      note: "Laptops only at the long shared table (reviews)."
    },
    {
      id: "guillam-coffee-house",
      name: "Guillam Coffee House",
      area: "Notting Hill Gate",
      address: "26 Notting Hill Gate, W11 3HX",
      lat: 51.5096565, lng: -0.1943219,
      facade: "facades/guillam-coffee-house",
      tried: false,
      hours: {"mon": [["07:30", "17:30"]], "tue": [["07:30", "17:30"]], "wed": [["07:30", "17:30"]], "thu": [["07:30", "17:30"]], "fri": [["07:30", "17:30"]], "sat": [["08:00", "18:00"]], "sun": [["08:30", "18:00"]]},
      laptop: {"default": true, "level": "stated", "rules": [{"days": ["sat", "sun"], "allowed": false}]},
      note: "Weekdays: laptops for up to 2 hours (the café)."
    },
    {
      id: "entree",
      name: "Entree",
      area: "Notting Hill Gate",
      address: "138 Notting Hill Gate, W11 3QG",
      lat: 51.508925, lng: -0.199316,
      facade: "facades/entree",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "17:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"default": true, "level": "reported"},
      note: "Laptop time limits when busy (reviews)."
    },
    {
      id: "paul",
      name: "PAUL",
      area: "Notting Hill Gate",
      address: "61 Notting Hill Gate, W11 3JS",
      lat: 51.5088637, lng: -0.1964939,
      facade: "facades/paul",
      tried: false,
      hours: {"mon": [["07:00", "19:00"]], "tue": [["07:00", "19:00"]], "wed": [["07:00", "19:00"]], "thu": [["07:00", "19:00"]], "fri": [["07:00", "19:00"]], "sat": [["07:00", "19:00"]], "sun": [["07:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "ole-steen",
      name: "Ole & Steen",
      area: "Notting Hill Gate",
      address: "92-94 Notting Hill Gate, W11 3QB",
      lat: 51.509087, lng: -0.1974047,
      facade: "facades/ole-steen",
      tried: false,
      hours: {"mon": [["07:00", "20:00"]], "tue": [["07:00", "20:00"]], "wed": [["07:00", "20:00"]], "thu": [["07:00", "20:00"]], "fri": [["07:00", "20:00"]], "sat": [["07:00", "20:00"]], "sun": [["07:00", "20:00"]]},
      laptop: {"default": true, "level": "reported"},
      sockets: "Yes"
    },
    {
      id: "pret-notting-hill-gate",
      name: "Pret",
      area: "Notting Hill Gate",
      address: "65 Notting Hill Gate, W11 3JS",
      lat: 51.5088241, lng: -0.1967075,
      facade: "facades/pret-notting-hill-gate",
      tried: false,
      hours: {"mon": [["05:30", "21:00"]], "tue": [["05:30", "21:00"]], "wed": [["05:30", "21:00"]], "thu": [["05:30", "21:00"]], "fri": [["05:30", "21:00"]], "sat": [["06:00", "20:00"]], "sun": [["06:30", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "caffe-nero-notting-hill-gate",
      name: "Caffè Nero",
      area: "Notting Hill Gate",
      address: "53 Notting Hill Gate, W11 3JS",
      lat: 51.508828, lng: -0.19651,
      facade: "facades/caffe-nero-notting-hill-gate",
      tried: false,
      hours: {"mon": [["06:30", "18:30"]], "tue": [["06:30", "18:30"]], "wed": [["06:30", "18:30"]], "thu": [["06:30", "18:30"]], "fri": [["06:30", "18:30"]], "sat": [["06:30", "18:30"]], "sun": [["06:30", "18:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "starbucks-pembridge",
      name: "Starbucks",
      area: "Notting Hill Gate",
      address: "26 Pembridge Road, W11 3HL",
      lat: 51.509781, lng: -0.1971597,
      facade: "facades/starbucks-pembridge",
      tried: false,
      hours: {"mon": [["06:45", "19:00"]], "tue": [["06:45", "19:00"]], "wed": [["06:45", "19:00"]], "thu": [["06:45", "19:00"]], "fri": [["06:45", "19:00"]], "sat": [["07:30", "19:00"]], "sun": [["07:30", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "cherry-on",
      name: "Cherry On",
      area: "Notting Hill Gate",
      address: "6 Pembridge Road, W11 3HL",
      lat: 51.5092908, lng: -0.1970156,
      facade: "facades/cherry-on",
      tried: false,
      hours: {"mon": [["08:00", "21:00"]], "tue": [["08:00", "21:00"]], "wed": [["08:00", "21:00"]], "thu": [["08:00", "21:00"]], "fri": [["08:00", "21:00"]], "sat": [["08:00", "21:00"]], "sun": [["08:00", "21:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "paris-baguette",
      name: "Paris Baguette",
      area: "Notting Hill Gate",
      address: "57 Pembridge Road, W11 3HG",
      lat: 51.5108977, lng: -0.1976488,
      facade: "facades/paris-baguette",
      tried: false,
      hours: {"mon": [["07:30", "19:00"]], "tue": [["07:30", "19:00"]], "wed": [["07:30", "19:00"]], "thu": [["07:30", "19:00"]], "fri": [["07:30", "19:00"]], "sat": [["07:30", "19:00"]], "sun": [["08:30", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "amoret-coffee",
      name: "Amoret Coffee",
      area: "Notting Hill Gate",
      address: "53 Pembridge Road, W11 3HG",
      lat: 51.5107861, lng: -0.1976579,
      facade: "facades/amoret-coffee",
      tried: false,
      hours: {"mon": [["08:00", "16:00"]], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [["09:00", "16:30"]], "sun": [["09:30", "16:30"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "cheeky-scone",
      name: "Cheeky Scone",
      area: "Notting Hill Gate",
      address: "43 Pembridge Road, W11 3HG",
      lat: 51.5105516, lng: -0.1975956,
      facade: "facades/cheeky-scone",
      tried: false,
      hours: {"mon": [["08:30", "17:00"]], "tue": [["08:30", "17:00"]], "wed": [["08:30", "17:00"]], "thu": [["08:30", "17:00"]], "fri": [["08:30", "17:00"]], "sat": [["08:30", "17:30"]], "sun": [["08:30", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "kuro-coffee",
      name: "KURO Coffee",
      area: "Notting Hill Gate",
      address: "3 Hillgate Street, W8 7SP",
      lat: 51.5085596, lng: -0.1976697,
      facade: "facades/kuro-coffee",
      tried: false,
      hours: {"mon": [["07:00", "17:00"]], "tue": [["07:00", "17:00"]], "wed": [["07:00", "17:00"]], "thu": [["07:00", "17:00"]], "fri": [["07:00", "17:00"]], "sat": [["07:00", "17:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"default": true, "level": "reported", "rules": [{"days": ["sat", "sun"], "allowed": false}]}
    },
    {
      id: "pocket-coffee",
      name: "Pocket Coffee",
      area: "Notting Hill Gate",
      address: "172 Kensington Church Street, W8 4BN",
      lat: 51.5081587, lng: -0.1947727,
      facade: "facades/pocket-coffee",
      tried: false,
      hours: {"mon": [["07:30", "17:15"]], "tue": [["07:30", "17:15"]], "wed": [["07:30", "17:15"]], "thu": [["07:30", "17:15"]], "fri": [["07:30", "17:15"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Yes"
    },
    {
      id: "lift-coffee",
      name: "LIFT Coffee",
      area: "Notting Hill Gate",
      address: "133 Kensington Church Street, W8 7LP",
      lat: 51.5074339, lng: -0.1950048,
      facade: "facades/lift-coffee",
      tried: false,
      hours: {"mon": [["07:30", "16:30"]], "tue": [["07:30", "16:30"]], "wed": [["07:30", "16:30"]], "thu": [["07:30", "16:30"]], "fri": [["07:30", "16:30"]], "sat": [["08:30", "16:30"]], "sun": [["09:00", "16:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "choux-box",
      name: "Choux Box",
      area: "Notting Hill Gate",
      address: "1 Ladbroke Road, W11 3PA",
      lat: 51.5095899, lng: -0.1977876,
      facade: "facades/choux-box",
      tried: false,
      hours: {"mon": [["08:00", "17:00"]], "tue": [["08:00", "17:00"]], "wed": [["08:00", "17:00"]], "thu": [["08:00", "17:00"]], "fri": [["08:00", "17:00"]], "sat": [["09:00", "18:00"]], "sun": [["09:00", "18:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "cafe-diana",
      name: "Cafe Diana",
      area: "Notting Hill Gate",
      address: "5 Wellington Terrace, W2 4LW",
      lat: 51.5099266, lng: -0.1926662,
      facade: "facades/cafe-diana",
      tried: false,
      hours: {"mon": [["08:00", "23:00"]], "tue": [["08:00", "23:00"]], "wed": [["08:00", "23:00"]], "thu": [["08:00", "23:00"]], "fri": [["08:00", "23:00"]], "sat": [["08:00", "23:00"]], "sun": [["08:00", "23:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "gail-s-holland-park",
      name: "GAIL's",
      area: "Holland Park",
      address: "76 Holland Park Avenue, W11 3RB",
      lat: 51.5073281, lng: -0.2058392,
      facade: "facades/gail-s-holland-park",
      tried: false,
      hours: {"mon": [["06:30", "19:30"]], "tue": [["06:30", "19:30"]], "wed": [["06:30", "19:30"]], "thu": [["06:30", "19:30"]], "fri": [["06:30", "19:30"]], "sat": [["07:00", "19:30"]], "sun": [["07:00", "19:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "pret-holland-park",
      name: "Pret",
      area: "Holland Park",
      address: "84-86 Holland Park Avenue, W11 3RB",
      lat: 51.5071265, lng: -0.2063462,
      facade: "facades/pret-holland-park",
      tried: false,
      hours: {"mon": [["06:00", "19:00"]], "tue": [["06:00", "19:00"]], "wed": [["06:00", "19:00"]], "thu": [["06:00", "19:00"]], "fri": [["06:00", "19:00"]], "sat": [["06:30", "19:00"]], "sun": [["07:00", "17:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "joe-the-juice-holland-park",
      name: "Joe & The Juice",
      area: "Holland Park",
      address: "94 Holland Park Avenue, W11 3RB",
      lat: 51.5070599, lng: -0.2065769,
      facade: "facades/joe-the-juice-holland-park",
      tried: false,
      hours: {"mon": [["07:00", "19:00"]], "tue": [["07:00", "19:00"]], "wed": [["07:00", "19:00"]], "thu": [["07:00", "19:00"]], "fri": [["07:00", "19:00"]], "sat": [["07:00", "19:00"]], "sun": [["07:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "gail-s-portobello",
      name: "GAIL's",
      area: "Notting Hill",
      address: "138 Portobello Road, W11 2DZ",
      lat: 51.5145149, lng: -0.204094,
      facade: "facades/gail-s-portobello",
      tried: false,
      hours: {"mon": [["06:45", "19:00"]], "tue": [["06:45", "19:00"]], "wed": [["06:45", "19:00"]], "thu": [["06:45", "19:00"]], "fri": [["06:45", "19:00"]], "sat": [["06:45", "19:00"]], "sun": [["07:00", "18:30"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "coffee-plant",
      name: "Coffee Plant",
      area: "Notting Hill",
      address: "180 Portobello Road, W11 2EB",
      lat: 51.5157826, lng: -0.2046127,
      facade: "facades/coffee-plant",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["06:30", "18:00"]], "sat": [["06:30", "18:00"]], "sun": [["07:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      wifi: "Yes"
    },
    {
      id: "joe-the-juice-portobello",
      name: "Joe & The Juice",
      area: "Notting Hill",
      address: "184 Portobello Road, W11 2EB",
      lat: 51.5158583, lng: -0.2047786,
      facade: "facades/joe-the-juice-portobello",
      tried: false,
      hours: {"mon": [["07:00", "19:00"]], "tue": [["07:00", "19:00"]], "wed": [["07:00", "19:00"]], "thu": [["07:00", "19:00"]], "fri": [["07:00", "19:00"]], "sat": [["07:00", "20:00"]], "sun": [["07:00", "20:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "bonne-bouche",
      name: "Bonne Bouche",
      area: "Notting Hill",
      address: "204 Portobello Road, W11 1LA",
      lat: 51.5164822, lng: -0.2051289,
      facade: "facades/bonne-bouche",
      tried: false,
      hours: {"mon": [["07:00", "17:30"]], "tue": [["07:00", "17:30"]], "wed": [["07:00", "17:30"]], "thu": [["07:00", "17:30"]], "fri": [["07:00", "17:30"]], "sat": [["07:00", "18:30"]], "sun": [["08:00", "17:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "the-notting-hill-bookshop-cafe",
      name: "The Notting Hill Bookshop Café",
      area: "Notting Hill",
      address: "15B Blenheim Crescent, W11 2EE",
      lat: 51.5156408, lng: -0.2056933,
      facade: "facades/the-notting-hill-bookshop-cafe",
      tried: false,
      hours: {"mon": [["07:00", "17:00"]], "tue": [["07:00", "17:00"]], "wed": [["07:00", "17:00"]], "thu": [["07:00", "17:00"]], "fri": [["07:00", "17:00"]], "sat": [["08:00", "17:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "mike-s-cafe",
      name: "Mike's Cafe",
      area: "Notting Hill",
      address: "12 Blenheim Crescent, W11 1NN",
      lat: 51.5158292, lng: -0.2056999,
      facade: "facades/mike-s-cafe",
      tried: false,
      hours: {"mon": [], "tue": [], "wed": [["08:30", "15:00"]], "thu": [["08:30", "15:00"]], "fri": [["08:30", "15:00"]], "sat": [["08:30", "15:00"]], "sun": [["09:00", "15:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "hagen",
      name: "Hagen",
      area: "Notting Hill",
      address: "7 Elgin Crescent, W11 2JA",
      lat: 51.5149311, lng: -0.2048421,
      facade: "facades/hagen",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["08:00", "18:00"]], "sun": [["08:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "cafe-at-st-john-s",
      name: "Café at St John's",
      area: "Notting Hill",
      address: "St John's Church, 152 Lansdowne Crescent, W11 2NN",
      lat: 51.5106411, lng: -0.2057443,
      facade: "facades/cafe-at-st-john-s",
      tried: false,
      hours: {"mon": [["09:00", "16:30"]], "tue": [["09:00", "16:30"]], "wed": [["09:00", "16:30"]], "thu": [["09:00", "16:30"]], "fri": [["09:00", "16:30"]], "sat": [], "sun": []},
      laptop: {"unknown": true, "level": "unknown"},
      note: "Inside St John's Church."
    },
    {
      id: "how-matcha",
      name: "How Matcha",
      area: "Notting Hill",
      address: "52 Ledbury Road, W11 2AJ",
      lat: 51.515012, lng: -0.1991308,
      facade: "facades/how-matcha",
      tried: false,
      hours: {"mon": [["08:00", "18:00"]], "tue": [["08:00", "18:00"]], "wed": [["08:00", "18:00"]], "thu": [["08:00", "18:00"]], "fri": [["08:00", "18:00"]], "sat": [["08:00", "19:00"]], "sun": [["09:00", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "notting-hill-bakery",
      name: "Notting Hill Bakery",
      area: "Westbourne Grove",
      address: "283 Westbourne Grove, W11 2QA",
      lat: 51.513412, lng: -0.203067,
      facade: "facades/notting-hill-bakery",
      tried: false,
      hours: {"mon": [["07:30", "17:30"]], "tue": [["07:30", "17:30"]], "wed": [["07:30", "17:30"]], "thu": [["07:30", "17:30"]], "fri": [["07:30", "17:30"]], "sat": [["07:30", "17:30"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "frenchie-s-cafe",
      name: "Frenchie's Cafe",
      area: "Westbourne Grove",
      address: "Young LDN, 228 Westbourne Grove, W11 2RH",
      lat: 51.51445, lng: -0.2012856,
      facade: "facades/frenchie-s-cafe",
      tried: false,
      hours: {"mon": [["08:00", "16:00"]], "tue": [["08:00", "16:00"]], "wed": [["08:00", "16:00"]], "thu": [["08:00", "16:00"]], "fri": [["08:00", "16:00"]], "sat": [["08:00", "16:00"]], "sun": [["08:00", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"},
      note: "Inside the Young LDN shop."
    },
    {
      id: "daylesford",
      name: "Daylesford",
      area: "Westbourne Grove",
      address: "208-212 Westbourne Grove, W11 2RH",
      lat: 51.5145791, lng: -0.2005217,
      facade: "facades/daylesford",
      tried: false,
      hours: {"mon": [["08:00", "20:00"]], "tue": [["08:00", "20:00"]], "wed": [["08:00", "20:00"]], "thu": [["08:00", "20:00"]], "fri": [["08:00", "20:00"]], "sat": [["08:00", "20:00"]], "sun": [["09:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "l-eto",
      name: "L'ETO",
      area: "Westbourne Grove",
      address: "174 Westbourne Grove, W11 2RW",
      lat: 51.5147963, lng: -0.1985823,
      facade: "facades/l-eto",
      tried: false,
      hours: {"mon": [["08:30", "18:30"]], "tue": [["08:30", "18:30"]], "wed": [["08:30", "18:30"]], "thu": [["08:30", "18:30"]], "fri": [["08:30", "18:30"]], "sat": [["08:30", "18:30"]], "sun": [["09:30", "18:30"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "blank-street-coffee-westbourne-grove",
      name: "Blank Street Coffee",
      area: "Westbourne Grove",
      address: "102 Westbourne Grove, W2 5RU",
      lat: 51.515232, lng: -0.1943682,
      facade: "facades/blank-street-coffee-westbourne-grove",
      tried: false,
      hours: {"mon": [["07:00", "20:00"]], "tue": [["07:00", "20:00"]], "wed": [["07:00", "20:00"]], "thu": [["07:00", "20:00"]], "fri": [["07:00", "20:00"]], "sat": [["07:30", "20:00"]], "sun": [["07:30", "20:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "beam",
      name: "Beam",
      area: "Westbourne Grove",
      address: "103 Westbourne Grove, W2 4UW",
      lat: 51.5151216, lng: -0.1933412,
      facade: "facades/beam",
      tried: false,
      hours: {"mon": [["08:00", "17:30"]], "tue": [["08:00", "17:30"]], "wed": [["08:00", "17:30"]], "thu": [["08:00", "17:30"]], "fri": [["08:00", "17:30"]], "sat": [["08:00", "17:30"]], "sun": [["08:00", "17:30"]]},
      laptop: {"default": true, "level": "stated", "rules": [{"days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], "from": "11:00", "to": "15:00", "allowed": false}]},
      sockets: "Yes"
    },
    {
      id: "101-west",
      name: "101 West",
      area: "Westbourne Grove",
      address: "101 Westbourne Grove, W2 4UW",
      lat: 51.5151593, lng: -0.1932566,
      facade: "facades/101-west",
      tried: false,
      hours: {"mon": [["07:30", "19:00"]], "tue": [["07:30", "19:00"]], "wed": [["07:30", "19:00"]], "thu": [["07:30", "19:00"]], "fri": [["07:30", "19:00"]], "sat": [["07:30", "19:00"]], "sun": [["07:30", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "caffe-nero-westbourne-grove",
      name: "Caffè Nero",
      area: "Westbourne Grove",
      address: "113 Westbourne Grove, W2 4UP",
      lat: 51.5150674, lng: -0.1940465,
      facade: "facades/caffe-nero-westbourne-grove",
      tried: false,
      hours: {"mon": [["06:30", "18:00"]], "tue": [["06:30", "18:00"]], "wed": [["06:30", "18:00"]], "thu": [["06:30", "18:00"]], "fri": [["06:30", "18:00"]], "sat": [["06:30", "18:00"]], "sun": [["06:30", "18:00"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "sit-with-us",
      name: "Sit With Us",
      area: "Westbourne Grove",
      address: "2a Chepstow Road, W2 5BH",
      lat: 51.5153482, lng: -0.1949989,
      facade: "facades/sit-with-us",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["07:00", "18:00"]], "sun": [["07:00", "18:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "joe-the-juice-westbourne-grove",
      name: "Joe & The Juice",
      area: "Westbourne Grove",
      address: "45 Westbourne Grove, W2 4UA",
      lat: 51.5154532, lng: -0.190363,
      facade: "facades/joe-the-juice-westbourne-grove",
      tried: false,
      hours: {"mon": [["07:00", "22:30"]], "tue": [["07:00", "22:30"]], "wed": [["07:00", "22:30"]], "thu": [["07:00", "22:30"]], "fri": [["07:00", "22:30"]], "sat": [["07:00", "22:00"]], "sun": [["07:00", "21:00"]]},
      laptop: {"default": true, "level": "reported"},
      wifi: "Yes",
      sockets: "Yes"
    },
    {
      id: "gail-s-westbourne-grove",
      name: "GAIL's",
      area: "Westbourne Grove",
      address: "12 Westbourne Grove, W2 5RA",
      lat: 51.5157768, lng: -0.1891762,
      facade: "facades/gail-s-westbourne-grove",
      tried: false,
      hours: {"mon": [["06:00", "18:00"]], "tue": [["06:00", "18:00"]], "wed": [["06:00", "18:00"]], "thu": [["06:00", "18:00"]], "fri": [["06:00", "18:00"]], "sat": [["06:30", "18:00"]], "sun": [["07:00", "18:00"]]},
      laptop: {"default": true, "level": "reported"},
      sockets: "Yes"
    },
    {
      id: "sociale",
      name: "Sociale",
      area: "Westbourne Grove",
      address: "1 Westbourne Grove Terrace, W2 5SD",
      lat: 51.5158056, lng: -0.1901592,
      facade: "facades/sociale",
      tried: false,
      hours: {"mon": [["08:30", "13:00"]], "tue": [["08:30", "13:00"]], "wed": [["08:30", "13:00"]], "thu": [["08:30", "13:00"]], "fri": [["08:30", "13:00"]], "sat": [["09:00", "14:30"]], "sun": [["09:00", "14:30"]]},
      laptop: {"default": true, "level": "reported"}
    },
    {
      id: "tab-x-tab",
      name: "TAB X TAB",
      area: "Westbourne Grove",
      address: "14-16 Westbourne Grove, W2 5RH",
      lat: 51.5158502, lng: -0.1896801,
      facade: "facades/tab-x-tab",
      tried: false,
      hours: {"mon": [["08:30", "15:00"]], "tue": [["08:30", "15:00"]], "wed": [["08:30", "15:00"]], "thu": [["08:30", "15:00"]], "fri": [["08:30", "15:00"]], "sat": [["09:00", "15:30"]], "sun": [["09:00", "15:30"]]},
      laptop: {"default": true, "level": "stated"},
      note: "Weekends: laptops at the window counter only (the café, 2020)."
    },
    {
      id: "fando-by-fan",
      name: "Fando by FAN",
      area: "Westbourne Grove",
      address: "6 Chepstow Road, W2 5BH",
      lat: 51.515538, lng: -0.195069,
      facade: "facades/fando-by-fan",
      tried: false,
      hours: {"mon": [], "tue": [], "wed": [], "thu": [], "fri": [], "sat": [["10:30", "16:00"]], "sun": [["10:30", "16:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "haminados",
      name: "Haminados",
      area: "Westbourne Grove",
      address: "78 Chepstow Road, W2 5BE",
      lat: 51.5173084, lng: -0.195563,
      facade: "facades/haminados",
      tried: false,
      hours: {"mon": [["07:00", "18:00"]], "tue": [["07:00", "18:00"]], "wed": [["07:00", "18:00"]], "thu": [["07:00", "18:00"]], "fri": [["07:00", "18:00"]], "sat": [["07:30", "18:00"]], "sun": [["08:00", "17:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    },
    {
      id: "caffe-nero-ladbroke-grove",
      name: "Caffè Nero",
      area: "Notting Hill",
      address: "120-122 Ladbroke Grove, W10 5NE",
      lat: 51.5172537, lng: -0.2097196,
      facade: "facades/caffe-nero-ladbroke-grove",
      tried: false,
      hours: {"mon": [["06:00", "19:00"]], "tue": [["06:00", "19:00"]], "wed": [["06:00", "19:00"]], "thu": [["06:00", "19:00"]], "fri": [["06:00", "19:00"]], "sat": [["06:00", "19:00"]], "sun": [["06:30", "19:00"]]},
      laptop: {"unknown": true, "level": "unknown"}
    }
  ]
};
