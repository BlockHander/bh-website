// Acids and bases model: every number the pages quote and the figure draws. pKa values in water, 25 °C; the very
// weak acids (pKa above 20) and the strong ones (below 0) are textbook estimates (Klein, Evans tables), good to a unit
// or two, since water cannot measure them. Measured: acetic 4.76, chloroacetic 2.86, dichloroacetic 1.35,
// trichloroacetic 0.66, phenol 9.95, HF 3.17 (Wikipedia, Nov 2026).
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

export const PKA = {
  HI: -10, HBr: -9, HCl: -7, H3O: -1.7, HF: 3.2, acetic: 4.76, clacetic: 2.86, cl2acetic: 1.35, cl3acetic: 0.66, benzoic: 4.20,
  phenol: 10.0, water: 15.7, ethanol: 16, acetone: 19.2, ethyne: 25, NH3: 38, ethene: 44, ethane: 50, CH4: 50,
};
// K for HA + B⁻ ⇌ A⁻ + HB: the acid on the left against the acid on the right
export const logK = (left, right) => PKA[right] - PKA[left];

// ---------- 2.1 a proton handed over: acetic acid + hydroxide ----------
export const XFER = { run: 12 };
// 0: hydroxide far; 1: proton on hydroxide (acetate + water); out and back once a run
export function xferU(c) {
  const t = ((c % XFER.run) + XFER.run) % XFER.run / XFER.run;
  return { come: smooth(t / 0.25), hop: smooth((t - 0.32) / 0.16) * (1 - smooth((t - 0.75) / 0.16)), go: smooth((t - 0.9) / 0.1) };
}

// ---------- 2.2 the pKa ladder and which way an equilibrium lies ----------
export const PAIRS = [
  { left: 'acetic', right: 'water', eq: "CH₃COOH + OH⁻ ⇌ CH₃COO⁻ + H₂O" },
  { left: 'ethyne', right: 'NH3', eq: "HC≡CH + NH₂⁻ ⇌ HC≡C⁻ + NH₃" },
  { left: 'phenol', right: 'ethanol', eq: "C₆H₅OH + CH₃CH₂O⁻ ⇌ C₆H₅O⁻ + CH₃CH₂OH" },
  { left: 'water', right: 'ethyne', eq: "H₂O + HC≡C⁻ ⇌ OH⁻ + HC≡CH" },
];
export const LADDER = ['HCl', 'H3O', 'acetic', 'phenol', 'water', 'ethanol', 'acetone', 'ethyne', 'NH3', 'CH4'];
export const NAME = { HI: 'HI', HBr: 'HBr', HCl: 'HCl', H3O: 'H₃O⁺', HF: 'HF', acetic: 'CH₃COOH', clacetic: 'ClCH₂COOH', cl2acetic: 'Cl₂CHCOOH', cl3acetic: 'Cl₃CCOOH',
  benzoic: 'C₆H₅COOH', phenol: 'C₆H₅OH', water: 'H₂O', ethanol: 'CH₃CH₂OH', acetone: 'CH₃COCH₃', ethyne: 'HC≡CH', NH3: 'NH₃', ethene: 'H₂C=CH₂', ethane: 'CH₃CH₃', CH4: 'CH₄' };
export const PAIR = { hold: 3.0, move: 1.0 };
export const pairAt = c => steps(c, PAIRS.length, PAIR.hold, PAIR.move);
export const pairNow = c => { const { i, j, u } = pairAt(c); return PAIRS[u < 0.5 ? i : j]; };

// ---------- 2.3 the atom bearing the charge: across row 2, down group 17 ----------
export const ROW = [
  { k: 'CH4', base: 'CH₃⁻', el: 'C', EN: 2.55 }, { k: 'NH3', base: 'NH₂⁻', el: 'N', EN: 3.04 },
  { k: 'water', base: 'HO⁻', el: 'O', EN: 3.44 }, { k: 'HF', base: 'F⁻', el: 'F', EN: 3.98 },
];
export const GROUP = [
  { k: 'HF', base: 'F⁻', el: 'F', r: 133 }, { k: 'HCl', base: 'Cl⁻', el: 'Cl', r: 181 },
  { k: 'HBr', base: 'Br⁻', el: "Br", r: 196 }, { k: 'HI', base: 'I⁻', el: 'I', r: 220 },
];   // ionic radii, pm
export const ARIO = [...ROW, ...GROUP.slice(1)];
export const ARIOS = { hold: 2.2, move: 0.8 };
export const arioAt = c => steps(c, ARIO.length, ARIOS.hold, ARIOS.move);
export const arioNow = c => { const { i, j, u } = arioAt(c); return ARIO[u < 0.5 ? i : j]; };

// ---------- 2.4 resonance: where the conjugate base's charge sits ----------
// share of the −1 charge on each atom drawn (a picture of the resonance structures, not a computed charge)
export const RESO = [
  { key: 'ethoxide', acid: 'ethanol', name: 'ethoxide', share: { 2: 1 } },
  { key: 'phenoxide', acid: 'phenol', name: 'phenoxide', share: { 0: 0.4, 2: 0.2, 6: 0.2, 4: 0.2 } },   // O, two ortho, para
  { key: 'acetate', acid: 'acetic', name: 'acetate', share: { 2: 0.5, 3: 0.5 } },
];
export const PULSE = { run: 4 };
export const pulse = c => 0.85 + 0.15 * Math.cos(TAU * c / PULSE.run);

// ---------- 2.5 induction: chlorines on acetic acid; and the orbital ----------
export const INDUCT = [
  { key: 'aceticacid', k: 'acetic', n: 0 }, { key: 'clacetic', k: 'clacetic', n: 1 }, { key: 'cl2acetic', k: 'cl2acetic', n: 2 }, { key: 'cl3acetic', k: 'cl3acetic', n: 3 },
];
export const IND = { hold: 2.6, move: 0.9 };
export const indAt = c => steps(c, INDUCT.length, IND.hold, IND.move);
export const indNow = c => { const { i, j, u } = indAt(c); return INDUCT[u < 0.5 ? i : j]; };
export const ORBITAL = [{ k: 'ethane', hyb: 'sp³', s: 25 }, { k: 'ethene', hyb: 'sp²', s: 33 }, { k: 'ethyne', hyb: 'sp', s: 50 }];

// ---------- 2.6 Lewis acids: BF₃ takes ammonia's lone pair ----------
export const LEWIS = { run: 10 };
export const lewisU = c => smooth(sweep(c, -0.3, 1.3, LEWIS.run));
export const BN = { far: 2.6 };   // Å the ammonia starts beyond its bonded place

export const STILL = { transfer: 3.6, scale: 1.0, ario: 6.4, reso: 0, induct: 10.5, lewis: 4.6 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
