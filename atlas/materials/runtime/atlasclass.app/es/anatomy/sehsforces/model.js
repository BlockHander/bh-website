// Forces in sport: every number the pages quote and the figure draws. The physics is the textbook's (Newton's laws,
// impulse and momentum, projectiles, restitution, friction, work and power, drag and the Magnus effect); the
// athletes, balls and speeds are hypothetical but realistic, computed here from named constants. The one rule quoted
// is the ITF's tennis-ball rebound test (Rules of Tennis, Appendix I). Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { vectors: 16, sprint: 16, newton: 12, third: 8, landing: 12, flight: 8, release: 16, com: 8, bounce: 12, friction: 12, work: 8, drag: 16, magnus: 8, analysis: 12 };
export const STILL = { vectors: 11, sprint: 12, newton: 3, third: 3.2, landing: 6, flight: 3, release: 6, com: 4, bounce: 2, friction: 7, work: 4.6, drag: 8, magnus: 5, analysis: 7.4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const G = 9.81;
const bisect = (fn, y, a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (fn(m) < y) a = m; else b = m; } return (a + b) / 2; };

// ---------- scalars and vectors: a winger's run in three legs across a pitch (meters) ----------
export const LEGS = [[30, 0], [0, 40], [-30, 0]];        // east 30 m, north 40 m, west 30 m
export const PATH = LEGS.reduce((a, [x, y]) => [...a, [a.at(-1)[0] + x, a.at(-1)[1] + y]], [[0, 0]]);
export const LEG_LEN = LEGS.map(([x, y]) => Math.hypot(x, y));
export const DIST = LEG_LEN.reduce((a, b) => a + b, 0);
export const DISP = Math.hypot(...PATH.at(-1));
export const RUN_S = 20;                                  // the run takes 20 s
export const posAt = u => { let d = u * DIST; for (let i = 0; i < LEGS.length; i++) { if (d <= LEG_LEN[i] || i === LEGS.length - 1) { const k = Math.min(d / LEG_LEN[i], 1); return [PATH[i][0] + LEGS[i][0] * k, PATH[i][1] + LEGS[i][1] * k]; } d -= LEG_LEN[i]; } return PATH[0]; };
export const SPEED_AVG = DIST / RUN_S, VEL_AVG = DISP / RUN_S;
export const LAP = 400;                                   // one lap: distance 400 m, displacement zero

// ---------- a 100 m sprint: v(t) = vmax (1 − e^(−t/τ)), the standard exponential sprint model ----------
export const SPRINT = { vmax: 11.9, tau: 1.25, react: 0.15, m: 75 };   // hypothetical elite sprinter
export const vAt = t => t <= 0 ? 0 : SPRINT.vmax * (1 - Math.exp(-t / SPRINT.tau));
export const xAt = t => t <= 0 ? 0 : SPRINT.vmax * (t - SPRINT.tau * (1 - Math.exp(-t / SPRINT.tau)));
export const aAt = t => t <= 0 ? 0 : SPRINT.vmax / SPRINT.tau * Math.exp(-t / SPRINT.tau);
export const tAtX = x => x <= 0 ? 0 : bisect(xAt, x, 0, 30);
export const SPLITS = Array.from({ length: 10 }, (_, i) => { const x = 10 * (i + 1), t = tAtX(x), t0 = tAtX(10 * i); return { x, t, split: t - t0, vbar: 10 / (t - t0) }; });
export const T100 = tAtX(100), TIME100 = T100 + SPRINT.react;   // the clock starts at the gun: add the reaction time
export const A0 = SPRINT.vmax / SPRINT.tau;                     // acceleration at the start
export const sprintT = u => (T100 + 0.6) * smooth(0.04, 0.86, u);   // the run's time on the scene's clock

// ---------- Newton's first and second laws: the same sprinter leaving the blocks ----------
export const W_SPRINT = SPRINT.m * G;
export const F_START = SPRINT.m * A0;                            // net horizontal force at the start (F = ma)
export const T_1S = 1, F_1S = SPRINT.m * aAt(T_1S), T_4S = 4, F_4S = SPRINT.m * aAt(T_4S);

