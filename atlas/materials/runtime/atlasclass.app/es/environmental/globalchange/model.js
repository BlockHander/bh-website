// Global change model: every number the pages quote and the figure draws. Pure functions; each scene of the figure
// reads one clock (seconds) through the helpers below, and every loop closes on itself. Real data are cited where
// they are set; anything invented for a figure is marked hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run from 0 to 1 over `run` seconds that holds `rest` seconds at 1, then starts again
export const ramp = (c, run, rest) => Math.min((c % (run + rest)) / run, 1);

// ---------- 9.3 the greenhouse effect ----------
export const GREEN = { run: 8 };
// Earth's global energy budget, W/m², annual mean, Mar 2000–May 2004: Trenberth, Fasullo & Kiehl (2009),
// Bull. Amer. Meteor. Soc. 90, 311–323, fig. 1
export const BUDGET = { incoming: 341, reflected: 102, absAtm: 78, absSurface: 161, surfaceIR: 396, backIR: 333, outIR: 239 };
// the temperature Earth would have with no greenhouse gases: absorbed sunlight = σT⁴ (S₀ from Kopp & Lean 2011)
export const S0 = 1361, ALBEDO = 0.30, SIGMA = 5.67e-8;
export const T_BARE = (S0 * (1 - ALBEDO) / (4 * SIGMA)) ** 0.25;          // 254.6 K
export const T_BARE_C = T_BARE - 273.15;                                   // −18.6 °C
export const T_MEAN_C = 15;                                                // observed global mean surface, about 15 °C
// 100-year global warming potentials and lifetimes: IPCC AR5 WG1 (2013), table 8.A.1 (older sources, AR4 2007: CH₄ 25, N₂O 298)
export const GWP = [
  { key: 'co2', f: "CO<sub>2</sub>", name: "dióxido de carbono", gwp: 1, life: "siglos (sin una sola vida media)" },
  { key: 'ch4', f: "CH<sub>4</sub>", name: "metano", gwp: 28, life: "12 años" },
  { key: 'n2o', f: "N<sub>2</sub>O", name: "óxido nitroso", gwp: 265, life: "121 años" },
  { key: 'cfc12', f: "CCl<sub>2</sub>F<sub>2</sub>", name: "CFC-12", gwp: 10200, life: "100 años" },
  { key: 'hfc', f: "CH<sub>2</sub>FCF<sub>3</sub>", name: "HFC-134a", gwp: 1300, life: "13 años" },
];
export const gwp = k => GWP.find(g => g.key === k).gwp;
// an infrared photon from the ground: up 0–0.45; caught by a molecule and sent back down 0.5–1 (half of them)
export const irU = (c, k, n) => frac(c / GREEN.run + k / n);

// ---------- 9.1 stratospheric ozone: CFC-11 photolysed, then the chlorine catalytic cycle ----------
export const OZONE = { run: 12, perCl: 100000, layer: [15, 35] };   // one Cl atom can destroy over 100,000 O₃ (US EPA); layer in km
export const OZ_STEPS = [
  [0.00, "La UV-C separa un átomo de Cl del CFC-11"],
  [0.22, "Cl + O₃ → ClO + O₂"],
  [0.50, "ClO + O → Cl + O₂"],
  [0.78, "El Cl queda libre de nuevo: neto O₃ + O → 2O₂"],
];
export const ozStep = c => { const u = frac(c / OZONE.run); return OZ_STEPS.filter(([a]) => u >= a).at(-1)[1]; };

// ---------- 9.2 reducing ozone depletion ----------
export const SWAP = { run: 10 };
export const MONTREAL = 1987, KIGALI = 2016;
// return of ozone to 1980 values, WMO/UNEP Scientific Assessment of Ozone Depletion (2022)
export const RECOVER = { antarctic: 2066, arctic: 2045, rest: 2040 };

// ---------- 9.4 the Keeling curve ----------
// Mauna Loa annual mean CO₂ (ppm), 1959–2025: NOAA Global Monitoring Laboratory, co2_annmean_mlo.txt (fetched Nov 2026)
export const CO2_Y0 = 1959;
export const CO2_ANN = [315.98, 316.91, 317.64, 318.45, 318.99, 319.62, 320.04, 321.37, 322.18, 323.05, 324.62, 325.68, 326.32, 327.46, 329.68,
  330.19, 331.13, 332.03, 333.84, 335.41, 336.84, 338.76, 340.12, 341.48, 343.15, 344.87, 346.35, 347.61, 349.31, 351.69, 353.20, 354.45,
  355.70, 356.54, 357.21, 358.96, 360.97, 362.74, 363.88, 366.84, 368.54, 369.71, 371.32, 373.45, 375.98, 377.70, 379.98, 382.09, 384.02,
  385.83, 387.64, 390.10, 391.85, 394.06, 396.74, 398.81, 401.01, 404.41, 406.76, 408.72, 411.65, 414.21, 416.41, 418.53, 421.08, 424.61, 427.35];
