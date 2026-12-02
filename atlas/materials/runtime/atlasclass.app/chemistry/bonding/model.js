// Compound structure and properties model: every number the pages quote and the figure draws. Pure data and
// functions; each scene of the figure reads one clock (seconds) through the helpers below.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run of n steps, `hold` seconds each with a `move`-second blend into the next: { i, j, u } (from step i to j, 0..1)
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

// ---------- 2.1 types of bonds: Pauling electronegativities, and six bonds from equal sharing to transfer ----------
export const EN = { H: 2.20, Li: 0.98, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, S: 2.58, Cl: 3.16, K: 0.82, Br: 2.96 };
export const dEN = (a, b) => Math.abs(EN[a] - EN[b]);
// left atom the less electronegative; kind is set by what the atoms are (metal + nonmetal: ionic), not by a cutoff
export const BONDS = [
  { a: 'H', b: 'H', kind: 'nonpolar covalent' },
  { a: 'H', b: 'C', kind: 'nonpolar covalent (nearly)' },
  { a: 'H', b: 'Cl', kind: 'polar covalent' },
  { a: 'H', b: 'O', kind: 'polar covalent' },
  { a: 'H', b: 'F', kind: 'polar covalent' },
  { a: 'Na', b: 'Cl', kind: 'ionic' },
];
export const TYPES = { hold: 2.6, move: 1.1 };
// how far the shared pair's centre sits toward the right atom: 0 midway, 1 on it
export const pull = d => Math.min(d / 2.4, 0.94);
export const typesAt = c => steps(c, BONDS.length, TYPES.hold, TYPES.move);
export const typesNow = c => { const { i, j, u } = typesAt(c); return u < 0.5 ? BONDS[i] : BONDS[j]; };

// ---------- 2.2 potential energy against internuclear distance (Morse curves; r in pm, E in kJ/mol) ----------
export const H2 = { De: 436, re: 74, a: 0.0194 };       // H–H: bond energy 436 kJ/mol, bond length 74 pm
export const CL2 = { De: 242, re: 199, a: 0.0200 };     // Cl–Cl: 242 kJ/mol, 199 pm
export const morse = ({ De, re, a }) => r => De * ((1 - Math.exp(-a * (r - re))) ** 2 - 1);
export const EH2 = morse(H2), ECL2 = morse(CL2);
export const PE = { rMin: 33, rMax: 300, run: 10 };
// the two nuclei come together from far apart, squeeze past the bond length, and draw back
export const peR = c => sweep(c + PE.run / 2, PE.rMin, PE.rMax, PE.run);
export const NA = 6.022e23;
export const perBond = De => De * 1000 / NA;            // J per bond
export const ORDER = [                                    // carbon–carbon bonds: more shared pairs, shorter and stronger
  { name: 'C–C', order: 1, len: 154, E: 347, ex: 'ethane' },
  { name: 'C=C', order: 2, len: 134, E: 614, ex: 'ethene' },
  { name: 'C≡C', order: 3, len: 120, E: 839, ex: 'ethyne' },
];

// ---------- 2.3 ionic solids: radii (pm, six-coordinate) and lattice energies (kJ/mol) ----------
export const ION = { 'Li+': 76, 'Na+': 102, 'K+': 138, 'Mg2+': 72, 'F−': 133, 'Cl−': 181, 'O2−': 140 };
export const LATTICE = [
  { f: 'LiF', q: 1, ions: ['Li+', 'F−'], U: 1036 },
  { f: 'NaF', q: 1, ions: ['Na+', 'F−'], U: 923, mp: 993 },
  { f: 'NaCl', q: 1, ions: ['Na+', 'Cl−'], U: 786 },
  { f: 'KCl', q: 1, ions: ['K+', 'Cl−'], U: 715 },
  { f: 'MgO', q: 2, ions: ['Mg2+', 'O2−'], U: 3791, mp: 2852 },   // mp: melting point, °C
];
export const dIon = L => ION[L.ions[0]] + ION[L.ions[1]];                 // cation–anion distance
export const coulomb = L => L.q * L.q / dIon(L) ** 2;                    // ∝ q₁q₂/d²
export const NACL_D = 282;                                                // Na–Cl distance in the crystal, pm
// the shear: the top layers slide one ion over (like charges meet) and split off, then it all resets
export const SHEAR = { rest: 2.5, slide: 2.2, split: 1.2, back: 1.6 };
export function shearAt(c) {
  const { rest, slide, split, back } = SHEAR, T = rest + slide + split + rest * 0.6 + back, t = c % T;
  if (t < rest) return { s: 0, lift: 0 };
  if (t < rest + slide) return { s: smooth((t - rest) / slide), lift: 0 };
  if (t < rest + slide + split) return { s: 1, lift: smooth((t - rest - slide) / split) };
  if (t < rest + slide + split + rest * 0.6) return { s: 1, lift: 1 };
  const u = smooth((t - rest - slide - split - rest * 0.6) / back); return { s: 1 - u, lift: 1 - u };
}

