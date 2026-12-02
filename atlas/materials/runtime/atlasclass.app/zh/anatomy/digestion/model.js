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
  { key: 'mouth', name: "口", does: "咀嚼;唾液开始消化淀粉", tract: true },
  { key: 'esophagus', name: "食管", does: "肌肉性的管道:蠕动把食物送到胃", tract: true },
  { key: 'stomach', name: "胃", does: "用酸和胃蛋白酶把食物搅拌成食糜", tract: true },
  { key: 'liver', name: "肝和胆囊", does: "肝制造胆汁;胆囊储存胆汁", tract: false },
  { key: 'pancreas', name: "胰", does: "胰液:含有消化各种营养物质的酶,以及碳酸氢盐", tract: false },
  { key: 'small', name: "小肠", does: "大部分消化和几乎全部吸收", tract: true },
  { key: 'large', name: "大肠", does: "吸收水分;细菌合成维生素;形成粪便", tract: true },
  { key: 'rectum', name: "直肠和肛门", does: "储存并排出粪便", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "淀粉", into: 'glucose', enzyme: "唾液淀粉酶和胰淀粉酶;刷状缘酶完成最后的分解", where: "口腔、小肠" },
  { key: 'prot', name: "蛋白质", into: "氨基酸", enzyme: "胃蛋白酶(胃);胰蛋白酶等(胰);刷状缘肽酶", where: "胃、小肠" },
  { key: 'fat', name: "脂肪(甘油三酯)", into: "脂肪酸和甘油一酯", enzyme: "胰脂肪酶,在胆汁乳化脂肪之后", where: "小肠" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "胆汁", from: "由肝产生,储存在胆囊", does: "胆盐把脂肪乳化成小滴(不含酶)" },
  { key: 'juice', name: "胰液", from: 'pancreas', does: "淀粉酶、胰蛋白酶、脂肪酶;碳酸氢盐中和胃酸" },
  { key: 'cck', name: "触发词", from: "进入十二指肠的富含脂肪的酸性食糜", does: "激素(CCK、促胰液素)促使胆汁和胰液释放" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "糖酵解", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "柠檬酸循环(三羧酸循环)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "电子传递链", where: "线粒体(内膜)", n: 32, o2: "是:O₂ 接受电子,生成水" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
