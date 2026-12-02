// Aerodynamics kit, the math half: the standard atmosphere, NACA 4-digit airfoils, and exact potential flow past a
// cylinder (with or without circulation) and past a Joukowski airfoil. Pure functions, SI units, no three.js, so the
// models, the figures and the practice checks (node) all compute from the same lines.
// Sources: U.S. Standard Atmosphere 1976 (NOAA/NASA/USAF) for the atmosphere; Abbott & von Doenhoff, Theory of Wing
// Sections (1959) for the NACA 4-digit shape; Anderson, Fundamentals of Aerodynamics (6th ed.) §3.13–3.15, §4.7 for the
// flows and thin-airfoil theory.

// ---------- the U.S. Standard Atmosphere (1976), to 20 km ----------
export const G0 = 9.80665;            // m/s², standard gravity
export const R_AIR = 287.053;         // J/(kg·K), the gas constant for dry air
export const GAMMA = 1.4;             // ratio of specific heats for air
export const SL = { T: 288.15, p: 101325, rho: 1.225 };   // sea level
export const LAPSE = 0.0065;          // K/m, the troposphere's temperature fall
export const TROPO = 11000;           // m, the tropopause; isothermal at 216.65 K above it (to 20 km)
export const T11 = SL.T - LAPSE * TROPO;                       // 216.65 K
export const P11 = SL.p * (T11 / SL.T) ** (G0 / (LAPSE * R_AIR)); // 22 632 Pa
export function isa(h) {   // geopotential altitude h (m) → { T, p, rho, a, mu }
  let T, p;
  if (h <= TROPO) { T = SL.T - LAPSE * h; p = SL.p * (T / SL.T) ** (G0 / (LAPSE * R_AIR)); }
  else { T = T11; p = P11 * Math.exp(-G0 * (h - TROPO) / (R_AIR * T11)); }
  const rho = p / (R_AIR * T);
  return { h, T, p, rho, a: Math.sqrt(GAMMA * R_AIR * T), mu: sutherland(T) };
}
// viscosity of air by Sutherland's law (the 1976 standard's constants): 1.789 × 10⁻⁵ Pa·s at sea level
export const sutherland = T => 1.458e-6 * T ** 1.5 / (T + 110.4);

// ---------- NACA 4-digit airfoils: m = max camber, p = its place, t = thickness, all as fractions of the chord ----------
export const camberLine = (m, p, x) => !m ? 0 : x < p ? m / (p * p) * (2 * p * x - x * x) : m / ((1 - p) ** 2) * (1 - 2 * p + 2 * p * x - x * x);
export const camberSlope = (m, p, x) => !m ? 0 : x < p ? 2 * m / (p * p) * (p - x) : 2 * m / ((1 - p) ** 2) * (p - x);
export const thickness = (t, x) => 5 * t * (0.2969 * Math.sqrt(x) - 0.1260 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1015 * x ** 4);
// the outline, chord 1 from (0,0) to (1,0): upper surface trailing edge → leading edge, then lower back to the trailing edge
export function naca4(m, p, t, n = 80) {
  const up = [], lo = [];
  for (let i = 0; i <= n; i++) {
    const x = (1 - Math.cos(Math.PI * i / n)) / 2, yc = camberLine(m, p, x), th = Math.atan(camberSlope(m, p, x)), yt = thickness(t, x);
    up.push([x - yt * Math.sin(th), yc + yt * Math.cos(th)]); lo.push([x + yt * Math.sin(th), yc - yt * Math.cos(th)]);
  }
  return [...up.reverse(), ...lo.slice(1)];
}
// thin-airfoil theory: the zero-lift angle, α_L0 = −(1/π)∫₀^π (dy_c/dx)(cos θ − 1) dθ, with x = (1 − cos θ)/2
export function alphaL0(m, p, n = 4000) {
  let s = 0; for (let i = 0; i < n; i++) { const th = Math.PI * (i + 0.5) / n; s += camberSlope(m, p, (1 - Math.cos(th)) / 2) * (Math.cos(th) - 1); }
  return -s * (Math.PI / n) / Math.PI;
}
// and the quarter-chord moment, c_m,c/4 = (π/4)(A₂ − A₁), Aₙ = (2/π)∫₀^π (dy_c/dx) cos nθ dθ
export function cmQuarter(m, p, n = 4000) {
  const A = k => { let s = 0; for (let i = 0; i < n; i++) { const th = Math.PI * (i + 0.5) / n; s += camberSlope(m, p, (1 - Math.cos(th)) / 2) * Math.cos(k * th); } return 2 / Math.PI * s * Math.PI / n; };
  return Math.PI / 4 * (A(2) - A(1));
}

// ---------- complex numbers, as [re, im] ----------
export const C = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
  exp: th => [Math.cos(th), Math.sin(th)], abs: a => Math.hypot(a[0], a[1]), conj: a => [a[0], -a[1]],
  sqrt: a => { const r = Math.sqrt(C.abs(a)), th = Math.atan2(a[1], a[0]) / 2; return [r * Math.cos(th), r * Math.sin(th)]; },
};