// ---------- 2.4 metals and alloys: atomic radii (pm) ----------
export const RAD = { Cu: 128, Zn: 134, Fe: 126, C: 77 };
export const radiusDiff = (a, b) => Math.abs(RAD[a] - RAD[b]) / RAD[a];   // substitution needs ≲ 15%
export const METAL = { slide: 6, drift: 0.35 };
// a row of atoms pushed sideways by one spacing and back: pure metal slides the whole way; steel jams at 15%
export const slideAt = (c, jam = 1) => jam * (1 - Math.cos(TAU * c / METAL.slide)) / 2;

// ---------- 2.5 and 2.6 Lewis diagrams, formal charge ----------
export const VAL = { H: 1, B: 3, C: 4, N: 5, O: 6, F: 7, P: 5, S: 6, Cl: 7, Xe: 8, Br: 7 };
// valence electrons of a formula (counts {el: n}) with overall charge z
export const valence = (counts, z = 0) => Object.entries(counts).reduce((s, [el, n]) => s + VAL[el] * n, 0) - z;
// formal charge = valence electrons − lone-pair electrons − half the bonding electrons
export const formal = (el, lone, bonding) => VAL[el] - lone - bonding / 2;
// CO2 drawn in three moves: two bonds, then lone pairs to give each O eight, then one O pair each side made a bond
export const LEWIS = { hold: 2.4, move: 1.4, steps: 4 };
export const lewisAt = c => steps(c, LEWIS.steps, LEWIS.hold, LEWIS.move);
export const CO2_E = valence({ C: 1, O: 2 });                             // 16
export const NO3_E = valence({ N: 1, O: 3 }, -1);                         // 24
export const NH3_E = valence({ N: 1, H: 3 });                             // 8
// the nitrate structures: one O double bonded (lone electrons 4, bonding 4), two single (6, 2); N: 0 lone, 8 bonding
export const FC_NO3 = { N: formal('N', 0, 8), Od: formal('O', 4, 4), Os: formal('O', 6, 2) };   // +1, 0, −1
export const NO3_ORDER = 4 / 3;                                           // (2 + 1 + 1)/3 bonds per N–O
export const RES = { hold: 2.2, move: 1 };                                // structure 1, 2, 3, then the hybrid
export const resAt = c => steps(c, 4, RES.hold, RES.move);
// weight of the second stick on N–O bond k, at the clock: 1 or 0 in the structures, 1/3 in the hybrid
export function piWeight(c, k) {
  const { i, j, u } = resAt(c), w = n => n === 3 ? 1 / 3 : n === k ? 1 : 0;
  return w(i) + (w(j) - w(i)) * u;
}
// CO2's candidates: O=C=O against O≡C–O (formal charges, left to right)
export const CO2_FC = {
  double: [formal('O', 4, 4), formal('C', 0, 8), formal('O', 4, 4)],
  triple: [formal('O', 2, 6), formal('C', 0, 8), formal('O', 6, 2)],
};

