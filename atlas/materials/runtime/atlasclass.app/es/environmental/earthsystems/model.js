// Earth systems model: every number the pages quote and the figure draws. Pure functions; each scene of the figure
// reads one clock (seconds) through the loop helpers below. Real data carry their source and year; numbers made up
// for an example are marked hypothetical.
const TAU = 2 * Math.PI;

// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
const lerp = (a, b, u) => a + (b - a) * u;

// ---------- 4.1 plate tectonics: a ridge, a subduction zone, sea floor carried between them ----------
// USGS, This Dynamic Earth (1996, online edition): the Atlantic widens about 2.5 cm a year at the Mid-Atlantic Ridge.
export const SPREAD = { rate: 2.5 };                 // cm per year, the plate moving away from its ridge
// the figure: 1 world unit of sea floor is 200 km; the ridge-to-trench width is 6.5 units
export const PLATE = { run: 12, stripe: 2.0, kmPerUnit: 200, ridge: -4, trench: 2.5, left: -7.2, dip: 30, slab: 4.2, thick: 0.6 };
export const RIDGE_KM = (PLATE.trench - PLATE.ridge) * PLATE.kmPerUnit;            // 1,300 km
export const ageMyr = km => km * 1e5 / SPREAD.rate / 1e6;                          // km → cm, ÷ cm/yr → yr → Myr
export const TRENCH_AGE = ageMyr(RIDGE_KM);                                        // 52 million years
export const AGE_EX = { km: 1000 };                                                // the worked example: 40 million years
// the sea floor deepens as it ages and cools: top of the plate at distance d (world units) from the ridge
export const floorY = d => -0.7 - 0.35 * Math.sqrt(Math.max(d, 0));
// how far the stripes have moved, world units: one stripe pattern (PLATE.stripe) per run, so the loop closes
export const drift = c => PLATE.stripe * frac(c / PLATE.run);
// widths of the magnetic stripes in one repeat of the pattern, normal and reversed in turn
export const STRIPES = [0.55, 0.3, 0.75, 0.4];
// earthquake foci along the sinking slab flash in turn
export const quake = (i, c) => Math.max(0, Math.sin(TAU * (2 * c / PLATE.run - i * 0.23))) ** 6;

// ---------- 4.2 soil formation and erosion: a soil profile, grass on one half, bare ground on the other ----------
// a typical forest-soil profile, depths in cm (hypothetical but representative)
export const HORIZONS = [
  { key: 'hO', name: "Horizonte O", top: 0, bot: 5, what: "hojarasca y humus" },
  { key: 'hA', name: "Horizonte A", top: 5, bot: 25, what: "suelo superficial: minerales mezclados con humus" },
  { key: 'hE', name: "Horizonte E", top: 25, bot: 40, what: "zona lixiviada: minerales arrastrados" },
  { key: 'hB', name: "Horizonte B", top: 40, bot: 80, what: "subsuelo: arcilla, hierro y aluminio arrastrados hacia adentro" },
  { key: 'hC', name: "Horizonte C", top: 80, bot: 120, what: "material parental meteorizado" },
  { key: 'hR', name: "Horizonte R", top: 120, bot: 150, what: 'bedrock' },
];
export const SOIL = { run: 6 };
// FAO, International Year of Soils (2015): it can take up to 1,000 years to form 1 cm of topsoil
export const FORM = { years: 1000, cm: 1 };
// hypothetical field: erosion rates in tonnes per hectare per year, and a topsoil bulk density
export const EROSION = { bare: 10, grass: 0.5, density: 1.3 };                    // t/ha/yr, g/cm³
export const T_PER_CM = 1e8 * 1 * EROSION.density / 1e6;                           // 1 ha × 1 cm × 1.3 g/cm³ = 130 t
export const YEARS_PER_CM = { bare: T_PER_CM / EROSION.bare, grass: T_PER_CM / EROSION.grass };   // 13, 260

