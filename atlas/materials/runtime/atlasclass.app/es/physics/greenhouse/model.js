// Greenhouse effect model: every number the pages quote and the figure draws. Pure functions of one clock (seconds);
// each scene loops on its own run, and every moving thing's period divides it, so nothing jumps when it wraps.
// Constants are the IB Physics data booklet's (σ = 5.67 × 10⁻⁸, b = 2.9 × 10⁻³); the Sun's are the IAU nominal values.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- constants ----------
export const SIGMA = 5.67e-8;                 // W m⁻² K⁻⁴
export const WIEN = 2.9e-3;                   // m K
export const H = 6.63e-34, C = 3.00e8, KB = 1.38e-23;
export const SUN = { L: 3.83e26, R: 6.96e8, T: 5772, d: 1.496e11 };   // W, m, K, m (the Earth–Sun distance)
export const EARTH = { R: 6.37e6, albedo: 0.30, Tobs: 288 };          // m, mean albedo, mean surface temperature (K)

// ---------- B.2 black bodies: Stefan–Boltzmann, P = eσAT⁴ ----------
export const power = (T, A = 1, e = 1) => e * SIGMA * A * T ** 4;
// a black sphere of radius 5.0 cm, warmed and cooled between 300 K and 600 K
export const BALL = { r: 0.050, lo: 300, hi: 600, run: 12 };
export const BALL_A = 4 * Math.PI * BALL.r ** 2;
export const ballT = c => sweep(c, BALL.lo, BALL.hi, BALL.run);
export const BALL_P = power(BALL.hi, BALL_A);                       // 231 W at 600 K
export const BALL_P_LO = power(BALL.lo, BALL_A);                    // 14.4 W at 300 K: one sixteenth
export const SUN_L = power(SUN.T, 4 * Math.PI * SUN.R ** 2);         // 3.83 × 10²⁶ W, from its radius and temperature

// the cavity: a ray that enters the hole, loses a share at each bounce on the inner wall, and never comes out
export const CAV = { run: 10, bounces: 6, keep: 0.5 };               // keep: the share each bounce reflects (a dull wall)
export const CAV_LEFT = CAV.keep ** CAV.bounces;                    // what is left after six bounces: 1/64

// ---------- B.2 Wien's displacement law: λmax T = b; Planck's curve (drawn, not quoted) ----------
export const lmax = T => WIEN / T;                                   // m
export const planck = (lam, T) => 2 * H * C * C / lam ** 5 / (Math.exp(H * C / (lam * KB * T)) - 1);
export const PL = { lo: 4000, hi: 6000, run: 12, fixed: [4000, 5000, 6000], xmax: 2.5 };   // K; x in µm
export const plT = c => sweep(c, PL.lo, PL.hi, PL.run);
export const PL_PEAK = planck(lmax(PL.hi), PL.hi);
export const plRel = (um, T) => planck(um * 1e-6, T) / PL_PEAK;      // relative to the 6000 K peak
export const LMAX_SUN = lmax(SUN.T), LMAX_EARTH = lmax(EARTH.Tobs);  // 502 nm, 10.1 µm
export const STAR_LMAX = 290e-9, STAR_T = WIEN / STAR_LMAX;          // a blue-white star peaking at 290 nm: 10 000 K
export const VIS = [0.38, 0.75];                                     // µm

// ---------- B.2 emissivity and albedo ----------
// albedo = scattered power / incident power, for some surfaces (typical values)
export const SURF = [
  { key: 'snow', name: "nieve fresca", a: 0.85 },
  { key: 'desert', name: "arena del desierto", a: 0.40 },
  { key: 'forest', name: 'forest', a: 0.15 },
  { key: 'ocean', name: 'ocean', a: 0.06 },
];
export const ALB = { run: 9, I: 1000 };                              // W/m² of sunlight on each tile
// emissivity: the same 400 K, a black body and a grey one
export const EM = { T: 400, e: 0.60 };
export const EM_BLACK = power(EM.T), EM_GREY = power(EM.T, 1, EM.e);  // 1452 W/m² and 871 W/m²

