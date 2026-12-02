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
  { key: 'benzene', name: 'benzene', group: "芳香環", atoms: [0, 1, 2, 3, 4, 5], formula: 'C₆H₅–' },
  { key: 'chloroethane', name: 'chloroethane', group: "ハロゲン化アルキル", atoms: [2], formula: 'C–X' },
  { key: 'ethanol', name: 'ethanol', group: 'alcohol', atoms: [2], formula: 'C–OH' },
  { key: 'ether', name: "ジエチルエーテル", group: 'ether', atoms: [2], formula: 'C–O–C' },
  { key: 'ethylamine', name: 'ethylamine', group: 'amine', atoms: [2], formula: 'C–NH₂' },
  { key: 'acetaldehyde', name: "エタナール（アセトアルデヒド）", group: 'aldehyde', atoms: [1, 2], formula: 'C(=O)H' },
  { key: 'acetone', name: "プロパノン（アセトン）", group: 'ketone', atoms: [1, 3], formula: 'C(=O)C' },
  { key: 'aceticacid', name: "エタン酸（酢酸）", group: "カルボン酸", atoms: [1, 2, 3], formula: 'C(=O)OH' },
  { key: 'methylacetate', name: "エタン酸メチル", group: 'ester', atoms: [1, 2, 3], formula: 'C(=O)O–C' },
  { key: 'acetamide', name: "エタンアミド", group: 'amide', atoms: [1, 2, 3], formula: 'C(=O)N' },
  { key: 'acetonitrile', name: "エタンニトリル", group: 'nitrile', atoms: [1, 2], formula: 'C≡N' },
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
  { key: 'ethene', name: 'ethene', bond: 'C=C', hyb: 'sp²', angle: '120°', shape: "平面三角形", len: 134, E: 614, s: 33, pi: 1 },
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
  { key: 'neopentane', name: "2,2-ジメチルプロパン", f: 'C₅H₁₂', bp: 9.5, M: 72.15, why: "コンパクト：ロンドン力が働く表面積が小さい" },
  { key: 'isopentane', name: "2-メチルブタン", f: 'C₅H₁₂', bp: 27.7, M: 72.15, why: "枝が1本" },
  { key: 'pentane', name: 'pentane', f: 'C₅H₁₂', bp: 36.0, M: 72.15, why: "長い鎖：接触が最も多い" },
  { key: 'ether', name: "ジエチルエーテル", f: 'C₄H₁₀O', bp: 34.6, M: 74.12, why: "極性はあるが O–H がない：分子間の水素結合なし" },
  { key: 'butanol', name: "1-ブタノール", f: 'C₄H₁₀O', bp: 117.7, M: 74.12, why: "O–H：水素結合" },
];
export const BPS = { hold: 2.6, move: 0.9 };
export const bpAt = c => steps(c, BP.length, BPS.hold, BPS.move);
export const bpNow = c => { const { i, j, u } = bpAt(c); return BP[u < 0.5 ? i : j]; };

export const STILL = { groups: 9.2, draw: 6, hyb: 1.2, res: 1.6, ims: 15.0 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
