// First-order equations model: every equation, solution and number in the chapter comes from here.
// Pure functions of the clock, no three.js.

// ---------- the clock ----------
// Every scene loops on RUN seconds (or a whole multiple of it); a sweep is a smooth there-and-back that closes on its
// run. With reduced motion each scene holds its own still moment (STILL, seconds into its run).
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { cover: 9, fall: 7, sep: 4, linear: 3, exact: 3, unique: 7, numeric: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- opener and 1.1 · a falling object with air resistance: m dv/dt = mg − γv ----------
export const G = 9.8, MASS = 10, GAMMA = 2;                      // m/s², kg, kg/s
export const KF = GAMMA / MASS;                                  // 0.2 per second
export const VT = G / KF;                                        // terminal speed: 49 m/s
export const fallRate = v => G - KF * v;                         // dv/dt
export const fall = (t, v0 = 0) => VT + (v0 - VT) * Math.exp(-KF * t);
export const COVER_V0 = [0, 20, 70, 90];                         // starting speeds, m/s
export const FALL_T = 20;                                        // seconds shown
// time runs over 0 … 20 s in 0.8 of the run, then holds
export const fallT = c => FALL_T * smooth(frac(c) / 0.8);
export const T_CHECK = 10, V_CHECK = fall(T_CHECK);              // after 10 s from rest: 42.37 m/s

// ---------- 1.2 · separable: dy/dx = −x/y → x² + y² = r² ----------
export const SEP = (x, y) => -x / y;
export const R_SEP = 2;                                          // the solution through (0, 2)
export const RADII = [1, 2, 3];
export const sepUpper = (x, r = R_SEP) => Math.sqrt(r * r - x * x);
export const sepX = c => sweep(c, -1.92, 1.92);              // a point riding the upper half

// ---------- 1.3 · linear: y′ + y/2 = (1/2)e^(t/3) ----------
export const P_LIN = 0.5, linRHS = t => 0.5 * Math.exp(t / 3);
export const LIN = (t, y) => linRHS(t) - P_LIN * y;
export const mu = t => Math.exp(P_LIN * t);                      // the integrating factor
export const linPart = t => 0.6 * Math.exp(t / 3);               // (3/5)e^(t/3)
export const linSol = C => t => linPart(t) + C * Math.exp(-P_LIN * t);
export const LIN_FAMILY = [-3, -2, -1, 1, 2, 3];
export const linC = c => sweep(c, -3, 3);
export const LIN_Y0 = 1, LIN_C0 = LIN_Y0 - 0.6;                  // y(0) = 1 gives C = 2/5

// ---------- 1.4 · exact: (2xy + 3) + (x² − 1)y′ = 0 → ψ = x²y + 3x − y = C ----------
export const M_EX = (x, y) => 2 * x * y + 3, N_EX = (x, y) => x * x - 1;
export const EXACT = (x, y) => -M_EX(x, y) / N_EX(x, y);
export const psi = (x, y) => x * x * y + 3 * x - y;
export const exactY = C => x => (C - 3 * x) / (x * x - 1);
export const EX_FAMILY = [-6, -3, 0, 3, 6];
export const exC = c => sweep(c, -6, 6);
export const EX_PT = [2, 1], EX_C0 = psi(...EX_PT);              // through (2, 1): ψ = 4 + 6 − 1 = 9

// ---------- 1.5 · existence and uniqueness: y′ = 3y^(2/3), y(0) = 0 ----------
export const cbrt2 = y => Math.cbrt(y * y);                      // y^(2/3), real for y < 0 too
export const UNI = (t, y) => 3 * cbrt2(y);
export const uniSol = a => t => t <= a ? 0 : (t - a) ** 3;       // rests at 0 until t = a, then leaves
export const UNI_A = [0, 0.75, 1.5];
export const uniA = c => sweep(c, 0, 2.2);

// ---------- 1.6 · numerical methods: y′ = y, y(0) = 1, to t = 1 with h = 0.25 ----------
export const NUM_H = 0.25, NUM_N = 4;
const steps = gain => Array.from({ length: NUM_N + 1 }, (_, k) => [k * NUM_H, gain ** k]);
export const GAIN = { euler: 1 + NUM_H, heun: 1 + NUM_H + NUM_H ** 2 / 2, rk4: 1 + NUM_H + NUM_H ** 2 / 2 + NUM_H ** 3 / 6 + NUM_H ** 4 / 24 };
export const EULER = steps(GAIN.euler), HEUN = steps(GAIN.heun), RK = steps(GAIN.rk4);
export const EXACT_1 = Math.E;
export const ERR = { euler: Math.E - EULER[NUM_N][1], heun: Math.E - HEUN[NUM_N][1], rk4: Math.E - RK[NUM_N][1] };
// the three methods step out one after another, a quarter of the run each, then hold
export const numPhase = c => { const u = frac(c) * 4; return { k: Math.min(Math.floor(u), 3), w: Math.min(u - Math.floor(u), 1) }; };