// ---------- B.2 the solar constant: L/(4πd²); a quarter of it on average over the Earth ----------
export const intensity = (L, d) => L / (4 * Math.PI * d * d);
export const S0 = intensity(SUN.L, SUN.d);                            // 1362 W/m²
export const S_MEAN = S0 / 4;                                         // averaged over the whole sphere
export const S_ABS = (1 - EARTH.albedo) * S_MEAN;                     // absorbed, per m² of surface
export const SOL = { run: 10, shells: 4 };
export const shellU = (c, k) => frac(c / SOL.run + k / SOL.shells);   // shell k's place on its way out, 0 → 1
export const MARS_D = 2.28e11, S_MARS = intensity(SUN.L, MARS_D);     // Mars: 1.52 AU, 586 W/m²
export const DISC = Math.PI * EARTH.R ** 2, SPHERE = 4 * Math.PI * EARTH.R ** 2;
export const P_EARTH = S0 * DISC;                                     // the sunlight the Earth intercepts, W

// ---------- B.2 Earth's energy balance: (1 − α)S/4 = eσT⁴ ----------
export const tEq = (absorbed, e = 1) => (absorbed / (e * SIGMA)) ** 0.25;
export const T_BARE = tEq(S_ABS);                                     // 255 K: no atmosphere
export const OUT_OBS = power(EARTH.Tobs);                             // 390 W/m² from a 288 K surface
export const E_EFF = S_ABS / OUT_OBS;                                 // 0.61: the effective emissivity that gives 288 K
export const BAL = { lo: 200, hi: 310, run: 14, tmax: 340, pmax: 500 };
export const balT = c => sweep(c, BAL.lo, BAL.hi, BAL.run);
export const net = T => S_ABS - power(T);                              // W/m²: + warms, − cools
export const T_NOALB = tEq(S_MEAN);                                   // 278 K if the Earth reflected nothing

// ---------- B.2 greenhouse gases: CO₂'s bending vibration resonates with 15 µm infrared ----------
export const CO2_LAM = 15.0e-6, CO2_F = C / CO2_LAM;                  // 2.0 × 10¹³ Hz
export const PHOTON_E = H * CO2_F;                                    // 1.33 × 10⁻²⁰ J
export const ABS = { run: 12, arrive: [0.06, 0.30], ring: [0.30, 0.58], emit: [0.58, 0.86], vib: 12 };
// the infrared emission of a 288 K surface, and the main absorption bands (µm, approximate)
export const earthRel = um => planck(um * 1e-6, EARTH.Tobs) / planck(LMAX_EARTH, EARTH.Tobs);
export const BANDS = [
  { gas: 'CO₂', a: 4.1, b: 4.5 }, { gas: 'H₂O', a: 5.3, b: 7.4 }, { gas: 'CH₄', a: 7.4, b: 8.0 },
  { gas: 'O₃', a: 9.4, b: 9.9 }, { gas: 'CO₂', a: 13.5, b: 17.0 }, { gas: 'H₂O', a: 20.0, b: 30.0 },
];
export const WINDOW = [8.0, 13.5];                                    // the "atmospheric window" (bar ozone's band)

// ---------- B.2 the greenhouse effect: a surface and an atmosphere that absorbs most of its infrared ----------
export const T_ONE = 2 ** 0.25 * T_BARE;                              // 303 K: one layer that absorbs all the infrared
export const BACK = OUT_OBS - S_ABS;                                  // the extra the surface must receive from the air
export const ATM = { run: 12, n: 9 };
// a photon's place along its path, 0 → 1, for photon i of n; the paths repeat twice per run
export const atmU = (c, i) => frac(2 * c / ATM.run + i / ATM.n);

// ---------- B.2 the enhanced greenhouse effect: CO₂ at Mauna Loa (NOAA GML annual means, ppm) ----------
export const KEELING = [[1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.5], [2000, 369.7], [2010, 389.9], [2020, 414.2], [2023, 421.1]];
export const CO2_PRE = 280;                                           // ppm before industry (ice cores)
export const CO2_NOW = KEELING[KEELING.length - 1][1];
export const CO2_RISE = (CO2_NOW - CO2_PRE) / CO2_PRE;                // +50%
export const co2At = y => { for (let i = 1; i < KEELING.length; i++) if (y <= KEELING[i][0]) { const [y0, p0] = KEELING[i - 1], [y1, p1] = KEELING[i]; return p0 + (p1 - p0) * (y - y0) / (y1 - y0); } return CO2_NOW; };
export const ENH = { run: 14, y0: 1960, y1: 2023 };
export const enhYear = c => sweep(c, ENH.y0, ENH.y1, ENH.run);
// a small drop in the effective emissivity and the surface temperature it needs (the same absorbed sunlight)
export const E_DROP = 0.01, T_DROP = tEq(S_ABS, E_EFF - E_DROP);       // 289 K: about 1.2 K warmer
