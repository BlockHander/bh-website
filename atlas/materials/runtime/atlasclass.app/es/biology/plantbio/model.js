// Plant transport and water potential model: every number the pages quote and the figure draws. Pure functions; each
// scene of the figure reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };

// ---------- constants ----------
export const RHO = 1000, G = 9.81;                                    // water, kg/m³; gravity, m/s²
export const R = 8.31, TK = 293;                                      // L·kPa/(mol·K); 20 °C
export const psiS = (C, i = 1, T = TK) => -i * C * R * T;              // solute potential, kPa
export const MPA_HEIGHT = 1e6 / (RHO * G);                            // metres of water column per MPa
export const heightFor = mpa => mpa * MPA_HEIGHT;

// ---------- the opener: water up the xylem, sugar both ways in the phloem ----------
export const PLANT = { run: 12, water: 14, sugar: 10 };               // the loop; water dots; sugar dots
export const plantU = (c, k, n) => frac(c / PLANT.run + k / n);

// ---------- B3.2 xylem: one loop of the water column; lignin rings per vessel element ----------
export const XYL = { run: 8, elements: 3, rings: 4, rise: 1 };        // the column rises one molecule spacing a loop
export const XYL_DIAM = [20, 500];                                     // vessel diameters, µm (typical range)

// ---------- B3.2 transpiration: the leaf, and a potometer reading ----------
export const LEAF = { run: 10, vapor: 9 };
export const POTO = { r: 0.5, dist: 42, min: 10 };                    // capillary radius mm, bubble moved mm, in minutes
export const POTO_VOL = Math.PI * POTO.r ** 2 * POTO.dist;            // mm³ = µL
export const POTO_RATE = POTO_VOL / POTO.min;                         // µL per minute
export const vaporOut = c => Math.floor(c / LEAF.run * LEAF.vapor);
export const FACTORS = [
  ['light', 'up', "los estomas se abren más"],
  ['temperature', 'up', "evaporación y difusión más rápidas"],
  ['humidity', 'down', "un gradiente de vapor menor de la hoja al aire"],
  ['wind', 'up', "el aire húmedo se aleja de los estomas"],
];

// ---------- B3.2 cohesion–tension: water potential falls from soil to air ----------
export const PATH = [['soil', -0.3], ['root', -0.5], ['stem', -0.8], ['leaf', -1.2]];   // MPa, illustrative
export const RH = 0.5, VW = 18.0e-6, RJ = 8.314;                     // air's relative humidity; m³/mol of water; J/(mol·K)
export const PSI_AIR = RJ * TK / VW * Math.log(RH) / 1e6;            // MPa
export const TREE = 116;                                              // m, the tallest living tree (a coast redwood)
export const TREE_MPA = TREE / MPA_HEIGHT;                            // MPa needed just to hold the column up
export const COH = { run: 6, n: 11, d: 0.62 };                       // the chain moves up one spacing d per loop

// ---------- B3.2 root pressure ----------
export const ROOT = { run: 10, ions: 6, water: 8, pressure: 0.1 };   // MPa, a typical root pressure
export const ROOT_H = heightFor(ROOT.pressure);                       // m it could push water, ignoring friction
export const ROOT_STEPS = [
  [0.00, "iones absorbidos por el pelo radicular"],
  [0.25, "a través de la corteza"],
  [0.50, "bombeados al xilema (ATP)"],
  [0.70, "el agua los sigue por ósmosis"],
];
export const rootStep = c => stepOf(ROOT_STEPS, frac(c / ROOT.run));

// ---------- B3.2 phloem ----------
export const PHL = { run: 8, n: 16 };

// ---------- B3.2 translocation: a source, a sink and the pressure between them ----------
export const FLOW = { run: 12, sugar: 8, water: 12 };
// illustrative values, MPa: at the source sucrose is loaded and water follows in; at the sink it is unloaded
export const SRC = { xylem: -0.8, psiS: -1.9, psiP: 1.0 };
export const SNK = { xylem: -0.6, psiS: -0.8, psiP: 0.6 };
export const SRC_PSI = SRC.psiS + SRC.psiP, SNK_PSI = SNK.psiS + SNK.psiP;
export const DRIVE = SRC.psiP - SNK.psiP;                              // the pressure difference driving mass flow
export const TRACER = { dist: 0.6, min: 50 };                          // a ¹⁴C label moved 0.6 m in 50 min
export const TRACER_RATE = TRACER.dist / (TRACER.min / 60);            // m/h
export const FLOW_STEPS = [
  [0.00, "sacarosa cargada en la fuente (activo)"],
  [0.20, "el agua entra desde el xilema"],
  [0.35, "flujo masivo a favor del gradiente de presión"],
  [0.75, "la sacarosa se descarga en el sumidero; el agua sale"],
];
export const flowStep = c => stepOf(FLOW_STEPS, frac(c / FLOW.run));

