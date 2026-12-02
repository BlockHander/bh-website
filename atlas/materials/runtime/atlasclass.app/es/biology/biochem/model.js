// Chemistry of life model: every number the pages quote and the figure draws. Pure data and functions; each scene
// of the figure reads one clock (seconds) through the helpers below.
const TAU = 2 * Math.PI;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const frac = x => x - Math.floor(x);

// ---------- 1.1 water: the molecule, and why it sticks to itself ----------
export const WATER = { OH: 0.96, HOH: 104.5, OO: 2.8, hbMax: 2.5, n: 16, period: 24 };   // Å, degrees, Å, Å, molecules, s
export const EN = { O: 3.44, H: 2.20, C: 2.55, N: 3.04, S: 2.58 };                         // Pauling electronegativity
// boiling points (°C) and molar masses (g/mol) of four small hydrides: only water and ammonia hydrogen-bond strongly
export const HYDRIDES = [
  { f: "H<sub>2</sub>O", M: 18.02, bp: 100.0, hb: true },
  { f: "NH<sub>3</sub>", M: 17.03, bp: -33.3, hb: true },
  { f: "H<sub>2</sub>S", M: 34.08, bp: -60.3, hb: false },
  { f: "CH<sub>4</sub>", M: 16.04, bp: -161.5, hb: false },
];

// ---------- 1.1 cohesion and adhesion: water climbing glass tubes (Jurin's law, contact angle 0) ----------
export const CAP = { gamma: 0.0728, rho: 998, g: 9.81, radii: [1.0, 0.5, 0.25], period: 10 };   // N/m, kg/m³, m/s², mm
export const capHeight = rmm => 2 * CAP.gamma / (CAP.rho * CAP.g * rmm / 1000) * 1000;           // mm
// fraction of its full height a column has reached: rises 0–4 s, holds, drains 8–10 s
export const capRise = c => { const t = c % CAP.period; return t < 4 ? smooth(t / 4) : t < 8 ? 1 : 1 - smooth((t - 8) / 2); };

// ---------- 1.1 holding heat: equal heaters into equal masses of water and ethanol ----------
export const HEAT = { P: 50, m: 100, T0: 20, tEnd: 120, cWater: 4.18, cEthanol: 2.44, period: 12, run: 9 };   // W, g, °C, s, J/(g·°C)
export const heatTime = c => HEAT.tEnd * clamp01((c % HEAT.period) / HEAT.run);
export const temp = (cp, t) => HEAT.T0 + HEAT.P * t / (HEAT.m * cp);
export const VAP = { water37: 2.41, water100: 2.26, ethanol: 0.84 };        // heat of vaporization, kJ/g
export const BODY = { mass: 70, c: 3.47, sweat: 100 };                       // kg, J/(g·°C), g evaporated
export const sweatHeat = BODY.sweat * VAP.water37;                           // kJ carried off
export const sweatCool = sweatHeat * 1000 / (BODY.mass * 1000 * BODY.c);     // °C

// ---------- 1.2 the elements of life ----------
export const ELEMS = ['C', 'H', 'O', 'N', 'P', 'S'];
export const CLASSES = [
  { key: 'carb', name: "Carbohidratos", els: ['C', 'H', 'O'] },
  { key: 'lipid', name: "Lípidos", els: ['C', 'H', 'O', 'P'], note: "P solo en los fosfolípidos" },
  { key: 'protein', name: "Proteínas", els: ['C', 'H', 'O', 'N', 'S'] },
  { key: 'nucleic', name: "Ácidos nucleicos", els: ['C', 'H', 'O', 'N', 'P'] },
];
export const ELEM_PERIOD = 3;                                               // s per class
export const elemClass = c => Math.floor(c / ELEM_PERIOD) % CLASSES.length;
// percent of human body mass, by element
export const BODY_PCT = [['O', 65.0], ['C', 18.5], ['H', 9.5], ['N', 3.3], ["Ca", 1.5], ['P', 1.0], ['K', 0.4], ['S', 0.3]];
export const SOURCES = { C: "CO<sub>2</sub>", H: "H<sub>2</sub>O", O: "H<sub>2</sub>O, CO<sub>2</sub>", N: "NO<sub>3</sub><sup>−</sup>, NH<sub>4</sub><sup>+</sup>", P: "PO<sub>4</sub><sup>3−</sup>", S: "SO<sub>4</sub><sup>2−</sup>" };