// ---------- Newton's third law: a squat jump on the ground (vertical) ----------
export const JUMP = { m: 70, F: 1500, push: 0.25 };             // average ground reaction force during a 0.25 s push
export const J_W = JUMP.m * G, J_NET = JUMP.F - J_W, J_A = J_NET / JUMP.m;
export const J_V = J_A * JUMP.push, J_H = J_V ** 2 / (2 * G), J_D = 0.5 * J_A * JUMP.push ** 2;
export const J_FLIGHT = 2 * J_V / G;
// the jump on the scene's loop (the push and flight slowed down): stand, lower into the squat, push, fly, land, stand.
// y is the hips' height (m) relative to standing; the push raises them by J_D, which is the squat's depth.
export const JT = { stand: 0.12, squat: 0.3, push: 0.5, fly: 0.76, land: 0.88 };
export const LAND_BW = 3;                                         // landing peak, body weights (illustrative)
export const jumpAt = u => {
  if (u < JT.stand) return { key: 'stand', name: "de pie", F: J_W, y: 0, v: 0 };
  if (u < JT.squat) return { key: 'lower', name: "bajando a la sentadilla", F: J_W, y: -J_D * smooth(JT.stand, JT.squat, u), v: 0 };
  if (u < JT.push) { const t = JUMP.push * (u - JT.squat) / (JT.push - JT.squat); return { key: 'push', name: "empujando (frenando)", F: JUMP.F, y: -J_D + 0.5 * J_A * t * t, v: J_A * t, t }; }
  if (u < JT.fly) { const t = J_FLIGHT * (u - JT.push) / (JT.fly - JT.push); return { key: 'flight', name: "en el aire", F: 0, y: J_V * t - 0.5 * G * t * t, v: J_V - G * t, t }; }
  if (u < JT.land) { const p = (u - JT.fly) / (JT.land - JT.fly); return { key: 'land', name: 'landing', F: J_W * (1 + (LAND_BW - 1) * Math.sin(Math.PI * p)), y: -0.2 * Math.sin(Math.PI * p), v: 0 }; }
  return { key: 'stand', name: "de pie", F: J_W, y: 0, v: 0 };
};

// ---------- momentum and impulse: landing from a drop, stiff and soft; a tackle ----------
export const DROP = { m: 70, h: 0.6, stiff: 0.04, soft: 0.25 };
export const L_V = Math.sqrt(2 * G * DROP.h), L_P = DROP.m * L_V;
export const F_STIFF = L_P / DROP.stiff, F_SOFT = L_P / DROP.soft;          // average net (extra) force to stop
// force–time shapes with the same area (impulse) L_P: a half-sine pulse lasting d seconds
export const pulse = (t, d) => t < 0 || t > d ? 0 : (Math.PI * L_P / (2 * d)) * Math.sin(Math.PI * t / d);
export const PEAK_STIFF = Math.PI * L_P / (2 * DROP.stiff), PEAK_SOFT = Math.PI * L_P / (2 * DROP.soft);
export const TACKLE = { m1: 100, v1: 7, m2: 85, v2: -5 };                   // a forward running into a back
export const T_P1 = TACKLE.m1 * TACKLE.v1, T_P2 = TACKLE.m2 * TACKLE.v2, T_V = (T_P1 + T_P2) / (TACKLE.m1 + TACKLE.m2);

