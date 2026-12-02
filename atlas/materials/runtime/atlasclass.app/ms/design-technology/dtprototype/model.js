// Design process and prototyping: every number the pages quote and the figure draws. One product runs through the
// chapter, a hypothetical phone stand whose side profile (SIDE, mm) is laser-cut, 3D-printed, drawn and tested; its
// geometry, the stresses in its arm, print and cut times, the decision matrix and the user-test results are computed here.
// Material values are typical handbook figures (acrylic: E ≈ 3.2 GPa, tensile strength ≈ 70 MPa; PLA: 1.24 g/cm³).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();

export const RUN = { stand: 16, fidelity: 20, looks: 16, fea: 16, diamond: 20, spec: 16, matrix: 20, ortho: 16, explode: 14, print: 24, laser: 20, testing: 24 };
export const STILL = { stand: 6, fidelity: 15, looks: 5, fea: 8, diamond: 7, spec: 5, matrix: 17, ortho: 7, explode: 5, print: 15, laser: 12, testing: 20 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];
export const cycle = (s, k, n) => { const x = U(s, k) * n; return { k: Math.min(Math.floor(x), n - 1), u: frac(x) }; };

// ---------- the phone stand's side profile (mm): a base, a sloping arm and a lip, counterclockwise ----------
export const SIDE = [[0, 0], [94, 0], [94, 20], [86, 20], [86, 8], [74, 8], [36, 88], [24, 88], [60, 8], [0, 8]];
export const WIDTH = 70;                                    // mm, across the stand (the extrusion)
export const AREA = Math.abs(SIDE.reduce((a, [x, y], i) => { const [x2, y2] = SIDE[(i + 1) % SIDE.length]; return a + x * y2 - x2 * y; }, 0)) / 2;
export const PERIM = SIDE.reduce((a, [x, y], i) => { const [x2, y2] = SIDE[(i + 1) % SIDE.length]; return a + Math.hypot(x2 - x, y2 - y); }, 0);
export const HEIGHT = Math.max(...SIDE.map(p => p[1]));
// the arm's front face, from (74, 8) up to (36, 88): its angle to the base, and its length
export const ARM = { from: [74, 8], to: [36, 88] };
ARM.len = Math.hypot(ARM.to[0] - ARM.from[0], ARM.to[1] - ARM.from[1]);
ARM.angle = Math.atan2(ARM.to[1] - ARM.from[1], ARM.from[0] - ARM.to[0]) * 180 / Math.PI;
// the gap between the arm and the lip along the base, and the thickest phone that fits it: t = gap × sin θ
export const GAP = 86 - 74;
export const MAXT = GAP * Math.sin(ARM.angle * Math.PI / 180);
export const PHONE = { len: 150, wide: 72, t: 9 };
export const phoneT = u => 6 + 7 * (1 - Math.cos(2 * Math.PI * u)) / 2;   // the spec scene's phone thickness, 6 to 13 mm

// ---------- B2.1 the specification ----------
export const SPEC = [
  ["sudut pandangan", "60° hingga 70° daripada meja", `${f(ARM.angle, 1)}°`, ARM.angle >= 60 && ARM.angle <= 70],
  ["ketebalan telefon", "sehingga 12 mm (dalam sarung)", `sehingga ${f(MAXT, 1)} mm`, MAXT >= 12],
  ['footprint', `tidak lebih daripada 100 × ${WIDTH} mm`, `${SIDE[1][0]} × ${WIDTH} mm`, SIDE[1][0] <= 100],
  ['mass', "kurang daripada 200 g", '', true],
];
export const PLA = 1.24e-3;                                 // g/mm³
export const VOLUME = AREA * WIDTH;                         // mm³, printed solid
export const MASS = VOLUME * PLA;                           // g
SPEC[3][2] = `${f(MASS, 0)} g (solid PLA)`; SPEC[3][3] = MASS < 200;
// the fix after testing: move the lip 2 mm forward
export const GAP2 = GAP + 2, MAXT2 = GAP2 * Math.sin(ARM.angle * Math.PI / 180);

