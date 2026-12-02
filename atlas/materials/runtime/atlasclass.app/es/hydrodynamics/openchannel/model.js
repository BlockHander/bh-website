// Open channels: every number the pages quote and the figure draws. A wide rectangular channel carries q cubic
// metres a second per metre of width; depth y, mean speed V = q/y. Water at 20 °C; g = 9.81 m/s². The channels,
// gates and weirs are hypothetical, sized to show each idea; every derived number is computed here from them.
// Each scene reads one clock (seconds) through T(s, key), its time within its own loop; reduced motion holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));

export const G = 9.81;
export const RUN = { jump: 24, froude: 6, energy: 16, manning: 16, weir: 12 };
export const STILL = { jump: 9, froude: 1.6, energy: 6, manning: 4, weir: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const SLOW = 0.25;            // the side views run at a quarter of real speed, so a parcel can be followed
// a parcel carried along a channel of depth y(x), 0 … L: dt = dx / V = y dx / q. Returns the whole trip's time T
// (real seconds) and x(t), where a parcel is t seconds after it entered (wrapping round, so every loop closes)
export function trip(y, L, q, n = 600) {
  const X = [0];
  for (let i = 1; i <= n; i++) { const a = L * (i - 1) / n, b = L * i / n; X.push(X[i - 1] + (y(a) + y(b)) / 2 * (b - a) / q); }
  const T = X[n];
  return { T, x(t) { t = ((t % T) + T) % T; let a = 0, b = n; while (b - a > 1) { const m = (a + b) >> 1; if (X[m] <= t) a = m; else b = m; } return L * (a + (t - X[a]) / (X[a + 1] - X[a] || 1)) / n; } };
}

// ---------- 1.1 · the Froude number: a pebble's ripples on a slow stream and a fast one ----------
export const wave = y => Math.sqrt(G * y);                 // a small surface wave's speed on still water y deep
export const froude = (V, y) => V / wave(y);
export const STREAMS = [
  { key: 'slow', name: "corriente lenta y profunda", V: 0.5, y: 0.5 },
  { key: 'fast', name: "corriente rápida y somera", V: 4.0, y: 0.2 },
];
STREAMS.forEach(s => { s.c = wave(s.y); s.Fr = froude(s.V, s.y); s.up = s.V - s.c; s.wedge = s.Fr > 1 ? Math.asin(1 / s.Fr) : null; });
export const PEBBLE = { x: 2, every: 2 };                  // dropped at x = 2 m, a new ripple every 2 s (shown at real speed)

// ---------- 1.2 · specific energy: q = 1 m²/s ----------
export const Q1 = 1.0;
export const energy = (y, q = Q1) => y + q * q / (2 * G * y * y);    // E = y + V²/2g, in metres of water
export const critical = (q = Q1) => Math.cbrt(q * q / G);           // y_c, where E is least
export const YC = critical(), EMIN = energy(YC);                     // 0.467 m, 0.701 m (= 1.5 y_c)
// the two depths with the same E (alternate depths), by bisection on each branch
export function alternate(E, q = Q1) {
  const yc = critical(q), bis = (lo, hi, deep) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; (energy(m, q) > E) === deep ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
  return [bis(1e-3, yc, false), bis(yc, 50, true)];
}
export const GATE = { E: 1.0 };                                     // a sluice gate: the same E on both sides (no loss)
[GATE.y2, GATE.y1] = alternate(GATE.E);                              // upstream 0.943 m (slow), downstream 0.263 m (fast)
GATE.V1 = Q1 / GATE.y1; GATE.V2 = Q1 / GATE.y2;
GATE.Fr1 = froude(GATE.V1, GATE.y1); GATE.Fr2 = froude(GATE.V2, GATE.y2);
export const GATE_X = 4.5, GATE_L = 10;                               // where the gate stands on its 10 m board
GATE.Cc = 0.61; GATE.a = GATE.y2 / GATE.Cc;                          // the jet contracts to 0.61 of the opening (vena contracta)
export const gateDepth = x => GATE.y1 + (GATE.y2 - GATE.y1) * ss(GATE_X - 0.5, GATE_X + 1.1, x);
export const GATE_TRIP = trip(gateDepth, GATE_L, Q1);
RUN.energy = GATE_TRIP.T / SLOW;

// ---------- 1.3 · the hydraulic jump ----------
export const JUMP = { y1: 0.2, V1: 5.0 };
JUMP.q = JUMP.y1 * JUMP.V1;                                          // 1 m²/s, the same q
JUMP.Fr1 = froude(JUMP.V1, JUMP.y1);                                  // 3.57
export const conjugate = (y1, Fr1) => y1 / 2 * (Math.sqrt(1 + 8 * Fr1 * Fr1) - 1);   // momentum across the jump
JUMP.y2 = conjugate(JUMP.y1, JUMP.Fr1);                              // 0.915 m
JUMP.V2 = JUMP.q / JUMP.y2; JUMP.Fr2 = froude(JUMP.V2, JUMP.y2);
JUMP.E1 = energy(JUMP.y1, JUMP.q); JUMP.E2 = energy(JUMP.y2, JUMP.q);
JUMP.loss = (JUMP.y2 - JUMP.y1) ** 3 / (4 * JUMP.y1 * JUMP.y2);     // = E1 − E2, 0.499 m
JUMP.frac = JUMP.loss / JUMP.E1;                                     // a third of the energy, turned to heat
JUMP.power = 1000 * G * JUMP.q * JUMP.loss;                           // W per metre of width (ρ ≈ 1000 kg/m³)
export const JX = { a: 4.6, b: 6.4, L: 12 };                         // the roller on the 12 m board
// the water surface: shallow, then the roller, then deep
export const jumpDepth = x => JUMP.y1 + (JUMP.y2 - JUMP.y1) * ss(JX.a, JX.b, x);
export const JUMP_TRIP = trip(jumpDepth, JX.L, JUMP.q);
RUN.jump = JUMP_TRIP.T / SLOW;                                       // one parcel's whole trip, at quarter speed

// ---------- 1.4 · uniform flow: Manning's equation (SI) ----------
export const CH = { b: 2.0, y: 0.5, n: 0.013, S: 0.001 };           // a finished-concrete channel, 1 m drop per km
export const hydraulic = (b, y) => ({ A: b * y, P: b + 2 * y, R: b * y / (b + 2 * y) });
export const manning = (b, y, n = CH.n, S = CH.S) => { const h = hydraulic(b, y), V = Math.pow(h.R, 2 / 3) * Math.sqrt(S) / n; return { ...h, V, Q: V * h.A, Fr: froude(V, y) }; };
Object.assign(CH, manning(CH.b, CH.y));                              // A 1 m², P 3 m, R 0.333 m, V 1.17 m/s, Q 1.17 m³/s
export const manY = t => 0.5 + 0.3 * Math.sin(2 * Math.PI * t / RUN.manning);   // the depth rises and falls: 0.2 … 0.8 m
// the depth that carries Q (bisection: Q rises with y)
export function normalDepth(Q, b = CH.b) { let lo = 1e-4, hi = 20; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; manning(b, m).Q > Q ? (hi = m) : (lo = m); } return (lo + hi) / 2; }

// ---------- 1.5 · measuring flow: a sharp-crested rectangular weir ----------
export const WEIR = { b: 1.0, H: 0.3, P: 0.6, Cd: 0.62 };           // crest 1 m wide, 0.3 m head, plate 0.6 m tall
export const weirQ = (H, b = WEIR.b, Cd = WEIR.Cd) => Cd * (2 / 3) * Math.sqrt(2 * G) * b * Math.pow(H, 1.5);
WEIR.Q = weirQ(WEIR.H);                                              // 0.301 m³/s
WEIR.gauge = 4 * WEIR.H;                                             // read the head at least 4H upstream
export const weirH = t => WEIR.H + 0.09 * Math.sin(2 * Math.PI * t / RUN.weir);   // the head rises and falls: 0.21 … 0.39 m
