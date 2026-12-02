// Atoms and crystals: every number the pages quote and the figure draws. Atomic radii and atomic weights are the
// standard hard-sphere values of introductory materials texts (Callister, Table 3.1); measured densities are handbook
// values at room temperature. Each scene reads one clock (seconds) through T(s, key), its time within its own loop;
// with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;

export const RUN = { fcc: 16, bond: 14, cells: 18, packing: 16, block: 16, stack: 18, miller: 24, bragg: 16, grains: 16 };
export const STILL = { fcc: 4, bond: 3.6, cells: 6, packing: 6, block: 9, stack: 13, miller: 2, bragg: 8, grains: 4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

export const NA = 6.022e23;                      // atoms per mole
const NM3_CM3 = 1e-21;                            // 1 nm³ in cm³

// ---------- 1.1 bonding: a model ion pair, E(r) = −A/r + B/rⁿ ----------
// A = e²/4πε₀ = 1.44 eV·nm; n = 8 (the Born exponent for NaCl's ions); B set so the minimum falls at r₀ = 0.282 nm,
// the Na–Cl spacing in rock salt. A model for one isolated pair, not the crystal's lattice energy.
export const PAIR = { A: 1.44, n: 8, r0: 0.282 };
PAIR.B = PAIR.A * PAIR.r0 ** (PAIR.n - 1) / PAIR.n;
export const Epair = r => -PAIR.A / r + PAIR.B / r ** PAIR.n;                       // eV
export const Fpair = r => -PAIR.A / r ** 2 + PAIR.n * PAIR.B / r ** (PAIR.n + 1);   // eV/nm, + = repulsive
export const E0 = Epair(PAIR.r0);
// the moving ion's separation over the loop: from far, in to r₀, a squeeze inside it, and back out
export const bondR = u => 0.6 - 0.36 * gb(u, 0.05, 0.4, 0.62, 0.95);
export const BONDS = [
  ['ionic', "se transfieren electrones; los iones se atraen", "NaCl, MgO", "grande, no direccional"],
  ['covalent', "electrones compartidos entre vecinos", "diamante, Si, SiC", "grande, direccional"],
  ['metallic', "electrones de valencia deslocalizados", "Cu, Fe, Al", "intervalo amplio, no direccional"],
  ["secundario (van der Waals)", "los dipolos se atraen", "entre cadenas de polímero, H₂O", 'small'],
];

// ---------- 1.2 cubic unit cells ----------
// atoms per cell, coordination number, and the edge a in terms of the radius R (where the spheres touch)
export const CELLS = {
  sc: { name: "cúbica simple", n: 1, cn: 6, aR: 2, touch: "a lo largo de una arista" },
  bcc: { name: "cúbica centrada en el cuerpo", n: 2, cn: 8, aR: 4 / Math.sqrt(3), touch: "a lo largo de la diagonal del cuerpo" },
  fcc: { name: "cúbica centrada en las caras", n: 4, cn: 12, aR: 2 * Math.SQRT2, touch: "a lo largo de una diagonal de cara" },
};
export const APF = k => CELLS[k].n * (4 / 3) * Math.PI / CELLS[k].aR ** 3;           // (n · 4/3 πR³) / a³, R = 1

// ---------- 1.4 density from the cell: ρ = nA / (V_c N_A) ----------
// [metal, structure, R (nm), A (g/mol), measured ρ (g/cm³)]
export const METALS = [
  ['copper', 'fcc', 0.1278, 63.55, 8.96],
  ['aluminum', 'fcc', 0.1431, 26.98, 2.70],
  ["hierro (α)", 'bcc', 0.1241, 55.85, 7.87],
  ['tungsten', 'bcc', 0.1371, 183.84, 19.3],
];
export const edge = (k, R) => CELLS[k].aR * R;                                      // nm
export const density = (k, R, A) => CELLS[k].n * A / (edge(k, R) ** 3 * NM3_CM3 * NA);

// ---------- 1.5 close packing: HCP (ABAB…) and FCC (ABCABC…) ----------
export const HCP = { n: 6, cn: 12, ca: Math.sqrt(8 / 3) };                           // ideal c/a = 1.633
export const HCP_APF = HCP.n * (4 / 3) * Math.PI / (3 * Math.sqrt(3) / 2 * 2 ** 2 * (2 * HCP.ca));   // cell: base (3√3/2)a², height c = 1.633a, a = 2R, R = 1
export const HCP_METALS = ['magnesium', "titanio (α)", 'zinc', 'cobalt'];
// the stack builds layer by layer: layer k lands over the loop's [k·LAND, (k+1)·LAND]
export const LAND = 0.14;
export const stackAt = u => [0, 1, 2, 3].map(k => ss(0.06 + k * LAND, 0.06 + (k + 0.8) * LAND, u) - ss(0.9, 0.98, u));

// ---------- 1.6 Miller indices: planes and directions ----------
// each plane: its intercepts as multiples of a (Infinity: parallel to that axis), cycled through in order
export const PLANES = [['(100)', [1, Infinity, Infinity]], ['(110)', [1, 1, Infinity]], ['(111)', [1, 1, 1]], ['(012)', [Infinity, 1, 0.5]]];
export const millerOf = ([x, y, z]) => [x, y, z].map(v => (v === Infinity ? 0 : 1 / v));
export const planeAt = u => { const k = Math.min(PLANES.length - 1, Math.floor(u * PLANES.length)); return { k, w: frac(u * PLANES.length) }; };
export const DIRS = [['[100]', [1, 0, 0]], ['[110]', [1, 1, 0]], ['[111]', [1, 1, 1]]];
// the example direction of the text: from (1, 0, 0) to (0, 1, ½) is [−1, 1, ½] → ×2 → [2̄ 2 1]
export const DIR_EX = { tail: [1, 0, 0], head: [0, 1, 0.5] };

// ---------- 1.7 X-ray diffraction: Bragg's law nλ = 2d sin θ ----------
// α-iron, a = 0.2866 nm, cobalt Kα radiation λ = 0.1790 nm, the (220) planes, first order (Callister, Example 3.20)
export const XRD = { a: 0.2866, lambda: 0.1790, hkl: [2, 2, 0], n: 1 };
export const dSpacing = (a, [h, k, l]) => a / Math.sqrt(h * h + k * k + l * l);
export const D220 = dSpacing(XRD.a, XRD.hkl);
export const THETA = Math.asin(XRD.n * XRD.lambda / (2 * D220)) * 180 / Math.PI;   // degrees
// the figure's planes (world units) and the angle sweeping through the Bragg angle of its spacing
export const BRAGG = { d: 1.0, lambda: 1.0, th: [12, 48] };
BRAGG.theta = Math.asin(BRAGG.lambda / (2 * BRAGG.d)) * 180 / Math.PI;             // 30°
export const braggTh = u => sweep(u, BRAGG.th[0], BRAGG.th[1]);
// path difference in wavelengths, and how strongly the two reflected rays add (1: in phase)
export const pathDiff = th => 2 * BRAGG.d * Math.sin(th * Math.PI / 180) / BRAGG.lambda;
export const inPhase = th => Math.cos(Math.PI * pathDiff(th)) ** 2;

// ---------- 1.8 grains ----------
export const GRAINS = 7;
export const grainAt = u => ({ grow: ss(0.04, 0.6, u) - ss(0.92, 0.99, u) });
