// Pumps, turbines and surges: every number the pages quote and the figure draws. The plant, pump, pipes and valve
// are hypothetical, sized to show each idea; ρ = 1000 kg/m³ for the power plant, water at 20 °C (998.2 kg/m³,
// vapor pressure 2.339 kPa) for the pump; g = 9.81 m/s². Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const G = 9.81;
const TAU = 2 * Math.PI;

// ---------- 4.1 · hydropower: P = ηρgQH ----------
export const PLANT = { H: 100, Q: 10, eta: 0.9, rho: 1000 };
export const power = (Q, H, eta = PLANT.eta, rho = PLANT.rho) => eta * rho * G * Q * H;
PLANT.P = power(PLANT.Q, PLANT.H);                                  // 8.83 MW
PLANT.Pin = PLANT.rho * G * PLANT.Q * PLANT.H;                       // what the falling water offers, 9.81 MW
PLANT.top = 110; PLANT.tail = PLANT.top - PLANT.H;                   // reservoir and tailwater levels on the board
PLANT.year = PLANT.P * 8766 / 1e6;                                   // MWh in a year at full output (8766 h)

// ---------- 4.2 · a Pelton wheel under a 400 m head ----------
export const PELTON = { H: 400, R: 1.0, buckets: 18 };
PELTON.v = Math.sqrt(2 * G * PELTON.H);                              // the jet, 88.6 m/s (no nozzle loss)
PELTON.u = PELTON.v / 2;                                             // the best bucket speed: power ∝ u(v − u)
PELTON.rpm = PELTON.u / PELTON.R * 60 / TAU;                         // 423 rpm on a 1 m radius
export const bucketPower = (u, v = PELTON.v) => u * (v - u);         // per unit of ρQ(1 − cos β): peaks at u = v/2
export const TURBINES = [["Kaplan", "tinggi tekan rendah, debit besar", "baling-baling dengan bilah yang dapat diatur"], ["Francis", "tinggi tekan sedang", "roda jalan yang dialiri air, ke arah dalam"], ["Pelton", "tinggi tekan tinggi, debit kecil", "mangkuk yang dihantam pancaran bebas"]];

// ---------- 4.3 · a pump and its system ----------
export const PUMP = { H0: 30, a: 400 };                              // shut-off head 30 m; H = H0 − aQ² (Q in m³/s)
export const SYS = { z: 10, k: 1600 };                               // lift 10 m, losses kQ²
export const pumpH = Q => PUMP.H0 - PUMP.a * Q * Q;
export const sysH = (Q, k = SYS.k) => SYS.z + k * Q * Q;
export const operating = (k = SYS.k) => { const Q = Math.sqrt((PUMP.H0 - SYS.z) / (PUMP.a + k)); return { Q, H: pumpH(Q) }; };
export const OP = operating();                                       // 0.100 m³/s at 26.0 m
export const valveK = t => 1600 + 1400 * (1 - Math.cos(TAU * t / 16)) / 2;   // closing the valve a little, and back

// ---------- 4.4 · NPSH: will the pump's inlet boil? ----------
export const WATER = { rho: 998.2, pv: 2339, patm: 101325 };
export const NPSH = { lift: 4, loss: 0.5, req: 3.0 };                // pump 4 m above the sump; 0.5 m suction loss; the pump needs 3 m
export const head = p => p / (WATER.rho * G);
NPSH.atm = head(WATER.patm); NPSH.vap = head(WATER.pv);              // 10.35 m and 0.239 m
export const npshA = (lift, loss = NPSH.loss) => NPSH.atm - NPSH.vap - lift - loss;
NPSH.avail = npshA(NPSH.lift);                                       // 5.61 m
NPSH.maxLift = NPSH.atm - NPSH.vap - NPSH.loss - NPSH.req;          // 6.61 m: higher and it cavitates
export const liftAt = t => 2 + 6 * (1 - Math.cos(TAU * t / 16)) / 2; // 2 … 8 m

// ---------- 4.5 · water hammer ----------
export const HAMMER = { L: 600, a: 1200, V: 2, rho: 998.2 };         // a steel main; a: the pressure wave's speed in it
HAMMER.dp = HAMMER.rho * HAMMER.a * HAMMER.V;                        // Joukowsky: 2.40 MPa
HAMMER.dH = HAMMER.a * HAMMER.V / G;                                 // 245 m of water
HAMMER.atm = HAMMER.dp / 101325;                                     // 23.6 atmospheres
HAMMER.tc = 2 * HAMMER.L / HAMMER.a;                                  // 1 s: close slower than this and the surge is less
HAMMER.period = 4 * HAMMER.L / HAMMER.a;                             // 2 s
HAMMER.aWater = 1482;                                                // sound in water at 20 °C, m/s (a rigid pipe's limit)
HAMMER.slow = 8;
// the classic frictionless cycle after an instant closure at x = L (valve), reservoir at x = 0: the head rise and the
// velocity at x, t seconds after closing
export function hammerAt(x, t) {
  const { L, a, V, dH } = HAMMER, T = frac(t / HAMMER.period) * HAMMER.period, q = L / a, ph = Math.floor(T / q), d = (T - ph * q) * a;
  // ph 0: front valve→reservoir, behind it +ΔH, V 0 · 1: back, reservoir side H0 and −V · 2: −ΔH, V 0 · 3: H0, +V
  if (ph === 0) return x > L - d ? [dH, 0] : [0, V];
  if (ph === 1) return x < d ? [0, -V] : [dH, 0];
  if (ph === 2) return x > L - d ? [-dH, 0] : [0, -V];
  return x < d ? [0, V] : [-dH, 0];
}

export const RUN = { dam: 6, pelton: 8, curves: 16, npsh: 16, hammer: HAMMER.period * HAMMER.slow };
export const STILL = { dam: 2, pelton: 1, curves: 4, npsh: 6, hammer: 3 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
