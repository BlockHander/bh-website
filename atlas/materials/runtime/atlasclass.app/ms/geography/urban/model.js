// Cities and urban land use (AP Human Geography, Unit 6): every number the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Real data is cited series by series;
// the made-up numbers (the bid-rent lines, the households of the sprawl board, the neighborhood's rents) are labelled
// hypothetical here and on the pages.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.75, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[x, value], …] read anywhere, straight between its points and held at its ends
export const at = (S, x) => {
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (x - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, x) => S.find(r => r[0] === x)[1];
export const RUN = 30;                       // every scene's run, s, except the city models (one slot per model)
export const runU = c => frac(c / RUN);

// ---------- the cover and 6.2: the world's urban share (UN DESA, World Urbanization Prospects 2018) ----------
// 30% urban in 1950, 55% in 2018, 68% projected for 2050; 751 million city dwellers in 1950, 4.2 billion in 2018
export const WORLD = [[1950, 30], [2018, 55], [2050, 68]];
export const URBAN_POP = { 1950: 0.751, 2018: 4.2 };              // billions
export const COVER = { from: 1950, to: 2050 };
export const coverYear = c => COVER.from + (COVER.to - COVER.from) * arc(runU(c));
// the cover's city (hypothetical): a 13 × 13 grid of blocks; built out to a radius that grows with the world's urban
// share, tallest at the centre (the density gradient), the CBD the blocks within CBD_R
export const CITY = { n: 13, step: 1.0, cbd: 2.3, h0: 4.6, fall: 1.6 };
export const builtR = share => 1.2 + 6.8 * (share - 25) / (70 - 25);
export const blockH = d => 0.15 + CITY.h0 * Math.exp(-d / CITY.fall);
export const TRAINS = 2;                    // trains each way on the cover's lines, a run

// urban share by region, 2018 (WUP 2018). Asia "nearly 50%", given as 50.
export const REGIONS = [
  { key: 'na', name: "Amerika Utara", u: 82 }, { key: 'la', name: "Amerika Latin dan Caribbean", u: 81 },
  { key: 'eu', name: "Eropah", u: 74 }, { key: 'oc', name: "Oceania", u: 68 }, { key: 'as', name: "Asia", u: 50 }, { key: 'af', name: "Afrika", u: 43 },
];
const R_NA = ['USA', 'Canada', 'Greenland'];
const R_LA = ['Mexico', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Cuba', 'Colombia', 'Venezuela', 'Guyana', 'Suriname', 'Ecuador', 'Peru', 'Brazil', 'Bolivia', 'Paraguay', 'Chile', 'Argentina', 'Uruguay'];
const R_EU = ['Norway', 'Russia', 'Finland', 'Sweden', 'Iceland', 'Estonia', 'United Kingdom', 'Denmark', 'Latvia', 'Lithuania', 'Belarus', 'Ireland', 'Netherlands', 'Germany', 'Poland', 'Belgium', 'Ukraine', 'France', 'Austria', 'Slovakia', 'Switzerland', 'Italy', 'Hungary', 'Romania', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Spain', 'Montenegro', 'Bulgaria', 'Portugal', 'Albania', 'Greece'];
const R_OC = ['Australia', 'New Zealand', 'Papua New Guinea', 'Solomon Is.', 'New Caledonia'];
const R_AF = ['Algeria', 'Tunisia', 'Morocco', 'Libya', 'Egypt', 'W. Sahara', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'Senegal', 'Eritrea', 'Gambia', 'Burkina Faso', 'Nigeria', 'Ethiopia', 'Guinea', 'Benin', 'Djibouti', 'Sierra Leone', "Côte d'Ivoire", 'Ghana', 'Togo', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Somaliland', 'Liberia', 'Kenya', 'Somalia', 'Congo', 'Dem. Rep. Congo', 'Uganda', 'Gabon', 'Burundi', 'Tanzania', 'Angola', 'Zambia', 'Mozambique', 'Malawi', 'Madagascar', 'Namibia', 'Zimbabwe', 'Botswana', 'South Africa', 'eSwatini', 'Lesotho'];
// a country (Natural Earth name on the map) → its region's key; every other country on the map is Asia
export const regionOf = c => R_NA.includes(c) ? 'na' : R_LA.includes(c) ? 'la' : R_EU.includes(c) ? 'eu' : R_OC.includes(c) ? 'oc' : R_AF.includes(c) ? 'af' : 'as';
export const regionU = k => REGIONS.find(r => r.key === k).u;
// the largest urban agglomerations, millions, 2018 and projected 2030 (WUP 2018, "The World's Cities in 2018")
export const MEGA = [
  { name: "Tokyo", lon: 139.7, lat: 35.7, p18: 37.47, p30: 36.57 }, { name: "Delhi", lon: 77.2, lat: 28.6, p18: 28.51, p30: 38.94 },
  { name: "Shanghai", lon: 121.5, lat: 31.2, p18: 25.58, p30: 32.87 }, { name: "São Paulo", lon: -46.6, lat: -23.5, p18: 21.65, p30: 23.82 },
  { name: "Mexico City", lon: -99.1, lat: 19.4, p18: 21.58, p30: 24.11 }, { name: "Kaherah", lon: 31.2, lat: 30.0, p18: 20.08, p30: 25.52 },
  { name: "Mumbai", lon: 72.9, lat: 19.1, p18: 19.98, p30: 24.57 }, { name: "Beijing", lon: 116.4, lat: 39.9, p18: 19.62, p30: 24.28 },
  { name: "Dhaka", lon: 90.4, lat: 23.8, p18: 19.58, p30: 28.08 }, { name: "New York", lon: -74.0, lat: 40.7, p18: 18.82, p30: 19.96 },
];
export const MEGACITIES = { 2018: 33, 2030: 43, min: 10 };   // cities of 10 million or more (WUP 2018)
export const UNDER500K = "hampir separuh";                     // of urban dwellers live in settlements under 500,000 (WUP 2018)
export const urbanYear = c => 2018 + 12 * smooth(0.45, 0.8, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
export const megaAt = (m, y) => m.p18 + (m.p30 - m.p18) * (y - 2018) / 12;
export const urbanRise = c => smooth(0.04, 0.4, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
// the projected growth in urban dwellers, 2018–2050, millions (WUP 2018 press release)
export const GROWTH = { india: 416, china: 255, nigeria: 189, share: 35 };

// ---------- 6.1 the first urban hearths: dates are approximate (BCE as negative years) ----------
// Uruk: Britannica (a city by about 3500 BCE); Memphis: Egypt's first capital, about 3100 BCE; Mohenjo-daro: the
// Harappan urban phase, about 2600 BCE; Caral (Norte Chico, Peru): radiocarbon dates near 2600 BCE (Shady, 2001);
// Erlitou (Huang He): about 1900 BCE; San Lorenzo (Olmec, Mesoamerica): about 1200 BCE
export const HEARTHS = [
  { key: 'meso', name: "Mesopotamia", city: "Uruk", y: -3500, lon: 45.6, lat: 31.3, river: "Tigris dan Efrat" },
  { key: 'nile', name: "Lembah Sungai Nil", city: "Memphis", y: -3100, lon: 31.25, lat: 29.85, river: "Nil" },
  { key: 'indus', name: "Lembah Sungai Indus", city: 'Mohenjo-daro', y: -2600, lon: 68.1, lat: 27.3, river: "Indus" },
  { key: 'peru', name: "Peru (Norte Chico)", city: "Caral", y: -2600, lon: -77.5, lat: -10.9, river: "Supe" },
  { key: 'huang', name: "Huang He (Sungai Kuning)", city: "Erlitou", y: -1900, lon: 112.7, lat: 34.7, river: "Huang He" },
  { key: 'olmec', name: "Mesoamerica", city: "San Lorenzo (Olmec)", y: -1200, lon: -94.7, lat: 17.8, river: "Coatzacoalcos" },
];
// the rivers drawn in blue, [lon, lat] (traced from the map, roughly)
export const RIVERS = [
  { name: "Tigris", pts: [[42.7, 37.1], [43.1, 36.3], [44.4, 33.3], [46.4, 32.5], [47.4, 31.0]] },
  { name: "Efrat", pts: [[38.5, 37.0], [40.1, 35.3], [42.5, 34.4], [44.3, 32.5], [46.3, 31.0], [47.5, 30.5]] },
  { name: "Nil", pts: [[32.5, 15.6], [33.6, 19.0], [31.3, 21.8], [32.9, 24.1], [32.8, 26.0], [31.2, 29.9], [31.0, 31.4]] },
  { name: "Indus", pts: [[74.0, 35.5], [72.3, 33.9], [71.1, 31.0], [69.3, 28.5], [68.3, 25.5], [67.5, 24.0]] },
  { name: "Huang He", pts: [[103.8, 36.1], [106.8, 39.5], [110.5, 40.6], [110.6, 35.6], [113.6, 34.9], [117.0, 36.6], [118.9, 37.7]] },
];
export const HEARTH = { from: -4000, to: -1000 };
export const hearthYear = c => HEARTH.from + (HEARTH.to - HEARTH.from) * arc(runU(c));
export const bce = y => `${Math.round(-y)} BCE`;

// ---------- 6.3 world cities: GaWC 2020 (Globalization and World Cities Research Network, Loughborough), 707 cities ranked
// by the offices of advanced producer services (finance, law, accounting, advertising, consulting) ----------
export const GAWC = { year: 2020, cities: 707 };
export const WORLD_CITIES = [
  { name: "London", tier: 'Alpha++', lon: -0.1, lat: 51.5 }, { name: "New York", tier: 'Alpha++', lon: -74.0, lat: 40.7 },
  { name: 'Hong Kong', tier: 'Alpha+', lon: 114.2, lat: 22.3 }, { name: "Singapura", tier: 'Alpha+', lon: 103.8, lat: 1.35 },
  { name: "Shanghai", tier: 'Alpha+', lon: 121.5, lat: 31.2 }, { name: "Beijing", tier: 'Alpha+', lon: 116.4, lat: 39.9 },
  { name: "Dubai", tier: 'Alpha+', lon: 55.3, lat: 25.2 }, { name: "Paris", tier: 'Alpha+', lon: 2.35, lat: 48.86 },
  { name: "Tokyo", tier: 'Alpha+', lon: 139.7, lat: 35.7 },
  { name: "Sydney", tier: 'Alpha', lon: 151.2, lat: -33.9 }, { name: "Los Angeles", tier: 'Alpha', lon: -118.2, lat: 34.1 },
  { name: "Toronto", tier: 'Alpha', lon: -79.4, lat: 43.7 }, { name: "Mumbai", tier: 'Alpha', lon: 72.9, lat: 19.1 },
  { name: "Amsterdam", tier: 'Alpha', lon: 4.9, lat: 52.4 }, { name: "Milan", tier: 'Alpha', lon: 9.2, lat: 45.5 },
  { name: "Frankfurt", tier: 'Alpha', lon: 8.7, lat: 50.1 }, { name: "Mexico City", tier: 'Alpha', lon: -99.1, lat: 19.4 },
  { name: "São Paulo", tier: 'Alpha', lon: -46.6, lat: -23.5 }, { name: "Chicago", tier: 'Alpha', lon: -87.6, lat: 41.9 },
  { name: "Kuala Lumpur", tier: 'Alpha', lon: 101.7, lat: 3.1 }, { name: "Madrid", tier: 'Alpha', lon: -3.7, lat: 40.4 },
  { name: "Moscow", tier: 'Alpha', lon: 37.6, lat: 55.8 }, { name: "Jakarta", tier: 'Alpha', lon: 106.8, lat: -6.2 },
  { name: "Brussels", tier: 'Alpha', lon: 4.35, lat: 50.85 },
];
export const TIERS = ['Alpha++', 'Alpha+', 'Alpha'];
export const TIER_H = { 'Alpha++': 3.0, 'Alpha+': 1.9, 'Alpha': 1.0 };
export const tierOf = t => WORLD_CITIES.filter(c => c.tier === t).map(c => c.name);
// the flows drawn between the top cities (blue): each pair a lane of money, people and information
export const FLOWS = [["London", "New York"], ["London", "Tokyo"], ["New York", "Los Angeles"], ['Hong Kong', "Tokyo"], ["London", 'Hong Kong'], ["London", "Dubai"],
  ["London", "Singapura"], ["New York", "São Paulo"], ['Hong Kong', "Shanghai"], ["Paris", "New York"], ["Dubai", "Mumbai"], ["Singapura", "Sydney"]];
export const PULSES = 2;   // packets on each lane at once; each crosses PULSE_N times a run
export const PULSE_N = 3;

// ---------- 6.4 size and distribution ----------
// the ten largest US metropolitan statistical areas, 2020 Census (millions)
export const MSA = [
  ["New York", 20.14], ["Los Angeles", 13.20], ["Chicago", 9.62], ["Dallas–Fort Worth", 7.64], ["Houston", 7.12],
  ["Washington", 6.39], ["Philadelphia", 6.25], ["Miami", 6.14], ["Atlanta", 6.09], ["Boston", 4.94],
];
// the rank-size rule: the nth city has 1/n of the largest's population
export const rankSize = n => MSA[0][1] / n;
// a primate city: the largest built-up areas of England and Wales, 2011 Census (ONS), millions
export const PRIMATE = [["Greater London", 9.79], ["Greater Manchester", 2.55], ["West Midlands", 2.44]];
export const primacy = PRIMATE[0][1] / PRIMATE[1][1];
// the gravity model: interaction ∝ P1·P2 / d² (hypothetical towns on the page)
export const gravity = (p1, p2, d) => p1 * p2 / (d * d);
export const GRAV = { a: { name: 'A', p: 400000 }, b: { name: 'B', p: 100000 }, c: { name: 'C', p: 200000 }, dAB: 50, dAC: 100 };
// Christaller: a k = 3 lattice (hypothetical), market areas of a city, its towns and their villages
export const CHRIST = { hexR: 3.3, townR: 1.9, ranges: 3 };   // ranges: rings sent out each run
export const rangeU = c => frac(CHRIST.ranges * c / RUN);
export const rankYear = c => arc(runU(c), 0.04, 0.6);       // 0..1, bars rising rank by rank

// ---------- 6.5 the internal structure of cities: seven models, each held in turn ----------
// zones: ring [r0, r1], sector [r0, r1, a0, a1] (degrees, 0 = east, counterclockwise as seen from above), disc [cx, cz, r]
// (cz positive is south, toward the reader). pal: red the core of commerce, blue the wealthiest housing, dark industry,
// disamenity and squatter land, paper and base the rest. h: the zone's height (taller nearer the centre of activity).
export const MODELS = [
  { key: 'burgess', name: "Model zon sepusat", who: "Ernest Burgess, 1925 (Chicago)", zones: [
    { name: "Daerah pusat perniagaan", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "Zon peralihan: kilang, rumah tumpangan, pendatang baharu", short: "zon peralihan", pal: 'dark', h: 0.55, ring: [1, 2] },
    { name: "Zon rumah kelas pekerja", short: "rumah kelas pekerja", pal: 'paper', h: 0.42, ring: [2, 3] },
    { name: "Zon kediaman yang lebih baik (kelas pertengahan)", short: "kediaman lebih baik", pal: 'base', h: 0.32, ring: [3, 4] },
    { name: "Zon penglaju: pinggir bandar dan pekan satelit", short: "zon penglaju", pal: 'blue', h: 0.22, ring: [4, 5] },
  ] },
  { key: 'hoyt', name: "Model sektor", who: "Homer Hoyt, 1939", zones: [
    { name: "Daerah pusat perniagaan", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "Pemborongan dan perkilangan ringan (di sepanjang landasan kereta api)", short: "perkilangan ringan", pal: 'dark', h: 0.55, sector: [1, 5, -20, 25] },
    { name: "Kediaman kelas rendah", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 25, 80] },
    { name: "Kediaman kelas pertengahan", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 80, 115] },
    { name: "Kediaman kelas tinggi (di sepanjang tanah dan jalan terbaik)", short: 'high-class', pal: 'blue', h: 0.3, sector: [1, 5, 115, 160] },
    { name: "Kediaman kelas pertengahan", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 160, 205] },
    { name: "Kediaman kelas rendah", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 205, 260] },
    { name: "Kediaman kelas pertengahan", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 260, 300] },
    { name: "Kediaman kelas rendah", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 300, 340] },
  ] },
  { key: 'nuclei', name: "Model nukleus berbilang", who: "Chauncy Harris dan Edward Ullman, 1945", zones: [
    { name: "Kediaman kelas pertengahan", short: 'middle-class', pal: 'base', h: 0.24, ring: [0, 5] },
    { name: "Kediaman kelas rendah", short: 'low-class', pal: 'paper', h: 0.34, disc: [0.9, -0.3, 1.9] },
    { name: "Pemborongan dan perkilangan ringan", short: "perkilangan ringan", pal: 'dark', h: 0.5, disc: [1.6, -1.6, 0.85] },
    { name: "Daerah pusat perniagaan", short: 'CBD', pal: 'red', h: 1.0, disc: [0, 0, 0.8] },
    { name: "Kediaman kelas tinggi", short: 'high-class', pal: 'blue', h: 0.32, disc: [-2.3, 1.6, 1.3] },
    { name: "Perkilangan berat", short: "perkilangan berat", pal: 'dark', h: 0.6, disc: [3.0, 1.9, 0.95] },
    { name: "Daerah perniagaan pinggir", short: "perniagaan pinggir", pal: 'red', h: 0.7, disc: [-2.6, -1.7, 0.6] },
    { name: "Pinggir bandar kediaman", short: "pinggir bandar kediaman", pal: 'blue', h: 0.3, disc: [-0.6, 3.7, 0.75] },
    { name: "Pinggir bandar perindustrian", short: "pinggir bandar perindustrian", pal: 'dark', h: 0.5, disc: [3.4, -2.8, 0.7] },
  ] },
  { key: 'galactic', name: "Model bandar galaksi (periferi)", who: "Chauncy Harris, 1997 (selepas Peirce Lewis, 1983)", zones: [
    { name: "Kawasan kediaman pinggir bandar", short: "kediaman pinggir bandar", pal: 'base', h: 0.2, ring: [0, 5] },
    { name: "Bandar pusat", short: "bandar pusat", pal: 'paper', h: 0.42, ring: [0, 1.7] },
    { name: "Daerah pusat perniagaan teras lama", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.6] },
    { name: "Lebuh raya lingkar (jalan lingkar)", short: 'beltway', pal: 'ink', h: 0.3, ring: [3.0, 3.2] },
    { name: "Bandar pinggir: pejabat dan pusat beli-belah di persimpangan lebuh raya lingkar", short: "bandar pinggir", pal: 'red', h: 0.8, disc: [3.1, 0, 0.55] },
    { name: "Bandar pinggir: pejabat dan pusat beli-belah di persimpangan lebuh raya lingkar", short: "bandar pinggir", pal: 'red', h: 0.8, disc: [-1.55, -2.68, 0.55] },
    { name: "Bandar pinggir: pejabat dan pusat beli-belah di persimpangan lebuh raya lingkar", short: "bandar pinggir", pal: 'red', h: 0.8, disc: [-1.55, 2.68, 0.55] },
    { name: "Kompleks lapangan terbang", short: 'airport', pal: 'dark', h: 0.36, disc: [2.2, -2.2, 0.6] },
    { name: "Taman pejabat dan perindustrian", short: "taman pejabat", pal: 'dark', h: 0.4, disc: [2.2, 2.2, 0.5] },
    { name: "Pinggir bandar berpendapatan tinggi", short: "pinggir bandar berpendapatan tinggi", pal: 'blue', h: 0.3, disc: [-3.6, 0, 0.8] },
  ] },
  { key: 'latin', name: "Model bandar Amerika Latin", who: "Ernst Griffin dan Larry Ford, 1980 (disemak oleh Ford, 1996)", zones: [
    { name: "Zon kematangan: rumah lama yang dibina dengan baik", short: "zon kematangan", pal: 'base', h: 0.42, ring: [0.8, 2] },
    { name: "Zon akresi in situ: rumah sedang dibina", short: "akresi in situ", pal: 'paper', h: 0.32, ring: [2, 3.3] },
    { name: "Zon petempatan setinggan pinggir", short: "petempatan setinggan", pal: 'dark', h: 0.16, ring: [3.3, 5] },
    { name: "Sektor kediaman elit", short: "kediaman elit", pal: 'blue', h: 0.48, sector: [0.8, 5, -28, 28] },
    { name: "Tulang belakang komersial (spine)", short: 'spine', pal: 'red', h: 0.7, sector: [0.8, 5, -7, 7] },
    { name: "Sektor tidak selesa: tanah termiskin, di sepanjang gaung atau landasan kereta api", short: "sektor tidak selesa", pal: 'dark', h: 0.12, sector: [0.8, 5, 155, 178] },
    { name: "CBD dan pasar", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.8] },
    { name: "Periférico (jalan lingkar)", short: 'periférico', pal: 'ink', h: 0.36, ring: [3.25, 3.4] },
    { name: "Taman perindustrian", short: "taman perindustrian", pal: 'dark', h: 0.44, disc: [2.4, -1.7, 0.5] },
  ] },
  { key: 'african', name: "Model bandar Afrika", who: "Harm de Blij, 1977", zones: [
    { name: "Kejiranan etnik campuran", short: "etnik campuran", pal: 'base', h: 0.3, ring: [1.3, 3.6] },
    { name: "Petempatan tidak formal di pinggir", short: "petempatan tidak formal", pal: 'dark', h: 0.14, ring: [3.6, 5] },
    { name: "Kejiranan etnik", short: "kejiranan etnik", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 30, 80] },
    { name: "Kejiranan etnik", short: "kejiranan etnik", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 120, 170] },
    { name: "Kejiranan etnik", short: "kejiranan etnik", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 220, 260] },
    { name: "Zon perlombongan dan perkilangan", short: "perlombongan dan perkilangan", pal: 'dark', h: 0.55, sector: [1.3, 5, -40, 0] },
    { name: "CBD kolonial: bangunan tinggi, bank, kerajaan", short: "CBD kolonial", pal: 'red', h: 1.0, disc: [0.42, -0.35, 0.55] },
    { name: "CBD tradisional: bangunan rendah, perdagangan lama", short: "CBD tradisional", pal: 'red', h: 0.55, disc: [-0.5, -0.3, 0.5] },
    { name: "Zon pasar: perdagangan terbuka dan tidak formal", short: "zon pasar", pal: 'red', h: 0.35, disc: [0, 0.55, 0.5] },
    { name: "Perbandaran satelit", short: "perbandaran satelit", pal: 'dark', h: 0.26, disc: [-3.0, 3.3, 0.6] },
  ] },
  { key: 'seasian', name: "Model bandar Asia Tenggara", who: "Terence McGee, 1967", zones: [
    { name: "Pertanian sayur-sayuran di pinggir", short: "pertanian sayur-sayuran", pal: 'paper', h: 0.12, ring: [3.8, 5] },
    { name: "Zon guna tanah campuran", short: "guna tanah campuran", pal: 'base', h: 0.3, ring: [1.8, 3.8] },
    { name: "Zon pelabuhan", short: "zon pelabuhan", pal: 'red', h: 1.0, ring: [0, 0.7] },
    { name: "Zon komersial Barat", short: "komersial Barat", pal: 'red', h: 0.7, sector: [0.7, 1.8, 0, 120] },
    { name: "Zon komersial asing (pedagang Cina)", short: "komersial asing", pal: 'paper', h: 0.6, sector: [0.7, 1.8, 120, 240] },
    { name: "Zon kerajaan", short: 'government', pal: 'base', h: 0.55, sector: [0.7, 1.8, 240, 360] },
    { name: "Kediaman kelas tinggi", short: 'high-class', pal: 'blue', h: 0.36, sector: [1.8, 3.8, 40, 85] },
    { name: "Pinggir bandar baharu", short: "pinggir bandar baharu", pal: 'blue', h: 0.24, disc: [-3.2, -2.6, 0.7] },
    { name: "Kawasan setinggan", short: "kawasan setinggan", pal: 'dark', h: 0.14, disc: [-2.9, 1.6, 0.6] },
    { name: "Kawasan setinggan", short: "kawasan setinggan", pal: 'dark', h: 0.14, disc: [2.6, 2.4, 0.55] },
    { name: "Estet perindustrian", short: "estet perindustrian", pal: 'dark', h: 0.42, disc: [3.6, -2.2, 0.6] },
  ] },
];
export const SLOT = 8;                                   // seconds each model is held
export const MODEL_RUN = SLOT * MODELS.length;
export const modelAt = c => { const t = frac(c / MODEL_RUN) * MODELS.length, k = Math.floor(t); return { k, u: t - k }; };
export const modelOf = key => MODELS.find(m => m.key === key);

