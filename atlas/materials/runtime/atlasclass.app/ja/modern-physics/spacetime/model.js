// Spacetime: every number the pages quote and the figure draws. Pure functions; each scene reads one clock (seconds),
// looped by its own run, and everything that moves within a scene closes on that run. Diagrams plot ct against x in
// kilometers (or years against light-years), so light runs at 45°.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const C = 2.998e8;
export const gamma = b => 1 / Math.sqrt(1 - b * b);
// the Lorentz transformation of (x, ct) into a frame moving at βc along x
export const boost = (b, x, ct) => { const g = gamma(b); return [g * (x - b * ct), g * (ct - b * x)]; };

// ---------- 2.1 one event in two frames ----------
export const EV = { x: 1200, t: 5.00e-6, beta: 0.6 };          // m, s
export const EV_CT = C * EV.t;                                 // 1499 m
export const EV_G = gamma(EV.beta);
export const EV_XP = EV_G * (EV.x - EV.beta * C * EV.t);       // 376 m
export const EV_TP = EV_G * (EV.t - EV.beta * EV.x / C);       // 3.25 μs
export const EV_CTP = C * EV_TP;
// the diagram: β of the moving frame eases from 0 up to EV.beta and holds, then back, once a run
export const DIA = { run: 14 };
export const diaBeta = c => { const u = phase(c, DIA.run) / DIA.run; return EV.beta * smooth(0.05, 0.4, u) * (1 - smooth(0.82, 0.97, u)); };

// ---------- 2.3 the interval ----------
export const S2 = EV_CT ** 2 - EV.x ** 2;                      // m²: (cΔt)² − Δx²
export const S = Math.sqrt(S2);                                // 898 m
export const S2P = EV_CTP ** 2 - EV_XP ** 2;                   // the same in S′
export const TAU_EV = S / C;                                   // proper time between the events: 3.00 μs
export const INT = { run: 14, lo: -0.4, hi: 0.75 };
export const intBeta = c => sweep(c, INT.lo, INT.hi, INT.run);
// the event's coordinates (km) in the frame moving at β
export const intAt = b => boost(b, EV.x / 1000, EV_CT / 1000);
// the speed of the frame in which the two events happen at the same place: v = Δx/Δt
export const REST_B = EV.x / EV_CT;                            // 0.800
// a second pair, spacelike: Δx = 1500 m, Δt = 2.00 μs
export const SP = { x: 1500, t: 2.00e-6 };
export const SP_S2 = (C * SP.t) ** 2 - SP.x ** 2;              // negative: spacelike

// ---------- 2.4 adding velocities ----------
export const add = (u, v) => (u + v) / (1 + u * v);            // in units of c
export const ADD = { v: 0.6, u: 0.6, run: 12, go: 1.0, fc: 1.6 };   // the figure's light speed fc units/s
export const ADD_U = add(ADD.u, ADD.v);                        // 0.882
export const ADD_GAL = ADD.u + ADD.v;                          // 1.2: faster than light
export const EX4 = { v: 0.9, u: 0.9 };
export const EX4_U = add(EX4.u, EX4.v);                        // 0.9945
export const addT = c => phase(c, ADD.run);

// ---------- 2.5 the relativistic Doppler effect ----------
export const dopp = b => Math.sqrt((1 + b) / (1 - b));          // f_obs/f_src approaching (b > 0)
export const DOP = { beta: 0.5, fc: 2.0, T: 1.0, run: 16, n: 14 }; // figure: light speed, emission period
export const DOP_UP = dopp(DOP.beta), DOP_DN = 1 / dopp(DOP.beta);   // 1.73, 0.577
export const HA = { lam: 656.3, beta: 0.100 };                 // the hydrogen-alpha line from a receding galaxy, nm
export const HA_OBS = HA.lam * dopp(HA.beta);                  // 725.6 nm
export const HA_CLASS = HA.lam * (1 + HA.beta);                // 721.9 nm, the low-speed approximation
export const dopT = c => phase(c, DOP.run);

// ---------- 2.6 the twin paradox ----------
export const TW = { d: 4.0, beta: 0.8, run: 16, t0: 1.0, t1: 14.0 };   // light-years
export const TW_G = gamma(TW.beta);
export const TW_EARTH = 2 * TW.d / TW.beta;                    // 10.0 years
export const TW_TRIP = TW_EARTH / TW_G;                        // 6.0 years
export const TW_LC = TW.d / TW_G;                              // 2.4 ly: the distance contracted for the traveler
// the traveler's lines of simultaneity just before and after turning: where they meet Earth's worldline
export const TW_OUT = TW.d / TW.beta - TW.beta * TW.d;         // 1.8 years
export const TW_IN = TW.d / TW.beta + TW.beta * TW.d;          // 8.2 years
// Earth years shown, from the clock
export const twT = c => TW_EARTH * clamp01((phase(c, TW.run) - TW.t0) / (TW.t1 - TW.t0));
export const twX = t => t <= TW_EARTH / 2 ? TW.beta * t : TW.beta * (TW_EARTH - t);   // ly
export const twTau = t => t / TW_G;                            // the traveler's clock, years
