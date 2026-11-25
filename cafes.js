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
    },
    wifi: "Good", sockets: "A few", noise: "Calm", coffee: "Great flat white",  // all optional
    note: "Own words about the place",                                         // optional
    visited: "2026-11-25"
  }

  Entries with example: true only show while the list has no real café.
*/
(() => {
  const week = (open, close) => ({ mon: [[open, close]], tue: [[open, close]], wed: [[open, close]], thu: [[open, close]], fri: [[open, close]] });
  window.PERCH = {
    updated: "2026-11-25",
    cafes: [
      {
        id: "fieldwork", example: true, name: "Fieldwork", area: "Bloomsbury",
        lat: 51.5255, lng: -0.1189, facade: "facades/fieldwork",
        hours: { ...week("08:00", "22:00"), sat: [["08:00", "22:00"]], sun: [["09:00", "20:00"]] },
        laptop: { default: true },
        wifi: "Fast", sockets: "Every table", noise: "Calm",
      },
      {
        id: "window-seat", example: true, name: "Window Seat", area: "Clerkenwell",
        lat: 51.5221, lng: -0.1023, facade: "facades/window-seat",
        hours: { ...week("08:00", "19:00"), sat: [["09:00", "19:00"]], sun: [["09:00", "18:00"]] },
        laptop: { default: true },
        wifi: "Good", coffee: "Good oat flat white",
      },
      {
        id: "little-plot", example: true, name: "Little Plot", area: "Holborn",
        lat: 51.5141, lng: -0.1069, facade: "facades/little-plot",
        hours: { ...week("09:00", "23:00"), sat: [["09:00", "23:00"]], sun: [["10:00", "18:00"]] },
        laptop: { default: true, rules: [{ from: "18:00", allowed: false }] },
        noise: "Lively after work",
      },
      {
        id: "back-room", example: true, name: "Back Room", area: "Covent Garden",
        lat: 51.5141, lng: -0.1226, facade: "facades/back-room",
        hours: { ...week("08:00", "18:00"), sat: [["08:30", "18:00"]], sun: [] },
        laptop: { default: true, rules: [{ days: ["sat"], from: "12:00", allowed: false }] },
        sockets: "Most tables", noise: "Very quiet",
      },
      {
        id: "long-table", example: true, name: "Long Table", area: "South Bank",
        lat: 51.5061, lng: -0.1161, facade: "facades/long-table",
        hours: { ...week("07:30", "17:00"), sat: [["09:00", "17:00"]], sun: [["09:00", "16:00"]] },
        laptop: { default: true, rules: [{ days: ["sat", "sun"], allowed: false }] },
        wifi: "Good", sockets: "Along the back wall",
      },
      {
        id: "corner-house", example: true, name: "Corner House", area: "Southwark",
        lat: 51.5067, lng: -0.1005, facade: "facades/corner-house",
        hours: { ...week("07:30", "17:00"), sat: [["08:00", "17:00"]], sun: [["08:00", "17:00"]] },
        laptop: { default: true, rules: [{ from: "15:00", allowed: false }] },
        coffee: "Excellent pastries",
      },
    ],
  };
})();
