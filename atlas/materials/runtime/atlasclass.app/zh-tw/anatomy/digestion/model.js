// Digestion and metabolism: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 23–24): stomach contents at pH 1.5–3.5; a living small intestine about 3.05 m
// (10 ft) long, with an absorptive surface of about 200 m², its folds, villi and microvilli raising it more than
// 600-fold; aerobic respiration nets about 36 ATP per glucose, glycolysis alone 2. Food energy: 4 kcal per gram of
// carbohydrate or protein, 9 per gram of fat (the standard Atwater factors used on US food labels). Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { tract: 27, esoph: 4, enzymes: 15, villi: 6, ducts: 12, atp: 12, kcal: 9 };
export const STILL = { tract: 10, esoph: 1.6, enzymes: 3.5, villi: 3, ducts: 1.5, atp: 11, kcal: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the tract and its helpers, lit in turn ----------
export const ORGANS = [
  { key: 'mouth', name: "口", does: "咀嚼;唾液開始消化澱粉", tract: true },
  { key: 'esophagus', name: "食道", does: "肌肉性的管道:蠕動把食物送到胃", tract: true },
  { key: 'stomach', name: "胃", does: "用酸與胃蛋白酶攪動食物,變成食糜", tract: true },
  { key: 'liver', name: "肝臟與膽囊", does: "肝臟製造膽汁;膽囊儲存膽汁", tract: false },
  { key: 'pancreas', name: "胰臟", does: "胰液:含有分解各種養分的酶,以及碳酸氫根", tract: false },
  { key: 'small', name: "小腸", does: "大部分的消化與幾乎所有的吸收", tract: true },
  { key: 'large', name: "大腸", does: "吸收水分;細菌製造維生素;形成糞便", tract: true },
  { key: 'rectum', name: "直腸與肛門", does: "儲存與排出糞便", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "澱粉", into: 'glucose', enzyme: "唾液與胰澱粉酶;刷狀緣酵素完成最後步驟", where: "口腔、小腸" },
  { key: 'prot', name: "蛋白質", into: "胺基酸", enzyme: "胃蛋白酶(胃);胰蛋白酶與其他酶(胰臟);刷狀緣的肽酶", where: "胃、小腸" },
  { key: 'fat', name: "脂肪(三酸甘油酯)", into: "脂肪酸與單酸甘油酯", enzyme: "膽汁先乳化脂肪之後,由胰脂肪酶分解", where: "小腸" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "膽汁", from: "由肝臟製造,儲存在膽囊", does: "膽鹽把脂肪乳化成小油滴(沒有酶)" },
  { key: 'juice', name: "胰液", from: 'pancreas', does: "澱粉酶、胰蛋白酶、脂肪酶;碳酸氫根中和胃酸" },
  { key: 'cck', name: "觸發語", from: "進入十二指腸的多脂、酸性食糜", does: "激素(CCK、胰泌素)使膽汁與胰液釋放" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "糖解作用", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "檸檬酸循環(克氏循環)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "電子傳遞鏈", where: "粒線體(內膜)", n: 32, o2: "是:O₂ 接收電子,形成水" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
