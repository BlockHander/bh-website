// Transition elements (IB Chemistry Structure 3.1, HL): every number the pages quote and the figure draws. Pure data and
// functions; each scene of the figure reads one clock (seconds) through the helpers below. Ionization energies are the
// IB data booklet's (kJ/mol); physical constants its values too.
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const frac = x => x - Math.floor(x);
// a run of n steps, `hold` seconds each with a `move`-second blend into the next: { i, j, u } (from step i to j, 0..1)
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
export const H_PLANCK = 6.63e-34, C_LIGHT = 3.00e8, N_A = 6.02e23;

// ---------- first ionization energies across period 3 ----------
export const P3 = [
  { el: "Na", ie: 496, s: 1, p: 0 }, { el: "Mg", ie: 738, s: 2, p: 0 }, { el: 'Al', ie: 578, s: 2, p: 1 }, { el: "Si", ie: 787, s: 2, p: 2 },
  { el: 'P', ie: 1012, s: 2, p: 3 }, { el: 'S', ie: 1000, s: 2, p: 4 }, { el: 'Cl', ie: 1251, s: 2, p: 5 }, { el: "Ar", ie: 1521, s: 2, p: 6 },
];
export const DIPS = { Al: P3[1].ie - P3[2].ie, S: P3[4].ie - P3[5].ie };       // 160 and 12 kJ/mol
export const IES = { hold: 1.8, move: 0.7 };
export const ieAt = c => steps(c, P3.length, IES.hold, IES.move);
export const ieNow = c => { const { i, j, u } = ieAt(c); return u < 0.5 ? i : j; };
// boxes: the electrons in [3s, 3p, 3p, 3p] as [up, down] counts, Hund's rule (singly first)
export function boxes(s, p) { const b = [[s > 0, s > 1]]; for (let k = 0; k < 3; k++) b.push([p > k, p > k + 3]); return b; }
// the electron removed: its box index and spin (the last one in)
export const lastIn = (s, p) => p === 0 ? [0, s > 1] : p <= 3 ? [p, false] : [p - 3, true];

// ---------- the first row of the d-block: atoms' 4s and 3d ----------
export const DROW = [
  { el: "Sc", Z: 21, s: 2, d: 1 }, { el: "Ti", Z: 22, s: 2, d: 2 }, { el: 'V', Z: 23, s: 2, d: 3 }, { el: "Cr", Z: 24, s: 1, d: 5 }, { el: "Mn", Z: 25, s: 2, d: 5 },
  { el: "Fe", Z: 26, s: 2, d: 6 }, { el: "Co", Z: 27, s: 2, d: 7 }, { el: "Ni", Z: 28, s: 2, d: 8 }, { el: "Cu", Z: 29, s: 1, d: 10 }, { el: 'Zn', Z: 30, s: 2, d: 10 },
];
// common oxidation states (positive), as most textbooks list them
export const OX = { Sc: [3], Ti: [2, 3, 4], V: [2, 3, 4, 5], Cr: [2, 3, 6], Mn: [2, 3, 4, 6, 7], Fe: [2, 3], Co: [2, 3], Ni: [2], Cu: [1, 2], Zn: [2] };
export const DS = { hold: 2.0, move: 0.7 };
export const dAt = c => steps(c, DROW.length, DS.hold, DS.move);
export const dNow = c => { const { i, j, u } = dAt(c); return u < 0.5 ? i : j; };
// d boxes filled by Hund's rule: [up, down] for each of five
export const dBoxes = n => Array.from({ length: 5 }, (_, k) => [n > k, n > k + 5]);
export const unpaired = n => n <= 5 ? n : 10 - n;
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
export const config = D => `[Ar] 3d${sup(D.d)} 4s${sup(D.s)}`;

