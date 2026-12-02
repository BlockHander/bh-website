// Time and length: every number the pages quote and the figure draws. Pure functions; each scene reads one clock
// (seconds), looped by its own run, and everything that moves within a scene closes on that run. The figure's own
// "speed of light" is a few units a second, so motion can be followed; the physics numbers are SI.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- constants (CODATA, rounded) ----------
export const C = 2.998e8;                                    // m/s, exact 299 792 458
export const gamma = b => 1 / Math.sqrt(1 - b * b);          // b = v/c

// ---------- 1.1 Michelson and Morley, 1887 ----------
// arms folded by mirrors to about 11 m of path; Earth's orbital speed 30 km/s; yellow light near 550 nm
export const MM = { L: 11, v: 3.0e4, lam: 550e-9, run: 16 };
// the fringe shift expected on turning the apparatus through 90°: ΔN = 2Lv²/(λc²), with c = 3.00 × 10⁸
export const MM_SHIFT = 2 * MM.L * MM.v ** 2 / (MM.lam * 3.00e8 ** 2);       // 0.40 fringe
export const MM_BETA2 = (MM.v / 3.00e8) ** 2;                                // (v/c)² = 10⁻⁸
export const mmAngle = c => 360 * phase(c, MM.run) / MM.run;                 // the table turns once a run, degrees
export const mmExpected = a => (MM_SHIFT / 2) * Math.cos(2 * a * Math.PI / 180);   // what an ether wind would give

// ---------- 1.2 the light clock: time dilation ----------
export const LC = { h: 1.6, P: 2.0, beta: 0.6, run: 10 };     // figure units: mirror gap, rest round trip (s)
export const LC_G = gamma(LC.beta);                           // 1.25
export const LC_C = 2 * LC.h / LC.P;                          // the figure's speed of light, units/s
export const LC_V = LC.beta * LC_C;                           // the moving clock's speed in the figure
export const LC_PM = LC_G * LC.P;                             // the moving clock's round trip, seen from the ground: 2.5 s
// rest clock's pulse height (0 at the bottom mirror), and the moving clock's, at time t into the run
const tri = u => 1 - Math.abs(1 - 2 * frac(u));               // 0 → 1 → 0 over each period
export const restY = t => LC.h * tri(t / LC.P);
export const moveY = t => LC.h * tri(t / LC_PM);
export const restTicks = t => Math.floor(t / LC.P + 1e-9);
export const moveTicks = t => Math.floor(t / LC_PM + 1e-9);
// the worked example: a ship at 0.6c
export const EX1 = { beta: 0.6, ship: 4.00 };                 // years on the ship's clock
export const EX1_G = gamma(EX1.beta), EX1_EARTH = EX1.ship * EX1_G;   // 5.00 years on Earth
// the gamma curve's points quoted in the table
export const GTAB = [0.1, 0.5, 0.8, 0.9, 0.99, 0.999].map(b => [b, gamma(b)]);

// ---------- 1.3 muons from the upper atmosphere ----------
export const MU = { tau: 2.197e-6, beta: 0.995, H: 10.0e3, n: 40, run: 14, t0: 0.8, t1: 11.8 };   // s; m
export const MU_G = gamma(MU.beta);                           // 10.0
export const MU_V = MU.beta * C;
export const MU_T = MU.H / MU_V;                              // Earth-frame flight time: 33.5 μs
export const MU_TP = MU_T / MU_G;                             // the muon's own (proper) time: 3.35 μs
export const MU_RANGE = MU_V * MU.tau;                        // distance in one lifetime, no dilation: 655 m
export const MU_LIVES = MU_T / MU.tau;                        // 15.3 lifetimes, by the Earth's clock
export const MU_SURV0 = Math.exp(-MU_T / MU.tau);             // survival if time didn't dilate: 2.4 × 10⁻⁷
export const MU_SURV = Math.exp(-MU_TP / MU.tau);             // with time dilation: 0.218
export const MU_LC = MU.H / MU_G;                             // the atmosphere in the muon's frame: 999 m
// each muon's own lifetime, drawn once (seeded) from the exponential law
let seed = 9137;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const MU_LIFE = Array.from({ length: MU.n }, () => -Math.log(1 - rand()) * MU.tau);
// Earth-frame time shown (s), from the clock: the fall takes most of the run
export const muT = c => MU_T * clamp01((phase(c, MU.run) - MU.t0) / (MU.t1 - MU.t0));
// height fallen (fraction of H) when muon i decays: with dilation its life lasts γ times longer in Earth's frame
export const muDecay = (i, dilate) => MU_V * MU_LIFE[i] * (dilate ? MU_G : 1) / MU.H;
export const muLeft = (t, dilate) => MU_LIFE.filter((_, i) => muDecay(i, dilate) > MU_V * t / MU.H).length;
export const MU_REACH = MU_LIFE.filter((_, i) => muDecay(i, true) >= 1).length;

// ---------- 1.4 length contraction ----------
export const LEN = { L0: 100, run: 14, bmax: 0.95 };          // m, the ship's rest length
export const lenBeta = c => sweep(c, 0, LEN.bmax, LEN.run);
export const lenL = b => LEN.L0 / gamma(b);
export const EX4 = { beta: 0.8 };
export const EX4_L = lenL(EX4.beta);                          // 60.0 m

// ---------- 1.5 the relativity of simultaneity: lightning at both ends of a train ----------
// figure units: ground marks ±TR.half, the figure's light speed TR.c, the train at TR.beta of it
export const TR = { half: 4.0, c: 2.0, beta: 0.6, run: 10, strike: 1.2 };
export const TR_V = TR.beta * TR.c;
// after the strikes (s), when each flash reaches the ground observer (at 0) and the passenger (riding at v)
export const TR_MID = TR.half / TR.c;                                       // both at once: 2.0 s
export const TR_FRONT = TR.half / (TR.c + TR_V), TR_BACK = TR.half / (TR.c - TR_V);   // 1.25 s, 5.0 s
// the worked example in SI: ground length between the strikes, train speed
export const EX5 = { L: 300, beta: 0.6 };
export const EX5_G = gamma(EX5.beta);
export const EX5_DT = EX5_G * EX5.beta * EX5.L / C;           // s: the front strike first, by 0.75 μs in the train's frame
