// Ceramics, polymers and composites: every number the pages quote and the figure draws. Ionic radii, coordination
// rules, the glass-fiber composite example, glass and melting temperatures and the porosity relation follow
// introductory texts (Callister, Chapters 12–16; the ionic radii are Shannon's, as tabulated there). The bend test,
// the molecular weight, the specific-volume and polymer stress–strain curves and the fiber-length example are
// hypothetical, built from the named constants here and labelled so on the pages.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const lerp = (a, b, t) => a + (b - a) * t;

export const RUN = { ionic: 14, flex: 12, chain: 16, structures: 12, polyT: 16, pss: 14, fibers: 16 };
export const STILL = { ionic: 3.5, flex: 6.4, chain: 9, structures: 3, polyT: 8, pss: 9, fibers: 4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 6.1 ceramic crystal structures ----------
export const NA_A = 6.022e23;
export const ION = { 'Na⁺': 0.102, 'Cs⁺': 0.170, 'Cl⁻': 0.181, 'Mg²⁺': 0.072, 'O²⁻': 0.140, 'Ca²⁺': 0.100, 'F⁻': 0.133 };   // nm
// [ratio from, ratio to, coordination number, geometry]
export const CN_RULES = [[0, 0.155, 2, 'linear'], [0.155, 0.225, 3, 'triangle'], [0.225, 0.414, 4, 'tetrahedron'], [0.414, 0.732, 6, 'octahedron'], [0.732, 1.0, 8, 'cube']];
export const cnOf = r => CN_RULES.find(([a, b]) => r >= a && r < b);
export const R_NACL = ION['Na⁺'] / ION['Cl⁻'];
export const R_CSCL = ION['Cs⁺'] / ION['Cl⁻'];
export const R_MGO = ION['Mg²⁺'] / ION['O²⁻'];
// rock salt: ions touch along the cube edge, a = 2(r_C + r_A); four formula units per cell
export const A_NA = 22.99, A_CL = 35.45;   // g/mol
export const NACL_A = 2 * (ION['Na⁺'] + ION['Cl⁻']);                  // nm
export const NACL_RHO = 4 * (A_NA + A_CL) / ((NACL_A * 1e-7) ** 3 * NA_A);   // g/cm³
export const NACL_RHO_MEAS = 2.16;
// cesium chloride: ions touch along the body diagonal, a√3 = 2(r_C + r_A)
export const CSCL_A = 2 * (ION['Cs⁺'] + ION['Cl⁻']) / Math.sqrt(3);
export const ionicAt = u => gb(u, 0.1, 0.3, 0.6, 0.8);   // the ions shrinking to show the cell

// ---------- 6.2 mechanical behavior of ceramics ----------
// three-point bending of a rectangular bar: σ_fs = 3 F_f L / (2 b d²) (hypothetical alumina bar)
export const BEND = { F: 1500, L: 40, b: 10, d: 5 };   // N, mm, mm, mm
export const flexural = (F, L, b, d) => 3 * F * L / (2 * b * d * d);   // MPa
export const BEND_S = flexural(BEND.F, BEND.L, BEND.b, BEND.d);
// porosity: E = E₀(1 − 1.9P + 0.9P²); alumina E₀ = 393 GPa
export const POR = { E0: 393, P: 0.05 };
export const porE = (E0, P) => E0 * (1 - 1.9 * P + 0.9 * P * P);
export const POR_E = porE(POR.E0, POR.P);
export const flexAt = u => ({ load: ss(0.08, 0.5, u), broken: u > 0.52 && u < 0.92, fall: ss(0.52, 0.72, u) * (u < 0.92 ? 1 : 0) });

// ---------- 6.3 polymer molecules ----------
export const AW = { C: 12.01, H: 1.008, Cl: 35.45, F: 19.00 };
export const MER = {
  'polyethylene': 2 * AW.C + 4 * AW.H,
  'poly(vinyl chloride)': 2 * AW.C + 3 * AW.H + AW.Cl,
  'polytetrafluoroethylene': 2 * AW.C + 4 * AW.F,
  'polypropylene': 3 * AW.C + 6 * AW.H,
};
export const PE_MN = 100000;                       // g/mol, a hypothetical polyethylene
export const PE_DP = PE_MN / MER.polyethylene;
// a hypothetical sample: chains in molecular-weight ranges [low, high (g/mol), number fraction x_i, weight fraction w_i]
export const MW = [[5000, 10000, 0.05, 0.02], [10000, 15000, 0.16, 0.10], [15000, 20000, 0.22, 0.18], [20000, 25000, 0.27, 0.29], [25000, 30000, 0.20, 0.26], [30000, 35000, 0.08, 0.13], [35000, 40000, 0.02, 0.02]];
export const MN = MW.reduce((s, [a, b, x]) => s + x * (a + b) / 2, 0);
export const MWW = MW.reduce((s, [a, b, , w]) => s + w * (a + b) / 2, 0);
export const chainAt = u => ss(0.05, 0.8, u) - ss(0.9, 0.98, u);   // fraction of the drawn chain built

// ---------- 6.4–6.5 thermal behavior ----------
// [polymer, T_g °C, T_m °C]
export const TGM = [["polietilena (massa jenis rendah)", -110, 115], ['polypropylene', -18, 175], ["nilon 6,6", 57, 265], ['poly(ethylene terephthalate)', 69, 265], ['poly(vinyl chloride)', 87, 212], ['polystyrene', 100, 240], ['polycarbonate', 150, 265], ['polytetrafluoroethylene', -97, 327]];
// specific volume against temperature, hypothetical: glass, semicrystalline, crystalline (cm³/g)
export const SV = { tg: 70, tm: 260, v0: 0.72, aGlass: 2.0e-4, aRubber: 5.5e-4, aCryst: 1.6e-4, aLiq: 6.0e-4, jump: 0.06 };
export const vAmorph = t => SV.v0 + 0.02 + SV.aGlass * t + (t > SV.tg ? (SV.aRubber - SV.aGlass) * (t - SV.tg) : 0);
export const vCryst = t => SV.v0 + SV.aCryst * t + (t > SV.tm ? SV.jump + (SV.aLiq - SV.aCryst) * (t - SV.tm) : 0);
const blend = (t, w) => 1 / (1 + Math.exp(-(t - SV.tm) / w));
export const vSemi = t => { const c = 0.5 * (1 - blend(t, 8)); return c * vCryst(Math.min(t, SV.tm - 1)) + (1 - c) * vAmorph(t) - (t > SV.tm ? 0 : 0); };
export const polyTAt = u => sweep(u, -50, 320);

// ---------- 6.6 polymer stress–strain (hypothetical) ----------
export const PSS = {
  brittle: [[0, 0], [0.05, 60]],
  plastic: [[0, 0], [0.06, 36], [0.1, 45], [0.22, 33], [0.5, 31], [2.6, 33], [3.2, 40]],
  elastomer: [[0, 0], [0.5, 1.6], [2, 3.2], [4, 6], [5.4, 11], [6, 15]],
};
export const polyline = pts => x => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return NaN; };
export const pssAt = u => ss(0.05, 0.85, u);