// ---------- potential flow past a circle in the ζ-plane, optionally mapped to a Joukowski airfoil z = ζ + 1/ζ ----------
// eps: thickness parameter, kappa: camber parameter (the circle's centre is μ = (−eps, kappa) and it passes through ζ = 1,
// so the map makes a sharp trailing edge there). V: freestream speed, alpha: angle of attack (rad).
// gamma: the circulation (m²/s, clockwise positive, giving lift ρVΓ up); 'kutta' sets it so the flow leaves the trailing edge smoothly.
export function makeFlow({ eps = 0.1, kappa = 0, V = 1, alpha = 0, gamma = 'kutta', map = true, R: Rgiven } = {}) {
  const mu = map ? [-eps, kappa] : [0, 0], R = map ? Math.hypot(1 + eps, kappa) : (Rgiven ?? 1), beta = map ? Math.asin(kappa / R) : 0;
  const G = gamma === 'kutta' ? 4 * Math.PI * R * V * Math.sin(alpha + beta) : gamma;
  const eA = C.exp(-alpha), eB = C.exp(alpha), R2 = R * R, k = G / (2 * Math.PI);
  const F = { mu, R, beta, gamma: G, V, alpha, map };
  // dW/dζ, the conjugate velocity in the circle's plane
  F.dWdZeta = zeta => { const d = C.sub(zeta, mu), d2 = C.mul(d, d);
    return C.add(C.mul([V, 0], C.sub(eA, C.div(C.mul([R2, 0], eB), d2))), C.div([0, k], d)); };
  F.toZ = zeta => map ? C.add(zeta, C.div([1, 0], zeta)) : zeta;
  F.dzdzeta = zeta => map ? C.sub([1, 0], C.div([1, 0], C.mul(zeta, zeta))) : [1, 0];
  // z → ζ: the root outside the circle
  F.toZeta = z => { if (!map) return z; const s = C.sqrt(C.sub(C.mul(z, z), [4, 0])), a = C.mul(C.add(z, s), [0.5, 0]), b = C.mul(C.sub(z, s), [0.5, 0]);
    return C.abs(C.sub(a, mu)) >= C.abs(C.sub(b, mu)) ? a : b; };
  // the physical velocity (u, v) at a point given by ζ
  F.velAt = zeta => { const w = C.div(F.dWdZeta(zeta), F.dzdzeta(zeta)); return [w[0], -w[1]]; };
  F.vel = z => F.velAt(F.toZeta(z));
  F.cp = z => { const [u, v] = F.vel(z); return 1 - (u * u + v * v) / (V * V); };
  // the body outline in z, as n points round the circle (θ from the trailing edge, counter-clockwise: upper surface first)
  F.surface = (n = 160) => Array.from({ length: n }, (_, i) => { const th = -beta + 2 * Math.PI * i / n;
    const zeta = C.add(mu, [R * Math.cos(th), R * Math.sin(th)]); return { zeta, z: F.toZ(zeta), th }; });
  // surface speed and pressure coefficient, exactly on the circle (the trailing edge, a 0/0 under the map, by its neighbours)
  F.surfaceCp = (n = 160) => F.surface(n).map((s, i) => {
    const th = s.th + (i === 0 ? 1e-4 : 0), zeta = C.add(mu, [R * Math.cos(th), R * Math.sin(th)]);
    const [u, v] = F.velAt(zeta); return { ...s, cp: 1 - (u * u + v * v) / (V * V), speed: Math.hypot(u, v) };
  });
  const xs = F.surface(400).map(s => s.z[0]); F.chord = Math.max(...xs) - Math.min(...xs); F.le = Math.min(...xs); F.te = Math.max(...xs);
  F.cl = 2 * G / (V * F.chord);   // Kutta–Joukowski, per unit span, over ½ρV²c
  return F;
}

// a particle's path from z0 for time T (steps of dt), integrated in the ζ-plane (RK4), where the flow has no branch cuts.
// Returns [{ t, x, y }]; stops early if it reaches the body.
export function trace(F, z0, T, dt = 0.01) {
  let zeta = F.toZeta(z0); const out = [];
  const f = q => { const [u, v] = F.velAt(q), d = F.dzdzeta(q); return C.div([u, v], d); };   // dζ/dt = (dz/dt) / (dz/dζ)
  for (let t = 0; t <= T + 1e-9; t += dt) {
    const z = F.toZ(zeta); out.push({ t, x: z[0], y: z[1] });
    const k1 = f(zeta), k2 = f(C.add(zeta, C.mul(k1, [dt / 2, 0]))), k3 = f(C.add(zeta, C.mul(k2, [dt / 2, 0]))), k4 = f(C.add(zeta, C.mul(k3, [dt, 0])));
    zeta = C.add(zeta, C.mul(C.add(C.add(k1, C.mul(k2, [2, 0])), C.add(C.mul(k3, [2, 0]), k4)), [dt / 6, 0]));
    if (C.abs(C.sub(zeta, F.mu)) < F.R * 1.002) break;
  }
  return out;
}
// where a traced particle is at time t (linear between samples), or null past its end
export function along(path, t) {
  const dt = path[1].t - path[0].t, i = Math.floor(t / dt);
  if (i < 0 || i >= path.length - 1) return null;
  const a = path[i], b = path[i + 1], u = (t - a.t) / dt;
  return [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u];
}
