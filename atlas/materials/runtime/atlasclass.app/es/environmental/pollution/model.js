// Aquatic and terrestrial pollution: every number the pages quote and the figure draws. Pure functions; each scene of
// the figure reads one clock (seconds) through the loop helpers below, and every motion's period divides its run.
// Real data carry their source and year; numbers marked hypothetical are a model, chosen to be typical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run from 0 to 1 over `run` seconds that holds `rest` seconds at 1, then starts again
export const ramp = (c, run, rest) => Math.min((c % (run + rest)) / run, 1);

// ---------- 8.1 point and nonpoint sources: a river past a factory and farm fields ----------
// red: the factory's one discharge pipe; blue: runoff seeping in all along the fields
export const RIVER = { len: 16, w: 2.4, run: 8, pipe: -3.5, field: [0.5, 7], plumes: 18, seeps: 24 };
export const riverU = (c, k, n) => frac(c / RIVER.run + k / n);

// ---------- 8.2 the oxygen sag curve below a sewage outfall (Streeter–Phelps; hypothetical river) ----------
// D(t): oxygen deficit below saturation after t days of flow; BOD L(t) decays at kd while the air restores at ka
export const SAG = { Cs: 9.1, D0: 1.0, L0: 20, Lup: 2, kd: 0.35, ka: 0.70, u: 20, x: [-20, 200], run: 12 };
export const sagT = x => Math.max(x, 0) / SAG.u;                                         // days of flow below the outfall
export const bod = x => x < 0 ? SAG.Lup : SAG.L0 * Math.exp(-SAG.kd * sagT(x));          // mg/L
export const deficit = x => { if (x < 0) return SAG.D0; const t = sagT(x), { kd, ka, L0, D0 } = SAG; return kd * L0 / (ka - kd) * (Math.exp(-kd * t) - Math.exp(-ka * t)) + D0 * Math.exp(-ka * t); };
export const DO = x => SAG.Cs - deficit(x);                                                // dissolved oxygen, mg/L
// the critical point: dD/dt = 0
export const SAG_TC = (() => { const { kd, ka, L0, D0 } = SAG; return Math.log(ka / kd * (1 - D0 * (ka - kd) / (kd * L0))) / (ka - kd); })();
export const SAG_XC = SAG_TC * SAG.u;                                                      // ≈ 36.7 km
export const SAG_MIN = DO(SAG_XC);                                                         // ≈ 3.8 mg/L
export const FISH_MIN = 5;                     // mg/L: below about this many fish are stressed (a common rule of thumb)
export const sagX = c => sweep(c, SAG.x[0], SAG.x[1], SAG.run);
// the stretch of river where oxygen is below FISH_MIN, km (found by stepping 0.1 km)
export const SAG_LOW = (() => { const xs = []; for (let x = 0; x <= SAG.x[1]; x += 0.1) if (DO(x) < FISH_MIN) xs.push(x); return [xs[0], xs[xs.length - 1]]; })();

// ---------- 8.3 endocrine disruptors: hormones and a mimic docking on receptors ----------
// each receptor's molecule comes in, binds (switching the response on), and leaves, a sixth of a loop after the last
export const ENDO = { run: 12, receptors: 6 };
export const endoU = c => frac(c / ENDO.run);
export const bound = v => smooth(0.3, 0.38, v) * (1 - smooth(0.62, 0.7, v));
// receptors bound right now: hormones on the even ones, the mimic on the odd ones
export const boundNow = c => { const u = endoU(c), r = { hormone: 0, mimic: 0 }; for (let k = 0; k < ENDO.receptors; k++) if (bound(frac(u + k / ENDO.receptors)) > 0.5) r[k % 2 ? 'mimic' : 'hormone']++; return r; };

