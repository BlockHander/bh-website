// Spectroscopy model: every number the pages quote and the figure draws. Ethyl acetate: 1H NMR in CDCl3 at 90 MHz and
// 13C NMR, peak lists from PubChem (CID 8857; HMDB spectra 2243 and 2938). The 1H lines are 1.18/1.26/1.34 (triplet),
// 2.04 (singlet) and 4.00/4.08/4.16/4.24 (quartet): 0.08 ppm apart, J = 0.08 × 90 = 7.2 Hz. IR wavenumbers and the 1H
// shift ranges are OpenStax Organic Chemistry 12.8 and Table 13.3; 13C ranges from its 13.11; isotope abundances IUPAC
// (³⁵Cl 75.76%, ³⁷Cl 24.24%; ⁷⁹Br 50.69%, ⁸¹Br 49.31%).
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

// ---------- 7.1 mass spectra: the molecular-ion cluster of CH₃Cl and CH₃Br (¹³C ignored) ----------
export const ISO = { Cl: [[35, 75.76], [37, 24.24]], Br: [[79, 50.69], [81, 49.31]] };
export const MS = [
  { key: 'chloromethane', name: 'chloromethane, CH₃Cl', X: 'Cl', base: 15 },
  { key: 'bromomethane', name: 'bromomethane, CH₃Br', X: 'Br', base: 15 },
];
// the cluster: [m/z, height scaled so the tallest is 100]
export const cluster = X => { const top = Math.max(...ISO[X].map(i => i[1])); return ISO[X].map(([m, a]) => [m + 15, 100 * a / top]); };
export const MSRUN = { hold: 3, move: 0.9 };
export const msAt = c => steps(c, MS.length, MSRUN.hold, MSRUN.move);

// ---------- 7.2 infrared: bonds that stretch, and where they absorb (cm⁻¹) ----------
export const IR = [
  { key: 'ethanol', bond: [1, 2, 8], name: 'O–H (alcohol)', lo: 3400, hi: 3650, mol: 'ethanol', note: 'broad, intense' },
  { key: 'acetone', bond: [0, 4], name: 'C–H (alkane)', lo: 2850, hi: 2960, mol: 'acetone', note: 'in nearly every organic molecule' },
  { key: 'acetone', bond: [1, 3], name: 'C=O (ketone)', lo: 1705, hi: 1725, at: 1715, mol: 'acetone', note: 'strong and sharp' },
];
export const IRRUN = { hold: 3, move: 0.9 };
export const irAt = c => steps(c, IR.length, IRRUN.hold, IRRUN.move);
export const RANGES = [
  ['O–H', 3400, 3650], ['N–H', 3300, 3500], ['≡C–H', 3280, 3320], ['=C–H', 3020, 3100], ['C–H', 2850, 2960],
  ['C≡C', 2100, 2260], ['C=O', 1670, 1780], ['C=C', 1640, 1660], ['aromatic C=C', 1450, 1600],
];
export const vib = (c, f = 3) => Math.sin(2 * Math.PI * f * c);

// ---------- 7.3–7.4 ¹H NMR of ethyl acetate, CH₃C(=O)OCH₂CH₃ ----------
export const MHZ = 90, J = 7.2;                      // spectrometer frequency (MHz), coupling (Hz)
// geom 'ethylacetate': 0 CH₃ (ethyl), 1 OCH₂, 2 O, 3 C=O, 4 CH₃ (acetyl), 5 =O; H's 6–8 on 0, 9–10 on 1, 11–13 on 4
export const SIGNALS = [
  { id: 'a', name: 'CH₃–C=O', C: 4, H: [11, 12, 13], d: 2.04, n: 3, nb: 0, why: 'next to the C=O' },
  { id: 'b', name: 'O–CH₂', C: 1, H: [9, 10], d: 4.12, n: 2, nb: 3, why: 'on the carbon bonded to O' },
  { id: 'c', name: 'CH₂–CH₃', C: 0, H: [6, 7, 8], d: 1.26, n: 3, nb: 2, why: 'an ordinary alkyl CH₃' },
];
export const pascal = n => { let r = [1]; for (let k = 0; k < n; k++) r = [...r, 0].map((v, i) => v + (r[i - 1] ?? 0)); return r; };
export const lines = s => { const p = pascal(s.nb), tot = p.reduce((a, b) => a + b, 0), dj = J / MHZ;
  return p.map((w, k) => [s.d + (k - (p.length - 1) / 2) * dj, s.n * w / tot]); };
export const MULT = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet'];
export const W = 0.01;                                // ppm half-width of each drawn line
export const spectrum = d => SIGNALS.flatMap(lines).reduce((y, [x, h]) => y + h / (1 + ((d - x) / W) ** 2), 0);
export const NMRRUN = { hold: 2.6, move: 0.9 };
export const nmrAt = c => steps(c, SIGNALS.length, NMRRUN.hold, NMRRUN.move);

// ---------- 7.5 ¹³C NMR: four kinds of carbon, four lines ----------
export const C13 = [
  { C: 3, d: 171.1, name: 'C=O' }, { C: 1, d: 60.4, name: 'O–CH₂' }, { C: 4, d: 21.0, name: 'CH₃–C=O' }, { C: 0, d: 14.3, name: 'CH₂–CH₃' },
];
export const C13RUN = { hold: 2.2, move: 0.8 };
export const c13At = c => steps(c, C13.length, C13RUN.hold, C13RUN.move);

export const STILL = { ms: 0.5, ir: 7.0, nmr: 4.0, split: 4.0, c13: 0.5 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