// ---------- complex ions: three geometries, ligands in and out ----------
export const CPLX = [
  { key: 'oct', html: "[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>", plain: '[Cu(H₂O)₆]²⁺', metal: "Cu", lig: 'H2O', n: 6, charge: 2, ligCharge: 0, shape: 'octahedral' },
  { key: 'tet', html: "[CuCl<sub>4</sub>]<sup>2−</sup>", plain: '[CuCl₄]²⁻', metal: "Cu", lig: 'Cl', n: 4, charge: -2, ligCharge: -1, shape: 'tetrahedral' },
  { key: 'lin', html: "[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>", plain: '[Ag(NH₃)₂]⁺', metal: 'Ag', lig: 'NH3', n: 2, charge: 1, ligCharge: 0, shape: 'linear' },
];
export const oxOf = C => C.charge - C.n * C.ligCharge;          // the metal's oxidation state
export const CX = { hold: 3.2, move: 1.6 };
export const cxAt = c => steps(c, CPLX.length, CX.hold, CX.move);
export const cxNow = c => { const { i, j, u } = cxAt(c); return u < 0.5 ? i : j; };

// ---------- splitting and color: chromium(III) with four ligands (Δo in cm⁻¹, approximate literature values) ----------
export const CR = [
  { lig: 'F⁻', html: "[CrF<sub>6</sub>]<sup>3−</sup>", wn: 15060 },
  { lig: 'H₂O', html: "[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>", wn: 17400 },
  { lig: 'NH₃', html: "[Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>", wn: 21550 },
  { lig: 'CN⁻', html: "[Cr(CN)<sub>6</sub>]<sup>3−</sup>", wn: 26600 },
].map(r => ({ ...r, nm: 1e7 / r.wn }));
// the color wheel: bands in nm, going round; complementary colors sit opposite
export const WHEEL = [
  { hue: 'red', lo: 630, hi: 700 }, { hue: 'orange', lo: 590, hi: 630 }, { hue: 'yellow', lo: 560, hi: 590 },
  { hue: 'green', lo: 490, hi: 560 }, { hue: 'blue', lo: 450, hi: 490 }, { hue: 'violet', lo: 400, hi: 450 },
];
export const band = nm => nm >= 630 ? 0 : nm >= 590 ? 1 : nm >= 560 ? 2 : nm >= 490 ? 3 : nm >= 450 ? 4 : 5;   // beyond either end: the end band
export const opposite = k => (k + 3) % 6;
export const kJ = nm => H_PLANCK * C_LIGHT / (nm * 1e-9) * N_A / 1000;        // kJ/mol for light of this wavelength
export const SP = { hold: 3.0, move: 1.0, jump: 1.2 };
export const spAt = c => steps(c, CR.length, SP.hold, SP.move);
export const spNow = c => { const { i, j, u } = spAt(c); return u < 0.5 ? i : j; };
// the absorption, once in each step: 0 → 1 → 0 (the electron up, then back down)
export const jumpU = c => { const T = SP.hold + SP.move, r = ((c % T) + T) % T; return Math.sin(Math.PI * clamp01((r - 0.6) / SP.jump)) ** 2; };
// the spectrochemical series, weak-field to strong-field (as the IB data booklet orders it)
export const SERIES = ['I⁻', 'Br⁻', 'S²⁻', 'Cl⁻', 'F⁻', 'OH⁻', 'H₂O', 'SCN⁻', 'NH₃', 'CN⁻', 'CO'];

// ---------- magnetism: ions with 0 to 5 unpaired d electrons ----------
export const IONS = [
  { ion: 'Sc³⁺', html: "Sc<sup>3+</sup>", d: 0 }, { ion: 'Ti³⁺', html: "Ti<sup>3+</sup>", d: 1 }, { ion: 'Cu²⁺', html: "Cu<sup>2+</sup>", d: 9 },
  { ion: 'Fe²⁺', html: "Fe<sup>2+</sup>", d: 6 }, { ion: 'Mn²⁺', html: "Mn<sup>2+</sup>", d: 5 }, { ion: 'Zn²⁺', html: "Zn<sup>2+</sup>", d: 10 },
];
export const MG = { hold: 2.2, move: 1.0, tilt: 0.07 };     // radians of pull per unpaired electron
export const mgAt = c => steps(c, IONS.length, MG.hold, MG.move);
export const mgNow = c => { const { i, j, u } = mgAt(c); return u < 0.5 ? i : j; };

// the still moment each scene shows a reader who asked for reduced motion
export const STILL = { ie: 6.0, dblock: 9.0, ox: 12.5, cplx: 2.0, split: 5.4, magnet: 14.0 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