// ---------- 8.4 mangroves damp a storm wave (hypothetical: 50% over 100 m, within the 13–66% per 100 m measured
// for wind and swell waves, McIvor et al., 2012) ----------
// sea: metres of open water the crest crosses first; scale: figure units per metre
export const WAVE = { H0: 1.0, belt: 100, keep: 0.5, sea: 160, scale: 0.04, run: 8 };
export const waveK = Math.log(1 / WAVE.keep) / WAVE.belt;                                   // per metre
export const waveH = d => WAVE.H0 * Math.exp(-waveK * Math.min(Math.max(d, 0), WAVE.belt)); // height after d m of forest
export const waveU = c => frac(c / WAVE.run);
// the crest: d metres into the forest (negative: still at sea) and its height; it rises out at sea and dies on the shore
export const waveAt = c => { const u = waveU(c), d = -WAVE.sea + (WAVE.sea + WAVE.belt + 5) * smooth(0, 0.9, u); return { d, H: waveH(d) * smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)) }; };
// US wetlands, lower 48 states, 1780s to 1980s (Dahl, US Fish and Wildlife Service, 1990): million acres
export const WETLAND = { before: 221, after: 104 };
export const WETLAND_LOSS = (WETLAND.before - WETLAND.after) / WETLAND.before;             // ≈ 53%

// ---------- 8.5 eutrophication: one year in a lake (hypothetical values) ----------
// phases of the year: runoff → bloom → die-off and decay → hypoxia → autumn mixing restores the oxygen
export const EUTRO = { run: 14, DOtop: 9, DOlow: 1.2, hypoxic: 2 };
export const eutroU = c => frac(c / EUTRO.run);
export const nutrients = u => smooth(0.02, 0.18, u) * (1 - smooth(0.55, 0.8, u));
export const bloom = u => smooth(0.12, 0.34, u) * (1 - smooth(0.36, 0.56, u));
export const dead = u => smooth(0.36, 0.56, u) * (1 - smooth(0.82, 0.96, u));
export const bottomDO = u => EUTRO.DOtop - (EUTRO.DOtop - EUTRO.DOlow) * smooth(0.44, 0.66, u) * (1 - smooth(0.84, 0.97, u));
// the Gulf of Mexico dead zone (NOAA, 2017, the largest measured) and the Hypoxia Task Force goal, square miles
export const GULF = { y2017: 8776, goal: 1900, km2PerMi2: 2.59 };

// ---------- 8.6 thermal pollution: oxygen solubility against temperature ----------
// fresh water at sea level, mg/L (Benson and Krause, 1984, as in Standard Methods 4500-O); T in °C
export const doSat = T => { const K = T + 273.15; return Math.exp(-139.34411 + 1.575701e5 / K - 6.642308e7 / K ** 2 + 1.2438e10 / K ** 3 - 8.621949e11 / K ** 4); };
export const DO_TABLE = [0, 5, 10, 15, 20, 25, 30, 35].map(T => [T, +doSat(T).toFixed(1)]);
export const THERMAL = { up: 20, out: 30, run: 10 };
export const DROP = doSat(THERMAL.up) - doSat(THERMAL.out);                                // ≈ 1.5 mg/L
export const thermT = c => sweep(c, THERMAL.up, THERMAL.out, THERMAL.run);

// ---------- 8.7 persistent organic pollutants: global distillation, tropics to the Arctic ----------
export const POPS = { n: 14, hops: 4, run: 12 };
export const popU = (c, k) => frac(c / POPS.run + k / POPS.n);
export const STOCKHOLM = { signed: 2001, force: 2004, first: 12 };   // the Stockholm Convention: 12 POPs at first

// ---------- 8.8 biomagnification: a pyramid in which the toxin's concentration multiplies per level ----------
// hypothetical: each level holds a tenth of the biomass below it but keeps the toxin of the prey it eats
export const CHAIN = [
  { key: 'phyto', name: "Fitoplancton" }, { key: 'zoo', name: "Zooplancton" },
  { key: 'fish', name: "Peces pequeños" }, { key: 'bird', name: "Aves piscívoras" },
];
export const BASE_PPM = 0.04, FACTOR = 10;
export const ppm = i => BASE_PPM * FACTOR ** i;
export const BIOMAG = { run: 6, dots: 24 };
// DDT in a Long Island estuary (Woodwell, Wurster and Isaacson, Science, 1967): ppm
export const WOODWELL = { water: 0.00005, plankton: 0.04 };

// ---------- 8.9 a sanitary landfill: leachate down, methane up ----------
export const FILL = { run: 6, drops: 16, bubbles: 14 };

