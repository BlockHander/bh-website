// Flow fields and Bernoulli model: every number the chapter prints and every motion it draws. Pure functions,
// SI units, no three.js. Water at 20 °C (998 kg/m³); air at 20 °C, 1 atm (1.204 kg/m³). Gauge pressures.

export const RUN = { field: 12, accel: 8, continuity: 8, bernoulli: 10, pitot: 12, jet: 8, venturi: 12, egl: 10 };
export const STILL = { field: 0.4, accel: 0.55, continuity: 0.4, bernoulli: 0.4, pitot: 0.5, jet: 0.5, venturi: 0.5, egl: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);

export const G = 9.81, RHO = 998, GAMMA = RHO * G, RHO_AIR = 1.204, RHO_HG = 13550;

// ---------- the opener: flow toward a wall, u = kx, v = −ky (a stagnation point at the origin) ----------
export const K = 0.5;                                          // 1/s
export const vel = (x, y) => [K * x, -K * y];
export const accelAt = (x, y) => [K * K * x, K * K * y];      // a = u ∂V/∂x + v ∂V/∂y: steady, but not zero
export const stream = (x, y) => x * y;                         // the streamlines are xy = constant
export const FIELD = { y0: 4, life: 4.4 };                     // particles enter at y = 4 and live 4.4 s
// a particle released at (x0, y0): x = x0 e^(kt), y = y0 e^(−kt)
export const path = (x0, y0, t) => [x0 * Math.exp(K * t), y0 * Math.exp(-K * t)];
// 4.1: the one particle followed, released at (0.5, 4)
export const P41 = { x0: 0.5, y0: 4, T: 3.6 };
export const p41t = u => P41.T * smooth(0.03, 0.95, u);

// ---------- a pipe: a center line y(x) and a radius r(x), tabulated by arc length s with the volume up to s ----------
export function makePipe({ x0, x1, y, r, n = 1200 }) {
  const X = [], Y = [], S = [], R = [], VOL = [];
  let s = 0, vol = 0;
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n, yy = y(x), rr = r(x);
    if (i) { const ds = Math.hypot(x - X[i - 1], yy - Y[i - 1]); s += ds; vol += Math.PI * (R[i - 1] ** 2 + rr * rr) / 2 * ds; }
    X.push(x); Y.push(yy); S.push(s); R.push(rr); VOL.push(vol);
  }
  const find = (arr, v) => { let a = 0, b = n; while (b - a > 1) { const m = (a + b) >> 1; if (arr[m] <= v) a = m; else b = m; } return a; };
  const lerpAt = (arr, key, v) => { const i = Math.min(find(key, v), n - 1), u = (v - key[i]) / (key[i + 1] - key[i] || 1); return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const P = { len: s, vol };
  P.atS = s => { s = clamp(s, 0, P.len); const i = Math.min(find(S, s), n - 1);
    return { x: lerpAt(X, S, s), y: lerpAt(Y, S, s), r: lerpAt(R, S, s), tx: (X[i + 1] - X[i]) / (S[i + 1] - S[i]), ty: (Y[i + 1] - Y[i]) / (S[i + 1] - S[i]) }; };
  P.sOfX = x => lerpAt(S, X, x);
  P.sOfVol = v => lerpAt(S, VOL, clamp(v, 0, vol));
  return P;
}
const step = (a, b) => x => smooth(a, b, x);

// ---------- 4.2 continuity: a nozzle, 10 cm down to 5 cm ----------
export const NOZ = { D1: 0.10, D2: 0.05, V1: 2.0 };
export const area = D => Math.PI * D * D / 4;
export const nozQ = (n = NOZ) => area(n.D1) * n.V1;            // m³/s
export const nozV2 = (n = NOZ) => nozQ(n) / area(n.D2);
export const nozMdot = (n = NOZ) => RHO * nozQ(n);
export const KN = 6;                                            // the figure draws the nozzle 6 times its size
export const NOZ_PIPE = makePipe({ x0: -2.2, x1: 2.2, y: () => 0, r: x => KN * (NOZ.D1 + (NOZ.D2 - NOZ.D1) * step(-0.6, 0.6)(x)) / 2 });

