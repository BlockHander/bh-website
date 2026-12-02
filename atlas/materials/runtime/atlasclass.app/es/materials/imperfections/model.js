// Imperfections and diffusion: every number the pages quote and the figure draws. Diffusion data (D₀, Q_d) are the
// standard values tabulated in introductory texts (Callister, Table 5.2); the vacancy, steady-state and carburizing
// examples follow that text's worked examples, every result computed here. Each scene reads one clock (seconds)
// through T(s, key); with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;

export const RUN = { vac: 16, vacT: 14, solutes: 16, edge: 16, bounds: 14, fick1: 12, fick2: 16, arr: 14 };
export const STILL = { vac: 5.5, vacT: 7, solutes: 6, edge: 6.5, bounds: 4, fick1: 3, fick2: 10, arr: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

export const NA = 6.022e23;
export const KB = 8.62e-5;            // Boltzmann's constant, eV/(atom·K)
export const R = 8.314;               // J/(mol·K)
export const K0 = 273;                // °C → K, as the worked examples round it

// ---------- 2.1 vacancies: N_v = N exp(−Q_v / kT) ----------
// copper at 1000 °C: Q_v = 0.9 eV/atom, density 8.4 g/cm³ at that temperature, A = 63.5 g/mol (Callister, Example 4.1)
export const VAC = { Qv: 0.9, rho: 8.4, A: 63.5, tC: 1000, tm: 1085 };
export const sitesPerM3 = (rho, A) => NA * rho / A * 1e6;            // atoms per m³ (ρ in g/cm³)
export const VAC_N = sitesPerM3(VAC.rho, VAC.A);
export const vacFrac = (Qv, TK) => Math.exp(-Qv / (KB * TK));
export const VAC_FR = vacFrac(VAC.Qv, VAC.tC + K0), VAC_NV = VAC_N * VAC_FR;
export const VAC_RT = vacFrac(VAC.Qv, 25 + K0);                       // at room temperature
// the figure's temperature sweep, °C, from room temperature to just under copper's melting point
export const vacTC = u => sweep(u, 25, VAC.tm - 5);

// ---------- 2.2 solid solutions ----------
// Hume-Rothery: radii within ±15%, same crystal structure, similar electronegativity, similar valence
export const HR = { size: 15 };
export const PAIRS = [   // [solvent, solute, R solvent (nm), R solute, structures, electronegativities, verdict]
  ['copper', 'nickel', 0.1278, 0.1246, "FCC, FCC", '1.9, 1.9', "solubilidad total"],
  ['copper', 'zinc', 0.1278, 0.1332, "FCC, HCP", '1.9, 1.6', "hasta cerca de 35 % en peso de Zn (latón)"],
  ["hierro (α)", 'carbon', 0.1241, 0.071, "BCC, —", '1.8, 2.6', "intersticial, como máximo 0.022 % en peso de C"],
];
export const sizeDiff = (r1, r2) => (r2 - r1) / r1 * 100;
// weight percent to atom percent: C′₁ = C₁A₂ / (C₁A₂ + C₂A₁) · 100
export const atPct = (C1, A1, A2) => C1 * A2 / (C1 * A2 + (100 - C1) * A1) * 100;
export const ALCU = { C: 5, A_cu: 63.55, A_al: 26.98 };               // 5 wt% Cu in aluminum
export const ALCU_AT = atPct(ALCU.C, ALCU.A_cu, ALCU.A_al);

// ---------- 2.3 dislocations ----------
// the Burgers vector of FCC copper: half a face diagonal, a√2/2
export const CU_A = 0.3615;
export const BURGERS = CU_A * Math.SQRT2 / 2;
// the figure: an edge dislocation gliding left to right across a block of N columns (spacing 1)
export const EDGE = { cols: 15, rows: 10, w: 0.9 };
export const edgeX = u => -EDGE.cols / 2 - 2 + (EDGE.cols + 4) * ss(0.08, 0.88, u);

// ---------- 2.4 grain size: n = 2^(G − 1) grains per square inch at 100× ----------
export const astmN = (G, mag = 100) => 2 ** (G - 1) * (100 / mag) ** 2;
export const ASTM = { G: 6, mag: 85 };
export const ASTM_N = astmN(ASTM.G), ASTM_NM = astmN(ASTM.G, ASTM.mag);

// ---------- 2.6 Fick's first law: J = −D dC/dx (Callister, Example 5.1) ----------
// carbon through a steel plate at 700 °C: 1.2 kg/m³ at 5 mm, 0.8 kg/m³ at 10 mm, D = 3 × 10⁻¹¹ m²/s
export const FICK1 = { D: 3e-11, C: [1.2, 0.8], x: [5e-3, 10e-3] };
export const J1 = -FICK1.D * (FICK1.C[1] - FICK1.C[0]) / (FICK1.x[1] - FICK1.x[0]);   // kg/(m²·s)

// ---------- 2.8 diffusion data, and D = D₀ exp(−Q_d / RT) ----------
// [diffusing species, host, D₀ (m²/s), Q_d (J/mol), interstitial?]
export const DIFF = [
  ['C', "α-Fe (BCC)", 1.1e-6, 87.4e3, true],
  ['C', "γ-Fe (FCC)", 2.3e-5, 148e3, true],
  ["Fe", "α-Fe (BCC)", 2.8e-4, 251e3, false],
  ["Cu", "Cu", 7.8e-5, 211e3, false],
];
export const Dof = ([, , D0, Q], TK) => D0 * Math.exp(-Q / (R * TK));
export const C_GAMMA = DIFF[1];
// the plot: 1000/T on x from 0.6 to 1.1 (K⁻¹, ×1000), log₁₀ D on y
export const ARR = { x: [0.6, 1.1], y: [-20, -8] };
export const arrX = u => sweep(u, 0.66, 1.04);

// ---------- 2.7 Fick's second law: carburizing a 0.25 wt% C steel at 950 °C ----------
// surface held at 1.20 wt% C; how long until 0.80 wt% C at 0.5 mm? (Callister, Example 5.2, with D from the table)
export function erf(x) {   // Abramowitz–Stegun 7.1.26, |error| < 1.5 × 10⁻⁷
  const s = Math.sign(x), t = 1 / (1 + 0.3275911 * Math.abs(x));
  return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
}
export function erfinv(y) { let lo = 0, hi = 4; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (erf(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; }
export const CARB = { C0: 0.25, Cs: 1.20, Cx: 0.80, x: 0.5e-3, tC: 950 };
export const CARB_D = Dof(C_GAMMA, CARB.tC + K0);
export const CARB_RATIO = (CARB.Cx - CARB.C0) / (CARB.Cs - CARB.C0);  // = 1 − erf(z)
export const CARB_Z = erfinv(1 - CARB_RATIO);
export const CARB_T = CARB.x ** 2 / (4 * CARB_D * CARB_Z ** 2);       // seconds
export const conc = (x, t, D = CARB_D) => t <= 0 ? (x <= 0 ? CARB.Cs : CARB.C0) : CARB.Cs - (CARB.Cs - CARB.C0) * erf(x / (2 * Math.sqrt(D * t)));
// the figure's time: up to 2 × CARB_T, then the profile is wiped back for the next loop
export const carbT = u => 2 * CARB_T * ss(0.04, 0.82, u);