// ---------- 4.3 soil texture: the USDA texture triangle and a settling jar ----------
// USDA particle sizes, mm
export const SIZES = [['sand', '0.05–2.0'], ['silt', '0.002–0.05'], ['clay', '< 0.002']];
// the USDA texture classes by their published rules (NRCS soil texture calculator); percents sum to 100
export function texture(sand, silt, clay) {
  if (silt + 1.5 * clay < 15) return 'sand';
  if (silt + 2 * clay < 30) return "arena francosa";
  if (clay >= 40 && silt >= 40) return "arcilla limosa";
  if (clay >= 40 && sand <= 45) return 'clay';
  if (clay >= 35 && sand > 45) return "arcilla arenosa";
  if (clay >= 27 && sand <= 20) return "franco arcillo limoso";
  if (clay >= 27 && sand <= 45) return "franco arcilloso";
  if (clay >= 20 && silt < 28 && sand > 45) return "franco arcillo arenoso";
  if (silt >= 80 && clay < 12) return 'silt';
  if (silt >= 50) return "franco limoso";
  if (clay >= 7 && sand <= 52) return 'loam';
  return "franco arenoso";
}
// the class boundaries as segments between [sand, clay] points
export const TEX_LINES = [
  [[85, 0], [90, 10]], [[70, 0], [85, 15]], [[52, 20], [80, 20]], [[52, 7], [52, 20]], [[43, 7], [52, 7]],
  [[50, 0], [23, 27]], [[52, 20], [45, 27]], [[45, 27], [0, 27]], [[20, 0], [8, 12]], [[8, 12], [0, 12]],
  [[65, 35], [45, 35]], [[45, 27], [45, 55]], [[20, 27], [20, 40]], [[45, 40], [0, 40]], [[20, 40], [0, 60]],
];
// where each class's name sits, [sand, clay]
export const TEX_NAMES = [['sand', 89, 3], ["arena francosa", 80, 7], ["franco arenoso", 63, 10], ['loam', 41, 18], ["franco limoso", 23, 12],
  ['silt', 7, 5], ["franco arcillo arenoso", 60, 27], ["franco arcilloso", 33, 33], ["franco arcillo limoso", 10, 33], ["arcilla arenosa", 52, 42],
  ["arcilla limosa", 7, 47], ['clay', 22, 60]];
// the sample's tour: [sand, silt, clay], holding at each for a while
export const TOUR = [[40, 40, 20], [65, 25, 10], [90, 6, 4], [60, 10, 30], [20, 25, 55], [15, 70, 15]];
export const TEX = { run: 24, hold: 0.4 };
export function sample(c) {
  const n = TOUR.length, x = frac(c / TEX.run) * n, i = Math.floor(x), u = smooth((x - i - TEX.hold) / (1 - TEX.hold));
  const a = TOUR[i], b = TOUR[(i + 1) % n];
  return a.map((v, k) => lerp(v, b[k], u));
}
export const pctRound = s => { const r = s.map(Math.round), e = 100 - r[0] - r[1] - r[2]; r[r.indexOf(Math.max(...r))] += e; return r; };

// ---------- 4.4 the atmosphere: temperature against altitude ----------
// U.S. Standard Atmosphere (1976): [altitude km, temperature °C]
export const PROFILE = [[0, 15], [11, -56.5], [20, -56.5], [32, -44.5], [47, -2.5], [51, -2.5], [71, -58.5], [85, -86.3], [91, -86.3], [110, -33], [120, 87]];
export const tempAt = z => { for (let i = 1; i < PROFILE.length; i++) { const [z0, t0] = PROFILE[i - 1], [z1, t1] = PROFILE[i]; if (z <= z1) return t0 + (t1 - t0) * (z - z0) / (z1 - z0); } return PROFILE.at(-1)[1]; };
export const LAYERS = [
  { key: 'tropo', name: "Troposfera", lo: 0, hi: 11, trend: "se enfría hacia arriba" },
  { key: 'strato', name: "Estratosfera", lo: 11, hi: 50, trend: "se calienta hacia arriba" },
  { key: 'meso', name: "Mesosfera", lo: 50, hi: 85, trend: "se enfría hacia arriba" },
  { key: 'thermo', name: "Termosfera", lo: 85, hi: 120, trend: "se calienta hacia arriba" },
];
export const OZONE = { lo: 15, hi: 35 };                                          // km (NASA)
export const layerAt = z => LAYERS.find(L => z < L.hi) ?? LAYERS.at(-1);
export const ATM = { run: 16, top: 120 };
export const altitude = c => sweep(c, 0, ATM.top, ATM.run);
// dry air by volume (NOAA): N2, O2, Ar, then CO2 at about 420 ppm (NOAA global annual mean 2023: 419.3 ppm)
export const AIR = [['nitrogen', 'N₂', 78.08], ['oxygen', 'O₂', 20.95], ['argon', "Ar", 0.93]];
export const CO2_PPM = 420;
export const LAPSE = (PROFILE[0][1] - PROFILE[1][1]) / PROFILE[1][0];               // 6.5 °C per km in the troposphere

