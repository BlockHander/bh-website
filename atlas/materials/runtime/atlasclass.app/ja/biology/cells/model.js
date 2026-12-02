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
  ['ribosome', "25 nm", "すべての細胞にある"],
  ["細菌（原核生物）", "1–5 µm", "核も膜で包まれた細胞小器官もない"],
  ['mitochondrion', "直径 0.5–1 µm", "細菌と同じくらいの大きさ"],
  ["動物細胞", "10–30 µm", ''],
  ["植物細胞", "10–100 µm", "大きな中央液胞"],
];
export const ROUTE = ["粗面小胞体", "ゴルジ体のシス面", "ゴルジ体のトランス面", "細胞膜"];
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
  { key: 'h2o', name: "H<sub>2</sub>O", kind: 'small, polar', crosses: "ゆっくり。アクアポリンを通ると速い" },
  { key: 'glu', name: "グルコース", kind: 'large, polar', crosses: "輸送タンパク質なしでは通れない" },
  { key: 'na', name: "Na<sup>+</sup>", kind: 'ion (charged)', crosses: "チャネルやポンプなしでは通れない" },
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
  [0.00, "細胞質側に開く：3 Na⁺ が結合"],
  [0.20, "ATP がポンプをリン酸化する"],
  [0.30, "ポンプの形が変わる"],
  [0.42, "細胞外側に開く：3 Na⁺ が放出される"],
  [0.55, "外側から 2 K⁺ が結合"],
  [0.68, "リン酸が外れる"],
  [0.75, "ポンプが元の形に戻る"],
  [0.87, "細胞内側に開く：2 K⁺ が放出される"],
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
  [0.00, "自由生活をする好気性細菌"],
  [0.18, "宿主の膜が包み込む"],
  [0.38, "宿主の膜に包まれた内部に入る"],
  [0.62, "分裂によって増える"],
  [0.88, "その子孫：ミトコンドリア"],
];
export const endoU = c => frac(c / ENDO.run);
export const endoStep = c => { const u = endoU(c); let s = ENDO_STEPS[0][1]; for (const [a, t] of ENDO_STEPS) if (u >= a) s = t; return s; };
