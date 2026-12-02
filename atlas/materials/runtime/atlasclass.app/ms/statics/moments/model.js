// Moments and equivalent systems: every number the pages quote and the figure draws. SI units (N, m, N·m; kN on the
// beams). Counterclockwise moments are positive. Each scene reads one clock (seconds) through T(s, key); with reduced
// motion each holds its still. 3D scenes use the statics convention, z up, drawn at world (x, z, −y).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { wrench: 14, varignon: 12, cross: 12, axis: 12, couple: 16, equiv: 14, distributed: 12 };
export const STILL = { wrench: 3.5, varignon: 6.5, cross: 6, axis: 7, couple: 4, equiv: 8, distributed: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const rad = d => d * Math.PI / 180;
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const mag = v => Math.hypot(...v);

// ---------- opener: a wrench on a bolt; the force's angle to the handle swings from 90° to 30° ----------
export const WR = { r: 0.25, F: 80 };                 // m from the bolt to the hand, N
WR.M90 = WR.F * WR.r;                                 // 20 N·m, the largest: force square to the handle
export const wrenchAngle = t => 60 + 30 * Math.cos(2 * Math.PI * t / RUN.wrench);   // 90° → 30° → 90°
export const wrenchAt = t => { const th = wrenchAngle(t), d = WR.r * Math.sin(rad(th)); return { th, d, M: WR.F * d }; };

// ---------- 3.1 Varignon's theorem: a 500 N force on a bracket, on a 3-4-5 slope, at A (0.6, 0.2) m from the pin O ----------
export const VAR = { x: 0.6, y: 0.2, F: 500 };
VAR.Fx = VAR.F * 4 / 5;                               // 400 N
VAR.Fy = VAR.F * 3 / 5;                               // 300 N
VAR.MFy = VAR.x * VAR.Fy;                             // +180 N·m (counterclockwise)
VAR.MFx = -VAR.y * VAR.Fx;                            // −80 N·m (clockwise)
VAR.M = VAR.MFy + VAR.MFx;                            // +100 N·m
VAR.d = Math.abs(VAR.M) / VAR.F;                      // 0.2 m: the force's own moment arm
export const varAt = t => { const u = t / RUN.varignon; return { split: gb(u, 0.12, 0.3, 0.84, 0.94), arms: gb(u, 0.34, 0.48, 0.84, 0.94) }; };

// ---------- 3.2 the cross product: a force at the end of a bent pipe ----------
export const CR = { r: [0.5, 0.4, 0.3], F: [200, -150, 400] };   // m, N
CR.M = cross(CR.r, CR.F);                             // (205, −140, −155) N·m
CR.Mm = mag(CR.M);                                    // 292.7 N·m
export const crossAt = t => { const u = t / RUN.cross; return { r: gb(u, 0.08, 0.24, 0.86, 0.96), M: gb(u, 0.32, 0.5, 0.82, 0.92) }; };

// ---------- 3.3 the moment about an axis: a push on a door's handle; the hinge line is the z axis ----------
export const AX = { r: [0.9, 0, 1.0], F: [100, -200, 50], u: [0, 0, 1] };   // handle at 0.9 m out, 1.0 m up
AX.MO = cross(AX.r, AX.F);                            // (200, 55, −180) N·m about the bottom hinge point
AX.Ma = dot(AX.u, AX.MO);                             // −180 N·m: the part that turns the door
export const axisAt = t => { const u = t / RUN.axis; return { split: gb(u, 0.12, 0.3, 0.84, 0.94), turn: gb(u, 0.38, 0.52, 0.8, 0.92) }; };

// ---------- 3.4 a couple: two hands on a steering wheel ----------
export const CPL = { F: 40, D: 0.38 };                // N each, the wheel's diameter, m
CPL.M = CPL.F * CPL.D;                                // 15.2 N·m, wherever the hands are
export const coupleAngle = t => 360 * t / RUN.couple; // the hands go once around the rim

// ---------- 3.5 an equivalent system: three loads on a 6 m beam, reduced to one force at O, then to one force alone ----------
export const EQ = { L: 6, loads: [{ x: 1, P: -4 }, { x: 3.5, P: -6 }, { x: 5, P: 2 }] };   // m, kN (up +)
EQ.FR = EQ.loads.reduce((a, l) => a + l.P, 0);        // −8 kN
EQ.MO = EQ.loads.reduce((a, l) => a + l.x * l.P, 0);  // −15 kN·m about O, the left end
EQ.d = EQ.MO / EQ.FR;                                 // 1.875 m from O: where one force alone does the same
export const equivAt = t => { const u = t / RUN.equiv; return { merge: gb(u, 0.12, 0.34, 0.82, 0.94), move: gb(u, 0.42, 0.6, 0.82, 0.94) }; };

// ---------- 3.6 a distributed load: a triangle rising to w0 at the right end of a 4.5 m beam ----------
export const DL = { L: 4.5, w0: 6 };                  // m, kN/m
DL.F = 0.5 * DL.w0 * DL.L;                            // 13.5 kN: the area under the load
DL.xbar = 2 / 3 * DL.L;                               // 3 m: the area's centroid
export const wAt = x => DL.w0 * x / DL.L;
export const distAt = t => { const u = t / RUN.distributed; return { gather: gb(u, 0.16, 0.38, 0.8, 0.94) }; };

export const W3 = ([x, y, z], s = 1) => [x * s, z * s, -y * s];