// ---------- 6.7–6.8 fiber-reinforced composites: rule of mixtures (Callister, Example 16.1) ----------
export const CMP = { Ef: 69, Em: 3.4, Vf: 0.40 };   // GPa: glass fiber, polyester resin
CMP.Vm = 1 - CMP.Vf;
export const eLong = (Vf, Ef = CMP.Ef, Em = CMP.Em) => Em * (1 - Vf) + Ef * Vf;           // isostrain, upper bound
export const eTrans = (Vf, Ef = CMP.Ef, Em = CMP.Em) => Em * Ef / (Em * Vf + Ef * (1 - Vf));   // isostress, lower bound
export const E_CL = eLong(CMP.Vf), E_CT = eTrans(CMP.Vf);
export const LOAD_RATIO = CMP.Ef * CMP.Vf / (CMP.Em * CMP.Vm);   // F_f / F_m
// critical fiber length l_c = σ_f* d / (2 τ_c) (hypothetical glass fiber and resin)
export const LC = { sf: 3500, d: 0.015, tau: 30 };   // MPa, mm, MPa
export const LC_L = LC.sf * LC.d / (2 * LC.tau);     // mm
export const fiberAt = u => ({ trans: gb(u, 0.42, 0.52, 0.9, 0.98), pull: gb(u, 0.05, 0.2, 0.32, 0.42) + gb(u, 0.55, 0.68, 0.8, 0.9) });
