// Strengthening and failure: every number the pages quote and the figure draws. Slip systems, the Schmid example and
// the cold-work example follow introductory texts (Callister, Chapters 7–8); fracture toughness values are typical
// room-temperature plane-strain values from the same tables. The Hall–Petch constants, the Charpy, fatigue and creep
// curves are hypothetical, built from the named constants here and labelled so on the pages.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
const DEG = Math.PI / 180;

export const RUN = { crack: 14, slip: 16, hp: 14, cold: 16, anneal: 18, kic: 14, charpy: 12, fatigue: 16, creep: 18 };
export const STILL = { crack: 7, slip: 10, hp: 9, cold: 9, anneal: 6.5, kic: 6, charpy: 4.5, fatigue: 8, creep: 12 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 4.1 slip systems ----------
export const SLIP = [
  ['FCC', "Cu, Al, Ni, Ag, Au", '{111}', '⟨110⟩', 12],
  ['BCC', "α-Fe, W, Mo", '{110}', '⟨111⟩', 12],
  ['HCP', "Cd, Zn, Mg, Ti", '{0001}', '⟨112̄0⟩', 3],
];
// the figure: a single-crystal cylinder whose slices slide along a plane tilted at SLIP_TILT from the axis
export const SLIP_TILT = 45;
export const slipAt = u => ss(0.1, 0.6, u) - ss(0.82, 0.96, u);

// ---------- 4.2 resolved shear stress τ_R = σ cos φ cos λ (Callister, Example 7.1) ----------
// a BCC iron crystal pulled along [010]; slip on (110) in the [1̄11] direction; τ_crss = 30 MPa
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len3 = a => Math.sqrt(dot3(a, a));
export const cosBetween = (a, b) => dot3(a, b) / (len3(a) * len3(b));
export const SCH = { load: [0, 1, 0], plane: [1, 1, 0], dir: [-1, 1, 1], sigma: 52, crss: 30 };
export const COS_PHI = cosBetween(SCH.load, SCH.plane), COS_LAM = cosBetween(SCH.load, SCH.dir);
export const PHI = Math.acos(COS_PHI) / DEG, LAM = Math.acos(COS_LAM) / DEG;
export const SCHMID = COS_PHI * COS_LAM;
export const TAU_R = SCH.sigma * SCHMID;
export const SIGMA_Y = SCH.crss / SCHMID;
// the largest Schmid factor any orientation can have: φ = λ = 45°
export const SCHMID_MAX = Math.cos(45 * DEG) ** 2;

// ---------- 4.3 grain size: σ_y = σ₀ + k_y d^(−1/2) (hypothetical brass) ----------
export const HP = { s0: 70, ky: 0.74 };                       // MPa, MPa·m^½
export const hallPetch = d => HP.s0 + HP.ky / Math.sqrt(d);   // d in m
export const HP_D = [100e-6, 10e-6];                          // two grain sizes compared
export const hpDinv = u => sweep(u, 60, 450);                 // d^(−1/2), m^(−½), over the loop

// ---------- 4.4 strain hardening: percent cold work ----------
export const CW = { d0: 15.2, dd: 12.2 };                     // mm: a copper rod drawn to a smaller diameter
export const pctCW = (d0, dd) => (d0 * d0 - dd * dd) / (d0 * d0) * 100;
export const CW_PCT = pctCW(CW.d0, CW.dd);
// dislocation densities: annealed and heavily cold-worked metal (orders of magnitude, mm of line per mm³)
export const RHO = { annealed: 1e5, worked: 1e10 };
export const coldAt = u => ss(0.08, 0.7, u) - ss(0.88, 0.97, u);

// ---------- 4.5 recrystallization ----------
export const TRX = [['lead', -4, 327], ['copper', 120, 1085], ['nickel', 370, 1455], ['iron', 450, 1538], ['tungsten', 1200, 3410]];   // [metal, T_R °C, T_m °C]
export const annealAt = u => ({ recrys: ss(0.15, 0.55, u) - ss(0.92, 0.99, u), grow: ss(0.6, 0.85, u) - ss(0.92, 0.99, u) });

// ---------- 4.6 stress concentration: σ_m = 2σ₀ (a/ρ_t)^½ ----------
export const GRIF = { a: 0.5, rho: 0.002, s0: 100 };          // mm, mm, MPa (hypothetical surface crack)
export const KT = 2 * Math.sqrt(GRIF.a / GRIF.rho);
export const SIGMA_TIP = GRIF.s0 * KT;

// ---------- 4.7 fracture toughness: K_c = Yσ√(πa) ----------
export const KIC = [["Al मिश्रधातु 7075-T651", '24'], ["इस्पात 4340, 260 °C पर पायन किया हुआ", '50'], ["ऐलुमिनियम ऑक्साइड", '2.7–5.0'], ["सोडा-चूना काँच", '0.7–0.8'], ['concrete', '0.2–1.4'], ["PMMA (ऐक्रिलिक)", '0.7–1.6']];
export const KX = { Kic: 26, sy: 495, frac: 0.45, Y: 1 };   // a hypothetical aluminum alloy plate
KX.s = KX.frac * KX.sy;
export const critA = (K, Y, s) => (K / (Y * s)) ** 2 / Math.PI;   // m
export const KX_A = critA(KX.Kic, KX.Y, KX.s);
export const sigmaC = (K, Y, a) => K / (Y * Math.sqrt(Math.PI * a));
export const kicA = u => sweep(u, 1e-3, 12e-3);

// ---------- 4.8 impact: the Charpy pendulum, and a ductile-to-brittle transition ----------
export const CHARPY = { m: 22.5, L: 0.8, h0: 1.5, g: 9.81 };                 // hypothetical pendulum: kg, m (arm), m (drop height)
export const charpyE = (h0, hf) => CHARPY.m * CHARPY.g * (h0 - hf);          // J
export const CH_HF = 0.9;                                                     // the rise after breaking one specimen (m)
export const CH_E = charpyE(CHARPY.h0, CH_HF);
// hypothetical transition curves (J against °C): a BCC low-carbon steel, and an FCC alloy with none
export const dbtt = tc => 20 + 160 / (1 + Math.exp(-(tc + 10) / 12));
export const fccImpact = tc => 110 - 0.05 * tc;
export const charpyAt = u => { const a = u < 0.5 ? -1 + 2 * ss(0.05, 0.4, u) : 1 - 2 * ss(0.55, 0.95, u); return { swing: a, broken: u > 0.25 && u < 0.9 }; };

// ---------- 4.9 fatigue ----------
export const FAT = { smax: 200, smin: -60 };                 // MPa, a hypothetical cycle
FAT.sm = (FAT.smax + FAT.smin) / 2; FAT.sr = FAT.smax - FAT.smin; FAT.sa = FAT.sr / 2; FAT.R = FAT.smin / FAT.smax;
// hypothetical S–N curves: steel levels off at an endurance limit; aluminum keeps falling (Basquin S = A N^b)
export const SN = { steel: { A: 1200, b: -0.1, limit: 290 }, al: { A: 900, b: -0.1 } };
export const snSteel = N => Math.max(SN.steel.limit, SN.steel.A * N ** SN.steel.b);
export const snAl = N => SN.al.A * N ** SN.al.b;
export const AL_LIFE = 1e8, AL_S = snAl(AL_LIFE);             // aluminum's fatigue strength at 10⁸ cycles
export const lifeAt = (S, which = 'al') => (S / SN[which].A) ** (1 / SN[which].b);

// ---------- 4.10 creep: strain against time, three stages (hypothetical) ----------
export const CREEP = { e0: 0.02, prim: 0.03, tau: 40, rate: 2.0e-4, tTert: 400, k: 0.012 };   // strain, hours
export const creepE = t => CREEP.e0 + CREEP.prim * (1 - Math.exp(-t / CREEP.tau)) + CREEP.rate * t + (t > CREEP.tTert ? CREEP.k * ((t - CREEP.tTert) / 60) ** 2.5 : 0);
export const CREEP_TF = (() => { let t = CREEP.tTert; while (creepE(t) < 0.25) t += 0.5; return t; })();   // rupture at 25% strain
export const creepT = u => CREEP_TF * ss(0.03, 0.85, u);