// ---------- 4.3 Bernoulli: a pipe that narrows as it climbs ----------
export const BERN = { D1: 0.2, D2: 0.1, V1: 1.5, p1: 150000, z1: 0, z2: 3 };
export const bernV2 = (b = BERN) => b.V1 * (b.D1 / b.D2) ** 2;
export const bernP2 = (b = BERN) => b.p1 + RHO * (b.V1 ** 2 - bernV2(b) ** 2) / 2 + GAMMA * (b.z1 - b.z2);
export const head = (p, V, z) => p / GAMMA + V * V / (2 * G) + z;   // the total head, m
// the figure: z drawn at true height, the pipe's diameter drawn 3 times
export const KB = 3;
export const BERN_PIPE = makePipe({ x0: -3, x1: 3.4, y: x => BERN.z2 * step(-0.8, 0.9)(x), r: x => KB * (BERN.D1 + (BERN.D2 - BERN.D1) * step(-0.8, 0.9)(x)) / 2 });
// along the pipe at arc length s: the real speed (continuity, from the real diameter) and pressure (Bernoulli)
export function bernAt(s) {
  const p = BERN_PIPE.atS(s), D = 2 * p.r / KB, V = BERN.V1 * (BERN.D1 / D) ** 2;
  return { ...p, D, V, P: BERN.p1 + RHO * (BERN.V1 ** 2 - V * V) / 2 - GAMMA * p.y };
}

// ---------- 4.4 the Pitot-static tube in an air stream ----------
export const PITOT = { V: 25 };                                 // m/s; a water manometer reads p₃ − p₄
export const pitotSpeedAt = u => 10 + 20 * sweep(u);
export const dynP = V => RHO_AIR * V * V / 2;
export const manoH = V => dynP(V) / GAMMA;                     // water column for ½ρV² (air's weight in the legs neglected)
export const speedFromDp = dp => Math.sqrt(2 * dp / RHO_AIR);

// ---------- 4.5 a free jet: Torricelli ----------
export const JET = { h: 2.0, d: 0.02, yh: 1.0, Cc: 0.61 };     // head, orifice diameter, orifice height above the floor, contraction
export const jetV = (h = JET.h) => Math.sqrt(2 * G * h);
export const jetQideal = (j = JET) => area(j.d) * jetV(j.h);
export const jetQ = (j = JET) => j.Cc * jetQideal(j);
export const jetRange = (j = JET) => jetV(j.h) * Math.sqrt(2 * j.yh / G);   // = 2√(h·y)
export const jetFlight = (j = JET) => Math.sqrt(2 * j.yh / G);

// ---------- 4.6 the Venturi meter ----------
export const VEN = { D1: 0.15, D2: 0.075, dp: 25000 };
export const beta = (v = VEN) => v.D2 / v.D1;
export const venQ = (dp = VEN.dp, v = VEN) => area(v.D2) * Math.sqrt(2 * dp / (RHO * (1 - beta(v) ** 4)));
export const venDp = (Q, v = VEN) => RHO * (1 - beta(v) ** 4) * (Q / area(v.D2)) ** 2 / 2;
export const venHg = dp => dp / (GAMMA * (RHO_HG / RHO - 1));  // a mercury U-tube across it
export const venQAt = u => venQ() * (0.35 + 0.65 * sweep(u));
export const KV = 3;
export const VEN_PIPE = makePipe({ x0: -2.4, x1: 2.4, y: () => 0, r: x => KV * (VEN.D1 - (VEN.D1 - VEN.D2) * (step(-1.1, -0.35)(x) - step(0.15, 1.5)(x))) / 2 });

// ---------- 4.7 energy and hydraulic grade lines: a reservoir draining through a pipe and a nozzle ----------
export const EGL = { H: 5, z: 1, D: 0.1, d: 0.05 };            // water surface, pipe center height, pipe and nozzle diameters
export const eglVexit = (e = EGL) => Math.sqrt(2 * G * (e.H - e.z));
export const eglVpipe = (e = EGL) => eglVexit(e) * (e.d / e.D) ** 2;
export const eglQ = (e = EGL) => area(e.d) * eglVexit(e);
export const hglPipe = (e = EGL) => e.H - eglVpipe(e) ** 2 / (2 * G);   // HGL elevation in the pipe
export const PV = 2339, P_ATM = 101325;
export const liftLimit = (e = EGL) => hglPipe(e) + (P_ATM - PV) / GAMMA;   // a hump above this boils the water
