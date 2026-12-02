// Amino acids and proteins model: every number the pages quote and the figure draws. Pure data and functions; each
// scene of the figure reads one clock (seconds) through the helpers below, and every loop closes on its run.
// Sources: pKa values and the α-helix/β-sheet geometry as tabulated in Lehninger, Principles of Biochemistry
// (Nelson and Cox, 8th ed., Table 3-1, Fig. 4-4); peptide bond lengths, Lehninger Fig. 4-2.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 1.1 the amino acid: alanine and its mirror image ----------
export const ALA = { run: 16 };                          // one slow turn of the pair
export const RESIDUE = 110;                              // Da, average mass of a residue in a protein
export const STANDARD = 20;

// ---------- 1.2 acids and bases: glycine titrated with OH⁻ ----------
export const GLY = { pKa1: 2.34, pKa2: 9.60, run: 18 };
export const pI = (GLY.pKa1 + GLY.pKa2) / 2;             // 5.97
// pH after adding e equivalents of OH⁻ to fully protonated glycine (0 ≤ e ≤ 2), from the two Henderson–Hasselbalch
// buffers; ponytail: the ends (e near 0 or 2) are clamped, as the textbook curve is drawn between pH 1 and 12.5
export function titrPH(e) {
  const t = Math.min(Math.max(e, 0.004), 1.996);
  if (t < 1) return Math.max(GLY.pKa1 + Math.log10(t / (1 - t)), 1);
  if (t > 1) return Math.min(GLY.pKa2 + Math.log10((t - 1) / (2 - t)), 12.5);
  return pI;
}
// e as the clock sweeps 0 → 2 → 0
export const titrE = c => sweep(c, 0, 2, GLY.run);
// fraction of glycine in each form at a pH: [cation ⁺H₃N–CH₂–COOH, zwitterion, anion H₂N–CH₂–COO⁻]
export function glyForms(pH) {
  const a = 10 ** (pH - GLY.pKa1), b = 10 ** (pH - GLY.pKa2);
  const z = 1 + a + a * b;
  return [1 / z, a / z, a * b / z];
}
export const hh = (pKa, ratio) => pKa + Math.log10(ratio);         // pH = pKa + log([A⁻]/[HA])

// ---------- 1.3 twenty side chains: class, one-letter code, side-chain pKa where it ionizes ----------
// classes: N nonpolar, A aromatic, P polar uncharged, − negatively charged (acidic), + positively charged (basic)
export const AMINO = [
  ["Gly", 'G', 'N'], ["Ala", 'A', 'N'], ["Pro", 'P', 'N'], ["Val", 'V', 'N'], ["Leu", 'L', 'N'], ["Ile", 'I', 'N'], ["Met", 'M', 'N'],
  ["Phe", 'F', 'A'], ["Tyr", 'Y', 'A', 10.07], ["Trp", 'W', 'A'],
  ["Ser", 'S', 'P'], ["Thr", 'T', 'P'], ["Cys", 'C', 'P', 8.18], ["Asn", 'N', 'P'], ["Gln", 'Q', 'P'],
  ["Lys", 'K', '+', 10.53], ["Arg", 'R', '+', 12.48], ['His', 'H', '+', 6.00],
  ['Asp', 'D', '−', 3.65], ["Glu", 'E', '−', 4.25],
];
export const CLASSES = [
  { k: 'N', name: "không phân cực, mạch thẳng (aliphatic)", pal: 'dark' }, { k: 'A', name: "thơm", pal: 'ink' },
  { k: 'P', name: "phân cực, không tích điện", pal: 'paper' }, { k: '+', name: "tích điện dương", pal: 'blue' }, { k: '−', name: "tích điện âm", pal: 'red' },
];
export const SIDE = { step: 2, run: 10 };                // s per class lit; five classes
export const sideClass = c => Math.floor((c % SIDE.run) / SIDE.step);
// charge on a side chain at a pH: acids lose H⁺ above their pKa, bases lose it too
export const sideCharge = ([, , k, pKa], pH) => k === '−' ? -1 / (1 + 10 ** (pKa - pH)) : k === '+' ? 1 / (1 + 10 ** (pH - pKa)) : 0;
export const PH_CELL = 7.4;

// ---------- 1.4 the peptide bond ----------
export const BOND = { CN: 1.32, single: 1.49, double: 1.27, run: 12 };   // Å
export const ANGLES = { helix: [-57, -47], sheet: [-139, 135] };        // (φ, ψ), degrees: right-handed α-helix, antiparallel β-sheet
// the two free turns, swept from a β-strand's (φ, ψ) to an α-helix's and back
export const phiPsi = c => [sweep(c, ANGLES.sheet[0], ANGLES.helix[0], BOND.run), sweep(c, ANGLES.sheet[1], ANGLES.helix[1], BOND.run)];

// ---------- 1.5 helices and sheets ----------
export const HELIX = { perTurn: 3.6, rise: 1.5, n: 18, run: 18 };     // residues per turn, Å per residue, residues drawn
export const pitch = HELIX.perTurn * HELIX.rise;                         // 5.4 Å
export const SHEET = { rise: 3.5, n: 7 };                                // Å per residue along a strand (about), residues drawn
export const HB_GAP = 4;                                                 // C=O of residue n bonds to N–H of residue n + 4

// ---------- 1.6 folding ----------
export const FOLD = { dGlo: 20, dGhi: 65, run: 16 };                    // kJ/mol: typical stability of a folded protein
export const LEVINTHAL = { n: 100, states: 10, tryS: 1e-13 };           // residues, conformations each, seconds per try
export const levCount = LEVINTHAL.n * Math.log10(LEVINTHAL.states);      // log10 of the number of conformations: 100
export const levYears = levCount + Math.log10(LEVINTHAL.tryS) - Math.log10(3.156e7);   // log10 of the years to try them all
// where the folding chain is on the funnel: 0 unfolded rim → 1 native, held, then let go back to the rim
export const foldU = c => { const t = c % FOLD.run; return t < 11 ? smooth(0, 11, t) : t < 14 ? 1 : 1 - smooth(14, 16, t); };
