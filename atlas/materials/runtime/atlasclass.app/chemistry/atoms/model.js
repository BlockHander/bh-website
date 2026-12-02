// Atomic structure and properties model: every number the pages quote and the figure draws. Pure functions and
// tables; each scene of the figure reads one clock (seconds) through the helpers below.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a deterministic shuffle (so every loop of a scene plays the same sequence)
function shuffled(list, seed) {
  const a = list.slice(); let s = seed;
  const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const NA = 6.022e23;                       // Avogadro's number, per mole
export const AMU_G = 1.6605e-24;                  // 1 amu in grams
// average atomic masses (amu per atom = g per mole), as on the AP periodic table
export const MASS = { H: 1.008, He: 4.00, Li: 6.94, Be: 9.01, B: 10.81, C: 12.01, N: 14.01, O: 16.00, F: 19.00, Ne: 20.18,
  Na: 22.99, Mg: 24.31, Al: 26.98, Si: 28.09, P: 30.97, S: 32.06, Cl: 35.45, Ar: 39.95, K: 39.10, Ca: 40.08 };
export const SYM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
export const NAME = ['', 'hydrogen', 'helium', 'lithium', 'beryllium', 'boron', 'carbon', 'nitrogen', 'oxygen', 'fluorine', 'neon',
  'sodium', 'magnesium', 'aluminum', 'silicon', 'phosphorus', 'sulfur', 'chlorine', 'argon', 'potassium', 'calcium'];
// molar mass of a formula given as { el: count }
export const molar = f => Object.entries(f).reduce((s, [el, k]) => s + MASS[el] * k, 0);

// ---------- 1.1 moles: equal numbers of C and Mg atoms poured onto two scale pans ----------
export const MOLE = { balls: 40, per: 0.025, run: 8, rest: 2.5, els: ['C', 'Mg'] };   // each ball stands for 0.025 mol
export const moleK = c => Math.min(MOLE.balls, Math.floor(MOLE.balls * (c % (MOLE.run + MOLE.rest)) / MOLE.run));
export const moleN = c => moleK(c) * MOLE.per;
export const EX1 = { el: 'Mg', g: 5.00 };          // worked example: atoms in 5.00 g of Mg
EX1.mol = EX1.g / MASS[EX1.el]; EX1.atoms = EX1.mol * NA;

// ---------- 1.2 mass spectrum of magnesium: ions counted one at a time ----------
export const MG_ISO = [
  { A: 24, m: 23.985, pct: 78.99 }, { A: 25, m: 24.986, pct: 10.00 }, { A: 26, m: 25.983, pct: 11.01 },
];
export const MG_AVG = MG_ISO.reduce((s, i) => s + i.m * i.pct / 100, 0);           // 24.31
export const MS = { ions: 100, run: 8, rest: 2.5 };
// 100 ions in the spectrum's proportions (79 : 10 : 11), in a fixed random order
const ION_SEQ = shuffled([...Array(79).fill(0), ...Array(10).fill(1), ...Array(11).fill(2)], 7);
export const msK = c => Math.min(MS.ions, Math.floor(MS.ions * (c % (MS.run + MS.rest)) / MS.run));
export function msCounts(c) {
  const k = msK(c), n = [0, 0, 0];
  for (let i = 0; i < k; i++) n[ION_SEQ[i]]++;
  return n;
}
export const msAvg = n => { const t = n[0] + n[1] + n[2]; return t ? n.reduce((s, k, i) => s + k * MG_ISO[i].m, 0) / t : NaN; };
export const msLast = c => { const k = msK(c); return k ? ION_SEQ[k - 1] : -1; };
export const CL_ISO = [{ A: 35, m: 34.969, pct: 75.76 }, { A: 37, m: 36.966, pct: 24.24 }];   // the page's worked example
export const CL_AVG = CL_ISO.reduce((s, i) => s + i.m * i.pct / 100, 0);

// ---------- 1.3 pure substances: ethene and cyclopropane, both CH2 ----------
export const ETHENE = { C: 2, H: 4 }, CYCLO = { C: 3, H: 6 };
export const PCT_C = 100 * MASS.C / molar({ C: 1, H: 2 });                        // 85.6 %, for any CH2 compound
export const COMP = { p: 8 };
export const split = c => smooth(0.15, 0.85, (1 - Math.cos(TAU * c / COMP.p)) / 2);   // 0 joined … 1 apart
// worked example: 40.0 % C, 6.71 % H, 53.3 % O → CH2O
export const EX3 = { pct: { C: 40.0, H: 6.71, O: 53.3 } };
EX3.mol = Object.fromEntries(Object.entries(EX3.pct).map(([el, p]) => [el, p / MASS[el]]));
EX3.min = Math.min(...Object.values(EX3.mol));

// ---------- 1.4 mixtures: NaCl and KCl ----------
export const NACL = molar({ Na: 1, Cl: 1 }), KCL = molar({ K: 1, Cl: 1 });
export const CL_NACL = 100 * MASS.Cl / NACL, CL_KCL = 100 * MASS.Cl / KCL;          // 60.66 %, 47.55 %
export const MIX = { units: 48, lo: 6, hi: 42, p: 12 };
export const mixK = c => Math.round(sweep(c, MIX.lo, MIX.hi, MIX.p));                  // NaCl units among the 48
export const massFracNaCl = k => k * NACL / (k * NACL + (MIX.units - k) * KCL);
export const pctCl = x => x * CL_NACL + (1 - x) * CL_KCL;                             // x: mass fraction NaCl
export const EX4 = { pctCl: 55.0 };
EX4.x = (EX4.pctCl - CL_KCL) / (CL_NACL - CL_KCL);

// ---------- 1.5 the shell model: Z climbs from 1 to 20 ----------
export const SUBSHELLS = [['1s', 1, 2], ['2s', 2, 2], ['2p', 2, 6], ['3s', 3, 2], ['3p', 3, 6], ['4s', 4, 2]];   // aufbau order to Ca
export const NEUTRONS = [0, 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20];              // most common isotope
export function config(e) {                                   // e electrons → [[label, count], …]
  const out = [];
  for (const [l, , cap] of SUBSHELLS) { if (e <= 0) break; const k = Math.min(cap, e); out.push([l, k]); e -= k; }
  return out;
}
export const shells = e => { const s = [0, 0, 0, 0]; let i = 0; for (const [, n, cap] of SUBSHELLS) { const k = Math.min(cap, Math.max(e - i, 0)); s[n - 1] += k; i += cap; } return s; };
export const configText = e => config(e).map(([l, k]) => `${l}<sup>${k}</sup>`).join(' ');
export const SHELL = { step: 0.75, top: 20, rest: 2.5 };
export const shellZ = c => Math.min(SHELL.top, 1 + Math.floor((c % (SHELL.top * SHELL.step + SHELL.rest)) / SHELL.step));
// the order electrons go into orbitals (Hund: one in each p first): [subshell index, orbital index, spin ±1]
export const FILL = [];
for (const [si, [, , cap]] of SUBSHELLS.entries()) {
  const orb = cap / 2;
  for (let s of [1, -1]) for (let o = 0; o < orb; o++) FILL.push([si, o, s]);
}

// ---------- 1.6 photoelectron spectrum of silicon ----------
// binding energies, MJ/mol, and electrons in each subshell
export const PES = {
  Si: [['1s', 178, 2], ['2s', 15.1, 2], ['2p', 10.3, 6], ['3s', 1.46, 2], ['3p', 0.79, 2]],
  Na: [['1s', 104, 2], ['2s', 6.84, 2], ['2p', 3.67, 6], ['3s', 0.50, 1]],
  Mg: [['1s', 126, 2], ['2s', 9.07, 2], ['2p', 5.31, 6], ['3s', 0.74, 2]],
  O: [['1s', 52.6, 2], ['2s', 3.12, 2], ['2p', 1.31, 4]],
  F: [['1s', 67.2, 2], ['2s', 3.88, 2], ['2p', 1.68, 5]],
};
export const PES_RUN = { atoms: 10, run: 9, rest: 2.5, fly: 0.55 };
const SI_E = PES.Si.reduce((s, p) => s + p[2], 0);
export const PES_SEQ = shuffled(PES.Si.flatMap(([, , k], i) => Array(k * PES_RUN.atoms).fill(i)), 11);   // 140 electrons
export const pesT = c => c % (PES_RUN.run + PES_RUN.rest);
export const pesDt = PES_RUN.run / PES_SEQ.length;
export function pesCounts(c) {                                  // electrons that have reached the detector, per subshell
  const t = pesT(c), n = PES.Si.map(() => 0);
  const k = Math.min(PES_SEQ.length, Math.floor((t - PES_RUN.fly) / pesDt) + 1);
  for (let i = 0; i < k; i++) n[PES_SEQ[i]]++;
  return n;
}
export const SI_ELECTRONS = SI_E;

// ---------- 1.7 periodic trends ----------
// covalent radii, pm (Cordero et al. 2008; C as sp³), and first ionization energies, kJ/mol
export const RADIUS = { Li: 128, Be: 96, B: 84, C: 76, N: 71, O: 66, F: 57, Na: 166, Mg: 141, Al: 121, Si: 111, P: 107, S: 105, Cl: 102, K: 203, Ca: 176 };
export const IE1 = [0, 1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590];
export const ROWS = [['Li', 'Be', 'B', 'C', 'N', 'O', 'F'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], ['K', 'Ca']];
export const WALK = ROWS.flat();                                 // the highlight walks these in order
export const TREND = { step: 0.9, rest: 1.5 };
export const trendI = c => Math.min(WALK.length - 1, Math.floor((c % (WALK.length * TREND.step + TREND.rest)) / TREND.step));
export const zOf = s => SYM.indexOf(s);
export const ROW_OF = s => ROWS.findIndex(r => r.includes(s)) + 2;       // period
export const valence = s => { const z = zOf(s); return shells(z)[ROW_OF(s) - 1]; };

// ---------- 1.8 ionic compounds: Na gives its 3s electron to Cl ----------
export const IONIC = { p: 11 };
export const ION_R = { Na: 102, K: 138, Cl: 181, Mg: 72, O: 140, F: 133 };   // ionic radii, pm (Shannon, 6-coordinate)
export const IE_NA = [496, 4562], IE_MG = [738, 1451, 7733];
export const ionicT = c => c % IONIC.p;