export const CO2_Y1 = CO2_Y0 + CO2_ANN.length - 1;                         // 2025
export const co2Year = y => CO2_ANN[y - CO2_Y0];
// the mean seasonal cycle at Mauna Loa, Jan…Dec, ppm: monthly mean minus the de-seasonalized value, averaged 2015–2024
// (NOAA GML co2_mm_mlo.txt). Highest in May, lowest in September.
export const SEASON = [0.30, 0.91, 1.47, 2.65, 3.37, 2.41, 0.36, -1.93, -3.51, -3.32, -2.00, -0.72];
export const SEASON_SWING = Math.max(...SEASON) - Math.min(...SEASON);   // 6.88 ppm
const lerp = (a, b, u) => a + (b - a) * u;
// the annual means through the middle of each year, then the seasonal cycle on top (t: decimal year)
export const co2Trend = t => { const x = Math.min(Math.max(t - CO2_Y0 - 0.5, 0), CO2_ANN.length - 1), i = Math.min(Math.floor(x), CO2_ANN.length - 2); return lerp(CO2_ANN[i], CO2_ANN[i + 1], x - i); };
export const season = t => { const m = frac(t) * 12 - 0.5, i = Math.floor(m), u = m - i; return lerp(SEASON[(i + 12) % 12], SEASON[(i + 13) % 12], u); };
export const co2 = t => co2Trend(t) + season(t);
export const KEEL = { run: 14, rest: 3 };
export const keelT = c => CO2_Y0 + (CO2_Y1 + 1 - CO2_Y0) * ramp(c, KEEL.run, KEEL.rest);
// growth per year over the first and the last decade, and the rise since 1959
export const RATE_FIRST = (co2Year(1969) - co2Year(1959)) / 10;           // 0.86 ppm/yr
export const RATE_LAST = (co2Year(2025) - co2Year(2015)) / 10;            // 2.63 ppm/yr
export const RISE = co2Year(CO2_Y1) - co2Year(CO2_Y0);                    // 111.37 ppm
export const RISE_PCT = RISE / co2Year(CO2_Y0) * 100;                     // 35.2%
// pre-industrial (1750): IPCC AR6 WG1 (2021), ch. 2. Today: NOAA GML global annual means, 2025 (CO₂ at Mauna Loa above)
export const GASES = [
  { f: "CO<sub>2</sub>", unit: 'ppm', pre: 278.3, now: co2Year(CO2_Y1), from: "quema de combustibles fósiles, cemento, deforestación" },
  { f: "CH<sub>4</sub>", unit: 'ppb', pre: 729.2, now: 1936.03, from: "ganado, arrozales, rellenos sanitarios, fugas de gas natural, humedales" },
  { f: "N<sub>2</sub>O", unit: 'ppb', pre: 270.1, now: 338.86, from: "fertilizante en los suelos, estiércol, quema de combustibles" },
];

// ---------- 9.5 global temperature ----------
// NASA GISTEMP v4, global land–ocean annual mean (J–D), °C relative to 1951–1980, 1880–2025: GLB.Ts+dSST.csv (fetched Nov 2026)
export const T_Y0 = 1880;
export const TEMP = [-.17, -.09, -.11, -.18, -.28, -.33, -.31, -.36, -.18, -.11, -.36, -.22, -.27, -.31, -.30, -.23, -.11, -.11, -.28, -.18,
  -.08, -.16, -.28, -.37, -.47, -.26, -.22, -.38, -.42, -.48, -.44, -.44, -.37, -.34, -.15, -.14, -.36, -.46, -.30, -.27, -.27, -.18, -.28,
  -.26, -.27, -.22, -.11, -.22, -.20, -.36, -.15, -.09, -.16, -.28, -.13, -.20, -.15, -.03, .00, -.02, .12, .18, .06, .09, .20, .09, -.07,
  -.03, -.11, -.11, -.17, -.07, .01, .08, -.13, -.14, -.19, .05, .06, .03, -.02, .06, .03, .05, -.20, -.11, -.06, -.02, -.08, .05, .03, -.08,
  .01, .16, -.07, -.01, -.10, .18, .07, .16, .26, .32, .14, .31, .16, .12, .18, .32, .39, .27, .45, .41, .22, .23, .31, .45, .33, .47, .61,
  .38, .39, .53, .63, .62, .53, .68, .64, .66, .54, .66, .72, .61, .65, .67, .75, .89, 1.01, .91, .85, .98, 1.01, .85, .89, 1.17, 1.28, 1.18];
