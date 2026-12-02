// Alkanes and cycloalkanes model: every number the pages quote and the figure draws. Energies in kJ/mol. Butane and
// ethane torsion energies, the ring-flip barrier and A-values as quoted on Wikipedia (Rotamer, A value; Nov 2026);
// ring strain from the strain-energy table of Wikipedia's Ring strain (kcal/mol, converted here).
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
export const R = 8.314e-3, T298 = 298.15, KCAL = 4.184;

// ---------- 3.1 naming: 4-ethyl-2-methylhexane (geom 'branched': chain atoms in IUPAC order, then substituents) ----------
export const NAMED = { name: "4-etil-2-metil-hexano", chain: [7, 6, 5, 2, 1, 0], subs: [{ at: 8, on: 2, name: 'methyl' }, { at: 3, on: 4, name: "etila", atoms: [3, 4] }], formula: 'C₉H₂₀' };
export const PREFIX = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];
export const NAME = { run: 12 };
export const nameStage = c => Math.floor(((c % NAME.run) + NAME.run) % NAME.run / (NAME.run / 4));   // 0 all, 1 chain, 2 numbers, 3 branches

// ---------- 3.2 butane about C2–C3: energy against the dihedral angle φ between the methyls (0° = eclipsed) ----------
export const BUTANE = { eclMe: 19, eclH: 16, gauche: 3.8, anti: 0 };
export const ETHANE = 12;
// the extrema, every 60°, joined by cosines (organic kit energyPath, here in degrees)
export const BUT_PTS = [[0, 19], [60, 3.8], [120, 16], [180, 0], [240, 16], [300, 3.8], [360, 19]];
export function butaneE(phi) {
  const p = ((phi % 360) + 360) % 360;
  for (let k = 1; k < BUT_PTS.length; k++) if (p <= BUT_PTS[k][0]) { const [x0, e0] = BUT_PTS[k - 1], [x1, e1] = BUT_PTS[k]; return e0 + (e1 - e0) * (1 - Math.cos(Math.PI * (p - x0) / (x1 - x0))) / 2; }
  return 19;
}
export const NEWMAN = { run: 18 };
export const phiAt = c => 360 * (((c % NEWMAN.run) + NEWMAN.run) % NEWMAN.run) / NEWMAN.run;
export const confName = phi => { const p = Math.round(((phi % 360) + 360) % 360 / 60) * 60 % 360; return { 0: "eclipsada (CH₃/CH₃)", 60: 'gauche', 120: "eclipsada (CH₃/H)", 180: 'anti', 240: "eclipsada (CH₃/H)", 300: 'gauche' }[p]; };
// share of anti and gauche at 298 K (two gauche, one anti)
export const antiShare = () => { const g = Math.exp(-BUTANE.gauche / (R * T298)); return 1 / (1 + 2 * g); };

// ---------- 3.3 ring strain ----------
export const RINGS = [
  { key: 'c3', n: 3, name: "ciclopropano", kcal: 27.5 }, { key: 'c4', n: 4, name: "ciclobutano", kcal: 26.3 },
  { key: 'c5', n: 5, name: "ciclopentano", kcal: 6.2 }, { key: 'c6', n: 6, name: "ciclo-hexano", kcal: 0.1 },
];
export const strainKJ = r => r.kcal * KCAL;
export const planarAngle = n => 180 * (n - 2) / n;   // interior angle of a flat ring
export const RINGS_RUN = { hold: 2.6, move: 0.9 };
export const ringAt = c => steps(c, RINGS.length, RINGS_RUN.hold, RINGS_RUN.move);
export const ringNow = c => { const { i, j, u } = ringAt(c); return RINGS[u < 0.5 ? i : j]; };

// ---------- 3.4 the chair and its flip ----------
export const FLIP = { hold: 3, move: 2.4, barrier: 42 };
// 0: first chair, 1: flipped; there and back once a run
export function flipU(c) {
  const T = 2 * (FLIP.hold + FLIP.move), t = ((c % T) + T) % T;
  if (t < FLIP.hold) return 0;
  if (t < FLIP.hold + FLIP.move) return smooth((t - FLIP.hold) / FLIP.move);
  if (t < 2 * FLIP.hold + FLIP.move) return 1;
  return 1 - smooth((t - 2 * FLIP.hold - FLIP.move) / FLIP.move);
}

// ---------- 3.5 methylcyclohexane: equatorial against axial ----------
export const AVAL = { Me: 1.74, tBu: 4.9 };   // kcal/mol
export const share = kcal => { const K = Math.exp(kcal * KCAL / (R * T298)); return { K, eq: K / (1 + K) }; };
export const DIAXIAL = 2;   // 1,3-diaxial H–CH₃ interactions in axial methylcyclohexane (each a gauche-butane: 3.8 kJ/mol)

export const STILL = { name: 6.5, newman: 3.0, rings: 0.5, chair: 1, methyl: 7 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
