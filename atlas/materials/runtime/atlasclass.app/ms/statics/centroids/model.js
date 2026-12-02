// Centroids and moments of inertia: every number the pages quote and the figure draws. Sections in mm (areas mm²,
// second moments mm⁴); the hung plate and the triangle in m. Each scene reads one clock (seconds) through T(s, key);
// with reduced motion each holds its still.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { cg: 16, integrate: 12, composite: 12, inertia: 12, parallel: 12, ibeam: 12 };
export const STILL = { cg: 15, integrate: 9, composite: 6, inertia: 3, parallel: 6, ibeam: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: an L-shaped plate, 0.8 m each way, legs 0.2 m wide, hung from two holes ----------
export const LP = { a: 0.8, t: 0.2 };
LP.parts = [{ x: LP.t / 2, y: LP.a / 2, A: LP.t * LP.a }, { x: (LP.t + LP.a) / 2, y: LP.t / 2, A: (LP.a - LP.t) * LP.t }];   // the upright leg, then the foot
LP.A = LP.parts.reduce((s, p) => s + p.A, 0);                           // 0.28 m²
LP.x = LP.parts.reduce((s, p) => s + p.x * p.A, 0) / LP.A;             // 0.2714 m
LP.y = LP.parts.reduce((s, p) => s + p.y * p.A, 0) / LP.A;             // 0.2714 m: outside the metal, in the corner's gap
LP.holes = { A: [0.1, 0.72], B: [0.72, 0.1] };
// hung from a hole, the plate turns until its centroid is straight below: the turn that does that
export const hangAngle = h => { const [px, py] = LP.holes[h]; let a = -Math.PI / 2 - Math.atan2(LP.y - py, LP.x - px); while (a < -Math.PI) a += 2 * Math.PI; return a; };
// from A for the first half (it swings to rest and a plumb line is scribed), then from B; each half starts level, the
// plate sliding along so that its next hole is on the pin. hole: where the pin is on the plate, in plate metres.
export const hangAt = t => {
  const u = t / RUN.cg, first = u < 0.5, v = first ? u / 0.5 : (u - 0.5) / 0.5, key = first ? 'A' : 'B', from = first ? 'B' : 'A';
  const w = Math.max(v - 0.45, 0), wob = Math.exp(-6 * w) * Math.sin(w * 18) * 0.12, rest = 1 - ss(0.9, 1, v);
  const k = ss(0, 0.06, v), H0 = LP.holes[from], H1 = LP.holes[key];
  return { key, angle: (hangAngle(key) * ss(0.08, 0.45, v) + wob) * rest, hole: [H0[0] + (H1[0] - H0[0]) * k, H0[1] + (H1[1] - H0[1]) * k],
    lineA: !first || v > 0.6, lineB: !first && v > 0.6 };
};

// ---------- 8.1 a triangle by integration: base b, height h; ȳ = h/3 ----------
export const TRI = { b: 3, h: 3 };
TRI.y = TRI.h / 3;                                                      // 1 m above the base
export const triWidth = y => TRI.b * (TRI.h - y) / TRI.h;              // a strip at height y
export const triAt = t => { const u = t / RUN.integrate; return { y: TRI.h * ss(0.05, 0.6, u), done: ss(0.6, 0.7, u) }; };
// the same integral numerically (a check): Σ y dA / Σ dA
export const triNum = (n = 2000) => { let m = 0, a = 0; for (let i = 0; i < n; i++) { const y = (i + 0.5) * TRI.h / n, dA = triWidth(y) * TRI.h / n; m += y * dA; a += dA; } return m / a; };
export const SEMI = 4 / (3 * Math.PI);                                  // 0.4244 r: a half-disc's centroid above its diameter

// ---------- 8.2 a T-section: a 100 × 20 mm flange on a 20 × 100 mm web ----------
export const TS = { fw: 100, ft: 20, ww: 20, wh: 100 };
TS.parts = [{ name: 'web', w: TS.ww, h: TS.wh, y: TS.wh / 2 }, { name: "bebibir", w: TS.fw, h: TS.ft, y: TS.wh + TS.ft / 2 }];
for (const p of TS.parts) { p.A = p.w * p.h; p.I = p.w * p.h ** 3 / 12; }
TS.A = TS.parts.reduce((s, p) => s + p.A, 0);                           // 4000 mm²
TS.y = TS.parts.reduce((s, p) => s + p.y * p.A, 0) / TS.A;             // 80 mm above the bottom
// ---------- 8.4 its second moment about its own centroid axis, part by part ----------
for (const p of TS.parts) { p.d = p.y - TS.y; p.Ad2 = p.A * p.d ** 2; p.Ix = p.I + p.Ad2; }
TS.I = TS.parts.reduce((s, p) => s + p.Ix, 0);                          // 5.333 × 10⁶ mm⁴
export const compAt = t => ss(0.1, 0.35, t / RUN.composite) - ss(0.7, 0.92, t / RUN.composite);   // parts drawn apart, 0 to 1
export const parAt = t => { const u = t / RUN.parallel; return { web: gb(u, 0.05, 0.15, 0.4, 0.5), flange: gb(u, 0.5, 0.6, 0.85, 0.95) }; };

// ---------- 8.3 a 200 × 50 mm plank, laid flat and then on edge ----------
export const PLK = { b: 200, h: 50 };
PLK.flat = PLK.b * PLK.h ** 3 / 12;                                     // 2.083 × 10⁶ mm⁴
PLK.edge = PLK.h * PLK.b ** 3 / 12;                                     // 33.33 × 10⁶ mm⁴: 16 times as much
// turned by φ, about the horizontal axis through its centroid (a rectangle's product of inertia is zero)
export const plankI = phi => PLK.flat * Math.cos(phi) ** 2 + PLK.edge * Math.sin(phi) ** 2;
export const plankAt = t => Math.PI / 2 * gb(t / RUN.inertia, 0.1, 0.4, 0.65, 0.95);

// ---------- 8.5 an I-beam against a square bar of the same area ----------
export const IB = { bf: 100, tf: 20, hw: 160, tw: 20 };
IB.A = 2 * IB.bf * IB.tf + IB.hw * IB.tw;                               // 7200 mm²
export const ibI = (bf, tf, hw, tw) => tw * hw ** 3 / 12 + 2 * (bf * tf ** 3 / 12 + bf * tf * ((hw + tf) / 2) ** 2);
IB.I = ibI(IB.bf, IB.tf, IB.hw, IB.tw);                                  // 39.36 × 10⁶ mm⁴
IB.k = Math.sqrt(IB.I / IB.A);                                          // 73.9 mm
export const SQ = { s: Math.sqrt(IB.A) };                               // 84.85 mm a side
SQ.I = SQ.s ** 4 / 12;                                                  // 4.32 × 10⁶ mm⁴
SQ.k = Math.sqrt(SQ.I / IB.A);                                          // 24.5 mm
IB.ratio = IB.I / SQ.I;                                                 // 9.1
// the square becomes the I-beam: three slabs keep their areas while the web stretches tall and thin and the flanges
// move out. m = 0 is the square, 1 the I-beam.
export const morph = m => {
  const Aw = IB.hw * IB.tw, Af = IB.bf * IB.tf;
  const hw = Aw / SQ.s + (IB.hw - Aw / SQ.s) * m, tf = Af / SQ.s + (IB.tf - Af / SQ.s) * m;
  const tw = Aw / hw, bf = Af / tf;
  return { hw, tw, tf, bf, I: ibI(bf, tf, hw, tw) };
};
export const ibAt = t => ss(0.1, 0.55, t / RUN.ibeam) - ss(0.8, 0.97, t / RUN.ibeam);
