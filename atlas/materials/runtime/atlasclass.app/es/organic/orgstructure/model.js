// Structure and bonding model: every number the pages quote and the figure draws. Pure data and functions of the
// clock (seconds); each scene reads it through the helpers below.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run of n steps, `hold` seconds each with a `move`-second blend into the next: { i, j, u }
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

// ---------- functional groups: the molecule, the group's name, its atoms (heavy-atom indices in geom.js) ----------
export const GROUPS = [
  { key: 'ethene', name: 'ethene', group: 'alkene', atoms: [0, 1], formula: 'C=C' },
  { key: 'benzene', name: 'benzene', group: "anillo aromático", atoms: [0, 1, 2, 3, 4, 5], formula: 'C₆H₅–' },
  { key: 'chloroethane', name: 'chloroethane', group: "haluro de alquilo", atoms: [2], formula: 'C–X' },
  { key: 'ethanol', name: 'ethanol', group: 'alcohol', atoms: [2], formula: 'C–OH' },
  { key: 'ether', name: "éter dietílico", group: 'ether', atoms: [2], formula: 'C–O–C' },
  { key: 'ethylamine', name: 'ethylamine', group: 'amine', atoms: [2], formula: 'C–NH₂' },
  { key: 'acetaldehyde', name: "etanal (acetaldehído)", group: 'aldehyde', atoms: [1, 2], formula: 'C(=O)H' },
  { key: 'acetone', name: "propanona (acetona)", group: 'ketone', atoms: [1, 3], formula: 'C(=O)C' },
  { key: 'aceticacid', name: "ácido etanoico (acético)", group: "ácido carboxílico", atoms: [1, 2, 3], formula: 'C(=O)OH' },
  { key: 'methylacetate', name: "etanoato de metilo", group: 'ester', atoms: [1, 2, 3], formula: 'C(=O)O–C' },
  { key: 'acetamide', name: "etanamida", group: 'amide', atoms: [1, 2, 3], formula: 'C(=O)N' },
  { key: 'acetonitrile', name: "etanonitrilo", group: 'nitrile', atoms: [1, 2], formula: 'C≡N' },
];
export const GRP = { hold: 2.4, move: 1.0 };
export const groupAt = c => steps(c, GROUPS.length, GRP.hold, GRP.move);
export const groupNow = c => { const { i, j, u } = groupAt(c); return GROUPS[u < 0.5 ? i : j]; };

// ---------- 1.1 drawing: pentan-1-ol from ball-and-stick to skeletal and back ----------
export const DRAW = { run: 12 };
// 0: every atom drawn; 1: skeletal (H on carbon and the carbon balls gone, the zigzag left)
export const drawU = c => smooth((sweep(c, -0.35, 1.35, DRAW.run)));
export const PENTANOL = { condensed: 'CH₃CH₂CH₂CH₂CH₂OH', formula: 'C₅H₁₂O', C: 5, H: 12 };

// ---------- 1.2 hybridization: C–C bonds (lengths pm, bond energies kJ/mol; the chemistry book's values) ----------
export const HYB = [
  { key: 'ethane', name: 'ethane', bond: 'C–C', hyb: 'sp³', angle: '109.5°', shape: 'tetrahedral', len: 154, E: 347, s: 25, pi: 0 },
  { key: 'ethene', name: 'ethene', bond: 'C=C', hyb: 'sp²', angle: '120°', shape: "trigonal plana", len: 134, E: 614, s: 33, pi: 1 },
  { key: 'ethyne', name: 'ethyne', bond: 'C≡C', hyb: 'sp', angle: '180°', shape: 'linear', len: 120, E: 839, s: 50, pi: 2 },
];
export const TURN = { run: 10 };
export const ethaneTurn = c => TAU * c / TURN.run;

// ---------- 1.3 formal charge and resonance: acetate ----------
export const VAL = { H: 1, C: 4, N: 5, O: 6 };
export const formal = (el, lone, bonds) => VAL[el] - lone - bonds;   // lone electrons, bonds (shared pairs)
export const FC = { Odouble: formal('O', 4, 2), Osingle: formal('O', 6, 1), C: formal('C', 0, 4), Nammonium: formal('N', 0, 4), Ccation: formal('C', 0, 3) };
export const RES = { hold: 2.6, move: 1.2 };
// structure A (left O double), structure B (right O double), then the hybrid
export const resAt = c => steps(c, 3, RES.hold, RES.move);
// the C–O bond orders [to O2, to O3] at the clock: A [2, 1], B [1, 2], hybrid [1.5, 1.5]
export function coOrders(c) {
  const { i, j, u } = resAt(c), o = k => [[2, 1], [1, 2], [1.5, 1.5]][k];
  return [0, 1].map(b => o(i)[b] + (o(j)[b] - o(i)[b]) * u);
}
export const ACETATE_CO = { single: 143, double: 121, real: 126 };   // pm: C–O in an alcohol, C=O in a ketone; acetate's two equal bonds

// ---------- 1.5 boiling points (°C, 1 atm) ----------
export const BP = [
  { key: 'neopentane', name: "2,2-dimetilpropano", f: 'C₅H₁₂', bp: 9.5, M: 72.15, why: "compacta: poca superficie para las fuerzas de London" },
  { key: 'isopentane', name: "2-metilbutano", f: 'C₅H₁₂', bp: 27.7, M: 72.15, why: "una ramificación" },
  { key: 'pentane', name: 'pentane', f: 'C₅H₁₂', bp: 36.0, M: 72.15, why: "cadena larga: el mayor contacto" },
  { key: 'ether', name: "éter dietílico", f: 'C₄H₁₀O', bp: 34.6, M: 74.12, why: "polar, pero sin O–H: no hay puentes de hidrógeno entre moléculas" },
  { key: 'butanol', name: "butan-1-ol", f: 'C₄H₁₀O', bp: 117.7, M: 74.12, why: "O–H: puentes de hidrógeno" },
];
export const BPS = { hold: 2.6, move: 0.9 };
export const bpAt = c => steps(c, BP.length, BPS.hold, BPS.move);
export const bpNow = c => { const { i, j, u } = bpAt(c); return BP[u < 0.5 ? i : j]; };

export const STILL = { groups: 9.2, draw: 6, hyb: 1.2, res: 1.6, ims: 15.0 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
