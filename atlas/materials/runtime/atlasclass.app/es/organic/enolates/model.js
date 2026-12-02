// Enols and enolates model: every number the pages quote and the figure draws. Enol content (cyclohexanone about
// 0.0001%, 2,4-pentanedione 76%) is OpenStax Organic Chemistry 22.1; α-hydrogen pKa values (2,4-pentanedione 9, ethyl
// acetoacetate 11, diethyl malonate 13, acetaldehyde 17, acetone 19.3, ethyl acetate 25, diisopropylamine 36) are
// OpenStax 22.5; water 15.7 and ethanol 16 as in chapter 2. Aldol equilibria are described only qualitatively.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// hold, move to the other state, hold, move back
export const swing = (c, hold, move) => { const T = 2 * (hold + move), t = ((c % T) + T) % T;
  if (t < hold) return 0; if (t < hold + move) return smooth((t - hold) / move);
  if (t < 2 * hold + move) return 1; return 1 - smooth((t - 2 * hold - move) / move); };

// ---------- 11.1 keto–enol tautomerism ----------
export const ENOL = [
  { name: "ciclohexanona", pct: 0.0001 },
  { name: "2,4-pentanodiona", pct: 76 },
];
export const TA = { hold: 1.6, move: 1.8, states: ["forma ceto (acetona)", "forma enol (propen-2-ol)"] };
export const taAt = c => swing(c, TA.hold, TA.move);

// ---------- 11.2 α-hydrogen acidity ----------
export const PKA = [
  { name: "2,4-pentanodiona", short: 'diketone', pKa: 9, two: true },
  { name: "acetoacetato de etilo", short: "cetoéster", pKa: 11, two: true },
  { name: "malonato de dietilo", short: 'malonate', pKa: 13, two: true },
  { name: "acetaldehído", short: 'aldehyde', pKa: 17 },
  { name: "acetona", short: 'ketone', pKa: 19.3 },
  { name: "acetato de etilo", short: 'ester', pKa: 25 },
];
export const BASES = { water: 15.7, ethanol: 16, diisopropylamine: 36 };
export const PK = { hold: 2.2, move: 0.8 };
export const pkAt = c => steps(c, PKA.length, PK.hold, PK.move);
// fraction of a carbonyl compound deprotonated at equilibrium by a base whose conjugate acid has pKa b (1:1)
export const Keq = (pKa, b) => 10 ** (b - pKa);
export const EN = { run: 6 };

// ---------- 11.4 the aldol: 2 CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO + H₂O ----------
export const AL = { states: ["dos acetaldehídos", "el aldol, 3-hidroxibutanal", "deshidratado: but-2-enal"], hold: 2.2, move: 0.9 };
export const alAt = c => steps(c, 3, AL.hold, AL.move);

// ---------- 11.5 1,3-dicarbonyls ----------
export const CL = { run: 6 };

export const STILL = { taut: 0, acid: 0.4, aldol: 0.4, claisen: 1.5 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
