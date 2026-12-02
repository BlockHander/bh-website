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
  { key: 'kidneys', name: "腎臟", does: "過濾血液並製造尿液" }, { key: 'ureters', name: "輸尿管", does: "以蠕動把尿液送到膀胱" },
  { key: 'bladder', name: "膀胱", does: "儲存尿液" }, { key: 'urethra', name: "尿道", does: "把尿液排出體外" },
];
export const JOBS = ["排除尿素、肌酸酐和尿酸等廢物", "調節血液的體積與鹽分含量,因此也調節血壓", "協助把血液的 pH 維持在正常範圍", "製造激素:紅血球生成素(紅血球)、腎素(血壓),並活化維生素 D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "腎絲球", does: "一團微血管:血液在這裡被過濾" },
  { key: 'capsule', name: "腎小囊(鮑氏囊)", does: "承接濾液" },
  { key: 'pct', name: "近曲小管", does: "再吸收大部分的水和鹽,以及幾乎所有的葡萄糖和胺基酸" },
  { key: 'loop', name: "亨利氏環", does: "伸入髓質:使髓質變鹹,好讓水被拉出去" },
  { key: 'dct', name: "遠曲小管", does: "在激素的作用下,微調 Na⁺、K⁺、Ca²⁺ 和 pH" },
  { key: 'duct', name: "集尿管", does: "最後的水分再吸收,由 ADH 調控" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["水、離子、葡萄糖、胺基酸、尿素", "會:分子夠小"], ["血漿蛋白(白蛋白)", "幾乎沒有:分子太大"], ["血球", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["經過近曲小管後", 0.35], ["經過亨利氏環後", 0.2], ["經過遠曲小管後", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "血壓或血量下降", say: "由腎臟的近腎絲球細胞感測到" },
  { key: 'renin', name: "腎素(來自腎臟)", say: "把血管收縮素原(來自肝臟)轉變成血管收縮素 I" },
  { key: 'ace', name: "ACE(主要在肺)", say: "把血管收縮素 I 轉變成血管收縮素 II" },
  { key: 'ang2', name: "血管收縮素 II", say: "使血管收縮;觸發醛固酮、ADH 和口渴" },
  { key: 'aldo', name: "醛固酮(腎上腺皮質)", say: "腎臟留住 Na⁺,水跟著留下" },
  { key: 'upbp', name: "血壓與血量上升", say: "負回饋:腎素的釋放減少" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "正常:每 1 個碳酸對應 20 個碳酸氫鹽" : u < 0.45 ? "加入酸(如劇烈運動時):碳酸氫鹽吸收 H⁺,比值下降" : u < 0.85 ? "肺在幾分鐘內把 CO₂ 呼出;腎臟在數小時到數天內排出 H⁺ 並製造碳酸氫鹽" : "回到正常範圍";
