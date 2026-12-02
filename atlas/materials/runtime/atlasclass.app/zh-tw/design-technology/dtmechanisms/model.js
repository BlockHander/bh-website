// Mechanisms: every number the pages quote and the figure draws. Levers, linkages, gear trains, belts, cams and the
// pulley block are hypothetical worked examples; efficiencies are rough typical values, labelled so in the text.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();
const TAU = 2 * Math.PI;

export const RUN = { motion: 12, lever: 12, link: 12, gears: 15, compound: 24, special: 20, belt: 12, cam: 8, eff: 12, choose: 15 };
export const STILL = { motion: 2, lever: 3, link: 3, gears: 1.2, compound: 2, special: 3, belt: 1, cam: 5.3, eff: 4, choose: 2 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];

// ---------- A3.3 the four kinds of motion ----------
export const MOTIONS = [
  ['linear', "沿直線，單向", "傳送帶、抽屜、火車"],
  ['rotary', "繞軸旋轉", "車輪、風扇、鑽頭夾頭"],
  ['reciprocating', "沿直線來回", "活塞、鋸條、縫合機的針"],
  ['oscillating', "沿圓弧來回", "鐘擺、鞦韆、雨刮器"],
];

// ---------- A3.3 levers ----------
export const LEVER = { a: 1.2, b: 0.2, load: 900 };             // m (effort arm), m (load arm), N: a crowbar, class 1
LEVER.MA = LEVER.a / LEVER.b; LEVER.effort = LEVER.load / LEVER.MA;
export const CLASSES = [
  ["第 1 類", "支點在施力點與負荷之間", "撐棍、蹺蹺板、剪刀、鉗子"],
  ["第 2 類", "負荷在支點與施力點之間", "獨輪手推車、核桃鉗、開瓶器"],
  ["第 3 類", "施力點在支點與負荷之間", "鑷子、釣魚竿、前臂"],
];
export const leverAt = u => 14 * Math.PI / 180 * Math.sin(TAU * u);   // the lever's tilt, ±14°

// ---------- A3.3 linkages: a bell crank ----------
export const BELL = { a: 60, b: 120, F: 40, x: 10 };             // mm input arm, mm output arm, N, mm moved at the input
BELL.Fout = BELL.F * BELL.a / BELL.b; BELL.xout = BELL.x * BELL.b / BELL.a;
export const LINKS = [
  ["曲柄搖桿", "把運動轉過 90°（或任意角度）；臂長決定力與距離", "腳踏車煞車、門鈴拉手"],
  ["平行運動", "兩根等長的連桿使一個部件在移動時始終與自身保持平行", "工具箱的懸臂托盤、檯燈、熨衣板"],
  ["反向運動", "一根在中間設有樞軸的連桿：推一端，另一端向相反方向運動", "窗戶插銷、鉗式抓取器"],
];

// ---------- A3.3 gears: a driver, an idler and a driven gear ----------
export const SPUR = { z1: 15, zi: 25, z2: 45, n1: 1200 };        // teeth, rpm
SPUR.VR = SPUR.z2 / SPUR.z1; SPUR.n2 = SPUR.n1 / SPUR.VR; SPUR.ni = SPUR.n1 * SPUR.z1 / SPUR.zi;
export const TURNS = { gears: 3, compound: 12, special: 30, belt: 3, choose: 30 };   // driver turns per run: every gear closes

// ---------- B3.3 a compound gear train ----------
export const COMP = { A: 12, B: 36, C: 12, D: 48, n: 3000 };     // teeth; motor rpm
COMP.VR1 = COMP.B / COMP.A; COMP.VR2 = COMP.D / COMP.C; COMP.VR = COMP.VR1 * COMP.VR2; COMP.nB = COMP.n / COMP.VR1; COMP.nD = COMP.n / COMP.VR;

// ---------- A3.3 worm, rack and pinion, bevel ----------
export const WORM = { starts: 1, z: 30, n: 1500 };
WORM.VR = WORM.z / WORM.starts; WORM.nout = WORM.n / WORM.VR;
export const RACK = { z: 20, m: 2 };                              // teeth, module (mm)
RACK.d = RACK.z * RACK.m; RACK.travel = Math.PI * RACK.d;          // mm of rack per turn of the pinion
export const BEVEL = { z: 20 };

// ---------- A3.3 belts and chains ----------
export const BELT = { d1: 60, d2: 180, n1: 1500 };              // mm, mm, rpm
BELT.VR = BELT.d2 / BELT.d1; BELT.n2 = BELT.n1 / BELT.VR;
export const BIKE = { ring: 48, sprocket: 16, wheel: 0.7 };      // teeth, teeth, m diameter
BIKE.turns = BIKE.ring / BIKE.sprocket; BIKE.dist = BIKE.turns * Math.PI * BIKE.wheel;

// ---------- A3.3 a pear cam and a knife-edge follower ----------
export const CAM = { R0: 20, lift: 15 };                          // mm base circle, mm lift
// the follower's lift against cam angle φ (0 to 2π): dwell for half a turn, rise over a quarter, fall over a quarter
export const lift = phi => { const p = ((phi % TAU) + TAU) % TAU; if (p < Math.PI) return 0; const t = p < 1.5 * Math.PI ? (p - Math.PI) / (0.5 * Math.PI) : (TAU - p) / (0.5 * Math.PI); return CAM.lift * (1 - Math.cos(Math.PI * t)) / 2; };

// the lift under a follower on top of the cam once it has turned ψ: a dwell for 180°, then the rise and the fall
export const camTop = psi => lift(Math.PI - psi);

// ---------- A3.3 efficiency: a block and tackle ----------
export const TACKLE = { n: 4, load: 800, effort: 250, h: 0.5 };   // rope sections, N, N, m lifted
TACKLE.VR = TACKLE.n; TACKLE.MA = TACKLE.load / TACKLE.effort; TACKLE.eff = TACKLE.MA / TACKLE.VR;
TACKLE.win = TACKLE.effort * TACKLE.h * TACKLE.n; TACKLE.wout = TACKLE.load * TACKLE.h;
export const GEARBOX = { pin: 200, pout: 170 };                    // W
GEARBOX.eff = GEARBOX.pout / GEARBOX.pin;
export const hoistAt = u => smooth(0.08, 0.55, u) * (1 - smooth(0.7, 0.95, u));   // fraction of h lifted

// ---------- B3.3 choosing: a toy car's gearbox ----------
export const CAR = { motor: 6000, wheel: 200, p: 10, g1: 50, g2: 60, spur: 0.95, worm: 0.45 };   // rpm, rpm, teeth; typical efficiencies
CAR.VR = CAR.motor / CAR.wheel; CAR.VR1 = CAR.g1 / CAR.p; CAR.VR2 = CAR.g2 / CAR.p; CAR.eff2 = CAR.spur ** 2;
