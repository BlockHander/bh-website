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
  ['COPII', "内质网 → 高尔基体", "Sar1(一种 GTP 酶)"],
  ['COPI', "高尔基体 → 内质网,以及返回高尔基体", 'Arf1'],
  ['clathrin', "质膜 → 内体;反面高尔基体网 → 内体", "Arf1、衔接蛋白"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["衔接蛋白聚集货物受体", "网格蛋白组装:小窝弯曲", "一个深芽,连着窄颈", "发动蛋白缢断颈部(GTP)", "外被脱落"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["囊泡到达", "Rab 和它的拴系蛋白把它捕获", "SNARE 拉链般合成四螺旋束", "脂双层融合;货物倾出", "NSF 把 SNARE 拉开(ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["肉毒毒素", "切断运动神经元突触处的 SNARE:没有乙酰胆碱,导致弛缓性麻痹"], ["破伤风毒素", "切断抑制性神经元中的突触小泡蛋白(synaptobrevin):失去抑制,导致痉挛性麻痹"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "反面高尔基体网"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "加上 Glc₃Man₉GlcNAc₂(14 个糖);切去 3 个葡萄糖"],
  ["顺面高尔基体", "切去甘露糖;溶酶体酶获得甘露糖 6-磷酸"],
  ["中间高尔基体", "加上 GlcNAc;再除去一些甘露糖"],
  ["反面高尔基体", "加上半乳糖和唾液酸"],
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
const L_STAGES = ["LDL 在包被小窝中与它的受体结合", "小窝向内出芽,并失去外被", "它与早期内体融合(pH 6)", "酸使 LDL 脱落;受体出芽,回到细胞表面", "LDL 继续前往溶酶体,胆固醇被释放"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
