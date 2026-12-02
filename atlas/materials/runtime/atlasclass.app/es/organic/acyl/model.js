// Carboxylic acids and derivatives model: every number the pages quote and the figure draws. pKa values: acetic acid
// 4.76, HCl −7, methanol 15.5, ammonia 38 (as in chapter 2). The reactivity order (acid chloride > anhydride >
// thioester > ester > amide) and the Fischer esterification constant "close to 1" are OpenStax Organic Chemistry 21.2
// and 21.3; acetic acid boils at 118 °C. Energy profiles are schematic.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// a reaction run on the clock: hold at each of n states, move between them, then run back to the start.
// Returns { u (0 … n − 1), lap (how many runs so far) }.
export function run(c, n, hold = 1.4, move = 1.6, back = 1.2) {
  const T = n * hold + (n - 1) * move + back, lap = Math.floor(c / T), t = c - lap * T;
  for (let k = 0; k < n; k++) {
    const s = k * (hold + move);
    if (t < s + hold) return { u: k, lap };
    if (k < n - 1 && t < s + hold + move) return { u: k + smooth((t - s - hold) / move), lap };
  }
  return { u: (n - 1) * (1 - smooth((t - (n * hold + (n - 1) * move)) / back)), lap };
}

// ---------- 10.1 carboxylic acids ----------
export const ACID = { pKa: 4.76, bp: 118, ethanolPKa: 16 };
export const ionized = (pH, pKa = ACID.pKa) => 1 / (1 + 10 ** (pKa - pH));     // fraction as carboxylate

// ---------- 10.2 the reactivity ladder: leaving group and the pKa of its conjugate acid ----------
export const LADDER = [
  { key: 'acetylchloride', name: "cloruro de acetilo", cls: 'acid chloride', lg: 'Cl⁻', acid: 'HCl', pKa: -7, X: 2 },
  { key: 'anhydride', name: "anhídrido acético", cls: 'acid anhydride', lg: 'CH₃CO₂⁻', acid: 'CH₃CO₂H', pKa: 4.76, X: 3 },
  { key: 'methylacetate', name: "acetato de metilo", cls: 'ester', lg: 'CH₃O⁻', acid: 'CH₃OH', pKa: 15.5, X: 3 },
  { key: 'acetamide', name: 'acetamide', cls: 'amide', lg: 'NH₂⁻', acid: 'NH₃', pKa: 38, X: 2 },
];
export const LD = { hold: 2.4, move: 0.9 };
export const ldAt = c => steps(c, LADDER.length, LD.hold, LD.move);

// ---------- 10.3 addition, then elimination: CH₃COCl + CH₃O⁻ → CH₃CO₂CH₃ + Cl⁻ ----------
export const AE = { states: ["cloruro de acetilo + metóxido", "intermediario tetraédrico", "acetato de metilo + cloruro"], hold: 1.4, move: 1.9 };
export const aeAt = c => run(c, 3, AE.hold, AE.move);
export const AEE = [[0, 1.5], [0.5, 3.6], [1, 2.6], [1.5, 3.2], [2, 0.6]];

// ---------- 10.4 Fischer esterification: K close to 1, so excess alcohol drives it ----------
export const FISCHER = { K: 1 };
// fraction of acid turned to ester at equilibrium with n equivalents of alcohol: x² = K(1 − x)(n − x)
export function esterYield(n, K = FISCHER.K) {
  const a = 1 - K, b = K * (1 + n), c = -K * n;
  return Math.abs(a) < 1e-12 ? -c / b : (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
}
export const FI = { run: 14 };
export const nAt = c => 1 + 19 * (1 - Math.cos(2 * Math.PI * c / FI.run)) / 2;

// ---------- 10.5 the amide's resonance ----------
export const AM = { run: 8 };

export const STILL = { tetra: 4.0, dimer: 0, ladder: 0.5, fischer: 3.5, amide: 0 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
