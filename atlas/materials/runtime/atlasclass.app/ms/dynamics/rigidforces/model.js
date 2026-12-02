// Planar kinetics of a rigid body: every motion and number in the chapter comes from here. Pure functions, SI units, no three.js.

export const RUN = { open: 9, inertia: 10, tip: 7, pinned: 8, incline: 8, strike: 9 };
export const STILL = { open: 0.6, inertia: 0.3, tip: 0.6, pinned: 0.08, incline: 0.6, strike: 0.33 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const G = 9.81;
const rad = d => d * Math.PI / 180;
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);

// ---------- opener: a sphere, a disk and a hoop roll 3 m down a 15° slope from rest ----------
export const RACE = { L: 3, deg: 15 };
export const SHAPES = [
  { name: "Sfera pepejal", k: 2 / 5, I: '⅖mr²' },
  { name: "Cakera pepejal", k: 1 / 2, I: '½mr²' },
  { name: "Gelung", k: 1, I: 'mr²' },
].map(s => { const a = G * Math.sin(rad(RACE.deg)) / (1 + s.k); return { ...s, a, t: Math.sqrt(2 * RACE.L / a), v: Math.sqrt(2 * a * RACE.L) }; });
// sphere 1.814 m/s², 1.819 s; disk 1.693, 1.883 s; hoop 1.270, 2.174 s; a sliding (frictionless) block would take g sin θ: 1.537 s
export const A_SLIDE = G * Math.sin(rad(RACE.deg)), T_SLIDE = Math.sqrt(2 * RACE.L / A_SLIDE);
export const raceT = u => SHAPES[2].t * 1.08 * clamp((u - 0.06) / 0.78, 0, 1);
export const raceS = (i, t) => Math.min(0.5 * SHAPES[i].a * t * t, RACE.L);

// ---------- 6.1 a 3 kg rod, 1.2 m long: about its middle and about its end ----------
export const ROD = { m: 3, L: 1.2 };
export const I_G = ROD.m * ROD.L ** 2 / 12;                                    // 0.36 kg·m²
export const I_END = I_G + ROD.m * (ROD.L / 2) ** 2;                            // 1.44: the parallel-axis theorem
export const TORQUE = 1.44;                                                    // the same moment on both, N·m
export const AL_G = TORQUE / I_G, AL_END = TORQUE / I_END;                     // 4 and 1 rad/s²
// the figure applies it, then reverses it for as long: the end-pivoted rod makes one turn, the middle-pivoted one four
export const IN_T = Math.sqrt(2 * Math.PI / AL_END);                            // 2.507 s each half
export const inTh = (al, u) => { const t = 2 * IN_T * clamp((u - 0.05) / 0.9, 0, 1); return t <= IN_T ? 0.5 * al * t * t : al * IN_T * IN_T - 0.5 * al * (2 * IN_T - t) ** 2; };
export const inW = (al, u) => { const t = 2 * IN_T * clamp((u - 0.05) / 0.9, 0, 1); return t <= IN_T ? al * t : al * (2 * IN_T - t); };

// ---------- 6.2 translation: a 50 kg cabinet, 0.6 m wide and 1.8 m tall, on a truck speeding up at 2 m/s² ----------
export const CAB = { m: 50, w: 0.6, h: 1.8, a: 2 };
export const F_CAB = CAB.m * CAB.a;                                            // 100 N of friction, total
// moments about G: N_rear (w/2) − N_front (w/2) − F (h/2) = 0 with N_rear + N_front = mg
export const N_REAR = CAB.m * G / 2 + F_CAB * CAB.h / (2 * CAB.w), N_FRONT = CAB.m * G / 2 - F_CAB * CAB.h / (2 * CAB.w);   // 395.25, 95.25 N
export const A_TIP = G * CAB.w / CAB.h;                                         // 3.27 m/s²: N_front reaches zero
export const MU_MIN = CAB.a / G;                                               // 0.204 to keep it from sliding
// the figure: the road scrolls back under the truck, faster and faster (drawn meters), while it speeds up
export const tipOn = u => u > 0.06 && u < 0.94;
export const tipD = u => { const t = clamp((u - 0.06) / 0.88, 0, 1); return 9 * t * t; };

