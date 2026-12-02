// Autonomous equations and models: every equation, solution and number in the chapter comes from here.
// Pure functions of the clock, no three.js.
import { rk4, at } from '../ode.js';

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { cover: 9, tank: 8, phase: 5, stab: 5, harvest: 4, drag: 8 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
// time runs from 0 to its end in 0.8 of the run, then holds
export const grow = (c, end) => end * smooth(frac(c) / 0.8);

// ---------- opener, 2.2 and 2.3 · one autonomous equation: y′ = −0.05 y(y − 2)(y − 6) ----------
export const KA = 0.05, EQ = [0, 2, 6];
export const f = y => -KA * y * (y - 2) * (y - 6);
export const df = y => -KA * (3 * y * y - 16 * y + 12);          // f′(y)
export const STABLE = EQ.map(y => df(y) < 0);                     // [true, false, true]
export const T_END = 10;
export const Y0S = [-0.8, 1.5, 1.95, 2.05, 3.5, 7.6];
const sols = Y0S.map(y0 => rk4((t, [y]) => [f(y)], 0, [y0], T_END, 500));
export const sol = (i, t) => at(sols[i], t)[1];
// 2.2: a point riding the phase line, the solution from 2.05 up toward 6
export const PHASE_I = 3;

// ---------- 2.1 · a mixing tank: Q′ = (rate in) − (rate out) ----------
export const VOL = 100, FLOW = 5, CIN = 0.2;                     // L, L/min, kg/L
export const RATE_IN = FLOW * CIN;                                // 1 kg/min
export const TAU = VOL / FLOW;                                    // 20 min: Q′ = 1 − Q/20
export const QMAX = RATE_IN * TAU;                                // 20 kg in the long run
export const tankRate = Q => RATE_IN - FLOW * Q / VOL;
export const tank = t => QMAX * (1 - Math.exp(-t / TAU));
export const TANK_T = 100;
export const T_HALF = TAU * Math.LN2;                             // 10 kg after 13.86 min
export const T_CHECK = 20, Q_CHECK = tank(T_CHECK);              // 12.64 kg

// ---------- 2.4 · harvesting: P′ = rP(1 − P/K) − H ----------
export const R_H = 0.5, K_H = 1000;
export const HMAX = R_H * K_H / 4;                                // 125: the largest sustainable harvest
export const harvestEq = H => H > HMAX ? [] : [K_H / 2 * (1 - Math.sqrt(1 - H / HMAX)), K_H / 2 * (1 + Math.sqrt(1 - H / HMAX))];
export const harvestRate = (P, H) => R_H * P * (1 - P / K_H) - H;
export const H_ROUND = 120, EQ_ROUND = harvestEq(H_ROUND);        // 1 − 120/125 = 0.04, √ = 0.2: P = 400 and 600
export const harvestH = c => sweep(c, 0, 150);

// ---------- 2.5 · quadratic drag: v′ = g − (c/m)v² ----------
export const G = 9.8, MASS = 80, CD = 0.25;                       // m/s², kg, kg/m
export const VT = Math.sqrt(MASS * G / CD);                       // 56 m/s
export const dragRate = v => G - CD / MASS * v * v;
export const drag = t => VT * Math.tanh(G * t / VT);
export const DRAG_T = 30;
export const T90 = VT / G * Math.atanh(0.9);                      // 8.41 s to 90% of terminal speed