// ---------- 4.5 global wind patterns: three cells in each hemisphere ----------
// [key, name, from latitude, to latitude, sense: +1 rises at the low-latitude edge]
export const CELLS = [['hadley', "Celda de Hadley", 0, 30, 1], ['ferrel', "Celda de Ferrel", 30, 60, -1], ['polar', "Celda polar", 60, 90, 1]];
export const WIND = { run: 10, perLoop: 4 };
// where a parcel is around its loop: t in 0…1 → [latitude°, height 0…1]; rising at the edge where sense says
export function cellPoint(cell, t, south = false) {
  const [, , a, b, sense] = cell, th = TAU * t, m = (a + b) / 2, h = (b - a) / 2;
  const lat = m - h * Math.cos(th), z = 0.5 + 0.5 * Math.sin(th) * sense;
  return [south ? -lat : lat, z];
}
export const hadleyPhase = t => { const [lat, z] = cellPoint(CELLS[0], t); return { lat, z, stage: t < 0.25 ? "asciende cerca del ecuador" : t < 0.5 ? "fluye hacia los polos en las alturas" : t < 0.75 ? "desciende cerca de los 30° N" : "regresa como los vientos alisios" }; };
export const SURFACE = [
  { key: 'trades', name: "Vientos alisios", from: 0, to: 30, dir: [-0.8, -0.55], blow: "del noreste" },
  { key: 'westerlies', name: "Vientos del oeste", from: 30, to: 60, dir: [0.8, 0.55], blow: "del suroeste" },
  { key: 'easterlies', name: "Vientos polares del este", from: 60, to: 90, dir: [-0.8, -0.55], blow: "del noreste" },
];

// ---------- 4.6 watersheds: a valley, its divides, rain finding its way to the outlet ----------
export const SHED = { run: 8, X: 3, halfW: 4.2, halfL: 3, A: 1.4, S: 0.9, drops: 18 };
export const height = (x, z) => SHED.A * (1 - Math.cos(Math.PI * x / SHED.X)) / 2 + SHED.S * (SHED.halfL - z) / (2 * SHED.halfL);
// hypothetical storm on a hypothetical watershed
export const STORM = { km2: 50, cm: 2.0, runoff: 0.3 };
export const STORM_M3 = STORM.km2 * 1e6 * STORM.cm / 100;                         // 1,000,000 m³ of rain
export const STORM_RUNOFF = STORM_M3 * STORM.runoff;                               // 300,000 m³ to the stream
// Chesapeake Bay Program: the bay's watershed covers about 64,000 square miles in six states and Washington, D.C.
export const CHESAPEAKE = { mi2: 64000 };

