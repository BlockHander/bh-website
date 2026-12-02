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
  ['COPII', "소포체 → 골지체", "Sar1(GTP 가수분해효소)"],
  ['COPI', "골지체 → 소포체, 그리고 골지체를 거쳐 되돌아감", 'Arf1'],
  ['clathrin', "원형질막 → 엔도솜, 트랜스 골지체 → 엔도솜", "Arf1, 어댑터 단백질"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["어댑터가 화물 수용체를 모음", "클라트린이 조립됨: 홈이 휘어짐", "좁은 목 위의 깊은 싹", "다이나민이 목을 조여 끊음(GTP)", "외피가 벗겨짐"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["소낭이 도착함", "Rab과 그 결박 단백질이 붙잡음", "SNARE가 네 나선 다발로 지퍼처럼 맞물림", "이중층이 융합하고, 화물이 쏟아져 나옴", "NSF가 SNARE를 떼어 놓음(ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["보툴리눔 독소", "운동 뉴런 시냅스에서 SNARE를 잘라 냄: 아세틸콜린이 나오지 않아 이완성 마비"], ["파상풍 독소", "억제성 뉴런에서 시냅토브레빈을 잘라 냄: 억제가 사라져 경직성 마비"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "트랜스 골지 네트워크"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "Glc₃Man₉GlcNAc₂가 붙음(당 14개), 포도당 3개는 다듬어져 제거됨"],
  ["시스 골지체", "만노스가 다듬어짐, 리소좀 효소에 만노스 6-인산이 붙음"],
  ["중간 골지체", "GlcNAc가 붙고, 만노스가 더 제거됨"],
  ["트랜스 골지체", "갈락토스와 시알산이 붙음"],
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
const L_STAGES = ["LDL이 피복 홈에서 자기 수용체에 결합함", "홈이 안으로 싹 터 들어가며 외피를 잃음", "초기 엔도솜(pH 6)과 융합함", "산성이 LDL을 풀어 주고, 수용체는 싹 터서 표면으로 되돌아감", "LDL은 리소좀으로 가고, 콜레스테롤이 풀려남"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
