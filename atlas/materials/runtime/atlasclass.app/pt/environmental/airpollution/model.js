// Atmospheric pollution model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through the loop helpers below. Real figures carry their source and year in a
// comment; the rest (the plume, the smog day, the inversion profile, the radon basement, the lakes) are hypothetical
// numbers chosen to be typical, and the pages say so.
const TAU = 2 * Math.PI;

// 0 … 1 once every `run` seconds
export const frac = (c, run) => ((c % run) + run) % run / run;
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// 0 before a, 1 after b, smooth in between (staged phases within a run)
export const smooth = (a, b, u) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- 7.1 primary and secondary pollutants: a coal plant's plume ----------
// What the plume carries; `turns` is the secondary pollutant a primary one becomes downwind (null: stays as it is).
export const PLUME = { run: 12, n: 15, react: 0.5 };
export const EMIT = [
  { key: 'co2', f: 'CO₂', name: "Dióxido de carbono", turns: null },
  { key: 'so2', f: 'SO₂', name: "Dióxido de enxofre", turns: 'H₂SO₄' },
  { key: 'no2', f: 'NO₂', name: "Dióxido de nitrogênio", turns: 'O₃' },
  { key: 'co', f: 'CO', name: "Monóxido de carbono", turns: null },
  { key: 'pm', f: 'PM', name: "Material particulado", turns: null },
];
// the six criteria pollutants of the Clean Air Act (EPA, National Ambient Air Quality Standards)
export const CRITERIA = ["monóxido de carbono (CO)", "chumbo (Pb)", "dióxido de nitrogênio (NO₂)", "ozônio (O₃)", "material particulado (PM₁₀, PM₂.₅)", "dióxido de enxofre (SO₂)"];
export const CAA_YEAR = 1970;
export const LEAD_DROP = 0.99;            // U.S. air lead concentrations, 1980 to 2023 (EPA, Air Quality Trends, 2024)
export const CAA_1990 = 1990;             // the Clean Air Act Amendments: the Acid Rain Program's SO₂ cap and trade
export const UNLEADED = 1975;             // U.S. cars fitted with catalytic converters, which need unleaded gasoline

// ---------- 7.2 photochemical smog: the reactions ----------
// Upper lane: no VOCs, so the NO made by sunlight destroys the ozone it helped make (a null cycle).
// Lower lane: a VOC radical turns the NO back into NO₂ instead, and the ozone is kept.
export const SMOG = { run: 14 };
// phase boundaries within one run (fractions): light arrives, NO₂ splits, O meets O₂, NO meets its partner, return
export const PH = { light: 0.1, split: 0.18, o3: 0.36, meet: 0.62, back: 0.8 };
export const WAVE = { NO2: 420 };        // nm: NO₂ photolysis needs light shorter than about 420 nm (near-ultraviolet)

// ---------- 7.2 a smoggy summer day: concentrations hour by hour (hypothetical, the typical shape) ----------
const bump = (h, at, w) => Math.exp(-(((h - at) / w) ** 2));
export const DAY = { run: 18, hours: 24 };
export const NO = h => 6 + 64 * bump(h, 7.5, 1.4) + 22 * bump(h, 18, 1.5);
export const NO2c = h => 14 + 44 * bump(h, 10, 2) + 16 * bump(h, 19.5, 2);
export const O3 = h => 16 + 86 * bump(h, 15, 2.8);
export const dayHour = c => DAY.hours * frac(c, DAY.run);
export const O3_STD = 70;                  // ppb: the EPA 8-hour ozone standard, 0.070 ppm (2015)
// the hour of each peak, found by sampling (the text quotes them)
const peakOf = f => { let best = 0; for (let h = 0; h <= 24; h += 0.05) if (f(h) > f(best)) best = h; return Math.round(best * 2) / 2; };
export const PEAK = { NO: peakOf(NO), NO2: peakOf(h => h < 16 ? NO2c(h) : 0), O3: peakOf(O3) };
export const O3_PEAK = O3(PEAK.O3);

// ---------- 7.3 thermal inversion ----------
// Normal: air cools with height at the average lapse rate. Inversion: on a clear, still night the ground cools the air
// above it, so up to the top of the inversion the air warms with height (hypothetical profile, a typical one).
export const INV = { run: 14, T0: 15, lapse: 6.5, cool: 8, top: 400, zMax: 1500 };   // °C, °C per km, °C, m, m
// k: how strong the inversion is now, 0 (none) … 1 (full), once per run
export const invK = c => sweep(c, 0, 1, INV.run);
export const temp = (z, k) => INV.T0 - INV.lapse * z / 1000 - (z < INV.top ? k * INV.cool * (1 - z / INV.top) : 0);
// how high the smoke can rise: the whole column when there is no inversion, the inversion's top when it is full
export const ceiling = k => INV.zMax - k * (INV.zMax - INV.top);
export const T_SURF = temp(0, 1), T_TOP = temp(INV.top, 1);   // 7 °C at the ground, 12.4 °C at 400 m
// London, December 1952: a five-day inversion trapped coal smoke; about 4,000 deaths at the time (UK Met Office)
export const LONDON = { year: 1952, days: 5, deaths: 4000 };