export const T_Y1 = T_Y0 + TEMP.length - 1;                                // 2025
export const tempYear = y => TEMP[y - T_Y0];
export const WARMEST = TEMP.reduce((b, v, i) => v > TEMP[b] ? i : b, 0) + T_Y0;   // 2024
export const EARLY = TEMP.slice(0, 21).reduce((a, b) => a + b, 0) / 21;   // the 1880–1900 mean, −0.22
export const WARM_VS_EARLY = tempYear(WARMEST) - EARLY;                    // 1.50 °C
export const TEMPS = { run: 12, rest: 3 };
export const tempT = c => T_Y0 + (T_Y1 + 1 - T_Y0) * ramp(c, TEMPS.run, TEMPS.rest);
// of the extra heat the climate system has gained since 1971, the share taken up by the ocean: IPCC AR6 WG1 (2021) SPM
export const OCEAN_HEAT = 0.91;

// ---------- 9.6 ocean warming: coral bleaching (a hypothetical reef) ----------
// Bleaching begins about 1 °C above the warmest month's mean (NOAA Coral Reef Watch's threshold); this reef's is 29 °C.
export const REEF = { mmm: 29, run: 12, lo: 27.5, hi: 31, algae: 26 };
export const BLEACH_AT = REEF.mmm + 1;
export const water = c => sweep(c, REEF.lo, REEF.hi, REEF.run);
// share of the algae (zooxanthellae) expelled at temperature T: none below the threshold, all by 0.8 °C above it
export const expelled = T => smooth(BLEACH_AT, BLEACH_AT + 0.8, T);

// ---------- 9.7 ocean acidification ----------
export const ACID = { run: 12 };
// surface ocean pH has fallen about 0.1 since pre-industrial times, from about 8.2 to 8.1: IPCC AR6 WG1 (2021) ch. 5; NOAA PMEL
export const PH = { pre: 8.2, now: 8.1 };
export const H_FACTOR = 10 ** (PH.pre - PH.now);                          // 1.26: H⁺ up about 26%
export const AC_STEPS = [
  [0.00, "El CO₂ se disuelve en el agua de mar"],
  [0.22, "CO₂ + H₂O → H₂CO₃"],
  [0.42, "H₂CO₃ → H⁺ + HCO₃⁻"],
  [0.60, "H⁺ + CO₃²⁻ → HCO₃⁻: un carbonato menos para las conchas"],
];
export const acStep = c => { const u = frac(c / ACID.run); return AC_STEPS.filter(([a]) => u >= a).at(-1)[1]; };

// ---------- 9.8 invasive species: an invader spreading from a port (hypothetical) ----------
// fraction of the landscape invaded, logistic in years since arrival: a lag, a rapid spread, then saturation
export const INV = { cols: 10, rows: 6, r: 0.45, t0: 14, years: 30, run: 11, rest: 2.5, back: 1.5 };
export const INV_N = INV.cols * INV.rows;
export const invaded = t => 1 / (1 + Math.exp(-INV.r * (t - INV.t0)));
export const invT = c => { const T = INV.run + INV.rest + INV.back, u = c % T; return INV.years * (u < INV.run ? u / INV.run : u < INV.run + INV.rest ? 1 : 1 - smooth(0, 1, (u - INV.run - INV.rest) / INV.back)); };
export const invCells = t => Math.round(invaded(t) * INV_N);

// ---------- 9.9 endangered species: the bald eagle ----------
// nesting pairs in the lower 48 states: US Fish & Wildlife Service. 1963 and 2007 are nest counts; 2019 is an
// estimate from aerial surveys (a different method), USFWS 2020 report.
export const EAGLE = [[1963, 417], [2007, 9789], [2019, 71467]];
export const EAGLE_EVENTS = [[1972, "DDT prohibido en EE. UU."], [1973, "Ley de Especies en Peligro"], [2007, "retirada de la lista de especies en peligro"]];
export const EAGLE_RUN = { run: 9, rest: 3 };
export const eagleU = c => ramp(c, EAGLE_RUN.run, EAGLE_RUN.rest);
export const EAGLE_X = EAGLE[1][1] / EAGLE[0][1];                         // 23.5 times as many pairs, 1963 → 2007

// ---------- 9.10 habitat fragmentation: edge and interior (hypothetical forest) ----------
// a square forest L km on a side; edge effects (light, wind, predators, invaders) reach d km in from any edge
export const FRAG = { L: 8, d: 1, run: 12 };
export const interior = (side, n) => n * Math.max(side - 2 * FRAG.d, 0) ** 2;
export const AREA = FRAG.L ** 2;                                           // 64 km²
export const INT_WHOLE = interior(FRAG.L, 1);                              // 36 km²
export const INT_CUT = interior(FRAG.L / 2, 4);                            // 16 km², after two roads cross it
// 0 whole … 1 cut into four, held, then healed so the loop closes
export const cut = c => { const u = frac(c / FRAG.run); return smooth(0.12, 0.38, u) * (1 - smooth(0.85, 0.98, u)); };
// the interior of each quarter while the roads cut in: its side shrinks from L/2 − d (whole) to L/2 − 2d (cut)
export const quarterSide = k => FRAG.L / 2 - FRAG.d * (1 + k);
export const interiorNow = k => 4 * quarterSide(k) ** 2;
