// Mechanical properties: every number the pages quote and the figure draws. Moduli and Poisson's ratios are the
// room-temperature values tabulated in introductory texts (Callister, Table 6.1); the stress–strain curve is a
// hypothetical annealed low-carbon steel built from E and the Hollomon law σ_T = Kε_Tⁿ with K and n typical of that
// steel (Callister, Table 6.4), so every point on it, and every property read from it, is computed here.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;

export const RUN = { tensile: 18, loads: 12, elastic: 12, poisson: 12, curve: 16, areas: 14, true: 16, hardness: 14, design: 14 };
export const STILL = { tensile: 9.5, loads: 3, elastic: 3, poisson: 3, curve: 11, areas: 7, true: 12, hardness: 9, design: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 3.2 moduli: [metal, E (GPa), G (GPa), ν] ----------
export const MODULI = [
  ['aluminum', 69, 25, 0.33], ['brass', 97, 37, 0.34], ['copper', 110, 46, 0.34], ['magnesium', 45, 17, 0.29],
  ['nickel', 207, 76, 0.31], ['steel', 207, 83, 0.30], ['titanium', 107, 45, 0.34], ['tungsten', 407, 160, 0.28],
];
export const mod = name => MODULI.find(m => m[0] === name);
export const shearFromE = (E, nu) => E / (2 * (1 + nu));

// ---------- 3.1–3.2 elastic stretch of a copper bar (Callister, Example 6.1) ----------
export const EX1 = { sigma: 276, L0: 305, E: mod('copper')[1] };          // MPa, mm, GPa
export const EX1_DL = EX1.sigma * EX1.L0 / (EX1.E * 1000);                 // mm
// the elastic scene: one stress on three bars; strains, and how far each bar stretches (exaggerated in the figure)
export const ELAST = { sigma: 200, L0: 1000, metals: ['steel', 'copper', 'aluminum'] };   // MPa, mm
export const elastStrain = name => ELAST.sigma / (mod(name)[1] * 1000);

// ---------- 3.3 Poisson: a brass cylinder pulled until its diameter shrinks by 2.5 µm (Callister, Example 6.2) ----------
export const EX2 = { d0: 10, dd: -2.5e-3, nu: mod('brass')[3], E: mod('brass')[1] };   // mm, mm, —, GPa
EX2.ex = EX2.dd / EX2.d0;                                                  // lateral strain
EX2.ez = -EX2.ex / EX2.nu;                                                 // axial strain
EX2.sigma = EX2.ez * EX2.E * 1000;                                         // MPa
EX2.F = EX2.sigma * Math.PI * (EX2.d0 / 2) ** 2;                           // N (MPa · mm²)

// ---------- 3.4–3.6 the tensile test: a hypothetical annealed low-carbon steel ----------
export const ST = { E: 207e3, K: 600, n: 0.21, ef: 0.40, sf: 300 };      // MPa; fracture at engineering strain ef, stress sf
// total engineering strain at engineering stress σ before necking: elastic σ/E plus plastic from the Hollomon law
const trueOfEng = (s, e) => s * (1 + e);
// engineering stress at engineering strain e, up to the onset of necking (true strain = n): solve by bisection on σ_T
function sigmaUniform(e) {
  const eT = Math.log(1 + e); let lo = 0, hi = 2000;
  for (let k = 0; k < 80; k++) { const sT = (lo + hi) / 2, eTot = sT / ST.E + (sT / ST.K) ** (1 / ST.n); if (eTot < eT) lo = sT; else hi = sT; }
  return (lo + hi) / 2 / (1 + e);
}
export const EU = Math.exp(ST.n) - 1;                                       // necking begins at true strain n (Considère)
export const SU = sigmaUniform(EU);                                         // tensile strength
// past the tensile strength the neck carries the load down to fracture
export const sigmaEng = e => (e <= EU ? sigmaUniform(e) : SU - (SU - ST.sf) * ((e - EU) / (ST.ef - EU)) ** 2);
// 0.2% offset yield: where the line σ = E(ε − 0.002) meets the curve
export const OFFSET = 0.002;
export const SY = (() => { let lo = OFFSET, hi = 0.05; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (ST.E * (m - OFFSET) < sigmaEng(m)) lo = m; else hi = m; } return sigmaEng((lo + hi) / 2); })();
export const EY = SY / ST.E + OFFSET;
export const PL = (() => { let e = 1e-5; while (Math.abs(sigmaEng(e) - ST.E * e) / (ST.E * e) < 0.01) e *= 1.01; return sigmaEng(e); })();   // proportional limit: 1% off the line
export const PCT_EL = (ST.ef - ST.sf / ST.E) * 100;                         // elastic recovery taken off
export const RA = { d0: 12.8, df: 8.0 };                                    // mm, hypothetical specimen
export const PCT_RA = (1 - (RA.df / RA.d0) ** 2) * 100;
// resilience and toughness, MJ/m³ (= MPa)
export const RESIL = SY ** 2 / (2 * ST.E);
export const area = (a, b, fn = sigmaEng, n = 4000) => { let s = 0; for (let i = 0; i < n; i++) { const x = a + (b - a) * (i + 0.5) / n; s += fn(x); } return s * (b - a) / n; };
export const TOUGH = area(0, ST.ef);
// a hypothetical brittle ceramic for comparison: linear to fracture
export const BRITTLE = { E: 380e3, sf: 300 };
export const BRITTLE_TOUGH = BRITTLE.sf ** 2 / (2 * BRITTLE.E);
// the figure's strain over the loop
export const tensE = u => ST.ef * ss(0.04, 0.78, u);
export const broken = u => u > 0.78 && u < 0.96;

// ---------- 3.6 true stress and strain ----------
export const trueS = e => trueOfEng(sigmaEng(e), e);
export const trueE = e => Math.log(1 + e);
export const SUT = trueS(EU);

// ---------- 3.7 Brinell hardness: HB = 2P / (πD(D − √(D² − d²))) ----------
export const HB = { P: 3000, D: 10, d: 4.0 };                              // kgf, mm, mm
export const brinell = (P, D, d) => 2 * P / (Math.PI * D * (D - Math.sqrt(D * D - d * d)));
export const HB_VAL = brinell(HB.P, HB.D, HB.d);
export const TS_HB = 3.45;                                                   // TS (MPa) ≈ 3.45 × HB, for steels
export const hardAt = u => ({ down: ss(0.08, 0.38, u) - ss(0.5, 0.66, u), dent: ss(0.3, 0.4, u) - ss(0.9, 0.98, u), measure: gb(u, 0.66, 0.72, 0.88, 0.94) });

// ---------- 3.8 design: working stress σ_w = σ_y / N (Callister, Example 6.6) ----------
export const DES = { F: 220000, sy: 310, N: 5 };                             // N, MPa
DES.sw = DES.sy / DES.N;
DES.d = 2 * Math.sqrt(DES.F / (Math.PI * DES.sw)) ;                          // mm (N / MPa → mm²)
// twenty hypothetical yield tests of the same steel: the scatter a design must cover
export const TESTS = (() => { let a = 7; const r = () => (a = a * 16807 % 2147483647) / 2147483647; return Array.from({ length: 20 }, () => { let z = 0; for (let k = 0; k < 6; k++) z += r(); return +(DES.sy + (z - 3) * 18).toFixed(0); }); })();
export const TEST_MEAN = TESTS.reduce((s, x) => s + x, 0) / TESTS.length;
export const TEST_SD = Math.sqrt(TESTS.reduce((s, x) => s + (x - TEST_MEAN) ** 2, 0) / (TESTS.length - 1));