// ---------- 7.4 particulates: sizes to scale ----------
// EPA, Particulate Matter Basics: a human hair is about 50–70 µm across; PM₁₀ ≤ 10 µm, PM₂.₅ ≤ 2.5 µm
export const PM = { hair: 70, pm10: 10, pm25: 2.5, scale: 0.05, run: 6, n: 18 };   // µm, metres per µm in the figure
export const HAIR_PM25 = (PM.hair / PM.pm25) ** 2;          // cross-section areas: 784
export const PM10_PM25_VOL = (PM.pm10 / PM.pm25) ** 3;      // volumes: 64
// CO₂ at Mauna Loa: annual mean 421.08 ppm in 2023 (NOAA GML); about 280 ppm before the Industrial Revolution
export const CO2PPM = { pre: 280, now: 421.08, year: 2023 };

// ---------- 7.5 radon in a basement ----------
// EPA, A Citizen's Guide to Radon (2016): action level 4 pCi/L; average indoor 1.3, outdoor 0.4 pCi/L; about 21,000 U.S.
// lung-cancer deaths a year. Radon-222's half-life is 3.8 days. The basement's levels are hypothetical.
export const RADON = { action: 4, indoor: 1.3, outdoor: 0.4, deaths: 21000, half: 3.8, bq: 37, run: 16, low: 1.0, high: 8.0, fan: 0.62 };
// the basement level: radon seeps in and builds toward `high`; at `fan` a sub-slab fan starts and draws it back to `low`
export const radonLevel = c => {
  const u = frac(c, RADON.run), R = RADON;
  return u < R.fan ? R.low + (R.high - R.low) * smooth(0, R.fan, u) : R.high - (R.high - R.low) * smooth(R.fan, 1, u);
};
export const fanOn = c => frac(c, RADON.run) >= RADON.fan;
// household air pollution from cooking with solid fuels: about 3.2 million deaths a year (WHO, 2020)
export const WHO_HH = { deaths: 3.2, year: 2020 };
export const LEAD_PAINT = 1978;           // the U.S. ban on lead paint in housing
// days for a sealed sample to fall to an eighth: three half-lives
export const RN_EIGHTH = 3 * RADON.half;

// ---------- 7.6 a catalytic converter ----------
export const CAT = { run: 8, lanes: 3 };
export const CAT_EQ = ["2CO + O₂ → 2CO₂", "2NO → N₂ + O₂", "CH₄ + 2O₂ → CO₂ + 2H₂O"];
// ---------- 7.6 an electrostatic precipitator and a wet scrubber ----------
// EPA, Air Pollution Control Technology Fact Sheets: ESPs remove 99–99.9% of particulates; limestone wet scrubbers 90% or
// more of SO₂ (we quote the lower ends).
export const ESP = { run: 9, n: 22, eff: 0.99, scrub: 0.9, gas: 10 };   // gas: SO₂ molecules drawn, one of which escapes

// ---------- 7.7 acid rain on two lakes ----------
// Rain in equilibrium with CO₂ has pH about 5.6; rain below that is acid rain. EPA (Effects of Acid Rain, 2023): at pH 5
// most fish eggs cannot hatch. The rain's pH and the lakes' are hypothetical, typical of the 1970s U.S. Northeast.
export const ACID = { run: 16, clean: 5.6, rain: 4.3, limeA: 7.8, dropA: 0.1, graniteB: 6.5, dropB: 1.6, eggs: 5.0 };
export const H_RATIO = 10 ** (ACID.clean - ACID.rain);      // [H⁺] in the acid rain over clean rain: about 20
// how much acid has fallen this run: 0 … 1 and back (a storm, then recovery)
export const acidNow = c => { const u = frac(c, ACID.run); return smooth(0.1, 0.55, u) * (1 - smooth(0.7, 0.98, u)); };
export const lakeA = c => ACID.limeA - ACID.dropA * acidNow(c);
export const lakeB = c => ACID.graniteB - ACID.dropB * acidNow(c);
export const FISH = [6.0, 5.6, 5.3, 5.1];                  // pH below which each fish in lake B is lost (hypothetical)

// ---------- 7.8 noise ----------
// A point source: the level falls 20 log₁₀ of the distance ratio, 6 dB per doubling. NIOSH (1998): exposure limit
// 85 dBA for 8 hours, halved for every 3 dB more. The source's level is hypothetical (a jackhammer is of this order).
export const NOISE = { L0: 100, r0: 1, limit: 85, hours: 8, ex: 3, run: 10, rMax: 64, ring: 2, bird: 32 };   // the bird perches 32 m from the source
export const level = r => NOISE.L0 - 20 * Math.log10(r / NOISE.r0);
export const safeHours = L => NOISE.hours / 2 ** ((L - NOISE.limit) / NOISE.ex);
export const R_LIMIT = NOISE.r0 * 10 ** ((NOISE.L0 - NOISE.limit) / 20);   // 5.6 m
export const PER_DOUBLE = 20 * Math.log10(2);                              // 6.02 dB
// the listener's distance, swept on a log scale: log₂ r from 0 to 6
export const noiseLog2 = c => sweep(c, 0, Math.log2(NOISE.rMax), NOISE.run);
