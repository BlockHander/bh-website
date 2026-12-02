// Properties of substances and mixtures model: every number the pages quote and the figure draws. Pure functions of
// the clock (seconds) and named data; the figure and the text both read from here, so they agree.
const TAU = 2 * Math.PI;
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;   // a smooth back-and-forth
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };      // 0 → 1 → 0, period 2

// constants
export const R = 0.08206;            // L·atm/(mol·K)
export const RJ = 8.314;             // J/(mol·K)
export const KB = 1.380649e-23;      // J/K
export const NA = 6.022e23;          // 1/mol
export const H = 6.626e-34;          // J·s
export const C = 2.998e8;            // m/s
export const AMU = 1.6605e-27;       // kg

// ---------- 3.1 intermolecular forces: boiling points (°C, 1 atm) ----------
export const BP = [
  { f: "F<sub>2</sub>", M: 38.00, e: 18, bp: -188.1, force: 'dispersion' },
  { f: "Cl<sub>2</sub>", M: 70.90, e: 34, bp: -34.0, force: 'dispersion' },
  { f: "Br<sub>2</sub>", M: 159.8, e: 70, bp: 58.8, force: 'dispersion' },
  { f: "I<sub>2</sub>", M: 253.8, e: 106, bp: 184.3, force: 'dispersion' },
  { f: "H<sub>2</sub>S", M: 34.08, e: 18, bp: -60.3, force: 'dipole–dipole' },
  { f: "H<sub>2</sub>O", M: 18.02, e: 10, bp: 100.0, force: "ligação de hidrogênio" },
];
export const ISOMERS = [   // C2H6O, 46.07 g/mol both
  { f: "CH<sub>3</sub>OCH<sub>3</sub>", name: "éter dimetílico", bp: -24.0 },
  { f: "CH<sub>3</sub>CH<sub>2</sub>OH", name: "etanol", bp: 78.4 },
];
// the water cluster: 12 molecules on a 3 × 2 × 2 grid, O–O spacing near 2.8 Å; an H-bond is drawn while an H of one
// molecule is within HB_CUT of another's O (aligned O–H···O is 1.84 Å; side-on, near 3 Å)
export const WATER = { n: [3, 2, 2], oo: 2.8, oh: 0.96, angle: 104.5, cut: 2.15 };

// ---------- 3.2 solids ----------
export const SOLIDS = [
  { key: 'ionic', name: 'ionic', ex: 'NaCl', particles: "cátions e ânions", force: "atração coulombiana entre íons", mp: 801, conducts: "somente quando fundido ou dissolvido", other: "duro, quebradiço" },
  { key: 'network', name: "sólido covalente (reticular)", ex: "C (diamante)", particles: 'atoms', force: "ligações covalentes em toda a estrutura", mp: 3550, conducts: "não (grafite: sim)", other: "muito duro" },
  { key: 'molecular', name: 'molecular', ex: "I<sub>2</sub>", particles: 'molecules', force: "forças intermoleculares", mp: 114, conducts: 'no', other: "mole, baixo ponto de fusão" },
  { key: 'metallic', name: 'metallic', ex: "Cu", particles: "cátions em um mar de elétrons", force: "ligação metálica", mp: 1085, conducts: "sim, no estado sólido", other: "maleável, dúctil" },
];

// ---------- 3.3 solids, liquids, gases ----------
export const PHASE = { box: 3.2, r: 0.17 };

// ---------- 3.4 the ideal gas law: a gas under a piston ----------
export const GAS = { n: 0.0400, V: [0.50, 1.00], T: [300, 450], pv: 11, pt: 17, count: 40 };
export const gasV = c => sweep(c, GAS.V[1], GAS.V[0], GAS.pv);
export const gasT = c => sweep(c, GAS.T[0], GAS.T[1], GAS.pt);
export const gasP = (n, T, V) => n * R * T / V;
export const EX4 = { n: 0.250, t: 25, V: 5.00 };                       // worked example
export const EX4P = gasP(EX4.n, EX4.t + 273.15, EX4.V);
export const DALTON = { gases: [["N<sub>2</sub>", 0.300], ["O<sub>2</sub>", 0.100], ["Ar", 0.100]], P: 2.00 };   // mol each; total atm
export const daltonN = DALTON.gases.reduce((s, [, n]) => s + n, 0);

