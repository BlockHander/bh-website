// Vesicle traffic model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 4.1 coated vesicles ----------
export const BUD = { run: 12, d: 80, lipidArea: 0.65 };               // a vesicle 80 nm across; nm² per lipid head
export const COATS = [
  ['COPII', "內質網 → 高基氏體", "Sar1（一種 GTP 酶）"],
  ['COPI', "高基氏體 → 內質網，以及經高基氏體返回", 'Arf1'],
  ['clathrin', "細胞膜 → 內體；反面高基氏體網絡 → 內體", "Arf1、銜接蛋白"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["銜接蛋白聚集貨物受體", "網格蛋白組裝：小窩彎曲", "在窄頸上的深芽", "發動蛋白捏住頸部 (GTP)", "外被脫落"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["囊泡到達", "Rab 和它的拴繫蛋白將它捕獲", "SNARE 拉鍊般扣成四螺旋束", "脂雙層融合；貨物傾出", "NSF 把 SNARE 拉開 (ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["肉毒桿菌毒素", "在運動神經元的突觸切斷 SNARE：沒有乙醯膽鹼，造成弛緩性麻痺"], ["破傷風毒素", "切斷抑制性神經元中的突觸小泡蛋白：失去抑制作用，造成痙攣性麻痺"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "反面高基氏體網絡"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "接上 Glc₃Man₉GlcNAc₂（14 個糖）；3 個葡萄糖被修剪掉"],
  ["順面高基氏體", "甘露糖被修剪；溶酶體酵素獲得甘露糖 6-磷酸"],
  ["中間高基氏體", "接上 GlcNAc；再移除更多甘露糖"],
  ["反面高基氏體", "接上半乳糖和唾液酸"],
];
export const SUGARS0 = 14;

// ---------- 4.4 secretion ----------
export const SEC = { run: 16, granules: 10000, ca: [0.1, 1] };       // β-cell granules; Ca²⁺ µM at rest and when triggered
export const caAt = c => { const u = phase(c, SEC.run); return u > 0.5 && u < 0.62 ? SEC.ca[1] : SEC.ca[0]; };

// ---------- 4.5 endocytosis and lysosomes ----------
export const LDL = { run: 16, d: 22, esters: 1500, recycleMin: 10 };   // particle nm; cholesteryl esters per particle; one receptor trip, min
export const PH = { cytosol: 7.2, earlyEndo: 6.2, lyso: 4.7 };
export const H_RATIO = 10 ** (PH.cytosol - PH.lyso);                  // ≈ 316 × the cytosol's [H⁺]
export const HYDROLASES = 40;                                         // kinds of acid hydrolase
// a macrophage takes in its whole plasma membrane area by endocytosis about every half hour (Alberts)
export const MACRO = { perMin: 3 };                                   // % of surface per minute
export const WHOLE_MIN = 100 / MACRO.perMin;                          // ≈ 33 min
const L_STAGES = ["LDL 在包被小窩中與它的受體結合", "小窩向內出芽並失去外被", "它與早期內體融合 (pH 6)", "酸使 LDL 脫離；受體出芽回到細胞表面", "LDL 繼續前往溶酶體，膽固醇被釋放"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
