// Kidneys and fluid balance: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 25–26): GFR about 125 mL/min in men (105 in women), about 180 L of filtrate
// a day in men, 99% of it reabsorbed; urine 1–2 L a day (at least about 500 mL to clear wastes); glucose almost 100%
// reabsorbed in the proximal convoluted tubule; urine pH 4.5–8.0; bicarbonate and carbonic acid 20 to 1 in blood at
// normal pH. The normal arterial pH, 7.35–7.45, and carbonic acid's pKa of 6.1 are the standard clinical values. Each
// scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { organs: 16, nephron: 18, filter: 6, reabs: 8, adh: 12, raas: 24, ph: 12 };
export const STILL = { organs: 2, nephron: 1, filter: 3, reabs: 4.5, adh: 3, raas: 13, ph: 1 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the urinary organs ----------
export const ORGANS = [
  { key: 'kidneys', name: "신장", does: "혈액을 여과하여 소변을 만듭니다" }, { key: 'ureters', name: "요관", does: "연동 운동으로 소변을 방광으로 보냅니다" },
  { key: 'bladder', name: "방광", does: "소변을 저장합니다" }, { key: 'urethra', name: "요도", does: "소변을 몸 밖으로 내보냅니다" },
];
export const JOBS = ["요소, 크레아티닌, 요산 같은 노폐물을 제거합니다", "혈액의 부피와 염분 함량을 조절하며, 따라서 혈압도 조절합니다", "혈액 pH를 정상 범위로 유지하는 데 도움을 줍니다", "호르몬을 만듭니다: 에리트로포이에틴(적혈구), 레닌(혈압), 그리고 비타민 D를 활성화합니다"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "사구체", does: "모세혈관이 뭉친 덩어리이며 여기서 혈액이 여과됩니다" },
  { key: 'capsule', name: "사구체 주머니(보먼주머니)", does: "여과액을 받습니다" },
  { key: 'pct', name: "근위 세뇨관(곡세뇨관)", does: "물과 염분의 대부분, 그리고 포도당과 아미노산의 거의 전부를 재흡수합니다" },
  { key: 'loop', name: "헨레고리(네프론 고리)", does: "속질로 파고들어 속질을 짜게 만들어 물이 빠져나오게 합니다" },
  { key: 'dct', name: "원위 세뇨관(곡세뇨관)", does: "호르몬의 영향 아래 Na⁺, K⁺, Ca²⁺, pH를 미세하게 조절합니다" },
  { key: 'duct', name: "집합관", does: "마지막 물 재흡수이며, ADH가 조절합니다" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["물, 이온, 포도당, 아미노산, 요소", "예: 충분히 작습니다"], ["혈장 단백질(알부민)", "거의 없음: 너무 큽니다"], ["혈액 세포", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["근위 세뇨관 이후", 0.35], ["헨레고리 이후", 0.2], ["원위 세뇨관 이후", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "혈압이나 혈액량이 떨어집니다", say: "신장의 사구체옆 세포가 감지합니다" },
  { key: 'renin', name: "레닌(신장에서 분비)", say: "안지오텐시노젠(간에서 만들어짐)을 안지오텐신 I으로 바꿉니다" },
  { key: 'ace', name: "ACE(주로 폐에 있음)", say: "안지오텐신 I을 안지오텐신 II로 바꿉니다" },
  { key: 'ang2', name: "안지오텐신 II", say: "혈관을 수축시키고 알도스테론, ADH, 갈증을 일으킵니다" },
  { key: 'aldo', name: "알도스테론(부신 겉질)", say: "신장이 Na⁺을 붙들고 물이 따라옵니다" },
  { key: 'upbp', name: "혈압과 혈액량이 올라갑니다", say: "음성 피드백: 레닌 분비가 줄어듭니다" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "정상: 탄산 1에 대해 중탄산 20" : u < 0.45 ? "산이 더해지면(심한 운동 때처럼) 중탄산이 H⁺을 흡수하여 비율이 떨어집니다" : u < 0.85 ? "폐는 몇 분 안에 CO₂를 내보내고, 신장은 몇 시간에서 며칠에 걸쳐 H⁺을 배출하고 중탄산을 만듭니다" : "정상 범위로 돌아옴";