// ---------- 3.5 kinetic molecular theory: the Maxwell–Boltzmann distribution ----------
export const MB = { M: 28.02, T0: 300, T: [300, 1000], run: 12, He: 4.003 };
const mass = M => M * AMU;
// fraction of molecules per 100 m/s of speed, at speed v (m/s)
export const mbf = (v, M, T) => { const m = mass(M), a = m / (2 * KB * T); return 100 * 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v); };
export const vPeak = (M, T) => Math.sqrt(2 * KB * T / mass(M));
export const vRms = (M, T) => Math.sqrt(3 * RJ * T / (M / 1000));
export const keAvg = T => 1.5 * KB * T;                                // J per molecule
export const mbT = c => sweep(c, MB.T[0], MB.T[1], MB.run);

// ---------- 3.6 real gases: compressibility Z = PV/nRT from the van der Waals equation (figure only) ----------
export const REAL = { T: 400, P: 800, run: 12,
  gases: { CO2: { a: 3.59, b: 0.0427 }, He: { a: 0.0341, b: 0.0237 } } };
export const vdwP = (g, Vm, T = REAL.T) => R * T / (Vm - g.b) - g.a / (Vm * Vm);
export const vdwZ = (g, Vm, T = REAL.T) => vdwP(g, Vm, T) * Vm / (R * T);
export function zAtP(g, P, T = REAL.T) {           // Z at pressure P, by bisection on Vm (P falls as Vm grows above T_c)
  let lo = g.b * 1.0001, hi = 1e4;
  for (let k = 0; k < 80; k++) { const m = Math.sqrt(lo * hi); if (vdwP(g, m, T) > P) lo = m; else hi = m; }
  return vdwZ(g, Math.sqrt(lo * hi), T);
}
export const realP = c => sweep(c, 5, REAL.P - 20, REAL.run);

// ---------- 3.7–3.8 solutions: NaCl in water ----------
export const MOLAR = { Na: 22.99, Cl: 35.45, Ca: 40.08 };
export const NACL = MOLAR.Na + MOLAR.Cl;                                 // 58.44 g/mol
export const EX7 = { g: 5.844, mL: 250.0 };
export const EX7mol = EX7.g / NACL, EX7M = EX7mol / (EX7.mL / 1000);    // 0.100 mol, 0.400 M
export const DIL = { M1: EX7M, V1: 25.0, V2: 100.0 };
export const DILM = DIL.M1 * DIL.V1 / DIL.V2;                            // 0.100 M

// ---------- 3.9 paper chromatography ----------
export const CHROM = { front: 8.0, run: 9, rest: 2.5, spots: [{ key: 'spotA', rf: 0.75, pal: 'red', name: 'A' }, { key: 'spotB', rf: 0.30, pal: 'blue', name: 'B' }] };
export const chromU = c => clamp01((c % (CHROM.run + CHROM.rest)) / CHROM.run);   // 0 → 1, then held
export const chromFront = c => CHROM.front * (1 - (1 - chromU(c)) ** 1.6);          // cm; fast at first, then slower
export const DISTIL = [['ethanol', 78.4], ['water', 100.0]];

// ---------- 3.10 solubility: shaken, then left to settle ----------
export const SOLUB = { run: 11, shake: 1.2 };
export const solubU = c => { const t = c % SOLUB.run; return t < SOLUB.shake ? 1 - smooth(t / SOLUB.shake) : smooth((t - SOLUB.shake) / 6); };   // 0 mixed → 1 settled

// ---------- 3.11–3.12 the electromagnetic spectrum and photons ----------
export const SPEC = { lo: -8, hi: -1, run: 16,
  regions: [
    { key: 'uv', name: "ultravioleta", a: -8, b: Math.log10(400e-9), does: "transições eletrônicas" },
    { key: 'vis', name: 'visible', a: Math.log10(400e-9), b: Math.log10(700e-9), does: "transições eletrônicas" },
    { key: 'ir', name: "infravermelho", a: Math.log10(700e-9), b: -3, does: "vibrações moleculares" },
    { key: 'micro', name: "micro-ondas", a: -3, b: -1, does: "rotações moleculares" },
  ] };