// ---------- 8.10 where US municipal solid waste went, 2018 (EPA, Facts and Figures, 2020): million tons, short label ----------
export const MSW = [
  ["Enviado al relleno sanitario", 146.1, 'landfill'], ["Reciclado", 69.1, 'recycled'], ["Quemado para obtener energía", 34.6, 'burned'], ["Compostado", 24.9, 'composted'], ["Otro manejo de alimentos", 17.7, "otros alimentos"],
];
export const MSW_TOTAL = MSW.reduce((a, [, t]) => a + t, 0);                               // 292.4
export const US_POP = 327.2e6;                                                             // 2018 (Census estimate)
export const LB_PER_DAY = MSW_TOTAL * 1e6 * 2000 / US_POP / 365;                           // ≈ 4.9 lb per person per day
export const ALUMINUM_SAVED = 0.95;          // recycled aluminium needs about 95% less energy than new (Aluminum Association)
export const MSW_RUN = { run: 7, rest: 3 };

// ---------- 8.11 sewage treatment (a hypothetical plant with typical numbers): BOD after each stage, mg/L ----------
export const STAGES = [
  { key: 'screen', name: "Rejilla de barras", bod: 200 },
  { key: 'primary', name: "Clarificador primario", bod: 140 },
  { key: 'aeration', name: "Tanque de aireación", bod: 40 },
  { key: 'secondary', name: "Clarificador secundario", bod: 20 },
  { key: 'disinfect', name: "Desinfección", bod: 20 },
];
export const RAW_BOD = 200;
export const SEC_STD = { bod: 30, removal: 0.85 };     // US secondary treatment standard, 30-day average (40 CFR 133)
export const SEWAGE = { run: 12, n: 10 };
export const sewU = (c, k) => frac(c / SEWAGE.run + k / SEWAGE.n);

// ---------- 8.12 an LD50 test (hypothetical pesticide): groups of 20 rats, deaths after 14 days ----------
export const TEST = { n: 20, doses: [10, 30, 100, 300, 1000], deaths: [1, 4, 10, 16, 19], h: 1.28, run: 10, rest: 3 };   // h: the fitted slope
export const LD50_TEST = TEST.doses[TEST.deaths.indexOf(TEST.n / 2)];                      // 100 mg/kg
// oral LD50 in rats, mg/kg (manufacturers' safety data sheets)
export const LD50S = [["Etanol", 7060], ["Sal de mesa", 3000], ["Cafeína", 192]];
export const testU = c => ramp(c, TEST.run, TEST.rest);
export const deadNow = (k, u) => Math.round(k * smooth(0.1, 0.85, u));                      // deaths counted so far

// ---------- 8.13 dose–response curves (hypothetical drug): effect and death against dose ----------
// share responding at dose d: 1/(1 + (d50/d)^h), the log-logistic curve
export const DR = { ED50: 10, LD50: 200, h: 2, logMin: -0.5, logMax: 3.5, run: 12 };
export const resp = (d, d50) => 1 / (1 + (d50 / d) ** DR.h);
export const TI = DR.LD50 / DR.ED50;                                                       // therapeutic index 20
export const LETHAL_1 = DR.LD50 * (1 / 99) ** (1 / DR.h);                                  // dose killing 1%: ≈ 20 mg/kg
export const doseLog = c => sweep(c, DR.logMin, DR.logMax, DR.run);

// ---------- 8.14 routes of exposure ----------
export const ROUTES = { run: 8, n: 6 };
export const routeU = (c, k) => frac(c / ROUTES.run + k / ROUTES.n);

// ---------- 8.15 a vector: a mosquito carries malaria parasites from one person to another and back ----------
export const VECTOR = { run: 16 };
export const vecU = c => frac(c / VECTOR.run);
// parasite levels 0 … 1 in person A, person B and the mosquito: A infected → the mosquito bites A, then B → B infected,
// A recovers → it bites B, then A → A infected again, B recovers. Each level is the same at u = 0 and u = 1.
export const infection = u => ({
  a: 1 - smooth(0.15, 0.45, u) + smooth(0.9, 1, u), b: smooth(0.4, 0.5, u) * (1 - smooth(0.65, 0.95, u)),
  load: smooth(0, 0.1, u) - smooth(0.4, 0.5, u) + smooth(0.5, 0.6, u) - smooth(0.9, 1, u),
});
// WHO World Malaria Report 2023, figures for 2022
export const MALARIA = { cases: 249e6, deaths: 608000, africa: 0.94 };