// ---------- 2.7 VSEPR: electron domains around the centre, bonds and lone pairs ----------
// lone: which domain slots of domains(n) (molecules.js order) hold lone pairs. Hybridization only for 2–4 domains.
export const SHAPES = [
  { f: 'CO<sub>2</sub>', c: 'C', o: 'O', n: 2, lone: [], shape: 'linear', angle: '180°', hyb: 'sp' },
  { f: 'BF<sub>3</sub>', c: 'B', o: 'F', n: 3, lone: [], shape: 'trigonal planar', angle: '120°', hyb: 'sp²' },
  { f: 'SO<sub>2</sub>', c: 'S', o: 'O', n: 3, lone: [0], shape: 'bent', angle: '119°', hyb: 'sp²' },
  { f: 'CH<sub>4</sub>', c: 'C', o: 'H', n: 4, lone: [], shape: 'tetrahedral', angle: '109.5°', hyb: 'sp³' },
  { f: 'NH<sub>3</sub>', c: 'N', o: 'H', n: 4, lone: [0], shape: 'trigonal pyramidal', angle: '107°', hyb: 'sp³' },
  { f: 'H<sub>2</sub>O', c: 'O', o: 'H', n: 4, lone: [0, 1], shape: 'bent', angle: '104.5°', hyb: 'sp³' },
  { f: 'PCl<sub>5</sub>', c: 'P', o: 'Cl', n: 5, lone: [], shape: 'trigonal bipyramidal', angle: '90°, 120°', hyb: '' },
  { f: 'SF<sub>4</sub>', c: 'S', o: 'F', n: 5, lone: [2], shape: 'seesaw', angle: '< 90°, < 120°', hyb: '' },
  { f: 'ClF<sub>3</sub>', c: 'Cl', o: 'F', n: 5, lone: [2, 3], shape: 'T-shaped', angle: '< 90°', hyb: '' },
  { f: 'XeF<sub>2</sub>', c: 'Xe', o: 'F', n: 5, lone: [2, 3, 4], shape: 'linear', angle: '180°', hyb: '' },
  { f: 'SF<sub>6</sub>', c: 'S', o: 'F', n: 6, lone: [], shape: 'octahedral', angle: '90°', hyb: '' },
  { f: 'BrF<sub>5</sub>', c: 'Br', o: 'F', n: 6, lone: [4], shape: 'square pyramidal', angle: '< 90°', hyb: '' },
  { f: 'XeF<sub>4</sub>', c: 'Xe', o: 'F', n: 6, lone: [4, 5], shape: 'square planar', angle: '90°', hyb: '' },
];
export const plain = f => f.replace(/<sub>(\d+)<\/sub>/g, (_, d) => String.fromCharCode(...[...d].map(x => 0x2080 + +x)));
export const VSEPR = { hold: 2.4, move: 1.2 };
export const vseprAt = c => steps(c, SHAPES.length, VSEPR.hold, VSEPR.move);
export const vseprNow = c => { const { i, j, u } = vseprAt(c); return SHAPES[u < 0.5 ? i : j]; };

// ---------- 2.7 polarity: two molecules between charged plates ----------
export const POLAR = { swing: 4, amp: 0.35, tumble: 0.45 };
export const waterTilt = c => POLAR.amp * Math.cos(TAU * c / POLAR.swing);   // radians off the field: it swings about it
export const co2Spin = c => POLAR.tumble * c;   // turns freely: no net dipole, no torque

// ---------- 2.7 sigma and pi: ethane turns about its σ bond; ethene's π bond holds it flat ----------
export const SIGMA = [
  { f: 'C<sub>2</sub>H<sub>6</sub>', name: 'ethane', cc: 'single', sigma: 7, pi: 0, hyb: 'sp³', angle: '109.5°' },
  { f: 'C<sub>2</sub>H<sub>4</sub>', name: 'ethene', cc: 'double', sigma: 5, pi: 1, hyb: 'sp²', angle: '120°' },
  { f: 'C<sub>2</sub>H<sub>2</sub>', name: 'ethyne', cc: 'triple', sigma: 3, pi: 2, hyb: 'sp', angle: '180°' },
];
export const TWIST = { run: 5, try: 0.5 };
export const ethaneTurn = c => TAU * c / (TWIST.run * 2);                          // free rotation, one turn every 10 s
export const etheneTwist = c => TWIST.try * Math.sin(TAU * c / TWIST.run) ** 3;   // tries to twist; springs back

// the still moment each scene shows a reader who asked for reduced motion
export const STILL = { types: 8.4, pe: 3.07, ionic: 6.6, metal: 2.2, lewis: 12.4, res: 10.6, vsepr: 15.4, polar: 0.6, sigma: 1.2 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