export const specLog = c => sweep(c, SPEC.hi - 0.3, SPEC.lo + 0.3, SPEC.run);   // log10 λ (m)
export const region = lg => SPEC.regions.find(r => lg >= r.a && lg < r.b) ?? SPEC.regions[SPEC.regions.length - 1];
export const nu = lam => C / lam;
export const Ephoton = lam => H * C / lam;                                       // J
export const EX11 = { nm: 500 };
export const EX11E = Ephoton(EX11.nm * 1e-9), EX11kJ = EX11E * NA / 1000;

// ---------- 3.13 Beer–Lambert: a dye at its λmax ----------
export const BEER = { eps: 1.50e4, b: 1.00, stds: [1.0e-5, 2.0e-5, 3.0e-5, 4.0e-5, 5.0e-5], unk: 0.420, run: 10, cMax: 5.6e-5 };
export const absorb = conc => BEER.eps * BEER.b * conc;
export const transmit = A => 10 ** -A;
export const beerC = c => sweep(c, 0.3e-5, BEER.cMax, BEER.run);
export const UNKC = BEER.unk / (BEER.eps * BEER.b);                           // 2.80 × 10⁻⁵ M

// ---------- the water cluster, frame by frame (Å; the figure scales it), and its hydrogen bonds ----------
export const WATER_N = WATER.n[0] * WATER.n[1] * WATER.n[2];
const half = WATER.angle / 2 * Math.PI / 180;
export const WLOC = [[Math.sin(half) * WATER.oh, Math.cos(half) * WATER.oh, 0], [-Math.sin(half) * WATER.oh, Math.cos(half) * WATER.oh, 0]];
const GRID = [], AX = [], PH = [];
for (let x = 0; x < WATER.n[0]; x++) for (let y = 0; y < WATER.n[1]; y++) for (let z = 0; z < WATER.n[2]; z++)
  GRID.push([(x - (WATER.n[0] - 1) / 2) * WATER.oo, (y - (WATER.n[1] - 1) / 2) * WATER.oo, (z - (WATER.n[2] - 1) / 2) * WATER.oo]);
for (let i = 0; i < WATER_N; i++) {
  const a = i * 2.39996, v = [Math.sin(a), Math.cos(a * 1.7), Math.sin(a * 0.6 + 1)], l = Math.hypot(...v);
  AX.push(v.map(q => q / l)); PH.push(a);
}
// v rotated about unit axis k by angle t (Rodrigues), written into out
function rotate(v, k, t, out) {
  const c = Math.cos(t), s = Math.sin(t), d = (k[0] * v[0] + k[1] * v[1] + k[2] * v[2]) * (1 - c);
  out[0] = v[0] * c + (k[1] * v[2] - k[2] * v[1]) * s + k[0] * d;
  out[1] = v[1] * c + (k[2] * v[0] - k[0] * v[2]) * s + k[1] * d;
  out[2] = v[2] * c + (k[0] * v[1] - k[1] * v[0]) * s + k[2] * d;
}
const FRAME = Array.from({ length: WATER_N }, () => ({ O: [0, 0, 0], H: [[0, 0, 0], [0, 0, 0]] })), tmp = [0, 0, 0];
export function waterFrame(c) {
  for (let i = 0; i < WATER_N; i++) {
    const a = PH[i], g = GRID[i], F = FRAME[i], k = 0.13, ang = a + (0.35 + 0.1 * (i % 3)) * c * (i % 2 ? 1 : -1);
    F.O[0] = g[0] + k * Math.sin(0.9 * c + a); F.O[1] = g[1] + k * Math.sin(0.7 * c + 2 * a); F.O[2] = g[2] + k * Math.sin(0.8 * c + 3 * a);
    for (let h = 0; h < 2; h++) { rotate(WLOC[h], AX[i], ang, tmp); for (let q = 0; q < 3; q++) F.H[h][q] = F.O[q] + tmp[q]; }
  }
  return FRAME;
}
// hydrogen bonds at time c: a flat list [donor molecule, which H, acceptor molecule, …]
const HB = [];
export function hbonds(c) {
  const W = waterFrame(c); HB.length = 0;
  for (let i = 0; i < WATER_N; i++) for (let h = 0; h < 2; h++) for (let j = 0; j < WATER_N; j++) {
    if (j === i) continue;
    const p = W[i].H[h], o = W[j].O;
    if (Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) < WATER.cut) HB.push(i, h, j);
  }
  return HB;
}