// ---------- 6.6 density and land use: bid rent along a transect from the CBD (hypothetical) ----------
// rent each user will pay per square meter (hypothetical), falling with distance d (km) from the center
export const BID = [
  { key: 'com', name: "komersial (pejabat, kedai)", a: 100, b: 40 },
  { key: 'res', name: "kediaman", a: 40, b: 6 },
  { key: 'ag', name: "pertanian", a: 10, b: 0.5 },
];
export const bid = (k, d) => { const r = BID.find(x => x.key === k); return Math.max(r.a - r.b * d, 0); };
export const cross = (k1, k2) => { const a = BID.find(x => x.key === k1), b = BID.find(x => x.key === k2); return (a.a - b.a) / (a.b - b.b); };
export const D_CR = cross('com', 'res'), D_RA = cross('res', 'ag');
export const TRANSECT = 9;                               // km drawn
export const useAt = d => d < D_CR ? 'com' : d < D_RA ? 'res' : 'ag';
export const topBid = d => Math.max(...BID.map(r => bid(r.key, d)));
// residential density along the transect: high near the center, medium, then low (housing units per hectare,
// typical ranges: high 50+, medium 15–50, low under 15)
export const DENS = [
  { key: 'high', name: "ketumpatan tinggi: menara pangsapuri", level: "kepadatan tinggi", type: 'apartment towers', from: D_CR, to: 2.8, du: 120 },
  { key: 'med', name: "ketumpatan sederhana: rumah teres dan dupleks", level: "kepadatan sederhana", type: 'row houses and duplexes', from: 2.8, to: 4.1, du: 30 },
  { key: 'low', name: "ketumpatan rendah: rumah banglo di atas lot", level: "kepadatan rendah", type: 'detached houses on lots', from: 4.1, to: D_RA, du: 8 },
];
export const probeD = c => sweep(c, 0.2, TRANSECT - 0.2, RUN);