// ---------- 6.3 and 6.5 the rod pinned at one end, let go from horizontal ----------
// θ is measured down from the horizontal. Energy: ½ I_O ω² = mg (L/2) sin θ
export const pinW = th => Math.sqrt(3 * G * Math.max(Math.sin(th), 0) / ROD.L);
export const pinAl = th => 3 * G * Math.cos(th) / (2 * ROD.L);
export const AL0 = pinAl(0);                                                   // 12.26 rad/s² at release
export const AG0 = AL0 * ROD.L / 2;                                            // 7.36 m/s², less than g
export const A_T0 = ROD.m * G - ROD.m * AG0;                                   // 7.36 N = mg/4 up at the pin
// the pin's push on the rod: along the rod toward the pin, and across it
export const pinAn = th => 2.5 * ROD.m * G * Math.sin(th), pinAt = th => ROD.m * G * Math.cos(th) / 4;
export const W_BOT = pinW(Math.PI / 2);                                         // 4.95 rad/s
export const T_BOT = 0.5 * I_END * W_BOT ** 2;                                  // 17.66 J = mg L/2
export const A_BOT = pinAn(Math.PI / 2);                                        // 73.58 N = 2.5 mg
// time from release to each angle, dt = dθ/ω, the √θ start done exactly (ω ≈ √(3g θ/L) near 0)
const PIN_N = 1200, PIN_TS = (() => { const ts = [0], h = Math.PI / 2 / PIN_N; for (let i = 1; i <= PIN_N; i++) { const a = (i - 1) * h, b = i * h; ts.push(ts[i - 1] + (i === 1 ? 2 * Math.sqrt(h) / Math.sqrt(3 * G / ROD.L) : h / pinW((a + b) / 2))); } return ts; })();
export const PIN_TQ = PIN_TS[PIN_N];                                            // release to vertical: a quarter of the swing
const thAt = t => { t = clamp(t, 0, PIN_TQ); let lo = 0, hi = PIN_N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (PIN_TS[m] <= t) lo = m; else hi = m; } return (lo + (t - PIN_TS[lo]) / Math.max(PIN_TS[hi] - PIN_TS[lo], 1e-9)) * Math.PI / 2 / PIN_N; };
// the swing: horizontal to horizontal and back, with no friction, so it never stops; one full swing per run
export const pinTh = u => { const t = 4 * PIN_TQ * u; return t < PIN_TQ ? thAt(t) : t < 2 * PIN_TQ ? Math.PI - thAt(2 * PIN_TQ - t) : t < 3 * PIN_TQ ? Math.PI - thAt(t - 2 * PIN_TQ) : thAt(4 * PIN_TQ - t); };
export const pinDir = u => { const q = Math.floor(4 * frac(u)); return q === 0 || q === 1 ? 1 : -1; };   // +1 swinging down-and-on

// ---------- 6.4 general plane motion: a 10 kg disk, r = 0.3 m, rolling down a 30° slope ----------
export const DK = { m: 10, r: 0.3, deg: 30, L: 4 };
export const S30 = Math.sin(rad(DK.deg)), C30 = Math.cos(rad(DK.deg));
export const A_DK = 2 / 3 * G * S30;                                           // 3.27 m/s²
export const AL_DK = A_DK / DK.r;                                              // 10.9 rad/s²
export const F_DK = DK.m * G * S30 / 3, N_DK = DK.m * G * C30;                 // 16.35 N up the slope; 84.96 N
export const MU_DK = Math.tan(rad(DK.deg)) / 3;                                 // 0.192: less friction than this and it slips
// with μ_k = 0.1 it slips: a_G = g(sin θ − μ cos θ), α = μ N r / (½ m r²)
export const MU_SL = 0.1, A_SL = G * (S30 - MU_SL * C30), AL_SL = MU_SL * N_DK * DK.r / (0.5 * DK.m * DK.r ** 2);   // 4.06 m/s², 5.66 rad/s²
export const dkT = u => Math.sqrt(2 * DK.L / A_DK) * clamp((u - 0.06) / 0.84, 0, 1);

// ---------- 6.6 angular impulse: a 0.2 kg ball at 10 m/s hits the hanging rod's end and sticks ----------
export const HIT = { m: 0.2, v: 10 };
export const H_HIT = HIT.m * HIT.v * ROD.L;                                    // 2.4 kg·m²/s about the pin
export const I_HIT = I_END + HIT.m * ROD.L ** 2;                                // 1.728 kg·m²
export const W_HIT = H_HIT / I_HIT;                                            // 1.389 rad/s
export const MGD = ROD.m * G * ROD.L / 2 + HIT.m * G * ROD.L;                  // 20.01 N·m per unit (1 − cos φ)
export const PHI_HIT = Math.acos(1 - 0.5 * I_HIT * W_HIT ** 2 / MGD);          // 23.6°: how far it swings up
export const P_HIT = 2 * Math.PI * Math.sqrt(I_HIT / MGD);                      // 1.85 s for a small swing
export const X_PERC = 2 * ROD.L / 3;                                            // 0.8 m: hit here and the pin feels nothing
// the pin's impulse along the strike: the rod and ball's momentum after, minus the ball's before
export const J_PIN = (ROD.m * ROD.L / 2 + HIT.m * ROD.L) * W_HIT - HIT.m * HIT.v;   // 0.83 N·s
export const HIT_U = 0.3;                                                      // fraction of the run at the hit
export const strikeTh = u => u < HIT_U ? 0 : PHI_HIT * Math.sin(2 * Math.PI * (u - HIT_U) * RUN.strike * 0.6 / P_HIT) * (1 - smooth(0.9, 0.99, u));