// ---------- B3.2 the stem in section ----------
export const STEM = { run: 16, bundles: 8 };

// ---------- D2.3 water potential: an osmometer with a piston ----------
export const OSM = { C: 0.1, run: 14, lag: 1.4 };
export const OSM_PSIS = psiS(OSM.C);                                  // kPa
export const OSM_HEAD = heightFor(-OSM_PSIS / 1000);                  // m of water the solution could pull up
export const osmPsiP = c => sweep(c, 0, -2 * OSM_PSIS, OSM.run);      // the piston's pressure, kPa
export const osmPsi = c => OSM_PSIS + osmPsiP(c);
export const osmLevel = c => -osmPsi(c - OSM.lag) / -OSM_PSIS;        // +1 risen to the top, −1 fallen, 0 level
// the worked examples, kPa
export const EX1 = { psiS: -700, psiP: 300, bath: -500 };
export const EX1_PSI = EX1.psiS + EX1.psiP;
export const EX2 = { A: { psiS: -600, psiP: 400 }, B: { psiS: -500, psiP: 100 } };
export const EX2_A = EX2.A.psiS + EX2.A.psiP, EX2_B = EX2.B.psiS + EX2.B.psiP;

// ---------- D2.3 tonicity: a plant cell and a red blood cell in a changing bath ----------
export const TON = { C0: 0.3, lo: 0.1, hi: 0.55, run: 14, lag: 1.2 };
export const bathC = c => sweep(c, TON.lo, TON.hi, TON.run);
export const cellC = c => bathC(c - TON.lag);                          // the red blood cell, catching up
export const rbcVol = c => TON.C0 / cellC(c);
export const plantVol = c => Math.min(1, TON.C0 / cellC(c));          // the wall stops the protoplast swelling past full
export const plantPsiP = c => Math.max(0, -psiS(TON.C0 - cellC(c)));   // kPa: pressure makes up what the bath can't
export const CELL_PSIS = psiS(TON.C0);
export const tonicity = (C, ref = TON.C0) => C < ref - 0.005 ? 'hypotonic' : C > ref + 0.005 ? 'hypertonic' : 'isotonic';
export const plantState = c => plantVol(c) < 0.97 ? 'plasmolyzed' : plantPsiP(c) > 20 ? 'turgid' : 'flaccid';
export const SALINE = 0.9;                                             // % NaCl, isotonic with blood (normal saline)
export const SALINE_M = SALINE * 10 / 58.44;                           // mol/L
export const SALINE_OSM = 2 * SALINE_M;                                // osmol/L, two ions per NaCl

// ---------- D2.3 the potato experiment (hypothetical class data) ----------
export const POT = { run: 12, C: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], pct: [12.0, 7.6, 3.1, -1.4, -6.2, -10.4, -14.9] };
const n = POT.C.length, mx = POT.C.reduce((a, b) => a + b) / n, my = POT.pct.reduce((a, b) => a + b) / n;
export const POT_SLOPE = POT.C.reduce((s, x, i) => s + (x - mx) * (POT.pct[i] - my), 0) / POT.C.reduce((s, x) => s + (x - mx) ** 2, 0);
export const POT_INT = my - POT_SLOPE * mx;
export const POT_X0 = -POT_INT / POT_SLOPE;                            // M: no change in mass
export const POT_PSI = psiS(POT_X0);                                   // kPa: the tissue's water potential
export const POT_MASS = 2.40;                                          // g, a cylinder's starting mass
export const potFit = x => POT_INT + POT_SLOPE * x;
export const potGrow = c => sweep(c, 0, 1, POT.run);                   // 0: before soaking, 1: after
