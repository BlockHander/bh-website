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
  ['COPII', "小胞体 → ゴルジ体", "Sar1（GTPase）"],
  ['COPI', "ゴルジ体 → 小胞体、およびゴルジ体内を戻る", 'Arf1'],
  ['clathrin', "形質膜 → エンドソーム、トランスゴルジ → エンドソーム", "Arf1、アダプタータンパク質"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["アダプターが積み荷受容体を集める", "クラスリンが組み上がり、ピットが湾曲する", "細い首をもつ深い芽", "ダイナミンが首をくびる（GTP）", "被覆が外れる"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["小胞が到着する", "Rabとテザリングタンパク質がつかまえる", "SNAREが4本ヘリックスの束にジッパーのように組み上がる", "二重層が融合し、積み荷が流れ出す", "NSFがSNAREを引き離す（ATP）"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["ボツリヌス毒素", "運動ニューロンのシナプスでSNAREを切断：アセチルコリンが出ず、弛緩性麻痺になる"], ["破傷風毒素", "抑制性ニューロンでシナプトブレビンを切断：抑制がはたらかず、痙性麻痺になる"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "トランスゴルジ網"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "Glc₃Man₉GlcNAc₂が付く（14個の糖）。3個のグルコースは刈り込まれる"],
  ["シスゴルジ", "マンノースが刈り込まれる。リソソーム酵素にマンノース6-リン酸が付く"],
  ["中間ゴルジ", "GlcNAcが付く。さらにマンノースが除かれる"],
  ["トランスゴルジ", "ガラクトースとシアル酸が付く"],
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
const L_STAGES = ["LDLが被覆ピットで受容体に結合する", "ピットが内側に出芽し、被覆を失う", "初期エンドソーム（pH 6）と融合する", "酸でLDLが離れる。受容体は出芽して表面へ戻る", "LDLはリソソームへ進み、コレステロールが遊離する"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
