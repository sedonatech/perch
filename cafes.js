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
    }
  ]
};
