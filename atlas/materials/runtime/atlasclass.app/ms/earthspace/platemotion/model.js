// Earth's interior and plate tectonics: every number the pages quote and the figure draws. Pure functions of one
// clock (seconds). Real data carry their source; schematic drawings and made-up examples say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 5.1 Earth's layers (PREM, Dziewonski and Anderson 1981; USGS) ----------
export const R_E = 6371;                                                         // km
export const M_E = 5.972e24;                                                     // kg
export const LAYERS = [
  { key: 'crust', name: "Kerak", top: 0, bot: 35, state: "batuan pepejal", rho: '2.7–3.0', T: "sehingga kira-kira 900 °C di dasarnya" },
  { key: 'mantle', name: "Mantel", top: 35, bot: 2890, state: "batuan pepejal yang mengalir sangat perlahan", rho: '3.3–5.6', T: "kira-kira 1,000 hingga 3,700 °C" },
  { key: 'outer', name: "Teras luar", top: 2890, bot: 5150, state: "besi dan nikel cecair", rho: '9.9–12.2', T: "kira-kira 4,000 hingga 5,000 °C" },
  { key: 'inner', name: "Teras dalam", top: 5150, bot: 6371, state: "besi dan nikel pepejal", rho: '12.8–13.1', T: "kira-kira 5,200 °C" },
];
export const OCEAN_CRUST = 7, LITHO = 100;                                       // km: oceanic crust, lithosphere (typical)
export const VOL = 4 / 3 * Math.PI * (R_E * 1000) ** 3;                          // m³
export const RHO_AVG = M_E / VOL / 1000;                                         // 5.51 g/cm³
export const RHO_CRUST = 2.7;                                                    // g/cm³, granite
export const LAYER = { run: 16 };

// ---------- 5.2 seismic waves ----------
export const SHADOW = { s: 104, p0: 104, p1: 140 };                              // degrees from the epicenter
export const CMB_R = R_E - LAYERS[2].top;                                        // 3,481 km: radius of the core
export const WAVE = { vp: 6.0, vs: 3.5, run: 12 };                               // km/s in the upper crust (typical)
export const lagPerKm = 1 / WAVE.vs - 1 / WAVE.vp;                               // s of S−P lag per km
export const distFromLag = dt => dt / lagPerKm;
export const EX_LAG = 30, EX_KM = distFromLag(EX_LAG);                           // 30 s → 252 km
export const waveU = c => frac(c / WAVE.run);
// the figure's rays: angles from the epicenter (degrees of arc) where they surface; schematic
export const RAYS_MANTLE = [20, 40, 60, 80, 100];
export const RAYS_CORE = [150, 165, 180];

// ---------- 5.3 mantle convection ----------
export const HEAT_TW = 47;                                                       // Earth's internal heat flow, TW (Davies and Davies 2010: 47 ± 2)
export const CONV = { run: 20, rolls: 2 };
export const CONV_RATE = [2, 10];                                                // cm/yr, typical plate speeds

// ---------- 5.4 plate boundaries ----------
export const BOUND = { run: 10, slide: 1.2 };
export const boundU = c => frac(c / BOUND.run);
export const EXAMPLES = {
  divergent: ["Rabung Atlantik Tengah", "Lurah Rekahan Afrika Timur"],
  convergent: ["Andes (lautan di bawah benua)", "Jepun (lautan di bawah lautan)", "Himalaya (benua ke dalam benua)"],
  transform: ["Sesar San Andreas"],
};

// ---------- 5.5 a hot spot under a moving plate ----------
// hypothetical island chain: distance from the hot spot (km) and age of the oldest lava (million years)
export const CHAIN = [[0, 0.3], [140, 1.7], [290, 3.5], [460, 5.6]];
export const chainRate = () => { const [d, a] = CHAIN.at(-1), [d0, a0] = CHAIN[0]; return (d - d0) * 1e5 / ((a - a0) * 1e6); };   // cm/yr
export const RATE = chainRate();                                                 // about 8.5 cm/yr
export const HOT = { run: 20, kmPerUnit: 60, islands: 5, spacing: 2.4 };
export const HAWAII_BEND = 47;                                                   // million years ago, the bend in the Hawaiian–Emperor chain
// uplift against erosion (hypothetical mountain range)
export const UPLIFT = { up: 5, down: 2 };                                        // mm/yr
export const NET_KM_PER_MYR = (UPLIFT.up - UPLIFT.down) * 1e6 / 1e6;             // mm/yr × 10⁶ yr → km: 3 km
