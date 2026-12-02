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
  { key: 'kidneys', name: "肾", does: "过滤血液并生成尿液" }, { key: 'ureters', name: "输尿管", does: "通过蠕动把尿液送到膀胱" },
  { key: 'bladder', name: "膀胱", does: "储存尿液" }, { key: 'urethra', name: "尿道", does: "把尿液排出体外" },
];
export const JOBS = ["排除尿素、肌酐和尿酸等废物", "调节血液的容量和含盐量,从而调节血压", "帮助使血液的 pH 保持在正常范围内", "制造激素:促红细胞生成素(红细胞)、肾素(血压),并激活维生素 D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "肾小球", does: "一团毛细血管:血液在这里被过滤" },
  { key: 'capsule', name: "肾小囊(鲍曼囊)", does: "承接滤液" },
  { key: 'pct', name: "近曲小管", does: "重吸收大部分的水和盐,以及几乎全部的葡萄糖和氨基酸" },
  { key: 'loop', name: "髓袢(亨利袢)", does: "深入髓质:使髓质变咸,水才能被吸出来" },
  { key: 'dct', name: "远曲小管", does: "在激素的作用下,微调 Na⁺、K⁺、Ca²⁺ 和 pH" },
  { key: 'duct', name: "集合管", does: "最后的水重吸收,由 ADH 决定" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["水、离子、葡萄糖、氨基酸、尿素", "能:分子足够小"], ["血浆蛋白(白蛋白)", "几乎不能:分子太大"], ["血细胞", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["经过近端小管后", 0.35], ["经过髓袢后", 0.2], ["经过远端小管后", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "血压或血容量下降", say: "被肾的球旁细胞感知" },
  { key: 'renin', name: "肾素(来自肾)", say: "把血管紧张素原(来自肝)转变成血管紧张素 I" },
  { key: 'ace', name: "ACE(主要在肺)", say: "把血管紧张素 I 转变成血管紧张素 II" },
  { key: 'ang2', name: "血管紧张素 II", say: "使血管收缩;引发醛固酮、ADH 的释放和口渴" },
  { key: 'aldo', name: "醛固酮(肾上腺皮质)", say: "肾保留 Na⁺,水随之保留" },
  { key: 'upbp', name: "血压和血容量上升", say: "负反馈:肾素的释放减少" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "正常:每 1 个碳酸对应 20 个碳酸氢盐" : u < 0.45 ? "加入酸(如剧烈运动时):碳酸氢盐吸收 H⁺,比值下降" : u < 0.85 ? "肺在几分钟内呼出 CO₂;肾在数小时到数天内排出 H⁺ 并生成碳酸氢盐" : "回到正常范围";