// ---------- 4.7 solar radiation and the seasons ----------
export const TILT = 23.44;                                                         // degrees (IAU)
export const SOLAR = 1361;                                                         // W/m² at the top of the atmosphere (Kopp and Lean, 2011)
export const SUN = { run: 16, R: 6, lat: 40, still: 5 };
const D2R = Math.PI / 180;
// the day of the year on show: the June solstice (day 172) at the still moment
export const dayOf = c => (172 + 365.25 * frac((c - SUN.still) / SUN.run)) % 365.25;
export const decl = day => Math.asin(Math.sin(TILT * D2R) * Math.cos(TAU * (day - 172) / 365.25)) / D2R;
export const noonElev = (lat, d) => 90 - Math.abs(lat - d);
export const intensity = e => Math.sin(e * D2R);                                   // a beam of 1 m² spread over 1/sin(e) m²
export const SEASON_EX = [["Solsticio de junio", TILT], ['equinoxes', 0], ["Solsticio de diciembre", -TILT]].map(([n, d]) => ({ n, d, e: noonElev(SUN.lat, d), i: intensity(noonElev(SUN.lat, d)) }));
const MONTHS = ["ene", "feb", "mar", "abr", "mayo", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const dateOf = day => { let d = Math.floor(day); for (let m = 0; m < 12; m++) { if (d < ML[m]) return `${d + 1} ${MONTHS[m]}`; d -= ML[m]; } return "31 dic"; };
// NASA: perihelion in early January, about 147.1 million km; aphelion in early July, about 152.1 million km
export const ORBIT = { peri: 147.1, aph: 152.1 };

// ---------- 4.8 geography and climate: an air parcel over a mountain range ----------
// typical lapse rates, °C per km: unsaturated (dry adiabatic) and saturated air (it varies, about 4 to 7)
export const RAIN = { T0: 20, base: 1, peak: 3, dry: 10, wet: 6, run: 9, half: 6 };
export const SUMMIT_T = RAIN.T0 - RAIN.dry * RAIN.base - RAIN.wet * (RAIN.peak - RAIN.base);   // −2 °C
export const LEE_T = SUMMIT_T + RAIN.dry * RAIN.peak;                              // 28 °C
// the ground's height along the section, x from −half (ocean) to +half (leeward plain)
export const ground = x => x < -3 ? 0 : x > 3 ? 0 : RAIN.peak * (1 - Math.abs(x) / 3) ** 1.15;
// the parcel's path: 0.3 above the ground, never lower than its cloud base once it has climbed past it
export const parcelX = u => lerp(-RAIN.half, RAIN.half, u);
export const parcelY = x => 0.3 + ground(x);
export function parcelT(x) {
  const y = parcelY(x) - 0.3;
  if (x <= 0) return y <= RAIN.base ? RAIN.T0 - RAIN.dry * y : RAIN.T0 - RAIN.dry * RAIN.base - RAIN.wet * (y - RAIN.base);
  return SUMMIT_T + RAIN.dry * (RAIN.peak - y);
}
// water's specific heat is about 4.18 J/(g·°C); dry soil and rock about 0.8 (so land warms and cools faster)
export const HEAT = { water: 4.18, soil: 0.8 };

// ---------- 4.9 El Niño and La Niña ----------
// e: −1 La Niña … 0 neutral … +1 El Niño; one full oscillation per run
export const ENSO = { run: 20, scale: 2.0, thr: 0.5, D0: 2.0, k: 1 / 6, mPerUnit: 50, halfW: 6 };
export const enso = c => Math.sin(TAU * c / ENSO.run);
export const anomaly = e => ENSO.scale * e;                                        // the model's Niño 3.4 anomaly, °C (hypothetical)
// NOAA: El Niño when the Oceanic Niño Index is +0.5 °C or more, La Niña at −0.5 °C or less
export const phase = a => a >= ENSO.thr ? "El Niño" : a <= -ENSO.thr ? "La Niña" : 'neutral';
// thermocline depth (world units) at x: deep in the west, shallow in the east; flatter in El Niño, steeper in La Niña
export const thermo = (x, e) => Math.max(0.35, ENSO.D0 - ENSO.k * (e > 0 ? 1 - 0.85 * e : 1 - 0.6 * e) * x);
export const trades = e => 1 - 0.85 * e;                                           // trade-wind strength, 1 when neutral
export const WEST_M = thermo(-ENSO.halfW, 0) * ENSO.mPerUnit, EAST_M = thermo(ENSO.halfW, 0) * ENSO.mPerUnit;   // 150 m, 50 m