// ---------- projectile motion: a shot put ----------
export const SHOT = { v: 13.5, deg: 38, h: 2.1, m: 7.26 };
const rad = d => d * Math.PI / 180;
export const rangeOf = (v, deg, h) => { const a = rad(deg), vx = v * Math.cos(a), vy = v * Math.sin(a); return vx * (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; };
export const flightOf = (v, deg, h) => { const vy = v * Math.sin(rad(deg)); return (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; };
export const S_VX = SHOT.v * Math.cos(rad(SHOT.deg)), S_VY = SHOT.v * Math.sin(rad(SHOT.deg));
export const S_T = flightOf(SHOT.v, SHOT.deg, SHOT.h), S_R = rangeOf(SHOT.v, SHOT.deg, SHOT.h);
export const S_TOP = SHOT.h + S_VY ** 2 / (2 * G), S_TUP = S_VY / G;
export const shotAt = t => ({ x: S_VX * t, y: SHOT.h + S_VY * t - 0.5 * G * t * t, vx: S_VX, vy: S_VY - G * t });
export const optDeg = (v, h) => Math.asin(v / Math.sqrt(2 * v * v + 2 * G * h)) * 180 / Math.PI;
export const S_OPT = optDeg(SHOT.v, SHOT.h), S_OPT_R = rangeOf(SHOT.v, S_OPT, SHOT.h);
// release conditions: change one factor at a time from the shot above
export const CASES = [
  { name: "referencia", v: SHOT.v, deg: SHOT.deg, h: SHOT.h },
  { name: "velocidad +1 m/s", v: SHOT.v + 1, deg: SHOT.deg, h: SHOT.h },
  { name: "ángulo de 45°", v: SHOT.v, deg: 45, h: SHOT.h },
  { name: "ángulo de 30°", v: SHOT.v, deg: 30, h: SHOT.h },
  { name: "altura +0.2 m", v: SHOT.v, deg: SHOT.deg, h: SHOT.h + 0.2 },
].map(c => ({ ...c, R: rangeOf(c.v, c.deg, c.h) }));
export const SWEEP = [25, 55];                                  // the figure sweeps the release angle
export const sweepDeg = u => SWEEP[0] + (SWEEP[1] - SWEEP[0]) * Math.sin(Math.PI * u) ** 2;
export const LONG = { v: 9.5, deg: 20 };                         // a long jumper's take-off (level landing, simplified)
export const LONG_R = rangeOf(LONG.v, LONG.deg, 0);

// ---------- center of mass: a Fosbury flop, the body arched over the bar as an arc ----------
export const FLOP = { bar: 2.0, r: 0.5, half: 100, lift: 0.12 };   // arc radius and half-angle; body thickness over the bar
const HA = rad(FLOP.half);
export const ARC_COM = FLOP.r * Math.sin(HA) / HA;                 // centroid of a uniform arc, from its center
export const COM_Y = FLOP.bar + FLOP.lift - FLOP.r + ARC_COM;     // height of the center of mass at the crossing
export const COM_BELOW = FLOP.bar - COM_Y;
export const SEG = [["cabeza y tronco", 0.578], ['arms', 0.10], ['thighs', 0.20], ["piernas inferiores y pies", 0.122]];   // shares of body mass (approximate)

// ---------- HL: collisions and the coefficient of restitution ----------
export const ITF = { drop: 254, lo: 135, hi: 147 };              // cm: a tennis ball dropped 254 cm must rebound 135–147 cm
export const BALL = { drop: 254, bounce: 140 };
export const eOf = (hd, hb) => Math.sqrt(hb / hd);
export const E_BALL = eOf(BALL.drop, BALL.bounce), E_LO = eOf(ITF.drop, ITF.lo), E_HI = eOf(ITF.drop, ITF.hi);
export const V_IN = Math.sqrt(2 * G * BALL.drop / 100), V_OUT = E_BALL * V_IN;
export const BOUNCES = 4;
export const heightN = n => BALL.drop * E_BALL ** (2 * n);       // cm after n bounces
// the ball's height over the loop: drop, then BOUNCES bounces, each flight 2√(2h/g)
const flights = [Math.sqrt(2 * BALL.drop / 100 / G), ...Array.from({ length: BOUNCES }, (_, i) => 2 * Math.sqrt(2 * heightN(i + 1) / 100 / G))];
export const B_TOTAL = flights.reduce((a, b) => a + b, 0);
export const ballAt = t => {
  if (t < flights[0]) return { y: BALL.drop / 100 - 0.5 * G * t * t, n: 0 };
  let s = flights[0];
  for (let i = 1; i < flights.length; i++) { if (t < s + flights[i]) { const v = Math.sqrt(2 * G * heightN(i) / 100), tt = t - s; return { y: v * tt - 0.5 * G * tt * tt, n: i }; } s += flights[i]; }
  return { y: 0, n: BOUNCES };
};

// ---------- HL: friction on a training sled ----------
export const SLED = { m: 60, us: 0.6, uk: 0.45 };
export const SLED_R = SLED.m * G, F_SMAX = SLED.us * SLED_R, F_K = SLED.uk * SLED_R;
export const U_SLIP = 0.55;                                     // the push reaches the static limit here and the sled slips
export const pushAt = u => u < U_SLIP ? F_SMAX * smooth(0.05, U_SLIP, u) : u < 0.85 ? F_K + (F_SMAX - F_K) * (1 - smooth(U_SLIP, 0.6, u)) : F_K * (1 - smooth(0.85, 0.92, u));
export const slipAt = u => u >= U_SLIP && u < 0.9;
// static friction matches the push up to its limit; once sliding it is kinetic, constant; stopped, static again
export const frictionAt = u => slipAt(u) ? F_K : pushAt(u);
export const sledX = u => smooth(U_SLIP, 0.9, u);                // 0 → 1: how far along its short slide the sled is
export const SHOE = { m: 70, us: 0.8 }, SHOE_F = SHOE.m * G * SHOE.us;

// ---------- HL: work, energy and power in the squat jump of page 4 ----------
export const W_PUSH = JUMP.F * J_D;                              // work done by the ground reaction force
export const KE_TO = 0.5 * JUMP.m * J_V ** 2, PE_PUSH = J_W * J_D, PE_TOP = J_W * J_H;
export const P_AVG = W_PUSH / JUMP.push, P_PEAK = JUMP.F * J_V;
export const VAULT = { v: 9.5 }, VAULT_H = VAULT.v ** 2 / (2 * G);   // a pole vaulter's run-up speed, all turned to height (ideal)

// ---------- B.2.2 drag on a cyclist: F = ½ ρ v² C_D A ----------
export const RHO = 1.225;                                       // air at sea level, kg/m³
export const CDA = { upright: 0.36, tuck: 0.24 };               // C_D × A, m² (hypothetical, typical road values)
export const dragOf = (cda, v) => 0.5 * RHO * v * v * cda;
export const V_RIDE = 12.5;                                      // 45 km/h
export const D_UP = dragOf(CDA.upright, V_RIDE), D_TUCK = dragOf(CDA.tuck, V_RIDE);
export const P_UP = D_UP * V_RIDE, P_TUCK = D_TUCK * V_RIDE;
export const VMAX_G = 16;
export const rideV = u => VMAX_G * Math.sin(Math.PI * u) ** 2;

// ---------- HL: the Magnus effect on a bent free kick, seen from above ----------
export const KICK = { m: 0.43, r: 0.11, v: 25, cl: 0.25, dist: 25 };   // hypothetical lift coefficient from the spin
export const K_A = Math.PI * KICK.r ** 2, K_F = 0.5 * RHO * KICK.cl * K_A * KICK.v ** 2, K_ACC = K_F / KICK.m;
export const K_T = KICK.dist / KICK.v, K_BEND = 0.5 * K_ACC * K_T ** 2;
export const K_VY = -K_BEND / K_T;                               // aimed wide of the wall: the spin brings it back on target
export const WALL = 9.15, GOAL_HALF = 3.66;                       // the wall stands 9.15 m away; goal 7.32 m wide
export const kickAt = t => ({ x: KICK.v * t, y: K_VY * t + 0.5 * K_ACC * t * t, vy: K_VY + K_ACC * t });
export const K_WALL_Y = kickAt(WALL / KICK.v).y;

// ---------- B.2.3 movement analysis: a countermovement jump on a force plate ----------
export const CMJ = { m: 72 }, CMJ_W = CMJ.m * G;
// force in body weights over time (s): quiet standing, unweighting, braking, propulsion, flight, landing
export const TO = 1.1;                                           // take-off (s)
const bump = (t, a, b, h) => t <= a || t >= b ? 0 : h * Math.sin(Math.PI * (t - a) / (b - a)) ** 2;
export const CMJ_PUSH = 1.4;                                     // the propulsive plateau, body weights above standing
export const fBW = t => t < 0.4 ? 1 : t < TO ? 1 - bump(t, 0.4, 0.75, 0.8) + CMJ_PUSH * smooth(0.65, 0.83, t) - (1 + CMJ_PUSH) * smooth(0.98, TO, t) : 0;
// integrate (F − W)/m to get the take-off velocity, the way force-plate software does
const DT = 1e-4;
export const CMJ_V = (() => { let v = 0; for (let t = 0; t < TO; t += DT) v += G * (fBW(t) - 1) * DT; return v; })();
export const CMJ_H = CMJ_V ** 2 / (2 * G), CMJ_FT = 2 * CMJ_V / G, LAND = TO + CMJ_FT;
// the phases' edges read off the curve: force back up to body weight ends unweighting; velocity back to zero (the
// lowest point) ends braking; take-off ends propulsion
const T_BW = (() => { let t = 0.45; while (fBW(t) < 1) t += DT; return t; })();
const T_LOW = (() => { let v = 0, t = 0; for (; t < TO; t += DT) { v += G * (fBW(t) - 1) * DT; if (t > T_BW && v >= 0) break; } return t; })();
export const PHASES = [
  { key: 'stand', name: "de pie, en reposo", from: 0, to: 0.4 }, { key: 'unweight', name: "descarga de peso", from: 0.4, to: T_BW },
  { key: 'brake', name: "frenado", from: T_BW, to: T_LOW }, { key: 'propel', name: "propulsión", from: T_LOW, to: TO },
  { key: 'flight', name: 'flight', from: TO, to: LAND }, { key: 'land', name: 'landing', from: LAND, to: LAND + 0.5 },
];
export const forceBW = t => t < TO ? fBW(t) : t < LAND ? 0 : 1 + bump(t, LAND, LAND + 0.3, 2.6) - 0.05 * bump(t, LAND + 0.3, LAND + 0.5, 1);
export const PLATE_SPAN = LAND + 0.5;
// the hips' displacement (m) from standing, integrated twice from the force, then a ballistic flight and a landing dip
const YS = (() => { const out = []; let v = 0, y = 0; for (let i = 0; i * 1e-3 <= TO; i++) { out.push(y); for (let j = 0; j < 10; j++) { const t = i * 1e-3 + j * DT; v += G * (fBW(t) - 1) * DT; y += v * DT; } } return out; })();
export const Y_TO = YS.at(-1), Y_LOW = Math.min(...YS);
export const cmjY = t => t < TO ? YS[Math.min(Math.round(t * 1e3), YS.length - 1)] : t < LAND ? Y_TO + CMJ_V * (t - TO) - 0.5 * G * (t - TO) ** 2 : Y_TO - 0.12 * Math.sin(Math.PI * Math.min((t - LAND) / 0.5, 1)) - Y_TO * smooth(LAND, LAND + 0.5, t);
export const PEAK_BW = (() => { let p = 0; for (let t = 0; t < TO; t += 1e-3) p = Math.max(p, fBW(t)); return p; })();
export const phaseAt = t => PHASES.find(p => t >= p.from && t < p.to) ?? PHASES[5];
export const FPS = [25, 240], FRAME_GAP = FPS.map(n => 1 / n), FRAME_MOVE = FPS.map(n => SPRINT.vmax / n);   // meters a top-speed sprinter moves between frames
