// Cell structure and function model: every number the pages quote and the figure draws. Pure functions; each scene of
// the figure reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 2.1 the cell: typical sizes, and the endomembrane route a secreted protein takes ----------
export const SIZES = [
  ['ribosome', "25 nm", "모든 세포에 있음"],
  ["세균 (원핵생물)", "1–5 µm", "핵이 없고, 막으로 둘러싸인 세포 소기관도 없음"],
  ['mitochondrion', "지름 0.5–1 µm", "세균과 비슷한 크기"],
  ["동물 세포", "10–30 µm", ''],
  ["식물 세포", "10–100 µm", "큰 중앙 액포"],
];
export const ROUTE = ["거친면 소포체", "골지체, 시스면", "골지체, 트랜스면", "원형질막"];
export const VES = { run: 9, n: 3 };                                  // three vesicles on the route, a third of a run apart
// where a vesicle is on its run: 0–0.35 ER → Golgi, 0.35–0.55 through the stack, 0.55–1 Golgi → membrane
export const vesStage = u => u < 0.35 ? 0 : u < 0.55 ? 1 : u < 0.92 ? 2 : 3;
export const vesU = (c, k) => frac(c / VES.run + k / VES.n);

// ---------- 2.1 the plant cell: the central vacuole's share of the cell (the figure's own boxes) ----------
export const PLANT = { wall: [7.2, 5.2, 4.4], vac: [5.0, 3.4, 2.6], stream: 16 };   // world units; one lap of streaming, s
export const VAC_SHARE = PLANT.vac.reduce((a, b) => a * b) / PLANT.wall.reduce((a, b) => a * b);

// ---------- 2.2 cell size: a cube of side s ----------
export const SIZE = { sides: [1, 2, 3, 4], a: 1, b: 4, run: 12 };
export const sa = s => 6 * s * s;
export const vol = s => s ** 3;
export const ratio = s => sa(s) / vol(s);                             // 6/s
export const sizeS = c => sweep(c, SIZE.a, SIZE.b, SIZE.run);
// a sphere of radius r: SA:V = 3/r. The worked example: a cell of radius 10 µm against one of 20 µm
export const sphRatio = r => (4 * Math.PI * r * r) / (4 / 3 * Math.PI * r ** 3);
export const SPH = { r1: 10, r2: 20 };
// the same volume as one cube of side 4, cut into 64 cubes of side 1: the surface multiplies by 4
export const SPLIT = { big: 4, small: 1 };
export const SPLIT_N = (SPLIT.big / SPLIT.small) ** 3;
export const SPLIT_GAIN = SPLIT_N * sa(SPLIT.small) / sa(SPLIT.big);

// ---------- 2.3 the fluid mosaic: one loop of the drifting proteins ----------
export const FLUID = { run: 40 };

// ---------- 2.4 permeability: what crosses a bare bilayer ----------
export const PERM = [
  { key: 'o2', name: "O<sub>2</sub>", kind: 'small, nonpolar', crosses: 'freely' },
  { key: 'co2', name: "CO<sub>2</sub>", kind: 'small, nonpolar', crosses: 'freely' },
  { key: 'h2o', name: "H<sub>2</sub>O", kind: 'small, polar', crosses: "느리게; 아쿠아포린으로는 빠르게" },
  { key: 'glu', name: "포도당", kind: 'large, polar', crosses: "수송 단백질 없이는 불가능" },
  { key: 'na', name: "Na<sup>+</sup>", kind: 'ion (charged)', crosses: "통로나 펌프 없이는 불가능" },
];
export const PERM_RUN = 6;

// ---------- 2.5 transport: one loop of diffusion, the pump and the vesicles ----------
export const TRANS = { run: 10, top: 24, bottom: 6, pumpedTop: 18, pumpedBottom: 4 };

// ---------- 2.6 facilitated diffusion: ions single file through a channel, water through an aquaporin ----------
export const FACIL = { run: 8, kPer: 4, wPer: 6 };                    // per loop: K+ through the channel, H2O through the aquaporin
export const kThrough = c => Math.floor(c / FACIL.run * FACIL.kPer);

