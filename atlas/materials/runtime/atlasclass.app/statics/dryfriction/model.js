// Friction: every number the pages quote and the figure draws. SI units (N, kN, m), g = 9.81 m/s². Dry (Coulomb)
// friction: up to μs N before slipping, μk N while sliding. Each scene reads one clock (seconds) through T(s, key);
// with reduced motion each holds its still.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const G = 9.81;
export const RUN = { tilt: 14, tip: 14, ladder: 14, wedge: 12, belt: 14 };
export const STILL = { tilt: 6.3, tip: 6, ladder: 6.5, wedge: 6, belt: 8 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

// ---------- opener: a 10 kg block on a plane tilted up to the angle of static friction ----------
export const TILT = { m: 10, mus: 0.4 };
TILT.W = TILT.m * G;                                   // 98.1 N
TILT.phi = deg(Math.atan(TILT.mus));                   // 21.80°: tan φs = μs
// the plane tilts up to φs and holds there (the block about to slip), then down again
export const tiltAt = t => { const u = t / RUN.tilt; const th = TILT.phi * gb(u, 0.05, 0.42, 0.72, 0.95); return { th, N: TILT.W * Math.cos(rad(th)), F: TILT.W * Math.sin(rad(th)), Fmax: TILT.mus * TILT.W * Math.cos(rad(th)) }; };

// ---------- 7.1 slip or tip: a 500 N crate, 1.0 m wide, pushed 0.8 m up its side ----------
export const TIP = { W: 500, b: 1.0, H: 1.6, h: 0.8, mus: 0.4 };
TIP.Pslip = TIP.mus * TIP.W;                           // 200 N
TIP.Ptip = TIP.W * (TIP.b / 2) / TIP.h;                // 312.5 N: moments about the front corner
TIP.first = TIP.Pslip < TIP.Ptip ? 'slips' : 'tips';
TIP.hEq = TIP.W * (TIP.b / 2) / TIP.Pslip;             // 1.25 m: pushed higher than this, it tips first
// the push grows to the slipping value and back; the normal force shifts toward the front: x = P h / W from the middle
export const tipAt = t => { const P = TIP.Pslip * gb(t / RUN.tip, 0.05, 0.45, 0.65, 0.95); return { P, F: P, x: P * TIP.h / TIP.W }; };

// ---------- 7.2 a ladder on a rough floor against a smooth wall ----------
export const LAD = { L: 5, W: 150, mu: 0.3 };          // m, N (its weight at its middle), floor's μs
// smooth wall: only a horizontal push; floor: N = W, F = W/(2 tan θ) needed; slipping when that passes μ W
LAD.thMin = deg(Math.atan(1 / (2 * LAD.mu)));          // 59.04° above the floor: any flatter and it slips
export const ladderNeeds = th => ({ N: LAD.W, F: LAD.W / (2 * Math.tan(rad(th))), Fmax: LAD.mu * LAD.W });
export const ladderAt = t => 75 - (75 - LAD.thMin) * gb(t / RUN.ladder, 0.05, 0.45, 0.65, 0.95);

// ---------- 7.3 a wedge driven under an 8 kN block held in a smooth vertical guide ----------
export const WED = { W: 8, a: 10, mu: 0.25 };          // kN, wedge angle °, μs on the wedge's two faces
{ const s = Math.sin(rad(WED.a)), c = Math.cos(rad(WED.a));
  WED.N2 = WED.W / (c - WED.mu * s);                   // block on the wedge's sloping face: 8.50 kN
  WED.N3 = WED.W;                                      // floor under the wedge
  WED.P = WED.N2 * (s + WED.mu * c) + WED.mu * WED.N3; // 5.57 kN to drive it in
  WED.P0 = WED.W * Math.tan(rad(WED.a));              // 1.41 kN if both faces were smooth
  // pulling it back out, both frictions reverse: a negative push means it stays put (self-locking) and must be pulled
  WED.Pout = WED.W / (c + WED.mu * s) * (s - WED.mu * c) - WED.mu * WED.W; }   // −2.57 kN
export const wedgeAt = t => gb(t / RUN.wedge, 0.08, 0.5, 0.62, 0.95);   // how far in the wedge is, 0 to 1

// ---------- 7.4 a rope wrapped round a post: T2 = T1 e^(μβ) ----------
export const BELT = { T2: 2000, mu: 0.3 };             // N: the load on the rope's far end
export const holdOf = beta => BELT.T2 * Math.exp(-BELT.mu * beta);
export const BELT_1 = holdOf(2 * Math.PI);             // 303.7 N with one full turn
export const BELT_15 = holdOf(3 * Math.PI);            // 118.3 N with one and a half
export const beltAt = t => 3 * Math.PI * gb(t / RUN.belt, 0.05, 0.55, 0.75, 0.97);   // the wrap angle grows to 1.5 turns
export { rad, deg };
