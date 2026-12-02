// Water, rock and feedbacks: every number the pages quote and the figure draws. Pure functions of one clock
// (seconds). Real data carry their source; made-up examples say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 6.1 water's properties (CRC Handbook) ----------
// density of liquid water, g/cm³, by temperature °C
export const RHO = [[0, 0.99984], [2, 0.99994], [4, 0.99997], [6, 0.99994], [8, 0.99985], [10, 0.99970], [12, 0.99950], [15, 0.99910], [20, 0.99821]];
export const rhoAt = T => { for (let i = 1; i < RHO.length; i++) { const [a, x] = RHO[i - 1], [b, y] = RHO[i]; if (T <= b) return x + (y - x) * (T - a) / (b - a); } return RHO.at(-1)[1]; };
export const ICE = 0.9167, SEA = 1.025;                                         // g/cm³: ice at 0 °C, seawater
export const EXPAND = RHO[0][1] / ICE - 1;                                       // 9.1% bigger when frozen
export const SUNK_FRESH = ICE / RHO[0][1], SUNK_SEA = ICE / SEA;                 // share of floating ice below the water
export const CP = { water: 4.18, granite: 0.79 };                                // J/(g·°C)
export const CP_RATIO = CP.water / CP.granite;                                   // 5.3
export const LATENT = { melt: 334, boil: 2260 };                                 // J/g
export const WATER = { run: 16, tLo: 0, tHi: 20 };
export const waterT = c => sweep(c, WATER.tLo, WATER.tHi, WATER.run);

// ---------- 6.2 frost wedging ----------
export const FROST = { run: 12, cycles: 4, w0: 0.06, step: 0.05 };              // the crack widens a step each freeze (schematic)
export const frostU = c => frac(c / FROST.run);
// one cycle per quarter run: water seeps in (0–0.4), freezes and expands (0.4–0.7), thaws (0.7–1)
export const phaseOf = u => { const q = frac(u * FROST.cycles); return q < 0.4 ? "el agua se filtra en la grieta" : q < 0.7 ? "se congela y se expande 9%" : "se descongela: la grieta queda más ancha"; };
export const widthAt = u => FROST.w0 + FROST.step * (Math.floor(u * FROST.cycles) + smooth((frac(u * FROST.cycles) - 0.4) / 0.3));

// ---------- 6.3 a stream sorting its load ----------
// Wentworth grain sizes, mm
export const GRAINS = [['gravel', '2–64', 'pebbles'], ['sand', '0.0625–2', 'gritty'], ['silt', '0.004–0.0625', 'floury'], ['clay', '< 0.004', "pegajosa cuando está mojada"]];
export const STREAM = { run: 10, n: 24 };
// where each size settles, as a share of the way from the river mouth across the lake (schematic: faster water carries
// bigger grains; it slows as it enters still water)
export const SETTLE = { gravel: 0.12, sand: 0.35, silt: 0.65, clay: 0.92 };

// ---------- 6.4 the water cycle ----------
// where Earth's water is, km³ (USGS, after Shiklomanov 1993)
export const STORES = [
  { key: 'oceans', name: "Océanos", km3: 1338000000 },
  { key: 'icecaps', name: "Casquetes polares, glaciares y nieve", km3: 24064000 },
  { key: 'ground', name: "Agua subterránea", km3: 23400000 },
  { key: 'lakes', name: "Lagos", km3: 176400 },
  { key: 'soilw', name: "Humedad del suelo", km3: 16500 },
  { key: 'air', name: "Atmósfera", km3: 12900 },
  { key: 'rivers', name: "Ríos", km3: 2120 },
];
export const TOTAL = 1386000000;
export const share = km3 => km3 / TOTAL;
export const FRESH = 0.025;                                                      // of all water (USGS)
// yearly flows, thousands of km³ a year (Trenberth et al. 2007)
export const FLOWS = { oceanEvap: 413, oceanRain: 373, landRain: 113, landEvap: 73, runoff: 40 };
export const AIR_DAYS = STORES[5].km3 / ((FLOWS.oceanEvap + FLOWS.landEvap) * 1000) * 365;   // a molecule's stay in the air: about 10 days
export const OCEAN_YEARS = STORES[0].km3 / (FLOWS.oceanEvap * 1000);              // about 3,200 years
export const CYCLE = { run: 12 };

// ---------- 6.5 feedbacks ----------
export const ALBEDO = { snow: 0.85, ice: 0.6, ocean: 0.06, land: 0.15, earth: 0.30 };   // typical values
export const SUN_EX = 300;                                                        // W/m², hypothetical summer sunlight in the Arctic
export const absorbed = a => SUN_EX * (1 - a);
export const ICE_ABS = absorbed(ALBEDO.ice), SEA_ABS = absorbed(ALBEDO.ocean), FEED_RATIO = SEA_ABS / ICE_ABS;
export const FEED = { run: 16 };
export const iceFrac = c => sweep(c, 1, 0.35, FEED.run);                          // share of the sea covered by ice in the figure
export const meanAbs = f => f * ICE_ABS + (1 - f) * SEA_ABS;
export const SEAICE_TREND = 12;                                                   // % per decade, Arctic September minimum since 1979 (NSIDC, about)
