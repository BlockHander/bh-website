// Enzymes model: every number the pages quote and the figure draws. Pure functions of one clock (seconds); every
// loop closes on its run. The enzyme in the figures is hypothetical (its Km, Vmax and barriers are chosen to read
// clearly); the turnover numbers of real enzymes are from Lehninger, Principles of Biochemistry (8th ed.), Table 6-7.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 3.1 lowering the barrier ----------
export const R = 8.314e-3, T = 298;                    // kJ/(mol·K), K
export const RT = R * T;                               // 2.48 kJ/mol
export const BAR = { uncat: 80, cat: 45, dG: -20, run: 10 };   // kJ/mol (hypothetical reaction), s per pass
export const speedup = ddG => Math.exp(ddG / RT);
export const perTenfold = RT * Math.LN10;              // kJ/mol of barrier per factor of 10 in rate: 5.7
// free energy along the reaction coordinate x (0–10): a smooth fall from 0 to ΔG with one hump peaking at Ea
const base = x => BAR.dG * smooth(3, 7, x);
export const G = (x, Ea) => base(x) + (Ea - base(5)) * Math.exp(-(((x - 5) / 1.5) ** 2));
export const barX = c => sweep(c, 0, 10, BAR.run);   // over and back: the enzyme speeds the reverse reaction too

// ---------- 3.2 Michaelis–Menten ----------
export const MM = { Vmax: 50, Km: 4, max: 50, run: 14 };       // µM/s, µM, µM
export const v = (S, Vmax = MM.Vmax, Km = MM.Km) => Vmax * S / (Km + S);
export const sNow = c => sweep(c, 0, MM.max, MM.run);

// ---------- 3.3 turnover ----------
export const KCAT = [                                    // s⁻¹, Lehninger Table 6-7
  ['catalase', 'H₂O₂', 4e7], ["कार्बोनिक ऐनहाइड्रेज़", 'HCO₃⁻', 4e5], ['acetylcholinesterase', 'acetylcholine', 1.4e4],
  ['β-lactamase', 'benzylpenicillin', 2e3], ['fumarase', 'fumarate', 8e2], ["RecA प्रोटीन (एक ATPase)", 'ATP', 0.5],
];
export const ES = { step: 2, run: 8, n: 3 };             // s per turnover in the figure; three substrates in flight
export const DIFFUSION = [1e8, 1e9];                     // M⁻¹ s⁻¹: the diffusion limit for kcat/Km
export const E_TOTAL = 0.01;                             // µM of enzyme in the worked example
export const kcat = MM.Vmax / E_TOTAL;                   // s⁻¹

// ---------- 3.4 and 3.5 Lineweaver–Burk, and inhibitors ----------
export const LB = { run: 12, aMax: 2 };                  // α and α′ sweep 1 → 2 → 1
export const alphaNow = c => sweep(c, 1, LB.aMax, LB.run);
// 1/v against 1/[S]: none, competitive (slope × α), uncompetitive (intercept × α′)
export const lb = (x, a = 1, a2 = 1) => (a * MM.Km * x + a2) / MM.Vmax;
export const KI = 10;                                    // µM, the worked example's inhibitor constant

// ---------- 3.6 allosteric enzymes ----------
export const ALLO = { n: 2.5, K: 6, act: 3, inh: 10, run: 12, max: 20 };   // Hill-type rate law; K0.5 in mM (hypothetical)
export const vAllo = (S, K = ALLO.K) => S ** ALLO.n / (S ** ALLO.n + K ** ALLO.n);
export const kNow = c => sweep(c, ALLO.act, ALLO.inh, ALLO.run);