// ---------- 6.7 infrastructure (a hypothetical city) ----------
export const INFRA = { stations: 5, trains: 2, flows: 14 };
export const trainU = (c, j) => sweep(c + j * RUN / 2, 0, 1, RUN / 2);

// ---------- 6.8 sustainability: the same 48 households, sprawled and compact (hypothetical) ----------
export const HH = 48;
export const LOT = { sprawl: 0.25, compact: 0.03 };       // hectares of land per household, roads included
export const land = k => HH * LOT[k];
export const builtU = c => arc(runU(c), 0.04, 0.6);

// ---------- 6.9 urban data: city populations at each census (US Census Bureau, decennial counts) ----------
export const DETROIT = [[1950, 1849568], [1960, 1670144], [1970, 1511482], [1980, 1203339], [1990, 1027974], [2000, 951270], [2010, 713777], [2020, 639111]];
export const HOUSTON = [[1950, 596163], [1960, 938219], [1970, 1232802], [1980, 1595138], [1990, 1630553], [2000, 1953631], [2010, 2099451], [2020, 2304580]];
export const dataYear = c => 1950 + 70 * arc(runU(c));
export const change = (S, a, b) => (val(S, b) - val(S, a)) / val(S, a) * 100;

// ---------- 6.10 challenges of urban change: one neighborhood over ninety years (hypothetical) ----------
// grades as the Home Owners' Loan Corporation drew them in the 1930s: A "best", B "still desirable", C "declining",
// D "hazardous" (outlined in red: redlined). The phases of the run, with the neighborhood's rent index (1930 = 100).
export const GRADES = ['A', 'B', 'C', 'D'];
export const PHASES = [
  { key: 'redline', a: 0.0, name: "1930-an: digredkan D, dikenakan redlining", y: 1937 },
  { key: 'filter', a: 0.25, name: "1950-an–1970-an: penarikan pelaburan dan penapisan", y: 1965 },
  { key: 'gentrify', a: 0.55, name: "2000-an: gentrifikasi", y: 2010 },
  { key: 'now', a: 0.85, name: "hari ini: sewa naik, penduduk lebih tua tersingkir", y: 2024 },
];
export const RENT = [[1937, 100], [1965, 80], [1990, 75], [2010, 160], [2024, 230]];
export const phaseAt = c => { const u = runU(c); let p = PHASES[0]; for (const q of PHASES) if (u >= q.a) p = q; return p; };
export const changeYear = c => 1937 + (2024 - 1937) * smooth(0.04, 0.88, runU(c));
export const HOOD = { cols: 8, rows: 6 };                 // lots; the D zone is the right-hand three columns

// ---------- 6.11 challenges of sustainability: a brownfield cleaned and rebuilt (hypothetical) ----------
export const BROWN = [
  { key: 'factory', a: 0.0, name: "kilang yang ditutup: tanah di bawahnya tercemar" },
  { key: 'clean', a: 0.3, name: "pemulihan: tanah tercemar digali keluar dan tapak ditutup" },
  { key: 'build', a: 0.55, name: "pembangunan semula: perumahan, kedai dan taman" },
];
export const brownAt = c => { const u = runU(c); let p = BROWN[0]; for (const q of BROWN) if (u >= q.a) p = q; return p; };
// the US Environmental Protection Agency's estimate of US brownfields
export const EPA = { brownfields: 450000 };
