// Earth and human activity: every number the pages quote and the figure draws. Pure functions of one clock
// (seconds). Real data carry their source; schematic curves and made-up examples say so.
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));

// ---------- 8.1 resources shape where people live (a schematic landscape) ----------
export const LAND = { run: 10 };

// ---------- 8.2 natural hazards: earthquake magnitude ----------
export const MAG = { run: 15, lo: 6, steps: 3 };                                  // the figure shows magnitude 6, 7, 8
export const AMP_STEP = 10;                                                       // ground motion × 10 per whole magnitude
export const ENERGY_STEP = 10 ** 1.5;                                             // energy × about 32 per whole magnitude
export const magAt = c => MAG.lo + Math.floor(frac(c / MAG.run) * MAG.steps);
export const magU = c => frac(frac(c / MAG.run) * MAG.steps);                     // 0…1 within one quake
export const energyRatio = (m1, m2) => ENERGY_STEP ** (m2 - m1);
export const QUAKES = [{ name: "Chile, 1960", m: 9.5 }, { name: "Tōhoku, Nhật Bản, 2011", m: 9.1 }];   // USGS
export const PER_YEAR = { m7: 15, m8: 1 };                                        // about how many each year worldwide (USGS)

// ---------- 8.3 weighing energy sources (IPCC AR5 WG3 Annex III, life-cycle medians, g CO₂-equivalent per kWh) ----------
export const LIFE = [
  { key: 'coal', name: "Than", g: 820 },
  { key: 'gas', name: "Khí tự nhiên", g: 490 },
  { key: 'solar', name: "Điện Mặt Trời (quy mô lớn)", g: 48 },
  { key: 'hydro', name: "Thủy điện", g: 24 },
  { key: 'nuclear', name: "Hạt nhân", g: 12 },
  { key: 'wind', name: "Điện gió (trên đất liền)", g: 11 },
];
export const HOME_KWH = 10000;                                                    // hypothetical home, kWh a year
export const homeTonnes = g => g * HOME_KWH / 1e6;                                // tonnes CO₂e a year
export const ENERGY = { run: 12 };

// ---------- 8.4 sustainability: a fishery as a computational simulation (made-up numbers) ----------
export const FISH = { r: 0.4, K: 100, N0: 100, years: 50, low: 8, high: 12, run: 14 };   // growth rate /yr, capacity (thousand tonnes)
export const MSY = FISH.r * FISH.K / 4;                                           // largest catch the stock can sustain: 10
export const growth = N => FISH.r * N * (1 - N / FISH.K);
export function simulate(H, years = FISH.years) {                                  // one step per year
  const out = [FISH.N0]; let N = FISH.N0;
  for (let y = 1; y <= years; y++) { N = Math.max(0, N + growth(N) - (N > 0 ? H : 0)); out.push(N); }
  return out;
}
export const LOW = simulate(FISH.low), HIGH = simulate(FISH.high);
export const settle = H => (FISH.K + Math.sqrt(FISH.K ** 2 - 4 * FISH.K * H / FISH.r)) / 2;   // where a sustainable stock levels off
export const at = (arr, y) => { const i = Math.min(arr.length - 2, Math.floor(y)), f = y - i; return arr[i] + (arr[i + 1] - arr[i]) * f; };
export const collapseYear = HIGH.findIndex(N => N <= 0);
export const fishY = c => FISH.years * Math.min(1, frac(c / FISH.run) / 0.85);
export const POP = [[1804, 1], [1927, 2], [2022, 8]];                             // billions (UN); 8 billion on Nov 15, 2022

// ---------- 8.5 reducing human impacts: the ozone layer ----------
export const MONTREAL = 1987;
export const RECOVER = { antarctic: 2066, arctic: 2045, rest: 2040 };            // back to 1980 values (WMO/UNEP 2022 assessment)
export const OZ = { run: 16, t0: 1960, t1: 2080 };
export const ozT = c => OZ.t0 + (OZ.t1 - OZ.t0) * Math.min(1, frac(c / OZ.run) / 0.9);
// schematic chlorine in the stratosphere: rising until the late 1990s, then falling back to its 1980 level by 2066
const PEAK = 1998, rise = t => 1 + 2.6 * smooth((t - 1960) / (PEAK - 1960));
const C1980 = rise(1980);
export const chlorine = t => t <= PEAK ? rise(t) : C1980 + (rise(PEAK) - C1980) * Math.max(0, 1 - (t - PEAK) / (RECOVER.antarctic - PEAK)) ** 1.3;
export const holeAt = t => Math.max(0, chlorine(t) - C1980) / (rise(PEAK) - C1980);   // 0 … 1, schematic hole size
export const CHL_1980 = C1980;
