// Control volumes: mass and energy through steady-flow devices. Every number the pages quote and the figure draws;
// steam and R-134a from props.js (IAPWS-95 and CoolProp), air as an ideal gas with constant specific heats.
// Pure functions of one clock; each scene loops on its own run.
import { GAS, SATP, SUP, R134A } from '../props.js';
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const AIR = GAS.air;
export const G = 9.81;

// ---------- 4.0 / 4.4 a steam turbine: 3 MPa, 450 °C in; 15 kPa, quality 0.90 out ----------
export const TURB = { m: 12, P1: 3000, T1: 450, P2: 15, x2: 0.90, run: 12 };   // kg/s, kPa, °C
export const T_IN = SUP['3000,450'], T_OUT = SATP[15];
export const H1 = T_IN.h, H2 = T_OUT.hf + TURB.x2 * T_OUT.hfg;                  // kJ/kg
export const W_T = H1 - H2, POWER = TURB.m * W_T / 1000;                         // kJ/kg, MW
export const turbSpin = c => TAU * 4 * c / TURB.run;                              // four turns a run
// the compressor of the same page: air, 100 kPa and 290 K in, 520 K out, 0.50 kg/s, heat loss neglected
export const COMP = { m: 0.50, T1: 290, T2: 520 };
export const W_C = AIR.cp * (COMP.T2 - COMP.T1), POWER_C = COMP.m * W_C;          // kJ/kg, kW

// ---------- 4.1 conservation of mass: water through a pipe that narrows ----------
export const RHO_W = 1000;
export const PIPE = { d1: 0.020, d2: 0.010, V1: 3.0, run: 12 };                  // m, m, m/s
export const area = d => Math.PI * d * d / 4;
export const MDOT = RHO_W * PIPE.V1 * area(PIPE.d1);                              // kg/s
export const V2 = MDOT / (RHO_W * area(PIPE.d2));                                 // m/s
export const VDOT = PIPE.V1 * area(PIPE.d1);                                      // m³/s

// ---------- 4.2 flow work: the push that moves a fluid parcel across the control surface ----------
export const FW = { T: 300, run: 10 };
export const FLOWWORK = AIR.R * FW.T;                                             // Pv = RT for air at 300 K, kJ/kg
export const U_AIR = AIR.cv * FW.T, H_AIR = AIR.cp * FW.T;                        // measured from 0 K with constant c's
export const fwU = c => frac(c / FW.run);

// ---------- 4.3 a nozzle: air from 400 K and 20 m/s to 300 m/s, adiabatic ----------
export const NOZ = { T1: 400, V1: 20, V2: 300, run: 10 };
export const NOZ_T2 = NOZ.T1 - (NOZ.V2 ** 2 - NOZ.V1 ** 2) / 2 / 1000 / AIR.cp;   // K
export const NOZ_DKE = (NOZ.V2 ** 2 - NOZ.V1 ** 2) / 2 / 1000;                    // kJ/kg
// along the nozzle (u from 0 to 1): the speed, rising as the area falls, and the temperature that pays for it
export const nozV = u => NOZ.V1 + (NOZ.V2 - NOZ.V1) * u * u;
export const nozT = u => NOZ.T1 - (nozV(u) ** 2 - NOZ.V1 ** 2) / 2 / 1000 / AIR.cp;

// ---------- 4.5 a throttling valve: R-134a, saturated liquid at 0.8 MPa down to 0.12 MPa ----------
export const THR = { P1: 800, P2: 120, run: 12 };
export const THR_H = R134A[800].hf, THR_T1 = R134A[800].T, THR_T2 = R134A[120].T;
export const THR_X = (THR_H - R134A[120].hf) / (R134A[120].hg - R134A[120].hf);
export const R120 = R134A[120];

// ---------- 4.6 a mixing chamber: hot and cold water into one stream ----------
export const MIX = { mc: 0.30, Tc: 15, Th: 70, T3: 40, run: 12 };                 // kg/s, °C
export const MIX_MH = MIX.mc * (MIX.T3 - MIX.Tc) / (MIX.Th - MIX.T3);             // kg/s of hot water needed
export const MIX_M3 = MIX.mc + MIX_MH;
// a heat exchanger on the same page: 2.0 kg/s of oil (c = 2.0) cooled 120 → 60 °C by water warming 20 → 35 °C
export const HX = { mo: 2.0, co: 2.0, To1: 120, To2: 60, cw: 4.18, Tw1: 20, Tw2: 35 };
export const HX_Q = HX.mo * HX.co * (HX.To1 - HX.To2), HX_MW = HX_Q / (HX.cw * (HX.Tw2 - HX.Tw1));   // kW, kg/s
