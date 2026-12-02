// Earth's history: every number the pages quote and the figure draws. Pure functions of one clock (seconds).
// Real data carry their source; schematic curves and made-up examples say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 4.1 radiometric dating ----------
// [parent, daughter, half-life, unit] (NNDC / standard geochronology values)
export const ISOTOPES = [
  ['uranium-238', 'lead-206', 4.468, "mil millones de años"],
  ['uranium-235', 'lead-207', 0.704, "mil millones de años"],
  ['potassium-40', 'argon-40', 1.25, "mil millones de años"],
  ['carbon-14', 'nitrogen-14', 5730, 'years'],
];
export const left = n => 0.5 ** n;                                              // fraction of parent after n half-lives
export const ageFrom = (dp, T) => T * Math.log2(1 + dp);                         // daughter/parent ratio → age
// worked examples (hypothetical samples, no daughter at the start)
export const EX1 = { dp: 3 };                                                    // 3 daughter per parent → 2 half-lives
export const EX2 = { dp: 1 / 7, T: ISOTOPES[0][2] };                             // 1 lead-206 per 7 uranium-238
export const EX2_AGE = ageFrom(EX2.dp, EX2.T);                                   // 0.861 billion years
export const DECAY = { run: 16, n: 100, halves: 4, cols: 10 };                   // the figure: 100 atoms, 4 half-lives a loop
// each atom's decay moment, in half-lives (seeded, so the figure is the same each time): exponential with half-life 1
let seed = 3; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const T_DECAY = [...Array(DECAY.n)].map(() => -Math.log2(1 - rand() * 0.9999));
export const halvesAt = c => DECAY.halves * Math.min(1, frac(c / DECAY.run) / 0.85);
export const parentsAt = n => T_DECAY.filter(t => t > n).length;

// ---------- 4.2 the age of Earth ----------
// billions of years; the oldest dated things in each place
export const AGES = [
  { key: 'cai', what: "los sólidos más antiguos de los meteoritos (inclusiones ricas en calcio y aluminio)", where: 'meteorites', age: 4.567 },
  { key: 'earth', what: "la Tierra, según los isótopos de plomo de meteoritos y rocas terrestres", where: "Tierra", age: 4.54 },
  { key: 'moon', what: "las rocas lunares más antiguas (muestras del Apolo)", where: "la Luna", age: 4.46 },
  { key: 'zircon', what: "el mineral más antiguo de la Tierra: un cristal de circón, Jack Hills, Australia", where: "Tierra", age: 4.404 },
  { key: 'mars', what: "meteorito marciano ALH84001", where: "Marte", age: 4.09 },
  { key: 'acasta', what: "la roca más antigua de la Tierra: el gneis de Acasta, Canadá", where: "Tierra", age: 4.03 },
  { key: 'ocean', what: "el fondo oceánico más antiguo, Pacífico occidental", where: "Tierra", age: 0.18 },
];
export const EARTH_AGE = 4.54, EARTH_ERR = 0.05;                                 // Dalrymple (2001): 4.54 ± 0.05 billion years
export const AGE = { run: 14 };

// ---------- 4.3 ages of the ocean floor ----------
export const FLOOR = { run: 12, halfRate: 2, kmPerUnit: 250, halfW: 7, stripe: 1 };   // cm/yr each side (hypothetical), km per world unit
export const ageAt = km => km * 1e5 / FLOOR.halfRate / 1e6;                      // million years
export const EDGE_KM = FLOOR.halfW * FLOOR.kmPerUnit;                            // 1,750 km
export const EDGE_AGE = ageAt(EDGE_KM);                                          // 87.5 million years
export const OLDEST_FLOOR = 180;                                                 // million years (Müller et al. 2008)
export const probeKm = c => EDGE_KM * frac(c / FLOOR.run);
export const SITES = [[300, 15], [800, 40], [1400, 70]];                         // km from the ridge, measured age Myr (hypothetical drill cores)

// ---------- 4.4 the geologic time scale, as a 24-hour clock ----------
// eons, billions of years ago (International Commission on Stratigraphy chart, 2023; rounded)
export const EONS = [
  { key: 'hadean', name: "Hádico", from: 4.54, to: 4.0 },
  { key: 'archean', name: "Arcaico", from: 4.0, to: 2.5 },
  { key: 'proterozoic', name: "Proterozoico", from: 2.5, to: 0.539 },
  { key: 'phanerozoic', name: "Fanerozoico", from: 0.539, to: 0 },
];
// events, billions of years ago
export const EVENTS = [
  ["La Tierra se forma", 4.54], ["el circón más antiguo", 4.404], ["las primeras señales de vida", 3.7], ["el oxígeno se acumula en el aire", 2.4],
  ["los primeros animales", 0.57], ['Cambrian explosion', 0.539], ['plants on land', 0.47], ['end-Permian extinction', 0.252],
  ['dinosaurs die out', 0.066], ["nuestra especie, Homo sapiens", 0.0003],
];
export const clockH = ga => 24 * (EARTH_AGE - ga) / EARTH_AGE;                   // hours after midnight
export const hm = h => { const t = Math.round(h * 3600); return `${Math.floor(t / 3600)}:${String(Math.floor(t % 3600 / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
export const MYR_PER_HOUR = EARTH_AGE * 1000 / 24;                               // 189 million years
export const HUMAN_S = 3600 * 24 * EVENTS.at(-1)[1] / EARTH_AGE;                 // our species: the last 5.7 seconds
export const CLOCK = { run: 24 };
export const clockNow = c => 24 * Math.min(1, frac(c / CLOCK.run) / 0.9);

// ---------- 4.5 life and Earth change together ----------
// oxygen in the air as a share of today's level, billions of years ago: schematic (published reconstructions differ
// widely, especially between 2 and 0.6 billion years ago)
export const O2 = [[4.0, 0], [2.45, 0.00001], [2.3, 0.02], [2.0, 0.03], [0.8, 0.03], [0.55, 0.5], [0.4, 1], [0, 1]];
export const o2At = ga => { for (let i = 1; i < O2.length; i++) { const [a, x] = O2[i - 1], [b, y] = O2[i]; if (ga >= b) return x + (y - x) * (a - ga) / (a - b); } return 1; };
export const O2_NOW = 20.95;                                                    // % of dry air
export const STROMATOLITE = 3.5, GOE = [2.4, 2.1], BIF_END = 1.8;               // billions of years ago
export const OXY = { run: 16 };
export const oxyGa = c => 4 - 4 * Math.min(1, frac(c / OXY.run) / 0.9);