// ---------- 2.7 tonicity and water potential ----------
export const R = 0.0831;                                              // L·bar/(mol·K), the AP formula sheet's value
export const TK = 295;                                                // 22 °C
export const psiS = (i, C, T = TK) => -i * C * R * T;                 // solute potential, bar
// the worked examples: a 0.20 M sucrose bath; a plant cell with Ψs = −7.0 bar and Ψp = +3.0 bar
export const BATH = { i: 1, C: 0.2 };
export const BATH_PSI = psiS(BATH.i, BATH.C);
export const PCELL = { psiS: -7.0, psiP: 3.0 };
export const PCELL_PSI = PCELL.psiS + PCELL.psiP;
// the figure: the bath swings between 0.15 M and 0.60 M; the cells' own solutes are fixed (isotonic at 0.30 M) and the
// animal cell's volume follows the bath with a lag of `lag` seconds (water takes time to move)
export const TON = { C0: 0.3, lo: 0.15, hi: 0.6, run: 14, lag: 1.2 };
export const cOut = c => sweep(c, TON.lo, TON.hi, TON.run);
export const cIn = c => cOut(c - TON.lag);                            // the animal cell, catching up
export const volFactor = c => TON.C0 / cIn(c);                        // V/V0: the cell's solutes, diluted or concentrated
export const psiOut = c => psiS(1, cOut(c));
export const psiCell = c => psiS(1, cIn(c));                          // an animal cell: Ψp ≈ 0
// the plant cell: its wall stops it swelling past V0, so in a hypotonic bath pressure builds instead
export const plantVol = c => Math.min(1, TON.C0 / cIn(c));
export const plantPsiP = c => Math.max(0, R * TK * (TON.C0 - cIn(c)));   // at balance, Ψp makes up the difference
export const tonicity = (C, ref = TON.C0) => C < ref - 0.005 ? 'hypotonic' : C > ref + 0.005 ? 'hypertonic' : 'isotonic';

// ---------- 2.8 the sodium–potassium pump ----------
export const PUMP = { run: 8, na: 3, k: 2, atp: 1, naOut: 145, naIn: 15, kIn: 140, kOut: 5, rest: -70 };   // mM, mV (typical)
export const PUMP_STEPS = [
  [0.00, "세포질 쪽으로 열림: Na⁺ 3개 결합"],
  [0.20, "ATP가 펌프를 인산화함"],
  [0.30, "펌프의 모양이 바뀜"],
  [0.42, "바깥쪽으로 열림: Na⁺ 3개 방출"],
  [0.55, "바깥에서 K⁺ 2개 결합"],
  [0.68, "인산이 떨어져 나감"],
  [0.75, "펌프가 원래 모양으로 돌아감"],
  [0.87, "안쪽으로 열림: K⁺ 2개 방출"],
];
export const pumpU = c => frac(c / PUMP.run);
export const pumpStep = c => { const u = pumpU(c); let s = PUMP_STEPS[0][1]; for (const [a, t] of PUMP_STEPS) if (u >= a) s = t; return s; };
export const pumpCycles = c => Math.floor(c / PUMP.run);
export const NET_CHARGE = PUMP.na - PUMP.k;                           // positive charges moved out per cycle

// ---------- 2.9 compartments: a mitochondrion's folded inner membrane (the figure's), a lysosome's pH ----------
export const MITO = { r: 1.1, L: 3.4, n: 9, h: 1.35, w: 1.5 };        // capsule radius and length; n cristae, each h by w
const capsule = (r, L) => 2 * Math.PI * r * L + 4 * Math.PI * r * r;
export const OUTER_AREA = capsule(MITO.r, MITO.L);
export const INNER_AREA = capsule(0.9 * MITO.r, MITO.L) + MITO.n * 2 * MITO.h * MITO.w;
export const FOLD_GAIN = INNER_AREA / OUTER_AREA;
export const LYSO = { pH: 5, cyto: 7.2, run: 10 };
export const H_RATIO = 10 ** (LYSO.cyto - LYSO.pH);                   // how many times more H+ per litre in the lysosome

// ---------- 2.10 endosymbiosis: one loop of engulfment, then fission inside the host ----------
export const ENDO = { run: 16 };
export const ENDO_STEPS = [
  [0.00, "독립 생활을 하는 호기성 세균"],
  [0.18, "숙주의 막이 감싼다"],
  [0.38, "숙주의 막에 싸인 채 내부에 존재"],
  [0.62, "분열법으로 나뉜다"],
  [0.88, "그 후손: 미토콘드리아"],
];
export const endoU = c => frac(c / ENDO.run);
export const endoStep = c => { const u = endoU(c); let s = ENDO_STEPS[0][1]; for (const [a, t] of ENDO_STEPS) if (u >= a) s = t; return s; };
