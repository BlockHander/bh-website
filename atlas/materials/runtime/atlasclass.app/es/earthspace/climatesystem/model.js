// Climate and the carbon cycle: every number the pages quote and the figure draws. Pure functions of one clock
// (seconds). Real data carry their source; schematic curves and made-up examples say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 7.1 Earth's energy budget ----------
export const SOLAR = 1361;                                                       // W/m² (Kopp and Lean 2011)
export const SIGMA = 5.670e-8;                                                   // W/(m²·K⁴)
export const ALBEDO = 0.30;
export const INCOMING = SOLAR / 4;                                               // 340 W/m²: a disc's sunlight spread over a sphere 4 × its area
export const ABSORBED = INCOMING * (1 - ALBEDO);                                 // 238 W/m²
export const T_BARE = (ABSORBED / SIGMA) ** 0.25;                                // 255 K with no greenhouse effect
export const T_REAL = 288;                                                       // K, the average surface (about 15 °C)
export const GREENHOUSE = T_REAL - T_BARE;                                       // about 33 °C of warming
export const toC = K => K - 273.15;
export const BUDGET = { run: 10 };

// ---------- 7.2 the carbon cycle (IPCC AR6 WG1 fig. 5.12, rounded; Global Carbon Budget 2024 for 2023 flows) ----------
// stores in billions of tonnes of carbon (GtC)
export const STORES = [
  { key: 'atm', name: "Atmósfera", gtc: 875 },
  { key: 'plants', name: "Plantas terrestres", gtc: 450 },
  { key: 'soils', name: "Suelos", gtc: 1700 },
  { key: 'permafrost', name: "Permafrost", gtc: 1400 },
  { key: 'surface', name: "Océano superficial", gtc: 900 },
  { key: 'deep', name: "Océano intermedio y profundo", gtc: 37100 },
  { key: 'fossil', name: "Reservas de combustibles fósiles", gtc: 930 },
];
export const NATURAL = { photosynthesis: 113, oceanSwap: 80 };                   // GtC/yr, each roughly balanced by a return flow
export const HUMAN = { fossil: 10.1, landUse: 1.0 };                             // GtC/yr in 2023
export const SINKS = { air: 5.9, ocean: 2.9, land: 2.3 };                        // where it went in 2023, GtC/yr
export const EMITTED = HUMAN.fossil + HUMAN.landUse;                             // 11.1
export const AIRBORNE = SINKS.air / EMITTED;                                     // about half stays in the air
export const PPM_GTC = 2.124;                                                    // GtC per ppm of CO₂
export const PPM_RISE = SINKS.air / PPM_GTC;                                     // 2.8 ppm in 2023
export const CO2_GTC = 44 / 12;                                                  // tonnes of CO₂ per tonne of carbon
export const CARBON = { run: 12 };

// ---------- 7.3 why climate changes: orbital (Milankovitch) cycles ----------
export const MILANK = [
  { key: 'ecc', name: "excentricidad", what: "qué tan alargada es la órbita", range: "0.0034 a 0.058", period: 100000 },
  { key: 'tilt', name: "oblicuidad", what: "la inclinación del eje de la Tierra", range: "22.1° a 24.5°", period: 41000 },
  { key: 'prec', name: "precesión", what: "la dirección a la que apunta el eje", range: "un círculo completo", period: 26000 },
];
export const TILT = { lo: 22.1, hi: 24.5, now: 23.44 };
export const ORB = { run: 24 };
export const tiltAt = c => sweep(c, TILT.lo, TILT.hi, ORB.run / 2);
export const precAt = c => TAU * frac(c / ORB.run);
export const eccAt = c => sweep(c, 0.0, 0.25, ORB.run);                         // drawn exaggerated: the real range is 0.0034–0.058
export const LGM = { kyr: 20, colder: 6, sea: 120 };                             // last glacial maximum: thousand years ago, °C colder, m lower sea level
export const ICE_CORE = { lo: 180, hi: 280, kyr: 800 };                          // ppm CO₂ in glacials and interglacials, over 800,000 years

// ---------- 7.4 the Keeling curve (NOAA GML, Mauna Loa annual means) ----------
export const MLO = [[1959, 315.98], [2000, 369.71], [2023, 421.08]];
export const PRE = 280;                                                           // ppm before 1750 (ice cores)
// a quadratic through the three annual means, and a seasonal swing of about ±3 ppm peaking in May
const [[x0, y0], [x1, y1], [x2, y2]] = MLO;
export const trend = t => y0 * (t - x1) * (t - x2) / ((x0 - x1) * (x0 - x2)) + y1 * (t - x0) * (t - x2) / ((x1 - x0) * (x1 - x2)) + y2 * (t - x0) * (t - x1) / ((x2 - x0) * (x2 - x1));
export const SEASON = 3;
export const co2 = t => trend(t) + SEASON * Math.cos(TAU * (t - 0.37));
export const KEEL = { run: 16, t0: 1959, t1: 2023 };
export const keelT = c => KEEL.t0 + (KEEL.t1 + 0.99 - KEEL.t0) * Math.min(1, frac(c / KEEL.run) / 0.9);
export const RISE = MLO[2][1] - MLO[0][1];                                       // 105 ppm since 1959
export const RATE_EARLY = (MLO[1][1] - MLO[0][1]) / (MLO[1][0] - MLO[0][0]);     // 1.3 ppm/yr, 1959–2000
export const RATE_LATE = (MLO[2][1] - MLO[1][1]) / (MLO[2][0] - MLO[1][0]);      // 2.2 ppm/yr, 2000–2023

// ---------- 7.5 forecasting climate (IPCC AR6 WG1 Summary for Policymakers) ----------
export const OBS = { span: '2011–2020', warm: 1.09, sea: 0.20 };                 // °C above 1850–1900; m of sea-level rise 1901–2018
// best estimates of warming in 2081–2100 over 1850–1900
export const SSP = [
  { key: 'ssp126', name: "SSP1-2.6", what: "emisiones muy bajas: CO₂ neto cero después de 2050", warm: 1.8 },
  { key: 'ssp245', name: "SSP2-4.5", what: "intermedio: emisiones cercanas a las actuales hasta mediados de siglo", warm: 2.7 },
  { key: 'ssp585', name: "SSP5-8.5", what: "muy altas: las emisiones se duplican para 2050", warm: 4.4 },
];
// the figure's observed curve: smoothed and schematic, near 0 until 1950, reaching 1.09 °C in the decade centered on 2016
export const observed = t => t < 1900 ? 0 : t < 1950 ? 0.25 * (t - 1900) / 50 : 0.25 + (OBS.warm - 0.25) * ((t - 1950) / 66) ** 1.6;
export const projected = (s, t) => { const a = observed(2016), u = Math.min(1, (t - 2016) / (2090 - 2016)); return a + (s.warm - a) * (s.warm > 2 ? u ** 1.15 : Math.sin(u * Math.PI / 2)); };
export const FORE = { run: 16, t0: 1850, t1: 2100 };
export const foreT = c => FORE.t0 + (FORE.t1 - FORE.t0) * Math.min(1, frac(c / FORE.run) / 0.9);
