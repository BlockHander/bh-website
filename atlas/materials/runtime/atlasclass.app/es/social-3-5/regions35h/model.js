// Regions of the United States: every number and place the pages, figure, readouts and plates use. Pure functions of the
// clock. C3 indicators taught (not shown to students): D2.Geo.2.3-5 (places and regions), D2.Geo.3.3-5 (where
// resources and people are), D2.Geo.4.3-5 and 5.3-5 (how land and climate shape a region), D2.Civ.1.3-5 (a state's
// government). The five regions are National Geographic Education's grouping; schools use several, so a few border
// states (Delaware, Maryland, West Virginia) are placed differently elsewhere. Sources: USGS (rivers and mountains),
// EIA (Texas the top crude-oil state, Wyoming the top coal state since 1988), USDA NASS (Iowa a leading corn state,
// Washington the top apple state), NOAA Fisheries (Maine lobster). Capitals and largest cities: the US Census Bureau.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- the five regions (and the 50 states) ----------
export const REGIONS = [
  { key: 'west', name: "Oeste", states: ['WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'WY', 'UT', 'CO', 'AK', 'HI'] },
  { key: 'southwest', name: "Suroeste", states: ['AZ', 'NM', 'TX', 'OK'] },
  { key: 'midwest', name: "Medio Oeste", states: ['ND', 'SD', 'NE', 'KS', 'MN', 'IA', 'MO', 'WI', 'IL', 'MI', 'IN', 'OH'] },
  { key: 'southeast', name: "Sureste", states: ['AR', 'LA', 'MS', 'AL', 'TN', 'KY', 'WV', 'VA', 'NC', 'SC', 'GA', 'FL'] },
  { key: 'northeast', name: "Noreste", states: ['PA', 'NY', 'NJ', 'DE', 'MD', 'CT', 'RI', 'MA', 'VT', 'NH', 'ME'] },
];
export const STATES = REGIONS.reduce((n, r) => n + r.states.length, 0);   // 50
export const regionOf = st => REGIONS.findIndex(r => r.states.includes(st));
export const regionAt = c => Math.floor(U(c) * REGIONS.length);
export const NAMES = { WA: "Washington", OR: "Oregón", CA: "California", NV: "Nevada", ID: "Idaho", MT: "Montana", WY: "Wyoming", UT: "Utah", CO: "Colorado", AK: "Alaska", HI: "Hawái",
  AZ: "Arizona", NM: "Nuevo México", TX: "Texas", OK: "Oklahoma", ND: "Dakota del Norte", SD: "Dakota del Sur", NE: "Nebraska", KS: "Kansas", MN: "Minnesota", IA: "Iowa", MO: "Missouri",
  WI: "Wisconsin", IL: "Illinois", MI: "Míchigan", IN: "Indiana", OH: "Ohio", AR: "Arkansas", LA: "Luisiana", MS: "Misisipi", AL: "Alabama", TN: "Tennessee", KY: "Kentucky",
  WV: "Virginia Occidental", VA: "Virginia", NC: "Carolina del Norte", SC: "Carolina del Sur", GA: "Georgia", FL: "Florida", PA: "Pensilvania", NY: "Nueva York", NJ: "Nueva Jersey", DE: "Delaware",
  MD: "Maryland", CT: "Connecticut", RI: "Rhode Island", MA: "Massachusetts", VT: "Vermont", NH: "Nuevo Hampshire", ME: "Maine" };

// ---------- 2.1 landforms: mountain ranges as ridges along their spines [lon, lat], for the figure (schematic) ----------
export const RANGES = [
  { name: "Montañas Rocosas", spine: [[-105.8, 32.5], [-105.6, 37], [-106.5, 40], [-109.5, 43.5], [-113, 47], [-114.5, 49]], w: 2.4, h: 1 },
  { name: "Sierra Nevada y Cascadas", spine: [[-118.2, 35.5], [-120, 38.5], [-121.5, 41.5], [-121.8, 45], [-121.3, 49]], w: 0.9, h: 0.8 },
  { name: "Montes Apalaches", spine: [[-86, 33.8], [-83.5, 35.6], [-80.5, 37.6], [-78, 39.8], [-75.5, 41.6], [-73.2, 43.2], [-71.2, 44.5], [-69.5, 45.6]], w: 1.2, h: 0.45 },
];
const segDist = (p, a, b) => { const k = Math.cos(p[1] * Math.PI / 180), ax = (b[0] - a[0]) * k, ay = b[1] - a[1], px = (p[0] - a[0]) * k, py = p[1] - a[1], t = clamp01((px * ax + py * ay) / (ax * ax + ay * ay)); return Math.hypot(px - t * ax, py - t * ay); };
// a tile's height, 0 (plains) to 1 (the high Rockies)
export function elev(lon, lat) {
  let e = 0;
  for (const r of RANGES) { let d = Infinity; for (let i = 1; i < r.spine.length; i++) d = Math.min(d, segDist([lon, lat], r.spine[i - 1], r.spine[i])); e = Math.max(e, r.h * Math.exp(-((d / r.w) ** 2))); }
  return e;
}
// the Mississippi, from Lake Itasca (Minnesota) to the Gulf of Mexico
export const MISSISSIPPI = [[-95.21, 47.24], [-94.2, 46.4], [-93.27, 44.98], [-91.8, 44.1], [-91.2, 43.0], [-90.6, 41.5], [-91.1, 40.4], [-90.2, 38.63], [-89.4, 37.0], [-90.05, 35.15], [-91.1, 33.6], [-90.88, 32.35], [-91.19, 30.45], [-90.07, 29.95], [-89.25, 29.15]];
export const flow = c => smooth(0.05, 0.7, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // how much of the river is drawn
export const LAKES = [["Superior", -87.5, 47.7], ["Míchigan", -87.1, 43.9], ["Huron", -82.3, 44.9], ["Erie", -81.2, 42.2], ["Ontario", -77.9, 43.6]];

// ---------- 2.3 natural resources: [what, kind, region key, lon, lat, state] ----------
export const RESOURCES = [
  ['Oil', 'nonrenewable', 'southwest', -101.5, 31.8, 'TX'],
  ['Coal', 'nonrenewable', 'west', -105.5, 44.0, 'WY'],
  ['Corn', 'renewable', 'midwest', -93.5, 42.0, 'IA'],
  ['Apples', 'renewable', 'west', -120.5, 47.3, 'WA'],
  ['Forests', 'renewable', 'west', -122.5, 44.0, 'OR'],
  ["Pescado y langosta", 'renewable', 'northeast', -68.8, 44.6, 'ME'],
];
export const RENEW = RESOURCES.filter(r => r[1] === 'renewable').length;
export const pump = c => Math.sin(TAU * 4 * U(c));          // the oil pump nods four times a run
export const sway = c => Math.sin(TAU * 2 * U(c));

// ---------- 2.4 states and capitals: [state, capital, lon, lat, largest city, lon, lat] ----------
export const CAPITALS = [
  ['NY', "Albany", -73.76, 42.65, "Ciudad de Nueva York", -74.01, 40.71],
  ['CA', "Sacramento", -121.49, 38.58, "Los Ángeles", -118.24, 34.05],
  ['TX', "Austin", -97.74, 30.27, "Houston", -95.37, 29.76],
  ['FL', "Tallahassee", -84.28, 30.44, "Jacksonville", -81.66, 30.33],
  ['IL', "Springfield", -89.65, 39.8, "Chicago", -87.63, 41.88],
  ['OH', "Colón", -83.0, 39.96, "Colón", -83.0, 39.96],
];
export const capAt = c => Math.floor(U(c) * CAPITALS.length);
