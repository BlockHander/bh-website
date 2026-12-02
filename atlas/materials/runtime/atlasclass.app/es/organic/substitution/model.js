// Substitution and elimination model: every number the pages quote and the figure draws. Nucleophile rates with
// CH₃Br are OpenStax Organic Chemistry Table 11.1 (relative to water = 1); the solvent and SN1 factors are from its
// sections 11.3–11.5; the Zaitsev product ratios from 11.7 (2-bromo-2-methylbutane, NaOEt: 70:30) and Brown & Moritani
// (1956, potassium tert-butoxide: 72% of the less substituted alkene); the E2 isotope effect (7.11) from 11.8.
// Energy profiles are schematic: no numbers are drawn on them.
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

// ---------- 5.1 SN2: HO⁻ + CH₃Br → CH₃OH + Br⁻, one step ----------
export const SN2 = { states: ['reactants', "estado de transición", 'products'], hold: 1.4, move: 1.8 };
export const sn2At = c => run(c, 3, SN2.hold, SN2.move);
// schematic profile: reaction coordinate 0 … 2, energy in arbitrary units
export const SN2E = [[0, 1], [1, 4.2], [2, 0.3]];

// ---------- 5.2 what sets the SN2 rate ----------
// nucleophiles with CH₃Br, relative rate (water = 1): OpenStax Table 11.1
export const NUC = [
  { name: "H₂O", html: "H<sub>2</sub>O", rate: 1 }, { name: "CH₃CO₂⁻", html: "CH<sub>3</sub>CO<sub>2</sub><sup>−</sup>", rate: 500 },
  { name: "NH₃", html: "NH<sub>3</sub>", rate: 700 }, { name: 'Cl⁻', html: "Cl<sup>−</sup>", rate: 1000 },
  { name: 'HO⁻', html: "HO<sup>−</sup>", rate: 10000 }, { name: "CH₃O⁻", html: "CH<sub>3</sub>O<sup>−</sup>", rate: 25000 },
  { name: 'I⁻', html: "I<sup>−</sup>", rate: 100000 }, { name: "⁻CN", html: "<sup>−</sup>CN", rate: 125000 }, { name: "HS⁻", html: "HS<sup>−</sup>", rate: 125000 },
];
// the substrates, least hindered first: order only (methyl ≫ primary > secondary ≫ tertiary, which does not react)
export const SUBS = [
  { key: 'bromomethane', name: "CH₃Br", kind: 'methyl', C: 0, Br: 1 },
  { key: 'bromoethane', name: "CH₃CH₂Br", kind: 'primary', C: 1, Br: 2 },
  { key: 'bromopropane', name: "(CH₃)₂CHBr", kind: 'secondary', C: 1, Br: 3 },
  { key: 'tbubr', name: "(CH₃)₃CBr", kind: 'tertiary', C: 1, Br: 4 },
];
export const SOLVENT = { aprotic: 200000 };   // azide + 1-bromobutane, methanol → HMPA
export const STERIC = { hold: 2.4, move: 0.8 };
export const stericAt = c => steps(c, SUBS.length, STERIC.hold, STERIC.move);

// ---------- 5.3 SN1: (CH₃)₃CBr + H₂O, two steps through a carbocation ----------
export const SN1 = { states: ["bromuro de terc-butilo", 'ionizing', 'carbocation', "se adiciona el agua"], hold: 1.3, move: 1.7 };
export const sn1At = c => run(c, 4, SN1.hold, SN1.move);
export const SN1E = [[0, 1], [1, 4.6], [2, 3.0], [2.55, 3.6], [3, 0.6]];
export const SN1_FACTOR = { vsMethyl: 1e6, solvent: 1e5 };   // > 1 million × CH₃Br (with water); ethanol → water ×100,000

// ---------- 5.4 carbocations ----------
export const CATIONS = [
  { key: 'mecat', name: 'methyl', html: "CH<sub>3</sub><sup>+</sup>", alkyls: 0, C: 0 },
  { key: 'etcat', name: 'primary', html: "CH<sub>3</sub>CH<sub>2</sub><sup>+</sup>", alkyls: 1, C: 1 },
  { key: 'propcat', name: 'secondary', html: "(CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup>", alkyls: 2, C: 1 },
  { key: 'tbucat', name: 'tertiary', html: "(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>", alkyls: 3, C: 1 },
];
export const CAT = { hold: 2.4, move: 0.9 };
export const catAt = c => steps(c, CATIONS.length, CAT.hold, CAT.move);
// C–H bonds next to the cationic carbon: each can line up with the empty p orbital (hyperconjugation)
export const neighborCH = n => 3 * n;

// ---------- 5.5 E2: HO⁻ + CH₃CH₂Br → CH₂=CH₂ + H₂O + Br⁻ ----------
export const E2 = { states: ['anti-periplanar', "estado de transición", 'alkene'], hold: 1.4, move: 1.8, kie: 7.11 };
export const e2At = c => run(c, 3, E2.hold, E2.move);
// 2-bromo-2-methylbutane: % of each alkene
export const ZAITSEV = { ethoxide: { more: 70, less: 30 }, tbutoxide: { more: 28, less: 72 } };

// ---------- 5.6 E1: (CH₃)₃C⁺ + H₂O → (CH₃)₂C=CH₂ + H₃O⁺ ----------
export const E1 = { states: ['carbocation', "sale el protón", 'alkene'], hold: 1.4, move: 1.8 };
export const e1At = c => run(c, 3, E1.hold, E1.move);

export const STILL = { sn2: 3.9, steric: 10.1, sn1: 6.6, cation: 10.9, e2: 3.9, e1: 3.9 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
