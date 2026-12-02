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
  { key: 'mouth', name: "口", does: "かむ。だ液がデンプンの消化を始める", tract: true },
  { key: 'esophagus', name: "食道", does: "筋肉でできた管：蠕動運動が食べ物を胃へ運ぶ", tract: true },
  { key: 'stomach', name: "胃", does: "酸とペプシンで食べ物をかき混ぜ、キームス（糜粥）にする", tract: true },
  { key: 'liver', name: "肝臓と胆のう", does: "肝臓が胆汁をつくり、胆のうがためる", tract: false },
  { key: 'pancreas', name: "膵臓", does: "膵液：すべての栄養素に対する酵素と、炭酸水素イオン", tract: false },
  { key: 'small', name: "小腸", does: "消化のほとんどと、吸収のほぼすべて", tract: true },
  { key: 'large', name: "大腸", does: "水を吸収する。細菌がビタミンをつくる。便をつくる", tract: true },
  { key: 'rectum', name: "直腸と肛門", does: "便をためて、排出する", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "デンプン", into: 'glucose', enzyme: "だ液と膵臓のアミラーゼ。刷子縁の酵素が仕上げる", where: "口、小腸" },
  { key: 'prot', name: "タンパク質", into: "アミノ酸", enzyme: "ペプシン（胃）。トリプシンなど（膵臓）。刷子縁のペプチダーゼ", where: "胃、小腸" },
  { key: 'fat', name: "脂肪（トリグリセリド）", into: "脂肪酸とモノグリセリド", enzyme: "胆汁が脂肪を乳化したあとの、膵リパーゼ", where: "小腸" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "胆汁", from: "肝臓でつくられ、胆のうにためられる", does: "胆汁酸塩が脂肪を小さな粒に乳化する（酵素はない）" },
  { key: 'juice', name: "膵液", from: 'pancreas', does: "アミラーゼ、トリプシン、リパーゼ。炭酸水素イオンが胃酸を中和する" },
  { key: 'cck', name: "引き金", from: "十二指腸に入る、脂肪を含む酸性のキームス", does: "ホルモン（CCK、セクレチン）が胆汁と膵液を放出させる" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "解糖系", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "クエン酸回路（クレブス回路）", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "電子伝達系", where: "ミトコンドリア（内膜）", n: 32, o2: "はい：O₂ が電子を受け取り、水ができる" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