// ---------- A2.2 a virtual prototype: the laser-cut arm (two 3 mm acrylic sides) as a cantilever under a hard tap ----------
export const FEA = { F: 20, b: 2 * 3, h: 12, E: 3200, uts: 70, n: 12 };       // N, mm, mm, MPa, MPa, elements
FEA.L = ARM.len; FEA.M = FEA.F * FEA.L; FEA.I = FEA.b * FEA.h ** 3 / 12;
FEA.sigma = FEA.M * (FEA.h / 2) / FEA.I;                     // MPa at the root: σ = My/I
FEA.fos = FEA.uts / FEA.sigma;
FEA.defl = FEA.F * FEA.L ** 3 / (3 * FEA.E * FEA.I);        // mm at the tip
export const sigmaAt = x => FEA.F * (FEA.L - x) * (FEA.h / 2) / FEA.I;     // bending stress x mm from the root
export const deflAt = x => FEA.F * x * x * (3 * FEA.L - x) / (6 * FEA.E * FEA.I);

// ---------- B2.1 the decision matrix: three concepts, four weighted criteria, scores out of 5 ----------
export const CRIT = [['cost', 3], ['stability', 2], ['adjustability', 1], ['appearance', 2]];
export const CONCEPTS = [
  ['A', "akrilik dipotong laser, pek rata", [4, 4, 2, 3]],
  ['B', "dicetak 3D dalam satu bahagian", [3, 4, 1, 4]],
  ['C', "keluli kepingan yang dilipat", [2, 5, 3, 3]],
];
export const total = sc => sc.reduce((a, s, i) => a + s * CRIT[i][1], 0);
export const TOTALS = CONCEPTS.map(c => total(c[2]));
export const MAXTOTAL = 5 * CRIT.reduce((a, c) => a + c[1], 0);
export const BEST = TOTALS.indexOf(Math.max(...TOTALS));

// ---------- B2.2 3D printing (FDM), printed lying on its side so the stand's width is the build height ----------
export const PRINT = { layer: 0.2, flow: 8 };              // mm, mm³/s through the nozzle
PRINT.layers = WIDTH / PRINT.layer;
PRINT.time = VOLUME / PRINT.flow;                            // s, solid
export const SHOWN = 14;                                     // layers drawn (each stands for many)

// ---------- B2.2 laser cutting one side from 3 mm acrylic ----------
export const LASER = { speed: 15, kerf: 0.2, sheet: 3 };    // mm/s, mm, mm
LASER.time = PERIM / LASER.speed;
// the cut path: SIDE's corners, and the distance along it to each
export const CUM = SIDE.map((_, i) => SIDE.slice(0, i).reduce((a, [x, y], j) => { const [x2, y2] = SIDE[j + 1]; return a + Math.hypot(x2 - x, y2 - y); }, 0));
export const pathAt = d => { d = Math.min(Math.max(d, 0), PERIM); for (let i = 0; i < SIDE.length; i++) { const a = SIDE[i], b = SIDE[(i + 1) % SIDE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= CUM[i] + L + 1e-9) { const t = (d - CUM[i]) / L; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } } return SIDE[0]; };

// ---------- B2.2 a user test: six users each try to set up the stand with a phone in a thick case (hypothetical) ----------
export const TRIAL = [['P1', 34], ['P2', 41], ['P3', 28], ['P4', 55], ['P5', 38], ['P6', null]];   // seconds; null: gave up
export const DONE = TRIAL.filter(t => t[1] !== null);
export const SUCCESS = DONE.length / TRIAL.length * 100;
export const MEANT = DONE.reduce((a, t) => a + t[1], 0) / DONE.length;
export const TIMEOUT = 90;                                   // s, when a try counts as failed
