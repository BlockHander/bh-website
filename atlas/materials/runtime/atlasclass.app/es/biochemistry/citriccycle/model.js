// Citric acid cycle model: every number the pages quote and the figure draws. Pure functions of one clock (seconds);
// every loop closes on its run.
// Sources: ΔG°′ of each step: Berg, Biochemistry (8th ed.), Table 17.2 (aconitase in two parts, +8.4 and −2.1);
// pyruvate dehydrogenase ΔG°′ −33.4 kJ/mol and the β-oxidation yield of palmitate: Lehninger, Principles of
// Biochemistry (8th ed.), ch. 16–17; P/O ratios 2.5 (NADH) and 1.5 (FADH₂), as there.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 5.1 pyruvate dehydrogenase ----------
export const PDH = { dG0: -33.4, run: 8 };
export const COFACTORS = [["TPP (pirofosfato de tiamina)", "tiamina, B₁", 'E1'], ['lipoate', '', 'E2'], ["coenzima A", "pantotenato, B₅", 'E2'], ['FAD', "riboflavina, B₂", 'E3'], ['NAD⁺', "niacina, B₃", 'E3']];
// the pyruvate's carboxyl leaves as CO₂ (0.25–0.5), the acetyl moves onto CoA (0.5–0.8), all back at the end
export const pdhU = c => frac(c / PDH.run);

// ---------- 5.2 the eight steps ----------
// [intermediate, carbons, enzyme of the step that makes the next one, ΔG°′ (kJ/mol), what the step releases]
export const CYCLE = [
  ['oxaloacetate', 4, "citrato sintasa", -31.4, "entra acetil-CoA"],
  ['citrate', 6, 'aconitase', 8.4 - 2.1, ''],
  ['isocitrate', 6, "isocitrato deshidrogenasa", -8.4, "NADH, CO₂"],
  ['α-ketoglutarate', 5, "complejo de la α-cetoglutarato deshidrogenasa", -30.1, "NADH, CO₂"],
  ['succinyl-CoA', 4, "succinil-CoA sintetasa", -3.3, "GTP (o ATP)"],
  ['succinate', 4, "succinato deshidrogenasa", 0, 'FADH₂'],
  ['fumarate', 4, 'fumarase', -3.8, ''],
  ['malate', 4, "malato deshidrogenasa", 29.7, 'NADH'],
];
export const sumDG0 = CYCLE.reduce((a, s) => a + s[3], 0);         // −41.0 kJ/mol
export const YIELD = { nadh: 3, fadh2: 1, gtp: 1, co2: 2 };         // per acetyl-CoA
export const PO = { nadh: 2.5, fadh2: 1.5 };                         // ATP per pair of electrons to O₂
export const atpPerAcetyl = YIELD.nadh * PO.nadh + YIELD.fadh2 * PO.fadh2 + YIELD.gtp;   // 10
export const CYC = { dt: 1.5, hold: 0 };
export const CYC_RUN = CYCLE.length * CYC.dt;                        // 12 s: one turn
export const cycAt = c => (c % CYC_RUN) / CYC.dt;                    // 0–8: which step, and how far through it
export const CONTROL = [0, 2, 3];                                   // the regulated steps: citrate synthase, IDH, α-KGDH

// ---------- 5.6 fatty acids feed the cycle ----------
export const PALM = { n: 16, step: 1.6, hold: 2.8 };
export const rounds = PALM.n / 2 - 1;                               // 7 rounds of β-oxidation
export const PALM_RUN = rounds * PALM.step + PALM.hold;             // 14 s
export const palmDone = c => Math.min(Math.floor((c % PALM_RUN) / PALM.step), rounds);
export const palmU = c => { const t = (c % PALM_RUN) / PALM.step; return t >= rounds ? 1 : frac(t); };
export const ACTIVATION = 2;                                         // ATP equivalents to make palmitoyl-CoA (ATP → AMP)
export const palmATP = rounds * PO.fadh2 + rounds * PO.nadh + (rounds + 1) * atpPerAcetyl - ACTIVATION;   // 106
