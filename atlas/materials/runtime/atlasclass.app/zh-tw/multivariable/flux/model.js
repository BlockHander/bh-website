// Flux, Stokes and divergence. The examples, each checked two ways in the questions' check file:
//   the spiral    S = ⟨x − y, x + y, 0⟩: divergence 2, curl ⟨0, 0, 2⟩                    (7.1)
//   a paraboloid  r(u, θ) = ⟨u cos θ, u sin θ, u²⟩, 0 ≤ u ≤ 1: area π(5√5 − 1)/6       (7.2)
//   the sphere    radius 2, with F = ⟨x, y, z⟩ flowing out: flux 32π                   (7.3, 7.5)
//   caps          z = k√(4 − x² − y²) over the circle of radius 2, curl of the whirl     (7.4)
// Pure functions. Every number on the pages and in the figure comes from here.
const { PI, cos, sin, sqrt } = Math;
export function simpson(f, a, b, n = 400) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
const simpson2 = (f, [a, b], [c, d], n = 120) => simpson(u => simpson(v => f(u, v), c, d, n), a, b, n);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norm = a => Math.hypot(...a);

// ---------- 7.1 the spiral ----------
export const SP = (x, y) => [x - y, x + y, 0];
export const DIV_S = 2, CURL_S = [0, 0, 2];
// a particle carried by S: r' = r, θ' = 1, so r = r0 eᵗ and θ = θ0 + t
export const R0 = 0.25, RMAX = 2.4, LIFE = Math.log(RMAX / R0);

// ---------- 7.2 the paraboloid ----------
export const PR = (u, t) => [u * cos(t), u * sin(t), u * u];
export const PRu = (u, t) => [cos(t), sin(t), 2 * u];
export const PRt = (u, t) => [-u * sin(t), u * cos(t), 0];
export const PN = (u, t) => cross(PRu(u, t), PRt(u, t));          // ⟨−2u² cos θ, −2u² sin θ, u⟩, upward
export const PAR_AREA = simpson2((u, t) => norm(PN(u, t)), [0, 1], [0, 2 * PI]);   // π(5√5 − 1)/6
export const PAR_UP = simpson2((u, t) => dot([0, 0, 1], PN(u, t)), [0, 1], [0, 2 * PI]);  // flux of ⟨0, 0, 1⟩: π

// ---------- 7.3 the sphere ----------
export const RS = 2;
export const SR = (p, t) => [RS * sin(p) * cos(t), RS * sin(p) * sin(t), RS * cos(p)];   // p from the north pole
export const SN = (p, t) => cross([RS * cos(p) * cos(t), RS * cos(p) * sin(t), -RS * sin(p)], [-RS * sin(p) * sin(t), RS * sin(p) * cos(t), 0]);   // outward, length 4 sin p
export const RADIAL = (x, y, z) => [x, y, z];
export const SPH_AREA = simpson2((p, t) => norm(SN(p, t)), [0, PI], [0, 2 * PI]);                       // 16π
export const SPH_FLUX = simpson2((p, t) => dot(RADIAL(...SR(p, t)), SN(p, t)), [0, PI], [0, 2 * PI]);   // 32π

// ---------- 7.4 Stokes: the whirl ⟨−y, x, 0⟩ (curl ⟨0, 0, 2⟩) and caps on the circle of radius 2 ----------
export const RC = 2;
export const CAP = (k, r, t) => [r * cos(t), r * sin(t), k * sqrt(Math.max(0, RC * RC - r * r))];
export const EDGE_WORK = simpson(t => { const x = RC * cos(t), y = RC * sin(t); return -y * (-RC * sin(t)) + x * (RC * cos(t)); }, 0, 2 * PI);   // 8π
// ∬ curl F · n dS over the cap of height factor k, with n up: the integrand is 2 × the up-component of r_r × r_θ
export const CAPr = (k, r, t) => [cos(t), sin(t), -k * r / sqrt(Math.max(1e-12, RC * RC - r * r))];
export const CAPt = (k, r, t) => [-r * sin(t), r * cos(t), 0];
export const capFlux = k => simpson2((r, t) => dot([0, 0, 2], cross(CAPr(k, r, t), CAPt(k, r, t))), [0, RC], [0, 2 * PI], 80);

// ---------- 7.5 divergence ----------
export const BALL = 3 * (4 / 3) * PI * RS ** 3;                   // ∭ div F dV = 3 × volume = 32π
export const CUBE = 3;                                            // F = ⟨x², y², z²⟩ out of the unit cube

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const sweep = (c, run) => 0.5 - 0.5 * cos(2 * PI * c / run);
export const RUNS = { spiral: 4 * LIFE, surf: 12, flux: 12, stokes: 10, div: 3 * LIFE };
export const CAP_FLUX = capFlux(0.5);                           // 8π, the same for every k
