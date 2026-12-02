// Nonlinear systems model: every system, equilibrium, Jacobian and trajectory in the chapter comes from here.
// Pure functions of the clock, no three.js.
import { orbit, eig2, rk4, at } from '../ode.js';
export { eig2, orbit };

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { pend: 4, damped: 8, lv: 8, compete: 8, cycle: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const grow = (c, end) => end * smooth(frac(c) / 0.8);
const table = (F, p, T, n = 1200) => rk4((t, [x, y]) => F(x, y), 0, p, T, n);
export const pos = (tab, t) => at(tab, t).slice(1);
// a time t that loops round a closed orbit of period P, once per run
export const loopT = (c, P) => frac(c) * P;

// ---------- opener · the pendulum: θ″ = −sin θ (g/L = 1) ----------
export const PEND = (th, w) => [w, -Math.sin(th)];
export const energy = (th, w) => w * w / 2 - Math.cos(th);           // constant on every trajectory
export const sepW = th => 2 * Math.cos(th / 2);                     // the separatrix, energy 1
export const PEND_E = [-0.5, 0, 0.5, 1.5, 2.5];                     // energies of the drawn orbits (1: the separatrix)
export const PEND_P0 = [2, 0];                                      // released from 2 rad, at rest
export const PEND_TAB = table(PEND, PEND_P0, 40, 4000);
// the time of the first crossing, after the start, where g goes from ≥ 0 to < 0 along a table (interpolated)
const firstDrop = (tab, g) => { for (let i = 2; i < tab.length; i++) { const a = g(tab[i - 1]), b = g(tab[i]); if (a >= 0 && b < 0) return tab[i - 1][0] + (tab[i][0] - tab[i - 1][0]) * a / (a - b); } return NaN; };
// its period: back at θ = 2 when ω next turns from + to −
export const PEND_PER = firstDrop(PEND_TAB, r => r[2]);
export const SMALL_PER = 2 * Math.PI;                                // a small swing: 2π √(L/g)

// ---------- 7.1 · linearization: the damped pendulum θ″ + 0.5θ′ + sin θ = 0 ----------
export const GAM = 0.5;
export const DAMPED = (th, w) => [w, -GAM * w - Math.sin(th)];
export const jac = th => [[0, 1], [-Math.cos(th), -GAM]];             // the Jacobian at (θ, 0)
export const D_EQ = [0, Math.PI, 2 * Math.PI];
export const D_P0 = [0.8, 2.8], D_T = 20;
export const D_TAB = table(DAMPED, D_P0, D_T, 2000);

// ---------- 7.2 · predator and prey: x′ = x(1 − 0.5y), y′ = y(−0.75 + 0.25x) ----------
export const LA = 1, LB = 0.5, LC = 0.75, LD = 0.25;
export const LV = (x, y) => [x * (LA - LB * y), y * (-LC + LD * x)];
export const LV_EQ = [LC / LD, LA / LB];                             // (3, 2)
export const LV_SMALL_PER = 2 * Math.PI / Math.sqrt(LA * LC);        // 7.26 for small orbits
// the conserved quantity: V = d x − c ln x + b y − a ln y (level curves are the orbits)
export const lvV = (x, y) => LD * x - LC * Math.log(x) + LB * y - LA * Math.log(y);
export const LV_P0 = [3, 4.5];
export const LV_TAB = table(LV, LV_P0, 40, 4000);
// its period: back to x = 3 above the equilibrium, x decreasing as at the start (the first step is skipped)
export const LV_PER = firstDrop(LV_TAB.slice(5).filter(r => r[2] > 2), r => r[1] - 3);
export const LV_STARTS = [[3, 2.6], [3, 3.3], [3, 4]];

// ---------- 7.3 · competing species: x′ = x(1 − x − y), y′ = y(0.75 − y − 0.5x) ----------
export const COMP = (x, y) => [x * (1 - x - y), y * (0.75 - y - 0.5 * x)];
export const compJ = (x, y) => [[1 - 2 * x - y, -x], [-0.5 * y, 0.75 - 2 * y - 0.5 * x]];
export const C_EQ = [[0, 0], [1, 0], [0, 0.75], [0.5, 0.5]];
export const C_P0 = [1.3, 0.05], C_T = 30;
export const C_TAB = table(COMP, C_P0, C_T, 3000);
export const C_STARTS = [[0.05, 1.15], [0.3, 1.15], [1.35, 1.15], [1.35, 0.6], [1.35, 0.02], [0.02, 0.02], [0.6, 0.02], [0.02, 0.4], [0.9, 1.15]];

// ---------- 7.4 · a limit cycle: van der Pol, x′ = y, y′ = μ(1 − x²)y − x ----------
export const MU = 1;
export const VDP = (x, y) => [y, MU * (1 - x * x) * y - x];
export const VDP_IN = [0.1, 0], VDP_OUT = [-0.5, 3.4], VDP_T = 24;
export const VDP_TAB_IN = table(VDP, VDP_IN, VDP_T, 3000), VDP_TAB_OUT = table(VDP, VDP_OUT, VDP_T, 3000);
// the cycle itself: run long, keep the last period's worth; its amplitude is the largest x on it
const longRun = table(VDP, [2, 0], 60, 12000);
export const VDP_CYCLE = longRun.slice(-1800).map(([, x, y]) => [x, y]);
export const VDP_AMP = Math.max(...VDP_CYCLE.map(([x]) => x));
// its period: the time between the last two upward crossings of y = 0 on the long run
const ups = longRun.flatMap((r, i) => i && longRun[i - 1][2] < 0 && r[2] >= 0 ? [longRun[i - 1][0] + (r[0] - longRun[i - 1][0]) * -longRun[i - 1][2] / (r[2] - longRun[i - 1][2])] : []);
export const VDP_PER = ups.at(-1) - ups.at(-2);