// ---------- 1.3 dehydration synthesis and hydrolysis ----------
export const POLY = { n: 6, step: 2, period: 20 };      // monomers in the chain, s per join; built in 10 s, taken apart in 10
export const MASS = { glucose: 180.16, water: 18.02 };  // g/mol
export const polymerMass = (n, m = MASS.glucose) => n * m - (n - 1) * MASS.water;
// the build clock: runs 0 → 10 then back to 0, so hydrolysis is dehydration played backwards
export const polyT = c => { const t = c % POLY.period; return t < POLY.period / 2 ? t : POLY.period - t; };
export const polyBuilding = c => (c % POLY.period) < POLY.period / 2;
export const polyJoined = c => Math.max(0, Math.min(POLY.n - 1, Math.floor((polyT(c) + 1) / POLY.step)));   // joins done (each lands 1 s into its step)

// ---------- 1.4 carbohydrates: one end against many ----------
export const CARB = { step: 0.9, grow: 9, period: 12, linear: 11 };
export const carbGen = c => { const t = c % CARB.period; return t < CARB.grow ? t / CARB.step : CARB.grow / CARB.step; };

// ---------- 1.5 lipids ----------
// 18-carbon fatty acids: double bonds and melting point (°C)
export const FATTY = [
  { name: "ácido esteárico", db: 0, mp: 69.3 },
  { name: "ácido oleico", db: 1, mp: 13.4 },
  { name: "ácido linoleico", db: 2, mp: -5 },
  { name: "ácido α-linolénico", db: 3, mp: -11 },
];
export const KINK = 35;                                    // degrees a cis double bond bends the chain (drawn)
export const ENERGY = { fat: 37, carb: 17 };               // kJ released per gram, oxidized
export const STORE = 1000;                                 // kJ, the worked example

// ---------- 1.6 nucleic acids ----------
export const STRAND = { step: 2.5, seq: 'ATGCCGTA', show: 7 };
export const strandCycle = c => Math.floor(c / STRAND.step);
export const HELIX = { seq: 'ATGCGCATTAGC', perTurn: 10.5, rise: 0.34, diameter: 2, period: 16 };   // bp/turn, nm/bp, nm, s
export const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
export const HBONDS = { A: 2, T: 2, G: 3, C: 3 };
export const gcPercent = s => 100 * [...s].filter(b => b === 'G' || b === 'C').length / s.length;
export const hbTotal = s => [...s].reduce((n, b) => n + HBONDS[b], 0);
// Chargaff's measurements on human DNA, mole percent
export const CHARGAFF = { A: 30.9, T: 29.4, G: 19.9, C: 19.8 };

// ---------- 1.7 proteins ----------
export const PEPTIDE = { step: 2.5, show: 8, classes: 'NPCNNPCPNC' };          // N nonpolar, P polar, C charged
export const RCLASS = { N: "hidrofóbico (no polar)", P: "hidrofílico (polar)", C: "iónico (con carga)" };
export const peptideCycle = c => Math.floor(c / PEPTIDE.step);
export const RESIDUE = { avg: 110 };                                            // Da, average residue in a protein
export const FOLD = {
  n: 24, period: 20,
  // keyframes: [time, stage]; between them the chain moves from one stage's shape to the next
  keys: [[0, 0], [2, 0], [4, 1], [7, 1], [9, 2], [12, 2], [14, 3], [17, 3], [19.5, 0], [20, 0]],
  names: ['primary', 'secondary', 'tertiary', 'quaternary'],
};
// where the fold is at clock c: [from stage, to stage, eased progress 0–1]
export function foldAt(c) {
  const t = c % FOLD.period, K = FOLD.keys;
  for (let i = 0; i < K.length - 1; i++) if (t < K[i + 1][0]) return [K[i][1], K[i + 1][1], smooth((t - K[i][0]) / (K[i + 1][0] - K[i][0]))];
  return [0, 0, 1];
}
export const foldStage = c => { const [a, b, u] = foldAt(c); return u > 0.5 ? b : a; };
export const HEMOGLOBIN = { alpha: 141, beta: 146 };            // residues per chain; two of each
