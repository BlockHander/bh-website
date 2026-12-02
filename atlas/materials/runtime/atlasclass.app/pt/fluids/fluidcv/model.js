// Control volumes, momentum and energy: every number the chapter prints and every motion it draws. Pure functions,
// SI units, no three.js. Water at 20 °C (998 kg/m³). Jets are free (atmospheric); gravity on them is neglected
// across a vane. Pressures gauge.
import { makePipe } from '../fluidflow/model.js';
export { makePipe };

export const RUN = { rtt: 10, tank: 12, plate: 10, vane: 12, moving: 6, nozzle: 8, pump: 10, turbine: 10 };
export const STILL = { rtt: 0.5, tank: 0.6, plate: 0.25, vane: 0.3, moving: 0.45, nozzle: 0.5, pump: 0.5, turbine: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;

export const G = 9.81, RHO = 998, GAMMA = RHO * G;
export const area = D => Math.PI * D * D / 4;
const rad = d => d * Math.PI / 180;

// ---------- the opener: a system leaving a fixed control volume (Reynolds transport theorem) ----------
export const RTT = { cv: [-0.8, 0.8], U: 1.0 };               // the box spans x −0.8…0.8 m in a pipe; the water moves at 1 m/s
export const rttShift = u => 1.6 * smooth(0.12, 0.88, u);      // how far the system has moved, m
export const rttInside = u => Math.max(0, 1 - rttShift(u) / 1.6); // fraction of the system still in the box

// ---------- 5.1 a tank filling: dh/dt = (Q_in − Q_out)/A ----------
export const TANK = { A: 0.5, Qin: 0.020, Qout: 0.012, h0: 0.4, T: 50 };   // m², m³/s, m³/s, starting level m, s shown
export const dhdt = (t = TANK) => (t.Qin - t.Qout) / t.A;      // m/s
export const tankT = u => TANK.T * smooth(0.05, 0.92, u);
export const tankH = u => TANK.h0 + dhdt() * tankT(u);

// ---------- 5.2 a jet on a flat plate ----------
export const JET = { D: 0.05, V: 10 };                         // a 5 cm jet at 10 m/s
export const jetA = (j = JET) => area(j.D);
export const jetQ = (j = JET) => jetA(j) * j.V;
export const jetMdot = (j = JET) => RHO * jetQ(j);
export const plateF = (V = JET.V, j = JET) => RHO * jetA(j) * V * V;   // ṁV: the plate takes all the x-momentum
export const plateV = u => 6 + 6 * sweep(u);                  // the figure's jet speed, 6…12 m/s

// ---------- 5.3 a turning vane: the jet turned through θ ----------
// force ON the vane: F_x = ṁV(1 − cos θ) along the jet, F_y = ṁV sin θ, toward the side the jet came from
export const vaneFx = (th, j = JET) => jetMdot(j) * j.V * (1 - Math.cos(rad(th)));
export const vaneFy = (th, j = JET) => jetMdot(j) * j.V * Math.sin(rad(th));
export const vaneF = (th, j = JET) => Math.hypot(vaneFx(th, j), vaneFy(th, j));   // = 2ṁV sin(θ/2)
export const vaneTheta = u => 30 + 150 * sweep(u);            // degrees, 30…180
export const VANE_R = 0.45;                                    // the figure's vane radius, m

// ---------- 5.4 a vane moving away from the jet at U ----------
// a single vane sees only the water that catches it: ṁ_rel = ρA(V − U). Force F = ρA(V − U)²(1 − cos θ); power FU.
export const MOV = { theta: 180 };
export const movF = (U, j = JET, th = MOV.theta) => RHO * jetA(j) * (j.V - U) ** 2 * (1 - Math.cos(rad(th)));
export const movP = (U, j = JET, th = MOV.theta) => movF(U, j, th) * U;
export const movUbest = (j = JET) => j.V / 3;                  // dP/dU = 0
// a wheel of buckets (Pelton): every drop is caught, ṁ = ρAV, F = ρAV(V − U)(1 − cos θ), best at U = V/2
export const peltonP = (U, j = JET, th = MOV.theta) => RHO * jetA(j) * j.V * (j.V - U) * (1 - Math.cos(rad(th))) * U;
export const jetPower = (j = JET) => jetMdot(j) * j.V ** 2 / 2;   // kinetic energy flux of the jet
export const MOV_U = JET.V / 3;                                // the figure's cart runs at the best speed

// ---------- 5.5 the force holding a nozzle on: 10 cm to 5 cm, discharging to the atmosphere ----------
export const NOZ = { D1: 0.10, D2: 0.05, V1: 2.0 };
export const nozQ = (n = NOZ) => area(n.D1) * n.V1;
export const nozV2 = (n = NOZ) => nozQ(n) / area(n.D2);
export const nozMdot = (n = NOZ) => RHO * nozQ(n);
export const nozP1 = (n = NOZ) => RHO * (nozV2(n) ** 2 - n.V1 ** 2) / 2;   // Bernoulli to the free jet (p₂ = 0)
// x-momentum on the control volume (the water in the nozzle): p₁A₁ + F_x = ṁ(V₂ − V₁), F_x the nozzle's force on the water
export const nozFonWater = (n = NOZ) => nozMdot(n) * (nozV2(n) - n.V1) - nozP1(n) * area(n.D1);
export const nozBolts = (n = NOZ) => -nozFonWater(n);          // the water pushes the nozzle downstream; the bolts hold it back
export const KN = 6;
export const NOZ_PIPE = makePipe({ x0: -1.6, x1: 1.4, y: () => 0, r: x => KN * (NOZ.D1 + (NOZ.D2 - NOZ.D1) * smooth(0.0, 1.0, x)) / 2 });

// ---------- 5.6 the energy equation with a pump ----------
// p₁/γ + V₁²/2g + z₁ + h_p = p₂/γ + V₂²/2g + z₂ + h_L, surface to surface: h_p = (z₂ − z₁) + h_L
export const PUMP = { dz: 20, Q: 0.05, hL: 4, eta: 0.75 };
export const pumpHead = (p = PUMP) => p.dz + p.hL;
export const pumpPower = (p = PUMP) => GAMMA * p.Q * pumpHead(p);   // power given to the water, W
export const pumpShaft = (p = PUMP) => pumpPower(p) / p.eta;

// ---------- 5.7 a turbine below a dam ----------
export const TURB = { dz: 50, Q: 2, hL: 2, eta: 0.9 };
export const turbHead = (t = TURB) => t.dz - t.hL;
export const turbPower = (t = TURB) => GAMMA * t.Q * turbHead(t);   // power the water gives the turbine, W
export const turbShaft = (t = TURB) => turbPower(t) * t.eta;
export const turbIdeal = (t = TURB) => GAMMA * t.Q * t.dz;
