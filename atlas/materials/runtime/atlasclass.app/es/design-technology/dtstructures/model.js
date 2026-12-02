// Structures: every number the pages quote and the figure draws. The shelf, rod, truss, beams and stool are
// hypothetical worked examples; property values (E, yield strength) are typical handbook figures for 6061-T6 aluminum.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();

export const RUN = { loads: 16, forces: 12, stress: 12, fos: 16, kinds: 15, triang: 12, truss: 12, beams: 12, choose: 12 };
export const STILL = { loads: 9, forces: 3, stress: 4, fos: 4, kinds: 2.5, triang: 3, truss: 3, beams: 3, choose: 5 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];
export const cycle = (s, k, n) => { const x = U(s, k) * n; return { k: Math.min(Math.floor(x), n - 1), u: frac(x) }; };

export const G = 9.81;                                           // N/kg

// ---------- A3.2 loads: a shelf on two brackets ----------
export const SHELF = { L: 1.2, m: 3, books: 15, box: 4 };        // m, kg (the board), kg (books), kg (a box dropped on)
SHELF.Wd = SHELF.m * G; SHELF.Wl = SHELF.books * G; SHELF.Wb = SHELF.box * G;
SHELF.R = (SHELF.Wd + SHELF.Wl) / 2;                             // each bracket, books centred
SHELF.peak = 2 * SHELF.Wb;                                       // a load applied suddenly hits twice as hard at first
// the figure's loads over the loop: books slide on, a box drops, the shelf rings down, everything lifts off
export const shelfAt = u => {
  const books = smooth(0.08, 0.22, u) * (1 - smooth(0.86, 0.96, u)), ud = 0.42, t = Math.max(u - ud, 0);
  const box = u > ud ? 1 - smooth(0.82, 0.86, u) : 0, drop = u < ud ? smooth(0.3, ud, u) : 1;
  const ring = u > ud ? (1 - Math.cos(2 * Math.PI * t / 0.05) * Math.exp(-t / 0.06)) * box : 0;   // x = x_s (1 − cos ωt), damped
  return { books, box, drop, ring };
};

// ---------- A3.2 the five forces ----------
export const FORCES = [
  ['tension', "jala un elemento hasta separarlo, estirándolo", "un cable, un tensor, un rayo de bicicleta"],
  ['compression', "empuja un elemento hacia sí mismo, aplastándolo", "una columna, una pata de mesa, un puntal"],
  ['shear', "desliza una capa respecto de la siguiente", "un perno a través de una unión, unas tijeras, un agujero troquelado"],
  ['torsion', "tuerce un elemento alrededor de su eje", "un eje de transmisión, un destornillador, la manija de una puerta"],
  ['bending', "curva un miembro: una cara en compresión, la otra en tensión", "un estante, un trampolín, una viga"],
];

// ---------- A3.2 stress, strain and Young's modulus: an aluminum hanger rod ----------
export const ROD = { d: 6, L: 2000, F: 2000, E: 70, sy: 270 };   // mm, mm, N, GPa, MPa (6061-T6)
ROD.A = Math.PI * ROD.d ** 2 / 4; ROD.sigma = ROD.F / ROD.A;
ROD.eps = ROD.sigma / (ROD.E * 1000); ROD.dL = ROD.eps * ROD.L;

// ---------- A3.2 factor of safety ----------
export const FOS = { need: 4, d2: 8 };                           // the FoS asked for; the next stock size up (mm)
FOS.now = ROD.sy / ROD.sigma;
FOS.Areq = ROD.F * FOS.need / ROD.sy; FOS.dreq = Math.sqrt(4 * FOS.Areq / Math.PI);
FOS.A2 = Math.PI * FOS.d2 ** 2 / 4; FOS.s2 = ROD.F / FOS.A2; FOS.fos2 = ROD.sy / FOS.s2;
export const FOS_TYPICAL = [["estructura de aeronaves", '1.5'], ["edificios y puentes", "2 a 3"], ["recipientes a presión", "3 a 4"], ["eslingas y ganchos de izaje", "5 o más"]];

// ---------- B3.2 frame, shell and mass ----------
export const KINDS = [
  ['frame', "un esqueleto de miembros unidos en nodos; las cargas viajan por los miembros", "una bicicleta, una torre de electricidad, una silla"],
  ['shell', "una piel delgada y curva que soporta la carga en su superficie", "un huevo, la carrocería de un auto, una botella de plástico, un casco"],
  ['mass', "material sólido cuyo propio peso lo mantiene estable", "una presa, un muro de piedra, un bolardo de concreto"],
];

// ---------- A3.2 triangulation ----------
export const RACK = 24;                                          // degrees the unbraced square leans over

// ---------- A3.2 a simple truss: two rafters and a tie, a load at the apex ----------
export const TRUSS = { L: 4, h: 1.5, P: 6 };                     // m, m, kN
TRUSS.th = Math.atan2(TRUSS.h, TRUSS.L / 2);
TRUSS.R = TRUSS.P / 2; TRUSS.Fr = TRUSS.R / Math.sin(TRUSS.th); TRUSS.Ft = TRUSS.Fr * Math.cos(TRUSS.th);
TRUSS.raft = Math.hypot(TRUSS.h, TRUSS.L / 2);

// ---------- B3.2 beams: one area, three shapes ----------
export const BEAM = { L: 1000, F: 200, E: 70000 };               // mm, N, MPa
const rectI = (b, h) => b * h ** 3 / 12;
export const SECTIONS = [
  { k: 'flat', n: "tabla puesta de plano", b: 60, h: 10, I: rectI(60, 10) },
  { k: 'edge', n: "tabla puesta de canto", b: 10, h: 60, I: rectI(10, 60) },
  { k: 'ibeam', n: 'I-section', B: 40, D: 50, tf: 5, tw: 5 },
];
{ const s = SECTIONS[2]; s.I = (s.B * s.D ** 3 - (s.B - s.tw) * (s.D - 2 * s.tf) ** 3) / 12; s.area = 2 * s.B * s.tf + s.tw * (s.D - 2 * s.tf); }
for (const s of SECTIONS) { s.area ??= s.b * s.h; s.d = BEAM.F * BEAM.L ** 3 / (48 * BEAM.E * s.I); s.ratio = s.I / rectI(60, 10); }

// ---------- B3.2 choosing: a camping stool, a tripod of aluminum tubes ----------
export const STOOL = { m: 100, dyn: 2, legs: 3, ang: 15, D: 16, t: 1.5 };   // kg, factor for sitting down hard, legs, ° from vertical, mm, mm
STOOL.W = STOOL.m * G; STOOL.Wd = STOOL.W * STOOL.dyn;
STOOL.leg = STOOL.Wd / STOOL.legs / Math.cos(STOOL.ang * Math.PI / 180);
STOOL.A = Math.PI * ((STOOL.D / 2) ** 2 - (STOOL.D / 2 - STOOL.t) ** 2);
STOOL.sigma = STOOL.leg / STOOL.A; STOOL.fos = ROD.sy / STOOL.sigma;
// the figure: someone sits down hard (a peak), settles, stands
export const sitAt = u => { const t = Math.max(u - 0.25, 0), k = u < 0.25 ? STOOL.dyn * smooth(0.2, 0.25, u) : 1 + (STOOL.dyn - 1) * Math.exp(-t / 0.05) * Math.cos(2 * Math.PI * t / 0.08); return k * (1 - smooth(0.78, 0.88, u)); };
export const seatAt = u => smooth(0.08, 0.25, u) * (1 - smooth(0.8, 0.92, u));   // how far down the sitter has come
